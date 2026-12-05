export const LESSONS_1ERE_FRANCAIS_PART1 = [
  {
    id: '1ere-fr-01-roman-recit-nouvelle',
    classId: 'premiere',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le roman, le récit et la nouvelle',
    subtitle: 'Narrateur et focalisations, temps du récit, paroles rapportées et grands courants romanesques.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Analyser avec finesse la voix narrative (statut du narrateur) et les points de vue (focalisations)',
      'Distinguer les trois modes de discours rapporté (direct, indirect, indirect libre) et leurs effets',
      'Situer les grands courants du roman (picaresque, épistolaire, romantique, réaliste, naturaliste, moderne et africain)'
    ],
    memo: [
      'Narrateur hétérodiégétique (extérieur, « il ») vs homodiégétique (personnage, « je »).',
      'Discours indirect libre : conserve les marques d’oralité/émotion (!, ?) sans guillemets ni verbe introducteur.',
      'Courants romanesques : XVIIIe (épistolaire/philosophique), XIXe (romantique, réaliste, naturaliste), XXe (Nouveau Roman, roman négro-africain).'
    ],
    sections: [
      {
        title: '1. Voix, focalisations et paroles des personnages',
        body: [
          'En Première, l’étude du roman approfondit le rôle du narrateur (intérieur ou extérieur à l’histoire), la focalisation (zéro, interne, externe) et l’insertion des paroles : discours direct (authenticité), indirect (intégration syntaxique), et surtout discours indirect libre, cher à Flaubert et Sembène Ousmane, qui fait entendre la pensée intime d’un personnage au cœur même du récit.'
        ],
        table: {
          headers: ['Courant romanesque', 'Siècle & Auteurs', 'Projet esthétique'],
          rows: [
            ['Roman épistolaire / philosophique', 'XVIIIe s. (Montesquieu, Rousseau, Laclos)', 'Échange de lettres, analyse morale et sociale'],
            ['Roman romantique', 'Début XIXe s. (Hugo, Stendhal, Chateaubriand)', 'Passion, héros idéaliste et révolté, lyrisme'],
            ['Roman réaliste & naturaliste', 'XIXe s. (Balzac, Flaubert, Zola, Maupassant)', 'Peinture fidèle de la société et déterminismes'],
            ['Roman négro-africain', 'XXe s. (Camara Laye, Mongo Beti, Kane, Mariama Bâ)', 'Identité, choc colonial, critique postcoloniale']
          ]
        }
      },
      {
        title: '2. Évolution des grands courants du roman',
        body: [
          'Du roman d’apprentissage et du roman épistolaire au XVIIIe siècle jusqu’aux fresques sociales du XIXe siècle (Balzac, Zola) et aux remises en cause du XXe siècle, le roman s’impose comme le genre le plus souple pour explorer l’individu et la société.'
        ],
        callout: {
          type: 'tip',
          title: 'Repérer le discours indirect libre',
          text: 'Phrase typique : « Fatou hésitait sur le quai. Et si le bateau partait sans elle ? » — pas de guillemets, pas de « elle se demanda si », mais l’imparfait + la question directe de la pensée !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-fr-01-1',
        title: 'Exercice 1 : Discours rapporté',
        prompt: 'Passez du discours direct au discours indirect libre : « Moussa soupira : "Vais-je enfin réussir ce concours ?" »',
        solution: '« Moussa soupira. Allait-il enfin réussir ce concours ? »'
      },
      {
        id: 'ex-1ere-fr-01-2',
        title: 'Exercice 2 : Statut du narrateur',
        prompt: 'Qualifiez un narrateur qui raconte à la 3e personne sans participer à l’action.',
        solution: 'Narrateur extérieur (hétérodiégétique).'
      },
      {
        id: 'ex-1ere-fr-01-3',
        title: 'Exercice 3 : Roman épistolaire',
        prompt: 'Citez un roman épistolaire du XVIIIe siècle et un roman épistolaire sénégalais célèbre du XXe siècle.',
        solution: 'XVIIIe s. : Les Lettres persanes (Montesquieu) ou La Nouvelle Héloïse (Rousseau). XXe s. : Une si longue lettre (Mariama Bâ, 1979).'
      }
    ],
    quiz: [
      {
        question: 'Quel type de discours rapporte les pensées d’un personnage à l’imparfait sans guillemets ni subordination ?',
        options: ['Le discours direct', 'Le discours indirect libre', 'Le discours indirect', 'La didascalie'],
        correctIndex: 1,
        explanation: 'Le discours indirect libre mêle la voix du narrateur et les émotions du personnage.'
      },
      {
        question: 'Quel romancier français du XIXe siècle entreprend de peindre toute la société dans « La Comédie humaine » ?',
        options: ['Honoré de Balzac', 'Voltaire', 'Aimé Césaire', 'Racine'],
        correctIndex: 0,
        explanation: 'Balzac (Le Père Goriot, Eugénie Grandet) bâtit la grande fresque réaliste de La Comédie humaine.'
      },
      {
        question: 'Comment qualifie-t-on un narrateur qui participe à l’histoire comme personnage (« je ») ?',
        options: ['Hétérodiégétique', 'Homodiégétique (narrateur-personnage)', 'Omniscient uniquement', 'Externe'],
        correctIndex: 1,
        explanation: 'Homodiégétique signifie présent dans l’histoire racontée.'
      },
      {
        question: 'Quelle forme romanesque est constituée uniquement de lettres échangées ?',
        options: ['Le roman picaresque', 'Le roman épistolaire', 'La nouvelle à chute', 'L’épopée'],
        correctIndex: 1,
        explanation: 'Épistolaire vient du grec epistolê (lettre).'
      }
    ],
    lexicon: [
      { term: 'Discours indirect libre', definition: 'Mode de restitution des paroles/pensées sans verbe introducteur ni guillemets.' },
      { term: 'Roman épistolaire', definition: 'Roman composé d’une correspondance fictive entre personnages.' },
      { term: 'Narrateur hétérodiégétique', definition: 'Narrateur absent de l’histoire qu’il raconte.' },
      { term: 'Roman d’apprentissage', definition: 'Roman suivant la maturation intellectuelle et morale d’un jeune héros.' }
    ]
  },
  {
    id: '1ere-fr-02-la-poesie',
    classId: 'premiere',
    subjectId: 'francais',
    series: 'L & S',
    title: 'La poésie',
    subtitle: 'Versification et musicalité, poésie française du XIXe siècle (romantisme, Parnasse, symbolisme) et poésie africaine.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser les outils prosodiques (mètre, rythme, césure, enjambement, rejet, rimes, sonorités)',
      'Tracer l’évolution de la poésie française au XIXe siècle (du lyrisme romantique à la modernité symboliste)',
      'Relier cette évolution à l’essor de la poésie africaine et de la Négritude'
    ],
    memo: [
      'Prosodie : hémistiche (moitié d’alexandrin 6//6), trimètre romantique (4/4/4), enjambement, rejet (mot bref mis en relief au début du vers suivant).',
      'XIXe s. : Romantisme (émotion du « je ») -> Parnasse (perfection formelle) -> Baudelaire & Symbolisme (suggestion, correspondances, vers libre).',
      'Poésie africaine : rythme musical (kora, tam-tam), oralité, engagement (Senghor, Césaire, Birago Diop, David Diop).'
    ],
    sections: [
      {
        title: '1. Rythme, versification et musique du poème',
        body: [
          'En Première, l’analyse poétique ne se limite pas à compter les syllabes : elle étudie comment le rythme épouse le sens. L’alexandrin classique se coupe en 6 // 6 (césure à l’hémistiche), mais les romantiques introduisent le trimètre (4/4/4) et multiplient les enjambements et rejets pour briser la monotonie.',
          'Les sonorités (allitérations, assonances) et les répétitions (anaphores) créent une véritable partition musicale.'
        ]
      },
      {
        title: '2. Du XIXe siècle français à la poésie africaine',
        body: [
          'Au XIXe siècle, la poésie passe du lyrisme personnel (Hugo, Lamartine) à la recherche d’une beauté sculpturale (Parnasse), puis à l’alchimie verbale de Baudelaire (Les Fleurs du mal, 1857) et des symbolistes (Verlaine, Rimbaud, Mallarmé) qui libèrent le vers.',
          'Au XXe siècle, les poètes de la Négritude (Senghor, Césaire, Damas) et leurs successeurs (David Diop, Birago Diop) puisent dans cette liberté formelle et dans la tradition orale africaine (tam-tam, kora, verset) pour créer une poésie à la fois lyrique et combattante.'
        ],
        callout: {
          type: 'tip',
          title: 'Rejet vs Enjambement',
          text: 'Dans l’enjambement, la phrase déborde harmonieusement sur le vers suivant ; dans le rejet, un seul mot bref est projeté au début du vers suivant pour créer un choc (« Et sur les noirs tombeaux / Pleure »).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-fr-02-1',
        title: 'Exercice 1 : Enjambement et rejet',
        prompt: 'Pourquoi un poète utilise-t-il un rejet en début de vers ?',
        solution: 'Pour mettre fortement en relief un mot isolé juste avant une pause syntaxique, créant un effet de surprise ou d’émotion.'
      },
      {
        id: 'ex-1ere-fr-02-2',
        title: 'Exercice 2 : Évolution du XIXe siècle',
        prompt: 'Classez chronologiquement : Symbolisme, Romantisme, Parnasse.',
        solution: 'Romantisme (1re moitié du XIXe s.) -> Parnasse (milieu XIXe s.) -> Symbolisme (fin XIXe s.).'
      },
      {
        id: 'ex-1ere-fr-02-3',
        title: 'Exercice 3 : Poésie africaine',
        prompt: 'Quels instruments traditionnels Senghor indique-t-il souvent en tête de ses poèmes pour accompagner la lecture ?',
        solution: 'La kora, le balafon, le khalam ou les tam-tams (tama, tabala).'
      }
    ],
    quiz: [
      {
        question: 'Comment appelle-t-on la pause au milieu d’un alexandrin classique (6 // 6) ?',
        options: ['Le rejet', 'La césure (à l’hémistiche)', 'L’assonance', 'La strophe'],
        correctIndex: 1,
        explanation: 'La césure coupe l’alexandrin en deux hémistiches de 6 syllabes.'
      },
      {
        question: 'Quel recueil majeur de Charles Baudelaire paraît en 1857 ?',
        options: ['Les Contemplations', 'Les Fleurs du mal', 'Chants d’ombre', 'Alcools'],
        correctIndex: 1,
        explanation: 'Les Fleurs du mal (1857) marquent le tournant vers la poésie moderne et le symbolisme.'
      },
      {
        question: 'Quel procédé consiste à rejeter un mot court au début du vers suivant pour le mettre en valeur ?',
        options: ['Le rejet', 'La diérèse', 'L’élision', 'La rime riche'],
        correctIndex: 0,
        explanation: 'Le rejet isole un mot bref en tête de vers.'
      },
      {
        question: 'Quel poète sénégalais a écrit « Coups de pilon » (1956) ?',
        options: ['David Diop', 'Birago Diop', 'Cheikh Hamidou Kane', 'Sembène Ousmane'],
        correctIndex: 0,
        explanation: 'David Diop est l’auteur du célèbre recueil anticolonial Coups de pilon.'
      }
    ],
    lexicon: [
      { term: 'Césure', definition: 'Pause rythmique à l’intérieur d’un vers long (après la 6e syllabe de l’alexandrin).' },
      { term: 'Hémistiche', definition: 'Chacune des deux moitiés d’un vers coupé par la césure.' },
      { term: 'Rejet', definition: 'Mot ou groupe court rejeté au début du vers suivant pour produire un effet de relief.' },
      { term: 'Prosodie', definition: 'Étude des mètres, rythmes et sonorités du vers.' }
    ]
  },
  {
    id: '1ere-fr-03-le-theatre',
    classId: 'premiere',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le théâtre',
    subtitle: 'Tragédie et comédie classiques, drame romantique (Hugo), théâtre moderne et théâtre africain engagé.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comparer les codes du théâtre classique (3 unités, bienséance) et la révolution du drame romantique (Hernani, Ruy Blas)',
      'Découvrir le théâtre moderne (théâtre de l’absurde, théâtre épique)',
      'Analyser les grands thèmes du théâtre négro-africain (histoire, résistance, satire sociale)'
    ],
    memo: [
      'Drame romantique (Victor Hugo, Préface de Cromwell 1827) : rejet des unités de temps et lieu, mélange des tons (sublime + grotesque).',
      'Théâtre moderne (XXe s. : Ionesco, Beckett) : remise en cause de l’intrigue et du langage (absurde).',
      'Théâtre africain : Cheik Aliou Ndao (L’Exil d’Albouri), Aimé Césaire (La Tragédie du roi Christophe), Bernard Dadié, Guillaume Oyono Mbia.'
    ],
    sections: [
      {
        title: '1. Du théâtre classique au drame romantique',
        body: [
          'Au XVIIe siècle, le théâtre classique sépare strictement tragédie et comédie et impose les trois unités. En 1827, dans la Préface de Cromwell, Victor Hugo brise ces règles : le drame romantique revendique la liberté de lieu et de temps, les sujets historiques et le mélange du sublime et du grotesque (Hernani, 1830).'
        ],
        table: {
          headers: ['Forme théâtrale', 'Règles & Esthétique', 'Œuvres représentatives'],
          rows: [
            ['Tragédie / Comédie classique (XVIIe)', '3 unités, bienséance, séparation des genres', 'Phèdre (Racine), Tartuffe (Molière)'],
            ['Drame romantique (XIXe)', 'Liberté d’espace/temps, mélange des tons', 'Hernani, Ruy Blas (Victor Hugo)'],
            ['Théâtre de l’absurde (XXe)', 'Crise du langage, situation absurde', 'En attendant Godot (Beckett), Rhinocéros (Ionesco)'],
            ['Théâtre négro-africain', 'Mémoire historique, satire, oralité/griots', 'L’Exil d’Albouri (Ndao), Le Roi Christophe (Césaire)']
          ]
        }
      },
      {
        title: '2. Le théâtre moderne et le théâtre africain',
        body: [
          'Au XXe siècle, Beckett et Ionesco inventent le théâtre de l’absurde face aux traumatismes des guerres. En Afrique francophone, après le théâtre scolaire de l’école William-Ponty, les dramaturges s’emparent de la scène pour célébrer les héros résistants (Albouri Ndiaye, Samory, Chaka) ou critiquer les dérives des indépendances (Césaire, Sony Labou Tansi, Guillaume Oyono Mbia).'
        ],
        callout: {
          type: 'info',
          title: 'Bataille d’Hernani (1830)',
          text: 'La représentation d’Hernani de Victor Hugo en 1830 opposa bruyamment les défenseurs des règles classiques aux jeunes romantiques, marquant le triomphe de la liberté théâtrale.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-fr-03-1',
        title: 'Exercice 1 : Classique vs Romantique',
        prompt: 'Citez deux règles classiques rejetées par Victor Hugo dans le drame romantique.',
        solution: '1) La règle des unités de temps et de lieu. 2) La séparation stricte entre tragique (sublime) et comique (grotesque).'
      },
      {
        id: 'ex-1ere-fr-03-2',
        title: 'Exercice 2 : Théâtre africain historique',
        prompt: 'Pourquoi de nombreux dramaturges africains des années 1960 (Cheik Aliou Ndao, Seydou Badian) ont-ils mis en scène des figures historiques ?',
        solution: 'Pour restaurer la fierté historique des peuples nouvellement indépendants et réfléchir aux devoirs des dirigeants modernes face à l’intérêt général.'
      },
      {
        id: 'ex-1ere-fr-03-3',
        title: 'Exercice 3 : L’absurde',
        prompt: 'Qu’est-ce qui caractérise le théâtre de l’absurde (Beckett, Ionesco) ?',
        solution: 'L’absence d’intrigue traditionnelle, des personnages désorientés et un langage répétitif ou absurde traduisant l’incommunicabilité.'
      }
    ],
    quiz: [
      {
        question: 'Quel texte de Victor Hugo (1827) sert de manifeste au drame romantique ?',
        options: ['L’Art poétique', 'La Préface de Cromwell', 'Les Fleurs du mal', 'Le Rouge et le Noir'],
        correctIndex: 1,
        explanation: 'Hugo y théorise le mélange du sublime et du grotesque et la fin des trois unités.'
      },
      {
        question: 'Quel auteur sénégalais a écrit la pièce historique « L’Exil d’Albouri » ?',
        options: ['Cheik Aliou Ndao', 'Birago Diop', 'Mongo Beti', 'Ferdinand Oyono'],
        correctIndex: 0,
        explanation: 'Cheik Aliou Ndao publie L’Exil d’Albouri en 1967.'
      },
      {
        question: 'À quel courant appartient « En attendant Godot » de Samuel Beckett ?',
        options: ['La tragédie classique', 'Le théâtre de l’absurde', 'Le drame romantique', 'La farce médiévale'],
        correctIndex: 1,
        explanation: 'Beckett et Ionesco incarnent le théâtre de l’absurde des années 1950.'
      },
      {
        question: 'Quelle pièce d’Aimé Césaire met en scène les défis du pouvoir postcolonial en Haïti ?',
        options: ['La Tragédie du roi Christophe', 'Hernani', 'Tartuffe', 'Antigone'],
        correctIndex: 0,
        explanation: 'La Tragédie du roi Christophe (1963) interroge la construction d’un État indépendant.'
      }
    ],
    lexicon: [
      { term: 'Drame romantique', definition: 'Genre théâtral du XIXe s. mêlant tragique et comique et rejetant les unités de temps et lieu.' },
      { term: 'Sublime et grotesque', definition: 'Alliance du noble/élevé et du laid/comique prônée par Hugo.' },
      { term: 'Théâtre de l’absurde', definition: 'Théâtre du XXe s. traduisant le non-sens de l’existence et la crise du langage.' },
      { term: 'Catharsis', definition: 'Purification des passions du spectateur par la terreur et la pitié (Aristote).' }
    ]
  },
  {
    id: '1ere-fr-04-essai-litterature-idees',
    classId: 'premiere',
    subjectId: 'francais',
    series: 'L & S',
    title: 'L’essai et la littérature d’idées',
    subtitle: 'Stratégies argumentatives, héritage des Lumières et essai africain engagé (Senghor, Césaire, Cheikh Anta Diop, Fanon).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Analyser les formes de l’essai et du texte d’idées (essai, manifeste, discours, lettre ouverte, aphorisme)',
      'Maîtriser les stratégies argumentatives (déduction, induction, analogie, concession, ironie)',
      'Situer les grands essais africains et anticoloniaux du XXe siècle'
    ],
    memo: [
      'Formes d’argumentation : directe (essai, discours, manifeste) vs indirecte (fable, conte philosophique, utopie).',
      'Raisonnements : déductif (général -> particulier), inductif (exemples -> loi), par l’absurde, concessif.',
      'Essais africains phares : Discours sur le colonialisme (Césaire), Nations nègres et culture (Cheikh Anta Diop), Peau noire, masques blancs (Fanon).'
    ],
    sections: [
      {
        title: '1. Outils et stratégies de la littérature d’idées',
        body: [
          'La littérature d’idées rassemble les œuvres dont l’objectif premier est de penser le monde et d’agir sur l’opinion : essai (Montaigne, Camus), traité (Montesquieu), discours (Césaire, Senghor) ou pamphlet.',
          'L’essayiste combine raisonnement logique (déduction, induction, analogie) et procédés rhétoriques (questions oratoires, ironie, anaphores) pour convaincre et persuader.'
        ],
        table: {
          headers: ['Essai engagé majeur', 'Auteur & Date', 'Thèse centrale'],
          rows: [
            ['Discours sur le colonialisme', 'Aimé Césaire (1950)', 'La colonisation décivilise autant le colonisateur que le colonisé'],
            ['Nations nègres et culture', 'Cheikh Anta Diop (1954)', 'Réhabilitation de l’histoire africaine et de l’Égypte noire'],
            ['Les Damnés de la terre', 'Frantz Fanon (1961)', 'Analyse psychologique et politique de l’aliénation coloniale']
          ]
        }
      },
      {
        title: '2. Des Lumières à l’essai africain engagé',
        body: [
          'Héritiers critiques de l’esprit des Lumières (qui proclamaient l’égalité et la raison tout en tolérant parfois le fait colonial), les essayistes africains et antillais du XXe siècle retournent les armes de la raison et de l’éloquence contre le colonialisme, affirmant la souveraineté culturelle et politique des peuples noirs.'
        ],
        callout: {
          type: 'info',
          title: 'Argumentation directe vs indirecte',
          text: 'Dans un essai ou un discours, l’argumentation est directe (l’auteur parle en son nom) ; dans une fable ou un conte philosophique, elle est indirecte (elle passe par une fiction).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-fr-04-1',
        title: 'Exercice 1 : Déductif ou Inductif ?',
        prompt: 'Identifiez le raisonnement : « Tous les métaux conduisent l’électricité ; le cuivre est un métal ; donc le cuivre conduit l’électricité. »',
        solution: 'Raisonnement déductif (on part d’une règle générale pour conclure sur un cas particulier).'
      },
      {
        id: 'ex-1ere-fr-04-2',
        title: 'Exercice 2 : Discours sur le colonialisme',
        prompt: 'Quelle formule célèbre d’Aimé Césaire résume sa thèse sur l’effet moral du colonialisme sur l’Europe ?',
        solution: 'Il montre que « la colonisation déshumanise l’homme même le plus civilisé » et que le nazisme a appliqué à l’Europe les procédés coloniaux.'
      },
      {
        id: 'ex-1ere-fr-04-3',
        title: 'Exercice 3 : Directe ou Indirecte ?',
        prompt: 'Classez en argumentation directe ou indirecte : Le Loup et l’Agneau (La Fontaine) ; Nations nègres et culture (Cheikh Anta Diop).',
        solution: 'Le Loup et l’Agneau : indirecte (apologue). Nations nègres et culture : directe (essai).'
      }
    ],
    quiz: [
      {
        question: 'Quel écrivain martiniquais a publié le « Discours sur le colonialisme » en 1950 ?',
        options: ['Léopold Sédar Senghor', 'Aimé Césaire', 'Birago Diop', 'Voltaire'],
        correctIndex: 1,
        explanation: 'Aimé Césaire y dresse un réquisitoire implacable contre le colonialisme.'
      },
      {
        question: 'Comment appelle-t-on un raisonnement qui part de faits particuliers pour dégager une loi générale ?',
        options: ['La déduction', 'L’induction', 'L’antiphrase', 'L’oxymore'],
        correctIndex: 1,
        explanation: 'L’induction remonte de l’observation de cas particuliers vers la règle générale.'
      },
      {
        question: 'Quel genre utilise un récit fictif (fable, utopie, conte) pour défendre une thèse ?',
        options: ['L’argumentation indirecte', 'Le manifeste', 'Le traité juridique', 'L’aphorisme'],
        correctIndex: 0,
        explanation: 'La fiction sert de détour plaisant ou prudent pour argumenter.'
      },
      {
        question: 'Qui est l’auteur de « Les Damnés de la terre » (1961) ?',
        options: ['Frantz Fanon', 'Cheikh Hamidou Kane', 'Montesquieu', 'Zola'],
        correctIndex: 0,
        explanation: 'Le psychiatre et essayiste Frantz Fanon analyse la décolonisation et ses défis.'
      }
    ],
    lexicon: [
      { term: 'Argumentation directe', definition: 'Exposé explicite d’une thèse par des arguments logiques (essai, discours).' },
      { term: 'Argumentation indirecte', definition: 'Défense d’une idée à travers une fiction (fable, conte, utopie).' },
      { term: 'Pamphlet', definition: 'Écrit court, violent et polémique attaquant une personne ou une injustice.' },
      { term: 'Induction / Déduction', definition: 'Respectivement du particulier au général (induction) et du général au particulier (déduction).' }
    ]
  },
  {
    id: '1ere-fr-05-le-romantisme',
    classId: 'premiere',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le romantisme',
    subtitle: 'Mal du siècle, exaltation du moi et de la nature, lyrisme et engagement (Lamartine, Hugo, Vigny, Musset).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Situer le romantisme dans le contexte historique du début du XIXe siècle (après 1789 et Napoléon)',
      'Identifier ses grands thèmes (le moi, mélancolie, « mal du siècle », nature refuge, engagement politique)',
      'Analyser des textes de Lamartine, Victor Hugo, Alfred de Vigny et Alfred de Musset'
    ],
    memo: [
      'Romantisme (1800-1850) : primauté de la sensibilité, de l’imagination et du « je » face au rationalisme et aux règles classiques.',
      'Thèmes : mélancolie (« mal du siècle »), fuite du temps et nature complice (Lamartine, Le Lac), solitude du génie (Vigny), engagement social (Hugo).',
      'Auteurs clés : Chateaubriand, Lamartine (Méditations poétiques, 1820), Hugo (Les Contemplations, Les Misérables), Vigny, Musset.'
    ],
    sections: [
      {
        title: '1. Contexte et principes du romantisme',
        body: [
          'Né en Allemagne et en Angleterre puis épanoui en France dans la première moitié du XIXe siècle, le romantisme exprime le désenchantement d’une génération marquée par la chute de l’Empire napoléonien (« le mal du siècle », Musset) et la recherche d’idéal.',
          'Contre la froideur des règles classiques, les romantiques proclament la liberté de l’artiste, l’expression sincère des passions, l’élan de l’imagination et le goût du passé médiéval ou de l’ailleurs.'
        ],
        table: {
          headers: ['Poète romantique', 'Œuvre phare', 'Thème emblématique'],
          rows: [
            ['Alphonse de Lamartine', 'Méditations poétiques (1820, « Le Lac »)', 'Amour, fuite du temps, nature consolatrice'],
            ['Victor Hugo', 'Les Contemplations (1856), Les Misérables', 'Deuil intime, poète-guide du peuple, justice sociale'],
            ['Alfred de Vigny', 'Les Destinées', 'Solitude morale, dignité stoïque face au silence du ciel'],
            ['Alfred de Musset', 'Les Nuits, Lorenzaccio', 'Souffrance amoureuse, « mal du siècle »']
          ]
        }
      },
      {
        title: '2. Lyrisme intime et engagement du poète',
        body: [
          'En poésie, le « je » s’épanche librement : Lamartine implore le temps de suspendre son vol (« Ô temps ! suspends ton vol ») devant le lac complice. Mais le romantisme n’est pas qu’égoïsme mélancolique : chez Victor Hugo, le poète a une mission prophétique et sociale (« Fonction du poète »), dénonçant la misère (Les Misérables), la peine de mort et la tyrannie (Les Châtiments).'
        ],
        callout: {
          type: 'info',
          title: 'Registre lyrique et registre pathétique',
          text: 'Le romantisme privilégie le registre lyrique (expression des sentiments intimes par le « je », exclamations, apostrophes à la nature) et le pathétique (émotion face à la souffrance).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-fr-05-1',
        title: 'Exercice 1 : Le « mal du siècle »',
        prompt: 'Expliquez ce qu’est le « mal du siècle » chez les jeunes écrivains romantiques de 1820-1830.',
        solution: 'Un sentiment de mélancolie, d’ennui et de désillusion ressenti par la jeunesse après les bouleversements de la Révolution et de l’Empire, dans une société jugée matérialiste.'
      },
      {
        id: 'ex-1ere-fr-05-2',
        title: 'Exercice 2 : La nature romantique',
        prompt: 'Quel rôle joue la nature dans « Le Lac » de Lamartine ?',
        solution: 'Elle est confidente et mémoire vivante de l’amour passé : le poète lui demande de garder le souvenir des moments heureux face à l’oubli du temps.'
      },
      {
        id: 'ex-1ere-fr-05-3',
        title: 'Exercice 3 : Hugo engagé',
        prompt: 'Montrez que le romantisme de Victor Hugo est aussi social et politique.',
        solution: 'Hugo défend les opprimés et les pauvres (Les Misérables), combat la peine de mort (Le Dernier Jour d’un condamné) et s’exile pour résister au Second Empire.'
      }
    ],
    quiz: [
      {
        question: 'Quel recueil de Lamartine (1820) marque le coup d’envoi du lyrisme romantique en France ?',
        options: ['Les Fleurs du mal', 'Méditations poétiques', 'Émaux et Camées', 'Poèmes saturniens'],
        correctIndex: 1,
        explanation: 'Les Méditations poétiques (contenant « Le Lac ») remportent un immense succès en 1820.'
      },
      {
        question: 'Quel sentiment résume le « mal du siècle » romantique ?',
        options: ['Une joie insouciante', 'Une mélancolie profonde et un sentiment d’inadaptation au monde', 'Le culte de la machine', 'L’indifférence totale'],
        correctIndex: 1,
        explanation: 'Le mal du siècle traduit l’ennui, le spleen et la soif d’absolu.'
      },
      {
        question: 'Quel poète romantique fait du poète un « mage » guidant l’humanité vers la justice ?',
        options: ['Victor Hugo', 'Théophile Gautier', 'Boileau', 'Mallarmé'],
        correctIndex: 0,
        explanation: 'Pour Hugo, le poète a une mission morale et politique auprès du peuple.'
      },
      {
        question: 'À quoi s’oppose d’abord le romantisme sur le plan littéraire ?',
        options: ['Aux règles strictes du classicisme et au rationalisme sec', 'À l’usage des sentiments', 'À la nature', 'À l’histoire'],
        correctIndex: 0,
        explanation: 'Le romantisme revendique la liberté de l’art et la primauté de la sensibilité.'
      }
    ],
    lexicon: [
      { term: 'Romantisme', definition: 'Mouvement européen (1re moitié du XIXe s.) exaltant le moi, les passions, la nature et la liberté artistique.' },
      { term: 'Mal du siècle', definition: 'Mélancolie et désenchantement de la génération romantique.' },
      { term: 'Apostrophe', definition: 'Figure consistant à s’adresser directement à une personne, un objet ou une abstraction (« Ô temps ! »).' },
      { term: 'Sublime', definition: 'Ce qui élève l’âme par sa grandeur, sa beauté ou son intensité tragique.' }
    ]
  },
  {
    id: '1ere-fr-06-le-parnasse',
    classId: 'premiere',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le Parnasse',
    subtitle: 'L’art pour l’art, culte de la forme et impersonnalité (Gautier, Leconte de Lisle, Heredia).',
    duration: '1 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre la réaction du Parnasse contre les épanchements sentimentaux du romantisme',
      'Définir la doctrine de « l’art pour l’art » et le travail sculptural du vers',
      'Analyser un poème parnassien (impassibilité, érudition, richesse des rimes, ekphrasis)'
    ],
    memo: [
      'Parnasse (1850-1870) : réaction anti-romantique. Principe : « L’art pour l’art » (la beauté pure, sans message utile ni morale).',
      'Traits clés : impersonnalité (effacement du « je »), rigueur formelle (sonnet, rimes riches), sujets antiques, exotiques ou sculpturaux.',
      'Auteurs : Théophile Gautier (Émaux et Camées), Leconte de Lisle (Poèmes antiques, Poèmes barbares), José-Maria de Heredia (Les Trophées).'
    ],
    sections: [
      {
        title: '1. La doctrine de « l’art pour l’art »',
        body: [
          'Vers 1850, des poètes réunis plus tard autour du recueil Le Parnasse contemporain (1866) rejettent à la fois les larmes personnelles du romantisme et la poésie utilitaire/politique. Théophile Gautier proclame « l’art pour l’art » : l’œuvre n’a d’autre but que la beauté parfaite.',
          'Le poète devient un artisan-sculpteur qui travaille un matériau dur (marbre, émail, bronze) avec une maîtrise technique irréprochable.'
        ],
        table: {
          headers: ['Poète parnassien', 'Recueil phare', 'Thèmes & Esthétique'],
          rows: [
            ['Théophile Gautier', 'Émaux et Camées (1852)', 'Poèmes brefs et ciselés, comparaison avec sculpture/peinture'],
            ['Leconte de Lisle', 'Poèmes antiques, Poèmes barbares', 'Impassibilité, mythologies, animaux sauvages, érudition'],
            ['José-Maria de Heredia', 'Les Trophées (1893)', '118 sonnets parfaits retraçant l’histoire humaine']
          ]
        }
      },
      {
        title: '2. Lire un poème parnassien',
        body: [
          'Repérez l’absence d’effusion du « je », la précision descriptive quasi plastique (couleurs, formes, matières précieuses), la régularité stricte du mètre et des rimes riches, ainsi que le goût pour l’Antiquité et les civilisations lointaines.'
        ],
        callout: {
          type: 'info',
          title: 'Vers célèbre de Gautier',
          text: '« Sculpte, lime, cisèle ; / Que ton rêve flottant / Se scelle / Dans le bloc résistant ! » (« L’Art », Émaux et Camées).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-fr-06-1',
        title: 'Exercice 1 : Romantisme vs Parnasse',
        prompt: 'Opposez le romantisme et le Parnasse sur deux points : l’expression du « moi » et l’utilité de l’art.',
        solution: '1) Le romantisme exalte le « je » et l’émotion ; le Parnasse prône l’impassibilité et l’effacement du « je ». 2) Le romantisme (Hugo) veut engager l’art pour la société ; le Parnasse défend « l’art pour l’art » sans but moral ou politique.'
      },
      {
        id: 'ex-1ere-fr-06-2',
        title: 'Exercice 2 : Métaphore du sculpteur',
        prompt: 'Pourquoi Gautier compare-t-il le poète à un sculpteur travaillant le marbre dur ?',
        solution: 'Pour souligner l’effort technique, la patience et la précision nécessaires afin d’obtenir une forme parfaite et durable.'
      },
      {
        id: 'ex-1ere-fr-06-3',
        title: 'Exercice 3 : Forme privilégiée',
        prompt: 'Quelle forme fixe courte convient particulièrement aux parnassiens comme Heredia ?',
        solution: 'Le sonnet, pour sa concision et sa rigueur architecturale.'
      }
    ],
    quiz: [
      {
        question: 'Quelle devise résume l’esthétique du mouvement parnassien ?',
        options: ['« Plaire et instruire »', '« L’art pour l’art »', '« Que sais-je ? »', '« Ose savoir ! »'],
        correctIndex: 1,
        explanation: 'L’art n’a d’autre fin que la Beauté pure.'
      },
      {
        question: 'Quelle attitude adopte le poète parnassien face aux confidences personnelles ?',
        options: ['Il étale ses larmes', 'Il recherche l’impassibilité et l’objectivité', 'Il écrit uniquement des lettres intimes', 'Il rejette toute règle de versification'],
        correctIndex: 1,
        explanation: 'Les parnassiens refusent les épanchements du moi romantique.'
      },
      {
        question: 'Qui est l’auteur du recueil parnassien « Émaux et Camées » ?',
        options: ['Théophile Gautier', 'Alphonse de Lamartine', 'Arthur Rimbaud', 'Aimé Césaire'],
        correctIndex: 0,
        explanation: 'Théophile Gautier publie Émaux et Camées en 1852.'
      },
      {
        question: 'Quel recueil de José-Maria de Heredia est composé de 118 sonnets ?',
        options: ['Les Trophées', 'Les Contemplations', 'Les Regrets', 'Les Fleurs du mal'],
        correctIndex: 0,
        explanation: 'Les Trophées (1893) constituent un sommet du sonnet parnassien.'
      }
    ],
    lexicon: [
      { term: 'L’art pour l’art', definition: 'Doctrine affirmant que l’art ne doit servir ni la morale ni la politique, mais la seule beauté.' },
      { term: 'Impassibilité', definition: 'Refus d’exprimer ses émotions personnelles dans le poème.' },
      { term: 'Parnasse', definition: 'Mouvement poétique (1850-1870) attaché à la perfection formelle et plastique.' },
      { term: 'Ekphrasis', definition: 'Description littéraire précise d’une œuvre d’art (statue, tableau).' }
    ]
  },
  {
    id: '1ere-fr-07-le-symbolisme',
    classId: 'premiere',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le symbolisme',
    subtitle: 'Baudelaire précurseur (correspondances), suggérer plutôt que décrire, musique du vers (Verlaine, Rimbaud, Mallarmé).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre le rôle précurseur de Charles Baudelaire (spleen/idéal, correspondances)',
      'Expliquer le principe symboliste : suggérer le mystère du monde par le symbole et la musicalité',
      'Situer Verlaine (« De la musique avant toute chose »), Rimbaud (« voyant ») et Mallarmé'
    ],
    memo: [
      'Baudelaire (Les Fleurs du mal, 1857) : « Correspondances » (liens secrets entre parfums, couleurs et sons ; synesthésies) et Spleen vs Idéal.',
      'Symbolisme (années 1880) : « Nommer un objet, c’est supprimer les trois quarts de la jouissance du poème ; suggérer, voilà le rêve » (Mallarmé).',
      'Verlaine : vers impairs et musicalité ; Rimbaud : « se faire voyant », Illuminations ; Mallarmé : hermétisme et page blanche.'
    ],
    sections: [
      {
        title: '1. Baudelaire : Spleen, Idéal et Correspondances',
        body: [
          'À la croisée du romantisme et du symbolisme, Charles Baudelaire explore dans Les Fleurs du mal (1857) le déchirement entre le Spleen (angoisse existentielle, ennui écrasant) et l’Idéal (beauté, élévation spirituelle). Dans le sonnet « Correspondances », il voit la nature comme un « temple » plein de symboles où « les parfums, les couleurs et les sons se répondent ».'
        ],
        table: {
          headers: ['Poète', 'Œuvre phare', 'Apport au symbolisme'],
          rows: [
            ['Charles Baudelaire', 'Les Fleurs du mal (1857)', 'Précurseur : correspondances, modernité urbaine, Spleen/Idéal'],
            ['Paul Verlaine', 'Romances sans paroles, Art poétique', 'Musicalité fluide (« De la musique avant toute chose »), vers impairs'],
            ['Arthur Rimbaud', 'Une saison en enfer, Illuminations', 'Poète « voyant », alchimie du verbe, poèmes en prose fulgurants'],
            ['Stéphane Mallarmé', 'Poésies, Un coup de dés...', 'Suggestion pure, travail extrême sur les mots et la syntaxe']
          ]
        }
      },
      {
        title: '2. Suggérer plutôt que nommer',
        body: [
          'Contre le réalisme et le Parnasse qui décrivent avec précision, les symbolistes (manifeste de Jean Moréas en 1886) cherchent à évoquer l’invisible, le rêve et les états d’âme par des symboles mystérieux, des synesthésies et la musique des vers (Verlaine, vers libre).'
        ],
        callout: {
          type: 'info',
          title: 'Influence sur la Négritude',
          text: 'L’image surréaliste et symboliste (associations audacieuses de sons et de sensations) a profondément inspiré Aimé Césaire et Léopold Sédar Senghor.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-fr-07-1',
        title: 'Exercice 1 : Expliquer la suggestion symboliste',
        prompt: 'Commentez la phrase de Mallarmé : « Nommer un objet, c’est supprimer les trois quarts de la jouissance du poème ; suggérer, voilà le rêve. »',
        solution: 'Une description trop directe ferme le sens ; en suggérant par des images et des sons, le poète laisse l’imagination du lecteur participer activement à la création du sens.'
      },
      {
        id: 'ex-1ere-fr-07-2',
        title: 'Exercice 2 : Synesthésie chez Baudelaire',
        prompt: 'Qu’est-ce qu’une synesthésie dans le poème « Correspondances » ?',
        solution: 'Le mélange de sensations relevant de sens différents (ex. un parfum « doux comme le hautbois » et « vert comme les prairies » : odorat + ouïe + vue).'
      },
      {
        id: 'ex-1ere-fr-07-3',
        title: 'Exercice 3 : Le « voyant » selon Rimbaud',
        prompt: 'Que signifie pour Rimbaud que le poète doit « se faire voyant » ?',
        solution: 'Dépasser les perceptions ordinaires par un « dérèglement de tous les sens » pour atteindre l’inconnu et inventer une langue nouvelle.'
      }
    ],
    quiz: [
      {
        question: 'Quel poète écrit dans son « Art poétique » : « De la musique avant toute chose » ?',
        options: ['Victor Hugo', 'Paul Verlaine', 'José-Maria de Heredia', 'Boileau'],
        correctIndex: 1,
        explanation: 'Verlaine privilégie le vers impair et la mélodie évocatrice.'
      },
      {
        question: 'Que désigne le « Spleen » chez Charles Baudelaire ?',
        options: ['Une joie extatique', 'Une mélancolie angoissée et un ennui profond', 'Une règle de grammaire', 'Un courant réaliste'],
        correctIndex: 1,
        explanation: 'Le Spleen s’oppose à l’Idéal dans la première section des Fleurs du mal.'
      },
      {
        question: 'Quelle figure associe plusieurs sens différents (vue, ouïe, odorat) dans une même image ?',
        options: ['La synesthésie', 'La litote', 'L’ellipse', 'L’antithèse'],
        correctIndex: 0,
        explanation: 'La synesthésie est au cœur des « Correspondances » baudelairiennes.'
      },
      {
        question: 'À la différence du Parnasse qui décrit avec précision, le symbolisme cherche avant tout à :',
        options: ['Suggérer l’invisible et l’émotion par le symbole', 'Prouver des lois scientifiques', 'Raconter des faits divers', 'Respecter les 3 unités'],
        correctIndex: 0,
        explanation: 'La suggestion et l’évocation caractérisent l’esthétique symboliste.'
      }
    ],
    lexicon: [
      { term: 'Symbolisme', definition: 'Mouvement poétique de la fin du XIXe s. privilégiant la suggestion, la musique et le symbole.' },
      { term: 'Spleen', definition: 'Ennui existentiel profond et angoisse chez Baudelaire.' },
      { term: 'Synesthésie', definition: 'Correspondance entre plusieurs domaines sensoriels (son, couleur, parfum).' },
      { term: 'Vers impair', definition: 'Vers de 5, 7, 9 ou 11 syllabes créant une musique fluide et asymétrique (Verlaine).' }
    ]
  },
  {
    id: '1ere-fr-08-le-realisme',
    classId: 'premiere',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le réalisme',
    subtitle: 'Observer et peindre la société contemporaine sans idéalisation (Balzac, Stendhal, Flaubert, Maupassant).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir le projet réaliste au XIXe siècle (représenter fidèlement toutes les classes sociales et le réel quotidien)',
      'Analyser le rôle de la description, des détails vrais et des focalisations dans le roman réaliste',
      'Situer Balzac, Stendhal, Flaubert (Madame Bovary) et Maupassant'
    ],
    memo: [
      'Réalisme (1830-1870) : peindre le réel tel qu’il est (argent, bourgeoisie, peuple, province) sans enjoliver ni censurer le laid.',
      'Stendhal : « Un roman est un miroir qui se promène sur une grande route. »',
      'Balzac (La Comédie humaine), Flaubert (Madame Bovary, style précis, discours indirect libre), Maupassant (nouvelles réalistes).'
    ],
    sections: [
      {
        title: '1. Le projet réaliste : « faire concurrence à l’état civil »',
        body: [
          'En réaction aux héros idéalisés du romantisme, le réalisme s’attache dès les années 1830-1850 à décrire la société contemporaine dans toute sa vérité : ascension sociale, rôle de l’argent, vie quotidienne en province ou à Paris, petits bourgeois et paysans.',
          'Honoré de Balzac veut « faire concurrence à l’état civil » dans La Comédie humaine (Le Père Goriot) en classant les « espèces sociales » comme un naturaliste classe les espèces animales.'
        ],
        table: {
          headers: ['Auteur réaliste', 'Œuvre majeure', 'Apport spécifique'],
          rows: [
            ['Stendhal', 'Le Rouge et le Noir (1830)', 'Ambition sociale de Julien Sorel, psychologie lucide'],
            ['Honoré de Balzac', 'Le Père Goriot, Eugénie Grandet', 'Descriptions minutieuses reliant milieu et caractère'],
            ['Gustave Flaubert', 'Madame Bovary (1857)', 'Perfection du style, ironie, discours indirect libre'],
            ['Guy de Maupassant', 'Boule de Suif, Bel-Ami', 'Nouvelles courtes à chute, regard lucide sur l’égoïsme']
          ]
        }
      },
      {
        title: '2. Procédés du récit réaliste',
        body: [
          'Pour produire « l’effet de réel », les romanciers multiplient les repères géographiques exacts, les dates historiques, les descriptions détaillées d’intérieurs et de vêtements, et le vocabulaire technique ou familier adapté à chaque métier.'
        ],
        callout: {
          type: 'info',
          title: 'Flaubert et le « bovarysme »',
          text: 'Emma Bovary, nourrie de lectures romantiques, rêve d’une vie passionnée inaccessible et se brise contre la médiocrité du réel : c’est le bovarysme.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-fr-08-1',
        title: 'Exercice 1 : Expliquer Stendhal',
        prompt: 'Que signifie la métaphore de Stendhal : « Un roman est un miroir qui se promène sur une grande route » ?',
        solution: 'Le romancier réaliste doit refléter fidèlement tout ce qu’offre la réalité — la beauté du ciel comme la boue du chemin — sans choisir ni idéaliser.'
      },
      {
        id: 'ex-1ere-fr-08-2',
        title: 'Exercice 2 : Fonction de la description balzacienne',
        prompt: 'Pourquoi Balzac décrit-il longuement la pension Vauquer dans Le Père Goriot avant même de présenter les personnages ?',
        solution: 'Parce que chez Balzac, le milieu matériel (murs, odeurs, meubles) explique et reflète la condition sociale et morale de ceux qui l’habitent.'
      },
      {
        id: 'ex-1ere-fr-08-3',
        title: 'Exercice 3 : Romantisme vs Réalisme',
        prompt: 'En quoi Madame Bovary de Flaubert critique-t-il les illusions romantiques ?',
        solution: 'Flaubert montre avec lucidité et ironie comment les rêves romanesques d’Emma la conduisent à la déception, à l’endettement et au suicide.'
      }
    ],
    quiz: [
      {
        question: 'Quel écrivain réaliste a écrit « Madame Bovary » (1857) ?',
        options: ['Honoré de Balzac', 'Gustave Flaubert', 'Émile Zola', 'Victor Hugo'],
        correctIndex: 1,
        explanation: 'Madame Bovary est le chef-d’œuvre de Gustave Flaubert.'
      },
      {
        question: 'Quel ensemble monumental regroupe les romans d’Honoré de Balzac ?',
        options: ['Les Rougon-Macquart', 'La Comédie humaine', 'Les Misérables', 'Les Essais'],
        correctIndex: 1,
        explanation: 'La Comédie humaine rassemble plus de 90 romans et nouvelles de Balzac.'
      },
      {
        question: 'À quoi sert l’abondance de détails matériels précis dans un roman réaliste ?',
        options: ['À créer un « effet de réel » rendant l’univers crédible', 'À cacher l’époque de l’histoire', 'À imiter le conte merveilleux', 'À éviter de décrire la société'],
        correctIndex: 0,
        explanation: 'Les noms de rues, métiers, prix et objets ancrent la fiction dans le réel.'
      },
      {
        question: 'Quel écrivain célèbre pour ses nouvelles réalistes a écrit « Boule de Suif » et « Bel-Ami » ?',
        options: ['Guy de Maupassant', 'Stendhal', 'Lamartine', 'Mallarmé'],
        correctIndex: 0,
        explanation: 'Maupassant est un maître de la nouvelle réaliste.'
      }
    ],
    lexicon: [
      { term: 'Réalisme', definition: 'Courant du XIXe s. visant à représenter fidèlement la société contemporaine sans idéalisation.' },
      { term: 'Effet de réel', definition: 'Impression de vérité produite par des détails concrets et vérifiables.' },
      { term: 'Bovarysme', definition: 'Insatisfaction chronique née de l’écart entre des rêves romanesques et la réalité.' },
      { term: 'Milieu', definition: 'Cadre matériel et social déterminant la vie des personnages réalistes.' }
    ]
  },
  {
    id: '1ere-fr-09-le-naturalisme',
    classId: 'premiere',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le naturalisme',
    subtitle: 'Le roman expérimental (Émile Zola, Les Rougon-Macquart), hérédité, milieu et différences avec le réalisme.',
    duration: '1 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre l’ambition scientifique du naturalisme (influence de Claude Bernard et Darwin)',
      'Expliquer les deux déterminismes clés chez Zola : l’hérédité et le milieu social',
      'Distinguer le naturalisme du réalisme simple'
    ],
    memo: [
      'Naturalisme (1870-1890) : Émile Zola (Le Roman expérimental, 1880 ; cycle des Rougon-Macquart : Germinal, L’Assommoir, Nana).',
      'Méthode : enquête de terrain documentée + observation des lois de l’hérédité et du milieu (déterminisme).',
      'Différence avec le réalisme : le naturalisme ne se contente pas d’observer ; il veut appliquer la méthode scientifique expérimentale et explore le monde ouvrier, la misère et les tares.'
    ],
    sections: [
      {
        title: '1. Du réalisme au roman scientifique : Émile Zola',
        body: [
          'Prolongeant le réalisme, Émile Zola fonde le naturalisme dans les années 1870 (groupe de Médan avec Maupassant, Huysmans). Influencé par les progrès de la biologie (Darwin) et de la médecine expérimentale (Claude Bernard), Zola affirme dans Le Roman expérimental (1880) que le romancier doit étudier les passions humaines comme un savant étudie des phénomènes physiques.',
          'Dans son grand cycle des Rougon-Macquart (« Histoire naturelle et sociale d’une famille sous le Second Empire », 20 romans dont L’Assommoir, Germinal, Au Bonheur des Dames), il suit l’influence combinée de l’hérédité et du milieu sur les destinées individuelles.'
        ],
        table: {
          headers: ['Critère', 'Réalisme', 'Naturalisme'],
          rows: [
            ['Modèle', 'Peinture fidèle, « miroir » du réel', 'Méthode scientifique expérimentale (dossier d’enquête)'],
            ['Explication des actes', 'Psychologie et contexte social', 'Déterminisme strict : hérédité + milieu'],
            ['Milieux privilégiés', 'Bourgeoisie, province, petite société', 'Peuple ouvrier (mineurs, blanchisseuses), bas-fonds, usines']
          ]
        }
      },
      {
        title: '2. Le monde ouvrier et la portée sociale',
        body: [
          'Pour écrire Germinal (1885), Zola descend dans les mines de charbon du Nord, prend des notes précises sur les outils, les salaires et le parler ouvrier. Malgré sa rigueur documentaire, son œuvre déborde souvent de souffle épique et d’engagement pour la justice sociale (comme plus tard son célèbre « J’accuse… ! » lors de l’affaire Dreyfus).'
        ],
        callout: {
          type: 'info',
          title: 'Influence sur le roman africain',
          text: 'Des romanciers africains comme Sembène Ousmane (Les Bouts de bois de Dieu sur la grève des cheminots du Dakar-Niger) héritent de cette attention réaliste et naturaliste au monde ouvrier et à l’enquête sociale.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-fr-09-1',
        title: 'Exercice 1 : Hérédité et Milieu',
        prompt: 'Quels sont les deux facteurs scientifiques qui déterminent le destin des personnages dans Les Rougon-Macquart ?',
        solution: 'L’hérédité biologique (transmission de traits ou faiblesses familiales) et le milieu social et professionnel.'
      },
      {
        id: 'ex-1ere-fr-09-2',
        title: 'Exercice 2 : Réalisme vs Naturalisme',
        prompt: 'En quoi le naturalisme va-t-il plus loin que le réalisme ?',
        solution: 'Il revendique une méthode scientifique expérimentale (enquêtes de terrain systématiques), met au premier plan les lois biologiques du déterminisme et donne une place centrale aux classes populaires et ouvrières.'
      },
      {
        id: 'ex-1ere-fr-09-3',
        title: 'Exercice 3 : Enquête de Zola',
        prompt: 'Quel roman de Zola décrit la vie et la grève des mineurs de charbon ?',
        solution: 'Germinal (1885).'
      }
    ],
    quiz: [
      {
        question: 'Qui est le chef de file du mouvement naturaliste en France ?',
        options: ['Gustave Flaubert', 'Émile Zola', 'Stendhal', 'Victor Hugo'],
        correctIndex: 1,
        explanation: 'Émile Zola théorise le naturalisme dans Le Roman expérimental (1880).'
      },
      {
        question: 'Comment s’appelle la grande série de 20 romans écrite par Émile Zola ?',
        options: ['La Comédie humaine', 'Les Rougon-Macquart', 'Les Misérables', 'À la recherche du temps perdu'],
        correctIndex: 1,
        explanation: 'Les Rougon-Macquart retracent l’histoire naturelle et sociale d’une famille.'
      },
      {
        question: 'Quels deux déterminismes expliquent le comportement des personnages naturalistes ?',
        options: ['La chance et la magie', 'L’hérédité et le milieu social', 'La mythologie et le destin divin', 'Les trois unités'],
        correctIndex: 1,
        explanation: 'Zola étudie l’interaction entre hérédité biologique et milieu.'
      },
      {
        question: 'Quel roman sénégalais de Sembène Ousmane rappelle Germinal par sa peinture d’une grande grève ouvrière ?',
        options: ['Les Bouts de bois de Dieu', 'L’Enfant noir', 'Une si longue lettre', 'Le Pauvre Christ de Bomba'],
        correctIndex: 0,
        explanation: 'Les Bouts de bois de Dieu (1960) relate la grève des cheminots du Dakar-Niger (1947-1948).'
      }
    ],
    lexicon: [
      { term: 'Naturalisme', definition: 'Courant de la fin du XIXe s. appliquant la méthode des sciences expérimentales au roman.' },
      { term: 'Déterminisme', definition: 'Principe selon lequel les actes humains sont conditionnés par des causes biologiques et sociales.' },
      { term: 'Hérédité', definition: 'Transmission génétique de caractères ou prédispositions d’une génération à l’autre.' },
      { term: 'Groupe de Médan', definition: 'Cénacle d’écrivains naturalistes réunis autour de Zola (Maupassant, Huysmans...).' }
    ]
  }
];
