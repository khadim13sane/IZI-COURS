// POST /api/admin/email-queue/[id]/retry — relance d'un email abandonné.
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/auth', () => ({ verifyCsrf: vi.fn(() => null) }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));
vi.mock('@/lib/server/admin/audit', () => ({ logAdminAction: vi.fn(async () => undefined) }));
vi.mock('@/lib/server/queues/email-queue-singleton', () => ({ getEmailQueue: vi.fn() }));
vi.mock('@/lib/server/email-delivery', () => ({ scheduleEmailDelivery: vi.fn() }));

import { requireAdmin } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { logAdminAction } from '@/lib/server/admin/audit';
import { getEmailQueue } from '@/lib/server/queues/email-queue-singleton';
import { POST } from './route';

const push = vi.fn(async () => 'job');
const call = () =>
  POST(new NextRequest('http://test/x', { method: 'POST' }), {
    params: Promise.resolve({ id: 'e1' }),
  });

beforeEach(() => {
  push.mockClear();
  vi.mocked(logAdminAction).mockClear();
  vi.mocked(verifyCsrf).mockReturnValue(null);
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'a@test.local' },
    admin: { id: 'a1', email: 'a@test.local', role: 'ADMIN' },
  });
  vi.mocked(getEmailQueue).mockReturnValue({ push } as never);
  prismaMock.emailJob.updateMany.mockResolvedValue({ count: 1 } as never);
});

describe('POST /api/admin/email-queue/[id]/retry', () => {
  it('refuse sans CSRF ni rôle admin', async () => {
    vi.mocked(verifyCsrf).mockReturnValueOnce(NextResponse.json({}, { status: 403 }));
    expect((await call()).status).toBe(403);
    vi.mocked(requireAdmin).mockResolvedValueOnce(NextResponse.json({}, { status: 403 }));
    expect((await call()).status).toBe(403);
    expect(push).not.toHaveBeenCalled();
  });

  it('503 si l’envoi d’emails n’est pas configuré, sans toucher à la ligne', async () => {
    vi.mocked(getEmailQueue).mockReturnValue(null);
    const res = await call();
    expect(res.status).toBe(503);
    expect((await res.json()).error).toBe('EMAIL_NOT_CONFIGURED');
    expect(prismaMock.emailJob.updateMany).not.toHaveBeenCalled();
  });

  it('ne relance que les emails DEAD, de façon atomique', async () => {
    await call();
    expect(prismaMock.emailJob.updateMany.mock.calls[0]![0]).toMatchObject({
      where: { id: 'e1', status: 'DEAD' },
      data: { status: 'PENDING', attempts: 0, lastError: null },
    });
  });

  it('remet en file et journalise sans l’adresse du destinataire', async () => {
    const res = await call();
    expect(res.status).toBe(200);
    expect(push).toHaveBeenCalledWith({ emailJobId: 'e1' });
    const logged = vi.mocked(logAdminAction).mock.calls[0]![1];
    expect(logged).toMatchObject({ action: 'email.retry', targetType: 'EmailJob', targetId: 'e1' });
    expect(JSON.stringify(logged)).not.toContain('@');
  });

  it('409 si l’email n’est pas abandonné, 404 s’il n’existe pas', async () => {
    prismaMock.emailJob.updateMany.mockResolvedValue({ count: 0 } as never);
    prismaMock.emailJob.findUnique.mockResolvedValue({ status: 'SENT' } as never);
    expect((await call()).status).toBe(409);
    prismaMock.emailJob.findUnique.mockResolvedValue(null);
    expect((await call()).status).toBe(404);
    expect(push).not.toHaveBeenCalled();
  });
});
