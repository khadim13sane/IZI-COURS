/**
 * 6ème Histoire — Parties 1 et 2 (Leçons 1 à 12).
 * Rédaction originale Daraji · Conforme au programme officiel du Sénégal
 * et Guide d'usage MEN (oct. 2012).
 */

export const LESSONS_6EME_HISTOIRE_PART1 = [
  {
    id: '6eme-hist-01-intro-histoire',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Les civilisations préhistoriques',
    chapter: 'Partie 1 · Leçon 1',
    title: 'Introduction à l’étude de l’histoire',
    description: 'Définition et sources de l’histoire (écrites, orales, archéologiques), chronologie, siècles et intérêt de l’histoire.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'methodologie'],
    objectives: [
      'Définir l’histoire et comprendre son utilité pour le présent et l’avenir.',
      'Distinguer les trois grands types de sources historiques (écrites, orales, matérielles/archéologiques).',
      'Lire et construire une frise chronologique et convertir une année en siècle.'
    ],
    prerequisites: ['Savoir lire des dates et compter jusqu’à 2 000.'],
    sections: [
      {
        id: 'sec-6h1-sources',
        title: '1. Définition, sources de l’histoire et chronologie',
        diagram: 'historyTimeline',
        paragraphs: [
          'L’histoire est la science qui étudie le passé des sociétés humaines à partir des traces qu’elles ont laissées. Au Sénégal, la mémoire du passé est transmise à la fois par les livres, par les monuments anciens et par les récits des griots et des anciens.',
          'Pour ne pas se tromper d’époque, l’historien classe les événements dans l’ordre du temps (chronologie) à l’aide de siècles (100 ans) et de millénaires (1 000 ans).'
        ],
        table: {
          headers: ['Type de source', 'Exemples concrets au Sénégal et en Afrique', 'Discipline associée'],
          rows: [
            ['Sources écrites', 'Livres anciens, manuscrits de Tombouctou, archives, journaux', 'Paléographie, histoire'],
            ['Sources orales', 'Récits des griots, chants, généalogies, contes historiques', 'Tradition orale'],
            ['Sources matérielles (muettes)', 'Mégalithes de Sine Ngayène, poteries, outils en pierre, ruines', 'Archéologie']
          ]
        },
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Trouver le siècle d’une année',
            body: '• Si l’année finit par 00 (ex. 1900), le siècle est le nombre des centaines : 19e siècle.\n• Sinon, prends le nombre des centaines et ajoute 1 : en 2026 → 20 + 1 = 21e siècle ; en 1960 → 19 + 1 = 20e siècle.'
          }
        ]
      },
      {
        id: 'sec-6h1-frise',
        title: '2. Lire une frise chronologique et distinguer faits et hypothèses',
        paragraphs: [
          'Sur une frise chronologique, le temps s’écoule de gauche à droite : les dates avant Jésus-Christ (av. J.-C.) décroissent jusqu’à l’an 1 (exemple : 3 000 av. J.-C. est plus ancien que 500 av. J.-C.), puis les dates après J.-C. augmentent.',
          'L’historien croise plusieurs sources pour distinguer un fait établi (prouvé par des archives ou des fouilles datées) d’une légende ou d’une hypothèse qui reste à confirmer.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Avant J.-C., plus le nombre est grand, plus la date est ancienne : 1 500 av. J.-C. est AVANT 800 av. J.-C. !\n2) L’année 1900 appartient au XIXe siècle (et non au XXe siècle, qui commence en 1901).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h1-1', question: 'À quelle catégorie appartiennent les récits transmis de bouche à oreille par les griots ?', options: ['Sources écrites', 'Sources orales', 'Sources chimiques'], correctIndex: 1, explanation: 'Les récits chantés ou racontés de génération en génération sont des sources orales.' },
      { id: 'q-6h1-2', question: 'À quel siècle appartient l’année 1960 (indépendance du Sénégal) ?', options: ['19e siècle', '20e siècle', '21e siècle'], correctIndex: 1, explanation: '19 + 1 = 20 → 20e siècle (en chiffres romains : XXe siècle).' },
      { id: 'q-6h1-3', question: 'Quel spécialiste fouille le sol pour retrouver des objets anciens ?', options: ['L’archéologue', 'Le météorologue', 'Le botaniste'], correctIndex: 0, explanation: 'L’archéologue étudie les vestiges matériels enfouis dans le sol.' },
      { id: 'q-6h1-4', question: 'Un millénaire dure :', options: ['100 ans', '1 000 ans', '10 ans'], correctIndex: 1, explanation: 'Un siècle = 100 ans ; un millénaire = 1 000 ans.' }
    ],
    exercises: [
      { id: 'ex-6h1-1', title: 'Exercice 1 — Classer les sources', statement: 'Classe : une lettre de 1920, une pointe de flèche en silex, le récit d’un ancien sur la fondation du village.', solution: 'Lettre = source écrite ; pointe de flèche = source matérielle (archéologique) ; récit d’un ancien = source orale.' },
      { id: 'ex-6h1-2', title: 'Exercice 2 — Calculer le siècle', statement: 'À quel siècle appartiennent les années : 476 ; 1492 ; 1800 ; 2026 ?', solution: '476 → Ve siècle ; 1492 → XVe siècle ; 1800 → XVIIIe siècle ; 2026 → XXIe siècle.' },
      { id: 'ex-6h1-3', title: 'Exercice 3 — Intérêt de l’histoire', statement: 'Explique en 2 phrases pourquoi il est utile d’étudier l’histoire.', solution: 'L’histoire permet de connaître nos racines et les civilisations passées, et de mieux comprendre le monde d’aujourd’hui pour préparer l’avenir.' },
      { id: 'ex-6h1-4', title: 'Exercice 4 — Siècles et sources au Sénégal', statement: '1) Donne le siècle de chacune des années suivantes : 1895 (création de l’Afrique-Occidentale française, l’AOF) et 1960 (indépendance du Sénégal).\n2) Calcule le nombre d’années entre 1960 et 2026.\n3) Classe ces trois sources en sources écrites, orales ou matérielles : un registre d’état civil d’une commune ; le récit d’un griot sur l’histoire d’un village ; un cercle de pierres dressées dans le Sine.', solution: '1) 1895 : 18 + 1 = 19e siècle. 1960 : 19 + 1 = 20e siècle.\n2) 2026 − 1960 = 66 ans.\n3) Le registre d’état civil est une source écrite ; le récit du griot est une source orale ; le cercle de pierres est une source matérielle (archéologique).' }
    ],
    memo: ['3 sources : écrites, orales, matérielles (archéologiques).', 'Année → siècle : nombre de centaines + 1 (sauf si finit par 00).'],
    lexicon: [{ term: 'Chronologie', def: 'Science qui classe les événements dans l’ordre de leur succession dans le temps.' }]
  },

  {
    id: '6eme-hist-02-prehistoire-divisions',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Les civilisations préhistoriques',
    chapter: 'Partie 1 · Leçon 2',
    title: 'La préhistoire : les grandes divisions',
    description: 'Passage de la préhistoire à l’histoire (invention de l’écriture), Paléolithique, Mésolithique, Néolithique et âges des métaux.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'prehistoire'],
    objectives: [
      'Situer la préhistoire avant l’invention de l’écriture (vers 3 000 av. J.-C.).',
      'Connaître les grandes divisions de la préhistoire (Paléolithique, Mésolithique, Néolithique) et de la protohistoire (âges des métaux).'
    ],
    prerequisites: ['Connaître les sources matérielles de l’histoire (Leçon 1).'],
    sections: [
      {
        id: 'sec-6h2-div',
        title: '1. De l’apparition de l’Homme à l’écriture',
        paragraphs: [
          'La préhistoire est la très longue période qui commence avec l’apparition des premiers hommes et se termine avec l’invention de l’écriture (vers 3 000 ans avant J.-C.). Comme il n’y avait pas de textes écrits, on connaît cette époque grâce à l’archéologie.'
        ],
        table: {
          headers: ['Période', 'Signification', 'Techniques principales'],
          rows: [
            ['Paléolithique', 'Âge de la pierre taillée', 'Chasse, pêche, cueillette, vie nomade, maîtrise du feu'],
            ['Mésolithique', 'Période intermédiaire', 'Outils plus fins (microlithes), début de sédentarisation'],
            ['Néolithique', 'Âge de la pierre polie', 'Agriculture, élevage, poterie, villages sédentaires'],
            ['Protohistoire (Âge des métaux)', 'Transition avant l’écriture locale', 'Travail du cuivre, du bronze, puis du fer']
          ]
        }
      },
      {
        id: 'sec-6h2-revolution',
        title: '2. Du mode de vie nomade au village néolithique',
        paragraphs: [
          'Pendant le Paléolithique, les groupes humains sont nomades : ils suivent le gibier et récoltent des fruits sauvages tout en s’abritant sous des grottes ou des campements légers. La maîtrise du feu (cuisson, chauffage, protection) constitue un progrès décisif.',
          'Au Néolithique, en cultivant des céréales et en domestiquant des animaux, l’Homme devient producteur de sa nourriture et s’installe durablement dans des villages (sédentarisation). La protohistoire fait ensuite le lien grâce à la métallurgie du cuivre, du bronze et du fer.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Ne confonds pas Paléolithique (pierre taillée par éclats, vie nomade) et Néolithique (pierre polie, agriculture, élevage, villages sédentaires).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h2-1', question: 'Quel événement marque la fin de la préhistoire et le début de l’histoire ?', options: ['L’invention de l’écriture', 'La découverte du feu', 'La construction des routes modernes'], correctIndex: 0, explanation: 'L’invention de l’écriture (vers 3 000 av. J.-C.) ouvre la période historique.' },
      { id: 'q-6h2-2', question: 'Que signifie le mot « Paléolithique » ?', options: ['Âge de la pierre polie', 'Âge de la pierre taillée', 'Âge du fer'], correctIndex: 1, explanation: 'Paléo = ancien ; lithos = pierre → âge de la pierre taillée.' },
      { id: 'q-6h2-3', question: 'À quelle période apparaissent l’agriculture et l’élevage ?', options: ['Au Paléolithique', 'Au Néolithique', 'Au XXe siècle'], correctIndex: 1, explanation: 'La « révolution néolithique » marque le passage à l’agriculture, l’élevage et la vie sédentaire.' },
      { id: 'q-6h2-4', question: 'Pourquoi appelle-t-on la protohistoire une période de transition ?', options: ['Les sociétés travaillent déjà les métaux mais n’ont pas encore d’écriture propre', 'Il n’y a aucun être humain', 'Elle dure seulement 10 ans'], correctIndex: 0, explanation: 'Durant la protohistoire, les sociétés connaissent la métallurgie (fer, bronze) sans écriture locale.' }
    ],
    exercises: [
      { id: 'ex-6h2-1', title: 'Exercice 1 — Ordre chronologique', statement: 'Classe dans l’ordre du plus ancien au plus récent : Âge des métaux, Paléolithique, Néolithique.', solution: '1) Paléolithique → 2) Néolithique → 3) Âge des métaux.' },
      { id: 'ex-6h2-2', title: 'Exercice 2 — Nomade ou sédentaire ?', statement: 'Explique la différence entre le mode de vie des hommes du Paléolithique et celui des hommes du Néolithique.', solution: 'Au Paléolithique, les hommes sont nomades (ils se déplacent pour chasser et cueillir). Au Néolithique, ils deviennent sédentaires (ils cultivent la terre, élèvent des animaux et vivent dans des villages).' },
      { id: 'ex-6h2-3', title: 'Exercice 3 — Vocabulaire', statement: 'Que signifie « av. J.-C. » sur une frise chronologique ?', solution: '« Avant Jésus-Christ » : cela sert à dater les événements antérieurs à l’an 1 du calendrier courant.' },
      { id: 'ex-6h2-4', title: 'Exercice 4 — Classer des objets découverts au Sénégal', statement: 'Des archéologues découvrent trois objets sur des sites du Sénégal : un galet taillé servant d’outil, une poterie décorée et un outil en fer.\n1) Associe chaque objet à une période : Paléolithique, Néolithique ou âges des métaux (protohistoire).\n2) Peut-on ranger ces objets dans l’ordre chronologique ? Donne cet ordre.\n3) L’écriture apparaît vers 3 000 ans avant J.-C. Combien d’années environ nous séparent de cette date ? Justifie que ces trois objets sont des traces qui n’ont pas besoin de textes pour être étudiés.', solution: '1) Galet taillé : Paléolithique. Poterie décorée : Néolithique. Outil en fer : âges des métaux (protohistoire).\n2) Oui : galet taillé (Paléolithique), puis poterie (Néolithique), puis outil en fer (âges des métaux).\n3) 3 000 + 2 026 = 5 026, soit environ 5 000 ans. Ces objets sont des sources matérielles : l’archéologie les étudie sans textes, ce qui est nécessaire pour la préhistoire.' }
    ],
    memo: ['Préhistoire = avant l’écriture : Paléolithique (pierre taillée) → Mésolithique → Néolithique (pierre polie).'],
    lexicon: [{ term: 'Sédentaire', def: 'Qui vit de façon fixe dans un village ou une maison, sans se déplacer sans cesse.' }]
  },

  {
    id: '6eme-hist-03-prehistoire-africaine',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Les civilisations préhistoriques',
    chapter: 'Partie 1 · Leçon 3',
    title: 'La préhistoire africaine : Paléolithique et Néolithique',
    description: 'L’Afrique, berceau de l’humanité (grands sites fossiles), outils paléolithiques et art rupestre / agriculture néolithiques.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'afrique'],
    objectives: [
      'Comprendre pourquoi l’Afrique est appelée le « berceau de l’humanité ».',
      'Décrire les progrès techniques du Paléolithique africain (galets aménagés, bifaces, feu).',
      'Identifier les grandes transformations du Néolithique en Afrique (élevage au Sahara vert, céréales, céramique, art rupestre).'
    ],
    prerequisites: ['Connaître les divisions de la préhistoire (Leçon 2).'],
    sections: [
      {
        id: 'sec-6h3-berceau',
        title: '1. L’Afrique, berceau de l’humanité',
        paragraphs: [
          'Les plus anciens restes d’hominidés et d’outils taillés connus dans le monde ont été découverts en Afrique (notamment en Afrique de l’Est : Olduvai en Tanzanie, vallée de l’Omo et Hadar en Éthiopie — comme « Lucy » —, ainsi qu’au Tchad avec Toumaï).',
          'Au Paléolithique, les groupes humains taillent la pierre (galets aménagés, bifaces), chassent, cueillent et maîtrisent le feu. Au Néolithique, alors que le Sahara était encore vert et parcouru de rivières, des populations pratiquent l’élevage, la pêche, la culture du mil ou du sorgho, la poterie et réalisent de remarquables peintures et gravures rupestres (Tassili n’Ajjer).'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'À retenir',
            body: 'L’Afrique est le continent où l’humanité est apparue et s’est d’abord développée avant de peupler les autres continents.'
          }
        ]
      },
      {
        id: 'sec-6h3-tech',
        title: '2. Outils, art rupestre et transformations du Néolithique africain',
        paragraphs: [
          'Les archéologues datent les couches de terrain où se trouvent les outils (galets aménagés de l’Oldowayen, bifaces de l’Acheuléen) afin de reconstituer les progrès techniques sans inventer de récits.',
          'Entre 8 000 et 3 000 av. J.-C., le Sahara humide abrite des pêcheurs, des éleveurs de bovins et des agriculteurs qui modèlent la céramique et gravent des scènes de vie sur les rochers (Tassili, Ennedi).'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Le Sahara n’a pas toujours été un désert : les peintures rupestres de troupeaux et de girafes sont des preuves matérielles d’un Sahara autrefois humide et verdoyant.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h3-1', question: 'Pourquoi appelle-t-on l’Afrique le « berceau de l’humanité » ?', options: ['On y a trouvé les plus anciens fossiles d’hominidés et outils préhistoriques', 'C’est le continent le plus froid', 'L’écriture y est née en 2000'], correctIndex: 0, explanation: 'Les découvertes archéologiques (Éthiopie, Tanzanie, Kenya, Tchad) montrent que les plus anciens ancêtres de l’Homme vivaient en Afrique.' },
      { id: 'q-6h3-2', question: 'Quel outil est typique du Paléolithique ?', options: ['Le biface en pierre taillée', 'La charrue en acier', 'Le moteur'], correctIndex: 0, explanation: 'Le biface est une pierre taillée sur ses deux faces.' },
      { id: 'q-6h3-3', question: 'Que montrent les peintures rupestres du Sahara néolithique ?', options: ['Des troupeaux de bœufs, des chasseurs et un Sahara alors humide', 'Des immeubles modernes', 'Des trains'], correctIndex: 0, explanation: 'Avant sa désertification, le Sahara abritait des lacs, des animaux sauvages et des éleveurs.' },
      { id: 'q-6h3-4', question: 'Quelle invention majeure apparaît au Néolithique africain pour cuire et conserver les aliments ?', options: ['La poterie (céramique)', 'L’imprimerie', 'Le plastique'], correctIndex: 0, explanation: 'Les récipients en terre cuite (poterie) accompagnent la vie sédentaire.' }
    ],
    exercises: [
      { id: 'ex-6h3-1', title: 'Exercice 1 — Document archéologique', statement: 'On retrouve en Afrique de l’Est un outil en pierre taillé sur deux faces vieux de plus d’un million d’années. Quel est cet outil et de quelle période date-t-il ?', solution: 'C’est un biface ; il date du Paléolithique.' },
      { id: 'ex-6h3-2', title: 'Exercice 2 — Le Sahara au Néolithique', statement: 'Explique pourquoi on trouve des dessins de girafes et de pirogues dans le désert du Sahara.', solution: 'Au Néolithique, le climat du Sahara était humide et verdoyant, avec des rivières, des lacs et une faune abondante.' },
      { id: 'ex-6h3-3', title: 'Exercice 3 — Synthèse', statement: 'Cite 3 apports du Néolithique en Afrique.', solution: '1) L’agriculture (mil, sorgho) ; 2) L’élevage ; 3) La poterie et le polissage de la pierre.' },
      { id: 'ex-6h3-4', title: 'Exercice 4 — Du Sahara vert au Sahel', statement: 'Au Néolithique, le Sahara est encore vert : on y trouve des rivières, du bétail, des poissons et des peintures sur les rochers.\n1) Cite deux activités des hommes du Sahara néolithique.\n2) Quel changement du climat transforme peu à peu cette région ?\n3) Les historiens pensent que des populations se sont alors déplacées vers le sud, vers le Sahel et l’Afrique de l’Ouest, où coulent des fleuves comme le fleuve Sénégal. Explique pourquoi elles cherchent ces régions.', solution: '1) Par exemple l’élevage et la pêche (ou la culture du mil et du sorgho, la poterie).\n2) Le climat devient plus sec : les rivières disparaissent et le Sahara se transforme en désert.\n3) Les populations ont besoin d’eau, de pâturages et de terres cultivables. Les régions plus au sud et les vallées des fleuves, comme celle du fleuve Sénégal, offrent encore de l’eau et des terres fertiles. Il s’agit d’une hypothèse des historiens, non d’une certitude pour chaque groupe.' }
    ],
    memo: ['Afrique = berceau de l’humanité (fossiles et outils les plus anciens).', 'Néolithique africain : Sahara vert, élevage, poterie, art rupestre.'],
    lexicon: [{ term: 'Art rupestre', def: 'Gravures et peintures réalisées sur les parois rocheuses par les hommes préhistoriques.' }]
  },

  {
    id: '6eme-hist-04-prehistoire-senegal',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Les civilisations préhistoriques',
    chapter: 'Partie 1 · Leçon 4',
    title: 'Préhistoire et protohistoire au Sénégal',
    description: 'Sites paléolithiques et néolithiques (Cap-Vert, Tiémassas, Bel-Air), amas coquilliers du Saloum et cercles mégalithiques.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'senegal'],
    objectives: [
      'Localiser les principaux sites préhistoriques du Sénégal (presqu’île du Cap-Vert, Tiémassas, vallée de la Falémé).',
      'Connaître les grands ensembles protohistoriques du Sénégal : amas coquilliers (Saloum, Casamance), cercles mégalithiques (Sine Ngayène, Wanar) et tumulus.'
    ],
    prerequisites: ['Connaître la préhistoire et la protohistoire (Leçons 2 et 3).'],
    sections: [
      {
        id: 'sec-6h4-sn',
        title: '1. Un territoire habité depuis la préhistoire',
        paragraphs: [
          'Les recherches archéologiques montrent que le territoire actuel du Sénégal est peuplé depuis très longtemps. Au Paléolithique et au Néolithique, des groupes humains ont laissé des outils en pierre taillée et polie dans la presqu’île du Cap-Vert (Fann, Bel-Air, pointe des Almadies), à Tiémassas (près de Mbour) et dans la vallée de la Falémé.',
          'À l’époque protohistorique (avant les premiers récits écrits locaux), des civilisations remarquables se développent au Sénégal, notamment autour du travail du fer et de grands monuments funéraires.'
        ],
        table: {
          headers: ['Vestige protohistorique au Sénégal', 'Région principale', 'Signification'],
          rows: [
            ['Cercles mégalithiques (pierres dressées)', 'Sine Ngayène (Kaolack), Wanar (Kaffrine)', 'Monuments funéraires en latérite taillée (classés à l’UNESCO)'],
            ['Amas coquilliers (kjökkenmöddings)', 'Îles du Saloum, Basse-Casamance', 'Buttes de coquillages accumulés servant parfois de sépultures'],
            ['Tumulus (mbanaar)', 'Centre et Nord du Sénégal', 'Tertres de terre recouvrant des tombes anciennes']
          ]
        }
      },
      {
        id: 'sec-6h4-patrimoine',
        title: '2. Ce que révèlent ces vestiges sur les sociétés anciennes',
        paragraphs: [
          'La présence d’outils en fer, de perles, de poteries décorées et de tombes monumentales sous les cercles mégalithiques de Sénégambie prouve l’existence de sociétés déjà hiérarchisées, dotées d’artisans spécialisés et de rites funéraires organisés il y a plus de mille ans.',
          'Classés au patrimoine mondial de l’UNESCO, les sites de Sine Ngayène et de Wanar, tout comme les amas coquilliers du Saloum, doivent être protégés contre le pillage et les dégradations.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Les amas coquilliers du Saloum ne sont pas de simples tas naturels déposés par la mer : ce sont des constructions humaines accumulées pendant des siècles autour d’habitats et de sépultures.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h4-1', question: 'Dans quelle zone trouve-t-on les célèbres cercles mégalithiques sénégalais ?', options: ['Sine Ngayène et Wanar (centre du Sénégal)', 'Saint-Louis uniquement', 'Cap Skirring'], correctIndex: 0, explanation: 'Les cercles mégalithiques de Sénégambie (Sine Ngayène, Wanar) se situent dans le centre du pays.' },
      { id: 'q-6h4-2', question: 'Où se trouvent principalement les grands amas coquilliers ?', options: ['Dans le delta du Saloum et en Casamance', 'Dans le Ferlo sec', 'Sur les collines de Kédougou'], correctIndex: 0, explanation: 'Les populations côtières et estuariennes ont accumulé d’immenses amas de coquillages.' },
      { id: 'q-6h4-3', question: 'Qu’est-ce qu’un mégalithe ?', options: ['Un monument fait de grandes pierres dressées', 'Une pirogue en bois', 'Un manuscrit sur papyrus'], correctIndex: 0, explanation: 'Méga = grand ; lithos = pierre.' },
      { id: 'q-6h4-4', question: 'Le site de Tiémassas est célèbre pour ses vestiges :', options: ['De la préhistoire (outils en pierre)', 'De l’époque romaine', 'Du XXIe siècle'], correctIndex: 0, explanation: 'Tiémassas (Petite Côte) est un site majeur de la préhistoire sénégalaise.' }
    ],
    exercises: [
      { id: 'ex-6h4-1', title: 'Exercice 1 — Localiser sur la carte', statement: 'Cite 3 sites préhistoriques ou protohistoriques du Sénégal et la région où ils se trouvent.', solution: '1) Cap-Vert / Dakar (Fann, Bel-Air) ; 2) Tiémassas (Mbour/Thiès) ; 3) Sine Ngayène (Kaolack) ou Wanar (Kaffrine) ou îles du Saloum (Fatick).' },
      { id: 'ex-6h4-2', title: 'Exercice 2 — Mégalithes', statement: 'Pourquoi les cercles mégalithiques de Sine Ngayène montrent-ils une société bien organisée ?', solution: 'Tailler, transporter et dresser de lourds blocs de latérite demandait un travail collectif organisé, des outils en fer et des croyances funéraires partagées.' },
      { id: 'ex-6h4-3', title: 'Exercice 3 — Protection du patrimoine', statement: 'Pourquoi faut-il protéger les sites archéologiques comme les amas coquilliers et les mégalithes ?', solution: 'Ce sont des traces uniques de notre histoire ancienne : s’ils sont détruits, nous perdons la mémoire de nos ancêtres.' }
    ],
    memo: ['Préhistoire au Sénégal : Cap-Vert, Tiémassas, Falémé.', 'Protohistoire : mégalithes (Sine Ngayène, Wanar), amas coquilliers (Saloum), tumulus.'],
    lexicon: [{ term: 'Mégalithe', def: 'Monument préhistorique ou protohistorique construit avec de grosses pierres dressées.' }]
  },

  {
    id: '6eme-hist-05-visite-sites-musees',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Les civilisations préhistoriques',
    chapter: 'Partie 1 · Leçon 5 (Activité complémentaire)',
    title: 'Visite de sites préhistoriques, de musées (activité complémentaire)',
    description: 'Méthode de préparation d’une visite culturelle (Musée Théodore-Monod d’art africain, Musée des Civilisations noires, site local) et compte rendu.',
    duration: '1 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'methode', 'activite'],
    objectives: [
      'Préparer une grille d’observation avant de visiter un musée ou un site historique.',
      'Respecter les règles de comportement devant des œuvres et vestiges fragiles.',
      'Rédiger un compte rendu structuré après la visite.'
    ],
    prerequisites: ['Connaître les notions de sources matérielles et de patrimoine (Leçons 1 et 4).'],
    sections: [
      {
        id: 'sec-6h5-meth',
        title: '1. Préparer la visite et rédiger le compte rendu',
        paragraphs: [
          'Un musée (comme le Musée des Civilisations noires ou le Musée Théodore-Monod à Dakar, ou un musée régional) conserve des objets authentiques du passé. Pour qu’une visite soit instructive, on prépare des questions à l’avance.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Plan d’un compte rendu de visite',
            body: '1) Présentation : date, lieu visité, nom du guide ou du professeur.\n2) Objets ou vestiges observés : nature, matière (pierre, terre cuite, fer), époque estimée, provenance.\n3) Ce que j’ai appris et apprécié : lien avec la leçon d’histoire.'
          }
        ]
      },
      {
        id: 'sec-6h5-grille',
        title: '2. Grille d’observation et attitude sur le terrain',
        paragraphs: [
          'Sur un site préhistorique (comme Tiémassas ou Sine Ngayène) ou dans une salle de musée, chaque objet porte une étiquette indiquant sa provenance, son matériau et sa datation approximative.',
          'Observer en silence, poser des questions précises au conservateur ou au guide et ne jamais ramasser ni déplacer un vestige sans autorisation permet de préserver le patrimoine pour les générations futures.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Un compte rendu de visite n’est pas une liste de courses : il faut décrire précisément au moins un ou deux objets vus et expliquer ce qu’ils nous apprennent sur le passé.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h5-1', question: 'Pourquoi est-il interdit de toucher les objets exposés dans un musée ?', options: ['Pour ne pas les abîmer ou les fragiliser', 'Parce qu’ils sont imaginaires', 'Pour gagner du temps'], correctIndex: 0, explanation: 'Les objets anciens sont fragiles : les toucher peut les user ou les casser.' },
      { id: 'q-6h5-2', question: 'Que faut-il emporter lors d’une sortie au musée ?', options: ['Un cahier et un stylo pour prendre des notes', 'Un ballon de football', 'Des outils pour creuser'], correctIndex: 0, explanation: 'Un cahier permet de noter les dates, les matériaux et les explications du guide.' },
      { id: 'q-6h5-3', question: 'Dans un compte rendu de visite, on indique toujours :', options: ['La date, le lieu et les objets observés', 'Uniquement le prix du ticket', 'Une histoire inventée'], correctIndex: 0, explanation: 'Le compte rendu reste fidèle aux observations faites sur place.' },
      { id: 'q-6h5-4', question: 'Quel musée de Dakar présente les grandes civilisations africaines et des vestiges anciens ?', options: ['Le Musée des Civilisations noires (et le Musée Théodore-Monod)', 'Un stade sportif', 'Une gare routière'], correctIndex: 0, explanation: 'Dakar abrite notamment le Musée des Civilisations noires et le Musée Théodore-Monod (IFAN).' }
    ],
    exercises: [
      { id: 'ex-6h5-1', title: 'Exercice 1 — Grille d’observation', statement: 'Propose 3 questions à poser au guide devant une vitrine contenant des poteries anciennes.', solution: '1) De quelle région proviennent ces poteries ? 2) De quelle époque datent-elles ? 3) À quoi servaient-elles (cuisine, conservation de l’eau, rites funéraires) ?' },
      { id: 'ex-6h5-2', title: 'Exercice 2 — Règles de visite', statement: 'Cite 2 règles de bonne conduite dans un musée ou sur un site archéologique.', solution: 'Ne pas toucher aux objets/monuments et écouter le guide dans le calme.' },
      { id: 'ex-6h5-3', title: 'Exercice 3 — Mini compte rendu', statement: 'Rédige 4 lignes imaginant le compte rendu d’une visite fictive au musée de ton choix.', solution: 'Vérifier : date + lieu + description d’un objet observé + ce que l’élève a retenu.' },
      { id: 'ex-6h5-4', title: 'Exercice 4 — Remplir une fiche d’objet au musée', statement: 'Lors d’une visite au Musée des Civilisations noires, à Dakar, tu observes une poterie en terre cuite, étiquetée « Saloum, protohistoire ».\n1) Recopie et complète la fiche : nature de l’objet ; matière ; provenance ; époque estimée.\n2) Que peut-on déduire de cette poterie sur la vie des hommes qui l’ont fabriquée ?\n3) Donne deux règles de comportement à respecter devant les objets du musée.', solution: '1) Nature : poterie (récipient). Matière : terre cuite. Provenance : Saloum, au Sénégal. Époque estimée : protohistoire.\n2) Les hommes savaient modeler et cuire l’argile ; ils avaient besoin de récipients pour conserver ou transporter de l’eau ou des aliments, ce qui suggère une vie en groupes installés. Ce sont des hypothèses fondées sur l’objet.\n3) Par exemple : ne pas toucher les objets exposés ; parler à voix basse ; ne pas utiliser de flash sans autorisation.' }
    ],
    memo: ['Une bonne visite se prépare (questions), se vit attentivement (notes) et se résume (compte rendu).'],
    lexicon: [{ term: 'Patrimoine', def: 'Ensemble des biens, monuments et traditions hérités du passé qu’il faut préserver.' }]
  },

  {
    id: '6eme-hist-06-egypte-pharaonique',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Les civilisations antiques africaines',
    chapter: 'Partie 2 · Leçon 6',
    title: 'L’Égypte pharaonique : le pays, les hommes, les grandes périodes',
    description: 'Le Nil (« un don du Nil »), Haute et Basse-Égypte, unification, Ancien, Moyen et Nouvel Empire.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'egypte'],
    objectives: [
      'Situer l’Égypte antique au nord-est de l’Afrique et expliquer le rôle vital du Nil et de ses crues.',
      'Connaître l’unification de la Haute et de la Basse-Égypte par Ménès (Narmer).',
      'Retenir les trois grandes périodes de l’Égypte pharaonique (Ancien, Moyen et Nouvel Empire).'
    ],
    prerequisites: ['Savoir lire une frise chronologique (Leçon 1).'],
    sections: [
      {
        id: 'sec-6h6-nil',
        title: '1. « L’Égypte est un don du Nil » et les grandes périodes',
        paragraphs: [
          'L’historien grec Hérodote disait que l’Égypte est « un don du Nil ». Chaque année, la crue du fleuve dépose un limon noir très fertile qui permet de cultiver blé, orge et lin au milieu du désert.',
          'Vers 3 100 av. J.-C., le roi Narmer (Ménès) unit la Haute-Égypte (au sud) et la Basse-Égypte (delta au nord) et devient le premier pharaon.'
        ],
        table: {
          headers: ['Grande période', 'Repères', 'Faits marquants'],
          rows: [
            ['Ancien Empire', 'v. 2700 – 2200 av. J.-C.', 'Construction des grandes pyramides de Gizeh (Khéops, Khéphren, Mykérinos)'],
            ['Moyen Empire', 'v. 2050 – 1750 av. J.-C.', 'Capitale à Thèbes, grands travaux d’irrigation et essor artistique'],
            ['Nouvel Empire', 'v. 1550 – 1070 av. J.-C.', 'Apogée militaire et culturelle (Hatchepsout, Toutânkhamon, Ramsès II)']
          ]
        }
      },
      {
        id: 'sec-6h6-espace',
        title: '2. Maîtriser les crues du Nil et organiser le royaume',
        paragraphs: [
          'Les paysans égyptiens creusent des canaux d’irrigation et utilisent le chadouf (balancier à seau) pour arroser les terres même lorsque le niveau du Nil baisse.',
          'Entre les trois grands empires, l’Égypte connaît des périodes de troubles (« périodes intermédiaires ») mais l’unité du royaume autour du Nil assure à cette civilisation africaine près de trois millénaires d’histoire.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Sur la carte, la Haute-Égypte est au SUD et la Basse-Égypte est au NORD (delta), car le Nil coule du sud vers le nord !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h6-1', question: 'Pourquoi dit-on que l’Égypte antique est « un don du Nil » ?', options: ['Les crues du Nil déposent un limon fertile qui permet l’agriculture dans le désert', 'Le Nil est rempli d’or liquide', 'Il pleut tous les jours sur le désert'], correctIndex: 0, explanation: 'Sans le Nil et son limon fertile, l’Égypte ne serait qu’un désert.' },
      { id: 'q-6h6-2', question: 'Durant quelle période ont été bâties les grandes pyramides de Gizeh ?', options: ['L’Ancien Empire', 'Le Nouvel Empire', 'Le XXe siècle'], correctIndex: 0, explanation: 'Les pyramides de Gizeh datent de l’Ancien Empire.' },
      { id: 'q-6h6-3', question: 'Où se situe la Haute-Égypte ?', options: ['Au sud (en amont du fleuve)', 'Au nord (dans le delta)', 'En Europe'], correctIndex: 0, explanation: 'Le Nil coule du sud vers le nord : la Haute-Égypte est donc au sud.' },
      { id: 'q-6h6-4', question: 'Qui est considéré comme le premier pharaon unificateur de l’Égypte ?', options: ['Ménès (Narmer)', 'Jules César', 'Hannibal'], correctIndex: 0, explanation: 'Narmer / Ménès a unifié la Haute et la Basse-Égypte.' }
    ],
    exercises: [
      { id: 'ex-6h6-1', title: 'Exercice 1 — Lire un texte historique', statement: '« Quand le Nil déborde, les champs sont recouverts d’eau puis d’une boue noire fertile : c’est le limon. » Quel bienfait la crue apporte-t-elle aux paysans ?', solution: 'Elle arrose les terres et dépose le limon fertile permettant de bonnes récoltes.' },
      { id: 'ex-6h6-2', title: 'Exercice 2 — Frise chronologique', statement: 'Range dans l’ordre : Nouvel Empire, Ancien Empire, Moyen Empire.', solution: '1) Ancien Empire → 2) Moyen Empire → 3) Nouvel Empire.' },
      { id: 'ex-6h6-3', title: 'Exercice 3 — Orientation', statement: 'Pourquoi la Basse-Égypte est-elle au nord de la Haute-Égypte ?', solution: 'Parce que le Nil prend sa source au sud et coule vers le nord jusqu’à la mer Méditerranée.' },
      { id: 'ex-6h6-4', title: 'Exercice 4 — Le Nil et le fleuve Sénégal', statement: 'Hérodote disait que l’Égypte est « un don du Nil » : chaque année, la crue dépose un limon fertile. Dans la vallée du fleuve Sénégal, les paysans pratiquent aussi la culture de décrue sur les terres inondées, appelées « walo ».\n1) Explique pourquoi la crue du Nil permet de cultiver au milieu du désert.\n2) Donne une ressemblance entre l’Égypte et la vallée du fleuve Sénégal.\n3) Le roi Narmer unifie l’Égypte vers 3 100 av. J.-C. Calcule environ combien d’années séparent cette date de 2026.', solution: '1) La crue inonde les terres, puis elle se retire en laissant un limon noir très fertile ; avec les canaux et le chadouf, les paysans arrosent et cultivent blé, orge et lin.\n2) Dans les deux cas, l’agriculture dépend de la crue d’un fleuve et de la terre fertile laissée après l’inondation.\n3) 3 100 + 2 026 = 5 126 ans, soit environ 5 100 ans.' }
    ],
    memo: ['Le Nil nourrit l’Égypte (crue + limon).', '3 périodes : Ancien Empire (pyramides), Moyen Empire, Nouvel Empire (Ramsès II).'],
    lexicon: [{ term: 'Pharaon', def: 'Roi de l’Égypte antique, considéré comme un dieu vivant et le garant de l’ordre.' }]
  },

  {
    id: '6eme-hist-07-civilisation-egyptienne',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Les civilisations antiques africaines',
    chapter: 'Partie 2 · Leçon 7',
    title: 'La civilisation égyptienne',
    description: 'Société hiérarchisée (pharaon, scribes, paysans), polythéisme, momification, hiéroglyphes et sciences.',
    duration: '1 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'egypte'],
    objectives: [
      'Décrire la pyramide sociale de l’Égypte antique (pharaon, prêtres/nobles, scribes, artisans, paysans).',
      'Expliquer les croyances religieuses (polythéisme, vie après la mort, momification).',
      'Connaître les apports culturels et scientifiques (hiéroglyphes, papyrus, médecine, géométrie).'
    ],
    prerequisites: ['Situer l’Égypte pharaonique (Leçon 6).'],
    sections: [
      {
        id: 'sec-6h7-civ',
        title: '1. Société, religion et savoirs en Égypte antique',
        paragraphs: [
          'Au sommet de la société règne le pharaon. Sous lui travaillent les prêtres, les hauts fonctionnaires, les scribes (qui maîtrisent l’écriture sacrée des hiéroglyphes sur papyrus), les artisans, puis la grande majorité de paysans.',
          'Les Égyptiens sont polythéistes (Rê, Osiris, Isis, Horus, Anubis) et croient à une vie après la mort : c’est pourquoi ils embaument les corps (momification) pour les préserver.'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'Apports scientifiques',
            body: 'Les Égyptiens ont développé le calendrier solaire de 365 jours, l’arpentage (géométrie pour retracer les champs après la crue du Nil) et des connaissances avancées en médecine.'
          }
        ]
      },
      {
        id: 'sec-6h7-au-dela',
        title: '2. Culte des morts, jugement de l’âme et pyramide sociale',
        paragraphs: [
          'Selon la croyance égyptienne, après la mort, l’âme est jugée devant Osiris lors de la pesée du cœur face à la plume de Maât (déesse de la vérité et de la justice). Pour accéder à la vie éternelle, le corps doit être conservé par la momification et déposé dans un tombeau (mastaba, pyramide ou hypogée dans la Vallée des Rois).',
          'La société reste très inégalitaire : une minorité instruite (prêtres, hauts fonctionnaires, scribes) encadre le travail des paysans qui cultivent la terre et participent aux grands chantiers royaux pendant la saison des crues.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Les hiéroglyphes ne servaient pas seulement à décorer : c’était une véritable écriture combinant signes-images et signes-sons, déchiffrée en 1822 grâce à la pierre de Rosette.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h7-1', question: 'Comment s’appelle l’écriture égyptienne composée de dessins et de signes ?', options: ['Les hiéroglyphes', 'L’alphabet latin', 'Le cunéiforme'], correctIndex: 0, explanation: 'Les hiéroglyphes sont l’écriture sacrée de l’Égypte antique.' },
      { id: 'q-6h7-2', question: 'Pourquoi les Égyptiens momifiaient-ils les défunts ?', options: ['Pour préserver le corps en vue de la vie après la mort', 'Pour décorer les champs', 'Pour faire du papier'], correctIndex: 0, explanation: 'Ils croyaient que l’âme avait besoin d’un corps intact dans l’au-delà.' },
      { id: 'q-6h7-3', question: 'Qui savait lire, écrire et compter pour aider le pharaon à administrer le pays ?', options: ['Les scribes', 'Les paysans uniquement', 'Les soldats étrangers'], correctIndex: 0, explanation: 'Les scribes tenaient les comptes des récoltes et des impôts.' },
      { id: 'q-6h7-4', question: 'Dire que les Égyptiens étaient polythéistes signifie qu’ils :', options: ['Croyaient en plusieurs dieux', 'Ne croyaient en aucun dieu', 'Croyaient en un seul dieu'], correctIndex: 0, explanation: 'Poly = plusieurs ; théos = dieu.' }
    ],
    exercises: [
      { id: 'ex-6h7-1', title: 'Exercice 1 — Pyramide sociale', statement: 'Classe du plus puissant au plus humble : paysans, pharaon, scribes.', solution: '1) Pharaon → 2) Scribes → 3) Paysans.' },
      { id: 'ex-6h7-2', title: 'Exercice 2 — Lien avec les maths', statement: 'Pourquoi les Égyptiens ont-ils développé la géométrie (arpentage) ?', solution: 'Parce que chaque année la crue du Nil effaçait les limites des champs, qu’il fallait mesurer et retracer après la décrue.' },
      { id: 'ex-6h7-3', title: 'Exercice 3 — Support d’écriture', statement: 'Sur quelle plante poussant au bord du Nil écrivait-on en Égypte ?', solution: 'Le papyrus.' },
      { id: 'ex-6h7-4', title: 'Exercice 4 — Scribes et griots, gardiens de la mémoire', statement: 'En Égypte, les scribes écrivent en hiéroglyphes sur du papyrus. Au Sénégal, les griots conservent et transmettent la mémoire par la parole.\n1) Pourquoi le scribe est-il important dans la société égyptienne ?\n2) Donne une ressemblance et une différence entre un scribe et un griot.\n3) Un papyrus et le récit d’un griot sont-ils des sources du même type ? Justifie.', solution: '1) Les scribes maîtrisent l’écriture : ils tiennent les comptes, notent les ordres du pharaon et les récits ; ils sont placés au-dessus des artisans et des paysans.\n2) Ressemblance : tous deux gardent et transmettent la mémoire d’une société. Différence : le scribe utilise l’écriture et un support (papyrus), le griot utilise la parole.\n3) Non : le papyrus est une source écrite, le récit du griot est une source orale.' }
    ],
    memo: ['Hiéroglyphes sur papyrus ; Polythéisme ; Momification ; Calendrier de 365 jours.'],
    lexicon: [{ term: 'Polythéisme', def: 'Religion qui reconnaît plusieurs dieux.' }]
  },

  {
    id: '6eme-hist-08-nubie',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Les civilisations antiques africaines',
    chapter: 'Partie 2 · Leçon 8',
    title: 'La Nubie antique',
    description: 'Le royaume de Koush (Kerma, Napata, Méroé), échanges avec l’Égypte, pharaons noirs (XXVe dynastie) et métallurgie du fer.',
    duration: '1 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'afrique', 'nubie'],
    objectives: [
      'Situer la Nubie (royaume de Koush) au sud de l’Égypte, le long du Nil (actuel Soudan).',
      'Connaître les grandes capitales nubiennes (Kerma, Napata, Méroé) et l’épisode des pharaons koushites (XXVe dynastie).',
      'Comprendre l’importance de la métallurgie du fer à Méroé.'
    ],
    prerequisites: ['Connaître l’Égypte pharaonique (Leçon 6).'],
    sections: [
      {
        id: 'sec-6h8-koush',
        title: '1. Le royaume de Koush : de Kerma à Méroé',
        paragraphs: [
          'Au sud de l’Égypte (entre la 1re et la 6e cataracte du Nil, dans l’actuel Soudan) s’est développée la brillante civilisation de Nubie, aussi appelée royaume de Koush. Riche en or, en ivoire, en ébène et en bétail, la Nubie a entretenu à la fois des échanges commerciaux et des rivalités avec l’Égypte.',
          'Au VIIIe siècle av. J.-C., les rois nubiens de Napata (comme Piânkhy et Taharqa) conquièrent l’Égypte et forment la XXVe dynastie (« pharaons noirs »). Plus tard, la capitale se déplace à Méroé, qui devient un grand centre de fabrication du fer et développe sa propre écriture méroïtique.'
        ]
      },
      {
        id: 'sec-6h8-meroe',
        title: '2. Originalité de la civilisation méroïtique et héritage',
        paragraphs: [
          'Si la Nubie emprunte d’abord certains modèles à l’Égypte (pyramides plus étroites et pointues, culte d’Amon), elle affirme son identité propre à Méroé : culte du dieu lion Apédémak, rôle politique exceptionnel des reines mères (les Candaces) et maîtrise précoce de la sidérurgie.',
          'Les nombreux vestiges de hauts-fourneaux retrouvés autour de Méroé témoignent de l’importance du fer pour l’agriculture, l’artisanat et l’armement.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'La Nubie n’était pas une simple province soumise à l’Égypte : à plusieurs reprises, et notamment sous la XXVe dynastie, ce sont les rois de Koush qui ont dirigé l’Égypte entière !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h8-1', question: 'Où se situait la Nubie antique par rapport à l’Égypte ?', options: ['Au sud de l’Égypte (actuel Soudan)', 'Au nord en Europe', 'En Asie'], correctIndex: 0, explanation: 'La Nubie s’étendait au sud de l’Égypte le long du Nil.' },
      { id: 'q-6h8-2', question: 'Quelle cité nubienne était célèbre pour son travail du fer ?', options: ['Méroé', 'Athènes', 'Carthage'], correctIndex: 0, explanation: 'Méroé possédait d’importants hauts-fourneaux pour travailler le fer.' },
      { id: 'q-6h8-3', question: 'Comment appelle-t-on la dynastie des rois nubiens qui ont régné sur l’Égypte ?', options: ['La XXVe dynastie', 'La Ire dynastie', 'L’Empire romain'], correctIndex: 0, explanation: 'Les souverains de Napata (Piânkhy, Taharqa) constituent la XXVe dynastie.' },
      { id: 'q-6h8-4', question: 'Les reines puissantes de Méroé portaient le titre de :', options: ['Candaces', 'Consuls', 'Scribes'], correctIndex: 0, explanation: 'Les Candaces étaient des reines influentes du royaume de Méroé.' }
    ],
    exercises: [
      { id: 'ex-6h8-1', title: 'Exercice 1 — Capitales', statement: 'Cite les trois grandes capitales successives de la Nubie antique.', solution: 'Kerma, puis Napata, puis Méroé.' },
      { id: 'ex-6h8-2', title: 'Exercice 2 — Richesses', statement: 'Quelles richesses faisaient de la Nubie un partenaire commercial majeur de l’Égypte ?', solution: 'L’or, l’ivoire, l’ébène, les peaux et plus tard le fer.' },
      { id: 'ex-6h8-3', title: 'Exercice 3 — Échanges culturels', statement: 'Cite un élément culturel que l’on retrouve à la fois en Égypte et en Nubie.', solution: 'La construction de pyramides (plus pointues à Méroé) et certains cultes (comme Amon).' },
      { id: 'ex-6h8-4', title: 'Exercice 4 — Méroé et le travail du fer', statement: 'Méroé, en Nubie, est un grand centre de fabrication du fer. Au Sénégal, des sites de la protohistoire, avec leurs cercles mégalithiques et leurs tombes, ont livré des outils en fer.\n1) Cite deux objets utiles que l’on peut fabriquer en fer.\n2) Pourquoi la maîtrise du fer donne-t-elle un avantage à un peuple ?\n3) Que montre la présence du fer à la fois en Nubie et en Afrique de l’Ouest ?', solution: '1) Par exemple des houes ou des outils pour cultiver, des lames, des armes, des pointes de flèche.\n2) Les outils en fer sont plus solides : on défriche et on cultive plus facilement, on chasse mieux et on dispose d’armes plus efficaces.\n3) Les techniques et les idées circulaient en Afrique : le travail du fer s’est diffusé sur de grandes distances, ce qui montre que les régions d’Afrique n’étaient pas isolées les unes des autres.' }
    ],
    memo: ['Nubie (Koush) au sud de l’Égypte : Kerma → Napata (XXVe dynastie) → Méroé (fer, Candaces).'],
    lexicon: [{ term: 'Cataracte', def: 'Zone de rapides rocheux sur le cours du Nil.' }]
  },

  {
    id: '6eme-hist-09-ethiopie',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Les civilisations antiques africaines',
    chapter: 'Partie 2 · Leçon 9',
    title: 'L’Éthiopie antique',
    description: 'Le royaume d’Axoum : carrefour commercial sur la mer Rouge, stèles monumentales, monnaie et christianisation sous Ezana.',
    duration: '1 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'afrique', 'axoum'],
    objectives: [
      'Localiser le royaume d’Axoum dans la Corne de l’Afrique (Éthiopie/Érythrée actuelles) près de la mer Rouge.',
      'Expliquer la puissance commerciale d’Axoum (port d’Adoulis, monnaie, écriture guèze) et ses monuments (stèles).',
      'Retenir l’adoption du christianisme au IVe siècle sous le roi Ezana.'
    ],
    prerequisites: ['Situer la mer Rouge et le nord-est de l’Afrique (Leçon 6).'],
    sections: [
      {
        id: 'sec-6h9-axoum',
        title: '1. Le royaume d’Axoum, puissance de la mer Rouge',
        paragraphs: [
          'Dans les hauts plateaux de la Corne de l’Afrique, le royaume d’Axoum s’épanouit du Ier au VIIe siècle de notre ère. Grâce au port d’Adoulis sur la mer Rouge, Axoum commerce avec l’Égypte, le monde méditerranéen, l’Arabie et l’Inde (ivoire, or, encens).',
          'Preuve de sa puissance, Axoum frappe sa propre monnaie en or, argent et bronze, élève de grandes stèles sculptées en pierre et utilise l’écriture guèze. Au IVe siècle, le roi Ezana adopte le christianisme comme religion officielle du royaume.'
        ]
      },
      {
        id: 'sec-6h9-heritage',
        title: '2. Rayonnement religieux, écriture et monuments d’Axoum',
        paragraphs: [
          'Sous l’impulsion du roi Ezana au IVe siècle, le christianisme s’enracine durablement dans les hauts plateaux éthiopiens, donnant naissance à une tradition culturelle et religieuse originale qui marque encore l’Éthiopie moderne.',
          'Les inscriptions royales gravées en guèze, en sabéen et en grec sur les stèles d’Axoum montrent l’ouverture de ce royaume africain aux échanges internationaux entre mer Rouge, vallée du Nil et océan Indien.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Ne confonds pas Axoum (en Éthiopie/Érythrée, sur la mer Rouge, christianisé au IVe siècle) avec la Nubie de Méroé (au Soudan, le long du Nil).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h9-1', question: 'Quel était le grand port maritime du royaume d’Axoum sur la mer Rouge ?', options: ['Adoulis', 'Carthage', 'Dakar'], correctIndex: 0, explanation: 'Adoulis ouvrait Axoum au commerce vers l’Inde et la Méditerranée.' },
      { id: 'q-6h9-2', question: 'Quel roi d’Axoum a adopté le christianisme au IVe siècle ?', options: ['Ezana', 'Ramsès II', 'Narmer'], correctIndex: 0, explanation: 'Le roi Ezana fit du christianisme la religion officielle d’Axoum.' },
      { id: 'q-6h9-3', question: 'Quels monuments célèbres dressait-on à Axoum ?', options: ['De hautes stèles sculptées en pierre (obélisques)', 'Des igloos', 'Des pyramides en bois'], correctIndex: 0, explanation: 'Les stèles géantes d’Axoum marquaient les tombes royales.' },
      { id: 'q-6h9-4', question: 'Comment s’appelle l’écriture ancienne utilisée à Axoum ?', options: ['Le guèze', 'Le cunéiforme', 'Le latin'], correctIndex: 0, explanation: 'Le guèze est la langue et l’écriture classique de l’Éthiopie.' }
    ],
    exercises: [
      { id: 'ex-6h9-1', title: 'Exercice 1 — Commerce', statement: 'Avec quelles régions commerçait le royaume d’Axoum grâce au port d’Adoulis ?', solution: 'Avec l’Égypte, l’Empire romain (Méditerranée), l’Arabie et l’Inde.' },
      { id: 'ex-6h9-2', title: 'Exercice 2 — Signes de puissance', statement: 'Cite 3 éléments qui prouvent qu’Axoum était un État puissant et organisé.', solution: '1) Il frappait sa propre monnaie ; 2) Il possédait une écriture (le guèze) ; 3) Il érigeait de grandes stèles royales.' },
      { id: 'ex-6h9-3', title: 'Exercice 3 — Religion', statement: 'Quel changement religieux majeur a lieu au IVe siècle sous Ezana ?', solution: 'L’adoption du christianisme.' },
      { id: 'ex-6h9-4', title: 'Exercice 4 — Axoum, un port et une monnaie', statement: 'Le royaume d’Axoum (Ier-VIIe siècle ap. J.-C.) commerce par le port d’Adoulis, sur la mer Rouge, et frappe sa propre monnaie en or, en argent et en bronze.\n1) Calcule la durée de ce royaume en siècles, puis en années.\n2) Pourquoi un port est-il important pour un royaume commerçant ?\n3) Aujourd’hui, le Sénégal utilise le franc CFA (FCFA), monnaie commune de plusieurs pays d’Afrique de l’Ouest. Donne un avantage d’avoir une monnaie reconnue pour commercer.', solution: '1) Du Ier au VIIe siècle : 7 siècles, soit environ 700 ans.\n2) Le port permet de recevoir et d’envoyer des marchandises par la mer vers l’Égypte, l’Arabie et l’Inde (ivoire, or, encens).\n3) Une monnaie reconnue évite le troc : on peut comparer les prix, payer et épargner facilement, et commercer avec des partenaires éloignés.' }
    ],
    memo: ['Axoum (Corne de l’Afrique) : port d’Adoulis, monnaie propre, stèles, écriture guèze, christianisation sous Ezana (IVe s.).'],
    lexicon: [{ term: 'Stèle', def: 'Monument de pierre dressé verticalement, souvent gravé ou sculpté.' }]
  },

  {
    id: '6eme-hist-10-relations-afrique',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Les civilisations antiques africaines',
    chapter: 'Partie 2 · Leçon 10',
    title: 'Relations entre l’Afrique du Nord-Est et l’Afrique intérieure',
    description: 'Routes d’échanges, migrations, diffusion des techniques (métallurgie du fer, agriculture) et influences culturelles.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'afrique'],
    objectives: [
      'Montrer que l’Égypte, la Nubie et l’Afrique intérieure n’étaient pas isolées les unes des autres.',
      'Identifier les voies d’échanges (vallée du Nil, pistes sahariennes) et les produits échangés.',
      'Comprendre la diffusion des techniques (travail du fer, élevage, cultures) et les parentés culturelles.'
    ],
    prerequisites: ['Connaître l’Égypte, la Nubie et le Sahara néolithique (Leçons 3, 6 et 8).'],
    sections: [
      {
        id: 'sec-6h10-rel',
        title: '1. Voies d’échanges et circulation des hommes et des techniques',
        paragraphs: [
          'Malgré la désertification progressive du Sahara, l’Afrique du Nord-Est (Égypte, Nubie, Éthiopie) est restée reliée à l’Afrique centrale et occidentale par la vallée du Nil, les oasis et les pistes caravanières.',
          'Des hommes ont migré, des produits ont circulé (or, ivoire, sel, tissus, objets en métal) et des techniques essentielles comme la métallurgie du fer (Nok au Nigeria, Méroé au Soudan) et certaines pratiques agricoles et culturelles se sont diffusées.'
        ]
      },
      {
        id: 'sec-6h10-preuves',
        title: '2. Des parentés culturelles et techniques prouvées par l’archéologie',
        paragraphs: [
          'L’introduction du dromadaire dans le Sahara à la fin de l’Antiquité accélère encore les échanges caravaniers entre l’Afrique du Nord, la vallée du Nil et l’Afrique de l’Ouest.',
          'Sur le plan culturel, de nombreux chercheurs soulignent les échanges anciens entre la vallée du Nil et le reste du continent (techniques agricoles, travail des métaux, traditions artistiques), tout en distinguant toujours les faits attestés par l’archéologie des hypothèses encore discutées.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Le désert du Sahara n’a jamais été un mur infranchissable : les oasis, les pistes et la vallée du Nil ont toujours permis aux hommes, aux biens et aux savoirs de circuler.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h10-1', question: 'Par quelles voies l’Afrique du Nord-Est communiquait-elle avec l’Afrique intérieure ?', options: ['La vallée du Nil et les pistes/oasis du Sahara', 'Uniquement par avion', 'Aucune voie n’existait'], correctIndex: 0, explanation: 'Les fleuves et les pistes transsahariennes reliaient les régions.' },
      { id: 'q-6h10-2', question: 'Quel métal transforme profondément l’agriculture et les armes en Afrique ancienne ?', options: ['Le fer', 'L’aluminium moderne', 'Le plastique'], correctIndex: 0, explanation: 'La métallurgie du fer a permis de fabriquer des outils agricoles plus solides.' },
      { id: 'q-6h10-3', question: 'Quel animal a facilité les traversées du Sahara à la fin de l’Antiquité ?', options: ['Le dromadaire', 'Le manchot', 'L’ours polaire'], correctIndex: 0, explanation: 'Le dromadaire (« vaisseau du désert ») a intensifié le commerce transsaharien.' },
      { id: 'q-6h10-4', question: 'Que conclure sur les civilisations anciennes de l’Afrique ?', options: ['Elles entretenaient des échanges commerciaux, humains et techniques', 'Elles s’ignoraient totalement', 'Elles étaient toutes identiques'], correctIndex: 0, explanation: 'L’histoire montre de nombreux contacts et échanges entre les régions africaines.' }
    ],
    exercises: [
      { id: 'ex-6h10-1', title: 'Exercice 1 — Produits échangés', statement: 'Cite 3 produits qui circulaient entre l’Afrique intérieure et le Nord-Est africain.', solution: 'Or, ivoire, sel, peaux, encens, poteries ou objets en fer.' },
      { id: 'ex-6h10-2', title: 'Exercice 2 — Rôle du fer', statement: 'Pourquoi l’arrivée des outils en fer (haches, houes) a-t-elle aidé les populations africaines ?', solution: 'Ils ont permis de mieux défricher, cultiver la terre et augmenter les récoltes.' },
      { id: 'ex-6h10-3', title: 'Exercice 3 — Synthèse', statement: 'Explique en 2 phrases pourquoi le Sahara n’a jamais été une barrière totale.', solution: 'Grâce aux oasis, à la vallée du Nil et aux pistes caravanières, les marchands et les populations ont continué à relier les deux rives du Sahara.' },
      { id: 'ex-6h10-4', title: 'Exercice 4 — Une caravane à travers le Sahara', statement: 'Une caravane transporte du sel du Sahara vers l’Afrique de l’Ouest, où elle l’échange contre de l’or. Elle compte 30 dromadaires, chacun portant 120 kg de sel, et parcourt 25 km par jour pendant 40 jours (valeurs choisies pour l’exercice).\n1) Calcule la masse totale de sel transportée.\n2) Calcule la distance parcourue.\n3) Pourquoi le dromadaire a-t-il accéléré les échanges à travers le Sahara ?', solution: '1) 30 × 120 = 3 600 kg de sel.\n2) 25 × 40 = 1 000 km.\n3) Le dromadaire résiste à la chaleur, supporte de longues distances sans boire et porte de lourdes charges : les caravanes sont plus rapides et plus régulières.' }
    ],
    memo: ['Échanges constants via le Nil et le Sahara : hommes, marchandises (or, sel, ivoire) et techniques (fer).'],
    lexicon: [{ term: 'Métallurgie', def: 'Technique d’extraction et de travail des métaux (cuivre, bronze, fer).' }]
  },

  {
    id: '6eme-hist-11-carthage',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Les civilisations antiques africaines',
    chapter: 'Partie 2 · Leçon 11',
    title: 'La civilisation carthaginoise',
    description: 'Fondation de Carthage en Afrique du Nord (Didon / Phéniciens), puissance maritime et commerciale, rivalité avec Rome (guerres puniques).',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'afrique', 'carthage'],
    objectives: [
      'Situer Carthage sur la côte de l’actuelle Tunisie et rappeler sa fondation vers 814 av. J.-C. par les Phéniciens (reine Didon / Élissa).',
      'Expliquer l’essor maritime et commercial de Carthage en Méditerranée et le long des côtes africaines (périple d’Hannon).',
      'Connaître la rivalité avec Rome (guerres puniques, Hannibal) jusqu’à la destruction de Carthage en 146 av. J.-C.'
    ],
    prerequisites: ['Savoir situer la mer Méditerranée et l’Afrique du Nord.'],
    sections: [
      {
        id: 'sec-6h11-carth',
        title: '1. Carthage, grande puissance maritime africaine',
        paragraphs: [
          'Fondée vers 814 av. J.-C. par des navigateurs phéniciens menés selon la légende par la princesse Élissa (Didon), Carthage devient la plus grande puissance maritime et marchande de la Méditerranée occidentale. Ses navigateurs explorent même la côte atlantique de l’Afrique (périple d’Hannon).',
          'Sa richesse provoque la rivalité de Rome : trois guerres (« guerres puniques ») opposent les deux cités. Malgré les exploits du général carthaginois Hannibal, Rome l’emporte et détruit Carthage en 146 av. J.-C.'
        ]
      },
      {
        id: 'sec-6h11-soc',
        title: '2. Organisation de Carthage et bilan des guerres puniques',
        paragraphs: [
          'Carthage est une république marchande dirigée par deux magistrats annuels (les suffètes) et un Sénat composé de riches armateurs et négociants. Ses ports (militaire et commercial) abritaient une puissante flotte de guerre et de commerce.',
          'Après la destruction de 146 av. J.-C., Rome transforme le territoire carthaginois en province d’Afrique (« Africa »), qui devient l’un des principaux greniers à blé et à huile d’olive de l’Empire romain.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Ne confonds pas 814 av. J.-C. (fondation de Carthage) et 146 av. J.-C. (sa destruction par Rome). Comme ce sont des dates avant J.-C., 814 est bien plus ancien que 146.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h11-1', question: 'Dans quel pays actuel se trouvait la cité de Carthage ?', options: ['La Tunisie', 'Le Sénégal', 'La Grèce'], correctIndex: 0, explanation: 'Carthage était située près de l’actuelle Tunis, en Afrique du Nord.' },
      { id: 'q-6h11-2', question: 'Quel célèbre général carthaginois a combattu Rome ?', options: ['Hannibal', 'Ramsès II', 'Ezana'], correctIndex: 0, explanation: 'Hannibal Barca mena les armées carthaginoises pendant la 2e guerre punique.' },
      { id: 'q-6h11-3', question: 'En quelle année Rome détruit-elle Carthage ?', options: ['146 av. J.-C.', '814 av. J.-C.', '476 ap. J.-C.'], correctIndex: 0, explanation: 'Carthage est détruite en 146 av. J.-C. à la fin de la 3e guerre punique.' },
      { id: 'q-6h11-4', question: 'Quelle était la principale activité qui faisait la richesse de Carthage ?', options: ['Le commerce maritime en Méditerranée', 'L’industrie automobile', 'L’exploitation du pétrole'], correctIndex: 0, explanation: 'Carthage contrôlait les routes maritimes et les comptoirs commerciaux.' }
    ],
    exercises: [
      { id: 'ex-6h11-1', title: 'Exercice 1 — Repères chronologiques', statement: 'Combien d’années séparent la fondation de Carthage (814 av. J.-C.) de sa destruction (146 av. J.-C.) ?', solution: '814 − 146 = 668 ans.' },
      { id: 'ex-6h11-2', title: 'Exercice 2 — Navigateurs', statement: 'Comment s’appelle l’expédition carthaginoise qui longea les côtes atlantiques de l’Afrique ?', solution: 'Le périple d’Hannon.' },
      { id: 'ex-6h11-3', title: 'Exercice 3 — Cause du conflit', statement: 'Pourquoi Carthage et Rome se sont-elles affrontées lors des guerres puniques ?', solution: 'Pour le contrôle du commerce et des terres de la Méditerranée occidentale (Sicile, Espagne, mer).' },
      { id: 'ex-6h11-4', title: 'Exercice 4 — Carthage et le périple d’Hannon', statement: 'Carthage est fondée vers 814 av. J.-C. et détruite en 146 av. J.-C. Ses navigateurs explorent la côte atlantique de l’Afrique : c’est le périple d’Hannon. Les historiens discutent jusqu’où il est allé vers le sud, peut-être jusqu’aux côtes de l’actuel Sénégal.\n1) Calcule la durée de la vie de Carthage (de la fondation à la destruction).\n2) Pourquoi les historiens ne sont-ils pas certains de l’endroit atteint par Hannon ?\n3) Cite deux raisons pour lesquelles Carthage veut naviguer le long des côtes africaines.', solution: '1) 814 − 146 = 668 ans.\n2) Le récit est très ancien, bref et imprécis : les noms de lieux ne correspondent pas clairement aux lieux actuels, donc les historiens proposent plusieurs explications.\n3) Pour trouver des marchandises (or, ivoire, produits locaux), ouvrir des comptoirs et étendre son commerce.' }
    ],
    memo: ['Carthage (Tunisie, 814 av. J.-C.) : commerce maritime, périple d’Hannon, guerres puniques (Hannibal) contre Rome, détruite en 146 av. J.-C.'],
    lexicon: [{ term: 'Comptoir', def: 'Établissement commercial fondé sur une côte lointaine pour échanger des marchandises.' }]
  },

  {
    id: '6eme-hist-12-exploitation-docs',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Les civilisations antiques africaines',
    chapter: 'Partie 2 · Leçon 12 (Activité complémentaire)',
    title: 'Exploitation d’images et de textes collectés par les élèves (activité complémentaire)',
    description: 'Méthode d’analyse d’un document historique (texte ou image) : présenter, décrire, expliquer et critiquer.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'methode', 'activite'],
    objectives: [
      'Présenter un document historique (nature, auteur, date, contexte, thème).',
      'Extraire les informations précises d’un texte ou d’une image antique sans recopier sans réfléchir.',
      'Expliquer le document à l’aide des connaissances du cours.'
    ],
    prerequisites: ['Connaître les civilisations antiques africaines (Leçons 6 à 11).'],
    sections: [
      {
        id: 'sec-6h12-meth',
        title: '1. La méthode en 3 étapes pour étudier un document d’histoire',
        paragraphs: [
          'En histoire, un texte ancien (comme un récit d’Hérodote) ou une image (comme un bas-relief égyptien ou une stèle d’Axoum) est une preuve du passé. On l’étudie toujours avec la même méthode en trois temps :'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Méthode d’analyse de document',
            body: '1) PRÉSENTER : Nature du document (texte, photo de monument, carte), auteur, date, sujet.\n2) ANALYSER / DÉCRIRE : Relever les éléments importants (mots-clés du texte ou détails de l’image).\n3) EXPLIQUER : Relier ces observations au cours pour montrer ce que le document nous apprend sur l’époque.'
          }
        ]
      },
      {
        id: 'sec-6h12-exemple',
        title: '2. Exemple guidé : analyser un texte sur le Nil',
        paragraphs: [
          'Soit l’extrait d’Hérodote (Ve siècle av. J.-C.) : « Quand le Nil déborde, seules les villes émergent au-dessus de l’eau, semblables à des îles. »',
          '• Présentation : extrait d’un récit de voyage historique écrit par le Grec Hérodote au Ve siècle av. J.-C. sur l’Égypte.\n• Analyse et explication : le texte décrit la crue annuelle du Nil qui inonde la vallée ; c’est cette eau et le limon fertile qui assurent les récoltes égyptiennes.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'En contrôle d’histoire, ne recopie jamais des phrases entières du texte pour répondre à une question : reformule l’idée avec tes propres mots ou cite seulement quelques mots entre guillemets !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h12-1', question: 'Quelle est la toute première étape de l’analyse d’un document historique ?', options: ['Présenter le document (nature, auteur, date, sujet)', 'Donner son avis personnel sans lire', 'Recopier tout le texte'], correctIndex: 0, explanation: 'On commence toujours par identifier et présenter la source.' },
      { id: 'q-6h12-2', question: 'Devant la photo d’une pyramide égyptienne, sa « nature » est :', options: ['Une photographie d’un monument historique', 'Un poème', 'Un graphique mathématique'], correctIndex: 0, explanation: 'On précise le type de document et ce qu’il représente.' },
      { id: 'q-6h12-3', question: 'À quoi sert l’étape « expliquer » ?', options: ['À éclairer le document grâce aux connaissances apprises en cours', 'À inventer une date au hasard', 'À changer le nom de l’auteur'], correctIndex: 0, explanation: 'Les connaissances du cours donnent du sens aux détails observés.' },
      { id: 'q-6h12-4', question: 'Pourquoi faut-il vérifier l’auteur et la date d’un texte ?', options: ['Pour savoir qui parle, à quelle époque, et évaluer la fiabilité du témoignage', 'Pour compter les lignes', 'Ce n’est pas utile'], correctIndex: 0, explanation: 'Un témoin de l’époque n’a pas le même point de vue qu’un historien moderne.' }
    ],
    exercises: [
      { id: 'ex-6h12-1', title: 'Exercice 1 — Présenter un texte', statement: 'Document : Extrait des « Histoires » d’Hérodote (historien grec, Ve siècle av. J.-C.) décrivant les crues du Nil.\nDonne la nature, l’auteur, l’époque et le thème de ce document.', solution: 'Nature : texte historique (extrait d’ouvrage). Auteur : Hérodote. Époque : Ve siècle av. J.-C. Thème : les crues du Nil en Égypte.' },
      { id: 'ex-6h12-2', title: 'Exercice 2 — Observer une image', statement: 'Sur une image montrant un scribe égyptien assis avec un rouleau de papyrus, que peux-tu décrire et expliquer ?', solution: 'Description : personnage assis tenant un calame et un papyrus. Explication : les scribes formaient une élite instruite indispensable à l’administration du pharaon.' },
      { id: 'ex-6h12-3', title: 'Exercice 3 — Recherche personnelle', statement: 'Cite un monument africain antique vu en classe sur lequel tu aimerais faire un exposé.', solution: 'Exemples : les pyramides de Gizeh (Égypte), les pyramides de Méroé (Nubie), les stèles d’Axoum (Éthiopie) ou les cercles mégalithiques de Sine Ngayène (Sénégal).' }
    ],
    memo: ['Méthode document : 1. Présenter (nature, auteur, date, thème) → 2. Analyser → 3. Expliquer avec le cours.'],
    lexicon: [{ term: 'Document historique', def: 'Trace écrite, visuelle ou matérielle permettant d’étudier le passé.' }]
  }
];
