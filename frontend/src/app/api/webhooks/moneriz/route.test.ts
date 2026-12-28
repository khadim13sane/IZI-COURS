// POST /api/webhooks/moneriz — activation du Pass Daraji après paiement Moneriz.
import { createHmac } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/notifications', () => ({ createNotification: vi.fn(async () => null) }));

import { createNotification } from '@/lib/server/notifications';
import { POST } from './route';

const SECRET = 'whsec_moneriz';
const DAY = 24 * 60 * 60 * 1000;
const mockNotify = vi.mocked(createNotification);

function payment(over: Record<string, unknown> = {}) {
  return {
    id: 'pay_1',
    object: 'payment',
    mode: 'test',
    status: 'paid',
    amount: 2000,
    currency: 'XOF',
    reference: 'sub_1',
    customer: { name: 'Awa Ndiaye', phone: '+221770000000', email: null },
    metadata: { orderId: 'sub_1', plan: 'MONTHLY', userId: 'u1', checkoutSessionId: 'cs_1' },
    ...over,
  };
}

function event(type = 'payment.succeeded', pay: Record<string, unknown> = payment(), id = 'evt_1') {
  return JSON.stringify({
    id,
    type,
    createdAt: '2026-12-24T10:00:00.000Z',
    data: { payment: pay },
  });
}

function call(body: string, header?: string | null) {
  const t = Date.now();
  const sig =
    header === undefined
      ? `t=${t},v1=${createHmac('sha256', SECRET).update(`${t}.${body}`).digest('hex')}`
      : header;
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (sig !== null) headers['x-moneriz-signature'] = sig;
  return POST(
    new NextRequest('http://localhost:3000/api/webhooks/moneriz', {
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
  provider: 'moneriz',
  amountFcfa: 2000,
  checkoutMode: 'test',
  checkoutSessionId: 'cs_1',
  externalRef: null,
};

beforeEach(() => {
  vi.stubEnv('MONERIZ_WEBHOOK_SECRET', SECRET);
  vi.stubEnv('MONERIZ_SECRET_KEY', 'izp_test_sk_abc');
  mockNotify.mockClear();
  prismaMock.$transaction.mockImplementation(async (fn: unknown) =>
    (fn as (tx: unknown) => unknown)(prismaMock),
  );
  prismaMock.webhookLog.findUnique.mockResolvedValue(null);
  prismaMock.webhookLog.create.mockResolvedValue({} as never);
  prismaMock.webhookLog.update.mockResolvedValue({} as never);
  prismaMock.subscription.findUnique.mockResolvedValue(PENDING as never);
  prismaMock.subscription.updateMany.mockResolvedValue({ count: 1 });
});

afterEach(() => vi.unstubAllEnvs());

function activation() {
  return prismaMock.subscription.updateMany.mock.calls.find(
    (c) => (c[0]!.data as { status?: string }).status === 'ACTIVE',
  );
}

describe('POST /api/webhooks/moneriz', () => {
  it('returns 401 and writes nothing for an invalid or missing signature', async () => {
    expect((await call(event(), 't=1,v1=' + '0'.repeat(64))).status).toBe(401);
    expect((await call(event(), null)).status).toBe(401);
    expect(prismaMock.webhookLog.create).not.toHaveBeenCalled();
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
  });

  it('returns 503 when the webhook secret is not configured', async () => {
    vi.stubEnv('MONERIZ_WEBHOOK_SECRET', '');
    expect((await call(event())).status).toBe(503);
  });

  it('returns 400 for a signed but malformed envelope', async () => {
    expect((await call(JSON.stringify({ id: 'nope', type: 'x' }))).status).toBe(400);
  });

  it('activates a paid MONTHLY Pass for 30 days, records the event and notifies once', async () => {
    const before = Date.now();
    const res = await call(event());
    expect(res.status).toBe(204);
    const args = activation()![0]!;
    expect(args.where).toEqual({ id: 'sub_1', status: { in: ['PENDING', 'FAILED'] } });
    const data = args.data as {
      currentPeriodStart: Date;
      currentPeriodEnd: Date;
      externalRef: string;
    };
    expect(data.externalRef).toBe('pay_1');
    expect(data.currentPeriodStart.getTime()).toBeGreaterThanOrEqual(before);
    expect((data.currentPeriodEnd.getTime() - data.currentPeriodStart.getTime()) / DAY).toBe(30);
    expect(prismaMock.webhookLog.create.mock.calls[0]![0].data).toMatchObject({
      provider: 'moneriz',
      externalId: 'evt_1',
      eventType: 'payment.succeeded',
    });
    expect(prismaMock.webhookLog.update).toHaveBeenCalledWith({
      where: { externalId_eventType: { externalId: 'evt_1', eventType: 'payment.succeeded' } },
      data: { processedAt: expect.any(Date) },
    });
    expect(mockNotify).toHaveBeenCalledTimes(1);
    expect(mockNotify.mock.calls[0]![1]).toMatchObject({
      userId: 'u1',
      dedupeKey: 'pass-activated:sub_1',
    });
  });

  it('does not store the payer phone or name in the webhook log', async () => {
    await call(event());
    const stored = JSON.stringify(prismaMock.webhookLog.create.mock.calls[0]![0].data.payload);
    expect(stored).not.toContain('+221770000000');
    expect(stored).not.toContain('Awa Ndiaye');
  });

  it('skips an event already processed (redelivery) without touching the Pass', async () => {
    prismaMock.webhookLog.findUnique.mockResolvedValue({
      id: 'w1',
      processedAt: new Date(),
    } as never);
    const res = await call(event());
    expect(res.status).toBe(204);
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
    expect(mockNotify).not.toHaveBeenCalled();
  });

  it('does not notify again when the Pass was already active (count 0)', async () => {
    prismaMock.subscription.updateMany.mockResolvedValue({ count: 0 });
    expect((await call(event())).status).toBe(204);
    expect(mockNotify).not.toHaveBeenCalled();
  });

  it.each([
    ['a wrong amount', { amount: 100 }],
    ['a wrong currency', { currency: 'EUR' }],
    ['another mode', { mode: 'live' }],
    ['a status other than paid', { status: 'pending' }],
    ['another order in metadata', { metadata: { orderId: 'sub_2', checkoutSessionId: 'cs_1' } }],
    ['another checkout session', { metadata: { orderId: 'sub_1', checkoutSessionId: 'cs_9' } }],
  ])('never activates on %s, but acknowledges the event', async (_label, over) => {
    const res = await call(event('payment.succeeded', payment(over)));
    expect(res.status).toBe(204);
    expect(activation()).toBeUndefined();
    expect(prismaMock.webhookLog.update).toHaveBeenCalled();
  });

  it('ignores a payment whose reference matches no Moneriz subscription', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({
      ...PENDING,
      provider: 'moneroo',
    } as never);
    expect((await call(event())).status).toBe(204);
    expect(activation()).toBeUndefined();
  });

  it('activates a late success on an abandoned (FAILED) attempt and links the session', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({
      ...PENDING,
      status: 'FAILED',
      checkoutSessionId: null,
    } as never);
    await call(event());
    const data = activation()![0]!.data as { checkoutSessionId: string };
    expect(data.checkoutSessionId).toBe('cs_1');
  });

  it('leaves the attempt untouched on payment.failed and payment.expired (retry or late success possible)', async () => {
    await call(event('payment.failed', payment({ status: 'failed' }), 'evt_2'));
    await call(event('payment.expired', payment({ status: 'expired' }), 'evt_3'));
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
  });

  it('cancels the Pass bought with a reversed payment', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({
      ...PENDING,
      status: 'ACTIVE',
      externalRef: 'pay_1',
    } as never);
    await call(event('payment.reversed', payment({ status: 'reversed' }), 'evt_4'));
    expect(prismaMock.subscription.updateMany).toHaveBeenCalledWith({
      where: { id: 'sub_1', status: 'ACTIVE', externalRef: 'pay_1' },
      data: { status: 'CANCELED', canceledAt: expect.any(Date) },
    });
  });

  it('never re-activates a Pass cancelled after a reversal when a success is redelivered late', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({
      ...PENDING,
      status: 'CANCELED',
      externalRef: 'pay_1',
    } as never);
    prismaMock.subscription.updateMany.mockResolvedValue({ count: 0 });
    await call(event('payment.succeeded', payment(), 'evt_late'));
    for (const [args] of prismaMock.subscription.updateMany.mock.calls) {
      expect(args!.where).toEqual({ id: 'sub_1', status: { in: ['PENDING', 'FAILED'] } });
    }
    expect(mockNotify).not.toHaveBeenCalled();
  });

  it('cancels a still pending or abandoned attempt when its payment is reversed first', async () => {
    await call(event('payment.reversed', payment({ status: 'reversed' }), 'evt_5'));
    expect(prismaMock.subscription.updateMany).toHaveBeenCalledWith({
      where: { id: 'sub_1', status: { in: ['PENDING', 'FAILED'] } },
      data: { status: 'CANCELED', canceledAt: expect.any(Date) },
    });
  });

  it('ignores withdrawal events', async () => {
    const body = JSON.stringify({
      id: 'evt_5',
      type: 'withdrawal.completed',
      createdAt: 'x',
      data: { withdrawal: { id: 'wd_1' } },
    });
    expect((await call(body)).status).toBe(204);
    expect(prismaMock.subscription.findUnique).not.toHaveBeenCalled();
  });

  it('returns 503 without acknowledging when storage fails, so Moneriz delivers again', async () => {
    prismaMock.$transaction.mockRejectedValue(new Error('db down'));
    expect((await call(event())).status).toBe(503);
    expect(mockNotify).not.toHaveBeenCalled();
  });
});
