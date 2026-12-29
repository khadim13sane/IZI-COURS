// PATCH /api/admin/pricing/[id] — modification d'un tarif du Pass (SUPERADMIN).
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));
vi.mock('@/lib/server/admin/audit', () => ({ logAdminAction: vi.fn(async () => undefined) }));

import { requireAdmin } from '@/lib/server/middleware';
import { logAdminAction } from '@/lib/server/admin/audit';
import { PATCH } from './route';

const BEFORE = {
  id: 'p1',
  code: 'MONTHLY',
  name: 'Pass mensuel',
  priceFcfa: 2000,
  durationDays: 30,
  badge: null,
  benefits: [],
  active: true,
  version: 4,
};

function patch(body: unknown, csrf = true) {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (csrf) {
    headers['x-csrf-token'] = 'tok';
    headers.cookie = 'app-csrf=tok';
  }
  return PATCH(
    new NextRequest('http://localhost:3000/api/admin/pricing/p1', {
      method: 'PATCH',
      headers,
      body: JSON.stringify(body),
    }),
    { params: Promise.resolve({ id: 'p1' }) },
  );
}

beforeEach(() => {
  vi.mocked(requireAdmin).mockReset();
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'root@example.sn' },
    admin: { id: 'a1', email: 'root@example.sn', role: 'SUPERADMIN' },
  });
  vi.mocked(logAdminAction).mockClear();
  prismaMock.$transaction.mockImplementation(async (fn: unknown) =>
    (fn as (tx: unknown) => unknown)(prismaMock),
  );
  prismaMock.pricingPlan.findUnique.mockResolvedValue(BEFORE as never);
  prismaMock.pricingPlan.updateMany.mockResolvedValue({ count: 1 });
  prismaMock.pricingPlan.findUniqueOrThrow.mockResolvedValue({
    ...BEFORE,
    priceFcfa: 2500,
    version: 5,
  } as never);
});

describe('PATCH /api/admin/pricing/[id]', () => {
  it('refuse sans en-tête CSRF', async () => {
    expect((await patch({ version: 4, priceFcfa: 2500 }, false)).status).toBe(403);
    expect(requireAdmin).not.toHaveBeenCalled();
  });

  it('exige le rôle SUPERADMIN', async () => {
    vi.mocked(requireAdmin).mockResolvedValue(
      NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    );
    const res = await patch({ version: 4, priceFcfa: 2500 });
    expect(res.status).toBe(403);
    expect(requireAdmin).toHaveBeenCalledWith('SUPERADMIN');
    expect(prismaMock.pricingPlan.updateMany).not.toHaveBeenCalled();
  });

  it.each([
    ['prix trop bas', { version: 4, priceFcfa: 50 }],
    ['prix non entier', { version: 4, priceFcfa: 2500.5 }],
    ['prix trop haut', { version: 4, priceFcfa: 2_000_000 }],
    ['durée nulle', { version: 4, durationDays: 0 }],
    ['durée au-delà de deux ans', { version: 4, durationDays: 731 }],
    ['version absente', { priceFcfa: 2500 }],
    ['rien à modifier', { version: 4 }],
    ['badge trop long', { version: 4, badge: 'x'.repeat(31) }],
  ])('rejette %s avec 400', async (_label, body) => {
    const res = await patch(body);
    expect(res.status).toBe(400);
    expect(prismaMock.pricingPlan.updateMany).not.toHaveBeenCalled();
  });

  it('répond 404 pour une formule inconnue', async () => {
    prismaMock.pricingPlan.findUnique.mockResolvedValue(null);
    expect((await patch({ version: 4, priceFcfa: 2500 })).status).toBe(404);
  });

  it('répond 409 si un autre admin a modifié la formule entre-temps', async () => {
    prismaMock.pricingPlan.updateMany.mockResolvedValue({ count: 0 });
    const res = await patch({ version: 3, priceFcfa: 2500 });
    expect(res.status).toBe(409);
    expect((await res.json()).error).toBe('PLAN_CHANGED');
    expect(logAdminAction).not.toHaveBeenCalled();
  });

  it('applique le changement sur la version lue, garde l’historique et journalise', async () => {
    const res = await patch({ version: 4, priceFcfa: 2500 });
    expect(res.status).toBe(200);
    const call = prismaMock.pricingPlan.updateMany.mock.calls[0]![0]!;
    expect(call.where).toEqual({ id: 'p1', version: 4 });
    expect(call.data).toMatchObject({ priceFcfa: 2500, version: { increment: 1 } });
    expect(prismaMock.pricingHistory.create.mock.calls[0]![0].data).toEqual({
      planId: 'p1',
      oldPriceFcfa: 2000,
      newPriceFcfa: 2500,
      oldDurationDays: 30,
      newDurationDays: 30,
      changedById: 'a1',
    });
    const audit = vi.mocked(logAdminAction).mock.calls[0]![1];
    expect(audit).toMatchObject({
      actorId: 'a1',
      action: 'pricing.update',
      targetType: 'PricingPlan',
      targetId: 'p1',
    });
    expect(audit.metadata).toMatchObject({
      code: 'MONTHLY',
      before: { priceFcfa: 2000 },
      after: { priceFcfa: 2500 },
    });
    expect((await res.json()).plan).toMatchObject({ priceFcfa: 2500, version: 5 });
  });

  it('ne crée pas d’historique de prix quand seul le badge change', async () => {
    prismaMock.pricingPlan.findUniqueOrThrow.mockResolvedValue({
      ...BEFORE,
      badge: 'Promo',
      version: 5,
    } as never);
    expect((await patch({ version: 4, badge: 'Promo' })).status).toBe(200);
    expect(prismaMock.pricingHistory.create).not.toHaveBeenCalled();
    expect(logAdminAction).toHaveBeenCalledTimes(1);
  });
});
