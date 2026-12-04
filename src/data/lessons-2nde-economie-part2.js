export const LESSONS_2NDE_ECONOMIE_PART2 = [
  {
    id: '2nde-eco-09-tableau-statistique',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Méthodologie 2 : Étude préliminaire d’un tableau statistique',
    subtitle: 'Vocabulaire statistique de base, lecture du titre/source/unités, calcul de parts/variations et classement en plan.',
    duration: '8 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier tous les éléments formels d’un tableau statistique (titre, unités, source, champ, dates)',
      'Calculer et interpréter des parts en pourcentage, des indices base 100 et des taux de variation',
      'Hiérarchiser les informations chiffrées et les organiser dans un plan analytique'
    ],
    memo: [
      'Toujours lire dans l’ordre : Titre -> Champ géographique/temporel -> Unités (milliers, %, milliards FCFA) -> Source.',
      'Taux de variation : [(V_finale − V_initiale) / V_initiale] × 100. Part (%) : (Sous-ensemble / Total) × 100.',
      'Ne jamais paraphraser ligne par ligne : regrouper les tendances, pics, creux et contrastes.'
    ],
    sections: [
      {
        title: '1. Lire et construire un tableau statistique',
        body: [
          'Un tableau statistique sérieux comporte obligatoirement un titre précis (sujet, lieu, période), des intitulés de lignes et de colonnes, une unité claire (milliers d’habitants, %, milliards FCFA) et une source (ex. ANSD, Banque mondiale, BCEAO).',
          'En méthodologie économique, on distingue les valeurs absolues (effectifs, montants) des valeurs relatives (pourcentages de répartition, taux d’évolution, indices base 100 = V_t / V_0 × 100).'
        ],
        table: {
          headers: ['Outil d’analyse', 'Formule', 'Interprétation'],
          rows: [
            ['Part (structure)', '(Partie / Total) × 100', 'Poids relatif d’un secteur ou d’une tranche (%)'],
            ['Taux de variation', '[(V1 − V0) / V0] × 100', 'Hausse (+) ou baisse (−) en % entre deux dates'],
            ['Coefficient multiplicateur', 'V1 / V0', '« Multiplié par k » (utile pour les fortes hausses)'],
            ['Indice (base 100 en t0)', '(V_t / V_0) × 100', 'Indice 125 signifie +25 % par rapport à l’année de base']
          ]
        }
      },
      {
        title: '2. Dégager la tendance générale et les contrastes',
        body: [
          'Pour commenter un tableau sans le recopier bêtement, commencez par l’évolution globale (ex. « entre 2015 et 2024, le PIB a progressé de 45 % »), puis repérez les sous-périodes (accélération, ralentissement, rupture) et comparez les catégories (secteurs dominants vs minoritaires).'
        ]
      },
      {
        title: '3. Organiser les informations en plan',
        body: [
          'Comme pour un texte économique, regroupez vos constats chiffrés sous 2 ou 3 axes thématiques titrés (ex. I. Une croissance globale soutenue mais irrégulière ; II. Des mutations structurelles marquées par le poids du tertiaire), en illustrant chaque idée par 1 ou 2 chiffres significatifs correctement convertis.'
        ],
        callout: {
          type: 'warning',
          title: 'Attention aux unités cachées',
          text: 'Vérifiez si l’en-tête indique « en milliers » ou « en millions » : lire « 18 » dans une colonne « en millions d’habitants » signifie 18 millions, pas 18 personnes !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-09-1',
        title: 'Exercice 1 : Taux de variation et coefficient multiplicateur',
        prompt: 'Les exportations d’une filière passent de 40 milliards FCFA en 2020 à 100 milliards FCFA en 2024. Calculez le coefficient multiplicateur et le taux de variation.',
        solution: 'Coefficient multiplicateur = 100 / 40 = 2,5 (elles ont été multipliées par 2,5). Taux de variation = [(100 − 40) / 40] × 100 = +150 %.'
      },
      {
        id: 'ex-2nde-eco-09-2',
        title: 'Exercice 2 : Indice base 100',
        prompt: 'Un indice des prix passe de 100 en 2020 à 114,5 en 2024. Quelle a été l’inflation cumulée sur la période ?',
        solution: '114,5 − 100 = +14,5 %.'
      },
      {
        id: 'ex-2nde-eco-09-3',
        title: 'Exercice 3 : Part dans le total',
        prompt: 'Sur 1 200 travailleurs d’une zone, 720 travaillent dans le commerce. Quelle part (%) cela représente-t-il ?',
        solution: '(720 / 1 200) × 100 = 60 %.'
      }
    ],
    quiz: [
      {
        question: 'Si la production passe de 200 à 250 unités, quel est le taux de variation ?',
        options: ['+50 %', '+25 %', '+20 %', '+125 %'],
        correctIndex: 1,
        explanation: '(250 − 200) / 200 × 100 = 50 / 200 × 100 = +25 %.'
      },
      {
        question: 'Que signifie un indice égal à 85 (base 100 en 2020) ?',
        options: ['Une hausse de 85 %', 'Une baisse de 15 % par rapport à 2020', 'Une hausse de 15 %', 'Une stagnation'],
        correctIndex: 1,
        explanation: '85 − 100 = −15, soit une diminution de 15 %.'
      },
      {
        question: 'Quel élément doit obligatoirement accompagner tout tableau statistique fiable ?',
        options: ['Le titre, les unités et la source', 'Une opinion personnelle', 'Un poème', 'Des couleurs vives'],
        correctIndex: 0,
        explanation: 'Titre, unités et source garantissent la compréhension et la fiabilité.'
      },
      {
        question: 'Lorsque la hausse dépasse +100 % (par exemple +300 %), quel outil est le plus parlant ?',
        options: ['Le coefficient multiplicateur (« multiplié par 4 »)', 'La soustraction simple', 'Le mode', 'La médiane'],
        correctIndex: 0,
        explanation: 'Au-delà de +100 %, on préfère dire « multiplié par 4 » plutôt que « +300 % ».'
      }
    ],
    lexicon: [
      { term: 'Indice base 100', definition: 'Rapport (V_t / V_0) × 100 mesurant l’évolution relative par rapport à une année de référence.' },
      { term: 'Taux de variation', definition: 'Pourcentage d’évolution entre une valeur initiale et une valeur finale.' },
      { term: 'Valeur absolue (statistique)', definition: 'Grandeur brute exprimée dans son unité d’origine (habitants, FCFA, tonnes).' },
      { term: 'Part relative', definition: 'Pourcentage d’un sous-ensemble par rapport au total (100 %).' }
    ]
  },
  {
    id: '2nde-eco-10-facteur-travail-demographie',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Le facteur travail : les indicateurs démographiques',
    subtitle: 'Natalité, mortalité, accroissement naturel, solde migratoire, taux de croissance démographique et pyramide des âges.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Calculer et interpréter les taux bruts de natalité (TN), de mortalité (TM) et d’accroissement naturel (TAN)',
      'Calculer le solde migratoire, l’accroissement total et le taux de croissance démographique',
      'Relier la structure par âge (jeunesse de la population sénégalaise) aux défis du facteur travail'
    ],
    memo: [
      'Taux de natalité (TN) = (Naissances / Population moyenne) × 1 000 (en ‰). Idem pour TM.',
      'Taux d’accroissement naturel (TAN) = TN − TM. Accroissement total = Accroissement naturel + Solde migratoire.',
      'Temps de doublement approché (règle des 70) : T ≈ 70 / taux de croissance (%).'
    ],
    sections: [
      {
        title: '1. Mouvement naturel : natalité, mortalité et accroissement naturel',
        body: [
          'Le facteur travail dépend d’abord du volume et de la structure de la population. Le mouvement naturel d’une population résulte de la différence entre les naissances vivantes (N) et les décès (D) sur une année : Accroissement naturel = N − D.',
          'Pour comparer des pays de tailles différentes, on rapporte ces flux à la population totale moyenne (P) en pour mille (‰) : Taux de natalité TN = (N / P) × 1 000 ; Taux de mortalité TM = (D / P) × 1 000 ; Taux d’accroissement naturel TAN = TN − TM.'
        ],
        table: {
          headers: ['Indicateur', 'Formule', 'Unité usuelle'],
          rows: [
            ['Taux de natalité (TN)', '(Naissances / Population) × 1 000', '‰ (pour mille)'],
            ['Taux de mortalité (TM)', '(Décès / Population) × 1 000', '‰ (pour mille)'],
            ['Accroissement naturel (TAN)', 'TN − TM', '‰ ou % (diviser par 10)'],
            ['Solde migratoire (SM)', 'Immigrants − Émigrants', 'Personnes (ou ‰)'],
            ['Taux de croissance démographique', '[(N − D) + (I − E)] / P × 100', '% par an']
          ]
        }
      },
      {
        title: '2. Mouvement migratoire et croissance totale',
        body: [
          'Les migrations modifient également la main-d’œuvre : le solde migratoire (SM = Immigrants − Émigrants) peut être positif (pays d’accueil) ou négatif (pays d’émigration nette). L’accroissement démographique total vaut (N − D) + (I − E).'
        ]
      },
      {
        title: '3. Pyramide des âges et dividende démographique',
        body: [
          'La pyramide des âges du Sénégal a une base très large : plus de la moitié de la population a moins de 20 ans. Cette jeunesse représente un potentiel immense de travailleurs (dividende démographique) à condition d’investir massivement dans l’éducation, la santé et la création d’emplois.'
        ],
        callout: {
          type: 'warning',
          title: 'Attention aux unités : ‰ vs %',
          text: 'Les taux de natalité et mortalité s’expriment généralement en pour mille (‰), alors que le taux de croissance démographique annuel est souvent donné en pour cent (%). Pour passer de ‰ à %, divisez par 10 (ex. 25 ‰ = 2,5 %).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-10-1',
        title: 'Exercice 1 : Calculer TN, TM et TAN',
        prompt: 'Dans un pays de 10 000 000 habitants, on enregistre 340 000 naissances et 70 000 décès en un an. Calculez TN, TM et TAN (en ‰ et en %).',
        solution: 'TN = (340 000 / 10 000 000) × 1 000 = 34 ‰. TM = (70 000 / 10 000 000) × 1 000 = 7 ‰. TAN = 34 − 7 = 27 ‰ = 2,7 %.'
      },
      {
        id: 'ex-2nde-eco-10-2',
        title: 'Exercice 2 : Avec solde migratoire',
        prompt: 'Dans ce même pays, 20 000 personnes entrent (immigrants) et 40 000 quittent le pays (émigrants). Calculez le solde migratoire et l’accroissement total.',
        solution: 'SM = 20 000 − 40 000 = −20 000. Accroissement total = (340 000 − 70 000) + (−20 000) = 270 000 − 20 000 = +250 000 habitants (soit +2,5 %).'
      },
      {
        id: 'ex-2nde-eco-10-3',
        title: 'Exercice 3 : Temps de doublement',
        prompt: 'Si une population croît à 2,5 % par an, en combien d’années environ doublera-t-elle ?',
        solution: 'Règle des 70 : T ≈ 70 / 2,5 = 28 ans.'
      }
    ],
    quiz: [
      {
        question: 'Comment calcule-t-on l’accroissement naturel d’une population ?',
        options: ['Naissances + Décès', 'Naissances − Décès', 'Immigrants − Émigrants', 'Naissances / Population'],
        correctIndex: 1,
        explanation: 'L’accroissement naturel est la différence entre naissances et décès.'
      },
      {
        question: 'Un taux d’accroissement naturel de 28 ‰ correspond à :',
        options: ['28 %', '2,8 %', '0,28 %', '280 %'],
        correctIndex: 1,
        explanation: '28 pour mille = 2,8 pour cent.'
      },
      {
        question: 'Quand le solde migratoire est-il négatif ?',
        options: ['Quand il y a plus d’émigrants que d’immigrants', 'Quand la natalité baisse', 'Quand l’espérance de vie augmente', 'Quand il y a plus d’immigrants que d’émigrants'],
        correctIndex: 0,
        explanation: 'SM = Immigrants − Émigrants < 0 si les départs dépassent les arrivées.'
      },
      {
        question: 'Que révèle une pyramide des âges à base très large et sommet effilé ?',
        options: ['Une population très vieillissante', 'Une population très jeune à forte natalité', 'Une population en décroissance', 'Une absence de naissances'],
        correctIndex: 1,
        explanation: 'Une base large traduit des générations nombreuses de jeunes et d’enfants.'
      }
    ],
    lexicon: [
      { term: 'Taux de natalité', definition: 'Nombre de naissances vivantes annuelles pour 1 000 habitants.' },
      { term: 'Solde migratoire', definition: 'Différence entre le nombre d’entrées (immigrants) et de sorties (émigrants).' },
      { term: 'Transition démographique', definition: 'Passage d’un régime à forte natalité/mortalité à un régime à faible natalité/mortalité.' },
      { term: 'Dividende démographique', definition: 'Potentiel de croissance économique lorsque la part de population en âge de travailler devient majoritaire.' }
    ]
  },
  {
    id: '2nde-eco-11-facteur-travail-activite',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Le facteur travail : les indicateurs d’activité',
    subtitle: 'Population en âge de travailler, population active occupée et inoccupée, taux d’activité, d’occupation et de chômage.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer population totale, population en âge de travailler, population active (occupée + chômeurs) et inactifs',
      'Calculer le taux d’activité, le taux d’occupation (ou d’emploi), le taux de chômage et la charge de la population active',
      'Interpréter ces indicateurs dans le contexte économique sénégalais'
    ],
    memo: [
      'Population active (PA) = Actifs occupés (AO) + Chômeurs (C). Inactifs = enfants, retraités, étudiants non salariés, etc.',
      'Taux d’activité = (PA / Population totale ou en âge de travailler) × 100.',
      'Taux de chômage = (Chômeurs / Population active) × 100. Attention : le dénominateur est PA, pas la population totale !'
    ],
    sections: [
      {
        title: '1. Population active et population inactive',
        body: [
          'Toute la population d’un pays ne participe pas à l’activité économique : on sépare la population inactive (jeunes enfants, élèves et étudiants sans emploi, retraités, personnes au foyer non rémunérées) de la population active (PA).',
          'Selon le Bureau International du Travail (BIT), la population active regroupe deux ensembles : les actifs occupés (qui exercent une activité rémunérée, même à temps partiel ou dans l’informel) et les chômeurs (sans emploi, disponibles pour travailler et en recherche active).'
        ],
        table: {
          headers: ['Indicateur', 'Formule', 'Signification'],
          rows: [
            ['Taux d’activité (brut / spécifique)', '(PA / Pop. totale ou Pop. ≥ 15 ans) × 100', 'Part des personnes présentes sur le marché du travail'],
            ['Taux de chômage', '(Chômeurs / Population active) × 100', 'Part des actifs qui cherchent un emploi sans en avoir'],
            ['Taux d’occupation', '(Actifs occupés / Population active) × 100', 'Complément à 100 % du taux de chômage (= 100 % − T_chômage)'],
            ['Charge de la population active', 'Pop. totale (ou inactive) / Pop. active occupée', 'Nombre de personnes prises en charge par chaque travailleur']
          ]
        }
      },
      {
        title: '2. Calculer et interpréter les taux d’activité et de chômage',
        body: [
          'Le taux de chômage rapporte les chômeurs à la seule population active : (C / PA) × 100. Par exemple, si PA = 5 millions et C = 600 000, le taux de chômage vaut (600 000 / 5 000 000) × 100 = 12 %. Le taux d’occupation vaut alors 88 %.',
          'La charge (ou taux de dépendance économique) mesure combien de personnes (ou d’inactifs) dépendent en moyenne d’un actif occupé : dans un pays jeune comme le Sénégal, cette charge est élevée.'
        ]
      },
      {
        title: '3. Spécificités du marché du travail en développement',
        body: [
          'Dans les pays en développement, le chômage officiel côtoie souvent le sous-emploi (personnes travaillant peu d’heures ou pour un revenu très faible dans le secteur informel) et un fort taux d’inactivité féminine ou juvénile.'
        ],
        callout: {
          type: 'warning',
          title: 'Piège du dénominateur',
          text: 'Ne divisez jamais le nombre de chômeurs par la population totale ! Le taux de chômage se calcule toujours par rapport à la Population Active (Actifs occupés + Chômeurs).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-11-1',
        title: 'Exercice 1 : Calculer PA et taux de chômage',
        prompt: 'Dans un pays de 16 millions d’habitants, il y a 5,4 millions d’actifs occupés et 600 000 chômeurs. Calculez la population active, le taux d’activité brut et le taux de chômage.',
        solution: 'PA = 5 400 000 + 600 000 = 6 000 000. Taux d’activité brut = (6 / 16) × 100 = 37,5 %. Taux de chômage = (0,6 / 6) × 100 = 10 %.'
      },
      {
        id: 'ex-2nde-eco-11-2',
        title: 'Exercice 2 : Taux d’occupation et charge',
        prompt: 'À partir des données précédentes, calculez le taux d’occupation et le nombre total d’habitants par actif occupé.',
        solution: 'Taux d’occupation = (5,4 / 6) × 100 = 90 %. Charge totale = 16 / 5,4 ≈ 2,96 habitants par travailleur occupé.'
      },
      {
        id: 'ex-2nde-eco-11-3',
        title: 'Exercice 3 : Actif ou inactif ?',
        prompt: 'Classez : 1) Un élève de Seconde sans emploi — 2) Une vendeuse de fruits au marché — 3) Un diplômé qui cherche activement un poste.',
        solution: '1) Inactif. 2) Active occupée. 3) Actif inoccupé (chômeur).'
      }
    ],
    quiz: [
      {
        question: 'Comment se compose la population active (PA) ?',
        options: ['Uniquement les salariés de l’État', 'Les actifs occupés + les chômeurs', 'Tous les habitants de plus de 18 ans', 'Les retraités et les étudiants'],
        correctIndex: 1,
        explanation: 'Les chômeurs font partie de la population active car ils offrent leur travail sur le marché.'
      },
      {
        question: 'Comment calcule-t-on le taux de chômage ?',
        options: ['(Chômeurs / Population totale) × 100', '(Chômeurs / Population active) × 100', '(Chômeurs / Inactifs) × 100', '(Actifs occupés / Population totale) × 100'],
        correctIndex: 1,
        explanation: 'Le taux de chômage est la part des chômeurs dans la population active.'
      },
      {
        question: 'Si le taux de chômage est de 15 %, quel est le taux d’occupation de la population active ?',
        options: ['15 %', '85 %', '115 %', '50 %'],
        correctIndex: 1,
        explanation: 'Taux d’occupation + Taux de chômage = 100 %.'
      },
      {
        question: 'Dans quelle catégorie classe-t-on un retraité qui ne cherche pas d’emploi ?',
        options: ['Actif occupé', 'Chômeur', 'Inactif', 'Sous-employé'],
        correctIndex: 2,
        explanation: 'Les retraités font partie de la population inactive.'
      }
    ],
    lexicon: [
      { term: 'Population active', definition: 'Ensemble des personnes exerçant un emploi (actifs occupés) ou en recherchant un (chômeurs).' },
      { term: 'Taux d’activité', definition: 'Rapport entre la population active et la population de référence (totale ou en âge de travailler).' },
      { term: 'Taux de chômage', definition: 'Pourcentage de chômeurs dans la population active.' },
      { term: 'Sous-emploi', definition: 'Situation d’actifs travaillant moins d’heures qu’ils ne le souhaiteraient ou avec une productivité très faible.' }
    ]
  },
  {
    id: '2nde-eco-12-repartition-population-active',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'La répartition de la population active',
    subtitle: 'Secteurs primaire, secondaire et tertiaire (Colin Clark), secteur moderne et secteur informel.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Classer les activités économiques dans les trois secteurs de Colin Clark (primaire, secondaire, tertiaire)',
      'Expliquer l’évolution historique de la répartition sectorielle au cours du développement (loi de Clark / Sauvy)',
      'Distinguer secteur moderne (formel) et secteur informel dans l’économie sénégalaise'
    ],
    memo: [
      'Primaire : agriculture, élevage, pêche, sylviculture (parfois mines). Secondaire : industrie, BTP, artisanat de transformation. Tertiaire : services (commerce, transport, banque, santé, éducation).',
      'Au fil du développement, la main-d’œuvre glisse du primaire vers le secondaire puis massivement vers le tertiaire (tertiarisation).',
      'Au Sénégal : coexistence d’un secteur moderne formel (enregistré) et d’un vaste secteur informel.'
    ],
    sections: [
      {
        title: '1. Les trois secteurs d’activité (Colin Clark)',
        body: [
          'L’économiste Colin Clark a classé les emplois en trois grands secteurs : le secteur primaire (exploitation des ressources naturelles : agriculture, élevage, pêche, forêt), le secteur secondaire (transformation des matières premières : industries agroalimentaires, chimie, BTP, énergie) et le secteur tertiaire (production de services marchands et non marchands : commerce, transport, télécoms, tourisme, banque, enseignement, administration).'
        ],
        table: {
          headers: ['Secteur', 'Activités typiques au Sénégal', 'Part & dynamique'],
          rows: [
            ['Primaire', 'Culture du mil/arachide/riz, élevage, pêche artisanale', 'Reste très important en emplois ruraux mais recule en %'],
            ['Secondaire', 'ICS, raffinerie, cimenteries, BTP, agro-industrie', 'En développement (zones industrielles, mines, énergie)'],
            ['Tertiaire', 'Commerce, transport, banque, télécoms, services publics', 'Premier contributeur au PIB ; forte croissance urbaine']
          ]
        }
      },
      {
        title: '2. Secteur moderne et secteur informel',
        body: [
          'Dans les pays en développement comme le Sénégal, une autre division est essentielle : le secteur moderne (ou formel), composé d’entreprises enregistrées au registre du commerce, tenant une comptabilité et déclarant leurs salariés (IPRES, CSS, impôts), et le secteur informel (petits commerçants, mécaniciens, tailleurs, restaurateurs de rue, artisans) qui échappe en grande partie aux statistiques et à la fiscalité directe mais fournit l’essentiel des emplois urbains.'
        ]
      },
      {
        title: '3. Enjeux de la formalisation',
        body: [
          'Le secteur informel joue un rôle d’amortisseur social contre le chômage, mais souffre de faibles revenus, d’accès limité au crédit bancaire et d’absence de protection sociale. Accompagner sa transition progressive vers le secteur formel (statut d’entreprenant, microfinance, couverture maladie universelle) est un enjeu clé.'
        ],
        callout: {
          type: 'info',
          title: 'Tertiairisation précoce',
          text: 'Alors que les pays européens sont passés du primaire à une forte industrialisation avant le tertiaire, de nombreux pays africains connaissent un gonflement rapide du tertiaire informel urbain (petit commerce) avant même une industrialisation complète.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-12-1',
        title: 'Exercice 1 : Classer par secteur',
        prompt: 'Classez ces métiers dans les secteurs primaire, secondaire ou tertiaire : 1) Pêcheur à Kayar — 2) Ouvrier d’une cimenterie — 3) Enseignante — 4) Chauffeur de bus.',
        solution: '1) Primaire. 2) Secondaire. 3) Tertiaire. 4) Tertiaire.'
      },
      {
        id: 'ex-2nde-eco-12-2',
        title: 'Exercice 2 : Formel vs Informel',
        prompt: 'Citez deux avantages et deux limites du secteur informel au Sénégal.',
        solution: 'Avantages : crée beaucoup d’emplois rapides pour les jeunes, offre des biens et services à bas prix. Limites : absence de protection sociale/retraite, faible accès au crédit bancaire et manque à gagner fiscal pour l’État.'
      },
      {
        id: 'ex-2nde-eco-12-3',
        title: 'Exercice 3 : Évolution sectorielle',
        prompt: 'Comment évolue généralement la part du secteur primaire dans l’emploi lorsqu’un pays s’industrialise ?',
        solution: 'Elle diminue progressivement grâce à la mécanisation agricole (productivité accrue), libérant de la main-d’œuvre vers les secteurs secondaire et tertiaire.'
      }
    ],
    quiz: [
      {
        question: 'À quel secteur d’activité appartient une entreprise de bâtiment et travaux publics (BTP) ?',
        options: ['Primaire', 'Secondaire', 'Tertiaire', 'Quaternaire uniquement'],
        correctIndex: 1,
        explanation: 'Le BTP et l’industrie manufacturière appartiennent au secteur secondaire.'
      },
      {
        question: 'Quel secteur regroupe les banques, les transports, le commerce et l’éducation ?',
        options: ['Primaire', 'Secondaire', 'Tertiaire', 'Agricole'],
        correctIndex: 2,
        explanation: 'Le secteur tertiaire regroupe l’ensemble des services.'
      },
      {
        question: 'Qu’est-ce qui caractérise le secteur informel ?',
        options: ['Une grande entreprise cotée en bourse', 'Des activités non enregistrées officiellement et sans comptabilité formelle', 'Uniquement les ministères publics', 'Les usines exportatrices'],
        correctIndex: 1,
        explanation: 'Le secteur informel exerce hors du cadre fiscal et social formel.'
      },
      {
        question: 'Quel économiste est associé au découpage en trois secteurs (primaire, secondaire, tertiaire) ?',
        options: ['Colin Clark', 'Karl Marx', 'David Ricardo', 'Thomas Malthus'],
        correctIndex: 0,
        explanation: 'Colin Clark a popularisé cette classification sectorielle en 1940.'
      }
    ],
    lexicon: [
      { term: 'Secteur primaire', definition: 'Activités liées à l’extraction et l’exploitation directe des ressources naturelles.' },
      { term: 'Secteur secondaire', definition: 'Activités de transformation industrielle, énergie et construction (BTP).' },
      { term: 'Secteur tertiaire', definition: 'Activités de services marchands et non marchands.' },
      { term: 'Secteur informel', definition: 'Ensemble des unités de production non enregistrées administrativement.' }
    ]
  },
  {
    id: '2nde-eco-13-efficacite-travail',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'L’efficacité du facteur travail',
    subtitle: 'Productivité physique, productivité en valeur, productivité moyenne et productivité marginale.',
    duration: '4 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir la productivité du travail et distinguer productivité par tête et productivité horaire',
      'Calculer la productivité physique, la productivité en valeur et la productivité marginale',
      'Identifier les facteurs qui augmentent la productivité (formation, équipement, organisation)'
    ],
    memo: [
      'Productivité physique moyenne = Quantité produite (Q) / Quantité de travail (L, en travailleurs ou heures).',
      'Productivité en valeur = Valeur de la production (ou Valeur Ajoutée) / L.',
      'Productivité marginale (PmL) = ΔQ / ΔL (production supplémentaire apportée par la dernière unité de travail).'
    ],
    sections: [
      {
        title: '1. Productivité physique et productivité en valeur',
        body: [
          'La productivité mesure l’efficacité avec laquelle le travail est utilisé. La productivité physique moyenne rapporte le volume produit (tonnes, paires de chaussures, mètres) au nombre de travailleurs (productivité par tête) ou au nombre d’heures travaillées (productivité horaire).',
          'Lorsqu’une entreprise fabrique des produits variés ou qu’on souhaite comparer des secteurs différents, on calcule la productivité en valeur : Valeur ajoutée (ou chiffre d’affaires) / Quantité de travail.'
        ],
        table: {
          headers: ['Indicateur', 'Formule', 'Unité exemple'],
          rows: [
            ['Productivité physique par tête', 'Q / Effectif', '120 sacs / travailleur'],
            ['Productivité physique horaire', 'Q / Nombre total d’heures', '15 unités / heure'],
            ['Productivité en valeur', 'VA / L', '2 500 000 FCFA / salarié'],
            ['Productivité marginale (PmL)', '(Q2 − Q1) / (L2 − L1)', 'Unités ajoutées par 1 travailleur de plus']
          ]
        }
      },
      {
        title: '2. Productivité marginale et loi des rendements décroissants',
        body: [
          'La productivité marginale du travail (PmL = ΔQ / ΔL) mesure le supplément de production obtenu en embauchant un travailleur supplémentaire (à capital constant). Dans un premier temps, elle peut croître grâce à l’entraide et la division du travail, puis elle finit par diminuer lorsque les postes ou machines sont saturés : c’est la loi des rendements factoriels décroissants.'
        ]
      },
      {
        title: '3. Les déterminants de la productivité',
        body: [
          'Comment accroître la productivité du travail ? Par l’investissement en capital technique (outils et machines modernes), par la formation et la qualification du capital humain (éducation, santé), par une meilleure organisation du travail et par la motivation salariale.'
        ],
        callout: {
          type: 'warning',
          title: 'Productivité ≠ Production',
          text: 'Produire plus en embauchant deux fois plus de monde augmente la PRODUCTION totale, mais n’augmente la PRODUCTIVITÉ que si chaque travailleur produit davantage qu’avant !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-13-1',
        title: 'Exercice 1 : Productivité par tête et horaire',
        prompt: 'Un atelier de 10 tailleurs travaillant chacun 40 heures par semaine confectionne 600 chemises par semaine. Calculez la productivité par tête et la productivité horaire.',
        solution: 'Par tête : 600 / 10 = 60 chemises par tailleur et par semaine. Horaire : heures totales = 10 × 40 = 400 h ; 600 / 400 = 1,5 chemise par heure.'
      },
      {
        id: 'ex-2nde-eco-13-2',
        title: 'Exercice 2 : Productivité marginale',
        prompt: 'Avec 4 ouvriers, une briqueterie produit 1 000 briques/jour ; en embauchant un 5e ouvrier, elle produit 1 220 briques/jour. Quelle est la productivité marginale du 5e ouvrier ?',
        solution: 'PmL = (1 220 − 1 000) / (5 − 4) = 220 briques.'
      },
      {
        id: 'ex-2nde-eco-13-3',
        title: 'Exercice 3 : Productivité en valeur',
        prompt: 'Une entreprise réalise une Valeur Ajoutée de 45 millions FCFA avec 15 salariés. Calculez sa productivité apparente du travail en valeur.',
        solution: '45 000 000 / 15 = 3 000 000 FCFA par salarié.'
      }
    ],
    quiz: [
      {
        question: 'Comment calcule-t-on la productivité physique horaire du travail ?',
        options: ['Quantité produite × Heures travaillées', 'Quantité produite / Nombre total d’heures travaillées', 'Nombre de salariés / Quantité produite', 'Chiffre d’affaires − Salaires'],
        correctIndex: 1,
        explanation: 'La productivité horaire rapporte la production au volume horaire total.'
      },
      {
        question: 'Que mesure la productivité marginale du travail ?',
        options: ['La production totale de l’entreprise', 'La variation de production due à une unité de travail supplémentaire', 'Le salaire minimum légal', 'Le coût des matières premières'],
        correctIndex: 1,
        explanation: 'PmL = ΔQ / ΔL.'
      },
      {
        question: 'Si une entreprise passe de 10 à 12 salariés et sa production de 500 à 600 unités, la productivité par tête :',
        options: ['Augmente', 'Reste constante (50 unités/salarié)', 'Diminue', 'Double'],
        correctIndex: 1,
        explanation: '500/10 = 50 et 600/12 = 50 : la productivité moyenne n’a pas changé.'
      },
      {
        question: 'Quel facteur améliore directement la qualité du capital humain et donc la productivité ?',
        options: ['La formation professionnelle et la santé', 'La hausse des impôts locaux', 'La réduction des machines', 'L’augmentation de l’absentéisme'],
        correctIndex: 0,
        explanation: 'Des travailleurs mieux formés et en bonne santé sont plus productifs.'
      }
    ],
    lexicon: [
      { term: 'Productivité', definition: 'Rapport entre la production obtenue et la quantité de facteurs utilisée pour l’obtenir.' },
      { term: 'Productivité marginale', definition: 'Supplément de production généré par l’ajout d’une unité supplémentaire de facteur.' },
      { term: 'Capital humain', definition: 'Ensemble des connaissances, qualifications et santé incorporées dans les travailleurs.' },
      { term: 'Rendements décroissants', definition: 'Baisse de la productivité marginale d’un facteur lorsqu’on l’augmente alors que l’autre reste fixe.' }
    ]
  },
  {
    id: '2nde-eco-14-facteur-capital',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Le facteur capital',
    subtitle: 'Approches libérale et marxiste du capital, capital fixe vs circulant, coefficient de capital et efficacité.',
    duration: '4 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comparer la conception libérale (facteur technique de production) et la conception marxiste (rapport social d’exploitation)',
      'Distinguer capital technique (fixe et circulant), capital financier et capital juridique',
      'Calculer le coefficient de capital, la productivité moyenne et l’efficacité marginale du capital'
    ],
    memo: [
      'Approche libérale : ensemble des biens durables servant à produire (machines, bâtiments). Approche marxiste : valeur qui s’approprie une plus-value (rapport social).',
      'Capital fixe (machines, locaux : > 1 an) vs Capital circulant (matières premières, énergie : détruits en 1 cycle).',
      'Coefficient de capital = Stock de capital (K) / Production (Y ou VA). Productivité moyenne du capital = Y / K.'
    ],
    sections: [
      {
        title: '1. Approches libérale et marxiste du capital',
        body: [
          'Dans l’approche libérale (classique et néoclassique), le capital est un facteur de production technique : tout bien déjà produit (machine, outil, bâtiment, logiciel) utilisé pour produire d’autres biens, et qui reçoit un revenu légitime (intérêt ou profit) en rémunération de l’épargne investie.',
          'Dans l’approche marxiste, une machine seule n’est pas du capital : le capital est avant tout un rapport social historique où les propriétaires des moyens de production achètent la force de travail des ouvriers pour dégager une plus-value (capital constant pour les machines/matières vs capital variable pour les salaires).'
        ],
        table: {
          headers: ['Indicateur du capital', 'Formule', 'Signification'],
          rows: [
            ['Productivité moyenne du capital', 'Y (ou VA) / K', 'Richesse créée par franc de capital engagé'],
            ['Coefficient moyen de capital', 'K / Y (inverse de la productivité)', 'Capital nécessaire pour produire 1 unité/franc'],
            ['Efficacité marginale du capital', 'ΔY / ΔK (ou rendement attendu)', 'Supplément de production par unité d’investissement']
          ]
        }
      },
      {
        title: '2. Capital fixe, capital circulant et investissement',
        body: [
          'En comptabilité et en économie technique, on sépare le capital fixe (biens durables utilisés pendant plusieurs cycles de production : tracteur, four, immeuble) du capital circulant (matières premières, énergie, stocks consommés en un seul cycle).',
          'L’investissement (FBCF) accroît ou renouvelle le stock de capital fixe : investissement de remplacement (remplacer une machine usée), de capacité (agrandir l’usine) ou de productivité (moderniser avec des machines plus performantes).'
        ]
      },
      {
        title: '3. Coefficient de capital et efficacité du capital',
        body: [
          'Si une entreprise utilise un stock de capital K = 60 millions FCFA pour créer une valeur ajoutée annuelle Y = 20 millions FCFA, le coefficient de capital vaut K / Y = 3 (il faut 3 FCFA de capital pour produire 1 FCFA de valeur ajoutée par an), et la productivité moyenne du capital vaut Y / K = 0,33.'
        ],
        callout: {
          type: 'info',
          title: 'Progrès technique et obsolescence',
          text: 'Une machine peut être remplacée avant d’être physiquement cassée parce qu’elle est dépassée techniquement par de nouveaux modèles : c’est l’obsolescence.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-14-1',
        title: 'Exercice 1 : Calculer coefficient et productivité du capital',
        prompt: 'Une usine dispose d’un capital fixe K = 120 millions FCFA et réalise une valeur ajoutée annuelle Y = 40 millions FCFA. Calculez la productivité moyenne du capital et le coefficient de capital.',
        solution: 'Productivité moyenne = Y / K = 40 / 120 = 0,333 (soit 33,3 %). Coefficient de capital = K / Y = 120 / 40 = 3.'
      },
      {
        id: 'ex-2nde-eco-14-2',
        title: 'Exercice 2 : Efficacité marginale',
        prompt: 'L’usine investit ΔK = 30 millions FCFA supplémentaires et sa VA annuelle augmente de ΔY = 15 millions FCFA. Calculez l’efficacité marginale de cet investissement.',
        solution: 'ΔY / ΔK = 15 / 30 = 0,5 (50 %). Cet investissement est plus efficace que le stock moyen existant (0,333).'
      },
      {
        id: 'ex-2nde-eco-14-3',
        title: 'Exercice 3 : Types d’investissement',
        prompt: 'Une entreprise remplace un vieux camion en panne par un camion identique. De quel type d’investissement s’agit-il ?',
        solution: 'D’un investissement de remplacement (ou de renouvellement).'
      }
    ],
    quiz: [
      {
        question: 'Comment calcule-t-on le coefficient moyen de capital ?',
        options: ['Y / K', 'K / Y', 'K × Y', 'K − Y'],
        correctIndex: 1,
        explanation: 'Le coefficient de capital rapporte le stock de capital K à la production Y.'
      },
      {
        question: 'Dans la terminologie de Karl Marx, comment appelle-t-on la part du capital consacrée aux salaires ?',
        options: ['Le capital fixe', 'Le capital variable', 'Le capital circulant', 'Le capital financier'],
        correctIndex: 1,
        explanation: 'Marx distingue capital constant (machines, matières) et capital variable (salaires, source de plus-value).'
      },
      {
        question: 'Lequel de ces éléments est un capital fixe pour un atelier de menuiserie ?',
        options: ['La colle et le vernis', 'La scie électrique circulaire', 'L’électricité mensuelle', 'Les planches de bois'],
        correctIndex: 1,
        explanation: 'La scie électrique sert durablement sur plusieurs cycles de production.'
      },
      {
        question: 'Quel type d’investissement vise à produire la même quantité avec moins de coûts ou de travail ?',
        options: ['Investissement de productivité (rationalisation)', 'Investissement de remplacement simple', 'Consommation intermédiaire', 'Désinvestissement'],
        correctIndex: 0,
        explanation: 'L’investissement de productivité modernise l’équipement pour gagner en efficacité.'
      }
    ],
    lexicon: [
      { term: 'Capital fixe', definition: 'Biens d’équipement durables utilisés pendant plus d’un cycle de production.' },
      { term: 'Capital circulant', definition: 'Biens intermédiaires consommés ou transformés au cours d’un seul cycle.' },
      { term: 'Coefficient de capital', definition: 'Rapport K / Y mesurant le capital nécessaire par unité de valeur ajoutée.' },
      { term: 'Obsolescence', definition: 'Dépréciation d’un équipement due au progrès technique plutôt qu’à l’usure physique.' }
    ]
  },
  {
    id: '2nde-eco-15-combinaison-facteurs',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'La combinaison des facteurs de production',
    subtitle: 'Complémentarité et substituabilité, isoquant, intensité capitalistique, isocoût et combinaison optimale.',
    duration: '6 h',
    difficulty: 'Avancé',
    objectives: [
      'Distinguer une combinaison de facteurs complémentaires d’une combinaison de facteurs substituables',
      'Tracer et interpréter une courbe d’isoquant et le Taux Marginal de Substitution Technique (TMST)',
      'Déterminer la combinaison optimale (tangence isoquant / droite d’isocoût) et calculer l’intensité capitalistique (K/L)'
    ],
    memo: [
      'Complémentaires : proportions fixes (1 chauffeur + 1 taxi). Substituables : on peut remplacer du travail L par du capital K pour un même Q.',
      'Isoquant : ensemble des couples (K, L) donnant le MÊME niveau de production Q.',
      'Isocoût : C = w·L + r·K. Combinaison optimale au coût minimal : tangence isoquant / isocoût (PmL / w = PmK / r).'
    ],
    sections: [
      {
        title: '1. Complémentarité, substituabilité et intensité capitalistique',
        body: [
          'Pour produire, l’entreprise combine du travail (L) et du capital (K). Les facteurs sont complémentaires lorsqu’ils doivent être associés dans des proportions fixes (ex. un chauffeur par camion). Ils sont substituables lorsqu’on peut obtenir la même production en utilisant plus de machines et moins de travailleurs, ou inversement (ex. récolte manuelle vs moissonneuse-batteuse).',
          'L’intensité capitalistique est le rapport K / L : une entreprise est dite capitalistique si K/L est élevé (raffinerie, cimenterie) et à forte intensité de main-d’œuvre si K/L est faible (couture artisanale, maraîchage).'
        ],
        table: {
          headers: ['Concept', 'Définition / Formule', 'Interprétation'],
          rows: [
            ['Intensité capitalistique', 'K / L', 'Quantité de capital par travailleur'],
            ['Isoquant', 'f(K, L) = Q_0 (constante)', 'Toutes les combinaisons (K, L) produisant Q_0'],
            ['Droite d’isocoût', 'C = w·L + r·K', 'Combinaisons (K, L) ayant le même coût total C'],
            ['Optimum du producteur', 'TMST = w / r <=> PmL / w = PmK / r', 'Tangence entre l’isoquant et l’isocoût le plus bas']
          ]
        }
      },
      {
        title: '2. L’isoquant et le TMST',
        body: [
          'Un isoquant (ou courbe d’isoproduit) relie toutes les combinaisons (K, L) permettant d’atteindre exactement la même production Q_0. Il est décroissant et convexe vers l’origine. Plus un isoquant est éloigné de l’origine, plus le volume produit est élevé.',
          'Le Taux Marginal de Substitution Technique (TMST = −ΔK / ΔL = PmL / PmK) indique de combien on peut réduire le capital K lorsqu’on ajoute un travailleur tout en gardant la production constante.'
        ]
      },
      {
        title: '3. Droite d’isocoût et combinaison optimale',
        body: [
          'Soit w le coût unitaire du travail (salaire) et r le coût unitaire du capital. Pour un budget C donné, la droite d’isocoût a pour équation C = w·L + r·K, soit K = (C/r) − (w/r)·L.',
          'Le producteur rationnel choisit la combinaison optimale au point de tangence entre l’isoquant visé et la droite d’isocoût la plus basse possible : à cet optimum, le rapport des productivités marginales égale le rapport des prix des facteurs (PmL / w = PmK / r).'
        ],
        callout: {
          type: 'tip',
          title: 'Choix économique selon le coût des facteurs',
          text: 'Dans un pays où la main-d’œuvre est abondante et peu coûteuse (w faible) et le capital cher (r élevé), la combinaison optimale privilégie une intensité capitalistique K/L modérée (plus d’emplois).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-15-1',
        title: 'Exercice 1 : Complémentaires ou substituables ?',
        prompt: 'Qualifiez les facteurs dans : 1) Un ordinateur et un opérateur de saisie — 2) Des ouvriers avec pelles ou une pelleteuse pour creuser une tranchée.',
        solution: '1) Complémentaires (1 pour 1). 2) Substituables (on peut remplacer plusieurs ouvriers par la machine).'
      },
      {
        id: 'ex-2nde-eco-15-2',
        title: 'Exercice 2 : Intensité capitalistique et isocoût',
        prompt: 'Une entreprise emploie L = 20 salariés (w = 150 000 FCFA) et K = 10 machines (r = 500 000 FCFA). Calculez l’intensité capitalistique et le coût total C.',
        solution: 'Intensité capitalistique K/L = 10 / 20 = 0,5 machine par salarié. Coût total C = 20×150 000 + 10×500 000 = 3 000 000 + 5 000 000 = 8 000 000 FCFA.'
      },
      {
        id: 'ex-2nde-eco-15-3',
        title: 'Exercice 3 : Condition d’optimalité',
        prompt: 'Si PmL = 60, w = 20, PmK = 100 et r = 50, l’entreprise est-elle à l’optimum ? Sinon, quel facteur doit-elle augmenter ?',
        solution: 'PmL / w = 60 / 20 = 3 ; PmK / r = 100 / 50 = 2. Comme 3 > 2, un franc dépensé en travail rapporte plus qu’en capital : elle doit utiliser davantage de travail et moins de capital.'
      }
    ],
    quiz: [
      {
        question: 'Que représente une courbe d’isoquant ?',
        options: ['Les combinaisons (K, L) ayant le même coût', 'Les combinaisons (K, L) donnant le même niveau de production', 'L’évolution du PIB dans le temps', 'Le taux de chômage'],
        correctIndex: 1,
        explanation: 'Iso-quant = même quantité produite.'
      },
      {
        question: 'Que mesure l’intensité capitalistique ?',
        options: ['Le rapport K / L (capital par travailleur)', 'Le salaire horaire w', 'La somme K + L', 'Le prix de vente du produit'],
        correctIndex: 0,
        explanation: 'L’intensité capitalistique est le ratio K / L.'
      },
      {
        question: 'Graphiquement, comment repère-t-on la combinaison optimale des facteurs pour produire Q_0 au moindre coût ?',
        options: ['À l’origine (0 ; 0)', 'Au point de tangence entre l’isoquant Q_0 et la droite d’isocoût la plus basse', 'Au sommet de l’axe vertical', 'Là où L = 0 toujours'],
        correctIndex: 1,
        explanation: 'La tangence assure que TMST = w / r au coût minimal.'
      },
      {
        question: 'Si w = 10, r = 20 et C = 200, quelle est l’équation de la droite d’isocoût ?',
        options: ['10·L + 20·K = 200', '20·L + 10·K = 200', 'L · K = 200', 'L + K = 200'],
        correctIndex: 0,
        explanation: 'C = w·L + r·K = 10·L + 20·K = 200.'
      }
    ],
    lexicon: [
      { term: 'Substituabilité', definition: 'Possibilité de remplacer un facteur de production par un autre pour maintenir la même production.' },
      { term: 'Isoquant', definition: 'Courbe regroupant toutes les combinaisons (K, L) générant un volume de production identique.' },
      { term: 'Isocoût', definition: 'Droite regroupant toutes les combinaisons (K, L) correspondant à une même dépense totale C.' },
      { term: 'Intensité capitalistique', definition: 'Rapport K / L mesurant la quantité de capital utilisée par unité de travail.' }
    ]
  }
];
