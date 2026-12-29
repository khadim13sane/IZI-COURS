// POST /api/daraji/promo/check — contrôle indicatif d'un code avant paiement.
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));
vi.mock('@/lib/server/auth', () => ({ verifyCsrf: vi.fn(() => null) }));
vi.mock('@/lib/server/daraji/promo-rate-limit', () => ({
  promoCheckLimited: vi.fn(async () => false),
}));

import { requireAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { promoCheckLimited } from '@/lib/server/daraji/promo-rate-limit';
import { POST } from './route';

const post = (body: unknown) =>
  POST(
    new NextRequest('http://test/api/daraji/promo/check', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
  );
const PROMO = {
  id: 'p1',
  code: 'RENTREE20',
  kind: 'PERCENT',
  value: 20,
  maxUses: null,
  endsAt: null,
  isActive: true,
};

beforeEach(() => {
  vi.mocked(requireAuth).mockResolvedValue({ user: { sub: 'u1', email: 'e@test.local' } });
  vi.mocked(verifyCsrf).mockReturnValue(null);
  vi.mocked(promoCheckLimited).mockResolvedValue(false);
});

describe('POST /api/daraji/promo/check', () => {
  it('code valable : renvoie le prix de base, le prix final et la réduction', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(PROMO as never);
    const res = await post({ code: 'rentree20', plan: 'MONTHLY' });
    expect(res.headers.get('cache-control')).toContain('no-store');
    expect(await res.json()).toEqual({
      valid: true,
      code: 'RENTREE20',
      baseFcfa: 2000,
      finalFcfa: 1600,
      discountFcfa: 400,
    });
  });
  it('code refusé : valid false avec un message en français', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue({
      ...PROMO,
      endsAt: new Date('2020-01-01'),
    } as never);
    const body = await (await post({ code: 'RENTREE20', plan: 'MONTHLY' })).json();
    expect(body).toMatchObject({ valid: false, reason: 'EXPIRED' });
    expect(body.message).toContain('expiré');
  });
  it('exige la connexion et le CSRF', async () => {
    vi.mocked(requireAuth).mockResolvedValueOnce(NextResponse.json({}, { status: 401 }));
    expect((await post({ code: 'AAA', plan: 'MONTHLY' })).status).toBe(401);
    vi.mocked(verifyCsrf).mockReturnValueOnce(NextResponse.json({}, { status: 403 }));
    expect((await post({ code: 'AAA', plan: 'MONTHLY' })).status).toBe(403);
  });
  it('trop d’essais : 429 sans toucher la base', async () => {
    vi.mocked(promoCheckLimited).mockResolvedValue(true);
    const res = await post({ code: 'AAA', plan: 'MONTHLY' });
    expect(res.status).toBe(429);
    expect(prismaMock.promoCode.findUnique).not.toHaveBeenCalled();
  });
  it('corps invalide : 400', async () => {
    expect((await post({ code: 'AAA', plan: 'GRATUIT' })).status).toBe(400);
    expect((await post({ plan: 'MONTHLY' })).status).toBe(400);
  });
});
