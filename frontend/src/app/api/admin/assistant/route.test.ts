// GET/PATCH /api/admin/assistant — usage de l'Assistant et interrupteur.
import { prismaMock } from '@/test-utils/prisma-mock';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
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

const NOW = new Date('2026-12-29T10:00:00Z');
const day = (d: string) => new Date(`${d}T00:00:00Z`);

const asAdmin = (role: 'ADMIN' | 'SUPERADMIN') =>
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'a@test.local' },
    admin: { id: 'a1', email: 'a@test.local', role },
  });

const patch = (body: unknown) =>
  PATCH(
    new NextRequest('http://test/api/admin/assistant', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
  );

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(NOW);
  vi.stubEnv('GEMINI_API_KEY', 'x');
  vi.stubEnv('OPENAI_API_KEY', '');
  vi.mocked(logAdminAction).mockClear();
  vi.mocked(verifyCsrf).mockReturnValue(null);
  asAdmin('ADMIN');
  prismaMock.appSetting.findUnique.mockResolvedValue(null);
  prismaMock.$transaction.mockImplementation(((fn: (tx: unknown) => unknown) =>
    fn(prismaMock)) as never);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

describe('GET /api/admin/assistant', () => {
  it('refuse sans rôle admin', async () => {
    vi.mocked(requireAdmin).mockResolvedValueOnce(
      NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 }),
    );
    expect((await GET()).status).toBe(403);
  });

  it('agrège aujourd’hui, la fenêtre de 30 jours et le classement', async () => {
    prismaMock.aiUsageDaily.findMany.mockResolvedValue([
      {
        userId: 'u1',
        usageDate: day('2026-12-29'),
        messageCount: 4,
        user: { email: 'a@x.sn', name: 'Awa' },
      },
      {
        userId: 'u1',
        usageDate: day('2026-12-20'),
        messageCount: 6,
        user: { email: 'a@x.sn', name: 'Awa' },
      },
      {
        userId: 'u2',
        usageDate: day('2026-12-29'),
        messageCount: 1,
        user: { email: 'b@x.sn', name: null },
      },
    ] as never);
    const body = await (await GET()).json();
    expect(body).toMatchObject({
      enabled: true,
      provider: 'gemini',
      questionsToday: 5,
      activeToday: 2,
      questionsWindow: 11,
      activeWindow: 2,
      canToggle: false,
    });
    expect(body.daily).toHaveLength(30);
    expect(body.daily.at(-1)).toEqual({ date: '2026-12-29', questions: 5 });
    expect(body.daily.find((d: { date: string }) => d.date === '2026-12-20').questions).toBe(6);
    expect(body.top[0]).toMatchObject({ userId: 'u1', count: 10 });
  });

  it('indique l’interrupteur coupé, l’absence de fournisseur et le droit SUPERADMIN', async () => {
    vi.stubEnv('GEMINI_API_KEY', '');
    asAdmin('SUPERADMIN');
    prismaMock.appSetting.findUnique.mockResolvedValue({ value: 'false' } as never);
    prismaMock.aiUsageDaily.findMany.mockResolvedValue([] as never);
    const body = await (await GET()).json();
    expect(body).toMatchObject({
      enabled: false,
      provider: null,
      canToggle: true,
      questionsToday: 0,
    });
  });

  it('n’expose ni clé ni texte d’échange', async () => {
    prismaMock.aiUsageDaily.findMany.mockResolvedValue([] as never);
    const text = JSON.stringify(await (await GET()).json());
    expect(text).not.toContain('"x"');
    expect(text).not.toMatch(/key|content/i);
  });
});

describe('PATCH /api/admin/assistant', () => {
  it('refuse sans CSRF', async () => {
    vi.mocked(verifyCsrf).mockReturnValueOnce(NextResponse.json({}, { status: 403 }));
    expect((await patch({ enabled: false })).status).toBe(403);
    expect(prismaMock.appSetting.upsert).not.toHaveBeenCalled();
  });

  it('exige SUPERADMIN', async () => {
    vi.mocked(requireAdmin).mockResolvedValueOnce(
      NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 }),
    );
    expect((await patch({ enabled: false })).status).toBe(403);
    expect(vi.mocked(requireAdmin)).toHaveBeenCalledWith('SUPERADMIN');
    expect(prismaMock.appSetting.upsert).not.toHaveBeenCalled();
  });

  it('refuse un corps invalide', async () => {
    asAdmin('SUPERADMIN');
    expect((await patch({ enabled: 'non' })).status).toBe(400);
    expect((await patch({ enabled: true, extra: 1 })).status).toBe(400);
  });

  it('coupe l’assistant et journalise avant → après', async () => {
    asAdmin('SUPERADMIN');
    const res = await patch({ enabled: false });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ enabled: false });
    expect(prismaMock.appSetting.upsert.mock.calls[0]![0]).toMatchObject({
      where: { key: 'assistant.enabled' },
      create: { value: 'false', updatedById: 'a1' },
      update: { value: 'false', updatedById: 'a1' },
    });
    expect(vi.mocked(logAdminAction).mock.calls[0]![1]).toMatchObject({
      actorId: 'a1',
      action: 'assistant.toggle',
      metadata: { before: { enabled: true }, after: { enabled: false } },
    });
  });
});
