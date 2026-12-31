// GET /api/admin/pricing — liste complète pour l'admin.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));

import { requireAdmin } from '@/lib/server/middleware';
import { GET } from './route';

const call = () => GET(new NextRequest('http://localhost:3000/api/admin/pricing'));

beforeEach(() => {
  vi.mocked(requireAdmin).mockReset();
  prismaMock.pricingPlan.findMany.mockResolvedValue([
    { id: 'p1', code: 'MONTHLY', active: false, version: 2 },
  ] as never);
  prismaMock.pricingHistory.findMany.mockResolvedValue([]);
  prismaMock.appSetting.findMany.mockResolvedValue([]);
});

describe('GET /api/admin/pricing', () => {
  it('refuse un élève ou un invité', async () => {
    vi.mocked(requireAdmin).mockResolvedValue(
      NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    );
    expect((await call()).status).toBe(403);
    expect(prismaMock.pricingPlan.findMany).not.toHaveBeenCalled();
  });

  it('un ADMIN voit aussi les formules désactivées et leur version', async () => {
    vi.mocked(requireAdmin).mockResolvedValue({
      user: { sub: 'a1', email: 'a@example.sn' },
      admin: { id: 'a1', email: 'a@example.sn', role: 'ADMIN' },
    });
    const res = await call();
    expect(requireAdmin).toHaveBeenCalledWith('ADMIN');
    const body = await res.json();
    expect(body.plans[0]).toMatchObject({ active: false, version: 2 });
    // Dates non renseignées : l'offre annuelle est fermée, un ADMIN ne peut pas les modifier.
    expect(body.season).toEqual({
      seasonStart: null,
      accessEnd: null,
      annualOpen: false,
      canEdit: false,
    });
  });
});
