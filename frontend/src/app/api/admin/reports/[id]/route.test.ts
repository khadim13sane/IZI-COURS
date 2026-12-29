// PATCH /api/admin/reports/[id] — prendre en charge, corriger, changer la priorité.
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
import { PATCH } from './route';

const patch = (body: unknown) =>
  PATCH(
    new NextRequest('http://test/api/admin/reports/r1', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
    { params: Promise.resolve({ id: 'r1' }) },
  );

beforeEach(() => {
  vi.mocked(logAdminAction).mockClear();
  vi.mocked(verifyCsrf).mockReturnValue(null);
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'a@test.local' },
    admin: { id: 'a1', email: 'a@test.local', role: 'ADMIN' },
  });
  prismaMock.$transaction.mockImplementation(((fn: (tx: unknown) => unknown) =>
    fn(prismaMock)) as never);
  prismaMock.contentReport.findUnique.mockResolvedValue({
    id: 'r1',
    status: 'NEW',
    priority: 'NORMAL',
  } as never);
  prismaMock.contentReport.update.mockResolvedValue({
    id: 'r1',
    status: 'IN_PROGRESS',
    priority: 'NORMAL',
  } as never);
});

describe('PATCH /api/admin/reports/[id]', () => {
  it('refuse sans CSRF', async () => {
    vi.mocked(verifyCsrf).mockReturnValueOnce(NextResponse.json({}, { status: 403 }));
    expect((await patch({ status: 'FIXED' })).status).toBe(403);
    expect(prismaMock.contentReport.update).not.toHaveBeenCalled();
  });

  it('refuse sans rôle admin', async () => {
    vi.mocked(requireAdmin).mockResolvedValueOnce(
      NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 }),
    );
    expect((await patch({ status: 'FIXED' })).status).toBe(403);
  });

  it('change le statut, note qui l’a traité et journalise avant → après', async () => {
    const res = await patch({ status: 'IN_PROGRESS' });
    expect(res.status).toBe(200);
    expect(prismaMock.contentReport.update.mock.calls[0]![0]!.data).toMatchObject({
      status: 'IN_PROGRESS',
      handledById: 'a1',
    });
    expect(vi.mocked(logAdminAction).mock.calls[0]![1]).toMatchObject({
      actorId: 'a1',
      action: 'report.update',
      targetType: 'ContentReport',
      targetId: 'r1',
      metadata: { before: { status: 'NEW' }, after: { status: 'IN_PROGRESS' } },
    });
  });

  it('404 si le signalement n’existe pas', async () => {
    prismaMock.contentReport.findUnique.mockResolvedValueOnce(null as never);
    expect((await patch({ status: 'FIXED' })).status).toBe(404);
  });

  it.each([
    ['statut inconnu', { status: 'DELETED' }],
    ['champ en trop', { status: 'FIXED', message: 'réécrit' }],
    ['corps vide', {}],
  ])('refuse : %s', async (_n, body) => {
    expect((await patch(body)).status).toBe(400);
    expect(prismaMock.contentReport.update).not.toHaveBeenCalled();
  });
});
