/**
 * Référentiel structurel de la plateforme Daraji.
 * Progression et matières alignées sur les pages Programmes de programme officiel du Sénégal.
 * Les contenus rédigés pour Daraji sont originaux ; les leçons non encore rédigées sont marquées « À rédiger ».
 */

export const INITIAL_CLASSES = [
  {
    id: '6eme',
    name: '6ème',
    cycle: 'Collège',
    badge: 'Entrée au collège',
    description: 'Consolider le calcul, la géométrie de base, la lecture, l’histoire-géographie et les sciences.',
    subjects: ['mathematiques', 'francais', 'anglais', 'histoire', 'geographie', 'svt']
  },
  {
    id: '5eme',
    name: '5ème',
    cycle: 'Collège',
    badge: 'Consolidation',
    description: 'Approfondir la grammaire, la géométrie, la rédaction et l’observation scientifique.',
    subjects: ['mathematiques', 'francais', 'anglais', 'histoire', 'geographie', 'svt']
  },
  {
    id: '4eme',
    name: '4ème',
    cycle: 'Collège',
    badge: 'Approfondissement',
    description: 'Découvrir les Sciences Physiques, le calcul littéral et l’argumentation écrite.',
    subjects: ['mathematiques', 'francais', 'anglais', 'histoire', 'geographie', 'physique-chimie', 'svt']
  },
  {
    id: '3eme',
    name: '3ème',
    cycle: 'Collège',
    badge: 'Objectif BFEM',
    description: 'Maîtriser les notions clés du cycle moyen et s’entraîner pour le BFEM.',
    subjects: ['mathematiques', 'francais', 'anglais', 'histoire', 'geographie', 'physique-chimie', 'svt']
  },
  {
    id: 'seconde',
    name: 'Seconde',
    cycle: 'Lycée',
    badge: 'Séries L, L2, S',
    description: 'Réussir la transition vers le lycée avec des parcours distincts selon les séries (L, L2, S).',
    subjects: ['mathematiques', 'francais', 'anglais', 'histoire', 'geographie', 'physique-chimie', 'svt', 'economie']
  },
  {
    id: 'premiere',
    name: 'Première',
    cycle: 'Lycée',
    badge: 'Séries L, L2, S1-S4',
    description: 'Approfondir les programmes spécifiques de chaque série et découvrir la Philosophie.',
    subjects: ['mathematiques', 'francais', 'philosophie', 'anglais', 'histoire', 'geographie', 'physique-chimie', 'svt', 'economie']
  },
  {
    id: 'terminale',
    name: 'Terminale',
    cycle: 'Lycée',
    badge: 'Objectif Bac (L, L2, S1-S4)',
    description: 'Préparer le Baccalauréat selon sa série sans mélanger les chapitres des différentes filières.',
    subjects: ['mathematiques', 'philosophie', 'francais', 'anglais', 'histoire', 'geographie', 'physique-chimie', 'svt', 'economie']
  }
];

export const INITIAL_SUBJECTS = [
  {
    id: 'mathematiques',
    name: 'Mathématiques',
    iconKey: 'math',
    color: 'violet',
    summary: 'Activités numériques, géométrie, algèbre, analyse et probabilités selon le niveau et la série.'
  },
  {
    id: 'francais',
    name: 'Français',
    iconKey: 'french',
    color: 'coral',
    summary: 'Grammaire, compréhension, expression écrite, dissertation et étude d’œuvres.'
  },
  {
    id: 'histoire',
    name: 'Histoire',
    iconKey: 'history',
    color: 'indigo',
    summary: 'Histoire du Sénégal, de l’Afrique et du monde contemporain.'
  },
  {
    id: 'geographie',
    name: 'Géographie',
    iconKey: 'geography',
    color: 'violet',
    summary: 'Territoires du Sénégal, démographie, développement et espaces mondiaux.'
  },
  {
    id: 'anglais',
    name: 'Anglais',
    iconKey: 'english',
    color: 'indigo',
    summary: 'Compréhension, grammaire pratique, vocabulaire et expression.'
  },
  {
    id: 'physique-chimie',
    name: 'Physique-Chimie',
    iconKey: 'physics',
    color: 'coral',
    summary: 'Sciences physiques : mécanique, électricité, optique, chimie des solutions et réactions.'
  },
  {
    id: 'svt',
    name: 'SVT',
    iconKey: 'svt',
    color: 'violet',
    summary: 'Sciences de la Vie et de la Terre : biologie, géologie, génétique et environnement.'
  },
  {
    id: 'economie',
    name: 'Économie',
    iconKey: 'economy',
    color: 'coral',
    summary: 'Économie générale (L2) et sciences économiques et sociales (STEG).'
  },
  {
    id: 'philosophie',
    name: 'Philosophie',
    iconKey: 'philosophy',
    color: 'indigo',
    summary: 'Réflexion philosophique, étude de notions et méthodologie de la dissertation (Première & Terminale).'
  }
];

/**
 * Séries par (classe, matière) au lycée d'après les référentiels consultés dans la progression officielle.
 * Permet de ne jamais mélanger les chapitres de séries différentes.
 */
export const SERIES_BY_CLASS_SUBJECT = {
  'seconde:mathematiques': ['L', 'S'],
  'seconde:physique-chimie': ['L2', 'S'],
  'seconde:svt': ['L', 'S'],
  'seconde:economie': ['L2'],
  'seconde:francais': ['L, S'],
  'premiere:mathematiques': ['L', 'S1-S3', 'S2-S4'],
  'premiere:physique-chimie': ['L2', 'S'],
  'premiere:svt': ['L2', 'S1', 'S2'],
  'premiere:economie': ['L2'],
  'terminale:economie': ['STEG'],
  'terminale:mathematiques': ['L', 'S1-S3', 'S2-S4'],
  'terminale:philosophie': ['L', 'S'],
  'terminale:physique-chimie': ['L2', 'S1-S2'],
  'terminale:svt': ['S2', 'S1', 'L2']
};

export const RESOURCE_CATEGORIES = [
  {
    id: 'cours',
    name: 'Cours',
    iconKey: 'book',
    description: 'Leçons structurées avec définitions, propriétés et exemples entièrement résolus.'
  },
  {
    id: 'exercices',
    name: 'Exercices corrigés',
    iconKey: 'exercises',
    description: 'Séries progressives avec corrections détaillées étape par étape.'
  },
  {
    id: 'td',
    name: 'Travaux dirigés',
    iconKey: 'td',
    description: 'Fiches d’application guidées pour travailler seul ou en groupe.'
  },
  {
    id: 'fiches',
    name: 'Fiches de révision',
    iconKey: 'fiches',
    description: 'Synthèses visuelles et formules essentielles à relire avant un devoir.'
  },
  {
    id: 'annales',
    name: 'Annales et sujets d’examen',
    iconKey: 'graduation',
    description: 'Sujets types BFEM, Baccalauréat et concours avec barèmes indicatifs.'
  },
  {
    id: 'quiz',
    name: 'Quiz',
    iconKey: 'quiz',
    description: 'Questions interactives avec correction immédiate pour tester tes acquis.'
  },
  {
    id: 'programme',
    name: 'Référentiel ou programme scolaire',
    iconKey: 'compass',
    description: 'Repères de parties, leçons, durées et sources vérifiées.'
  },
  {
    id: 'videos',
    name: 'Vidéos',
    iconKey: 'video',
    description: 'Capsules explicatives pas à pas lorsqu’elles sont disponibles.'
  }
];

export const HOME_RESOURCE_HUBS = [
  {
    id: 'examens',
    title: 'Annales BFEM & Bac',
    description: 'Sujets complets datés, barèmes sur 20, chronomètre et corrigés détaillés.',
    filterType: 'route:annales',
    iconKey: 'graduation'
  },
  {
    id: 'programmes',
    title: 'Suivi des programmes',
    description: 'Tableau complet 6ème → Terminale, progression officielle et suivi des examens blancs.',
    filterType: 'route:suivi',
    iconKey: 'compass'
  },
  {
    id: 'quiz',
    title: 'Quiz interactifs',
    description: 'Séries rapides avec explication immédiate intégrées aux leçons.',
    filterType: 'category:quiz',
    iconKey: 'quiz'
  },
  {
    id: 'exercices',
    title: 'Exercices corrigés',
    description: 'Entraînements progressifs avec corrigés rédigés pas à pas.',
    filterType: 'category:exercices',
    iconKey: 'exercises'
  },
  {
    id: 'dissertations',
    title: 'Dissertations & Rédaction',
    description: 'Plans détaillés, introductions modèles et fiches de Français et Philosophie.',
    filterType: 'tag:dissertation',
    iconKey: 'french'
  },
  {
    id: 'actualites',
    title: 'Actualités expliquées',
    description: 'Dossiers pédagogiques courts pour comprendre le Sénégal et le monde.',
    filterType: 'tag:actualite',
    iconKey: 'news'
  },
  {
    id: 'orientation',
    title: 'Ressources d’orientation',
    description: 'Choisir sa série (L, S, G), préparer les concours et découvrir les filières.',
    filterType: 'tag:orientation',
    iconKey: 'layers'
  }
];

export const INITIAL_FEATURED = [
  {
    id: 'feat-6e-decimaux',
    tag: 'Lot 1 · 6ème Mathématiques',
    title: 'Nombres décimaux arithmétiques (Leçon 1)',
    description: 'Cours complet original : écriture décimale, rangs, exemples sénégalais, 3 exercices corrigés et quiz.',
    image: './assets/images/offline-study.jpg',
    imageAlt: 'Élève sénégalais lisant un manuel numérique et prenant des notes',
    lessonId: '6eme-maths-01-nombres-decimaux'
  },
  {
    id: 'feat-6e-addition',
    tag: 'Lot 1 · 6ème Mathématiques',
    title: 'Addition de deux nombres décimaux (Leçon 2)',
    description: 'Aligner les virgules, calcul mental, propriétés et problèmes de la vie courante.',
    image: './assets/images/hero-students.jpg',
    imageAlt: 'Deux élèves sénégalais révisant ensemble à un bureau',
    lessonId: '6eme-maths-02-addition-decimaux'
  },
  {
    id: 'feat-6e-soustraction',
    tag: 'Lot 1 · 6ème Mathématiques',
    title: 'Soustraction de deux nombres décimaux (Leçon 3)',
    description: 'Technique posée avec retenues, vérification par l’addition et exercices progressifs.',
    image: './assets/images/exam-prep.jpg',
    imageAlt: 'Élève sénégalaise organisant ses fiches de révision',
    lessonId: '6eme-maths-03-soustraction-decimaux'
  }
];
