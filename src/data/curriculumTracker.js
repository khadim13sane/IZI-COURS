import { LESSONS_6EME_GEO_PART1 } from './lessons-6eme-geo-part1.js';
import { LESSONS_6EME_GEO_PART2 } from './lessons-6eme-geo-part2.js';

/**
 * Tableau de suivi complet des programmes (6ème → Terminale) pour Daraji.
 * Référence de progression : Sama Cours (https://samacours.com/programmes).
 * Chaque source cite le document officiel ou fascicule mentionné, son lien, son année (si connue)
 * et son statut de vérification (« Vérifiée » ou « À vérifier »).
 */

export const CURRICULUM_SOURCES_CATALOG = [
  // 6ème
  {
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    samacoursUrl: 'https://samacours.com/programmes/6eme/mathematiques',
    officialDocTitle: 'Guide d’usage des programmes de mathématiques (de la 6e à la 3e)',
    docYear: 'Non daté sur la page',
    verificationStatus: 'Vérifiée',
    discrepancyNote: 'La leçon 10 « Repérage » (4 h) figure en Partie 1 (Activités numériques) sur Sama Cours alors qu’elle relève souvent du repérage géométrique ; nous conservons l’ordre numéroté 1 → 19 et signalons ce point.',
    totalPlannedLessons: 19,
    completedCount: 19,
    status: 'Terminé (19 / 19 leçons rédigées — Lots 1 à 7)'
  },
  { classId: '6eme', subjectId: 'francais', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/6eme/francais', officialDocTitle: 'Guide d’usage des programmes de français (6e à 3e) et guide pédagogique de français 6e — MEN (DEMSG / USAID-EDB)', docYear: 'Octobre 2012 (réf. 2010 ; IA Thiès 2017-2018)', verificationStatus: 'Vérifiée', discrepancyNote: 'Le regroupement en 12 leçons est propre à Sama Cours ; l’ordre suit la progression de l’IA de Thiès (2017-2018).', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées — Lots 1 à 4)' },
  { classId: '6eme', subjectId: 'anglais', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/6eme/anglais', officialDocTitle: 'Programmes de LV Anglais, enseignement moyen et secondaire — MEN / IGEN / Commission nationale pour l’anglais', docYear: '2003 (3e éd. ; 5 h/sem.)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 16, completedCount: 16, status: 'Terminé (16 / 16 leçons rédigées — Lots 1 à 6)' },
  { classId: '6eme', subjectId: 'histoire', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/6eme/histoire', officialDocTitle: 'Guide d’usage des programmes d’histoire — MEN (DEMSG / USAID-EDB)', docYear: 'Octobre 2012', verificationStatus: 'Vérifiée', discrepancyNote: '22 leçons dont 4 activités complémentaires (visite, enquête, exposé, exploitation de documents).', totalPlannedLessons: 22, completedCount: 22, status: 'Terminé (22 / 22 leçons rédigées — Lots 1 à 8)' },
  { classId: '6eme', subjectId: 'geographie', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/6eme/geographie', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: 'Non daté sur la page', verificationStatus: 'Vérifiée', discrepancyNote: '39 leçons organisées sur 6 régions du Sénégal.', totalPlannedLessons: 39, completedCount: 39, status: 'Terminé (39 / 39 leçons rédigées — 6 régions)' },
  { classId: '6eme', subjectId: 'svt', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/6eme/svt', officialDocTitle: 'Programme de Sciences de la Vie et de la Terre des CEM (6ème à 3ème) — MEN Sénégal (+ fascicules ADEM)', docYear: '2008 (2 h/sem. ; 62 h/an)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées — Lots 1 à 4)' },

  // 5ème
  { classId: '5eme', subjectId: 'mathematiques', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/5eme/mathematiques', officialDocTitle: 'Guide d’usage des programmes de mathématiques (de la 6e à la 3e) — MEN (DEMSG / USAID-EDB)', docYear: 'Septembre 2012 (5 h/sem.)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées — Lots 1 à 4)' },
  { classId: '5eme', subjectId: 'francais', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/5eme/francais', officialDocTitle: 'Guide d’usage des programmes de français et Guide pédagogique de français de 5ème — MEN (DEMSG)', docYear: '2012 (ordre IA Thiès 2017-2018)', verificationStatus: 'Vérifiée', discrepancyNote: 'Ordre des leçons d’après l’IA de Thiès (2017-2018).', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées — Lots 1 à 4)' },
  { classId: '5eme', subjectId: 'anglais', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/5eme/anglais', officialDocTitle: 'Programmes de LV Anglais, enseignement moyen et secondaire — MEN / CNA', docYear: '2003 (3e éd. ; IA Thiès 2017-2018)', verificationStatus: 'Vérifiée', discrepancyNote: 'Progression harmonisée de l’IA de Thiès (2017-2018).', totalPlannedLessons: 16, completedCount: 16, status: 'Terminé (16 / 16 leçons rédigées — Lots 1 à 5)' },
  { classId: '5eme', subjectId: 'histoire', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/5eme/histoire', officialDocTitle: 'Guide d’usage des programmes d’histoire (de la 6ème à la 3ème) — MEN (DEMSG / USAID-EDB)', docYear: 'Octobre 2012', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 22, completedCount: 22, status: 'Terminé (22 / 22 leçons rédigées — Lots 1 à 8)' },
  { classId: '5eme', subjectId: 'geographie', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/5eme/geographie', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire — MEN / CNHG', docYear: '2004', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 26, completedCount: 26, status: 'Terminé (26 / 26 leçons rédigées — Lots 1 à 8)' },
  { classId: '5eme', subjectId: 'svt', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/5eme/svt', officialDocTitle: 'Programme de Sciences de la Vie et de la Terre des CEM (6e à 3e) — MEN (+ fascicule ADEM 5e)', docYear: '2008 (2 h/sem. ; 62 h/an)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées — Lots 1 à 4)' },

  // 4ème
  { classId: '4eme', subjectId: 'mathematiques', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/4eme/mathematiques', officialDocTitle: 'Guide d’usage des programmes de mathématiques (de la 6e à la 3e)', docYear: 'Septembre 2012 (5 h/sem.)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 14, completedCount: 14, status: 'Terminé (14 / 14 leçons rédigées)' },
  { classId: '4eme', subjectId: 'francais', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/4eme/francais', officialDocTitle: 'Guide d’usage des programmes de français et guide pédagogique de français 4e', docYear: '2012', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées)' },
  { classId: '4eme', subjectId: 'anglais', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/4eme/anglais', officialDocTitle: 'Programmes de langue vivante Anglais, enseignement moyen et secondaire', docYear: '2003 (3e éd.)', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 15, completedCount: 15, status: 'Terminé (15 / 15 leçons rédigées)' },
  { classId: '4eme', subjectId: 'histoire', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/4eme/histoire', officialDocTitle: 'Guide d’usage des programmes d’histoire (de la 6ème à la 3ème)', docYear: 'Octobre 2012', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 24, completedCount: 24, status: 'Terminé (24 / 24 leçons rédigées)' },
  { classId: '4eme', subjectId: 'geographie', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/4eme/geographie', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: '2004', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 22, completedCount: 22, status: 'Terminé (22 / 22 leçons rédigées)' },
  { classId: '4eme', subjectId: 'physique-chimie', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/4eme/sciences', officialDocTitle: 'Programmes de sciences physiques du cycle moyen (classes de 4ème et de 3ème)', docYear: '2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 12, completedCount: 12, status: 'Terminé (12 / 12 leçons rédigées)' },
  { classId: '4eme', subjectId: 'svt', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/4eme/svt', officialDocTitle: 'Programme de Sciences de la Vie et de la Terre des CEM (classes de 6e à 3e)', docYear: '2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 13, completedCount: 13, status: 'Terminé (13 / 13 leçons rédigées)' },

  // 3ème
  { classId: '3eme', subjectId: 'mathematiques', series: 'Tronc commun (BFEM)', samacoursUrl: 'https://samacours.com/programmes/3eme/mathematiques', officialDocTitle: 'Guide d’usage des programmes de mathématiques (de la 6e à la 3e)', docYear: 'Septembre 2012', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 13, completedCount: 13, status: 'Terminé (13 / 13 leçons rédigées)' },
  { classId: '3eme', subjectId: 'francais', series: 'Tronc commun (BFEM)', samacoursUrl: 'https://samacours.com/programmes/3eme/francais', officialDocTitle: 'Liste des leçons établie par Sama Cours d’après les épreuves de français du BFEM', docYear: '2012', verificationStatus: 'Vérifiée', discrepancyNote: 'Basé sur les épreuves du BFEM et les objectifs officiels de 3ème.', totalPlannedLessons: 8, completedCount: 8, status: 'Terminé (8 / 8 leçons rédigées)' },
  { classId: '3eme', subjectId: 'anglais', series: 'Tronc commun (BFEM)', samacoursUrl: 'https://samacours.com/programmes/3eme/anglais', officialDocTitle: 'Liste de leçons établie d’après un fascicule d’établissement et les sujets du BFEM', docYear: 'Non daté', verificationStatus: 'À vérifier', discrepancyNote: 'Source issue d’un fascicule d’établissement et des sujets du BFEM : à croiser avec le programme officiel LV Anglais.', totalPlannedLessons: 21, completedCount: 21, status: 'Terminée' },
  { classId: '3eme', subjectId: 'histoire', series: 'Tronc commun (BFEM)', samacoursUrl: 'https://samacours.com/programmes/3eme/histoire', officialDocTitle: 'Programme d’histoire (classes de la 6ème à la Terminale)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 22, completedCount: 22, status: 'Terminée' },
  { classId: '3eme', subjectId: 'geographie', series: 'Tronc commun (BFEM)', samacoursUrl: 'https://samacours.com/programmes/3eme/geographie', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 10, completedCount: 10, status: 'Terminée' },
  { classId: '3eme', subjectId: 'physique-chimie', series: 'Tronc commun (BFEM)', samacoursUrl: 'https://samacours.com/programmes/3eme/sciences', officialDocTitle: 'Manuel et programme de physique-chimie 3ème du cycle moyen', docYear: '2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 11, completedCount: 11, status: 'Terminé (11 / 11 leçons rédigées)' },
  { classId: '3eme', subjectId: 'svt', series: 'Tronc commun (BFEM)', samacoursUrl: 'https://samacours.com/programmes/3eme/svt', officialDocTitle: 'Programme et livret de Sciences de la Vie et de la Terre — Troisième', docYear: '2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: 15, completedCount: 15, status: 'Terminé (15 / 15 leçons rédigées)' },

  // Seconde
  { classId: 'seconde', subjectId: 'mathematiques', series: 'Séries L, S (séparées)', samacoursUrl: 'https://samacours.com/programmes/seconde/mathematiques', officialDocTitle: 'Programmes de mathématiques du second cycle (Seconde S) et des séries L (Seconde L)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: 'Les chapitres des séries L (8 chapitres) et S (géométrie + numérique) sont distincts.', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'seconde', subjectId: 'francais', series: 'Séries L, S', samacoursUrl: 'https://samacours.com/programmes/seconde/francais', officialDocTitle: 'Fascicule de français — Secondes L et S', docYear: 'Non daté', verificationStatus: 'À vérifier', discrepancyNote: 'Référence issue d’un fascicule : à comparer aux Nouveaux programmes de français.', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'seconde', subjectId: 'anglais', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/seconde/anglais', officialDocTitle: 'Liste de leçons établie par Sama Cours (21 leçons de grammaire)', docYear: 'Non daté', verificationStatus: 'À vérifier', discrepancyNote: 'Liste de 21 leçons établie par Sama Cours sans document officiel cité sur la page.', totalPlannedLessons: 21, completedCount: 0, status: 'À rédiger' },
  { classId: 'seconde', subjectId: 'histoire', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/seconde/histoire', officialDocTitle: 'Programme d’histoire (classes de la 6ème à la Terminale)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'seconde', subjectId: 'geographie', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/seconde/geographie', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'seconde', subjectId: 'physique-chimie', series: 'Séries L2, S (séparées)', samacoursUrl: 'https://samacours.com/programmes/seconde/sciences', officialDocTitle: 'Programme de sciences physiques du cycle secondaire — classes de Seconde S et de Seconde L2', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'seconde', subjectId: 'svt', series: 'Séries L, S (séparées)', samacoursUrl: 'https://samacours.com/programmes/seconde/svt', officialDocTitle: 'Programmes de Sciences de la Vie et de la Terre du second cycle', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'seconde', subjectId: 'economie', series: 'Série L2', samacoursUrl: 'https://samacours.com/programmes/seconde/economie', officialDocTitle: 'Curriculum d’économie générale, classe de Seconde L2', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: 'Concerne spécifiquement la série L2.', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },

  // Première
  { classId: 'premiere', subjectId: 'mathematiques', series: 'Séries L, S1-S3, S2-S4 (séparées)', samacoursUrl: 'https://samacours.com/programmes/premiere/mathematiques', officialDocTitle: 'Programmes de mathématiques du second cycle (Première L, S1-S3, S2-S4)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'premiere', subjectId: 'francais', series: 'Séries L, S', samacoursUrl: 'https://samacours.com/programmes/premiere/francais', officialDocTitle: 'Liste des leçons établie par Sama Cours d’après les Nouveaux programmes de français', docYear: 'Non daté', verificationStatus: 'À vérifier', discrepancyNote: 'Liste structurée par Sama Cours d’après les objectifs du second cycle.', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'premiere', subjectId: 'philosophie', series: 'Séries L, S', samacoursUrl: 'https://samacours.com/programmes/premiere/philosophie', officialDocTitle: 'Programme de philosophie — transition 2006-2007 et 2007-2008 (réforme de 2004)', docYear: '2004 / 2006-2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'premiere', subjectId: 'anglais', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/premiere/anglais', officialDocTitle: 'Programmes de LV anglais, enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'premiere', subjectId: 'histoire', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/premiere/histoire', officialDocTitle: 'Programme d’histoire (classes de la 6ème à la Terminale)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'premiere', subjectId: 'geographie', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/premiere/geographie', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 1, status: 'À rédiger' },
  { classId: 'premiere', subjectId: 'physique-chimie', series: 'Séries L2, S (séparées)', samacoursUrl: 'https://samacours.com/programmes/premiere/sciences', officialDocTitle: 'Programme de sciences physiques des classes de Première S1-S2 et L2', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'premiere', subjectId: 'svt', series: 'Séries L2, S1, S2 (séparées)', samacoursUrl: 'https://samacours.com/programmes/premiere/svt', officialDocTitle: 'Programmes de Sciences de la Vie et de la Terre du second cycle', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'premiere', subjectId: 'economie', series: 'Série L2', samacoursUrl: 'https://samacours.com/programmes/premiere/economie', officialDocTitle: 'Curriculum d’économie générale, classe de Première L2', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: 'Concerne spécifiquement la série L2.', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },

  // Terminale
  { classId: 'terminale', subjectId: 'mathematiques', series: 'Séries L, S1-S3, S2-S4 (séparées)', samacoursUrl: 'https://samacours.com/programmes/terminale/mathematiques', officialDocTitle: 'Programmes de mathématiques des classes de Terminale (L, S1-S3, S2-S4)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 1, status: 'À rédiger' },
  { classId: 'terminale', subjectId: 'philosophie', series: 'Séries L, S (séparées)', samacoursUrl: 'https://samacours.com/programmes/terminale/philosophie', officialDocTitle: 'Programme de philosophie, Terminale — transition 2006-2007 et 2007-2008', docYear: '2006-2008', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 1, status: 'À rédiger' },
  { classId: 'terminale', subjectId: 'francais', series: 'Séries L, S', samacoursUrl: 'https://samacours.com/programmes/terminale/francais', officialDocTitle: 'Nouveaux programmes de français — Enseignement secondaire général', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'terminale', subjectId: 'anglais', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/terminale/anglais', officialDocTitle: 'Programmes de LV anglais, enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'terminale', subjectId: 'histoire', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/terminale/histoire', officialDocTitle: 'Programme d’histoire (classes de la 6ème à la Terminale)', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'terminale', subjectId: 'geographie', series: 'Tronc commun', samacoursUrl: 'https://samacours.com/programmes/terminale/geographie', officialDocTitle: 'Programme de géographie de l’enseignement moyen et secondaire', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'terminale', subjectId: 'physique-chimie', series: 'Séries L2, S1-S2 (séparées)', samacoursUrl: 'https://samacours.com/programmes/terminale/sciences', officialDocTitle: 'Programme de sciences physiques des classes de Terminale S1, S2 et L2', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' },
  { classId: 'terminale', subjectId: 'svt', series: 'Séries S2, S1, L2 (séparées)', samacoursUrl: 'https://samacours.com/programmes/terminale/svt', officialDocTitle: 'Programmes de Sciences de la Vie et de la Terre du second cycle', docYear: 'Non daté', verificationStatus: 'Vérifiée', discrepancyNote: '', totalPlannedLessons: null, completedCount: 0, status: 'À rédiger' }
];

/**
 * Progression détaillée des 19 leçons de Mathématiques 6ème (Sama Cours / Guide d'usage 6e-3e).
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
  { order: 12, part: 'Partie 2 : Activités géométriques', title: 'Le cercle', duration: '6 h', status: 'terminée', lessonId: '6eme-maths-12-cercle', note: 'Lot 4 Daraji rédigé' },
  { order: 13, part: 'Partie 2 : Activités géométriques', title: 'Droites perpendiculaires et droites parallèles', duration: '8 h', status: 'terminée', lessonId: '6eme-maths-13-droites-perp-para', note: 'Lot 5 Daraji rédigé' },
  { order: 14, part: 'Partie 2 : Activités géométriques', title: 'Symétrie orthogonale par rapport à une droite', duration: '8 h', status: 'terminée', lessonId: '6eme-maths-14-symetrie-orthogonale', note: 'Lot 5 Daraji rédigé' },
  { order: 15, part: 'Partie 2 : Activités géométriques', title: 'Les angles', duration: '8 h', status: 'terminée', lessonId: '6eme-maths-15-les-angles', note: 'Lot 5 Daraji rédigé' },
  { order: 16, part: 'Partie 2 : Activités géométriques', title: 'Les polygones', duration: '12 h', status: 'terminée', lessonId: '6eme-maths-16-polygones', note: 'Lot 6 Daraji rédigé' },
  { order: 17, part: 'Partie 2 : Activités géométriques', title: 'Les aires', duration: '4 h', status: 'terminée', lessonId: '6eme-maths-17-les-aires', note: 'Lot 6 Daraji rédigé' },
  { order: 18, part: 'Partie 2 : Activités géométriques', title: 'La géométrie dans l’espace', duration: '10 h', status: 'terminée', lessonId: '6eme-maths-18-geometrie-espace', note: 'Lot 7 Daraji rédigé' },
  { order: 19, part: 'Partie 2 : Activités géométriques', title: 'Repérage sur la sphère', duration: '4 h', status: 'terminée', lessonId: '6eme-maths-19-reperage-sphere', note: 'Lot 7 Daraji rédigé' }
];

/**
 * Progression détaillée des 12 leçons de Français 6ème (Sama Cours / IA Thiès 2017-2018).
 */
export const LESSONS_6EME_FRANCAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Communiquer, lire et écrire', title: 'Communiquer : la situation de communication et les registres de langue', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-01-communication-registres', note: 'Lot 1 Daraji rédigé' },
  { order: 2, part: 'Partie 1 : Communiquer, lire et écrire', title: 'Le conte et le récit merveilleux', duration: '12 h', status: 'terminée', lessonId: '6eme-fr-02-conte-merveilleux', note: 'Lot 1 Daraji rédigé' },
  { order: 3, part: 'Partie 1 : Communiquer, lire et écrire', title: 'Raconter : le texte narratif', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-03-texte-narratif', note: 'Lot 1 Daraji rédigé' },
  { order: 4, part: 'Partie 1 : Communiquer, lire et écrire', title: 'Décrire un lieu, un personnage, une image', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-04-description-image', note: 'Lot 2 Daraji rédigé' },
  { order: 5, part: 'Partie 1 : Communiquer, lire et écrire', title: 'La lettre personnelle', duration: '11 h 30', status: 'terminée', lessonId: '6eme-fr-05-lettre-personnelle', note: 'Lot 2 Daraji rédigé' },
  { order: 6, part: 'Partie 2 : Poésie, fables et théâtre', title: 'Découvrir la poésie', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-06-decouvrir-poesie', note: 'Lot 2 Daraji rédigé' },
  { order: 7, part: 'Partie 2 : Poésie, fables et théâtre', title: 'Fables, proverbes, devinettes et premières scènes de théâtre', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-07-fables-theatre', note: 'Lot 3 Daraji rédigé' },
  { order: 8, part: 'Partie 3 : Étude de la langue', title: 'La phrase simple et le groupe nominal', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-08-phrase-groupe-nominal', note: 'Lot 3 Daraji rédigé' },
  { order: 9, part: 'Partie 3 : Étude de la langue', title: 'Le verbe et ses compléments, relier les phrases', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-09-verbe-complements', note: 'Lot 3 Daraji rédigé' },
  { order: 10, part: 'Partie 3 : Étude de la langue', title: 'Conjuguer : groupes, modes et temps', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-10-conjugaison-temps', note: 'Lot 4 Daraji rédigé' },
  { order: 11, part: 'Partie 3 : Étude de la langue', title: 'Écrire sans fautes : accords, accents, ponctuation, homophones', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-11-orthographe-accords', note: 'Lot 4 Daraji rédigé' },
  { order: 12, part: 'Partie 3 : Étude de la langue', title: 'Le mot : formation, sens et dictionnaire', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-fr-12-formation-sens-mot', note: 'Lot 4 Daraji rédigé' }
];

/**
 * Progression détaillée des 12 leçons de SVT 6ème (Programme CEM 2008).
 */
export const LESSONS_6EME_SVT_PLAN = [
  { order: 1, part: 'Thème 1 — L’environnement', title: 'Les composantes de l’environnement', duration: '4 h', status: 'terminée', lessonId: '6eme-svt-01-composantes-environnement', note: 'Lot 1 Daraji rédigé' },
  { order: 2, part: 'Thème 1 — L’environnement', title: 'Classification et répartition des êtres vivants', duration: '4 h', status: 'terminée', lessonId: '6eme-svt-02-classification-repartition', note: 'Lot 1 Daraji rédigé' },
  { order: 3, part: 'Thème 1 — L’environnement', title: 'Les relations dans l’environnement', duration: '6 h', status: 'terminée', lessonId: '6eme-svt-03-relations-environnement', note: 'Lot 1 Daraji rédigé' },
  { order: 4, part: 'Thème 2 — La production d’aliments', title: 'La production d’aliments par les végétaux chlorophylliens', duration: '6 h', status: 'terminée', lessonId: '6eme-svt-04-vegetaux-chlorophylliens', note: 'Lot 2 Daraji rédigé' },
  { order: 5, part: 'Thème 2 — La production d’aliments', title: 'L’amélioration de la production d’aliments par les animaux et les végétaux', duration: '4 h', status: 'terminée', lessonId: '6eme-svt-05-amelioration-production', note: 'Lot 2 Daraji rédigé' },
  { order: 6, part: 'Thème 3 — Le déplacement', title: 'Déplacement chez les animaux : adaptation aux différents milieux', duration: '10 h', status: 'terminée', lessonId: '6eme-svt-06-deplacement-animaux', note: 'Lot 2 Daraji rédigé' },
  { order: 7, part: 'Thème 4 — La reproduction', title: 'Introduction aux notions de cellule et de division cellulaire', duration: '4 h', status: 'terminée', lessonId: '6eme-svt-07-cellule-division', note: 'Lot 3 Daraji rédigé' },
  { order: 8, part: 'Thème 4 — La reproduction', title: 'Comment obtenir une nouvelle plante ?', duration: '8 h', status: 'terminée', lessonId: '6eme-svt-08-nouvelle-plante', note: 'Lot 3 Daraji rédigé' },
  { order: 9, part: 'Thème 5 — Agressions contre l’Homme', title: 'Le paludisme', duration: '4 h', status: 'terminée', lessonId: '6eme-svt-09-paludisme', note: 'Lot 3 Daraji rédigé' },
  { order: 10, part: 'Thème 5 — Agressions contre l’Homme', title: 'L’ascaridiase', duration: '2 h', status: 'terminée', lessonId: '6eme-svt-10-ascaridiase', note: 'Lot 4 Daraji rédigé' },
  { order: 11, part: 'Thème 5 — Agressions contre l’Homme', title: 'Le choléra', duration: '2 h', status: 'terminée', lessonId: '6eme-svt-11-cholera', note: 'Lot 4 Daraji rédigé' },
  { order: 12, part: 'Thème 6 — Les paysages', title: 'Les éléments du paysage et la diversité des paysages', duration: '8 h', status: 'terminée', lessonId: '6eme-svt-12-paysages', note: 'Lot 4 Daraji rédigé' }
];

/**
 * Progression détaillée des 16 leçons d’Anglais 6ème (Programme LV Anglais 2003).
 */
export const LESSONS_6EME_ANGLAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Se présenter et vivre à l’école', title: 'Hello ! Salutations, présentations et alphabet', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-01-hello-salutations', note: 'Lot 1 Daraji rédigé' },
  { order: 2, part: 'Partie 1 : Se présenter et vivre à l’école', title: 'À l’école : ma salle de classe', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-02-classroom', note: 'Lot 1 Daraji rédigé' },
  { order: 3, part: 'Partie 1 : Se présenter et vivre à l’école', title: 'Qui suis-je ? Nombres, adresse, téléphone et nationalité', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-03-numbers-nationality', note: 'Lot 1 Daraji rédigé' },
  { order: 4, part: 'Partie 1 : Se présenter et vivre à l’école', title: 'Les métiers : que font-ils ?', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-04-jobs', note: 'Lot 2 Daraji rédigé' },
  { order: 5, part: 'Partie 1 : Se présenter et vivre à l’école', title: 'L’heure, les jours, les mois et les dates', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-05-time-dates', note: 'Lot 2 Daraji rédigé' },
  { order: 6, part: 'Partie 2 : Famille, maison et vie quotidienne', title: 'Ma famille', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-06-family', note: 'Lot 2 Daraji rédigé' },
  { order: 7, part: 'Partie 2 : Famille, maison et vie quotidienne', title: 'Ma maison : pièces et meubles', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-07-house', note: 'Lot 3 Daraji rédigé' },
  { order: 8, part: 'Partie 2 : Famille, maison et vie quotidienne', title: 'Repas, boissons et goûts : I like…', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-08-food-likes', note: 'Lot 3 Daraji rédigé' },
  { order: 9, part: 'Partie 2 : Famille, maison et vie quotidienne', title: 'Ma journée : les habitudes', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-09-daily-routine', note: 'Lot 3 Daraji rédigé' },
  { order: 10, part: 'Partie 2 : Famille, maison et vie quotidienne', title: 'Décrire les gens : le corps et les vêtements', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-10-people-clothes', note: 'Lot 4 Daraji rédigé' },
  { order: 11, part: 'Partie 3 : Temps, santé et actions en cours', title: 'Que fais-tu ? Le présent continu', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-11-present-continuous', note: 'Lot 4 Daraji rédigé' },
  { order: 12, part: 'Partie 3 : Temps, santé et actions en cours', title: 'Faire des achats au marché', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-12-market', note: 'Lot 4 Daraji rédigé' },
  { order: 13, part: 'Partie 3 : Temps, santé et actions en cours', title: 'Le temps qu’il fait et les saisons', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-13-weather-seasons', note: 'Lot 5 Daraji rédigé' },
  { order: 14, part: 'Partie 3 : Temps, santé et actions en cours', title: 'La santé : can, must et may', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-14-health-modals', note: 'Lot 5 Daraji rédigé' },
  { order: 15, part: 'Partie 4 : Passé et avenir', title: 'Le week-end dernier : le prétérit simple', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-15-past-simple', note: 'Lot 6 Daraji rédigé' },
  { order: 16, part: 'Partie 4 : Passé et avenir', title: 'Projets et fêtes : going to et mots de liaison', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-ang-16-future-projects', note: 'Lot 6 Daraji rédigé' }
];

/**
 * Progression détaillée des 22 leçons d’Histoire 6ème (Guide d'usage oct. 2012).
 */
export const LESSONS_6EME_HISTOIRE_PLAN = [
  { order: 1, part: 'Partie 1 : Civilisations préhistoriques', title: 'Introduction à l’étude de l’histoire', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-01-intro-histoire', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Civilisations préhistoriques', title: 'La préhistoire : les grandes divisions', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-02-prehistoire-divisions', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Civilisations préhistoriques', title: 'La préhistoire africaine : Paléolithique et Néolithique', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-03-prehistoire-africaine', note: 'Rédigé' },
  { order: 4, part: 'Partie 1 : Civilisations préhistoriques', title: 'Préhistoire et protohistoire au Sénégal', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-04-prehistoire-senegal', note: 'Rédigé' },
  { order: 5, part: 'Partie 1 : Civilisations préhistoriques', title: 'Visite de sites préhistoriques, de musées (activité)', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-05-visite-sites-musees', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Civilisations antiques africaines', title: 'L’Égypte pharaonique : le pays, les hommes, les périodes', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-06-egypte-pharaonique', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Civilisations antiques africaines', title: 'La civilisation égyptienne', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-07-civilisation-egyptienne', note: 'Rédigé' },
  { order: 8, part: 'Partie 2 : Civilisations antiques africaines', title: 'La Nubie antique', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-08-nubie', note: 'Rédigé' },
  { order: 9, part: 'Partie 2 : Civilisations antiques africaines', title: 'L’Éthiopie antique', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-09-ethiopie', note: 'Rédigé' },
  { order: 10, part: 'Partie 2 : Civilisations antiques africaines', title: 'Relations entre l’Afrique du Nord-Est et l’Afrique intérieure', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-10-relations-afrique', note: 'Rédigé' },
  { order: 11, part: 'Partie 2 : Civilisations antiques africaines', title: 'La civilisation carthaginoise', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-11-carthage', note: 'Rédigé' },
  { order: 12, part: 'Partie 2 : Civilisations antiques africaines', title: 'Exploitation d’images et de textes (activité)', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-12-exploitation-docs', note: 'Rédigé' },
  { order: 13, part: 'Partie 3 : Civilisations antiques de l’Asie', title: 'La Mésopotamie : cadre et civilisation', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-13-mesopotamie', note: 'Rédigé' },
  { order: 14, part: 'Partie 3 : Civilisations antiques de l’Asie', title: 'La Palestine : cadre et civilisation', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-14-palestine', note: 'Rédigé' },
  { order: 15, part: 'Partie 3 : Civilisations antiques de l’Asie', title: 'Enquête sur le foyer des religions monothéistes (activité)', duration: 'Non précisée', status: 'terminée', lessonId: '6eme-hist-15-enquete-monotheisme', note: 'Rédigé' },
  { order: 16, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'La Grèce : le pays, les hommes, les grandes périodes', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-16-grece-pays-periodes', note: 'Rédigé' },
  { order: 17, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'Les civilisations grecques', duration: '2 h', status: 'terminée', lessonId: '6eme-hist-17-civilisations-grecques', note: 'Rédigé' },
  { order: 18, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'Rome, de la cité à l’Empire', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-18-rome-empire', note: 'Rédigé' },
  { order: 19, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'La civilisation romaine et son évolution', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-19-civilisation-romaine', note: 'Rédigé' },
  { order: 20, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'Le christianisme et son expansion dans le monde romain', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-20-christianisme', note: 'Rédigé' },
  { order: 21, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'Conclusion : les grandes invasions en Europe et en Afrique', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-21-grandes-invasions', note: 'Rédigé' },
  { order: 22, part: 'Partie 4 : Civilisations antiques de l’Europe', title: 'Exposé sur des thèmes choisis (activité)', duration: '1 h', status: 'terminée', lessonId: '6eme-hist-22-expose-methodologie', note: 'Rédigé' }
];

/**
 * Progression détaillée des 39 leçons de Géographie 6ème (6 régions du Sénégal).
 */
export const LESSONS_6EME_GEO_PLAN = [...LESSONS_6EME_GEO_PART1, ...LESSONS_6EME_GEO_PART2].map((l, idx) => ({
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
  { order: 5, part: 'Partie 1 : Activités numériques', title: 'Nombres décimaux relatifs', duration: '10 h', status: 'terminée', lessonId: '5eme-maths-05-relatifs', note: 'Lot 2 5ème rédigé' },
  { order: 6, part: 'Partie 1 : Activités numériques', title: 'Représentation graphique d’un tableau de correspondance', duration: '4 h', status: 'terminée', lessonId: '5eme-maths-06-graphiques', note: 'Lot 2 5ème rédigé' },
  { order: 7, part: 'Partie 2 : Activités géométriques', title: 'Symétrie centrale', duration: '12 h', status: 'terminée', lessonId: '5eme-maths-07-symetrie-centrale', note: 'Lot 3 5ème rédigé' },
  { order: 8, part: 'Partie 2 : Activités géométriques', title: 'Les angles', duration: '8 h', status: 'terminée', lessonId: '5eme-maths-08-angles', note: 'Lot 3 5ème rédigé' },
  { order: 9, part: 'Partie 2 : Activités géométriques', title: 'Les parallélogrammes', duration: '8 h', status: 'terminée', lessonId: '5eme-maths-09-parallelogrammes', note: 'Lot 3 5ème rédigé' },
  { order: 10, part: 'Partie 2 : Activités géométriques', title: 'Les triangles', duration: '12 h', status: 'terminée', lessonId: '5eme-maths-10-triangles', note: 'Lot 4 5ème rédigé' },
  { order: 11, part: 'Partie 2 : Activités géométriques', title: 'Les autres quadrilatères', duration: '10 h', status: 'terminée', lessonId: '5eme-maths-11-autres-quadrilateres', note: 'Lot 4 5ème rédigé' },
  { order: 12, part: 'Partie 2 : Activités géométriques', title: 'La géométrie dans l’espace', duration: '7 h', status: 'terminée', lessonId: '5eme-maths-12-geometrie-espace', note: 'Lot 4 5ème rédigé' }
];

/**
 * Progression détaillée des 12 leçons de Français 5ème (Sama Cours / IA Thiès 2017-2018).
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
 * Progression détaillée des 16 leçons d'Anglais 5ème (Sama Cours / IA Thiès 2017-2018).
 */
export const LESSONS_5EME_ANGLAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Se présenter et parler du quotidien', title: 'Back to school: me, my friends and questions', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-01-back-to-school', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Se présenter et parler du quotidien', title: 'Everyday activities: present simple or present continuous?', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-02-everyday-activities', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Se présenter et parler du quotidien', title: 'Food and drink: how much, how many?', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-03-food-and-drink', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Règles, avenir et santé', title: 'School rules: must, mustn’t, have to', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-04-school-rules', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Règles, avenir et santé', title: 'Talking about the future: will, going to, present continuous', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-05-talking-about-future', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Règles, avenir et santé', title: 'Health and the body: giving advice', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-06-health-and-body', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : Loisirs, objets et métiers', title: 'Sports, leisure and hobbies', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-07-sports-leisure', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Loisirs, objets et métiers', title: 'Whose is it? Talking about ownership', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-08-ownership', note: 'Rédigé' },
  { order: 9, part: 'Partie 3 : Loisirs, objets et métiers', title: 'Jobs and how things are made: the passive (initiation)', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-09-jobs-passive', note: 'Rédigé' },
  { order: 10, part: 'Partie 4 : Raconter et comparer', title: 'Have you ever…? The present perfect', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-10-present-perfect', note: 'Rédigé' },
  { order: 11, part: 'Partie 4 : Raconter et comparer', title: 'Telling a story: the simple past and the past continuous', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-11-telling-a-story', note: 'Rédigé' },
  { order: 12, part: 'Partie 4 : Raconter et comparer', title: 'Village and town: comparing', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-12-village-town', note: 'Rédigé' },
  { order: 13, part: 'Partie 5 : Se déplacer, décrire et rapporter', title: 'Getting around: times, timetables and directions', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-13-getting-around', note: 'Rédigé' },
  { order: 14, part: 'Partie 5 : Se déplacer, décrire et rapporter', title: 'Describing people and places: who, that and the senses', duration: '4 h', status: 'terminée', lessonId: '5eme-ang-14-describing-people', note: 'Rédigé' },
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
  { order: 14, part: 'Partie 4 : Chapitre III — Les aspects économiques', title: 'L’agriculture', duration: '1 h', status: 'terminée', lessonId: '5eme-geo-14-agriculture', note: 'Rédigé' },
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
  { order: 7, part: 'Partie 2 : Activités géométriques', title: 'Distances', duration: '7 h', status: 'terminée', lessonId: '4eme-maths-07-distances', note: 'Rédigé' },
  { order: 8, part: 'Partie 2 : Activités géométriques', title: 'Droites des milieux', duration: '5 h', status: 'terminée', lessonId: '4eme-maths-08-droites-des-milieux', note: 'Rédigé' },
  { order: 9, part: 'Partie 2 : Activités géométriques', title: 'Droites remarquables dans un triangle ; bissectrices et médianes', duration: '7 h', status: 'terminée', lessonId: '4eme-maths-09-droites-remarquables', note: 'Rédigé' },
  { order: 10, part: 'Partie 2 : Activités géométriques', title: 'Triangle rectangle', duration: '8 h', status: 'terminée', lessonId: '4eme-maths-10-triangle-rectangle', note: 'Rédigé' },
  { order: 11, part: 'Partie 2 : Activités géométriques', title: 'Translations et vecteurs', duration: '8 h', status: 'terminée', lessonId: '4eme-maths-11-translations-vecteurs', note: 'Rédigé' },
  { order: 12, part: 'Partie 2 : Activités géométriques', title: 'Rotations et polygones réguliers', duration: '6 h', status: 'terminée', lessonId: '4eme-maths-12-rotations-polygones', note: 'Rédigé' },
  { order: 13, part: 'Partie 2 : Activités géométriques', title: 'Projection orthogonale dans le plan', duration: '4 h', status: 'terminée', lessonId: '4eme-maths-13-projection-orthogonale', note: 'Rédigé' },
  { order: 14, part: 'Partie 2 : Activités géométriques', title: 'Géométrie dans l’espace', duration: '12 h', status: 'terminée', lessonId: '4eme-maths-14-geometrie-espace', note: 'Rédigé' }
];

/**
 * Progression détaillée des 12 leçons de Français 4ème (Sama Cours / Guide d'usage 4e).
 */
export const LESSONS_4EME_FRANCAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Lecture', title: 'La nouvelle et le conte fantastique', duration: '8 h', status: 'terminée', lessonId: '4eme-fr-01-nouvelle-fantastique', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Lecture', title: 'Le roman : lire une œuvre intégrale', duration: '12 h', status: 'terminée', lessonId: '4eme-fr-02-roman-oeuvre-integrale', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Lecture', title: 'La poésie : lire, dire et écrire un poème', duration: '10 h', status: 'terminée', lessonId: '4eme-fr-03-poesie', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Expression écrite', title: 'Informer : le fait divers, le journal et le compte rendu', duration: '6 h', status: 'terminée', lessonId: '4eme-fr-04-informer-fait-divers', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Expression écrite', title: 'Le récit enrichi : raconter, décrire, faire parler', duration: '8 h', status: 'terminée', lessonId: '4eme-fr-05-recit-enrichi', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Expression écrite', title: 'La lettre de demande et la lettre administrative', duration: '6 h', status: 'terminée', lessonId: '4eme-fr-06-lettre-administrative', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Expression écrite', title: 'Initiation à l’argumentation : du paragraphe au plan', duration: '8 h', status: 'terminée', lessonId: '4eme-fr-07-initiation-argumentation', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Étude de la langue', title: 'La phrase : types, formes, fonctions et mise en relief', duration: '6 h', status: 'terminée', lessonId: '4eme-fr-08-phrase-mise-en-relief', note: 'Rédigé' },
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
  { order: 2, part: 'Partie 1 : Physique — Introduction et mesures', title: 'P2. Grandeurs physiques et mesures', duration: '2 h', status: 'terminée', lessonId: '4eme-pc-02-grandeurs-mesures', note: 'Rédigé' },
  { order: 3, part: 'Partie 2 : Physique — Mécanique', title: 'P3. Masse, masse volumique et densité', duration: '5 h', status: 'terminée', lessonId: '4eme-pc-03-masse-volumique-densite', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Physique — Mécanique', title: 'P4. Poids, relation entre poids et masse', duration: '5 h', status: 'terminée', lessonId: '4eme-pc-04-poids-masse', note: 'Rédigé' },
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
  { order: 1, part: 'Partie 1 : Moi, ma famille et mon foyer', title: 'Personal identification : who are you ?', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-01-personal-identification', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Moi, ma famille et mon foyer', title: 'Révision des temps : présent, passé et present perfect', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-02-tenses-revision', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Moi, ma famille et mon foyer', title: 'Family and home : polite conversation', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-03-family-and-home', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : La ville et le village', title: 'City life : problems of the city', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-04-city-problems', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : La ville et le village', title: 'City life : places, services and plans', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-05-city-places-plans', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : La ville et le village', title: 'Village life : farming, fishing and the environment', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-06-village-life', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : La ville et le village', title: 'Migration and rural exodus : giving opinions', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-07-migration-exodus', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Voyager, communiquer et raconter', title: 'Travel and communications : permission and ability', duration: '9 h', status: 'terminée', lessonId: '4eme-ang-08-travel-communications', note: 'Rédigé' },
  { order: 9, part: 'Partie 3 : Voyager, communiquer et raconter', title: 'Stories of imagination : narrating the past', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-09-stories-imagination', note: 'Rédigé' },
  { order: 10, part: 'Partie 4 : Métiers et emploi', title: 'Careers and employment : jobs and job interviews', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-10-careers-employment', note: 'Rédigé' },
  { order: 11, part: 'Partie 4 : Métiers et emploi', title: 'Letters, ads and charts', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-11-letters-ads-charts', note: 'Rédigé' },
  { order: 12, part: 'Partie 5 : Patrimoine, valeurs, école et santé', title: 'Cultural heritage : beliefs, customs and ceremonies', duration: '3 h', status: 'terminée', lessonId: '4eme-ang-12-cultural-heritage', note: 'Rédigé' },
  { order: 13, part: 'Partie 5 : Patrimoine, valeurs, école et santé', title: 'Moral values and heroes of history', duration: '6 h', status: 'terminée', lessonId: '4eme-ang-13-moral-values-heroes', note: 'Rédigé' },
  { order: 14, part: 'Partie 5 : Patrimoine, valeurs, école et santé', title: 'Education : traditional and modern', duration: '9 h', status: 'terminée', lessonId: '4eme-ang-14-education-traditional-modern', note: 'Rédigé' },
  { order: 15, part: 'Partie 5 : Patrimoine, valeurs, école et santé', title: 'Health : malaria, AIDS, tuberculosis', duration: '9 h', status: 'terminée', lessonId: '4eme-ang-15-health-diseases', note: 'Rédigé' }
];

export const LESSONS_4EME_SVT_PLAN = [
  { order: 1, part: 'Partie 1 : Thème I — Environnement', title: 'Les ressources naturelles et leur gestion durable', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-01-ressources-naturelles', note: 'Rédigé' },
  { order: 2, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'Digestion et absorption intestinale chez l’espèce humaine', duration: '10 h', status: 'terminée', lessonId: '4eme-svt-02-digestion-absorption', note: 'Rédigé' },
  { order: 3, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'Le sang : composition et maladies', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-03-sang-composition-maladies', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'La circulation et le rôle du sang', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-04-circulation-sang', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'La pression artérielle et les maladies cardiovasculaires', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-05-pression-arterielle', note: 'Rédigé' },
  { order: 6, part: 'Partie 3 : Thème III — Reproduction chez l’espèce humaine', title: 'La puberté et le rôle des organes génitaux', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-06-puberte-organes-genitaux', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : Thème III — Reproduction chez l’espèce humaine', title: 'De la fécondation à l’accouchement', duration: '6 h', status: 'terminée', lessonId: '4eme-svt-07-fecondation-accouchement', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Thème III — Reproduction chez l’espèce humaine', title: 'Comment éviter une grossesse ?', duration: '2 h', status: 'terminée', lessonId: '4eme-svt-08-contraception', note: 'Rédigé' },
  { order: 9, part: 'Partie 4 : Thème IV — Génétique', title: 'La transmission des caractères héréditaires', duration: '6 h', status: 'terminée', lessonId: '4eme-svt-09-transmission-caracteres', note: 'Rédigé' },
  { order: 10, part: 'Partie 5 : Thème V — Les agressions contre l’Homme', title: 'La contamination par les microorganismes', duration: '6 h', status: 'terminée', lessonId: '4eme-svt-10-contamination-microorganismes', note: 'Rédigé' },
  { order: 11, part: 'Partie 6 : Thème VI — Volcanisme et roches magmatiques', title: 'Le volcanisme', duration: '10 h', status: 'terminée', lessonId: '4eme-svt-11-volcanisme', note: 'Rédigé' },
  { order: 12, part: 'Partie 6 : Thème VI — Volcanisme et roches magmatiques', title: 'La formation des roches magmatiques', duration: '4 h', status: 'terminée', lessonId: '4eme-svt-12-roches-magmatiques', note: 'Rédigé' },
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
  { order: 20, part: 'Partie 5 : L’Europe du XVIIe au XIXe siècle', title: 'Le mouvement des idées au XVIIIe siècle', duration: '2 h', status: 'terminée', lessonId: '4eme-hist-20-lumieres-xviiie', note: 'Rédigé' },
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
  { order: 7, part: 'Partie 2 : L’Afrique', title: 'La coopération internationale et l’aide au développement', duration: '3 h', status: 'terminée', lessonId: '4eme-geo-07-afrique-cooperation', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : L’Europe', title: 'Étude de situation : localisation et carte', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-08-europe-localisation', note: 'Rédigé' },
  { order: 9, part: 'Partie 3 : L’Europe', title: 'Le relief et le climat', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-09-europe-relief-climat', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : L’Europe', title: 'La population', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-10-europe-population', note: 'Rédigé' },
  { order: 11, part: 'Partie 3 : L’Europe', title: 'Les problèmes d’intégration', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-11-europe-integration', note: 'Rédigé' },
  { order: 12, part: 'Partie 4 : L’Amérique', title: 'Étude de situation : localisation et carte', duration: '1 h', status: 'terminée', lessonId: '4eme-geo-12-amerique-localisation', note: 'Rédigé' },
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
  { order: 1, part: 'Partie 1 : Activités numériques', title: 'Racine carrée', duration: '12 h', status: 'terminée', lessonId: '3eme-maths-01-racine-carree', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Activités numériques', title: 'Applications affines et applications affines par intervalles', duration: '10 h', status: 'terminée', lessonId: '3eme-maths-02-applications-affines', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Activités numériques', title: 'Équations et inéquations à une inconnue', duration: '10 h', status: 'terminée', lessonId: '3eme-maths-03-equations-inequations', note: 'Rédigé' },
  { order: 4, part: 'Partie 1 : Activités numériques', title: 'Équations et système d’équations à deux inconnues', duration: '8 h', status: 'terminée', lessonId: '3eme-maths-04-systemes-equations', note: 'Rédigé' },
  { order: 5, part: 'Partie 1 : Activités numériques', title: 'Inéquations et système d’inéquations à deux inconnues', duration: '4 h', status: 'terminée', lessonId: '3eme-maths-05-systemes-inequations', note: 'Rédigé' },
  { order: 6, part: 'Partie 1 : Activités numériques', title: 'Statistiques', duration: '8 h', status: 'terminée', lessonId: '3eme-maths-06-statistiques', note: 'Rédigé' },
  { order: 7, part: 'Partie 2 : Activités géométriques', title: 'Théorème de Thalès', duration: '9 h', status: 'terminée', lessonId: '3eme-maths-07-thales', note: 'Rédigé' },
  { order: 8, part: 'Partie 2 : Activités géométriques', title: 'Relations trigonométriques dans un triangle rectangle', duration: '7 h', status: 'terminée', lessonId: '3eme-maths-08-trigonometrie', note: 'Rédigé' },
  { order: 9, part: 'Partie 2 : Activités géométriques', title: 'Angle inscrit', duration: '6 h', status: 'terminée', lessonId: '3eme-maths-09-angle-inscrit', note: 'Rédigé' },
  { order: 10, part: 'Partie 2 : Activités géométriques', title: 'Vecteurs', duration: '8 h', status: 'terminée', lessonId: '3eme-maths-10-vecteurs', note: 'Rédigé' },
  { order: 11, part: 'Partie 2 : Activités géométriques', title: 'Transformations du plan', duration: '8 h', status: 'terminée', lessonId: '3eme-maths-11-transformations', note: 'Rédigé' },
  { order: 12, part: 'Partie 2 : Activités géométriques', title: 'Repérage dans le plan', duration: '12 h', status: 'terminée', lessonId: '3eme-maths-12-reperage', note: 'Rédigé' },
  { order: 13, part: 'Partie 2 : Activités géométriques', title: 'Géométrie dans l’espace', duration: '12 h', status: 'terminée', lessonId: '3eme-maths-13-geometrie-espace', note: 'Rédigé' }
];

export const LESSONS_3EME_FRANCAIS_PLAN = [
  { order: 1, part: 'Partie 1 : Étude de la langue', title: 'La phrase simple, la phrase complexe et la subordination', duration: '8 h', status: 'terminée', lessonId: '3eme-fr-01-phrase-subordination', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Étude de la langue', title: 'Le verbe : modes, temps et voix', duration: '6 h', status: 'terminée', lessonId: '3eme-fr-02-verbe-modes-voix', note: 'Rédigé' },
  { order: 3, part: 'Partie 1 : Étude de la langue', title: 'Les accords et l’orthographe', duration: '6 h', status: 'terminée', lessonId: '3eme-fr-03-accords-orthographe', note: 'Rédigé' },
  { order: 4, part: 'Partie 1 : Étude de la langue', title: 'Le lexique', duration: '6 h', status: 'terminée', lessonId: '3eme-fr-04-lexique', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Lecture', title: 'Lire une œuvre intégrale', duration: '12 h', status: 'terminée', lessonId: '3eme-fr-05-oeuvre-integrale', note: 'Rédigé' },
  { order: 6, part: 'Partie 3 : Expression écrite', title: 'Résumer et discuter un texte argumentatif', duration: '8 h', status: 'terminée', lessonId: '3eme-fr-06-resumer-discuter', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : Expression écrite', title: 'La dissertation', duration: '10 h', status: 'terminée', lessonId: '3eme-fr-07-dissertation', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Expression écrite', title: 'Le commentaire composé', duration: '10 h', status: 'terminée', lessonId: '3eme-fr-08-commentaire-compose', note: 'Rédigé' }
];

export const LESSONS_3EME_PC_PLAN = [
  { order: 1, part: 'Partie 1 : Physique — Optique', title: 'P1. Lentilles minces', duration: '4 h', status: 'terminée', lessonId: '3eme-pc-01-lentilles-minces', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Physique — Optique', title: 'P2. Dispersion de la lumière blanche', duration: '2 h', status: 'terminée', lessonId: '3eme-pc-02-dispersion-lumiere', note: 'Rédigé' },
  { order: 3, part: 'Partie 2 : Physique — Mécanique', title: 'P3. Forces', duration: '3 h', status: 'terminée', lessonId: '3eme-pc-03-forces', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Physique — Mécanique', title: 'P4. Travail et puissance mécaniques', duration: '3 h', status: 'terminée', lessonId: '3eme-pc-04-travail-puissance', note: 'Rédigé' },
  { order: 5, part: 'Partie 3 : Physique — Électricité', title: 'P5. Électrisation par frottement, le courant électrique', duration: '4 h', status: 'terminée', lessonId: '3eme-pc-05-electrisation-courant', note: 'Rédigé' },
  { order: 6, part: 'Partie 3 : Physique — Électricité', title: 'P6. Résistance électrique', duration: '6 h', status: 'terminée', lessonId: '3eme-pc-06-resistance-electrique', note: 'Rédigé' },
  { order: 7, part: 'Partie 4 : Physique — Énergie', title: 'P7. Énergie et rendement', duration: '2 h', status: 'terminée', lessonId: '3eme-pc-07-energie-rendement', note: 'Rédigé' },
  { order: 8, part: 'Partie 5 : Chimie', title: 'C1. Solutions aqueuses', duration: '6 h', status: 'terminée', lessonId: '3eme-pc-08-solutions-aqueuses', note: 'Rédigé' },
  { order: 9, part: 'Partie 5 : Chimie', title: 'C2. Acides et bases', duration: '4 h', status: 'terminée', lessonId: '3eme-pc-09-acides-bases', note: 'Rédigé' },
  { order: 10, part: 'Partie 5 : Chimie', title: 'C3. Propriétés chimiques des métaux usuels (Al, Zn, Fe, Pb, Cu)', duration: '4 h', status: 'terminée', lessonId: '3eme-pc-10-metaux-usuels', note: 'Rédigé' },
  { order: 11, part: 'Partie 5 : Chimie', title: 'C4. Les hydrocarbures', duration: '4 h', status: 'terminée', lessonId: '3eme-pc-11-hydrocarbures', note: 'Rédigé' }
];

export const LESSONS_3EME_SVT_PLAN = [
  { order: 1, part: 'Partie 1 : Thème I — Fonction de relation', title: 'Le fonctionnement du système nerveux', duration: '6 h', status: 'terminée', lessonId: '3eme-svt-01-systeme-nerveux', note: 'Rédigé' },
  { order: 2, part: 'Partie 1 : Thème I — Fonction de relation', title: 'Étude de la vision', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-02-vision', note: 'Rédigé' },
  { order: 3, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'La respiration chez l’espèce humaine', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-03-respiration-humaine', note: 'Rédigé' },
  { order: 4, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'Phénomènes énergétiques accompagnant la respiration', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-04-energie-respiration', note: 'Rédigé' },
  { order: 5, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'La fermentation, un autre moyen de se procurer de l’énergie', duration: '2 h', status: 'terminée', lessonId: '3eme-svt-05-fermentation', note: 'Rédigé' },
  { order: 6, part: 'Partie 2 : Thème II — Fonctions de nutrition', title: 'Le rôle du rein dans l’excrétion urinaire et la régulation du milieu intérieur', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-06-excretion-rein', note: 'Rédigé' },
  { order: 7, part: 'Partie 3 : Thème III — Immunité et VIH/sida', title: 'L’immunité et la réponse immunitaire', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-07-reponse-immunitaire', note: 'Rédigé' },
  { order: 8, part: 'Partie 3 : Thème III — Immunité et VIH/sida', title: 'Le système immunitaire', duration: '2 h', status: 'terminée', lessonId: '3eme-svt-08-systeme-immunitaire', note: 'Rédigé' },
  { order: 9, part: 'Partie 3 : Thème III — Immunité et VIH/sida', title: 'Un autre exemple de spécificité immunologique : les groupes sanguins', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-09-groupes-sanguins', note: 'Rédigé' },
  { order: 10, part: 'Partie 3 : Thème III — Immunité et VIH/sida', title: 'Aide à l’immunité', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-10-aide-immunite', note: 'Rédigé' },
  { order: 11, part: 'Partie 3 : Thème III — Immunité et VIH/sida', title: 'Dysfonctionnement du système immunitaire : cas de l’infection au VIH/sida', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-11-vih-sida', note: 'Rédigé' },
  { order: 12, part: 'Partie 4 : Thème IV — Tectonique des plaques', title: 'La tectonique des plaques', duration: '6 h', status: 'terminée', lessonId: '3eme-svt-12-tectonique-plaques', note: 'Rédigé' },
  { order: 13, part: 'Partie 4 : Thème IV — Tectonique des plaques', title: 'La formation des roches métamorphiques', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-13-roches-metamorphiques', note: 'Rédigé' },
  { order: 14, part: 'Partie 5 : Thème V — Le cycle des roches', title: 'Le cycle des roches', duration: '2 h', status: 'terminée', lessonId: '3eme-svt-14-cycle-roches', note: 'Rédigé' },
  { order: 15, part: 'Partie 6 : Thème VI — La chronologie', title: 'La chronologie en géologie', duration: '4 h', status: 'terminée', lessonId: '3eme-svt-15-chronologie-geologie', note: 'Rédigé' }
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
