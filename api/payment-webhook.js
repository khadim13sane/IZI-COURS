/**
 * POST /api/payment-webhook
 * Vérifie la signature HMAC-SHA256 des webhooks Wave / Orange Money
 * puis active le Pass Daraji dans Supabase (`subscriptions`) via service_role.
 */

import crypto from 'node:crypto';

const PLAN_DAYS = {
  monthly: 30,
  quarterly: 90,
  annual: 365
};

function verifyHmacSignature(rawPayload, receivedSignature, secret) {
  if (!secret || !receivedSignature) return false;
  const expected = crypto.createHmac('sha256', secret).update(rawPayload).digest('hex');
  const a = Buffer.from(String(receivedSignature).replace(/^sha256=/i, ''), 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  const provider = String(req.headers['x-daraji-provider'] || req.query?.provider || 'wave').toLowerCase();
  const secret =
    provider === 'orange_money'
      ? process.env.ORANGE_MONEY_WEBHOOK_SECRET
      : process.env.WAVE_WEBHOOK_SECRET;

  const signature =
    req.headers['wave-signature'] ||
    req.headers['x-orange-signature'] ||
    req.headers['x-webhook-signature'] ||
    '';

  const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});

  if (!verifyHmacSignature(rawBody, signature, secret)) {
    return res.status(401).json({ error: 'Signature webhook invalide.' });
  }

  const payload = typeof req.body === 'object' ? req.body : JSON.parse(rawBody || '{}');
  const reference = String(payload.client_reference || payload.reference || '').trim();
  const status = String(payload.payment_status || payload.status || '').toLowerCase();

  if (!reference) {
    return res.status(400).json({ error: 'Référence de transaction manquante.' });
  }

  if (!['succeeded', 'completed', 'paid', 'success'].includes(status)) {
    return res.status(200).json({ ignored: true });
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
      `${supabaseUrl}/rest/v1/subscriptions?external_ref=eq.${encodeURIComponent(reference)}&select=id,plan,status&limit=1`,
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
