function buildM3Lesson({
  id,
  part,
  chapter,
  title,
  description,
  duration,
  tags,
  objectives,
  prerequisites,
  diagnosticQuiz,
  diagram,
  sections,
  quiz,
  exercises,
  memo,
  lexicon,
  flashcards
}) {
  return {
    id,
    isDemo: false,
    status: 'terminée',
    classId: '3eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun (BFEM)',
    categoryId: 'cours',
    part,
    chapter,
    title,
    description,
    duration,
    offlineReady: true,
    hasVideo: false,
    tags,
    objectives,
    prerequisites,
    ...(diagnosticQuiz ? { diagnosticQuiz } : {}),
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)),
    quiz,
    exercises,
    memo,
    lexicon,
    ...(flashcards ? { flashcards } : {})
  };
}

export const LESSONS_3EME_MATHS_PART2 = [
  buildM3Lesson({
    id: '3eme-maths-07-thales',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 7 : Théorème de Thalès',
    title: 'Théorème de Thalès',
    description:
      'Configurations de Thalès (triangle emboîté et papillon), théorème direct pour calculer des longueurs, réciproque et contraposée pour le parallélisme, cas du trapèze et partage d’un segment.',
    duration: '9 h',
    tags: ['Thalès', 'Parallélisme', 'Papillon', 'Trapèze', 'BFEM'],
    objectives: [
      'Reconnaître une configuration de Thalès (emboîtée ou papillon) et écrire les trois rapports égaux.',
      'Calculer une longueur inconnue à l’aide du théorème direct de Thalès et du produit en croix.',
      'Démontrer que deux droites sont parallèles (réciproque) ou sécantes (contraposée) sans utiliser d’arrondis.',
      'Appliquer Thalès dans un trapèze et pour partager un segment en $n$ parts égales.'
    ],
    prerequisites: [
      'Théorème de la droite des milieux dans un triangle (4ème).',
      'Proportionnalité, fractions égales et produit en croix.'
    ],
    diagnosticQuiz: [
      { id: 'dq1', question: 'Si $\\frac{3}{9} = \\frac{x}{12}$, combien vaut $x$ ?', options: ['$3$', '$4$', '$6$', '$36$'], correctIndex: 1, explanation: '$x = \\frac{3 \\times 12}{9} = \\frac{36}{9} = 4$.' },
      { id: 'dq2', question: 'Les fractions $\\frac{6}{9}$ et $\\frac{8}{12}$ sont-elles égales ?', options: ['Oui, toutes deux valent $\\frac{2}{3}$', 'Non', 'Seulement en arrondissant', 'Impossible'], correctIndex: 0, explanation: '$6 \\times 12 = 72$ et $9 \\times 8 = 72$ : produits en croix égaux.' },
      { id: 'dq3', question: 'Dans un triangle $ABC$, la droite joignant les milieux de $[AB]$ et $[AC]$ est :', options: ['Perpendiculaire à $(BC)$', 'Parallèle à $(BC)$', 'Égale à $BC$', 'Médiane'], correctIndex: 1, explanation: 'Théorème des milieux (4ème) : elle est parallèle à $(BC)$ et mesure $\\frac{BC}{2}$.' }
    ],
    diagram: 'thalesTriangle',
    sections: [
      {
        id: 'sec-1',
        title: '1. Le théorème direct de Thalès',
        paragraphs: [
          'Le théorème de Thalès relie parallélisme et proportionnalité des longueurs. C’est l’un des deux grands théorèmes de géométrie du BFEM avec Pythagore.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Énoncé du théorème (configuration emboîtée et configuration « papillon »)',
            contenu: [
              'Soient deux droites $(BM)$ et $(CN)$ sécantes en un point $A$. Si les droites $(MN)$ et $(BC)$ sont parallèles, alors les triangles $AMN$ et $ABC$ ont leurs côtés proportionnels.',
              'Le théorème s’applique dans les deux configurations : lorsque $M \\in [AB]$ et $N \\in [AC]$ (triangle emboîté) ET lorsque $A$ est situé entre $M$ et $B$ ainsi qu’entre $N$ et $C$ (configuration papillon).'
            ],
            formules: ['(MN) \\parallel (BC) \\implies \\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}'],
            methode: [
              'Citer les deux droites sécantes en $A$ et préciser que $(MN) \\parallel (BC)$.',
              'Écrire les trois rapports en partant toujours du sommet commun $A$ (petit triangle en haut, grand triangle en bas).',
              'Remplacer par les valeurs connues et calculer la longueur manquante par produit en croix.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : mesurer la hauteur d’un baobab à Thiès',
              enonce: 'Un bâton vertical $[MN]$ de $1,5\\text{ m}$ projette une ombre $AM = 2\\text{ m}$. Au même instant, un baobab vertical $[BC]$ projette une ombre $AB = 16\\text{ m}$ (avec $A, M, B$ alignés et $(MN) \\parallel (BC)$). Calculer la hauteur $BC$ du baobab.',
              etapes: [
                'Les droites $(BM)$ et $(CN)$ sont sécantes en $A$ et $(MN) \\parallel (BC)$.',
                'D’après le théorème de Thalès : $\\frac{AM}{AB} = \\frac{MN}{BC}$, soit $\\frac{2}{16} = \\frac{1,5}{BC}$.',
                'Produit en croix : $BC = \\frac{16 \\times 1,5}{2} = 12\\text{ m}$.'
              ],
              conclusion: 'Le baobab mesure exactement $12\\text{ m}$ de haut.'
            }
          },
          {
            numero: '1.2',
            titre: 'La configuration « papillon »',
            contenu: [
              'Dans la configuration papillon, les deux triangles sont opposés par le sommet $A$. La formule reste strictement identique : on part toujours du sommet commun $A$ pour les deux premiers rapports, puis les côtés parallèles pour le troisième.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : papillon',
              enonce: '$(BC) \\parallel (DE)$, les droites $(BD)$ et $(CE)$ se coupent en $A$ avec $AB = 3\\text{ cm}$, $AD = 6\\text{ cm}$ et $BC = 4\\text{ cm}$. Calculer $DE$.',
              etapes: [
                'Par le théorème de Thalès : $\\frac{AB}{AD} = \\frac{AC}{AE} = \\frac{BC}{DE}$.',
                '$\\frac{3}{6} = \\frac{4}{DE} \\implies DE = \\frac{6 \\times 4}{3} = 8\\text{ cm}$.'
              ],
              conclusion: '$DE = 8\\text{ cm}$.'
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Réciproque et contraposée du théorème de Thalès',
        paragraphs: [
          'La réciproque sert à DÉMONTRER que deux droites sont parallèles ; la contraposée sert à démontrer qu’elles ne le sont pas.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Réciproque (prouver le parallélisme) et contraposée (prouver le non-parallélisme)',
            contenu: [
              'Réciproque : si les points $A, M, B$ d’une part et $A, N, C$ d’autre part sont alignés DANS LE MÊME ORDRE, et si $\\frac{AM}{AB} = \\frac{AN}{AC}$ (en valeurs exactes !), alors $(MN) \\parallel (BC)$.',
              'Contraposée : si $\\frac{AM}{AB} \\neq \\frac{AN}{AC}$, alors les droites $(MN)$ et $(BC)$ ne sont pas parallèles.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : rédaction modèle de la réciproque au BFEM',
              enonce: '$A, M, B$ et $A, N, C$ sont alignés dans le même ordre avec $AM = 6$, $AB = 9$, $AN = 8$ et $AC = 12$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?',
              etapes: [
                'On calcule SÉPARÉMENT les deux rapports en valeurs exactes : $\\frac{AM}{AB} = \\frac{6}{9} = \\frac{2}{3}$ et $\\frac{AN}{AC} = \\frac{8}{12} = \\frac{2}{3}$.',
                'On constate l’égalité : $\\frac{AM}{AB} = \\frac{AN}{AC}$.',
                'De plus, les points $A, M, B$ et $A, N, C$ sont alignés dans le même ordre.'
              ],
              conclusion: 'D’après la réciproque du théorème de Thalès, $(MN) \\parallel (BC)$.'
            },
            erreursFrequentes: [
              '1) Comparer des valeurs décimales arrondies (ex. $0,67 = 0,67$) : toujours simplifier les fractions ou comparer les produits en croix exacts !',
              '2) Oublier de mentionner que les points sont alignés « dans le même ordre ».'
            ]
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Cas du trapèze et partage d’un segment',
        paragraphs: [
          'Le théorème de Thalès s’applique directement dans un trapèze et permet une construction géométrique exacte sans règle graduée.'
        ],
        subsections: [
          {
            numero: '3.1',
            titre: 'Thalès dans un trapèze et partage d’un segment en $n$ parts égales',
            contenu: [
              'Dans un trapèze $ABCD$ de bases parallèles $(AB)$ et $(CD)$, toute droite parallèle aux bases coupant $[AD]$ en $M$ et $[BC]$ en $N$ vérifie $\\frac{AM}{AD} = \\frac{BN}{BC}$ (en prolongeant les côtés non parallèles jusqu’à leur sommet commun).',
              'Pour partager un segment $[AB]$ en $n$ segments égaux au compas : on trace une demi-droite $[Ax)$, on y reporte $n$ arcs identiques jusqu’à $C_n$, on trace $(C_n B)$ puis ses parallèles passant par chaque graduation.'
            ],
            formules: ['\\text{Trapèze } (AB) \\parallel (CD) \\parallel (MN) \\implies \\frac{AM}{AD} = \\frac{BN}{BC}']
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Dans $ABC$, $M \\in [AB]$, $N \\in [AC]$, $(MN) \\parallel (BC)$. $AM = 3, AB = 9, BC = 12$. Que vaut $MN$ ?', options: ['$4$', '$36$', '$6$', '$3$'], correctIndex: 0, explanation: '$\\frac{MN}{12} = \\frac{3}{9} = \\frac{1}{3} \\implies MN = 4$.' },
      { id: 'q2', question: 'Pour appliquer la réciproque de Thalès, il faut l’égalité de deux rapports ET :', options: ['L’alignement des points dans le même ordre', 'Un angle droit', 'Un cercle', 'Des longueurs entières'], correctIndex: 0, explanation: 'L’ordre d’alignement est indispensable.' },
      { id: 'q3', question: 'Si $\\frac{AM}{AB} = \\frac{2}{5}$ et $\\frac{AN}{AC} = \\frac{3}{7}$, alors $(MN)$ et $(BC)$ sont :', options: ['Parallèles', 'Non parallèles (sécantes)', 'Confondues', 'Perpendiculaires'], correctIndex: 1, explanation: '$\\frac{2}{5} = \\frac{14}{35} \\neq \\frac{15}{35} = \\frac{3}{7} \\implies$ sécantes.' },
      { id: 'q4', question: 'Le théorème de Thalès s’applique-t-il en configuration papillon ?', options: ['Oui', 'Non', 'Seulement si $AM = AB$', 'Seulement dans un carré'], correctIndex: 0, explanation: 'Les deux configurations (emboîtée et papillon) obéissent au même théorème.' },
      { id: 'q5', question: 'Dans la réciproque, peut-on prouver $\\frac{AM}{AB} = \\frac{AN}{AC}$ avec des valeurs arrondies au centième ?', options: ['Oui', 'Non, il faut des valeurs exactes (fractions ou produits en croix)', 'Seulement si $AM > 5$', 'Oui au BFEM'], correctIndex: 1, explanation: 'Deux fractions différentes peuvent avoir le même arrondi !' },
      { id: 'q6', question: 'Si $(BC) \\parallel (DE)$ (papillon de sommet $A$) avec $AB = 3, AD = 6, BC = 4$, que vaut $DE$ ?', options: ['$2$', '$8$', '$12$', '$7$'], correctIndex: 1, explanation: '$\\frac{3}{6} = \\frac{4}{DE} \\implies DE = 8$.' },
      { id: 'q7', question: 'Si $M$ est le milieu de $[AB]$ et $(MN) \\parallel (BC)$ ($N \\in [AC]$), que vaut le rapport $\\frac{MN}{BC}$ ?', options: ['$2$', '$\\frac{1}{2}$', '$\\frac{1}{3}$', '$1$'], correctIndex: 1, explanation: '$\\frac{AM}{AB} = \\frac{1}{2}$, donc $MN = \\frac{1}{2} BC$.' },
      { id: 'q8', question: 'Quel outil utilise-t-on pour partager un segment en $5$ parts égales sans règle graduée ?', options: ['Le théorème de Thalès et le compas', 'Le rapporteur', 'La calculatrice', 'Pythagore'], correctIndex: 0, explanation: 'On reporte $5$ arcs égaux sur une demi-droite auxiliaire puis on trace des parallèles.' },
      { id: 'q9', question: 'Si $\\frac{AM}{AB} = \\frac{4}{10}$ et $AC = 15$ avec $(MN) \\parallel (BC)$, que vaut $AN$ ?', options: ['$6$', '$4$', '$10$', '$9$'], correctIndex: 0, explanation: '$AN = \\frac{4 \\times 15}{10} = 6$.' },
      { id: 'q10', question: 'Dans un trapèze $ABCD$ de bases $(AB) \\parallel (CD)$, si $(MN) \\parallel (AB)$ avec $M \\in [AD], N \\in [BC]$ et $\\frac{AM}{AD} = \\frac{1}{3}$, alors $\\frac{BN}{BC}$ vaut :', options: ['$\\frac{2}{3}$', '$\\frac{1}{3}$', '$3$', '$\\frac{1}{2}$'], correctIndex: 1, explanation: 'Par Thalès dans le trapèze : $\\frac{BN}{BC} = \\frac{AM}{AD} = \\frac{1}{3}$.' },
      { id: 'q11', question: 'À quoi sert la contraposée du théorème de Thalès ?', options: ['Calculer une longueur', 'Prouver que deux droites ne sont PAS parallèles', 'Prouver un angle droit', 'Tracer un cercle'], correctIndex: 1, explanation: 'Si les rapports sont inégaux, les droites ne sont pas parallèles.' },
      { id: 'q12', question: 'Si $AM = 5$ et $MB = 10$ avec $M \\in [AB]$, que vaut le rapport $\\frac{AM}{AB}$ ?', options: ['$\\frac{5}{10} = \\frac{1}{2}$', '$\\frac{5}{15} = \\frac{1}{3}$', '$\\frac{10}{15} = \\frac{2}{3}$', '$2$'], correctIndex: 1, explanation: 'Attention : $AB = AM + MB = 5 + 10 = 15$, donc $\\frac{AM}{AB} = \\frac{5}{15} = \\frac{1}{3}$ !' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer deux longueurs (emboîté)', statement: 'Dans $ABC$, $M \\in [AB]$, $N \\in [AC]$, $(MN) \\parallel (BC)$. $AM = 4$, $AB = 10$, $AC = 15$, $MN = 6$. Calculer $AN$ et $BC$.', solution: 'Par Thalès : $\\frac{4}{10} = \\frac{AN}{15} = \\frac{6}{BC}$.\n$AN = \\frac{4 \\times 15}{10} = 6$ et $BC = \\frac{6 \\times 10}{4} = 15$.' },
      { id: 'ex2', title: 'Exercice 2 : Réciproque de Thalès', statement: '$A, M, B$ et $A, N, C$ alignés dans le même ordre avec $AM = 6$, $AB = 9$, $AN = 8$, $AC = 12$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?', solution: '$\\frac{AM}{AB} = \\frac{6}{9} = \\frac{2}{3}$ et $\\frac{AN}{AC} = \\frac{8}{12} = \\frac{2}{3}$. Égalité des rapports + alignement dans le même ordre $\\implies$ par la réciproque de Thalès, $(MN) \\parallel (BC)$.' },
      { id: 'ex3', title: 'Exercice 3 : Configuration papillon', statement: '$(BC) \\parallel (DE)$, $A$ intersection de $(BD)$ et $(CE)$, $AB = 3$, $AD = 6$, $AC = 4,5$, $BC = 4$. Calculer $AE$ et $DE$.', solution: '$\\frac{3}{6} = \\frac{4,5}{AE} = \\frac{4}{DE} \\implies AE = 9$ et $DE = 8$.' },
      { id: 'ex4', title: 'Exercice 4 : Contraposée', statement: '$M \\in [AB]$ et $N \\in [AC]$ avec $AM = 4$, $MB = 6$, $AN = 5$, $NC = 7$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?', solution: '$AB = 10$ et $AC = 12$. $\\frac{AM}{AB} = \\frac{4}{10} = \\frac{2}{5} = \\frac{24}{60}$ et $\\frac{AN}{AC} = \\frac{5}{12} = \\frac{25}{60}$. Comme $\\frac{AM}{AB} \\neq \\frac{AN}{AC}$, par contraposée de Thalès, $(MN)$ et $(BC)$ ne sont pas parallèles.' },
      { id: 'ex5', title: 'Exercice 5 : Problème BFEM — Hauteur du phare / minaret', statement: 'Pour mesurer un arbre vertical $[BC]$, Oumar plante un piquet vertical $[MN]$ de $1,8\\text{ m}$ à $12\\text{ m}$ de l’arbre. Il recule de $3\\text{ m}$ derrière le piquet (point $A$) pour aligner le sommet du piquet et celui de l’arbre. Calculer $BC$.', solution: '$AM = 3\\text{ m}$ et $AB = 3 + 12 = 15\\text{ m}$. $(MN) \\parallel (BC)$ (tous deux verticaux). Par Thalès : $\\frac{3}{15} = \\frac{1,8}{BC} \\implies BC = \\frac{15 \\times 1,8}{3} = 9\\text{ m}$.' }
    ],
    memo: [
      'Direct : $(MN) \\parallel (BC) \\implies \\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$ (emboîté et papillon).',
      'Réciproque : égalité exacte des rapports + points alignés dans le même ordre $\\implies (MN) \\parallel (BC)$.',
      'Contraposée : rapports inégaux $\\implies$ droites non parallèles.',
      'Piège classique : bien calculer $AB = AM + MB$ avant d’écrire $\\frac{AM}{AB}$.'
    ],
    lexicon: [
      { term: 'Configuration papillon', def: 'Configuration de Thalès où le sommet commun $A$ est situé entre les deux parallèles.' },
      { term: 'Réciproque de Thalès', def: 'Propriété permettant de démontrer que deux droites sont parallèles à partir de l’égalité de deux rapports.' },
      { term: 'Contraposée de Thalès', def: 'Propriété prouvant que deux droites ne sont pas parallèles lorsque les rapports sont inégaux.' }
    ],
    flashcards: [
      { tag: 'Théorème', front: 'Quels sont les 3 rapports égaux de Thalès pour $(MN) \\parallel (BC)$ (sommet $A$) ?', back: '$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$ (toujours partir du sommet commun $A$).' },
      { tag: 'Réciproque', front: 'Quelles sont les DEUX conditions obligatoires pour appliquer la réciproque de Thalès ?', back: '1) L’égalité exacte de deux rapports ($\\frac{AM}{AB} = \\frac{AN}{AC}$). 2) L’alignement des points dans le même ordre.' },
      { tag: 'Piège BFEM', front: 'Pourquoi ne jamais utiliser de valeurs arrondies pour la réciproque de Thalès ?', back: 'Parce que deux fractions différentes (ex. $\\frac{2}{3}$ et $\\frac{67}{100}$) ont le même arrondi au centième !' },
      { tag: 'Papillon', front: 'La formule de Thalès change-t-elle en configuration papillon ?', back: 'Non, on garde exactement $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$ en partant du point d’intersection $A$.' },
      { tag: 'Piège', front: 'Si $M \\in [AB]$ avec $AM = 5$ et $MB = 10$, que vaut $\\frac{AM}{AB}$ ?', back: '$\\frac{5}{5+10} = \\frac{5}{15} = \\frac{1}{3}$ (et non $\\frac{5}{10}$).' },
      { tag: 'Trapèze', front: 'Quelle égalité donne Thalès dans un trapèze $ABCD$ de bases $(AB) \\parallel (CD)$ coupé par $(MN) \\parallel (AB)$ ?', back: '$\\frac{AM}{AD} = \\frac{BN}{BC}$.' }
    ]
  }),
  buildM3Lesson({
    id: '3eme-maths-08-trigonometrie',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 8 : Trigonométrie',
    title: 'Relations trigonométriques dans un triangle rectangle',
    description:
      'Vocabulaire du triangle rectangle (hypoténuse, adjacent, opposé), définitions de $\\cos$, $\\sin$ et $\\tan$, démonstration de $\\cos^2\\alpha + \\sin^2\\alpha = 1$, angles remarquables ($30^\\circ, 45^\\circ, 60^\\circ$) et calcul de longueurs/angles.',
    duration: '7 h',
    tags: ['Trigonométrie', 'Cosinus', 'Sinus', 'Tangente', 'BFEM'],
    objectives: [
      'Identifier hypoténuse, côté adjacent et côté opposé par rapport à un angle aigu d’un triangle rectangle.',
      'Calculer une longueur ou la mesure d’un angle aigu à l’aide de $\\cos$, $\\sin$ ou $\\tan$.',
      'Démontrer et utiliser $\\cos^2\\alpha + \\sin^2\\alpha = 1$, $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ et les angles complémentaires.',
      'Connaître par cœur les valeurs exactes des angles remarquables $30^\\circ$, $45^\\circ$ et $60^\\circ$.'
    ],
    prerequisites: [
      'Théorème de Pythagore et somme des angles d’un triangle ($180^\\circ$).',
      'Racines carrées ($\\sqrt{2}$, $\\sqrt{3}$).'
    ],
    diagnosticQuiz: [
      { id: 'dq1', question: 'Dans un triangle rectangle, comment appelle-t-on le côté opposé à l’angle droit ?', options: ['Le côté adjacent', 'L’hypoténuse', 'La médiane', 'La hauteur'], correctIndex: 1, explanation: 'L’hypoténuse est toujours le côté le plus long, en face de l’angle droit.' },
      { id: 'dq2', question: 'Dans $ABC$ rectangle en $A$, si $\\widehat{B} = 35^\\circ$, combien mesure $\\widehat{C}$ ?', options: ['$35^\\circ$', '$55^\\circ$', '$90^\\circ$', '$145^\\circ$'], correctIndex: 1, explanation: 'Les deux angles aigus sont complémentaires : $90^\\circ - 35^\\circ = 55^\\circ$.' },
      { id: 'dq3', question: 'Dans $ABC$ rectangle en $A$, $AB = 6$ et $AC = 8$. Combien vaut $BC$ ?', options: ['$10$', '$14$', '$100$', '$48$'], correctIndex: 0, explanation: 'Par Pythagore : $BC = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$.' }
    ],
    diagram: 'trigTriangle',
    sections: [
      {
        id: 'sec-1',
        title: '1. Vocabulaire et définitions ($\\cos$, $\\sin$, $\\tan$)',
        paragraphs: [
          'La trigonométrie relie les longueurs des côtés et les mesures des angles aigus d’un triangle rectangle. Elle ne s’applique JAMAIS dans un triangle quelconque sans y tracer d’abord une hauteur.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Les trois rapports trigonométriques (SOH-CAH-TOA)',
            contenu: [
              'Dans un triangle rectangle, pour un angle aigu $\\alpha$ donné : l’hypoténuse est en face de l’angle droit ; le côté adjacent touche l’angle $\\alpha$ (avec l’hypoténuse) ; le côté opposé est en face de l’angle $\\alpha$.',
              'Comme l’hypoténuse est toujours strictement plus grande que les deux autres côtés, on a toujours $0 < \\cos\\alpha < 1$ et $0 < \\sin\\alpha < 1$.'
            ],
            formules: [
              '\\sin\\alpha = \\frac{\\text{Opposé}}{\\text{Hypoténuse}} \\qquad ; \\qquad \\cos\\alpha = \\frac{\\text{Adjacent}}{\\text{Hypoténuse}} \\qquad ; \\qquad \\tan\\alpha = \\frac{\\text{Opposé}}{\\text{Adjacent}}'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : calculer les trois rapports',
              enonce: 'Dans $ABC$ rectangle en $A$, on donne $AB = 6\\text{ cm}$ et $AC = 8\\text{ cm}$. Calculer $BC$, puis $\\cos\\widehat{B}$, $\\sin\\widehat{B}$ et $\\tan\\widehat{B}$.',
              etapes: [
                'Par Pythagore : $BC^2 = AB^2 + AC^2 = 36 + 64 = 100 \\implies BC = 10\\text{ cm}$.',
                'Pour l’angle $\\widehat{B}$ : adjacent $= AB = 6$, opposé $= AC = 8$, hypoténuse $= BC = 10$.',
                '$\\cos\\widehat{B} = \\frac{6}{10} = 0,6$ ; $\\sin\\widehat{B} = \\frac{8}{10} = 0,8$ ; $\\tan\\widehat{B} = \\frac{8}{6} = \\frac{4}{3}$.'
              ],
              conclusion: '$\\cos\\widehat{B} = 0,6$, $\\sin\\widehat{B} = 0,8$ et $\\tan\\widehat{B} = \\frac{4}{3}$.'
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Relations fondamentales et angles remarquables',
        paragraphs: [
          'Ces formules permettent de passer d’un rapport trigonométrique à un autre sans même connaître les dimensions du triangle.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Relations $\\cos^2\\alpha + \\sin^2\\alpha = 1$, $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ et angles complémentaires',
            contenu: [
              'Pour tout angle aigu $\\alpha$, la somme des carrés du cosinus et du sinus vaut toujours $1$. De plus, si deux angles $\\alpha$ et $\\beta$ sont complémentaires ($\\alpha + \\beta = 90^\\circ$), alors $\\sin\\alpha = \\cos\\beta$ et $\\cos\\alpha = \\sin\\beta$.'
            ],
            formules: [
              '\\cos^2\\alpha + \\sin^2\\alpha = 1 \\qquad ; \\qquad \\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} \\qquad ; \\qquad \\sin(90^\\circ - \\alpha) = \\cos\\alpha'
            ],
            demonstration: {
              titre: 'Démonstration de $\\cos^2\\alpha + \\sin^2\\alpha = 1$ par Pythagore',
              etapes: [
                'Dans $ABC$ rectangle en $A$, $\\cos^2\\widehat{B} + \\sin^2\\widehat{B} = \\left(\\frac{AB}{BC}\\right)^2 + \\left(\\frac{AC}{BC}\\right)^2 = \\frac{AB^2 + AC^2}{BC^2}$.',
                'D’après le théorème de Pythagore, $AB^2 + AC^2 = BC^2$.',
                'Donc $\\frac{BC^2}{BC^2} = 1$.'
              ],
              conclusion: 'Pour tout angle aigu $\\alpha$, $\\cos^2\\alpha + \\sin^2\\alpha = 1$.'
            }
          },
          {
            numero: '2.2',
            titre: 'Tableau des valeurs exactes ($30^\\circ$, $45^\\circ$, $60^\\circ$)',
            contenu: [
              'Ces valeurs exactes (issues du demi-carré et du demi-triangle équilatéral) doivent être connues par cœur pour le BFEM.'
            ],
            tableau: {
              headers: ['Angle $\\alpha$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$'],
              rows: [
                ['$\\sin\\alpha$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$'],
                ['$\\cos\\alpha$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{1}{2}$'],
                ['$\\tan\\alpha$', '$\\frac{\\sqrt{3}}{3}$', '$1$', '$\\sqrt{3}$']
              ]
            },
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : Phare des Mamelles (Dakar)',
              enonce: 'À une distance horizontale de $60\\sqrt{3}\\text{ m}$ du pied d’une falaise, on observe son sommet sous un angle d’élévation de $30^\\circ$. Calculer la hauteur exacte $h$ de la falaise.',
              etapes: [
                'On connaît le côté adjacent ($60\\sqrt{3}\\text{ m}$) et on cherche le côté opposé ($h$) : on choisit la tangente.',
                '$\\tan 30^\\circ = \\frac{h}{60\\sqrt{3}} \\implies h = 60\\sqrt{3} \\times \\frac{\\sqrt{3}}{3} = \\frac{60 \\times 3}{3} = 60\\text{ m}$.'
              ],
              conclusion: 'La falaise mesure exactement $60\\text{ m}$ de hauteur.'
            },
            erreursFrequentes: [
              '1) Laisser la calculatrice en mode Radians (RAD) au lieu de Degrés (DEG) le jour du BFEM.',
              '2) Trouver un sinus ou un cosinus supérieur à $1$ (impossible pour un angle aigu !).'
            ]
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Dans un triangle rectangle, que vaut $\\sin\\alpha$ ?', options: ['$\\frac{\\text{Adjacent}}{\\text{Hypoténuse}}$', '$\\frac{\\text{Opposé}}{\\text{Hypoténuse}}$', '$\\frac{\\text{Opposé}}{\\text{Adjacent}}$', '$\\frac{\\text{Hypoténuse}}{\\text{Opposé}}$'], correctIndex: 1, explanation: 'SOH : Sinus = Opposé / Hypoténuse.' },
      { id: 'q2', question: 'Quelle est la valeur exacte de $\\sin 30^\\circ$ ?', options: ['$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$1$'], correctIndex: 0, explanation: '$\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}$.' },
      { id: 'q3', question: 'Quelle est la valeur exacte de $\\tan 45^\\circ$ ?', options: ['$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$1$', '$\\sqrt{3}$'], correctIndex: 2, explanation: 'Dans un triangle rectangle isocèle, opposé = adjacent $\\implies \\tan 45^\\circ = 1$.' },
      { id: 'q4', question: 'Si $\\cos\\alpha = 0,6$, que vaut $\\sin\\alpha$ (angle aigu) ?', options: ['$0,4$', '$0,8$', '$0,64$', '$0,36$'], correctIndex: 1, explanation: '$\\sin^2\\alpha = 1 - 0,36 = 0,64 \\implies \\sin\\alpha = 0,8$.' },
      { id: 'q5', question: 'Un cosinus d’angle aigu peut-il être égal à $1,2$ ?', options: ['Oui', 'Non, il est toujours compris entre $0$ et $1$', 'Seulement si l’angle vaut $60^\\circ$', 'Oui dans un grand triangle'], correctIndex: 1, explanation: 'L’adjacent est toujours plus court que l’hypoténuse.' },
      { id: 'q6', question: 'Si $\\alpha + \\beta = 90^\\circ$, alors $\\sin\\alpha$ est égal à :', options: ['$\\sin\\beta$', '$\\cos\\beta$', '$\\tan\\beta$', '$1 - \\cos\\beta$'], correctIndex: 1, explanation: 'Angles complémentaires : $\\sin\\alpha = \\cos\\beta$.' },
      { id: 'q7', question: 'Quelle est la valeur exacte de $\\cos 30^\\circ$ ?', options: ['$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$\\sqrt{3}$'], correctIndex: 2, explanation: '$\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$.' },
      { id: 'q8', question: 'Quelle formule relie $\\tan\\alpha$, $\\sin\\alpha$ et $\\cos\\alpha$ ?', options: ['$\\tan\\alpha = \\sin\\alpha \\times \\cos\\alpha$', '$\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$', '$\\tan\\alpha = \\frac{\\cos\\alpha}{\\sin\\alpha}$', '$\\tan\\alpha = \\sin\\alpha + \\cos\\alpha$'], correctIndex: 1, explanation: '$\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$.' },
      { id: 'q9', question: 'Dans $ABC$ rectangle en $A$, $BC = 10\\text{ cm}$ et $\\widehat{C} = 30^\\circ$. Que vaut $AB$ ?', options: ['$5\\text{ cm}$', '$5\\sqrt{3}\\text{ cm}$', '$20\\text{ cm}$', '$10\\sqrt{2}\\text{ cm}$'], correctIndex: 0, explanation: '$AB = BC \\times \\sin 30^\\circ = 10 \\times 0,5 = 5\\text{ cm}$.' },
      { id: 'q10', question: 'Que vaut $\\cos^2 27^\\circ + \\sin^2 27^\\circ$ ?', options: ['$27$', '$0$', '$1$', '$2$'], correctIndex: 2, explanation: 'Pour tout angle aigu, $\\cos^2\\alpha + \\sin^2\\alpha = 1$.' },
      { id: 'q11', question: 'Quelle est la valeur exacte de $\\tan 60^\\circ$ ?', options: ['$\\frac{\\sqrt{3}}{3}$', '$1$', '$\\sqrt{3}$', '$\\frac{1}{2}$'], correctIndex: 2, explanation: '$\\tan 60^\\circ = \\frac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$.' },
      { id: 'q12', question: 'Quel rapport utiliser quand on connaît le côté opposé et le côté adjacent ?', options: ['Sinus', 'Cosinus', 'Tangente', 'Pythagore'], correctIndex: 2, explanation: 'TOA : Tangente = Opposé / Adjacent.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer $\\sin\\alpha$ et $\\tan\\alpha$ à partir de $\\cos\\alpha$', statement: 'Soit $\\alpha$ un angle aigu tel que $\\cos\\alpha = \\frac{3}{5}$. Calculer les valeurs exactes de $\\sin\\alpha$ et $\\tan\\alpha$.', solution: '$\\sin^2\\alpha = 1 - \\left(\\frac{3}{5}\\right)^2 = 1 - \\frac{9}{25} = \\frac{16}{25}$. Comme $\\sin\\alpha > 0$, $\\sin\\alpha = \\frac{4}{5}$.\\nPuis $\\tan\\alpha = \\frac{4/5}{3/5} = \\frac{4}{3}$.' },
      { id: 'ex2', title: 'Exercice 2 : Calculer des longueurs (angle $30^\\circ$)', statement: 'Soit $ABC$ rectangle en $A$ tel que $BC = 12\\text{ cm}$ et $\\widehat{C} = 30^\\circ$. Calculer les longueurs exactes $AB$ et $AC$.', solution: '$AB = BC \\times \\sin 30^\\circ = 12 \\times \\frac{1}{2} = 6\\text{ cm}$.\n$AC = BC \\times \\cos 30^\\circ = 12 \\times \\frac{\\sqrt{3}}{2} = 6\\sqrt{3}\\text{ cm}$.' },
      { id: 'ex3', title: 'Exercice 3 : Angle de $45^\\circ$', statement: 'Dans $EFG$ rectangle en $E$, $EF = 7\\text{ cm}$ et $\\widehat{F} = 45^\\circ$. Calculer $EG$ et $FG$.', solution: '$\\tan 45^\\circ = \\frac{EG}{7} = 1 \\implies EG = 7\\text{ cm}$ (triangle rectangle isocèle).\n$FG = \\frac{7}{\\cos 45^\\circ} = \\frac{7}{\\sqrt{2}/2} = 7\\sqrt{2}\\text{ cm}$.' },
      { id: 'ex4', title: 'Exercice 4 : Simplifier avec des angles complémentaires', statement: 'Calculer sans calculatrice : $S = \\sin^2 20^\\circ + \\sin^2 70^\\circ$.', solution: 'Comme $20^\\circ + 70^\\circ = 90^\\circ$, $\\sin 70^\\circ = \\cos 20^\\circ$.\\nDonc $S = \\sin^2 20^\\circ + \\cos^2 20^\\circ = 1$.' },
      { id: 'ex5', title: 'Exercice 5 : Problème BFEM — Échelle contre un mur à Rufisque', statement: 'Une échelle de $6\\text{ m}$ est appuyée contre un mur vertical et forme un angle de $60^\\circ$ avec le sol horizontal.\n1) À quelle distance du mur se trouve le pied de l’échelle ?\n2) Quelle hauteur exacte atteint-elle sur le mur ?', solution: '1) Distance au mur (adjacent) : $d = 6 \\times \\cos 60^\\circ = 6 \\times 0,5 = 3\\text{ m}$.\n2) Hauteur sur le mur (opposé) : $h = 6 \\times \\sin 60^\\circ = 6 \\times \\frac{\\sqrt{3}}{2} = 3\\sqrt{3}\\text{ m} \\approx 5,20\\text{ m}$.' }
    ],
    memo: [
      'SOH-CAH-TOA : $\\sin = \\frac{\\text{opp}}{\\text{hyp}}$, $\\cos = \\frac{\\text{adj}}{\\text{hyp}}$, $\\tan = \\frac{\\text{opp}}{\\text{adj}}$.',
      '$\\cos^2\\alpha + \\sin^2\\alpha = 1$ et $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$.',
      'Angles complémentaires : $\\sin(90^\\circ - \\alpha) = \\cos\\alpha$.',
      'Valeurs exactes : $\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}$ ; $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$ ; $\\tan 45^\\circ = 1$.'
    ],
    lexicon: [
      { term: 'Hypoténuse', def: 'Côté opposé à l’angle droit dans un triangle rectangle (toujours le plus long).' },
      { term: 'Cosinus', def: 'Rapport de la longueur du côté adjacent sur celle de l’hypoténuse.' },
      { term: 'Sinus', def: 'Rapport de la longueur du côté opposé sur celle de l’hypoténuse.' },
      { term: 'Tangente', def: 'Rapport de la longueur du côté opposé sur celle du côté adjacent.' }
    ],
    flashcards: [
      { tag: 'Moyen mémo', front: 'Que signifie SOH-CAH-TOA ?', back: 'Sinus = Opposé/Hypoténuse ; Cosinus = Adjacent/Hypoténuse ; Tangente = Opposé/Adjacent.' },
      { tag: 'Identité', front: 'Que vaut $\\cos^2\\alpha + \\sin^2\\alpha$ pour tout angle aigu $\\alpha$ ?', back: 'Toujours exactement $1$ (démontré par le théorème de Pythagore).' },
      { tag: 'Valeurs exactes', front: 'Quelles sont les valeurs de $\\sin 30^\\circ$, $\\cos 30^\\circ$ et $\\tan 30^\\circ$ ?', back: '$\\sin 30^\\circ = \\frac{1}{2}$, $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$ et $\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$.' },
      { tag: 'Valeurs exactes', front: 'Quelles sont les valeurs de $\\sin 45^\\circ$, $\\cos 45^\\circ$ et $\\tan 45^\\circ$ ?', back: '$\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$ et $\\tan 45^\\circ = 1$.' },
      { tag: 'Complémentaires', front: 'Si $\\alpha + \\beta = 90^\\circ$, comment relier $\\sin\\alpha$ et $\\cos\\beta$ ?', back: '$\\sin\\alpha = \\cos\\beta$ et $\\cos\\alpha = \\sin\\beta$.' },
      { tag: 'Piège BFEM', front: 'Dans quel mode doit toujours être réglée la calculatrice au BFEM ?', back: 'En mode DEGRÉS (DEG) — jamais en Radians (RAD).' }
    ]
  }),
  buildM3Lesson({
    id: '3eme-maths-09-angle-inscrit',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 9 : Angle inscrit',
    title: 'Angle inscrit',
    description:
      'Angle inscrit et angle au centre interceptant le même arc, théorème de l’angle au centre ($\\widehat{AOB} = 2\\widehat{AMB}$), égalité de deux angles inscrits, triangle inscrit dans un demi-cercle et quadrilatère inscriptible.',
    duration: '6 h',
    tags: ['Angle inscrit', 'Angle au centre', 'Cercle', 'BFEM'],
    objectives: [
      'Reconnaître un angle inscrit et l’angle au centre associé interceptant le même arc.',
      'Appliquer le théorème $\\widehat{AOB} = 2\\widehat{AMB}$ pour calculer des mesures d’angles.',
      'Utiliser l’égalité de deux angles inscrits interceptant le même arc et le cas particulier du diamètre ($90^\\circ$).',
      'Exploiter la propriété des angles opposés supplémentaires d’un quadrilatère inscrit dans un cercle.'
    ],
    prerequisites: [
      'Triangle isocèle, somme des angles d’un triangle ($180^\\circ$) et cercle circonscrit (4ème).'
    ],
    diagnosticQuiz: [
      { id: 'dq1', question: 'Dans un triangle $OAB$ isocèle en $O$, si $\\widehat{OAB} = 50^\\circ$, combien mesure $\\widehat{AOB}$ ?', options: ['$50^\\circ$', '$80^\\circ$', '$100^\\circ$', '$130^\\circ$'], correctIndex: 1, explanation: '$\\widehat{OBA} = 50^\\circ$, donc $\\widehat{AOB} = 180^\\circ - 100^\\circ = 80^\\circ$.' },
      { id: 'dq2', question: 'Quelle est la mesure d’un angle plat ?', options: ['$90^\\circ$', '$180^\\circ$', '$360^\\circ$', '$45^\\circ$'], correctIndex: 1, explanation: 'Un angle plat mesure $180^\\circ$.' },
      { id: 'dq3', question: 'Deux angles sont supplémentaires lorsque leur somme vaut :', options: ['$90^\\circ$', '$180^\\circ$', '$360^\\circ$', '$60^\\circ$'], correctIndex: 1, explanation: 'Supplémentaires = somme $180^\\circ$ (complémentaires = $90^\\circ$).' }
    ],
    diagram: 'inscribedAngle',
    sections: [
      {
        id: 'sec-1',
        title: '1. Angle inscrit et angle au centre associé',
        paragraphs: [
          'Sur un cercle de centre $O$, les angles dont les sommets sont sur le cercle ou au centre obéissent à une relation de proportionnalité très simple.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Définitions : angle inscrit et angle au centre',
            contenu: [
              'Un angle inscrit $\\widehat{AMB}$ a son sommet $M$ sur le cercle et ses côtés $[MA)$ et $[MB)$ sont des cordes du cercle : il intercepte l’arc $\\wideparen{AB}$.',
              'L’angle au centre associé $\\widehat{AOB}$ a son sommet au centre $O$ du cercle et intercepte exactement le même arc $\\wideparen{AB}$.'
            ]
          },
          {
            numero: '1.2',
            titre: 'Théorème de l’angle au centre : $\\widehat{AOB} = 2\\widehat{AMB}$',
            contenu: [
              'Dans un cercle, la mesure d’un angle au centre est égale au DOUBLE de la mesure de tout angle inscrit qui intercepte le même arc (autrement dit, l’angle inscrit vaut la moitié de l’angle au centre associé).'
            ],
            formules: ['\\widehat{AOB} = 2\\,\\widehat{AMB} \\qquad \\Longleftrightarrow \\qquad \\widehat{AMB} = \\frac{1}{2}\\,\\widehat{AOB}'],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : calcul d’angles sur un cercle',
              enonce: 'Sur un cercle de centre $O$, $M$ appartient au grand arc $\\wideparen{AB}$ et $\\widehat{AMB} = 38^\\circ$. Calculer $\\widehat{AOB}$, puis les angles du triangle $OAB$.',
              etapes: [
                'L’angle inscrit $\\widehat{AMB}$ et l’angle au centre $\\widehat{AOB}$ interceptent le même petit arc $\\wideparen{AB}$.',
                'D’après le théorème de l’angle au centre : $\\widehat{AOB} = 2 \\times 38^\\circ = 76^\\circ$.',
                'Comme $OA = OB$ (rayons), $OAB$ est isocèle en $O$, donc $\\widehat{OAB} = \\widehat{OBA} = \\frac{180^\\circ - 76^\\circ}{2} = 52^\\circ$.'
              ],
              conclusion: '$\\widehat{AOB} = 76^\\circ$ et $\\widehat{OAB} = \\widehat{OBA} = 52^\\circ$.'
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Conséquences majeures : angles égaux, demi-cercle et quadrilatère inscrit',
        paragraphs: [
          'Le théorème de l’angle inscrit entraîne trois propriétés fondamentales très utilisées dans les démonstrations du BFEM.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Angles inscrits interceptant le même arc et cas du diamètre',
            contenu: [
              '1) Deux angles inscrits $\\widehat{AMB}$ et $\\widehat{ANB}$ qui interceptent le même arc $\\wideparen{AB}$ ont la même mesure : $\\widehat{AMB} = \\widehat{ANB} = \\frac{1}{2}\\widehat{AOB}$.',
              '2) Si $[AB]$ est un diamètre du cercle, l’angle au centre plat mesure $180^\\circ$, donc tout angle inscrit $\\widehat{AMB}$ vaut $\\frac{180^\\circ}{2} = 90^\\circ$ : le triangle $ABM$ est rectangle en $M$.'
            ]
          },
          {
            numero: '2.2',
            titre: 'Quadrilatère inscrit dans un cercle',
            contenu: [
              'Si quatre points $A, B, C, D$ appartiennent à un même cercle dans cet ordre, le quadrilatère $ABCD$ est inscrit dans le cercle et ses angles opposés sont supplémentaires : $\\widehat{A} + \\widehat{C} = 180^\\circ$ et $\\widehat{B} + \\widehat{D} = 180^\\circ$.'
            ],
            formules: ['ABCD \\text{ inscrit} \\implies \\widehat{A} + \\widehat{C} = 180^\\circ \\quad \\text{et} \\quad \\widehat{B} + \\widehat{D} = 180^\\circ'],
            erreursFrequentes: [
              '1) Diviser par $2$ au lieu de multiplier par $2$ : c’est toujours l’angle au CENTRE qui est le plus grand (le double de l’angle inscrit).',
              '2) Appliquer $\\widehat{AOB} = 2\\widehat{AMB}$ à deux angles qui n’interceptent pas le même arc.'
            ]
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Sur un cercle de centre $O$, l’angle inscrit $\\widehat{AMB}$ mesure $38^\\circ$. Combien mesure $\\widehat{AOB}$ ?', options: ['$19^\\circ$', '$38^\\circ$', '$76^\\circ$', '$142^\\circ$'], correctIndex: 2, explanation: '$\\widehat{AOB} = 2 \\times 38^\\circ = 76^\\circ$.' },
      { id: 'q2', question: 'L’angle au centre $\\widehat{AOB}$ mesure $110^\\circ$. Combien mesure $\\widehat{AMB}$ interceptant le même arc ?', options: ['$55^\\circ$', '$110^\\circ$', '$220^\\circ$', '$70^\\circ$'], correctIndex: 0, explanation: '$\\widehat{AMB} = \\frac{110^\\circ}{2} = 55^\\circ$.' },
      { id: 'q3', question: 'Si $M$ et $N$ sont sur le même grand arc $\\wideparen{AB}$, alors $\\widehat{AMB}$ et $\\widehat{ANB}$ :', options: ['Sont supplémentaires', 'Ont la même mesure', 'Mesurent $90^\\circ$', 'Sont complémentaires'], correctIndex: 1, explanation: 'Ils interceptent le même arc $\\wideparen{AB}$ : ils sont égaux.' },
      { id: 'q4', question: '$ABCD$ est inscrit dans un cercle et $\\widehat{A} = 72^\\circ$. Combien mesure $\\widehat{C}$ ?', options: ['$72^\\circ$', '$18^\\circ$', '$108^\\circ$', '$144^\\circ$'], correctIndex: 2, explanation: 'Angles opposés supplémentaires : $180^\\circ - 72^\\circ = 108^\\circ$.' },
      { id: 'q5', question: 'Si $[AB]$ est un diamètre du cercle et $M$ un point du cercle ($M \\neq A, B$), combien mesure $\\widehat{AMB}$ ?', options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$180^\\circ$'], correctIndex: 2, explanation: 'La moitié de l’angle plat $180^\\circ$ vaut $90^\\circ$.' },
      { id: 'q6', question: '$ABC$ est un triangle équilatéral inscrit dans un cercle de centre $O$. Combien mesure $\\widehat{AOB}$ ?', options: ['$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$180^\\circ$'], correctIndex: 2, explanation: '$\\widehat{ACB} = 60^\\circ \\implies \\widehat{AOB} = 2 \\times 60^\\circ = 120^\\circ$.' },
      { id: 'q7', question: 'Le sommet d’un angle inscrit se situe :', options: ['Au centre du cercle', 'Sur le cercle', 'À l’extérieur du cercle', 'Au milieu d’une corde'], correctIndex: 1, explanation: 'Un angle inscrit a toujours son sommet sur le cercle.' },
      { id: 'q8', question: 'Si $\\widehat{AOB} = 84^\\circ$, combien mesure $\\widehat{OAB}$ dans le triangle isocèle $OAB$ ?', options: ['$42^\\circ$', '$48^\\circ$', '$96^\\circ$', '$84^\\circ$'], correctIndex: 1, explanation: '$\\frac{180^\\circ - 84^\\circ}{2} = 48^\\circ$.' },
      { id: 'q9', question: 'Deux angles inscrits qui interceptent deux arcs de même longueur sont :', options: ['Opposés', 'Égaux', 'Supplémentaires', 'Complémentaires'], correctIndex: 1, explanation: 'Arcs égaux $\\implies$ angles au centre égaux $\\implies$ angles inscrits égaux.' },
      { id: 'q10', question: 'Si $ABCD$ est un parallélogramme inscrit dans un cercle, c’est nécessairement :', options: ['Un losange', 'Un rectangle', 'Un trapèze', 'Un triangle'], correctIndex: 1, explanation: 'Angles opposés égaux ET supplémentaires $\\implies 2\\widehat{A} = 180^\\circ \\implies \\widehat{A} = 90^\\circ$ : rectangle !' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calcul d’angles', statement: '$A, B, C$ sont sur $\\mathcal{C}(O ; r)$ avec $\\widehat{AOB} = 84^\\circ$ ($C$ sur le grand arc $\\wideparen{AB}$). Calculer $\\widehat{ACB}$.', solution: '$\\widehat{ACB} = \\frac{\\widehat{AOB}}{2} = \\frac{84^\\circ}{2} = 42^\\circ$.' },
      { id: 'ex2', title: 'Exercice 2 : Triangle équilatéral inscrit', statement: '$ABC$ est un triangle équilatéral inscrit dans $\\mathcal{C}(O ; r)$. Calculer $\\widehat{AOB}$ et la nature du triangle $OAB$.', solution: '$\\widehat{ACB} = 60^\\circ$, donc $\\widehat{AOB} = 2 \\times 60^\\circ = 120^\\circ$. $OA = OB$, donc $OAB$ est isocèle en $O$ avec des angles à la base de $30^\\circ$.' },
      { id: 'ex3', title: 'Exercice 3 : Bissectrice par arcs égaux', statement: '$M$ est le milieu de l’arc $\\wideparen{AB}$ ne contenant pas $C$. Montrer que $[CM)$ est la bissectrice de $\\widehat{ACB}$.', solution: 'Les arcs $\\wideparen{AM}$ et $\\wideparen{MB}$ ont la même longueur, donc les angles inscrits $\\widehat{ACM}$ et $\\widehat{MCB}$ ont la même mesure : $[CM)$ partage $\\widehat{ACB}$ en deux angles égaux.' },
      { id: 'ex4', title: 'Exercice 4 : Quadrilatère inscrit (BFEM)', statement: '$A, B, C, D$ sont dans cet ordre sur $\\mathcal{C}(O ; r)$ avec $\\widehat{ADC} = 65^\\circ$ et $\\widehat{BCD} = 100^\\circ$. Calculer $\\widehat{ABC}$ et $\\widehat{BAD}$.', solution: 'Angles opposés supplémentaires : $\\widehat{ABC} = 180^\\circ - 65^\\circ = 115^\\circ$ et $\\widehat{BAD} = 180^\\circ - 100^\\circ = 80^\\circ$.' },
      { id: 'ex5', title: 'Exercice 5 : Diamètre et triangle rectangle', statement: '$[AB]$ est un diamètre de $\\mathcal{C}(O ; 5\\text{ cm})$ et $M \\in \\mathcal{C}$ tel que $AM = 6\\text{ cm}$. Montrer que $ABM$ est rectangle en $M$ puis calculer $BM$.', solution: '$[AB]$ diamètre $\\implies \\widehat{AMB} = 90^\\circ$ ($ABM$ rectangle en $M$). Par Pythagore : $BM^2 = AB^2 - AM^2 = 10^2 - 6^2 = 64 \\implies BM = 8\\text{ cm}$.' }
    ],
    memo: [
      'Angle au centre = $2 \\times$ angle inscrit interceptant le même arc ($\\widehat{AOB} = 2\\widehat{AMB}$).',
      'Deux angles inscrits interceptant le même arc sont égaux.',
      'Angle inscrit interceptant un diamètre $= 90^\\circ$.',
      'Quadrilatère inscrit $\\implies$ angles opposés supplémentaires ($180^\\circ$).'
    ],
    lexicon: [
      { term: 'Angle inscrit', def: 'Angle dont le sommet appartient à un cercle et dont les côtés sont des cordes.' },
      { term: 'Angle au centre', def: 'Angle dont le sommet est le centre du cercle.' },
      { term: 'Quadrilatère inscriptible', def: 'Quadrilatère dont les quatre sommets appartiennent à un même cercle.' }
    ],
    flashcards: [
      { tag: 'Théorème', front: 'Quelle relation lie l’angle au centre $\\widehat{AOB}$ et l’angle inscrit $\\widehat{AMB}$ sur le même arc ?', back: '$\\widehat{AOB} = 2\\,\\widehat{AMB}$ (l’angle au centre est toujours le double de l’angle inscrit).' },
      { tag: 'Conséquence', front: 'Que peut-on dire de deux angles inscrits interceptant le même arc ?', back: 'Ils ont exactement la même mesure.' },
      { tag: 'Diamètre', front: 'Que vaut tout angle inscrit qui intercepte un diamètre $[AB]$ ?', back: '$90^\\circ$ (le triangle $ABM$ est rectangle en $M$).' },
      { tag: 'Quadrilatère', front: 'Quelle est la propriété des angles opposés d’un quadrilatère inscrit dans un cercle ?', back: 'Ils sont supplémentaires : $\\widehat{A} + \\widehat{C} = 180^\\circ$ et $\\widehat{B} + \\widehat{D} = 180^\\circ$.' },
      { tag: 'Triangle équilatéral', front: 'Combien mesure l’angle au centre $\\widehat{AOB}$ d’un triangle équilatéral inscrit $ABC$ ?', back: '$120^\\circ$ (le double de $60^\\circ$).' },
      { tag: 'Piège BFEM', front: 'Lequel est le plus grand : l’angle au centre ou l’angle inscrit ?', back: 'Toujours l’angle au CENTRE (c’est lui qui vaut le double de l’angle inscrit).' }
    ]
  }),
  buildM3Lesson({
    id: '3eme-maths-10-vecteurs',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 10 : Vecteurs',
    title: 'Vecteurs',
    description:
      'Notion de vecteur, relation de Chasles, multiplication d’un vecteur par un réel $k\\cdot\\vec{AB}$, colinéarité (parallélisme et alignement de trois points) et calculs vectoriels au BFEM.',
    duration: '8 h',
    tags: ['Vecteurs', 'Chasles', 'Colinéarité', 'Alignement', 'BFEM'],
    objectives: [
      'Utiliser la relation de Chasles et la caractérisation vectorielle du parallélogramme et du milieu.',
      'Construire et calculer avec le produit d’un vecteur par un réel $k\\cdot\\vec{u}$ (sens, direction, norme $|k|\\cdot u$).',
      'Démontrer le parallélisme de deux droites ou l’alignement de trois points par colinéarité ($\\vec{v} = k\\cdot\\vec{u}$).'
    ],
    prerequisites: [
      'Translation, égalité de vecteurs et parallélogramme (4ème).'
    ],
    diagnosticQuiz: [
      { id: 'dq1', question: 'D’après la relation de Chasles, $\\vec{AB} + \\vec{BC}$ est égal à :', options: ['$\\vec{CA}$', '$\\vec{AC}$', '$\\vec{0}$', '$\\vec{BA}$'], correctIndex: 1, explanation: '$\\vec{AB} + \\vec{BC} = \\vec{AC}$.' },
      { id: 'dq2', question: 'Dire que $\\vec{AB} = \\vec{DC}$ équivaut à dire que :', options: ['$ABDC$ est un parallélogramme', '$ABCD$ est un parallélogramme', '$A = D$', '$AB \\perp DC$'], correctIndex: 1, explanation: 'Attention à l’ordre des lettres : $\\vec{AB} = \\vec{DC} \\iff ABCD$ parallélogramme.' },
      { id: 'dq3', question: 'Que vaut $\\vec{AB} + \\vec{BA}$ ?', options: ['$2\\vec{AB}$', '$\\vec{0}$', '$\\vec{AA}$', '$\\vec{0}$ et $\\vec{AA}$ (identiques)'], correctIndex: 3, explanation: '$\\vec{AB} + \\vec{BA} = \\vec{AA} = \\vec{0}$ (vecteurs opposés).' }
    ],
    diagram: 'vectorTranslation',
    sections: [
      {
        id: 'sec-1',
        title: '1. Rappels : vecteur, égalité et relation de Chasles',
        paragraphs: [
          'Un vecteur non nul $\\vec{AB}$ modélise un déplacement : il est entièrement caractérisé par sa direction (la droite $(AB)$), son sens (de $A$ vers $B$) et sa norme (la longueur $AB$).'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Relation de Chasles, parallélogramme et milieu',
            contenu: [
              'La relation de Chasles permet de simplifier toute somme de vecteurs qui s’enchaînent : $\\vec{AB} + \\vec{BC} = \\vec{AC}$.',
              'Caractérisation du milieu : $I$ est le milieu de $[AB] \\iff \\vec{AI} = \\vec{IB} \\iff \\vec{IA} + \\vec{IB} = \\vec{0} \\iff \\vec{AB} = 2\\vec{AI}$.'
            ],
            formules: [
              '\\vec{AB} + \\vec{BC} = \\vec{AC} \\qquad ; \\qquad \\vec{AB} = \\vec{DC} \\iff ABCD \\text{ parallélogramme}'
            ]
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Produit d’un vecteur par un réel et colinéarité',
        paragraphs: [
          'Multiplier un vecteur par un nombre réel $k$ permet d’agrandir, réduire ou retourner un vecteur tout en conservant sa direction.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Définition de $k\\cdot\\vec{AB}$ et propriétés de calcul',
            contenu: [
              'Pour $k \\neq 0$ et $\\vec{AB} \\neq \\vec{0}$, le vecteur $k\\cdot\\vec{AB}$ a la même direction que $\\vec{AB}$, le même sens si $k > 0$ (sens opposé si $k < 0$), et pour longueur $|k| \\times AB$.',
              'Règles de calcul identiques au calcul littéral : $k(\\vec{u} + \\vec{v}) = k\\vec{u} + k\\vec{v}$ et $(k + k’)\\vec{u} = k\\vec{u} + k’\\vec{u}$.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : norme avec $k < 0$',
              enonce: 'On donne $AB = 6\\text{ cm}$ et $\\vec{CD} = -0,5\\,\\vec{AB}$. Déterminer la direction, le sens et la longueur $CD$.',
              etapes: [
                'Même direction : $(CD) \\parallel (AB)$.',
                'Comme $k = -0,5 < 0$, $\\vec{CD}$ est de sens contraire à $\\vec{AB}$.',
                'Longueur : $CD = |-0,5| \\times 6 = 0,5 \\times 6 = 3\\text{ cm}$ (toujours positive !).'
              ],
              conclusion: '$(CD) \\parallel (AB)$, sens contraire et $CD = 3\\text{ cm}$.'
            }
          },
          {
            numero: '2.2',
            titre: 'Vecteurs colinéaires : parallélisme et alignement (outil roi du BFEM)',
            contenu: [
              'Deux vecteurs non nuls $\\vec{u}$ et $\\vec{v}$ sont colinéaires s’ils ont la même direction, c’est-à-dire s’il existe un réel $k$ tel que $\\vec{v} = k\\cdot\\vec{u}$.'
            ],
            formules: [
              '\\vec{CD} = k\\cdot\\vec{AB} \\iff (AB) \\parallel (CD)',
              '\\vec{AC} = k\\cdot\\vec{AB} \\iff A,\\, B,\\, C \\text{ alignés}'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : démonstration vectorielle de la droite des milieux',
              enonce: 'Dans un triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ est le milieu de $[AC]$. Montrer que $\\vec{IJ} = \\frac{1}{2}\\vec{BC}$ et conclure.',
              etapes: [
                'Par Chasles : $\\vec{IJ} = \\vec{IA} + \\vec{AJ}$.',
                'Or $I$ milieu de $[AB] \\implies \\vec{IA} = \\frac{1}{2}\\vec{BA}$, et $J$ milieu de $[AC] \\implies \\vec{AJ} = \\frac{1}{2}\\vec{AC}$.',
                'Donc $\\vec{IJ} = \\frac{1}{2}(\\vec{BA} + \\vec{AC}) = \\frac{1}{2}\\vec{BC}$.'
              ],
              conclusion: '$\\vec{IJ}$ et $\\vec{BC}$ sont colinéaires, donc $(IJ) \\parallel (BC)$ et $IJ = \\frac{1}{2}BC$.'
            },
            erreursFrequentes: [
              '1) Écrire une longueur négative lorsque $k < 0$ : toujours prendre $|k| \\times AB$.',
              '2) Confondre $\\vec{AB} = \\vec{CD}$ ($ABDC$ parallélogramme) et $\\vec{AB} = \\vec{DC}$ ($ABCD$ parallélogramme).'
            ]
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Si $\\vec{EF} = -3\\,\\vec{AB}$, alors les droites $(EF)$ et $(AB)$ sont :', options: ['Perpendiculaires', 'Parallèles', 'Sécantes à $60^\\circ$', 'Confondues'], correctIndex: 1, explanation: 'Vecteurs colinéaires $\\implies$ droites parallèles.' },
      { id: 'q2', question: 'Si $\\vec{AM} = \\frac{2}{3}\\vec{AB}$, que peut-on conclure pour $A, M, B$ ?', options: ['Triangle équilatéral', 'Ils sont alignés', '$M$ est le milieu', '$AB = AM$'], correctIndex: 1, explanation: 'Vecteurs colinéaires ayant un point commun $A \\implies$ points alignés.' },
      { id: 'q3', question: 'Simplifier $2\\vec{AB} + 3\\vec{AB} - \\vec{AB}$ :', options: ['$4\\vec{AB}$', '$5\\vec{AB}$', '$6\\vec{AB}$', '$\\vec{0}$'], correctIndex: 0, explanation: '$(2 + 3 - 1)\\vec{AB} = 4\\vec{AB}$.' },
      { id: 'q4', question: 'Si $AB = 6\\text{ cm}$ et $\\vec{CD} = -0,5\\,\\vec{AB}$, combien mesure $CD$ ?', options: ['$-3\\text{ cm}$', '$3\\text{ cm}$', '$12\\text{ cm}$', '$6\\text{ cm}$'], correctIndex: 1, explanation: '$|-0,5| \\times 6 = 3\\text{ cm}$.' },
      { id: 'q5', question: 'Simplifier $\\vec{AB} + \\vec{BC} + \\vec{CD}$ :', options: ['$\\vec{DA}$', '$\\vec{AD}$', '$\\vec{AC}$', '$\\vec{0}$'], correctIndex: 1, explanation: 'Par Chasles : $\\vec{AC} + \\vec{CD} = \\vec{AD}$.' },
      { id: 'q6', question: 'Dire que $I$ est le milieu de $[AB]$ équivaut à :', options: ['$\\vec{IA} = \\vec{IB}$', '$\\vec{IA} + \\vec{IB} = \\vec{0}$', '$\\vec{AB} = \\vec{IA}$', '$IA + IB = 0$'], correctIndex: 1, explanation: '$\\vec{IA}$ et $\\vec{IB}$ sont opposés, leur somme vaut $\\vec{0}$.' },
      { id: 'q7', question: 'Si $ABCD$ est un parallélogramme, que vaut $\\vec{AB} + \\vec{AD}$ ?', options: ['$\\vec{BD}$', '$\\vec{AC}$', '$\\vec{CA}$', '$\\vec{0}$'], correctIndex: 1, explanation: 'Règle du parallélogramme : $\\vec{AB} + \\vec{AD} = \\vec{AB} + \\vec{BC} = \\vec{AC}$.' },
      { id: 'q8', question: 'Que vaut $\\vec{MN} - \\vec{PN}$ ?', options: ['$\\vec{MP}$', '$\\vec{PM}$', '$\\vec{MN}$', '$\\vec{0}$'], correctIndex: 0, explanation: '$-\\vec{PN} = \\vec{NP}$, donc $\\vec{MN} + \\vec{NP} = \\vec{MP}$.' },
      { id: 'q9', question: 'Le vecteur nul $\\vec{0}$ est colinéaire à :', options: ['Aucun vecteur', 'Tout vecteur', 'Seulement lui-même', 'Aux vecteurs de norme $1$'], correctIndex: 1, explanation: 'Car $\\vec{0} = 0 \\cdot \\vec{u}$ pour tout vecteur $\\vec{u}$.' },
      { id: 'q10', question: 'Si $\\vec{MN} = -2\\,\\vec{PQ}$, comment sont leurs sens ?', options: ['Même sens', 'Sens contraires', 'Perpendiculaires', 'Indéterminé'], correctIndex: 1, explanation: 'Coefficient $-2 < 0 \\implies$ sens contraires.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Relation de Chasles', statement: 'Simplifier : 1) $\\vec{AB} + \\vec{BC} + \\vec{CD}$ ; 2) $\\vec{MN} - \\vec{PN} + \\vec{PQ}$.', solution: '1) $\\vec{AD}$.\n2) $\\vec{MN} + \\vec{NP} + \\vec{PQ} = \\vec{MQ}$.' },
      { id: 'ex2', title: 'Exercice 2 : Démontrer un alignement', statement: 'On donne $\\vec{AE} = 2\\vec{AB} + \\vec{BC}$ et $\\vec{AF} = \\vec{AB} + \\vec{AC}$. Montrer que $A, E, F$ sont alignés.', solution: '$\\vec{AE} = \\vec{AB} + (\\vec{AB} + \\vec{BC}) = \\vec{AB} + \\vec{AC} = \\vec{AF}$, donc $E = F$ (alignés).' },
      { id: 'ex3', title: 'Exercice 3 : Droite des milieux vectorielle', statement: '$I$ milieu de $[AB]$ et $J$ milieu de $[AC]$. Montrer par Chasles que $\\vec{IJ} = \\frac{1}{2}\\vec{BC}$.', solution: '$\\vec{IJ} = \\vec{IA} + \\vec{AJ} = \\frac{1}{2}\\vec{BA} + \\frac{1}{2}\\vec{AC} = \\frac{1}{2}\\vec{BC}$.' },
      { id: 'ex4', title: 'Exercice 4 : Parallélisme par colinéarité', statement: 'Soit $ABC$ un triangle, $M$ et $N$ tels que $\\vec{AM} = 3\\vec{AB}$ et $\\vec{AN} = 3\\vec{AC}$. Montrer que $(MN) \\parallel (BC)$.', solution: '$\\vec{MN} = \\vec{MA} + \\vec{AN} = -3\\vec{AB} + 3\\vec{AC} = 3(\\vec{BA} + \\vec{AC}) = 3\\vec{BC}$. Donc $(MN) \\parallel (BC)$.' },
      { id: 'ex5', title: 'Exercice 5 : Parallélogramme', statement: 'Soit $ABCD$ un parallélogramme et $E$ le point tel que $\\vec{BE} = \\vec{AB}$. Montrer que $BECD$ est un parallélogramme.', solution: '$ABCD$ parallélogramme $\\implies \\vec{AB} = \\vec{DC}$. Comme $\\vec{BE} = \\vec{AB}$, on a $\\vec{BE} = \\vec{DC}$, donc $BECD$ est un parallélogramme.' }
    ],
    memo: [
      'Chasles : $\\vec{AB} + \\vec{BC} = \\vec{AC}$ ; Opposé : $-\\vec{AB} = \\vec{BA}$.',
      '$k\\cdot\\vec{u}$ : même sens si $k > 0$, contraire si $k < 0$, norme $|k|\\cdot u$.',
      'Colinéarité ($\\vec{v} = k\\cdot\\vec{u}$) $\\iff$ droites parallèles (ou points alignés s’il y a un point commun).'
    ],
    lexicon: [
      { term: 'Relation de Chasles', def: 'Addition de deux vecteurs consécutifs : $\\vec{AB} + \\vec{BC} = \\vec{AC}$.' },
      { term: 'Vecteurs colinéaires', def: 'Vecteurs ayant la même direction (l’un est un multiple réel de l’autre).' },
      { term: 'Norme', def: 'Longueur d’un vecteur (toujours positive ou nulle).' }
    ],
    flashcards: [
      { tag: 'Chasles', front: 'Énoncer la relation de Chasles :', back: 'Pour tous points $A, B, C$ : $\\vec{AB} + \\vec{BC} = \\vec{AC}$.' },
      { tag: 'Parallélisme', front: 'Comment prouver vectoriellement que $(AB) \\parallel (CD)$ ?', back: 'En montrant qu’il existe un réel $k$ tel que $\\vec{CD} = k\\cdot\\vec{AB}$ (colinéarité).' },
      { tag: 'Alignement', front: 'Comment prouver vectoriellement que $A, B, C$ sont alignés ?', back: 'En montrant que $\\vec{AC} = k\\cdot\\vec{AB}$ (deux vecteurs colinéaires ayant un point commun).' },
      { tag: 'Milieu', front: 'Comment traduire vectoriellement que $I$ est le milieu de $[AB]$ ?', back: '$\\vec{AI} = \\vec{IB}$, ou $\\vec{IA} + \\vec{IB} = \\vec{0}$, ou $\\vec{AB} = 2\\vec{AI}$.' },
      { tag: 'Norme', front: 'Quelle est la longueur de $k\\cdot\\vec{AB}$ ?', back: '$|k| \\times AB$ (toujours positif, même si $k < 0$).' },
      { tag: 'Piège BFEM', front: 'Si $\\vec{AB} = \\vec{CD}$, quel est le nom exact du parallélogramme ?', back: '$ABDC$ (et NON $ABCD$ !).' }
    ]
  }),
  buildM3Lesson({
    id: '3eme-maths-11-transformations',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 11 : Transformations du plan',
    title: 'Transformations du plan',
    description:
      'Les quatre isométries du collège (translation, symétrie centrale, symétrie axiale, rotation), propriétés de conservation et composées de deux transformations (symétries centrales, symétries axiales parallèles ou sécantes).',
    duration: '8 h',
    tags: ['Isométries', 'Translation', 'Symétries', 'Rotation', 'BFEM'],
    objectives: [
      'Reconnaître et construire l’image d’une figure par translation, symétrie centrale, symétrie orthogonale et rotation.',
      'Utiliser les propriétés de conservation des isométries (longueurs, angles, aires, parallélisme).',
      'Déterminer la composée de deux translations, de deux symétries centrales ou de deux symétries axiales.'
    ],
    prerequisites: [
      'Symétries (6ème/5ème), translation et rotation (4ème), vecteurs (3ème).'
    ],
    diagnosticQuiz: [
      { id: 'dq1', question: 'Laquelle de ces transformations « retourne » une figure comme un miroir ?', options: ['Translation', 'Symétrie orthogonale (axiale)', 'Rotation', 'Symétrie centrale'], correctIndex: 1, explanation: 'Seule la symétrie axiale inverse l’orientation du plan.' },
      { id: 'dq2', question: 'Une symétrie centrale de centre $O$ correspond à une rotation de centre $O$ et d’angle :', options: ['$90^\\circ$', '$180^\\circ$', '$360^\\circ$', '$45^\\circ$'], correctIndex: 1, explanation: 'Demi-tour $= 180^\\circ$.' },
      { id: 'dq3', question: 'Une isométrie conserve-t-elle les aires ?', options: ['Oui', 'Non', 'Seulement pour les carrés', 'Jamais'], correctIndex: 0, explanation: 'Une isométrie conserve les longueurs, les angles, l’alignement, le parallélisme et les aires.' }
    ],
    diagram: 'centralSymmetry',
    sections: [
      {
        id: 'sec-1',
        title: '1. Les quatre isométries du collège',
        paragraphs: [
          'Une isométrie est une transformation du plan qui conserve toutes les longueurs : la figure image est parfaitement superposable à la figure initiale.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Tableau comparatif des 4 isométries et propriétés de conservation',
            contenu: [
              'Toute isométrie conserve les longueurs, les mesures d’angles, l’alignement, les milieux, le parallélisme, la perpendicularité et les aires.'
            ],
            tableau: {
              headers: ['Transformation', 'Éléments caractéristiques', 'Effet géométrique', 'Orientation'],
              rows: [
                ['Translation', 'Un vecteur $\\vec{u}$', 'Glissement sans tourner', 'Conservée'],
                ['Symétrie centrale', 'Un centre $O$', 'Demi-tour ($180^\\circ$) autour de $O$', 'Conservée'],
                ['Symétrie axiale', 'Un axe $(d)$', 'Effet miroir par pliage sur $(d)$', 'Inversée'],
                ['Rotation', 'Un centre $O$, un angle $\\alpha$, un sens', 'Tourne d’angle $\\alpha$ autour de $O$', 'Conservée']
              ]
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Composées de deux transformations (programme BFEM)',
        paragraphs: [
          'Appliquer une transformation $T_1$ puis une transformation $T_2$ s’appelle la composée, notée $T_2 \\circ T_1$ (on lit « $T_2$ rond $T_1$ »).'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Les quatre composées classiques à connaître par cœur',
            contenu: [
              'Le tableau ci-dessous résume toutes les composées évaluées au BFEM au Sénégal.'
            ],
            tableau: {
              headers: ['Transformations enchaînées', 'Transformation résultante'],
              rows: [
                ['Translation($\\vec{u}$) suivie de Translation($\\vec{v}$)', 'Translation de vecteur $\\vec{u} + \\vec{v}$'],
                ['Symétrie centrale($I$) suivie de Symétrie centrale($J$)', 'Translation de vecteur $2\\vec{IJ}$'],
                ['Symétrie axiale($d_1$) puis ($d_2$) avec $d_1 \\parallel d_2$ (distance $d$)', 'Translation orthogonale de longueur $2d$'],
                ['Symétrie axiale($d_1$) puis ($d_2$) sécantes en $O$', 'Rotation de centre $O$ et d’angle $2\\widehat{(d_1, d_2)}$']
              ]
            },
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : deux symétries centrales successives',
              enonce: '$I$ et $J$ sont distants de $3,5\\text{ cm}$. $A’$ est le symétrique de $A$ par rapport à $I$, et $A’’$ celui de $A’$ par rapport à $J$. Calculer la longueur $AA’’$.',
              etapes: [
                'La composée $S_J \\circ S_I$ est la translation de vecteur $2\\vec{IJ}$.',
                'Donc $\\vec{AA’’} = 2\\vec{IJ}$, d’où $AA’’ = 2 \\times IJ = 2 \\times 3,5 = 7\\text{ cm}$.'
              ],
              conclusion: '$AA’’ = 7\\text{ cm}$ et $(AA’’) \\parallel (IJ)$.'
            },
            erreursFrequentes: [
              '1) Oublier le facteur $2$ dans la composée de deux symétries ($2\\vec{IJ}$, $2d$, angle $2\\alpha$).',
              '2) Confondre symétrie centrale (demi-tour) et symétrie axiale (pliage miroir).'
            ]
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'La composée de deux symétries centrales de centres $I$ puis $J$ est :', options: ['Une symétrie centrale', 'Une translation de vecteur $2\\vec{IJ}$', 'Une rotation de $90^\\circ$', 'Une symétrie axiale'], correctIndex: 1, explanation: '$S_J \\circ S_I = t_{2\\vec{IJ}}$.' },
      { id: 'q2', question: 'La composée de deux symétries axiales d’axes perpendiculaires en $O$ est :', options: ['Une translation', 'Une symétrie centrale de centre $O$ (rotation $180^\\circ$)', 'Une rotation de $90^\\circ$', 'L’identité'], correctIndex: 1, explanation: 'Angle $2 \\times 90^\\circ = 180^\\circ$ = symétrie centrale de centre $O$.' },
      { id: 'q3', question: 'La composée de $t_{\\vec{AB}}$ suivie de $t_{\\vec{BC}}$ est :', options: ['$t_{\\vec{AC}}$', 'Une rotation', 'Une symétrie centrale', 'Le vecteur nul'], correctIndex: 0, explanation: 'Par Chasles : $\\vec{AB} + \\vec{BC} = \\vec{AC}$.' },
      { id: 'q4', question: 'Deux axes parallèles sont distants de $4\\text{ cm}$. La composée des deux symétries axiales translate de :', options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$2\\text{ cm}$', '$16\\text{ cm}$'], correctIndex: 1, explanation: 'Translation orthogonale de longueur $2 \\times 4 = 8\\text{ cm}$.' },
      { id: 'q5', question: 'Par la symétrie centrale de centre $O$, l’image d’une droite $(d)$ est :', options: ['Une droite perpendiculaire', 'Une droite parallèle à $(d)$', 'Un cercle', 'Un point'], correctIndex: 1, explanation: 'La symétrie centrale transforme toute droite en une droite parallèle.' },
      { id: 'q6', question: 'Quelle transformation a pour unique point invariant son centre $O$ (pour $\\alpha \\neq 0^\\circ$) ?', options: ['La translation', 'La rotation', 'La symétrie axiale', 'Aucune'], correctIndex: 1, explanation: 'Le centre $O$ est le seul point fixe d’une rotation d’angle non nul.' },
      { id: 'q7', question: 'Une translation de vecteur non nul a combien de points invariants ?', options: ['$0$', '$1$', '$2$', 'Une infinité'], correctIndex: 0, explanation: 'Tous les points bougent : aucun point fixe.' },
      { id: 'q8', question: 'Deux axes sécants en $O$ forment un angle de $30^\\circ$. La composée des deux symétries axiales est une rotation d’angle :', options: ['$15^\\circ$', '$30^\\circ$', '$60^\\circ$', '$90^\\circ$'], correctIndex: 2, explanation: 'Angle double : $2 \\times 30^\\circ = 60^\\circ$.' },
      { id: 'q9', question: 'L’image d’un triangle rectangle d’aire $12\\text{ cm}^2$ par une rotation de $45^\\circ$ a pour aire :', options: ['$6\\text{ cm}^2$', '$12\\text{ cm}^2$', '$24\\text{ cm}^2$', '$45\\text{ cm}^2$'], correctIndex: 1, explanation: 'Une isométrie conserve les aires.' },
      { id: 'q10', question: 'La composée de deux symétries de MÊME centre $O$ donne :', options: ['La symétrie centrale', 'L’identité (chaque point revient sur lui-même)', 'Une translation', 'Une rotation de $90^\\circ$'], correctIndex: 1, explanation: 'Deux demi-tours autour de $O$ font $360^\\circ$ : on revient au point de départ.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Deux symétries centrales', statement: '$I$ et $J$ sont distants de $3\\text{ cm}$. $A’ = S_I(A)$ et $A’’ = S_J(A’)$. Quelle est la distance $AA’’$ ?', solution: '$\\vec{AA’’} = 2\\vec{IJ} \\implies AA’’ = 2 \\times 3 = 6\\text{ cm}$.' },
      { id: 'ex2', title: 'Exercice 2 : Axes parallèles', statement: '$(d_1) \\parallel (d_2)$ sont distantes de $4\\text{ cm}$. De quelle longueur glisse une figure après $S_{d_2} \\circ S_{d_1}$ ?', solution: 'Translation perpendiculaire aux axes de longueur $2 \\times 4 = 8\\text{ cm}$.' },
      { id: 'ex3', title: 'Exercice 3 : Axes sécants', statement: '$(d_1)$ et $(d_2)$ se coupent en $O$ en formant un angle de $45^\\circ$. Quelle est la transformation $S_{d_2} \\circ S_{d_1}$ ?', solution: 'Rotation de centre $O$ et d’angle $2 \\times 45^\\circ = 90^\\circ$.' },
      { id: 'ex4', title: 'Exercice 4 : Conservation par isométrie', statement: '$ABC$ est rectangle en $A$ avec $AB = 3\\text{ cm}$, $AC = 4\\text{ cm}$. $A’B’C’$ est son image par une translation de vecteur $\\vec{u}$. Donner la nature, l’hypoténuse et l’aire de $A’B’C’$.', solution: 'La translation est une isométrie : $A’B’C’$ est rectangle en $A’$, $B’C’ = BC = 5\\text{ cm}$ et $\\text{Aire} = \\frac{3 \\times 4}{2} = 6\\text{ cm}^2$.' },
      { id: 'ex5', title: 'Exercice 5 : Pavage / Frise', statement: 'Un motif de carré tourne de $90^\\circ$ autour d’un sommet $O$ quatre fois de suite. Que retrouve-t-on ?', solution: '$4 \\times 90^\\circ = 360^\\circ$ : on retrouve exactement le motif initial.' }
    ],
    memo: [
      'Les 4 isométries conservent longueurs, angles, aires, alignement et parallélisme.',
      '$S_J \\circ S_I = t_{2\\vec{IJ}}$ ; $t_{\\vec{v}} \\circ t_{\\vec{u}} = t_{\\vec{u}+\\vec{v}}$.',
      '$S_{d_2} \\circ S_{d_1}$ : translation ($2d$) si $d_1 \\parallel d_2$ ; rotation ($2\\alpha$) si $d_1, d_2$ sécantes en $O$.'
    ],
    lexicon: [
      { term: 'Isométrie', def: 'Transformation géométrique qui conserve toutes les longueurs.' },
      { term: 'Composée', def: 'Transformation obtenue en appliquant deux transformations successivement.' },
      { term: 'Point invariant', def: 'Point qui est sa propre image par la transformation.' }
    ],
    flashcards: [
      { tag: 'Composée', front: 'Quelle est la composée de deux symétries centrales de centres $I$ puis $J$ ?', back: 'La translation de vecteur $2\\vec{IJ}$.' },
      { tag: 'Composée', front: 'Quelle est la composée de deux symétries axiales d’axes parallèles distants de $d$ ?', back: 'Une translation perpendiculaire aux axes de longueur $2d$.' },
      { tag: 'Composée', front: 'Quelle est la composée de deux symétries axiales d’axes sécants en $O$ d’angle $\\alpha$ ?', back: 'La rotation de centre $O$ et d’angle $2\\alpha$.' },
      { tag: 'Orientation', front: 'Laquelle des 4 isométries inverse l’orientation d’une figure ?', back: 'Uniquement la symétrie axiale (orthogonale).' },
      { tag: 'Cas particulier', front: 'Que donne la composée de deux symétries axiales d’axes perpendiculaires en $O$ ?', back: 'La symétrie centrale de centre $O$ (rotation de $180^\\circ$).' },
      { tag: 'Propriété', front: 'Que conserve toute isométrie ?', back: 'Longueurs, angles, aires, alignement, milieux, parallélisme et perpendicularité.' }
    ]
  }),
  buildM3Lesson({
    id: '3eme-maths-12-reperage',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 12 : Repérage dans le plan',
    title: 'Repérage dans le plan',
    description:
      'Coordonnées d’un vecteur $\\vec{AB}(x_B - x_A \\,;\\, y_B - y_A)$, coordonnées du milieu, distance $AB$ en repère orthonormé, colinéarité ($xy’ - x’y = 0$), orthogonalité ($xx’ + yy’ = 0$) et équations de droites ($y = mx + p$).',
    duration: '12 h',
    tags: ['Coordonnées', 'Distance', 'Milieu', 'Équation de droite', 'BFEM'],
    objectives: [
      'Calculer les coordonnées d’un vecteur $\\vec{AB}$, du milieu d’un segment et la distance $AB$ en repère orthonormé.',
      'Tester la colinéarité ($xy’ - x’y = 0$) et l’orthogonalité ($xx’ + yy’ = 0$) de deux vecteurs.',
      'Déterminer l’équation réduite $y = mx + p$ d’une droite passant par deux points, parallèle ou perpendiculaire ($m \\cdot m’ = -1$).'
    ],
    prerequisites: [
      'Repère orthonormé, théorème de Pythagore, vecteurs et applications affines.'
    ],
    diagnosticQuiz: [
      { id: 'dq1', question: 'Soient $A(1 ; 2)$ et $B(5 ; 4)$. Quel est le milieu de $[AB]$ ?', options: ['$(3 ; 3)$', '$(4 ; 2)$', '$(6 ; 6)$', '$(2 ; 1)$'], correctIndex: 0, explanation: '$\\left(\\frac{1+5}{2} ; \\frac{2+4}{2}\\right) = (3 ; 3)$.' },
      { id: 'dq2', question: 'Que vaut $\\sqrt{3^2 + 4^2}$ ?', options: ['$7$', '$5$', '$25$', '$12$'], correctIndex: 1, explanation: '$\\sqrt{9 + 16} = \\sqrt{25} = 5$.' },
      { id: 'dq3', question: 'Quel est le coefficient directeur de la droite $y = -3x + 7$ ?', options: ['$7$', '$-3$', '$3$', '$-7$'], correctIndex: 1, explanation: 'Dans $y = mx + p$, $m = -3$.' }
    ],
    diagram: 'cartesianGrid',
    sections: [
      {
        id: 'sec-1',
        title: '1. Vecteur, milieu et distance en repère orthonormé',
        paragraphs: [
          'La géométrie analytique permet de démontrer toutes les propriétés géométriques (nature d’un triangle, parallélogramme, parallélisme, orthogonalité) uniquement par le calcul sur les coordonnées.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Les trois formules fondamentales (vecteur, milieu, distance)',
            contenu: [
              'Pour calculer $\\vec{AB}$, on fait toujours « Arrivée moins Départ » : $(x_B - x_A \\,;\\, y_B - y_A)$. La formule de la distance $AB$ découle directement de Pythagore et n’est valable qu’en repère orthonormé.'
            ],
            formules: [
              '\\vec{AB}(x_B - x_A \\,;\\, y_B - y_A)',
              'I\\left(\\frac{x_A + x_B}{2} \\,;\\, \\frac{y_A + y_B}{2}\\right)',
              'AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : nature d’un triangle au BFEM',
              enonce: 'En repère orthonormé, on donne $A(1 ; 1)$, $B(4 ; 2)$ et $C(2 ; 4)$. Déterminer la nature du triangle $ABC$.',
              etapes: [
                '$\\vec{AB}(3 ; 1) \\implies AB^2 = 3^2 + 1^2 = 10$.',
                '$\\vec{AC}(1 ; 3) \\implies AC^2 = 1^2 + 3^2 = 10$.',
                '$\\vec{BC}(-2 ; 2) \\implies BC^2 = (-2)^2 + 2^2 = 8$.',
                'Comme $AB = AC = \\sqrt{10}$ (et $AB^2 + AC^2 = 20 \\neq 8$), le triangle $ABC$ est isocèle en $A$.'
              ],
              conclusion: '$ABC$ est un triangle isocèle en $A$.'
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Colinéarité, orthogonalité et équations de droites',
        paragraphs: [
          'Deux critères analytiques très rapides remplacent les constructions graphiques pour prouver parallélisme et perpendicularité.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Critères analytiques de colinéarité et d’orthogonalité',
            contenu: [
              'Soient $\\vec{u}(x ; y)$ et $\\vec{v}(x’ ; y’)$ en repère orthonormé :'
            ],
            formules: [
              '\\vec{u} \\text{ et } \\vec{v} \\text{ colinéaires} \\iff x y’ - x’ y = 0',
              '\\vec{u} \\perp \\vec{v} \\iff x x’ + y y’ = 0'
            ]
          },
          {
            numero: '2.2',
            titre: 'Équation réduite de droite $y = mx + p$, parallélisme et perpendicularité',
            contenu: [
              'Toute droite non verticale admet une équation $y = mx + p$ avec $m = \\frac{y_B - y_A}{x_B - x_A}$. Une droite verticale passant par $(k ; 0)$ a pour équation $x = k$.',
              'Deux droites $y = mx + p$ et $y = m’x + p’$ sont parallèles si et seulement si $m = m’$, et perpendiculaires (en repère orthonormé) si et seulement si $m \\times m’ = -1$.'
            ],
            formules: ['(D) \\parallel (D’) \\iff m = m’ \\qquad ; \\qquad (D) \\perp (D’) \\iff m \\times m’ = -1'],
            erreursFrequentes: [
              '1) Inverser $A$ et $B$ dans $\\vec{AB}$ : $(x_A - x_B ; y_A - y_B)$ donne l’opposé $\\vec{BA}$ !',
              '2) Confondre colinéarité ($xy’ - x’y = 0$, signe MOINS) et orthogonalité ($xx’ + yy’ = 0$, signe PLUS).'
            ]
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Soient $A(1 ; -2)$ et $B(5 ; 1)$. Quelles sont les coordonnées de $\\vec{AB}$ ?', options: ['$(4 ; 3)$', '$(6 ; -1)$', '$(-4 ; -3)$', '$(3 ; 4)$'], correctIndex: 0, explanation: '$(5 - 1 ; 1 - (-2)) = (4 ; 3)$.' },
      { id: 'q2', question: 'Quelle est la distance $AB$ pour $A(1 ; -2)$ et $B(5 ; 1)$ ?', options: ['$7$', '$5$', '$25$', '$\\sqrt{7}$'], correctIndex: 1, explanation: '$AB = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5$.' },
      { id: 'q3', question: 'Les vecteurs $\\vec{u}(2 ; 6)$ et $\\vec{v}(-3 ; -9)$ sont :', options: ['Orthogonaux', 'Colinéaires ($2(-9) - (-3)(6) = 0$)', 'Égaux', 'Opposés'], correctIndex: 1, explanation: '$-18 + 18 = 0 \\implies$ colinéaires.' },
      { id: 'q4', question: 'Deux droites $y = 2x + 1$ et $y = m’x - 4$ sont perpendiculaires si $m’$ vaut :', options: ['$2$', '$-2$', '$-\\frac{1}{2}$', '$\\frac{1}{2}$'], correctIndex: 2, explanation: '$m \\times m’ = -1 \\implies 2 \\times (-\\frac{1}{2}) = -1$.' },
      { id: 'q5', question: 'Les vecteurs $\\vec{u}(3 ; -2)$ et $\\vec{v}(4 ; 6)$ sont :', options: ['Colinéaires', 'Orthogonaux ($3 \\times 4 + (-2) \\times 6 = 0$)', 'Égaux', 'Opposés'], correctIndex: 1, explanation: '$12 - 12 = 0 \\implies$ orthogonaux.' },
      { id: 'q6', question: 'Quel est le milieu $I$ de $[AB]$ pour $A(-2 ; 5)$ et $B(6 ; -1)$ ?', options: ['$(2 ; 2)$', '$(4 ; 4)$', '$(2 ; 3)$', '$(4 ; -3)$'], correctIndex: 0, explanation: '$\\left(\\frac{-2+6}{2} ; \\frac{5-1}{2}\\right) = (2 ; 2)$.' },
      { id: 'q7', question: 'Quelle est l’équation d’une droite verticale passant par $(3 ; 5)$ ?', options: ['$y = 3$', '$x = 3$', '$y = 5$', '$x = 5$'], correctIndex: 1, explanation: 'Tous les points ont la même abscisse $x = 3$.' },
      { id: 'q8', question: 'Deux droites $y = 4x - 1$ et $y = 4x + 5$ sont :', options: ['Perpendiculaires', 'Parallèles', 'Sécantes', 'Confondues'], correctIndex: 1, explanation: 'Même pente $m = 4$ et ordonnées à l’origine différentes $\\implies$ parallèles.' },
      { id: 'q9', question: 'Si $\\vec{AB}(2 ; -5)$, quelles sont les coordonnées de $\\vec{BA}$ ?', options: ['$(2 ; 5)$', '$(-2 ; 5)$', '$(-2 ; -5)$', '$(5 ; -2)$'], correctIndex: 1, explanation: '$\\vec{BA} = -\\vec{AB} = (-2 ; 5)$.' },
      { id: 'q10', question: 'La formule $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ exige un repère :', options: ['Quelconque', 'Orthonormé', 'Oblique', 'Sans origine'], correctIndex: 1, explanation: 'Elle repose sur Pythagore, donc repère orthonormé obligatoire.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Vecteur, milieu et distance', statement: 'On donne $A(-1 ; 2)$ et $B(5 ; -6)$ en repère orthonormé. Calculer $\\vec{AB}$, le milieu $I$ de $[AB]$ et la distance $AB$.', solution: '$\\vec{AB}(6 ; -8)$ ; $I(2 ; -2)$ ; $AB = \\sqrt{6^2 + (-8)^2} = \\sqrt{100} = 10$.' },
      { id: 'ex2', title: 'Exercice 2 : Équation réduite de droite', statement: 'Déterminer l’équation réduite de la droite $(AB)$ avec $A(0 ; 3)$ et $B(2 ; 7)$.', solution: '$m = \\frac{7 - 3}{2 - 0} = 2$ et $p = 3$ (ordonnée en $x = 0$), donc $(AB) : y = 2x + 3$.' },
      { id: 'ex3', title: 'Exercice 3 : Droite perpendiculaire (BFEM)', statement: 'Déterminer l’équation de la droite $(D’)$ perpendiculaire à $(D) : y = 2x + 3$ passant par $C(4 ; 1)$.', solution: '$m’ = -\\frac{1}{2}$ (car $2 \\times (-\\frac{1}{2}) = -1$). $C(4 ; 1) \\in (D’) \\implies 1 = -\\frac{1}{2}(4) + p’ \\implies p’ = 3$. Donc $(D’) : y = -\\frac{1}{2}x + 3$.' },
      { id: 'ex4', title: 'Exercice 4 : Prouver un triangle rectangle par orthogonalité', statement: 'On donne $A(0 ; 0)$, $B(3 ; 1)$ et $C(-1 ; 3)$. Montrer que $ABC$ est rectangle isocèle en $A$.', solution: '$\\vec{AB}(3 ; 1)$ et $\\vec{AC}(-1 ; 3)$. $3(-1) + 1(3) = 0 \\implies \\vec{AB} \\perp \\vec{AC}$ (rectangle en $A$). De plus $AB = AC = \\sqrt{10}$ (isocèle).' },
      { id: 'ex5', title: 'Exercice 5 : Quatrième sommet d’un parallélogramme', statement: 'On donne $A(1 ; 2)$, $B(4 ; 3)$ et $C(5 ; 7)$. Calculer les coordonnées de $D$ pour que $ABCD$ soit un parallélogramme.', solution: '$ABCD$ parallélogramme $\\iff \\vec{AB} = \\vec{DC}$. $\\vec{AB}(3 ; 1)$ et $\\vec{DC}(5 - x_D ; 7 - y_D) \\implies x_D = 2$ et $y_D = 6$. Donc $D(2 ; 6)$.' }
    ],
    memo: [
      '$\\vec{AB}(x_B - x_A ; y_B - y_A)$ ; Milieu $I\\left(\\frac{x_A+x_B}{2} ; \\frac{y_A+y_B}{2}\\right)$ ; $AB = \\sqrt{(x_B-x_A)^2 + (y_B-y_A)^2}$.',
      'Colinéaires : $xy’ - x’y = 0$ ; Orthogonaux : $xx’ + yy’ = 0$.',
      'Droites parallèles : $m = m’$ ; Droites perpendiculaires : $m \\cdot m’ = -1$.'
    ],
    lexicon: [
      { term: 'Repère orthonormé', def: 'Repère dont les axes sont perpendiculaires et gradués avec la même unité.' },
      { term: 'Équation réduite', def: 'Écriture $y = mx + p$ d’une droite non verticale.' },
      { term: 'Déterminant', def: 'Expression $xy’ - x’y$ qui s’annule si et seulement si deux vecteurs sont colinéaires.' }
    ],
    flashcards: [
      { tag: 'Vecteur', front: 'Comment calculer les coordonnées de $\\vec{AB}$ ?', back: '$(x_B - x_A \\,;\\, y_B - y_A)$ (toujours Arrivée moins Départ).' },
      { tag: 'Distance', front: 'Formule de la distance $AB$ en repère orthonormé ?', back: '$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.' },
      { tag: 'Colinéarité', front: 'Condition analytique de colinéarité de $\\vec{u}(x;y)$ et $\\vec{v}(x’;y’)$ ?', back: '$x y’ - x’ y = 0$.' },
      { tag: 'Orthogonalité', front: 'Condition analytique d’orthogonalité de $\\vec{u}(x;y)$ et $\\vec{v}(x’;y’)$ ?', back: '$x x’ + y y’ = 0$.' },
      { tag: 'Droites $\\perp$', front: 'Quand deux droites $y = mx + p$ et $y = m’x + p’$ sont-elles perpendiculaires ?', back: 'Si et seulement si $m \\times m’ = -1$.' },
      { tag: 'Milieu', front: 'Coordonnées du milieu $I$ de $[AB]$ ?', back: '$I\\left(\\frac{x_A + x_B}{2} \\,;\\, \\frac{y_A + y_B}{2}\\right)$.' }
    ]
  }),
  buildM3Lesson({
    id: '3eme-maths-13-geometrie-espace',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 13 : Géométrie dans l’espace',
    title: 'Géométrie dans l’espace (Pyramide, Cône, Sphère & Sections)',
    description:
      'Solides usuels (pyramide régulière, cône de révolution, sphère), formules d’aires et volumes, sections planes parallèles à la base, agrandissement-réduction ($k$, $k^2$, $k^3$) et tronc de cône/pyramide.',
    duration: '9 h',
    tags: ['Pyramide', 'Cône', 'Sphère', 'Sections', 'Volumes', 'BFEM'],
    objectives: [
      'Calculer l’aire latérale, l’aire totale et le volume d’une pyramide, d’un cône de révolution et d’une sphère/boule.',
      'Appliquer Pythagore dans l’espace pour calculer une hauteur, un apothème ou une génératrice.',
      'Utiliser les coefficients d’agrandissement-réduction ($k$ pour les longueurs, $k^2$ pour les aires, $k^3$ pour les volumes) sur une section parallèle à la base.',
      'Calculer le volume d’un tronc de pyramide ou de cône (problème classique BFEM).'
    ],
    prerequisites: [
      'Aire du disque ($\\pi R^2$), aire du carré/rectangle, théorème de Pythagore et Thalès.'
    ],
    diagnosticQuiz: [
      { id: 'dq1', question: 'Quelle est l’aire d’un disque de rayon $R$ ?', options: ['$2\\pi R$', '$\\pi R^2$', '$\\frac{1}{3}\\pi R^2$', '$4\\pi R^2$'], correctIndex: 1, explanation: 'Périmètre $= 2\\pi R$, Aire $= \\pi R^2$.' },
      { id: 'dq2', question: 'Combien de centimètres cubes ($1\\text{ L}$) contient $1\\text{ dm}^3$ ?', options: ['$10\\text{ cm}^3$', '$100\\text{ cm}^3$', '$1\\,000\\text{ cm}^3$', '$10\\,000\\text{ cm}^3$'], correctIndex: 2, explanation: '$1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$.' },
      { id: 'dq3', question: 'Si on multiplie les côtés d’un carré par $\\frac{1}{2}$, par combien est multipliée son aire ?', options: ['$\\frac{1}{2}$', '$\\frac{1}{4}$', '$\\frac{1}{8}$', '$2$'], correctIndex: 1, explanation: '$\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$.' }
    ],
    diagram: 'solids3d',
    sections: [
      {
        id: 'sec-1',
        title: '1. Pyramide, cône de révolution et sphère : aires et volumes',
        paragraphs: [
          'En 3ème, les calculs de volumes portent essentiellement sur les solides « pointus » (facteur $\\frac{1}{3}$) et la sphère/boule.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Tableau récapitulatif des formules officielles',
            contenu: [
              'Pour un cône de rayon $R$, de hauteur $h$ et de génératrice $g$, le triangle formé par la hauteur, le rayon et la génératrice est rectangle : $g^2 = R^2 + h^2$.'
            ],
            tableau: {
              headers: ['Solide', 'Aire latérale / Surface', 'Volume'],
              rows: [
                ['Pyramide régulière (base $B$, hauteur $h$)', 'Somme des aires des faces triangulaires', '$V = \\frac{1}{3} \\times B \\times h$'],
                ['Cône de révolution (rayon $R$, hauteur $h$, génératrice $g$)', '$\\mathcal{A}_{\\text{lat}} = \\pi R g$', '$V = \\frac{1}{3}\\pi R^2 h$'],
                ['Sphère / Boule (rayon $R$)', '$\\mathcal{A} = 4\\pi R^2$', '$V = \\frac{4}{3}\\pi R^3$']
              ]
            },
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : cône de révolution',
              enonce: 'Un cône a un rayon $R = 3\\text{ cm}$ et une hauteur $h = 4\\text{ cm}$. Calculer sa génératrice $g$, son aire latérale et son volume exacts.',
              etapes: [
                'Par Pythagore : $g = \\sqrt{R^2 + h^2} = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\text{ cm}$.',
                'Aire latérale : $\\mathcal{A}_{\\text{lat}} = \\pi \\times 3 \\times 5 = 15\\pi\\text{ cm}^2$.',
                'Volume : $V = \\frac{1}{3}\\pi \\times 3^2 \\times 4 = 12\\pi\\text{ cm}^3 \\approx 37,7\\text{ cm}^3$.'
              ],
              conclusion: '$g = 5\\text{ cm}$, $\\mathcal{A}_{\\text{lat}} = 15\\pi\\text{ cm}^2$ et $V = 12\\pi\\text{ cm}^3$.'
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Sections planes, agrandissement-réduction ($k, k^2, k^3$) et tronc',
        paragraphs: [
          'Couper une pyramide ou un cône par un plan parallèle à sa base produit une réduction exacte du solide initial.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Effet d’une réduction de rapport $k$ sur longueurs, aires et volumes',
            contenu: [
              'Lorsque la hauteur est réduite dans le rapport $k = \\frac{h’}{h}$ ($0 < k < 1$), toutes les longueurs sont multipliées par $k$, toutes les aires par $k^2$, et le volume du petit solide par $k^3$.',
              'Le volume du tronc (la partie inférieure restante) s’obtient par soustraction : $V_{\\text{tronc}} = V_{\\text{grand}} - V_{\\text{petit}} = V_{\\text{grand}}(1 - k^3)$.'
            ],
            formules: [
              'L’ = k \\cdot L \\qquad ; \\qquad \\mathcal{A}’ = k^2 \\cdot \\mathcal{A} \\qquad ; \\qquad V’ = k^3 \\cdot V',
              'V_{\\text{tronc}} = V_{\\text{grand}} - V_{\\text{petit}} = (1 - k^3)\\,V_{\\text{grand}}'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : seau conique (tronc de cône, classique BFEM)',
              enonce: 'On coupe un cône de volume $V = 160\\text{ cm}^3$ à mi-hauteur ($k = \\frac{1}{2}$) parallèlement à sa base. Calculer le volume $V’$ du petit cône puis celui $V_{\\text{tronc}}$ du tronc de cône.',
              etapes: [
                'Rapport de réduction : $k = \\frac{1}{2}$, donc $k^3 = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$.',
                'Volume du petit cône : $V’ = \\frac{1}{8} \\times 160 = 20\\text{ cm}^3$.',
                'Volume du tronc de cône : $V_{\\text{tronc}} = 160 - 20 = 140\\text{ cm}^3$.'
              ],
              conclusion: '$V’ = 20\\text{ cm}^3$ et $V_{\\text{tronc}} = 140\\text{ cm}^3$.'
            },
            erreursFrequentes: [
              '1) Multiplier le volume par $k$ au lieu de $k^3$ (à mi-hauteur $k = \\frac{1}{2}$, le petit volume vaut $\\frac{1}{8}$ du grand, et NON la moitié !).',
              '2) Oublier le facteur $\\frac{1}{3}$ dans le volume d’une pyramide ou d’un cône.'
            ]
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Volume d’une pyramide de base carrée de côté $6\\text{ cm}$ et de hauteur $10\\text{ cm}$ ?', options: ['$360\\text{ cm}^3$', '$120\\text{ cm}^3$', '$60\\text{ cm}^3$', '$180\\text{ cm}^3$'], correctIndex: 1, explanation: '$V = \\frac{1}{3} \\times 36 \\times 10 = 120\\text{ cm}^3$.' },
      { id: 'q2', question: 'Si on coupe un cône à mi-hauteur ($k = \\frac{1}{2}$), par combien est multiplié son volume ?', options: ['$\\frac{1}{2}$', '$\\frac{1}{4}$', '$\\frac{1}{8}$', '$\\frac{1}{6}$'], correctIndex: 2, explanation: '$k^3 = (\\frac{1}{2})^3 = \\frac{1}{8}$.' },
      { id: 'q3', question: 'Quelle est la nature de la section d’un cône par un plan parallèle à sa base ?', options: ['Un triangle', 'Un disque réduit', 'Un carré', 'Un rectangle'], correctIndex: 1, explanation: 'C’est un disque de rayon $R’ = kR$.' },
      { id: 'q4', question: 'Génératrice d’un cône de rayon $3\\text{ cm}$ et hauteur $4\\text{ cm}$ ?', options: ['$5\\text{ cm}$', '$7\\text{ cm}$', '$12\\text{ cm}$', '$25\\text{ cm}$'], correctIndex: 0, explanation: '$g = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$.' },
      { id: 'q5', question: 'Formule du volume d’une boule de rayon $R$ :', options: ['$4\\pi R^2$', '$\\frac{4}{3}\\pi R^3$', '$\\frac{1}{3}\\pi R^2 h$', '$\\pi R^3$'], correctIndex: 1, explanation: '$V_{\\text{boule}} = \\frac{4}{3}\\pi R^3$.' },
      { id: 'q6', question: 'Formule de l’aire d’une sphère de rayon $R$ :', options: ['$4\\pi R^2$', '$\\frac{4}{3}\\pi R^3$', '$2\\pi R^2$', '$\\pi R^2$'], correctIndex: 0, explanation: '$\\mathcal{A}_{\\text{sphère}} = 4\\pi R^2$.' },
      { id: 'q7', question: 'Si un solide est agrandi de rapport $k = 3$, par combien est multipliée son aire ?', options: ['$3$', '$6$', '$9$', '$27$'], correctIndex: 2, explanation: '$k^2 = 3^2 = 9$.' },
      { id: 'q8', question: 'Si un solide est agrandi de rapport $k = 3$, par combien est multiplié son volume ?', options: ['$3$', '$9$', '$27$', '$81$'], correctIndex: 2, explanation: '$k^3 = 3^3 = 27$.' },
      { id: 'q9', question: 'Un cône a un volume de $80\\text{ cm}^3$. Coupé à mi-hauteur, quel est le volume du tronc ?', options: ['$40\\text{ cm}^3$', '$10\\text{ cm}^3$', '$70\\text{ cm}^3$', '$60\\text{ cm}^3$'], correctIndex: 2, explanation: 'Petit cône $= 80/8 = 10\\text{ cm}^3 \\implies$ tronc $= 80 - 10 = 70\\text{ cm}^3$.' },
      { id: 'q10', question: 'La section d’une pyramide à base carrée par un plan parallèle à sa base est :', options: ['Un triangle', 'Un carré réduit', 'Un disque', 'Un trapèze'], correctIndex: 1, explanation: 'Une réduction exacte de la base carrée.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Pyramide régulière', statement: 'Une pyramide régulière a une base carrée de côté $6\\text{ cm}$ et une hauteur $h = 10\\text{ cm}$. Calculer son volume.', solution: '$B = 6^2 = 36\\text{ cm}^2$, donc $V = \\frac{1}{3} \\times 36 \\times 10 = 120\\text{ cm}^3$.' },
      { id: 'ex2', title: 'Exercice 2 : Cône et génératrice', statement: 'Un cône a pour rayon $R = 6\\text{ cm}$ et hauteur $h = 8\\text{ cm}$. Calculer sa génératrice $g$, son aire latérale et son volume exacts.', solution: '$g = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$. $\\mathcal{A}_{\\text{lat}} = \\pi \\times 6 \\times 10 = 60\\pi\\text{ cm}^2$. $V = \\frac{1}{3}\\pi \\times 36 \\times 8 = 96\\pi\\text{ cm}^3$.' },
      { id: 'ex3', title: 'Exercice 3 : Section et tronc de pyramide (BFEM)', statement: 'On coupe la pyramide de l’exercice 1 ($V = 120\\text{ cm}^3$) par un plan parallèle à la base à $5\\text{ cm}$ du sommet. Calculer le rapport $k$, le volume de la petite pyramide et celui du tronc.', solution: '$k = \\frac{5}{10} = \\frac{1}{2}$. $V’ = (\\frac{1}{2})^3 \\times 120 = 15\\text{ cm}^3$. $V_{\\text{tronc}} = 120 - 15 = 105\\text{ cm}^3$.' },
      { id: 'ex4', title: 'Exercice 4 : Sphère et boule', statement: 'Calculer l’aire exacte et le volume exact d’une sphère/boule de rayon $R = 6\\text{ cm}$.', solution: '$\\mathcal{A} = 4\\pi \\times 6^2 = 144\\pi\\text{ cm}^2$. $V = \\frac{4}{3}\\pi \\times 6^3 = 288\\pi\\text{ cm}^3$.' },
      { id: 'ex5', title: 'Exercice 5 : Problème BFEM — Récipient conique en litres', statement: 'Un entonnoir conique a pour rayon $R = 10\\text{ cm}$ et hauteur $h = 30\\text{ cm}$. Calculer son volume en $\\text{cm}^3$ puis en litres (prendre $\\pi \\approx 3,14$).', solution: '$V = \\frac{1}{3} \\times 3,14 \\times 10^2 \\times 30 = 3\\,140\\text{ cm}^3 = 3,14\\text{ L}$.' }
    ],
    memo: [
      'Pyramide : $V = \\frac{1}{3} B h$ ; Cône : $V = \\frac{1}{3}\\pi R^2 h$, $g^2 = R^2 + h^2$, $\\mathcal{A}_{\\text{lat}} = \\pi R g$.',
      'Sphère : $\\mathcal{A} = 4\\pi R^2$ ; Boule : $V = \\frac{4}{3}\\pi R^3$.',
      'Réduction de rapport $k$ : longueurs $\\times k$, aires $\\times k^2$, volumes $\\times k^3$.',
      'Tronc : $V_{\\text{tronc}} = V_{\\text{grand}} - V_{\\text{petit}} = (1 - k^3) V_{\\text{grand}}$.'
    ],
    lexicon: [
      { term: 'Génératrice', def: 'Segment reliant le sommet d’un cône de révolution à un point du cercle de base.' },
      { term: 'Section plane', def: 'Figure obtenue en coupant un solide par un plan.' },
      { term: 'Tronc de cône / pyramide', def: 'Solide restant lorsqu’on retire la partie supérieure après une section parallèle à la base.' }
    ],
    flashcards: [
      { tag: 'Volume', front: 'Formule du volume d’une pyramide ou d’un cône ?', back: '$V = \\frac{1}{3} \\times \\text{Aire de base} \\times h$ (pour le cône : $\\frac{1}{3}\\pi R^2 h$).' },
      { tag: 'Sphère', front: 'Formules de l’aire d’une sphère et du volume d’une boule de rayon $R$ ?', back: 'Aire $= 4\\pi R^2$ ; Volume $= \\frac{4}{3}\\pi R^3$.' },
      { tag: 'Réduction', front: 'Si les longueurs sont multipliées par $k$, par quoi sont multipliées aires et volumes ?', back: 'Aires $\\times k^2$ et Volumes $\\times k^3$.' },
      { tag: 'Tronc', front: 'Comment calculer le volume d’un tronc de cône connaissant $V_{\\text{grand}}$ et $k$ ?', back: '$V_{\\text{tronc}} = V_{\\text{grand}} - k^3 V_{\\text{grand}} = (1 - k^3) V_{\\text{grand}}$.' },
      { tag: 'Cône', front: 'Quelle relation relie la génératrice $g$, le rayon $R$ et la hauteur $h$ d’un cône ?', back: '$g^2 = R^2 + h^2$ (théorème de Pythagore).' },
      { tag: 'Conversion', front: 'Combien de $\\text{cm}^3$ vaut $1\\text{ L}$ ?', back: '$1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$.' }
    ]
  })
];
