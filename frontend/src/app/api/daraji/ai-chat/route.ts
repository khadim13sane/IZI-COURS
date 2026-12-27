// POST /api/daraji/ai-chat — { messages, lessonContext?, coachMode? } → { reply, remaining }.
// Assistant IA de Daraji. Quotas : Pass actif illimité (remaining: null),
// compte sans Pass 20 messages par jour (AiUsageDaily), invité 5 par jour et
// par adresse IP (Redis, mémoire en local). Un message n'est compté que si le
// modèle répond : en cas d'échec il est rendu.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { optionalAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { redis } from '@/lib/server/redis';
import { aiEnabled, askModel } from '@/lib/server/ai/chat-provider';
import {
  MemoryRateLimitStore,
  RedisRateLimitStore,
  type RateLimitStore,
} from '@/lib/server/rate-limit-store';
import { log } from '@/lib/server/observability/log';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const ACCOUNT_DAILY_QUOTA = 20;
const GUEST_DAILY_QUOTA = 5;
const DAY_MS = 24 * 60 * 60 * 1000;

const Body = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(4000),
      }),
    )
    .min(1)
    .max(20)
    .refine((list) => list[list.length - 1]?.role === 'user', 'last message must come from the student'),
  lessonContext: z.string().trim().max(140).optional(),
  coachMode: z.boolean().optional(),
});

// La clé porte la date du jour : le compteur repart à zéro chaque jour (UTC, heure de Dakar).
const guestStore: RateLimitStore = redis
  ? new RedisRateLimitStore({ redis, prefix: 'rl:daraji:ai-guest:', windowMs: DAY_MS })
  : new MemoryRateLimitStore({ windowMs: DAY_MS });

function clientIp(req: NextRequest): string {
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0]!.trim();
  return req.headers.get('x-real-ip') ?? 'unknown';
}

function today(): { key: string; date: Date } {
  const key = new Date().toISOString().slice(0, 10);
  return { key, date: new Date(`${key}T00:00:00.000Z`) };
}

function systemPrompt(lessonContext: string | undefined, coachMode: boolean): string {
  return [
    'Tu es Assistant Daraji, tuteur scolaire bienveillant pour les élèves du Sénégal (6ème à Terminale, BFEM et Baccalauréat).',
    'Réponds en français.',
    `Contexte actif : ${lessonContext || 'Collège & Lycée Sénégal'}.`,
    coachMode
      ? 'Mode Coach actif : guide l’élève étape par étape par des questions courtes et des indices, sans donner immédiatement la solution finale.'
      : 'Donne une explication claire, structurée et concise.',
    'Utilise la syntaxe KaTeX entre $...$ pour les formules mathématiques.',
  ].join(' ');
}

function quotaExceeded(signedIn: boolean): NextResponse {
  return NextResponse.json(
    {
      error: 'QUOTA_EXCEEDED',
      message: signedIn
        ? 'Quota du jour atteint. Le Pass Daraji débloque l’assistant sans limite.'
        : 'Quota invité atteint. Connecte-toi gratuitement pour obtenir 20 questions par jour.',
      remaining: 0,
    },
    { status: 429 },
  );
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Question invalide (1 à 4000 caractères).' },
        { status: 400 },
      );
    }
    if (!aiEnabled()) {
      return NextResponse.json(
        { error: 'AI_DISABLED', message: 'L’assistant IA n’est pas encore activé.' },
        { status: 503 },
      );
    }

    const auth = await optionalAuth(req.headers.get('authorization'));
    const userId = auth?.user.sub ?? null;
    const day = today();
    let remaining: number | null;
    let giveBack: () => Promise<unknown>;

    if (userId) {
      const pass = await prisma.subscription.findFirst({
        where: { userId, status: 'ACTIVE', currentPeriodEnd: { gt: new Date() } },
        select: { id: true },
      });
      if (pass) {
        remaining = null;
        giveBack = async () => undefined;
      } else {
        const usage = await prisma.aiUsageDaily.upsert({
          where: { userId_usageDate: { userId, usageDate: day.date } },
          create: { userId, usageDate: day.date, messageCount: 1 },
          update: { messageCount: { increment: 1 } },
          select: { messageCount: true },
        });
        if (usage.messageCount > ACCOUNT_DAILY_QUOTA) return quotaExceeded(true);
        remaining = ACCOUNT_DAILY_QUOTA - usage.messageCount;
        giveBack = () =>
          prisma.aiUsageDaily.updateMany({
            where: { userId, usageDate: day.date, messageCount: { gt: 0 } },
            data: { messageCount: { decrement: 1 } },
          });
      }
    } else {
      const key = `${clientIp(req)}:${day.key}`;
      const { totalHits } = await guestStore.increment(key);
      if (totalHits > GUEST_DAILY_QUOTA) return quotaExceeded(false);
      remaining = GUEST_DAILY_QUOTA - totalHits;
      giveBack = () => guestStore.decrement(key);
    }

    const { messages, lessonContext, coachMode } = parsed.data;
    try {
      const reply = await askModel(messages, systemPrompt(lessonContext, coachMode !== false));
      return NextResponse.json({ reply, remaining });
    } catch (err) {
      log.warn('daraji ai-chat model failed', { err: (err as Error).message });
      try {
        await giveBack();
      } catch {
        // Le message reste compté : sans gravité.
      }
      return NextResponse.json(
        { error: 'AI_UNAVAILABLE', message: 'Erreur temporaire du service IA. Réessaie dans un instant.' },
        { status: 502 },
      );
    }
  });
}
