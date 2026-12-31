import { describe, expect, it } from 'vitest';
import { PLANS, PLAN_IDS, planDays } from './subscription-plans';
import * as plans from './subscription-plans';

describe('Pass Daraji plans', () => {
  it('offers the three Daraji formulas', () => {
    expect(PLAN_IDS).toEqual(['MONTHLY', 'QUARTERLY', 'ANNUAL']);
  });

  it('prices them in FCFA with their duration', () => {
    expect(PLANS.MONTHLY).toMatchObject({ amountFcfa: 2000, days: 30 });
    expect(PLANS.QUARTERLY).toMatchObject({ amountFcfa: 5000, days: 90 });
    expect(PLANS.ANNUAL).toMatchObject({ label: 'Année scolaire', amountFcfa: 14000, days: 365 });
  });

  it('no longer exports PERIOD_DAYS', () => {
    expect('PERIOD_DAYS' in plans).toBe(false);
  });

  it('planDays falls back to 30 for an unknown plan', () => {
    expect(planDays('QUARTERLY')).toBe(90);
    expect(planDays('PRO')).toBe(30);
  });
});
