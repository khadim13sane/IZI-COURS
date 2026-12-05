export const LESSONS_4EME_MATHS_PART2 = [
  {
    id: '4eme-maths-07-distances',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 7 : Distances',
    title: 'Distances',
    description: 'Distance d’un point à une droite, distance entre deux droites parallèles, positions relatives d’une droite et d’un cercle (tangente, sécante, extérieure) et régionnement par une médiatrice.',
    duration: '7 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Distance point-droite', 'Tangente', 'Cercle', 'Médiatrice'],
    objectives: [
      'Définir et mesurer la distance d’un point A à une droite (d) via le projeté orthogonal H.',
      'Déterminer la position relative d’une droite et d’un cercle en comparant la distance au rayon.',
      'Construire la tangente à un cercle en un point donné.'
    ],
    prerequisites: ['Savoir tracer une perpendiculaire et un cercle.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Distance d’un point à une droite et entre deux parallèles',
        paragraphs: [
          'Soit (d) une droite et A un point extérieur à (d). Pour aller de A à la droite (d), le chemin le plus court est toujours perpendiculaire à (d) : si H est le pied de la perpendiculaire à (d) passant par A, alors pour tout autre point M de (d), AH < AM. La longueur AH est appelée la distance du point A à la droite (d).',
          'De même, la distance entre deux droites parallèles (d1) et (d2) est la longueur constante d’un segment perpendiculaire aux deux droites (comme l’écartement entre deux rails parallèles).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Positions relatives d’une droite (d) et d’un cercle C(O ; r)',
        paragraphs: [
          'Pour connaître sans hésitation le nombre de points d’intersection entre une droite (d) et un cercle C(O ; r), on compare la distance d du centre O à la droite (d) avec le rayon r du cercle.'
        ],
        table: {
          headers: ['Condition (d = distance de O à (d))', 'Position relative', 'Nombre de points communs'],
          rows: [
            ['d < r', 'La droite est sécante au cercle', '2 points distincts'],
            ['d = r', 'La droite est tangente au cercle (en H)', '1 seul point (perpendiculaire au rayon [OH])'],
            ['d > r', 'La droite est extérieure au cercle', '0 point commun']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Médiatrice, régionnement du plan et erreurs à éviter',
        paragraphs: [
          'La médiatrice (Δ) d’un segment [AB] partage le plan en deux demi-plans : tout point M situé du côté de A est strictement plus proche de A que de B (MA < MB), tout point sur (Δ) vérifie MA = MB, et tout point du côté de B vérifie MB < MA.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) La distance d’un point à une droite n’est pas une longueur oblique quelconque : c’est obligatoirement la longueur PERPENDICULAIRE AH.\n2) Pour tracer la tangente en un point T du cercle, trace d’abord le rayon [OT], puis la perpendiculaire à (OT) passant par T.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Un cercle a pour rayon r = 5 cm. La distance du centre O à une droite (d) est d = 5 cm. La droite (d) est :', options: ['Extérieure', 'Sécante', 'Tangente au cercle', 'Diamètre'], correctIndex: 2, explanation: 'Si d = r, la droite touche le cercle en un seul point : elle est tangente.' },
      { id: 'q2', question: 'Si (d) est tangente au cercle de centre O en T, quel angle forment (OT) et (d) ?', options: ['45°', '90° (perpendiculaires)', '60°', '180°'], correctIndex: 1, explanation: 'La tangente en T est perpendiculaire au rayon [OT].' },
      { id: 'q3', question: 'Si r = 4 cm et d = 6 cm, combien de points communs ont la droite et le cercle ?', options: ['0', '1', '2', 'Une infinité'], correctIndex: 0, explanation: 'd > r → la droite est extérieure au cercle (0 point commun).' },
      { id: 'q4', question: 'Quel point de (d) est le plus proche d’un point A extérieur à (d) ?', options: ['N’importe quel point', 'Le pied H de la perpendiculaire menée de A à (d)', 'Un point à 10 cm', 'Le milieu'], correctIndex: 1, explanation: 'La distance minimale est la longueur perpendiculaire AH.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Position droite / cercle', statement: 'Soit C(O ; 3,5 cm). Préciser la position de (d) si la distance de O à (d) vaut : a) 2 cm ; b) 3,5 cm ; c) 4,2 cm.', solution: 'a) sécante ; b) tangente ; c) extérieure.' },
      { id: 'ex2', title: 'Exercice 2 : Construire une tangente', statement: 'Décrire la méthode pour tracer la tangente au cercle C(O ; 4 cm) passant par un point A du cercle.', solution: 'Tracer le rayon [OA], puis tracer avec l’équerre la perpendiculaire à (OA) passant par A.' },
      { id: 'ex3', title: 'Exercice 3 : Régionnement', statement: 'On donne AB = 6 cm et M vérifie MA < MB. De quel côté de la médiatrice de [AB] se trouve M ?', solution: 'Dans le demi-plan contenant le point A.' }
    ],
    memo: ['Distance point-droite = longueur perpendiculaire AH.', 'd < r (sécante), d = r (tangente ⊥ au rayon), d > r (extérieure).'],
    lexicon: [
      { term: 'Tangente à un cercle', def: 'Droite qui touche un cercle en un seul point et qui est perpendiculaire au rayon passant par ce point.' }
    ]
  },
  {
    id: '4eme-maths-08-droites-des-milieux',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 8 : Droites des milieux',
    title: 'Droites des milieux',
    description: 'Théorèmes de la droite des milieux dans un triangle (parallélisme et moitié de la longueur du troisième côté) et réciproque pour démontrer qu’un point est un milieu.',
    duration: '5 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Droite des milieux', 'Triangle', 'Parallélisme', 'Milieu'],
    objectives: [
      'Appliquer le théorème direct des milieux pour prouver un parallélisme et calculer une longueur.',
      'Appliquer la réciproque pour prouver qu’un point est le milieu d’un côté.'
    ],
    prerequisites: ['Connaître les propriétés du parallélogramme et des triangles.'],
    diagram: 'midlineTriangle',
    sections: [
      {
        id: 'sec-1',
        title: '1. Théorème direct (parallélisme et longueur)',
        paragraphs: [
          'Dans un triangle ABC, si I est le milieu de [AB] et J est le milieu de [AC], alors : 1) la droite (IJ) est parallèle à (BC) ; 2) la longueur IJ vaut la moitié de BC (IJ = BC / 2).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Théorème réciproque (prouver un milieu)',
        paragraphs: [
          'Dans un triangle ABC, si une droite passe par le milieu I d’un côté [AB] et est parallèle à un deuxième côté (BC), alors elle coupe le troisième côté [AC] en son milieu J.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Application au quadrilatère (théorème de Varignon)',
        paragraphs: [
          'En reliant les milieux consécutifs des quatre côtés d’un quadrilatère quelconque, on obtient toujours un parallélogramme grâce à la droite des milieux !'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Dans ABC, I milieu de [AB], J milieu de [AC] et BC = 12 cm. Que vaut IJ ?', options: ['24 cm', '12 cm', '6 cm', '4 cm'], correctIndex: 2, explanation: 'IJ = BC / 2 = 12 / 2 = 6 cm.' },
      { id: 'q2', question: 'Si I est milieu de [AB], J milieu de [AC], alors les droites (IJ) et (BC) sont :', options: ['Perpendiculaires', 'Parallèles', 'Confondues', 'Sécantes'], correctIndex: 1, explanation: 'La droite joignant les milieux de deux côtés est parallèle au troisième côté.' },
      { id: 'q3', question: 'Dans MNP, K est le milieu de [MN] et la parallèle à (NP) passant par K coupe [MP] en L. Alors :', options: ['L est le milieu de [MP]', 'KL = NP', 'L = M', 'K = P'], correctIndex: 0, explanation: 'D’après le théorème réciproque, L est le milieu de [MP].' },
      { id: 'q4', question: 'Si IJ = 4,5 cm (avec I, J milieux de [AB] et [AC]), combien vaut BC ?', options: ['2,25 cm', '9 cm', '4,5 cm', '13,5 cm'], correctIndex: 1, explanation: 'BC = 2 × IJ = 9 cm.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calcul et parallélisme', statement: 'ABC est un triangle tel que BC = 9 cm. M et N sont les milieux respectifs de [AB] et [AC]. Que vaut MN et que dire de (MN) et (BC) ?', solution: '(MN) // (BC) et MN = 9 / 2 = 4,5 cm.' },
      { id: 'ex2', title: 'Exercice 2 : Réciproque', statement: 'EFG est un triangle, I est le milieu de [EF]. La parallèle à (FG) passant par I coupe [EG] en J. Prouver que J est le milieu de [EG].', solution: 'Dans le triangle EFG, I est le milieu de [EF] et (IJ) // (FG) avec J ∈ [EG]. D’après la réciproque de la droite des milieux, J est le milieu de [EG].' },
      { id: 'ex3', title: 'Exercice 3 : Triangle des milieux', statement: 'On relie les trois milieux I, J, K des côtés d’un triangle de périmètre 24 cm. Quel est le périmètre de IJK ?', solution: 'Chaque côté de IJK vaut la moitié du côté parallèle : P(IJK) = 24 / 2 = 12 cm.' }
    ],
    memo: ['I milieu de [AB] et J milieu de [AC] → (IJ) // (BC) et IJ = BC / 2.', 'I milieu de [AB] et (IJ) // (BC) → J milieu de [AC].'],
    lexicon: [
      { term: 'Droite des milieux', def: 'Droite qui passe par les milieux de deux côtés d’un triangle.' }
    ]
  },
  {
    id: '4eme-maths-09-droites-remarquables',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 9 : Droites remarquables',
    title: 'Droites remarquables dans un triangle ; bissectrices et médianes',
    description: 'Bissectrice d’un angle (caractérisation d’équidistance) et cercle inscrit dans un triangle ; médianes et centre de gravité G (situé aux 2/3 depuis le sommet) ; synthèse avec médiatrices et hauteurs.',
    duration: '7 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Bissectrice', 'Cercle inscrit', 'Médiane', 'Centre de gravité'],
    objectives: [
      'Construire les bissectrices d’un triangle et tracer le cercle inscrit.',
      'Construire les médianes et placer le centre de gravité G (AG = 2/3 AA’).',
      'Distinguer les 4 droites remarquables d’un triangle et leurs points de concours.'
    ],
    prerequisites: ['Connaître médiatrices et hauteurs vues en 5ème.'],
    diagram: 'triangleLines',
    sections: [
      {
        id: 'sec-1',
        title: '1. Bissectrices et cercle inscrit',
        paragraphs: [
          'Tout point de la bissectrice d’un angle est équidistant des deux côtés de cet angle.',
          'Les trois bissectrices des angles d’un triangle sont concourantes en un point I équidistant des trois côtés : I est le centre du cercle inscrit dans le triangle (tangent aux trois côtés).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Médianes et centre de gravité',
        paragraphs: [
          'Une médiane joint un sommet au milieu du côté opposé. Les trois médianes sont concourantes en un point G appelé centre de gravité du triangle.',
          'G est situé sur chaque médiane [AA’] aux deux tiers en partant du sommet : AG = (2/3) AA’ (et GA’ = (1/3) AA’).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Tableau de synthèse des 4 droites remarquables',
        table: {
          headers: ['Droite', 'Définition', 'Point de concours'],
          rows: [
            ['Médiatrice', '⊥ au côté en son milieu', 'Centre du cercle circonscrit'],
            ['Hauteur', 'Passe par un sommet et ⊥ au côté opposé', 'Orthocentre'],
            ['Bissectrice', 'Partage l’angle en deux angles égaux', 'Centre du cercle inscrit'],
            ['Médiane', 'Joint un sommet au milieu du côté opposé', 'Centre de gravité G (aux 2/3)']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel point de concours est le centre du cercle inscrit dans un triangle ?', options: ['L’orthocentre', 'Le point de concours des bissectrices', 'Le centre de gravité', 'Le point de concours des médiatrices'], correctIndex: 1, explanation: 'Les bissectrices se coupent au centre du cercle inscrit (tangent aux 3 côtés).' },
      { id: 'q2', question: 'Dans ABC, la médiane [AA’] mesure 9 cm. Quelle est la longueur AG jusqu’au centre de gravité G ?', options: ['3 cm', '4,5 cm', '6 cm', '9 cm'], correctIndex: 2, explanation: 'AG = (2/3) × 9 = 6 cm.' },
      { id: 'q3', question: 'Une médiane partage un triangle en deux triangles :', options: ['Équilatéraux', 'De même aire', 'Rectangles', 'Isocèles'], correctIndex: 1, explanation: 'Même base (moitié du côté) et même hauteur → même aire !' },
      { id: 'q4', question: 'Tout point de la bissectrice d’un angle xOy est à égale distance :', options: ['De O et de x', 'Des deux côtés [Ox) et [Oy)', 'Du milieu', 'D’un cercle quelconque'], correctIndex: 1, explanation: 'C’est la propriété caractéristique d’équidistance de la bissectrice.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Centre de gravité', statement: 'Dans un triangle MNP, G est le centre de gravité et I est le milieu de [NP]. Sachant que GI = 2,5 cm, calculer MG et MI.', solution: 'GI = (1/3) MI → MI = 3 × 2,5 = 7,5 cm, et MG = 2 × 2,5 = 5 cm.' },
      { id: 'ex2', title: 'Exercice 2 : Cercle inscrit', statement: 'Comment tracer avec précision le rayon du cercle inscrit de centre I dans un triangle ABC ?', solution: 'Tracer au compas deux bissectrices pour obtenir I, puis abaisser la perpendiculaire IH de I sur [AB] : le rayon est IH.' },
      { id: 'ex3', title: 'Exercice 3 : Triangle isocèle', statement: 'Dans un triangle ABC isocèle en A, que dire de la médiane issue de A ?', solution: 'Elle est aussi hauteur, médiatrice de [BC] et bissectrice de l’angle A.' }
    ],
    memo: ['Bissectrices → centre du cercle inscrit.', 'Médianes → centre de gravité G (AG = 2/3 AA’).'],
    lexicon: [
      { term: 'Cercle inscrit', def: 'Cercle intérieur à un triangle et tangent à ses trois côtés.' }
    ]
  },
  {
    id: '4eme-maths-10-triangle-rectangle',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 10 : Triangle rectangle',
    title: 'Triangle rectangle',
    description: 'Cercle circonscrit au triangle rectangle (diamètre = hypoténuse), théorème de Pythagore et réciproque pour démontrer qu’un triangle est rectangle.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Pythagore', 'Triangle rectangle', 'Cercle circonscrit', 'Hypoténuse'],
    objectives: [
      'Utiliser la propriété de l’angle droit inscrit dans un demi-cercle et la médiane relative à l’hypoténuse.',
      'Calculer une longueur dans un triangle rectangle avec le théorème de Pythagore.',
      'Démontrer qu’un triangle est rectangle (ou non) avec la réciproque de Pythagore.'
    ],
    prerequisites: ['Connaître la définition d’un triangle rectangle et le carré d’un nombre.'],
    diagram: 'pythagorasTriangle',
    sections: [
      {
        id: 'sec-1',
        title: '1. Triangle rectangle et cercle circonscrit',
        paragraphs: [
          'Si ABC est rectangle en A, alors le centre de son cercle circonscrit est le milieu O de l’hypoténuse [BC], et la médiane [OA] mesure la moitié de l’hypoténuse (OA = BC / 2).',
          'Réciproquement, si un point A appartient au cercle de diamètre [BC] (A ≠ B, C), alors le triangle ABC est rectangle en A.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Théorème de Pythagore',
        paragraphs: [
          'Dans tout triangle ABC rectangle en A, le carré de la longueur de l’hypoténuse [BC] est égal à la somme des carrés des longueurs des deux autres côtés : BC² = AB² + AC².'
        ],
        formula: 'BC² = AB² + AC²'
      },
      {
        id: 'sec-3',
        title: '3. Réciproque du théorème de Pythagore',
        paragraphs: [
          'Si dans un triangle ABC, le carré du plus grand côté est égal à la somme des carrés des deux autres côtés (BC² = AB² + AC²), alors ce triangle est rectangle en A. Sinon, il n’est pas rectangle.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Soit EFG rectangle en E avec EF = 6 cm et EG = 8 cm. Combien mesure l’hypoténuse FG ?', options: ['14 cm', '10 cm', '100 cm', '7 cm'], correctIndex: 1, explanation: 'FG² = 6² + 8² = 36 + 64 = 100 → FG = 10 cm.' },
      { id: 'q2', question: 'Un triangle a pour côtés 5 cm, 12 cm et 13 cm. Est-il rectangle ?', options: ['Oui, car 13² = 5² + 12²', 'Non', 'Seulement isocèle', 'On ne peut pas savoir'], correctIndex: 0, explanation: '13² = 169 et 5² + 12² = 25 + 144 = 169 : il est rectangle.' },
      { id: 'q3', question: 'Si M est un point d’un cercle de diamètre [AB], alors le triangle MAB est :', options: ['Équilatéral', 'Rectangle en M', 'Isocèle en M', 'Obtusangle'], correctIndex: 1, explanation: 'Tout triangle inscrit dans un cercle ayant un côté pour diamètre est rectangle.' },
      { id: 'q4', question: 'Dans ABC rectangle en A, BC = 13 cm et AB = 5 cm. Que vaut AC² ?', options: ['144', '194', '8', '64'], correctIndex: 0, explanation: 'AC² = BC² - AB² = 169 - 25 = 144 (donc AC = 12 cm).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer un côté de l’angle droit', statement: 'MNP est rectangle en M avec NP = 15 cm et MN = 9 cm. Calculer MP.', solution: 'MP² = NP² - MN² = 225 - 81 = 144 → MP = 12 cm.' },
      { id: 'ex2', title: 'Exercice 2 : Tester un angle droit', statement: 'Un menuisier vérifie une équerre de côtés 16 cm, 30 cm et 34 cm. L’angle est-il droit ?', solution: '34² = 1 156 ; 16² + 30² = 256 + 900 = 1 156. Oui, par la réciproque de Pythagore, l’équerre a bien un angle droit.' },
      { id: 'ex3', title: 'Exercice 3 : Médiane et hypoténuse', statement: 'ABC est rectangle en A et BC = 11 cm. Calculer la longueur de la médiane issue de A.', solution: 'La médiane relative à l’hypoténuse vaut BC / 2 = 5,5 cm.' }
    ],
    memo: ['Pythagore : BC² = AB² + AC² (si rectangle en A).', 'Triangle inscrit dans un cercle de diamètre [BC] → rectangle en A.'],
    lexicon: [
      { term: 'Hypoténuse', def: 'Côté opposé à l’angle droit dans un triangle rectangle (c’est le plus grand côté).' }
    ]
  },
  {
    id: '4eme-maths-11-translations-vecteurs',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 11 : Translations et vecteurs',
    title: 'Translations et vecteurs',
    description: 'Notion de translation, définition du vecteur (direction, sens, longueur), égalité de vecteurs et parallélogramme, relation de Chasles et milieu d’un segment.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Vecteurs', 'Translation', 'Chasles', 'Parallélogramme'],
    objectives: [
      'Construire l’image d’une figure par une translation donnée.',
      'Caractériser un vecteur par sa direction, son sens et sa longueur.',
      'Utiliser l’égalité vectorielle vect(AB) = vect(CD) ↔ ABDC parallélogramme et la relation de Chasles.'
    ],
    prerequisites: ['Connaître les propriétés du parallélogramme (5ème).'],
    diagram: 'vectorTranslation',
    sections: [
      {
        id: 'sec-1',
        title: '1. Translation et vecteur',
        paragraphs: [
          'Glisser une figure sans la tourner ni la déformer en allant de A vers B s’appelle la translation de vecteur vect(AB).',
          'Un vecteur non nul vect(AB) est défini par trois caractéristiques : sa direction (la droite (AB)), son sens (de A vers B) et sa longueur (la distance AB).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Égalité de vecteurs et parallélogramme',
        paragraphs: [
          'Deux vecteurs vect(AB) et vect(CD) sont égaux lorsqu’ils ont la même direction, le même sens et la même longueur.',
          'Propriété fondamentale : vect(AB) = vect(CD) équivaut à dire que ABDC est un parallélogramme (éventuellement aplati). En particulier, I est le milieu de [AB] ↔ vect(AI) = vect(IB).'
        ],
        formula: 'vect(AB) = vect(CD)  ↔  ABDC parallélogramme   |   vect(AB) + vect(BC) = vect(AC)'
      },
      {
        id: 'sec-3',
        title: '3. Somme de vecteurs : relation de Chasles',
        paragraphs: [
          'Enchaîner la translation de vecteur vect(AB) puis celle de vecteur vect(BC) donne la translation de vecteur vect(AC) : vect(AB) + vect(BC) = vect(AC) (relation de Chasles).',
          'Le vecteur nul vect(0) = vect(AA) vérifie vect(AB) + vect(BA) = vect(0) (vecteurs opposés).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Si vect(MN) = vect(PQ), quel quadrilatère est un parallélogramme ?', options: ['MNPQ', 'MNQP', 'MPNQ', 'MQNP'], correctIndex: 1, explanation: 'vect(MN) = vect(PQ) ↔ MNQP est un parallélogramme (attention à l’ordre des sommets !).' },
      { id: 'q2', question: 'D’après la relation de Chasles, à quoi est égal vect(EF) + vect(FG) ?', options: ['vect(GE)', 'vect(EG)', 'vect(0)', 'vect(FE)'], correctIndex: 1, explanation: 'vect(EF) + vect(FG) = vect(EG).' },
      { id: 'q3', question: 'Dire que K est le milieu de [AB] équivaut à :', options: ['vect(AK) = vect(BK)', 'vect(AK) = vect(KB)', 'vect(AB) = vect(AK)', 'AK + BK = 0'], correctIndex: 1, explanation: 'De A vers K puis de K vers B : même direction, même sens, même longueur.' },
      { id: 'q4', question: 'La translation conserve :', options: ['Uniquement les couleurs', 'Les longueurs, les angles, le parallélisme et les aires', 'Rien', 'Seulement les longueurs'], correctIndex: 1, explanation: 'Comme les symétries, la translation est une isométrie qui conserve toutes les mesures.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Relation de Chasles', statement: 'Simplifier : a) vect(AB) + vect(BC) + vect(CD) ; b) vect(MN) + vect(NM).', solution: 'a) vect(AD) ; b) vect(MM) = vect(0).' },
      { id: 'ex2', title: 'Exercice 2 : Démontrer un parallélogramme', statement: 'Soit ABCD un parallélogramme et E le point tel que vect(BE) = vect(AB). Montrer que BECD est un parallélogramme.', solution: 'ABCD parallélogramme → vect(AB) = vect(DC). Comme vect(BE) = vect(AB), on a vect(BE) = vect(DC), donc BECD est un parallélogramme.' },
      { id: 'ex3', title: 'Exercice 3 : Image par translation', statement: 'Construire un triangle ABC et son image A’B’C’ par la translation de vecteur vect(AB). Que remarque-t-on pour A’ ?', solution: 'A’ = B (car vect(AA’) = vect(AB)), et B, C’ forment des parallélogrammes avec B, C.' }
    ],
    memo: ['Vecteur = direction + sens + longueur.', 'vect(AB) = vect(CD) ↔ ABDC parallélogramme.', 'Chasles : vect(AB) + vect(BC) = vect(AC).'],
    lexicon: [
      { term: 'Relation de Chasles', def: 'Propriété fondamentale d’addition des vecteurs : vect(AB) + vect(BC) = vect(AC).' }
    ]
  },
  {
    id: '4eme-maths-12-rotations-polygones',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 12 : Rotations et polygones réguliers',
    title: 'Rotations et polygones réguliers',
    description: 'Définition et construction par rotation (centre, angle, sens), propriétés de conservation, et étude des polygones réguliers (triangle équilatéral, carré, hexagone, octogone) inscrits dans un cercle.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Rotation', 'Polygone régulier', 'Hexagone', 'Angle au centre'],
    objectives: [
      'Construire l’image d’un point et d’une figure par une rotation (centre O, angle α, sens).',
      'Reconnaître et construire un polygone régulier à n côtés (angle au centre = 360° / n).',
      'Construire au compas un hexagone régulier et un octogone régulier.'
    ],
    prerequisites: ['Utiliser le rapporteur et le compas ; connaître les triangles et carrés.'],
    diagram: 'polygonsSet',
    sections: [
      {
        id: 'sec-1',
        title: '1. La rotation dans le plan',
        paragraphs: [
          'Faire tourner un point M autour d’un centre O d’un angle α dans un sens donné (sens direct/anti-horaire ou sens horaire) donne son image M’ telle que : OM’ = OM et l’angle MOM’ mesure α.',
          'La rotation conserve les longueurs, les angles, l’alignement et les aires.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Polygones réguliers inscrits dans un cercle',
        paragraphs: [
          'Un polygone régulier a tous ses côtés de même longueur et tous ses angles égaux. Il est toujours inscriptible dans un cercle de centre O, et l’angle au centre interceptant chaque côté vaut 360° / n.'
        ],
        table: {
          headers: ['Polygone régulier', 'Nombre de côtés n', 'Angle au centre (360° / n)'],
          rows: [
            ['Triangle équilatéral', '3', '120°'],
            ['Carré', '4', '90°'],
            ['Pentagone régulier', '5', '72°'],
            ['Hexagone régulier', '6', '60° (côté = rayon R !)'],
            ['Octogone régulier', '8', '45°']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Construction rapide de l’hexagone régulier',
        paragraphs: [
          'Puisque l’angle au centre vaut 60°, chaque secteur forme un triangle équilatéral : le côté de l’hexagone régulier est égal au rayon R du cercle ! On reporte donc 6 fois le rayon au compas sur le cercle.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel est l’angle au centre d’un hexagone régulier (6 côtés) ?', options: ['45°', '60°', '72°', '90°'], correctIndex: 1, explanation: '360° / 6 = 60°.' },
      { id: 'q2', question: 'Quel est l’angle au centre d’un pentagone régulier (5 côtés) ?', options: ['60°', '72°', '90°', '108°'], correctIndex: 1, explanation: '360° / 5 = 72°.' },
      { id: 'q3', question: 'Dans un hexagone régulier inscrit dans un cercle de rayon 5 cm, combien mesure chaque côté ?', options: ['2,5 cm', '5 cm', '10 cm', '6 cm'], correctIndex: 1, explanation: 'Le côté de l’hexagone régulier est égal au rayon du cercle : 5 cm.' },
      { id: 'q4', question: 'Si M’ est l’image de M par la rotation de centre O et d’angle 90°, alors :', options: ['OM’ = OM et MOM’ = 90°', 'O est le milieu de [MM’]', 'MM’ = 90°', 'OM’ = 2 OM'], correctIndex: 0, explanation: 'La rotation conserve la distance au centre O et tourne de l’angle donné.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Angle au centre', statement: 'Calculer l’angle au centre d’un décagone régulier (10 côtés).', solution: '360° / 10 = 36°.' },
      { id: 'ex2', title: 'Exercice 2 : Construire un octogone régulier', statement: 'Expliquer comment construire un octogone régulier à partir d’un carré inscrit dans un cercle.', solution: 'Tracer deux diamètres perpendiculaires (sommets du carré), puis tracer les bissectrices des quatre angles droits au centre (45°).' },
      { id: 'ex3', title: 'Exercice 3 : Rotation d’un segment', statement: 'Un segment [AB] de 4 cm a pour image [A’B’] par une rotation de 60°. Combien mesure A’B’ ?', solution: '4 cm, car la rotation conserve les longueurs.' }
    ],
    memo: ['Rotation(O, α) : OM’ = OM et angle MOM’ = α.', 'Polygone régulier à n côtés : angle au centre = 360° / n.'],
    lexicon: [
      { term: 'Polygone régulier', def: 'Polygone ayant tous ses côtés égaux et tous ses angles égaux, inscrit dans un cercle.' }
    ]
  },
  {
    id: '4eme-maths-13-projection-orthogonale',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 13 : Projection orthogonale',
    title: 'Projection orthogonale dans le plan',
    description: 'Projeté orthogonal d’un point et d’un segment sur une droite, propriétés de conservation du milieu et du parallélisme, et application au repérage.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Projection orthogonale', 'Milieu', 'Perpendicularité'],
    objectives: [
      'Construire le projeté orthogonal d’un point M sur une droite (d).',
      'Déterminer l’image d’un segment par projection orthogonale et vérifier que M’N’ ≤ MN.',
      'Utiliser la conservation du milieu par projection orthogonale.'
    ],
    prerequisites: ['Savoir tracer une perpendiculaire à l’équerre et connaître la droite des milieux.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Définition du projeté orthogonal',
        paragraphs: [
          'Soit (d) une droite. Le projeté orthogonal d’un point M sur (d) est le point M’ d’intersection de (d) avec la perpendiculaire à (d) passant par M.',
          'Si M appartient déjà à (d), son projeté orthogonal est lui-même : M’ = M.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Projeté orthogonal d’un segment et longueurs',
        paragraphs: [
          'Le projeté orthogonal d’un segment [AB] sur (d) est le segment [A’B’] (ou un point unique si (AB) ⊥ (d)).',
          'Sa longueur vérifie toujours A’B’ ≤ AB (égalité lorsque (AB) // (d)).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Conservation du milieu',
        paragraphs: [
          'Si I est le milieu du segment [AB], alors son projeté orthogonal I’ sur (d) est le milieu du segment projeté [A’B’].'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Où se trouve le projeté orthogonal d’un point P appartenant à la droite (d) ?', options: ['À 1 cm de P', 'En P lui-même', 'Sur l’axe vertical', 'Il n’existe pas'], correctIndex: 1, explanation: 'Tout point de (d) est son propre projeté orthogonal sur (d).' },
      { id: 'q2', question: 'Quand le projeté orthogonal d’un segment [AB] sur (d) est-il réduit à un seul point ?', options: ['Quand (AB) // (d)', 'Quand (AB) ⊥ (d)', 'Quand AB = 5 cm', 'Jamais'], correctIndex: 1, explanation: 'Si (AB) est perpendiculaire à (d), A et B se projettent au même point.' },
      { id: 'q3', question: 'Si A’ et B’ sont les projetés orthogonaux de A et B sur (d), quelle comparaison est toujours vraie ?', options: ['A’B’ > AB', 'A’B’ ≤ AB', 'A’B’ = 2 AB', 'A’B’ = AB + 1'], correctIndex: 1, explanation: 'La projection orthogonale ne peut jamais agrandir la longueur d’un segment.' },
      { id: 'q4', question: 'Le projeté orthogonal du milieu de [AB] est :', options: ['Le milieu du segment projeté [A’B’]', 'Un point extérieur', 'Toujours A’', 'Toujours B’'], correctIndex: 0, explanation: 'La projection orthogonale conserve les milieux.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Triangle rectangle et projection', statement: 'ABC est rectangle en A. Quel est le projeté orthogonal de C sur (AB) ? Quel est celui de B sur (AC) ?', solution: 'Comme (AC) ⊥ (AB), le projeté orthogonal de C sur (AB) est A. De même, celui de B sur (AC) est A.' },
      { id: 'ex2', title: 'Exercice 2 : Milieu projeté', statement: 'On projette un segment [AB] de milieu I sur une droite (d) parallèlement aux perpendiculaires. On obtient A’B’ = 8 cm. Que vaut A’I’ ?', solution: 'I’ est le milieu de [A’B’], donc A’I’ = 8 / 2 = 4 cm.' },
      { id: 'ex3', title: 'Exercice 3 : Comparer les longueurs', statement: 'Si [AB] mesure 7 cm et forme un angle de 40° avec (d), son projeté [A’B’] peut-il mesurer 7,5 cm ?', solution: 'Non, car A’B’ ≤ AB = 7 cm.' }
    ],
    memo: ['Projeté orthogonal de M sur (d) = pied de la perpendiculaire.', 'A’B’ ≤ AB ; le milieu d’un segment se projette au milieu du segment projeté.'],
    lexicon: [
      { term: 'Projeté orthogonal', def: 'Pied de la perpendiculaire abaissée d’un point sur une droite.' }
    ]
  },
  {
    id: '4eme-maths-14-geometrie-espace',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 14 : Géométrie dans l’espace',
    title: 'Géométrie dans l’espace',
    description: 'Positions relatives de droites et plans dans l’espace (orthogonalité, parallélisme), représentation en perspective cavalière, pyramide et cône de révolution (patron, aire, volume).',
    duration: '12 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Pyramide', 'Cône de révolution', 'Perspective cavalière', 'Volume'],
    objectives: [
      'Décrire les positions relatives de droites et de plans dans l’espace.',
      'Représenter des solides en perspective cavalière et reconnaître le patron d’une pyramide ou d’un cône.',
      'Calculer le volume d’une pyramide et d’un cône de révolution : V = (1/3) × A_base × h.'
    ],
    prerequisites: ['Connaître le prisme droit, le cylindre et l’aire d’un disque (5ème).'],
    diagram: 'solids3d',
    sections: [
      {
        id: 'sec-1',
        title: '1. Droites et plans dans l’espace',
        paragraphs: [
          'Deux droites de l’espace peuvent être coplanaires (sécantes ou parallèles dans un même plan) ou non coplanaires (ni sécantes, ni parallèles).',
          'Une droite est perpendiculaire à un plan en un point H si elle est perpendiculaire à deux droites sécantes de ce plan passant par H.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Pyramide et cône de révolution',
        paragraphs: [
          'Une pyramide a pour base un polygone et pour faces latérales des triangles ayant un sommet commun S (l’apex). La hauteur h est la distance orthogonale de S au plan de la base.',
          'Un cône de révolution est engendré par la rotation d’un triangle rectangle autour d’un côté de l’angle droit : sa base est un disque de rayon R et sa génératrice g vérifie g² = R² + h².'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Volume de la pyramide et du cône',
        formula: 'V = (1/3) × A_base × h   |   Cône : V = (1/3) × π × R² × h',
        paragraphs: [
          'Le volume d’une pyramide ou d’un cône est égal au tiers du produit de l’aire de sa base par sa hauteur h.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Une pyramide a une base carrée de côté 6 cm et une hauteur de 10 cm. Quel est son volume ?', options: ['360 cm³', '120 cm³', '60 cm³', '180 cm³'], correctIndex: 1, explanation: 'A_base = 6² = 36 cm². V = (1/3) × 36 × 10 = 120 cm³.' },
      { id: 'q2', question: 'Quelle est la forme des faces latérales d’une pyramide ?', options: ['Des rectangles', 'Des triangles', 'Des carrés', 'Des disques'], correctIndex: 1, explanation: 'Toutes les faces latérales d’une pyramide sont des triangles se rejoignant au sommet.' },
      { id: 'q3', question: 'Dans un cône de rayon R = 3 cm et de hauteur h = 4 cm, combien mesure la génératrice g ?', options: ['7 cm', '5 cm', '12 cm', '25 cm'], correctIndex: 1, explanation: 'Par Pythagore : g² = R² + h² = 9 + 16 = 25 → g = 5 cm.' },
      { id: 'q4', question: 'Un cône a une base d’aire 18 cm² et une hauteur de 5 cm. Son volume vaut :', options: ['90 cm³', '30 cm³', '45 cm³', '15 cm³'], correctIndex: 1, explanation: 'V = (1/3) × 18 × 5 = 30 cm³.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Volume d’une pyramide', statement: 'Une pyramide régulière a une base rectangulaire de 5 cm sur 4 cm et une hauteur h = 9 cm. Calculer son volume.', solution: 'A_base = 5 × 4 = 20 cm². V = (1/3) × 20 × 9 = 60 cm³.' },
      { id: 'ex2', title: 'Exercice 2 : Volume d’un cône', statement: 'Un cornet conique a un rayon R = 3 cm et une hauteur h = 7 cm (prendre π ≈ 3,14). Calculer son volume arrondi au cm³.', solution: 'V = (1/3) × 3,14 × 3² × 7 = 3,14 × 3 × 7 ≈ 65,94 cm³ (≈ 66 cm³).' },
      { id: 'ex3', title: 'Exercice 3 : Génératrice du cône', statement: 'Un cône a une génératrice de 13 cm et un rayon de 5 cm. Calculer sa hauteur h.', solution: 'h² = g² - R² = 169 - 25 = 144 → h = 12 cm.' }
    ],
    memo: ['Pyramide : base polygonale + faces triangulaires.', 'Cône : base disque R, hauteur h, génératrice g (g² = R² + h²).', 'Volume = (1/3) × A_base × h.'],
    lexicon: [
      { term: 'Génératrice (cône)', def: 'Segment reliant le sommet du cône à un point du cercle de base.' }
    ]
  }
];
