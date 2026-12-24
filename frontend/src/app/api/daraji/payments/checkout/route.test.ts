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

beforeEach(() => {
  vi.stubEnv('MONEROO_SECRET_KEY', 'sk_test_abc');
  vi.stubEnv('MONERIZ_SECRET_KEY', '');
  vi.stubEnv('APP_URL', 'http://localhost:3000');
  vi.stubEnv('CLIENT_APP_URL', 'http://localhost:8090');
  vi.stubEnv('ALLOWED_ORIGINS', 'http://localhost:8090');
  mockAuth.mockReset();
  mockAuth.mockResolvedValue({ user: { sub: 'u1', email: 'eleve@example.sn' } });
  mockInit.mockReset();
  mockInit.mockResolvedValue({ paymentId: 'py_1', checkoutUrl: 'https://checkout.moneroo.io/py_1' });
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

  it('returns 409 SUBSCRIPTION_EXISTS when an unexpired Pass is active', async () => {
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 'old' } as never);
    const res = await post({ plan: 'MONTHLY' });
    expect(res.status).toBe(409);
    expect((await res.json()).error).toBe('SUBSCRIPTION_EXISTS');
    const where = prismaMock.subscription.findFirst.mock.calls[0]![0]!.where!;
    expect(where).toMatchObject({ userId: 'u1', status: 'ACTIVE', currentPeriodEnd: { gt: expect.any(Date) } });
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
    });
    const init = mockInit.mock.calls[0]![0];
    expect(init).toMatchObject({
      amountFcfa: 2000,
      customer: { email: 'eleve@example.sn', firstName: 'Awa', lastName: 'Ndiaye' },
      metadata: { subscription_id: 'sub_1', plan: 'MONTHLY', user_id: 'u1' },
    });
    expect(init.returnUrl).toBe('http://localhost:8090/?paiement=moneroo');
    expect(prismaMock.subscription.update).toHaveBeenCalledWith({
      where: { id: 'sub_1' },
      data: { externalRef: 'py_1' },
    });
  });

  it('keeps an allowed returnUrl but drops its #fragment', async () => {
    await post({ plan: 'ANNUAL', returnUrl: 'http://localhost:8090/#/compte' });
    expect(mockInit.mock.calls[0]![0]).toMatchObject({ amountFcfa: 15000 });
    expect(mockInit.mock.calls[0]![0].returnUrl).toBe('http://localhost:8090/?paiement=moneroo');
  });

  it('ignores a returnUrl on a foreign origin', async () => {
    await post({ plan: 'QUARTERLY', returnUrl: 'https://evil.example/' });
    expect(mockInit.mock.calls[0]![0].returnUrl).toBe('http://localhost:8090/?paiement=moneroo');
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
});
