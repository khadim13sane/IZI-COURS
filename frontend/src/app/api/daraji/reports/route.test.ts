// POST /api/daraji/reports — un élève signale une erreur dans un contenu.
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));
vi.mock('@/lib/server/auth', () => ({ verifyCsrf: vi.fn(() => null) }));

import { requireAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { POST } from './route';

const post = (body: unknown) =>
  POST(
    new NextRequest('http://test/api/daraji/reports', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
  );

const valid = {
  kind: 'lesson',
  targetId: '3eme-maths-01',
  targetLabel: 'Calcul littéral',
  message: 'La correction de l’exercice 2 donne 12 au lieu de 14.',
};

beforeEach(() => {
  vi.mocked(verifyCsrf).mockReturnValue(null);
  vi.mocked(requireAuth).mockResolvedValue({ user: { sub: 'u1', email: 'e@test.local' } } as never);
  prismaMock.contentReport.count.mockResolvedValue(0 as never);
  prismaMock.contentReport.create.mockResolvedValue({ id: 'r1' } as never);
});

describe('POST /api/daraji/reports', () => {
  it('refuse un invité', async () => {
    vi.mocked(requireAuth).mockResolvedValueOnce(
      NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 }),
    );
    expect((await post(valid)).status).toBe(401);
    expect(prismaMock.contentReport.create).not.toHaveBeenCalled();
  });

  it('refuse sans jeton CSRF', async () => {
    vi.mocked(verifyCsrf).mockReturnValueOnce(
      NextResponse.json({ error: 'CSRF' }, { status: 403 }),
    );
    expect((await post(valid)).status).toBe(403);
    expect(prismaMock.contentReport.create).not.toHaveBeenCalled();
  });

  it('enregistre le signalement au nom de l’élève connecté, statut Nouveau', async () => {
    const res = await post(valid);
    expect(res.status).toBe(201);
    expect(prismaMock.contentReport.create.mock.calls[0]![0]!.data).toMatchObject({
      userId: 'u1',
      kind: 'lesson',
      targetId: '3eme-maths-01',
      message: valid.message,
    });
  });

  it('ignore un statut ou une priorité envoyés par le navigateur', async () => {
    await post({ ...valid, status: 'FIXED', priority: 'HIGH', userId: 'autre' });
    const data = prismaMock.contentReport.create.mock.calls[0]![0]!.data as Record<string, unknown>;
    expect(data.status).toBeUndefined();
    expect(data.priority).toBeUndefined();
    expect(data.userId).toBe('u1');
  });

  it.each([
    ['type inconnu', { ...valid, kind: 'autre-chose' }],
    ['message trop court', { ...valid, message: 'bof' }],
    ['message trop long', { ...valid, message: 'x'.repeat(1001) }],
    ['cible vide', { ...valid, targetId: '' }],
  ])('refuse : %s', async (_name, body) => {
    expect((await post(body)).status).toBe(400);
    expect(prismaMock.contentReport.create).not.toHaveBeenCalled();
  });

  it('limite à 10 signalements par élève et par 24 h', async () => {
    prismaMock.contentReport.count.mockResolvedValueOnce(10 as never);
    const res = await post(valid);
    expect(res.status).toBe(429);
    expect(prismaMock.contentReport.create).not.toHaveBeenCalled();
  });
});
