// GET /api/daraji/admin/stats — compteurs du tableau de bord admin de Daraji.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));

import { requireAdmin } from '@/lib/server/middleware';
import { GET } from './route';

const mockAdmin = vi.mocked(requireAdmin);
const req = () => new NextRequest('http://localhost:3000/api/daraji/admin/stats');

beforeEach(() => {
  mockAdmin.mockReset();
  mockAdmin.mockResolvedValue({
    user: { sub: 'a1', email: 'admin@example.sn' },
    admin: { id: 'a1', email: 'admin@example.sn', role: 'SUPERADMIN' },
  });
});

describe('GET /api/daraji/admin/stats', () => {
  it('returns 403 for a non-admin account', async () => {
    mockAdmin.mockResolvedValue(NextResponse.json({ error: 'ADMIN_REQUIRED' }, { status: 403 }));
    expect((await GET(req())).status).toBe(403);
    expect(prismaMock.user.count).not.toHaveBeenCalled();
  });

  it('returns the five counters for an admin', async () => {
    prismaMock.featuredItem.count.mockResolvedValue(3);
    prismaMock.teacherAssignment.count.mockResolvedValue(7);
    prismaMock.assignmentSubmission.count.mockResolvedValue(42);
    prismaMock.user.count.mockResolvedValue(120);
    prismaMock.subscription.findMany.mockResolvedValue(
      Array.from({ length: 9 }, (_, i) => ({ userId: `u${i}` })) as never,
    );
    const res = await GET(req());
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      featuredCount: 3,
      assignmentsCount: 7,
      submissionsCount: 42,
      usersCount: 120,
      activePassCount: 9,
    });
    expect(prismaMock.featuredItem.count).toHaveBeenCalledWith({ where: { isActive: true } });
  });

  it('compte les Pass actifs comme la vue d’ensemble : élèves distincts, admins exclus', async () => {
    prismaMock.featuredItem.count.mockResolvedValue(0);
    prismaMock.teacherAssignment.count.mockResolvedValue(0);
    prismaMock.assignmentSubmission.count.mockResolvedValue(0);
    prismaMock.user.count.mockResolvedValue(0);
    prismaMock.subscription.findMany.mockResolvedValue([] as never);
    await GET(req());
    const args = prismaMock.subscription.findMany.mock.calls[0]![0]!;
    expect(args.where).toMatchObject({
      status: 'ACTIVE',
      currentPeriodEnd: { gt: expect.any(Date) },
      user: { role: 'USER' },
    });
    expect(args.distinct).toEqual(['userId']);
  });
});
