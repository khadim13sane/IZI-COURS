// POST /api/daraji/mock-exams — enregistre le résultat d'un examen blanc de
// l'élève connecté (BFEM, BAC…). Les résultats restent aussi en local dans Daraji.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { requireAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const DETAILS_MAX_BYTES = 64 * 1024;

const Body = z.object({
  examLevel: z.string().min(1).max(50),
  subject: z.string().min(1).max(100),
  format: z.string().min(1).max(50),
  scoreOn20: z.number().min(0).max(20),
  mention: z.string().max(100).default(''),
  durationSeconds: z
    .number()
    .int()
    .min(0)
    .max(24 * 3600),
  details: z
    .record(z.string(), z.unknown())
    .default({})
    .refine((d) => Buffer.byteLength(JSON.stringify(d)) <= DETAILS_MAX_BYTES, 'details too large'),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;

    const auth = await requireAuth(req.headers.get('authorization'));
    if (auth instanceof NextResponse) return auth;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Invalid request body' },
        { status: 400 },
      );
    }
    const { details, ...exam } = parsed.data;

    const row = await prisma.mockExamResult.create({
      data: { userId: auth.user.sub, ...exam, details: details as Prisma.InputJsonValue },
      select: { id: true },
    });
    return NextResponse.json({ id: row.id }, { status: 201 });
  });
}
