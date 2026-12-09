/**
 * Annales de dissertation (2020 - 2025) strictement cloisonnées entre :
 *  - 3ème (BFEM · DEXCO Sénégal) : src/data/annalesDissBfem.js
 *  - Terminale (BAC · Office du Bac Sénégal) : src/data/annalesDissBac.js
 *
 * Chaque entrée contient un corrigé complet en 5 blocs académiques :
 *  1) analyseBrouillon (motsCles, reformulation, horsSujets, problematique)
 *  2) introductionRedigee
 *  3) developpement (parties, sous-parties intégralement rédigées, transitions)
 *  4) conclusionRedigee
 *  5) grilleCorrecteur (/20) + citationsUtiles
 */

import { ANNALES_DISS_BFEM } from './annalesDissBfem.js';
import { ANNALES_DISS_BAC } from './annalesDissBac.js';

export const ANNALES_DISSERTATIONS = [...ANNALES_DISS_BFEM, ...ANNALES_DISS_BAC];

export function getAnnalesDissertationsForClass(classId) {
  if (classId !== '3eme' && classId !== 'terminale') return [];
  return ANNALES_DISSERTATIONS.filter((item) => item.classe === classId).sort(
    (a, b) => b.annee - a.annee
  );
}
