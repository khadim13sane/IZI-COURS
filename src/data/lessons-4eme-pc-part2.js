function buildPcLesson({
  id,
  part,
  chapter,
  title,
  description,
  duration,
  tags,
  objectives,
  prerequisites,
  diagram,
  sections,
  quiz,
  exercises,
  memo,
  lexicon
}) {
  return {
    id,
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'physique-chimie',
    series: 'Tronc commun',
    categoryId: 'cours',
    part,
    chapter,
    title,
    description,
    duration,
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/sciences',
    tags,
    objectives,
    prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)),
    quiz,
    exercises,
    memo,
    lexicon
  };
}

export const LESSONS_4EME_PC_PART2 = [
  buildPcLesson({
    id: '4eme-pc-09-melanges-corps-purs',
    part: 'Partie 5 : Chimie',
    chapter: 'C1 : Mélanges et corps purs',
    title: 'C1. Mélanges et corps purs',
    description: 'Mélanges homogènes et hétérogènes, techniques de séparation (décantation, filtration, distillation), critères de pureté (température de changement d’état constante) et électrolyse/synthèse de l’eau.',
    duration: '6 h',
    tags: ['Mélanges', 'Filtration', 'Distillation', 'Corps pur'],
    objectives: [
      'Distinguer un mélange homogène d’un mélange hétérogène.',
      'Choisir la technique adaptée pour séparer les constituants d’un mélange (décantation, filtration, distillation).',
      'Reconnaître un corps pur grâce à ses constantes physiques (ex. : eau pure bout à 100 °C sous 1 atm).'
    ],
    prerequisites: ['Connaître les changements d’état de l’eau.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Mélanges homogènes et hétérogènes',
        paragraphs: [
          'Un mélange hétérogène laisse voir à l’œil nu au moins deux constituants distincts (eau boueuse, eau + huile, sable + eau). Un mélange homogène ne présente qu’une seule phase uniforme (eau salée, sirop dissous, air).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Séparer les constituants d’un mélange',
        table: {
          headers: ['Technique', 'Type de mélange', 'Principe'],
          rows: [
            ['Décantation', 'Hétérogène (solide lourd ou liquides non miscibles)', 'Laisser reposer : le plus dense tombe au fond (ou ampoule à décanter pour eau/huile)'],
            ['Filtration', 'Hétérogène (liquide + solide en suspension)', 'Un filtre retient le résidu solide et laisse passer le filtrat limpide'],
            ['Distillation', 'Homogène (eau salée, eau + alcool)', 'Vaporiser puis condenser (réfrigérant) pour recueillir le distillat pur']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Corps pur et analyse de l’eau',
        paragraphs: [
          'Un corps pur n’est constitué que d’une seule espèce chimique : sa température de fusion (0 °C pour l’eau pure) et d’ébullition (100 °C) restent constantes pendant le palier de changement d’état.',
          'Par électrolyse, l’eau pure se décompose en deux gaz : le dihydrogène (2 volumes, détone à la flamme) et le dioxygène (1 volume, rallume une bûchette incandescente). L’eau est un corps pur composé.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle technique permet de recueillir de l’eau pure à partir d’eau salée ?', options: ['La filtration', 'La distillation', 'La décantation', 'Le tamisage'], correctIndex: 1, explanation: 'Le sel dissous traverse le filtre ; seule la distillation (évaporation + condensation) sépare l’eau pure du sel.' },
      { id: 'q2', question: 'Comment reconnaît-on un corps pur lors de son ébullition ?', options: ['Sa température augmente sans cesse', 'Sa température reste constante (palier) pendant toute l’ébullition', 'Il change de couleur', 'Il devient solide'], correctIndex: 1, explanation: 'Un corps pur présente un palier de température constante lors d’un changement d’état.' },
      { id: 'q3', question: 'Lors de l’électrolyse de l’eau, quel gaz est produit en volume double ?', options: ['Le dioxygène', 'Le dihydrogène', 'Le diazote', 'Le dioxyde de carbone'], correctIndex: 1, explanation: '2 H2O → 2 H2 + O2 : le volume de dihydrogène est le double de celui de dioxygène.' },
      { id: 'q4', question: 'L’eau et l’huile forment :', options: ['Un mélange homogène', 'Un mélange hétérogène (deux liquides non miscibles)', 'Un corps pur', 'Une solution'], correctIndex: 1, explanation: 'Eau et huile ne se mélangent pas : on distingue deux phases.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Purifier une eau boueuse et salée', statement: 'On dispose d’eau boueuse et salée. Quelles deux étapes successives permettent d’obtenir de l’eau pure ?', solution: '1) Filtration (pour enlever la boue en suspension et obtenir un filtrat limpide mais salé). 2) Distillation (pour séparer l’eau pure du sel dissous).' },
      { id: 'ex2', title: 'Exercice 2 : Identifier les gaz de l’électrolyse', statement: 'Lors de l’électrolyse de l’eau, on recueille 24 mL de gaz à la cathode et 12 mL à l’anode. Nommer chaque gaz.', solution: 'Cathode (volume double) : 24 mL de dihydrogène (H2). Anode : 12 mL de dioxygène (O2).' },
      { id: 'ex3', title: 'Exercice 3 : Eau pure ou eau salée ?', statement: 'Un liquide bout à une température qui monte de 101 °C à 105 °C. Est-ce un corps pur ?', solution: 'Non, c’est un mélange (pas de palier constant à 100 °C).' }
    ],
    memo: ['Hétérogène → décantation, filtration ; Homogène → distillation.', 'Corps pur = température de changement d’état constante.', 'Électrolyse de l’eau : 2 volumes de H2 pour 1 volume de O2.'],
    lexicon: [
      { term: 'Filtrat', def: 'Liquide limpide qui a traversé le filtre lors d’une filtration.' }
    ]
  }),
  buildPcLesson({
    id: '4eme-pc-10-structure-matiere',
    part: 'Partie 5 : Chimie',
    chapter: 'C2 : Structure de la matière',
    title: 'C2. Structure de la matière',
    description: 'Atomes et symboles chimiques (H, C, N, O, Fe, Cu, Na, Cl...), molécules et formules chimiques (H₂O, CO₂, O₂, CH₄), et différence entre corps pur simple et corps pur composé.',
    duration: '3 h',
    tags: ['Atome', 'Molécule', 'Symbole chimique', 'Formule'],
    objectives: [
      'Connaître les symboles des atomes courants et distinguer atome et molécule.',
      'Lire et interpréter une formule chimique (ex. : H₂O, CO₂, C₄H₁₀).',
      'Différencier un corps pur simple d’un corps pur composé.'
    ],
    prerequisites: ['Notion de corps pur.'],
    diagram: 'atomMolecule',
    sections: [
      {
        id: 'sec-1',
        title: '1. L’atome : la brique élémentaire de la matière',
        paragraphs: [
          'Toute matière est constituée de particules infiniment petites appelées atomes. Chaque type d’atome est représenté par un symbole : une majuscule, parfois suivie d’une minuscule (H : Hydrogène, C : Carbone, N : Azote, O : Oxygène, Fe : Fer, Cu : Cuivre, Na : Sodium, Cl : Chlore, S : Soufre).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Les molécules et leurs formules',
        paragraphs: [
          'Une molécule est un assemblage neutre et lié d’au moins deux atomes. Sa formule indique les symboles des atomes et leur nombre en indice en bas à droite (le 1 ne s’écrit pas).',
          'Exemples : H₂O (eau : 2 H + 1 O) ; CO₂ (dioxyde de carbone : 1 C + 2 O) ; O₂ (dioxygène : 2 O) ; CH₄ (méthane : 1 C + 4 H).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Corps pur simple et corps pur composé',
        paragraphs: [
          'Un corps pur simple est formé d’une seule sorte d’atomes (O₂, H₂, Fe). Un corps pur composé est formé d’au moins deux sortes d’atomes différents (H₂O, CO₂, NaCl).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Combien d’atomes au total contient une molécule d’eau H₂O ?', options: ['2', '3', '4', '1'], correctIndex: 1, explanation: '2 atomes d’hydrogène + 1 atome d’oxygène = 3 atomes.' },
      { id: 'q2', question: 'Quel est le symbole chimique du fer ?', options: ['F', 'Fe', 'Fr', 'Fi'], correctIndex: 1, explanation: 'Fer → Fe (du latin ferrum).' },
      { id: 'q3', question: 'Lequel de ces corps est un corps pur simple ?', options: ['H₂O', 'CO₂', 'O₂', 'CH₄'], correctIndex: 2, explanation: 'O₂ ne contient qu’une seule sorte d’atome (l’oxygène).' },
      { id: 'q4', question: 'Que signifie l’écriture « 3 CO₂ » ?', options: ['1 molécule avec 3 carbones', '3 molécules de dioxyde de carbone', '3 atomes d’oxygène', '6 molécules'], correctIndex: 1, explanation: 'Le coefficient placé devant la formule indique le nombre de molécules.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Déchiffrer une formule', statement: 'Donner le nom et le nombre de chaque atome dans une molécule de butane C₄H₁₀.', solution: '4 atomes de carbone (C) et 10 atomes d’hydrogène (H), soit 14 atomes au total.' },
      { id: 'ex2', title: 'Exercice 2 : Simple ou composé ?', statement: 'Classer : N₂, NH₃, H₂, SO₂.', solution: 'Corps purs simples : N₂, H₂. Corps purs composés : NH₃, SO₂.' },
      { id: 'ex3', title: 'Exercice 3 : Symboles', statement: 'Donner le symbole chimique de : Carbone, Azote, Sodium, Chlore.', solution: 'C, N, Na, Cl.' }
    ],
    memo: ['Symbole atomique : Majuscule (+ minuscule éventuelle).', 'Formule chimique : indique la nature et le nombre d’atomes de la molécule.'],
    lexicon: [
      { term: 'Molécule', def: 'Entité chimique électriquement neutre formée d’au moins deux atomes liés entre eux.' }
    ]
  }),
  buildPcLesson({
    id: '4eme-pc-11-mole-grandeurs-molaires',
    part: 'Partie 5 : Chimie',
    chapter: 'C3 : Mole et grandeurs molaires',
    title: 'C3. Mole et grandeurs molaires',
    description: 'Quantité de matière (mole, constante d’Avogadro N_A = 6,02 × 10²³ mol⁻¹), masse molaire atomique et moléculaire (g/mol), volume molaire des gaz et calculs n = m / M.',
    duration: '3 h',
    tags: ['Mole', 'Avogadro', 'Masse molaire', 'Volume molaire'],
    objectives: [
      'Définir la mole et utiliser la constante d’Avogadro N_A = 6,02 × 10²³ mol⁻¹.',
      'Calculer la masse molaire moléculaire M à partir des masses molaires atomiques.',
      'Calculer une quantité de matière n = m / M ou n = V / V_m (pour les gaz).'
    ],
    prerequisites: ['Calculer avec les puissances de 10 et lire une formule chimique.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. La mole et le nombre d’Avogadro',
        paragraphs: [
          'Les atomes et molécules étant minuscules, les chimistes les comptent par « paquets » appelés moles (symbole mol). Une mole contient toujours N_A = 6,02 × 10²³ entités (atomes ou molécules).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Masse molaire M (en g/mol)',
        paragraphs: [
          'La masse molaire est la masse d’une mole d’atomes ou de molécules. Données usuelles : M(H) = 1 g/mol ; M(C) = 12 g/mol ; M(N) = 14 g/mol ; M(O) = 16 g/mol.',
          'La masse molaire d’une molécule est la somme des masses molaires de ses atomes : M(H₂O) = 2×1 + 16 = 18 g/mol ; M(CO₂) = 12 + 2×16 = 44 g/mol.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Relations de quantité de matière n',
        formula: 'n = m / M   (m en g, M en g/mol, n en mol)   |   Gaz : n = V / V_m',
        paragraphs: [
          'Dans les conditions normales (CNTP), 1 mole de n’importe quel gaz occupe le même volume molaire V_m = 22,4 L/mol (environ 24 L/mol à 20 °C).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Combien d’entités contient 1 mole de molécules ?', options: ['1 000', '6,02 × 10²³', '22,4', '12'], correctIndex: 1, explanation: 'Le nombre d’Avogadro vaut N_A ≈ 6,02 × 10²³ mol⁻¹.' },
      { id: 'q2', question: 'Quelle est la masse molaire de CO₂ (M(C)=12, M(O)=16) ?', options: ['28 g/mol', '44 g/mol', '32 g/mol', '40 g/mol'], correctIndex: 1, explanation: '12 + 2 × 16 = 44 g/mol.' },
      { id: 'q3', question: 'Combien de moles représentent 36 g d’eau (M(H₂O) = 18 g/mol) ?', options: ['0,5 mol', '2 mol', '18 mol', '648 mol'], correctIndex: 1, explanation: 'n = m / M = 36 / 18 = 2 mol.' },
      { id: 'q4', question: 'Quel volume occupent 2 moles de dioxygène dans les CNTP (V_m = 22,4 L/mol) ?', options: ['11,2 L', '44,8 L', '22,4 L', '2 L'], correctIndex: 1, explanation: 'V = n × V_m = 2 × 22,4 = 44,8 L.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Masses molaires', statement: 'Calculer M(CH₄) et M(NH₃) avec M(H)=1, M(C)=12, M(N)=14 g/mol.', solution: 'M(CH₄) = 12 + 4×1 = 16 g/mol ; M(NH₃) = 14 + 3×1 = 17 g/mol.' },
      { id: 'ex2', title: 'Exercice 2 : Nombre de moles et masse', statement: 'Quelle est la masse de 0,5 mol de CO₂ (M = 44 g/mol) ?', solution: 'm = n × M = 0,5 × 44 = 22 g.' },
      { id: 'ex3', title: 'Exercice 3 : Volume gazeux', statement: 'Calculer la quantité de matière contenue dans 11,2 L de dihydrogène (V_m = 22,4 L/mol).', solution: 'n = 11,2 / 22,4 = 0,5 mol.' }
    ],
    memo: ['1 mole = 6,02 × 10²³ entités.', 'n = m / M ; pour un gaz : n = V / V_m (22,4 L/mol aux CNTP).'],
    lexicon: [
      { term: 'Mole', def: 'Unité de quantité de matière correspondant à 6,02 × 10²³ entités identiques.' }
    ]
  }),
  buildPcLesson({
    id: '4eme-pc-12-reaction-chimique',
    part: 'Partie 5 : Chimie',
    chapter: 'C4 : Réaction chimique',
    title: 'C4. Réaction chimique',
    description: 'Réactifs et produits, loi de conservation de la masse (Lavoisier), écriture et équilibrage d’équations-bilans simples (combustions du carbone, soufre, dihydrogène, méthane).',
    duration: '6 h',
    tags: ['Réaction chimique', 'Lavoisier', 'Équation-bilan', 'Combustion'],
    objectives: [
      'Identifier les réactifs (qui disparaissent) et les produits (qui se forment) dans une réaction chimique.',
      'Appliquer la loi de Lavoisier (conservation de la masse et des atomes).',
      'Équilibrer une équation-bilan simple à l’aide de coefficients stœchiométriques.'
    ],
    prerequisites: ['Connaître les formules chimiques des molécules courantes.'],
    diagram: 'atomMolecule',
    sections: [
      {
        id: 'sec-1',
        title: '1. Réactifs, produits et loi de Lavoisier',
        paragraphs: [
          'Au cours d’une réaction chimique, des substances de départ (les réactifs) se transforment en nouvelles substances (les produits).',
          'Loi de Lavoisier : « Rien ne se perd, rien ne se crée, tout se transforme. » Au cours d’une réaction chimique, les atomes se conservent en genre et en nombre, donc la masse totale des réactifs consommés est égale à la masse totale des produits formés.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Écrire et équilibrer une équation-bilan',
        paragraphs: [
          'Pour respecter la conservation de chaque sorte d’atome des deux côtés de la flèche, on place des nombres entiers devant les formules (coefficients stœchiométriques), sans JAMAIS modifier les indices des formules !',
          'Exemples : C + O₂ → CO₂ (déjà équilibrée) ; 2 H₂ + O₂ → 2 H₂O ; CH₄ + 2 O₂ → CO₂ + 2 H₂O.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Ne jamais changer les petits chiffres en indice',
            body: 'Pour équilibrer H₂ + O₂ → H₂O, on n’écrit jamais H₂O₂ (ce serait de l’eau oxygénée !), mais 2 H₂ + O₂ → 2 H₂O.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Bilan molaire et massique',
        paragraphs: [
          'L’équation équilibrée 2 H₂ + O₂ → 2 H₂O signifie que 2 moles de dihydrogène réagissent avec 1 mole de dioxygène pour former 2 moles d’eau.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Que stipule la loi de Lavoisier lors d’une réaction chimique ?', options: ['La masse augmente toujours', 'La masse totale des réactifs consommés égale celle des produits formés', 'De nouveaux atomes sont créés', 'Les molécules ne changent pas'], correctIndex: 1, explanation: 'Les atomes se réarrangent sans perte ni création : la masse totale se conserve.' },
      { id: 'q2', question: 'Quelle équation-bilan de formation de l’eau est correctement équilibrée ?', options: ['H₂ + O₂ → H₂O', '2 H₂ + O₂ → 2 H₂O', 'H₂ + O → H₂O', '2 H₂ + 2 O₂ → 2 H₂O'], correctIndex: 1, explanation: '4 atomes H et 2 atomes O de chaque côté.' },
      { id: 'q3', question: 'Dans C + O₂ → CO₂, on brûle 12 g de carbone avec 32 g de dioxygène. Quelle masse de CO₂ obtient-on ?', options: ['20 g', '44 g', '12 g', '32 g'], correctIndex: 1, explanation: '12 + 32 = 44 g par conservation de la masse.' },
      { id: 'q4', question: 'Quels coefficients équilibrent : ... Fe + ... O₂ → ... Fe₂O₃ ?', options: ['2 ; 1 ; 1', '4 ; 3 ; 2', '2 ; 3 ; 1', '3 ; 2 ; 1'], correctIndex: 1, explanation: '4 Fe + 3 O₂ → 2 Fe₂O₃ (4 Fe et 6 O de chaque côté).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Équilibrer des équations', statement: 'Équilibrer : a) ... Al + ... O₂ → ... Al₂O₃ ; b) ... CH₄ + ... O₂ → ... CO₂ + ... H₂O.', solution: 'a) 4 Al + 3 O₂ → 2 Al₂O₃.\nb) CH₄ + 2 O₂ → CO₂ + 2 H₂O.' },
      { id: 'ex2', title: 'Exercice 2 : Conservation de la masse', statement: 'La combustion complète de 16 g de méthane consomme 64 g de dioxygène et produit 44 g de CO₂ et de l’eau. Calculer la masse d’eau formée.', solution: 'm(réactifs) = 16 + 64 = 80 g. Donc m(eau) = 80 - 44 = 36 g.' },
      { id: 'ex3', title: 'Exercice 3 : Bilan molaire', statement: 'Dans 2 C + O₂ → 2 CO, combien de moles de CO obtient-on à partir de 3 moles de dioxygène ?', solution: '1 mol de O₂ donne 2 mol de CO, donc 3 mol de O₂ donnent 6 mol de CO.' }
    ],
    memo: ['Réactifs → Produits.', 'Conservation des atomes et de la masse (Lavoisier).', 'Équilibrer uniquement avec les coefficients devant les formules.'],
    lexicon: [
      { term: 'Réactif', def: 'Substance de départ qui est consommée au cours d’une réaction chimique.' },
      { term: 'Produit', def: 'Nouvelle substance formée au cours d’une réaction chimique.' }
    ]
  })
];
