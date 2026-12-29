/**
 * Corrigés des annales payantes : servis par izikit (GET /api/daraji/corriges/annale/:id),
 * qui vérifie le Pass côté serveur. Ils ne sont plus dans les fichiers de données de Daraji.
 * Gardés en mémoire seulement (jamais en localStorage ni dans le cache du service worker).
 */
import { apiFetch } from './apiClient.js';

const cache = new Map();
const inflight = new Map();

/** Vrai si les corrigés de cette épreuve ne sont plus dans l'objet épreuve (épreuve payante). */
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
    exercises: (paper.exercises || []).map((ex, i) => ({ ...ex, ...(corriges[i] || {}) }))
  };
}

/** À appeler à la déconnexion : oublie tous les corrigés chargés. */
export function clearCorrectionsCache() {
  cache.clear();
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
        cache.set(paperId, res.data.exercises);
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
