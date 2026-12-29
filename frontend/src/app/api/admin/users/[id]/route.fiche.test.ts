// GET /api/admin/users/[id] — fiche élève : profil, activité, paiements.
import { prismaMock } from '@/test-utils/prisma-mock';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAdmin: vi.fn() }));
vi.mock('@/lib/server/middleware/rate-limit-by-userid', () => ({
  enforceAdminRateLimit: vi.fn(async () => null),
}));

import { requireAdmin } from '@/lib/server/middleware';
import { GET } from './route';

const call = (id = 'u1') =>
  GET(new NextRequest(`http://test/api/admin/users/${id}`), {
    params: Promise.resolve({ id }),
  });

beforeEach(() => {
  vi.mocked(requireAdmin).mockResolvedValue({
    user: { sub: 'a1', email: 'a@test.local' },
    admin: { id: 'a1', email: 'a@test.local', role: 'ADMIN' },
  });
  prismaMock.user.findUnique.mockResolvedValue({
    id: 'u1',
    email: 'u1@test.local',
    name: null,
    firstName: 'Awa',
    lastName: 'Diop',
    avatarUrl: null,
    role: 'USER',
    status: 'ACTIVE',
    emailVerifiedAt: null,
    createdAt: new Date('2026-05-01T00:00:00Z'),
    studentProfile: {
      school: 'Lycée Blaise Diagne',
      classId: 'tle',
      seriesLabel: 'S1',
      examGoal: 'Bac',
      xp: 420,
      kind: 'student',
    },
  } as never);
  prismaMock.lessonProgress.count.mockResolvedValue(12);
  prismaMock.tdProgress.findMany.mockResolvedValue([
    { completedExercises: [1, 2, 3] },
    { completedExercises: [1] },
  ] as never);
  prismaMock.dissertationProgress.count.mockResolvedValue(4);
  prismaMock.mockExamResult.count.mockResolvedValue(2);
  prismaMock.aiUsageDaily.aggregate.mockResolvedValue({ _sum: { messageCount: 37 } } as never);
  prismaMock.subscription.findMany.mockResolvedValue([
    {
      id: 's1',
      plan: 'QUARTERLY',
      status: 'ACTIVE',
      provider: 'moneriz',
      amountFcfa: 5000,
      durationDays: 90,
      currentPeriodEnd: new Date('2027-03-01T00:00:00Z'),
      createdAt: new Date('2026-12-01T00:00:00Z'),
      externalRef: 'pay_secret_ref',
    },
  ] as never);
});

describe('GET /api/admin/users/[id] — fiche', () => {
  it('renvoie le profil, l’activité chiffrée et les paiements', async () => {
    const body = (await (await call()).json()) as Record<string, any>;
    expect(body.user).toMatchObject({ id: 'u1', email: 'u1@test.local' });
    expect(body.profile).toMatchObject({ school: 'Lycée Blaise Diagne', classId: 'tle', xp: 420 });
    expect(body.activity).toEqual({
      lessonsCompleted: 12,
      tdStarted: 2,
      tdExercisesDone: 4,
      annalesUnlocked: 4,
      mockExams: 2,
      aiMessages30d: 37,
    });
    expect(body.payments).toHaveLength(1);
    expect(body.payments[0]).toMatchObject({
      plan: 'QUARTERLY',
      status: 'ACTIVE',
      amountFcfa: 5000,
      paid: true,
    });
  });

  it('n’expose ni la référence du prestataire ni le profil dans « user »', async () => {
    const body = (await (await call()).json()) as Record<string, any>;
    expect(JSON.stringify(body)).not.toContain('pay_secret_ref');
    expect(body.user).not.toHaveProperty('studentProfile');
  });

  it('un compte sans profil ni activité renvoie des zéros, pas une erreur', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 'u2',
      email: 'u2@test.local',
      role: 'USER',
      status: 'ACTIVE',
      createdAt: new Date(),
      studentProfile: null,
    } as never);
    prismaMock.lessonProgress.count.mockResolvedValue(0);
    prismaMock.tdProgress.findMany.mockResolvedValue([]);
    prismaMock.dissertationProgress.count.mockResolvedValue(0);
    prismaMock.mockExamResult.count.mockResolvedValue(0);
    prismaMock.aiUsageDaily.aggregate.mockResolvedValue({ _sum: { messageCount: null } } as never);
    prismaMock.subscription.findMany.mockResolvedValue([]);
    const body = (await (await call('u2')).json()) as Record<string, any>;
    expect(body.profile).toBeNull();
    expect(body.activity.aiMessages30d).toBe(0);
    expect(body.payments).toEqual([]);
  });

  it('un inconnu donne 404 sans requêter l’activité', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    const res = await call('x');
    expect(res.status).toBe(404);
    expect(prismaMock.lessonProgress.count).not.toHaveBeenCalled();
  });

  it('refuse un non-admin', async () => {
    vi.mocked(requireAdmin).mockResolvedValue(
      NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    );
    expect((await call()).status).toBe(403);
    expect(prismaMock.user.findUnique).not.toHaveBeenCalled();
  });
});
