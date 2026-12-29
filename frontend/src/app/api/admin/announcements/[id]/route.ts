// PATCH /api/admin/announcements/[id] — modifier, activer ou désactiver. Journalisé (avant → après).
// Pas de suppression : désactiver suffit et garde la trace.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import type { Prisma } from '@prisma/client';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { logAdminAction } from '@/lib/server/admin/audit';
import { UpdateAnnouncement } from '@/lib/server/admin/announcements';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const plain = (v: unknown): string | number | boolean | null =>
  v instanceof Date ? v.toISOString() : ((v ?? null) as string | number | boolean | null);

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
    const parsed = UpdateAnnouncement.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: parsed.error.issues[0]?.message },
        { status: 400 },
      );
    }
    // exactOptionalPropertyTypes : on retire les clés absentes avant de les passer à Prisma.
    const changes = Object.fromEntries(
      Object.entries(parsed.data).filter(([, v]) => v !== undefined),
    ) as Prisma.AnnouncementUpdateInput;

    const result = await prisma.$transaction(async (tx) => {
      const before = await tx.announcement.findUnique({ where: { id } });
      if (!before) return null;
      const after = await tx.announcement.update({ where: { id }, data: changes });
      const changed = Object.keys(changes) as Array<keyof typeof before>;
      await logAdminAction(tx, {
        actorId: auth.admin.id,
        action: 'announcement.update',
        targetType: 'Announcement',
        targetId: id,
        metadata: {
          fields: changed,
          before: Object.fromEntries(changed.map((k) => [k, plain(before[k])])),
          after: Object.fromEntries(changed.map((k) => [k, plain(after[k])])),
        },
      });
      return after;
    });
    if (!result) return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
    return NextResponse.json(result, { headers: { 'x-request-id': reqCtx.requestId } });
  });
}
