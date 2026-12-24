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

/** Vrai si le compte connecté est administrateur (rôle vérifié par izikit). */
export function isCloudAdmin() {
  const role = currentUser?.role;
  return role === 'ADMIN' || role === 'SUPERADMIN';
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

// ---------------------------------------------------------------------------
// Progrès de l'élève : synchro localStorage <-> izikit (/api/daraji/sync).
// ---------------------------------------------------------------------------

const TD_PROGRESS_KEY = 'daraji_td_progress_v1';
const DISS_PROGRESS_KEY = 'daraji_annales_diss_v1';
export const MOCK_EXAMS_KEY = 'daraji_mock_exams_v1';
const SYNC_DEBOUNCE_MS = 1200;
let syncDebounceTimer = null;

function isBrowserOnline() {
  return !(typeof navigator !== 'undefined' && navigator.onLine === false);
}

function readJsonLocal(key, fallback) {
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonLocal(key, value) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // stockage plein ou indisponible : on garde l'état en mémoire
  }
}

function toInt(value) {
  const n = Math.round(Number(value));
  return Number.isFinite(n) && n >= 0 ? n : null;
}

/** Le store attend le format snake_case de l'ancienne base Supabase. */
function profileForStore(p) {
  return {
    first_name: p.firstName || '',
    last_name: p.lastName || '',
    school: p.school || '',
    class_id: p.classId || '',
    series_id: p.seriesId || '',
    series_label: p.seriesLabel || '',
    exam_goal: p.examGoal || '',
    xp: Number(p.xp) || 0,
    data_saver: Boolean(p.dataSaver)
  };
}

function lessonForStore(row) {
  return {
    lesson_id: row.lessonId,
    completed: Boolean(row.completed),
    is_favorite: Boolean(row.isFavorite),
    best_quiz_score: row.bestQuizScore,
    best_quiz_total: row.bestQuizTotal
  };
}

function mergeCloudTd(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return;
  const localTd = readJsonLocal(TD_PROGRESS_KEY, {});
  for (const row of rows) {
    const cur = localTd[row.tdId] || { completed: [], drafts: {} };
    const completed = [...new Set([...(cur.completed || []), ...(row.completedExercises || []).map(Number)])];
    const drafts = { ...(row.drafts || {}), ...(cur.drafts || {}) };
    localTd[row.tdId] = { completed, drafts };
  }
  writeJsonLocal(TD_PROGRESS_KEY, localTd);
}

function mergeCloudDissertations(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return;
  const localDiss = readJsonLocal(DISS_PROGRESS_KEY, {});
  for (const row of rows) {
    const cur = localDiss[row.annaleId] || {};
    localDiss[row.annaleId] = {
      unlocked: Boolean(cur.unlocked || row.unlocked),
      draft: cur.draft || row.draft || '',
      onPaper: Boolean(cur.onPaper || row.onPaper)
    };
  }
  writeJsonLocal(DISS_PROGRESS_KEY, localDiss);
}

function buildSyncPayload(state) {
  const profile = state.profile || {};
  const completed = state.completedLessons || [];
  const favorites = state.favorites || [];
  const quizScores = state.quizScores || {};
  const lessonIds = new Set([...completed, ...favorites, ...Object.keys(quizScores)]);

  const lessons = [...lessonIds].map((lessonId) => {
    const q = quizScores[lessonId];
    const total = q ? toInt(q.bestTotal ?? q.total) : null;
    return {
      lessonId,
      completed: completed.includes(lessonId),
      isFavorite: favorites.includes(lessonId),
      bestQuizScore: q ? toInt(q.bestScore ?? q.score ?? 0) : null,
      bestQuizTotal: total && total > 0 ? total : null
    };
  });

  const td = Object.entries(readJsonLocal(TD_PROGRESS_KEY, {})).map(([tdId, data]) => ({
    tdId,
    completedExercises: Array.isArray(data?.completed)
      ? data.completed.map(Number).filter(Number.isInteger)
      : [],
    drafts: data?.drafts && typeof data.drafts === 'object' ? data.drafts : {}
  }));

  const dissertations = Object.entries(readJsonLocal(DISS_PROGRESS_KEY, {})).map(([annaleId, data]) => ({
    annaleId,
    unlocked: Boolean(data?.unlocked),
    draft: String(data?.draft || '').slice(0, 4000),
    onPaper: Boolean(data?.onPaper)
  }));

  return {
    profile: {
      firstName: profile.firstName && profile.firstName !== 'Awa' ? profile.firstName : '',
      lastName: profile.lastName || '',
      school: profile.school || '',
      classId: profile.classId || '3eme',
      seriesId: profile.seriesId || '',
      seriesLabel: profile.seriesLabel || '3ème',
      examGoal: profile.examGoal || '',
      xp: toInt(state.xp) || 0,
      dataSaver: Boolean(state.dataSaver)
    },
    lessons,
    td,
    dissertations
  };
}

/**
 * Synchro complète : récupère les progrès du cloud, les fusionne en local sans
 * rien perdre, puis renvoie l'état fusionné au serveur.
 */
export async function syncLocalToCloud(store) {
  if (!currentUser) return { synced: false, reason: 'guest' };
  try {
    const pull = await apiFetch('/api/daraji/sync');
    if (!pull.ok) return { synced: false, reason: 'network_error' };
    const cloud = pull.data || {};

    if (cloud.profile && typeof store.hydrateFromCloud === 'function') {
      store.hydrateFromCloud({
        profile: profileForStore(cloud.profile),
        lessonRows: (cloud.lessons || []).map(lessonForStore)
      });
    }
    mergeCloudTd(cloud.td);
    mergeCloudDissertations(cloud.dissertations);

    const push = await apiFetch('/api/daraji/sync', {
      method: 'PUT',
      body: buildSyncPayload(store.getState())
    });
    if (!push.ok) return { synced: false, reason: 'network_error' };
    return { synced: true, pulledProfile: Boolean(cloud.profile) };
  } catch {
    return { synced: false, reason: 'network_error' };
  }
}

export function scheduleCloudSync(store) {
  if (!currentUser || !isBrowserOnline()) return;
  if (syncDebounceTimer) clearTimeout(syncDebounceTimer);
  syncDebounceTimer = setTimeout(() => {
    syncLocalToCloud(store).catch(() => null);
  }, SYNC_DEBOUNCE_MS);
}

/** Enregistre un examen blanc sur le serveur (il reste aussi en local). */
export async function saveMockExamResultCloud(entry) {
  if (!currentUser) return false;
  const res = await apiFetch('/api/daraji/mock-exams', {
    method: 'POST',
    body: {
      examLevel: String(entry?.examLevel || 'BFEM'),
      subject: String(entry?.subject || 'Général'),
      format: String(entry?.format || 'express'),
      scoreOn20: Math.max(0, Math.min(20, Number(entry?.scoreOn20) || 0)),
      mention: String(entry?.mention || ''),
      durationSeconds: Math.min(toInt(entry?.durationSeconds) || 0, 24 * 3600),
      details: entry?.details && typeof entry.details === 'object' && !Array.isArray(entry.details) ? entry.details : {}
    }
  });
  return res.ok;
}
