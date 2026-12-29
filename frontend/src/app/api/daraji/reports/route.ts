// POST /api/daraji/reports — { kind, targetId, targetLabel, message } → 201 { id }.
// Un élève connecté signale une erreur dans une leçon, un TD, une annale ou un quiz.
// Le statut et la priorité sont toujours fixés par le serveur ; 10 signalements par 24 h au plus.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { requireAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const DAILY_LIMIT = 10;

const Body = z.object({
  kind: z.enum(['lesson', 'td', 'annale', 'quiz', 'other']),
  targetId: z.string().trim().min(1).max(160),
  targetLabel: z.string().trim().min(1).max(200),
  message: z.string().trim().min(5).max(1000),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;
    const auth = await requireAuth();
    if (auth instanceof NextResponse) return auth;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'VALIDATION_FAILED',
          message: 'Décris l’erreur en 5 à 1000 caractères.',
        },
        { status: 400 },
      );
    }

    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const recent = await prisma.contentReport.count({
      where: { userId: auth.user.sub, createdAt: { gte: since } },
    });
    if (recent >= DAILY_LIMIT) {
      return NextResponse.json({ error: 'TOO_MANY_REPORTS' }, { status: 429 });
    }

    const created = await prisma.contentReport.create({
      data: { ...parsed.data, userId: auth.user.sub },
      select: { id: true },
    });
    return NextResponse.json(
      { id: created.id },
      { status: 201, headers: { 'x-request-id': ctx.requestId } },
    );
  });
}
