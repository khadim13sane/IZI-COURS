// Tarifs du Pass lus en base : ce que le serveur facture et la durée qu'il accorde.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { getCheckoutPlan, listPublicPlans } from './pricing';

const SEASON = [
  { key: 'pass.seasonStart', value: '2026-10-01' },
  { key: 'pass.accessEnd', value: '2027-10-31' },
];

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-15T10:00:00Z') });
  prismaMock.appSetting.findMany.mockResolvedValue(SEASON as never);
});
afterEach(() => vi.useRealTimers());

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
    expect(await getCheckoutPlan('ANNUAL')).toMatchObject({ amountFcfa: 14000, days: 365 });
  });
});

describe('listPublicPlans', () => {
  it('ne liste que les formules actives, de la plus courte à la plus longue', async () => {
    prismaMock.pricingPlan.findMany.mockResolvedValue([
      row(),
      row({ code: 'QUARTERLY', active: false, durationDays: 90 }),
      row({
        code: 'ANNUAL',
        name: 'Année scolaire',
        priceFcfa: 14000,
        durationDays: 365,
        badge: 'Top',
      }),
    ]);
    const plans = await listPublicPlans();
    expect(prismaMock.pricingPlan.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ orderBy: { durationDays: 'asc' } }),
    );
    expect(plans.map((p) => p.id)).toEqual(['MONTHLY', 'ANNUAL']);
    expect(plans[1]).toMatchObject({ amountFcfa: 14000, days: 365, badge: 'Top' });
    expect(plans[1]!.accessEndsAt).toEqual(new Date('2027-10-31T23:59:59.999Z'));
  });

  it('ne ressort pas les tarifs d’origine quand toutes les formules sont désactivées', async () => {
    prismaMock.pricingPlan.findMany.mockResolvedValue([row({ active: false })]);
    expect(await listPublicPlans()).toEqual([]);
  });

  it('renvoie les tarifs d’origine si la base n’en a aucun', async () => {
    prismaMock.pricingPlan.findMany.mockResolvedValue([]);
    expect((await listPublicPlans()).map((p) => p.amountFcfa)).toEqual([2000, 5000, 14000]);
  });
});

describe('offre Année scolaire', () => {
  const annualRow = row({
    code: 'ANNUAL',
    name: 'Année scolaire',
    priceFcfa: 14000,
    durationDays: 365,
  });

  it('est masquée après fin février, même si la formule est active', async () => {
    vi.setSystemTime(new Date('2027-03-01T00:00:00Z'));
    prismaMock.pricingPlan.findMany.mockResolvedValue([row(), annualRow]);
    expect((await listPublicPlans()).map((p) => p.id)).toEqual(['MONTHLY']);
    prismaMock.pricingPlan.findUnique.mockResolvedValue(annualRow);
    expect(await getCheckoutPlan('ANNUAL')).toBeNull();
  });

  it('est visible le dernier jour de février et le jour de la rentrée', async () => {
    prismaMock.pricingPlan.findMany.mockResolvedValue([annualRow]);
    vi.setSystemTime(new Date('2027-02-28T23:59:00Z'));
    expect(await listPublicPlans()).toHaveLength(1);
    vi.setSystemTime(new Date('2026-10-01T00:00:00Z'));
    expect(await listPublicPlans()).toHaveLength(1);
    vi.setSystemTime(new Date('2026-09-30T23:59:00Z'));
    expect(await listPublicPlans()).toHaveLength(0);
  });

  it('est masquée tant que les dates ne sont pas saisies', async () => {
    prismaMock.appSetting.findMany.mockResolvedValue([]);
    prismaMock.pricingPlan.findMany.mockResolvedValue([annualRow]);
    expect(await listPublicPlans()).toEqual([]);
  });
});
