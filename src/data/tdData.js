/**
 * Modèle de données JSON réutilisable pour les Travaux Dirigés (TD) Daraji.
 * Structure pédagogique standardisée :
 * - Introduction "Comment utiliser ce TD" + tableau Partie A / Partie B
 * - RAPPELS DE LA LEÇON (propriétés clés)
 * - MÉTHODE (4 étapes)
 * - Partie A : Exercices guidés + Partie B : Problèmes de synthèse
 * - Séparation Énoncés / Corrigés (Série A et Série B)
 */

import { TD_FOLDER_DOCUMENTS, CURATED_TD_DOCUMENTS } from './td-publics.generated.js';
import {
  TD_SOLUTION_PLACEHOLDERS,
  buildTdFromLesson,
  normalizeFolderTd,
  tdSolutionKey
} from './tdBuild.js';

// Les corrigés ne sont pas dans ces données : ils sont servis par izikit
// (GET /api/daraji/corriges/td/:id, Pass vérifié côté serveur). Voir scripts/split-td-corriges.mjs.
export { CURATED_TD_DOCUMENTS, TD_SOLUTION_PLACEHOLDERS, buildTdFromLesson, normalizeFolderTd, tdSolutionKey };

/**
 * Retire les vrais corrigés d'un TD et pose la clé serveur de chaque exercice.
 * `td.corrigesServeur` est vrai s'il reste au moins un corrigé à charger.
 */
export function stripTdSolutions(td) {
  if (!td) return td;
  let needsServer = false;
  const strip = (list, part) =>
    (list || []).map((ex) => {
      const isPlaceholder = TD_SOLUTION_PLACEHOLDERS.includes(ex.solution);
      if (!isPlaceholder) needsServer = true;
      return { ...ex, solution: isPlaceholder ? ex.solution : undefined, key: tdSolutionKey(part, ex.num) };
    });
  const partAExercises = strip(td.partAExercises, 'A');
  const partBExercises = strip(td.partBExercises, 'B');
  return { ...td, partAExercises, partBExercises, corrigesServeur: needsServer };
}

export function getTdDocument(store, tdId) {
  const folderMatch = TD_FOLDER_DOCUMENTS.find((d) => d.id === tdId || d.lessonId === tdId);
  if (folderMatch) return stripTdSolutions(normalizeFolderTd(folderMatch));

  const curated = CURATED_TD_DOCUMENTS.find((d) => d.id === tdId || d.lessonId === tdId);
  if (curated) return stripTdSolutions(curated);

  const lesson = store.getLessonById(tdId);
  if (lesson) return stripTdSolutions(buildTdFromLesson(store, lesson));

  const fallback = CURATED_TD_DOCUMENTS[0];
  return stripTdSolutions(fallback || null);
}

export function listAllTds(store) {
  const lessonsWithEx = store.getState().lessons.filter((l) => l.exercises?.length);
  return lessonsWithEx.slice(0, 20).map((l) => getTdDocument(store, l.id));
}
