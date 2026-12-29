// POST /api/daraji/payments/checkout avec un code promo : le montant réduit est celui
// enregistré, envoyé au prestataire, et jamais ignoré en silence.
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

const PROMO = {
  id: 'p1',
  code: 'RENTREE20',
  kind: 'PERCENT',
  value: 20,
  maxUses: null,
  endsAt: null,
  isActive: true,
};

describe('POST /api/daraji/payments/checkout avec code promo', () => {
  it('Moneriz : enregistre et envoie le montant réduit, avec le code et la réduction', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(PROMO as never);
    stubFindFirst(null, null);
    const res = await post({ plan: 'MONTHLY', promoCode: 'rentree20' });
    expect(res.status).toBe(200);
    const data = createdData();
    expect(data).toMatchObject({ amountFcfa: 1600, discountFcfa: 400, promoCodeId: 'p1' });
    expect(data.checkoutRequest.amount).toBe(1600);
    expect(mockSession.mock.calls[0]![0].amount).toBe(1600);
  });

  it('sans code : prix plein, aucune trace de promo', async () => {
    stubFindFirst(null, null);
    await post({ plan: 'MONTHLY' });
    const data = createdData();
    expect(data.amountFcfa).toBe(2000);
    expect(data).not.toHaveProperty('promoCodeId');
    expect(prismaMock.promoCode.findUnique).not.toHaveBeenCalled();
  });

  it('code refusé : 422 avec le motif, rien n’est créé ni envoyé', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue({ ...PROMO, isActive: false } as never);
    stubFindFirst(null, null);
    const res = await post({ plan: 'MONTHLY', promoCode: 'RENTREE20' });
    expect(res.status).toBe(422);
    expect(await res.json()).toMatchObject({ error: 'PROMO_INVALID', reason: 'INACTIVE' });
    expect(prismaMock.subscription.create).not.toHaveBeenCalled();
    expect(mockSession).not.toHaveBeenCalled();
  });

  it('code inconnu : 422 UNKNOWN', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(null as never);
    stubFindFirst(null, null);
    const res = await post({ plan: 'MONTHLY', promoCode: 'NOPE' });
    expect(res.status).toBe(422);
    expect(await res.json()).toMatchObject({ reason: 'UNKNOWN' });
  });

  it('une tentative récente sans code n’est pas reprise quand l’élève ajoute un code', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(PROMO as never);
    stubFindFirst(null, {
      id: 'sub_old',
      userId: 'u1',
      plan: 'MONTHLY',
      amountFcfa: 2000,
      checkoutSessionId: null,
      checkoutMode: 'test',
      createdAt: new Date(),
      idempotencyKey: 'k',
      checkoutRequest: { amount: 2000 },
      checkoutUrl: 'https://moneriz.com/payer/old',
      promoCodeId: null,
    });
    const res = await post({ plan: 'MONTHLY', promoCode: 'RENTREE20' });
    expect(await res.json()).toEqual({ checkoutUrl: CHECKOUT });
    expect(prismaMock.subscription.updateMany).toHaveBeenCalledWith({
      where: { id: 'sub_old', status: 'PENDING' },
      data: { status: 'FAILED' },
    });
    expect(createdData().amountFcfa).toBe(1600);
  });

  it('une tentative récente avec le même code est reprise telle quelle', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(PROMO as never);
    stubFindFirst(null, {
      id: 'sub_old',
      userId: 'u1',
      plan: 'MONTHLY',
      amountFcfa: 1600,
      checkoutSessionId: null,
      checkoutMode: 'test',
      createdAt: new Date(),
      idempotencyKey: 'k',
      checkoutRequest: { amount: 1600 },
      checkoutUrl: 'https://moneriz.com/payer/old',
      promoCodeId: 'p1',
    });
    const res = await post({ plan: 'MONTHLY', promoCode: 'RENTREE20' });
    expect(await res.json()).toEqual({ checkoutUrl: 'https://moneriz.com/payer/old' });
    expect(prismaMock.subscription.create).not.toHaveBeenCalled();
  });

  it('Moneroo : le montant réduit est celui facturé', async () => {
    vi.stubEnv('MONERIZ_SECRET_KEY', '');
    prismaMock.promoCode.findUnique.mockResolvedValue({
      ...PROMO,
      kind: 'FIXED',
      value: 500,
    } as never);
    prismaMock.subscription.findFirst.mockResolvedValueOnce(null as never);
    mockMoneroo.mockResolvedValue({
      paymentId: 'pay_1',
      checkoutUrl: 'https://moneroo.io/x',
    } as never);
    const res = await post({ plan: 'MONTHLY', promoCode: 'FIXE500' });
    expect(res.status).toBe(200);
    expect(mockMoneroo.mock.calls[0]![0].amountFcfa).toBe(1500);
    expect(prismaMock.subscription.create.mock.calls[0]![0].data).toMatchObject({
      amountFcfa: 1500,
      discountFcfa: 500,
      promoCodeId: 'p1',
    });
  });
});
