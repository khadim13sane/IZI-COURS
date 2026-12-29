// PATCH /api/admin/promo-codes/[id] — activer/désactiver, changer la fin ou le quota (SUPERADMIN).
// Le code, le type et la valeur sont figés. Pas de suppression : désactiver garde l'historique.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import type { Prisma } from '@prisma/client';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { logAdminAction } from '@/lib/server/admin/audit';
import { UpdatePromo } from '@/lib/server/admin/promo-codes';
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
    const auth = await requireAdmin('SUPERADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const { id } = await ctx.params;
    const parsed = UpdatePromo.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: parsed.error.issues[0]?.message },
        { status: 400 },
      );
    }
    const changes = Object.fromEntries(
      Object.entries(parsed.data).filter(([, v]) => v !== undefined),
    ) as Prisma.PromoCodeUpdateInput;

    const result = await prisma.$transaction(async (tx) => {
      const before = await tx.promoCode.findUnique({ where: { id } });
      if (!before) return null;
      const after = await tx.promoCode.update({ where: { id }, data: changes });
      const changed = Object.keys(changes) as Array<keyof typeof before>;
      await logAdminAction(tx, {
        actorId: auth.admin.id,
        action: 'promo.update',
        targetType: 'PromoCode',
        targetId: id,
        metadata: {
          code: before.code,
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
