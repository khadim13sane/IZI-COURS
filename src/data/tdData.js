/**
 * Modèle de données JSON réutilisable pour les Travaux Dirigés (TD) Daraji.
 * Structure pédagogique standardisée :
 * - Introduction "Comment utiliser ce TD" + tableau Partie A / Partie B
 * - RAPPELS DE LA LEÇON (propriétés clés)
 * - MÉTHODE (4 étapes)
 * - Partie A : Exercices guidés + Partie B : Problèmes de synthèse
 * - Séparation Énoncés / Corrigés (Série A et Série B)
 */

import { TD_FOLDER_DOCUMENTS } from './td/index.js';

export const CURATED_TD_DOCUMENTS = [
  {
    id: '3eme-maths-01-racine-carree',
    lessonId: '3eme-maths-01-racine-carree',
    classId: '3eme',
    classLabel: '3ème',
    subjectId: 'maths',
    subjectLabel: 'MATHÉMATIQUES',
    title: 'TD n° 1 — Racines carrées & Calculs sur les radicaux',
    duration: '1 h 30',
    howToUse:
      'Ce cahier de Travaux Dirigés complète la leçon du programme officiel de 3ème (BFEM). Traite d’abord les exercices de la Partie A pour fixer les automatismes, puis aborde les problèmes de la Partie B au brouillon avant de consulter les corrigés regroupés en seconde partie.',
    summaryTable: {
      partA: 'Exercices guidés (calculs directs, simplifications et expressions conjuguées)',
      partB: 'Problèmes de synthèse (géométrie appliquée et situations concrètes au Sénégal)'
    },
    rappels: [
      'Pour tout réel positif \\(a \\ge 0\\), \\(\\sqrt{a}\\) est l’unique réel positif dont le carré vaut \\(a\\) : \\((\\sqrt{a})^2 = a\\).',
      'Pour tout réel \\(x\\), \\(\\sqrt{x^2} = |x|\\). En particulier, si \\(x \\ge 0\\), \\(\\sqrt{x^2} = x\\).',
      'Produit et quotient (\\(a \\ge 0, b > 0\\)) : \\(\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}\\) et \\(\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}\\).',
      'Attention : en général, \\(\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}\\).',
      'Expression conjuguée : \\((\\sqrt{a} - \\sqrt{b})(\\sqrt{a} + \\sqrt{b}) = a - b\\) permet de rendre rationnel un dénominateur.'
    ],
    methode: [
      'Identifier le plus grand carré parfait (4, 9, 16, 25, 36, 49, 64, 81, 100...) qui divise le radicande.',
      'Décomposer le radical avec la propriété \\(\\sqrt{k^2 \\times b} = k\\sqrt{b}\\).',
      'Regrouper les termes semblables contenant le même radical \\(\\sqrt{b}\\).',
      'Pour supprimer un radical au dénominateur, multiplier numérateur et dénominateur par l’expression conjuguée.'
    ],
    partATitle: 'Exercices guidés — Automatismes et calculs',
    partAExercises: [
      {
        num: 1,
        theme: 'Simplification de radicaux',
        difficulty: 1,
        context: 'Au tableau du collège de Thiès, le professeur propose trois écritures à réduire.',
        questions: [
          '1) Écrire \\(A = \\sqrt{45} + \\sqrt{20} - \\sqrt{80}\\) sous la forme \\(a\\sqrt{5}\\).',
          '2) Simplifier \\(B = 3\\sqrt{12} - 2\\sqrt{27} + \\sqrt{75}\\).',
          '3) Calculer la valeur exacte de \\(C = (\\sqrt{7} - 2)(\\sqrt{7} + 2)\\).'
        ],
        solution:
          '1) \\(A = 3\\sqrt{5} + 2\\sqrt{5} - 4\\sqrt{5} = \\sqrt{5}\\).\n2) \\(B = 3(2\\sqrt{3}) - 2(3\\sqrt{3}) + 5\\sqrt{3} = (6 - 6 + 5)\\sqrt{3} = 5\\sqrt{3}\\).\n3) Identité remarquable : \\(C = (\\sqrt{7})^2 - 2^2 = 7 - 4 = 3\\).'
      },
      {
        num: 2,
        theme: 'Dénominateur rationnel',
        difficulty: 2,
        context: 'Dans une épreuve d’entraînement du BFEM à Dakar, on demande de comparer deux quotients.',
        questions: [
          '1) Rendre rationnel le dénominateur de \\(D = \\frac{4}{\\sqrt{5} - 1}\\).',
          '2) Rendre rationnel le dénominateur de \\(E = \\frac{\\sqrt{3} + 1}{\\sqrt{3} - 1}\\).',
          '3) Vérifier que \\(E - 2 = \\sqrt{3}\\).'
        ],
        solution:
          '1) \\(D = \\frac{4(\\sqrt{5} + 1)}{5 - 1} = \\sqrt{5} + 1\\).\n2) \\(E = \\frac{(\\sqrt{3} + 1)^2}{3 - 1} = \\frac{3 + 2\\sqrt{3} + 1}{2} = \\frac{4 + 2\\sqrt{3}}{2} = 2 + \\sqrt{3}\\).\n3) On a bien \\(E - 2 = (2 + \\sqrt{3}) - 2 = \\sqrt{3}\\).'
      }
    ],
    partBTitle: 'Problèmes de synthèse — Contexte sénégalais',
    partBExercises: [
      {
        num: 3,
        theme: 'Parcelle maraîchère à Niayes',
        difficulty: 2,
        context:
          'Un maraîcher de la zone des Niayes possède un terrain rectangulaire de longueur \\(L = 6\\sqrt{5}\\text{ m}\\) et de largeur \\(\\ell = 2\\sqrt{5}\\text{ m}\\). Il souhaite l’entourer d’un grillage vendu à 1 500 FCFA le mètre.',
        questions: [
          '1) Calculer le périmètre exact \\(P\\) du terrain sous la forme \\(a\\sqrt{5}\\).',
          '2) Calculer l’aire exacte \\(\\mathcal{A}\\) du terrain en \\(\\text{m}^2\\).',
          '3) En prenant \\(\\sqrt{5} \\approx 2,24\\), estimer le coût du grillage en FCFA.'
        ],
        solution:
          '1) \\(P = 2(L + \\ell) = 2(6\\sqrt{5} + 2\\sqrt{5}) = 16\\sqrt{5}\\text{ m}\\).\n2) \\(\\mathcal{A} = L \\times \\ell = 6\\sqrt{5} \\times 2\\sqrt{5} = 12 \\times 5 = 60\\text{ m}^2\\).\n3) \\(P \\approx 16 \\times 2,24 = 35,84\\text{ m}\\). Coût : \\(35,84 \\times 1\\,500 = 53\\,760\\text{ FCFA}\\).'
      },
      {
        num: 4,
        theme: 'Diagonale d’une cour carrée à Saint-Louis',
        difficulty: 3,
        context:
          'Une cour carrée dans le quartier de Sor à Saint-Louis a une aire de \\(98\\text{ m}^2\\). Un élève de 3ème veut calculer la longueur de sa diagonale pour tendre une guirlande.',
        questions: [
          '1) Exprimer le côté \\(c\\) du carré sous la forme \\(a\\sqrt{2}\\).',
          '2) À l’aide du théorème de Pythagore, montrer que la diagonale \\(d\\) est un nombre entier.',
          '3) Quelle longueur de guirlande faut-il prévoir pour les deux diagonales ?'
        ],
        solution:
          '1) \\(c = \\sqrt{98} = \\sqrt{49 \\times 2} = 7\\sqrt{2}\\text{ m}\\).\n2) \\(d^2 = c^2 + c^2 = 98 + 98 = 196\\), donc \\(d = \\sqrt{196} = 14\\text{ m}\\) (nombre entier).\n3) Pour les deux diagonales : \\(2 \\times 14 = 28\\text{ m}\\).'
      }
    ]
  }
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
      solution: ex.solution || 'Corrigé disponible dans la fiche de cours.'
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

function normalizeFolderTd(raw) {
  const corrA = new Map((raw.corrigesA || []).map((c) => [c.numero, (c.reponses || []).join('\n')]));
  const corrB = new Map((raw.corrigesB || []).map((c) => [c.numero, (c.reponses || []).join('\n')]));

  const mapEx = (ex, corrMap) => ({
    num: ex.numero,
    theme: ex.theme || `Exercice ${ex.numero}`,
    difficulty: ex.niveau || 1,
    bareme: ex.bareme || '',
    context: ex.enonce || '',
    questions: ex.questions || [],
    solution: corrMap.get(ex.numero) || 'Corrigé disponible prochainement.'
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

export function getTdDocument(store, tdId) {
  const folderMatch = TD_FOLDER_DOCUMENTS.find((d) => d.id === tdId || d.lessonId === tdId);
  if (folderMatch) return normalizeFolderTd(folderMatch);

  const curated = CURATED_TD_DOCUMENTS.find((d) => d.id === tdId || d.lessonId === tdId);
  if (curated) return curated;

  const lesson = store.getLessonById(tdId);
  if (lesson) return buildTdFromLesson(store, lesson);

  const fallback = CURATED_TD_DOCUMENTS[0];
  return fallback || null;
}

export function listAllTds(store) {
  const lessonsWithEx = store.getState().lessons.filter((l) => l.exercises?.length);
  return lessonsWithEx.slice(0, 20).map((l) => getTdDocument(store, l.id));
}
