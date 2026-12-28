// Activation d'un Pass Daraji payé par Moneriz, partagée par le webhook signé et
// par le rapprochement (lecture de la session chez Moneriz avec la clé secrète).
// Mêmes règles des deux côtés : période fixée à l'activation, une seule activation.
import 'server-only';
import type { Prisma, PrismaClient } from '@prisma/client';
import { createNotification } from '@/lib/server/notifications';
import { PLANS, isPlanId, planDays } from '@/lib/subscription-plans';
import { log } from '@/lib/server/observability/log';

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Seules une tentative en attente (PENDING) ou abandonnée (FAILED, paiement tardif)
 * peuvent devenir ACTIVE : jamais un Pass annulé (paiement retourné, annulation)
 * ni expiré, même si une ancienne confirmation de paiement arrive en retard.
 */
export const ACTIVATABLE_STATUSES = ['PENDING', 'FAILED'];

/** Passe la souscription en ACTIVE. Renvoie la fin de période, ou null si elle ne pouvait pas l'être. */
export async function activateMonerizPass(
  tx: Prisma.TransactionClient,
  sub: { id: string; plan: string; checkoutSessionId: string | null },
  paymentId: string,
  sessionId: string | null,
): Promise<Date | null> {
  const start = new Date();
  const end = new Date(start.getTime() + planDays(sub.plan) * DAY_MS);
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

/** Notification « Pass Daraji activé ». Un échec n'annule pas l'activation. */
export async function notifyPassActivated(
  prisma: PrismaClient,
  sub: { id: string; userId: string; plan: string; amountFcfa: number },
  end: Date,
): Promise<void> {
  const label = isPlanId(sub.plan) ? PLANS[sub.plan].label : 'Pass Daraji';
  try {
    await createNotification(prisma, {
      userId: sub.userId,
      type: 'PAYMENT_RECEIVED',
      title: 'Pass Daraji activé',
      body: `Ton ${label} est actif jusqu’au ${end.toLocaleDateString('fr-FR')}.`,
      data: { subscriptionId: sub.id, plan: sub.plan, amountFcfa: sub.amountFcfa },
      dedupeKey: `pass-activated:${sub.id}`,
    });
  } catch (err) {
    log.warn('moneriz activation notification failed', { subscriptionId: sub.id, err: (err as Error).message });
  }
}
