// GET /api/admin/announcements — toutes les annonces ; POST — en créer une (journalisé).
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { logAdminAction } from '@/lib/server/admin/audit';
import { CreateAnnouncement } from '@/lib/server/admin/announcements';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;
    const items = await prisma.announcement.findMany({
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: 100,
    });
    return NextResponse.json({ items }, { headers: { 'x-request-id': ctx.requestId } });
  });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const parsed = CreateAnnouncement.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: parsed.error.issues[0]?.message },
        { status: 400 },
      );
    }
    const d = parsed.data;
    const created = await prisma.$transaction(async (tx) => {
      const row = await tx.announcement.create({
        data: {
          title: d.title,
          message: d.message,
          linkUrl: d.linkUrl ?? null,
          audience: d.audience ?? 'ALL',
          ...(d.startsAt ? { startsAt: d.startsAt } : {}),
          endsAt: d.endsAt ?? null,
          isActive: d.isActive ?? true,
          createdById: auth.admin.id,
        },
      });
      await logAdminAction(tx, {
        actorId: auth.admin.id,
        action: 'announcement.create',
        targetType: 'Announcement',
        targetId: row.id,
        metadata: { title: row.title, audience: row.audience, isActive: row.isActive },
      });
      return row;
    });
    return NextResponse.json(created, { status: 201, headers: { 'x-request-id': ctx.requestId } });
  });
}
