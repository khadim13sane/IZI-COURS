export const LESSONS_5EME_MATHS_PART2 = [
  {
    id: '5eme-maths-07-symetrie-centrale',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 7 : Symétrie centrale',
    title: 'Symétrie centrale',
    description: 'Symétrique d’un point par rapport à un point, construction au compas et à la règle, propriétés de conservation et centre de symétrie d’une figure.',
    duration: '12 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Symétrie centrale', 'Milieu', 'Centre de symétrie', 'Conservation'],
    objectives: [
      'Construire le symétrique d’un point, d’un segment, d’une droite et d’un cercle par rapport à un point O.',
      'Connaître et utiliser les propriétés de conservation de la symétrie centrale.',
      'Identifier le centre de symétrie d’une figure usuelle.'
    ],
    prerequisites: [
      'Savoir tracer une droite et reporter une longueur au compas.',
      'Connaître le milieu d’un segment et la symétrie axiale (6ème).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Symétrique d’un point par rapport à un point',
        diagram: 'centralSymmetry',
        paragraphs: [
          'Deux points A et A’ sont symétriques par rapport à un point O lorsque O est le milieu du segment [AA’].',
          'Cela correspond à un demi-tour (rotation de 180°) autour du centre O. Le symétrique du point O lui-même est O.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Construire A’, symétrique de A par rapport à O',
            body: '1. Tracer la demi-droite [AO). 2. À l’aide du compas (pointe en O, écartement OA), reporter la longueur OA de l’autre côté de O sur la demi-droite. 3. Marquer A’ et coder l’égalité OA = OA’.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Symétrique des figures simples et conservations',
        paragraphs: [
          'Pour tracer le symétrique d’un polygone (triangle, quadrilatère), on construit le symétrique de chacun de ses sommets par rapport à O, puis on les relie dans le même ordre.',
          'La symétrie centrale conserve les longueurs, l’alignement, les mesures d’angles et les aires. De plus, le symétrique d’une droite (d) par rapport à O est une droite (d’) parallèle à (d) !'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Propriétés fondamentales de la symétrie centrale',
            body: 'Le symétrique d’un segment [AB] est un segment [A’B’] parallèle et de même longueur. Le symétrique d’un cercle de centre I et de rayon r est un cercle de centre I’ (symétrique de I) et de même rayon r.'
          },
          {
            type: 'attention',
            title: 'Symétrie centrale vs symétrie axiale',
            body: 'En symétrie axiale, la droite symétrique coupe souvent l’axe, alors qu’en symétrie centrale, l’image d’une droite est toujours parallèle à la droite de départ.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Centre de symétrie d’une figure',
        paragraphs: [
          'Un point O est le centre de symétrie d’une figure F lorsque le symétrique de tout point de F par rapport à O appartient encore à la figure F.',
          'Par exemple, un segment a pour centre de symétrie son milieu ; un cercle a pour centre de symétrie son centre ; un parallélogramme a pour centre de symétrie le point d’intersection de ses diagonales.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Test rapide du demi-tour',
            body: 'Si tu fais tourner une figure d’un demi-tour autour d’un point O et qu’elle se superpose exactement à elle-même, alors O est son centre de symétrie. Un triangle équilatéral n’a pas de centre de symétrie !'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Dire que M’ est le symétrique de M par rapport à O signifie que :',
        options: ['M est le milieu de [OM’]', 'O est le milieu de [MM’]', 'OM = MM’', '(MM’) est perpendiculaire à O'],
        correctIndex: 1,
        explanation: 'Par définition, O est le milieu du segment [MM’].'
      },
      {
        id: 'q2',
        question: 'Quel est le symétrique d’une droite (d) par rapport à un point O extérieur à (d) ?',
        options: ['Une droite perpendiculaire à (d)', 'La droite (d) elle-même', 'Une droite (d’) parallèle à (d)', 'Un segment'],
        correctIndex: 2,
        explanation: 'La symétrie centrale transforme toute droite en une droite qui lui est parallèle.'
      },
      {
        id: 'q3',
        question: 'Si [A’B’] est le symétrique de [AB] par rapport à O et AB = 5,4 cm, combien mesure A’B’ ?',
        options: ['2,7 cm', '10,8 cm', '5,4 cm', 'On ne peut pas savoir'],
        correctIndex: 2,
        explanation: 'La symétrie centrale conserve les longueurs, donc A’B’ = AB = 5,4 cm.'
      },
      {
        id: 'q4',
        question: 'Laquelle de ces figures n’a pas de centre de symétrie ?',
        options: ['Un rectangle', 'Un cercle', 'Un triangle isocèle', 'Un losange'],
        correctIndex: 2,
        explanation: 'Un triangle (quelconque, isocèle ou équilatéral) ne possède jamais de centre de symétrie.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Construction et justification',
        statement: 'Tracer un segment [AB] de 6 cm et placer son milieu I. Placer un point O en dehors de (AB). Construire A’ et B’, symétriques de A et B par rapport à O.\n1) Quelle est la longueur de [A’B’] ?\n2) Que peut-on dire des droites (AB) et (A’B’) ?',
        solution: '1) La symétrie centrale conserve les longueurs, donc A’B’ = AB = 6 cm.\n2) L’image d’une droite par une symétrie centrale est une droite parallèle : (A’B’) // (AB).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Symétrique d’un angle',
        statement: 'Soit un angle ABC de mesure 48°. On construit son symétrique A’B’C’ par rapport à un point K. Quelle est la mesure de l’angle A’B’C’ ? Justifier.',
        solution: 'La symétrie centrale conserve les mesures d’angles. Donc l’angle A’B’C’ mesure également 48°.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Centre de symétrie',
        statement: 'Dessiner la lettre majuscule N, la lettre S et la lettre A. Lesquelles admettent un centre de symétrie ?',
        solution: 'Les lettres N et S admettent un centre de symétrie (au milieu de la lettre : un demi-tour les laisse inchangées). La lettre A possède un axe de symétrie vertical mais aucun centre de symétrie.'
      }
    ],
    memo: [
      'A’ symétrique de A par rapport à O ↔ O milieu de [AA’].',
      'La symétrie centrale conserve longueurs, alignement, angles et aires.',
      'L’image d’une droite est une droite parallèle.'
    ],
    lexicon: [
      { term: 'Symétrie centrale', def: 'Transformation géométrique correspondant à un demi-tour autour d’un point appelé centre.' },
      { term: 'Centre de symétrie', def: 'Point O tel que la figure est sa propre image par la symétrie de centre O.' }
    ]
  },
  {
    id: '5eme-maths-08-angles',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 8 : Angles',
    title: 'Les angles',
    description: 'Angles opposés par le sommet, angles complémentaires et supplémentaires, angles alternes-internes et correspondants formés par deux droites et une sécante.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Angles', 'Opposés par le sommet', 'Alternes-internes', 'Correspondants'],
    objectives: [
      'Reconnaître deux angles adjacents, complémentaires, supplémentaires ou opposés par le sommet.',
      'Identifier des angles alternes-internes et des angles correspondants.',
      'Calculer des mesures d’angles lorsque deux droites coupées par une sécante sont parallèles.',
      'Démontrer le parallélisme de deux droites à l’aide des angles.'
    ],
    prerequisites: [
      'Mesurer et tracer un angle au rapporteur.',
      'Connaître la définition de droites parallèles et sécantes.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Angles complémentaires, supplémentaires et opposés par le sommet',
        paragraphs: [
          'Deux angles sont complémentaires si la somme de leurs mesures vaut 90°. Ils sont supplémentaires si la somme de leurs mesures vaut 180°.',
          'Deux droites sécantes en un point O forment deux paires d’angles opposés par le sommet. Deux angles opposés par le sommet ont toujours la même mesure.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Calcul rapide',
            body: 'Un angle de 35° et un angle de 55° sont complémentaires (35 + 55 = 90°). Un angle de 115° et un angle de 65° sont supplémentaires (115 + 65 = 180°).'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Angles formés par deux droites et une sécante',
        diagram: 'parallelAngles',
        paragraphs: [
          'Soient deux droites (d1) et (d2) coupées par une droite sécante (Δ). Cette configuration définit 8 angles.',
          'Deux angles sont alternes-internes s’ils sont situés de part et d’autre de la sécante (Δ) et à l’intérieur de la bande formée par (d1) et (d2). Deux angles sont correspondants s’ils sont du même côté de (Δ), l’un à l’intérieur et l’autre à l’extérieur.'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Cas où les droites (d1) et (d2) sont parallèles',
            body: 'Si deux droites parallèles sont coupées par une sécante, alors : les angles alternes-internes ont la même mesure, et les angles correspondants ont la même mesure.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Réciproque : prouver que deux droites sont parallèles',
        paragraphs: [
          'On peut utiliser les angles pour démontrer que deux droites sont parallèles sans avoir besoin de vérifier les angles droits à l’équerre.',
          'Si deux droites coupées par une sécante forment des angles alternes-internes de même mesure (ou des angles correspondants de même mesure), alors ces deux droites sont parallèles.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Rédiger une démonstration de parallélisme',
            body: '1. Citer les deux angles et préciser leur position (alternes-internes ou correspondants). 2. Constater qu’ils ont la même mesure. 3. Conclure que les droites sont parallèles.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne confonds pas angles complémentaires (somme = 90°) et supplémentaires (somme = 180°).\n2) Des angles alternes-internes ne sont égaux QUE si les deux droites coupées par la sécante sont parallèles !'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Deux angles opposés par le sommet mesurent l’un 47° et l’autre x. Combien vaut x ?',
        options: ['43°', '133°', '47°', '90°'],
        correctIndex: 2,
        explanation: 'Deux angles opposés par le sommet ont toujours la même mesure : 47°.'
      },
      {
        id: 'q2',
        question: 'Quel est le supplément d’un angle de 62° ?',
        options: ['28°', '118°', '128°', '38°'],
        correctIndex: 1,
        explanation: 'Deux angles supplémentaires ont une somme de 180° : 180 - 62 = 118°.'
      },
      {
        id: 'q3',
        question: 'Deux droites parallèles sont coupées par une sécante. Un angle mesure 70°. Son angle alterne-interne mesure :',
        options: ['110°', '20°', '70°', '140°'],
        correctIndex: 2,
        explanation: 'Si les droites sont parallèles, les angles alternes-internes sont égaux : 70°.'
      },
      {
        id: 'q4',
        question: 'Deux angles complémentaires ont une somme égale à :',
        options: ['180°', '90°', '360°', '45°'],
        correctIndex: 1,
        explanation: 'Complémentaires = 90° ; supplémentaires = 180°.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Calculer avec des droites parallèles',
        statement: 'Deux droites parallèles (d1) et (d2) sont coupées par une sécante (Δ). Un angle a formé sur (d1) mesure 125°. Donner la mesure de son angle opposé par le sommet, de son angle supplémentaire adjacent, et de son angle correspondant sur (d2).',
        solution: '1) L’angle opposé par le sommet mesure 125°.\n2) L’angle supplémentaire adjacent mesure 180° - 125° = 55°.\n3) Comme (d1) // (d2), l’angle correspondant mesure 125°.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Prouver un parallélisme',
        statement: 'Sur une figure, une sécante coupe (AB) et (CD). Deux angles alternes-internes mesurent tous les deux 52°. Que peut-on dire des droites (AB) et (CD) ?',
        solution: 'Les deux angles sont alternes-internes et ont la même mesure (52°). D’après la propriété réciproque, les droites (AB) et (CD) sont parallèles.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Complémentaire et supplémentaire',
        statement: 'Un angle aigu mesure 38°. Calculer la mesure de son complémentaire et celle de son supplémentaire.',
        solution: 'Complémentaire : 90° - 38° = 52°.\nSupplémentaire : 180° - 38° = 142°.'
      }
    ],
    memo: [
      'Complémentaires : somme = 90°. Supplémentaires : somme = 180°.',
      'Angles opposés par le sommet → toujours égaux.',
      'Droites parallèles + sécante ↔ alternes-internes égaux ↔ correspondants égaux.'
    ],
    lexicon: [
      { term: 'Angles alternes-internes', def: 'Angles situés de part et d’autre de la sécante, entre les deux droites.' },
      { term: 'Angles correspondants', def: 'Angles situés du même côté de la sécante, l’un entre les droites et l’autre à l’extérieur.' }
    ]
  },
  {
    id: '5eme-maths-09-parallelogrammes',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 9 : Parallélogrammes',
    title: 'Les parallélogrammes',
    description: 'Définition du parallélogramme, propriétés sur les diagonales, les côtés et les angles, caractérisations pour démontrer qu’un quadrilatère est un parallélogramme et aire.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Parallélogramme', 'Diagonales', 'Côtés opposés', 'Aire'],
    objectives: [
      'Connaître et utiliser la définition et les propriétés d’un parallélogramme.',
      'Construire un parallélogramme à la règle et au compas.',
      'Démontrer qu’un quadrilatère est un parallélogramme.',
      'Calculer le périmètre et l’aire d’un parallélogramme.'
    ],
    prerequisites: [
      'Connaître la symétrie centrale et ses propriétés.',
      'Savoir tracer des droites parallèles.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Définition et propriétés du parallélogramme',
        diagram: 'polygonsSet',
        paragraphs: [
          'Un parallélogramme est un quadrilatère dont les côtés opposés sont parallèles deux à deux.',
          'Le point d’intersection des diagonales d’un parallélogramme est son centre de symétrie. On en déduit toutes ses propriétés par symétrie centrale.'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Propriétés d’un parallélogramme ABCD',
            body: '1) Ses diagonales [AC] et [BD] se coupent en leur milieu. 2) Ses côtés opposés ont la même longueur (AB = DC et AD = BC). 3) Ses angles opposés ont la même mesure, et deux angles consécutifs sont supplémentaires.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Comment démontrer qu’un quadrilatère est un parallélogramme',
        paragraphs: [
          'Pour prouver qu’un quadrilatère non croisé ABCD est un parallélogramme, il suffit de vérifier l’une des quatre propriétés caractéristiques ci-dessous.',
          'Attention à l’ordre des sommets dans le nom du parallélogramme : on tourne toujours autour de la figure (ABCD ou ADCB, jamais ABDC).'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Les 4 moyens de prouver un parallélogramme',
            body: '1. Ses côtés opposés sont parallèles deux à deux.\n2. Ses diagonales ont le même milieu.\n3. Ses côtés opposés ont la même longueur deux à deux.\n4. Deux côtés opposés sont à la fois parallèles et de même longueur.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Périmètre et aire du parallélogramme',
        paragraphs: [
          'Le périmètre d’un parallélogramme de côtés a et b vaut P = 2 × (a + b).',
          'L’aire d’un parallélogramme est égale au produit d’un côté (appelé base b) par la hauteur h correspondante (perpendiculaire à cette base).'
        ],
        formula: 'P = 2 × (a + b)   |   Aire = base × hauteur = b × h',
        callouts: [
          {
            type: 'exemple',
            title: 'Calcul d’aire',
            body: 'Un panneau en forme de parallélogramme a une base de 8 cm et une hauteur relative à cette base de 4,5 cm. Son aire vaut 8 × 4,5 = 36 cm².'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Pour calculer l’aire, ne multiplie JAMAIS deux côtés consécutifs : il faut multiplier une base par sa hauteur PERPENDICULAIRE !\n2) Attention à l’ordre des lettres : pour le parallélogramme ABCD, les diagonales sont [AC] et [BD], et non [AB] et [CD].'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Dans un parallélogramme ABCD, les diagonales [AC] et [BD] :',
        options: ['Sont perpendiculaires', 'Ont la même longueur', 'Se coupent en leur milieu', 'Sont parallèles'],
        correctIndex: 2,
        explanation: 'Dans tout parallélogramme, les diagonales se coupent en leur milieu (centre de symétrie).'
      },
      {
        id: 'q2',
        question: 'Dans un parallélogramme EFGH, l’angle E mesure 65°. Combien mesure l’angle F (consécutif) ?',
        options: ['65°', '25°', '115°', '130°'],
        correctIndex: 2,
        explanation: 'Deux angles consécutifs d’un parallélogramme sont supplémentaires : 180° - 65° = 115°.'
      },
      {
        id: 'q3',
        question: 'Quelle est l’aire d’un parallélogramme de base 12 cm et de hauteur 5 cm ?',
        options: ['34 cm²', '60 cm²', '30 cm²', '17 cm²'],
        correctIndex: 1,
        explanation: 'Aire = base × hauteur = 12 × 5 = 60 cm².'
      },
      {
        id: 'q4',
        question: 'Si dans un quadrilatère non croisé MNPQ, (MN) // (QP) et MN = QP, alors :',
        options: ['MNPQ est un rectangle', 'MNPQ est un losange', 'MNPQ est un parallélogramme', 'MNPQ est un trapèze rectangle'],
        correctIndex: 2,
        explanation: 'Deux côtés opposés parallèles et de même longueur suffisent pour prouver que MNPQ est un parallélogramme.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Démontrer avec les diagonales',
        statement: 'Soit un segment [AC] de milieu O. On trace une droite passant par O et on place sur elle deux points B et D de part et d’autre de O tels que OB = OD = 4 cm. Quelle est la nature du quadrilatère ABCD ?',
        solution: 'O est le milieu de [AC] par hypothèse. O est aussi le milieu de [BD] car B, O, D sont alignés dans cet ordre et OB = OD. Les diagonales [AC] et [BD] ont le même milieu, donc ABCD est un parallélogramme.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Calculer les angles',
        statement: 'RSTU est un parallélogramme tel que l’angle R mesure 112°. Calculer les mesures des trois autres angles S, T et U.',
        solution: 'Les angles opposés ont même mesure : T = R = 112°.\nLes angles consécutifs sont supplémentaires : S = 180° - 112° = 68°, et U = S = 68°.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Aire et hauteur',
        statement: 'Un parallélogramme a pour aire 42 cm² et une de ses bases mesure 7 cm. Quelle est la hauteur relative à cette base ?',
        solution: 'Aire = b × h, donc h = Aire / b = 42 / 7 = 6 cm.'
      }
    ],
    memo: [
      'Centre de symétrie = intersection des diagonales.',
      'Diagonales de même milieu ↔ parallélogramme.',
      'Côtés opposés parallèles et égaux ; angles opposés égaux ; angles consécutifs supplémentaires.',
      'Aire = base × hauteur.'
    ],
    lexicon: [
      { term: 'Parallélogramme', def: 'Quadrilatère dont les côtés opposés sont parallèles deux à deux.' },
      { term: 'Angles consécutifs', def: 'Deux angles qui se suivent le long d’un même côté d’un polygone.' }
    ]
  },
  {
    id: '5eme-maths-10-triangles',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 10 : Triangles',
    title: 'Les triangles',
    description: 'Somme des angles d’un triangle, inégalité triangulaire, droites remarquables (médiatrices, hauteurs, médianes, bissectrices) et aire du triangle.',
    duration: '12 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Triangles', 'Inégalité triangulaire', 'Médiatrice', 'Cercle circonscrit'],
    objectives: [
      'Utiliser la somme des angles d’un triangle (180°) et les propriétés des triangles particuliers.',
      'Vérifier si trois longueurs permettent de construire un triangle (inégalité triangulaire).',
      'Tracer les médiatrices (cercle circonscrit) et les hauteurs d’un triangle.',
      'Calculer l’aire d’un triangle.'
    ],
    prerequisites: [
      'Utiliser le compas, l’équerre et le rapporteur.',
      'Connaître la définition de la médiatrice d’un segment.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Somme des angles et triangles particuliers',
        paragraphs: [
          'Dans tout triangle, la somme des mesures des trois angles est toujours égale à 180°.',
          'Cette propriété permet de calculer un angle manquant ou de retrouver les angles des triangles particuliers : dans un triangle rectangle, les deux angles aigus sont complémentaires ; dans un triangle équilatéral, chaque angle mesure 60° ; dans un triangle isocèle, les deux angles à la base sont égaux.'
        ],
        formula: 'mes(A) + mes(B) + mes(C) = 180°',
        callouts: [
          {
            type: 'exemple',
            title: 'Triangle isocèle en A',
            body: 'Si un triangle ABC est isocèle en A avec mes(A) = 40°, alors mes(B) = mes(C) = (180° - 40°) / 2 = 70°.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Inégalité triangulaire',
        paragraphs: [
          'Dans un triangle, la longueur de chaque côté est toujours inférieure à la somme des longueurs des deux autres côtés.',
          'Pour vérifier rapidement si un triangle de côtés a, b, c existe, il suffit de vérifier que le plus grand côté est strictement inférieur à la somme des deux autres. En cas d’égalité, les trois points sont alignés !'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Peut-on construire un triangle de côtés 4 cm, 5 cm et 10 cm ?',
            body: 'Le plus grand côté vaut 10 cm. La somme des deux autres vaut 4 + 5 = 9 cm. Comme 10 > 9, la construction est impossible !'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Droites remarquables et aire du triangle',
        diagram: 'triangleLines',
        paragraphs: [
          'Les trois médiatrices des côtés d’un triangle sont concourantes en un point O qui est à égale distance des trois sommets : O est le centre du cercle circonscrit au triangle.',
          'Une hauteur est une droite passant par un sommet et perpendiculaire au côté opposé ; les trois hauteurs sont concourantes à l’orthocentre. Une médiane relie un sommet au milieu du côté opposé. Une bissectrice partage un angle en deux angles égaux.'
        ],
        formula: 'Aire(triangle) = (base × hauteur) / 2',
        callouts: [
          {
            type: 'attention',
            title: 'Hauteur extérieure',
            body: 'Si un triangle possède un angle obtus, deux de ses hauteurs tombent à l’extérieur du triangle : il faut prolonger le côté opposé pour tracer l’angle droit à l’équerre.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Dans un triangle ABC, mes(A) = 55° et mes(B) = 75°. Combien mesure l’angle C ?',
        options: ['60°', '50°', '40°', '130°'],
        correctIndex: 1,
        explanation: '180° - (55° + 75°) = 180° - 130° = 50°.'
      },
      {
        id: 'q2',
        question: 'Avec quelles longueurs peut-on construire un triangle ?',
        options: ['3 cm ; 4 cm ; 8 cm', '5 cm ; 5 cm ; 10 cm', '4 cm ; 6 cm ; 9 cm', '2 cm ; 3 cm ; 6 cm'],
        correctIndex: 2,
        explanation: 'Seul 4 + 6 = 10 > 9 respecte strictement l’inégalité triangulaire (pour 5, 5, 10 les points sont alignés).'
      },
      {
        id: 'q3',
        question: 'Quel point de concours est le centre du cercle circonscrit à un triangle ?',
        options: ['Le point de concours des hauteurs', 'Le point de concours des médiatrices', 'Le point de concours des médianes', 'Un sommet du triangle'],
        correctIndex: 1,
        explanation: 'Les médiatrices se coupent au centre du cercle circonscrit (équidistant des 3 sommets).'
      },
      {
        id: 'q4',
        question: 'Un triangle a une base de 10 cm et une hauteur de 6 cm. Son aire vaut :',
        options: ['60 cm²', '16 cm²', '30 cm²', '20 cm²'],
        correctIndex: 2,
        explanation: 'Aire = (10 × 6) / 2 = 30 cm².'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Calculer des angles',
        statement: '1) Un triangle MNP est rectangle en M et mes(N) = 34°. Calculer mes(P).\n2) Un triangle EFG est isocèle en E et mes(F) = 52°. Calculer mes(G) et mes(E).',
        solution: '1) mes(P) = 90° - 34° = 56°.\n2) Les angles à la base sont égaux : mes(G) = mes(F) = 52°. Donc mes(E) = 180° - (52° + 52°) = 76°.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Inégalité triangulaire',
        statement: 'On donne AB = 7 cm, BC = 4 cm et AC = 3 cm. Les points A, B, C forment-ils un triangle ? Justifier.',
        solution: 'Le plus grand côté est AB = 7 cm. La somme des deux autres vaut BC + AC = 4 + 3 = 7 cm. Comme AB = BC + AC, les trois points sont alignés (C appartient au segment [AB]) : ce n’est pas un vrai triangle.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Cercle circonscrit',
        statement: 'Tracer un triangle ABC avec AB = 6 cm, AC = 5 cm et BC = 7 cm. Construire deux médiatrices de ses côtés, noter O leur intersection et tracer le cercle circonscrit.',
        solution: 'On trace le triangle au compas. On trace les médiatrices de [AB] et [BC] au compas. Leur intersection O est équidistante de A, B et C : le cercle de centre O et de rayon OA passe exactement par A, B et C.'
      }
    ],
    memo: [
      'Somme des angles d’un triangle = 180°.',
      'Inégalité triangulaire : plus grand côté < somme des deux autres.',
      'Médiatrices → centre du cercle circonscrit.',
      'Aire = (base × hauteur) / 2.'
    ],
    lexicon: [
      { term: 'Médiatrice', def: 'Droite perpendiculaire à un segment passant par son milieu.' },
      { term: 'Cercle circonscrit', def: 'Cercle passant par les trois sommets d’un triangle.' },
      { term: 'Hauteur', def: 'Droite passant par un sommet et perpendiculaire au côté opposé.' }
    ]
  },
  {
    id: '5eme-maths-11-autres-quadrilateres',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 11 : Quadrilatères particuliers et trapèze',
    title: 'Les autres quadrilatères',
    description: 'Rectangle, losange, carré (comme parallélogrammes particuliers) et trapèze : propriétés des diagonales, axes de symétrie, reconnaissances et aires.',
    duration: '10 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Rectangle', 'Losange', 'Carré', 'Trapèze'],
    objectives: [
      'Reconnaître un rectangle, un losange, un carré et un trapèze grâce à leurs propriétés.',
      'Démontrer qu’un parallélogramme est un rectangle, un losange ou un carré.',
      'Calculer le périmètre et l’aire d’un losange et d’un trapèze.'
    ],
    prerequisites: [
      'Connaître les propriétés du parallélogramme.',
      'Savoir calculer l’aire d’un rectangle et d’un carré.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Du parallélogramme au rectangle, au losange et au carré',
        diagram: 'polygonsSet',
        paragraphs: [
          'Le rectangle, le losange et le carré sont des parallélogrammes particuliers : ils possèdent donc toutes les propriétés du parallélogramme (diagonales de même milieu, côtés opposés parallèles et égaux) plus des propriétés supplémentaires.',
          'Le carré est à la fois un rectangle et un losange.'
        ],
        table: {
          headers: ['Figure', 'Côtés', 'Angles', 'Diagonales'],
          rows: [
            ['Rectangle', 'Opposés égaux', '4 angles droits', 'Même milieu et même longueur'],
            ['Losange', '4 côtés égaux', 'Opposés égaux', 'Même milieu et perpendiculaires'],
            ['Carré', '4 côtés égaux', '4 angles droits', 'Même milieu, même longueur et perpendiculaires']
          ]
        },
        callouts: [
          {
            type: 'methode',
            title: 'Comment passer du parallélogramme au rectangle ou au losange',
            body: 'Un parallélogramme qui a un angle droit OU des diagonales de même longueur est un rectangle. Un parallélogramme qui a deux côtés consécutifs égaux OU des diagonales perpendiculaires est un losange.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Le trapèze et ses cas particuliers',
        paragraphs: [
          'Un trapèze est un quadrilatère qui possède au moins deux côtés parallèles appelés bases (la grande base B et la petite base b).',
          'Si un trapèze a un angle droit (donc deux angles droits consécutifs), c’est un trapèze rectangle. Si ses deux côtés non parallèles ont la même longueur, c’est un trapèze isocèle.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Le trapèze quelconque n’est pas un parallélogramme',
            body: 'Dans un trapèze, seule une paire de côtés opposés est parallèle ; ses diagonales ne se coupent donc pas en leur milieu (sauf s’il est aussi un parallélogramme).'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Aires du losange et du trapèze',
        paragraphs: [
          'L’aire d’un losange de diagonales D et d vaut (D × d) / 2.',
          'L’aire d’un trapèze de grande base B, de petite base b et de hauteur h vaut ((B + b) × h) / 2.'
        ],
        formula: 'Aire(losange) = (D × d) / 2   |   Aire(trapèze) = ((B + b) × h) / 2',
        callouts: [
          {
            type: 'exemple',
            title: 'Parcelle en forme de trapèze à Louga',
            body: 'Une parcelle trapézoïdale a des bases de 30 m et 20 m, et une hauteur de 16 m. Aire = ((30 + 20) × 16) / 2 = (50 × 16) / 2 = 400 m².'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Un parallélogramme dont les diagonales sont perpendiculaires est obligatoirement :',
        options: ['Un rectangle', 'Un carré', 'Un losange', 'Un trapèze isocèle'],
        correctIndex: 2,
        explanation: 'Diagonales de même milieu + perpendiculaires = losange (il ne serait carré que si elles avaient aussi la même longueur).'
      },
      {
        id: 'q2',
        question: 'Quelle est l’aire d’un losange dont les diagonales mesurent 8 cm et 5 cm ?',
        options: ['40 cm²', '20 cm²', '13 cm²', '26 cm²'],
        correctIndex: 1,
        explanation: 'Aire = (8 × 5) / 2 = 20 cm².'
      },
      {
        id: 'q3',
        question: 'Quelle est l’aire d’un trapèze de bases 10 cm et 6 cm, et de hauteur 4 cm ?',
        options: ['32 cm²', '64 cm²', '24 cm²', '20 cm²'],
        correctIndex: 0,
        explanation: 'Aire = ((10 + 6) × 4) / 2 = (16 × 4) / 2 = 32 cm².'
      },
      {
        id: 'q4',
        question: 'Combien d’axes de symétrie possède un rectangle non carré ?',
        options: ['4', '2', '1', '0'],
        correctIndex: 1,
        explanation: 'Un rectangle possède 2 axes de symétrie (les médiatrices de ses côtés). Seul le carré en a 4.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Identifier un quadrilatère',
        statement: 'ABCD est un parallélogramme tel que AC = BD = 7 cm et AB = BC = 4,95 cm (environ). Quelle est la nature exacte de ABCD ? Justifier avec les propriétés.',
        solution: '1) ABCD est un parallélogramme dont les diagonales ont la même longueur (AC = BD) : c’est donc un rectangle.\n2) De plus, deux côtés consécutifs sont égaux (AB = BC) : c’est donc un losange.\nUn quadrilatère qui est à la fois rectangle et losange est un carré.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Aire d’un cerf-volant losange',
        statement: 'Un cerf-volant en forme de losange a des baguettes diagonales de longueurs 60 cm et 45 cm. Quelle est sa surface en cm² ?',
        solution: 'Aire = (60 × 45) / 2 = 2 700 / 2 = 1 350 cm².'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Aire d’un trapèze',
        statement: 'Un trapèze rectangle a une petite base b = 5 cm, une grande base B = 9 cm et une hauteur h = 4 cm. Calculer son aire.',
        solution: 'Aire = ((9 + 5) × 4) / 2 = (14 × 4) / 2 = 28 cm².'
      }
    ],
    memo: [
      'Rectangle : parallélogramme + 1 angle droit (ou diagonales égales).',
      'Losange : parallélogramme + 2 côtés consécutifs égaux (ou diagonales perpendiculaires).',
      'Carré : à la fois rectangle et losange.',
      'Aire(losange) = (D × d) / 2 ; Aire(trapèze) = ((B + b) × h) / 2.'
    ],
    lexicon: [
      { term: 'Trapèze', def: 'Quadrilatère possédant deux côtés opposés parallèles appelés bases.' },
      { term: 'Losange', def: 'Quadrilatère ayant ses quatre côtés de même longueur.' }
    ]
  },
  {
    id: '5eme-maths-12-geometrie-espace',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 12 : Géométrie dans l’espace',
    title: 'La géométrie dans l’espace',
    description: 'Prisme droit et cylindre de révolution : description (bases, faces latérales, arêtes), patron, aire latérale, aire totale et volume.',
    duration: '7 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Prisme droit', 'Cylindre', 'Patron', 'Aire latérale', 'Volume'],
    objectives: [
      'Décrire un prisme droit et un cylindre de révolution, et reconnaître leur patron.',
      'Calculer l’aire latérale et l’aire totale d’un prisme droit ou d’un cylindre.',
      'Calculer le volume d’un prisme droit et d’un cylindre de révolution (avec conversions d’unités).'
    ],
    prerequisites: [
      'Calculer le périmètre et l’aire d’un triangle, d’un parallélogramme et d’un disque.',
      'Convertir des unités de volume et de capacité (1 dm³ = 1 L).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Prisme droit et cylindre de révolution',
        diagram: 'solids3d',
        paragraphs: [
          'Un prisme droit est un solide qui possède deux bases polygonales parallèles et superposables, et des faces latérales qui sont toutes des rectangles perpendiculaires aux bases.',
          'Un cylindre de révolution possède deux bases qui sont des disques parallèles de même rayon R, et une surface latérale courbe qui, une fois déroulée à plat dans un patron, forme un rectangle de longueur 2πR et de largeur h (hauteur).'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Prismes droits particuliers',
            body: 'Le pavé droit (parallélépipède rectangle) est un prisme droit à bases rectangulaires. Le cube est un prisme droit dont toutes les faces sont des carrés.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Aire latérale et aire totale',
        paragraphs: [
          'Pour un prisme droit comme pour un cylindre, la surface latérale se déroule en un grand rectangle dont une dimension est le périmètre de la base P_base et l’autre est la hauteur h du solide.',
          'L’aire totale s’obtient en ajoutant les aires des deux bases à l’aire latérale.'
        ],
        formula: 'A_latérale = P_base × h   |   A_totale = A_latérale + 2 × A_base',
        callouts: [
          {
            type: 'exemple',
            title: 'Aire latérale d’une boîte cylindrique',
            body: 'Pour un cylindre de rayon R = 5 cm et hauteur h = 10 cm (avec π ≈ 3,14) : P_base = 2 × π × 5 = 10π ≈ 31,4 cm. Aire latérale ≈ 31,4 × 10 = 314 cm².'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Volume du prisme droit et du cylindre',
        paragraphs: [
          'Le volume de tout prisme droit et de tout cylindre de révolution est donné par une formule unique : on multiplie l’aire de la base par la hauteur.',
          'Rappel des conversions utiles : 1 m³ = 1 000 dm³ = 1 000 L, et 1 dm³ = 1 L = 1 000 cm³.'
        ],
        formula: 'Volume = A_base × h   (pour le cylindre : V = π × R^2 × h)',
        callouts: [
          {
            type: 'attention',
            title: 'Ne pas confondre aire et périmètre',
            body: 'Pour l’aire latérale, on utilise le PÉRIMÈTRE de la base (× h). Pour le volume, on utilise l’AIRE de la base (× h).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quelle est la forme des faces latérales d’un prisme droit ?',
        options: ['Des triangles', 'Des rectangles', 'Des disques', 'Des trapèzes'],
        correctIndex: 1,
        explanation: 'Les faces latérales d’un prisme droit sont toujours des rectangles.'
      },
      {
        id: 'q2',
        question: 'Un prisme droit a une base triangulaire d’aire 15 cm² et une hauteur de 8 cm. Son volume vaut :',
        options: ['60 cm³', '120 cm³', '23 cm³', '240 cm³'],
        correctIndex: 1,
        explanation: 'V = Aire de la base × hauteur = 15 × 8 = 120 cm³.'
      },
      {
        id: 'q3',
        question: 'Combien de litres contient un récipient de volume 2,5 dm³ ?',
        options: ['25 L', '250 L', '2,5 L', '0,25 L'],
        correctIndex: 2,
        explanation: '1 dm³ = 1 L, donc 2,5 dm³ = 2,5 L.'
      },
      {
        id: 'q4',
        question: 'Dans le patron d’un cylindre de rayon R et de hauteur h, la longueur du rectangle latéral vaut :',
        options: ['π × R^2', '2 × π × R', 'π × R', '4 × R'],
        correctIndex: 1,
        explanation: 'La longueur du rectangle s’enroule autour du disque de base : elle est égale au périmètre 2πR.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Prisme droit à base triangulaire',
        statement: 'Un prisme droit a pour base un triangle rectangle dont les côtés de l’angle droit mesurent 3 cm et 4 cm (hypoténuse 5 cm). Sa hauteur est h = 10 cm.\n1) Calculer le périmètre et l’aire de la base.\n2) Calculer l’aire latérale et le volume du prisme.',
        solution: '1) P_base = 3 + 4 + 5 = 12 cm. A_base = (3 × 4) / 2 = 6 cm².\n2) A_latérale = 12 × 10 = 120 cm². Volume = 6 × 10 = 60 cm³.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Réservoir cylindrique',
        statement: 'Un fût cylindrique a un rayon R = 0,4 m et une hauteur h = 1 m. Calculer son volume en m³ puis en litres (prendre π ≈ 3,14).',
        solution: 'A_base = π × R^2 ≈ 3,14 × 0,4^2 = 3,14 × 0,16 = 0,5024 m².\nVolume = 0,5024 × 1 = 0,5024 m³.\nComme 1 m³ = 1 000 L, le fût contient 0,5024 × 1 000 = 502,4 L.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Aire latérale d’un cylindre',
        statement: 'On veut recouvrir de papier la surface latérale d’une boîte cylindrique de diamètre 8 cm et de hauteur 12 cm (π ≈ 3,14). Quelle aire de papier faut-il ?',
        solution: 'Diamètre = 8 cm, donc P_base = π × d ≈ 3,14 × 8 = 25,12 cm.\nA_latérale = 25,12 × 12 = 301,44 cm².'
      }
    ],
    memo: [
      'Prisme droit : 2 bases polygonales identiques + faces latérales rectangulaires.',
      'Cylindre : 2 bases disques de rayon R + rectangle déroulé de longueur 2πR.',
      'Aire latérale = Périmètre de base × hauteur.',
      'Volume = Aire de base × hauteur (1 dm³ = 1 L).'
    ],
    lexicon: [
      { term: 'Prisme droit', def: 'Solide à deux bases polygonales parallèles et superposables reliées par des faces rectangulaires.' },
      { term: 'Patron', def: 'Figure plane qui, après découpage et pliage, permet de reconstituer un solide sans chevauchement.' }
    ]
  }
];
