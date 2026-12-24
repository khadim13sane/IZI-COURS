// POST /api/webhooks/moneriz — URL à déclarer chez Moneriz (« Clés & webhook »),
// une par mode : https://<domaine izikit>/api/webhooks/moneriz.
// Appel serveur à serveur : ni cookie ni CSRF. Signature X-Moneriz-Signature
// vérifiée sur le corps brut. Chaque événement (evt_…) est traité une seule fois :
// enregistrement dans WebhookLog, effet sur le Pass et marquage « traité » dans
// la même transaction. 204 seulement après commit ; 503 sinon (Moneriz réessaie).
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/server/prisma';
import {
  monerizMode,
  parseMonerizEvent,
  verifyMonerizSignature,
  type MonerizEvent,
  type MonerizMode,
} from '@/lib/server/payments/moneriz';
import { createNotification } from '@/lib/server/notifications';
import { PLANS, isPlanId, planDays } from '@/lib/subscription-plans';
import { log } from '@/lib/server/observability/log';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_BODY = 1024 * 1024;

type Tx = Prisma.TransactionClient;
type Outcome =
  | { kind: 'activated'; subscriptionId: string; userId: string; plan: string; amountFcfa: number; end: Date }
  | { kind: 'done' }
  | { kind: 'ignored'; reason: string };

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Copie de l'événement pour le journal, sans les coordonnées du payeur. */
function redact(event: MonerizEvent): Prisma.InputJsonValue {
  const copy = JSON.parse(JSON.stringify(event)) as MonerizEvent;
  for (const key of ['payment', 'withdrawal']) {
    const item = copy.data[key];
    if (isObject(item)) {
      delete item.customer;
      delete item.destination;
    }
  }
  return copy as unknown as Prisma.InputJsonValue;
}

async function applyEvent(tx: Tx, event: MonerizEvent, mode: MonerizMode): Promise<Outcome> {
  if (event.type !== 'payment.succeeded' && event.type !== 'payment.reversed') {
    // payment.failed / payment.expired : la session reste ouverte ou un succès tardif reste possible.
    return { kind: 'ignored', reason: event.type };
  }
  const payment = event.data.payment;
  if (!isObject(payment) || typeof payment.id !== 'string' || typeof payment.reference !== 'string') {
    return { kind: 'ignored', reason: 'no_payment' };
  }
  const meta = isObject(payment.metadata) ? payment.metadata : {};
  const sub = await tx.subscription.findUnique({ where: { id: payment.reference } });
  if (!sub || sub.provider !== 'moneriz') return { kind: 'ignored', reason: 'unknown_reference' };

  const sessionId = typeof meta.checkoutSessionId === 'string' ? meta.checkoutSessionId : null;
  const mismatch =
    payment.mode !== mode ||
    sub.checkoutMode !== mode ||
    meta.orderId !== sub.id ||
    (sub.checkoutSessionId !== null && sessionId !== null && sessionId !== sub.checkoutSessionId) ||
    payment.amount !== sub.amountFcfa ||
    payment.currency !== 'XOF';
  if (mismatch) {
    log.warn('moneriz payment does not match its subscription', {
      subscriptionId: sub.id,
      paymentId: payment.id,
      mode: String(payment.mode),
      amount: Number(payment.amount),
      expected: sub.amountFcfa,
    });
    return { kind: 'ignored', reason: 'mismatch' };
  }

  if (event.type === 'payment.reversed') {
    // Paiement annulé après coup : le Pass acheté avec ce paiement est retiré.
    await tx.subscription.updateMany({
      where: { id: sub.id, status: 'ACTIVE', externalRef: payment.id },
      data: { status: 'CANCELED', canceledAt: new Date() },
    });
    return { kind: 'done' };
  }

  if (payment.status !== 'paid') return { kind: 'ignored', reason: `status_${String(payment.status)}` };

  const start = new Date();
  const end = new Date(start.getTime() + planDays(sub.plan) * DAY_MS);
  const r = await tx.subscription.updateMany({
    where: { id: sub.id, status: { not: 'ACTIVE' } },
    data: {
      status: 'ACTIVE',
      currentPeriodStart: start,
      currentPeriodEnd: end,
      externalRef: payment.id,
      checkoutSessionId: sub.checkoutSessionId ?? sessionId,
    },
  });
  if (r.count !== 1) return { kind: 'ignored', reason: 'already_active' };
  return { kind: 'activated', subscriptionId: sub.id, userId: sub.userId, plan: sub.plan, amountFcfa: sub.amountFcfa, end };
}

export async function POST(req: NextRequest): Promise<Response> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const secret = process.env.MONERIZ_WEBHOOK_SECRET ?? '';
    const mode = monerizMode(process.env.MONERIZ_SECRET_KEY);
    if (!secret || !mode) return new Response(null, { status: 503 });

    // Corps brut lu avant tout parseur JSON : la signature porte sur ces octets.
    const raw = await req.text();
    if (raw.length > MAX_BODY) return new Response(null, { status: 413 });
    if (!verifyMonerizSignature(raw, secret, req.headers.get('x-moneriz-signature') ?? '')) {
      return NextResponse.json({ error: 'INVALID_SIGNATURE' }, { status: 401 });
    }

    let event: MonerizEvent | null;
    try {
      event = parseMonerizEvent(JSON.parse(raw));
    } catch {
      event = null;
    }
    if (!event) return new Response(null, { status: 400 });
    const ev = event;
    const key = { externalId: ev.id, eventType: ev.type };

    let outcome: Outcome;
    try {
      outcome = await prisma.$transaction(async (tx) => {
        const existing = await tx.webhookLog.findUnique({
          where: { externalId_eventType: key },
          select: { processedAt: true },
        });
        if (existing?.processedAt) return { kind: 'ignored', reason: 'duplicate' } as Outcome;
        if (!existing) {
          await tx.webhookLog.create({ data: { provider: 'moneriz', ...key, payload: redact(ev) } });
        }
        const result = await applyEvent(tx, ev, mode);
        await tx.webhookLog.update({ where: { externalId_eventType: key }, data: { processedAt: new Date() } });
        return result;
      });
    } catch (err) {
      log.warn('moneriz webhook not stored', { eventId: ev.id, err: (err as Error).message });
      return new Response(null, { status: 503 });
    }

    if (outcome.kind === 'activated') {
      const label = isPlanId(outcome.plan) ? PLANS[outcome.plan].label : 'Pass Daraji';
      try {
        await createNotification(prisma, {
          userId: outcome.userId,
          type: 'PAYMENT_RECEIVED',
          title: 'Pass Daraji activé',
          body: `Ton ${label} est actif jusqu’au ${outcome.end.toLocaleDateString('fr-FR')}.`,
          data: { subscriptionId: outcome.subscriptionId, plan: outcome.plan, amountFcfa: outcome.amountFcfa },
          dedupeKey: `pass-activated:${outcome.subscriptionId}`,
        });
      } catch (err) {
        // Le Pass est déjà actif : la notification manquée ne justifie pas un nouvel envoi.
        log.warn('moneriz activation notification failed', { subscriptionId: outcome.subscriptionId, err: (err as Error).message });
      }
    }
    return new Response(null, { status: 204 });
  });
}
