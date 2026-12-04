export const LESSONS_5EME_SVT_PART2 = [
  {
    id: '5eme-svt-07-reproduction-plantes-fleurs',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Thème III — La fonction de reproduction',
    chapter: 'Chapitre 7 : Reproduction des plantes à fleurs',
    title: 'La reproduction chez les plantes à fleurs',
    description: 'Organisation de la fleur (sépales, pétales, étamines, pistil), pollinisation, fécondation, transformation de la fleur en fruit et en graine, et germination.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Plantes à fleurs', 'Pollinisation', 'Fécondation', 'Graine et fruit'],
    objectives: [
      'Identifier les pièces protectrices (sépales, pétales) et reproductrices (étamines, pistil) d’une fleur.',
      'Expliquer la pollinisation (par le vent ou les insectes) et la fécondation.',
      'Relier la formation du fruit (ovaire) et de la graine (ovule) à la fécondation, et décrire la germination.'
    ],
    prerequisites: [
      'Savoir observer les parties visibles d’une plante (racine, tige, feuille, fleur).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Organisation d’une fleur',
        diagram: 'flowerParts',
        paragraphs: [
          'Une fleur complète (comme la fleur d’hibiscus ou de manguier) comporte de l’extérieur vers le centre : les sépales verts (calice) et les pétales colorés (corolle) qui protègent et attirent les insectes, puis les organes reproducteurs.',
          'Les étamines (organes mâles) produisent les grains de pollen. Le pistil (organe femelle), au centre, comprend un ovaire renfermant un ou plusieurs ovules.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Pollinisation et fécondation',
        paragraphs: [
          'La pollinisation est le transport des grains de pollen depuis les étamines jusqu’au sommet du pistil (stigmate), assuré par les insectes (abeilles, papillons) ou par le vent.',
          'Une fois déposé, le grain de pollen émet un tube qui descend jusqu’à l’ovule : la fécondation a lieu. Après fécondation, les pétales fanent, l’ovule se transforme en graine et l’ovaire grossit pour devenir le fruit.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. De la graine à la nouvelle plante (germination)',
        paragraphs: [
          'La graine (haricot niébé, arachide) contient une petite plantule (embryon) et des réserves nutritives (cotylédons) protégées par un tégument.',
          'En présence d’eau (humidité), d’air (dioxygène) et d’une température douce, la graine germe et donne une nouvelle plante.'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'Devenir des organes après fécondation',
            body: 'Ovule fécondé → Graine  |  Ovaire → Fruit.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel est l’organe reproducteur mâle de la fleur ?',
        options: ['Le sépale', 'Le pétale', 'L’étamine (avec le pollen)', 'Le pistil'],
        correctIndex: 2,
        explanation: 'Les étamines produisent les grains de pollen (éléments mâles).'
      },
      {
        id: 'q2',
        question: 'Après la fécondation, que devient l’ovaire du pistil ?',
        options: ['Une racine', 'Un fruit', 'Un sépale', 'Une feuille'],
        correctIndex: 1,
        explanation: 'L’ovaire se transforme en fruit tandis que les ovules deviennent des graines.'
      },
      {
        id: 'q3',
        question: 'Quels agents assurent principalement la pollinisation ?',
        options: ['La pluie et les pierres', 'Les insectes (abeilles) et le vent', 'Les racines', 'Le compost'],
        correctIndex: 1,
        explanation: 'Les insectes butineurs et le vent transportent le pollen d’une fleur à l’autre.'
      },
      {
        id: 'q4',
        question: 'De quoi une graine a-t-elle besoin pour germer ?',
        options: ['D’eau, d’air et d’une température convenable', 'D’engrais chimique uniquement', 'De pétales', 'De froid extrême'],
        correctIndex: 0,
        explanation: 'Eau, dioxygène (air) et température adaptée déclenchent la germination.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Rôle des insectes au verger',
        statement: 'Un agriculteur remarque que les manguiers visités par de nombreuses abeilles donnent beaucoup plus de mangues. Expliquer pourquoi.',
        solution: 'Les abeilles assurent la pollinisation en transportant le pollen des étamines vers le pistil des fleurs, ce qui permet la fécondation et donc la formation des fruits (mangues).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Expérience de germination',
        statement: 'On place des graines de niébé dans deux pots : pot A avec coton humide à 28 °C ; pot B avec coton sec à 28 °C. Dans quel pot germent-elles et pourquoi ?',
        solution: 'Elles germent uniquement dans le pot A car l’eau est indispensable pour réveiller l’embryon de la graine.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Origine d’une gousse d’arachide',
        statement: 'Dans une gousse d’arachide contenant deux graines, quelle partie de la fleur a formé la coque et quelle partie a formé les deux graines ?',
        solution: 'La coque (fruit) provient de la transformation de l’ovaire ; les deux graines proviennent de deux ovules fécondés.'
      }
    ],
    memo: [
      'Étamines (pollen) + Pistil (ovaire contenant les ovules).',
      'Pollinisation → Fécondation → Ovule = graine, Ovaire = fruit.',
      'Germination : eau + air + chaleur.'
    ],
    lexicon: [
      { term: 'Pollinisation', def: 'Transport du pollen des étamines vers le pistil d’une fleur.' },
      { term: 'Cotylédon', def: 'Réserve nutritive de la graine utilisée par la jeune plantule lors de la germination.' }
    ]
  },
  {
    id: '5eme-svt-08-reproduction-plantes-sans-fleurs',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Thème III — La fonction de reproduction',
    chapter: 'Chapitre 8 : Plantes sans fleurs',
    title: 'La reproduction chez les plantes sans fleurs',
    description: 'Découvrir comment se reproduisent les plantes sans fleurs ni graines (fougères, mousses, algues, champignons) à l’aide de spores et par multiplication végétative.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Plantes sans fleurs', 'Spores', 'Fougères', 'Multiplication végétative'],
    objectives: [
      'Citer des exemples de plantes sans fleurs (fougères, mousses, algues).',
      'Expliquer le rôle des spores dans la reproduction des fougères et des mousses.',
      'Distinguer reproduction par spores et multiplication végétative (bouturage, tubercules).'
    ],
    prerequisites: [
      'Savoir comment se reproduit une plante à fleurs (graines).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Des plantes sans fleurs ni graines',
        paragraphs: [
          'Les fougères, les mousses et les algues ne produisent jamais de fleurs, ni de fruits, ni de graines. Pourtant, elles se multiplient et colonisent rapidement les milieux humides.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. La reproduction par les spores',
        paragraphs: [
          'Sous les feuilles des fougères, on observe de petits amas bruns appelés sporanges. À maturité, ils s’ouvrent et libèrent des milliers de poussières microscopiques : les spores.',
          'Transportées par le vent ou l’eau, les spores qui tombent sur un sol humide germent et permettent la naissance de nouvelles fougères (après une phase sexuée microscopique).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. La multiplication végétative',
        paragraphs: [
          'De nombreuses plantes peuvent aussi se multiplier sans graines ni spores, à partir d’un morceau de tige, de racine ou de tubercule : c’est la multiplication végétative (ex. : bouturage du manioc, plantation d’un tubercule d’igname ou de pomme de terre).'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Bouturage du manioc',
            body: 'En plantant un tronçon de tige de manioc dans la terre humide, des racines et des bourgeons se développent pour former un nouveau plant identique au pied mère.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel élément assure la dissémination des fougères qui n’ont pas de graines ?',
        options: ['Les pétales', 'Les spores', 'Les fruits', 'Les cotylédons'],
        correctIndex: 1,
        explanation: 'Les fougères produisent des spores microscopiques dans les sporanges sous leurs feuilles.'
      },
      {
        id: 'q2',
        question: 'Où se trouvent les sporanges chez la fougère ?',
        options: ['Dans des fleurs bleues', 'Sous les feuilles', 'Au bout des racines', 'Dans des fruits secs'],
        correctIndex: 1,
        explanation: 'Les amas de sporanges sont situés sur la face inférieure des feuilles de fougère.'
      },
      {
        id: 'q3',
        question: 'Planter un morceau de tige de manioc est un exemple de :',
        options: ['Pollinisation', 'Multiplication végétative (bouturage)', 'Reproduction par spores', 'Germination d’une graine'],
        correctIndex: 1,
        explanation: 'On obtient un nouveau plant à partir d’un organe végétatif (la tige) : c’est du bouturage.'
      },
      {
        id: 'q4',
        question: 'Lequel de ces végétaux est une plante sans fleurs ?',
        options: ['Le manguier', 'L’arachide', 'La mousse', 'Le baobab'],
        correctIndex: 2,
        explanation: 'La mousse (comme la fougère et l’algue) ne produit ni fleur ni graine.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Comparer fougère et manguier',
        statement: 'Compléter : Le manguier se reproduit grâce à des ... contenues dans des ..., alors que la fougère se reproduit grâce à des ... libérées par des ... .',
        solution: 'graines / fruits / spores / sporanges.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Pourquoi près des points d’eau ?',
        statement: 'Pourquoi observe-t-on surtout des mousses et des fougères dans les endroits ombragés et humides ?',
        solution: 'L’humidité est nécessaire à la germination des spores et à la fécondation chez ces plantes.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Citer des exemples agricoles',
        statement: 'Citer deux plantes cultivées que l’agriculteur multiplie souvent par multiplication végétative.',
        solution: 'Le manioc (bouturage de tiges) et la pomme de terre ou l’igname (tubercules).'
      }
    ],
    memo: [
      'Plantes sans fleurs (fougères, mousses, algues) → pas de graines, reproduction par spores.',
      'Multiplication végétative : nouveau plant à partir d’une tige ou d’un tubercule (bouturage).'
    ],
    lexicon: [
      { term: 'Spore', def: 'Cellule reproductrice très légère produite par les plantes sans fleurs et les champignons.' },
      { term: 'Bouturage', def: 'Technique consistant à planter un fragment de tige pour obtenir une nouvelle plante.' }
    ]
  },
  {
    id: '5eme-svt-09-les-sols',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Thème IV — Les sols',
    chapter: 'Chapitre 9 : Les sols',
    title: 'Les sols',
    description: 'Constituants minéraux et organiques du sol, propriétés physiques (perméabilité, rétention d’eau), faune et micro-organismes du sol et fertilité.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Sol', 'Humus', 'Perméabilité', 'Faune du sol'],
    objectives: [
      'Identifier les constituants d’un sol par décantation dans l’eau et par observation (sable, argile, humus, eau, air).',
      'Comparer la perméabilité et la capacité de rétention en eau d’un sol sableux et d’un sol argileux.',
      'Comprendre le rôle des êtres vivants du sol (vers de terre, termites, bactéries, champignons).'
    ],
    prerequisites: [
      'Savoir que les plantes prélèvent eau et sels minéraux par leurs racines.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les constituants du sol',
        diagram: 'soilProfile',
        paragraphs: [
          'Le sol est la couche superficielle meuble de la Terre qui porte la végétation. Lorsqu’on agite un échantillon de terre dans un bocal d’eau et qu’on laisse décanter, les éléments se classent de bas en haut : graviers et sables au fond, limons et argiles au-dessus, et débris organiques (humus) qui flottent.',
          'Un sol contient aussi de l’eau, de l’air (dans les pores entre les grains) et de nombreux êtres vivants.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Propriétés des sols : sableux, argileux, humifère',
        table: {
          headers: ['Type de sol', 'Perméabilité à l’eau', 'Intérêt agricole'],
          rows: [
            ['Sol sableux', 'Très perméable (l’eau s’infiltre vite)', 'Facile à travailler mais sèche vite ; pauvre sans humus'],
            ['Sol argileux', 'Peu perméable (retient l’eau)', 'Garde l’humidité mais devient lourd et boueux'],
            ['Sol équilibré (sablo-argilo-humifère)', 'Perméabilité moyenne', 'Idéal : retient eau et sels minéraux tout en restant aéré']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Le sol est un milieu vivant',
        paragraphs: [
          'Vers de terre, fourmis, termites, champignons et bactéries transforment les feuilles mortes (litière) en humus puis en sels minéraux assimilables par les plantes, tout en aérant la terre par leurs galeries.'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel constituant du sol provient de la décomposition des débris végétaux et animaux ?',
        options: ['Le sable', 'L’humus', 'Le gravier', 'L’argile pure'],
        correctIndex: 1,
        explanation: 'L’humus est la matière organique foncée issue de la décomposition de la litière.'
      },
      {
        id: 'q2',
        question: 'Lequel de ces sols laisse passer l’eau le plus rapidement ?',
        options: ['Un sol argileux', 'Un sol sableux', 'Une roche compacte', 'Un sol recouvert d’argile pure'],
        correctIndex: 1,
        explanation: 'Les gros grains du sable laissent de grands espaces entre eux : le sol sableux est très perméable.'
      },
      {
        id: 'q3',
        question: 'Quel est le rôle des vers de terre et des micro-organismes dans le sol ?',
        options: ['Détruire les racines', 'Aérer le sol et transformer les débris en humus et sels minéraux', 'Empêcher l’eau d’entrer', 'Transformer le sable en plastique'],
        correctIndex: 1,
        explanation: 'Ils fragmentent et décomposent la matière organique, rendant le sol fertile.'
      },
      {
        id: 'q4',
        question: 'Dans un bocal d’eau agitée avec de la terre, qu’observe-t-on tout au fond après décantation ?',
        options: ['Les feuilles qui flottent', 'Les graviers et gros sables', 'L’air', 'L’argile la plus fine'],
        correctIndex: 1,
        explanation: 'Les particules les plus lourdes (graviers et sables) tombent au fond en premier.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Expérience de perméabilité',
        statement: 'On verse 100 mL d’eau sur deux entonnoirs : l’un rempli de sable (on recueille 85 mL en 1 min) et l’autre rempli d’argile (on recueille 5 mL en 1 min). Quel sol est le plus perméable ? Lequel retient le plus d’eau ?',
        solution: 'Le sable est le plus perméable (85 mL passent vite). L’argile retient le plus d’eau (95 mL retenus).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Améliorer un sol sableux',
        statement: 'Un maraîcher des Niayes trouve que son sol très sableux se dessèche vite et donne peu. Que peut-il ajouter naturellement ?',
        solution: 'Il peut ajouter du compost ou du fumier (matière organique / humus) pour améliorer la rétention d’eau et enrichir le sol en sels minéraux.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Citer 4 constituants d’un sol',
        statement: 'Citer deux constituants minéraux et deux constituants organiques ou fluides d’un sol fertile.',
        solution: 'Minéraux : sable, argile (ou graviers, sels minéraux). Organiques / fluides : humus, eau (et air, êtres vivants).'
      }
    ],
    memo: [
      'Sol = fraction minérale (sable, argile) + fraction organique (humus) + eau + air + êtres vivants.',
      'Sable = perméable ; Argile = retient l’eau.',
      'Les décomposeurs transforment la litière en humus fertile.'
    ],
    lexicon: [
      { term: 'Perméabilité', def: 'Capacité d’un sol à se laisser traverser par l’eau.' },
      { term: 'Humus', def: 'Matière organique sombre issue de la décomposition des débris végétaux et animaux.' }
    ]
  },
  {
    id: '5eme-svt-10-genese-evolution-sols',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Thème IV — Les sols',
    chapter: 'Chapitre 10 : Genèse et évolution des sols',
    title: 'La genèse et l’évolution des sols',
    description: 'Étapes de formation d’un sol à partir de la roche mère (altération, installation des végétaux, enrichissement en humus), dégradation (érosion, salinisation) et protection.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Genèse du sol', 'Roche mère', 'Érosion', 'Protection des sols'],
    objectives: [
      'Décrire les grandes étapes de la formation d’un sol à partir d’une roche mère.',
      'Identifier les causes naturelles et humaines de dégradation des sols (érosion hydrique/éolienne, déforestation, feux de brousse).',
      'Expliquer les techniques de protection et de restauration des sols au Sénégal.'
    ],
    prerequisites: [
      'Connaître les couches et constituants d’un sol.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Comment naît un sol ? (La pédogenèse)',
        paragraphs: [
          'Un sol se forme très lentement (plusieurs siècles pour quelques centimètres !) à partir d’une roche dure appelée roche mère.',
          'Étape 1 : L’eau, le vent, les variations de température et les racines fissurent et altèrent la roche mère en particules minérales. Étape 2 : Des plantes pionnières (mousses, herbes) s’installent ; leurs débris forment une fine couche d’humus. Étape 3 : La faune du sol et l’eau approfondissent le sol en horizons bien distincts.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Dégradation et appauvrissement des sols',
        paragraphs: [
          'Un sol laissé nu, sans couverture végétale, est rapidement emporté par les pluies violentes (érosion hydrique) ou par les vents secs comme l’harmattan (érosion éolienne).',
          'Les feux de brousse, le déboisement abusif, le surpâturage et la culture intensive sans jachère ni fumure épuisent les sols (désertification, salinisation dans les zones côtières ou du Sine-Saloum).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Protéger et restaurer les sols',
        paragraphs: [
          'Pour préserver les terres agricoles : planter des haies brise-vent (reboisement, Grande Muraille Verte), pratiquer le paillage, apporter du compost/fumier, faire la rotation des cultures et la jachère, ou construire des cordons pierreux pour freiner le ruissellement.'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'À partir de quoi se forme initialement la fraction minérale d’un sol ?',
        options: ['Des nuages', 'De l’altération de la roche mère', 'Des plastiques', 'Des feuilles mortes uniquement'],
        correctIndex: 1,
        explanation: 'La fragmentation et l’altération de la roche mère fournissent les particules minérales du sol.'
      },
      {
        id: 'q2',
        question: 'Pourquoi les feux de brousse dégradent-ils gravement les sols ?',
        options: ['Ils apportent trop d’eau', 'Ils détruisent le couvert végétal, l’humus et les êtres vivants du sol', 'Ils créent des roches dures', 'Ils refroidissent le sol'],
        correctIndex: 1,
        explanation: 'Sans végétation ni humus, le sol devient stérile et exposé à l’érosion.'
      },
      {
        id: 'q3',
        question: 'Quelle action freine l’érosion éolienne (par le vent) dans les champs ?',
        options: ['Couper tous les arbres', 'Planter des haies d’arbres brise-vent', 'Labourer dans le sens du vent en laissant nu', 'Brûler les herbes sèches'],
        correctIndex: 1,
        explanation: 'Les haies brise-vent réduisent la vitesse du vent et retiennent la terre.'
      },
      {
        id: 'q4',
        question: 'Combien de temps faut-il environ pour former naturellement un sol fertile épais ?',
        options: ['Une semaine', 'Un an', 'Des centaines à des milliers d’années', 'Deux mois'],
        correctIndex: 2,
        explanation: 'La pédogenèse est un processus géologique et biologique très lent.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Ordonner les étapes de formation d’un sol',
        statement: 'Remettre dans l’ordre : a) Accumulation d’humus et vie abondante ; b) Roche mère nue fissurée par l’eau et la température ; c) Installation de petites herbes pionnières.',
        solution: 'b) Roche mère fissurée → c) Installation de plantes pionnières → a) Accumulation d’humus et sol profond.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Lutter contre le ruissellement',
        statement: 'Sur un terrain en pente, l’eau de pluie creuse des ravines et emporte la bonne terre. Proposer deux aménagements simples.',
        solution: '1) Disposer des cordons pierreux perpendiculaires à la pente pour ralentir l’eau.\n2) Planter des arbustes ou bandes herbeuses pour retenir la terre par leurs racines.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Rotation des cultures',
        statement: 'Pourquoi un paysan alterne-t-il le mil et l’arachide (ou le niébé) sur une même parcelle d’une année à l’autre ?',
        solution: 'Les légumineuses (arachide, niébé) enrichissent naturellement le sol en azote, évitant son épuisement rapide par les céréales (mil).'
      }
    ],
    memo: [
      'Formation lente : Roche mère altérée + végétaux pionniers + humus = sol.',
      'Menaces : érosion (eau, vent), déboisement, feux de brousse.',
      'Protection : reboisement, haies brise-vent, compost, rotation des cultures.'
    ],
    lexicon: [
      { term: 'Roche mère', def: 'Roche profonde du sous-sol dont l’altération donne les minéraux du sol.' },
      { term: 'Érosion', def: 'Usure et transport des particules du sol par l’eau ou le vent.' }
    ]
  },
  {
    id: '5eme-svt-11-origine-roches-sedimentaires',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 5 : Thème V — Les roches sédimentaires',
    chapter: 'Chapitre 11 : Origine des roches sédimentaires',
    title: 'Origine des roches sédimentaires',
    description: 'Étapes de formation des roches sédimentaires (érosion, transport, sédimentation en strates, diagenèse), principales roches (sable, grès, argile, calcaire, sel) et fossiles.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Roches sédimentaires', 'Érosion', 'Sédimentation', 'Fossiles'],
    objectives: [
      'Décrire les 4 étapes de formation d’une roche sédimentaire (érosion, transport, dépôt, diagenèse).',
      'Reconnaître quelques roches sédimentaires courantes (sable, grès, argile, calcaire, sel gemme).',
      'Expliquer comment les fossiles se forment et ce qu’ils nous apprennent sur le passé.'
    ],
    prerequisites: [
      'Connaître le rôle de l’eau et du vent dans l’érosion.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les quatre étapes de formation',
        diagram: 'sedimentaryCycle',
        paragraphs: [
          'Les roches sédimentaires se forment à la surface de la Terre par accumulation de débris (sédiments) ou précipitation chimique.',
          '1) Érosion : l’eau, le vent et les vagues arrachent des particules aux roches existantes. 2) Transport : les rivières, fleuves et vents déplacent ces débris. 3) Sédimentation : les sédiments se déposent en couches horizontales (strates) au fond des mers, lacs ou vallées. 4) Diagenèse : sous le poids des couches, les sédiments sont compactés et cimentés en roche dure (ex. : le sable devient du grès).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Exemples de roches sédimentaires au Sénégal',
        table: {
          headers: ['Roche', 'Origine / Aspect', 'Test ou propriété'],
          rows: [
            ['Sable / Grès', 'Origine détritique (grains de quartz)', 'Sable meuble ; grès dur et raye le verre'],
            ['Argile', 'Origine détritique (particules très fines)', 'Pâte plastique quand elle est humide'],
            ['Calcaire', 'Origine biochimique (coquilles, précipitation)', 'Fait effervescence avec l’acide (vinaigre)'],
            ['Sel gemme (Lac Rose)', 'Origine chimique (évaporation d’eau salée)', 'Soluble dans l’eau, goût salé']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Les fossiles dans les roches sédimentaires',
        paragraphs: [
          'Un fossile est une trace ou un reste d’être vivant ancien (coquille, os, empreinte de feuille) conservé dans une roche sédimentaire lors du dépôt des sédiments. Il renseigne sur les paysages et climats anciens.'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Dans quel ordre se succèdent les étapes de formation d’une roche sédimentaire ?',
        options: ['Diagenèse → Érosion → Transport', 'Érosion → Transport → Sédimentation → Diagenèse', 'Sédimentation → Érosion → Diagenèse', 'Transport → Diagenèse → Érosion'],
        correctIndex: 1,
        explanation: 'La roche est d’abord érodée, puis transportée, déposée (sédimentation) et enfin consolidée (diagenèse).'
      },
      {
        id: 'q2',
        question: 'Quelle roche sédimentaire fait effervescence (bulles) au contact d’un acide ?',
        options: ['Le sable siliceux', 'Le calcaire', 'Le grès', 'L’argile pure'],
        correctIndex: 1,
        explanation: 'Le carbonate de calcium du calcaire réagit avec l’acide en dégageant du gaz.'
      },
      {
        id: 'q3',
        question: 'Comment se forme le sel récolté au Lac Retba (Lac Rose) ?',
        options: ['Par refroidissement de lave', 'Par évaporation de l’eau salée (roche chimique)', 'Par tassement de feuilles mortes', 'Par érosion du granite'],
        correctIndex: 1,
        explanation: 'L’évaporation concentre le sel dissous jusqu’à sa cristallisation.'
      },
      {
        id: 'q4',
        question: 'Si l’on trouve un fossile de coquillage marin dans une roche située aujourd’hui loin de la mer, cela indique :',
        options: ['Que la roche est volcanique', 'Que cette région était autrefois recouverte par la mer', 'Que le coquillage vivait dans le sable sec', 'Que la roche vient de se former hier'],
        correctIndex: 1,
        explanation: 'Les fossiles permettent de reconstituer les milieux anciens.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Identifier une roche au laboratoire',
        statement: 'Un élève verse quelques gouttes de vinaigre sur un échantillon de roche claire : aussitôt, une mousse de petites bulles apparaît. De quelle roche s’agit-il ?',
        solution: 'Il s’agit d’une roche calcaire (test d’effervescence à l’acide positif).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Du sable au grès',
        statement: 'Expliquer comment un dépôt de sable meuble au fond d’un bassin peut devenir du grès solide après des millions d’années.',
        solution: 'Par diagenèse : les couches supérieures compriment les grains de sable (compaction) et l’eau chargée de minéraux dépose un ciment naturel qui soude les grains entre eux.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Reconstituer un milieu ancien',
        statement: 'On découvre des empreintes de poissons dans une couche d’argile consolidée. Quel était le milieu de dépôt de cette roche ?',
        solution: 'Un milieu aquatique calme (lac, lagune ou mer calme) où des sédiments fins ont recouvert rapidement les restes de poissons.'
      }
    ],
    memo: [
      '4 étapes : Érosion → Transport → Sédimentation (strates) → Diagenèse.',
      'Calcaire = effervescence à l’acide ; Argile = plastique humide ; Sel = évaporation.',
      'Fossiles = témoins des êtres vivants et paysages du passé.'
    ],
    lexicon: [
      { term: 'Diagenèse', def: 'Transformation de sédiments meubles (sable, boue) en roche sédimentaire solide par compaction et cimentation.' },
      { term: 'Fossile', def: 'Reste ou empreinte d’être vivant ancien conservé dans une roche sédimentaire.' }
    ]
  },
  {
    id: '5eme-svt-12-importance-roches-sedimentaires',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 5 : Thème V — Les roches sédimentaires',
    chapter: 'Chapitre 12 : Importance et gestion des roches sédimentaires',
    title: 'Importance et gestion des roches sédimentaires',
    description: 'Usages économiques des roches sédimentaires au Sénégal (calcaire pour le ciment, phosphates de Taïba/Matam, argile, sable, sel) et gestion durable des carrières.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/svt',
    tags: ['Ressources minières', 'Phosphates', 'Calcaire', 'Gestion durable'],
    objectives: [
      'Citer les principales utilisations des roches sédimentaires dans la vie quotidienne et l’industrie sénégalaise.',
      'Comprendre que les roches sédimentaires sont des ressources non renouvelables à l’échelle humaine.',
      'Proposer des mesures pour limiter les impacts de l’exploitation des carrières et préserver le littoral.'
    ],
    prerequisites: [
      'Connaître les principales roches sédimentaires et leur origine.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Des ressources indispensables au quotidien',
        paragraphs: [
          'Les roches sédimentaires fournissent une grande part des matériaux de construction et des matières premières industrielles du Sénégal :'
        ],
        table: {
          headers: ['Roche sédimentaire', 'Principaux usages', 'Exemples au Sénégal'],
          rows: [
            ['Calcaire', 'Fabrication du ciment, chaux, granulats routiers', 'Cimenteries de Bargny, Rufisque, Pout'],
            ['Phosphates', 'Fabrication d’engrais agricoles et d’acide phosphorique', 'Gisements de Taïba (Thiès) et Matam'],
            ['Argile', 'Poterie, briques, tuiles, céramique', 'Artisanat et briqueteries locales'],
            ['Sable et graviers', 'Béton, mortier, construction des bâtiments', 'Carrières autorisées (jamais sur les plages !)'],
            ['Sel marin / gemme', 'Alimentation, conservation du poisson', 'Lac Rose, salines du Sine-Saloum (Kaolack)']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Impacts de l’exploitation et gestion durable',
        paragraphs: [
          'Ces ressources mettent des millions d’années à se former : elles sont donc non renouvelables à l’échelle d’une vie humaine.',
          'Une exploitation anarchique crée des risques graves : le prélèvement illégal de sable marin fragilise les plages et accélère l’avancée de la mer (érosion côtière) ; les carrières à ciel ouvert laissent des fosses dangereuses et de la poussière.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Protéger le sable des plages',
            body: 'Prélever du sable directement sur le littoral détruit la barrière naturelle contre les vagues et menace les maisons côtières.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Réhabiliter les sites et économiser les ressources',
        paragraphs: [
          'Une gestion responsable impose d’exploiter uniquement des carrières autorisées, d’arroser les pistes pour limiter les poussières, et de réhabiliter les carrières après exploitation (remblaiement et reboisement).'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quelle roche sédimentaire est la matière première principale du ciment à Bargny et Rufisque ?',
        options: ['Le sel', 'Le calcaire', 'Le basalte', 'Le charbon'],
        correctIndex: 1,
        explanation: 'Le calcaire (mélangé à un peu d’argile) sert à fabriquer le ciment.'
      },
      {
        id: 'q2',
        question: 'À quoi servent principalement les phosphates exploités à Taïba ?',
        options: ['À fabriquer du verre', 'À fabriquer des engrais pour l’agriculture', 'À produire du sel de table', 'À faire du papier'],
        correctIndex: 1,
        explanation: 'Les phosphates fournissent le phosphore indispensable aux engrais agricoles.'
      },
      {
        id: 'q3',
        question: 'Pourquoi est-il interdit de prélever du sable sur les plages pour la construction ?',
        options: ['Parce que le sable marin est rouge', 'Parce que cela accélère l’érosion côtière et l’avancée de la mer', 'Parce que le sable des plages est trop léger', 'Parce qu’il contient du pétrole'],
        correctIndex: 1,
        explanation: 'Retirer le sable littoral supprime la protection naturelle contre les vagues et les inondations.'
      },
      {
        id: 'q4',
        question: 'Que signifie « réhabiliter une carrière » après son exploitation ?',
        options: ['L’abandonner telle quelle', 'Remblayer, sécuriser et reboiser le terrain', 'Y déverser des ordures toxiques', 'Creuser encore plus profond'],
        correctIndex: 1,
        explanation: 'La réhabilitation restaure le paysage et permet de réutiliser le site en toute sécurité.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Associer roche et usage',
        statement: 'Associer chaque roche à son usage : 1) Argile ; 2) Calcaire ; 3) Phosphates ; 4) Sel.',
        solution: '1) Argile → briques et poterie.\n2) Calcaire → ciment.\n3) Phosphates → engrais agricoles.\n4) Sel → alimentation et conservation.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Ressource non renouvelable',
        statement: 'Pourquoi dit-on que les phosphates ou le calcaire sont des ressources non renouvelables ?',
        solution: 'Parce que leur formation géologique demande des millions d’années : une fois extraits, ils ne se reconstituent pas à l’échelle humaine.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Protéger le littoral',
        statement: 'Expliquer à un habitant pourquoi il faut acheter du sable de carrière autorisée plutôt que du sable prélevé sur la plage.',
        solution: 'Le sable de plage protège la côte contre l’érosion marine ; son prélèvement expose les quartiers côtiers aux inondations et fait reculer le rivage.'
      }
    ],
    memo: [
      'Usages : calcaire (ciment), phosphates (engrais), argile (poterie/briques), sel (alimentation), sable/graviers (construction).',
      'Ressources non renouvelables → exploiter de façon durable, interdire le prélèvement de sable marin et réhabiliter les carrières.'
    ],
    lexicon: [
      { term: 'Érosion côtière', def: 'Recul du rivage sous l’action des vagues, aggravé par le prélèvement de sable sur les plages.' },
      { term: 'Carrière', def: 'Site à ciel ouvert d’où l’on extrait des roches pour la construction ou l’industrie.' }
    ]
  }
];
