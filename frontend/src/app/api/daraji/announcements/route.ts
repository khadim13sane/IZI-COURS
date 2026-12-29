// GET /api/daraji/announcements — annonces en cours pour le visiteur (bandeau de l'accueil).
// Public : un invité ne voit que celles destinées à tous. Rien de sensible n'est renvoyé.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { visibleTo } from '@/lib/server/admin/announcements';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const MAX_SHOWN = 3;

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const now = new Date();
    const rows = await prisma.announcement.findMany({
      where: {
        isActive: true,
        startsAt: { lte: now },
        OR: [{ endsAt: null }, { endsAt: { gt: now } }],
      },
      orderBy: [{ startsAt: 'desc' }, { id: 'desc' }],
      take: 20,
      select: { id: true, title: true, message: true, linkUrl: true, audience: true },
    });

    let hasPass = false;
    if (rows.some((r) => r.audience !== 'ALL')) {
      const auth = await requireAuth(req.headers.get('authorization'));
      if (!(auth instanceof NextResponse)) {
        const sub = await prisma.subscription.findFirst({
          where: { userId: auth.user.sub, status: 'ACTIVE', currentPeriodEnd: { gt: now } },
          select: { id: true },
        });
        hasPass = Boolean(sub);
      } else {
        // Invité : les annonces « avec Pass » et « sans Pass » ne le concernent pas.
        const items = rows.filter((r) => r.audience === 'ALL');
        return respond(items, ctx.requestId);
      }
    }
    const items = rows.filter((r) => visibleTo(r.audience, hasPass));
    return respond(items, ctx.requestId);
  });
}

function respond(
  items: Array<{ id: string; title: string; message: string; linkUrl: string | null }>,
  requestId: string,
): NextResponse {
  return NextResponse.json(
    {
      items: items
        .slice(0, MAX_SHOWN)
        .map(({ id, title, message, linkUrl }) => ({ id, title, message, linkUrl })),
    },
    { headers: { 'x-request-id': requestId, 'Cache-Control': 'private, no-store' } },
  );
}
