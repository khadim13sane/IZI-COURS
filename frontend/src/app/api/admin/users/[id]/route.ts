// ADMIN-01 — GET /api/admin/users/[id] (detail).
//
// Sequence: makeRequestContext → withRequestContext → requireAdmin('ADMIN')
// → enforceAdminRateLimit → prisma.user.findUnique with the same PII-safe
// USER_SELECT shape as the list endpoint. 404 on miss with stable code
// USER_NOT_FOUND.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import type { Prisma } from '@prisma/client';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const USER_SELECT = {
  id: true,
  email: true,
  name: true,
  firstName: true,
  lastName: true,
  avatarUrl: true,
  role: true,
  status: true,
  emailVerifiedAt: true,
  createdAt: true,
  studentProfile: {
    select: {
      school: true,
      classId: true,
      seriesLabel: true,
      examGoal: true,
      xp: true,
      kind: true,
    },
  },
} as const satisfies Prisma.UserSelect;

const AI_WINDOW_DAYS = 30;

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const reqCtx = makeRequestContext(req.headers);
  return withRequestContext(reqCtx, async () => {
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;

    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const { id } = await ctx.params;
    const user = await prisma.user.findUnique({
      where: { id },
      select: USER_SELECT,
    });
    if (!user) {
      return NextResponse.json(
        { error: 'USER_NOT_FOUND', message: 'User not found' },
        { status: 404, headers: { 'x-request-id': reqCtx.requestId } },
      );
    }

    // Fiche élève : ce que Daraji enregistre vraiment (pas de consultations, non suivies).
    const since = new Date(Date.now() - AI_WINDOW_DAYS * 86_400_000);
    const [lessonsCompleted, tdRows, annalesUnlocked, mockExams, ai, subs] = await Promise.all([
      prisma.lessonProgress.count({ where: { userId: id, completed: true } }),
      prisma.tdProgress.findMany({ where: { userId: id }, select: { completedExercises: true } }),
      prisma.dissertationProgress.count({ where: { userId: id, unlocked: true } }),
      prisma.mockExamResult.count({ where: { userId: id } }),
      prisma.aiUsageDaily.aggregate({
        where: { userId: id, usageDate: { gte: since } },
        _sum: { messageCount: true },
      }),
      prisma.subscription.findMany({
        where: { userId: id },
        orderBy: { createdAt: 'desc' },
        take: 20,
        select: {
          id: true,
          plan: true,
          status: true,
          provider: true,
          amountFcfa: true,
          durationDays: true,
          currentPeriodEnd: true,
          createdAt: true,
          externalRef: true,
        },
      }),
    ]);

    const { studentProfile, ...account } = user;
    return NextResponse.json(
      {
        user: account,
        profile: studentProfile ?? null,
        activity: {
          lessonsCompleted,
          tdStarted: tdRows.length,
          tdExercisesDone: tdRows.reduce((n, r) => n + r.completedExercises.length, 0),
          annalesUnlocked,
          mockExams,
          aiMessages30d: ai._sum.messageCount ?? 0,
        },
        // `paid` : le prestataire a confirmé un paiement (référence enregistrée). La
        // référence elle-même n'est pas exposée.
        payments: subs.map(({ externalRef, ...sub }) => ({ ...sub, paid: externalRef !== null })),
      },
      { headers: { 'x-request-id': reqCtx.requestId } },
    );
  });
}
