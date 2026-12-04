function buildGeoLesson({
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
    subjectId: 'geographie',
    series: 'Tronc commun',
    categoryId: 'cours',
    part,
    chapter,
    title,
    description,
    duration,
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/geographie',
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

export const LESSONS_5EME_GEO_PART1 = [
  buildGeoLesson({
    id: '5eme-geo-01-localisation-carte-senegal',
    part: 'Partie 1 : Introduction',
    chapter: 'Introduction',
    title: 'Étude de situation : localisation et carte du Sénégal',
    description: 'Position géographique du Sénégal en Afrique de l’Ouest (latitudes, longitudes, superficie 196 722 km²), pays limitrophes et atouts de sa façade atlantique.',
    duration: '1 h',
    tags: ['Sénégal', 'Localisation', 'Frontières', 'Carte'],
    objectives: [
      'Situer le Sénégal en Afrique de l’Ouest et sur le globe (coordonnées géographiques).',
      'Citer les cinq pays frontaliers et l’enclave gambienne.',
      'Expliquer les avantages de sa position de finistère ouest-africain.'
    ],
    prerequisites: ['Connaître les notions de latitude, longitude et points cardinaux (6ème).'],
    diagram: 'senegalRegions',
    sections: [
      {
        id: 'sec-1',
        title: '1. Situation géographique et dimensions',
        paragraphs: [
          'Situé à l’extrême Ouest du continent africain, le Sénégal couvre une superficie de 196 722 km². Il est compris entre 12°18′ et 16°41′ de latitude Nord (zone intertropicale) et entre 11°21′ et 17°32′ de longitude Ouest.',
          'La presqu’île du Cap-Vert (pointe des Almadies à Dakar) constitue le point le plus occidental de l’Afrique continentale.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Les frontières et le littoral',
        paragraphs: [
          'Le Sénégal s’ouvre à l’Ouest sur l’océan Atlantique sur environ 700 km de côtes. Il partage des frontières terrestres avec cinq pays : la Mauritanie au Nord, le Mali à l’Est, la Guinée (Conakry) et la Guinée-Bissau au Sud, et la Gambie qui forme une enclave étroite le long du fleuve Gambie.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Atouts et contraintes de cette situation',
        paragraphs: [
          'Cette position offre de grands atouts : carrefour maritime et aérien entre l’Europe, les Amériques et l’Afrique, débouché naturel pour des pays enclavés comme le Mali. En revanche, l’enclave gambienne complique les liaisons routières entre le Nord et la Casamance (contournée ou traversée via le pont de Farafenni).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est la superficie approximative du Sénégal ?', options: ['96 000 km²', '196 722 km²', '500 000 km²', '1 200 000 km²'], correctIndex: 1, explanation: 'Le Sénégal couvre 196 722 km².' },
      { id: 'q2', question: 'Quel pays forme une enclave à l’intérieur du territoire sénégalais ?', options: ['Le Mali', 'La Gambie', 'La Guinée', 'La Mauritanie'], correctIndex: 1, explanation: 'La Gambie s’étire le long du fleuve Gambie à l’intérieur du Sénégal.' },
      { id: 'q3', question: 'Quel pays borde le Sénégal à l’Est ?', options: ['La Mauritanie', 'Le Mali', 'La Guinée-Bissau', 'Le Maroc'], correctIndex: 1, explanation: 'Le Mali se situe à l’Est du Sénégal.' },
      { id: 'q4', question: 'Quel est le point le plus occidental de l’Afrique continentale ?', options: ['La pointe des Almadies (Dakar)', 'Saint-Louis', 'Cap Skirring', 'Kédougou'], correctIndex: 0, explanation: 'La pointe des Almadies, à Dakar, est la pointe la plus à l’Ouest du continent africain.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Pays limitrophes', statement: 'Citer les 5 pays frontaliers du Sénégal en précisant leur position cardinale.', solution: 'Nord : Mauritanie ; Est : Mali ; Sud : Guinée et Guinée-Bissau ; Centre-Ouest (enclave) : Gambie.' },
      { id: 'ex2', title: 'Exercice 2 : Atout maritime', statement: 'Pourquoi le port de Dakar est-il stratégique pour le Mali ?', solution: 'Le Mali est un pays enclavé sans accès à la mer : le port de Dakar est l’un de ses principaux débouchés vers l’océan Atlantique.' },
      { id: 'ex3', title: 'Exercice 3 : Découpage administratif', statement: 'Combien de régions administratives compte le Sénégal depuis 2008 ?', solution: '14 régions administratives.' }
    ],
    memo: ['Superficie : 196 722 km² ; 700 km de côtes atlantiques ; 14 régions.', '5 voisins : Mauritanie (N), Mali (E), Guinée & Guinée-Bissau (S), Gambie (enclave).'],
    lexicon: [
      { term: 'Enclave', def: 'Territoire d’un État entouré par un autre État (la Gambie est enclavée dans le Sénégal à l’exception de son littoral).' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-02-structure-geologique',
    part: 'Partie 2 : Chapitre I — Les aspects physiques',
    chapter: 'Chapitre I : Aspects physiques',
    title: 'La structure géologique',
    description: 'Deux grands ensembles géologiques du Sénégal : le bassin sédimentaire sénégalo-mauritanien (majoritaire) et le socle ancien précambrien au Sud-Est (Kédougou), plus le volcanisme quaternaire du Cap-Vert.',
    duration: '1 h',
    tags: ['Géologie', 'Bassin sédimentaire', 'Socle ancien', 'Cap-Vert'],
    objectives: [
      'Distinguer les deux grands ensembles géologiques du Sénégal : bassin sédimentaire et socle ancien.',
      'Localiser les formations volcaniques de la presqu’île du Cap-Vert (Mamelles, Gorée).',
      'Relier la structure géologique aux ressources minières du pays (phosphates, calcaire, or).'
    ],
    prerequisites: ['Connaître la notion de roche sédimentaire (SVT 5ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Le bassin sédimentaire (plus de 80 % du territoire)',
        paragraphs: [
          'La plus grande partie du Sénégal (Ouest, Nord et Centre) appartient au vaste bassin sédimentaire sénégalo-mauritanien, constitué de couches épaisses de sables, grès, argiles, calcaires et phosphates déposées durant les ères secondaire et tertiaire.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Le socle ancien du Sud-Est (Kédougou)',
        paragraphs: [
          'Au Sud-Est, dans la région de Kédougou et une partie de Tambacounda, affleure le vieux socle précambrien formé de roches dures cristallines et métamorphiques (granites, schistes, marbres), très riche en minerais (or de Sabodala, fer de la Falémé, marbre).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Le volcanisme quaternaire du Cap-Vert',
        paragraphs: [
          'À l’Ouest, des éruptions volcaniques anciennes (tertiaire et quaternaire) ont mis en place des roches basaltiques noires visibles aux Mamelles, au Cap Manuel, à l’île de Gorée et aux îles de la Madeleine.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel ensemble géologique couvre la plus grande partie du Sénégal ?', options: ['Le socle ancien', 'Le bassin sédimentaire', 'Une chaîne volcanique récente', 'Un glacier'], correctIndex: 1, explanation: 'Le bassin sédimentaire couvre plus des quatre cinquièmes du pays.' },
      { id: 'q2', question: 'Dans quelle région affleure le socle ancien riche en or et en fer ?', options: ['Dakar', 'Saint-Louis', 'Kédougou (Sud-Est)', 'Louga'], correctIndex: 2, explanation: 'Le socle précambrien affleure dans le Sud-Est (Kédougou).' },
      { id: 'q3', question: 'Quelle roche volcanique observe-t-on aux Mamelles et à Gorée ?', options: ['Le basalte', 'Le sel gemme', 'La craie', 'Le charbon'], correctIndex: 0, explanation: 'Les Mamelles et Gorée comportent d’anciennes coulées de basalte.' },
      { id: 'q4', question: 'Quelles ressources minières proviennent du bassin sédimentaire ?', options: ['Calcaire et phosphates', 'Diamants volcaniques', 'Platine pur', 'Granite rouge'], correctIndex: 0, explanation: 'Phosphates (Taïba, Matam) et calcaire (Bargny, Pout) viennent du bassin sédimentaire.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Associer région et ensemble géologique', statement: 'Associer Dakar (Mamelles), Kédougou et Thiès à : socle ancien, bassin sédimentaire, volcanisme.', solution: 'Thiès : bassin sédimentaire ; Kédougou : socle ancien ; Dakar (Mamelles) : volcanisme quaternaire.' },
      { id: 'ex2', title: 'Exercice 2 : Ressources du sous-sol', statement: 'Citer une ressource du socle ancien et deux ressources du bassin sédimentaire.', solution: 'Socle ancien : or (ou fer, marbre). Bassin sédimentaire : phosphates, calcaire (ou pétrole/gaz offshore).' },
      { id: 'ex3', title: 'Exercice 3 : Origine des roches', statement: 'Pourquoi les roches de Kédougou sont-elles plus dures que les sables du centre ?', solution: 'Ce sont des roches cristallines et métamorphiques très anciennes du socle précambrien.' }
    ],
    memo: ['Bassin sédimentaire (> 80 %) : sables, argiles, calcaires, phosphates.', 'Socle ancien (Sud-Est, Kédougou) : granites, schistes, or, fer.', 'Volcanisme du Cap-Vert : basalte (Mamelles, Gorée).'],
    lexicon: [
      { term: 'Socle ancien', def: 'Massif de roches très anciennes et très dures formant la base des continents.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-03-relief',
    part: 'Partie 2 : Chapitre I — Les aspects physiques',
    chapter: 'Chapitre I : Aspects physiques',
    title: 'Le relief',
    description: 'Un pays globalement plat et peu élevé (plaines et bas plateaux inférieurs à 100 m), avec quelques modestes hauteurs (collines de Kédougou, plateau de Thiès, Mamelles) et un littoral varié.',
    duration: '1 h',
    tags: ['Relief', 'Plaines', 'Plateaux', 'Littoral'],
    objectives: [
      'Caractériser le relief du Sénégal (platitude générale, altitudes faibles).',
      'Localiser les principaux ensembles de relief : plaines alluviales, plateaux sableux et collines du Sud-Est.',
      'Décrire les différents types de côtes (côte sableuse au Nord, côte rocheuse au Cap-Vert, côte à rias au Sud).'
    ],
    prerequisites: ['Connaître les unités de relief (plaine, plateau, colline) vues en 6ème.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Un pays plat de plaines et de bas plateaux',
        paragraphs: [
          'Le Sénégal est un pays au relief très peu accidenté : plus de 75 % du territoire se situe en dessous de 50 mètres d’altitude !',
          'On distingue les plaines côtières et alluviales (basse vallée du Sénégal, Niayes, Sine-Saloum, Casamance) et les bas plateaux sablo-argileux ou cuirassés du Ferlo, du Bassin arachidier et du Sénégal oriental.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Les modestes hauteurs',
        paragraphs: [
          'Les seuls reliefs un peu marqués se trouvent au Sud-Est, sur les contreforts du Fouta-Djalon dans la région de Kédougou (mont Assirik, collines de Bassari culminant à 581 m près de Nepen Diakha), ainsi que la falaise de Thiès (105 m), le massif de Ndiass et les deux collines volcaniques des Mamelles à Dakar (105 m).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Un littoral varié',
        paragraphs: [
          'Du Nord au Sud, le littoral offre : la Grande Côte sableuse et dunaire (de Saint-Louis à Dakar, bordée par la Langue de Barbarie), la côte rocheuse découpée de la presqu’île du Cap-Vert, puis la Petite Côte sableuse et les côtes basses marécageuses à rias et mangroves du Sine-Saloum et de la Casamance.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Où se situent les points les plus élevés du Sénégal (environ 581 m) ?', options: ['À Dakar (Mamelles)', 'Dans les collines du Sud-Est (Kédougou)', 'Dans le Ferlo', 'À Saint-Louis'], correctIndex: 1, explanation: 'Les contreforts du Fouta-Djalon dans la région de Kédougou abritent le point culminant (581 m).' },
      { id: 'q2', question: 'Quelle est la caractéristique générale du relief sénégalais ?', options: ['De hautes montagnes enneigées', 'Un pays plat dominé par des plaines et bas plateaux', 'Un vaste canyon profond', 'Des volcans actifs'], correctIndex: 1, explanation: 'La majorité du pays est en dessous de 50 m d’altitude.' },
      { id: 'q3', question: 'Comment est la Grande Côte entre Saint-Louis et Dakar ?', options: ['Rocheuse avec de hautes falaises', 'Sableuse et bordée de dunes', 'Couverte de glace', 'Entièrement artificielle'], correctIndex: 1, explanation: 'La Grande Côte est une longue plage sableuse bordée de dunes (Niayes).' },
      { id: 'q4', question: 'Quelle particularité caractérise le littoral du Sine-Saloum et de la Casamance ?', options: ['Des côtes basses marécageuses à bolongs et mangroves', 'Des fjords glaciaires', 'Des falaises de marbre', 'Un désert de pierres'], correctIndex: 0, explanation: 'Ce sont des côtes basses découpées par des bras de mer (bolongs) et couvertes de mangroves.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Conséquences de la platitude', statement: 'Citer un avantage et un inconvénient d’un relief très plat pour le Sénégal.', solution: 'Avantage : facilité de construction des routes, voies ferrées et grands périmètres agricoles. Inconvénient : risque d’inondations dans les zones basses et pénétration de l’eau salée loin dans les fleuves.' },
      { id: 'ex2', title: 'Exercice 2 : Citer trois reliefs', statement: 'Citer trois zones de collines ou plateaux un peu élevés au Sénégal.', solution: 'Collines de Kédougou (581 m), plateau/falaise de Thiès (105 m), Mamelles à Dakar (105 m).' },
      { id: 'ex3', title: 'Exercice 3 : Types de côtes', statement: 'Distinguer la Grande Côte de la côte du Cap-Vert.', solution: 'La Grande Côte (Nord) est rectiligne et sableuse ; la côte du Cap-Vert est rocheuse et découpée (caps, baies, îles).' }
    ],
    memo: ['Sénégal = pays plat (> 75 % sous 50 m).', 'Point culminant : Sud-Est (Kédougou, 581 m) ; plateau de Thiès & Mamelles (105 m).', 'Côtes : Grande Côte sableuse, Cap-Vert rocheux, Sud à bolongs et mangroves.'],
    lexicon: [
      { term: 'Bolong', def: 'Chenal d’eau salée ou saumâtre bordé de mangrove dans les estuaires du Sine-Saloum et de Casamance.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-04-climat',
    part: 'Partie 2 : Chapitre I — Les aspects physiques',
    chapter: 'Chapitre I : Aspects physiques',
    title: 'Le climat',
    description: 'Climat tropical à deux saisons (saison sèche et hivernage), rôle des trois masses d’air (alizé maritime, harmattan, mousson) et domaines climatiques du Nord au Sud.',
    duration: '1 h',
    tags: ['Climat', 'Mousson', 'Harmattan', 'Alizé maritime'],
    objectives: [
      'Identifier les deux saisons du climat tropical sénégalais (saison sèche et saison des pluies / hivernage).',
      'Expliquer le rôle des trois vents principaux : alizé maritime, harmattan et mousson.',
      'Distinguer les grands domaines climatiques du Sénégal (sahélien, soudanien, subguinéen, littoral).'
    ],
    prerequisites: ['Connaître les notions de température, précipitations et vent.'],
    diagram: 'senegalClimateZones',
    sections: [
      {
        id: 'sec-1',
        title: '1. Deux saisons rythmées par trois vents',
        paragraphs: [
          'Le Sénégal possède un climat tropical caractérisé par une longue saison sèche (novembre à mai-juin) et une saison des pluies appelée hivernage (juin-juillet à octobre).',
          'Trois masses d’air se relaient : l’alizé maritime (vent frais et humide venant de l’Atlantique qui adoucit le littoral de Dakar à Saint-Louis), l’harmattan (vent chaud, sec et poussiéreux venu du Sahara en saison sèche) et la mousson (vent chaud et très humide du Sud-Ouest qui apporte les pluies d’hivernage).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Des pluies croissantes du Nord au Sud',
        paragraphs: [
          'Plus on descend vers le Sud, plus la saison des pluies est longue et abondante : moins de 300-400 mm/an au Nord sahélien (Podor, Saint-Louis), 400 à 900 mm au Centre soudanien (Thiès, Kaolack, Tambacounda) et plus de 1 000 à 1 500 mm au Sud subguinéen (Ziguinchor, Kédougou).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Variabilité climatique',
        paragraphs: [
          'Les pluies varient fortement d’une année à l’autre, exposant le pays tantôt à la sécheresse (déficit pluviométrique), tantôt à des pluies diluviennes causant des inondations.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel vent apporte les pluies pendant l’hivernage au Sénégal ?', options: ['L’harmattan', 'La mousson', 'Le mistral', 'L’alizé continental'], correctIndex: 1, explanation: 'La mousson, chargée d’humidité océanique, apporte les pluies d’hivernage.' },
      { id: 'q2', question: 'Quel vent chaud et sec venu du Sahara souffle pendant la saison sèche ?', options: ['L’harmattan', 'La mousson', 'L’alizé maritime', 'La brise marine'], correctIndex: 0, explanation: 'L’harmattan est un vent sec et poussiéreux issu du Sahara.' },
      { id: 'q3', question: 'Pourquoi Dakar et Saint-Louis ont-ils des températures plus douces que Matam ?', options: ['À cause de la neige', 'Grâce à l’alizé maritime frais venu de l’océan', 'À cause de l’altitude élevée', 'Parce qu’il y pleut toute l’année'], correctIndex: 1, explanation: 'L’alizé maritime rafraîchit la bande côtière.' },
      { id: 'q4', question: 'Dans quelle direction les précipitations augmentent-elles au Sénégal ?', options: ['Du Sud vers le Nord', 'Du Nord vers le Sud', 'De l’Ouest vers l’Est uniquement', 'Elles sont identiques partout'], correctIndex: 1, explanation: 'On passe de moins de 400 mm au Nord sahélien à plus de 1 200 mm au Sud.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Associer vent et caractéristique', statement: 'Associer alizé maritime, harmattan, mousson à : a) pluie d’hivernage ; b) fraîcheur côtière ; c) chaleur sèche et poussière.', solution: 'a) mousson ; b) alizé maritime ; c) harmattan.' },
      { id: 'ex2', title: 'Exercice 2 : Domaines climatiques', statement: 'Classer Saint-Louis, Kaolack et Ziguinchor du climat le plus sec au plus humide.', solution: 'Saint-Louis (sahélien) → Kaolack (soudanien) → Ziguinchor (subguinéen).' },
      { id: 'ex3', title: 'Exercice 3 : Conséquence agricole', statement: 'Pourquoi la durée des cultures pluviales est-elle plus longue en Casamance qu’au Ferlo ?', solution: 'Parce que l’hivernage commence plus tôt et finit plus tard au Sud, avec des pluies beaucoup plus abondantes.' }
    ],
    memo: ['2 saisons : sèche (nov.-mai) et hivernage (juin-oct.).', '3 vents : alizé maritime (frais), harmattan (chaud/sec), mousson (pluie).', 'Pluies croissantes du Nord (< 400 mm) vers le Sud (> 1 000 mm).'],
    lexicon: [
      { term: 'Hivernage', def: 'Nom donné en Afrique de l’Ouest à la saison des pluies (juin à octobre).' },
      { term: 'Harmattan', def: 'Vent chaud, sec et chargé de poussière soufflant du Sahara en saison sèche.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-05-sols-vegetation',
    part: 'Partie 2 : Chapitre I — Les aspects physiques',
    chapter: 'Chapitre I : Aspects physiques',
    title: 'Sols et végétation',
    description: 'Grands types de sols du Sénégal (sols ferrugineux/dior, sols hydromorphes du waalo, cuirasses latéritiques, sols halomorphes) et paysages végétaux (steppe, savane, forêt, mangrove).',
    duration: '1 h',
    tags: ['Sols dior', 'Steppe', 'Savane', 'Mangrove'],
    objectives: [
      'Identifier les principaux types de sols du Sénégal et leurs aptitudes agricoles.',
      'Associer chaque domaine climatique à sa végétation naturelle (steppe, savane, forêt claire, mangrove).',
      'Expliquer la fragilité des sols face à la déforestation et à la salinisation.'
    ],
    prerequisites: ['Connaître les zones climatiques du Sénégal et la notion de sol (SVT).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Principaux types de sols',
        paragraphs: [
          'Les sols du Sénégal reflètent le climat et le relief : les sols ferrugineux tropicaux sableux (sols « dior » du Bassin arachidier, faciles à cultiver mais fragiles), les sols hydromorphes riches des vallées (waalo du fleuve Sénégal et Casamance), les sols ferrallitiques et cuirasses latéritiques au Sud-Est, et les sols salés (tannes) près des estuaires.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Étagement de la végétation du Nord au Sud',
        table: {
          headers: ['Zone', 'Végétation naturelle', 'Espèces typiques'],
          rows: [
            ['Nord sahélien', 'Steppe à épineux et herbes courtes', 'Acacias (gommier), balanites'],
            ['Centre soudanien', 'Savane arborée puis boisée', 'Baobab, rônier, karité, néré, kad (Faidherbia)'],
            ['Sud subguinéen', 'Forêt claire et forêt galerie', 'Fromager, caïlcédrat, vène, palmier à huile'],
            ['Estuaires / côtes basses', 'Mangrove (et Niayes sur la Grande Côte)', 'Palétuviers, filaos (plantés sur les dunes)']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Des ressources menacées',
        paragraphs: [
          'La sécheresse, les feux de brousse, le surpâturage et la coupe du bois pour le charbon réduisent le couvert végétal et exposent les sols dior à l’érosion.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Comment appelle-t-on les sols sableux du Bassin arachidier adaptés à l’arachide et au mil ?', options: ['Les sols dior', 'Les tannes', 'Les granites', 'Les basaltes'], correctIndex: 0, explanation: 'Les sols dior sont des sols ferrugineux sableux meubles typiques du Bassin arachidier.' },
      { id: 'q2', question: 'Quelle formation végétale domine dans le Nord sahélien (Ferlo) ?', options: ['La forêt dense équatoriale', 'La steppe à épineux', 'La mangrove', 'La toundra'], correctIndex: 1, explanation: 'La faible pluviométrie du Nord favorise la steppe à acacias et épineux.' },
      { id: 'q3', question: 'Quel arbre pousse les racines dans l’eau saumâtre des estuaires (mangrove) ?', options: ['Le palétuvier', 'Le baobab', 'Le rônier', 'Le sapin'], correctIndex: 0, explanation: 'La mangrove est formée de palétuviers adaptés aux eaux salées et saumâtres.' },
      { id: 'q4', question: 'Pourquoi plante-t-on des filaos le long de la Grande Côte ?', options: ['Pour fixer les dunes de sable et protéger les cultures des Niayes', 'Pour produire du riz', 'Pour faire du sel', 'Pour refroidir l’océan'], correctIndex: 0, explanation: 'La bande de filaos freine le vent marin et empêche l’ensablement des cuvettes maraîchères.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Associer végétation et région', statement: 'Associer Ferlo, Bassin arachidier, Basse-Casamance avec : savane à baobabs, mangrove/forêt claire, steppe à épineux.', solution: 'Ferlo → steppe à épineux ; Bassin arachidier → savane à baobabs ; Basse-Casamance → mangrove et forêt claire.' },
      { id: 'ex2', title: 'Exercice 2 : Que sont les tannes ?', statement: 'Définir un tanne et expliquer où on le rencontre.', solution: 'Un tanne est une étendue de sol nu sursalé formée en arrière des mangroves (Sine-Saloum, Casamance).' },
      { id: 'ex3', title: 'Exercice 3 : Arbre utile', statement: 'Citer un arbre protecteur des champs au Sénégal.', solution: 'Le kad (Faidherbia albida), qui perd ses feuilles en hivernage (laissant passer la lumière pour les cultures) et fertilise le sol.' }
    ],
    memo: ['Sols : dior (Bassin arachidier), hydromorphes (waalo), tannes (salés).', 'Végétation N → S : steppe → savane → forêt claire + mangrove sur les estuaires.'],
    lexicon: [
      { term: 'Mangrove', def: 'Forêt de palétuviers poussant dans la vase des estuaires salés tropicaux.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-06-hydrographie',
    part: 'Partie 2 : Chapitre I — Les aspects physiques',
    chapter: 'Chapitre I : Aspects physiques',
    title: 'L’hydrographie',
    description: 'Grands fleuves (Sénégal, Gambie, Casamance, Sine-Saloum), lacs (lac de Guiers, lac Retba), nappes souterraines et aménagements hydrauliques (Diama, Manantali).',
    duration: '1 h',
    tags: ['Hydrographie', 'Fleuve Sénégal', 'Lac de Guiers', 'Barrages'],
    objectives: [
      'Localiser les principaux fleuves (Sénégal, Gambie, Casamance) et lacs (Guiers, Retba) du Sénégal.',
      'Expliquer le régime tropical des cours d’eau (hautes eaux en hivernage, étiage en saison sèche).',
      'Montrer l’importance du lac de Guiers et des barrages de Diama et Manantali.'
    ],
    prerequisites: ['Connaître les saisons climatiques du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les grands fleuves venus du Fouta-Djalon',
        paragraphs: [
          'Les deux plus grands fleuves du pays prennent leur source dans le massif arrosé du Fouta-Djalon (Guinée) : le fleuve Sénégal (1 790 km, frontière nord avec la Mauritanie, grossi par la Falémé) et le fleuve Gambie (qui traverse Tambacounda et Kédougou avant d’entrer en Gambie).',
          'Au Sud, le fleuve Casamance (300 km) naît au Sénégal ; au centre, le Sine et le Saloum sont d’anciens fleuves envahis par la mer (bras de mer salés).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Lacs et nappes souterraines',
        paragraphs: [
          'Le lac de Guiers (au Nord-Ouest, alimenté par le fleuve Sénégal via la Taouey) constitue le plus grand réservoir d’eau douce du pays et approvisionne Dakar en eau potable.',
          'Le lac Retba (Lac Rose) est célèbre pour sa forte salinité. En profondeur, le sous-sol sénégalais recèle d’importantes nappes aquifères (nappe du Maastrichtien).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Maîtriser l’eau : Diama et Manantali',
        paragraphs: [
          'Les fleuves ont un régime irrégulier (crue d’août à octobre, basses eaux ou étiage d’avril à juin). L’OMVS (Organisation pour la mise en valeur du fleuve Sénégal) a construit le barrage anti-sel de Diama (près de Saint-Louis) et le barrage-réservoir hydroélectrique de Manantali (au Mali) pour irriguer les rizières, produire de l’électricité et alimenter les villes.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Dans quel massif montagneux prennent source les fleuves Sénégal et Gambie ?', options: ['Le Fouta-Djalon (Guinée)', 'L’Atlas', 'Le Kilimandjaro', 'Les Mamelles'], correctIndex: 0, explanation: 'Le Fouta-Djalon est surnommé le « château d’eau de l’Afrique de l’Ouest ».' },
      { id: 'q2', question: 'Quel lac constitue le principal réservoir d’eau douce alimentant Dakar ?', options: ['Le Lac Rose', 'Le lac de Guiers', 'Le lac Tanma', 'Le lac Victoria'], correctIndex: 1, explanation: 'Le lac de Guiers (relié au fleuve Sénégal) fournit une grande part de l’eau potable de Dakar.' },
      { id: 'q3', question: 'Quel est le rôle principal du barrage de Diama ?', options: ['Produire du pétrole', 'Empêcher la remontée de l’eau salée de la mer dans le fleuve Sénégal', 'Relier Dakar à Gorée', 'Creuser des mines d’or'], correctIndex: 1, explanation: 'Diama est un barrage anti-sel protégeant l’eau douce du bas fleuve et du lac de Guiers.' },
      { id: 'q4', question: 'Que signifie « étiage » pour un fleuve ?', options: ['Sa période de plus basses eaux', 'Sa plus grande inondation', 'Son embouchure', 'Sa source'], correctIndex: 0, explanation: 'L’étiage correspond au niveau minimal du fleuve en fin de saison sèche.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Diama et Manantali', statement: 'Distinguere le rôle du barrage de Diama (Sénégal) de celui de Manantali (Mali).', solution: 'Diama bloque la remontée de l’eau salée de l’océan ; Manantali stocke l’eau, régularise le débit, permet l’irrigation toute l’année et produit de l’électricité.' },
      { id: 'ex2', title: 'Exercice 2 : Le Sine-Saloum', statement: 'Pourquoi l’eau du Saloum à Kaolack est-elle salée ?', solution: 'Parce que son débit d’eau douce est très faible et que la marée de l’océan Atlantique remonte loin à l’intérieur des terres.' },
      { id: 'ex3', title: 'Exercice 3 : Eau potable à Dakar', statement: 'Citer les deux sources principales d’eau potable de la région de Dakar.', solution: 'Les eaux de surface du lac de Guiers (traitées à Keur Momar Sarr / Ngnith) et les nappes souterraines.' }
    ],
    memo: ['Fleuves Sénégal et Gambie ← Fouta-Djalon ; Casamance, Sine-Saloum.', 'Lac de Guiers = réservoir d’eau douce ; Diama = barrage anti-sel ; Manantali = réservoir + hydroélectricité.'],
    lexicon: [
      { term: 'Étiage', def: 'Niveau le plus bas d’un cours d’eau pendant la saison sèche.' },
      { term: 'Nappe phréatique', def: 'Réserve d’eau souterraine peu profonde alimentée par les pluies.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-07-ecosystemes',
    part: 'Partie 2 : Chapitre I — Les aspects physiques',
    chapter: 'Chapitre I : Aspects physiques',
    title: 'Les écosystèmes',
    description: 'Grands écosystèmes du Sénégal (Niayes, mangrove, steppe du Ferlo, savane du Niokolo-Koba, deltas), équilibres naturels et parcs nationaux de protection.',
    duration: '1 h',
    tags: ['Écosystèmes', 'Niayes', 'Niokolo-Koba', 'Djoudj'],
    objectives: [
      'Définir un écosystème et identifier les principaux écosystèmes du Sénégal.',
      'Expliquer les interactions entre milieu physique, flore, faune et activités humaines.',
      'Citer les grands parcs nationaux et réserves qui protègent la biodiversité sénégalaise.'
    ],
    prerequisites: ['Connaître la définition d’un écosystème (SVT) et les paysages du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Diversité des écosystèmes sénégalais',
        paragraphs: [
          'Un écosystème associe un milieu de vie (biotope) et les êtres vivants qui y habitent (biocénose). Grâce à sa variété climatique et littorale, le Sénégal possède des écosystèmes très riches : les Niayes (dépressions humides fertiles entre dunes de la Grande Côte), le delta du fleuve Sénégal, la steppe du Ferlo, la mangrove du Saloum et de Casamance, et la savane boisée du Sud-Est.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Des aires protégées d’importance mondiale',
        table: {
          headers: ['Parc / Réserve', 'Localisation', 'Richesse protégée'],
          rows: [
            ['Parc national du Niokolo-Koba', 'Sud-Est (Tamba / Kédougou)', 'Grande faune de savane (lions, éléphants, chimpanzés, hippopotames)'],
            ['Parc des Oiseaux du Djoudj', 'Delta du fleuve Sénégal (Nord)', 'Millions d’oiseaux migrateurs (pélicans, flamants)'],
            ['Parc du Delta du Saloum', 'Centre-Ouest', 'Mangroves, lamantins, oiseaux marins, tortues'],
            ['Parc de la Langue de Barbarie / Îles de la Madeleine', 'Littoral', 'Oiseaux marins et écosystèmes côtiers']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Menaces et préservation',
        paragraphs: [
          'L’urbanisation rapide (sur les Niayes), la pollution, les feux de brousse et le braconnage menacent ces équilibres. La création de réserves communautaires et l’écotourisme aident à concilier protection et revenus locaux.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel parc national du Sud-Est abrite lions, chimpanzés et hippopotames ?', options: ['Le Djoudj', 'Le Niokolo-Koba', 'Les Madeleines', 'Hann'], correctIndex: 1, explanation: 'Le Parc national du Niokolo-Koba est le plus grand parc animalier du Sénégal.' },
      { id: 'q2', question: 'Pour quelle richesse le Parc national du Djoudj (au Nord) est-il mondialement célèbre ?', options: ['Ses oiseaux migrateurs', 'Ses volcans', 'Ses mines d’or', 'Ses gratte-ciel'], correctIndex: 0, explanation: 'Le Djoudj est l’un des premiers sanctuaires ornithologiques au monde.' },
      { id: 'q3', question: 'Que sont les Niayes ?', options: ['Des montagnes rocheuses', 'Des cuvettes humides fertiles situées entre les dunes de la Grande Côte', 'Des déserts de sel', 'Des barrages'], correctIndex: 1, explanation: 'Les Niayes concentrent l’essentiel du maraîchage sénégalais.' },
      { id: 'q4', question: 'Quel équilibre constitue un écosystème ?', options: ['Uniquement des roches', 'Un milieu physique + les êtres vivants en interaction', 'Uniquement des routes', 'Des immeubles'], correctIndex: 1, explanation: 'Écosystème = biotope (milieu) + biocénose (êtres vivants) et leurs relations.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Associer parc et région', statement: 'Associer Djoudj, Niokolo-Koba, Delta du Saloum à leur région géographique.', solution: 'Djoudj : Nord (delta du Sénégal) ; Niokolo-Koba : Sud-Est ; Delta du Saloum : Centre-Ouest.' },
      { id: 'ex2', title: 'Exercice 2 : Menaces sur les Niayes', statement: 'Pourquoi faut-il protéger la zone des Niayes contre l’urbanisation anarchique ?', solution: 'Parce que les Niayes abritent des zones humides rares et produisent une grande part des légumes du Sénégal.' },
      { id: 'ex3', title: 'Exercice 3 : Rôle de la mangrove', statement: 'Citer deux utilités écologiques de la mangrove.', solution: 'Elle sert de nurserie pour les poissons et crevettes et protège les côtes contre l’érosion marine.' }
    ],
    memo: ['Écosystèmes clés : Niayes, mangrove (Saloum/Casamance), steppe (Ferlo), savane (Niokolo-Koba).', 'Parcs majeurs : Niokolo-Koba, Djoudj, Delta du Saloum.'],
    lexicon: [
      { term: 'Biodiversité', def: 'Diversité des espèces vivantes et des écosystèmes d’un territoire.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-08-peuplement-langues-religions',
    part: 'Partie 3 : Chapitre II — Les aspects humains',
    chapter: 'Chapitre II : Aspects humains',
    title: 'Mise en place du peuplement, composition, peuples, langues et religions',
    description: 'Origines du peuplement du Sénégal, principaux groupes ethnolinguistiques (Wolof, Pulaar, Sérère, Diola, Mandingue, Soninké...), langues nationales et coexistence religieuse.',
    duration: '1 h',
    tags: ['Peuplement', 'Langues nationales', 'Religions', 'Cohésion'],
    objectives: [
      'Rappeler les origines anciennes et diverses du peuplement du Sénégal.',
      'Citer les principaux peuples et langues nationales (ainsi que le français, langue officielle).',
      'Expliquer la coexistence pacifique des religions (islam, christianisme, religions traditionnelles).'
    ],
    prerequisites: ['Connaître l’histoire ancienne du peuplement de la Sénégambie.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Une population diverse issue de brassages anciens',
        paragraphs: [
          'La population sénégalaise résulte de rencontres anciennes entre premiers occupants et vagues migratoires venues du Sahara, de la vallée du fleuve Sénégal et du Mandé.',
          'Les principaux groupes sont les Wolofs (environ 40 %, incluant les Lébous), les Halpulaar/Peuls et Toucouleurs (~24 %), les Sérères (~15 %), les Diolas (~5 %), les Mandingues/Socés (~4 %), les Soninkés, ainsi que les minorités du Sud-Est (Bassaris, Bédiks, Coniaguis).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Langues officielles et nationales',
        paragraphs: [
          'Le français est la langue officielle de l’administration et de l’enseignement. À ses côtés, de nombreuses langues nationales sont reconnues et codifiées (wolof, pulaar, sérère, diola, mandingue, soninké, hassanya, balante, etc.), le wolof jouant un rôle majeur de langue véhiculaire.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Religions et dialogue interreligieux',
        paragraphs: [
          'Le Sénégal est une république laïque où coexistent pacifiquement l’islam (environ 94 à 95 % de la population, organisé notamment autour de grandes confréries comme la Tidjaniyya, le Mouridisme, la Qadiriyya et les Layènes), le christianisme (environ 4 à 5 %, surtout catholique) et des pratiques traditionnelles.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est la langue officielle du Sénégal ?', options: ['Le wolof', 'Le français', 'L’anglais', 'L’arabe'], correctIndex: 1, explanation: 'Le français est la langue officielle, aux côtés des langues nationales.' },
      { id: 'q2', question: 'Quelle langue nationale sert le plus souvent de langue d’échange (véhiculaire) dans le pays ?', options: ['Le wolof', 'Le bassari', 'Le latin', 'Le portugais'], correctIndex: 0, explanation: 'Le wolof est parlé et compris par la très grande majorité de la population.' },
      { id: 'q3', question: 'Comment caractérise-t-on les relations entre musulmans et chrétiens au Sénégal ?', options: ['Par des guerres permanentes', 'Par une coexistence pacifique et un dialogue constant', 'Par une séparation totale', 'Par l’interdiction des fêtes'], correctIndex: 1, explanation: 'Le dialogue islamo-chrétien et la parenté à plaisanterie renforcent la paix sociale.' },
      { id: 'q4', question: 'Quel principe inscrit dans la Constitution garantit le respect de toutes les croyances ?', options: ['La laïcité de la République', 'La monarchie', 'Le monopole', 'La féodalité'], correctIndex: 0, explanation: 'Le Sénégal est une République laïque, démocratique et sociale.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Langue officielle vs langues nationales', statement: 'Expliquer la différence entre langue officielle et langue nationale au Sénégal.', solution: 'La langue officielle (le français) est utilisée dans les textes officiels et l’administration ; les langues nationales (wolof, pulaar, sérère, diola, mandingue, soninké...) sont les langues maternelles et culturelles du pays.' },
      { id: 'ex2', title: 'Exercice 2 : Facteurs d’unité', statement: 'Citer deux facteurs qui renforcent l’entente entre les différentes communautés du Sénégal.', solution: 'La parenté à plaisanterie (kal), les mariages interethniques, le respect mutuel lors des fêtes religieuses et la laïcité de l’État.' },
      { id: 'ex3', title: 'Exercice 3 : Confréries', statement: 'Citer trois grandes confréries musulmanes présentes au Sénégal.', solution: 'La Tidjaniyya, le Mouridisme, la Qadiriyya et les Layènes.' }
    ],
    memo: ['Peuples principaux : Wolofs, Halpulaar, Sérères, Diolas, Mandingues, Soninkés...', 'Français = langue officielle ; nombreuses langues nationales (wolof véhiculaire).', 'État laïc ; coexistence pacifique islam (~95 %), christianisme (~4-5 %) et traditions.'],
    lexicon: [
      { term: 'Langue véhiculaire', def: 'Langue utilisée comme moyen de communication commun entre des personnes de langues maternelles différentes.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-09-accroissement-population',
    part: 'Partie 3 : Chapitre II — Les aspects humains',
    chapter: 'Chapitre II : Aspects humains',
    title: 'L’accroissement de la population',
    description: 'Évolution rapide de la population sénégalaise (environ 18 millions d’habitants selon le RGPH-5 de 2023), forte natalité, baisse de la mortalité et taux d’accroissement naturel élevé.',
    duration: '1 h',
    tags: ['Démographie', 'Natalité', 'Mortalité', 'Accroissement naturel'],
    objectives: [
      'Calculer le taux d’accroissement naturel (TAN = taux de natalité - taux de mortalité).',
      'Expliquer les causes de la croissance démographique rapide du Sénégal.',
      'Identifier les défis posés par cette croissance (écoles, santé, emploi, eau, logement).'
    ],
    prerequisites: ['Savoir calculer un pourcentage ou un taux pour 1 000 (‰).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Une croissance démographique soutenue',
        paragraphs: [
          'La population du Sénégal est passée d’environ 3 millions d’habitants en 1960 à près de 13,5 millions en 2013 et environ 18 millions lors du recensement de 2023 (RGPH-5). Elle double environ tous les 25 à 30 ans.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Pourquoi la population augmente-t-elle vite ?',
        paragraphs: [
          'L’accroissement naturel dépend de la différence entre la natalité (naissances) et la mortalité (décès). Au Sénégal, la natalité reste élevée (environ 32 à 34 ‰, soit plus de 4 enfants par femme en moyenne), alors que la mortalité a fortement reculé (environ 5 à 7 ‰) grâce aux progrès de la médecine, à la vaccination et à l’accès à l’eau potable.'
        ],
        formula: 'Taux d’accroissement naturel = Taux de natalité − Taux de mortalité (≈ +2,7 % par an)'
      },
      {
        id: 'sec-3',
        title: '3. Conséquences et défis',
        paragraphs: [
          'Cette croissance rapide exige de construire chaque année davantage de salles de classe, de postes de santé, de logements et de créer des centaines de milliers d’emplois.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Comment calcule-t-on le taux d’accroissement naturel ?', options: ['Natalité + Mortalité', 'Natalité - Mortalité', 'Natalité × Mortalité', 'Population / Superficie'], correctIndex: 1, explanation: 'L’accroissement naturel est la différence entre les naissances et les décès.' },
      { id: 'q2', question: 'Quelle est la cause principale de la baisse de la mortalité au Sénégal ?', options: ['Le manque d’eau', 'Les progrès médicaux, la vaccination et l’hygiène', 'La baisse des naissances', 'L’émigration'], correctIndex: 1, explanation: 'La vaccination et les soins de santé ont fait fortement reculer la mortalité.' },
      { id: 'q3', question: 'Quelle était la population du Sénégal au recensement de 2023 (RGPH-5) ?', options: ['Environ 5 millions', 'Environ 18 millions', 'Environ 60 millions', 'Environ 2 millions'], correctIndex: 1, explanation: 'Le RGPH-5 de 2023 a recensé environ 18 millions d’habitants.' },
      { id: 'q4', question: 'Quel défi majeur pose un fort accroissement démographique ?', options: ['Fermer des écoles', 'Augmenter les infrastructures (écoles, hôpitaux, emplois, eau)', 'Réduire les cultures', 'Manquer d’élèves'], correctIndex: 1, explanation: 'Il faut répondre aux besoins croissants d’éducation, de santé et d’emploi.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer un taux d’accroissement', statement: 'Dans une commune, le taux de natalité est de 34 ‰ et le taux de mortalité est de 6 ‰. Calculer le taux d’accroissement naturel (en ‰ et en %).', solution: '34 ‰ - 6 ‰ = 28 ‰, soit 2,8 % par an.' },
      { id: 'ex2', title: 'Exercice 2 : Facteurs de natalité', statement: 'Citer deux facteurs culturels ou sociaux qui expliquent le maintien d’une natalité élevée.', solution: 'La valorisation de la famille nombreuse et la précocité relative des mariages (même si elle recule en ville avec la scolarisation des filles).' },
      { id: 'ex3', title: 'Exercice 3 : Besoins d’une ville', statement: 'Si la population d’une ville double en 25 ans, que faut-il prévoir ?', solution: 'Doubler les capacités en eau potable, assainissement, écoles, centres de santé et transports.' }
    ],
    memo: ['Population ≈ 18 millions (2023).', 'Accroissement naturel = Natalité - Mortalité (≈ 2,7 %/an) : natalité élevée + mortalité en baisse.'],
    lexicon: [
      { term: 'Taux de natalité', def: 'Nombre de naissances vivantes pour 1 000 habitants au cours d’une année.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-10-structures-population',
    part: 'Partie 3 : Chapitre II — Les aspects humains',
    chapter: 'Chapitre II : Aspects humains',
    title: 'Les structures de la population',
    description: 'Pyramide des âges du Sénégal (base très large, extrême jeunesse : plus de la moitié a moins de 20 ans), répartition par sexe et répartition par secteurs d’activité.',
    duration: '1 h',
    tags: ['Pyramide des âges', 'Jeunesse', 'Secteurs d’activité', 'Population active'],
    objectives: [
      'Lire et interpréter la pyramide des âges du Sénégal (base large, sommet effilé).',
      'Comparer la répartition par âge (jeunes, adultes, personnes âgées) et par sexe.',
      'Distinguer les trois secteurs d’activité économique (primaire, secondaire, tertiaire).'
    ],
    prerequisites: ['Connaître la forte natalité du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Une pyramide des âges à base très large',
        paragraphs: [
          'La pyramide des âges représente la population par tranches d’âge et par sexe (hommes à gauche, femmes à droite).',
          'Celle du Sénégal a la forme d’un triangle à base très large (forte natalité) et à sommet pointu : plus de 50 % des Sénégalais ont moins de 20 ans, tandis que les plus de 65 ans représentent moins de 4 %. Il y a quasiment autant d’hommes que de femmes (environ 50 % chacun).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Répartition socioprofessionnelle (secteurs d’activité)',
        table: {
          headers: ['Secteur', 'Activités', 'Place au Sénégal'],
          rows: [
            ['Primaire', 'Agriculture, élevage, pêche, sylviculture', 'Occupe encore près de la moitié des actifs (surtout en milieu rural)'],
            ['Secondaire', 'Industries, artisanat de transformation, BTP', 'En croissance mais encore minoritaire (~15 %)'],
            ['Tertiaire', 'Commerce, transports, tourisme, administration, services', 'Très dynamique en ville et dans l’économie informelle (~35 %+)']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Population active et dépendance',
        paragraphs: [
          'En raison de la jeunesse de la population, chaque actif adulte doit subvenir aux besoins de nombreux enfants scolarisés ou en bas âge.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle forme a la pyramide des âges du Sénégal ?', options: ['Un cylindre droit', 'Un triangle à base très large et sommet pointu', 'Une pyramide inversée', 'Un carré'], correctIndex: 1, explanation: 'Base large = beaucoup de jeunes ; sommet pointu = peu de personnes très âgées.' },
      { id: 'q2', question: 'Environ quelle proportion de la population sénégalaise a moins de 20 ans ?', options: ['10 %', 'Plus de 50 %', '85 %', '25 %'], correctIndex: 1, explanation: 'Plus de la moitié de la population a moins de 20 ans.' },
      { id: 'q3', question: 'Dans quel secteur classe-t-on la pêche et l’agriculture ?', options: ['Secteur primaire', 'Secteur secondaire', 'Secteur tertiaire', 'Secteur quaternaire'], correctIndex: 0, explanation: 'Le secteur primaire regroupe l’exploitation directe des ressources naturelles.' },
      { id: 'q4', question: 'Dans quel secteur classe-t-on le commerce et les transports ?', options: ['Primaire', 'Secondaire', 'Tertiaire', 'Agricole'], correctIndex: 2, explanation: 'Le secteur tertiaire regroupe les services, le commerce et les transports.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Lire une pyramide des âges', statement: 'Que signifie une base très large sur une pyramide des âges ?', solution: 'Elle indique une forte natalité et une population très jeune.' },
      { id: 'ex2', title: 'Exercice 2 : Classer des métiers', statement: 'Classer dans le secteur primaire, secondaire ou tertiaire : pêcheur, maçon, enseignante, cultivateur, commerçant, couturier.', solution: 'Primaire : pêcheur, cultivateur. Secondaire : maçon, couturier. Tertiaire : enseignante, commerçant.' },
      { id: 'ex3', title: 'Exercice 3 : Taux de dépendance', statement: 'Pourquoi la charge financière par actif est-elle lourde au Sénégal ?', solution: 'Parce que la proportion de jeunes de moins de 15 ans à nourrir et scolariser est très élevée par rapport aux adultes en âge de travailler.' }
    ],
    memo: ['Pyramide en triangle large : > 50 % ont moins de 20 ans.', '3 secteurs : primaire (terre/mer), secondaire (transformation), tertiaire (services/commerce).'],
    lexicon: [
      { term: 'Pyramide des âges', def: 'Graphique montrant la répartition d’une population par âge et par sexe.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-11-repartition-population',
    part: 'Partie 3 : Chapitre II — Les aspects humains',
    chapter: 'Chapitre II : Aspects humains',
    title: 'La répartition géographique de la population',
    description: 'Calcul de la densité de population, forts contrastes entre l’Ouest surpeuplé (Dakar, Thiès, Diourbel) et l’Est/Nord-Est faiblement peuplé (Ferlo, Kédougou), et facteurs explicatifs.',
    duration: '1 h',
    tags: ['Densité', 'Répartition', 'Dakar', 'Ferlo'],
    objectives: [
      'Calculer la densité moyenne de population (habitants / km²).',
      'Décrire l’inégale répartition de la population entre l’Ouest (littoral et Bassin arachidier) et l’Est.',
      'Expliquer les facteurs historiques, climatiques et économiques de ces contrastes.'
    ],
    prerequisites: ['Connaître la superficie (196 722 km²) et les régions du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Une densité moyenne en hausse mais très inégale',
        paragraphs: [
          'La densité moyenne du Sénégal est d’environ 92 habitants/km² (18 000 000 ÷ 196 722). Mais cette moyenne cache d’énormes écarts entre les régions.'
        ],
        formula: 'Densité (hab./km²) = Population totale / Superficie (en km²)'
      },
      {
        id: 'sec-2',
        title: '2. Des zones très peuplées face à des zones peu denses',
        paragraphs: [
          'Les régions de l’Ouest et du Centre-Ouest concentrent l’essentiel des habitants : Dakar (plus de 4 millions d’habitants sur seulement 547 km², soit > 7 000 hab./km² !), Thiès, Diourbel (avec Touba) et Kaolack.',
          'À l’opposé, le Nord-Est et le Sud-Est (Louga-Ferlo, Matam, Tambacounda, Kédougou) ont de très faibles densités (souvent 10 à 30 hab./km²).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Pourquoi ces déséquilibres ?',
        paragraphs: [
          'Ces écarts s’expliquent par l’histoire (développement portuaire, ferroviaire et arachidier à l’Ouest), le climat plus doux du littoral, la concentration des usines et services à Dakar, et à l’inverse l’aridité du Ferlo ou l’enclavement historique du Sud-Est.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Comment calcule-t-on la densité de population ?', options: ['Superficie ÷ Population', 'Population ÷ Superficie (hab./km²)', 'Natalité - Mortalité', 'Population × Superficie'], correctIndex: 1, explanation: 'La densité mesure le nombre moyen d’habitants par kilomètre carré.' },
      { id: 'q2', question: 'Quelle région concentre environ le quart de la population sur moins de 0,3 % du territoire ?', options: ['Tambacounda', 'Dakar', 'Kédougou', 'Matam'], correctIndex: 1, explanation: 'La région de Dakar dépasse 7 000 habitants au km².' },
      { id: 'q3', question: 'Quelles zones du Sénégal ont les plus faibles densités ?', options: ['Dakar et Thiès', 'Le Ferlo et le Sud-Est (Tambacounda, Kédougou)', 'Diourbel et Kaolack', 'La Petite Côte'], correctIndex: 1, explanation: 'L’intérieur semi-aride (Ferlo) et le Sud-Est restent faiblement peuplés.' },
      { id: 'q4', question: 'Quel facteur historique a favorisé le peuplement du Centre-Ouest ?', options: ['L’économie arachidière et le chemin de fer Dakar-Bamako', 'Les mines de diamant', 'Les volcans', 'La neige'], correctIndex: 0, explanation: 'L’arachide, le rail et les ports ont attiré la population vers le Centre-Ouest et l’Ouest.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer deux densités', statement: 'Une région A compte 4 000 000 hab. sur 550 km² ; une région B compte 980 000 hab. sur 42 364 km². Calculer leurs densités arrondies.', solution: 'Région A : 4 000 000 ÷ 550 ≈ 7 273 hab./km².\nRégion B : 980 000 ÷ 42 364 ≈ 23 hab./km².' },
      { id: 'ex2', title: 'Exercice 2 : Facteurs attractifs de Dakar', statement: 'Citer trois raisons qui attirent la population vers Dakar et Thiès.', solution: '1) Concentration des emplois, usines et commerces ; 2) Présence des universités et grands hôpitaux ; 3) Climat littoral plus doux et équipements de transport.' },
      { id: 'ex3', title: 'Exercice 3 : Conséquence de l’hyper-concentration', statement: 'Citer deux problèmes posés par la très forte densité de Dakar.', solution: 'Embouteillages, cherté des logements, saturation des réseaux d’assainissement et pression sur l’emploi.' }
    ],
    memo: ['Densité = Population / Superficie (moyenne ≈ 92 hab./km²).', 'Très dense à l’Ouest (Dakar > 7 000 hab./km², Thiès, Diourbel) ; faible à l’Est et dans le Ferlo.'],
    lexicon: [
      { term: 'Densité de population', def: 'Nombre moyen d’habitants vivant sur une surface d’un kilomètre carré (hab./km²).' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-12-mobilite-population',
    part: 'Partie 3 : Chapitre II — Les aspects humains',
    chapter: 'Chapitre II : Aspects humains',
    title: 'La mobilité de la population',
    description: 'Migrations internes (exode rural, migrations saisonnières des navétanes et transhumance) et émigration internationale (Afrique, Europe, Amérique), causes et impact économique (transferts de fonds, fuite des cerveaux).',
    duration: '1 h',
    tags: ['Migrations', 'Exode rural', 'Diaspora', 'Transhumance'],
    objectives: [
      'Distinguer les migrations internes (exode rural, saisonnières) et les migrations internationales.',
      'Expliquer les causes économiques, climatiques et scolaires des déplacements de population.',
      'Analyser les effets positifs (transferts financiers, investissements) et négatifs (perte de bras valides, migration clandestine).'
    ],
    prerequisites: ['Connaître l’inégale répartition de la population au Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les migrations internes',
        paragraphs: [
          'À l’intérieur du pays, on observe un exode rural massif : des jeunes quittent les campagnes en saison sèche (ou définitivement) vers Dakar, Touba, Thiès ou Mbour pour trouver du travail ou poursuivre leurs études.',
          'On note aussi des migrations saisonnières agricoles et la transhumance des éleveurs du Ferlo vers le Sud pendant la saison sèche.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. L’émigration internationale (la diaspora)',
        paragraphs: [
          'Le Sénégal est à la fois un pays d’accueil (ressortissants d’Afrique de l’Ouest) et un pays de forte émigration vers d’autres pays africains (Côte d’Ivoire, Gabon, Maroc), l’Europe (France, Italie, Espagne) et l’Amérique du Nord (États-Unis, Canada).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Conséquences des migrations',
        paragraphs: [
          'Positivement, les transferts d’argent de la diaspora soutiennent des millions de familles et financent des écoles, forages et logements. Négativement, les campagnes perdent leurs jeunes bras valides, le pays subit parfois une fuite des diplômés, et l’émigration irrégulière par mer ou désert expose à des drames humains.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Comment appelle-t-on le départ durable des habitants des campagnes vers les villes ?', options: ['La transhumance', 'L’exode rural', 'Le reboisement', 'L’hivernage'], correctIndex: 1, explanation: 'L’exode rural désigne le mouvement des ruraux vers les centres urbains.' },
      { id: 'q2', question: 'Qu’est-ce que la transhumance ?', options: ['Un voyage en avion', 'Le déplacement saisonnier des troupeaux à la recherche d’eau et de pâturages', 'L’exode vers l’Europe', 'La construction de barrages'], correctIndex: 1, explanation: 'Les éleveurs déplacent leurs troupeaux selon les saisons.' },
      { id: 'q3', question: 'Quel est l’un des principaux apports positifs de la diaspora sénégalaise ?', options: ['Les transferts financiers pour les familles et les projets locaux', 'La désertification', 'La baisse des écoles', 'L’enclavement'], correctIndex: 0, explanation: 'Les envois de fonds de la diaspora représentent une source majeure de revenus et d’investissements.' },
      { id: 'q4', question: 'Quel danger grave présente l’émigration clandestine par pirogue ?', options: ['Aucun danger', 'Des naufrages et pertes de vies humaines en mer', 'La hausse des pluies', 'La surpopulation rurale'], correctIndex: 1, explanation: 'Les traversées clandestines sont extrêmement périlleuses.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Causes de l’exode rural', statement: 'Citer deux raisons qui poussent les jeunes ruraux vers les villes.', solution: '1) Le manque d’emplois hors saison des pluies et la baisse des rendements agricoles. 2) La recherche de revenus, de formations ou d’équipements urbains.' },
      { id: 'ex2', title: 'Exercice 2 : Bilan de la diaspora', statement: 'Donner un avantage et une limite de l’émigration internationale pour le Sénégal.', solution: 'Avantage : transferts d’argent soutenant les familles et infrastructures villageoises. Limite : perte de jeunes actifs et de cadres formés (fuite des cerveaux).' },
      { id: 'ex3', title: 'Exercice 3 : Alternatives locales', statement: 'Comment retenir les jeunes dans les zones rurales ?', solution: 'En développant l’agriculture irriguée toute l’année, les fermes avicoles/maraîchères, les centres de formation professionnelle et l’accès à l’électricité.' }
    ],
    memo: ['Migrations internes : exode rural + transhumance.', 'Diaspora : Afrique, Europe, Amérique ; transferts de fonds importants mais risques de la migration irrégulière.'],
    lexicon: [
      { term: 'Exode rural', def: 'Départ des populations des campagnes vers les villes.' },
      { term: 'Diaspora', def: 'Ensemble des ressortissants d’un pays installés à l’étranger.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-13-les-villes',
    part: 'Partie 3 : Chapitre II — Les aspects humains',
    chapter: 'Chapitre II : Aspects humains',
    title: 'Les villes',
    description: 'Croissance urbaine rapide (près de la moitié de la population vit en ville), macrocéphalie de Dakar, grandes agglomérations (Touba, Thiès, Kaolack, Saint-Louis, Ziguinchor) et défis urbains.',
    duration: '1 h',
    tags: ['Villes', 'Urbanisation', 'Dakar', 'Touba', 'Défis urbains'],
    objectives: [
      'Mesurer le niveau d’urbanisation du Sénégal et expliquer la croissance rapide des villes.',
      'Classer les principales villes selon leurs fonctions (capitale, religieuse, portuaire, carrefour).',
      'Identifier les problèmes d’une croissance urbaine mal maîtrisée et les solutions (villes nouvelles comme Diamniadio).'
    ],
    prerequisites: ['Connaître l’exode rural et la répartition de la population.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Une urbanisation rapide mais déséquilibrée',
        paragraphs: [
          'Près de 47 à 50 % des Sénégalais vivent aujourd’hui en milieu urbain. La croissance des villes est alimentée par l’accroissement naturel et l’exode rural.',
          'Le réseau urbain est dominé par l’agglomération de Dakar (macrocéphalie : Dakar concentre l’essentiel des industries, ministères, universités et commerces), suivie de Touba (2e ville du pays), Thiès, Pikine/Guédiawaye, Kaolack, Saint-Louis, Mbour et Ziguinchor.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Fonctions des principales villes',
        table: {
          headers: ['Ville', 'Fonction dominante'],
          rows: [
            ['Dakar', 'Capitale politique, économique, portuaire et universitaire'],
            ['Touba', 'Métropole religieuse et grand centre commercial'],
            ['Thiès', 'Carrefour ferroviaire, routier et pôle universitaire/industriel'],
            ['Saint-Louis', 'Ancienne capitale historique, pêche, tourisme et université'],
            ['Kaolack / Ziguinchor', 'Carrefours commerciaux et pôles régionaux']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Problèmes urbains et aménagements',
        paragraphs: [
          'L’étalement urbain entraîne des quartiers non lotis, des embouteillages, des difficultés d’accès à l’eau ou à l’assainissement (inondations en banlieue). Pour désengorger Dakar, l’État développe le pôle urbain de Diamniadio et modernise les transports (TER, BRT).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Que désigne le terme « macrocéphalie » à propos de Dakar ?', options: ['Une ville sans habitants', 'La concentration excessive de la population et des activités dans la capitale', 'Une ville située en montagne', 'Un port de pêche uniquement'], correctIndex: 1, explanation: 'Dakar concentre une part très disproportionnée du poids démographique et économique du pays.' },
      { id: 'q2', question: 'Quelle est aujourd’hui la deuxième agglomération du Sénégal par sa population ?', options: ['Ziguinchor', 'Touba', 'Kédougou', 'Matam'], correctIndex: 1, explanation: 'Touba est devenue la deuxième ville la plus peuplée du Sénégal après l’agglomération dakaroise.' },
      { id: 'q3', question: 'Quel pôle urbain a été créé pour désengorger Dakar ?', options: ['Diamniadio', 'Podor', 'Bakel', 'Vélingara'], correctIndex: 0, explanation: 'Diamniadio accueille des ministères, universités, logements et zones industrielles.' },
      { id: 'q4', question: 'Quel transport moderne relie Dakar à Diamniadio ?', options: ['Le Train Express Régional (TER)', 'Le métro souterrain', 'Le téléphérique', 'Le tramway à vapeur'], correctIndex: 0, explanation: 'Le TER relie Dakar à Diamniadio (et vers l’AIBD).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Fonctions urbaines', statement: 'Associer Dakar, Touba, Saint-Louis à leur fonction principale.', solution: 'Dakar : capitale politique et économique ; Touba : ville religieuse et commerciale ; Saint-Louis : ville historique, universitaire et de pêche.' },
      { id: 'ex2', title: 'Exercice 2 : Défis de la banlieue', statement: 'Citer deux problèmes fréquents dans les quartiers périphériques construits trop vite.', solution: 'Les inondations pendant l’hivernage (manque de drainage) et l’insuffisance des transports ou équipements scolaires.' },
      { id: 'ex3', title: 'Exercice 3 : Désengorger Dakar', statement: 'Pourquoi le développement de Diamniadio et des villes régionales est-il utile ?', solution: 'Pour répartir les emplois, les services et les habitants hors de la presqu’île saturée du Cap-Vert.' }
    ],
    memo: ['Près d’un Sénégalais sur deux vit en ville ; macrocéphalie de Dakar.', 'Grandes villes : Dakar, Touba, Thiès, Kaolack, Saint-Louis, Mbour, Ziguinchor.', 'Solutions : pôle de Diamniadio, TER, BRT, assainissement.'],
    lexicon: [
      { term: 'Macrocéphalie urbaine', def: 'Domination écrasante d’une seule très grande ville sur tout le reste d’un pays.' }
    ]
  })
];
