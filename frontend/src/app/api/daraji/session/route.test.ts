// GET /api/daraji/session — identité, Pass actif et options pour le client Daraji.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ optionalAuth: vi.fn() }));
vi.mock('@/lib/server/daraji/moneriz-reconcile', () => ({ reconcileMonerizAttempt: vi.fn() }));

import { optionalAuth } from '@/lib/server/middleware';
import { reconcileMonerizAttempt } from '@/lib/server/daraji/moneriz-reconcile';
import { GET } from './route';

const mockAuth = vi.mocked(optionalAuth);
const req = () => new NextRequest('http://localhost:3000/api/daraji/session');
const USER = {
  id: 'u1',
  email: 'eleve@example.sn',
  firstName: 'Awa',
  lastName: 'Diop',
  role: 'USER',
};

beforeEach(() => {
  mockAuth.mockReset();
  delete process.env.GEMINI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  delete process.env.MONEROO_SECRET_KEY;
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

describe('GET /api/daraji/session', () => {
  it('returns user null and pass null for a guest', async () => {
    mockAuth.mockResolvedValue(null);
    const res = await GET(req());
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.user).toBeNull();
    expect(body.pass).toBeNull();
    expect(res.headers.get('cache-control')).toContain('no-store');
  });

  it('returns the user and pass null when there is no active subscription', async () => {
    mockAuth.mockResolvedValue({ user: { sub: 'u1', email: USER.email } });
    prismaMock.user.findUnique.mockResolvedValue(USER as never);
    prismaMock.subscription.findFirst.mockResolvedValue(null);

    const body = await (await GET(req())).json();
    expect(body.user).toEqual({ ...USER, classId: null, seriesId: null, kind: null });
    expect(body.pass).toBeNull();
  });

  it('returns the class registered on the account', async () => {
    mockAuth.mockResolvedValue({ user: { sub: 'u1', email: USER.email } });
    prismaMock.user.findUnique.mockResolvedValue({
      ...USER,
      studentProfile: { classId: 'terminale', seriesId: 'S2', kind: 'student' },
    } as never);
    prismaMock.subscription.findFirst.mockResolvedValue(null);

    const body = await (await GET(req())).json();
    expect(body.user).toMatchObject({ classId: 'terminale', seriesId: 'S2', kind: 'student' });
  });

  it('uses the first word of the Google name when firstName is empty', async () => {
    mockAuth.mockResolvedValue({ user: { sub: 'u1', email: USER.email } });
    prismaMock.user.findUnique.mockResolvedValue({
      ...USER,
      firstName: null,
      lastName: null,
      name: 'Khadim Sane',
    } as never);
    prismaMock.subscription.findFirst.mockResolvedValue(null);

    const body = await (await GET(req())).json();
    expect(body.user).toMatchObject({ ...USER, firstName: 'Khadim', lastName: null });
  });

  it('only asks for ACTIVE subscriptions whose period has not ended', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-24T10:00:00Z'));
    mockAuth.mockResolvedValue({ user: { sub: 'u1', email: USER.email } });
    prismaMock.user.findUnique.mockResolvedValue(USER as never);
    prismaMock.subscription.findFirst.mockResolvedValue(null);

    await GET(req());
    const where = prismaMock.subscription.findFirst.mock.calls[0]?.[0]?.where;
    expect(where).toEqual({
      userId: 'u1',
      status: 'ACTIVE',
      currentPeriodEnd: { gt: new Date('2026-12-24T10:00:00Z') },
    });
  });

  it('returns the active pass with plan, status and expiresAt', async () => {
    mockAuth.mockResolvedValue({ user: { sub: 'u1', email: USER.email } });
    prismaMock.user.findUnique.mockResolvedValue(USER as never);
    prismaMock.subscription.findFirst.mockResolvedValue({
      plan: 'MONTHLY',
      status: 'ACTIVE',
      currentPeriodEnd: new Date('2027-01-23T00:00:00Z'),
    } as never);

    const body = await (await GET(req())).json();
    expect(body.pass).toEqual({
      plan: 'MONTHLY',
      status: 'ACTIVE',
      expiresAt: '2027-01-23T00:00:00.000Z',
    });
  });

  it('treats a deleted account as a guest', async () => {
    mockAuth.mockResolvedValue({ user: { sub: 'gone', email: 'x@y.z' } });
    prismaMock.user.findUnique.mockResolvedValue(null);
    const body = await (await GET(req())).json();
    expect(body.user).toBeNull();
    expect(body.pass).toBeNull();
  });

  it('reports aiEnabled and paymentsEnabled from the server keys', async () => {
    mockAuth.mockResolvedValue(null);
    expect((await (await GET(req())).json()).features).toEqual({
      aiEnabled: false,
      paymentsEnabled: false,
    });

    process.env.GEMINI_API_KEY = 'k';
    process.env.MONEROO_SECRET_KEY = 'k';
    expect((await (await GET(req())).json()).features).toEqual({
      aiEnabled: true,
      paymentsEnabled: true,
    });
  });

  it('reports paymentsEnabled when only Moneriz is configured', async () => {
    mockAuth.mockResolvedValue(null);
    vi.stubEnv('MONEROO_SECRET_KEY', '');
    vi.stubEnv('MONERIZ_SECRET_KEY', 'izp_test_sk_abc');
    expect((await (await GET(req())).json()).features.paymentsEnabled).toBe(true);
    vi.stubEnv('MONERIZ_SECRET_KEY', 'not-a-moneriz-key');
    expect((await (await GET(req())).json()).features.paymentsEnabled).toBe(false);
    vi.unstubAllEnvs();
  });

  describe('pending Moneriz payment (lost webhook)', () => {
    const PENDING = {
      id: 'sub_1',
      userId: 'u1',
      plan: 'MONTHLY',
      amountFcfa: 2000,
      checkoutMode: 'test',
      checkoutSessionId: 'cs_1',
    };
    const ACTIVE = {
      plan: 'MONTHLY',
      status: 'ACTIVE',
      currentPeriodEnd: new Date('2027-01-27T00:00:00Z'),
    };

    beforeEach(() => {
      vi.stubEnv('MONERIZ_SECRET_KEY', 'izp_test_sk_abc');
      vi.mocked(reconcileMonerizAttempt).mockReset();
      mockAuth.mockResolvedValue({ user: { sub: 'u1', email: USER.email } });
      prismaMock.user.findUnique.mockResolvedValue(USER as never);
      prismaMock.subscription.updateMany.mockReset();
      prismaMock.subscription.updateMany.mockResolvedValue({ count: 1 });
    });

    it('asks Moneriz about a recent pending payment and returns the Pass it activated', async () => {
      prismaMock.subscription.findFirst
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce(PENDING as never)
        .mockResolvedValueOnce(ACTIVE as never);
      vi.mocked(reconcileMonerizAttempt).mockResolvedValue('activated');

      const body = await (await GET(req())).json();
      expect(reconcileMonerizAttempt).toHaveBeenCalledWith(PENDING, 'izp_test_sk_abc', 'test', {
        timeoutMs: 3000,
      });
      const pendingQuery = prismaMock.subscription.findFirst.mock.calls[1]![0]!;
      expect(pendingQuery.where).toMatchObject({
        userId: 'u1',
        provider: 'moneriz',
        status: 'PENDING',
      });
      expect(body.pass).toEqual({
        plan: 'MONTHLY',
        status: 'ACTIVE',
        expiresAt: '2027-01-27T00:00:00.000Z',
      });
    });

    it('keeps pass null while the payment is still open', async () => {
      prismaMock.subscription.findFirst
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce(PENDING as never);
      vi.mocked(reconcileMonerizAttempt).mockResolvedValue('open');
      expect((await (await GET(req())).json()).pass).toBeNull();
    });

    it('asks Moneriz at most once every 15 seconds for the same attempt', async () => {
      prismaMock.subscription.findFirst
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce(PENDING as never);
      prismaMock.subscription.updateMany.mockResolvedValue({ count: 0 });
      const before = Date.now();
      expect((await (await GET(req())).json()).pass).toBeNull();
      expect(reconcileMonerizAttempt).not.toHaveBeenCalled();
      const claim = prismaMock.subscription.updateMany.mock.calls[0]![0]!;
      const where = claim.where as { id: string; status: string; updatedAt: { lt: Date } };
      expect(where).toMatchObject({ id: 'sub_1', status: 'PENDING' });
      expect(before - where.updatedAt.lt.getTime()).toBeGreaterThanOrEqual(15_000 - 50);
      expect(before - where.updatedAt.lt.getTime()).toBeLessThan(16_000);
    });

    it('marks an expired Moneriz session FAILED so it is not asked about again', async () => {
      prismaMock.subscription.findFirst
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce(PENDING as never);
      vi.mocked(reconcileMonerizAttempt).mockResolvedValue('closed');
      await GET(req());
      expect(prismaMock.subscription.updateMany).toHaveBeenCalledWith({
        where: { id: 'sub_1', status: 'PENDING' },
        data: { status: 'FAILED' },
      });
    });

    it('still answers with the signed-in student when asking Moneriz fails', async () => {
      prismaMock.subscription.findFirst
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce(PENDING as never);
      vi.mocked(reconcileMonerizAttempt).mockRejectedValue(new Error('db down'));
      const res = await GET(req());
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.user).toMatchObject(USER);
      expect(body.pass).toBeNull();
    });

    it('does not call Moneriz when there is no pending payment or no Moneriz key', async () => {
      prismaMock.subscription.findFirst.mockResolvedValue(null);
      await GET(req());
      vi.stubEnv('MONERIZ_SECRET_KEY', '');
      await GET(req());
      expect(reconcileMonerizAttempt).not.toHaveBeenCalled();
    });
  });
});
