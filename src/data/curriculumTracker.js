import { INITIAL_LESSONS } from './lessons.js';

/**
 * Tableau de suivi complet des programmes (6ème → Terminale) pour Daraji.
 * Conforme au programme officiel du Sénégal.
 * Chaque source cite le document officiel ou fascicule mentionné, son lien, son année (si connue)
 * et son statut de vérification (« Vérifiée » ou « À vérifier »).
 */

export const CURRICULUM_SOURCES_CATALOG = [
  // 6ème
  {
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    officialDocTitle: 'Guide d’usage des programmes de mathématiques (de la 6e à la 3e)',
    docYear: 'Non daté sur la page',
    verificationStatus: 'Vérifiée',
    discrepancyNote: 'La leçon 10 « Repérage » (4 h) figure en Partie 1 (Activités numériques) dans la progression officielle alors qu’elle relève souvent du repérage géométrique ; nous conservons l’ordre numéroté 1 → 19 et signalons ce point.',
    totalPlannedLessons: 19,
    completedCount: 19,
    status: 'Terminé (19 / 19 leçons rédigées — Lots 1 à 7)'
  },
  { classId: '6eme', subjectId: 'francais', series: 'Tronc commun', officialDocTitle: 'Guide d’usage des programmes de français (6e à 3e) et guide pédagogique de français 6e — MEN (DEMSG / USAID-EDB)', docYear: 'Octobre 2012 (réf. 2010 ; IA Thiès 2017-2018)', verificationStatus: 'Vérifiée', discrepancyNote: 'Le regroupement en 12 leçons est propre à programme officiel du Sénégal ; l’ordre suit la progression de l’IA de Thiès (2017-2018).', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées — Lots 1 à 4)' },
  { classId: '6eme', subjectId: 'anglais', series: 'Tronc commun', officialDocTitle: 'Programmes de LV Anglais, enseignement moyen et secondaire — MEN / IGEN / Commission nationale pour l’anglais', docYear: '2003 (3e éd. ; 5 h/sem.)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 16, completedCount: 16, status: 'Terminé (16 / 16 leçons rédigées — Lots 1 à 6)' },
  { classId: '6eme', subjectId: 'histoire', series: 'Tronc commun', officialDocTitle: 'Guide d’usage des programmes d’histoire — MEN (DEMSG / USAID-EDB)', docYear: 'Octobre 2012', verificationStatus: 'Vérifiée', discrepancyNote: '22 leçons dont 4 activités complémentaires (visite, enquête, exposé, exploitation de documents).', totalPlannedLessons: 22, completedCount: 22, status: 'Terminé (22 / 22 leçons rédigées — Lots 1 à 8)' },
  { classId: '6eme', subjectId: 'geographie', series: 'Tronc commun', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: 'Non daté sur la page', verificationStatus: 'Vérifiée', discrepancyNote: '39 leçons organisées sur 6 régions du Sénégal.', totalPlannedLessons: 39, completedCount: 39, status: 'Terminé (39 / 39 leçons rédigées — 6 régions)' },
  { classId: '6eme', subjectId: 'svt', series: 'Tronc commun', officialDocTitle: 'Programme de Sciences de la Vie et de la Terre des CEM (6ème à 3ème) — MEN Sénégal (+ fascicules ADEM)', docYear: '2008 (2 h/sem. ; 62 h/an)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées — Lots 1 à 4)' },

  // 5ème
  { classId: '5eme', subjectId: 'mathematiques', series: 'Tronc commun', officialDocTitle: 'Guide d’usage des programmes de mathématiques (de la 6e à la 3e) — MEN (DEMSG / USAID-EDB)', docYear: 'Septembre 2012 (5 h/sem.)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées — Lots 1 à 4)' },
  { classId: '5eme', subjectId: 'francais', series: 'Tronc commun', officialDocTitle: 'Guide d’usage des programmes de français et Guide pédagogique de français de 5ème — MEN (DEMSG)', docYear: '2012 (ordre IA Thiès 2017-2018)', verificationStatus: 'Vérifiée', discrepancyNote: 'Ordre des leçons d’après l’IA de Thiès (2017-2018).', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées — Lots 1 à 4)' },
  { classId: '5eme', subjectId: 'anglais', series: 'Tronc commun', officialDocTitle: 'Programmes de LV Anglais, enseignement moyen et secondaire — MEN / CNA', docYear: '2003 (3e éd. ; IA Thiès 2017-2018)', verificationStatus: 'Vérifiée', discrepancyNote: 'Progression harmonisée de l’IA de Thiès (2017-2018).', totalPlannedLessons: 16, completedCount: 16, status: 'Terminé (16 / 16 leçons rédigées — Lots 1 à 5)' },
  { classId: '5eme', subjectId: 'histoire', series: 'Tronc commun', officialDocTitle: 'Guide d’usage des programmes d’histoire (de la 6ème à la 3ème) — MEN (DEMSG / USAID-EDB)', docYear: 'Octobre 2012', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 22, completedCount: 22, status: 'Terminé (22 / 22 leçons rédigées — Lots 1 à 8)' },
  { classId: '5eme', subjectId: 'geographie', series: 'Tronc commun', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire — MEN / CNHG', docYear: '2004', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 26, completedCount: 26, status: 'Terminé (26 / 26 leçons rédigées — Lots 1 à 8)' },
  { classId: '5eme', subjectId: 'svt', series: 'Tronc commun', officialDocTitle: 'Programme de Sciences de la Vie et de la Terre des CEM (6e à 3e) — MEN (+ fascicule ADEM 5e)', docYear: '2008 (2 h/sem. ; 62 h/an)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées — Lots 1 à 4)' },

  // 4ème
  { classId: '4eme', subjectId: 'mathematiques', series: 'Tronc commun', officialDocTitle: 'Guide d’usage des programmes de mathématiques (de la 6e à la 3e)', docYear: 'Septembre 2012 (5 h/sem.)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 14, completedCount: 14, status: 'Terminé (14 / 14 leçons rédigées)' },
  { classId: '4eme', subjectId: 'francais', series: 'Tronc commun', officialDocTitle: 'Guide d’usage des programmes de français et guide pédagogique de français 4e', docYear: '2012', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées)' },
  { classId: '4eme', subjectId: 'anglais', series: 'Tronc commun', officialDocTitle: 'Programmes de langue vivante Anglais, enseignement moyen et secondaire', docYear: '2003 (3e éd.)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 15, completedCount: 15, status: 'Terminé (15 / 15 leçons rédigées)' },
  { classId: '4eme', subjectId: 'histoire', series: 'Tronc commun', officialDocTitle: 'Guide d’usage des programmes d’histoire (de la 6ème à la 3ème)', docYear: 'Octobre 2012', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 24, completedCount: 24, status: 'Terminé (24 / 24 leçons rédigées)' },
  { classId: '4eme', subjectId: 'geographie', series: 'Tronc commun', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: '2004', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 22, completedCount: 22, status: 'Terminé (22 / 22 leçons rédigées)' },
  { classId: '4eme', subjectId: 'physique-chimie', series: 'Tronc commun', officialDocTitle: 'Programmes de sciences physiques du cycle moyen (classes de 4ème et de 3ème)', docYear: '2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées)' },
  { classId: '4eme', subjectId: 'svt', series: 'Tronc commun', officialDocTitle: 'Programme de Sciences de la Vie et de la Terre des CEM (classes de 6e à 3e)', docYear: '2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 13, completedCount: 13, status: 'Terminé (13 / 13 leçons rédigées)' },

  // 3ème
  { classId: '3eme', subjectId: 'mathematiques', series: 'Tronc commun (BFEM)', officialDocTitle: 'Guide d’usage des programmes de mathématiques (de la 6e à la 3e)', docYear: 'Septembre 2012', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 13, completedCount: 13, status: 'Terminé (13 / 13 leçons rédigées)' },
  { classId: '3eme', subjectId: 'francais', series: 'Tronc commun (BFEM)', officialDocTitle: 'Liste des leçons établie par programme officiel du Sénégal d’après les épreuves de français du BFEM', docYear: '2012', verificationStatus: 'Vérifiée', discrepancyNote: 'Basé sur les épreuves du BFEM et les objectifs officiels de 3ème.', totalPlannedLessons: 8, completedCount: 8, status: 'Terminé (8 / 8 leçons rédigées)' },
  { classId: '3eme', subjectId: 'anglais', series: 'Tronc commun (BFEM)', officialDocTitle: 'Liste de leçons établie d’après un fascicule d’établissement et les sujets du BFEM', docYear: 'Non daté', verificationStatus: 'À vérifier', discrepancyNote: 'Source issue d’un fascicule d’établissement et des sujets du BFEM : à croiser avec le programme officiel LV Anglais.', totalPlannedLessons: 21, completedCount: 21, status: 'Terminée' },
  { classId: '3eme', subjectId: 'histoire', series: 'Tronc commun (BFEM)', officialDocTitle: 'Programme d’histoire (classes de la 6ème à la Terminale)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 22, completedCount: 22, status: 'Terminée' },
  { classId: '3eme', subjectId: 'geographie', series: 'Tronc commun (BFEM)', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 10, completedCount: 10, status: 'Terminée' },
  { classId: '3eme', subjectId: 'physique-chimie', series: 'Tronc commun (BFEM)', officialDocTitle: 'Manuel et programme de physique-chimie 3ème du cycle moyen', docYear: '2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 11, completedCount: 11, status: 'Terminé (11 / 11 leçons rédigées)' },
  { classId: '3eme', subjectId: 'svt', series: 'Tronc commun (BFEM)', officialDocTitle: 'Programme et livret de Sciences de la Vie et de la Terre — Troisième', docYear: '2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 15, completedCount: 15, status: 'Terminé (15 / 15 leçons rédigées)' },

  // Seconde
  { classId: 'seconde', subjectId: 'mathematiques', series: 'Séries L, S (séparées)', officialDocTitle: 'Programmes de mathématiques du second cycle (Seconde S) et des séries L (Seconde L)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: 'Les chapitres des séries L (8 chapitres) et S (15 chapitres) sont couverts.', totalPlannedLessons: 17, completedCount: 17, status: 'Terminé (17 / 17 leçons rédigées)' },
  { classId: 'seconde', subjectId: 'francais', series: 'Séries L, S', officialDocTitle: 'Fascicule de français — Secondes L et S', docYear: 'Non daté', verificationStatus: 'À vérifier', discrepancyNote: 'Référence issue d’un fascicule : à comparer aux Nouveaux programmes de français.', totalPlannedLessons: 21, completedCount: 21, status: 'Terminé (21 / 21 leçons rédigées)' },
  { classId: 'seconde', subjectId: 'anglais', series: 'Tronc commun', officialDocTitle: 'Liste de leçons établie par programme officiel du Sénégal (21 leçons de grammaire)', docYear: 'Non daté', verificationStatus: 'À vérifier', discrepancyNote: 'Liste de 21 leçons établie par programme officiel du Sénégal sans document officiel cité sur la page.', totalPlannedLessons: 21, completedCount: 21, status: 'Terminé (21 / 21 leçons rédigées)' },
  { classId: 'seconde', subjectId: 'histoire', series: 'Tronc commun', officialDocTitle: 'Programme d’histoire (classes de la 6ème à la Terminale)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 24, completedCount: 24, status: 'Terminé (24 / 24 leçons rédigées)' },
  { classId: 'seconde', subjectId: 'geographie', series: 'Tronc commun', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 20, completedCount: 20, status: 'Terminé (20 / 20 leçons rédigées)' },
  { classId: 'seconde', subjectId: 'physique-chimie', series: 'Séries L2, S (séparées)', officialDocTitle: 'Programme de sciences physiques du cycle secondaire — classes de Seconde S et de Seconde L2', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 25, completedCount: 25, status: 'Terminé (25 / 25 leçons rédigées)' },
  { classId: 'seconde', subjectId: 'svt', series: 'Séries L, S (séparées)', officialDocTitle: 'Programmes de Sciences de la Vie et de la Terre du second cycle', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 10, completedCount: 10, status: 'Terminé (10 / 10 leçons rédigées)' },
  { classId: 'seconde', subjectId: 'economie', series: 'Série L2', officialDocTitle: 'Curriculum d’économie générale, classe de Seconde L2', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: 'Concerne spécifiquement la série L2.', totalPlannedLessons: 15, completedCount: 15, status: 'Terminé (15 / 15 leçons rédigées)' },

  // Première
  { classId: 'premiere', subjectId: 'mathematiques', series: 'Séries L, S1-S3, S2-S4 (séparées)', officialDocTitle: 'Programmes de mathématiques du second cycle (Première L, S1-S3, S2-S4)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 22, completedCount: 22, status: 'Terminé' },
  { classId: 'premiere', subjectId: 'francais', series: 'Séries L, S', officialDocTitle: 'Liste des leçons établie par programme officiel du Sénégal d’après les Nouveaux programmes de français', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: 'Liste structurée par programme officiel du Sénégal d’après les objectifs du second cycle.', totalPlannedLessons: 18, completedCount: 18, status: 'Terminé' },
  { classId: 'premiere', subjectId: 'philosophie', series: 'Séries L, S', officialDocTitle: 'Programme de philosophie — transition 2006-2007 et 2007-2008 (réforme de 2004)', docYear: '2004 / 2006-2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 9, completedCount: 9, status: 'Terminé' },
  { classId: 'premiere', subjectId: 'anglais', series: 'Tronc commun', officialDocTitle: 'Programmes de LV anglais, enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 20, completedCount: 20, status: 'Terminé' },
  { classId: 'premiere', subjectId: 'histoire', series: 'Tronc commun', officialDocTitle: 'Programme d’histoire (classes de la 6ème à la Terminale)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 21, completedCount: 21, status: 'Terminé' },
  { classId: 'premiere', subjectId: 'geographie', series: 'Tronc commun', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 22, completedCount: 22, status: 'Terminé' },
  { classId: 'premiere', subjectId: 'physique-chimie', series: 'Séries L2, S (séparées)', officialDocTitle: 'Programme de sciences physiques des classes de Première S1-S2 et L2', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 24, completedCount: 24, status: 'Terminé' },
  { classId: 'premiere', subjectId: 'svt', series: 'Séries L2, S1, S2 (séparées)', officialDocTitle: 'Programmes de Sciences de la Vie et de la Terre du second cycle', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 28, completedCount: 28, status: 'Terminé' },
  { classId: 'premiere', subjectId: 'economie', series: 'Série L2', officialDocTitle: 'Curriculum d’économie générale, classe de Première L2', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: 'Concerne spécifiquement la série L2.', totalPlannedLessons: 25, completedCount: 25, status: 'Terminé' },

  // Terminale
  { classId: 'terminale', subjectId: 'mathematiques', series: 'Séries L, S1-S3, S2-S4 (séparées)', officialDocTitle: 'Programmes de mathématiques des classes de Terminale (L, S1-S3, S2-S4)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 20, completedCount: 20, status: 'Terminé' },
  { classId: 'terminale', subjectId: 'philosophie', series: 'Séries L, S (séparées)', officialDocTitle: 'Programme de philosophie, Terminale — transition 2006-2007 et 2007-2008', docYear: '2006-2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 17, completedCount: 17, status: 'Terminé' },
  { classId: 'terminale', subjectId: 'francais', series: 'Séries L, S', officialDocTitle: 'Nouveaux programmes de français — Enseignement secondaire général', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 15, completedCount: 15, status: 'Terminé' },
  { classId: 'terminale', subjectId: 'anglais', series: 'Tronc commun', officialDocTitle: 'Programmes de LV anglais, enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 23, completedCount: 23, status: 'Terminé' },
  { classId: 'terminale', subjectId: 'histoire', series: 'Tronc commun', officialDocTitle: 'Programme d’histoire (classes de la 6ème à la Terminale)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 19, completedCount: 19, status: 'Terminé' },
  { classId: 'terminale', subjectId: 'geographie', series: 'Tronc commun', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 18, completedCount: 18, status: 'Terminé' },
  { classId: 'terminale', subjectId: 'physique-chimie', series: 'Séries L2, S1-S2 (séparées)', officialDocTitle: 'Programme de sciences physiques des classes de Terminale S1, S2 et L2', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 28, completedCount: 28, status: 'Terminé' },
  { classId: 'terminale', subjectId: 'svt', series: 'Séries S2, S1, L2 (séparées)', officialDocTitle: 'Programmes de Sciences de la Vie et de la Terre du second cycle', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 30, completedCount: 30, status: 'Terminé' }
];

/**
 * Progression détaillée des 19 leçons de Mathématiques 6ème (programme officiel du Sénégal / Guide d'usage 6e-3e).
 */
export const LESSONS_6EME_MATHS_PLAN = [
  { order: 1, part: 'Partie 1 : Activités numériques', title: 'Nombres décimaux arithmétiques', duration: '3 h', status: 'terminée', lessonId: '6eme-maths-01-nombres-decimaux', note: 'Lot 1 Daraji rédigé' },
  { order: 2, part: 'Partie 1 : Activités numériques', title: 'Addition de deux nombres décimaux', duration: '2 h', status: 'terminée', lessonId: '6eme-maths-02-addition-decimaux', note: 'Lot 1 Daraji rédigé' },
  { order: 3, part: 'Partie 1 : Activités numériques', title: 'Soustraction de deux nombres décimaux arithmétiques', duration: '2 h', status: 'terminée', lessonId: '6eme-maths-03-soustraction-decimaux', note: 'Lot 1 Daraji rédigé' },
  { order: 4, part: 'Partie 1 : Activités numériques', title: 'Rangement des nombres décimaux arithmétiques', duration: '2 h', status: 'terminée', lessonId: '6eme-maths-04-rangement-decimaux', note: 'Lot 2 Daraji rédigé' },
  { order: 5, part: 'Partie 1 : Activités numériques', title: 'Multiplication des nombres décimaux arithmétiques', duration: '2 h', status: 'terminée', lessonId: '6eme-maths-05-multiplication-decimaux', note: 'Lot 2 Daraji rédigé' },
  { order: 6, part: 'Partie 1 : Activités numériques', title: 'Division des nombres décimaux arithmétiques', duration: '4 h', status: 'terminée', lessonId: '6eme-maths-06-division-decimaux', note: 'Lot 2 Daraji rédigé' },
  { order: 7, part: 'Partie 1 : Activités numériques', title: 'Organisation d’un calcul', duration: '4 h', status: 'terminée', lessonId: '6eme-maths-07-organisation-calcul', note: 'Lot 3 Daraji rédigé' },
  { order: 8, part: 'Partie 1 : Activités numériques', title: 'Proportionnalité', duration: '4 h', status: 'terminée', lessonId: '6eme-maths-08-proportionnalite', note: 'Lot 3 Daraji rédigé' },
  { order: 9, part: 'Partie 1 : Activités numériques', title: 'Nombres décimaux relatifs', duration: '8 h', status: 'terminée', lessonId: '6eme-maths-09-nombres-relatifs', note: 'Lot 3 Daraji rédigé' },
  { order: 10, part: 'Partie 1 : Activités numériques', title: 'Repérage', duration: '4 h', status: 'terminée', lessonId: '6eme-maths-10-reperage', note: 'Lot 4 rédigé (classement Partie 1 vs Géométrie à vérifier)' },
  { order: 11, part: 'Partie 2 : Activités géométriques', title: 'Introduction à la géométrie', duration: '10 h', status: 'terminée', lessonId: '6eme-maths-11-intro-geometrie', note: 'Lot 4 Daraji rédigé' },
  { order: 12, part: 'Partie 2 : Activités géométriques', title: 'Le cercle', duration: '6 h', status: 'terminée', lessonId: '6eme-maths-12-cercle', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/mathematiques/le-cercle-6e, 2026-12-05)' },
  { order: 13, part: 'Partie 2 : Activités géométriques', title: 'Droites perpendiculaires et droites parallèles', duration: '8 h', status: 'terminée', lessonId: '6eme-maths-13-droites-perp-para', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/mathematiques/droites-perpendiculaires-et-droites-parall%C3%A8les-6e, 2026-12-05)' },
  { order: 14, part: 'Partie 2 : Activités géométriques', title: 'Symétrie orthogonale par rapport à une droite', duration: '8 h', status: 'terminée', lessonId: '6eme-maths-14-symetrie-orthogonale', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/mathematiques/sym%C3%A9trie-orthogonale-par-rapport-%C3%A0-une-droite-donn%C3%A9e-6e, 2026-12-05)' },
  { order: 15, part: 'Partie 2 : Activités géométriques', title: 'Les angles', duration: '8 h', status: 'terminée', lessonId: '6eme-maths-15-les-angles', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/mathematiques/les-angles-6e, 2026-12-05)' },
  { order: 16, part: 'Partie 2 : Activités géométriques', title: 'Les polygones', duration: '12 h', status: 'terminée', lessonId: '6eme-maths-16-polygones', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 17, part: 'Partie 2 : Activités géométriques', title: 'Les aires', duration: '4 h', status: 'terminée', lessonId: '6eme-maths-17-les-aires', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 18, part: 'Partie 2 : Activités géométriques', title: 'La géométrie dans l’espace', duration: '10 h', status: 'terminée', lessonId: '6eme-maths-18-geometrie-espace', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 19, part: 'Partie 2 : Activités géométriques', title: 'Repérage sur la sphère', duration: '4 h', status: 'terminée', lessonId: '6eme-maths-19-reperage-sphere', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 6e absente, 2026-12-05)' }
];

/**
 * Progression détaillée des 12 leçons de Français 6ème (programme officiel du Sénégal / IA Thiès 2017-2018).
 */
export const LESSONS_6EME_FRANCAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Communiquer, lire et écrire', title: 'Communiquer : la situation de communication et les registres de langue', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-01-communication-registres', note: 'Lot 1 Daraji rédigé' },
  { order: 2, part: 'Partie 1 : Communiquer, lire et écrire', title: 'Le conte et le récit merveilleux', duration: '12 h', status: 'terminée', lessonId: '6eme-fr-02-conte-merveilleux', note: 'Lot 1 Daraji rédigé' },
  { order: 3, part: 'Partie 1 : Communiquer, lire et écrire', title: 'Raconter : le texte narratif', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-03-texte-narratif', note: 'Enrichi (programme officiel du Sénégal / IA Thiès — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 4, part: 'Partie 1 : Communiquer, lire et écrire', title: 'Décrire un lieu, un personnage, une image', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-04-description-image', note: 'Lot 2 Daraji rédigé' },
  { order: 5, part: 'Partie 1 : Communiquer, lire et écrire', title: 'La lettre personnelle', duration: '11 h 30', status: 'terminée', lessonId: '6eme-fr-05-lettre-personnelle', note: 'Enrichi (programme officiel du Sénégal / IA Thiès — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 6, part: 'Partie 2 : Poésie, fables et théâtre', title: 'Découvrir la poésie', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-06-decouvrir-poesie', note: 'Enrichi (programme officiel du Sénégal / IA Thiès — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 7, part: 'Partie 2 : Poésie, fables et théâtre', title: 'Fables, proverbes, devinettes et premières scènes de théâtre', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-07-fables-theatre', note: 'Lot 3 Daraji rédigé' },
  { order: 8, part: 'Partie 3 : Étude de la langue', title: 'La phrase simple et le groupe nominal', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-08-phrase-groupe-nominal', note: 'Enrichi (programme officiel du Sénégal / IA Thiès — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 9, part: 'Partie 3 : Étude de la langue', title: 'Le verbe et ses compléments, relier les phrases', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-09-verbe-complements', note: 'Enrichi (programme officiel du Sénégal / IA Thiès — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 10, part: 'Partie 3 : Étude de la langue', title: 'Conjuguer : groupes, modes et temps', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-10-conjugaison-temps', note: 'Enrichi (programme officiel du Sénégal / IA Thiès — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 11, part: 'Partie 3 : Étude de la langue', title: 'Écrire sans fautes : accords, accents, ponctuation, homophones', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-11-orthographe-accords', note: 'Enrichi (programme officiel du Sénégal / IA Thiès — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 12, part: 'Partie 3 : Étude de la langue', title: 'Le mot : formation, sens et dictionnaire', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-12-formation-sens-mot', note: 'Enrichi (programme officiel du Sénégal / IA Thiès — fiche Sunudaara 6e absente, 2026-12-05)' }
];

/**
 * Progression détaillée des 12 leçons de SVT 6ème (Programme CEM 2008).
 */
export const LESSONS_6EME_SVT_PLAN = [
  { order: 1, part: 'Thème 1 — L’environnement', title: 'Les composantes de l’environnement', duration: '4 h', status: 'terminée', lessonId: '6eme-svt-01-composantes-environnement', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/node/497, 2026-12-05)' },
  { order: 2, part: 'Thème 1 — L’environnement', title: 'Classification et répartition des êtres vivants', duration: '4 h', status: 'terminée', lessonId: '6eme-svt-02-classification-repartition', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/svt/classification-et-r%C3%A9partition-des-%C3%AAtres-vivants-6e, 2026-12-05)' },
  { order: 3, part: 'Thème 1 — L’environnement', title: 'Les relations dans l’environnement', duration: '6 h', status: 'terminée', lessonId: '6eme-svt-03-relations-environnement', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/svt/les-relations-dans-lenvironnement-6e, 2026-12-05)' },
  { order: 4, part: 'Thème 2 — La production d’aliments', title: 'La production d’aliments par les végétaux chlorophylliens', duration: '6 h', status: 'terminée', lessonId: '6eme-svt-04-vegetaux-chlorophylliens', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/svt/la-production-daliments-par-les-v%C3%A9g%C3%A9taux-chlorophylliens-6e, 2026-12-05)' },
  { order: 5, part: 'Thème 2 — La production d’aliments', title: 'L’amélioration de la production d’aliments par les animaux et les végétaux', duration: '4 h', status: 'terminée', lessonId: '6eme-svt-05-amelioration-production', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/svt/lam%C3%A9lioration-de-la-production-daliments-par-les-animaux-et-les-v%C3%A9g%C3%A9taux-6e, 2026-12-05)' },
  { order: 6, part: 'Thème 3 — Le déplacement', title: 'Déplacement chez les animaux : adaptation aux différents milieux', duration: '10 h', status: 'terminée', lessonId: '6eme-svt-06-deplacement-animaux', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/node/502, 2026-12-05)' },
  { order: 7, part: 'Thème 4 — La reproduction', title: 'Introduction aux notions de cellule et de division cellulaire', duration: '4 h', status: 'terminée', lessonId: '6eme-svt-07-cellule-division', note: 'Enrichi (programme officiel du Sénégal / CEM 2008 — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 8, part: 'Thème 4 — La reproduction', title: 'Comment obtenir une nouvelle plante ?', duration: '8 h', status: 'terminée', lessonId: '6eme-svt-08-nouvelle-plante', note: 'Enrichi (programme officiel du Sénégal / CEM 2008 — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 9, part: 'Thème 5 — Agressions contre l’Homme', title: 'Le paludisme', duration: '4 h', status: 'terminée', lessonId: '6eme-svt-09-paludisme', note: 'Enrichi (programme officiel du Sénégal / CEM 2008 — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 10, part: 'Thème 5 — Agressions contre l’Homme', title: 'L’ascaridiase', duration: '2 h', status: 'terminée', lessonId: '6eme-svt-10-ascaridiase', note: 'Enrichi (programme officiel du Sénégal / CEM 2008 — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 11, part: 'Thème 5 — Agressions contre l’Homme', title: 'Le choléra', duration: '2 h', status: 'terminée', lessonId: '6eme-svt-11-cholera', note: 'Enrichi (programme officiel du Sénégal / CEM 2008 — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 12, part: 'Thème 6 — Les paysages', title: 'Les éléments du paysage et la diversité des paysages', duration: '8 h', status: 'terminée', lessonId: '6eme-svt-12-paysages', note: 'Enrichi (programme officiel du Sénégal / CEM 2008 — fiche Sunudaara 6e absente, 2026-12-05)' }
];

/**
 * Progression détaillée des 16 leçons d’Anglais 6ème (Programme LV Anglais 2003).
 */
export const LESSONS_6EME_ANGLAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Se présenter et vivre à l’école', title: 'Hello ! Salutations, présentations et alphabet', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-01-hello-salutations', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 2, part: 'Partie 1 : Se présenter et vivre à l’école', title: 'À l’école : ma salle de classe', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-02-classroom', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 3, part: 'Partie 1 : Se présenter et vivre à l’école', title: 'Qui suis-je ? Nombres, adresse, téléphone et nationalité', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-03-numbers-nationality', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 4, part: 'Partie 1 : Se présenter et vivre à l’école', title: 'Les métiers : que font-ils ?', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-04-jobs', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 5, part: 'Partie 1 : Se présenter et vivre à l’école', title: 'L’heure, les jours, les mois et les dates', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-05-time-dates', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 6, part: 'Partie 2 : Famille, maison et vie quotidienne', title: 'Ma famille', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-06-family', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 7, part: 'Partie 2 : Famille, maison et vie quotidienne', title: 'Ma maison : pièces et meubles', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-07-house', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 8, part: 'Partie 2 : Famille, maison et vie quotidienne', title: 'Repas, boissons et goûts : I like…', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-08-food-likes', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 9, part: 'Partie 2 : Famille, maison et vie quotidienne', title: 'Ma journée : les habitudes', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-09-daily-routine', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 10, part: 'Partie 2 : Famille, maison et vie quotidienne', title: 'Décrire les gens : le corps et les vêtements', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-10-people-clothes', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 11, part: 'Partie 3 : Temps, santé et actions en cours', title: 'Que fais-tu ? Le présent continu', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-11-present-continuous', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 12, part: 'Partie 3 : Temps, santé et actions en cours', title: 'Faire des achats au marché', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-12-market', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 13, part: 'Partie 3 : Temps, santé et actions en cours', title: 'Le temps qu’il fait et les saisons', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-13-weather-seasons', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 14, part: 'Partie 3 : Temps, santé et actions en cours', title: 'La santé : can, must et may', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-14-health-modals', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 15, part: 'Partie 4 : Passé et avenir', title: 'Le week-end dernier : le prétérit simple', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-15-past-simple', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' },
  { order: 16, part: 'Partie 4 : Passé et avenir', title: 'Projets et fêtes : going to et mots de liaison', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-16-future-projects', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 6e absente, 2026-12-05)' }
];

/**
 * Progression détaillée des 22 leçons d’Histoire 6ème (Guide d'usage oct. 2012).
 */
export const LESSONS_6EME_HISTOIRE_PLAN = [
  { order: 1, part: 'Partie 1 : Civilisations préhistoriques', title: 'Introduction à l’étude de l’histoire', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-01-intro-histoire', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/introduction-%C3%A0-l%C3%A9tude-de-lhistoire-6e, 2026-12-05)' },
  { order: 2, part: 'Partie 1 : Civilisations préhistoriques', title: 'La préhistoire : les grandes divisions', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-02-prehistoire-divisions', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/la-pr%C3%A9histoire-les-grandes-divisions-6e, 2026-12-05)' },
  { order: 3, part: 'Partie 1 : Civilisations préhistoriques', title: 'La préhistoire africaine : Paléolithique et Néolithique', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-03-prehistoire-africaine', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/la-pr%C3%A9histoire-africaine-6e, 2026-12-05)' },
  { order: 4, part: 'Partie 1 : Civilisations préhistoriques', title: 'Préhistoire et protohistoire au Sénégal', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-04-prehistoire-senegal', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/pr%C3%A9histoire-et-protohistoire-au-s%C3%A9n%C3%A9gal-6e, 2026-12-05)' },
  { order: 5, part: 'Partie 1 : Civilisations préhistoriques', title: 'Visite de sites préhistoriques, de musées (activité)', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-05-visite-sites-musees', note: 'Enrichi (Guide MEN 2012 — activité complémentaire, 2026-12-05)' },
  { order: 6, part: 'Partie 2 : Civilisations antiques africaines', title: 'L’Égypte pharaonique : le pays, les hommes, les périodes', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-06-egypte-pharaonique', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/l%C3%A9gypte-pharaonique-le-pays-les-hommes-les-grandes-p%C3%A9riodes-de-lhistoire-6e, 2026-12-05)' },
  { order: 7, part: 'Partie 2 : Civilisations antiques africaines', title: 'La civilisation égyptienne', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-07-civilisation-egyptienne', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/la-civilisation-%C3%A9gyptienne-6e, 2026-12-05)' },
  { order: 8, part: 'Partie 2 : Civilisations antiques africaines', title: 'La Nubie antique', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-08-nubie', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/la-nubie-antique-6e, 2026-12-05)' },
  { order: 9, part: 'Partie 2 : Civilisations antiques africaines', title: 'L’Éthiopie antique', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-09-ethiopie', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/l%C3%A9thiopie-antique-6e, 2026-12-05)' },
  { order: 10, part: 'Partie 2 : Civilisations antiques africaines', title: 'Relations entre l’Afrique du Nord-Est et l’Afrique intérieure', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-10-relations-afrique', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/les-relations-entre-lafrique-du-nord-est-et-lafrique-int%C3%A9rieur-6e, 2026-12-05)' },
  { order: 11, part: 'Partie 2 : Civilisations antiques africaines', title: 'La civilisation carthaginoise', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-11-carthage', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/la-civilisation-carthaginoise-6e, 2026-12-05)' },
  { order: 12, part: 'Partie 2 : Civilisations antiques africaines', title: 'Exploitation d’images et de textes (activité)', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-12-exploitation-docs', note: 'Enrichi (Guide MEN 2012 — activité complémentaire, 2026-12-05)' },
  { order: 13, part: 'Partie 3 : Civilisations antiques de l’Asie', title: 'La Mésopotamie : cadre et civilisation', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-13-mesopotamie', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/la-m%C3%A9sopotamie-le-pays-les-hommes-les-grandes-p%C3%A9riodes-de-lhistoire-6e, 2026-12-05)' },
  { order: 14, part: 'Partie 3 : Civilisations antiques de l’Asie', title: 'La Palestine : cadre et civilisation', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-14-palestine', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/la-palestine-6e, 2026-12-05)' },
  { order: 15, part: 'Partie 3 : Civilisations antiques de l’Asie', title: 'Enquête sur le foyer des religions monothéistes (activité)', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-hist-15-enquete-monotheisme', note: 'Enrichi (Guide MEN 2012 — activité complémentaire, 2026-12-05)' },
  { order: 16, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'La Grèce : le pays, les hommes, les grandes périodes', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-16-grece-pays-periodes', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/la-gr%C3%A8ce-le-pays-les-hommes-les-grandes-p%C3%A9riodes-de-lhistoire-6e, 2026-12-05)' },
  { order: 17, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'Les civilisations grecques', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-17-civilisations-grecques', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/les-civilisations-grecques-6e, 2026-12-05)' },
  { order: 18, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'Rome, de la cité à l’Empire', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-18-rome-empire', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/rome-de-la-cit%C3%A9-%C3%A0-lempire-6e, 2026-12-05)' },
  { order: 19, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'La civilisation romaine et son évolution', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-19-civilisation-romaine', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/la-civilisation-romaine-et-son-%C3%A9volution-6e, 2026-12-05)' },
  { order: 20, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'Le christianisme et son expansion dans le monde romain', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-20-christianisme', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/le-christianisme-et-son-expansion-dans-le-monde-romain-6e, 2026-12-05)' },
  { order: 21, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'Conclusion : les grandes invasions en Europe et en Afrique', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-21-grandes-invasions', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/histo-geo/les-grandes-invasions-en-europe-et-en-afrique-6e, 2026-12-05)' },
  { order: 22, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'Exposé sur des thèmes choisis (activité)', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-22-expose-methodologie', note: 'Enrichi (Guide MEN 2012 — activité complémentaire, 2026-12-05)' }
];

/**
 * Progression détaillée des 39 leçons de Géographie 6ème (6 régions du Sénégal).
 */
export const LESSONS_6EME_GEO_PLAN = INITIAL_LESSONS.filter((l) => l.classId === '6eme' && l.subjectId === 'geographie').map((l, idx) => ({
  order: idx + 1,
  part: l.part,
  title: l.title,
  duration: l.duration,
  status: 'terminée',
  lessonId: l.id,
  note: 'Rédigé'
}));

/**
 * Progression détaillée des 12 leçons de Mathématiques 5ème (Guide d'usage sept. 2012).
 */
export const LESSONS_5EME_MATHS_PLAN = [
  { order: 1, part: 'Partie 1 : Activités numériques', title: 'Puissances dans D', duration: '4 h', status: 'terminée', lessonId: '5eme-maths-01-puissances', note: 'Lot 1 5ème rédigé' },
  { order: 2, part: 'Partie 1 : Activités numériques', title: 'Multiples et diviseurs', duration: '10 h', status: 'terminée', lessonId: '5eme-maths-02-multiples-diviseurs', note: 'Lot 1 5ème rédigé' },
  { order: 3, part: 'Partie 1 : Activités numériques', title: 'Les fractions', duration: '8 h', status: 'terminée', lessonId: '5eme-maths-03-fractions', note: 'Lot 1 5ème rédigé' },
  { order: 4, part: 'Partie 1 : Activités numériques', title: 'La proportionnalité', duration: '8 h', status: 'terminée', lessonId: '5eme-maths-04-proportionnalite', note: 'Lot 2 5ème rédigé' },
  { order: 5, part: 'Partie 1 : Activités numériques', title: 'Nombres décimaux relatifs', duration: '10 h', status: 'terminée', lessonId: '5eme-maths-05-relatifs', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/mathematiques/les-nombres-d%C3%A9cimaux-relatifs-5e, 2026-12-05)' },
  { order: 6, part: 'Partie 1 : Activités numériques', title: 'Représentation graphique d’un tableau de correspondance', duration: '4 h', status: 'terminée', lessonId: '5eme-maths-06-graphiques', note: 'Lot 2 5ème rédigé' },
  { order: 7, part: 'Partie 2 : Activités géométriques', title: 'Symétrie centrale', duration: '12 h', status: 'terminée', lessonId: '5eme-maths-07-symetrie-centrale', note: 'Lot 3 5ème rédigé' },
  { order: 8, part: 'Partie 2 : Activités géométriques', title: 'Les angles', duration: '8 h', status: 'terminée', lessonId: '5eme-maths-08-angles', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/mathematiques/les-angles-5e, 2026-12-05)' },
  { order: 9, part: 'Partie 2 : Activités géométriques', title: 'Les parallélogrammes', duration: '8 h', status: 'terminée', lessonId: '5eme-maths-09-parallelogrammes', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/mathematiques/le-quadrilat%C3%A8re-5e, 2026-12-05)' },
  { order: 10, part: 'Partie 2 : Activités géométriques', title: 'Les triangles', duration: '12 h', status: 'terminée', lessonId: '5eme-maths-10-triangles', note: 'Lot 4 5ème rédigé' },
  { order: 11, part: 'Partie 2 : Activités géométriques', title: 'Les autres quadrilatères', duration: '10 h', status: 'terminée', lessonId: '5eme-maths-11-autres-quadrilateres', note: 'Lot 4 5ème rédigé' },
  { order: 12, part: 'Partie 2 : Activités géométriques', title: 'La géométrie dans l’espace', duration: '7 h', status: 'terminée', lessonId: '5eme-maths-12-geometrie-espace', note: 'Lot 4 5ème rédigé' }
];

/**
 * Progression détaillée des 12 leçons de Français 5ème (programme officiel du Sénégal / IA Thiès 2017-2018).
 */
export const LESSONS_5EME_FRANCAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Lecture et expression', title: 'Le théâtre et la comédie', duration: '10 h', status: 'terminée', lessonId: '5eme-fr-01-theatre-comedie', note: 'Lot 1 5ème rédigé' },
  { order: 2, part: 'Partie 1 : Lecture et expression', title: 'L’épopée, les mythes et les légendes', duration: '10 h', status: 'terminée', lessonId: '5eme-fr-02-epopee-mythes', note: 'Lot 1 5ème rédigé' },
  { order: 3, part: 'Partie 1 : Lecture et expression', title: 'Le texte descriptif : le portrait et la description de lieu', duration: '8 h', status: 'terminée', lessonId: '5eme-fr-03-texte-descriptif', note: 'Lot 1 5ème rédigé' },
  { order: 4, part: 'Partie 1 : Lecture et expression', title: 'Raconter et faire parler les personnages : le récit et le dialogue', duration: '8 h', status: 'terminée', lessonId: '5eme-fr-04-recit-dialogue', note: 'Lot 2 5ème rédigé' },
  { order: 5, part: 'Partie 1 : Lecture et expression', title: 'La lettre et les messages courts', duration: '6 h', status: 'terminée', lessonId: '5eme-fr-05-lettre-messages', note: 'Lot 2 5ème rédigé' },
  { order: 6, part: 'Partie 1 : Lecture et expression', title: 'S’informer, présenter, débattre', duration: '6 h', status: 'terminée', lessonId: '5eme-fr-06-informer-debattre', note: 'Lot 2 5ème rédigé' },
  { order: 7, part: 'Partie 2 : Étude de la langue', title: 'Le groupe nominal', duration: '6 h', status: 'terminée', lessonId: '5eme-fr-07-groupe-nominal', note: 'Lot 3 5ème rédigé' },
  { order: 8, part: 'Partie 2 : Étude de la langue', title: 'Le verbe dans la phrase', duration: '6 h', status: 'terminée', lessonId: '5eme-fr-08-verbe-phrase', note: 'Lot 3 5ème rédigé' },
  { order: 9, part: 'Partie 2 : Étude de la langue', title: 'La phrase complexe', duration: '6 h', status: 'terminée', lessonId: '5eme-fr-09-phrase-complexe', note: 'Lot 3 5ème rédigé' },
  { order: 10, part: 'Partie 2 : Étude de la langue', title: 'Conjuguer : formes et valeurs des temps', duration: '8 h', status: 'terminée', lessonId: '5eme-fr-10-conjuguer', note: 'Lot 4 5ème rédigé' },
  { order: 11, part: 'Partie 2 : Étude de la langue', title: 'Écrire sans fautes : accords particuliers et homophones', duration: '6 h', status: 'terminée', lessonId: '5eme-fr-11-ecrire-sans-fautes', note: 'Lot 4 5ème rédigé' },
  { order: 12, part: 'Partie 2 : Étude de la langue', title: 'Les mots et le style', duration: '6 h', status: 'terminée', lessonId: '5eme-fr-12-mots-style', note: 'Lot 4 5ème rédigé' }
];

/**
 * Progression détaillée des 16 leçons d'Anglais 5ème (programme officiel du Sénégal / IA Thiès 2017-2018).
 */
export const LESSONS_5EME_ANGLAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Se présenter et parler du quotidien', title: 'Back to school: me, my friends and questions', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-01-back-to-school', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Se présenter et parler du quotidien', title: 'Everyday activities: present simple or present continuous?', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-02-everyday-activities', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Se présenter et parler du quotidien', title: 'Food and drink: how much, how many?', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-03-food-and-drink', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Règles, avenir et santé', title: 'School rules: must, mustn’t, have to', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-04-school-rules', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Règles, avenir et santé', title: 'Talking about the future: will, going to, present continuous', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-05-talking-about-future', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Règles, avenir et santé', title: 'Health and the body: giving advice', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-06-health-and-body', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : Loisirs, objets et métiers', title: 'Sports, leisure and hobbies', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-07-sports-leisure', note: 'Enrichi (programme officiel du Sénégal / programme LV Anglais — fiche Sunudaara 5e absente, 2026-12-05)' },
  { order: 8, part: 'Partie 3 : Loisirs, objets et métiers', title: 'Whose is it? Talking about ownership', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-08-ownership', note: 'Enrichi (programme officiel du Sénégal / programme LV Anglais — fiche Sunudaara 5e absente, 2026-12-05)' },
  { order: 9, part: 'Partie 3 : Loisirs, objets et métiers', title: 'Jobs and how things are made: the passive (initiation)', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-09-jobs-passive', note: 'Rédigé' },
  { order: 10, part: 'Partie 4 : Raconter et comparer', title: 'Have you ever…? The present perfect', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-10-present-perfect', note: 'Rédigé' },
  { order: 11, part: 'Partie 4 : Raconter et comparer', title: 'Telling a story: the simple past and the past continuous', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-11-telling-a-story', note: 'Rédigé' },
  { order: 12, part: 'Partie 4 : Raconter et comparer', title: 'Village and town: comparing', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-12-village-town', note: 'Enrichi (programme officiel du Sénégal / programme LV Anglais — fiche Sunudaara 5e absente, 2026-12-05)' },
  { order: 13, part: 'Partie 5 : Se déplacer, décrire et rapporter', title: 'Getting around: times, timetables and directions', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-13-getting-around', note: 'Rédigé' },
  { order: 14, part: 'Partie 5 : Se déplacer, décrire et rapporter', title: 'Describing people and places: who, that and the senses', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-14-describing-people', note: 'Enrichi (programme officiel du Sénégal / programme LV Anglais — fiche Sunudaara 5e absente, 2026-12-05)' },
  { order: 15, part: 'Partie 5 : Se déplacer, décrire et rapporter', title: 'If it rains…: the first conditional and asking people to do things', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-15-first-conditional', note: 'Rédigé' },
  { order: 16, part: 'Partie 5 : Se déplacer, décrire et rapporter', title: 'Reporting what people say (initiation)', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-16-reporting-speech', note: 'Rédigé' }
];

/**
 * Progression détaillée des 12 leçons de SVT 5ème (Programme 2008 / ADEM).
 */
export const LESSONS_5EME_SVT_PLAN = [
  { order: 1, part: 'Partie 1 : Thème I — L’environnement', title: 'Le cadre de vie', duration: '6 h', status: 'terminée', lessonId: '5eme-svt-01-cadre-de-vie', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Thème I — L’environnement', title: 'Les pollutions et leurs conséquences', duration: '2 h', status: 'terminée', lessonId: '5eme-svt-02-pollutions', note: 'Rédigé' },
  { order: 3, part: 'Partie 2 : Thème II — La fonction de nutrition', title: 'L’alimentation chez les animaux : adaptation aux différents régimes alimentaires', duration: '8 h', status: 'terminée', lessonId: '5eme-svt-03-regimes-alimentaires', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Thème II — La fonction de nutrition', title: 'Les besoins de l’organisme et conséquences d’une mauvaise alimentation chez l’espèce humaine', duration: '10 h', status: 'terminée', lessonId: '5eme-svt-04-besoins-alimentation-humaine', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Thème II — La fonction de nutrition', title: 'La respiration chez les animaux : adaptation aux différents milieux', duration: '4 h', status: 'terminée', lessonId: '5eme-svt-05-respiration-animaux', note: 'Rédigé' },
  { order: 6, part: 'Partie 3 : Thème III — La fonction de reproduction', title: 'La reproduction chez les animaux', duration: '8 h', status: 'terminée', lessonId: '5eme-svt-06-reproduction-animaux', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : Thème III — La fonction de reproduction', title: 'La reproduction chez les plantes à fleurs', duration: '6 h', status: 'terminée', lessonId: '5eme-svt-07-reproduction-plantes-fleurs', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Thème III — La fonction de reproduction', title: 'La reproduction chez les plantes sans fleurs', duration: '2 h', status: 'terminée', lessonId: '5eme-svt-08-reproduction-plantes-sans-fleurs', note: 'Rédigé' },
  { order: 9, part: 'Partie 4 : Thème IV — Les sols', title: 'Les sols', duration: '4 h', status: 'terminée', lessonId: '5eme-svt-09-les-sols', note: 'Rédigé' },
  { order: 10, part: 'Partie 4 : Thème IV — Les sols', title: 'La genèse et l’évolution des sols', duration: '4 h', status: 'terminée', lessonId: '5eme-svt-10-genese-evolution-sols', note: 'Rédigé' },
  { order: 11, part: 'Partie 5 : Thème V — Les roches sédimentaires', title: 'Origine des roches sédimentaires', duration: '6 h', status: 'terminée', lessonId: '5eme-svt-11-origine-roches-sedimentaires', note: 'Rédigé' },
  { order: 12, part: 'Partie 5 : Thème V — Les roches sédimentaires', title: 'Importance et gestion des roches sédimentaires', duration: '2 h', status: 'terminée', lessonId: '5eme-svt-12-importance-roches-sedimentaires', note: 'Rédigé' }
];

/**
 * Progression détaillée des 22 leçons d'Histoire 5ème (Guide d'usage oct. 2012).
 */
export const LESSONS_5EME_HISTOIRE_PLAN = [
  { order: 1, part: 'Partie 1 : La civilisation musulmane', title: 'Introduction : le monde à la fin du VIe siècle', duration: '1 h', status: 'terminée', lessonId: '5eme-hist-01-monde-fin-vie-siecle', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : La civilisation musulmane', title: 'Naissance de l’islam : Arabie préislamique, Mohamed, le Coran', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-02-naissance-islam', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : La civilisation musulmane', title: 'L’expansion musulmane : étapes, organisation, structures sociopolitiques', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-03-expansion-musulmane', note: 'Rédigé' },
  { order: 4, part: 'Partie 1 : La civilisation musulmane', title: 'Vie politico-religieuse, économique et culturelle', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-04-civilisation-musulmane', note: 'Rédigé' },
  { order: 5, part: 'Partie 1 : La civilisation musulmane', title: 'Enquête sur les chefs religieux de la localité (activité complémentaire)', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-05-enquete-chefs-religieux', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Les civilisations de l’Afrique occidentale', title: 'L’empire du Ghana', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-06-empire-ghana', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Les civilisations de l’Afrique occidentale', title: 'Le mouvement almoravide', duration: '1 h', status: 'terminée', lessonId: '5eme-hist-07-mouvement-almoravide', note: 'Rédigé' },
  { order: 8, part: 'Partie 2 : Les civilisations de l’Afrique occidentale', title: 'L’empire du Mali', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-08-empire-mali', note: 'Rédigé' },
  { order: 9, part: 'Partie 2 : Les civilisations de l’Afrique occidentale', title: 'L’empire sonrhaï', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-09-empire-sonrhai', note: 'Rédigé' },
  { order: 10, part: 'Partie 2 : Les civilisations de l’Afrique occidentale', title: 'Les royaumes mossis', duration: '1 h', status: 'terminée', lessonId: '5eme-hist-10-royaumes-mossis', note: 'Rédigé' },
  { order: 11, part: 'Partie 2 : Les civilisations de l’Afrique occidentale', title: 'Les royaumes du golfe de Guinée (cités yoroubas, Bénin)', duration: '1 h', status: 'terminée', lessonId: '5eme-hist-11-royaumes-golfe-guinee', note: 'Rédigé' },
  { order: 12, part: 'Partie 2 : Les civilisations de l’Afrique occidentale', title: 'Dossier documentaire sur le commerce transsaharien (activité complémentaire)', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-12-dossier-commerce-transsaharien', note: 'Rédigé' },
  { order: 13, part: 'Partie 3 : La Sénégambie du XIe au XVIe siècle', title: 'Présentation : cadre géographique, peuplement, découpage', duration: '1 h', status: 'terminée', lessonId: '5eme-hist-13-senegambie-presentation', note: 'Rédigé' },
  { order: 14, part: 'Partie 3 : La Sénégambie du XIe au XVIe siècle', title: 'Le Tekrour et le Fouta', duration: '1 h', status: 'terminée', lessonId: '5eme-hist-14-tekrour-fouta', note: 'Rédigé' },
  { order: 15, part: 'Partie 3 : La Sénégambie du XIe au XVIe siècle', title: 'L’empire du Jolof', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-15-empire-jolof', note: 'Rédigé' },
  { order: 16, part: 'Partie 3 : La Sénégambie du XIe au XVIe siècle', title: 'L’empire du Gaabu', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-16-empire-gaabu', note: 'Rédigé' },
  { order: 17, part: 'Partie 3 : La Sénégambie du XIe au XVIe siècle', title: 'Synthèse : unité et diversité des civilisations de l’Afrique occidentale', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-17-synthese-afrique-occidentale', note: 'Rédigé' },
  { order: 18, part: 'Partie 4 : L’Europe et l’Amérique du Xe au XVIe siècle', title: 'Le système féodal en Europe', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-18-systeme-feodal', note: 'Rédigé' },
  { order: 19, part: 'Partie 4 : L’Europe et l’Amérique du Xe au XVIe siècle', title: 'Humanisme et Renaissance en Europe', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-19-humanisme-renaissance', note: 'Rédigé' },
  { order: 20, part: 'Partie 4 : L’Europe et l’Amérique du Xe au XVIe siècle', title: 'L’Amérique : les civilisations précolombiennes', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-20-amerique-precolombienne', note: 'Rédigé' },
  { order: 21, part: 'Partie 4 : L’Europe et l’Amérique du Xe au XVIe siècle', title: 'Les grands voyages de découvertes', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-21-grands-voyages', note: 'Rédigé' },
  { order: 22, part: 'Partie 4 : L’Europe et l’Amérique du Xe au XVIe siècle', title: 'Construction d’une frise chronologique (activité complémentaire)', duration: '2 h', status: 'terminée', lessonId: '5eme-hist-22-frise-chronologique', note: 'Rédigé' }
];

/**
 * Progression détaillée des 26 leçons de Géographie 5ème (Étude du Sénégal, CNHG 2004).
 */
export const LESSONS_5EME_GEO_PLAN = [
  { order: 1, part: 'Partie 1 : Introduction', title: 'Étude de situation : localisation et carte du Sénégal', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-01-localisation-carte-senegal', note: 'Rédigé' },
  { order: 2, part: 'Partie 2 : Chapitre I — Les aspects physiques', title: 'La structure géologique', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-02-structure-geologique', note: 'Rédigé' },
  { order: 3, part: 'Partie 2 : Chapitre I — Les aspects physiques', title: 'Le relief', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-03-relief', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Chapitre I — Les aspects physiques', title: 'Le climat', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-04-climat', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Chapitre I — Les aspects physiques', title: 'Sols et végétation', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-05-sols-vegetation', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Chapitre I — Les aspects physiques', title: 'L’hydrographie', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-06-hydrographie', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Chapitre I — Les aspects physiques', title: 'Les écosystèmes', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-07-ecosystemes', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Chapitre II — Les aspects humains', title: 'Mise en place du peuplement, composition, peuples, langues et religions', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-08-peuplement-langues-religions', note: 'Rédigé' },
  { order: 9, part: 'Partie 3 : Chapitre II — Les aspects humains', title: 'L’accroissement de la population', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-09-accroissement-population', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : Chapitre II — Les aspects humains', title: 'Les structures de la population', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-10-structures-population', note: 'Rédigé' },
  { order: 11, part: 'Partie 3 : Chapitre II — Les aspects humains', title: 'La répartition géographique de la population', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-11-repartition-population', note: 'Rédigé' },
  { order: 12, part: 'Partie 3 : Chapitre II — Les aspects humains', title: 'La mobilité de la population', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-12-mobilite-population', note: 'Rédigé' },
  { order: 13, part: 'Partie 3 : Chapitre II — Les aspects humains', title: 'Les villes', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-13-les-villes', note: 'Rédigé' },
  { order: 14, part: 'Partie 4 : Chapitre III — Les aspects économiques', title: 'L’agriculture', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-14-agriculture', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 5e absente, 2026-12-05)' },
  { order: 15, part: 'Partie 4 : Chapitre III — Les aspects économiques', title: 'L’élevage', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-15-elevage', note: 'Rédigé' },
  { order: 16, part: 'Partie 4 : Chapitre III — Les aspects économiques', title: 'La pêche', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-16-peche', note: 'Rédigé' },
  { order: 17, part: 'Partie 4 : Chapitre III — Les aspects économiques', title: 'Artisanat et industrie', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-17-artisanat-industrie', note: 'Rédigé' },
  { order: 18, part: 'Partie 4 : Chapitre III — Les aspects économiques', title: 'Le tourisme', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-18-tourisme', note: 'Rédigé' },
  { order: 19, part: 'Partie 4 : Chapitre III — Les aspects économiques', title: 'Transports et commerce intérieur', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-19-transports-commerce-interieur', note: 'Rédigé' },
  { order: 20, part: 'Partie 4 : Chapitre III — Les aspects économiques', title: 'Les échanges extérieurs', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-20-echanges-exterieurs', note: 'Rédigé' },
  { order: 21, part: 'Partie 5 : Chapitre IV — Synthèse', title: 'La jeunesse de la population : fardeau ou potentialité ?', duration: '2 h', status: 'terminée', lessonId: '5eme-geo-21-jeunesse-population', note: 'Rédigé' },
  { order: 22, part: 'Partie 5 : Chapitre IV — Synthèse', title: 'Les relations villes-campagnes', duration: '2 h', status: 'terminée', lessonId: '5eme-geo-22-relations-villes-campagnes', note: 'Rédigé' },
  { order: 23, part: 'Partie 5 : Chapitre IV — Synthèse', title: 'Les disparités régionales', duration: '2 h', status: 'terminée', lessonId: '5eme-geo-23-disparites-regionales', note: 'Rédigé' },
  { order: 24, part: 'Partie 5 : Chapitre IV — Synthèse', title: 'Régionalisation et développement communautaire', duration: '2 h', status: 'terminée', lessonId: '5eme-geo-24-regionalisation-developpement', note: 'Rédigé' },
  { order: 25, part: 'Partie 5 : Chapitre IV — Synthèse', title: 'Les problèmes d’environnement et de protection de la nature', duration: '2 h', status: 'terminée', lessonId: '5eme-geo-25-environnement-protection', note: 'Rédigé' },
  { order: 26, part: 'Partie 5 : Chapitre IV — Synthèse', title: 'Le Sénégal dans l’Afrique et dans le monde', duration: '2 h', status: 'terminée', lessonId: '5eme-geo-26-senegal-afrique-monde', note: 'Rédigé' }
];

/**
 * Progression détaillée des 14 leçons de Mathématiques 4ème (Guide d'usage 6e-3e).
 */
export const LESSONS_4EME_MATHS_PLAN = [
  { order: 1, part: 'Partie 1 : Activités numériques', title: 'Nombres rationnels', duration: '14 h', status: 'terminée', lessonId: '4eme-maths-01-nombres-rationnels', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Activités numériques', title: 'Calcul algébrique', duration: '12 h', status: 'terminée', lessonId: '4eme-maths-02-calcul-algebrique', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Activités numériques', title: 'Équations à une inconnue', duration: '6 h', status: 'terminée', lessonId: '4eme-maths-03-equations', note: 'Rédigé' },
  { order: 4, part: 'Partie 1 : Activités numériques', title: 'Inéquations et systèmes de deux inéquations à une inconnue', duration: '6 h', status: 'terminée', lessonId: '4eme-maths-04-inequations', note: 'Rédigé' },
  { order: 5, part: 'Partie 1 : Activités numériques', title: 'Applications linéaires', duration: '6 h', status: 'terminée', lessonId: '4eme-maths-05-applications-lineaires', note: 'Rédigé' },
  { order: 6, part: 'Partie 1 : Activités numériques', title: 'Statistiques', duration: '7 h', status: 'terminée', lessonId: '4eme-maths-06-statistiques', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Activités géométriques', title: 'Distances', duration: '7 h', status: 'terminée', lessonId: '4eme-maths-07-distances', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/mathematiques/distance-4e, 2026-12-05)' },
  { order: 8, part: 'Partie 2 : Activités géométriques', title: 'Droites des milieux', duration: '5 h', status: 'terminée', lessonId: '4eme-maths-08-droites-des-milieux', note: 'Rédigé' },
  { order: 9, part: 'Partie 2 : Activités géométriques', title: 'Droites remarquables dans un triangle ; bissectrices et médianes', duration: '7 h', status: 'terminée', lessonId: '4eme-maths-09-droites-remarquables', note: 'Rédigé' },
  { order: 10, part: 'Partie 2 : Activités géométriques', title: 'Triangle rectangle', duration: '8 h', status: 'terminée', lessonId: '4eme-maths-10-triangle-rectangle', note: 'Rédigé' },
  { order: 11, part: 'Partie 2 : Activités géométriques', title: 'Translations et vecteurs', duration: '8 h', status: 'terminée', lessonId: '4eme-maths-11-translations-vecteurs', note: 'Rédigé' },
  { order: 12, part: 'Partie 2 : Activités géométriques', title: 'Rotations et polygones réguliers', duration: '6 h', status: 'terminée', lessonId: '4eme-maths-12-rotations-polygones', note: 'Rédigé' },
  { order: 13, part: 'Partie 2 : Activités géométriques', title: 'Projection orthogonale dans le plan', duration: '4 h', status: 'terminée', lessonId: '4eme-maths-13-projection-orthogonale', note: 'Rédigé' },
  { order: 14, part: 'Partie 2 : Activités géométriques', title: 'Géométrie dans l’espace', duration: '12 h', status: 'terminée', lessonId: '4eme-maths-14-geometrie-espace', note: 'Rédigé' }
];

/**
 * Progression détaillée des 12 leçons de Français 4ème (programme officiel du Sénégal / Guide d'usage 4e).
 */
export const LESSONS_4EME_FRANCAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Lecture', title: 'La nouvelle et le conte fantastique', duration: '8 h', status: 'terminée', lessonId: '4eme-fr-01-nouvelle-fantastique', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Lecture', title: 'Le roman : lire une œuvre intégrale', duration: '12 h', status: 'terminée', lessonId: '4eme-fr-02-roman-oeuvre-integrale', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Lecture', title: 'La poésie : lire, dire et écrire un poème', duration: '10 h', status: 'terminée', lessonId: '4eme-fr-03-poesie', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Expression écrite', title: 'Informer : le fait divers, le journal et le compte rendu', duration: '6 h', status: 'terminée', lessonId: '4eme-fr-04-informer-fait-divers', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Expression écrite', title: 'Le récit enrichi : raconter, décrire, faire parler', duration: '8 h', status: 'terminée', lessonId: '4eme-fr-05-recit-enrichi', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Expression écrite', title: 'La lettre de demande et la lettre administrative', duration: '6 h', status: 'terminée', lessonId: '4eme-fr-06-lettre-administrative', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Expression écrite', title: 'Initiation à l’argumentation : du paragraphe au plan', duration: '8 h', status: 'terminée', lessonId: '4eme-fr-07-initiation-argumentation', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Étude de la langue', title: 'La phrase : types, formes, fonctions et mise en relief', duration: '6 h', status: 'terminée', lessonId: '4eme-fr-08-phrase-mise-en-relief', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 9, part: 'Partie 3 : Étude de la langue', title: 'Exprimer les circonstances et rapporter des paroles', duration: '6 h', status: 'terminée', lessonId: '4eme-fr-09-circonstances-paroles-rapportees', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : Étude de la langue', title: 'Le système verbal : modes, temps et aspects', duration: '8 h', status: 'terminée', lessonId: '4eme-fr-10-systeme-verbal', note: 'Rédigé' },
  { order: 11, part: 'Partie 3 : Étude de la langue', title: 'Écrire sans fautes : accords particuliers, homophones, noms à double genre', duration: '6 h', status: 'terminée', lessonId: '4eme-fr-11-ecrire-sans-fautes', note: 'Rédigé' },
  { order: 12, part: 'Partie 3 : Étude de la langue', title: 'Vocabulaire et style : figures, registres et origine des mots', duration: '6 h', status: 'terminée', lessonId: '4eme-fr-12-vocabulaire-style', note: 'Rédigé' }
];

/**
 * Progression détaillée des 12 leçons de Physique-Chimie 4ème (8 Physique + 4 Chimie).
 */
export const LESSONS_4EME_PC_PLAN = [
  { order: 1, part: 'Partie 1 : Physique — Introduction et mesures', title: 'P1. Introduction aux sciences physiques', duration: '2 h', status: 'terminée', lessonId: '4eme-pc-01-intro-sciences-physiques', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Physique — Introduction et mesures', title: 'P2. Grandeurs physiques et mesures', duration: '2 h', status: 'terminée', lessonId: '4eme-pc-02-grandeurs-mesures', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 3, part: 'Partie 2 : Physique — Mécanique', title: 'P3. Masse, masse volumique et densité', duration: '5 h', status: 'terminée', lessonId: '4eme-pc-03-masse-volumique-densite', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 4, part: 'Partie 2 : Physique — Mécanique', title: 'P4. Poids, relation entre poids et masse', duration: '5 h', status: 'terminée', lessonId: '4eme-pc-04-poids-masse', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 5, part: 'Partie 3 : Physique — Électricité', title: 'P5. Introduction à l’électricité', duration: '9 h', status: 'terminée', lessonId: '4eme-pc-05-intro-electricite', note: 'Rédigé' },
  { order: 6, part: 'Partie 4 : Physique — Optique', title: 'P6. Sources et récepteurs de lumière', duration: '1 h', status: 'terminée', lessonId: '4eme-pc-06-sources-recepteurs-lumiere', note: 'Rédigé' },
  { order: 7, part: 'Partie 4 : Physique — Optique', title: 'P7. Propagation rectiligne de la lumière', duration: '4 h', status: 'terminée', lessonId: '4eme-pc-07-propagation-rectiligne', note: 'Rédigé' },
  { order: 8, part: 'Partie 4 : Physique — Optique', title: 'P8. Réflexion et réfraction de la lumière', duration: '2 h', status: 'terminée', lessonId: '4eme-pc-08-reflexion-refraction', note: 'Rédigé' },
  { order: 9, part: 'Partie 5 : Chimie', title: 'C1. Mélanges et corps purs', duration: '6 h', status: 'terminée', lessonId: '4eme-pc-09-melanges-corps-purs', note: 'Rédigé' },
  { order: 10, part: 'Partie 5 : Chimie', title: 'C2. Structure de la matière', duration: '3 h', status: 'terminée', lessonId: '4eme-pc-10-structure-matiere', note: 'Rédigé' },
  { order: 11, part: 'Partie 5 : Chimie', title: 'C3. Mole et grandeurs molaires', duration: '3 h', status: 'terminée', lessonId: '4eme-pc-11-mole-grandeurs-molaires', note: 'Rédigé' },
  { order: 12, part: 'Partie 5 : Chimie', title: 'C4. Réaction chimique', duration: '6 h', status: 'terminée', lessonId: '4eme-pc-12-reaction-chimique', note: 'Rédigé' }
];

export const LESSONS_4EME_ANGLAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Moi, ma famille et mon foyer', title: 'Personal identification : who are you ?', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-01-personal-identification', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 2, part: 'Partie 1 : Moi, ma famille et mon foyer', title: 'Révision des temps : présent, passé et present perfect', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-02-tenses-revision', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 3, part: 'Partie 1 : Moi, ma famille et mon foyer', title: 'Family and home : polite conversation', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-03-family-and-home', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 4, part: 'Partie 2 : La ville et le village', title: 'City life : problems of the city', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-04-city-problems', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 5, part: 'Partie 2 : La ville et le village', title: 'City life : places, services and plans', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-05-city-places-plans', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 6, part: 'Partie 2 : La ville et le village', title: 'Village life : farming, fishing and the environment', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-06-village-life', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 7, part: 'Partie 2 : La ville et le village', title: 'Migration and rural exodus : giving opinions', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-07-migration-exodus', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 8, part: 'Partie 3 : Voyager, communiquer et raconter', title: 'Travel and communications : permission and ability', duration: '9 h', status: 'terminée', lessonId: '4eme-ang-08-travel-communications', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 9, part: 'Partie 3 : Voyager, communiquer et raconter', title: 'Stories of imagination : narrating the past', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-09-stories-imagination', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 10, part: 'Partie 4 : Métiers et emploi', title: 'Careers and employment : jobs and job interviews', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-10-careers-employment', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 11, part: 'Partie 4 : Métiers et emploi', title: 'Letters, ads and charts', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-11-letters-ads-charts', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 12, part: 'Partie 5 : Patrimoine, valeurs, école et santé', title: 'Cultural heritage : beliefs, customs and ceremonies', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-12-cultural-heritage', note: 'Rédigé' },
  { order: 13, part: 'Partie 5 : Patrimoine, valeurs, école et santé', title: 'Moral values and heroes of history', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-13-moral-values-heroes', note: 'Enrichi (programme officiel du Sénégal / LV Anglais — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 14, part: 'Partie 5 : Patrimoine, valeurs, école et santé', title: 'Education : traditional and modern', duration: '9 h', status: 'terminée', lessonId: '4eme-ang-14-education-traditional-modern', note: 'Rédigé' },
  { order: 15, part: 'Partie 5 : Patrimoine, valeurs, école et santé', title: 'Health : malaria, AIDS, tuberculosis', duration: '9 h', status: 'terminée', lessonId: '4eme-ang-15-health-diseases', note: 'Rédigé' }
];

export const LESSONS_4EME_SVT_PLAN = [
  { order: 1, part: 'Partie 1 : Thème I — Environnement', title: 'Les ressources naturelles et leur gestion durable', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-01-ressources-naturelles', note: 'Rédigé' },
  { order: 2, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'Digestion et absorption intestinale chez l’espèce humaine', duration: '10 h', status: 'terminée', lessonId: '4eme-svt-02-digestion-absorption', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/svt/la-digestion-et-labsorption-intestinale-chez-lesp%C3%A8ce-humaine-4e, 2026-12-05)' },
  { order: 3, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'Le sang : composition et maladies', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-03-sang-composition-maladies', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'La circulation et le rôle du sang', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-04-circulation-sang', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'La pression artérielle et les maladies cardiovasculaires', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-05-pression-arterielle', note: 'Rédigé' },
  { order: 6, part: 'Partie 3 : Thème III — Reproduction chez l’espèce humaine', title: 'La puberté et le rôle des organes génitaux', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-06-puberte-organes-genitaux', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : Thème III — Reproduction chez l’espèce humaine', title: 'De la fécondation à l’accouchement', duration: '6 h', status: 'terminée', lessonId: '4eme-svt-07-fecondation-accouchement', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Thème III — Reproduction chez l’espèce humaine', title: 'Comment éviter une grossesse ?', duration: '2 h', status: 'terminée', lessonId: '4eme-svt-08-contraception', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/svt/comment-%C3%A9viter-une-grossesse-4e, 2026-12-05)' },
  { order: 9, part: 'Partie 4 : Thème IV — Génétique', title: 'La transmission des caractères héréditaires', duration: '6 h', status: 'terminée', lessonId: '4eme-svt-09-transmission-caracteres', note: 'Rédigé' },
  { order: 10, part: 'Partie 5 : Thème V — Les agressions contre l’Homme', title: 'La contamination par les microorganismes', duration: '6 h', status: 'terminée', lessonId: '4eme-svt-10-contamination-microorganismes', note: 'Rédigé' },
  { order: 11, part: 'Partie 6 : Thème VI — Volcanisme et roches magmatiques', title: 'Le volcanisme', duration: '10 h', status: 'terminée', lessonId: '4eme-svt-11-volcanisme', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/svt/le-volcanisme-4e, 2026-12-05)' },
  { order: 12, part: 'Partie 6 : Thème VI — Volcanisme et roches magmatiques', title: 'La formation des roches magmatiques', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-12-roches-magmatiques', note: 'Enrichi et vérifié (Sunudaara: https://sunudaara.com/svt/les-roches-magmatiques-4e, 2026-12-05)' },
  { order: 13, part: 'Partie 7 : Thème VII — Séismes et structure du globe', title: 'Les séismes et la structure du globe', duration: '8 h', status: 'terminée', lessonId: '4eme-svt-13-seismes-structure-globe', note: 'Rédigé' }
];

export const LESSONS_4EME_HISTOIRE_PLAN = [
  { order: 1, part: 'Partie 1 : Le monde au XVIe siècle', title: 'L’Afrique au XVIe siècle : arrivée des Européens, déclin du commerce transsaharien', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-01-afrique-xvie', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Le monde au XVIe siècle', title: 'L’Asie et le Nouveau Monde au XVIe siècle : arrivée des Européens, implantation, organisation', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-02-asie-nouveau-monde-xvie', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Le monde au XVIe siècle', title: 'Initiation à la dissertation (activité complémentaire)', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-03-initiation-dissertation', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : La traite négrière et ses conséquences', title: 'Naissance, mécanismes et évolution de la traite négrière', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-04-traite-mecanismes', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : La traite négrière et ses conséquences', title: 'Conséquences de la traite en Afrique', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-05-traite-consequences-afrique', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : La traite négrière et ses conséquences', title: 'Conséquences en Europe, en Amérique et en Asie', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-06-traite-consequences-monde', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : La traite négrière et ses conséquences', title: 'La traite au Sénégal', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-07-traite-senegal', note: 'Rédigé' },
  { order: 8, part: 'Partie 2 : La traite négrière et ses conséquences', title: 'Le mouvement abolitionniste', duration: '1 h', status: 'terminée', lessonId: '4eme-hist-08-mouvement-abolitionniste', note: 'Rédigé' },
  { order: 9, part: 'Partie 2 : La traite négrière et ses conséquences', title: 'Visite de la Maison des esclaves et/ou dossier sur Gorée (activité complémentaire)', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-09-goree-maison-esclaves', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : L’espace sénégambien du XVIIe au XIXe siècle', title: 'La Sénégambie : dislocation du Jolof, émergence de nouveaux royaumes', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-10-dislocation-jolof', note: 'Rédigé' },
  { order: 11, part: 'Partie 3 : L’espace sénégambien du XVIIe au XIXe siècle', title: 'L’évolution du Fouta du XVIIe au XIXe siècle', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-11-evolution-fouta', note: 'Rédigé' },
  { order: 12, part: 'Partie 3 : L’espace sénégambien du XVIIe au XIXe siècle', title: 'Les entités politiques nées du déclin du Gaabu', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-12-declin-gaabu', note: 'Rédigé' },
  { order: 13, part: 'Partie 3 : L’espace sénégambien du XVIIe au XIXe siècle', title: 'Exposé sur l’unité et la diversité des institutions (activité complémentaire)', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-13-expose-institutions-senegambie', note: 'Rédigé' },
  { order: 14, part: 'Partie 4 : L’Afrique du XVIIe au XIXe siècle', title: 'L’Afrique occidentale : les empires peuls du Sokoto et du Macina', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-14-sokoto-macina', note: 'Rédigé' },
  { order: 15, part: 'Partie 4 : L’Afrique du XVIIe au XIXe siècle', title: 'L’empire toucouleur d’El Hadji Omar Tall', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-15-el-hadji-omar-tall', note: 'Rédigé' },
  { order: 16, part: 'Partie 4 : L’Afrique du XVIIe au XIXe siècle', title: 'Tchaka et le mouvement zoulou', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-16-tchaka-zoulou', note: 'Rédigé' },
  { order: 17, part: 'Partie 4 : L’Afrique du XVIIe au XIXe siècle', title: 'De la formation des royaumes au milieu du XIXe siècle', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-17-royaumes-afrique-xixe', note: 'Rédigé' },
  { order: 18, part: 'Partie 4 : L’Afrique du XVIIe au XIXe siècle', title: 'Initiation au commentaire de documents (activité complémentaire)', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-18-commentaire-documents', note: 'Rédigé' },
  { order: 19, part: 'Partie 5 : L’Europe du XVIIe au XIXe siècle', title: 'La première révolution industrielle (transformations techniques, économiques, sociales)', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-19-revolution-industrielle', note: 'Rédigé' },
  { order: 20, part: 'Partie 5 : L’Europe du XVIIe au XIXe siècle', title: 'Le mouvement des idées au XVIIIe siècle', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-20-lumieres-xviiie', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 21, part: 'Partie 5 : L’Europe du XVIIe au XIXe siècle', title: 'La Révolution française de 1789 et ses conséquences', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-21-revolution-francaise-1789', note: 'Rédigé' },
  { order: 22, part: 'Partie 6 : L’Amérique et l’Asie du XVIIe au XIXe siècle', title: 'L’Amérique du Nord : naissance des États-Unis', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-22-naissance-etats-unis', note: 'Rédigé' },
  { order: 23, part: 'Partie 6 : L’Amérique et l’Asie du XVIIe au XIXe siècle', title: 'L’Empire ottoman', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-23-empire-ottoman', note: 'Rédigé' },
  { order: 24, part: 'Partie 6 : L’Amérique et l’Asie du XVIIe au XIXe siècle', title: 'Initiation au commentaire de texte historique (activité complémentaire)', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-24-commentaire-texte-historique', note: 'Rédigé' }
];

export const LESSONS_4EME_GEO_PLAN = [
  { order: 1, part: 'Partie 1 : L’Afrique de l’Ouest', title: 'Étude de situation : localisation et carte', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-01-ao-localisation', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : L’Afrique de l’Ouest', title: 'Les problèmes de développement', duration: '3 h', status: 'terminée', lessonId: '4eme-geo-02-ao-developpement', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : L’Afrique de l’Ouest', title: 'Les problèmes d’intégration', duration: '2 h', status: 'terminée', lessonId: '4eme-geo-03-ao-integration', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : L’Afrique', title: 'Étude de situation : localisation et carte', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-04-afrique-localisation', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : L’Afrique', title: 'La diversité physique et humaine', duration: '3 h', status: 'terminée', lessonId: '4eme-geo-05-afrique-diversite', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : L’Afrique', title: 'La pauvreté et la dépendance : facteurs, manifestations et conséquences', duration: '4 h', status: 'terminée', lessonId: '4eme-geo-06-afrique-pauvrete-dependance', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : L’Afrique', title: 'La coopération internationale et l’aide au développement', duration: '3 h', status: 'terminée', lessonId: '4eme-geo-07-afrique-cooperation', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 8, part: 'Partie 3 : L’Europe', title: 'Étude de situation : localisation et carte', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-08-europe-localisation', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 9, part: 'Partie 3 : L’Europe', title: 'Le relief et le climat', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-09-europe-relief-climat', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : L’Europe', title: 'La population', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-10-europe-population', note: 'Rédigé' },
  { order: 11, part: 'Partie 3 : L’Europe', title: 'Les problèmes d’intégration', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-11-europe-integration', note: 'Rédigé' },
  { order: 12, part: 'Partie 4 : L’Amérique', title: 'Étude de situation : localisation et carte', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-12-amerique-localisation', note: 'Enrichi (programme officiel du Sénégal / programme officiel — fiche Sunudaara 4e absente, 2026-12-05)' },
  { order: 13, part: 'Partie 4 : L’Amérique', title: 'Les unités naturelles', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-13-amerique-unites-naturelles', note: 'Rédigé' },
  { order: 14, part: 'Partie 4 : L’Amérique', title: 'La diversité des peuples', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-14-amerique-peuples', note: 'Rédigé' },
  { order: 15, part: 'Partie 4 : L’Amérique', title: 'Les disparités économiques et sociales', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-15-amerique-disparites', note: 'Rédigé' },
  { order: 16, part: 'Partie 4 : L’Amérique', title: 'Les problèmes d’intégration', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-16-amerique-integration', note: 'Rédigé' },
  { order: 17, part: 'Partie 5 : L’Asie', title: 'Étude de situation : localisation et carte', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-17-asie-localisation', note: 'Rédigé' },
  { order: 18, part: 'Partie 5 : L’Asie', title: 'Les contrastes naturels', duration: '2 h', status: 'terminée', lessonId: '4eme-geo-18-asie-contrastes', note: 'Rédigé' },
  { order: 19, part: 'Partie 5 : L’Asie', title: 'Les populations de l’Asie', duration: '2 h', status: 'terminée', lessonId: '4eme-geo-19-asie-populations', note: 'Rédigé' },
  { order: 20, part: 'Partie 5 : L’Asie', title: 'Les disparités économiques et sociales et les problèmes d’intégration', duration: '2 h', status: 'terminée', lessonId: '4eme-geo-20-asie-disparites-integration', note: 'Rédigé' },
  { order: 21, part: 'Partie 6 : L’Océanie', title: 'Étude de situation : localisation et carte', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-21-oceanie-localisation', note: 'Rédigé' },
  { order: 22, part: 'Partie 6 : L’Océanie', title: 'Les disparités économiques et sociales et les problèmes d’intégration', duration: '2 h', status: 'terminée', lessonId: '4eme-geo-22-oceanie-disparites-integration', note: 'Rédigé' }
];

export const LESSONS_3EME_MATHS_PLAN = [
  { order: 1, part: 'Partie 1 : Activités numériques', title: 'Racine carrée', duration: '12 h', status: 'terminée', lessonId: '3eme-maths-01-racine-carree', note: 'Enrichi et vérifié (Sunudaara : https://sunudaara.com/mathematiques/racine-carr%C3%A9e-3e, consulté le 2026-12-05)' },
  { order: 2, part: 'Partie 1 : Activités numériques', title: 'Applications affines et applications affines par intervalles', duration: '10 h', status: 'terminée', lessonId: '3eme-maths-02-applications-affines', note: 'Enrichi et vérifié (référentiel Daraji 3e, absent du catalogue Sunudaara 3e consulté le 2026-12-05)' },
  { order: 3, part: 'Partie 1 : Activités numériques', title: 'Équations et inéquations à une inconnue', duration: '10 h', status: 'terminée', lessonId: '3eme-maths-03-equations-inequations', note: 'Enrichi et vérifié (Sunudaara : https://sunudaara.com/mathematiques/%C3%A9quation-et-in%C3%A9quation-%C3%A0-une-seule-inconnue-3e, consulté le 2026-12-05)' },
  { order: 4, part: 'Partie 1 : Activités numériques', title: 'Équations et système d’équations à deux inconnues', duration: '8 h', status: 'terminée', lessonId: '3eme-maths-04-systemes-equations', note: 'Enrichi et vérifié (référentiel Daraji 3e, absent du catalogue Sunudaara 3e consulté le 2026-12-05)' },
  { order: 5, part: 'Partie 1 : Activités numériques', title: 'Inéquations et système d’inéquations à deux inconnues', duration: '4 h', status: 'terminée', lessonId: '3eme-maths-05-systemes-inequations', note: 'Rédigé' },
  { order: 6, part: 'Partie 1 : Activités numériques', title: 'Statistiques', duration: '8 h', status: 'terminée', lessonId: '3eme-maths-06-statistiques', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Activités géométriques', title: 'Théorème de Thalès', duration: '9 h', status: 'terminée', lessonId: '3eme-maths-07-thales', note: 'Enrichi et vérifié (référentiel Daraji 3e, absent du catalogue Sunudaara 3e consulté le 2026-12-05)' },
  { order: 8, part: 'Partie 2 : Activités géométriques', title: 'Relations trigonométriques dans un triangle rectangle', duration: '7 h', status: 'terminée', lessonId: '3eme-maths-08-trigonometrie', note: 'Enrichi et vérifié (référentiel Daraji 3e, absent du catalogue Sunudaara 3e consulté le 2026-12-05)' },
  { order: 9, part: 'Partie 2 : Activités géométriques', title: 'Angle inscrit', duration: '6 h', status: 'terminée', lessonId: '3eme-maths-09-angle-inscrit', note: 'Enrichi et vérifié (référentiel Daraji 3e, absent du catalogue Sunudaara 3e consulté le 2026-12-05)' },
  { order: 10, part: 'Partie 2 : Activités géométriques', title: 'Vecteurs', duration: '8 h', status: 'terminée', lessonId: '3eme-maths-10-vecteurs', note: 'Enrichi et vérifié (référentiel Daraji 3e, absent du catalogue Sunudaara 3e consulté le 2026-12-05)' },
  { order: 11, part: 'Partie 2 : Activités géométriques', title: 'Transformations du plan', duration: '8 h', status: 'terminée', lessonId: '3eme-maths-11-transformations', note: 'Enrichi et vérifié (référentiel Daraji 3e, absent du catalogue Sunudaara 3e consulté le 2026-12-05)' },
  { order: 12, part: 'Partie 2 : Activités géométriques', title: 'Repérage dans le plan', duration: '12 h', status: 'terminée', lessonId: '3eme-maths-12-reperage', note: 'Enrichi et vérifié (référentiel Daraji 3e, absent du catalogue Sunudaara 3e consulté le 2026-12-05)' },
  { order: 13, part: 'Partie 2 : Activités géométriques', title: 'Géométrie dans l’espace', duration: '12 h', status: 'terminée', lessonId: '3eme-maths-13-geometrie-espace', note: 'Enrichi et vérifié (référentiel Daraji 3e, absent du catalogue Sunudaara 3e consulté le 2026-12-05)' }
];

export const LESSONS_3EME_FRANCAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Étude de la langue', title: 'La phrase simple, la phrase complexe et la subordination', duration: '8 h', status: 'terminée', lessonId: '3eme-fr-01-phrase-subordination', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Étude de la langue', title: 'Le verbe : modes, temps et voix', duration: '6 h', status: 'terminée', lessonId: '3eme-fr-02-verbe-modes-voix', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Étude de la langue', title: 'Les accords et l’orthographe', duration: '6 h', status: 'terminée', lessonId: '3eme-fr-03-accords-orthographe', note: 'Rédigé' },
  { order: 4, part: 'Partie 1 : Étude de la langue', title: 'Le lexique', duration: '6 h', status: 'terminée', lessonId: '3eme-fr-04-lexique', note: 'Enrichi et vérifié (référentiel Daraji 3e, consulté le 2026-12-05)' },
  { order: 5, part: 'Partie 2 : Lecture', title: 'Lire une œuvre intégrale', duration: '12 h', status: 'terminée', lessonId: '3eme-fr-05-oeuvre-integrale', note: 'Rédigé' },
  { order: 6, part: 'Partie 3 : Expression écrite', title: 'Résumer et discuter un texte argumentatif', duration: '8 h', status: 'terminée', lessonId: '3eme-fr-06-resumer-discuter', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : Expression écrite', title: 'La dissertation', duration: '10 h', status: 'terminée', lessonId: '3eme-fr-07-dissertation', note: 'Enrichi et vérifié (référentiel Daraji 3e, consulté le 2026-12-05)' },
  { order: 8, part: 'Partie 3 : Expression écrite', title: 'Le commentaire composé', duration: '10 h', status: 'terminée', lessonId: '3eme-fr-08-commentaire-compose', note: 'Rédigé' }
];

export const LESSONS_3EME_PC_PLAN = [
  { order: 1, part: 'Partie 1 : Physique — Optique', title: 'P1. Lentilles minces', duration: '4 h', status: 'terminée', lessonId: '3eme-pc-01-lentilles-minces', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Physique — Optique', title: 'P2. Dispersion de la lumière blanche', duration: '2 h', status: 'terminée', lessonId: '3eme-pc-02-dispersion-lumiere', note: 'Rédigé' },
  { order: 3, part: 'Partie 2 : Physique — Mécanique', title: 'P3. Forces', duration: '3 h', status: 'terminée', lessonId: '3eme-pc-03-forces', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Physique — Mécanique', title: 'P4. Travail et puissance mécaniques', duration: '3 h', status: 'terminée', lessonId: '3eme-pc-04-travail-puissance', note: 'Enrichi et vérifié (référentiel Daraji 3e, absent du catalogue Sunudaara 3e consulté le 2026-12-05)' },
  { order: 5, part: 'Partie 3 : Physique — Électricité', title: 'P5. Électrisation par frottement, le courant électrique', duration: '4 h', status: 'terminée', lessonId: '3eme-pc-05-electrisation-courant', note: 'Rédigé' },
  { order: 6, part: 'Partie 3 : Physique — Électricité', title: 'P6. Résistance électrique', duration: '6 h', status: 'terminée', lessonId: '3eme-pc-06-resistance-electrique', note: 'Enrichi et vérifié (Sunudaara : https://sunudaara.com/physique_chimie/la-r%C3%A9sistance-%C3%A9lectrique-3e, consulté le 2026-12-05)' },
  { order: 7, part: 'Partie 4 : Physique — Énergie', title: 'P7. Énergie et rendement', duration: '2 h', status: 'terminée', lessonId: '3eme-pc-07-energie-rendement', note: 'Enrichi et vérifié (Sunudaara : https://sunudaara.com/physique_chimie/energie-et-rendement-3e, consulté le 2026-12-05)' },
  { order: 8, part: 'Partie 5 : Chimie', title: 'C1. Solutions aqueuses', duration: '6 h', status: 'terminée', lessonId: '3eme-pc-08-solutions-aqueuses', note: 'Enrichi et vérifié (Sunudaara : https://sunudaara.com/physique_chimie/notions-de-solutions-3e, consulté le 2026-12-05)' },
  { order: 9, part: 'Partie 5 : Chimie', title: 'C2. Acides et bases', duration: '4 h', status: 'terminée', lessonId: '3eme-pc-09-acides-bases', note: 'Rédigé' },
  { order: 10, part: 'Partie 5 : Chimie', title: 'C3. Propriétés chimiques des métaux usuels (Al, Zn, Fe, Pb, Cu)', duration: '4 h', status: 'terminée', lessonId: '3eme-pc-10-metaux-usuels', note: 'Rédigé' },
  { order: 11, part: 'Partie 5 : Chimie', title: 'C4. Les hydrocarbures', duration: '4 h', status: 'terminée', lessonId: '3eme-pc-11-hydrocarbures', note: 'Enrichi et vérifié (Sunudaara : https://sunudaara.com/physique_chimie/les-hydrocarbures-3e, consulté le 2026-12-05)' }
];

export const LESSONS_3EME_SVT_PLAN = [
  { order: 1, part: 'Partie 1 : Thème I — Fonction de relation', title: 'Le fonctionnement du système nerveux', duration: '6 h', status: 'terminée', lessonId: '3eme-svt-01-systeme-nerveux', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Thème I — Fonction de relation', title: 'Étude de la vision', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-02-vision', note: 'Rédigé' },
  { order: 3, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'La respiration chez l’espèce humaine', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-03-respiration-humaine', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'Phénomènes énergétiques accompagnant la respiration', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-04-energie-respiration', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'La fermentation, un autre moyen de se procurer de l’énergie', duration: '2 h', status: 'terminée', lessonId: '3eme-svt-05-fermentation', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'Le rôle du rein dans l’excrétion urinaire et la régulation du milieu intérieur', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-06-excretion-rein', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : Thème III — Immunité et VIH/sida', title: 'L’immunité et la réponse immunitaire', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-07-reponse-immunitaire', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Thème III — Immunité et VIH/sida', title: 'Le système immunitaire', duration: '2 h', status: 'terminée', lessonId: '3eme-svt-08-systeme-immunitaire', note: 'Enrichi et vérifié (Sunudaara : https://sunudaara.com/svt/l%E2%80%99immunit%C3%A9-et-la-r%C3%A9ponse-immunitaire-3e, consulté le 2026-12-05)' },
  { order: 9, part: 'Partie 3 : Thème III — Immunité et VIH/sida', title: 'Un autre exemple de spécificité immunologique : les groupes sanguins', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-09-groupes-sanguins', note: 'Enrichi et vérifié (Sunudaara : https://sunudaara.com/svt/un-autre-exemple-de-sp%C3%A9cificit%C3%A9-immunologique-les-groupes-sanguins-3e, consulté le 2026-12-05)' },
  { order: 10, part: 'Partie 3 : Thème III — Immunité et VIH/sida', title: 'Aide à l’immunité', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-10-aide-immunite', note: 'Enrichi et vérifié (Sunudaara : https://sunudaara.com/node/472, consulté le 2026-12-05)' },
  { order: 11, part: 'Partie 3 : Thème III — Immunité et VIH/sida', title: 'Dysfonctionnement du système immunitaire : cas de l’infection au VIH/sida', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-11-vih-sida', note: 'Rédigé' },
  { order: 12, part: 'Partie 4 : Thème IV — Tectonique des plaques', title: 'La tectonique des plaques', duration: '6 h', status: 'terminée', lessonId: '3eme-svt-12-tectonique-plaques', note: 'Enrichi et vérifié (Sunudaara : https://sunudaara.com/node/474, consulté le 2026-12-05)' },
  { order: 13, part: 'Partie 4 : Thème IV — Tectonique des plaques', title: 'La formation des roches métamorphiques', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-13-roches-metamorphiques', note: 'Rédigé' },
  { order: 14, part: 'Partie 5 : Thème V — Le cycle des roches', title: 'Le cycle des roches', duration: '2 h', status: 'terminée', lessonId: '3eme-svt-14-cycle-roches', note: 'Rédigé' },
  { order: 15, part: 'Partie 6 : Thème VI — La chronologie', title: 'La chronologie en géologie', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-15-chronologie-geologie', note: 'Enrichi et vérifié (Sunudaara : https://sunudaara.com/node/478, consulté le 2026-12-05)' }
];

export const LESSONS_3EME_ANGLAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Les temps verbaux', title: 'Les temps du présent (The Present Tenses)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-01-present-tenses', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Les temps verbaux', title: 'Les temps du passé (The Past Tenses)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-02-past-tenses', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Les temps verbaux', title: 'Le futur (The Future Tenses)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-03-future-tenses', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Condition, souhait et préférence', title: 'Les phrases conditionnelles (Conditional Sentences)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-04-conditional-sentences', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Condition, souhait et préférence', title: 'Reformuler une condition (If Clauses)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-05-if-clauses-reformulation', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Condition, souhait et préférence', title: 'Souhaits et regrets (Wishes and Regrets)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-06-wishes-regrets', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Condition, souhait et préférence', title: 'Exprimer une préférence (Would rather)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-07-would-rather', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Discours, voix et questions', title: 'Discours direct et discours rapporté (Reported Speech)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-08-reported-speech', note: 'Rédigé' },
  { order: 9, part: 'Partie 3 : Discours, voix et questions', title: 'Voix active et voix passive (Passive Voice)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-09-passive-voice', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : Discours, voix et questions', title: 'Les mots interrogatifs (Question Words)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-10-question-words', note: 'Rédigé' },
  { order: 11, part: 'Partie 4 : Comparaison, modaux et syntaxe', title: 'Comparatifs et superlatifs', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-11-comparatives-superlatives', note: 'Rédigé' },
  { order: 12, part: 'Partie 4 : Comparaison, modaux et syntaxe', title: 'Les relatives déterminatives (Relative Clauses)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-12-relative-clauses', note: 'Rédigé' },
  { order: 13, part: 'Partie 4 : Comparaison, modaux et syntaxe', title: 'Les modaux (Defectives and Semi-Defectives)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-13-modals', note: 'Rédigé' },
  { order: 14, part: 'Partie 4 : Comparaison, modaux et syntaxe', title: 'Les mots de liaison (Linking Words)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-14-linking-words', note: 'Rédigé' },
  { order: 15, part: 'Partie 4 : Comparaison, modaux et syntaxe', title: 'L’inversion après un adverbe négatif (Fronting)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-15-negative-inversion', note: 'Rédigé' },
  { order: 16, part: 'Partie 5 : Lexique et structures avancées', title: 'Prépositions et verbes à particule (Phrasal Verbs)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-16-phrasal-verbs', note: 'Rédigé' },
  { order: 17, part: 'Partie 5 : Lexique et structures avancées', title: 'Noms et adjectifs composés', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-17-compound-nouns-adjectives', note: 'Rédigé' },
  { order: 18, part: 'Partie 5 : Lexique et structures avancées', title: 'La concession avec No matter', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-18-no-matter', note: 'Rédigé' },
  { order: 19, part: 'Partie 5 : Lexique et structures avancées', title: 'Les question tags', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-19-question-tags', note: 'Rédigé' },
  { order: 20, part: 'Partie 5 : Lexique et structures avancées', title: 'Le gérondif (The Gerunds)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-20-gerunds', note: 'Rédigé' },
  { order: 21, part: 'Partie 5 : Lexique et structures avancées', title: 'La formation des mots (Word Building)', duration: '2 h', status: 'terminée', lessonId: '3eme-ang-21-word-building', note: 'Rédigé' }
];

export const LESSONS_3EME_HISTOIRE_PLAN = [
  { order: 1, part: 'Partie 1 : La deuxième révolution industrielle et ses conséquences', title: 'Les découvertes scientifiques et les mutations économiques', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-01-decouvertes-mutations', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : La deuxième révolution industrielle et ses conséquences', title: 'Le développement du capitalisme et les mutations sociales', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-02-capitalisme-societe', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : La deuxième révolution industrielle et ses conséquences', title: 'Les doctrines sociales : syndicalisme et socialisme', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-03-syndicalisme-socialisme', note: 'Rédigé' },
  { order: 4, part: 'Partie 1 : La deuxième révolution industrielle et ses conséquences', title: 'Exercices de dissertation historique (activité de consolidation)', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-04-dissertation-historique', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : L’impérialisme en Afrique', title: 'Les missions et les explorations', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-05-missions-explorations', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : L’impérialisme en Afrique', title: 'Les rivalités coloniales : le congrès de Berlin et ses conséquences', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-06-congres-berlin', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : L’impérialisme en Afrique', title: 'Les résistances : formes, exemples, bilan', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-07-resistances-africaines', note: 'Rédigé' },
  { order: 8, part: 'Partie 2 : L’impérialisme en Afrique', title: 'Les systèmes coloniaux (exemples français et britannique)', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-08-systemes-coloniaux', note: 'Rédigé' },
  { order: 9, part: 'Partie 2 : L’impérialisme en Afrique', title: 'Réalisation de dossiers sur la résistance locale par les élèves (activité de consolidation)', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-09-dossier-resistance-locale', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : L’impérialisme dans le reste du monde', title: 'L’impérialisme japonais', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-10-imperialisme-japonais', note: 'Rédigé' },
  { order: 11, part: 'Partie 3 : L’impérialisme dans le reste du monde', title: 'L’impérialisme européen en Asie (y compris l’impérialisme russe)', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-11-imperialisme-asie', note: 'Rédigé' },
  { order: 12, part: 'Partie 3 : L’impérialisme dans le reste du monde', title: 'L’impérialisme américain', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-12-imperialisme-americain', note: 'Rédigé' },
  { order: 13, part: 'Partie 4 : Conflits et révolutions au XXe siècle', title: 'Les révolutions chinoises de Sun Wen à Mao Zedong', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-13-revolutions-chinoises', note: 'Rédigé' },
  { order: 14, part: 'Partie 4 : Conflits et révolutions au XXe siècle', title: 'La première guerre mondiale : causes et conséquences', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-14-premiere-guerre-mondiale', note: 'Rédigé' },
  { order: 15, part: 'Partie 4 : Conflits et révolutions au XXe siècle', title: 'La révolution russe et la consolidation du régime (1915-1928)', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-15-revolution-russe', note: 'Rédigé' },
  { order: 16, part: 'Partie 4 : Conflits et révolutions au XXe siècle', title: 'La crise des années 30', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-16-crise-annees-30', note: 'Rédigé' },
  { order: 17, part: 'Partie 4 : Conflits et révolutions au XXe siècle', title: 'La deuxième guerre mondiale : causes et conséquences', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-17-deuxieme-guerre-mondiale', note: 'Rédigé' },
  { order: 18, part: 'Partie 4 : Conflits et révolutions au XXe siècle', title: 'Les relations Est-Ouest de 1945 aux années 90', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-18-relations-est-ouest', note: 'Rédigé' },
  { order: 19, part: 'Partie 4 : Conflits et révolutions au XXe siècle', title: 'Dossier sur les tirailleurs sénégalais dans les deux guerres (activité de consolidation)', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-19-tirailleurs-senegalais', note: 'Rédigé' },
  { order: 20, part: 'Partie 5 : Décolonisation et naissance du Tiers-monde', title: 'Causes et formes de la décolonisation', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-20-decolonisation-causes-formes', note: 'Rédigé' },
  { order: 21, part: 'Partie 5 : Décolonisation et naissance du Tiers-monde', title: 'Le Sénégal : vie politique de 1944 à 1962', duration: '3 h', status: 'terminée', lessonId: '3eme-hist-21-senegal-1944-1962', note: 'Rédigé' },
  { order: 22, part: 'Partie 5 : Décolonisation et naissance du Tiers-monde', title: 'Bandoeng et l’émergence du Tiers-monde', duration: '2 h', status: 'terminée', lessonId: '3eme-hist-22-bandoeng-tiers-monde', note: 'Rédigé' }
];

export const LESSONS_3EME_GEO_PLAN = [
  { order: 1, part: 'Partie 1 : La Terre, une planète du système solaire', title: 'Étude de situation : place de la Terre dans le système solaire, influence du Soleil, caractéristiques de la Terre', duration: '2 h', status: 'terminée', lessonId: '3eme-geo-01-terre-systeme-solaire', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : La Terre, une planète du système solaire', title: 'Potentiel et équilibres', duration: '3 h', status: 'terminée', lessonId: '3eme-geo-02-potentiel-equilibres', note: 'Rédigé' },
  { order: 3, part: 'Partie 2 : La Terre, une planète menacée', title: 'La surexploitation des ressources et ses conséquences', duration: '5 h', status: 'terminée', lessonId: '3eme-geo-03-surexploitation-ressources', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : La Terre, une planète menacée', title: 'Les conséquences climatiques de l’exploitation économique de la planète', duration: '5 h', status: 'terminée', lessonId: '3eme-geo-04-consequences-climatiques', note: 'Rédigé' },
  { order: 5, part: 'Partie 3 : La Terre, une planète divisée', title: 'Inégalités de développement', duration: '4 h', status: 'terminée', lessonId: '3eme-geo-05-inegalites-developpement', note: 'Rédigé' },
  { order: 6, part: 'Partie 3 : La Terre, une planète divisée', title: 'Les systèmes économiques', duration: '4 h', status: 'terminée', lessonId: '3eme-geo-06-systemes-economiques', note: 'Rédigé' },
  { order: 7, part: 'Partie 4 : La Terre, une planète solidaire ?', title: 'La coopération bilatérale', duration: '2 h', status: 'terminée', lessonId: '3eme-geo-07-cooperation-bilaterale', note: 'Rédigé' },
  { order: 8, part: 'Partie 4 : La Terre, une planète solidaire ?', title: 'La coopération multilatérale', duration: '2 h', status: 'terminée', lessonId: '3eme-geo-08-cooperation-multilaterale', note: 'Rédigé' },
  { order: 9, part: 'Partie 4 : La Terre, une planète solidaire ?', title: 'Les formes et problèmes de communication', duration: '2 h', status: 'terminée', lessonId: '3eme-geo-09-communication-mondiale', note: 'Rédigé' },
  { order: 10, part: 'Partie 4 : La Terre, une planète solidaire ?', title: 'La planète Terre, un village ?', duration: '1 h', status: 'terminée', lessonId: '3eme-geo-10-terre-village-planetaire', note: 'Rédigé' }
];

export const LESSONS_2NDE_MATHS_PLAN = [
  { order: 1, part: 'Partie 1 : Géométrie plane (Série S)', title: 'Calcul vectoriel', duration: '5 h', status: 'terminée', lessonId: '2nde-maths-01-calcul-vectoriel', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Géométrie plane (Séries L & S)', title: 'Repérage cartésien', duration: '5 h', status: 'terminée', lessonId: '2nde-maths-02-reperage-cartesien', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Géométrie plane (Série S)', title: 'Angles : rappels, radian et orientation du plan', duration: '5 h', status: 'terminée', lessonId: '2nde-maths-03-angles-radian', note: 'Rédigé' },
  { order: 4, part: 'Partie 1 : Géométrie plane (Série S)', title: 'Lignes trigonométriques', duration: '5 h', status: 'terminée', lessonId: '2nde-maths-04-lignes-trigonometriques', note: 'Rédigé' },
  { order: 5, part: 'Partie 1 : Géométrie plane (Série S)', title: 'Produit scalaire', duration: '6 h', status: 'terminée', lessonId: '2nde-maths-05-produit-scalaire', note: 'Rédigé' },
  { order: 6, part: 'Partie 1 : Géométrie plane (Série S)', title: 'Transformations du plan', duration: '5 h', status: 'terminée', lessonId: '2nde-maths-06-transformations', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Géométrie dans l’espace (Série S)', title: 'Géométrie dans l’espace', duration: '5 h', status: 'terminée', lessonId: '2nde-maths-07-geometrie-espace', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Activités numériques (Séries L & S)', title: 'Calcul dans ℝ', duration: '5 h', status: 'terminée', lessonId: '2nde-maths-08-calcul-dans-r', note: 'Rédigé' },
  { order: 9, part: 'Partie 3 : Activités numériques (Série S)', title: 'Intervalles et calcul approché', duration: '4 h', status: 'terminée', lessonId: '2nde-maths-09-intervalles-calcul-approche', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : Activités numériques (Série S)', title: 'Fonctions numériques : généralités', duration: '5 h', status: 'terminée', lessonId: '2nde-maths-10-fonctions-generalites', note: 'Rédigé' },
  { order: 11, part: 'Partie 3 : Activités numériques (Séries L & S)', title: 'Étude des fonctions usuelles', duration: '6 h', status: 'terminée', lessonId: '2nde-maths-11-etude-fonctions-usuelles', note: 'Rédigé' },
  { order: 12, part: 'Partie 3 : Activités numériques (Séries L & S)', title: 'Équations et inéquations du second degré', duration: '6 h', status: 'terminée', lessonId: '2nde-maths-12-second-degre', note: 'Rédigé' },
  { order: 13, part: 'Partie 3 : Activités numériques (Séries L & S)', title: 'Systèmes d’équations et d’inéquations à deux inconnues', duration: '5 h', status: 'terminée', lessonId: '2nde-maths-13-systemes-programmation-lineaire', note: 'Rédigé' },
  { order: 14, part: 'Partie 3 : Activités numériques (Série S)', title: 'Polynômes et fractions rationnelles', duration: '5 h', status: 'terminée', lessonId: '2nde-maths-14-polynomes-fractions', note: 'Rédigé' },
  { order: 15, part: 'Partie 4 : Statistique (Séries L & S)', title: 'Statistique', duration: '5 h', status: 'terminée', lessonId: '2nde-maths-15-statistique', note: 'Rédigé' },
  { order: 16, part: 'Partie 5 : Spécificités Série L', title: 'Situation de proportionnalité (Série L)', duration: '3 h', status: 'terminée', lessonId: '2nde-maths-16-proportionnalite', note: 'Rédigé' },
  { order: 17, part: 'Partie 5 : Spécificités Série L', title: 'Lectures graphiques et interpolation linéaire (Série L)', duration: '3 h', status: 'terminée', lessonId: '2nde-maths-17-lectures-graphiques', note: 'Rédigé' }
];

export const LESSONS_2NDE_FRANCAIS_PLAN = [
  { order: 1, part: 'Partie 1 : La littérature : repères, courants et genres', title: 'Quelques repères, la notion de courant et la notion de genre littéraire', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-01-reperes-courants-genres', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : La littérature : repères, courants et genres', title: 'Le récit : épopée, nouvelle et roman', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-02-recit-epopee-nouvelle-roman', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : La littérature : repères, courants et genres', title: 'La poésie', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-03-poesie', note: 'Rédigé' },
  { order: 4, part: 'Partie 1 : La littérature : repères, courants et genres', title: 'Le théâtre', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-04-theatre', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Les types de textes et l’analyse', title: 'Le texte narratif', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-05-texte-narratif', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Les types de textes et l’analyse', title: 'Le texte descriptif', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-06-texte-descriptif', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Les types de textes et l’analyse', title: 'Le texte argumentatif', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-07-texte-argumentatif', note: 'Rédigé' },
  { order: 8, part: 'Partie 2 : Les types de textes et l’analyse', title: 'Le texte injonctif', duration: '1 h', status: 'terminée', lessonId: '2nde-fr-08-texte-injonctif', note: 'Rédigé' },
  { order: 9, part: 'Partie 2 : Les types de textes et l’analyse', title: 'Le texte explicatif', duration: '1 h', status: 'terminée', lessonId: '2nde-fr-09-texte-explicatif', note: 'Rédigé' },
  { order: 10, part: 'Partie 2 : Les types de textes et l’analyse', title: 'Les figures de style, outil de l’étude des textes', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-10-figures-de-style', note: 'Rédigé' },
  { order: 11, part: 'Partie 3 : La Renaissance et l’humanisme', title: 'La prose à la Renaissance', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-11-prose-renaissance', note: 'Rédigé' },
  { order: 12, part: 'Partie 3 : La Renaissance et l’humanisme', title: 'La poésie à la Renaissance', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-12-poesie-renaissance', note: 'Rédigé' },
  { order: 13, part: 'Partie 4 : Le baroque et le classicisme', title: 'Le baroque', duration: '1 h', status: 'terminée', lessonId: '2nde-fr-13-baroque', note: 'Rédigé' },
  { order: 14, part: 'Partie 4 : Le baroque et le classicisme', title: 'Le classicisme et son esthétique', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-14-classicisme', note: 'Rédigé' },
  { order: 15, part: 'Partie 5 : Le siècle des Lumières', title: 'Les Lumières : repères, roman et conte philosophique', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-15-lumieres-conte', note: 'Rédigé' },
  { order: 16, part: 'Partie 5 : Le siècle des Lumières', title: 'L’essai critique', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-16-essai-critique', note: 'Rédigé' },
  { order: 17, part: 'Partie 6 : La Négro-renaissance et la Négritude', title: 'La Négro-renaissance', duration: '1 h', status: 'terminée', lessonId: '2nde-fr-17-negro-renaissance', note: 'Rédigé' },
  { order: 18, part: 'Partie 6 : La Négro-renaissance et la Négritude', title: 'La poésie de la Négritude', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-18-poesie-negritude', note: 'Rédigé' },
  { order: 19, part: 'Partie 7 : Le conte', title: 'Le conte', duration: '1 h', status: 'terminée', lessonId: '2nde-fr-19-le-conte', note: 'Rédigé' },
  { order: 20, part: 'Partie 8 : Les exercices : résumé, discussion et fiche de lecture', title: 'Le résumé suivi de discussion', duration: '2 h', status: 'terminée', lessonId: '2nde-fr-20-resume-discussion', note: 'Rédigé' },
  { order: 21, part: 'Partie 8 : Les exercices : résumé, discussion et fiche de lecture', title: 'La fiche de lecture', duration: '1 h', status: 'terminée', lessonId: '2nde-fr-21-fiche-de-lecture', note: 'Rédigé' }
];

export const LESSONS_2NDE_ANGLAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Les temps du verbe', title: 'Les temps du présent (The Present Tenses)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-01-present-tenses', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Les temps du verbe', title: 'Les temps du passé (The Past Tenses)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-02-past-tenses', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Les temps du verbe', title: 'Le futur (The Future Tenses)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-03-future-tenses', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Conditions, souhaits et préférences', title: 'Les phrases conditionnelles (Conditional Sentences)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-04-conditional-sentences', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Conditions, souhaits et préférences', title: 'Reformuler une condition (If Clauses)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-05-if-clauses-reformulation', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Conditions, souhaits et préférences', title: 'Souhaits et regrets (Wishes and Regrets)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-06-wishes-regrets', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Conditions, souhaits et préférences', title: 'Exprimer une préférence (Would Rather)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-07-would-rather', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Transformer et questionner', title: 'Discours direct et discours rapporté (Reported Speech)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-08-reported-speech', note: 'Rédigé' },
  { order: 9, part: 'Partie 3 : Transformer et questionner', title: 'Voix active et voix passive (Passive Voice)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-09-passive-voice', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : Transformer et questionner', title: 'Les mots interrogatifs (Question Words)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-10-question-words', note: 'Rédigé' },
  { order: 11, part: 'Partie 4 : Comparer, préciser et relier les idées', title: 'Comparatifs et superlatifs', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-11-comparatives-superlatives', note: 'Rédigé' },
  { order: 12, part: 'Partie 4 : Comparer, préciser et relier les idées', title: 'Les relatives (Relative Clauses)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-12-relative-clauses', note: 'Rédigé' },
  { order: 13, part: 'Partie 4 : Comparer, préciser et relier les idées', title: 'Les modaux (Modals)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-13-modals', note: 'Rédigé' },
  { order: 14, part: 'Partie 4 : Comparer, préciser et relier les idées', title: 'Les mots de liaison (Linking Words)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-14-linking-words', note: 'Rédigé' },
  { order: 15, part: 'Partie 4 : Comparer, préciser et relier les idées', title: 'L’inversion en tête de phrase (Fronting)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-15-fronting-inversion', note: 'Rédigé' },
  { order: 16, part: 'Partie 5 : Les mots et les tournures utiles', title: 'Prépositions et verbes à particule (Phrasal Verbs)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-16-phrasal-verbs', note: 'Rédigé' },
  { order: 17, part: 'Partie 5 : Les mots et les tournures utiles', title: 'Noms et adjectifs composés', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-17-compound-nouns-adjectives', note: 'Rédigé' },
  { order: 18, part: 'Partie 5 : Les mots et les tournures utiles', title: 'La concession (No matter…)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-18-no-matter', note: 'Rédigé' },
  { order: 19, part: 'Partie 5 : Les mots et les tournures utiles', title: 'Les question tags', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-19-question-tags', note: 'Rédigé' },
  { order: 20, part: 'Partie 5 : Les mots et les tournures utiles', title: 'Le gérondif (The Gerunds)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-20-gerunds', note: 'Rédigé' },
  { order: 21, part: 'Partie 5 : Les mots et les tournures utiles', title: 'La formation des mots (Word Building)', duration: '2 h', status: 'terminée', lessonId: '2nde-ang-21-word-building', note: 'Rédigé' }
];

export const LESSONS_2NDE_HISTOIRE_PLAN = [
  { order: 1, part: 'Partie 1 : Introduction', title: 'Histoire : définition, objet et importance', duration: '1 h', status: 'terminée', lessonId: '2nde-hist-01-definition-objet-importance', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Introduction', title: 'Problématique de l’histoire africaine : sources et procédés d’investigation', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-02-problematique-histoire-africaine', note: 'Rédigé' },
  { order: 3, part: 'Partie 2 : La préhistoire africaine', title: 'L’Afrique, berceau de l’humanité', duration: '1 h', status: 'terminée', lessonId: '2nde-hist-03-afrique-berceau-humanite', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : La préhistoire africaine', title: 'Les civilisations paléolithiques', duration: '1 h', status: 'terminée', lessonId: '2nde-hist-04-civilisations-paleolithiques', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : La préhistoire africaine', title: 'La révolution néolithique et ses conséquences', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-05-revolution-neolithique', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : La préhistoire africaine', title: 'Préhistoire et protohistoire du Sénégal', duration: '3 h', status: 'terminée', lessonId: '2nde-hist-06-prehistoire-protohistoire-senegal', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : La préhistoire africaine', title: 'Exercices à la technique de la dissertation (activité de consolidation)', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-07-technique-dissertation', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Les civilisations de l’Afrique ancienne', title: 'La civilisation de l’Égypte pharaonique', duration: '3 h', status: 'terminée', lessonId: '2nde-hist-08-egypte-pharaonique', note: 'Rédigé' },
  { order: 9, part: 'Partie 3 : Les civilisations de l’Afrique ancienne', title: 'Axoum', duration: '1 h', status: 'terminée', lessonId: '2nde-hist-09-axoum', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : Les civilisations de l’Afrique ancienne', title: 'La Méditerranée et le monde noir : contacts, échanges, migrations, influences culturelles', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-10-mediterranee-monde-noir', note: 'Rédigé' },
  { order: 11, part: 'Partie 3 : Les civilisations de l’Afrique ancienne', title: 'Parenté entre la civilisation égyptienne et le reste de l’Afrique : exemple du Sénégal (activité de consolidation)', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-11-parente-egypte-afrique-senegal', note: 'Rédigé' },
  { order: 12, part: 'Partie 4 : L’Afrique occidentale du VIIe au XVIIe siècle', title: 'Le processus d’islamisation en Afrique occidentale', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-13-islamisation-afrique-occidentale', note: 'Rédigé' },
  { order: 13, part: 'Partie 4 : L’Afrique occidentale du VIIe au XVIIe siècle', title: 'L’empire du Jolof', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-14-empire-jolof', note: 'Rédigé' },
  { order: 14, part: 'Partie 4 : L’Afrique occidentale du VIIe au XVIIe siècle', title: 'L’empire du Gaabu', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-15-empire-gaabu', note: 'Rédigé' },
  { order: 15, part: 'Partie 4 : L’Afrique occidentale du VIIe au XVIIe siècle', title: 'Exercices à la technique du commentaire historique (activité de consolidation)', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-16-technique-commentaire', note: 'Rédigé' },
  { order: 16, part: 'Partie 5 : La traite négrière et ses conséquences', title: 'La traite arabe : origines, extensions, conséquences en Afrique et en Asie', duration: '1 h', status: 'terminée', lessonId: '2nde-hist-17-traite-arabe', note: 'Rédigé' },
  { order: 17, part: 'Partie 5 : La traite négrière et ses conséquences', title: 'La traite atlantique', duration: '3 h', status: 'terminée', lessonId: '2nde-hist-18-traite-atlantique', note: 'Rédigé' },
  { order: 18, part: 'Partie 5 : La traite négrière et ses conséquences', title: 'Dossier sur la traite au Sénégal (activité de consolidation)', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-19-dossier-traite-senegal', note: 'Rédigé' },
  { order: 19, part: 'Partie 6 : L’Afrique du XVIIIe siècle à la veille de la poussée impérialiste', title: 'La révolution Torodo', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-20-revolution-torodo', note: 'Rédigé' },
  { order: 20, part: 'Partie 6 : L’Afrique du XVIIIe siècle à la veille de la poussée impérialiste', title: 'L’empire d’El Hadji Omar Tall', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-21-empire-el-hadji-omar', note: 'Rédigé' },
  { order: 21, part: 'Partie 6 : L’Afrique du XVIIIe siècle à la veille de la poussée impérialiste', title: 'L’empire zoulou de Tchaka', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-22-empire-zoulou-tchaka', note: 'Rédigé' },
  { order: 22, part: 'Partie 7 : L’Europe et l’Amérique de 1776 à 1870', title: 'La révolution américaine', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-23-revolution-americaine', note: 'Rédigé' },
  { order: 23, part: 'Partie 7 : L’Europe et l’Amérique de 1776 à 1870', title: 'La révolution française de 1789', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-24-revolution-francaise', note: 'Rédigé' },
  { order: 24, part: 'Partie 7 : L’Europe et l’Amérique de 1776 à 1870', title: 'L’indépendance d’Haïti', duration: '2 h', status: 'terminée', lessonId: '2nde-hist-25-independance-haiti', note: 'Rédigé' }
];

export const LESSONS_2NDE_GEO_PLAN = [
  { order: 1, part: 'Partie 1 : La Terre dans le système solaire', title: 'Les moyens de connaissance de l’Univers', duration: '1 h', status: 'terminée', lessonId: '2nde-geo-01-moyens-connaissance-univers', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : La Terre dans le système solaire', title: 'Les mouvements de la Terre', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-02-mouvements-terre', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : La Terre dans le système solaire', title: 'TP : les planètes du système solaire ; les formes de représentation de la Terre', duration: '3 h', status: 'terminée', lessonId: '2nde-geo-03-tp-planetes-projections', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : La planète Terre : continents, océans et mers', title: 'La répartition des continents et des océans', duration: '1 h', status: 'terminée', lessonId: '2nde-geo-04-repartition-continents-oceans', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : La planète Terre : continents, océans et mers', title: 'Les eaux marines', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-05-eaux-marines', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : La planète Terre : continents, océans et mers', title: 'TP : planisphère schématique de la répartition des océans, des mers et des courants marins', duration: '1 h', status: 'terminée', lessonId: '2nde-geo-06-tp-planisphere-oceans-courants', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : La planète Terre : les climats', title: 'L’atmosphère : structure et composition', duration: '1 h', status: 'terminée', lessonId: '2nde-geo-07-atmosphere-structure-composition', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : La planète Terre : les climats', title: 'Les facteurs du climat', duration: '3 h', status: 'terminée', lessonId: '2nde-geo-08-facteurs-du-climat', note: 'Rédigé' },
  { order: 9, part: 'Partie 3 : La planète Terre : les climats', title: 'Les éléments du climat', duration: '1 h', status: 'terminée', lessonId: '2nde-geo-09-elements-du-climat', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : La planète Terre : les climats', title: 'TP : carte de la répartition des climats de la Terre et construction de diagrammes', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-10-tp-carte-climats-diagrammes', note: 'Rédigé' },
  { order: 11, part: 'Partie 4 : La planète Terre : les reliefs', title: 'La tectonique des plaques et l’isostasie', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-11-tectonique-plaques-isostasie', note: 'Rédigé' },
  { order: 12, part: 'Partie 4 : La planète Terre : les reliefs', title: 'Les roches', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-12-les-roches', note: 'Rédigé' },
  { order: 13, part: 'Partie 4 : La planète Terre : les reliefs', title: 'Les grands types de structure et leur répartition', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-13-types-de-structures', note: 'Rédigé' },
  { order: 14, part: 'Partie 4 : La planète Terre : les reliefs', title: 'L’érosion', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-14-erosion', note: 'Rédigé' },
  { order: 15, part: 'Partie 4 : La planète Terre : les reliefs', title: 'Les formes de relief terrestre et leur répartition', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-15-formes-relief-terrestre', note: 'Rédigé' },
  { order: 16, part: 'Partie 4 : La planète Terre : les reliefs', title: 'TP : carte de localisation des formes de relief ; initiation à la coupe topographique', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-16-tp-carte-reliefs-coupe-topographique', note: 'Rédigé' },
  { order: 17, part: 'Partie 5 : Les « régions naturelles » du globe et leurs potentialités', title: 'Les régions intertropicales', duration: '3 h', status: 'terminée', lessonId: '2nde-geo-17-regions-intertropicales', note: 'Rédigé' },
  { order: 18, part: 'Partie 5 : Les « régions naturelles » du globe et leurs potentialités', title: 'Les régions tempérées', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-18-regions-temperees', note: 'Rédigé' },
  { order: 19, part: 'Partie 5 : Les « régions naturelles » du globe et leurs potentialités', title: 'Les régions polaires', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-19-regions-polaires', note: 'Rédigé' },
  { order: 20, part: 'Partie 5 : Les « régions naturelles » du globe et leurs potentialités', title: 'L’originalité des montagnes et des littoraux', duration: '2 h', status: 'terminée', lessonId: '2nde-geo-20-originalite-montagnes-littoraux', note: 'Rédigé' }
];

export const LESSONS_2NDE_PC_PLAN = [
  { order: 1, part: 'Partie 1 : Physique — Électricité et électronique', title: 'P1. Phénomènes d’électrisation', duration: '3 h', status: 'terminée', lessonId: '2nde-pc-01-electrisation', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Physique — Électricité et électronique', title: 'P2. Généralités sur le courant électrique', duration: '3 h', status: 'terminée', lessonId: '2nde-pc-02-generalites-courant', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Physique — Électricité et électronique', title: 'P3. Intensité du courant électrique', duration: '5 h', status: 'terminée', lessonId: '2nde-pc-03-intensite-courant', note: 'Rédigé' },
  { order: 4, part: 'Partie 1 : Physique — Électricité et électronique', title: 'P4. Tension électrique', duration: '5 h', status: 'terminée', lessonId: '2nde-pc-04-tension-electrique', note: 'Rédigé' },
  { order: 5, part: 'Partie 1 : Physique — Électricité et électronique', title: 'P5. Dipôles passifs', duration: '6 h', status: 'terminée', lessonId: '2nde-pc-05-dipoles-passifs', note: 'Rédigé' },
  { order: 6, part: 'Partie 1 : Physique — Électricité et électronique', title: 'P6. Dipôles actifs (Série S)', duration: '4 h', status: 'terminée', lessonId: '2nde-pc-06-dipoles-actifs', note: 'Rédigé' },
  { order: 7, part: 'Partie 1 : Physique — Électricité et électronique', title: 'P7. Amplificateur opérationnel : amplification d’une tension (Série S)', duration: '6 h', status: 'terminée', lessonId: '2nde-pc-07-amplificateur-operationnel', note: 'Rédigé' },
  { order: 8, part: 'Partie 2 : Physique — Mécanique', title: 'P8. Généralités sur le mouvement', duration: '5 h', status: 'terminée', lessonId: '2nde-pc-08-mouvement-vitesse', note: 'Rédigé' },
  { order: 9, part: 'Partie 2 : Physique — Mécanique', title: 'P9. Généralités sur les forces', duration: '4 h', status: 'terminée', lessonId: '2nde-pc-09-forces-interactions', note: 'Rédigé' },
  { order: 10, part: 'Partie 2 : Physique — Mécanique', title: 'P10. Le poids – La masse – Relation entre poids et masse', duration: '5 h', status: 'terminée', lessonId: '2nde-pc-10-poids-masse', note: 'Rédigé' },
  { order: 11, part: 'Partie 2 : Physique — Mécanique', title: 'P11. Équilibre d’un solide soumis à des forces non parallèles (Série S)', duration: '6 h', status: 'terminée', lessonId: '2nde-pc-11-equilibre-forces-non-paralleles', note: 'Rédigé' },
  { order: 12, part: 'Partie 2 : Physique — Mécanique', title: 'P12. Équilibre d’un solide mobile autour d’un axe (Série S)', duration: '5 h', status: 'terminée', lessonId: '2nde-pc-12-equilibre-solide-axe', note: 'Rédigé' },
  { order: 13, part: 'Partie 3 : Physique — Optique (Série S)', title: 'P13. Propagation rectiligne de la lumière (Série S)', duration: '3 h', status: 'terminée', lessonId: '2nde-pc-13-propagation-lumiere', note: 'Rédigé' },
  { order: 14, part: 'Partie 3 : Physique — Optique (Série S)', title: 'P14. Réflexion de la lumière (Série S)', duration: '5 h', status: 'terminée', lessonId: '2nde-pc-14-reflexion-lumiere', note: 'Rédigé' },
  { order: 15, part: 'Partie 3 : Physique — Optique (Série S)', title: 'P15. Réfraction – Dispersion de la lumière (Série S)', duration: '7 h', status: 'terminée', lessonId: '2nde-pc-15-refraction-dispersion', note: 'Rédigé' },
  { order: 16, part: 'Partie 4 : Chimie — Structure de la matière', title: 'C1. Mélanges et corps purs', duration: '5 h', status: 'terminée', lessonId: '2nde-pc-16-c1-melanges-corps-purs', note: 'Rédigé' },
  { order: 17, part: 'Partie 4 : Chimie — Structure de la matière', title: 'C2. Éléments, atomes et classification périodique', duration: '5 h', status: 'terminée', lessonId: '2nde-pc-17-c2-atomes-classification', note: 'Rédigé' },
  { order: 18, part: 'Partie 4 : Chimie — Structure de la matière', title: 'C3. Liaisons chimiques (Série S)', duration: '4 h', status: 'terminée', lessonId: '2nde-pc-18-c3-liaisons-chimiques', note: 'Rédigé' },
  { order: 19, part: 'Partie 5 : Chimie — Quantités de matière et transformations', title: 'C4. Mole et grandeurs molaires', duration: '4 h', status: 'terminée', lessonId: '2nde-pc-19-c4-mole-grandeurs-molaires', note: 'Rédigé' },
  { order: 20, part: 'Partie 5 : Chimie — Quantités de matière et transformations', title: 'C5. Réactions chimiques et équation-bilan', duration: '5 h', status: 'terminée', lessonId: '2nde-pc-20-c5-reactions-chimiques-bilan', note: 'Rédigé' },
  { order: 21, part: 'Partie 6 : Chimie — Solutions aqueuses', title: 'C6. Généralités sur les solutions aqueuses (Série S)', duration: '4 h', status: 'terminée', lessonId: '2nde-pc-21-c6-solutions-aqueuses', note: 'Rédigé' },
  { order: 22, part: 'Partie 6 : Chimie — Solutions aqueuses', title: 'C7. Solution aqueuse acide', duration: '6 h', status: 'terminée', lessonId: '2nde-pc-22-c7-solution-acide', note: 'Rédigé' },
  { order: 23, part: 'Partie 6 : Chimie — Solutions aqueuses', title: 'C8. Solution aqueuse basique', duration: '6 h', status: 'terminée', lessonId: '2nde-pc-23-c8-solution-basique', note: 'Rédigé' },
  { order: 24, part: 'Partie 6 : Chimie — Solutions aqueuses', title: 'C9. Notion de pH – Indicateurs colorés et dosage', duration: '6 h', status: 'terminée', lessonId: '2nde-pc-24-c9-ph-dosage-acido-basique', note: 'Rédigé' },
  { order: 25, part: 'Partie 6 : Chimie — Solutions aqueuses', title: 'C10. Caractérisation de quelques ions (Série S)', duration: '3 h', status: 'terminée', lessonId: '2nde-pc-25-c10-caracterisation-ions', note: 'Rédigé' }
];

export const LESSONS_2NDE_SVT_PLAN = [
  { order: 1, part: 'Partie 1 : Les notions fondamentales d’écologie', title: 'Structure d’un écosystème', duration: '8 h', status: 'terminée', lessonId: '2nde-svt-01-structure-ecosysteme', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Les notions fondamentales d’écologie', title: 'Fonctionnement et évolution de l’écosystème', duration: '12 h', status: 'terminée', lessonId: '2nde-svt-02-fonctionnement-ecosysteme', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Les notions fondamentales d’écologie', title: 'Diversité et répartition des écosystèmes au Sénégal', duration: '4 h', status: 'terminée', lessonId: '2nde-svt-03-ecosystemes-senegal', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Les ressources naturelles et leur gestion', title: 'Les sols', duration: '4 h', status: 'terminée', lessonId: '2nde-svt-04-les-sols', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Les ressources naturelles et leur gestion', title: 'L’eau', duration: '4 h', status: 'terminée', lessonId: '2nde-svt-05-eau', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Les ressources naturelles et leur gestion', title: 'L’énergie', duration: '4 h', status: 'terminée', lessonId: '2nde-svt-06-energie', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : L’aménagement de l’espace', title: 'L’espace rural', duration: '4 h', status: 'terminée', lessonId: '2nde-svt-07-espace-rural', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : L’aménagement de l’espace', title: 'L’espace urbain', duration: '4 h', status: 'terminée', lessonId: '2nde-svt-08-espace-urbain', note: 'Rédigé' },
  { order: 9, part: 'Partie 4 : L’espèce, la variation et l’évolution (Série S)', title: 'L’espèce et la variation (Série S)', duration: '3 h', status: 'terminée', lessonId: '2nde-svt-09-espece-variation', note: 'Rédigé' },
  { order: 10, part: 'Partie 4 : L’espèce, la variation et l’évolution (Série S)', title: 'L’évolution des êtres vivants (Série S)', duration: '3 h', status: 'terminée', lessonId: '2nde-svt-10-evolution-etres-vivants', note: 'Rédigé' }
];

export const LESSONS_2NDE_ECONOMIE_PLAN = [
  { order: 1, part: 'Partie 1 : L’objet et les méthodes de la science économique', title: 'Les notions de biens et de besoins économiques', duration: '3 h', status: 'terminée', lessonId: '2nde-eco-01-biens-besoins', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : L’objet et les méthodes de la science économique', title: 'Les principaux courants de pensée économique', duration: '2 h', status: 'terminée', lessonId: '2nde-eco-02-courants-pensee', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : L’objet et les méthodes de la science économique', title: 'Les relations de la science économique avec les autres sciences et techniques', duration: '2 h', status: 'terminée', lessonId: '2nde-eco-03-relations-autres-sciences', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Méthodologie 1 — Étude préliminaire d’un texte économique', title: 'Méthodologie 1 : Étude préliminaire d’un texte économique', duration: '6 h', status: 'terminée', lessonId: '2nde-eco-04-etude-texte-economique', note: 'Rédigé' },
  { order: 5, part: 'Partie 3 : La comptabilité nationale', title: 'Définition et rôle de la comptabilité nationale', duration: '2 h', status: 'terminée', lessonId: '2nde-eco-05-comptabilite-nationale-role', note: 'Rédigé' },
  { order: 6, part: 'Partie 3 : La comptabilité nationale', title: 'Les secteurs institutionnels et le circuit économique', duration: '6 h', status: 'terminée', lessonId: '2nde-eco-06-secteurs-circuit-economique', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : La comptabilité nationale', title: 'Les opérations de la comptabilité nationale', duration: '2 h', status: 'terminée', lessonId: '2nde-eco-07-operations-comptabilite', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : La comptabilité nationale', title: 'Les agrégats de la comptabilité nationale', duration: '6 h', status: 'terminée', lessonId: '2nde-eco-08-agregats-comptabilite', note: 'Rédigé' },
  { order: 9, part: 'Partie 4 : Méthodologie 2 — Étude préliminaire d’un tableau statistique', title: 'Méthodologie 2 : Étude préliminaire d’un tableau statistique', duration: '8 h', status: 'terminée', lessonId: '2nde-eco-09-tableau-statistique', note: 'Rédigé' },
  { order: 10, part: 'Partie 5 : La production', title: 'Le facteur travail : les indicateurs démographiques', duration: '6 h', status: 'terminée', lessonId: '2nde-eco-10-facteur-travail-demographie', note: 'Rédigé' },
  { order: 11, part: 'Partie 5 : La production', title: 'Le facteur travail : les indicateurs d’activité', duration: '6 h', status: 'terminée', lessonId: '2nde-eco-11-facteur-travail-activite', note: 'Rédigé' },
  { order: 12, part: 'Partie 5 : La production', title: 'La répartition de la population active', duration: '2 h', status: 'terminée', lessonId: '2nde-eco-12-repartition-population-active', note: 'Rédigé' },
  { order: 13, part: 'Partie 5 : La production', title: 'L’efficacité du facteur travail', duration: '4 h', status: 'terminée', lessonId: '2nde-eco-13-efficacite-travail', note: 'Rédigé' },
  { order: 14, part: 'Partie 5 : La production', title: 'Le facteur capital', duration: '4 h', status: 'terminée', lessonId: '2nde-eco-14-facteur-capital', note: 'Rédigé' },
  { order: 15, part: 'Partie 5 : La production', title: 'La combinaison des facteurs de production', duration: '6 h', status: 'terminée', lessonId: '2nde-eco-15-combinaison-facteurs', note: 'Rédigé' }
];

export const LESSONS_1ERE_PHILO_PLAN = [
  { order: 1, part: 'Philosophie — Première', title: 'Qu’est-ce que philosopher ?', duration: '2 h', status: 'terminée', lessonId: '1ere-philo-01-quest-ce-que-philosopher', note: 'Rédigé' },
  { order: 2, part: 'Philosophie — Première', title: 'Aperçu des quatre domaines du programme', duration: '2 h', status: 'terminée', lessonId: '1ere-philo-02-apercu-quatre-domaines', note: 'Rédigé' },
  { order: 3, part: 'Philosophie — Première', title: 'Méthode : la dissertation et l’explication de texte', duration: '2 h', status: 'terminée', lessonId: '1ere-philo-03-methode-dissertation-explication', note: 'Rédigé' },
  { order: 4, part: 'Philosophie — Première', title: 'Aux sources : avant la philosophie', duration: '2 h', status: 'terminée', lessonId: '1ere-philo-04-avant-la-philosophie', note: 'Rédigé' },
  { order: 5, part: 'Philosophie — Première', title: 'La naissance de la philosophie', duration: '2 h', status: 'terminée', lessonId: '1ere-philo-05-naissance-philosophie', note: 'Rédigé' },
  { order: 6, part: 'Philosophie — Première', title: 'Le tournant socratique', duration: '2 h', status: 'terminée', lessonId: '1ere-philo-06-tournant-socratique', note: 'Rédigé' },
  { order: 7, part: 'Philosophie — Première', title: 'De l’Antiquité tardive au Moyen Âge', duration: '2 h', status: 'terminée', lessonId: '1ere-philo-07-antiquite-tardive-moyen-age', note: 'Rédigé' },
  { order: 8, part: 'Philosophie — Première', title: 'Les Temps modernes', duration: '2 h', status: 'terminée', lessonId: '1ere-philo-08-temps-modernes', note: 'Rédigé' },
  { order: 9, part: 'Philosophie — Première', title: 'L’époque contemporaine', duration: '2 h', status: 'terminée', lessonId: '1ere-philo-09-epoque-contemporaine', note: 'Rédigé' }
];

export const LESSONS_1ERE_FRANCAIS_PLAN = [
  { order: 1, part: 'Français — Première', title: 'Le roman, le récit et la nouvelle', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-01-roman-recit-nouvelle', note: 'Rédigé' },
  { order: 2, part: 'Français — Première', title: 'La poésie', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-02-la-poesie', note: 'Rédigé' },
  { order: 3, part: 'Français — Première', title: 'Le théâtre', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-03-le-theatre', note: 'Rédigé' },
  { order: 4, part: 'Français — Première', title: 'L’essai et la littérature d’idées', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-04-essai-litterature-idees', note: 'Rédigé' },
  { order: 5, part: 'Français — Première', title: 'Le romantisme', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-05-le-romantisme', note: 'Rédigé' },
  { order: 6, part: 'Français — Première', title: 'Le Parnasse', duration: '1 h', status: 'terminée', lessonId: '1ere-fr-06-le-parnasse', note: 'Rédigé' },
  { order: 7, part: 'Français — Première', title: 'Le symbolisme', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-07-le-symbolisme', note: 'Rédigé' },
  { order: 8, part: 'Français — Première', title: 'Le réalisme', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-08-le-realisme', note: 'Rédigé' },
  { order: 9, part: 'Français — Première', title: 'Le naturalisme', duration: '1 h', status: 'terminée', lessonId: '1ere-fr-09-le-naturalisme', note: 'Rédigé' },
  { order: 10, part: 'Français — Première', title: 'La Négritude', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-10-la-negritude', note: 'Rédigé' },
  { order: 11, part: 'Français — Première', title: 'Le roman négro-africain', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-11-roman-negro-africain', note: 'Rédigé' },
  { order: 12, part: 'Français — Première', title: 'La littérature africaine et francophone', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-12-litterature-africaine-francophone', note: 'Rédigé' },
  { order: 13, part: 'Français — Première', title: 'Les figures de style', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-13-figures-de-style', note: 'Rédigé' },
  { order: 14, part: 'Français — Première', title: 'L’étude de la langue', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-14-etude-de-la-langue', note: 'Rédigé' },
  { order: 15, part: 'Français — Première', title: 'Le commentaire composé', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-15-commentaire-compose', note: 'Rédigé' },
  { order: 16, part: 'Français — Première', title: 'La dissertation littéraire', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-16-la-dissertation', note: 'Rédigé' },
  { order: 17, part: 'Français — Première', title: 'L’écriture d’invention', duration: '1 h', status: 'terminée', lessonId: '1ere-fr-17-ecriture-invention', note: 'Rédigé' },
  { order: 18, part: 'Français — Première', title: 'Le résumé et la discussion', duration: '2 h', status: 'terminée', lessonId: '1ere-fr-18-resume-et-discussion', note: 'Rédigé' }
];

export const LESSONS_1ERE_ANGLAIS_PLAN = [
  { order: 1, part: 'Anglais — Première', title: 'Present Tenses: Simple, Continuous and Perfect', duration: '45 min', status: 'terminée', lessonId: '1ere-anglais-01-present-tenses', note: 'Rédigé' },
  { order: 2, part: 'Anglais — Première', title: 'Past Simple, Past Continuous and Past Perfect', duration: '45 min', status: 'terminée', lessonId: '1ere-anglais-02-past-tenses', note: 'Rédigé' },
  { order: 3, part: 'Anglais — Première', title: 'Expressing the Future', duration: '40 min', status: 'terminée', lessonId: '1ere-anglais-03-future-forms', note: 'Rédigé' },
  { order: 4, part: 'Anglais — Première', title: 'The Passive Voice', duration: '45 min', status: 'terminée', lessonId: '1ere-anglais-04-passive-voice', note: 'Rédigé' },
  { order: 5, part: 'Anglais — Première', title: 'Modal Verbs and Modal + Have + Past Participle', duration: '45 min', status: 'terminée', lessonId: '1ere-anglais-05-modals-perfect', note: 'Rédigé' },
  { order: 6, part: 'Anglais — Première', title: 'Conditionals (Types 0, 1, 2, 3 and Mixed)', duration: '45 min', status: 'terminée', lessonId: '1ere-anglais-06-conditionals', note: 'Rédigé' },
  { order: 7, part: 'Anglais — Première', title: 'Subjunctive and Unreal Past', duration: '45 min', status: 'terminée', lessonId: '1ere-anglais-07-subjunctive-unreal-past', note: 'Rédigé' },
  { order: 8, part: 'Anglais — Première', title: 'Phrasal Verbs', duration: '40 min', status: 'terminée', lessonId: '1ere-anglais-08-phrasal-verbs', note: 'Rédigé' },
  { order: 9, part: 'Anglais — Première', title: 'Compound Nouns', duration: '35 min', status: 'terminée', lessonId: '1ere-anglais-09-compound-nouns', note: 'Rédigé' },
  { order: 10, part: 'Anglais — Première', title: 'Relative Clauses', duration: '45 min', status: 'terminée', lessonId: '1ere-anglais-10-relative-clauses', note: 'Rédigé' },
  { order: 11, part: 'Anglais — Première', title: 'Comparatives, Superlatives and Degree', duration: '40 min', status: 'terminée', lessonId: '1ere-anglais-11-comparatives-superlatives', note: 'Rédigé' },
  { order: 12, part: 'Anglais — Première', title: 'Adverbs: Formation and Position', duration: '40 min', status: 'terminée', lessonId: '1ere-anglais-12-adverbs', note: 'Rédigé' },
  { order: 13, part: 'Anglais — Première', title: 'Question Formation and Question Tags', duration: '40 min', status: 'terminée', lessonId: '1ere-anglais-13-questions-tags', note: 'Rédigé' },
  { order: 14, part: 'Anglais — Première', title: 'Negative Inversion for Emphasis', duration: '45 min', status: 'terminée', lessonId: '1ere-anglais-14-negative-inversion', note: 'Rédigé' },
  { order: 15, part: 'Anglais — Première', title: 'Subordinating Conjunctions', duration: '40 min', status: 'terminée', lessonId: '1ere-anglais-15-subordinating-conjunctions', note: 'Rédigé' },
  { order: 16, part: 'Anglais — Première', title: 'Prepositions of Time, Place and Dependent Prepositions', duration: '40 min', status: 'terminée', lessonId: '1ere-anglais-16-prepositions', note: 'Rédigé' },
  { order: 17, part: 'Anglais — Première', title: 'Reported Speech', duration: '45 min', status: 'terminée', lessonId: '1ere-anglais-17-reported-speech', note: 'Rédigé' },
  { order: 18, part: 'Anglais — Première', title: 'Expressing Preference and Regret', duration: '40 min', status: 'terminée', lessonId: '1ere-anglais-18-preference-regret', note: 'Rédigé' },
  { order: 19, part: 'Anglais — Première', title: 'Comparing, Similarity and Difference', duration: '35 min', status: 'terminée', lessonId: '1ere-anglais-19-comparing-contrast', note: 'Rédigé' },
  { order: 20, part: 'Anglais — Première', title: 'Necessity, Obligation, Capacity and Possibility', duration: '40 min', status: 'terminée', lessonId: '1ere-anglais-20-necessity-obligation-capacity', note: 'Rédigé' }
];

export const LESSONS_1ERE_ECONOMIE_PLAN = [
  { order: 1, part: 'Économie générale — Première L2', title: 'Le marché : notion, typologie et offre/demande', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-01-marche-offre-demande', note: 'Rédigé' },
  { order: 2, part: 'Économie générale — Première L2', title: 'L’élasticité de la demande et de l’offre', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-02-elasticite', note: 'Rédigé' },
  { order: 3, part: 'Économie générale — Première L2', title: 'La formation des prix en concurrence pure et parfaite', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-03-concurrence-pure-parfaite', note: 'Rédigé' },
  { order: 4, part: 'Économie générale — Première L2', title: 'La formation des prix en monopole', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-04-monopole', note: 'Rédigé' },
  { order: 5, part: 'Économie générale — Première L2', title: 'Concurrence monopolistique et oligopole', duration: '40 min', status: 'terminée', lessonId: '1ere-eco-05-concurrence-imparfaite', note: 'Rédigé' },
  { order: 6, part: 'Économie générale — Première L2', title: 'La régulation des prix par l’État', duration: '40 min', status: 'terminée', lessonId: '1ere-eco-06-regulation-etat', note: 'Rédigé' },
  { order: 7, part: 'Économie générale — Première L2', title: 'Le rôle économique des prix', duration: '35 min', status: 'terminée', lessonId: '1ere-eco-07-role-prix', note: 'Rédigé' },
  { order: 8, part: 'Économie générale — Première L2', title: 'Dysfonctionnements et limites du marché', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-08-limites-marche', note: 'Rédigé' },
  { order: 9, part: 'Économie générale — Première L2', title: 'Méthodologie 1 : Exploitation de texte et de tableau', duration: '40 min', status: 'terminée', lessonId: '1ere-eco-09-methodo-texte-tableau', note: 'Rédigé' },
  { order: 10, part: 'Économie générale — Première L2', title: 'La consommation : déterminants et lois d’Engel', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-10-consommation-lois-engel', note: 'Rédigé' },
  { order: 11, part: 'Économie générale — Première L2', title: 'Évolution de la consommation et niveau de vie', duration: '35 min', status: 'terminée', lessonId: '1ere-eco-11-niveau-vie', note: 'Rédigé' },
  { order: 12, part: 'Économie générale — Première L2', title: 'L’épargne : formes, motifs et déterminants', duration: '40 min', status: 'terminée', lessonId: '1ere-eco-12-epargne', note: 'Rédigé' },
  { order: 13, part: 'Économie générale — Première L2', title: 'Fonction de consommation et propensions', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-13-fonction-consommation', note: 'Rédigé' },
  { order: 14, part: 'Économie générale — Première L2', title: 'Capacité et besoin de financement', duration: '40 min', status: 'terminée', lessonId: '1ere-eco-14-financement-economie', note: 'Rédigé' },
  { order: 15, part: 'Économie générale — Première L2', title: 'Méthodologie 2 : Calculs économiques essentiels', duration: '40 min', status: 'terminée', lessonId: '1ere-eco-15-methodo-calculs', note: 'Rédigé' },
  { order: 16, part: 'Économie générale — Première L2', title: 'Méthodologie 2 bis : Graphiques économiques', duration: '35 min', status: 'terminée', lessonId: '1ere-eco-16-methodo-graphiques', note: 'Rédigé' },
  { order: 17, part: 'Économie générale — Première L2', title: 'L’investissement : notion, typologie et mesure', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-17-investissement-fbcf', note: 'Rédigé' },
  { order: 18, part: 'Économie générale — Première L2', title: 'Les déterminants de l’investissement', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-18-determinants-investissement', note: 'Rédigé' },
  { order: 19, part: 'Économie générale — Première L2', title: 'Financement et effets de l’investissement', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-19-effets-investissement', note: 'Rédigé' },
  { order: 20, part: 'Économie générale — Première L2', title: 'Investissement public et infrastructures au Sénégal', duration: '40 min', status: 'terminée', lessonId: '1ere-eco-20-investissement-public-senegal', note: 'Rédigé' },
  { order: 21, part: 'Économie générale — Première L2', title: 'La monnaie : fonctions, formes et masse monétaire', duration: '40 min', status: 'terminée', lessonId: '1ere-eco-21-monnaie', note: 'Rédigé' },
  { order: 22, part: 'Économie générale — Première L2', title: 'La création monétaire et le rôle des banques', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-22-creation-monetaire', note: 'Rédigé' },
  { order: 23, part: 'Économie générale — Première L2', title: 'Le crédit et le financement de l’activité', duration: '40 min', status: 'terminée', lessonId: '1ere-eco-23-credit-financement', note: 'Rédigé' },
  { order: 24, part: 'Économie générale — Première L2', title: 'La BCEAO, le franc CFA et l’UEMOA', duration: '45 min', status: 'terminée', lessonId: '1ere-eco-24-bceao-uemoa', note: 'Rédigé' },
  { order: 25, part: 'Économie générale — Première L2', title: 'Méthodologie 3 : La question d’analyse économique', duration: '40 min', status: 'terminée', lessonId: '1ere-eco-25-methodo-question-analyse', note: 'Rédigé' }
];

export const LESSONS_1ERE_HISTOIRE_PLAN = [
  { order: 1, part: 'Histoire — Première', title: 'La Révolution industrielle en Europe', duration: '45 min', status: 'terminée', lessonId: '1ere-hist-01-revolution-industrielle', note: 'Rédigé' },
  { order: 2, part: 'Histoire — Première', title: 'Syndicalisme et doctrines socialistes', duration: '40 min', status: 'terminée', lessonId: '1ere-hist-02-syndicalisme-socialisme', note: 'Rédigé' },
  { order: 3, part: 'Histoire — Première', title: 'Méthodologie : commentaire et dissertation en histoire', duration: '40 min', status: 'terminée', lessonId: '1ere-hist-03-methodologie', note: 'Rédigé' },
  { order: 4, part: 'Histoire — Première', title: 'L’impérialisme en Afrique : causes, doctrines et méthodes', duration: '45 min', status: 'terminée', lessonId: '1ere-hist-04-imperialisme-afrique-causes', note: 'Rédigé' },
  { order: 5, part: 'Histoire — Première', title: 'La carte politique de l’Afrique en 1870', duration: '35 min', status: 'terminée', lessonId: '1ere-hist-05-carte-afrique-1870', note: 'Rédigé' },
  { order: 6, part: 'Histoire — Première', title: 'La Conférence de Berlin (1884-1885)', duration: '45 min', status: 'terminée', lessonId: '1ere-hist-06-conference-berlin', note: 'Rédigé' },
  { order: 7, part: 'Histoire — Première', title: 'La carte politique de l’Afrique en 1914', duration: '35 min', status: 'terminée', lessonId: '1ere-hist-07-carte-afrique-1914', note: 'Rédigé' },
  { order: 8, part: 'Histoire — Première', title: 'Les résistances africaines à la conquête coloniale', duration: '45 min', status: 'terminée', lessonId: '1ere-hist-08-resistances-africaines', note: 'Rédigé' },
  { order: 9, part: 'Histoire — Première', title: 'Résistances au Sénégal et en Afrique de l’Ouest', duration: '45 min', status: 'terminée', lessonId: '1ere-hist-09-resistances-senegal', note: 'Rédigé' },
  { order: 10, part: 'Histoire — Première', title: 'L’impérialisme en Asie et le modèle japonais', duration: '45 min', status: 'terminée', lessonId: '1ere-hist-10-imperialisme-asie', note: 'Rédigé' },
  { order: 11, part: 'Histoire — Première', title: 'L’impérialisme en Amérique latine et dans les Caraïbes', duration: '35 min', status: 'terminée', lessonId: '1ere-hist-11-imperialisme-amerique', note: 'Rédigé' },
  { order: 12, part: 'Histoire — Première', title: 'La Première Guerre mondiale (1914-1918)', duration: '45 min', status: 'terminée', lessonId: '1ere-hist-12-premiere-guerre-mondiale', note: 'Rédigé' },
  { order: 13, part: 'Histoire — Première', title: 'L’Afrique dans la Première Guerre mondiale', duration: '40 min', status: 'terminée', lessonId: '1ere-hist-13-afrique-1ere-gm', note: 'Rédigé' },
  { order: 14, part: 'Histoire — Première', title: 'La Révolution russe de 1917 et la naissance de l’URSS', duration: '45 min', status: 'terminée', lessonId: '1ere-hist-14-revolution-russe', note: 'Rédigé' },
  { order: 15, part: 'Histoire — Première', title: 'La Chine de 1911 à 1945', duration: '40 min', status: 'terminée', lessonId: '1ere-hist-15-chine-1911-1945', note: 'Rédigé' },
  { order: 16, part: 'Histoire — Première', title: 'La crise de 1929 et la montée des fascismes', duration: '45 min', status: 'terminée', lessonId: '1ere-hist-16-crise-1929-fascismes', note: 'Rédigé' },
  { order: 17, part: 'Histoire — Première', title: 'La faillite de la sécurité collective (1931-1939)', duration: '40 min', status: 'terminée', lessonId: '1ere-hist-17-faillite-securite-collective', note: 'Rédigé' },
  { order: 18, part: 'Histoire — Première', title: 'La Seconde Guerre mondiale (1939-1945)', duration: '45 min', status: 'terminée', lessonId: '1ere-hist-18-seconde-guerre-mondiale', note: 'Rédigé' },
  { order: 19, part: 'Histoire — Première', title: 'Le Sénégal pendant la Première Guerre mondiale', duration: '40 min', status: 'terminée', lessonId: '1ere-hist-19-senegal-1ere-gm', note: 'Rédigé' },
  { order: 20, part: 'Histoire — Première', title: 'Le Sénégal pendant la Seconde Guerre mondiale', duration: '45 min', status: 'terminée', lessonId: '1ere-hist-20-senegal-2nde-gm', note: 'Rédigé' },
  { order: 21, part: 'Histoire — Première', title: 'Vie économique et sociale du Sénégal (1914-1945)', duration: '40 min', status: 'terminée', lessonId: '1ere-hist-21-senegal-eco-1914-1945', note: 'Rédigé' }
];

export const LESSONS_1ERE_GEO_PLAN = [
  { order: 1, part: 'Géographie — Première', title: 'Les inégalités de développement dans le monde', duration: '45 min', status: 'terminée', lessonId: '1ere-geo-01-inegalites-developpement', note: 'Rédigé' },
  { order: 2, part: 'Géographie — Première', title: 'Groupes humains, langues et religions dans le monde', duration: '35 min', status: 'terminée', lessonId: '1ere-geo-02-groupes-langues-religions', note: 'Rédigé' },
  { order: 3, part: 'Géographie — Première', title: 'Les migrations humaines', duration: '40 min', status: 'terminée', lessonId: '1ere-geo-03-migrations', note: 'Rédigé' },
  { order: 4, part: 'Géographie — Première', title: 'Structures démographiques et transition démographique', duration: '45 min', status: 'terminée', lessonId: '1ere-geo-04-structures-transition-demographique', note: 'Rédigé' },
  { order: 5, part: 'Géographie — Première', title: 'TP : Pyramides des âges et diagrammes triangulaires', duration: '40 min', status: 'terminée', lessonId: '1ere-geo-05-tp-pyramides-diagrammes', note: 'Rédigé' },
  { order: 6, part: 'Géographie — Première', title: 'La répartition inégale de la population mondiale', duration: '40 min', status: 'terminée', lessonId: '1ere-geo-06-repartition-population', note: 'Rédigé' },
  { order: 7, part: 'Géographie — Première', title: 'TP : Calcul et cartographie des densités', duration: '35 min', status: 'terminée', lessonId: '1ere-geo-07-tp-densites', note: 'Rédigé' },
  { order: 8, part: 'Géographie — Première', title: 'Le milieu rural tropical traditionnel', duration: '40 min', status: 'terminée', lessonId: '1ere-geo-08-milieu-rural-tropical-traditionnel', note: 'Rédigé' },
  { order: 9, part: 'Géographie — Première', title: 'L’agriculture commerciale dans le monde tropical', duration: '40 min', status: 'terminée', lessonId: '1ere-geo-09-agriculture-commerciale-tropicale', note: 'Rédigé' },
  { order: 10, part: 'Géographie — Première', title: 'Les mutations récentes du milieu rural tropical', duration: '40 min', status: 'terminée', lessonId: '1ere-geo-10-mutations-rural-tropical', note: 'Rédigé' },
  { order: 11, part: 'Géographie — Première', title: 'Les campagnes d’Europe occidentale', duration: '40 min', status: 'terminée', lessonId: '1ere-geo-11-campagnes-europe', note: 'Rédigé' },
  { order: 12, part: 'Géographie — Première', title: 'Les campagnes des pays neufs', duration: '35 min', status: 'terminée', lessonId: '1ere-geo-12-campagnes-pays-neufs', note: 'Rédigé' },
  { order: 13, part: 'Géographie — Première', title: 'La pêche dans le monde et au Sénégal', duration: '45 min', status: 'terminée', lessonId: '1ere-geo-13-peche-monde-senegal', note: 'Rédigé' },
  { order: 14, part: 'Géographie — Première', title: 'Le milieu urbain : définition et fonctions des villes', duration: '35 min', status: 'terminée', lessonId: '1ere-geo-14-milieu-urbain-fonctions', note: 'Rédigé' },
  { order: 15, part: 'Géographie — Première', title: 'L’urbanisation dans le monde', duration: '40 min', status: 'terminée', lessonId: '1ere-geo-15-urbanisation-monde', note: 'Rédigé' },
  { order: 16, part: 'Géographie — Première', title: 'L’industrie dans la ville', duration: '35 min', status: 'terminée', lessonId: '1ere-geo-16-industrie-ville', note: 'Rédigé' },
  { order: 17, part: 'Géographie — Première', title: 'Commerce et services en milieu urbain', duration: '35 min', status: 'terminée', lessonId: '1ere-geo-17-commerce-services-ville', note: 'Rédigé' },
  { order: 18, part: 'Géographie — Première', title: 'Les problèmes urbains dans les villes du Tiers-Monde', duration: '45 min', status: 'terminée', lessonId: '1ere-geo-18-problemes-urbains-tiers-monde', note: 'Rédigé' },
  { order: 19, part: 'Géographie — Première', title: 'Transports et télécommunications dans la mondialisation', duration: '40 min', status: 'terminée', lessonId: '1ere-geo-19-transports-telecommunications', note: 'Rédigé' },
  { order: 20, part: 'Géographie — Première', title: 'Monnaie, banques et places boursières mondiales', duration: '35 min', status: 'terminée', lessonId: '1ere-geo-20-monnaie-bourses', note: 'Rédigé' },
  { order: 21, part: 'Géographie — Première', title: 'Le commerce mondial et l’échange inégal', duration: '45 min', status: 'terminée', lessonId: '1ere-geo-21-commerce-mondial-echange-inegal', note: 'Rédigé' },
  { order: 22, part: 'Géographie — Première', title: 'L’intégration économique régionale', duration: '45 min', status: 'terminée', lessonId: '1ere-geo-22-integration-regionale', note: 'Rédigé' }
];

export const LESSONS_1ERE_MATHS_PLAN = [
  { order: 1, part: 'Mathématiques — Première', title: 'Équations et inéquations du second degré', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-01-second-degre', note: 'Rédigé' },
  { order: 2, part: 'Mathématiques — Première', title: 'Polynômes, factorisation et division euclidienne', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-02-polynomes', note: 'Rédigé' },
  { order: 3, part: 'Mathématiques — Première', title: 'Équations irrationnelles et valeur absolue', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-03-irrationnelles-valeur-absolue', note: 'Rédigé' },
  { order: 4, part: 'Mathématiques — Première', title: 'Systèmes linéaires dans ℝ² et ℝ³ (Pivot de Gauss)', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-04-systemes-lineaires', note: 'Rédigé' },
  { order: 5, part: 'Mathématiques — Première', title: 'Barycentre dans le plan et dans l’espace', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-05-barycentre', note: 'Rédigé' },
  { order: 6, part: 'Mathématiques — Première', title: 'Produit scalaire dans le plan et applications', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-06-produit-scalaire', note: 'Rédigé' },
  { order: 7, part: 'Mathématiques — Première', title: 'Angles orientés et formules trigonométriques', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-07-trigonometrie-formules', note: 'Rédigé' },
  { order: 8, part: 'Mathématiques — Première', title: 'Équations et inéquations trigonométriques', duration: '40 min', status: 'terminée', lessonId: '1ere-maths-08-equations-trigo', note: 'Rédigé' },
  { order: 9, part: 'Mathématiques — Première', title: 'Géométrie dans l’espace et produit scalaire', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-09-geometrie-espace', note: 'Rédigé' },
  { order: 10, part: 'Mathématiques — Première', title: 'Dénombrement et binôme de Newton', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-10-denombrement', note: 'Rédigé' },
  { order: 11, part: 'Mathématiques — Première', title: 'Statistique à une et deux variables', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-11-statistiques', note: 'Rédigé' },
  { order: 12, part: 'Mathématiques — Première', title: 'Généralités sur les fonctions', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-12-generalites-fonctions', note: 'Rédigé' },
  { order: 13, part: 'Mathématiques — Première', title: 'Transformations de courbes et fonctions associées', duration: '35 min', status: 'terminée', lessonId: '1ere-maths-13-transformations-courbes', note: 'Rédigé' },
  { order: 14, part: 'Mathématiques — Première', title: 'Limites de fonctions et asymptotes', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-14-limites-asymptotes', note: 'Rédigé' },
  { order: 15, part: 'Mathématiques — Première', title: 'Continuité et Théorème des Valeurs Intermédiaires', duration: '40 min', status: 'terminée', lessonId: '1ere-maths-15-continuite-tvi', note: 'Rédigé' },
  { order: 16, part: 'Mathématiques — Première', title: 'Nombre dérivé, tangente et dérivées usuelles', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-16-derivation-base', note: 'Rédigé' },
  { order: 17, part: 'Mathématiques — Première', title: 'Dérivées composées et variations', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-17-derivation-composee-variations', note: 'Rédigé' },
  { order: 18, part: 'Mathématiques — Première', title: 'Étude complète de fonctions polynômes et rationnelles', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-18-etude-fonctions-rationnelles', note: 'Rédigé' },
  { order: 19, part: 'Mathématiques — Première', title: 'Étude de fonctions trigonométriques et irrationnelles', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-19-etude-trigo-irrationnelles', note: 'Rédigé' },
  { order: 20, part: 'Mathématiques — Première', title: 'Primitives d’une fonction continue', duration: '40 min', status: 'terminée', lessonId: '1ere-maths-20-primitives', note: 'Rédigé' },
  { order: 21, part: 'Mathématiques — Première', title: 'Suites numériques, arithmétiques et géométriques', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-21-suites-arith-geom', note: 'Rédigé' },
  { order: 22, part: 'Mathématiques — Première', title: 'Convergence des suites et récurrence', duration: '45 min', status: 'terminée', lessonId: '1ere-maths-22-convergence-recurrence', note: 'Rédigé' }
];

export const LESSONS_1ERE_SVT_PLAN = [
  { order: 1, part: 'SVT — Première', title: 'Organisation générale de la cellule', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-01-organisation-cellule', note: 'Rédigé' },
  { order: 2, part: 'SVT — Première', title: 'Ultrastructure et rôle des organites cellulaires', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-02-organites-cellulaires', note: 'Rédigé' },
  { order: 3, part: 'SVT — Première', title: 'Les échanges cellulaires : osmose et transports', duration: '45 min', status: 'terminée', lessonId: '1ere-svt-03-echanges-cellulaires', note: 'Rédigé' },
  { order: 4, part: 'SVT — Première', title: 'Les acides nucléiques : ADN, ARN et réplication', duration: '45 min', status: 'terminée', lessonId: '1ere-svt-04-adn-arn-replication', note: 'Rédigé' },
  { order: 5, part: 'SVT — Première', title: 'La synthèse des protéines : transcription et traduction', duration: '45 min', status: 'terminée', lessonId: '1ere-svt-05-synthese-proteines', note: 'Rédigé' },
  { order: 6, part: 'SVT — Première', title: 'Le cycle cellulaire et la mitose', duration: '45 min', status: 'terminée', lessonId: '1ere-svt-06-cycle-mitose', note: 'Rédigé' },
  { order: 7, part: 'SVT — Première', title: 'Chromosomes et caryotype', duration: '35 min', status: 'terminée', lessonId: '1ere-svt-07-chromosomes-caryotype', note: 'Rédigé' },
  { order: 8, part: 'SVT — Première', title: 'La méiose et la formation des gamètes', duration: '45 min', status: 'terminée', lessonId: '1ere-svt-08-meiose-gametes', note: 'Rédigé' },
  { order: 9, part: 'SVT — Première', title: 'Les aliments et leur composition', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-09-aliments-composition', note: 'Rédigé' },
  { order: 10, part: 'SVT — Première', title: 'La digestion des aliments et l’action des enzymes', duration: '45 min', status: 'terminée', lessonId: '1ere-svt-10-digestion-enzymes', note: 'Rédigé' },
  { order: 11, part: 'SVT — Première', title: 'L’absorption intestinale et le devenir des nutriments', duration: '35 min', status: 'terminée', lessonId: '1ere-svt-11-absorption-intestinale', note: 'Rédigé' },
  { order: 12, part: 'SVT — Première', title: 'La respiration cellulaire et l’ATP', duration: '45 min', status: 'terminée', lessonId: '1ere-svt-12-respiration-cellulaire', note: 'Rédigé' },
  { order: 13, part: 'SVT — Première', title: 'Les fermentations et le bilan énergétique comparé', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-13-fermentations', note: 'Rédigé' },
  { order: 14, part: 'SVT — Première', title: 'Les besoins énergétiques et nutritionnels de l’organisme', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-14-besoins-energetiques', note: 'Rédigé' },
  { order: 15, part: 'SVT — Première', title: 'Rations alimentaires et équilibre nutritionnel', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-15-rations-equilibre-nutritionnel', note: 'Rédigé' },
  { order: 16, part: 'SVT — Première', title: 'Cartes et profils topographiques', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-16-cartes-topographiques', note: 'Rédigé' },
  { order: 17, part: 'SVT — Première', title: 'Cartes géologiques et coupes géologiques', duration: '45 min', status: 'terminée', lessonId: '1ere-svt-17-cartes-coupes-geologiques', note: 'Rédigé' },
  { order: 18, part: 'SVT — Première', title: 'Aperçu général de la géologie du Sénégal', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-18-geologie-senegal', note: 'Rédigé' },
  { order: 19, part: 'SVT — Première', title: 'Les roches sédimentaires', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-19-roches-sedimentaires', note: 'Rédigé' },
  { order: 20, part: 'SVT — Première', title: 'Les roches magmatiques : plutoniques et volcaniques', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-20-roches-magmatiques', note: 'Rédigé' },
  { order: 21, part: 'SVT — Première', title: 'Les roches métamorphiques', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-21-roches-metamorphiques', note: 'Rédigé' },
  { order: 22, part: 'SVT — Première', title: 'Le cycle des roches', duration: '35 min', status: 'terminée', lessonId: '1ere-svt-22-cycle-des-roches', note: 'Rédigé' },
  { order: 23, part: 'SVT — Première', title: 'Altération des roches et formation des sols', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-23-alteration-sols', note: 'Rédigé' },
  { order: 24, part: 'SVT — Première', title: 'Datation relative et datation absolue en géologie', duration: '45 min', status: 'terminée', lessonId: '1ere-svt-24-datation-geologie', note: 'Rédigé' },
  { order: 25, part: 'SVT — Première', title: 'Paléoenvironnements et paléogéographie', duration: '35 min', status: 'terminée', lessonId: '1ere-svt-25-paleoenvironnements', note: 'Rédigé' },
  { order: 26, part: 'SVT — Première', title: 'Structure interne du globe terrestre', duration: '45 min', status: 'terminée', lessonId: '1ere-svt-26-structure-interne-globe', note: 'Rédigé' },
  { order: 27, part: 'SVT — Première', title: 'La tectonique des plaques', duration: '45 min', status: 'terminée', lessonId: '1ere-svt-27-tectonique-plaques', note: 'Rédigé' },
  { order: 28, part: 'SVT — Première', title: 'Les ressources géologiques du Sénégal', duration: '40 min', status: 'terminée', lessonId: '1ere-svt-28-ressources-geologiques-senegal', note: 'Rédigé' }
];

export const LESSONS_1ERE_PC_PLAN = [
  { order: 1, part: 'Physique-Chimie — Première', title: 'Travail et puissance d’une force', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-01-travail-puissance', note: 'Rédigé' },
  { order: 2, part: 'Physique-Chimie — Première', title: 'Énergie cinétique et théorème de l’énergie cinétique', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-02-energie-cinetique', note: 'Rédigé' },
  { order: 3, part: 'Physique-Chimie — Première', title: 'Énergie potentielle et énergie mécanique', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-03-energie-mecanique', note: 'Rédigé' },
  { order: 4, part: 'Physique-Chimie — Première', title: 'Chute libre verticale sans frottement', duration: '40 min', status: 'terminée', lessonId: '1ere-pc-04-chute-libre', note: 'Rédigé' },
  { order: 5, part: 'Physique-Chimie — Première', title: 'Calorimétrie et échanges thermiques', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-05-calorimetrie', note: 'Rédigé' },
  { order: 6, part: 'Physique-Chimie — Première', title: 'Champ électrostatique : loi de Coulomb et champ uniforme', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-06-champ-electrostatique', note: 'Rédigé' },
  { order: 7, part: 'Physique-Chimie — Première', title: 'Travail électrique, potentiel et électronvolt', duration: '40 min', status: 'terminée', lessonId: '1ere-pc-07-potentiel-ev', note: 'Rédigé' },
  { order: 8, part: 'Physique-Chimie — Première', title: 'Énergie électrique et loi de Pouillet', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-08-energie-electrique-pouillet', note: 'Rédigé' },
  { order: 9, part: 'Physique-Chimie — Première', title: 'Condensateurs : capacité, association et énergie', duration: '40 min', status: 'terminée', lessonId: '1ere-pc-09-condensateurs', note: 'Rédigé' },
  { order: 10, part: 'Physique-Chimie — Première', title: 'Amplificateur opérationnel : dérivateur et intégrateur', duration: '40 min', status: 'terminée', lessonId: '1ere-pc-10-ao-integrateur-derivateur', note: 'Rédigé' },
  { order: 11, part: 'Physique-Chimie — Première', title: 'Ondes mécaniques progressives et interférences', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-11-ondes-interferences', note: 'Rédigé' },
  { order: 12, part: 'Physique-Chimie — Première', title: 'Les lentilles minces : images et conjugaison', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-12-lentilles-minces', note: 'Rédigé' },
  { order: 13, part: 'Physique-Chimie — Première', title: 'Introduction à la chimie organique et formule brute', duration: '40 min', status: 'terminée', lessonId: '1ere-pc-13-chimie-organique-base', note: 'Rédigé' },
  { order: 14, part: 'Physique-Chimie — Première', title: 'Les alcanes : structure, nomenclature et réactions', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-14-alcanes', note: 'Rédigé' },
  { order: 15, part: 'Physique-Chimie — Première', title: 'Les alcènes et les alcynes', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-15-alcenes-alcynes', note: 'Rédigé' },
  { order: 16, part: 'Physique-Chimie — Première', title: 'Le benzène et les hydrocarbures aromatiques', duration: '40 min', status: 'terminée', lessonId: '1ere-pc-16-benzene-aromatiques', note: 'Rédigé' },
  { order: 17, part: 'Physique-Chimie — Première', title: 'Les composés oxygénés : alcools, carbonyles, acides et esters', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-17-composes-oxygenes', note: 'Rédigé' },
  { order: 18, part: 'Physique-Chimie — Première', title: 'Couples oxydant/réducteur et réactions redox', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-18-couples-redox', note: 'Rédigé' },
  { order: 19, part: 'Physique-Chimie — Première', title: 'Classification qualitative des couples redox', duration: '35 min', status: 'terminée', lessonId: '1ere-pc-19-classification-qualitative', note: 'Rédigé' },
  { order: 20, part: 'Physique-Chimie — Première', title: 'Classification quantitative : pile Daniell et potentiels E°', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-20-piles-potentiels-e0', note: 'Rédigé' },
  { order: 21, part: 'Physique-Chimie — Première', title: 'Dosages d’oxydoréduction', duration: '40 min', status: 'terminée', lessonId: '1ere-pc-21-dosages-redox', note: 'Rédigé' },
  { order: 22, part: 'Physique-Chimie — Première', title: 'L’électrolyse : aspect qualitatif et loi de Faraday', duration: '45 min', status: 'terminée', lessonId: '1ere-pc-22-electrolyse-faraday', note: 'Rédigé' },
  { order: 23, part: 'Physique-Chimie — Première', title: 'Oxydoréduction par voie sèche et corrosion des métaux', duration: '35 min', status: 'terminée', lessonId: '1ere-pc-23-voie-seche-corrosion', note: 'Rédigé' },
  { order: 24, part: 'Physique-Chimie — Première', title: 'Phosphates, engrais chimiques et matières plastiques', duration: '40 min', status: 'terminée', lessonId: '1ere-pc-24-phosphates-engrais-plastiques', note: 'Rédigé' }
];


export const LESSONS_TLE_PHILO_PLAN = [
  { order: 1, part: 'Philosophie — Terminale', title: 'Les origines et la spécificité de la réflexion philosophique', duration: '45 min', status: 'terminée', lessonId: 'tle-philo-01-origines-specificite', note: 'Rédigé' },
  { order: 2, part: 'Philosophie — Terminale', title: 'Les grandes interrogations philosophiques', duration: '40 min', status: 'terminée', lessonId: 'tle-philo-02-grandes-interrogations', note: 'Rédigé' },
  { order: 3, part: 'Philosophie — Terminale', title: 'Enjeux, finalités et perspectives philosophiques', duration: '40 min', status: 'terminée', lessonId: 'tle-philo-03-enjeux-finalites', note: 'Rédigé' },
  { order: 4, part: 'Philosophie — Terminale', title: 'L’idée d’une philosophie africaine', duration: '45 min', status: 'terminée', lessonId: 'tle-philo-04-philosophie-africaine', note: 'Rédigé' },
  { order: 5, part: 'Philosophie — Terminale', title: 'Nature et culture', duration: '45 min', status: 'terminée', lessonId: 'tle-philo-05-nature-culture', note: 'Rédigé' },
  { order: 6, part: 'Philosophie — Terminale', title: 'Individu et société', duration: '40 min', status: 'terminée', lessonId: 'tle-philo-06-individu-societe', note: 'Rédigé' },
  { order: 7, part: 'Philosophie — Terminale', title: 'Conscience et inconscient', duration: '45 min', status: 'terminée', lessonId: 'tle-philo-07-conscience-inconscient', note: 'Rédigé' },
  { order: 8, part: 'Philosophie — Terminale', title: 'La liberté', duration: '45 min', status: 'terminée', lessonId: 'tle-philo-08-liberte', note: 'Rédigé' },
  { order: 9, part: 'Philosophie — Terminale', title: 'L’État : souveraineté, justice et légitimité', duration: '45 min', status: 'terminée', lessonId: 'tle-philo-09-etat', note: 'Rédigé' },
  { order: 10, part: 'Philosophie — Terminale', title: 'L’émergence de la pensée scientifique', duration: '45 min', status: 'terminée', lessonId: 'tle-philo-10-emergence-pensee-scientifique', note: 'Rédigé' },
  { order: 11, part: 'Philosophie — Terminale', title: 'Les différents types de sciences', duration: '40 min', status: 'terminée', lessonId: 'tle-philo-11-differents-types-sciences', note: 'Rédigé' },
  { order: 12, part: 'Philosophie — Terminale', title: 'Science et technique', duration: '40 min', status: 'terminée', lessonId: 'tle-philo-12-science-technique', note: 'Rédigé' },
  { order: 13, part: 'Philosophie — Terminale', title: 'La représentation artistique', duration: '40 min', status: 'terminée', lessonId: 'tle-philo-13-representation-artistique', note: 'Rédigé' },
  { order: 14, part: 'Philosophie — Terminale', title: 'Formes et fonctions de l’art', duration: '40 min', status: 'terminée', lessonId: 'tle-philo-14-formes-fonctions-art', note: 'Rédigé' },
  { order: 15, part: 'Philosophie — Terminale', title: 'Œuvre : Descartes, Discours de la méthode', duration: '45 min', status: 'terminée', lessonId: 'tle-philo-15-descartes-discours', note: 'Rédigé' },
  { order: 16, part: 'Philosophie — Terminale', title: 'Œuvre : Platon, Ménon', duration: '45 min', status: 'terminée', lessonId: 'tle-philo-16-platon-menon', note: 'Rédigé' },
  { order: 17, part: 'Philosophie — Terminale', title: 'Méthodologie du Bac : dissertation et commentaire de texte', duration: '45 min', status: 'terminée', lessonId: 'tle-philo-17-methodologie-bac', note: 'Rédigé' }
];

export const LESSONS_TLE_FRANCAIS_PLAN = [
  { order: 1, part: 'Français — Terminale', title: 'Le surréalisme : principes et poétique', duration: '45 min', status: 'terminée', lessonId: 'tle-fr-01-surrealisme', note: 'Rédigé' },
  { order: 2, part: 'Français — Terminale', title: 'Esthétique des genres : la poésie (française et africaine)', duration: '45 min', status: 'terminée', lessonId: 'tle-fr-02-poesie-oeuvres', note: 'Rédigé' },
  { order: 3, part: 'Français — Terminale', title: 'Esthétique des genres : le roman (français et africain)', duration: '45 min', status: 'terminée', lessonId: 'tle-fr-03-roman-oeuvres', note: 'Rédigé' },
  { order: 4, part: 'Français — Terminale', title: 'Esthétique des genres : le théâtre (français et africain)', duration: '40 min', status: 'terminée', lessonId: 'tle-fr-04-theatre-oeuvres', note: 'Rédigé' },
  { order: 5, part: 'Français — Terminale', title: 'Le texte argumentatif : thèses, arguments et stratégies', duration: '40 min', status: 'terminée', lessonId: 'tle-fr-05-texte-argumentatif', note: 'Rédigé' },
  { order: 6, part: 'Français — Terminale', title: 'Les ressources de la langue et du style', duration: '40 min', status: 'terminée', lessonId: 'tle-fr-06-langue-et-style', note: 'Rédigé' },
  { order: 7, part: 'Français — Terminale', title: 'Lire une œuvre intégrale : fiche et compte rendu de lecture', duration: '35 min', status: 'terminée', lessonId: 'tle-fr-07-oeuvre-integrale', note: 'Rédigé' },
  { order: 8, part: 'Français — Terminale', title: 'Le texte suivi de questions', duration: '35 min', status: 'terminée', lessonId: 'tle-fr-08-texte-suivi-questions', note: 'Rédigé' },
  { order: 9, part: 'Français — Terminale', title: 'L’écriture d’invention : pastiche et parodie', duration: '35 min', status: 'terminée', lessonId: 'tle-fr-09-ecriture-invention', note: 'Rédigé' },
  { order: 10, part: 'Français — Terminale', title: 'Méthodologie du Bac : le résumé de texte', duration: '45 min', status: 'terminée', lessonId: 'tle-fr-10-resume', note: 'Rédigé' },
  { order: 11, part: 'Français — Terminale', title: 'Méthodologie du Bac : dissertation et discussion', duration: '45 min', status: 'terminée', lessonId: 'tle-fr-11-dissertation-discussion', note: 'Rédigé' },
  { order: 12, part: 'Français — Terminale', title: 'Commentaire suivi et commentaire composé', duration: '45 min', status: 'terminée', lessonId: 'tle-fr-12-commentaire-compose', note: 'Rédigé' },
  { order: 13, part: 'Français — Terminale', title: 'La synthèse de documents', duration: '40 min', status: 'terminée', lessonId: 'tle-fr-13-synthese-documents', note: 'Rédigé' },
  { order: 14, part: 'Français — Terminale', title: 'Le compte rendu et le rapport', duration: '35 min', status: 'terminée', lessonId: 'tle-fr-14-compte-rendu-rapport', note: 'Rédigé' },
  { order: 15, part: 'Français — Terminale', title: 'La correspondance : lettre administrative et lettre de motivation', duration: '35 min', status: 'terminée', lessonId: 'tle-fr-15-correspondance', note: 'Rédigé' }
];

export const LESSONS_TLE_ANGLAIS_PLAN = [
  { order: 1, part: 'Anglais — Terminale', title: 'Mastering English Tenses: Present, Past, Perfect and Future', duration: '45 min', status: 'terminée', lessonId: 'tle-ang-01-tenses-review', note: 'Rédigé' },
  { order: 2, part: 'Anglais — Terminale', title: 'Modal Auxiliaries in Present and Past', duration: '40 min', status: 'terminée', lessonId: 'tle-ang-02-modals', note: 'Rédigé' },
  { order: 3, part: 'Anglais — Terminale', title: 'Passive Voice and Active Voice', duration: '40 min', status: 'terminée', lessonId: 'tle-ang-03-passive-active', note: 'Rédigé' },
  { order: 4, part: 'Anglais — Terminale', title: 'Direct and Indirect (Reported) Speech', duration: '40 min', status: 'terminée', lessonId: 'tle-ang-04-reported-speech', note: 'Rédigé' },
  { order: 5, part: 'Anglais — Terminale', title: 'Conditionals: Zero, First, Second, Third and Mixed', duration: '40 min', status: 'terminée', lessonId: 'tle-ang-05-conditionals', note: 'Rédigé' },
  { order: 6, part: 'Anglais — Terminale', title: 'Imperative, Infinitive, -ing Form, Had Better & Would Rather', duration: '40 min', status: 'terminée', lessonId: 'tle-ang-06-infinitive-ing-preference', note: 'Rédigé' },
  { order: 7, part: 'Anglais — Terminale', title: 'Relative Clauses', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-07-relative-clauses', note: 'Rédigé' },
  { order: 8, part: 'Anglais — Terminale', title: 'Articles: Indefinite, Definite and Zero Article', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-08-articles', note: 'Rédigé' },
  { order: 9, part: 'Anglais — Terminale', title: 'Nouns, Pronouns and Quantifiers', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-09-nouns-pronouns', note: 'Rédigé' },
  { order: 10, part: 'Anglais — Terminale', title: 'Adjectives: Order, Comparison, Intensifiers and -ed/-ing', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-10-adjectives', note: 'Rédigé' },
  { order: 11, part: 'Anglais — Terminale', title: 'Adverbs: Position, Order and Emphasis', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-11-adverbs', note: 'Rédigé' },
  { order: 12, part: 'Anglais — Terminale', title: 'Conjunctions, Linking Adverbs and Subordination', duration: '40 min', status: 'terminée', lessonId: 'tle-ang-12-conjunctions-linkers', note: 'Rédigé' },
  { order: 13, part: 'Anglais — Terminale', title: 'Word Building: Prefixes and Suffixes', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-13-prefixes-suffixes', note: 'Rédigé' },
  { order: 14, part: 'Anglais — Terminale', title: 'Prepositions and Phrasal Verbs Consolidation', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-14-prepositions-phrasals', note: 'Rédigé' },
  { order: 15, part: 'Anglais — Terminale', title: 'Theme: Trade, Professions and Occupations', duration: '40 min', status: 'terminée', lessonId: 'tle-ang-15-trade-professions', note: 'Rédigé' },
  { order: 16, part: 'Anglais — Terminale', title: 'Theme: Free Time and Entertainment', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-16-free-time-entertainment', note: 'Rédigé' },
  { order: 17, part: 'Anglais — Terminale', title: 'Theme: Economy and Sustainable Development', duration: '40 min', status: 'terminée', lessonId: 'tle-ang-17-economy-development', note: 'Rédigé' },
  { order: 18, part: 'Anglais — Terminale', title: 'Theme: Health, Welfare and Environment', duration: '40 min', status: 'terminée', lessonId: 'tle-ang-18-health-welfare-environment', note: 'Rédigé' },
  { order: 19, part: 'Anglais — Terminale', title: 'Theme: Events and Social Changes', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-19-events-changes', note: 'Rédigé' },
  { order: 20, part: 'Anglais — Terminale', title: 'Theme: Cultural Heritage and Identity', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-20-cultural-heritage', note: 'Rédigé' },
  { order: 21, part: 'Anglais — Terminale', title: 'Theme: Science and Technology', duration: '40 min', status: 'terminée', lessonId: 'tle-ang-21-science-technology', note: 'Rédigé' },
  { order: 22, part: 'Anglais — Terminale', title: 'Theme: Information and Communication', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-22-information-communication', note: 'Rédigé' },
  { order: 23, part: 'Anglais — Terminale', title: 'Theme: Education and Lifelong Learning', duration: '35 min', status: 'terminée', lessonId: 'tle-ang-23-education', note: 'Rédigé' }
];

export const LESSONS_TLE_HISTOIRE_PLAN = [
  { order: 1, part: 'Histoire — Terminale', title: 'Les conséquences de la Seconde Guerre mondiale et les règlements du conflit', duration: '45 min', status: 'terminée', lessonId: 'tle-hist-01-consequences-2nde-gm', note: 'Rédigé' },
  { order: 2, part: 'Histoire — Terminale', title: 'Les relations Est-Ouest : la Guerre froide (1947-1991)', duration: '45 min', status: 'terminée', lessonId: 'tle-hist-02-relations-est-ouest', note: 'Rédigé' },
  { order: 3, part: 'Histoire — Terminale', title: 'La Chine de 1945 aux années 1990', duration: '40 min', status: 'terminée', lessonId: 'tle-hist-03-chine-1945-1990', note: 'Rédigé' },
  { order: 4, part: 'Histoire — Terminale', title: 'Les causes générales de la décolonisation', duration: '40 min', status: 'terminée', lessonId: 'tle-hist-04-causes-decolonisation', note: 'Rédigé' },
  { order: 5, part: 'Histoire — Terminale', title: 'Les formes de la décolonisation', duration: '35 min', status: 'terminée', lessonId: 'tle-hist-05-formes-decolonisation', note: 'Rédigé' },
  { order: 6, part: 'Histoire — Terminale', title: 'La décolonisation en Asie : Inde et Indochine', duration: '45 min', status: 'terminée', lessonId: 'tle-hist-06-asie-inde-indochine', note: 'Rédigé' },
  { order: 7, part: 'Histoire — Terminale', title: 'Proche-Orient : question palestinienne et guerres israélo-arabes', duration: '45 min', status: 'terminée', lessonId: 'tle-hist-07-proche-orient-palestine', note: 'Rédigé' },
  { order: 8, part: 'Histoire — Terminale', title: 'La décolonisation au Maghreb : l’Algérie (1954-1962)', duration: '45 min', status: 'terminée', lessonId: 'tle-hist-08-maghreb-algerie', note: 'Rédigé' },
  { order: 9, part: 'Histoire — Terminale', title: 'Décolonisation en Afrique noire : Gold Coast, Sénégal, Guinée-Bissau, Angola', duration: '45 min', status: 'terminée', lessonId: 'tle-hist-09-afrique-noire', note: 'Rédigé' },
  { order: 10, part: 'Histoire — Terminale', title: 'Introduction à l’étude des civilisations', duration: '35 min', status: 'terminée', lessonId: 'tle-hist-10-concept-civilisation', note: 'Rédigé' },
  { order: 11, part: 'Histoire — Terminale', title: 'Civilisations négro-africaines : cadre géographique et histoire', duration: '40 min', status: 'terminée', lessonId: 'tle-hist-11-negro-africain-cadre-histoire', note: 'Rédigé' },
  { order: 12, part: 'Histoire — Terminale', title: 'Organisation sociale, politique et économique négro-africaine', duration: '40 min', status: 'terminée', lessonId: 'tle-hist-12-negro-africain-organisation', note: 'Rédigé' },
  { order: 13, part: 'Histoire — Terminale', title: 'Les religions traditionnelles africaines', duration: '35 min', status: 'terminée', lessonId: 'tle-hist-13-religions-traditionnelles', note: 'Rédigé' },
  { order: 14, part: 'Histoire — Terminale', title: 'L’évolution du monde négro-africain', duration: '40 min', status: 'terminée', lessonId: 'tle-hist-14-evolution-monde-negro-africain', note: 'Rédigé' },
  { order: 15, part: 'Histoire — Terminale', title: 'La naissance de l’islam : Arabie préislamique et Mouhammad (PSL)', duration: '40 min', status: 'terminée', lessonId: 'tle-hist-15-naissance-islam', note: 'Rédigé' },
  { order: 16, part: 'Histoire — Terminale', title: 'Le Coran et les fondements de l’islam', duration: '35 min', status: 'terminée', lessonId: 'tle-hist-16-coran-fondements', note: 'Rédigé' },
  { order: 17, part: 'Histoire — Terminale', title: 'Expansion et organisation du monde musulman', duration: '45 min', status: 'terminée', lessonId: 'tle-hist-17-expansion-organisation', note: 'Rédigé' },
  { order: 18, part: 'Histoire — Terminale', title: 'La culture musulmane : pensée, sciences et arts', duration: '40 min', status: 'terminée', lessonId: 'tle-hist-18-culture-musulmane', note: 'Rédigé' },
  { order: 19, part: 'Histoire — Terminale', title: 'Unité et diversité du monde musulman', duration: '40 min', status: 'terminée', lessonId: 'tle-hist-19-unite-diversite-islam', note: 'Rédigé' }
];

export const LESSONS_TLE_GEO_PLAN = [
  { order: 1, part: 'Géographie — Terminale', title: 'Le système-monde : des espaces interdépendants', duration: '40 min', status: 'terminée', lessonId: 'tle-geo-01-systeme-monde', note: 'Rédigé' },
  { order: 2, part: 'Géographie — Terminale', title: 'L’espace nord-américain : atouts et handicaps naturels', duration: '35 min', status: 'terminée', lessonId: 'tle-geo-02-amerique-nord-nature', note: 'Rédigé' },
  { order: 3, part: 'Géographie — Terminale', title: 'L’espace nord-américain : populations, villes et sociétés', duration: '40 min', status: 'terminée', lessonId: 'tle-geo-03-amerique-nord-populations', note: 'Rédigé' },
  { order: 4, part: 'Géographie — Terminale', title: 'La construction de l’espace économique nord-américain', duration: '35 min', status: 'terminée', lessonId: 'tle-geo-04-construction-economique-alena', note: 'Rédigé' },
  { order: 5, part: 'Géographie — Terminale', title: 'Le modèle économique américain : puissance et fragilités', duration: '45 min', status: 'terminée', lessonId: 'tle-geo-05-modele-americain', note: 'Rédigé' },
  { order: 6, part: 'Géographie — Terminale', title: 'L’espace européen : milieux naturels et populations', duration: '35 min', status: 'terminée', lessonId: 'tle-geo-06-europe-milieux-populations', note: 'Rédigé' },
  { order: 7, part: 'Géographie — Terminale', title: 'La construction européenne : réalités et perspectives', duration: '40 min', status: 'terminée', lessonId: 'tle-geo-07-construction-europeenne', note: 'Rédigé' },
  { order: 8, part: 'Géographie — Terminale', title: 'Étude économique comparée : France et Allemagne', duration: '40 min', status: 'terminée', lessonId: 'tle-geo-08-france-allemagne', note: 'Rédigé' },
  { order: 9, part: 'Géographie — Terminale', title: 'L’Asie-Pacifique : facteurs d’émergence et limites', duration: '40 min', status: 'terminée', lessonId: 'tle-geo-09-asie-pacifique-emergence', note: 'Rédigé' },
  { order: 10, part: 'Géographie — Terminale', title: 'Le modèle économique japonais : puissance et défis', duration: '40 min', status: 'terminée', lessonId: 'tle-geo-10-modele-japonais', note: 'Rédigé' },
  { order: 11, part: 'Géographie — Terminale', title: 'La Chine : les problèmes démographiques', duration: '35 min', status: 'terminée', lessonId: 'tle-geo-11-chine-demographie', note: 'Rédigé' },
  { order: 12, part: 'Géographie — Terminale', title: 'La Chine : modèle de développement économique et social', duration: '40 min', status: 'terminée', lessonId: 'tle-geo-12-chine-developpement', note: 'Rédigé' },
  { order: 13, part: 'Géographie — Terminale', title: 'L’Amérique latine : milieux naturels et populations', duration: '35 min', status: 'terminée', lessonId: 'tle-geo-13-amerique-latine-milieux-pop', note: 'Rédigé' },
  { order: 14, part: 'Géographie — Terminale', title: 'Le Brésil : une puissance émergente du Tiers-Monde', duration: '40 min', status: 'terminée', lessonId: 'tle-geo-14-bresil', note: 'Rédigé' },
  { order: 15, part: 'Géographie — Terminale', title: 'L’Afrique : problèmes et perspectives de développement', duration: '45 min', status: 'terminée', lessonId: 'tle-geo-15-afrique-problemes-perspectives', note: 'Rédigé' },
  { order: 16, part: 'Géographie — Terminale', title: 'Le Sénégal : milieux naturels et populations', duration: '40 min', status: 'terminée', lessonId: 'tle-geo-16-senegal-milieux-pop', note: 'Rédigé' },
  { order: 17, part: 'Géographie — Terminale', title: 'Le Sénégal : la question de l’eau', duration: '40 min', status: 'terminée', lessonId: 'tle-geo-17-senegal-eau', note: 'Rédigé' },
  { order: 18, part: 'Géographie — Terminale', title: 'Le Sénégal : problèmes économiques et politiques de développement', duration: '45 min', status: 'terminée', lessonId: 'tle-geo-18-senegal-economie-politiques', note: 'Rédigé' }
];

export const LESSONS_TLE_MATHS_PLAN = [
  { order: 1, part: 'Mathématiques — Terminale', title: 'Limites, continuité, TVI et bijection réciproque', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-01-limites-continuite-bijection', note: 'Rédigé' },
  { order: 2, part: 'Mathématiques — Terminale', title: 'Dérivabilité, inégalité des accroissements finis et études', duration: '40 min', status: 'terminée', lessonId: 'tle-maths-02-derivabilite-taf', note: 'Rédigé' },
  { order: 3, part: 'Mathématiques — Terminale', title: 'Primitives et reconnaissance de formes usuelles', duration: '40 min', status: 'terminée', lessonId: 'tle-maths-03-primitives-tableau', note: 'Rédigé' },
  { order: 4, part: 'Mathématiques — Terminale', title: 'La fonction logarithme népérien (ln)', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-04-logarithme-neperien', note: 'Rédigé' },
  { order: 5, part: 'Mathématiques — Terminale', title: 'Fonction exponentielle et fonctions puissances', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-05-exponentielle-puissances', note: 'Rédigé' },
  { order: 6, part: 'Mathématiques — Terminale', title: 'Calcul intégral : primitives, IPP et aires', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-06-calcul-integral', note: 'Rédigé' },
  { order: 7, part: 'Mathématiques — Terminale', title: 'Suites numériques : convergence, adjacentes et récurrence', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-07-suites-numeriques', note: 'Rédigé' },
  { order: 8, part: 'Mathématiques — Terminale', title: 'Équations différentielles linéaires', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-08-equations-differentielles', note: 'Rédigé' },
  { order: 9, part: 'Mathématiques — Terminale', title: 'Statistiques à deux variables et ajustement linéaire', duration: '35 min', status: 'terminée', lessonId: 'tle-maths-09-statistiques-doubles', note: 'Rédigé' },
  { order: 10, part: 'Mathématiques — Terminale', title: 'Probabilités et probabilités conditionnelles', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-10-probabilites-conditionnelles', note: 'Rédigé' },
  { order: 11, part: 'Mathématiques — Terminale', title: 'Variables aléatoires et loi binomiale', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-11-variables-aleatoires-binomiale', note: 'Rédigé' },
  { order: 12, part: 'Mathématiques — Terminale', title: 'Nombres complexes (1) : forme algébrique et géométrie', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-12-complexes-algebrique', note: 'Rédigé' },
  { order: 13, part: 'Mathématiques — Terminale', title: 'Nombres complexes (2) : argument et forme exponentielle', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-13-complexes-exponentielle', note: 'Rédigé' },
  { order: 14, part: 'Mathématiques — Terminale', title: 'Nombres complexes, racines n-ièmes et géométrie', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-14-complexes-geometrie', note: 'Rédigé' },
  { order: 15, part: 'Mathématiques — Terminale', title: 'Arithmétique (1) : divisibilité et congruences', duration: '40 min', status: 'terminée', lessonId: 'tle-maths-15-arithmetique-congruences', note: 'Rédigé' },
  { order: 16, part: 'Mathématiques — Terminale', title: 'Arithmétique (2) : PGCD, Bézout, Gauss et nombres premiers', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-16-arithmetique-bezout-gauss', note: 'Rédigé' },
  { order: 17, part: 'Mathématiques — Terminale', title: 'Calculs barycentriques et géométrie dans l’espace', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-17-espace-vectoriel', note: 'Rédigé' },
  { order: 18, part: 'Mathématiques — Terminale', title: 'Géométrie plane : isométries et similitudes', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-18-isometries-similitudes', note: 'Rédigé' },
  { order: 19, part: 'Mathématiques — Terminale', title: 'Courbes paramétrées dans le plan', duration: '40 min', status: 'terminée', lessonId: 'tle-maths-19-courbes-parametrees', note: 'Rédigé' },
  { order: 20, part: 'Mathématiques — Terminale', title: 'Les coniques : parabole, ellipse et hyperbole', duration: '45 min', status: 'terminée', lessonId: 'tle-maths-20-coniques', note: 'Rédigé' }
];

export const LESSONS_TLE_SVT_PLAN = [
  { order: 1, part: 'SVT — Terminale', title: 'Organisation de l’encéphale', duration: '40 min', status: 'terminée', lessonId: 'tle-svt-01-encephale', note: 'Rédigé' },
  { order: 2, part: 'SVT — Terminale', title: 'Organisation de la moelle épinière', duration: '35 min', status: 'terminée', lessonId: 'tle-svt-02-moelle-epiniere', note: 'Rédigé' },
  { order: 3, part: 'SVT — Terminale', title: 'Structure du tissu nerveux', duration: '40 min', status: 'terminée', lessonId: 'tle-svt-03-tissu-nerveux', note: 'Rédigé' },
  { order: 4, part: 'SVT — Terminale', title: 'Propriétés du tissu nerveux : excitabilité et conductibilité', duration: '40 min', status: 'terminée', lessonId: 'tle-svt-04-proprietes-tissu-nerveux', note: 'Rédigé' },
  { order: 5, part: 'SVT — Terminale', title: 'Phénomènes électriques de l’influx nerveux', duration: '45 min', status: 'terminée', lessonId: 'tle-svt-05-phenomenes-electriques', note: 'Rédigé' },
  { order: 6, part: 'SVT — Terminale', title: 'Conduction de l’influx nerveux', duration: '35 min', status: 'terminée', lessonId: 'tle-svt-06-conduction-influx', note: 'Rédigé' },
  { order: 7, part: 'SVT — Terminale', title: 'Notion de synapse et transmission synaptique', duration: '45 min', status: 'terminée', lessonId: 'tle-svt-07-synapse', note: 'Rédigé' },
  { order: 8, part: 'SVT — Terminale', title: 'Les mouvements involontaires ou réflexes', duration: '40 min', status: 'terminée', lessonId: 'tle-svt-08-reflexes', note: 'Rédigé' },
  { order: 9, part: 'SVT — Terminale', title: 'Les mouvements volontaires ou spontanés', duration: '35 min', status: 'terminée', lessonId: 'tle-svt-09-mouvements-volontaires', note: 'Rédigé' },
  { order: 10, part: 'SVT — Terminale', title: 'Structure du muscle strié squelettique', duration: '35 min', status: 'terminée', lessonId: 'tle-svt-10-structure-muscle', note: 'Rédigé' },
  { order: 11, part: 'SVT — Terminale', title: 'Fonctionnement du muscle squelettique', duration: '45 min', status: 'terminée', lessonId: 'tle-svt-11-fonctionnement-muscle', note: 'Rédigé' },
  { order: 12, part: 'SVT — Terminale', title: 'L’automatisme cardiaque', duration: '35 min', status: 'terminée', lessonId: 'tle-svt-12-automatisme-cardiaque', note: 'Rédigé' },
  { order: 13, part: 'SVT — Terminale', title: 'Activité cardiaque et régulation de la pression artérielle', duration: '45 min', status: 'terminée', lessonId: 'tle-svt-13-pression-arterielle', note: 'Rédigé' },
  { order: 14, part: 'SVT — Terminale', title: 'Composition et rôles du milieu intérieur', duration: '35 min', status: 'terminée', lessonId: 'tle-svt-14-milieu-interieur', note: 'Rédigé' },
  { order: 15, part: 'SVT — Terminale', title: 'Régulation de la constance du milieu intérieur : homéostasie', duration: '40 min', status: 'terminée', lessonId: 'tle-svt-15-homeostasie', note: 'Rédigé' },
  { order: 16, part: 'SVT — Terminale', title: 'La régulation de la glycémie', duration: '45 min', status: 'terminée', lessonId: 'tle-svt-16-regulation-glycemie', note: 'Rédigé' },
  { order: 17, part: 'SVT — Terminale', title: 'Le système immunitaire : soi, non-soi, organes et cellules', duration: '40 min', status: 'terminée', lessonId: 'tle-svt-17-systeme-immunitaire', note: 'Rédigé' },
  { order: 18, part: 'SVT — Terminale', title: 'La réponse immunitaire : innée et adaptative', duration: '45 min', status: 'terminée', lessonId: 'tle-svt-18-reponse-immunitaire', note: 'Rédigé' },
  { order: 19, part: 'SVT — Terminale', title: 'Dysfonctionnement du système immunitaire : l’infection au VIH/sida', duration: '40 min', status: 'terminée', lessonId: 'tle-svt-19-vih-sida', note: 'Rédigé' },
  { order: 20, part: 'SVT — Terminale', title: 'Aides à la réponse immunitaire', duration: '35 min', status: 'terminée', lessonId: 'tle-svt-20-aides-immunite', note: 'Rédigé' },
  { order: 21, part: 'SVT — Terminale', title: 'Organes reproducteurs, gamètes et gamétogenèse', duration: '45 min', status: 'terminée', lessonId: 'tle-svt-21-gametogenese', note: 'Rédigé' },
  { order: 22, part: 'SVT — Terminale', title: 'La fécondation et les aides médicales à la procréation', duration: '35 min', status: 'terminée', lessonId: 'tle-svt-22-fecondation', note: 'Rédigé' },
  { order: 23, part: 'SVT — Terminale', title: 'Régulation du fonctionnement des appareils reproducteurs', duration: '45 min', status: 'terminée', lessonId: 'tle-svt-23-regulation-reproduction', note: 'Rédigé' },
  { order: 24, part: 'SVT — Terminale', title: 'Gestation (grossesse) et accouchement', duration: '35 min', status: 'terminée', lessonId: 'tle-svt-24-gestation-accouchement', note: 'Rédigé' },
  { order: 25, part: 'SVT — Terminale', title: 'La lactation : montée laiteuse et entretien', duration: '30 min', status: 'terminée', lessonId: 'tle-svt-25-lactation', note: 'Rédigé' },
  { order: 26, part: 'SVT — Terminale', title: 'Quelques méthodes contraceptives', duration: '35 min', status: 'terminée', lessonId: 'tle-svt-26-contraception', note: 'Rédigé' },
  { order: 27, part: 'SVT — Terminale', title: 'Reproduction des spermaphytes (plantes à fleurs)', duration: '40 min', status: 'terminée', lessonId: 'tle-svt-27-spermaphytes', note: 'Rédigé' },
  { order: 28, part: 'SVT — Terminale', title: 'Lois statistiques de la transmission des caractères héréditaires', duration: '45 min', status: 'terminée', lessonId: 'tle-svt-28-genetique-mendelienne', note: 'Rédigé' },
  { order: 29, part: 'SVT — Terminale', title: 'Hérédité chez l’espèce humaine', duration: '45 min', status: 'terminée', lessonId: 'tle-svt-29-heredite-humaine', note: 'Rédigé' },
  { order: 30, part: 'SVT — Terminale', title: 'Les biotechnologies et le génie génétique', duration: '35 min', status: 'terminée', lessonId: 'tle-svt-30-biotechnologies', note: 'Rédigé' }
];

export const LESSONS_TLE_PC_PLAN = [
  { order: 1, part: 'Physique-Chimie — Terminale', title: 'Cinématique du point', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-01-cinematique-point', note: 'Rédigé' },
  { order: 2, part: 'Physique-Chimie — Terminale', title: 'Bases de la dynamique : lois de Newton', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-02-bases-dynamique', note: 'Rédigé' },
  { order: 3, part: 'Physique-Chimie — Terminale', title: 'Applications des bases de la dynamique', duration: '55 min', status: 'terminée', lessonId: 'tle-pc-03-applications-dynamique', note: 'Rédigé' },
  { order: 4, part: 'Physique-Chimie — Terminale', title: 'Gravitation universelle et satellites', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-04-gravitation', note: 'Rédigé' },
  { order: 5, part: 'Physique-Chimie — Terminale', title: 'Généralités sur les champs magnétiques', duration: '45 min', status: 'terminée', lessonId: 'tle-pc-05-champs-magnetiques', note: 'Rédigé' },
  { order: 6, part: 'Physique-Chimie — Terminale', title: 'Mouvement d’une particule chargée dans B uniforme', duration: '55 min', status: 'terminée', lessonId: 'tle-pc-06-force-lorentz', note: 'Rédigé' },
  { order: 7, part: 'Physique-Chimie — Terminale', title: 'Loi de Laplace et applications', duration: '45 min', status: 'terminée', lessonId: 'tle-pc-07-laplace', note: 'Rédigé' },
  { order: 8, part: 'Physique-Chimie — Terminale', title: 'Induction magnétique et dipôle (R, L)', duration: '55 min', status: 'terminée', lessonId: 'tle-pc-08-induction-rl', note: 'Rédigé' },
  { order: 9, part: 'Physique-Chimie — Terminale', title: 'Étude du dipôle (R, C)', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-09-dipole-rc', note: 'Rédigé' },
  { order: 10, part: 'Physique-Chimie — Terminale', title: 'Oscillations électriques libres et forcées', duration: '60 min', status: 'terminée', lessonId: 'tle-pc-10-oscillations-electriques', note: 'Rédigé' },
  { order: 11, part: 'Physique-Chimie — Terminale', title: 'Oscillations mécaniques libres', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-11-oscillations-mecaniques', note: 'Rédigé' },
  { order: 12, part: 'Physique-Chimie — Terminale', title: 'Interférences lumineuses : fentes d’Young', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-12-interferences-lumineuses', note: 'Rédigé' },
  { order: 13, part: 'Physique-Chimie — Terminale', title: 'Effet photoélectrique et dualité onde-corpuscule', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-13-effet-photoelectrique', note: 'Rédigé' },
  { order: 14, part: 'Physique-Chimie — Terminale', title: 'Niveaux d’énergie de l’atome et spectres', duration: '45 min', status: 'terminée', lessonId: 'tle-pc-14-niveaux-energie', note: 'Rédigé' },
  { order: 15, part: 'Physique-Chimie — Terminale', title: 'Réactions nucléaires : radioactivité, fission et fusion', duration: '60 min', status: 'terminée', lessonId: 'tle-pc-15-reactions-nucleaires', note: 'Rédigé' },
  { order: 16, part: 'Physique-Chimie — Terminale', title: 'Les alcools', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-16-alcools', note: 'Rédigé' },
  { order: 17, part: 'Physique-Chimie — Terminale', title: 'Les amines', duration: '40 min', status: 'terminée', lessonId: 'tle-pc-17-amines', note: 'Rédigé' },
  { order: 18, part: 'Physique-Chimie — Terminale', title: 'Acides carboxyliques et dérivés', duration: '60 min', status: 'terminée', lessonId: 'tle-pc-18-acides-carboxyliques-derives', note: 'Rédigé' },
  { order: 19, part: 'Physique-Chimie — Terminale', title: 'Cinétique chimique', duration: '45 min', status: 'terminée', lessonId: 'tle-pc-19-cinetique-chimique', note: 'Rédigé' },
  { order: 20, part: 'Physique-Chimie — Terminale', title: 'Autoprotolyse de l’eau, pH et indicateurs colorés', duration: '40 min', status: 'terminée', lessonId: 'tle-pc-20-autoprotolyse-ph', note: 'Rédigé' },
  { order: 21, part: 'Physique-Chimie — Terminale', title: 'Acide fort, base forte et dosage', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-21-acide-fort-base-forte', note: 'Rédigé' },
  { order: 22, part: 'Physique-Chimie — Terminale', title: 'Acides et bases faibles, Ka et pKa', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-22-acides-bases-faibles', note: 'Rédigé' },
  { order: 23, part: 'Physique-Chimie — Terminale', title: 'Réaction acide faible / base forte et effet tampon', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-23-dosage-faible-tampon', note: 'Rédigé' },
  { order: 24, part: 'Physique-Chimie — Terminale', title: 'Les acides alpha-aminés et stéréochimie', duration: '50 min', status: 'terminée', lessonId: 'tle-pc-24-acides-amines-stereochimie', note: 'Rédigé' },
  { order: 25, part: 'Physique-Chimie — Terminale', title: 'Production, transport et utilisation de l’énergie électrique', duration: '45 min', status: 'terminée', lessonId: 'tle-pc-25-l2-energie-electrique', note: 'Rédigé' },
  { order: 26, part: 'Physique-Chimie — Terminale', title: 'Matières plastiques et textiles', duration: '40 min', status: 'terminée', lessonId: 'tle-pc-26-l2-plastiques-textiles', note: 'Rédigé' },
  { order: 27, part: 'Physique-Chimie — Terminale', title: 'Savons, lessives, antiseptiques et désinfectants', duration: '45 min', status: 'terminée', lessonId: 'tle-pc-27-l2-savons-antiseptiques', note: 'Rédigé' },
  { order: 28, part: 'Physique-Chimie — Terminale', title: 'Pollution de l’air et de l’eau', duration: '45 min', status: 'terminée', lessonId: 'tle-pc-28-l2-pollution-air-eau', note: 'Rédigé' }
];

export const LESSONS_TLE_ECONOMIE_PLAN = [
  { order: 1, part: 'Économie — Terminale STEG : croissance et développement', title: 'La croissance économique : mesure et facteurs', duration: '45 min', status: 'terminée', lessonId: 'tle-eco-01-croissance-economique', note: 'Rédigé' },
  { order: 2, part: 'Économie — Terminale STEG : croissance et développement', title: 'Développement et sous-développement', duration: '45 min', status: 'terminée', lessonId: 'tle-eco-02-developpement-sous-developpement', note: 'Rédigé' },
  { order: 3, part: 'Économie — Terminale STEG : croissance et développement', title: 'La pauvreté : notions et mesures', duration: '40 min', status: 'terminée', lessonId: 'tle-eco-03-pauvrete', note: 'Rédigé' },
  { order: 4, part: 'Économie — Terminale STEG : croissance et développement', title: 'Croissance économique et réduction de la pauvreté', duration: '45 min', status: 'terminée', lessonId: 'tle-eco-04-croissance-pauvrete', note: 'Rédigé' },
  { order: 5, part: 'Économie — Terminale STEG : croissance et développement', title: 'Capital humain et facteurs culturels de la croissance', duration: '40 min', status: 'terminée', lessonId: 'tle-eco-05-capital-humain-culture', note: 'Rédigé' },
  { order: 6, part: 'Économie — Terminale STEG : industrialisation', title: 'L’industrialisation : notion et structure de l’économie', duration: '40 min', status: 'terminée', lessonId: 'tle-eco-06-industrialisation-structure', note: 'Rédigé' },
  { order: 7, part: 'Économie — Terminale STEG : industrialisation', title: 'Industrialisation et croissance : le cas du Sénégal', duration: '45 min', status: 'terminée', lessonId: 'tle-eco-07-industrialisation-croissance-senegal', note: 'Rédigé' },
  { order: 8, part: 'Économie — Terminale STEG : industrialisation', title: 'Compétitivité prix et hors prix : les limites de l’industrie africaine', duration: '45 min', status: 'terminée', lessonId: 'tle-eco-08-competitivite-industrie-africaine', note: 'Rédigé' },
  { order: 9, part: 'Économie — Terminale STEG : commerce international', title: 'Le commerce extérieur : notions et balance commerciale', duration: '45 min', status: 'terminée', lessonId: 'tle-eco-09-commerce-exterieur', note: 'Rédigé' },
  { order: 10, part: 'Économie — Terminale STEG : commerce international', title: 'Les indicateurs du commerce extérieur : couverture, ouverture, pénétration', duration: '45 min', status: 'terminée', lessonId: 'tle-eco-10-indicateurs-commerce', note: 'Rédigé' },
  { order: 11, part: 'Économie — Terminale STEG : commerce international', title: 'Le libre-échange : avantages et limites pour les pays en développement', duration: '45 min', status: 'terminée', lessonId: 'tle-eco-11-libre-echange', note: 'Rédigé' },
  { order: 12, part: 'Économie — Terminale STEG : commerce international', title: 'Le protectionnisme : formes, arguments et effets', duration: '45 min', status: 'terminée', lessonId: 'tle-eco-12-protectionnisme', note: 'Rédigé' },
  { order: 13, part: 'Économie — Terminale STEG : commerce international', title: 'L’insertion de l’Afrique dans le commerce mondial et l’intégration régionale', duration: '45 min', status: 'terminée', lessonId: 'tle-eco-13-insertion-afrique-integration', note: 'Rédigé' },
  { order: 14, part: 'Économie — Terminale STEG : méthodologie', title: 'Méthodologie 1 : définir des termes et interpréter des valeurs', duration: '40 min', status: 'terminée', lessonId: 'tle-eco-14-methodo-definir-interpreter', note: 'Rédigé' },
  { order: 15, part: 'Économie — Terminale STEG : méthodologie', title: 'Méthodologie 2 : calculer et représenter graphiquement', duration: '50 min', status: 'terminée', lessonId: 'tle-eco-15-methodo-calculs-graphiques', note: 'Rédigé' },
  { order: 16, part: 'Économie — Terminale STEG : méthodologie', title: 'Méthodologie 3 : le sujet argumentatif', duration: '50 min', status: 'terminée', lessonId: 'tle-eco-16-sujet-argumentatif', note: 'Rédigé' }
];
