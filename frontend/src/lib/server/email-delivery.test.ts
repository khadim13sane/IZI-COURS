// Envoi immédiat des emails après une requête (offre Vercel gratuite : les
// tâches automatiques ne passent qu'une fois par jour).
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';

const drainOne = vi.fn();
const queue = { drainOne };
const getEmailQueue = vi.fn();
const drainOutbox = vi.fn();
const after = vi.fn();

vi.mock('@/lib/server/queues/email-queue-singleton', () => ({
  getEmailQueue: () => getEmailQueue(),
}));
vi.mock('@/lib/server/outbox/dispatcher', () => ({
  drainOutbox: (...args: unknown[]) => drainOutbox(...args),
}));
vi.mock('next/server', () => ({ after: (fn: () => unknown) => after(fn) }));

import { deliverPendingEmails, scheduleEmailDelivery } from './email-delivery';

beforeEach(() => {
  drainOne.mockReset();
  getEmailQueue.mockReset();
  drainOutbox.mockReset();
  after.mockReset();
  getEmailQueue.mockReturnValue(queue);
  drainOutbox.mockResolvedValue({ processed: 1, succeeded: 1, failed: 0, dead: 0 });
});

describe('deliverPendingEmails', () => {
  it('moves outbox events to the email queue, then sends the queued emails', async () => {
    drainOne.mockResolvedValueOnce(true).mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    await deliverPendingEmails();
    expect(drainOutbox).toHaveBeenCalledWith({ prisma: prismaMock, emailQueue: queue }, 10);
    expect(drainOne).toHaveBeenCalledTimes(3);
    expect(drainOutbox.mock.invocationCallOrder[0]).toBeLessThan(
      drainOne.mock.invocationCallOrder[0]!,
    );
  });

  it('sends at most 10 emails per call', async () => {
    drainOne.mockResolvedValue(true);
    await deliverPendingEmails();
    expect(drainOne).toHaveBeenCalledTimes(10);
  });

  it('does nothing without an email queue (no Redis or Resend)', async () => {
    getEmailQueue.mockReturnValue(null);
    await deliverPendingEmails();
    expect(drainOutbox).not.toHaveBeenCalled();
  });

  it('never throws: a failure is left to the daily cron', async () => {
    drainOutbox.mockRejectedValue(new Error('neon down'));
    await expect(deliverPendingEmails()).resolves.toBeUndefined();
  });
});

describe('scheduleEmailDelivery', () => {
  it('runs the delivery after the response through next/server after()', async () => {
    drainOne.mockResolvedValue(false);
    scheduleEmailDelivery();
    expect(after).toHaveBeenCalledTimes(1);
    await after.mock.calls[0]![0]();
    expect(drainOutbox).toHaveBeenCalledTimes(1);
  });

  it('does not throw outside a request scope', () => {
    after.mockImplementation(() => {
      throw new Error('`after` was called outside a request scope');
    });
    expect(() => scheduleEmailDelivery()).not.toThrow();
  });
});
