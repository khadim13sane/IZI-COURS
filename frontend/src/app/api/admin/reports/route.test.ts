// GET /api/admin/reports — signalements d'erreurs de contenu.
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));

import { requireAdmin } from '@/lib/server/middleware';
import { GET } from './route';

const get = (qs = '') => GET(new NextRequest(`http://test/api/admin/reports${qs}`));

beforeEach(() => {
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'a@test.local' },
    admin: { id: 'a1', email: 'a@test.local', role: 'ADMIN' },
  });
  prismaMock.contentReport.findMany.mockResolvedValue([
    {
      id: 'r1',
      kind: 'lesson',
      targetId: '3eme-maths-01',
      targetLabel: 'Calcul littéral',
      message: 'Erreur',
      status: 'NEW',
      priority: 'NORMAL',
      createdAt: new Date('2026-12-20T10:00:00Z'),
      user: { id: 'u1', email: 'awa@test.local', name: 'Awa' },
    },
  ] as never);
  prismaMock.contentReport.count.mockResolvedValue(4 as never);
});

describe('GET /api/admin/reports', () => {
  it('refuse sans rôle admin', async () => {
    vi.mocked(requireAdmin).mockResolvedValueOnce(
      NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 }),
    );
    expect((await get()).status).toBe(403);
    expect(prismaMock.contentReport.findMany).not.toHaveBeenCalled();
  });

  it('renvoie la liste et le nombre de signalements encore à traiter', async () => {
    const body = (await (await get()).json()) as {
      items: { id: string; user: { email: string } }[];
      openCount: number;
    };
    expect(body.items[0]).toMatchObject({ id: 'r1', user: { email: 'awa@test.local' } });
    expect(body.openCount).toBe(4);
    expect(prismaMock.contentReport.count.mock.calls[0]![0]!.where).toEqual({
      status: { in: ['NEW', 'IN_PROGRESS'] },
    });
  });

  it('filtre par statut, ignore une valeur inconnue', async () => {
    await get('?status=IN_PROGRESS');
    expect(prismaMock.contentReport.findMany.mock.calls[0]![0]!.where).toMatchObject({
      status: 'IN_PROGRESS',
    });
    prismaMock.contentReport.findMany.mockClear();
    await get('?status=BIDON');
    expect(prismaMock.contentReport.findMany.mock.calls[0]![0]!.where).not.toHaveProperty('status');
  });
});
