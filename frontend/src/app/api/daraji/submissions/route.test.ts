// Espace prof : copies reçues pour une liste de codes de devoirs.
import { describe, expect, it } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';
import { GET } from './route';

function get(codes: string) {
  return GET(new NextRequest(`http://localhost:3000/api/daraji/submissions?codes=${encodeURIComponent(codes)}`));
}

describe('GET /api/daraji/submissions', () => {
  it('returns 400 for 51 codes', async () => {
    const codes = Array.from({ length: 51 }, (_, i) => `dev-${i}abcd`).join(',');
    expect((await get(codes)).status).toBe(400);
    expect(prismaMock.assignmentSubmission.findMany).not.toHaveBeenCalled();
  });

  it('returns {} without querying when no code is given', async () => {
    const res = await get('');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({});
    expect(prismaMock.assignmentSubmission.findMany).not.toHaveBeenCalled();
  });

  it('groups copies by code, newest first', async () => {
    prismaMock.assignmentSubmission.findMany.mockResolvedValue([
      { studentName: 'Awa', score: 4, total: 5, missedQuestions: ['Q2'], submittedAt: new Date('2026-12-24T12:00:00Z'), assignment: { code: 'dev-a1bc' } },
      { studentName: 'Moussa', score: 2, total: 5, missedQuestions: [], submittedAt: new Date('2026-12-24T11:00:00Z'), assignment: { code: 'dev-a1bc' } },
      { studentName: 'Fatou', score: 5, total: 5, missedQuestions: [], submittedAt: new Date('2026-12-24T10:00:00Z'), assignment: { code: 'dev-z9yx' } },
    ] as never);
    const res = await get('dev-a1bc, dev-z9yx ,dev-a1bc');
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body['dev-a1bc'].map((s: { studentName: string }) => s.studentName)).toEqual(['Awa', 'Moussa']);
    expect(body['dev-z9yx'][0]).toMatchObject({ studentName: 'Fatou', score: 5, total: 5, missedQuestions: [] });
    const args = prismaMock.assignmentSubmission.findMany.mock.calls[0]![0]!;
    expect(args.where).toEqual({ assignment: { code: { in: ['dev-a1bc', 'dev-z9yx'] } } });
    expect(args.orderBy).toEqual({ submittedAt: 'desc' });
  });
});
