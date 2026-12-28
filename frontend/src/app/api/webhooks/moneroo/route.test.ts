// POST /api/webhooks/moneroo — activation du Pass Daraji après paiement.
import { createHmac } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/payments/moneroo', async (orig) => ({
  ...(await orig<typeof import('@/lib/server/payments/moneroo')>()),
  fetchMonerooPayment: vi.fn(),
}));
vi.mock('@/lib/server/notifications', () => ({ createNotification: vi.fn(async () => null) }));

import { fetchMonerooPayment } from '@/lib/server/payments/moneroo';
import { createNotification } from '@/lib/server/notifications';
import { POST } from './route';

const SECRET = 'whsec_test_123';
const DAY = 24 * 60 * 60 * 1000;
const mockFetch = vi.mocked(fetchMonerooPayment);
const mockNotify = vi.mocked(createNotification);

function event(name = 'payment.success', id = 'py_1') {
  return JSON.stringify({ event: name, data: { id, metadata: { subscription_id: 'sub_1' } } });
}

function call(
  body: string,
  signature: string | null = createHmac('sha256', SECRET).update(body).digest('hex'),
) {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (signature !== null) headers['x-moneroo-signature'] = signature;
  return POST(
    new NextRequest('http://localhost:3000/api/webhooks/moneroo', {
      method: 'POST',
      headers,
      body,
    }),
  );
}

const PENDING = {
  id: 'sub_1',
  userId: 'u1',
  plan: 'MONTHLY',
  status: 'PENDING',
  amountFcfa: 2000,
  externalRef: 'py_1',
};

beforeEach(() => {
  vi.stubEnv('MONEROO_WEBHOOK_SECRET', SECRET);
  vi.stubEnv('MONEROO_SECRET_KEY', 'sk_test_abc');
  mockFetch.mockReset();
  mockNotify.mockClear();
  prismaMock.$transaction.mockImplementation(async (fn: unknown) =>
    (fn as (tx: unknown) => unknown)(prismaMock),
  );
  prismaMock.subscription.findUnique.mockResolvedValue(PENDING as never);
  prismaMock.subscription.updateMany.mockResolvedValue({ count: 1 });
  mockFetch.mockResolvedValue({
    status: 'success',
    amount: 2000,
    currency: 'XOF',
    metadata: { subscription_id: 'sub_1' },
  });
});

afterEach(() => vi.unstubAllEnvs());

describe('POST /api/webhooks/moneroo', () => {
  it('returns 401 and writes nothing for an invalid signature', async () => {
    const res = await call(event(), 'deadbeef');
    expect(res.status).toBe(401);
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('returns 401 without a signature header', async () => {
    expect((await call(event(), null)).status).toBe(401);
  });

  it('activates a paid MONTHLY Pass for 30 days and notifies the student', async () => {
    const before = Date.now();
    const res = await call(event());
    expect(res.status).toBe(200);
    expect(mockFetch).toHaveBeenCalledWith('py_1');
    const args = prismaMock.subscription.updateMany.mock.calls[0]![0];
    expect(args.where).toEqual({ id: 'sub_1', status: { in: ['PENDING', 'FAILED'] } });
    const data = args.data as { status: string; currentPeriodStart: Date; currentPeriodEnd: Date };
    expect(data.status).toBe('ACTIVE');
    expect(data.currentPeriodStart.getTime()).toBeGreaterThanOrEqual(before);
    expect((data.currentPeriodEnd.getTime() - data.currentPeriodStart.getTime()) / DAY).toBe(30);
    expect(mockNotify).toHaveBeenCalledTimes(1);
    expect(mockNotify.mock.calls[0]![1]).toMatchObject({
      userId: 'u1',
      type: 'PAYMENT_RECEIVED',
      dedupeKey: 'pass-activated:sub_1',
    });
  });

  it('does not touch an already ACTIVE subscription (replayed webhook)', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({ ...PENDING, status: 'ACTIVE' } as never);
    const res = await call(event());
    expect(res.status).toBe(200);
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
    expect(mockNotify).not.toHaveBeenCalled();
  });

  it('never re-activates a CANCELED or EXPIRED Pass (replayed success)', async () => {
    for (const status of ['CANCELED', 'EXPIRED']) {
      prismaMock.subscription.findUnique.mockResolvedValue({ ...PENDING, status } as never);
      expect((await call(event())).status).toBe(200);
    }
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
    expect(mockNotify).not.toHaveBeenCalled();
  });

  it('marks FAILED when Moneroo reports 1000 FCFA for a 2000 FCFA Pass', async () => {
    mockFetch.mockResolvedValue({ status: 'success', amount: 1000, currency: 'XOF', metadata: {} });
    const res = await call(event());
    expect(res.status).toBe(200);
    expect(prismaMock.subscription.updateMany.mock.calls[0]![0]).toEqual({
      where: { id: 'sub_1', status: 'PENDING' },
      data: { status: 'FAILED' },
    });
    expect(mockNotify).not.toHaveBeenCalled();
  });

  it('marks FAILED when the currency is not XOF', async () => {
    mockFetch.mockResolvedValue({ status: 'success', amount: 2000, currency: 'EUR', metadata: {} });
    await call(event());
    expect(prismaMock.subscription.updateMany.mock.calls[0]![0].data).toEqual({ status: 'FAILED' });
  });

  it('marks FAILED on payment.failed', async () => {
    mockFetch.mockResolvedValue({ status: 'failed', amount: 2000, currency: 'XOF', metadata: {} });
    await call(event('payment.failed'));
    expect(prismaMock.subscription.updateMany.mock.calls[0]![0].data).toEqual({ status: 'FAILED' });
  });

  it('returns 200 without writing for an unknown externalRef', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue(null);
    const res = await call(event('payment.success', 'py_unknown'));
    expect(res.status).toBe(200);
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
  });

  it('ignores payment.initiated without asking Moneroo', async () => {
    expect((await call(event('payment.initiated'))).status).toBe(200);
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('returns 503 so Moneroo retries when its verify API is unreachable', async () => {
    mockFetch.mockResolvedValue(null);
    expect((await call(event())).status).toBe(503);
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
    expect(prismaMock.webhookLog.upsert).not.toHaveBeenCalled();
  });

  // Moneroo ne signe pas d'horodatage : un événement signé peut être rejoué.
  // Une fois tranché, il est enregistré et un rejeu n'interroge plus Moneroo.
  it('records a handled event so that a replay is answered without asking Moneroo', async () => {
    await call(event());
    expect(prismaMock.webhookLog.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          externalId_eventType: { externalId: 'py_1', eventType: 'moneroo:payment.success' },
        },
      }),
    );
  });

  it('answers a replayed event already handled without asking Moneroo again', async () => {
    prismaMock.webhookLog.findUnique.mockResolvedValue({ processedAt: new Date() } as never);
    const res = await call(event());
    expect(res.status).toBe(200);
    expect((await res.json()).duplicate).toBe(true);
    expect(mockFetch).not.toHaveBeenCalled();
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
  });
});
