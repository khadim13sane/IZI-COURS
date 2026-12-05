export const LESSONS_1ERE_GEO_PART1 = [
  {
    id: '1ere-geo-01-inegalites-developpement',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 1,
    title: 'Les inégalités de développement dans le monde',
    subtitle: 'Nord/Sud, IDH, pays émergents et PMA',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Distinguer croissance économique (PIB/habitant) et développement humain (IDH)',
      'Classer les grands ensembles géoéconomiques (pays développés, émergents, en développement, PMA)',
      'Analyser les fractures territoriales à plusieurs échelles (mondiale, nationale, urbaine)'
    ],
    memo: ['Le développement ne se réduit pas au PIB par habitant : l’IDH (Indice de Développement Humain, de 0 à 1) combine espérance de vie, niveau d’éducation et revenu par habitant. Les pays du Sud sont très diversifiés entre géants émergents (BRICS) et PMA.'],
    sections: [
      {
        title: '1. Mesurer le développement : PIB vs IDH',
        paragraphs: ['Le Produit Intérieur Brut (PIB) mesure la richesse produite sur un territoire en un an, mais ignore sa répartition et le bien-être social. Créé par le PNUD (1990), l’IDH varie de 0 à 1 en intégrant santé (espérance de vie à la naissance), éducation (durée moyenne et attendue de scolarisation) et niveau de vie (RNB/hab. en PPA).'],
        table: {
          headers: ['Catégorie', 'Caractéristiques principales', 'Exemples'],
          rows: [
            ['Pays développés (Nord)', 'IDH très élevé (> 0,8), économie tertiarisée et innovante', 'États-Unis, France, Japon, Corée du Sud'],
            ['Pays émergents', 'Croissance rapide, industrialisation, intégration mondiale', 'Chine, Brésil, Inde, Afrique du Sud, Maroc'],
            ['Pays en développement intermédiaires', 'Progrès sociaux en cours, transition économique', 'Sénégal, Côte d’Ivoire, Ghana, Kenya'],
            ['PMA (Pays les Moins Avancés)', 'Faible revenu, vulnérabilité économique et climatique', 'Mali, Niger, Tchad, Haïti']
          ]
        }
      },
      {
        title: '2. Des inégalités emboîtées',
        paragraphs: ['La ligne Nord/Sud traditionnelle ne forme plus deux blocs homogènes : des pays du Sud connaissent une forte croissance (Chine, Inde) tandis que les écarts internes se creusent entre métropoles dynamiques (Dakar, Lagos, Nairobi) et périphéries rurales enclavées.'],
        callouts: [{
          type: 'tip',
          title: 'Seuil et lecture de l’IDH',
          body: 'Plus l’IDH est proche de 1, plus le développement humain est élevé : très élevé (>= 0,800), élevé (0,700-0,799), moyen (0,550-0,699), faible (< 0,550).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pourquoi deux pays ayant le même PIB par habitant peuvent-ils avoir des IDH très différents ?',
        solution: 'Parce que l’IDH dépend aussi de l’espérance de vie et de l’accès à l’éducation, qui reflètent la redistribution et la qualité des services publics.'
      },
      {
        title: 'Exercice',
        statement: 'Citez les trois dimensions mesurées par l’IDH du PNUD.',
        solution: 'La santé/longévité (espérance de vie), l’éducation/instruction et le niveau de vie (RNB par habitant en PPA).'
      },
      {
        title: 'Exercice',
        statement: 'Montrez que « le Sud » n’est plus un ensemble uniforme.',
        solution: 'Il regroupe à la fois des puissances industrielles émergentes (Chine, Brésil), des États pétroliers très riches (Qatar), des économies intermédiaires (Sénégal) et des PMA vulnérables.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’IDH (Indice de Développement Humain) est compris entre :',
        options: ['0 et 100 %', '0 et 1', '-1 et +1', '1 et 1000'],
        correctIndex: 1,
        explanation: 'C’est un indice composite compris entre 0 et 1.'
      },
      {
        title: 'Exercice',
        statement: 'Quel indicateur mesure uniquement la richesse produite sans intégrer santé ni éducation ?',
        options: ['L’IDH', 'Le PIB par habitant', 'L’indice de Gini', 'Le taux de scolarisation'],
        correctIndex: 1,
        explanation: 'Le PIB/habitant est un indicateur strictement monétaire.'
      },
      {
        title: 'Exercice',
        statement: 'L’acronyme PMA désigne :',
        options: [
          'Pays les Moins Avancés',
          'Produits Manufacturés Africains',
          'Pôles Mondiaux d’Affaires',
          'Pays à Monnaie Alignée'
        ],
        correctIndex: 0,
        explanation: 'Catégorie définie par l’ONU pour les pays cumulant faible revenu, faible capital humain et vulnérabilité.'
      },
      {
        title: 'Exercice',
        statement: 'Le coefficient de Gini mesure :',
        options: ['Les inégalités de revenus au sein d’une population', 'La densité urbaine', 'Le solde migratoire', 'La température moyenne'],
        correctIndex: 0,
        explanation: 'Plus le coefficient de Gini approche 1 (ou 100), plus les inégalités de revenus sont fortes.'
      }
    ],
    lexicon: [
      { term: 'IDH', definition: 'Indice de Développement Humain combinant espérance de vie, niveau d’instruction et revenu par habitant.' },
      { term: 'Pays émergent', definition: 'Pays en développement connaissant une industrialisation rapide et une montée en puissance dans le commerce mondial.' }
    ]
  },
  {
    id: '1ere-geo-02-groupes-langues-religions',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 2,
    title: 'Groupes humains, langues et religions dans le monde',
    subtitle: 'Diversité culturelle, grandes aires linguistiques et religieuses',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Comprendre l’unité biologique de l’espèce humaine et la notion de diversité culturelle',
      'Localiser les grandes familles linguistiques dans le monde et en Afrique',
      'Repérer la répartition mondiale des principales religions'
    ],
    memo: ['L’humanité est biologiquement une seule espèce, mais culturellement diverse par ses langues et ses religions. Les grandes religions (christianisme, islam, hindouisme, bouddhisme) et les langues véhiculaires façonnent des aires culturelles majeures.'],
    sections: [
      {
        title: '1. Diversité linguistique mondiale et africaine',
        paragraphs: ['La planète compte environ 7 000 langues vivantes, mais quelques langues dominent démographiquement ou internationalement : mandarin (premier en locuteurs natifs), anglais (langue véhiculaire mondiale), espagnol, hindi, arabe, français, portugais. L’Afrique concentre près du tiers des langues du monde (familles nigéro-congolaise dont le wolof, le pulaar, le swahili ; afro-asiatique ; nilo-saharienne ; khoïsan), où coexistent langues nationales et langues officielles héritées de la colonisation.'],
        table: {
          headers: ['Grande religion', 'Aire de concentration principale', 'Poids approximatif'],
          rows: [
            ['Christianisme', 'Europe, Amériques, Afrique subsaharienne, Océanie', 'Environ 31 % de la population mondiale'],
            ['Islam', 'Afrique du Nord, Afrique de l’Ouest/Sahel, Moyen-Orient, Asie du Sud et du Sud-Est (Indonésie)', 'Environ 25 %'],
            ['Hindouisme', 'Inde, Népal', 'Environ 15 %'],
            ['Bouddhisme', 'Asie de l’Est et du Sud-Est (Thaïlande, Japon, Sri Lanka)', 'Environ 7 %']
          ]
        }
      },
      {
        title: '2. Langues véhiculaires et pluralisme religieux',
        paragraphs: ['Une langue véhiculaire sert de moyen de communication entre peuples de langues maternelles différentes (ex. le wolof au Sénégal, le swahili en Afrique de l’Est, l’anglais dans le monde). Sur le plan religieux, de nombreux pays comme le Sénégal illustrent la coexistence pacifique entre religions monothéistes (islam confrérique, christianisme) et traditions africaines.'],
        callouts: [{
          type: 'note',
          title: 'Multilinguisme menacé',
          body: 'Selon l’UNESCO, près de la moitié des langues parlées aujourd’hui sont menacées d’extinction face à l’urbanisation et à l’uniformisation numérique.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Distinguez « langue officielle » et « langue véhiculaire » en prenant l’exemple du Sénégal.',
        solution: 'Le français est la langue officielle de l’administration, tandis que le wolof (parmi les langues nationales codifiées) joue un rôle majeur de langue véhiculaire dans tout le pays.'
      },
      {
        title: 'Exercice',
        statement: 'Citez le pays comptant la plus grande population musulmane au monde.',
        solution: 'L’Indonésie (en Asie du Sud-Est), suivie du Pakistan et de l’Inde.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi la notion scientifique de « races humaines » est-elle rejetée par la biologie moderne ?',
        solution: 'Parce que la génétique démontre l’unité de l’espèce Homo sapiens : les différences physiques superficielles ne correspondent à aucune sous-espèce.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle langue compte le plus grand nombre de locuteurs natifs dans le monde ?',
        options: ['L’anglais', 'Le chinois mandarin', 'Le français', 'L’arabe'],
        correctIndex: 1,
        explanation: 'Le mandarin dépasse 900 millions de locuteurs natifs, tandis que l’anglais domine comme langue seconde et internationale.'
      },
      {
        title: 'Exercice',
        statement: 'La famille linguistique majoritaire en Afrique subsaharienne (incluant wolof, pulaar, swahili, yoruba) est :',
        options: ['Nigéro-congolaise', 'Indo-européenne', 'Ouralienne', 'Sino-tibétaine'],
        correctIndex: 0,
        explanation: 'C’est la plus vaste famille linguistique d’Afrique par le nombre de langues et de locuteurs.'
      },
      {
        title: 'Exercice',
        statement: 'L’hindouisme se concentre très majoritairement :',
        options: ['En Amérique du Sud', 'En Inde et au Népal', 'En Afrique du Nord', 'En Europe occidentale'],
        correctIndex: 1,
        explanation: 'C’est une religion essentiellement ancrée dans le sous-continent indien.'
      },
      {
        title: 'Exercice',
        statement: 'On appelle « langue véhiculaire » :',
        options: [
          'Une langue parlée uniquement dans les transports',
          'Une langue commune servant aux échanges entre communautés de langues maternelles différentes',
          'Une langue morte',
          'Une langue sans écriture'
        ],
        correctIndex: 1,
        explanation: 'Le swahili, le wolof ou l’anglais remplissent cette fonction de communication intercommunautaire.'
      }
    ],
    lexicon: [
      { term: 'Aire culturelle', definition: 'Espace géographique partageant des traits linguistiques, religieux, historiques et sociaux communs.' },
      { term: 'Langue véhiculaire', definition: 'Langue utilisée comme outil d’échange entre populations de langues maternelles distinctes.' }
    ]
  },
  {
    id: '1ere-geo-03-migrations',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 3,
    title: 'Les migrations humaines',
    subtitle: 'Types de migrations, facteurs répulsifs/attractifs et enjeux',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Classer les migrations (internes/internationales, volontaires/forcées, définitives/temporaires)',
      'Analyser les grands foyers de départ et d’accueil dans le monde et en Afrique de l’Ouest',
      'Évaluer les impacts pour les pays de départ (transferts, fuite des cerveaux) et d’accueil'
    ],
    memo: ['Les migrations s’expliquent par des facteurs répulsifs (chômage, conflits, sécheresse) et attractifs (emplois, études, sécurité). La majorité des migrations africaines restent intra-africaines, et les transferts de la diaspora jouent un rôle économique majeur.'],
    sections: [
      {
        title: '1. Typologie et grands flux migratoires',
        paragraphs: ['On distingue les migrations internes (exode rural vers Dakar ou les zones minières) des migrations internationales. Contrairement aux idées reçues, plus de 60 % des migrants subsahariens se déplacent vers d’autres pays africains (Côte d’Ivoire, Ghana, Gabon, Afrique du Sud) dans le cadre de la libre circulation (CEDEAO) avant les flux vers l’Europe, l’Amérique du Nord ou le Golfe.'],
        table: {
          headers: ['Critère', 'Catégories', 'Exemples'],
          rows: [
            ['Motif', 'Économique, études, regroupement familial, forcée (réfugiés, climat)', 'Exode rural ; réfugiés de conflits sahéliens'],
            ['Impacts pays de départ', 'Positifs : transferts de fonds (remittances), baisse du chômage', 'Négatifs : fuite des cerveaux (médecins, ingénieurs), vieillissement local'],
            ['Impacts pays d’accueil', 'Main-d’œuvre jeune, dynamisme démographique et fiscal', 'Défis d’intégration et de gestion des frontières']
          ]
        }
      },
      {
        title: '2. Le rôle clé des diasporas',
        paragraphs: ['Au Sénégal, les transferts d’argent de la diaspora (Modou-Modou, cadres expatriés) représentent près de 10 % du PIB, dépassant souvent l’aide publique au développement : ils financent la consommation des familles, l’immobilier, l’éducation et des projets locaux (forages, centres de santé).'],
        callouts: [{
          type: 'note',
          title: 'Solde migratoire',
          body: 'Solde migratoire = Immigrés (entrées) - Émigrés (sorties). Il est positif dans les pays d’accueil (Europe, Amérique du Nord, Golfe) et souvent négatif dans les pays d’émigration nette.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Calculez le solde migratoire d’un pays enregistrant 120 000 entrées et 195 000 sorties en un an.',
        solution: '120 000 - 195 000 = -75 000 personnes (émigration nette).'
      },
      {
        title: 'Exercice',
        statement: 'Expliquez l’expression « fuite des cerveaux » (brain drain).',
        solution: 'Émigration durable de diplômés et professionnels hautement qualifiés (médecins, ingénieurs, informaticiens) vers des pays offrant de meilleurs salaires et conditions de travail.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi les migrations de jeunes Sénégalais vers d’autres pays africains sont-elles plus nombreuses que celles vers l’Europe ?',
        solution: 'Proximité géographique et culturelle, coûts de voyage moindres et facilités de circulation au sein de la CEDEAO.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle affirmation sur les migrations africaines est exacte ?',
        options: [
          'Tous les migrants africains vont en Europe',
          'La majorité des migrations africaines se fait à l’intérieur même du continent africain',
          'Il n’existe aucune migration interne',
          'La CEDEAO interdit la libre circulation'
        ],
        correctIndex: 1,
        explanation: 'Les migrations intra-régionales dominent largement en Afrique.'
      },
      {
        title: 'Exercice',
        statement: 'Le solde migratoire est positif lorsque :',
        options: [
          'Les naissances dépassent les décès',
          'Le nombre d’immigrés dépasse le nombre d’émigrés',
          'Le PIB baisse',
          'Les exportations augmentent'
        ],
        correctIndex: 1,
        explanation: 'Un solde migratoire positif signifie un gain net de population par les migrations.'
      },
      {
        title: 'Exercice',
        statement: 'Une personne contrainte de fuir son pays par crainte de persécutions ou de guerre est juridiquement :',
        options: ['Un touriste', 'Un réfugié', 'Un expatrié fiscal', 'Un navétane'],
        correctIndex: 1,
        explanation: 'Le statut de réfugié est protégé par la Convention de Genève de 1951 (HCR).'
      },
      {
        title: 'Exercice',
        statement: 'Pour le pays d’origine, un effet positif majeur de l’émigration est :',
        options: [
          'Les transferts financiers de la diaspora vers les familles et les villages',
          'La perte de tous les médecins',
          'La hausse immédiate de la mortalité',
          'La fermeture des banques'
        ],
        correctIndex: 0,
        explanation: 'Ces transferts soutiennent directement le niveau de vie et les investissements locaux.'
      }
    ],
    lexicon: [
      { term: 'Solde migratoire', definition: 'Différence entre le nombre d’entrées (immigrations) et de sorties (émigrations) sur un territoire.' },
      { term: 'Diaspora', definition: 'Communauté d’un peuple ou d’une nation dispersée hors de son pays d’origine mais gardant des liens avec lui.' }
    ]
  },
  {
    id: '1ere-geo-04-structures-transition-demographique',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 4,
    title: 'Structures démographiques et transition démographique',
    subtitle: 'Natalité, mortalité, accroissement naturel et vieillissement',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer les principaux taux démographiques (natalité, mortalité, accroissement naturel)',
      'Expliquer les phases du modèle de la transition démographique',
      'Comparer la situation démographique de l’Afrique (dividende) et de l’Europe/Asie de l’Est (vieillissement)'
    ],
    memo: ['Taux d’accroissement naturel (TAN) = Taux de natalité - Taux de mortalité. La transition démographique décrit le passage d’un régime traditionnel (natalité et mortalité élevées) à un régime moderne (natalité et mortalité faibles).'],
    sections: [
      {
        title: '1. Indicateurs démographiques clés',
        paragraphs: ['Le taux de natalité (‰) rapporte les naissances annuelles à la population totale pour 1 000 habitants ; le taux de mortalité (‰) fait de même pour les décès. L’Indice Synthétique de Fécondité (ISF) mesure le nombre moyen d’enfants par femme (seuil de renouvellement des générations = 2,1 enfants/femme dans les pays à faible mortalité).'],
        table: {
          headers: ['Phase de la transition', 'Natalité', 'Mortalité', 'Accroissement naturel'],
          rows: [
            ['Régime pré-transitionnel', 'Très élevée (~40 ‰)', 'Très élevée (~35-40 ‰)', 'Faible et irrégulier'],
            ['Phase 1 : baisse de la mortalité', 'Élevée', 'En baisse rapide (hygiène, vaccins)', 'Forte explosion démographique'],
            ['Phase 2 : baisse de la natalité', 'En baisse (urbanisation, scolarisation des filles)', 'Faible', 'Ralentissement progressif (cas actuel du Sénégal)'],
            ['Régime post-transitionnel', 'Faible (~8-12 ‰)', 'Faible (~8-11 ‰)', 'Très faible, nul ou négatif (vieillissement)']
          ]
        }
      },
      {
        title: '2. Vieillissement au Nord vs Dividende démographique en Afrique',
        paragraphs: ['L’Europe, le Japon et déjà la Chine vieillissent rapidement (baisse des actifs, financement difficile des retraites). À l’inverse, l’Afrique subsaharienne a une population très jeune (plus de 60 % ont moins de 25 ans). Si elle investit dans l’éducation, la santé et l’emploi des jeunes, la baisse progressive de la fécondité peut créer un « dividende démographique » (ratio favorable d’actifs par personne à charge).'],
        callouts: [{
          type: 'tip',
          title: 'Attention aux unités (‰ vs %)',
          body: 'Les taux de natalité et mortalité s’expriment pour 1 000 habitants (‰). Un TAN de 25 ‰ équivaut à 2,5 % par an.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un pays a un taux de natalité de 32 ‰ et un taux de mortalité de 6 ‰. Calculez le taux d’accroissement naturel en ‰ et en %.',
        solution: 'TAN = 32 - 6 = 26 ‰, soit 2,6 % par an.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux facteurs sociaux qui accélèrent la baisse de la fécondité dans la phase 2 de la transition.',
        solution: 'La scolarisation prolongée et l’accès à l’emploi des femmes, l’urbanisation et la baisse de la mortalité infantile.'
      },
      {
        title: 'Exercice',
        statement: 'À quelle condition la jeunesse de la population africaine devient-elle un « dividende démographique » ?',
        solution: 'Si l’État et l’économie fournissent éducation de qualité, formation professionnelle et emplois productifs à cette jeunesse.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Lors de la première phase de la transition démographique, la croissance rapide de la population s’explique par :',
        options: [
          'La hausse brutale de la mortalité',
          'La baisse rapide de la mortalité alors que la natalité reste élevée',
          'L’arrêt des naissances',
          'L’immigration uniquement'
        ],
        correctIndex: 1,
        explanation: 'L’écart entre natalité élevée et mortalité en recul génère un fort accroissement naturel.'
      },
      {
        title: 'Exercice',
        statement: 'Le seuil de renouvellement des générations dans un pays à faible mortalité est d’environ :',
        options: ['1,0 enfant par femme', '2,1 enfants par femme', '4,5 enfants par femme', '6,0 enfants par femme'],
        correctIndex: 1,
        explanation: 'Il faut un peu plus de 2 enfants par femme pour remplacer les deux parents.'
      },
      {
        title: 'Exercice',
        statement: 'Un taux d’accroissement naturel de 20 ‰ correspond à :',
        options: ['20 %', '2 %', '0,2 %', '200 %'],
        correctIndex: 1,
        explanation: '20 / 1 000 = 2 / 100 = 2 %.'
      },
      {
        title: 'Exercice',
        statement: 'Quel défi majeur touche le Japon et de nombreux pays européens en régime post-transitionnel ?',
        options: [
          'L’explosion des naissances',
          'Le vieillissement démographique et la baisse de la population active',
          'Un ISF supérieur à 6',
          'L’absence d’écoles'
        ],
        correctIndex: 1,
        explanation: 'La part des plus de 65 ans augmente fortement face à une base jeune étroite.'
      }
    ],
    lexicon: [
      { term: 'Transition démographique', definition: 'Passage d’un régime de forte natalité/mortalité à un régime de faible natalité/mortalité.' },
      { term: 'Dividende démographique', definition: 'Potentiel de croissance économique lorsque la part de la population en âge de travailler dépasse celle des personnes dépendantes.' }
    ]
  },
  {
    id: '1ere-geo-05-tp-pyramides-diagrammes',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 5,
    title: 'TP : Pyramides des âges et diagrammes triangulaires',
    subtitle: 'Construire et interpréter les graphiques de structure démographique',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Identifier les trois grands profils de pyramides des âges (parasol, ogive, urne/as de pique)',
      'Repérer les accidents démographiques (guerres, baby-boom, migrations) sur une pyramide',
      'Lire et placer un point sur un diagramme triangulaire (jeunes, adultes, âgés)'
    ],
    memo: ['La pyramide des âges croise sexe (hommes à gauche, femmes à droite) et classes d’âge (verticalement). Une base large indique une population jeune et une forte natalité ; un sommet élargi indique un vieillissement.'],
    sections: [
      {
        title: '1. Lire une pyramide des âges',
        paragraphs: ['En abscisse figurent les effectifs ou pourcentages (hommes à gauche, femmes à droite) et en ordonnée les tranches d’âge de 5 en 5 ans (0-4, 5-9..., jusqu’à 80+). Les encoches creuses révèlent des déficits de naissances (guerres, famines) ou des départs migratoires ; les renflements montrent un baby-boom ou une forte immigration d’actifs.'],
        table: {
          headers: ['Forme de pyramide', 'Structure démographique', 'Exemple type'],
          rows: [
            ['Triangulaire / Parasol (base large, sommet effilé)', 'Population très jeune, forte natalité, espérance de vie plus courte', 'Niger, Mali, Sénégal (jeunesse majoritaire)'],
            ['En ogive / cloche', 'Baisse de la natalité, forte proportion d’adultes actifs', 'Brésil, Maroc, Turquie'],
            ['En urne / as de pique (base rétrécie, sommet large)', 'Très faible natalité, population vieillissante', 'Japon, Allemagne, Italie']
          ]
        }
      },
      {
        title: '2. Le diagramme triangulaire (ternaire)',
        paragraphs: ['Un diagramme triangulaire représente simultanément trois parts dont la somme fait 100 % : jeunes (0-14 ans), adultes (15-64 ans) et personnes âgées (65 ans et +). Chaque côté du triangle porte une graduation de 0 à 100 % ; pour lire un point, on suit la parallèle à la ligne de base du 0 % de chaque axe.'],
        callouts: [{
          type: 'tip',
          title: 'Vérification rapide sur triangle',
          body: 'La somme des trois coordonnées lues pour n’importe quel pays sur un diagramme triangulaire doit toujours être égale à 100 %.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un pays compte 42 % de 0-14 ans, 54 % de 15-64 ans et 4 % de 65 ans et +. Quelle forme aura sa pyramide des âges ?',
        solution: 'Une forme triangulaire à base très large et sommet effilé (population très jeune).'
      },
      {
        title: 'Exercice',
        statement: 'Sur la pyramide d’une ville minière ou pétrolière du Golfe, on observe un énorme renflement côté masculin entre 20 et 45 ans. Comment l’expliquer ?',
        solution: 'Par une forte immigration de travailleurs masculins jeunes.'
      },
      {
        title: 'Exercice',
        statement: 'Vérifiez si le triplet (20 %, 65 %, 15 %) peut être placé sur un diagramme triangulaire.',
        solution: 'Oui, car 20 + 65 + 15 = 100 %.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Une pyramide des âges en forme d’urne (base étroite, milieu et sommet larges) caractérise :',
        options: [
          'Un pays à très forte natalité',
          'Un pays vieillissant à faible natalité',
          'Un pays en explosion démographique',
          'Une erreur de graphique'
        ],
        correctIndex: 1,
        explanation: 'Les générations récentes sont moins nombreuses que les générations adultes et âgées.'
      },
      {
        title: 'Exercice',
        statement: 'Par convention, sur une pyramide des âges, on place :',
        options: [
          'Les hommes à gauche et les femmes à droite',
          'Les âges en abscisse horizontale',
          'Les plus de 80 ans en bas',
          'Uniquement les actifs'
        ],
        correctIndex: 0,
        explanation: 'Les classes d’âge montent verticalement de 0 an en bas vers les plus âgés en haut.'
      },
      {
        title: 'Exercice',
        statement: 'Sur un diagramme triangulaire de la population, les trois variables représentées totalisent toujours :',
        options: ['50 %', '100 %', '180°', '360°'],
        correctIndex: 1,
        explanation: 'Jeunes + Adultes + Âgés = 100 % de la population.'
      },
      {
        title: 'Exercice',
        statement: 'Une profonde encoche horizontale sur les deux côtés d’une pyramide correspond généralement à :',
        options: [
          'Un déficit de naissances dû à une guerre ou crise grave',
          'Une hausse soudaine de la natalité',
          'Une espérance de vie de 120 ans',
          'Un excédent commercial'
        ],
        correctIndex: 0,
        explanation: 'On parle de « classes creuses ».'
      }
    ],
    lexicon: [
      { term: 'Classes creuses', definition: 'Générations nettement moins nombreuses sur une pyramide à la suite d’une guerre, famine ou épidémie.' },
      { term: 'Diagramme triangulaire', definition: 'Graphique à trois axes permettant de situer un ensemble réparti en trois composantes totalisant 100 %.' }
    ]
  },
  {
    id: '1ere-geo-06-repartition-population',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 6,
    title: 'La répartition inégale de la population mondiale',
    subtitle: 'Grands foyers de peuplement, déserts humains et facteurs explicatifs',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Localiser les trois grands foyers primaires et les foyers secondaires de peuplement',
      'Identifier les grands vides humains (déserts chauds, froids, hautes montagnes, forêts denses)',
      'Expliquer cette répartition par l’interaction de facteurs naturels, historiques et économiques'
    ],
    memo: ['Plus de la moitié de l’humanité vit sur moins de 10 % des terres émergées, concentrée dans trois foyers majeurs : Asie de l’Est, Asie du Sud et Europe, ainsi que des foyers secondaires (Golfe de Guinée, Nord-Est américain).'],
    sections: [
      {
        title: '1. Foyers de peuplement et déserts humains',
        paragraphs: ['Trois foyers primaires rassemblent plus de 55 % de la population mondiale : l’Asie de l’Est (Chine orientale, Japon, Corée), l’Asie du Sud (Inde, Bangladesh, Pakistan) et l’Europe. S’y ajoutent des foyers secondaires dynamiques : Asie du Sud-Est (Java), Golfe de Guinée et vallée du Nil en Afrique, Nord-Est des États-Unis, littoral brésilien. À l’inverse, Sahara, Amazonie, Sibérie, Groenland et Himalaya restent très peu peuplés.'],
        table: {
          headers: ['Catégorie d’espace', 'Régions clés', 'Facteurs explicatifs majeurs'],
          rows: [
            ['Foyers primaires', 'Asie de l’Est, Asie du Sud, Europe', 'Ancienneté des civilisations agricoles (riziculture, blé), plaines fertiles, industrialisation'],
            ['Foyers secondaires', 'Golfe de Guinée, vallée du Nil, Java, Mégalopolis US', 'Littoraux ouverts, vallées fluviales, métropolisation'],
            ['Vides humains', 'Sahara, Arctique, Amazonie, hauts plateaux tibétains', 'Aridité, froid extrême, forêts denses, pentes et hypoxie']
          ]
        }
      },
      {
        title: '2. Pas de déterminisme naturel absolu',
        paragraphs: ['Les contraintes climatiques expliquent certains vides, mais la répartition humaine dépend surtout de l’histoire et des techniques : l’irrigation permet au delta du Nil d’atteindre plus de 1 000 hab./km² en plein désert, tandis que des littoraux et métropoles concentrent aujourd’hui l’essentiel de la croissance démographique (littoralisation, comme l’axe Dakar-Mbour-Thiès au Sénégal).'],
        callouts: [{
          type: 'note',
          title: 'Littoralisation',
          body: 'Environ 60 % de la population mondiale vit à moins de 100 km des côtes ou des grands axes fluviaux.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Citez les trois grands foyers primaires de peuplement de la planète.',
        solution: 'L’Asie de l’Est, l’Asie du Sud et l’Europe.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi la densité du Sénégal occidental (Dakar, Thiès, Diourbel) est-elle bien supérieure à celle du Sénégal oriental (Tambacounda, Kédougou) ?',
        solution: 'Histoire arachidière et ferroviaire, façade maritime atlantique, concentration des services, emplois et infrastructures autour de Dakar.'
      },
      {
        title: 'Exercice',
        statement: 'Montrez à l’aide d’un exemple que la nature n’impose pas à elle seule la densité humaine.',
        solution: 'La vallée et le delta du Nil en Égypte sont extrêmement peuplés malgré le climat désertique grâce à la maîtrise millénaire de l’irrigation.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel continent rassemble à lui seul près de 60 % de la population mondiale ?',
        options: ['L’Europe', 'L’Asie', 'L’Amérique du Sud', 'L’Océanie'],
        correctIndex: 1,
        explanation: 'L’Asie abrite les deux géants démographiques (Inde et Chine) et l’Indonésie.'
      },
      {
        title: 'Exercice',
        statement: 'En Afrique subsaharienne, l’un des principaux foyers secondaires de peuplement se situe :',
        options: [
          'Au cœur du désert du Sahara',
          'Autour du Golfe de Guinée (Nigeria, Bénin, Ghana, Côte d’Ivoire) et des Grands Lacs',
          'En Antarctique',
          'Dans le désert du Kalahari'
        ],
        correctIndex: 1,
        explanation: 'Le Nigeria dépasse 220 millions d’habitants.'
      },
      {
        title: 'Exercice',
        statement: 'La littoralisation désigne :',
        options: [
          'L’abandon des côtes vers les montagnes',
          'La concentration croissante des populations et des activités sur les zones côtières',
          'La fonte des glaciers',
          'L’exode vers les déserts'
        ],
        correctIndex: 1,
        explanation: 'Les ports et métropoles littorales attirent hommes et investissements.'
      },
      {
        title: 'Exercice',
        statement: 'La répartition de la population mondiale s’explique par :',
        options: [
          'Uniquement l’altitude',
          'La combinaison de facteurs naturels, historiques, agricoles et économiques',
          'Uniquement le hasard',
          'La seule latitude'
        ],
        correctIndex: 1,
        explanation: 'Il n’y a pas de déterminisme naturel strict.'
      }
    ],
    lexicon: [
      { term: 'Foyer de peuplement', definition: 'Région de très forte concentration humaine s’étendant sur de vastes espaces.' },
      { term: 'Littoralisation', definition: 'Concentration progressive des habitants et activités économiques sur les façades maritimes.' }
    ]
  },
  {
    id: '1ere-geo-07-tp-densites',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 7,
    title: 'TP : Calcul et cartographie des densités',
    subtitle: 'Calculer la densité, discrétiser et réaliser une carte choroplèthe',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Calculer avec précision la densité de population (hab./km²)',
      'Comprendre les limites d’une densité moyenne (effets d’échelle)',
      'Construire une légende graduée pour une carte par plages (choroplèthe)'
    ],
    memo: ['Densité (hab./km²) = Population totale / Superficie (en km²). Une carte des densités utilise des classes ordonnées (discrétisation) et un dégradé de couleurs du clair (faibles densités) au foncé (fortes densités).'],
    sections: [
      {
        title: '1. Calculer et nuancer la densité',
        paragraphs: ['La densité brute rapporte le nombre d’habitants à la superficie totale du territoire. Exemple : un pays de 18 000 000 habitants sur 196 722 km² (ordre de grandeur du Sénégal) a une densité moyenne d’environ 91,5 hab./km². Mais cette moyenne masque de forts contrastes entre Dakar (> 5 000 hab./km²) et Kédougou (< 15 hab./km²).'],
        table: {
          headers: ['Étape cartographique', 'Règle graphique à respecter'],
          rows: [
            ['1. Calculer les densités', 'Diviser Population par Superficie (km²) et arrondir proprement'],
            ['2. Créer 4 à 5 classes', 'Bornes continues sans chevauchement (ex. < 25 ; 25-50 ; 50-100 ; > 100)'],
            ['3. Choisir le dégradé', 'Couleur unique du plus clair (faible) au plus foncé (fort), jamais de couleurs arc-en-ciel désordonnées'],
            ['4. Habiller la carte', 'Titre, légende hiérarchisée, orientation (Nord), échelle et source']
          ]
        }
      },
      {
        title: '2. Densité rurale et densité physiologique',
        paragraphs: ['Dans les pays agricoles ou arides, on utilise parfois la densité physiologique : Population totale / Superficie des terres cultivables, qui mesure mieux la pression réelle sur les ressources agricoles (ex. Égypte).'],
        callouts: [{
          type: 'warning',
          title: 'Règle des cartes choroplèthes',
          body: 'Les hachures ou aplats de couleurs représentent des ratios (densités, %), jamais des effectifs bruts (qui se représentent par des cercles proportionnels).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Une région compte 840 000 habitants sur une superficie de 12 000 km². Calculez sa densité.',
        solution: '840 000 / 12 000 = 70 hab./km².'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi ne faut-il pas représenter la population totale (en millions) d’une région par des aplats de couleur ?',
        solution: 'Parce que la surface colorée trompe l’œil : une grande région peu peuplée paraît visuellement plus importante. Les effectifs bruts exigent des figurés proportionnels (cercles).'
      },
      {
        title: 'Exercice',
        statement: 'Quel défaut comporte cette légende de classes : 0-20 / 20-50 / 60-100 / > 100 ?',
        solution: 'Il manque l’intervalle 50-60 (discontinuité des bornes).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La formule de la densité de population est :',
        options: [
          'Superficie / Population',
          'Population totale / Superficie (en km²)',
          'Naissances - Décès',
          'Population urbaine × 100'
        ],
        correctIndex: 1,
        explanation: 'Elle s’exprime en habitants par kilomètre carré (hab./km²).'
      },
      {
        title: 'Exercice',
        statement: 'Sur une carte des densités, la règle visuelle des couleurs impose :',
        options: [
          'Des teintes claires pour les faibles densités et foncées pour les fortes densités',
          'Du bleu pour les zones très peuplées et du rouge pour les déserts',
          'Des couleurs aléatoires sans ordre',
          'L’absence de légende'
        ],
        correctIndex: 0,
        explanation: 'La valeur (clarté) traduit visuellement l’intensité croissante du phénomène.'
      },
      {
        title: 'Exercice',
        statement: 'Une région de 500 000 habitants sur 2 500 km² a une densité de :',
        options: ['20 hab./km²', '200 hab./km²', '50 hab./km²', '1 250 hab./km²'],
        correctIndex: 1,
        explanation: '500 000 / 2 500 = 200 hab./km².'
      },
      {
        title: 'Exercice',
        statement: 'La densité physiologique rapporte la population totale à :',
        options: [
          'La longueur des routes',
          'La superficie des terres cultivables',
          'La surface des océans',
          'La population de la capitale'
        ],
        correctIndex: 1,
        explanation: 'Elle est très utile pour évaluer la pression foncière dans les pays désertiques ou montagneux.'
      }
    ],
    lexicon: [
      { term: 'Densité de population', definition: 'Nombre moyen d’habitants vivant par unité de surface (hab./km²).' },
      { term: 'Discrétisation', definition: 'Découpage d’une série statistique en classes homogènes pour la cartographie.' }
    ]
  },
  {
    id: '1ere-geo-08-milieu-rural-tropical-traditionnel',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 8,
    title: 'Le milieu rural tropical traditionnel',
    subtitle: 'Cultures vivrières, itinérance sur brûlis, riziculture et pastoralisme',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Caractériser l’agriculture vivrière traditionnelle (outillage manuel, dépendance pluviométrique)',
      'Distinguer culture itinérante sur brûlis, culture sous pluie sédentaire et riziculture inondée',
      'Expliquer le fonctionnement du pastoralisme nomade et transhumant'
    ],
    memo: ['Les campagnes tropicales traditionnelles privilégient l’autoconsommation vivrière (mil, sorgho, maïs, manioc, riz), avec une forte adaptation aux contraintes climatiques (hivernage, saison sèche) et des techniques extensives ou intensives en travail (riziculture asiatique).'],
    sections: [
      {
        title: '1. Systèmes agraires vivriers du monde tropical',
        paragraphs: ['L’agriculture traditionnelle répond d’abord aux besoins alimentaires de la famille (autosubsistance). En zone forestière humide (Afrique centrale, Amazonie), la culture itinérante sur brûlis défriche une parcelle puis la laisse en longue jachère pour régénérer les sols. En savane soudano-sahélienne (Sénégal, Mali), la culture sous pluie associe céréales (mil, sorgho) et légumineuses (niébé) autour d’un parc arboré (kadd / Faidherbia albida) fertilisé par le bétail.'],
        table: {
          headers: ['Système traditionnel', 'Zone climatique', 'Cultures & techniques'],
          rows: [
            ['Culture sur brûlis (itinérante)', 'Forêt équatoriale / humide', 'Manioc, igname, banane plantain ; houe, longue jachère'],
            ['Agriculture sèche / sous pluie', 'Savane / Sahel (hivernage)', 'Mil, sorgho, maïs, niébé ; jachère courte, association élevage'],
            ['Riziculture inondée', 'Asie des moussons, Casamance, vallées', 'Riz repiqué en casiers irrigués ; très forte densité humaine'],
            ['Pastoralisme (nomadisme / transhumance)', 'Steppes et zones sahéliennes (Ferlo)', 'Bovins, ovins, camelins ; mobilité saisonnière selon eau et pâturages']
          ]
        }
      },
      {
        title: '2. Fragilités de l’agriculture traditionnelle',
        paragraphs: ['Avec la croissance démographique, la durée des jachères raccourcit, entraînant l’appauvrissement des sols. La dépendance aux pluies irrégulières (sécheresses sahéliennes) expose les paysans à la soudure difficile avant les récoltes.'],
        callouts: [{
          type: 'note',
          title: 'La riziculture asiatique',
          body: 'Contrairement au brûlis extensif, la riziculture inondée d’Asie obtient jusqu’à 2 ou 3 récoltes par an grâce à une maîtrise millénaire de l’eau et à une main-d’œuvre abondante.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quel rôle écologique joue l’arbre « kadd » (Faidherbia albida) dans les terroirs sérères du Sénégal ?',
        solution: 'Il perd ses feuilles pendant la saison des pluies (n’ombrageant pas les cultures), enrichit le sol en azote et fournit du fourrage en saison sèche.'
      },
      {
        title: 'Exercice',
        statement: 'Distinguez nomadisme et transhumance pastorale.',
        solution: 'Le nomadisme déplace tout le groupe sans résidence fixe permanente, alors que la transhumance déplace saisonnièrement les troupeaux (et bergers) entre deux zones complémentaires depuis un terroir d’attache.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi le raccourcissement des jachères menace-t-il les rendements ?',
        solution: 'Le sol n’a plus assez de temps pour reconstituer naturellement sa fertilité organique.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Une agriculture « vivrière » est destinée prioritairement à :',
        options: [
          'L’exportation vers l’Europe',
          'L’alimentation directe du producteur et de sa famille (autoconsommation)',
          'La production de biocarburants',
          'L’élevage industriel'
        ],
        correctIndex: 1,
        explanation: 'Elle s’oppose à l’agriculture commerciale ou d’exportation.'
      },
      {
        title: 'Exercice',
        statement: 'Dans le système de culture itinérante sur brûlis, la fertilité du sol est restaurée par :',
        options: ['Les engrais chimiques de synthèse', 'Une longue jachère forestière', 'Des tracteurs lourds', 'L’irrigation souterraine'],
        correctIndex: 1,
        explanation: 'La parcelle est abandonnée plusieurs années après 2 à 3 ans de culture.'
      },
      {
        title: 'Exercice',
        statement: 'Au Sénégal, la région du Ferlo est emblématique :',
        options: ['De la riziculture de montagne', 'Du pastoralisme sylvopastoral', 'Des plantations de cacao', 'De la pêche en haute mer'],
        correctIndex: 1,
        explanation: 'Les éleveurs peuls y pratiquent la transhumance autour des forages et mares.'
      },
      {
        title: 'Exercice',
        statement: 'La période critique précédant les nouvelles récoltes, lorsque les greniers s’épuisent, s’appelle :',
        options: ['La soudure', 'La jachère', 'La mousson', 'L’assolement'],
        correctIndex: 0,
        explanation: 'La période de soudure (juillet-septembre au Sahel) est la plus vulnérable sur le plan alimentaire.'
      }
    ],
    lexicon: [
      { term: 'Jachère', definition: 'Terre laissée temporairement au repos sans culture pour lui permettre de retrouver sa fertilité naturelle.' },
      { term: 'Transhumance', definition: 'Déplacement saisonnier des troupeaux vers des pâturages et points d’eau disponibles.' }
    ]
  },
  {
    id: '1ere-geo-09-agriculture-commerciale-tropicale',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 9,
    title: 'L’agriculture commerciale dans le monde tropical',
    subtitle: 'Cultures de rente, plantations et intégration aux marchés mondiaux',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer grandes plantations capitalistes et petites exploitations paysannes commerciales',
      'Localiser les grandes cultures d’exportation (café, cacao, coton, arachide, palmier à huile, hévéa)',
      'Analyser la vulnérabilité économique et écologique de la spécialisation d’exportation'
    ],
    memo: ['Héritée souvent de la période coloniale, l’agriculture commerciale tropicale fournit café, cacao, coton, arachide, banane ou huile de palme au marché mondial, mais expose les pays producteurs à la volatilité des cours.'],
    sections: [
      {
        title: '1. Deux modèles d’agriculture commerciale tropicale',
        paragraphs: ['L’agriculture de plantation (banane, ananas, canne à sucre, hévéa, palmier à huile) mobilise de vastes domaines souvent contrôlés par des firmes agro-industrielles (Amérique centrale, Asie du Sud-Est, côtes africaines), avec main-d’œuvre salariée et monoculture scientifique. Parallèlement, l’agriculture paysanne de rente repose sur de petites exploitations familiales produisant du cacao (Côte d’Ivoire, Ghana), du coton (Mali, Burkina Faso) ou de l’arachide (Sénégal).'],
        table: {
          headers: ['Culture tropicale', 'Grands pays producteurs', 'Modèle dominant'],
          rows: [
            ['Cacao', 'Côte d’Ivoire, Ghana, Indonésie', 'Petites plantations familiales'],
            ['Café', 'Brésil, Vietnam, Colombie, Éthiopie', 'Mixte (grandes fazendas et petits planteurs)'],
            ['Palmier à huile', 'Indonésie, Malaisie, Nigeria', 'Grandes plantations agro-industrielles'],
            ['Arachide / Coton', 'Sénégal, Mali, Burkina Faso, Inde', 'Exploitations familiales paysannes']
          ]
        }
      },
      {
        title: '2. Enjeux économiques et environnementaux',
        paragraphs: ['Les cultures de rente procurent des devises et des recettes fiscales, mais la spécialisation excessive rend les économies vulnérables aux chutes des cours mondiaux (détérioration des termes de l’échange), concurrence parfois les terres vivrières et accélère la déforestation (huile de palme en Indonésie, cacao en Afrique de l’Ouest).'],
        callouts: [{
          type: 'warning',
          title: 'Transformation locale',
          body: 'Exporter des matières premières brutes (fèves de cacao, coton fibre, arachide coque) laisse l’essentiel de la valeur ajoutée aux pays transformateurs du Nord ou émergents.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Comparez la plantation agro-industrielle et l’agriculture paysanne de rente (taille, capital, main-d’œuvre).',
        solution: 'Plantation : très vaste surface, capitaux importants souvent étrangers, main-d’œuvre salariée, forte mécanisation/intrants. Paysanne de rente : petites parcelles familiales, faible capital, travail familial.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi les pays producteurs de cacao cherchent-ils aujourd’hui à broyer et transformer davantage leurs fèves sur place ?',
        solution: 'Pour capter une plus grande part de la valeur ajoutée (beurre, pâte, chocolat) et créer des emplois industriels locaux.'
      },
      {
        title: 'Exercice',
        statement: 'Quel risque environnemental majeur pose l’extension rapide des palmeraies en Asie du Sud-Est ?',
        solution: 'La déforestation massive des forêts tropicales primaires et la perte de biodiversité.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel pays est le premier producteur mondial de cacao ?',
        options: ['Le Brésil', 'La Côte d’Ivoire', 'Le Sénégal', 'La Thaïlande'],
        correctIndex: 1,
        explanation: 'La Côte d’Ivoire et le Ghana assurent ensemble plus de la moitié de la production mondiale de cacao.'
      },
      {
        title: 'Exercice',
        statement: 'On appelle « culture de rente » une production agricole :',
        options: [
          'Destinée exclusivement à nourrir la famille du paysan',
          'Destinée à la vente sur les marchés nationaux ou à l’exportation pour obtenir un revenu monétaire',
          'Interdite à l’exportation',
          'Cultivée uniquement en serre polaire'
        ],
        correctIndex: 1,
        explanation: 'Elle génère des revenus monétaires et des devises (café, coton, arachide...).'
      },
      {
        title: 'Exercice',
        statement: 'La principale fragilité économique des pays dépendants d’une seule culture d’exportation est :',
        options: [
          'La stabilité absolue des prix',
          'La vulnérabilité aux fluctuations des cours mondiaux et aux aléas climatiques',
          'L’excès de transformation industrielle',
          'L’absence de terres'
        ],
        correctIndex: 1,
        explanation: 'Une baisse des cours sur les bourses mondiales réduit brutalement les recettes du pays.'
      },
      {
        title: 'Exercice',
        statement: 'L’extension des grandes plantations de palmier à huile est particulièrement forte en :',
        options: ['Indonésie et Malaisie', 'Norvège et Islande', 'Canada et Russie', 'Argentine et Chili'],
        correctIndex: 0,
        explanation: 'L’Asie du Sud-Est domine la production mondiale d’huile de palme.'
      }
    ],
    lexicon: [
      { term: 'Culture de rente', definition: 'Production agricole tournée vers la commercialisation et l’exportation plutôt que l’autoconsommation.' },
      { term: 'Agrobusiness', definition: 'Ensemble des activités intégrées allant de la production agricole industrielle à la transformation et distribution.' }
    ]
  },
  {
    id: '1ere-geo-10-mutations-rural-tropical',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 10,
    title: 'Les mutations récentes du milieu rural tropical',
    subtitle: 'Révolution verte, aménagements hydro-agricoles, agrobusiness et exode',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Évaluer le bilan économique, social et écologique de la Révolution verte en Asie et Amérique latine',
      'Identifier les nouvelles dynamiques rurales en Afrique (aménagements fluviaux, maraîchage, agropoles)',
      'Comprendre les défis fonciers et l’exode rural'
    ],
    memo: ['Depuis les années 1960, les campagnes tropicales se transforment grâce à la Révolution verte (semences améliorées, engrais, irrigation), aux périmètres irrigués (vallée du fleuve Sénégal) et à l’essor du maraîchage périurbain.'],
    sections: [
      {
        title: '1. La Révolution verte et ses résultats contrastés',
        paragraphs: ['Lancée dans les années 1960 en Inde, au Mexique et en Asie du Sud-Est pour conjurer les famines, la Révolution verte associe variétés à haut rendement (riz, blé, maïs), irrigation, engrais chimiques et pesticides. Elle a permis à l’Inde et à l’Asie d’atteindre l’autosuffisance céréalière, mais a souvent creusé les inégalités entre grands propriétaires et petits paysans endettés, tout en polluant les nappes phréatiques.'],
        table: {
          headers: ['Mutation rurale', 'Exemples concrets', 'Enjeux'],
          rows: [
            ['Révolution verte (Asie)', 'Inde (Pendjab), Vietnam, Indonésie', 'Hausse spectaculaire des rendements mais coût des intrants et pression sur l’eau'],
            ['Aménagements hydro-agricoles', 'Vallée du fleuve Sénégal (SAED, barrages de Diama et Manantali), Office du Niger', 'Double culture du riz, sécurisation face aux sécheresses'],
            ['Maraîchage et agropoles', 'Zone des Niayes au Sénégal, horticulture au Kenya', 'Approvisionnement des villes et exportations (haricots, mangues, tomates cerises)']
          ]
        }
      },
      {
        title: '2. Pression foncière et recomposition des campagnes',
        paragraphs: ['Les campagnes tropicales connaissent aussi la pluriactivité (commerce, artisanat, transferts des migrants), l’équipement progressif (téléphonie mobile pour suivre les prix agricoles, énergie solaire), mais aussi des conflits fonciers liés à l’accaparement de terres par de grands groupes ou à l’avancée du désert et du front urbain.'],
        callouts: [{
          type: 'tip',
          title: 'Les Niayes au Sénégal',
          body: 'Bande côtière fertile entre Dakar et Saint-Louis, les Niayes assurent une large part de l’approvisionnement maraîcher du pays grâce à une nappe phréatique affleurante.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quels sont les trois piliers techniques de la Révolution verte ?',
        solution: 'Les semences sélectionnées à haut rendement, la maîtrise de l’irrigation et l’usage massif d’engrais/produits phytosanitaires.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux grands barrages construits sur le fleuve Sénégal (OMVS) pour développer l’agriculture irriguée.',
        solution: 'Le barrage anti-sel de Diama (près de Saint-Louis) et le barrage réservoir hydroélectrique de Manantali (au Mali).'
      },
      {
        title: 'Exercice',
        statement: 'Quel inconvénient social la Révolution verte a-t-elle parfois provoqué en Inde ?',
        solution: 'L’endettement et l’éviction des petits paysans incapables d’acheter semences et engrais, au profit des grands exploitants.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La Révolution verte des années 1960-1970 a permis en priorité :',
        options: [
          'L’abandon total de l’agriculture',
          'Un fort accroissement des rendements céréaliers grâce aux semences améliorées, engrais et irrigation',
          'La suppression de l’eau d’irrigation',
          'Le retour exclusif au brûlis'
        ],
        correctIndex: 1,
        explanation: 'Elle a multiplié les récoltes de blé et de riz en Asie et en Amérique latine.'
      },
      {
        title: 'Exercice',
        statement: 'Au Sénégal, quelle zone littorale entre Dakar et Saint-Louis est spécialisée dans le maraîchage ?',
        options: ['Le Ferlo', 'Les Niayes', 'Le Boundou', 'Le Kédougou'],
        correctIndex: 1,
        explanation: 'Les Niayes fournissent l’essentiel des légumes consommés dans les grandes villes sénégalaises.'
      },
      {
        title: 'Exercice',
        statement: 'Le barrage de Diama sur le fleuve Sénégal a pour fonction principale :',
        options: [
          'D’empêcher la remontée de l’eau salée dans le delta et de permettre l’irrigation',
          'De bloquer la pêche maritime',
          'De produire du pétrole',
          'De relier Dakar à Bamako par route'
        ],
        correctIndex: 0,
        explanation: 'Mis en service en 1986, il sécurise l’eau douce pour les casiers rizicoles.'
      },
      {
        title: 'Exercice',
        statement: 'L’un des défis majeurs des campagnes tropicales aujourd’hui est :',
        options: [
          'L’absence totale de jeunes',
          'La sécurisation foncière et l’adaptation au changement climatique',
          'L’excès de mécanisation robotisée partout',
          'La disparition des villes'
        ],
        correctIndex: 1,
        explanation: 'L’irrégularité des pluies et les conflits fonciers menacent la sécurité alimentaire.'
      }
    ],
    lexicon: [
      { term: 'Révolution verte', definition: 'Transformation agricole fondée sur les semences à haut rendement, l’irrigation et les intrants chimiques.' },
      { term: 'Accaparement des terres', definition: 'Acquisition ou location à grande échelle de terres agricoles par des investisseurs privés ou étrangers.' }
    ]
  },
  {
    id: '1ere-geo-11-campagnes-europe',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 11,
    title: 'Les campagnes d’Europe occidentale',
    subtitle: 'Agriculture productiviste, PAC, déprise rurale et multifonctionnalité',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer les facteurs de la modernisation agricole européenne après 1945 (PAC)',
      'Analyser les limites du modèle productiviste (surproduction, pollutions)',
      'Décrire les nouvelles fonctions des espaces ruraux (tourisme vert, périurbanisation, bio)'
    ],
    memo: ['Grâce à la Politique Agricole Commune (PAC, 1962), l’Europe occidentale est devenue une grande puissance agroalimentaire exportatrice. Aujourd’hui, ses campagnes deviennent multifonctionnelles (résidentielles, touristiques, écologiques).'],
    sections: [
      {
        title: '1. Modernisation et rôle moteur de la PAC',
        paragraphs: ['Après 1945, la mécanisation, le remembrement des parcelles, la sélection génétique et les subventions de la Politique Agricole Commune (PAC, lancée en 1962 par la CEE) ont assuré l’autosuffisance alimentaire de l’Europe puis d’importants excédents (blé, lait, viande, vin). Les exploitations se sont agrandies tandis que la population active agricole est tombée sous les 2 à 3 %.'],
        table: {
          headers: ['Évolution', 'Avantages', 'Limites / Réformes'],
          rows: [
            ['Modèle productiviste (1960-1980)', 'Rendements records, baisse du prix relatif des aliments', 'Surproduction (« montagnes de beurre »), pollution des eaux (nitrates)'],
            ['Réformes récentes de la PAC', 'Aides découplées de la production, éco-conditionnalité', 'Concurrence mondiale, revenu fragile de certains éleveurs'],
            ['Campagnes multifonctionnelles', 'Accueil de néo-ruraux, tourisme vert, parcs naturels, circuits courts', 'Conflits d’usage entre agriculteurs, résidents et environnement']
          ]
        }
      },
      {
        title: '2. Des campagnes contrastées et attractives',
        paragraphs: ['Les campagnes périurbaines proches des métropoles accueillent des navetteurs et des activités logistiques. Les campagnes agricoles dynamiques (Bassin parisien, Pays-Bas, plaine du Pô) restent tournées vers l’agro-industrie de pointe, tandis que certaines zones rurales isolées de moyenne montagne connaissent une déprise démographique mais valorisent le patrimoine et l’agriculture biologique.'],
        callouts: [{
          type: 'note',
          title: 'Multifonctionnalité',
          body: 'L’espace rural européen n’est plus seulement un lieu de production agricole : c’est aussi un espace résidentiel, de loisirs et de préservation écologique.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quels étaient les objectifs initiaux de la Politique Agricole Commune (PAC) en 1962 ?',
        solution: 'Garantir la sécurité alimentaire de l’Europe, accroître la productivité agricole, assurer un niveau de vie équitable aux agriculteurs et stabiliser les marchés.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux problèmes environnementaux liés à l’agriculture intensive en Europe.',
        solution: 'La pollution des nappes phréatiques et rivières par les nitrates et pesticides, et l’érosion de la biodiversité.'
      },
      {
        title: 'Exercice',
        statement: 'Qu’appelle-t-on les « néo-ruraux » dans les campagnes européennes ?',
        solution: 'D’anciens citadins qui s’installent à la campagne pour la qualité de vie tout en travaillant souvent en ville ou en télétravail.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle politique européenne mise en place en 1962 a transformé l’agriculture d’Europe occidentale ?',
        options: ['La PAC (Politique Agricole Commune)', 'L’ALENA', 'Le New Deal', 'L’Acte de Berlin'],
        correctIndex: 0,
        explanation: 'La PAC a soutenu les prix, modernisé les fermes et assuré l’autosuffisance européenne.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle part de la population active travaille aujourd’hui dans l’agriculture en Europe occidentale ?',
        options: ['Environ 50 %', 'Environ 25 %', 'Moins de 3 % en moyenne', 'Plus de 70 %'],
        correctIndex: 2,
        explanation: 'La mécanisation et la productivité très élevée permettent à une minorité d’actifs de nourrir le continent.'
      },
      {
        title: 'Exercice',
        statement: 'Les Pays-Bas se distinguent en Europe par :',
        options: [
          'Une agriculture sous serre et hors-sol ultra-intensive à très forte valeur ajoutée',
          'L’absence totale d’exportations agricoles',
          'Une agriculture exclusivement sur brûlis',
          'Aucune terre fertile'
        ],
        correctIndex: 0,
        explanation: 'Les Pays-Bas figurent parmi les tout premiers exportateurs agricoles mondiaux.'
      },
      {
        title: 'Exercice',
        statement: 'La multifonctionnalité des campagnes signifie que l’espace rural :',
        options: [
          'Est réservé aux usines lourdes',
          'Combine production agricole, fonction résidentielle, tourisme vert et protection de l’environnement',
          'Est interdit aux habitants des villes',
          'Ne produit plus aucune nourriture'
        ],
        correctIndex: 1,
        explanation: 'Les usages résidentiels, récréatifs et écologiques coexistent avec l’agriculture.'
      }
    ],
    lexicon: [
      { term: 'Remembrement', definition: 'Regroupement de petites parcelles dispersées en grands champs d’un seul tenant pour faciliter la mécanisation.' },
      { term: 'Agriculture productiviste', definition: 'Modèle agricole visant à maximiser les rendements par le recours massif aux machines, intrants et sélection.' }
    ]
  }
];
