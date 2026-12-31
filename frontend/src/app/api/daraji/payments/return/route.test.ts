// GET /api/daraji/payments/return — état d'une commande de Pass pour la page de retour.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));
vi.mock('@/lib/server/daraji/moneriz-reconcile-throttled', () => ({
  reconcilePendingThrottled: vi.fn(),
}));

import { requireAuth } from '@/lib/server/middleware';
import { reconcilePendingThrottled } from '@/lib/server/daraji/moneriz-reconcile-throttled';
import { GET } from './route';

const mockAuth = vi.mocked(requireAuth);
const mockReconcile = vi.mocked(reconcilePendingThrottled);
const get = (query = '?commande=sub_1') =>
  GET(new NextRequest(`http://localhost:3000/api/daraji/payments/return${query}`));

const FUTURE = new Date(Date.now() + 20 * 24 * 60 * 60 * 1000);
const SUB = {
  id: 'sub_1',
  userId: 'u1',
  plan: 'MONTHLY',
  status: 'ACTIVE',
  provider: 'moneriz',
  amountFcfa: 2000,
  currentPeriodEnd: FUTURE,
  checkoutSessionId: 'cs_1',
  checkoutMode: 'test',
};

beforeEach(() => {
  vi.stubEnv('MONERIZ_SECRET_KEY', 'izp_test_sk_abc');
  mockAuth.mockReset();
  mockAuth.mockResolvedValue({ user: { sub: 'u1', email: 'eleve@example.sn' } });
  mockReconcile.mockReset();
  prismaMock.user.findUnique.mockResolvedValue({ firstName: 'Awa', name: null } as never);
});
afterEach(() => vi.unstubAllEnvs());

describe('GET /api/daraji/payments/return', () => {
  it('refuse un visiteur non connecté', async () => {
    mockAuth.mockResolvedValue(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }));
    const res = await get();
    expect(res.status).toBe(401);
    expect(prismaMock.subscription.findFirst).not.toHaveBeenCalled();
  });

  it('cherche la commande uniquement parmi celles de l’élève connecté', async () => {
    prismaMock.subscription.findFirst.mockResolvedValue(null);
    const res = await get('?commande=sub_autre');
    expect(res.status).toBe(404);
    expect(prismaMock.subscription.findFirst.mock.calls[0]![0]!.where).toEqual({
      id: 'sub_autre',
      userId: 'u1',
    });
  });

  it('renvoie « active » avec prénom, formule, montant et date lus en base', async () => {
    prismaMock.subscription.findFirst.mockResolvedValue(SUB as never);
    const res = await get();
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toBe('no-store');
    expect(await res.json()).toEqual({
      state: 'active',
      firstName: 'Awa',
      formula: 'Pass Daraji · Mensuel',
      amountFcfa: 2000,
      validUntil: FUTURE.toISOString(),
    });
  });

  it('prend le premier mot du nom Google quand il n’y a pas de prénom', async () => {
    prismaMock.subscription.findFirst.mockResolvedValue(SUB as never);
    prismaMock.user.findUnique.mockResolvedValue({
      firstName: null,
      name: 'Khadim Sane',
    } as never);
    expect((await (await get()).json()).firstName).toBe('Khadim');
  });

  it('reste en attente tant que la commande est PENDING et que Moneriz ne confirme pas', async () => {
    prismaMock.subscription.findFirst.mockResolvedValue({ ...SUB, status: 'PENDING' } as never);
    mockReconcile.mockResolvedValue('processing');
    expect(await (await get()).json()).toEqual({ state: 'pending' });
  });

  it('ne dit jamais « active » pour un Pass dont la période est finie', async () => {
    prismaMock.subscription.findFirst.mockResolvedValue({
      ...SUB,
      currentPeriodEnd: new Date(Date.now() - 1000),
    } as never);
    expect(await (await get()).json()).toEqual({ state: 'failed' });
  });

  it('rattrape un webhook perdu : relit la commande après un rapprochement réussi', async () => {
    prismaMock.subscription.findFirst
      .mockResolvedValueOnce({ ...SUB, status: 'PENDING' } as never)
      .mockResolvedValueOnce(SUB as never);
    mockReconcile.mockResolvedValue('activated');
    expect((await (await get()).json()).state).toBe('active');
    expect(mockReconcile).toHaveBeenCalledTimes(1);
  });

  it('renvoie « failed » pour une commande échouée', async () => {
    prismaMock.subscription.findFirst.mockResolvedValue({ ...SUB, status: 'FAILED' } as never);
    expect(await (await get()).json()).toEqual({ state: 'failed' });
  });

  it('sans identifiant, retient la dernière commande récente de l’élève', async () => {
    prismaMock.subscription.findFirst.mockResolvedValue({ ...SUB, status: 'PENDING' } as never);
    mockReconcile.mockResolvedValue('throttled');
    await get('');
    const where = prismaMock.subscription.findFirst.mock.calls[0]![0]!.where as Record<
      string,
      unknown
    >;
    expect(where.userId).toBe('u1');
    expect(where.id).toBeUndefined();
  });
});
