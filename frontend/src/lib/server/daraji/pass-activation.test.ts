// Période d'un Pass activé : un renouvellement commence à la fin du Pass en cours.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';

vi.mock('@/lib/server/notifications', () => ({ createNotification: vi.fn(async () => null) }));

import { activateMonerizPass } from './pass-activation';

const DAY_MS = 24 * 60 * 60 * 1000;
const SUB = { id: 'sub_new', userId: 'u1', plan: 'MONTHLY', checkoutSessionId: 'cs_1' };

beforeEach(() => {
  prismaMock.subscription.updateMany.mockResolvedValue({ count: 1 });
  prismaMock.subscription.findFirst.mockResolvedValue(null);
});

describe('activateMonerizPass', () => {
  it('starts now for a student with no active Pass', async () => {
    const before = Date.now();
    const end = await activateMonerizPass(prismaMock as never, SUB, 'pay_1', 'cs_1');
    const data = prismaMock.subscription.updateMany.mock.calls[0]![0]!.data as {
      currentPeriodStart: Date;
      currentPeriodEnd: Date;
    };
    expect(data.currentPeriodStart.getTime()).toBeGreaterThanOrEqual(before);
    expect(data.currentPeriodEnd.getTime() - data.currentPeriodStart.getTime()).toBe(30 * DAY_MS);
    expect(end).toEqual(data.currentPeriodEnd);
  });

  it('starts at the end of the current Pass when the student renews early (no day lost)', async () => {
    const currentEnd = new Date(Date.now() + 3 * DAY_MS);
    prismaMock.subscription.findFirst.mockResolvedValue({ currentPeriodEnd: currentEnd } as never);
    await activateMonerizPass(prismaMock as never, SUB, 'pay_1', 'cs_1');
    const query = prismaMock.subscription.findFirst.mock.calls[0]![0]!;
    expect(query.where).toMatchObject({ userId: 'u1', status: 'ACTIVE', id: { not: 'sub_new' } });
    const data = prismaMock.subscription.updateMany.mock.calls[0]![0]!.data as {
      currentPeriodStart: Date;
      currentPeriodEnd: Date;
    };
    expect(data.currentPeriodStart).toEqual(currentEnd);
    expect(data.currentPeriodEnd.getTime()).toBe(currentEnd.getTime() + 30 * DAY_MS);
  });

  it('uses the duration frozen on the subscription, not the current plan table', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({ durationDays: 45 } as never);
    await activateMonerizPass(prismaMock as never, SUB, 'pay_1', 'cs_1');
    const data = prismaMock.subscription.updateMany.mock.calls[0]![0]!.data as {
      currentPeriodStart: Date;
      currentPeriodEnd: Date;
    };
    expect(data.currentPeriodEnd.getTime() - data.currentPeriodStart.getTime()).toBe(45 * DAY_MS);
  });

  it('falls back to the plan duration for an old row without a frozen duration', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({ durationDays: null } as never);
    await activateMonerizPass(prismaMock as never, { ...SUB, plan: 'QUARTERLY' }, 'pay_1', 'cs_1');
    const data = prismaMock.subscription.updateMany.mock.calls[0]![0]!.data as {
      currentPeriodStart: Date;
      currentPeriodEnd: Date;
    };
    expect(data.currentPeriodEnd.getTime() - data.currentPeriodStart.getTime()).toBe(90 * DAY_MS);
  });

  it('ignores an invalid frozen duration (zero or negative)', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({ durationDays: 0 } as never);
    await activateMonerizPass(prismaMock as never, SUB, 'pay_1', 'cs_1');
    const data = prismaMock.subscription.updateMany.mock.calls[0]![0]!.data as {
      currentPeriodStart: Date;
      currentPeriodEnd: Date;
    };
    expect(data.currentPeriodEnd.getTime() - data.currentPeriodStart.getTime()).toBe(30 * DAY_MS);
  });

  it('Année scolaire : la fin d’accès fixe figée au paiement l’emporte sur la durée en jours', async () => {
    const accessEndsAt = new Date(Date.now() + 200 * DAY_MS);
    prismaMock.subscription.findUnique.mockResolvedValue({
      durationDays: 365,
      accessEndsAt,
    } as never);
    const end = await activateMonerizPass(
      prismaMock as never,
      { ...SUB, plan: 'ANNUAL' },
      'pay_1',
      'cs_1',
    );
    const data = prismaMock.subscription.updateMany.mock.calls[0]![0]!.data as {
      currentPeriodEnd: Date;
    };
    expect(data.currentPeriodEnd).toEqual(accessEndsAt);
    expect(end).toEqual(accessEndsAt);
  });

  it('Année scolaire déjà dépassée à l’activation : retombe sur la durée figée', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({
      durationDays: 365,
      accessEndsAt: new Date(Date.now() - DAY_MS),
    } as never);
    await activateMonerizPass(prismaMock as never, { ...SUB, plan: 'ANNUAL' }, 'pay_1', 'cs_1');
    const data = prismaMock.subscription.updateMany.mock.calls[0]![0]!.data as {
      currentPeriodStart: Date;
      currentPeriodEnd: Date;
    };
    expect(data.currentPeriodEnd.getTime() - data.currentPeriodStart.getTime()).toBe(365 * DAY_MS);
  });

  it('un ancien Pass sans accessEndsAt garde son calcul (début + durée figée)', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({
      durationDays: 365,
      accessEndsAt: null,
    } as never);
    await activateMonerizPass(prismaMock as never, { ...SUB, plan: 'ANNUAL' }, 'pay_1', 'cs_1');
    const data = prismaMock.subscription.updateMany.mock.calls[0]![0]!.data as {
      currentPeriodStart: Date;
      currentPeriodEnd: Date;
    };
    expect(data.currentPeriodEnd.getTime() - data.currentPeriodStart.getTime()).toBe(365 * DAY_MS);
  });
});
