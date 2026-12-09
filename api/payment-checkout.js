/**
 * POST /api/payment-checkout
 * Initialise une demande de paiement Wave ou Orange Money (Pass Daraji, sans renouvellement auto).
 */

import crypto from 'node:crypto';

const PLANS = {
  monthly: { amountFcfa: 2000, label: 'Pass Daraji · 1 mois', days: 30 },
  quarterly: { amountFcfa: 5000, label: 'Pass Daraji · 3 mois', days: 90 },
  annual: { amountFcfa: 15000, label: 'Pass Daraji · 1 an', days: 365 }
};

async function verifySupabaseUser(authHeader) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey || !authHeader?.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  if (!token) return null;
  try {
    const resp = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { Authorization: `Bearer ${token}`, apikey: anonKey }
    });
    if (!resp.ok) return null;
    const user = await resp.json();
    return user?.id ? user : null;
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const provider = String(body.provider || '').toLowerCase();
  const planKey = String(body.plan || 'monthly').toLowerCase();

  if (!['wave', 'orange_money'].includes(provider)) {
    return res.status(400).json({ error: 'Moyen de paiement invalide (wave ou orange_money).' });
  }
  const plan = PLANS[planKey];
  if (!plan) {
    return res.status(400).json({ error: 'Formule invalide (monthly, quarterly ou annual).' });
  }

  const user = await verifySupabaseUser(req.headers.authorization);
  const reference = `DRJ-${provider.toUpperCase()}-${Date.now().toString(36)}-${crypto.randomBytes(4).toString('hex')}`;

  // Enregistrement de la transaction "pending" côté Supabase si configuré et utilisateur connecté
  if (user && process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      await fetch(`${process.env.SUPABASE_URL}/rest/v1/subscriptions`, {
        method: 'POST',
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          user_id: user.id,
          provider,
          plan: planKey,
          amount_fcfa: plan.amountFcfa,
          status: 'pending',
          external_ref: reference
        })
      });
    } catch {
      return res.status(502).json({ error: 'Impossible d’enregistrer la demande de paiement.' });
    }
  }

  // Appel marchand Wave si WAVE_API_KEY est configurée
  if (provider === 'wave' && process.env.WAVE_API_KEY) {
    const baseUrl = process.env.APP_BASE_URL || 'https://daraji.sn';
    try {
      const waveRes = await fetch('https://api.wave.com/v1/checkout/sessions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.WAVE_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          amount: String(plan.amountFcfa),
          currency: 'XOF',
          client_reference: reference,
          success_url: `${baseUrl}/#/compte?paiement=ok`,
          error_url: `${baseUrl}/#/?ancre=bloc-tarifs`
        })
      });
      if (waveRes.ok) {
        const session = await waveRes.json();
        return res.status(200).json({
          mode: 'live',
          provider,
          reference,
          amountFcfa: plan.amountFcfa,
          checkoutUrl: session.wave_launch_url || ''
        });
      }
    } catch {
      return res.status(502).json({ error: 'Erreur de connexion à Wave.' });
    }
  }

  return res.status(200).json({
    mode: 'simulation',
    provider,
    reference,
    plan: plan.label,
    amountFcfa: plan.amountFcfa,
    message: `Demande ${provider === 'wave' ? 'Wave' : 'Orange Money'} (${plan.amountFcfa.toLocaleString('fr-FR')} FCFA) préparée (réf. ${reference}). Active les clés marchandes sur Vercel pour déclencher le paiement réel.`
  });
}
