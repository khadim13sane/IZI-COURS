// POST /api/daraji/payments/checkout — paiement du Pass Daraji via Moneriz
// (choisi dès que MONERIZ_SECRET_KEY est défini).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));
vi.mock('@/lib/server/payments/moneroo', () => ({ initMonerooPayment: vi.fn() }));
vi.mock('@/lib/server/payments/moneriz', async (orig) => ({
  ...(await orig<typeof import('@/lib/server/payments/moneriz')>()),
  createMonerizCheckoutSession: vi.fn(),
  fetchMonerizCheckoutSession: vi.fn(),
}));
vi.mock('@/lib/server/notifications', () => ({ createNotification: vi.fn(async () => null) }));

import { requireAuth } from '@/lib/server/middleware';
import { initMonerooPayment } from '@/lib/server/payments/moneroo';
import {
  createMonerizCheckoutSession,
  fetchMonerizCheckoutSession,
} from '@/lib/server/payments/moneriz';
import { POST } from './route';

const mockAuth = vi.mocked(requireAuth);
const mockMoneroo = vi.mocked(initMonerooPayment);
const mockSession = vi.mocked(createMonerizCheckoutSession);
const mockRead = vi.mocked(fetchMonerizCheckoutSession);
const KEY = 'izp_test_sk_abc';
const CHECKOUT = 'https://moneriz.com/payer/tok';

function post(body: unknown) {
  return POST(
    new NextRequest('http://localhost:3000/api/daraji/payments/checkout', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-csrf-token': 'tok',
        cookie: 'app-csrf=tok',
      },
      body: JSON.stringify(body),
    }),
  );
}

/** findFirst : 1er appel = Pass actif, 2e = souscription PENDING Moneriz déjà ouverte. */
function stubFindFirst(active: unknown, pending: unknown, afterConflict: unknown = null) {
  prismaMock.subscription.findFirst
    .mockResolvedValueOnce(active as never)
    .mockResolvedValueOnce(pending as never)
    .mockResolvedValueOnce(afterConflict as never);
}

function createdData() {
  return prismaMock.subscription.create.mock.calls[0]![0].data as Record<string, unknown> & {
    id: string;
    idempotencyKey: string;
    checkoutRequest: Record<string, unknown>;
  };
}

beforeEach(() => {
  vi.stubEnv('MONERIZ_SECRET_KEY', KEY);
  vi.stubEnv('MONEROO_SECRET_KEY', 'sk_test_moneroo');
  vi.stubEnv('APP_URL', 'http://localhost:3000');
  vi.stubEnv('CLIENT_APP_URL', 'http://localhost:8090');
  vi.stubEnv('ALLOWED_ORIGINS', 'http://localhost:8090');
  mockAuth.mockReset();
  mockAuth.mockResolvedValue({ user: { sub: 'u1', email: 'eleve@example.sn' } });
  mockSession.mockReset();
  mockSession.mockResolvedValue({
    kind: 'created',
    session: { id: 'cs_1', checkoutUrl: CHECKOUT },
  });
  mockMoneroo.mockReset();
  prismaMock.user.findUnique.mockResolvedValue({
    email: 'eleve@example.sn',
    firstName: 'Awa',
    lastName: 'Ndiaye',
    name: null,
  } as never);
  prismaMock.subscription.create.mockImplementation((async (args: {
    data: Record<string, unknown>;
  }) => ({
    ...args.data,
    createdAt: new Date(),
    checkoutUrl: null,
  })) as never);
  prismaMock.subscription.updateMany.mockResolvedValue({ count: 1 });
  prismaMock.$transaction.mockImplementation(((cb: (tx: unknown) => unknown) =>
    cb(prismaMock)) as never);
  mockRead.mockReset();
  mockRead.mockResolvedValue(null);
});

afterEach(() => vi.unstubAllEnvs());

describe('POST /api/daraji/payments/checkout (Moneriz)', () => {
  it('prefers Moneriz over Moneroo and returns the hosted checkout URL', async () => {
    stubFindFirst(null, null);
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ checkoutUrl: CHECKOUT });
    expect(mockMoneroo).not.toHaveBeenCalled();
  });

  it('records the attempt with a frozen request before calling Moneriz', async () => {
    stubFindFirst(null, null);
    await post({ plan: 'QUARTERLY', returnUrl: 'http://localhost:8090/#/compte' });
    const data = createdData();
    expect(data).toMatchObject({
      userId: 'u1',
      plan: 'QUARTERLY',
      status: 'PENDING',
      provider: 'moneriz',
      amountFcfa: 5000,
      durationDays: 90,
      checkoutMode: 'test',
    });
    expect(data.idempotencyKey).toBe(`daraji-test-checkout-${data.id}`);
    expect(data.checkoutRequest).toEqual({
      amount: 5000,
      currency: 'XOF',
      title: 'Pass trimestriel DaradjiSN',
      country: 'SN',
      reference: data.id,
      customer: { name: 'Awa Ndiaye', email: 'eleve@example.sn' },
      metadata: { orderId: data.id, plan: 'QUARTERLY', userId: 'u1' },
      integrationMode: 'redirect',
      successUrl: `http://localhost:8090/?paiement=moneriz&commande=${data.id}`,
      cancelUrl: `http://localhost:8090/?paiement=moneriz&commande=${data.id}&annule=1`,
      expiresInMinutes: 30,
    });
    expect(mockSession).toHaveBeenCalledWith(data.checkoutRequest, data.idempotencyKey, KEY);
    expect(prismaMock.subscription.create.mock.invocationCallOrder[0]!).toBeLessThan(
      mockSession.mock.invocationCallOrder[0]!,
    );
  });

  it('facture le prix et la durée lus en base, figés sur la souscription', async () => {
    prismaMock.pricingPlan.findUnique.mockResolvedValue({
      code: 'QUARTERLY',
      name: 'Pass trimestriel',
      priceFcfa: 4500,
      durationDays: 100,
      badge: null,
      benefits: [],
      active: true,
    } as never);
    stubFindFirst(null, null);
    await post({ plan: 'QUARTERLY', amountFcfa: 1 });
    const data = createdData();
    expect(data).toMatchObject({ amountFcfa: 4500, durationDays: 100 });
    expect((data.checkoutRequest as { amount: number }).amount).toBe(4500);
  });

  it('Année scolaire : fige la fin d’accès lue en base et facture 14 000 F', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-15T10:00:00Z') });
    try {
      prismaMock.pricingPlan.findUnique.mockResolvedValue({
        code: 'ANNUAL',
        name: 'Année scolaire',
        priceFcfa: 14000,
        durationDays: 365,
        badge: null,
        benefits: [],
        active: true,
      } as never);
      prismaMock.appSetting.findMany.mockResolvedValue([
        { key: 'pass.seasonStart', value: '2026-10-01' },
        { key: 'pass.accessEnd', value: '2027-10-31' },
      ] as never);
      stubFindFirst(null, null);
      await post({ plan: 'ANNUAL', amountFcfa: 1 });
      const data = createdData();
      expect(data).toMatchObject({ amountFcfa: 14000 });
      expect(data.accessEndsAt).toEqual(new Date('2027-10-31T23:59:59.999Z'));
    } finally {
      vi.useRealTimers();
    }
  });

  it('refuse une formule désactivée sans rien enregistrer ni appeler Moneriz', async () => {
    prismaMock.pricingPlan.findUnique.mockResolvedValue({
      code: 'MONTHLY',
      name: 'Pass mensuel',
      priceFcfa: 2000,
      durationDays: 30,
      badge: null,
      benefits: [],
      active: false,
    } as never);
    stubFindFirst(null, null);
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(409);
    expect((await res.json()).error).toBe('PLAN_UNAVAILABLE');
    expect(prismaMock.subscription.create).not.toHaveBeenCalled();
    expect(mockSession).not.toHaveBeenCalled();
  });

  it('saves the session without changing the subscription status', async () => {
    stubFindFirst(null, null);
    await post({ plan: 'MONTHLY' });
    const id = createdData().id;
    expect(prismaMock.subscription.updateMany).toHaveBeenCalledWith({
      where: { id, checkoutSessionId: null },
      data: { checkoutSessionId: 'cs_1', checkoutUrl: CHECKOUT },
    });
  });

  it('returns the saved session of a recent attempt for the same plan (double click)', async () => {
    stubFindFirst(null, {
      id: 'sub_9',
      plan: 'MONTHLY',
      checkoutMode: 'test',
      createdAt: new Date(),
      idempotencyKey: 'daraji-test-checkout-sub_9',
      checkoutRequest: { reference: 'sub_9' },
      checkoutUrl: 'https://moneriz.com/payer/old',
    });
    const res = await post({ plan: 'MONTHLY' });
    expect(await res.json()).toEqual({ checkoutUrl: 'https://moneriz.com/payer/old' });
    expect(mockSession).not.toHaveBeenCalled();
    expect(prismaMock.subscription.create).not.toHaveBeenCalled();
  });

  it('retries a recent attempt whose result was unknown with the same key and body', async () => {
    const frozen = { reference: 'sub_9', amount: 2000 };
    stubFindFirst(null, {
      id: 'sub_9',
      plan: 'MONTHLY',
      checkoutMode: 'test',
      createdAt: new Date(),
      idempotencyKey: 'daraji-test-checkout-sub_9',
      checkoutRequest: frozen,
      checkoutUrl: null,
    });
    await post({ plan: 'MONTHLY' });
    expect(mockSession).toHaveBeenCalledWith(frozen, 'daraji-test-checkout-sub_9', KEY);
    expect(prismaMock.subscription.create).not.toHaveBeenCalled();
  });

  it('abandons an older or different-plan attempt before opening a new one', async () => {
    stubFindFirst(null, {
      id: 'sub_old',
      plan: 'ANNUAL',
      checkoutMode: 'test',
      createdAt: new Date(),
      idempotencyKey: 'daraji-test-checkout-sub_old',
      checkoutRequest: {},
      checkoutUrl: 'https://moneriz.com/payer/old',
    });
    await post({ plan: 'MONTHLY' });
    expect(prismaMock.subscription.updateMany).toHaveBeenCalledWith({
      where: { id: 'sub_old', status: 'PENDING' },
      data: { status: 'FAILED' },
    });
    expect(createdData().plan).toBe('MONTHLY');
  });

  it('reuses the concurrent attempt when the one-pending index rejects the insert', async () => {
    const concurrent = {
      id: 'sub_c',
      plan: 'MONTHLY',
      checkoutMode: 'test',
      createdAt: new Date(),
      idempotencyKey: 'daraji-test-checkout-sub_c',
      checkoutRequest: { reference: 'sub_c' },
      checkoutUrl: 'https://moneriz.com/payer/c',
    };
    stubFindFirst(null, null, concurrent);
    prismaMock.subscription.create.mockRejectedValue(
      Object.assign(new Error('unique'), { code: 'P2002' }),
    );
    const res = await post({ plan: 'MONTHLY' });
    expect(await res.json()).toEqual({ checkoutUrl: 'https://moneriz.com/payer/c' });
    expect(mockSession).not.toHaveBeenCalled();
  });

  it('keeps the attempt PENDING and answers 503 CHECKOUT_RESULT_UNKNOWN on an unknown outcome', async () => {
    stubFindFirst(null, null);
    mockSession.mockResolvedValue({ kind: 'unknown', code: 'CHECKOUT_RESULT_UNKNOWN' });
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBe('CHECKOUT_RESULT_UNKNOWN');
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
  });

  it('marks the attempt FAILED and answers 502 on a certain refusal', async () => {
    stubFindFirst(null, null);
    mockSession.mockResolvedValue({ kind: 'refused', httpStatus: 400, code: 'VALIDATION_ERROR' });
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(502);
    expect((await res.json()).error).toBe('PAYMENT_INIT_FAILED');
    expect(prismaMock.subscription.updateMany).toHaveBeenCalledWith({
      where: { id: createdData().id, status: 'PENDING' },
      data: { status: 'FAILED' },
    });
  });

  it('answers 503 PAYMENTS_DISABLED when the Moneriz key or identity is refused', async () => {
    stubFindFirst(null, null);
    mockSession.mockResolvedValue({ kind: 'refused', httpStatus: 403, code: 'KYB_REQUIRED' });
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBe('PAYMENTS_DISABLED');
  });

  it('answers 503 PAYMENTS_DISABLED for a key that is neither test nor live', async () => {
    vi.stubEnv('MONERIZ_SECRET_KEY', 'not-a-moneriz-key');
    stubFindFirst(null, null);
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBe('PAYMENTS_DISABLED');
    expect(mockSession).not.toHaveBeenCalled();
    expect(mockMoneroo).not.toHaveBeenCalled();
  });

  const recentWithSession = () => ({
    id: 'sub_9',
    userId: 'u1',
    plan: 'MONTHLY',
    amountFcfa: 2000,
    checkoutMode: 'test',
    createdAt: new Date(),
    idempotencyKey: 'daraji-test-checkout-sub_9',
    checkoutRequest: { reference: 'sub_9' },
    checkoutSessionId: 'cs_9',
    checkoutUrl: 'https://moneriz.com/payer/old',
  });
  const session = (over: Record<string, unknown>) => ({
    id: 'cs_9',
    status: 'open',
    mode: 'test',
    amount: 2000,
    currency: 'XOF',
    reference: 'sub_9',
    orderId: 'sub_9',
    paymentId: null,
    paymentStatus: null,
    ...over,
  });

  it('activates the Pass instead of sending the student back to an already paid page', async () => {
    stubFindFirst(null, recentWithSession());
    mockRead.mockResolvedValue(
      session({ status: 'complete', paymentId: 'pay_9', paymentStatus: 'paid' }),
    );
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(409);
    expect((await res.json()).error).toBe('SUBSCRIPTION_EXISTS');
    expect(prismaMock.subscription.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 'sub_9', status: { in: ['PENDING', 'FAILED'] } } }),
    );
    expect(mockSession).not.toHaveBeenCalled();
    expect(prismaMock.subscription.create).not.toHaveBeenCalled();
  });

  it('opens a new page when the saved session has expired, even inside the reuse window', async () => {
    stubFindFirst(null, recentWithSession());
    mockRead.mockResolvedValue(session({ status: 'expired' }));
    const res = await post({ plan: 'MONTHLY' });
    expect(await res.json()).toEqual({ checkoutUrl: CHECKOUT });
    expect(prismaMock.subscription.updateMany).toHaveBeenCalledWith({
      where: { id: 'sub_9', status: 'PENDING' },
      data: { status: 'FAILED' },
    });
    expect(createdData().plan).toBe('MONTHLY');
  });

  it('activates an older paid attempt instead of marking it FAILED', async () => {
    stubFindFirst(null, {
      ...recentWithSession(),
      createdAt: new Date(Date.now() - 60 * 60 * 1000),
    });
    mockRead.mockResolvedValue(
      session({ status: 'complete', paymentId: 'pay_9', paymentStatus: 'paid' }),
    );
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(409);
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalledWith(
      expect.objectContaining({ data: { status: 'FAILED' } }),
    );
  });

  const HOUR = 60 * 60 * 1000;
  const noNewPayment = () => {
    expect(mockSession).not.toHaveBeenCalled();
    expect(prismaMock.subscription.create).not.toHaveBeenCalled();
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalledWith(
      expect.objectContaining({ data: { status: 'FAILED' } }),
    );
  };

  it('does not open a second payment while the previous one is still being confirmed', async () => {
    stubFindFirst(null, { ...recentWithSession(), createdAt: new Date(Date.now() - HOUR) });
    mockRead.mockResolvedValue(session({ status: 'complete', paymentStatus: 'pending' }));
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(409);
    expect((await res.json()).error).toBe('PAYMENT_PROCESSING');
    noNewPayment();
  });

  it('does not abandon an older attempt that Moneriz cannot read right now', async () => {
    stubFindFirst(null, { ...recentWithSession(), createdAt: new Date(Date.now() - HOUR) });
    mockRead.mockResolvedValue(null);
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBe('CHECKOUT_RESULT_UNKNOWN');
    noNewPayment();
  });

  it('abandons an unreadable attempt older than a day (its session expired long ago)', async () => {
    stubFindFirst(null, { ...recentWithSession(), createdAt: new Date(Date.now() - 25 * HOUR) });
    mockRead.mockResolvedValue(null);
    expect(await (await post({ plan: 'MONTHLY' })).json()).toEqual({ checkoutUrl: CHECKOUT });
    expect(createdData().plan).toBe('MONTHLY');
  });

  it('reuses a still-open session past the 25-minute window instead of opening a second one', async () => {
    stubFindFirst(null, {
      ...recentWithSession(),
      createdAt: new Date(Date.now() - 27 * 60 * 1000),
    });
    mockRead.mockResolvedValue(session({}));
    expect(await (await post({ plan: 'MONTHLY' })).json()).toEqual({
      checkoutUrl: 'https://moneriz.com/payer/old',
    });
    noNewPayment();
  });

  it('abandons a session that does not match its attempt and opens a new page', async () => {
    stubFindFirst(null, recentWithSession());
    mockRead.mockResolvedValue(session({ amount: 1 }));
    expect(await (await post({ plan: 'MONTHLY' })).json()).toEqual({ checkoutUrl: CHECKOUT });
    expect(createdData().plan).toBe('MONTHLY');
  });

  it('still reuses an open session of a recent attempt', async () => {
    stubFindFirst(null, recentWithSession());
    mockRead.mockResolvedValue(session({}));
    expect(await (await post({ plan: 'MONTHLY' })).json()).toEqual({
      checkoutUrl: 'https://moneriz.com/payer/old',
    });
    expect(prismaMock.subscription.create).not.toHaveBeenCalled();
  });
});
