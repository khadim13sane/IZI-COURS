// Saison du Pass « Année scolaire » : fenêtre de vente et fin d'accès.
import { describe, expect, it } from 'vitest';
import {
  accessEndLongEnough,
  annualOffer,
  endOfDay,
  parseDay,
  salesClose,
  UpdateSeason,
} from './pass-season';

describe('parseDay', () => {
  it('accepte une vraie date et refuse le reste', () => {
    expect(parseDay('2027-10-31')?.toISOString()).toBe('2027-10-31T00:00:00.000Z');
    expect(parseDay('2027-02-30')).toBeNull();
    expect(parseDay('31/10/2027')).toBeNull();
    expect(parseDay(null)).toBeNull();
  });
});

describe('salesClose', () => {
  it('ferme fin février de l’année suivante pour une rentrée d’automne', () => {
    expect(salesClose('2026-10-01')?.toISOString()).toBe('2027-02-28T23:59:59.999Z');
    expect(salesClose('2027-10-01')?.toISOString()).toBe('2028-02-29T23:59:59.999Z');
  });
  it('ferme le même février si la rentrée est en janvier ou février', () => {
    expect(salesClose('2027-01-10')?.toISOString()).toBe('2027-02-28T23:59:59.999Z');
  });
});

describe('endOfDay', () => {
  it('garde l’accès jusqu’au soir de la date indiquée', () => {
    expect(endOfDay('2027-10-31')?.toISOString()).toBe('2027-10-31T23:59:59.999Z');
  });
});

describe('annualOffer', () => {
  const season = { seasonStart: '2026-10-01', accessEnd: '2027-10-31' };
  it('est ouverte dans la fenêtre et donne la fin d’accès', () => {
    const o = annualOffer(season, new Date('2026-12-31T12:00:00Z'));
    expect(o.open).toBe(true);
    expect(o.accessEndsAt?.toISOString()).toBe('2027-10-31T23:59:59.999Z');
  });
  it('est fermée hors fenêtre ou si une date manque', () => {
    expect(annualOffer(season, new Date('2027-03-01T00:00:00Z')).open).toBe(false);
    expect(annualOffer(season, new Date('2026-09-30T12:00:00Z')).open).toBe(false);
    expect(annualOffer({ seasonStart: null, accessEnd: '2027-10-31' }).open).toBe(false);
    expect(annualOffer({ seasonStart: '2026-10-01', accessEnd: null }).open).toBe(false);
  });
  it('est fermée si la fin d’accès est passée', () => {
    expect(
      annualOffer({ seasonStart: '2026-10-01', accessEnd: '2026-12-01' }, new Date('2026-12-31'))
        .open,
    ).toBe(false);
  });
});

describe('UpdateSeason', () => {
  it('exige une fin d’accès après la rentrée', () => {
    expect(
      UpdateSeason.safeParse({ seasonStart: '2026-10-01', accessEnd: '2027-10-31' }).success,
    ).toBe(true);
    expect(
      UpdateSeason.safeParse({ seasonStart: '2026-10-01', accessEnd: '2026-10-01' }).success,
    ).toBe(false);
    expect(
      UpdateSeason.safeParse({ seasonStart: '2026-10-01', accessEnd: '2027-02-30' }).success,
    ).toBe(false);
    expect(
      UpdateSeason.safeParse({ seasonStart: '2026-10-01', accessEnd: '2027-10-31', x: 1 }).success,
    ).toBe(false);
  });
});

describe('fin d’accès trop proche de la vente', () => {
  it('ferme l’offre quand la fin d’accès suit de peu la rentrée', () => {
    const o = annualOffer(
      { seasonStart: '2027-10-12', accessEnd: '2027-10-31' },
      new Date('2027-10-20T12:00:00Z'),
    );
    expect(o.open).toBe(false);
    expect(o.accessEndsAt).toBeNull();
  });
  it('exige 60 jours après fin février', () => {
    expect(accessEndLongEnough('2026-10-12', '2027-10-31')).toBe(true);
    expect(accessEndLongEnough('2026-10-12', '2027-04-30')).toBe(true);
    expect(accessEndLongEnough('2026-10-12', '2027-04-20')).toBe(false);
  });
  it('refuse l’enregistrement admin', () => {
    expect(
      UpdateSeason.safeParse({ seasonStart: '2027-10-12', accessEnd: '2027-10-31' }).success,
    ).toBe(false);
    expect(
      UpdateSeason.safeParse({ seasonStart: '2026-10-12', accessEnd: '2027-10-31' }).success,
    ).toBe(true);
  });
});
