// PATCH /api/admin/subscriptions/[id] — activation manuelle d'un Pass par un admin.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));
vi.mock('@/lib/server/admin/audit', () => ({ logAdminAction: vi.fn(async () => undefined) }));

import { requireAdmin } from '@/lib/server/middleware';
import { logAdminAction } from '@/lib/server/admin/audit';
import { PATCH } from './route';

const DAY = 24 * 60 * 60 * 1000;

const REASON = 'Paiement Wave reçu, justificatif vérifié par le support';

function patch(status: string, reason: string | null = status === 'ACTIVE' ? REASON : null) {
  return PATCH(
    new NextRequest('http://localhost:3000/api/admin/subscriptions/s1', {
      method: 'PATCH',
      headers: {
        'content-type': 'application/json',
        'x-csrf-token': 'tok',
        cookie: 'app-csrf=tok',
      },
      body: JSON.stringify(reason === null ? { status } : { status, reason }),
    }),
    { params: Promise.resolve({ id: 's1' }) },
  );
}

beforeEach(() => {
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'admin@example.sn' },
    admin: { id: 'a1', email: 'admin@example.sn', role: 'SUPERADMIN' },
  });
  prismaMock.$transaction.mockImplementation(async (fn: unknown) =>
    (fn as (tx: unknown) => unknown)(prismaMock),
  );
  prismaMock.subscription.update.mockImplementation((async (args: { data: unknown }) => ({
    id: 's1',
    ...(args.data as object),
  })) as never);
});

describe('PATCH /api/admin/subscriptions/[id]', () => {
  it('activates a QUARTERLY Pass for 90 days', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({
      id: 's1',
      plan: 'QUARTERLY',
      status: 'PENDING',
    } as never);
    const before = Date.now();
    const res = await patch('ACTIVE');
    expect(res.status).toBe(200);
    const data = prismaMock.subscription.update.mock.calls[0]![0].data as {
      currentPeriodStart: Date;
      currentPeriodEnd: Date;
    };
    const days = (data.currentPeriodEnd.getTime() - data.currentPeriodStart.getTime()) / DAY;
    expect(days).toBe(90);
    expect(data.currentPeriodStart.getTime()).toBeGreaterThanOrEqual(before);
  });

  it('activates with the duration frozen on the subscription, not the plan table', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({
      id: 's1',
      plan: 'MONTHLY',
      durationDays: 45,
      status: 'PENDING',
    } as never);
    await patch('ACTIVE');
    const data = prismaMock.subscription.update.mock.calls[0]![0].data as {
      currentPeriodStart: Date;
      currentPeriodEnd: Date;
    };
    expect((data.currentPeriodEnd.getTime() - data.currentPeriodStart.getTime()) / DAY).toBe(45);
  });

  it('activates an ANNUAL Pass for 365 days', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({
      id: 's1',
      plan: 'ANNUAL',
      status: 'PENDING',
    } as never);
    await patch('ACTIVE');
    const data = prismaMock.subscription.update.mock.calls[0]![0].data as {
      currentPeriodStart: Date;
      currentPeriodEnd: Date;
    };
    expect((data.currentPeriodEnd.getTime() - data.currentPeriodStart.getTime()) / DAY).toBe(365);
  });

  it('accepts FAILED as a status', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({
      id: 's1',
      plan: 'MONTHLY',
      status: 'PENDING',
    } as never);
    expect((await patch('FAILED')).status).toBe(200);
  });

  describe('manual activation (SUPERADMIN only, reason required)', () => {
    const pendingSub = { id: 's1', plan: 'MONTHLY', status: 'PENDING' } as never;

    it('refuses an ADMIN who is not SUPERADMIN, and changes nothing', async () => {
      vi.mocked(requireAdmin).mockResolvedValue({
        user: { sub: 'a2', email: 'admin2@example.sn' },
        admin: { id: 'a2', email: 'admin2@example.sn', role: 'ADMIN' },
      });
      prismaMock.subscription.findUnique.mockResolvedValue(pendingSub);
      const res = await patch('ACTIVE');
      expect(res.status).toBe(403);
      expect(((await res.json()) as { error: string }).error).toBe('SUPERADMIN_REQUIRED');
      expect(prismaMock.subscription.update).not.toHaveBeenCalled();
    });

    it('refuses an activation without a reason', async () => {
      prismaMock.subscription.findUnique.mockResolvedValue(pendingSub);
      const res = await patch('ACTIVE', null);
      expect(res.status).toBe(400);
      expect(prismaMock.subscription.update).not.toHaveBeenCalled();
    });

    it('refuses a reason that is too short or only spaces', async () => {
      prismaMock.subscription.findUnique.mockResolvedValue(pendingSub);
      expect((await patch('ACTIVE', 'ok')).status).toBe(400);
      expect((await patch('ACTIVE', '            ')).status).toBe(400);
      expect(prismaMock.subscription.update).not.toHaveBeenCalled();
    });

    it('records the reason in the audit log with the manual flag', async () => {
      prismaMock.subscription.findUnique.mockResolvedValue(pendingSub);
      expect((await patch('ACTIVE')).status).toBe(200);
      expect(vi.mocked(logAdminAction)).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          action: 'subscription.manual_activate',
          targetId: 's1',
          metadata: expect.objectContaining({ reason: REASON, from: 'PENDING', to: 'ACTIVE' }),
        }),
      );
    });

    it('lets an ADMIN cancel or fail a Pass without a reason', async () => {
      vi.mocked(requireAdmin).mockResolvedValue({
        user: { sub: 'a2', email: 'admin2@example.sn' },
        admin: { id: 'a2', email: 'admin2@example.sn', role: 'ADMIN' },
      });
      prismaMock.subscription.findUnique.mockResolvedValue(pendingSub);
      expect((await patch('CANCELED')).status).toBe(200);
      expect((await patch('FAILED')).status).toBe(200);
    });
  });

  it('returns 404 for an unknown subscription', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue(null);
    expect((await patch('ACTIVE')).status).toBe(404);
  });
});
