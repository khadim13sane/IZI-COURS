// PATCH /api/admin/subscriptions/[id] — { status, reason? }.
// Activation manuelle (sans paiement confirmé par Moneriz) : réservée au SUPERADMIN,
// avec un motif obligatoire gardé dans le journal d'audit. Un ADMIN rapproche le
// paiement chez Moneriz (POST …/reconcile) ou annule ; il n'active jamais à la main.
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

const Body = z.object({
  status: z.enum(['ACTIVE', 'CANCELED', 'EXPIRED', 'FAILED']),
  reason: z.string().max(300).optional(),
});
const MIN_REASON = 10;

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
    const reason = parsed.data.reason?.trim() ?? '';
    if (status === 'ACTIVE') {
      if (auth.admin.role !== 'SUPERADMIN') {
        return NextResponse.json(
          {
            error: 'SUPERADMIN_REQUIRED',
            message: 'Seul un super-administrateur peut activer un Pass sans paiement confirmé.',
          },
          { status: 403 },
        );
      }
      if (reason.length < MIN_REASON) {
        return NextResponse.json(
          {
            error: 'REASON_REQUIRED',
            message: `Un motif d’au moins ${MIN_REASON} caractères est obligatoire.`,
          },
          { status: 400 },
        );
      }
    }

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
      const manual = status === 'ACTIVE' && target.status !== 'ACTIVE';
      await logAdminAction(tx, {
        actorId: auth.admin.id,
        action: manual ? 'subscription.manual_activate' : 'subscription.update',
        targetType: 'Subscription',
        targetId: id,
        metadata: {
          from: target.status,
          to: status,
          ...(reason ? { reason } : {}),
          ...(manual ? { provider: target.provider, amountFcfa: target.amountFcfa } : {}),
        },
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
