export const LESSONS_TLE_ECONOMIE_PART1 = [
  {
    id: 'tle-eco-01-croissance-economique',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 1,
    title: 'La croissance économique : mesure et facteurs',
    subtitle: 'PIB réel, taux de croissance, expansion et facteurs de la croissance',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir la croissance économique et l’expansion économique',
      'Distinguer PIB nominal et PIB réel et calculer un taux de croissance',
      'Identifier les facteurs qui expliquent la croissance d’une économie comme celle du Sénégal'
    ],
    memo: [
      'Croissance économique = augmentation soutenue, sur une longue période, de la production d’une économie, mesurée par le taux de variation du PIB réel.',
      'Taux de croissance (%) = (PIB réel de l’année n − PIB réel de l’année n−1) / PIB réel de l’année n−1 × 100.',
      'Facteurs : travail, capital, progrès technique, capital humain, institutions.'
    ],
    sections: [
      {
        title: '1. Définir et mesurer la croissance',
        paragraphs: [
          'La croissance économique est l’augmentation durable de la production de biens et de services d’un pays. On la mesure par le taux de variation du produit intérieur brut (PIB), c’est-à-dire la valeur de tout ce qui est produit sur le territoire en une année.',
          'Il ne faut pas confondre la croissance, qui est un phénomène de long terme, avec l’expansion économique, qui est la phase de hausse de l’activité dans le cycle : après une crise, le PIB repart à la hausse. L’expansion est donc un moment du cycle, la croissance est la tendance de fond.'
        ],
        callouts: [
          {
            type: 'warning',
            title: 'PIB nominal ou PIB réel ?',
            body: 'Le PIB nominal est calculé avec les prix de l’année : il augmente aussi quand les prix montent. Le PIB réel est calculé à prix constants, en retirant l’effet de l’inflation. Pour mesurer la croissance, on utilise toujours le PIB réel.'
          }
        ]
      },
      {
        title: '2. Calculer un taux de croissance',
        paragraphs: [
          'Pour passer du PIB nominal au PIB réel, on divise par l’indice des prix (le déflateur du PIB) puis on multiplie par 100. Le taux de croissance compare ensuite deux années consécutives.',
          'Pour comparer le niveau de vie, on peut calculer la croissance par habitant : si le PIB augmente de 6,5 % alors que la population augmente de 2,7 %, chaque habitant ne « gagne » qu’environ 3,7 %.'
        ],
        table: {
          headers: ['Grandeur', 'Formule', 'Exemple'],
          rows: [
            ['PIB réel', 'PIB nominal / indice des prix × 100', '15 000 / 120 × 100 = 12 500 milliards de FCFA'],
            ['Taux de croissance', '(PIBn − PIBn−1) / PIBn−1 × 100', '(13 650 − 13 000) / 13 000 × 100 = 5 %'],
            ['PIB par habitant', 'PIB / population', '13 650 milliards / 17 millions, soit environ 803 000 FCFA']
          ]
        }
      },
      {
        title: '3. Les facteurs de la croissance',
        paragraphs: [
          'La croissance vient d’abord de l’augmentation des quantités de facteurs de production : plus de travail (population active qui s’accroît) et plus de capital (machines, routes, usines, grâce à l’investissement). Elle vient aussi de la productivité : le progrès technique et le capital humain permettent de produire plus avec les mêmes quantités de facteurs.',
          'Les institutions comptent autant : la stabilité politique, la sécurité des contrats, un système bancaire solide et des infrastructures fiables attirent l’investissement. Au Sénégal, l’extension du port de Dakar, l’autoroute à péage et le TER ont cette fonction.'
        ],
        table: {
          headers: ['Facteur', 'Rôle dans la croissance', 'Exemple sénégalais'],
          rows: [
            ['Travail', 'Plus de travailleurs, mieux qualifiés', 'Arrivée de jeunes sur le marché du travail'],
            ['Capital', 'Plus d’équipements et d’infrastructures', 'Autoroute Dakar–Diamniadio, TER'],
            ['Progrès technique', 'Produire plus avec autant de facteurs', 'Paiement mobile, irrigation moderne'],
            ['Capital humain', 'Savoir-faire, santé, éducation', 'Formation professionnelle, écoles techniques'],
            ['Institutions', 'Sécurité, stabilité, règles claires', 'Cadre juridique de l’UEMOA, code des investissements']
          ]
        }
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Calculer un taux de croissance',
        statement: 'Le PIB réel d’un pays est de 13 000 milliards de FCFA en 2021 et de 13 650 milliards de FCFA en 2022. Calculez le taux de croissance en 2022 et interprétez le résultat.',
        solution: 'Taux de croissance = (13 650 − 13 000) / 13 000 × 100 = 650 / 13 000 × 100 = 5 %. Interprétation : en 2022, la production réelle du pays a augmenté de 5 % par rapport à 2021.'
      },
      {
        title: 'Exercice 2 : Du PIB nominal au PIB réel',
        statement: 'Le PIB nominal d’une économie est de 15 000 milliards de FCFA. L’indice des prix est de 120 (base 100 l’année de référence). Calculez le PIB réel. Pourquoi est-il inférieur au PIB nominal ?',
        solution: 'PIB réel = 15 000 / 120 × 100 = 12 500 milliards de FCFA. Il est inférieur parce que les prix ont augmenté de 20 % depuis l’année de référence : une partie de la hausse du PIB nominal vient seulement de l’inflation, pas d’une production plus grande.'
      },
      {
        title: 'Exercice 3 : Croissance par habitant',
        statement: 'Un pays enregistre 6,5 % de croissance du PIB alors que sa population augmente de 2,7 %. Calculez la croissance du PIB par habitant et commentez.',
        solution: 'PIB par habitant : 1,065 / 1,027 − 1 = 0,037, soit 3,7 %. Commentaire : la croissance du PIB est un bon résultat, mais la forte croissance démographique en retire plus de la moitié : le niveau de vie par habitant progresse nettement moins vite que le PIB.'
      },
      {
        title: 'Exercice 4 : Croissance ou expansion ?',
        statement: 'Après un ralentissement causé par une crise, l’activité d’un pays reprend et le PIB augmente de 8 % en un an. S’agit-il de croissance ou d’expansion ? Justifiez.',
        solution: 'Il s’agit d’une expansion : c’est une phase de reprise dans le cycle économique. La croissance, elle, désigne une tendance à la hausse de la production sur une longue période, qui se juge sur plusieurs années et pas sur un seul rebond.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'Pour mesurer la croissance, on utilise :',
        options: ['Le PIB nominal', 'Le PIB réel', 'Le déficit budgétaire', 'Le taux de chômage'],
        correctIndex: 1,
        explanation: 'Le PIB réel est calculé à prix constants, ce qui retire l’effet de l’inflation.'
      },
      {
        title: 'Quiz',
        statement: 'Le PIB passe de 2 000 à 2 100 milliards de FCFA (en valeur réelle). Le taux de croissance est de :',
        options: ['2 %', '5 %', '10 %', '100 %'],
        correctIndex: 1,
        explanation: '(2 100 − 2 000) / 2 000 × 100 = 5 %.'
      },
      {
        title: 'Quiz',
        statement: 'Quelle situation illustre une expansion économique ?',
        options: [
          'Une phase de reprise de l’activité après une crise',
          'Une baisse durable de la production',
          'Une hausse de la dette publique',
          'La fermeture d’une usine'
        ],
        correctIndex: 0,
        explanation: 'L’expansion est la phase de hausse de l’activité dans le cycle.'
      },
      {
        title: 'Quiz',
        statement: 'Lequel de ces éléments est un facteur de croissance ?',
        options: ['Le progrès technique', 'L’inflation', 'Le déficit commercial', 'La pauvreté'],
        correctIndex: 0,
        explanation: 'Le progrès technique permet de produire plus avec les mêmes quantités de facteurs.'
      },
      {
        title: 'Quiz',
        statement: 'Si la population augmente plus vite que le PIB réel, le PIB par habitant :',
        options: ['Augmente', 'Baisse', 'Reste identique dans tous les cas', 'Devient nul'],
        correctIndex: 1,
        explanation: 'Le PIB est partagé entre plus d’habitants : le PIB par habitant diminue.'
      }
    ],
    lexicon: [
      { term: 'Croissance économique', definition: 'Augmentation soutenue et durable de la production d’un pays, mesurée par le taux de variation du PIB réel.' },
      { term: 'Expansion économique', definition: 'Phase du cycle économique pendant laquelle l’activité, l’emploi et le PIB augmentent.' },
      { term: 'PIB réel', definition: 'Valeur de la production calculée à prix constants, débarrassée de l’effet de l’inflation.' },
      { term: 'Déflateur du PIB', definition: 'Indice de prix qui sert à passer du PIB nominal au PIB réel.' }
    ]
  },
  {
    id: 'tle-eco-02-developpement-sous-developpement',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 2,
    title: 'Développement et sous-développement',
    subtitle: 'Indicateurs (PIB par habitant, IDH) et caractéristiques des pays en développement',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer croissance et développement',
      'Présenter les indicateurs du développement, dont l’IDH, et calculer un indice',
      'Citer les principales caractéristiques du sous-développement'
    ],
    memo: [
      'Croissance = hausse quantitative de la production ; développement = amélioration durable des conditions de vie (santé, éducation, revenu) qui accompagne la croissance.',
      'IDH = moyenne géométrique de trois indices : santé (espérance de vie), éducation, niveau de vie (revenu par habitant).',
      'Indice d’espérance de vie = (espérance de vie − 20) / (85 − 20).'
    ],
    sections: [
      {
        title: '1. De la croissance au développement',
        paragraphs: [
          'La croissance est un phénomène quantitatif : elle mesure la hausse de la production. Le développement est un phénomène qualitatif : il désigne l’ensemble des changements économiques, sociaux et culturels qui améliorent durablement les conditions de vie de la population.',
          'Un pays peut connaître la croissance sans se développer, par exemple si la richesse créée profite à un petit nombre et si les écoles, les hôpitaux et l’accès à l’eau potable restent insuffisants. À l’inverse, le développement suppose en général une croissance soutenue.'
        ]
      },
      {
        title: '2. Les indicateurs du développement',
        paragraphs: [
          'Le PIB par habitant mesure le revenu moyen mais ne dit rien de la répartition ni de la santé ou de l’éducation. C’est pourquoi le Programme des Nations unies pour le développement (PNUD) calcule l’indicateur de développement humain (IDH), compris entre 0 et 1.',
          'L’IDH combine trois dimensions, chacune transformée en indice compris entre 0 et 1, puis on en fait la moyenne géométrique (la racine cubique du produit des trois indices).'
        ],
        table: {
          headers: ['Dimension', 'Indicateur retenu', 'Ce qu’il mesure'],
          rows: [
            ['Santé', 'Espérance de vie à la naissance', 'Vivre longtemps et en bonne santé'],
            ['Éducation', 'Durée moyenne et durée attendue de scolarisation', 'Accéder au savoir'],
            ['Niveau de vie', 'Revenu national brut par habitant', 'Disposer de ressources suffisantes']
          ]
        },
        callouts: [
          {
            type: 'tip',
            title: 'Exemple de calcul',
            body: 'Avec des bornes de 20 et 85 ans, une espérance de vie de 67 ans donne un indice de (67 − 20) / (85 − 20) = 47 / 65, soit environ 0,72.'
          }
        ]
      },
      {
        title: '3. Les caractéristiques du sous-développement',
        paragraphs: [
          'Les pays en développement ont en commun des traits économiques et sociaux. Ce sont des tendances, pas des lois : certains pays progressent vite et changent de catégorie.'
        ],
        table: {
          headers: ['Domaine', 'Caractéristiques fréquentes'],
          rows: [
            ['Économique', 'Faible revenu par habitant, économie dépendante de quelques produits primaires, industrie peu développée, secteur informel important'],
            ['Démographique', 'Forte natalité, population jeune, forte croissance démographique'],
            ['Social', 'Santé et éducation insuffisantes, accès limité à l’eau potable et à l’électricité'],
            ['Financier', 'Dépendance vis-à-vis de l’aide et des capitaux extérieurs, endettement']
          ]
        }
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Indice d’espérance de vie',
        statement: 'Les bornes de l’indice d’espérance de vie sont 20 ans et 85 ans. Calculez l’indice pour un pays où l’espérance de vie est de 51,5 ans, puis pour la moyenne mondiale de 67,6 ans. Comparez.',
        solution: 'Pays à 51,5 ans : (51,5 − 20) / 65 = 31,5 / 65 = 0,485 environ. Moyenne mondiale : (67,6 − 20) / 65 = 47,6 / 65 = 0,732 environ. L’indice du premier pays est inférieur de près de 0,25 point : sa population vit beaucoup moins longtemps que la moyenne mondiale.'
      },
      {
        title: 'Exercice 2 : Calculer un IDH',
        statement: 'Un pays a un indice de santé de 0,60, un indice d’éducation de 0,50 et un indice de revenu de 0,40. Calculez son IDH.',
        solution: 'IDH = racine cubique de (0,60 × 0,50 × 0,40) = racine cubique de 0,12, soit environ 0,49. Avec un IDH inférieur à 0,55, le pays est classé dans la catégorie du développement humain faible.'
      },
      {
        title: 'Exercice 3 : Croissance sans développement',
        statement: 'Un pays voit son PIB augmenter de 7 % par an pendant cinq ans, grâce à l’exportation de minerais. Pourtant, le taux de scolarisation et l’accès à l’eau potable n’ont pas progressé. Pourquoi parle-t-on de croissance sans développement ?',
        solution: 'Parce que la richesse créée ne se traduit pas par une amélioration des conditions de vie : la production augmente (croissance), mais la santé, l’éducation et l’accès aux services de base ne progressent pas (pas de développement). Les revenus du minerai peuvent être mal répartis ou peu réinvestis dans le capital humain.'
      },
      {
        title: 'Exercice 4 : Classer des caractéristiques',
        statement: 'Classez en caractéristiques économiques, démographiques ou sociales : forte natalité ; dépendance à l’arachide et au phosphate ; faible taux d’alphabétisation ; secteur informel important.',
        solution: 'Forte natalité : démographique. Dépendance à l’arachide et au phosphate : économique. Faible taux d’alphabétisation : social. Secteur informel important : économique.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'L’IDH est calculé à partir de :',
        options: [
          'La santé, l’éducation et le niveau de vie',
          'Le PIB, le chômage et l’inflation',
          'Les exportations, les importations et la dette',
          'La natalité, la mortalité et la migration'
        ],
        correctIndex: 0,
        explanation: 'L’IDH combine espérance de vie, éducation et revenu par habitant.'
      },
      {
        title: 'Quiz',
        statement: 'Le développement se distingue de la croissance parce qu’il :',
        options: [
          'Concerne seulement la production',
          'Améliore durablement les conditions de vie',
          'Se mesure uniquement par le PIB',
          'Ne concerne que les pays riches'
        ],
        correctIndex: 1,
        explanation: 'Le développement est qualitatif : il inclut santé, éducation et bien-être.'
      },
      {
        title: 'Quiz',
        statement: 'Quelle est une caractéristique fréquente du sous-développement ?',
        options: [
          'Une industrie très diversifiée',
          'Une forte dépendance à quelques produits primaires',
          'Un faible taux de natalité',
          'Un revenu élevé par habitant'
        ],
        correctIndex: 1,
        explanation: 'Les économies en développement exportent souvent peu de produits, surtout primaires.'
      },
      {
        title: 'Quiz',
        statement: 'L’IDH est un nombre compris entre :',
        options: ['0 et 1', '0 et 100', '1 et 10', '−1 et 1'],
        correctIndex: 0,
        explanation: 'Plus il est proche de 1, plus le développement humain est élevé.'
      }
    ],
    lexicon: [
      { term: 'Développement', definition: 'Ensemble des transformations économiques, sociales et culturelles qui améliorent durablement les conditions de vie d’une population.' },
      { term: 'IDH', definition: 'Indicateur de développement humain du PNUD, qui combine santé, éducation et niveau de vie.' },
      { term: 'PNUD', definition: 'Programme des Nations unies pour le développement, qui publie chaque année le classement des pays selon l’IDH.' },
      { term: 'Secteur informel', definition: 'Activités économiques non enregistrées et non déclarées à l’administration (petit commerce, artisanat, transport).' }
    ]
  },
  {
    id: 'tle-eco-03-pauvrete',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 3,
    title: 'La pauvreté : notions et mesures',
    subtitle: 'Pauvreté absolue, relative, multidimensionnelle et taux de pauvreté',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer pauvreté absolue, pauvreté relative et pauvreté multidimensionnelle',
      'Calculer un taux de pauvreté et un écart absolu',
      'Expliquer pourquoi la pauvreté touche davantage certains pays et certains ménages'
    ],
    memo: [
      'Pauvreté absolue : revenu inférieur à un seuil fixe permettant de couvrir les besoins essentiels ; pauvreté relative : revenu inférieur à une fraction du revenu médian du pays.',
      'Taux de pauvreté (%) = nombre de pauvres / population totale × 100.',
      'Écart absolu = valeur d’un groupe − valeur d’un autre groupe (exprimé en points de pourcentage).'
    ],
    sections: [
      {
        title: '1. Les trois formes de pauvreté',
        paragraphs: [
          'La pauvreté se définit d’abord par le manque de revenu, mais elle ne s’y réduit pas. On distingue trois approches complémentaires.'
        ],
        table: {
          headers: ['Forme', 'Définition', 'Exemple'],
          rows: [
            ['Pauvreté absolue', 'Revenu inférieur à un seuil fixe qui ne permet pas de satisfaire les besoins essentiels (alimentation, logement, santé)', 'Seuil international de la Banque mondiale, de quelques dollars par jour'],
            ['Pauvreté relative', 'Revenu inférieur à une fraction (souvent 50 % ou 60 %) du revenu médian du pays', 'Ménage gagnant moins de 60 % du revenu médian'],
            ['Pauvreté multidimensionnelle', 'Privation simultanée dans plusieurs domaines : santé, éducation, conditions de vie', 'Ménage sans eau potable, sans électricité et dont les enfants ne vont pas à l’école']
          ]
        },
        callouts: [
          {
            type: 'info',
            title: 'Pauvreté extrême',
            body: 'On parle de pauvreté extrême (ou absolue) quand une personne vit en dessous du seuil international fixé par la Banque mondiale. Ce seuil est révisé de temps en temps pour tenir compte des prix.'
          }
        ]
      },
      {
        title: '2. Mesurer la pauvreté',
        paragraphs: [
          'Le taux de pauvreté est la part de la population dont le revenu est en dessous du seuil. Il se compare dans le temps ou entre groupes de pays, grâce à l’écart absolu exprimé en points de pourcentage.',
          'Au Sénégal, l’Agence nationale de la statistique et de la démographie (ANSD) estimait le taux de pauvreté monétaire à environ 37,5 % en 2018-2019, avec de fortes différences entre zones urbaines et rurales.'
        ],
        callouts: [
          {
            type: 'tip',
            title: 'Interpréter une valeur',
            body: 'Un taux de pauvreté de 20 % signifie que 20 personnes sur 100 vivent en dessous du seuil de pauvreté. Un écart de 30 points entre deux groupes de pays signifie que la part de pauvres est de 30 points de pourcentage plus élevée dans l’un que dans l’autre.'
          }
        ]
      },
      {
        title: '3. Pourquoi certains sont plus touchés',
        paragraphs: [
          'La pauvreté est plus fréquente en milieu rural (agriculture pluviale, faible irrigation, enclavement), chez les ménages nombreux, chez les personnes peu instruites et chez les travailleurs du secteur informel sans protection sociale. Elle est aussi plus forte dans les pays dont la croissance est faible ou mal répartie.'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Calculer un taux de pauvreté',
        statement: 'Un pays compte 17 millions d’habitants, dont 3,4 millions vivent sous le seuil de pauvreté. Calculez le taux de pauvreté et interprétez-le.',
        solution: 'Taux de pauvreté = 3,4 / 17 × 100 = 20 %. Interprétation : un habitant sur cinq vit en dessous du seuil de pauvreté.'
      },
      {
        title: 'Exercice 2 : Écart absolu entre groupes de pays',
        statement: 'Le taux d’extrême pauvreté est de 5 % dans un groupe de pays émergents et de 35 % dans un groupe de pays d’Afrique subsaharienne (valeurs fictives). Calculez l’écart absolu et interprétez.',
        solution: 'Écart absolu = 35 − 5 = 30 points de pourcentage. Interprétation : le taux d’extrême pauvreté est 30 points plus élevé dans le groupe africain que dans le groupe émergent.'
      },
      {
        title: 'Exercice 3 : Seuil de pauvreté relative',
        statement: 'Dans un pays, le revenu médian est de 100 000 FCFA par mois. Le seuil de pauvreté relative est fixé à 60 % du revenu médian. Calculez ce seuil. Un ménage qui gagne 55 000 FCFA est-il pauvre ?',
        solution: 'Seuil = 100 000 × 0,60 = 60 000 FCFA par mois. Le ménage qui gagne 55 000 FCFA est en dessous du seuil : il est pauvre au sens relatif.'
      },
      {
        title: 'Exercice 4 : Pauvreté multidimensionnelle',
        statement: 'Une famille de Matam a un revenu supérieur au seuil de pauvreté monétaire, mais n’a ni eau potable ni électricité, et deux de ses enfants ne sont pas scolarisés. Est-elle pauvre ? Justifiez.',
        solution: 'Oui, au sens multidimensionnel : son revenu monétaire dépasse le seuil, mais elle subit plusieurs privations en même temps (eau, électricité, éducation). La pauvreté ne se réduit pas au revenu.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'La pauvreté absolue se définit par :',
        options: [
          'Un revenu inférieur à un seuil fixe',
          'Un revenu inférieur à la moyenne mondiale',
          'Le chômage',
          'Une dette élevée'
        ],
        correctIndex: 0,
        explanation: 'Le seuil absolu correspond aux besoins essentiels.'
      },
      {
        title: 'Quiz',
        statement: '10 millions de pauvres dans un pays de 50 millions d’habitants correspondent à un taux de pauvreté de :',
        options: ['5 %', '10 %', '20 %', '50 %'],
        correctIndex: 2,
        explanation: '10 / 50 × 100 = 20 %.'
      },
      {
        title: 'Quiz',
        statement: 'La pauvreté multidimensionnelle prend en compte :',
        options: [
          'Uniquement le revenu',
          'Uniquement l’éducation',
          'Plusieurs privations à la fois (santé, éducation, conditions de vie)',
          'Uniquement le chômage'
        ],
        correctIndex: 2,
        explanation: 'Elle mesure les privations cumulées dans plusieurs domaines.'
      },
      {
        title: 'Quiz',
        statement: 'Un écart de 12 points de pourcentage entre deux taux de pauvreté signifie que :',
        options: [
          'Le premier est 12 fois plus grand',
          'La différence entre les deux taux est de 12 points',
          'Le second a doublé',
          'Les deux sont égaux'
        ],
        correctIndex: 1,
        explanation: 'L’écart absolu est une soustraction de deux taux.'
      }
    ],
    lexicon: [
      { term: 'Pauvreté absolue', definition: 'Situation où le revenu est inférieur au seuil nécessaire pour couvrir les besoins essentiels.' },
      { term: 'Pauvreté relative', definition: 'Situation où le revenu est inférieur à une fraction du revenu médian du pays.' },
      { term: 'Revenu médian', definition: 'Revenu qui partage la population en deux moitiés : la moitié gagne moins, l’autre moitié gagne plus.' },
      { term: 'Point de pourcentage', definition: 'Unité qui exprime la différence entre deux taux (de 20 % à 25 %, il y a 5 points).' }
    ]
  },
  {
    id: 'tle-eco-04-croissance-pauvrete',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 4,
    title: 'Croissance économique et réduction de la pauvreté',
    subtitle: 'Mécanismes, limites et conditions d’une croissance qui profite à tous',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Expliquer les mécanismes par lesquels la croissance réduit la pauvreté',
      'Montrer pourquoi la croissance peut être insuffisante',
      'Calculer un rapport de revenus pour mesurer les inégalités'
    ],
    memo: [
      'La croissance réduit la pauvreté par l’emploi, les revenus et les recettes publiques qui financent les dépenses sociales.',
      'Elle est insuffisante si elle est inégalitaire, créatrice de peu d’emplois ou dépassée par la croissance de la population.',
      'Indicateurs d’inégalité : rapport entre les revenus des 20 % les plus riches et des 20 % les plus pauvres, coefficient de Gini.'
    ],
    sections: [
      {
        title: '1. Comment la croissance réduit la pauvreté',
        paragraphs: [
          'Quand la production augmente, les entreprises embauchent, les salaires et les revenus des exploitants s’accroissent : c’est le canal de l’emploi et du revenu. L’État encaisse aussi plus d’impôts et de taxes, qu’il peut utiliser pour financer les écoles, les hôpitaux, l’eau potable et les filets sociaux : c’est le canal des dépenses publiques.',
          'Enfin, une croissance soutenue améliore l’épargne et l’investissement des ménages, et attire les capitaux étrangers.'
        ],
        table: {
          headers: ['Canal', 'Mécanisme', 'Effet sur la pauvreté'],
          rows: [
            ['Emploi et revenu', 'Plus de production, donc plus d’emplois et de revenus', 'Baisse de la pauvreté monétaire'],
            ['Recettes publiques', 'Plus d’impôts, donc plus de dépenses sociales', 'Meilleur accès à l’éducation, à la santé, à l’eau'],
            ['Effets de ruissellement', 'Les revenus des plus riches se diffusent par la consommation et l’investissement', 'Baisse lente et incertaine']
          ]
        }
      },
      {
        title: '2. Pourquoi la croissance peut ne pas suffire',
        paragraphs: [
          'La croissance réduit d’autant moins la pauvreté qu’elle est inégalitaire : si les revenus supplémentaires vont surtout aux plus riches, les pauvres en profitent peu. Elle est aussi insuffisante si elle repose sur des secteurs qui créent peu d’emplois (activités extractives, capital très intensif), ou si la croissance de la population absorbe ses effets.',
          'D’autres obstacles jouent : la hausse des prix alimentaires, qui réduit le pouvoir d’achat des pauvres ; la mauvaise gouvernance et la corruption, qui détournent les ressources ; les chocs climatiques qui frappent d’abord l’agriculture pluviale.'
        ],
        callouts: [
          {
            type: 'warning',
            title: 'Croissance pro-pauvres',
            body: 'On parle de croissance inclusive ou pro-pauvres lorsque les revenus des plus pauvres progressent au moins aussi vite que la moyenne. La croissance seule ne garantit pas ce résultat.'
          }
        ]
      },
      {
        title: '3. Mesurer les inégalités',
        paragraphs: [
          'On compare les revenus des 20 % les plus riches à ceux des 20 % les plus pauvres : c’est le rapport interquintile. Plus il est élevé, plus les inégalités sont fortes. Le coefficient de Gini, compris entre 0 (égalité parfaite) et 1 (inégalité maximale), résume la répartition sur l’ensemble de la population.',
          'Au Sénégal, les politiques comme les bourses de sécurité familiale, la couverture maladie universelle ou les programmes d’électrification rurale visent à faire profiter les ménages pauvres des fruits de la croissance.'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Croissance et population',
        statement: 'Le PIB réel d’un pays augmente de 6 % par an, alors que sa population croît de 3 % par an. Calculez la croissance du PIB par habitant et dites si la croissance suffit à faire reculer la pauvreté.',
        solution: 'PIB par habitant : 1,06 / 1,03 − 1 = 0,029, soit 2,9 % environ. La moitié de la croissance est absorbée par la croissance démographique. Pour qu’elle fasse reculer la pauvreté, il faut aussi qu’elle profite aux plus pauvres, ce qui dépend de la répartition.'
      },
      {
        title: 'Exercice 2 : Rapport interquintile',
        statement: 'Les 20 % les plus pauvres reçoivent 5 % du revenu national et les 20 % les plus riches en reçoivent 50 %. Calculez le rapport interquintile et interprétez.',
        solution: 'Rapport = 50 / 5 = 10. Interprétation : les 20 % les plus riches disposent d’un revenu dix fois plus élevé que celui des 20 % les plus pauvres : les inégalités sont fortes.'
      },
      {
        title: 'Exercice 3 : Croissance sans emploi',
        statement: 'Un pays connaît 7 % de croissance grâce à l’exploitation d’une mine très mécanisée qui emploie 300 personnes. Pourquoi cette croissance réduit-elle peu la pauvreté ?',
        solution: 'Parce qu’elle crée très peu d’emplois : une activité très capitalistique distribue peu de revenus aux ménages pauvres. Les recettes fiscales peuvent aider, mais seulement si l’État les investit dans les dépenses sociales.'
      },
      {
        title: 'Exercice 4 : Les canaux de la croissance',
        statement: 'Citez deux mécanismes par lesquels la croissance réduit la pauvreté (5 lignes au maximum).',
        solution: 'Premier mécanisme : la croissance crée des emplois et augmente les revenus des ménages, ce qui fait reculer la pauvreté monétaire. Second mécanisme : elle accroît les recettes de l’État, qui peut financer l’éducation, la santé, l’eau potable et les aides aux ménages pauvres, ce qui réduit la pauvreté sous ses autres formes.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'Un des mécanismes par lesquels la croissance réduit la pauvreté est :',
        options: [
          'La hausse des recettes publiques qui finance les dépenses sociales',
          'La baisse de la production',
          'La fermeture des écoles',
          'La hausse du chômage'
        ],
        correctIndex: 0,
        explanation: 'Plus de recettes permettent plus de dépenses d’éducation, de santé et de protection sociale.'
      },
      {
        title: 'Quiz',
        statement: 'La croissance peut être insuffisante si elle est :',
        options: ['Partagée équitablement', 'Très inégalitaire', 'Créatrice de nombreux emplois', 'Accompagnée de dépenses sociales'],
        correctIndex: 1,
        explanation: 'Si les gains vont aux plus riches, les pauvres en profitent peu.'
      },
      {
        title: 'Quiz',
        statement: 'Le coefficient de Gini vaut 0 lorsque :',
        options: ['L’égalité est parfaite', 'Tous les revenus vont à une personne', 'Le PIB est nul', 'La pauvreté est totale'],
        correctIndex: 0,
        explanation: '0 signifie une répartition parfaitement égale, 1 une inégalité maximale.'
      },
      {
        title: 'Quiz',
        statement: 'Si le PIB croît de 4 % et la population de 4 %, le PIB par habitant :',
        options: ['Augmente de 4 %', 'Augmente de 8 %', 'Reste à peu près constant', 'Diminue de 4 %'],
        correctIndex: 2,
        explanation: 'La croissance est entièrement absorbée par l’augmentation de la population.'
      }
    ],
    lexicon: [
      { term: 'Croissance inclusive', definition: 'Croissance dont les revenus profitent à l’ensemble de la population, y compris aux plus pauvres.' },
      { term: 'Rapport interquintile', definition: 'Rapport entre les revenus des 20 % les plus riches et ceux des 20 % les plus pauvres.' },
      { term: 'Coefficient de Gini', definition: 'Indicateur compris entre 0 et 1 qui mesure l’inégalité de la répartition des revenus.' },
      { term: 'Filet social', definition: 'Aide publique versée aux ménages les plus vulnérables (transferts monétaires, bourses, assurance maladie).' }
    ]
  },
  {
    id: 'tle-eco-05-capital-humain-culture',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 5,
    title: 'Capital humain et facteurs culturels de la croissance',
    subtitle: 'Éducation, santé, institutions et influence des valeurs (Max Weber)',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir le capital humain et expliquer son rôle dans la croissance',
      'Présenter la thèse de Max Weber sur la religion et le capitalisme',
      'Évaluer la rentabilité d’un investissement en éducation'
    ],
    memo: [
      'Capital humain = ensemble des connaissances, compétences et de l’état de santé des individus, qui augmentent leur productivité.',
      'Max Weber (1905) : les valeurs de l’éthique protestante (travail, épargne, rigueur) ont favorisé l’esprit du capitalisme.',
      'Un travailleur mieux formé est plus productif, donc mieux payé et plus innovant.'
    ],
    sections: [
      {
        title: '1. Le capital humain',
        paragraphs: [
          'Le capital humain désigne les connaissances, les compétences et la santé d’une personne, acquises par l’éducation, la formation et les soins, et qui la rendent plus productive. Il est appelé « capital » parce qu’il demande un investissement (des années d’études, des dépenses de formation) et qu’il rapporte ensuite des revenus.',
          'Les économistes Gary Becker et Theodore Schultz ont montré que l’éducation et la santé sont des investissements et pas seulement des dépenses. Un pays qui investit dans l’école, la formation professionnelle et la santé augmente la productivité de sa population active.'
        ],
        table: {
          headers: ['Composante', 'Exemples d’investissement', 'Effet sur la croissance'],
          rows: [
            ['Éducation', 'Écoles, lycées techniques, universités', 'Travail plus qualifié, plus d’innovation'],
            ['Formation professionnelle', 'Apprentissage, centres de formation', 'Main-d’œuvre adaptée aux besoins des entreprises'],
            ['Santé', 'Hôpitaux, vaccination, nutrition', 'Moins d’absentéisme, travailleurs plus productifs']
          ]
        }
      },
      {
        title: '2. Les facteurs culturels : la thèse de Max Weber',
        paragraphs: [
          'Le sociologue allemand Max Weber a publié en 1905 L’Éthique protestante et l’esprit du capitalisme. Il soutient que certaines valeurs religieuses, celles du protestantisme calviniste (travail considéré comme un devoir, épargne, sobriété, rigueur), ont favorisé l’accumulation du capital et l’essor du capitalisme en Europe du Nord.',
          'Ainsi, la religion et la culture peuvent influencer la croissance par les comportements qu’elles encouragent : goût du travail, ponctualité, confiance, esprit d’entreprise. Cette thèse est discutée : d’autres facteurs, comme les institutions, ont joué, et aucune religion n’est en soi un obstacle à la croissance.'
        ],
        callouts: [
          {
            type: 'tip',
            title: 'Exemple au Sénégal',
            body: 'Les valeurs de travail et de solidarité (tontines, entraide familiale, réseaux des confréries) structurent aussi l’activité économique : elles facilitent le crédit informel et le commerce.'
          }
        ]
      },
      {
        title: '3. Institutions, confiance et transferts',
        paragraphs: [
          'La croissance dépend aussi des institutions : respect des contrats, justice indépendante, lutte contre la corruption. La confiance entre acteurs réduit les coûts d’échange. Enfin, les envois d’argent de la diaspora représentent au Sénégal une part importante du revenu des ménages, de l’ordre de 10 % du PIB selon la Banque mondiale : ils financent l’éducation, la santé et la construction.'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Rendement de l’éducation',
        statement: 'Un travailleur sans formation gagne 80 000 FCFA par mois. Après une formation de deux ans qui lui a coûté 1 200 000 FCFA, il gagne 140 000 FCFA par mois. Calculez le gain mensuel et le temps nécessaire pour rembourser le coût de la formation.',
        solution: 'Gain mensuel = 140 000 − 80 000 = 60 000 FCFA. Gain annuel = 60 000 × 12 = 720 000 FCFA. Durée de remboursement = 1 200 000 / 720 000 = 1,67 an, soit environ 1 an et 8 mois. L’éducation est un investissement rentable.'
      },
      {
        title: 'Exercice 2 : Définir',
        statement: 'Définissez le capital humain et donnez deux exemples d’investissement en capital humain.',
        solution: 'Le capital humain est l’ensemble des connaissances, des compétences et de l’état de santé d’une personne qui augmentent sa productivité. Exemples : financer des études dans un lycée technique ; vacciner des enfants ou améliorer la nutrition.'
      },
      {
        title: 'Exercice 3 : La thèse de Weber',
        statement: 'Comment, selon Max Weber, la religion peut-elle influencer la croissance économique d’un pays ? Répondez en cinq lignes.',
        solution: 'Selon Weber, une religion diffuse des valeurs qui orientent les comportements économiques. Le protestantisme calviniste valorise le travail, l’épargne et la rigueur. Ces comportements favorisent l’accumulation du capital et l’investissement, donc le capitalisme et la croissance. La religion influence ainsi la croissance par les attitudes qu’elle encourage, même si d’autres facteurs interviennent aussi.'
      },
      {
        title: 'Exercice 4 : Éducation et croissance',
        statement: 'Pourquoi un pays qui augmente ses dépenses d’éducation favorise-t-il sa croissance à long terme ?',
        solution: 'Parce que l’éducation augmente la qualification des travailleurs, donc leur productivité et leur capacité d’innover. Les entreprises produisent plus et mieux, les salaires augmentent et le pays peut diversifier son économie. L’effet apparaît à long terme, car une génération formée met des années à entrer sur le marché du travail.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'Le capital humain désigne :',
        options: [
          'Les machines d’une usine',
          'Les connaissances, compétences et la santé des individus',
          'La monnaie en circulation',
          'Les réserves de change'
        ],
        correctIndex: 1,
        explanation: 'C’est un capital immatériel, détenu par les personnes.'
      },
      {
        title: 'Quiz',
        statement: 'Max Weber a publié en 1905 un livre sur :',
        options: [
          'L’éthique protestante et l’esprit du capitalisme',
          'La richesse des nations',
          'Le Capital',
          'La théorie générale de l’emploi'
        ],
        correctIndex: 0,
        explanation: 'Weber y relie les valeurs religieuses et le développement du capitalisme.'
      },
      {
        title: 'Quiz',
        statement: 'Une dépense de vaccination est un investissement en :',
        options: ['Capital physique', 'Capital humain', 'Capital financier', 'Capital foncier'],
        correctIndex: 1,
        explanation: 'La santé fait partie du capital humain.'
      },
      {
        title: 'Quiz',
        statement: 'Les envois d’argent de la diaspora sénégalaise servent surtout à :',
        options: [
          'Financer la consommation, l’éducation, la santé et le logement des familles',
          'Rembourser la dette de l’État',
          'Payer les droits de douane',
          'Construire des routes nationales'
        ],
        correctIndex: 0,
        explanation: 'Ces transferts arrivent d’abord dans les ménages.'
      }
    ],
    lexicon: [
      { term: 'Capital humain', definition: 'Ensemble des connaissances, compétences et de l’état de santé qui rendent un travailleur plus productif.' },
      { term: 'Productivité', definition: 'Quantité produite par unité de facteur de production, par exemple par heure de travail.' },
      { term: 'Éthique protestante', definition: 'Valeurs de travail, d’épargne et de rigueur que Max Weber associe au protestantisme calviniste.' },
      { term: 'Institutions', definition: 'Règles, lois et organisations qui encadrent l’activité économique (justice, droit de propriété, administration).' }
    ]
  },
  {
    id: 'tle-eco-06-industrialisation-structure',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 6,
    title: 'L’industrialisation : notion et structure de l’économie',
    subtitle: 'Secteurs primaire, secondaire et tertiaire, valeur ajoutée et industrie au Sénégal',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Définir l’industrialisation et distinguer les trois secteurs d’activité',
      'Calculer la valeur ajoutée et la part d’un secteur dans le PIB',
      'Décrire la structure de l’industrie sénégalaise'
    ],
    memo: [
      'Industrialisation = développement des activités qui transforment les matières premières en produits manufacturés, à grande échelle.',
      'Secteur primaire : agriculture, élevage, pêche, mines ; secondaire : industrie et construction ; tertiaire : commerce, transports, services.',
      'Valeur ajoutée = production − consommations intermédiaires.'
    ],
    sections: [
      {
        title: '1. Qu’est-ce que l’industrialisation ?',
        paragraphs: [
          'L’industrialisation est le processus par lequel une économie développe des activités de transformation : les matières premières (arachide, phosphate, poisson, coton) deviennent des produits finis (huile, engrais, conserves, textiles). Elle augmente la valeur ajoutée, l’emploi et la capacité d’exportation.',
          'On distingue l’industrie extractive (mines, hydrocarbures), l’industrie manufacturière (agroalimentaire, chimie, matériaux de construction), l’énergie et la construction.'
        ],
        table: {
          headers: ['Secteur', 'Activités', 'Exemples au Sénégal'],
          rows: [
            ['Primaire', 'Production de matières premières', 'Arachide, mil, pêche, élevage, phosphate'],
            ['Secondaire', 'Transformation et construction', 'Huileries, Industries chimiques du Sénégal, cimenteries, Compagnie sucrière'],
            ['Tertiaire', 'Services', 'Commerce, transport, télécommunications, banque, tourisme']
          ]
        }
      },
      {
        title: '2. Mesurer le poids de l’industrie',
        paragraphs: [
          'La valeur ajoutée (VA) mesure la richesse créée par une entreprise ou un secteur : VA = production − consommations intermédiaires (matières, énergie, services achetés). La somme des valeurs ajoutées des secteurs donne le PIB (avant prise en compte des impôts sur les produits).',
          'Le taux d’industrialisation est la part de la valeur ajoutée industrielle dans le PIB. Plus elle est élevée, plus l’économie est industrialisée. Dans les pays en développement, le tertiaire occupe souvent la première place alors que l’industrie manufacturière reste faible : c’est ce qu’on appelle la tertiarisation précoce.'
        ],
        callouts: [
          {
            type: 'tip',
            title: 'Calculer la part d’un secteur',
            body: 'Part du secteur (%) = valeur ajoutée du secteur / PIB × 100. Par exemple, 3 500 milliards de VA sur 14 000 milliards de PIB donnent 25 %.'
          }
        ]
      },
      {
        title: '3. L’industrie au Sénégal',
        paragraphs: [
          'L’industrie sénégalaise s’appuie d’abord sur les ressources locales : transformation de l’arachide (huiles), phosphates et engrais (Industries chimiques du Sénégal), sucre (Richard-Toll), pêche (conserveries), ciment (Rufisque, Pout), raffinage du pétrole (Société africaine de raffinage). Un parc industriel a été aménagé à Diamniadio pour accueillir de nouvelles usines.',
          'L’industrie reste handicapée par le coût de l’énergie, l’étroitesse du marché intérieur et la concurrence des produits importés.'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Valeur ajoutée',
        statement: 'Une huilerie produit pour 900 millions de FCFA d’huile et achète pour 600 millions de FCFA d’arachide, d’énergie et de services. Calculez sa valeur ajoutée et son taux de valeur ajoutée.',
        solution: 'VA = 900 − 600 = 300 millions de FCFA. Taux de valeur ajoutée = 300 / 900 × 100 = 33,3 %.'
      },
      {
        title: 'Exercice 2 : Structure du PIB',
        statement: 'Dans une économie, les valeurs ajoutées sont de 2 000 milliards de FCFA pour le secteur primaire, 3 500 pour le secondaire et 8 500 pour le tertiaire. Calculez le PIB (sans les impôts) et la part de chaque secteur.',
        solution: 'PIB = 2 000 + 3 500 + 8 500 = 14 000 milliards de FCFA. Primaire : 2 000 / 14 000 × 100 = 14,3 %. Secondaire : 3 500 / 14 000 × 100 = 25 %. Tertiaire : 8 500 / 14 000 × 100 = 60,7 %. L’économie est dominée par le tertiaire.'
      },
      {
        title: 'Exercice 3 : Classer des activités',
        statement: 'Classez par secteur : pêche artisanale à Joal ; fabrique de ciment à Rufisque ; banque à Dakar ; culture de l’arachide à Kaolack.',
        solution: 'Pêche artisanale à Joal : primaire. Fabrique de ciment à Rufisque : secondaire. Banque à Dakar : tertiaire. Culture de l’arachide à Kaolack : primaire.'
      },
      {
        title: 'Exercice 4 : Pourquoi transformer sur place ?',
        statement: 'Pourquoi un pays gagne-t-il à transformer son arachide en huile avant de l’exporter plutôt que d’exporter l’arachide brute ?',
        solution: 'Parce que la transformation crée de la valeur ajoutée : l’huile se vend plus cher que la matière première. Elle crée des emplois dans les usines, augmente les recettes d’exportation et réduit la dépendance aux fluctuations du prix des produits bruts.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'La valeur ajoutée se calcule par :',
        options: [
          'Production − consommations intermédiaires',
          'Production + consommations intermédiaires',
          'Exportations − importations',
          'Recettes − dépenses publiques'
        ],
        correctIndex: 0,
        explanation: 'La valeur ajoutée est la richesse réellement créée par l’entreprise.'
      },
      {
        title: 'Quiz',
        statement: 'Une huilerie appartient au secteur :',
        options: ['Primaire', 'Secondaire', 'Tertiaire', 'Informel uniquement'],
        correctIndex: 1,
        explanation: 'Elle transforme une matière première (arachide) en produit fini (huile).'
      },
      {
        title: 'Quiz',
        statement: 'Le taux d’industrialisation est :',
        options: [
          'La part de la valeur ajoutée industrielle dans le PIB',
          'Le nombre d’usines par habitant',
          'Le taux de chômage des ouvriers',
          'La part des exportations dans le PIB'
        ],
        correctIndex: 0,
        explanation: 'Il mesure le poids de l’industrie dans l’économie.'
      },
      {
        title: 'Quiz',
        statement: 'Quel produit sénégalais est issu du secteur secondaire ?',
        options: ['Le mil récolté', 'Le poisson pêché', 'Les engrais des Industries chimiques', 'Les phosphates bruts'],
        correctIndex: 2,
        explanation: 'Les engrais sont fabriqués par transformation chimique de phosphates.'
      }
    ],
    lexicon: [
      { term: 'Industrialisation', definition: 'Processus de développement des activités de transformation qui produisent des biens manufacturés à grande échelle.' },
      { term: 'Valeur ajoutée', definition: 'Richesse créée par une entreprise, égale à la production moins les consommations intermédiaires.' },
      { term: 'Consommations intermédiaires', definition: 'Biens et services utilisés et détruits au cours du processus de production (matières, énergie, services).' },
      { term: 'Tertiarisation', definition: 'Augmentation de la part des services dans l’économie.' }
    ]
  },
  {
    id: 'tle-eco-07-industrialisation-croissance-senegal',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 7,
    title: 'Industrialisation et croissance : le cas du Sénégal',
    subtitle: 'Effets d’entraînement, chaînes de valeur, pétrole et gaz',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer en quoi l’industrialisation est source de croissance',
      'Calculer un effet multiplicateur et des emplois induits',
      'Présenter les atouts et les défis de l’industrialisation du Sénégal'
    ],
    memo: [
      'L’industrie crée de la valeur ajoutée, des emplois, des exportations et des recettes fiscales.',
      'Elle entraîne d’autres secteurs : fournisseurs, transport, services (effets d’entraînement).',
      'Chaîne de valeur locale : développer sur place les activités liées à une ressource (fabrication d’équipements, maintenance, transformation).'
    ],
    sections: [
      {
        title: '1. Pourquoi l’industrie stimule la croissance',
        paragraphs: [
          'L’industrie a une productivité plus élevée que l’agriculture traditionnelle : un même nombre de travailleurs y crée plus de valeur ajoutée. En transférant des travailleurs de l’agriculture vers l’industrie, une économie augmente sa production totale.',
          'L’industrialisation diversifie aussi l’économie : un pays qui ne dépend plus d’un ou deux produits primaires est moins vulnérable aux variations de leurs cours. Elle permet d’exporter des produits plus chers et plus stables, et de réduire les importations.'
        ],
        table: {
          headers: ['Effet', 'Explication'],
          rows: [
            ['Valeur ajoutée', 'La transformation crée plus de richesse que la vente de produits bruts'],
            ['Emplois', 'Les usines, les fournisseurs et les services associés recrutent'],
            ['Exportations', 'Produits manufacturés moins sensibles aux chutes des cours'],
            ['Recettes fiscales', 'Impôts sur les bénéfices, taxes, cotisations sociales'],
            ['Effets d’entraînement', 'Demande accrue pour les fournisseurs, le transport, la maintenance']
          ]
        }
      },
      {
        title: '2. Le Sénégal : pétrole, gaz et chaînes de valeur',
        paragraphs: [
          'Le Sénégal produit du pétrole depuis le champ offshore de Sangomar (premiers barils en 2024) et développe le gaz avec le projet Grand Tortue Ahmeyim, partagé avec la Mauritanie. Ces ressources apportent des recettes d’exportation et des recettes publiques.',
          'Le risque est de ne dépendre que de la rente des hydrocarbures. C’est pourquoi une loi de 2019 sur le contenu local encourage les entreprises sénégalaises à participer aux activités liées (fabrication d’équipements, maintenance, services), ce qui crée des chaînes de valeur locales. Le Plan Sénégal émergent, lancé en 2014, et le parc industriel de Diamniadio poursuivent aussi l’objectif de diversifier l’industrie.'
        ],
        callouts: [
          {
            type: 'warning',
            title: 'Rente et industrialisation',
            body: 'Exporter du pétrole brut n’est pas de l’industrialisation : la ressource fournit des recettes, mais l’industrialisation suppose de transformer sur place et de créer des emplois durables.'
          }
        ]
      },
      {
        title: '3. Conditions et limites',
        paragraphs: [
          'L’industrialisation a besoin d’infrastructures (routes, ports, énergie à coût raisonnable), de financement, de travailleurs qualifiés et d’un environnement stable pour les entreprises. Elle pose aussi des défis environnementaux et demande des politiques pour protéger les travailleurs.',
          'Enfin, elle ne réussit que si les entreprises locales sont compétitives, ce que nous verrons au chapitre suivant.'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Effet multiplicateur',
        statement: 'Un investissement industriel de 100 milliards de FCFA a un multiplicateur de 1,5 (valeurs fictives). De combien le PIB augmente-t-il au total ?',
        solution: 'Augmentation du PIB = 100 × 1,5 = 150 milliards de FCFA. L’investissement initial entraîne des revenus supplémentaires qui sont en partie dépensés, ce qui augmente encore la production.'
      },
      {
        title: 'Exercice 2 : Emplois directs et indirects',
        statement: 'Une usine crée 400 emplois directs. On estime qu’elle entraîne 3 emplois indirects chez les fournisseurs et dans les services pour chaque emploi direct. Calculez le nombre total d’emplois créés.',
        solution: 'Emplois indirects = 400 × 3 = 1 200. Total = 400 + 1 200 = 1 600 emplois.'
      },
      {
        title: 'Exercice 3 : Industrialisation et croissance',
        statement: 'En quoi l’industrialisation peut-elle être source de croissance économique ? Répondez en cinq lignes au maximum.',
        solution: 'L’industrialisation crée de la valeur ajoutée, car la transformation des matières premières ajoute de la valeur. Elle crée des emplois et des revenus, ce qui relance la consommation. Elle augmente les exportations et les recettes fiscales, et entraîne d’autres secteurs (transport, services). Elle diversifie enfin l’économie et la rend moins vulnérable.'
      },
      {
        title: 'Exercice 4 : Rente ou industrialisation ?',
        statement: 'Le Sénégal exporte du pétrole brut de Sangomar. Cela suffit-il à parler d’industrialisation ? Justifiez.',
        solution: 'Non. L’exportation de pétrole brut génère des recettes mais peu d’emplois et peu de valeur ajoutée locale. L’industrialisation suppose de développer des activités liées (maintenance, équipements, raffinage, services) grâce au contenu local, afin de créer des emplois et des chaînes de valeur nationales.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'Un effet d’entraînement de l’industrie est :',
        options: [
          'La hausse de la demande adressée aux fournisseurs locaux',
          'La disparition des services',
          'La baisse des salaires',
          'La fermeture des ports'
        ],
        correctIndex: 0,
        explanation: 'Une usine achète des matières, de l’énergie et des services : elle stimule d’autres entreprises.'
      },
      {
        title: 'Quiz',
        statement: 'Le projet gazier Grand Tortue Ahmeyim est partagé entre le Sénégal et :',
        options: ['La Mauritanie', 'Le Mali', 'La Guinée', 'La Gambie'],
        correctIndex: 0,
        explanation: 'Le champ est situé à la frontière maritime entre le Sénégal et la Mauritanie.'
      },
      {
        title: 'Quiz',
        statement: 'Le contenu local désigne :',
        options: [
          'La participation des entreprises et des travailleurs nationaux aux activités d’un secteur',
          'Le tarif des douanes',
          'Les produits importés',
          'Le taux d’intérêt local'
        ],
        correctIndex: 0,
        explanation: 'Il vise à faire profiter l’économie nationale des grands projets.'
      },
      {
        title: 'Quiz',
        statement: 'Pour une économie, diversifier sa production permet de :',
        options: [
          'Dépendre davantage d’un seul produit',
          'Réduire sa vulnérabilité aux variations des cours',
          'Supprimer ses exportations',
          'Éviter toute croissance'
        ],
        correctIndex: 1,
        explanation: 'Plusieurs sources de revenus rendent l’économie plus stable.'
      }
    ],
    lexicon: [
      { term: 'Effet d’entraînement', definition: 'Stimulation d’autres secteurs par la demande d’une activité (fournisseurs, transport, services).' },
      { term: 'Chaîne de valeur', definition: 'Ensemble des étapes de production, de la matière première au produit fini, qui ajoutent chacune de la valeur.' },
      { term: 'Contenu local', definition: 'Participation des entreprises, des produits et de la main-d’œuvre nationaux aux grands projets, notamment pétroliers et gaziers.' },
      { term: 'Diversification', definition: 'Élargissement de la gamme des productions et des exportations d’une économie.' }
    ]
  },
  {
    id: 'tle-eco-08-competitivite-industrie-africaine',
    classId: 'terminale',
    subjectId: 'economie',
    series: 'STEG',
    chapterNumber: 8,
    title: 'Compétitivité prix et hors prix : les limites de l’industrie africaine',
    subtitle: 'Pourquoi le secteur industriel africain a du mal à rivaliser',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer compétitivité prix et compétitivité hors prix',
      'Calculer un coût de production unitaire',
      'Expliquer pourquoi l’industrie africaine est peu compétitive'
    ],
    memo: [
      'Compétitivité prix : capacité à vendre moins cher (coûts, productivité, taux de change).',
      'Compétitivité hors prix : capacité à séduire par la qualité, l’innovation, la marque, les délais et le service.',
      'Coût de production unitaire = coût salarial / productivité.'
    ],
    sections: [
      {
        title: '1. Deux formes de compétitivité',
        paragraphs: [
          'Une entreprise ou un pays est compétitif lorsqu’il gagne des parts de marché face à ses concurrents, au pays comme à l’étranger. Cette compétitivité a deux dimensions.'
        ],
        table: {
          headers: ['', 'Compétitivité prix', 'Compétitivité hors prix'],
          rows: [
            ['Idée', 'Vendre moins cher que les concurrents', 'Se distinguer autrement que par le prix'],
            ['Facteurs', 'Coûts de production, productivité, taux de change, énergie', 'Qualité, innovation, marque, design, délais, service après-vente, normes'],
            ['Exemple', 'Huile d’arachide à prix bas', 'Produits certifiés, emballages soignés, livraison fiable']
          ]
        },
        callouts: [
          {
            type: 'tip',
            title: 'Le taux de change',
            body: 'Le franc CFA est arrimé à l’euro (1 euro = 655,957 FCFA). Quand l’euro s’apprécie face au dollar, les produits de la zone franc deviennent plus chers pour les clients qui paient en dollars : la compétitivité prix baisse.'
          }
        ]
      },
      {
        title: '2. Le coût de production unitaire',
        paragraphs: [
          'Le coût salarial par unité produite dépend à la fois du salaire et de la productivité : un salaire bas ne suffit pas à être compétitif si la productivité est faible. On calcule : coût unitaire = coût salarial / quantité produite par travailleur.'
        ]
      },
      {
        title: '3. Pourquoi l’industrie africaine est peu compétitive',
        paragraphs: [
          'Plusieurs obstacles se cumulent : énergie chère et parfois irrégulière, infrastructures de transport insuffisantes qui augmentent les coûts, financement difficile et crédit bancaire coûteux, faible productivité liée à un capital humain et à un équipement limités, marchés nationaux étroits qui empêchent les économies d’échelle.',
          'S’y ajoutent la concurrence des produits importés (notamment asiatiques), le poids du secteur informel qui échappe aux normes, et des exportations qui restent concentrées sur des produits primaires. Pour progresser, il faut baisser les coûts (énergie, transport), former la main-d’œuvre, améliorer la qualité et développer les marchés régionaux comme l’UEMOA et la ZLECAf.'
        ]
      }
    ],
    exercises: [
      {
        title: 'Exercice 1 : Coût unitaire',
        statement: 'Dans l’usine A, un ouvrier coûte 150 000 FCFA par mois et produit 50 unités. Dans l’usine B, il coûte 200 000 FCFA et produit 100 unités. Calculez le coût salarial unitaire. Quelle usine est la plus compétitive en prix ?',
        solution: 'Usine A : 150 000 / 50 = 3 000 FCFA par unité. Usine B : 200 000 / 100 = 2 000 FCFA par unité. L’usine B est plus compétitive en prix, bien que ses salaires soient plus élevés : sa productivité est deux fois plus grande.'
      },
      {
        title: 'Exercice 2 : Prix ou hors prix ?',
        statement: 'Classez en compétitivité prix ou hors prix : une baisse du coût de l’électricité ; une certification de qualité ; une livraison en 48 heures ; une baisse des salaires.',
        solution: 'Baisse du coût de l’électricité : prix. Certification de qualité : hors prix. Livraison en 48 heures : hors prix. Baisse des salaires : prix.'
      },
      {
        title: 'Exercice 3 : Les causes de la faible compétitivité',
        statement: 'Pourquoi le secteur industriel en Afrique est-il peu compétitif ? Répondez en dix lignes au maximum.',
        solution: 'L’énergie est chère et irrégulière, ce qui augmente les coûts. Les infrastructures de transport sont insuffisantes. Le crédit bancaire est rare et cher, ce qui freine l’investissement. La productivité est faible faute de formation et d’équipements modernes. Les marchés nationaux sont étroits, ce qui empêche les économies d’échelle. Enfin, les produits importés, souvent moins chers, concurrencent les produits locaux, et beaucoup d’entreprises restent informelles.'
      },
      {
        title: 'Exercice 4 : Taux de change et compétitivité',
        statement: 'Le franc CFA est lié à l’euro. Que se passe-t-il pour la compétitivité prix des exportations de la zone franc vers les États-Unis quand l’euro s’apprécie face au dollar ?',
        solution: 'Le FCFA s’apprécie avec l’euro : pour un acheteur qui paie en dollars, les produits de la zone franc coûtent plus cher. La compétitivité prix diminue, et les exportations vers la zone dollar risquent de baisser.'
      }
    ],
    quiz: [
      {
        title: 'Quiz',
        statement: 'La qualité d’un produit relève de la compétitivité :',
        options: ['Prix', 'Hors prix', 'Fiscale', 'Salariale'],
        correctIndex: 1,
        explanation: 'La qualité est un critère autre que le prix.'
      },
      {
        title: 'Quiz',
        statement: 'Un salaire bas garantit toujours la compétitivité :',
        options: ['Oui', 'Non, il faut aussi une bonne productivité', 'Oui, même avec une productivité nulle', 'Seulement en agriculture'],
        correctIndex: 1,
        explanation: 'Le coût unitaire dépend du salaire et de la productivité.'
      },
      {
        title: 'Quiz',
        statement: 'Un obstacle à la compétitivité industrielle en Afrique est :',
        options: [
          'Un marché intérieur très large',
          'Le coût élevé de l’énergie et du transport',
          'Une main-d’œuvre toujours très qualifiée',
          'L’absence de concurrence'
        ],
        correctIndex: 1,
        explanation: 'L’énergie chère et les infrastructures limitées augmentent les coûts.'
      },
      {
        title: 'Quiz',
        statement: 'Le FCFA est lié à :',
        options: ['Le dollar', 'L’euro', 'Le yen', 'La livre sterling'],
        correctIndex: 1,
        explanation: 'Le franc CFA est arrimé à l’euro à parité fixe.'
      }
    ],
    lexicon: [
      { term: 'Compétitivité', definition: 'Capacité d’une entreprise ou d’un pays à vendre ses produits face à la concurrence, sur le marché national et à l’étranger.' },
      { term: 'Compétitivité prix', definition: 'Capacité à vendre moins cher que ses concurrents.' },
      { term: 'Compétitivité hors prix', definition: 'Capacité à vendre grâce à la qualité, l’innovation, la marque, les délais ou le service.' },
      { term: 'Économies d’échelle', definition: 'Baisse du coût unitaire de production quand la quantité produite augmente.' }
    ]
  }
];
