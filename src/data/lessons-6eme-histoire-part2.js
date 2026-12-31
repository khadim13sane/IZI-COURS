/**
 * 6ème Histoire — Parties 3 et 4 (Leçons 13 à 22).
 * Rédaction originale Daraji · Conforme au programme officiel du Sénégal
 * et Guide d'usage MEN (oct. 2012).
 */

export const LESSONS_6EME_HISTOIRE_PART2 = [
  {
    id: '6eme-hist-13-mesopotamie',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Les civilisations antiques de l’Asie',
    chapter: 'Partie 3 · Leçon 13',
    title: 'La Mésopotamie : cadre géographique et historique, civilisation',
    description: 'Le Croissant fertile entre Tigre et Euphrate, cités-États (Ur, Babylone), écriture cunéiforme, code d’Hammourabi et ziggourats.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'mesopotamie'],
    objectives: [
      'Localiser la Mésopotamie (« pays entre deux fleuves » : Tigre et Euphrate, actuel Irak) dans le Croissant fertile.',
      'Connaître l’invention de l’écriture cunéiforme sur tablettes d’argile et le Code d’Hammourabi à Babylone.',
      'Identifier l’organisation en cités-États et les temples à degrés (ziggourats).'
    ],
    prerequisites: ['Connaître l’apparition de l’écriture (Leçon 2).'],
    sections: [
      {
        id: 'sec-6h13-meso',
        title: '1. Entre Tigre et Euphrate : premiers États, écriture et lois',
        paragraphs: [
          'En Asie occidentale, dans une région fertile en forme de croissant (le Croissant fertile), deux grands fleuves — le Tigre et l’Euphrate — favorisent l’agriculture irriguée dès l’Antiquité : c’est la Mésopotamie (actuel Irak).',
          'Vers 3 300 av. J.-C., les Sumériens inventent l’écriture cunéiforme (en forme de coins, gravée sur des tablettes d’argile). Plus tard, le roi de Babylone Hammourabi fait graver l’un des plus anciens codes de lois écrits de l’histoire (Code d’Hammourabi).'
        ]
      },
      {
        id: 'sec-6h13-soc',
        title: '2. Cités-États, ziggourats et vie quotidienne en Mésopotamie',
        paragraphs: [
          'La Mésopotamie est divisée en cités-États rivales (Ur, Uruk, Lagash, Babylone) dirigées chacune par un roi qui rend la justice et entretient les canaux d’irrigation. Au cœur de la ville se dresse la ziggourat, immense temple à étages dédié au dieu protecteur de la cité.',
          'Les astronomes et mathématiciens mésopotamiens nous ont légué la division du cercle en 360 degrés et de l’heure en 60 minutes.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Ne confonds pas les hiéroglyphes (Égypte, sur papyrus) avec l’écriture cunéiforme (Mésopotamie, sur tablettes d’argile).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h13-1', question: 'Que signifie le mot « Mésopotamie » ?', options: ['Le pays entre deux fleuves (Tigre et Euphrate)', 'La terre des pyramides', 'L’île des navigateurs'], correctIndex: 0, explanation: 'Méso = entre ; potamos = fleuve (le Tigre et l’Euphrate).' },
      { id: 'q-6h13-2', question: 'Comment s’appelle l’écriture inventée en Mésopotamie sur des tablettes d’argile ?', options: ['L’écriture cunéiforme', 'Les hiéroglyphes', 'L’alphabet grec'], correctIndex: 0, explanation: 'Les signes en forme de clous ou de coins forment l’écriture cunéiforme.' },
      { id: 'q-6h13-3', question: 'Quel roi de Babylone est célèbre pour son recueil de lois gravé sur une stèle ?', options: ['Hammourabi', 'Ramsès II', 'Hannibal'], correctIndex: 0, explanation: 'Le Code d’Hammourabi (XVIIIe siècle av. J.-C.) fixait les lois du royaume de Babylone.' },
      { id: 'q-6h13-4', question: 'Comment s’appelaient les grands temples en terrasses de Mésopotamie ?', options: ['Les ziggourats', 'Les cathédrales', 'Les théâtres'], correctIndex: 0, explanation: 'Les ziggourats étaient des édifices religieux à étages.' }
    ],
    exercises: [
      { id: 'ex-6h13-1', title: 'Exercice 1 — Comparer deux écritures', statement: 'Compare l’écriture égyptienne et l’écriture mésopotamienne (nom et support).', solution: 'Égypte : hiéroglyphes sur papyrus (ou pierre). Mésopotamie : cunéiforme sur tablettes d’argile.' },
      { id: 'ex-6h13-2', title: 'Exercice 2 — Rôle des fleuves', statement: 'Pourquoi les premières grandes civilisations (Égypte, Mésopotamie) sont-elles nées près des grands fleuves ?', solution: 'Les fleuves fournissent l’eau pour l’irrigation, des terres fertiles et facilitent les transports.' },
      { id: 'ex-6h13-3', title: 'Exercice 3 — Importance des lois écrites', statement: 'Pourquoi le Code d’Hammourabi était-il important ?', solution: 'Parce que les lois étaient écrites et connues de tous, ce qui limitait l’arbitraire.' },
      { id: 'ex-6h13-4', title: 'Exercice 4 — Lois écrites et lois orales', statement: 'Le Code d’Hammourabi est un code de lois gravé sur la pierre (vers 1750 av. J.-C., date donnée de mémoire). Au Sénégal, beaucoup de règles de la vie sociale ont longtemps été transmises à l’oral.\n1) L’écriture cunéiforme est inventée vers 3 300 av. J.-C. Combien d’années la séparent du code d’Hammourabi ?\n2) Donne un avantage d’une loi écrite et publiée.\n3) Donne un avantage de la transmission orale.', solution: '1) 3 300 − 1 750 = 1 550 ans.\n2) Tout le monde peut connaître la règle et elle ne change pas selon la mémoire de chacun, ce qui limite l’arbitraire.\n3) La parole vit, s’adapte et se transmet sans livres ; elle fait participer la communauté (griots, anciens) et la mémoire collective.' }
    ],
    memo: ['Mésopotamie (Tigre + Euphrate) : écriture cunéiforme, cités (Ur, Babylone), Code d’Hammourabi, ziggourats.'],
    lexicon: [{ term: 'Cunéiforme', def: 'Écriture antique en forme de petits coins tracés dans l’argile fraîche.' }]
  },

  {
    id: '6eme-hist-14-palestine',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Les civilisations antiques de l’Asie',
    chapter: 'Partie 3 · Leçon 14',
    title: 'La Palestine : cadre géographique et historique, civilisation',
    description: 'Terre de passage entre Égypte et Mésopotamie, Hébreux et Phéniciens, alphabet phénicien et naissance du monothéisme.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'palestine'],
    objectives: [
      'Situer la Palestine / région du Levant entre la mer Méditerranée, le Jourdain, l’Égypte et la Mésopotamie.',
      'Connaître l’apport majeur des Phéniciens (alphabet de 22 lettres) et des Hébreux (monothéisme, judaïsme, Bible).'
    ],
    prerequisites: ['Connaître l’Égypte et la Mésopotamie (Leçons 6 et 13).'],
    sections: [
      {
        id: 'sec-6h14-pal',
        title: '1. Un carrefour de civilisations : alphabet et monothéisme',
        paragraphs: [
          'Située sur la côte orientale de la Méditerranée (région de Canaan / Palestine), cette terre étroite relie l’Afrique (Égypte) à l’Asie (Mésopotamie).',
          'Deux héritages essentiels en sont issus : les Phéniciens (au nord, sur la côte) diffusent le premier alphabet simple de 22 lettres (ancêtre de nos alphabets actuels), et les Hébreux développent le judaïsme, première grande religion monothéiste (croyance en un Dieu unique), autour de Jérusalem.'
        ]
      },
      {
        id: 'sec-6h14-hebreux',
        title: '2. L’histoire des Hébreux et l’impact de l’alphabet phénicien',
        paragraphs: [
          'Vers le Xe siècle av. J.-C., sous les rois David et Salomon, Jérusalem devient la capitale politique et religieuse des Hébreux avec la construction du premier Temple. Les textes sacrés et les récits historiques sont rassemblés dans la Bible hébraïque (Torah).',
          'Parallèlement, les cités phéniciennes (Tyr, Sidon, Byblos) sillonnent la Méditerranée et transmettent aux Grecs leur alphabet de 22 consonnes, rendant la lecture et l’écriture beaucoup plus accessibles.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Ne confonds pas polythéisme (plusieurs dieux, comme en Égypte ou en Mésopotamie) et monothéisme (un seul Dieu, chez les Hébreux).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h14-1', question: 'Que signifie « monothéisme » ?', options: ['La croyance en un seul Dieu', 'La croyance en plusieurs dieux', 'L’absence de religion'], correctIndex: 0, explanation: 'Mono = un seul ; théos = dieu.' },
      { id: 'q-6h14-2', question: 'Quel peuple voisin a simplifié l’écriture en inventant un alphabet de 22 lettres ?', options: ['Les Phéniciens', 'Les Romains', 'Les Sumériens'], correctIndex: 0, explanation: 'Les marchands phéniciens ont diffusé leur alphabet autour de la Méditerranée.' },
      { id: 'q-6h14-3', question: 'Entre quelles deux grandes régions se trouvait la Palestine antique ?', options: ['Entre l’Égypte et la Mésopotamie', 'Entre l’Inde et la Chine', 'Entre l’Amérique et l’Europe'], correctIndex: 0, explanation: 'C’était un carrefour entre le Nil et l’Euphrate.' },
      { id: 'q-6h14-4', question: 'Comment s’appelle le fleuve principal de cette région ?', options: ['Le Jourdain', 'Le Nil', 'Le Sénégal'], correctIndex: 0, explanation: 'Le Jourdain traverse la région jusqu’à la mer Morte.' }
    ],
    exercises: [
      { id: 'ex-6h14-1', title: 'Exercice 1 — Définir', statement: 'Explique la différence entre polythéisme et monothéisme.', solution: 'Polythéisme = croyance en plusieurs dieux (ex. Égypte antique) ; Monothéisme = croyance en un Dieu unique (ex. judaïsme, christianisme, islam).' },
      { id: 'ex-6h14-2', title: 'Exercice 2 — Progrès de l’alphabet', statement: 'Pourquoi l’alphabet phénicien (22 lettres) était-il plus facile à apprendre que les hiéroglyphes (des centaines de signes) ?', solution: 'Avec seulement 22 signes représentant les sons, beaucoup plus de personnes (artisans, marchands) pouvaient apprendre à lire et écrire rapidement.' },
      { id: 'ex-6h14-3', title: 'Exercice 3 — Localisation', statement: 'Pourquoi cette région était-elle très convoitée dans l’Antiquité ?', solution: 'Parce qu’elle servait de passage obligé pour les armées et les caravanes commerciales entre l’Égypte et la Mésopotamie.' },
      { id: 'ex-6h14-4', title: 'Exercice 4 — L’alphabet des Phéniciens et nos écritures', statement: 'Les Phéniciens diffusent un alphabet de 22 lettres, ancêtre de nos alphabets. Au Sénégal, le wolof s’écrit aujourd’hui avec l’alphabet latin ; il a aussi longtemps été écrit en caractères arabes, ce que l’on appelle l’« ajami ».\n1) L’alphabet français compte 26 lettres. Calcule l’écart avec l’alphabet phénicien.\n2) Pourquoi un alphabet de peu de signes est-il plus facile à apprendre que l’écriture hiéroglyphique ?\n3) Que montre l’ajami sur les alphabets ?', solution: '1) 26 − 22 = 4 lettres de plus.\n2) Un alphabet note des sons avec quelques lettres seulement : on apprend peu de signes pour écrire tous les mots, alors que l’écriture hiéroglyphique demande de connaître beaucoup de signes.\n3) Un même alphabet peut servir à écrire des langues différentes, et une langue peut changer d’alphabet.' }
    ],
    memo: ['Palestine / Levant : carrefour Égypte–Mésopotamie ; alphabet phénicien (22 signes) ; monothéisme hébreu.'],
    lexicon: [{ term: 'Monothéisme', def: 'Religion fondée sur la croyance en un Dieu unique.' }]
  },

  {
    id: '6eme-hist-15-enquete-monotheisme',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Les civilisations antiques de l’Asie',
    chapter: 'Partie 3 · Leçon 15 (Activité complémentaire)',
    title: 'Enquête sur le foyer des religions monothéistes (activité complémentaire)',
    description: 'Démarche d’enquête documentaire : points communs des trois religions monothéistes (judaïsme, christianisme, islam) et dialogue.',
    duration: 'Non précisée',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'methode', 'activite'],
    objectives: [
      'Mener une courte enquête documentaire (poser des questions, croiser des sources fiables).',
      'Identifier les trois grandes religions monothéistes nées au Moyen-Orient (judaïsme, christianisme, islam) et leurs points communs.'
    ],
    prerequisites: ['Connaître la notion de monothéisme (Leçon 14).'],
    sections: [
      {
        id: 'sec-6h15-enq',
        title: '1. Conduire une enquête historique et repérer les points communs',
        paragraphs: [
          'Le Proche-Orient (Palestine et péninsule Arabique) est le foyer historique des trois grandes religions monothéistes : le judaïsme, le christianisme et l’islam. Au Sénégal, musulmans et chrétiens vivent ensemble dans un esprit de respect et de dialogue.'
        ],
        table: {
          headers: ['Religion monothéiste', 'Livre sacré de référence', 'Lieu de culte'],
          rows: [
            ['Judaïsme', 'La Torah (Bible hébraïque)', 'La synagogue'],
            ['Christianisme', 'La Bible (Ancien et Nouveau Testament)', 'L’église'],
            ['Islam', 'Le Coran', 'La mosquée']
          ]
        }
      },
      {
        id: 'sec-6h15-dialogue',
        title: '2. Méthode d’enquête et valeurs communes',
        paragraphs: [
          'Pour mener une enquête sérieuse en classe, on formule une question précise, on interroge des documents fiables (cartes, frises, textes reconnus) et on compare les points de vue avec objectivité.',
          'Les trois religions monothéistes partagent la foi en un Dieu unique créateur, la référence au patriarche Abraham (Ibrahim) et des valeurs morales communes (justice, solidarité, respect d’autrui), très vivantes dans la société sénégalaise.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'En histoire, on étudie les religions de façon objective en distinguant les faits datés (lieux, textes, monuments) des croyances propres à chaque communauté.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h15-1', question: 'Quelles sont les trois grandes religions monothéistes ?', options: ['Judaïsme, christianisme, islam', 'Mythologie grecque, égyptienne, romaine', 'Bouddhisme uniquement'], correctIndex: 0, explanation: 'Judaïsme, christianisme et islam croient tous en un Dieu unique.' },
      { id: 'q-6h15-2', question: 'Quel point commun unit ces trois religions ?', options: ['La croyance en un Dieu unique et la référence à Abraham (Ibrahim)', 'La croyance en des dieux-animaux', 'Elles sont nées en Amérique'], correctIndex: 0, explanation: 'Elles partagent le monothéisme et la figure d’Abraham.' },
      { id: 'q-6h15-3', question: 'Quelle attitude est essentielle pour mener une enquête en classe ?', options: ['Vérifier ses sources et respecter les opinions avec objectivité', 'Inventer des réponses', 'Ne lire qu’un seul mot'], correctIndex: 0, explanation: 'Une enquête sérieuse repose sur des sources vérifiées et le respect.' },
      { id: 'q-6h15-4', question: 'Quel lieu de culte correspond au christianisme ?', options: ['L’église', 'La pyramide', 'Le forum'], correctIndex: 0, explanation: 'Synagogue (judaïsme), église (christianisme), mosquée (islam).' }
    ],
    exercises: [
      { id: 'ex-6h15-1', title: 'Exercice 1 — Tableau récapitulatif', statement: 'Associe chaque religion à son livre sacré : Judaïsme, Christianisme, Islam.', solution: 'Judaïsme → Torah ; Christianisme → Bible ; Islam → Coran.' },
      { id: 'ex-6h15-2', title: 'Exercice 2 — Vivre-ensemble au Sénégal', statement: 'Donne un exemple concret de solidarité ou de dialogue entre religions au Sénégal.', solution: 'Le partage des repas lors des fêtes (Tabaski, Korité, Noël, Pâques) et le respect mutuel entre voisins et familles.' },
      { id: 'ex-6h15-3', title: 'Exercice 3 — Préparer une enquête', statement: 'Formule 2 questions d’enquête pour mieux comprendre l’histoire de Jérusalem dans l’Antiquité.', solution: '1) Pourquoi Jérusalem est-elle une ville importante pour plusieurs religions ? 2) À quelle époque y a-t-on construit le premier Temple ?' }
    ],
    memo: ['3 religions monothéistes : Judaïsme (Torah), Christianisme (Bible), Islam (Coran).'],
    lexicon: [{ term: 'Enquête documentaire', def: 'Recherche organisée d’informations fiables pour répondre à une question précise.' }]
  },

  {
    id: '6eme-hist-16-grece-pays-periodes',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Les civilisations antiques de l’Europe',
    chapter: 'Partie 4 · Leçon 16',
    title: 'La Grèce : le pays, les hommes, les grandes périodes',
    description: 'Géographie montagneuse et maritime, cité-État (polis), Athènes et Sparte, époques archaïque, classique et hellénistique.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'grece'],
    objectives: [
      'Situer la Grèce antique (péninsule montagneuse et îles de la mer Égée) et expliquer pourquoi les Grecs deviennent marins et commerçants.',
      'Définir une cité-État (polis) et comparer Athènes et Sparte.',
      'Connaître les grandes périodes : époques archaïque, classique et hellénistique (Alexandre le Grand).'
    ],
    prerequisites: ['Situer la mer Méditerranée (Leçon 11).'],
    sections: [
      {
        id: 'sec-6h16-grece',
        title: '1. Un monde de cités-États tournées vers la mer',
        paragraphs: [
          'En Grèce antique, le relief montagneux sépare les plaines : les Grecs ne forment pas un seul royaume uni, mais des centaines de cités indépendantes (Athènes, Sparte, Thèbes, Corinthe) ayant chacune leurs lois et leur armée. Ils parlent toutefois la même langue et partagent les mêmes dieux et fêtes (Jeux olympiques).',
          'À l’époque classique (Ve siècle av. J.-C.), Athènes invente la démocratie (le pouvoir aux citoyens) tandis que Sparte privilégie la discipline militaire. Au IVe siècle av. J.-C., Alexandre le Grand conquiert un immense empire jusqu’en Égypte et en Inde : c’est l’époque hellénistique.'
        ]
      },
      {
        id: 'sec-6h16-periodes',
        title: '2. Les trois grandes périodes et la démocratie athénienne',
        paragraphs: [
          'On divise l’histoire grecque antique en trois époques : archaïque (VIIIe–VIe s. av. J.-C., formation des cités et colonies), classique (Ve–IVe s. av. J.-C., apogée d’Athènes) et hellénistique (323–30 av. J.-C., royaumes issus des conquêtes d’Alexandre le Grand).',
          'À Athènes, les citoyens se réunissent sur la colline de la Pnyx (l’Ecclésia) pour voter les lois. Toutefois, cette démocratie reste limitée : les femmes, les étrangers (métèques) et les esclaves ne sont pas citoyens.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Dans la démocratie athénienne antique, tout le monde ne votait pas : seuls les hommes libres nés de père et de mère athéniens étaient citoyens !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h16-1', question: 'Pourquoi la Grèce antique était-elle divisée en cités indépendantes ?', options: ['À cause du relief montagneux et des îles qui séparaient les régions', 'Parce qu’il n’y avait pas de mer', 'À cause du désert'], correctIndex: 0, explanation: 'Les montagnes isolaient les vallées les unes des autres, favorisant la naissance de cités-États.' },
      { id: 'q-6h16-2', question: 'Quelle cité grecque est célèbre pour avoir inventé la démocratie ?', options: ['Athènes', 'Sparte', 'Babylone'], correctIndex: 0, explanation: 'À Athènes, les citoyens votaient les lois sur l’Ecclésia (l’assemblée).' },
      { id: 'q-6h16-3', question: 'Quel conquérant macédonien a répandu la culture grecque jusqu’en Égypte (Alexandrie) et en Asie ?', options: ['Alexandre le Grand', 'Hammourabi', 'Hannibal'], correctIndex: 0, explanation: 'Les conquêtes d’Alexandre le Grand ouvrent l’époque hellénistique.' },
      { id: 'q-6h16-4', question: 'Comment s’appelle une cité-État en grec ?', options: ['La polis', 'Le forum', 'La ziggourat'], correctIndex: 0, explanation: 'Polis signifie cité (d’où vient le mot « politique »).' }
    ],
    exercises: [
      { id: 'ex-6h16-1', title: 'Exercice 1 — Unité des Grecs', statement: 'Bien que divisés en cités rivales, quels points communs unissaient tous les Grecs ?', solution: 'La même langue, les mêmes dieux (Zeus, Athéna…), les mêmes poèmes (Homère) et les grands jeux communs comme les Jeux olympiques.' },
      { id: 'ex-6h16-2', title: 'Exercice 2 — Athènes vs Sparte', statement: 'Indique la différence principale entre l’organisation d’Athènes et celle de Sparte.', solution: 'Athènes était une démocratie tournée vers la mer, les arts et le débat ; Sparte était une cité oligarchique tournée vers l’éducation militaire.' },
      { id: 'ex-6h16-3', title: 'Exercice 3 — Périodes', statement: 'Classe dans l’ordre : époque hellénistique, époque archaïque, époque classique.', solution: '1) Époque archaïque → 2) Époque classique → 3) Époque hellénistique.' },
      { id: 'ex-6h16-4', title: 'Exercice 4 — Des cités indépendantes, un peuple uni', statement: 'Les Grecs forment des centaines de cités indépendantes, mais ils partagent la même langue, les mêmes dieux et les mêmes fêtes. Le Sénégal est un seul pays où l’on parle plusieurs langues (wolof, pulaar, sérère, diola, mandinka, soninké…).\n1) Qu’est-ce qui unit les Grecs malgré leurs cités séparées ?\n2) Quel élément d’unité existe au Sénégal malgré la diversité des langues ?\n3) Un élève dit que le Ve siècle av. J.-C. vient après le IVe siècle av. J.-C. A-t-il raison ?', solution: '1) La langue, les dieux et les grandes fêtes, comme les Jeux olympiques.\n2) Par exemple le même État, la même nation, le français comme langue officielle et le wolof largement parlé comme langue de communication.\n3) Non. Avant J.-C., les siècles se comptent à rebours : le Ve siècle av. J.-C. (années 500 à 401) est plus ancien que le IVe siècle av. J.-C. (années 400 à 301).' }
    ],
    memo: ['Grèce = cités indépendantes (polis : Athènes, Sparte) unies par la langue, les dieux et les Jeux olympiques.'],
    lexicon: [{ term: 'Démocratie', def: 'Régime politique où le pouvoir appartient aux citoyens (démos = peuple, kratos = pouvoir).' }]
  },

  {
    id: '6eme-hist-17-civilisations-grecques',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Les civilisations antiques de l’Europe',
    chapter: 'Partie 4 · Leçon 17',
    title: 'Les civilisations grecques',
    description: 'Religion polythéiste (dieux de l’Olympe), Jeux olympiques, théâtre, philosophie, sciences (Thalès, Pythagore, Hippocrate) et architecture.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'grece'],
    objectives: [
      'Connaître les principaux dieux grecs (Zeus, Athéna, Poséidon, Apollon) et la signification des Jeux olympiques.',
      'Identifier l’héritage culturel et scientifique grec : théâtre, philosophie (Socrate, Platon), mathématiques (Thalès, Pythagore, Euclide), médecine (Hippocrate), architecture (Parthénon).'
    ],
    prerequisites: ['Connaître l’organisation des cités grecques (Leçon 16).'],
    sections: [
      {
        id: 'sec-6h17-cult',
        title: '1. Croyances, arts, philosophie et sciences',
        paragraphs: [
          'Les Grecs vénéraient de nombreux dieux (polythéisme) censés vivre sur le mont Olympe : Zeus (roi des dieux), Athéna (sagesse et protectrice d’Athènes), Poséidon (mer), Apollon (arts et lumière). Tous les quatre ans, une trêve sacrée arrêtait les guerres pour célébrer les Jeux olympiques à Olympie.',
          'La Grèce a aussi posé les bases du théâtre (tragédie et comédie), de la philosophie (recherche de la sagesse par la raison avec Socrate, Platon, Aristote) et des sciences démonstratives (Pythagore, Thalès, Euclide, Archimède, Hippocrate).'
        ]
      },
      {
        id: 'sec-6h17-arts',
        title: '2. Héritage architectural et vie culturelle',
        paragraphs: [
          'Sur l’Acropole d’Athènes se dresse le Parthénon, temple de marbre dédié à Athéna, symbole de l’architecture grecque à colonnes (styles dorique, ionique et corinthien).',
          'En outre, les grands poèmes d’Homère (l’Iliade et l’Odyssée) et la méthode scientifique fondée sur la démonstration et l’observation (Hippocrate en médecine) influencent encore le monde actuel.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Les Jeux olympiques antiques avaient d’abord un caractère religieux en l’honneur de Zeus à Olympie, et imposaient une trêve sacrée entre les cités grecques.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h17-1', question: 'Où avaient lieu les Jeux olympiques dans l’Antiquité ?', options: ['À Olympie', 'À Rome', 'À Carthage'], correctIndex: 0, explanation: 'Ils se tenaient tous les 4 ans à Olympie en l’honneur de Zeus.' },
      { id: 'q-6h17-2', question: 'Quelle déesse protégeait la cité d’Athènes (temple du Parthénon) ?', options: ['Athéna', 'Isis', 'Junon'], correctIndex: 0, explanation: 'Le Parthénon sur l’Acropole était dédié à la déesse Athéna.' },
      { id: 'q-6h17-3', question: 'Lequel de ces savants grecs est célèbre en médecine (« serment d’… ») ?', options: ['Hippocrate', 'Euclide', 'Homère'], correctIndex: 0, explanation: 'Hippocrate est considéré comme le père de la médecine grecque.' },
      { id: 'q-6h17-4', question: 'Qui est l’auteur grec de l’Iliade et de l’Odyssée ?', options: ['Homère', 'Socrate', 'Ramsès'], correctIndex: 0, explanation: 'Homère est le célèbre poète épique grec.' }
    ],
    exercises: [
      { id: 'ex-6h17-1', title: 'Exercice 1 — Héritage scientifique', statement: 'Cite deux mathématiciens grecs célèbres dont tu étudies ou étudieras les théorèmes au collège.', solution: 'Thalès de Milet et Pythagore de Samos (ainsi qu’Euclide).' },
      { id: 'ex-6h17-2', title: 'Exercice 2 — Jeux olympiques', statement: 'Pourquoi proclamait-on une « trêve sacrée » avant les Jeux olympiques antiques ?', solution: 'Pour permettre aux athlètes et spectateurs de toutes les cités de voyager en paix jusqu’à Olympie.' },
      { id: 'ex-6h17-3', title: 'Exercice 3 — Architecture', statement: 'Comment s’appelle le célèbre temple situé sur l’Acropole d’Athènes ?', solution: 'Le Parthénon.' },
      { id: 'ex-6h17-4', title: 'Exercice 4 — Des mots grecs dans la vie de tous les jours', statement: 'Le mot « démocratie » vient du grec : demos (le peuple) et kratos (le pouvoir). Le Sénégal est une République démocratique, où le Président est élu par les citoyens.\n1) Que signifie « démocratie » ?\n2) À Athènes, seuls les citoyens (hommes libres athéniens) votent. Au Sénégal, qui peut voter ?\n3) Cite deux mots du vocabulaire de l’école d’origine grecque : géométrie, théâtre, philosophie, mathématiques.', solution: '1) Le pouvoir du peuple.\n2) Tous les citoyens sénégalais en âge de voter, femmes comme hommes, alors qu’à Athènes les femmes, les esclaves et les étrangers n’avaient pas le droit de vote.\n3) Par exemple : géométrie, mathématiques, philosophie ou théâtre : ces quatre mots viennent du grec.' }
    ],
    memo: ['Héritage grec : Olympe (polythéisme), Jeux olympiques, théâtre, philosophie, sciences (Thalès, Pythagore, Hippocrate).'],
    lexicon: [{ term: 'Philosophie', def: '« Amour de la sagesse » : réflexion par la raison sur le monde, la vérité et la morale.' }]
  },

  {
    id: '6eme-hist-18-rome-empire',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Les civilisations antiques de l’Europe',
    chapter: 'Partie 4 · Leçon 18',
    title: 'Rome, de la cité à l’Empire',
    description: 'Fondation légendaire (753 av. J.-C.), Royauté, République, conquêtes en Méditerranée, Jules César et Auguste (Empire).',
    duration: '1 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'rome'],
    objectives: [
      'Connaître les trois régimes politiques successifs de Rome : Royauté, République, Empire.',
      'Comprendre l’expansion de Rome autour de la mer Méditerranée (« Mare Nostrum »).',
      'Retenir les figures de Jules César et d’Auguste (premier empereur en 27 av. J.-C.).'
    ],
    prerequisites: ['Connaître les guerres puniques contre Carthage (Leçon 11).'],
    sections: [
      {
        id: 'sec-6h18-rome',
        title: '1. De la petite cité du Tibre à l’Empire méditerranéen',
        paragraphs: [
          'Selon la légende, Rome est fondée en 753 av. J.-C. par Romulus sur les bords du Tibre, en Italie. D’abord gouvernée par des rois (Royauté), Rome devient une République en 509 av. J.-C. : le pouvoir est exercé par le Sénat et des magistrats élus (les consuls).',
          'Grâce à ses légions disciplinées, Rome conquiert toute l’Italie, bat Carthage et domine tout le bassin méditerranéen. Après les guerres civiles et l’assassinat de Jules César, son fils adoptif Auguste devient le premier empereur en 27 av. J.-C. : c’est le début de l’Empire romain.'
        ]
      },
      {
        id: 'sec-6h18-institutions',
        title: '2. L’organisation politique : de la République à l’Empire',
        paragraphs: [
          'Sous la République (509–27 av. J.-C.), les citoyens élisent des magistrats (dont deux consuls qui dirigent l’armée pour un an), mais le Sénat détient le véritable pouvoir politique et financier.',
          'Sous l’Empire, Auguste et ses successeurs concentrent tous les pouvoirs (commandement suprême des armées, lois, justice, religion), tout en conservant les apparences des anciennes institutions républicaines.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Jules César a été dictateur à vie sous la fin de la République, mais il n’a jamais porté le titre d’empereur : le premier empereur romain est Auguste en 27 av. J.-C. !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h18-1', question: 'En quelle année place-t-on traditionnellement la fondation de Rome ?', options: ['753 av. J.-C.', '146 av. J.-C.', '476 ap. J.-C.'], correctIndex: 0, explanation: '753 av. J.-C. est la date traditionnelle (légende de Romulus et Rémus).' },
      { id: 'q-6h18-2', question: 'Qui est le premier empereur romain (en 27 av. J.-C.) ?', options: ['Auguste', 'Jules César', 'Hannibal'], correctIndex: 0, explanation: 'Octave reçoit le titre d’Auguste et fonde le principat / Empire en 27 av. J.-C.' },
      { id: 'q-6h18-3', question: 'Sous la République romaine, quelle assemblée jouait un rôle majeur ?', options: ['Le Sénat', 'Le Pharaon', 'L’Olympe'], correctIndex: 0, explanation: 'Le Sénat dirigeait la politique et les finances de la République.' },
      { id: 'q-6h18-4', question: 'Pourquoi les Romains appelaient-ils la Méditerranée « Mare Nostrum » ?', options: ['Parce qu’ils contrôlaient toutes ses côtes (« Notre mer »)', 'Parce qu’elle était gelée', 'Parce qu’ils n’avaient pas de bateaux'], correctIndex: 0, explanation: '« Mare Nostrum » signifie « Notre mer » en latin.' }
    ],
    exercises: [
      { id: 'ex-6h18-1', title: 'Exercice 1 — Régimes politiques', statement: 'Range dans l’ordre chronologique les trois régimes de Rome : Empire, Royauté, République.', solution: '1) Royauté → 2) République → 3) Empire.' },
      { id: 'ex-6h18-2', title: 'Exercice 2 — Armée romaine', statement: 'Comment s’appelait l’unité de base de l’armée romaine ?', solution: 'La légion (composée de légionnaires).' },
      { id: 'ex-6h18-3', title: 'Exercice 3 — Conquêtes', statement: 'Cite deux continents sur lesquels s’étendait l’Empire romain.', solution: 'L’Europe, l’Afrique (Afrique du Nord, Égypte) et l’Asie (Proche-Orient).' },
      { id: 'ex-6h18-4', title: 'Exercice 4 — République de Rome, République du Sénégal', statement: 'Rome est une République de 509 à 27 av. J.-C. : le pouvoir est exercé par le Sénat et par des consuls élus pour un an. Le Sénégal est aussi une République : le Président de la République est élu pour un mandat de 5 ans.\n1) Calcule la durée de la République romaine.\n2) Donne une ressemblance et une différence entre les consuls romains et le Président sénégalais.\n3) En 27 av. J.-C., quel régime remplace la République ? Qui est le premier à gouverner ainsi ?', solution: '1) 509 − 27 = 482 ans.\n2) Ressemblance : ils sont tous deux élus. Différence : les consuls sont deux et élus pour un an seulement, alors que le Président est une seule personne élue pour 5 ans par le peuple.\n3) L’Empire remplace la République ; Auguste est le premier empereur.' }
    ],
    memo: ['Rome : Royauté (753 av. J.-C.) → République (509 av. J.-C.) → Empire (Auguste, 27 av. J.-C.).'],
    lexicon: [{ term: 'République', def: 'Régime politique sans roi où les dirigeants sont élus pour une durée limitée.' }]
  },

  {
    id: '6eme-hist-19-civilisation-romaine',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Les civilisations antiques de l’Europe',
    chapter: 'Partie 4 · Leçon 19',
    title: 'La civilisation romaine et son évolution',
    description: 'Pax Romana, romanisation (langue latine, droit romain, cités, routes, aqueducs, amphithéâtres) et citoyenneté.',
    duration: '1 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'rome'],
    objectives: [
      'Expliquer ce qu’est la « Pax Romana » (paix romaine) et la romanisation des provinces (dont l’Afrique romaine).',
      'Connaître l’héritage architectural et juridique de Rome (routes pavées, aqueducs, thermes, amphithéâtres, droit romain, langue latine).'
    ],
    prerequisites: ['Connaître l’Empire romain (Leçon 18).'],
    sections: [
      {
        id: 'sec-6h19-civ',
        title: '1. La paix romaine et l’héritage de Rome',
        paragraphs: [
          'Pendant deux siècles (Ier et IIe siècles ap. J.-C.), l’Empire connaît la « Pax Romana » : la paix intérieure favorise le commerce sur un immense réseau de routes pavées (« tous les chemins mènent à Rome »).',
          'Les provinces — notamment en Afrique du Nord (Volubilis, Timgad, El Jem) — adoptent peu à peu la langue latine, le droit romain et le mode de vie urbain (forum, thermes, aqueducs apportant l’eau, amphithéâtres). C’est la romanisation.'
        ]
      },
      {
        id: 'sec-6h19-citoyennete',
        title: '2. Citoyenneté romaine et vie dans les provinces africaines',
        paragraphs: [
          'En 212 ap. J.-C., l’édit de Caracalla accorde la citoyenneté romaine à tous les hommes libres de l’Empire, renforçant l’unité juridique et politique autour du droit romain.',
          'En Afrique du Nord romaine, de grandes cités comme Carthage reconstruite, Leptis Magna ou Timgad prospèrent grâce au blé et à l’huile d’olive, et donnent à Rome des écrivains, des juristes et même un empereur (Septime Sévère).'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'La romanisation ne supprime pas toutes les cultures locales : les populations d’Afrique du Nord adoptent le latin et les monuments romains tout en conservant souvent leurs langues et traditions locales.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h19-1', question: 'À quoi servait un aqueduc romain ?', options: ['À acheminer l’eau potable vers les villes', 'À organiser des courses de chars', 'À stocker du blé'], correctIndex: 0, explanation: 'Les aqueducs transportaient l’eau sur de longues distances jusqu’aux fontaines et thermes.' },
      { id: 'q-6h19-2', question: 'Quelle langue parlée à Rome a donné naissance au français, à l’espagnol et à l’italien ?', options: ['Le latin', 'Le grec', 'L’arabe'], correctIndex: 0, explanation: 'Le latin est la langue mère des langues romanes (dont le français).' },
      { id: 'q-6h19-3', question: 'Que désigne la « Pax Romana » ?', options: ['Une longue période de paix et de prospérité dans l’Empire romain', 'Une guerre contre Carthage', 'Un temple grec'], correctIndex: 0, explanation: 'Pax Romana = paix romaine (Ier–IIe siècles ap. J.-C.).' },
      { id: 'q-6h19-4', question: 'Quel édifice romain servait aux spectacles (gladiateurs) ?', options: ['L’amphithéâtre (ex. Colisée)', 'La ziggourat', 'Le mastaba'], correctIndex: 0, explanation: 'Les amphithéâtres accueillaient de grands spectacles publics.' }
    ],
    exercises: [
      { id: 'ex-6h19-1', title: 'Exercice 1 — Romanisation', statement: 'Cite 3 monuments typiques d’une ville romaine.', solution: 'Le forum (place publique), les thermes (bains), l’amphithéâtre, le théâtre ou l’aqueduc.' },
      { id: 'ex-6h19-2', title: 'Exercice 2 — Rôle des routes', statement: 'Pourquoi les Romains ont-ils construit autant de routes pavées ?', solution: 'Pour déplacer rapidement les légions et faciliter les échanges commerciaux entre Rome et les provinces.' },
      { id: 'ex-6h19-3', title: 'Exercice 3 — Droit romain', statement: 'Qu’est-ce qui montre que l’Empire s’est unifié juridiquement en 212 ap. J.-C. ?', solution: 'L’édit de Caracalla accorde la citoyenneté romaine à tous les hommes libres de l’Empire.' },
      { id: 'ex-6h19-4', title: 'Exercice 4 — Routes romaines et routes du Sénégal', statement: 'Les armées romaines marchent sur de grandes routes pavées. Une légion avance de 25 km par jour (valeur choisie pour l’exercice). La route entre Dakar et Thiès mesure environ 70 km (valeur arrondie).\n1) Combien de jours faut-il à une légion pour parcourir 70 km ? Arrondis au jour supérieur.\n2) Un car roule à 70 km/h. Combien de temps met-il pour faire ce même trajet ?\n3) Cite deux rôles des routes dans l’Empire romain.', solution: '1) 70 ÷ 25 = 2,8 : il faut 3 jours (arrondi au jour supérieur).\n2) 70 ÷ 70 = 1 heure.\n3) Les routes permettent de déplacer rapidement les armées et de faire circuler les marchandises ; elles aident aussi à unifier l’Empire et à diffuser la langue latine.' }
    ],
    memo: ['Romanisation : latin + droit romain + routes + villes (forum, thermes, aqueduc, amphithéâtre).'],
    lexicon: [{ term: 'Romanisation', def: 'Adoption progressive du mode de vie, de la langue latine et des lois romaines par les peuples de l’Empire.' }]
  },

  {
    id: '6eme-hist-20-christianisme',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Les civilisations antiques de l’Europe',
    chapter: 'Partie 4 · Leçon 20',
    title: 'Le christianisme et son expansion dans le monde romain',
    description: 'Naissance du christianisme en Palestine, message de Jésus, persécutions, édit de Milan (313) sous Constantin et religion officielle (392).',
    duration: '1 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'christianisme'],
    objectives: [
      'Situer la naissance du christianisme au Ier siècle en Palestine romaine.',
      'Expliquer comment le christianisme s’est diffusé dans l’Empire romain (malgré les persécutions).',
      'Retenir deux dates clés : 313 (édit de Milan de Constantin) et 392 (religion officielle sous Théodose).'
    ],
    prerequisites: ['Connaître le monothéisme et l’Empire romain (Leçons 14 et 18).'],
    sections: [
      {
        id: 'sec-6h20-chr',
        title: '1. D’une religion persécutée à la religion officielle de l’Empire',
        paragraphs: [
          'Né en Palestine au Ier siècle autour de l’enseignement de Jésus de Nazareth, le christianisme est une religion monothéiste prêchant l’amour du prochain et le salut. Les apôtres (comme Pierre et Paul) le diffusent le long des routes et ports de l’Empire romain.',
          'Refusant d’adorer l’empereur comme un dieu, les premiers chrétiens sont parfois persécutés. Mais en 313, l’empereur Constantin autorise le christianisme (édit de Milan). En 392, Théodose en fait la religion officielle de l’Empire romain.'
        ]
      },
      {
        id: 'sec-6h20-eglise',
        title: '2. Organisation des communautés et rôle de l’Afrique romaine',
        paragraphs: [
          'Les communautés chrétiennes s’organisent dans les villes autour d’un évêque et se réunissent dans des basiliques pour lire les Évangiles (Nouveau Testament). En Afrique du Nord, des penseurs majeurs comme saint Augustin, évêque d’Hippone, marquent durablement la pensée chrétienne.',
          'À partir du IVe siècle, l’Église joue un rôle central dans la société et la culture de tout le monde méditerranéen.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Ne confonds pas l’édit de Milan en 313 (qui autorise la liberté de culte) et la décision de Théodose en 392 (qui fait du christianisme la seule religion officielle).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h20-1', question: 'Que décide l’édit de Milan en 313 sous Constantin ?', options: ['La liberté de culte pour les chrétiens', 'La destruction de Rome', 'La fondation de Carthage'], correctIndex: 0, explanation: 'L’édit de Milan (313) met fin aux persécutions et autorise le christianisme.' },
      { id: 'q-6h20-2', question: 'Pourquoi les empereurs romains ont-ils d’abord persécuté les chrétiens ?', options: ['Les chrétiens refusaient le culte impérial (adorer l’empereur comme un dieu)', 'Ils ne parlaient pas latin', 'Ils ne payaient pas d’eau'], correctIndex: 0, explanation: 'Monothéistes, les chrétiens refusaient de rendre un culte aux dieux romains et à l’empereur.' },
      { id: 'q-6h20-3', question: 'En quelle année le christianisme devient-il la seule religion officielle de l’Empire ?', options: ['392 (sous Théodose)', '753 av. J.-C.', '146 av. J.-C.'], correctIndex: 0, explanation: 'Théodose interdit les cultes païens et impose le christianisme en 392.' },
      { id: 'q-6h20-4', question: 'Comment le christianisme s’est-il propagé rapidement dans l’Empire ?', options: ['Grâce aux routes romaines et aux échanges maritimes en Méditerranée', 'Par radio', 'Uniquement en forêt'], correctIndex: 0, explanation: 'Les apôtres ont emprunté les voies de communication de l’Empire.' }
    ],
    exercises: [
      { id: 'ex-6h20-1', title: 'Exercice 1 — Dates clés', statement: 'Associe chaque date à son événement : Ier siècle ; 313 ; 392.', solution: 'Ier siècle : naissance du christianisme ; 313 : édit de Milan (liberté de culte) ; 392 : religion officielle de l’Empire.' },
      { id: 'ex-6h20-2', title: 'Exercice 2 — Rôle d’Augustin', statement: 'Savais-tu qu’un des plus grands penseurs chrétiens de l’Antiquité était africain (saint Augustin, évêque d’Hippone en actuelle Algérie) ? Que montre cet exemple ?', solution: 'Il montre que l’Afrique du Nord romaine a joué un rôle majeur dans l’histoire du christianisme antique.' },
      { id: 'ex-6h20-3', title: 'Exercice 3 — Synthèse', statement: 'Résume en 2 phrases le changement de statut des chrétiens entre le Ier et le IVe siècle.', solution: 'D’abord minoritaires et parfois persécutés, les chrétiens obtiennent la liberté de culte en 313 (édit de Milan), puis leur religion devient officielle en 392.' },
      { id: 'ex-6h20-4', title: 'Exercice 4 — Dates du christianisme et vivre-ensemble', statement: 'En 313, l’édit de Milan autorise le christianisme ; en 392, Théodose en fait la religion officielle de l’Empire romain. Au Sénégal, des musulmans participent chaque année au pèlerinage marial de Popenguine, organisé par l’Église catholique.\n1) Calcule le temps écoulé entre 313 et 392.\n2) Quelle est la différence entre « autoriser » une religion et en faire la religion « officielle » ?\n3) Que montre l’exemple de Popenguine sur le vivre-ensemble au Sénégal ?', solution: '1) 392 − 313 = 79 ans.\n2) Autoriser, c’est laisser les croyants pratiquer librement ; religion officielle, c’est que l’État la reconnaît comme sa religion.\n3) Des croyants de religions différentes peuvent se respecter, se rencontrer et même participer ensemble à une fête religieuse, ce qui illustre la tolérance et le dialogue.' }
    ],
    memo: ['Naissance Ier s. → Persécutions → 313 Édit de Milan (Constantin) → 392 Religion officielle (Théodose).'],
    lexicon: [{ term: 'Persécution', def: 'Poursuites et mauvais traitements infligés à un groupe en raison de ses croyances.' }]
  },

  {
    id: '6eme-hist-21-grandes-invasions',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Les civilisations antiques de l’Europe',
    chapter: 'Partie 4 · Leçon 21',
    title: 'Conclusion : les grandes invasions en Europe et en Afrique',
    description: 'Partage de l’Empire romain (395), peuples germaniques et Vandales en Afrique du Nord, chute de Rome en 476 et fin de l’Antiquité.',
    duration: '1 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'antiquite'],
    objectives: [
      'Comprendre l’affaiblissement de l’Empire romain et son partage en deux en 395 (Occident et Orient).',
      'Connaître l’arrivée des peuples germaniques (Wisigoths, Francs, Vandales qui traversent jusqu’en Afrique du Nord).',
      'Retenir l’année 476 ap. J.-C. comme date de la chute de l’Empire romain d’Occident et de la fin de l’Antiquité.'
    ],
    prerequisites: ['Connaître l’Empire romain (Leçons 18 à 20).'],
    sections: [
      {
        id: 'sec-6h21-fin',
        title: '1. De la division de l’Empire à la chute de 476',
        diagram: 'historyTimeline',
        paragraphs: [
          'En 395, l’immense Empire romain est divisé en deux : l’Empire romain d’Occident (capitale Rome/Ravenne) et l’Empire romain d’Orient (capitale Constantinople, qui survivra encore mille ans).',
          'Affaibli par des crises politiques et économiques, l’Empire d’Occident subit les migrations et invasions de peuples venus de l’Est (Wisigoths, Francs, Huns, Vandales). Les Vandales traversent même la Méditerranée et fondent un royaume en Afrique du Nord (Carthage). En 476 ap. J.-C., le dernier empereur d’Occident est déposé : cette date marque la fin de l’Antiquité et le début du Moyen Âge.'
        ]
      },
      {
        id: 'sec-6h21-bilan',
        title: '2. Bilan : un monde méditerranéen transformé',
        paragraphs: [
          'Si Rome perd son autorité politique en Occident au profit de royaumes germaniques (Francs en Gaule, Wisigoths en Espagne, Vandales en Afrique du Nord), l’héritage romain ne disparaît pas : le latin évolue vers nos langues modernes et le christianisme reste solidement implanté.',
          'De son côté, l’Empire romain d’Orient (Empire byzantin) conserve sa capitale Constantinople jusqu’en 1453.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'En 476, ce n’est PAS tout l’Empire romain qui disparaît : seul l’Empire d’Occident s’effondre, tandis que l’Empire romain d’Orient survit encore près de 1 000 ans.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h21-1', question: 'Quelle date marque la chute de l’Empire romain d’Occident et la fin de l’Antiquité ?', options: ['476 ap. J.-C.', '753 av. J.-C.', '313 ap. J.-C.'], correctIndex: 0, explanation: 'En 476, le dernier empereur romain d’Occident est renversé.' },
      { id: 'q-6h21-2', question: 'Quel peuple germanique s’installe en Afrique du Nord au Ve siècle ?', options: ['Les Vandales', 'Les Pharaons', 'Les Sumériens'], correctIndex: 0, explanation: 'Les Vandales traversent l’Espagne et s’emparent de Carthage en Afrique du Nord.' },
      { id: 'q-6h21-3', question: 'En 395, l’Empire romain est partagé entre :', options: ['Occident et Orient', 'Nord et Sud uniquement', 'Rome et Babylone'], correctIndex: 0, explanation: 'L’Empire d’Orient (Byzantin) dure jusqu’en 1453, tandis que l’Occident tombe en 476.' },
      { id: 'q-6h21-4', question: 'Quelle grande période historique commence après 476 ?', options: ['Le Moyen Âge', 'La Préhistoire', 'Le Néolithique'], correctIndex: 0, explanation: '476 marque le passage de l’Antiquité au Moyen Âge.' }
    ],
    exercises: [
      { id: 'ex-6h21-1', title: 'Exercice 1 — Frise finale de 6ème', statement: 'Place ces deux dates charnières qui encadrent l’Antiquité : v. 3 000 av. J.-C. (écriture) et 476 ap. J.-C. (chute de Rome).', solution: 'Préhistoire → (v. 3 000 av. J.-C.) → Antiquité → (476 ap. J.-C.) → Moyen Âge.' },
      { id: 'ex-6h21-2', title: 'Exercice 2 — Orient vs Occident', statement: 'Les deux parties de l’Empire romain tombent-elles en même temps en 476 ?', solution: 'Non : seul l’Empire romain d’Occident disparaît en 476 ; l’Empire d’Orient (Byzance) continue d’exister.' },
      { id: 'ex-6h21-3', title: 'Exercice 3 — Afrique du Nord', statement: 'Pourquoi l’Afrique du Nord est-elle touchée par les grandes invasions ?', solution: 'Parce qu’elle était une province riche (grenier à blé de Rome) facilement accessible depuis l’Espagne par les Vandales.' },
      { id: 'ex-6h21-4', title: 'Exercice 4 — De la chute de Rome à l’indépendance du Sénégal', statement: 'Place sur une frise chronologique ces dates : 395 (partage de l’Empire romain), 476 (fin de l’Empire romain d’Occident), 1960 (indépendance du Sénégal).\n1) Calcule le temps entre 395 et 476.\n2) Calcule le temps entre 476 et 1960.\n3) Pourquoi 476 marque-t-elle la fin de l’Antiquité ?', solution: '1) 476 − 395 = 81 ans.\n2) 1960 − 476 = 1 484 ans.\n3) En 476, le dernier empereur d’Occident est déposé : l’Empire romain d’Occident disparaît, ce qui met fin à l’Antiquité et ouvre le Moyen Âge.' }
    ],
    memo: ['395 : partage Occident / Orient.', '476 ap. J.-C. : chute de Rome (Occident) = fin de l’Antiquité, début du Moyen Âge.'],
    lexicon: [{ term: 'Antiquité', def: 'Grande période historique allant de l’invention de l’écriture (v. 3 000 av. J.-C.) à 476 ap. J.-C.' }]
  },

  {
    id: '6eme-hist-22-expose-methodologie',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Les civilisations antiques de l’Europe',
    chapter: 'Partie 4 · Leçon 22 (Activité complémentaire)',
    title: 'Exposé sur des thèmes choisis (activité complémentaire)',
    description: 'Méthode complète pour préparer, illustrer et présenter un exposé d’histoire devant sa classe en 6ème.',
    duration: '1 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'histoire', 'methode', 'activite'],
    objectives: [
      'Choisir un thème précis de 6ème et rassembler des informations fiables.',
      'Construire un plan clair (introduction, 2 ou 3 parties, conclusion) avec un support visuel (carte, frise, images).',
      'Présenter son exposé à l’oral avec clarté sans lire mot à mot ses notes.'
    ],
    prerequisites: ['Connaître les grandes civilisations vues dans l’année (Leçons 1 à 21).'],
    sections: [
      {
        id: 'sec-6h22-exp',
        title: '1. Préparer et réussir son exposé oral',
        paragraphs: [
          'En fin d’année de 6ème, l’exposé permet de réinvestir tout ce que tu as appris (par exemple sur les mégalithes du Sénégal, les pyramides d’Égypte, Méroé, Carthage ou les Jeux olympiques).'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Les 4 étapes d’un exposé réussi',
            body: '1) Chercher : lire son manuel, un livre du CDI ou des fiches fiables et noter ses sources.\n2) Organiser : faire un plan court (Introduction → 2 ou 3 idées → Conclusion).\n3) Illustrer : préparer une grande carte, une frise chronologique ou 2 images légendées.\n4) Présenter à l’oral : parler fort et calmement, regarder ses camarades et expliquer les mots difficiles.'
          }
        ]
      },
      {
        id: 'sec-6h22-grille',
        title: '2. Exemple de plan et critères d’évaluation orale',
        paragraphs: [
          'Un bon exposé de 6ème dure environ 5 à 8 minutes et suit un plan clair : une introduction qui présente le sujet et sa localisation (où ? quand ?), deux parties illustrées par des exemples datés, et une conclusion qui résume l’essentiel.',
          'À la fin, on répond calmement aux questions de la classe et on cite les livres ou sites utilisés.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'N’écris pas de longs paragraphes sur ta fiche pour les lire mot à mot tête baissée : note seulement des mots-clés, des dates et des noms propres pour garder le contact avec tes camarades.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6h22-1', question: 'Que faut-il faire pendant un exposé oral devant la classe ?', options: ['Regarder ses camarades et s’appuyer sur des mots-clés', 'Lire sa feuille tête baissée très vite', 'Tourner le dos au public'], correctIndex: 0, explanation: 'Un exposé vivant s’adresse à la classe avec des notes synthétiques.' },
      { id: 'q-6h22-2', question: 'Quel support aide beaucoup le public à comprendre un exposé d’histoire ?', options: ['Une carte et une frise chronologique', 'Une feuille blanche', 'Un calcul sans explication'], correctIndex: 0, explanation: 'Situer dans le temps (frise) et dans l’espace (carte) rend l’exposé clair.' },
      { id: 'q-6h22-3', question: 'Que doit contenir la fin d’un exposé ?', options: ['Une conclusion résumant l’essentiel (et un remerciement)', 'Un nouveau sujet sans rapport', 'Rien du tout'], correctIndex: 0, explanation: 'La conclusion répond à la question posée en introduction.' },
      { id: 'q-6h22-4', question: 'Pourquoi faut-il citer ses sources à la fin d’un travail ?', options: ['Pour prouver le sérieux des informations et respecter les auteurs', 'Pour allonger le texte', 'C’est interdit'], correctIndex: 0, explanation: 'Citer ses sources est une règle de rigueur et d’honnêteté intellectuelle.' }
    ],
    exercises: [
      { id: 'ex-6h22-1', title: 'Exercice 1 — Construire un plan', statement: 'Propose un plan en 2 parties pour un exposé intitulé « Les Jeux olympiques dans la Grèce antique ».', solution: 'Intro : Qu’est-ce que les Jeux olympiques ?\nI. Origine religieuse et déroulement à Olympie.\nII. Les principales épreuves et la trêve sacrée.\nConclusion : Héritage jusqu’aux Jeux modernes.' },
      { id: 'ex-6h22-2', title: 'Exercice 2 — Choisir une illustration', statement: 'Pour un exposé sur « L’Égypte pharaonique », quels deux supports visuels choisirais-tu ?', solution: '1) Une carte du Nil montrant Haute et Basse-Égypte ; 2) Une photo des pyramides de Gizeh ou des hiéroglyphes.' },
      { id: 'ex-6h22-3', title: 'Exercice 3 — Préparer ses fiches', statement: 'Pourquoi vaut-il mieux noter des mots-clés sur sa fiche plutôt que des phrases entières ?', solution: 'Pour éviter de lire mécaniquement et garder le contact visuel avec la classe.' },
      { id: 'ex-6h22-4', title: 'Exercice 4 — Préparer un exposé sur les mégalithes du Sénégal', statement: 'Tu prépares un exposé de 5 à 8 minutes sur les cercles mégalithiques de Sine Ngayène et de Wanar, au Sénégal.\n1) Propose un plan en deux parties avec une introduction et une conclusion.\n2) Cite deux supports visuels à préparer.\n3) Où peux-tu trouver des informations fiables ? Cite deux sources.', solution: '1) Introduction : situer les sites dans le Sine et présenter la question. I. Que sont ces cercles de pierres (monuments funéraires de la protohistoire) ? II. Pourquoi faut-il les protéger (patrimoine mondial) ? Conclusion : ce que ces monuments nous apprennent.\n2) Par exemple une carte du Sénégal avec les sites et deux photos légendées.\n3) Le manuel, un livre du CDI, un musée ou un site officiel du patrimoine.' }
    ],
    memo: ['Exposé réussi = Recherche fiable + Plan clair + Carte/Frise + Oral vivant avec mots-clés.'],
    lexicon: [{ term: 'Exposé', def: 'Présentation orale structurée d’un sujet préparé à l’avance devant un auditoire.' }]
  }
];
