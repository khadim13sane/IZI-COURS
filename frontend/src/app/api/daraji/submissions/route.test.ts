// Espace prof : seules les personnes qui ont créé le devoir (clé secrète du prof,
// ou compte qui l'a créé) lisent les noms et les notes. Le code seul, que
// connaissent tous les élèves, ne suffit pas.
import { createHash } from 'node:crypto';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ optionalAuth: vi.fn() }));

import { optionalAuth } from '@/lib/server/middleware';
import * as route from './route';

const mockOptional = vi.mocked(optionalAuth);
const KEY_A = 'k'.repeat(32);
const hash = (k: string) => createHash('sha256').update(k).digest('hex');

function post(body: unknown, csrf = true) {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (csrf) headers['x-csrf-token'] = 'daraji';
  return route.POST(
    new NextRequest('http://localhost:3000/api/daraji/submissions', {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    }),
  );
}

const ASSIGNMENTS = [
  { id: 'a1', code: 'dev-a1bc', teacherKeyHash: hash(KEY_A), teacherUserId: null },
  { id: 'a2', code: 'dev-z9yx', teacherKeyHash: hash('other'.repeat(8)), teacherUserId: 'prof1' },
];
const COPIES = [
  {
    studentName: 'Awa',
    score: 4,
    total: 5,
    missedQuestions: ['Q2'],
    submittedAt: new Date('2026-12-24T12:00:00Z'),
    assignmentId: 'a1',
  },
  {
    studentName: 'Moussa',
    score: 2,
    total: 5,
    missedQuestions: [],
    submittedAt: new Date('2026-12-24T11:00:00Z'),
    assignmentId: 'a1',
  },
  {
    studentName: 'Fatou',
    score: 5,
    total: 5,
    missedQuestions: [],
    submittedAt: new Date('2026-12-24T10:00:00Z'),
    assignmentId: 'a2',
  },
];

beforeEach(() => {
  mockOptional.mockReset();
  mockOptional.mockResolvedValue(null);
  prismaMock.teacherAssignment.findMany.mockResolvedValue(ASSIGNMENTS as never);
  prismaMock.assignmentSubmission.findMany.mockImplementation((async (args: {
    where: { assignmentId: { in: string[] } };
  }) => COPIES.filter((c) => args.where.assignmentId.in.includes(c.assignmentId))) as never);
});

describe('POST /api/daraji/submissions', () => {
  it('no longer answers a public GET by code', () => {
    expect((route as Record<string, unknown>).GET).toBeUndefined();
  });

  it('returns 403 without the CSRF header', async () => {
    expect((await post({ assignments: [] }, false)).status).toBe(403);
  });

  it('returns 400 for 51 assignments', async () => {
    const assignments = Array.from({ length: 51 }, (_, i) => ({
      code: `dev-${i}abcd`,
      key: KEY_A,
    }));
    expect((await post({ assignments })).status).toBe(400);
  });

  it('returns the copies of a devoir to the holder of its teacher key, newest first', async () => {
    const res = await post({ assignments: [{ code: 'dev-a1bc', key: KEY_A }] });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body['dev-a1bc'].map((s: { studentName: string }) => s.studentName)).toEqual([
      'Awa',
      'Moussa',
    ]);
    expect(body['dev-a1bc'][0]).toEqual({
      studentName: 'Awa',
      score: 4,
      total: 5,
      missedQuestions: ['Q2'],
      submittedAt: '2026-12-24T12:00:00.000Z',
    });
    expect(prismaMock.assignmentSubmission.findMany.mock.calls[0]![0]!.orderBy).toEqual({
      submittedAt: 'desc',
    });
  });

  it('never returns names or grades to someone who only knows the code (a student)', async () => {
    const res = await post({
      assignments: [{ code: 'dev-a1bc' }, { code: 'dev-z9yx', key: KEY_A }],
    });
    expect(await res.json()).toEqual({});
    expect(prismaMock.assignmentSubmission.findMany).not.toHaveBeenCalled();
  });

  it('returns the copies to the signed-in account that created the devoir, without key', async () => {
    mockOptional.mockResolvedValue({ user: { sub: 'prof1', email: 'prof@example.sn' } });
    const body = await (
      await post({ assignments: [{ code: 'dev-z9yx' }, { code: 'dev-a1bc' }] })
    ).json();
    expect(Object.keys(body)).toEqual(['dev-z9yx']);
    expect(body['dev-z9yx'][0].studentName).toBe('Fatou');
  });
});
