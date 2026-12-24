// GET /api/daraji/session — identité, Pass actif et options pour le client Daraji.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ optionalAuth: vi.fn() }));

import { optionalAuth } from '@/lib/server/middleware';
import { GET } from './route';

const mockAuth = vi.mocked(optionalAuth);
const req = () => new NextRequest('http://localhost:3000/api/daraji/session');
const USER = {
  id: 'u1',
  email: 'eleve@example.sn',
  firstName: 'Awa',
  lastName: 'Diop',
  role: 'USER',
};

beforeEach(() => {
  mockAuth.mockReset();
  delete process.env.GEMINI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  delete process.env.MONEROO_SECRET_KEY;
});
afterEach(() => vi.useRealTimers());

describe('GET /api/daraji/session', () => {
  it('returns user null and pass null for a guest', async () => {
    mockAuth.mockResolvedValue(null);
    const res = await GET(req());
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.user).toBeNull();
    expect(body.pass).toBeNull();
    expect(res.headers.get('cache-control')).toContain('no-store');
  });

  it('returns the user and pass null when there is no active subscription', async () => {
    mockAuth.mockResolvedValue({ user: { sub: 'u1', email: USER.email } });
    prismaMock.user.findUnique.mockResolvedValue(USER as never);
    prismaMock.subscription.findFirst.mockResolvedValue(null);

    const body = await (await GET(req())).json();
    expect(body.user).toEqual(USER);
    expect(body.pass).toBeNull();
  });

  it('uses the first word of the Google name when firstName is empty', async () => {
    mockAuth.mockResolvedValue({ user: { sub: 'u1', email: USER.email } });
    prismaMock.user.findUnique.mockResolvedValue({
      ...USER,
      firstName: null,
      lastName: null,
      name: 'Khadim Sane',
    } as never);
    prismaMock.subscription.findFirst.mockResolvedValue(null);

    const body = await (await GET(req())).json();
    expect(body.user).toEqual({ ...USER, firstName: 'Khadim', lastName: null });
  });

  it('only asks for ACTIVE subscriptions whose period has not ended', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-24T10:00:00Z'));
    mockAuth.mockResolvedValue({ user: { sub: 'u1', email: USER.email } });
    prismaMock.user.findUnique.mockResolvedValue(USER as never);
    prismaMock.subscription.findFirst.mockResolvedValue(null);

    await GET(req());
    const where = prismaMock.subscription.findFirst.mock.calls[0]?.[0]?.where;
    expect(where).toEqual({
      userId: 'u1',
      status: 'ACTIVE',
      currentPeriodEnd: { gt: new Date('2026-12-24T10:00:00Z') },
    });
  });

  it('returns the active pass with plan, status and expiresAt', async () => {
    mockAuth.mockResolvedValue({ user: { sub: 'u1', email: USER.email } });
    prismaMock.user.findUnique.mockResolvedValue(USER as never);
    prismaMock.subscription.findFirst.mockResolvedValue({
      plan: 'MONTHLY',
      status: 'ACTIVE',
      currentPeriodEnd: new Date('2027-01-23T00:00:00Z'),
    } as never);

    const body = await (await GET(req())).json();
    expect(body.pass).toEqual({ plan: 'MONTHLY', status: 'ACTIVE', expiresAt: '2027-01-23T00:00:00.000Z' });
  });

  it('treats a deleted account as a guest', async () => {
    mockAuth.mockResolvedValue({ user: { sub: 'gone', email: 'x@y.z' } });
    prismaMock.user.findUnique.mockResolvedValue(null);
    const body = await (await GET(req())).json();
    expect(body.user).toBeNull();
    expect(body.pass).toBeNull();
  });

  it('reports aiEnabled and paymentsEnabled from the server keys', async () => {
    mockAuth.mockResolvedValue(null);
    expect((await (await GET(req())).json()).features).toEqual({ aiEnabled: false, paymentsEnabled: false });

    process.env.GEMINI_API_KEY = 'k';
    process.env.MONEROO_SECRET_KEY = 'k';
    expect((await (await GET(req())).json()).features).toEqual({ aiEnabled: true, paymentsEnabled: true });
  });
});
