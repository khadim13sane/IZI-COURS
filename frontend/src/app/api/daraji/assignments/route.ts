// POST /api/daraji/assignments — un prof (connecté ou invité) crée un devoir
// partagé par code et reçoit sa clé secrète de prof. Limité à 20 devoirs par heure et par adresse IP.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { Prisma } from '@prisma/client';
import { optionalAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { ASSIGNMENT_CODE_RE, assignmentLimiter, newTeacherKey } from '@/lib/server/daraji/teacher';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const Body = z.object({
  code: z.string().trim().regex(ASSIGNMENT_CODE_RE),
  teacherName: z.string().trim().min(2).max(80),
  className: z.string().trim().min(1).max(80),
  classId: z.string().trim().min(1).max(20),
  subjectId: z.string().trim().min(1).max(60),
  lessonIds: z.array(z.string().trim().min(1).max(200)).max(50).default([]),
  questionCount: z.number().int().min(1).max(30).default(5),
  dueDate: z.string().trim().max(40).default(''),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;

    const limited = await assignmentLimiter.check(req, null);
    if (limited) return limited;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Invalid request body' },
        { status: 400 },
      );
    }
    const auth = await optionalAuth(req.headers.get('authorization'));

    // Clé secrète du prof : elle seule (ou le compte qui a créé le devoir) ouvre
    // les noms et les notes des copies. Le code, partagé aux élèves, ne suffit pas.
    const teacherKey = newTeacherKey();
    try {
      const assignment = await prisma.teacherAssignment.create({
        data: {
          ...parsed.data,
          teacherUserId: auth?.user.sub ?? null,
          teacherKeyHash: teacherKey.hash,
        },
        select: { id: true, code: true, createdAt: true },
      });
      return NextResponse.json(
        { assignment: { ...assignment, teacherKey: teacherKey.key } },
        { status: 201 },
      );
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
        return NextResponse.json(
          { error: 'CODE_TAKEN', message: 'Ce code de devoir existe déjà.' },
          { status: 409 },
        );
      }
      throw err;
    }
  });
}
