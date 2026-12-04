/**
 * 6ème Géographie — Parties 4 à 6 (Leçons 21 à 39 : Vallée du Sénégal, Casamance, Haut-Sénégal).
 * Rédaction originale Daraji · Progression alignée sur Sama Cours
 * (https://samacours.com/programmes/6eme/geographie).
 */

function makeGeoLesson2({ id, order, part, title, desc, intro, body, table, calloutTitle, calloutBody, quiz, exercises, memo, lexicon }) {
  return {
    id,
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'geographie',
    series: 'Tronc commun',
    categoryId: 'cours',
    part,
    chapter: `${part.split(':')[0].trim()} · Leçon ${order}`,
    title,
    description: desc,
    duration: 'Non précisée',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/geographie',
    tags: ['6eme', 'geographie', 'senegal'],
    objectives: [
      `Comprendre les caractéristiques essentielles de « ${title} ».`,
      'Lire et interpréter une carte régionale ou un document géographique.',
      'Maîtriser le vocabulaire géographique de la région.'
    ],
    prerequisites: ['Savoir lire une carte (orientation, légende, échelle).'],
    sections: [
      {
        id: `sec-${id}-1`,
        title: '1. Situation régionale et schéma d’analyse',
        diagram: part.includes('vallée') ? 'waloDieri' : 'senegalRegions',
        paragraphs: [intro],
        callouts: [
          {
            type: 'definition',
            title: 'Cadre géographique de la leçon',
            body: desc
          }
        ]
      },
      {
        id: `sec-${id}-2`,
        title: '2. Analyse géographique détaillée',
        paragraphs: [body],
        ...(table ? { table } : {}),
        callouts: [
          {
            type: 'retenir',
            title: calloutTitle || 'Repère géographique',
            body: calloutBody
          }
        ]
      },
      {
        id: `sec-${id}-3`,
        title: '3. Méthode d’étude et synthèse régionale',
        paragraphs: [
          'Pour réussir les devoirs de géographie en 6ème, mémorise le vocabulaire spécifique de la région et appuie toujours tes réponses sur des exemples précis de villes, de fleuves ou de cultures.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Rédiger une réponse géographique claire',
            body: '1) Situe la région avec précision.\n2) Décris les atouts et contraintes du milieu.\n3) Propose des solutions concrètes face aux problèmes identifiés.'
          }
        ]
      }
    ],
    quiz,
    exercises,
    memo,
    lexicon
  };
}

export const LESSONS_6EME_GEO_PART2 = [
  /* Partie 4 : La vallée du Sénégal (21 à 27) */
  makeGeoLesson2({
    id: '6eme-geo-21-vallee-situation',
    order: 21,
    part: 'Partie 4 : La vallée du Sénégal',
    title: 'Étude de situation : localisation et carte',
    desc: 'Delta, moyenne et haute vallée du fleuve Sénégal (de Bakel à Saint-Louis), frontière nord avec la Mauritanie.',
    intro: 'La vallée du fleuve Sénégal s’étire en arc de cercle tout au long de la frontière nord et nord-est du Sénégal avec la Mauritanie, de Bakel jusqu’à l’embouchure à Saint-Louis.',
    body: 'On la divise en trois grands secteurs : la haute vallée (de Bakel à Matam), la moyenne vallée (de Matam à Dagana) et le delta (de Dagana à Saint-Louis, où le fleuve se jette dans l’océan Atlantique).',
    calloutTitle: 'Un ruban vert en zone sahélienne',
    calloutBody: 'Le fleuve Sénégal (long d’environ 1 700 km depuis le Fouta-Djalon en Guinée) apporte l’eau dans une région au climat pourtant très sec.',
    quiz: [
      { id: 'q-6g21-1', question: 'Avec quel pays le fleuve Sénégal forme-t-il la frontière nord du Sénégal ?', options: ['La Mauritanie', 'La Guinée-Bissau', 'Le Cap-Vert'], correctIndex: 0, explanation: 'Le fleuve Sénégal sépare le Sénégal de la Mauritanie.' },
      { id: 'q-6g21-2', question: 'Où le fleuve Sénégal se jette-t-il dans l’océan Atlantique ?', options: ['À Saint-Louis (le delta)', 'À Kaolack', 'À Kolda'], correctIndex: 0, explanation: 'L’embouchure du fleuve se trouve à Saint-Louis.' },
      { id: 'q-6g21-3', question: 'Quelle ville marque l’entrée du fleuve Sénégal dans le pays à l’est ?', options: ['Bakel', 'Mbour', 'Ziguinchor'], correctIndex: 0, explanation: 'Bakel est située dans la haute vallée à l’est.' }
    ],
    exercises: [
      { id: 'ex-6g21-1', title: 'Exercice 1 — Secteurs', statement: 'Cite les trois parties de la vallée du Sénégal d’est en ouest.', solution: '1) Haute vallée (Bakel–Matam) ; 2) Moyenne vallée (Matam–Dagana) ; 3) Delta (Dagana–Saint-Louis).' },
      { id: 'ex-6g21-2', title: 'Exercice 2 — Origine du fleuve', statement: 'Dans quel massif montagneux de Guinée le fleuve Sénégal prend-il sa source ?', solution: 'Le Fouta-Djalon.' }
    ],
    memo: ['Vallée du Sénégal = frontière nord (Bakel → Matam → Dagana → Saint-Louis).'],
    lexicon: [{ term: 'Delta', def: 'Embouchure d’un fleuve où le cours d’eau se divise en plusieurs bras avant d’atteindre la mer.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-22-vallee-physique',
    order: 22,
    part: 'Partie 4 : La vallée du Sénégal',
    title: 'Les conditions physiques',
    desc: 'Crues et décrues du fleuve, opposition entre walo (terres inondables argileuses) et diéri (terres hautes sableuses), lac de Guiers.',
    intro: 'Dans la vallée du Sénégal, le paysage et les sols s’organisent selon le niveau des eaux du fleuve.',
    body: 'On distingue deux zones complémentaires : le walo (terres basses argileuses situées près du fleuve et inondées par la crue d’août à octobre) et le diéri (terres hautes sableuses jamais atteintes par la crue). À l’ouest, le lac de Guiers sert de grand réservoir d’eau douce alimentant même Dakar.',
    table: {
      headers: ['Zone', 'Type de sol et eau', 'Utilisation principale'],
      rows: [
        ['Walo', 'Sols argileux lourds, inondés lors de la crue', 'Cultures de décrue et périmètres irrigués (riz)'],
        ['Diéri', 'Sols sableux hauts, jamais inondés', 'Cultures sous pluie (mil) et pâturages']
      ]
    },
    calloutTitle: 'Le lac de Guiers',
    calloutBody: 'Relié au fleuve Sénégal par le canal de la Taouey, le lac de Guiers fournit une grande partie de l’eau potable de Dakar.',
    quiz: [
      { id: 'q-6g22-1', question: 'Comment appelle-t-on les terres basses inondables par la crue du fleuve Sénégal ?', options: ['Le walo', 'Le diéri', 'Les Mamelles'], correctIndex: 0, explanation: 'Le walo est la plaine inondable fertile.' },
      { id: 'q-6g22-2', question: 'Que désigne le « diéri » ?', options: ['Les terres hautes sableuses jamais inondées par le fleuve', 'Un barrage', 'Un bateau'], correctIndex: 0, explanation: 'Le diéri reste hors d’eau pendant les crues.' },
      { id: 'q-6g22-3', question: 'Quel grand lac de la région fournit de l’eau douce à Dakar ?', options: ['Le lac de Guiers', 'Le lac Rose', 'Le lac Victoria'], correctIndex: 0, explanation: 'Le lac de Guiers est la plus grande réserve d’eau douce du Sénégal.' }
    ],
    exercises: [
      { id: 'ex-6g22-1', title: 'Exercice 1 — Walo / Diéri', statement: 'Explique la différence entre le walo et le diéri.', solution: 'Le walo est la zone basse argileuse inondée par le fleuve ; le diéri est la zone haute sableuse non inondable.' },
      { id: 'ex-6g22-2', title: 'Exercice 2 — Saison des crues', statement: 'Pourquoi la crue du fleuve Sénégal arrive-t-elle entre août et octobre alors qu’il pleut peu dans le Nord ?', solution: 'Parce que les pluies abondantes tombées en amont dans le Fouta-Djalon (Guinée) mettent plusieurs semaines à descendre jusqu’au Sénégal.' }
    ],
    memo: ['Walo (bas, inondable) vs Diéri (haut, sec) ; lac de Guiers (eau potable).'],
    lexicon: [{ term: 'Décrue', def: 'Baisse progressive du niveau des eaux d’un fleuve après la crue.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-23-vallee-population',
    order: 23,
    part: 'Partie 4 : La vallée du Sénégal',
    title: 'La population',
    desc: 'Peuples de la vallée (Toucouleurs/Halpulaar, Wolofs, Soninkés, Maures), répartition le long du fleuve et forte émigration.',
    intro: 'La population de la vallée se concentre comme un ruban tout au long du fleuve, là où l’eau permet de cultiver et de pêcher.',
    body: 'On y rencontre principalement des Halpulaar (Toucouleurs et Peuls) dans la moyenne vallée (Fouta-Toro), des Wolofs dans le delta et le Walo, des Soninkés dans la haute vallée (Bakel) et des Maures. C’est aussi une région d’émigration ancienne vers Dakar et l’étranger (Europe, Amérique, Afrique centrale) : les transferts d’argent de la diaspora financent de nombreuses maisons, écoles et forages.',
    calloutTitle: 'Rôle de la diaspora',
    calloutBody: 'Les émigrés originaires de la vallée participent activement au développement de leurs villages (santé, éducation, hydraulique).',
    quiz: [
      { id: 'q-6g23-1', question: 'Où se concentre la majorité de la population de la région ?', options: ['Le long du fleuve Sénégal', 'Au milieu du désert sans eau', 'Uniquement en mer'], correctIndex: 0, explanation: 'L’eau du fleuve attire les villages et les cultures.' },
      { id: 'q-6g23-2', question: 'Quelle communauté est majoritaire autour de Bakel (haute vallée) ?', options: ['Les Soninkés (avec Peuls et Halpulaar)', 'Les Diolas', 'Les Lébous'], correctIndex: 0, explanation: 'Le pays soninké (Gadiaga) se situe autour de Bakel.' },
      { id: 'q-6g23-3', question: 'Comment la diaspora contribue-t-elle au développement des villages de la vallée ?', options: ['Par des envois d’argent et le financement d’écoles, postes de santé et forages', 'En coupant les ponts', 'Aucun impact'], correctIndex: 0, explanation: 'Les associations de ressortissants investissent beaucoup dans leurs villages.' }
    ],
    exercises: [
      { id: 'ex-6g23-1', title: 'Exercice 1 — Peuplement', statement: 'Cite 3 peuples vivant dans la vallée du fleuve Sénégal.', solution: 'Halpulaar (Toucouleurs/Peuls), Wolofs, Soninkés (et Maures).' },
      { id: 'ex-6g23-2', title: 'Exercice 2 — Émigration', statement: 'Explique une cause et un effet positif de l’émigration dans la vallée.', solution: 'Cause : recherche de revenus face aux aléas climatiques. Effet positif : financement d’équipements (écoles, mosquées, dispensaires) et soutien aux familles.' }
    ],
    memo: ['Population concentrée le long du fleuve ; peuples : Halpulaar, Wolofs, Soninkés ; forte émigration.'],
    lexicon: [{ term: 'Émigration', def: 'Départ d’habitants d’un pays ou d’une région vers une autre destination pour s’y installer ou travailler.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-24-vallee-espace',
    order: 24,
    part: 'Partie 4 : La vallée du Sénégal',
    title: 'L’organisation de l’espace',
    desc: 'Villages doubles (walo/diéri), grandes villes (Saint-Louis, Richard-Toll, Dagana, Podor, Matam, Bakel) et axes routiers.',
    intro: 'Les villages de la vallée sont souvent bâtis sur les terres hautes (diéri) pour être à l’abri des crues, tout près des champs du walo.',
    body: 'Les grandes villes jalonnent le fleuve : Saint-Louis (ancienne capitale, ville historique classée à l’UNESCO, pôle universitaire avec l’UGB), Richard-Toll (cité agro-industrielle de la canne à sucre), Dagana, Podor, Matam (Ourossogui) et Bakel. La route nationale n° 2 longe la vallée de Saint-Louis à Kidira.',
    calloutTitle: 'Saint-Louis, ville historique et universitaire',
    calloutBody: 'Construite en partie sur une île reliée par le pont Faidherbe, Saint-Louis est un haut lieu d’histoire, de pêche et d’enseignement.',
    quiz: [
      { id: 'q-6g24-1', question: 'Pourquoi les villages anciens sont-ils construits sur le diéri plutôt qu’au fond du walo ?', options: ['Pour ne pas être inondés pendant la crue du fleuve', 'Pour être plus loin de l’eau', 'Pour voir la neige'], correctIndex: 0, explanation: 'Les terres hautes du diéri protègent les habitations de la montée des eaux.' },
      { id: 'q-6g24-2', question: 'Quelle ville de la vallée est célèbre pour le pont Faidherbe et son île historique ?', options: ['Saint-Louis', 'Matam', 'Bakel'], correctIndex: 0, explanation: 'L’île de Saint-Louis (Ndar) est classée au patrimoine mondial de l’UNESCO.' },
      { id: 'q-6g24-3', question: 'Quelle route nationale suit la vallée du Sénégal ?', options: ['La RN 2', 'L’autoroute de Ziguinchor', 'Aucune route'], correctIndex: 0, explanation: 'La RN 2 relie Saint-Louis à Matam et Bakel.' }
    ],
    exercises: [
      { id: 'ex-6g24-1', title: 'Exercice 1 — Villes du fleuve', statement: 'Cite 4 villes situées le long du fleuve Sénégal.', solution: 'Saint-Louis, Richard-Toll, Dagana, Podor, Matam, Bakel.' },
      { id: 'ex-6g24-2', title: 'Exercice 2 — Implantation', statement: 'Pourquoi les villes principales sont-elles toutes situées près du fleuve ?', solution: 'Le fleuve permettait autrefois la navigation commerciale et fournit l’eau pour l’agriculture et les habitants.' }
    ],
    memo: ['Villages à l’abri sur le diéri ; grandes villes : Saint-Louis, Richard-Toll, Podor, Matam, Bakel.'],
    lexicon: [{ term: 'Site d’une ville', def: 'Emplacement précis sur lequel une ville est construite (ex. une île, une butte hors d’eau).' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-25-vallee-traditionnelles',
    order: 25,
    part: 'Partie 4 : La vallée du Sénégal',
    title: 'Les activités traditionnelles',
    desc: 'Cultures de décrue dans le walo, cultures sous pluie dans le diéri, élevage et pêche fluviale / maritime à Saint-Louis.',
    intro: 'Avant les grands barrages, les habitants de la vallée avaient mis au point un calendrier agricole très ingénieux rythmé par le fleuve et les pluies.',
    body: 'Pendant l’hivernage, on cultive le mil et le niébé sous pluie sur le diéri. Après la crue (en novembre), quand l’eau se retire du walo, on sème sur la terre encore humide le sorgho, le maïs et les patates douces : ce sont les cultures de décrue. L’élevage (bovins, ovins) et la pêche (fluviale dans les bras du fleuve et maritime très active à Guet-Ndar à Saint-Louis) complètent ces activités.',
    calloutTitle: 'Cultures de décrue',
    calloutBody: 'Les cultures de décrue utilisent l’humidité et le limon laissés par le fleuve après le retrait des eaux.',
    quiz: [
      { id: 'q-6g25-1', question: 'Sur quelle zone pratique-t-on les cultures de décrue ?', options: ['Dans le walo, juste après le retrait des eaux', 'Sur les dunes sèches sans eau', 'Sur les toits'], correctIndex: 0, explanation: 'On profite de l’humidité retenue par les sols argileux du walo.' },
      { id: 'q-6g25-2', question: 'Quel quartier de Saint-Louis est célèbre dans toute l’Afrique de l’Ouest pour ses pêcheurs ?', options: ['Guet-Ndar', 'Le Plateau', 'Escale'], correctIndex: 0, explanation: 'Guet-Ndar sur la Langue de Barbarie est un grand foyer de pêche maritime.' },
      { id: 'q-6g25-3', question: 'Que cultive-t-on sur le diéri pendant l’hivernage ?', options: ['Du mil et du niébé sous pluie', 'De la canne à sucre irriguée toute l’année', 'Des dattes'], correctIndex: 0, explanation: 'Le diéri porte des cultures pluviales en hivernage.' }
    ],
    exercises: [
      { id: 'ex-6g25-1', title: 'Exercice 1 — Comparer deux agricultures', statement: 'Quelle différence y a-t-il entre cultures sous pluie (diéri) et cultures de décrue (walo) ?', solution: 'Les cultures sous pluie dépendent directement des pluies d’hivernage ; les cultures de décrue poussent en saison sèche grâce à l’eau et au limon laissés par la crue du fleuve.' },
      { id: 'ex-6g25-2', title: 'Exercice 2 — Pêche', statement: 'Cite les deux types de pêche pratiqués autour de Saint-Louis.', solution: 'La pêche fluviale (dans le fleuve et le lac de Guiers) et la pêche maritime (dans l’océan Atlantique à Guet-Ndar).' }
    ],
    memo: ['Activités traditionnelles : cultures sous pluie (diéri) + décrue (walo) + élevage + pêche fluviale et maritime.'],
    lexicon: [{ term: 'Culture de décrue', def: 'Culture pratiquée sur les terres humides libérées par la baisse des eaux d’un fleuve.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-26-vallee-amenagements',
    order: 26,
    part: 'Partie 4 : La vallée du Sénégal',
    title: 'Les aménagements modernes',
    desc: 'OMVS, barrages de Diama (anti-sel) et de Manantali (hydroélectricité et débit), périmètres irrigués (riz, tomate, canne à sucre).',
    intro: 'Pour ne plus subir les sécheresses et augmenter la production de riz, le Sénégal, le Mali et la Mauritanie (réunis dans l’OMVS) ont réalisé de grands aménagements sur le fleuve.',
    body: 'Deux barrages majeurs ont été construits dans les années 1980 : le barrage de Diama (près de Saint-Louis, qui bloque la remontée de l’eau salée de l’océan et retient l’eau douce) et le barrage de Manantali (au Mali, qui régularise le débit du fleuve et produit de l’électricité). Grâce à l’irrigation (SAED), la vallée produit du riz (delta, Podor, Matam), de la tomate industrielle (SOCAS à Savoigne) et de la canne à sucre (CSS à Richard-Toll).',
    table: {
      headers: ['Barrage', 'Localisation', 'Rôles principaux'],
      rows: [
        ['Diama', 'Près de Saint-Louis (delta)', 'Barrage anti-sel + réserve d’eau douce pour l’irrigation et le lac de Guiers'],
        ['Manantali', 'Au Mali (sur le Bafing)', 'Régularise le fleuve toute l’année + produit de l’hydroélectricité']
      ]
    },
    calloutTitle: 'La vallée, grenier à riz du Sénégal',
    calloutBody: 'Avec la maîtrise de l’eau grâce aux barrages, les paysans peuvent faire deux récoltes de riz par an sur les périmètres irrigués.',
    quiz: [
      { id: 'q-6g26-1', question: 'Quel est le rôle principal du barrage de Diama près de Saint-Louis ?', options: ['Empêcher l’eau salée de la mer de remonter dans le fleuve', 'Produire du pétrole', 'Faire passer des trains'], correctIndex: 0, explanation: 'Diama est un barrage anti-sel qui préserve l’eau douce.' },
      { id: 'q-6g26-2', question: 'Quelle grande culture industrielle est transformée par la CSS à Richard-Toll ?', options: ['La canne à sucre', 'Le cacao', 'Le café'], correctIndex: 0, explanation: 'La Compagnie Sucrière Sénégalaise (CSS) produit du sucre à Richard-Toll.' },
      { id: 'q-6g26-3', question: 'Quelle culture vivrière irriguée domine dans les aménagements de la vallée ?', options: ['Le riz', 'La pomme', 'Le blé d’hiver'], correctIndex: 0, explanation: 'La vallée du fleuve Sénégal est la première région rizicole du pays.' }
    ],
    exercises: [
      { id: 'ex-6g26-1', title: 'Exercice 1 — Comparer Diama et Manantali', statement: 'Indique le rôle particulier de chacun des deux barrages.', solution: 'Diama (Sénégal) bloque la langue salée de l’océan ; Manantali (Mali) stocke l’eau, régularise le fleuve et fournit de l’électricité.' },
      { id: 'ex-6g26-2', title: 'Exercice 2 — Agro-industrie', statement: 'Cite deux productions agro-industrielles de la vallée.', solution: 'Le sucre (canne à sucre à Richard-Toll), le concentré de tomate et le riz blanchi.' }
    ],
    memo: ['OMVS : Diama (anti-sel) + Manantali (débit + électricité).', 'Irrigué : riz, tomate, canne à sucre (CSS Richard-Toll).'],
    lexicon: [{ term: 'Irrigation', def: 'Apport artificiel d’eau aux cultures par des canaux ou des pompes.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-27-vallee-problemes',
    order: 27,
    part: 'Partie 4 : La vallée du Sénégal',
    title: 'Problèmes et perspectives de développement',
    desc: 'Salinisation, plantes aquatiques envahissantes (typha), bilharziose, coût des intrants et objectif d’autosuffisance en riz.',
    intro: 'Si les barrages ont transformé la vallée, ils ont aussi entraîné de nouveaux défis sanitaires, écologiques et économiques.',
    body: 'La stagnation de l’eau douce derrière Diama a favorisé la prolifération de plantes aquatiques envahissantes (comme le typha et la salade d’eau) qui bouchent les canaux et favorisent les maladies liées à l’eau (paludisme, bilharziose). De plus, certains sols mal drainés se salinisent et les coûts d’irrigation (pompage, engrais) pèsent sur les producteurs. Les perspectives reposent sur le drainage, le fauchage et la valorisation du typha (charbon vert), le solaire et l’autosuffisance en riz.',
    calloutTitle: 'Vers l’autosuffisance en riz',
    calloutBody: 'Moderniser les rizeries, réduire les coûts d’énergie grâce au solaire et améliorer la commercialisation permettent d’accroître la part du riz local.',
    quiz: [
      { id: 'q-6g27-1', question: 'Quelle plante aquatique envahissante gêne les canaux et le fleuve depuis la mise en eau de Diama ?', options: ['Le typha', 'Le baobab', 'Le palmier rônier'], correctIndex: 0, explanation: 'Le typha colonise les berges et les canaux d’irrigation.' },
      { id: 'q-6g27-2', question: 'Quelle maladie liée à l’eau stagnante s’est développée dans certaines zones irriguées ?', options: ['La bilharziose (et le paludisme)', 'La grippe polaire', 'Le scorbut'], correctIndex: 0, explanation: 'L’eau calme favorise les mollusques vecteurs de la bilharziose et les moustiques.' },
      { id: 'q-6g27-3', question: 'Comment peut-on valoriser utilement le typha coupé ?', options: ['En le transformant en biocombustible (charbon vert) ou en matériau', 'En le jetant dans les puits', 'Il est toxique au toucher'], correctIndex: 0, explanation: 'Le typha sert aujourd’hui à produire du bio-charbon pour économiser le bois.' }
    ],
    exercises: [
      { id: 'ex-6g27-1', title: 'Exercice 1 — Impacts des barrages', statement: 'Cite deux conséquences négatives apparues après la construction des barrages.', solution: '1) Prolifération du typha qui obstrue les canaux ; 2) Hausse de maladies liées à l’eau (bilharziose) ou salinisation faute de drainage.' },
      { id: 'ex-6g27-2', title: 'Exercice 2 — Perspectives', statement: 'Pourquoi l’autosuffisance en riz est-elle un objectif prioritaire pour le Sénégal ?', solution: 'Pour nourrir la population avec du riz produit localement et réduire les importations coûteuses de riz étranger.' }
    ],
    memo: ['Défis : typha, bilharziose/paludisme, coût de l’irrigation, drainage.', 'Perspectives : énergie solaire, valorisation du typha, autosuffisance en riz.'],
    lexicon: [{ term: 'Autosuffisance alimentaire', def: 'Capacité d’un pays à produire lui-même assez de nourriture pour couvrir ses besoins.' }]
  }),

  /* Partie 5 : La Casamance (28 à 33) */
  makeGeoLesson2({
    id: '6eme-geo-28-casamance-situation',
    order: 28,
    part: 'Partie 5 : La Casamance',
    title: 'Localisation et carte',
    desc: 'Basse, Moyenne et Haute-Casamance (Ziguinchor, Sédhiou, Kolda) ; position au sud du pays, séparée par la Gambie.',
    intro: 'La Casamance occupe tout le sud-ouest et le sud du Sénégal, au sud de la Gambie et au nord de la Guinée-Bissau.',
    body: 'Elle s’organise d’ouest en est autour du fleuve Casamance et comprend trois régions administratives : la Basse-Casamance (Ziguinchor), la Moyenne-Casamance (Sédhiou) et la Haute-Casamance (Kolda). Sa position quasi enclavée au sud de la Gambie rend ses liaisons avec Dakar particulièrement importantes.',
    calloutTitle: 'Trois sous-ensembles',
    calloutBody: 'Basse-Casamance (Ziguinchor, côtière et estuarienne) → Moyenne-Casamance (Sédhiou) → Haute-Casamance (Kolda, continentale).',
    quiz: [
      { id: 'q-6g28-1', question: 'Quel pays sépare en grande partie la Casamance du nord du Sénégal ?', options: ['La Gambie', 'Le Mali', 'La Mauritanie'], correctIndex: 0, explanation: 'La Gambie s’enclave entre le Bassin arachidier et la Casamance.' },
      { id: 'q-6g28-2', question: 'Quelles sont les trois capitales régionales de la Casamance ?', options: ['Ziguinchor, Sédhiou et Kolda', 'Dakar, Thiès et Louga', 'Matam, Podor et Bakel'], correctIndex: 0, explanation: 'Ziguinchor (Basse), Sédhiou (Moyenne) et Kolda (Haute).' },
      { id: 'q-6g28-3', question: 'Quel pays borde la Casamance au sud ?', options: ['La Guinée-Bissau (et la Guinée au sud-est)', 'Le Maroc', 'L’Algérie'], correctIndex: 0, explanation: 'La Guinée-Bissau borde toute la frontière sud de la Casamance.' }
    ],
    exercises: [
      { id: 'ex-6g28-1', title: 'Exercice 1 — Carte', statement: 'Cite les trois divisions géographiques de la Casamance d’ouest en est.', solution: 'Basse-Casamance (Ziguinchor), Moyenne-Casamance (Sédhiou), Haute-Casamance (Kolda).' },
      { id: 'ex-6g28-2', title: 'Exercice 2 — Frontières', statement: 'Avec quels pays la Casamance partage-t-elle une frontière ?', solution: 'La Gambie au nord, la Guinée-Bissau (et la Guinée) au sud.' }
    ],
    memo: ['Casamance = sud du Sénégal (Ziguinchor, Sédhiou, Kolda), entre Gambie et Guinée-Bissau.'],
    lexicon: [{ term: 'Enclavement', def: 'Isolement géographique d’une région difficile d’accès faute de voies directes.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-29-casamance-physique',
    order: 29,
    part: 'Partie 5 : La Casamance',
    title: 'Les conditions physiques',
    desc: 'Climat subguinéen très arrosé (1 000 à 1 500 mm), fleuve Casamance et bolongs, mangrove et forêt claire/dense.',
    intro: 'La Casamance est la région la plus verte et la plus arrosée du Sénégal.',
    body: 'Le climat est de type subguinéen à l’ouest (pluies abondantes dépassant 1 200 mm/an) et soudanien à l’est. Le fleuve Casamance, très plat, forme un vaste estuaire découpé en bras de mer appelés bolongs (ou marigots), bordés par une végétation de palétuviers appelée mangrove. À l’intérieur, on trouve de belles forêts (fromagers, caïlcédrats, palmiers à huile, rôniers).',
    calloutTitle: 'Bolongs et mangrove',
    calloutBody: 'La mangrove protège les côtes de l’érosion et sert de nurserie naturelle aux poissons, crevettes et huîtres.',
    quiz: [
      { id: 'q-6g29-1', question: 'Comment appelle-t-on la forêt d’arbres (palétuviers) poussant dans les eaux saumâtres des bolongs ?', options: ['La mangrove', 'La steppe', 'La toundra'], correctIndex: 0, explanation: 'La mangrove borde les bolongs de Basse-Casamance.' },
      { id: 'q-6g29-2', question: 'La Casamance est-elle plus ou moins pluvieuse que le Ferlo ?', options: ['Beaucoup plus pluvieuse (souvent plus de 1 200 mm)', 'Beaucoup plus sèche', 'Identique'], correctIndex: 0, explanation: 'C’est la région la plus arrosée du Sénégal.' },
      { id: 'q-6g29-3', question: 'Que sont les « bolongs » en Basse-Casamance ?', options: ['Des bras d’eau saumâtre soumis aux marées', 'Des sommets montagneux', 'Des déserts de pierre'], correctIndex: 0, explanation: 'Les bolongs serpentent à travers la mangrove et les îles.' }
    ],
    exercises: [
      { id: 'ex-6g29-1', title: 'Exercice 1 — Rôle de la mangrove', statement: 'Cite deux rôles utiles de la mangrove pour la nature et les habitants.', solution: '1) Elle protège les rives contre l’érosion ; 2) Elle abrite de jeunes poissons, crevettes et huîtres.' },
      { id: 'ex-6g29-2', title: 'Exercice 2 — Végétation', statement: 'Cite trois grands arbres que l’on rencontre en Casamance.', solution: 'Le fromager, le palmier à huile, le caïlcédrat, le rônier ou le manguier.' }
    ],
    memo: ['Casamance : région la plus arrosée, climat subguinéen, bolongs, mangrove, forêts denses/claires.'],
    lexicon: [{ term: 'Mangrove', def: 'Forêt amphibie de palétuviers poussant dans la vase des estuaires tropicaux.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-30-casamance-population',
    order: 30,
    part: 'Partie 5 : La Casamance',
    title: 'La population',
    desc: 'Grande diversité culturelle (Diolas, Peuls, Mandingues, Balantes, Manjaques…), villages groupés et migrations saisonnières.',
    intro: 'La Casamance se distingue par une grande diversité humaine et culturelle, ainsi que par un fort attachement aux terroirs rizicoles.',
    body: 'En Basse-Casamance vivent surtout les Diolas (et des communautés balantes, manjaques, bainouks), tandis que la Moyenne et Haute-Casamance regroupent de nombreux Mandingues et Peuls, aux côtés de Wolofs et d’autres groupes. Comme dans les autres régions rurales, on observe des migrations saisonnières ou de longue durée vers Dakar (études, emplois).',
    calloutTitle: 'Richesse culturelle',
    calloutBody: 'La cohabitation des communautés et la richesse des traditions (cases à impluvium, luttes, danses, bois sacrés) font la renommée de la Casamance.',
    quiz: [
      { id: 'q-6g30-1', question: 'Quelle communauté est majoritaire en Basse-Casamance ?', options: ['Les Diolas', 'Les Toucouleurs', 'Les Soninkés'], correctIndex: 0, explanation: 'Les Diolas sont majoritaires en Basse-Casamance.' },
      { id: 'q-6g30-2', question: 'Quelles communautés sont très présentes en Moyenne et Haute-Casamance ?', options: ['Les Mandingues et les Peuls', 'Uniquement des nomades du désert', 'Des populations polaires'], correctIndex: 0, explanation: 'Mandingues (Sédhiou) et Peuls (Kolda/Fouladou) y sont nombreux.' },
      { id: 'q-6g30-3', question: 'Quelle architecture traditionnelle est célèbre en Basse-Casamance (ex. à Enampor) ?', options: ['La case à impluvium (qui recueille l’eau de pluie au centre)', 'L’igloo', 'La tour de verre'], correctIndex: 0, explanation: 'Les cases à impluvium permettent de capter l’eau de pluie dans la cour centrale.' }
    ],
    exercises: [
      { id: 'ex-6g30-1', title: 'Exercice 1 — Diversité', statement: 'Cite 3 peuples vivant en Casamance.', solution: 'Diolas, Mandingues, Peuls (ou Balantes, Manjaques, Bainouks).' },
      { id: 'ex-6g30-2', title: 'Exercice 2 — Migrations', statement: 'Pourquoi de nombreux jeunes Casamançais se rendent-ils à Dakar ou dans d’autres villes ?', solution: 'Pour poursuivre leurs études supérieures ou trouver un emploi en dehors de la saison agricole.' }
    ],
    memo: ['Casamance : grande diversité (Diolas, Mandingues, Peuls…), traditions vivantes, migrations vers Dakar.'],
    lexicon: [{ term: 'Case à impluvium', def: 'Habitat traditionnel en terre doté d’un toit incliné vers l’intérieur pour recueillir l’eau de pluie.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-31-casamance-espace',
    order: 31,
    part: 'Partie 5 : La Casamance',
    title: 'L’organisation de l’espace',
    desc: 'Villes (Ziguinchor, Sédhiou, Kolda, Bignona, Vélingara), enclavement et liaisons maritimes (bateau Aline Sitoé Diatta), routières et aériennes.',
    intro: 'Séparée du nord du pays par la Gambie, la Casamance a développé des moyens de liaison variés par la mer, la route et les airs.',
    body: 'Ziguinchor est la grande métropole et le port fluvial du sud (université Assane Seck). Sédhiou et Kolda structurent l’intérieur. Pour rejoindre Dakar, les voyageurs empruntent la route transgambienne (désormais facilitée par le pont de Farafenni / Sénégambie), la route contournant par Tambacounda, les liaisons maritimes Dakar–Ziguinchor (navires Aline Sitoé Diatta, Aguène, Diambogne) ou l’avion.',
    calloutTitle: 'Désenclaver le Sud',
    calloutBody: 'Le pont sur la Gambie et la liaison maritime Dakar–Ziguinchor réduisent considérablement le temps de trajet entre le sud et la capitale.',
    quiz: [
      { id: 'q-6g31-1', question: 'Quelle liaison maritime relie régulièrement Dakar à Ziguinchor ?', options: ['Les navires Aline Sitoé Diatta (et Aguène / Diambogne)', 'Un train sous-marin', 'Aucun bateau'], correctIndex: 0, explanation: 'La liaison maritime par ferry transporte passagers et marchandises.' },
      { id: 'q-6g31-2', question: 'Quel ouvrage récent a facilité la traversée de la Gambie par la route ?', options: ['Le pont de la Sénégambie (Farafenni)', 'Le pont Faidherbe', 'Le barrage de Diama'], correctIndex: 0, explanation: 'Le pont de la Sénégambie remplace les longues attentes au bac.' },
      { id: 'q-6g31-3', question: 'Quelle est la plus grande ville de Casamance ?', options: ['Ziguinchor', 'Matam', 'Louga'], correctIndex: 0, explanation: 'Ziguinchor est le principal centre urbain, portuaire et universitaire du sud.' }
    ],
    exercises: [
      { id: 'ex-6g31-1', title: 'Exercice 1 — Moyens de transport', statement: 'Cite les trois modes de transport permettant de relier Dakar à Ziguinchor.', solution: '1) La route (transgambienne ou via Tambacounda) ; 2) Le bateau (voie maritime) ; 3) L’avion.' },
      { id: 'ex-6g31-2', title: 'Exercice 2 — Villes', statement: 'Cite 4 villes de Casamance.', solution: 'Ziguinchor, Bignona, Sédhiou, Kolda (ou Vélingara, Oussouye).' }
    ],
    memo: ['Villes : Ziguinchor, Sédhiou, Kolda.', 'Désenclavement : pont de la Sénégambie, bateau Dakar–Ziguinchor, aéroports.'],
    lexicon: [{ term: 'Transgambienne', def: 'Axe routier nord-sud reliant le Bassin arachidier à la Casamance en traversant la Gambie.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-32-casamance-activites',
    order: 32,
    part: 'Partie 5 : La Casamance',
    title: 'Activités traditionnelles et aménagements modernes',
    desc: 'Riziculture inondée de bas-fonds et mangrove, arboriculture (mangues, anacarde), pêche, cueillette, tourisme balnéaire et barrages anti-sel.',
    intro: 'Grâce à ses pluies généreuses et ses rivières, la Casamance possède une agriculture riche et diversifiée.',
    body: 'La riziculture traditionnelle inondée (dans les rizières à diguettes en Basse-Casamance) est complétée par les cultures de plateau (arachide, maïs, mil, coton en Haute-Casamance). L’arboriculture (manguiers, agrumes, anacardiers produisant la noix de cajou), la cueillette (huile de palme, madd, huîtres de mangrove), l’élevage (bovins Ndama résistants à la mouche tsé-tsé), la pêche et le tourisme (Cap Skirring) sont essentiels. Des barrages anti-sel (Guidel, Bignona, Affiniam) protègent les rizières.',
    calloutTitle: 'Les barrages anti-sel',
    calloutBody: 'En bloquant l’eau salée des marées, les digues et barrages anti-sel permettent de récupérer des terres pour la culture du riz.',
    quiz: [
      { id: 'q-6g32-1', question: 'Quelle culture vivrière est au cœur des traditions agricoles de Basse-Casamance ?', options: ['Le riz (riziculture inondée à diguettes)', 'L’olivier', 'La betterave'], correctIndex: 0, explanation: 'Les rizières inondées façonnent tout le paysage de Basse-Casamance.' },
      { id: 'q-6g32-2', question: 'Quelle noix d’exportation est très cultivée en Casamance ?', options: ['La noix de cajou (anacarde)', 'La noisette européenne', 'La châtaigne'], correctIndex: 0, explanation: 'L’anacarde est devenue une culture de rente majeure.' },
      { id: 'q-6g32-3', question: 'Quelle station touristique réputée se trouve sur la côte de Basse-Casamance ?', options: ['Cap Skirring', 'Saint-Louis', 'Bakel'], correctIndex: 0, explanation: 'Cap Skirring attire de nombreux touristes pour ses plages et l’écotourisme.' }
    ],
    exercises: [
      { id: 'ex-6g32-1', title: 'Exercice 1 — Riziculture et sel', statement: 'Pourquoi construit-on des digues et des barrages anti-sel en Basse-Casamance ?', solution: 'Pour empêcher l’eau salée des bolongs d’envahir les rizières et retenir l’eau douce de pluie.' },
      { id: 'ex-6g32-2', title: 'Exercice 2 — Diversité des ressources', statement: 'Cite 4 productions agricoles ou forestières de la Casamance.', solution: 'Riz, mangues, anacarde (noix de cajou), huile de palme, coton (Haute-Casamance) ou arachide.' }
    ],
    memo: ['Riziculture à diguettes + anacarde/mangues + pêche/huîtres + tourisme (Cap Skirring) + barrages anti-sel.'],
    lexicon: [{ term: 'Arboriculture', def: 'Culture des arbres fruitiers (manguiers, orangers, anacardiers).' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-33-casamance-problemes',
    order: 33,
    part: 'Partie 5 : La Casamance',
    title: 'Problèmes et perspectives de développement',
    desc: 'Déforestation et feux de brousse, salinisation des rizières, enclavement, préservation de l’environnement et transformation des fruits.',
    intro: 'Malgré ses immenses atouts naturels, la Casamance doit relever plusieurs défis pour valoriser pleinement son potentiel.',
    body: 'La coupe abusive du bois (forêts menacées), les feux de brousse, la salinisation de certaines rizières lors des années moins pluvieuses, le manque d’usines de transformation (jus de mangue, décorticage de noix de cajou) et les coûts de transport freinent encore le développement. Les perspectives incluent : le reboisement de la mangrove, l’agro-industrie locale, le développement de l’écotourisme et le désenclavement complet.',
    calloutTitle: 'Sauvegarder la forêt et la mangrove',
    calloutBody: 'Des campagnes locales replantent chaque année des milliers de palétuviers dans les bolongs pour restaurer la mangrove.',
    quiz: [
      { id: 'q-6g33-1', question: 'Quel grave problème écologique menace les forêts de Casamance ?', options: ['La déforestation (coupe abusive de bois et feux de brousse)', 'Les tempêtes de neige', 'La fonte des glaciers'], correctIndex: 0, explanation: 'La préservation des massifs forestiers est une priorité.' },
      { id: 'q-6g33-2', question: 'Comment valoriser davantage la production de mangues et d’anacarde sur place ?', options: ['En installant des unités locales de transformation (jus, séchage, décorticage)', 'En laissant pourrir les fruits', 'En arrêtant de planter'], correctIndex: 0, explanation: 'Transformer sur place évite les pertes et crée des emplois.' },
      { id: 'q-6g33-3', question: 'Quelle action protège directement les bolongs ?', options: ['Le reboisement de la mangrove (palétuviers)', 'Le rejet d’huiles usées', 'La destruction des diguettes'], correctIndex: 0, explanation: 'Replanter des palétuviers restaure les écosystèmes côtiers.' }
    ],
    exercises: [
      { id: 'ex-6g33-1', title: 'Exercice 1 — Défis', statement: 'Cite 3 obstacles au développement économique de la Casamance.', solution: '1) L’enclavement / coûts de transport ; 2) La déforestation et la salinisation des rizières ; 3) L’insuffisance d’unités de transformation.' },
      { id: 'ex-6g33-2', title: 'Exercice 2 — Solutions', statement: 'Propose deux solutions pour préserver l’équilibre naturel de la Casamance.', solution: '1) Reboiser la mangrove et lutter contre la coupe illégale de bois ; 2) Promouvoir l’écotourisme et les énergies renouvelables.' }
    ],
    memo: ['Défis : déforestation, salinisation, enclavement.', 'Perspectives : reboisement mangrove, transformation des fruits/cajou, écotourisme.'],
    lexicon: [{ term: 'Déforestation', def: 'Disparition durable des surfaces forestières sous l’effet des coupes ou des incendies.' }]
  }),

  /* Partie 6 : Le Haut-Sénégal (34 à 39) */
  makeGeoLesson2({
    id: '6eme-geo-34-haut-senegal-situation',
    order: 34,
    part: 'Partie 6 : Le Haut-Sénégal',
    title: 'Étude de situation : localisation et carte',
    desc: 'Tambacounda et Kédougou au sud-est du Sénégal ; région la plus vaste mais la moins densément peuplée.',
    intro: 'Le Haut-Sénégal (souvent appelé Sénégal oriental) occupe tout le sud-est du pays, correspondant aux régions administratives de Tambacounda et de Kédougou.',
    body: 'C’est le territoire le plus étendu du Sénégal (environ un tiers de la superficie nationale), mais aussi le moins densément peuplé. Il partage de longues frontières avec le Mali à l’est et la Guinée au sud.',
    calloutTitle: 'Un carrefour vers le Mali et la Guinée',
    calloutBody: 'Tambacounda et Kédougou constituent la porte d’entrée orientale du Sénégal vers l’Afrique de l’Ouest intérieure.',
    quiz: [
      { id: 'q-6g34-1', question: 'Quelles sont les deux régions administratives du Haut-Sénégal ?', options: ['Tambacounda et Kédougou', 'Dakar et Thiès', 'Saint-Louis et Louga'], correctIndex: 0, explanation: 'Le Sénégal oriental regroupe Tambacounda et Kédougou.' },
      { id: 'q-6g34-2', question: 'Par sa superficie, le Haut-Sénégal est :', options: ['La plus vaste zone régionale du pays (environ un tiers du Sénégal)', 'Plus petit que Dakar', 'Une petite île'], correctIndex: 0, explanation: 'Tambacounda est de loin la plus grande région du Sénégal.' },
      { id: 'q-6g34-3', question: 'Avec quels deux pays voisins le Haut-Sénégal a-t-il une frontière directe ?', options: ['Le Mali et la Guinée (plus la Gambie au nord-ouest)', 'La Mauritanie et le Maroc', 'La Tunisie et l’Égypte'], correctIndex: 0, explanation: 'Mali à l’est, Guinée au sud.' }
    ],
    exercises: [
      { id: 'ex-6g34-1', title: 'Exercice 1 — Contraste', statement: 'Compare la taille et le peuplement du Haut-Sénégal par rapport à Dakar.', solution: 'Le Haut-Sénégal est très vaste (~1/3 du pays) et peu peuplé, à l’inverse de Dakar qui est minuscule et surpeuplée.' },
      { id: 'ex-6g34-2', title: 'Exercice 2 — Carte', statement: 'Dans quelle direction se situe Kédougou par rapport à Tambacounda ?', solution: 'Au sud-est de Tambacounda.' }
    ],
    memo: ['Haut-Sénégal = Tambacounda + Kédougou (sud-est, région la plus vaste, frontalière du Mali et de la Guinée).'],
    lexicon: [{ term: 'Sénégal oriental', def: 'Appellation courante désignant les régions de Tambacounda et Kédougou.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-35-haut-senegal-physique',
    order: 35,
    part: 'Partie 6 : Le Haut-Sénégal',
    title: 'Les conditions physiques',
    desc: 'Relief de plateaux et collines (contreforts du Fouta-Djalon, mont Assirik ~311 m), fleuves Gambie et Falémé, savane et parc du Niokolo-Koba.',
    intro: 'Contrairement aux plaines plates du reste du Sénégal, le Haut-Sénégal possède les reliefs les plus élevés du pays.',
    body: 'Au sud-est (pays bassari et pays bédik autour de Kédougou), les contreforts du Fouta-Djalon forment des plateaux, des cascades (Dindéfélo) et des collines culminant à environ 581 m près de Nepen Diakha (et le mont Assirik dans le parc du Niokolo-Koba). La région est drainée par le fleuve Gambie et la Falémé (affluent du Sénégal). Le climat soudanien bien arrosé favorise une riche savane boisée abritant la grande faune du Parc national du Niokolo-Koba.',
    calloutTitle: 'Le Parc national du Niokolo-Koba',
    calloutBody: 'Classé au patrimoine mondial de l’UNESCO, le Niokolo-Koba protège éléphants, lions, hippopotames, antilopes et chimpanzés.',
    quiz: [
      { id: 'q-6g35-1', question: 'Où se trouvent les reliefs les plus élevés du Sénégal ?', options: ['Dans le sud-est (région de Kédougou, contreforts du Fouta-Djalon)', 'Dans le Ferlo', 'À Saint-Louis'], correctIndex: 0, explanation: 'Les collines du sud-est dépassent 500 m d’altitude.' },
      { id: 'q-6g35-2', question: 'Quels deux grands cours d’eau traversent le Haut-Sénégal ?', options: ['Le fleuve Gambie et la Falémé', 'Le Nil et le Congo', 'La Seine et le Rhin'], correctIndex: 0, explanation: 'La Gambie et la Falémé traversent la région.' },
      { id: 'q-6g35-3', question: 'Quel célèbre parc naturel protège la faune sauvage dans cette région ?', options: ['Le Parc national du Niokolo-Koba', 'Le parc du Djoudj (dans le delta)', 'Les îles de la Madeleine'], correctIndex: 0, explanation: 'Le Niokolo-Koba est le plus grand parc animalier du Sénégal.' }
    ],
    exercises: [
      { id: 'ex-6g35-1', title: 'Exercice 1 — Relief', statement: 'Pourquoi trouve-t-on des cascades comme celle de Dindéfélo à Kédougou ?', solution: 'À cause du relief accidenté de plateaux et de falaises prolongeant le Fouta-Djalon et des pluies abondantes.' },
      { id: 'ex-6g35-2', title: 'Exercice 2 — Hydrographie', statement: 'De quel grand fleuve la Falémé est-elle un affluent ?', solution: 'Du fleuve Sénégal.' }
    ],
    memo: ['Relief de collines et plateaux (Kédougou) ; fleuves Gambie et Falémé ; Parc du Niokolo-Koba.'],
    lexicon: [{ term: 'Affluent', def: 'Cours d’eau qui se jette dans un autre cours d’eau plus important.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-36-haut-senegal-population',
    order: 36,
    part: 'Partie 6 : Le Haut-Sénégal',
    title: 'La population',
    desc: 'Peuplement varié (Peuls, Mandingues, Soninkés, Bassaris, Bédiks, Wolofs), très faibles densités et migrations liées aux mines et villes.',
    intro: 'Le Haut-Sénégal est peu peuplé, mais il abrite une mosaïque culturelle très riche, notamment avec les peuples anciens des collines.',
    body: 'La densité moyenne reste très faible (souvent autour de 10 à 15 hab./km²). On y trouve des Peuls, Mandingues, Soninkés, Wolofs, et des peuples des montagnes du sud-est célèbres pour leurs traditions préservées : les Bassaris et les Bédiks (pays bassari, classé à l’UNESCO). Récemment, l’essor des mines d’or autour de Kédougou attire de nombreux travailleurs venus d’autres régions et pays voisins.',
    calloutTitle: 'Le Pays bassari (UNESCO)',
    calloutBody: 'Les villages perchés des Bédiks et des Bassaris témoignent d’une grande harmonie entre les hommes et les collines du sud-est.',
    quiz: [
      { id: 'q-6g36-1', question: 'Quels peuples vivent traditionnellement sur les collines de Kédougou ?', options: ['Les Bassaris et les Bédiks (avec Peuls et Mandingues)', 'Les Lébous uniquement', 'Les Inuits'], correctIndex: 0, explanation: 'Le Pays bassari et bédik est inscrit au patrimoine mondial de l’UNESCO.' },
      { id: 'q-6g36-2', question: 'Quelle activité attire aujourd’hui de nouveaux migrants vers Kédougou ?', options: ['L’exploitation de l’or (mines et orpaillage)', 'La pêche en haute mer', 'L’industrie spatiale'], correctIndex: 0, explanation: 'Les gisements aurifères créent une forte attraction migratoire.' },
      { id: 'q-6g36-3', question: 'Comment est la densité de population dans le Haut-Sénégal ?', options: ['Faible (la plus faible avec le Ferlo)', 'La plus forte du pays', 'Égale à Dakar'], correctIndex: 0, explanation: 'L’immensité du territoire explique la faible densité.' }
    ],
    exercises: [
      { id: 'ex-6g36-1', title: 'Exercice 1 — Peuples', statement: 'Cite 4 communautés vivant dans le Haut-Sénégal.', solution: 'Peuls, Mandingues, Soninkés, Bassaris, Bédiks (et Wolofs).' },
      { id: 'ex-6g36-2', title: 'Exercice 2 — Migrations', statement: 'Explique pourquoi certaines zones de Kédougou connaissent une arrivée rapide d’habitants.', solution: 'À cause du développement des mines d’or industrielles et de l’orpaillage artisanal.' }
    ],
    memo: ['Faibles densités ; diversité culturelle (Peuls, Mandingues, Soninkés, Bassaris, Bédiks) ; attraction minière.'],
    lexicon: [{ term: 'Mosaïque culturelle', def: 'Coexistence de nombreuses cultures et langues différentes sur un même territoire.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-37-haut-senegal-espace',
    order: 37,
    part: 'Partie 6 : Le Haut-Sénégal',
    title: 'L’organisation de l’espace',
    desc: 'Tambacounda (carrefour routier et ferroviaire vers le Mali), Kédougou, Kidira, Bakel et relations frontalières.',
    intro: 'Dans cet immense territoire, l’espace s’articule autour de quelques villes carrefours situées sur les grands axes internationaux.',
    body: 'Tambacounda est la grande ville carrefour de l’est : là se séparent les routes vers le Mali (via Kidira), vers la Guinée (via Kédougou) et vers la Casamance (via Vélingara). Le chemin de fer Dakar–Bamako traverse aussi Tambacounda et Kidira. Au sud-est, Kédougou s’est développée comme pôle minier et touristique.',
    calloutTitle: 'Tambacounda, porte de l’Est',
    calloutBody: 'Tout le trafic terrestre entre Dakar et le Mali transite par Tambacounda et le poste-frontière de Kidira sur la Falémé.',
    quiz: [
      { id: 'q-6g37-1', question: 'Quelle ville est le grand carrefour routier et ferroviaire du Sénégal oriental ?', options: ['Tambacounda', 'Saint-Louis', 'Kaolack'], correctIndex: 0, explanation: 'Tambacounda commande les routes vers le Mali, la Guinée et la Casamance.' },
      { id: 'q-6g37-2', question: 'Quelle ville frontalière sur la Falémé marque le passage routier et ferroviaire vers le Mali ?', options: ['Kidira', 'Cap Skirring', 'Mbour'], correctIndex: 0, explanation: 'Kidira est le grand poste-frontière avec le Mali.' },
      { id: 'q-6g37-3', question: 'Vers quel pays mène la route au sud de Kédougou ?', options: ['La Guinée', 'La Mauritanie', 'La Tunisie'], correctIndex: 0, explanation: 'Kédougou est toute proche de la frontière guinéenne.' }
    ],
    exercises: [
      { id: 'ex-6g37-1', title: 'Exercice 1 — Carrefour', statement: 'Cite les trois directions principales desservies par les routes partant de Tambacounda.', solution: '1) Ouest : Dakar / Kaolack ; 2) Est : Mali (via Kidira) ; 3) Sud : Casamance et Guinée (via Kédougou).' },
      { id: 'ex-6g37-2', title: 'Exercice 2 — Villes', statement: 'Cite 3 villes du Haut-Sénégal.', solution: 'Tambacounda, Kédougou, Kidira (ou Bakel, Koumpentoum, Goudiry).' }
    ],
    memo: ['Tambacounda = carrefour majeur vers Mali (Kidira), Guinée (Kédougou) et Casamance.'],
    lexicon: [{ term: 'Ville carrefour', def: 'Ville située au croisement de plusieurs grandes routes ou voies ferrées.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-38-haut-senegal-activites',
    order: 38,
    part: 'Partie 6 : Le Haut-Sénégal',
    title: 'Les activités',
    desc: 'Agriculture (coton SODEFITEX, arachide, maïs, mil, sorgho), élevage, mines (or à Sabodola, fer de la Falémé, marbre) et écotourisme.',
    intro: 'Longtemps essentiellement rurale, l’économie du Haut-Sénégal s’est enrichie grâce au coton, aux ressources minières du sous-sol et au tourisme de nature.',
    body: 'L’agriculture repose sur les céréales (maïs, sorgho, mil, riz pluvial), l’arachide et le coton (encadré par la SODEFITEX avec des usines d’égrenage à Tambacounda, Kolda et Kahone). L’élevage est important. Mais la grande richesse récente est minière : exploitation industrielle et artisanale de l’or dans la région de Kédougou (Sabodola), gisements de fer de la Falémé, marbre de Bandafassi. Enfin, l’écotourisme attire des visiteurs vers le Niokolo-Koba, Dindéfélo et le Pays bassari.',
    calloutTitle: 'Un sous-sol très riche',
    calloutBody: 'La région de Kédougou est aujourd’hui le principal pôle aurifère (production d’or) du Sénégal.',
    quiz: [
      { id: 'q-6g38-1', question: 'Quel minerai précieux est exploité à grande échelle à Sabodola (Kédougou) ?', options: ['L’or', 'L’étain uniquement', 'Le sel marin'], correctIndex: 0, explanation: 'Sabodola est le principal site d’extraction d’or du Sénégal.' },
      { id: 'q-6g38-2', question: 'Quelle culture industrielle est caractéristique de la région de Tambacounda et Haute-Casamance ?', options: ['Le coton', 'La vigne', 'La tulipe'], correctIndex: 0, explanation: 'Le coton est cultivé dans le sud-est et égrené par la SODEFITEX.' },
      { id: 'q-6g38-3', question: 'Quel tourisme se développe autour du Niokolo-Koba et de Dindéfélo ?', options: ['L’écotourisme (tourisme de nature et culturel)', 'Le tourisme polaire', 'Les croisières sur glace'], correctIndex: 0, explanation: 'La faune, les cascades et le Pays bassari attirent l’écotourisme.' }
    ],
    exercises: [
      { id: 'ex-6g38-1', title: 'Exercice 1 — Ressources du sous-sol', statement: 'Cite deux ressources minières du Haut-Sénégal.', solution: 'L’or (Sabodola), le fer (Falémé) et le marbre (Bandafassi).' },
      { id: 'ex-6g38-2', title: 'Exercice 2 — Cultures', statement: 'Cite deux cultures vivrières et une culture industrielle du Haut-Sénégal.', solution: 'Vivrières : maïs, sorgho, mil, riz. Industrielle : coton (ou arachide).' }
    ],
    memo: ['Agriculture (maïs, sorgho, coton) + Mines (or de Sabodola, fer Falémé) + Écotourisme (Niokolo-Koba, Pays bassari).'],
    lexicon: [{ term: 'Écotourisme', def: 'Tourisme respectueux de la nature et des cultures locales.' }]
  }),

  makeGeoLesson2({
    id: '6eme-geo-39-haut-senegal-problemes',
    order: 39,
    part: 'Partie 6 : Le Haut-Sénégal',
    title: 'Problèmes et perspectives de développement',
    desc: 'Éloignement et enclavement intérieur, pollution liée à l’orpaillage (mercure, déforestation), protection du Niokolo-Koba et routes/rail.',
    intro: 'Le Haut-Sénégal dispose d’atouts considérables mais doit concilier développement rapide et protection de son environnement exceptionnel.',
    body: 'La région souffre encore de son éloignement de Dakar, de routes rurales insuffisantes pendant l’hivernage et du manque d’infrastructures sanitaires et scolaires dans les villages isolés. L’orpaillage artisanal non encadré entraîne déforestation, pollution des cours d’eau (mercure/cyanure) et abandon scolaire de certains jeunes. Les perspectives visent à moderniser le rail et les routes, encadrer les mines, transformer le coton et l’or localement et protéger le Parc du Niokolo-Koba.',
    calloutTitle: 'Protéger l’environnement et l’école',
    calloutBody: 'L’avenir du Haut-Sénégal repose sur l’exploitation responsable des mines, l’éducation des jeunes et la sauvegarde de ses forêts et de sa faune.',
    quiz: [
      { id: 'q-6g39-1', question: 'Quel danger écologique provoque l’orpaillage clandestin (non encadré) à Kédougou ?', options: ['La pollution des rivières et la déforestation', 'La montée des glaces', 'L’augmentation des poissons'], correctIndex: 0, explanation: 'Les produits chimiques utilisés polluent les cours d’eau et abîment les sols.' },
      { id: 'q-6g39-2', question: 'Quel problème freine les échanges dans certains villages éloignés du Haut-Sénégal ?', options: ['L’enclavement et le manque de pistes praticables toute l’année', 'Trop d’autoroutes', 'Manque de soleil'], correctIndex: 0, explanation: 'Les pistes deviennent difficiles d’accès en saison des pluies.' },
      { id: 'q-6g39-3', question: 'Quelle mesure aide à préparer l’avenir des jeunes de la région ?', options: ['Maintenir les enfants à l’école et développer la formation professionnelle', 'Fermer les écoles', 'Encourager le travail dangereux dans les mines'], correctIndex: 0, explanation: 'La scolarisation et la formation permettent d’accéder aux métiers qualifiés.' }
    ],
    exercises: [
      { id: 'ex-6g39-1', title: 'Exercice 1 — Bilan', statement: 'Cite deux problèmes majeurs du Haut-Sénégal et une solution pour chacun.', solution: '1) Enclavement → construire des routes et moderniser le rail. 2) Pollution liée à l’orpaillage → encadrer l’activité, interdire les produits toxiques et protéger les rivières.' },
      { id: 'ex-6g39-2', title: 'Exercice 2 — Révision des 6 régions', statement: 'Cite les 6 grandes régions géographiques du Sénégal étudiées en 6ème.', solution: '1) Bassin arachidier ; 2) Dakar et littoral central ; 3) Ferlo ; 4) Vallée du Sénégal ; 5) Casamance ; 6) Haut-Sénégal.' }
    ],
    memo: ['Défis : enclavement, risques de l’orpaillage non encadré, braconnage.', 'Perspectives : routes/rail, mines durables, protection du Niokolo-Koba, scolarisation.'],
    lexicon: [{ term: 'Orpaillage', def: 'Recherche et extraction artisanale de l’or dans les rivières ou les sols.' }]
  })
];
