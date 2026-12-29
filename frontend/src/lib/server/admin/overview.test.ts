// Calculs de la Vue d'ensemble : périodes, seaux, séries, conversion.
import { describe, expect, it } from 'vitest';
import {
  bucketKey,
  buildBuckets,
  conversionRate,
  fillSeries,
  kpiSince,
  parsePeriod,
  periodStart,
  whoOf,
} from './overview';

const NOW = new Date('2026-12-29T10:00:00Z'); // un mardi

describe('parsePeriod', () => {
  it('valeur inconnue ou nulle : 30 jours', () => {
    expect(parsePeriod('x')).toBe('30d');
    expect(parsePeriod(null)).toBe('30d');
  });
  it('accepte les quatre périodes', () => {
    for (const p of ['7d', '30d', '90d', '12m'] as const) expect(parsePeriod(p)).toBe(p);
  });
});

describe('buildBuckets', () => {
  it('7 jours : 7 seaux, du 23 au 29 décembre', () => {
    const b = buildBuckets('7d', NOW);
    expect(b).toHaveLength(7);
    expect(b[0]).toEqual({ key: '2026-12-23', label: '23' });
    expect(b[6]).toEqual({ key: '2026-12-29', label: '29' });
  });
  it('30 jours : 30 seaux', () => {
    expect(buildBuckets('30d', NOW)).toHaveLength(30);
  });
  it('90 jours : 14 semaines (couvrent au moins 90 jours) dont toutes les clés sont des lundis', () => {
    const b = buildBuckets('90d', NOW);
    expect(b).toHaveLength(14);
    for (const x of b) expect(new Date(`${x.key}T00:00:00Z`).getUTCDay()).toBe(1);
    expect(b[13]?.key).toBe('2026-12-28');
    expect(b[13]?.label).toBe('28/12');
  });
  it('12 mois : de janvier à décembre 2026, étiquettes initiales', () => {
    const b = buildBuckets('12m', NOW);
    expect(b).toHaveLength(12);
    expect(b[0]?.key).toBe('2026-01');
    expect(b[11]?.key).toBe('2026-12');
    expect(b.map((x) => x.label).join('')).toBe('JFMAMJJASOND');
  });
});

describe('bucketKey', () => {
  it('90d : le mardi 29 tombe dans la semaine du lundi 28', () => {
    expect(bucketKey('90d', NOW)).toBe('2026-12-28');
  });
  it('7d / 30d : le jour ; 12m : le mois', () => {
    expect(bucketKey('7d', NOW)).toBe('2026-12-29');
    expect(bucketKey('30d', NOW)).toBe('2026-12-29');
    expect(bucketKey('12m', NOW)).toBe('2026-12');
  });
  it('dimanche : reste dans la semaine du lundi précédent', () => {
    expect(bucketKey('90d', new Date('2026-12-27T23:00:00Z'))).toBe('2026-12-21');
  });
});

describe('periodStart', () => {
  it('commence au premier seau, à minuit UTC', () => {
    expect(periodStart('7d', NOW).toISOString()).toBe('2026-12-23T00:00:00.000Z');
    expect(periodStart('12m', NOW).toISOString()).toBe('2026-01-01T00:00:00.000Z');
    expect(periodStart('90d', NOW).toISOString()).toBe('2026-09-28T00:00:00.000Z');
  });
});

describe('fillSeries', () => {
  const buckets = buildBuckets('7d', NOW);
  it('zéro pour un seau sans ligne', () => {
    const s = fillSeries(buckets, []);
    expect(s).toHaveLength(7);
    expect(s.every((x) => x.value === 0)).toBe(true);
  });
  it('somme les clés en double et ignore les lignes hors seaux', () => {
    const s = fillSeries(buckets, [
      { key: '2026-12-29', value: 2000 },
      { key: '2026-12-29', value: 3000 },
      { key: '2020-01-01', value: 99 },
    ]);
    expect(s[6]?.value).toBe(5000);
    expect(s.reduce((a, x) => a + x.value, 0)).toBe(5000);
  });
});

describe('conversionRate', () => {
  it('null sans élève', () => expect(conversionRate(0, 0)).toBeNull());
  it('pourcentage arrondi à 0,1', () => {
    expect(conversionRate(3, 20)).toBe(15);
    expect(conversionRate(1, 3)).toBe(33.3);
  });
});

describe('whoOf', () => {
  it('nom affiché, sinon prénom et nom, sinon email', () => {
    expect(whoOf({ name: 'Awa D.', firstName: 'A', lastName: 'B', email: 'a@x' })).toBe('Awa D.');
    expect(whoOf({ name: null, firstName: 'Awa', lastName: 'Diop', email: 'a@x' })).toBe(
      'Awa Diop',
    );
    expect(whoOf({ name: ' ', firstName: null, lastName: null, email: 'a@x' })).toBe('a@x');
  });
});

describe('kpiSince', () => {
  it('7 / 30 / 90 jours : fenêtre glissante « maintenant moins N jours », comme l’onglet Paiements', () => {
    expect(kpiSince('7d', NOW).toISOString()).toBe('2026-12-22T10:00:00.000Z');
    expect(kpiSince('30d', NOW).toISOString()).toBe('2026-11-29T10:00:00.000Z');
    expect(kpiSince('90d', NOW).toISOString()).toBe('2026-09-30T10:00:00.000Z');
  });
  it('12 mois : mois calendaires, comme le graphique', () => {
    expect(kpiSince('12m', NOW).toISOString()).toBe('2026-01-01T00:00:00.000Z');
  });
  it('les graphiques couvrent toujours au moins la fenêtre glissante, sauf le premier jour partiel (7 et 30 jours)', () => {
    for (const p of ['90d', '12m'] as const) {
      expect(periodStart(p, NOW).getTime()).toBeLessThanOrEqual(kpiSince(p, NOW).getTime());
    }
  });
});
