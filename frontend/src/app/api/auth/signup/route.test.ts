// AUTH-01 — POST /api/auth/signup tests.
// Pattern: D-25 mock Prisma + module-level vi.mock (Pitfall 11).
// prismaMock import MUST come first so the vi.mock auto-hoists above route imports.
import { prismaMock } from '@/test-utils/prisma-mock';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';

// Outbox + dummy-bcrypt mocks installed at module level so they hoist above
// the route's imports.
vi.mock('@/lib/server/outbox', () => ({
  enqueueOutbox: vi.fn().mockResolvedValue({ id: 'outbox-1' }),
}));
vi.mock('@/lib/server/auth/dummy-bcrypt', () => ({
  dummyBcryptCompare: vi.fn().mockResolvedValue(undefined),
}));
vi.mock('@/lib/server/auth/hibp', () => ({
  isPwned: vi.fn().mockResolvedValue(false),
}));
vi.mock('@/lib/server/email-delivery', () => ({ scheduleEmailDelivery: vi.fn() }));

import { POST } from './route';
import { scheduleEmailDelivery } from '@/lib/server/email-delivery';
import { dummyBcryptCompare } from '@/lib/server/auth/dummy-bcrypt';
import { isPwned } from '@/lib/server/auth/hibp';
import { enqueueOutbox } from '@/lib/server/outbox';
import { verifyPassword } from '@/lib/server/auth';

function makeReq(body: unknown): NextRequest {
  // Build init inline so optional fields (body) aren't typed as `T | undefined`,
  // which trips Next.js's RequestInit under exactOptionalPropertyTypes.
  return body === undefined
    ? new NextRequest('http://test/api/auth/signup', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
      })
    : new NextRequest('http://test/api/auth/signup', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
}

beforeEach(() => {
  vi.clearAllMocks();
  // Default $transaction passes the prismaMock as `tx` so writes within the
  // callback hit the same mocks as the outer client (mockDeep proxies them).
  prismaMock.$transaction.mockImplementation((cb: unknown) => {
    if (typeof cb === 'function') {
      return (cb as (tx: typeof prismaMock) => unknown)(prismaMock) as Promise<unknown>;
    }
    return Promise.resolve(cb);
  });
});

describe('POST /api/auth/signup', () => {
  it('creates a new user, code, and outbox event for genuinely new emails', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    prismaMock.user.create.mockResolvedValue({ id: 'u-new' } as never);
    prismaMock.verificationCode.create.mockResolvedValue({} as never);

    const res = await POST(
      makeReq({ email: 'new@example.com', password: 'a-strong-passphrase', classId: '3eme' }),
    );
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body).toEqual({ ok: true });

    expect(prismaMock.user.create).toHaveBeenCalledTimes(1);
    expect(prismaMock.verificationCode.create).toHaveBeenCalledTimes(1);
    const codeArg = prismaMock.verificationCode.create.mock.calls[0]?.[0];
    expect(codeArg?.data?.type).toBe('EMAIL_VERIFY');

    expect(enqueueOutbox).toHaveBeenCalledTimes(1);
    const outboxArg = (enqueueOutbox as unknown as ReturnType<typeof vi.fn>).mock.calls[0]?.[1];
    expect(outboxArg?.kind).toBe('email.verification_code');
    expect(outboxArg?.payload?.to).toBe('new@example.com');
    // Code envoyé tout de suite, sans attendre la tâche automatique quotidienne.
    expect(scheduleEmailDelivery).toHaveBeenCalledTimes(1);
  });

  it('enregistre la classe choisie sur le profil du nouvel élève', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    prismaMock.user.create.mockResolvedValue({ id: 'u-new' } as never);
    const res = await POST(
      makeReq({
        email: 'tle@example.com',
        password: 'a-strong-passphrase',
        classId: 'terminale',
        seriesId: 'S2',
      }),
    );
    expect(res.status).toBe(201);
    expect(prismaMock.studentProfile.create).toHaveBeenCalledWith({
      data: { userId: 'u-new', classId: 'terminale', seriesId: 'S2', seriesLabel: 'Tle S2' },
    });
  });

  it.each([
    ['classe absente', { email: 'a@example.com', password: 'a-strong-passphrase' }],
    [
      'classe inconnue',
      { email: 'a@example.com', password: 'a-strong-passphrase', classId: 'cm2' },
    ],
    [
      'Terminale sans série',
      { email: 'a@example.com', password: 'a-strong-passphrase', classId: 'terminale' },
    ],
    [
      'série au collège',
      { email: 'a@example.com', password: 'a-strong-passphrase', classId: '3eme', seriesId: 'S1' },
    ],
    [
      'série inconnue',
      {
        email: 'a@example.com',
        password: 'a-strong-passphrase',
        classId: 'terminale',
        seriesId: 'Z',
      },
    ],
  ])('refuse une inscription sans classe valide (%s)', async (_label, body) => {
    const res = await POST(makeReq(body));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toBe('VALIDATION_FAILED');
    expect(prismaMock.user.create).not.toHaveBeenCalled();
  });

  it('returns identical 201 + dummy-bcrypts on existing verified email, and tells its owner by email', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 'u-existing',
      email: 'existing@example.com',
      emailVerifiedAt: new Date('2026-12-01T00:00:00Z'),
    } as never);

    const res = await POST(
      makeReq({ email: 'existing@example.com', password: 'a-strong-passphrase', classId: '3eme' }),
    );
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true });

    expect(dummyBcryptCompare).toHaveBeenCalledTimes(1);
    expect(prismaMock.user.create).not.toHaveBeenCalled();
    expect(prismaMock.verificationCode.create).not.toHaveBeenCalled();
    expect(enqueueOutbox).toHaveBeenCalledTimes(1);
    expect(vi.mocked(enqueueOutbox).mock.calls[0]?.[1]).toEqual({
      kind: 'email.account_exists',
      payload: { to: 'existing@example.com' },
    });
    expect(scheduleEmailDelivery).toHaveBeenCalledTimes(1);
  });

  it('re-issues a verification code when the existing account is not verified yet', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 'u-pending',
      email: 'pending@example.com',
      emailVerifiedAt: null,
    } as never);
    prismaMock.verificationCode.create.mockResolvedValue({} as never);

    const res = await POST(
      makeReq({ email: 'pending@example.com', password: 'a-strong-passphrase', classId: '3eme' }),
    );
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true });

    expect(prismaMock.user.create).not.toHaveBeenCalled();
    const codeArg = prismaMock.verificationCode.create.mock.calls[0]?.[0];
    expect(codeArg?.data).toMatchObject({ userId: 'u-pending', type: 'EMAIL_VERIFY' });
    expect(vi.mocked(enqueueOutbox).mock.calls[0]?.[1]).toMatchObject({
      kind: 'email.verification_code',
      payload: { to: 'pending@example.com' },
    });
    expect(scheduleEmailDelivery).toHaveBeenCalledTimes(1);
  });

  it('replaces the password of a never-verified account, so an earlier stranger cannot keep a way in', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 'u-pending',
      email: 'pending@example.com',
      emailVerifiedAt: null,
    } as never);
    prismaMock.verificationCode.create.mockResolvedValue({} as never);
    prismaMock.user.update.mockResolvedValue({} as never);

    await POST(
      makeReq({
        email: 'pending@example.com',
        password: 'the-real-owner-passphrase',
        classId: '3eme',
      }),
    );

    expect(prismaMock.user.update).toHaveBeenCalledTimes(1);
    const arg = prismaMock.user.update.mock.calls[0]![0];
    expect(arg.where).toEqual({ id: 'u-pending' });
    const data = arg.data as { passwordHash: string; tokenVersion: unknown };
    expect(typeof data.passwordHash).toBe('string');
    expect(data.passwordHash).not.toContain('the-real-owner-passphrase');
    expect(await verifyPassword('the-real-owner-passphrase', data.passwordHash)).toBe(true);
    expect(data.tokenVersion).toEqual({ increment: 1 });
  });

  it('never changes the password of an already verified account', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 'u-existing',
      email: 'existing@example.com',
      emailVerifiedAt: new Date('2026-12-01T00:00:00Z'),
    } as never);
    await POST(
      makeReq({ email: 'existing@example.com', password: 'a-strong-passphrase', classId: '3eme' }),
    );
    expect(prismaMock.user.update).not.toHaveBeenCalled();
  });

  it('rejects banned passwords with PASSWORD_BANNED before user lookup', async () => {
    const res = await POST(
      makeReq({ email: 'foo@example.com', password: 'password', classId: '3eme' }),
    );
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBe('PASSWORD_BANNED');
    expect(prismaMock.user.findUnique).not.toHaveBeenCalled();
  });

  it('rejects too-short passwords with PASSWORD_TOO_SHORT', async () => {
    const res = await POST(
      makeReq({ email: 'foo@example.com', password: 'short', classId: '3eme' }),
    );
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBe('PASSWORD_TOO_SHORT');
    expect(body.message).toContain('10');
    expect(prismaMock.user.findUnique).not.toHaveBeenCalled();
  });

  it('returns VALIDATION_FAILED for malformed email', async () => {
    const res = await POST(
      makeReq({ email: 'not-an-email', password: 'a-strong-passphrase', classId: '3eme' }),
    );
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBe('VALIDATION_FAILED');
    expect(Array.isArray(body.issues)).toBe(true);
  });

  it('returns 429 TOO_MANY_SIGNUP_ATTEMPTS when the per-email limit is hit', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    prismaMock.user.create.mockResolvedValue({ id: 'u-rate' } as never);
    prismaMock.verificationCode.create.mockResolvedValue({} as never);

    const calls = await Promise.all(
      Array.from({ length: 6 }, () =>
        POST(
          makeReq({
            email: 'rate-target@example.com',
            password: 'a-strong-passphrase',
            classId: '3eme',
          }),
        ),
      ),
    );
    const statuses = calls.map((r) => r.status);
    expect(statuses.filter((s) => s === 429).length).toBeGreaterThanOrEqual(1);
    const limited = calls.find((r) => r.status === 429)!;
    const body = await limited.json();
    expect(body.error).toBe('TOO_MANY_SIGNUP_ATTEMPTS');
  });

  it('rejects pwned passwords with PASSWORD_PWNED when PASSWORD_HIBP_CHECK=1', async () => {
    vi.stubEnv('PASSWORD_HIBP_CHECK', '1');
    (isPwned as unknown as ReturnType<typeof vi.fn>).mockResolvedValueOnce(true);
    try {
      const res = await POST(
        makeReq({
          email: 'hibp@example.com',
          password: 'a-very-unique-passphrase-1234',
          classId: '3eme',
        }),
      );
      expect(res.status).toBe(400);
      const body = await res.json();
      expect(body.error).toBe('PASSWORD_PWNED');
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("source exports runtime = 'nodejs' (Phase 0 guard)", () => {
    const src = fs.readFileSync(path.join(__dirname, 'route.ts'), 'utf8');
    expect(src).toMatch(/export\s+const\s+runtime\s*=\s*['"]nodejs['"]/);
  });
});
