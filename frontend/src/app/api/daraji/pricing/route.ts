// GET /api/daraji/pricing — formules actives du Pass, pour la page Pass de Daraji.
// Public : ce sont les prix affichés. Le montant facturé est relu en base à la création du paiement.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse } from 'next/server';
import { listPublicPlans } from '@/lib/server/daraji/pricing';

export async function GET(): Promise<NextResponse> {
  const plans = await listPublicPlans();
  return NextResponse.json(
    {
      currency: 'XOF',
      plans: plans.map((p) => ({
        id: p.id,
        label: p.label,
        priceFcfa: p.amountFcfa,
        days: p.days,
        badge: p.badge,
        benefits: p.benefits,
      })),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
