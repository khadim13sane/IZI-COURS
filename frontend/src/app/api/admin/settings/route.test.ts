// GET/PATCH /api/admin/settings et GET /api/daraji/settings.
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
import { GET, PATCH } from './route';
import { GET as publicGet } from '../../daraji/settings/route';

const asAdmin = (role: 'ADMIN' | 'SUPERADMIN') =>
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'a@test.local' },
    admin: { id: 'a1', email: 'a@test.local', role },
  });
const req = (body?: unknown) =>
  new NextRequest('http://test/api/admin/settings', {
    method: body === undefined ? 'GET' : 'PATCH',
    headers: { 'content-type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });

beforeEach(() => {
  vi.mocked(logAdminAction).mockClear();
  vi.mocked(verifyCsrf).mockReturnValue(null);
  asAdmin('SUPERADMIN');
  prismaMock.appSetting.findMany.mockResolvedValue([] as never);
  prismaMock.$transaction.mockImplementation(((fn: (tx: unknown) => unknown) =>
    fn(prismaMock)) as never);
});

describe('GET /api/admin/settings', () => {
  it('sans réglage en base : maintenance fermée, rien d’inventé', async () => {
    const body = await (await GET(req())).json();
    expect(body).toEqual({
      maintenance: false,
      supportEmail: null,
      cguUrl: null,
      privacyUrl: null,
      canEdit: true,
    });
  });
  it('un ADMIN lit mais ne peut pas modifier', async () => {
    asAdmin('ADMIN');
    expect((await (await GET(req())).json()).canEdit).toBe(false);
  });
  it('refuse sans rôle admin', async () => {
    vi.mocked(requireAdmin).mockResolvedValueOnce(
      NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 }),
    );
    expect((await GET(req())).status).toBe(403);
  });
});

describe('PATCH /api/admin/settings', () => {
  it('refuse un simple ADMIN', async () => {
    vi.mocked(requireAdmin).mockResolvedValueOnce(
      NextResponse.json({ error: 'SUPERADMIN_REQUIRED' }, { status: 403 }),
    );
    expect((await PATCH(req({ maintenance: true }))).status).toBe(403);
    expect(prismaMock.appSetting.upsert).not.toHaveBeenCalled();
  });
  it('refuse sans CSRF', async () => {
    vi.mocked(verifyCsrf).mockReturnValueOnce(
      NextResponse.json({ error: 'CSRF' }, { status: 403 }),
    );
    expect((await PATCH(req({ maintenance: true }))).status).toBe(403);
  });
  it('refuse un lien javascript:, un email invalide et un corps vide', async () => {
    expect((await PATCH(req({ cguUrl: 'javascript:alert(1)' }))).status).toBe(400);
    expect((await PATCH(req({ supportEmail: 'pas-un-email' }))).status).toBe(400);
    expect((await PATCH(req({}))).status).toBe(400);
    expect((await PATCH(req({ autre: 1 }))).status).toBe(400);
    expect(prismaMock.appSetting.upsert).not.toHaveBeenCalled();
  });
  it('active la maintenance et journalise avant/après', async () => {
    const res = await PATCH(req({ maintenance: true }));
    expect(res.status).toBe(200);
    expect(prismaMock.appSetting.upsert).toHaveBeenCalledOnce();
    const call = vi.mocked(logAdminAction).mock.calls[0]?.[1];
    expect(call?.action).toBe('settings.update');
    expect(call?.metadata).toMatchObject({
      fields: ['maintenance'],
      before: { maintenance: false },
      after: { maintenance: true },
    });
  });
  it('une valeur vide efface le réglage', async () => {
    prismaMock.appSetting.findMany.mockResolvedValue([
      { key: 'site.cguUrl', value: 'https://exemple.sn/cgu' },
    ] as never);
    await PATCH(req({ cguUrl: '' }));
    expect(prismaMock.appSetting.deleteMany).toHaveBeenCalledWith({
      where: { key: 'site.cguUrl' },
    });
    expect(prismaMock.appSetting.upsert).not.toHaveBeenCalled();
  });
});

describe('GET /api/daraji/settings', () => {
  it('est public, sans cache, et lit les réglages', async () => {
    prismaMock.appSetting.findMany.mockResolvedValue([
      { key: 'site.maintenance', value: 'true' },
      { key: 'site.supportEmail', value: 'aide@exemple.sn' },
    ] as never);
    const res = await publicGet(new NextRequest('http://test/api/daraji/settings'));
    expect(res.headers.get('cache-control')).toContain('no-store');
    expect(await res.json()).toEqual({
      maintenance: true,
      supportEmail: 'aide@exemple.sn',
      cguUrl: null,
      privacyUrl: null,
    });
  });
  it('base illisible : le site reste ouvert', async () => {
    prismaMock.appSetting.findMany.mockRejectedValue(new Error('db'));
    const body = await (await publicGet(new NextRequest('http://test/api/daraji/settings'))).json();
    expect(body.maintenance).toBe(false);
  });
});
