// Rapprochement d'une tentative Moneriz en attente. Si le webhook s'est perdu
// (adresse ou secret changés, panne), izikit lit lui-même la session chez Moneriz
// avec sa clé secrète, d'un serveur à l'autre : jamais sur la foi du navigateur.
// Le Pass n'est activé que si la session est payée ET correspond exactement à la
// tentative (mode, montant, devise, référence).
import 'server-only';
import { prisma } from '@/lib/server/prisma';
import { fetchMonerizCheckoutSession, type MonerizMode } from '@/lib/server/payments/moneriz';
import { activateMonerizPass, notifyPassActivated } from '@/lib/server/daraji/pass-activation';
import { log } from '@/lib/server/observability/log';

export type ReconcileOutcome = 'activated' | 'open' | 'closed' | 'unknown';

export interface PendingMonerizAttempt {
  id: string;
  userId: string;
  plan: string;
  amountFcfa: number;
  checkoutMode: string | null;
  checkoutSessionId: string | null;
}

export async function reconcileMonerizAttempt(
  attempt: PendingMonerizAttempt,
  secret: string,
  mode: MonerizMode,
  opts: { timeoutMs?: number } = {},
): Promise<ReconcileOutcome> {
  if (!attempt.checkoutSessionId) return 'unknown';
  const state = await fetchMonerizCheckoutSession(attempt.checkoutSessionId, secret, opts.timeoutMs ?? 8000);
  if (!state) return 'unknown';

  const mismatch =
    state.mode !== mode ||
    attempt.checkoutMode !== mode ||
    state.amount !== attempt.amountFcfa ||
    state.currency !== 'XOF' ||
    state.reference !== attempt.id ||
    state.orderId !== attempt.id;
  if (mismatch) {
    log.warn('moneriz session does not match its subscription', { subscriptionId: attempt.id, sessionId: state.id });
    return 'unknown';
  }

  if (state.status === 'complete' && state.paymentStatus === 'paid' && state.paymentId) {
    const paymentId = state.paymentId;
    const end = await prisma.$transaction((tx) => activateMonerizPass(tx, attempt, paymentId, state.id));
    if (end) {
      log.info('moneriz pass activated by reconciliation', { subscriptionId: attempt.id });
      await notifyPassActivated(prisma, attempt, end);
    }
    return 'activated';
  }
  return state.status === 'open' ? 'open' : 'closed';
}
