/**
 * Constructeurs purs des TD (sans données). Utilisés par tdData.js (app) et par
 * scripts/split-td-corriges.mjs (qui génère les données publiques et les corrigés privés).
 */

/** Textes d'attente (pas de vrai corrigé) : publics, jamais envoyés par le serveur. */
export const TD_SOLUTION_PLACEHOLDERS = [
  'Corrigé disponible dans la fiche de cours.',
  'Corrigé disponible prochainement.'
];


function splitNumberedQuestions(statement) {
  const lines = String(statement || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length <= 1) {
    return { context: '', questions: lines.length ? lines : [String(statement || '')] };
  }
  const qLines = lines.filter((l) => /^\d+[\)\.]/.test(l));
  const ctxLines = lines.filter((l) => !/^\d+[\)\.]/.test(l));
  if (qLines.length) {
    return { context: ctxLines.join(' '), questions: qLines };
  }
  return { context: lines[0], questions: lines.slice(1) };
}

export function buildTdFromLesson(store, lesson) {
  const cls = store.getClassById(lesson.classId);
  const subj = store.getSubjectById(lesson.subjectId);
  const exercises = Array.isArray(lesson.exercises) ? lesson.exercises : [];
  const mid = Math.max(1, Math.ceil(exercises.length / 2));

  const mapExercise = (ex, idx, defaultDiff) => {
    const parsed = splitNumberedQuestions(ex.statement);
    return {
      num: idx + 1,
      theme: ex.title || `Application ${idx + 1}`,
      difficulty: defaultDiff,
      context: parsed.context,
      questions: parsed.questions,
      // Leçon publique : le corrigé est chez le serveur (corrigesServeur), pas un texte d'attente.
      solution: ex.solution || (lesson.corrigesServeur ? undefined : 'Corrigé disponible dans la fiche de cours.')
    };
  };

  const partA = exercises.slice(0, mid).map((ex, i) => mapExercise(ex, i, i === 0 ? 1 : 2));
  const partB = exercises.slice(mid).map((ex, i) => mapExercise(ex, mid + i, i === 0 ? 2 : 3));

  const rappels =
    Array.isArray(lesson.memo) && lesson.memo.length
      ? lesson.memo
      : (lesson.sections || []).slice(0, 3).map((s) => `${s.title} : ${(s.paragraphs || [])[0] || ''}`).filter(Boolean);

  const objectives = Array.isArray(lesson.objectives) ? lesson.objectives : [];
  const methode = [
    objectives[0] || 'Lire attentivement l’énoncé et repérer les données utiles.',
    objectives[1] || 'Identifier la propriété ou la formule du cours adaptée.',
    objectives[2] || 'Rédiger chaque étape avec rigueur et vérifier les unités ou signes.',
    'Relire le résultat final et contrôler sa cohérence avec la question posée.'
  ];

  return {
    id: lesson.id,
    lessonId: lesson.id,
    classId: lesson.classId,
    classLabel: cls?.name || lesson.classId,
    subjectId: lesson.subjectId,
    subjectLabel: (subj?.name || lesson.subjectId).toUpperCase(),
    title: `TD — ${lesson.title}`,
    duration: lesson.duration || '45 min',
    howToUse:
      `Ce cahier de Travaux Dirigés accompagne le chapitre « ${lesson.title} » (${cls?.name || lesson.classId}). Commence par la Partie A pour vérifier tes réflexes, puis traite la Partie B avant d’ouvrir les corrigés regroupés en seconde moitié.`,
    summaryTable: {
      partA: `Exercices guidés (${partA.length} exercice${partA.length > 1 ? 's' : ''})`,
      partB: `Problèmes de synthèse (${partB.length} exercice${partB.length > 1 ? 's' : ''})`
    },
    rappels: rappels.length ? rappels : ['Revoir les définitions et propriétés essentielles du chapitre.'],
    methode,
    partATitle: 'Exercices guidés — Application directe',
    partAExercises: partA,
    partBTitle: 'Problèmes de synthèse — Approfondissement',
    partBExercises: partB
  };
}

export function normalizeFolderTd(raw) {
  const corrA = new Map((raw.corrigesA || []).map((c) => [c.numero, (c.reponses || []).join('\n')]));
  const corrB = new Map((raw.corrigesB || []).map((c) => [c.numero, (c.reponses || []).join('\n')]));

  const mapEx = (ex, corrMap) => ({
    num: ex.numero,
    theme: ex.theme || `Exercice ${ex.numero}`,
    difficulty: ex.niveau || 1,
    bareme: ex.bareme || '',
    context: ex.enonce || '',
    questions: ex.questions || [],
    // Données publiques : les corrigés sont chez le serveur (raw.corrigesServeur).
    solution: raw.corrigesServeur ? undefined : corrMap.get(ex.numero) || 'Corrigé disponible prochainement.'
  });

  const partA = (raw.partieA || []).map((ex) => mapEx(ex, corrA));
  const partB = (raw.partieB || []).map((ex) => mapEx(ex, corrB));

  return {
    id: raw.lessonId || raw.id,
    tdId: raw.id,
    lessonId: raw.lessonId || raw.id,
    classId: raw.classId || '6eme',
    classLabel: raw.classe || '6ème',
    subjectId: raw.subjectId || 'mathematiques',
    subjectLabel: String(raw.matiere || 'Mathématiques').toUpperCase(),
    title: `TD n° ${raw.leconNumero || 1} — ${raw.leconTitre || ''}`,
    duration: raw.duration || '1 h 30',
    howToUse: raw.intro || '',
    summaryTable: {
      partA: `Exercices guidés (${partA.length} exercice${partA.length > 1 ? 's' : ''})`,
      partB: `Problèmes de synthèse (${partB.length} problème${partB.length > 1 ? 's' : ''})`
    },
    rappels: raw.rappels || [],
    methode: raw.methode || [],
    partATitle: 'Exercices guidés — Application et méthode',
    partAExercises: partA,
    partBTitle: 'Problèmes de synthèse — Contexte sénégalais',
    partBExercises: partB
  };
}

/**
 * Clé, dans la réponse du serveur, de la correction de l'exercice `index` (base 0) d'une leçon
 * qui compte `count` exercices : même découpage A/B que buildTdFromLesson (première moitié en A).
 * Si le TD du même id est un autre document, la correction est sous « L<n> » (voir
 * scripts/split-td-corriges.mjs) : lire d'abord `solutions[L<n>]`, puis cette clé.
 */
export function lessonExerciseKey(count, index) {
  const mid = Math.max(1, Math.ceil(count / 2));
  return `${index < mid ? 'A' : 'B'}${index + 1}`;
}

/** Clé d'un exercice dans la réponse du serveur : série + numéro (« A1 », « B7 »). */
export function tdSolutionKey(part, num) {
  return `${part}${num}`;
}
