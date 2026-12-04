export const LESSONS_2NDE_MATHS_PART1 = [
  {
    id: '2nde-maths-01-calcul-vectoriel',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'S',
    title: 'Calcul vectoriel',
    subtitle: 'Consolidation sur les vecteurs, combinaisons linéaires, colinéarité et barycentre de 2 ou 3 points.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser la relation de Chasles, la multiplication d’un vecteur par un réel et les combinaisons linéaires',
      'Démontrer un alignement ou un parallélisme par la colinéarité de deux vecteurs',
      'Définir et construire le barycentre de deux ou trois points pondérés'
    ],
    memo: [
      'Relation de Chasles : vec(AB) + vec(BC) = vec(AC).',
      'u et v colinéaires <=> il existe un réel k tel que v = k·u (ou u = vec(0)).',
      'G = bar{(A, α), (B, β)} (avec α + β ≠ 0) <=> α·vec(GA) + β·vec(GB) = vec(0) <=> vec(AG) = (β / (α + β))·vec(AB).'
    ],
    sections: [
      {
        title: '1. Opérations et combinaisons linéaires',
        body: [
          'Un vecteur non nul est caractérisé par sa direction, son sens et sa norme. Pour tout point A, B, C du plan, la relation de Chasles donne vec(AB) + vec(BC) = vec(AC).',
          'Multiplier un vecteur u par un réel k donne k·u : même direction, même sens si k > 0, sens contraire si k < 0, et norme |k|·||u||. Deux vecteurs u et v sont colinéaires s’il existe un réel k tel que v = k·u (ou u = k·v). Une combinaison linéaire de u et v s’écrit a·u + b·v.'
        ],
        table: {
          headers: ['Propriété géométrique', 'Traduction vectorielle'],
          rows: [
            ['I milieu de [AB]', 'vec(IA) + vec(IB) = vec(0) ou vec(AI) = (1/2)·vec(AB)'],
            ['A, B, C alignés', 'vec(AB) et vec(AC) sont colinéaires'],
            ['(AB) // (CD)', 'vec(AB) et vec(CD) sont colinéaires'],
            ['ABCD parallélogramme', 'vec(AB) = vec(DC)']
          ]
        }
      },
      {
        title: '2. Barycentre de deux ou trois points pondérés',
        body: [
          'Soient (A, α) et (B, β) deux points pondérés tels que α + β ≠ 0. Il existe un unique point G appelé barycentre tel que α·vec(GA) + β·vec(GB) = vec(0). Pour tout point M du plan, on a la propriété fondamentale de réduction : α·vec(MA) + β·vec(MB) = (α + β)·vec(MG).',
          'En particulier, pour M = A, on obtient vec(AG) = [β / (α + β)]·vec(AB), ce qui permet de placer G sur la droite (AB). Si α = β ≠ 0, G est l’isobarycentre (milieu de [AB]).'
        ]
      },
      {
        title: '3. Barycentre de trois points et associativité',
        body: [
          'Pour trois points pondérés (A, α), (B, β), (C, γ) avec α + β + γ ≠ 0, le barycentre G vérifie α·vec(GA) + β·vec(GB) + γ·vec(GC) = vec(0). Si α = β = γ ≠ 0, G est le centre de gravité du triangle ABC.',
          'Propriété d’associativité : si α + β ≠ 0 et K = bar{(A, α), (B, β)}, alors G = bar{(K, α + β), (C, γ)}, ce qui facilite grandement la démonstration de droites concourantes.'
        ],
        callout: {
          type: 'tip',
          title: 'Astuce de réduction',
          text: 'Dès que vous voyez une somme pondérée du type 2·vec(MA) + 3·vec(MB), pensez à introduire le barycentre G de (A, 2) et (B, 3) pour la réduire immédiatement en 5·vec(MG) !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-01-1',
        title: 'Exercice 1 : Placer un barycentre',
        prompt: 'Soit G = bar{(A, 2), (B, 3)}. Exprimez vec(AG) en fonction de vec(AB).',
        solution: 'La somme des coefficients est 2 + 3 = 5 ≠ 0. D’après la formule, vec(AG) = (3 / 5)·vec(AB).'
      },
      {
        id: 'ex-2nde-maths-01-2',
        title: 'Exercice 2 : Ensemble de points',
        prompt: 'Déterminez l’ensemble des points M du plan tels que ||2·vec(MA) + 3·vec(MB)|| = 10, où G = bar{(A, 2), (B, 3)}.',
        solution: '2·vec(MA) + 3·vec(MB) = 5·vec(MG). Donc ||5·vec(MG)|| = 10 <=> 5·MG = 10 <=> MG = 2. L’ensemble est le cercle de centre G et de rayon 2.'
      },
      {
        id: 'ex-2nde-maths-01-3',
        title: 'Exercice 3 : Démontrer un alignement',
        prompt: 'Dans un triangle ABC, I est le milieu de [AB] et D vérifie vec(AD) = (1/3)·vec(AC). Soit E tel que vec(BE) = (1/2)·vec(BC). Montrez que I, D, E sont alignés si vec(AE) s’exprime simplement... Vérifiez plutôt pour G = bar{(A, 2), (B, 2), (C, 1)} : montrez que G appartient à (CI).',
        solution: 'Par associativité, comme I = bar{(A, 2), (B, 2)}, on a G = bar{(I, 4), (C, 1)}. Donc G appartient à la droite (CI).'
      }
    ],
    quiz: [
      {
        question: 'À quelle condition le barycentre de (A, α) et (B, β) existe-t-il ?',
        options: ['α = β', 'α + β ≠ 0', 'α·β > 0', 'α − β ≠ 0'],
        correctIndex: 1,
        explanation: 'La somme des coefficients doit être non nulle.'
      },
      {
        question: 'Si G = bar{(A, 1), (B, 4)}, que vaut vec(AG) ?',
        options: ['(1/5)·vec(AB)', '(4/5)·vec(AB)', '(1/4)·vec(AB)', '5·vec(AB)'],
        correctIndex: 1,
        explanation: 'vec(AG) = [β / (α + β)]·vec(AB) = (4/5)·vec(AB).'
      },
      {
        question: 'Que vaut α·vec(MA) + β·vec(MB) + γ·vec(MC) si G est le barycentre des trois points ?',
        options: ['vec(0)', '(α + β + γ)·vec(MG)', 'vec(MG)', '(α + β + γ)·vec(AB)'],
        correctIndex: 1,
        explanation: 'C’est la propriété fondamentale de réduction vectorielle.'
      },
      {
        question: 'Que représente l’isobarycentre de trois points non alignés A, B, C ?',
        options: ['L’orthocentre', 'Le centre de gravité du triangle ABC', 'Le centre du cercle inscrit', 'Le milieu de [AB]'],
        correctIndex: 1,
        explanation: 'Quand α = β = γ ≠ 0, le barycentre est le centre de gravité du triangle.'
      }
    ],
    lexicon: [
      { term: 'Colinéarité', definition: 'Propriété de deux vecteurs ayant la même direction (v = k·u).' },
      { term: 'Combinaison linéaire', definition: 'Somme de vecteurs multipliés par des réels : a·u + b·v.' },
      { term: 'Barycentre', definition: 'Point d’équilibre de points affectés de coefficients dont la somme est non nulle.' },
      { term: 'Associativité', definition: 'Possibilité de remplacer plusieurs points par leur barycentre partiel affecté de la somme de leurs masses.' }
    ]
  },
  {
    id: '2nde-maths-02-reperage-cartesien',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'L & S',
    title: 'Repérage cartésien',
    subtitle: 'Base et repère du plan, coordonnées, critère de colinéarité (déterminant) et équations de droites.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Exprimer les coordonnées d’un vecteur dans une base (i, j) et calculer une distance en repère orthonormé',
      'Utiliser le déterminant det(u, v) = xy\' − x\'y = 0 pour tester la colinéarité',
      'Déterminer l’équation cartésienne ax + by + c = 0 ou réduite y = mx + p d’une droite'
    ],
    memo: [
      'Critère de colinéarité de u(x ; y) et v(x\' ; y\') : det(u, v) = x·y\' − x\'·y = 0.',
      'Équation cartésienne d’une droite : ax + by + c = 0 -> vecteur directeur u(−b ; a).',
      'En repère orthonormé : ||u|| = sqrt(x² + y²) et AB = sqrt((xB − xA)² + (yB − yA)²).'
    ],
    sections: [
      {
        title: '1. Base, repère et coordonnées',
        body: [
          'Deux vecteurs non colinéaires (i, j) forment une base du plan : tout vecteur u s’écrit de façon unique u = x·i + y·j, où (x ; y) sont ses coordonnées. Un repère (O ; i, j) associe à chaque point M ses coordonnées (x ; y) telles que vec(OM) = x·i + y·j.',
          'Pour deux points A(xA ; yA) et B(xB ; yB), le vecteur vec(AB) a pour coordonnées (xB − xA ; yB − yA) et le milieu I de [AB] a pour coordonnées ((xA + xB)/2 ; (yA + yB)/2).'
        ]
      },
      {
        title: '2. Déterminant et colinéarité',
        body: [
          'Dans une base (i, j), le déterminant de u(x ; y) et v(x\' ; y\') est le réel det(u, v) = x·y\' − x\'·y. Les vecteurs u et v sont colinéaires si et seulement si det(u, v) = 0.',
          'Cette formule simple remplace avantageusement la recherche du coefficient k pour montrer que trois points sont alignés ou que deux droites sont parallèles.'
        ],
        table: {
          headers: ['Forme d’équation de droite', 'Vecteur directeur', 'Condition de parallélisme'],
          rows: [
            ['Cartésienne : ax + by + c = 0', 'u(−b ; a)', 'ab\' − a\'b = 0'],
            ['Réduite (non verticale) : y = mx + p', 'u(1 ; m)', 'Même coefficient directeur m = m\''],
            ['Droite verticale : x = k', 'j(0 ; 1)', 'x = k et x = k\'']
          ]
        }
      },
      {
        title: '3. Équations cartésiennes et paramétriques d’une droite',
        body: [
          'Une droite passant par A(xA ; yA) et dirigée par u(α ; β) est l’ensemble des points M(x ; y) tels que det(vec(AM), u) = 0, soit β(x − xA) − α(y − yA) = 0, qui se met sous la forme ax + by + c = 0.',
          'Inversement, toute droite d’équation ax + by + c = 0 (avec (a, b) ≠ (0, 0)) admet u(−b ; a) comme vecteur directeur.'
        ],
        callout: {
          type: 'warning',
          title: 'Repère orthonormé obligatoire pour les distances',
          text: 'La formule AB = sqrt((xB − xA)² + (yB − yA)²) n’est valable que si le repère (O ; i, j) est orthonormé (axes perpendiculaires et même unité).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-02-1',
        title: 'Exercice 1 : Tester la colinéarité',
        prompt: 'Les vecteurs u(3 ; −2) et v(−6 ; 4) sont-ils colinéaires ?',
        solution: 'det(u, v) = 3×4 − (−6)×(−2) = 12 − 12 = 0. Oui, ils sont colinéaires (v = −2u).'
      },
      {
        id: 'ex-2nde-maths-02-2',
        title: 'Exercice 2 : Trouver une équation cartésienne',
        prompt: 'Déterminez une équation cartésienne de la droite (d) passant par A(1 ; 2) et de vecteur directeur u(3 ; −1).',
        solution: 'M(x ; y) ∈ (d) <=> det(vec(AM), u) = 0 <=> (x − 1)(−1) − (y − 2)(3) = 0 <=> −x + 1 − 3y + 6 = 0 <=> x + 3y − 7 = 0.'
      },
      {
        id: 'ex-2nde-maths-02-3',
        title: 'Exercice 3 : Vecteur directeur depuis l’équation',
        prompt: 'Donnez un vecteur directeur et le coefficient directeur de la droite d’équation 4x − 2y + 5 = 0.',
        solution: 'Vecteur directeur u(−b ; a) = (2 ; 4) (ou (1 ; 2)). En isolant y : y = 2x + 5/2, donc m = 2.'
      }
    ],
    quiz: [
      {
        question: 'Que vaut det(u, v) pour u(2 ; 5) et v(4 ; 10) ?',
        options: ['0', '20', '40', '−20'],
        correctIndex: 0,
        explanation: '2×10 − 4×5 = 20 − 20 = 0 (vecteurs colinéaires).'
      },
      {
        question: 'Quel est un vecteur directeur de la droite 3x + 5y − 1 = 0 ?',
        options: ['(3 ; 5)', '(−5 ; 3)', '(5 ; 3)', '(−1 ; 3)'],
        correctIndex: 1,
        explanation: 'Pour ax + by + c = 0, u(−b ; a) = (−5 ; 3) est un vecteur directeur.'
      },
      {
        question: 'Dans un repère orthonormé, quelle est la norme de u(−3 ; 4) ?',
        options: ['7', '5', '1', '25'],
        correctIndex: 1,
        explanation: '||u|| = sqrt((−3)² + 4²) = sqrt(9 + 16) = 5.'
      },
      {
        question: 'À quelle condition deux droites y = mx + p et y = m\'x + p\' sont-elles parallèles ?',
        options: ['p = p\'', 'm = m\'', 'm·m\' = −1', 'm + m\' = 0'],
        correctIndex: 1,
        explanation: 'Deux droites non verticales sont parallèles si et seulement si elles ont le même coefficient directeur.'
      }
    ],
    lexicon: [
      { term: 'Déterminant', definition: 'Nombre xy\' − x\'y nul si et seulement si u(x ; y) et v(x\' ; y\') sont colinéaires.' },
      { term: 'Vecteur directeur', definition: 'Vecteur non nul ayant la même direction qu’une droite donnée.' },
      { term: 'Équation cartésienne', definition: 'Relation de la forme ax + by + c = 0 caractérisant les points d’une droite.' },
      { term: 'Repère orthonormé', definition: 'Repère dont les vecteurs de base sont orthogonaux et de norme 1.' }
    ]
  },
  {
    id: '2nde-maths-03-angles-radian',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'S',
    title: 'Angles : rappels, radian et orientation du plan',
    subtitle: 'Mesure en radians, longueur d’arc, quadrilatères inscriptibles, angles orientés et relation de Chasles.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Convertir degrés et radians et calculer la longueur d’un arc de cercle l = R·α',
      'Utiliser les propriétés des angles inscrits et des quadrilatères inscriptibles',
      'Manipuler les mesures principales d’angles orientés (u, v) et la relation de Chasles'
    ],
    memo: [
      '180° = π radians ; 90° = π/2 ; 60° = π/3 ; 45° = π/4 ; 30° = π/6.',
      'Longueur d’un arc de rayon R et d’angle α (en rad) : l = R·α.',
      'Mesure principale d’un angle orienté : unique mesure θ dans ]−π ; π] à 2kπ près.'
    ],
    sections: [
      {
        title: '1. Le radian et la longueur d’arc',
        body: [
          'Sur un cercle de rayon R, un angle au centre mesure 1 radian lorsqu’il intercepte un arc de longueur égale au rayon R. Comme le périmètre complet vaut 2πR, un tour complet vaut 2π radians (360°), et l’angle plat 180° correspond à π radians.',
          'Pour tout angle au centre α exprimé en radians, la longueur de l’arc intercepté est l = R·α et l’aire du secteur circulaire vaut (1/2)R²α.'
        ],
        table: {
          headers: ['Degrés', '30°', '45°', '60°', '90°', '180°'],
          rows: [
            ['Radians', 'π/6', 'π/4', 'π/3', 'π/2', 'π']
          ]
        }
      },
      {
        title: '2. Angle inscrit et quadrilatères inscriptibles',
        body: [
          'Dans un cercle, un angle inscrit mesure la moitié de l’angle au centre qui intercepte le même arc. Quatre points A, B, C, D sont cocycliques (et le quadrilatère convexe ABCD est inscriptible dans un cercle) si et seulement si deux angles opposés sont supplémentaires (A + C = 180° = π).'
        ]
      },
      {
        title: '3. Orientation du plan et angles orientés de vecteurs',
        body: [
          'Orientons le plan dans le sens trigonométrique (sens inverse des aiguilles d’une montre = sens positif). Un angle orienté de deux vecteurs non nuls (u, v) possède une infinité de mesures de la forme θ + 2kπ (k ∈ Z), dont une seule dans ]−π ; π] appelée mesure principale.',
          'Propriétés clés : (v, u) = −(u, v) [2π] ; (−u, v) = (u, v) + π [2π] ; et relation de Chasles : (u, v) + (v, w) = (u, w) [2π].'
        ],
        callout: {
          type: 'tip',
          title: 'Trouver la mesure principale',
          text: 'Pour ramener une mesure comme 17π/4 dans ]−π ; π], retranchez des multiples pairs de π : 17π/4 − 4π = 17π/4 − 16π/4 = π/4 ∈ ]−π ; π].'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-03-1',
        title: 'Exercice 1 : Conversions et longueur d’arc',
        prompt: '1) Convertissez 120° en radians. 2) Calculez la longueur d’un arc de rayon R = 6 cm correspondant à un angle de π/3 rad.',
        solution: '1) 120° = (120/180)π = 2π/3 rad. 2) l = R·α = 6 × (π/3) = 2π ≈ 6,28 cm.'
      },
      {
        id: 'ex-2nde-maths-03-2',
        title: 'Exercice 2 : Mesure principale',
        prompt: 'Déterminez la mesure principale de −19π/6.',
        solution: '−19π/6 + 4π = −19π/6 + 24π/6 = 5π/6, qui appartient bien à ]−π ; π].'
      },
      {
        id: 'ex-2nde-maths-03-3',
        title: 'Exercice 3 : Relation de Chasles',
        prompt: 'Sachant que (u, v) = π/3 [2π] et (v, w) = −π/2 [2π], calculez la mesure principale de (u, w).',
        solution: '(u, w) = (u, v) + (v, w) = π/3 − π/2 = −π/6 [2π].'
      }
    ],
    quiz: [
      {
        question: 'Combien de radians vaut un angle de 45° ?',
        options: ['π/6', 'π/4', 'π/3', 'π/2'],
        correctIndex: 1,
        explanation: '45° = 180° / 4 = π/4 rad.'
      },
      {
        question: 'Dans quel intervalle se trouve la mesure principale d’un angle orienté ?',
        options: ['[0 ; 2π]', ']−π ; π]', '[−π/2 ; π/2]', '[0 ; π]'],
        correctIndex: 1,
        explanation: 'Par convention, la mesure principale appartient à ]−π ; π].'
      },
      {
        question: 'Quelle est la mesure principale de 11π/3 ?',
        options: ['π/3', '−π/3', '2π/3', '−2π/3'],
        correctIndex: 1,
        explanation: '11π/3 − 4π = 11π/3 − 12π/3 = −π/3 ∈ ]−π ; π].'
      },
      {
        question: 'À quelle condition un quadrilatère convexe ABCD est-il inscriptible dans un cercle ?',
        options: ['Ses diagonales sont perpendiculaires', 'Deux angles opposés sont supplémentaires (somme = π)', 'Ses quatre côtés sont égaux', 'Un angle vaut 60°'],
        correctIndex: 1,
        explanation: 'La somme de deux angles opposés d’un quadrilatère inscrit vaut 180° (π rad).'
      }
    ],
    lexicon: [
      { term: 'Radian', definition: 'Unité d’angle telle qu’un arc de 1 rad a pour longueur le rayon du cercle.' },
      { term: 'Sens trigonométrique', definition: 'Sens positif d’orientation du plan, inverse de celui des aiguilles d’une montre.' },
      { term: 'Mesure principale', definition: 'Unique mesure d’un angle orienté comprise dans l’intervalle ]−π ; π].' },
      { term: 'Quadrilatère inscriptible', definition: 'Quadrilatère dont les quatre sommets appartiennent à un même cercle.' }
    ]
  },
  {
    id: '2nde-maths-04-lignes-trigonometriques',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'S',
    title: 'Lignes trigonométriques',
    subtitle: 'Cercle trigonométrique, cosinus, sinus et tangente d’un angle orienté, valeurs remarquables et angles associés.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Placer un point sur le cercle trigonométrique et lire cos(x) et sin(x)',
      'Connaître les valeurs remarquables et les relations fondamentales (cos²x + sin²x = 1, tan x = sin x / cos x)',
      'Utiliser les symétries du cercle pour simplifier cos(−x), sin(π − x), cos(π/2 − x), etc.'
    ],
    memo: [
      'cos(x) = abscisse du point M sur le cercle trigonométrique ; sin(x) = ordonnée de M.',
      'Pour tout réel x : −1 ≤ cos(x) ≤ 1, −1 ≤ sin(x) ≤ 1 et cos²(x) + sin²(x) = 1.',
      'Angles associés : cos(−x) = cos x ; sin(−x) = −sin x ; cos(π − x) = −cos x ; sin(π − x) = sin x.'
    ],
    sections: [
      {
        title: '1. Cercle trigonométrique, cosinus, sinus et tangente',
        body: [
          'Dans un repère orthonormé direct (O ; I, J), le cercle trigonométrique est le cercle de centre O et de rayon 1 orienté dans le sens positif. À tout réel x correspond un point M du cercle tel que (vec(OI), vec(OM)) = x [2π].',
          'L’abscisse de M est cos(x) et son ordonnée est sin(x). Ainsi, cos²(x) + sin²(x) = OM² = 1. Si cos(x) ≠ 0, on définit tan(x) = sin(x) / cos(x), avec 1 + tan²(x) = 1 / cos²(x).'
        ],
        table: {
          headers: ['x (rad)', '0', 'π/6', 'π/4', 'π/3', 'π/2'],
          rows: [
            ['cos(x)', '1', 'sqrt(3)/2', 'sqrt(2)/2', '1/2', '0'],
            ['sin(x)', '0', '1/2', 'sqrt(2)/2', 'sqrt(3)/2', '1'],
            ['tan(x)', '0', 'sqrt(3)/3', '1', 'sqrt(3)', 'non défini']
          ]
        }
      },
      {
        title: '2. Signe et valeurs remarquables',
        body: [
          'Selon le quadrant du cercle : dans [0 ; π/2] (1er quadrant), cos > 0 et sin > 0 ; dans [π/2 ; π] (2e), cos < 0 et sin > 0 ; dans [−π ; −π/2] (3e), cos < 0 et sin < 0 ; dans [−π/2 ; 0] (4e), cos > 0 et sin < 0.'
        ]
      },
      {
        title: '3. Angles associés par symétrie',
        body: [
          'Par symétrie par rapport à l’axe des abscisses : cos(−x) = cos(x) et sin(−x) = −sin(x). Par symétrie par rapport à l’axe des ordonnées : cos(π − x) = −cos(x) et sin(π − x) = sin(x). Par symétrie centrale en O : cos(π + x) = −cos(x) et sin(π + x) = −sin(x). Enfin, pour les angles complémentaires : cos(π/2 − x) = sin(x) et sin(π/2 − x) = cos(x).'
        ],
        callout: {
          type: 'tip',
          title: 'Retrouver n’importe quel angle associé',
          text: 'Ne mémorisez pas tout par cœur aveuglément : dessinez un petit cercle trigonométrique avec un angle x aigu (~20°), placez −x, π − x ou π/2 − x, et comparez visuellement les abscisses (cos) et ordonnées (sin) !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-04-1',
        title: 'Exercice 1 : Calculer sin(x) connaissant cos(x)',
        prompt: 'Sachant que cos(x) = −3/5 et x ∈ [π/2 ; π], calculez sin(x) puis tan(x).',
        solution: 'sin²(x) = 1 − (−3/5)² = 1 − 9/25 = 16/25. Comme x ∈ [π/2 ; π], sin(x) ≥ 0, donc sin(x) = 4/5. Alors tan(x) = (4/5)/(−3/5) = −4/3.'
      },
      {
        id: 'ex-2nde-maths-04-2',
        title: 'Exercice 2 : Valeurs d’angles associés',
        prompt: 'Calculez cos(5π/6) et sin(−π/4).',
        solution: '5π/6 = π − π/6, donc cos(5π/6) = −cos(π/6) = −sqrt(3)/2. Et sin(−π/4) = −sin(π/4) = −sqrt(2)/2.'
      },
      {
        id: 'ex-2nde-maths-04-3',
        title: 'Exercice 3 : Simplifier une expression',
        prompt: 'Simplifiez A = cos(π − x) + sin(π/2 − x) − cos(−x).',
        solution: 'A = −cos(x) + cos(x) − cos(x) = −cos(x).'
      }
    ],
    quiz: [
      {
        question: 'Que vaut cos(π/3) ?',
        options: ['sqrt(3)/2', 'sqrt(2)/2', '1/2', '0'],
        correctIndex: 2,
        explanation: 'cos(π/3) = cos(60°) = 1/2.'
      },
      {
        question: 'Que vaut sin(π − x) ?',
        options: ['−sin(x)', 'sin(x)', 'cos(x)', '−cos(x)'],
        correctIndex: 1,
        explanation: 'Deux angles supplémentaires ont le même sinus : sin(π − x) = sin(x).'
      },
      {
        question: 'Si sin(x) = 1/2 et x ∈ [π/2 ; π], que vaut cos(x) ?',
        options: ['sqrt(3)/2', '−sqrt(3)/2', '1/2', '−1/2'],
        correctIndex: 1,
        explanation: 'Dans le 2e quadrant, le cosinus est négatif : −sqrt(1 − 1/4) = −sqrt(3)/2.'
      },
      {
        question: 'Que vaut cos²(x) + sin²(x) pour tout réel x ?',
        options: ['0', '1', '2', 'tan(x)'],
        correctIndex: 1,
        explanation: 'C’est l’identité pythagoricienne fondamentale sur le cercle unité.'
      }
    ],
    lexicon: [
      { term: 'Cercle trigonométrique', definition: 'Cercle de centre O et de rayon 1 orienté dans le sens positif.' },
      { term: 'Cosinus', definition: 'Abscisse du point associé à un angle sur le cercle trigonométrique.' },
      { term: 'Sinus', definition: 'Ordonnée du point associé à un angle sur le cercle trigonométrique.' },
      { term: 'Angles associés', definition: 'Angles liés par symétrie (−x, π − x, π + x, π/2 − x) dont les lignes se déduisent de x.' }
    ]
  },
  {
    id: '2nde-maths-05-produit-scalaire',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'S',
    title: 'Produit scalaire',
    subtitle: 'Expressions géométrique, par projection et analytique ; orthogonalité, théorème d’Al-Kashi et relations métriques.',
    duration: '6 h',
    difficulty: 'Avancé',
    objectives: [
      'Calculer un produit scalaire u·v par la formule trigonométrique, par projection orthogonale ou en repère orthonormé',
      'Caractériser l’orthogonalité de deux vecteurs (u·v = 0) et trouver un vecteur normal à une droite',
      'Appliquer le théorème d’Al-Kashi et le théorème de la médiane dans un triangle'
    ],
    memo: [
      'u·v = ||u||·||v||·cos(u, v) = xx\' + yy\' (en repère orthonormé).',
      'u ⊥ v <=> u·v = 0.',
      'Théorème d’Al-Kashi : a² = b² + c² − 2bc·cos(A).'
    ],
    sections: [
      {
        title: '1. Définitions du produit scalaire',
        body: [
          'Soient u et v deux vecteurs. Leur produit scalaire est le nombre réel u·v = ||u||·||v||·cos(u, v) (et 0 si l’un des vecteurs est nul). Si u = vec(AB) et v = vec(AC), et si H est le projeté orthogonal de C sur (AB), alors vec(AB)·vec(AC) = vec(AB)·vec(AH) = ±AB·AH selon que vec(AB) et vec(AH) sont de même sens ou de sens contraires.',
          'Le produit scalaire est symétrique (u·v = v·u) et bilinéaire : u·(v + w) = u·v + u·w, et ||u + v||² = ||u||² + 2u·v + ||v||².'
        ],
        table: {
          headers: ['Méthode de calcul', 'Formule', 'Quand l’utiliser ?'],
          rows: [
            ['Trigonométrique', 'u·v = ||u||·||v||·cos(θ)', 'Normes et angle connus'],
            ['Projection orthogonale', 'vec(AB)·vec(AC) = vec(AB)·vec(AH)', 'Angle droit / hauteur disponible'],
            ['Analytique (repère ON)', 'u·v = xx\' + yy\'', 'Coordonnées données'],
            ['Polarisation', 'u·v = (1/2)(||u + v||² − ||u||² − ||v||²)', 'Trois côtés d’un triangle connus']
          ]
        }
      },
      {
        title: '2. Orthogonalité et vecteur normal',
        body: [
          'Deux vecteurs u et v sont orthogonaux si et seulement si u·v = 0. En repère orthonormé, u(x ; y) ⊥ v(x\' ; y\') <=> xx\' + yy\' = 0.',
          'Une droite d’équation cartésienne ax + by + c = 0 admet n(a ; b) comme vecteur normal (orthogonal à la droite), ce qui permet de déterminer facilement l’équation d’une hauteur ou d’une médiatrice.'
        ]
      },
      {
        title: '3. Relations métriques dans le triangle : Al-Kashi et médiane',
        body: [
          'Dans un triangle ABC (a = BC, b = AC, c = AB), en développant vec(BC)² = (vec(AC) − vec(AB))², on obtient le théorème d’Al-Kashi (Pythagore généralisé) : a² = b² + c² − 2bc·cos(A).',
          'Si I est le milieu de [BC], le théorème de la médiane s’énonce : AB² + AC² = 2AI² + BC²/2.'
        ],
        callout: {
          type: 'info',
          title: 'Lien avec Pythagore',
          text: 'Lorsque l’angle A vaut 90° (π/2), cos(A) = 0 et la formule d’Al-Kashi redonne exactement le théorème de Pythagore : a² = b² + c².'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-05-1',
        title: 'Exercice 1 : Produit scalaire et orthogonalité',
        prompt: 'Dans un repère orthonormé, soient u(2 ; −3) et v(6 ; 4). Calculez u·v et concluez.',
        solution: 'u·v = 2×6 + (−3)×4 = 12 − 12 = 0. Les vecteurs u et v sont orthogonaux.'
      },
      {
        id: 'ex-2nde-maths-05-2',
        title: 'Exercice 2 : Théorème d’Al-Kashi',
        prompt: 'Dans un triangle ABC, AB = 5, AC = 8 et l’angle A vaut 60° (π/3). Calculez BC.',
        solution: 'BC² = 5² + 8² − 2×5×8×cos(60°) = 25 + 64 − 80×(1/2) = 89 − 40 = 49, donc BC = 7.'
      },
      {
        id: 'ex-2nde-maths-05-3',
        title: 'Exercice 3 : Théorème de la médiane',
        prompt: 'Dans le même triangle (AB = 5, AC = 8, BC = 7), calculez la longueur de la médiane AI.',
        solution: 'AB² + AC² = 2AI² + BC²/2 => 25 + 64 = 2AI² + 49/2 => 89 − 24,5 = 2AI² => 2AI² = 64,5 => AI² = 32,25 => AI ≈ 5,68.'
      }
    ],
    quiz: [
      {
        question: 'Dans un repère orthonormé, que vaut u·v pour u(3 ; 1) et v(−2 ; 5) ?',
        options: ['11', '−1', '1', '−11'],
        correctIndex: 1,
        explanation: 'u·v = 3×(−2) + 1×5 = −6 + 5 = −1.'
      },
      {
        question: 'Quel est un vecteur normal à la droite 2x − 7y + 4 = 0 ?',
        options: ['(7 ; 2)', '(2 ; −7)', '(−7 ; 2)', '(4 ; 2)'],
        correctIndex: 1,
        explanation: 'Pour ax + by + c = 0, un vecteur normal est n(a ; b) = (2 ; −7).'
      },
      {
        question: 'Que vaut vec(AB)·vec(AC) si le triangle ABC est rectangle en A ?',
        options: ['AB × AC', '0', 'BC²', '−1'],
        correctIndex: 1,
        explanation: 'Les vecteurs vec(AB) et vec(AC) sont orthogonaux donc leur produit scalaire est nul.'
      },
      {
        question: 'Dans le théorème d’Al-Kashi, a² = b² + c² − ... ?',
        options: ['bc·sin(A)', '2bc·cos(A)', '2bc·sin(A)', 'bc·cos(A)'],
        correctIndex: 1,
        explanation: 'La formule exacte est a² = b² + c² − 2bc·cos(A).'
      }
    ],
    lexicon: [
      { term: 'Produit scalaire', definition: 'Opération associant à deux vecteurs un nombre réel mesurant leur alignement relatif.' },
      { term: 'Vecteur normal', definition: 'Vecteur non nul orthogonal à tous les vecteurs directeurs d’une droite.' },
      { term: 'Al-Kashi', definition: 'Théorème généralisant Pythagore à tout triangle quelconque.' },
      { term: 'Projeté orthogonal', definition: 'Pied de la perpendiculaire abaissée d’un point sur une droite.' }
    ]
  },
  {
    id: '2nde-maths-06-transformations',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'S',
    title: 'Transformations du plan',
    subtitle: 'Translation, symétries, homothétie, rotation et composition de transformations.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Caractériser vectoriellement une translation, une symétrie centrale et une homothétie de rapport k',
      'Utiliser les propriétés de conservation (alignement, parallélisme, longueurs multipliées par |k|)',
      'Définir une rotation de centre O et d’angle α et composer deux transformations simples'
    ],
    memo: [
      'Translation de vecteur u : vec(MM\') = u (isométrie).',
      'Homothétie h(O, k) : vec(OM\') = k·vec(OM) -> vec(A\'B\') = k·vec(AB), longueurs × |k|, aires × k².',
      'Rotation r(O, α) : OM\' = OM et (vec(OM), vec(OM\')) = α [2π] (isométrie directe).'
    ],
    sections: [
      {
        title: '1. Rappels : translation et symétries',
        body: [
          'La translation t_u associe à tout point M l’unique point M\' tel que vec(MM\') = u. La symétrie centrale s_O de centre O vérifie vec(OM\') = −vec(OM) (O est le milieu de [MM\']). La symétrie orthogonale (axiale) d’axe (d) laisse les points de (d) invariants et fait de (d) la médiatrice de [MM\'].',
          'Ces trois transformations sont des isométries : elles conservent les distances, les angles géométriques et les aires.'
        ],
        table: {
          headers: ['Transformation', 'Relation vectorielle / métrique', 'Effet sur les longueurs'],
          rows: [
            ['Translation t_u', 'vec(MM\') = u', 'Conservées (rapport 1)'],
            ['Symétrie centrale s_O', 'vec(OM\') = −vec(OM)', 'Conservées (homothétie k = −1)'],
            ['Homothétie h(O, k)', 'vec(OM\') = k·vec(OM)', 'Multipliées par |k| (aires × k²)'],
            ['Rotation r(O, α)', 'OM\' = OM et (vec(OM), vec(OM\')) = α', 'Conservées (isométrie directe)']
          ]
        }
      },
      {
        title: '2. L’homothétie h(O, k)',
        body: [
          'Soit O un point et k ∈ R* (k ≠ 0). L’homothétie de centre O et de rapport k transforme M en M\' tel que vec(OM\') = k·vec(OM).',
          'Propriété fondamentale : pour tous points A, B d’images A\', B\', on a vec(A\'B\') = k·vec(AB). Ainsi, l’image d’une droite est une droite parallèle, les longueurs sont multipliées par |k| et les aires par k². Si k = −1, l’homothétie est la symétrie centrale de centre O.'
        ]
      },
      {
        title: '3. La rotation et la composition de transformations',
        body: [
          'La rotation r(O, α) de centre O et d’angle orienté α fixe O et associe à M ≠ O le point M\' tel que OM\' = OM et (vec(OM), vec(OM\')) = α [2π]. Elle conserve distances, alignement et angles orientés.',
          'Composer deux transformations f et g (noté g ∘ f) consiste à appliquer d’abord f puis g : par exemple, la composée de deux translations t_u et t_v est la translation t_{u+v} ; la composée de deux symétries centrales de centres distincts A et B est la translation de vecteur 2·vec(AB).'
        ],
        callout: {
          type: 'tip',
          title: 'Composée de deux symétries orthogonales',
          text: 'La composée de deux symétries axiales d’axes parallèles est une translation ; si les axes sont sécants en O d’angle θ, leur composée est une rotation de centre O et d’angle 2θ.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-06-1',
        title: 'Exercice 1 : Homothétie et vecteur',
        prompt: 'Soit h l’homothétie de centre O et de rapport k = −3. Si AB = 4 cm, que vaut A\'B\' et que dire des droites (AB) et (A\'B\') ?',
        solution: 'vec(A\'B\') = −3·vec(AB), donc A\'B\' = |−3| × 4 = 12 cm, et les droites (AB) et (A\'B\') sont parallèles.'
      },
      {
        id: 'ex-2nde-maths-06-2',
        title: 'Exercice 2 : Aires par homothétie',
        prompt: 'Un triangle a une aire de 10 cm². Quelle est l’aire de son image par une homothétie de rapport k = 2,5 ?',
        solution: 'L’aire est multipliée par k² = 2,5² = 6,25 : Aire\' = 10 × 6,25 = 62,5 cm².'
      },
      {
        id: 'ex-2nde-maths-06-3',
        title: 'Exercice 3 : Composée de deux symétries centrales',
        prompt: 'Soient s_A et s_B les symétries de centres A et B. Exprimez vec(MM\'\') où M\' = s_A(M) et M\'\' = s_B(M\').',
        solution: 'A est milieu de [MM\'] et B milieu de [M\'M\'\']. D’après le théorème des milieux (ou Chasles), vec(MM\'\') = 2·vec(AB). Donc s_B ∘ s_A = t_{2·vec(AB)}.'
      }
    ],
    quiz: [
      {
        question: 'Par une homothétie de rapport k = −2, les aires sont multipliées par :',
        options: ['−2', '2', '4', '−4'],
        correctIndex: 2,
        explanation: 'Les aires sont multipliées par k² = (−2)² = 4.'
      },
      {
        question: 'Quelle transformation correspond à une homothétie de centre O et de rapport k = −1 ?',
        options: ['La translation de vecteur nul', 'La symétrie centrale de centre O', 'La rotation d’angle π/2', 'Une symétrie axiale'],
        correctIndex: 1,
        explanation: 'vec(OM\') = −vec(OM) définit la symétrie centrale de centre O.'
      },
      {
        question: 'Quelle est la composée de deux translations de vecteurs u et v ?',
        options: ['Une rotation', 'Une translation de vecteur u + v', 'Une homothétie', 'Une symétrie centrale'],
        correctIndex: 1,
        explanation: 't_v ∘ t_u = t_{u + v}.'
      },
      {
        question: 'Qu’est-ce qu’une isométrie ?',
        options: ['Une transformation qui multiplie les longueurs par 2', 'Une transformation qui conserve les distances', 'Une figure sans axe de symétrie', 'Une droite parallèle'],
        correctIndex: 1,
        explanation: 'Iso-métrie signifie conservation des longueurs (translations, symétries, rotations).'
      }
    ],
    lexicon: [
      { term: 'Homothétie', definition: 'Transformation définie par un centre O et un rapport k non nul : vec(OM\') = k·vec(OM).' },
      { term: 'Isométrie', definition: 'Transformation conservant les longueurs (translation, rotation, symétrie).' },
      { term: 'Rotation', definition: 'Isométrie directe tournant les points autour d’un centre O d’un angle orienté α.' },
      { term: 'Point invariant', definition: 'Point qui est sa propre image par une transformation (f(M) = M).' }
    ]
  },
  {
    id: '2nde-maths-07-geometrie-espace',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'S',
    title: 'Géométrie dans l’espace',
    subtitle: 'Perspective cavalière, positions relatives de droites et de plans, parallélisme et orthogonalité dans l’espace.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Représenter un solide en perspective cavalière (arêtes vues/cachées, conservation du parallélisme et des milieux)',
      'Déterminer les positions relatives de deux droites, d’une droite et d’un plan, et de deux plans',
      'Appliquer les théorèmes du parallélisme (théorème du toit) et de l’orthogonalité droite-plan'
    ],
    memo: [
      'Deux droites de l’espace peuvent être coplanaires (sécantes ou parallèles) ou non coplanaires.',
      'Droite parallèle à un plan : il suffit qu’elle soit parallèle à une droite de ce plan.',
      'Droite orthogonale à un plan : il suffit qu’elle soit orthogonale à deux droites sécantes de ce plan.'
    ],
    sections: [
      {
        title: '1. Perspective cavalière et positions relatives',
        body: [
          'En perspective cavalière, les faces frontales sont en vraie grandeur, les droites parallèles restent parallèles, les milieux sont conservés et les arêtes cachées sont tracées en pointillés.',
          'Dans l’espace, deux droites sont soit coplanaires (incluses dans un même plan : sécantes ou parallèles), soit non coplanaires (aucun plan ne les contient toutes les deux). Une droite et un plan peuvent être sécants en un point, parallèles ou la droite peut être incluse dans le plan. Deux plans sont soit parallèles (strictement ou confondus), soit sécants selon une droite.'
        ],
        table: {
          headers: ['Objets', 'Cas possibles dans l’espace'],
          rows: [
            ['Deux droites', 'Coplanaires (sécantes ou parallèles) / Non coplanaires'],
            ['Droite et plan', 'Droite incluse / Sécants en 1 point / Strictement parallèles'],
            ['Deux plans', 'Confondus / Strictement parallèles / Sécants selon une droite']
          ]
        }
      },
      {
        title: '2. Parallélisme dans l’espace et théorème du toit',
        body: [
          'Une droite (d) est parallèle à un plan (P) si et seulement si elle est parallèle à au moins une droite incluse dans (P). Deux plans sont parallèles si deux droites sécantes de l’un sont parallèles à deux droites sécantes de l’autre.',
          'Théorème du toit : si deux plans sécants (P) et (Q) contiennent respectivement deux droites parallèles (d1) et (d2), alors leur droite d’intersection Δ est parallèle à (d1) et (d2).'
        ]
      },
      {
        title: '3. Orthogonalité dans l’espace',
        body: [
          'Deux droites sont orthogonales si leurs parallèles passant par un même point sont perpendiculaires (elles n’ont pas besoin d’être sécantes !).',
          'Une droite (d) est orthogonale à un plan (P) si elle est orthogonale à deux droites sécantes de (P) ; dans ce cas, (d) est orthogonale à TOUTE droite incluse dans (P).'
        ],
        callout: {
          type: 'warning',
          title: 'Orthogonales vs Perpendiculaires',
          text: 'Dans l’espace, « perpendiculaires » signifie orthogonales ET sécantes (dans un même plan), tandis que « orthogonales » autorise des droites non coplanaires (ex. : deux arêtes d’un cube).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-07-1',
        title: 'Exercice 1 : Dans un cube ABCDEFGH',
        prompt: 'Dans un cube ABCDEFGH (face inférieure ABCD, face supérieure EFGH), donnez : 1) deux arêtes non coplanaires ; 2) la nature de l’intersection des plans (ABF) et (EFG).',
        solution: '1) (AB) et (CG) sont non coplanaires. 2) Ils ont en commun E et F, donc leur intersection est la droite (EF).'
      },
      {
        id: 'ex-2nde-maths-07-2',
        title: 'Exercice 2 : Droite orthogonale à un plan',
        prompt: 'Montrez que l’arête (AE) d’un cube ABCDEFGH est orthogonale au plan (ABCD) puis à la diagonale (BD).',
        solution: '(AE) ⊥ (AB) et (AE) ⊥ (AD), qui sont deux droites sécantes du plan (ABCD). Donc (AE) ⊥ (ABCD), et par suite (AE) est orthogonale à toute droite de (ABCD), notamment (BD).'
      },
      {
        id: 'ex-2nde-maths-07-3',
        title: 'Exercice 3 : Théorème du toit',
        prompt: 'Dans une pyramide SABCD à base rectangulaire ABCD, quelle est l’intersection des plans (SAB) et (SCD) ?',
        solution: '(AB) // (CD) et S appartient aux deux plans : d’après le théorème du toit, leur intersection est la droite passant par S parallèle à (AB) et (CD).'
      }
    ],
    quiz: [
      {
        question: 'Quelle peut être l’intersection de deux plans sécants distincts ?',
        options: ['Un point unique', 'Une droite', 'Un segment fini', 'Un cercle'],
        correctIndex: 1,
        explanation: 'Deux plans non parallèles se coupent toujours suivant une droite.'
      },
      {
        question: 'Pour prouver qu’une droite est orthogonale à un plan (P), il suffit de montrer qu’elle est orthogonale à :',
        options: ['Une seule droite de (P)', 'Deux droites parallèles de (P)', 'Deux droites sécantes de (P)', 'Un point de (P)'],
        correctIndex: 2,
        explanation: 'Deux droites sécantes suffisent à engendrer le plan (P).'
      },
      {
        question: 'En perspective cavalière, quelle propriété est toujours conservée ?',
        options: ['Les angles droits des faces obliques', 'Le parallélisme et les milieux de segments', 'Toutes les longueurs sans coefficient', 'La perpendicularité visuelle'],
        correctIndex: 1,
        explanation: 'La projection parallèle conserve le parallélisme, l’alignement et les rapports de longueurs sur une même droite.'
      },
      {
        question: 'Que conclut le théorème du toit ?',
        options: ['L’intersection de deux plans est un point', 'L’intersection de deux plans contenant deux droites parallèles est parallèle à ces deux droites', 'Toute droite coupe tout plan', 'Un cube a 8 faces'],
        correctIndex: 1,
        explanation: 'Si (d1) ⊂ (P), (d2) ⊂ (Q) et (d1) // (d2), alors (P) ∩ (Q) // (d1).'
      }
    ],
    lexicon: [
      { term: 'Coplanaires', definition: 'Se dit de droites ou points situés dans un même plan.' },
      { term: 'Droite orthogonale à un plan', definition: 'Droite orthogonale à toute droite de ce plan.' },
      { term: 'Théorème du toit', definition: 'Théorème donnant la direction de l’intersection de deux plans contenant deux droites parallèles.' },
      { term: 'Perspective cavalière', definition: 'Mode de représentation plane des solides de l’espace conservant le parallélisme.' }
    ]
  },
  {
    id: '2nde-maths-08-calcul-dans-r',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'L & S',
    title: 'Calcul dans ℝ',
    subtitle: 'Ensembles de nombres, puissances, radicaux, identités remarquables, factorisation et valeur absolue.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser les règles de calcul sur les fractions, puissances entières et racines carrées',
      'Développer et factoriser avec les identités remarquables (degré 2 et degré 3)',
      'Résoudre des équations et inéquations simples avec valeur absolue |x − a|'
    ],
    memo: [
      'Ensembles : N ⊂ Z ⊂ D ⊂ Q ⊂ R.',
      'Identités : (a ± b)² = a² ± 2ab + b² ; a² − b² = (a − b)(a + b) ; a³ − b³ = (a − b)(a² + ab + b²).',
      '|x − a| ≤ r <=> a − r ≤ x ≤ a + r (distance entre x et a).'
    ],
    sections: [
      {
        title: '1. Ensembles de nombres, puissances et radicaux',
        body: [
          'Les nombres se répartissent en entiers naturels (N), entiers relatifs (Z), décimaux (D), rationnels (Q, quotients p/q) et réels (R, incluant les irrationnels comme sqrt(2) ou π).',
          'Pour a > 0 et b > 0 : sqrt(a·b) = sqrt(a)·sqrt(b), sqrt(a/b) = sqrt(a)/sqrt(b), et pour rendre rationnel un dénominateur du type sqrt(a) + sqrt(b), on multiplie par l’expression conjuguée sqrt(a) − sqrt(b).'
        ],
        table: {
          headers: ['Expression / Propriété', 'Formule'],
          rows: [
            ['Puissances', 'a^m · a^n = a^(m+n) ; (a^m)^n = a^(mn) ; a^(−n) = 1/a^n'],
            ['Racine d’un carré', 'sqrt(x²) = |x| (et non x tout court !)'],
            ['Cube d’une somme', '(a + b)³ = a³ + 3a²b + 3ab² + b³'],
            ['Différence de cubes', 'a³ − b³ = (a − b)(a² + ab + b²)']
          ]
        }
      },
      {
        title: '2. Valeur absolue et distance sur la droite réelle',
        body: [
          'La valeur absolue |x| vaut x si x ≥ 0 et −x si x ≤ 0. Géométriquement, |x − a| représente la distance entre les points d’abscisses x et a sur la droite graduée.',
          'Ainsi : |x − a| = r (avec r ≥ 0) <=> x = a − r ou x = a + r ; |x − a| ≤ r <=> x ∈ [a − r ; a + r] ; et |x − a| ≥ r <=> x ≤ a − r ou x ≥ a + r.'
        ]
      },
      {
        title: '3. Développement et factorisation avancée',
        body: [
          'Pour factoriser une expression algébrique : cherchez d’abord un facteur commun, puis repérez une identité remarquable (a² − b², a² ± 2ab + b², ou a³ ± b³).'
        ],
        callout: {
          type: 'warning',
          title: 'Piège classique : sqrt(x²)',
          text: 'Pour un réel négatif, par exemple x = −5, sqrt((−5)²) = sqrt(25) = 5 = |−5|. Écrivez donc toujours sqrt(x²) = |x|.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-08-1',
        title: 'Exercice 1 : Expression conjuguée',
        prompt: 'Écrivez sans radical au dénominateur : A = 4 / (sqrt(5) − 1).',
        solution: 'A = 4(sqrt(5) + 1) / [(sqrt(5) − 1)(sqrt(5) + 1)] = 4(sqrt(5) + 1) / (5 − 1) = sqrt(5) + 1.'
      },
      {
        id: 'ex-2nde-maths-08-2',
        title: 'Exercice 2 : Valeur absolue',
        prompt: 'Résolvez dans R : 1) |x − 3| = 5 ; 2) |2x + 1| ≤ 3.',
        solution: '1) x − 3 = 5 ou x − 3 = −5 => S = {−2 ; 8}. 2) −3 ≤ 2x + 1 ≤ 3 => −4 ≤ 2x ≤ 2 => −2 ≤ x ≤ 1 => S = [−2 ; 1].'
      },
      {
        id: 'ex-2nde-maths-08-3',
        title: 'Exercice 3 : Factorisation',
        prompt: 'Factorisez B = (2x − 1)² − 9.',
        solution: 'B = (2x − 1 − 3)(2x − 1 + 3) = (2x − 4)(2x + 2) = 4(x − 2)(x + 1).'
      }
    ],
    quiz: [
      {
        question: 'Que vaut sqrt((−7)²) ?',
        options: ['−7', '7', '49', '−49'],
        correctIndex: 1,
        explanation: 'sqrt(x²) = |x| = |−7| = 7.'
      },
      {
        question: 'Quel est l’ensemble des solutions de |x − 2| ≤ 4 ?',
        options: ['[−2 ; 6]', '[2 ; 4]', '[−4 ; 4]', '[0 ; 6]'],
        correctIndex: 0,
        explanation: '2 − 4 ≤ x ≤ 2 + 4, soit [−2 ; 6].'
      },
      {
        question: 'Quelle identité permet de factoriser x³ − 8 ?',
        options: ['(x − 2)(x² + 2x + 4)', '(x − 2)³', '(x − 2)(x² − 2x + 4)', '(x + 2)(x² − 4)'],
        correctIndex: 0,
        explanation: 'a³ − b³ = (a − b)(a² + ab + b²) avec a = x et b = 2.'
      },
      {
        question: 'À quel ensemble appartient sqrt(3) ?',
        options: ['N', 'Z', 'Q', 'R \\ Q (irrationnel)'],
        correctIndex: 3,
        explanation: 'sqrt(3) est un nombre réel irrationnel (il ne peut s’écrire sous forme de fraction p/q).'
      }
    ],
    lexicon: [
      { term: 'Valeur absolue', definition: 'Distance d’un réel à zéro : |x| = x si x ≥ 0, −x sinon.' },
      { term: 'Expression conjuguée', definition: 'Binôme obtenu en changeant le signe devant un radical (a + sqrt(b) <-> a − sqrt(b)).' },
      { term: 'Irrationnel', definition: 'Nombre réel qui n’est pas le quotient de deux entiers (sqrt(2), π).' },
      { term: 'Factorisation', definition: 'Transformation d’une somme algébrique en un produit de facteurs.' }
    ]
  }
];
