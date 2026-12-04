export const LESSONS_5EME_FRANCAIS_PART1 = [
  {
    id: '5eme-fr-01-theatre-comedie',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Lecture et expression',
    chapter: 'Chapitre 1 : Le théâtre et la comédie',
    title: 'Le théâtre et la comédie',
    description: 'Codes du texte théâtral (répliques, tirades, apartés, didascalies), structure d’une pièce, procédés du comique et lecture d’œuvres comiques.',
    duration: '10 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Théâtre', 'Comédie', 'Didascalies', 'Comique'],
    objectives: [
      'Distinguer les répliques, tirades, monologues, apartés et didascalies dans un texte de théâtre.',
      'Identifier l’organisation d’une pièce (actes, scènes, scène d’exposition, nœud, dénouement).',
      'Reconnaître les différents procédés du comique (gestes, mots, situation, caractère).',
      'Rédiger une courte scène comique respectant la mise en page théâtrale.'
    ],
    prerequisites: [
      'Savoir lire un dialogue à haute voix de manière expressive.',
      'Distinguer un texte narratif d’un texte dialogué.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les caractéristiques du texte théâtral',
        paragraphs: [
          'Un texte de théâtre est écrit pour être joué sur scène devant un public. Il ne comporte pas de narrateur : tout passe par les paroles des personnages et les indications scéniques.',
          'On distingue le nom du personnage en majuscules, ses paroles (la réplique) et les didascalies (indications en italique ou entre parenthèses sur les gestes, les déplacements, le ton ou le décor).'
        ],
        table: {
          headers: ['Terme théâtral', 'Définition'],
          rows: [
            ['Réplique', 'Parole prononcée par un personnage en réponse à un autre.'],
            ['Tirade', 'Longue réplique dite sans interruption par un personnage.'],
            ['Aparté', 'Parole prononcée par un personnage à l’intention du public, sans que les autres personnages présents ne l’entendent.'],
            ['Didascalie', 'Indication scénique non prononcée (décor, jeu d’acteur, entrée/sortie).']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Ne pas lire les didascalies à haute voix',
            body: 'Lors d’une lecture jouée en classe, les didascalies ne se lisent pas : elles doivent être exécutées par l’élève-acteur (sourire, s’asseoir, parler bas...).'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Construction de la pièce et œuvres au programme',
        paragraphs: [
          'Une pièce classique ou moderne est découpée en actes (grands moments de l’action) et en scènes (chacune marquée par l’entrée ou la sortie d’un personnage).',
          'En 5ème, on étudie notamment « Le Malade imaginaire » de Molière ou des comédies sénégalaises contemporaines comme « Adja, militante du GRAS » (sur les travers sociaux et le quiproquo).'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Scène d’exposition et coup de théâtre',
            body: 'La scène d’exposition (souvent Acte I, scène 1) présente les personnages, le lieu et le conflit initial. Un coup de théâtre est un rebondissement inattendu qui relance l’action.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Les quatre grands procédés du comique',
        paragraphs: [
          'La comédie cherche à faire rire tout en critiquant les défauts humains ou les travers de la société. Pour cela, l’auteur combine plusieurs ressorts comiques.',
          'Le rire naît aussi bien des mouvements du corps que des jeux de mots, des malentendus ou de l’entêtement ridicule d’un personnage.'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'Les 4 formes du comique',
            body: '1. Comique de gestes : grimaces, chutes, coups de bâton.\n2. Comique de mots : répétitions, exagérations, déformations de mots.\n3. Comique de situation : quiproquo (malentendu), personnage caché.\n4. Comique de caractère : défaut poussé à l’extrême (avarice, peur exagérée de la maladie chez Argan).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Comment appelle-t-on les indications en italique destinées aux acteurs et au metteur en scène ?',
        options: ['Des tirades', 'Des didascalies', 'Des apartés', 'Des répliques'],
        correctIndex: 1,
        explanation: 'Les didascalies donnent les indications de jeu, de décor, de ton ou de déplacement.'
      },
      {
        id: 'q2',
        question: 'Qu’est-ce qui marque généralement le passage d’une scène à la suivante ?',
        options: ['Un changement de saison', 'L’entrée ou la sortie d’un personnage', 'La fin du livre', 'Un aparté'],
        correctIndex: 1,
        explanation: 'Au théâtre, une nouvelle scène commence dès qu’un personnage entre ou sort.'
      },
      {
        id: 'q3',
        question: 'Deux personnages parlent de deux sujets différents en croyant parler de la même chose. De quel comique s’agit-il ?',
        options: ['Comique de gestes', 'Comique de situation (quiproquo)', 'Comique de caractère', 'Comique de répétition'],
        correctIndex: 1,
        explanation: 'Le quiproquo (prendre une personne ou une situation pour une autre) relève du comique de situation.'
      },
      {
        id: 'q4',
        question: 'Quand un personnage se confie au public alors que d’autres personnages sont sur scène, c’est :',
        options: ['Un aparté', 'Une didascalie', 'Une scène d’exposition', 'Un acte'],
        correctIndex: 0,
        explanation: 'L’aparté est une confidence adressée au public, conventionnellement inaudible par les autres personnages.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Repérer les éléments théâtraux',
        statement: 'Observer l’extrait suivant :\n« MOUSSA, (cherchant ses lunettes partout sur la table). — Où as-tu encore caché mes lunettes ?\nFATOU, (à part, en riant). — Elles sont pourtant posées sur son front ! »\nIdentifier : les personnages, deux didascalies, un aparté et le type de comique.',
        solution: 'Personnages : Moussa et Fatou.\nDidascalies : « (cherchant ses lunettes partout sur la table) » et « (à part, en riant) ».\nAparté : la réplique de Fatou « Elles sont pourtant posées sur son front ! ».\nComique : comique de gestes et de situation (Moussa cherche ce qu’il porte déjà).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Identifier les procédés comiques',
        statement: 'Associer chaque exemple au procédé comique correspondant : a) Un élève trébuche en voulant saluer solennellement ; b) Un oncle refuse de payer même un ticket de bus à 150 FCFA alors qu’il est riche ; c) Un vendeur répète « C’est cadeau ! » six fois en dix secondes.',
        solution: 'a) Comique de gestes.\nb) Comique de caractère (avarice excessive).\nc) Comique de mots (répétition).'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Rédiger une mini-scène',
        statement: 'Écrire une scène de 6 répliques entre deux camarades de classe à propos d’un contrôle oublié, en intégrant au moins trois didascalies et un aparté.',
        solution: 'Piste de rédaction : mettre les noms en majuscules, placer les didascalies entre parenthèses (ex. : « (ouvrant son sac avec affolement) »), utiliser l’aparté (« (à part) — Il n’a toujours pas ouvert son cahier ! ») et finir sur un trait comique.'
      }
    ],
    memo: [
      'Théâtre = répliques + didascalies (jamais de narrateur).',
      'Acte = grande division ; Scène = entrée ou sortie d’un personnage.',
      '4 comiques : gestes, mots, situation (quiproquo), caractère.'
    ],
    lexicon: [
      { term: 'Didascalie', def: 'Indication scénique donnée par l’auteur pour le jeu, le ton ou le décor.' },
      { term: 'Quiproquo', def: 'Malentendu comique où l’on prend une personne ou une chose pour une autre.' }
    ]
  },
  {
    id: '5eme-fr-02-epopee-mythes',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Lecture et expression',
    chapter: 'Chapitre 2 : Épopées, mythes et légendes',
    title: 'L’épopée, les mythes et les légendes',
    description: 'Découvrir le récit épique, le héros hors du commun, le rôle du griot et de l’oralité dans « Soundjata ou l’épopée mandingue », et distinguer mythe, légende et épopée.',
    duration: '10 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Épopée', 'Soundjata', 'Mythe', 'Légende', 'Griot'],
    objectives: [
      'Distinguer l’épopée, le mythe et la légende par leurs fonctions et leurs personnages.',
      'Identifier les caractéristiques du héros épique et la présence du merveilleux.',
      'Comprendre le rôle du griot dans la transmission de l’histoire orale africaine.'
    ],
    prerequisites: [
      'Connaître la structure d’un récit (cadre, péripéties, résolution).',
      'Avoir étudié le conte merveilleux en 6ème.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Qu’est-ce qu’une épopée ?',
        diagram: 'narrativeSchema',
        paragraphs: [
          'L’épopée est un long récit, souvent transmis à l’oral avant d’être mis par écrit, qui célèbre les exploits extraordinaires d’un héros fondateur au service de tout un peuple.',
          'Dans l’espace ouest-africain, l’exemple majeur est « Soundjata ou l’épopée mandingue » (transcrite par Djibril Tamsir Niane), qui raconte comment Soundjata Keïta, enfant infirme méprisé, devint le fondateur de l’Empire du Mali.'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Le héros épique',
            body: 'Le héros épique possède un destin exceptionnel : naissance annoncée par des prophéties, épreuves surmontées avec courage, soutien de forces surnaturelles (merveilleux) et victoire qui fonde l’unité d’une communauté.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Le rôle du griot dans la tradition orale',
        paragraphs: [
          'En Afrique de l’Ouest, le griot (djéli en pays mandingue, géwél au Sénégal) est la mémoire vivante du peuple. Accompagné de la kora ou du balafon, il chante les généalogies, rappelle les hauts faits des ancêtres et exhorte les vivants au courage.',
          'Son style utilise des formules répétitives, des proverbes, des apostrophes au public (« Écoutez, fils du Mali... ») et des comparaisons grandioses (hyperboles).'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Procédé de style épique : l’hyperbole',
            body: 'Pour grandir le héros, le griot exagère : « Sa voix faisait trembler les murailles », « Il arracha le baobab à mains nues ». Cette figure d’exagération s’appelle l’hyperbole.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Comparer épopée, mythe et légende',
        paragraphs: [
          'Ces trois genres anciens appartiennent au patrimoine oral et écrit, mais ils n’ont pas exactement le même objet.',
          'Le mythe explique l’origine du monde, des dieux ou des phénomènes naturels ; la légende part d’un lieu ou d’un fait réel transformé par l’imagination populaire ; l’épopée magnifie l’histoire guerrière ou fondatrice d’un peuple.'
        ],
        table: {
          headers: ['Genre', 'But principal', 'Personnages typiques'],
          rows: [
            ['Épopée', 'Célébrer les exploits fondateurs d’un peuple', 'Héros guerrier, roi, griot, ennemis puissants'],
            ['Mythe', 'Expliquer l’origine du monde ou d’une coutume', 'Dieux, esprits, premiers ancêtres'],
            ['Légende', 'Raconter un fait merveilleux lié à un lieu réel', 'Personnages historiques ou locaux idéalisés']
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel texte célèbre raconte les exploits de Soundjata Keïta ?',
        options: ['Une comédie de Molière', 'Une épopée mandingue', 'Une lettre familière', 'Un article de journal'],
        correctIndex: 1,
        explanation: 'Soundjata ou l’épopée mandingue célèbre le fondateur de l’Empire du Mali.'
      },
      {
        id: 'q2',
        question: 'Quel est le rôle principal du griot dans l’épopée africaine ?',
        options: ['Vendre des tissus', 'Conserver et transmettre la mémoire et les hauts faits', 'Rédiger des lois administratives', 'Arbitrer des matchs'],
        correctIndex: 1,
        explanation: 'Le griot est le dépositaire de la tradition orale, des généalogies et des récits héroïques.'
      },
      {
        id: 'q3',
        question: 'Un récit qui explique comment le soleil et la lune ont été créés par les dieux est :',
        options: ['Un mythe', 'Une comédie', 'Une lettre', 'Un portrait'],
        correctIndex: 0,
        explanation: 'Le mythe répond aux questions sur l’origine du monde et fait intervenir des divinités.'
      },
      {
        id: 'q4',
        question: 'Quelle figure de style consiste à exagérer pour rendre le héros impressionnant ?',
        options: ['L’euphémisme', 'L’hyperbole', 'L’homophonie', 'La ponctuation'],
        correctIndex: 1,
        explanation: 'L’hyperbole est une exagération volontaire très fréquente dans le registre épique.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Reconnaître le registre épique',
        statement: 'Relever dans cette phrase les indices du texte épique : « Le jeune guerrier s’élança tel un lion furieux ; mille lances brillaient autour de lui et le sol tremblait sous les sabots. »',
        solution: '1) Comparaison valorisante : « tel un lion furieux ».\n2) Hyperboles (exagérations) : « mille lances », « le sol tremblait ».\n3) Champ lexical du combat et du courage : « guerrier », « s’élança », « lances ».'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Classer mythe, légende et épopée',
        statement: 'Classer ces trois titres : 1) « Comment l’eau de la mer devint salée grâce au génie des océans » ; 2) « La victoire héroïque du roi Lat Dior à Dekheulé » ; 3) « Le baobab sacré de notre village qui protège les voyageurs ».',
        solution: '1) Mythe (explique l’origine d’un phénomène naturel par un être surnaturel).\n2) Épopée (exploits guerriers et historiques d’un grand chef).\n3) Légende (récit merveilleux ancré dans un lieu précis).'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Rédiger un court portrait héroïque',
        statement: 'En 5 lignes, présenter un héros ou une héroïne légendaire à la manière d’un griot en utilisant une apostrophe au public et une hyperbole.',
        solution: 'Exemple : « Écoutez, jeunes gens du Sénégal, l’histoire d’Awa la Courageuse ! Quand elle avançait, les vents se taisaient pour l’entendre. Jamais on ne vit cœur plus brave ni regard plus perçant que le sien... »'
      }
    ],
    memo: [
      'Épopée : exploits d’un héros fondateur + merveilleux + style grandiose (hyperbole).',
      'Griot : gardien et transmetteur de la mémoire orale.',
      'Mythe = origine du monde ; Légende = lieu ou fait réel embelli.'
    ],
    lexicon: [
      { term: 'Épopée', def: 'Long récit célébrant les actions héroïques d’un personnage au nom d’un peuple.' },
      { term: 'Hyperbole', def: 'Figure de style qui consiste à exagérer une réalité pour frapper l’imagination.' }
    ]
  },
  {
    id: '5eme-fr-03-texte-descriptif',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Lecture et expression',
    chapter: 'Chapitre 3 : Le texte descriptif',
    title: 'Le texte descriptif : le portrait et la description de lieu',
    description: 'Organiser une description de lieu et un portrait (physique et moral), choisir les temps et les repères spatiaux, et enrichir le texte par les figures de style.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Description', 'Portrait', 'Point de vue', 'Figures de style'],
    objectives: [
      'Organiser une description de lieu à l’aide de repères spatiaux précis.',
      'Rédiger un portrait complet en articulant portrait physique et portrait moral.',
      'Employer les temps de la description (imparfait ou présent) et les verbes de perception.',
      'Utiliser la comparaison, la métaphore et la personnification pour rendre une description vivante.'
    ],
    prerequisites: [
      'Identifier l’adjectif qualificatif et les compléments du nom.',
      'Connaître la conjugaison du présent et de l’imparfait.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Organiser une description de lieu',
        paragraphs: [
          'Décrire un lieu (une place de marché à Kaolack, le pont Faidherbe à Saint-Louis, la cour d’un collège) ne se fait pas au hasard : il faut suivre un ordre logique pour que le lecteur puisse visualiser la scène.',
          'On utilise des connecteurs spatiaux (au premier plan, à gauche, au fond, au-dessus, tout autour) et des verbes de perception ou d’état (se dresser, s’étendre, apercevoir, scintiller).'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Trois façons d’organiser un paysage',
            body: '1. Du général au particulier (vue d’ensemble puis détails).\n2. De l’avant vers l’arrière (premier plan → second plan → arrière-plan).\n3. En suivant le déplacement d’un personnage qui découvre les lieux.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Réaliser un portrait physique et moral',
        paragraphs: [
          'Le portrait décrit un personnage sous deux aspects complémentaires : le portrait physique (taille, visage, regard, tenue vestimentaire, gestes) et le portrait moral (caractère, qualités, défauts, habitudes).',
          'En liant l’apparence et le caractère (« ses yeux vifs trahissaient sa curiosité »), le portrait devient vivant et expressif.'
        ],
        callouts: [
          {
            type: 'tip',
            title: 'Éviter les verbes « avoir » et « être » à répétition',
            body: 'Remplace « Il était grand et avait des yeux noirs » par « Sa haute silhouette dominait la cour ; sous d’épais sourcils brillaient deux yeux vifs ».'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Temps verbaux et figures de style descriptives',
        paragraphs: [
          'Dans un récit au passé, la description utilise surtout l’imparfait ; dans un texte au présent, elle utilise le présent de l’indicatif.',
          'Les figures de style donnent de la couleur et de l’émotion à ce qui est décrit : la comparaison, la métaphore et la personnification.'
        ],
        table: {
          headers: ['Figure de style', 'Définition', 'Exemple'],
          rows: [
            ['Comparaison', 'Rapproche deux éléments avec un outil de comparaison (comme, tel, semblable à).', 'La lagune brillait comme un miroir d’argent.'],
            ['Métaphore', 'Rapprochement direct sans outil de comparaison.', 'Ce vieil arbre est le gardien silencieux du quartier.'],
            ['Personnification', 'Donne des traits ou actions humaines à une chose ou un animal.', 'Le vent murmurait dans les feuilles du manguier.']
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel temps emploie-t-on principalement pour une description dans un récit au passé ?',
        options: ['Le passé simple', 'L’imparfait', 'Le futur simple', 'L’impératif'],
        correctIndex: 1,
        explanation: 'L’imparfait sert de temps d’arrière-plan pour les descriptions dans un récit au passé.'
      },
      {
        id: 'q2',
        question: '« Ses mains rugueuses racontaient une vie de labeur » contient :',
        options: ['Une comparaison', 'Une personnification', 'Un dialogue', 'Un aparté'],
        correctIndex: 1,
        explanation: 'Les mains « racontent » comme une personne : c’est une personnification.'
      },
      {
        id: 'q3',
        question: 'Quel élément appartient au portrait moral ?',
        options: ['Sa taille élancée', 'Son boubou brodé', 'Sa grande patience', 'Ses cheveux tressés'],
        correctIndex: 2,
        explanation: 'La patience est un trait de caractère (portrait moral), les autres sont physiques.'
      },
      {
        id: 'q4',
        question: '« Au fond de la ruelle, à droite du puits » sont :',
        options: ['Des connecteurs temporels', 'Des connecteurs spatiaux', 'Des adjectifs de couleur', 'Des verbes de parole'],
        correctIndex: 1,
        explanation: 'Ils situent les éléments dans l’espace.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Identifier les figures de style',
        statement: 'Indiquer si chaque phrase contient une comparaison, une métaphore ou une personnification :\n1) La mer en colère frappait la falaise de Gorée.\n2) Ses yeux brillaient tels deux braises.\n3) Le marché est une fourmilière colorée.',
        solution: '1) Personnification (la mer est « en colère » et « frappe »).\n2) Comparaison (outil « tels »).\n3) Métaphore (rapprochement direct sans mot comparatif).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Enrichir un portrait',
        statement: 'Réécrire ce portrait en supprimant les verbes « être » et « avoir » et en ajoutant un trait moral : « Mon grand-père est âgé. Il a une barbe blanche. Il est gentil. »',
        solution: 'Exemple : « Malgré ses tempes blanchies et sa longue barbe argentée, mon grand-père garde une allure droite. Son sourire bienveillant accueille chaque visiteur avec générosité. »'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Décrire un lieu organisé',
        statement: 'Décrire la cour de ton collège avant la sonnerie en 5 phrases, en utilisant au moins trois repères spatiaux (au centre, à gauche, au fond...).',
        solution: 'Vérifier la présence d’une progression logique (du premier plan au fond), des repères spatiaux, des adjectifs sensoriels (bruits, couleurs) et du présent ou de l’imparfait.'
      }
    ],
    memo: [
      'Lieu : suivre un ordre (premier plan → arrière-plan) avec des repères spatiaux.',
      'Portrait : physique (aspect) + moral (caractère).',
      'Figures : comparaison (avec outil), métaphore (sans outil), personnification (caractère humain).'
    ],
    lexicon: [
      { term: 'Portrait moral', def: 'Description du caractère, des sentiments et des qualités/défauts d’un personnage.' },
      { term: 'Métaphore', def: 'Comparaison implicite sans mot-outil de comparaison.' }
    ]
  },
  {
    id: '5eme-fr-04-recit-dialogue',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Lecture et expression',
    chapter: 'Chapitre 4 : Le récit et le dialogue',
    title: 'Raconter et faire parler les personnages : le récit et le dialogue',
    description: 'Schéma narratif du récit, insertion correcte d’un dialogue (ponctuation, alinéas, verbes de parole variés) et marques de l’oral.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Récit', 'Dialogue', 'Ponctuation', 'Verbes introducteurs'],
    objectives: [
      'Structurer un récit complet selon les cinq étapes du schéma narratif.',
      'Insérer un dialogue dans un récit en respectant la ponctuation (deux-points, guillemets, tirets).',
      'Varier les verbes introducteurs de parole selon l’émotion et l’intention du locuteur.'
    ],
    prerequisites: [
      'Savoir conjuguer le passé simple et l’imparfait pour les récits au passé.',
      'Connaître les principaux signes de ponctuation.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les cinq étapes du récit',
        diagram: 'narrativeSchema',
        paragraphs: [
          'Un récit bien construit s’organise en cinq étapes qui forment le schéma narratif : situation initiale (calme), élément perturbateur (problème), péripéties (actions), élément de résolution (solution) et situation finale.',
          'Dans un récit au passé, les actions brèves et successives sont au passé simple, tandis que les descriptions et actions habituelles sont à l’imparfait.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Couple imparfait / passé simple',
            body: '« Le soleil chauffait (imparfait : décor) la piste de sable lorsque tout à coup une roue creva (passé simple : événement soudain). »'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Règles de ponctuation du dialogue dans un récit',
        paragraphs: [
          'Lorsque les personnages parlent directement dans un récit (discours direct), on doit signaler clairement le passage de la narration aux paroles prononcées.',
          'On annonce le dialogue par deux-points (:), on ouvre les guillemets («), puis on va à la ligne avec un tiret (—) à chaque changement d’interlocuteur, et on ferme les guillemets (») à la fin du dialogue.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Modèle de présentation',
            body: 'Le professeur entra et demanda :\n« Avez-vous relu la consigne ?\n— Oui, monsieur, répondit Aminata.\n— Parfait, commençons ! »'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Varier les verbes de parole et les incises',
        paragraphs: [
          'Pour éviter de répéter sans cesse le verbe « dire », on choisit des verbes introducteurs précis qui indiquent le ton, l’intensité ou l’intention (chuchoter, s’exclamer, protester, supplier, murmurer, répliquer).',
          'Quand le verbe de parole est placé à l’intérieur ou à la fin d’une réplique (en incise), on inverse le sujet et le verbe : « ... », s’écria Moussa.'
        ],
        table: {
          headers: ['Intention / Ton', 'Verbes introducteurs précis'],
          rows: [
            ['Poser une question', 'demander, interroger, s’enquérir, questionner'],
            ['Répondre', 'répondre, répliquer, rétorquer, objecter'],
            ['Parler fort / avec émotion', 's’écrier, hurler, protester, s’indigner'],
            ['Parler doucement / hésiter', 'murmurer, chuchoter, balbutier, souffler']
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel signe place-t-on à chaque changement de personnage dans un dialogue ?',
        options: ['Une virgule', 'Un tiret en début de ligne', 'Des parenthèses', 'Un point-virgule'],
        correctIndex: 1,
        explanation: 'Chaque changement de locuteur commence par un retour à la ligne et un tiret.'
      },
      {
        id: 'q2',
        question: 'Dans « — Dépêche-toi ! … Ibrahima », quel verbe convient le mieux ?',
        options: ['murmura', 's’écria', 'questionna', 'soupira'],
        correctIndex: 1,
        explanation: 'Le point d’exclamation et l’ordre rapide appellent un verbe vif comme « s’écria » ou « lança ».'
      },
      {
        id: 'q3',
        question: 'Quelle étape du schéma narratif rompt l’équilibre du début ?',
        options: ['La situation finale', 'L’élément perturbateur', 'La description', 'La morale'],
        correctIndex: 1,
        explanation: 'L’élément perturbateur déclenche l’action en modifiant la situation initiale.'
      },
      {
        id: 'q4',
        question: 'Quelle phrase respecte l’inversion du sujet dans une incise ?',
        options: ['« Viens ici », il dit.', '« Viens ici », dit-il.', '« Viens ici » il a dit.', '« Viens ici » : il dit.'],
        correctIndex: 1,
        explanation: 'En incise, le sujet se place après le verbe (dit-il, répondit Awa).'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Rétablir la ponctuation d’un dialogue',
        statement: 'Ponctuer et mettre en page ce passage : Fatou croisa son frère dans la cour et lui demanda où vas-tu avec ce gros sac je vais à la bibliothèque répondit-il avec un sourire.',
        solution: 'Fatou croisa son frère dans la cour et lui demanda :\n« Où vas-tu avec ce gros sac ?\n— Je vais à la bibliothèque, répondit-il avec un sourire. »'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Remplacer le verbe « dire »',
        statement: 'Remplacer « dit » par un verbe plus précis : 1) « Chut, quelqu’un arrive ! », dit-elle tout bas. 2) « C’est injuste ! », dit-il en frappant la table. 3) « Pourquoi es-tu en retard ? », dit le surveillant.',
        solution: '1) chuchota-t-elle / murmura-t-elle.\n2) protesta-t-il / s’indigna-t-il.\n3) demanda / interrogea le surveillant.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Rédiger un court récit dialogué',
        statement: 'Raconter en 8 lignes une panne de vélo sur le chemin de l’école, en insérant un dialogue de 3 répliques correctement ponctué.',
        solution: 'Vérifier l’alternance narration (passé simple/imparfait) et dialogue (deux-points, guillemets, tirets à la ligne, verbes de parole variés).'
      }
    ],
    memo: [
      'Dialogue : deux-points (:), guillemets (« ... »), tiret (—) à chaque nouveau locuteur.',
      'Incise : sujet inversé après le verbe (« Oui », répondit-elle).',
      'Varier les verbes de parole selon le ton.'
    ],
    lexicon: [
      { term: 'Incise', def: 'Courte proposition contenant un verbe de parole insérée dans ou après une réplique.' },
      { term: 'Élément perturbateur', def: 'Événement qui vient modifier la situation initiale et lance l’intrigue.' }
    ]
  },
  {
    id: '5eme-fr-05-lettre-messages',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Lecture et expression',
    chapter: 'Chapitre 5 : La lettre et les messages courts',
    title: 'La lettre et les messages courts',
    description: 'Présentation de la lettre familière et de la lettre formelle de demande simple, formules d’appel et de politesse, carte postale et messages courts (SMS).',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Lettre', 'Correspondance', 'Politesse', 'Message court'],
    objectives: [
      'Connaître la mise en page d’une lettre familière et d’une lettre de demande simple.',
      'Adapter le registre de langue et les formules d’appel et de politesse au destinataire.',
      'Rédiger un message court (carte postale, SMS) clair, complet et poli.'
    ],
    prerequisites: [
      'Distinguer les trois registres de langue (familier, courant, soutenu).',
      'Maîtriser les éléments de la situation de communication (émetteur, récepteur).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. La présentation d’une lettre',
        diagram: 'commSchema',
        paragraphs: [
          'Toute lettre obéit à une disposition précise qui permet d’identifier immédiatement qui écrit, à qui, d’où et quand.',
          'On retrouve : le lieu et la date (en haut à droite), les coordonnées de l’expéditeur (en haut à gauche) et du destinataire (dans une lettre officielle), la formule d’appel, le corps de la lettre organisé en paragraphes, la formule de congé (politesse) et la signature.'
        ],
        table: {
          headers: ['Élément', 'Lettre familière (à un proche)', 'Lettre de demande simple (à une autorité)'],
          rows: [
            ['Formule d’appel', 'Cher oncle, / Chère Awa,', 'Monsieur le Principal, / Madame la Directrice,'],
            ['Registre', 'Courant ou familier soigné', 'Courant à soutenu (vouvoiement)'],
            ['Formule de congé', 'Je t’embrasse fort. / À très bientôt.', 'Je vous prie d’agréer, Monsieur, mes salutations respectueuses.']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. La lettre de demande simple',
        paragraphs: [
          'Dans une lettre adressée au principal du collège, à un maire ou à un responsable d’association (demande d’autorisation, d’inscription au club de lecture, de prêt de salle), on va droit au but avec respect et clarté.',
          'On précise toujours l’objet de la demande dès le premier paragraphe, puis les raisons ou informations utiles (dates, classe), avant de remercier.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs à éviter dans une lettre officielle',
            body: 'Ne jamais tutoyer le destinataire, ne jamais utiliser d’abréviations de SMS (« slt », « pr », « svp ») et ne pas oublier de signer.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Carte postale et messages courts (SMS)',
        paragraphs: [
          'Une carte postale ou un message court (SMS, message électronique) doit rester synthétique tout en contenant les informations essentielles : salutation, nouvelle principale ou demande précise, signature.',
          'Même dans un SMS adressé à un professeur ou à un adulte, il est important de garder une orthographe correcte et une formule de politesse simple.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'SMS correct à un enseignant',
            body: '« Bonjour Monsieur Ndiaye, je suis Oumar Diop (5e B). Je suis malade aujourd’hui et serai absent au cours de français. Je rattraperai la leçon dès mon retour. Merci, bonne journée. »'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Où place-t-on le lieu et la date dans une lettre en français ?',
        options: ['Tout en bas à gauche', 'En haut à droite', 'Au milieu de la page', 'Après la signature'],
        correctIndex: 1,
        explanation: 'Par convention, le lieu et la date se placent en haut à droite (ex. : Thiès, le 12 mars 2026).'
      },
      {
        id: 'q2',
        question: 'Quelle formule de congé convient pour écrire au Principal de son collège ?',
        options: ['Bisous à plus tard !', 'Je vous prie d’agréer, Monsieur le Principal, l’expression de mon profond respect.', 'Salutations amicales.', 'Ciao !'],
        correctIndex: 1,
        explanation: 'Une autorité scolaire demande le vouvoiement et une formule de politesse soutenue.'
      },
      {
        id: 'q3',
        question: 'Que faut-il toujours mentionner dans un SMS d’absence envoyé à un professeur ?',
        options: ['Uniquement « Je viens pas »', 'Son nom, sa classe, le motif et une formule de politesse', 'Des émoticônes uniquement', 'L’adresse postale complète'],
        correctIndex: 1,
        explanation: 'Sans identité ni classe, le destinataire ne peut pas savoir qui écrit.'
      },
      {
        id: 'q4',
        question: 'Dans une lettre familière à sa cousine, on emploie :',
        options: ['Le vouvoiement obligatoire', 'Le tutoiement et un ton affectueux', 'Un style juridique', 'Aucun paragraphe'],
        correctIndex: 1,
        explanation: 'Avec un proche de la famille, le tutoiement et un ton chaleureux sont naturels.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Corriger un début de lettre formelle',
        statement: 'Corriger les maladresses de ce message adressé à la directrice de la bibliothèque municipale : « Salut Madame, je veux emprunter 5 livres pour mon groupe. Réponds vite stp. »',
        solution: '« Madame la Directrice,\nJ’ai l’honneur de solliciter l’autorisation d’emprunter cinq ouvrages pour un travail de groupe au collège. Je vous remercie d’avance pour votre réponse et vous prie d’agréer, Madame, mes salutations respectueuses. »'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Rédiger une carte postale',
        statement: 'Tu passes quelques jours de vacances chez des parents à Saint-Louis. Rédiger une carte postale de 5 lignes adressée à ton meilleur ami resté à Dakar.',
        solution: 'Inclure lieu et date (« Saint-Louis, le... »), formule d’appel (« Cher Moussa, »), deux phrases décrivant une activité ou un lieu (ex. : le pont Faidherbe ou la plage), et une formule d’amitié + prénom.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Lettre de demande d’autorisation',
        statement: 'Rédiger le plan (en-tête, appel, corps en 2 paragraphes, politesse, signature) d’une lettre au Principal pour demander l’usage d’une salle afin de répéter une pièce de théâtre.',
        solution: 'Vérifier la présence des 6 blocs : Expéditeur (haut gauche), Lieu/Date (haut droite), Destinataire, « Monsieur le Principal, », Objet + motif + créneau souhaité, Formule de politesse + signature.'
      }
    ],
    memo: [
      '6 blocs de la lettre : lieu/date, coordonnées, appel, corps, politesse, signature.',
      'Adapter le registre (tutoiement/vouvoiement) au destinataire.',
      'SMS utile = clair, poli, signé (nom + classe).'
    ],
    lexicon: [
      { term: 'Formule d’appel', def: 'Salutation placée au début de la lettre pour s’adresser au destinataire (ex. : Madame la Directrice,).' },
      { term: 'Formule de congé', def: 'Phrase de politesse qui termine la lettre avant la signature.' }
    ]
  },
  {
    id: '5eme-fr-06-informer-debattre',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Lecture et expression',
    chapter: 'Chapitre 6 : S’informer, présenter, débattre',
    title: 'S’informer, présenter, débattre',
    description: 'Rechercher une information fiable (dictionnaire, encyclopédie, article), préparer un exposé oral structuré et participer à un débat argumenté dans le respect d’autrui.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Exposé', 'Débat', 'Argumentation', 'Recherche documentaire'],
    objectives: [
      'Utiliser efficacement un dictionnaire, une encyclopédie ou un sommaire pour trouver une information.',
      'Structurer un exposé oral (introduction, plan en parties, conclusion) avec un support clair.',
      'Prendre la parole dans un débat en justifiant son opinion par des arguments et des exemples.'
    ],
    prerequisites: [
      'Savoir lire un sommaire et un index.',
      'Savoir prendre des notes brèves à partir d’un texte.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Rechercher et vérifier une information',
        paragraphs: [
          'Avant de présenter un sujet, il faut s’informer dans des sources fiables : dictionnaire (définition, orthographe, classe grammaticale), encyclopédie, manuel scolaire ou documentaire.',
          'Dans un livre documentaire, la table des matières (au début ou à la fin) indique les chapitres, tandis que l’index alphabétique renvoie aux pages exactes d’un mot-clé.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Lire un article de dictionnaire',
            body: 'Un article indique : 1) la nature du mot (n.m., v., adj.), 2) ses différents sens numérotés, 3) des exemples d’emploi, 4) parfois des synonymes ou antonymes.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Préparer et présenter un exposé oral',
        paragraphs: [
          'Un exposé réussi ne consiste pas à lire une feuille mot à mot : on prépare une fiche avec des mots-clés et un plan simple (Introduction → 2 ou 3 parties → Conclusion).',
          'À l’oral, il faut parler distinctement, regarder l’auditoire, expliquer les mots difficiles et s’appuyer sur un schéma ou une affiche lisible.'
        ],
        callouts: [
          {
            type: 'tip',
            title: 'Règle d’or de l’exposé',
            body: 'Annonce ton plan dès l’introduction (« D’abord nous verrons..., ensuite nous expliquerons... ») pour que tes camarades suivent facilement.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Participer à un débat constructif',
        paragraphs: [
          'Débattre, ce n’est pas crier pour imposer son avis : c’est échanger des idées opposées de façon polie et argumentée autour d’un thème (par exemple : « Faut-il interdire les sacs plastiques ? »).',
          'Chaque intervention doit associer une opinion claire, un argument (pourquoi ?) et un exemple concret, en utilisant des connecteurs logiques (d’abord, car, en effet, cependant, par exemple).'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'Les règles du débat en classe',
            body: '1. Demander la parole au modérateur et attendre son tour.\n2. Écouter l’autre sans l’interrompre.\n3. Répondre aux idées, jamais en attaquant la personne.\n4. Formuler son accord ou désaccord poliment (« Je comprends ton point de vue, cependant... »).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel outil permet de trouver rapidement la page d’un mot précis à la fin d’un livre documentaire ?',
        options: ['La quatrième de couverture', 'L’index alphabétique', 'La préface', 'Le titre'],
        correctIndex: 1,
        explanation: 'L’index classe les notions par ordre alphabétique avec les numéros de pages correspondants.'
      },
      {
        id: 'q2',
        question: 'Lors d’un exposé oral, que doit contenir la fiche de l’élève ?',
        options: ['Tout le texte rédigé en entier pour le lire mot à mot', 'Un plan et des mots-clés pour guider la parole', 'Uniquement le titre', 'Des abréviations illisibles'],
        correctIndex: 1,
        explanation: 'Une fiche à mots-clés permet de parler naturellement et de garder le contact visuel avec la classe.'
      },
      {
        id: 'q3',
        question: 'Dans un débat, comment exprime-t-on un désaccord de façon constructive ?',
        options: ['« C’est n’importe quoi ce que tu dis ! »', '« Je respecte ton avis, mais je pense plutôt que… car… »', 'En coupant la parole immédiatement', 'En refusant d’écouter'],
        correctIndex: 1,
        explanation: 'On reste courtois et on justifie sa position par un argument (« car... »).'
      },
      {
        id: 'q4',
        question: 'Quel connecteur sert à introduire un exemple ?',
        options: ['Cependant', 'Par exemple / notamment', 'Donc', 'Mais'],
        correctIndex: 1,
        explanation: '« Par exemple » ou « notamment » introduisent une illustration concrète d’un argument.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Bâtir un plan d’exposé',
        statement: 'Tu dois présenter un exposé de 5 minutes sur « Le reboisement au Sénégal ». Proposer un titre, une phrase d’introduction et un plan en deux ou trois parties.',
        solution: 'Introduction : rappeler pourquoi les arbres sont menacés et précieux.\nI. Les causes de la déforestation (coupe de bois, sécheresse).\nII. Les actions de reboisement (Grande Muraille Verte, journées de plantation dans les écoles).\nConclusion : rôle de chaque élève pour protéger les jeunes plants.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Formuler un argument et un exemple',
        statement: 'Sur le thème « Doit-on limiter l’usage du téléphone chez les collégiens ? », rédiger un argument POUR la limitation et un exemple précis.',
        solution: 'Argument : Limiter le téléphone aide à mieux se concentrer sur les études et le sommeil.\nExemple : Par exemple, un élève qui éteint son téléphone après 20 h révise plus efficacement ses leçons et arrive reposé en classe.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Répondre poliment dans un débat',
        statement: 'Un camarade affirme : « Le sport ne sert à rien au collège, il faut tout remplacer par des mathématiques. » Rédiger une réponse polie et argumentée en 3 lignes.',
        solution: '« Je comprends que les mathématiques soient essentielles pour notre réussite, cependant le sport est tout aussi indispensable : il entretient notre santé, développe l’esprit d’équipe et nous aide à mieux nous concentrer ensuite en classe. »'
      }
    ],
    memo: [
      'S’informer : croiser dictionnaire, encyclopédie, sommaire et index.',
      'Exposé : Introduction (avec plan) → Parties → Conclusion ; parler avec des mots-clés.',
      'Débat : écouter, respecter l’autre, appuyer son opinion sur un argument + un exemple.'
    ],
    lexicon: [
      { term: 'Argument', def: 'Raison logique donnée pour soutenir une opinion ou convaincre un interlocuteur.' },
      { term: 'Index', def: 'Liste alphabétique des thèmes ou noms cités dans un ouvrage avec leurs numéros de pages.' }
    ]
  }
];
