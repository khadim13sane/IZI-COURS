export const LESSONS_2NDE_HISTOIRE_PART1 = [
  {
    id: '2nde-hist-01-definition-objet-importance',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'Histoire : définition, objet et importance',
    subtitle: 'Qu’est-ce que l’histoire ? Objet, démarche scientifique, chronologie et utilité civique.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Définir l’histoire comme science humaine étudiant l’évolution des sociétés dans le temps',
      'Comprendre la démarche de l’historien (problématique, critique des sources, datation, interprétation)',
      'Expliquer l’importance de l’histoire pour la mémoire collective et la citoyenneté'
    ],
    memo: [
      'Histoire : science des sociétés humaines dans le temps (Marc Bloch), fondée sur des preuves et sources critiquées.',
      'Ne pas confondre histoire (récit scientifique vérifiable) et légende / propagande.',
      'Rôle : comprendre le présent par le passé, forger l’esprit critique et l’identité collective.'
    ],
    sections: [
      {
        title: '1. Définition et objet de l’histoire',
        body: [
          'Du grec historia (« enquête »), l’histoire est la discipline qui étudie le passé des sociétés humaines à partir de traces vérifiables. Comme l’écrivait Marc Bloch, elle est « la science des hommes dans le temps ».',
          'Son objet englobe non seulement les grands événements politiques et militaires, mais aussi l’économie, les croyances, la vie quotidienne, les sciences et les cultures.'
        ],
        table: {
          headers: ['Étape de la méthode historique', 'Contenu'],
          rows: [
            ['1. Questionnement', 'Poser une problématique sur le passé d’une société'],
            ['2. Recherche des sources', 'Collecter archives écrites, vestiges archéologiques, récits oraux'],
            ['3. Critique des sources', 'Vérifier l’authenticité (critique externe) et la sincérité/exactitude (critique interne)'],
            ['4. Synthèse', 'Dater, relier les causes/conséquences et rédiger une explication objective']
          ]
        }
      },
      {
        title: '2. L’histoire, une science critique',
        body: [
          'L’historien s’appuie sur des sciences auxiliaires (archéologie, épigraphie, numismatique, paléographie, datation au carbone 14) et soumet chaque document à une double critique (externe et interne) pour éviter l’anachronisme et les falsifications.'
        ]
      },
      {
        title: '3. Pourquoi étudier l’histoire ?',
        body: [
          'Étudier l’histoire permet de comprendre les racines des problèmes contemporains, d’éviter le repli identitaire en découvrant la diversité des civilisations, et de former des citoyens éclairés capables d’esprit critique.'
        ],
        callout: {
          type: 'info',
          title: 'Citation célèbre',
          text: '« Un peuple sans histoire est comme un arbre sans racines » : connaître son passé donne des repères pour bâtir l’avenir.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-01-1',
        title: 'Exercice 1 : Histoire vs Légende',
        prompt: 'Quelle différence fondamentale sépare le travail de l’historien d’un simple récit légendaire ?',
        solution: 'L’historien s’appuie sur des sources datées et recoupées soumises à l’examen critique, alors que la légende mêle faits anciens et merveilleux sans vérification scientifique.'
      },
      {
        id: 'ex-2nde-hist-01-2',
        title: 'Exercice 2 : Critique interne et externe',
        prompt: 'Expliquez la différence entre critique externe et critique interne d’un document.',
        solution: 'La critique externe vérifie l’authenticité matérielle du document (date, papier, écriture) ; la critique interne analyse la fiabilité et les intentions de son auteur.'
      },
      {
        id: 'ex-2nde-hist-01-3',
        title: 'Exercice 3 : Anachronisme',
        prompt: 'Pourquoi l’anachronisme est-il une faute grave en histoire ?',
        solution: 'Parce qu’il consiste à prêter à une époque passée des idées, objets ou mentalités d’une autre époque (ex. parler d’électricité à l’époque pharaonique).'
      }
    ],
    quiz: [
      {
        question: 'Que signifie étymologiquement le mot grec « historia » ?',
        options: ['Prophétie', 'Enquête / recherche', 'Poème épique', 'Chronologie royale'],
        correctIndex: 1,
        explanation: 'Hérodote emploie historia au sens d’enquête rationnelle sur les faits passés.'
      },
      {
        question: 'Quel type de critique vérifie si une lettre ancienne n’est pas un faux matériel ?',
        options: ['La critique externe', 'La critique littéraire', 'L’anachronisme', 'La géographie'],
        correctIndex: 0,
        explanation: 'La critique externe porte sur l’authenticité matérielle de la source.'
      },
      {
        question: 'Qu’est-ce qu’un anachronisme ?',
        options: ['Une date exacte', 'Une erreur consistant à situer un fait ou une notion dans une mauvaise époque', 'Un outil archéologique', 'Une source orale'],
        correctIndex: 1,
        explanation: 'L’anachronisme confond les époques historiques.'
      },
      {
        question: 'Quelle discipline auxiliaire étudie les monnaies anciennes ?',
        options: ['La numismatique', 'La linguistique', 'L’épigraphie', 'La stratigraphie'],
        correctIndex: 0,
        explanation: 'La numismatique étudie les pièces et médailles.'
      }
    ],
    lexicon: [
      { term: 'Histoire', definition: 'Étude scientifique du passé des sociétés humaines à partir de sources critiquées.' },
      { term: 'Anachronisme', definition: 'Erreur consistant à attribuer à une époque ce qui appartient à une autre.' },
      { term: 'Critique historique', definition: 'Méthode d’évaluation de l’authenticité et de la fiabilité d’une source.' },
      { term: 'Science auxiliaire', definition: 'Discipline apportant des outils spécialisés à l’historien (archéologie, épigraphie...).' }
    ]
  },
  {
    id: '2nde-hist-02-problematique-histoire-africaine',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'Problématique de l’histoire africaine : sources et procédés d’investigation',
    subtitle: 'Dépasser les préjugés eurocentriques grâce aux sources écrites, à la tradition orale, à l’archéologie et à la linguistique.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier les préjugés anciens niant l’historicité de l’Afrique (Hegel, mythes coloniaux) et leur réfutation',
      'Classer les grandes sources de l’histoire africaine (écrites, orales, archéologiques, linguistiques/ethnographiques)',
      'Expliquer comment ces sources se complètent mutuellement (rôle de Cheikh Anta Diop, Ki-Zerbo, Djibril Tamsir Niane)'
    ],
    memo: [
      'Préjugé colonial réfuté : « L’Afrique n’a pas d’histoire faute d’écrits » -> Faux ! L’Afrique a des écrits (Égypte, Tombouctou, Ajami) ET d’autres sources majeures.',
      '4 piliers : 1. Sources écrites (arabes, européennes, locales) ; 2. Tradition orale (griots, « bibliothèque qui brûle » selon Hampâté Bâ) ; 3. Archéologie ; 4. Linguistique et anthropologie.'
    ],
    sections: [
      {
        title: '1. La remise en cause d’un long préjugé',
        body: [
          'Pendant longtemps, des philosophes (Hegel) et l’historiographie coloniale ont prétendu que l’Afrique subsaharienne était « hors de l’Histoire » sous prétexte qu’elle manquait d’archives écrites anciennes. À partir des années 1950, des historiens africains et africanistes (Cheikh Anta Diop, Joseph Ki-Zerbo, Djibril Tamsir Niane, Théophile Obenga, l’Histoire générale de l’Afrique de l’UNESCO) ont démontré l’ancienneté et la richesse du passé africain.'
        ],
        table: {
          headers: ['Type de source', 'Exemples africains', 'Apports et limites'],
          rows: [
            ['Sources écrites', 'Hiéroglyphes, manuscrits de Tombouctou, Tarikhs, textes arabes (Al-Bakri, Ibn Battuta), Ajami', 'Précision chronologique / Parfois regard extérieur'],
            ['Tradition orale', 'Récits des griots (Soundiata), généalogies, chants, proverbes', 'Mémoire interne vivante / Risque de déformation ou datation floue'],
            ['Archéologie', 'Mégalithes de Sénégambie, ruines de Koumbi Saleh, Ifé, Grand Zimbabwe', 'Preuves matérielles objectives et datables (C14)'],
            ['Linguistique & Anthropologie', 'Parenté des langues (bantoues, ouest-atlantiques), toponymes', 'Reconstitution des migrations et parentés anciennes']
          ]
        }
      },
      {
        title: '2. La tradition orale et l’archéologie',
        body: [
          'Amadou Hampâté Bâ rappelait : « En Afrique, un vieillard qui meurt est une bibliothèque qui brûle. » Les traditionalistes et griots transmettent de génération en génération les généalogies, chartes et récits fondateurs. Croisée avec les fouilles archéologiques (datation au carbone 14, stratigraphie), la tradition orale permet de reconstituer avec rigueur l’histoire des royaumes.'
        ]
      },
      {
        title: '3. L’interdisciplinarité, clé de l’histoire africaine',
        body: [
          'Aucune source ne suffit seule : en combinant textes arabes médiévaux, fouilles archéologiques, tradition orale et linguistique historique, l’historien restitue une histoire africaine fiable et complète.'
        ],
        callout: {
          type: 'info',
          title: 'Écritures africaines et Ajami',
          text: 'L’Afrique n’était pas sans écriture : outre les hiéroglyphes égyptiens, le méroïtique, le guèze (Éthiopie) et le tifinagh, le Sénégal a développé une riche littérature en Ajami (wolofal, pulaar écrits en caractères arabes).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-02-1',
        title: 'Exercice 1 : Commenter Hampâté Bâ',
        prompt: 'Expliquez la célèbre phrase d’Amadou Hampâté Bâ : « En Afrique, un vieillard qui meurt est une bibliothèque qui brûle. »',
        solution: 'Elle souligne la valeur irremplaçable de la mémoire et de la tradition orale détenue par les anciens et les griots : si elle n’est pas recueillie avant leur disparition, tout un pan de l’histoire est perdu.'
      },
      {
        id: 'ex-2nde-hist-02-2',
        title: 'Exercice 2 : Croiser les sources',
        prompt: 'Comment prouve-t-on aujourd’hui la prospérité de l’Empire du Ghana (Wagadou) ?',
        solution: 'En croisant les récits des géographes arabes (Al-Bakri au XIe s.), la tradition orale soninké et les fouilles archéologiques du site de Koumbi Saleh.'
      },
      {
        id: 'ex-2nde-hist-02-3',
        title: 'Exercice 3 : Apport de la linguistique',
        prompt: 'Que permet de découvrir la comparaison des langues africaines par la linguistique ?',
        solution: 'Elle met en évidence des origines communes et permet de retracer les grandes migrations anciennes (comme l’expansion bantoue ou les liens entre l’égyptien ancien et les langues africaines).'
      }
    ],
    quiz: [
      {
        question: 'Quel penseur africain a écrit « Nations nègres et culture » (1954) pour réhabiliter l’histoire africaine ?',
        options: ['Cheikh Anta Diop', 'Voltaire', 'Montesquieu', 'Faidherbe'],
        correctIndex: 0,
        explanation: 'Cheikh Anta Diop publie Nations nègres et culture en 1954.'
      },
      {
        question: 'Qu’est-ce que l’Ajami (comme le wolofal) ?',
        options: ['Une arme ancienne', 'L’écriture de langues africaines à l’aide de l’alphabet arabe', 'Un site archéologique du Mali', 'Une danse rituelle'],
        correctIndex: 1,
        explanation: 'L’Ajami adapte la graphie arabe pour transcrire le wolof, le pulaar, le haoussa, etc.'
      },
      {
        question: 'Quelle technique permet à l’archéologie de dater des vestiges organiques anciens ?',
        options: ['La datation au carbone 14', 'L’anachronisme', 'La généalogie orale', 'L’hydroélectricité'],
        correctIndex: 0,
        explanation: 'Le carbone 14 date les restes organiques (os, charbon de bois) jusqu’à environ 50 000 ans.'
      },
      {
        question: 'Quelle institution a coordonné la grande « Histoire générale de l’Afrique » en huit volumes ?',
        options: ['L’UNESCO', 'L’OTAN', 'Le FMI', 'La SDN'],
        correctIndex: 0,
        explanation: 'L’UNESCO a lancé dès 1964 ce projet scientifique international.'
      }
    ],
    lexicon: [
      { term: 'Tradition orale', definition: 'Ensemble des récits, généalogies et savoirs transmis oralement de génération en génération.' },
      { term: 'Ajami', definition: 'Système d’écriture utilisant l’alphabet arabe pour noter des langues africaines.' },
      { term: 'Stratigraphie', definition: 'Étude de la superposition des couches archéologiques pour établir une chronologie relative.' },
      { term: 'Eurocentrisme', definition: 'Vision biaisée qui place l’Europe comme référence unique de l’histoire universelle.' }
    ]
  },
  {
    id: '2nde-hist-03-afrique-berceau-humanite',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'L’Afrique, berceau de l’humanité',
    subtitle: 'Des premiers hominidés (Toumaï, Australopithèques) à Homo sapiens : paléoanthropologie et migrations hors d’Afrique.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Expliquer pourquoi l’Afrique est scientifiquement reconnue comme le berceau de l’humanité',
      'Situer les principales espèces et découvertes fossiles (Toumaï, Lucy, Homo habilis, Homo erectus, Homo sapiens)',
      'Retracer les grandes vagues de peuplement du monde à partir de l’Afrique'
    ],
    memo: [
      'Tous les plus anciens fossiles de la lignée humaine viennent d’Afrique (Rift est-africain, Tchad, Afrique du Sud, Maroc).',
      'Repères : Toumaï (~7 Ma, Tchad), Lucy (~3,2 Ma, Éthiopie), Homo habilis (premiers outils), Homo erectus (feu, 1re sortie d’Afrique), Homo sapiens (~300 000 ans).'
    ],
    sections: [
      {
        title: '1. Les preuves paléontologiques et génétiques',
        body: [
          'Les recherches paléoanthropologiques (menées notamment dans la vallée du Grand Rift en Afrique orientale, au Tchad et en Afrique du Sud) ainsi que la génétique moderne démontrent que l’Afrique est le foyer originel de la lignée humaine (homininés) et de l’homme moderne (Homo sapiens).'
        ],
        table: {
          headers: ['Représentant', 'Âge & Lieu de découverte', 'Innovation / Caractère clé'],
          rows: [
            ['Sahelanthropus (Toumaï)', '~7 millions d’années (Tchad)', 'Plus ancien hominidé bipède connu'],
            ['Australopithèque (Lucy)', '~3,2 millions d’années (Éthiopie)', 'Bipédie confirmée, vie encore partiellement arboricole'],
            ['Homo habilis', '~2,4 millions d’années (Tanzanie, Kenya)', 'Premiers outils de pierre taillée (galets aménagés)'],
            ['Homo erectus', '~1,8 Ma (Afrique -> Eurasie)', 'Biface, maîtrise du feu (~400 000 ans), 1re sortie d’Afrique'],
            ['Homo sapiens', '~300 000 ans (Jebel Irhoud, Éthiopie)', 'Langage complexe, art, peuplement de toute la planète']
          ]
        }
      },
      {
        title: '2. Des premiers outils à la maîtrise du feu',
        body: [
          'La bipédie libère la main pour fabriquer des outils (galets aménagés puis bifaces). Avec Homo erectus, la maîtrise du feu permet de cuire les aliments, de se chauffer, d’éloigner les prédateurs et de souder la vie sociale.'
        ]
      },
      {
        title: '3. Le peuplement du monde depuis l’Afrique',
        body: [
          'Homo erectus sort le premier d’Afrique vers l’Asie et l’Europe. Bien plus tard, vers 100 000 à 60 000 ans, Homo sapiens quitte à son tour l’Afrique pour peupler l’Asie, l’Océanie, l’Europe puis les Amériques : tous les êtres humains actuels partagent donc une origine africaine commune.'
        ],
        callout: {
          type: 'info',
          title: 'Unité de l’espèce humaine',
          text: 'La génétique confirme qu’il n’existe qu’une seule espèce humaine (Homo sapiens) et que les différences physiques superficielles résultent d’adaptations climatiques récentes.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-03-1',
        title: 'Exercice 1 : Ordre chronologique',
        prompt: 'Rangez du plus ancien au plus récent : Homo sapiens, Toumaï, Homo habilis, Lucy, Homo erectus.',
        solution: 'Toumaï (~7 Ma) -> Lucy (~3,2 Ma) -> Homo habilis (~2,4 Ma) -> Homo erectus (~1,8 Ma) -> Homo sapiens (~300 000 ans).'
      },
      {
        id: 'ex-2nde-hist-03-2',
        title: 'Exercice 2 : Le rôle de la bipédie',
        prompt: 'Pourquoi l’acquisition de la bipédie a-t-elle été décisive dans l’évolution humaine ?',
        solution: 'Elle a redressé la posture, libéré les mains pour fabriquer et transporter des outils, et élargi le champ de vision.'
      },
      {
        id: 'ex-2nde-hist-03-3',
        title: 'Exercice 3 : Découvertes clés',
        prompt: 'Dans quel pays ont été découverts Toumaï puis Lucy ?',
        solution: 'Toumaï au Tchad ; Lucy en Éthiopie.'
      }
    ],
    quiz: [
      {
        question: 'Quel est le plus ancien hominidé connu à ce jour, découvert au Tchad ?',
        options: ['Lucy', 'Toumaï (Sahelanthropus tchadensis)', 'Homo habilis', 'Cro-Magnon'],
        correctIndex: 1,
        explanation: 'Découvert en 2001 au Tchad, Toumaï date d’environ 7 millions d’années.'
      },
      {
        question: 'Quel membre du genre Homo maîtrise le feu et réalise les premiers bifaces ?',
        options: ['Australopithèque', 'Homo erectus', 'Toumaï', 'Aucun'],
        correctIndex: 1,
        explanation: 'Homo erectus taille les bifaces et domestique le feu.'
      },
      {
        question: 'D’où sont partis les premiers groupes d’Homo sapiens qui ont peuplé toute la Terre ?',
        options: ['D’Europe occidentale', 'D’Afrique', 'D’Amérique du Sud', 'D’Australie'],
        correctIndex: 1,
        explanation: 'Toutes les populations humaines modernes descendent de groupes d’Homo sapiens sortis d’Afrique.'
      },
      {
        question: 'Dans quelle région d’Afrique a-t-on retrouvé de nombreux fossiles d’Australopithèques et d’Homo habilis ?',
        options: ['La vallée du Grand Rift (Afrique orientale)', 'Le delta du Nil uniquement', 'Le Cap-Vert', 'Madagascar'],
        correctIndex: 0,
        explanation: 'Les sédiments volcaniques du Grand Rift (Éthiopie, Kenya, Tanzanie) ont remarquablement conservé ces fossiles.'
      }
    ],
    lexicon: [
      { term: 'Paléoanthropologie', definition: 'Science étudiant les origines et l’évolution fossile de la lignée humaine.' },
      { term: 'Bipédie', definition: 'Mode de locomotion debout sur les deux membres postérieurs.' },
      { term: 'Hominidé / Homininé', definition: 'Famille/sous-tribu regroupant la lignée humaine depuis sa séparation d’avec les grands singes.' },
      { term: 'Homo sapiens', definition: 'Espèce de l’homme moderne apparue en Afrique il y a environ 300 000 ans.' }
    ]
  },
  {
    id: '2nde-hist-04-civilisations-paleolithiques',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'Les civilisations paléolithiques',
    subtitle: 'L’âge de la pierre taillée : chasse, cueillette, nomadisme, évolution des outils et art rupestre africain.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Caractériser le mode de vie paléolithique (économie de prédation, nomadisme, bandes)',
      'Distinguer les grandes étapes techniques de la pierre taillée (Oldowayen, Acheuléen, Paléolithique moyen et supérieur)',
      'Apprécier les manifestations spirituelles et artistiques (sépultures, art rupestre du Sahara et d’Afrique australe)'
    ],
    memo: [
      'Paléolithique (« pierre ancienne / taillée ») : du début de l’outil (~3 Ma) jusqu’à ~10 000 av. J.-C.',
      'Économie de prédation : chasse, pêche, cueillette -> mode de vie nomade ou semi-nomade.',
      'Outils : galet aménagé (Oldowayen) -> biface (Acheuléen) -> éclats/pointes (Atérien/Moustérien) -> microlithes.'
    ],
    sections: [
      {
        title: '1. Vie matérielle : prédation et nomadisme',
        body: [
          'Pendant le Paléolithique (la plus longue période de l’humanité), les groupes humains vivent uniquement de ce que la nature offre : chasse, pêche et cueillette (économie de prédation). Pour suivre les troupeaux et la maturité des fruits, ils sont nomades et vivent en petits groupes mobiles abrités dans des grottes ou des campements de branchages.'
        ],
        table: {
          headers: ['Culture / Phase', 'Outils caractéristiques', 'Avancée majeure'],
          rows: [
            ['Oldowayen (Paléo. inf.)', 'Galets aménagés (choppers)', 'Premiers tranchants en pierre'],
            ['Acheuléen', 'Bifaces symétriques, hachereaux', 'Maîtrise du feu, chasse organisée'],
            ['Paléolithique moyen (Atérien)', 'Pointes pédonculées, racloirs', 'Emmanchement des lances, premières sépultures'],
            ['Paléolithique supérieur', 'Lames fines, harpons en os, microlithes', 'Arc, propulseur, art pariétal et mobilier']
          ]
        }
      },
      {
        title: '2. Perfectionnement de l’outillage en pierre taillée',
        body: [
          'Les techniques de taille progressent constamment : aux lourds galets taillés succèdent les bifaces acheuléens, puis des éclats légers emmanchés sur du bois (pointes atériennes d’Afrique du Nord et du Sahara) et des microlithes fixés sur des flèches et harpons.'
        ]
      },
      {
        title: '3. Croyances et art rupestre',
        body: [
          'L’apparition des sépultures (parfois avec ocre rouge et objets) témoigne de croyances en un au-delà. Sur les parois rocheuses du Sahara (Tassili n’Ajjer, Ennedi), de Namibie ou d’Afrique du Sud, les chasseurs gravent et peignent la grande faune sauvage (éléphants, girafes, antilopes) et des scènes rituelles.'
        ],
        callout: {
          type: 'info',
          title: 'Sahara vert au Paléolithique final',
          text: 'Lors des phases humides anciennes, le Sahara était parcouru de fleuves et de lacs abritant hippopotames, crocodiles et savanes giboyeuses.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-04-1',
        title: 'Exercice 1 : Économie de prédation',
        prompt: 'Pourquoi les hommes du Paléolithique étaient-ils nomades ?',
        solution: 'Parce qu’ils ne produisaient pas encore leur nourriture : ils devaient se déplacer au rythme des saisons pour chasser le gibier et cueillir les plantes sauvages.'
      },
      {
        id: 'ex-2nde-hist-04-2',
        title: 'Exercice 2 : Outils paléolithiques',
        prompt: 'Associez : galet aménagé, biface, microlithe aux périodes correspondantes.',
        solution: 'Galet aménagé -> Oldowayen ; Biface -> Acheuléen ; Microlithe -> Paléolithique supérieur / Épipaléolithique.'
      },
      {
        id: 'ex-2nde-hist-04-3',
        title: 'Exercice 3 : Traces spirituelles',
        prompt: 'Que révèlent les sépultures paléolithiques et l’art rupestre ?',
        solution: 'Une pensée symbolique développée, des rituels liés à la mort et une vie spirituelle autour de la chasse et du sacré.'
      }
    ],
    quiz: [
      {
        question: 'Que signifie le mot « Paléolithique » ?',
        options: ['Âge de la pierre polie', 'Âge de la pierre ancienne (taillée)', 'Âge du fer', 'Âge de l’écriture'],
        correctIndex: 1,
        explanation: 'Palaios = ancien, lithos = pierre.'
      },
      {
        question: 'Quel mode de subsistance caractérise les sociétés paléolithiques ?',
        options: ['L’agriculture irriguée', 'La chasse, la pêche et la cueillette (prédation)', 'L’industrie textile', 'L’élevage intensif'],
        correctIndex: 1,
        explanation: 'Les hommes prélèvent directement leurs ressources dans la nature.'
      },
      {
        question: 'Quel outil symétrique taillé sur deux faces caractérise l’Acheuléen ?',
        options: ['La charrue en fer', 'Le biface', 'La faucille en bronze', 'La meule'],
        correctIndex: 1,
        explanation: 'Le biface est l’outil polyvalent emblématique de l’Acheuléen.'
      },
      {
        question: 'Que représentent principalement les plus anciennes gravures rupestres du Sahara ?',
        options: ['Des gratte-ciel', 'La grande faune sauvage (éléphants, girafes, rhinocéros)', 'Des locomotives', 'Des pyramides'],
        correctIndex: 1,
        explanation: 'La période dite du « grand style naturaliste » montre la faune d’un Sahara alors humide.'
      }
    ],
    lexicon: [
      { term: 'Paléolithique', definition: 'Première et plus longue période de la Préhistoire, caractérisée par la pierre taillée et la prédation.' },
      { term: 'Biface', definition: 'Outil en pierre taillé sur ses deux faces en forme d’amande.' },
      { term: 'Art rupestre', definition: 'Peintures et gravures réalisées sur des parois rocheuses en plein air ou sous abri.' },
      { term: 'Nomadisme', definition: 'Mode de vie sans habitat fixe, rythmé par la recherche de ressources.' }
    ]
  },
  {
    id: '2nde-hist-05-revolution-neolithique',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'La révolution néolithique et ses conséquences',
    subtitle: 'Agriculture, élevage, sédentarisation, poterie, pierre polie et naissance des sociétés hiérarchisées.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer les bouleversements techniques et économiques du Néolithique (production de nourriture, pierre polie, céramique)',
      'Analyser les foyers néolithiques en Afrique (Sahara humide, vallée du Nil, Sahel : mil, sorgho, igname)',
      'Mesurer les conséquences sociales, démographiques et politiques de la sédentarisation'
    ],
    memo: [
      'Néolithique (« pierre nouvelle / polie ») : passage de la prédation à l’économie de PRODUCTION (agriculture + élevage).',
      'Innovations : pierre polie (haches, houes, meules), céramique/poterie, tissage, greniers.',
      'Conséquences : sédentarisation (villages), boom démographique, division du travail, propriété, inégalités et premiers États.'
    ],
    sections: [
      {
        title: '1. De la prédation à la production',
        body: [
          'Vers 9000–5000 av. J.-C. (selon les régions), l’humanité domestique les plantes (céréales) et les animaux (bovins, ovins, caprins). En Afrique, le Sahara alors vert et la zone soudano-sahélienne constituent des foyers précoces de domestication du petit mil, du sorgho, du riz africain (Oryza glaberrima), de l’igname et des bovins.'
        ],
        table: {
          headers: ['Domaine', 'Avant (Paléolithique)', 'Après (Néolithique)'],
          rows: [
            ['Subsistance', 'Chasse, cueillette (prédation)', 'Agriculture et élevage (production)'],
            ['Habitat', 'Nomadisme en petits groupes', 'Sédentarisation en villages permanents'],
            ['Techniques', 'Pierre taillée', 'Pierre polie, poterie, vannerie, tissage'],
            ['Société', 'Peu différenciée', 'Spécialisation des métiers, surplus, hiérarchie']
          ]
        }
      },
      {
        title: '2. Innovations matérielles : pierre polie et poterie',
        body: [
          'Le défrichement et les récoltes stimulent la fabrication de haches et herminettes en pierre polie, de faucilles et de meules pour broyer le grain. La sédentarisation permet de fabriquer de la poterie (céramique) indispensable pour cuire les céréales, conserver l’eau et stocker les réserves.'
        ]
      },
      {
        title: '3. Conséquences démographiques et sociales',
        body: [
          'Disposant de réserves alimentaires plus régulières, la population augmente rapidement (explosion démographique). Les surplus agricoles libèrent certains individus pour l’artisanat, le commerce ou le commandement : apparaissent la division du travail, l’appropriation des terres, les conflits pour les territoires et les premières chefferies puis États.'
        ],
        callout: {
          type: 'info',
          title: 'Pourquoi parler de « révolution » ?',
          text: 'Même si le passage s’est fait progressivement sur des millénaires, ses effets ont transformé de fond en comble la relation de l’homme à la nature et l’organisation sociale.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-05-1',
        title: 'Exercice 1 : Trois conséquences de l’agriculture',
        prompt: 'Expliquez comment la maîtrise de l’agriculture entraîne : 1) la sédentarisation, 2) la poterie, 3) la hiérarchisation sociale.',
        solution: '1) Il faut rester près des champs pour surveiller et récolter -> villages fixes. 2) Il faut des récipients lourds mais durables pour cuire et stocker les grains -> poterie. 3) Les surplus nourrissent des artisans, chefs et guerriers -> spécialisation et inégalités.'
      },
      {
        id: 'ex-2nde-hist-05-2',
        title: 'Exercice 2 : Plantes africaines',
        prompt: 'Citez deux céréales domestiquées anciennement en Afrique de l’Ouest.',
        solution: 'Le mil (petit mil), le sorgho et le riz africain (Oryza glaberrima).'
      },
      {
        id: 'ex-2nde-hist-05-3',
        title: 'Exercice 3 : Pierre taillée vs polie',
        prompt: 'À quoi servaient concrètement les haches en pierre polie et les meules néolithiques ?',
        solution: 'Les haches servaient à défricher les arbres et travailler le bois ; les meules et broyeurs à réduire les céréales en farine.'
      }
    ],
    quiz: [
      {
        question: 'Quel changement définit avant tout la révolution néolithique ?',
        options: ['L’invention de l’imprimerie', 'Le passage d’une économie de prédation à une économie de production (agriculture/élevage)', 'La découverte du pétrole', 'La disparition des villages'],
        correctIndex: 1,
        explanation: 'L’homme produit désormais sa propre nourriture par la culture et l’élevage.'
      },
      {
        question: 'Quelle technique artisanale se généralise avec la sédentarisation pour cuire et stocker les aliments ?',
        options: ['La poterie (céramique)', 'La sidérurgie électrique', 'La photographie', 'La fabrication du verre plat'],
        correctIndex: 0,
        explanation: 'La céramique exige la stabilité du village et accompagne la conservation des récoltes.'
      },
      {
        question: 'Quelle conséquence démographique accompagne le Néolithique ?',
        options: ['Une forte baisse de la population', 'Une croissance démographique rapide grâce à la sécurité alimentaire', 'Une extinction des villages', 'Le retour au nomadisme généralisé'],
        correctIndex: 1,
        explanation: 'La nourriture plus abondante et sédentaire réduit la mortalité et accroît la fécondité.'
      },
      {
        question: 'Lequel de ces végétaux a été domestiqué précocement dans l’espace soudano-sahélien ?',
        options: ['La pomme de terre', 'Le mil et le sorgho', 'Le maïs', 'La vigne européenne'],
        correctIndex: 1,
        explanation: 'Le mil, le sorgho et le riz africain sont des domestications africaines majeures.'
      }
    ],
    lexicon: [
      { term: 'Néolithique', definition: 'Période de la Préhistoire marquée par la pierre polie, l’agriculture, l’élevage et la sédentarisation.' },
      { term: 'Sédentarisation', definition: 'Installation durable d’une population dans un habitat fixe (village).' },
      { term: 'Céramique', definition: 'Poterie d’argile modelée puis cuite au feu.' },
      { term: 'Surplus', definition: 'Part de la production agricole excédant la consommation immédiate et permettant échanges et spécialisation.' }
    ]
  },
  {
    id: '2nde-hist-06-prehistoire-protohistoire-senegal',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'Préhistoire et protohistoire du Sénégal',
    subtitle: 'Sites paléolithiques et néolithiques (Cap Manuel, Diakité, Falémé) et monuments protohistoriques (mégalithes, amas coquilliers, tumulus).',
    duration: '3 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Localiser les grands sites préhistoriques du Sénégal (Paléolithique et Néolithique)',
      'Distinguer les trois grandes aires protohistoriques du Sénégal (cercles mégalithiques, amas coquilliers, tumulus de terre)',
      'Expliquer l’importance de l’âge des métaux (fer, cuivre) et la valeur patrimoniale de ces sites (UNESCO)'
    ],
    memo: [
      'Paléolithique/Néolithique au Sénégal : Cap Manuel (Dakar), presqu’île du Cap-Vert, Thiès (Diakité), vallée de la Falémé, Tiémassas.',
      'Protohistoire (âge des métaux, avant les grands écrits) : 3 aires culturelles :',
      '1. Cercles mégalithiques de Sénégambie (Sine Ngayène, Wanar -> UNESCO) ; 2. Amas coquilliers (Sine-Saloum, Dioron Boumak) ; 3. Tumulus de terre (Mbacké, Rao, vallée du Sénégal).'
    ],
    sections: [
      {
        title: '1. Un peuplement très ancien : Paléolithique et Néolithique',
        body: [
          'Le territoire sénégalais est occupé dès le Paléolithique (bifaces et éclats de la Falémé, Tiémassas près de Mbour, Bargny, presqu’île du Cap-Vert). Au Néolithique, les groupes humains polissent le basalte et la dolérite (site du Cap Manuel à Dakar, Diakité près de Thiès, Khant dans le delta du Sénégal) et fabriquent des poteries décorées.'
        ],
        table: {
          headers: ['Aire protohistorique', 'Localisation', 'Monuments & Rites'],
          rows: [
            ['Cercles mégalithiques', 'Centre-Sud / Sénégambie (Sine Ngayène, Wanar)', 'Cercles de pierres latéritiques dressées, sépultures collectives'],
            ['Amas coquilliers', 'Estuaires (Sine-Saloum, Joal-Fadiouth, Casamance)', 'Tertres de coquillages (arches) avec tombes et céramiques'],
            ['Tumulus de terre', 'Nord-Ouest & Centre (Rao, Mbacké, Podor)', 'Tombes princières sous tertres de terre, bijoux en or/fer']
          ]
        }
      },
      {
        title: '2. La protohistoire et la métallurgie du fer',
        body: [
          'La protohistoire désigne la période où les sociétés maîtrisent déjà la métallurgie du fer et du cuivre (fourneaux de réduction dans la vallée du fleuve Sénégal et au Sénégal oriental) et bâtissent de grands monuments funéraires, avant l’apparition des textes écrits abondants.',
          'Les cercles mégalithiques de Sénégambie (plus de 1 000 cercles dont Sine Ngayène et Wanar, classés au patrimoine mondial de l’UNESCO en 2006) témoignent d’une société organisée capable de tailler et transporter des monolithes de plusieurs tonnes.'
        ]
      },
      {
        title: '3. Amas coquilliers et tumulus princiers',
        body: [
          'Dans le delta du Saloum (Dioron Boumak, Faboura), l’accumulation séculaire de coquillages consommés forme de véritables îles artificielles abritant des sépultures. Plus au nord (Rao près de Saint-Louis, Tiekène-Boussoura), les tumulus de terre livrent des parures en or (célèbre pectoral de Rao), en fer et en cornaline, preuve d’échanges lointains dès le Ier millénaire.'
        ],
        callout: {
          type: 'info',
          title: 'Patrimoine mondial UNESCO',
          text: 'Les cercles mégalithiques de Sénégambie (Sine Ngayène, Wanar au Sénégal ; Wassu, Kerr Batch en Gambie) constituent un ensemble unique au monde.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-06-1',
        title: 'Exercice 1 : Trois aires protohistoriques',
        prompt: 'Associez chaque site sénégalais à son type de monument : 1) Sine Ngayène et Wanar — 2) Dioron Boumak — 3) Rao.',
        solution: '1) Cercles mégalithiques. 2) Amas coquilliers (delta du Saloum). 3) Tumulus de terre (riche mobilier funéraire en or).'
      },
      {
        id: 'ex-2nde-hist-06-2',
        title: 'Exercice 2 : Signification des mégalithes',
        prompt: 'Que prouve l’existence des cercles mégalithiques de Sénégambie sur les sociétés qui les ont construits ?',
        solution: 'Elle prouve une organisation sociale structurée, une main-d’œuvre nombreuse et coordonnée, la maîtrise des outils en fer pour tailler la latérite et des croyances funéraires élaborées.'
      },
      {
        id: 'ex-2nde-hist-06-3',
        title: 'Exercice 3 : Protohistoire vs Préhistoire',
        prompt: 'Qu’est-ce qui distingue la protohistoire sénégalaise du Néolithique ?',
        solution: 'L’apparition de la métallurgie (fer, cuivre) et l’édification de monuments funéraires complexes (mégalithes, tumulus), alors que l’écriture locale n’est pas encore généralisée.'
      }
    ],
    quiz: [
      {
        question: 'Quels sites mégalithiques sénégalais sont classés au patrimoine mondial de l’UNESCO ?',
        options: ['Sine Ngayène et Wanar', 'Bargny et Rufisque', 'Podor et Matam', 'Kedougou et Saraya'],
        correctIndex: 0,
        explanation: 'Sine Ngayène et Wanar (avec Wassu et Kerr Batch en Gambie) sont inscrits depuis 2006.'
      },
      {
        question: 'Dans quelle région du Sénégal trouve-t-on les grands amas coquilliers funéraires (comme Dioron Boumak) ?',
        options: ['Le Ferlo', 'Le delta du Sine-Saloum', 'Le Fouta-Toro', 'Le Sénégal oriental'],
        correctIndex: 1,
        explanation: 'Les amas coquilliers caractérisent les zones estuariennes du Sine-Saloum et de Basse-Casamance.'
      },
      {
        question: 'Quel objet précieux célèbre a été découvert dans un tumulus de Rao ?',
        options: ['Un pectoral en or', 'Une couronne en plastique', 'Un papyrus grec', 'Un casque romain'],
        correctIndex: 0,
        explanation: 'Les fouilles de Rao ont mis au jour un célèbre pectoral en or témoignant d’une haute maîtrise artisanale.'
      },
      {
        question: 'Quel site de la presqu’île du Cap-Vert est célèbre pour ses haches en basalte poli du Néolithique ?',
        options: ['Le Cap Manuel', 'Touba', 'Linguère', 'Bakel'],
        correctIndex: 0,
        explanation: 'Le Cap Manuel à Dakar est un gisement néolithique majeur.'
      }
    ],
    lexicon: [
      { term: 'Protohistoire', definition: 'Période intermédiaire entre Préhistoire et Histoire, marquée par la métallurgie avant les écrits.' },
      { term: 'Mégalithe', definition: 'Monument préhistorique ou protohistorique constitué de grandes pierres dressées.' },
      { term: 'Amas coquillier', definition: 'Tertre formé par l’accumulation ancienne de coquillages consommés, servant souvent de nécropole.' },
      { term: 'Tumulus', definition: 'Tertre artificiel de terre recouvrant une ou plusieurs sépultures.' }
    ]
  },
  {
    id: '2nde-hist-07-technique-dissertation',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'Exercices à la technique de la dissertation (activité de consolidation)',
    subtitle: 'Méthodologie de la dissertation historique au lycée : problématique, plan dialectique/thématique et rédaction.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre les exigences d’une dissertation historique de niveau lycée (problématisation et argumentation)',
      'Élaborer un plan détaillé équilibré avec des arguments datés et des transitions',
      'Rédiger une introduction complète et une conclusion synthétique sans hors-sujet'
    ],
    memo: [
      'Introduction : 1. Accroche (contexte + bornes) ; 2. Définition des termes ; 3. Problématique ; 4. Annonce du plan.',
      'Paragraphe argumenté : Idée directrice + Explication + Exemple historique daté et localisé.',
      'Conclusion : Bilan répondant à la problématique + Ouverture pertinente.'
    ],
    sections: [
      {
        title: '1. Passer du récit collège à la démonstration lycée',
        body: [
          'En Seconde, la dissertation n’est plus un simple résumé de leçon : elle répond à une question historique (problématique) par une démonstration organisée. Lisez le sujet mot à mot, encadrez les bornes spatiales (ex. Afrique occidentale) et chronologiques (ex. du Néolithique à l’âge des métaux), puis reformulez la question centrale.'
        ],
        table: {
          headers: ['Type de sujet', 'Plan conseillé', 'Exemple'],
          rows: [
            ['Évolution / Période', 'Plan chronologique (2-3 étapes)', 'De la prédation paléolithique à la production néolithique'],
            ['Thèmes / Aspects', 'Plan thématique (aspects, causes/conséquences)', 'Les sources de l’histoire africaine : diversité et complémentarité'],
            ['Discussion (« Peut-on dire que... »)', 'Plan dialectique nuancé (Oui / Limites)', 'L’Afrique était-elle dépourvue de sources historiques ?']
          ]
        }
      },
      {
        title: '2. Construire et rédiger le développement',
        body: [
          'Chaque grande partie (I, II, III) comporte deux ou trois paragraphes. Commencez chaque paragraphe par son idée directrice, expliquez-la puis appuyez-la sur un fait précis (site archéologique, date, auteur, monument). Soignez les transitions entre les parties.'
        ]
      },
      {
        title: '3. Soigner l’introduction et la conclusion',
        body: [
          'L’introduction et la conclusion sont les deux passages les plus lus par le correcteur : rédigez-les entièrement au brouillon pour vérifier leur clarté, l’exactitude de la problématique et la cohérence du bilan.'
        ],
        callout: {
          type: 'tip',
          title: 'Règle d’or anti-hors-sujet',
          text: 'Relisez la problématique au début de chaque grande partie : chaque exemple cité doit servir à prouver votre réponse.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-07-1',
        title: 'Exercice 1 : Analyser un libellé',
        prompt: 'Délimitez le cadre et posez la problématique pour : « Les bouleversements techniques et sociaux de la révolution néolithique. »',
        solution: 'Cadre : période néolithique (~9000 à 3000 av. J.-C.). Problématique : En quoi le passage à l’agriculture et à l’élevage au Néolithique a-t-il transformé durablement les techniques et l’organisation des sociétés humaines ?'
      },
      {
        id: 'ex-2nde-hist-07-2',
        title: 'Exercice 2 : Bâtir un plan thématique',
        prompt: 'Proposez un plan en deux parties pour : « Les sources de l’histoire africaine : diversité et complémentarité. »',
        solution: 'I. Une grande diversité de sources (écrites, orales, archéologiques, linguistiques). II. Une complémentarité indispensable grâce au croisement interdisciplinaire.'
      },
      {
        id: 'ex-2nde-hist-07-3',
        title: 'Exercice 3 : Rédiger une ouverture',
        prompt: 'Proposez une phrase d’ouverture pour conclure un devoir sur la révolution néolithique en Afrique.',
        solution: '« C’est sur ces bases agricoles, sédentaires et métallurgiques que s’élèveront bientôt les premières grandes civilisations africaines de l’Antiquité, à commencer par l’Égypte pharaonique et Axoum. »'
      }
    ],
    quiz: [
      {
        question: 'Dans quel ordre doivent apparaître les étapes de l’introduction ?',
        options: ['Plan -> Problématique -> Accroche', 'Accroche/Contexte -> Définition/Limites -> Problématique -> Annonce du plan', 'Conclusion -> Exemples -> Titre', 'Exemples -> Date -> Bilan'],
        correctIndex: 1,
        explanation: 'L’introduction part du général pour poser le problème et annoncer le plan.'
      },
      {
        question: 'Que doit contenir chaque paragraphe du développement ?',
        options: ['Une liste de dates sans explication', 'Une idée directrice + une explication + un exemple historique précis', 'Une question sans réponse', 'Un copier-coller de l’introduction'],
        correctIndex: 1,
        explanation: 'Idée + explication + preuve historique forment l’ossature d’un paragraphe.'
      },
      {
        question: 'Quel type de plan convient le mieux au sujet « L’histoire africaine manque-t-elle de sources ? » ?',
        options: ['Plan dialectique nuancé (limites des écrits / richesse des autres sources et complémentarité)', 'Plan purement géographique par continents', 'Liste alphabétique', 'Récit autobiographique'],
        correctIndex: 0,
        explanation: 'Un sujet interrogatif appelle une réponse nuancée.'
      },
      {
        question: 'Que faut-il éviter dans la conclusion ?',
        options: ['De répondre à la problématique', 'D’introduire un nouvel argument non traité dans le développement', 'De proposer une ouverture', 'D’être synthétique'],
        correctIndex: 1,
        explanation: 'La conclusion dresse le bilan des parties précédentes sans ajouter d’argument oublié.'
      }
    ],
    lexicon: [
      { term: 'Problématique', definition: 'Question centrale structurant toute la démonstration historique.' },
      { term: 'Plan dialectique', definition: 'Plan confrontant une thèse et ses limites/nuances avant un dépassement.' },
      { term: 'Idée directrice', definition: 'Affirmation principale démontrée par un paragraphe.' },
      { term: 'Ouverture', definition: 'Élargissement final de la conclusion vers une période ou problématique suivante.' }
    ]
  },
  {
    id: '2nde-hist-08-egypte-pharaonique',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'La civilisation de l’Égypte pharaonique',
    subtitle: 'Un don du Nil : État pharaonique, société, religion, sciences, arts et rayonnement en Afrique.',
    duration: '3 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer le rôle vital du Nil dans l’économie et l’unification politique de l’Égypte (~3100 av. J.-C.)',
      'Décrire l’organisation théocratique autour du Pharaon et la hiérarchie sociale',
      'Présenter les réalisations religieuses, scientifiques (écriture, astronomie, médecine) et architecturales'
    ],
    memo: [
      '~3100 av. J.-C. : Narmer (Ménès) unifie Haute et Basse Égypte ; trois grands âges : Ancien, Moyen et Nouvel Empire.',
      'Pharaon = roi-dieu garant de la Maât (ordre cosmique et justice), assisté du vizir et des scribes.',
      'Apports : hiéroglyphes, calendrier solaire de 365 jours, géométrie, médecine, momification, pyramides (Gizeh) et temples (Karnak, Abou Simbel).'
    ],
    sections: [
      {
        title: '1. Un don du Nil et un État unifié',
        body: [
          'Comme l’écrivait Hérodote, « l’Égypte est un don du Nil ». Chaque été, la crue du fleuve dépose un limon noir très fertile (Kemet = la « Terre noire »). Pour maîtriser l’irrigation (digues, canaux, chadouf), les nomes (provinces) s’unissent vers 3100 av. J.-C. sous l’autorité du roi Narmer (Ménès).',
          'L’histoire pharaonique s’étend sur près de trois millénaires : Ancien Empire (pyramides de Gizeh : Khéops, Khéphren, Mykérinos), Moyen Empire et Nouvel Empire (conquêtes de Thoutmôsis III, Ramsès II, règne d’Hatchepsout, réforme d’Akhenaton).'
        ],
        table: {
          headers: ['Domaine', 'Réalisations pharaoniques majeures'],
          rows: [
            ['Politique & Société', 'Pharaon (fils de Rê), vizir, prêtres, scribes, artisans, paysans'],
            ['Religion & Au-delà', 'Polythéisme (Rê, Osiris, Isis, Horus), jugement de l’âme (pesée du cœur), momification'],
            ['Sciences & Écriture', 'Hiéroglyphes (déchiffrés par Champollion en 1822), papyrus, calendrier de 365 j, médecine'],
            ['Architecture', 'Pyramides, Sphinx, temples de Louxor, Karnak et Abou Simbel']
          ]
        }
      },
      {
        title: '2. Religion, Maât et vie après la mort',
        body: [
          'Les Égyptiens adorent de nombreux dieux (Rê le Soleil, Osiris dieu des morts, Isis, Horus, Anubis). Le Pharaon doit maintenir la Maât (harmonie, vérité, justice). Croyant à une vie éternelle si le corps est préservé et l’âme juste (pesée du cœur face à la plume de Maât), ils pratiquent la momification et placent le Livre des Morts dans les tombes.'
        ]
      },
      {
        title: '3. Sciences, arts et ancrage africain',
        body: [
          'Les crues annuelles obligent à recalculer les limites des champs (naissance de la géométrie/arpentage) et à observer les astres (calendrier solaire de 365 jours). Les scribes utilisent trois écritures : hiéroglyphique (sacrée), hiératique et démotique. L’Égypte entretient des échanges constants avec la Nubie (Kouch) et le pays de Pount.'
        ],
        callout: {
          type: 'info',
          title: 'Kemet',
          text: 'Les anciens Égyptiens appelaient leur pays Kemet (« la Terre noire »), en référence au limon fertile du Nil et, selon Cheikh Anta Diop, à son peuplement africain.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-08-1',
        title: 'Exercice 1 : Le rôle du Nil',
        prompt: 'Expliquez par deux exemples comment le Nil a façonné à la fois l’économie et les sciences en Égypte ancienne.',
        solution: 'Économie : le limon fertile de la crue permet d’abondantes récoltes (blé, orge, lin) grâce à l’irrigation. Sciences : le besoin de prévoir la crue et de retracer les champs après la décrue a stimulé l’astronomie (calendrier) et la géométrie.'
      },
      {
        id: 'ex-2nde-hist-08-2',
        title: 'Exercice 2 : Le scribe',
        prompt: 'Pourquoi les scribes occupaient-ils une place privilégiée dans la société égyptienne ?',
        solution: 'Maîtrisant l’écriture complexe des hiéroglyphes et le calcul, ils géraient les impôts, les greniers, les recensements et l’administration du Pharaon.'
      },
      {
        id: 'ex-2nde-hist-08-3',
        title: 'Exercice 3 : La Maât et le jugement',
        prompt: 'Que symbolise la pesée du cœur face à la plume de Maât dans le Livre des Morts ?',
        solution: 'Elle symbolise le jugement moral du défunt devant Osiris : un cœur léger (pur et juste) donne accès à la vie éternelle.'
      }
    ],
    quiz: [
      {
        question: 'Quel roi unifie la Haute et la Basse Égypte vers 3100 av. J.-C. ?',
        options: ['Ramsès II', 'Narmer (Ménès)', 'Toutankhamon', 'Khéops'],
        correctIndex: 1,
        explanation: 'La palette de Narmer commémore l’unification des Deux Terres.'
      },
      {
        question: 'Qui a déchiffré les hiéroglyphes égyptiens en 1822 grâce à la pierre de Rosette ?',
        options: ['Hérodote', 'Jean-François Champollion', 'Cheikh Anta Diop', 'Al-Bakri'],
        correctIndex: 1,
        explanation: 'Champollion perce le secret des hiéroglyphes en 1822.'
      },
      {
        question: 'À quelle période appartiennent les grandes pyramides de Gizeh ?',
        options: ['L’Ancien Empire', 'Le Nouvel Empire', 'La Basse Époque', 'L’époque romaine'],
        correctIndex: 0,
        explanation: 'Khéops, Khéphren et Mykérinos règnent durant l’Ancien Empire (XXVIe-XXVe s. av. J.-C.).'
      },
      {
        question: 'Que désigne la « Maât » dans la pensée égyptienne ?',
        options: ['Un impôt sur le blé', 'L’ordre cosmique, la vérité et la justice', 'Une embarcation du Nil', 'Une maladie'],
        correctIndex: 1,
        explanation: 'La déesse Maât incarne l’équilibre moral et cosmique que le Pharaon doit préserver.'
      }
    ],
    lexicon: [
      { term: 'Pharaon', definition: 'Souverain absolu et sacré d’Égypte, considéré comme le fils du dieu Rê.' },
      { term: 'Maât', definition: 'Principe d’ordre universel, d’harmonie et de justice.' },
      { term: 'Hiéroglyphes', definition: 'Écriture sacrée égyptienne combinant signes-mots (idéogrammes) et signes-sons (phonogrammes).' },
      { term: 'Momification', definition: 'Technique d’embaumement visant à préserver le corps pour la vie éternelle.' }
    ]
  },
  {
    id: '2nde-hist-09-axoum',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'Axoum',
    subtitle: 'Un grand royaume commerçant de la Corne de l’Afrique : Ézana, monnaie, stèles et christianisation.',
    duration: '1 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Situer le royaume d’Axoum dans l’espace (Éthiopie/Érythrée, mer Rouge) et dans le temps (Ier–VIIe s. apr. J.-C.)',
      'Expliquer les fondements de sa puissance commerciale (port d’Adoulis, frappe de monnaie)',
      'Analyser l’originalité culturelle et religieuse d’Axoum (langue guèze, stèles géantes, conversion au christianisme sous Ézana)'
    ],
    memo: [
      'Axoum (nord de l’Éthiopie actuelle), apogée du IIIe au VIe siècle apr. J.-C., une des 4 grandes puissances mondiales selon Mani.',
      'Commerce maritime via le port d’Adoulis (ivoire, or, encens) ; frappe propre de monnaies d’or, d’argent et de bronze.',
      'Roi Ézana (IVe siècle) : détruit Méroé et adopte le christianisme comme religion officielle ; langue écrite guèze et stèles monolithiques.'
    ],
    sections: [
      {
        title: '1. Un carrefour commercial entre Afrique, Méditerranée et Inde',
        body: [
          'Situé sur les hauts plateaux d’Éthiopie et d’Érythrée, le royaume d’Axoum contrôle la mer Rouge grâce à son grand port d’Adoulis. Aux IIIe–VIe siècles, il exporte ivoire, or, corne de rhinocéros et encens vers l’Empire romain, l’Arabie et l’Inde, tout en important soieries, épices et métaux.',
          'Signe exceptionnel de souveraineté en Afrique antique, les rois d’Axoum frappent leurs propres monnaies d’or, d’argent et de bronze portant leur effigie.'
        ]
      },
      {
        title: '2. Le règne d’Ézana et l’adoption du christianisme',
        body: [
          'Au IVe siècle, le roi Ézana étend l’empire jusqu’au royaume de Kouch (Méroé) et au Yémen. Converti par Frumentius (Abba Salama), Ézana fait du christianisme la religion officielle d’Axoum vers 330–340 : l’Éthiopie devient ainsi l’un des plus anciens États chrétiens du monde, remplaçant le croissant païen par la croix sur ses monnaies.'
        ]
      },
      {
        title: '3. Civilisation matérielle et déclin',
        body: [
          'Axoum se distingue par ses gigantesques stèles monolithiques sculptées (jusqu’à 33 mètres), ses palais et sa langue écrite, le guèze (ancêtre liturgique toujours vivant en Éthiopie). À partir du VIIe–VIIIe siècle, la perte du contrôle de la mer Rouge et des difficultés écologiques provoquent le repli du royaume vers l’intérieur des hauts plateaux.'
        ],
        callout: {
          type: 'info',
          title: 'Témoignage d’époque',
          text: 'Au IIIe siècle, le prophète perse Mani classe Axoum parmi les quatre plus grands empires du monde, aux côtés de Rome, de la Perse et de la Chine.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-09-1',
        title: 'Exercice 1 : Signes de puissance d’Axoum',
        prompt: 'Citez trois preuves montrant qu’Axoum était une grande puissance de l’Antiquité tardive.',
        solution: '1) Le contrôle du commerce en mer Rouge via le port d’Adoulis. 2) La frappe de sa propre monnaie d’or, d’argent et de bronze. 3) L’érection de stèles monolithiques géantes et ses conquêtes jusqu’en Arabie du Sud et à Méroé.'
      },
      {
        id: 'ex-2nde-hist-09-2',
        title: 'Exercice 2 : Le tournant du règne d’Ézana',
        prompt: 'Quelle transformation religieuse majeure s’accomplit sous le roi Ézana au IVe siècle ?',
        solution: 'Ézana adopte officiellement le christianisme vers 330-340, faisant d’Axoum l’un des premiers royaumes chrétiens de l’histoire.'
      },
      {
        id: 'ex-2nde-hist-09-3',
        title: 'Exercice 3 : Écriture et architecture',
        prompt: 'Quelle langue écrite et quels monuments caractérisent Axoum ?',
        solution: 'La langue guèze (avec son syllabaire propre) et les stèles funéraires monolithiques géantes.'
      }
    ],
    quiz: [
      {
        question: 'Quel était le grand port maritime du royaume d’Axoum sur la mer Rouge ?',
        options: ['Carthage', 'Adoulis', 'Alexandrie', 'Saint-Louis'],
        correctIndex: 1,
        explanation: 'Adoulis reliait les hauts plateaux axoumites aux routes de la Méditerranée et de l’océan Indien.'
      },
      {
        question: 'Quel roi d’Axoum adopte le christianisme au IVe siècle ?',
        options: ['Narmer', 'Ézana', 'Soundiata', 'Ménélik II'],
        correctIndex: 1,
        explanation: 'Ézana se convertit au IVe siècle et fait graver la croix sur ses pièces.'
      },
      {
        question: 'Quelle écriture propre était utilisée dans les inscriptions royales d’Axoum ?',
        options: ['Le guèze', 'Le latin seul', 'Le sanskrit', 'Le runique'],
        correctIndex: 0,
        explanation: 'Le guèze est la langue classique et liturgique de l’Éthiopie.'
      },
      {
        question: 'Quel indice économique atteste la pleine souveraineté d’Axoum ?',
        options: ['La frappe de monnaies d’or, d’argent et de bronze', 'L’usage du billet en papier', 'L’absence de commerce', 'La dépendance à Rome'],
        correctIndex: 0,
        explanation: 'Rares étaient les États antiques autorisés ou capables de frapper leur propre monnaie d’or.'
      }
    ],
    lexicon: [
      { term: 'Adoulis', definition: 'Port principal d’Axoum ouvrant sur la mer Rouge et l’océan Indien.' },
      { term: 'Ézana', definition: 'Grand roi d’Axoum du IVe siècle ayant unifié Kouch et adopté le christianisme.' },
      { term: 'Guèze', definition: 'Langue sémitique et écriture syllabique de l’Éthiopie ancienne.' },
      { term: 'Stèle monolithique', definition: 'Pilier funéraire taillé dans un seul bloc de pierre.' }
    ]
  },
  {
    id: '2nde-hist-10-mediterranee-monde-noir',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'La Méditerranée et le monde noir : contacts, échanges, migrations, influences culturelles',
    subtitle: 'Relations anciennes entre Égypte, Nubie, Carthage, Grèce, Rome et Afrique subsaharienne.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Montrer que le Sahara et le Nil ont toujours été des zones de passage et non des barrières infranchissables',
      'Identifier les axes d’échanges commerciaux (or, ivoire, sel, verre, métaux) entre Méditerranée et monde noir',
      'Analyser les migrations et les influences culturelles et intellectuelles réciproques'
    ],
    memo: [
      'Le monde noir n’a jamais été isolé : couloir du Nil (Égypte-Nubie/Kouch) et pistes transsahariennes (chars garamantes, puis dromadaire).',
      'Contacts avec la Grèce et Rome : voyage d’Hérodote, savants grecs formés en Égypte, présence d’Africains dans l’Empire romain (Septime Sévère, Térence).',
      'Échanges : or, ivoire, plumes d’autruche, encens contre tissus, verroterie, sel et métaux.'
    ],
    sections: [
      {
        title: '1. Des routes de contact dès l’Antiquité',
        body: [
          'Contrairement à l’idée d’une Afrique coupée du monde par le Sahara, les échanges entre la Méditerranée et l’Afrique noire sont très anciens. À l’est, le Nil relie naturellement l’Égypte à la Nubie (royaumes de Kerma, Napata et Méroé, dont la XXVe dynastie des « pharaons noirs » règne sur l’Égypte au VIIIe-VIIe s. av. J.-C.).',
          'À l’ouest et au centre, avant même l’assèchement complet du Sahara, des pistes empruntées par des chars à chevaux (gravures rupestres des Garamantes au Fezzan) puis par le dromadaire assurent la liaison entre Carthage/Rome et le Sahel.'
        ]
      },
      {
        title: '2. Échanges commerciaux et migrations',
        body: [
          'Carthaginois (périple d’Hannon le long des côtes atlantiques africaines jusqu’au golfe de Guinée ?) et marchands romains recherchent l’or, l’ivoire, l’ébène, les animaux exotiques et les esclaves, en échange de tissus, céramiques, perles de verre et sel. Des populations noires vivent aussi dans le monde méditerranéen (soldats, artistes, citoyens romains).'
        ]
      },
      {
        title: '3. Influences culturelles réciproques',
        body: [
          'Les auteurs grecs (Homère, Hérodote, Diodore de Sicile) témoignent d’un grand respect pour la sagesse et l’ancienneté de l’Égypte et de l’Éthiopie (terme désignant alors les peuples noirs au sud de l’Égypte). De nombreux savants grecs (Thalès, Pythagore, Platon selon la tradition antique) séjournent en Égypte pour s’initier aux mathématiques, à l’astronomie et à la médecine.'
        ],
        callout: {
          type: 'info',
          title: 'Les « Pharaons noirs » de Napata (XXVe dynastie)',
          text: 'Aux VIIIe–VIIe siècles av. J.-C., les rois nubiens de Kouch (Piânkhy, Taharqa) conquièrent et réunifient l’Égypte, bâtissant pyramides et temples de Méroé jusqu’au Delta.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-10-1',
        title: 'Exercice 1 : Le Sahara, barrière ou trait d’union ?',
        prompt: 'Montrez par deux preuves historiques que le Sahara n’a pas isolé l’Afrique noire de la Méditerranée.',
        solution: '1) Les gravures rupestres de chars sahariens reliant la Tripolitaine au fleuve Niger (route des Garamantes). 2) L’essor du commerce transsaharien de l’or et du sel amplifié par l’introduction du dromadaire.'
      },
      {
        id: 'ex-2nde-hist-10-2',
        title: 'Exercice 2 : L’axe du Nil',
        prompt: 'Quel royaume nubien a donné à l’Égypte la XXVe dynastie dite des « pharaons noirs » ?',
        solution: 'Le royaume de Kouch (Napata, puis Méroé), avec des souverains comme Piânkhy et Taharqa.'
      },
      {
        id: 'ex-2nde-hist-10-3',
        title: 'Exercice 3 : Périple d’Hannon',
        prompt: 'Qui était Hannon et quel exploit maritime lui attribue-t-on ?',
        solution: 'Un navigateur carthaginois du Ve siècle av. J.-C. qui aurait longé la côte atlantique de l’Afrique au-delà du détroit de Gibraltar, passant près des côtes sénégalaises jusqu’au golfe de Guinée.'
      }
    ],
    quiz: [
      {
        question: 'Quel peuple antique du Fezzan (Sahara central) assurait des liaisons en chars vers le Sahel ?',
        options: ['Les Vikings', 'Les Garamantes', 'Les Gaulois', 'Les Huns'],
        correctIndex: 1,
        explanation: 'Les Garamantes contrôlaient les routes oasiennes entre la Méditerranée et l’Afrique subsaharienne.'
      },
      {
        question: 'Quel pharaon nubien appartient à la célèbre XXVe dynastie ?',
        options: ['Taharqa', 'Khéops', 'Ramsès II', 'Ézana'],
        correctIndex: 0,
        explanation: 'Taharqa est l’un des plus grands souverains de la XXVe dynastie kouchite.'
      },
      {
        question: 'Quel navigateur carthaginois aurait exploré la côte atlantique africaine au Ve s. av. J.-C. ?',
        options: ['Ulysse', 'Hannon', 'Marco Polo', 'Vasco de Gama'],
        correctIndex: 1,
        explanation: 'Le Périple d’Hannon relate une expédition carthaginoise le long de l’Afrique de l’Ouest.'
      },
      {
        question: 'Quel animal introduit au Sahara vers le début de notre ère a révolutionné les échanges transsahariens ?',
        options: ['Le renne', 'Le dromadaire', 'Le lama', 'L’éléphant d’Asie'],
        correctIndex: 1,
        explanation: 'Sobre et résistant, le dromadaire (« vaisseau du désert ») intensifie le commerce transsaharien.'
      }
    ],
    lexicon: [
      { term: 'Kouch (Nubie)', definition: 'Puissant royaume africain au sud de l’Égypte (Kerma, Napata, Méroé).' },
      { term: 'Garamantes', definition: 'Peuple saharien antique du Fezzan acteur du commerce transsaharien.' },
      { term: 'Périple d’Hannon', definition: 'Récit antique d’une expédition maritime carthaginoise le long de la côte ouest-africaine.' },
      { term: 'Syncrétisme culturel', definition: 'Fusion d’éléments culturels ou religieux issus de civilisations différentes en contact.' }
    ]
  },
  {
    id: '2nde-hist-11-parente-egypte-afrique-senegal',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'Parenté entre la civilisation égyptienne et le reste de l’Afrique : exemple du Sénégal (activité de consolidation)',
    subtitle: 'Les travaux de Cheikh Anta Diop et Théophile Obenga : comparaisons linguistiques, culturelles et sociales.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre la thèse de l’unité culturelle de l’Afrique noire défendue par Cheikh Anta Diop',
      'Examiner les arguments linguistiques comparant l’égyptien ancien et le wolof (et autres langues africaines)',
      'Comparer les traits sociaux et culturels (matrilinéarité, totémisme, royauté sacrée, rites) et adopter une démarche de dossier critique'
    ],
    memo: [
      'Colloque du Caire (UNESCO, 1974) : Cheikh Anta Diop et Théophile Obenga défendent le rattachement de l’Égypte pharaonique à l’univers négro-africain.',
      'Arguments linguistiques (wolof / égyptien ancien) : similitudes lexicales et grammaticales (ex. Kemet/Khem = noir, Ra/Rê = soleil/ciel, démonstratifs, classes).',
      'Arguments culturels : matrilinéarité, royauté sacrée, circoncision, conception de la force vitale.'
    ],
    sections: [
      {
        title: '1. La thèse de Cheikh Anta Diop et le Colloque du Caire (1974)',
        body: [
          'Dans Nations nègres et culture (1954) puis Antériorité des civilisations nègres et Parenté génétique de l’égyptien pharaonique et des langues négro-africaines (1977), le savant sénégalais Cheikh Anta Diop soutient que la civilisation égyptienne antique appartient pleinement au monde africain, tout comme la Grèce antique est le berceau de l’Europe.',
          'Lors du Colloque international du Caire organisé par l’UNESCO en 1974, Cheikh Anta Diop et le linguiste congolais Théophile Obenga présentent des preuves anthropologiques, historiques et linguistiques qui marquent profondément l’historiographie mondiale.'
        ],
        table: {
          headers: ['Domaine de comparaison', 'Égypte pharaonique', 'Sénégal / Afrique de l’Ouest'],
          rows: [
            ['Linguistique (ex. wolof)', 'Km (noir), Ntr (dieu/force), démonstratifs b/f/m', 'Khem (noir/brûlé), Nit (être humain), classificateurs nominaux'],
            ['Organisation familiale', 'Rôle majeur de la lignée maternelle (succession royale)', 'Matrilinéarité (meen/xeet chez les Sérères, Wolofs, Diolas)'],
            ['Pouvoir politique', 'Pharaon sacré garant de la fertilité (Maât)', 'Roi sacré (Bourba, Damel, Maad) garant des récoltes et de l’ordre'],
            ['Rites sociaux', 'Circoncision rituelle ancienne, totémisme (nomes)', 'Rites d’initiation, totems familiaux (mbagn / interdit clanique)']
          ]
        }
      },
      {
        title: '2. Comparaisons linguistiques et socio-culturelles avec le Sénégal',
        body: [
          'Dans son travail comparatif, Cheikh Anta Diop rapproche des racines grammaticales et lexicales de l’égyptien ancien et du wolof (morphèmes du passé, pronoms, vocabulaire de base), ainsi que des institutions communes : importance de la parenté maternelle (matrilinéarité chez les Sérères et dans le Cayor/Walo), conception sacrée de la royauté et rôle des classes d’âge.'
        ]
      },
      {
        title: '3. Méthode pour réaliser un dossier ou exposé nuancé',
        body: [
          'Pour un dossier scolaire de Seconde, présentez clairement : 1) le contexte scientifique de la recherche ; 2) les arguments linguistiques, iconographiques et culturels précis ; 3) les débats méthodologiques entre spécialistes (en rappelant l’apport décisif de l’école historique africaine à l’équilibre de la science historique).'
        ],
        callout: {
          type: 'tip',
          title: 'Rigueur méthodologique',
          text: 'En linguistique historique, on ne se contente pas de mots qui se ressemblent par hasard : il faut montrer des correspondances phonétiques et grammaticales régulières.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-11-1',
        title: 'Exercice 1 : Le Colloque du Caire (1974)',
        prompt: 'Qui a représenté et défendu avec succès l’approche africaine de l’égyptologie au Colloque du Caire en 1974 ?',
        solution: 'Cheikh Anta Diop (Sénégal) et Théophile Obenga (Congo), dans le cadre de la préparation de l’Histoire générale de l’Afrique de l’UNESCO.'
      },
      {
        id: 'ex-2nde-hist-11-2',
        title: 'Exercice 2 : Traits culturels communs',
        prompt: 'Citez deux traits sociaux ou culturels communs rapprochant l’Égypte ancienne et les sociétés traditionnelles sénégalaises.',
        solution: '1) L’importance de la lignée maternelle (matrilinéarité) dans la transmission du pouvoir ou du statut. 2) La conception sacrée de la royauté liée à la fertilité de la terre et à l’ordre moral.'
      },
      {
        id: 'ex-2nde-hist-11-3',
        title: 'Exercice 3 : Plan d’exposé',
        prompt: 'Proposez un plan en 3 parties pour un exposé sur « Égypte ancienne et Sénégal : des parentés culturelles et linguistiques ».',
        solution: 'I. Contexte et démarche de Cheikh Anta Diop (1954-1974). II. Les parentés linguistiques (égyptien ancien et wolof/langues africaines). III. Les convergences sociales, politiques et rituelles.'
      }
    ],
    quiz: [
      {
        question: 'En quelle année s’est tenu le célèbre Colloque du Caire sur le peuplement de l’Égypte ancienne ?',
        options: ['1954', '1960', '1974', '1986'],
        correctIndex: 2,
        explanation: 'Le Colloque du Caire organisé par l’UNESCO a eu lieu en 1974.'
      },
      {
        question: 'Quel linguiste congolais a épaulé Cheikh Anta Diop au Colloque du Caire ?',
        options: ['Théophile Obenga', 'Joseph Ki-Zerbo', 'Djibril Tamsir Niane', 'Amadou Hampâté Bâ'],
        correctIndex: 0,
        explanation: 'Théophile Obenga a présenté une démonstration linguistique comparée aux côtés de Cheikh Anta Diop.'
      },
      {
        question: 'Avec quelle langue sénégalaise Cheikh Anta Diop compare-t-il particulièrement l’égyptien ancien ?',
        options: ['Le wolof', 'Le grec', 'Le portugais', 'L’anglais'],
        correctIndex: 0,
        explanation: 'Cheikh Anta Diop consacre un ouvrage majeur à la parenté entre l’égyptien pharaonique et le wolof.'
      },
      {
        question: 'Quel principe familial rapproche l’Égypte ancienne de plusieurs sociétés sénégalaises (Sérères, Wolofs) ?',
        options: ['La matrilinéarité (importance de la lignée maternelle)', 'L’absence de famille', 'La monarchie élective européenne', 'Le servage médiéval'],
        correctIndex: 0,
        explanation: 'La transmission par la lignée maternelle joue un rôle social et successoral majeur dans les deux cas.'
      }
    ],
    lexicon: [
      { term: 'Égyptologie', definition: 'Science étudiant l’histoire, la langue et la civilisation de l’Égypte ancienne.' },
      { term: 'Matrilinéarité', definition: 'Système de filiation ou de succession privilégiant la lignée maternelle.' },
      { term: 'Parenté génétique (linguistique)', definition: 'Filiation commune de deux langues issues d’une même langue mère ancienne.' },
      { term: 'Colloque du Caire', definition: 'Rencontre scientifique internationale de l’UNESCO (1974) sur l’Égypte pharaonique et l’Afrique.' }
    ]
  },
  {
    id: '2nde-hist-13-islamisation-afrique-occidentale',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'Le processus d’islamisation en Afrique occidentale',
    subtitle: 'Introduction pacifique par les routes transsahariennes, extension des grands empires et impact culturel.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer les voies d’introduction de l’islam en Afrique de l’Ouest dès les VIIIe–XIe siècles (commerce transsaharien, Almoravides)',
      'Retracer son extension au Tekrour, au Ghana, au Mali (Kankou Moussa) et au Songhaï (Askia Mohamed)',
      'Évaluer son impact religieux, politique, juridique et intellectuel (Tombouctou, Djenné)'
    ],
    memo: [
      'Introduction dès le VIIIe–IXe s. par les commerçants berbères/arabes (Wangara, Dioula) le long des routes de l’or et du sel.',
      'XIe s. : conversion précoce du Tekrour (War Jabi, ~1030-1040) et mouvement almoravide.',
      'Apogée XIVe–XVIe s. : Kankou Moussa (Mali, 1324), Askia Mohamed (Songhaï) ; essor de Tombouctou et Djenné.'
    ],
    sections: [
      {
        title: '1. Introduction pacifique et commerce transsaharien',
        body: [
          'L’islam pénètre en Afrique occidentale à partir des VIIIe–IXe siècles non pas d’abord par la conquête militaire, mais pacifiquement par les marchands nord-africains qui traversent le Sahara pour échanger le sel (Taghaza), les tissus et les livres contre l’or du Bambouk et du Bouré.',
          'Les commerçants locaux (Soninkés, Dioulas, Wangara) adoptent l’islam qui offre un droit commercial commun, l’écriture arabe et un réseau de confiance. Au XIe siècle, le royaume du Tekrour (moyenne vallée du fleuve Sénégal) sous le roi War Jabi devient l’un des tout premiers États islamisés.'
        ],
        table: {
          headers: ['Étape / État', 'Période', 'Faits marquants'],
          rows: [
            ['Tekrour (Sénégal)', 'XIe siècle (~1040)', 'Conversion de War Jabi ; premier foyer musulman ouest-africain'],
            ['Empire du Ghana', 'XIe siècle (Almoravides)', 'Cohabitation puis islamisation de la cour à Koumbi Saleh'],
            ['Empire du Mali', 'XIIIe–XIVe s. (Kankou Moussa, 1324)', 'Pèlerinage célèbre à La Mecque, essor de Tombouctou'],
            ['Empire du Songhaï', 'XVe–XVIe s. (Askia Mohamed)', 'Apogée universitaire de Sankoré à Tombouctou']
          ]
        }
      },
      {
        title: '2. Extension et rayonnement intellectuel',
        body: [
          'Les souverains des grands empires médiévaux (Kankou Moussa au Mali, Askia Mohamed au Songhaï) encouragent la construction de mosquées (Djenné, Sankoré) et attirent des savants. Tombouctou devient une métropole intellectuelle de renommée mondiale abritant des milliers de manuscrits (droit, astronomie, histoire, médecine).'
        ]
      },
      {
        title: '3. Impact politique, social et syncrétisme',
        body: [
          'L’islam apporte l’écriture arabe (puis l’Ajami), un système juridique (cadis) et des conseillers lettrés pour administrer les empires. Toutefois, dans les campagnes, l’islam cohabite longtemps avec les croyances traditionnelles avant les réformes plus rigoureuses des XVIIIe–XIXe siècles.'
        ],
        callout: {
          type: 'info',
          title: 'Le rôle pionnier du Tekrour',
          text: 'Dès le XIe siècle, les lettrés du Tekrour (appelés Toucouleurs / Halpulaaren) contribuent activement à la diffusion de l’islam dans toute l’Afrique de l’Ouest.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-13-1',
        title: 'Exercice 1 : Rôle du commerce',
        prompt: 'Pourquoi les marchands ont-ils joué un rôle décisif dans l’islamisation de l’Afrique de l’Ouest ?',
        solution: 'Les caravanes transsahariennes et les réseaux marchands dioulas/wangara créaient des contacts réguliers, apportaient l’écriture et offraient des règles juridiques communes facilitant les affaires.'
      },
      {
        id: 'ex-2nde-hist-13-2',
        title: 'Exercice 2 : Le Tekrour',
        prompt: 'Situez le royaume du Tekrour et rappelez son rôle au XIe siècle.',
        solution: 'Situé dans la moyenne vallée du fleuve Sénégal (Fouta-Toro), le Tekrour s’islamise très tôt sous War Jabi (~1040) et devient un foyer de rayonnement religieux.'
      },
      {
        id: 'ex-2nde-hist-13-3',
        title: 'Exercice 3 : Tombouctou',
        prompt: 'Quel rôle intellectuel jouait Tombouctou aux XVe–XVIe siècles ?',
        solution: 'C’était un grand centre universitaire (université de Sankoré) et de copie de manuscrits attirant étudiants et savants de tout le monde musulman.'
      }
    ],
    quiz: [
      {
        question: 'Quel est le principal vecteur initial de l’islam en Afrique occidentale dès les VIIIe–IXe s. ?',
        options: ['Le commerce transsaharien (marchands berbères, arabes et dioulas)', 'Les navires portugais', 'Le chemin de fer', 'L’Empire romain'],
        correctIndex: 0,
        explanation: 'L’islam progresse d’abord pacifiquement le long des routes commerciales transsahariennes.'
      },
      {
        question: 'Quel royaume de la vallée du fleuve Sénégal s’islamise dès le XIe siècle sous War Jabi ?',
        options: ['Le Cayor', 'Le Tekrour', 'Le Gaabu', 'Le Dahomey'],
        correctIndex: 1,
        explanation: 'Le Tekrour est un des premiers États islamisés d’Afrique de l’Ouest.'
      },
      {
        question: 'Quel empereur du Mali effectue un célèbre pèlerinage à La Mecque en 1324 ?',
        options: ['Soundiata Keïta', 'Kankou Moussa (Mansa Moussa)', 'Askia Mohamed', 'Ndiadiane Ndiaye'],
        correctIndex: 1,
        explanation: 'Le pèlerinage fastueux de Kankou Moussa en 1324 fait connaître la richesse du Mali jusqu’en Europe.'
      },
      {
        question: 'Quelle ville du Songhaï abritait la célèbre université de Sankoré ?',
        options: ['Koumbi Saleh', 'Tombouctou', 'Dakar', 'Abomey'],
        correctIndex: 1,
        explanation: 'Tombouctou rayonnait par ses écoles coraniques et sa bibliothèque de Sankoré.'
      }
    ],
    lexicon: [
      { term: 'Tekrour', definition: 'Royaume médiéval de la vallée du fleuve Sénégal, foyer précoce de l’islam ouest-africain.' },
      { term: 'Wangara / Dioula', definition: 'Réseaux de marchands ouest-africains assurant le commerce de l’or et de la kola.' },
      { term: 'Sankoré', definition: 'Grande mosquée-université de Tombouctou aux XVe–XVIe siècles.' },
      { term: 'Cadi', definition: 'Juge musulman appliquant le droit islamique.' }
    ]
  }
];
