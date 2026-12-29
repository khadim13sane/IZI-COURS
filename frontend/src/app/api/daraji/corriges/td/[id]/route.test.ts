// Corrigés de TD : servis par le serveur, Pass actif ou administrateur exigé.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));

import { requireAuth } from '@/lib/server/middleware';
import { TD_CORRIGES_GROUP } from '@/lib/server/corriges/td/index.generated';
import { GET } from './route';

const mockAuth = vi.mocked(requireAuth);
const TD_ID = Object.keys(TD_CORRIGES_GROUP).sort()[0] as string;

function call(id: string) {
  return GET(new NextRequest(`http://localhost:3000/api/daraji/corriges/td/${id}`), {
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

describe('GET /api/daraji/corriges/td/[id]', () => {
  it('a au moins un corrigé de TD généré', () => {
    expect(TD_ID).toBeTruthy();
  });

  it('refuse un invité (401) sans rien révéler', async () => {
    const res = await call(TD_ID);
    expect(res.status).toBe(401);
    expect(JSON.stringify(await res.json())).not.toContain('solutions');
  });

  it('refuse un compte sans Pass (403 PASS_REQUIRED)', async () => {
    signedIn();
    const res = await call(TD_ID);
    expect(res.status).toBe(403);
    expect((await res.json()).error).toBe('PASS_REQUIRED');
  });

  it('sert les corrigés avec un Pass actif, sans mise en cache', async () => {
    signedIn();
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    const res = await call(TD_ID);
    expect(res.status).toBe(200);
    expect(res.headers.get('Cache-Control')).toContain('no-store');
    const body = await res.json();
    expect(body.tdId).toBe(TD_ID);
    const keys = Object.keys(body.solutions);
    expect(keys.length).toBeGreaterThan(0);
    expect(keys.every((k) => /^[AB]\d+$/.test(k))).toBe(true);
  });

  it('sert aussi un administrateur sans abonnement', async () => {
    signedIn('admin1');
    prismaMock.user.findUnique.mockResolvedValue({ role: 'ADMIN' } as never);
    expect((await call(TD_ID)).status).toBe(200);
  });

  it('renvoie 404 pour un TD inconnu (Pass actif)', async () => {
    signedIn();
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    expect((await call('inconnu-xyz')).status).toBe(404);
  });

  it('rejette un identifiant dangereux ou hérité du prototype', async () => {
    signedIn();
    prismaMock.subscription.findFirst.mockResolvedValue({ id: 's1' } as never);
    for (const id of ['..%2F..%2Fetc', 'constructor', '__proto__', 'toString', 'A/B']) {
      expect((await call(id)).status, id).toBe(404);
    }
  });

  it('ne vérifie le Pass qu’après l’authentification, avant de révéler si le TD existe', async () => {
    signedIn();
    const res = await call('inconnu-xyz');
    expect(res.status).toBe(403);
  });
});
