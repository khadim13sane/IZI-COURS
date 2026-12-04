export const LESSONS_2NDE_PC_PART2 = [
  {
    id: '2nde-pc-14-reflexion-lumiere',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'S',
    title: 'P14. Réflexion de la lumière (Série S)',
    subtitle: 'Réflexion diffuse vs spéculaire, lois de Descartes pour la réflexion et image dans un miroir plan.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer réflexion diffuse (surface mate) et réflexion spéculaire (surface polie, miroir)',
      'Énoncer les deux lois de Descartes pour la réflexion (i = r)',
      'Construire l’image A\' d’un objet A dans un miroir plan (image virtuelle symétrique)'
    ],
    memo: [
      'Lois de la réflexion : 1) Rayon incident, rayon réfléchi et normale au point d’incidence I sont coplanaires ; 2) Angle d’incidence i = angle de réflexion r (mesurés par rapport à la NORMALE !).',
      'Miroir plan : l’image A\' d’un objet réel A est VIRTUELLE et symétrique de A par rapport au plan du miroir.',
      'Champ d’un miroir : ensemble des points de l’espace visibles par un œil donné dans le miroir.'
    ],
    sections: [
      {
        title: '1. Lois de Descartes pour la réflexion',
        body: [
          'Un objet rugueux renvoie la lumière dans toutes les directions (réflexion diffuse). Une surface polie (miroir plan) renvoie la lumière dans une direction privilégiée (réflexion spéculaire).',
          'Soit I le point d’incidence et IN la normale (perpendiculaire) au miroir en I : 1re loi : le rayon incident SI, la normale IN et le rayon réfléchi IR appartiennent au même plan d’incidence ; 2e loi : l’angle de réflexion r égale l’angle d’incidence i (i = r).'
        ],
        table: {
          headers: ['Grandeur / Propriété', 'Miroir plan'],
          rows: [
            ['Relation des angles', 'i = r (mesurés par rapport à la normale)'],
            ['Position de l’image A\'', 'Symétrique orthogonale de A par rapport au plan du miroir'],
            ['Nature de l’image', 'Virtuelle (prolongements des rayons), droite, de même taille']
          ]
        }
      },
      {
        title: '2. Image dans un miroir plan et rotation du miroir',
        body: [
          'Tout rayon issu d’un point objet réel A se réfléchit en semblant provenir du symétrique A\' de A par rapport au miroir : A\' est une image virtuelle, droite et de même grandeur que l’objet. Si on fait tourner un miroir d’un angle α autour d’un axe de son plan, le rayon réfléchi tourne de 2α.'
        ],
        callout: {
          type: 'warning',
          title: 'Angle mesuré par rapport à la NORMALE',
          text: 'Si un rayon fait un angle de 30° avec la SURFACE du miroir, alors l’angle d’incidence vaut i = 90° − 30° = 60° !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-14-1',
        title: 'Exercice 1 : Angle d’incidence et de réflexion',
        prompt: 'Un rayon lumineux frappe un miroir plan en faisant un angle de 25° avec la surface du miroir. Calculez i, r et l’angle entre le rayon incident et le rayon réfléchi.',
        solution: 'i = 90° − 25° = 65°. Donc r = i = 65°. L’angle entre rayon incident et rayon réfléchi vaut i + r = 130°.'
      },
      {
        id: 'ex-2nde-pc-14-2',
        title: 'Exercice 2 : Image dans un miroir plan',
        prompt: 'Vous vous tenez à 1,5 m devant un miroir plan. À quelle distance de vous se trouve votre image ? Si vous reculez de 0,5 m, quelle devient cette distance ?',
        solution: 'L’image est à 1,5 m derrière le miroir, donc à 1,5 + 1,5 = 3,0 m de vous. Si vous reculez de 0,5 m (distance au miroir = 2,0 m), l’image est à 4,0 m de vous.'
      },
      {
        id: 'ex-2nde-pc-14-3',
        title: 'Exercice 3 : Rotation du miroir',
        prompt: 'Un miroir plan reçoit un rayon fixe et tourne de 12°. De quel angle tourne le rayon réfléchi ?',
        solution: 'De 2 × 12° = 24° dans le même sens.'
      }
    ],
    quiz: [
      {
        question: 'Par rapport à quelle droite mesure-t-on les angles d’incidence i et de réflexion r ?',
        options: ['La surface du miroir', 'La normale au miroir au point d’incidence', 'L’horizontale toujours', 'La bissectrice'],
        correctIndex: 1,
        explanation: 'i et r sont toujours mesurés par rapport à la normale (perpendiculaire au miroir).'
      },
      {
        question: 'Comment est l’image d’un objet réel dans un miroir plan ?',
        options: ['Réelle et renversée', 'Virtuelle, droite et symétrique par rapport au miroir', 'Plus petite que l’objet', 'Située sur la surface du miroir'],
        correctIndex: 1,
        explanation: 'Le miroir plan donne une image virtuelle symétrique de même taille.'
      },
      {
        question: 'Si l’angle d’incidence vaut 40°, que vaut l’angle entre le rayon incident et le rayon réfléchi ?',
        options: ['40°', '80°', '50°', '90°'],
        correctIndex: 1,
        explanation: 'i = r = 40°, donc i + r = 80°.'
      },
      {
        question: 'Si un miroir tourne d’un angle α, de quel angle tourne le rayon réfléchi ?',
        options: ['α/2', 'α', '2α', '4α'],
        correctIndex: 2,
        explanation: 'La déviation du rayon réfléchi est le double de l’angle de rotation du miroir (2α).'
      }
    ],
    lexicon: [
      { term: 'Normale', definition: 'Droite perpendiculaire à la surface réfléchissante au point d’incidence I.' },
      { term: 'Image virtuelle', definition: 'Image formée par le prolongement géométrique des rayons (non projetable sur un écran).' },
      { term: 'Réflexion spéculaire', definition: 'Réflexion directionnelle nette sur une surface polie (miroir).' },
      { term: 'Champ d’un miroir', definition: 'Région de l’espace visible par réflexion pour une position donnée de l’œil.' }
    ]
  },
  {
    id: '2nde-pc-15-refraction-dispersion',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'S',
    title: 'P15. Réfraction – Dispersion de la lumière (Série S)',
    subtitle: 'Indice n = c/v, lois de Snell-Descartes (n1 sin i1 = n2 sin i2), réflexion totale, fibre optique et prisme.',
    duration: '7 h',
    difficulty: 'Avancé',
    objectives: [
      'Définir l’indice de réfraction n = c / v d’un milieu transparent',
      'Appliquer la loi de Snell-Descartes n1 · sin(i1) = n2 · sin(i2)',
      'Calculer l’angle limite de réfraction (réflexion totale dans une fibre optique) et expliquer la dispersion par un prisme'
    ],
    memo: [
      'Indice de réfraction : n = c / v ≥ 1 (n_air ≈ 1 ; n_eau ≈ 1,33 ; n_verre ≈ 1,5).',
      'Snell-Descartes : n1 · sin(i1) = n2 · sin(i2).',
      'Réflexion totale (uniquement si n1 > n2 et i1 > i_lim) : sin(i_lim) = n2 / n1.'
    ],
    sections: [
      {
        title: '1. Réfraction et lois de Snell-Descartes',
        body: [
          'La réfraction est le changement de direction de la lumière lorsqu’elle traverse la surface de séparation (dioptre) entre deux milieux transparents d’indices différents (n = c / v).',
          '1re loi : le rayon incident, la normale et le rayon réfracté sont dans le même plan. 2e loi : n1 · sin(i1) = n2 · sin(i2). Quand la lumière passe vers un milieu plus réfringent (n2 > n1, ex. air -> eau), le rayon réfracté se rapproche de la normale (i2 < i1).'
        ],
        table: {
          headers: ['Phénomène', 'Condition', 'Relation / Application'],
          rows: [
            ['Réfraction air -> milieu n', 'n1 = 1, n2 = n', 'sin(i1) = n · sin(i2)'],
            ['Réflexion totale', 'n1 > n2 ET i1 > i_lim', 'sin(i_lim) = n2 / n1 (fibre optique, mirages, diamants)'],
            ['Dispersion par prisme', 'n dépend de la longueur d’onde λ', 'Lumière blanche décomposée (rouge moins dévié, violet plus dévié)']
          ]
        }
      },
      {
        title: '2. Angle limite et réflexion totale (fibre optique)',
        body: [
          'Lorsque la lumière passe d’un milieu plus réfringent vers un milieu moins réfringent (n1 > n2, ex. verre -> air ou cœur -> gaine d’une fibre optique), i2 > i1. Lorsque i2 atteint 90°, i1 atteint l’angle limite i_lim tel que sin(i_lim) = n2 / n1. Pour tout i1 > i_lim, il n’y a plus de rayon réfracté : toute la lumière subit une réflexion totale ! C’est le principe des câbles sous-marins à fibre optique.'
        ]
      },
      {
        title: '3. Dispersion de la lumière blanche par un prisme',
        body: [
          'L’indice n d’un verre varie légèrement avec la couleur (longueur d’onde) de la lumière : plus élevé pour le violet que pour le rouge. Un prisme sépare donc les radiations de la lumière blanche en un spectre continu (arc-en-ciel).'
        ],
        callout: {
          type: 'warning',
          title: 'Condition de la réflexion totale',
          text: 'La réflexion totale ne peut JAMAIS se produire en passant de l’air (n = 1) vers l’eau ou le verre : il faut obligatoirement n1 > n2 !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-15-1',
        title: 'Exercice 1 : Loi de Snell-Descartes',
        prompt: 'Un rayon passe de l’air (n1 = 1) dans de l’eau (n2 = 1,33) avec i1 = 30°. Calculez sin(i2) et i2.',
        solution: '1 · sin(30°) = 1,33 · sin(i2) => sin(i2) = 0,5 / 1,33 ≈ 0,376 => i2 ≈ 22,1°.'
      },
      {
        id: 'ex-2nde-pc-15-2',
        title: 'Exercice 2 : Angle limite verre-air',
        prompt: 'Calculez l’angle limite i_lim pour un rayon passant du verre (n1 = 1,50) dans l’air (n2 = 1,00).',
        solution: 'sin(i_lim) = n2 / n1 = 1,00 / 1,50 = 0,667 => i_lim ≈ 41,8°.'
      },
      {
        id: 'ex-2nde-pc-15-3',
        title: 'Exercice 3 : Vitesse dans le verre',
        prompt: 'Quelle est la vitesse de la lumière dans un verre d’indice n = 1,50 ?',
        solution: 'v = c / n = (3,0 × 10^8) / 1,50 = 2,0 × 10^8 m/s.'
      }
    ],
    quiz: [
      {
        question: 'Quelle est l’expression de la deuxième loi de Snell-Descartes ?',
        options: ['n1 / sin(i1) = n2 / sin(i2)', 'n1 · sin(i1) = n2 · sin(i2)', 'n1 · i1 = n2 · i2', 'sin(i1) + sin(i2) = 1'],
        correctIndex: 1,
        explanation: 'n1 · sin(i1) = n2 · sin(i2).'
      },
      {
        question: 'Dans quel cas la réflexion totale est-elle possible ?',
        options: ['De l’air vers l’eau', 'D’un milieu plus réfringent (n1) vers un milieu moins réfringent (n2 < n1) avec i1 > i_lim', 'Toujours pour i1 = 0°', 'Uniquement dans le vide'],
        correctIndex: 1,
        explanation: 'Il faut n1 > n2 et un angle d’incidence supérieur à l’angle limite.'
      },
      {
        question: 'Dans le spectre dispersé par un prisme, quelle radiation est la plus déviée ?',
        options: ['Le rouge', 'Le violet', 'Le vert', 'Le jaune'],
        correctIndex: 1,
        explanation: 'L’indice du verre est plus grand pour les courtes longueurs d’onde (violet) que pour le rouge.'
      },
      {
        question: 'Quelle application technologique majeure repose sur la réflexion totale ?',
        options: ['La fibre optique', 'Le dynamomètre', 'L’ampèremètre', 'Le calorimètre'],
        correctIndex: 0,
        explanation: 'La lumière est guidée dans le cœur de la fibre par réflexions totales successives.'
      }
    ],
    lexicon: [
      { term: 'Indice de réfraction (n)', definition: 'Rapport c / v caractérisant la réfringence d’un milieu transparent.' },
      { term: 'Dioptre', definition: 'Surface séparant deux milieux transparents d’indices différents.' },
      { term: 'Réflexion totale', definition: 'Renvoi intégral de la lumière sans réfraction lorsque i1 > i_lim (n1 > n2).' },
      { term: 'Dispersion', definition: 'Séparation d’une lumière polychromatique en ses composantes colorées par un prisme.' }
    ]
  },
  {
    id: '2nde-pc-16-c1-melanges-corps-purs',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'C1. Mélanges et corps purs',
    subtitle: 'Mélanges homogènes/hétérogènes, techniques de séparation, corps purs simples/composés et électrolyse de l’eau.',
    duration: '5 h',
    difficulty: 'Facile',
    objectives: [
      'Distinguer mélange homogène, mélange hétérogène et corps pur (paliers de changement d’état)',
      'Choisir la technique de séparation adaptée (décantation, filtration, distillation, chromatographie)',
      'Distinguer corps pur simple (O2, Fe) et corps pur composé (H2O, NaCl) via l’électrolyse de l’eau'
    ],
    memo: [
      'Corps pur : température de fusion et d’ébullition constantes à pression fixée (palier horizontal). Mélange : température varie pendant le changement d’état.',
      'Séparations : hétérogène solide-liquide (décantation, filtration) ; homogène liquide-liquide (distillation fractionnée) ; colorants (chromatographie).',
      'Électrolyse de l’eau : 2 H2O -> 2 H2 (cathode −, 2 volumes) + O2 (anode +, 1 volume) => l’eau est un corps pur COMPOSÉ.'
    ],
    sections: [
      {
        title: '1. Mélanges et méthodes de séparation',
        body: [
          'Un mélange réunit plusieurs espèces chimiques. Il est hétérogène si on distingue à l’œil nu plusieurs phases (eau boueuse, eau + huile), et homogène s’il ne présente qu’une seule phase (eau salée, air, laiton).',
          'Pour isoler les constituants : décantation (gravité, ampoule à décanter pour liquides non miscibles), filtration (solide en suspension), vaporisation/cristallisation (sel marin au lac Rose), distillation (différence de températures d’ébullition) et chromatographie (différence d’entraînement par un éluant).'
        ],
        table: {
          headers: ['Technique', 'Type de mélange séparé', 'Principe physique'],
          rows: [
            ['Filtration', 'Hétérogène solide + liquide', 'Taille des particules retenues par le filtre'],
            ['Ampoule à décanter', 'Hétérogène de 2 liquides non miscibles', 'Différence de densité (ex. huile / eau)'],
            ['Distillation', 'Homogène (eau + sel ou eau + alcool)', 'Différence de volatilité / point d’ébullition'],
            ['Chromatographie', 'Homogène (colorants, encres)', 'Différence de solubilité/migration sur support']
          ]
        }
      },
      {
        title: '2. Corps purs simples et composés',
        body: [
          'Un corps pur est constitué d’une seule espèce chimique et change d’état à température constante (0 °C et 100 °C pour l’eau pure sous 1 atm). L’électrolyse de l’eau montre qu’elle se décompose en deux gaz différents (dihydrogène H2 à la cathode −, volume double, et dioxygène O2 à l’anode +) : l’eau est donc un corps pur COMPOSÉ (H2O), tandis que O2 et H2 sont des corps purs SIMPLES.'
        ],
        callout: {
          type: 'tip',
          title: 'Tests des gaz de l’électrolyse',
          text: 'Dihydrogène H2 (2 volumes à la cathode −) : « aboie » (petite détonation) à l’approche d’une flamme. Dioxygène O2 (1 volume à l’anode +) : ravive une bûchette incandescente.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-16-1',
        title: 'Exercice 1 : Choisir la séparation',
        prompt: 'Quelle technique utiliser pour séparer : 1) de l’eau et de l’huile d’arachide — 2) du sable et de l’eau — 3) de l’eau et de l’éthanol ?',
        solution: '1) Décantation dans une ampoule à décanter. 2) Filtration. 3) Distillation fractionnée.'
      },
      {
        id: 'ex-2nde-pc-16-2',
        title: 'Exercice 2 : Électrolyse de l’eau',
        prompt: 'Lors de l’électrolyse de l’eau, on recueille 24 mL de gaz à la cathode. Quel est ce gaz et quel volume de gaz obtient-on à l’anode ?',
        solution: 'À la cathode (−) : dihydrogène H2 (24 mL). À l’anode (+) : dioxygène O2 de volume moitié = 12 mL.'
      },
      {
        id: 'ex-2nde-pc-16-3',
        title: 'Exercice 3 : Simple ou Composé ?',
        prompt: 'Classez en corps pur simple, corps pur composé ou mélange : dioxyde de carbone (CO2), fer (Fe), air, eau pure (H2O).',
        solution: 'Corps pur simple : Fe. Corps purs composés : CO2, H2O. Mélange homogène : air.'
      }
    ],
    quiz: [
      {
        question: 'Comment reconnaît-on un corps pur sur sa courbe d’ébullition à pression constante ?',
        options: ['La température augmente sans arrêt', 'La courbe présente un palier horizontal à température constante', 'La courbe descend', 'Le liquide change de couleur'],
        correctIndex: 1,
        explanation: 'Un corps pur change d’état à température fixe (palier).'
      },
      {
        question: 'Quel gaz se forme à la cathode (−) en volume double lors de l’électrolyse de l’eau ?',
        options: ['Le dioxygène O2', 'Le dihydrogène H2', 'Le diazote N2', 'Le chlore Cl2'],
        correctIndex: 1,
        explanation: '2 H2O -> 2 H2 (cathode) + O2 (anode).'
      },
      {
        question: 'Quelle technique permet de séparer deux liquides miscibles ayant des températures d’ébullition différentes ?',
        options: ['La filtration', 'La distillation', 'La décantation simple', 'Le tamisage'],
        correctIndex: 1,
        explanation: 'La distillation sépare les constituants selon leur température d’ébullition.'
      },
      {
        question: 'Le dioxygène (O2) est :',
        options: ['Un mélange', 'Un corps pur simple', 'Un corps pur composé', 'Une solution'],
        correctIndex: 1,
        explanation: 'O2 n’est formé que d’un seul type d’atomes (oxygène).'
      }
    ],
    lexicon: [
      { term: 'Corps pur simple', definition: 'Corps pur constitué d’atomes d’un seul élément chimique (Fe, O2, C).' },
      { term: 'Corps pur composé', definition: 'Corps pur formé d’au moins deux éléments chimiques différents (H2O, NaCl).' },
      { term: 'Distillation', definition: 'Séparation d’un mélange liquide homogène par vaporisation puis condensation.' },
      { term: 'Chromatographie', definition: 'Technique séparant les constituants d’un mélange par migration différentielle.' }
    ]
  },
  {
    id: '2nde-pc-17-c2-atomes-classification',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'C2. Éléments, atomes et classification périodique',
    subtitle: 'Structure de l’atome (Z, A), isotopes, couches électroniques (K, L, M), ions et tableau périodique.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Déterminer la composition d’un atome ou d’un ion à partir de son symbole ^A_Z X',
      'Établir la structure électronique (couches K, L, M) des 18 premiers éléments',
      'Expliquer l’organisation du tableau périodique (périodes, colonnes/familles) et la règle du duet/octet'
    ],
    memo: [
      '^A_Z X : Z protons (+), A nucléons (protons + neutrons => N = A − Z), et Z électrons (−) pour l’atome neutre.',
      'Couches électroniques : K (max 2 e−), L (max 8 e−), M (max 8 e− pour Z ≤ 18).',
      'Tableau périodique : même ligne (période) = même nombre de couches ; même colonne (famille) = même nombre d’électrons de valence.'
    ],
    sections: [
      {
        title: '1. L’atome, les isotopes et les ions',
        body: [
          'Un atome comprend un noyau très petit (~10^−15 m) concentrant presque toute la masse, formé de Z protons (+) et N = A − Z neutrons (0), entouré d’un nuage de Z électrons (−) dans un rayon ~10^−10 m (structure lacunaire).',
          'Des isotopes ont même numéro atomique Z (même élément) mais des nombres de neutrons différents (A différent, ex. carbone 12 et carbone 14). Un atome qui gagne des électrons devient un anion (−) ; s’il en perd, un cation (+).'
        ],
        table: {
          headers: ['Famille chimique (colonne)', 'Électrons externes', 'Comportement / Stabilité'],
          rows: [
            ['Alcalins (col. 1 : Li, Na, K)', '1 électron externe', 'Perdent 1 e− -> cations +1 (Na+)'],
            ['Halogènes (col. 17 / VII : F, Cl)', '7 électrons externes', 'Gagnent 1 e− -> anions −1 (Cl−)'],
            ['Gaz nobles (col. 18 / VIII : He, Ne, Ar)', '2 (He) ou 8 e− externes', 'Couche saturée -> chimiquement inertes']
          ]
        }
      },
      {
        title: '2. Couches électroniques et classification périodique',
        body: [
          'Les électrons se répartissent sur les couches K (2 max), L (8 max), M (8 max pour Z ≤ 18). Pour atteindre la stabilité des gaz nobles (règle du duet : 2 e− sur K ; règle de l’octet : 8 e− sur la dernière couche), les atomes forment des ions ou des liaisons covalentes.',
          'Dans le tableau périodique de Mendeleïev (classé par Z croissant), les éléments d’une même colonne ont le même nombre d’électrons externes (couche de valence) et donc des propriétés chimiques voisines.'
        ],
        callout: {
          type: 'info',
          title: 'Exemple de lecture de ^23_11 Na+',
          text: 'Z = 11 (11 protons), A = 23 (23 − 11 = 12 neutrons). Atome neutre : 11 e− (K2 L8 M1). Ion Na+ (1 charge +) : il a perdu 1 e− -> 10 e− (K2 L8, octet saturé).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-17-1',
        title: 'Exercice 1 : Composition d’un atome et d’un ion',
        prompt: 'Donnez le nombre de protons, neutrons et électrons de ^35_17 Cl puis de l’ion ^35_17 Cl−.',
        solution: 'Cl : 17 protons, 35 − 17 = 18 neutrons, 17 électrons (K2 L8 M7). Cl− : 17 protons, 18 neutrons, 18 électrons (K2 L8 M8).'
      },
      {
        id: 'ex-2nde-pc-17-2',
        title: 'Exercice 2 : Situer dans le tableau périodique',
        prompt: 'L’atome de magnésium a Z = 12. Donnez sa structure électronique, sa ligne, sa colonne et l’ion qu’il forme.',
        solution: 'Structure : K2 L8 M2. 3 couches -> 3e période (ligne 3) ; 2 e− externes -> 2e colonne (alcalino-terreux). Pour respecter l’octet, il perd 2 e− et forme Mg^2+.'
      },
      {
        id: 'ex-2nde-pc-17-3',
        title: 'Exercice 3 : Isotopes',
        prompt: '^12_6 C et ^14_6 C sont-ils le même élément chimique ? Pourquoi ?',
        solution: 'Oui, ce sont deux isotopes du carbone car ils ont tous deux Z = 6 protons.'
      }
    ],
    quiz: [
      {
        question: 'Combien de neutrons contient le noyau de ^27_13 Al ?',
        options: ['13', '14', '27', '40'],
        correctIndex: 1,
        explanation: 'N = A − Z = 27 − 13 = 14 neutrons.'
      },
      {
        question: 'Quelle est la structure électronique de l’oxygène (Z = 8) ?',
        options: ['K2 L6', 'K4 L4', 'K2 L8', 'K8'],
        correctIndex: 0,
        explanation: '2 électrons sur K et les 6 restants sur L.'
      },
      {
        question: 'Quel point commun partagent tous les éléments d’une même colonne du tableau périodique ?',
        options: ['Le même nombre de neutrons', 'Le même nombre d’électrons sur la couche externe', 'La même masse atomique', 'Le même nombre total de couches'],
        correctIndex: 1,
        explanation: 'La colonne indique la valence (électrons externes), d’où des propriétés chimiques analogues.'
      },
      {
        question: 'Quel ion stable forme l’atome de fluor (Z = 9, K2 L7) pour satisfaire la règle de l’octet ?',
        options: ['F+', 'F−', 'F^2+', 'F^2−'],
        correctIndex: 1,
        explanation: 'Il capte 1 électron pour passer à 8 électrons externes (F−).'
      }
    ],
    lexicon: [
      { term: 'Numéro atomique (Z)', definition: 'Nombre de protons du noyau, caractéristique d’un élément chimique.' },
      { term: 'Isotopes', definition: 'Atomes de même Z (même élément) mais de nombres de masse A différents.' },
      { term: 'Règle de l’octet', definition: 'Tendance des atomes à acquérir 8 électrons sur leur couche externe (2 pour le duet).' },
      { term: 'Gaz noble', definition: 'Élément de la dernière colonne à couche externe saturée, très stable.' }
    ]
  },
  {
    id: '2nde-pc-18-c3-liaisons-chimiques',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'S',
    title: 'C3. Liaisons chimiques (Série S)',
    subtitle: 'Liaison covalente et schéma de Lewis, liaison polarisée et liaison ionique (cristal de NaCl).',
    duration: '4 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Établir le schéma de Lewis de molécules simples (H2, H2O, NH3, CH4, CO2, N2)',
      'Expliquer la polarisation d’une liaison covalente par la différence d’électronégativité',
      'Décrire la liaison ionique et la cohésion d’un cristal ionique (NaCl)'
    ],
    memo: [
      'Valence usuelle (nb de liaisons covalentes) : H (1), O (2 + 2 doublets non liants), N (3 + 1 DNL), C (4 + 0 DNL), Cl (1 + 3 DNL).',
      'Liaison covalente = mise en commun de 2 électrons externes (doublet liant).',
      'Liaison ionique = transfert d’électron(s) créant cations (+) et anions (−) liés par attraction électrostatique (ex. cristal NaCl).'
    ],
    sections: [
      {
        title: '1. La liaison covalente et les schémas de Lewis',
        body: [
          'Pour respecter les règles du duet ou de l’octet, des atomes non métalliques mettent en commun des paires d’électrons de valence : chaque paire partagée forme une liaison covalente (simple, double ou triple). Les électrons externes non engagés forment des doublets non liants.',
          'Dans le schéma de Lewis, on représente chaque doublet liant par un trait entre deux atomes, et chaque doublet non liant par un trait à côté du symbole de l’atome.'
        ],
        table: {
          headers: ['Atome', 'Électrons externes', 'Liaisons covalentes', 'Doublets non liants'],
          rows: [
            ['H (Z=1)', '1', '1', '0'],
            ['C (Z=6)', '4', '4', '0'],
            ['N (Z=7)', '5', '3', '1'],
            ['O (Z=8)', '6', '2', '2'],
            ['Cl (Z=17)', '7', '1', '3']
          ]
        }
      },
      {
        title: '2. Liaison polarisée et liaison ionique',
        body: [
          'Lorsque deux atomes liés ont des électronégativités différentes (capacité à attirer les électrons de la liaison, maximale pour F, O, Cl, N), le doublet se rapproche du plus électronégatif : la liaison est polarisée (charges partielles δ− et δ+, ex. H—Cl ou H—O).',
          'Si la différence est très grande (métal + non-métal, ex. Na et Cl), le transfert d’électron est total : il se forme des ions Na+ et Cl− qui s’assemblent en un réseau cristallin régulier par attraction électrostatique (liaison ionique).'
        ],
        callout: {
          type: 'tip',
          title: 'Vérifier un schéma de Lewis',
          text: 'Comptez toujours 4 doublets (8 électrons) autour de C, N, O, Cl (octet) et 1 doublet (2 électrons) autour de H (duet).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-18-1',
        title: 'Exercice 1 : Schémas de Lewis',
        prompt: 'Décrivez les liaisons et doublets non liants dans H2O, NH3 et CO2.',
        solution: 'H2O : O lié par 2 liaisons simples à 2 H + 2 doublets non liants sur O. NH3 : N lié par 3 liaisons simples à 3 H + 1 doublet non liant sur N. CO2 : O=C=O (2 doubles liaisons sur C + 2 doublets non liants sur chaque O).'
      },
      {
        id: 'ex-2nde-pc-18-2',
        title: 'Exercice 2 : Polarisation',
        prompt: 'Indiquez les charges partielles δ+ et δ− sur la molécule H—Cl (Cl plus électronégatif que H).',
        solution: 'H(δ+) — Cl(δ−).'
      },
      {
        id: 'ex-2nde-pc-18-3',
        title: 'Exercice 3 : Solide ionique',
        prompt: 'Pourquoi un cristal de sel NaCl est-il globalement électriquement neutre ?',
        solution: 'Parce qu’il contient exactement autant d’ions positifs Na+ que d’ions négatifs Cl−.'
      }
    ],
    quiz: [
      {
        question: 'Combien de liaisons covalentes forme habituellement l’atome de carbone (Z = 6) ?',
        options: ['1', '2', '3', '4'],
        correctIndex: 3,
        explanation: 'Avec 4 électrons externes, il lui en manque 4 pour l’octet : il forme 4 liaisons.'
      },
      {
        question: 'Combien de doublets non liants porte l’atome d’oxygène dans la molécule d’eau H2O ?',
        options: ['0', '1', '2', '3'],
        correctIndex: 2,
        explanation: 'O forme 2 liaisons (2 e−) et garde 4 électrons externes en 2 doublets non liants.'
      },
      {
        question: 'Quelle force assure la cohésion d’un cristal ionique comme NaCl ?',
        options: ['La gravitation', 'L’attraction électrostatique entre cations Na+ et anions Cl−', 'La pression atmosphérique', 'Les liaisons triples'],
        correctIndex: 1,
        explanation: 'Les ions de charges opposées s’attirent fortement dans le cristal.'
      },
      {
        question: 'Dans une liaison H—O, quel atome porte la charge partielle négative δ− ?',
        options: ['L’hydrogène H', 'L’oxygène O (plus électronégatif)', 'Aucun', 'Les deux'],
        correctIndex: 1,
        explanation: 'L’oxygène attire plus fortement le doublet liant que l’hydrogène.'
      }
    ],
    lexicon: [
      { term: 'Liaison covalente', definition: 'Mise en commun d’une ou plusieurs paires d’électrons entre deux atomes.' },
      { term: 'Doublet non liant', definition: 'Paire d’électrons de valence appartenant en propre à un seul atome.' },
      { term: 'Électronégativité', definition: 'Tendance d’un atome à attirer vers lui les électrons d’une liaison.' },
      { term: 'Liaison ionique', definition: 'Interaction électrostatique entre ions de signes contraires dans un cristal.' }
    ]
  },
  {
    id: '2nde-pc-19-c4-mole-grandeurs-molaires',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'C4. Mole et grandeurs molaires',
    subtitle: 'Mole et constante d’Avogadro N_A, masse molaire M, quantité de matière n = m/M et volume molaire des gaz V_m.',
    duration: '4 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir la mole et relier nombre d’entités N et quantité de matière n = N / N_A',
      'Calculer une masse molaire moléculaire M et la quantité de matière n = m / M',
      'Utiliser le volume molaire V_m d’un gaz (n = V / V_m) et la densité d’un gaz d = M / 29'
    ],
    memo: [
      'N_A = 6,02 × 10^23 mol^−1. n = N / N_A (en mol).',
      'n = m / M (m en g, M en g/mol).',
      'Pour un gaz : n = V / V_m (V_m = 22,4 L/mol aux CNTP : 0 °C, 1 atm ; ou ~24 L/mol à 20 °C). Densité d’un gaz / air : d = M / 29.'
    ],
    sections: [
      {
        title: '1. La mole et la constante d’Avogadro',
        body: [
          'Les atomes et molécules étant extrêmement petits, les chimistes les comptent par paquets appelés moles (symbole mol). Une mole contient exactement N_A ≈ 6,02 × 10^23 entités (constante d’Avogadro). Pour N entités, n = N / N_A.'
        ],
        table: {
          headers: ['Relation', 'Signification', 'Unités'],
          rows: [
            ['n = N / N_A', 'À partir du nombre d’entités N', 'n (mol), N_A = 6,02×10^23 mol^−1'],
            ['n = m / M', 'À partir de la masse m', 'm (g), M (g/mol)'],
            ['n = V / V_m', 'Pour un gaz uniquement', 'V (L), V_m (L/mol)'],
            ['d = M / 29', 'Densité d’un gaz par rapport à l’air', 'Sans unité (M en g/mol)']
          ]
        }
      },
      {
        title: '2. Masse molaire et volume molaire des gaz',
        body: [
          'La masse molaire atomique M d’un élément est la masse d’une mole de ses atomes (M(H)=1, M(C)=12, M(N)=14, M(O)=16, M(Na)=23, M(Cl)=35,5 g/mol). La masse molaire d’une molécule est la somme des masses molaires de ses atomes (ex. M(H2O) = 2×1 + 16 = 18 g/mol).',
          'D’après la loi d’Avogadro-Ampère, dans les mêmes conditions de température et de pression, une mole de N’IMPORTE QUEL gaz occupe le même volume molaire V_m (22,4 L/mol à 0 °C et 1 atm ; ~24 L/mol à 20 °C). Ainsi n = V / V_m, et la densité par rapport à l’air vaut d = M / 29.'
        ],
        callout: {
          type: 'warning',
          title: 'V / V_m : uniquement pour les GAZ !',
          text: 'N’utilisez JAMAIS n = V / V_m pour un liquide (comme l’eau) ou un solide ! Pour un liquide pur, passez par m = ρ · V puis n = m / M.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-19-1',
        title: 'Exercice 1 : Masse molaire et quantité de matière',
        prompt: 'Calculez la masse molaire du glucose C6H12O6, puis le nombre de moles dans m = 36 g.',
        solution: 'M = 6×12 + 12×1 + 6×16 = 72 + 12 + 96 = 180 g/mol. n = m / M = 36 / 180 = 0,20 mol.'
      },
      {
        id: 'ex-2nde-pc-19-2',
        title: 'Exercice 2 : Volume de gaz et densité',
        prompt: 'Calculez le volume occupé par 0,5 mol de CO2 à 20 °C (V_m = 24 L/mol), puis sa densité par rapport à l’air.',
        solution: 'V = n × V_m = 0,5 × 24 = 12 L. M(CO2) = 12 + 32 = 44 g/mol => d = 44 / 29 ≈ 1,52 (plus dense que l’air).'
      },
      {
        id: 'ex-2nde-pc-19-3',
        title: 'Exercice 3 : Nombre de molécules',
        prompt: 'Combien de molécules d’eau y a-t-il dans 9 g d’eau pure ?',
        solution: 'n = 9 / 18 = 0,5 mol. N = 0,5 × 6,02 × 10^23 = 3,01 × 10^23 molécules.'
      }
    ],
    quiz: [
      {
        question: 'Quelle est la masse molaire de la molécule d’éthanol C2H6O (M(C)=12, H=1, O=16) ?',
        options: ['29 g/mol', '46 g/mol', '30 g/mol', '44 g/mol'],
        correctIndex: 1,
        explanation: '2×12 + 6×1 + 16 = 24 + 6 + 16 = 46 g/mol.'
      },
      {
        question: 'Quel volume occupe 0,25 mol de dioxygène aux CNTP (V_m = 22,4 L/mol) ?',
        options: ['5,6 L', '11,2 L', '22,4 L', '44,8 L'],
        correctIndex: 0,
        explanation: 'V = 0,25 × 22,4 = 5,6 L.'
      },
      {
        question: 'Combien d’atomes contient exactement 1 mole de fer ?',
        options: ['56', '6,02 × 10^23', '22,4', '1,6 × 10^(−19)'],
        correctIndex: 1,
        explanation: '1 mole contient toujours N_A = 6,02 × 10^23 entités.'
      },
      {
        question: 'Lequel de ces gaz est moins dense que l’air (M_air ≈ 29 g/mol) ?',
        options: ['CO2 (M = 44)', 'O2 (M = 32)', 'CH4 (M = 16)', 'Cl2 (M = 71)'],
        correctIndex: 2,
        explanation: 'Pour CH4, d = 16 / 29 ≈ 0,55 < 1.'
      }
    ],
    lexicon: [
      { term: 'Mole (mol)', definition: 'Unité de quantité de matière contenant 6,02 × 10^23 entités.' },
      { term: 'Masse molaire (M)', definition: 'Masse d’une mole d’entités, exprimée en g/mol.' },
      { term: 'Volume molaire (V_m)', definition: 'Volume occupé par une mole de gaz dans des conditions P, T données.' },
      { term: 'CNTP', definition: 'Conditions Normales de Température et de Pression (0 °C et 1 atm).' }
    ]
  },
  {
    id: '2nde-pc-20-c5-reactions-chimiques-bilan',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'C5. Réactions chimiques et équation-bilan',
    subtitle: 'Réactifs/produits, conservation de la masse (Lavoisier), ajustement d’équations et bilan molaire (réactif limitant).',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Écrire et équilibrer une équation-bilan en respectant la conservation des éléments et des charges',
      'Vérifier la loi de conservation de la masse de Lavoisier',
      'Dresser un bilan molaire, identifier le réactif limitant et calculer les quantités produites'
    ],
    memo: [
      'Loi de Lavoisier : « Rien ne se perd, rien ne se crée, tout se transforme » -> conservation des atomes et de la masse totale.',
      'Pour équilibrer : modifier uniquement les coefficients stœchiométriques devant les formules, JAMAIS les indices !',
      'Proportions stœchiométriques pour a A + b B -> c C : n(A)/a = n(B)/b = n(C)/c.'
    ],
    sections: [
      {
        title: '1. Réaction chimique, Lavoisier et équilibrage',
        body: [
          'Lors d’une réaction chimique, les réactifs disparaissent et de nouvelles espèces (produits) se forment par réarrangement des atomes. Les atomes et la charge totale se conservent : la masse totale des réactifs consommés égale la masse totale des produits formés (Lavoisier).',
          'Exemple : combustion du méthane : CH4 + 2 O2 -> CO2 + 2 H2O.'
        ]
      },
      {
        title: '2. Bilan molaire et réactif limitant',
        body: [
          'Les coefficients stœchiométriques indiquent les proportions en moles. Si l’on mélange n0(A) et n0(B) pour a A + b B -> c C, on compare n0(A)/a et n0(B)/b : le plus petit rapport désigne le réactif limitant (celui qui s’épuise en premier et arrête la réaction).'
        ],
        table: {
          headers: ['Cas', 'Comparaison', 'Conséquence'],
          rows: [
            ['Mélange stœchiométrique', 'n0(A)/a = n0(B)/b', 'Les deux réactifs sont totalement consommés'],
            ['A en défaut (limitant)', 'n0(A)/a < n0(B)/b', 'A disparaît totalement ; x_max = n0(A)/a ; il reste B en excès']
          ]
        }
      },
      {
        title: '3. Réactions exothermiques vs endothermiques',
        body: [
          'Une réaction qui libère de la chaleur (combustions) est exothermique ; une réaction qui en absorbe est endothermique.'
        ],
        callout: {
          type: 'warning',
          title: 'Ne jamais modifier les indices !',
          text: 'Pour équilibrer H2 + O2 -> H2O, n’écrivez jamais *H2O2* (c’est de l’eau oxygénée !) ; mettez les coefficients : 2 H2 + O2 -> 2 H2O.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-20-1',
        title: 'Exercice 1 : Équilibrer des équations',
        prompt: 'Équilibrez : 1) Fe + O2 -> Fe3O4 ; 2) C3H8 + O2 -> CO2 + H2O.',
        solution: '1) 3 Fe + 2 O2 -> Fe3O4. 2) C3H8 + 5 O2 -> 3 CO2 + 4 H2O.'
      },
      {
        id: 'ex-2nde-pc-20-2',
        title: 'Exercice 2 : Réactif limitant',
        prompt: 'Pour 2 H2 + O2 -> 2 H2O, on mélange 5 mol de H2 et 2 mol de O2. Quel est le réactif limitant et combien de moles d’eau se forment ?',
        solution: 'n(H2)/2 = 5/2 = 2,5 ; n(O2)/1 = 2/1 = 2. Comme 2 < 2,5, O2 est le réactif limitant. Il se forme 2 × 2 = 4 mol de H2O (et il reste 1 mol de H2).'
      },
      {
        id: 'ex-2nde-pc-20-3',
        title: 'Exercice 3 : Bilan en masse',
        prompt: 'On brûle 12 g de carbone (M=12) dans un excès de dioxygène (C + O2 -> CO2). Quelle masse de CO2 (M=44) obtient-on ?',
        solution: 'n(C) = 12/12 = 1 mol => n(CO2) = 1 mol => m(CO2) = 1 × 44 = 44 g.'
      }
    ],
    quiz: [
      {
        question: 'Quels coefficients équilibrent la combustion de l’éthane : _ C2H6 + _ O2 -> _ CO2 + _ H2O ?',
        options: ['1, 3, 2, 3', '2, 7, 4, 6', '2, 5, 4, 6', '1, 7, 2, 3'],
        correctIndex: 1,
        explanation: '2 C2H6 + 7 O2 -> 4 CO2 + 6 H2O (4 C, 12 H, 14 O de chaque côté).'
      },
      {
        question: 'Qu’est-ce que le réactif limitant ?',
        options: ['Le réactif le plus cher', 'Le réactif qui est totalement consommé en premier et stoppe la réaction', 'Le produit formé en plus grande quantité', 'Un catalyseur'],
        correctIndex: 1,
        explanation: 'Dès que le réactif limitant est épuisé, la réaction s’arrête.'
      },
      {
        question: 'Que conserve toute équation-bilan équilibrée ?',
        options: ['Le volume total des gaz toujours', 'Le nombre d’atomes de chaque élément et la charge électrique totale', 'La couleur des réactifs', 'La température'],
        correctIndex: 1,
        explanation: 'Conservation de la matière (atomes/masse) et de l’électroneutralité.'
      },
      {
        question: 'Si on fait réagir 3 mol de C avec 4 mol de O2 selon C + O2 -> CO2, combien de moles de CO2 se forment ?',
        options: ['4 mol', '3 mol', '7 mol', '1 mol'],
        correctIndex: 1,
        explanation: 'C est limitant (3 < 4), donc il se forme 3 mol de CO2.'
      }
    ],
    lexicon: [
      { term: 'Coefficient stœchiométrique', definition: 'Nombre entier placé devant une formule chimique pour équilibrer l’équation.' },
      { term: 'Réactif limitant', definition: 'Réactif totalement consommé en fin de réaction.' },
      { term: 'Loi de Lavoisier', definition: 'Conservation de la masse totale au cours d’une transformation chimique.' },
      { term: 'Exothermique', definition: 'Transformation libérant de l’énergie thermique vers le milieu extérieur.' }
    ]
  },
  {
    id: '2nde-pc-21-c6-solutions-aqueuses',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'S',
    title: 'C6. Généralités sur les solutions aqueuses (Série S)',
    subtitle: 'Solvant/soluté, concentrations molaire C = n/V et massique C_m = m/V, préparation par dissolution et dilution.',
    duration: '4 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Calculer la concentration molaire C = n / V et la concentration massique C_m = m / V = C · M',
      'Décrire le protocole de préparation d’une solution par dissolution (balance, fiole jaugée)',
      'Appliquer la conservation de la quantité de matière lors d’une dilution : C_mère · V_mère = C_fille · V_fille'
    ],
    memo: [
      'Concentration molaire : C = n / V (mol/L) ; Concentration massique : C_m = m / V (g/L) = C · M.',
      'Dilution : la quantité de soluté se conserve -> n_prélevé = n_fille => C_0 · V_0 = C_1 · V_1.',
      'Facteur de dilution : F = C_0 / C_1 = V_1 / V_0.'
    ],
    sections: [
      {
        title: '1. Concentrations molaire et massique',
        body: [
          'Une solution aqueuse résulte de la dissolution d’un soluté (solide, liquide ou gaz) dans l’eau (solvant). La concentration molaire vaut C = n / V (en mol/L), et la concentration massique (titre massique) vaut C_m = m / V (en g/L). Comme m = n·M, on a toujours C_m = C · M.'
        ],
        table: {
          headers: ['Grandeur / Opération', 'Formule', 'Verrerie de précision'],
          rows: [
            ['Concentration molaire C', 'C = n / V (mol/L)', 'Fiole jaugée (volume V précis)'],
            ['Concentration massique C_m', 'C_m = m / V = C · M (g/L)', 'Balance de précision + fiole jaugée'],
            ['Dilution', 'C_0 · V_0 = C_1 · V_1', 'Pipette jaugée (V_0) + fiole jaugée (V_1)']
          ]
        }
      },
      {
        title: '2. Protocole de dissolution et de dilution',
        body: [
          'Pour préparer 250 mL de solution par dissolution : peser la masse m, l’introduire dans une fiole jaugée de 250 mL avec un entonnoir, rincer à l’eau distillée, dissoudre aux 2/3 par agitation, puis ajuster au trait de jauge et homogénéiser.',
          'Pour diluer une solution mère C_0, on prélève un volume V_0 avec une pipette jaugée et on complète jusqu’au trait d’une fiole jaugée de volume V_1 : C_0 · V_0 = C_1 · V_1.'
        ],
        callout: {
          type: 'warning',
          title: 'Toujours convertir V en LITRES !',
          text: 'Dans C = n / V, si V = 200 mL, écrivez V = 0,200 L. En revanche, dans C_0 · V_0 = C_1 · V_1, il suffit que V_0 et V_1 soient dans la même unité (ex. tous deux en mL).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-21-1',
        title: 'Exercice 1 : Dissolution de NaCl',
        prompt: 'On dissout m = 11,7 g de NaCl (M = 58,5 g/mol) dans V = 500 mL d’eau. Calculez C_m et C.',
        solution: 'C_m = 11,7 / 0,500 = 23,4 g/L. n = 11,7 / 58,5 = 0,20 mol => C = 0,20 / 0,500 = 0,40 mol/L.'
      },
      {
        id: 'ex-2nde-pc-21-2',
        title: 'Exercice 2 : Dilution',
        prompt: 'Quel volume V_0 d’une solution mère C_0 = 2,0 mol/L faut-il prélever pour préparer V_1 = 250 mL de solution fille à C_1 = 0,20 mol/L ?',
        solution: 'V_0 = (C_1 · V_1) / C_0 = (0,20 × 250) / 2,0 = 25 mL.'
      },
      {
        id: 'ex-2nde-pc-21-3',
        title: 'Exercice 3 : Verrerie',
        prompt: 'Quelle verrerie précise utilise-t-on dans l’exercice 2 pour mesurer V_0 = 25 mL et V_1 = 250 mL ?',
        solution: 'Une pipette jaugée de 25 mL et une fiole jaugée de 250 mL.'
      }
    ],
    quiz: [
      {
        question: 'Quelle masse de NaOH (M = 40 g/mol) faut-il pour préparer 500 mL d’une solution à 0,2 mol/L ?',
        options: ['8 g', '4 g', '20 g', '2 g'],
        correctIndex: 1,
        explanation: 'n = C·V = 0,2 × 0,5 = 0,1 mol ; m = 0,1 × 40 = 4 g.'
      },
      {
        question: 'Quelle relation traduit la conservation de la matière lors d’une dilution ?',
        options: ['C_0 / V_0 = C_1 / V_1', 'C_0 · V_0 = C_1 · V_1', 'C_0 + V_0 = C_1 + V_1', 'V_0 = V_1'],
        correctIndex: 1,
        explanation: 'La quantité de soluté prélevée reste identique : n_0 = n_1.'
      },
      {
        question: 'Si C = 0,5 mol/L et M = 60 g/mol, que vaut la concentration massique C_m ?',
        options: ['120 g/L', '30 g/L', '0,5 g/L', '60 g/L'],
        correctIndex: 1,
        explanation: 'C_m = C · M = 0,5 × 60 = 30 g/L.'
      },
      {
        question: 'Quel récipient jaugé sert à préparer un volume précis V_1 d’une solution ?',
        options: ['Un bécher', 'Une fiole jaugée', 'Un tube à essai', 'Un erlenmeyer'],
        correctIndex: 1,
        explanation: 'La fiole jaugée possède un trait de jauge calibré avec précision.'
      }
    ],
    lexicon: [
      { term: 'Concentration molaire', definition: 'Quantité de matière de soluté par litre de solution (mol/L).' },
      { term: 'Concentration massique', definition: 'Masse de soluté dissoute par litre de solution (g/L).' },
      { term: 'Dilution', definition: 'Ajout de solvant (eau) pour diminuer la concentration d’une solution.' },
      { term: 'Facteur de dilution', definition: 'Rapport F = C_mère / C_fille = V_fille / V_mère.' }
    ]
  },
  {
    id: '2nde-pc-22-c7-solution-acide',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'C7. Solution aqueuse acide',
    subtitle: 'Chlorure d’hydrogène et acide chlorhydrique, ion hydronium H3O+ et propriétés des solutions acides.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Écrire l’équation de dissolution du chlorure d’hydrogène HCl dans l’eau : HCl + H2O -> H3O+ + Cl−',
      'Relier le caractère acide à la présence d’ions hydronium H3O+ (ou H+)',
      'Connaître les propriétés chimiques des acides (indicateurs colorés, action sur les métaux Zn/Fe et sur le calcaire)'
    ],
    memo: [
      'Acide chlorhydrique = solution aqueuse d’ions H3O+ et Cl− (pH < 7).',
      'Action sur métaux (Zn, Fe, Al, Mg — mais PAS Cu !) : dégagement de dihydrogène H2 : Zn + 2 H3O+ -> Zn^2+ + H2 + 2 H2O.',
      'Action sur calcaire (CaCO3) : effervescence de CO2. Test des ions Cl− : précipité blanc d’AgCl qui noircit à la lumière.'
    ],
    sections: [
      {
        title: '1. L’acide chlorhydrique et l’ion hydronium H3O+',
        body: [
          'Le gaz chlorure d’hydrogène (HCl) est très soluble dans l’eau (expérience du jet d’eau) : il réagit totalement avec l’eau selon HCl + H2O -> H3O+ + Cl−. L’ion hydronium H3O+ est responsable de l’acidité de la solution (pH < 7).'
        ],
        table: {
          headers: ['Réactif / Test', 'Observation avec l’acide chlorhydrique', 'Espèce mise en évidence'],
          rows: [
            ['BBT (bleu de bromothymol)', 'Vire au JAUNE', 'Milieu acide (H3O+)'],
            ['Zinc ou Fer (métaux)', 'Effervescence (gaz H2 qui détone) + disparition du métal', 'Ion H3O+'],
            ['Calcaire (CaCO3)', 'Effervescence de CO2 (trouble l’eau de chaux)', 'Ion H3O+'],
            ['Nitrate d’argent (Ag+)', 'Précipité blanc qui noircit à la lumière (AgCl)', 'Ion chlorure Cl−']
          ]
        }
      },
      {
        title: '2. Propriétés des acides et sécurité',
        body: [
          'L’acide chlorhydrique attaque de nombreux métaux (fer, zinc, aluminium, magnésium) avec dégagement de H2, mais n’attaque pas le cuivre, l’argent ni l’or. Attention : pour diluer un acide concentré, on verse toujours l’ACIDE dans l’EAU (et jamais l’inverse) pour éviter les projections thermiques.'
        ],
        callout: {
          type: 'warning',
          title: 'Règle de sécurité absolue',
          text: 'Toujours verser l’acide dans l’eau (jamais l’eau dans l’acide concentré) et porter blouse et lunettes.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-22-1',
        title: 'Exercice 1 : Action de HCl sur le zinc',
        prompt: 'On verse un excès d’acide chlorhydrique sur 6,5 g de zinc (M = 65 g/mol). Quel volume de H2 se dégage (V_m = 24 L/mol) ?',
        solution: 'Zn + 2 H3O+ -> Zn^2+ + H2 + 2 H2O. n(Zn) = 6,5 / 65 = 0,10 mol => n(H2) = 0,10 mol => V(H2) = 0,10 × 24 = 2,4 L.'
      },
      {
        id: 'ex-2nde-pc-22-2',
        title: 'Exercice 2 : Identifier une solution',
        prompt: 'Une solution incolore jaunit le BBT et forme un précipité blanc avec AgNO3. Quelle est-elle ?',
        solution: 'BBT jaune => présence d’ions H3O+ (acide) ; précipité blanc avec Ag+ => présence d’ions Cl−. C’est une solution d’acide chlorhydrique.'
      },
      {
        id: 'ex-2nde-pc-22-3',
        title: 'Exercice 3 : Le cuivre',
        prompt: 'Pourquoi utilise-t-on parfois des récipients en cuivre sans qu’ils soient attaqués par l’acide chlorhydrique dilué ?',
        solution: 'Le cuivre est un métal peu réactif (« noble ») qui ne réagit pas avec les ions H3O+ de l’acide chlorhydrique.'
      }
    ],
    quiz: [
      {
        question: 'Quel ion est responsable du caractère acide d’une solution aqueuse ?',
        options: ['HO−', 'H3O+ (hydronium)', 'Cl−', 'Na+'],
        correctIndex: 1,
        explanation: 'L’acidité en solution aqueuse est due à l’ion hydronium H3O+.'
      },
      {
        question: 'Quelle couleur prend le bleu de bromothymol (BBT) dans une solution acide ?',
        options: ['Bleu', 'Vert', 'Jaune', 'Rouge'],
        correctIndex: 2,
        explanation: 'BBT : jaune en milieu acide, vert à pH = 7, bleu en milieu basique.'
      },
      {
        question: 'Quel gaz se dégage lorsqu’on verse de l’acide chlorhydrique sur du zinc ?',
        options: ['O2', 'H2 (dihydrogène)', 'CO2', 'N2'],
        correctIndex: 1,
        explanation: 'Zn + 2 H3O+ -> Zn^2+ + H2 + 2 H2O.'
      },
      {
        question: 'Quel réactif met en évidence l’ion chlorure Cl− ?',
        options: ['Le nitrate d’argent (précipité blanc d’AgCl)', 'La phénolphtaléine', 'L’eau de chaux', 'Le sulfate de cuivre'],
        correctIndex: 0,
        explanation: 'Ag+ + Cl− -> AgCl (précipité blanc noircissant à la lumière).'
      }
    ],
    lexicon: [
      { term: 'Ion hydronium (H3O+)', definition: 'Ion caractéristique des solutions aqueuses acides.' },
      { term: 'Acide chlorhydrique', definition: 'Solution aqueuse contenant les ions H3O+ et Cl−.' },
      { term: 'BBT', definition: 'Bleu de bromothymol, indicateur coloré jaune (acide), vert (neutre), bleu (basique).' },
      { term: 'Effervescence', definition: 'Dégagement rapide de bulles de gaz au sein d’un liquide.' }
    ]
  },
  {
    id: '2nde-pc-23-c8-solution-basique',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'C8. Solution aqueuse basique',
    subtitle: 'Hydroxyde de sodium (soude), ion hydroxyde HO−, tests des cations métalliques et sécurité.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Écrire la dissolution de la soude NaOH dans l’eau : NaOH(s) -> Na+ + HO−',
      'Relier le caractère basique à l’ion hydroxyde HO− (pH > 7, BBT bleu, phénolphtaléine rose violacé)',
      'Utiliser la soude pour identifier les cations métalliques par précipitation (Cu^2+, Fe^2+, Fe^3+, Zn^2+, Al^3+)'
    ],
    memo: [
      'Soude (hydroxyde de sodium) : solution d’ions Na+ et HO− (pH > 7).',
      'Indicateurs : BBT bleu ; phénolphtaléine rose/rouge violacé.',
      'Précipités caractéristiques avec HO− : Cu^2+ (bleu), Fe^2+ (vert), Fe^3+ (rouille/orange), Zn^2+ & Al^3+ (blanc).'
    ],
    sections: [
      {
        title: '1. La soude et l’ion hydroxyde HO−',
        body: [
          'L’hydroxyde de sodium solide (NaOH, pastilles blanches très corrosives et hygroscopiques) se dissout totalement dans l’eau en libérant des ions sodium Na+ et des ions hydroxyde HO−, responsables du caractère basique (pH > 7).'
        ],
        table: {
          headers: ['Cation testé', 'Couleur du précipité avec HO−', 'Formule du précipité'],
          rows: [
            ['Cuivre II (Cu^2+)', 'Bleu', 'Cu(OH)2'],
            ['Fer II (Fe^2+)', 'Vert (rouille à l’air)', 'Fe(OH)2'],
            ['Fer III (Fe^3+)', 'Rouille (brun-rouge)', 'Fe(OH)3'],
            ['Zinc (Zn^2+) / Aluminium (Al^3+)', 'Blanc (Zn(OH)2 soluble dans un excès de soude)', 'Zn(OH)2 / Al(OH)3']
          ]
        }
      },
      {
        title: '2. Précipitation des hydroxydes métalliques',
        body: [
          'En laboratoire, quelques gouttes de soude permettent d’identifier de nombreux cations métalliques grâce à la couleur de l’hydroxyde métallique insoluble qui précipite (ex. Cu^2+ + 2 HO− -> Cu(OH)2 bleu). Attention : la soude attaque aussi l’aluminium et le zinc avec dégagement d’hydrogène à chaud, mais n’attaque pas le fer ni le cuivre.'
        ],
        callout: {
          type: 'warning',
          title: 'Corrosivité de la soude',
          text: 'Les bases concentrées (soude, potasse, eau de Javel) sont aussi corrosives pour la peau et les yeux que les acides forts.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-23-1',
        title: 'Exercice 1 : Identifier un cation',
        prompt: 'Une solution bleue forme un précipité bleu gélatineux lorsqu’on y verse de la soude. Quel ion contient-elle et quelle est l’équation de précipitation ?',
        solution: 'Elle contient l’ion cuivre II (Cu^2+). Équation : Cu^2+ + 2 HO− -> Cu(OH)2(s).'
      },
      {
        id: 'ex-2nde-pc-23-2',
        title: 'Exercice 2 : Préparer une solution de soude',
        prompt: 'Quelle masse de NaOH (M = 40 g/mol) faut-il dissoudre dans 200 mL d’eau pour obtenir C = 0,5 mol/L ?',
        solution: 'n = 0,5 × 0,200 = 0,10 mol => m = 0,10 × 40 = 4,0 g.'
      },
      {
        id: 'ex-2nde-pc-23-3',
        title: 'Exercice 3 : Test à la phénolphtaléine',
        prompt: 'Quelle couleur prend la phénolphtaléine dans l’eau pure puis dans une solution de soude ?',
        solution: 'Incolore dans l’eau pure (neutre) ; rose violacé vif dans la soude (basique).'
      }
    ],
    quiz: [
      {
        question: 'Quel ion caractérise une solution aqueuse basique ?',
        options: ['H3O+', 'HO− (hydroxyde)', 'Cl−', 'SO4^2−'],
        correctIndex: 1,
        explanation: 'Les ions hydroxyde HO− rendent la solution basique (pH > 7).'
      },
      {
        question: 'Quelle est la couleur du précipité d’hydroxyde de fer III Fe(OH)3 ?',
        options: ['Bleu', 'Vert', 'Rouille (brun-rouge)', 'Noir'],
        correctIndex: 2,
        explanation: 'Fe^3+ + 3 HO− -> Fe(OH)3 donne un précipité couleur rouille.'
      },
      {
        question: 'Quelle couleur prend le BBT dans une solution de soude ?',
        options: ['Jaune', 'Vert', 'Bleu', 'Incolore'],
        correctIndex: 2,
        explanation: 'Le BBT vire au bleu en milieu basique.'
      },
      {
        question: 'Quelle est la formule de l’hydroxyde de cuivre II qui précipite en bleu ?',
        options: ['CuOH', 'Cu(OH)2', 'Cu2O', 'CuCl2'],
        correctIndex: 1,
        explanation: 'Cu^2+ nécessite 2 ions HO− pour la neutralité : Cu(OH)2.'
      }
    ],
    lexicon: [
      { term: 'Ion hydroxyde (HO−)', definition: 'Ion caractéristique des solutions aqueuses basiques.' },
      { term: 'Soude', definition: 'Nom usuel de l’hydroxyde de sodium (NaOH).' },
      { term: 'Précipité', definition: 'Solide insoluble apparaissant lors du mélange de deux solutions ioniques.' },
      { term: 'Phénolphtaléine', definition: 'Indicateur coloré incolore en milieu acide/neutre et rose violacé en milieu basique.' }
    ]
  },
  {
    id: '2nde-pc-24-c9-ph-dosage-acido-basique',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'C9. Notion de pH – Indicateurs colorés et dosage',
    subtitle: 'Échelle de pH (0 à 14), mesure, effet de la dilution et principe d’un dosage acido-basique.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Situer une solution sur l’échelle de pH (acide < 7, neutre = 7, basique > 7)',
      'Expliquer l’effet de la dilution sur le pH d’un acide ou d’une base (le pH tend vers 7 sans jamais le franchir !)',
      'Réaliser un dosage acido-basique colorimétrique et appliquer la relation d’équivalence C_a·V_a = C_b·V_b'
    ],
    memo: [
      'À 25 °C : pH < 7 (acide), pH = 7 (neutre), pH > 7 (basique).',
      'Dilution : diluer un acide fait AUGMENTER son pH vers 7 (max 7) ; diluer une base fait DIMINUER son pH vers 7 (min 7).',
      'Dosage H3O+ + HO− -> 2 H2O : à l’équivalence, n(H3O+) = n(HO−) => C_a · V_a = C_b · V_b.'
    ],
    sections: [
      {
        title: '1. Échelle de pH, mesure et dilution',
        body: [
          'Le pH mesure l’acidité d’une solution aqueuse sur une échelle de 0 à 14 (à 25 °C) : plus une solution acide est concentrée en H3O+, plus son pH est petit (proche de 0) ; plus une solution basique est concentrée en HO−, plus son pH est grand (proche de 14). On le mesure au papier pH (approximatif) ou au pH-mètre (précis).',
          'Quand on dilue une solution acide ou basique avec de l’eau pure, son pH se rapproche toujours de 7, sans jamais dépasser 7 !'
        ],
        table: {
          headers: ['Solution courante', 'pH approx.', 'Nature'],
          rows: [
            ['Jus de citron / Vinaigre', '2,2 à 3,0', 'Acide'],
            ['Eau pure / Eau distillée (25 °C)', '7,0', 'Neutre'],
            ['Eau de Javel / Soude', '11 à 14', 'Basique']
          ]
        }
      },
      {
        title: '2. Principe du dosage (titrage) acido-basique',
        body: [
          'Pour déterminer la concentration inconnue C_a d’un acide (volume V_a), on lui ajoute progressivement à la burette une base forte de concentration connue C_b (réaction rapide et totale : H3O+ + HO− -> 2 H2O).',
          'L’équivalence est repérée par le changement brusque de couleur d’un indicateur (ex. BBT du jaune au bleu en passant par le vert). À cet instant précis, les réactifs sont en proportions stœchiométriques : C_a · V_a = C_b · V_bE.'
        ],
        callout: {
          type: 'tip',
          title: 'Relation d’équivalence pour monoacide / monobase',
          text: 'C_a · V_a = C_b · V_bE (pensez à garder V_a et V_bE dans la même unité, par exemple en mL).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-24-1',
        title: 'Exercice 1 : Effet de la dilution',
        prompt: 'Une solution a un pH = 2,5. On ajoute beaucoup d’eau distillée. Son pH peut-il devenir égal à 7,5 ? Pourquoi ?',
        solution: 'Non ! En diluant un acide, le pH augmente et tend vers 7 sans jamais pouvoir dépasser 7.'
      },
      {
        id: 'ex-2nde-pc-24-2',
        title: 'Exercice 2 : Dosage acide-base',
        prompt: 'On dose V_a = 20 mL d’acide chlorhydrique par de la soude à C_b = 0,10 mol/L. L’équivalence est atteinte pour V_bE = 16 mL. Calculez C_a.',
        solution: 'C_a · V_a = C_b · V_bE => C_a = (0,10 × 16) / 20 = 0,08 mol/L.'
      },
      {
        id: 'ex-2nde-pc-24-3',
        title: 'Exercice 3 : Équation du dosage',
        prompt: 'Écrivez l’équation-bilan simplifiée de la réaction entre acide chlorhydrique et soude.',
        solution: 'H3O+ + HO− -> 2 H2O (Na+ et Cl− sont spectateurs).'
      }
    ],
    quiz: [
      {
        question: 'Que se passe-t-il pour le pH d’une solution basique (pH = 12) lorsqu’on la dilue ?',
        options: ['Il augmente vers 14', 'Il diminue en se rapprochant de 7', 'Il devient égal à 2', 'Il ne change pas'],
        correctIndex: 1,
        explanation: 'Diluer une base diminue la concentration en HO−, donc le pH baisse vers 7.'
      },
      {
        question: 'Quelle est l’équation de la réaction support d’un dosage entre acide fort et base forte ?',
        options: ['Na+ + Cl− -> NaCl', 'H3O+ + HO− -> 2 H2O', '2 H2O -> 2 H2 + O2', 'Zn + 2 H+ -> Zn^2+ + H2'],
        correctIndex: 1,
        explanation: 'Les ions hydronium et hydroxyde forment de l’eau.'
      },
      {
        question: 'On dose 10 mL d’acide par une base 0,2 mol/L ; équivalence à V_bE = 15 mL. Que vaut C_a ?',
        options: ['0,3 mol/L', '0,13 mol/L', '1,5 mol/L', '0,2 mol/L'],
        correctIndex: 0,
        explanation: 'C_a = (0,2 × 15) / 10 = 0,3 mol/L.'
      },
      {
        question: 'Quel appareil permet la mesure la plus précise du pH ?',
        options: ['Le papier pH', 'Le pH-mètre étalonné', 'Le thermomètre', 'L’ampèremètre'],
        correctIndex: 1,
        explanation: 'Le pH-mètre donne le pH au dixième ou centième près.'
      }
    ],
    lexicon: [
      { term: 'pH', definition: 'Potentiel hydrogène mesurant l’acidité ou la basicité sur une échelle de 0 à 14.' },
      { term: 'Équivalence', definition: 'Instant du dosage où les réactifs titrant et titré ont été introduits en proportions stœchiométriques.' },
      { term: 'Burette graduée', definition: 'Tube gradué à robinet permettant de verser précisément le réactif titrant.' },
      { term: 'Ions spectateurs', definition: 'Ions présents en solution ne participant pas à la réaction chimique (ex. Na+, Cl−).' }
    ]
  },
  {
    id: '2nde-pc-25-c10-caracterisation-ions',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'S',
    title: 'C10. Caractérisation de quelques ions (Série S)',
    subtitle: 'Couleur propre des ions, tests à la flamme et réactions de précipitation (cations et anions usuels).',
    duration: '3 h',
    difficulty: 'Facile',
    objectives: [
      'Reconnaître quelques ions par leur couleur en solution aqueuse (Cu^2+, Fe^2+, Fe^3+, MnO4−)',
      'Identifier des cations métalliques par le test à la flamme (Na+, K+, Cu^2+, Ca^2+)',
      'Identifier des anions courants par précipitation (Cl−, SO4^2−, CO3^2−)'
    ],
    memo: [
      'Couleurs en solution : Cu^2+ (bleu), Fe^2+ (vert pâle), Fe^3+ (jaune-orangé), MnO4− (violet).',
      'Tests à la flamme : Na+ (jaune vif), Cu^2+ (vert-bleu), K+ (lilas/violet), Ca^2+ (rouge brique).',
      'Anions : Cl− (+ Ag+ -> blanc AgCl) ; SO4^2− (+ Ba^2+ -> blanc BaSO4) ; CO3^2− (+ acide -> CO2 qui trouble l’eau de chaux).'
    ],
    sections: [
      {
        title: '1. Couleur des ions et tests à la flamme',
        body: [
          'Certains ions colorent directement la solution aqueuse : Cu^2+ (bleu), Fe^2+ (vert pâle), Fe^3+ (jaune-rouille), Cr2O7^2− (orange), MnO4− (violet), tandis que Na+, K+, Ca^2+, Zn^2+, Al^3+, Cl−, SO4^2− sont incolores.',
          'Lorsqu’on introduit un fil de platine propre trempé dans un sel au cœur d’une flamme incolore (bec Bunsen), certains cations émettent une couleur caractéristique : jaune intense pour le sodium Na+, vert pour le cuivre Cu^2+, lilas pour K+, rouge brique pour Ca^2+.'
        ],
        table: {
          headers: ['Ion recherché', 'Réactif de test', 'Observation positive'],
          rows: [
            ['Chlorure Cl−', 'Nitrate d’argent (Ag+)', 'Précipité blanc AgCl noircissant à la lumière'],
            ['Sulfate SO4^2−', 'Chlorure de baryum (Ba^2+)', 'Précipité blanc BaSO4 insoluble dans les acides'],
            ['Carbonate CO3^2−', 'Acide chlorhydrique + eau de chaux', 'Effervescence de CO2 troublant l’eau de chaux'],
            ['Cu^2+ / Fe^2+ / Fe^3+', 'Soude (HO−)', 'Précipité bleu / vert / rouille']
          ]
        }
      },
      {
        title: '2. Réactions de précipitation des anions et cations',
        body: [
          'Pour identifier un sel inconnu (cation + anion), on combine un test de cation (à la soude ou à la flamme) et un test d’anion (Ag+ pour Cl−, Ba^2+ pour SO4^2−, acide pour CO3^2−).'
        ],
        callout: {
          type: 'tip',
          title: 'Distinguer AgCl et BaSO4',
          text: 'Les deux forment un précipité blanc ! Mais AgCl (avec Ag+) noircit à la lumière et se dissout dans l’ammoniaque, tandis que BaSO4 (avec Ba^2+) reste blanc et insoluble même en milieu acide.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-25-1',
        title: 'Exercice 1 : Identifier un sel inconnu',
        prompt: 'Une solution bleue donne un précipité bleu avec la soude et un précipité blanc avec le chlorure de baryum (Ba^2+). Quel est le nom et la formule du soluté ?',
        solution: 'Précipité bleu avec HO− => Cu^2+. Précipité blanc avec Ba^2+ => SO4^2−. C’est du sulfate de cuivre II (CuSO4).'
      },
      {
        id: 'ex-2nde-pc-25-2',
        title: 'Exercice 2 : Test à la flamme',
        prompt: 'Une eau minérale donne une flamme jaune vif et un précipité blanc avec AgNO3. Quels deux ions contient-elle ?',
        solution: 'Flamme jaune => Na+. Précipité blanc avec Ag+ => Cl− (chlorure de sodium).'
      },
      {
        id: 'ex-2nde-pc-25-3',
        title: 'Exercice 3 : Carbonate',
        prompt: 'Comment prouver qu’une roche calcaire contient des ions carbonate CO3^2− ?',
        solution: 'On verse quelques gouttes d’acide chlorhydrique : un dégagement gazeux (effervescence) trouble l’eau de chaux (CO2).'
      }
    ],
    quiz: [
      {
        question: 'Quel réactif permet d’identifier les ions sulfate SO4^2− ?',
        options: ['Le nitrate d’argent', 'Le chlorure de baryum (Ba^2+)', 'La soude', 'La phénolphtaléine'],
        correctIndex: 1,
        explanation: 'Ba^2+ + SO4^2− -> BaSO4 (précipité blanc).'
      },
      {
        question: 'Quelle couleur donne l’ion sodium Na+ au test à la flamme ?',
        options: ['Vert émeraude', 'Jaune vif', 'Bleu ciel', 'Violet'],
        correctIndex: 1,
        explanation: 'Le sodium colore intensément la flamme en jaune.'
      },
      {
        question: 'Quelle est la couleur d’une solution contenant des ions Cu^2+ ?',
        options: ['Verte', 'Bleue', 'Rouille', 'Incolore'],
        correctIndex: 1,
        explanation: 'Les ions cuivre II hydratés donnent une couleur bleue.'
      },
      {
        question: 'Un sel donne un précipité vert avec la soude et un précipité blanc avec AgNO3. C’est du :',
        options: ['Sulfate de cuivre', 'Chlorure de fer II (FeCl2)', 'Chlorure de fer III', 'Sulfate de zinc'],
        correctIndex: 1,
        explanation: 'Vert avec HO− => Fe^2+ ; blanc avec Ag+ => Cl−.'
      }
    ],
    lexicon: [
      { term: 'Test à la flamme', definition: 'Identification d’un cation métallique par la couleur qu’il communique à une flamme.' },
      { term: 'Sulfate de baryum (BaSO4)', definition: 'Précipité blanc insolubilisé lors du test des ions sulfate.' },
      { term: 'Eau de chaux', definition: 'Solution d’hydroxyde de calcium qui se trouble en présence de CO2.' },
      { term: 'Analyse qualitative', definition: 'Ensemble de tests visant à identifier la nature des espèces chimiques présentes.' }
    ]
  }
];
