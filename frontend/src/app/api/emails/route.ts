// GET /api/emails — emails récents envoyés à l'adresse de l'utilisateur
// connecté. Le corps (html/text) n'est jamais renvoyé : il peut contenir des
// codes de vérification ou des liens de réinitialisation.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { buildPage, clampLimit, cursorWhere, decodeCursor } from '@/lib/server/pagination/paginate';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAuth();
    if (auth instanceof NextResponse) return auth;

    const limit = clampLimit(req.nextUrl.searchParams.get('limit'));
    const cursor = decodeCursor(req.nextUrl.searchParams.get('cursor'));
    const rows = await prisma.emailJob.findMany({
      where: { to: { equals: auth.user.email, mode: 'insensitive' }, ...cursorWhere(cursor) },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: limit + 1,
      select: { id: true, subject: true, status: true, sentAt: true, createdAt: true },
    });
    return NextResponse.json(buildPage(rows, limit), {
      headers: { 'x-request-id': ctx.requestId },
    });
  });
}
