// Espace prof : lecture publique d'un devoir par son code.
import { describe, expect, it } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest } from 'next/server';
import { GET } from './route';

function get(code: string) {
  return GET(new NextRequest(`http://localhost:3000/api/daraji/assignments/${code}`), {
    params: Promise.resolve({ code }),
  });
}

describe('GET /api/daraji/assignments/[code]', () => {
  it('returns 404 for an unknown code', async () => {
    prismaMock.teacherAssignment.findUnique.mockResolvedValue(null);
    const res = await get('dev-inconnu');
    expect(res.status).toBe(404);
    expect((await res.json()).error).toBe('ASSIGNMENT_NOT_FOUND');
  });

  it('returns 404 for a malformed code without querying', async () => {
    expect((await get('a b')).status).toBe(404);
    expect(prismaMock.teacherAssignment.findUnique).not.toHaveBeenCalled();
  });

  it('returns the assignment without the teacher account id', async () => {
    prismaMock.teacherAssignment.findUnique.mockResolvedValue({
      id: 'a1',
      code: 'dev-lz3k9a8b',
      teacherName: 'M. Diop',
      className: '3e B',
      classId: '3eme',
      subjectId: 'mathematiques',
      lessonIds: ['3eme-maths-07-thales'],
      questionCount: 5,
      dueDate: '2027-01-10',
      createdAt: new Date('2026-12-24T10:00:00Z'),
    } as never);
    const res = await get('dev-lz3k9a8b');
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.assignment).toMatchObject({
      code: 'dev-lz3k9a8b',
      teacherName: 'M. Diop',
      questionCount: 5,
    });
    expect(body.assignment.teacherUserId).toBeUndefined();
    const select = prismaMock.teacherAssignment.findUnique.mock.calls[0]![0].select!;
    expect(select).not.toHaveProperty('teacherUserId');
  });
});
