// GET /api/daraji/pricing — prix publics du Pass.
import { describe, expect, it } from 'vitest';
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
});
