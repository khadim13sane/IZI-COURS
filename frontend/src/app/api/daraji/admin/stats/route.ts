// GET /api/daraji/admin/stats — compteurs du tableau de bord admin de Daraji.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;

    // « Pass actifs » : même définition que la vue d'ensemble (/api/admin/overview), soit des
    // élèves distincts ; sinon deux chiffres différents s'affichent côte à côte.
    const [featuredCount, assignmentsCount, submissionsCount, usersCount, activePasses] =
      await Promise.all([
        prisma.featuredItem.count({ where: { isActive: true } }),
        prisma.teacherAssignment.count(),
        prisma.assignmentSubmission.count(),
        prisma.user.count(),
        prisma.subscription.findMany({
          where: { status: 'ACTIVE', currentPeriodEnd: { gt: new Date() }, user: { role: 'USER' } },
          distinct: ['userId'],
          select: { userId: true },
        }),
      ]);
    const activePassCount = activePasses.length;

    return NextResponse.json(
      { featuredCount, assignmentsCount, submissionsCount, usersCount, activePassCount },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  });
}
