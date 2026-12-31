// GET /api/daraji/payments/return?commande=<id> — état d'UNE commande de Pass pour la
// page de retour de paiement de Daraji. Le navigateur ne décide de rien : « active »
// n'est renvoyé que si la souscription de cet élève, pour cette commande, est ACTIVE
// et non expirée. Prénom, formule, montant payé et date de fin viennent de la base.
// Ne touche pas au webhook : en cas de webhook perdu, même rattrapage que /session.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { monerizMode } from '@/lib/server/payments/moneriz';
import { reconcilePendingThrottled } from '@/lib/server/daraji/moneriz-reconcile-throttled';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const NO_STORE = { 'Cache-Control': 'no-store' };
/** Retour sans identifiant de commande (adresse émise avant cette page) : dernière commande récente. */
const LEGACY_WINDOW_MS = 24 * 60 * 60 * 1000;

const PLAN_NAMES: Record<string, string> = {
  MONTHLY: 'Mensuel',
  QUARTERLY: 'Trimestriel',
  ANNUAL: 'Année scolaire',
};

function formulaLabel(plan: string): string {
  const name = PLAN_NAMES[plan];
  return name ? `Pass Daraji · ${name}` : 'Pass Daraji';
}

const SELECT = {
  id: true,
  userId: true,
  plan: true,
  status: true,
  provider: true,
  amountFcfa: true,
  currentPeriodEnd: true,
  checkoutSessionId: true,
  checkoutMode: true,
} as const;

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAuth(req.headers.get('authorization'));
    if (auth instanceof NextResponse) return auth;
    const userId = auth.user.sub;

    const raw = req.nextUrl.searchParams.get('commande');
    const commande = raw && raw.length <= 64 ? raw : null;
    if (raw && !commande) {
      return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404, headers: NO_STORE });
    }

    // Toujours filtré par élève : la commande d'un autre est indiscernable d'une commande inconnue.
    const where = commande
      ? { id: commande, userId }
      : { userId, createdAt: { gt: new Date(Date.now() - LEGACY_WINDOW_MS) } };
    let sub = await prisma.subscription.findFirst({
      where,
      orderBy: { createdAt: 'desc' },
      select: SELECT,
    });
    if (!sub) return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404, headers: NO_STORE });

    // Webhook pas encore arrivé (ou perdu) : on demande nous-mêmes à Moneriz, de serveur à serveur.
    if (sub.status === 'PENDING' && sub.provider === 'moneriz' && sub.checkoutSessionId) {
      const key = process.env.MONERIZ_SECRET_KEY ?? '';
      const mode = monerizMode(key);
      if (mode) {
        const outcome = await reconcilePendingThrottled(sub, key, mode);
        if (outcome === 'activated' || outcome === 'closed') {
          sub =
            (await prisma.subscription.findFirst({
              where: { id: sub.id, userId },
              select: SELECT,
            })) ?? sub;
        }
      }
    }

    const now = new Date();
    if (sub.status === 'ACTIVE' && sub.currentPeriodEnd > now) {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { firstName: true, name: true },
      });
      const firstName = user?.firstName?.trim() || user?.name?.trim().split(/\s+/)[0] || null;
      return NextResponse.json(
        {
          state: 'active',
          firstName,
          formula: formulaLabel(sub.plan),
          amountFcfa: sub.amountFcfa,
          validUntil: sub.currentPeriodEnd.toISOString(),
        },
        { headers: NO_STORE },
      );
    }
    if (sub.status === 'PENDING') {
      return NextResponse.json({ state: 'pending' }, { headers: NO_STORE });
    }
    return NextResponse.json({ state: 'failed' }, { headers: NO_STORE });
  });
}
