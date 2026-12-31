// POST /api/daraji/payments/checkout — paiement du Pass Daraji via Moneroo.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));
vi.mock('@/lib/server/payments/moneroo', () => ({ initMonerooPayment: vi.fn() }));

import { requireAuth } from '@/lib/server/middleware';
import { initMonerooPayment } from '@/lib/server/payments/moneroo';
import { POST } from './route';

const mockAuth = vi.mocked(requireAuth);
const mockInit = vi.mocked(initMonerooPayment);

function post(body: unknown, csrf = true) {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (csrf) {
    headers['x-csrf-token'] = 'tok';
    headers.cookie = 'app-csrf=tok';
  }
  return POST(
    new NextRequest('http://localhost:3000/api/daraji/payments/checkout', {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    }),
  );
}

const DAY_MS = 24 * 60 * 60 * 1000;

beforeEach(() => {
  vi.stubEnv('MONEROO_SECRET_KEY', 'sk_test_abc');
  vi.stubEnv('MONERIZ_SECRET_KEY', '');
  vi.stubEnv('APP_URL', 'http://localhost:3000');
  vi.stubEnv('CLIENT_APP_URL', 'http://localhost:8090');
  vi.stubEnv('ALLOWED_ORIGINS', 'http://localhost:8090');
  mockAuth.mockReset();
  mockAuth.mockResolvedValue({ user: { sub: 'u1', email: 'eleve@example.sn' } });
  mockInit.mockReset();
  mockInit.mockResolvedValue({
    paymentId: 'py_1',
    checkoutUrl: 'https://checkout.moneroo.io/py_1',
  });
  prismaMock.subscription.findFirst.mockResolvedValue(null);
  prismaMock.user.findUnique.mockResolvedValue({
    email: 'eleve@example.sn',
    firstName: 'Awa',
    lastName: 'Ndiaye',
    name: null,
  } as never);
  prismaMock.subscription.create.mockResolvedValue({ id: 'sub_1' } as never);
  prismaMock.subscription.update.mockResolvedValue({ id: 'sub_1' } as never);
});

afterEach(() => vi.unstubAllEnvs());

describe('POST /api/daraji/payments/checkout', () => {
  it('returns 403 without the CSRF header', async () => {
    expect((await post({ plan: 'MONTHLY' }, false)).status).toBe(403);
  });

  it('returns 401 without a session', async () => {
    mockAuth.mockResolvedValue(NextResponse.json({ error: 'Missing token' }, { status: 401 }));
    expect((await post({ plan: 'MONTHLY' })).status).toBe(401);
  });

  it('facture le prix lu en base, pas celui du navigateur', async () => {
    prismaMock.pricingPlan.findUnique.mockResolvedValue({
      code: 'MONTHLY',
      name: 'Pass mensuel',
      priceFcfa: 2500,
      durationDays: 31,
      badge: null,
      benefits: [],
      active: true,
    } as never);
    await post({ plan: 'MONTHLY', amountFcfa: 1 });
    expect(prismaMock.subscription.create.mock.calls[0]![0].data).toMatchObject({
      amountFcfa: 2500,
      durationDays: 31,
    });
    expect(mockInit.mock.calls[0]![0]).toMatchObject({ amountFcfa: 2500 });
  });

  it('refuse une formule désactivée avec 409 PLAN_UNAVAILABLE', async () => {
    prismaMock.pricingPlan.findUnique.mockResolvedValue({
      code: 'MONTHLY',
      name: 'Pass mensuel',
      priceFcfa: 2000,
      durationDays: 30,
      badge: null,
      benefits: [],
      active: false,
    } as never);
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(409);
    expect((await res.json()).error).toBe('PLAN_UNAVAILABLE');
    expect(prismaMock.subscription.create).not.toHaveBeenCalled();
  });

  it('rejects an unknown plan with 400', async () => {
    const res = await post({ plan: 'PRO' });
    expect(res.status).toBe(400);
    expect(prismaMock.subscription.create).not.toHaveBeenCalled();
  });

  it('returns 503 PAYMENTS_DISABLED without MONEROO_SECRET_KEY', async () => {
    vi.stubEnv('MONEROO_SECRET_KEY', '');
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBe('PAYMENTS_DISABLED');
    expect(mockInit).not.toHaveBeenCalled();
  });

  it('returns 409 SUBSCRIPTION_EXISTS while the active Pass still has more than 7 days left', async () => {
    const end = new Date(Date.now() + 30 * DAY_MS);
    prismaMock.subscription.findFirst.mockResolvedValue({
      id: 'old',
      currentPeriodEnd: end,
    } as never);
    const before = Date.now();
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(409);
    const body = await res.json();
    expect(body.error).toBe('SUBSCRIPTION_EXISTS');
    expect(body.renewableFrom).toBe(new Date(end.getTime() - 7 * DAY_MS).toISOString());
    const where = prismaMock.subscription.findFirst.mock.calls[0]![0]!.where! as {
      userId: string;
      status: string;
      currentPeriodEnd: { gt: Date };
    };
    expect(where).toMatchObject({ userId: 'u1', status: 'ACTIVE' });
    const gap = where.currentPeriodEnd.gt.getTime() - before;
    expect(gap).toBeGreaterThanOrEqual(7 * DAY_MS - 50);
    expect(gap).toBeLessThan(7 * DAY_MS + 5000);
    expect(mockInit).not.toHaveBeenCalled();
  });

  it('lets a student renew in the last 7 days of the Pass', async () => {
    // Aucun Pass ne finit après J+7 : le paiement de renouvellement est créé.
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(200);
    expect(prismaMock.subscription.create).toHaveBeenCalled();
  });

  it('creates a PENDING MONTHLY subscription at 2000 FCFA and returns the checkout URL', async () => {
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ checkoutUrl: 'https://checkout.moneroo.io/py_1' });
    expect(prismaMock.subscription.create.mock.calls[0]![0].data).toMatchObject({
      userId: 'u1',
      plan: 'MONTHLY',
      status: 'PENDING',
      provider: 'moneroo',
      amountFcfa: 2000,
      durationDays: 30,
    });
    const init = mockInit.mock.calls[0]![0];
    expect(init).toMatchObject({
      amountFcfa: 2000,
      customer: { email: 'eleve@example.sn', firstName: 'Awa', lastName: 'Ndiaye' },
      metadata: { subscription_id: 'sub_1', plan: 'MONTHLY', user_id: 'u1' },
    });
    expect(init.returnUrl).toBe('http://localhost:8090/?paiement=moneroo&commande=sub_1');
    expect(prismaMock.subscription.update).toHaveBeenCalledWith({
      where: { id: 'sub_1' },
      data: { externalRef: 'py_1' },
    });
  });

  it('keeps an allowed returnUrl but drops its #fragment', async () => {
    await post({ plan: 'QUARTERLY', returnUrl: 'http://localhost:8090/#/compte' });
    expect(mockInit.mock.calls[0]![0]).toMatchObject({ amountFcfa: 5000 });
    expect(mockInit.mock.calls[0]![0].returnUrl).toBe(
      'http://localhost:8090/?paiement=moneroo&commande=sub_1',
    );
  });

  it('ignores a returnUrl on a foreign origin', async () => {
    await post({ plan: 'QUARTERLY', returnUrl: 'https://evil.example/' });
    expect(mockInit.mock.calls[0]![0].returnUrl).toBe(
      'http://localhost:8090/?paiement=moneroo&commande=sub_1',
    );
  });

  it('marks the subscription FAILED and returns 502 when Moneroo refuses', async () => {
    mockInit.mockRejectedValue(new Error('Moneroo initialize failed (HTTP 422)'));
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(502);
    expect((await res.json()).error).toBe('PAYMENT_INIT_FAILED');
    expect(prismaMock.subscription.update).toHaveBeenCalledWith({
      where: { id: 'sub_1' },
      data: { status: 'FAILED' },
    });
  });

  describe('Année scolaire (ANNUAL)', () => {
    const season = (seasonStart: string, accessEnd: string) =>
      prismaMock.appSetting.findMany.mockResolvedValue([
        { key: 'pass.seasonStart', value: seasonStart },
        { key: 'pass.accessEnd', value: accessEnd },
      ] as never);

    afterEach(() => vi.useRealTimers());

    it('dans la fenêtre : facture 14 000 F et fige la fin d’accès lue en base', async () => {
      vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-15T10:00:00Z') });
      season('2026-10-01', '2027-10-31');
      await post({ plan: 'ANNUAL', amountFcfa: 1, accessEndsAt: '2030-01-01' });
      const data = prismaMock.subscription.create.mock.calls[0]![0].data;
      expect(data).toMatchObject({ plan: 'ANNUAL', amountFcfa: 14000 });
      expect(data.accessEndsAt).toEqual(new Date('2027-10-31T23:59:59.999Z'));
    });

    it('après fin février : refuse avec 409 PLAN_UNAVAILABLE, sans créer de paiement', async () => {
      vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-03-02T10:00:00Z') });
      season('2026-10-01', '2027-10-31');
      const res = await post({ plan: 'ANNUAL' });
      expect(res.status).toBe(409);
      expect((await res.json()).error).toBe('PLAN_UNAVAILABLE');
      expect(prismaMock.subscription.create).not.toHaveBeenCalled();
      expect(mockInit).not.toHaveBeenCalled();
    });

    it('avant la rentrée ou sans dates saisies : refuse', async () => {
      vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-09-20T10:00:00Z') });
      season('2026-10-01', '2027-10-31');
      expect((await post({ plan: 'ANNUAL' })).status).toBe(409);
      prismaMock.appSetting.findMany.mockResolvedValue([]);
      expect((await post({ plan: 'ANNUAL' })).status).toBe(409);
    });

    it('le mensuel et le trimestriel ne dépendent pas de la saison', async () => {
      vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-06-15T10:00:00Z') });
      const res = await post({ plan: 'MONTHLY' });
      expect(res.status).toBe(200);
      expect(prismaMock.subscription.create.mock.calls[0]![0].data).not.toHaveProperty(
        'accessEndsAt',
      );
    });
  });
});
