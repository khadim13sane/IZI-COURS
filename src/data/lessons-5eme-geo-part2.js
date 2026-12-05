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

export const LESSONS_5EME_GEO_PART2 = [
  buildGeoLesson({
    id: '5eme-geo-14-agriculture',
    part: 'Partie 4 : Chapitre III — Les aspects économiques',
    chapter: 'Chapitre III : Aspects économiques',
    title: 'L’agriculture',
    description: 'Cultures vivrières (mil, sorgho, riz, maïs, manioc), cultures commerciales (arachide, coton, canne à sucre, maraîchage des Niayes), atouts, contraintes et modernisation.',
    duration: '1 h',
    tags: ['Agriculture', 'Arachide', 'Riz', 'Mil', 'Niayes'],
    objectives: [
      'Distinguer les cultures vivrières et les cultures commerciales (ou de rente) du Sénégal.',
      'Localiser les grandes zones agricoles (Bassin arachidier, vallée du fleuve Sénégal, Niayes, Casamance).',
      'Expliquer les défis de l’agriculture sénégalaise et les solutions pour l’autosuffisance alimentaire.'
    ],
    prerequisites: ['Connaître les sols et le climat du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Cultures vivrières et cultures commerciales',
        paragraphs: [
          'L’agriculture sénégalaise associe deux grandes orientations : les cultures vivrières, destinées d’abord à nourrir les familles (mil, sorgho, maïs, riz, niébé, manioc), et les cultures commerciales ou industrielles, vendues sur les marchés locaux ou transformées et exportées (arachide, coton, canne à sucre, maraîchage).'
        ],
        table: {
          headers: ['Catégorie', 'Principales cultures', 'Zones principales'],
          rows: [
            ['Cultures vivrières', 'Mil, sorgho, maïs, riz, niébé, manioc', 'Bassin arachidier, vallée du fleuve (riz irrigué), Casamance'],
            ['Cultures industrielles / rente', 'Arachide, coton, canne à sucre (CSS), tomate industrielle', 'Bassin arachidier, Tamba/Kolda (coton), Richard-Toll (sucre)'],
            ['Maraîchage & arboriculture', 'Oignon, pomme de terre, carotte, mangue, banane', 'Niayes, Casamance, Tambacounda']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Une agriculture encore très dépendante des pluies',
        paragraphs: [
          'L’agriculture emploie près de la moitié des actifs du pays, mais elle reste majoritairement pluviale (dépendant de l’hivernage de juin à octobre) et familiale. Elle est donc vulnérable aux irrégularités des pluies, aux criquets pèlerins, à l’appauvrissement et à la salinisation des sols, ainsi qu’au manque de matériel motorisé et de stockage.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Voies de modernisation et souveraineté alimentaire',
        paragraphs: [
          'Pour sécuriser les récoltes, l’État et les producteurs misent sur la maîtrise de l’eau (grands périmètres irrigués de la vallée du fleuve Sénégal et du bassin de l’Anambé permettant jusqu’à deux récoltes de riz par an), la diffusion de semences sélectionnées, le compostage organique et l’essor du maraîchage dans les Niayes.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne confonds pas culture vivrière (pour se nourrir, comme le mil ou le riz) et culture de rente/industrielle (pour vendre ou transformer, comme le coton ou l’arachide).\n2) L’agriculture irriguée (vallée du fleuve, Anambé) ne dépend pas uniquement de la pluie d’hivernage, contrairement à l’agriculture pluviale.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle région est le premier pôle maraîcher du Sénégal (oignons, choux, carottes) ?', options: ['Les Niayes', 'Le Ferlo Est', 'Kédougou', 'Matam'], correctIndex: 0, explanation: 'Les cuvettes humides des Niayes fournissent la majeure partie des légumes du pays.' },
      { id: 'q2', question: 'Où se trouve la principale zone de culture de la canne à sucre (CSS) au Sénégal ?', options: ['Richard-Toll (vallée du fleuve)', 'Ziguinchor', 'Dakar', 'Louga'], correctIndex: 0, explanation: 'La Compagnie Sucrière Sénégalaise est implantée à Richard-Toll.' },
      { id: 'q3', question: 'Quelle céréale est au cœur des programmes d’autosuffisance alimentaire dans la vallée du fleuve et en Casamance ?', options: ['Le riz', 'Le blé d’hiver', 'L’avoine', 'Le seigle'], correctIndex: 0, explanation: 'Le riz est l’aliment de base et fait l’objet de grands périmètres irrigués.' },
      { id: 'q4', question: 'Quel est le principal obstacle naturel à l’agriculture pluviale ?', options: ['L’irrégularité des pluies (sécheresse)', 'La neige', 'Les volcans', 'Le manque de soleil'], correctIndex: 0, explanation: 'La variabilité des pluies d’hivernage menace directement les récoltes non irriguées.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Classer des cultures', statement: 'Classer en vivrières ou commerciales/industrielles : mil, coton, manioc, arachide, canne à sucre, riz.', solution: 'Vivrières : mil, manioc, riz. Commerciales/industrielles : coton, arachide, canne à sucre.' },
      { id: 'ex2', title: 'Exercice 2 : Rôle de l’irrigation', statement: 'Pourquoi l’irrigation dans la vallée du fleuve Sénégal permet-elle deux récoltes de riz par an ?', solution: 'Parce que l’eau disponible toute l’année grâce aux barrages libère les paysans de la dépendance aux seuls 3 mois d’hivernage.' },
      { id: 'ex3', title: 'Exercice 3 : Améliorer les rendements', statement: 'Citer deux moyens pour moderniser l’agriculture familiale.', solution: 'Faciliter l’accès aux semences certifiées/engrais organiques et mécaniser les travaux agricoles.' }
    ],
    memo: ['Vivrières : mil, riz, maïs, niébé, manioc.', 'Commerciales : arachide, coton, canne à sucre, maraîchage (Niayes).', 'Défis : maîtrise de l’eau, fertilité des sols, équipement.'],
    lexicon: [
      { term: 'Culture vivrière', def: 'Culture destinée en priorité à l’alimentation des populations locales.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-15-elevage',
    part: 'Partie 4 : Chapitre III — Les aspects économiques',
    chapter: 'Chapitre III : Aspects économiques',
    title: 'L’élevage',
    description: 'Cheptel varié (bovins, ovins, caprins, volaille), opposition entre élevage extensif transhumant (Ferlo) et élevage intensif/embouche (périurbain), difficultés et valorisation.',
    duration: '1 h',
    tags: ['Élevage', 'Transhumance', 'Ferlo', 'Embouche'],
    objectives: [
      'Identifier les principales espèces élevées et les grandes zones d’élevage (Ferlo, Bassin arachidier, Sud).',
      'Comparer l’élevage extensif traditionnel et l’élevage intensif moderne (embouche, aviculture, laiteries).',
      'Expliquer les contraintes (sécheresse, feux de brousse, vols de bétail) et les solutions.'
    ],
    prerequisites: ['Connaître la steppe du Ferlo et la notion de transhumance.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Un cheptel abondant et deux modes d’élevage',
        paragraphs: [
          'Le Sénégal possède un important cheptel de bovins (zébus gobras au Nord, taurins ndamas résistants à la mouche tsé-tsé au Sud), d’ovins (moutons), de caprins et une aviculture en plein essor.',
          'L’élevage extensif domine dans le Ferlo et la vallée du fleuve : les troupeaux se déplacent (transhumance) au gré des pâturages et des points d’eau. L’élevage intensif (embouche bovine/ovine, fermes laitières et avicoles) se développe autour des grandes villes (Dakar, Thiès, Kaolack).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Rôle économique et social',
        paragraphs: [
          'L’élevage fournit viande, lait, peaux, fumier pour les champs et énergie de traction (bœufs, chevaux, ânes). Les fêtes religieuses (Tabaski) génèrent une forte demande en moutons.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Contraintes et modernisation',
        paragraphs: [
          'Le manque d’eau et de fourrage en saison sèche, les feux de brousse, les maladies animales et le vol de bétail freinent la filière. La création de forages pastoraux, la vaccination et les unités laitières locales (Richard-Toll, Dahra, Kolda) améliorent la production.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle région est le principal berceau de l’élevage extensif transhumant ?', options: ['Le Ferlo (Nord-Centre)', 'Le Cap-Vert', 'La Basse-Casamance', 'L’île de Gorée'], correctIndex: 0, explanation: 'La zone sylvopastorale du Ferlo est le cœur de l’élevage extensif.' },
      { id: 'q2', question: 'Quelle race bovine du Sud résiste bien à la maladie du sommeil (trypanosomiase) ?', options: ['Le ndama', 'Le zébu gobra', 'Le mouton ladoum', 'Le cheval'], correctIndex: 0, explanation: 'Le taurin ndama est adapté aux zones humides du Sud.' },
      { id: 'q3', question: 'Qu’est-ce que l’embouche ?', options: ['Une maladie du bétail', 'L’engraissement intensif du bétail à l’étable avant la vente', 'Une danse traditionnelle', 'Un feu de brousse'], correctIndex: 1, explanation: 'L’embouche consiste à nourrir intensivement les animaux pour obtenir plus de viande.' },
      { id: 'q4', question: 'Quel secteur de l’élevage s’est le plus développé près des villes pour répondre à la demande urbaine ?', options: ['L’aviculture (poulets et œufs) et les fermes laitières', 'L’élevage de rennes', 'La chasse', 'L’élevage de chameaux'], correctIndex: 0, explanation: 'L’aviculture périurbaine couvre presque toute la demande nationale en poulets et œufs.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Extensif vs Intensif', statement: 'Comparer l’élevage extensif et l’élevage intensif sur deux critères (alimentation, mobilité).', solution: 'Extensif : pâturages naturels, grande mobilité (transhumance). Intensif : nourriture concentrée/fourrage en enclos, animaux sédentaires.' },
      { id: 'ex2', title: 'Exercice 2 : Solidarité agriculture-élevage', statement: 'Comment l’élevage aide-t-il l’agriculture ?', solution: 'Par la fumure organique (engrais naturel) et la traction animale (charrues, charrettes).' },
      { id: 'ex3', title: 'Exercice 3 : Solutions pour le Ferlo', statement: 'Citer deux aménagements utiles aux éleveurs du Ferlo.', solution: 'Des forages pastoraux équipés de abreuvoirs et des pare-feux contre les feux de brousse.' }
    ],
    memo: ['Ferlo = élevage extensif transhumant ; zones périurbaines = embouche, lait, aviculture.', 'Contraintes : eau, fourrage, feux de brousse ; solutions : forages, vaccination, laiteries.'],
    lexicon: [
      { term: 'Embouche', def: 'Technique d’élevage intensif visant à engraisser rapidement bovins ou ovins pour la boucherie.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-16-peche',
    part: 'Partie 4 : Chapitre III — Les aspects économiques',
    chapter: 'Chapitre III : Aspects économiques',
    title: 'La pêche',
    description: 'Atouts maritimes (upwelling, plateau continental), pêche artisanale (pirogues motorisées : Mbour, Cayar, Saint-Louis) et pêche industrielle, transformation, exportations et surpêche.',
    duration: '1 h',
    tags: ['Pêche', 'Pêche artisanale', 'Upwelling', 'Surpêche'],
    objectives: [
      'Expliquer pourquoi les côtes sénégalaises sont particulièrement poissonneuses (upwelling, plateau continental).',
      'Distinguer la pêche artisanale et la pêche industrielle, ainsi que la pêche continentale.',
      'Identifier l’importance économique de la pêche et les menaces liées à la surpêche.'
    ],
    prerequisites: ['Connaître les 700 km de côtes atlantiques du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Des conditions naturelles très favorables',
        paragraphs: [
          'La façade atlantique du Sénégal bénéficie d’un large plateau continental et du phénomène d’upwelling : les alizés poussent les eaux chaudes de surface vers le large et font remonter des eaux froides profondes riches en sels minéraux et en plancton, attirant d’immenses bancs de poissons (sardinelles, thiofs, thons).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Pêche artisanale et pêche industrielle',
        paragraphs: [
          'La pêche artisanale (plus de 80 % des captures) utilise des pirogues en bois motorisées basées dans de grands centres comme Mbour, Joal, Cayar, Saint-Louis (Guet Ndar), Dakar (Soumbédioune) et Kafountine. Les femmes jouent un rôle central dans la transformation artisanale (poisson séché, braisé « kétiakh », fumé « métora », « yeet »).',
          'La pêche industrielle utilise des chalutiers et thoniers basés au port de Dakar et travaille surtout pour les conserveries et l’exportation.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Défis : surpêche et gestion durable',
        paragraphs: [
          'La raréfaction de certaines espèces due à la surpêche, aux filets non réglementaires et aux licences étrangères impose le respect des périodes de repos biologique, le contrôle des mailles de filets, le développement de l’aquaculture et la sécurité en mer pour les pêcheurs.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Comment s’appelle la remontée d’eaux froides riches en nutriments qui rend les côtes sénégalaises poissonneuses ?', options: ['L’harmattan', 'L’upwelling', 'Le ruissellement', 'La diagenèse'], correctIndex: 1, explanation: 'L’upwelling enrichit le plancton et attire de grands bancs de poissons.' },
      { id: 'q2', question: 'Quelle forme de pêche réalise plus de 80 % des débarquements au Sénégal ?', options: ['La pêche artisanale en pirogue', 'La pêche en sous-marin', 'La pêche glaciaire', 'La pêche industrielle uniquement'], correctIndex: 0, explanation: 'Les pirogues motorisées de la pêche artisanale assurent l’essentiel des captures.' },
      { id: 'q3', question: 'Citer un grand port de pêche artisanale du Sénégal.', options: ['Mbour (ou Cayar, Saint-Louis, Joal)', 'Tambacounda', 'Matam', 'Kédougou'], correctIndex: 0, explanation: 'Mbour, Joal, Cayar et Saint-Louis sont des centres majeurs de pêche artisanale.' },
      { id: 'q4', question: 'Quel moyen aide à préserver la ressource halieutique face à la surpêche ?', options: ['Respecter le repos biologique et interdire les filets à petites mailles', 'Pêcher tous les alevins', 'Jeter du plastique en mer', 'Supprimer les contrôles'], correctIndex: 0, explanation: 'Le repos biologique laisse aux poissons le temps de se reproduire.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Rôle des femmes', statement: 'Quel rôle économique majeur jouent les femmes dans la filière pêche au Sénégal ?', solution: 'Elles assurent le mareyage local et surtout la transformation artisanale (séchage, braisage, fumage) du poisson.' },
      { id: 'ex2', title: 'Exercice 2 : Pêche artisanale vs industrielle', statement: 'Donner deux différences entre pêche artisanale et pêche industrielle.', solution: 'Artisanale : pirogues en bois, sorties courtes, approvisionne le marché local et la transformation. Industrielle : grands navires (chalutiers/thoniers) équipés de chambres froides, destinée surtout à l’exportation.' },
      { id: 'ex3', title: 'Exercice 3 : Protéger la mer', statement: 'Pourquoi les filets à mailles trop fines sont-ils interdits ?', solution: 'Parce qu’ils capturent les jeunes poissons (alevins) avant qu’ils n’aient pu se reproduire, épuisant les stocks.' }
    ],
    memo: ['Atout naturel : plateau continental + upwelling.', 'Pêche artisanale (> 80 % des prises : Mbour, Joal, Cayar, Saint-Louis) + transformation par les femmes.', 'Défi : lutter contre la surpêche (repos biologique, aquaculture).'],
    lexicon: [
      { term: 'Upwelling', def: 'Remontée d’eaux océaniques froides riches en sels minéraux favorisant la vie marine.' },
      { term: 'Repos biologique', def: 'Période d’arrêt temporaire de la pêche pour permettre la reproduction des poissons.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-17-artisanat-industrie',
    part: 'Partie 4 : Chapitre III — Les aspects économiques',
    chapter: 'Chapitre III : Aspects économiques',
    title: 'Artisanat et industrie',
    description: 'Richesse de l’artisanat d’art et de service, tissu industriel concentré à Dakar-Thiès (agroalimentaire, chimie/phosphates, cimenterie, mines d’or), atouts et contraintes énergétiques.',
    duration: '1 h',
    tags: ['Artisanat', 'Industrie', 'Agroalimentaire', 'Mines'],
    objectives: [
      'Distinguer l’artisanat d’art, l’artisanat de production et l’artisanat de service.',
      'Localiser les principaux pôles et branches industrielles du Sénégal (Dakar-Rufisque-Diamniadio, Thiès, vallée du fleuve, Kédougou).',
      'Expliquer les atouts et les freins (coût de l’énergie, concurrence) au développement industriel.'
    ],
    prerequisites: ['Connaître les ressources agricoles et minières du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Un artisanat créatif et pourvoyeur d’emplois',
        paragraphs: [
          'L’artisanat joue un rôle social et économique majeur : artisanat d’art (tapisserie de Thiès, bijouterie, sculpture, maroquinerie, vannerie), artisanat de production (couture, menuiserie, forge, poterie) et artisanat de service (mécanique, coiffure, réparation). Il forme de nombreux apprentis.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Une industrie concentrée sur l’axe Dakar – Thiès',
        table: {
          headers: ['Branche industrielle', 'Productions / Exemples'],
          rows: [
            ['Agroalimentaire (1re branche)', 'Huileries d’arachide (Suneor/COPEOL), sucrerie (CSS), conserveries de thon, laiteries, minoteries'],
            ['Chimie et matériaux', 'Engrais/acide phosphorique (ICS à Taïba), cimenteries (Sococim, Ciments du Sahel, Dangote)'],
            ['Industries extractives', 'Phosphates (Taïba, Matam), or (Sabodala à Kédougou), zircon (Diogo), hydrocarbures (Sangomar, GTA)']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Contraintes et perspectives',
        paragraphs: [
          'L’industrie sénégalaise reste freinée par le coût de l’électricité, la concurrence des produits importés et le faible taux de transformation locale. Le développement des parcs industriels (Diamniadio), des énergies renouvelables et du gaz national ouvre de nouvelles perspectives.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est la première branche industrielle du Sénégal ?', options: ['L’aéronautique', 'L’agroalimentaire', 'La construction navale lourde', 'L’horlogerie'], correctIndex: 1, explanation: 'L’agroalimentaire (huile, sucre, farine, conserves, lait) occupe la première place.' },
      { id: 'q2', question: 'Dans quelle zone se concentre l’essentiel des usines sénégalaises ?', options: ['L’axe Dakar – Rufisque – Thiès', 'Le Ferlo central', 'Le parc du Djoudj', 'La frontière Est uniquement'], correctIndex: 0, explanation: 'Dakar et Thiès concentrent la majorité des infrastructures portuaires, énergétiques et industrielles.' },
      { id: 'q3', question: 'Quel type d’artisanat regroupe la tapisserie de Thiès et la maroquinerie ?', options: ['Artisanat d’art', 'Industrie lourde', 'Secteur primaire', 'Commerce extérieur'], correctIndex: 0, explanation: 'La tapisserie de Thiès (Manufactures Sénégalaises des Arts Décoratifs) est un fleuron de l’artisanat d’art.' },
      { id: 'q4', question: 'Quel est un frein majeur au développement industriel au Sénégal ?', options: ['Le coût élevé de l’énergie (électricité)', 'Le manque de soleil', 'L’absence de port', 'Le manque de jeunes'], correctIndex: 0, explanation: 'Le coût de l’énergie pèse sur la compétitivité des usines.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Classer des activités artisanales', statement: 'Classer en artisanat d’art, de production ou de service : mécanicien auto, sculpteur sur bois, menuisier, bijoutier.', solution: 'Art : sculpteur sur bois, bijoutier. Production : menuisier. Service : mécanicien auto.' },
      { id: 'ex2', title: 'Exercice 2 : Transformation locale', statement: 'Pourquoi est-il avantageux pour le Sénégal de transformer localement ses arachides, ses mangues ou ses phosphates plutôt que de les exporter bruts ?', solution: 'La transformation crée des emplois sur place et rapporte beaucoup plus de valeur ajoutée à l’exportation.' },
      { id: 'ex3', title: 'Exercice 3 : Citer trois usines ou filières', statement: 'Citer trois productions industrielles importantes du Sénégal.', solution: 'Ciment (Rufisque/Pout), sucre (Richard-Toll), engrais/phosphates (Taïba), huile d’arachide, or (Sabodala)...' }
    ],
    memo: ['Artisanat : d’art (tapisserie de Thiès), de production et de service.', 'Industrie (axe Dakar-Thiès) : agroalimentaire, cimenteries, chimie (ICS), mines (or, phosphates, zircon) et hydrocarbures.'],
    lexicon: [
      { term: 'Valeur ajoutée', def: 'Richesse supplémentaire créée lors de la transformation d’une matière première en produit fini.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-18-tourisme',
    part: 'Partie 4 : Chapitre III — Les aspects économiques',
    chapter: 'Chapitre III : Aspects économiques',
    title: 'Le tourisme',
    description: 'Atouts touristiques (climat ensoleillé, plages, patrimoine historique de Gorée et Saint-Louis, parcs naturels, hospitalité « teranga »), pôles (Petite Côte, Dakar, Casamance) et défis.',
    duration: '1 h',
    tags: ['Tourisme', 'Teranga', 'Petite Côte', 'Gorée'],
    objectives: [
      'Identifier les atouts naturels, culturels et humains du tourisme sénégalais.',
      'Localiser les principaux pôles touristiques (Dakar-Gorée, Petite Côte/Saly, Saint-Louis, Sine-Saloum, Casamance).',
      'Expliquer les retombées économiques du tourisme et les précautions pour un tourisme durable.'
    ],
    prerequisites: ['Connaître les sites naturels et historiques du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. De nombreux atouts naturels et culturels',
        paragraphs: [
          'Proche de l’Europe (5 à 6 h de vol) et doté de la célèbre « teranga » (hospitalité), le Sénégal attire les visiteurs par son ensoleillement, ses plages, ses sites historiques classés à l’UNESCO (île de Gorée, Saint-Louis, cercles mégalithiques, pays Bassari) et ses parcs naturels (Djoudj, Niokolo-Koba, Delta du Saloum).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Les grandes régions touristiques',
        paragraphs: [
          'On distingue le tourisme balnéaire sur la Petite Côte (Saly Portudal, Somone, Pointe Sarène) et au Cap Skirring (Casamance), le tourisme d’affaires et culturel à Dakar et Gorée, et l’écotourisme dans le Sine-Saloum, à Saint-Louis et au Sénégal oriental.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Retombées et enjeux d’un tourisme durable',
        paragraphs: [
          'Le tourisme crée des emplois directs (hôtels, guides, restauration) et indirects (artisanat, maraîchage) et rapporte des devises. Pour durer, il doit respecter l’environnement littoral, valoriser la culture locale et mieux former les professionnels.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle valeur sénégalaise d’hospitalité est reconnue comme un atout touristique majeur ?', options: ['La teranga', 'La macrocéphalie', 'L’upwelling', 'La jachère'], correctIndex: 0, explanation: 'La teranga désigne l’accueil chaleureux et généreux.' },
      { id: 'q2', question: 'Quelle zone abrite les grandes stations balnéaires de Saly et Pointe Sarène ?', options: ['La Petite Côte', 'Le Ferlo', 'La vallée du fleuve', 'Kédougou'], correctIndex: 0, explanation: 'La Petite Côte (au Sud de Dakar) est le premier pôle balnéaire du pays.' },
      { id: 'q3', question: 'Lequel de ces sites est classé au patrimoine mondial de l’UNESCO ?', options: ['L’île de Gorée (et Saint-Louis, Djoudj, Saloum, Bassari...)', 'Un stade de quartier', 'Une carrière de sable', 'Une autoroute'], correctIndex: 0, explanation: 'Gorée, Saint-Louis, le Djoudj, le Niokolo-Koba, le Saloum, les mégalithes et le pays Bassari sont inscrits à l’UNESCO.' },
      { id: 'q4', question: 'Quel type de tourisme met en valeur la nature et les populations locales tout en protégeant les écosystèmes ?', options: ['L’écotourisme (tourisme durable)', 'Le tourisme polluant', 'Le braconnage', 'La surpêche'], correctIndex: 0, explanation: 'L’écotourisme respecte les milieux naturels et profite aux communautés locales.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Associer pôle et type de tourisme', statement: 'Associer : Saly, Gorée, Delta du Saloum avec tourisme culturel/historique, tourisme balnéaire, écotourisme.', solution: 'Saly → balnéaire ; Gorée → culturel/historique ; Delta du Saloum → écotourisme.' },
      { id: 'ex2', title: 'Exercice 2 : Emplois induits', statement: 'Comment le tourisme aide-t-il aussi les artisans et les maraîchers ?', solution: 'Les touristes achètent des œuvres artisanales (souvenirs, tissus, sculptures) et les hôtels achètent des légumes et fruits locaux.' },
      { id: 'ex3', title: 'Exercice 3 : Saisonnalité', statement: 'Pourquoi la haute saison touristique au Sénégal se situe-t-elle entre novembre et avril ?', solution: 'Parce que c’est la saison sèche, fraîche et ensoleillée au Sénégal, alors qu’il fait froid en Europe.' }
    ],
    memo: ['Atouts : soleil, plages, patrimoine UNESCO (Gorée, Saint-Louis...), parcs, teranga.', 'Pôles : Petite Côte (Saly), Dakar-Gorée, Casamance (Cap Skirring), Saloum, Saint-Louis.'],
    lexicon: [
      { term: 'Écotourisme', def: 'Forme de tourisme responsable centrée sur la découverte de la nature et le respect de l’environnement et des habitants.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-19-transports-commerce-interieur',
    part: 'Partie 4 : Chapitre III — Les aspects économiques',
    chapter: 'Chapitre III : Aspects économiques',
    title: 'Transports et commerce intérieur',
    description: 'Réseaux de transport (routes et autoroutes, rail, ports de Dakar et Ziguinchor, aéroport AIBD), organisation du commerce intérieur (loumas, marchés urbains, secteur informel) et modernisation.',
    duration: '1 h',
    tags: ['Transports', 'AIBD', 'Loumas', 'Commerce intérieur'],
    objectives: [
      'Décrire les réseaux de transport routier, ferroviaire, maritime/fluvial et aérien du Sénégal.',
      'Expliquer le rôle des marchés hebdomadaires (loumas) et du commerce urbain dans les échanges intérieurs.',
      'Identifier les progrès récents (autoroutes, TER, BRT, AIBD) et les axes à désenclaver.'
    ],
    prerequisites: ['Connaître les grandes villes et zones de production agricole du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les infrastructures de transport',
        paragraphs: [
          'La route assure l’essentiel des déplacements intérieurs (réseau en étoile autour de Dakar, autoroutes Dakar-Diamniadio-AIBD-Mbour et Ila Touba, pont de la Sénégambie sur la Gambie).',
          'Le transport aérien s’appuie sur l’aéroport international Blaise Diagne (AIBD à Diass) et des aérodromes régionaux ; le transport maritime repose sur le Port Autonome de Dakar (plus Ziguinchor, Kaolack, Saint-Louis), tandis que la voie ferrée Dakar-Bamako reste à réhabiliter hors du TER.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Le commerce intérieur : loumas et marchés',
        paragraphs: [
          'En milieu rural, les marchés hebdomadaires appelés « loumas » (Diaobé, Dahra, Passy...) jouent un rôle vital : les paysans et éleveurs y vendent leurs récoltes et bétail et achètent des produits manufacturés.',
          'En ville, le commerce combine grands marchés traditionnels (Sandaga, Castor, Ocass à Touba), boutiques de quartier, supermarchés et commerce numérique.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Enjeux : fluidité et désenclavement',
        paragraphs: [
          'Améliorer les routes rurales (pistes de production), le transport fluvial (liaison maritime Dakar-Ziguinchor par les navires Aline Sitoé Diatta / Aguène / Diambogne) et la fluidité urbaine facilite l’écoulement des récoltes et baisse les prix.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel mode de transport assure la plus grande part des échanges intérieurs au Sénégal ?', options: ['Le transport routier', 'Le transport fluvial', 'Le métro', 'Le téléphérique'], correctIndex: 0, explanation: 'La route reste le principal mode de transport intérieur.' },
      { id: 'q2', question: 'Comment appelle-t-on les grands marchés hebdomadaires en milieu rural au Sénégal ?', options: ['Les loumas', 'Les bolongs', 'Les tannes', 'Les ribats'], correctIndex: 0, explanation: 'Les loumas réunissent producteurs et commerçants chaque semaine dans un bourg.' },
      { id: 'q3', question: 'Quel aéroport international dessert principalement le Sénégal depuis 2017 ?', options: ['L’aéroport Blaise Diagne (AIBD) à Diass', 'L’aérodrome de Podor', 'L’aéroport de Kédougou', 'Le port de Kaolack'], correctIndex: 0, explanation: 'L’AIBD a remplacé Léopold Sédar Senghor pour les vols internationaux commerciaux.' },
      { id: 'q4', question: 'À quoi sert principalement la liaison maritime Dakar – Ziguinchor ?', options: ['Relier facilement la Casamance et la capitale pour passagers et marchandises', 'Pêcher en haute mer uniquement', 'Traverser le fleuve Sénégal', 'Exporter vers le Japon'], correctIndex: 0, explanation: 'Elle désenclave la Casamance en contournant la Gambie par mer.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Rôle d’un louma', statement: 'Expliquer l’utilité d’un louma comme celui de Diaobé ou Dahra pour les habitants d’un village.', solution: 'Il permet de vendre directement les productions locales (mil, arachide, bétail, fruits) et de s’approvisionner en produits de première nécessité à bon prix.' },
      { id: 'ex2', title: 'Exercice 2 : Désenclavement', statement: 'Citer deux infrastructures qui facilitent la liaison entre Dakar et le Sud du pays.', solution: 'Le pont sur le fleuve Gambie (Farafenni) et la liaison maritime Dakar-Ziguinchor (ainsi que l’aéroport de Ziguinchor / Cap Skirring).' },
      { id: 'ex3', title: 'Exercice 3 : Transports urbains', statement: 'Quel problème résolvent le TER et le BRT dans la région de Dakar ?', solution: 'Ils réduisent les embouteillages et les temps de trajet quotidiens entre la banlieue, Diamniadio et le centre-ville.' }
    ],
    memo: ['Transports : routes/autoroutes en étoile, port de Dakar, AIBD, TER/BRT, liaison maritime Dakar-Ziguinchor.', 'Commerce intérieur : loumas ruraux + marchés urbains.'],
    lexicon: [
      { term: 'Louma', def: 'Marché hebdomadaire rural ou semi-urbain où s’échangent produits agricoles, bétail et articles courants.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-20-echanges-exterieurs',
    part: 'Partie 4 : Chapitre III — Les aspects économiques',
    chapter: 'Chapitre III : Aspects économiques',
    title: 'Les échanges extérieurs',
    description: 'Exportations du Sénégal (or, produits halieutiques, phosphates/engrais, produits arachidiers, horticulture), importations (pétrole, riz, machines), balance commerciale déficitaire et partenaires.',
    duration: '1 h',
    tags: ['Importations', 'Exportations', 'Balance commerciale', 'CEDEAO'],
    objectives: [
      'Identifier les principaux produits exportés et importés par le Sénégal.',
      'Définir la balance commerciale et expliquer pourquoi elle est généralement déficitaire.',
      'Citer les grands partenaires commerciaux (CEDEAO/Mali, Union européenne, Asie) et les moyens de réduire le déficit.'
    ],
    prerequisites: ['Connaître les productions agricoles, halieutiques et industrielles du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Ce que le Sénégal vend et achète au monde',
        table: {
          headers: ['Exportations (ventes)', 'Importations (achats)'],
          rows: [
            ['Or, phosphates, acide phosphorique, ciment, zircon', 'Hydrocarbures raffinés, véhicules, machines et équipements'],
            ['Poissons et crustacés, huile d’arachide, mangues, tomates', 'Denrées alimentaires (riz, blé, sucre, huiles), produits pharmaceutiques']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Une balance commerciale déficitaire',
        paragraphs: [
          'La balance commerciale est la différence entre la valeur des exportations et celle des importations. Au Sénégal, la valeur des importations dépasse celle des exportations : la balance commerciale est donc déficitaire, car le pays achète cher des produits manufacturés, du pétrole et du riz, tout en exportant surtout des matières premières ou peu transformées.'
        ],
        formula: 'Balance commerciale = Valeur des exportations − Valeur des importations'
      },
      {
        id: 'sec-3',
        title: '3. Partenaires et perspectives',
        paragraphs: [
          'Les principaux partenaires sont l’Afrique de l’Ouest (notamment le Mali, premier client régional via le port de Dakar), l’Union européenne (France, Espagne, Italie), la Suisse (or), l’Inde (acide phosphorique) et la Chine. L’exploitation du pétrole/gaz, l’autosuffisance en riz et l’industrialisation visent à rééquilibrer ces échanges.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quand dit-on qu’une balance commerciale est déficitaire ?', options: ['Quand les exportations valent plus que les importations', 'Quand les importations valent plus que les exportations', 'Quand il n’y a aucun échange', 'Quand les deux sont égales'], correctIndex: 1, explanation: 'Un déficit commercial signifie que le pays achète à l’étranger pour une valeur supérieure à ce qu’il vend.' },
      { id: 'q2', question: 'Lequel de ces produits figure parmi les principales exportations du Sénégal ?', options: ['L’or, les produits de la pêche et les phosphates', 'Le blé et les voitures de luxe', 'Le cacao', 'Les ordinateurs'], correctIndex: 0, explanation: 'Or, produits halieutiques, acide phosphorique/phosphates et ciment dominent les exportations.' },
      { id: 'q3', question: 'Quel pays voisin est l’un des tout premiers clients du Sénégal en Afrique ?', options: ['Le Mali', 'L’Égypte', 'L’Afrique du Sud', 'Le Kenya'], correctIndex: 0, explanation: 'Le Mali importe énormément de produits et de ciment via le Sénégal.' },
      { id: 'q4', question: 'Comment réduire le déficit commercial du Sénégal ?', options: ['En important encore plus de riz', 'En produisant et transformant davantage localement (riz, énergie, industrie)', 'En fermant le port de Dakar', 'En arrêtant la pêche'], correctIndex: 1, explanation: 'Produire localement (substituer aux importations) et exporter des produits transformés améliore la balance.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer une balance commerciale', statement: 'Un pays exporte pour 3 200 milliards FCFA et importe pour 5 000 milliards FCFA. Calculer sa balance commerciale et qualifier la situation.', solution: '3 200 - 5 000 = -1 800 milliards FCFA. La balance commerciale est déficitaire de 1 800 milliards FCFA.' },
      { id: 'ex2', title: 'Exercice 2 : Trier importations et exportations', statement: 'Indiquer si le Sénégal exporte ou importe principalement : 1) machines industrielles ; 2) acide phosphorique ; 3) blé ; 4) poisson congelé.', solution: 'Importe : machines industrielles, blé. Exporte : acide phosphorique, poisson congelé.' },
      { id: 'ex3', title: 'Exercice 3 : Consommer local', statement: 'En quoi acheter du riz de la vallée ou des mangues locales aide-t-il l’économie du Sénégal ?', solution: 'Cela réduit les importations coûteuses en devises et soutient les revenus des producteurs sénégalais.' }
    ],
    memo: ['Balance commerciale = Exportations - Importations (déficitaire au Sénégal).', 'Exports : or, pêche, phosphates/engrais, ciment, horticulture ; Imports : énergie, machines, riz/blé.', 'Partenaires : CEDEAO (Mali), UE, Suisse, Inde, Chine.'],
    lexicon: [
      { term: 'Balance commerciale', def: 'Différence entre la valeur des exportations et la valeur des importations de biens d’un pays sur une année.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-21-jeunesse-population',
    part: 'Partie 5 : Chapitre IV — Synthèse',
    chapter: 'Chapitre IV : Synthèse',
    title: 'La jeunesse de la population : fardeau ou potentialité ?',
    description: 'Analyser le débat démographique sénégalais : charges sociales (éducation, santé, emploi des jeunes) face aux opportunités du dividende démographique (énergie, créativité, numérique).',
    duration: '2 h',
    tags: ['Jeunesse', 'Dividende démographique', 'Emploi', 'Formation'],
    objectives: [
      'Identifier les charges économiques et sociales liées à l’extrême jeunesse de la population.',
      'Expliquer comment une jeunesse bien formée et en bonne santé devient une force (dividende démographique).',
      'Proposer des priorités pour transformer la jeunesse en atout pour le Sénégal.'
    ],
    prerequisites: ['Connaître la pyramide des âges du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Pourquoi parle-t-on parfois de « fardeau » ?',
        paragraphs: [
          'Avec plus de la moitié de la population âgée de moins de 20 ans, l’État et les familles doivent supporter des dépenses énormes : construction d’écoles et d’universités, formation d’enseignants, soins pédiatriques, logements et insertion professionnelle de centaines de milliers de jeunes chaque année.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Une formidable potentialité (le dividende démographique)',
        paragraphs: [
          'Dans un monde où d’autres continents vieillissent, la jeunesse est une main-d’œuvre abondante, dynamique, réactive aux technologies numériques, au sport et à l’entrepreneuriat.',
          'Si elle est bien éduquée, qualifiée professionnellement et en bonne santé, elle devient un moteur de croissance économique : c’est le dividende démographique.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Conditions pour réussir ce pari',
        paragraphs: [
          'Investir dans l’éducation de qualité, la formation technique et professionnelle (métiers agricoles, BTP, numérique, énergies), l’entrepreneuriat des jeunes et l’égalité des chances entre filles et garçons.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Que faut-il pour que la jeunesse devienne un moteur de développement (dividende démographique) ?', options: ['Une bonne formation, la santé et des emplois qualifiés', 'L’abandon scolaire', 'L’absence d’écoles', 'L’émigration massive'], correctIndex: 0, explanation: 'Éducation, formation professionnelle et santé transforment la jeunesse en atout.' },
      { id: 'q2', question: 'Quel secteur demande chaque année de gros investissements à cause de la jeunesse ?', options: ['L’éducation et la formation', 'Les maisons de retraite uniquement', 'L’industrie spatiale', 'Le déneigement'], correctIndex: 0, explanation: 'L’arrivée continue de jeunes exige toujours plus d’écoles, de collèges et de formations.' },
      { id: 'q3', question: 'Dans quel domaine les jeunes Sénégalais montrent-ils particulièrement leur créativité ?', options: ['Le numérique, l’entrepreneuriat, la culture et le sport', 'Aucun domaine', 'Seulement l’attente', 'Le travail non qualifié uniquement'], correctIndex: 0, explanation: 'Les startups numériques, les métiers verts, l’artisanat moderne et la culture sont portés par les jeunes.' },
      { id: 'q4', question: 'Pourquoi la scolarisation des filles est-elle décisive pour l’avenir démographique ?', options: ['Elle permet leur autonomie, améliore la santé familiale et stabilise la croissance', 'Elle empêche le développement', 'Elle n’a aucun effet', 'Elle augmente l’analphabétisme'], correctIndex: 0, explanation: 'L’éducation des filles est l’un des leviers les plus puissants du développement.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Arguments pour un débat', statement: 'Donner deux arguments montrant que la jeunesse est une charge immédiate, et deux arguments montrant qu’elle est une richesse.', solution: 'Charge : coût élevé des écoles/santé et pression du chômage. Richesse : main-d’œuvre abondante, créativité/innovation et grand marché de consommation.' },
      { id: 'ex2', title: 'Exercice 2 : Formation professionnelle', statement: 'Pourquoi développer les lycées techniques et centres de formation professionnelle (CFP) ?', solution: 'Pour donner aux jeunes des métiers concrets (électricité, mécanique, agrobusiness, informatique) adaptés aux besoins du pays.' },
      { id: 'ex3', title: 'Exercice 3 : Ton projet', statement: 'En deux phrases, expliquer comment un élève de 5ème peut déjà préparer son avenir.', solution: 'En travaillant sérieusement à l’école pour acquérir des bases solides et en développant sa curiosité pour les métiers utiles à sa communauté.' }
    ],
    memo: ['Jeunesse (> 50 % < 20 ans) = charge immédiate (écoles, santé, emplois) mais énorme potentialité.', 'Clé : éducation + formation professionnelle + santé = dividende démographique.'],
    lexicon: [
      { term: 'Dividende démographique', def: 'Accélération de la croissance économique rendue possible lorsque la population active jeune et formée est nombreuse.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-22-relations-villes-campagnes',
    part: 'Partie 5 : Chapitre IV — Synthèse',
    chapter: 'Chapitre IV : Synthèse',
    title: 'Les relations villes-campagnes',
    description: 'Complémentarité indispensable entre milieux urbains et ruraux au Sénégal (approvisionnement alimentaire, main-d’œuvre, biens manufacturés, services) et déséquilibres à corriger.',
    duration: '2 h',
    tags: ['Villes-campagnes', 'Complémentarité', 'Exode rural', 'Échanges'],
    objectives: [
      'Montrer ce que les campagnes apportent aux villes et ce que les villes apportent aux campagnes.',
      'Identifier les déséquilibres (exode rural, étalement urbain sur les terres agricoles).',
      'Proposer des actions pour bâtir un partenariat équilibré entre villes et campagnes.'
    ],
    prerequisites: ['Connaître l’agriculture, le commerce intérieur et l’urbanisation au Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Des échanges constants et complémentaires',
        table: {
          headers: ['Ce que la campagne fournit à la ville', 'Ce que la ville fournit à la campagne'],
          rows: [
            ['Produits alimentaires (mil, riz, légumes, lait, viande, fruits)', 'Produits manufacturés (tissus, outils, ciment, téléphones)'],
            ['Matières premières pour les usines (arachide, coton)', 'Services spécialisés (hôpitaux, lycées, universités, banques)'],
            ['Main-d’œuvre jeune et dynamique', 'Débouchés commerciaux et transferts d’argent des travailleurs urbains']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Des tensions et déséquilibres',
        paragraphs: [
          'L’exode rural vide parfois les villages de leurs bras valides, tandis que la croissance des villes empiète sur de bonnes terres agricoles (par exemple dans les Niayes ou autour de Thiès et Mbour). De plus, les prix payés aux producteurs ruraux sont parfois trop bas par rapport au coût des produits urbains.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Vers un développement solidaire',
        paragraphs: [
          'Désenclaver les campagnes par de bonnes routes, installer des unités de transformation sur place et doter les bourgs ruraux d’eau, d’électricité et de collèges rendent les relations villes-campagnes plus justes.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel apport essentiel la campagne fournit-elle chaque jour aux habitants des villes ?', options: ['Les produits alimentaires (céréales, légumes, viande, lait)', 'Les usines automobiles', 'Les aéroports internationaux', 'Les ministères'], correctIndex: 0, explanation: 'Les campagnes nourrissent les villes en produits agricoles et d’élevage.' },
      { id: 'q2', question: 'Qu’apporte principalement la ville aux campagnes ?', options: ['Des biens manufacturés, des services (santé, lycée) et un marché pour vendre', 'Des terres de culture vierges', 'Des troupeaux sauvages', 'La pluie'], correctIndex: 0, explanation: 'Les villes fournissent services, équipements et débouchés commerciaux.' },
      { id: 'q3', question: 'Quel problème menace les terres maraîchères périurbaines (comme les Niayes) ?', options: ['L’étalement urbain et les constructions', 'Le froid polaire', 'La fonte des glaciers', 'L’excès d’arbres'], correctIndex: 0, explanation: 'L’extension des quartiers urbains réduit les surfaces cultivables.' },
      { id: 'q4', question: 'Comment aider les paysans à mieux vendre leurs récoltes en ville ?', options: ['Améliorer les pistes rurales et le stockage', 'Couper les routes', 'Interdire les loumas', 'Supprimer les camions'], correctIndex: 0, explanation: 'De bonnes routes et des entrepôts évitent les pertes et facilitent l’écoulement.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Tableau d’échanges', statement: 'Citer deux produits qui vont du village vers Dakar et deux qui vont de Dakar vers le village.', solution: 'Village → Dakar : oignons, mil (ou mangues, moutons). Dakar → Village : ciment, téléphones (ou médicaments, cahiers).' },
      { id: 'ex2', title: 'Exercice 2 : Conséquence du manque de pistes', statement: 'Que se passe-t-il pour les mangues de Casamance ou les tomates du fleuve s’il n’y a pas assez de routes ni d’usines de transformation ?', solution: 'Une grande partie pourrit sur place avant d’atteindre les marchés urbains.' },
      { id: 'ex3', title: 'Exercice 3 : Rôle des bourgs ruraux', statement: 'Pourquoi faut-il équiper les petites villes et gros villages en collèges et postes de santé ?', solution: 'Pour offrir de bonnes conditions de vie sur place et limiter l’exode rural forcé.' }
    ],
    memo: ['Complémentarité : campagnes (nourriture, matières premières) ↔ villes (services, produits fabriqués, marchés).', 'Enjeux : protéger les terres périurbaines et désenclaver les zones rurales.'],
    lexicon: [
      { term: 'Piste de production', def: 'Route rurale aménagée pour permettre l’évacuation des récoltes agricoles vers les marchés.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-23-disparites-regionales',
    part: 'Partie 5 : Chapitre IV — Synthèse',
    chapter: 'Chapitre IV : Synthèse',
    title: 'Les disparités régionales',
    description: 'Déséquilibres territoriaux entre l’axe Dakar-Thiès (infrastructures, emplois, écoles, hôpitaux) et les régions intérieures ou périphériques (Matam, Tambacounda, Kédougou, Sédhiou), causes et politiques de rééquilibrage.',
    duration: '2 h',
    tags: ['Disparités régionales', 'Aménagement du territoire', 'Pôles régionaux'],
    objectives: [
      'Identifier les principales inégalités entre les régions du Sénégal (population, infrastructures, accès aux services).',
      'Expliquer les causes historiques et naturelles de ces disparités.',
      'Présenter les politiques publiques visant un aménagement plus équilibré du territoire.'
    ],
    prerequisites: ['Connaître la répartition de la population et des industries au Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Constat : un fort contraste Ouest / intérieur',
        paragraphs: [
          'Malgré la richesse de tout le pays, le développement est inégalement réparti : la façade atlantique autour de Dakar et Thiès concentre la majorité des emplois formels, des hôpitaux spécialisés, des universités, des usines et des routes bitumées.',
          'À l’inverse, plusieurs régions de l’Est et du Sud (Kédougou, Tambacounda, Matam, Kaffrine, Sédhiou) souffrent davantage de l’éloignement, d’un accès plus difficile à certains services et d’un taux de pauvreté plus élevé.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Causes historiques et géographiques',
        paragraphs: [
          'Ces écarts viennent de l’époque coloniale (priorité donnée aux ports atlantiques et au Bassin arachidier), puis de l’attraction cumulée de Dakar après l’indépendance, ainsi que des contraintes climatiques (sécheresse au Ferlo) ou de l’enclavement (Casamance séparée par la Gambie).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Corriger les déséquilibres',
        paragraphs: [
          'L’aménagement du territoire cherche à créer de nouveaux pôles régionaux : construction d’universités régionales (Saint-Louis, Thiès, Bambey, Ziguinchor, Kaolack/Sine-Saloum), désenclavement routier (ponts, routes), électrification rurale et programmes d’urgence de développement communautaire (PUDC).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle zone du Sénégal concentre la majorité des usines, universités et grands hôpitaux ?', options: ['Dakar et Thiès', 'Kédougou', 'Matam', 'Le Ferlo'], correctIndex: 0, explanation: 'L’Ouest (Dakar et Thiès) concentre la majorité des infrastructures modernes.' },
      { id: 'q2', question: 'Quel héritage historique explique en partie l’avance économique de l’Ouest ?', options: ['La priorité coloniale donnée aux ports et à l’arachide', 'Les volcans du Ferlo', 'Les mines de charbon de Podor', 'L’absence de fleuves'], correctIndex: 0, explanation: 'Ports, voies ferrées et commerces ont été concentrés vers la côte atlantique.' },
      { id: 'q3', question: 'Quelle mesure contribue à rééquilibrer le territoire sénégalais ?', options: ['Ouvrir des universités régionales et désenclaver les zones rurales', 'Tout fermer hors de Dakar', 'Supprimer les routes de l’Est', 'Concentrer tous les hôpitaux dans une seule rue'], correctIndex: 0, explanation: 'Décentraliser universités, routes, eau et électricité réduit les écarts.' },
      { id: 'q4', question: 'Quel programme cible l’accès à l’eau, à l’électricité et aux pistes dans les zones rurales défavorisées ?', options: ['Le PUDC (développement communautaire)', 'La macrocéphalie', 'L’upwelling', 'Le quipu'], correctIndex: 0, explanation: 'Les programmes de développement communautaire améliorent les infrastructures de base en milieu rural.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Illustrer une disparité', statement: 'Donner deux exemples concrets de disparités entre Dakar et une région rurale de l’Est.', solution: '1) Densité de médecins/hôpitaux et d’établissements supérieurs beaucoup plus forte à Dakar. 2) Accès plus lent aux routes bitumées et à l’emploi salarié dans certaines zones de l’Est.' },
      { id: 'ex2', title: 'Exercice 2 : Rôle des universités régionales', statement: 'Pourquoi la création d’universités à Ziguinchor, Bambey, Thiès et dans le Sine-Saloum est-elle importante ?', solution: 'Elle évite à tous les bacheliers de devoir migrer vers Dakar et dynamise l’économie des régions.' },
      { id: 'ex3', title: 'Exercice 3 : Valoriser les atouts locaux', statement: 'Citer un atout propre à Kédougou ou Matam sur lequel appuyer son développement.', solution: 'Kédougou : ressources minières, tourisme naturel (Bassari, Niokolo-Koba). Matam : agriculture irriguée de la vallée du fleuve et phosphates.' }
    ],
    memo: ['Contraste fort entre l’Ouest (Dakar-Thiès) et les régions intérieures/périphériques.', 'Solutions : aménagement du territoire, universités régionales, routes, électrification rurale.'],
    lexicon: [
      { term: 'Aménagement du territoire', def: 'Ensemble des actions de l’État pour répartir plus équitablement les populations, activités et équipements sur le pays.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-24-regionalisation-developpement',
    part: 'Partie 5 : Chapitre IV — Synthèse',
    chapter: 'Chapitre IV : Synthèse',
    title: 'Régionalisation et développement communautaire',
    description: 'Décentralisation et Acte III au Sénégal (départements et communes élues), rôle des collectivités territoriales et participation citoyenne au développement communautaire.',
    duration: '2 h',
    tags: ['Décentralisation', 'Acte III', 'Communes', 'Développement local'],
    objectives: [
      'Comprendre le principe de la décentralisation (rapprocher la décision des citoyens).',
      'Connaître les collectivités territoriales actuelles du Sénégal (départements et communes) et leurs compétences.',
      'Expliquer le rôle du développement communautaire (associations de jeunes, groupements de femmes, GIE).'
    ],
    prerequisites: ['Connaître l’organisation administrative du Sénégal (régions, départements, communes).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. De la régionalisation à l’Acte III de la décentralisation',
        paragraphs: [
          'Pour permettre aux populations de gérer elles-mêmes leurs affaires locales, le Sénégal a mené plusieurs réformes de décentralisation : la régionalisation de 1996, puis l’Acte III de la décentralisation (2013), qui a généralisé les communes sur tout le territoire (urbaines et rurales) et érigé les départements en collectivités territoriales dotées d’un Conseil départemental élu.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Compétences et ressources des collectivités',
        paragraphs: [
          'L’État transfère aux communes et départements des compétences proches du quotidien : gestion des écoles élémentaires et collèges, postes de santé, état civil, assainissement, marchés, environnement et culture.',
          'Pour agir, elles disposent d’impôts locaux et de dotations de l’État.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Le développement communautaire et citoyen',
        paragraphs: [
          'Au-delà des élus, le développement local s’appuie sur la mobilisation des habitants : groupements de promotion féminine (GPF), GIE, associations de jeunes (ASC) et diaspora qui construisent des salles de classe, gèrent des banques de céréales ou organisent le reboisement.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel est l’objectif principal de la décentralisation ?', options: ['Tout décider uniquement depuis la capitale', 'Rapprocher les décisions des citoyens en donnant des pouvoirs aux élus locaux', 'Supprimer les maires', 'Fermer les communes'], correctIndex: 1, explanation: 'La décentralisation confie la gestion des affaires locales à des assemblées élues.' },
      { id: 'q2', question: 'Quelles sont les deux collectivités territoriales issues de l’Acte III de la décentralisation (2013) ?', options: ['Le département et la commune', 'Le village et la province', 'Le royaume et l’empire', 'L’arrondissement seul'], correctIndex: 0, explanation: 'Depuis l’Acte III, les collectivités territoriales sont le département et la commune.' },
      { id: 'q3', question: 'Quelle compétence est souvent gérée au niveau communal ?', options: ['L’état civil, les marchés et les écoles primaires', 'La défense nationale et la monnaie', 'Les ambassades', 'La politique étrangère'], correctIndex: 0, explanation: 'L’état civil, les marchés locaux, la salubrité et les écoles de base relèvent de la commune.' },
      { id: 'q4', question: 'Quel acteur local joue un rôle clé dans le développement communautaire ?', options: ['Les GIE, groupements de femmes (GPF) et associations de jeunes', 'Uniquement les touristes', 'Personne', 'Seulement les banques étrangères'], correctIndex: 0, explanation: 'Les initiatives associatives locales complètent efficacement l’action des collectivités.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Décentralisation vs Déconcentration', statement: 'Quelle différence distingue le maire (élu de la commune) du gouverneur ou préfet (nommé par l’État) ?', solution: 'Le maire est élu et représente la collectivité décentralisée (pouvoir local) ; le gouverneur et le préfet sont nommés par l’État pour le représenter dans la région/département (déconcentration).' },
      { id: 'ex2', title: 'Exercice 2 : Actions d’une commune', statement: 'Citer trois services concrets gérés par ta commune.', solution: 'L’état civil (actes de naissance), l’entretien des écoles primaires, le ramassage des ordures / marchés.' },
      { id: 'ex3', title: 'Exercice 3 : Initiative communautaire', statement: 'Donner un exemple d’action qu’un groupement de jeunes ou de femmes peut mener dans un quartier ou village.', solution: 'Organiser une journée de reboisement/salubrité, gérer un périmètre maraîcher ou créer une caisse de solidarité.' }
    ],
    memo: ['Décentralisation (1996, Acte III 2013) : collectivités = Département + Commune.', 'Compétences locales : écoles, santé de base, état civil, marchés, salubrité.', 'Développement communautaire : GPF, GIE, associations de jeunes, diaspora.'],
    lexicon: [
      { term: 'Décentralisation', def: 'Transfert de compétences et de ressources de l’État vers des collectivités locales élues (communes, départements).' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-25-environnement-protection',
    part: 'Partie 5 : Chapitre IV — Synthèse',
    chapter: 'Chapitre IV : Synthèse',
    title: 'Les problèmes d’environnement et de protection de la nature',
    description: 'Grands défis environnementaux du Sénégal (désertification et feux de brousse, érosion côtière à Rufisque/Saint-Louis, salinisation, déchets urbains) et solutions (Grande Muraille Verte, énergies propres).',
    duration: '2 h',
    tags: ['Environnement', 'Désertification', 'Érosion côtière', 'Grande Muraille Verte'],
    objectives: [
      'Identifier les principales menaces environnementales au Sénégal (désertification, érosion côtière, salinisation, pollutions).',
      'Expliquer les causes naturelles et humaines de ces dégradations.',
      'Présenter les grandes actions de protection (Grande Muraille Verte, parcs, énergies solaires/éoliennes, digues).'
    ],
    prerequisites: ['Connaître les pollutions (SVT 5ème) et les écosystèmes du Sénégal.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les quatre grandes menaces sur la nature au Sénégal',
        table: {
          headers: ['Problème', 'Zones touchées', 'Causes principales'],
          rows: [
            ['Désertification et déforestation', 'Ferlo, Bassin arachidier, Sud', 'Sécheresse, coupe abusive du bois/charbon, feux de brousse'],
            ['Érosion côtière', 'Saint-Louis (Langue de Barbarie), Rufisque, Bargny, Saly', 'Élévation du niveau marin, vagues, prélèvement illégal de sable marin'],
            ['Salinisation des terres', 'Sine-Saloum, Basse-Casamance, delta', 'Baisse des pluies et avancée des eaux salées'],
            ['Pollutions urbaines et industrielles', 'Dakar (baie de Hann), grandes villes', 'Déchets plastiques, eaux usées non traitées, fumées']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Les grands programmes de protection',
        paragraphs: [
          'Le Sénégal participe activement à la Grande Muraille Verte (bande reboisée traversant le Ferlo d’Est en Ouest pour freiner l’avancée du désert), développe le solaire et l’éolien (centrales de Senergy, Taïba Ndiaye), construit des digues anti-sel et de protection côtière, et crée des Aires Marines Protégées (AMP).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Le rôle des citoyens',
        paragraphs: [
          'Protéger la nature commence par des gestes simples : utiliser les foyers améliorés ou le gaz pour économiser le bois, ne pas jeter de plastiques, planter des arbres et respecter la propreté des plages.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel grand projet panafricain vise à reboiser le Ferlo pour freiner la désertification ?', options: ['La Grande Muraille Verte', 'Le barrage de Diama', 'Le TER', 'La pyramide des âges'], correctIndex: 0, explanation: 'La Grande Muraille Verte traverse le Sahel sénégalais (du Louga à Bakel) par le reboisement.' },
      { id: 'q2', question: 'Quelle ville côtière subit fortement l’érosion côtière (avancée de la mer) ?', options: ['Saint-Louis (et Rufisque)', 'Tambacounda', 'Kédougou', 'Diourbel'], correctIndex: 0, explanation: 'Saint-Louis (Langue de Barbarie) et Rufisque sont très exposées à l’érosion marine.' },
      { id: 'q3', question: 'Quelle activité humaine aggrave l’érosion des plages ?', options: ['Le prélèvement illégal de sable marin', 'La plantation de filaos', 'La création d’aires marines protégées', 'L’énergie solaire'], correctIndex: 0, explanation: 'Retirer le sable des plages fragilise le littoral face aux vagues.' },
      { id: 'q4', question: 'Quelle énergie propre se développe fortement à Taïba Ndiaye ?', options: ['L’énergie éolienne (parc éolien)', 'Le charbon de bois', 'Le pétrole lourd', 'Le bois de chauffe'], correctIndex: 0, explanation: 'Taïba Ndiaye accueille le plus grand parc éolien d’Afrique de l’Ouest.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Lutter contre les feux de brousse', statement: 'Pourquoi les pare-feux sont-ils indispensables en saison sèche dans le Ferlo et au Sud-Est ?', solution: 'Ce sont des bandes désherbées qui empêchent un incendie de se propager d’une zone à l’autre.' },
      { id: 'ex2', title: 'Exercice 2 : Dépollution de la baie de Hann', statement: 'Citer deux sources de pollution d’une baie urbaine comme celle de Hann et une solution.', solution: 'Sources : eaux usées domestiques et rejets industriels non traités. Solution : stations d’épuration et raccordement au réseau d’assainissement.' },
      { id: 'ex3', title: 'Exercice 3 : Reboisement scolaire', statement: 'Proposer une action concrète que le club environnement d’un collège peut mener.', solution: 'Créer une pépinière scolaire et planter des arbres adaptés dans la cour ou le quartier.' }
    ],
    memo: ['Menaces : désertification, érosion côtière, salinisation, déchets/pollutions.', 'Solutions : Grande Muraille Verte, AMP, digues, énergies renouvelables (solaire, éolien), écocitoyenneté.'],
    lexicon: [
      { term: 'Désertification', def: 'Dégradation durable des terres en zones sèches entraînant la perte de végétation et de fertilité.' }
    ]
  }),
  buildGeoLesson({
    id: '5eme-geo-26-senegal-afrique-monde',
    part: 'Partie 5 : Chapitre IV — Synthèse',
    chapter: 'Chapitre IV : Synthèse',
    title: 'Le Sénégal dans l’Afrique et dans le monde',
    description: 'Intégration régionale du Sénégal (CEDEAO, UEMOA, OMVS, OMVG, Union Africaine), diplomatie active pour la paix (ONU) et rayonnement culturel et sportif dans le monde.',
    duration: '2 h',
    tags: ['CEDEAO', 'UEMOA', 'Union Africaine', 'Diplomatie', 'Rayonnement'],
    objectives: [
      'Situer le Sénégal dans les organisations d’intégration africaines (OMVS, UEMOA, CEDEAO, UA).',
      'Expliquer le rôle diplomatique du Sénégal dans le maintien de la paix (ONU, CEDEAO).',
      'Mettre en valeur le rayonnement culturel, intellectuel et sportif du Sénégal dans le monde.'
    ],
    prerequisites: ['Connaître la position géographique du Sénégal et ses échanges extérieurs.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Un acteur engagé de l’intégration africaine',
        table: {
          headers: ['Organisation', 'Domaine d’action'],
          rows: [
            ['OMVS / OMVG', 'Gestion commune et pacifique des fleuves Sénégal et Gambie (barrages, énergie, navigation)'],
            ['UEMOA (8 pays)', 'Union économique et monétaire (franc CFA, marché commun ouest-africain)'],
            ['CEDEAO (Afrique de l’Ouest)', 'Libre circulation des personnes et des biens, coopération économique et paix régionale'],
            ['Union Africaine (UA)', 'Unité du continent, paix, développement et Zone de Libre-Échange (ZLECAf)']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Une diplomatie de paix et d’ouverture',
        paragraphs: [
          'Membre actif de l’ONU, de l’OCI (Organisation de la coopération islamique) et de la Francophonie, le Sénégal participe régulièrement aux opérations de maintien de la paix (Casques bleus) et privilégie la négociation pacifique des conflits.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Rayonnement culturel, intellectuel et sportif',
        paragraphs: [
          'Le Sénégal rayonne dans le monde par ses écrivains et penseurs (Léopold Sédar Senghor, Cheikh Anta Diop, Mariama Bâ, Sembène Ousmane), ses arts (Biennale de Dakar — Dak’Art, musique avec Youssou N’Dour, Baaba Maal), ses universités et ses champions sportifs (Lions de la Teranga, basketball, lutte, Jeux Olympiques de la Jeunesse 2026 à Dakar).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle organisation gère en commun le fleuve Sénégal entre le Sénégal, le Mali, la Mauritanie et la Guinée ?', options: ['L’OMVS', 'L’UEMOA', 'L’ONU', 'L’UNESCO'], correctIndex: 0, explanation: 'L’Organisation pour la mise en valeur du fleuve Sénégal (OMVS) réunit ces 4 États riverains.' },
      { id: 'q2', question: 'Quelle organisation regroupe les pays d’Afrique de l’Ouest pour la libre circulation et le marché régional ?', options: ['La CEDEAO', 'L’Union européenne', 'L’ALENA', 'Le Mercosur'], correctIndex: 0, explanation: 'La Communauté économique des États de l’Afrique de l’Ouest (CEDEAO).' },
      { id: 'q3', question: 'Quel grand événement culturel international se tient tous les deux ans à Dakar ?', options: ['La Biennale de l’art africain contemporain (Dak’Art)', 'Le festival de Cannes', 'Les Jeux d’hiver', 'La Foire du livre de Tokyo'], correctIndex: 0, explanation: 'Dak’Art est un rendez-vous majeur de l’art contemporain africain.' },
      { id: 'q4', question: 'Quel grand événement sportif mondial Dakar accueille-t-il en 2026 ?', options: ['Les Jeux Olympiques de la Jeunesse (JOJ)', 'Les Jeux d’hiver', 'Le Tour de France', 'La Coupe d’Asie'], correctIndex: 0, explanation: 'Dakar 2026 marque les premiers Jeux Olympiques organisés sur le sol africain.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Sigles régionaux', statement: 'Donner la signification de : OMVS, UEMOA, CEDEAO, UA.', solution: 'OMVS : Organisation pour la mise en valeur du fleuve Sénégal.\nUEMOA : Union économique et monétaire ouest-africaine.\nCEDEAO : Communauté économique des États de l’Afrique de l’Ouest.\nUA : Union Africaine.' },
      { id: 'ex2', title: 'Exercice 2 : Coopération fluviale', statement: 'Pourquoi l’OMVS est-elle citée comme un modèle de coopération en Afrique ?', solution: 'Parce que 4 pays partagent pacifiquement les ressources d’un même fleuve grâce à des ouvrages communs (Diama, Manantali) gérés solidairement.' },
      { id: 'ex3', title: 'Exercice 3 : Ambassadeurs culturels', statement: 'Citer deux personnalités sénégalaises (littérature, sciences, arts ou sport) qui ont fait rayonner le pays à l’international.', solution: 'Exemples : Cheikh Anta Diop, Léopold Sédar Senghor, Mariama Bâ, Ousmane Sembène, Youssou N’Dour, Sadio Mané...' }
    ],
    memo: ['Intégration : OMVS/OMVG, UEMOA, CEDEAO, Union Africaine.', 'Diplomatie active (ONU, maintien de la paix, Francophonie, OCI).', 'Rayonnement : littérature, sciences, Dak’Art, sport (JOJ Dakar 2026).'],
    lexicon: [
      { term: 'Intégration régionale', def: 'Coopération étroite entre pays voisins pour unir leurs marchés, infrastructures et projets de paix.' }
    ]
  })
];
