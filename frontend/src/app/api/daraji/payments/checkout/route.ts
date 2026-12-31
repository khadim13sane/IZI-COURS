// POST /api/daraji/payments/checkout — { plan, returnUrl? } : crée le paiement
// du Pass Daraji et renvoie l'URL de la page de paiement hébergée.
// Prestataire : Moneriz dès que MONERIZ_SECRET_KEY est défini, sinon Moneroo.
// La souscription naît ici en PENDING ; seul le webhook du prestataire l'active.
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
import { monerizMode } from '@/lib/server/payments/moneriz';
import { startMonerizCheckout } from '@/lib/server/daraji/moneriz-checkout';
import { clientAppHome } from '@/lib/client-app';
import { PLAN_IDS } from '@/lib/subscription-plans';
import { getCheckoutPlan } from '@/lib/server/daraji/pricing';
import { PROMO_MESSAGES, resolvePromo } from '@/lib/server/daraji/promo';
import { log } from '@/lib/server/observability/log';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';
import { RENEW_WINDOW_MS } from '@/lib/server/daraji/pass-activation';

const Body = z.object({
  plan: z.enum(PLAN_IDS),
  returnUrl: z.string().max(500).optional(),
  promoCode: z.string().max(40).optional(),
});

/**
 * URL de retour après paiement : celle demandée si son origine est autorisée,
 * sinon l'accueil de Daraji (ou d'izikit). Jamais de fragment (#) : le
 * prestataire ajoute ses paramètres et Daraji lit ?paiement=<prestataire>.
 */
function paymentBaseUrl(requested: string | undefined): URL {
  const appUrl = process.env.APP_URL ?? '';
  const fallback =
    clientAppHome(process.env.CLIENT_APP_URL) ?? clientAppHome(appUrl) ?? 'http://localhost:3000/';
  const chosen =
    (requested && isAllowedNext(requested, appUrl || fallback, allowedOrigins())) || fallback;
  const url = new URL(chosen, fallback);
  url.hash = '';
  return url;
}

function paymentReturnUrl(requested: string | undefined, subscriptionId: string): string {
  const url = paymentBaseUrl(requested);
  url.searchParams.set('paiement', 'moneroo');
  url.searchParams.set('commande', subscriptionId);
  return url.toString();
}

const PAYMENTS_DISABLED = () =>
  NextResponse.json(
    { error: 'PAYMENTS_DISABLED', message: 'Le paiement en ligne n’est pas encore activé.' },
    { status: 503 },
  );

function splitName(user: {
  email: string;
  firstName: string | null;
  lastName: string | null;
  name: string | null;
}) {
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
    const monerizKey = process.env.MONERIZ_SECRET_KEY ?? '';
    const mode = monerizMode(monerizKey);
    if (monerizKey && !mode) {
      log.warn('MONERIZ_SECRET_KEY is neither izp_test_ nor izp_live_', {});
      return PAYMENTS_DISABLED();
    }
    if (!mode && !process.env.MONEROO_SECRET_KEY) return PAYMENTS_DISABLED();

    const userId = auth.user.sub;
    // Renouvellement possible pendant les 7 derniers jours du Pass ; avant, refus
    // (évite un second achat par erreur). Les jours restants ne sont pas perdus :
    // le nouveau Pass commence à la fin de l'actuel (passPeriod).
    const active = await prisma.subscription.findFirst({
      where: {
        userId,
        status: 'ACTIVE',
        currentPeriodEnd: { gt: new Date(Date.now() + RENEW_WINDOW_MS) },
      },
      orderBy: { currentPeriodEnd: 'desc' },
      select: { id: true, currentPeriodEnd: true },
    });
    if (active) {
      return NextResponse.json(
        {
          error: 'SUBSCRIPTION_EXISTS',
          message: 'Tu as déjà un Pass Daraji actif.',
          renewableFrom: new Date(
            active.currentPeriodEnd.getTime() - RENEW_WINDOW_MS,
          ).toISOString(),
        },
        { status: 409 },
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { email: true, firstName: true, lastName: true, name: true },
    });
    if (!user) return NextResponse.json({ error: 'Account not found' }, { status: 401 });

    // Prix et durée relus en base : le navigateur n'envoie que le nom de la formule.
    const basePlan = await getCheckoutPlan(parsed.data.plan);
    if (!basePlan) {
      return NextResponse.json(
        { error: 'PLAN_UNAVAILABLE', message: 'Cette formule n’est plus proposée.' },
        { status: 409 },
      );
    }

    // Code promo : relu et recalculé ici. Un code refusé n'est jamais ignoré en silence :
    // l'élève ne doit pas payer plein tarif en croyant avoir sa réduction.
    let plan = basePlan;
    let promo: { id: string; discountFcfa: number } | undefined;
    if (parsed.data.promoCode?.trim()) {
      const resolved = await resolvePromo({
        code: parsed.data.promoCode,
        baseAmount: basePlan.amountFcfa,
        userId,
      });
      if (!resolved.ok) {
        return NextResponse.json(
          {
            error: 'PROMO_INVALID',
            reason: resolved.reason,
            message: PROMO_MESSAGES[resolved.reason],
          },
          { status: 422 },
        );
      }
      plan = { ...basePlan, amountFcfa: resolved.final };
      promo = { id: resolved.promo.id, discountFcfa: resolved.discount };
    }

    if (mode) {
      const result = await startMonerizCheckout({
        userId,
        user,
        plan,
        mode,
        secret: monerizKey,
        returnUrl: paymentBaseUrl(parsed.data.returnUrl),
        ...(promo ? { promo } : {}),
      });
      if (result.ok) return NextResponse.json({ checkoutUrl: result.checkoutUrl });
      return NextResponse.json(
        { error: result.error, message: result.message },
        { status: result.status },
      );
    }

    const now = new Date();
    // currentPeriodEnd provisoire : le webhook fixe la vraie période à l'activation.
    const subscription = await prisma.subscription.create({
      data: {
        userId,
        plan: plan.id,
        status: 'PENDING',
        provider: 'moneroo',
        amountFcfa: plan.amountFcfa,
        durationDays: plan.days,
        ...(plan.accessEndsAt ? { accessEndsAt: plan.accessEndsAt } : {}),
        ...(promo ? { promoCodeId: promo.id, discountFcfa: promo.discountFcfa } : {}),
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
        returnUrl: paymentReturnUrl(parsed.data.returnUrl, subscription.id),
        metadata: { subscription_id: subscription.id, plan: plan.id, user_id: userId },
      });
      await prisma.subscription.update({
        where: { id: subscription.id },
        data: { externalRef: paymentId },
      });
      return NextResponse.json({ checkoutUrl });
    } catch (err) {
      log.warn('moneroo checkout failed', {
        err: (err as Error).message,
        subscriptionId: subscription.id,
      });
      await prisma.subscription.update({
        where: { id: subscription.id },
        data: { status: 'FAILED' },
      });
      return NextResponse.json(
        {
          error: 'PAYMENT_INIT_FAILED',
          message: 'Le paiement n’a pas pu démarrer. Réessaie dans un instant.',
        },
        { status: 502 },
      );
    }
  });
}
