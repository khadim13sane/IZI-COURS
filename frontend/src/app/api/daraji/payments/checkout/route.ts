// POST /api/daraji/payments/checkout — { plan, returnUrl? } : crée le paiement
// Moneroo du Pass Daraji et renvoie l'URL de la page de paiement hébergée.
// La souscription naît ici en PENDING ; seul le webhook Moneroo l'active.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { requireAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { allowedOrigins } from '@/lib/server/cors';
import { isAllowedNext } from '@/lib/server/oauth/error-redirect';
import { initMonerooPayment } from '@/lib/server/payments/moneroo';
import { clientAppHome } from '@/lib/client-app';
import { PLAN_IDS, PLANS } from '@/lib/subscription-plans';
import { log } from '@/lib/server/observability/log';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const Body = z.object({
  plan: z.enum(PLAN_IDS),
  returnUrl: z.string().max(500).optional(),
});

/**
 * URL de retour après paiement : celle demandée si son origine est autorisée,
 * sinon l'accueil de Daraji (ou d'izikit). Jamais de fragment (#) : Moneroo
 * ajoute ?paymentId=…&paymentStatus=… et Daraji lit ?paiement=moneroo.
 */
function paymentReturnUrl(requested: string | undefined): string {
  const appUrl = process.env.APP_URL ?? '';
  const fallback = clientAppHome(process.env.CLIENT_APP_URL) ?? clientAppHome(appUrl) ?? 'http://localhost:3000/';
  const chosen = (requested && isAllowedNext(requested, appUrl || fallback, allowedOrigins())) || fallback;
  const url = new URL(chosen, fallback);
  url.hash = '';
  url.searchParams.set('paiement', 'moneroo');
  return url.toString();
}

function splitName(user: { email: string; firstName: string | null; lastName: string | null; name: string | null }) {
  const parts = (user.name ?? '').trim().split(/\s+/).filter(Boolean);
  return {
    firstName: user.firstName?.trim() || parts[0] || user.email.split('@')[0] || 'eleve',
    lastName: user.lastName?.trim() || parts.slice(1).join(' ') || '-',
  };
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;

    const auth = await requireAuth(req.headers.get('authorization'));
    if (auth instanceof NextResponse) return auth;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Formule invalide' },
        { status: 400 },
      );
    }
    if (!process.env.MONEROO_SECRET_KEY) {
      return NextResponse.json(
        { error: 'PAYMENTS_DISABLED', message: 'Le paiement en ligne n’est pas encore activé.' },
        { status: 503 },
      );
    }

    const userId = auth.user.sub;
    const active = await prisma.subscription.findFirst({
      where: { userId, status: 'ACTIVE', currentPeriodEnd: { gt: new Date() } },
      select: { id: true },
    });
    if (active) {
      return NextResponse.json(
        { error: 'SUBSCRIPTION_EXISTS', message: 'Tu as déjà un Pass Daraji actif.' },
        { status: 409 },
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { email: true, firstName: true, lastName: true, name: true },
    });
    if (!user) return NextResponse.json({ error: 'Account not found' }, { status: 401 });

    const plan = PLANS[parsed.data.plan];
    const now = new Date();
    // currentPeriodEnd provisoire : le webhook fixe la vraie période à l'activation.
    const subscription = await prisma.subscription.create({
      data: {
        userId,
        plan: plan.id,
        status: 'PENDING',
        provider: 'moneroo',
        amountFcfa: plan.amountFcfa,
        currentPeriodStart: now,
        currentPeriodEnd: now,
      },
      select: { id: true },
    });

    try {
      const { paymentId, checkoutUrl } = await initMonerooPayment({
        amountFcfa: plan.amountFcfa,
        description: `${plan.label} DaradjiSN`,
        customer: { email: user.email, ...splitName(user) },
        returnUrl: paymentReturnUrl(parsed.data.returnUrl),
        metadata: { subscription_id: subscription.id, plan: plan.id, user_id: userId },
      });
      await prisma.subscription.update({
        where: { id: subscription.id },
        data: { externalRef: paymentId },
      });
      return NextResponse.json({ checkoutUrl });
    } catch (err) {
      log.warn('moneroo checkout failed', { err: (err as Error).message, subscriptionId: subscription.id });
      await prisma.subscription.update({ where: { id: subscription.id }, data: { status: 'FAILED' } });
      return NextResponse.json(
        { error: 'PAYMENT_INIT_FAILED', message: 'Le paiement n’a pas pu démarrer. Réessaie dans un instant.' },
        { status: 502 },
      );
    }
  });
}
