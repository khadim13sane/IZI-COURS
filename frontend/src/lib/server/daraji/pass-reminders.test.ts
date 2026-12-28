// Rappels de fin de Pass : un email (et une notification) 7 jours avant la fin,
// puis un dernier la veille ; une seule fois par Pass et par étape.
import { beforeEach, describe, expect, it } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { sendPassExpiryReminders } from './pass-reminders';

const DAY_MS = 24 * 60 * 60 * 1000;
const NOW = new Date('2027-01-20T08:00:00Z');

function sub(over: Partial<{ id: string; endsIn: number; status: string; email: string }> = {}) {
  return {
    id: over.id ?? 'sub_1',
    userId: 'u1',
    plan: 'MONTHLY',
    currentPeriodEnd: new Date(NOW.getTime() + (over.endsIn ?? 6.5 * DAY_MS)),
    user: {
      email: over.email ?? 'eleve@example.com',
      firstName: 'Awa',
      status: over.status ?? 'ACTIVE',
    },
  };
}

beforeEach(() => {
  prismaMock.$transaction.mockImplementation(((cb: (tx: unknown) => unknown) =>
    cb(prismaMock)) as never);
  prismaMock.subscription.findFirst.mockResolvedValue(null);
  prismaMock.notification.findUnique.mockResolvedValue(null);
  prismaMock.notification.create.mockResolvedValue({ id: 'n1' } as never);
  prismaMock.outboxEvent.create.mockResolvedValue({ id: 'oe1' } as never);
});

function outboxEvents() {
  return prismaMock.outboxEvent.create.mock.calls.map(
    (c) => c[0]!.data as { kind: string; payload: Record<string, unknown> },
  );
}

describe('sendPassExpiryReminders', () => {
  it('only looks at ACTIVE passes ending within the next 7 days', async () => {
    prismaMock.subscription.findMany.mockResolvedValue([]);
    await sendPassExpiryReminders(prismaMock as never, NOW);
    const where = prismaMock.subscription.findMany.mock.calls[0]![0]!.where as {
      status: string;
      currentPeriodEnd: { gt: Date; lte: Date };
    };
    expect(where.status).toBe('ACTIVE');
    expect(where.currentPeriodEnd.gt).toEqual(NOW);
    expect(where.currentPeriodEnd.lte).toEqual(new Date(NOW.getTime() + 7 * DAY_MS));
  });

  it('sends the 7-day reminder: notification + email in the outbox', async () => {
    prismaMock.subscription.findMany.mockResolvedValue([sub()] as never);
    const res = await sendPassExpiryReminders(prismaMock as never, NOW);
    expect(res).toEqual({ sent: 1, skipped: 0, failed: 0 });
    const notif = prismaMock.notification.create.mock.calls[0]![0]!.data as {
      dedupeKey: string;
      userId: string;
    };
    expect(notif.dedupeKey).toBe('pass-expiring:7d:sub_1');
    expect(notif.userId).toBe('u1');
    expect(outboxEvents()).toEqual([
      {
        kind: 'email.pass_expiring',
        payload: {
          to: 'eleve@example.com',
          firstName: 'Awa',
          expiresAt: sub().currentPeriodEnd.toISOString(),
          stage: '7d',
        },
      },
    ]);
  });

  it('sends the last reminder when less than 2 days remain', async () => {
    prismaMock.subscription.findMany.mockResolvedValue([
      sub({ endsIn: 26 * 60 * 60 * 1000 }),
    ] as never);
    await sendPassExpiryReminders(prismaMock as never, NOW);
    const notif = prismaMock.notification.create.mock.calls[0]![0]!.data as { dedupeKey: string };
    expect(notif.dedupeKey).toBe('pass-expiring:1d:sub_1');
    expect(outboxEvents()[0]!.payload.stage).toBe('1d');
  });

  it('does not send the same reminder twice', async () => {
    prismaMock.subscription.findMany.mockResolvedValue([sub()] as never);
    prismaMock.notification.findUnique.mockResolvedValue({ id: 'n0' } as never);
    const res = await sendPassExpiryReminders(prismaMock as never, NOW);
    expect(res).toEqual({ sent: 0, skipped: 1, failed: 0 });
    expect(prismaMock.outboxEvent.create).not.toHaveBeenCalled();
  });

  it('skips a student who already renewed (a later ACTIVE pass exists)', async () => {
    prismaMock.subscription.findMany.mockResolvedValue([sub()] as never);
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 'sub_next' } as never);
    const res = await sendPassExpiryReminders(prismaMock as never, NOW);
    expect(res).toEqual({ sent: 0, skipped: 1, failed: 0 });
    expect(prismaMock.notification.create).not.toHaveBeenCalled();
    expect(prismaMock.outboxEvent.create).not.toHaveBeenCalled();
  });

  it('skips a suspended account', async () => {
    prismaMock.subscription.findMany.mockResolvedValue([sub({ status: 'SUSPENDED' })] as never);
    const res = await sendPassExpiryReminders(prismaMock as never, NOW);
    expect(res).toEqual({ sent: 0, skipped: 1, failed: 0 });
    expect(prismaMock.outboxEvent.create).not.toHaveBeenCalled();
  });

  it('keeps going when one reminder fails', async () => {
    prismaMock.subscription.findMany.mockResolvedValue([
      sub({ id: 'sub_a' }),
      sub({ id: 'sub_b' }),
    ] as never);
    prismaMock.outboxEvent.create.mockRejectedValueOnce(new Error('db down'));
    const res = await sendPassExpiryReminders(prismaMock as never, NOW);
    expect(res).toEqual({ sent: 1, skipped: 0, failed: 1 });
  });
});
