export const LESSONS_2NDE_GEO_PART1 = [
  {
    id: '2nde-geo-01-moyens-connaissance-univers',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'Les moyens de connaissance de l’Univers',
    subtitle: 'Des observations à l’œil nu aux télescopes optiques/spatiaux, radiotélescopes et sondes spatiales.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Retracer l’évolution des instruments d’observation astronomique (lunette de Galilée, télescopes, radiotélescopes)',
      'Expliquer le rôle des télescopes spatiaux (Hubble, James Webb) et des sondes/satellites',
      'Comprendre les unités de distance astronomiques (unité astronomique, année-lumière)'
    ],
    memo: [
      'Observation depuis la Terre : lunettes/télescopes optiques, radiotélescopes (ondes radio), spectroscopie (composition des étoiles).',
      'Observation depuis l’espace : télescopes spatiaux (Hubble, James Webb -> sans turbulence atmosphérique), satellites et sondes (Voyager, rovers martiens).',
      'Distances : Unité Astronomique (UA ≈ 150 M km, Terre-Soleil) ; Année-lumière (al ≈ 9 460 milliards km).'
    ],
    sections: [
      {
        title: '1. De l’observation directe aux télescopes terrestres',
        body: [
          'Pendant des millénaires, les civilisations (Égyptiens, Babyloniens, Dogons, Grecs) ont observé le ciel à l’œil nu pour établir des calendriers agricoles et s’orienter. Au XVIIe siècle, la lunette de Galilée (1609) puis le télescope à miroir de Newton révolutionnent l’astronomie.',
          'Aujourd’hui, les grands observatoires terrestres (installés en altitude dans des zones sèches) utilisent d’immenses télescopes optiques et des radiotélescopes captant les ondes radio émises par les galaxies lointaines, ainsi que la spectroscopie pour connaître la composition chimique des astres.'
        ],
        table: {
          headers: ['Instrument / Moyen', 'Principe', 'Apport majeur'],
          rows: [
            ['Télescope optique terrestre', 'Miroirs géants captant la lumière visible', 'Observation détaillée des planètes et galaxies'],
            ['Radiotélescope', 'Antennes paraboliques captant les ondes radio', 'Détection d’astres invisibles, quasars, pulsars'],
            ['Télescope spatial (Hubble, Webb)', 'Placé en orbite hors de l’atmosphère', 'Images ultra-nettes, observation infrarouge de l’Univers jeune'],
            ['Sondes et rovers', 'Engins envoyés vers les planètes et comètes', 'Analyses directes sur place (Mars, Jupiter, Saturne)']
          ]
        }
      },
      {
        title: '2. La conquête spatiale et les sondes',
        body: [
          'Depuis Spoutnik (1957) et Apollo 11 sur la Lune (1969), les télescopes spatiaux (Hubble, James Webb) échappent aux perturbations de l’atmosphère terrestre. Les sondes automatiques (Voyager 1 et 2, rovers Perseverance et Curiosity sur Mars) explorent directement le système solaire.'
        ]
      },
      {
        title: '3. Mesurer l’Univers : UA et année-lumière',
        body: [
          'Dans le système solaire, on utilise l’Unité Astronomique (1 UA = distance moyenne Terre-Soleil ≈ 150 millions km). Entre les étoiles et galaxies, on utilise l’année-lumière (al), distance parcourue par la lumière en un an à 300 000 km/s (soit ~9 460 milliards km).'
        ],
        callout: {
          type: 'info',
          title: 'Voir loin, c’est voir dans le passé',
          text: 'Comme la lumière met du temps à voyager, observer une galaxie située à 1 milliard d’années-lumière revient à la voir telle qu’elle était il y a 1 milliard d’années !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-01-1',
        title: 'Exercice 1 : Pourquoi envoyer un télescope dans l’espace ?',
        prompt: 'Quel avantage décisif possède un télescope spatial (Hubble ou James Webb) par rapport à un télescope au sol ?',
        solution: 'En orbite hors de l’atmosphère, il évite la turbulence de l’air, les nuages, la pollution lumineuse et l’absorption de certains rayonnements (infrarouge, ultraviolet).'
      },
      {
        id: 'ex-2nde-geo-01-2',
        title: 'Exercice 2 : UA vs Année-lumière',
        prompt: 'Quelle unité choisissez-vous pour exprimer : 1) la distance Soleil-Mars — 2) la distance Soleil-galaxie d’Andromède ?',
        solution: '1) L’Unité Astronomique (UA : ~1,52 UA). 2) L’année-lumière (al : ~2,5 millions d’al).'
      },
      {
        id: 'ex-2nde-geo-01-3',
        title: 'Exercice 3 : Rôle des sondes',
        prompt: 'En quoi une sonde ou un rover complète-t-il un télescope ?',
        solution: 'Ils se rendent sur place (ou en orbite proche) pour photographier en haute résolution et analyser chimiquement les roches et atmosphères.'
      }
    ],
    quiz: [
      {
        question: 'Que mesure une année-lumière ?',
        options: ['Une durée de 365 jours', 'La distance parcourue par la lumière en une année', 'La masse du Soleil', 'L’âge de la Terre'],
        correctIndex: 1,
        explanation: 'L’année-lumière est une unité de distance (~9 460 milliards de km).'
      },
      {
        question: 'À combien équivaut approximativement 1 Unité Astronomique (UA) ?',
        options: ['150 000 km', '150 millions de km (distance Terre-Soleil)', '300 000 km', '1 milliard de km'],
        correctIndex: 1,
        explanation: '1 UA est la distance moyenne entre la Terre et le Soleil.'
      },
      {
        question: 'Quelle technique permet aux astronomes de connaître la composition chimique d’une étoile lointaine ?',
        options: ['La spectroscopie (analyse de sa lumière)', 'Le carottage', 'La datation au carbone 14', 'Le thermomètre'],
        correctIndex: 0,
        explanation: 'Chaque élément chimique laisse une signature caractéristique (raies) dans le spectre lumineux.'
      },
      {
        question: 'Quel télescope spatial lancé en 2021 observe principalement dans l’infrarouge ?',
        options: ['James Webb (JWST)', 'Galilée 1', 'Spoutnik', 'Voyager 1'],
        correctIndex: 0,
        explanation: 'Le James Webb Space Telescope explore les confins de l’Univers dans l’infrarouge.'
      }
    ],
    lexicon: [
      { term: 'Unité astronomique (UA)', definition: 'Distance moyenne Terre-Soleil (~150 millions de km).' },
      { term: 'Année-lumière', definition: 'Distance parcourue par la lumière dans le vide en un an (~9,46 × 10^12 km).' },
      { term: 'Radiotélescope', definition: 'Instrument captant les ondes radio émises par les objets célestes.' },
      { term: 'Spectroscopie', definition: 'Analyse du spectre lumineux révélant température, composition et vitesse d’un astre.' }
    ]
  },
  {
    id: '2nde-geo-02-mouvements-terre',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'Les mouvements de la Terre',
    subtitle: 'Rotation (jour/nuit, force de Coriolis, fuseaux horaires) et révolution (saisons, solstices et équinoxes).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer les conséquences géographiques de la rotation terrestre (jour/nuit, fuseaux horaires, force de Coriolis)',
      'Expliquer l’origine astronomique des saisons (révolution + inclinaison de l’axe à 23°27\')',
      'Distinguer solstices (21 juin, 21 décembre) et équinoxes (21 mars, 22 septembre)'
    ],
    memo: [
      'Rotation d’ouest en est en ~24 h (15° par heure) -> alternance jour/nuit, 24 fuseaux horaires, déviation de Coriolis (droite au Nord, gauche au Sud).',
      'Révolution autour du Soleil en 365 j 6 h (année bissextile tous les 4 ans) avec axe incliné de 23°27\' -> saisons et inégale durée des jours.',
      'Équinoxes (21 mars / 22 sept.) : jour = nuit (12 h partout), Soleil au zénith à l’équateur. Solstices (21 juin / 21 déc.) : tropiques du Cancer / Capricorne.'
    ],
    sections: [
      {
        title: '1. La rotation de la Terre et ses conséquences',
        body: [
          'La Terre tourne sur elle-même d’ouest en est (axe des pôles) en 23 h 56 min 4 s (jour sidéral), soit environ 24 heures (jour solaire). Ce mouvement provoque l’alternance jour/nuit et l’impression que le Soleil se lève à l’est et se couche à l’ouest.',
          'Comme la Terre parcourt 360° en 24 h, elle tourne de 15° par heure : c’est la base des 24 fuseaux horaires centrés sur le méridien de Greenwich (GMT/UTC — heure du Sénégal = UTC+0). De plus, la rotation engendre la force de Coriolis qui dévie les vents et courants marins vers la droite dans l’hémisphère Nord et vers la gauche dans l’hémisphère Sud.'
        ],
        table: {
          headers: ['Date clé', 'Phénomène astronomique', 'Rayons solaires au zénith & durée du jour'],
          rows: [
            ['20-21 mars', 'Équinoxe de printemps (Nord)', 'Zénith à l’équateur (0°) ; 12 h jour / 12 h nuit partout'],
            ['21 juin', 'Solstice d’été (Nord)', 'Zénith au tropique du Cancer (23°27\' N) ; jour maximal au Nord'],
            ['22-23 sept.', 'Équinoxe d’automne (Nord)', 'Zénith à l’équateur (0°) ; 12 h jour / 12 h nuit partout'],
            ['21 décembre', 'Solstice d’hiver (Nord)', 'Zénith au tropique du Capricorne (23°27\' S) ; nuit maximale au Nord']
          ]
        }
      },
      {
        title: '2. La révolution autour du Soleil et les saisons',
        body: [
          'La Terre décrit une orbite elliptique autour du Soleil en 365 jours et 6 heures (d’où le 29 février des années bissextiles tous les 4 ans). Parce que son axe de rotation reste incliné de 23°27\' par rapport à la perpendiculaire au plan de l’écliptique, les deux hémisphères reçoivent inégalement l’énergie solaire au cours de l’année : c’est la cause des saisons (inversées entre Nord et Sud).'
        ]
      },
      {
        title: '3. Solstices et équinoxes',
        body: [
          'Aux équinoxes, le cercle d’illumination passe par les deux pôles : jour et nuit durent 12 heures partout. Aux solstices, l’un des pôles connaît le jour polaire de 24 h tandis que l’autre est plongé dans la nuit polaire.'
        ],
        callout: {
          type: 'tip',
          title: 'Calculer un décalage horaire',
          text: '15° de longitude = 1 heure. Vers l’EST on AJOUTE des heures ; vers l’OUEST on RETRANCHE des heures. Ex. : à 45° E (3 × 15°), il est UTC + 3 h.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-02-1',
        title: 'Exercice 1 : Fuseaux horaires',
        prompt: 'Lorsqu’il est 14 h à Dakar (0° / UTC), quelle heure solaire est-il à 60° Est et à 75° Ouest ?',
        solution: '60° / 15° = 4 h à l’Est => 14 h + 4 h = 18 h. 75° / 15° = 5 h à l’Ouest => 14 h − 5 h = 9 h.'
      },
      {
        id: 'ex-2nde-geo-02-2',
        title: 'Exercice 2 : Origine des saisons',
        prompt: 'La distance Terre-Soleil est-elle la cause principale des saisons ? Expliquez.',
        solution: 'Non ! En janvier, la Terre est même un peu plus proche du Soleil alors que c’est l’hiver dans l’hémisphère Nord. Les saisons viennent de l’inclinaison de l’axe terrestre (23°27\') combinée à sa révolution.'
      },
      {
        id: 'ex-2nde-geo-02-3',
        title: 'Exercice 3 : Force de Coriolis',
        prompt: 'Dans quel sens la force de Coriolis dévie-t-elle un vent soufflant vers le sud dans l’hémisphère Nord ?',
        solution: 'Dans l’hémisphère Nord, la déviation se fait vers la droite du mouvement (donc vers l’ouest pour un vent venant du nord : c’est le principe des alizés de nord-est).'
      }
    ],
    quiz: [
      {
        question: 'De combien de degrés la Terre tourne-t-elle sur elle-même en une heure ?',
        options: ['10°', '15°', '24°', '30°'],
        correctIndex: 1,
        explanation: '360° / 24 h = 15° par heure.'
      },
      {
        question: 'Quelle est l’inclinaison de l’axe de rotation de la Terre par rapport au plan de l’écliptique ?',
        options: ['0°', '23°27\'', '45°', '90°'],
        correctIndex: 1,
        explanation: 'L’axe est incliné d’environ 23°27\' (définissant les tropiques et cercles polaires).'
      },
      {
        question: 'À quelle date le Soleil est-il au zénith sur le tropique du Cancer ?',
        options: ['21 mars', '21 juin (solstice d’été boréal)', '22 septembre', '21 décembre'],
        correctIndex: 1,
        explanation: 'Le 21 juin, le Soleil culmine à la verticale du tropique du Cancer (23°27\' N).'
      },
      {
        question: 'Dans quel sens la force de Coriolis dévie-t-elle les vents dans l’hémisphère Nord ?',
        options: ['Vers la gauche', 'Vers la droite', 'Vers le haut', 'Elle ne les dévie pas'],
        correctIndex: 1,
        explanation: 'Droite dans l’hémisphère Nord, gauche dans l’hémisphère Sud.'
      }
    ],
    lexicon: [
      { term: 'Force de Coriolis', definition: 'Déviation apparente des corps en mouvement (vents, courants) due à la rotation terrestre.' },
      { term: 'Équinoxe', definition: 'Moment de l’année où le jour et la nuit ont une durée égale (12 h) partout sur Terre.' },
      { term: 'Solstice', definition: 'Moment où la durée du jour est maximale (été) ou minimale (hiver) dans un hémisphère.' },
      { term: 'Fuseau horaire', definition: 'Zone longitudinale de 15° partageant la même heure légale par rapport à Greenwich.' }
    ]
  },
  {
    id: '2nde-geo-03-tp-planetes-projections',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'TP : les planètes du système solaire ; les formes de représentation de la Terre',
    subtitle: 'Planètes telluriques et gazeuses, coordonnées géographiques (latitude, longitude) et projections cartographiques.',
    duration: '3 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Classer les huit planètes du système solaire (4 telluriques rocheuses, 4 géantes gazeuses/de glace)',
      'Localiser un point sur le globe par ses coordonnées géographiques (latitude Nord/Sud, longitude Est/Ouest)',
      'Comparer les grands systèmes de projection cartographique (cylindrique, conique, azimutale) et leurs déformations'
    ],
    memo: [
      'Planètes telluriques (proches, rocheuses) : Mercure, Vénus, Terre, Mars. Planètes géantes : Jupiter, Saturne, Uranus, Neptune.',
      'Latitude : distance angulaire par rapport à l’Équateur (0° à 90° N/S, parallèles). Longitude : par rapport au méridien de Greenwich (0° à 180° E/O, méridiens).',
      'Toute carte plane déforme le globe : Mercator (cylindrique conforme) conserve les angles mais exagère les pôles ; Peters (équivalente) conserve les surfaces.'
    ],
    sections: [
      {
        title: '1. Les planètes du système solaire',
        body: [
          'Autour du Soleil orbitent huit planètes réparties en deux familles séparées par la ceinture d’astéroïdes : 1) Les quatre planètes telluriques (Mercure, Vénus, Terre, Mars), petites, denses et rocheuses ; 2) Les quatre planètes géantes (Jupiter et Saturne gazeuses ; Uranus et Neptune géantes de glace), volumineuses, dotées d’anneaux et de nombreux satellites.'
        ],
        table: {
          headers: ['Type de projection', 'Principe géométrique', 'Usage & Déformation'],
          rows: [
            ['Cylindrique (ex. Mercator)', 'Globe projeté sur un cylindre tangent à l’Équateur', 'Navigation (angles justes), mais grossit énormément les hautes latitudes'],
            ['Cylindrique équivalente (ex. Peters)', 'Respect strict de la proportion des surfaces', 'Montre la vraie taille de l’Afrique/Sud, mais étire les formes'],
            ['Conique', 'Cône posé sur un parallèle moyen', 'Cartes des régions tempérées (Europe, États-Unis)'],
            ['Azimutale (polaire)', 'Plan tangent à un pôle ou un point', 'Cartes des pôles et trajets aériens les plus courts']
          ]
        }
      },
      {
        title: '2. Les coordonnées géographiques : latitude et longitude',
        body: [
          'Le réseau de parallèles et de méridiens permet de repérer tout lieu : la latitude mesure l’écart angulaire au nord ou au sud de l’Équateur (Dakar ≈ 14°42\' N) ; la longitude mesure l’écart à l’est ou à l’ouest du méridien d’origine de Greenwich (Dakar ≈ 17°26\' O).'
        ]
      },
      {
        title: '3. Les projections cartographiques',
        body: [
          'Il est mathématiquement impossible de mettre à plat une sphère sans déformation : une projection conforme conserve les angles et les formes locales (Mercator), tandis qu’une projection équivalente conserve les surfaces réelles (Peters, Mollweide).'
        ],
        callout: {
          type: 'info',
          title: 'L’illusion de Mercator',
          text: 'Sur une carte de Mercator, le Groenland paraît aussi grand que l’Afrique, alors qu’en réalité l’Afrique (30,3 millions km²) est environ 14 fois plus vaste que le Groenland (2,1 millions km²) !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-03-1',
        title: 'Exercice 1 : Planètes du système solaire',
        prompt: 'Classez ces planètes en telluriques ou géantes : Saturne, Mars, Vénus, Neptune, Mercure, Jupiter.',
        solution: 'Telluriques : Mercure, Vénus, Mars. Géantes : Jupiter, Saturne, Neptune.'
      },
      {
        id: 'ex-2nde-geo-03-2',
        title: 'Exercice 2 : Coordonnées géographiques',
        prompt: 'Quelles sont les valeurs maximales possibles d’une latitude et d’une longitude ?',
        solution: 'Latitude : 0° à 90° (Nord ou Sud). Longitude : 0° à 180° (Est ou Ouest).'
      },
      {
        id: 'ex-2nde-geo-03-3',
        title: 'Exercice 3 : Choisir une projection',
        prompt: 'Quelle projection choisiriez-vous pour comparer fidèlement la superficie de l’Afrique et de l’Europe ?',
        solution: 'Une projection équivalente (comme Peters ou Mollweide), car elle conserve les rapports de surfaces, contrairement à Mercator.'
      }
    ],
    quiz: [
      {
        question: 'Quelles sont les quatre planètes telluriques (rocheuses) du système solaire ?',
        options: ['Jupiter, Saturne, Uranus, Neptune', 'Mercure, Vénus, Terre, Mars', 'Terre, Lune, Mars, Pluton', 'Vénus, Jupiter, Mars, Saturne'],
        correctIndex: 1,
        explanation: 'Les quatre planètes internes proches du Soleil sont telluriques.'
      },
      {
        question: 'Quelle ligne de référence correspond à la latitude 0° ?',
        options: ['Le méridien de Greenwich', 'L’Équateur', 'Le tropique du Cancer', 'Le cercle polaire arctique'],
        correctIndex: 1,
        explanation: 'L’Équateur est le parallèle d’origine (0°).'
      },
      {
        question: 'Quelle propriété conserve une projection cartographique dite « équivalente » ?',
        options: ['Les angles', 'Les superficies (surfaces)', 'Uniquement les distances polaires', 'Les fuseaux horaires'],
        correctIndex: 1,
        explanation: 'Une projection équivalente respecte les rapports de surfaces réelles.'
      },
      {
        question: 'Quel est le défaut majeur de la projection de Mercator aux hautes latitudes ?',
        options: ['Elle supprime les océans', 'Elle exagère énormément la taille des régions proches des pôles', 'Elle inverse le Nord et le Sud', 'Elle déforme les angles'],
        correctIndex: 1,
        explanation: 'Mercator conserve les angles mais dilate fortement les surfaces polaires.'
      }
    ],
    lexicon: [
      { term: 'Planète tellurique', definition: 'Planète interne composée principalement de roches et de métaux (Mercure, Vénus, Terre, Mars).' },
      { term: 'Latitude', definition: 'Coordonnée angulaire mesurant la distance au nord ou au sud de l’Équateur (0° à 90°).' },
      { term: 'Longitude', definition: 'Coordonnée angulaire mesurant la distance à l’est ou à l’ouest du méridien de Greenwich (0° à 180°).' },
      { term: 'Projection cartographique', definition: 'Méthode mathématique permettant de représenter la surface courbe de la Terre sur un plan.' }
    ]
  },
  {
    id: '2nde-geo-04-repartition-continents-oceans',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'La répartition des continents et des océans',
    subtitle: 'Contrastes entre hémisphères continental et océanique, six continents et cinq océans, relief sous-marin.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Connaître les proportions terres émergées (29 %) / océans (71 %) et l’opposition hémisphère Nord / hémisphère Sud',
      'Localiser les continents et les grands océans du globe',
      'Décrire les grandes unités du relief sous-marin (plateau continental, talus, plaine abyssale, dorsale, fosse)'
    ],
    memo: [
      'Terres émergées = 29 % (~149 M km²) ; Océans et mers = 71 % (~361 M km²).',
      'Hémisphère Nord = hémisphère continental (~39 % de terres) ; Hémisphère Sud = hémisphère océanique (~19 % de terres).',
      '5 océans : Pacifique (le plus vaste), Atlantique, Indien, Austral (Antarctique), Arctique.'
    ],
    sections: [
      {
        title: '1. Une répartition très inégale des terres et des eaux',
        body: [
          'Les océans et mers recouvrent 71 % de la surface terrestre contre 29 % pour les terres émergées. L’hémisphère Nord concentre près des deux tiers des terres émergées (Amérique du Nord, Europe, Asie, nord de l’Afrique), alors que l’hémisphère Sud est largement dominé par les étendues marines.'
        ],
        table: {
          headers: ['Grand ensemble', 'Superficie approximative / Remarque'],
          rows: [
            ['Asie / Afrique / Amériques', 'Asie (~44 M km²), Afrique (~30 M km²), Amériques (~42 M km²)',],
            ['Antarctique / Europe / Océanie', 'Antarctique (~14 M km²), Europe (~10 M km²), Océanie (~8,5 M km²)'],
            ['Océan Pacifique', 'Le plus vaste (~165 M km²) et le plus profond (fosse des Mariannes, ~11 000 m)'],
            ['Océan Atlantique & Océan Indien', 'Atlantique (~106 M km², bordant le Sénégal) ; Indien (~70 M km²)']
          ]
        }
      },
      {
        title: '2. Les continents et les océans',
        body: [
          'On distingue traditionnellement six continents (Afrique, Amérique, Antarctique, Asie, Europe, Océanie) séparés ou reliés par des isthmes et détroits stratégiques (Suez, Panama, Gibraltar, Bab-el-Mandeb, Malacca) et cinq océans (Pacifique, Atlantique, Indien, Arctique, Austral).'
        ]
      },
      {
        title: '3. Le relief des fonds océaniques',
        body: [
          'Le fond des océans n’est pas plat : depuis la côte s’étend le plateau continental (faible profondeur < 200 m, très riche en poissons et hydrocarbures), suivi d’un talus continental abrupt qui plonge vers la plaine abyssale (4 000–5 000 m), parcourue par d’immenses chaînes volcaniques (dorsales médio-océaniques) et entaillée par de profondes fosses océaniques (jusqu’à 11 000 m).'
        ],
        callout: {
          type: 'info',
          title: 'Plateau continental sénégalais',
          text: 'Large au large de la Casamance et du Saloum, le plateau continental sénégalais est une zone clé pour la pêche et l’exploitation offshore.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-04-1',
        title: 'Exercice 1 : Hémisphères Nord et Sud',
        prompt: 'Pourquoi qualifie-t-on l’hémisphère Nord d’hémisphère continental et l’hémisphère Sud d’hémisphère océanique ?',
        solution: 'Parce que l’hémisphère Nord regroupe la majorité des terres émergées (~39 % de sa surface), tandis que l’hémisphère Sud est recouvert à plus de 80 % par les océans.'
      },
      {
        id: 'ex-2nde-geo-04-2',
        title: 'Exercice 2 : Relief sous-marin',
        prompt: 'Rangez de la côte vers le large : plaine abyssale, talus continental, plateau continental.',
        solution: 'Plateau continental (0 à 200 m) -> talus continental -> plaine abyssale.'
      },
      {
        id: 'ex-2nde-geo-04-3',
        title: 'Exercice 3 : Détroits stratégiques',
        prompt: 'Quel détroit relie la mer Méditerranée à l’océan Atlantique ? Et quel canal relie la Méditerranée à la mer Rouge ?',
        solution: 'Détroit de Gibraltar ; Canal de Suez.'
      }
    ],
    quiz: [
      {
        question: 'Quel est le plus vaste et le plus profond des océans ?',
        options: ['L’océan Atlantique', 'L’océan Indien', 'L’océan Pacifique', 'L’océan Arctique'],
        correctIndex: 2,
        explanation: 'Le Pacifique couvre près d’un tiers du globe et atteint ~11 000 m dans la fosse des Mariannes.'
      },
      {
        question: 'Quelle zone sous-marine prolonge doucement les continents jusqu’à environ 200 m de profondeur ?',
        options: ['La fosse abyssale', 'Le plateau continental', 'La dorsale médio-océanique', 'Le rift'],
        correctIndex: 1,
        explanation: 'Le plateau continental est peu profond, éclairé et riche en vie marine.'
      },
      {
        question: 'Quel est le deuxième plus grand continent du monde par sa superficie (~30,3 millions km²) ?',
        options: ['L’Europe', 'L’Afrique', 'L’Océanie', 'L’Antarctique'],
        correctIndex: 1,
        explanation: 'L’Afrique vient juste après l’Asie (ou les Amériques réunies).'
      },
      {
        question: 'Quel hémisphère concentre la majorité des terres émergées ?',
        options: ['L’hémisphère Nord', 'L’hémisphère Sud', 'Ils sont strictement égaux', 'L’hémisphère austral'],
        correctIndex: 0,
        explanation: 'L’hémisphère Nord abrite près des deux tiers des terres émergées.'
      }
    ],
    lexicon: [
      { term: 'Plateau continental', definition: 'Prolongement sous-marin peu profond (< 200 m) des continents.' },
      { term: 'Dorsale océanique', definition: 'Chaîne de montagnes volcaniques sous-marines où se forme la croûte océanique.' },
      { term: 'Fosse océanique', definition: 'Dépression sous-marine très profonde liée à l’enfoncement d’une plaque.' },
      { term: 'Détroit', definition: 'Passage maritime naturel resserré entre deux terres.' }
    ]
  },
  {
    id: '2nde-geo-05-eaux-marines',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'Les eaux marines',
    subtitle: 'Température, salinité, houles/vagues, marées et grands courants marins (et leurs conséquences climatiques).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Connaître les propriétés physico-chimiques de l’eau de mer (salinité moyenne ~35 g/L, température)',
      'Distinguer les trois grands mouvements de la mer (vagues/houles, marées, courants marins)',
      'Expliquer les conséquences des courants froids et chauds sur les climats et la pêche (ex. courant des Canaries)'
    ],
    memo: [
      'Salinité moyenne des océans : ~35 g/L (plus élevée dans les mers fermées chaudes comme la mer Rouge ; plus faible près des pôles/estuaires).',
      'Mouvements : vagues (vent), marées (attraction Lune + Soleil), courants marins (vents + densité/salinité + Coriolis).',
      'Courants chauds (Gulf Stream) réchauffent et humidifient ; courants froids (Canaries au Sénégal, Benguela, Humboldt) rafraîchissent les côtes, créent des brumes/déserts mais favorisent l’upwelling.'
    ],
    sections: [
      {
        title: '1. Composition et propriétés des eaux marines',
        body: [
          'L’eau de mer contient en moyenne 35 grammes de sels dissous par litre (principalement du chlorure de sodium). Cette salinité varie selon l’évaporation et les apports d’eau douce : très élevée en mer Rouge (~40 g/L) ou Méditerranée, plus faible en mer Baltique ou près des grands fleuves.',
          'La température de surface décroît de l’équateur (~28 °C) vers les pôles (~−1,8 °C), tandis que les eaux profondes restent froides partout.'
        ],
        table: {
          headers: ['Mouvement marin', 'Moteur principal', 'Conséquences'],
          rows: [
            ['Vagues & Houles', 'Frottement du vent sur la surface', 'Érosion côtière (falaises, plages), transport de sédiments'],
            ['Marées', 'Attraction gravitationnelle Lune et Soleil', 'Marnage, accès aux ports/estuaires (Saloum, Casamance), énergie'],
            ['Courants marins', 'Vents dominants, écarts de température/salinité, Coriolis', 'Régulation thermique du globe, climats côtiers, pêche']
          ]
        }
      },
      {
        title: '2. Vagues, marées et courants marins',
        body: [
          'Les vagues naissent du vent (les tsunamis, eux, viennent de séismes sous-marins). Les marées (hautes et basses, vives-eaux et mortes-eaux) rythment la vie littorale.',
          'Les courants marins forment d’immenses boucles (gyres) : courants chauds de l’équateur vers les pôles (Gulf Stream adoucissant l’Europe de l’Ouest, Kuroshio) et courants froids des hautes latitudes vers l’équateur (courant des Canaries le long du Sénégal, courant de Benguela, courant de Humboldt).'
        ]
      },
      {
        title: '3. Influence des courants sur les littoraux',
        body: [
          'Le long des côtes sénégalaises et mauritaniennes, le courant froid des Canaries abaisse les températures littorales (expliquant le climat frais de Dakar comparé à l’intérieur comme Tambacounda) et favorise la remontée d’eaux nutritives (upwelling), source d’une pêche abondante.'
        ],
        callout: {
          type: 'info',
          title: 'Vives-eaux et mortes-eaux',
          text: 'Lors des pleines lunes et nouvelles lunes, Soleil, Terre et Lune sont alignés : les marées ont une amplitude maximale (vives-eaux).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-05-1',
        title: 'Exercice 1 : Variation de la salinité',
        prompt: 'Pourquoi la mer Rouge est-elle plus salée (~40 g/L) que l’embouchure du fleuve Sénégal ?',
        solution: 'En mer Rouge, l’évaporation est intense sous un climat désertique et aucun grand fleuve ne s’y jette ; à l’inverse, le fleuve Sénégal apporte d’importants volumes d’eau douce.'
      },
      {
        id: 'ex-2nde-geo-05-2',
        title: 'Exercice 2 : Le courant des Canaries',
        prompt: 'Expliquez deux effets du courant froid des Canaries sur le littoral sénégalais.',
        solution: '1) Il rafraîchit les températures de la façade atlantique (Dakar, Saint-Louis). 2) Associé aux alizés, il favorise l’upwelling riche en plancton et en poissons.'
      },
      {
        id: 'ex-2nde-geo-05-3',
        title: 'Exercice 3 : Marée vs Tsunami',
        prompt: 'Quelle différence d’origine sépare une marée haute d’un tsunami ?',
        solution: 'La marée est due à l’attraction astronomique régulière de la Lune et du Soleil ; le tsunami est une onde géante provoquée par un séisme ou une éruption sous-marine.'
      }
    ],
    quiz: [
      {
        question: 'Quelle est la salinité moyenne des océans ?',
        options: ['5 g/L', '35 g/L', '100 g/L', '1 g/L'],
        correctIndex: 1,
        explanation: 'L’eau de mer contient environ 35 g de sels par litre.'
      },
      {
        question: 'Quel astre exerce l’influence principale sur les marées terrestres ?',
        options: ['Mars', 'La Lune (avec le Soleil)', 'Jupiter', 'Vénus'],
        correctIndex: 1,
        explanation: 'Bien que plus petite que le Soleil, la Lune est beaucoup plus proche et domine l’effet de marée.'
      },
      {
        question: 'Quel courant marin longe la côte du Sénégal ?',
        options: ['Le Gulf Stream (chaud)', 'Le courant des Canaries (froid)', 'Le courant de Humboldt', 'Le Kuroshio'],
        correctIndex: 1,
        explanation: 'Le courant froid des Canaries descend le long de l’Afrique du Nord-Ouest et du Sénégal.'
      },
      {
        question: 'Quel courant chaud adoucit les hivers de l’Europe occidentale ?',
        options: ['Le Gulf Stream / Dérive nord-atlantique', 'Le courant de Benguela', 'Le courant du Labrador', 'Le courant des Canaries'],
        correctIndex: 0,
        explanation: 'Le Gulf Stream transporte des eaux chaudes du golfe du Mexique vers l’Atlantique Nord.'
      }
    ],
    lexicon: [
      { term: 'Salinité', definition: 'Masse de sels minéraux dissous par kilogramme ou litre d’eau de mer (~35 g/L).' },
      { term: 'Marnage', definition: 'Différence de hauteur d’eau entre la marée haute et la marée basse.' },
      { term: 'Courant marin', definition: 'Déplacement permanent et orienté d’une masse d’eau océanique.' },
      { term: 'Gulf Stream', definition: 'Puissant courant océanique chaud de l’Atlantique Nord.' }
    ]
  },
  {
    id: '2nde-geo-06-tp-planisphere-oceans-courants',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'TP : planisphère schématique de la répartition des océans, des mers et des courants marins',
    subtitle: 'Méthode de réalisation d’un croquis géographique clair : figurés, légende organisée et localisation des grands courants.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Localiser sans erreur sur un planisphère les 5 océans, les principales mers et les détroits majeurs',
      'Représenter par des flèches de couleur les grands courants chauds (rouge) et froids (bleu)',
      'Maîtriser les règles sémiologiques d’une carte schématique (titre, légende classée, orientation, échelle)'
    ],
    memo: [
      'Règles du croquis : 1. Titre ; 2. Orientation (flèche Nord) ; 3. Légende ordonnée par thèmes ; 4. Écriture soignée horizontale.',
      'Conventions de couleurs : flèches ROUGES pour les courants chauds, flèches BLEUES pour les courants froids ; bleu pour les mers.',
      'Symétrie des gyres : sens horaire dans l’hémisphère Nord, sens anti-horaire dans l’hémisphère Sud.'
    ],
    sections: [
      {
        title: '1. Règles de construction d’un planisphère schématique',
        body: [
          'Un TP de cartographie au lycée exige rigueur et lisibilité. Toute carte doit comporter les quatre éléments obligatoires : un Titre précis, une Légende hiérarchisée, l’Orientation (Nord) et l’Échelle (ou mention de projection).',
          'Écrivez les noms d’océans et de mers horizontalement, sans surcharger ni croiser les écritures avec les flèches.'
        ],
        table: {
          headers: ['Élément à cartographier', 'Figuré conseillé', 'Exemples clés à placer'],
          rows: [
            ['Océans & mers bordières', 'Aplat bleu clair / écriture bleue', 'Pacifique, Atlantique, Indien ; Méditerranée, mer Rouge, Caraïbes'],
            ['Courants chauds', 'Flèches rouges épaisses', 'Gulf Stream, Kuroshio, courant du Brésil, des Aiguilles'],
            ['Courants froids', 'Flèches bleues épaisses', 'Canaries, Benguela, Humboldt (Pérou), Oya Shivo, Labrador'],
            ['Détroits / Canaux stratégiques', 'Doubles barres ou points noirs', 'Gibraltar, Suez, Panama, Malacca, Bab-el-Mandeb']
          ]
        }
      },
      {
        title: '2. Placer les grands gyres océaniques',
        body: [
          'Pour mémoriser le sens des courants sur votre planisphère, retenez la règle de Coriolis : dans chaque grand bassin (Atlantique Nord, Pacifique Nord), les courants forment une boucle dans le sens des aiguilles d’une montre au Nord (courant chaud à l’ouest du bassin, courant froid à l’est, comme les Canaries près du Sénégal) et dans le sens inverse au Sud (courant froid de Benguela le long de l’Afrique australe).'
        ]
      },
      {
        title: '3. Vérifier la propreté de la légende',
        body: [
          'Regroupez votre légende en rubriques : I. Les grands espaces maritimes ; II. Les grands courants océaniques (chauds / froids) ; III. Les points de passage stratégiques.'
        ],
        callout: {
          type: 'tip',
          title: 'Astuce visuelle',
          text: 'Dans l’Atlantique et le Pacifique, les façades OUEST des continents tropicaux/subtropicaux sont longées par des courants FROIDS (Canaries, Benguela, Humboldt), tandis que les façades EST reçoivent des courants CHAUDS.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-06-1',
        title: 'Exercice 1 : Associer courant et façade',
        prompt: 'Indiquez si chaque courant est chaud (rouge) ou froid (bleu) : Gulf Stream, Benguela, Canaries, Kuroshio, Humboldt.',
        solution: 'Chauds (rouge) : Gulf Stream, Kuroshio. Froids (bleu) : Benguela, Canaries, Humboldt.'
      },
      {
        id: 'ex-2nde-geo-06-2',
        title: 'Exercice 2 : Les 4 éléments de la carte',
        prompt: 'Citez les quatre éléments indispensables autour ou dans le cadre d’une carte géographique.',
        solution: 'Titre, Légende, Orientation (Nord) et Échelle.'
      },
      {
        id: 'ex-2nde-geo-06-3',
        title: 'Exercice 3 : Mers fermées / semi-fermées',
        prompt: 'Situez la mer Méditerranée, la mer Rouge et la mer des Caraïbes par rapport aux continents et océans.',
        solution: 'Méditerranée : entre Europe, Afrique du Nord et Asie occidentale (reliée à l’Atlantique par Gibraltar). Mer Rouge : entre Afrique du Nord-Est et péninsule Arabique. Caraïbes : entre Amérique centrale, Antilles et Amérique du Sud.'
      }
    ],
    quiz: [
      {
        question: 'Quelle couleur conventionnelle utilise-t-on pour représenter un courant marin froid sur un croquis ?',
        options: ['Rouge', 'Bleu', 'Jaune', 'Vert'],
        correctIndex: 1,
        explanation: 'Bleu pour les courants froids, rouge pour les courants chauds.'
      },
      {
        question: 'Dans quel sens tournent les grands gyres océaniques dans l’hémisphère Nord ?',
        options: ['Sens des aiguilles d’une montre (horaire)', 'Sens inverse des aiguilles d’une montre', 'Toujours du pôle vers l’équateur uniquement', 'Ils changent de sens chaque jour'],
        correctIndex: 0,
        explanation: 'Sous l’effet de la force de Coriolis, les boucles tournent dans le sens horaire au Nord.'
      },
      {
        question: 'Quel courant froid longe les côtes de la Namibie et de l’Angola en Afrique australe ?',
        options: ['Le Gulf Stream', 'Le courant de Benguela', 'Le courant du Brésil', 'Le Kuroshio'],
        correctIndex: 1,
        explanation: 'Le courant de Benguela remonte du sud vers l’équateur le long de l’Afrique australe.'
      },
      {
        question: 'Lequel de ces éléments ne doit jamais manquer sur un TP de cartographie ?',
        options: ['Une légende structurée et un titre', 'Un poème', 'Des couleurs fluo aléatoires', 'Des abréviations personnelles non expliquées'],
        correctIndex: 0,
        explanation: 'Titre, légende, orientation et échelle sont les fondamentaux de toute carte.'
      }
    ],
    lexicon: [
      { term: 'Gyre océanique', definition: 'Grande boucle circulaire formée par les courants marins d’un bassin océanique.' },
      { term: 'Légende', definition: 'Boîte explicative traduisant tous les figurés (couleurs, flèches, symboles) de la carte.' },
      { term: 'Mer bordière', definition: 'Mer située en bordure d’un océan et communiquant largement avec lui.' },
      { term: 'Sémiologie graphique', definition: 'Ensemble des règles de représentation visuelle sur une carte.' }
    ]
  },
  {
    id: '2nde-geo-07-atmosphere-structure-composition',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'L’atmosphère : structure et composition',
    subtitle: 'Gaz atmosphériques (N2, O2, CO2, vapeur d’eau), couches de l’atmosphère et bilan radiatif.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Connaître la composition chimique de l’air sec et le rôle des gaz variables (vapeur d’eau, CO2, ozone)',
      'Décrire l’étagement vertical de l’atmosphère (troposphère, stratosphère, mésosphère, thermosphère)',
      'Expliquer le rôle protecteur et thermique de l’atmosphère (bilan radiatif et effet de serre)'
    ],
    memo: [
      'Composition air sec : 78 % N2 (diazote), 21 % O2 (dioxygène), 1 % argon + traces de CO2 (~0,04 %).' ,
      '4 couches principales : Troposphère (0–12 km, phénomènes météo), Stratosphère (12–50 km, couche d’ozone), Mésosphère (50–80 km), Thermosphère (> 80 km).',
      'Dans la troposphère, la température diminue d’environ 0,6 °C tous les 100 m (gradient thermique).'
    ],
    sections: [
      {
        title: '1. Composition de l’atmosphère',
        body: [
          'L’atmosphère est l’enveloppe gazeuse entourant la Terre sur plusieurs centaines de kilomètres d’altitude, maintenue par la gravité. L’air sec comprend 78 % de diazote (N2), 21 % de dioxygène (O2) et 1 % d’autres gaz (argon, dioxyde de carbone CO2, néon...).',
          'S’y ajoutent des gaz en proportion variable mais décisifs : la vapeur d’eau (0 à 4 %, source des nuages et pluies), le CO2 et le méthane (gaz à effet de serre) et l’ozone (O3), ainsi que des poussières (aérosols).'
        ],
        table: {
          headers: ['Couche atmosphérique', 'Altitude approx.', 'Caractéristiques clés'],
          rows: [
            ['Troposphère', '0 à 8–17 km (plus épaisse à l’équateur)', 'Contient ~80 % de la masse d’air et la quasi-totalité des nuages/pluies ; T° baisse avec l’altitude'],
            ['Stratosphère', '~12 à 50 km', 'Abrite la couche d’ozone (O3) qui absorbe les UV -> la T° remonte vers 0 °C'],
            ['Mésosphère', '~50 à 80 km', 'Chute brutale de température (~−90 °C), destruction des météorites'],
            ['Thermosphère / Ionosphère', '> 80 km', 'Forte hausse de température, aurores polaires, réflexion des ondes radio']
          ]
        }
      },
      {
        title: '2. Structure verticale en quatre couches',
        body: [
          'La troposphère est le siège de tous les phénomènes météorologiques (vents, orages, précipitations) : la température y baisse en moyenne de 0,65 °C par 100 mètres. Au-dessus de la tropopause s’étend la stratosphère, calme et sèche, où la couche d’ozone filtre les rayons ultraviolets nocifs.'
        ]
      },
      {
        title: '3. Rôle thermique : albédo et effet de serre',
        body: [
          'Environ 30 % du rayonnement solaire incident est renvoyé vers l’espace par les nuages, les glaces et les surfaces claires (albédo). Le reste chauffe la Terre qui réémet de la chaleur (infrarouges) partiellement piégée par les gaz à effet de serre (vapeur d’eau, CO2) : sans cet effet de serre naturel, la température moyenne sur Terre serait de −18 °C au lieu de +15 °C.'
        ],
        callout: {
          type: 'info',
          title: 'Épaisseur de la troposphère',
          text: 'La troposphère est plus haute au-dessus de l’équateur (~16–18 km) qu’au-dessus des pôles (~8 km) en raison du fort réchauffement tropical.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-07-1',
        title: 'Exercice 1 : Calculer la température en altitude',
        prompt: 'À Dakar (niveau de la mer), il fait 30 °C. Quelle température approximative fait-il au sommet d’une montagne située à 2 000 m d’altitude (gradient ~0,6 °C / 100 m) ?',
        solution: 'Baisse = 20 × 0,6 °C = 12 °C. Température au sommet ≈ 30 − 12 = 18 °C.'
      },
      {
        id: 'ex-2nde-geo-07-2',
        title: 'Exercice 2 : Rôle de la stratosphère',
        prompt: 'Pourquoi la température remonte-t-elle dans la stratosphère au lieu de continuer à baisser ?',
        solution: 'Parce que la couche d’ozone (O3) y absorbe fortement le rayonnement ultraviolet du Soleil, ce qui réchauffe l’air stratosphérique.'
      },
      {
        id: 'ex-2nde-geo-07-3',
        title: 'Exercice 3 : Albédo',
        prompt: 'Qu’est-ce que l’albédo et pourquoi la fonte des glaces polaires accélère-t-elle le réchauffement ?',
        solution: 'L’albédo est la fraction d’énergie solaire réfléchie par une surface. La neige blanche réfléchit beaucoup (~80 %), alors que l’océan sombre absorbe la chaleur (< 10 %), amplifiant le réchauffement.'
      }
    ],
    quiz: [
      {
        question: 'Dans quelle couche de l’atmosphère se forment les nuages, les vents et les pluies ?',
        options: ['La stratosphère', 'La troposphère', 'La mésosphère', 'La thermosphère'],
        correctIndex: 1,
        explanation: 'La troposphère concentre la vapeur d’eau et toute l’activité météorologique.'
      },
      {
        question: 'Quelle couche renferme la couche d’ozone protectrice contre les UV ?',
        options: ['La troposphère', 'La stratosphère', 'La mésosphère', 'L’exosphère'],
        correctIndex: 1,
        explanation: 'L’ozone stratosphérique se situe principalement entre 20 et 35 km d’altitude.'
      },
      {
        question: 'Quels deux gaz constituent 99 % de l’air sec ?',
        options: ['CO2 et méthane', 'Diazote (78 %) et dioxygène (21 %)', 'Ozone et hydrogène', 'Argon et hélium'],
        correctIndex: 1,
        explanation: '78 % N2 + 21 % O2 = 99 % de l’air sec.'
      },
      {
        question: 'Quelle serait la température moyenne approximative sur Terre sans effet de serre naturel ?',
        options: ['+35 °C', '−18 °C', '+15 °C', '+100 °C'],
        correctIndex: 1,
        explanation: 'L’effet de serre naturel réchauffe la planète d’environ +33 °C (de −18 °C à +15 °C).'
      }
    ],
    lexicon: [
      { term: 'Troposphère', definition: 'Couche atmosphérique la plus basse, siège des phénomènes météorologiques.' },
      { term: 'Stratosphère', definition: 'Deuxième couche de l’atmosphère abritant la couche d’ozone.' },
      { term: 'Albédo', definition: 'Pouvoir réfléchissant d’une surface vis-à-vis du rayonnement solaire.' },
      { term: 'Tropopause', definition: 'Limite supérieure séparant la troposphère de la stratosphère.' }
    ]
  },
  {
    id: '2nde-geo-08-facteurs-du-climat',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'Les facteurs du climat',
    subtitle: 'Facteurs cosmiques (latitude), géographiques (altitude, mer, relief) et circulation générale atmosphérique (mousson, alizés).',
    duration: '3 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer le rôle des facteurs cosmiques (latitude) et géographiques (altitude, continentalité, courants marins, relief)',
      'Comprendre la circulation atmosphérique générale (anticyclones, dépressions, alizés, FIT/ZCIT)',
      'Expliquer le mécanisme des saisons au Sénégal (harmattan en saison sèche vs mousson en hivernage)'
    ],
    memo: [
      'Latitude : commande l’angle des rayons solaires (chaud à l’équateur, froid aux pôles). Altitude : −0,6 °C / 100 m.',
      'Continentalité : la terre se réchauffe et se refroidit plus vite que la mer -> forts écarts thermiques à l’intérieur des continents.',
      'Sénégal : saison sèche = alizé maritime (frais sur la côte) et harmattan (chaud et sec du Sahara) ; hivernage = remontée du FIT et mousson humide du Sud-Ouest.'
    ],
    sections: [
      {
        title: '1. Facteurs astronomiques et géographiques',
        body: [
          'La latitude détermine l’inclinaison des rayons solaires : verticaux et concentrés entre les tropiques, obliques et étalés vers les pôles. L’altitude abaisse la température (~0,6 °C par 100 m) et augmente souvent les précipitations sur le versant exposé au vent (effet orographique).',
          'La proximité de la mer joue un rôle modérateur (faible amplitude thermique à Dakar par rapport à Bakel ou Tambacounda : continentalité), modulé par les courants marins.'
        ],
        table: {
          headers: ['Vent / Centre d’action au Sénégal', 'Origine & Saison', 'Effet climatique'],
          rows: [
            ['Alizé maritime', 'Anticyclone des Açores (Nord-Ouest), saison sèche', 'Frais et humide sur le littoral (Niayes, Dakar)'],
            ['Harmattan', 'Anticyclone saharien / libyen (Nord-Est), saison sèche', 'Très chaud le jour, sec, chargé de poussières'],
            ['Mousson atlantique', 'Anticyclone de Sainte-Hélène (Sud-Ouest), hivernage', 'Chaude et très humide, apporte les pluies (juin–oct.)']
          ]
        }
      },
      {
        title: '2. Circulation atmosphérique générale et centres d’action',
        body: [
          'Les différences de température créent des ceintures de pressions : basses pressions équatoriales (air chaud ascendant, nuages et pluies : Zone de Convergence Intertropicale ou FIT), hautes pressions subtropicales (anticyclones des Açores, du Sahara, de Sainte-Hélène : air sec subsident), basses pressions tempérées et hautes pressions polaires.',
          'Les vents soufflent toujours des hautes pressions (anticyclones) vers les basses pressions (dépressions), déviés par la force de Coriolis.'
        ]
      },
      {
        title: '3. Mécanisme des saisons en Afrique de l’Ouest',
        body: [
          'En saison sèche (novembre–mai), le Front Intertropical (FIT) descend vers le sud : le Sénégal est balayé par l’alizé maritime sur la côte et par l’harmattan sec à l’intérieur. En hivernage (juin–octobre), le FIT remonte vers le nord, aspirant la mousson humide issue de l’anticyclone de Sainte-Hélène qui déverse les pluies sur le pays.'
        ],
        callout: {
          type: 'tip',
          title: 'Météo vs Climat',
          text: 'La météorologie décrit le temps qu’il fait à un instant donné ; le climat est la synthèse statistique du temps sur une longue période (au moins 30 ans).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-08-1',
        title: 'Exercice 1 : Continentalité au Sénégal',
        prompt: 'Pourquoi l’amplitude thermique annuelle est-elle plus faible à Dakar qu’à Matam ou Bakel (à latitude voisine) ?',
        solution: 'Dakar bénéficie de l’influence régulatrice de l’océan Atlantique et du courant froid des Canaries (effet maritime), alors que Matam et Bakel subissent l’effet de continentalité et l’harmattan saharien.'
      },
      {
        id: 'ex-2nde-geo-08-2',
        title: 'Exercice 2 : Le FIT et l’hivernage',
        prompt: 'Qu’est-ce que le FIT et quel vent apporte les pluies d’hivernage au Sénégal ?',
        solution: 'Le Front Intertropical (FIT) est la zone de rencontre entre l’harmattan sec (Nord-Est) et la mousson humide (Sud-Ouest). Sa remontée vers le nord en été permet à la mousson d’arroser le Sénégal.'
      },
      {
        id: 'ex-2nde-geo-08-3',
        title: 'Exercice 3 : Sens du vent',
        prompt: 'Dans quel sens souffle toujours un vent entre un anticyclone (1025 hPa) et une dépression (995 hPa) ?',
        solution: 'Des hautes pressions (anticyclone) vers les basses pressions (dépression), en étant dévié par Coriolis.'
      }
    ],
    quiz: [
      {
        question: 'Quel vent chaud et sec souffle depuis le Sahara vers le Sénégal en saison sèche ?',
        options: ['La mousson', 'L’harmattan', 'L’alizé maritime', 'Le mistral'],
        correctIndex: 1,
        explanation: 'L’harmattan est un alizé continental sec et poussiéreux venant du nord-est.'
      },
      {
        question: 'Quel centre d’action de l’Atlantique Sud émet la mousson humide vers l’Afrique de l’Ouest ?',
        options: ['L’anticyclone des Açores', 'L’anticyclone de Sainte-Hélène', 'L’anticyclone de Sibérie', 'La dépression d’Islande'],
        correctIndex: 1,
        explanation: 'La mousson provient de l’anticyclone de Sainte-Hélène et se charge d’humidité sur l’Atlantique.'
      },
      {
        question: 'Comment appelle-t-on la zone de rencontre entre l’harmattan et la mousson ?',
        options: ['Le tropique du Cancer', 'Le Front Intertropical (FIT / ZCIT)', 'Le méridien origine', 'L’isobare'],
        correctIndex: 1,
        explanation: 'Le balancement saisonnier du FIT commande l’alternance saison sèche / hivernage.'
      },
      {
        question: 'Quel facteur explique la baisse de température lorsqu’on grimpe sur un massif montagneux ?',
        options: ['La longitude', 'L’altitude', 'L’harmattan', 'Le marnage'],
        correctIndex: 1,
        explanation: 'En altitude, l’air se raréfie et se refroidit d’environ 0,6 °C tous les 100 m.'
      }
    ],
    lexicon: [
      { term: 'Anticyclone', definition: 'Zone de hautes pressions (> 1015 hPa) associée généralement à un temps calme et sec.' },
      { term: 'Dépression', definition: 'Zone de basses pressions (< 1015 hPa) favorisant l’ascendance de l’air, les nuages et les pluies.' },
      { term: 'FIT (ZCIT)', definition: 'Front Intertropical où convergent alizés secs du Nord et mousson humide du Sud.' },
      { term: 'Continentalité', definition: 'Éloignement de la mer accentuant les écarts thermiques entre jour/nuit et saisons.' }
    ]
  },
  {
    id: '2nde-geo-09-elements-du-climat',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'Les éléments du climat',
    subtitle: 'Température, pression, vents, humidité et précipitations : mesure, unités et représentation cartographique.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Identifier les principaux éléments observables du climat et leurs instruments de mesure',
      'Calculer moyenne thermique, amplitude thermique et total pluviométrique',
      'Lire les lignes d’égale valeur (isothermes, isobares, isohyètes)'
    ],
    memo: [
      'Température (thermomètre, °C, isothermes) ; Pression (baromètre, hPa, isobares) ; Précipitations (pluviomètre, mm, isohyètes) ; Vent (anémomètre + girouette) ; Humidité (hygromètre).',
      'Amplitude thermique = T° max − T° min (diurne ou annuelle).',
      '1 mm de pluie = 1 litre d’eau tombé sur une surface de 1 m².'
    ],
    sections: [
      {
        title: '1. Température, pression et vent',
        body: [
          'Les éléments du climat sont les grandeurs mesurables dans une station météorologique : température de l’air (thermomètre sous abri, en °C), pression atmosphérique (baromètre en hectopascals hPa ; pression normale au niveau de la mer = 1013,25 hPa), vitesse et direction du vent (anémomètre et girouette).'
        ],
        table: {
          headers: ['Élément climatique', 'Instrument de mesure', 'Unité & Ligne cartographique'],
          rows: [
            ['Température', 'Thermomètre sous abri', '°C · Isothermes'],
            ['Pression atmosphérique', 'Baromètre', 'hPa (hectopascal) · Isobares'],
            ['Précipitations', 'Pluviomètre', 'mm (millimètres) · Isohyètes'],
            ['Vent (vitesse / direction)', 'Anémomètre / Girouette', 'km/h ou nœuds / Points cardinaux'],
            ['Humidité relative', 'Hygromètre', '% (pourcentage de saturation)']
          ]
        }
      },
      {
        title: '2. Humidité et précipitations',
        body: [
          'L’air contient de la vapeur d’eau mesurée par l’humidité relative (%). Lorsque l’air humide s’élève et se refroidit, la vapeur se condense autour de fines particules pour former des nuages, puis retombe sous forme de pluie, neige ou grêle, mesurée en millimètres par le pluviomètre.'
        ]
      },
      {
        title: '3. Indicateurs synthétiques',
        body: [
          'En géographie, on calcule la température moyenne annuelle (somme des 12 moyennes mensuelles divisée par 12), l’amplitude thermique annuelle (T° du mois le plus chaud − T° du mois le plus froid) et le total pluviométrique annuel (somme des 12 mois en mm).'
        ],
        callout: {
          type: 'info',
          title: 'Indice d’aridité (Gaussen)',
          text: 'Selon le critère simple de Bagnouls et Gaussen, un mois est considéré comme « sec » lorsque les précipitations en mm sont inférieures ou égales au double de la température moyenne en °C (P ≤ 2T).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-09-1',
        title: 'Exercice 1 : Associer instrument et ligne',
        prompt: 'Quel instrument mesure la pression et comment appelle-t-on les courbes d’égale pression sur une carte météo ?',
        solution: 'Le baromètre mesure la pression (en hPa) ; les courbes d’égale pression sont les isobares.'
      },
      {
        id: 'ex-2nde-geo-09-2',
        title: 'Exercice 2 : Calculer l’amplitude et identifier un mois sec',
        prompt: 'À Dakar, le mois le plus chaud a une moyenne de 28 °C et le plus frais de 21 °C. En avril, T = 22 °C et P = 0 mm. Calculez l’amplitude annuelle et vérifiez si avril est sec (P ≤ 2T).',
        solution: 'Amplitude annuelle = 28 − 21 = 7 °C. En avril, 2T = 44 et P = 0 ≤ 44 : oui, avril est un mois sec.'
      },
      {
        id: 'ex-2nde-geo-09-3',
        title: 'Exercice 3 : Signification du mm de pluie',
        prompt: 'Il est tombé 35 mm de pluie à Kaolack en une soirée. Quelle quantité d’eau cela représente-t-il sur 1 m² ?',
        solution: '35 litres d’eau par mètre carré.'
      }
    ],
    quiz: [
      {
        question: 'Comment appelle-t-on les lignes reliant les points d’égale pluviosité sur une carte ?',
        options: ['Des isothermes', 'Des isobares', 'Des isohyètes', 'Des méridiens'],
        correctIndex: 2,
        explanation: 'Isohyète vient du grec hyetos (pluie).'
      },
      {
        question: 'Quel instrument mesure la vitesse du vent ?',
        options: ['L’hygromètre', 'L’anémomètre', 'Le baromètre', 'Le pluviomètre'],
        correctIndex: 1,
        explanation: 'L’anémomètre mesure la vitesse du vent (la girouette indique sa direction).'
      },
      {
        question: 'Selon la règle de Gaussen (P ≤ 2T), un mois où T = 25 °C et P = 40 mm est :',
        options: ['Un mois humide', 'Un mois sec (40 ≤ 50)', 'Un mois polaire', 'Un mois océanique'],
        correctIndex: 1,
        explanation: '2T = 50, et 40 ≤ 50 : c’est un mois biologiquement sec.'
      },
      {
        question: 'Que mesure l’amplitude thermique annuelle ?',
        options: ['La somme des pluies de l’année', 'L’écart entre le mois le plus chaud et le mois le plus froid', 'La pression maximale', 'La vitesse maximale du vent'],
        correctIndex: 1,
        explanation: 'Amplitude annuelle = T_max_mensuelle − T_min_mensuelle.'
      }
    ],
    lexicon: [
      { term: 'Isohyète', definition: 'Ligne reliant sur une carte les lieux recevant la même hauteur de précipitations.' },
      { term: 'Isobare', definition: 'Ligne reliant les points d’égale pression atmosphérique.' },
      { term: 'Amplitude thermique', definition: 'Écart entre la température la plus élevée et la plus basse sur une période.' },
      { term: 'Hygrométrie', definition: 'Mesure de la teneur en vapeur d’eau de l’air.' }
    ]
  },
  {
    id: '2nde-geo-10-tp-carte-climats-diagrammes',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'TP : carte de la répartition des climats de la Terre et construction de diagrammes',
    subtitle: 'Zonation climatique mondiale (chaude, tempérée, froide) et construction d’un diagramme ombrothermique.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Localiser les trois grandes zones climatiques du globe et leurs sous-types (équatorial, tropical, désertique, tempéré, polaire)',
      'Construire un diagramme ombrothermique en respectant l’échelle P = 2T',
      'Interpréter un diagramme climatique pour identifier le régime thermique, les mois secs et le type de climat'
    ],
    memo: [
      'Règle d’échelle du diagramme ombrothermique : axe gauche = Températures (°C) ; axe droit = Précipitations (mm) avec 10 °C = 20 mm (donc P = 2T).',
      'Courbe rouge = températures ; barres/bâtons bleus = précipitations. Quand la courbe rouge passe AU-DESSUS des barres bleues -> saison SÈCHE.',
      'Zone chaude (entre les tropiques) : équatorial (2 saisons des pluies), tropical humide/sec (Sénégal), désertique (Sahara).'
    ],
    sections: [
      {
        title: '1. Répartition zonale des grands climats',
        body: [
          'Du fait de la sphéricité de la Terre, les climats s’organisent en grandes bandes latitudinales (nuancées par les océans, courants et reliefs) : la zone chaude intertropicale, les deux zones tempérées (océanique, continental, méditerranéen) et les deux zones froides polaires.'
        ],
        table: {
          headers: ['Zone climatique', 'Climats principaux', 'Caractéristiques ombrothermiques'],
          rows: [
            ['Zone chaude (intertropicale)', 'Équatorial / Tropical / Désertique', 'T° > 18 °C toute l’année ; pluies abondantes (équatorial) à nulles (désert)'],
            ['Zones tempérées', 'Océanique / Continental / Méditerranéen', '4 saisons marquées ; été chaud et sec en climat méditerranéen'],
            ['Zones froides', 'Subpolaire (taïga) / Polaire (toundra, inlandsis)', 'T° très basses (< 10 °C même l’été), faibles précipitations neigeuses']
          ]
        }
      },
      {
        title: '2. Construire un diagramme ombrothermique (Bagnouls-Gaussen)',
        body: [
          'En abscisse, placez les 12 mois de J à D. Tracez deux axes verticaux : à gauche les températures (graduées de 10 en 10 °C), à droite les précipitations en doublant l’échelle (20 mm face à 10 °C, 40 mm face à 20 °C, 60 mm face à 30 °C...).',
          'Représentez les pluies par des histogrammes bleus et la température par une courbe rouge reliant les milieux de chaque mois.'
        ]
      },
      {
        title: '3. Lire et diagnostiquer un diagramme',
        body: [
          '1) Si les températures dépassent 18–20 °C toute l’année (faible amplitude), on est en zone intertropicale ; si elles descendent en dessous de 0 °C l’hiver, en zone continentale ou polaire. 2) Partout où les barres de pluie sont sous la courbe des températures (P ≤ 2T), le mois est sec : au Sénégal, le diagramme montre nettement 7 à 9 mois secs (novembre–mai) et un pic de pluie centré sur juillet–août–septembre.'
        ],
        callout: {
          type: 'tip',
          title: 'Reconnaître l’hémisphère sur un diagramme',
          text: 'Si le maximum de température se situe en juin-juillet-août, la station est dans l’hémisphère Nord ; s’il se situe en décembre-janvier-février, elle est dans l’hémisphère Sud !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-10-1',
        title: 'Exercice 1 : Échelle P = 2T',
        prompt: 'Sur un diagramme ombrothermique, quelle valeur de précipitation (en mm) devez-vous placer exactement en face de 25 °C ?',
        solution: '2 × 25 = 50 mm.'
      },
      {
        id: 'ex-2nde-geo-10-2',
        title: 'Exercice 2 : Identifier un climat',
        prompt: 'Une station a des températures mensuelles entre 25 °C et 31 °C toute l’année, 8 mois secs de novembre à juin et 650 mm de pluie entre juillet et octobre. Quel climat et quelle zone du Sénégal cela évoque-t-il ?',
        solution: 'Climat tropical sec/soudano-sahélien (de type bassin arachidier / centre du Sénégal, comme Kaolack ou Diourbel).'
      },
      {
        id: 'ex-2nde-geo-10-3',
        title: 'Exercice 3 : Hémisphère',
        prompt: 'Une ville enregistre 26 °C en janvier et 9 °C en juillet, avec des pluies d’hiver en juin-août. Dans quel hémisphère se trouve-t-elle et quel est son climat ?',
        solution: 'Hémisphère Sud (hiver en juillet) ; climat méditerranéen (été chaud et sec en janv., hiver doux et pluvieux en juil., ex. Le Cap en Afrique du Sud).'
      }
    ],
    quiz: [
      {
        question: 'Quelle règle d’échelle lie l’axe des températures (T) et l’axe des précipitations (P) sur un diagramme ombrothermique ?',
        options: ['P = T', 'P = 2T (ex. 20 mm en face de 10 °C)', 'P = 10T', 'P = T/2'],
        correctIndex: 1,
        explanation: 'La convention P = 2T permet de repérer visuellement les mois secs dès que la courbe de T dépasse les barres de P.'
      },
      {
        question: 'Comment repère-t-on visuellement un mois sec sur un diagramme ombrothermique ?',
        options: ['La barre bleue des pluies dépasse la courbe rouge', 'La courbe rouge des températures passe au-dessus de la barre bleue des pluies', 'La courbe rouge est à 0 °C', 'Les deux axes sont égaux'],
        correctIndex: 1,
        explanation: 'Lorsque la courbe de T est au-dessus de la barre de P, P < 2T (mois sec).'
      },
      {
        question: 'Quelle caractéristique définit le climat équatorial ?',
        options: ['Une seule courte saison des pluies', 'Chaleur constante (~26 °C) et pluies abondantes toute l’année (> 1 500 mm)', 'Hivers glacials à −30 °C', 'Sécheresse permanente'],
        correctIndex: 1,
        explanation: 'Le climat équatorial est chaud et humide toute l’année sans véritable saison sèche.'
      },
      {
        question: 'Quel climat présente des étés chauds et secs et des hivers doux et pluvieux ?',
        options: ['Méditerranéen', 'Polaire', 'Équatorial', 'Continental froid'],
        correctIndex: 0,
        explanation: 'Le climat méditerranéen combine sécheresse estivale et pluies hivernales.'
      }
    ],
    lexicon: [
      { term: 'Diagramme ombrothermique', definition: 'Graphique combinant températures mensuelles et précipitations selon l’échelle P = 2T.' },
      { term: 'Climat tropical', definition: 'Climat chaud toute l’année rythmé par l’alternance saison sèche / saison des pluies.' },
      { term: 'Climat méditerranéen', definition: 'Climat tempéré chaud caractérisé par un été sec et des pluies en saison fraîche.' },
      { term: 'Zonation climatique', definition: 'Organisation des grands climats en bandes parallèles à l’équateur.' }
    ]
  }
];
