// PUT /api/admin/pricing/season — dates de l'offre « Année scolaire » (SUPERADMIN).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));
vi.mock('@/lib/server/admin/audit', () => ({ logAdminAction: vi.fn(async () => undefined) }));

import { requireAdmin } from '@/lib/server/middleware';
import { logAdminAction } from '@/lib/server/admin/audit';
import { PUT } from './route';

function put(body: unknown, csrf = true) {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (csrf) {
    headers['x-csrf-token'] = 'tok';
    headers.cookie = 'app-csrf=tok';
  }
  return PUT(
    new NextRequest('http://localhost:3000/api/admin/pricing/season', {
      method: 'PUT',
      headers,
      body: JSON.stringify(body),
    }),
  );
}

const OK = { seasonStart: '2026-10-01', accessEnd: '2027-10-31' };

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-31T10:00:00Z') });
  vi.mocked(requireAdmin).mockReset();
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'root@example.sn' },
    admin: { id: 'a1', email: 'root@example.sn', role: 'SUPERADMIN' },
  });
  vi.mocked(logAdminAction).mockClear();
  prismaMock.appSetting.findMany.mockResolvedValue([]);
  prismaMock.appSetting.upsert.mockResolvedValue({} as never);
  prismaMock.$transaction.mockImplementation(async (fn: unknown) =>
    (fn as (tx: unknown) => Promise<unknown>)(prismaMock),
  );
});
afterEach(() => vi.useRealTimers());

describe('PUT /api/admin/pricing/season', () => {
  it('refuse sans jeton CSRF', async () => {
    expect((await put(OK, false)).status).toBe(403);
  });

  it('réserve la modification au SUPERADMIN', async () => {
    vi.mocked(requireAdmin).mockResolvedValue(
      NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    );
    expect((await put(OK)).status).toBe(403);
    expect(requireAdmin).toHaveBeenCalledWith('SUPERADMIN');
    expect(prismaMock.appSetting.upsert).not.toHaveBeenCalled();
  });

  it('enregistre les deux dates, journalise et renvoie l’état de la vente', async () => {
    const res = await put(OK);
    expect(res.status).toBe(200);
    expect(prismaMock.appSetting.upsert).toHaveBeenCalledTimes(2);
    expect(prismaMock.appSetting.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { key: 'pass.accessEnd' },
        update: { value: '2027-10-31', updatedById: 'a1' },
      }),
    );
    expect(logAdminAction).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ action: 'pricing.season.update' }),
    );
    expect((await res.json()).season).toMatchObject({ ...OK, annualOpen: true });
  });

  it('ne touche pas aux souscriptions déjà vendues', async () => {
    await put(OK);
    expect(prismaMock.subscription.updateMany).not.toHaveBeenCalled();
    expect(prismaMock.subscription.update).not.toHaveBeenCalled();
  });

  it('refuse une fin avant la rentrée, une date impossible ou une fin déjà passée', async () => {
    for (const body of [
      { seasonStart: '2026-10-01', accessEnd: '2026-09-01' },
      { seasonStart: '2026-10-01', accessEnd: '2027-02-30' },
      { seasonStart: '2025-10-01', accessEnd: '2026-10-31' },
      { seasonStart: '2026-10-01' },
    ]) {
      expect((await put(body)).status).toBe(400);
    }
    expect(prismaMock.appSetting.upsert).not.toHaveBeenCalled();
  });
});
