/**
 * Registre modulaire des Annales officielles (BFEM 3ème & BAC Terminale · Sénégal).
 * Ajouter une nouvelle session (2020–2025) consiste à l'importer et l'ajouter à MODULAR_ANNALES.
 */
import { BFEM_MATHS_2025 } from './bfem-maths-2025.js';

export const MODULAR_ANNALES = [BFEM_MATHS_2025];

export function normalizeSubjectKey(raw) {
  const s = String(raw || '').toLowerCase();
  if (s === 'maths' || s === 'mathematiques') return 'mathematiques';
  if (s === 'pc' || s === 'physique-chimie') return 'physique-chimie';
  if (s === 'fr' || s === 'francais') return 'francais';
  return s;
}

export function getAdjacentAnnales(allPapers, currentPaper) {
  if (!currentPaper) return { prev: null, next: null };
  const curSubj = normalizeSubjectKey(currentPaper.subjectSlug || currentPaper.subjectId);
  const sameSeries = allPapers
    .filter(
      (p) =>
        p.id !== currentPaper.id &&
        p.exam === currentPaper.exam &&
        normalizeSubjectKey(p.subjectSlug || p.subjectId) === curSubj
    )
    .sort((a, b) => a.year - b.year);

  const prev = [...sameSeries].reverse().find((p) => p.year < currentPaper.year) || null;
  const next = sameSeries.find((p) => p.year > currentPaper.year) || null;
  return { prev, next };
}
