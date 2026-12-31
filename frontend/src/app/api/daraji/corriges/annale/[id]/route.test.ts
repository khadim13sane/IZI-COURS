// Corrigés des annales payantes : servis par le serveur, Pass actif ou administrateur exigé.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));

import { requireAuth } from '@/lib/server/middleware';
import { GET } from './route';

const mockAuth = vi.mocked(requireAuth);

const CORRIGES_DIR = join(process.cwd(), 'src/lib/server/corriges/annales');
const PAID_ID = readdirSync(CORRIGES_DIR)
  .filter((f) => f.endsWith('.json'))
  .map((f) => f.replace(/\.json$/, ''))
  .sort()[0] as string;

function call(id: string) {
  return GET(new NextRequest(`http://localhost:3000/api/daraji/corriges/annale/${id}`), {
    params: Promise.resolve({ id }),
  });
}

function signedIn(sub = 'u1') {
  mockAuth.mockResolvedValue({ user: { sub, email: 'eleve@example.sn' } } as never);
}

beforeEach(() => {
  mockAuth.mockReset();
  mockAuth.mockResolvedValue(NextResponse.json({ error: 'Missing token' }, { status: 401 }));
  prismaMock.subscription.findFirst.mockResolvedValue(null);
  prismaMock.user.findUnique.mockResolvedValue({ role: 'USER' } as never);
});

describe('GET /api/daraji/corriges/annale/[id]', () => {
  it('a au moins un corrigé payant généré', () => {
    expect(PAID_ID).toBeTruthy();
  });

  it('refuse un invité (401) sans rien révéler', async () => {
    const res = await call(PAID_ID);
    expect(res.status).toBe(401);
    expect(JSON.stringify(await res.json())).not.toContain('exercises');
  });

  it('refuse un compte sans Pass (403 PASS_REQUIRED)', async () => {
    signedIn();
    const res = await call(PAID_ID);
    expect(res.status).toBe(403);
    expect((await res.json()).error).toBe('PASS_REQUIRED');
  });

  it('sert les corrigés avec un Pass actif, sans mise en cache', async () => {
    signedIn();
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    const res = await call(PAID_ID);
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toMatch(/no-store/);
    const body = await res.json();
    const onDisk = JSON.parse(readFileSync(join(CORRIGES_DIR, `${PAID_ID}.json`), 'utf8'));
    expect(body.paperId).toBe(PAID_ID);
    expect(body.exercises).toEqual(onDisk.exercises);
    expect(body.meta).toEqual(onDisk.meta);
  });

  it('vérifie le Pass côté base : période en cours et statut ACTIVE', async () => {
    signedIn('u42');
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    await call(PAID_ID);
    const arg = prismaMock.subscription.findFirst.mock.calls[0]?.[0] as {
      where: { userId: string; status: string; currentPeriodEnd: { gt: Date } };
    };
    expect(arg.where.userId).toBe('u42');
    expect(arg.where.status).toBe('ACTIVE');
    expect(arg.where.currentPeriodEnd.gt).toBeInstanceOf(Date);
  });

  it('sert un administrateur sans Pass', async () => {
    signedIn();
    prismaMock.user.findUnique.mockResolvedValue({ role: 'ADMIN' } as never);
    expect((await call(PAID_ID)).status).toBe(200);
  });

  it('répond 404 pour un identifiant inconnu, après le contrôle d’accès', async () => {
    signedIn();
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    expect((await call('inconnu')).status).toBe(404);
  });

  it('ne révèle pas si un identifiant existe à un compte sans Pass', async () => {
    signedIn();
    expect((await call('inconnu')).status).toBe(403);
  });

  it('rejette un identifiant qui tente de sortir du dossier', async () => {
    signedIn();
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    for (const bad of ['../../../env', '..%2F..', 'a/b', 'index.generated']) {
      expect((await call(bad)).status).toBe(404);
    }
  });
});
