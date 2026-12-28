// Espace prof : création d'un devoir (invité accepté).
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';
import { Prisma } from '@prisma/client';

vi.mock('@/lib/server/redis', () => ({ redis: null }));
vi.mock('@/lib/server/middleware', () => ({ optionalAuth: vi.fn() }));

import { optionalAuth } from '@/lib/server/middleware';
import { POST } from './route';

const mockOptional = vi.mocked(optionalAuth);

function postReq(body: unknown, ip: string, csrf = true) {
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    'x-forwarded-for': ip,
  };
  if (csrf) headers['x-csrf-token'] = 'daraji';
  return new NextRequest('http://localhost:3000/api/daraji/assignments', {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
}

const ASSIGNMENT = {
  code: 'dev-lz3k9a8b',
  teacherName: 'M. Diop',
  className: '3e B',
  classId: '3eme',
  subjectId: 'mathematiques',
  lessonIds: ['3eme-maths-07-thales'],
  questionCount: 5,
  dueDate: '2027-01-10',
};

beforeEach(() => {
  mockOptional.mockReset();
  mockOptional.mockResolvedValue(null);
  prismaMock.teacherAssignment.create.mockResolvedValue({ id: 'a1', ...ASSIGNMENT } as never);
});

describe('POST /api/daraji/assignments', () => {
  it('returns a secret teacher key once and stores only its hash', async () => {
    const { createHash } = await import('node:crypto');
    const res = await POST(postReq(ASSIGNMENT, '10.0.0.9'));
    const body = await res.json();
    expect(body.assignment.teacherKey).toMatch(/^[A-Za-z0-9_-]{32,}$/);
    const data = prismaMock.teacherAssignment.create.mock.calls[0]![0].data as Record<
      string,
      unknown
    >;
    expect(data.teacherKeyHash).toBe(
      createHash('sha256').update(body.assignment.teacherKey).digest('hex'),
    );
    expect(JSON.stringify(data)).not.toContain(body.assignment.teacherKey);
  });

  it('returns 403 without the CSRF header', async () => {
    expect((await POST(postReq(ASSIGNMENT, '10.0.0.1', false))).status).toBe(403);
  });

  it('accepts a guest teacher and returns 201', async () => {
    const res = await POST(postReq(ASSIGNMENT, '10.0.0.2'));
    expect(res.status).toBe(201);
    expect(prismaMock.teacherAssignment.create.mock.calls[0]![0].data).toMatchObject({
      ...ASSIGNMENT,
      teacherUserId: null,
    });
  });

  it('links the assignment to the signed-in teacher', async () => {
    mockOptional.mockResolvedValue({ user: { sub: 'u9', email: 'prof@example.sn' } });
    await POST(postReq(ASSIGNMENT, '10.0.0.3'));
    expect(prismaMock.teacherAssignment.create.mock.calls[0]![0].data.teacherUserId).toBe('u9');
  });

  it('rejects a one-letter teacher name with 400', async () => {
    expect((await POST(postReq({ ...ASSIGNMENT, teacherName: 'D' }, '10.0.0.4'))).status).toBe(400);
  });

  it('rejects a code shorter than 4 characters with 400', async () => {
    expect((await POST(postReq({ ...ASSIGNMENT, code: 'ab' }, '10.0.0.5'))).status).toBe(400);
  });

  it('rejects 31 questions with 400', async () => {
    expect((await POST(postReq({ ...ASSIGNMENT, questionCount: 31 }, '10.0.0.6'))).status).toBe(
      400,
    );
  });

  it('returns 409 when the code is already used', async () => {
    prismaMock.teacherAssignment.create.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: 'x',
      }),
    );
    const res = await POST(postReq(ASSIGNMENT, '10.0.0.7'));
    expect(res.status).toBe(409);
    expect((await res.json()).error).toBe('CODE_TAKEN');
  });

  it('returns 429 on the 21st assignment from the same IP within the hour', async () => {
    for (let i = 0; i < 20; i += 1) {
      expect(
        (await POST(postReq({ ...ASSIGNMENT, code: `dev-${i}abcd` }, '10.9.9.9'))).status,
      ).toBe(201);
    }
    expect((await POST(postReq(ASSIGNMENT, '10.9.9.9'))).status).toBe(429);
  });
});
