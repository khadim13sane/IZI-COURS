/**
 * POST /api/payment-checkout
 * Initialise une demande de paiement (Pass Daraji, sans renouvellement auto).
 * Moyens : Moneroo (page hébergée : Wave, Orange Money, MTN, Moov, carte…), Wave direct, Orange Money.
 */

import crypto from 'node:crypto';

const PLANS = {
  monthly: { amountFcfa: 2000, label: 'Pass Daraji · 1 mois', days: 30 },
  quarterly: { amountFcfa: 5000, label: 'Pass Daraji · 3 mois', days: 90 },
  annual: { amountFcfa: 15000, label: 'Pass Daraji · 1 an', days: 365 }
};

const MONEROO_API = 'https://api.moneroo.io';

/** Moneroo : first_name / last_name obligatoires (400 silencieux sinon), last_name = "-" si mot unique. */
function splitCustomerName(user) {
  const meta = user?.user_metadata || {};
  const full = String(meta.full_name || meta.name || meta.first_name || '').trim();
  const parts = full.split(/\s+/).filter(Boolean);
  const emailLocal = String(user?.email || 'eleve').split('@')[0];
  return {
    first_name: parts[0] || emailLocal,
    last_name: parts.length > 1 ? parts.slice(1).join(' ') : '-'
  };
}

async function initMonerooPayment({ user, plan, planKey, reference, baseUrl }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const resp = await fetch(`${MONEROO_API}/v1/payments/initialize`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.MONEROO_SECRET_KEY}`,
        Accept: 'application/json',
        'Content-Type': 'application/json'
      },
      signal: controller.signal,
      body: JSON.stringify({
        amount: plan.amountFcfa, // entier, francs entiers pour XOF
        currency: 'XOF',
        description: plan.label.slice(0, 200),
        // Pas de fragment (#) : Moneroo ajoute ?paymentId=...&paymentStatus=... à cette URL.
        return_url: `${baseUrl}/?paiement=moneroo&ref=${encodeURIComponent(reference)}`,
        customer: { email: user.email, ...splitCustomerName(user) },
        // Les valeurs de metadata DOIVENT être des chaînes (sinon 422).
        metadata: { reference, plan: planKey, user_id: String(user.id) }
      })
    });
    const json = await resp.json().catch(() => ({}));
    const data = json?.data;
    // Succès uniquement si id ET checkout_url sont présents, même en 200.
    if (!resp.ok || !data?.id || !data?.checkout_url) {
      return { ok: false, status: resp.status, message: json?.message || 'Réponse Moneroo invalide.' };
    }
    return { ok: true, checkoutUrl: data.checkout_url, providerTransactionId: data.id };
  } finally {
    clearTimeout(timer);
  }
}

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

  if (!['moneroo', 'wave', 'orange_money'].includes(provider)) {
    return res.status(400).json({ error: 'Moyen de paiement invalide (moneroo, wave ou orange_money).' });
  }
  const plan = PLANS[planKey];
  if (!plan) {
    return res.status(400).json({ error: 'Formule invalide (monthly, quarterly ou annual).' });
  }

  const user = await verifySupabaseUser(req.headers.authorization);
  const baseUrl = (process.env.APP_BASE_URL || 'https://daraji.sn').replace(/\/$/, '');
  const monerooLive = provider === 'moneroo' && Boolean(process.env.MONEROO_SECRET_KEY);

  // Le Pass est rattaché à un compte : Moneroo exige une session valide et un e-mail.
  if (monerooLive && !user?.email) {
    return res.status(401).json({ error: 'Connecte-toi pour activer ton Pass Daraji.' });
  }
  const reference = `DRJ-${provider.toUpperCase()}-${Date.now().toString(36)}-${crypto.randomBytes(4).toString('hex')}`;

  // Enregistrement de la transaction "pending" côté Supabase si configuré et utilisateur connecté
  if (user && process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const insertRes = await fetch(`${process.env.SUPABASE_URL}/rest/v1/subscriptions`, {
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
      // Avec Moneroo le webhook retrouve l'abonnement par sa référence : la ligne doit exister.
      if (!insertRes.ok && provider === 'moneroo') {
        return res.status(502).json({ error: 'Impossible d’enregistrer la demande de paiement.' });
      }
    } catch {
      return res.status(502).json({ error: 'Impossible d’enregistrer la demande de paiement.' });
    }
  }

  // Moneroo : page de paiement hébergée (Wave, Orange Money, MTN, Moov, carte…)
  if (monerooLive) {
    try {
      const init = await initMonerooPayment({ user, plan, planKey, reference, baseUrl });
      if (!init.ok) {
        return res.status(502).json({ error: `Moneroo : ${init.message}` });
      }
      return res.status(200).json({
        mode: 'live',
        provider,
        reference,
        amountFcfa: plan.amountFcfa,
        checkoutUrl: init.checkoutUrl
      });
    } catch {
      return res.status(502).json({ error: 'Erreur de connexion à Moneroo.' });
    }
  }

  // Appel marchand Wave si WAVE_API_KEY est configurée
  if (provider === 'wave' && process.env.WAVE_API_KEY) {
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
    message: `Demande ${provider === 'moneroo' ? 'Moneroo' : provider === 'wave' ? 'Wave' : 'Orange Money'} (${plan.amountFcfa.toLocaleString('fr-FR')} FCFA) préparée (réf. ${reference}). Active les clés marchandes sur Vercel pour déclencher le paiement réel.`
  });
}
