// GET / PUT /api/daraji/sync — progrès de l'élève (profil, leçons, TD, dissertations).
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from '@/test-utils/prisma-mock';
import { NextRequest, NextResponse } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));

import { requireAuth } from '@/lib/server/middleware';
import { GET, PUT } from './route';

const mockAuth = vi.mocked(requireAuth);
const URL_ = 'http://localhost:3000/api/daraji/sync';

function putReq(body: unknown, csrf = true) {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  if (csrf) {
    headers['x-csrf-token'] = 'tok';
    headers.cookie = 'app-csrf=tok';
  }
  return new NextRequest(URL_, { method: 'PUT', headers, body: JSON.stringify(body) });
}

const PROFILE = {
  firstName: 'Awa',
  lastName: 'Diop',
  school: 'Lycée Blaise Diagne',
  classId: '3eme',
  seriesId: '',
  seriesLabel: '3ème',
  examGoal: 'BFEM',
  xp: 10,
  dataSaver: false,
};
const LESSON = {
  lessonId: 'l1',
  completed: true,
  isFavorite: false,
  bestQuizScore: 4,
  bestQuizTotal: 5,
};
const TD = { tdId: 'td1', completedExercises: [1, 2], drafts: { '1': 'brouillon' } };
const DISS = { annaleId: 'a1', unlocked: true, draft: 'Introduction', onPaper: false };

function signedIn() {
  mockAuth.mockResolvedValue({ user: { sub: 'u1', email: 'eleve@example.sn' } });
}

beforeEach(() => {
  mockAuth.mockReset();
  prismaMock.$transaction.mockResolvedValue([] as never);
});

describe('GET /api/daraji/sync', () => {
  it('returns 401 without a session', async () => {
    mockAuth.mockResolvedValue(NextResponse.json({ error: 'Missing token' }, { status: 401 }));
    const res = await GET(new NextRequest(URL_));
    expect(res.status).toBe(401);
  });

  it('returns the stored progress of the signed-in student', async () => {
    signedIn();
    prismaMock.user.findUnique.mockResolvedValue({ firstName: 'Awa', lastName: 'Diop' } as never);
    prismaMock.studentProfile.findUnique.mockResolvedValue({
      userId: 'u1',
      school: null,
      classId: '3eme',
      seriesId: null,
      seriesLabel: '3ème',
      examGoal: null,
      xp: 50,
      dataSaver: false,
      kind: 'student',
      updatedAt: new Date(),
    } as never);
    prismaMock.lessonProgress.findMany.mockResolvedValue([
      { ...LESSON, id: 'x', userId: 'u1' },
    ] as never);
    prismaMock.tdProgress.findMany.mockResolvedValue([{ ...TD, id: 'y', userId: 'u1' }] as never);
    prismaMock.dissertationProgress.findMany.mockResolvedValue([
      { ...DISS, id: 'z', userId: 'u1' },
    ] as never);

    const res = await GET(new NextRequest(URL_));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.profile).toMatchObject({
      firstName: 'Awa',
      lastName: 'Diop',
      xp: 50,
      classId: '3eme',
    });
    expect(body.lessons).toEqual([LESSON]);
    expect(body.td).toEqual([TD]);
    expect(body.dissertations).toEqual([DISS]);
    // Les lectures sont limitées à l'élève connecté.
    expect(prismaMock.lessonProgress.findMany.mock.calls[0]?.[0]?.where).toEqual({ userId: 'u1' });
  });

  it('returns profile null for a student who never synced', async () => {
    signedIn();
    prismaMock.user.findUnique.mockResolvedValue({ firstName: null, lastName: null } as never);
    prismaMock.studentProfile.findUnique.mockResolvedValue(null);
    prismaMock.lessonProgress.findMany.mockResolvedValue([]);
    prismaMock.tdProgress.findMany.mockResolvedValue([]);
    prismaMock.dissertationProgress.findMany.mockResolvedValue([]);

    const body = await (await GET(new NextRequest(URL_))).json();
    expect(body).toEqual({ profile: null, lessons: [], td: [], dissertations: [] });
  });
});

describe('PUT /api/daraji/sync', () => {
  it('returns 403 without the CSRF header', async () => {
    signedIn();
    const res = await PUT(
      putReq({ profile: PROFILE, lessons: [], td: [], dissertations: [] }, false),
    );
    expect(res.status).toBe(403);
  });

  it('returns 401 without a session', async () => {
    mockAuth.mockResolvedValue(NextResponse.json({ error: 'Missing token' }, { status: 401 }));
    const res = await PUT(putReq({ profile: PROFILE, lessons: [], td: [], dissertations: [] }));
    expect(res.status).toBe(401);
  });

  it('never lowers the stored xp (max of stored and sent)', async () => {
    signedIn();
    prismaMock.studentProfile.findUnique.mockResolvedValue({ xp: 50 } as never);
    const res = await PUT(
      putReq({ profile: { ...PROFILE, xp: 10 }, lessons: [], td: [], dissertations: [] }),
    );
    expect(res.status).toBe(200);
    const args = prismaMock.studentProfile.upsert.mock.calls[0]?.[0];
    expect(args?.update).toMatchObject({ xp: 50 });
    expect(args?.create).toMatchObject({ userId: 'u1', xp: 50 });
  });

  it('rejects 2001 lessons with 400', async () => {
    signedIn();
    const lessons = Array.from({ length: 2001 }, (_, i) => ({ ...LESSON, lessonId: `l${i}` }));
    const res = await PUT(putReq({ profile: PROFILE, lessons, td: [], dissertations: [] }));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toBe('VALIDATION_FAILED');
  });

  it('keeps syncing and trims an over-long TD draft to 4000 characters', async () => {
    signedIn();
    prismaMock.studentProfile.findUnique.mockResolvedValue(null);
    const td = [
      {
        ...TD,
        drafts: {
          '1': 'x'.repeat(70_000),
          '2': { text: 'y'.repeat(70_000), onPaper: true, photoName: 'p.jpg' },
        },
      },
    ];
    const res = await PUT(putReq({ profile: PROFILE, lessons: [LESSON], td, dissertations: [] }));
    expect(res.status).toBe(200);
    const drafts = prismaMock.tdProgress.upsert.mock.calls[0]?.[0]?.update.drafts as Record<
      string,
      unknown
    >;
    expect(drafts['1']).toHaveLength(4000);
    expect(drafts['2']).toEqual({ text: 'y'.repeat(4000), onPaper: true, photoName: 'p.jpg' });
    expect(prismaMock.lessonProgress.upsert).toHaveBeenCalled();
  });

  it('keeps every exercise of a TD with many long drafts, within 64 KB', async () => {
    signedIn();
    prismaMock.studentProfile.findUnique.mockResolvedValue(null);
    const many: Record<string, unknown> = {};
    for (let i = 1; i <= 30; i += 1) many[String(i)] = { text: 'é'.repeat(4000), onPaper: true };
    const res = await PUT(
      putReq({ profile: PROFILE, lessons: [], td: [{ ...TD, drafts: many }], dissertations: [] }),
    );
    expect(res.status).toBe(200);
    const drafts = prismaMock.tdProgress.upsert.mock.calls[0]?.[0]?.create.drafts as Record<
      string,
      { onPaper: boolean }
    >;
    expect(Object.keys(drafts)).toHaveLength(30);
    expect(Object.values(drafts).every((d) => d.onPaper === true)).toBe(true);
    expect(Buffer.byteLength(JSON.stringify(drafts))).toBeLessThanOrEqual(64 * 1024);
  });

  it('truncates a dissertation draft to 4000 characters', async () => {
    signedIn();
    prismaMock.studentProfile.findUnique.mockResolvedValue(null);
    const dissertations = [{ ...DISS, draft: 'y'.repeat(5000) }];
    await PUT(putReq({ profile: PROFILE, lessons: [], td: [], dissertations }));
    const args = prismaMock.dissertationProgress.upsert.mock.calls[0]?.[0];
    expect(args?.create.draft).toHaveLength(4000);
    expect(args?.update.draft).toHaveLength(4000);
  });

  it('upserts every row inside a single transaction and updates the names on User', async () => {
    signedIn();
    prismaMock.studentProfile.findUnique.mockResolvedValue(null);
    const lessons = [LESSON, { ...LESSON, lessonId: 'l2' }];
    const res = await PUT(putReq({ profile: PROFILE, lessons, td: [TD], dissertations: [DISS] }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });

    expect(prismaMock.$transaction).toHaveBeenCalledTimes(1);
    const ops = prismaMock.$transaction.mock.calls[0]?.[0] as unknown as unknown[];
    // user + profil + 2 leçons + 1 TD + 1 dissertation
    expect(ops).toHaveLength(6);
    expect(prismaMock.lessonProgress.upsert).toHaveBeenCalledTimes(2);
    expect(prismaMock.lessonProgress.upsert.mock.calls[1]?.[0]?.where).toEqual({
      userId_lessonId: { userId: 'u1', lessonId: 'l2' },
    });
    expect(prismaMock.user.update.mock.calls[0]?.[0]).toMatchObject({
      where: { id: 'u1' },
      data: { firstName: 'Awa', lastName: 'Diop' },
    });
  });

  it('does not erase the names on User when the profile sends empty ones', async () => {
    signedIn();
    prismaMock.studentProfile.findUnique.mockResolvedValue(null);
    await PUT(
      putReq({
        profile: { ...PROFILE, firstName: '', lastName: '' },
        lessons: [],
        td: [],
        dissertations: [],
      }),
    );
    expect(prismaMock.user.update).not.toHaveBeenCalled();
  });
});

describe('PUT /api/daraji/sync — classe verrouillée', () => {
  const put = () =>
    PUT(
      putReq({
        profile: { ...PROFILE, classId: 'terminale', seriesId: 'S2', seriesLabel: 'Tle S2' },
        lessons: [],
        td: [],
        dissertations: [],
      }),
    );

  it("ne change pas la classe enregistrée d'un élève", async () => {
    signedIn();
    prismaMock.studentProfile.findUnique.mockResolvedValue({ xp: 0, kind: 'student' } as never);
    prismaMock.user.findUnique.mockResolvedValue({ role: 'USER' } as never);
    await put();
    const args = prismaMock.studentProfile.upsert.mock.calls[0]?.[0];
    expect(args?.update).not.toHaveProperty('classId');
    expect(args?.update).not.toHaveProperty('seriesId');
    expect(args?.update).not.toHaveProperty('seriesLabel');
    expect(args?.update).toMatchObject({ examGoal: 'BFEM' });
  });

  it('laisse un administrateur changer de classe', async () => {
    signedIn();
    prismaMock.studentProfile.findUnique.mockResolvedValue({ xp: 0, kind: 'student' } as never);
    prismaMock.user.findUnique.mockResolvedValue({ role: 'ADMIN' } as never);
    await put();
    const args = prismaMock.studentProfile.upsert.mock.calls[0]?.[0];
    expect(args?.update).toMatchObject({ classId: 'terminale', seriesId: 'S2' });
  });

  it('enregistre la classe envoyée à la première synchronisation (compte sans profil)', async () => {
    signedIn();
    prismaMock.studentProfile.findUnique.mockResolvedValue(null);
    prismaMock.user.findUnique.mockResolvedValue({ role: 'USER' } as never);
    await put();
    const args = prismaMock.studentProfile.upsert.mock.calls[0]?.[0];
    expect(args?.create).toMatchObject({ classId: 'terminale', seriesId: 'S2' });
  });
});
