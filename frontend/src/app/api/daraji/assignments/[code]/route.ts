// GET /api/daraji/assignments/[code] — public : le devoir partagé par code,
// sans l'identifiant du compte du prof.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/server/prisma';
import { ASSIGNMENT_CODE_RE } from '@/lib/server/daraji/teacher';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const NOT_FOUND = { error: 'ASSIGNMENT_NOT_FOUND', message: 'Devoir introuvable.' };

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ code: string }> },
): Promise<NextResponse> {
  const reqCtx = makeRequestContext(req.headers);
  return withRequestContext(reqCtx, async () => {
    const { code } = await ctx.params;
    if (!ASSIGNMENT_CODE_RE.test(code)) return NextResponse.json(NOT_FOUND, { status: 404 });

    const assignment = await prisma.teacherAssignment.findUnique({
      where: { code },
      select: {
        code: true,
        teacherName: true,
        className: true,
        classId: true,
        subjectId: true,
        lessonIds: true,
        questionCount: true,
        dueDate: true,
        createdAt: true,
      },
    });
    if (!assignment) return NextResponse.json(NOT_FOUND, { status: 404 });
    return NextResponse.json({ assignment }, { headers: { 'Cache-Control': 'no-store' } });
  });
}
