/**
 * Compte Daraji via le serveur izikit (a remplacé l'ancien client Supabase,
 * dont il garde les noms de fonctions).
 * Ne lève jamais d'exception : hors ligne ou serveur injoignable, l'app reste en mode invité.
 */

import { API_BASE, apiFetch, hasSessionHint, onSessionExpired, refreshSession } from './apiClient.js';
import { clearCorrectionsCache } from './corriges.js';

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

/**
 * Session terminée côté serveur (refresh refusé) : l'élève repasse invité et
 * l'interface se redessine. Ses progrès locaux restent sur l'appareil.
 */
function expireSession() {
  if (!currentUser) return;
  currentUser = null;
  cachedActivePass = null;
  clearCorrectionsCache();
  notify('SIGNED_OUT');
}

onSessionExpired(expireSession);

/** Relit la session côté serveur. Renvoie l'utilisateur ou null. */
async function loadSession() {
  const wasSignedIn = Boolean(currentUser);
  let res = await apiFetch('/api/daraji/session');
  // La route de session répond « invité » (200) quand le jeton d'accès a expiré :
  // si un cookie de session existe encore, on tente un refresh puis on relit.
  if (res.ok && !res.data?.user && hasSessionHint() && (await refreshSession())) {
    res = await apiFetch('/api/daraji/session');
  }
  if (!res.ok) {
    // Hors ligne (0) ou panne passagère du serveur (5xx) : on garde l'état connu.
    if (res.status !== 0 && res.status < 500) {
      reachable = true;
      applySession(null);
    }
  } else {
    reachable = true;
    applySession(res.data);
  }
  if (wasSignedIn && !currentUser) notify('SIGNED_OUT');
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

/** Le Pass se renouvelle pendant ses 7 derniers jours (même règle que le serveur). */
const RENEW_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Où en est le Pass de l'élève : date de fin, date à partir de laquelle il peut
 * le renouveler, et si c'est déjà possible. Un renouvellement commence à la fin
 * du Pass en cours : aucun jour n'est perdu.
 */
export function getPassRenewalInfo() {
  if (!isCloudPassActive()) return { active: false, canRenew: false, expiresAt: null, renewableFrom: null };
  const expiresAt = new Date(cachedActivePass.expiresAt);
  const renewableFrom = new Date(expiresAt.getTime() - RENEW_WINDOW_MS);
  return { active: true, canRenew: Date.now() >= renewableFrom.getTime(), expiresAt, renewableFrom };
}

/** Date courte en français, ex. « 26 janvier ». */
export function formatPassDate(date) {
  try {
    return new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'Africa/Dakar' });
  } catch {
    return '';
  }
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

export async function signUpWithEmail(email, password, firstName = '', lastName = '', classId = '', seriesId = '') {
  const body = { email, password };
  // Classe obligatoire côté serveur : elle fixe ensuite l'accès de l'élève à ses ressources.
  if (classId) body.classId = classId;
  if (seriesId) body.seriesId = seriesId;
  if (firstName) body.firstName = firstName;
  if (lastName) body.lastName = lastName;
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
  clearCorrectionsCache();
  notify('SIGNED_OUT');
  return { ok: true };
}

/** Relit le Pass actif (après un paiement par exemple). */
export async function refreshActiveSubscription() {
  const wasActive = isCloudPassActive();
  await loadSession();
  // Pass activé ou expiré entre-temps : l'interface se redessine (onCloudAuthChange).
  if (isCloudPassActive() !== wasActive) notify('PASS_CHANGED');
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

const DRAFT_MAX_CHARS = 4000;

/** Brouillons d'un TD coupés à 4000 caractères, comme sur le serveur (qui refuserait sinon de les garder entiers). */
function trimTdDrafts(drafts) {
  if (!drafts || typeof drafts !== 'object') return {};
  const out = {};
  Object.entries(drafts).forEach(([num, draft]) => {
    if (typeof draft === 'string') out[num] = draft.slice(0, DRAFT_MAX_CHARS);
    else if (draft && typeof draft === 'object') {
      out[num] = typeof draft.text === 'string' ? { ...draft, text: draft.text.slice(0, DRAFT_MAX_CHARS) } : { ...draft };
    }
  });
  return out;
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
    drafts: trimTdDrafts(data?.drafts)
  }));

  const dissertations = Object.entries(readJsonLocal(DISS_PROGRESS_KEY, {})).map(([annaleId, data]) => ({
    annaleId,
    unlocked: Boolean(data?.unlocked),
    draft: String(data?.draft || '').slice(0, DRAFT_MAX_CHARS),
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

/* -------------------------------------------------------------------------- */
/* Administration (routes /api/admin/* d'izikit, réservées ADMIN / SUPERADMIN) */
/* -------------------------------------------------------------------------- */

const ADMIN_ERROR_MESSAGES = {
  OFFLINE: 'Serveur injoignable. Réessaie dans un instant.',
  ADMIN_REQUIRED: 'Réservé aux administrateurs.',
  SUPERADMIN_REQUIRED: 'Réservé aux super-administrateurs.',
  RESTORE_REQUIRES_SUPERADMIN: 'Seul un super-administrateur peut réactiver un compte suspendu.',
  SUSPEND_REQUIRES_SUPERADMIN: 'Seul un super-administrateur peut suspendre un super-administrateur.',
  LAST_SUPERADMIN: 'Impossible de retirer le dernier super-administrateur.',
  USER_NOT_FOUND: 'Compte introuvable.',
  SUBSCRIPTION_NOT_FOUND: 'Pass introuvable.',
  REASON_REQUIRED: 'Un motif d’au moins 10 caractères est obligatoire.',
  NOT_MONERIZ: 'Ce Pass n’a pas été payé par Moneriz.',
  NOT_RECONCILABLE: 'Ce Pass est annulé ou expiré : il ne peut pas être rouvert.',
  NO_SESSION: 'Aucune session Moneriz n’existe pour cette tentative.',
  PAYMENTS_DISABLED: 'Moneriz n’est pas configuré.',
  PLAN_CHANGED: 'Un autre administrateur a modifié ce tarif. Recharge l’onglet puis recommence.',
  VALIDATION_FAILED: 'Valeur refusée : prix de 100 à 1 000 000 F, durée de 1 à 730 jours.',
  NOT_FOUND: 'Introuvable.',
  EMAIL_NOT_CONFIGURED: 'L’envoi d’emails n’est pas configuré sur le serveur.',
  NOT_RETRYABLE: 'Seuls les emails abandonnés peuvent être relancés.',
  AUDIT_FAILED: 'L’export n’a pas pu être enregistré dans le journal : rien n’a été exporté.',
  CODE_EXISTS: 'Ce code existe déjà.',
  RATE_LIMITED: 'Trop de requêtes. Patiente quelques secondes.'
};

function adminResult(res) {
  if (res?.ok) return { ok: true, data: res.data };
  if (!res || res.status === 0) return { ok: false, status: 0, error: 'OFFLINE' };
  let error = typeof res.data?.error === 'string' ? res.data.error : 'REQUEST_FAILED';
  if (res.status === 403 && !ADMIN_ERROR_MESSAGES[error]) error = 'ADMIN_REQUIRED';
  if (res.status === 429) error = 'RATE_LIMITED';
  const message = typeof res.data?.message === 'string' ? res.data.message : '';
  return { ok: false, status: res.status, error, message };
}

/** Message en français pour un résultat d'administration en échec. */
export function adminErrorMessage(result) {
  if (result?.error === 'VALIDATION_FAILED' && result.message) return result.message;
  return ADMIN_ERROR_MESSAGES[result?.error] || 'L’action a échoué. Réessaie.';
}

function adminQuery(params) {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') sp.set(key, String(value));
  }
  const s = sp.toString();
  return s ? `?${s}` : '';
}

/** Comptes, du plus récent au plus ancien. `cursor` vient du `nextCursor` précédent. */
export async function fetchAdminUsers({ cursor, q, classId, series, pass, since, status } = {}) {
  const query = adminQuery({ cursor, q: String(q || '').trim().slice(0, 100), classId, series: String(series || '').trim().slice(0, 100), pass, since, status });
  return adminResult(await apiFetch(`/api/admin/users${query}`));
}

/** Fiche d'un élève : profil, activité et paiements. */
export async function fetchAdminUser(id) {
  return adminResult(await apiFetch(`/api/admin/users/${encodeURIComponent(id)}`));
}

/** status : 'ACTIVE' | 'SUSPENDED'. */
export async function setAdminUserStatus(id, status) {
  if (!id || (status !== 'ACTIVE' && status !== 'SUSPENDED')) return { ok: false, error: 'REQUEST_FAILED' };
  return adminResult(
    await apiFetch(`/api/admin/users/${encodeURIComponent(id)}/status`, { method: 'PATCH', body: { status } })
  );
}

/** role : 'USER' | 'ADMIN' | 'SUPERADMIN' (réservé SUPERADMIN côté serveur). */
export async function setAdminUserRole(id, role) {
  if (!id || !['USER', 'ADMIN', 'SUPERADMIN'].includes(role)) return { ok: false, error: 'REQUEST_FAILED' };
  return adminResult(
    await apiFetch(`/api/admin/users/${encodeURIComponent(id)}/role`, { method: 'PATCH', body: { role } })
  );
}

/** Un élève signale une erreur de contenu. kind : lesson | td | annale | quiz | other. */
export async function sendContentReport({ kind, targetId, targetLabel, message }) {
  const res = await apiFetch('/api/daraji/reports', {
    method: 'POST',
    body: { kind, targetId, targetLabel: String(targetLabel || '').slice(0, 200), message }
  });
  if (res?.ok) return { ok: true };
  if (res?.status === 429) return { ok: false, message: 'Tu as déjà envoyé beaucoup de signalements aujourd’hui. Réessaie demain.' };
  if (res?.status === 401) return { ok: false, message: 'Connecte-toi pour signaler une erreur.' };
  return { ok: false };
}

/** Signalements à traiter. status : NEW | IN_PROGRESS | FIXED (vide = tous). */
export async function fetchAdminReports({ cursor, status } = {}) {
  return adminResult(await apiFetch(`/api/admin/reports${adminQuery({ cursor, status })}`));
}

/** Annonces en cours pour le visiteur (bandeau de l'accueil). Jamais d'erreur visible : liste vide. */
export async function fetchAnnouncements() {
  const res = await apiFetch('/api/daraji/announcements');
  return res.ok && Array.isArray(res.data?.items) ? res.data.items : [];
}

export async function fetchAdminAnnouncements() {
  return adminResult(await apiFetch('/api/admin/announcements'));
}

/** Crée (id vide) ou modifie une annonce. */
export async function saveAdminAnnouncement(id, payload) {
  return adminResult(
    await apiFetch(id ? `/api/admin/announcements/${encodeURIComponent(id)}` : '/api/admin/announcements', {
      method: id ? 'PATCH' : 'POST',
      body: payload
    })
  );
}

/** Relance un email abandonné (DEAD). */
export async function retryAdminEmail(id) {
  if (!id) return { ok: false, error: 'REQUEST_FAILED' };
  return adminResult(await apiFetch(`/api/admin/email-queue/${encodeURIComponent(id)}/retry`, { method: 'POST', body: {} }));
}

/** Usage de l'Assistant (compteurs seulement), fournisseur configuré et interrupteur. */
export async function fetchAdminAssistant() {
  return adminResult(await apiFetch('/api/admin/assistant'));
}

/** Coupe ou rétablit l'Assistant pour tous les élèves (SUPERADMIN, journalisé). */
export async function setAdminAssistantEnabled(enabled) {
  return adminResult(await apiFetch('/api/admin/assistant', { method: 'PATCH', body: { enabled: Boolean(enabled) } }));
}

export async function fetchAdminPromoCodes() {
  return adminResult(await apiFetch('/api/admin/promo-codes'));
}

/** payload : { code, kind: 'PERCENT'|'FIXED', value, maxUses?, endsAt? } (SUPERADMIN, journalisé). */
export async function createAdminPromoCode(payload) {
  return adminResult(await apiFetch('/api/admin/promo-codes', { method: 'POST', body: payload }));
}

/** changes : { isActive?, maxUses?, endsAt? } (SUPERADMIN, journalisé). */
export async function updateAdminPromoCode(id, changes) {
  if (!id) return { ok: false, error: 'REQUEST_FAILED' };
  return adminResult(await apiFetch(`/api/admin/promo-codes/${encodeURIComponent(id)}`, { method: 'PATCH', body: changes }));
}

/** Journal des actions d'administration (lecture seule). days : 1 | 7 | 30. */
export async function fetchAdminAudit({ cursor, action, targetType, days } = {}) {
  const since = days ? new Date(Date.now() - Number(days) * 86400000).toISOString() : '';
  return adminResult(await apiFetch(`/api/admin/audit-log${adminQuery({ cursor, action, targetType, since, limit: 30 })}`));
}

/** Réglages publics du site (maintenance, support, liens légaux). Null si le serveur ne répond pas. */
export async function fetchSiteSettings() {
  const res = await apiFetch('/api/daraji/settings');
  return res.ok && res.data && typeof res.data === 'object' ? res.data : null;
}

export async function fetchAdminSettings() {
  return adminResult(await apiFetch('/api/admin/settings'));
}

/** changes : { maintenance?, supportEmail?, cguUrl?, privacyUrl? } (SUPERADMIN, journalisé). */
export async function saveAdminSettings(changes) {
  return adminResult(await apiFetch('/api/admin/settings', { method: 'PATCH', body: changes }));
}

/** changes : { status?, priority? }. */
export async function updateAdminReport(id, changes) {
  if (!id) return { ok: false, error: 'REQUEST_FAILED' };
  return adminResult(await apiFetch(`/api/admin/reports/${encodeURIComponent(id)}`, { method: 'PATCH', body: changes }));
}

/** Vue d'ensemble de l'administration. period : 7d | 30d | 90d | 12m. */
export async function fetchAdminOverview(period = '30d') {
  return adminResult(await apiFetch(`/api/admin/overview${adminQuery({ period })}`));
}

/** Paiements et revenus. status : PAID | PENDING | FAILED | CANCELED | ACTIVE | EXPIRED ; days : 7 | 30 | 90. */
export async function fetchAdminPayments({ cursor, status, plan, days } = {}) {
  return adminResult(await apiFetch(`/api/admin/payments${adminQuery({ cursor, status, plan, days })}`));
}

/** Export CSV (SUPERADMIN, journalisé côté serveur). Renvoie { ok, blob, filename } ou { ok: false, error }. */
export async function downloadAdminPaymentsCsv({ status, plan, days } = {}) {
  try {
    const res = await fetch(`${API_BASE}/api/admin/payments/export${adminQuery({ status, plan, days })}`, { credentials: 'include' });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      if (res.status === 403) return { ok: false, error: 'SUPERADMIN_REQUIRED' };
      if (res.status === 429) return { ok: false, error: 'RATE_LIMITED' };
      return { ok: false, error: body?.error || 'REQUEST_FAILED' };
    }
    const match = /filename="([^"]+)"/.exec(res.headers.get('content-disposition') || '');
    return { ok: true, blob: await res.blob(), filename: match?.[1] || 'paiements.csv' };
  } catch {
    return { ok: false, error: 'REQUEST_FAILED' };
  }
}

/** status : 'PENDING' | 'ACTIVE' | 'CANCELED' | 'EXPIRED' (vide = tous). */
export async function fetchAdminSubscriptions({ cursor, status } = {}) {
  return adminResult(await apiFetch(`/api/admin/subscriptions${adminQuery({ cursor, status })}`));
}

/** Tarifs du Pass (toutes les formules, actives ou non) et derniers changements de prix. */
export async function fetchAdminPricing() {
  return adminResult(await apiFetch('/api/admin/pricing'));
}

/**
 * Modifie une formule (réservé super-administrateur). `version` est celle qu'on a lue :
 * le serveur refuse si un autre admin a modifié la formule entre-temps.
 */
export async function updateAdminPricing(id, version, changes) {
  if (!id || !Number.isInteger(version) || !changes || typeof changes !== 'object') {
    return { ok: false, error: 'REQUEST_FAILED' };
  }
  return adminResult(
    await apiFetch(`/api/admin/pricing/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: { version, ...changes }
    })
  );
}

/**
 * Dates de l'offre « Année scolaire » (réservé super-administrateur) : rentrée et fin d'accès,
 * au format AAAA-MM-JJ. Le serveur les valide et les fige sur chaque paiement créé ensuite.
 */
export async function updateAdminSeason(seasonStart, accessEnd) {
  if (!seasonStart || !accessEnd) return { ok: false, error: 'REQUEST_FAILED' };
  return adminResult(
    await apiFetch('/api/admin/pricing/season', { method: 'PUT', body: { seasonStart, accessEnd } })
  );
}

/**
 * Formules du Pass affichées à l'élève (prix lus en base). Renvoie null si le serveur ne
 * répond pas : la page garde alors ses prix par défaut.
 * @returns {Promise<Array<{id:string,label:string,priceFcfa:number,days:number,badge:string|null}>|null>}
 */
export async function fetchPassPlans() {
  const res = await apiFetch('/api/daraji/pricing');
  if (!res.ok || !Array.isArray(res.data?.plans)) return null;
  return res.data.plans;
}

/**
 * État d'UNE commande de Pass pour la page de retour de paiement. Le serveur ne répond
 * « active » que pour un Pass actif de cet élève et de cette commande.
 * @returns {Promise<{ok:boolean,status:number,data:any}>}
 */
export async function fetchPaymentReturn(commande) {
  const query = commande ? `?commande=${encodeURIComponent(commande)}` : '';
  return apiFetch(`/api/daraji/payments/return${query}`);
}

/**
 * action : 'activate' | 'cancel'. L'activation manuelle (sans paiement confirmé) est
 * réservée au super-administrateur et exige un motif ; le serveur le revérifie.
 */
export async function updateAdminSubscription(id, action, reason = '') {
  const status = action === 'activate' ? 'ACTIVE' : action === 'cancel' ? 'CANCELED' : null;
  if (!id || !status) return { ok: false, error: 'REQUEST_FAILED' };
  const body = status === 'ACTIVE' ? { status, reason: String(reason || '').trim() } : { status };
  return adminResult(
    await apiFetch(`/api/admin/subscriptions/${encodeURIComponent(id)}`, { method: 'PATCH', body })
  );
}

/**
 * « Rapprocher avec Moneriz » : izikit lit la session de paiement chez Moneriz et active
 * le Pass seulement si elle est payée. Résultat : data.outcome (activated, open, processing,
 * closed, invalid, unknown).
 */
export async function reconcileAdminSubscription(id) {
  if (!id) return { ok: false, error: 'REQUEST_FAILED' };
  return adminResult(
    await apiFetch(`/api/admin/subscriptions/${encodeURIComponent(id)}/reconcile`, { method: 'POST', body: {} })
  );
}

/** File d'envoi des emails (aperçu de 200 caractères, jamais le corps complet). */
export async function fetchAdminEmailQueue({ cursor, status } = {}) {
  return adminResult(await apiFetch(`/api/admin/email-queue${adminQuery({ cursor, status })}`));
}

/* -------------------------------------------------------------------------- */
/* « À la une », espace prof et statistiques admin (routes /api/daraji/*)      */
/* -------------------------------------------------------------------------- */

let cachedCloudFeatured = null;

export function getCachedCloudFeatured() {
  return cachedCloudFeatured;
}

/** Éléments « À la une » actifs ; null si izikit est injoignable. */
export async function fetchCloudFeaturedItems() {
  const res = await apiFetch('/api/daraji/featured');
  if (!res.ok || !Array.isArray(res.data?.items)) return null;
  cachedCloudFeatured = res.data.items.map((row) => ({
    id: row.id,
    classId: row.classId,
    lessonId: row.lessonId,
    tag: row.tag,
    title: row.title,
    description: row.description,
    image: row.imageUrl,
    href: `#/lecon/${encodeURIComponent(row.lessonId)}`
  }));
  return cachedCloudFeatured;
}

/** Ajoute un élément « À la une » (compte admin requis). */
export async function saveCloudFeaturedItem(item = {}) {
  if (!isCloudAdmin()) return { ok: false, error: 'Connexion administrateur requise.' };
  const res = await apiFetch('/api/daraji/featured', {
    method: 'POST',
    body: {
      classId: String(item.classId || '3eme'),
      lessonId: String(item.lessonId || '3eme-maths-01-racine-carree'),
      tag: String(item.tag || 'À la une').slice(0, 40),
      title: String(item.title || 'Ressource').slice(0, 140),
      description: String(item.description || '').slice(0, 500),
      imageUrl: item.image || './assets/images/exam-prep.jpg',
      displayOrder: Math.max(0, Math.min(1000, Math.round(Number(item.displayOrder || 1)) || 1))
    }
  });
  if (!res.ok) return { ok: false, error: adminErrorMessage(adminResult(res)) };
  await fetchCloudFeaturedItems();
  return { ok: true, item: res.data?.item };
}

const TEACHER_CODE_RE = /^[A-Za-z0-9_-]{4,64}$/;

/** Crée un devoir partagé par code (prof connecté ou invité). */
export async function createCloudAssignment(assignment = {}) {
  const res = await apiFetch('/api/daraji/assignments', {
    method: 'POST',
    body: {
      code: String(assignment.code || ''),
      teacherName: String(assignment.teacherName || '').trim(),
      className: String(assignment.className || '').trim(),
      classId: String(assignment.classId || ''),
      subjectId: String(assignment.subjectId || ''),
      lessonIds: Array.isArray(assignment.lessonIds) ? assignment.lessonIds : [],
      questionCount: Number(assignment.questionCount || 5),
      dueDate: String(assignment.dueDate || '')
    }
  });
  if (res.status === 0) return { ok: false, offline: true };
  if (!res.ok) return { ok: false, error: res.data?.error || 'REQUEST_FAILED' };
  const a = res.data?.assignment || {};
  // teacherKey : clé secrète du prof, remise une seule fois ; elle seule ouvre les copies.
  return { ok: true, assignment: { id: a.id, code: a.code, created_at: a.createdAt, teacherKey: a.teacherKey || '' } };
}

/** Devoir par code, au format snake_case de l'ancienne table ; null s'il n'existe pas. */
export async function fetchCloudAssignmentByCode(code) {
  if (!code || !TEACHER_CODE_RE.test(String(code))) return null;
  const res = await apiFetch(`/api/daraji/assignments/${encodeURIComponent(code)}`);
  const a = res.ok ? res.data?.assignment : null;
  if (!a) return null;
  return {
    code: a.code,
    teacher_name: a.teacherName,
    class_name: a.className,
    class_id: a.classId,
    subject_id: a.subjectId,
    lesson_ids: a.lessonIds || [],
    question_count: a.questionCount,
    due_date: a.dueDate,
    created_at: a.createdAt
  };
}

/** Rend la copie d'un élève (connecté ou invité) pour le devoir `payload.code`. */
export async function submitCloudAssignment(payload = {}) {
  const code = String(payload.code || '');
  if (!TEACHER_CODE_RE.test(code)) return { ok: false, reason: 'assignment_not_found' };
  const res = await apiFetch(`/api/daraji/assignments/${encodeURIComponent(code)}/submissions`, {
    method: 'POST',
    body: {
      studentName: String(payload.studentName || '').trim(),
      score: Math.max(0, Math.round(Number(payload.score || 0))),
      total: Math.max(1, Math.round(Number(payload.total || 5))),
      missedQuestions: Array.isArray(payload.missedQuestions) ? payload.missedQuestions.map(String) : []
    }
  });
  if (res.status === 0) return { ok: false, offline: true };
  if (res.status === 404) return { ok: false, reason: 'assignment_not_found' };
  return res.ok ? { ok: true } : { ok: false, error: res.data?.error || 'REQUEST_FAILED' };
}

/**
 * Copies reçues, groupées par code de devoir ({} si injoignable). Réservé au prof :
 * chaque devoir est présenté avec sa clé secrète (`key`) ; un compte connecté voit
 * aussi les devoirs qu'il a créés. Un devoir sans droit d'accès est absent.
 * @param {Array<{ code: string, key?: string }>} assignments
 */
export async function fetchCloudSubmissionsByCodes(assignments = []) {
  const seen = new Set();
  const valid = [];
  for (const a of assignments || []) {
    const code = String(a?.code || '');
    if (!TEACHER_CODE_RE.test(code) || seen.has(code)) continue;
    seen.add(code);
    const key = typeof a?.key === 'string' && a.key ? a.key : undefined;
    valid.push(key ? { code, key } : { code });
  }
  const byCode = {};
  for (let i = 0; i < valid.length; i += 50) {
    const res = await apiFetch('/api/daraji/submissions', {
      method: 'POST',
      body: { assignments: valid.slice(i, i + 50) }
    });
    if (!res.ok || !res.data || typeof res.data !== 'object') continue;
    for (const [code, subs] of Object.entries(res.data)) {
      byCode[code] = (Array.isArray(subs) ? subs : []).map((s) => ({
        studentName: s.studentName,
        score: s.score,
        total: s.total,
        missedQuestions: s.missedQuestions || [],
        submittedAt: s.submittedAt
      }));
    }
  }
  return byCode;
}

/** Compteurs du tableau de bord admin ; null si non admin ou injoignable. */
export async function fetchCloudAdminStats() {
  if (!isCloudAdmin()) return null;
  const res = await apiFetch('/api/daraji/admin/stats');
  if (!res.ok || !res.data) return null;
  return {
    connected: true,
    userEmail: currentUser?.email || '',
    featuredCount: res.data.featuredCount ?? 0,
    assignmentsCount: res.data.assignmentsCount ?? 0,
    submissionsCount: res.data.submissionsCount ?? 0,
    usersCount: res.data.usersCount ?? 0,
    activePassCount: res.data.activePassCount ?? 0
  };
}

/* -------------------------------------------------------------------------- */
/* Paiement du Pass Daradji (Moneriz ou Moneroo, via izikit)                  */
/* -------------------------------------------------------------------------- */

const PASS_PLANS = new Set(['MONTHLY', 'QUARTERLY', 'ANNUAL']);

const CHECKOUT_ERROR_MESSAGES = {
  NOT_SIGNED_IN: 'Connecte-toi pour activer le Pass Daradji.',
  OFFLINE: 'Pas de connexion internet. Reconnecte-toi puis réessaie.',
  PAYMENTS_DISABLED: 'Le paiement en ligne n’est pas encore activé. Réessaie bientôt.',
  SUBSCRIPTION_EXISTS: 'Tu as déjà un Pass Daradji actif.',
  PAYMENT_INIT_FAILED: 'Le paiement n’a pas pu démarrer. Réessaie dans un instant.',
  CHECKOUT_RESULT_UNKNOWN: 'Le paiement met du temps à répondre. Réessaie dans un instant : tu retrouveras le même paiement.',
  PAYMENT_PROCESSING: 'Ton paiement précédent est en cours de confirmation. Patiente quelques minutes : tu ne paieras pas deux fois.',
  INVALID_PLAN: 'Formule inconnue.',
  PLAN_UNAVAILABLE: 'Cette formule n’est plus proposée. Recharge la page.',
  PROMO_INVALID: 'Ce code promo n’est pas valable.'
};

/** Message en français pour un échec de startPassCheckout. */
export function passCheckoutMessage(error, result = {}) {
  if (error === 'SUBSCRIPTION_EXISTS' && result?.renewableFrom) {
    return `Ton Pass Daradji est encore actif. Tu pourras le renouveler à partir du ${formatPassDate(result.renewableFrom)}, sans perdre aucun jour.`;
  }
  if (error === 'PROMO_INVALID' && result?.message) return result.message;
  return CHECKOUT_ERROR_MESSAGES[error] || 'Le paiement n’a pas pu démarrer. Réessaie dans un instant.';
}

/**
 * Démarre le paiement du Pass. `plan` : MONTHLY | QUARTERLY | ANNUAL (les clés
 * monthly / quarterly / annual des vues sont acceptées). Ne lève jamais.
 * @returns {Promise<{ ok: boolean, checkoutUrl?: string, error?: string }>}
 */
export async function startPassCheckout(plan, promoCode = '') {
  const planId = String(plan || '').toUpperCase();
  if (!PASS_PLANS.has(planId)) return { ok: false, error: 'INVALID_PLAN' };
  if (!currentUser) return { ok: false, error: 'NOT_SIGNED_IN' };
  const returnUrl = typeof window !== 'undefined' && window.location ? `${window.location.origin}/` : undefined;
  const res = await apiFetch('/api/daraji/payments/checkout', {
    method: 'POST',
    body: {
      plan: planId,
      ...(returnUrl ? { returnUrl } : {}),
      ...(promoCode ? { promoCode: String(promoCode).trim() } : {})
    }
  });
  if (res.ok && typeof res.data?.checkoutUrl === 'string' && /^https:\/\//.test(res.data.checkoutUrl)) {
    return { ok: true, checkoutUrl: res.data.checkoutUrl };
  }
  if (res.status === 0) return { ok: false, error: 'OFFLINE' };
  if (res.status === 401) return { ok: false, error: 'NOT_SIGNED_IN' };
  const renewableFrom = typeof res.data?.renewableFrom === 'string' ? res.data.renewableFrom : undefined;
  const message = typeof res.data?.message === 'string' ? res.data.message : undefined;
  return {
    ok: false,
    error: res.data?.error || 'PAYMENT_INIT_FAILED',
    ...(renewableFrom ? { renewableFrom } : {}),
    ...(res.data?.error === 'PROMO_INVALID' && message ? { message } : {})
  };
}

/**
 * Contrôle un code promo avant paiement (indicatif : le serveur recalcule au paiement).
 * @returns {Promise<{ ok: boolean, valid?: boolean, code?: string, baseFcfa?: number, finalFcfa?: number, discountFcfa?: number, message?: string }>}
 */
export async function checkPromoCode(code, plan) {
  const planId = String(plan || '').toUpperCase();
  if (!PASS_PLANS.has(planId)) return { ok: false, message: 'Formule inconnue.' };
  if (!currentUser) return { ok: false, error: 'NOT_SIGNED_IN', message: 'Connecte-toi pour utiliser un code promo.' };
  const res = await apiFetch('/api/daraji/promo/check', { method: 'POST', body: { code: String(code || '').trim(), plan: planId } });
  if (res.status === 0) return { ok: false, message: 'Pas de connexion internet. Réessaie.' };
  if (res.status === 429) return { ok: false, message: 'Trop d’essais. Patiente une minute.' };
  if (!res.ok) return { ok: false, message: 'Le code n’a pas pu être vérifié. Réessaie.' };
  const d = res.data || {};
  return d.valid === true
    ? { ok: true, valid: true, code: d.code, baseFcfa: d.baseFcfa, finalFcfa: d.finalFcfa, discountFcfa: d.discountFcfa }
    : { ok: true, valid: false, message: typeof d.message === 'string' ? d.message : 'Ce code n’est pas valable.' };
}
