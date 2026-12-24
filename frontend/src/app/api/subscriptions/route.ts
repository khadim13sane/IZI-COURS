// GET /api/subscriptions — souscriptions (Pass Daraji) de l'utilisateur connecté.
// Une souscription naît dans le checkout Moneroo (/api/daraji/payments/checkout)
// et n'est activée que par le webhook Moneroo ou par un admin.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAuth();
    if (auth instanceof NextResponse) return auth;

    const items = await prisma.subscription.findMany({
      where: { userId: auth.user.sub },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: 50,
    });
    return NextResponse.json({ items }, { headers: { 'x-request-id': ctx.requestId } });
  });
}

// PATCH /api/subscriptions — { action: 'cancel' } annule la souscription en cours.
const PatchBody = z.object({ action: z.literal('cancel') });

export async function PATCH(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;

    const auth = await requireAuth();
    if (auth instanceof NextResponse) return auth;

    if (!PatchBody.safeParse(await req.json().catch(() => null)).success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Action invalide' },
        { status: 400, headers: { 'x-request-id': ctx.requestId } },
      );
    }
    const r = await prisma.subscription.updateMany({
      where: { userId: auth.user.sub, status: { in: ['ACTIVE', 'PENDING'] } },
      data: { status: 'CANCELED', canceledAt: new Date() },
    });
    return NextResponse.json({ canceled: r.count }, { headers: { 'x-request-id': ctx.requestId } });
  });
}
