// GET /api/admin/promo-codes — codes promo avec usage réel ; POST — en créer un (SUPERADMIN, journalisé).
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { logAdminAction } from '@/lib/server/admin/audit';
import { CreatePromo } from '@/lib/server/admin/promo-codes';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const rows = await prisma.promoCode.findMany({
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: 200,
    });
    // Usage réel = Pass payés (hors annulés/remboursés), comme le contrôle fait au paiement.
    const used = await prisma.subscription.groupBy({
      by: ['promoCodeId'],
      where: {
        promoCodeId: { not: null },
        status: { in: ['ACTIVE', 'EXPIRED'] },
        externalRef: { not: null },
      },
      _count: { _all: true },
      _sum: { discountFcfa: true },
    });
    const usage = new Map(
      (used ?? []).map((u) => [
        u.promoCodeId,
        { uses: u._count._all, discountFcfa: u._sum.discountFcfa ?? 0 },
      ]),
    );
    const items = rows.map((r) => ({
      ...r,
      uses: usage.get(r.id)?.uses ?? 0,
      discountFcfa: usage.get(r.id)?.discountFcfa ?? 0,
    }));
    return NextResponse.json(
      { items, canEdit: auth.admin.role === 'SUPERADMIN' },
      { headers: { 'x-request-id': ctx.requestId } },
    );
  });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;
    // Un code change le prix payé : même niveau d'accès que la modification des tarifs.
    const auth = await requireAdmin('SUPERADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const parsed = CreatePromo.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: parsed.error.issues[0]?.message },
        { status: 400 },
      );
    }
    const d = parsed.data;
    try {
      const created = await prisma.$transaction(async (tx) => {
        const row = await tx.promoCode.create({
          data: {
            code: d.code,
            kind: d.kind,
            value: d.value,
            maxUses: d.maxUses ?? null,
            endsAt: d.endsAt ?? null,
            createdById: auth.admin.id,
          },
        });
        await logAdminAction(tx, {
          actorId: auth.admin.id,
          action: 'promo.create',
          targetType: 'PromoCode',
          targetId: row.id,
          metadata: {
            code: row.code,
            kind: row.kind,
            value: row.value,
            maxUses: row.maxUses,
            endsAt: row.endsAt ? row.endsAt.toISOString() : null,
          },
        });
        return row;
      });
      return NextResponse.json(created, {
        status: 201,
        headers: { 'x-request-id': ctx.requestId },
      });
    } catch (err) {
      if ((err as { code?: string }).code === 'P2002') {
        return NextResponse.json(
          { error: 'CODE_EXISTS', message: 'Ce code existe déjà.' },
          { status: 409 },
        );
      }
      throw err;
    }
  });
}
