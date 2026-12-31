// POST /api/daraji/ai-chat — { messages, lessonContext?, coachMode? } → { reply, remaining: null }.
// Assistant IA de Daraji, réservé au Pass Daraji actif (décision du propriétaire,
// 2026-12-27) : sans limite pour ses titulaires, ouvert aussi aux administrateurs
// (comme la vue Daraji). Invité → 401 ; compte sans Pass → 403 PASS_REQUIRED.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { requireAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { aiEnabled, askModel } from '@/lib/server/ai/chat-provider';
import { isAssistantEnabled, recordAssistantUse } from '@/lib/server/admin/assistant';
import { log } from '@/lib/server/observability/log';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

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
    .refine(
      (list) => list[list.length - 1]?.role === 'user',
      'last message must come from the student',
    ),
  lessonContext: z.string().trim().max(140).optional(),
  coachMode: z.boolean().optional(),
});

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

async function canUseAssistant(userId: string): Promise<boolean> {
  const pass = await prisma.subscription.findFirst({
    where: { userId, status: 'ACTIVE', currentPeriodEnd: { gt: new Date() } },
    select: { id: true },
  });
  if (pass) return true;
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { role: true } });
  return user?.role === 'ADMIN' || user?.role === 'SUPERADMIN';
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

    const auth = await requireAuth(req.headers.get('authorization'));
    if (auth instanceof NextResponse) return auth;

    if (!(await canUseAssistant(auth.user.sub))) {
      return NextResponse.json(
        { error: 'PASS_REQUIRED', message: 'L’assistant Daradji est réservé au Pass Daradji.' },
        { status: 403 },
      );
    }

    if (!(await isAssistantEnabled())) {
      return NextResponse.json(
        {
          error: 'AI_PAUSED',
          message: 'L’assistant est momentanément suspendu. Réessaie plus tard.',
        },
        { status: 503 },
      );
    }

    const { messages, lessonContext, coachMode } = parsed.data;
    try {
      const reply = await askModel(messages, systemPrompt(lessonContext, coachMode !== false));
      await recordAssistantUse(auth.user.sub);
      return NextResponse.json({ reply, remaining: null });
    } catch (err) {
      log.warn('daraji ai-chat model failed', { err: (err as Error).message });
      return NextResponse.json(
        {
          error: 'AI_UNAVAILABLE',
          message: 'Erreur temporaire du service IA. Réessaie dans un instant.',
        },
        { status: 502 },
      );
    }
  });
}
