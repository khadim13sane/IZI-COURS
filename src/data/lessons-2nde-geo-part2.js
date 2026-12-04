export const LESSONS_2NDE_GEO_PART2 = [
  {
    id: '2nde-geo-11-tectonique-plaques-isostasie',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'La tectonique des plaques et l’isostasie',
    subtitle: 'Structure interne du globe, dérive des continents (Wegener), mouvements des plaques et équilibre isostatique.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Décrire la structure interne de la Terre (croûte, manteau, noyau ; lithosphère vs asthénosphère)',
      'Expliquer les trois types de frontières de plaques (divergence, convergence/subduction/collision, coulissage)',
      'Comprendre le principe d’isostasie (équilibre de flottaison de la lithosphère)'
    ],
    memo: [
      'Lithosphère rigide découpée en plaques flottant sur l’asthénosphère ductile (courants de convection).',
      '3 mouvements : Divergence (dorsales, rifts), Convergence (fosses de subduction, chaînes de collision comme l’Himalaya), Coulissage (failles transformantes).',
      'Isostasie : équilibre vertical de la croûte sur le manteau (plus une chaîne de montagnes est haute, plus sa racine crustale est profonde).'
    ],
    sections: [
      {
        title: '1. Structure interne du globe et théorie des plaques',
        body: [
          'La Terre se compose de trois enveloppes concentriques : la croûte (continentale granitique épaisse ~30–70 km, ou océanique basaltique mince ~7 km), le manteau et le noyau (externe liquide, interne solide).',
          'En 1912, Alfred Wegener propose la « dérive des continents » (ancienne Pangée). Dans les années 1960, la théorie de la tectonique des plaques montre que la lithosphère rigide (croûte + manteau supérieur) est fragmentée en une douzaine de plaques majeures mobiles sur l’asthénosphère, sous l’effet de la chaleur interne du globe.'
        ],
        table: {
          headers: ['Limite de plaques', 'Mouvement', 'Reliefs & Phénomènes associés'],
          rows: [
            ['Divergence', 'Les plaques s’écartent', 'Dorsales océaniques, rifts continentaux (Rift est-africain), volcanisme effusif'],
            ['Convergence (subduction)', 'Une plaque océanique plonge sous une autre', 'Fosses océaniques, séismes profonds, volcans explosifs (Andes, Japon)'],
            ['Convergence (collision)', 'Affrontement de deux plaques continentales', 'Hautes chaînes de montagnes plissées (Himalaya, Alpes)'],
            ['Coulissage (transformante)', 'Glissement latéral', 'Séismes superficiels violents sans volcanisme (faille de San Andreas)']
          ]
        }
      },
      {
        title: '2. L’isostasie : un équilibre vertical',
        body: [
          'Comme un iceberg flottant sur l’eau, la lithosphère légère s’enfonce dans l’asthénosphère plus dense selon sa masse : c’est l’isostasie. Sous les hautes montagnes existe une profonde « racine crustale ». Quand l’érosion allège une montagne ou qu’une calotte glaciaire fond (Scandinavie), le bloc continental remonte lentement (rebond isostatique).'
        ]
      },
      {
        title: '3. Séismes et volcans aux frontières actives',
        body: [
          'La carte mondiale des séismes et volcans coïncide presque exactement avec les limites de plaques (comme la « ceinture de feu » du Pacifique ou le Grand Rift est-africain).'
        ],
        callout: {
          type: 'info',
          title: 'Le Grand Rift est-africain',
          text: 'De la mer Rouge au Mozambique, la plaque africaine se fissure lentement : la corne de l’Afrique tend à se séparer du reste du continent, formant de grands lacs allongés et des volcans (Kilimandjaro).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-11-1',
        title: 'Exercice 1 : Identifier le mouvement de plaque',
        prompt: 'Quel type de mouvement de plaques explique : 1) l’Himalaya — 2) la dorsale médio-atlantique — 3) la fosse du Japon ?',
        solution: '1) Convergence continentale (collision Inde-Eurasie). 2) Divergence. 3) Convergence océanique (subduction).'
      },
      {
        id: 'ex-2nde-geo-11-2',
        title: 'Exercice 2 : Expliquer l’isostasie',
        prompt: 'Pourquoi la Scandinavie continue-t-elle de s’élever de quelques millimètres par an aujourd’hui ?',
        solution: 'Par réajustement (rebond) isostatique suite à la fonte de l’épaisse calotte glaciaire qui l’écrasait à la fin de la dernière glaciation.'
      },
      {
        id: 'ex-2nde-geo-11-3',
        title: 'Exercice 3 : Croûte continentale vs océanique',
        prompt: 'Laquelle est la plus épaisse et la moins dense : la croûte continentale ou la croûte océanique ?',
        solution: 'La croûte continentale (granitique) est plus épaisse (~30-70 km) et moins dense (~2,7) que la croûte océanique basaltique (~7 km, densité ~2,9).'
      }
    ],
    quiz: [
      {
        question: 'Quel savant a formulé dès 1912 la théorie de la « dérive des continents » (Pangée) ?',
        options: ['Alfred Wegener', 'Charles Darwin', 'Marshall McLuhan', 'Isaac Newton'],
        correctIndex: 0,
        explanation: 'Le météorologue et géophysicien allemand Alfred Wegener publie sa théorie en 1912-1915.'
      },
      {
        question: 'Que se passe-t-il au niveau d’une zone de subduction ?',
        options: ['Deux plaques s’écartent', 'Une plaque océanique plus dense plonge sous une autre plaque', 'Deux plaques coulissent sans relief', 'Aucune activité sismique'],
        correctIndex: 1,
        explanation: 'La subduction engendre fosses profondes, séismes et arcs volcaniques.'
      },
      {
        question: 'Que désigne l’isostasie ?',
        options: ['L’équilibre de flottaison verticale de la lithosphère sur l’asthénosphère', 'Une ligne d’égale pluie', 'La rotation de la Terre', 'L’érosion éolienne'],
        correctIndex: 0,
        explanation: 'L’isostasie explique l’enfoncement ou la remontée lente des compartiments crustaux.'
      },
      {
        question: 'Quel phénomène géologique majeur affecte l’Afrique orientale de la mer Rouge au Mozambique ?',
        options: ['Un rift continental (divergence)', 'Une calotte glaciaire', 'Une faille transformante sous-marine uniquement', 'Une collision avec l’Amérique'],
        correctIndex: 0,
        explanation: 'Le Grand Rift est-africain est une zone d’étirement et de fracturation continentale.'
      }
    ],
    lexicon: [
      { term: 'Lithosphère', definition: 'Enveloppe externe rigide de la Terre (croûte + partie supérieure du manteau), divisée en plaques.' },
      { term: 'Subduction', definition: 'Enfoncement d’une plaque lithosphérique océanique dans le manteau sous une autre plaque.' },
      { term: 'Isostasie', definition: 'Équilibre hydrostatique vertical entre la croûte rigide et le manteau sous-jacent.' },
      { term: 'Pangée', definition: 'Supercontinent unique rassemblant les terres émergées il y a ~250 millions d’années.' }
    ]
  },
  {
    id: '2nde-geo-12-les-roches',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'Les roches',
    subtitle: 'Roches magmatiques (plutoniques/volcaniques), roches sédimentaires et roches métamorphiques : origine et paysages.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Classer les roches en trois grandes familles selon leur origine (magmatique, sédimentaire, métamorphique)',
      'Distinguer roches plutoniques (granite) et volcaniques (basalte), et expliquer le cycle des roches',
      'Relier les principaux types de roches aux paysages et ressources du Sénégal (basalte de Dakar, calcaires/phosphates, granite de Kédougou)'
    ],
    memo: [
      '1. Magmatiques : refroidissement d’un magma -> plutoniques en profondeur (granite, cristaux visibles) ou volcaniques en surface (basalte, Mamelles/Gorée).',
      '2. Sédimentaires : dépôt et compaction de débris ou précipités chimiques -> grès, calcaire, argile, sable, phosphates (Taïba), en strates avec fossiles.',
      '3. Métamorphiques : transformation à l’état solide sous haute pression et température -> schiste, gneiss, marbre.'
    ],
    sections: [
      {
        title: '1. Les trois grandes familles de roches',
        body: [
          'L’écorce terrestre est constituée de roches (assemblages de minéraux) classées selon leur mode de formation : magmatiques, sédimentaires et métamorphiques. Ces trois familles sont reliées entre elles par le cycle géologique des roches.'
        ],
        table: {
          headers: ['Famille', 'Formation', 'Exemples (et présence au Sénégal)'],
          rows: [
            ['Magmatiques plutoniques', 'Refroidissement lent du magma en profondeur', 'Granite (socle ancien de Kédougou)'],
            ['Magmatiques volcaniques', 'Refroidissement rapide de la lave en surface', 'Basalte (Cap-Vert : Mamelles, Gorée, îles de la Madeleine)'],
            ['Sédimentaires', 'Érosion, transport, dépôt en strates et diagenèse', 'Sables, grès, calcaires (Bargny), phosphates (Taïba), argiles'],
            ['Métamorphiques', 'Recristallisation à l’état solide (T° + Pression)', 'Schistes, quartzites, gneiss, marbre (Sénégal oriental)']
          ]
        }
      },
      {
        title: '2. Roches et modelé des paysages',
        body: [
          'La nature de la roche commande souvent la forme du relief et le comportement de l’eau : les roches imperméables (argile, granite sain) favorisent le ruissellement en surface ; les roches perméables et solubles (calcaires, sables) laissent l’eau s’infiltrer (nappes, grottes karstiques).'
        ]
      },
      {
        title: '3. Importance économique des roches au Sénégal',
        body: [
          'Le sous-sol sénégalais offre d’importantes ressources : basaltes et calcaires (construction, cimenteries de Rufisque/Bargny), phosphates (Taïba, Matam), zircon (Diogo), or et marbre dans le socle birrimien de Kédougou.'
        ],
        callout: {
          type: 'info',
          title: 'Les orgues basaltiques de Dakar',
          text: 'Aux îles de la Madeleine, à Gorée et au Cap Manuel, les prismes hexagonaux de basalte témoignent d’un volcanisme tertiaire et quaternaire dans la presqu’île du Cap-Vert.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-12-1',
        title: 'Exercice 1 : Classer les roches',
        prompt: 'Classez dans la bonne famille : basalte, calcaire, marbre, granite, grès, schiste.',
        solution: 'Magmatiques : basalte (volcanique), granite (plutonique). Sédimentaires : calcaire, grès. Métamorphiques : marbre, schiste.'
      },
      {
        id: 'ex-2nde-geo-12-2',
        title: 'Exercice 2 : Granite vs Basalte',
        prompt: 'Pourquoi le granite a-t-il de gros cristaux visibles à l’œil nu alors que le basalte a une pâte fine ?',
        solution: 'Le granite refroidit très lentement en profondeur (plutonisme), laissant le temps aux cristaux de croître ; le basalte refroidit brutalement à l’air libre ou dans l’eau (volcanisme).'
      },
      {
        id: 'ex-2nde-geo-12-3',
        title: 'Exercice 3 : Fossiles',
        prompt: 'Dans quelle grande famille de roches trouve-t-on presque exclusivement des fossiles ?',
        solution: 'Dans les roches sédimentaires, car les débris d’êtres vivants s’enfouissent doucement dans les sédiments sans être fondus par le magma.'
      }
    ],
    quiz: [
      {
        question: 'À quelle famille appartient le basalte des Mamelles et de Gorée ?',
        options: ['Roche sédimentaire', 'Roche magmatique volcanique', 'Roche métamorphique', 'Roche organique'],
        correctIndex: 1,
        explanation: 'Le basalte provient du refroidissement rapide d’une lave volcanique.'
      },
      {
        question: 'Comment se forment les roches métamorphiques (schiste, marbre, gneiss) ?',
        options: ['Par dépôt au fond d’un lac', 'Par transformation à l’état solide sous l’effet de fortes pressions et températures', 'Par évaporation de l’eau de mer', 'Par éruption volcanique en surface'],
        correctIndex: 1,
        explanation: 'Le métamorphisme transforme une roche préexistante sans fusion totale.'
      },
      {
        question: 'Dans quel type de roches observe-t-on des couches parallèles appelées strates ?',
        options: ['Les roches sédimentaires', 'Les basaltes', 'Les granites', 'Les laves'],
        correctIndex: 0,
        explanation: 'La stratification caractérise les dépôts sédimentaires.'
      },
      {
        question: 'Dans quelle région du Sénégal affleure un socle ancien riche en granites, schistes et or ?',
        options: ['La presqu’île du Cap-Vert', 'Le Sénégal oriental (Kédougou)', 'Le delta du Saloum', 'Les Niayes'],
        correctIndex: 1,
        explanation: 'La boutonnière de Kédougou-Kéniéba expose des roches précambriennes anciennes.'
      }
    ],
    lexicon: [
      { term: 'Roche magmatique', definition: 'Roche issue du refroidissement d’un magma (granite en profondeur, basalte en surface).' },
      { term: 'Roche sédimentaire', definition: 'Roche formée en strates par accumulation et cimentation de sédiments ou précipités.' },
      { term: 'Métamorphisme', definition: 'Transformation minérale et structurale d’une roche à l’état solide sous haute P et T.' },
      { term: 'Strate', definition: 'Couche géologique horizontale ou plissée de roche sédimentaire.' }
    ]
  },
  {
    id: '2nde-geo-13-types-de-structures',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'Les grands types de structure et leur répartition',
    subtitle: 'Socles anciens, bassins sédimentaires (structure tabulaire et cuesta), structures plissées, faillées et volcaniques.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer les grandes structures géomorphologiques (socle/bouclier, bassin sédimentaire, chaîne plissée, structure faillée, structure volcanique)',
      'Comprendre les reliefs associés (pénéplaine, cuesta, anticlinal/synclinal, horst/graben)',
      'Localiser ces structures dans le monde et au Sénégal (bassin sénégalo-mauritanien vs socle de Kédougou)'
    ],
    memo: [
      'Structure concordante/tabulaire (bassins sédimentaires) : plateaux horizontaux ou légèrement inclinés -> reliefs de cuesta.',
      'Structure plissée : roches souples comprimées -> anticlinaux (voûtes) et synclinaux (creux) -> Alpes, Jura, Atlas.',
      'Structure faillée : roches rigides cassées -> blocs soulevés (horst) et fossés effondrés (graben / rift).'
    ],
    sections: [
      {
        title: '1. Socles anciens et bassins sédimentaires',
        body: [
          'Les boucliers ou socles anciens (Précambrien : Afrique de l’Ouest, Scandinavie, Canada, Brésil) sont formés de roches dures cristallines aplanies par des millions d’années d’érosion (pénéplaines). Au Sénégal, ce socle affleure à Kédougou.',
          'Sur ces socles reposent souvent de vastes bassins sédimentaires (bassin sénégalo-mauritanien couvrant l’essentiel du Sénégal, bassin du Congo, bassin parisien) aux couches horizontales (structure tabulaire) ou légèrement inclinées (structure monoclinale donnant des cuestas comme la falaise de Thiès).'
        ],
        table: {
          headers: ['Type de structure', 'Comportement des roches', 'Formes caractéristiques'],
          rows: [
            ['Tabulaire / Monoclinale', 'Couches sédimentaires horizontales ou inclinées', 'Plateaux, vallées encaissées, cuestas (front + revers)'],
            ['Plissée', 'Compression de couches souples', 'Anticlinaux (monts) et synclinaux (vaux) ; chaînes jeunes'],
            ['Faillée', 'Fracture de roches rigides avec rejet', 'Horsts (blocs surélevés) et grabens (fossés d’effondrement)'],
            ['Volcanique', 'Accumulation de laves et cendres', 'Cônes (strato-volcans), caldeiras, plateaux basaltiques']
          ]
        }
      },
      {
        title: '2. Structures plissées et structures faillées',
        body: [
          'Sous l’effet des forces de compression tectonique, les couches sédimentaires souples se plissent en anticlinaux (bosses) et synclinaux (creux). Si les roches sont trop rigides (socle ancien) ou soumises à une extension, elles se cassent selon des failles : un compartiment soulevé forme un horst, un compartiment affaissé un graben (ex. Fossé rhénan, Grand Rift).'
        ]
      },
      {
        title: '3. Structures volcaniques',
        body: [
          'Les éruptions édifient des cônes volcaniques (Kilimandjaro, Vésuve, Mont Cameroun) ou de vastes empilements de basalte (trapps du Deccan, plateaux éthiopiens).'
        ],
        callout: {
          type: 'info',
          title: 'Au Sénégal : deux grands ensembles structuraux',
          text: 'À l’ouest et au centre : le grand bassin sédimentaire sénégalo-mauritanien (avec le plateau/cuesta de Thiès et le volcanisme quaternaire du Cap-Vert). Au sud-est : le socle ancien précambrien de Kédougou.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-13-1',
        title: 'Exercice 1 : Anticlinal vs Synclinal',
        prompt: 'Dans une structure plissée simple (conforme), à quoi correspond l’anticlinal et à quoi correspond le synclinal ?',
        solution: 'L’anticlinal est le pli convexe (voûte) formant un mont ; le synclinal est le pli concave (creux) formant une vallée (val).'
      },
      {
        id: 'ex-2nde-geo-13-2',
        title: 'Exercice 2 : Horst et Graben',
        prompt: 'Comment se forment un horst et un graben ?',
        solution: 'Par le jeu de failles normales qui découpent un socle rigide : le bloc qui reste en relief est un horst, le fossé qui s’effondre entre deux failles est un graben.'
      },
      {
        id: 'ex-2nde-geo-13-3',
        title: 'Exercice 3 : Structure du Sénégal',
        prompt: 'Quels sont les deux grands ensembles structuraux qui se partagent le sous-sol du Sénégal ?',
        solution: 'Le bassin sédimentaire sénégalo-mauritanien (majoritaire à l’ouest et au centre) et le socle précambrien ancien au sud-est (Kédougou).'
      }
    ],
    quiz: [
      {
        question: 'Comment appelle-t-on un fossé d’effondrement encadré par des failles ?',
        options: ['Un horst', 'Un graben', 'Un anticlinal', 'Une cuesta'],
        correctIndex: 1,
        explanation: 'Un graben est un compartiment affaissé (ex. le Grand Rift) ; le bloc soulevé est un horst.'
      },
      {
        question: 'Dans une structure plissée, comment nomme-t-on le pli en forme de voûte convexe ?',
        options: ['Un synclinal', 'Un anticlinal', 'Une pénéplaine', 'Un plateau'],
        correctIndex: 1,
        explanation: 'Anticlinal = voûte vers le haut ; synclinal = creux vers le bas.'
      },
      {
        question: 'Quelle forme de relief naît de l’érosion d’une structure monoclinale (couches inclinées dures sur tendres) ?',
        options: ['Une cuesta', 'Un volcan bouclier', 'Un fjord', 'Un atoll'],
        correctIndex: 0,
        explanation: 'Une cuesta présente un front escarpé et un revers en pente douce.'
      },
      {
        question: 'À quel grand ensemble géologique appartient l’essentiel de l’ouest et du centre du Sénégal ?',
        options: ['Une chaîne alpine récente', 'Un bassin sédimentaire', 'Un inlandsis', 'Un plateau volcanique géant'],
        correctIndex: 1,
        explanation: 'Le bassin sédimentaire sénégalo-mauritanien couvre plus de 80 % du pays.'
      }
    ],
    lexicon: [
      { term: 'Socle (bouclier)', definition: 'Masse continentale très ancienne de roches dures cristallines ou métamorphiques.' },
      { term: 'Anticlinal / Synclinal', definition: 'Respectivement pli convexe (haut) et pli concave (bas) d’une structure plissée.' },
      { term: 'Horst / Graben', definition: 'Respectivement bloc soulevé et fossé effondré entre des failles.' },
      { term: 'Cuesta', definition: 'Relief dissymétrique (front raide, revers doux) dégagé dans des couches sédimentaires inclinées.' }
    ]
  },
  {
    id: '2nde-geo-14-erosion',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'L’érosion',
    subtitle: 'Altération des roches et agents d’érosion (eaux courantes, vent, mer, glaciers) : déblaiement, transport et dépôt.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir les trois phases du processus d’érosion (désagrégation/altération, transport, accumulation/dépôt)',
      'Identifier les agents d’érosion selon les milieux climatiques (eaux courantes, vent, glaciers, vagues)',
      'Expliquer les mécanismes spécifiques de l’érosion en milieu tropical sec et littoral (Sénégal)'
    ],
    memo: [
      'Érosion = 1. Altération/Désagrégation (mécanique ou chimique) + 2. Transport + 3. Accumulation (sédimentation).',
      'Agents majeurs : eaux courantes (vallées en V, méandres, deltas), vent (dunes, reg), glaciers (vallées en U, moraines), mer (falaises, flèches sableuses).',
      'Milieu chaud humide -> altération chimique forte (latérite) ; milieu aride/sahélien -> thermoclastie (écarts T°) et érosion éolienne.'
    ],
    sections: [
      {
        title: '1. De l’altération au dépôt : les trois temps de l’érosion',
        body: [
          'L’érosion est l’ensemble des processus externes qui sculptent le relief terrestre. Elle commence par la météorisation (désagrégation mécanique par le gel ou les écarts de température, et altération chimique par l’eau qui dissout le calcaire ou forme des cuirasses latéritiques sous les tropiques).',
          'Les débris sont ensuite transportés par un agent (eau, vent, glace, gravité) puis déposés (accumulation) dès que la force du courant faiblit.'
        ],
        table: {
          headers: ['Agent d’érosion', 'Formes de creusement', 'Formes d’accumulation'],
          rows: [
            ['Eaux courantes (fleuves)', 'Gorges, vallées en V, ravins', 'Cônes de déjection, plaines alluviales, deltas'],
            ['Vent (milieux arides/littoraux)', 'Déflation (regs pierreux), rochers champignons', 'Dunes (barkhanes, ergs), lœss'],
            ['Glaciers (montagnes/pôles)', 'Cirques, auges glaciaires en U, fjords', 'Moraines'],
            ['Mer (vagues & courants)', 'Falaises, grottes marines', 'Plages, cordons et flèches littorales (Langue de Barbarie)']
          ]
        }
      },
      {
        title: '2. Eaux courantes et vent',
        body: [
          'Les eaux courantes constituent l’agent le plus actif sur les continents : un torrent montagnard creuse une vallée en V, tandis qu’un fleuve de plaine dessine des méandres et dépose des alluvions jusqu’à son estuaire ou son delta.',
          'Dans les régions arides et sahéliennes peu couvertes de végétation, le vent balaie les particules fines (déflation), polit les roches (corrasion) et édifie des dunes mobiles.'
        ]
      },
      {
        title: '3. Érosion littorale et action humaine',
        body: [
          'Sur les côtes, les vagues sapent les falaises (cap Manuel) et déplacent le sable le long du rivage (dérive littorale bâtissant la Langue de Barbarie à Saint-Louis). L’homme accélère souvent l’érosion par le déboisement, le surpâturage et l’extraction de sable.'
        ],
        callout: {
          type: 'info',
          title: 'Dérive littorale au Sénégal',
          text: 'Le courant côtier nord-sud transporte d’énormes masses de sable qui allongent la flèche sableuse de la Langue de Barbarie devant Saint-Louis.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-14-1',
        title: 'Exercice 1 : Trois étapes de l’érosion',
        prompt: 'Expliquez comment un même bloc de granite de montagne finit en sable sur une plage.',
        solution: '1) Altération et fragmentation mécanique du granite en grains (quartz, feldspaths). 2) Transport des grains par les torrents puis le fleuve vers la mer. 3) Dépôt (accumulation) du sable sur le littoral par les vagues.'
      },
      {
        id: 'ex-2nde-geo-14-2',
        title: 'Exercice 2 : Vallée en V vs Vallée en U',
        prompt: 'Quel agent creuse une vallée en V et quel agent creuse une vallée en U ?',
        solution: 'Vallée en V : un cours d’eau (érosion fluviale). Vallée en U (auge) : un glacier.'
      },
      {
        id: 'ex-2nde-geo-14-3',
        title: 'Exercice 3 : Érosion éolienne',
        prompt: 'Distinguez déflation et accumulation éolienne.',
        solution: 'La déflation est le balayage des particules fines par le vent (laissant un sol caillouteux : reg) ; l’accumulation dépose ce sable en dunes (erg).'
      }
    ],
    quiz: [
      {
        question: 'Quelles sont les trois étapes complètes du processus d’érosion ?',
        options: ['Volcanisme, séisme, subduction', 'Altération/ablation, transport, accumulation/dépôt', 'Évaporation, condensation, pluie', 'Plissement, faille, horst'],
        correctIndex: 1,
        explanation: 'L’érosion arrache, déplace puis dépose les matériaux.'
      },
      {
        question: 'Quelle forme de relief est façonnée par le passage d’un ancien glacier ?',
        options: ['Une vallée en V', 'Une vallée en U (auge glaciaire)', 'Une dune barkhane', 'Un delta'],
        correctIndex: 1,
        explanation: 'La masse de glace élargit et polit les flancs en profil en U.'
      },
      {
        question: 'Comment appelle-t-on le balayage des particules fines du sol par le vent ?',
        options: ['La déflation', 'La subduction', 'La solifluction', 'L’isostasie'],
        correctIndex: 0,
        explanation: 'La déflation éolienne emporte sable et poussières des sols nus.'
      },
      {
        question: 'Quel phénomène littoral édifie des flèches sableuses comme la Langue de Barbarie ?',
        options: ['La dérive littorale', 'Le volcanisme', 'L’érosion glaciaire', 'Le métamorphisme'],
        correctIndex: 0,
        explanation: 'La dérive littorale déplace le sable parallèlement au rivage.'
      }
    ],
    lexicon: [
      { term: 'Altération', definition: 'Transformation physique ou chimique d’une roche en surface au contact de l’air et de l’eau.' },
      { term: 'Alluvions', definition: 'Sédiments (galets, sables, limons) transportés et déposés par les cours d’eau.' },
      { term: 'Déflation', definition: 'Enlèvement des grains fins d’un sol par le vent.' },
      { term: 'Dérive littorale', definition: 'Transport de sables le long de la côte par les vagues obliques.' }
    ]
  },
  {
    id: '2nde-geo-15-formes-relief-terrestre',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'Les formes de relief terrestre et leur répartition',
    subtitle: 'Plaines, plateaux, collines et montagnes : critères d’identification (altitude, pente, encaissement) et grands ensembles.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Distinguer rigoureusement plaine, plateau et montagne (en notant que l’altitude seule ne suffit pas pour un plateau !)',
      'Localiser les grandes chaînes de montagnes, les grands plateaux et les grandes plaines du globe',
      'Décrire les grands traits du relief africain et sénégalais'
    ],
    memo: [
      'Plaine : surface plane ou faiblement ondulée, vallées PEU encaissées, basse altitude.',
      'Plateau : surface plane ou peu inclinée où les vallées sont ENCAISSÉES (peut être bas comme le plateau de Thiès, ou très élevé comme le Tibet).',
      'Montagne : forte altitude, fortes pentes et dénivellations importantes (jeunes à sommets aigus : Himalaya/Alpes vs anciennes usées : Fouta-Djalon, Appalaches).'
    ],
    sections: [
      {
        title: '1. Plaines, plateaux, collines et montagnes',
        body: [
          'Sur les continents, le relief se répartit en quatre grandes formes définies par l’altitude, l’inclinaison des pentes et l’encaissement des cours d’eau. Une erreur fréquente est de croire qu’un plateau est toujours très élevé : ce qui distingue un plateau d’une plaine, c’est que les rivières y coulent au fond de vallées encaissées, alors qu’elles coulent à fleur de sol dans une plaine.'
        ],
        table: {
          headers: ['Forme de relief', 'Critères géomorphologiques', 'Exemples mondiaux / africains'],
          rows: [
            ['Plaine', 'Surface plane, pentes faibles, vallées à fleur de sol', 'Plaine d’Amazonie, plaine du Gange, vallée du Sénégal'],
            ['Plateau', 'Surface plane, vallées encaissées', 'Plateaux est-africains, plateau du Tibet, plateau de Thiès'],
            ['Montagne jeune', 'Haute altitude, sommets aigus, pentes raides', 'Himalaya (Everest 8 848 m), Andes, Alpes, Atlas'],
            ['Massif ancien', 'Altitude modérée, sommets arrondis par l’érosion', 'Fouta-Djalon, Massif central, Appalaches, Oural']
          ]
        }
      },
      {
        title: '2. Répartition mondiale des grands ensembles',
        body: [
          'Les grandes chaînes de montagnes jeunes bordent les zones de convergence de plaques : cordillères américaines (Rocheuses, Andes) à l’ouest des Amériques, et ceinture alpine-himalayenne de l’Atlas et des Alpes jusqu’à l’Himalaya. Les grands boucliers forment d’immenses plateaux (Afrique) et plaines (Sibérie, Amazonie, Amérique du Nord).'
        ]
      },
      {
        title: '3. Le relief de l’Afrique et du Sénégal',
        body: [
          'L’Afrique est un continent de vastes plateaux et cuvettes (cuvette du Congo, du Tchad) bordés par quelques massifs élevés à l’est (Kilimandjaro 5 895 m, mont Kenya, hauts plateaux éthiopiens) et au nord-ouest (Atlas). Le Sénégal est un pays globalement plat (< 100 m sur l’essentiel du territoire), s’élevant seulement vers les plateaux de Thiès et les contreforts du Fouta-Djalon au sud-est (collines de Kédougou, ~581 m).'
        ],
        callout: {
          type: 'info',
          title: 'Critère clé : l’encaissement des vallées',
          text: 'Pour ne jamais confondre plaine et plateau sur une carte ou sur le terrain, regardez toujours si les rivières coulent au niveau du sol (plaine) ou encaissées entre des versants (plateau).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-15-1',
        title: 'Exercice 1 : Plaine vs Plateau',
        prompt: 'Comment distingue-t-on un plateau d’une plaine ?',
        solution: 'Tous deux ont une surface relativement plane, mais dans une plaine les rivières coulent presque au niveau de la surface, alors que dans un plateau les vallées sont encaissées.'
      },
      {
        id: 'ex-2nde-geo-15-2',
        title: 'Exercice 2 : Montagne jeune vs Massif ancien',
        prompt: 'Pourquoi les sommets de l’Himalaya sont-ils pointus et très hauts tandis que ceux du Fouta-Djalon ou des Appalaches sont arrondis ?',
        solution: 'L’Himalaya est une chaîne jeune toujours soulevée par la collision des plaques ; les massifs anciens (Fouta-Djalon, Appalaches) ont été longuement rabotés et arrondis par l’érosion.'
      },
      {
        id: 'ex-2nde-geo-15-3',
        title: 'Exercice 3 : Le relief du Sénégal',
        prompt: 'Où se situent les points les plus élevés du Sénégal ?',
        solution: 'À l’extrême sud-est, dans la région de Kédougou (contreforts du Fouta-Djalon, culminant vers 581 m près de Nepen Diakha).'
      }
    ],
    quiz: [
      {
        question: 'Quel critère permet le mieux de distinguer un plateau d’une plaine ?',
        options: ['La couleur des roches', 'L’encaissement des vallées dans le plateau', 'La présence de forêts', 'La proximité d’un désert'],
        correctIndex: 1,
        explanation: 'Un plateau est entaillé par des vallées encaissées.'
      },
      {
        question: 'Quel est le point culminant du continent africain (5 895 m) ?',
        options: ['Le mont Cameroun', 'Le Kilimandjaro', 'Le Toubkal', 'Les Mamelles'],
        correctIndex: 1,
        explanation: 'Le Kilimandjaro (Tanzanie) est un massif volcanique culminant à 5 895 m.'
      },
      {
        question: 'Comment qualifie-t-on une grande chaîne jeune aux sommets aigus comme les Andes ou l’Himalaya ?',
        options: ['Un massif ancien', 'Une pénéplaine', 'Une chaîne jeune de collision ou subduction', 'Une cuvette'],
        correctIndex: 2,
        explanation: 'Elles résultent d’orogenèses récentes liées à la tectonique des plaques.'
      },
      {
        question: 'Quelle est la caractéristique dominante du relief du Sénégal ?',
        options: ['Des sommets de plus de 4 000 m', 'Un pays très plat de basses altitudes (< 100 m sauf au sud-est)', 'Une île montagneuse', 'Des glaciers permanents'],
        correctIndex: 1,
        explanation: 'Le Sénégal est largement constitué de plaines et bas plateaux sédimentaires.'
      }
    ],
    lexicon: [
      { term: 'Plaine', definition: 'Étendue plane de basse altitude où les cours d’eau ne sont pas encaissés.' },
      { term: 'Plateau', definition: 'Surface plane ou ondulée entaillée par des vallées encaissées.' },
      { term: 'Pénéplaine', definition: 'Vaste surface presque aplanie par une très longue érosion d’un ancien massif.' },
      { term: 'Cuvette', definition: 'Vaste dépression topographique entourée de plateaux ou de massifs (ex. cuvette du Congo).' }
    ]
  },
  {
    id: '2nde-geo-16-tp-carte-reliefs-coupe-topographique',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'TP : carte de localisation des formes de relief ; initiation à la coupe topographique',
    subtitle: 'Lire une carte topographique (courbes de niveau, équidistance, pente) et réaliser une coupe topographique.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Lire les courbes de niveau (maîtresses et normales), les points cotés et calculer l’équidistance',
      'Interpréter l’espacement des courbes (pente forte vs pente douce, sommet, vallée)',
      'Construire étape par étape un profil (coupe) topographique le long d’un segment AB'
    ],
    memo: [
      'Courbe de niveau (isohypse) : relie les points de même altitude. Équidistance = différence d’altitude constante entre deux courbes voisines.',
      'Courbes SERRÉES = pente FORTE ; courbes ESPACÉES = pente DOUCE.',
      'Étapes de la coupe AB : 1. Tracer AB ; 2. Reporter les intersections sur papier millimétré ; 3. Choisir une échelle des hauteurs ; 4. Relier à main levée (courbe souple, pas de segments brisés) ; 5. Titre, orientation, échelles.'
    ],
    sections: [
      {
        title: '1. Lire une carte topographique : courbes de niveau et équidistance',
        body: [
          'Sur une carte topographique, le relief est représenté par des courbes de niveau (lignes reliant les points d’égale altitude) et des points cotés. Les courbes plus épaisses sont les courbes maîtresses (ex. tous les 50 m ou 25 m).',
          'L’équidistance est la différence d’altitude constante séparant deux courbes successives (souvent 5 m, 10 m ou 20 m). Plus les courbes sont rapprochées, plus la pente est raide ; plus elles sont écartées, plus la pente est douce.'
        ],
        table: {
          headers: ['Étape de la coupe AB', 'Consigne pratique'],
          rows: [
            ['1. Préparation', 'Tracer le segment [AB] sur la carte et repérer altitude min et max'],
            ['2. Axes sur papier millimétré', 'Axe horizontal = longueur exacte de AB ; axe vertical = altitudes (échelle adaptée)'],
            ['3. Report des points', 'Poser le bord du papier le long de [AB], marquer chaque intersection avec son altitude'],
            ['4. Tracé du profil', 'Placer les points en altitude et les relier par un trait souple à main levée'],
            ['5. Habillage obligatoire', 'Titre, orientation (ex. NO -> SE), échelle des longueurs + des hauteurs, toponymes']
          ]
        }
      },
      {
        title: '2. Reconnaître vallées et sommets',
        body: [
          'Un sommet est entouré de courbes concentriques fermées dont l’altitude augmente vers le centre. Une vallée se repère par un V des courbes dont la pointe est tournée vers l’amont (vers les hautes altitudes).'
        ]
      },
      {
        title: '3. Réaliser le profil topographique',
        body: [
          'Attention à ne jamais relier les points avec une règle (ce qui créerait des angles artificiels) : un versant naturel s’arrondit doucement aux sommets et au fond des vallées. Mentionnez toujours les deux échelles (horizontale et verticale) et le facteur d’exagération si les hauteurs sont dilatées.'
        ],
        callout: {
          type: 'tip',
          title: 'Calculer l’équidistance',
          text: 'Comptez le nombre d’intervalles entre deux courbes maîtresses cotées (par exemple 100 m et 150 m avec 5 intervalles) : équidistance = (150 − 100) / 5 = 10 m.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-16-1',
        title: 'Exercice 1 : Calculer l’équidistance',
        prompt: 'Entre deux courbes maîtresses cotées 200 m et 300 m, on compte 4 courbes fines intermédiaires (soit 5 intervalles). Quelle est l’équidistance de la carte ?',
        solution: 'Équidistance = (300 − 200) / 5 = 20 m. Les courbes intermédiaires valent 220, 240, 260 et 280 m.'
      },
      {
        id: 'ex-2nde-geo-16-2',
        title: 'Exercice 2 : Interpréter l’espacement',
        prompt: 'Sur le versant nord d’une colline, les courbes sont très serrées ; sur le versant sud, elles sont très espacées. Que concluez-vous ?',
        solution: 'Le versant nord a une pente très forte (raide), tandis que le versant sud a une pente douce.'
      },
      {
        id: 'ex-2nde-geo-16-3',
        title: 'Exercice 3 : Calculer une pente moyenne',
        prompt: 'Un chemin monte de 100 m à 250 m sur une distance horizontale de 1 500 m. Calculez la pente en %.',
        solution: 'Dénivelé = 250 − 100 = 150 m. Pente = (150 / 1 500) × 100 = 10 %.'
      }
    ],
    quiz: [
      {
        question: 'Que représentent des courbes de niveau très serrées sur une carte topographique ?',
        options: ['Une plaine plate', 'Une pente très forte / escarpée', 'Un lac', 'Une erreur d’impression'],
        correctIndex: 1,
        explanation: 'Plus l’altitude varie rapidement sur une courte distance, plus les courbes se rapprochent.'
      },
      {
        question: 'Comment appelle-t-on la différence d’altitude constante entre deux courbes de niveau voisines ?',
        options: ['L’amplitude thermique', 'L’équidistance', 'La longitude', 'Le marnage'],
        correctIndex: 1,
        explanation: 'L’équidistance est l’intervalle vertical constant entre deux courbes successives.'
      },
      {
        question: 'Comment doit-on relier les points d’altitude lors du tracé d’une coupe topographique ?',
        options: ['À la règle en lignes brisées', 'À main levée par une courbe souple et continue', 'En pointillés verticaux', 'Uniquement les sommets'],
        correctIndex: 1,
        explanation: 'Le tracé à main levée respecte la forme naturelle des versants, sommets et vallées.'
      },
      {
        question: 'Quelles indications doivent figurer obligatoirement sur une coupe topographique terminée ?',
        options: ['Titre, orientation, échelles (horizontale et verticale) et repères', 'Uniquement la date du jour', 'Seulement la longueur en cm', 'Aucune indication'],
        correctIndex: 0,
        explanation: 'Une coupe sans titre, orientation ni échelles est incomplète.'
      }
    ],
    lexicon: [
      { term: 'Courbe de niveau', definition: 'Ligne imaginaire reliant tous les points situés à la même altitude.' },
      { term: 'Équidistance', definition: 'Écart d’altitude constant séparant deux courbes de niveau consécutives.' },
      { term: 'Point coté', definition: 'Point repéré sur une carte avec la valeur exacte de son altitude.' },
      { term: 'Profil topographique', definition: 'Représentation en coupe verticale du relief le long d’un segment donné.' }
    ]
  },
  {
    id: '2nde-geo-17-regions-intertropicales',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'Les régions intertropicales',
    subtitle: 'Milieux équatorial, tropical humide/sec et désertique chaud : atouts, contraintes et mise en valeur.',
    duration: '3 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comparer les trois grands milieux de la zone intertropicale (forêt équatoriale, savane/steppe tropicales, désert chaud)',
      'Analyser les potentialités agricoles, forestières, minières et énergétiques de ces milieux',
      'Expliquer les contraintes naturelles et humaines (lessivage, sécheresse, maladies endémiques) et les aménagements'
    ],
    memo: [
      'Zone intertropicale (entre Tropique du Cancer 23°27\' N et Capricorne 23°27\' S) : chaleur constante, contrastes définis par les PLUIES.',
      '1. Domaine équatorial : forêt dense ombrophile, sols ferrallitiques lessivés. 2. Domaine tropical : savanes et steppes (hivernage / saison sèche). 3. Domaine aride : désert (Sahara, Kalahari), oasis.',
      'Atouts : biodiversité, énergie solaire, cultures tropicales (cacao, café, riz, coton, arachide), minerais. Contraintes : sécheresses, sols fragiles, paludisme.'
    ],
    sections: [
      {
        title: '1. Diversité des milieux intertropicaux',
        body: [
          'Entre les deux tropiques, la température moyenne reste élevée toute l’année (> 18 °C). Ce sont donc les précipitations qui différencient les paysages : forêt dense toujours verte en zone équatoriale (bassin du Congo, Amazonie, Indonésie), savanes boisées puis herbeuses et steppes sahéliennes en zone tropicale à saisons alternées (Sénégal), et déserts chauds autour des tropiques (Sahara, désert d’Arabie).'
        ],
        table: {
          headers: ['Milieu intertropical', 'Végétation & Sols', 'Potentialités & Contraintes'],
          rows: [
            ['Équatorial', 'Forêt dense étagée ; sols rouges ferrallitiques', 'Bois précieux, hévéa, cacao / Sols fragiles vite lessivés, enclavement'],
            ['Tropical (savane/steppe)', 'Savane arborée -> steppe à épineux ; sols ferrugineux', 'Céréales (mil, maïs, riz), arachide, élevage / Irrégularité des pluies'],
            ['Désertique chaud', 'Végétation rare, oasis ; regs et ergs', 'Solaire, pétrole, gaz, phosphates / Aridité extrême (< 150 mm/an)']
          ]
        }
      },
      {
        title: '2. Potentialités et mise en valeur',
        body: [
          'Les régions intertropicales concentrent une grande partie de la biodiversité mondiale, d’immenses réserves forestières et minières, un potentiel hydroélectrique et solaire exceptionnel, et produisent des cultures vivrières et commerciales essentielles (riz, mil, cacao, café, coton, fruits tropicaux).'
        ]
      },
      {
        title: '3. Contraintes et défis durables',
        body: [
          'La mise en valeur se heurte à la fragilité des sols (lessivage rapide après défrichement équatorial, érosion et désertification au Sahel), aux aléas pluviométriques et aux maladies vectorielles (paludisme, fièvre jaune). L’irrigation maîtrisée, l’agroforesterie et la protection des forêts (bassin du Congo, Casamance) sont indispensables.'
        ],
        callout: {
          type: 'info',
          title: 'Atout majeur du Sahara et du Sahel : le soleil',
          text: 'Avec plus de 3 000 heures d’ensoleillement par an, les régions tropicales sèches disposent d’un gisement solaire parmi les plus riches du monde.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-17-1',
        title: 'Exercice 1 : Rôle de la pluie',
        prompt: 'Pourquoi la répartition des milieux en zone intertropicale dépend-elle surtout des précipitations plutôt que des températures ?',
        solution: 'Parce que la température est élevée partout toute l’année entre les tropiques ; c’est donc la quantité et la durée de la saison des pluies qui déterminent forêt, savane ou désert.'
      },
      {
        id: 'ex-2nde-geo-17-2',
        title: 'Exercice 2 : Fragilité de la forêt équatoriale',
        prompt: 'Pourquoi un sol de forêt équatoriale défriché pour l’agriculture s’épuise-t-il en quelques années ?',
        solution: 'La fertilité apparente vient du recyclage rapide de la litière forestière ; une fois les arbres coupés, les pluies violentes lessivent rapidement les minéraux du sol.'
      },
      {
        id: 'ex-2nde-geo-17-3',
        title: 'Exercice 3 : Oasis',
        prompt: 'Comment l’agriculture est-elle possible au cœur du désert saharien ?',
        solution: 'Dans les oasis, grâce à l’eau des nappes phréatiques ou des sources (puits, foggaras) qui permet une culture étagée (palmiers-dattiers protégeant agrumes et légumes).'
      }
    ],
    quiz: [
      {
        question: 'Quel facteur climatique commande principalement la diversité des paysages entre les tropiques ?',
        options: ['La quantité et la répartition des précipitations', 'La durée du jour polaire', 'La fonte des glaciers', 'La neige hivernale'],
        correctIndex: 0,
        explanation: 'Les pluies commandent le passage de la forêt dense au désert.'
      },
      {
        question: 'Comment appelle-t-on les sols rouges épais des régions équatoriales humides ?',
        options: ['Les tchernozioms', 'Les sols ferrallitiques', 'Les pergélisols', 'Les podzols'],
        correctIndex: 1,
        explanation: 'Les sols ferrallitiques (riches en oxydes de fer et d’alumine) dominent en zone chaude et humide.'
      },
      {
        question: 'Quel système traditionnel permet d’irriguer et de cultiver en plein désert ?',
        options: ['L’oasis (avec puits ou foggaras)', 'La rizière inondée par la mousson', 'La culture sur pergélisol', 'L’igloo'],
        correctIndex: 0,
        explanation: 'L’oasis valorise l’eau souterraine en créant un microclimat ombragé sous les palmiers.'
      },
      {
        question: 'Quelle grande forêt équatoriale se trouve en Afrique centrale ?',
        options: ['La taïga', 'La forêt du bassin du Congo', 'La garrigue', 'La steppe du Ferlo'],
        correctIndex: 1,
        explanation: 'Le bassin du Congo abrite le deuxième massif forestier tropical du monde après l’Amazonie.'
      }
    ],
    lexicon: [
      { term: 'Forêt ombrophile', definition: 'Forêt dense toujours verte des régions équatoriales très arrosées.' },
      { term: 'Sol ferrallitique', definition: 'Sol tropical rouge et profond résultant d’une forte altération chimique.' },
      { term: 'Oasis', definition: 'Espace cultivé et peuplé en milieu désertique autour d’un point d’eau ou d’une nappe.' },
      { term: 'Erg / Reg', definition: 'Respectivement désert de dunes de sable et désert de pierres.' }
    ]
  },
  {
    id: '2nde-geo-18-regions-temperees',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'Les régions tempérées',
    subtitle: 'Milieux océanique, méditerranéen et continental : paysages, sols fertiles et forte occupation humaine.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Situer les zones tempérées (entre les tropiques et les cercles polaires) et leurs quatre saisons marquées',
      'Distinguer les trois grands milieux tempérés (océanique, méditerranéen, continental)',
      'Expliquer les atouts agricoles, industriels et urbains de ces régions fortement peuplées'
    ],
    memo: [
      'Zone tempérée (entre ~23° et 66° de latitude) : quatre saisons thermiques nettes (printemps, été, automne, hiver).',
      '1. Océanique (façades ouest : Europe de l’Ouest) : doux, humide toute l’année, prairies/forêts feuillues.',
      '2. Méditerranéen (bassin méditerranéen, Californie, Le Cap) : étés chauds et secs, garrigue/maquis, vigne/olivier.',
      '3. Continental (intérieur Eurasie/Amérique du Nord) : hivers très froids, étés chauds, steppe/prairie (tchernoziom fertile) et taïga au nord.'
    ],
    sections: [
      {
        title: '1. Trois grands domaines aux saisons contrastées',
        body: [
          'Situées aux latitudes moyennes, les régions tempérées connaissent quatre saisons thermiques distinctes. La proximité ou l’éloignement de l’océan y crée trois grands milieux aux paysages et aptitudes variés.'
        ],
        table: {
          headers: ['Milieu tempéré', 'Climat & Végétation', 'Mise en valeur'],
          rows: [
            ['Océanique', 'Hivers doux, étés frais, pluies régulières ; forêts de chênes/hêtres, landes', 'Élevage laitier, polyculture, grands ports et métropoles'],
            ['Méditerranéen', 'Étés chauds et secs, hivers doux ; maquis, garrigue, oliviers', 'Cultures arbustives (olivier, vigne, agrumes), tourisme balnéaire'],
            ['Continental', 'Hivers rigoureux, étés chauds/orageux ; prairie (tchernoziom), taïga au nord', 'Grands greniers à céréales (blé, maïs : Ukraine, Grandes Plaines), bois']
          ]
        }
      },
      {
        title: '2. Des sols très productifs et une forte densité humaine',
        body: [
          'Grâce aux terres noires très fertiles des prairies tempérées (tchernoziom d’Ukraine et des Grandes Plaines américaines) et aux plaines alluviales bien arrosées d’Europe occidentale et d’Asie orientale (climat tempéré de mousson en Chine/Japon), les zones tempérées concentrent une immense part de la production agricole mondiale et des grandes mégalopoles.'
        ]
      },
      {
        title: '3. Contraintes climatiques et risques',
        body: [
          'Ces milieux ne sont pas sans risques : vagues de froid et tempêtes hivernales, sécheresses estivales et incendies de forêts en zone méditerranéenne, tornades dans les plaines nord-américaines et canicules estivales accentuées par le changement climatique.'
        ],
        callout: {
          type: 'info',
          title: 'Exemples hors Europe',
          text: 'On retrouve le climat méditerranéen dans cinq régions du monde : autour de la Méditerranée, mais aussi en Californie, au Chili central, dans la région du Cap (Afrique du Sud) et en Australie méridionale.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-18-1',
        title: 'Exercice 1 : Océanique vs Continental',
        prompt: 'Comparez l’amplitude thermique annuelle d’une ville océanique (Brest ou Londres) et d’une ville continentale (Moscou ou Winnipeg).',
        solution: 'L’amplitude est faible en climat océanique (~10 °C) grâce à l’influence modératrice de la mer, et très forte en climat continental (~30 à 40 °C) avec des hivers glacials et des étés chauds.'
      },
      {
        id: 'ex-2nde-geo-18-2',
        title: 'Exercice 2 : Le milieu méditerranéen',
        prompt: 'Citez deux formations végétales adaptées à la sécheresse estivale méditerranéenne et deux cultures typiques.',
        solution: 'Végétation : maquis et garrigue (feuilles petites et coriaces). Cultures : olivier, vigne, agrumes.'
      },
      {
        id: 'ex-2nde-geo-18-3',
        title: 'Exercice 3 : Le tchernoziom',
        prompt: 'Qu’est-ce que le tchernoziom et que permet-il ?',
        solution: 'Une terre noire très riche en humus des prairies continentales (Ukraine, Russie, Amérique du Nord), permettant une céréaliculture intensive (blé, maïs).'
      }
    ],
    quiz: [
      {
        question: 'Quel sol noir très fertile caractérise les grandes plaines céréalières continentales ?',
        options: ['La latérite', 'Le tchernoziom', 'Le tanne', 'La dune'],
        correctIndex: 1,
        explanation: 'Tchernoziom signifie « terre noire » en russe/ukrainien.'
      },
      {
        question: 'Quelle région d’Afrique possède un climat méditerranéen ?',
        options: ['Le bassin du Congo', 'Le Maghreb littoral et la région du Cap (Afrique du Sud)', 'La Casamance', 'Le Sahel tchadien'],
        correctIndex: 1,
        explanation: 'Les côtes du Maghreb et l’extrême sud-ouest de l’Afrique du Sud ont un climat méditerranéen.'
      },
      {
        question: 'Quelle contrainte caractérise le climat méditerranéen en été ?',
        options: ['Le gel permanent', 'La sécheresse et la chaleur (risque d’incendies)', 'Des pluies de mousson quotidiennes', 'Le jour polaire de 24 h'],
        correctIndex: 1,
        explanation: 'L’été méditerranéen est chaud et sec.'
      },
      {
        question: 'Quel type de climat tempéré offre des hivers doux, des étés frais et des pluies réparties toute l’année ?',
        options: ['Océanique', 'Continental extrême', 'Polaire', 'Désertique'],
        correctIndex: 0,
        explanation: 'La façade océanique bénéficie des vents d’ouest humides venus de l’océan.'
      }
    ],
    lexicon: [
      { term: 'Tchernoziom', definition: 'Sol noir très fertile des prairies continentales tempérées.' },
      { term: 'Maquis / Garrigue', definition: 'Formations végétales arbustives méditerranéennes adaptées à la sécheresse estivale.' },
      { term: 'Taïga', definition: 'Immense forêt boréale de conifères au nord de la zone tempérée continentale.' },
      { term: 'Zone tempérée', definition: 'Zone comprise entre les tropiques et les cercles polaires, à 4 saisons marquées.' }
    ]
  },
  {
    id: '2nde-geo-19-regions-polaires',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'Les régions polaires',
    subtitle: 'Arctique (océan gelé, toundra, peuples inuits) et Antarctique (continent de glace) : enjeux climatiques et géopolitiques.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Distinguer les deux pôles géographiquement (Arctique = océan entouré de terres ; Antarctique = continent entouré d’océans)',
      'Décrire les contraintes extrêmes (froid, nuit polaire, pergélisol, banquise) et la végétation de toundra',
      'Analyser les enjeux actuels liés au réchauffement climatique (fonte, nouvelles routes maritimes, ressources)'
    ],
    memo: [
      'Arctique (pôle Nord) : océan gelé (banquise) entouré par Amérique du Nord, Europe et Sibérie ; habité (Inuits, Sâmes).',
      'Antarctique (pôle Sud) : continent glacé (~14 M km², inlandsis jusqu’à 4 000 m d’épaisseur) ; sans population permanente (bases scientifiques, Traité de 1959).',
      'Végétation : toundra (mousses, lichens, bouleaux nains) sur pergélisol (sol gelé en permanence).'
    ],
    sections: [
      {
        title: '1. Arctique et Antarctique : deux pôles opposés',
        body: [
          'Situées au-delà des cercles polaires (66°33\' N et S), les régions polaires connaissent un hiver long et glacial (nuit polaire) et un bref été frais (jour polaire / « soleil de minuit »). Les précipitations y sont très faibles (déserts froids).',
          'Mais leur géographie diffère totalement : l’Arctique est un océan recouvert d’une banquise de mer de quelques mètres d’épaisseur, bordé par les toundras d’Eurasie et d’Amérique où vivent des peuples autochtones (Inuits, Sâmes, Nenets). L’Antarctique est un immense continent recouvert d’un inlandsis (calotte de glace continentale épaisse de 2 à 4 km) protégé par le Traité de l’Antarctique (1959) qui le réserve à la recherche scientifique pacifique.'
        ],
        table: {
          headers: ['Critère', 'Arctique (Nord)', 'Antarctique (Sud)'],
          rows: [
            ['Nature géographique', 'Océan gelé (banquise) entouré de terres', 'Continent montagneux recouvert d’un inlandsis'],
            ['Peuplement', 'Populations autochtones (Inuits, Sâmes) + villes minières', 'Aucune population permanente (chercheurs seulement)'],
            ['Statut juridique', 'Espaces maritimes + souverainetés des États riverains', 'Continent international dédié à la science (Traité de 1959)']
          ]
        }
      },
      {
        title: '2. Toundra, pergélisol et adaptation',
        body: [
          'En bordure de l’Arctique, le sous-sol reste gelé en permanence (pergélisol ou permafrost) : seuls quelques décimètres dégelent en été, portant la toundra (mousses, lichens, arbustes nains) et une faune adaptée (rennes/caribous, ours polaires, renards arctiques ; manchots en Antarctique).'
        ]
      },
      {
        title: '3. Enjeux contemporains du réchauffement climatique',
        body: [
          'Les pôles se réchauffent deux à quatre fois plus vite que la moyenne mondiale. La fonte de l’inlandsis (Antarctique, Groenland) fait monter le niveau des océans (menaçant les côtes basses comme Saint-Louis). En Arctique, le recul de la banquise ouvre de nouvelles routes maritimes (Passage du Nord-Est) et attise les convoitises pour le pétrole, le gaz et les minerais, tandis que le dégel du pergélisol libère du méthane.'
        ],
        callout: {
          type: 'warning',
          title: 'Banquise vs Inlandsis et montée des eaux',
          text: 'La fonte de la banquise (glace déjà flottante sur l’océan) ne fait presque pas monter le niveau marin, contrairement à la fonte des inlandsis posés sur les continents (Groenland et Antarctique) !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-19-1',
        title: 'Exercice 1 : Arctique vs Antarctique',
        prompt: 'Citez deux différences géographiques ou humaines majeures entre l’Arctique et l’Antarctique.',
        solution: '1) L’Arctique est un océan gelé entouré de continents ; l’Antarctique est un continent couvert d’un inlandsis entouré d’océans. 2) L’Arctique est peuplé (Inuits, Sâmes), alors que l’Antarctique n’accueille que des missions scientifiques.'
      },
      {
        id: 'ex-2nde-geo-19-2',
        title: 'Exercice 2 : Le pergélisol',
        prompt: 'Qu’est-ce que le pergélisol et pourquoi son dégel inquiète-t-il les climatologues ?',
        solution: 'C’est un sol gelé en permanence sur de grandes profondeurs. En dégelant, il fragilise les routes/bâtiments et libère du méthane et du CO2 piégés, accélérant le réchauffement.'
      },
      {
        id: 'ex-2nde-geo-19-3',
        title: 'Exercice 3 : Lien avec le Sénégal',
        prompt: 'Pourquoi la fonte de la calotte glaciaire du Groenland et de l’Antarctique concerne-t-elle directement des villes sénégalaises comme Saint-Louis ou Rufisque ?',
        solution: 'Parce que cette eau continentale ajoutée aux océans élève le niveau marin mondial, accentuant l’érosion et les submersions côtières au Sénégal.'
      }
    ],
    quiz: [
      {
        question: 'Qu’est-ce que l’Antarctique ?',
        options: ['Un océan gelé sans terre', 'Un continent recouvert d’une épaisse calotte glaciaire (inlandsis)', 'Une île tropicale', 'Une forêt boréale'],
        correctIndex: 1,
        explanation: 'L’Antarctique est un continent de ~14 M km² recouvert par un inlandsis.'
      },
      {
        question: 'Comment appelle-t-on le sol gelé en permanence des régions subpolaires ?',
        options: ['Le tchernoziom', 'Le pergélisol (permafrost)', 'La latérite', 'Le reg'],
        correctIndex: 1,
        explanation: 'Le pergélisol reste gelé toute l’année en profondeur.'
      },
      {
        question: 'Quelle formation végétale rase (mousses, lichens) pousse sur les marges arctiques ?',
        options: ['La toundra', 'La mangrove', 'La savane arborée', 'La garrigue'],
        correctIndex: 0,
        explanation: 'La toundra succède à la taïga au-delà de la limite des arbres.'
      },
      {
        question: 'La fonte de quelle masse de glace fait directement monter le niveau des océans ?',
        options: ['La banquise flottante seule', 'Les inlandsis et glaciers continentaux (Groenland, Antarctique)', 'Les glaçons dans un verre', 'La rosée du matin'],
        correctIndex: 1,
        explanation: 'L’eau stockée sur les continents rejoint les océans et élève leur niveau.'
      }
    ],
    lexicon: [
      { term: 'Banquise', definition: 'Couche de glace formée par le gel de l’eau de mer en surface (quelques mètres).' },
      { term: 'Inlandsis', definition: 'Immense calotte glaciaire recouvrant un continent (Groenland, Antarctique).' },
      { term: 'Pergélisol', definition: 'Sol gelé en permanence dans les régions froides.' },
      { term: 'Toundra', definition: 'Formation végétale basse (mousses, lichens, herbacées) des régions subpolaires.' }
    ]
  },
  {
    id: '2nde-geo-20-originalite-montagnes-littoraux',
    classId: 'seconde',
    subjectId: 'geographie',
    series: 'Tronc commun',
    title: 'L’originalité des montagnes et des littoraux',
    subtitle: 'Milieux azonaux : étagement climatique et végétal en montagne ; attractivité, fragilité et aménagement des littoraux.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer pourquoi montagnes et littoraux sont des milieux « azonaux » échappant en partie à la latitude',
      'Décrire l’étagement bioclimatique en montagne (y compris en montagne tropicale comme le Kilimandjaro)',
      'Analyser la « littoralisation » du peuplement mondial, ses atouts (ports, pêche, tourisme) et ses vulnérabilités'
    ],
    memo: [
      'Milieux azonaux : modifiés localement par l’altitude (montagnes) ou la proximité de la mer (littoraux) quelle que soit la latitude.',
      'Montagne : étagement de la végétation et des activités humaines (ex. Kilimandjaro : savane -> forêt -> prairie alpine -> glaces éternelles sous l’équateur !).',
      'Littoraux : forte concentration humaine (« littoralisation » : ports, métropoles, pêche, tourisme) mais risques d’érosion, tempêtes et conflits d’usage.'
    ],
    sections: [
      {
        title: '1. Les montagnes : l’étagement en altitude',
        body: [
          'Quelle que soit la zone climatique, l’altitude abaisse la température (~0,6 °C / 100 m) et augmente l’exposition au vent et aux pluies. On observe ainsi un étagement spectaculaire des climats, de la végétation et des cultures : au pied du Kilimandjaro (Tanzanie, près de l’équateur), on passe de la savane sèche aux cultures de bananiers/caféiers, puis à la forêt de montagne, aux landes alpines et enfin aux neiges éternelles à 5 895 m !',
          'Les montagnes jouent le rôle de « châteaux d’eau » alimentant les grands fleuves (Fouta-Djalon pour le Sénégal, la Gambie et le Niger ; Himalaya pour l’Asie) et fournissent hydroélectricité, bois et tourisme, malgré les contraintes de pente, d’avalanches et d’enclavement.'
        ],
        table: {
          headers: ['Milieu azonal', 'Originalité physique', 'Atouts & Vulnérabilités'],
          rows: [
            ['Montagnes', 'Étagement thermique/végétal, contraste adret/ubac', 'Châteaux d’eau (Fouta-Djalon), hydroélectricité / Pentes, enclavement, glissements'],
            ['Littoraux', 'Interface terre-mer, brises, marées, courants', 'Ports, commerce, pêche, tourisme / Érosion côtière, submersions, pollutions']
          ]
        }
      },
      {
        title: '2. Les littoraux : interface attractive et convoitée',
        body: [
          'Aujourd’hui, plus de la moitié de l’humanité vit à moins de 100 km des côtes : c’est la littoralisation (Dakar, Abidjan, Lagos, Tokyo, New York). Les littoraux concentrent les grands ports du commerce mondial, les zones industrielles, la pêche, l’aquaculture et le tourisme balnéaire (Petite Côte sénégalaise).'
        ]
      },
      {
        title: '3. Fragilité et gestion intégrée des côtes',
        body: [
          'Cette concentration engendre des conflits d’usage (pêcheurs artisanaux vs complexes hôteliers ou industries) et aggrave les risques : érosion côtière (Rufisque, Saint-Louis), pollutions marines et vulnérabilité accrue aux tempêtes et à la montée des océans. D’où la nécessité d’une gestion intégrée des zones côtières (GIZC).'
        ],
        callout: {
          type: 'info',
          title: 'Le Fouta-Djalon, château d’eau de l’Afrique de l’Ouest',
          text: 'Bien que d’altitude modérée (~1 500 m), le massif du Fouta-Djalon en Guinée reçoit d’abondantes pluies de mousson et donne naissance aux fleuves Sénégal, Gambie et Niger.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-geo-20-1',
        title: 'Exercice 1 : L’étagement au Kilimandjaro',
        prompt: 'Comment expliquez-vous la présence de neiges et glaciers au sommet du Kilimandjaro alors qu’il se situe tout près de l’équateur ?',
        solution: 'En raison de son altitude extrême (5 895 m) : la température baisse d’environ 0,6 °C tous les 100 m, atteignant des valeurs négatives au sommet malgré la latitude équatoriale.'
      },
      {
        id: 'ex-2nde-geo-20-2',
        title: 'Exercice 2 : La littoralisation au Sénégal',
        prompt: 'Montrez par deux exemples que le Sénégal connaît un phénomène marqué de littoralisation.',
        solution: '1) Concentration de la population, des industries et du port autonome dans la presqu’île du Cap-Vert (Dakar). 2) Développement touristique et halieutique le long de la Petite Côte (Mbour, Saly, Joal) et de Saint-Louis.'
      },
      {
        id: 'ex-2nde-geo-20-3',
        title: 'Exercice 3 : Milieu azonal',
        prompt: 'Que signifie l’adjectif « azonal » appliqué aux montagnes et aux littoraux ?',
        solution: 'Cela signifie que leurs caractères climatiques et écologiques échappent en partie aux grandes zones latitudinales habituelles grâce à l’altitude ou à l’influence directe de la mer.'
      }
    ],
    quiz: [
      {
        question: 'Pourquoi trouve-t-on différents étages de végétation sur les flancs d’une haute montagne ?',
        options: ['À cause de la baisse de température et de la variation des pluies avec l’altitude', 'À cause de la longitude uniquement', 'Parce que la Terre s’arrête de tourner', 'À cause des marées'],
        correctIndex: 0,
        explanation: 'L’altitude modifie température, vent et précipitations, créant un étagement bioclimatique.'
      },
      {
        question: 'Quel massif ouest-africain est surnommé le « château d’eau de l’Afrique de l’Ouest » ?',
        options: ['L’Atlas', 'Le Fouta-Djalon', 'Le Kilimandjaro', 'Le Hoggar'],
        correctIndex: 1,
        explanation: 'Les fleuves Sénégal, Gambie et Niger prennent leur source dans le Fouta-Djalon.'
      },
      {
        question: 'Que désigne le terme « littoralisation » ?',
        options: ['L’exode vers les montagnes', 'La concentration croissante des populations et des activités sur les côtes', 'La fonte des glaces polaires', 'La création de déserts'],
        correctIndex: 1,
        explanation: 'La mondialisation maritime renforce l’attractivité démographique et économique des littoraux.'
      },
      {
        question: 'En montagne tempérée, comment appelle-t-on le versant le plus ensoleillé ?',
        options: ['L’ubac', 'L’adret', 'Le graben', 'Le plateau'],
        correctIndex: 1,
        explanation: 'L’adret est le versant exposé au soleil (contrairement à l’ubac, plus ombragé).'
      }
    ],
    lexicon: [
      { term: 'Azonal', definition: 'Milieu dont les caractères échappent à la seule logique des zones de latitude (montagnes, littoraux).' },
      { term: 'Étagement', definition: 'Succession verticale de milieux végétaux et de cultures selon l’altitude.' },
      { term: 'Littoralisation', definition: 'Concentration croissante des hommes, villes et activités économiques sur les côtes.' },
      { term: 'Adret / Ubac', definition: 'Versant ensoleillé (adret) et versant ombragé (ubac) d’une vallée de montagne.' }
    ]
  }
];
