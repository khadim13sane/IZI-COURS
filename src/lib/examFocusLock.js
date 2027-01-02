/**
 * Verrou de concentration : pendant un contrôle, un quiz ou une épreuve en mode composition,
 * l'Assistant Daradji est en pause. Source de vérité unique, sans dépendance.
 *
 * Le verrou vit en mémoire ; un miroir dans sessionStorage lui survit à un rafraîchissement
 * accidentel. Les vues d'épreuve le posent au démarrage et le retirent à la fin ; le routeur
 * le retire dès que la route n'est plus celle de l'épreuve (voir `releaseIfRouteLeft`).
 * Les administrateurs ne sont jamais bloqués (contrôle fourni par `setExamLockAdminCheck`,
 * pour éviter une dépendance circulaire avec cloud.js).
 */

export const EXAM_LOCK_EVENT = 'daradji:exam-lock-changed';
const STORAGE_KEY = 'daraji.examFocusLock.v1';

const IDLE = Object.freeze({ active: false, type: '', title: '', id: '', route: '', startedAt: 0 });

let state = null; // null = pas encore lu (miroir sessionStorage à restaurer)
let isAdminFn = () => false;

function storage() {
  try {
    return typeof sessionStorage !== 'undefined' ? sessionStorage : null;
  } catch {
    return null;
  }
}

function load() {
  if (state) return state;
  state = { ...IDLE };
  const s = storage();
  try {
    const raw = s?.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && p.active) {
        state = {
          active: true,
          type: String(p.type || ''),
          title: String(p.title || ''),
          id: String(p.id || ''),
          route: String(p.route || ''),
          startedAt: Number(p.startedAt) || Date.now()
        };
      }
    }
  } catch {
    // miroir illisible : on repart au repos
  }
  return state;
}

function persist() {
  const s = storage();
  try {
    if (state?.active) s?.setItem(STORAGE_KEY, JSON.stringify(state));
    else s?.removeItem(STORAGE_KEY);
  } catch {
    // stockage indisponible : le verrou en mémoire suffit
  }
}

function currentRoute() {
  if (typeof window === 'undefined' || !window.location) return '';
  const raw = String(window.location.hash || '').replace(/^#/, '') || '/';
  const path = raw.split('?')[0];
  return path.startsWith('/') ? path : `/${path}`;
}

function emit(detail) {
  if (typeof window === 'undefined' || typeof window.dispatchEvent !== 'function') return;
  const Ctor = typeof CustomEvent === 'function' ? CustomEvent : null;
  if (Ctor) window.dispatchEvent(new Ctor(EXAM_LOCK_EVENT, { detail }));
}

/** Fournit le test « compte administrateur » (ADMIN / SUPERADMIN). */
export function setExamLockAdminCheck(fn) {
  isAdminFn = typeof fn === 'function' ? fn : () => false;
}

export function getExamFocusLock() {
  const s = load();
  return { active: s.active, type: s.type, title: s.title, id: s.id, startedAt: s.startedAt, route: s.route };
}

/**
 * Active ou désactive le verrou.
 * `type` : 'quiz' | 'examen-blanc' | 'annale'. `route` : route de l'épreuve (par défaut, la route actuelle).
 * `finished` (à la désactivation) : l'épreuve est terminée, on le signale aux abonnés.
 */
export function setExamFocusLock(active, { type = '', title = '', id = '', route = '', finished = false } = {}) {
  const before = load();
  if (!active) {
    if (!before.active) return;
    state = { ...IDLE };
    persist();
    emit({ active: false, finished: Boolean(finished), type: before.type, title: before.title });
    return;
  }
  const same = before.active && before.type === type && before.id === String(id);
  state = {
    active: true,
    type,
    title: String(title || ''),
    id: String(id || ''),
    route: route || currentRoute(),
    startedAt: same ? before.startedAt : Date.now()
  };
  persist();
  if (!same) emit({ active: true, finished: false, type, title: state.title });
}

export function clearExamFocusLock(opts = {}) {
  setExamFocusLock(false, opts);
}

/** Vrai si une épreuve est en cours et que le compte n'est pas administrateur. */
export function isAssistantBlocked() {
  if (!load().active) return false;
  try {
    return !isAdminFn();
  } catch {
    return true;
  }
}

/** Abonnement aux changements ; renvoie la fonction de désabonnement. */
export function subscribeExamFocusLock(callback) {
  if (typeof window === 'undefined' || typeof callback !== 'function') return () => {};
  const handler = (e) => callback(e.detail || {}, getExamFocusLock());
  window.addEventListener(EXAM_LOCK_EVENT, handler);
  return () => window.removeEventListener(EXAM_LOCK_EVENT, handler);
}

/**
 * Sécurité du routeur : si la route n'est plus celle de l'épreuve, le verrou tombe.
 * La page de l'assistant ne compte pas comme une sortie (elle affiche l'état verrouillé
 * et propose de revenir à l'épreuve).
 */
export function releaseIfRouteLeft(path) {
  const s = load();
  if (!s.active) return;
  if (path === '/assistant' || path.startsWith('/assistant/')) return;
  if (s.route && path === s.route) return;
  clearExamFocusLock();
}

export const ASSISTANT_PAUSED_MESSAGE =
  'Assistant Daradji est en pause pendant ton épreuve. Concentre-toi, il se débloquera automatiquement dès que tu auras terminé.';
export const ASSISTANT_BACK_MESSAGE =
  'Épreuve terminée — Assistant Daradji est de nouveau disponible pour revoir tes erreurs.';

/** Réinitialisation pour les tests. */
export function __resetExamFocusLockForTests() {
  state = null;
  const s = storage();
  try {
    s?.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
