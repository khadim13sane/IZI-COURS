export const LESSONS_2NDE_FRANCAIS_PART2 = [
  {
    id: '2nde-fr-12-poesie-renaissance',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'La poésie à la Renaissance',
    subtitle: 'Marot, l’école lyonnaise (Louise Labé) et la Pléiade (Du Bellay, Ronsard) : sonnet, ode et lyrisme.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre le projet de la Pléiade dans la Défense et illustration de la langue française (1549)',
      'Identifier les thèmes de la poésie renaissante (fuite du temps, carpe diem, nostalgie, amour)',
      'Analyser la structure du sonnet chez Du Bellay et Ronsard'
    ],
    memo: [
      '1549 : Joachim du Bellay publie la Défense et illustration de la langue française (promouvoir le français face au latin).',
      'Thèmes phares : fuite du temps et « Carpe diem » (Cueille le jour chez Ronsard : « Mignonne, allons voir si la rose... »), nostalgie (Du Bellay, Les Regrets).',
      'Formes privilégiées : le sonnet (14 vers) et l’ode.'
    ],
    sections: [
      {
        title: '1. De Marot à la Pléiade : défendre la langue française',
        body: [
          'Au début du XVIe siècle, Clément Marot et les poètes de l’école lyonnaise (Maurice Scève, Louise Labé) renouvellent la poésie amoureuse. En 1549, Joachim du Bellay publie le manifeste de la Pléiade (groupe de sept poètes dont Pierre de Ronsard) : il appelle à écrire en français — et non plus seulement en latin — tout en imitant et en enrichissant les modèles antiques et italiens (Pétrarque).'
        ],
        table: {
          headers: ['Poète', 'Recueil célèbre', 'Thème dominant'],
          rows: [
            ['Joachim du Bellay', 'Les Regrets (1558)', 'Nostalgie du pays natal (« Heureux qui, comme Ulysse... »)'],
            ['Pierre de Ronsard', 'Odes, Sonnets pour Hélène', 'Amour, fuite du temps, Carpe diem'],
            ['Louise Labé', 'Sonnets (1555)', 'Passion amoureuse assumée au féminin']
          ]
        }
      },
      {
        title: '2. Les grands thèmes : Carpe diem et nostalgie',
        body: [
          'Ronsard médite sur la brièveté de la jeunesse et de la beauté (« Quand vous serez bien vieille... ») et invite à profiter du présent (Carpe diem). Du Bellay, exilé à Rome, exprime dans Les Regrets une mélancolie intime et une satire de la cour pontificale.'
        ]
      },
      {
        title: '3. Le sonnet, forme reine du XVIe siècle',
        body: [
          'Importé d’Italie, le sonnet (deux quatrains suivis de deux tercets) devient le cadre idéal de la poésie amoureuse et réflexive grâce à son équilibre et à sa pointe finale (dernier vers).'
        ],
        callout: {
          type: 'info',
          title: 'Mot-clé : Carpe diem',
          text: 'Expression latine d’Horace reprise par Ronsard signifiant « Cueille le jour présent » : puisque le temps passe vite, il faut aimer et vivre pleinement aujourd’hui.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-12-1',
        title: 'Exercice 1 : Le projet de la Pléiade',
        prompt: 'Pourquoi la Défense et illustration de la langue française (1549) est-elle une date majeure ?',
        solution: 'Elle revendique la dignité du français comme langue littéraire et poétique capable d’égaler le latin et le grec.'
      },
      {
        id: 'ex-2nde-fr-12-2',
        title: 'Exercice 2 : Reconnaître le Carpe diem',
        prompt: 'Quel thème retrouve-t-on dans « Cueillez dès aujourd’hui les roses de la vie » (Ronsard) ?',
        solution: 'Le Carpe diem (profiter de la jeunesse et du présent face à la fuite inéluctable du temps).'
      },
      {
        id: 'ex-2nde-fr-12-3',
        title: 'Exercice 3 : Lyrisme chez Du Bellay',
        prompt: 'Quel sentiment anime le sonnet « Heureux qui, comme Ulysse... » ?',
        solution: 'La nostalgie profonde du pays natal (le « petit Liré » en Anjou) préféré aux palais de Rome.'
      }
    ],
    quiz: [
      {
        question: 'Quel groupe de poètes du XVIe siècle rassemble Ronsard et Du Bellay ?',
        options: ['Le Parnasse', 'La Pléiade', 'Le Surréalisme', 'La Négritude'],
        correctIndex: 1,
        explanation: 'La Pléiade réunit sept poètes autour de Ronsard et Du Bellay.'
      },
      {
        question: 'Que signifie l’expression « Carpe diem » ?',
        options: ['Méfie-toi des voyages', 'Cueille le jour présent (profite de l’instant)', 'Écris uniquement en latin', 'Méprise la nature'],
        correctIndex: 1,
        explanation: 'Ronsard invite à cueillir la jeunesse avant qu’elle ne fane comme la rose.'
      },
      {
        question: 'Quelle forme fixe devient emblématique de la poésie amoureuse à la Renaissance ?',
        options: ['Le sonnet', 'Le verset', 'Le calligramme', 'La fable'],
        correctIndex: 0,
        explanation: 'Le sonnet (14 vers) est perfectionné par Marot, Labé, Du Bellay et Ronsard.'
      },
      {
        question: 'Qui est l’auteur du recueil « Les Regrets » ?',
        options: ['Pierre de Ronsard', 'Joachim du Bellay', 'François Rabelais', 'Clément Marot'],
        correctIndex: 1,
        explanation: 'Du Bellay publie Les Regrets en 1558 à son retour de Rome.'
      }
    ],
    lexicon: [
      { term: 'Pléiade', definition: 'Cénacle poétique du XVIe siècle défendant et illustrant la langue française.' },
      { term: 'Carpe diem', definition: 'Thème littéraire invitant à profiter du moment présent face à la fuite du temps.' },
      { term: 'Sonnet', definition: 'Poème à forme fixe de 14 vers (2 quatrains + 2 tercets).' },
      { term: 'Ode', definition: 'Poème lyrique divisé en strophes destinées originellement au chant.' }
    ]
  },
  {
    id: '2nde-fr-13-baroque',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le baroque',
    subtitle: 'Mouvement, métamorphose, illusion théâtrale et virtuosité stylistique (fin XVIe – début XVIIe s.).',
    duration: '1 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Situer l’esthétique baroque (fin XVIe – première moitié du XVIIe siècle)',
      'Identifier ses thèmes privilégiés (inconstance, eau, rêve, théâtre dans le théâtre, mort)',
      'Repérer les procédés baroques (oxymores, hyperboles, énumérations, contraste ombre/lumière)'
    ],
    memo: [
      'Baroque (littéralement « perle irrégulière ») : goût du mouvement, de l’instabilité, de la métamorphose et de l’illusion.',
      'Thèmes : le monde est un théâtre (Corneille, L’Illusion comique), la vie est un songe, tout fuit comme l’eau.',
      'Style : profusion d’images, antithèses, oxymores, hyperboles.'
    ],
    sections: [
      {
        title: '1. Un monde en mouvement et plein d’illusions',
        body: [
          'Né dans une Europe bouleversée par les guerres de religion et les découvertes scientifiques (la Terre n’est plus le centre immobile de l’univers), le baroque exprime le vertige d’un monde instable où rien ne dure. L’apparence est trompeuse : la vie ressemble à un songe ou à une pièce de théâtre.'
        ]
      },
      {
        title: '2. Thèmes et procédés du style baroque',
        body: [
          'Le baroque privilégie l’abondance, l’excès et l’étonnement : métaphores surprenantes, accumulations, oxymores (« obscure clarté »), antithèses marquées et goût du spectaculaire (machines de théâtre, déguisements, théâtre dans le théâtre chez Corneille ou Shakespeare).'
        ],
        table: {
          headers: ['Trait baroque', 'Signification', 'Indices dans les textes'],
          rows: [
            ['Métamorphose & instabilité', 'Rien n’est fixe, tout se transforme', 'Images de l’eau, des nuages, du feu, de la fumée'],
            ['Illusion & théâtre', 'Confusion entre rêve, jeu et réalité', 'Déguisements, miroirs, théâtre dans le théâtre'],
            ['Profusion stylistique', 'Émouvoir et surprendre le lecteur', 'Hyperboles, énumérations, oxymores, registres mêlés']
          ]
        }
      },
      {
        title: '3. Du baroque au classicisme',
        body: [
          'À partir des années 1660, la France réagit contre les excès du baroque en recherchant l’ordre, la mesure et la clarté : c’est le classicisme.'
        ],
        callout: {
          type: 'info',
          title: 'Œuvre phare : L’Illusion comique (1636)',
          text: 'Dans cette pièce de Pierre Corneille, un magicien montre à un père les aventures de son fils... avant de révéler que ce fils est devenu comédien et jouait une pièce !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-13-1',
        title: 'Exercice 1 : Reconnaître les thèmes baroques',
        prompt: 'Quels thèmes baroques apparaissent dans : « L’homme n’est qu’une ombre qui passe sur les eaux mouvantes d’un rêve. » ?',
        solution: 'L’instabilité/fuite de l’existence (l’eau mouvante), l’illusion (ombre, rêve) et la brièveté de la vie.'
      },
      {
        id: 'ex-2nde-fr-13-2',
        title: 'Exercice 2 : Procédés baroques',
        prompt: 'Pourquoi l’oxymore et l’hyperbole sont-ils particulièrement appréciés des écrivains baroques ?',
        solution: 'Parce qu’ils créent la surprise, traduisent les contradictions du monde et frappent l’imagination.'
      },
      {
        id: 'ex-2nde-fr-13-3',
        title: 'Exercice 3 : Théâtre dans le théâtre',
        prompt: 'Quel effet produit le procédé du « théâtre dans le théâtre » ?',
        solution: 'Il brouille la frontière entre illusion et réalité et célèbre le pouvoir magique du théâtre.'
      }
    ],
    quiz: [
      {
        question: 'Quel motif naturel symbolise le mieux l’instabilité baroque ?',
        options: ['Le bloc de granit immobile', 'L’eau mouvante, les nuages et la flamme', 'La ligne droite géométrique', 'Le silence absolu'],
        correctIndex: 1,
        explanation: 'L’eau, le vent et le feu incarnent le mouvement perpétuel et la métamorphose.'
      },
      {
        question: 'Quelle pièce de Corneille illustre le théâtre dans le théâtre baroque ?',
        options: ['L’Illusion comique', 'Phèdre', 'L’Avare', 'Candide'],
        correctIndex: 0,
        explanation: 'L’Illusion comique (1636) joue magistralement sur le faux-semblant théâtral.'
      },
      {
        question: 'Quel contraste caractérise l’esthétique baroque ?',
        options: ['La recherche de la symétrie froide', 'Le goût de la démesure, de l’étonnement et des contrastes forts', 'L’interdiction des métaphores', 'Le rejet de toute émotion'],
        correctIndex: 1,
        explanation: 'Le baroque cherche à éblouir et émouvoir par la profusion et le contraste.'
      },
      {
        question: 'Que signifie étymologiquement le mot « baroque » ?',
        options: ['Ligne droite', 'Perle irrégulière', 'Raison pure', 'Tragédie antique'],
        correctIndex: 1,
        explanation: 'Du portugais barroco, désignant une perle de forme irrégulière.'
      }
    ],
    lexicon: [
      { term: 'Baroque', definition: 'Courant artistique et littéraire (fin XVIe-XVIIe s.) valorisant le mouvement, l’illusion et l’excès.' },
      { term: 'Théâtre dans le théâtre', definition: 'Mise en abyme où des personnages assistent eux-mêmes à une représentation.' },
      { term: 'Inconstance', definition: 'Caractère changeant et fragile des choses et des sentiments.' },
      { term: 'Mise en abyme', definition: 'Procédé consistant à insérer une œuvre dans une autre de même nature.' }
    ]
  },
  {
    id: '2nde-fr-14-classicisme',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le classicisme et son esthétique',
    subtitle: 'Plaire et instruire, raison et naturel, règle des trois unités, Molière, Racine, La Fontaine et Boileau.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir les principes de l’esthétique classique (XVIIe siècle : raison, mesure, imitation des Anciens, « plaire et instruire »)',
      'Maîtriser les règles du théâtre classique (vraisemblance, bienséance, trois unités)',
      'Situer les grands auteurs classiques (Molière, Racine, La Fontaine, Boileau, Mme de Lafayette)'
    ],
    memo: [
      'Devise classique : « Plaire et instruire » (docere et placere), sous le contrôle de la raison et du naturel.',
      'Règle des trois unités (Boileau) : 1 lieu, 1 temps (24 h max), 1 action principale.',
      'Vraisemblance (ce qui paraît crédible) + Bienséance (pas de sang ni de grossièreté sur scène).'
    ],
    sections: [
      {
        title: '1. L’idéal classique : raison, ordre et naturel',
        body: [
          'Sous le règne de Louis XIV (années 1660-1680), le classicisme privilégie la clarté, la mesure, la maîtrise des passions et l’imitation des modèles grecs et latins. Boileau résume cette exigence dans son Art poétique : « Ce que l’on conçoit bien s’énonce clairement. »',
          'L’objectif des classiques est à la fois de plaire (toucher ou faire rire) et d’instruire (corriger les mœurs, faire réfléchir sur la nature humaine).'
        ],
        table: {
          headers: ['Règle / Principe', 'Signification précise'],
          rows: [
            ['Unité d’action', 'Une seule intrigue principale, tous les épisodes y convergent'],
            ['Unité de temps', 'L’action se déroule en une seule journée (24 heures au maximum)'],
            ['Unité de lieu', 'Un seul décor (un palais, une salle, une place)'],
            ['Vraisemblance', 'L’histoire doit paraître croyable et logiquement motivée'],
            ['Bienséance', 'Ne pas choquer le public (aucun meurtre ni violence montrés sur scène)']
          ]
        }
      },
      {
        title: '2. Le théâtre classique : Molière et Racine',
        body: [
          'Dans la tragédie (Jean Racine : Phèdre, Andromaque), la règle des trois unités concentre la crise jusqu’à la catastrophe finale, souvent racontée par un messager par souci de bienséance. Dans la comédie (Molière : L’Avare, Tartuffe, Le Malade imaginaire), le rire sert à dénoncer l’hypocrisie, l’avarice ou la vanité (« castigat ridendo mores »).'
        ]
      },
      {
        title: '3. La Fontaine et les moralistes',
        body: [
          'Dans ses Fables, Jean de La Fontaine met en scène des animaux incarnant les travers humains et les injustices de la cour, mêlant récit plaisant et morale lucide.'
        ],
        callout: {
          type: 'tip',
          title: 'Vers mnémotechnique de Boileau',
          text: '« Qu’en un lieu, qu’en un jour, un seul fait accompli / Tienne jusqu’à la fin le théâtre rempli. » (Les trois unités en deux alexandrins !)'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-14-1',
        title: 'Exercice 1 : Les trois unités',
        prompt: 'Pourquoi la règle des trois unités renforce-t-elle l’intensité d’une tragédie comme Phèdre ?',
        solution: 'En enfermant les personnages dans un même lieu, en un seul jour et autour d’un unique conflit, la tension psychologique devient étouffante et inéluctable.'
      },
      {
        id: 'ex-2nde-fr-14-2',
        title: 'Exercice 2 : La bienséance',
        prompt: 'Pourquoi, dans une tragédie classique, la mort du héros est-elle racontée dans un récit plutôt que jouée sous les yeux des spectateurs ?',
        solution: 'Par respect de la règle de bienséance, qui interdit de montrer la violence physique, le sang ou l’indécence sur scène.'
      },
      {
        id: 'ex-2nde-fr-14-3',
        title: 'Exercice 3 : Plaire et instruire',
        prompt: 'Comment Molière applique-t-il la devise « plaire et instruire » ?',
        solution: 'Il divertit le public par le comique de mots, de gestes et de situation (plaire), tout en critiquant des vices sociaux comme l’avarice ou l’hypocrisie (instruire).'
      }
    ],
    quiz: [
      {
        question: 'Quelle est la double ambition des écrivains classiques ?',
        options: ['Choquer et effrayer', 'Plaire et instruire', 'Répéter et ennuyer', 'Supprimer la raison'],
        correctIndex: 1,
        explanation: 'Les classiques veulent à la fois charmer le lecteur/spectateur et l’éclairer moralement.'
      },
      {
        question: 'Quelles sont les trois unités du théâtre classique ?',
        options: ['Lieu, temps, action', 'Prose, vers, chant', 'Début, milieu, chute', 'Auteur, acteur, public'],
        correctIndex: 0,
        explanation: 'Un seul lieu, un seul jour (24 h), une seule action.'
      },
      {
        question: 'Quelle règle interdit de montrer un meurtre sur la scène classique ?',
        options: ['La vraisemblance', 'La bienséance', 'L’unité de lieu', 'La métaphore'],
        correctIndex: 1,
        explanation: 'La bienséance proscrit tout spectacle sanglant ou choquant.'
      },
      {
        question: 'Quel auteur classique est célèbre pour ses Fables animalières à visée morale ?',
        options: ['Jean Racine', 'Jean de La Fontaine', 'Nicolas Boileau', 'Pierre Ronsard'],
        correctIndex: 1,
        explanation: 'La Fontaine utilise l’apologue animalier pour peindre la société.'
      }
    ],
    lexicon: [
      { term: 'Classicisme', definition: 'Courant du XVIIe siècle fondé sur la raison, la mesure, la clarté et l’imitation des Anciens.' },
      { term: 'Bienséance', definition: 'Règle interdisant de choquer le goût et la morale du public sur scène.' },
      { term: 'Vraisemblance', definition: 'Conformité de l’intrigue à ce qui paraît crédible et logique.' },
      { term: 'Apologue', definition: 'Court récit allégorique (fable, conte) porteur d’une leçon morale.' }
    ]
  },
  {
    id: '2nde-fr-15-lumieres-conte',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Les Lumières : repères, roman et conte philosophique',
    subtitle: 'L’esprit critique du XVIIIe siècle : lutte contre les préjugés, tolérance et conte philosophique (Voltaire).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir le mouvement des Lumières (XVIIIe siècle : raison, tolérance, liberté, progrès, Encyclopédie)',
      'Comprendre les caractéristiques du conte philosophique (exemple de Candide ou Zadig de Voltaire)',
      'Analyser l’usage de l’ironie et de l’exotisme pour contourner la censure'
    ],
    memo: [
      'Lumières (XVIIIe s.) : « Ose savoir ! » (Kant), lutte contre l’ignorance, le fanatisme, l’esclavage et l’absolutisme.',
      'L’Encyclopédie (Diderot & d’Alembert) : diffuser tous les savoirs et techniques.',
      'Conte philosophique (Voltaire, Candide 1759) : récit fictif rapide et ironique au service d’une réflexion morale et politique.'
    ],
    sections: [
      {
        title: '1. L’esprit des Lumières au XVIIIe siècle',
        body: [
          'Les philosophes des Lumières (Montesquieu, Voltaire, Rousseau, Diderot) éclairent les esprits par la raison et l’esprit critique contre les « ténèbres » du fanatisme religieux, de l’intolérance, de l’arbitraire royal et de l’esclavage.',
          'Leur grande entreprise collective est L’Encyclopédie (1751-1772), dirigée par Diderot et d’Alembert pour rassembler et diffuser les connaissances scientifiques, techniques et philosophiques.'
        ],
        table: {
          headers: ['Procédé du conte philosophique', 'Effet recherché (Voltaire)'],
          rows: [
            ['Voyages et dépaysement (Eldorado, Surinam)', 'Prendre du recul pour critiquer la société européenne'],
            ['Ironie et antiphrase', 'Ridiculiser la guerre, la torture et les préjugés sans censure'],
            ['Personnages schématiques (Candide, Pangloss)', 'Incarner des idées (naïveté, optimisme aveugle)']
          ]
        }
      },
      {
        title: '2. Le conte philosophique : l’arme de Voltaire',
        body: [
          'Pour toucher un large public et échapper à la censure royale, Voltaire déguise sa philosophie sous la forme de contes pleins d’humour et de rebondissements (Zadig, Micromégas, Candide ou l’Optimisme, 1759).',
          'Dans Candide, le héros naïf parcourt le monde, confronte les théories optimistes de son maître Pangloss (« tout est au mieux dans le meilleur des mondes possibles ») aux horreurs réelles (guerre, Inquisition, esclavage au Surinam avec le « nègre de Surinam »), avant de conclure par la sagesse active : « Il faut cultiver notre jardin. »'
        ]
      },
      {
        title: '3. Le regard critique et le roman épistolaire',
        body: [
          'De même, Montesquieu utilise dans les Lettres persanes (1721) le regard faussement naïf de deux voyageurs persans découvrant Paris pour dévoiler l’absurdité des mœurs et du pouvoir absolu.'
        ],
        callout: {
          type: 'tip',
          title: 'Reconnaître l’ironie voltairienne',
          text: 'Quand Voltaire appelle une guerre sanglante une « boucherie héroïque », l’antiphrase (dire le contraire de ce que l’on pense) révèle l’absurdité et l’horreur du massacre.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-15-1',
        title: 'Exercice 1 : L’épisode du nègre de Surinam',
        prompt: 'Dans Candide, Voltaire fait prononcer à un esclave mutilé : « C’est à ce prix que vous mangez du sucre en Europe. » Quel procédé est utilisé et que dénonce Voltaire ?',
        solution: 'Contraste saisissant entre un plaisir banal (le sucre) et la souffrance humaine qui le produit : Voltaire dénonce avec force l’esclavage colonial.'
      },
      {
        id: 'ex-2nde-fr-15-2',
        title: 'Exercice 2 : « Il faut cultiver notre jardin »',
        prompt: 'Que signifie la célèbre phrase finale de Candide ?',
        solution: 'Elle invite à renoncer aux spéculations métaphysiques stériles pour agir concrètement, travailler solidairement et améliorer le monde à sa mesure.'
      },
      {
        id: 'ex-2nde-fr-15-3',
        title: 'Exercice 3 : Le rôle de l’ironie',
        prompt: 'Pourquoi les philosophes des Lumières recouraient-ils souvent à l’ironie et aux voyages fictifs ?',
        solution: 'Pour faire réfléchir le lecteur par le rire tout en contournant la censure royale et religieuse.'
      }
    ],
    quiz: [
      {
        question: 'Quel ouvrage collectif majeur dirige Diderot (avec d’Alembert) au XVIIIe siècle ?',
        options: ['Les Essais', 'L’Encyclopédie', 'Les Regrets', 'Les Contemplations'],
        correctIndex: 1,
        explanation: 'L’Encyclopédie synthétise les savoirs des Lumières.'
      },
      {
        question: 'Qui a écrit le conte philosophique « Candide » (1759) ?',
        options: ['Jean-Jacques Rousseau', 'Voltaire', 'Montesquieu', 'Rabelais'],
        correctIndex: 1,
        explanation: 'Candide est le chef-d’œuvre ironique de Voltaire.'
      },
      {
        question: 'Quelle figure de style est au cœur de l’ironie voltairienne ?',
        options: ['L’antiphrase', 'L’alexandrin', 'La rime embrassée', 'La didascalie'],
        correctIndex: 0,
        explanation: 'L’antiphrase consiste à dire le contraire de ce que l’on pense pour mieux critiquer.'
      },
      {
        question: 'Quel roman épistolaire de Montesquieu critique la société française à travers le regard d’étrangers ?',
        options: ['Zadig', 'Les Lettres persanes', 'Gargantua', 'Phèdre'],
        correctIndex: 1,
        explanation: 'Les Lettres persanes (1721) utilisent le regard étonné d’Usbek et Rica.'
      }
    ],
    lexicon: [
      { term: 'Lumières', definition: 'Mouvement philosophique du XVIIIe s. fondant le progrès sur la raison, la science et la tolérance.' },
      { term: 'Conte philosophique', definition: 'Récit fictif bref et souvent ironique illustrant une réflexion critique.' },
      { term: 'Antiphrase', definition: 'Procédé consistant à dire le contraire de sa pensée réelle (base de l’ironie).' },
      { term: 'Censure', definition: 'Contrôle préalable des publications par l’autorité politique ou religieuse.' }
    ]
  },
  {
    id: '2nde-fr-16-essai-critique',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'L’essai critique',
    subtitle: 'Montesquieu, Voltaire, Rousseau : liberté, tolérance, séparation des pouvoirs et contrat social.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Connaître les grandes thèses politiques et morales des essais du XVIIIe siècle',
      'Comparer les approches de Montesquieu (séparation des pouvoirs), Voltaire (tolérance) et Rousseau (souveraineté du peuple)',
      'Analyser la structure argumentative d’un extrait d’essai critique'
    ],
    memo: [
      'Montesquieu (De l’esprit des lois, 1748) : séparation des trois pouvoirs (législatif, exécutif, judiciaire) contre le despotisme.',
      'Voltaire (Traité sur la tolérance, 1763) : combat contre le fanatisme judiciaire et religieux (affaire Calas).',
      'Rousseau (Du contrat social, 1762) : la souveraineté appartient au peuple (volonté générale), égalité et liberté.'
    ],
    sections: [
      {
        title: '1. Montesquieu et l’équilibre des pouvoirs',
        body: [
          'Dans De l’esprit des lois (1748), Montesquieu montre que tout pouvoir concentré dans les mêmes mains tend à abuser. Pour garantir la liberté politique, il faut que « le pouvoir arrête le pouvoir » en séparant le législatif (faire les lois), l’exécutif (les appliquer) et le judiciaire (juger). Ce principe fonde toutes les démocraties modernes.'
        ],
        table: {
          headers: ['Philosophe', 'Essai majeur', 'Concept clé'],
          rows: [
            ['Montesquieu', 'De l’esprit des lois (1748)', 'Séparation des 3 pouvoirs (législatif, exécutif, judiciaire)'],
            ['Voltaire', 'Traité sur la tolérance (1763)', 'Liberté de conscience, critique du fanatisme'],
            ['Jean-Jacques Rousseau', 'Du contrat social (1762)', 'Souveraineté populaire, volonté générale, égalité']
          ]
        }
      },
      {
        title: '2. Voltaire et la défense de la tolérance',
        body: [
          'Révolté par l’exécution injuste du protestant Jean Calas à Toulouse, Voltaire publie le Traité sur la tolérance (1763). Il y plaide pour la liberté de conscience et la fraternité universelle (« Tous les hommes sont frères »), rappelant que les différences religieuses ne doivent jamais justifier la persécution.'
        ]
      },
      {
        title: '3. Rousseau : le contrat social et l’égalité',
        body: [
          'Dans le Discours sur l’origine et les fondements de l’inégalité puis Du contrat social (1762), Rousseau critique l’inégalité fondée sur la force ou la richesse et définit l’État légitime : les citoyens obéissent aux lois qu’ils se sont eux-mêmes données par la volonté générale.'
        ],
        callout: {
          type: 'info',
          title: 'De l’essai à la Déclaration de 1789',
          text: 'Les idées de Montesquieu, Voltaire et Rousseau inspirent directement les révolutions américaine (1776), française (1789) et haïtienne (1804).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-16-1',
        title: 'Exercice 1 : Séparation des pouvoirs',
        prompt: 'Pourquoi Montesquieu écrit-il qu’il faut que « le pouvoir arrête le pouvoir » ?',
        solution: 'Parce que si une seule personne ou assemblée fait la loi, l’exécute et juge, la liberté des citoyens disparaît sous l’arbitraire.'
      },
      {
        id: 'ex-2nde-fr-16-2',
        title: 'Exercice 2 : Le pacte chez Rousseau',
        prompt: 'Selon Rousseau, à quelle condition le citoyen reste-t-il libre tout en obéissant à la loi ?',
        solution: 'Lorsqu’il participe lui-même à l’élaboration de la loi qui exprime la volonté générale, égale pour tous.'
      },
      {
        id: 'ex-2nde-fr-16-3',
        title: 'Exercice 3 : Tolérance',
        prompt: 'À l’occasion de quelle affaire judiciaire Voltaire écrit-il son Traité sur la tolérance ?',
        solution: 'L’affaire Calas (1762-1763), où un père protestant fut injustement condamné à mort par fanatisme.'
      }
    ],
    quiz: [
      {
        question: 'Quels sont les trois pouvoirs distingués par Montesquieu ?',
        options: ['Religieux, militaire, économique', 'Législatif, exécutif, judiciaire', 'Royal, féodal, municipal', 'Poétique, narratif, théâtral'],
        correctIndex: 1,
        explanation: 'Faire la loi (législatif), l’appliquer (exécutif), trancher les litiges (judiciaire).'
      },
      {
        question: 'Quel philosophe est l’auteur de « Du contrat social » ?',
        options: ['Voltaire', 'Montesquieu', 'Jean-Jacques Rousseau', 'Diderot'],
        correctIndex: 2,
        explanation: 'Rousseau publie Du contrat social en 1762.'
      },
      {
        question: 'Quel combat mène Voltaire dans son « Traité sur la tolérance » ?',
        options: ['La défense de la liberté de conscience contre le fanatisme', 'Le maintien de l’esclavage', 'La censure des livres', 'La monarchie absolue'],
        correctIndex: 0,
        explanation: 'Voltaire défend la tolérance religieuse et la justice impartiale.'
      },
      {
        question: 'Chez Rousseau, quelle notion désigne l’intérêt commun exprimé par les citoyens souverains ?',
        options: ['La main invisible', 'La volonté générale', 'La bienséance', 'L’oxymore'],
        correctIndex: 1,
        explanation: 'La volonté générale fonde la légitimité de la loi démocratique.'
      }
    ],
    lexicon: [
      { term: 'Séparation des pouvoirs', definition: 'Principe répartissant les fonctions législative, exécutive et judiciaire entre des organes distincts.' },
      { term: 'Tolérance', definition: 'Respect de la liberté de conscience et des convictions d’autrui.' },
      { term: 'Contrat social', definition: 'Pacte par lequel les individus forment un peuple souverain soumis à des lois communes.' },
      { term: 'Despotisme', definition: 'Pouvoir absolu et arbitraire exercé sans limite légale.' }
    ]
  },
  {
    id: '2nde-fr-17-negro-renaissance',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'La Négro-renaissance',
    subtitle: 'Harlem Renaissance (années 1920), fierté identitaire, lutte pour les droits et influence sur les écrivains africains.',
    duration: '1 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Situer la Négro-renaissance (Harlem Renaissance) dans les États-Unis des années 1920',
      'Identifier ses figures majeures (Langston Hughes, Claude McKay, Countee Cullen, W.E.B. Du Bois)',
      'Expliquer comment ce mouvement a inspiré la naissance de la Négritude à Paris'
    ],
    memo: [
      'Harlem Renaissance (New York, années 1920) : éveil culturel, littéraire et musical (jazz, blues) des Afro-Américains.',
      'Auteurs phares : Langston Hughes (« I, Too, Sing America »), Claude McKay (Banjo, « If We Must Die »), W.E.B. Du Bois.',
      'Thèmes : refus du racisme et de la ségrégation, fierté d’être Noir, retour aux racines africaines.'
    ],
    sections: [
      {
        title: '1. Harlem dans les années 1920 : un foyer culturel majeur',
        body: [
          'Après la Première Guerre mondiale, de nombreux Afro-Américains quittent le Sud ségrégationniste pour les villes du Nord, notamment le quartier de Harlem à New York. S’y épanouit un mouvement artistique sans précédent : la Harlem Renaissance (ou Négro-renaissance), portée par le jazz, le blues, la peinture et la littérature.'
        ]
      },
      {
        title: '2. Des écrivains de la dignité et de la révolte',
        body: [
          'Inspirés par les idées de W.E.B. Du Bois (Les Âmes du peuple noir) et du panafricanisme de Marcus Garvey, des poètes et romanciers comme Langston Hughes, Claude McKay et Countee Cullen revendiquent leur pleine citoyenneté américaine tout en célébrant la beauté de la culture noire et le lien spirituel avec l’Afrique.'
        ],
        table: {
          headers: ['Auteur', 'Œuvre représentative', 'Message principal'],
          rows: [
            ['W.E.B. Du Bois', 'Les Âmes du peuple noir (1903)', 'Conscience de la « double identité » et lutte pour l’égalité'],
            ['Claude McKay', 'Banjo (1929), « Si nous devons mourir »', 'Résistance fière contre la violence raciste'],
            ['Langston Hughes', 'The Weary Blues, « Moi aussi, je chante l’Amérique »', 'Rythmes du jazz et fierté populaire afro-américaine']
          ]
        }
      },
      {
        title: '3. Le pont vers Paris et la Négritude',
        body: [
          'Dans les années 1930, les étudiants noirs à Paris (Senghor, Césaire, Damas, les sœurs Nardal) lisent passionnément Langston Hughes et Claude McKay : la Négro-renaissance devient le creuset direct du mouvement de la Négritude.'
        ],
        callout: {
          type: 'info',
          title: 'Le rôle des sœurs Nardal',
          text: 'Les écrivaines martiniquaises Paulette et Jeanne Nardal ont animé à Paris La Revue du Monde Noir (1931), faisant connaître les poètes de Harlem aux futurs fondateurs de la Négritude.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-17-1',
        title: 'Exercice 1 : Pourquoi « Renaissance » ?',
        prompt: 'Expliquez pourquoi on parle de « Négro-renaissance » à Harlem dans les années 1920.',
        solution: 'Parce que les artistes et écrivains afro-américains rompent avec l’image stéréotypée imposée par la société ségrégationniste et affirment fièrement leur créativité, leur culture et leur dignité.'
      },
      {
        id: 'ex-2nde-fr-17-2',
        title: 'Exercice 2 : Musique et poésie',
        prompt: 'Quelle influence musicale marque la poésie de Langston Hughes ?',
        solution: 'Le jazz et le blues, dont il intègre les rythmes, les syncopes et les thèmes populaires dans ses vers.'
      },
      {
        id: 'ex-2nde-fr-17-3',
        title: 'Exercice 3 : Lien avec l’Afrique',
        prompt: 'Comment la Négro-renaissance prépare-t-elle la Négritude ?',
        solution: 'Ses œuvres (notamment Banjo de McKay et les poèmes de Hughes) inspirent directement Senghor, Césaire et Damas à Paris dans leur réhabilitation des valeurs noires.'
      }
    ],
    quiz: [
      {
        question: 'Dans quel quartier de New York naît la Négro-renaissance dans les années 1920 ?',
        options: ['Manhattan Sud', 'Harlem', 'Brooklyn', 'Queens'],
        correctIndex: 1,
        explanation: 'Harlem devient la capitale culturelle noire américaine dans les années 1920.'
      },
      {
        question: 'Quel poète afro-américain intègre le rythme du blues et du jazz dans sa poésie ?',
        options: ['Langston Hughes', 'Voltaire', 'Boileau', 'Ronsard'],
        correctIndex: 0,
        explanation: 'Langston Hughes est la grande voix poétique de la Harlem Renaissance.'
      },
      {
        question: 'Quel roman de Claude McKay (1929) a profondément marqué Senghor et Césaire ?',
        options: ['Banjo', 'Candide', 'Gargantua', 'L’Avare'],
        correctIndex: 0,
        explanation: 'Banjo met en scène des dockers noirs à Marseille et célèbre la solidarité culturelle noire.'
      },
      {
        question: 'Quel mouvement francophone prolonge directement la Négro-renaissance dans les années 1930 ?',
        options: ['Le Classicisme', 'La Négritude', 'Le Baroque', 'La Pléiade'],
        correctIndex: 1,
        explanation: 'La Négritude (Senghor, Césaire, Damas) s’appuie sur l’élan de la Harlem Renaissance.'
      }
    ],
    lexicon: [
      { term: 'Harlem Renaissance', definition: 'Renouveau littéraire, musical et artistique afro-américain des années 1920 à New York.' },
      { term: 'Ségrégation', definition: 'Séparation légale ou de fait imposée aux populations noires (lois Jim Crow).' },
      { term: 'Panafricanisme', definition: 'Mouvement prônant l’unité et la solidarité entre les peuples d’Afrique et de la diaspora.' },
      { term: 'Blues / Jazz', definition: 'Genres musicaux nés de la créativité afro-américaine et liés à la mémoire africaine.' }
    ]
  },
  {
    id: '2nde-fr-18-poesie-negritude',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'La poésie de la Négritude',
    subtitle: 'Senghor, Césaire, Damas : revues fondatrices, combat anticolonial, célébration culturelle et critiques.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Connaître les trois pères fondateurs de la Négritude (Césaire, Senghor, Damas) et les revues fondatrices',
      'Analyser les grands thèmes de cette poésie (révolte contre le colonialisme, réhabilitation de l’Afrique, humanisme)',
      'Comprendre la portée du mouvement et les critiques ultérieures (Wole Soyinka, Frantz Fanon)'
    ],
    memo: [
      'Fondateurs : Aimé Césaire (Martinique), Léopold Sédar Senghor (Sénégal), Léon-Gontran Damas (Guyane).',
      'Revues clés : Légitime Défense (1932), L’Étudiant noir (1935), Présence Africaine (Alioune Diop, 1947).',
      'Œuvres phares : Cahier d’un retour au pays natal (Césaire), Pigments (Damas), Chants d’ombre / Hosties noires (Senghor).'
    ],
    sections: [
      {
        title: '1. Naissance et textes fondateurs de la Négritude',
        body: [
          'Face à l’assimilation coloniale et au mépris raciste, trois étudiants à Paris — Aimé Césaire (qui forge le mot « négritude »), Léopold Sédar Senghor et Léon-Gontran Damas — lancent en 1935 la revue L’Étudiant noir (après Légitime Défense en 1932), puis s’associent à Alioune Diop lors de la création de Présence Africaine (1947).',
          'Chacun apporte sa voix : le cri volcanique et surréaliste de Césaire (Cahier d’un retour au pays natal, 1939), le sarcasme rythmique et révolté de Damas (Pigments, 1937), et le verset musical et serein de Senghor célébrant la culture sérère et les tirailleurs (Chants d’ombre, 1945 ; Hosties noires, 1948), suivi par David Diop (Coups de pilon).'
        ],
        table: {
          headers: ['Auteur', 'Œuvre phare', 'Tonalité dominante'],
          rows: [
            ['Aimé Césaire', 'Cahier d’un retour au pays natal (1939)', 'Cri de révolte, images surréalistes, dignité'],
            ['Léon-Gontran Damas', 'Pigments (1937)', 'Refus de l’assimilation, rythme sec et ironique'],
            ['Léopold Sédar Senghor', 'Chants d’ombre (1945), Hosties noires', 'Verset musical, dialogue des cultures, pardon lucide'],
            ['David Diop', 'Coups de pilon (1956)', 'Poésie militante et anticoloniale ardente']
          ]
        }
      },
      {
        title: '2. Le sens du combat',
        body: [
          'La Négritude est d’abord une arme de libération mentale : refuser d’avoir honte de sa peau et de son histoire, réhabiliter les civilisations africaines (« Rendez-vous du donner et du recevoir » selon Senghor) et revendiquer la justice et l’indépendance.'
        ]
      },
      {
        title: '3. Les débats et critiques du mouvement',
        body: [
          'Après les indépendances, des penseurs (Frantz Fanon, Stanislas Adotevi, Wole Soyinka) ont critiqué certaines formules jugées trop figées ou essentialistes (« Le tigre ne proclame pas sa tigritude, il bondit », écrivait Soyinka) ou appelé à dépasser le passé pour affronter les défis politiques et économiques modernes.'
        ],
        callout: {
          type: 'info',
          title: '« Civilisation de l’Universel »',
          text: 'Pour Senghor, la Négritude n’est jamais un repli sur soi : elle est l’apport original du monde noir à la « Civilisation de l’Universel ».'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-18-1',
        title: 'Exercice 1 : Les trois fondateurs',
        prompt: 'Citez les trois fondateurs de la Négritude, leur origine géographique et une œuvre de chacun.',
        solution: 'Aimé Césaire (Martinique, Cahier d’un retour au pays natal), Léopold Sédar Senghor (Sénégal, Chants d’ombre), Léon-Gontran Damas (Guyane, Pigments).'
      },
      {
        id: 'ex-2nde-fr-18-2',
        title: 'Exercice 2 : Le rôle de Présence Africaine',
        prompt: 'Qui a fondé la revue Présence Africaine en 1947 et quel fut son rôle ?',
        solution: 'Le Sénégalais Alioune Diop ; elle offrit une tribune internationale aux écrivains, historiens et penseurs noirs pour défendre la culture et l’émancipation africaines.'
      },
      {
        id: 'ex-2nde-fr-18-3',
        title: 'Exercice 3 : La critique de Soyinka',
        prompt: 'Que reprochait Wole Soyinka à une certaine forme de Négritude avec sa boutade sur le tigre ?',
        solution: 'Il reprochait le risque de se contenter de proclamer son identité par des discours théoriques au lieu d’agir concrètement et de créer librement.'
      }
    ],
    quiz: [
      {
        question: 'Quel auteur a inventé le mot « négritude » ?',
        options: ['Léopold Sédar Senghor', 'Aimé Césaire', 'David Diop', 'Langston Hughes'],
        correctIndex: 1,
        explanation: 'Aimé Césaire emploie pour la première fois le terme « négritude » dans L’Étudiant noir (1935) puis dans le Cahier.'
      },
      {
        question: 'Quelle revue fondée par Alioune Diop en 1947 devient le carrefour des intellectuels noirs ?',
        options: ['L’Encyclopédie', 'Présence Africaine', 'La Pléiade', 'Les Regrets'],
        correctIndex: 1,
        explanation: 'Présence Africaine est fondée à Paris et Dakar par Alioune Diop.'
      },
      {
        question: 'Quel recueil de Senghor rend hommage aux tirailleurs sénégalais ?',
        options: ['Pigments', 'Hosties noires', 'Coups de pilon', 'Cahier d’un retour au pays natal'],
        correctIndex: 1,
        explanation: 'Hosties noires (1948) célèbre le sacrifice des soldats africains.'
      },
      {
        question: 'Que signifie l’expression senghorienne « le rendez-vous du donner et du recevoir » ?',
        options: ['Le refus de tout contact avec les autres peuples', 'Le dialogue égalitaire où chaque culture apporte sa richesse à l’humanité', 'Une règle du théâtre classique', 'Un traité commercial'],
        correctIndex: 1,
        explanation: 'Senghor conçoit la culture universelle comme un métissage et un échange réciproque.'
      }
    ],
    lexicon: [
      { term: 'Négritude', definition: 'Mouvement littéraire et politique affirmant la valeur des cultures noires face à l’oppression coloniale.' },
      { term: 'Assimilation', definition: 'Politique coloniale visant à effacer les cultures locales au profit du modèle métropolitain.' },
      { term: 'Tigritude', definition: 'Mot ironique de Wole Soyinka critiquant la proclamation théorique de l’identité.' },
      { term: 'Universel', definition: 'Horizons communs à toute l’humanité enrichis par la diversité des cultures.' }
    ]
  },
  {
    id: '2nde-fr-19-le-conte',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le conte',
    subtitle: 'Oralité, formules d’ouverture et de clôture, personnages types et sous-genres du conte.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Identifier la structure rituelle du conte (formules d’ouverture/clôture, schéma quinaire, épreuves)',
      'Distinguer les différents types de contes (merveilleux, fantastique, philosophique, étiologique, satirique)',
      'Valoriser le conte africain écrit et oral (Birago Diop, Bernard Dadié, Charles Perrault)'
    ],
    memo: [
      'Conte traditionnel : ancrage intemporel (« Il était une fois... », « Krik ? Krak ! »), personnages archétypaux (Leuk le lièvre, Bouki l’hyène).',
      'Types : merveilleux (magie naturelle), fantastique (irruption inquiétante de l’étrange), étiologique (explique l’origine d’un phénomène), satirique/moral.',
      'En Afrique : Les Contes d’Amadou Koumba de Birago Diop transposent la veillée orale en français.'
    ],
    sections: [
      {
        title: '1. Codes et structure du conte',
        body: [
          'Né de la tradition orale (veillées autour du griot ou des anciens), le conte s’ouvre par une formule rituelle qui transporte l’auditoire hors du temps réel (« Il était une fois... », ou l’échange « Krik ? — Krak ! », « Lééboon ! — Lipóón ! ») et se clôt par une morale ou une formule de retour à la réalité.',
          'Les personnages y incarnent souvent des traits simples ou symboliques : le faible rusé (Leuk le lièvre) triomphe du fort avide et naïf (Bouki l’hyène).'
        ],
        table: {
          headers: ['Type de conte', 'Caractéristique principale', 'Exemple'],
          rows: [
            ['Merveilleux', 'La magie et les génies sont acceptés sans surprise', 'Cendrillon, contes de fées et de génies'],
            ['Fantastique', 'Hésitation inquiétante entre réel et surnaturel', 'La Vénus d’Ille (Mérimée), Le Horla'],
            ['Étiologique', 'Explique de façon imagée l’origine d’un trait naturel', 'Pourquoi la tortue a une carapace fissurée'],
            ['Satirique / Moral', 'Moque un défaut (avidité, orgueil) avec une leçon', 'Les Contes d’Amadou Koumba (Birago Diop)'],
            ['Philosophique', 'Met en récit une réflexion critique sur la société', 'Candide (Voltaire)']
          ]
        }
      },
      {
        title: '2. Le conte africain : entre oralité et écriture',
        body: [
          'Chez Birago Diop (Les Contes d’Amadou Koumba, 1947) ou Bernard Dadié (Le Pagne noir), le conte mêle proverbes, chants, dialogues animés et sagesse sociale : il éduque les jeunes générations tout en divertissant.'
        ]
      },
      {
        title: '3. Merveilleux vs Fantastique',
        body: [
          'Ne confondez pas : dans le conte merveilleux, un arbre qui parle ou un génie est normal dès le départ ; dans le fantastique, le surnaturel surgit dans un cadre réaliste et provoque peur ou doute.'
        ],
        callout: {
          type: 'info',
          title: 'Fonction sociale du conte',
          text: 'Dans la tradition ouest-africaine, le conte corrige les travers (jalousie, paresse, ingratitude) sans blesser directement quelqu’un, grâce au détour des animaux.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-19-1',
        title: 'Exercice 1 : Identifier le sous-genre',
        prompt: 'Qualifiez ce conte : « Un récit explique pourquoi l’hyène boite et pourquoi le ciel s’est éloigné des hommes qui gaspillaient la nourriture. »',
        solution: 'C’est un conte étiologique (il explique l’origine d’un fait naturel ou d’une coutume) à visée morale.'
      },
      {
        id: 'ex-2nde-fr-19-2',
        title: 'Exercice 2 : Leuk et Bouki',
        prompt: 'Que symbolisent généralement Leuk le lièvre et Bouki l’hyène dans les contes sénégalais ?',
        solution: 'Leuk symbolise l’intelligence, la ruse et l’esprit vif du faible ; Bouki incarne la gloutonnerie, la naïveté et la force brutale bernée.'
      },
      {
        id: 'ex-2nde-fr-19-3',
        title: 'Exercice 3 : Merveilleux ou Fantastique ?',
        prompt: 'Dans un récit réaliste situé à Saint-Louis aujourd’hui, un portrait peint se met soudain à cligner des yeux, semant la terreur chez le narrateur. Merveilleux ou fantastique ?',
        solution: 'Fantastique, car l’événement surnaturel brise un cadre réaliste et crée doute et angoisse.'
      }
    ],
    quiz: [
      {
        question: 'Quel recueil célèbre de Birago Diop transpose les contes oraux wolofs ?',
        options: ['Les Contes d’Amadou Koumba', 'Les Regrets', 'Pigments', 'L’Avare'],
        correctIndex: 0,
        explanation: 'Birago Diop recueille et réécrit les contes transmis par le griot Amadou Koumba.'
      },
      {
        question: 'Comment appelle-t-on un conte qui explique l’origine d’un animal, d’un astre ou d’une coutume ?',
        options: ['Un conte étiologique', 'Un conte fantastique', 'Une tragédie', 'Une ode'],
        correctIndex: 0,
        explanation: 'Étiologique vient du grec aitia (cause, origine).'
      },
      {
        question: 'Dans quel genre le surnaturel provoque-t-il l’hésitation et la peur dans un monde réaliste ?',
        options: ['Le merveilleux', 'Le fantastique', 'La comédie', 'L’épopée'],
        correctIndex: 1,
        explanation: 'Le fantastique repose sur le doute inquiétant face à l’inexplicable.'
      },
      {
        question: 'Quel animal incarne la ruse dans les contes sénégalais ?',
        options: ['Bouki l’hyène', 'Leuk le lièvre', 'Le vautour', 'Le crocodile'],
        correctIndex: 1,
        explanation: 'Leuk le lièvre déjoue les pièges par son intelligence.'
      }
    ],
    lexicon: [
      { term: 'Conte étiologique', definition: 'Conte expliquant de manière symbolique l’origine d’un phénomène naturel ou humain.' },
      { term: 'Merveilleux', definition: 'Univers où la magie et les créatures surnaturelles vont de soi.' },
      { term: 'Fantastique', definition: 'Irruption troublante de l’inexplicable dans un cadre quotidien réaliste.' },
      { term: 'Oralité', definition: 'Transmission vivante par la parole, le rythme, les chants et l’interaction avec le public.' }
    ]
  },
  {
    id: '2nde-fr-20-resume-discussion',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le résumé suivi de discussion',
    subtitle: 'Contracter un texte au quart de sa longueur avec fidélité, puis discuter une thèse dans un devoir argumenté.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser les règles strictes du résumé (réduction au 1/4, fidélité, énonciation d’origine, reformulation)',
      'Éviter la paraphrase, les citations et tout commentaire personnel dans le résumé',
      'Rédiger la discussion qui suit (introduction, plan dialectique ou thématique, conclusion)'
    ],
    memo: [
      'Règles d’or du résumé : 1/4 des mots (marge ±10 %), même système d’énonciation (« je » ou « on » de l’auteur), aucun avis personnel !',
      'Interdits du résumé : « L’auteur dit que... », recopier des phrases entières, ajouter des exemples absents du texte.',
      'Discussion : répondre à une question sur une idée du texte en 2 ou 3 parties argumentées (ex. Thèse / Antithèse / Synthèse).'
    ],
    sections: [
      {
        title: '1. La technique du résumé de texte',
        body: [
          'Résumer un texte consiste à le réduire au quart de sa longueur (avec une tolérance de ±10 %) tout en respectant l’ordre des idées, les liens logiques et le point de vue de l’auteur.',
          'Vous devez parler À LA PLACE de l’auteur (si le texte dit « je » ou « nous », gardez « je » ou « nous »), sans jamais écrire « Dans ce texte, l’auteur montre que... ». Reformulez avec concision en supprimant les exemples redondants et les digressions.'
        ],
        table: {
          headers: ['Critère', 'Dans le RÉSUMÉ', 'Dans la DISCUSSION'],
          rows: [
            ['Objectivité / Avis', 'Strictement interdit de donner son avis', 'Donner et argumenter sa position personnelle'],
            ['Énonciation', 'Celle de l’auteur du texte', 'Celle du candidat (neutre : « nous », « on »)'],
            ['Exemples', 'Supprimés (sauf idée clé irremplaçable)', 'Nouveaux exemples précis (littérature, actualité)'],
            ['Longueur', '1/4 du texte (±10 %) + décompte exact indiqué', 'Développement structuré (intro, 2-3 parties, conclu)']
          ]
        }
      },
      {
        title: '2. Compter les mots sans erreur',
        body: [
          'Un mot typographique est une suite de lettres séparée par un blanc ou une apostrophe : « l’école » = 2 mots ; « c’est-à-dire » = 4 mots (ou selon les consignes nationales, comptez chaque unité séparée par apostrophe ou trait d’union). Indiquez toujours le nombre de mots exact à la fin de votre résumé.'
        ]
      },
      {
        title: '3. La discussion',
        body: [
          'La discussion porte sur une thèse du texte (ex. « Pensez-vous, comme l’auteur, que le numérique éloigne les jeunes de la lecture ? »). Bâtissez une introduction (amorce, citation/reformulation du sujet, problématique, plan), un développement en 2 parties équilibrées (I. En quoi cette thèse est fondée ; II. Limites et nuances) et une conclusion.'
        ],
        callout: {
          type: 'warning',
          title: 'Trois fautes éliminatoires en résumé',
          text: '1) Écrire « L’auteur affirme que... » ; 2) Donner son opinion dans le résumé ; 3) Dépasser la marge des ±10 %.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-20-1',
        title: 'Exercice 1 : Calculer la fourchette de mots',
        prompt: 'Un texte compte 400 mots. Combien de mots doit contenir votre résumé (au quart, marge ±10 %) ?',
        solution: 'Quart = 400 / 4 = 100 mots. Marge ±10 % = entre 90 et 110 mots.'
      },
      {
        id: 'ex-2nde-fr-20-2',
        title: 'Exercice 2 : Corriger un début de résumé',
        prompt: 'Corrigez : « Dans cet article, le journaliste explique que nous devons planter des arbres pour sauver le Sahel. »',
        solution: 'Suppression de la formule introductive : « Nous devons reboiser pour protéger le Sahel. »'
      },
      {
        id: 'ex-2nde-fr-20-3',
        title: 'Exercice 3 : Plan de discussion',
        prompt: 'Proposez un plan en deux parties pour discuter : « L’école seule suffit-elle à former un bon citoyen ? »',
        solution: 'I. L’école joue un rôle fondamental dans l’instruction civique et l’esprit critique. II. Toutefois, la famille, la communauté et la culture citoyenne restent tout aussi indispensables.'
      }
    ],
    quiz: [
      {
        question: 'Quelle doit être la longueur d’un résumé pour un texte de 600 mots ?',
        options: ['300 mots', '150 mots (±10 % : 135 à 165)', '60 mots', '250 mots'],
        correctIndex: 1,
        explanation: '600 / 4 = 150 mots, avec une tolérance de ±15 mots.'
      },
      {
        question: 'Que faut-il éviter absolument dans un résumé de texte ?',
        options: ['Les connecteurs logiques', 'L’expression « L’auteur dit que... » et les jugements personnels', 'La reformulation', 'Le respect de l’ordre des idées'],
        correctIndex: 1,
        explanation: 'On résume fidèlement en adoptant l’énonciation directe du texte sans le commenter.'
      },
      {
        question: 'À quoi sert la discussion qui suit le résumé ?',
        options: ['À recopier le résumé en plus long', 'À débattre de façon argumentée d’une thèse tirée du texte', 'À compter les syllabes', 'À faire une fiche de lecture'],
        correctIndex: 1,
        explanation: 'La discussion est une mini-dissertation sur une idée du texte.'
      },
      {
        question: 'Si le texte est écrit à la 1re personne (« Je pense que... »), comment rédigez-vous le résumé ?',
        options: ['À la 3e personne (« Il pense que... »)', 'À la 1re personne (« Je... »), comme l’auteur', 'À l’impératif uniquement', 'Au futur'],
        correctIndex: 1,
        explanation: 'Le résumé conserve le système d’énonciation du texte source.'
      }
    ],
    lexicon: [
      { term: 'Contraction de texte', definition: 'Exercice de résumé réduisant un texte au quart de sa longueur.' },
      { term: 'Fourchette de mots', definition: 'Intervalle autorisé (±10 % autour du quart exact).' },
      { term: 'Plan dialectique', definition: 'Plan de discussion opposant thèse, antithèse/nuance et synthèse.' },
      { term: 'Énonciation', definition: 'Système de pronoms et temps utilisé par celui qui parle dans le texte.' }
    ]
  },
  {
    id: '2nde-fr-21-fiche-de-lecture',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'La fiche de lecture',
    subtitle: 'Identifier l’œuvre et l’auteur, résumer l’intrigue, caractériser les personnages et dégager les thèmes.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Structurer une fiche de lecture complète et exploitable pour les révisions',
      'Présenter la carte d’identité de l’œuvre (auteur, titre, genre, date, contexte)',
      'Dégager l’intrigue, le système des personnages, les thèmes majeurs et un avis argumenté'
    ],
    memo: [
      '5 rubriques clés : 1. Identité de l’œuvre & auteur ; 2. Résumé de l’intrigue ; 3. Personnages ; 4. Thèmes & style ; 5. Bilan / citations.',
      'Ne pas dévoiler uniquement la fin sans expliquer la progression, ni confondre résumé et analyse des thèmes.',
      'Relever 3 à 5 citations exactes (avec numéro de page) pour illustrer vos devoirs futurs.'
    ],
    sections: [
      {
        title: '1. La carte d’identité de l’œuvre',
        body: [
          'Une fiche de lecture efficace commence par les repères bibliographiques précis : titre (souligné à la main, en italique à l’ordinateur), auteur (dates, nationalité, courant littéraire), année de publication, maison d’édition et genre littéraire.'
        ],
        table: {
          headers: ['Rubrique', 'Contenu attendu'],
          rows: [
            ['1. Fiche d’identité', 'Auteur, titre, date, genre, mouvement littéraire, contexte'],
            ['2. Résumé synthétique', 'Grandes étapes de l’action (ou thèse pour un essai) en 10-15 lignes'],
            ['3. Personnages', 'Portrait, rôle et relations entre personnages principaux'],
            ['4. Thèmes & Écriture', 'Idées principales, registres, particularités stylistiques'],
            ['5. Citations & Avis', '3 à 5 citations clés + appréciation critique argumentée']
          ]
        }
      },
      {
        title: '2. Analyser personnages et thèmes',
        body: [
          'Au lieu de lister les personnages sans lien, montrez leurs relations (conflits, amitiés, oppositions générationnelles : par exemple Ramatoulaye face aux traditions et à la modernité dans Une si longue lettre de Mariama Bâ, ou Samba Diallo entre école coranique et école occidentale dans L’Aventure ambiguë).'
        ]
      },
      {
        title: '3. Citations mémorables et jugement critique',
        body: [
          'Terminez toujours par quelques citations marquantes (notées avec leur page) et un avis personnel motivé : qu’est-ce qui fait l’intérêt, l’originalité ou l’actualité de ce livre ?'
        ],
        callout: {
          type: 'tip',
          title: 'Typographie des titres',
          text: 'Soulignez toujours le titre d’un livre entier dans une copie manuscrite (ex. L’Aventure ambiguë) et mettez entre guillemets le titre d’un chapitre ou d’un poème.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-21-1',
        title: 'Exercice 1 : Rédiger une carte d’identité',
        prompt: 'Rédigez la rubrique « Identité » pour L’Aventure ambiguë de Cheikh Hamidou Kane (1961, roman).',
        solution: 'Titre : L’Aventure ambiguë. Auteur : Cheikh Hamidou Kane (écrivain sénégalais, né en 1928). Date : 1961 (éd. Julliard). Genre : roman d’apprentissage / philosophique. Contexte : décolonisation et choc des cultures.'
      },
      {
        id: 'ex-2nde-fr-21-2',
        title: 'Exercice 2 : Caractériser un personnage',
        prompt: 'En 3 lignes, caractérisez le personnage de Samba Diallo (statut, conflit intérieur, évolution).',
        solution: 'Jeune Diallobé issu d’une famille aristocratique et pieuse, partagé entre sa formation spirituelle au Foyer-Ardent et les études philosophiques occidentales à Paris, il incarne le déchirement culturel.'
      },
      {
        id: 'ex-2nde-fr-21-3',
        title: 'Exercice 3 : Formuler un avis argumenté',
        prompt: 'Pourquoi « J’ai aimé ce livre parce qu’il est bien » est-il insuffisant dans une fiche de lecture ?',
        solution: 'Parce qu’un avis critique doit s’appuyer sur des arguments précis (profondeur d’un thème, qualité du style, actualité du message).'
      }
    ],
    quiz: [
      {
        question: 'Comment note-t-on le titre d’un roman dans une copie écrite à la main ?',
        options: ['Entre parenthèses', 'Souligné', 'En majuscules sans rien', 'Sans aucune distinction'],
        correctIndex: 1,
        explanation: 'En copie manuscrite, on souligne les titres d’ouvrages (équivalent de l’italique imprimé).'
      },
      {
        question: 'Quelle rubrique d’une fiche de lecture est la plus utile pour préparer une dissertation ?',
        options: ['Le prix du livre en librairie', 'Les thèmes majeurs illustrés par des citations exactes', 'La couleur de la couverture', 'Le nombre de pages blanches'],
        correctIndex: 1,
        explanation: 'Disposer de thèmes analysés et de citations exactes fournit des exemples solides en dissertation.'
      },
      {
        question: 'Que faut-il préciser à propos des personnages dans une fiche de lecture ?',
        options: ['Uniquement leur prénom', 'Leurs traits physiques/moraux, leur rôle et leurs relations', 'Uniquement leur âge', 'Leur signe astrologique'],
        correctIndex: 1,
        explanation: 'Les personnages prennent sens par leur psychologie et leurs relations dans l’intrigue.'
      },
      {
        question: 'Quel écrivain sénégalais est l’auteur de « L’Aventure ambiguë » (1961) ?',
        options: ['Birago Diop', 'Cheikh Hamidou Kane', 'Sembène Ousmane', 'Léopold Sédar Senghor'],
        correctIndex: 1,
        explanation: 'Cheikh Hamidou Kane publie L’Aventure ambiguë en 1961.'
      }
    ],
    lexicon: [
      { term: 'Fiche de lecture', definition: 'Synthèse structurée d’une œuvre facilitant sa mémorisation et son analyse.' },
      { term: 'Bibliographie', definition: 'Références précises d’un ouvrage (auteur, titre, éditeur, date).' },
      { term: 'Roman d’apprentissage', definition: 'Roman retraçant la formation intellectuelle, morale ou sentimentale d’un jeune héros.' },
      { term: 'Citation', definition: 'Passage exact extrait d’un texte et placé entre guillemets.' }
    ]
  }
];
