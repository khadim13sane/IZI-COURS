// Vercel Cron appelle les tâches en GET (avec Authorization: Bearer CRON_SECRET) :
// chaque route cron doit répondre en GET comme en POST.
import { describe, expect, it } from 'vitest';
import * as emailJobPurge from './email-job-purge/route';
import * as emailQueueDrain from './email-queue-drain/route';
import * as orderExpiration from './order-expiration/route';
import * as outboxDrain from './outbox-drain/route';
import * as passReminders from './pass-reminders/route';
import * as verificationCleanup from './verification-cleanup/route';
import * as webhookLogPurge from './webhook-log-purge/route';

const ROUTES = {
  'email-job-purge': emailJobPurge,
  'email-queue-drain': emailQueueDrain,
  'order-expiration': orderExpiration,
  'outbox-drain': outboxDrain,
  'pass-reminders': passReminders,
  'verification-cleanup': verificationCleanup,
  'webhook-log-purge': webhookLogPurge,
} as Record<string, { GET?: unknown; POST?: unknown }>;

describe('cron routes answer the GET that Vercel Cron sends', () => {
  for (const [name, mod] of Object.entries(ROUTES)) {
    it(`${name} exports GET = POST`, () => {
      expect(typeof mod.POST).toBe('function');
      expect(mod.GET).toBe(mod.POST);
    });
  }
});
