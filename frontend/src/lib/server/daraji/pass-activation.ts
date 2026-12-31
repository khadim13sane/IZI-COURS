// Activation d'un Pass Daraji payé par Moneriz, partagée par le webhook signé et
// par le rapprochement (lecture de la session chez Moneriz avec la clé secrète).
// Mêmes règles des deux côtés : période fixée à l'activation, une seule activation.
import 'server-only';
import type { Prisma, PrismaClient } from '@prisma/client';
import { createNotification } from '@/lib/server/notifications';
import { PLANS, frozenDays, isPlanId } from '@/lib/subscription-plans';
import { log } from '@/lib/server/observability/log';

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Seules une tentative en attente (PENDING) ou abandonnée (FAILED, paiement tardif)
 * peuvent devenir ACTIVE : jamais un Pass annulé (paiement retourné, annulation)
 * ni expiré, même si une ancienne confirmation de paiement arrive en retard.
 */
export const ACTIVATABLE_STATUSES = ['PENDING', 'FAILED'];

/** Un Pass peut être renouvelé pendant ses 7 derniers jours. */
export const RENEW_WINDOW_MS = 7 * DAY_MS;

/**
 * Période d'un Pass qu'on active. Renouvellement anticipé : le nouveau Pass
 * commence à la fin du Pass encore actif, pour que l'élève ne perde aucun jour.
 */
export async function passPeriod(
  tx: Prisma.TransactionClient,
  sub: { id: string; userId: string; plan: string },
): Promise<{ start: Date; end: Date }> {
  const now = new Date();
  const current = await tx.subscription.findFirst({
    where: {
      userId: sub.userId,
      status: 'ACTIVE',
      id: { not: sub.id },
      currentPeriodEnd: { gt: now },
    },
    orderBy: { currentPeriodEnd: 'desc' },
    select: { currentPeriodEnd: true },
  });
  const start = current ? current.currentPeriodEnd : now;
  // Durée figée à la création du paiement (null pour une ancienne ligne : durée de la formule).
  // Année scolaire : la date de fin fixe figée au paiement l'emporte, sauf si elle est déjà passée
  // (paiement confirmé très tard) : l'élève a payé, il reçoit alors la durée figée plutôt qu'un Pass vide.
  const frozen = await tx.subscription.findUnique({
    where: { id: sub.id },
    select: { durationDays: true, accessEndsAt: true },
  });
  if (frozen?.accessEndsAt && frozen.accessEndsAt.getTime() > start.getTime()) {
    return { start, end: frozen.accessEndsAt };
  }
  return {
    start,
    end: new Date(start.getTime() + frozenDays(frozen?.durationDays, sub.plan) * DAY_MS),
  };
}

/** Passe la souscription en ACTIVE. Renvoie la fin de période, ou null si elle ne pouvait pas l'être. */
export async function activateMonerizPass(
  tx: Prisma.TransactionClient,
  sub: { id: string; userId: string; plan: string; checkoutSessionId: string | null },
  paymentId: string,
  sessionId: string | null,
): Promise<Date | null> {
  const { start, end } = await passPeriod(tx, sub);
  const r = await tx.subscription.updateMany({
    where: { id: sub.id, status: { in: ACTIVATABLE_STATUSES } },
    data: {
      status: 'ACTIVE',
      currentPeriodStart: start,
      currentPeriodEnd: end,
      externalRef: paymentId,
      checkoutSessionId: sub.checkoutSessionId ?? sessionId,
    },
  });
  return r.count === 1 ? end : null;
}

/** Notification « Pass Daradji activé ». Un échec n'annule pas l'activation. */
export async function notifyPassActivated(
  prisma: PrismaClient,
  sub: { id: string; userId: string; plan: string; amountFcfa: number },
  end: Date,
): Promise<void> {
  const label = isPlanId(sub.plan) ? PLANS[sub.plan].label : 'Pass Daradji';
  try {
    await createNotification(prisma, {
      userId: sub.userId,
      type: 'PAYMENT_RECEIVED',
      title: 'Pass Daradji activé',
      body: `Ton ${label} est actif jusqu’au ${end.toLocaleDateString('fr-FR')}.`,
      data: { subscriptionId: sub.id, plan: sub.plan, amountFcfa: sub.amountFcfa },
      dedupeKey: `pass-activated:${sub.id}`,
    });
  } catch (err) {
    log.warn('moneriz activation notification failed', {
      subscriptionId: sub.id,
      err: (err as Error).message,
    });
  }
}
