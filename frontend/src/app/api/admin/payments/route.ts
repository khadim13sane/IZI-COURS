// GET /api/admin/payments — paiements (souscriptions) filtrables, avec revenus.
// Filtres : status (PAID | PENDING | FAILED | CANCELED | ACTIVE | EXPIRED), plan, days (7|30|90).
// Les revenus ne comptent que les paiements confirmés par le prestataire (référence présente) :
// brut, commission de 5 % et net. Les références du prestataire ne sortent jamais d'ici.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { buildPage, clampLimit, cursorWhere, decodeCursor } from '@/lib/server/pagination/paginate';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';
import {
  PAID_WHERE,
  paymentLabelOf,
  paymentsWhere,
  revenueFrom,
} from '@/lib/server/admin/payments';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const url = req.nextUrl;
    const limit = clampLimit(url.searchParams.get('limit'));
    const cursor = decodeCursor(url.searchParams.get('cursor'));
    const filters = paymentsWhere(url.searchParams, new Date());
    // Les revenus suivent la formule et la période choisies, pas le filtre de statut.
    const { status: _status, externalRef: _ref, ...scope } = filters;
    void _status;
    void _ref;

    const [rows, paid, pendingCount, failedCount] = await Promise.all([
      prisma.subscription.findMany({
        where: { ...filters, ...cursorWhere(cursor) },
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: limit + 1,
        select: {
          id: true,
          plan: true,
          status: true,
          provider: true,
          amountFcfa: true,
          externalRef: true,
          checkoutSessionId: true,
          createdAt: true,
          user: { select: { id: true, email: true, name: true, firstName: true, lastName: true } },
        },
      }),
      prisma.subscription.aggregate({
        where: { ...scope, ...PAID_WHERE },
        _sum: { amountFcfa: true },
      }),
      prisma.subscription.count({ where: { ...scope, status: 'PENDING' } }),
      prisma.subscription.count({ where: { ...scope, status: 'FAILED' } }),
    ]);

    const page = buildPage(rows, limit);
    const items = page.items.map((s) => ({
      id: s.id,
      user: s.user,
      plan: s.plan,
      status: s.status,
      label: paymentLabelOf(s),
      provider: s.provider,
      amountFcfa: s.amountFcfa,
      createdAt: s.createdAt,
      canReconcile:
        s.provider === 'moneriz' &&
        s.checkoutSessionId !== null &&
        (s.status === 'PENDING' || s.status === 'FAILED'),
    }));
    const kpis = { ...revenueFrom(paid._sum.amountFcfa ?? 0), pendingCount, failedCount };
    return NextResponse.json(
      { ...page, items, kpis },
      { headers: { 'x-request-id': ctx.requestId } },
    );
  });
}
