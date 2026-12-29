// GET /api/daraji/announcements — bandeau de l'accueil, filtré selon le visiteur.
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));
import { requireAuth } from '@/lib/server/middleware';
import { GET } from './route';

const row = (id: string, audience: string) => ({
  id,
  title: `t${id}`,
  message: 'm',
  linkUrl: null,
  audience,
});
const call = () => GET(new NextRequest('http://test/api/daraji/announcements'));

beforeEach(() => {
  vi.mocked(requireAuth).mockResolvedValue(NextResponse.json({}, { status: 401 }));
  prismaMock.subscription.findFirst.mockResolvedValue(null);
});

describe('GET /api/daraji/announcements', () => {
  it('ne demande que les annonces actives et dans leur période', async () => {
    prismaMock.announcement.findMany.mockResolvedValue([] as never);
    await call();
    const where = prismaMock.announcement.findMany.mock.calls[0]![0]!.where!;
    expect(where).toMatchObject({ isActive: true, startsAt: { lte: expect.any(Date) } });
    expect(where.OR).toEqual([{ endsAt: null }, { endsAt: { gt: expect.any(Date) } }]);
  });

  it('un invité ne voit que les annonces pour tous', async () => {
    prismaMock.announcement.findMany.mockResolvedValue([
      row('1', 'ALL'),
      row('2', 'PASS'),
      row('3', 'NOPASS'),
    ] as never);
    const body = await (await call()).json();
    expect(body.items.map((i: { id: string }) => i.id)).toEqual(['1']);
  });

  it('un élève sans Pass voit « tous » et « sans Pass »', async () => {
    vi.mocked(requireAuth).mockResolvedValue({ user: { sub: 'u1', email: 'e@x.sn' } } as never);
    prismaMock.announcement.findMany.mockResolvedValue([
      row('1', 'ALL'),
      row('2', 'PASS'),
      row('3', 'NOPASS'),
    ] as never);
    const body = await (await call()).json();
    expect(body.items.map((i: { id: string }) => i.id)).toEqual(['1', '3']);
  });

  it('un élève avec Pass voit « tous » et « avec Pass »', async () => {
    vi.mocked(requireAuth).mockResolvedValue({ user: { sub: 'u1', email: 'e@x.sn' } } as never);
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's' } as never);
    prismaMock.announcement.findMany.mockResolvedValue([
      row('1', 'ALL'),
      row('2', 'PASS'),
      row('3', 'NOPASS'),
    ] as never);
    const body = await (await call()).json();
    expect(body.items.map((i: { id: string }) => i.id)).toEqual(['1', '2']);
  });

  it('plafonne à 3 annonces, sans audience ni date dans la réponse, jamais en cache', async () => {
    prismaMock.announcement.findMany.mockResolvedValue(
      ['1', '2', '3', '4', '5'].map((i) => row(i, 'ALL')) as never,
    );
    const res = await call();
    const body = await res.json();
    expect(body.items).toHaveLength(3);
    expect(Object.keys(body.items[0]).sort()).toEqual(['id', 'linkUrl', 'message', 'title']);
    expect(res.headers.get('cache-control')).toContain('no-store');
  });
});
