import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it } from 'vitest';
import { applyDiscount, normalizeCode, promoUses, resolvePromo } from './promo';

const NOW = new Date('2026-12-29T10:00:00Z');
const row = (over: Record<string, unknown> = {}) => ({
  id: 'p1',
  code: 'RENTREE20',
  kind: 'PERCENT',
  value: 20,
  maxUses: null,
  endsAt: null,
  isActive: true,
  ...over,
});

beforeEach(() => {
  prismaMock.subscription.count.mockResolvedValue(0 as never);
});

describe('normalizeCode', () => {
  it('met en majuscules et refuse les caractères hors A-Z 0-9 _ -', () => {
    expect(normalizeCode('  rentree20 ')).toBe('RENTREE20');
    expect(normalizeCode('a b')).toBeNull();
    expect(normalizeCode('ab')).toBeNull();
    expect(normalizeCode('x'.repeat(25))).toBeNull();
    expect(normalizeCode(12)).toBeNull();
    expect(normalizeCode("A'; DROP")).toBeNull();
  });
});

describe('applyDiscount', () => {
  it('pourcentage arrondi au franc', () => {
    expect(applyDiscount('PERCENT', 20, 2000)).toEqual({ final: 1600, discount: 400 });
    expect(applyDiscount('PERCENT', 33, 5000)).toEqual({ final: 3350, discount: 1650 });
  });
  it('montant fixe', () => {
    expect(applyDiscount('FIXED', 500, 2000)).toEqual({ final: 1500, discount: 500 });
  });
  it('jamais sous 100 F, même si la réduction dépasse le prix', () => {
    expect(applyDiscount('FIXED', 5000, 2000)).toEqual({ final: 100, discount: 1900 });
    expect(applyDiscount('PERCENT', 90, 500)).toEqual({ final: 100, discount: 400 });
  });
  it('ne dépasse jamais le prix de départ', () => {
    expect(applyDiscount('FIXED', 100, 100)).toEqual({ final: 100, discount: 0 });
    expect(applyDiscount('FIXED', 10, 50)).toEqual({ final: 50, discount: 0 });
  });
});

describe('resolvePromo', () => {
  const run = (code = 'rentree20') =>
    resolvePromo({ code, baseAmount: 2000, userId: 'u1', now: NOW });

  it('accepte un code valide et calcule le prix', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(row() as never);
    expect(await run()).toMatchObject({ ok: true, final: 1600, discount: 400 });
    expect(prismaMock.promoCode.findUnique).toHaveBeenCalledWith({ where: { code: 'RENTREE20' } });
  });
  it('refuse un code inconnu ou mal formé sans interroger la base', async () => {
    expect(await run('a b')).toEqual({ ok: false, reason: 'UNKNOWN' });
    expect(prismaMock.promoCode.findUnique).not.toHaveBeenCalled();
    prismaMock.promoCode.findUnique.mockResolvedValue(null as never);
    expect(await run()).toEqual({ ok: false, reason: 'UNKNOWN' });
  });
  it('refuse un code désactivé', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(row({ isActive: false }) as never);
    expect(await run()).toEqual({ ok: false, reason: 'INACTIVE' });
  });
  it('refuse un code expiré, y compris à la seconde exacte de fin', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(row({ endsAt: NOW }) as never);
    expect(await run()).toEqual({ ok: false, reason: 'EXPIRED' });
    prismaMock.promoCode.findUnique.mockResolvedValue(
      row({ endsAt: new Date(NOW.getTime() + 1) }) as never,
    );
    expect((await run()).ok).toBe(true);
  });
  it('refuse un code dont le quota est atteint, accepte juste en dessous', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(row({ maxUses: 3 }) as never);
    prismaMock.subscription.count.mockResolvedValue(3 as never);
    expect(await run()).toEqual({ ok: false, reason: 'EXHAUSTED' });
    prismaMock.subscription.count.mockResolvedValue(2 as never);
    expect((await run()).ok).toBe(true);
  });
  it('refuse un code sans effet sur le prix', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(row({ kind: 'FIXED', value: 10 }) as never);
    expect(await resolvePromo({ code: 'X10', baseAmount: 100, userId: 'u1', now: NOW })).toEqual({
      ok: false,
      reason: 'NO_EFFECT',
    });
  });
});

describe('promoUses', () => {
  it('compte les Pass payés et les paiements en cours des autres élèves, pas ceux de l’élève', async () => {
    await promoUses('p1', 'u1', NOW);
    const where = prismaMock.subscription.count.mock.calls[0]?.[0]?.where as {
      promoCodeId: string;
      OR: Array<Record<string, unknown>>;
    };
    expect(where.promoCodeId).toBe('p1');
    expect(where.OR[0]).toMatchObject({
      status: { in: ['ACTIVE', 'EXPIRED'] },
      externalRef: { not: null },
    });
    expect(where.OR[1]).toMatchObject({ status: 'PENDING', userId: { not: 'u1' } });
    expect((where.OR[1]?.createdAt as { gte: Date }).gte.toISOString()).toBe(
      '2026-12-29T09:30:00.000Z',
    );
  });
});
