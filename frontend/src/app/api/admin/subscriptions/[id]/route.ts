// PATCH /api/admin/subscriptions/[id] — { status: ACTIVE | CANCELED | EXPIRED }.
// Activer une souscription PENDING après réception du paiement.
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
import { frozenDays } from '@/lib/subscription-plans';

const Body = z.object({ status: z.enum(['ACTIVE', 'CANCELED', 'EXPIRED', 'FAILED']) });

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
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Statut invalide' },
        { status: 400 },
      );
    }
    const { status } = parsed.data;

    const result = await prisma.$transaction(async (tx) => {
      const target = await tx.subscription.findUnique({ where: { id } });
      if (!target) return null;
      const now = new Date();
      const updated = await tx.subscription.update({
        where: { id },
        data: {
          status,
          ...(status === 'ACTIVE' && target.status !== 'ACTIVE'
            ? {
                currentPeriodStart: now,
                currentPeriodEnd: new Date(
                  now.getTime() +
                    frozenDays(target.durationDays, target.plan) * 24 * 60 * 60 * 1000,
                ),
              }
            : {}),
          ...(status === 'CANCELED' ? { canceledAt: now } : {}),
        },
      });
      await logAdminAction(tx, {
        actorId: auth.admin.id,
        action: 'subscription.update',
        targetType: 'Subscription',
        targetId: id,
        metadata: { from: target.status, to: status },
      });
      return updated;
    });

    if (!result) {
      return NextResponse.json(
        { error: 'SUBSCRIPTION_NOT_FOUND', message: 'Souscription introuvable' },
        { status: 404 },
      );
    }
    return NextResponse.json(
      { subscription: result },
      { headers: { 'x-request-id': reqCtx.requestId } },
    );
  });
}
