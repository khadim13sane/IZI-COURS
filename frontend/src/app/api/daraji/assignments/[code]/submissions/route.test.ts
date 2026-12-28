// Espace prof : dépôt d'une copie d'élève (invité accepté).
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/redis', () => ({ redis: null }));
vi.mock('@/lib/server/middleware', () => ({ optionalAuth: vi.fn() }));

import { optionalAuth } from '@/lib/server/middleware';
import { POST } from './route';

const mockOptional = vi.mocked(optionalAuth);

function post(code: string, body: unknown, ip: string, csrf = true) {
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    'x-forwarded-for': ip,
  };
  if (csrf) headers['x-csrf-token'] = 'daraji';
  return POST(
    new NextRequest(`http://localhost:3000/api/daraji/assignments/${code}/submissions`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    }),
    { params: Promise.resolve({ code }) },
  );
}

const COPY = {
  studentName: 'Awa Ndiaye',
  score: 3,
  total: 5,
  missedQuestions: ['Énoncer Thalès', 'Réciproque'],
};

beforeEach(() => {
  mockOptional.mockReset();
  mockOptional.mockResolvedValue(null);
  prismaMock.teacherAssignment.findUnique.mockResolvedValue({ id: 'a1' } as never);
  prismaMock.assignmentSubmission.create.mockResolvedValue({ id: 's1' } as never);
});

describe('POST /api/daraji/assignments/[code]/submissions', () => {
  it('returns 403 without the CSRF header', async () => {
    expect((await post('dev-lz3k9a8b', COPY, '10.1.0.1', false)).status).toBe(403);
  });

  it('records a guest copy and returns 201', async () => {
    const res = await post('dev-lz3k9a8b', COPY, '10.1.0.2');
    expect(res.status).toBe(201);
    expect(prismaMock.assignmentSubmission.create.mock.calls[0]![0].data).toMatchObject({
      assignmentId: 'a1',
      studentUserId: null,
      ...COPY,
    });
  });

  it('rejects score > total with 400', async () => {
    const res = await post('dev-lz3k9a8b', { ...COPY, score: 6 }, '10.1.0.3');
    expect(res.status).toBe(400);
    expect(prismaMock.assignmentSubmission.create).not.toHaveBeenCalled();
  });

  it('rejects a one-letter student name with 400', async () => {
    expect((await post('dev-lz3k9a8b', { ...COPY, studentName: 'A' }, '10.1.0.4')).status).toBe(
      400,
    );
  });

  it('returns 404 for an unknown assignment code', async () => {
    prismaMock.teacherAssignment.findUnique.mockResolvedValue(null);
    expect((await post('dev-inconnu', COPY, '10.1.0.5')).status).toBe(404);
  });

  it('returns 429 on the 61st copy from the same IP within the hour', async () => {
    for (let i = 0; i < 60; i += 1) {
      expect((await post('dev-lz3k9a8b', COPY, '10.8.8.8')).status).toBe(201);
    }
    expect((await post('dev-lz3k9a8b', COPY, '10.8.8.8')).status).toBe(429);
  });
});
