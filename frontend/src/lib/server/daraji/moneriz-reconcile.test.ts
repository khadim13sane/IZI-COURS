// Rapprochement d'une tentative Moneriz en attente : si le webhook s'est perdu,
// izikit demande lui-même l'état de la session et active le Pass payé.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';

vi.mock('@/lib/server/payments/moneriz', async (orig) => ({
  ...(await orig<typeof import('@/lib/server/payments/moneriz')>()),
  fetchMonerizCheckoutSession: vi.fn(),
}));
vi.mock('@/lib/server/notifications', () => ({ createNotification: vi.fn(async () => null) }));

import { fetchMonerizCheckoutSession } from '@/lib/server/payments/moneriz';
import { createNotification } from '@/lib/server/notifications';
import { reconcileMonerizAttempt } from './moneriz-reconcile';

const mockFetch = vi.mocked(fetchMonerizCheckoutSession);
const mockNotify = vi.mocked(createNotification);
const ATTEMPT = {
  id: 'sub_1',
  userId: 'u1',
  plan: 'MONTHLY',
  amountFcfa: 2000,
  checkoutMode: 'test',
  checkoutSessionId: 'cs_1',
};
const PAID = {
  id: 'cs_1',
  status: 'complete',
  mode: 'test',
  amount: 2000,
  currency: 'XOF',
  reference: 'sub_1',
  orderId: 'sub_1',
  paymentId: 'pay_1',
  paymentStatus: 'paid',
};

beforeEach(() => {
  mockFetch.mockReset();
  mockNotify.mockClear();
  prismaMock.$transaction.mockImplementation(((cb: (tx: unknown) => unknown) =>
    cb(prismaMock)) as never);
  prismaMock.subscription.updateMany.mockResolvedValue({ count: 1 });
});

describe('reconcileMonerizAttempt', () => {
  it('activates the Pass of a paid session whose webhook never arrived', async () => {
    mockFetch.mockResolvedValue(PAID);
    expect(await reconcileMonerizAttempt(ATTEMPT, 'izp_test_sk_abc', 'test')).toBe('activated');
    expect(mockFetch).toHaveBeenCalledWith('cs_1', 'izp_test_sk_abc', 8000);
    const update = prismaMock.subscription.updateMany.mock.calls[0]![0];
    expect(update.where).toEqual({ id: 'sub_1', status: { in: ['PENDING', 'FAILED'] } });
    expect(update.data).toMatchObject({
      status: 'ACTIVE',
      externalRef: 'pay_1',
      checkoutSessionId: 'cs_1',
    });
    const end = (update.data as { currentPeriodEnd: Date }).currentPeriodEnd.getTime();
    expect(end - Date.now()).toBeGreaterThan(29 * 24 * 3600 * 1000);
    expect(mockNotify).toHaveBeenCalledTimes(1);
  });

  it('still answers activated, without a second notification, when the webhook won the race', async () => {
    mockFetch.mockResolvedValue(PAID);
    prismaMock.subscription.updateMany.mockResolvedValue({ count: 0 });
    expect(await reconcileMonerizAttempt(ATTEMPT, 'k', 'test')).toBe('activated');
    expect(mockNotify).not.toHaveBeenCalled();
  });

  it('passes a shorter timeout to Moneriz when the caller asks for one', async () => {
    mockFetch.mockResolvedValue({ ...PAID, status: 'open', paymentId: null, paymentStatus: null });
    await reconcileMonerizAttempt(ATTEMPT, 'k', 'test', { timeoutMs: 3000 });
    expect(mockFetch).toHaveBeenCalledWith('cs_1', 'k', 3000);
  });

  it('answers open for a session still waiting for payment, without touching the subscription', async () => {
    mockFetch.mockResolvedValue({ ...PAID, status: 'open', paymentId: null, paymentStatus: null });
    expect(await reconcileMonerizAttempt(ATTEMPT, 'k', 'test')).toBe('open');
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
  });

  it('answers closed for an expired session', async () => {
    mockFetch.mockResolvedValue({
      ...PAID,
      status: 'expired',
      paymentId: null,
      paymentStatus: null,
    });
    expect(await reconcileMonerizAttempt(ATTEMPT, 'k', 'test')).toBe('closed');
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
  });

  it('answers processing for a completed session whose payment is not confirmed yet', async () => {
    for (const paymentStatus of [null, 'pending', 'processing', 'unpaid']) {
      mockFetch.mockResolvedValue({ ...PAID, paymentId: null, paymentStatus });
      expect(await reconcileMonerizAttempt(ATTEMPT, 'k', 'test')).toBe('processing');
    }
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
  });

  it('answers closed for a completed session whose payment failed', async () => {
    for (const paymentStatus of ['failed', 'canceled', 'cancelled', 'expired']) {
      mockFetch.mockResolvedValue({ ...PAID, paymentId: null, paymentStatus });
      expect(await reconcileMonerizAttempt(ATTEMPT, 'k', 'test')).toBe('closed');
    }
  });

  it('answers processing for a session status it does not know (never abandons it)', async () => {
    mockFetch.mockResolvedValue({
      ...PAID,
      status: 'requires_action',
      paymentId: null,
      paymentStatus: null,
    });
    expect(await reconcileMonerizAttempt(ATTEMPT, 'k', 'test')).toBe('processing');
  });

  it('never activates a session that does not match the attempt (amount, mode, reference)', async () => {
    for (const wrong of [
      { amount: 100 },
      { mode: 'live' },
      { reference: 'sub_2' },
      { orderId: 'sub_2' },
      { currency: 'EUR' },
    ]) {
      mockFetch.mockResolvedValue({ ...PAID, ...wrong });
      expect(await reconcileMonerizAttempt(ATTEMPT, 'k', 'test')).toBe('invalid');
    }
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
  });

  it('answers unknown when Moneriz cannot be read or the attempt has no session', async () => {
    mockFetch.mockResolvedValue(null);
    expect(await reconcileMonerizAttempt(ATTEMPT, 'k', 'test')).toBe('unknown');
    expect(
      await reconcileMonerizAttempt({ ...ATTEMPT, checkoutSessionId: null }, 'k', 'test'),
    ).toBe('unknown');
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
  });
});
