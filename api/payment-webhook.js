/**
 * POST /api/payment-webhook
 * Vérifie la signature HMAC-SHA256 des webhooks Moneroo / Wave / Orange Money
 * puis active le Pass Daraji dans Supabase (`subscriptions`) via service_role.
 *
 * Moneroo : URL à déclarer dans le tableau de bord (Developers → Webhooks) :
 *   https://<ton-domaine>/api/payment-webhook?provider=moneroo
 * La signature (en-tête X-Moneroo-Signature) porte sur les OCTETS BRUTS du corps :
 * le parsing JSON automatique de Vercel est donc désactivé ci-dessous.
 */

import crypto from 'node:crypto';

export const config = { api: { bodyParser: false } };

const MONEROO_API = 'https://api.moneroo.io';

const PLAN_DAYS = {
  monthly: 30,
  quarterly: 90,
  annual: 365
};

async function readRawBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

function verifyHmacSignature(rawPayload, receivedSignature, secret) {
  if (!secret || !receivedSignature) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawPayload).digest('hex');
  const a = Buffer.from(String(receivedSignature).trim().replace(/^sha256=/i, ''), 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/** Moneroo : re-interroge l'API (défense en profondeur) avant d'accorder le Pass. */
async function verifyMonerooPayment(paymentId) {
  if (!paymentId || !process.env.MONEROO_SECRET_KEY) return null;
  try {
    const resp = await fetch(`${MONEROO_API}/v1/payments/${encodeURIComponent(paymentId)}/verify`, {
      headers: { Authorization: `Bearer ${process.env.MONEROO_SECRET_KEY}`, Accept: 'application/json' },
      signal: AbortSignal.timeout(15000)
    });
    if (!resp.ok) return null;
    const json = await resp.json();
    const d = json?.data || {};
    return {
      status: String(d.status || '').toLowerCase(),
      amount: Number(d.amount),
      currency: String(d.currency?.code || d.currency || '').toUpperCase()
    };
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  const rawBody = await readRawBody(req);

  const isMoneroo =
    Boolean(req.headers['x-moneroo-signature']) ||
    String(req.query?.provider || req.headers['x-daraji-provider'] || '').toLowerCase() === 'moneroo';
  const provider = isMoneroo
    ? 'moneroo'
    : String(req.headers['x-daraji-provider'] || req.query?.provider || 'wave').toLowerCase();

  const secret =
    provider === 'moneroo'
      ? process.env.MONEROO_WEBHOOK_SECRET
      : provider === 'orange_money'
      ? process.env.ORANGE_MONEY_WEBHOOK_SECRET
      : process.env.WAVE_WEBHOOK_SECRET;

  const signature =
    req.headers['x-moneroo-signature'] ||
    req.headers['wave-signature'] ||
    req.headers['x-orange-signature'] ||
    req.headers['x-webhook-signature'] ||
    '';

  if (!verifyHmacSignature(rawBody, signature, secret)) {
    return res.status(401).json({ error: 'Signature webhook invalide.' });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody.toString('utf8') || '{}');
  } catch {
    return res.status(400).json({ error: 'Corps JSON invalide.' });
  }

  let reference;
  let outcome; // 'success' | 'failed' | 'ignore'
  let monerooPaymentId = '';

  if (provider === 'moneroo') {
    const event = String(payload.event || '').toLowerCase();
    const data = payload.data || {};
    reference = String(data.metadata?.reference || '').trim();
    monerooPaymentId = String(data.id || '');
    outcome =
      event === 'payment.success'
        ? 'success'
        : event === 'payment.failed' || event === 'payment.cancelled'
        ? 'failed'
        : 'ignore'; // payment.initiated : informatif, la ligne est déjà « pending »
  } else {
    reference = String(payload.client_reference || payload.reference || '').trim();
    const status = String(payload.payment_status || payload.status || '').toLowerCase();
    outcome = ['succeeded', 'completed', 'paid', 'success'].includes(status) ? 'success' : 'ignore';
  }

  if (outcome === 'ignore') {
    return res.status(200).json({ ignored: true });
  }
  if (!reference) {
    return res.status(400).json({ error: 'Référence de transaction manquante.' });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    return res.status(503).json({ error: 'Supabase non configuré.' });
  }

  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    'Content-Type': 'application/json'
  };

  try {
    const findRes = await fetch(
      `${supabaseUrl}/rest/v1/subscriptions?external_ref=eq.${encodeURIComponent(reference)}&select=id,plan,status,amount_fcfa&limit=1`,
      { headers }
    );
    const rows = findRes.ok ? await findRes.json() : [];
    const sub = rows[0];
    if (!sub) {
      return res.status(404).json({ error: 'Transaction introuvable.' });
    }
    if (sub.status === 'active') {
      return res.status(200).json({ ok: true, alreadyActive: true });
    }

    if (outcome === 'failed') {
      if (sub.status === 'pending') {
        await fetch(`${supabaseUrl}/rest/v1/subscriptions?id=eq.${encodeURIComponent(sub.id)}`, {
          method: 'PATCH',
          headers,
          body: JSON.stringify({ status: 'failed' })
        });
      }
      return res.status(200).json({ ok: true, failed: true });
    }

    // Moneroo : on ne fait jamais confiance au seul webhook. Statut, montant et devise
    // sont revérifiés auprès de l'API avant d'activer le Pass.
    if (provider === 'moneroo') {
      const live = await verifyMonerooPayment(monerooPaymentId);
      if (!live) {
        // 503 : Moneroo réessaiera le webhook plus tard.
        return res.status(503).json({ error: 'Vérification Moneroo indisponible.' });
      }
      if (!['success', 'succeeded'].includes(live.status)) {
        return res.status(200).json({ ignored: true, reason: `Statut Moneroo : ${live.status}` });
      }
      if (live.amount !== Number(sub.amount_fcfa) || (live.currency && live.currency !== 'XOF')) {
        return res.status(422).json({ error: 'Montant ou devise incohérent.' });
      }
    }

    const days = PLAN_DAYS[sub.plan] || 30;
    const startsAt = new Date();
    const expiresAt = new Date(startsAt.getTime() + days * 24 * 60 * 60 * 1000);

    await fetch(`${supabaseUrl}/rest/v1/subscriptions?id=eq.${encodeURIComponent(sub.id)}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({
        status: 'active',
        starts_at: startsAt.toISOString(),
        expires_at: expiresAt.toISOString()
      })
    });

    return res.status(200).json({ ok: true, activated: true });
  } catch {
    return res.status(500).json({ error: 'Erreur lors de l’activation de l’abonnement.' });
  }
}
