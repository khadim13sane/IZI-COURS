// GET /api/daraji/submissions?codes=a,b — public : copies reçues pour une
// liste de codes de devoirs (50 au plus), groupées par code, plus récentes d'abord.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/server/prisma';
import { ASSIGNMENT_CODE_RE } from '@/lib/server/daraji/teacher';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const MAX_CODES = 50;

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const raw = req.nextUrl.searchParams.get('codes') ?? '';
    const codes = [...new Set(raw.split(',').map((c) => c.trim()).filter(Boolean))];
    if (codes.length > MAX_CODES || codes.some((c) => !ASSIGNMENT_CODE_RE.test(c))) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: `Between 0 and ${MAX_CODES} valid codes` },
        { status: 400 },
      );
    }
    if (!codes.length) return NextResponse.json({}, { headers: { 'Cache-Control': 'no-store' } });

    const rows = await prisma.assignmentSubmission.findMany({
      where: { assignment: { code: { in: codes } } },
      orderBy: { submittedAt: 'desc' },
      take: 2000,
      select: {
        studentName: true,
        score: true,
        total: true,
        missedQuestions: true,
        submittedAt: true,
        assignment: { select: { code: true } },
      },
    });

    const byCode: Record<string, Array<Omit<(typeof rows)[number], 'assignment'>>> = {};
    for (const { assignment, ...copy } of rows) {
      (byCode[assignment.code] ??= []).push(copy);
    }
    return NextResponse.json(byCode, { headers: { 'Cache-Control': 'no-store' } });
  });
}
