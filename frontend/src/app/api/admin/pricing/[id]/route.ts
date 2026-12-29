// PATCH /api/admin/pricing/[id] — { version, priceFcfa?, durationDays?, badge?, benefits?, active? }.
// Réservé au SUPERADMIN. Le prix et la durée valent pour les paiements créés ensuite : les
// souscriptions existantes gardent ce qui a été payé (champs figés). La requête cite la version
// lue : si un autre admin a modifié la formule entre-temps, elle est refusée (409).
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
    version: z.number().int().min(1),
    priceFcfa: z.number().int().min(100).max(1_000_000).optional(),
    durationDays: z.number().int().min(1).max(730).optional(),
    badge: z.string().trim().max(30).nullable().optional(),
    benefits: z.array(z.string().trim().min(1).max(120)).max(12).optional(),
    active: z.boolean().optional(),
  })
  .strict()
  .refine((b) => Object.keys(b).some((k) => k !== 'version'), { message: 'Rien à modifier' });

interface Snapshot {
  priceFcfa: number;
  durationDays: number;
  badge: string | null;
  benefits: string[];
  active: boolean;
}
const snapshot = (p: Snapshot): Snapshot => ({
  priceFcfa: p.priceFcfa,
  durationDays: p.durationDays,
  badge: p.badge,
  benefits: p.benefits,
  active: p.active,
});

export async function PATCH(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const reqCtx = makeRequestContext(req.headers);
  return withRequestContext(reqCtx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;
    const auth = await requireAdmin('SUPERADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const { id } = await ctx.params;
    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Tarif invalide' },
        { status: 400 },
      );
    }
    const { version, ...changes } = parsed.data;

    const result = await prisma.$transaction(async (tx) => {
      const before = await tx.pricingPlan.findUnique({ where: { id } });
      if (!before) return { status: 404 as const };

      // Verrou optimiste : n'écrase pas la modification d'un autre admin.
      const { count } = await tx.pricingPlan.updateMany({
        where: { id, version },
        data: {
          ...(changes.priceFcfa !== undefined && { priceFcfa: changes.priceFcfa }),
          ...(changes.durationDays !== undefined && { durationDays: changes.durationDays }),
          ...(changes.badge !== undefined && { badge: changes.badge }),
          ...(changes.benefits !== undefined && { benefits: changes.benefits }),
          ...(changes.active !== undefined && { active: changes.active }),
          version: { increment: 1 },
        },
      });
      if (count !== 1) return { status: 409 as const };

      const after = await tx.pricingPlan.findUniqueOrThrow({ where: { id } });
      if (before.priceFcfa !== after.priceFcfa || before.durationDays !== after.durationDays) {
        await tx.pricingHistory.create({
          data: {
            planId: id,
            oldPriceFcfa: before.priceFcfa,
            newPriceFcfa: after.priceFcfa,
            oldDurationDays: before.durationDays,
            newDurationDays: after.durationDays,
            changedById: auth.admin.id,
          },
        });
      }
      await logAdminAction(tx, {
        actorId: auth.admin.id,
        action: 'pricing.update',
        targetType: 'PricingPlan',
        targetId: id,
        metadata: { code: after.code, before: snapshot(before), after: snapshot(after) },
      });
      return { status: 200 as const, plan: after };
    });

    if (result.status === 404) {
      return NextResponse.json(
        { error: 'NOT_FOUND', message: 'Formule introuvable' },
        { status: 404 },
      );
    }
    if (result.status === 409) {
      return NextResponse.json(
        { error: 'PLAN_CHANGED', message: 'La formule a changé. Recharge la page.' },
        { status: 409 },
      );
    }
    return NextResponse.json(
      { plan: result.plan },
      { headers: { 'x-request-id': reqCtx.requestId } },
    );
  });
}
