/**
 * Client HTTP vers le serveur izikit (frontend/, Next.js).
 * - En production, Daraji et izikit partagent l'origine (réécriture Vercel de /api/*) : API_BASE = ''.
 * - En local, Daraji tourne sur un autre port (8090, 8080, 8765) et appelle http://localhost:3000.
 * Les cookies de session sont envoyés (credentials: 'include'). Les écritures portent l'en-tête
 * x-csrf-token lu dans le cookie app-csrf. Ne lève jamais d'exception : hors ligne, renvoie
 * { ok: false, status: 0, data: null }.
 */

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1']);
const CSRF_COOKIE = 'app-csrf';

function computeApiBase() {
  if (typeof window === 'undefined' || !window.location) return '';
  const { hostname, port } = window.location;
  if (LOCAL_HOSTS.has(hostname) && port !== '3000') return `http://${hostname}:3000`;
  return '';
}

export const API_BASE = computeApiBase();

function readCookie(name) {
  if (typeof document === 'undefined') return '';
  const prefix = `${name}=`;
  const found = document.cookie.split('; ').find((part) => part.startsWith(prefix));
  return found ? decodeURIComponent(found.slice(prefix.length)) : '';
}

async function rawFetch(path, method, body) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (method !== 'GET') {
    const csrf = readCookie(CSRF_COOKIE);
    // Sans cookie CSRF (avant connexion), le serveur accepte n'importe quelle valeur non vide.
    headers['x-csrf-token'] = csrf || 'daraji';
  }
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    credentials: 'include',
    cache: 'no-store',
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  return { ok: res.ok, status: res.status, data };
}

let refreshInFlight = null;

/**
 * Indice de session : le cookie CSRF (lisible en JS) vit aussi longtemps que le refresh
 * et disparaît à la déconnexion. Absent = invité, inutile de tenter un refresh.
 */
export function hasSessionHint() {
  return Boolean(readCookie(CSRF_COOKIE));
}

/** Un seul POST /api/auth/refresh à la fois ; renvoie true si la session est renouvelée. */
export function refreshSession() {
  if (!refreshInFlight) {
    refreshInFlight = rawFetch('/api/auth/refresh', 'POST', {})
      .then((r) => r.ok)
      .catch(() => false)
      .finally(() => {
        refreshInFlight = null;
      });
  }
  return refreshInFlight;
}

const NO_REFRESH_PATHS = new Set(['/api/auth/refresh', '/api/auth/login', '/api/auth/logout']);

/**
 * @param {string} path chemin absolu côté serveur, ex. '/api/daraji/session'
 * @param {{ method?: string, body?: unknown }} [options]
 * @returns {Promise<{ ok: boolean, status: number, data: any }>}
 */
export async function apiFetch(path, { method = 'GET', body } = {}) {
  if (typeof fetch !== 'function') return { ok: false, status: 0, data: null };
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { ok: false, status: 0, data: null };
  }
  try {
    const first = await rawFetch(path, method, body);
    if (first.status !== 401 || NO_REFRESH_PATHS.has(path)) return first;
    const refreshed = await refreshSession();
    if (!refreshed) return first;
    return await rawFetch(path, method, body);
  } catch {
    return { ok: false, status: 0, data: null };
  }
}
