// GET /api/admin/payments/export — CSV réservé au SUPERADMIN, journalisé.
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));
vi.mock('@/lib/server/admin/audit', () => ({ logAdminAction: vi.fn(async () => undefined) }));

import { requireAdmin } from '@/lib/server/middleware';
import { logAdminAction } from '@/lib/server/admin/audit';
import { GET } from './route';

const get = (qs = '') => GET(new NextRequest(`http://test/api/admin/payments/export${qs}`));

beforeEach(() => {
  vi.mocked(logAdminAction).mockClear();
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 's1', email: 's@test.local' },
    admin: { id: 's1', email: 's@test.local', role: 'SUPERADMIN' },
  });
  prismaMock.subscription.findMany.mockResolvedValue([
    {
      id: 'x1',
      plan: 'MONTHLY',
      status: 'ACTIVE',
      provider: 'moneriz',
      amountFcfa: 2000,
      externalRef: 'pay_secret_ref',
      createdAt: new Date('2026-12-01T10:00:00Z'),
      user: { email: 'awa@test.local' },
    },
  ] as never);
});

describe('GET /api/admin/payments/export', () => {
  it('exige le rôle SUPERADMIN (l’appel passe par requireAdmin("SUPERADMIN"))', async () => {
    vi.mocked(requireAdmin).mockResolvedValueOnce(
      NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 }),
    );
    const res = await get();
    expect(res.status).toBe(403);
    expect(vi.mocked(requireAdmin)).toHaveBeenCalledWith('SUPERADMIN');
    expect(prismaMock.subscription.findMany).not.toHaveBeenCalled();
    expect(logAdminAction).not.toHaveBeenCalled();
  });

  it('renvoie un CSV en pièce jointe, sans référence du prestataire', async () => {
    const res = await get();
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toContain('text/csv');
    expect(res.headers.get('content-disposition')).toContain('attachment');
    const text = await res.text();
    expect(text).toContain('2026-12-01,awa@test.local,MONTHLY,2000,moneriz,Payé');
    expect(text).not.toContain('pay_secret_ref');
  });

  it('journalise chaque export avec les filtres et le nombre de lignes', async () => {
    await get('?status=PAID&days=30');
    expect(logAdminAction).toHaveBeenCalledTimes(1);
    expect(vi.mocked(logAdminAction).mock.calls[0]![1]).toMatchObject({
      actorId: 's1',
      action: 'payments.export',
      targetType: 'Subscription',
      metadata: { rows: 1, filters: { status: 'PAID', days: '30' } },
    });
  });

  it('n’exporte rien si le journal ne peut pas être écrit', async () => {
    vi.mocked(logAdminAction).mockRejectedValueOnce(new Error('db'));
    const res = await get();
    expect(res.status).toBe(500);
  });
});
