// POST /api/webhooks/moneroo — URL à déclarer chez Moneroo (Developers → Webhooks).
// Appel serveur à serveur : pas de CSRF, signature HMAC dans X-Moneroo-Signature
// sur le corps brut. On ne fait jamais confiance au seul webhook : statut, montant
// et devise sont revérifiés auprès de l'API Moneroo avant d'activer le Pass.
// Après une signature valide, la réponse est 200 (décision prise ou ignorée),
// sauf si l'API de vérification est injoignable : 503 pour que Moneroo réessaie.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/server/prisma';
import { fetchMonerooPayment, verifyMonerooSignature } from '@/lib/server/payments/moneroo';
import { createNotification } from '@/lib/server/notifications';
import { PLANS, isPlanId } from '@/lib/subscription-plans';
import { log } from '@/lib/server/observability/log';
import { ACTIVATABLE_STATUSES, passPeriod } from '@/lib/server/daraji/pass-activation';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const HANDLED_EVENTS = new Set(['payment.success', 'payment.failed', 'payment.cancelled']);

interface MonerooEvent {
  event?: string;
  data?: { id?: string; metadata?: Record<string, unknown> };
}

const ok = (body: Record<string, unknown>) => NextResponse.json(body, { status: 200 });

// Moneroo ne signe pas d'horodatage : un événement signé intercepté pourrait être
// renvoyé à volonté. Chaque décision définitive est enregistrée dans WebhookLog
// (paiement + événement) ; un rejeu reçoit 200 sans rien relire chez Moneroo.
async function markHandled(paymentId: string, eventName: string): Promise<void> {
  const key = { externalId: paymentId, eventType: `moneroo:${eventName}` };
  try {
    await prisma.webhookLog.upsert({
      where: { externalId_eventType: key },
      create: {
        provider: 'moneroo',
        ...key,
        payload: { event: eventName, paymentId },
        processedAt: new Date(),
      },
      update: { processedAt: new Date() },
    });
  } catch (err) {
    log.warn('moneroo webhook not recorded', { paymentId, err: (err as Error).message });
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const raw = await req.text();
    const secret = process.env.MONEROO_WEBHOOK_SECRET ?? '';
    if (!verifyMonerooSignature(raw, req.headers.get('x-moneroo-signature'), secret)) {
      return NextResponse.json({ error: 'INVALID_SIGNATURE' }, { status: 401 });
    }

    let payload: MonerooEvent;
    try {
      payload = JSON.parse(raw) as MonerooEvent;
    } catch {
      return ok({ ignored: true, reason: 'invalid_json' });
    }
    const eventName = String(payload.event ?? '').toLowerCase();
    const paymentId = String(payload.data?.id ?? '');
    // payment.initiated et autres : informatifs, la ligne est déjà PENDING.
    if (!HANDLED_EVENTS.has(eventName) || !paymentId) return ok({ ignored: true });

    const seen = await prisma.webhookLog.findUnique({
      where: { externalId_eventType: { externalId: paymentId, eventType: `moneroo:${eventName}` } },
      select: { processedAt: true },
    });
    if (seen?.processedAt) return ok({ ok: true, duplicate: true });

    const metaSubId = String(payload.data?.metadata?.subscription_id ?? '');
    let sub = await prisma.subscription.findUnique({ where: { externalRef: paymentId } });
    if (!sub && metaSubId) {
      const byId = await prisma.subscription.findUnique({ where: { id: metaSubId } });
      // Repli sur la référence de la metadata seulement si la ligne n'est liée à aucun autre paiement.
      if (
        byId &&
        byId.provider === 'moneroo' &&
        (!byId.externalRef || byId.externalRef === paymentId)
      )
        sub = byId;
    }
    if (!sub) return ok({ ignored: true, reason: 'unknown_payment' });
    if (sub.status === 'ACTIVE') return ok({ ok: true, alreadyActive: true });
    // Pass annulé ou expiré : un ancien succès rejoué ne le rallume jamais.
    if (!ACTIVATABLE_STATUSES.includes(sub.status))
      return ok({ ignored: true, reason: `status_${sub.status}` });

    const live = await fetchMonerooPayment(paymentId);
    if (!live) {
      return NextResponse.json({ error: 'MONEROO_VERIFY_UNAVAILABLE' }, { status: 503 });
    }

    const paid = live.status === 'success' || live.status === 'succeeded';
    const failed = ['failed', 'cancelled', 'canceled', 'expired'].includes(live.status);
    const amountOk = live.amount === sub.amountFcfa && live.currency === 'XOF';
    const subId = sub.id;

    if (paid && amountOk) {
      let end = new Date();
      const activated = await prisma.$transaction(async (tx) => {
        const period = await passPeriod(tx, sub);
        const start = period.start;
        end = period.end;
        const r = await tx.subscription.updateMany({
          where: { id: subId, status: { in: ACTIVATABLE_STATUSES } },
          data: {
            status: 'ACTIVE',
            currentPeriodStart: start,
            currentPeriodEnd: end,
            externalRef: paymentId,
          },
        });
        return r.count === 1;
      });
      if (activated) {
        const label = isPlanId(sub.plan) ? PLANS[sub.plan].label : 'Pass Daradji';
        await createNotification(prisma, {
          userId: sub.userId,
          type: 'PAYMENT_RECEIVED',
          title: 'Pass Daradji activé',
          body: `Ton ${label} est actif jusqu’au ${end.toLocaleDateString('fr-FR')}.`,
          data: { subscriptionId: subId, plan: sub.plan, amountFcfa: sub.amountFcfa },
          dedupeKey: `pass-activated:${subId}`,
        });
      }
      await markHandled(paymentId, eventName);
      return ok({ ok: true, activated });
    }

    if (failed || (paid && !amountOk)) {
      if (paid && !amountOk) {
        log.warn('moneroo amount or currency mismatch', {
          subscriptionId: subId,
          expected: sub.amountFcfa,
          amount: live.amount,
          currency: live.currency,
        });
      }
      await prisma.$transaction(async (tx) => {
        await tx.subscription.updateMany({
          where: { id: subId, status: 'PENDING' },
          data: { status: 'FAILED' },
        });
      });
      await markHandled(paymentId, eventName);
      return ok({ ok: true, failed: true });
    }

    // Statut encore en attente chez Moneroo : on garde PENDING, un prochain webhook tranchera.
    return ok({ ignored: true, reason: `moneroo_status_${live.status || 'unknown'}` });
  });
}
