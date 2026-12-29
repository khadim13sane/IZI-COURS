// GET /api/admin/reports — signalements d'erreurs de contenu, du plus récent au plus ancien.
// Filtre : status (NEW | IN_PROGRESS | FIXED). `openCount` = ceux qui restent à traiter.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import type { Prisma } from '@prisma/client';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { buildPage, clampLimit, cursorWhere, decodeCursor } from '@/lib/server/pagination/paginate';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const STATUSES = ['NEW', 'IN_PROGRESS', 'FIXED'];

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const url = req.nextUrl;
    const limit = clampLimit(url.searchParams.get('limit'));
    const status = url.searchParams.get('status');
    const where: Prisma.ContentReportWhereInput = {
      ...(status && STATUSES.includes(status) ? { status } : {}),
      ...cursorWhere(decodeCursor(url.searchParams.get('cursor'))),
    };

    const [rows, openCount] = await Promise.all([
      prisma.contentReport.findMany({
        where,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: limit + 1,
        include: { user: { select: { id: true, email: true, name: true } } },
      }),
      prisma.contentReport.count({ where: { status: { in: ['NEW', 'IN_PROGRESS'] } } }),
    ]);
    return NextResponse.json(
      { ...buildPage(rows, limit), openCount },
      { headers: { 'x-request-id': ctx.requestId } },
    );
  });
}
