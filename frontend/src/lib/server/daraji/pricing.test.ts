// Tarifs du Pass lus en base : ce que le serveur facture et la durée qu'il accorde.
import { describe, expect, it } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { getCheckoutPlan, listPublicPlans } from './pricing';

const row = (over: Record<string, unknown> = {}) =>
  ({
    id: 'plan_monthly',
    code: 'MONTHLY',
    name: 'Pass mensuel',
    priceFcfa: 2500,
    durationDays: 31,
    badge: null,
    benefits: [],
    active: true,
    version: 3,
    ...over,
  }) as never;

describe('getCheckoutPlan', () => {
  it('prend le prix et la durée de la base, pas des constantes', async () => {
    prismaMock.pricingPlan.findUnique.mockResolvedValue(row());
    const plan = await getCheckoutPlan('MONTHLY');
    expect(plan).toMatchObject({
      id: 'MONTHLY',
      label: 'Pass mensuel',
      amountFcfa: 2500,
      days: 31,
      periodLabel: '/mois',
    });
    expect(prismaMock.pricingPlan.findUnique).toHaveBeenCalledWith({ where: { code: 'MONTHLY' } });
  });

  it('refuse une formule désactivée', async () => {
    prismaMock.pricingPlan.findUnique.mockResolvedValue(row({ active: false }));
    expect(await getCheckoutPlan('MONTHLY')).toBeNull();
  });

  it('retombe sur les tarifs d’origine si la ligne n’existe pas', async () => {
    prismaMock.pricingPlan.findUnique.mockResolvedValue(null);
    expect(await getCheckoutPlan('ANNUAL')).toMatchObject({ amountFcfa: 15000, days: 365 });
  });
});

describe('listPublicPlans', () => {
  it('ne liste que les formules actives, de la plus courte à la plus longue', async () => {
    prismaMock.pricingPlan.findMany.mockResolvedValue([
      row(),
      row({ code: 'QUARTERLY', active: false, durationDays: 90 }),
      row({
        code: 'ANNUAL',
        name: 'Pass annuel',
        priceFcfa: 15000,
        durationDays: 365,
        badge: 'Top',
      }),
    ]);
    const plans = await listPublicPlans();
    expect(prismaMock.pricingPlan.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ orderBy: { durationDays: 'asc' } }),
    );
    expect(plans.map((p) => p.id)).toEqual(['MONTHLY', 'ANNUAL']);
    expect(plans[1]).toMatchObject({ amountFcfa: 15000, days: 365, badge: 'Top' });
  });

  it('ne ressort pas les tarifs d’origine quand toutes les formules sont désactivées', async () => {
    prismaMock.pricingPlan.findMany.mockResolvedValue([row({ active: false })]);
    expect(await listPublicPlans()).toEqual([]);
  });

  it('renvoie les tarifs d’origine si la base n’en a aucun', async () => {
    prismaMock.pricingPlan.findMany.mockResolvedValue([]);
    expect((await listPublicPlans()).map((p) => p.amountFcfa)).toEqual([2000, 5000, 15000]);
  });
});
