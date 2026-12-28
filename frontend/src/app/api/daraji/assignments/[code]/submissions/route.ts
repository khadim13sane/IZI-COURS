// POST /api/daraji/assignments/[code]/submissions — un élève (connecté ou
// invité) rend sa copie. Limité à 60 copies par heure et par adresse IP.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { optionalAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { ASSIGNMENT_CODE_RE, submissionLimiter } from '@/lib/server/daraji/teacher';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const Body = z
  .object({
    studentName: z.string().trim().min(2).max(80),
    score: z.number().int().min(0),
    total: z.number().int().min(1).max(30),
    missedQuestions: z.array(z.string().max(1000)).max(30).default([]),
  })
  .refine((b) => b.score <= b.total, { message: 'score must not exceed total', path: ['score'] });

const NOT_FOUND = { error: 'ASSIGNMENT_NOT_FOUND', message: 'Devoir introuvable.' };

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ code: string }> },
): Promise<NextResponse> {
  const reqCtx = makeRequestContext(req.headers);
  return withRequestContext(reqCtx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;

    const limited = await submissionLimiter.check(req, null);
    if (limited) return limited;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Invalid request body' },
        { status: 400 },
      );
    }

    const { code } = await ctx.params;
    if (!ASSIGNMENT_CODE_RE.test(code)) return NextResponse.json(NOT_FOUND, { status: 404 });
    const assignment = await prisma.teacherAssignment.findUnique({
      where: { code },
      select: { id: true },
    });
    if (!assignment) return NextResponse.json(NOT_FOUND, { status: 404 });

    const auth = await optionalAuth(req.headers.get('authorization'));
    const submission = await prisma.assignmentSubmission.create({
      data: { assignmentId: assignment.id, studentUserId: auth?.user.sub ?? null, ...parsed.data },
      select: { id: true },
    });
    return NextResponse.json({ submission }, { status: 201 });
  });
}
