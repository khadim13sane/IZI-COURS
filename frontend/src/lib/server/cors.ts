// CORS pour les clients front servis depuis une autre origine (Daraji en
// local : http://localhost:8090 appelle http://localhost:3000). En production
// Daraji passe par une réécriture Vercel (même origine) et ALLOWED_ORIGINS
// peut rester vide. Le joker `*` n'est jamais accepté : les requêtes portent
// des cookies (credentials), ce qui exige une origine explicite.

const ALLOW_HEADERS = 'Content-Type, Authorization, x-csrf-token';
const ALLOW_METHODS = 'GET, POST, PUT, PATCH, DELETE, OPTIONS';

export function allowedOrigins(): string[] {
  return (process.env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter((o) => o.length > 0 && o !== '*');
}

export function corsHeaders(origin: string | null): Record<string, string> {
  if (!origin || !allowedOrigins().includes(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Headers': ALLOW_HEADERS,
    'Access-Control-Allow-Methods': ALLOW_METHODS,
    Vary: 'Origin',
  };
}
