// GET /api/admin/payments — liste, filtres et revenus (brut, commission 5 %, net).
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));

import { requireAdmin } from '@/lib/server/middleware';
import { GET } from './route';

const get = (qs = '') => GET(new NextRequest(`http://test/api/admin/payments${qs}`));

const sub = (over: Record<string, unknown> = {}) => ({
  id: 's1',
  userId: 'u1',
  user: { id: 'u1', email: 'a@test.local', name: 'Awa', firstName: null, lastName: null },
  plan: 'MONTHLY',
  status: 'ACTIVE',
  provider: 'moneriz',
  amountFcfa: 2000,
  externalRef: 'pay_secret_ref',
  checkoutSessionId: 'cs_secret',
  createdAt: new Date('2026-12-01T00:00:00Z'),
  ...over,
});

beforeEach(() => {
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'a@test.local' },
    admin: { id: 'a1', email: 'a@test.local', role: 'ADMIN' },
  });
  prismaMock.subscription.findMany.mockResolvedValue([sub()] as never);
  prismaMock.subscription.aggregate.mockResolvedValue({ _sum: { amountFcfa: 22_000 } } as never);
  prismaMock.subscription.count.mockResolvedValue(3 as never);
});

describe('GET /api/admin/payments', () => {
  it('refuse sans rôle admin', async () => {
    vi.mocked(requireAdmin).mockResolvedValueOnce(
      NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 }),
    );
    expect((await get()).status).toBe(403);
    expect(prismaMock.subscription.findMany).not.toHaveBeenCalled();
  });

  it('liste avec libellé, sans exposer les références du prestataire', async () => {
    const res = await get();
    const body = (await res.json()) as { items: Record<string, unknown>[] };
    expect(body.items[0]).toMatchObject({
      id: 's1',
      label: 'Payé',
      amountFcfa: 2000,
      provider: 'moneriz',
      canReconcile: false,
    });
    expect(JSON.stringify(body)).not.toContain('pay_secret_ref');
    expect(JSON.stringify(body)).not.toContain('cs_secret');
  });

  it('calcule brut, commission 5 % et net sur les seuls paiements confirmés', async () => {
    const body = (await (await get('?days=30')).json()) as { kpis: Record<string, number> };
    expect(body.kpis).toMatchObject({ gross: 22_000, commission: 1_100, net: 20_900 });
    const aggWhere = prismaMock.subscription.aggregate.mock.calls[0]![0]!.where;
    expect(aggWhere).toMatchObject({
      status: { in: ['ACTIVE', 'EXPIRED'] },
      externalRef: { not: null },
    });
    expect(aggWhere).toHaveProperty('createdAt');
  });

  it('les KPI ignorent le filtre de statut mais gardent formule et période', async () => {
    await get('?status=FAILED&plan=ANNUAL');
    const pendingWhere = prismaMock.subscription.count.mock.calls[0]![0]!.where;
    expect(pendingWhere).toMatchObject({ plan: 'ANNUAL', status: 'PENDING' });
  });

  it('propose le rapprochement pour un paiement Moneriz en attente ou échoué', async () => {
    prismaMock.subscription.findMany.mockResolvedValue([
      sub({ status: 'PENDING', externalRef: null }),
    ] as never);
    const body = (await (await get()).json()) as { items: Record<string, unknown>[] };
    expect(body.items[0]).toMatchObject({ label: 'En attente', canReconcile: true });
  });

  it('applique les filtres à la requête', async () => {
    await get('?status=PAID&plan=MONTHLY');
    expect(prismaMock.subscription.findMany.mock.calls[0]![0]!.where).toMatchObject({
      plan: 'MONTHLY',
      status: { in: ['ACTIVE', 'EXPIRED'] },
    });
  });
});
