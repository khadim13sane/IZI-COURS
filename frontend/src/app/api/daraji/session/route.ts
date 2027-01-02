// GET /api/daraji/session — état de session pour le client Daraji : identité
// (ou null pour un invité), Pass actif non expiré, options serveur (assistant
// IA, paiement). Remplace l'ancien /api/config de Daraji.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { optionalAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { monerizMode } from '@/lib/server/payments/moneriz';
import { reconcileMonerizAttempt } from '@/lib/server/daraji/moneriz-reconcile';
import { log } from '@/lib/server/observability/log';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const NO_STORE = { 'Cache-Control': 'no-store' };
/** Au-delà, une tentative en attente n'est plus rapprochée à chaque visite. */
const RECONCILE_WINDOW_MS = 24 * 60 * 60 * 1000;
/** Une même tentative n'est pas redemandée à Moneriz plus d'une fois par intervalle. */
const RECONCILE_INTERVAL_MS = 15_000;
/** Cette route sert chaque ouverture de Daraji : Moneriz ne doit pas la ralentir. */
const RECONCILE_TIMEOUT_MS = 3000;

function features() {
  return {
    aiEnabled: Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
    paymentsEnabled: Boolean(
      monerizMode(process.env.MONERIZ_SECRET_KEY ?? '') || process.env.MONEROO_SECRET_KEY,
    ),
  };
}

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await optionalAuth(req.headers.get('authorization'));
    const row = auth
      ? await prisma.user.findUnique({
          where: { id: auth.user.sub },
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            name: true,
            role: true,
            studentProfile: { select: { classId: true, seriesId: true, kind: true } },
          },
        })
      : null;
    if (!row) {
      return NextResponse.json(
        { user: null, pass: null, features: features() },
        { headers: NO_STORE },
      );
    }

    // Comptes Google : seul `name` (nom complet) est enregistré ; on en tire le prénom.
    const { name, studentProfile, ...identity } = row;
    // Classe enregistrée sur le compte : c'est elle qui limite l'accès de l'élève
    // (null tant que le compte n'a pas de profil : choix libre à l'onboarding).
    const user = {
      ...identity,
      classId: studentProfile?.classId ?? null,
      seriesId: studentProfile?.seriesId ?? null,
      kind: studentProfile?.kind ?? null,
    };
    if (!user.firstName && name) user.firstName = name.trim().split(/\s+/)[0] || null;

    const activeQuery = {
      where: { userId: user.id, status: 'ACTIVE', currentPeriodEnd: { gt: new Date() } },
      orderBy: { currentPeriodEnd: 'desc' as const },
      select: { plan: true, status: true, currentPeriodEnd: true },
    };
    let sub = await prisma.subscription.findFirst(activeQuery);

    // Paiement Moneriz encore en attente (retour de la page de paiement, webhook
    // perdu) : izikit demande lui-même à Moneriz si la session est payée.
    const monerizKey = process.env.MONERIZ_SECRET_KEY ?? '';
    const mode = monerizMode(monerizKey);
    if (!sub && mode) {
      const pending = await prisma.subscription.findFirst({
        where: {
          userId: user.id,
          provider: 'moneriz',
          status: 'PENDING',
          checkoutSessionId: { not: null },
          createdAt: { gt: new Date(Date.now() - RECONCILE_WINDOW_MS) },
        },
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          userId: true,
          plan: true,
          amountFcfa: true,
          checkoutMode: true,
          checkoutSessionId: true,
        },
      });
      if (pending) {
        try {
          // Réservation atomique : au plus une lecture chez Moneriz toutes les 15 s
          // par tentative, même avec plusieurs onglets ou un client trop insistant.
          const claim = await prisma.subscription.updateMany({
            where: {
              id: pending.id,
              status: 'PENDING',
              updatedAt: { lt: new Date(Date.now() - RECONCILE_INTERVAL_MS) },
            },
            data: { updatedAt: new Date() },
          });
          if (claim.count === 1) {
            const outcome = await reconcileMonerizAttempt(pending, monerizKey, mode, {
              timeoutMs: RECONCILE_TIMEOUT_MS,
            });
            if (outcome === 'activated') {
              sub = await prisma.subscription.findFirst(activeQuery);
            } else if (outcome === 'closed') {
              // Session expirée chez Moneriz : plus rien à demander. Un webhook tardif
              // peut toujours activer une tentative FAILED.
              await prisma.subscription.updateMany({
                where: { id: pending.id, status: 'PENDING' },
                data: { status: 'FAILED' },
              });
            }
          }
        } catch (err) {
          // Le rapprochement est un filet de secours : il ne doit jamais faire
          // passer l'élève pour déconnecté.
          log.warn('moneriz reconciliation on session failed', {
            subscriptionId: pending.id,
            err: (err as Error).message,
          });
        }
      }
    }
    const pass = sub
      ? { plan: sub.plan, status: sub.status, expiresAt: sub.currentPeriodEnd.toISOString() }
      : null;

    return NextResponse.json({ user, pass, features: features() }, { headers: NO_STORE });
  });
}
