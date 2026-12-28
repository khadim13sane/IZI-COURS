import { describe, it, expect, beforeEach, afterEach, vi, type Mock } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/cron/auth', () => ({ verifyCronSecret: vi.fn(() => null) }));
vi.mock('@/lib/server/leader-lease', () => ({
  withLease: vi.fn(async (_r: unknown, _n: string, _t: number, fn: () => Promise<void>) => fn()),
}));
vi.mock('@/lib/server/redis', () => ({ redis: null }));
vi.mock('@/lib/server/prisma', () => ({ prisma: {} }));

const sendMock = vi.fn();
vi.mock('@/lib/server/daraji/pass-reminders', () => ({ sendPassExpiryReminders: sendMock }));
const scheduleMock = vi.fn();
vi.mock('@/lib/server/email-delivery', () => ({ scheduleEmailDelivery: scheduleMock }));

beforeEach(() => {
  sendMock.mockReset();
  scheduleMock.mockReset();
});
afterEach(() => vi.clearAllMocks());

function makeReq(): NextRequest {
  return new NextRequest('http://localhost/api/cron/pass-reminders', {
    method: 'POST',
    headers: { authorization: 'Bearer test-secret' },
  });
}

describe('POST /api/cron/pass-reminders', () => {
  it('returns 401 when the cron secret is wrong', async () => {
    const { verifyCronSecret } = await import('@/lib/server/cron/auth');
    (verifyCronSecret as Mock).mockReturnValueOnce(
      NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 }),
    );
    const { POST } = await import('./route');
    const res = await POST(makeReq());
    expect(res.status).toBe(401);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('sends the reminders and delivers the emails right away', async () => {
    sendMock.mockResolvedValueOnce({ sent: 2, skipped: 1, failed: 0 });
    const { POST } = await import('./route');
    const res = await POST(makeReq());
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, sent: 2, skipped: 1, failed: 0 });
    expect(scheduleMock).toHaveBeenCalledTimes(1);
  });

  it('does not schedule delivery when nothing was sent', async () => {
    sendMock.mockResolvedValueOnce({ sent: 0, skipped: 0, failed: 0 });
    const { POST } = await import('./route');
    await POST(makeReq());
    expect(scheduleMock).not.toHaveBeenCalled();
  });
});
