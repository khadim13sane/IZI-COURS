// POST /api/daraji/submissions — copies reçues, réservées au prof qui a créé
// chaque devoir : il présente la clé secrète reçue à la création, ou il est
// connecté avec le compte qui l'a créé. Le code seul (connu de tous les élèves)
// ne donne accès à rien : les devoirs non autorisés sont simplement absents.
// En POST pour que la clé ne passe jamais dans une URL (journaux, historique).
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { optionalAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { ASSIGNMENT_CODE_RE, teacherKeyMatches } from '@/lib/server/daraji/teacher';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const MAX_ASSIGNMENTS = 50;
const NO_STORE = { 'Cache-Control': 'no-store' };

const Body = z.object({
  assignments: z
    .array(
      z.object({
        code: z.string().trim().regex(ASSIGNMENT_CODE_RE),
        key: z.string().trim().min(1).max(200).optional(),
      }),
    )
    .max(MAX_ASSIGNMENTS),
});

interface Copy {
  studentName: string;
  score: number;
  total: number;
  missedQuestions: string[];
  submittedAt: Date;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'VALIDATION_FAILED',
          message: `Between 0 and ${MAX_ASSIGNMENTS} valid assignments`,
        },
        { status: 400 },
      );
    }
    const keyByCode = new Map(parsed.data.assignments.map((a) => [a.code, a.key]));
    if (!keyByCode.size) return NextResponse.json({}, { headers: NO_STORE });

    const auth = await optionalAuth(req.headers.get('authorization'));
    const rows = await prisma.teacherAssignment.findMany({
      where: { code: { in: [...keyByCode.keys()] } },
      select: { id: true, code: true, teacherKeyHash: true, teacherUserId: true },
    });
    const allowed = rows.filter(
      (a) =>
        (auth && a.teacherUserId === auth.user.sub) ||
        teacherKeyMatches(keyByCode.get(a.code), a.teacherKeyHash),
    );
    if (!allowed.length) return NextResponse.json({}, { headers: NO_STORE });

    const codeById = new Map(allowed.map((a) => [a.id, a.code]));
    const copies = await prisma.assignmentSubmission.findMany({
      where: { assignmentId: { in: [...codeById.keys()] } },
      orderBy: { submittedAt: 'desc' },
      take: 2000,
      select: {
        studentName: true,
        score: true,
        total: true,
        missedQuestions: true,
        submittedAt: true,
        assignmentId: true,
      },
    });

    const byCode: Record<string, Copy[]> = {};
    for (const { assignmentId, ...copy } of copies) {
      (byCode[codeById.get(assignmentId)!] ??= []).push(copy);
    }
    return NextResponse.json(byCode, { headers: NO_STORE });
  });
}
