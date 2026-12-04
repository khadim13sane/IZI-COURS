export const LESSONS_3EME_GEO = [
  {
    id: '3eme-geo-01-terre-systeme-solaire',
    classId: '3eme',
    subjectId: 'geographie',
    title: 'Étude de situation : place de la Terre dans le système solaire, influence du Soleil, caractéristiques de la Terre',
    subtitle: 'La troisième planète du Soleil : mouvements, énergie solaire et conditions uniques permettant la vie.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Situer la Terre dans le système solaire (position, distance au Soleil, planètes voisines)',
      'Expliquer l’influence vitale du Soleil (lumière, chaleur, cycle de l’eau, saisons et climats)',
      'Identifier les caractéristiques physiques propres à la Terre (atmosphère, hydrosphère, gravité, champ magnétique)'
    ],
    memo: [
      'La Terre est la 3e planète du système solaire (à ~150 millions de km du Soleil) : zone habitable.',
      'Mouvements : rotation sur elle-même (24 h -> jour/nuit) et révolution autour du Soleil (365,25 jours + axe incliné à 23°27\' -> saisons).',
      'Atouts uniques : eau liquide (71 % de la surface), atmosphère respirable (N2, O2, couche d’ozone), champ magnétique protecteur.'
    ],
    sections: [
      {
        title: '1. Place de la Terre dans le système solaire',
        body: [
          'Le système solaire comprend une étoile centrale, le Soleil, et huit planètes principales qui gravitent autour de lui. La Terre occupe la troisième position après Mercure et Vénus, avant Mars (planètes telluriques rocheuses, suivies des géantes gazeuses Jupiter, Saturne, Uranus et Neptune).',
          'Située à environ 150 millions de kilomètres du Soleil (1 unité astronomique), la Terre se trouve dans la « zone habitable » : ni trop chaude comme Vénus, ni glaciale comme Mars, ce qui permet à l’eau de rester majoritairement à l’état liquide.'
        ],
        table: {
          headers: ['Caractéristique de la Terre', 'Valeur / Composition', 'Rôle pour la vie'],
          rows: [
            ['Distance moyenne au Soleil', '~150 millions de km', 'Température moyenne douce (~15 °C)'],
            ['Rotation / Révolution', '23 h 56 min / 365 j 6 h (axe 23°27\')', 'Alternance jour-nuit et cycle des saisons'],
            ['Hydrosphère', '71 % de la surface en eau', 'Régulation thermique et milieu vital'],
            ['Atmosphère', '78 % N2, 21 % O2, 1 % autres gaz + ozone', 'Respiration, effet de serre naturel, filtre UV']
          ]
        }
      },
      {
        title: '2. L’influence déterminante du Soleil',
        body: [
          'Le Soleil fournit à la Terre l’énergie lumineuse et thermique indispensable. Cette énergie déclenche la photosynthèse des plantes (base de toute chaîne alimentaire), anime le cycle de l’eau (évaporation des océans, pluies sur le Sahel et les continents) et crée les grands vents et courants marins.',
          'Parce que la Terre est sphérique et que son axe de rotation est incliné (23°27\'), les rayons solaires chauffent inégalement les latitudes : c’est l’origine des zones climatiques (intertropicale, tempérées, polaires) et de l’alternance des saisons.'
        ]
      },
      {
        title: '3. Des caractéristiques physiques exceptionnelles',
        body: [
          'La Terre dispose d’une masse suffisante pour retenir par gravité une atmosphère protectrice riche en dioxygène (O2) et dotée d’une couche d’ozone filtrant les rayons ultraviolets nocifs. Son champ magnétique (magnétosphère) dévie quant à lui les vents solaires destructeurs.'
        ],
        callout: {
          type: 'info',
          title: 'Repère astronomique',
          text: 'Dans la zone intertropicale (comme au Sénégal, entre 12° et 17° N), le Soleil passe haut dans le ciel toute l’année : on distingue surtout une saison sèche et une saison des pluies (hivernage).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-geo-01-1',
        title: 'Exercice 1 : Planètes et zone habitable',
        prompt: 'Quelle est la place de la Terre dans le système solaire et pourquoi l’eau y existe-t-elle à l’état liquide ?',
        solution: 'La Terre est la 3e planète à partir du Soleil (~150 millions de km). Cette distance idéale maintient une température moyenne d’environ 15 °C grâce à l’effet de serre naturel de l’atmosphère.'
      },
      {
        id: 'ex-3e-geo-01-2',
        title: 'Exercice 2 : Le rôle du Soleil',
        prompt: 'Citez trois phénomènes terrestres directement alimentés par l’énergie solaire.',
        solution: '1) La photosynthèse des végétaux. 2) Le cycle de l’eau (évaporation et précipitations). 3) La circulation atmosphérique (vents) et les climats.'
      },
      {
        id: 'ex-3e-geo-01-3',
        title: 'Exercice 3 : Mouvements de la Terre',
        prompt: 'Expliquez l’origine de l’alternance jour/nuit puis celle des saisons.',
        solution: 'Le jour et la nuit viennent de la rotation de la Terre sur elle-même en 24 h. Les saisons résultent de sa révolution autour du Soleil en un an combinée à l’inclinaison de son axe (23°27\').'
      }
    ],
    quiz: [
      {
        question: 'Quelle est la position de la Terre par rapport au Soleil ?',
        options: ['2e planète', '3e planète', '4e planète', '5e planète'],
        correctIndex: 1,
        explanation: 'L’ordre est Mercure, Vénus, Terre (3e), Mars.'
      },
      {
        question: 'Quel pourcentage environ de la surface terrestre est recouvert d’eau ?',
        options: ['29 %', '50 %', '71 %', '95 %'],
        correctIndex: 2,
        explanation: 'Les océans et mers couvrent environ 71 % de la surface du globe (« planète bleue »).'
      },
      {
        question: 'Quelle couche atmosphérique protège les êtres vivants des rayons ultraviolets ?',
        options: ['La couche d’ozone', 'La lithosphère', 'Le noyau externe', 'La banquise'],
        correctIndex: 0,
        explanation: 'L’ozone stratosphérique absorbe une grande partie des UV solaires dangereux.'
      },
      {
        question: 'Quel gaz est majoritaire dans l’air terrestre ?',
        options: ['Le dioxygène (21 %)', 'Le diazote (78 %)', 'Le dioxyde de carbone', 'L’hélium'],
        correctIndex: 1,
        explanation: 'L’atmosphère sèche contient environ 78 % de diazote (N2) et 21 % de dioxygène (O2).'
      }
    ],
    lexicon: [
      { term: 'Zone habitable', definition: 'Région autour d’une étoile où la température permet l’existence d’eau liquide.' },
      { term: 'Hydrosphère', definition: 'Ensemble des eaux de la planète (océans, fleuves, glaces, nappes).' },
      { term: 'Magnétosphère', definition: 'Bouclier magnétique terrestre déviant les particules solaires.' },
      { term: 'Effet de serre naturel', definition: 'Piégeage d’une partie de la chaleur solaire par certains gaz atmosphériques, maintenant ~15 °C.' }
    ]
  },
  {
    id: '3eme-geo-02-potentiel-equilibres',
    classId: '3eme',
    subjectId: 'geographie',
    title: 'Potentiel et équilibres',
    subtitle: 'Ressources naturelles renouvelables et non renouvelables, et fragilité des équilibres écologiques.',
    duration: '3 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Classer les ressources de la planète (renouvelables, non renouvelables, inépuisables)',
      'Comprendre le fonctionnement des grands équilibres naturels (cycles de l’eau, du carbone, chaîne alimentaire)',
      'Montrer comment les activités humaines peuvent rompre ces équilibres dynamiques'
    ],
    memo: [
      'Ressources non renouvelables : charbon, pétrole, gaz, minerais (phosphates, or, fer) -> stocks limités.',
      'Ressources renouvelables : forêts, poissons, sols, eau douce -> se renouvellent si l’exploitation reste modérée.',
      'Équilibres fragiles : cycle de l’eau, biodiversité, effet de serre naturel.'
    ],
    sections: [
      {
        title: '1. Un potentiel immense mais inégalement réparti',
        body: [
          'La Terre offre aux sociétés humaines un riche potentiel de ressources : terres fertiles, forêts, ressources halieutiques (poissons), eau douce, énergies fossiles (pétrole, charbon, gaz) et minerais (phosphates de Taïba, or de Kédougou, zircon, fer).',
          'On distingue les ressources non renouvelables, dont les réserves géologiques s’épuisent à mesure qu’on les extrait, et les ressources renouvelables (bois, poissons, nappes phréatiques, énergie solaire et éolienne), qui ne restent durables que si le rythme de prélèvement ne dépasse pas leur capacité de régénération.'
        ],
        table: {
          headers: ['Catégorie', 'Exemples', 'Condition de durabilité'],
          rows: [
            ['Non renouvelables', 'Pétrole, gaz, charbon, minerais', 'Économie, recyclage, substitution énergétique'],
            ['Renouvelables', 'Forêts, poissons, sols, eau douce', 'Respect du taux de régénération naturelle'],
            ['Inépuisables (flux)', 'Énergie solaire, vent, marées', 'Maîtrise technologique et stockage']
          ]
        }
      },
      {
        title: '2. Les grands équilibres de la biosphère',
        body: [
          'Les milieux naturels fonctionnent en systèmes interdépendants : la forêt (comme la mangrove du Sine-Saloum ou la forêt amazonienne) absorbe le dioxyde de carbone, retient les sols contre l’érosion et abrite une riche biodiversité.',
          'Dans les océans et sur les continents, les chaînes alimentaires relient producteurs (plantes, phytoplancton), consommateurs et décomposeurs, assurant le recyclage permanent de la matière organique.'
        ]
      },
      {
        title: '3. Des équilibres dynamiques menacés',
        body: [
          'Tant que la population humaine était faible et les techniques limitées, ces cycles s’autorégulaient. Depuis l’ère industrielle et la croissance démographique rapide (plus de 8 milliards d’habitants), la pression humaine dépasse localement les seuils de tolérance : rupture de la jachère, déboisement, pollution chimique et érosion de la biodiversité.'
        ],
        callout: {
          type: 'tip',
          title: 'Notion de développement durable',
          text: 'Le développement durable consiste à répondre aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-geo-02-1',
        title: 'Exercice 1 : Classer les ressources',
        prompt: 'Classez en renouvelable / non renouvelable / flux : pétrole, forêt de mangroves, énergie solaire, phosphates, stock de poissons.',
        solution: 'Non renouvelables : pétrole, phosphates. Renouvelables : forêt de mangroves, stock de poissons. Flux inépuisable : énergie solaire.'
      },
      {
        id: 'ex-3e-geo-02-2',
        title: 'Exercice 2 : Le rôle de la mangrove',
        prompt: 'Citez deux fonctions écologiques essentielles des mangroves sénégalaises (Sine-Saloum, Casamance).',
        solution: '1) Protection des côtes contre l’érosion marine et la salinisation. 2) Zone de reproduction (nurserie) pour les poissons, crevettes et huîtres.'
      },
      {
        id: 'ex-3e-geo-02-3',
        title: 'Exercice 3 : Quand le renouvelable s’épuise',
        prompt: 'Comment une ressource pourtant renouvelable comme le poisson peut-elle disparaître ?',
        solution: 'Lorsque la surpêche capture les poissons (notamment les juvéniles) plus vite qu’ils ne peuvent se reproduire et reconstituer le stock.'
      }
    ],
    quiz: [
      {
        question: 'Laquelle de ces ressources est non renouvelable ?',
        options: ['Le vent', 'Le pétrole', 'L’énergie solaire', 'Les forêts gérées durablement'],
        correctIndex: 1,
        explanation: 'Le pétrole s’est formé sur des millions d’années : son stock est limité.'
      },
      {
        question: 'À quelle condition une ressource biologique (forêt, poisson) reste-t-elle renouvelable ?',
        options: ['Si on l’exploite à outrance', 'Si le prélèvement reste inférieur ou égal à sa régénération', 'Si on remplace les arbres par du béton', 'Si on augmente la pollution'],
        correctIndex: 1,
        explanation: 'La durabilité exige de ne pas dépasser la capacité de renouvellement naturel.'
      },
      {
        question: 'Quel écosystème joue un rôle de puits de carbone et de filtre naturel des eaux ?',
        options: ['La forêt et les zones humides (mangroves)', 'Les décharges à ciel ouvert', 'Les autoroutes', 'Les carrières de pierre'],
        correctIndex: 0,
        explanation: 'Forêts et mangroves stockent le carbone et stabilisent les sols.'
      },
      {
        question: 'Que désigne la biodiversité ?',
        options: ['Uniquement les grands mammifères', 'La variété des espèces vivantes, des gènes et des écosystèmes', 'La quantité de pétrole sous terre', 'Le nombre d’usines d’un pays'],
        correctIndex: 1,
        explanation: 'La biodiversité englobe la diversité génétique, spécifique et écosystémique.'
      }
    ],
    lexicon: [
      { term: 'Ressource renouvelable', definition: 'Ressource capable de se reconstituer naturellement à l’échelle humaine si elle est bien gérée.' },
      { term: 'Biosphère', definition: 'Ensemble des milieux terrestres où se développe la vie.' },
      { term: 'Développement durable', definition: 'Mode de développement conciliant économie, équité sociale et protection de l’environnement.' },
      { term: 'Écosystème', definition: 'Ensemble formé par un milieu naturel et les êtres vivants qui y interagissent.' }
    ]
  },
  {
    id: '3eme-geo-03-surexploitation-ressources',
    classId: '3eme',
    subjectId: 'geographie',
    title: 'La surexploitation des ressources et ses conséquences',
    subtitle: 'Déforestation, surpêche, épuisement des sols et de l’eau douce, pollutions : état des lieux et solutions.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier les causes de la surexploitation des forêts, des sols, des océans et des réserves d’eau',
      'Analyser ses conséquences écologiques et humaines (désertification, pénuries alimentaires, érosion côtière)',
      'Présenter des solutions concrètes de gestion durable (Grande Muraille Verte, repos biologique, énergies propres)'
    ],
    memo: [
      'Causes : croissance démographique, urbanisation, modèle de surconsommation, techniques industrielles intensives.',
      'Manifestations : déforestation, dégradation des sols (salinisation, désertification), surpêche, stress hydrique.',
      'Réponses : reboisement (Grande Muraille Verte), aires marines protégées, agriculture durable, recyclage.'
    ],
    sections: [
      {
        title: '1. Sols, forêts et eau sous pression',
        body: [
          'Pour nourrir une population croissante et alimenter l’industrie, l’humanité prélève toujours plus : défrichements massifs en Amazonie, en Asie du Sud-Est et en Afrique pour l’agriculture commerciale ou le bois de chauffe ; surexploitation des sols entraînant l’érosion et l’avancée de la désertification au Sahel.',
          'L’eau douce est également menacée par le pompage excessif des nappes phréatiques, l’irrigation intensive et les rejets industriels ou domestiques, créant des situations de stress hydrique.'
        ],
        table: {
          headers: ['Ressource surexploitée', 'Causes principales', 'Conséquences majeures'],
          rows: [
            ['Forêts', 'Bois d’œuvre, agriculture extensive, charbon de bois', 'Perte de biodiversité, érosion des sols, hausse du CO2'],
            ['Ressources halieutiques', 'Chalutiers industriels, pêche illégale', 'Effondrement des stocks, crise pour la pêche artisanale'],
            ['Sols & Eau douce', 'Monocultures, surpâturage, irrigation excessive', 'Désertification, salinisation, pénuries d’eau'],
            ['Sous-sol & littoral', 'Extraction minière et de sable marin', 'Pollutions chimiques, recul et érosion des côtes']
          ]
        }
      },
      {
        title: '2. Surpêche et dégradation des littoraux',
        body: [
          'Dans les océans, les flottes de pêche industrielle équipées de sonars et de filets géants provoquent l’épuisement de nombreuses espèces. Au Sénégal, la pression sur les ressources halieutiques fragilise les pêcheurs artisanaux (pirogues de Saint-Louis, Kayar, Mbour, Joal) et menace la sécurité alimentaire (le poisson fournissant l’essentiel des protéines animales).',
          'Par ailleurs, le prélèvement illicite de sable marin et les aménagements côtiers aggravent l’érosion littorale (Rufisque, Saint-Louis).'
        ]
      },
      {
        title: '3. Des solutions pour préserver les ressources',
        body: [
          'Face à ces menaces, États et communautés agissent : programme africain de la Grande Muraille Verte (reboisement du Sahel de Dakar à Djibouti), création d’aires marines protégées (AMP) et instauration de périodes de repos biologique, promotion de l’agroécologie, gestion intégrée des déchets et transition vers les énergies renouvelables.'
        ],
        callout: {
          type: 'tip',
          title: 'Exemple sénégalais à valoriser',
          text: 'Les Aires Marines Protégées (Bamboung, Joal-Fadiouth, Saint-Louis) et le reboisement des mangroves en Casamance et dans le Sine-Saloum montrent qu’une gestion communautaire restaure efficacement les ressources.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-geo-03-1',
        title: 'Exercice 1 : Crise halieutique au Sénégal',
        prompt: 'Expliquez pourquoi la surpêche constitue un double problème écologique et social pour le Sénégal.',
        solution: 'Écologique : raréfaction des poissons et déséquilibre des écosystèmes marins. Social : perte d’emplois pour des centaines de milliers de pêcheurs/mareyeuses et menace sur l’alimentation protéinée des ménages.'
      },
      {
        id: 'ex-3e-geo-03-2',
        title: 'Exercice 2 : Lutter contre la désertification',
        prompt: 'Qu’est-ce que la Grande Muraille Verte et quel est son objectif ?',
        solution: 'C’est un projet panafricain (de Dakar à Djibouti) visant à restaurer les terres dégradées et reboiser une bande sahélienne pour freiner la désertification et améliorer les revenus locaux.'
      },
      {
        id: 'ex-3e-geo-03-3',
        title: 'Exercice 3 : Le stress hydrique',
        prompt: 'Définissez le stress hydrique et citez une bonne pratique pour économiser l’eau en agriculture.',
        solution: 'Le stress hydrique survient quand la demande en eau douce dépasse les ressources disponibles ou leur qualité. Bonne pratique : l’irrigation au goutte-à-goutte.'
      }
    ],
    quiz: [
      {
        question: 'Quelle mesure permet aux stocks de poissons de se reconstituer ?',
        options: ['Multiplier les chalutiers', 'Instaurer le repos biologique et des aires marines protégées', 'Pêcher davantage les alevins', 'Supprimer les mangroves'],
        correctIndex: 1,
        explanation: 'Le repos biologique suspend temporairement la pêche pendant la période de reproduction.'
      },
      {
        question: 'Quel grand projet africain vise à restaurer les terres sahéliennes de Dakar à Djibouti ?',
        options: ['Le Transsibérien', 'La Grande Muraille Verte', 'Le Plan Marshall', 'La Charte de San Francisco'],
        correctIndex: 1,
        explanation: 'La Grande Muraille Verte lutte contre la dégradation des sols et la pauvreté rurale au Sahel.'
      },
      {
        question: 'Quelle pratique aggrave l’érosion des côtes littorales ?',
        options: ['Le prélèvement de sable marin sur les plages', 'La plantation de filaos et de mangroves', 'La protection des dunes', 'Le recyclage des plastiques'],
        correctIndex: 0,
        explanation: 'L’extraction du sable prive le littoral de sa barrière naturelle contre les vagues.'
      },
      {
        question: 'Qu’est-ce que la désertification ?',
        options: ['La création naturelle de montagnes', 'La dégradation des terres en zones arides et semi-arides sous l’effet humain et climatique', 'L’augmentation des pluies tropicales', 'La fonte des glaciers alpins'],
        correctIndex: 1,
        explanation: 'La désertification résulte du déboisement, du surpâturage et des sécheresses répétées.'
      }
    ],
    lexicon: [
      { term: 'Surexploitation', definition: 'Prélèvement d’une ressource à un rythme supérieur à sa capacité de renouvellement.' },
      { term: 'Repos biologique', definition: 'Arrêt temporaire de la pêche pour laisser les espèces se reproduire.' },
      { term: 'Stress hydrique', definition: 'Situation où les besoins en eau douce dépassent les disponibilités.' },
      { term: 'Érosion côtière', definition: 'Recul du trait de côte sous l’action de la mer et des activités humaines.' }
    ]
  },
  {
    id: '3eme-geo-04-consequences-climatiques',
    classId: '3eme',
    subjectId: 'geographie',
    title: 'Les conséquences climatiques de l’exploitation économique de la planète',
    subtitle: 'Réchauffement climatique, effet de serre additionnel, dérèglements extrêmes et coopération climatique (COP).',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer l’effet de serre naturel (vital) de l’effet de serre additionnel causé par les gaz humains (CO2, CH4)',
      'Identifier les impacts du changement climatique à l’échelle mondiale et au Sénégal (sécheresses, inondations, montée des eaux)',
      'Connaître les enjeux de l’atténuation, de l’adaptation et des accords internationaux (Accord de Paris, COP)'
    ],
    memo: [
      'Gaz à effet de serre (GES) : CO2 (énergies fossiles, déforestation), méthane (CH4), protoxyde d’azote.',
      'Conséquences : hausse des températures, fonte des glaciers, élévation du niveau marin, sécheresses et pluies extrêmes.',
      'Actions : atténuation (énergies renouvelables, Accord de Paris 2015) + adaptation (digues, semences résistantes).'
    ],
    sections: [
      {
        title: '1. Des activités économiques au réchauffement climatique',
        body: [
          'Depuis la révolution industrielle, la combustion massive du charbon, du pétrole et du gaz dans les usines, les centrales électriques et les transports libère d’énormes quantités de dioxyde de carbone (CO2), auxquelles s’ajoutent le méthane (CH4) issu de l’agriculture/élevage et la destruction des forêts.',
          'Ces gaz renforcent l’effet de serre naturel : une plus grande quantité de chaleur reste piégée dans l’atmosphère, provoquant un réchauffement global rapide.'
        ],
        table: {
          headers: ['Phénomène physique', 'Conséquences mondiales', 'Impacts au Sénégal / Sahel'],
          rows: [
            ['Hausse des températures', 'Vagues de chaleur, fonte des glaces polaires', 'Évaporation accrue, baisse de certains rendements'],
            ['Élévation du niveau marin', 'Submersion d’îles et deltas peuplés', 'Menace sur Saint-Louis, Rufisque, Bargny et les Niayes'],
            ['Dérèglement des pluies', 'Cyclones plus intenses, sécheresses longues', 'Alternance sécheresses et inondations urbaines violentes']
          ]
        }
      },
      {
        title: '2. Une vulnérabilité inégale face aux dérèglements',
        body: [
          'Paradoxe de la justice climatique : les pays industrialisés et grands émergents émettent l’essentiel des gaz à effet de serre, mais les pays en développement (dont l’Afrique, qui représente moins de 4 % des émissions mondiales) subissent de plein fouet les conséquences (insécurité alimentaire, recul des côtes, migrations climatiques).'
        ]
      },
      {
        title: '3. Atténuation, adaptation et gouvernance mondiale',
        body: [
          'Deux stratégies complémentaires s’imposent : l’atténuation (réduire les émissions en développant le solaire, l’éolien comme à Taïba Ndiaye, les transports propres comme le TER et le BRT à Dakar) et l’adaptation (digues côtières, variétés agricoles tolérant la sécheresse, assainissement contre les inondations).',
          'Au niveau mondial, les conférences sur le climat (COP), notamment l’Accord de Paris (COP21, 2015), visent à limiter le réchauffement bien en dessous de +2 °C (idéalement +1,5 °C) et à financer la transition des pays vulnérables.'
        ],
        callout: {
          type: 'warning',
          title: 'Ne pas confondre',
          text: 'Le trou dans la couche d’ozone (causé par les anciens gaz CFC et en voie de résorption grâce au protocole de Montréal) est un phénomène distinct du réchauffement climatique causé par les gaz à effet de serre (CO2, méthane).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-geo-04-1',
        title: 'Exercice 1 : Effet de serre naturel vs additionnel',
        prompt: 'Pourquoi l’effet de serre est-il indispensable à la vie tout en devenant aujourd’hui un problème ?',
        solution: 'Naturellement, il maintient la Terre à +15 °C au lieu de -18 °C. Mais l’ajout massif de GES d’origine humaine crée un effet de serre additionnel qui réchauffe trop vite la planète.'
      },
      {
        id: 'ex-3e-geo-04-2',
        title: 'Exercice 2 : Atténuation ou Adaptation ?',
        prompt: 'Classez ces actions : 1) Construire une digue à Saint-Louis — 2) Installer une centrale solaire à Bokhol — 3) Utiliser des semences de mil à cycle court.',
        solution: '1) Adaptation. 2) Atténuation. 3) Adaptation.'
      },
      {
        id: 'ex-3e-geo-04-3',
        title: 'Exercice 3 : Justice climatique',
        prompt: 'Expliquez pourquoi on parle d’injustice climatique entre pays développés et pays africains.',
        solution: 'Les pays africains émettent très peu de GES (moins de 4 % du total mondial) mais subissent sévèrement les sécheresses, inondations et l’érosion côtière faute de moyens financiers d’adaptation.'
      }
    ],
    quiz: [
      {
        question: 'Quel gaz d’origine humaine contribue le plus au réchauffement climatique actuel ?',
        options: ['Le dioxygène (O2)', 'Le dioxyde de carbone (CO2)', 'Le diazote (N2)', 'L’argon'],
        correctIndex: 1,
        explanation: 'Le CO2 issu de la combustion des énergies fossiles et de la déforestation est le principal facteur du réchauffement.'
      },
      {
        question: 'Quel objectif fixe l’Accord de Paris (2015) pour la hausse moyenne des températures ?',
        options: ['Rester sous +10 °C', 'Rester bien en dessous de +2 °C (viser +1,5 °C)', 'Atteindre +5 °C', 'Supprimer toute industrie'],
        correctIndex: 1,
        explanation: 'L’Accord de Paris (COP21) fixe la limite à bien en dessous de +2 °C par rapport à l’ère préindustrielle.'
      },
      {
        question: 'Quelle ville historique sénégalaise est particulièrement exposée à l’élévation du niveau marin ?',
        options: ['Tambacounda', 'Saint-Louis (Langue de Barbarie)', 'Kédougou', 'Linguère'],
        correctIndex: 1,
        explanation: 'La Langue de Barbarie à Saint-Louis subit directement la montée des eaux et les houles violentes.'
      },
      {
        question: 'Comment appelle-t-on les mesures visant à réduire les émissions de gaz à effet de serre ?',
        options: ['L’atténuation', 'La surexploitation', 'La déforestation', 'L’urbanisation'],
        correctIndex: 0,
        explanation: 'L’atténuation agit sur les causes (baisse des émissions), tandis que l’adaptation gère les effets.'
      }
    ],
    lexicon: [
      { term: 'Gaz à effet de serre (GES)', definition: 'Gaz retenant la chaleur dans l’atmosphère (CO2, méthane, vapeur d’eau).' },
      { term: 'Atténuation', definition: 'Réduction des émissions de GES pour limiter l’ampleur du réchauffement.' },
      { term: 'Adaptation', definition: 'Ajustement des sociétés et infrastructures aux effets déjà inévitables du climat.' },
      { term: 'COP', definition: 'Conférence des Parties réunissant les États signataires de la convention climat de l’ONU.' }
    ]
  },
  {
    id: '3eme-geo-05-inegalites-developpement',
    classId: '3eme',
    subjectId: 'geographie',
    title: 'Inégalités de développement',
    subtitle: 'Indicateurs (PIB/hab., IDH), fracture Nord-Sud nuancée, pays émergents et défis des PMA.',
    duration: '4 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer croissance économique (PIB) et développement humain (IDH)',
      'Décrire la diversité actuelle du monde : pays développés, pays émergents (BRICS) et PMA',
      'Expliquer les causes des inégalités et les inégalités internes à chaque pays'
    ],
    memo: [
      'PIB/hab. mesure la richesse produite par habitant (quantitatif) ; IDH (0 à 1) combine santé, éducation et revenu (qualitatif).',
      'Le clivage simple « Nord riche / Sud pauvre » est aujourd’hui nuancé par l’essor des pays émergents (Chine, Inde, Brésil...).',
      'PMA (Pays les moins avancés) : faible revenu, vulnérabilité économique et fragilité du capital humain.'
    ],
    sections: [
      {
        title: '1. Mesurer le développement : du PIB à l’IDH',
        body: [
          'Longtemps, on a mesuré le niveau d’un pays uniquement par son PIB (Produit Intérieur Brut) par habitant. Mais un pays peut produire beaucoup de pétrole sans que toute la population ait accès à l’école ou aux soins.',
          'Créé par le PNUD en 1990 (avec Amartya Sen et Mahbub ul Haq), l’IDH (Indice de Développement Humain, compris entre 0 et 1) associe trois dimensions : l’espérance de vie à la naissance (santé), le niveau d’instruction (scolarisation) et le revenu par habitant.'
        ],
        table: {
          headers: ['Groupe de pays', 'Caractéristiques principales', 'Exemples'],
          rows: [
            ['Pays développés (IDH > 0,8)', 'Économie tertiaire et innovante, infrastructures denses', 'États-Unis, Japon, Allemagne, France'],
            ['Pays émergents', 'Forte croissance industrielle, rôle mondial croissant, fortes inégalités internes', 'Chine, Inde, Brésil, Afrique du Sud'],
            ['Pays en développement / PMA', 'Économie souvent primaire, forte croissance démographique, défis sociaux', 'Nombreux pays d’Afrique subsaharienne, Haïti, Yémen']
          ]
        }
      },
      {
        title: '2. Une carte mondiale de plus en plus complexe',
        body: [
          'La division traditionnelle entre un « Nord » riche et un « Sud » pauvre s’est fragmentée. Les pays émergents (notamment d’Asie orientale) concentrent aujourd’hui une grande part de l’industrie mondiale. D’autres pays restent confrontés au poids de la dette, aux conflits ou à la dépendance aux matières premières (les Pays les Moins Avancés, PMA).'
        ]
      },
      {
        title: '3. Des inégalités aussi à l’intérieur des États',
        body: [
          'Les écarts de richesse existent également au sein de chaque pays : entre grandes métropoles dynamiques (Dakar, Lagos, Abidjan) et zones rurales enclavées, ou entre quartiers aisés et bidonvilles dans les mégapoles des pays riches comme des pays en développement.'
        ],
        callout: {
          type: 'info',
          title: 'Rôle de l’éducation et de la santé',
          text: 'Investir dans l’éducation des filles, la formation professionnelle et la santé primaire est l’un des leviers les plus efficaces pour élever durablement l’IDH d’un pays.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-geo-05-1',
        title: 'Exercice 1 : PIB vs IDH',
        prompt: 'Pourquoi l’IDH est-il un indicateur plus complet que le seul PIB par habitant ?',
        solution: 'Parce que le PIB/hab. est une moyenne économique qui ignore la répartition des richesses, alors que l’IDH intègre aussi la santé (espérance de vie) et l’éducation (scolarisation).'
      },
      {
        id: 'ex-3e-geo-05-2',
        title: 'Exercice 2 : Nuancer le Nord et le Sud',
        prompt: 'Montrez par un exemple que « le Sud » n’est plus un ensemble homogène.',
        solution: 'La Chine ou le Brésil sont devenus de grandes puissances industrielles émergentes, tandis que certains PMA restent très dépendants de l’aide internationale et de l’exportation de matières premières.'
      },
      {
        id: 'ex-3e-geo-05-3',
        title: 'Exercice 3 : Inégalités internes',
        prompt: 'Citez deux facteurs expliquant les écarts de développement entre régions d’un même pays.',
        solution: 'L’enclavement (manque de routes et d’électricité) et la concentration des investissements, écoles et hôpitaux dans la capitale.'
      }
    ],
    quiz: [
      {
        question: 'Quels sont les trois critères utilisés pour calculer l’IDH ?',
        options: ['Surface, population, armée', 'Santé (espérance de vie), éducation et niveau de vie (revenu)', 'Nombre de ports, routes et usines', 'Climat, relief et fleuves'],
        correctIndex: 1,
        explanation: 'L’IDH combine santé, éducation et revenu par habitant.'
      },
      {
        question: 'Entre quelles valeurs se situe toujours l’IDH ?',
        options: ['Entre 0 et 1', 'Entre 0 et 1000', 'Entre -10 et +10', 'En milliards de dollars'],
        correctIndex: 0,
        explanation: 'L’IDH est un indice compris entre 0 et 1 (plus il est proche de 1, plus le développement humain est élevé).'
      },
      {
        question: 'Que signifie le sigle PMA ?',
        options: ['Pays Maritimes Avancés', 'Pays les Moins Avancés', 'Pacte Mondial Agricole', 'Production Moyenne Annuelle'],
        correctIndex: 1,
        explanation: 'L’ONU classe dans les PMA les pays présentant les plus fortes vulnérabilités économiques et sociales.'
      },
      {
        question: 'Lequel de ces pays appartient au groupe des grandes économies émergentes ?',
        options: ['L’Inde', 'La Suisse', 'La Norvège', 'Le Japon'],
        correctIndex: 0,
        explanation: 'L’Inde, la Chine et le Brésil sont des pays émergents majeurs.'
      }
    ],
    lexicon: [
      { term: 'PIB', definition: 'Produit Intérieur Brut : valeur totale des biens et services produits dans un pays en un an.' },
      { term: 'IDH', definition: 'Indice de Développement Humain (0 à 1) mesurant santé, éducation et revenu.' },
      { term: 'Pays émergent', definition: 'Pays en transition rapide affichant une forte croissance industrielle et commerciale.' },
      { term: 'PMA', definition: 'Pays les Moins Avancés selon les critères de l’ONU.' }
    ]
  },
  {
    id: '3eme-geo-06-systemes-economiques',
    classId: '3eme',
    subjectId: 'geographie',
    title: 'Les systèmes économiques',
    subtitle: 'Capitalisme libéral, économie socialiste/planifiée et économies mixtes : principes, atouts et limites.',
    duration: '4 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir un système économique et ses trois grandes questions (quoi, comment, pour qui produire ?)',
      'Comparer le système capitaliste (marché, propriété privée) et le système socialiste (État, planification)',
      'Comprendre le fonctionnement actuel des économies mixtes et du « socialisme de marché »'
    ],
    memo: [
      'Capitalisme : propriété privée des moyens de production, loi de l’offre et de la demande, recherche du profit.',
      'Socialisme planifié : propriété publique/collective, planification par l’État (ex-URSS, Corée du Nord).',
      'Aujourd’hui, la majorité des pays pratiquent une économie mixte (marché + régulation et services publics de l’État).'
    ],
    sections: [
      {
        title: '1. Le système capitaliste ou économie de marché',
        body: [
          'Né en Europe et généralisé après 1991, le capitalisme repose sur la propriété privée des entreprises, la liberté d’entreprendre, la concurrence et la loi de l’offre et de la demande sur le marché. Le moteur de l’investissement est la recherche du profit.',
          'Atouts : forte capacité d’innovation, abondance de biens, souplesse d’adaptation. Limites : risques de crises financières cycliques (1929, 2008), creusement des inégalités sociales et atteintes à l’environnement si l’État n’intervient pas.'
        ],
        table: {
          headers: ['Critère', 'Économie capitaliste', 'Économie planifiée (socialiste)', 'Économie mixte'],
          rows: [
            ['Propriété', 'Privée', 'Publique / collective (État)', 'Coexistence privé + public'],
            ['Régulation', 'Marché (offre et demande)', 'Plan centralisé de l’État', 'Marché encadré par l’État'],
            ['Force / Risque', 'Innovation / Inégalités, crises', 'Emploi garanti / Pénuries, bureaucratie', 'Équilibre efficacité-solidarité / Déficits']
          ]
        }
      },
      {
        title: '2. Le système socialiste ou économie planifiée',
        body: [
          'Appliqué historiquement en URSS (à partir de 1928) et dans les démocraties populaires, ce système supprime la propriété privée des grands moyens de production : l’État possède usines, banques et terres, fixe les prix et décide des quantités à produire via des plans quinquennaux.',
          'Atouts : priorité aux besoins collectifs (éducation, santé, emploi). Limites : lourdeur bureaucratique, faible motivation individuelle, pénuries de biens de consommation courante, ce qui a contribué à l’effondrement soviétique en 1991.'
        ]
      },
      {
        title: '3. La réalité contemporaine : l’économie mixte',
        body: [
          'Aucun pays moderne n’est purement libéral sans aucune règle, ni totalement étatisé (hormis de rares exceptions comme la Corée du Nord). La plupart des États (Sénégal, France, Allemagne, États-Unis à des degrés divers) fonctionnent en économie mixte : le secteur privé produit et innove, tandis que l’État garantit la justice, la sécurité, les infrastructures, l’éducation et protège les plus vulnérables. La Chine pratique quant à elle un « socialisme de marché » dirigé par le Parti communiste mais ouvert au capitalisme.'
        ],
        callout: {
          type: 'info',
          title: 'À retenir au Sénégal',
          text: 'Au Sénégal, l’économie est une économie de marché ouverte où coexistent entreprises privées, secteur informel dynamique et investissements publics stratégiques (infrastructures, énergie, éducation, santé).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-geo-06-1',
        title: 'Exercice 1 : Comparer marché et plan',
        prompt: 'Qui fixe les prix et les quantités produites dans une économie capitaliste ? Et dans une économie planifiée ?',
        solution: 'Dans le capitalisme, c’est le marché (rencontre de l’offre et de la demande). Dans l’économie planifiée, c’est l’État par le biais du plan central.'
      },
      {
        id: 'ex-3e-geo-06-2',
        title: 'Exercice 2 : Le rôle de l’État en économie mixte',
        prompt: 'Citez trois rôles économiques et sociaux que joue l’État dans une économie mixte.',
        solution: '1) Construire les grandes infrastructures (routes, ports, écoles, hôpitaux). 2) Réguler la concurrence et protéger les consommateurs/travailleurs. 3) Redistribuer les richesses (aides sociales, retraites).'
      },
      {
        id: 'ex-3e-geo-06-3',
        title: 'Exercice 3 : Forces et faiblesses',
        prompt: 'Donnez une limite du capitalisme pur et une limite de l’économie planifiée.',
        solution: 'Capitalisme pur : creusement des inégalités et crises économiques. Économie planifiée : manque d’innovation, bureaucratie et pénuries de biens de consommation.'
      }
    ],
    quiz: [
      {
        question: 'Sur quel principe repose la propriété des entreprises dans le système capitaliste ?',
        options: ['La propriété privée', 'La propriété exclusivement étatique', 'L’interdiction du profit', 'La planification quinquennale'],
        correctIndex: 0,
        explanation: 'La propriété privée des moyens de production et la recherche du profit fondent le capitalisme.'
      },
      {
        question: 'Comment appelle-t-on le mécanisme qui ajuste les prix selon les quantités disponibles et les besoins des acheteurs ?',
        options: ['La planification', 'La loi de l’offre et de la demande', 'L’autarcie', 'La collectivisation'],
        correctIndex: 1,
        explanation: 'Sur un marché, le prix varie selon l’offre et la demande.'
      },
      {
        question: 'Qu’est-ce qu’une économie mixte ?',
        options: ['Une économie sans monnaie', 'Une économie combinant marché privé et intervention régulatrice de l’État', 'Une économie uniquement agricole', 'Une économie fermée aux échanges'],
        correctIndex: 1,
        explanation: 'L’économie mixte associe initiative privée et action publique.'
      },
      {
        question: 'Quel écueil majeur a fragilisé l’économie planifiée soviétique ?',
        options: ['La surabondance de produits de luxe', 'La lourdeur bureaucratique et les pénuries de biens courants', 'L’absence d’État', 'Le libre-échange total'],
        correctIndex: 1,
        explanation: 'La planification rigide peinait à répondre efficacement aux besoins quotidiens des consommateurs.'
      }
    ],
    lexicon: [
      { term: 'Offre et demande', definition: 'Mécanisme de marché déterminant les prix selon la quantité proposée et souhaitée.' },
      { term: 'Planification', definition: 'Organisation centralisée de la production par l’État (plans quinquennaux).' },
      { term: 'Économie mixte', definition: 'Système associant secteur privé marchand et intervention publique.' },
      { term: 'Secteur informel', definition: 'Activités économiques légales ou de subsistance exercées hors cadre fiscal officiel.' }
    ]
  },
  {
    id: '3eme-geo-07-cooperation-bilaterale',
    classId: '3eme',
    subjectId: 'geographie',
    title: 'La coopération bilatérale',
    subtitle: 'Accords d’État à État : domaines (économie, infrastructures, éducation, sécurité), avantages et limites.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir la coopération bilatérale et la distinguer de la coopération multilatérale',
      'Identifier ses principaux domaines d’application (aide au développement, commerce, bourses, infrastructures)',
      'Analyser ses avantages (rapidité, ciblage) et ses risques (dépendance, conditionnalités)'
    ],
    memo: [
      'Coopération bilatérale = accord direct entre DEUX États souverains (ou deux collectivités : coopération décentralisée).',
      'Exemples pour le Sénégal : partenariats avec la France, les États-Unis, la Chine, le Japon (JICA), le Maroc, la Turquie...',
      'Enjeux : obtenir des financements et transferts de technologies tout en évitant le surendettement ou la dépendance.'
    ],
    sections: [
      {
        title: '1. Définition et mécanismes',
        body: [
          'La coopération bilatérale est une collaboration directe établie entre deux pays par le biais d’accords ou de traités (commissions mixtes). Elle peut unir un pays développé et un pays en développement (coopération Nord-Sud, par exemple Sénégal–Japon ou Sénégal–Allemagne) ou deux pays en développement (coopération Sud-Sud, comme Sénégal–Maroc ou Sénégal–Brésil).'
        ],
        table: {
          headers: ['Domaine de coopération', 'Formes concrètes', 'Exemples au Sénégal'],
          rows: [
            ['Économie & Infrastructures', 'Prêts, dons, construction de routes, ponts, énergie', 'Autoroutes, hôpitaux, centrales solaires, pont de Foundiougne'],
            ['Éducation & Culture', 'Bourses d’études, formation technique, centres culturels', 'Bourses d’ingénieurs, centres de formation professionnelle'],
            ['Santé & Agriculture', 'Équipements médicaux, semences, hydraulique rurale', 'Forages ruraux, modernisation rizicole (vallée du fleuve)'],
            ['Sécurité', 'Formation militaire, lutte contre la criminalité transfrontalière', 'Accords de défense et de surveillance maritime']
          ]
        }
      },
      {
        title: '2. Avantages de l’approche bilatérale',
        body: [
          'Parce qu’elle ne met en présence que deux partenaires, la coopération bilatérale est souvent plus rapide à négocier, plus souple et mieux ciblée sur des projets précis (construction d’un pont, équipement d’un lycée technique) que les procédures lourdes de certaines institutions internationales.'
        ]
      },
      {
        title: '3. Limites et vigilance nécessaire',
        body: [
          'Cependant, lorsque la relation est asymétrique, l’aide bilatérale peut devenir « liée » (obligation d’acheter les équipements ou d’employer les entreprises du pays donateur), s’accompagner de contreparties politiques ou diplomatiques, ou alourdir la dette publique si les prêts ne génèrent pas assez de richesse locale.'
        ],
        callout: {
          type: 'tip',
          title: 'Vers une coopération gagnant-gagnant',
          text: 'Pour tirer le meilleur parti des accords bilatéraux, un État doit diversifier ses partenaires (Nord et Sud) et exiger des transferts de compétences vers la main-d’œuvre locale.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-geo-07-1',
        title: 'Exercice 1 : Nord-Sud vs Sud-Sud',
        prompt: 'Classez ces coopérations bilatérales en Nord-Sud ou Sud-Sud : 1) Sénégal–Japon — 2) Sénégal–Maroc — 3) Sénégal–France.',
        solution: '1) Nord-Sud. 2) Sud-Sud. 3) Nord-Sud.'
      },
      {
        id: 'ex-3e-geo-07-2',
        title: 'Exercice 2 : Qu’est-ce que l’aide liée ?',
        prompt: 'Expliquez l’inconvénient de l’« aide liée » dans un accord bilatéral.',
        solution: 'L’aide liée oblige le pays bénéficiaire à dépenser l’argent reçu auprès des entreprises ou fournisseurs du pays donateur, ce qui limite la concurrence et favorise peu l’économie locale.'
      },
      {
        id: 'ex-3e-geo-07-3',
        title: 'Exercice 3 : Coopération décentralisée',
        prompt: 'Donnez un exemple de coopération bilatérale à l’échelle locale (collectivités).',
        solution: 'Le jumelage entre deux villes ou régions (par exemple Saint-Louis et Lille, ou Dakar et Marseille) pour l’assainissement, l’école ou la culture.'
      }
    ],
    quiz: [
      {
        question: 'Combien d’États (ou partenaires directs) réunit une coopération bilatérale ?',
        options: ['Deux', 'Au moins cinquante', 'Un seul', 'Uniquement des ONG'],
        correctIndex: 0,
        explanation: 'Bi-latérale signifie entre deux parties.'
      },
      {
        question: 'Comment appelle-t-on une coopération entre deux pays en développement (ex. Sénégal et Maroc) ?',
        options: ['Une coopération Nord-Nord', 'Une coopération Sud-Sud', 'Une tutelle coloniale', 'Une autarcie'],
        correctIndex: 1,
        explanation: 'La coopération Sud-Sud unit deux pays du Sud sur un pied de partenariat.'
      },
      {
        question: 'Quel est le principal avantage de la coopération bilatérale ?',
        options: ['Elle est souvent plus rapide et ciblée sur des projets précis', 'Elle supprime toutes les frontières', 'Elle remplace l’ONU', 'Elle est toujours gratuite sans aucun accord'],
        correctIndex: 0,
        explanation: 'Le dialogue direct entre deux États accélère la prise de décision.'
      },
      {
        question: 'Quel risque guette un pays qui accepte trop de prêts bilatéraux non productifs ?',
        options: ['Le surendettement et la dépendance', 'La disparition des impôts', 'La baisse du niveau des mers', 'L’excès de pluies'],
        correctIndex: 0,
        explanation: 'Les prêts doivent financer des projets rentables ou stratégiques sous peine d’alourdir la dette.'
      }
    ],
    lexicon: [
      { term: 'Coopération bilatérale', definition: 'Partenariat officiel conclu directement entre deux États.' },
      { term: 'Coopération Sud-Sud', definition: 'Échanges techniques, économiques et solidaires entre pays en développement.' },
      { term: 'Aide liée', definition: 'Aide financière conditionnée à l’achat de biens ou services du pays donateur.' },
      { term: 'Coopération décentralisée', definition: 'Partenariats directs entre collectivités territoriales (villes, départements).' }
    ]
  },
  {
    id: '3eme-geo-08-cooperation-multilaterale',
    classId: '3eme',
    subjectId: 'geographie',
    title: 'La coopération multilatérale',
    subtitle: 'ONU et agences spécialisées, institutions financières (BM, FMI) et organisations régionales (UA, CEDEAO, UEMOA, UE).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir la coopération multilatérale (plusieurs États réunis au sein d’une organisation internationale ou régionale)',
      'Identifier les grandes organisations mondiales (ONU, UNESCO, OMS, UNICEF, FAO, FMI, Banque mondiale) et africaines (UA, CEDEAO, UEMOA, OMVS)',
      'Évaluer les apports et les limites du multilatéralisme'
    ],
    memo: [
      'Coopération multilatérale = plus de deux États collaborant via une organisation commune.',
      'Échelle mondiale : ONU (paix) + agences (OMS santé, UNESCO éducation, UNICEF enfance, FAO alimentation) + FMI/Banque mondiale.',
      'Échelle régionale (Sénégal) : UA (continent), CEDEAO (Afrique de l’Ouest), UEMOA (monnaie FCFA), OMVS (fleuve Sénégal).'
    ],
    sections: [
      {
        title: '1. Les organisations mondiales : le système des Nations unies',
        body: [
          'La coopération multilatérale regroupe de nombreux États autour de règles et de budgets communs. Au sommet se trouve l’ONU (193 États membres), chargée de la paix et de la sécurité internationales (Casques bleus).',
          'Son action concrète passe par des agences spécialisées très actives au Sénégal et en Afrique : OMS (santé, campagnes de vaccination), UNICEF (protection et scolarisation des enfants), UNESCO (éducation et patrimoine : Gorée, Saint-Louis, Sine-Saloum, Niokolo-Koba), FAO et PAM (agriculture et sécurité alimentaire). Sur le plan financier, la Banque mondiale finance de grands projets d’infrastructures et le FMI veille à la stabilité monétaire.'
        ],
        table: {
          headers: ['Organisation', 'Échelle', 'Mission principale'],
          rows: [
            ['ONU (OMS, UNICEF, UNESCO, FAO)', 'Mondiale', 'Paix, santé, enfance, culture, alimentation'],
            ['Banque mondiale / FMI', 'Mondiale', 'Financement du développement / Stabilité financière'],
            ['Union Africaine (UA)', 'Continentale', 'Unité africaine, paix, intégration (ZLECAf)'],
            ['CEDEAO / UEMOA', 'Ouest-africaine', 'Libre circulation, intégration économique, monnaie (UEMOA)'],
            ['OMVS', 'Bassin du fleuve Sénégal', 'Gestion partagée du fleuve (barrages de Diama et Manantali)']
          ]
        }
      },
      {
        title: '2. L’intégration régionale : un levier clé pour l’Afrique',
        body: [
          'Pour peser face aux géants économiques mondiaux, les pays africains coopèrent au niveau continental (Union Africaine, Zone de libre-échange continentale africaine ZLECAf) et sous-régional : la CEDEAO (marché commun et libre circulation), l’UEMOA (union douanière et monétaire de 8 pays utilisant le franc CFA) et l’OMVS (coopération exemplaire entre Sénégal, Mali, Mauritanie et Guinée pour l’énergie hydroélectrique et l’agriculture irriguée).'
        ]
      },
      {
        title: '3. Atouts et défis du multilatéralisme',
        body: [
          'Le multilatéralisme offre une plus grande neutralité politique que l’aide bilatérale et permet de mutualiser d’immenses moyens face à des défis planétaires (pandémies, climat, paix). Toutefois, il souffre parfois de lourdeurs administratives, du poids disproportionné des grandes puissances (droit de veto au Conseil de sécurité de l’ONU, quotas au FMI) et de crises politiques régionales.'
        ],
        callout: {
          type: 'info',
          title: 'L’OMVS, modèle reconnu',
          text: 'L’Organisation pour la Mise en Valeur du fleuve Sénégal (OMVS) est citée dans le monde entier comme un modèle de coopération pacifique autour d’une ressource en eau partagée.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-geo-08-1',
        title: 'Exercice 1 : Associer chaque agence à sa mission',
        prompt: 'Associez : OMS, UNESCO, UNICEF, FAO aux domaines suivants : 1) Enfance — 2) Alimentation/Agriculture — 3) Santé — 4) Éducation/Patrimoine.',
        solution: '1) UNICEF. 2) FAO. 3) OMS. 4) UNESCO.'
      },
      {
        id: 'ex-3e-geo-08-2',
        title: 'Exercice 2 : Coopération sous-régionale',
        prompt: 'Citez deux organisations sous-régionales dont le Sénégal est membre et précisez leur rôle.',
        solution: 'UEMOA (union économique et monétaire ouest-africaine, monnaie et marché commun) et OMVS (gestion commune du fleuve Sénégal pour l’électricité, l’irrigation et la navigation).'
      },
      {
        id: 'ex-3e-geo-08-3',
        title: 'Exercice 3 : Limite de l’ONU',
        prompt: 'Pourquoi l’action du Conseil de sécurité de l’ONU est-elle parfois paralysée lors des grandes crises ?',
        solution: 'À cause du droit de veto détenu par les cinq membres permanents (États-Unis, Russie, Chine, France, Royaume-Uni).'
      }
    ],
    quiz: [
      {
        question: 'Quelle organisation gère en commun les barrages du fleuve Sénégal entre le Sénégal, le Mali, la Mauritanie et la Guinée ?',
        options: ['L’OTAN', 'L’OMVS', 'L’ASEAN', 'Le Mercosur'],
        correctIndex: 1,
        explanation: 'L’OMVS (Organisation pour la Mise en Valeur du fleuve Sénégal) assure la gestion concertée du bassin.'
      },
      {
        question: 'Quelle agence onusienne classe des sites comme l’île de Gorée ou Saint-Louis au patrimoine mondial ?',
        options: ['La FAO', 'L’UNESCO', 'Le FMI', 'L’OMC'],
        correctIndex: 1,
        explanation: 'L’UNESCO œuvre pour l’éducation, la science, la culture et la protection du patrimoine mondial.'
      },
      {
        question: 'Combien de pays membres de l’UEMOA partagent le franc CFA ouest-africain ?',
        options: ['2 pays', '8 pays', '27 pays', '54 pays'],
        correctIndex: 1,
        explanation: 'L’UEMOA réunit 8 États : Bénin, Burkina Faso, Côte d’Ivoire, Guinée-Bissau, Mali, Niger, Sénégal et Togo.'
      },
      {
        question: 'Quel avantage distingue la coopération multilatérale de la coopération bilatérale ?',
        options: ['Elle mobilise de nombreux États et limite la pression politique d’un seul donateur', 'Elle exclut toujours l’ONU', 'Elle interdit les projets régionaux', 'Elle ne finance jamais la santé'],
        correctIndex: 0,
        explanation: 'La mutualisation des ressources et le cadre collectif assurent une plus grande neutralité.'
      }
    ],
    lexicon: [
      { term: 'Multilatéralisme', definition: 'Coopération regroupant plus de deux États au sein d’une institution commune.' },
      { term: 'Intégration régionale', definition: 'Rapprochement économique, juridique et politique d’États voisins.' },
      { term: 'Droit de veto', definition: 'Pouvoir des 5 membres permanents du Conseil de sécurité de bloquer toute résolution.' },
      { term: 'ZLECAf', definition: 'Zone de libre-échange continentale africaine visant à stimuler le commerce intra-africain.' }
    ]
  },
  {
    id: '3eme-geo-09-communication-mondiale',
    classId: '3eme',
    subjectId: 'geographie',
    title: 'Les formes et problèmes de communication',
    subtitle: 'Des transports physiques aux autoroutes numériques : essor des TIC, fracture numérique et enjeux informationnels.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer les deux grands volets de la communication : transports (circulation des biens/personnes) et télécommunications/TIC (circulation de l’information)',
      'Expliquer le rôle des câbles sous-marins, satellites, Internet et téléphonie mobile dans la mondialisation',
      'Identifier les problèmes contemporains : fracture numérique, coût d’accès, désinformation et dépendance technologique'
    ],
    memo: [
      'Communication = réseaux de transport (maritime, aérien, terrestre) + réseaux d’information/TIC (fibre optique, satellites, 4G/5G).',
      'En Afrique, le téléphone mobile et le mobile money ont révolutionné l’inclusion financière et les échanges.',
      'Problèmes majeurs : fracture numérique (villes vs campagnes, Nord vs Sud), désinformation (fake news), cybersécurité.'
    ],
    sections: [
      {
        title: '1. Les formes matérielles et immatérielles de communication',
        body: [
          'La communication mondiale repose d’abord sur les réseaux de transport physique : transport maritime par porte-conteneurs (près de 80 % du commerce mondial en volume, desservant des ports comme Dakar), transport aérien rapide et réseaux routiers et ferroviaires (corridors régionaux Dakar-Bamako).',
          'Elle repose ensuite sur les télécommunications et les Technologies de l’Information et de la Communication (TIC) : câbles sous-marins à fibre optique reliant les continents, réseaux mobiles (4G/5G), satellites et Internet, qui permettent d’échanger instantanément données, images, cours boursiers et transferts financiers.'
        ],
        table: {
          headers: ['Forme de communication', 'Supports techniques', 'Rôle économique et social'],
          rows: [
            ['Transport physique', 'Porte-conteneurs, avions, routes, trains', 'Échanges de marchandises, mobilité humaine, tourisme'],
            ['Télécoms & Internet', 'Câbles sous-marins, fibre optique, satellites, 4G', 'Télétravail, e-commerce, enseignement à distance'],
            ['Médias & Réseaux sociaux', 'TV, radio, plateformes numériques', 'Information immédiate mais risque de désinformation']
          ]
        }
      },
      {
        title: '2. Le dynamisme numérique en Afrique et ses limites',
        body: [
          'En Afrique et au Sénégal, l’essor du smartphone et du paiement mobile (Orange Money, Wave) a permis de contourner le manque d’infrastructures bancaires classiques et de dynamiser le commerce local, la santé à distance et l’éducation numérique.',
          'Toutefois, de graves inégalités persistent : c’est la « fracture numérique ». Les grandes villes sont bien connectées, mais de nombreuses zones rurales manquent encore de haut débit stable, d’électricité ou d’équipements abordables.'
        ]
      },
      {
        title: '3. Problèmes culturels, politiques et de sécurité',
        body: [
          'L’explosion des réseaux sociaux facilite la circulation rapide de rumeurs et de fausses informations (fake news), pose des questions de protection des données personnelles et expose États et entreprises aux cyberattaques. De plus, les grandes plateformes numériques mondiales (GAFAM) dominent largement la diffusion culturelle et les serveurs de données.'
        ],
        callout: {
          type: 'tip',
          title: 'Esprit critique numérique',
          text: 'Face à une information virale sur les réseaux sociaux, vérifiez toujours la source, la date et l’existence d’autres médias fiables qui confirment le fait.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-geo-09-1',
        title: 'Exercice 1 : Définir la fracture numérique',
        prompt: 'Expliquez ce qu’est la fracture numérique à l’échelle mondiale puis à l’intérieur d’un pays.',
        solution: 'À l’échelle mondiale, c’est l’écart d’accès à Internet haut débit et aux technologies entre pays riches et pays en développement. À l’échelle nationale, c’est l’inégalité d’équipement et de connexion entre grandes métropoles et zones rurales ou ménages modestes.'
      },
      {
        id: 'ex-3e-geo-09-2',
        title: 'Exercice 2 : Le mobile money en Afrique',
        prompt: 'Quel impact positif majeur la téléphonie mobile a-t-elle eu sur l’économie quotidienne au Sénégal ?',
        solution: 'Elle a généralisé les transferts d’argent et paiements sécurisés (mobile money) même sans compte bancaire, facilitant le commerce, l’épargne et les envois de fonds familiaux.'
      },
      {
        id: 'ex-3e-geo-09-3',
        title: 'Exercice 3 : Infrastructures invisibles',
        prompt: 'Par quel support technique passe l’immense majorité du trafic Internet intercontinental ?',
        solution: 'Par les câbles sous-marins à fibre optique posés au fond des océans (bien plus que par les satellites).'
      }
    ],
    quiz: [
      {
        question: 'Quel moyen de transport assure environ 80 % du volume du commerce mondial de marchandises ?',
        options: ['Le transport aérien', 'Le transport maritime par porte-conteneurs', 'Le transport ferroviaire', 'Le transport fluvial'],
        correctIndex: 1,
        explanation: 'La conteneurisation maritime est le pilier logistique des échanges mondiaux.'
      },
      {
        question: 'Que désigne l’expression « fracture numérique » ?',
        options: ['Une panne de courant temporaire', 'Les inégalités d’accès aux technologies de l’information et à Internet', 'La rupture d’un câble électrique', 'L’invention du téléphone'],
        correctIndex: 1,
        explanation: 'La fracture numérique sépare les territoires et populations bien connectés de ceux qui en sont exclus.'
      },
      {
        question: 'Quel support transporte l’essentiel des données Internet entre les continents ?',
        options: ['Les câbles sous-marins à fibre optique', 'Les ondes radio AM', 'Les pigeons voyageurs', 'Les trains à grande vitesse'],
        correctIndex: 0,
        explanation: 'Plus de 95 % du trafic Internet intercontinental transite par des câbles sous-marins en fibre optique.'
      },
      {
        question: 'Quel risque majeur accompagne l’essor des réseaux sociaux ?',
        options: ['La propagation rapide de fausses informations (désinformation) et le vol de données', 'La disparition de l’électricité', 'La baisse du nombre de satellites', 'L’arrêt du commerce maritime'],
        correctIndex: 0,
        explanation: 'La viralité des plateformes favorise parfois la désinformation et pose des défis de cybersécurité.'
      }
    ],
    lexicon: [
      { term: 'TIC', definition: 'Technologies de l’Information et de la Communication (informatique, Internet, téléphonie).' },
      { term: 'Fracture numérique', definition: 'Inégalité d’accès et de maîtrise des outils numériques entre territoires ou groupes sociaux.' },
      { term: 'Fibre optique', definition: 'Fil de verre très fin transmettant des données numériques à très haut débit par la lumière.' },
      { term: 'Désinformation', definition: 'Diffusion délibérée d’informations fausses ou trompeuses.' }
    ]
  },
  {
    id: '3eme-geo-10-terre-village-planetaire',
    classId: '3eme',
    subjectId: 'geographie',
    title: 'La planète Terre, un village ?',
    subtitle: 'Bilan du programme : interdépendances mondiales, uniformisation culturelle et limites du « village planétaire ».',
    duration: '1 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre l’origine et le sens de l’expression « village planétaire » (Marshall McLuhan)',
      'Montrer les preuves d’une interdépendance croissante (économie, culture, climat, santé)',
      'Nuancer cette image en rappelant les fractures persistantes (inégalités, frontières, conflits, identités)'
    ],
    memo: [
      '« Village planétaire » (McLuhan) : les distances semblent abolies par les transports et les médias instantanés.',
      'Oui, un village par l’interdépendance : commerce mondial, crises sanitaires/climatiques partagées, culture globale.',
      'Mais un village très inégal : murs et visas pour les migrants, fracture Nord-Sud, tensions géopolitiques.'
    ],
    sections: [
      {
        title: '1. Pourquoi parle-t-on de « village planétaire » ?',
        body: [
          'Formulée par le penseur canadien Marshall McLuhan dans les années 1960, l’expression « village planétaire » illustre le fait que la planète semble rétrécir sous l’effet des télécommunications instantanées et des transports rapides. Un match de la Coupe du monde, une innovation technologique ou une crise financière à New York ou Tokyo sont suivis en direct à Dakar, Paris ou São Paulo.',
          'Les sociétés sont aussi liées par des défis communs qui ignorent les frontières : réchauffement climatique, pandémies (comme la Covid-19), commerce international et diasporas.'
        ]
      },
      {
        title: '2. Les limites du « village » : un monde encore divisé',
        body: [
          'Pourtant, la Terre n’est pas un vrai village solidaire et égalitaire. Alors que les capitaux et les informations circulent en un clic, les frontières restent fermées ou coûteuses pour de nombreux travailleurs et migrants des pays du Sud.',
          'De profondes inégalités séparent les métropoles hyperconnectées des campagnes isolées, tandis que les rivalités géopolitiques et les conflits armés rappellent la persistance des divisions nationales et religieuses.'
        ],
        table: {
          headers: ['Ce qui rapproche (le « village »)', 'Ce qui divise (les fractures)'],
          rows: [
            ['Internet, réseaux sociaux, transports rapides', 'Fracture numérique et coût d’accès aux voyages (visas)'],
            ['Échanges commerciaux et chaînes de valeur mondiales', 'Écarts de PIB/IDH, endettement et chômage des jeunes'],
            ['Défis communs (climat, biodiversité, santé)', 'Conflits armés, nationalismes et repli identitaire']
          ]
        }
      },
      {
        title: '3. Vers une citoyenneté mondiale responsable',
        body: [
          'Face à cette planète à la fois unie par ses défis et fracturée par ses inégalités, l’enjeu du XXIe siècle est de passer de la simple interdépendance subie à une véritable solidarité internationale : transition écologique juste, coopération scientifique et respect des diversités culturelles.'
        ],
        callout: {
          type: 'info',
          title: 'Synthèse pour le BFEM',
          text: 'Pour répondre à la question « La Terre est-elle un village planétaire ? », adoptez toujours une réponse nuancée : OUI par l’instantanéité des communications et l’interdépendance écologique/économique ; NON par la persistance des inégalités, des frontières et des conflits.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-geo-10-1',
        title: 'Exercice 1 : Arguments pour et contre',
        prompt: 'Donnez deux arguments montrant que la Terre ressemble à un village, et deux arguments qui nuancent cette idée.',
        solution: 'Pour : information instantanée dans le monde entier ; interdépendance face au climat et au commerce. Contre : frontières très fermées aux migrations ; fortes inégalités d’IDH et d’accès au numérique.'
      },
      {
        id: 'ex-3e-geo-10-2',
        title: 'Exercice 2 : Le rôle des diasporas',
        prompt: 'Comment la diaspora sénégalaise illustre-t-elle le « village planétaire » ?',
        solution: 'Par les liens quotidiens maintenus via le numérique, les transferts financiers rapides vers les familles et les échanges culturels et économiques entre le Sénégal et les pays d’accueil.'
      },
      {
        id: 'ex-3e-geo-10-3',
        title: 'Exercice 3 : Un défi sans frontières',
        prompt: 'Pourquoi la lutte contre le réchauffement climatique oblige-t-elle tous les pays à coopérer ?',
        solution: 'Parce que les gaz à effet de serre se dispersent dans toute l’atmosphère terrestre : aucun État ne peut résoudre seul le dérèglement climatique.'
      }
    ],
    quiz: [
      {
        question: 'Qui a popularisé l’expression « village planétaire » (global village) ?',
        options: ['Marshall McLuhan', 'Karl Marx', 'Amartya Sen', 'Bismarck'],
        correctIndex: 0,
        explanation: 'Le théoricien des médias Marshall McLuhan forge l’expression dans les années 1960.'
      },
      {
        question: 'Quel contraste illustre le mieux les limites du « village planétaire » ?',
        options: ['La circulation libre des données face aux barrières aux migrations humaines et aux écarts d’IDH', 'L’absence totale d’Internet sur Terre', 'L’égalité parfaite des revenus partout', 'La suppression des États'],
        correctIndex: 0,
        explanation: 'La mondialisation relie les flux financiers et numériques mais maintient des frontières sélectives et de forts écarts de richesse.'
      },
      {
        question: 'Quel défi démontre le mieux l’interdépendance de tous les habitants de la Terre ?',
        options: ['Le changement climatique et la préservation de la biosphère', 'Le tracé d’une rue communale', 'Le choix d’un uniforme scolaire', 'Un championnat local'],
        correctIndex: 0,
        explanation: 'Le climat et la biosphère forment un système planétaire commun.'
      },
      {
        question: 'Quelle attitude adopter dans un sujet de géographie demandant si la Terre est un village ?',
        options: ['Répondre uniquement « oui » sans nuance', 'Montrer les interdépendances (oui) tout en soulignant les fractures et inégalités (mais)', 'Parler uniquement du système solaire', 'Citer uniquement des dates de guerres'],
        correctIndex: 1,
        explanation: 'La démarche géographique privilégie l’analyse nuancée des dynamiques d’intégration et des fractures.'
      }
    ],
    lexicon: [
      { term: 'Village planétaire', definition: 'Image désignant le rapprochement des sociétés par les médias et les transports rapides.' },
      { term: 'Mondialisation', definition: 'Mise en relation croissante des économies, des informations et des cultures à l’échelle du globe.' },
      { term: 'Interdépendance', definition: 'Dépendance mutuelle entre régions du monde sur les plans économique, sanitaire et climatique.' },
      { term: 'Uniformisation culturelle', definition: 'Diffusion de modes de vie et de consommation similaires à travers la planète.' }
    ]
  }
];
