export const LESSONS_TLE_ECONOMIE_PART2 = [
  {
    id: 'tle-eco-09-commerce-exterieur',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 9,
    title: 'Le commerce extérieur : notions et balance commerciale',
    subtitle: 'Exportations, importations, solde, valeur FOB et CAF, termes de l’échange',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Définir exportations, importations et balance commerciale',
      'Distinguer la valeur FOB et la valeur CAF',
      'Calculer et interpréter les termes de l’échange'
    ],
    memo: [
      'Balance commerciale (ou solde commercial) = exportations − importations.',
      'Valeur FOB : prix de la marchandise à bord du navire au départ ; valeur CAF : FOB + coût, assurance et fret jusqu’à l’arrivée.',
      'Termes de l’échange = (indice des prix des exportations / indice des prix des importations) × 100.'
    ],
    sections: [
      {
        title: '1. Exportations, importations et solde',
        paragraphs: [
          'Le commerce extérieur regroupe les échanges de biens et de services avec le reste du monde. Les exportations sont les ventes à l’étranger, les importations les achats à l’étranger. Leur différence est le solde de la balance commerciale : il est excédentaire s’il est positif, déficitaire s’il est négatif.',
          'Le Sénégal exporte notamment de l’or, des produits pétroliers, du poisson, des phosphates et de l’acide phosphorique, de l’arachide. Il importe surtout du pétrole et des produits énergétiques, du riz, du blé, des machines, des véhicules et des médicaments.'
        ],
        callouts: [
          {
            type: 'info',
            title: 'Un déficit commercial est-il grave ?',
            body: 'Un déficit signifie qu’un pays achète plus à l’étranger qu’il ne vend. Il doit alors se financer par des capitaux extérieurs (investissements, prêts, transferts de la diaspora). S’il dure et s’aggrave, il crée de la dépendance et de l’endettement.'
          }
        ]
      },
      {
        title: '2. Valeur FOB et valeur CAF',
        paragraphs: [
          'Les exportations sont en général enregistrées en valeur FOB (free on board) : le prix de la marchandise chargée sur le navire, sans le transport. Les importations sont souvent enregistrées en valeur CAF (coût, assurance, fret) : le prix FOB auquel s’ajoutent l’assurance et le transport jusqu’au port d’arrivée.',
          'On a donc : valeur CAF = valeur FOB + fret + assurance.'
        ]
      },
      {
        title: '3. Les termes de l’échange',
        paragraphs: [
          'Les termes de l’échange comparent l’évolution des prix des produits qu’un pays exporte à celle des produits qu’il importe. Si l’indice est supérieur à 100, le pays peut acheter plus d’importations avec la même quantité d’exportations : ses termes de l’échange s’améliorent. S’il est inférieur à 100, ils se détériorent.',
          'Les pays qui exportent surtout des produits primaires (arachide, coton, minerais) et importent des produits manufacturés et de l’énergie subissent souvent une détérioration : le prix des produits bruts est instable et progresse moins vite que celui des produits fabriqués.'
        ],
        table: {
          headers: ['Indicateur', 'Formule', 'Lecture'],
          rows: [
            ['Solde commercial', 'X − M', 'Positif : excédent ; négatif : déficit'],
            ['Valeur CAF', 'FOB + fret + assurance', 'Prix d’une importation à l’arrivée'],
            ['Termes de l’échange', 'Indice prix X / indice prix M × 100', 'Supérieur à 100 : amélioration ; inférieur à 100 : détérioration']
          ]
        }
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Solde commercial',
        statement: 'Un pays exporte pour 3 000 milliards de FCFA et importe pour 5 000 milliards de FCFA. Calculez le solde de la balance commerciale et interprétez.',
        solution: 'Solde = 3 000 − 5 000 = −2 000 milliards de FCFA. Le solde est négatif : le pays connaît un déficit commercial de 2 000 milliards, il importe plus qu’il n’exporte.'
      },
      {
        title: 'Exercice 2 : Valeur CAF',
        statement: 'Une cargaison de riz a une valeur FOB de 1 000 millions de FCFA. Le fret coûte 80 millions et l’assurance 20 millions. Calculez la valeur CAF.',
        solution: 'Valeur CAF = 1 000 + 80 + 20 = 1 100 millions de FCFA.'
      },
      {
        title: 'Exercice 3 : Termes de l’échange',
        statement: 'Entre deux périodes, l’indice des prix des exportations d’un pays passe à 120 et celui des importations à 150 (base 100). Calculez les termes de l’échange et interprétez.',
        solution: 'Termes de l’échange = 120 / 150 × 100 = 80. Ils sont inférieurs à 100 : les termes de l’échange se détériorent. Avec la même quantité exportée, le pays peut acheter 20 % d’importations de moins.'
      },
      {
        title: 'Exercice 4 : Lire un déficit',
        statement: 'Citez deux causes possibles du déficit commercial d’un pays comme le Sénégal.',
        solution: 'Première cause : la forte dépendance aux importations de produits énergétiques, de riz et de blé, dont les prix sont élevés. Seconde cause : une base d’exportation étroite, concentrée sur des produits primaires dont les prix sont instables, et une industrie qui ne couvre pas les besoins intérieurs.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'Un solde commercial négatif signifie que :',
        options: ['Les exportations sont supérieures aux importations', 'Les importations sont supérieures aux exportations', 'Le PIB baisse', 'Les prix baissent'],
        correctIndex: 1,
        explanation: 'Solde = X − M : il est négatif quand M est supérieur à X.'
      },
      {
        title: 'Quiz',
        statement: 'La valeur CAF est égale à :',
        options: ['FOB − fret − assurance', 'FOB + fret + assurance', 'FOB × 2', 'Exportations − importations'],
        correctIndex: 1,
        explanation: 'CAF = coût, assurance et fret ajoutés au prix FOB.'
      },
      {
        title: 'Quiz',
        statement: 'Des termes de l’échange égaux à 90 signifient :',
        options: ['Une amélioration', 'Une détérioration', 'Aucun changement', 'Un excédent'],
        correctIndex: 1,
        explanation: 'Un indice inférieur à 100 traduit une détérioration.'
      },
      {
        title: 'Quiz',
        statement: 'Lequel de ces produits est souvent exporté par le Sénégal ?',
        options: ['Le phosphate et le poisson', 'Les avions', 'Les voitures', 'Les ordinateurs'],
        correctIndex: 0,
        explanation: 'Le Sénégal exporte surtout des produits primaires et des produits peu transformés.'
      }
    ],
    lexicon: [
      { term: 'Balance commerciale', definition: 'Différence entre la valeur des exportations et celle des importations de biens.' },
      { term: 'FOB', definition: 'Valeur d’une marchandise chargée sur le navire, sans le fret ni l’assurance.' },
      { term: 'CAF', definition: 'Valeur d’une marchandise à l’arrivée : prix FOB plus assurance et fret.' },
      { term: 'Termes de l’échange', definition: 'Rapport entre l’indice des prix des exportations et celui des importations.' }
    ]
  },
  {
    id: 'tle-eco-10-indicateurs-commerce',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 10,
    title: 'Les indicateurs du commerce extérieur : couverture, ouverture, pénétration',
    subtitle: 'Calculer et interpréter les taux',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer le taux de couverture, le taux d’ouverture et le taux de pénétration',
      'Interpréter chaque résultat par une phrase',
      'Comparer ces indicateurs entre deux années'
    ],
    memo: [
      'Taux de couverture (%) = exportations / importations × 100.',
      'Taux d’ouverture (%) = [(exportations + importations) / 2] / PIB × 100.',
      'Taux de pénétration (%) = importations / demande intérieure × 100, avec demande intérieure = PIB + importations − exportations.'
    ],
    sections: [
      {
        title: '1. Le taux de couverture',
        paragraphs: [
          'Le taux de couverture indique dans quelle mesure les exportations financent les importations. Supérieur à 100 %, il traduit un excédent commercial ; inférieur à 100 %, un déficit.',
          'Exemple : avec des exportations de 4 000 milliards de FCFA et des importations de 8 000 milliards de FCFA, le taux de couverture est de 4 000 / 8 000 × 100 = 50 %. Les exportations ne paient que la moitié des importations.'
        ]
      },
      {
        title: '2. Le taux d’ouverture',
        paragraphs: [
          'Le taux d’ouverture mesure l’importance des échanges extérieurs par rapport à la richesse produite. Plus il est élevé, plus l’économie dépend du commerce extérieur.',
          'Plusieurs formules existent. Celle retenue ici est la plus courante dans les programmes : on fait la moyenne des exportations et des importations, puis on la rapporte au PIB. Certains manuels utilisent (X + M) / PIB ; il faut alors suivre la formule donnée par le sujet.'
        ],
        callouts: [
          {
            type: 'warning',
            title: 'Suivre la formule du sujet',
            body: 'Dans une épreuve, on applique la formule du cours, on la recopie avant de calculer et on précise l’unité du résultat (en %).'
          }
        ]
      },
      {
        title: '3. Le taux de pénétration',
        paragraphs: [
          'Le taux de pénétration mesure la part des produits étrangers dans la consommation intérieure. La demande intérieure correspond à ce qui est disponible dans le pays : la production (PIB), plus les importations, moins ce qui est exporté.',
          'Un taux de pénétration élevé signifie que le marché intérieur est largement approvisionné par l’étranger : l’industrie locale est concurrencée.'
        ],
        table: {
          headers: ['Indicateur', 'Calcul (PIB 16 000 ; X = 4 000 ; M = 8 000)', 'Résultat'],
          rows: [
            ['Taux de couverture', '4 000 / 8 000 × 100', '50 %'],
            ['Taux d’ouverture', '[(4 000 + 8 000) / 2] / 16 000 × 100', '37,5 %'],
            ['Demande intérieure', '16 000 + 8 000 − 4 000', '20 000'],
            ['Taux de pénétration', '8 000 / 20 000 × 100', '40 %']
          ]
        }
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Trois taux',
        statement: 'Un pays a un PIB de 20 000 milliards de FCFA, des exportations de 5 000 et des importations de 7 500 (en milliards de FCFA). Calculez le taux de couverture, le taux d’ouverture et le taux de pénétration.',
        solution: 'Taux de couverture = 5 000 / 7 500 × 100 = 66,7 %. Taux d’ouverture = [(5 000 + 7 500) / 2] / 20 000 × 100 = 6 250 / 20 000 × 100 = 31,25 %. Demande intérieure = 20 000 + 7 500 − 5 000 = 22 500. Taux de pénétration = 7 500 / 22 500 × 100 = 33,3 %.'
      },
      {
        title: 'Exercice 2 : Interpréter',
        statement: 'Interprétez un taux de couverture de 66,7 % et un taux de pénétration de 33,3 %.',
        solution: 'Un taux de couverture de 66,7 % signifie que les exportations financent les deux tiers des importations : le pays a un déficit. Un taux de pénétration de 33,3 % signifie qu’un tiers de la demande intérieure est satisfaite par des produits importés.'
      },
      {
        title: 'Exercice 3 : Comparer deux années',
        statement: 'En 2019, le taux d’ouverture d’un pays est de 30 % et en 2021 de 36 %. Que peut-on dire ?',
        solution: 'Le taux d’ouverture a augmenté de 6 points de pourcentage entre 2019 et 2021 : le pays est devenu plus dépendant des échanges extérieurs, et son économie est plus sensible à la conjoncture mondiale.'
      },
      {
        title: 'Exercice 4 : Le bon résultat',
        statement: 'Un étudiant calcule un taux de couverture de 2,0. Quelle erreur a-t-il probablement commise ?',
        solution: 'Il a oublié de multiplier par 100. Le taux de couverture est X / M × 100 : si X / M vaut 2,0, alors le taux est de 200 %, ce qui traduit un excédent commercial où les exportations représentent le double des importations.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'Un taux de couverture supérieur à 100 % indique :',
        options: ['Un déficit commercial', 'Un excédent commercial', 'Une inflation forte', 'Un PIB nul'],
        correctIndex: 1,
        explanation: 'Les exportations dépassent les importations.'
      },
      {
        title: 'Quiz',
        statement: 'La demande intérieure se calcule par :',
        options: ['PIB + M − X', 'PIB − M + X', 'X − M', 'PIB × 100'],
        correctIndex: 0,
        explanation: 'Ce qui est disponible dans le pays est la production plus les importations moins les exportations.'
      },
      {
        title: 'Quiz',
        statement: 'Plus le taux d’ouverture est élevé, plus :',
        options: [
          'L’économie dépend des échanges extérieurs',
          'L’économie est fermée',
          'Le chômage disparaît',
          'Le PIB diminue'
        ],
        correctIndex: 0,
        explanation: 'Le commerce extérieur pèse davantage dans l’économie.'
      },
      {
        title: 'Quiz',
        statement: 'Avec X = 200 et M = 400, le taux de couverture est de :',
        options: ['20 %', '50 %', '200 %', '400 %'],
        correctIndex: 1,
        explanation: '200 / 400 × 100 = 50 %.'
      }
    ],
    lexicon: [
      { term: 'Taux de couverture', definition: 'Rapport entre les exportations et les importations, en pourcentage.' },
      { term: 'Taux d’ouverture', definition: 'Part des échanges extérieurs rapportée au PIB, qui mesure la dépendance au commerce extérieur.' },
      { term: 'Taux de pénétration', definition: 'Part des importations dans la demande intérieure.' },
      { term: 'Demande intérieure', definition: 'Ce qui est disponible sur le marché d’un pays : PIB plus importations moins exportations.' }
    ]
  },
  {
    id: 'tle-eco-11-libre-echange',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 11,
    title: 'Le libre-échange : avantages et limites pour les pays en développement',
    subtitle: 'Avantages absolus et comparatifs, spécialisation et gains de l’échange',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Définir le libre-échange et expliquer la théorie des avantages comparatifs',
      'Identifier l’avantage comparatif d’un pays à partir de données chiffrées',
      'Discuter les avantages et les limites du libre-échange pour les pays en développement'
    ],
    memo: [
      'Libre-échange : échanges de biens et de services sans droits de douane ni restrictions.',
      'Adam Smith (1776) : avantages absolus ; David Ricardo (1817) : avantages comparatifs.',
      'Un pays se spécialise dans la production où son coût d’opportunité est le plus faible.'
    ],
    sections: [
      {
        title: '1. Le libre-échange et ses théories',
        paragraphs: [
          'Le libre-échange est le principe selon lequel les échanges internationaux doivent se dérouler sans obstacle : ni droits de douane élevés, ni quotas, ni interdictions. Il s’appuie sur l’idée que chaque pays gagne à se spécialiser.',
          'Adam Smith (1776) affirme qu’un pays doit produire ce qu’il fait à un coût plus bas que les autres (avantage absolu). David Ricardo (1817) va plus loin : même un pays moins efficace dans tout gagne à se spécialiser dans ce qu’il fait relativement le mieux, c’est son avantage comparatif.'
        ]
      },
      {
        title: '2. Calculer un avantage comparatif',
        paragraphs: [
          'Le coût d’opportunité d’un bien est la quantité de l’autre bien à laquelle on renonce pour le produire. Le pays qui a le coût d’opportunité le plus bas pour un bien y a l’avantage comparatif.',
          'Exemple (valeurs fictives) : pour produire une tonne d’arachide, le Sénégal a besoin de 6 journées de travail et pour une tonne de riz de 8 journées ; la Thaïlande de 12 et 10 journées. Le coût d’opportunité d’une tonne d’arachide est de 6 / 8 = 0,75 tonne de riz pour le Sénégal et de 12 / 10 = 1,2 tonne de riz pour la Thaïlande. Le Sénégal a donc l’avantage comparatif en arachide, la Thaïlande en riz, même si le Sénégal est plus productif dans les deux.'
        ],
        table: {
          headers: ['', 'Sénégal', 'Thaïlande'],
          rows: [
            ['Jours de travail pour 1 t d’arachide', '6', '12'],
            ['Jours de travail pour 1 t de riz', '8', '10'],
            ['Coût d’opportunité de 1 t d’arachide (en t de riz)', '6 / 8 = 0,75', '12 / 10 = 1,2'],
            ['Spécialisation conseillée', 'Arachide', 'Riz']
          ]
        }
      },
      {
        title: '3. Gains et limites pour les pays en développement',
        paragraphs: [
          'Le libre-échange apporte des prix plus bas, un plus grand choix pour les consommateurs, des économies d’échelle grâce à des marchés plus larges, la concurrence qui pousse à innover, et l’accès à des technologies.',
          'Mais il a aussi des limites pour les pays en développement : ils se spécialisent souvent dans des produits primaires aux prix instables et dont les termes de l’échange se détériorent ; leurs industries naissantes sont exposées à la concurrence de produits étrangers plus efficaces ; les subventions des pays riches à leur agriculture (par exemple le coton) font baisser les prix mondiaux et pénalisent les producteurs africains ; enfin l’ouverture peut accroître la dépendance alimentaire, comme pour le riz importé.'
        ],
        table: {
          headers: ['Avantages', 'Limites pour les pays en développement'],
          rows: [
            ['Prix plus bas, choix plus large', 'Spécialisation dans des produits primaires instables'],
            ['Économies d’échelle, concurrence', 'Industries naissantes menacées'],
            ['Transfert de technologie, investissement étranger', 'Subventions agricoles des pays riches (coton)'],
            ['Croissance des exportations', 'Dépendance alimentaire et recettes douanières réduites']
          ]
        }
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Avantage comparatif',
        statement: 'Pour produire une tonne de mil, le Sénégal a besoin de 4 journées de travail et pour une tonne de sorgho de 5 journées. Le Mali a besoin de 3 journées pour le mil et de 6 pour le sorgho. Calculez les coûts d’opportunité du mil en tonnes de sorgho et dites qui doit se spécialiser dans quoi.',
        solution: 'Coût d’opportunité d’une tonne de mil : Sénégal 4 / 5 = 0,8 tonne de sorgho ; Mali 3 / 6 = 0,5 tonne de sorgho. Le Mali a le coût d’opportunité le plus faible pour le mil : il se spécialise dans le mil. Le Sénégal, qui a l’avantage comparatif en sorgho (coût d’opportunité de 5 / 4 = 1,25 tonne de mil contre 6 / 3 = 2 pour le Mali), se spécialise dans le sorgho.'
      },
      {
        title: 'Exercice 2 : Arachide et riz',
        statement: 'Reprenez l’exemple du cours : Sénégal (arachide 6 jours, riz 8 jours), Thaïlande (arachide 12, riz 10). Le Sénégal est plus productif dans les deux produits. Pourquoi a-t-il pourtant intérêt à échanger ?',
        solution: 'Parce que l’échange se fonde sur l’avantage comparatif, pas sur l’avantage absolu. Le Sénégal renonce à 0,75 t de riz pour produire 1 t d’arachide, contre 1,2 t pour la Thaïlande : il a intérêt à produire l’arachide et à importer du riz. Chaque pays consacre son travail à ce qu’il fait relativement le mieux et les deux disposent de plus de biens.'
      },
      {
        title: 'Exercice 3 : Effets du libre-échange',
        statement: 'Le libre-échange favorise-t-il la croissance des pays en développement ? Donnez deux arguments pour et deux arguments contre.',
        solution: 'Pour : les marchés plus larges permettent des économies d’échelle et des exportations en hausse ; la concurrence et les transferts de technologie améliorent la productivité. Contre : les pays restent spécialisés dans des produits primaires dont les termes de l’échange se détériorent ; les industries naissantes sont menacées par des importations moins chères, ce qui freine l’industrialisation.'
      },
      {
        title: 'Exercice 4 : Le coton africain',
        statement: 'Pourquoi les subventions versées par certains pays riches à leurs producteurs de coton pénalisent-elles les pays africains producteurs de coton ?',
        solution: 'Ces subventions permettent à leurs producteurs de vendre à bas prix et augmentent l’offre mondiale, ce qui fait baisser le cours du coton. Les producteurs africains, qui ne reçoivent pas d’aide comparable, voient leurs revenus diminuer alors que leurs coûts restent stables.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'La théorie des avantages comparatifs est due à :',
        options: ['David Ricardo', 'Karl Marx', 'John Keynes', 'Max Weber'],
        correctIndex: 0,
        explanation: 'Ricardo l’a exposée en 1817.'
      },
      {
        title: 'Quiz',
        statement: 'Le coût d’opportunité d’un bien est :',
        options: [
          'Son prix de vente',
          'La quantité d’un autre bien à laquelle on renonce pour le produire',
          'Son coût de transport',
          'Sa valeur nominale'
        ],
        correctIndex: 1,
        explanation: 'C’est ce à quoi on renonce pour produire le bien.'
      },
      {
        title: 'Quiz',
        statement: 'Le libre-échange suppose :',
        options: ['Des quotas stricts', 'Des échanges sans obstacles', 'Une interdiction des importations', 'Des droits de douane très élevés'],
        correctIndex: 1,
        explanation: 'C’est l’absence d’entraves aux échanges.'
      },
      {
        title: 'Quiz',
        statement: 'Une limite du libre-échange pour un pays en développement est :',
        options: [
          'Les prix plus bas pour les consommateurs',
          'La menace pour les industries naissantes',
          'L’accès à de nouveaux marchés',
          'Le transfert de technologie'
        ],
        correctIndex: 1,
        explanation: 'Les jeunes industries ne résistent pas toujours à la concurrence étrangère.'
      }
    ],
    lexicon: [
      { term: 'Libre-échange', definition: 'Doctrine et pratique des échanges sans obstacles entre pays (droits de douane, quotas).' },
      { term: 'Avantage comparatif', definition: 'Situation où un pays produit un bien à un coût d’opportunité plus faible que les autres pays.' },
      { term: 'Coût d’opportunité', definition: 'Valeur de ce à quoi on renonce pour produire ou obtenir autre chose.' },
      { term: 'Spécialisation', definition: 'Concentration d’un pays ou d’une entreprise sur les productions où il est le plus efficace.' }
    ]
  },
  {
    id: 'tle-eco-12-protectionnisme',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 12,
    title: 'Le protectionnisme : formes, arguments et effets',
    subtitle: 'Droits de douane, quotas, dumping, protectionnisme éducateur et guerres commerciales',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir le protectionnisme et ses principales formes',
      'Présenter les arguments et les effets du protectionnisme',
      'Calculer l’effet d’un droit de douane sur un prix et sur les recettes'
    ],
    memo: [
      'Protectionnisme : ensemble de mesures qui protègent la production nationale de la concurrence étrangère.',
      'Protectionnisme éducateur (Friedrich List, 1841) : protéger temporairement les industries naissantes jusqu’à ce qu’elles soient compétitives.',
      'Dumping : vendre à l’étranger à un prix inférieur au prix pratiqué sur le marché intérieur ou au coût de production.'
    ],
    sections: [
      {
        title: '1. Les formes du protectionnisme',
        paragraphs: [
          'Le protectionnisme vise à limiter les importations pour défendre les producteurs nationaux. Il prend des formes tarifaires (droits de douane, taxes) et non tarifaires (quotas, normes, licences, subventions, embargo).'
        ],
        table: {
          headers: ['Forme', 'Principe', 'Exemple'],
          rows: [
            ['Droit de douane', 'Taxe sur les importations qui en augmente le prix', 'Taxe de 20 % sur le riz importé'],
            ['Quota', 'Limite en quantité des importations', 'Autorisation de 100 000 tonnes par an'],
            ['Normes et licences', 'Exigences techniques ou administratives', 'Normes sanitaires, autorisation préalable'],
            ['Subvention', 'Aide aux producteurs nationaux', 'Prix garanti aux producteurs'],
            ['Embargo', 'Interdiction totale de commerce', 'Suspension d’importations d’un produit ou d’un pays']
          ]
        },
        callouts: [
          {
            type: 'tip',
            title: 'Exemple sénégalais',
            body: 'Pour protéger les producteurs locaux pendant la récolte, l’État a plusieurs fois restreint ou suspendu l’importation d’oignon.'
          }
        ]
      },
      {
        title: '2. Les arguments pour et contre',
        paragraphs: [
          'Arguments en faveur : protéger les industries naissantes (protectionnisme éducateur de Friedrich List), préserver des emplois, garantir la sécurité alimentaire, lutter contre le dumping et la concurrence déloyale, obtenir des recettes douanières.',
          'Arguments contre : les prix augmentent pour les consommateurs, le choix se réduit, les entreprises protégées perdent l’incitation à innover, et les autres pays peuvent riposter par des représailles. Ces ripostes déclenchent une guerre commerciale qui réduit les échanges et la croissance mondiale : en 2018, les États-Unis ont relevé leurs droits de douane sur l’acier et l’aluminium, et plusieurs pays ont riposté en taxant des produits américains.'
        ]
      },
      {
        title: '3. Un protectionnisme qui stimule la croissance ?',
        paragraphs: [
          'Le protectionnisme peut aider à court terme une industrie jeune à se développer, à condition d’être temporaire, ciblé et accompagné d’une politique d’amélioration de la productivité. Généralisé et durable, il coûte plus qu’il ne rapporte : la protection enferme l’économie dans la faible compétitivité.',
          'Pour les pays en développement, la solution se trouve souvent dans un compromis : protection limitée et temporaire de quelques secteurs, ouverture progressive et accords régionaux.'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Effet d’un droit de douane',
        statement: 'Le riz importé arrive au port à 300 FCFA le kilogramme (valeur CAF). L’État applique un droit de douane de 20 %. Calculez le nouveau prix. Si le pays importe 500 000 tonnes, quelles sont les recettes douanières ?',
        solution: 'Droit de douane = 300 × 0,20 = 60 FCFA par kg. Nouveau prix = 300 + 60 = 360 FCFA par kg. 500 000 tonnes = 500 000 000 kg. Recettes = 500 000 000 × 60 = 30 000 000 000 FCFA, soit 30 milliards de FCFA.'
      },
      {
        title: 'Exercice 2 : Définir',
        statement: 'Définissez : protectionnisme éducateur, dumping.',
        solution: 'Protectionnisme éducateur : protection temporaire des industries naissantes d’un pays (par des droits de douane ou des quotas) jusqu’à ce qu’elles soient assez fortes pour faire face à la concurrence étrangère. Dumping : vente de produits à l’étranger à un prix inférieur à leur prix sur le marché intérieur ou à leur coût de production.'
      },
      {
        title: 'Exercice 3 : Effets sur les consommateurs et les producteurs',
        statement: 'Un quota limite fortement les importations de poulets congelés. Quels sont les effets sur les éleveurs locaux et sur les consommateurs ?',
        solution: 'Pour les éleveurs locaux : moins de concurrence, ventes et prix plus élevés, soutien à l’emploi. Pour les consommateurs : prix plus élevés, choix réduit. L’effet dépend de la capacité des éleveurs à augmenter leur production et à améliorer leur qualité.'
      },
      {
        title: 'Exercice 4 : Guerre commerciale',
        statement: 'Expliquez en quatre lignes comment le protectionnisme peut déclencher une guerre commerciale.',
        solution: 'Un pays qui taxe fortement les produits étrangers nuit aux exportateurs des autres pays. Ceux-ci peuvent riposter en taxant à leur tour les produits du premier pays. Les droits de douane montent des deux côtés, les échanges baissent, les exportateurs perdent des marchés et licencient. Tout le monde y perd : le commerce et la croissance mondiale ralentissent.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'Un quota est :',
        options: ['Une taxe sur les importations', 'Une limite en quantité des importations', 'Une aide à l’exportation', 'Un prêt à l’étranger'],
        correctIndex: 1,
        explanation: 'Le quota limite le volume autorisé.'
      },
      {
        title: 'Quiz',
        statement: 'Le protectionnisme éducateur est défendu par :',
        options: ['Friedrich List', 'David Ricardo', 'Adam Smith', 'Karl Marx'],
        correctIndex: 0,
        explanation: 'List (1841) défendait la protection des industries naissantes.'
      },
      {
        title: 'Quiz',
        statement: 'Un effet négatif du protectionnisme pour les consommateurs est :',
        options: ['Des prix plus élevés', 'Des prix plus bas', 'Un choix plus large', 'Moins de taxes'],
        correctIndex: 0,
        explanation: 'Les produits importés taxés coûtent plus cher.'
      },
      {
        title: 'Quiz',
        statement: 'Le dumping consiste à :',
        options: [
          'Vendre à l’étranger à un prix anormalement bas',
          'Interdire les importations',
          'Acheter à l’étranger très cher',
          'Augmenter le taux de change'
        ],
        correctIndex: 0,
        explanation: 'C’est une vente à un prix inférieur au prix intérieur ou au coût.'
      }
    ],
    lexicon: [
      { term: 'Protectionnisme', definition: 'Politique qui protège la production nationale de la concurrence étrangère.' },
      { term: 'Droit de douane', definition: 'Taxe perçue sur les marchandises qui franchissent la frontière.' },
      { term: 'Quota', definition: 'Limite fixée à la quantité d’un produit qui peut être importé.' },
      { term: 'Guerre commerciale', definition: 'Escalade de mesures de protection et de représailles entre pays.' }
    ]
  },
  {
    id: 'tle-eco-13-insertion-afrique-integration',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 13,
    title: 'L’insertion de l’Afrique dans le commerce mondial et l’intégration régionale',
    subtitle: 'Faible part dans les échanges, UEMOA, CEDEAO, ZLECAf et OMC',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer la faible insertion des économies africaines dans le commerce international',
      'Présenter les organisations d’intégration : UEMOA, CEDEAO, ZLECAf, OMC',
      'Calculer la part du commerce intra-régional'
    ],
    memo: [
      'L’Afrique représente une part très faible du commerce mondial (de l’ordre de 2 à 3 %), surtout avec des produits primaires.',
      'Le commerce entre pays africains est faible : de l’ordre de 15 % des exportations, contre plus de 60 % en Europe.',
      'UEMOA (traité de 1994, 8 pays) : union monétaire et douanière ; ZLECAf : zone de libre-échange continentale (échanges ouverts depuis 2021).'
    ],
    sections: [
      {
        title: '1. Une insertion faible et déséquilibrée',
        paragraphs: [
          'L’Afrique exporte surtout des produits primaires (pétrole, minerais, produits agricoles) et importe des produits manufacturés, de l’énergie et des denrées alimentaires. Sa part dans le commerce mondial reste faible. Plusieurs raisons l’expliquent.'
        ],
        table: {
          headers: ['Cause', 'Explication'],
          rows: [
            ['Spécialisation primaire', 'Produits peu transformés, prix instables, valeur ajoutée captée à l’étranger'],
            ['Infrastructures insuffisantes', 'Routes, ports, chemins de fer et énergie qui augmentent les coûts'],
            ['Barrières non tarifaires', 'Procédures douanières lentes, normes et contrôles multiples aux frontières'],
            ['Marchés étroits et faible industrie', 'Peu de produits manufacturés à exporter'],
            ['Dépendance envers quelques partenaires', 'Concentration des exportations vers l’Europe, la Chine et quelques autres pays']
          ]
        }
      },
      {
        title: '2. L’intégration régionale',
        paragraphs: [
          'Pour élargir leurs marchés, les pays se regroupent. L’Union économique et monétaire ouest-africaine (UEMOA), créée par le traité de Dakar de 1994, réunit huit pays (Bénin, Burkina Faso, Côte d’Ivoire, Guinée-Bissau, Mali, Niger, Sénégal, Togo) autour d’une monnaie commune, le franc CFA, et d’un tarif extérieur commun appliqué depuis 2000. La CEDEAO, créée en 1975, a une zone plus large.',
          'La Zone de libre-échange continentale africaine (ZLECAf), dont les échanges ont commencé en 2021, vise à supprimer progressivement les droits de douane sur la plus grande partie des produits échangés entre pays africains et à créer un marché continental. Son siège est à Accra.'
        ],
        callouts: [
          {
            type: 'info',
            title: 'Les regroupements évoluent',
            body: 'La composition de ces organisations peut changer avec l’actualité politique. Pour un devoir, suivre le programme et les informations du cours.'
          }
        ]
      },
      {
        title: '3. L’Organisation mondiale du commerce',
        paragraphs: [
          'L’Organisation mondiale du commerce (OMC), créée en 1995 à Genève (elle a succédé au GATT de 1947), fixe les règles du commerce mondial, organise les négociations commerciales et règle les différends entre pays membres. Le Sénégal en est membre depuis 1995.',
          'Pour les pays africains, l’OMC offre un cadre de règles et des possibilités de recours, mais ses négociations sont dominées par les grandes puissances, et les subventions agricoles des pays riches restent un sujet de conflit.'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Commerce intra-régional',
        statement: 'Les exportations totales d’une région sont de 500 milliards de dollars, dont 75 milliards vers des pays de la même région. Calculez la part du commerce intra-régional et comparez avec l’Europe (plus de 60 %).',
        solution: 'Part intra-régionale = 75 / 500 × 100 = 15 %. Elle est très inférieure à celle de l’Europe (plus de 60 %) : les pays de la région commercent peu entre eux et dépendent davantage de partenaires extérieurs.'
      },
      {
        title: 'Exercice 2 : Faible insertion',
        statement: 'Donnez trois raisons de la faible insertion des économies africaines dans le commerce international (dix lignes au maximum).',
        solution: 'La première raison est la spécialisation dans des produits primaires dont les prix sont instables et qui rapportent peu de valeur ajoutée. La deuxième est l’insuffisance des infrastructures (routes, ports, énergie) et la lourdeur des procédures douanières, qui augmentent les coûts. La troisième est la faiblesse de l’industrie et l’étroitesse des marchés nationaux : peu de produits manufacturés sont compétitifs à l’exportation.'
      },
      {
        title: 'Exercice 3 : L’UEMOA',
        statement: 'Citez quatre pays membres de l’UEMOA et deux objectifs de cette union.',
        solution: 'Pays : Sénégal, Côte d’Ivoire, Mali, Bénin (ou Burkina Faso, Niger, Togo, Guinée-Bissau). Objectifs : avoir une monnaie commune et une politique monétaire commune ; créer un marché unique sans droits de douane internes et avec un tarif extérieur commun.'
      },
      {
        title: 'Exercice 4 : ZLECAf et entreprises sénégalaises',
        statement: 'Quel avantage une entreprise sénégalaise de transformation agroalimentaire peut-elle tirer de la ZLECAf ?',
        solution: 'Elle accède à un marché beaucoup plus large que le marché national, avec des droits de douane réduits sur ses ventes dans d’autres pays africains. Elle peut produire en plus grande quantité et réaliser des économies d’échelle, à condition d’améliorer sa qualité et sa logistique.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'L’UEMOA a été créée par le traité de :',
        options: ['Dakar, en 1994', 'Paris, en 1960', 'Lagos, en 1975', 'Genève, en 1995'],
        correctIndex: 0,
        explanation: 'Le traité de l’UEMOA a été signé à Dakar en janvier 1994.'
      },
      {
        title: 'Quiz',
        statement: 'L’OMC a été créée en :',
        options: ['1945', '1975', '1995', '2021'],
        correctIndex: 2,
        explanation: 'L’OMC a commencé ses activités en 1995 et succède au GATT.'
      },
      {
        title: 'Quiz',
        statement: 'La ZLECAf vise à :',
        options: [
          'Créer un marché continental africain avec moins de droits de douane',
          'Supprimer le FCFA',
          'Interdire les importations',
          'Fixer les prix du pétrole'
        ],
        correctIndex: 0,
        explanation: 'C’est une zone de libre-échange à l’échelle du continent.'
      },
      {
        title: 'Quiz',
        statement: 'Le commerce entre pays africains est :',
        options: ['Très élevé', 'Faible par rapport aux autres régions', 'Égal à celui de l’Europe', 'Inexistant'],
        correctIndex: 1,
        explanation: 'Il est de l’ordre de 15 % des exportations, bien moins qu’ailleurs.'
      }
    ],
    lexicon: [
      { term: 'Intégration régionale', definition: 'Rapprochement de plusieurs pays d’une même région (suppression d’obstacles aux échanges, règles communes).' },
      { term: 'Tarif extérieur commun', definition: 'Droits de douane identiques appliqués par tous les pays d’une union douanière aux produits venant de l’extérieur.' },
      { term: 'Union douanière', definition: 'Espace sans droits de douane à l’intérieur et avec un tarif extérieur commun.' },
      { term: 'OMC', definition: 'Organisation mondiale du commerce, qui fixe les règles des échanges et règle les différends.' }
    ]
  },
  {
    id: 'tle-eco-14-methodo-definir-interpreter',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 14,
    title: 'Méthodologie 1 : définir des termes et interpréter des valeurs',
    subtitle: 'Rédiger une définition, interpréter un chiffre, expliquer une phrase',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Rédiger une définition précise d’un terme économique',
      'Interpréter une valeur par une phrase complète avec unité et date',
      'Répondre à une question de cours en quelques lignes'
    ],
    memo: [
      'Définition : genre (à quelle famille appartient le terme) + différence spécifique (ce qui le distingue) + éventuellement un exemple.',
      'Interprétation : sujet + verbe + valeur + unité + date + sens économique.',
      'Question de cours : réponse structurée, sans hors-sujet, dans la limite de lignes demandée.'
    ],
    sections: [
      {
        title: '1. Rédiger une définition',
        paragraphs: [
          'Une bonne définition dit ce qu’est le terme sans le répéter. On part du genre (la famille) puis on précise la différence spécifique. On peut ajouter un exemple court, mais il ne remplace jamais la définition.',
          'Exemple pour « croissance économique » : augmentation soutenue, sur une longue période, de la production d’un pays, mesurée par le taux de variation du PIB réel. Le genre est « augmentation de la production », la précision est « soutenue, longue période, PIB réel ».'
        ],
        callouts: [
          {
            type: 'warning',
            title: 'À éviter',
            body: 'Ne définissez pas un mot par lui-même (« la pauvreté, c’est être pauvre »), ne mélangez pas deux notions voisines (croissance et expansion, PIB nominal et PIB réel) et ne donnez pas seulement un exemple.'
          }
        ]
      },
      {
        title: '2. Interpréter une valeur',
        paragraphs: [
          'Interpréter, c’est dire ce que signifie concrètement un chiffre. On rédige une phrase complète qui contient : le sujet, la valeur avec son unité, la période et le sens économique.',
          'Exemple : « En 2022, le taux de couverture du Sénégal est de 51 %, ce qui signifie que les exportations ne financent qu’un peu plus de la moitié des importations : le pays a un déficit commercial. »'
        ],
        table: {
          headers: ['Valeur', 'Interprétation attendue'],
          rows: [
            ['Taux de croissance du PIB : 6 % en 2019', 'En 2019, la production réelle du pays a augmenté de 6 % par rapport à 2018'],
            ['Taux de pauvreté : 37,5 %', 'Un peu plus de trois personnes sur huit vivent sous le seuil de pauvreté'],
            ['Taux d’ouverture : 35 %', 'Les échanges extérieurs représentent environ 35 % de la richesse produite : l’économie dépend modérément du commerce extérieur']
          ]
        }
      },
      {
        title: '3. Expliquer une phrase et répondre à une question de cours',
        paragraphs: [
          'Pour expliquer une phrase soulignée dans un document, on la reformule avec ses propres mots, on en donne le sens économique, puis on la relie au thème du sujet. Pour une question de cours limitée à cinq ou dix lignes, on annonce l’idée, on la développe avec deux ou trois arguments, et on termine par une phrase de conclusion.',
          'On respecte toujours le nombre de lignes demandé et on utilise le vocabulaire du cours.'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Définir',
        statement: 'Définissez : dumping, termes de l’échange, capital humain, PIB.',
        solution: 'Dumping : vente à l’étranger à un prix inférieur au prix intérieur ou au coût de production. Termes de l’échange : rapport entre l’indice des prix des exportations et celui des prix des importations. Capital humain : ensemble des connaissances, compétences et de la santé qui augmentent la productivité d’une personne. PIB : valeur de tous les biens et services produits sur le territoire d’un pays en une année.'
      },
      {
        title: 'Exercice 2 : Interpréter un taux',
        statement: 'Interprétez : « le taux de pénétration est de 40 % en 2021 ».',
        solution: 'En 2021, les produits importés représentent 40 % de la demande intérieure : 40 % de ce qui est consommé ou investi dans le pays vient de l’étranger. La production locale couvre donc 60 % de la demande.'
      },
      {
        title: 'Exercice 3 : Corriger une définition',
        statement: 'Un élève écrit : « Le protectionnisme, c’est quand on protège ». Que lui reprochez-vous et quelle définition proposez-vous ?',
        solution: 'Il répète le mot à définir et ne précise ni l’objet, ni les moyens. Définition correcte : politique qui protège la production nationale de la concurrence étrangère par des droits de douane, des quotas ou d’autres restrictions aux importations.'
      },
      {
        title: 'Exercice 4 : Expliquer une phrase',
        statement: 'Expliquez la phrase : « Le protectionnisme déclenche des guerres commerciales et des représailles entre les nations ».',
        solution: 'Quand un pays taxe ou limite les importations, les pays touchés peuvent répondre en faisant la même chose contre ses exportations : ce sont des représailles. Le cycle de hausses de droits de douane réduit le commerce mondial et pénalise tout le monde. La phrase souligne donc un risque du protectionnisme : ses effets dépassent le pays qui protège.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'Une définition commence par :',
        options: [
          'Un exemple seul',
          'Le genre puis la différence spécifique',
          'La répétition du mot',
          'Un calcul'
        ],
        correctIndex: 1,
        explanation: 'On situe le terme dans une famille puis on le distingue.'
      },
      {
        title: 'Quiz',
        statement: 'Une interprétation contient :',
        options: [
          'Seulement le nombre',
          'Le chiffre, l’unité, la date et le sens économique',
          'Une définition du mot',
          'Un graphique'
        ],
        correctIndex: 1,
        explanation: 'Interpréter, c’est dire ce que le chiffre signifie.'
      },
      {
        title: 'Quiz',
        statement: 'Pour une question de cours limitée à 5 lignes, on doit :',
        options: [
          'Écrire une page',
          'Respecter la limite et aller à l’essentiel',
          'Ne rien écrire',
          'Copier le texte du document'
        ],
        correctIndex: 1,
        explanation: 'La concision fait partie de l’exercice.'
      },
      {
        title: 'Quiz',
        statement: 'Interpréter « taux de couverture 80 % » signifie dire que :',
        options: [
          'Les exportations paient 80 % des importations',
          'Le PIB augmente de 80 %',
          'Les prix montent de 80 %',
          'Le chômage est de 80 %'
        ],
        correctIndex: 0,
        explanation: 'Taux de couverture = X / M × 100.'
      }
    ],
    lexicon: [
      { term: 'Définition', definition: 'Énoncé précis du sens d’un terme : genre et différence spécifique.' },
      { term: 'Interpréter', definition: 'Expliquer la signification économique d’une valeur chiffrée.' },
      { term: 'Différence spécifique', definition: 'Caractère qui distingue un terme des autres du même genre.' },
      { term: 'Document', definition: 'Texte, tableau ou graphique fourni dans le sujet et à exploiter.' }
    ]
  },
  {
    id: 'tle-eco-15-methodo-calculs-graphiques',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 15,
    title: 'Méthodologie 2 : calculer et représenter graphiquement',
    subtitle: 'Écart absolu, taux de variation, indices, taux moyen, diagrammes',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer un écart absolu, un taux de variation, un indice et un taux de croissance annuel moyen',
      'Choisir le diagramme adapté à des données',
      'Construire un graphique complet (titre, axes, échelle, unités, source)'
    ],
    memo: [
      'Écart absolu = valeur finale − valeur initiale ; taux de variation = écart / valeur initiale × 100.',
      'Indice base 100 = valeur de l’année / valeur de l’année de base × 100.',
      'Taux de croissance annuel moyen = (valeur finale / valeur initiale) puissance 1/n − 1, avec n le nombre d’années.'
    ],
    sections: [
      {
        title: '1. Les calculs à maîtriser',
        paragraphs: [
          'Quatre calculs reviennent dans presque toutes les épreuves. Il faut écrire la formule, faire l’application numérique et conclure avec l’unité.'
        ],
        table: {
          headers: ['Calcul', 'Formule', 'Exemple'],
          rows: [
            ['Écart absolu', 'Vfinale − Vinitiale', 'Taux de pauvreté : 34 − 37,5 = −3,5 points'],
            ['Taux de variation', '(Vf − Vi) / Vi × 100', '(34 − 37,5) / 37,5 × 100 = −9,3 %'],
            ['Indice base 100', 'Vn / V base × 100', '220 / 200 × 100 = 110'],
            ['Taux de croissance annuel moyen', '(Vf / Vi)^(1/n) − 1', '(13 310 / 10 000)^(1/3) − 1 = 10 %']
          ]
        },
        callouts: [
          {
            type: 'warning',
            title: 'Points ou pourcentage ?',
            body: 'La différence entre deux taux s’exprime en points de pourcentage (37,5 % à 34 % : −3,5 points). Le taux de variation relatif (−9,3 %) est une autre grandeur.'
          }
        ]
      },
      {
        title: '2. Choisir le bon diagramme',
        paragraphs: [
          'Le choix dépend de la nature des données : comparaison de plusieurs pays ou secteurs à une date, évolution dans le temps, structure d’un total.'
        ],
        table: {
          headers: ['Type de données', 'Diagramme', 'Exemple'],
          rows: [
            ['Valeurs discrètes à une date ou sur quelques années', 'Diagramme en bâtons', 'PIB du Sénégal de 2018 à 2022'],
            ['Comparaison de groupes ou de pays', 'Diagramme en barres (verticales ou horizontales)', 'Taux de croissance de plusieurs pays'],
            ['Structure d’un total (parts en %)', 'Diagramme en bande ou en secteurs', 'Répartition du PIB par secteur'],
            ['Évolution continue sur une longue période', 'Courbe', 'Prix d’un produit sur 20 ans']
          ]
        }
      },
      {
        title: '3. Construire un graphique complet',
        paragraphs: [
          'Tout graphique doit comporter : un titre qui dit ce qui est représenté, des axes clairement tracés, une échelle régulière et adaptée (par exemple 1 cm pour 1 % ou pour 10 milliards), les unités, la légende quand il y a plusieurs séries, et la source. Les barres d’un diagramme en barres ont la même largeur et sont séparées par un espace ; dans un diagramme en bandes, les segments ont la même hauteur et leurs longueurs sont proportionnelles aux valeurs.',
          'On commence par lire le tableau, on repère la valeur maximale pour choisir l’échelle, puis on trace, on vérifie chaque valeur et on relit le titre.'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Écart et variation',
        statement: 'Le taux de pauvreté d’un pays passe de 37,5 % à 34 %. Calculez l’écart absolu et le taux de variation relatif.',
        solution: 'Écart absolu = 34 − 37,5 = −3,5 points de pourcentage. Taux de variation relatif = (34 − 37,5) / 37,5 × 100 = −9,3 % environ. Le taux de pauvreté a baissé de 3,5 points, soit de 9,3 % de sa valeur initiale.'
      },
      {
        title: 'Exercice 2 : Indices',
        statement: 'Le PIB d’un pays est de 200 en 2020, 220 en 2021 et 242 en 2022 (milliards de FCFA). Calculez les indices base 100 en 2020.',
        solution: 'Indice 2020 = 100. Indice 2021 = 220 / 200 × 100 = 110. Indice 2022 = 242 / 200 × 100 = 121. Le PIB a augmenté de 21 % entre 2020 et 2022.'
      },
      {
        title: 'Exercice 3 : Taux de croissance annuel moyen',
        statement: 'Le PIB passe de 10 000 à 13 310 milliards de FCFA en trois ans. Calculez le taux de croissance annuel moyen.',
        solution: 'Rapport = 13 310 / 10 000 = 1,331. Racine cubique de 1,331 = 1,1. Taux de croissance annuel moyen = 1,1 − 1 = 0,10, soit 10 % par an.'
      },
      {
        title: 'Exercice 4 : Construire un diagramme',
        statement: 'Les taux de croissance du PIB de quatre pays sont : pays A 6,3 % ; pays B 3,0 % ; pays C 2,5 % ; pays D 3,8 %. Choisissez le diagramme adapté, l’échelle, et décrivez sa construction.',
        solution: 'On compare quatre pays à une même date : diagramme en barres verticales. Le maximum est 6,3 % : on gradue l’axe vertical de 0 à 7 % avec 1 cm pour 1 %. Les pays A, B, C, D sont placés en abscisse avec des barres de même largeur espacées. Les hauteurs sont de 6,3 cm, 3,0 cm, 2,5 cm et 3,8 cm. On ajoute le titre « Taux de croissance du PIB des pays A à D », l’unité (%) et la source.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'L’écart absolu entre 12 % et 9 % est de :',
        options: ['3 points', '33 %', '0,75 point', '21 points'],
        correctIndex: 0,
        explanation: '12 − 9 = 3 points de pourcentage.'
      },
      {
        title: 'Quiz',
        statement: 'Avec une base 100 en 2020 et une valeur de 150 en 2023, la hausse est de :',
        options: ['15 %', '50 %', '150 %', '100 %'],
        correctIndex: 1,
        explanation: 'Indice 150 signifie +50 % par rapport à la base.'
      },
      {
        title: 'Quiz',
        statement: 'Pour comparer les taux de croissance de cinq pays la même année, on utilise :',
        options: ['Un diagramme en barres', 'Une courbe chronologique', 'Un organigramme', 'Un tableau de flux'],
        correctIndex: 0,
        explanation: 'Les barres permettent de comparer des groupes à une date.'
      },
      {
        title: 'Quiz',
        statement: 'Un graphique doit obligatoirement comporter :',
        options: [
          'Un titre, des axes, une échelle, des unités',
          'Uniquement des couleurs',
          'Seulement des chiffres',
          'Une image'
        ],
        correctIndex: 0,
        explanation: 'Ces éléments rendent le graphique lisible et exact.'
      }
    ],
    lexicon: [
      { term: 'Écart absolu', definition: 'Différence entre deux valeurs, exprimée dans la même unité (en points pour deux taux).' },
      { term: 'Taux de variation', definition: 'Rapport entre la variation d’une grandeur et sa valeur initiale, en pourcentage.' },
      { term: 'Indice base 100', definition: 'Valeur rapportée à celle d’une année de base fixée à 100.' },
      { term: 'Diagramme en bâtons', definition: 'Graphique où chaque valeur est représentée par un trait vertical.' }
    ]
  },
  {
    id: 'tle-eco-16-sujet-argumentatif',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 16,
    title: 'Méthodologie 3 : le sujet argumentatif',
    subtitle: 'Analyser la question, construire un plan, rédiger introduction et conclusion',
    duration: '50 min',
    difficulty: 'Difficile',
    objectives: [
      'Analyser une question argumentative (termes, problématique)',
      'Construire un plan qui confronte des arguments pour et contre',
      'Rédiger une introduction et une conclusion'
    ],
    memo: [
      'Le sujet argumentatif est une question fermée (« X permet-il Y ? ») à laquelle on répond de façon nuancée, avec des arguments, des exemples et les documents du dossier.',
      'Plan dialectique : oui (arguments favorables) puis mais (limites), ou atouts puis conditions.',
      'Introduction : accroche, définition des termes, problématique, annonce du plan. Conclusion : réponse claire et ouverture.'
    ],
    sections: [
      {
        title: '1. Analyser le sujet',
        paragraphs: [
          'Le sujet argumentatif vaut la moitié des points. Il se présente sous la forme d’une question : « Le protectionnisme permet-il de stimuler la croissance économique ? », « L’industrialisation permet-elle de sortir l’Afrique du sous-développement ? », « La croissance économique est-elle suffisante pour réduire la pauvreté ? ».',
          'On souligne les termes importants, on les définit, on repère la relation demandée (cause, moyen, condition, suffisance) et on formule la problématique, c’est-à-dire la question à résoudre.'
        ]
      },
      {
        title: '2. Construire le plan',
        paragraphs: [
          'On réunit d’abord des arguments avec leurs exemples : ceux du dossier documentaire (chiffres, textes) et ceux du cours. On les classe ensuite en deux parties.'
        ],
        table: {
          headers: ['Partie', 'Contenu', 'Exemple pour « La croissance suffit-elle à réduire la pauvreté ? »'],
          rows: [
            ['I. Oui, en partie', 'Arguments et exemples favorables', 'Emplois et revenus créés, recettes publiques pour les dépenses sociales'],
            ['II. Mais non, pas à elle seule', 'Limites, conditions, contre-exemples', 'Inégalités, croissance sans emplois, croissance démographique, gouvernance'],
            ['Conclusion', 'Réponse nuancée et ouverture', 'Il faut une croissance inclusive et des politiques sociales']
          ]
        },
        callouts: [
          {
            type: 'tip',
            title: 'Utiliser le dossier',
            body: 'Citez les documents (« selon le document 2, ... »), reprenez des chiffres avec leur unité et leur date, et complétez par vos connaissances du cours. Un argument sans exemple est faible.'
          }
        ]
      },
      {
        title: '3. Rédiger introduction et conclusion',
        paragraphs: [
          'L’introduction comporte quatre temps : une accroche (un fait, un chiffre), la définition des termes clés, la problématique et l’annonce du plan. Chaque partie du développement se compose de paragraphes : une idée, une explication, un exemple, une courte conclusion.',
          'La conclusion répond clairement à la question posée, résume les deux parties et propose une ouverture vers un autre aspect du problème.'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Analyser un sujet',
        statement: 'Sujet : « Le protectionnisme permet-il de stimuler la croissance économique ? ». Identifiez les termes à définir, la relation demandée et formulez la problématique.',
        solution: 'Termes à définir : protectionnisme, croissance économique. Relation demandée : le protectionnisme est-il un moyen de stimuler la croissance ? Problématique : dans quelle mesure et à quelles conditions la protection de la production nationale peut-elle favoriser la croissance, sans en freiner d’autres sources ?'
      },
      {
        title: 'Exercice 2 : Plan en deux parties',
        statement: 'Proposez un plan en deux parties pour le sujet : « Le libre-échange favorise-t-il la croissance économique des pays en développement ? », avec deux arguments par partie.',
        solution: 'I. Le libre-échange peut stimuler la croissance : marchés plus larges et économies d’échelle ; concurrence et transferts de technologie. II. Mais il a des limites pour les pays en développement : spécialisation dans des produits primaires et détérioration des termes de l’échange ; menace pour les industries naissantes et dépendance alimentaire. Conclusion : le libre-échange profite surtout aux pays qui ont déjà une base productive compétitive.'
      },
      {
        title: 'Exercice 3 : Rédiger une introduction',
        statement: 'Rédigez l’introduction du sujet : « L’industrialisation permet-elle de sortir l’Afrique du sous-développement ? ».',
        solution: 'Accroche : le Sénégal vient de commencer à produire du pétrole, alors que l’essentiel de ses exportations reste constitué de produits peu transformés. Définitions : l’industrialisation est le développement des activités de transformation ; le sous-développement désigne un niveau de vie faible et une économie dépendante. Problématique : l’industrialisation suffit-elle à faire sortir l’Afrique du sous-développement ? Plan : nous verrons d’abord que l’industrialisation stimule la croissance et l’emploi, puis qu’elle rencontre des limites qui demandent des conditions.'
      },
      {
        title: 'Exercice 4 : Rédiger une conclusion',
        statement: 'Rédigez la conclusion du sujet : « La croissance économique est-elle suffisante pour réduire la pauvreté dans les pays en développement ? ».',
        solution: 'La croissance crée des emplois, des revenus et des recettes publiques, et elle est donc nécessaire à la réduction de la pauvreté. Elle n’est cependant pas suffisante : inégalités, croissance sans emplois, pression démographique et mauvaise gouvernance en limitent les effets. Il faut donc une croissance inclusive, appuyée par l’éducation, la santé et la protection sociale. La question se pose aussi pour la qualité de la croissance : comment la rendre durable et mieux partagée ?'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'Une problématique est :',
        options: [
          'La question à résoudre dans le devoir',
          'Un résumé du texte',
          'La conclusion',
          'Une définition'
        ],
        correctIndex: 0,
        explanation: 'Elle transforme le sujet en question précise à résoudre.'
      },
      {
        title: 'Quiz',
        statement: 'Un plan dialectique comporte :',
        options: [
          'Une partie « oui » puis une partie « mais »',
          'Une seule partie',
          'Un tableau',
          'Uniquement des définitions'
        ],
        correctIndex: 0,
        explanation: 'On confronte les arguments favorables et les limites.'
      },
      {
        title: 'Quiz',
        statement: 'La conclusion doit :',
        options: [
          'Répondre clairement à la question posée',
          'Introduire de nouveaux arguments longs',
          'Répéter l’introduction mot pour mot',
          'Être supprimée'
        ],
        correctIndex: 0,
        explanation: 'Elle donne la réponse nuancée et ouvre la réflexion.'
      },
      {
        title: 'Quiz',
        statement: 'Un bon argument est toujours accompagné :',
        options: ['D’un exemple ou d’un chiffre', 'D’une citation en anglais', 'D’un dessin', 'D’une date aléatoire'],
        correctIndex: 0,
        explanation: 'L’exemple prouve l’idée avancée.'
      }
    ],
    lexicon: [
      { term: 'Sujet argumentatif', definition: 'Question à laquelle on répond par un développement organisé d’arguments et d’exemples.' },
      { term: 'Problématique', definition: 'Question centrale posée par le sujet et à laquelle répond le devoir.' },
      { term: 'Plan dialectique', definition: 'Plan qui confronte des arguments favorables à des limites ou des objections.' },
      { term: 'Accroche', definition: 'Première phrase de l’introduction qui introduit le thème par un fait ou un chiffre.' }
    ]
  }
];
