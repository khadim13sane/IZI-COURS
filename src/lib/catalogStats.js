/**
 * Compteurs du catalogue pour l'admin (onglet Catalogue). Pure : reçoit les leçons et les
 * annales déjà chargées, ne touche ni au réseau ni au store. Les leçons de démonstration
 * (isDemo) ne comptent pas.
 */
export function computeCatalogStats(lessons, annales, { classId = '', subjectId = '' } = {}) {
  const real = (Array.isArray(lessons) ? lessons : []).filter(
    (l) => !l.isDemo && (!classId || l.classId === classId) && (!subjectId || l.subjectId === subjectId)
  );
  const papers = (Array.isArray(annales) ? annales : []).filter(
    (a) => (!classId || a.classId === classId) && (!subjectId || a.subjectId === subjectId)
  );
  const sum = (key) => real.reduce((n, l) => n + (Array.isArray(l[key]) ? l[key].length : 0), 0);
  return {
    cours: real.filter((l) => Array.isArray(l.sections) && l.sections.length > 0).length,
    td: real.filter((l) => Array.isArray(l.exercises) && l.exercises.length > 0).length,
    exercices: sum('exercises'),
    questionsQuiz: sum('quiz'),
    annales: papers.length,
    bfem: papers.filter((a) => a.exam === 'BFEM').length,
    bac: papers.filter((a) => a.exam === 'Baccalauréat').length
  };
}
