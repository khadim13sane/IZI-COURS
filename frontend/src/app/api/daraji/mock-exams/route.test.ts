// POST /api/daraji/mock-exams — enregistre le résultat d'un examen blanc.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));

import { requireAuth } from '@/lib/server/middleware';
import { POST } from './route';

const mockAuth = vi.mocked(requireAuth);

function postReq(body: unknown, csrf = true) {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (csrf) {
    headers['x-csrf-token'] = 'tok';
    headers.cookie = 'app-csrf=tok';
  }
  return new NextRequest('http://localhost:3000/api/daraji/mock-exams', {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
}

const EXAM = {
  examLevel: 'BFEM',
  subject: 'Mathématiques',
  format: 'express',
  scoreOn20: 14.5,
  mention: 'Bien',
  durationSeconds: 1800,
  details: { answers: 20 },
};

beforeEach(() => {
  mockAuth.mockReset();
  mockAuth.mockResolvedValue({ user: { sub: 'u1', email: 'eleve@example.sn' } });
});

describe('POST /api/daraji/mock-exams', () => {
  it('returns 401 without a session', async () => {
    mockAuth.mockResolvedValue(NextResponse.json({ error: 'Missing token' }, { status: 401 }));
    expect((await POST(postReq(EXAM))).status).toBe(401);
  });

  it('returns 403 without the CSRF header', async () => {
    expect((await POST(postReq(EXAM, false))).status).toBe(403);
  });

  it('rejects a score above 20 with 400', async () => {
    const res = await POST(postReq({ ...EXAM, scoreOn20: 21 }));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toBe('VALIDATION_FAILED');
    expect(prismaMock.mockExamResult.create).not.toHaveBeenCalled();
  });

  it('rejects a negative duration with 400', async () => {
    expect((await POST(postReq({ ...EXAM, durationSeconds: -1 }))).status).toBe(400);
  });

  it('stores a valid result for the signed-in student and returns 201 with its id', async () => {
    prismaMock.mockExamResult.create.mockResolvedValue({ id: 'm1' } as never);
    const res = await POST(postReq(EXAM));
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ id: 'm1' });
    expect(prismaMock.mockExamResult.create.mock.calls[0]?.[0]?.data).toMatchObject({
      userId: 'u1',
      examLevel: 'BFEM',
      subject: 'Mathématiques',
      scoreOn20: 14.5,
      durationSeconds: 1800,
    });
  });
});
