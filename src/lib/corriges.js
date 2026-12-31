/**
 * Contenu des annales (énoncés, corrigés, PDF) et corrigés des TD : servis par izikit
 * (GET /api/daraji/corriges/annale/:id et /api/daraji/corriges/td/:id),
 * qui vérifie le Pass côté serveur. Ils ne sont plus dans les fichiers de données de Daraji.
 * Gardés en mémoire seulement (jamais en localStorage ni dans le cache du service worker).
 */
import { apiFetch } from './apiClient.js';

const cache = new Map();
const inflight = new Map();
const tdCache = new Map();
const tdInflight = new Map();

/** Vrai si le contenu de cette épreuve n'est plus dans l'objet épreuve (toutes les annales). */
export function needsServerCorrections(paper) {
  return paper?.corrigesServeur === true;
}

export function getCachedCorrections(paperId) {
  return cache.get(paperId) || null;
}

/** Épreuve complète si ses corrigés sont chargés, sinon l'épreuve telle quelle. */
export function withCorrections(paper) {
  if (!needsServerCorrections(paper)) return paper;
  const corriges = cache.get(paper.id);
  if (!corriges) return paper;
  return {
    ...paper,
    ...(corriges.meta || {}),
    exercises: (paper.exercises || []).map((ex, i) => ({ ...ex, ...(corriges.exercises?.[i] || {}) }))
  };
}

/** À appeler à la déconnexion : oublie tous les corrigés chargés. */
export function clearCorrectionsCache() {
  cache.clear();
  tdCache.clear();
}

/** Corrigés d'un TD déjà chargés : { "A1": texte, … }, ou null. */
export function getCachedTdSolutions(tdId) {
  return tdCache.get(tdId) || null;
}

/**
 * Charge les corrigés d'un TD (id = identifiant de la leçon). Mêmes issues que loadAnnaleCorrections.
 * @returns {Promise<'ok'|'login'|'pass'|'missing'|'error'>}
 */
export function loadTdCorrections(tdId) {
  if (tdCache.has(tdId)) return Promise.resolve('ok');
  if (tdInflight.has(tdId)) return tdInflight.get(tdId);
  const job = apiFetch(`/api/daraji/corriges/td/${encodeURIComponent(tdId)}`)
    .then((res) => {
      if (res.ok && res.data?.solutions && typeof res.data.solutions === 'object') {
        tdCache.set(tdId, res.data.solutions);
        return 'ok';
      }
      if (res.status === 401) return 'login';
      if (res.status === 403) return 'pass';
      if (res.status === 404) return 'missing';
      return 'error';
    })
    .finally(() => tdInflight.delete(tdId));
  tdInflight.set(tdId, job);
  return job;
}

/**
 * @returns {Promise<'ok'|'login'|'pass'|'missing'|'error'>}
 *  login : invité · pass : compte sans Pass · missing : corrigé introuvable · error : réseau/serveur
 */
export function loadAnnaleCorrections(paperId) {
  if (cache.has(paperId)) return Promise.resolve('ok');
  if (inflight.has(paperId)) return inflight.get(paperId);
  const job = apiFetch(`/api/daraji/corriges/annale/${encodeURIComponent(paperId)}`)
    .then((res) => {
      if (res.ok && Array.isArray(res.data?.exercises)) {
        cache.set(paperId, { exercises: res.data.exercises, meta: res.data.meta || {} });
        return 'ok';
      }
      if (res.status === 401) return 'login';
      if (res.status === 403) return 'pass';
      if (res.status === 404) return 'missing';
      return 'error';
    })
    .finally(() => inflight.delete(paperId));
  inflight.set(paperId, job);
  return job;
}
