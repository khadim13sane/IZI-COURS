// Rapprochement Moneriz d'une tentative en attente, borné pour une page que
// l'élève rafraîchit : au plus une lecture chez Moneriz toutes les 15 s par
// tentative, même avec plusieurs onglets ou un client trop insistant.
// Même garde-fou que /api/daraji/session ; le webhook n'est pas concerné.
import 'server-only';
import { prisma } from '@/lib/server/prisma';
import type { MonerizMode } from '@/lib/server/payments/moneriz';
import {
  reconcileMonerizAttempt,
  type PendingMonerizAttempt,
  type ReconcileOutcome,
} from '@/lib/server/daraji/moneriz-reconcile';
import { log } from '@/lib/server/observability/log';

const RECONCILE_INTERVAL_MS = 15_000;
const RECONCILE_TIMEOUT_MS = 3000;

/** 'throttled' : une autre lecture est trop récente, rien n'a été demandé à Moneriz. */
export async function reconcilePendingThrottled(
  attempt: PendingMonerizAttempt,
  secret: string,
  mode: MonerizMode,
): Promise<ReconcileOutcome | 'throttled'> {
  try {
    const claim = await prisma.subscription.updateMany({
      where: {
        id: attempt.id,
        status: 'PENDING',
        updatedAt: { lt: new Date(Date.now() - RECONCILE_INTERVAL_MS) },
      },
      data: { updatedAt: new Date() },
    });
    if (claim.count !== 1) return 'throttled';
    const outcome = await reconcileMonerizAttempt(attempt, secret, mode, {
      timeoutMs: RECONCILE_TIMEOUT_MS,
    });
    if (outcome === 'closed') {
      // Session expirée chez Moneriz : plus rien à attendre (un webhook tardif peut
      // toujours activer une tentative FAILED).
      await prisma.subscription.updateMany({
        where: { id: attempt.id, status: 'PENDING' },
        data: { status: 'FAILED' },
      });
    }
    return outcome;
  } catch (err) {
    log.warn('moneriz reconciliation on payment return failed', {
      subscriptionId: attempt.id,
      err: (err as Error).message,
    });
    return 'unknown';
  }
}
