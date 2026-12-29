// POST /api/admin/subscriptions/[id]/reconcile — « Rapprocher avec Moneriz » :
// izikit lit la session chez Moneriz ; le Pass ne s'active que si elle est payée
// et correspond exactement à la tentative. Aucune activation sans preuve de paiement.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));
vi.mock('@/lib/server/admin/audit', () => ({ logAdminAction: vi.fn(async () => undefined) }));
vi.mock('@/lib/server/daraji/moneriz-reconcile', () => ({ reconcileMonerizAttempt: vi.fn() }));

import { requireAdmin } from '@/lib/server/middleware';
import { logAdminAction } from '@/lib/server/admin/audit';
import { reconcileMonerizAttempt } from '@/lib/server/daraji/moneriz-reconcile';
import { POST } from './route';

const mockReconcile = vi.mocked(reconcileMonerizAttempt);
const SUB = {
  id: 's1',
  userId: 'u1',
  plan: 'MONTHLY',
  status: 'PENDING',
  provider: 'moneriz',
  amountFcfa: 2000,
  checkoutMode: 'test',
  checkoutSessionId: 'cs_1',
};

function post(csrf = true) {
  return POST(
    new NextRequest('http://localhost:3000/api/admin/subscriptions/s1/reconcile', {
      method: 'POST',
      headers: csrf ? { 'x-csrf-token': 'tok', cookie: 'app-csrf=tok' } : {},
    }),
    { params: Promise.resolve({ id: 's1' }) },
  );
}

beforeEach(() => {
  process.env.MONERIZ_SECRET_KEY = 'izp_test_sk_abc';
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'admin@example.sn' },
    admin: { id: 'a1', email: 'admin@example.sn', role: 'ADMIN' },
  });
  prismaMock.subscription.findUnique.mockResolvedValue(SUB as never);
  mockReconcile.mockResolvedValue('activated');
});
afterEach(() => {
  delete process.env.MONERIZ_SECRET_KEY;
  vi.clearAllMocks();
});

describe('POST /api/admin/subscriptions/[id]/reconcile', () => {
  it('asks Moneriz and reports the outcome, for a plain ADMIN', async () => {
    const res = await post();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ outcome: 'activated' });
    expect(mockReconcile).toHaveBeenCalledWith(
      expect.objectContaining({ id: 's1', checkoutSessionId: 'cs_1' }),
      'izp_test_sk_abc',
      'test',
    );
  });

  it('rejects a request without CSRF token', async () => {
    expect((await post(false)).status).toBe(403);
    expect(mockReconcile).not.toHaveBeenCalled();
  });

  it('returns the auth failure for a non-admin', async () => {
    const { NextResponse } = await import('next/server');
    vi.mocked(requireAdmin).mockResolvedValue(
      NextResponse.json({ error: 'ADMIN_REQUIRED' }, { status: 403 }),
    );
    expect((await post()).status).toBe(403);
    expect(mockReconcile).not.toHaveBeenCalled();
  });

  it('answers 503 when Moneriz is not configured', async () => {
    delete process.env.MONERIZ_SECRET_KEY;
    expect((await post()).status).toBe(503);
    expect(mockReconcile).not.toHaveBeenCalled();
  });

  it('answers 404 for an unknown subscription', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue(null);
    expect((await post()).status).toBe(404);
  });

  it('refuses a subscription that is not a Moneriz payment', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({ ...SUB, provider: 'moneroo' } as never);
    const res = await post();
    expect(res.status).toBe(409);
    expect(((await res.json()) as { error: string }).error).toBe('NOT_MONERIZ');
    expect(mockReconcile).not.toHaveBeenCalled();
  });

  it('refuses a canceled or expired Pass: a reversed payment never comes back', async () => {
    for (const status of ['CANCELED', 'EXPIRED']) {
      prismaMock.subscription.findUnique.mockResolvedValue({ ...SUB, status } as never);
      const res = await post();
      expect(res.status).toBe(409);
      expect(((await res.json()) as { error: string }).error).toBe('NOT_RECONCILABLE');
    }
    expect(mockReconcile).not.toHaveBeenCalled();
  });

  it('says there is nothing to ask when no Moneriz session was ever created', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({
      ...SUB,
      checkoutSessionId: null,
    } as never);
    const res = await post();
    expect(res.status).toBe(409);
    expect(((await res.json()) as { error: string }).error).toBe('NO_SESSION');
    expect(mockReconcile).not.toHaveBeenCalled();
  });

  it('does nothing more for a Pass that is already active', async () => {
    prismaMock.subscription.findUnique.mockResolvedValue({ ...SUB, status: 'ACTIVE' } as never);
    const res = await post();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ outcome: 'activated', alreadyActive: true });
    expect(mockReconcile).not.toHaveBeenCalled();
  });

  it('relays an unpaid outcome without activating anything', async () => {
    mockReconcile.mockResolvedValue('open');
    const res = await post();
    expect(await res.json()).toEqual({ outcome: 'open' });
  });

  it('writes the attempt in the audit log with its outcome', async () => {
    await post();
    expect(vi.mocked(logAdminAction)).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        actorId: 'a1',
        action: 'subscription.reconcile',
        targetId: 's1',
        metadata: expect.objectContaining({ outcome: 'activated' }),
      }),
    );
  });
});
