// Test de bout en bout du paiement Moneriz : vraie base Postgres, faux serveur Moneriz.
// Lancé seulement avec MONERIZ_E2E=1 ET une base locale (localhost / 127.0.0.1) :
//   MONERIZ_E2E=1 DATABASE_URL=postgresql://…@localhost:54329/postgres \
//   DIRECT_URL=<même url> pnpm exec vitest run src/app/api/webhooks/moneriz/e2e.integration.test.ts
// Les clés ci-dessous sont des valeurs inventées : aucun secret réel n'entre ici.
import { createHmac } from 'node:crypto';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

vi.mock('@/lib/server/middleware', () => ({ requireAuth: vi.fn() }));

import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { hasPassOrAdmin } from '@/lib/server/daraji/pass-access';
import { POST as checkout } from '@/app/api/daraji/payments/checkout/route';
import { POST as webhook } from './route';

const dbUrl = process.env.DATABASE_URL ?? '';
const isLocalDb = /@(localhost|127\.0\.0\.1)[:/]/.test(dbUrl);
const enabled = process.env.MONERIZ_E2E === '1' && isLocalDb;
if (process.env.MONERIZ_E2E === '1' && !isLocalDb) {
  throw new Error('MONERIZ_E2E refuse de tourner : DATABASE_URL doit viser localhost.');
}

const KEY = 'izp_test_sk_fake_e2e';
const WHSEC = 'whsec_fake_e2e';
const DAY = 24 * 60 * 60 * 1000;

interface FakeSession {
  id: string;
  status: string;
  paymentStatus: string | null;
  paymentId: string | null;
  body: Record<string, unknown>;
}
const sessions = new Map<string, FakeSession>();
const byKey = new Map<string, string>();
let sessionCalls = 0;

function fakeMoneriz(): typeof fetch {
  return (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const json = (b: unknown, status = 200) =>
      new Response(JSON.stringify(b), { status, headers: { 'content-type': 'application/json' } });
    if (url.endsWith('/v1/checkout-sessions') && init?.method === 'POST') {
      const idem = new Headers(init.headers).get('idempotency-key') ?? '';
      const known = byKey.get(idem);
      const req = JSON.parse(String(init.body)) as Record<string, unknown>;
      let s = known ? sessions.get(known) : undefined;
      if (!s) {
        sessionCalls += 1;
        s = {
          id: `cs_${sessionCalls}`,
          status: 'open',
          paymentStatus: null,
          paymentId: null,
          body: req,
        };
        sessions.set(s.id, s);
        byKey.set(idem, s.id);
      }
      return json({
        id: s.id,
        mode: 'test',
        amount: s.body.amount,
        currency: s.body.currency,
        reference: s.body.reference,
        metadata: s.body.metadata,
        integrationMode: 'redirect',
        checkoutUrl: `https://pay.moneriz.test/${s.id}`,
        status: s.status,
      });
    }
    const m = /\/v1\/checkout-sessions\/([^/?]+)$/.exec(url);
    if (m && (init?.method ?? 'GET') === 'GET') {
      const s = sessions.get(decodeURIComponent(m[1]!));
      if (!s) return json({ error: { code: 'NOT_FOUND' } }, 404);
      return json({
        id: s.id,
        status: s.status,
        mode: 'test',
        amount: s.body.amount,
        currency: s.body.currency,
        reference: s.body.reference,
        metadata: s.body.metadata,
        paymentId: s.paymentId,
        paymentStatus: s.paymentStatus,
      });
    }
    return json({ error: { code: 'UNEXPECTED' } }, 500);
  }) as typeof fetch;
}

function post(path: string, body: unknown, headers: Record<string, string> = {}) {
  return new NextRequest(`http://localhost:3000${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

async function buy(plan: 'MONTHLY' | 'QUARTERLY' | 'ANNUAL' = 'MONTHLY') {
  return checkout(
    post(
      '/api/daraji/payments/checkout',
      { plan },
      { 'x-csrf-token': 'tok', cookie: 'app-csrf=tok' },
    ),
  );
}

let evtCounter = 0;
function event(
  type: string,
  sub: { id: string; amountFcfa: number },
  over: Record<string, unknown> = {},
  id = `evt_${++evtCounter}`,
) {
  return {
    id,
    type,
    createdAt: new Date().toISOString(),
    data: {
      payment: {
        id: 'pay_1',
        reference: sub.id,
        status: 'paid',
        mode: 'test',
        amount: sub.amountFcfa,
        currency: 'XOF',
        metadata: { orderId: sub.id },
        customer: { email: 'ne-doit-pas-etre-journalise@example.org' },
        ...over,
      },
    },
  };
}

function send(payload: unknown, opts: { secret?: string; t?: number; header?: string } = {}) {
  const raw = JSON.stringify(payload);
  const t = String(opts.t ?? Date.now());
  const v1 = createHmac('sha256', opts.secret ?? WHSEC)
    .update(`${t}.${raw}`)
    .digest('hex');
  return webhook(
    post('/api/webhooks/moneriz', raw, {
      'x-moneriz-signature': opts.header ?? `t=${t},v1=${v1}`,
    }),
  );
}

async function pending(plan: 'MONTHLY' | 'QUARTERLY' | 'ANNUAL' = 'MONTHLY') {
  const res = await buy(plan);
  expect(res.status).toBe(200);
  const sub = await prisma.subscription.findFirstOrThrow({ orderBy: { createdAt: 'desc' } });
  return sub;
}

describe.skipIf(!enabled)('Moneriz de bout en bout (base locale, faux Moneriz)', () => {
  let userId = '';

  beforeAll(() => {
    process.env.MONERIZ_SECRET_KEY = KEY;
    process.env.MONERIZ_WEBHOOK_SECRET = WHSEC;
    vi.stubGlobal('fetch', fakeMoneriz());
  });
  afterAll(async () => {
    vi.unstubAllGlobals();
    await prisma.$disconnect();
  });

  beforeEach(async () => {
    sessions.clear();
    byKey.clear();
    sessionCalls = 0;
    await prisma.notification.deleteMany();
    await prisma.webhookLog.deleteMany();
    await prisma.subscription.deleteMany();
    await prisma.pricingHistory.deleteMany();
    await prisma.pricingPlan.deleteMany();
    await prisma.user.deleteMany();
    const u = await prisma.user.create({
      data: { email: 'eleve-test@example.org', firstName: 'Awa', lastName: 'Diop' },
    });
    userId = u.id;
    vi.mocked(requireAuth).mockResolvedValue({ user: { sub: u.id, email: u.email } } as never);
  });

  it('1. le checkout enregistre une tentative PENDING et un second clic reprend la même', async () => {
    const r1 = await buy();
    const b1 = (await r1.json()) as { checkoutUrl: string };
    expect(b1.checkoutUrl).toMatch(/^https:\/\/pay\.moneriz\.test\/cs_1$/);
    const r2 = await buy();
    const b2 = (await r2.json()) as { checkoutUrl: string };
    expect(b2.checkoutUrl).toBe(b1.checkoutUrl);
    expect(sessionCalls).toBe(1);
    const subs = await prisma.subscription.findMany();
    expect(subs).toHaveLength(1);
    expect(subs[0]).toMatchObject({
      status: 'PENDING',
      provider: 'moneriz',
      amountFcfa: 2000,
      durationDays: 30,
      checkoutMode: 'test',
      checkoutSessionId: 'cs_1',
    });
    expect(await hasPassOrAdmin(userId)).toBe(false);
  });

  it('2. un paiement réussi signé active le Pass pour la durée de la formule', async () => {
    const sub = await pending('QUARTERLY');
    const before = Date.now();
    const res = await send(event('payment.succeeded', sub));
    expect(res.status).toBe(204);
    const after = await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } });
    expect(after.status).toBe('ACTIVE');
    expect(after.externalRef).toBe('pay_1');
    const days = (after.currentPeriodEnd.getTime() - after.currentPeriodStart.getTime()) / DAY;
    expect(days).toBe(90);
    expect(after.currentPeriodStart.getTime()).toBeGreaterThanOrEqual(before - 1000);
    expect(await hasPassOrAdmin(userId)).toBe(true);
    expect(await prisma.notification.count({ where: { userId } })).toBe(1);
  });

  it('3. le journal ne garde pas les coordonnées du payeur', async () => {
    const sub = await pending();
    await send(event('payment.succeeded', sub));
    const log = await prisma.webhookLog.findFirstOrThrow();
    expect(JSON.stringify(log.payload)).not.toContain('ne-doit-pas-etre-journalise');
  });

  it('4. un événement rejoué (même id) ne réactive rien et ne double pas la période', async () => {
    const sub = await pending();
    const evt = event('payment.succeeded', sub, {}, 'evt_rejoue');
    expect((await send(evt)).status).toBe(204);
    const first = await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } });
    expect((await send(evt)).status).toBe(204);
    const second = await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } });
    expect(second.currentPeriodEnd.getTime()).toBe(first.currentPeriodEnd.getTime());
    expect(await prisma.webhookLog.count()).toBe(1);
    expect(await prisma.notification.count()).toBe(1);
  });

  it('5. un autre événement du même paiement ne prolonge pas un Pass déjà actif', async () => {
    const sub = await pending();
    await send(event('payment.succeeded', sub));
    const first = await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } });
    expect((await send(event('payment.succeeded', sub))).status).toBe(204);
    const second = await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } });
    expect(second.currentPeriodEnd.getTime()).toBe(first.currentPeriodEnd.getTime());
  });

  it('6. signature fausse, mauvais secret ou horodatage ancien : 401, rien ne change', async () => {
    const sub = await pending();
    const evt = event('payment.succeeded', sub);
    expect((await send(evt, { secret: 'whsec_autre' })).status).toBe(401);
    expect((await send(evt, { header: 't=1,v1=abc' })).status).toBe(401);
    expect((await send(evt, { header: '' })).status).toBe(401);
    expect((await send(evt, { t: Date.now() - 10 * 60 * 1000 })).status).toBe(401);
    const after = await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } });
    expect(after.status).toBe('PENDING');
    expect(await hasPassOrAdmin(userId)).toBe(false);
  });

  it('7. un montant faux est ignoré (la tentative reste PENDING)', async () => {
    const sub = await pending();
    const res = await send(event('payment.succeeded', sub, { amount: 1 }));
    expect(res.status).toBe(204);
    expect((await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } })).status).toBe(
      'PENDING',
    );
  });

  it('8. un paiement en mode live reçu avec une clé test est ignoré', async () => {
    const sub = await pending();
    await send(event('payment.succeeded', sub, { mode: 'live' }));
    expect((await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } })).status).toBe(
      'PENDING',
    );
  });

  it('9. une référence inconnue est ignorée sans erreur', async () => {
    const res = await send(event('payment.succeeded', { id: 'inconnue', amountFcfa: 2000 }));
    expect(res.status).toBe(204);
    expect(await prisma.subscription.count({ where: { status: 'ACTIVE' } })).toBe(0);
  });

  it('10. un paiement non encore « paid » n’active pas le Pass', async () => {
    const sub = await pending();
    await send(event('payment.succeeded', sub, { status: 'pending' }));
    expect((await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } })).status).toBe(
      'PENDING',
    );
  });

  it('11. payment.reversed retire le Pass immédiatement', async () => {
    const sub = await pending();
    await send(event('payment.succeeded', sub));
    expect(await hasPassOrAdmin(userId)).toBe(true);
    expect((await send(event('payment.reversed', sub))).status).toBe(204);
    const after = await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } });
    expect(after.status).toBe('CANCELED');
    expect(after.canceledAt).not.toBeNull();
    expect(await hasPassOrAdmin(userId)).toBe(false);
  });

  it('12. un ancien succès rejoué avec un nouvel id ne rallume pas un Pass retourné', async () => {
    const sub = await pending();
    await send(event('payment.succeeded', sub));
    await send(event('payment.reversed', sub));
    await send(event('payment.succeeded', sub));
    expect((await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } })).status).toBe(
      'CANCELED',
    );
    expect(await hasPassOrAdmin(userId)).toBe(false);
  });

  it('13. un retour reçu avant l’activation interdit toute activation ultérieure', async () => {
    const sub = await pending();
    await send(event('payment.reversed', sub));
    await send(event('payment.succeeded', sub));
    expect((await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } })).status).toBe(
      'CANCELED',
    );
  });

  it('14. webhook perdu : le rapprochement lit la session et active le Pass', async () => {
    const sub = await pending();
    const s = sessions.get('cs_1')!;
    s.status = 'complete';
    s.paymentStatus = 'paid';
    s.paymentId = 'pay_perdu';
    const res = await buy();
    expect(res.status).toBe(409);
    const after = await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } });
    expect(after.status).toBe('ACTIVE');
    expect(after.externalRef).toBe('pay_perdu');
    expect(await hasPassOrAdmin(userId)).toBe(true);
  });

  it('15. rapprochement : session payée mais montant différent, rien n’est activé', async () => {
    const sub = await pending();
    const s = sessions.get('cs_1')!;
    s.status = 'complete';
    s.paymentStatus = 'paid';
    s.paymentId = 'pay_x';
    s.body = { ...s.body, amount: 1 };
    await buy();
    expect(
      (await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } })).status,
    ).not.toBe('ACTIVE');
    expect(await hasPassOrAdmin(userId)).toBe(false);
  });

  it('16. un Pass actif ne peut pas être racheté avant les 7 derniers jours', async () => {
    const sub = await pending();
    await send(event('payment.succeeded', sub));
    const res = await buy();
    expect(res.status).toBe(409);
    expect(((await res.json()) as { error: string }).error).toBe('SUBSCRIPTION_EXISTS');
  });

  it('17. renouvellement anticipé : le nouveau Pass commence à la fin de l’actuel', async () => {
    const first = await pending();
    await send(event('payment.succeeded', first));
    await prisma.subscription.update({
      where: { id: first.id },
      data: { currentPeriodEnd: new Date(Date.now() + 3 * DAY) },
    });
    const second = await pending();
    await send(event('payment.succeeded', second, { id: 'pay_2' }));
    const a = await prisma.subscription.findUniqueOrThrow({ where: { id: first.id } });
    const b = await prisma.subscription.findUniqueOrThrow({ where: { id: second.id } });
    expect(b.status).toBe('ACTIVE');
    expect(b.currentPeriodStart.getTime()).toBe(a.currentPeriodEnd.getTime());
  });

  it('18. sans secret de webhook configuré, la route répond 503', async () => {
    const sub = await pending();
    const saved = process.env.MONERIZ_WEBHOOK_SECRET;
    delete process.env.MONERIZ_WEBHOOK_SECRET;
    try {
      expect((await send(event('payment.succeeded', sub))).status).toBe(503);
    } finally {
      process.env.MONERIZ_WEBHOOK_SECRET = saved;
    }
    expect((await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } })).status).toBe(
      'PENDING',
    );
  });

  it('19. un corps illisible ou non conforme : 400 sans effet', async () => {
    const raw = 'pas du json';
    const t = String(Date.now());
    const v1 = createHmac('sha256', WHSEC).update(`${t}.${raw}`).digest('hex');
    const res = await webhook(
      post('/api/webhooks/moneriz', raw, { 'x-moneriz-signature': `t=${t},v1=${v1}` }),
    );
    expect(res.status).toBe(400);
  });

  it('20. deux webhooks simultanés du même événement n’activent qu’une fois', async () => {
    const sub = await pending();
    const evt = event('payment.succeeded', sub, {}, 'evt_course');
    const [a, b] = await Promise.all([send(evt), send(evt)]);
    expect([204, 503]).toContain(a.status);
    expect([204, 503]).toContain(b.status);
    if (a.status === 503 || b.status === 503) await send(evt);
    const after = await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } });
    expect(after.status).toBe('ACTIVE');
    expect(await prisma.notification.count()).toBe(1);
  });

  it('21. la durée figée au paiement l’emporte sur un changement ultérieur de formule', async () => {
    const sub = await pending('MONTHLY');
    expect(sub.durationDays).toBe(30);
    await prisma.subscription.update({ where: { id: sub.id }, data: { durationDays: 45 } });
    await send(event('payment.succeeded', sub));
    const after = await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } });
    expect((after.currentPeriodEnd.getTime() - after.currentPeriodStart.getTime()) / DAY).toBe(45);
  });

  it('22. une ancienne ligne sans durée figée retombe sur la durée de sa formule', async () => {
    const sub = await pending('QUARTERLY');
    await prisma.subscription.update({ where: { id: sub.id }, data: { durationDays: null } });
    await send(event('payment.succeeded', sub));
    const after = await prisma.subscription.findUniqueOrThrow({ where: { id: sub.id } });
    expect((after.currentPeriodEnd.getTime() - after.currentPeriodStart.getTime()) / DAY).toBe(90);
  });

  it('23. un changement de tarif ne touche que les paiements créés ensuite', async () => {
    await prisma.pricingPlan.create({
      data: { id: 'pp1', code: 'MONTHLY', name: 'Pass mensuel', priceFcfa: 2000, durationDays: 30 },
    });
    const first = await buy();
    expect(first.status).toBe(200);
    const old = await prisma.subscription.findFirstOrThrow();
    expect(old).toMatchObject({ amountFcfa: 2000, durationDays: 30 });
    // L'admin change le tarif : l'achat déjà enregistré garde son prix et sa durée.
    await prisma.pricingPlan.update({
      where: { code: 'MONTHLY' },
      data: { priceFcfa: 2500, durationDays: 31, version: { increment: 1 } },
    });
    const same = await prisma.subscription.findUniqueOrThrow({ where: { id: old.id } });
    expect(same).toMatchObject({ amountFcfa: 2000, durationDays: 30 });
    // Son webhook (au prix d'origine) active toujours le Pass pour 30 jours.
    expect((await send(event('payment.succeeded', old))).status).toBe(204);
    const done = await prisma.subscription.findUniqueOrThrow({ where: { id: old.id } });
    expect(done.status).toBe('ACTIVE');
    expect((done.currentPeriodEnd.getTime() - done.currentPeriodStart.getTime()) / DAY).toBe(30);
    // Un nouvel achat (renouvellement anticipé) est au nouveau prix.
    await prisma.subscription.update({
      where: { id: old.id },
      data: { currentPeriodEnd: new Date(Date.now() + 3 * DAY) },
    });
    expect((await buy()).status).toBe(200);
    const fresh = await prisma.subscription.findFirstOrThrow({ where: { status: 'PENDING' } });
    expect(fresh).toMatchObject({ amountFcfa: 2500, durationDays: 31 });
  });

  it('24. une formule désactivée ne peut plus être achetée', async () => {
    await prisma.pricingPlan.create({
      data: {
        id: 'pp1',
        code: 'MONTHLY',
        name: 'Pass mensuel',
        priceFcfa: 2000,
        durationDays: 30,
        active: false,
      },
    });
    const res = await buy();
    expect(res.status).toBe(409);
    expect(await prisma.subscription.count()).toBe(0);
    expect(sessionCalls).toBe(0);
  });
});
