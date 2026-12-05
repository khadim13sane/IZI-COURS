export const LESSONS_1ERE_ECONOMIE_PART1 = [
  {
    id: '1ere-eco-01-marche-offre-demande',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 1,
    title: 'Le marché : notion, typologie et offre/demande',
    subtitle: 'Comprendre la rencontre entre acheteurs et vendeurs',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Définir le marché au sens concret et au sens abstrait',
      'Distinguer les principaux types de marchés (biens, travail, capitaux, changes)',
      'Formuler les lois de la demande et de l’offre'
    ],
    memo: ['Le marché est le lieu réel ou fictif où se rencontrent l’offre et la demande pour déterminer un prix et une quantité d’équilibre. En général, la demande décroît avec le prix tandis que l’offre croît avec le prix.'],
    sections: [
      {
        title: '1. Notion et typologie des marchés',
        paragraphs: ['Un marché peut être un espace physique (le marché Sandaga ou le marché hebdomadaire de Touba) ou un réseau dématérialisé (marché des changes, bourse régionale BRVM). On classe généralement les marchés selon l’objet échangé.'],
        table: {
          headers: ['Type de marché', 'Objet échangé', 'Prix formé'],
          rows: [
            ['Marché des biens et services', 'Produits alimentaires, transport, téléphonie', 'Prix de vente (FCFA)'],
            ['Marché du travail', 'Force de travail (offre des ménages, demande des entreprises)', 'Salaire'],
            ['Marché des capitaux', 'Fonds prêtables, actions, obligations', 'Taux d’intérêt / cours boursier'],
            ['Marché des changes', 'Devises étrangères (euro, dollar, FCFA)', 'Taux de change']
          ]
        }
      },
      {
        title: '2. Loi de la demande et loi de l’offre',
        paragraphs: ['Toutes choses égales par ailleurs (ceteris paribus), lorsque le prix d’un bien augmente, la quantité demandée diminue (effet de substitution et effet de revenu) : c’est la loi de la demande. Inversement, lorsque le prix augmente, les producteurs sont incités à produire davantage : la quantité offerte augmente (loi de l’offre).'],
        callouts: [{
          type: 'tip',
          title: 'Attention aux déplacements',
          body: 'Une variation du prix du bien provoque un déplacement LE LONG de la courbe. Une variation du revenu, du goût ou des coûts de production déplace toute la courbe vers la droite ou vers la gauche.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Sur le marché de l’oignon à Dakar, le prix du kg passe de 400 FCFA à 600 FCFA. Quel effet attendu sur les quantités demandées et offertes ?',
        solution: 'La quantité demandée diminue (loi de la demande) et la quantité offerte augmente (loi de l’offre).'
      },
      {
        title: 'Exercice',
        statement: 'Classez ces échanges selon le type de marché : recrutement d’un comptable, achat d’actions Sonatel à la BRVM, achat de riz au détail.',
        solution: 'Comptable : marché du travail ; actions Sonatel : marché financier (capitaux) ; riz : marché des biens.'
      },
      {
        title: 'Exercice',
        statement: 'Distinguez déplacement sur la courbe et déplacement de la courbe suite à une hausse des revenus des ménages.',
        solution: 'La hausse des revenus augmente la demande à tout niveau de prix : toute la courbe de demande se déplace vers la droite.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Sur le marché du travail, qui représente l’offre de travail ?',
        options: ['Les entreprises', 'Les ménages (travailleurs)', 'Les banques', 'L’État uniquement'],
        correctIndex: 1,
        explanation: 'Les ménages offrent leur force de travail en échange d’un salaire, tandis que les entreprises demandent du travail.'
      },
      {
        title: 'Exercice',
        statement: 'Que signifie "ceteris paribus" en économie ?',
        options: ['À prix nul', 'Toutes choses égales par ailleurs', 'En situation de monopole', 'À long terme'],
        correctIndex: 1,
        explanation: 'Cette hypothèse isole l’effet d’une variable en supposant les autres facteurs constants.'
      },
      {
        title: 'Exercice',
        statement: 'Selon la loi de la demande, si le prix d’un billet de TER augmente :',
        options: ['La quantité demandée augmente', 'La quantité demandée diminue', 'L’offre disparaît', 'Le prix d’équilibre baisse'],
        correctIndex: 1,
        explanation: 'Prix et quantité demandée évoluent en sens inverse.'
      },
      {
        title: 'Exercice',
        statement: 'Le prix formé sur le marché des capitaux à court ou long terme s’appelle :',
        options: ['Le loyer', 'Le taux d’intérêt', 'La taxe', 'La subvention'],
        correctIndex: 1,
        explanation: 'Le taux d’intérêt rémunère le prêt de capitaux.'
      }
    ],
    lexicon: [
      { term: 'Ceteris paribus', definition: 'Expression latine signifiant « toutes choses égales par ailleurs ».' },
      { term: 'Équilibre de marché', definition: 'Situation où la quantité offerte égale exactement la quantité demandée.' }
    ]
  },
  {
    id: '1ere-eco-02-elasticite',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 2,
    title: 'L’élasticité de la demande et de l’offre',
    subtitle: 'Mesurer la sensibilité aux variations de prix et de revenu',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer et interpréter l’élasticité-prix de la demande',
      'Distinguer élasticité-revenu (biens normaux, inférieurs, supérieurs) et élasticité croisée',
      'Comprendre les cas d’inélasticité et les paradoxes (Giffen, Veblen)'
    ],
    memo: ['L’élasticité-prix de la demande mesure le pourcentage de variation de la quantité demandée rapporté au pourcentage de variation du prix : e = (ΔQ/Q) / (ΔP/P). Elle est généralement négative.'],
    sections: [
      {
        title: '1. Élasticité-prix de la demande',
        paragraphs: ['Si |e| > 1, la demande est élastique (très sensible au prix, ex. billets d’avion, loisirs). Si |e| < 1, elle est inélastique ou rigide (ex. sel, médicaments vitaux, carburant). Si e = 0, elle est parfaitement rigide.'],
        table: {
          headers: ['Valeur de |e|', 'Qualification', 'Exemple'],
          rows: [
            ['|e| > 1', 'Demande élastique', 'Téléviseurs, restauration'],
            ['|e| = 1', 'Élasticité unitaire', 'Dépense totale constante'],
            ['0 < |e| < 1', 'Demande inélastique (rigide)', 'Riz, eau, électricité'],
            ['e > 0 (exception)', 'Effet Veblen / Bien de Giffen', 'Produits de luxe (ostentation)']
          ]
        }
      },
      {
        title: '2. Élasticité-revenu et élasticité croisée',
        paragraphs: ['L’élasticité-revenu (e_R) mesure la sensibilité de la demande au revenu : e_R < 0 désigne un bien inférieur ; 0 < e_R < 1 un bien normal de première nécessité ; e_R > 1 un bien supérieur (loisirs, santé privée). L’élasticité croisée mesure l’impact du prix d’un bien B sur la demande d’un bien A : positive pour des biens substituables (thé/café), négative pour des biens complémentaires (voiture/carburant).'],
        callouts: [{
          type: 'note',
          title: 'Intérêt pour l’entreprise',
          body: 'Si la demande est rigide (|e| < 1), une hausse de prix augmente le chiffre d’affaires. Si elle est élastique (|e| > 1), une hausse de prix réduit le chiffre d’affaires.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Le prix d’un jus de bissap passe de 500 FCFA à 600 FCFA (+20 %), et les ventes chutent de 100 à 70 bouteilles (-30 %). Calculez l’élasticité-prix et interprétez.',
        solution: 'e = -30 % / +20 % = -1,5. Comme |e| = 1,5 > 1, la demande est élastique.'
      },
      {
        title: 'Exercice',
        statement: 'Le revenu d’un ménage augmente de 10 % et sa consommation de viande augmente de 15 %. Quelle est la nature de ce bien ?',
        solution: 'e_R = +15 % / +10 % = +1,5 > 1 : c’est un bien supérieur.'
      },
      {
        title: 'Exercice',
        statement: 'L’élasticité croisée entre le beurre et la margarine est de +0,8. Sont-ils substituables ou complémentaires ?',
        solution: 'Substituables (signe positif : quand le prix du beurre monte, la demande de margarine augmente).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Si le prix d’un médicament vital augmente de 25 % et la quantité demandée baisse de 5 %, l’élasticité-prix vaut :',
        options: ['-5', '-0,2', '+0,2', '-20'],
        correctIndex: 1,
        explanation: '-5 % / +25 % = -0,2 (demande fortement inélastique).'
      },
      {
        title: 'Exercice',
        statement: 'Un bien dont l’élasticité-revenu est négative (e_R < 0) est :',
        options: ['Un bien de luxe', 'Un bien inférieur', 'Un bien complémentaire', 'Un bien public'],
        correctIndex: 1,
        explanation: 'Lorsque le revenu augmente, les ménages réduisent leur consommation de biens inférieurs au profit de biens de meilleure qualité.'
      },
      {
        title: 'Exercice',
        statement: 'Deux biens sont complémentaires lorsque leur élasticité croisée est :',
        options: ['Négative', 'Positive', 'Nulle', 'Égale à 1'],
        correctIndex: 0,
        explanation: 'La hausse du prix d’un bien (ex. imprimante) réduit la demande de son complément (cartouches d’encre).'
      },
      {
        title: 'Exercice',
        statement: 'L’effet Veblen explique pourquoi la demande de certains produits de luxe :',
        options: ['Diminue quand leur prix baisse', 'Augmente quand leur prix augmente (snobisme)', 'Est toujours nulle', 'Dépend uniquement de l’État'],
        correctIndex: 1,
        explanation: 'Un prix élevé renforce le prestige social recherché par l’acheteur.'
      }
    ],
    lexicon: [
      { term: 'Élasticité-prix', definition: 'Rapport entre la variation relative de la quantité et la variation relative du prix.' },
      { term: 'Biens substituables', definition: 'Biens capables de satisfaire un même besoin en se remplaçant l’un l’autre.' }
    ]
  },
  {
    id: '1ere-eco-03-concurrence-pure-parfaite',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 3,
    title: 'La formation des prix en concurrence pure et parfaite',
    subtitle: 'Les cinq hypothèses de la CPP et le prix d’équilibre',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Énoncer les cinq conditions de la concurrence pure et parfaite (CPP)',
      'Déterminer algébriquement et graphiquement l’équilibre de marché',
      'Comprendre pourquoi l’entreprise en CPP est « preneuse de prix »'
    ],
    memo: ['La CPP repose sur 5 hypothèses : atomicité, homogénéité du produit, libre entrée/sortie, transparence de l’information et mobilité des facteurs. Chaque entreprise subit le prix du marché (price taker).'],
    sections: [
      {
        title: '1. Les 5 hypothèses du modèle théorique de CPP',
        paragraphs: ['Le modèle néoclassique de CPP décrit un marché idéal servant de référence pour évaluer les marchés réels.'],
        table: {
          headers: ['Condition', 'Signification'],
          rows: [
            ['Atomicité', 'Multitude de petits acheteurs et vendeurs ; aucun ne pèse sur le prix'],
            ['Homogénéité', 'Produits parfaitement identiques et substituables'],
            ['Fluidité (libre entrée/sortie)', 'Aucune barrière réglementaire ou financière à l’entrée/sortie'],
            ['Transparence', 'Information parfaite et gratuite sur les prix et qualités'],
            ['Mobilité des facteurs', 'Travail et capital circulent librement vers les secteurs rentables']
          ]
        }
      },
      {
        title: '2. Équilibre de marché et surplus',
        paragraphs: ['Le prix d’équilibre P* égalise l’offre globale et la demande globale : O(P*) = D(P*). À ce prix, il n’y a ni pénurie (demande excédentaire) ni surproduction (offre excédentaire). À long terme, l’entrée de nouveaux concurrents annule le profit économique (surprofit), ne laissant qu’une rémunération normale.'],
        callouts: [{
          type: 'tip',
          title: 'Price Taker',
          body: 'En CPP, la firme est « preneuse de prix » (price taker) : elle vend au prix du marché P* et ajuste uniquement sa quantité jusqu’à ce que le coût marginal égale P*.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Soit D(P) = 120 - 2P et O(P) = 20 + 3P. Calculez le prix d’équilibre P* et la quantité d’équilibre Q*.',
        solution: '120 - 2P = 20 + 3P => 100 = 5P => P* = 20 ; Q* = 120 - 2(20) = 80.'
      },
      {
        title: 'Exercice',
        statement: 'Si le prix affiché est P = 15 (inférieur à P* = 20), y a-t-il pénurie ou excédent ?',
        solution: 'D(15) = 90 et O(15) = 65. La demande dépasse l’offre de 25 unités : il y a pénurie.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle hypothèse de la CPP est violée lorsque les consommateurs ignorent la qualité réelle d’un produit ?',
        solution: 'La transparence de l’information.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle condition NE fait PAS partie de la CPP ?',
        options: ['Atomicité', 'Homogénéité', 'Différenciation des marques', 'Transparence'],
        correctIndex: 2,
        explanation: 'La différenciation des marques contredit l’homogénéité et caractérise la concurrence monopolistique.'
      },
      {
        title: 'Exercice',
        statement: 'En CPP, si le prix de marché est supérieur au prix d’équilibre :',
        options: ['Il y a pénurie', 'Il y a offre excédentaire et le prix tend à baisser', 'La demande augmente', 'L’État interdit la vente'],
        correctIndex: 1,
        explanation: 'Les vendeurs ne trouvent pas preneurs pour toute leur production et baissent leurs prix.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi dit-on qu’une firme en CPP est « preneuse de prix » ?',
        options: [
          'Elle fixe seule le prix mondial',
          'Sa part de marché est trop faible pour influencer le prix',
          'Elle négocie avec un seul client',
          'Elle bénéficie d’un brevet'
        ],
        correctIndex: 1,
        explanation: 'L’atomicité rend chaque producteur incapable d’agir individuellement sur le prix.'
      },
      {
        title: 'Exercice',
        statement: 'À long terme en CPP, l’arrivée de nouveaux concurrents fait tendre le surprofit vers :',
        options: ['L’infini', 'Zéro', '100 %', 'Le double du coût'],
        correctIndex: 1,
        explanation: 'La libre entrée augmente l’offre et fait baisser le prix jusqu’au coût moyen minimum.'
      }
    ],
    lexicon: [
      { term: 'Atomicité', definition: 'Présence d’un très grand nombre d’offreurs et de demandeurs de petite taille.' },
      { term: 'Pénurie', definition: 'Déséquilibre où la demande dépasse l’offre à un prix donné.' }
    ]
  },
  {
    id: '1ere-eco-04-monopole',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 4,
    title: 'La formation des prix en monopole',
    subtitle: 'Sources du monopole, faiseur de prix et discrimination',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Identifier les origines du monopole (légal, naturel, technologique)',
      'Expliquer le comportement de « faiseur de prix » (price maker) du monopoleur',
      'Comparer les effets du monopole et de la CPP sur le prix et la quantité'
    ],
    memo: ['En monopole, un seul offreur fait face à toute la demande. Il est « faiseur de prix » (price maker) : il produit moins et vend plus cher qu’en CPP afin de maximiser sa rente de monopole.'],
    sections: [
      {
        title: '1. Typologie des monopoles',
        paragraphs: ['Un monopole existe lorsqu’une seule entreprise contrôle l’offre d’un bien sans substitut proche. Son origine peut être légale (brevet pharmaceutique, concession publique comme la Senelec pour le transport d’électricité), technologique (innovation exclusive) ou naturelle (lorsque les coûts fixes d’infrastructure sont si lourds qu’une seule entreprise est plus efficace, ex. réseau ferroviaire ou eau).'],
        table: {
          headers: ['Type de monopole', 'Mécanisme', 'Exemple'],
          rows: [
            ['Monopole naturel', 'Économies d’échelle massives', 'Distribution d’eau, réseau électrique'],
            ['Monopole légal', 'Droit exclusif accordé par l’État', 'Brevet d’invention, monopole postal'],
            ['Monopole de fait / technologique', 'Maîtrise d’une ressource rare ou avance technique', 'Logiciel propriétaire dominant']
          ]
        }
      },
      {
        title: '2. Prix de monopole et discrimination tarifaire',
        paragraphs: ['Contrairement à la firme en CPP, le monopoleur choisit le couple (prix, quantité) le plus profitable sur la courbe de demande : il restreint volontairement la quantité offerte pour maintenir un prix élevé (rente de monopole). Il peut aussi pratiquer la discrimination par les prix : facturer des tarifs différents selon les catégories de clients (tarif étudiant, heures pleines/heures creuses).'],
        callouts: [{
          type: 'warning',
          title: 'Perte sèche pour la société',
          body: 'Le monopole réduit le surplus des consommateurs par rapport à la CPP, ce qui justifie souvent une régulation publique des tarifs.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pourquoi la distribution d’eau potable par canalisations relève-t-elle d’un monopole naturel ?',
        solution: 'Doubler ou tripler les réseaux de tuyaux sous les rues serait extrêmement coûteux et inefficace ; un seul réseau minimise le coût moyen.'
      },
      {
        title: 'Exercice',
        statement: 'Comparez le prix et la quantité d’équilibre en monopole par rapport à la CPP.',
        solution: 'En monopole, le prix est plus élevé et la quantité échangée est plus faible qu’en CPP.'
      },
      {
        title: 'Exercice',
        statement: 'Donnez un exemple de discrimination par les prix pratiquée par une entreprise de transport.',
        solution: 'Proposer un tarif réduit pour les étudiants ou les abonnés réguliers par rapport aux voyageurs occasionnels.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'En situation de monopole, l’entreprise est :',
        options: ['Preneuse de prix', 'Faiseuse de prix (price maker)', 'Soumise à la libre entrée', 'Obligée de vendre à prix nul'],
        correctIndex: 1,
        explanation: 'Seule sur le marché, elle fixe le prix le long de la courbe de demande.'
      },
      {
        title: 'Exercice',
        statement: 'Un brevet d’invention crée temporairement :',
        options: ['Un monopole légal', 'Un oligopole', 'Une concurrence pure', 'Un monopsone'],
        correctIndex: 0,
        explanation: 'La loi protège l’inventeur contre la copie pendant une durée déterminée.'
      },
      {
        title: 'Exercice',
        statement: 'On parle de monopsone lorsque :',
        options: ['Il y a un seul vendeur', 'Il y a un seul acheteur face à de nombreux vendeurs', 'Il y a deux vendeurs', 'L’État fixe tous les prix'],
        correctIndex: 1,
        explanation: 'Monopole = 1 vendeur ; monopsone = 1 acheteur.'
      },
      {
        title: 'Exercice',
        statement: 'La discrimination par les prix consiste à :',
        options: [
          'Vendre des produits défectueux',
          'Appliquer des prix différents pour un même bien selon les clients',
          'Interdire la vente aux étrangers',
          'Vendre à perte pour ruiner un rival'
        ],
        correctIndex: 1,
        explanation: 'Elle permet au monopoleur de capter une plus grande part du surplus des acheteurs.'
      }
    ],
    lexicon: [
      { term: 'Monopole naturel', definition: 'Marché où les coûts fixes élevés rendent un producteur unique plus efficient que plusieurs concurrents.' },
      { term: 'Rente de monopole', definition: 'Surprofit durable obtenu grâce à l’absence de concurrence.' }
    ]
  },
  {
    id: '1ere-eco-05-concurrence-imparfaite',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 5,
    title: 'Concurrence monopolistique et oligopole',
    subtitle: 'Différenciation des produits, ententes et guerres de prix',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Caractériser la concurrence monopolistique (nombreux offreurs, produits différenciés)',
      'Analyser les interactions stratégiques en oligopole (entente, cartel, guerre des prix)',
      'Comprendre le rôle des autorités de la concurrence (ex. UEMOA)'
    ],
    memo: ['Entre les deux extrêmes (CPP et monopole), la réalité est dominée par la concurrence monopolistique (différenciation par la marque/qualité) et l’oligopole (quelques grandes firmes interdépendantes).'],
    sections: [
      {
        title: '1. La concurrence monopolistique',
        paragraphs: ['De nombreux vendeurs proposent des produits similaires mais différenciés par la marque, le packaging, la localisation ou le service (restaurants à Dakar, boutiques de prêt-à-porter, marques de jus locaux). Chaque vendeur dispose d’un léger pouvoir de marché sur sa clientèle fidèle, mais la libre entrée limite les profits à long terme.'],
        table: {
          headers: ['Structure', 'Nombre d’offreurs', 'Produit', 'Pouvoir de prix'],
          rows: [
            ['CPP', 'Très grand', 'Homogène', 'Nul (price taker)'],
            ['Concurrence monopolistique', 'Grand', 'Différencié', 'Limité (fidélité client)'],
            ['Oligopole', 'Quelques-uns (2 à quelques)', 'Homogène ou différencié', 'Fort (interdépendance)'],
            ['Monopole', 'Un seul', 'Unique', 'Élevé (price maker)']
          ]
        }
      },
      {
        title: '2. L’oligopole : coopération ou affrontement',
        paragraphs: ['Dans un oligopole (téléphonie mobile au Sénégal, cimenteries, compagnies pétrolières), chaque firme doit anticiper la réaction de ses rivales. Deux comportements s’opposent : l’entente (cartel comme l’OPEP, visant à fixer des prix élevés, souvent interdite par la loi) ou la guerre des prix et l’innovation pour gagner des parts de marché.'],
        callouts: [{
          type: 'tip',
          title: 'Dilemme du prisonnier',
          body: 'Les cartels sont souvent instables : chaque membre est tenté de tricher discrètement en baissant un peu son prix pour capter les clients des autres.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Le secteur de la téléphonie mobile compte trois grands opérateurs. De quelle structure de marché s’agit-il ?',
        solution: 'Un oligopole.'
      },
      {
        title: 'Exercice',
        statement: 'Comment une boulangerie artisanale peut-elle exercer un léger pouvoir de marché malgré la présence de dizaines de concurrents ?',
        solution: 'Par la différenciation (qualité du pain, proximité géographique, accueil) : c’est la concurrence monopolistique.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi les autorités de la concurrence sanctionnent-elles les ententes sur les prix ?',
        solution: 'Parce qu’elles reconstituent artificiellement un monopole au détriment des consommateurs (prix plus élevés, moindre choix).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Qu’est-ce qui distingue la concurrence monopolistique de la CPP ?',
        options: ['Il n’y a qu’un seul vendeur', 'Les produits sont différenciés', 'Il n’y a aucun prix', 'L’entrée est interdite'],
        correctIndex: 1,
        explanation: 'La différenciation (marque, design, localisation) donne à chaque firme une petite marge de manœuvre sur son prix.'
      },
      {
        title: 'Exercice',
        statement: 'Un accord secret entre grandes entreprises pour fixer ensemble les prix s’appelle :',
        options: ['Une atomicité', 'Un cartel (entente illicite)', 'Une nationalisation', 'Un surplus'],
        correctIndex: 1,
        explanation: 'Un cartel coordonne prix ou quotas pour limiter la concurrence.'
      },
      {
        title: 'Exercice',
        statement: 'Un oligopole composé exactement de deux vendeurs s’appelle :',
        options: ['Un duopole', 'Un monopsone', 'Une coopérative', 'Un monopole naturel'],
        correctIndex: 0,
        explanation: 'Duopole = deux offreurs principaux sur le marché.'
      },
      {
        title: 'Exercice',
        statement: 'Dans un oligopole, le risque principal d’une guerre des prix pour les entreprises est :',
        options: ['La baisse des marges et des profits', 'L’augmentation infinie de la demande', 'La disparition des clients', 'La création d’un monopole public'],
        correctIndex: 0,
        explanation: 'Baisser les prix en chaîne réduit la rentabilité de tous les concurrents.'
      }
    ],
    lexicon: [
      { term: 'Différenciation', definition: 'Stratégie visant à rendre un produit distinct de ceux des concurrents.' },
      { term: 'Oligopole', definition: 'Marché dominé par un petit nombre de grandes entreprises interdépendantes.' }
    ]
  },
  {
    id: '1ere-eco-06-regulation-etat',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 6,
    title: 'La régulation des prix par l’État',
    subtitle: 'Prix plafonds, prix planchers, taxes et subventions',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Analyser les effets d’un prix plafond (homologation) et d’un prix plancher',
      'Comprendre l’incidence d’une taxe indirecte (TVA) et d’une subvention',
      'Identifier les risques d’effets pervers (pénurie, marché parallèle)'
    ],
    memo: ['Pour protéger le pouvoir d’achat ou les revenus des producteurs, l’État intervient par des prix plafonds (maximum), des prix planchers (minimum), des taxes ou des subventions.'],
    sections: [
      {
        title: '1. Prix plafond et prix plancher',
        paragraphs: ['Un prix plafond (prix maximum autorisé, inférieur au prix d’équilibre) vise à rendre accessibles les biens essentiels (riz, huile, loyers). S’il est trop bas sans compensation, il décourage les vendeurs et crée une pénurie ou un marché noir. Un prix plancher (prix minimum garanti, supérieur à l’équilibre) protège un revenu, comme le prix garanti aux producteurs d’arachide ou le SMIG sur le marché du travail ; s’il est trop élevé, il crée un excédent (ou du chômage).'],
        table: {
          headers: ['Mesure publique', 'Position par rapport à P*', 'Objectif', 'Risque économique'],
          rows: [
            ['Prix plafond', 'Inférieur à P*', 'Protéger les consommateurs', 'Pénurie, files d’attente, marché parallèle'],
            ['Prix plancher', 'Supérieur à P*', 'Soutenir les producteurs / salariés', 'Surproduction, chômage'],
            ['Subvention', 'Baisse du coût de production', 'Soutenir un secteur ou baisser les prix', 'Charge budgétaire pour l’État'],
            ['Taxe indirecte (TVA, droits)', 'Hausse du prix TTC', 'Financer le budget, freiner un bien nocif', 'Baisse des quantités échangées']
          ]
        }
      },
      {
        title: '2. Subventions et fiscalité',
        paragraphs: ['Au Sénégal, l’État subventionne parfois l’énergie, les engrais agricoles ou certaines denrées de base pour contenir l’inflation sans provoquer de pénurie. À l’inverse, les taxes sur le tabac ou les boissons sucrées augmentent le prix afin de dissuader la consommation.'],
        callouts: [{
          type: 'note',
          title: 'Condition d’efficacité d’un prix plafond',
          body: 'Un prix plafond fixé AU-DESSUS du prix d’équilibre n’est pas contraignant : le marché reste à son équilibre naturel.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Le prix d’équilibre du sucre est 650 FCFA/kg. L’État fixe un prix plafond à 500 FCFA/kg sans subvention. Quel déséquilibre apparaît ?',
        solution: 'La demande à 500 FCFA dépasse l’offre : il apparaît une pénurie et un risque de marché parallèle.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi l’État garantit-il un prix plancher d’achat aux producteurs d’arachide avant la récolte ?',
        solution: 'Pour sécuriser leur revenu face aux fluctuations mondiales et les inciter à cultiver.'
      },
      {
        title: 'Exercice',
        statement: 'Qui supporte réellement une taxe indirecte ajoutée sur un bien très inélastique (ex. carburant) ?',
        solution: 'Principalement le consommateur, car il réduit peu sa consommation malgré la hausse du prix.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Un prix plafond contraignant est fixé :',
        options: ['Au-dessus du prix d’équilibre', 'En dessous du prix d’équilibre', 'Toujours à zéro', 'Uniquement sur les produits de luxe'],
        correctIndex: 1,
        explanation: 'Pour empêcher le prix de monter jusqu’à P*, le plafond doit être inférieur à P*.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle conséquence risque d’entraîner un prix plancher trop élevé sur un marché agricole ?',
        options: ['Une pénurie', 'Un excédent d’offre invendu', 'La disparition des producteurs', 'Une baisse des coûts'],
        correctIndex: 1,
        explanation: 'Les producteurs offrent beaucoup à ce prix élevé, mais les acheteurs demandent moins.'
      },
      {
        title: 'Exercice',
        statement: 'Une subvention versée aux producteurs d’engrais a pour effet de :',
        options: ['Déplacer la courbe d’offre vers la droite (baisse des coûts)', 'Réduire l’offre', 'Supprimer la demande', 'Créer une taxe'],
        correctIndex: 0,
        explanation: 'La subvention réduit le coût unitaire et encourage la production.'
      },
      {
        title: 'Exercice',
        statement: 'Une taxe élevée sur les cigarettes vise principalement à :',
        options: ['Subventionner le tabac', 'Réduire la consommation tout en générant des recettes fiscales', 'Créer une concurrence parfaite', 'Baisser le prix de vente'],
        correctIndex: 1,
        explanation: 'C’est une taxe comportementale (dissuasive) et fiscale.'
      }
    ],
    lexicon: [
      { term: 'Prix plafond', definition: 'Prix maximum légal au-dessus duquel un bien ne peut être vendu.' },
      { term: 'Prix plancher', definition: 'Prix minimum légal en dessous duquel une transaction est interdite.' }
    ]
  },
  {
    id: '1ere-eco-07-role-prix',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 7,
    title: 'Le rôle économique des prix',
    subtitle: 'Signal d’information, incitation et allocation des ressources',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer les trois fonctions du prix (information, incitation, allocation)',
      'Comprendre comment les prix coordonnent les décisions décentralisées',
      'Relier variation des prix et réallocation des facteurs de production'
    ],
    memo: ['Dans une économie de marché, le prix joue trois rôles essentiels : il informe sur la rareté (signal), incite producteurs et consommateurs à adapter leurs choix, et alloue les ressources vers les emplois les plus valorisés.'],
    sections: [
      {
        title: '1. Le prix comme système de signaux',
        paragraphs: ['Selon Friedrich Hayek, aucun planificateur central ne peut connaître tous les besoins individuels. Le prix condense une information complexe en un chiffre simple : une hausse du prix du cacao ou du lithium signale instantanément une rareté relative croissante.'],
        table: {
          headers: ['Fonction du prix', 'Mécanisme', 'Conséquence'],
          rows: [
            ['Fonction d’information (signal)', 'Reflète la rareté et les coûts', 'Les agents détectent les pénuries ou excédents'],
            ['Fonction d’incitation', 'Prix élevé = profit potentiel / économie', 'Les firmes produisent plus ; les ménages économisent'],
            ['Fonction d’allocation (rationnement)', 'Sélectionne les acheteurs prêts à payer', 'Les ressources vont aux usages les plus demandés']
          ]
        }
      },
      {
        title: '2. Coordination et limites sociales',
        paragraphs: ['Grâce au mécanisme des prix, des millions de décisions indépendantes s’ajustent sans ordre central. Toutefois, l’allocation par le prix repose sur le pouvoir d’achat (demande solvable) et non sur le besoin vital : d’où l’intervention publique pour l’éducation, la santé ou l’eau.'],
        callouts: [{
          type: 'note',
          title: 'Demande solvable',
          body: 'Le marché ne répond qu’à la demande soutenue par un pouvoir d’achat ; un besoin sans revenu reste invisible pour le seul mécanisme des prix.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Comment une hausse du prix mondial du maïs incite-t-elle les agriculteurs à réallouer leurs terres ?',
        solution: 'Le prix plus élevé signale une forte demande et promet une meilleure rentabilité, incitant à consacrer plus d’hectares au maïs.'
      },
      {
        title: 'Exercice',
        statement: 'Expliquez pourquoi le prix de l’électricité incite les ménages à éteindre les appareils en veille.',
        solution: 'Par sa fonction d’incitation : économiser les kWh permet de réduire la facture.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle limite sociale présente la fonction de rationnement par les prix pour les soins médicaux ?',
        solution: 'Les ménages les plus pauvres risquent d’être exclus des soins faute de demande solvable.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle fonction remplit le prix lorsqu’il indique qu’une matière première devient rare ?',
        options: ['Fonction de signal / d’information', 'Fonction fiscale', 'Fonction monétaire', 'Fonction juridique'],
        correctIndex: 0,
        explanation: 'Le prix informe immédiatement tous les acteurs de l’état de rareté.'
      },
      {
        title: 'Exercice',
        statement: 'Que signifie l’allocation des ressources par le marché ?',
        options: [
          'L’État distribue les biens gratuitement',
          'Le capital et le travail s’orientent vers les secteurs les plus rentables',
          'Tous les prix sont identiques',
          'Les entreprises refusent de vendre'
        ],
        correctIndex: 1,
        explanation: 'Les prix relatifs guident les facteurs de production là où la demande est la plus forte.'
      },
      {
        title: 'Exercice',
        statement: 'Une demande solvable désigne :',
        options: [
          'Un désir sans argent',
          'Un besoin accompagné de la capacité financière de payer',
          'Une dette impayée',
          'Une subvention publique'
        ],
        correctIndex: 1,
        explanation: 'Sur un marché, seul le pouvoir d’achat permet de transformer un besoin en demande effective.'
      },
      {
        title: 'Exercice',
        statement: 'Selon F. Hayek, l’avantage majeur du système des prix est :',
        options: [
          'De supprimer toute monnaie',
          'De coordonner efficacement l’information dispersée entre millions d’agents',
          'De garantir l’égalité des revenus',
          'D’éliminer les entreprises privées'
        ],
        correctIndex: 1,
        explanation: 'Le prix synthétise l’information locale sans nécessiter de planification centrale.'
      }
    ],
    lexicon: [
      { term: 'Allocation des ressources', definition: 'Répartition du travail, du capital et des matières premières entre différents usages.' },
      { term: 'Demande solvable', definition: 'Demande appuyée par un revenu suffisant pour payer le prix du marché.' }
    ]
  },
  {
    id: '1ere-eco-08-limites-marche',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 8,
    title: 'Dysfonctionnements et limites du marché',
    subtitle: 'Externalités, biens collectifs et asymétries d’information',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir les défaillances du marché (market failures)',
      'Distinguer externalités positives et négatives et leurs corrections',
      'Caractériser les biens publics (non-rivalité, non-exclusion) et l’asymétrie d’information'
    ],
    memo: ['Le marché échoue à allouer efficacement les ressources face aux externalités, aux biens collectifs purs (risque de passager clandestin) et aux asymétries d’information (sélection adverse et aléa moral).'],
    sections: [
      {
        title: '1. Les externalités',
        paragraphs: ['Une externalité apparaît lorsque l’action d’un agent affecte le bien-être d’un autre sans compensation monétaire par le prix. Exemple négatif : une usine polluant une rivière (coût social > coût privé). Exemple positif : un apiculteur dont les abeilles pollinisent les vergers voisins. L’État corrige par la taxe « pollueur-payeur », les normes ou les subventions.'],
        table: {
          headers: ['Défaillance', 'Définition', 'Exemple & Solution publique'],
          rows: [
            ['Externalité négative', 'Coût subi par un tiers sans indemnisation', 'Pollution industrielle -> Écotaxe / normes'],
            ['Externalité positive', 'Bénéfice procuré à un tiers sans paiement', 'Vaccination, recherche -> Subvention publique'],
            ['Bien collectif pur', 'Non-rivalité et non-exclusion', 'Éclairage public, défense -> Financement par l’impôt'],
            ['Asymétrie d’information', 'Une partie en sait plus que l’autre', 'Voiture d’occasion -> Contrôle technique, garanties']
          ]
        }
      },
      {
        title: '2. Biens collectifs et asymétrie d’information',
        paragraphs: ['Un bien collectif pur est non-rival (sa consommation par l’un n’empêche pas l’autre, ex. phare maritime) et non-excluable (impossible d’en écarter les non-payeurs). Le marché privé ne le produit pas à cause du comportement de « passager clandestin » (free rider). Par ailleurs, l’asymétrie d’information engendre la sélection adverse (avant contrat, ex. mauvais risques) et l’aléa moral (après contrat, ex. négligence d’un assuré).'],
        callouts: [{
          type: 'warning',
          title: 'Biens communs (tragédie des communs)',
          body: 'Les ressources halieutiques en mer sont non-excluables mais RIVALES : sans quotas de pêche, la surexploitation mène à leur épuisement.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Classez : éclairage public d’une avenue, poisson de l’océan, place de cinéma. Lesquels sont des biens collectifs purs ?',
        solution: 'Seul l’éclairage public est un bien collectif pur (non-rival et non-excluable). Le poisson est un bien commun (rival) ; la place de cinéma est un bien privé.'
      },
      {
        title: 'Exercice',
        statement: 'Un automobiliste assuré tous risques conduit plus imprudemment. S’agit-il de sélection adverse ou d’aléa moral ?',
        solution: 'D’aléa moral (changement de comportement après la signature du contrat).'
      },
      {
        title: 'Exercice',
        statement: 'Comment internaliser une externalité négative de pollution ?',
        solution: 'Par une taxe proportionnelle à la pollution (principe pollueur-payeur), des normes strictes ou un marché de permis d’émission.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Un bien collectif pur se caractérise par :',
        options: ['Rivalité et exclusion', 'Non-rivalité et non-exclusion', 'Monopole privé et brevet', 'Prix plafond obligatoire'],
        correctIndex: 1,
        explanation: 'Personne ne peut être exclu de son usage et l’usage par un individu ne réduit pas celui des autres.'
      },
      {
        title: 'Exercice',
        statement: 'Le passager clandestin (free rider) est un agent qui :',
        options: [
          'Paie deux fois un service',
          'Profite d’un bien collectif sans contribuer à son financement',
          'Crée une externalité positive',
          'Fixe un prix plancher'
        ],
        correctIndex: 1,
        explanation: 'Comme l’exclusion est impossible, certains attendent que d’autres paient.'
      },
      {
        title: 'Exercice',
        statement: 'La vaccination massive contre une maladie génère :',
        options: ['Une externalité positive', 'Un bien rival', 'Une sélection adverse', 'Une pénurie'],
        correctIndex: 0,
        explanation: 'En se protégeant, chaque individu réduit aussi le risque de contamination pour les autres.'
      },
      {
        title: 'Exercice',
        statement: 'Lorsqu’un vendeur cache les défauts d’une voiture d’occasion avant la vente, c’est :',
        options: ['Un aléa moral', 'Une asymétrie d’information menant à la sélection adverse', 'Un bien collectif', 'Une concurrence pure'],
        correctIndex: 1,
        explanation: 'L’asymétrie précontractuelle peut évincer les bons produits du marché (Akerlof).'
      }
    ],
    lexicon: [
      { term: 'Externalité', definition: 'Effet positif ou négatif d’une activité économique sur un tiers non pris en compte par le marché.' },
      { term: 'Aléa moral', definition: 'Prise de risque accrue d’un agent protégé par un contrat ou une assurance.' }
    ]
  },
  {
    id: '1ere-eco-09-methodo-texte-tableau',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 9,
    title: 'Méthodologie 1 : Exploitation de texte et de tableau',
    subtitle: 'Lire, analyser et synthétiser un document économique',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Identifier la nature, la source, la date et l’idée directrice d’un texte économique',
      'Lire correctement un tableau statistique (titre, unités, champ, source)',
      'Éviter la paraphrase et mobiliser les notions du cours'
    ],
    memo: ['Avant de répondre aux questions sur un document, vérifiez toujours 4 éléments : le titre, l’unité de mesure (%, milliards de FCFA, indices), l’année de référence et la source (ANSD, BCEAO, Banque mondiale).'],
    sections: [
      {
        title: '1. Méthode d’analyse d’un texte économique',
        paragraphs: ['Une lecture active procède en trois étapes : repérer le paratexte (auteur, ouvrage, date), souligner les mots-clés et connecteurs logiques (cause, conséquence, opposition), puis reformuler la thèse de l’auteur sans recopier des phrases entières.'],
        table: {
          headers: ['Étape', 'Questions à se poser', 'Erreur à éviter'],
          rows: [
            ['1. Présentation', 'Qui parle ? Quand ? Dans quel contexte ?', 'Oublier la date ou la source'],
            ['2. Idée générale', 'Quel problème économique est posé ?', 'Confondre un exemple avec la thèse'],
            ['3. Analyse', 'Quels mécanismes du cours l’expliquent ?', 'Paraphraser le texte mot à mot']
          ]
        }
      },
      {
        title: '2. Lecture rigoureuse d’un tableau statistique',
        paragraphs: ['Pour un tableau, lisez d’abord les intitulés des lignes et colonnes et vérifiez l’unité (attention : un taux de croissance négatif signifie une baisse ; un ralentissement signifie une hausse plus faible, pas une baisse !). Citez toujours des chiffres précis accompagnés de leur unité dans vos réponses.'],
        callouts: [{
          type: 'warning',
          title: 'Ralentissement vs Baisse',
          body: 'Si le PIB passe d’une croissance de +6 % à +3 %, la richesse continue d’augmenter, mais moins vite : c’est un ralentissement, pas une récession.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Dans un tableau de l’ANSD intitulé « Exportations du Sénégal en milliards de FCFA (2020-2023) », quelle erreur commet un élève qui écrit « les exportations étaient de 2 450 » ?',
        solution: 'Il oublie l’unité (milliards de FCFA) et l’année correspondante.'
      },
      {
        title: 'Exercice',
        statement: 'L’inflation passe de 9 % en 2022 à 4 % en 2023. Les prix ont-ils baissé ?',
        solution: 'Non ! Les prix ont continué d’augmenter (+4 %), mais moins rapidement : c’est une désinflation.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle différence entre citer un texte entre guillemets et paraphraser ?',
        solution: 'Citer brièvement appuie une démonstration ; paraphraser consiste à répéter le texte avec d’autres mots sans rien expliquer.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quels éléments composent la carte d’identité d’un tableau statistique ?',
        options: [
          'Uniquement les nombres de la dernière colonne',
          'Titre, unités, champ géographique/temporel et source',
          'Le nom de l’élève et la note',
          'Un graphique en secteurs'
        ],
        correctIndex: 1,
        explanation: 'Ces quatre éléments garantissent une lecture exacte sans contresens sur les ordres de grandeur.'
      },
      {
        title: 'Exercice',
        statement: 'Si le taux de croissance passe de +5 % à +2 %, on observe :',
        options: ['Une baisse absolue du PIB', 'Un ralentissement de la croissance', 'Une déflation', 'Une stagnation totale'],
        correctIndex: 1,
        explanation: 'Le taux reste positif (+2 %), donc le PIB augmente toujours, mais à un rythme moindre.'
      },
      {
        title: 'Exercice',
        statement: 'Dans un devoir d’économie, comment utiliser une citation du texte ?',
        options: [
          'Recopier un paragraphe entier sans commentaire',
          'Citer un court passage pertinent puis l’expliquer avec les concepts du cours',
          'Modifier les chiffres du texte',
          'Ne jamais mentionner le document'
        ],
        correctIndex: 1,
        explanation: 'La citation doit illustrer une analyse structurée.'
      },
      {
        title: 'Exercice',
        statement: 'Que signifie l’indice « base 100 en 2015 » si la valeur de 2020 est 125 ?',
        options: [
          'La grandeur a augmenté de 125 %',
          'La grandeur a augmenté de 25 % entre 2015 et 2020',
          'La grandeur vaut 125 FCFA',
          'La grandeur a baissé de 25 %'
        ],
        correctIndex: 1,
        explanation: 'Variation = 125 - 100 = +25 % par rapport à l’année de base.'
      }
    ],
    lexicon: [
      { term: 'Paraphrase', definition: 'Reprise du contenu d’un texte sans apport analytique ni conceptualisation.' },
      { term: 'Désinflation', definition: 'Ralentissement du rythme de hausse des prix (l’inflation reste positive mais diminue).' }
    ]
  },
  {
    id: '1ere-eco-10-consommation-lois-engel',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 10,
    title: 'La consommation : déterminants et lois d’Engel',
    subtitle: 'Consommation marchande/non marchande et coefficients budgétaires',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer consommation finale et intermédiaire, marchande et non marchande',
      'Calculer un coefficient budgétaire',
      'Énoncer les lois d’Engel sur l’évolution de la structure de consommation'
    ],
    memo: ['Le coefficient budgétaire d’un poste est la part (en %) de cette dépense dans la consommation totale. Selon Ernst Engel, quand le revenu augmente, la part consacrée à l’alimentation diminue.'],
    sections: [
      {
        title: '1. Typologie de la consommation',
        paragraphs: ['La consommation finale des ménages satisfait directement un besoin (pain, transport, téléphone), contrairement à la consommation intermédiaire des entreprises (farine utilisée par le boulanger, détruite dans la production). Elle est marchande (achetée sur un marché) ou non marchande (services publics gratuits ou quasi gratuits : école publique, sécurité).'],
        table: {
          headers: ['Poste de dépense (Lois d’Engel)', 'Évolution du coefficient budgétaire quand le revenu hausse'],
          rows: [
            ['Alimentation', 'Diminue (élasticité-revenu < 1)'],
            ['Habillement et logement', 'Reste relativement stable (élasticité ≈ 1)'],
            ['Santé, éducation, loisirs, transport', 'Augmente (élasticité-revenu > 1)']
          ]
        }
      },
      {
        title: '2. Déterminants économiques et sociologiques',
        paragraphs: ['La consommation dépend d’abord de facteurs économiques (revenu disponible, prix relatifs, accès au crédit), mais aussi de facteurs sociologiques : âge, catégorie socioprofessionnelle, effet d’imitation (Duesenberry) et recherche de distinction sociale (Bourdieu, Veblen).'],
        callouts: [{
          type: 'tip',
          title: 'Formule du coefficient budgétaire',
          body: 'Coefficient budgétaire (%) = (Dépense du poste / Dépense totale de consommation) × 100.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un ménage dépense 240 000 FCFA par mois, dont 108 000 FCFA pour l’alimentation. Calculez le coefficient budgétaire de l’alimentation.',
        solution: '(108 000 / 240 000) × 100 = 45 %.'
      },
      {
        title: 'Exercice',
        statement: 'Le revenu de ce ménage double ; ses dépenses alimentaires passent à 150 000 FCFA sur 450 000 FCFA de consommation totale. La loi d’Engel est-elle vérifiée ?',
        solution: 'Oui : le montant augmente (108 000 -> 150 000), mais la part baisse de 45 % à 33,3 %.'
      },
      {
        title: 'Exercice',
        statement: 'L’électricité consommée par une usine de ciment est-elle une consommation finale ou intermédiaire ?',
        solution: 'Une consommation intermédiaire (elle sert à produire du ciment).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Selon la première loi d’Engel, lorsque le revenu d’un ménage augmente :',
        options: [
          'Il mange moins en quantité absolue',
          'La part (en %) de l’alimentation dans son budget diminue',
          'La part de l’alimentation atteint 90 %',
          'Il supprime les dépenses de loisirs'
        ],
        correctIndex: 1,
        explanation: 'Les dépenses alimentaires augmentent moins vite que le revenu, donc leur coefficient budgétaire baisse.'
      },
      {
        title: 'Exercice',
        statement: 'L’enseignement dispensé dans un lycée public relève de :',
        options: [
          'La consommation intermédiaire',
          'La consommation finale non marchande',
          'L’autoconsommation agricole',
          'L’investissement financier'
        ],
        correctIndex: 1,
        explanation: 'C’est un service fourni gratuitement ou à coût symbolique par une administration publique.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle formule donne le coefficient budgétaire d’un poste ?',
        options: [
          '(Consommation totale / Dépense du poste) × 100',
          '(Dépense du poste / Consommation totale) × 100',
          'Revenu - Épargne',
          'Prix × Quantité'
        ],
        correctIndex: 1,
        explanation: 'Il mesure le poids relatif d’un poste dans le budget total.'
      },
      {
        title: 'Exercice',
        statement: 'L’effet d’imitation de Duesenberry montre que :',
        options: [
          'Les ménages copient les normes de consommation de leur groupe ou classe supérieure',
          'Les prix baissent toujours',
          'Personne ne consomme à crédit',
          'La publicité est interdite'
        ],
        correctIndex: 0,
        explanation: 'La consommation est un acte social influencé par l’entourage.'
      }
    ],
    lexicon: [
      { term: 'Coefficient budgétaire', definition: 'Part en pourcentage d’une catégorie de dépense dans la consommation totale.' },
      { term: 'Consommation intermédiaire', definition: 'Biens et services détruits ou transformés au cours du processus de production.' }
    ]
  },
  {
    id: '1ere-eco-11-niveau-vie',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 11,
    title: 'Évolution de la consommation et niveau de vie',
    subtitle: 'Pouvoir d’achat, tertiarisation et mode de vie',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Distinguer niveau de vie, pouvoir d’achat et mode de vie',
      'Expliquer la tertiarisation de la consommation',
      'Comprendre le rôle du crédit et de la publicité dans la consommation moderne'
    ],
    memo: ['Le pouvoir d’achat mesure la quantité de biens et services qu’un revenu permet d’acheter compte tenu de l’inflation. Le développement économique s’accompagne d’une tertiarisation de la consommation.'],
    sections: [
      {
        title: '1. Niveau de vie, pouvoir d’achat et mode de vie',
        paragraphs: ['Le niveau de vie dépend du volume de biens et services accessibles (revenu réel par unité de consommation). Le mode de vie englobe les aspects qualitatifs (habitudes alimentaires, logement, temps de transport, accès au numérique). Lorsque les prix augmentent plus vite que les revenus nominaux, le pouvoir d’achat baisse.'],
        table: {
          headers: ['Concept', 'Contenu principal'],
          rows: [
            ['Pouvoir d’achat', 'Revenu nominal corrigé de l’évolution des prix (indice des prix)'],
            ['Niveau de vie', 'Quantité de biens/services consommables par individu ou ménage'],
            ['Mode de vie', 'Manière de vivre, valeurs, culture et habitudes de consommation']
          ]
        }
      },
      {
        title: '2. Mutations contemporaines de la consommation',
        paragraphs: ['Dans les pays en croissance comme le Sénégal, on observe une montée des dépenses de services (télécommunications, mobile money, transport urbain, éducation privée) : c’est la tertiarisation de la consommation, complétée par l’essor du commerce moderne et du numérique.'],
        callouts: [{
          type: 'note',
          title: 'Revenu réel',
          body: 'Si votre salaire augmente de 4 % et les prix de 6 %, votre pouvoir d’achat diminue d’environ 2 %.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un salarié voit son salaire nominal augmenter de 5 % tandis que l’inflation est de 2 %. Son pouvoir d’achat augmente-t-il ?',
        solution: 'Oui, d’environ +3 % (exactement : 1,05 / 1,02 - 1 ≈ +2,94 %).'
      },
      {
        title: 'Exercice',
        statement: 'Donnez deux exemples illustrant la tertiarisation de la consommation des jeunes au Sénégal.',
        solution: 'Forfaits internet/téléphonie mobile, abonnements de streaming, services de transport urbain ou formation privée.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi le niveau de vie ne résume-t-il pas à lui seul la qualité de vie ?',
        solution: 'Parce qu’il ignore des éléments qualitatifs comme le temps libre, la qualité de l’environnement ou la santé.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Si les prix augmentent de 5 % et le revenu nominal reste inchangé :',
        options: ['Le pouvoir d’achat augmente', 'Le pouvoir d’achat diminue', 'Le niveau de vie double', 'L’inflation est nulle'],
        correctIndex: 1,
        explanation: 'Avec la même somme d’argent, on achète moins de biens.'
      },
      {
        title: 'Exercice',
        statement: 'La tertiarisation de la consommation désigne :',
        options: [
          'Le retour à l’agriculture de subsistance',
          'La part croissante des services dans les dépenses des ménages',
          'La baisse des dépenses de santé',
          'La suppression de la monnaie'
        ],
        correctIndex: 1,
        explanation: 'Les ménages consacrent une part grandissante de leur budget aux services.'
      },
      {
        title: 'Exercice',
        statement: 'Le revenu disponible d’un ménage correspond au :',
        options: [
          'Revenu primaire + prestations sociales - impôts directs et cotisations',
          'Chiffre d’affaires des entreprises',
          'Total des exportations',
          'Salaire brut uniquement'
        ],
        correctIndex: 0,
        explanation: 'C’est le revenu effectivement utilisable pour consommer ou épargner.'
      },
      {
        title: 'Exercice',
        statement: 'La consommation de masse s’est historiquement appuyée sur :',
        options: ['La baisse de productivité', 'La production standardisée et l’accès au crédit', 'L’interdiction de la publicité', 'La hausse extrême des prix'],
        correctIndex: 1,
        explanation: 'Le fordisme a abaissé les coûts unitaires tout en élevant les salaires.'
      }
    ],
    lexicon: [
      { term: 'Pouvoir d’achat', definition: 'Capacité d’achat d’un revenu compte tenu du niveau général des prix.' },
      { term: 'Tertiarisation', definition: 'Progression du poids des services dans la production et la consommation.' }
    ]
  },
  {
    id: '1ere-eco-12-epargne',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 12,
    title: 'L’épargne : formes, motifs et déterminants',
    subtitle: 'Épargne financière, non financière et motifs de réserve',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Définir l’épargne comme la fraction du revenu disponible non consommée',
      'Distinguer thésaurisation, épargne financière et épargne non financière (immobilière)',
      'Identifier les motifs d’épargne (précaution, projet, placement) et le rôle du taux d’intérêt'
    ],
    memo: ['Épargne = Revenu disponible - Consommation finale. Elle prend la forme de thésaurisation (argent gardé chez soi), d’épargne financière (dépôts, tontines formalisées, titres) ou d’épargne immobilière.'],
    sections: [
      {
        title: '1. Définition et formes d’épargne',
        paragraphs: ['L’épargne est la renonciation à une consommation immédiate. Chez les ménages sénégalais, elle coexiste entre circuits formels (comptes sur livret, dépôts à terme, assurances-vie, microfinance) et circuits informels ou communautaires (tontines).'],
        table: {
          headers: ['Forme d’épargne', 'Description', 'Impact économique'],
          rows: [
            ['Thésaurisation', 'Billets conservés hors circuit bancaire', 'Stérile pour le financement de l’économie'],
            ['Épargne financière', 'Comptes bancaires, obligations, actions, microfinance', 'Mobilisée pour financer les crédits et investissements'],
            ['Épargne non financière', 'Acquisition de logements, terrains, cheptel', 'Constitue un patrimoine réel']
          ]
        }
      },
      {
        title: '2. Motifs et déterminants',
        paragraphs: ['Keynes distingue le motif de précaution (faire face aux imprévus : maladie, mauvaise récolte), le motif de transaction/projet (financer les études, un logement, la Tabaski) et le motif de spéculation/placement (obtenir un rendement). Les néoclassiques insistent sur le taux d’intérêt réel comme récompense de l’abstinence ; Keynes montre que le niveau du revenu reste le déterminant principal.'],
        callouts: [{
          type: 'tip',
          title: 'Épargne et inflation',
          body: 'Si l’inflation est de 6 % et le livret d’épargne rapporte 3,5 %, le rendement réel de l’épargne est négatif (-2,5 %).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un ménage dispose d’un revenu mensuel disponible de 350 000 FCFA et consomme 280 000 FCFA. Calculez son épargne et son taux d’épargne.',
        solution: 'Épargne = 70 000 FCFA. Taux d’épargne = (70 000 / 350 000) × 100 = 20 %.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi les pouvoirs publics encouragent-ils le transfert de la thésaurisation vers les comptes bancaires ou de microfinance ?',
        solution: 'Pour transformer une épargne dormante en ressources prêtables finançant les PME et les investissements productifs.'
      },
      {
        title: 'Exercice',
        statement: 'Donnez un exemple d’épargne de précaution et un d’épargne de placement.',
        solution: 'Précaution : réserve sur un compte pour frais médicaux ; placement : achat d’obligations d’État UEMOA pour percevoir des intérêts.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’épargne d’un ménage correspond à :',
        options: ['Revenu disponible - Consommation', 'Consommation + Impôts', 'Salaire brut × 2', 'Crédit bancaire'],
        correctIndex: 0,
        explanation: 'Tout revenu disponible est soit consommé, soit épargné.'
      },
      {
        title: 'Exercice',
        statement: 'Garder des billets sous son matelas constitue :',
        options: ['Un placement boursier', 'Une thésaurisation', 'Un investissement productif', 'Un crédit à court terme'],
        correctIndex: 1,
        explanation: 'La thésaurisation conserve la monnaie hors du circuit financier sans rémunération.'
      },
      {
        title: 'Exercice',
        statement: 'Selon les économistes néoclassiques, une hausse du taux d’intérêt réel :',
        options: ['Décourage l’épargne', 'Incite à épargner davantage', 'Supprime le revenu', 'Annule les prix'],
        correctIndex: 1,
        explanation: 'Le taux d’intérêt est considéré comme le prix de la renonciation à la consommation présente.'
      },
      {
        title: 'Exercice',
        statement: 'Dans les pays d’Afrique de l’Ouest, la tontine joue principalement un rôle :',
        options: ['De marché des changes', 'D’épargne rotative et de solidarité communautaire', 'De banque centrale', 'D’impôt indirect'],
        correctIndex: 1,
        explanation: 'Elle permet de mobiliser collectivement des fonds à tour de rôle.'
      }
    ],
    lexicon: [
      { term: 'Thésaurisation', definition: 'Conservation d’espèces monétaires sans placement ni circulation productive.' },
      { term: 'Taux d’épargne', definition: 'Rapport entre l’épargne et le revenu disponible brut (en %).' }
    ]
  }
];
