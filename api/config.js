/**
 * GET /api/config
 * Retourne UNIQUEMENT la configuration publique client (jamais de clé secrète).
 */
export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Méthode non autorisée.' });
  }

  const supabaseUrl = process.env.SUPABASE_URL || '';
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';
  const aiEnabled = Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY);
  const paymentsEnabled = Boolean(
    process.env.MONEROO_SECRET_KEY || process.env.WAVE_API_KEY || process.env.ORANGE_MONEY_CLIENT_ID
  );

  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({
    supabaseUrl,
    supabaseAnonKey,
    aiEnabled,
    paymentsEnabled
  });
}
