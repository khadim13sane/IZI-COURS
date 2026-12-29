// POST /api/admin/subscriptions/[id]/reconcile — « Rapprocher avec Moneriz ».
// izikit lit lui-même la session chez Moneriz avec la clé secrète (jamais sur la foi
// de l'admin ni du navigateur) : le Pass ne s'active que si la session est payée et
// correspond exactement à la tentative (mode, montant, devise, référence). Ouvert à
// tout ADMIN puisqu'il n'ajoute aucun accès sans preuve de paiement. Un Pass annulé
// (paiement retourné) ou expiré n'est jamais rouvert ici.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { logAdminAction } from '@/lib/server/admin/audit';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { monerizMode } from '@/lib/server/payments/moneriz';
import { reconcileMonerizAttempt } from '@/lib/server/daraji/moneriz-reconcile';
import { ACTIVATABLE_STATUSES } from '@/lib/server/daraji/pass-activation';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const fail = (status: number, error: string, message: string) =>
  NextResponse.json({ error, message }, { status });

export async function POST(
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

    const secret = process.env.MONERIZ_SECRET_KEY ?? '';
    const mode = monerizMode(secret);
    if (!mode) return fail(503, 'PAYMENTS_DISABLED', 'Moneriz n’est pas configuré.');

    const { id } = await ctx.params;
    const sub = await prisma.subscription.findUnique({
      where: { id },
      select: {
        id: true,
        userId: true,
        plan: true,
        status: true,
        provider: true,
        amountFcfa: true,
        checkoutMode: true,
        checkoutSessionId: true,
      },
    });
    if (!sub) return fail(404, 'SUBSCRIPTION_NOT_FOUND', 'Souscription introuvable');
    if (sub.provider !== 'moneriz') {
      return fail(409, 'NOT_MONERIZ', 'Ce Pass n’a pas été payé par Moneriz.');
    }
    if (sub.status === 'ACTIVE')
      return NextResponse.json({ outcome: 'activated', alreadyActive: true });
    if (!ACTIVATABLE_STATUSES.includes(sub.status)) {
      return fail(
        409,
        'NOT_RECONCILABLE',
        'Ce Pass est annulé ou expiré : il ne peut pas être rouvert.',
      );
    }
    if (!sub.checkoutSessionId) {
      return fail(409, 'NO_SESSION', 'Aucune session Moneriz n’a été créée pour cette tentative.');
    }

    const outcome = await reconcileMonerizAttempt(
      { ...sub, checkoutSessionId: sub.checkoutSessionId },
      secret,
      mode,
    );
    await logAdminAction(prisma, {
      actorId: auth.admin.id,
      action: 'subscription.reconcile',
      targetType: 'Subscription',
      targetId: id,
      metadata: { outcome, from: sub.status },
    });
    return NextResponse.json({ outcome });
  });
}
