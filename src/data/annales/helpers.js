/**
 * Aides pures sur les annales (aucune donnée de sujet ni de corrigé) :
 * importables par l’app sans embarquer les sources de src/data/annales/bfem et bac.
 */

export const BAC_SERIES_LIST = ['S1', 'S2', 'L1', 'L2', 'G'];

/**
 * Une annale est « officielle » quand c'est un sujet réel de l'Office du Bac, de la DEXCO ou du MEN
 * (PDF ou transcription). Les sujets rédigés par DaradjiSN sur le modèle de l'examen sont des
 * sujets d'entraînement, jamais présentés comme officiels.
 */
export function isOfficialAnnale(paper) {
  if (!paper) return false;
  if (paper.format === 'official-pdf') return true;
  return !/DaradjiSN|entraînement/i.test(`${paper.sourceNotice || ''} ${paper.statusLabel || ''}`);
}

export function normalizeSubjectKey(raw) {
  const s = String(raw || '').toLowerCase();
  if (s === 'maths' || s === 'mathematiques') return 'mathematiques';
  if (s === 'pc' || s === 'physique-chimie') return 'physique-chimie';
  if (s === 'fr' || s === 'francais') return 'francais';
  if (s === 'hg' || s === 'histoire-geo' || s === 'histoire' || s === 'geographie') return 'histoire-geo';
  if (s === 'philo' || s === 'philosophie') return 'philosophie';
  if (s === 'eco' || s === 'economie' || s === 'economie-gestion') return 'economie';
  return s;
}

function inferExamType(subjectSlug) {
  if (subjectSlug === 'svt') return 'svt';
  if (subjectSlug === 'francais' || subjectSlug === 'histoire-geo' || subjectSlug === 'philosophie') {
    return 'lettres_sh';
  }
  if (subjectSlug === 'anglais' || subjectSlug === 'espagnol' || subjectSlug === 'arabe') return 'langues';
  return 'sciences';
}

function inferSeriesCodes(paper) {
  if (Array.isArray(paper.seriesCodes) && paper.seriesCodes.length) return paper.seriesCodes;
  if (paper.exam === 'BFEM') return ['3eme'];
  const s = String(paper.series || '').toUpperCase();
  const found = [];
  if (s.includes('S1')) found.push('S1');
  if (s.includes('S2')) found.push('S2');
  if (s.includes('L1') || s.includes("L'1") || s.includes('L’1')) found.push('L1');
  if (s.includes('L2')) found.push('L2');
  if (/\bG\b/.test(s)) found.push('G');
  if (found.length) return found;
  return ['S2'];
}

function inferCoefficient(paper, subjectSlug) {
  if (paper.coefficient) return paper.coefficient;
  if (paper.exam === 'BFEM') {
    if (subjectSlug === 'mathematiques' || subjectSlug === 'francais') return 3;
    return 2;
  }
  const codes = inferSeriesCodes(paper);
  if (subjectSlug === 'mathematiques') return codes.includes('S1') ? 5 : 5;
  if (subjectSlug === 'physique-chimie') return 6;
  if (subjectSlug === 'svt') return 6;
  if (subjectSlug === 'francais' || subjectSlug === 'philosophie' || subjectSlug === 'histoire-geo') return 6;
  if (subjectSlug === 'economie') return 5;
  return 4;
}

/** Un sujet « d'entraînement » est écrit par DaradjiSN : il ne doit pas se présenter comme une annale officielle. */
export function isTrainingPaper(paper) {
  return paper.format !== 'official-pdf' && /entraînement/i.test(`${paper.sourceNotice || ''} ${paper.statusLabel || ''}`);
}

/** « Annales du BAC S2 — Maths · Session 2025 » devient « Sujet d’entraînement type BAC S2 — Maths · 2025 ». */
function trainingTitle(title) {
  return String(title || '')
    .replace(/^Annales du (BAC|BFEM)\b/, 'Sujet d’entraînement type $1')
    .replace(/·\s*Session\s+(\d{4})/, '· $1');
}

export function normalizeAnnalePaper(paper) {
  const subjectSlug = normalizeSubjectKey(paper.subjectSlug || paper.subjectId);
  const typeEpreuve = paper.typeEpreuve || inferExamType(subjectSlug);
  const seriesCodes = inferSeriesCodes(paper);
  const coefficient = inferCoefficient(paper, subjectSlug);
  const classId = paper.classId || (paper.exam === 'BFEM' ? '3eme' : 'terminale');
  const normalized = {
    ...paper,
    classId,
    subjectSlug,
    typeEpreuve,
    seriesCodes,
    coefficient,
    sessionLabel: paper.sessionLabel || 'Session normale · 1er groupe',
    statusLabel:
      paper.exam === 'BFEM'
        ? /senprof2\.education\.sn/i.test(paper.sourceUrl || '')
          ? paper.statusLabel || 'Sujet officiel PrépaBFEM · Corrigé SENPROF'
          : 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN'
        : paper.statusLabel || 'Sujet d’entraînement type BAC · Corrigé détaillé',
    sourceNotice:
      paper.exam === 'BFEM'
        ? /senprof2\.education\.sn/i.test(paper.sourceUrl || '')
          ? paper.sourceNotice || 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)'
          : 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN'
        : paper.sourceNotice || 'Sujet d’entraînement type BAC · Corrigé DaradjiSN'
  };
  if (isTrainingPaper(normalized)) normalized.title = trainingTitle(normalized.title);
  return normalized;
}

export function getAdjacentAnnales(allPapers, currentPaper) {
  if (!currentPaper) return { prev: null, next: null };
  const curSubj = normalizeSubjectKey(currentPaper.subjectSlug || currentPaper.subjectId);
  const curCodes = Array.isArray(currentPaper.seriesCodes) ? currentPaper.seriesCodes : [];
  const primarySeries = currentPaper.exam === 'Baccalauréat' && curCodes.length === 1 ? curCodes[0] : '';

  const sameSeries = allPapers
    .filter((p) => {
      if (p.id === currentPaper.id) return false;
      if (p.exam !== currentPaper.exam) return false;
      if (normalizeSubjectKey(p.subjectSlug || p.subjectId) !== curSubj) return false;
      if (currentPaper.exam === 'Baccalauréat' && curCodes.length > 0) {
        const pCodes = Array.isArray(p.seriesCodes) ? p.seriesCodes : [];
        if (primarySeries) return pCodes.includes(primarySeries);
        return curCodes.some((c) => pCodes.includes(c));
      }
      return true;
    })
    .sort((a, b) => a.year - b.year);

  const prev = [...sameSeries].reverse().find((p) => p.year < currentPaper.year) || null;
  const next = sameSeries.find((p) => p.year > currentPaper.year) || null;
  return { prev, next };
}
