/**
 * Cloisonnement par classe des élèves connectés.
 *
 * Un élève dont le compte porte une classe (`user.classId`, renvoyée par le serveur
 * avec la session) ne voit et n'ouvre que les ressources de cette classe.
 * Restent libres : les visiteurs non connectés, les administrateurs (ADMIN, SUPERADMIN)
 * et les comptes enseignants. La classe du profil local (localStorage) ne compte jamais :
 * seule la valeur serveur fait foi.
 */
import { getCurrentUser, isCloudAdmin } from './cloud.js';

/** Classe qui verrouille l'accès, ou null quand rien n'est verrouillé. */
export function getLockedClassId() {
  const user = getCurrentUser();
  if (!user || isCloudAdmin()) return null;
  if (user.kind === 'teacher') return null;
  return user.classId || null;
}

/** Série enregistrée sur le compte (Terminale surtout), ou chaîne vide. */
export function getLockedSeriesId() {
  return getLockedClassId() ? getCurrentUser()?.seriesId || '' : '';
}

export function isClassLocked() {
  return Boolean(getLockedClassId());
}

export function canAccessClass(classId) {
  const locked = getLockedClassId();
  return !locked || !classId || classId === locked;
}

/** Accepte une leçon (ou un TD, qui est une leçon) ; un identifiant seul ne suffit pas. */
export function canAccessLesson(lesson) {
  if (!lesson) return true;
  return canAccessClass(lesson.classId);
}

/** Classe d'examen d'une annale : BFEM en 3ème, Baccalauréat en Terminale. */
export function annaleClassId(annale) {
  if (!annale) return null;
  return annale.classId || (annale.exam === 'BFEM' ? '3eme' : 'terminale');
}

/**
 * Une annale n'est accessible que dans la classe de son examen : un élève de 3ème ne voit que
 * le BFEM, un élève de Terminale que le BAC (et sa série, si elle est renseignée). Les autres
 * classes n'ont aucune annale.
 */
export function canAccessAnnale(annale) {
  const locked = getLockedClassId();
  if (!locked) return true;
  if (!annale) return false;
  if (annaleClassId(annale) !== locked) return false;
  const series = getLockedSeriesId();
  if (locked === 'terminale' && series) {
    const codes = Array.isArray(annale.seriesCodes) ? annale.seriesCodes : [];
    return codes.length === 0 || codes.includes(series);
  }
  return true;
}

/** Annales qu'on peut lister (toutes quand rien n'est verrouillé). */
export function visibleAnnales(papers) {
  return isClassLocked() ? (papers || []).filter(canAccessAnnale) : papers || [];
}

/** Classes qu'on peut afficher (liste complète quand rien n'est verrouillé). */
export function filterClasses(classes) {
  const locked = getLockedClassId();
  return locked ? (classes || []).filter((c) => c.id === locked) : classes || [];
}

/** Message affiché quand l'élève ouvre une ressource d'une autre classe. */
export function lockedNotice(className) {
  return `Ton compte est inscrit en ${className}. Tu as uniquement accès aux ressources de cette classe.`;
}

/**
 * Garde de route. Renvoie la route de repli (un hash) si la route demandée sort de la classe
 * de l'élève, sinon null. `resolveLesson(id)` retrouve la leçon d'un identifiant,
 * `resolveAnnale(id)` l'annale.
 */
export function guardRoute(segments, { resolveLesson, resolveAnnale } = {}) {
  const locked = getLockedClassId();
  if (!locked || !segments?.length) return null;
  const home = `#/classe/${encodeURIComponent(locked)}`;
  const [root, id] = segments;

  if (root === 'classe' && id && id !== locked) return home;
  // Outils réservés à certaines classes : examen blanc (BFEM, Bac), méthodo de français (3ème et lycée).
  if (root === 'examen-blanc' && locked !== '3eme' && locked !== 'terminale') return home;
  if (root === 'methodo' && !['3eme', 'seconde', 'premiere', 'terminale'].includes(locked)) return home;
  // Le suivi des programmes compare toutes les classes : pas pour un élève.
  if (root === 'suivi') return home;
  // Sans identifiant, #/td ouvre un TD de 3ème par défaut.
  if (root === 'td' && !id && locked !== '3eme') return home;
  if ((root === 'lecon' || root === 'td') && id) {
    const lesson = resolveLesson?.(id);
    if (lesson && !canAccessLesson(lesson)) return home;
  }
  if (root === 'annales' && id) {
    const annale = resolveAnnale?.(id);
    if (annale && !canAccessAnnale(annale)) return home;
  }
  return null;
}
