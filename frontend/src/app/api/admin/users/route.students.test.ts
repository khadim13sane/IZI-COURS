// GET /api/admin/users — colonnes et filtres de l'onglet Élèves (classe, série, Pass, inscription).
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));

import { requireAdmin } from '@/lib/server/middleware';
import { encodeCursor } from '@/lib/server/notifications/cursor';
import { GET } from './route';

const get = (qs = '') => GET(new NextRequest(`http://test/api/admin/users${qs}`));
const whereOf = () => prismaMock.user.findMany.mock.calls[0]![0]!.where as Record<string, unknown>;

const row = (over: Record<string, unknown> = {}) => ({
  id: 'u1',
  email: 'u1@test.local',
  name: null,
  firstName: 'Awa',
  lastName: 'Diop',
  avatarUrl: null,
  role: 'USER',
  status: 'ACTIVE',
  emailVerifiedAt: null,
  createdAt: new Date('2026-05-01T00:00:00Z'),
  studentProfile: { classId: '3eme', seriesLabel: '3ème' },
  subscriptions: [],
  ...over,
});

beforeEach(() => {
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'a@test.local' },
    admin: { id: 'a1', email: 'a@test.local', role: 'ADMIN' },
  });
  prismaMock.user.findMany.mockResolvedValue([row()] as never);
});

describe('GET /api/admin/users — Élèves', () => {
  it('renvoie classe, série et état du Pass, sans laisser fuiter les abonnements bruts', async () => {
    const until = new Date(Date.now() + 5 * 86_400_000);
    prismaMock.user.findMany.mockResolvedValue([
      row({ subscriptions: [{ status: 'ACTIVE', currentPeriodEnd: until }] }),
      row({ id: 'u2', studentProfile: null }),
    ] as never);
    const body = (await (await get()).json()) as { items: Record<string, unknown>[] };
    expect(body.items[0]).toMatchObject({
      classId: '3eme',
      seriesLabel: '3ème',
      passState: 'active',
      passUntil: until.toISOString(),
    });
    expect(body.items[0]).not.toHaveProperty('subscriptions');
    expect(body.items[0]).not.toHaveProperty('studentProfile');
    expect(body.items[1]).toMatchObject({
      classId: null,
      seriesLabel: null,
      passState: 'free',
      passUntil: null,
    });
  });

  it('ne lit que la dernière période payée de chaque élève', async () => {
    await get();
    const select = prismaMock.user.findMany.mock.calls[0]![0]!.select as Record<string, unknown>;
    expect(select.studentProfile).toEqual({ select: { classId: true, seriesLabel: true } });
    expect(select.subscriptions).toMatchObject({
      where: { status: { in: ['ACTIVE', 'EXPIRED'] } },
      orderBy: { currentPeriodEnd: 'desc' },
      take: 5,
    });
  });

  it('applique les filtres classe, série, Pass et inscription', async () => {
    await get('?classId=3eme&series=S1&pass=free&since=7');
    const where = whereOf();
    expect(where.studentProfile).toEqual({ is: { classId: '3eme', seriesLabel: 'S1' } });
    expect(where.subscriptions).toEqual({ none: { status: { in: ['ACTIVE', 'EXPIRED'] } } });
    expect(where.createdAt).toBeDefined();
  });

  it('garde la recherche texte quand on passe à la page suivante', async () => {
    const cursor = encodeCursor({ createdAt: new Date('2026-05-02T00:00:00Z'), id: 'u2' });
    await get(`?q=awa&cursor=${encodeURIComponent(cursor)}`);
    const where = whereOf() as { OR: { email?: unknown }[]; AND: { OR: unknown[] }[] };
    expect(where.OR[0]).toHaveProperty('email');
    expect(where.AND.some((c) => Array.isArray(c.OR) && c.OR.length === 2)).toBe(true);
  });

  it('combine le filtre Expiré avec le curseur sans perdre aucune condition', async () => {
    const cursor = encodeCursor({ createdAt: new Date('2026-05-02T00:00:00Z'), id: 'u2' });
    await get(`?pass=expired&q=a&cursor=${encodeURIComponent(cursor)}`);
    const where = whereOf() as { AND: unknown[] };
    expect(where.AND).toHaveLength(3);
  });
});
