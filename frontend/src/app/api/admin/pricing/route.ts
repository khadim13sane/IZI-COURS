// GET /api/admin/pricing — toutes les formules (actives ou non), avec leur version et
// les derniers changements de prix.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { annualOffer, readPassSeason } from '@/lib/server/daraji/pass-season';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const plans = await prisma.pricingPlan.findMany({ orderBy: { durationDays: 'asc' } });
    const history = await prisma.pricingHistory.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20,
      select: {
        id: true,
        plan: { select: { code: true } },
        oldPriceFcfa: true,
        newPriceFcfa: true,
        oldDurationDays: true,
        newDurationDays: true,
        createdAt: true,
      },
    });
    // Saison de l'offre « Année scolaire » : dates saisies + état de la vente à cet instant.
    const season = await readPassSeason();
    const offer = annualOffer(season);
    return NextResponse.json(
      {
        plans,
        history,
        season: { ...season, annualOpen: offer.open, canEdit: auth.admin.role === 'SUPERADMIN' },
      },
      { headers: { 'x-request-id': ctx.requestId, 'Cache-Control': 'no-store' } },
    );
  });
}
