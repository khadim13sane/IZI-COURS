// GET/POST /api/admin/announcements et PATCH /[id].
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

const req = (method: string, body?: unknown) =>
  new NextRequest('http://test/api/admin/announcements', {
    method,
    headers: { 'content-type': 'application/json' },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
const patch = (body: unknown) =>
  PATCH(req('PATCH', body), { params: Promise.resolve({ id: 'an1' }) });

beforeEach(() => {
  vi.mocked(logAdminAction).mockClear();
  vi.mocked(verifyCsrf).mockReturnValue(null);
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'a@test.local' },
    admin: { id: 'a1', email: 'a@test.local', role: 'ADMIN' },
  });
  prismaMock.$transaction.mockImplementation(((fn: (tx: unknown) => unknown) =>
    fn(prismaMock)) as never);
});

describe('GET /api/admin/announcements', () => {
  it('refuse sans rôle admin', async () => {
    vi.mocked(requireAdmin).mockResolvedValueOnce(NextResponse.json({}, { status: 403 }));
    expect((await GET(req('GET'))).status).toBe(403);
  });
  it('liste les annonces', async () => {
    prismaMock.announcement.findMany.mockResolvedValue([{ id: 'an1' }] as never);
    expect((await (await GET(req('GET'))).json()).items).toEqual([{ id: 'an1' }]);
  });
});

describe('POST /api/admin/announcements', () => {
  it('refuse sans CSRF', async () => {
    vi.mocked(verifyCsrf).mockReturnValueOnce(NextResponse.json({}, { status: 403 }));
    expect((await POST(req('POST', { title: 'a', message: 'b' }))).status).toBe(403);
    expect(prismaMock.announcement.create).not.toHaveBeenCalled();
  });
  it('refuse un lien javascript:', async () => {
    const res = await POST(
      req('POST', { title: 'a', message: 'b', linkUrl: 'javascript:alert(1)' }),
    );
    expect(res.status).toBe(400);
    expect(prismaMock.announcement.create).not.toHaveBeenCalled();
  });
  it('crée, attribue l’auteur et journalise', async () => {
    prismaMock.announcement.create.mockResolvedValue({
      id: 'an1',
      title: 'Bienvenue',
      audience: 'ALL',
      isActive: true,
    } as never);
    const res = await POST(
      req('POST', { title: 'Bienvenue', message: 'Bonne rentrée', linkUrl: '#/pass' }),
    );
    expect(res.status).toBe(201);
    expect(prismaMock.announcement.create.mock.calls[0]![0]!.data).toMatchObject({
      createdById: 'a1',
      audience: 'ALL',
      isActive: true,
      linkUrl: '#/pass',
    });
    expect(vi.mocked(logAdminAction).mock.calls[0]![1]).toMatchObject({
      action: 'announcement.create',
      targetId: 'an1',
    });
  });
});

describe('PATCH /api/admin/announcements/[id]', () => {
  it('404 si l’annonce n’existe pas', async () => {
    prismaMock.announcement.findUnique.mockResolvedValue(null);
    expect((await patch({ isActive: false })).status).toBe(404);
  });
  it('désactive et journalise avant → après', async () => {
    prismaMock.announcement.findUnique.mockResolvedValue({ id: 'an1', isActive: true } as never);
    prismaMock.announcement.update.mockResolvedValue({ id: 'an1', isActive: false } as never);
    expect((await patch({ isActive: false })).status).toBe(200);
    expect(vi.mocked(logAdminAction).mock.calls[0]![1]).toMatchObject({
      action: 'announcement.update',
      metadata: { fields: ['isActive'], before: { isActive: true }, after: { isActive: false } },
    });
  });
  it('refuse un corps vide ou avec un champ inconnu', async () => {
    expect((await patch({})).status).toBe(400);
    expect((await patch({ createdById: 'x' })).status).toBe(400);
  });
});
