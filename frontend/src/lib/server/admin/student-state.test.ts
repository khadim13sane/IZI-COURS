// État du Pass d'un élève et filtres de la liste admin.
import { describe, expect, it } from 'vitest';
import { passStateOf, studentWhere } from './student-state';

const NOW = new Date('2026-12-29T12:00:00Z');
const day = (n: number) => new Date(NOW.getTime() + n * 86_400_000);

describe('passStateOf', () => {
  it('Pass actif tant que la période n’est pas finie', () => {
    expect(passStateOf([{ status: 'ACTIVE', currentPeriodEnd: day(5) }], NOW)).toEqual({
      state: 'active',
      until: day(5),
    });
  });
  it('expiré quand une période payée est terminée (statut ACTIVE pas encore passé à EXPIRED)', () => {
    expect(passStateOf([{ status: 'ACTIVE', currentPeriodEnd: day(-1) }], NOW).state).toBe(
      'expired',
    );
    expect(passStateOf([{ status: 'EXPIRED', currentPeriodEnd: day(-30) }], NOW)).toEqual({
      state: 'expired',
      until: day(-30),
    });
  });
  it('gratuit sans aucune période payée', () => {
    expect(passStateOf([], NOW)).toEqual({ state: 'free', until: null });
    expect(passStateOf(undefined, NOW).state).toBe('free');
  });
  it('un Pass encore actif l’emporte sur un ancien expiré', () => {
    const subs = [
      { status: 'EXPIRED', currentPeriodEnd: day(-100) },
      { status: 'ACTIVE', currentPeriodEnd: day(20) },
    ];
    expect(passStateOf(subs, NOW).state).toBe('active');
  });
});

describe('studentWhere', () => {
  const p = (q: Record<string, string>) => studentWhere(new URLSearchParams(q), NOW);

  it('ne filtre rien sans paramètre', () => {
    expect(p({})).toEqual({});
  });
  it('filtre par classe et par série sur le profil élève', () => {
    expect(p({ classId: '3eme', series: 'S1' })).toEqual({
      studentProfile: { is: { classId: '3eme', seriesLabel: 'S1' } },
    });
  });
  it('filtre Pass actif', () => {
    expect(p({ pass: 'active' })).toEqual({
      subscriptions: { some: { status: 'ACTIVE', currentPeriodEnd: { gt: NOW } } },
    });
  });
  it('filtre Gratuit : aucune période payée', () => {
    expect(p({ pass: 'free' })).toEqual({
      subscriptions: { none: { status: { in: ['ACTIVE', 'EXPIRED'] } } },
    });
  });
  it('filtre Expiré : une période payée mais plus de Pass actif', () => {
    expect(p({ pass: 'expired' })).toEqual({
      AND: [
        { subscriptions: { some: { status: { in: ['ACTIVE', 'EXPIRED'] } } } },
        { subscriptions: { none: { status: 'ACTIVE', currentPeriodEnd: { gt: NOW } } } },
      ],
    });
  });
  it('filtre sur la date d’inscription (7 ou 30 jours seulement)', () => {
    expect(p({ since: '7' })).toEqual({ createdAt: { gte: day(-7) } });
    expect(p({ since: '30' })).toEqual({ createdAt: { gte: day(-30) } });
    expect(p({ since: '9999' })).toEqual({});
  });
  it('ignore une valeur de Pass inconnue', () => {
    expect(p({ pass: 'vip' })).toEqual({});
  });
});
