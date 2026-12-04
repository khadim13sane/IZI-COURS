export const LESSONS_5EME_SVT_PART1 = [
  {
    id: '5eme-svt-01-cadre-de-vie',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Thème I — L’environnement',
    chapter: 'Chapitre 1 : L’environnement',
    title: 'Le cadre de vie',
    description: 'Caractéristiques d’un cadre de vie sain (espace urbain et rural au Sénégal), dégradations liées aux déchets et aux eaux usées, et actions citoyennes d’amélioration.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Cadre de vie', 'Hygiène', 'Déchets', 'Écocitoyenneté'],
    objectives: [
      'Identifier les composantes d’un cadre de vie sain en milieu urbain et rural.',
      'Repérer les facteurs de dégradation du cadre de vie (ordures, eaux stagnantes, bruit).',
      'Proposer des gestes simples et durables pour préserver et améliorer son environnement.'
    ],
    prerequisites: [
      'Connaître les composantes d’un environnement (vivants et non-vivants) vues en 6ème.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Qu’est-ce qu’un cadre de vie sain ?',
        paragraphs: [
          'Le cadre de vie désigne l’espace quotidien où vivent les populations : la maison, l’école, le quartier ou le village, les rues et les espaces verts.',
          'Un cadre de vie sain offre de l’eau potable, un air respirable, des rues propres sans dépôts sauvages d’ordures, un assainissement correct des eaux usées et des arbres qui apportent ombre et fraîcheur.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Les dégradations du cadre de vie et leurs risques',
        paragraphs: [
          'L’accumulation de déchets plastiques, le déversement d’eaux usées dans les rues et la stagnation des eaux de pluie favorisent la prolifération des mouches, des rats et des moustiques (vecteurs du paludisme).',
          'La disparition des arbres augmente aussi l’ensablement, la chaleur en ville et l’érosion des sols.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Risque sanitaire des eaux stagnantes',
            body: 'Les flaques d’eau stagnante pendant l’hivernage constituent des gîtes larvaires pour les moustiques Anophèles responsables du paludisme.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Agir pour améliorer son cadre de vie',
        paragraphs: [
          'Chacun peut agir au collège et dans son quartier : trier et jeter les déchets dans des poubelles fermées, participer aux journées de nettoyage (« set-setal »), planter et arroser des arbres, économiser l’eau et l’électricité.'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'La règle des 3 R pour les déchets',
            body: 'Réduire (éviter les sachets jetables), Réutiliser (bouteilles, sacs en tissu), Recycler (composter les épluchures).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel risque sanitaire majeur entraînent les eaux stagnantes dans un quartier ?',
        options: ['La baisse de température', 'La multiplication des moustiques vecteurs du paludisme', 'L’enrichissement du sol', 'La formation de roches'],
        correctIndex: 1,
        explanation: 'Les moustiques pondent leurs œufs dans les eaux stagnantes.'
      },
      {
        id: 'q2',
        question: 'Lequel de ces gestes améliore durablement le cadre de vie du collège ?',
        options: ['Brûler le plastique dans la cour', 'Planter des arbres et utiliser des poubelles', 'Jeter les eaux usées devant la porte', 'Couper les haies'],
        correctIndex: 1,
        explanation: 'Planter des arbres et gérer les déchets dans des poubelles améliorent l’hygiène et le confort.'
      },
      {
        id: 'q3',
        question: 'Que signifie « composter » des déchets organiques (épluchures, feuilles) ?',
        options: ['Les jeter à la mer', 'Les transformer naturellement en engrais pour le jardin', 'Les brûler', 'Les enfouir avec des piles'],
        correctIndex: 1,
        explanation: 'Le compostage transforme les déchets biodégradables en humus fertile.'
      },
      {
        id: 'q4',
        question: 'Pourquoi les arbres sont-ils essentiels dans le cadre de vie urbain ?',
        options: ['Ils produisent des déchets plastiques', 'Ils donnent de l’ombre, filtrent l’air et embellissent la ville', 'Ils bloquent les eaux usées', 'Ils augmentent le bruit'],
        correctIndex: 1,
        explanation: 'Les arbres rafraîchissent l’air, fixent le sol et améliorent la qualité de l’air.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Diagnostic d’un quartier',
        statement: 'Dans un quartier, on observe des caniveaux bouchés par des sachets plastiques et des eaux stagnantes. Citer deux conséquences et deux solutions.',
        solution: 'Conséquences : débordements/inondations lors des pluies et prolifération de moustiques (paludisme) et mauvaises odeurs.\nSolutions : curer régulièrement les caniveaux lors des opérations de salubrité et interdire le jet de sachets dans les rigoles en installant des poubelles.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Trier les déchets',
        statement: 'Classer ces déchets en « biodégradables » ou « non biodégradables » : épluchures de mangue, bouteille en plastique, feuilles mortes, canette en aluminium.',
        solution: 'Biodégradables : épluchures de mangue, feuilles mortes.\nNon biodégradables : bouteille en plastique, canette en aluminium.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Charte de classe',
        statement: 'Proposer 3 règles simples pour garder ta salle de classe propre toute la semaine.',
        solution: '1) Ne jamais jeter de papiers au sol.\n2) Balayer et aérer la classe à tour de rôle.\n3) Vider la poubelle chaque soir dans le bac du collège.'
      }
    ],
    memo: [
      'Cadre de vie sain = eau potable, air pur, gestion des déchets et eaux usées, espaces verts.',
      'Eaux stagnantes → moustiques → paludisme.',
      'Actions : tri, compostage, reboisement, salubrité.'
    ],
    lexicon: [
      { term: 'Biodégradable', def: 'Se dit d’un déchet qui peut être décomposé naturellement par les micro-organismes.' },
      { term: 'Assainissement', def: 'Ensemble des techniques d’évacuation et de traitement des eaux usées et des déchets.' }
    ]
  },
  {
    id: '5eme-svt-02-pollutions',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Thème I — L’environnement',
    chapter: 'Chapitre 2 : Les pollutions',
    title: 'Les pollutions et leurs conséquences',
    description: 'Types de pollutions (air, eau, sol, sonore), origine des polluants, effets sur la santé humaine et les écosystèmes, et moyens de lutte.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Pollution', 'Air', 'Eau', 'Santé', 'Écosystèmes'],
    objectives: [
      'Distinguer les pollutions de l’air, de l’eau, des sols et la pollution sonore.',
      'Relier chaque type de pollution à ses causes humaines principales.',
      'Expliquer les conséquences des pollutions sur la santé et l’environnement.'
    ],
    prerequisites: [
      'Connaître la notion de chaîne alimentaire et de milieu de vie (6ème).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les principales formes de pollution',
        paragraphs: [
          'Une pollution est une dégradation d’un milieu naturel (air, eau, sol) par l’introduction de substances ou de nuisances (fumées, produits chimiques, déchets, bruit) qui perturbent la vie.'
        ],
        table: {
          headers: ['Milieu touché', 'Sources principales', 'Conséquences'],
          rows: [
            ['Air', 'Gaz d’échappement, usines, brûlage de déchets', 'Asthme, bronchites, réchauffement climatique'],
            ['Eau', 'Eaux usées, engrais, pesticides, hydrocarbures', 'Maladies hydriques (choléra), mort des poissons'],
            ['Sol', 'Piles usagées, plastiques, pesticides excessifs', 'Baisse de fertilité, contamination des récoltes'],
            ['Sonore', 'Klaxons, moteurs, sonorisation excessive', 'Fatigue, troubles du sommeil, baisse d’audition']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Conséquences sur les chaînes alimentaires',
        paragraphs: [
          'Les polluants chimiques (pesticides, métaux lourds) ne disparaissent pas facilement : absorbés par les plantes ou le plancton, ils s’accumulent dans les poissons et les animaux jusqu’à l’être humain.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Moyens de prévention et de lutte',
        paragraphs: [
          'Pour réduire les pollutions : traiter les eaux usées avant leur rejet en mer ou dans les fleuves, entretenir les moteurs, privilégier les transports collectifs et les énergies renouvelables (solaire), et ne jamais brûler les plastiques à l’air libre.'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel type de maladie peut être provoqué par une eau polluée par des eaux usées ?',
        options: ['Une fracture', 'Une maladie hydrique (diarrhée, choléra)', 'La myopie', 'Une otite sonore'],
        correctIndex: 1,
        explanation: 'Les microbes présents dans l’eau souillée provoquent des maladies hydriques.'
      },
      {
        id: 'q2',
        question: 'Pourquoi est-il dangereux de brûler des sachets plastiques dans un quartier ?',
        options: ['Cela refroidit l’air', 'Cela libère des fumées toxiques irritantes pour les poumons', 'Cela produit de l’eau potable', 'Cela fertilise le sol'],
        correctIndex: 1,
        explanation: 'La combustion du plastique dégage des gaz toxiques qui polluent l’air.'
      },
      {
        id: 'q3',
        question: 'Une musique trop forte la nuit relève de :',
        options: ['La pollution des sols', 'La pollution sonore', 'La pollution hydrique', 'L’érosion'],
        correctIndex: 1,
        explanation: 'Les bruits excessifs constituent une pollution sonore nuisible à la santé.'
      },
      {
        id: 'q4',
        question: 'Quelle énergie aide à limiter la pollution de l’air ?',
        options: ['Le charbon', 'L’énergie solaire', 'Le brûlage de pneus', 'Le diesel ancien'],
        correctIndex: 1,
        explanation: 'L’énergie solaire ne rejette pas de fumées polluantes lors de son utilisation.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Relier cause et effet',
        statement: 'Associer chaque cause à sa conséquence : 1) Rejet d’huile de vidange sur le sol ; 2) Fumées d’échappement denses ; 3) Déversement d’eaux usées non traitées dans une rivière.',
        solution: '1) Pollution du sol et des nappes d’eau souterraines.\n2) Pollution de l’air et troubles respiratoires.\n3) Pollution de l’eau et asphyxie des poissons.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Chaîne alimentaire et pollution',
        statement: 'Expliquer pourquoi un humain qui mange un gros poisson pêché dans une baie polluée peut être contaminé.',
        solution: 'Les substances toxiques présentes dans l’eau sont absorbées par les petits organismes, puis concentrées chez les poissons qui les mangent, et enfin ingérées par l’être humain.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Proposer une action locale',
        statement: 'Donner deux mesures concrètes pour réduire la pollution plastique autour d’un marché.',
        solution: '1) Utiliser des paniers ou sacs réutilisables en tissu.\n2) Installer des bacs de collecte dédiés et sensibiliser commerçants et clients.'
      }
    ],
    memo: [
      '4 pollutions : air, eau, sol, sonore.',
      'Les polluants s’accumulent le long des chaînes alimentaires.',
      'Prévention : assainissement, tri, énergies propres.'
    ],
    lexicon: [
      { term: 'Polluant', def: 'Substance ou facteur qui dégrade un milieu naturel et nuit aux êtres vivants.' },
      { term: 'Maladie hydrique', def: 'Maladie transmise par la consommation d’une eau contaminée.' }
    ]
  },
  {
    id: '5eme-svt-03-regimes-alimentaires',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Thème II — La fonction de nutrition',
    chapter: 'Chapitre 3 : L’alimentation chez les animaux',
    title: 'L’alimentation chez les animaux : adaptation aux différents régimes alimentaires',
    description: 'Régimes alimentaires (zoophage/carnivore, phytophage/herbivore, omnivore) et adaptation des dents, du bec et du tube digestif au régime.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Régimes alimentaires', 'Denture', 'Adaptation', 'Tube digestif'],
    objectives: [
      'Classer les animaux selon leur régime alimentaire (phytophage, zoophage, omnivore).',
      'Relier la forme des dents (ou du bec) à la nature des aliments consommés.',
      'Comparer la longueur et l’organisation du tube digestif d’un herbivore et d’un carnivore.'
    ],
    prerequisites: [
      'Connaître les notions d’herbivore, carnivore et omnivore (6ème).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Diversité des régimes alimentaires',
        paragraphs: [
          'Un animal phytophage (herbivore) se nourrit de végétaux (mouton, vache, criquet). Un animal zoophage (carnivore) consomme d’autres animaux (lion, aigle, requin). Un omnivore mange à la fois des aliments d’origine végétale et animale (être humain, porc, singe).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Adaptation de la denture et des pièces buccales',
        paragraphs: [
          'Chez les mammifères, la forme et le rôle des dents reflètent le régime alimentaire :'
        ],
        table: {
          headers: ['Régime', 'Denture caractéristique', 'Rôle'],
          rows: [
            ['Carnivore (lion, chien)', 'Canines longues et pointues ; molaires tranchantes (carnassières)', 'Tuer la proie et déchirer la viande'],
            ['Herbivore (mouton, vache)', 'Pas de canines (barre) ; incisives inférieures tranchantes ; molaires larges et plates', 'Couper l’herbe et la broyer longuement'],
            ['Omnivore (homme)', 'Denture complète : incisives, canines courtes, molaires arrondies', 'Couper, déchirer et broyer tous types d’aliments']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Adaptation du tube digestif et des oiseaux',
        paragraphs: [
          'La viande se digère vite : le tube digestif du carnivore est court et simple. Les végétaux riches en cellulose sont difficiles à digérer : l’herbivore (comme la vache, un ruminant) possède un intestin très long et souvent un estomac à plusieurs poches (panse, bonnet, feuillet, caillette).',
          'Chez les oiseaux, le bec remplace les dents : bec crochu pour déchirer (rapace), bec court et fort pour casser les graines (granivore), bec plat filtrant (canard).'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quelles dents sont très développées chez un carnivore comme le lion ?',
        options: ['Les incisives plates', 'Les canines pointues et les molaires tranchantes', 'Aucune dent', 'Uniquement des molaires plates'],
        correctIndex: 1,
        explanation: 'Les canines servent à saisir/tuer la proie et les carnassières à découper la viande.'
      },
      {
        id: 'q2',
        question: 'Comment appelle-t-on l’espace sans dents entre les incisives et les molaires chez le mouton ?',
        options: ['La panse', 'La barre', 'Le gésier', 'Le jabot'],
        correctIndex: 1,
        explanation: 'La barre remplace les canines absentes chez les herbivores ruminants.'
      },
      {
        id: 'q3',
        question: 'Pourquoi l’intestin d’un herbivore est-il beaucoup plus long que celui d’un carnivore ?',
        options: ['Parce qu’il boit plus d’eau', 'Parce que les végétaux sont plus longs et difficiles à digérer que la viande', 'Parce qu’il court moins vite', 'Parce qu’il n’a pas d’estomac'],
        correctIndex: 1,
        explanation: 'La digestion de la cellulose végétale demande un trajet digestif long et une fermentation.'
      },
      {
        id: 'q4',
        question: 'À quel régime correspond un bec court, conique et robuste ?',
        options: ['Carnivore (rapace)', 'Granivore (mangeur de graines)', 'Piscivore', 'Nectarivore'],
        correctIndex: 1,
        explanation: 'Un bec court et fort permet de casser facilement les graines.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Identifier un crâne inconnu',
        statement: 'On trouve un crâne de mammifère sans canines, avec une barre et de larges molaires plates striées. Quel est son régime alimentaire ? Justifier.',
        solution: 'C’est un herbivore (phytophage) : l’absence de canines (barre) et les larges molaires plates servent à broyer les végétaux.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Comparer deux tubes digestifs',
        statement: 'Un animal A (3 m de long) a un intestin de 45 m ; un animal B (1,5 m de long) a un intestin de 5 m. Lequel est herbivore et lequel est carnivore ?',
        solution: 'A a un intestin très long par rapport à sa taille (15 fois) : il est herbivore. B a un intestin court : il est carnivore.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Bec et régime chez les oiseaux',
        statement: 'Associer chaque oiseau à son bec : pélican, épervier, moineau.',
        solution: 'Épervier : bec crochu et tranchant (carnivore). Moineau : bec court et conique (granivore). Pélican : long bec muni d’une poche (piscivore).'
      }
    ],
    memo: [
      'Carnivore : canines pointues + carnassières + intestin court.',
      'Herbivore : barre + molaires broyeuses + intestin très long.',
      'Omnivore : denture complète.'
    ],
    lexicon: [
      { term: 'Ruminant', def: 'Herbivore (vache, mouton) qui avale l’herbe puis la ramène dans sa bouche pour la mâcher longuement.' },
      { term: 'Phytophage', def: 'Animal qui se nourrit principalement de végétaux.' }
    ]
  },
  {
    id: '5eme-svt-04-besoins-alimentation-humaine',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Thème II — La fonction de nutrition',
    chapter: 'Chapitre 4 : L’alimentation humaine',
    title: 'Les besoins de l’organisme et conséquences d’une mauvaise alimentation chez l’espèce humaine',
    description: 'Groupes d’aliments (bâtisseurs, énergétiques, protecteurs), ration alimentaire équilibrée selon l’âge et l’activité, et maladies nutritionnelles (kwashiorkor, marasme, obésité, caries).',
    duration: '10 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Nutrition humaine', 'Ration équilibrée', 'Malnutrition', 'Kwashiorkor'],
    objectives: [
      'Classer les aliments selon leurs constituants et leurs rôles (bâtisseurs, énergétiques, protecteurs).',
      'Définir une ration alimentaire équilibrée et son adaptation à l’âge, au sexe et à l’activité.',
      'Identifier les causes et conséquences de la sous-alimentation, des carences (kwashiorkor, marasme) et de la suralimentation.'
    ],
    prerequisites: [
      'Connaître les grands groupes d’aliments courants.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les trois rôles des aliments dans notre corps',
        paragraphs: [
          'Notre alimentation doit apporter chaque jour de l’eau et des nutriments variés pour couvrir trois grands besoins :'
        ],
        table: {
          headers: ['Catégorie', 'Constituants principaux', 'Exemples sénégalais'],
          rows: [
            ['Aliments bâtisseurs (croissance)', 'Protides (protéines) et calcium', 'Poisson, viande, œufs, lait caillé, niébé, arachide'],
            ['Aliments énergétiques (force)', 'Glucides (sucres/féculents) et lipides (graisses)', 'Riz, mil, pain, manioc, huile, beurre de karité'],
            ['Aliments protecteurs (santé)', 'Vitamines, sels minéraux et fibres', 'Mangue, orange, bissap, carotte, gombo, légumes verts']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. La ration alimentaire et ses variations',
        paragraphs: [
          'La ration alimentaire est la quantité et la qualité d’aliments qu’une personne doit consommer en 24 heures pour rester en bonne santé.',
          'Elle varie selon l’âge (un adolescent en croissance a besoin de beaucoup de protides), l’activité physique (un sportif ou un maçon dépense plus d’énergie) et l’état physiologique (femme enceinte ou allaitante).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Conséquences d’une mauvaise alimentation',
        paragraphs: [
          'Une alimentation insuffisante ou déséquilibrée provoque des maladies graves : le marasme (carence globale en énergie et protéines, amaigrissement extrême), le kwashiorkor (manque grave de protéines chez le jeune enfant après le sevrage : ventre ballonné, œdèmes), l’anémie (manque de fer) ou le goitre (manque d’iode).',
          'À l’inverse, un excès de sucres et de graisses favorise les caries dentaires, l’obésité et les maladies cardiovasculaires.'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'Prévention simple',
            body: 'Manger varié (un plat comme le thiéboudienne bien garni en poisson, riz et légumes associe les 3 groupes), utiliser du sel iodé et limiter les boissons très sucrées.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel rôle jouent principalement le poisson, la viande et le niébé dans l’organisme ?',
        options: ['Aliments protecteurs uniquement', 'Aliments bâtisseurs (riches en protides)', 'Aliments sans valeur nutritive', 'Aliments uniquement gras'],
        correctIndex: 1,
        explanation: 'Riches en protides, ils servent à construire et réparer les muscles et tissus.'
      },
      {
        id: 'q2',
        question: 'Quelle maladie nutritionnelle est due à une grave carence en protides après le sevrage ?',
        options: ['Le paludisme', 'Le kwashiorkor', 'L’obésité', 'La grippe'],
        correctIndex: 1,
        explanation: 'Le kwashiorkor résulte d’un déficit sévère en protéines.'
      },
      {
        id: 'q3',
        question: 'Pourquoi recommande-t-on le sel iodé en cuisine ?',
        options: ['Pour rendre le sel plus sucré', 'Pour prévenir le goitre (carence en iode)', 'Pour remplacer l’eau', 'Pour conserver les fruits'],
        correctIndex: 1,
        explanation: 'L’iode est indispensable au fonctionnement de la glande thyroïde et prévient le goitre.'
      },
      {
        id: 'q4',
        question: 'Un excès régulier de sucreries et de graisses expose surtout à :',
        options: ['Au marasme', 'Aux caries dentaires et à l’obésité', 'Au manque de vitamines C', 'À la sous-alimentation'],
        correctIndex: 1,
        explanation: 'L’excès de sucres provoque des caries et l’excès calorique conduit à l’obésité.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Composer un menu équilibré',
        statement: 'Classer les ingrédients d’un repas composé de : riz blanc, poisson grillé, carottes, chou, huile d’arachide et une mangue en dessert.',
        solution: 'Bâtisseur : poisson grillé.\nÉnergétiques : riz blanc (glucides), huile d’arachide (lipides).\nProtecteurs : carottes, chou, mangue (vitamines, fibres, sels minéraux).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Marasme vs Kwashiorkor',
        statement: 'Quelle différence existe-t-il entre l’origine du marasme et celle du kwashiorkor ?',
        solution: 'Le marasme est dû à un manque global d’aliments (carence énergétique et protéique), alors que le kwashiorkor est dû spécifiquement à une carence en protides malgré un apport parfois suffisant en glucides (bouillies de céréales).'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Adapter la ration',
        statement: 'Entre un employé de bureau et un cultivateur en période de travaux champêtres, lequel a besoin de la ration énergétique la plus élevée ? Pourquoi ?',
        solution: 'Le cultivateur, car son travail physique intense consomme beaucoup plus d’énergie musculaire.'
      }
    ],
    memo: [
      '3 groupes : Bâtisseurs (protides), Énergétiques (glucides/lipides), Protecteurs (vitamines/minéraux).',
      'Ration équilibrée = adaptée à l’âge, au sexe et à l’activité.',
      'Carences : kwashiorkor (protides), marasme (global), goitre (iode).'
    ],
    lexicon: [
      { term: 'Ration alimentaire', def: 'Ensemble des aliments nécessaires à une personne pendant 24 heures.' },
      { term: 'Carence', def: 'Manque prolongé d’un nutriment indispensable à l’organisme.' }
    ]
  },
  {
    id: '5eme-svt-05-respiration-animaux',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Thème II — La fonction de nutrition',
    chapter: 'Chapitre 5 : La respiration chez les animaux',
    title: 'La respiration chez les animaux : adaptation aux différents milieux',
    description: 'Échanges gazeux respiratoires (absorption de dioxygène O₂ et rejet de dioxyde de carbone CO₂) et organes respiratoires adaptés au milieu aérien ou aquatique (poumons, trachées, branchies, peau).',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Respiration', 'Poumons', 'Branchies', 'Trachées', 'Adaptation'],
    objectives: [
      'Définir la respiration comme un échange gazeux (entrée d’O₂, rejet de CO₂).',
      'Identifier les organes respiratoires adaptés au milieu de vie (poumons, trachées, branchies, peau).',
      'Expliquer comment les animaux aquatiques et terrestres prélèvent le dioxygène.'
    ],
    prerequisites: [
      'Connaître la composition simple de l’air (présence de dioxygène).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Qu’est-ce que respirer ?',
        paragraphs: [
          'Tous les animaux respirent : ils prélèvent du dioxygène (O₂) dans leur milieu de vie (air ou eau) et rejettent du dioxyde de carbone (CO₂).',
          'Cet échange de gaz s’effectue à travers des surfaces fines, très vascularisées ou ramifiées qui forment les organes respiratoires.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Adaptation des organes respiratoires au milieu',
        table: {
          headers: ['Animal / Groupe', 'Milieu de vie', 'Organe respiratoire'],
          rows: [
            ['Mammifères, oiseaux, reptiles (homme, chèvre, margouillat)', 'Aérien (terrestre)', 'Poumons'],
            ['Insectes (criquet, mouche, abeille)', 'Aérien', 'Trachées (tubes ramifiés ouvrant par des stigmates)'],
            ['Poissons (thiof, tilapia, sardinelle)', 'Aquatique', 'Branchies (sous les opercules)'],
            ['Ver de terre, grenouille (en partie)', 'Milieu humide / mixte', 'Peau humide (respiration cutanée) + poumons chez la grenouille']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Fonctionnement des branchies et des trachées',
        paragraphs: [
          'Le poisson ouvre la bouche pour faire entrer l’eau riche en dioxygène dissous, puis ferme la bouche et soulève ses opercules : l’eau passe sur les filaments rouges des branchies où le sang capte l’O₂ et libère le CO₂.',
          'Chez le criquet, l’air entre directement par de petits orifices sur les côtés de l’abdomen (stigmates) et circule dans un réseau de tubes appelés trachées jusqu’aux organes.'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel gaz un animal absorbe-t-il lors de la respiration ?',
        options: ['Le dioxyde de carbone (CO₂)', 'Le dioxygène (O₂)', 'L’azote uniquement', 'La vapeur d’eau'],
        correctIndex: 1,
        explanation: 'La respiration consiste à absorber du dioxygène (O₂) et rejeter du CO₂.'
      },
      {
        id: 'q2',
        question: 'Quel organe permet au poisson de respirer dans l’eau ?',
        options: ['Les poumons', 'Les branchies', 'Les trachées', 'Les nageoires'],
        correctIndex: 1,
        explanation: 'Les branchies captent le dioxygène dissous dans l’eau.'
      },
      {
        id: 'q3',
        question: 'Comment respirent les insectes comme le criquet ?',
        options: ['Par des branchies', 'Par des trachées', 'Par des poumons', 'Par leurs antennes'],
        correctIndex: 1,
        explanation: 'Les insectes possèdent un réseau de trachées reliées à l’extérieur par des stigmates.'
      },
      {
        id: 'q4',
        question: 'Comment respire la grenouille adulte ?',
        options: ['Uniquement par des branchies', 'Par des poumons et par sa peau humide', 'Par des trachées', 'Elle ne respire pas'],
        correctIndex: 1,
        explanation: 'La grenouille adulte possède des poumons dans l’air et respire aussi par la peau (respiration cutanée) dans l’eau.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Associer animal et organe',
        statement: 'Indiquer l’organe respiratoire principal de : 1) le mouton ; 2) le tilapia ; 3) la sauterelle ; 4) le lombric (ver de terre).',
        solution: '1) Poumons ; 2) Branchies ; 3) Trachées ; 4) Peau humide (respiration cutanée).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Expérience sur l’eau de chaux',
        statement: 'On place un criquet dans un bocal fermé contenant un petit tube d’eau de chaux limpide. Au bout d’une heure, l’eau de chaux se trouble. Que démontre cette expérience ?',
        solution: 'L’eau de chaux se trouble en présence de dioxyde de carbone (CO₂). Cela prouve que le criquet rejette du CO₂ en respirant.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Le poisson hors de l’eau',
        statement: 'Pourquoi un poisson meurt-il asphyxié s’il reste hors de l’eau alors que l’air contient beaucoup de dioxygène ?',
        solution: 'Hors de l’eau, les lamelles fines des branchies se collent les unes aux autres : la surface d’échange disparaît et le sang ne peut plus capter le dioxygène.'
      }
    ],
    memo: [
      'Respiration = entrée de O₂ + rejet de CO₂.',
      'Air : poumons (vertébrés terrestres) ou trachées (insectes).',
      'Eau : branchies (poissons) ; milieu humide : peau (ver de terre).'
    ],
    lexicon: [
      { term: 'Branchie', def: 'Organe respiratoire des animaux aquatiques permettant les échanges gazeux avec l’eau.' },
      { term: 'Trachée', def: 'Tube fin conduisant l’air directement aux organes chez les insectes.' }
    ]
  },
  {
    id: '5eme-svt-06-reproduction-animaux',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Thème III — La fonction de reproduction',
    chapter: 'Chapitre 6 : La reproduction chez les animaux',
    title: 'La reproduction chez les animaux',
    description: 'Reproduction sexuée (mâle/femelle, gamètes, fécondation interne ou externe), ovipares et vivipares, développement direct et indirect (métamorphose).',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Reproduction animale', 'Fécondation', 'Ovipare / Vivipare', 'Métamorphose'],
    objectives: [
      'Identifier les cellules reproductrices (spermatozoïde et ovule) et définir la fécondation.',
      'Distinguer fécondation interne et fécondation externe, ainsi que animaux ovipares et vivipares.',
      'Différencier développement direct (poussin, veau) et développement indirect avec métamorphose (grenouille, papillon).'
    ],
    prerequisites: [
      'Distinguer les grands groupes d’animaux (mammifères, oiseaux, poissons, amphibiens, insectes).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Cellules reproductrices et fécondation',
        paragraphs: [
          'La reproduction sexuée nécessite l’union d’une cellule reproductrice mâle (le spermatozoïde) et d’une cellule reproductrice femelle (l’ovule). Cette union s’appelle la fécondation et donne une cellule-œuf à l’origine d’un nouvel individu.',
          'La fécondation peut être interne (dans le corps de la femelle : mammifères, oiseaux, reptiles) ou externe (dans l’eau : la plupart des poissons et des amphibiens comme la grenouille).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Ovipares et vivipares',
        paragraphs: [
          'Chez les ovipares (poule, tortue, poisson, criquet), la femelle pond des œufs dans le milieu extérieur où l’embryon se développe grâce aux réserves de l’œuf.',
          'Chez les vivipares (chèvre, vache, lion, espèce humaine), l’embryon se développe dans l’utérus de la femelle et reçoit directement les nutriments de la mère jusqu’à la naissance.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Développement direct et développement indirect',
        table: {
          headers: ['Type de développement', 'Définition', 'Exemples'],
          rows: [
            ['Développement direct', 'À la naissance, le petit ressemble déjà à l’adulte (en plus petit).', 'Chevreau, poussin, petit poisson'],
            ['Développement indirect', 'Le jeune (larve) est très différent de l’adulte et subit une métamorphose.', 'Têtard → grenouille ; chenille → papillon']
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Comment appelle-t-on l’union d’un spermatozoïde et d’un ovule ?',
        options: ['La métamorphose', 'La fécondation', 'La germination', 'La respiration'],
        correctIndex: 1,
        explanation: 'La fécondation est la fusion des deux gamètes mâle et femelle formant la cellule-œuf.'
      },
      {
        id: 'q2',
        question: 'Chez les animaux vivipares, où se développe l’embryon ?',
        options: ['Dans un nid sur un arbre', 'Dans le ventre (utérus) de la mère', 'Dans l’eau de mer', 'Dans le sable'],
        correctIndex: 1,
        explanation: 'Les vivipares portent leur petit dans l’utérus maternel jusqu’à la mise bas.'
      },
      {
        id: 'q3',
        question: 'La transformation du têtard en grenouille est :',
        options: ['Un développement direct', 'Une métamorphose (développement indirect)', 'Une fécondation externe', 'Une pollinisation'],
        correctIndex: 1,
        explanation: 'Le têtard (aquatique, avec queue et branchies) change complètement de forme pour devenir grenouille.'
      },
      {
        id: 'q4',
        question: 'Où se produit généralement la fécondation chez la majorité des poissons ?',
        options: ['Dans les branchies', 'Dans l’eau (fécondation externe)', 'Dans le nid', 'Sur la terre ferme'],
        correctIndex: 1,
        explanation: 'La femelle libère les ovules dans l’eau et le mâle libère les spermatozoïdes à proximité.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Classer ces animaux',
        statement: 'Pour la chèvre, la poule et la grenouille, préciser : a) ovipare ou vivipare ; b) fécondation interne ou externe ; c) développement direct ou indirect.',
        solution: 'Chèvre : vivipare, fécondation interne, développement direct.\nPoule : ovipare, fécondation interne, développement direct.\nGrenouille : ovipare, fécondation externe, développement indirect (têtard → adulte).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Pourquoi pondre beaucoup d’œufs ?',
        statement: 'Une carpe pond des milliers d’œufs dans le fleuve Sénégal, alors qu’une vache n’a qu’un veau par an. Pourquoi ?',
        solution: 'Dans l’eau, les œufs et alevins sans protection subissent une forte prédation et les pertes dues au courant ; le grand nombre d’œufs assure la survie de l’espèce, tandis que la vache protège et nourrit son petit.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Étapes de la reproduction du papillon',
        statement: 'Remettre dans l’ordre : chrysalide (nymphe), œuf, papillon adulte, chenille (larve).',
        solution: 'Œuf → chenille (larve) → chrysalide (nymphe) → papillon adulte.'
      }
    ],
    memo: [
      'Spermatozoïde + ovule → fécondation → cellule-œuf.',
      'Ovipare (œufs pondus) vs Vivipare (dans l’utérus).',
      'Développement direct vs indirect (larve → métamorphose → adulte).'
    ],
    lexicon: [
      { term: 'Fécondation', def: 'Union d’une cellule reproductrice mâle et d’une cellule reproductrice femelle.' },
      { term: 'Métamorphose', def: 'Ensemble des transformations profondes permettant à une larve de devenir adulte.' }
    ]
  }
];
