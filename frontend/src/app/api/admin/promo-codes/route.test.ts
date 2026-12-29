// GET/POST /api/admin/promo-codes et PATCH /api/admin/promo-codes/[id].
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/auth', () => ({ verifyCsrf: vi.fn(() => null) }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));
vi.mock('@/lib/server/admin/audit', () => ({ logAdminAction: vi.fn(async () => undefined) }));

import { requireAdmin } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { logAdminAction } from '@/lib/server/admin/audit';
import { GET, POST } from './route';
import { PATCH } from './[id]/route';

const asAdmin = (role: 'ADMIN' | 'SUPERADMIN') =>
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'a@test.local' },
    admin: { id: 'a1', email: 'a@test.local', role },
  });
const json = (method: string, body?: unknown) =>
  new NextRequest('http://test/api/admin/promo-codes', {
    method,
    headers: { 'content-type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
const patch = (body: unknown, id = 'p1') =>
  PATCH(json('PATCH', body), { params: Promise.resolve({ id }) });
const FUTURE = new Date(Date.now() + 7 * 86400000).toISOString();

beforeEach(() => {
  vi.mocked(logAdminAction).mockClear();
  vi.mocked(verifyCsrf).mockReturnValue(null);
  asAdmin('SUPERADMIN');
  prismaMock.$transaction.mockImplementation(((fn: (tx: unknown) => unknown) =>
    fn(prismaMock)) as never);
  prismaMock.promoCode.create.mockImplementation((async (a: { data: Record<string, unknown> }) => ({
    id: 'p1',
    ...a.data,
  })) as never);
});

describe('GET /api/admin/promo-codes', () => {
  it('ajoute l’usage réel (Pass payés) et la réduction totale accordée', async () => {
    prismaMock.promoCode.findMany.mockResolvedValue([
      { id: 'p1', code: 'A' },
      { id: 'p2', code: 'B' },
    ] as never);
    (prismaMock.subscription.groupBy as unknown as ReturnType<typeof vi.fn>).mockResolvedValue([
      { promoCodeId: 'p1', _count: { _all: 3 }, _sum: { discountFcfa: 1200 } },
    ]);
    const body = await (await GET(json('GET'))).json();
    expect(body.items[0]).toMatchObject({ id: 'p1', uses: 3, discountFcfa: 1200 });
    expect(body.items[1]).toMatchObject({ id: 'p2', uses: 0, discountFcfa: 0 });
    expect(body.canEdit).toBe(true);
    const where = (prismaMock.subscription.groupBy as unknown as ReturnType<typeof vi.fn>).mock
      .calls[0]![0].where;
    expect(where.status).toEqual({ in: ['ACTIVE', 'EXPIRED'] });
    expect(where.externalRef).toEqual({ not: null });
  });
  it('un ADMIN lit sans pouvoir modifier ; sans rôle admin : refusé', async () => {
    asAdmin('ADMIN');
    prismaMock.promoCode.findMany.mockResolvedValue([] as never);
    (prismaMock.subscription.groupBy as unknown as ReturnType<typeof vi.fn>).mockResolvedValue([]);
    expect((await (await GET(json('GET'))).json()).canEdit).toBe(false);
    vi.mocked(requireAdmin).mockResolvedValueOnce(NextResponse.json({}, { status: 403 }));
    expect((await GET(json('GET'))).status).toBe(403);
  });
});

describe('POST /api/admin/promo-codes', () => {
  it('crée un code en majuscules et journalise', async () => {
    const res = await POST(
      json('POST', {
        code: ' rentree20 ',
        kind: 'PERCENT',
        value: 20,
        maxUses: 50,
        endsAt: FUTURE,
      }),
    );
    expect(res.status).toBe(201);
    expect(prismaMock.promoCode.create.mock.calls[0]![0].data).toMatchObject({
      code: 'RENTREE20',
      kind: 'PERCENT',
      value: 20,
      maxUses: 50,
      createdById: 'a1',
    });
    expect(vi.mocked(logAdminAction).mock.calls[0]![1]).toMatchObject({
      action: 'promo.create',
      targetType: 'PromoCode',
    });
  });
  it('refuse un simple ADMIN et l’absence de CSRF', async () => {
    vi.mocked(requireAdmin).mockResolvedValueOnce(NextResponse.json({}, { status: 403 }));
    expect((await POST(json('POST', { code: 'AAA', kind: 'PERCENT', value: 10 }))).status).toBe(
      403,
    );
    vi.mocked(verifyCsrf).mockReturnValueOnce(NextResponse.json({}, { status: 403 }));
    expect((await POST(json('POST', { code: 'AAA', kind: 'PERCENT', value: 10 }))).status).toBe(
      403,
    );
    expect(prismaMock.promoCode.create).not.toHaveBeenCalled();
  });
  it.each([
    [{ code: 'AAA', kind: 'PERCENT', value: 95 }, 'pourcentage au-dessus de 90'],
    [{ code: 'AAA', kind: 'PERCENT', value: 0 }, 'pourcentage nul'],
    [{ code: 'AAA', kind: 'FIXED', value: 50 }, 'montant fixe sous 100 F'],
    [{ code: 'AAA', kind: 'FIXED', value: 200000 }, 'montant fixe démesuré'],
    [{ code: 'A B', kind: 'PERCENT', value: 10 }, 'code avec espace'],
    [{ code: 'AAA', kind: 'PERCENT', value: 10, maxUses: 0 }, 'quota nul'],
    [
      { code: 'AAA', kind: 'PERCENT', value: 10, endsAt: '2020-01-01T00:00:00Z' },
      'fin dans le passé',
    ],
    [{ code: 'AAA', kind: 'PERCENT', value: 10, extra: 1 }, 'champ inconnu'],
    [{ code: 'AAA', kind: 'PERCENT', value: 10.5 }, 'valeur décimale'],
  ] as [Record<string, unknown>, string][])('refuse %j (%s)', async (body) => {
    const res = await POST(json('POST', body));
    expect(res.status).toBe(400);
    expect(prismaMock.promoCode.create).not.toHaveBeenCalled();
  });
  it('un code déjà pris répond 409', async () => {
    prismaMock.promoCode.create.mockRejectedValue({ code: 'P2002' } as never);
    const res = await POST(json('POST', { code: 'AAA', kind: 'PERCENT', value: 10 }));
    expect(res.status).toBe(409);
    expect(await res.json()).toMatchObject({ error: 'CODE_EXISTS' });
  });
});

describe('PATCH /api/admin/promo-codes/[id]', () => {
  const before = { id: 'p1', code: 'AAA', isActive: true, maxUses: null, endsAt: null };
  it('désactive et journalise avant/après', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(before as never);
    prismaMock.promoCode.update.mockResolvedValue({ ...before, isActive: false } as never);
    const res = await patch({ isActive: false });
    expect(res.status).toBe(200);
    expect(vi.mocked(logAdminAction).mock.calls[0]![1].metadata).toMatchObject({
      code: 'AAA',
      fields: ['isActive'],
      before: { isActive: true },
      after: { isActive: false },
    });
  });
  it('ne permet pas de changer le code, le type ni la valeur', async () => {
    for (const body of [{ code: 'ZZZ' }, { kind: 'FIXED' }, { value: 90 }, {}]) {
      expect((await patch(body)).status).toBe(400);
    }
    expect(prismaMock.promoCode.update).not.toHaveBeenCalled();
  });
  it('404 si le code n’existe pas ; refusé pour un simple ADMIN', async () => {
    prismaMock.promoCode.findUnique.mockResolvedValue(null as never);
    expect((await patch({ isActive: false })).status).toBe(404);
    vi.mocked(requireAdmin).mockResolvedValueOnce(NextResponse.json({}, { status: 403 }));
    expect((await patch({ isActive: false })).status).toBe(403);
  });
});
