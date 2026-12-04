function buildHistoryLesson({
  id,
  part,
  chapter,
  title,
  description,
  duration,
  tags,
  objectives,
  prerequisites,
  diagram,
  sections,
  quiz,
  exercises,
  memo,
  lexicon
}) {
  return {
    id,
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part,
    chapter,
    title,
    description,
    duration,
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/histoire',
    tags,
    objectives,
    prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)),
    quiz,
    exercises,
    memo,
    lexicon
  };
}

export const LESSONS_5EME_HISTOIRE_PART2 = [
  buildHistoryLesson({
    id: '5eme-hist-13-senegambie-presentation',
    part: 'Partie 3 : La Sénégambie du XIe au XVIe siècle',
    chapter: 'Chapitre 13 : Présentation de la Sénégambie',
    title: 'Présentation : cadre géographique, peuplement, découpage',
    description: 'Espace géographique de la Sénégambie (entre les fleuves Sénégal et Gambie jusqu’au Rio Grande), diversité des peuples et grands ensembles politiques du XIe au XVIe siècle.',
    duration: '1 h',
    tags: ['Sénégambie', 'Peuplement', 'Fleuve Sénégal', 'Gambie'],
    objectives: [
      'Délimiter l’espace sénégambien sur une carte d’Afrique de l’Ouest.',
      'Identifier les principaux groupes de peuplement et leurs brassages historiques.',
      'Repérer les grands ensembles politiques (Tekrour, Jolof, Gaabu) du XIe au XVIe siècle.'
    ],
    prerequisites: ['Savoir situer le Sénégal et ses fleuves principaux (6ème).'],
    diagram: 'senegalRegions',
    sections: [
      {
        id: 'sec-1',
        title: '1. Un espace géographique ouvert et traversé par de grands fleuves',
        paragraphs: [
          'La Sénégambie désigne l’ensemble géographique compris entre la vallée du fleuve Sénégal au Nord, le fleuve Gambie au centre et les rivières du Sud (Casamance, Rio Geba), jusqu’aux plateaux du Fouta-Djalon.',
          'Bordée à l’Ouest par l’océan Atlantique, cette région fait le lien entre le monde saharien, le Soudan occidental (Ghana, Mali) et la forêt guinéenne.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Un peuplement ancien et métissé',
        paragraphs: [
          'La Sénégambie est habitée depuis la préhistoire (sites mégalithiques du Sine-Saloum, amas coquilliers). Entre le XIe et le XVIe siècle, des migrations venues de la vallée du Nil, du Sahara, du Wagadou et du Mandé rencontrent les populations locales pour former les grands peuples sénégambiens : Halpulaar (Toucouleurs et Peuls), Wolofs, Sérères, Soninkés, Mandingues, Diolas, Bassaris...'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Découpage politique du XIe au XVIe siècle',
        paragraphs: [
          'Trois pôles politiques structurent la région durant cette période : le Tekrour et le Fouta au Nord (vallée du fleuve Sénégal), l’empire du Jolof au centre-ouest, et l’empire du Gaabu au Sud.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Entre quels deux grands fleuves principaux s’étend le cœur de la Sénégambie ?', options: ['Le Nil et le Congo', 'Le Sénégal et la Gambie', 'Le Zambèze et le Limpopo', 'Le Tigre et l’Euphrate'], correctIndex: 1, explanation: 'Le nom « Sénégambie » associe les bassins des fleuves Sénégal et Gambie.' },
      { id: 'q2', question: 'Quel site du Sine-Saloum témoigne du peuplement ancien de la Sénégambie ?', options: ['Les cercles mégalithiques', 'Les pyramides de Gizeh', 'Le Colisée', 'Le Machu Picchu'], correctIndex: 0, explanation: 'Les cercles mégalithiques de Sénégambie (Sine Ngayène, Wassu) sont classés au patrimoine mondial.' },
      { id: 'q3', question: 'Quels sont les trois grands ensembles politiques de Sénégambie du XIe au XVIe siècle ?', options: ['Tekrour/Fouta, Jolof et Gaabu', 'Ghana, Rome et Carthage', 'Oyo, Ifé et Aksoum', 'Aztèques, Mayas et Incas'], correctIndex: 0, explanation: 'Tekrour/Fouta au Nord, Jolof au centre et Gaabu au Sud.' },
      { id: 'q4', question: 'Comment se caractérise le peuplement de la Sénégambie ?', options: ['Par un isolement total', 'Par des brassages anciens entre populations locales et migrations sahariennes/mandé', 'Par une seule ethnie', 'Par l’absence d’agriculture'], correctIndex: 1, explanation: 'La Sénégambie est une terre de rencontres et de brassages culturels anciens.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Délimiter la Sénégambie', statement: 'Citer les limites naturelles (océan, fleuves) de l’espace sénégambien.', solution: 'À l’Ouest : l’océan Atlantique ; au Nord : le fleuve Sénégal ; au centre-sud : les fleuves Gambie, Casamance et jusqu’au Rio Grande / Fouta-Djalon.' },
      { id: 'ex2', title: 'Exercice 2 : Trois pôles politiques', statement: 'Associer chaque ensemble à sa position géographique : Tekrour/Fouta, Jolof, Gaabu.', solution: 'Tekrour/Fouta : Nord (vallée du fleuve Sénégal) ; Jolof : centre-ouest ; Gaabu : Sud (Casamance, Gambie, Guinée-Bissau).' },
      { id: 'ex3', title: 'Exercice 3 : Unité et diversité', statement: 'Citer 4 peuples vivant historiquement en Sénégambie.', solution: 'Wolofs, Sérères, Halpulaar (Peuls/Toucouleurs), Diolas, Mandingues, Soninkés...' }
    ],
    memo: ['Sénégambie = espace entre Sénégal, Gambie, Casamance et Atlantique.', '3 pôles (XIe–XVIe s.) : Tekrour/Fouta (Nord), Jolof (Centre), Gaabu (Sud).'],
    lexicon: [
      { term: 'Sénégambie', def: 'Ensemble géographique et historique regroupant les bassins des fleuves Sénégal et Gambie.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-14-tekrour-fouta',
    part: 'Partie 3 : La Sénégambie du XIe au XVIe siècle',
    chapter: 'Chapitre 14 : Le Tekrour et le Fouta',
    title: 'Le Tekrour et le Fouta',
    description: 'Le royaume du Tekrour (premier État islamisé de Sénégambie au XIe s. avec War Diaby), le passage du Denianké avec Koli Tenguella (XVIe s.) et le Fouta Toro.',
    duration: '1 h',
    tags: ['Tekrour', 'Fouta Toro', 'War Diaby', 'Koli Tenguella'],
    objectives: [
      'Situer le Tekrour dans la moyenne vallée du fleuve Sénégal et expliquer son islamisation précoce (XIe s.).',
      'Retracer la transition vers la dynastie denianké fondée par Koli Tenguella au XVIe siècle.',
      'Décrire l’économie fluviale et transsaharienne du Tekrour et du Fouta.'
    ],
    prerequisites: ['Connaître le mouvement almoravide et l’empire du Ghana.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Le Tekrour, foyer ancien et premier État musulman',
        paragraphs: [
          'Situé dans la moyenne vallée du fleuve Sénégal (actuel Fouta Toro), le royaume du Tekrour apparaît dès les IXe–Xe siècles. Sous le règne de War Diaby (mort vers 1040), le Tekrour devient le premier royaume d’Afrique de l’Ouest à adopter officiellement l’islam.',
          'Il entretient des liens étroits avec les Almoravides et rayonne comme centre commercial (or, coton, mil, cuir).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Du Tekrour au Fouta denianké (XVIe siècle)',
        paragraphs: [
          'Après avoir subi l’influence du Ghana puis du Mali et du Jolof, la vallée du fleuve est unifiée au début du XVIe siècle par le chef peul Koli Tenguella. Il fonde la dynastie des Deniankobé (Denianké) et donne au pays le nom de Fouta Toro, avec le titre royal de Satigui.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Vie économique : le waalo et le jeeri',
        paragraphs: [
          'La prospérité du Fouta repose sur la complémentarité entre l’agriculture de décrue dans les terres inondées du fleuve (waalo), l’agriculture pluviale (jeeri), l’élevage et la pêche fluviale.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel souverain du Tekrour adopta l’islam au XIe siècle ?', options: ['War Diaby', 'Ndiadiane Ndiaye', 'Soundjata Keïta', 'Tiramakhan'], correctIndex: 0, explanation: 'War Diaby fit du Tekrour le premier État musulman d’Afrique occidentale.' },
      { id: 'q2', question: 'Qui fonda la dynastie des Denianké au Fouta Toro au XVIe siècle ?', options: ['Koli Tenguella', 'War Diaby', 'Askia Mohamed', 'Lat Dior'], correctIndex: 0, explanation: 'Koli Tenguella unifia le Fouta Toro et fonda la dynastie denianké.' },
      { id: 'q3', question: 'Quel titre portait le souverain denianké du Fouta Toro ?', options: ['Le Bourba', 'Le Satigui', 'Le Kaya Maghan', 'L’Oba'], correctIndex: 1, explanation: 'Le roi denianké portait le titre de Satigui.' },
      { id: 'q4', question: 'Dans la vallée du fleuve Sénégal, comment appelle-t-on les terres inondées cultivées après la décrue ?', options: ['Le waalo', 'La steppe', 'La toundra', 'Le ribat'], correctIndex: 0, explanation: 'Les terres du waalo permettent des cultures de décrue très fertiles.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Rôle historique du Tekrour', statement: 'Pourquoi le royaume du Tekrour occupe-t-il une place particulière dans l’histoire religieuse de l’Afrique de l’Ouest ?', solution: 'Parce qu’il fut, dès le XIe siècle sous War Diaby, le premier État ouest-africain officiellement islamisé.' },
      { id: 'ex2', title: 'Exercice 2 : Koli Tenguella', statement: 'Quel changement politique Koli Tenguella réalise-t-il au XVIe siècle ?', solution: 'Il met fin aux tutelles extérieures, unifie la vallée sous la dynastie denianké et prend le titre de Satigui du Fouta Toro.' },
      { id: 'ex3', title: 'Exercice 3 : Waalo et Jeeri', statement: 'Quelle est la différence entre la culture de waalo et celle de jeeri ?', solution: 'Le waalo utilise l’humidité laissée par la crue du fleuve (décrue) ; le jeeri dépend uniquement des pluies de l’hivernage.' }
    ],
    memo: ['Tekrour (XIe s.) : War Diaby, premier État musulman de Sénégambie.', 'XVIe s. : Koli Tenguella fonde la dynastie denianké (Satigui) du Fouta Toro.'],
    lexicon: [
      { term: 'Satigui', def: 'Titre porté par les souverains de la dynastie denianké au Fouta Toro.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-15-empire-jolof',
    part: 'Partie 3 : La Sénégambie du XIe au XVIe siècle',
    chapter: 'Chapitre 15 : L’empire du Jolof',
    title: 'L’empire du Jolof',
    description: 'Fondation légendaire et historique par Ndiadiane Ndiaye, les royaumes vassaux (Cayor, Baol, Walo, Sine, Saloum), organisation sociale et éclatement après Danki (1549).',
    duration: '2 h',
    tags: ['Jolof', 'Ndiadiane Ndiaye', 'Bourba', 'Danki 1549'],
    objectives: [
      'Raconter l’origine et l’expansion de l’empire du Jolof autour du Bourba Ndiadiane Ndiaye.',
      'Citer les provinces ou royaumes composants (Jolof, Walo, Cayor, Baol, Sine, Saloum).',
      'Expliquer l’organisation sociale et la bataille de Danki (1549) qui entraîne l’éclatement de l’empire.'
    ],
    prerequisites: ['Savoir situer le centre-ouest du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Fondation par Ndiadiane Ndiaye (XIIIe – XIVe siècle)',
        paragraphs: [
          'Selon la tradition orale, Ndiadiane Ndiaye, surgi des eaux du fleuve Sénégal pour arbitrer pacifiquement un conflit de pêcheurs dans le Walo, est reconnu comme souverain légitime. Il fonde l’empire du Jolof et porte le titre de Bourba Jolof.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Une confédération de royaumes et une société hiérarchisée',
        paragraphs: [
          'À son apogée, l’empire du Jolof regroupe plusieurs provinces ou royaumes vassaux : le Walo (Brak), le Cayor (Damel), le Baol (Teigne), le Sine (Bour Sine) et le Saloum (Bour Saloum), qui reconnaissent l’autorité du Bourba et lui versent un tribut annuel.',
          'La société traditionnelle est structurée en ordres : les nobles et hommes libres (geer), les artisans castés (nyeenyo : forgerons, griots, tisserands, cordonniers) et les captifs (jaam).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. L’éclatement après la bataille de Danki (1549)',
        paragraphs: [
          'Au XVIe siècle, le développement du commerce atlantique avec les Portugais enrichit les provinces côtières comme le Cayor. En 1549, à la bataille de Danki, Amary Ngoné Sobel Fall (héritier du Cayor) bat le Bourba Lélé Fouli Fak. Le Cayor, suivi du Baol, du Walo, du Sine et du Saloum, prend son indépendance.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel titre portait le souverain suprême de l’empire du Jolof ?', options: ['Damel', 'Bourba', 'Brak', 'Satigui'], correctIndex: 1, explanation: 'L’empereur du Jolof portait le titre de Bourba Jolof.' },
      { id: 'q2', question: 'Qui est le fondateur traditionnel de l’empire du Jolof ?', options: ['Ndiadiane Ndiaye', 'Koli Tenguella', 'Tiramakhan Traoré', 'Alboury Ndiaye'], correctIndex: 0, explanation: 'Ndiadiane Ndiaye fonda le Jolof aux XIIIe–XIVe siècles.' },
      { id: 'q3', question: 'Quelle bataille de 1549 marque la victoire du Cayor et le début de l’éclatement du Jolof ?', options: ['Kirina', 'Danki', 'Tondibi', 'Dekheulé'], correctIndex: 1, explanation: 'Amary Ngoné Sobel remporta la bataille de Danki en 1549.' },
      { id: 'q4', question: 'Quel titre portait le souverain du Cayor ?', options: ['Damel', 'Teigne', 'Bour Sine', 'Brak'], correctIndex: 0, explanation: 'Damel (Cayor), Teigne (Baol), Brak (Walo), Bour (Sine/Saloum).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Les royaumes vassaux', statement: 'Citer 4 royaumes qui faisaient partie de l’empire du Jolof avant 1549 et le titre de leurs souverains.', solution: 'Walo (Brak), Cayor (Damel), Baol (Teigne), Sine (Bour Sine), Saloum (Bour Saloum).' },
      { id: 'ex2', title: 'Exercice 2 : Causes de l’éclatement', statement: 'Pourquoi le Cayor s’est-il révolté contre le Bourba Jolof en 1549 ?', solution: 'Enrichi par le commerce atlantique côtier et refusant l’humiliation du tribut annuel, le Cayor mené par Amary Ngoné Sobel a revendiqué son indépendance à Danki.' },
      { id: 'ex3', title: 'Exercice 3 : Structure sociale', statement: 'Nommer les trois grands groupes de la société traditionnelle du Jolof.', solution: 'Les geer (hommes libres/nobles), les nyeenyo (artisans et griots) et les jaam (captifs).' }
    ],
    memo: ['Jolof : fondé par Ndiadiane Ndiaye (Bourba Jolof).', 'Vassaux : Walo, Cayor, Baol, Sine, Saloum.', '1549 : bataille de Danki (Amary Ngoné Sobel) → indépendance des royaumes côtiers.'],
    lexicon: [
      { term: 'Bourba', def: 'Titre royal porté par le souverain du Jolof.' },
      { term: 'Vassal', def: 'État ou chef qui reconnaît l’autorité d’un souverain supérieur et lui paie un tribut.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-16-empire-gaabu',
    part: 'Partie 3 : La Sénégambie du XIe au XVIe siècle',
    chapter: 'Chapitre 16 : L’empire du Gaabu',
    title: 'L’empire du Gaabu',
    description: 'Fondation par Tiramakhan Traoré (lieutenant de Soundjata), capitale Kansala, organisation en provinces (Niani, Kantora, Fouladou...), culture mandingue et tolérance.',
    duration: '2 h',
    tags: ['Gaabu', 'Kaabu', 'Tiramakhan', 'Kansala', 'Casamance'],
    objectives: [
      'Situer l’empire du Gaabu (entre Gambie, Casamance et Guinée-Bissau) et rappeler sa fondation par Tiramakhan Traoré.',
      'Décrire son organisation politique fédérale autour de la capitale Kansala et du Mansaba.',
      'Montrer le rayonnement culturel (kora, tradition orale mandingue) et économique du Gaabu.'
    ],
    prerequisites: ['Connaître la fondation de l’empire du Mali par Soundjata Keïta.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Des origines liées à l’empire du Mali',
        paragraphs: [
          'Au XIIIe siècle, Soundjata Keïta envoie vers l’Ouest son général Tiramakhan Traoré. Celui-ci fonde une puissante province occidentale du Mali qui, après le déclin du Mali au XVe–XVIe siècle, devient un empire indépendant : le Gaabu (ou Kaabu).',
          'Il couvre le Sud de la Gambie, la Casamance, une partie du Sénégal oriental et la Guinée-Bissau actuelle.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Organisation politique : Kansala et les provinces',
        paragraphs: [
          'Le Gaabu est une confédération de provinces (Niani, Wouli, Kantora, Pakao, Mana...) dirigées par des chefs locaux, sous l’autorité d’un souverain suprême résidant à la capitale fortifiée de Kansala.',
          'Les dynasties guerrières des Nianthio assurent la défense de l’empire et le contrôle des routes commerciales entre l’intérieur et l’Atlantique.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Économie et rayonnement culturel',
        paragraphs: [
          'Riche en riziculture (Casamance), en cire, en miel et en échanges commerciaux, le Gaabu est aussi le berceau de grandes traditions musicales et poétiques mandingues, notamment l’essor de la kora (luth-harpe à 21 cordes).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel lieutenant de Soundjata Keïta est à l’origine du Gaabu ?', options: ['Tiramakhan Traoré', 'Koli Tenguella', 'Sonni Ali Ber', 'Amary Ngoné'], correctIndex: 0, explanation: 'Tiramakhan Traoré fut envoyé vers l’Ouest par Soundjata Keïta au XIIIe siècle.' },
      { id: 'q2', question: 'Quelle était la capitale de l’empire du Gaabu ?', options: ['Kansala', 'Niani', 'Koumbi Saleh', 'Gao'], correctIndex: 0, explanation: 'Kansala (en Guinée-Bissau actuelle) était la capitale fortifiée du Gaabu.' },
      { id: 'q3', question: 'Quelle région du Sénégal actuel faisait partie de l’aire du Gaabu ?', options: ['La Casamance', 'Le Walo uniquement', 'Le cap Vert uniquement', 'Le désert du Ferlo Nord'], correctIndex: 0, explanation: 'Le Gaabu englobait la Casamance, la Gambie méridionale et la Guinée-Bissau.' },
      { id: 'q4', question: 'Quel instrument de musique célèbre s’est particulièrement développé dans l’aire culturelle du Gaabu ?', options: ['La kora', 'Le piano à queue', 'La cornemuse', 'La harpe celtique'], correctIndex: 0, explanation: 'La kora est l’instrument emblématique des griots mandingues du Gaabu.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Lien Mali – Gaabu', statement: 'Expliquer comment est né l’empire du Gaabu.', solution: 'Né d’une conquête occidentale menée par Tiramakhan Traoré pour l’empire du Mali au XIIIe siècle, le Gaabu s’émancipa et devint indépendant lors du déclin du Mali.' },
      { id: 'ex2', title: 'Exercice 2 : Capitale et aristocratie', statement: 'Nommer la capitale du Gaabu et le groupe guerrier dirigeant.', solution: 'Capitale : Kansala. Aristocratie guerrière : les Nianthio.' },
      { id: 'ex3', title: 'Exercice 3 : Héritage culturel', statement: 'Quel héritage culturel du Gaabu est toujours vivant aujourd’hui en Sénégambie ?', solution: 'La musique des griots à la kora, les chants épiques mandingues et les liens historiques entre les peuples de Casamance, de Gambie et de Guinée-Bissau.' }
    ],
    memo: ['Gaabu : fondé par Tiramakhan Traoré (héritage du Mali), capitale Kansala.', 'Aire : Gambie, Casamance, Guinée-Bissau ; essor de la kora.'],
    lexicon: [
      { term: 'Kora', def: 'Instrument à 21 cordes emblématique des griots mandingues d’Afrique de l’Ouest.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-17-synthese-afrique-occidentale',
    part: 'Partie 3 : La Sénégambie du XIe au XVIe siècle',
    chapter: 'Chapitre 17 : Synthèse',
    title: 'Synthèse : unité et diversité des civilisations de l’Afrique occidentale',
    description: 'Bilan comparatif des civilisations d’Afrique occidentale et de Sénégambie : traits d’unité (organisation monarchique, parenté à plaisanterie, commerce, oralité) et diversité.',
    duration: '2 h',
    tags: ['Synthèse', 'Unité et diversité', 'Parenté à plaisanterie', 'Civilisations'],
    objectives: [
      'Dégager les traits communs (unité) des civilisations d’Afrique occidentale du VIIIe au XVIe siècle.',
      'Identifier leurs diversités géographiques, linguistiques, économiques et religieuses.',
      'Comprendre le rôle des valeurs partagées (hospitalité, parenté à plaisanterie, parole donnée).'
    ],
    prerequisites: ['Avoir étudié les chapitres 6 à 16 de 5ème Histoire.'],
    diagram: 'westAfricaEmpires',
    sections: [
      {
        id: 'sec-1',
        title: '1. Les facteurs d’unité',
        paragraphs: [
          'Malgré l’immensité du territoire, les sociétés ouest-africaines partagent de nombreux traits communs : des États structurés en royaumes ou confédérations, une société organisée en ordres ou classes d’âge, la place centrale de la famille élargie, le rôle des griots (mémoire orale) et des mécanismes de paix comme le cousinage ou la parenté à plaisanterie (kal / dendiraagal).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Une riche diversité',
        paragraphs: [
          'La diversité vient des milieux naturels (Sahel pastoral et commerçant, savane céréalière, forêt du golfe de Guinée et riziculture de Casamance), de la variété des langues et des formes artistiques (manuscrits de Tombouctou, bronzes d’Ifé, mégalithes du Sine, kora du Gaabu).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Coexistence religieuse et échanges',
        paragraphs: [
          'Entre religions traditionnelles africaines et islam (adopté précocement au Tekrour et dans les cours impériales du Mali et du Sonrhaï), le dialogue et la coexistence ont longtemps caractérisé l’espace ouest-africain.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel mécanisme social traditionnel aide à prévenir les conflits entre ethnies ou patronymes en Afrique de l’Ouest ?', options: ['La parenté à plaisanterie', 'La guerre féodale', 'L’isolement', 'L’impôt foncier'], correctIndex: 0, explanation: 'La parenté à plaisanterie (cousinage) crée un lien d’humour, de solidarité et de paix.' },
      { id: 'q2', question: 'Quel est un facteur d’unité culturelle dans les empires sahéliens et sénégambiens ?', options: ['Le rôle des griots et de la tradition orale', 'L’usage unique du latin', 'L’absence d’agriculture', 'Le climat polaire'], correctIndex: 0, explanation: 'Les griots transmettent l’histoire, les généalogies et les valeurs communes.' },
      { id: 'q3', question: 'D’où vient principalement la diversité économique de l’Afrique occidentale ?', options: ['De la variété des milieux (Sahel, savane, littoral, forêt)', 'D’un seul climat désertique partout', 'De l’absence d’échanges', 'De la neige'], correctIndex: 0, explanation: 'Chaque zone écologique offre des productions complémentaires (sel, or, mil, riz, cola, poisson).' },
      { id: 'q4', question: 'Quelle est la meilleure attitude face à cette diversité culturelle ?', options: ['Le respect mutuel et la valorisation du patrimoine commun', 'Le rejet des autres langues', 'L’oubli du passé', 'La division'], correctIndex: 0, explanation: 'L’unité dans la diversité est une richesse historique majeure.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Tableau Unité / Diversité', statement: 'Citer 2 éléments d’unité et 2 éléments de diversité entre le Mali, le Jolof et le royaume du Bénin.', solution: 'Unité : monarchie structurée, importance du commerce et de la tradition orale.\nDiversité : milieux (savane, côte atlantique, forêt), arts spécifiques (manuscrits, kora, bronzes), langues et religions.' },
      { id: 'ex2', title: 'Exercice 2 : Parenté à plaisanterie', statement: 'Donner un exemple de parenté à plaisanterie connue au Sénégal et expliquer son utilité.', solution: 'Par exemple entre Sérères et Diolas, ou entre certains noms de famille (Diop/Ndiaye, Diallo/Bâ...) : elle permet de désamorcer les tensions et de renforcer la fraternité.' },
      { id: 'ex3', title: 'Exercice 3 : Synthèse personnelle', statement: 'En 3 phrases, montrer que l’Afrique occidentale précoloniale était ouverte sur le monde.', solution: 'Elle échangeait avec l’Afrique du Nord et la Méditerranée par le commerce transsaharien (or, sel, livres), rayonnait par des universités comme Tombouctou et s’ouvrit aussi sur l’Atlantique à partir du XVe siècle.' }
    ],
    memo: ['Unité : monarchies, tradition orale (griots), parenté à plaisanterie, échanges.', 'Diversité : milieux naturels, langues, expressions artistiques, coexistence religieuse.'],
    lexicon: [
      { term: 'Parenté à plaisanterie', def: 'Institution sociale ouest-africaine unissant deux groupes par des plaisanteries rituelles interdisant tout conflit grave.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-18-systeme-feodal',
    part: 'Partie 4 : L’Europe et l’Amérique du Xe au XVIe siècle',
    chapter: 'Chapitre 18 : Le système féodal en Europe',
    title: 'Le système féodal en Europe',
    description: 'Organisation de la société médiévale européenne en trois ordres, liens de vassalité entre suzerain et vassal (fief, hommage), vie au château fort et vie des paysans dans la seigneurie.',
    duration: '2 h',
    tags: ['Féodalité', 'Seigneurie', 'Vassalité', 'Trois ordres'],
    objectives: [
      'Expliquer les liens personnels entre suzerain et vassal (cérémonie de l’hommage et remise du fief).',
      'Décrire les trois ordres de la société médiévale (ceux qui prient, ceux qui combattent, ceux qui travaillent).',
      'Décrire la seigneurie et les obligations des paysans (vilains et serfs).'
    ],
    prerequisites: ['Connaître la chute de l’Empire romain (476) et le morcellement de l’Europe.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. La pyramide féodale : suzerain et vassaux',
        paragraphs: [
          'Du Xe au XIIIe siècle, face à l’insécurité et à la faiblesse des rois, le pouvoir s’émiette entre de grands seigneurs. Lors de la cérémonie de l’hommage, un noble (le vassal) jure fidélité et aide militaire à un seigneur plus puissant (le suzerain), qui lui remet en échange une terre appelée fief.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Une société divisée en trois ordres',
        table: {
          headers: ['Ordre', 'Membres', 'Fonction sociale'],
          rows: [
            ['Le clergé (ceux qui prient)', 'Évêques, prêtres, moines', 'Assurer le salut des âmes, l’enseignement et l’aide aux pauvres'],
            ['La noblesse (ceux qui combattent)', 'Seigneurs, chevaliers', 'Protéger les terres, faire la guerre, rendre la justice'],
            ['Les paysans (ceux qui travaillent)', 'Vilains (libres) et serfs (attachés à la terre)', 'Cultiver la terre et nourrir toute la société']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. La vie dans la seigneurie',
        paragraphs: [
          'Autour du château fort, le seigneur domine la seigneurie : il possède la réserve (terres exploitées pour lui) et concède des tenures aux paysans en échange de redevances (cens, banalités pour le moulin et le four) et de travaux gratuits appelés corvées.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Comment appelle-t-on la terre accordée par un suzerain à son vassal ?', options: ['Un fief', 'Un tribut', 'Une charte', 'Un minaret'], correctIndex: 0, explanation: 'Le fief est le domaine remis par le suzerain au vassal lors de l’investiture.' },
      { id: 'q2', question: 'Quels sont les trois ordres de la société féodale ?', options: ['Clergé, noblesse, paysans (tiers état)', 'Rois, griots, marchands', 'Écoliers, artisans, marins', 'Aucun ordre'], correctIndex: 0, explanation: 'Ceux qui prient (clergé), ceux qui combattent (noblesse) et ceux qui travaillent (paysans).' },
      { id: 'q3', question: 'Comment appelle-t-on les jours de travail gratuit dus par les paysans au seigneur ?', options: ['Les corvées', 'La zakat', 'Les croisades', 'Les tournois'], correctIndex: 0, explanation: 'Les corvées obligent les paysans à entretenir routes, château ou terres du seigneur.' },
      { id: 'q4', question: 'Quelle différence distingue le serf du vilain ?', options: ['Le serf est attaché à la terre du seigneur sans pouvoir la quitter librement', 'Le serf est un chevalier', 'Le vilain est un évêque', 'Aucune différence'], correctIndex: 0, explanation: 'Le vilain est un paysan libre, tandis que le serf n’est pas libre de quitter le domaine.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Suzerain et vassal', statement: 'Que s’échangent le suzerain et le vassal lors de l’hommage ?', solution: 'Le vassal promet fidélité, conseil et service militaire ; le suzerain promet protection et lui remet un fief (une terre).' },
      { id: 'ex2', title: 'Exercice 2 : Charges paysannes', statement: 'Citer deux obligations des paysans envers leur seigneur.', solution: 'Payer des impôts/redevances (en argent ou en récoltes) et effectuer des corvées gratuites.' },
      { id: 'ex3', title: 'Exercice 3 : Le château fort', statement: 'À quoi servait le château fort au Moyen Âge ?', solution: 'À protéger la seigneurie, abriter la population en cas d’attaque et montrer la puissance du seigneur.' }
    ],
    memo: ['Féodalité : suzerain ↔ vassal (hommage + fief).', '3 ordres : clergé, noblesse, paysans (vilains et serfs).'],
    lexicon: [
      { term: 'Fief', def: 'Terre et revenus concédés par un suzerain à son vassal en échange de sa fidélité.' },
      { term: 'Corvée', def: 'Travail obligatoire et gratuit dû par le paysan à son seigneur.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-19-humanisme-renaissance',
    part: 'Partie 4 : L’Europe et l’Amérique du Xe au XVIe siècle',
    chapter: 'Chapitre 19 : Humanisme et Renaissance',
    title: 'Humanisme et Renaissance en Europe',
    description: 'Renouveau intellectuel et artistique aux XVe–XVIe siècles en Europe : redécouverte de l’Antiquité, place de l’être humain, invention de l’imprimerie par Gutenberg et grands artistes.',
    duration: '2 h',
    tags: ['Humanisme', 'Renaissance', 'Gutenberg', 'Imprimerie'],
    objectives: [
      'Définir l’humanisme et situer le berceau de la Renaissance (Italie, XVe–XVIe siècle).',
      'Expliquer le rôle révolutionnaire de l’imprimerie (Gutenberg, vers 1450) dans la diffusion des idées.',
      'Citer quelques figures majeures de la Renaissance (Léonard de Vinci, Michel-Ange, Érasme).'
    ],
    prerequisites: ['Connaître l’Europe médiévale et les échanges avec le monde arabe.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. L’humanisme : une nouvelle confiance dans l’être humain',
        paragraphs: [
          'Aux XVe et XVIe siècles, des savants et écrivains appelés humanistes (Érasme, Rabelais, Thomas More) placent l’être humain, sa raison et son éducation au centre de la réflexion. Ils redécouvrent les textes de l’Antiquité grecque et romaine et encouragent l’esprit critique et l’observation scientifique.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. L’imprimerie de Gutenberg (vers 1450)',
        paragraphs: [
          'Vers 1450 en Allemagne, Johannes Gutenberg met au point l’imprimerie à caractères mobiles en métal. Les livres, auparavant recopiés lentement à la main sur parchemin, sont désormais produits vite, en grand nombre et à moindre coût, ce qui accélère la diffusion des savoirs.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. La Renaissance artistique',
        paragraphs: [
          'Née dans les riches cités d’Italie (Florence, Rome, Venise), la Renaissance renouvelle la peinture, la sculpture et l’architecture grâce à la perspective, à l’étude du corps humain et au mécénat des princes : Léonard de Vinci (La Joconde), Michel-Ange, Raphaël.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Qui met au point l’imprimerie à caractères mobiles en Europe vers 1450 ?', options: ['Johannes Gutenberg', 'Léonard de Vinci', 'Christophe Colomb', 'Al-Khwarizmi'], correctIndex: 0, explanation: 'Gutenberg perfectionna l’imprimerie à Mayence vers 1450.' },
      { id: 'q2', question: 'Dans quel pays commence principalement la Renaissance artistique au XVe siècle ?', options: ['En Italie (Florence, Rome)', 'En Norvège', 'En Irlande', 'En Russie'], correctIndex: 0, explanation: 'Les cités italiennes furent le berceau de la Renaissance.' },
      { id: 'q3', question: 'Quelle valeur défendent les humanistes ?', options: ['L’ignorance', 'L’éducation, l’esprit critique et la dignité humaine', 'Le retour à la préhistoire', 'L’interdiction des livres'], correctIndex: 1, explanation: 'Les humanistes croient au progrès humain par le savoir et la raison.' },
      { id: 'q4', question: 'Quel artiste de la Renaissance a peint La Joconde et imaginé de nombreuses machines ?', options: ['Léonard de Vinci', 'Molière', 'Vasco de Gama', 'Ibn Battuta'], correctIndex: 0, explanation: 'Léonard de Vinci était à la fois peintre, ingénieur et savant.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Effets de l’imprimerie', statement: 'Expliquer deux conséquences de l’invention de Gutenberg.', solution: '1) Les livres deviennent beaucoup moins chers et plus nombreux. 2) Les idées humanistes et scientifiques circulent rapidement dans toute l’Europe.' },
      { id: 'ex2', title: 'Exercice 2 : L’art de la Renaissance', statement: 'Citer deux nouveautés de la peinture à la Renaissance.', solution: 'L’utilisation de la perspective (donnant la profondeur) et la représentation réaliste du corps humain et des paysages.' },
      { id: 'ex3', title: 'Exercice 3 : Définir l’humanisme', statement: 'Résumer en deux lignes ce qu’est l’humanisme.', solution: 'Un mouvement intellectuel des XVe–XVIe siècles qui valorise l’éducation, la raison humaine et le retour aux textes antiques.' }
    ],
    memo: ['Humanisme (XVe–XVIe s.) : l’homme et la raison au centre.', 'Vers 1450 : imprimerie de Gutenberg → diffusion massive des livres.', 'Renaissance artistique : Italie (Léonard de Vinci, Michel-Ange), perspective.'],
    lexicon: [
      { term: 'Humanisme', def: 'Mouvement intellectuel européen de la Renaissance fondé sur l’étude des lettres et la confiance dans la raison humaine.' },
      { term: 'Mécène', def: 'Personne riche qui protège et finance les artistes et les savants.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-20-amerique-precolombienne',
    part: 'Partie 4 : L’Europe et l’Amérique du Xe au XVIe siècle',
    chapter: 'Chapitre 20 : Les civilisations précolombiennes',
    title: 'L’Amérique : les civilisations précolombiennes',
    description: 'Découvrir les grandes civilisations américaines avant l’arrivée de Christophe Colomb (1492) : Mayas, Aztèques (Mexique) et Incas (Andes), agriculture et réalisations.',
    duration: '2 h',
    tags: ['Précolombiens', 'Mayas', 'Aztèques', 'Incas'],
    objectives: [
      'Situer les aires géographiques des Mayas, des Aztèques et des Incas en Amérique.',
      'Décrire leurs réalisations architecturales, agricoles (maïs, pomme de terre) et scientifiques.',
      'Comprendre leur chute rapide face aux conquistadors espagnols au XVIe siècle.'
    ],
    prerequisites: ['Savoir situer le continent américain sur un planisphère.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Des civilisations avancées avant 1492',
        paragraphs: [
          'Bien avant l’arrivée des Européens en 1492, de brillantes civilisations prospèrent en Amérique : on les appelle les civilisations précolombiennes.'
        ],
        table: {
          headers: ['Civilisation', 'Localisation', 'Réalisations marquantes'],
          rows: [
            ['Mayas', 'Sud du Mexique, Guatemala', 'Cités-États, pyramides à degrés, écriture hiéroglyphique, zéro mathématique, calendrier'],
            ['Aztèques', 'Plateau du Mexique (Tenochtitlan)', 'Capitale lacustre, jardins flottants (chinampas), vaste empire militaire'],
            ['Incas', 'Cordillère des Andes (Pérou, Cuzco)', 'Terrasses agricoles, réseau de routes, Machu Picchu, quipus (cordelettes à nœuds)']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Apports agricoles mondiaux',
        paragraphs: [
          'Ces peuples ont domestiqué des plantes aujourd’hui cultivées partout dans le monde (y compris en Afrique) : le maïs, la pomme de terre, la tomate, le haricot, le cacao et le manioc.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Le choc de la conquête espagnole',
        paragraphs: [
          'Au XVIe siècle, les conquistadors espagnols (Cortés chez les Aztèques en 1519-1521, Pizarro chez les Incas en 1532) détruisent ces empires grâce aux armes à feu, aux chevaux, aux divisions locales et surtout aux maladies apportées d’Europe qui déciment les populations.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Que signifie le mot « précolombien » ?', options: ['Après la colonisation', 'Avant l’arrivée de Christophe Colomb en Amérique (1492)', 'Originaire d’Asie', 'Sans agriculture'], correctIndex: 1, explanation: 'Précolombien désigne l’Amérique avant 1492.' },
      { id: 'q2', question: 'Quelle civilisation précolombienne vivait dans les montagnes des Andes (Pérou) ?', options: ['Les Incas', 'Les Mayas', 'Les Aztèques', 'Les Yoroubas'], correctIndex: 0, explanation: 'L’Empire inca s’étendait le long de la cordillère des Andes (capitale Cuzco).' },
      { id: 'q3', question: 'Quelle plante alimentaire majeure vient d’Amérique précolombienne ?', options: ['Le maïs (et la pomme de terre)', 'Le blé', 'Le riz asiatique', 'L’olivier'], correctIndex: 0, explanation: 'Maïs, pomme de terre, tomate, cacao et manioc viennent d’Amérique.' },
      { id: 'q4', question: 'Quelle était la capitale lacustre de l’Empire aztèque ?', options: ['Tenochtitlan', 'Cuzco', 'Tombouctou', 'Lisbonne'], correctIndex: 0, explanation: 'Tenochtitlan fut bâtie sur le lac Texcoco (actuelle Mexico).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Associer civilisation et réalisation', statement: 'Associer Mayas, Aztèques, Incas à : a) cordelettes à nœuds (quipus) et Andes ; b) Tenochtitlan ; c) concept du zéro et pyramides du Guatemala.', solution: 'a) Incas ; b) Aztèques ; c) Mayas.' },
      { id: 'ex2', title: 'Exercice 2 : Plantes américaines', statement: 'Citer 3 plantes originaires d’Amérique consommées aujourd’hui au Sénégal.', solution: 'Le maïs, le manioc, la tomate, la pomme de terre, l’arachide.' },
      { id: 'ex3', title: 'Exercice 3 : Chute des empires', statement: 'Citer deux facteurs qui ont permis aux conquistadors de vaincre Aztèques et Incas.', solution: 'Les armes à feu et les chevaux, ainsi que les maladies européennes (variole) et les alliances avec des peuples rivaux.' }
    ],
    memo: ['Précolombiens (avant 1492) : Mayas, Aztèques (Tenochtitlan), Incas (Andes, Cuzco).', 'Plantes : maïs, pomme de terre, tomate, cacao, manioc.'],
    lexicon: [
      { term: 'Conquistador', def: 'Aventurier et soldat espagnol parti conquérir l’Amérique au XVIe siècle.' },
      { term: 'Quipu', def: 'Système inca de cordelettes à nœuds servant à compter et enregistrer des données.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-21-grands-voyages',
    part: 'Partie 4 : L’Europe et l’Amérique du Xe au XVIe siècle',
    chapter: 'Chapitre 21 : Les grands voyages de découvertes',
    title: 'Les grands voyages de découvertes',
    description: 'Causes techniques et économiques (boussole, caravelle, route des épices), voyages portugais le long des côtes africaines (cap Vert, Vasco de Gama), Christophe Colomb (1492) et Magellan.',
    duration: '2 h',
    tags: ['Grandes découvertes', 'Caravelle', 'Christophe Colomb', 'Vasco de Gama'],
    objectives: [
      'Expliquer les motivations économiques et religieuses et les progrès maritimes (caravelle, boussole, astrolabe).',
      'Retracer les grandes expéditions : Portugais en Afrique (Cap-Vert, cap de Bonne-Espérance, Inde) et Espagnols vers l’Amérique (1492) et autour du monde.',
      'Mesurer les conséquences de ces voyages pour l’Europe, l’Amérique et l’Afrique.'
    ],
    prerequisites: ['Savoir repérer les océans Atlantique et Indien sur un planisphère.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Pourquoi et comment naviguer si loin ?',
        paragraphs: [
          'Au XVe siècle, les Européens veulent contourner les intermédiaires orientaux pour accéder directement aux épices d’Asie et à l’or africain. Des progrès techniques rendent les voyages océaniques possibles : la caravelle (navire rapide à voiles carrées et latines), la boussole, l’astrolabe et des cartes marines précises (portulans).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Les grandes expéditions (XVe – XVIe siècle)',
        table: {
          headers: ['Navigateur', 'Date', 'Itinéraire / Événement'],
          rows: [
            ['Portugais (Dinis Dias)', '1444', 'Longent les côtes ouest-africaines, atteignent le Cap-Vert (Dakar) et l’embouchure du Sénégal'],
            ['Bartolomeu Dias', '1488', 'Double le cap de Bonne-Espérance (Sud de l’Afrique)'],
            ['Christophe Colomb', '1492', 'Traverse l’Atlantique pour l’Espagne et atteint les Antilles (Amérique)'],
            ['Vasco de Gama', '1498', 'Contourne l’Afrique et atteint l’Inde par mer'],
            ['Magellan (puis Elcano)', '1519–1522', 'Premier tour du monde prouvant par l’expérience la rotondité de la Terre']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Des conséquences mondiales majeures',
        paragraphs: [
          'Ces voyages relient désormais tous les continents (première mondialisation) : les Européens fondent des comptoirs et empires coloniaux, mais ils déclenchent aussi la destruction des sociétés amérindiennes et le début de la traite atlantique sur les côtes africaines.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel navire maniable à voiles carrées et triangulaires permit aux Portugais et Espagnols de traverser les océans ?', options: ['La galère romaine', 'La caravelle', 'Le paquebot', 'La pirogue'], correctIndex: 1, explanation: 'La caravelle combinait solidité et capacité à remonter le vent.' },
      { id: 'q2', question: 'En quelle année Christophe Colomb débarque-t-il en Amérique ?', options: ['1444', '1492', '1549', '1591'], correctIndex: 1, explanation: 'Le 12 octobre 1492, Christophe Colomb atteint les Antilles.' },
      { id: 'q3', question: 'Quel navigateur portugais atteint l’Inde en contournant l’Afrique en 1498 ?', options: ['Vasco de Gama', 'Magellan', 'Christophe Colomb', 'Gutenberg'], correctIndex: 0, explanation: 'Vasco de Gama ouvrit la route maritime des Indes autour de l’Afrique.' },
      { id: 'q4', question: 'Quelle expédition réalise le premier tour du monde (1519–1522) ?', options: ['Celle de Magellan (achevée par Elcano)', 'Celle de Vasco de Gama', 'Celle de Dinis Dias', 'Celle d’Ibn Battuta'], correctIndex: 0, explanation: 'L’expédition lancée par Magellan accomplit la première circumnavigation.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Outils de navigation', statement: 'Citer 3 innovations techniques qui ont rendu possibles les grands voyages maritimes du XVe siècle.', solution: 'La caravelle, la boussole, l’astrolabe (et les portulans / gouvernail d’étambot).' },
      { id: 'ex2', title: 'Exercice 2 : Route portugaise vs route espagnole', statement: 'Quelle route choisissent les Portugais pour aller aux Indes ? Quelle route choisit Christophe Colomb ?', solution: 'Les Portugais naviguent vers le Sud et l’Est en contournant l’Afrique ; Colomb navigue droit vers l’Ouest à travers l’Atlantique.' },
      { id: 'ex3', title: 'Exercice 3 : Lien avec la Sénégambie', statement: 'Pourquoi l’arrivée des navigateurs portugais dès 1444 modifie-t-elle l’équilibre politique en Sénégambie ?', solution: 'Elle déplace une partie des échanges commerciaux vers la côte atlantique (enrichissement du Cayor, essor des comptoirs côtiers).' }
    ],
    memo: ['Outils : caravelle, boussole, astrolabe.', 'Dates : 1488 (Bonne-Espérance), 1492 (Colomb / Amérique), 1498 (Vasco de Gama / Inde), 1519-1522 (tour du monde Magellan).'],
    lexicon: [
      { term: 'Caravelle', def: 'Navire océanique léger et maniable conçu au XVe siècle par les Portugais.' },
      { term: 'Astrolabe', def: 'Instrument permettant de mesurer la hauteur des astres pour se repérer en mer.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-22-frise-chronologique',
    part: 'Partie 4 : L’Europe et l’Amérique du Xe au XVIe siècle',
    chapter: 'Chapitre 22 : Activité complémentaire',
    title: 'Construction d’une frise chronologique (activité complémentaire)',
    description: 'Méthode rigoureuse pour construire une frise chronologique proportionnelle couvrant les repères de 5ème (622 à 1591) : choix de l’échelle, placement des dates et légende.',
    duration: '2 h',
    tags: ['Frise chronologique', 'Échelle', 'Repères', 'Méthodologie'],
    objectives: [
      'Choisir une échelle adaptée à une période donnée (ex. : 1 cm = 100 ans).',
      'Convertir des durées en longueurs proportionnelles sur un axe orienté.',
      'Placer avec précision les grandes dates du programme d’histoire de 5ème et rédiger une légende claire.'
    ],
    prerequisites: ['Maîtriser la proportionnalité en mathématiques et connaître les dates de 5ème.'],
    diagram: 'historyTimeline',
    sections: [
      {
        id: 'sec-1',
        title: '1. Choisir l’échelle et tracer l’axe du temps',
        paragraphs: [
          'Une frise chronologique permet de visualiser d’un coup d’œil l’ordre et la durée des événements. Pour couvrir de l’an 600 à l’an 1600 (soit 1 000 ans), une échelle pratique sur cahier est 1 cm = 100 ans (un siècle), ce qui donne un axe de 10 cm (ou 2 cm = 100 ans pour une frise de 20 cm très lisible).',
          'On trace une flèche orientée de gauche à droite et on gradue régulièrement chaque siècle.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Calculer les positions et placer les repères',
        paragraphs: [
          'Avec l’échelle 2 cm = 100 ans (donc 1 mm = 5 ans), on place les dates clés par proportionnalité :'
        ],
        table: {
          headers: ['Date', 'Événement repère', 'Distance depuis 600 (à 2 cm/siècle)'],
          rows: [
            ['622', 'Hégire (début du calendrier musulman)', '0,44 cm (≈ 4 mm après 600)'],
            ['1076', 'Offensive almoravide sur Koumbi Saleh', '9,5 cm après 600'],
            ['1235', 'Bataille de Kirina (Soundjata Keïta)', '12,7 cm après 600'],
            ['1492', 'Arrivée de Christophe Colomb en Amérique', '17,8 cm après 600'],
            ['1549', 'Bataille de Danki (éclatement du Jolof)', '19,0 cm après 600'],
            ['1591', 'Bataille de Tondibi (chute du Sonrhaï)', '19,8 cm après 600']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Soigner les couleurs, le titre et la légende',
        paragraphs: [
          'Pour que la frise soit lisible, on utilise un code couleur par aire géographique (par exemple : monde musulman, Afrique occidentale/Sénégambie, Europe/Amérique), on donne un titre précis et une légende.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Sur une frise où 2 cm représentent 100 ans, quelle longueur représente 250 ans ?', options: ['2,5 cm', '5 cm', '10 cm', '25 cm'], correctIndex: 1, explanation: '250 / 100 × 2 cm = 5 cm.' },
      { id: 'q2', question: 'Dans quel sens oriente-t-on la flèche d’une frise chronologique ?', options: ['De droite à gauche', 'De gauche (passé) vers la droite (plus récent)', 'Sans flèche', 'De haut en bas uniquement'], correctIndex: 1, explanation: 'En français, le temps s’écoule de gauche à droite.' },
      { id: 'q3', question: 'Quelle durée sépare l’Hégire (622) de l’éclatement du Jolof à Danki (1549) ?', options: ['927 ans', '500 ans', '1 200 ans', '427 ans'], correctIndex: 0, explanation: '1549 - 622 = 927 ans.' },
      { id: 'q4', question: 'Que faut-il toujours ajouter pour rendre une frise compréhensible ?', options: ['Un titre, l’échelle, les dates et une légende', 'Des dessins sans dates', 'Uniquement des flèches', 'Des calculs sans unités'], correctIndex: 0, explanation: 'Titre, échelle, repères datés et légende sont indispensables.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer sur une échelle', statement: 'On choisit l’échelle 1 cm = 50 ans, en commençant à l’an 1000. À combien de cm de l’origine place-t-on 1235 et 1549 ?', solution: 'Pour 1235 : (1235 - 1000) / 50 = 235 / 50 = 4,7 cm.\nPour 1549 : (1549 - 1000) / 50 = 549 / 50 = 10,98 cm (≈ 11 cm).' },
      { id: 'ex2', title: 'Exercice 2 : Classer des dates', statement: 'Ranger du plus ancien au plus récent : Tondibi (1591), Hégire (622), Danki (1549), Kirina (1235), Colomb (1492).', solution: '622 (Hégire) → 1235 (Kirina) → 1492 (Colomb) → 1549 (Danki) → 1591 (Tondibi).' },
      { id: 'ex3', title: 'Exercice 3 : Identifier les siècles', statement: 'Donner le siècle correspondant à : 622, 1235, 1492, 1591.', solution: '622 : VIIe siècle ; 1235 : XIIIe siècle ; 1492 : XVe siècle ; 1591 : XVIe siècle.' }
    ],
    memo: ['Frise = axe orienté + échelle proportionnelle + repères datés + titre et légende.', 'Dates clés 5ème : 622, 1076, 1235, 1324, 1450, 1492, 1549, 1591.'],
    lexicon: [
      { term: 'Échelle chronologique', def: 'Rapport de proportionnalité entre une longueur sur la frise et une durée réelle.' }
    ]
  })
];
