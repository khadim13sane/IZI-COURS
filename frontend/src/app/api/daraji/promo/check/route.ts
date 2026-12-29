// POST /api/daraji/promo/check — { code, plan } : dit à l'élève si son code est valable et quel
// prix il paiera. Indicatif seulement : le paiement relit et recalcule tout côté serveur.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { requireAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { PLAN_IDS } from '@/lib/subscription-plans';
import { getCheckoutPlan } from '@/lib/server/daraji/pricing';
import { PROMO_MESSAGES, resolvePromo } from '@/lib/server/daraji/promo';
import { promoCheckLimited } from '@/lib/server/daraji/promo-rate-limit';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const Body = z.object({ code: z.string().max(40), plan: z.enum(PLAN_IDS) });

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;
    const auth = await requireAuth(req.headers.get('authorization'));
    if (auth instanceof NextResponse) return auth;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'VALIDATION_FAILED' }, { status: 400 });
    }
    if (await promoCheckLimited(auth.user.sub)) {
      return NextResponse.json(
        { error: 'RATE_LIMITED', message: 'Trop d’essais. Patiente une minute.' },
        { status: 429, headers: { 'Retry-After': '60' } },
      );
    }
    const plan = await getCheckoutPlan(parsed.data.plan);
    if (!plan) {
      return NextResponse.json(
        { error: 'PLAN_UNAVAILABLE', message: 'Cette formule n’est plus proposée.' },
        { status: 409 },
      );
    }
    const result = await resolvePromo({
      code: parsed.data.code,
      baseAmount: plan.amountFcfa,
      userId: auth.user.sub,
    });
    const headers = { 'Cache-Control': 'private, no-store', 'x-request-id': ctx.requestId };
    if (!result.ok) {
      return NextResponse.json(
        { valid: false, reason: result.reason, message: PROMO_MESSAGES[result.reason] },
        { headers },
      );
    }
    return NextResponse.json(
      {
        valid: true,
        code: result.promo.code,
        baseFcfa: plan.amountFcfa,
        finalFcfa: result.final,
        discountFcfa: result.discount,
      },
      { headers },
    );
  });
}
