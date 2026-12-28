// Rappels de fin de Pass Daraji, envoyés par la tâche quotidienne
// /api/cron/pass-reminders : un premier 7 jours avant la fin (le renouvellement
// anticipé est alors ouvert), un dernier quand il reste moins de 2 jours (la
// tâche passe une fois par jour : c'est la veille). Chaque rappel est une
// notification dans l'app et un email ; la clé de déduplication de la
// notification garantit un seul envoi par Pass et par étape.
import 'server-only';
import type { PrismaClient } from '@prisma/client';
import { createNotification } from '@/lib/server/notifications';
import { enqueueOutbox } from '@/lib/server/outbox';
import { RENEW_WINDOW_MS } from './pass-activation';
import { log } from '@/lib/server/observability/log';

const DAY_MS = 24 * 60 * 60 * 1000;
const LAST_REMINDER_MS = 2 * DAY_MS;

export interface PassReminderStats {
  sent: number;
  skipped: number;
  failed: number;
}

export async function sendPassExpiryReminders(
  prisma: PrismaClient,
  now: Date = new Date(),
): Promise<PassReminderStats> {
  const stats: PassReminderStats = { sent: 0, skipped: 0, failed: 0 };
  const subs = await prisma.subscription.findMany({
    where: {
      status: 'ACTIVE',
      currentPeriodEnd: { gt: now, lte: new Date(now.getTime() + RENEW_WINDOW_MS) },
    },
    select: {
      id: true,
      userId: true,
      currentPeriodEnd: true,
      user: { select: { email: true, firstName: true, status: true } },
    },
  });

  for (const sub of subs) {
    try {
      if (sub.user.status !== 'ACTIVE') {
        stats.skipped++;
        continue;
      }
      // Déjà renouvelé : un autre Pass actif prend le relais à la fin de celui-ci.
      const next = await prisma.subscription.findFirst({
        where: {
          userId: sub.userId,
          status: 'ACTIVE',
          id: { not: sub.id },
          currentPeriodEnd: { gt: sub.currentPeriodEnd },
        },
        select: { id: true },
      });
      if (next) {
        stats.skipped++;
        continue;
      }
      const remaining = sub.currentPeriodEnd.getTime() - now.getTime();
      const stage: '7d' | '1d' = remaining <= LAST_REMINDER_MS ? '1d' : '7d';
      const dedupeKey = `pass-expiring:${stage}:${sub.id}`;
      if (await prisma.notification.findUnique({ where: { dedupeKey }, select: { id: true } })) {
        stats.skipped++;
        continue;
      }
      const expiresAt = sub.currentPeriodEnd.toISOString();
      const created = await prisma.$transaction(async (tx) => {
        const notif = await createNotification(tx as unknown as PrismaClient, {
          userId: sub.userId,
          type: 'pass_expiring',
          title:
            stage === '1d' ? 'Ton Pass se termine bientôt' : 'Ton Pass se termine dans 7 jours',
          body: 'Renouvelle-le dès maintenant : le nouveau Pass commencera à la fin de celui-ci, sans perdre de jour.',
          data: { subscriptionId: sub.id, expiresAt, stage },
          dedupeKey,
        });
        if (!notif) return false;
        await enqueueOutbox(tx, {
          kind: 'email.pass_expiring',
          payload: { to: sub.user.email, firstName: sub.user.firstName, expiresAt, stage },
        });
        return true;
      });
      if (created) stats.sent++;
      else stats.skipped++;
    } catch (err) {
      stats.failed++;
      log.warn('pass reminder failed', { subscriptionId: sub.id, err: (err as Error).message });
    }
  }
  return stats;
}
