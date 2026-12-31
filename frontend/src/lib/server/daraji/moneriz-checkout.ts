// Paiement du Pass Daraji par Moneriz : une tentative durable par élève.
// 1. La souscription PENDING (référence, clé d'idempotence, corps figé) est
//    enregistrée AVANT l'appel à Moneriz.
// 2. Un nouveau clic dans la fenêtre de reprise retrouve la même tentative :
//    même session si elle est connue, sinon même clé et même corps.
// 3. Le webhook signé (api/webhooks/moneriz) active le Pass. Avant de reprendre
//    ou d'abandonner une tentative dont la session est connue, izikit lit cette
//    session chez Moneriz : payée, il active le Pass (webhook perdu) ; expirée,
//    il ouvre une nouvelle page au lieu de renvoyer vers une page fermée.
import 'server-only';
import { randomUUID } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/server/prisma';
import {
  createMonerizCheckoutSession,
  type MonerizCheckoutRequest,
  type MonerizMode,
} from '@/lib/server/payments/moneriz';
import type { Plan } from '@/lib/subscription-plans';
import { reconcileMonerizAttempt } from '@/lib/server/daraji/moneriz-reconcile';
import { log } from '@/lib/server/observability/log';

/** La session Moneriz expire après 30 minutes : on ne la propose plus au-delà de 25. */
const SESSION_MINUTES = 30;
const REUSE_WINDOW_MS = 25 * 60 * 1000;
/**
 * Une tentative dont l'issue n'est pas certaine (Moneriz illisible, paiement en
 * cours de confirmation) bloque un nouveau paiement pendant 24 h : sinon l'élève
 * pourrait payer deux fois. Au-delà, sa session a expiré depuis longtemps ; un
 * webhook tardif activerait quand même la tentative abandonnée (FAILED).
 */
const UNCERTAIN_GUARD_MS = 24 * 60 * 60 * 1000;

export type CheckoutResult =
  { ok: true; checkoutUrl: string } | { ok: false; status: number; error: string; message: string };

interface Attempt {
  id: string;
  userId: string;
  plan: string;
  amountFcfa: number;
  checkoutSessionId: string | null;
  checkoutMode: string | null;
  createdAt: Date;
  idempotencyKey: string | null;
  checkoutRequest: Prisma.JsonValue | null;
  checkoutUrl: string | null;
  promoCodeId: string | null;
}

const ATTEMPT_SELECT = {
  id: true,
  userId: true,
  plan: true,
  amountFcfa: true,
  checkoutSessionId: true,
  checkoutMode: true,
  createdAt: true,
  idempotencyKey: true,
  checkoutRequest: true,
  checkoutUrl: true,
  promoCodeId: true,
} as const;

const UNKNOWN: CheckoutResult = {
  ok: false,
  status: 503,
  error: 'CHECKOUT_RESULT_UNKNOWN',
  message:
    'Le paiement met du temps à répondre. Réessaie dans un instant : tu retrouveras le même paiement.',
};
const ALREADY_ACTIVE: CheckoutResult = {
  ok: false,
  status: 409,
  error: 'SUBSCRIPTION_EXISTS',
  message: 'Ton paiement est bien arrivé : ton Pass Daraji est actif.',
};
const PROCESSING: CheckoutResult = {
  ok: false,
  status: 409,
  error: 'PAYMENT_PROCESSING',
  message:
    'Ton paiement précédent est en cours de confirmation. Patiente quelques minutes : tu ne paieras pas deux fois.',
};
const DISABLED: CheckoutResult = {
  ok: false,
  status: 503,
  error: 'PAYMENTS_DISABLED',
  message: 'Le paiement en ligne n’est pas encore activé.',
};
const INIT_FAILED: CheckoutResult = {
  ok: false,
  status: 502,
  error: 'PAYMENT_INIT_FAILED',
  message: 'Le paiement n’a pas pu démarrer. Réessaie dans un instant.',
};

function isUniqueViolation(err: unknown): boolean {
  return typeof err === 'object' && err !== null && (err as { code?: unknown }).code === 'P2002';
}

function customerOf(user: {
  email: string;
  firstName: string | null;
  lastName: string | null;
  name: string | null;
}) {
  const name =
    [user.firstName?.trim(), user.lastName?.trim()].filter(Boolean).join(' ') ||
    user.name?.trim() ||
    '';
  const customer: { name?: string; email?: string } = {};
  if (name.length >= 2 && name.length <= 100) customer.name = name;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email) && user.email.length <= 254)
    customer.email = user.email;
  return Object.keys(customer).length ? customer : undefined;
}

function reusable(
  attempt: Attempt,
  planId: string,
  mode: MonerizMode,
  now: number,
  promoCodeId: string | null,
): boolean {
  return (
    attempt.plan === planId &&
    // Un autre code (ou plus de code) change le montant : il faut une nouvelle tentative.
    (attempt.promoCodeId ?? null) === promoCodeId &&
    attempt.checkoutMode === mode &&
    now - attempt.createdAt.getTime() < REUSE_WINDOW_MS &&
    !!attempt.idempotencyKey &&
    attempt.checkoutRequest !== null
  );
}

export async function startMonerizCheckout(input: {
  userId: string;
  user: { email: string; firstName: string | null; lastName: string | null; name: string | null };
  plan: Plan & { accessEndsAt?: Date };
  mode: MonerizMode;
  secret: string;
  /** URL de retour Daraji sans paramètre paiement (déjà filtrée par origine). */
  returnUrl: URL;
  /** Code promo déjà contrôlé : `plan.amountFcfa` est alors le montant réduit. */
  promo?: { id: string; discountFcfa: number };
}): Promise<CheckoutResult> {
  const { userId, plan, mode, secret } = input;
  const promoId = input.promo?.id ?? null;
  const pendingWhere = { userId, provider: 'moneriz', status: 'PENDING' };

  let attempt: Attempt | null = await prisma.subscription.findFirst({
    where: pendingWhere,
    select: ATTEMPT_SELECT,
  });
  if (attempt?.checkoutSessionId) {
    const state = await reconcileMonerizAttempt(attempt, secret, mode);
    const recent = Date.now() - attempt.createdAt.getTime() < UNCERTAIN_GUARD_MS;
    if (state === 'activated') return ALREADY_ACTIVE;
    if (state === 'processing' && recent) return PROCESSING;
    if (state === 'unknown' && recent && !reusable(attempt, plan.id, mode, Date.now(), promoId))
      return UNKNOWN;
    if (state === 'closed' || state === 'invalid') {
      await prisma.subscription.updateMany({
        where: { id: attempt.id, status: 'PENDING' },
        data: { status: 'FAILED' },
      });
      attempt = null;
    } else if (
      state === 'open' &&
      attempt.checkoutUrl &&
      attempt.plan === plan.id &&
      (attempt.promoCodeId ?? null) === promoId &&
      attempt.checkoutMode === mode
    ) {
      // Page encore payable (même au-delà de 25 min) : la rouvrir plutôt qu'en créer une seconde.
      return { ok: true, checkoutUrl: attempt.checkoutUrl };
    }
  }
  if (attempt && !reusable(attempt, plan.id, mode, Date.now(), promoId)) {
    // Tentative ancienne ou autre formule : abandonnée. Un paiement tardif l'activera quand même.
    await prisma.subscription.updateMany({
      where: { id: attempt.id, status: 'PENDING' },
      data: { status: 'FAILED' },
    });
    attempt = null;
  }

  if (!attempt) {
    const id = randomUUID();
    const success = new URL(input.returnUrl);
    success.searchParams.set('paiement', 'moneriz');
    // La page de retour relit cette commande-là (et pas « le dernier paiement »).
    success.searchParams.set('commande', id);
    const cancel = new URL(success);
    cancel.searchParams.set('annule', '1');
    const customer = customerOf(input.user);
    const request: MonerizCheckoutRequest = {
      amount: plan.amountFcfa,
      currency: 'XOF',
      title: `${plan.label} DaradjiSN`,
      country: 'SN',
      reference: id,
      ...(customer ? { customer } : {}),
      metadata: { orderId: id, plan: plan.id, userId },
      integrationMode: 'redirect',
      successUrl: success.toString(),
      cancelUrl: cancel.toString(),
      expiresInMinutes: SESSION_MINUTES,
    };
    const now = new Date();
    try {
      attempt = await prisma.subscription.create({
        data: {
          id,
          userId,
          plan: plan.id,
          status: 'PENDING',
          provider: 'moneriz',
          amountFcfa: plan.amountFcfa,
          durationDays: plan.days,
          ...(plan.accessEndsAt ? { accessEndsAt: plan.accessEndsAt } : {}),
          ...(input.promo
            ? { promoCodeId: input.promo.id, discountFcfa: input.promo.discountFcfa }
            : {}),
          checkoutMode: mode,
          idempotencyKey: `daraji-${mode}-checkout-${id}`,
          checkoutRequest: request as unknown as Prisma.InputJsonValue,
          currentPeriodStart: now,
          // Provisoire : le webhook fixe la vraie période à l'activation.
          currentPeriodEnd: now,
        },
        select: ATTEMPT_SELECT,
      });
    } catch (err) {
      if (!isUniqueViolation(err)) throw err;
      // Clic concurrent : l'autre requête a ouvert la tentative, on la reprend.
      attempt = await prisma.subscription.findFirst({
        where: pendingWhere,
        select: ATTEMPT_SELECT,
      });
      if (!attempt || !reusable(attempt, plan.id, mode, Date.now(), promoId)) return UNKNOWN;
    }
  }

  if (attempt.checkoutUrl) return { ok: true, checkoutUrl: attempt.checkoutUrl };

  const outcome = await createMonerizCheckoutSession(
    attempt.checkoutRequest as unknown as MonerizCheckoutRequest,
    attempt.idempotencyKey as string,
    secret,
  );

  if (outcome.kind === 'created') {
    // Associe la session sans toucher au statut (un webhook a pu activer le Pass entre-temps).
    await prisma.subscription.updateMany({
      where: { id: attempt.id, checkoutSessionId: null },
      data: { checkoutSessionId: outcome.session.id, checkoutUrl: outcome.session.checkoutUrl },
    });
    return { ok: true, checkoutUrl: outcome.session.checkoutUrl };
  }

  if (outcome.kind === 'unknown') {
    log.warn('moneriz checkout result unknown', { subscriptionId: attempt.id, code: outcome.code });
    return UNKNOWN;
  }

  log.warn('moneriz checkout refused', {
    subscriptionId: attempt.id,
    status: outcome.httpStatus,
    code: outcome.code,
  });
  await prisma.subscription.updateMany({
    where: { id: attempt.id, status: 'PENDING' },
    data: { status: 'FAILED' },
  });
  // Clé refusée, identité marchand non validée : problème de configuration, pas de l'élève.
  if (outcome.httpStatus === 401 || outcome.httpStatus === 403) return DISABLED;
  return INIT_FAILED;
}
