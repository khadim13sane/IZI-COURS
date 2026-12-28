// POST /api/auth/resend-verification — nouveau code envoyé tout de suite.
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/redis', () => ({
  redis: { incr: vi.fn().mockResolvedValue(1), expire: vi.fn().mockResolvedValue(1) },
}));
vi.mock('@/lib/server/outbox', () => ({
  enqueueOutbox: vi.fn().mockResolvedValue({ id: 'outbox-1' }),
}));
vi.mock('@/lib/server/email-delivery', () => ({ scheduleEmailDelivery: vi.fn() }));

import { POST } from './route';
import { enqueueOutbox } from '@/lib/server/outbox';
import { scheduleEmailDelivery } from '@/lib/server/email-delivery';

function makeReq(email: string) {
  return new NextRequest('http://test/api/auth/resend-verification', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email }),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  prismaMock.$transaction.mockImplementation(
    (cb: unknown) => (cb as (tx: typeof prismaMock) => unknown)(prismaMock) as Promise<unknown>,
  );
});

describe('POST /api/auth/resend-verification', () => {
  it('re-issues a code to an unverified user and delivers it right away', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 'u1',
      email: 'eleve@example.sn',
      emailVerifiedAt: null,
    } as never);
    const res = await POST(makeReq('eleve@example.sn'));
    expect(res.status).toBe(200);
    expect(enqueueOutbox).toHaveBeenCalledTimes(1);
    expect(scheduleEmailDelivery).toHaveBeenCalledTimes(1);
  });

  it('answers 200 without sending anything for an unknown email', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    const res = await POST(makeReq('inconnu@example.sn'));
    expect(res.status).toBe(200);
    expect(enqueueOutbox).not.toHaveBeenCalled();
    expect(scheduleEmailDelivery).not.toHaveBeenCalled();
  });
});
