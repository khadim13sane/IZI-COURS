// GET /api/daraji/pricing — prix publics du Pass.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { GET } from './route';

describe('GET /api/daraji/pricing', () => {
  it('renvoie les formules actives sans champ interne', async () => {
    prismaMock.pricingPlan.findMany.mockResolvedValue([
      {
        id: 'p1',
        code: 'MONTHLY',
        name: 'Pass mensuel',
        priceFcfa: 2000,
        durationDays: 30,
        badge: null,
        benefits: [],
        active: true,
        version: 9,
      },
      {
        id: 'p2',
        code: 'ANNUAL',
        name: 'Pass annuel',
        priceFcfa: 15000,
        durationDays: 365,
        badge: '−37 %',
        benefits: [],
        active: false,
        version: 1,
      },
    ] as never);
    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toBe('no-store');
    expect(await res.json()).toEqual({
      currency: 'XOF',
      plans: [
        {
          id: 'MONTHLY',
          label: 'Pass mensuel',
          priceFcfa: 2000,
          days: 30,
          badge: null,
          benefits: [],
        },
      ],
    });
  });

  describe('Année scolaire', () => {
    afterEach(() => vi.useRealTimers());
    const annual = {
      id: 'p3',
      code: 'ANNUAL',
      name: 'Année scolaire',
      priceFcfa: 14000,
      durationDays: 365,
      badge: null,
      benefits: [],
      active: true,
      version: 1,
    };
    const season = [
      { key: 'pass.seasonStart', value: '2026-10-01' },
      { key: 'pass.accessEnd', value: '2027-10-31' },
    ];

    it('liste l’offre avec sa date de fin pendant la vente', async () => {
      vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-31T10:00:00Z') });
      prismaMock.pricingPlan.findMany.mockResolvedValue([annual] as never);
      prismaMock.appSetting.findMany.mockResolvedValue(season as never);
      const body = await (await GET()).json();
      expect(body.plans).toEqual([
        expect.objectContaining({ id: 'ANNUAL', priceFcfa: 14000, accessEndsAt: '2027-10-31' }),
      ]);
    });

    it('la retire de la liste après fin février', async () => {
      vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-03-05T10:00:00Z') });
      prismaMock.pricingPlan.findMany.mockResolvedValue([annual] as never);
      prismaMock.appSetting.findMany.mockResolvedValue(season as never);
      expect((await (await GET()).json()).plans).toEqual([]);
    });
  });
});
