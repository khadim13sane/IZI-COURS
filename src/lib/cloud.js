/**
 * Compte Daraji via le serveur izikit (remplace progressivement src/lib/supabase.js).
 * Garde les mêmes noms de fonctions que supabase.js pour que les vues changent à peine.
 * Ne lève jamais d'exception : hors ligne ou serveur injoignable, l'app reste en mode invité.
 */

import { API_BASE, apiFetch, hasSessionHint, refreshSession } from './apiClient.js';

let initPromise = null;
let reachable = false;
let currentUser = null;
let cachedActivePass = null;
let cachedFeatures = { aiEnabled: false, paymentsEnabled: false };
const authListeners = new Set();

const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Email ou mot de passe incorrect.',
  EMAIL_NOT_VERIFIED: 'Ton email n’est pas encore vérifié. Saisis le code reçu par email.',
  LOCKED_OUT: 'Trop de tentatives. Réessaie dans quelques minutes.',
  TOO_MANY_LOGIN_ATTEMPTS: 'Trop de tentatives. Réessaie dans quelques minutes.',
  TOO_MANY_SIGNUP_ATTEMPTS: 'Trop de tentatives. Réessaie dans quelques minutes.',
  TOO_MANY_VERIFY_ATTEMPTS: 'Trop de tentatives. Réessaie dans quelques minutes.',
  PASSWORD_TOO_SHORT: 'Le mot de passe doit faire au moins 10 caractères.',
  PASSWORD_BANNED: 'Ce mot de passe est trop courant. Choisis-en un autre.',
  PASSWORD_PWNED: 'Ce mot de passe a fuité sur internet. Choisis-en un autre.',
  VERIFICATION_CODE_INVALID: 'Code invalide ou expiré.',
  VERIFICATION_CODE_EXPIRED: 'Ce code a expiré. Demande-en un nouveau.',
  TOO_MANY_FORGOT_ATTEMPTS: 'Trop de demandes. Réessaie dans quelques minutes.',
  TOO_MANY_RESET_ATTEMPTS: 'Trop de tentatives. Réessaie dans quelques minutes.',
  ACCOUNT_SUSPENDED: 'Ce compte est suspendu. Contacte le support DaradjiSN.',
  VALIDATION_FAILED: 'Vérifie les champs saisis.'
};

const OFFLINE_MESSAGE = 'Serveur DaradjiSN injoignable. Vérifie ta connexion et réessaie.';

function errorCodeOf(res) {
  const data = res?.data;
  if (!data) return '';
  if (typeof data.code === 'string') return data.code;
  if (typeof data.error === 'string') return data.error;
  if (data.error && typeof data.error.code === 'string') return data.error.code;
  return '';
}

function normalizeCode(code) {
  return String(code || '')
    .trim()
    .toUpperCase()
    .replace(/[\s-]/g, '');
}

function failure(res, fallback) {
  if (!res || res.status === 0) return { ok: false, offline: true, error: OFFLINE_MESSAGE };
  const code = errorCodeOf(res);
  return { ok: false, code: code || undefined, error: ERROR_MESSAGES[code] || fallback };
}

function notify(event) {
  authListeners.forEach((cb) => {
    try {
      cb(event, currentUser);
    } catch {
      // ignore listener error
    }
  });
}

function applySession(data) {
  currentUser = data?.user || null;
  cachedActivePass = data?.pass || null;
  if (data?.features) {
    cachedFeatures = {
      aiEnabled: Boolean(data.features.aiEnabled),
      paymentsEnabled: Boolean(data.features.paymentsEnabled)
    };
  }
}

/** Relit la session côté serveur. Renvoie l'utilisateur ou null. */
async function loadSession() {
  let res = await apiFetch('/api/daraji/session');
  // La route de session répond « invité » (200) quand le jeton d'accès a expiré :
  // si un cookie de session existe encore, on tente un refresh puis on relit.
  if (res.ok && !res.data?.user && hasSessionHint() && (await refreshSession())) {
    res = await apiFetch('/api/daraji/session');
  }
  if (!res.ok) {
    if (res.status !== 0) {
      reachable = true;
      applySession(null);
    }
    return currentUser;
  }
  reachable = true;
  applySession(res.data);
  return currentUser;
}

export function onCloudAuthChange(cb) {
  if (typeof cb === 'function') authListeners.add(cb);
  return () => authListeners.delete(cb);
}

export async function initCloud() {
  if (initPromise) return initPromise;
  initPromise = loadSession().catch(() => null);
  return initPromise;
}

export function isCloudConfigured() {
  return reachable;
}

export function getCurrentUser() {
  return currentUser;
}

export function getCloudFeatures() {
  return cachedFeatures;
}

export function getCachedActivePass() {
  return cachedActivePass;
}

export function isCloudPassActive() {
  if (!cachedActivePass) return false;
  if (cachedActivePass.status !== 'ACTIVE') return false;
  if (!cachedActivePass.expiresAt) return false;
  return new Date(cachedActivePass.expiresAt).getTime() > Date.now();
}

/** L'auth passe par cookie httpOnly : aucun jeton n'est exposé au JavaScript. */
export async function getAccessToken() {
  return '';
}

export async function signInWithGoogle() {
  if (typeof window === 'undefined' || !window.location) {
    return { ok: false, error: 'Connexion Google indisponible.' };
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { ok: false, error: 'Connexion Google indisponible hors ligne.' };
  }
  const next = encodeURIComponent(window.location.href);
  const url = `${API_BASE}/api/auth/oauth/google/start?next=${next}`;
  window.location.href = url;
  return { ok: true, url };
}

export async function signUpWithEmail(email, password, firstName = '') {
  const body = { email, password };
  if (firstName) body.firstName = firstName;
  const res = await apiFetch('/api/auth/signup', { method: 'POST', body });
  if (!res.ok) return failure(res, 'Inscription impossible pour le moment.');
  return { ok: true, needsVerification: true };
}

export async function verifyEmail(email, code) {
  const res = await apiFetch('/api/auth/verify-email', {
    method: 'POST',
    body: { email, code: normalizeCode(code) }
  });
  if (!res.ok) return failure(res, 'Vérification impossible pour le moment.');
  await loadSession();
  notify('SIGNED_IN');
  return { ok: true, user: currentUser };
}

export async function resendVerification(email) {
  const res = await apiFetch('/api/auth/resend-verification', { method: 'POST', body: { email } });
  if (!res.ok) return failure(res, 'Renvoi du code impossible pour le moment.');
  return { ok: true };
}

export async function signInWithEmail(email, password) {
  const res = await apiFetch('/api/auth/login', { method: 'POST', body: { email, password } });
  if (!res.ok) return failure(res, 'Échec de connexion. Vérifie tes identifiants.');
  await loadSession();
  notify('SIGNED_IN');
  return { ok: true, user: currentUser };
}

/** Envoie un code de réinitialisation (réponse identique que le compte existe ou non). */
export async function requestPasswordReset(email) {
  const res = await apiFetch('/api/auth/forgot-password', { method: 'POST', body: { email } });
  if (!res.ok) return failure(res, 'Envoi du code impossible pour le moment.');
  return { ok: true };
}

/** Change le mot de passe avec le code reçu, puis connecte l'élève. */
export async function resetPassword(email, code, newPassword) {
  const res = await apiFetch('/api/auth/reset-password', {
    method: 'POST',
    body: { email, code: normalizeCode(code), newPassword }
  });
  if (!res.ok) return failure(res, 'Réinitialisation impossible pour le moment.');
  return signInWithEmail(email, newPassword);
}

export async function signOutCloud() {
  await apiFetch('/api/auth/logout', { method: 'POST', body: {} });
  currentUser = null;
  cachedActivePass = null;
  notify('SIGNED_OUT');
  return { ok: true };
}

/** Relit le Pass actif (après un paiement par exemple). */
export async function refreshActiveSubscription() {
  await loadSession();
  return cachedActivePass;
}

export const fetchActiveSubscription = refreshActiveSubscription;
