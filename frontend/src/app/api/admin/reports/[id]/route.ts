// PATCH /api/admin/reports/[id] — { status?, priority? }. Tout administrateur peut traiter un
// signalement ; chaque changement est journalisé (avant → après) et garde qui l'a traité.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { logAdminAction } from '@/lib/server/admin/audit';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const Body = z
  .object({
    status: z.enum(['NEW', 'IN_PROGRESS', 'FIXED']).optional(),
    priority: z.enum(['LOW', 'NORMAL', 'HIGH']).optional(),
  })
  .strict()
  .refine((b) => b.status !== undefined || b.priority !== undefined, {
    message: 'Rien à modifier',
  });

export async function PATCH(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const reqCtx = makeRequestContext(req.headers);
  return withRequestContext(reqCtx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const { id } = await ctx.params;
    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json({ error: 'VALIDATION_FAILED' }, { status: 400 });
    }
    const changes = parsed.data;

    const result = await prisma.$transaction(async (tx) => {
      const before = await tx.contentReport.findUnique({
        where: { id },
        select: { id: true, status: true, priority: true },
      });
      if (!before) return null;
      const after = await tx.contentReport.update({
        where: { id },
        data: {
          ...(changes.status !== undefined && { status: changes.status }),
          ...(changes.priority !== undefined && { priority: changes.priority }),
          handledById: auth.admin.id,
        },
        select: { id: true, status: true, priority: true },
      });
      await logAdminAction(tx, {
        actorId: auth.admin.id,
        action: 'report.update',
        targetType: 'ContentReport',
        targetId: id,
        metadata: {
          before: { status: before.status, priority: before.priority },
          after: { status: after.status, priority: after.priority },
        },
      });
      return after;
    });
    if (!result) return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
    return NextResponse.json(result, { headers: { 'x-request-id': reqCtx.requestId } });
  });
}
