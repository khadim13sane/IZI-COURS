// GET /api/admin/overview : chiffres, séries et répartitions de la Vue d'ensemble.
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));

import { requireAdmin } from '@/lib/server/middleware';
import { PAID_WHERE, revenueFrom } from '@/lib/server/admin/payments';
import { GET } from './route';

const get = (qs = '') => GET(new NextRequest(`http://test/api/admin/overview${qs}`));

const groupBy = prismaMock.studentProfile.groupBy as unknown as ReturnType<typeof vi.fn>;

function seedEmpty(): void {
  prismaMock.user.count.mockResolvedValue(0 as never);
  prismaMock.user.findMany.mockResolvedValue([] as never);
  prismaMock.subscription.findMany.mockResolvedValue([] as never);
  prismaMock.subscription.aggregate.mockResolvedValue({ _sum: { amountFcfa: null } } as never);
  prismaMock.aiUsageDaily.aggregate.mockResolvedValue({ _sum: { messageCount: null } } as never);
  prismaMock.contentReport.count.mockResolvedValue(0 as never);
  prismaMock.contentReport.findMany.mockResolvedValue([] as never);
  groupBy.mockResolvedValue([] as never);
}

beforeEach(() => {
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'a@test.local' },
    admin: { id: 'a1', email: 'a@test.local', role: 'ADMIN' },
  });
  seedEmpty();
});

describe('GET /api/admin/overview', () => {
  it('refuse sans rôle admin et ne lit rien', async () => {
    vi.mocked(requireAdmin).mockResolvedValueOnce(
      NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 }),
    );
    expect((await get()).status).toBe(403);
    expect(prismaMock.user.count).not.toHaveBeenCalled();
    expect(prismaMock.subscription.aggregate).not.toHaveBeenCalled();
  });

  it('base vide : tout à zéro, conversion nulle, séries sans trou', async () => {
    const res = await get();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.period).toBe('30d');
    expect(body.kpis).toMatchObject({
      students: 0,
      activePasses: 0,
      signups: 0,
      conversionPercent: null,
      questionsToday: 0,
      openReports: 0,
      revenue: { gross: 0, commission: 0, net: 0 },
    });
    expect(body.revenueSeries).toHaveLength(30);
    expect(body.signupSeries).toHaveLength(30);
    expect(body.revenueSeries.every((p: { value: number }) => p.value === 0)).toBe(true);
    expect(body.byClass).toEqual([]);
    expect(body.recentPayments).toEqual([]);
  });

  it('période : 7d donne 7 points, 12m en donne 12, valeur inconnue retombe sur 30d', async () => {
    expect((await (await get('?period=7d')).json()).revenueSeries).toHaveLength(7);
    expect((await (await get('?period=12m')).json()).signupSeries).toHaveLength(12);
    expect((await (await get('?period=zzz')).json()).period).toBe('30d');
  });

  it('revenus = brut, commission de 5 % et net, lus avec PAID_WHERE', async () => {
    prismaMock.subscription.aggregate.mockResolvedValue({ _sum: { amountFcfa: 22_000 } } as never);
    const body = await (await get()).json();
    expect(body.kpis.revenue).toEqual(revenueFrom(22_000));
    expect(prismaMock.subscription.aggregate).toHaveBeenCalledWith(
      expect.objectContaining({ where: expect.objectContaining(PAID_WHERE) }),
    );
  });

  it('séries : les paiements et inscriptions de la période tombent dans le bon seau', async () => {
    const today = new Date();
    prismaMock.subscription.findMany.mockImplementation((async (args: { take?: number }) =>
      args?.take === 5
        ? []
        : [
            { createdAt: today, amountFcfa: 2000 },
            { createdAt: today, amountFcfa: 5000 },
          ]) as never);
    prismaMock.user.findMany.mockImplementation((async (args: { take?: number }) =>
      args?.take === 5 ? [] : [{ createdAt: today }]) as never);
    const body = await (await get('?period=7d')).json();
    expect(body.revenueSeries[6].value).toBe(7000);
    expect(body.signupSeries[6].value).toBe(1);
  });

  it('conversion : payeurs distincts sur élèves', async () => {
    prismaMock.user.count.mockResolvedValue(20 as never);
    prismaMock.subscription.findMany.mockImplementation((async (args: {
      distinct?: string[];
      take?: number;
    }) => (args?.distinct ? [{ userId: 'u1' }, { userId: 'u2' }, { userId: 'u3' }] : [])) as never);
    const body = await (await get()).json();
    expect(body.kpis.conversionPercent).toBe(15);
  });

  it('listes récentes : nom affiché et jamais de référence du prestataire', async () => {
    prismaMock.subscription.findMany.mockImplementation((async (args: { take?: number }) =>
      args?.take === 5
        ? [
            {
              id: 's1',
              amountFcfa: 2000,
              provider: 'moneriz',
              createdAt: new Date('2026-12-28T10:00:00Z'),
              externalRef: 'pay_secret',
              checkoutSessionId: 'cs_secret',
              user: { name: null, firstName: 'Awa', lastName: 'Diop', email: 'a@test.local' },
            },
          ]
        : []) as never);
    prismaMock.user.findMany.mockImplementation((async (args: { take?: number }) =>
      args?.take === 5
        ? [
            {
              id: 'u9',
              name: null,
              firstName: null,
              lastName: null,
              email: 'new@test.local',
              passwordHash: 'x',
              createdAt: new Date('2026-12-28T09:00:00Z'),
              studentProfile: { classId: 'terminale' },
            },
          ]
        : []) as never);
    const res = await get();
    const text = JSON.stringify(await res.json());
    expect(text).toContain('Awa Diop');
    expect(text).toContain('new@test.local');
    expect(text).not.toContain('pay_secret');
    expect(text).not.toContain('cs_secret');
    expect(text).not.toContain('passwordHash');
  });

  it('répartitions : par classe et Terminale par série', async () => {
    groupBy.mockImplementation((async (args: { by: string[] }) =>
      args.by[0] === 'classId'
        ? [{ classId: 'terminale', _count: { _all: 4 } }]
        : [{ seriesLabel: 'S2', _count: { _all: 3 } }]) as never);
    const body = await (await get()).json();
    expect(body.byClass).toEqual([{ classId: 'terminale', count: 4 }]);
    expect(body.terminaleBySeries).toEqual([{ series: 'S2', count: 3 }]);
  });

  it('les cartes suivent la fenêtre glissante de l’onglet Paiements (maintenant moins N jours)', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-29T10:00:00Z'));
    try {
      await get('?period=7d');
    } finally {
      vi.useRealTimers();
    }
    const call = prismaMock.subscription.aggregate.mock.calls.at(-1)?.[0] as {
      where: { createdAt: { gte: Date } };
    };
    expect(call.where.createdAt.gte.toISOString()).toBe('2026-12-22T10:00:00.000Z');
  });

  it('conversion et Pass actifs ne comptent que les élèves (rôle USER), comme le dénominateur', async () => {
    await get();
    const distinctCalls = prismaMock.subscription.findMany.mock.calls
      .map((c) => c[0] as { distinct?: string[]; where: { user?: unknown } })
      .filter((a) => a.distinct);
    expect(distinctCalls).toHaveLength(2);
    for (const a of distinctCalls) expect(a.where.user).toEqual({ role: 'USER' });
  });
});
