export const LESSONS_1ERE_SVT_PART2 = [
  {
    id: '1ere-svt-16-cartes-topographiques',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 16,
    title: 'Cartes et profils topographiques',
    subtitle: 'Échelle, courbes de niveau, pente et construction de profil',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Utiliser l’échelle d’une carte pour passer des distances réelles aux distances sur carte',
      'Lire les courbes de niveau (équidistance, pente forte/faible, vallées, sommets)',
      'Construire soigneusement un profil topographique selon un trait de coupe AB'
    ],
    memo: ['Plus les courbes de niveau sont serrées, plus la pente est forte. Au franchissement d’un cours d’eau (talweg), les courbes dessinent un V dont la pointe est tournée vers l’AMONT.'],
    sections: [
      {
        title: '1. Échelle et courbes de niveau',
        paragraphs: ['L’échelle E = d / D rapporte une distance sur carte (d) à la distance horizontale réelle sur le terrain (D) dans la même unité : au 1/50 000, 1 cm représente 50 000 cm = 500 m. Les courbes de niveau (isohypses) relient les points d’égale altitude ; l’équidistance est la différence d’altitude constante entre deux courbes voisines.'],
        table: {
          headers: ['Indice sur la carte', 'Interprétation du relief'],
          rows: [
            ['Courbes très rapprochées', 'Pente raide (escarpement)'],
            ['Courbes très espacées', 'Pente douce ou plateau'],
            ['Courbes concentriques avec point coté central élevé', 'Sommet / colline (cuvette si flèches ou altitude décroissante)'],
            ['V des courbes sur un ruisseau', 'La pointe du V indique toujours l’amont (altitude plus élevée)']
          ]
        }
      },
      {
        title: '2. Réalisation du profil topographique',
        paragraphs: ['Sur un axe horizontal à l’échelle de la carte et un axe vertical des altitudes (exagération verticale précisée si nécessaire), on reporte à l’aide d’une bandelette de papier millimétré chaque intersection du trait AB avec les courbes de niveau, puis on relie les points par une courbe lissée.'],
        callouts: [{
          type: 'tip',
          title: 'Calcul de pente (%)',
          body: 'Pente (%) = (Dénivelé ΔH / Distance horizontale D) × 100.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Sur une carte au 1/25 000, deux points A et B sont séparés par 8 cm. Quelle est la distance horizontale réelle ?',
        solution: '8 × 25 000 = 200 000 cm = 2 000 m = 2 km.'
      },
      {
        title: 'Exercice',
        statement: 'L’altitude de A est 120 m, celle de B est 200 m et la distance horizontale entre A et B est 1 000 m. Calculez la pente moyenne en %.',
        solution: '(80 / 1 000) × 100 = 8 %.'
      },
      {
        title: 'Exercice',
        statement: 'Comment reconnaître sur une carte topographique le sens d’écoulement d’un cours d’eau sans voir de flèche ?',
        solution: 'Les courbes de niveau forment un V dont la pointe montre l’amont ; l’eau coule donc de la pointe du V vers son ouverture (l’aval).'
      },
      {
        title: 'Exercice',
        statement: 'Sur une carte topographique de la presqu’île du Cap-Vert à l’échelle 1/50 000, deux points A et B sont distants de 6 cm. L’altitude de A est de 20 m et celle de B de 80 m. L’équidistance des courbes de niveau est de 10 m.\n1) Calculer la distance réelle AB en km.\n2) Calculer la pente moyenne entre A et B (en %).\n3) Combien de courbes de niveau sépare A de B, et comment reconnaît-on une pente forte sur la carte ?',
        solution: '1) 6 cm × 50 000 = 300 000 cm = 3 km.\n2) Dénivelé = 80 − 20 = 60 m ; pente = 60 / 3 000 = 0,02, soit 2 %.\n3) Entre 20 m et 80 m, les courbes de 30, 40, 50, 60 et 70 m séparent A de B : 5 courbes. Les courbes de niveau sont d’autant plus rapprochées que la pente est forte.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Sur une carte topographique au 1/50 000, 1 cm sur le papier représente sur le terrain :',
        options: ['50 m', '500 m', '5 km', '50 km'],
        correctIndex: 1,
        explanation: '50 000 cm = 500 m.'
      },
      {
        title: 'Exercice',
        statement: 'Des courbes de niveau très resserrées traduisent :',
        options: ['Une plaine plate', 'Une pente très forte', 'Un lac', 'Une erreur d’impression'],
        correctIndex: 1,
        explanation: 'L’altitude varie rapidement sur une courte distance horizontale.'
      },
      {
        title: 'Exercice',
        statement: 'La différence d’altitude constante entre deux courbes de niveau normales successives s’appelle :',
        options: ['L’échelle', 'L’équidistance', 'La déclinaison', 'Le pendage'],
        correctIndex: 1,
        explanation: 'Par exemple, équidistance de 10 m ou 20 m.'
      },
      {
        title: 'Exercice',
        statement: 'Au croisement d’une vallée (talweg), les courbes de niveau forment un V pointant vers :',
        options: ['L’aval', 'L’amont (les hautes altitudes)', 'Le Sud toujours', 'Le Nord toujours'],
        correctIndex: 1,
        explanation: 'Règle du V en fond de vallée.'
      }
    ],
    lexicon: [
      { term: 'Courbe de niveau', definition: 'Ligne imaginaire joignant tous les points situés à une même altitude.' },
      { term: 'Équidistance', definition: 'Écart altitudinal constant séparant deux courbes de niveau consécutives.' }
    ]
  },
  {
    id: '1ere-svt-17-cartes-coupes-geologiques',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 17,
    title: 'Cartes géologiques et coupes géologiques',
    subtitle: 'Structures tabulaire, monoclinale, plissée et faillée',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Lire les symboles d’une carte géologique (couleurs, âges, pendage, failles)',
      'Reconnaître une structure tabulaire, monoclinale, plissée ou faillée',
      'Dessiner une coupe géologique à partir d’un profil topographique'
    ],
    memo: ['Structure tabulaire : limites géologiques parallèles aux courbes de niveau. Structure verticale : limites rectilignes traversant les courbes sans déviation. Pli anticlinal : cœur occupé par les couches les plus anciennes.'],
    sections: [
      {
        title: '1. Reconnaître les structures sur une carte géologique',
        paragraphs: ['Une carte géologique superpose aux courbes de niveau les affleurements des roches (couleurs et notations d’âge : Crétacé, Éocène, Quaternaire...).'],
        table: {
          headers: ['Structure géologique', 'Signature sur la carte'],
          rows: [
            ['Tabulaire (couches horizontales)', 'Contours géologiques strictement parallèles aux courbes de niveau'],
            ['Verticale (pendage 90°)', 'Limites parfaitement rectilignes indépendantes du relief'],
            ['Monoclinale (couches inclinées)', 'Les contours forment un V dans les vallées, pointant dans le sens du pendage'],
            ['Plissée (anticlinal / synclinal)', 'Bandes symétriques répétées de part et d’autre d’un axe'],
            ['Faillée', 'Trait noir épais décalant brutalement les couches']
          ]
        }
      },
      {
        title: '2. Anticlinal vs Synclinal et Faille normale vs inverse',
        paragraphs: ['Après érosion, un anticlinal (pli convexe vers le haut) montre les terrains les PLUS ANCIENS au cœur, tandis qu’un synclinal montre les terrains les PLUS RÉCENTS au centre. Une faille normale résulte d’une extension (toit descendu) ; une faille inverse d’une compression (toit monté).'],
        callouts: [{
          type: 'tip',
          title: 'Mémo Anticlinal / Ancien',
          body: 'Anticlinal = Ancien au centre ; Synclinal = récent (jeune) au centre.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Sur une carte géologique, les limites entre calcaire et marne suivent exactement les courbes de niveau. Quelle est la disposition des couches ?',
        solution: 'Structure tabulaire (couches horizontales).'
      },
      {
        title: 'Exercice',
        statement: 'Un pli érodé présente au centre du Crétacé entouré symétriquement d’Éocène puis d’Oligocène. S’agit-il d’un anticlinal ou d’un synclinal ?',
        solution: 'Le Crétacé est le plus ancien et occupe le cœur : c’est un anticlinal.'
      },
      {
        title: 'Exercice',
        statement: 'Quel type de contrainte tectonique provoque une faille inverse ?',
        solution: 'Une contrainte compressive (raccourcissement horizontal).'
      },
      {
        title: 'Exercice',
        statement: 'On étudie le log simplifié d’un forage réalisé près de Bargny, où l’on exploite du calcaire pour fabriquer du ciment. Il traverse de haut en bas : sable (0 à 12 m), calcaire (12 à 47 m), marnes (47 à 60 m), argiles (60 à 90 m). Les couches sont horizontales et non perturbées.\n1) Calculer l’épaisseur du calcaire et de l’ensemble sédimentaire traversé.\n2) Quelle est la couche la plus ancienne ? Justifier par un principe de stratigraphie.\n3) Décrire la coupe géologique simplifiée.',
        solution: '1) Calcaire : 47 − 12 = 35 m. Ensemble traversé : 90 m.\n2) Les argiles (60 à 90 m) sont les plus anciennes : d’après le principe de superposition, dans des couches non déformées, la couche la plus profonde est la plus ancienne.\n3) De haut en bas : sable de 12 m, calcaire de 35 m, marnes de 13 m, argiles de 30 m, toutes parallèles à la surface (couches horizontales).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Si les limites des couches géologiques sont parallèles aux courbes de niveau, la structure est :',
        options: ['Plissée', 'Tabulaire (horizontale)', 'Verticale', 'Faillée'],
        correctIndex: 1,
        explanation: 'Chaque limite de couche reste à une altitude constante.'
      },
      {
        title: 'Exercice',
        statement: 'Au cœur d’un pli synclinal érodé affleurent toujours les couches :',
        options: ['Les plus anciennes', 'Les plus récentes', 'Magmatiques uniquement', 'Métamorphiques uniquement'],
        correctIndex: 1,
        explanation: 'Le creux du synclinal préserve les dépôts les plus jeunes.'
      },
      {
        title: 'Exercice',
        statement: 'Une faille normale traduit un régime tectonique en :',
        options: ['Compression', 'Extension (distension)', 'Cisaillement pur', 'Érosion glaciaire'],
        correctIndex: 1,
        explanation: 'L’étirement fait glisser le compartiment supérieur vers le bas.'
      },
      {
        title: 'Exercice',
        statement: 'L’angle que fait une couche sédimentaire inclinée avec le plan horizontal s’appelle :',
        options: ['L’équidistance', 'Le pendage', 'La diagenèse', 'L’azimut'],
        correctIndex: 1,
        explanation: 'Le pendage varie de 0° (horizontal) à 90° (vertical).'
      }
    ],
    lexicon: [
      { term: 'Pendage', definition: 'Angle d’inclinaison d’une couche géologique ou d’une faille par rapport à l’horizontale.' },
      { term: 'Affleurement', definition: 'Zone où une roche du sous-sol est directement visible à la surface du sol.' }
    ]
  },
  {
    id: '1ere-svt-18-geologie-senegal',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 18,
    title: 'Aperçu général de la géologie du Sénégal',
    subtitle: 'Bassin sédimentaire sénégalo-mauritanien et socle précambrien du Sénégal oriental',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Distinguer les deux grands ensembles géologiques du Sénégal',
      'Localiser le bassin sédimentaire (Secondaire-Tertiaire-Quaternaire) et le socle (Kédougou-Kéniéba)',
      'Situer les manifestations volcaniques de la presqu’île du Cap-Vert (Mamelles, Gorée)'
    ],
    memo: ['La géologie du Sénégal oppose deux grands domaines : à l’Ouest et au Centre (~85 % du pays), le bassin sédimentaire sénégalo-mauritanien ; au Sud-Est (Kédougou), le socle précambrien ancien et métamorphique, riche en or et fer.'],
    sections: [
      {
        title: '1. Deux grands ensembles géologiques contrastés',
        paragraphs: ['Le sous-sol sénégalais reflète une longue histoire allant du Précambrien (> 2 milliards d’années) au Quaternaire.'],
        table: {
          headers: ['Ensemble géologique', 'Localisation et âge', 'Roches et ressources principales'],
          rows: [
            ['Bassin sédimentaire sénégalo-mauritanien', 'Ouest, Centre, Nord et Casamance (~85 % du territoire) ; Secondaire à Quaternaire', 'Calcaires, marnes, grès, sables, argiles ; phosphates (Taïba, Matam), pétrole/gaz offshore, nappes aquifères (Maestrichtien)'],
            ['Socle ancien (boutonnière de Kédougou-Kéniéba) & Mauritanides', 'Sud-Est (Kédougou, Bakel) ; Précambrien et Paléozoïque', 'Granites, schistes, quartzites, gneiss ; or (Sabodala), fer (Falémé), marbre'],
            ['Volcanisme du Cap-Vert', 'Dakar (Mamelles, île de Gorée, Madeleine) ; Miocène et Quaternaire', 'Basaltes et dolérites']
          ]
        }
      },
      {
        title: '2. Le volcanisme récent de Dakar',
        paragraphs: ['La presqu’île du Cap-Vert porte les traces de deux phases volcaniques : un volcanisme tertiaire (Miocène, ex. île de Gorée, cap Manuel à prismes basaltiques) et un volcanisme quaternaire (~1 million d’années) formant le cône des Mamelles.'],
        callouts: [{
          type: 'note',
          title: 'Nappe du Maestrichtien',
          body: 'Les grès sableux profonds du Maestrichtien (Crétacé supérieur) forment le plus grand réservoir d’eau souterraine du bassin sédimentaire sénégalais.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quel ensemble géologique occupe la plus grande superficie du Sénégal ?',
        solution: 'Le bassin sédimentaire sénégalo-mauritanien (environ 85 % du territoire, à l’Ouest et au Centre).'
      },
      {
        title: 'Exercice',
        statement: 'Dans quelle région du Sénégal affleure le socle précambrien riche en minerais métalliques (or, fer) ?',
        solution: 'Au Sénégal oriental (boutonnière de Kédougou-Kéniéba).'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux sites volcaniques visibles dans la région de Dakar.',
        solution: 'Les Mamelles (volcanisme quaternaire) et l’île de Gorée ou le Cap Manuel (orgues basaltiques tertiaires).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Environ quelle part du territoire sénégalais est occupée par le bassin sédimentaire ?',
        options: ['15 %', '50 %', '85 %', '100 %'],
        correctIndex: 2,
        explanation: 'Seule la bordure sud-est appartient au socle ancien et aux Mauritanides.'
      },
      {
        title: 'Exercice',
        statement: 'Les collines des Mamelles à Dakar sont constituées de :',
        options: ['Calcaires marins', 'Basaltes d’origine volcanique', 'Granites précambriens', 'Gneiss'],
        correctIndex: 1,
        explanation: 'Ce sont les vestiges d’un appareil volcanique quaternaire.'
      },
      {
        title: 'Exercice',
        statement: 'Où exploite-t-on principalement l’or au Sénégal ?',
        options: ['Dans les Niayes', 'Dans le socle birrimien de Kédougou (Sabodala)', 'À Saint-Louis', 'Sur l’île de Gorée'],
        correctIndex: 1,
        explanation: 'Les roches métamorphiques et granitiques du Birrimien renferment les gisements aurifères.'
      },
      {
        title: 'Exercice',
        statement: 'La grande nappe aquifère profonde exploitée par les forages du bassin sénégalais est logée dans :',
        options: ['Les basaltes des Mamelles', 'Les sables et grès du Maestrichtien', 'Les gneiss du socle', 'La cuirasse latéritique'],
        correctIndex: 1,
        explanation: 'Le Maestrichtien constitue un aquifère captif majeur.'
      }
    ],
    lexicon: [
      { term: 'Bassin sédimentaire', definition: 'Vaste dépression de l’écorce terrestre où se sont accumulées d’épaisses couches de sédiments marins ou continentaux.' },
      { term: 'Socle', definition: 'Ensemble ancien de roches magmatiques et métamorphiques formant le soubassement d’un continent.' }
    ]
  },
  {
    id: '1ere-svt-19-roches-sedimentaires',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 19,
    title: 'Les roches sédimentaires',
    subtitle: 'Érosion, transport, dépôt, diagenèse et classification',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Décrire les 4 étapes de formation d’une roche sédimentaire',
      'Expliquer la diagenèse (compaction et cimentation)',
      'Classer les roches détritiques, chimiques et biochimiques (tests de reconnaissance)'
    ],
    memo: ['Formation des roches sédimentaires : Altération/Érosion → Transport (eau, vent, gravité) → Sédimentation (dépôt en strates) → Diagenèse (compaction + cimentation). Les roches calcaires font effervescence à l’acide HCl à froid.'],
    sections: [
      {
        title: '1. De la roche mère au sédiment consolidé',
        paragraphs: ['Les roches de surface subissent l’altération chimique (hydrolyse, dissolution) et mécanique (érosion), produisant particules et ions transportés vers les bassins (lacs, fleuves, océans). Sous l’effet du poids des dépôts sus-jacents, la diagenèse expulse l’eau (compaction) et soude les grains par un ciment minéral (cimentation) : le sable devient grès, la vase calcaire devient calcaire.'],
        table: {
          headers: ['Origine', 'Exemples meubles → consolidés', 'Critère d’identification'],
          rows: [
            ['Détritique (débris)', 'Sable → Grès ; Argile → Argilite ; Galets → Conglomérat', 'Rayent le verre si riches en quartz (grès) ; font pâte avec l’eau (argile)'],
            ['Chimique (précipitation)', 'Sel gemme (halite), gypse, silex', 'Goût salé / soluble (halite) ; rayé à l’ongle (gypse)'],
            ['Biochimique / Biologique', 'Calcaires coquilliers, craie, phosphates, charbon, pétrole', 'Effervescence vive à HCl dilué (calcaire) ; présence fréquente de fossiles']
          ]
        }
      },
      {
        title: '2. Intérêt des roches sédimentaires',
        paragraphs: ['Couvrant plus de 75 % des continents en surface, elles renferment les fossiles (archives de la vie), les aquifères et les ressources énergétiques et minières (pétrole, gaz, charbon, phosphates de Taïba).'],
        callouts: [{
          type: 'tip',
          title: 'Test à l’acide chlorhydrique (HCl)',
          body: 'CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂↑ : toute roche contenant du carbonate de calcium (calcaire, marne) fait effervescence à froid avec HCl.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quelles sont les deux transformations principales de la diagenèse ?',
        solution: 'La compaction (réduction des vides et expulsion de l’eau sous la pression) et la cimentation (précipitation d’un liant minéral entre les grains).'
      },
      {
        title: 'Exercice',
        statement: 'Comment distinguer au laboratoire un échantillon de grès quartzeux d’un calcaire ?',
        solution: 'Le grès raye le verre et ne fait pas effervescence à HCl ; le calcaire ne raye pas le verre et fait effervescence vive à froid avec HCl.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi les roches sédimentaires sont-elles les seules à contenir abondamment des fossiles ?',
        solution: 'Parce qu’elles se forment en surface à basse température et pression, préservant coquilles et squelettes enfouis dans les strates.'
      },
      {
        title: 'Exercice',
        statement: 'Un élève prélève un morceau de roche blanchâtre dans une carrière près de Rufisque. Il verse dessus de l’acide chlorhydrique dilué : une vive effervescence se produit et le gaz trouble l’eau de chaux. La roche contient des fragments de coquilles. L’équation est : CaCO₃ + 2 H⁺ → Ca²⁺ + CO₂ + H₂O. On donne M(CaCO₃) = 100 g/mol et un volume molaire de 24 L/mol.\n1) Identifier le gaz et la nature de la roche.\n2) Calculer le volume de gaz libéré par 10 g de calcaire pur.\n3) Décrire comment une telle roche se forme en milieu marin.',
        solution: '1) Le gaz est le dioxyde de carbone (il trouble l’eau de chaux) : la roche est un calcaire, roche sédimentaire riche en carbonate de calcium.\n2) 10 g = 0,1 mol de CaCO₃, qui libère 0,1 mol de CO₂, soit 2,4 L.\n3) Des organismes marins (coquilles, coraux) meurent, leurs débris s’accumulent au fond, se tassent et sont cimentés (diagenèse) : les sédiments deviennent une roche calcaire contenant des fossiles.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Le processus transformant un sédiment meuble (sable) en roche cohérente (grès) s’appelle :',
        options: ['Le métamorphisme', 'La diagenèse', 'Le volcanisme', 'L’anatexie'],
        correctIndex: 1,
        explanation: 'La diagenèse regroupe compaction et cimentation.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle roche fait effervescence à froid au contact de l’acide chlorhydrique dilué ?',
        options: ['Le granite', 'Le basalte', 'Le calcaire', 'Le grès siliceux pur'],
        correctIndex: 2,
        explanation: 'Le carbonate de calcium CaCO₃ dégage du CO₂ avec HCl.'
      },
      {
        title: 'Exercice',
        statement: 'Le grès est une roche sédimentaire d’origine :',
        options: ['Détritique', 'Volcanique', 'Plutonique', 'Métamorphique'],
        correctIndex: 0,
        explanation: 'Il résulte de la cimentation de grains de sable issus de l’érosion.'
      },
      {
        title: 'Exercice',
        statement: 'La propriété de l’argile sèche qui happe à la langue et forme une pâte malléable avec l’eau est :',
        options: ['La plasticité', 'La fusibilité', 'Le magnétisme', 'La radioactivité'],
        correctIndex: 0,
        explanation: 'Les argiles sont des phyllosilicates hydratés très plastiques.'
      }
    ],
    lexicon: [
      { term: 'Diagenèse', definition: 'Ensemble des processus physiques et chimiques transformant un sédiment meuble en roche sédimentaire solide.' },
      { term: 'Strate', definition: 'Couche sédimentaire homogène déposée lors d’un même épisode.' }
    ]
  },
  {
    id: '1ere-svt-20-roches-magmatiques',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 20,
    title: 'Les roches magmatiques : plutoniques et volcaniques',
    subtitle: 'Vitesse de refroidissement, textures grenue et microlithique (granite vs basalte)',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Relier la texture d’une roche magmatique à sa vitesse de refroidissement',
      'Comparer le granite (plutonique, grenu) et le basalte (volcanique, microlithique)',
      'Distinguer dynamismes volcaniques effusif et explosif'
    ],
    memo: ['Refroidissement lent en profondeur → roche plutonique entièrement cristallisée à texture grenue (granite). Refroidissement rapide en surface → roche volcanique à texture microlithique ou vitreuse (basalte).'],
    sections: [
      {
        title: '1. Texture et conditions de refroidissement',
        paragraphs: ['Un magma est une roche fondue riche en silicates et gaz. Sa vitesse de refroidissement contrôle la taille des cristaux.'],
        table: {
          headers: ['Critère', 'Granite (plutonique)', 'Basalte (volcanique)'],
          rows: [
            ['Lieu & vitesse de refroidissement', 'En profondeur (pluton), très lent', 'En surface (coulée), rapide en plusieurs étapes'],
            ['Texture', 'Grenue (100 % grands cristaux jointifs visibles à l’œil nu)', 'Microlithique (phénocristaux + baguettes microlithes + verre non cristallisé)'],
            ['Minéraux principaux', 'Quartz (gris vitreux), feldspaths (blanc/rose), micas (noir/blanc)', 'Olivine (vert), pyroxènes, plagioclases, verre noir'],
            ['Couleur & densité', 'Claire (roche acide riche en SiO₂), d ≈ 2,7', 'Sombre/noire (roche basique pauvre en SiO₂), d ≈ 3,0']
          ]
        }
      },
      {
        title: '2. Volcanisme effusif vs explosif',
        paragraphs: ['Un magma fluide pauvre en silice et en gaz donne des éruptions effusives calmes avec coulées de basalte (ex. Hawaï, Mamelles). Un magma visqueux riche en silice et en gaz piège la pression et engendre des éruptions explosives (nuées ardentes, cendres, andésite/rhyolite).'],
        callouts: [{
          type: 'tip',
          title: 'Règle de cristallisation',
          body: 'Plus le refroidissement est lent, plus les cristaux ont le temps de grandir. Un refroidissement brutal (trempe) donne du verre volcanique (obsidienne) sans cristaux.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Comment expliquez-vous la présence simultanée de gros cristaux d’olivine, de microlithes et de verre dans un basalte ?',
        solution: 'Refroidissement en 3 temps : lent en chambre magmatique (phénocristaux), moyen lors de la remontée (microlithes), puis très rapide à l’air libre (verre).'
      },
      {
        title: 'Exercice',
        statement: 'Donnez les trois minéraux constitutifs essentiels du granite.',
        solution: 'Quartz, feldspaths (orthose/plagioclases) et micas (biotite noire ou muscovite blanche).'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi les volcans à magma très riche en silice sont-ils les plus dangereux ?',
        solution: 'La silice rend le magma visqueux : les gaz s’accumulent sous pression et provoquent des explosions violentes et des nuées ardentes.'
      },
      {
        title: 'Exercice',
        statement: 'Deux échantillons sont étudiés. L’échantillon A, noir, provient des roches volcaniques de la presqu’île du Cap-Vert (Mamelles) : il présente des cristaux microscopiques et du verre. L’échantillon B, clair, provient du socle de la région de Kédougou : il est formé de cristaux visibles à l’œil nu, jointifs, de quartz, de feldspath et de mica.\n1) Donner la structure de chaque roche (microlitique ou grenue).\n2) Déduire où et comment chaque roche s’est refroidie.\n3) Citer le nom d’une roche possible pour chaque échantillon.',
        solution: '1) A : structure microlitique (microlites dans un verre) ; B : structure grenue.\n2) A : refroidissement rapide, en surface (coulée de lave). B : refroidissement lent en profondeur, ce qui laisse le temps aux gros cristaux de se former (roche plutonique).\n3) A : basalte (roche volcanique). B : granite (roche plutonique).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La texture du granite est qualifiée de :',
        options: ['Vitreuse', 'Microlithique', 'Grenue', 'Foliée'],
        correctIndex: 2,
        explanation: 'Tous les minéraux sont bien cristallisés et visibles à l’œil nu.'
      },
      {
        title: 'Exercice',
        statement: 'La présence de verre amorphe dans une roche magmatique indique :',
        options: [
          'Un refroidissement extrêmement lent en profondeur',
          'Un refroidissement très rapide en surface',
          'Une origine sédimentaire',
          'Un métamorphisme de haute pression'
        ],
        correctIndex: 1,
        explanation: 'Les atomes n’ont pas eu le temps de s’organiser en réseau cristallin.'
      },
      {
        title: 'Exercice',
        statement: 'Quel minéral est caractéristique du basalte (souvent en grains verts) mais absent du granite ?',
        options: ['Le quartz', 'L’olivine', 'La calcite', 'Le gypse'],
        correctIndex: 1,
        explanation: 'Le basalte est une roche basique riche en fer et magnésium (olivine, pyroxène), sans quartz libre.'
      },
      {
        title: 'Exercice',
        statement: 'Le granite et la rhyolite ont la même composition chimique mais diffèrent par :',
        options: [
          'Leur texture (grenue vs microlithique/vitreuse) due au mode de refroidissement',
          'Leur âge toujours identique',
          'La présence de fossiles',
          'L’absence de silice'
        ],
        correctIndex: 0,
        explanation: 'Granite = équivalent plutonique de la rhyolite volcanique.'
      }
    ],
    lexicon: [
      { term: 'Texture grenue', definition: 'Texture d’une roche entièrement formée de cristaux jointifs visibles à l’œil nu.' },
      { term: 'Texture microlithique', definition: 'Texture volcanique associant phénocristaux, microcristaux (microlithes) et verre.' }
    ]
  },
  {
    id: '1ere-svt-21-roches-metamorphiques',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 21,
    title: 'Les roches métamorphiques',
    subtitle: 'Facteurs P et T, métamorphisme de contact et métamorphisme général',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir le métamorphisme comme une transformation à l’état solide sous l’effet de T et P',
      'Distinguer métamorphisme de contact (thermique) et métamorphisme général (régional)',
      'Reconnaître la schistosité et la foliation (ardoise, micaschiste, gneiss, marbre)'
    ],
    memo: ['Le métamorphisme transforme minéralogiquement et structuralement une roche préexistante à L’ÉTAT SOLIDE (sans fusion totale) sous l’effet de l’augmentation de température (T) et/ou de pression (P).'],
    sections: [
      {
        title: '1. Facteurs et types de métamorphisme',
        paragraphs: ['Lorsque T et P augmentent (enfouissement, collision de plaques, intrusion magmatique), les minéraux initiaux deviennent instables et recristallisent à l’état solide. Si le seuil de fusion est dépassé, on passe au magmatisme (anatexie).'],
        table: {
          headers: ['Type de métamorphisme', 'Facteur dominant', 'Contexte et roches obtenues'],
          rows: [
            ['Métamorphisme de contact', 'Température (T) élevée', 'Auréole autour d’une intrusion granitique : calcaire → marbre ; argile → cornéenne'],
            ['Métamorphisme général (régional)', 'Pression (P) + Température (T)', 'Chaînes de montagnes : argile → schiste → micaschiste → gneiss'],
            ['Métamorphisme haute pression (HP-BT)', 'Pression très élevée', 'Zones de subduction : basalte/gabbro → schiste bleu → éclogite']
          ]
        }
      },
      {
        title: '2. Schistosité vs Foliation',
        paragraphs: ['Sous l’effet de contraintes orientées, les minéraux plats (micas) s’alignent perpendiculairement à la pression maximale : la roche se débite en feuillets (schistosité). À plus haute température, les minéraux clairs (quartz, feldspath) et sombres (biotite) se séparent en lits alternés : c’est la foliation caractéristique du gneiss.'],
        callouts: [{
          type: 'warning',
          title: 'Toujours à l’état solide !',
          body: 'Dès qu’il y a fusion complète en magma, on sort du métamorphisme pour entrer dans le magmatisme.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Classez du moins métamorphisé au plus métamorphisé à partir d’une argile : gneiss, schiste, micaschiste.',
        solution: 'Argile → Schiste → Micaschiste → Gneiss.'
      },
      {
        title: 'Exercice',
        statement: 'En quoi le marbre diffère-t-il du calcaire dont il dérive ?',
        solution: 'Tous deux sont constitués de calcite (effervescence à HCl), mais le marbre a recristallisé sous P et T en gros cristaux imbriqués sans fossiles.'
      },
      {
        title: 'Exercice',
        statement: 'Qu’est-ce qui distingue la foliation du gneiss de la simple schistosité d’une ardoise ?',
        solution: 'La foliation montre une alternance de lits clairs (quartz/feldspaths) et de lits sombres (micas) avec recristallisation poussée.'
      },
      {
        title: 'Exercice',
        statement: 'À Kédougou, on observe des roches formées à partir d’argiles sous l’effet de la température et de la pression : schiste (environ 300 °C), micaschiste (environ 500 °C) puis gneiss (environ 700 °C). On suppose que la température augmente de 30 °C par km de profondeur et on néglige la température en surface.\n1) Calculer la profondeur de formation de chaque roche.\n2) Qu’est-ce que le métamorphisme ? Comment le gneiss se distingue-t-il du granite ?\n3) À quoi voit-on que ces roches ont été enfouies puis ramenées à la surface ?',
        solution: '1) Profondeur = température / 30 : schiste 300 / 30 = 10 km ; micaschiste 500 / 30 ≈ 17 km ; gneiss 700 / 30 ≈ 23 km.\n2) Le métamorphisme est la transformation à l’état solide d’une roche sous l’effet de la température et de la pression, sans fusion. Le gneiss est une roche à minéraux orientés en bandes (foliation), alors que le granite est une roche magmatique à cristaux sans orientation.\n3) Ces roches formées en profondeur affleurent à la surface : elles ont été remontées par les mouvements de la croûte puis dégagées par l’érosion.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Une transformation métamorphique s’effectue toujours :',
        options: [
          'À l’état liquide après fusion totale',
          'À l’état solide sous l’effet de la température et/ou de la pression',
          'Uniquement au fond des rivières à 20 °C',
          'Par cimentation de sable'
        ],
        correctIndex: 1,
        explanation: 'Les réactions minéralogiques se font sans fusion totale.'
      },
      {
        title: 'Exercice',
        statement: 'Autour d’un massif granitique chaud qui réchauffe les roches voisines se développe :',
        options: [
          'Un métamorphisme de contact',
          'Une diagenèse',
          'Un volcanisme effusif',
          'Une érosion éolienne'
        ],
        correctIndex: 0,
        explanation: 'La chaleur du pluton crée une auréole de métamorphisme thermique.'
      },
      {
        title: 'Exercice',
        statement: 'La roche métamorphique présentant une alternance de lits clairs et sombres (foliation) est :',
        options: ['Le basalte', 'Le gneiss', 'Le calcaire', 'Le grès'],
        correctIndex: 1,
        explanation: 'Le gneiss résulte d’un métamorphisme régional de haut degré.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle roche sédimentaire donne du marbre par métamorphisme ?',
        options: ['Le calcaire', 'L’argile', 'Le grès', 'Le sel gemme'],
        correctIndex: 0,
        explanation: 'La calcite recristallise en mosaïque.'
      }
    ],
    lexicon: [
      { term: 'Foliation', definition: 'Structure rubanée des roches très métamorphiques (gneiss) montrant l’alternance de lits clairs et sombres.' },
      { term: 'Anatexie', definition: 'Fusion partielle des roches métamorphiques à très haute température donnant naissance à un magma granitique (migmatite).' }
    ]
  },
  {
    id: '1ere-svt-22-cycle-des-roches',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 22,
    title: 'Le cycle des roches',
    subtitle: 'Interconnexions entre magmatisme, sédimentation et métamorphisme',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Représenter et commenter le cycle géologique complet des trois grandes familles de roches',
      'Relier géodynamique externe (érosion/sédimentation) et géodynamique interne (métamorphisme/magmatisme)',
      'Comprendre que la matière crustale est recyclée en permanence'
    ],
    memo: ['Toute roche (magmatique, sédimentaire ou métamorphique) peut être altérée en sédiments (→ roche sédimentaire), enfouie et transformée (→ roche métamorphique) ou fondue (→ magma → roche magmatique).'],
    sections: [
      {
        title: '1. Les grands moteurs du cycle',
        paragraphs: ['Le cycle des roches est animé par deux sources d’énergie : l’énergie solaire (qui commande climat, pluies, vents, érosion et sédimentation en surface) et l’énergie interne de la Terre (chaleur interne et tectonique des plaques, responsables de l’enfouissement, du métamorphisme et de la fusion magmatique).'],
        table: {
          headers: ['Passage', 'Processus géologique responsable'],
          rows: [
            ['Toute roche → Roche sédimentaire', 'Altération, érosion, transport, dépôt, diagenèse'],
            ['Roche sédimentaire ou magmatique → Roche métamorphique', 'Enfouissement / collision (hausse P et T à l’état solide)'],
            ['Roche métamorphique ou autre → Roche magmatique', 'Fusion (anatexie / manteau), remontée et refroidissement du magma']
          ]
        }
      },
      {
        title: '2. Un recyclage non linéaire',
        paragraphs: ['Le cycle n’est pas figé dans un seul sens : un granite peut être directement érodé en sable puis grès, ou directement métamorphisé en orthogneiss sans passer par l’état sédimentaire.'],
        callouts: [{
          type: 'tip',
          title: 'Équilibre des deux géodynamiques',
          body: 'Sans la tectonique interne qui soulève des montagnes, l’érosion finirait par aplanir tous les continents au niveau de la mer.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Retracez un trajet possible permettant à un basalte océanique de devenir un gneiss puis un granite.',
        solution: 'Subduction et enfouissement (métamorphisme → schiste bleu/éclogite/gneiss), puis fusion partielle (anatexie) donnant un magma qui cristallise lentement en granite.'
      },
      {
        title: 'Exercice',
        statement: 'Quelles sont les deux sources d’énergie qui entretiennent le cycle des roches ?',
        solution: 'L’énergie solaire en surface (moteur du cycle de l’eau et de l’érosion) et l’énergie thermique interne du globe (moteur de la tectonique et du magmatisme).'
      },
      {
        title: 'Exercice',
        statement: 'Un calcaire peut-il redevenir directement un sédiment sans devenir d’abord métamorphique ?',
        solution: 'Oui : par dissolution et érosion en surface, ses débris et ions alimentent de nouveaux dépôts sédimentaires.'
      },
      {
        title: 'Exercice',
        statement: 'Le granite du socle de Kédougou s’altère lentement. Les sables obtenus sont transportés par les cours d’eau vers le bassin sédimentaire, s’accumulent puis se transforment en grès. Enfouis plus profondément, les grès deviennent des quartzites. Si la température s’élève trop, la roche fond. On admet que l’érosion enlève 0,05 mm par an.\n1) Nommer chaque transformation (altération, transport, sédimentation, diagenèse, métamorphisme, fusion).\n2) Calculer l’épaisseur érodée en un million d’années.\n3) Pourquoi parle-t-on de cycle des roches ?',
        solution: '1) Granite → sable : altération et érosion, puis transport et sédimentation ; sable → grès : diagenèse ; grès → quartzite : métamorphisme ; quartzite → magma : fusion, puis cristallisation qui redonne une roche magmatique.\n2) 0,05 mm × 10⁶ = 50 000 mm = 50 m.\n3) Une roche peut se transformer en roche d’un autre type, et le magma qui cristallise redonne des roches magmatiques : la matière est recyclée de façon continue.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle énergie anime principalement l’érosion et le transport des sédiments en surface ?',
        options: ['L’énergie nucléaire humaine', 'L’énergie solaire (climat, cycle de l’eau)', 'Le magnétisme des pôles', 'Les marées uniquement'],
        correctIndex: 1,
        explanation: 'Le Soleil évapore l’eau, crée les vents et les pluies responsables de l’érosion.'
      },
      {
        title: 'Exercice',
        statement: 'Par quel processus une roche métamorphique enfouie très profondément donne-t-elle un magma ?',
        options: ['La diagenèse', 'La fusion (anatexie)', 'La compaction', 'L’hydrolyse'],
        correctIndex: 1,
        explanation: 'Au-delà du solidus, la roche fond et entre dans la filière magmatique.'
      },
      {
        title: 'Exercice',
        statement: 'Le passage d’un grès (roche sédimentaire) à un quartzite (roche métamorphique) nécessite :',
        options: [
          'Une augmentation de température et de pression à l’état solide',
          'Une fusion complète dans un volcan',
          'Une dissolution dans l’océan',
          'Un transport éolien'
        ],
        correctIndex: 0,
        explanation: 'Les grains de quartz recristallisent et se soudent à l’état solide.'
      },
      {
        title: 'Exercice',
        statement: 'Le cycle des roches montre que :',
        options: [
          'Les roches ne changent jamais après leur formation',
          'Toutes les roches peuvent se transformer les unes dans les autres à l’échelle des temps géologiques',
          'Seul le granite existe depuis 4,5 milliards d’années',
          'Il n’y a pas de recyclage terrestre'
        ],
        correctIndex: 1,
        explanation: 'La lithosphère est en perpétuelle transformation.'
      }
    ],
    lexicon: [
      { term: 'Géodynamique externe', definition: 'Ensemble des phénomènes agissant à la surface de la Terre (altération, érosion, sédimentation).' },
      { term: 'Géodynamique interne', definition: 'Ensemble des phénomènes liés à la chaleur interne du globe (tectonique, séismes, volcanisme, métamorphisme).' }
    ]
  },
  {
    id: '1ere-svt-23-alteration-sols',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 23,
    title: 'Altération des roches et formation des sols',
    subtitle: 'Pédogenèse, profil d’un sol et cuirasses latéritiques tropicales',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer l’altération mécanique et chimique (hydrolyse) des roches mères',
      'Décrire les horizons d’un sol (O/A, B, C, R)',
      'Comprendre la formation des sols ferrugineux et des cuirasses latéritiques au Sénégal'
    ],
    memo: ['Un sol résulte de l’interaction entre une roche mère (R), le climat, le relief et les êtres vivants (humus). En climat tropical à saisons alternées, l’hydrolyse intense concentre oxydes de fer et d’alumine, formant sols ferrugineux et cuirasses latéritiques.'],
    sections: [
      {
        title: '1. Étapes de la pédogenèse et horizons',
        paragraphs: ['La pédogenèse débute par la fracturation physique de la roche mère (variations thermiques, racines) suivie de l’altération chimique par l’eau (hydrolyse des feldspaths en argiles). La matière organique (litière) est décomposée par la faune et les micro-organismes en humus, qui se mélange aux argiles pour former le complexe argilo-humique retenant eau et sels minéraux.'],
        table: {
          headers: ['Horizon', 'Composition principale'],
          rows: [
            ['Horizon A (et O)', 'Litière végétale + humus sombre + matière minérale (zone cultivée)'],
            ['Horizon B', 'Couche d’accumulation d’argiles, oxydes de fer et sels lessivés depuis A'],
            ['Horizon C', 'Roche mère fragmentée et altérée (arène)'],
            ['Roche mère R', 'Roche saine non altérée en profondeur']
          ]
        }
      },
      {
        title: '2. Sols tropicaux et cuirasses latéritiques',
        paragraphs: ['Sous climat tropical humide ou soudano-sahélien (alternance saison des pluies / saison sèche), la silice est lessivée tandis que les oxydes de fer et d’aluminium s’accumulent (ferrallitisation) : en saison sèche, ces horizons ferrugineux durcissent parfois en une cuirasse latéritique rougeâtre stérile (fréquente au Sénégal oriental et sur certains plateaux), sensible à l’érosion si le couvert végétal disparaît.'],
        callouts: [{
          type: 'warning',
          title: 'Protection des sols',
          body: 'Le déboisement et les feux de brousse exposent l’horizon A au ruissellement et favorisent l’induration des latérites.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quels sont les deux composants essentiels qui forment le complexe argilo-humique fertile ?',
        solution: 'Les argiles minérales (issues de l’altération chimique de la roche mère) et l’humus (issu de la décomposition de la matière organique).'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi les sols latéritiques tropicaux sont-ils de couleur rouge-ocre ?',
        solution: 'En raison de la forte concentration en oxydes et hydroxydes de fer après le lessivage de la silice.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux pratiques agricoles permettant de protéger les sols sénégalais contre l’érosion.',
        solution: 'Le reboisement / haies brise-vent, les cordons pierreux anti-érosifs, l’apport de fumier organique et le maintien d’un couvert végétal.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La science qui étudie la formation et l’évolution des sols s’appelle :',
        options: ['La stratigraphie', 'La pédologie', 'La sismologie', 'La pétrographie'],
        correctIndex: 1,
        explanation: 'La pédogenèse est le processus de formation des sols.'
      },
      {
        title: 'Exercice',
        statement: 'Dans un profil de sol complet, l’horizon le plus riche en humus et en racines est :',
        options: ['L’horizon R', 'L’horizon C', 'L’horizon A', 'Le manteau'],
        correctIndex: 2,
        explanation: 'L’horizon A superficiel mélange matière minérale altérée et humus.'
      },
      {
        title: 'Exercice',
        statement: 'Une cuirasse latéritique se forme surtout dans :',
        options: [
          'Les climats polaires glacés',
          'Les régions tropicales à alternance de saison humide et saison sèche marquée',
          'Les grands fonds océaniques',
          'Les glaciers alpins'
        ],
        correctIndex: 1,
        explanation: 'Le lessivage en hivernage suivi d’évaporation/oxydation en saison sèche durcit les oxydes de fer.'
      },
      {
        title: 'Exercice',
        statement: 'L’hydrolyse des feldspaths d’un granite par l’eau de pluie produit principalement :',
        options: ['Du basalte', 'Des argiles et des ions en solution', 'Du charbon', 'De l’or pur'],
        correctIndex: 1,
        explanation: 'C’est le mécanisme chimique majeur d’altération des silicates.'
      }
    ],
    lexicon: [
      { term: 'Humus', definition: 'Matière organique sombre issue de la décomposition partielle des débris végétaux et animaux dans le sol.' },
      { term: 'Cuirasse latéritique', definition: 'Croûte ferrugineuse très dure formée par induration d’un sol tropical riche en oxydes de fer et d’alumine.' }
    ]
  },
  {
    id: '1ere-svt-24-datation-geologie',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 24,
    title: 'Datation relative et datation absolue en géologie',
    subtitle: 'Principes stratigraphiques, fossiles stratigraphiques et radiochronologie',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Appliquer les principes de la datation relative (superposition, continuité, recoupement, inclusion, identité paléontologique)',
      'Définir un bon fossile stratigraphique',
      'Comprendre le principe de la datation absolue par radioactivité (demi-vie)'
    ],
    memo: ['La datation relative ordonne les événements (plus ancien / plus récent) via 5 principes : superposition, continuité, recoupement (ce qui coupe est plus récent), inclusion et fossiles stratigraphiques. La datation absolue donne un âge chiffré grâce aux isotopes radioactifs.'],
    sections: [
      {
        title: '1. Les cinq principes de la datation relative',
        paragraphs: ['Pour reconstituer la chronologie d’une coupe géologique, on applique méthodiquement ces règles :'],
        table: {
          headers: ['Principe', 'Énoncé'],
          rows: [
            ['Superposition', 'Dans une série non déformée, toute couche est plus récente que celle qu’elle recouvre'],
            ['Continuité', 'Une même couche a le même âge sur toute son étendue latérale'],
            ['Recoupement', 'Toute structure (faille, filon, pli, surface d’érosion) qui en recoupe une autre lui est postérieure (plus récente)'],
            ['Inclusion', 'Tout objet (galet, morceau de roche) inclus dans une roche est plus ancien que cette roche'],
            ['Identité paléontologique', 'Deux strates contenant les mêmes fossiles stratigraphiques ont le même âge']
          ]
        }
      },
      {
        title: '2. Fossiles stratigraphiques et datation absolue',
        paragraphs: ['Un bon fossile stratigraphique (ex. trilobites au Primaire, ammonites au Secondaire) a eu une courte durée d’existence à l’échelle géologique, une large répartition géographique et un grand nombre d’individus. La datation absolue (radiochronologie) mesure le rapport isotope père / isotope fils (ex. Carbone 14 jusqu’à 50 000 ans ; Potassium-Argon ou Uranium-Plomb pour des millions/milliards d’années).'],
        callouts: [{
          type: 'tip',
          title: 'Période (demi-vie T)',
          body: 'Au bout d’une demi-vie T, la moitié des atomes pères radioactifs s’est désintégrée en atomes fils. Au bout de 2T, il ne reste que 1/4 des atomes pères initiaux.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Sur une coupe, un filon volcanique traverse des couches calcaires et marneuses, puis est recouvert horizontalement par des grès. Classez ces 3 ensembles du plus ancien au plus récent.',
        solution: '1) Calcaires et marnes (les plus anciens) → 2) Filon volcanique (recoupe les calcaires) → 3) Grès (recouvrent le filon, les plus récents).'
      },
      {
        title: 'Exercice',
        statement: 'Citez les deux qualités essentielles d’un bon fossile stratigraphique.',
        solution: 'Une évolution rapide (durée de vie géologique brève) et une vaste répartition géographique (souvent marine).'
      },
      {
        title: 'Exercice',
        statement: 'Un échantillon contenait initialement N₀ noyaux de Carbone 14 (T = 5 730 ans). Aujourd’hui il n’en reste que N₀/4. Quel est son âge ?',
        solution: '1/4 = (1/2)², donc 2 demi-vies : 2 × 5 730 = 11 460 ans.'
      },
      {
        title: 'Exercice',
        statement: 'Fadiouth est une île construite en grande partie avec des coquilles de mollusques (amas coquilliers) près de Joal. Un coquillage prélevé dans l’amas conserve 80 % de son carbone 14 initial. La période (demi-vie) du carbone 14 est de 5 730 ans. La loi de décroissance est N = N₀ × (1/2)^(t/T).\n1) Calculer l’âge du coquillage.\n2) Quelle serait la quantité restante après 11 460 ans ?\n3) Pourquoi la méthode du carbone 14 ne convient-elle pas pour dater un fossile de 50 millions d’années ?',
        solution: '1) 0,8 = (1/2)^(t/T), donc t = T × ln(0,8) / ln(0,5) = 5 730 × 0,322 ≈ 1 845 ans.\n2) 11 460 ans = 2 périodes : il reste (1/2)² = 25 %.\n3) Après quelques dizaines de milliers d’années (environ 50 000 ans), il ne reste presque plus de carbone 14 : la mesure devient impossible. Il faut un autre radioélément, de plus grande période.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Selon le principe de recoupement, si une faille F coupe une couche C et s’arrête sous une couche D :',
        options: [
          'F est plus ancienne que C',
          'F est plus récente que C et plus ancienne que D',
          'D est plus ancienne que C',
          'F et D ont le même âge'
        ],
        correctIndex: 1,
        explanation: 'La faille affecte C (donc postérieure à C) et a été recouverte par D (donc antérieure à D).'
      },
      {
        title: 'Exercice',
        statement: 'Un bon fossile stratigraphique doit avoir :',
        options: [
          'Une très longue durée de vie (plusieurs milliards d’années) et une zone minuscule',
          'Une courte durée d’existence géologique et une large dispersion géographique',
          'Une absence de parties dures',
          'Uniquement une vie en haute montagne'
        ],
        correctIndex: 1,
        explanation: 'Cela permet de dater finement et de corréler des couches très éloignées.'
      },
      {
        title: 'Exercice',
        statement: 'La méthode du Carbone 14 convient pour dater :',
        options: [
          'La formation de la Terre (4,5 milliards d’années)',
          'Des restes organiques récents (< 50 000 ans)',
          'Des granites précambriens',
          'Des ammonites du Jurassique'
        ],
        correctIndex: 1,
        explanation: 'Sa demi-vie de 5 730 ans limite son usage au Quaternaire récent.'
      },
      {
        title: 'Exercice',
        statement: 'Si un conglomérat contient des galets de granite, alors :',
        options: [
          'Le granite est plus ancien que le conglomérat (principe d’inclusion)',
          'Le conglomérat est plus ancien que le granite',
          'Ils ont exactement le même âge',
          'Le granite est sédimentaire'
        ],
        correctIndex: 0,
        explanation: 'Un élément inclus préexistait à la roche qui le renferme.'
      }
    ],
    lexicon: [
      { term: 'Stratigraphie', definition: 'Branche de la géologie qui étudie l’ordre de dépôt et l’âge relatif des couches sédimentaires.' },
      { term: 'Demi-vie (période)', definition: 'Temps au bout duquel la moitié des noyaux radioactifs initiaux d’un isotope s’est désintégrée.' }
    ]
  },
  {
    id: '1ere-svt-25-paleoenvironnements',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 25,
    title: 'Paléoenvironnements et paléogéographie',
    subtitle: 'Principe d’actualisme, faciès sédimentaires et fossiles de faciès',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Appliquer le principe d’actualisme pour interpréter les roches anciennes',
      'Distinguer transgression marine et régression marine dans une série sédimentaire',
      'Utiliser les fossiles de faciès et les figures sédimentaires pour reconstituer un milieu passé'
    ],
    memo: ['Principe d’actualisme : les phénomènes géologiques actuels permettent d’interpréter les roches du passé. Les fossiles de faciès (coraux, huîtres, fougères) renseignent sur le milieu de dépôt (climat, profondeur).'],
    sections: [
      {
        title: '1. Faciès et fossiles de faciès',
        paragraphs: ['Le faciès d’une roche désigne l’ensemble de ses caractères pétrographiques (grain, minéraux) et paléontologiques (fossiles) reflétant son milieu de formation. Contrairement au fossile stratigraphique (qui date), le fossile de faciès a évolué lentement mais possède des exigences écologiques strictes (ex. coraux récifaux = mer chaude, peu profonde, agitée et claire).'],
        table: {
          headers: ['Indice géologique', 'Milieu / Climat reconstitué'],
          rows: [
            ['Grès à stratification entrecroisée / dunes fossiles', 'Milieu désertique éolien ou littoral'],
            ['Calcaires récifaux à coraux / rudistes', 'Mer tropicale chaude, claire et peu profonde (< 50 m)'],
            ['Évaporites (gypse, sel gemme)', 'Lagune aride soumise à une forte évaporation'],
            ['Charbon à fougères géantes', 'Marécage continental chaud et humide']
          ]
        }
      },
      {
        title: '2. Transgression et régression marines',
        paragraphs: ['Une transgression est l’avancée de la mer sur le continent (séquence positive : dépôts de plus en plus fins de bas en haut, ex. conglomérat → grès → calcaire). Une régression est le retrait de la mer (séquence négative : dépôts de plus en plus grossiers vers le haut).'],
        callouts: [{
          type: 'note',
          title: 'Mer éocène au Sénégal',
          body: 'La présence de calcaires et phosphates marins riches en dents de requins dans l’Ouest et le Centre du Sénégal prouve que la mer recouvrait une grande partie du pays à l’Éocène.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'On découvre au cœur d’un désert actuel des calcaires contenant des coraux et des oursins marins. Que peut-on conclure par actualisme ?',
        solution: 'Cette région était autrefois recouverte par une mer chaude et peu profonde.'
      },
      {
        title: 'Exercice',
        statement: 'Une série verticale montre de la base au sommet : galets littoraux → sable gréseux → argile marine fine. S’agit-il d’une transgression ou d’une régression ?',
        solution: 'Les dépôts deviennent de plus en plus fins (milieu de plus en plus profond) : c’est une transgression marine.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle différence fondamentale sépare un fossile stratigraphique d’un fossile de faciès ?',
        solution: 'Le fossile stratigraphique sert à dater une couche (existence brève) ; le fossile de faciès sert à reconstituer le milieu et le climat de dépôt.'
      },
      {
        title: 'Exercice',
        statement: 'Dans la région de Taïba, des roches phosphatées contiennent des dents de requin, des coquilles de mollusques marins et des restes de poissons. À une autre profondeur, on trouve des couches riches en grains de sable bien arrondis et des traces de racines.\n1) Quel paléoenvironnement les fossiles marins indiquent-ils ?\n2) Que suggère le passage des couches marines aux couches à racines ?\n3) Pourquoi dit-on que le présent permet d’interpréter le passé ?',
        solution: '1) Un milieu marin chaud et peu profond, proche d’une côte : des animaux marins vivaient là et leurs restes se sont accumulés au fond de la mer.\n2) La mer s’est retirée (régression marine) et le milieu est devenu émergé, continental, avec une végétation.\n3) Le principe d’actualisme : les processus actuels (sédimentation en mer, érosion) sont supposés identiques à ceux du passé, ce qui permet de reconstituer les milieux anciens à partir des fossiles et des roches.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Le principe selon lequel « le présent est la clé du passé » s’appelle :',
        options: ['La superposition', 'L’actualisme', 'Le recoupement', 'La subduction'],
        correctIndex: 1,
        explanation: 'Formulé par Hutton et Lyell, il permet d’interpréter les roches anciennes par observation des milieux actuels.'
      },
      {
        title: 'Exercice',
        statement: 'La présence de gypse et de sel gemme dans une strate indique un ancien milieu :',
        options: ['Glaciaire polaire', 'Lagunaire chaud sous climat aride (forte évaporation)', 'Volcanique abyssal', 'Montagneux'],
        correctIndex: 1,
        explanation: 'Les évaporites précipitent lorsque l’eau de mer s’évapore dans des bassins confinés.'
      },
      {
        title: 'Exercice',
        statement: 'Une avancée durable de la mer sur un continent s’appelle :',
        options: ['Une régression', 'Une transgression', 'Une diagenèse', 'Une foliation'],
        correctIndex: 1,
        explanation: 'La transgression déplace le littoral vers l’intérieur des terres.'
      },
      {
        title: 'Exercice',
        statement: 'Un fossile de faciès est particulièrement utile pour :',
        options: [
          'Calculer la demi-vie du Carbone 14',
          'Reconstituer les conditions écologiques et climatiques du paléomilieu',
          'Dater précisément à 100 ans près',
          'Mesurer la densité du noyau'
        ],
        correctIndex: 1,
        explanation: 'Ses exigences écologiques étroites trahissent les conditions du milieu ancien.'
      }
    ],
    lexicon: [
      { term: 'Faciès', definition: 'Ensemble des caractéristiques lithologiques et paléontologiques d’une roche reflétant son milieu de genèse.' },
      { term: 'Transgression marine', definition: 'Envahissement progressif d’une aire continentale par la mer.' }
    ]
  },
  {
    id: '1ere-svt-26-structure-interne-globe',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 26,
    title: 'Structure interne du globe terrestre',
    subtitle: 'Ondes sismiques P et S, discontinuités (Moho, Gutenberg, Lehmann) et enveloppes',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Comprendre comment les ondes sismiques P et S renseignent sur l’état physique des couches internes',
      'Localiser les discontinuités de Mohorovičić (Moho), Gutenberg et Lehmann',
      'Distinguer croûte/manteau/noyau (composition) et lithosphère/asthénosphère (comportement)'
    ],
    memo: ['Les ondes S ne traversent pas les liquides (noyau externe liquide à 2 900 km : discontinuité de Gutenberg). La lithosphère rigide (croûte + manteau supérieur rigide) repose sur l’asthénosphère ductile (LVZ).'],
    sections: [
      {
        title: '1. Enveloppes et discontinuités majeures',
        paragraphs: ['L’étude des variations de vitesse des ondes P (compression, solides et liquides) et S (cisaillement, solides uniquement) révèle la structure concentrique de la Terre (rayon ≈ 6 371 km).'],
        table: {
          headers: ['Discontinuité', 'Profondeur', 'Sépare'],
          rows: [
            ['Moho (Mohorovičić)', '~30 km (continents) / ~7 km (océans)', 'Croûte (granite/basalte) et Manteau supérieur (péridotite)'],
            ['LVZ (Low Velocity Zone)', '~100 à 150 km', 'Lithosphère rigide et Asthénosphère ductile'],
            ['Gutenberg', '2 900 km (disparition des ondes S)', 'Manteau inférieur solide et Noyau externe liquide (Fe-Ni)'],
            ['Lehmann', '5 150 km', 'Noyau externe liquide et Graine (noyau interne) solide']
          ]
        }
      },
      {
        title: '2. Croûte continentale vs Croûte océanique',
        paragraphs: ['La croûte continentale est épaisse (~30-70 km sous les montagnes), granitique et peu dense (d ≈ 2,7). La croûte océanique est mince (~7 km), basaltique/gabbroïque et plus dense (d ≈ 2,9-3,0). En dessous, le manteau est constitué de péridotite.'],
        callouts: [{
          type: 'warning',
          title: 'Lithosphère ≠ Croûte',
          body: 'La lithosphère inclut la croûte PLUS le sommet rigide du manteau supérieur (jusqu’à l’isotherme ~1 300 °C).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Comment la sismologie prouve-t-elle que le noyau externe terrestre est liquide ?',
        solution: 'À 2 900 km de profondeur (discontinuité de Gutenberg), la vitesse des ondes P chute brutalement et les ondes S (qui ne traversent pas les fluides) disparaissent totalement.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle roche constitue principalement le manteau terrestre ?',
        solution: 'La péridotite.'
      },
      {
        title: 'Exercice',
        statement: 'Comparez épaisseur et densité de la croûte continentale et de la croûte océanique.',
        solution: 'Croûte continentale : épaisse (30-70 km), granitique, moins dense (2,7). Croûte océanique : mince (~7 km), basaltique, plus dense (2,9-3,0).'
      },
      {
        title: 'Exercice',
        statement: 'Un séisme est enregistré à la station de Mbour. Les ondes P (vitesse 8 km/s) arrivent 5 minutes avant les ondes S (vitesse 4 km/s). On suppose des vitesses constantes dans le manteau.\n1) Calculer la distance entre l’épicentre et la station.\n2) Pourquoi ne détecte-t-on pas d’ondes S de l’autre côté de la Terre ?\n3) Qu’est-ce que la discontinuité de Mohorovičić ?',
        solution: '1) Δt = d (1/4 − 1/8) = d / 8 ; avec Δt = 300 s, d = 8 × 300 = 2 400 km.\n2) Les ondes S ne traversent pas les liquides : leur disparition montre que le noyau externe est liquide.\n3) C’est la limite entre la croûte et le manteau, où les ondes sismiques accélèrent brusquement (la vitesse des ondes P passe d’environ 6 à 8 km/s).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle discontinuité sépare la croûte terrestre du manteau ?',
        options: ['Gutenberg', 'Lehmann', 'Mohorovičić (Moho)', 'LVZ'],
        correctIndex: 2,
        explanation: 'Le Moho marque l’accélération des ondes en passant de la croûte à la péridotite du manteau.'
      },
      {
        title: 'Exercice',
        statement: 'À 2 900 km de profondeur (discontinuité de Gutenberg), que deviennent les ondes S ?',
        options: [
          'Elles accélèrent fortement',
          'Elles disparaissent car le noyau externe est liquide',
          'Elles deviennent des ondes sonores',
          'Elles restent inchangées'
        ],
        correctIndex: 1,
        explanation: 'Les liquides n’offrent aucune résistance au cisaillement.'
      },
      {
        title: 'Exercice',
        statement: 'La lithosphère est constituée de :',
        options: [
          'La croûte seule',
          'La croûte et la partie supérieure rigide du manteau',
          'Le noyau externe et la graine',
          'L’asthénosphère liquide'
        ],
        correctIndex: 1,
        explanation: 'Les plaques tectoniques sont des fragments de lithosphère rigide.'
      },
      {
        title: 'Exercice',
        statement: 'La roche dominante du manteau terrestre est :',
        options: ['Le calcaire', 'La péridotite', 'Le granite', 'Le grès'],
        correctIndex: 1,
        explanation: 'Roche ultrabasique riche en olivine et pyroxènes.'
      }
    ],
    lexicon: [
      { term: 'Ondes S', definition: 'Ondes sismiques transversales (de cisaillement) ne se propageant que dans les milieux solides.' },
      { term: 'Asthénosphère', definition: 'Zone ductile du manteau supérieur sur laquelle se déplacent les plaques lithosphériques.' }
    ]
  },
  {
    id: '1ere-svt-27-tectonique-plaques',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 27,
    title: 'La tectonique des plaques',
    subtitle: 'De Wegener aux dorsales océaniques, subduction et collision',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Rappeler les arguments de Wegener en faveur de la dérive des continents',
      'Expliquer l’expansion des fonds océaniques aux dorsales (anomalies magnétiques, âge des basaltes)',
      'Caractériser les trois types de limites de plaques (divergence, convergence, coulissage)'
    ],
    memo: ['La lithosphère est découpée en plaques rigides mobiles sur l’asthénosphère. Divergence aux dorsales (création de croûte océanique), convergence aux fosses de subduction (plongement) et chaînes de collision, coulissage aux failles transformantes.'],
    sections: [
      {
        title: '1. De la dérive des continents à l’expansion océanique',
        paragraphs: ['En 1912, Alfred Wegener appuie la dérive des continents (ex-Pangée) sur l’emboîtement des côtes (Afrique/Amérique du Sud), la continuité des chaînes anciennes et la répartition des fossiles (Mesosaurus) et traces glaciaires. Dans les années 1960, Hess, Vine et Matthews montrent que le plancher océanique naît aux dorsales (âge croissant en s’éloignant de l’axe, zébrures magnétiques symétriques).'],
        table: {
          headers: ['Limite de plaques', 'Mouvement', 'Structures & phénomènes associés'],
          rows: [
            ['Divergence (dorsale, rift)', 'Écartement', 'Création de lithosphère océanique (basalte), volcanisme effusif, séismes superficiels'],
            ['Convergence : Subduction', 'Rapprochement (océan sous continent ou océan)', 'Fosse océanique, prisme d’accrétion, séismes profonds (plan de Wadati-Benioff), volcanisme explosif (Andes)'],
            ['Convergence : Collision', 'Affrontement de deux continents', 'Chaîne de montagnes plissée et faillée (Himalaya, Alpes), épaississement crustal'],
            ['Coulissage (faille transformante)', 'Glissement latéral', 'Séismes superficiels intenses sans volcanisme (faille de San Andreas)']
          ]
        }
      },
      {
        title: '2. Moteur de la tectonique des plaques',
        paragraphs: ['Les mouvements des plaques (quelques cm/an) sont entretenus par la convection thermique du manteau (évacuation de la chaleur interne radioactive) et par la traction exercée par la lithosphère océanique froide et dense qui plonge en subduction.'],
        callouts: [{
          type: 'tip',
          title: 'Âge maximal des océans',
          body: 'Alors que les continents dépassent 3,8 milliards d’années, la croûte océanique est continuellement recyclée par subduction et ne dépasse guère ~200 millions d’années.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Citez trois arguments utilisés par Alfred Wegener pour soutenir la dérive des continents.',
        solution: 'Emboîtement morphologique des côtes atlantiques, continuité des structures géologiques/chaînes de montagnes, et présence de mêmes fossiles terrestres (Mesosaurus, Glossopteris) sur des continents aujourd’hui séparés.'
      },
      {
        title: 'Exercice',
        statement: 'Comment évolue l’âge des basaltes du plancher océanique lorsqu’on s’éloigne de l’axe d’une dorsale ?',
        solution: 'L’âge augmente symétriquement de part et d’autre de la dorsale.'
      },
      {
        title: 'Exercice',
        statement: 'Quel phénomène explique la formation des Andes à l’ouest de l’Amérique du Sud, et celui de l’Himalaya ?',
        solution: 'Andes : subduction de la plaque océanique de Nazca sous la plaque sud-américaine. Himalaya : collision continentale entre l’Inde et l’Eurasie.'
      },
      {
        title: 'Exercice',
        statement: 'Le Sénégal est situé sur la plaque africaine, à l’est de la dorsale médio-atlantique. La distance entre Dakar et la côte brésilienne (Natal) est d’environ 3 000 km. L’Atlantique s’élargit de 2,5 cm par an.\n1) Calculer le temps nécessaire pour atteindre cette distance.\n2) Comment les anomalies magnétiques de part et d’autre de la dorsale confirment-elles l’expansion océanique ?\n3) Citer deux arguments en faveur de l’ancienne union entre l’Afrique et l’Amérique du Sud.',
        solution: '1) 3 000 km = 3 × 10⁶ m ; temps = 3 × 10⁶ / 0,025 = 1,2 × 10⁸ ans, soit 120 millions d’années, du même ordre que l’ouverture de l’Atlantique (environ 130 millions d’années).\n2) Le basalte garde l’orientation du champ magnétique de l’époque de sa formation : les bandes d’anomalies sont symétriques de part et d’autre de la dorsale, ce qui montre que la lave se forme à l’axe et s’écarte de chaque côté.\n3) L’emboîtement des côtes, les fossiles et les formations géologiques identiques de part et d’autre de l’Atlantique.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La création de nouvelle lithosphère océanique s’effectue au niveau :',
        options: ['Des fosses de subduction', 'Des dorsales océaniques (axes d’accrétion)', 'Des chaînes de collision', 'Des plaines abyssales'],
        correctIndex: 1,
        explanation: 'Le magma basaltique monte et se solidifie à l’axe des dorsales.'
      },
      {
        title: 'Exercice',
        statement: 'La répartition en profondeur des foyers sismiques le long d’un plan incliné (plan de Wadati-Benioff) caractérise :',
        options: ['Une zone de subduction', 'Une dorsale', 'Un rift continental', 'Une faille transformante'],
        correctIndex: 0,
        explanation: 'Il matérialise la plaque océanique froide qui plonge dans le manteau.'
      },
      {
        title: 'Exercice',
        statement: 'Les bandes d’anomalies magnétiques symétriques de part et d’autre des dorsales prouvent :',
        options: [
          'L’immobilité des océans',
          'L’expansion des fonds océaniques combinée aux inversions du champ magnétique terrestre',
          'L’absence de fer dans le basalte',
          'La collision continentale'
        ],
        correctIndex: 1,
        explanation: 'Les basaltes enregistrent la polarité magnétique au moment de leur refroidissement.'
      },
      {
        title: 'Exercice',
        statement: 'À quelle vitesse moyenne se déplacent les plaques lithosphériques ?',
        options: ['Plusieurs kilomètres par jour', 'Quelques centimètres par an', '10 mètres par seconde', 'Elles sont immobiles'],
        correctIndex: 1,
        explanation: 'Entre 1 et 15 cm/an selon les plaques.'
      }
    ],
    lexicon: [
      { term: 'Subduction', definition: 'Enfoncement d’une plaque lithosphérique océanique dense sous une autre plaque dans le manteau.' },
      { term: 'Dorsale océanique', definition: 'Chaîne volcanique sous-marine marquant une limite divergente où naît la croûte océanique.' }
    ]
  },
  {
    id: '1ere-svt-28-ressources-geologiques-senegal',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 28,
    title: 'Les ressources géologiques du Sénégal',
    subtitle: 'Phosphates, zircon, or, fer, hydrocarbures et gestion durable',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Inventorier et localiser les principales ressources minières et énergétiques du Sénégal',
      'Relier chaque ressource à son contexte géologique (bassin sédimentaire vs socle)',
      'Analyser les enjeux économiques et environnementaux de leur exploitation'
    ],
    memo: ['Le bassin sédimentaire sénégalais fournit phosphates (Taïba, Lam-Lam, Matam), zircon/titane (sables littoraux de Diogo), calcaire (cimenteries), et hydrocarbures offshore (Sangomar, GTA). Le socle de Kédougou recèle or (Sabodala) et fer (Falémé).'],
    sections: [
      {
        title: '1. Ressources du bassin sédimentaire vs socle oriental',
        paragraphs: ['La répartition des ressources reflète directement l’histoire géologique du pays.'],
        table: {
          headers: ['Ressource', 'Gisements principaux', 'Contexte géologique & usages'],
          rows: [
            ['Phosphates', 'Taïba, Lam-Lam (Thiès), Matam', 'Bassin sédimentaire (Éocène) → acide phosphorique, engrais (ICS)'],
            ['Zircon & minéraux lourds', 'Littoral des Niayes (Diogo / Grande Côte)', 'Sables côtiers quaternaires → céramique, industrie'],
            ['Calcaires & matériaux', 'Bargny, Rufisque, Pout, Bandia', 'Bassin sédimentaire → ciment (Sococim, Dangote), granulats'],
            ['Pétrole & Gaz naturel', 'Offshore Sangomar (pétrole) et Grand Tortue Ahmeyim / Yakaar (gaz)', 'Bassin sédimentaire profond → énergie, électricité, export'],
            ['Or & Fer', 'Sabodala-Massawa, Falémé (Kédougou)', 'Socle précambrien birrimien → métallurgie, devises']
          ]
        }
      },
      {
        title: '2. Enjeux environnementaux et gouvernance',
        paragraphs: ['L’exploitation minière et pétrolière exige une gestion rigoureuse : réhabilitation des carrières de phosphates/zircon, contrôle du mercure et du cyanure dans l’orpaillage et l’industrie aurifère à Kédougou, protection des écosystèmes marins et des pêcheurs autour des plateformes offshore, et transparence des revenus (ITIE).'],
        callouts: [{
          type: 'tip',
          title: 'Transformation locale',
          body: 'Transformer les phosphates en acide phosphorique (ICS) ou utiliser le gaz offshore pour produire de l’électricité à moindre coût augmente la valeur ajoutée nationale.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Associez chaque ressource à son domaine géologique : or de Sabodala, phosphates de Taïba, pétrole de Sangomar, fer de la Falémé.',
        solution: 'Socle précambrien : or de Sabodala, fer de la Falémé. Bassin sédimentaire : phosphates de Taïba, pétrole de Sangomar.'
      },
      {
        title: 'Exercice',
        statement: 'Quel problème écologique grave pose l’orpaillage artisanal incontrôlé dans la région de Kédougou ?',
        solution: 'La pollution des cours d’eau (Falémé, Gambie) par le mercure et le cyanure, la déforestation et la dégradation des sols.'
      },
      {
        title: 'Exercice',
        statement: 'Quel rôle stratégique joue le calcaire de Bargny et Pout dans l’économie sénégalaise ?',
        solution: 'Il fournit la matière première principale des grandes cimenteries du pays.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Dans quelle région du Sénégal exploite-t-on le gisement de phosphates de Taïba ?',
        options: ['Kédougou', 'Thiès (bassin sédimentaire)', 'Ziguinchor', 'Podor'],
        correctIndex: 1,
        explanation: 'Les gisements éocènes de Taïba et Lam-Lam sont situés dans la région de Thiès (et d’autres à Matam).'
      },
      {
        title: 'Exercice',
        statement: 'Les sables minéralisés riches en zircon exploités sur la Grande Côte (Diogo) sont situés dans :',
        options: ['Les Niayes (dunes littorales)', 'Le socle de Kédougou', 'Les Mamelles basaltiques', 'Le Ferlo profond'],
        correctIndex: 0,
        explanation: 'Les courants côtiers ont concentré les minéraux lourds dans les sables littoraux.'
      },
      {
        title: 'Exercice',
        statement: 'Les gisements d’hydrocarbures Sangomar (pétrole) et GTA (gaz) se trouvent :',
        options: [
          'En offshore dans le bassin sédimentaire atlantique',
          'Dans le granite de Kédougou',
          'Dans la croûte continentale du Ferlo',
          'Au sommet du mont Assirik'
        ],
        correctIndex: 0,
        explanation: 'Ils sont logés dans des réservoirs sédimentaires profonds au large des côtes.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle substance toxique utilisée dans l’orpaillage traditionnel menace gravement les rivières du Sénégal oriental ?',
        options: ['Le calcaire', 'Le mercure', 'L’azote atmosphérique', 'Le gypse'],
        correctIndex: 1,
        explanation: 'Le mercure utilisé pour amalgamer l’or contamine durablement l’eau et les chaînes alimentaires.'
      }
    ],
    lexicon: [
      { term: 'Gisement', definition: 'Concentration naturelle d’une substance minérale ou énergétique exploitable économiquement.' },
      { term: 'Offshore', definition: 'Exploitation pétrolière ou gazière située en mer, au large des côtes.' }
    ]
  }
];
