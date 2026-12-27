// Envoi immédiat des emails mis en file par une requête (code de vérification,
// mot de passe oublié). Sur l'offre Vercel gratuite, les tâches cron
// outbox-drain et email-queue-drain ne passent qu'une fois par jour : elles
// restent le filet de sécurité (réessais), l'envoi normal se fait ici, juste
// après la réponse, via after() de Next.
//
// Sans verrou (lease) : le dispatcher réserve chaque ligne d'outbox et la file
// d'emails retire chaque tâche de façon atomique, deux envois en parallèle ne
// produisent donc pas de doublon.
import 'server-only';
import { after } from 'next/server';
import { prisma } from '@/lib/server/prisma';
import { drainOutbox } from '@/lib/server/outbox/dispatcher';
import { getEmailQueue } from '@/lib/server/queues/email-queue-singleton';
import { log } from '@/lib/server/observability/log';

const MAX_PER_CALL = 10;

export async function deliverPendingEmails(): Promise<void> {
  try {
    const queue = getEmailQueue();
    if (!queue) return;
    await drainOutbox({ prisma, emailQueue: queue }, MAX_PER_CALL);
    for (let i = 0; i < MAX_PER_CALL; i++) {
      if (!(await queue.drainOne())) break;
    }
  } catch (err) {
    log.warn('immediate email delivery failed, left to the daily cron', {
      err: (err as Error).message,
    });
  }
}

/** À appeler après le commit qui a mis un email en file. Ne lève jamais. */
export function scheduleEmailDelivery(): void {
  try {
    after(() => deliverPendingEmails());
  } catch {
    // Hors d'une requête Next (scripts, tests) : la tâche cron s'en chargera.
  }
}
