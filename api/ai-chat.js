/**
 * POST /api/ai-chat
 * Relaie les requêtes de "Assistant Daraji" côté serveur (clés IA en variables d'environnement)
 * avec vérification JWT Supabase et quota journalier dans `ai_usage_daily`.
 */

const FREE_DAILY_QUOTA = 20;
const GUEST_DAILY_QUOTA = 5;
const guestQuotaMap = new Map();

function setStrictCors(req, res) {
  const allowedOrigin = process.env.APP_BASE_URL || '';
  const origin = req.headers.origin || '';
  if (allowedOrigin && origin === allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

async function verifySupabaseUser(authHeader) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey || !authHeader?.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  if (!token) return null;

  try {
    const resp = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        Authorization: `Bearer ${token}`,
        apikey: anonKey
      }
    });
    if (!resp.ok) return null;
    const user = await resp.json();
    return user?.id ? user : null;
  } catch {
    return null;
  }
}

async function checkAndIncrementUserQuota(userId) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    return { allowed: true, remaining: FREE_DAILY_QUOTA, unlimited: false };
  }

  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    'Content-Type': 'application/json'
  };

  // 1. Vérifier si l'élève possède un Pass Daraji actif
  const nowIso = new Date().toISOString();
  const subRes = await fetch(
    `${supabaseUrl}/rest/v1/subscriptions?user_id=eq.${encodeURIComponent(userId)}&status=eq.active&expires_at=gt.${encodeURIComponent(nowIso)}&select=id&limit=1`,
    { headers }
  );
  if (subRes.ok) {
    const subs = await subRes.json();
    if (Array.isArray(subs) && subs.length > 0) {
      return { allowed: true, remaining: null, unlimited: true };
    }
  }

  // 2. Vérifier et incrémenter le compteur journalier
  const today = nowIso.slice(0, 10);
  const usageRes = await fetch(
    `${supabaseUrl}/rest/v1/ai_usage_daily?user_id=eq.${encodeURIComponent(userId)}&usage_date=eq.${today}&select=id,message_count&limit=1`,
    { headers }
  );
  const rows = usageRes.ok ? await usageRes.json() : [];
  const currentCount = rows[0]?.message_count || 0;

  if (currentCount >= FREE_DAILY_QUOTA) {
    return { allowed: false, remaining: 0, unlimited: false };
  }

  const nextCount = currentCount + 1;
  await fetch(`${supabaseUrl}/rest/v1/ai_usage_daily?on_conflict=user_id,usage_date`, {
    method: 'POST',
    headers: { ...headers, Prefer: 'resolution=merge-duplicates' },
    body: JSON.stringify({
      user_id: userId,
      usage_date: today,
      message_count: nextCount
    })
  });

  return { allowed: true, remaining: Math.max(0, FREE_DAILY_QUOTA - nextCount), unlimited: false };
}

function checkGuestQuota(req) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'anon').split(',')[0].trim();
  const today = new Date().toISOString().slice(0, 10);
  const key = `${ip}:${today}`;
  const used = guestQuotaMap.get(key) || 0;
  if (used >= GUEST_DAILY_QUOTA) {
    return { allowed: false, remaining: 0, unlimited: false };
  }
  guestQuotaMap.set(key, used + 1);
  return { allowed: true, remaining: GUEST_DAILY_QUOTA - (used + 1), unlimited: false };
}

async function callUpstreamAI(systemPrompt, message) {
  if (process.env.GEMINI_API_KEY) {
    const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: message }] }]
      })
    });
    if (!resp.ok) throw new Error('upstream_ai_error');
    const data = await resp.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  }

  if (process.env.OPENAI_API_KEY) {
    const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ]
      })
    });
    if (!resp.ok) throw new Error('upstream_ai_error');
    const data = await resp.json();
    return data?.choices?.[0]?.message?.content || '';
  }

  return '';
}

export default async function handler(req, res) {
  setStrictCors(req, res);
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const message = String(body.message || '').trim();
  const coachMode = body.coachMode !== false;
  const contextLabel = String(body.contextLabel || 'Collège & Lycée Sénégal').slice(0, 140);

  if (!message || message.length > 2000) {
    return res.status(400).json({ error: 'Question invalide (1 à 2000 caractères).' });
  }

  if (!process.env.GEMINI_API_KEY && !process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: 'Service IA non configuré sur le serveur.', fallbackLocal: true });
  }

  const user = await verifySupabaseUser(req.headers.authorization);
  const quota = user ? await checkAndIncrementUserQuota(user.id) : checkGuestQuota(req);

  if (!quota.allowed) {
    return res.status(429).json({
      error: user
        ? 'Quota journalier atteint (20 questions gratuites/jour). Active le Pass Daraji pour un accès illimité.'
        : 'Quota invité atteint. Connecte-toi gratuitement dans Mon compte pour obtenir 20 questions/jour.',
      remaining: 0,
      unlimited: false
    });
  }

  const systemPrompt = [
    'Tu es Assistant Daraji, tuteur scolaire bienveillant pour les élèves du Sénégal (6ème à Terminale, BFEM et Baccalauréat).',
    `Contexte actif : ${contextLabel}.`,
    coachMode
      ? 'Mode Coach actif : guide l’élève étape par étape par des questions courtes et des indices, sans donner immédiatement la solution finale.'
      : 'Donne une explication claire, structurée et concise.',
    'Utilise la syntaxe KaTeX entre $...$ pour les formules mathématiques.'
  ].join(' ');

  try {
    const reply = await callUpstreamAI(systemPrompt, message);
    if (!reply) {
      return res.status(502).json({ error: 'Réponse vide du modèle IA.' });
    }
    return res.status(200).json({
      reply,
      remaining: quota.remaining,
      unlimited: quota.unlimited
    });
  } catch {
    return res.status(502).json({ error: 'Erreur temporaire du service IA. Réessaie dans un instant.' });
  }
}
