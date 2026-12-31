/**
 * Complément de 6ème Mathématiques — Lots 5 à 7 (Leçons 13 à 19).
 * Rédaction originale Daraji · Conforme au programme officiel du Sénégal
 *.
 */

export const LESSONS_6EME_MATHS_GEOM_FIN = [
  /* ============================================================================
   * LOT 5 — Leçons 13 à 15
   * ============================================================================ */
  {
    id: '6eme-maths-13-droites-perp-para',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Partie 2 · Leçon 13',
    title: 'Droites perpendiculaires et droites parallèles',
    description: 'Notations (⊥ et //), construction à la règle et à l’équerre, médiatrice d’un segment et propriétés fondamentales.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'geometrie', 'droites'],
    objectives: [
      'Reconnaître et tracer deux droites perpendiculaires (⊥) ou parallèles (//) à la règle et à l’équerre.',
      'Tracer la médiatrice d’un segment et connaître sa propriété d’équidistance.',
      'Utiliser les trois propriétés reliant parallélisme et perpendicularité dans une démonstration simple.'
    ],
    prerequisites: [
      'Connaître la notation des droites et des segments (Leçon 11).'
    ],
    sections: [
      {
        id: 'sec-6m13-def',
        title: '1. Droites perpendiculaires, parallèles et médiatrice',
        diagram: 'perpParallel',
        paragraphs: [
          'Sur les fenêtres d’une salle de classe ou sur les rails du TER Dakar-Diamniadio, on observe deux situations géométriques essentielles : des droites qui gardent toujours le même écartement (parallèles) et des droites qui se coupent à angle droit (perpendiculaires).',
          'Par un point donné du plan, il passe une et une seule droite perpendiculaire à une droite donnée (d), et une et une seule droite parallèle à (d).'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Définitions et notations',
            body: '• Deux droites perpendiculaires se coupent en formant un angle droit (90°) ; on note (d1) ⊥ (d2).\n• Deux droites parallèles sont deux droites qui n’ont aucun point commun (ou qui sont confondues) ; on note (d1) // (d2).\n• La médiatrice d’un segment [AB] est la droite qui passe par le milieu de [AB] et qui est perpendiculaire à (AB). Tout point de la médiatrice est équidistant de A et de B.'
          },
          {
            type: 'methode',
            title: 'Construction à l’équerre et au compas',
            body: '• Perpendiculaire passant par A à (d) avec l’équerre : pose un côté de l’angle droit de l’équerre le long de (d), glisse jusqu’à ce que l’autre côté passe par A, trace et code l’angle droit.\n• Médiatrice (ou perpendiculaire) au compas : pique en A puis en B avec le même écartement (plus grand que la moitié de AB) pour tracer deux arcs qui se coupent en I et J ; la droite (IJ) est la médiatrice de [AB].\n• Parallèle passant par A à (d) : cale l’équerre sur (d), appuie la règle contre l’autre côté (rail fixe), fais glisser l’équerre le long de la règle jusqu’à A, puis trace.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne confonds pas les symboles ⊥ (perpendiculaire) et // (parallèle).\n2) En traçant une parallèle par glissement, ne laisse pas bouger la règle qui sert de rail.\n3) N’oublie jamais de coder l’angle droit (petit carré) ni les longueurs égales sur le dessin.'
          }
        ]
      },
      {
        id: 'sec-6m13-props',
        title: '2. Trois propriétés essentielles pour démontrer',
        paragraphs: [
          'En géométrie de 6ème, on ne justifie jamais une réponse par « ça se voit sur la figure ». On utilise les données de l’énoncé et une propriété précise du cours.'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Les 3 propriétés fondamentales',
            body: '1) Si deux droites sont perpendiculaires à une même troisième droite, alors elles sont parallèles entre elles.\n2) Si deux droites sont parallèles à une même troisième droite, alors elles sont parallèles entre elles.\n3) Si deux droites sont parallèles, toute droite perpendiculaire à l’une est aussi perpendiculaire à l’autre.'
          },
          {
            type: 'exemple',
            title: 'Exemple résolu — Raisonnement étape par étape',
            body: 'On sait que (d1) ⊥ (d) et (d2) ⊥ (d). Que peut-on dire de (d1) et (d2) ?\n• Je sais que : (d1) ⊥ (d) et (d2) ⊥ (d).\n• Or : si deux droites sont perpendiculaires à une même troisième droite, alors elles sont parallèles entre elles.\n• Conclusion : (d1) // (d2).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m13-1',
        question: 'Quel symbole indique que deux droites sont perpendiculaires ?',
        options: ['//', '⊥', '∈'],
        correctIndex: 1,
        explanation: 'Le symbole ⊥ signifie « est perpendiculaire à ».'
      },
      {
        id: 'q-6m13-2',
        question: 'Si (d1) ⊥ (Δ) et (d2) ⊥ (Δ), alors :',
        options: ['(d1) // (d2)', '(d1) ⊥ (d2)', 'On ne peut pas savoir'],
        correctIndex: 0,
        explanation: 'Deux droites perpendiculaires à une même troisième droite sont parallèles entre elles.'
      },
      {
        id: 'q-6m13-3',
        question: 'Si (d1) // (d2) et (d3) ⊥ (d1), que peut-on conclure pour (d3) et (d2) ?',
        options: ['(d3) // (d2)', '(d3) ⊥ (d2)', '(d3) = (d2)'],
        correctIndex: 1,
        explanation: 'Si deux droites sont parallèles, toute perpendiculaire à l’une est perpendiculaire à l’autre.'
      },
      {
        id: 'q-6m13-4',
        question: 'Tout point M situé sur la médiatrice d’un segment [AB] vérifie :',
        options: ['MA = MB', 'MA = AB', 'MB = 2 × MA'],
        correctIndex: 0,
        explanation: 'Tout point de la médiatrice d’un segment est à égale distance de ses deux extrémités.'
      }
    ],
    exercises: [
      {
        id: 'ex-6m13-1',
        title: 'Exercice 1 (Niveau 1 — Construction)',
        statement: 'Trace une droite (d) et place un point A n’appartenant pas à (d).\n1) Construis la droite (d1) passant par A et perpendiculaire à (d).\n2) Construis la droite (d2) passant par A et parallèle à (d).',
        solution: 'Utiliser l’équerre pour (d1) (coder l’angle droit) et la méthode règle + équerre glissée pour (d2). On remarque que (d1) ⊥ (d2).'
      },
      {
        id: 'ex-6m13-2',
        title: 'Exercice 2 (Niveau 2 — Raisonnement)',
        statement: 'On donne trois droites (a), (b) et (c) telles que (a) // (b) et (b) // (c).\nJustifie que (a) // (c).',
        solution: 'Les droites (a) et (c) sont toutes les deux parallèles à une même droite (b). Or deux droites parallèles à une même troisième droite sont parallèles entre elles. Donc (a) // (c).'
      },
      {
        id: 'ex-6m13-3',
        title: 'Exercice 3 (Niveau 3 — Médiatrice)',
        statement: 'Trace un segment [EF] de longueur 6 cm, puis trace sa médiatrice (Δ) qui coupe [EF] en I.\n1) Quelle est la longueur EI ?\n2) Place un point M sur (Δ) tel que MF = 5 cm. Sans mesurer, donne la longueur ME.',
        solution: '1) I est le milieu de [EF], donc EI = 6 ÷ 2 = 3 cm.\n2) M appartient à la médiatrice de [EF], donc il est équidistant de E et de F : ME = MF = 5 cm.'
      },
      {
        id: 'ex-6m13-4',
        title: 'Exercice 4 (Niveau 3 — Les rues d’un quartier de Pikine)',
        statement: 'Sur le plan d’un quartier imaginaire de Pikine, les rues (a) et (c) sont toutes les deux perpendiculaires à la rue (b), et la rue (d) est parallèle à la rue (a).\n1) Que peux-tu dire des rues (a) et (c) ? Justifie.\n2) Que peux-tu dire des rues (d) et (b) ? Justifie.\n3) Un point H est placé sur le plan. Combien de droites passant par H sont parallèles à (b) ? Explique comment la tracer avec l’équerre et la règle.',
        solution: '1) (a) ⊥ (b) et (c) ⊥ (b). Deux droites perpendiculaires à une même droite sont parallèles entre elles : (a) // (c).\n2) (d) // (a) et (a) ⊥ (b). Si deux droites sont parallèles, toute droite perpendiculaire à l’une est perpendiculaire à l’autre : (d) ⊥ (b).\n3) Il n’y en a qu’une seule. On trace d’abord, avec l’équerre, la perpendiculaire (p) à (b) passant par H. Puis on trace, avec l’équerre, la perpendiculaire à (p) passant par H : c’est la parallèle à (b) passant par H.'
      }
    ],
    memo: [
      '⊥ + ⊥ → //   |   // + // → //   |   // + ⊥ → ⊥.',
      'Médiatrice de [AB] : perpendiculaire à (AB) passant par le milieu de [AB].'
    ],
    lexicon: [
      { term: 'Médiatrice', def: 'Droite perpendiculaire à un segment en son milieu.' },
      { term: 'Équidistant', def: 'Situé exactement à la même distance.' }
    ]
  },

  {
    id: '6eme-maths-14-symetrie-orthogonale',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Partie 2 · Leçon 14',
    title: 'Symétrie orthogonale par rapport à une droite',
    description: 'Symétrique d’un point, construction à l’équerre et au compas, axe de symétrie et conservation des mesures.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'geometrie', 'symetrie'],
    objectives: [
      'Construire le symétrique d’un point, d’un segment, d’une droite ou d’un cercle par rapport à une droite (d).',
      'Utiliser les propriétés de conservation (longueurs, alignement, mesures d’angles, aires).',
      'Reconnaître et tracer le ou les axes de symétrie d’une figure simple.'
    ],
    prerequisites: [
      'Savoir tracer une droite perpendiculaire et reporter une longueur au compas (Leçons 11 et 13).'
    ],
    sections: [
      {
        id: 'sec-6m14-def',
        title: '1. Définition et construction du symétrique d’une figure',
        diagram: 'symmetryAxis',
        paragraphs: [
          'Quand on plie une feuille de papier le long d’une droite (d), deux motifs symétriques par rapport à (d) se superposent exactement, comme les deux ailes d’un papillon ou les motifs symétriques d’un pagne tissé.',
          'Pour construire le symétrique d’un segment [AB], d’un triangle ABC ou d’un cercle C(O ; R) par rapport à (d), il suffit de construire le symétrique de ses points clés (extrémités A et B, sommets A, B, C, ou centre O) puis de relier ou de retracer le cercle de même rayon R.'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Symétrique d’un point',
            body: '• Si A ∉ (d), le symétrique de A par rapport à la droite (d) est le point A’ tel que (d) soit la médiatrice du segment [AA’].\n• Si A ∈ (d), le symétrique de A est le point A lui-même (point invariant).'
          },
          {
            type: 'methode',
            title: 'Méthode de construction (équerre + compas)',
            body: '1) Trace la demi-droite perpendiculaire à (d) passant par A ; elle coupe (d) en H.\n2) Au compas (ou à la règle), reporte la longueur AH de l’autre côté de (d) sur cette perpendiculaire : on obtient A’ tel que HA’ = HA.\n3) Code l’angle droit en H et les deux longueurs égales [AH] et [HA’].'
          },
          {
            type: 'exemple',
            title: 'Exemple résolu — Symétrique d’un cercle',
            body: 'Soit le cercle C(O ; 3 cm) et une droite (d) ne passant pas par O.\nPour tracer son symétrique C’ :\n1) On construit le symétrique O’ du centre O par rapport à (d).\n2) Comme la symétrie conserve les longueurs, C’ est le cercle de centre O’ et de même rayon 3 cm.'
          }
        ]
      },
      {
        id: 'sec-6m14-props',
        title: '2. Propriétés de conservation et axes de symétrie',
        paragraphs: [
          'La symétrie orthogonale ne déforme jamais les figures : elle conserve toutes les mesures géométriques (longueurs, angles, alignement, parallélisme, périmètres et aires).'
        ],
        table: {
          headers: ['Figure usuelle', 'Nombre d’axes de symétrie', 'Description des axes'],
          rows: [
            ['Segment [AB]', '2', 'La médiatrice de [AB] et la droite (AB)'],
            ['Triangle isocèle', '1', 'La médiatrice de la base (passe par le sommet principal)'],
            ['Triangle équilatéral', '3', 'Les 3 médiatrices de ses côtés'],
            ['Rectangle (non carré)', '2', 'Les 2 médiatrices des côtés opposés'],
            ['Carré', '4', 'Les 2 médiatrices des côtés et les 2 diagonales'],
            ['Cercle', 'Une infinité', 'Toutes les droites passant par le centre O']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Si l’axe (d) est oblique (penché), ne décale pas le point horizontalement : le segment [AA’] doit TOUJOURS être perpendiculaire à (d) !\n2) Les diagonales d’un rectangle non carré ne sont PAS des axes de symétrie (essaie par pliage : les coins ne coïncident pas).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m14-1',
        question: 'Si A’ est le symétrique de A par rapport à (d) (avec A ∉ (d)), que représente (d) pour [AA’] ?',
        options: ['Une parallèle', 'La médiatrice de [AA’]', 'Un diamètre'],
        correctIndex: 1,
        explanation: 'Par définition, l’axe (d) est la médiatrice de [AA’].'
      },
      {
        id: 'q-6m14-2',
        question: 'Si M appartient à l’axe de symétrie (d), quel est son symétrique ?',
        options: ['Il n’en a pas', 'M lui-même', 'Un point hors de (d)'],
        correctIndex: 1,
        explanation: 'Tout point situé sur l’axe (d) est son propre symétrique.'
      },
      {
        id: 'q-6m14-3',
        question: 'Soit [A’B’] le symétrique du segment [AB] de longueur 5,2 cm. Combien mesure A’B’ ?',
        options: ['2,6 cm', '5,2 cm', '10,4 cm'],
        correctIndex: 1,
        explanation: 'La symétrie orthogonale conserve les longueurs : A’B’ = AB = 5,2 cm.'
      },
      {
        id: 'q-6m14-4',
        question: 'Combien d’axes de symétrie possède un rectangle (non carré) ?',
        options: ['1', '2', '4'],
        correctIndex: 1,
        explanation: 'Un rectangle possède 2 axes de symétrie (les médiatrices de ses côtés), alors qu’un carré en possède 4.'
      }
    ],
    exercises: [
      {
        id: 'ex-6m14-1',
        title: 'Exercice 1 (Niveau 1 — Construction)',
        statement: 'Trace une droite (d) et un segment [AB] ne coupant pas (d) tel que AB = 4 cm. Construis le symétrique [A’B’] de [AB] par rapport à (d). Quelle est la longueur A’B’ ?',
        solution: 'Construire A’ et B’ à l’équerre et au compas. Comme la symétrie conserve les longueurs, A’B’ = AB = 4 cm.'
      },
      {
        id: 'ex-6m14-2',
        title: 'Exercice 2 (Niveau 2 — Symétrique d’un cercle)',
        statement: 'Un cercle C a pour centre O et pour rayon 3 cm. On construit O’, le symétrique de O par rapport à une droite (d).\nComment tracer facilement le cercle C’ symétrique de C par rapport à (d) ?',
        solution: 'Le symétrique d’un cercle de centre O et de rayon R est le cercle de centre O’ (symétrique de O) et de même rayon R = 3 cm.'
      },
      {
        id: 'ex-6m14-3',
        title: 'Exercice 3 (Niveau 3 — Axes de symétrie)',
        statement: 'Indique le nombre d’axes de symétrie des figures suivantes : un segment [AB], un triangle isocèle (non équilatéral), un triangle équilatéral, un losange (non carré).',
        solution: '• Segment [AB] : 2 axes (sa médiatrice et la droite (AB)).\n• Triangle isocèle : 1 axe.\n• Triangle équilatéral : 3 axes.\n• Losange : 2 axes (ses deux diagonales).'
      },
      {
        id: 'ex-6m14-4',
        title: 'Exercice 4 (Niveau 3 — Les lettres de DAKAR et de THIES)',
        statement: 'On écrit des mots en lettres majuscules d’imprimerie sans empattement. Une lettre peut avoir un axe de symétrie vertical, un axe horizontal, les deux ou aucun.\n1) Pour chaque lettre du mot DAKAR, donne le nombre d’axes de symétrie.\n2) Même question pour chaque lettre du mot THIES.\n3) Compare les deux mots : nombre de lettres ayant au moins un axe de symétrie, puis nombre total d’axes.',
        solution: '1) D : 1 axe (horizontal). A : 1 axe (vertical). K : 1 axe (horizontal). A : 1 axe (vertical). R : aucun axe.\n2) T : 1 axe (vertical). H : 2 axes (vertical et horizontal). I : 2 axes (vertical et horizontal). E : 1 axe (horizontal). S : aucun axe.\n3) Dans DAKAR, 4 lettres sur 5 ont au moins un axe, et il y a 1 + 1 + 1 + 1 + 0 = 4 axes au total. Dans THIES, 4 lettres sur 5 ont au moins un axe, et il y a 1 + 2 + 2 + 1 + 0 = 6 axes au total. Le nombre de lettres est le même, mais THIES a plus d’axes en tout.'
      }
    ],
    memo: [
      'A’ symétrique de A par rapport à (d) ⇔ (d) est la médiatrice de [AA’].',
      'La symétrie orthogonale conserve longueurs, alignement, angles et aires.'
    ],
    lexicon: [
      { term: 'Axe de symétrie', def: 'Droite selon laquelle une figure se superpose exactement à elle-même par pliage.' },
      { term: 'Point invariant', def: 'Point qui est confondu avec sa propre image (situé sur l’axe).' }
    ]
  },

  {
    id: '6eme-maths-15-les-angles',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Partie 2 · Leçon 15',
    title: 'Les angles',
    description: 'Vocabulaire, mesure au rapporteur en degrés, nature des angles (aigu, droit, obtus, plat), bissectrice.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'geometrie', 'angles'],
    objectives: [
      'Nommer un angle (sommet et côtés) et connaître les différents types d’angles.',
      'Mesurer et construire un angle à l’aide du rapporteur en degrés (°).',
      'Construire la bissectrice d’un angle (au rapporteur ou au compas).'
    ],
    prerequisites: [
      'Connaître la notion de demi-droite (Leçon 11).'
    ],
    sections: [
      {
        id: 'sec-6m15-nature',
        title: '1. Vocabulaire, notation et classification des angles',
        diagram: 'anglesTypes',
        paragraphs: [
          'Quand on ouvre une paire de ciseaux, les deux lames forment un angle dont le sommet est la vis centrale. Plus on ouvre les lames, plus la mesure de l’angle augmente, quelle que soit la longueur des lames.',
          'Un angle est formé par deux demi-droites [OA) et [OB) de même origine O, appelée le sommet. Dans la notation AÔB (ou BÔA), la lettre du milieu O désigne toujours le sommet.'
        ],
        table: {
          headers: ['Nature de l’angle', 'Mesure en degrés', 'Exemple'],
          rows: [
            ['Angle nul', '0°', 'Les deux demi-droites sont confondues'],
            ['Angle aigu', 'Entre 0° et 90°', '35° ; 60° ; 89°'],
            ['Angle droit', '90°', 'Angle d’une équerre (90° = 100 gr)'],
            ['Angle obtus', 'Entre 90° et 180°', '110° ; 135°'],
            ['Angle plat', '180°', 'Les deux côtés forment une droite']
          ]
        },
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Utiliser le rapporteur sans se tromper de graduation',
            body: '1) Place le centre (viseur) du rapporteur exactement sur le sommet O.\n2) Aligne le 0° d’une graduation sur le premier côté [OA).\n3) Suis CETTE MÊME graduation (0°, 10°, 20°…) jusqu’au second côté [OB).\n4) Contrôle à l’œil : si l’angle est aigu, la mesure doit être inférieure à 90° ; s’il est obtus, elle doit être supérieure à 90°.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Lire la mauvaise échelle du rapporteur (par exemple lire 130° au lieu de 50° pour un angle aigu).\n2) Oublier que la lettre centrale désigne le sommet : l’angle ABC a pour sommet B, et non A.'
          }
        ]
      },
      {
        id: 'sec-6m15-bissectrice',
        title: '2. Bissectrice d’un angle et angles particuliers',
        paragraphs: [
          'La bissectrice d’un angle est la demi-droite issue du sommet qui partage cet angle en deux angles adjacents de même mesure. Deux angles sont adjacents s’ils ont le même sommet, un côté commun et sont situés de part et d’autre de ce côté commun.',
          'On peut tracer la bissectrice soit au rapporteur (en divisant la mesure par 2), soit uniquement au compas et à la règle.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Tracer la bissectrice au compas',
            body: '1) Pique en O (sommet) et trace un arc qui coupe les deux côtés en A et B (OA = OB).\n2) En gardant un écartement suffisant, pique en A puis en B pour tracer deux arcs à l’intérieur de l’angle ; ils se coupent en I.\n3) Trace la demi-droite [OI) : c’est la bissectrice de AÔB.'
          },
          {
            type: 'exemple',
            title: 'Exemple résolu — Calculer avec une bissectrice',
            body: 'Soit un angle obtus MÔN = 124° et sa bissectrice [OP).\n1) Quelle est la mesure de MÔP ? → MÔP = 124° ÷ 2 = 62°.\n2) Quelle est la nature de MÔP ? → Comme 62° < 90°, MÔP est un angle aigu.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m15-1',
        question: 'Dans l’angle EFG, quel point est le sommet ?',
        options: ['E', 'F', 'G'],
        correctIndex: 1,
        explanation: 'La lettre du milieu (F) désigne toujours le sommet de l’angle.'
      },
      {
        id: 'q-6m15-2',
        question: 'Un angle de 125° est un angle :',
        options: ['Aigu', 'Droit', 'Obtus'],
        correctIndex: 2,
        explanation: '125° est compris entre 90° et 180° : c’est un angle obtus.'
      },
      {
        id: 'q-6m15-3',
        question: 'La bissectrice d’un angle droit le partage en deux angles de :',
        options: ['45° chacun', '90° chacun', '30° chacun'],
        correctIndex: 0,
        explanation: '90° ÷ 2 = 45°.'
      },
      {
        id: 'q-6m15-4',
        question: 'Quelle est la mesure d’un angle plat ?',
        options: ['90°', '180°', '360°'],
        correctIndex: 1,
        explanation: 'Un angle plat mesure 180°.'
      }
    ],
    exercises: [
      {
        id: 'ex-6m15-1',
        title: 'Exercice 1 (Niveau 1 — Nature des angles)',
        statement: 'Classe les angles suivants en aigus, droits, obtus ou plats : 42° ; 90° ; 158° ; 180° ; 15° ; 91°.',
        solution: 'Aigus : 42°, 15°.\nDroit : 90°.\nObtus : 158°, 91°.\nPlat : 180°.'
      },
      {
        id: 'ex-6m15-2',
        title: 'Exercice 2 (Niveau 2 — Construction et bissectrice)',
        statement: '1) Construis au rapporteur un angle xOy de mesure 80°.\n2) Construis sa bissectrice [Oz). Quelle est la mesure de xOz ?',
        solution: '1) Tracer [Ox), placer le rapporteur en O et marquer 80°, tracer [Oy).\n2) Marquer 80 ÷ 2 = 40° pour tracer [Oz). On a xOz = zOy = 40°.'
      },
      {
        id: 'ex-6m15-3',
        title: 'Exercice 3 (Niveau 3 — Angles adjacents)',
        statement: 'Les angles AOB et BOC sont adjacents. Sachant que AOB = 38° et AOC = 90°, calcule BOC.',
        solution: 'BOC = AOC − AOB = 90° − 38° = 52°.'
      },
      {
        id: 'ex-6m15-4',
        title: 'Exercice 4 (Niveau 3 — Le cap d’une pirogue)',
        statement: 'Une pirogue quitte la plage de Soumbédioune, à Dakar, en direction du nord. Le pêcheur tourne ensuite de 35° vers l’est (mesure choisie pour l’exercice). On rappelle que le nord et l’est forment un angle droit.\n1) Quelle est la mesure de l’angle entre la nouvelle direction et l’est ?\n2) Le pêcheur tourne encore de 60° vers l’est. Quelle est la mesure de l’angle entre la direction de départ (le nord) et sa direction finale ? Quelle est la nature de cet angle ?\n3) Construis cet angle au rapporteur.',
        solution: '1) 90° − 35° = 55°. La nouvelle direction fait un angle de 55° avec l’est.\n2) 35° + 60° = 95°. Cet angle est supérieur à 90° et inférieur à 180° : il est obtus.\n3) On trace une demi-droite [Ox) (direction du nord), on place le centre du rapporteur en O avec le zéro sur [Ox), on marque le point à 95° et on trace la demi-droite [Oy) passant par ce point.'
      }
    ],
    memo: [
      'Aigu < 90° ; Droit = 90° ; 90° < Obtus < 180° ; Plat = 180°.',
      'Bissectrice = demi-droite qui coupe l’angle en deux parts égales.'
    ],
    lexicon: [
      { term: 'Degré (°)', def: 'Unité usuelle de mesure des angles.' },
      { term: 'Bissectrice', def: 'Demi-droite issue du sommet qui partage un angle en deux angles égaux.' }
    ]
  },

  /* ============================================================================
   * LOTS 6 & 7 — Leçons 16 à 19
   * ============================================================================ */
  {
    id: '6eme-maths-16-polygones',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Partie 2 · Leçon 16',
    title: 'Les polygones',
    description: 'Triangles particuliers, quadrilatères usuels (parallélogramme, rectangle, losange, carré), périmètres et constructions.',
    duration: '12 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'geometrie', 'polygones'],
    objectives: [
      'Reconnaître et construire les triangles particuliers (rectangle, isocèle, équilatéral).',
      'Connaître les propriétés des côtés, des angles et des diagonales du rectangle, du losange, du carré et du parallélogramme.',
      'Calculer le périmètre d’un polygone.'
    ],
    prerequisites: [
      'Maîtriser les droites perpendiculaires, parallèles et les angles (Leçons 13 et 15).'
    ],
    sections: [
      {
        id: 'sec-6m16-triangles',
        title: '1. Les triangles et leurs particularités',
        paragraphs: [
          'Dans l’architecture de nos maisons ou sur les ponts métalliques, le triangle est la forme la plus solide : c’est un polygone à 3 côtés et 3 sommets. Un polygone est une figure plane fermée délimitée par des segments appelés côtés.',
          'Pour nommer un polygone, on cite ses sommets à la suite en tournant toujours dans le même sens autour de la figure (par exemple ABCD, jamais ACBD si C et B ne se suivent pas).'
        ],
        table: {
          headers: ['Triangle particulier', 'Propriété caractéristique', 'Remarque'],
          rows: [
            ['Triangle rectangle', 'Possède 1 angle droit (90°)', 'Le côté opposé à l’angle droit est l’hypoténuse'],
            ['Triangle isocèle', 'Possède 2 côtés de même longueur', 'Ses 2 angles à la base ont la même mesure'],
            ['Triangle équilatéral', 'Possède 3 côtés de même longueur', 'Ses 3 angles mesurent 60° chacun']
          ]
        },
        callouts: [
          {
            type: 'methode',
            title: 'Consigne — Construire un triangle connaissant ses 3 côtés',
            body: 'Pour tracer ABC avec AB = 6 cm, AC = 4 cm, BC = 5 cm :\n1) Trace [AB] de 6 cm.\n2) Prends au compas un rayon de 4 cm et trace un arc de centre A.\n3) Prends un rayon de 5 cm et trace un arc de centre B.\n4) Le point C est à l’intersection des deux arcs.'
          }
        ]
      },
      {
        id: 'sec-6m16-quadri',
        title: '2. Quadrilatères usuels et périmètres',
        diagram: 'polygonsSet',
        paragraphs: [
          'Un polygone à 4 côtés est un quadrilatère. Pour comparer le rectangle, le losange, le carré et le parallélogramme, on observe à la fois leurs côtés, leurs angles et leurs diagonales.',
          'Le périmètre d’un polygone est la somme des longueurs de tous ses côtés.'
        ],
        formula: 'Périmètre rectangle = 2 × (L + l)   |   Périmètre carré = 4 × c',
        callouts: [
          {
            type: 'propriete',
            title: 'Propriétés des quadrilatères',
            body: '• Parallélogramme : côtés opposés parallèles et de même longueur ; diagonales qui se coupent en leur milieu.\n• Rectangle : 4 angles droits ; diagonales de même longueur se coupant en leur milieu.\n• Losange : 4 côtés de même longueur ; diagonales perpendiculaires se coupant en leur milieu.\n• Carré : à la fois rectangle ET losange (4 angles droits et 4 côtés égaux).'
          },
          {
            type: 'exemple',
            title: 'Exemple résolu — Retrouver une dimension à partir du périmètre',
            body: 'Une cour d’école rectangulaire a un périmètre P = 90 m et une longueur L = 28 m. Quelle est sa largeur l ?\n1) Le demi-périmètre vaut L + l = 90 ÷ 2 = 45 m.\n2) Donc l = 45 − 28 = 17 m. Vérification : 2 × (28 + 17) = 2 × 45 = 90 m.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne confonds pas losange et carré : un losange a 4 côtés égaux mais n’a pas forcément d’angles droits.\n2) Pour retrouver la largeur d’un rectangle à partir du périmètre, divise d’abord le périmètre par 2 avant de soustraire la longueur !'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m16-1',
        question: 'Quel quadrilatère possède 4 côtés de même longueur et des diagonales perpendiculaires (pas forcément d’angle droit) ?',
        options: ['Le rectangle', 'Le losange', 'Le trapèze'],
        correctIndex: 1,
        explanation: 'Un losange a 4 côtés égaux et des diagonales perpendiculaires.'
      },
      {
        id: 'q-6m16-2',
        question: 'Quel est le périmètre d’un terrain rectangulaire de 25 m sur 15 m ?',
        options: ['40 m', '80 m', '375 m'],
        correctIndex: 1,
        explanation: 'P = 2 × (25 + 15) = 2 × 40 = 80 m.'
      },
      {
        id: 'q-6m16-3',
        question: 'Un triangle équilatéral de côté 4,5 cm a un périmètre de :',
        options: ['9 cm', '13,5 cm', '18 cm'],
        correctIndex: 1,
        explanation: '3 × 4,5 = 13,5 cm.'
      },
      {
        id: 'q-6m16-4',
        question: 'Tout carré est aussi :',
        options: ['Un rectangle et un losange', 'Un triangle', 'Un cercle'],
        correctIndex: 0,
        explanation: 'Le carré réunit les propriétés du rectangle (4 angles droits) et du losange (4 côtés égaux).'
      }
    ],
    exercises: [
      {
        id: 'ex-6m16-1',
        title: 'Exercice 1 (Niveau 1 — Construction au compas)',
        statement: 'Construis un triangle équilatéral EFG de côté 5 cm, puis calcule son périmètre.',
        solution: 'Tracer [EF] = 5 cm, puis deux arcs de rayon 5 cm centrés en E et F pour obtenir G. Périmètre = 3 × 5 = 15 cm.'
      },
      {
        id: 'ex-6m16-2',
        title: 'Exercice 2 (Niveau 2 — Périmètre d’un jardin)',
        statement: 'Un jardin carré a un périmètre de 48 m. Quelle est la longueur d’un côté de ce jardin ?',
        solution: 'Côté = Périmètre ÷ 4 = 48 ÷ 4 = 12 m.'
      },
      {
        id: 'ex-6m16-3',
        title: 'Exercice 3 (Niveau 3 — Reconnaître un quadrilatère)',
        statement: 'Un quadrilatère ABCD a ses diagonales [AC] et [BD] qui se coupent en leur milieu O, vérifient AC = BD = 6 cm et sont perpendiculaires.\nQuelle est la nature précise de ABCD ?',
        solution: '• Diagonales se coupant en leur milieu et de même longueur → rectangle.\n• Diagonales perpendiculaires → losange.\nDonc ABCD est un carré.'
      },
      {
        id: 'ex-6m16-4',
        title: 'Exercice 4 (Niveau 3 — Clôturer un champ du fleuve Sénégal)',
        statement: 'Un cultivateur de la vallée du fleuve Sénégal veut clôturer un champ ABCD qui a quatre angles droits, avec AB = 40 m et BC = 25 m (valeurs choisies pour l’exercice).\n1) Quelle est la nature de ABCD ? Quelles sont les longueurs de CD et de DA ?\n2) Calcule le périmètre du champ.\n3) Le grillage est vendu en rouleaux de 25 m à 18 500 FCFA le rouleau. Combien de rouleaux faut-il acheter ? Quel est le coût total ?',
        solution: '1) Un quadrilatère qui a quatre angles droits est un rectangle. Ses côtés opposés sont égaux : CD = AB = 40 m et DA = BC = 25 m.\n2) Périmètre : 2 × (40 + 25) = 2 × 65 = 130 m.\n3) 130 ÷ 25 = 5,2. Avec 5 rouleaux on n’a que 125 m, ce qui ne suffit pas : il faut 6 rouleaux. Coût : 6 × 18 500 = 111 000 FCFA.'
      }
    ],
    memo: [
      'Carré = Rectangle + Losange.',
      'Périmètre = somme des longueurs de tous les côtés du contour.'
    ],
    lexicon: [
      { term: 'Polygone', def: 'Figure plane fermée limitée par des segments.' },
      { term: 'Diagonale', def: 'Segment reliant deux sommets non consécutifs d’un polygone.' }
    ]
  },

  {
    id: '6eme-maths-17-les-aires',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Partie 2 · Leçon 17',
    title: 'Les aires',
    description: 'Unités d’aire (m², cm², km², ha), conversions et formules d’aire du carré, du rectangle, du triangle et du disque.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'geometrie', 'aires'],
    objectives: [
      'Distinguer le périmètre (contour) et l’aire (surface intérieure).',
      'Convertir des unités d’aire (2 chiffres par colonne : 1 m² = 100 dm² = 10 000 cm²).',
      'Calculer l’aire d’un carré, d’un rectangle, d’un triangle rectangle/quelconque et d’un disque.'
    ],
    prerequisites: [
      'Maîtriser la multiplication des nombres décimaux (Leçon 5) et les polygones (Leçon 16).'
    ],
    sections: [
      {
        id: 'sec-6m17-unites',
        title: '1. Notion d’aire et conversions d’unités',
        paragraphs: [
          'L’aire d’une figure mesure l’étendue de sa surface intérieure, à ne pas confondre avec son périmètre (la longueur du contour). L’unité principale est le mètre carré (m²), c’est-à-dire l’aire d’un carré de 1 m de côté.',
          'En agriculture au Sénégal (par exemple pour les rizières de la vallée du fleuve), on utilise l’hectare (ha) et l’are (a) : 1 ha = 1 hm² = 10 000 m² et 1 a = 1 dam² = 100 m². Dans le tableau des aires, chaque unité comporte deux colonnes : on décale donc la virgule de 2 rangs par saut d’unité.'
        ],
        table: {
          headers: ['Unité', 'Équivalence en m²', 'Exemple concret'],
          rows: [
            ['1 km²', '1 000 000 m² (100 ha)', 'Surface d’un quartier ou d’une commune'],
            ['1 hm² = 1 ha (hectare)', '10 000 m²', 'Un grand champ agricole (100 m × 100 m)'],
            ['1 dam² = 1 a (are)', '100 m²', 'Une petite parcelle (10 m × 10 m)'],
            ['1 m²', '1 m² = 100 dm² = 10 000 cm²', 'Surface d’une grande table']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) 1 m² = 100 dm² = 10 000 cm² (deux zéros par saut d’unité, pas un seul !).\n2) Avant de multiplier deux longueurs pour calculer une aire, vérifie toujours qu’elles sont exprimées dans la MÊME unité.'
          }
        ]
      },
      {
        id: 'sec-6m17-formules',
        title: '2. Formules d’aire des figures usuelles',
        paragraphs: [
          'Pour calculer l’aire d’une figure complexe, on la découpe en figures simples (rectangles, carrés, triangles) dont on additionne les aires.'
        ],
        table: {
          headers: ['Figure', 'Formule d’aire', 'Exemple'],
          rows: [
            ['Carré de côté c', 'A = c × c = c²', 'c = 5 cm → A = 25 cm²'],
            ['Rectangle (L, l)', 'A = L × l', 'L = 8 m, l = 3,5 m → A = 28 m²'],
            ['Triangle (base b, hauteur h)', 'A = (b × h) ÷ 2', 'b = 6 cm, h = 4 cm → A = 12 cm²'],
            ['Disque de rayon R', 'A = π × R × R (π ≈ 3,14)', 'R = 2 m → A ≈ 12,56 m²']
          ]
        },
        callouts: [
          {
            type: 'exemple',
            title: 'Exemple résolu — Parcelle composée',
            body: 'Un jardin maraîcher est formé d’un rectangle de 40 m sur 25 m prolongé par un triangle rectangle dont les côtés perpendiculaires mesurent 25 m et 12 m.\n• Aire du rectangle : A1 = 40 × 25 = 1 000 m².\n• Aire du triangle : A2 = (25 × 12) ÷ 2 = 150 m².\n• Aire totale : A = 1 000 + 150 = 1 150 m² (soit 11,5 ares).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m17-1',
        question: 'Combien vaut 1 m² en cm² ?',
        options: ['100 cm²', '1 000 cm²', '10 000 cm²'],
        correctIndex: 2,
        explanation: '1 m = 100 cm, donc 1 m² = 100 cm × 100 cm = 10 000 cm².'
      },
      {
        id: 'q-6m17-2',
        question: 'Quelle est l’aire d’un triangle rectangle dont les côtés de l’angle droit mesurent 6 cm et 5 cm ?',
        options: ['30 cm²', '15 cm²', '11 cm²'],
        correctIndex: 1,
        explanation: 'A = (6 × 5) ÷ 2 = 15 cm².'
      },
      {
        id: 'q-6m17-3',
        question: 'Un champ carré mesure 100 m de côté. Quelle est son aire ?',
        options: ['10 000 m² (1 ha)', '400 m²', '1 000 m²'],
        correctIndex: 0,
        explanation: '100 × 100 = 10 000 m² = 1 hectare.'
      },
      {
        id: 'q-6m17-4',
        question: 'Quelle est l’aire approchée d’un disque de rayon 3 cm (π ≈ 3,14) ?',
        options: ['18,84 cm²', '28,26 cm²', '9,42 cm²'],
        correctIndex: 1,
        explanation: 'A = π × R × R ≈ 3,14 × 3 × 3 = 3,14 × 9 = 28,26 cm².'
      }
    ],
    exercises: [
      {
        id: 'ex-6m17-1',
        title: 'Exercice 1 (Niveau 1 — Conversions)',
        statement: 'Convertis :\na) 3,5 m² en dm²\nb) 45 000 m² en ha\nc) 240 cm² en dm²',
        solution: 'a) 3,5 × 100 = 350 dm².\nb) 45 000 ÷ 10 000 = 4,5 ha.\nc) 240 ÷ 100 = 2,4 dm².'
      },
      {
        id: 'ex-6m17-2',
        title: 'Exercice 2 (Niveau 2 — Aire d’un rectangle)',
        statement: 'Une salle de classe mesure 8 m de long et 6,5 m de large. Calcule son aire.',
        solution: 'A = 8 × 6,5 = 52 m².'
      },
      {
        id: 'ex-6m17-3',
        title: 'Exercice 3 (Niveau 3 — Figure composée)',
        statement: 'Une cour a la forme d’un rectangle de 20 m sur 12 m prolongé d’un triangle de base 12 m et de hauteur 5 m.\nCalcule l’aire totale de la cour.',
        solution: 'Aire du rectangle : 20 × 12 = 240 m².\nAire du triangle : (12 × 5) ÷ 2 = 30 m².\nAire totale : 240 + 30 = 270 m².'
      },
      {
        id: 'ex-6m17-4',
        title: 'Exercice 4 (Niveau 3 — Un champ dans les Niayes)',
        statement: 'Un maraîcher des Niayes cultive un champ rectangulaire de 150 m de long et 80 m de large. Il y réserve un carré de 30 m de côté pour sa pépinière (valeurs choisies pour l’exercice).\na) Calcule l’aire du champ en m², puis en hectares.\nb) Calcule l’aire de la pépinière, puis l’aire qui reste pour les légumes.\nc) Il loue ce champ 100 000 FCFA par hectare et par an. Quel loyer annuel paie-t-il ?',
        solution: 'a) Aire du champ : 150 × 80 = 12 000 m². Comme 1 ha = 10 000 m², 12 000 ÷ 10 000 = 1,2 ha.\nb) Aire de la pépinière : 30 × 30 = 900 m². Aire pour les légumes : 12 000 − 900 = 11 100 m².\nc) Loyer : 1,2 × 100 000 = 120 000 FCFA par an.'
      }
    ],
    memo: [
      'Aire rectangle = L × l ; Aire triangle = (b × h) ÷ 2 ; Aire disque = π × R².',
      '1 ha = 10 000 m² ; chaque colonne d’unité d’aire contient 2 chiffres.'
    ],
    lexicon: [
      { term: 'Aire', def: 'Mesure de la surface intérieure d’une figure fermée.' },
      { term: 'Hectare (ha)', def: 'Unité agraire valant 10 000 m² (un carré de 100 m de côté).' }
    ]
  },

  {
    id: '6eme-maths-18-geometrie-espace',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Partie 2 · Leçon 18',
    title: 'La géométrie dans l’espace',
    description: 'Solides usuels (pavé droit, cube, cylindre de révolution), faces, arêtes, sommets, patrons et volumes.',
    duration: '10 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'geometrie', 'espace'],
    objectives: [
      'Décrire un pavé droit, un cube et un cylindre (faces, arêtes, sommets, bases).',
      'Reconnaître et réaliser le patron d’un pavé droit ou d’un cube.',
      'Calculer le volume d’un pavé droit, d’un cube et d’un cylindre, et convertir les unités de volume (m³, dm³, L).'
    ],
    prerequisites: [
      'Savoir calculer l’aire d’un rectangle et d’un disque (Leçon 17).'
    ],
    sections: [
      {
        id: 'sec-6m18-solides',
        title: '1. Solides usuels et patrons',
        diagram: 'solids3d',
        paragraphs: [
          'Une boîte de craies (pavé droit), un dé à jouer (cube) ou un fût d’eau (cylindre) sont des solides à trois dimensions : longueur, largeur et hauteur. Contrairement aux figures planes, ils occupent un volume dans l’espace.',
          'Le patron d’un solide est un dessin à plat qui, une fois découpé et plié selon les arêtes, permet de reconstituer exactement le solide. Le patron d’un cube comporte 6 carrés identiques ; celui d’un cylindre comporte 2 disques de base identiques et 1 rectangle dont la longueur égale le périmètre du cercle de base (2 × π × R).'
        ],
        table: {
          headers: ['Solide', 'Description', 'Formule de volume'],
          rows: [
            ['Pavé droit (L, l, h)', '6 faces rectangulaires, 12 arêtes, 8 sommets', 'V = L × l × h'],
            ['Cube d’arête a', '6 faces carrées identiques, 12 arêtes, 8 sommets', 'V = a × a × a'],
            ['Cylindre (rayon R, hauteur h)', '2 disques de base parallèles + surface latérale', 'V = π × R² × h']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Dans un patron de cube, ne place pas les 6 carrés n’importe comment : deux faces opposées ne doivent pas se chevaucher au pliage.\n2) Pour calculer un volume, exprime toujours L, l et h dans la MÊME unité avant de multiplier !'
          }
        ]
      },
      {
        id: 'sec-6m18-volumes',
        title: '2. Calcul de volumes et conversions (m³, dm³, L)',
        paragraphs: [
          'Le volume mesure la place occupée par un solide. L’unité principale est le mètre cube (m³). Dans le tableau des volumes, chaque unité comporte 3 colonnes : 1 m³ = 1 000 dm³ = 1 000 000 cm³.',
          'Pour les liquides et les capacités, on utilise l’équivalence fondamentale : 1 dm³ = 1 litre (L) et 1 m³ = 1 000 L.'
        ],
        formula: '1 dm³ = 1 L   |   1 m³ = 1 000 dm³ = 1 000 L',
        callouts: [
          {
            type: 'exemple',
            title: 'Exemple résolu — Réservoir d’eau scolaire',
            body: 'Un château d’eau cylindrique de rayon R = 1 m et de hauteur h = 2,5 m alimente une école.\n• Volume en m³ : V = π × R² × h ≈ 3,14 × 1 × 1 × 2,5 = 7,85 m³.\n• Capacité en litres : 7,85 × 1 000 = 7 850 litres.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m18-1',
        question: 'Combien de faces, d’arêtes et de sommets possède un cube ?',
        options: ['6 faces, 12 arêtes, 8 sommets', '6 faces, 8 arêtes, 12 sommets', '4 faces, 8 arêtes, 6 sommets'],
        correctIndex: 0,
        explanation: 'Un cube (comme tout pavé droit) a 6 faces, 12 arêtes et 8 sommets.'
      },
      {
        id: 'q-6m18-2',
        question: 'Quel est le volume d’un cube d’arête 3 cm ?',
        options: ['9 cm³', '27 cm³', '18 cm³'],
        correctIndex: 1,
        explanation: 'V = 3 × 3 × 3 = 27 cm³.'
      },
      {
        id: 'q-6m18-3',
        question: 'Combien de litres d’eau contient un réservoir de 2 m³ ?',
        options: ['200 L', '2 000 L', '20 L'],
        correctIndex: 1,
        explanation: '1 m³ = 1 000 L, donc 2 m³ = 2 000 L.'
      },
      {
        id: 'q-6m18-4',
        question: 'Quelle forme a la face latérale « déroulée » d’un cylindre droit dans son patron ?',
        options: ['Un triangle', 'Un rectangle', 'Un losange'],
        correctIndex: 1,
        explanation: 'La surface latérale d’un cylindre droit se déroule en un rectangle dont la longueur vaut le périmètre du disque de base.'
      }
    ],
    exercises: [
      {
        id: 'ex-6m18-1',
        title: 'Exercice 1 (Niveau 1 — Pavé droit)',
        statement: 'Une caisse a la forme d’un pavé droit de longueur 50 cm, largeur 30 cm et hauteur 20 cm. Calcule son volume en cm³, puis en dm³ (litres).',
        solution: 'V = 50 × 30 × 20 = 30 000 cm³ = 30 dm³ = 30 litres.'
      },
      {
        id: 'ex-6m18-2',
        title: 'Exercice 2 (Niveau 2 — Cylindre)',
        statement: 'Un seau cylindrique a un rayon de 10 cm et une hauteur de 30 cm. Calcule son volume approché en cm³ (π ≈ 3,14), puis en litres.',
        solution: 'V ≈ 3,14 × 10 × 10 × 30 = 9 420 cm³ = 9,42 dm³ = 9,42 litres.'
      },
      {
        id: 'ex-6m18-3',
        title: 'Exercice 3 (Niveau 3 — Patron)',
        statement: 'Combien de carrés de 4 cm de côté faut-il dessiner pour réaliser le patron d’un cube d’arête 4 cm ? Quelle est l’aire totale du papier nécessaire ?',
        solution: 'Il faut 6 carrés identiques. Aire d’une face = 4 × 4 = 16 cm². Aire totale = 6 × 16 = 96 cm².'
      },
      {
        id: 'ex-6m18-4',
        title: 'Exercice 4 (Niveau 3 — Un réservoir d’eau de village)',
        statement: 'Dans un village, un réservoir d’eau a la forme d’un pavé droit de 3 m de long, 2 m de large et 1,5 m de haut (dimensions choisies pour l’exercice).\n1) Calcule son volume en m³.\n2) Convertis ce volume en litres (1 m³ = 1 000 L).\n3) Le village consomme 1 500 L d’eau par jour. Pendant combien de jours le réservoir plein suffit-il ?',
        solution: '1) Volume : 3 × 2 × 1,5 = 9 m³.\n2) 9 m³ = 9 × 1 000 = 9 000 L.\n3) 9 000 ÷ 1 500 = 6. Le réservoir plein suffit pendant 6 jours.'
      }
    ],
    memo: [
      'Pavé droit : V = L × l × h ; Cube : V = a³ ; Cylindre : V = π × R² × h.',
      '1 dm³ = 1 L et 1 m³ = 1 000 L.'
    ],
    lexicon: [
      { term: 'Patron', def: 'Dessin à plat permettant de fabriquer un solide par découpage et pliage.' },
      { term: 'Volume', def: 'Mesure de l’espace occupé par un solide (en m³, dm³, cm³…).' }
    ]
  },

  {
    id: '6eme-maths-19-reperage-sphere',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Partie 2 · Leçon 19',
    title: 'Repérage sur la sphère',
    description: 'Sphère et boule, équateur, parallèles, méridiens, latitude et longitude appliquées au Sénégal.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'geometrie', 'sphere'],
    objectives: [
      'Distinguer une sphère (surface) d’une boule (volume).',
      'Identifier sur un globe terrestre les pôles, l’équateur, les parallèles et les méridiens.',
      'Lire et situer la latitude (Nord/Sud) et la longitude (Est/Ouest) d’un lieu, notamment au Sénégal.'
    ],
    prerequisites: [
      'Connaître la notion de cercle, d’angle et de repérage (Leçons 10, 12 et 15).'
    ],
    sections: [
      {
        id: 'sec-6m19-sphere-boule',
        title: '1. Sphère, boule et grands repères du globe',
        diagram: 'globeCoords',
        paragraphs: [
          'Un ballon de football vide modélise une sphère (seulement l’enveloppe extérieure), tandis qu’une orange pleine modélise une boule (l’enveloppe et tout l’intérieur). La sphère de centre O et de rayon R est l’ensemble des points M de l’espace tels que OM = R.',
          'La Terre est modélisée par une sphère tournant autour de l’axe reliant le pôle Nord (N) au pôle Sud (S). À mi-chemin entre les deux pôles se trouve un grand cercle appelé l’Équateur, qui partage le globe en hémisphère Nord et hémisphère Sud.'
        ],
        table: {
          headers: ['Repère sur le globe', 'Origine (0°)', 'Direction / Mesure'],
          rows: [
            ['Latitude (parallèles)', 'Équateur (0°)', 'Nord (N) ou Sud (S), de 0° à 90°'],
            ['Longitude (méridiens)', 'Méridien de Greenwich (0°)', 'Est (E) ou Ouest (W), de 0° à 180°']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Un parallèle est un cercle parallèle à l’équateur : il mesure la LATITUDE (Nord ou Sud).\n2) Un méridien est un demi-cercle reliant le pôle Nord au pôle Sud : il mesure la LONGITUDE (Est ou Ouest).\n3) On écrit toujours la latitude en premier, puis la longitude.'
          }
        ]
      },
      {
        id: 'sec-6m19-coordonnees',
        title: '2. Lire et placer des coordonnées géographiques au Sénégal',
        paragraphs: [
          'Pour repérer précisément un port, un aéroport ou une ville comme Dakar, Saint-Louis ou Ziguinchor sur une carte ou un GPS, on donne deux nombres appelés coordonnées géographiques : sa latitude (degré Nord ou Sud) et sa longitude (degré Est ou Ouest).',
          'Tout le Sénégal se trouve au nord de l’Équateur (hémisphère Nord) et à l’ouest du méridien de Greenwich.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Exemple résolu — Situer Dakar et Saint-Louis',
            body: '• Dakar : environ 14,7° N ; 17,4° O.\n• Saint-Louis : environ 16,0° N ; 16,5° O.\nOn remarque que Saint-Louis a une latitude plus grande (16,0° N > 14,7° N) : elle est donc située plus au Nord que Dakar.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m19-1',
        question: 'Quelle ligne de référence correspond à la latitude 0° ?',
        options: ['Le méridien de Greenwich', 'L’équateur', 'Le tropique du Cancer'],
        correctIndex: 1,
        explanation: 'L’équateur partage la Terre en hémisphère Nord et hémisphère Sud (latitude 0°).'
      },
      {
        id: 'q-6m19-2',
        question: 'Dans quel hémisphère et de quel côté du méridien de Greenwich se trouve le Sénégal ?',
        options: ['Nord et Ouest', 'Sud et Est', 'Nord et Est'],
        correctIndex: 0,
        explanation: 'Le Sénégal a une latitude Nord (≈ 12° N à 17° N) et une longitude Ouest (≈ 11° O à 17,5° O).'
      },
      {
        id: 'q-6m19-3',
        question: 'Un méridien permet de mesurer :',
        options: ['La latitude', 'La longitude', 'L’altitude'],
        correctIndex: 1,
        explanation: 'Les méridiens indiquent la longitude (Est ou Ouest).'
      },
      {
        id: 'q-6m19-4',
        question: 'Quelle est la latitude du pôle Nord ?',
        options: ['0°', '90° Nord', '180° Nord'],
        correctIndex: 1,
        explanation: 'La latitude varie de 0° (équateur) à 90° aux pôles.'
      }
    ],
    exercises: [
      {
        id: 'ex-6m19-1',
        title: 'Exercice 1 (Niveau 1 — Vocabulaire du globe)',
        statement: 'Associe chaque terme à sa définition : Équateur, Méridien de Greenwich, Latitude, Longitude.',
        solution: '• Équateur : parallèle d’origine (0°).\n• Méridien de Greenwich : méridien d’origine (0°).\n• Latitude : position Nord ou Sud par rapport à l’équateur.\n• Longitude : position Est ou Ouest par rapport au méridien de Greenwich.'
      },
      {
        id: 'ex-6m19-2',
        title: 'Exercice 2 (Niveau 2 — Lire des coordonnées)',
        statement: 'On donne les coordonnées approchées de deux villes : Ville A (16° N ; 16,5° O) et Ville B (12,6° N ; 16,3° O).\nLaquelle est située le plus au nord ? Laquelle est située le plus au sud ?',
        solution: 'Les deux sont dans l’hémisphère Nord : 16° N > 12,6° N, donc la Ville A (proche de Saint-Louis) est plus au nord et la Ville B (proche de Ziguinchor) est plus au sud.'
      },
      {
        id: 'ex-6m19-3',
        title: 'Exercice 3 (Niveau 3 — Sphère et boule)',
        statement: 'Explique la différence entre une sphère (comme une bulle de savon ou la peau d’une orange) et une boule (comme une bille pleine).',
        solution: 'La sphère est uniquement la surface extérieure (points situés à la distance exacte R du centre), tandis que la boule est le solide plein (surface + intérieur, distance ≤ R).'
      }
    ],
    memo: [
      'Latitude = Nord / Sud (parallèles, origine = Équateur 0°).',
      'Longitude = Est / Ouest (méridiens, origine = Greenwich 0°).'
    ],
    lexicon: [
      { term: 'Parallèle', def: 'Cercle imaginaire parallèle à l’équateur.' },
      { term: 'Méridien', def: 'Demi-cercle reliant les deux pôles géographiques.' }
    ]
  }
];
