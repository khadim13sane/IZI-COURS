export const LESSONS_5EME_ANGLAIS_PART2 = [
  {
    id: '5eme-ang-07-sports-leisure',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Loisirs, objets et métiers',
    chapter: 'Lesson 7 : Sports, leisure and hobbies',
    title: 'Sports, leisure and hobbies',
    description: 'Parler de ses sports et loisirs préférés avec like / love / hate + V-ing, distinguer play / go / do selon le sport, et exprimer sa capacité avec can / can’t.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Sports', 'Hobbies', 'Like + V-ing', 'Can / Can’t'],
    objectives: [
      'Exprimer ses goûts avec like, love, enjoy, hate suivis d’un nom ou d’un verbe en -ing.',
      'Choisir correctement entre play, go et do devant un sport ou loisir.',
      'Exprimer ce qu’on sait faire avec can / can’t.'
    ],
    prerequisites: [
      'Connaître la forme en -ing des verbes.',
      'Connaître les jours de la semaine.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Expressing likes and dislikes (V-ing)',
        paragraphs: [
          'Après les verbes de goût (like, love, enjoy, prefer, don’t like, hate), un autre verbe se met généralement en -ing : « I love playing football », « Awa enjoys reading comics », « He hates waking up early ».',
          'Pour poser une question sur les goûts d’un camarade : « What do you like doing after school? — I like playing basketball with my friends during the navétanes. »'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Play, go or do?',
        paragraphs: [
          'En anglais, on ne traduit pas « faire du sport » toujours de la même façon : le verbe change selon le type d’activité (jeu de balle, activité de déplacement en -ing, ou sport individuel / art martial).'
        ],
        table: {
          headers: ['Verbe', 'Quand l’utiliser ?', 'Exemples'],
          rows: [
            ['play', 'Sports de balle/équipe et jeux', 'play football, play basketball, play scrabble'],
            ['go', 'Activités en -ing (se déplacer)', 'go swimming, go running, go fishing'],
            ['do', 'Sports individuels / arts martiaux sans balle', 'do athletics, do judo, do wrestling (lutte)']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Expressing ability with can / can’t',
        paragraphs: [
          'Can (savoir faire / pouvoir) est un modal invariable : il ne prend jamais de -s à la 3e personne et est suivi de la base verbale sans « to » : « Can you swim? — Yes, I can, but I can’t play tennis. »'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne dis pas *« I like play football » : après like/love/hate, utilise le gérondif (-ing) → « I like playing football ».\n2) Pour la lutte traditionnelle sénégalaise (wrestling), on emploie « do wrestling » (pas *play).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Compléter : « My brother loves ... basketball during the navétanes. »',
        options: ['play', 'playing', 'to playing', 'plays'],
        correctIndex: 1,
        explanation: 'Après « loves », le verbe d’activité se met en -ing : « playing ».'
      },
      {
        id: 'q2',
        question: 'Quel verbe emploie-t-on devant « swimming » ?',
        options: ['play', 'do', 'go', 'make'],
        correctIndex: 2,
        explanation: 'Pour les activités en -ing, on utilise « go » : « go swimming ».'
      },
      {
        id: 'q3',
        question: 'Quel verbe emploie-t-on devant « judo » ou « athletics » ?',
        options: ['play', 'go', 'do', 'take'],
        correctIndex: 2,
        explanation: 'Pour les arts martiaux et l’athlétisme, on utilise « do ».'
      },
      {
        id: 'q4',
        question: 'Compléter : « ... Moussa speak English well? — Yes, he can. »',
        options: ['Does', 'Is', 'Can', 'Has'],
        correctIndex: 2,
        explanation: 'La réponse contient « can », donc la question commence par « Can ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Play, go ou do ?',
        statement: 'Compléter : 1) ... football ; 2) ... running ; 3) ... karate ; 4) ... chess.',
        solution: '1) play football ; 2) go running ; 3) do karate ; 4) play chess.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Goûts en -ing',
        statement: 'Traduire : « J’aime lire des livres et je déteste perdre un match. »',
        solution: '« I like reading books and I hate losing a match. »'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Can / Can’t',
        statement: 'Écrire deux phrases : une chose que tu sais faire et une chose que tu ne sais pas faire.',
        solution: 'Exemple : « I can ride a bicycle, but I can’t play the guitar. »'
      }
    ],
    memo: [
      'like / love / hate + V-ing.',
      'play (+ balle/jeu) ; go (+ V-ing) ; do (+ art martial / athlétisme).',
      'can / can’t + base verbale.'
    ],
    lexicon: [
      { term: 'Hobby', def: 'Passe-temps, loisir.' },
      { term: 'Team', def: 'Équipe.' }
    ]
  },
  {
    id: '5eme-ang-08-ownership',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Loisirs, objets et métiers',
    chapter: 'Lesson 8 : Whose is it?',
    title: 'Whose is it? Talking about ownership',
    description: 'Poser la question avec Whose, utiliser le génitif (’s), et distinguer les déterminants possessifs (my, your, his, her...) des pronoms possessifs (mine, yours, his, hers...).',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Whose', 'Genitive ’s', 'Possessives', 'Pronouns'],
    objectives: [
      'Demander à qui appartient un objet avec Whose.',
      'Exprimer l’appartenance avec le génitif (Ali’s bag).',
      'Distinguer les déterminants possessifs (suivis d’un nom) et les pronoms possessifs (seuls).'
    ],
    prerequisites: [
      'Connaître les pronoms personnels sujets.',
      'Connaître le vocabulaire des objets scolaires.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Asking with Whose and using the genitive (’s)',
        paragraphs: [
          'Pour demander « À qui est... ? », on commence par Whose : « Whose ruler is this? » ou « Whose pens are these? ».',
          'Pour répondre avec le nom du propriétaire, on utilise le génitif : Propriétaire + ’s + objet (« It’s Mariama’s ruler »). Si le nom pluriel finit déjà par -s, on ajoute seulement l’apostrophe : « the students’ classroom ».'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Possessive adjectives vs possessive pronouns',
        table: {
          headers: ['Sujet', 'Déterminant (+ nom)', 'Pronom (sans nom)'],
          rows: [
            ['I', 'my book', 'mine'],
            ['you', 'your book', 'yours'],
            ['he', 'his book', 'his'],
            ['she', 'her book', 'hers'],
            ['we', 'our book', 'ours'],
            ['they', 'their book', 'theirs']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'His vs Her : accord avec le possesseur !',
            body: 'En anglais, on choisit his ou her selon le genre du POSSESSEUR, pas de l’objet : « Moussa has lost his sister’s bag » ; « Awa has lost her book ».'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Exemples en contexte (en classe à Kaolack)',
        paragraphs: [
          'À la fin du cours, les élèves rangent leurs affaires et vérifient à qui appartient chaque objet oublié : « Whose blue pen is this? Is it yours, Lamine? — No, it isn’t mine. Ask Fatou, maybe it’s hers! — Yes, it’s Fatou’s pen! »',
          'Retiens bien la règle : le déterminant possessif (my, your, his, her, our, their) est toujours suivi d’un nom, alors que le pronom possessif (mine, yours, his, hers, ours, theirs) remplace le nom et s’emploie seul.'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel mot sert à demander « À qui est ce sac ? »',
        options: ['Who', 'Whose', 'Which', 'Whom'],
        correctIndex: 1,
        explanation: '« Whose bag is this? » demande l’identité du propriétaire.'
      },
      {
        id: 'q2',
        question: 'Comment écrit-on « le cahier d’Ibrahima » en anglais ?',
        options: ['the notebook of Ibrahima', 'Ibrahima’s notebook', 'Ibrahimas notebook', 'Ibrahima notebook’s'],
        correctIndex: 1,
        explanation: 'Avec un nom de personne, on utilise le génitif : Ibrahima’s notebook.'
      },
      {
        id: 'q3',
        question: 'Compléter : « This isn’t my phone, ... is in my pocket. »',
        options: ['my', 'mine', 'me', 'I'],
        correctIndex: 1,
        explanation: 'Il n’y a pas de nom après : on emploie le pronom possessif « mine ».'
      },
      {
        id: 'q4',
        question: 'Compléter : « Awa loves ... parents very much. »',
        options: ['his', 'hers', 'her', 'she'],
        correctIndex: 2,
        explanation: 'Awa est une fille (possessor = she) et il y a le nom « parents » après → « her ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Génitif',
        statement: 'Traduire avec le génitif (’s) : 1) le vélo de Moussa ; 2) la salle des professeurs (teachers).',
        solution: '1) Moussa’s bicycle ; 2) the teachers’ room.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Déterminant ou pronom possessif ?',
        statement: 'Compléter : 1) These shoes are (my / mine). 2) Where is (her / hers) pencil? 3) That house is (our / ours).',
        solution: '1) mine ; 2) her ; 3) ours.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Poser la question avec Whose',
        statement: 'Poser la question correspondant à : « It’s Oumar’s jacket. »',
        solution: 'Whose jacket is it? (ou Whose is this jacket?)'
      }
    ],
    memo: [
      'Whose... ? = À qui est... ?',
      'Génitif : Ali’s bag ; the boys’ ball.',
      'Déterminant + nom (my, his, her) vs Pronom seul (mine, his, hers).'
    ],
    lexicon: [
      { term: 'Ownership', def: 'Propriété, appartenance.' },
      { term: 'Genitive', def: 'Construction avec ’s marquant la possession.' }
    ]
  },
  {
    id: '5eme-ang-09-jobs-passive',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Loisirs, objets et métiers',
    chapter: 'Lesson 9 : Jobs and the passive',
    title: 'Jobs and how things are made: the passive (initiation)',
    description: 'Vocabulaire des métiers et outils, décrire le rôle d’un métier, et découvrir la voix passive au présent simple (is / are + participe passé) pour expliquer comment un objet est fabriqué.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Jobs', 'Passive voice', 'Made of / Made in', 'Processes'],
    objectives: [
      'Nommer des métiers courants et décrire ce que fait chaque professionnel.',
      'Comprendre et former la voix passive au présent (is / are + past participle).',
      'Utiliser be made of (matériau) et be made in (origine).'
    ],
    prerequisites: [
      'Connaître le présent simple de be (is / are).',
      'Connaître quelques matériaux (wood, cotton, plastic, metal).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Talking about jobs',
        paragraphs: [
          'Pour demander le métier de quelqu’un : « What does your father do? / What is his job? — He is a carpenter. He makes furniture from wood. »',
          'Autres métiers utiles : farmer (agriculteur), fisherman (pêcheur), tailor (tailleur), nurse (infirmier/ère), mechanic (mécanicien), baker (boulanger).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. The passive voice (present simple)',
        paragraphs: [
          'Quand on s’intéresse davantage à l’objet ou au produit qu’à la personne qui fabrique, on utilise la voix passive : Sujet + is / are + participe passé (V-ed ou 3e colonne).',
          'Exemple : « Peanuts are grown in Kaolack. » (Les arachides sont cultivées à Kaolack.) — « Bread is baked every morning. »'
        ],
        table: {
          headers: ['Actif', 'Passif (is / are + participe passé)'],
          rows: [
            ['Farmers grow rice in the valley.', 'Rice is grown in the valley.'],
            ['Tailors make colourful boubous.', 'Colourful boubous are made by tailors.']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Made of and made in',
        paragraphs: [
          'Pour indiquer la matière : « This table is made of wood. » Pour indiquer le lieu de fabrication : « These shoes are made in Senegal. »'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Compléter : « This traditional bag ... of leather. »',
        options: ['is make', 'is made', 'are made', 'makes'],
        correctIndex: 1,
        explanation: 'Passif au singulier avec le participe passé irrégulier de make : « is made ».'
      },
      {
        id: 'q2',
        question: 'Compléter : « Tomatoes and onions ... sold at the market. »',
        options: ['is', 'are', 'be', 'do'],
        correctIndex: 1,
        explanation: 'Le sujet « Tomatoes and onions » est pluriel → « are sold ».'
      },
      {
        id: 'q3',
        question: 'Who bakes bread and croissants?',
        options: ['A mechanic', 'A baker', 'A fisherman', 'A tailor'],
        correctIndex: 1,
        explanation: '« A baker » est le boulanger.'
      },
      {
        id: 'q4',
        question: 'Compléter : « My shirt is made ... cotton. »',
        options: ['in', 'by', 'of', 'at'],
        correctIndex: 2,
        explanation: 'On utilise « made of » devant une matière (cotton, wood, glass).'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Passer au passif présent',
        statement: '1) People speak Wolof in Senegal.\n2) Artisans make nice baskets in Thiès.',
        solution: '1) Wolof is spoken in Senegal.\n2) Nice baskets are made by artisans in Thiès.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Métiers',
        statement: 'Compléter avec tailor, fisherman, nurse :\n1) A ... catches fish in the sea.\n2) A ... sews clothes.\n3) A ... helps sick people at the clinic.',
        solution: '1) fisherman ; 2) tailor ; 3) nurse.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Made of / Made in',
        statement: 'Écrire une phrase sur un objet de ta classe en disant sa matière (made of) et son origine (made in).',
        solution: 'Exemple : « My ruler is made of plastic and it is made in Senegal. »'
      }
    ],
    memo: [
      'Passif présent = is / are + participe passé (V-ed ou irrégulier).',
      'made of + matière ; made in + lieu ; by + agent.'
    ],
    lexicon: [
      { term: 'Leather', def: 'Cuir.' },
      { term: 'Grown', def: 'Cultivé (participe passé de grow).' }
    ]
  },
  {
    id: '5eme-ang-10-present-perfect',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Raconter et comparer',
    chapter: 'Lesson 10 : The present perfect',
    title: 'Have you ever…? The present perfect',
    description: 'Formation du present perfect (have / has + participe passé) pour parler de ses expériences de vie avec ever et never, et d’actions récentes avec just / already / yet.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Present perfect', 'Ever / Never', 'Life experiences', 'Participle'],
    objectives: [
      'Former le present perfect aux formes affirmative, négative et interrogative.',
      'Poser des questions sur les expériences de vie avec Have you ever...?',
      'Utiliser never, already, just et yet correctement.'
    ],
    prerequisites: [
      'Savoir conjuguer have / has au présent.',
      'Connaître quelques verbes irréguliers courants.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Formation of the present perfect',
        paragraphs: [
          'Le present perfect se forme avec have / has + participe passé du verbe.',
          'Pour les verbes réguliers, le participe passé finit en -ed (visited, played). Pour les verbes irréguliers, on utilise la 3e colonne (see → seen, eat → eaten, go → been/gone, write → written).'
        ],
        table: {
          headers: ['Forme', 'Structure', 'Exemple'],
          rows: [
            ['Affirmative', 'Sujet + have/has + P.P.', 'She has visited Gorée Island.'],
            ['Négative', 'Sujet + haven’t/hasn’t + P.P.', 'We haven’t finished yet.'],
            ['Interrogative', 'Have/Has + sujet + P.P.?', 'Have you ever seen a lion?']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Experiences with ever and never',
        paragraphs: [
          'Ever (déjà, un jour dans ta vie) s’utilise dans les questions : « Have you ever travelled by boat? — Yes, I have! / No, I have never travelled by boat. »'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Never = déjà négatif',
            body: 'Avec « never », on ne met jamais « not » en plus : on dit « I have never been to Paris », jamais « I haven’t never... ».'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Just, already, yet',
        paragraphs: [
          'Just = venir de (« I have just arrived »). Already = déjà (« She has already done her homework »). Yet = encore / déjà en fin de phrase négative ou interrogative (« Have you eaten yet? »).'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Compléter : « Have you ... visited Saint-Louis? »',
        options: ['never', 'ever', 'yet', 'ago'],
        correctIndex: 1,
        explanation: 'Dans une question sur l’expérience de vie, on utilise « ever ».'
      },
      {
        id: 'q2',
        question: 'Quel est le participe passé de « see » ?',
        options: ['saw', 'seed', 'seen', 'seeing'],
        correctIndex: 2,
        explanation: 'see – saw – seen (3e colonne).'
      },
      {
        id: 'q3',
        question: 'Compléter : « Moussa ... already finished his exercise. »',
        options: ['have', 'has', 'is', 'did'],
        correctIndex: 1,
        explanation: 'Avec Moussa (he), l’auxiliaire du present perfect est « has ».'
      },
      {
        id: 'q4',
        question: 'Quelle phrase est correcte ?',
        options: ['I haven’t never eaten sushi.', 'I have never eaten sushi.', 'I has never eaten sushi.', 'I never have eat sushi.'],
        correctIndex: 1,
        explanation: '« never » porte déjà la négation : « I have never eaten... ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Conjuguer au present perfect',
        statement: '1) We (visit) the Renaissance Monument.\n2) Awa (not / finish) her lunch yet.\n3) (you / ever / see) a giraffe?',
        solution: '1) have visited ; 2) hasn’t finished ; 3) Have you ever seen'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Participes passés irréguliers',
        statement: 'Donner le participe passé de : go, eat, write, read.',
        solution: 'gone / been, eaten, written, read (prononcé /red/).'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Parler de son expérience',
        statement: 'Écrire une phrase vraie avec « I have visited... » et une avec « I have never... ».',
        solution: 'Exemple : « I have visited Lake Retba. I have never flown in an aeroplane. »'
      }
    ],
    memo: [
      'Present perfect = have / has + participe passé.',
      'Questions d’expérience → Have you ever... ? ; Réponse négative → I have never...'
    ],
    lexicon: [
      { term: 'Ever', def: 'Déjà / un jour (dans une question).' },
      { term: 'Already', def: 'Déjà (dans une phrase affirmative).' }
    ]
  },
  {
    id: '5eme-ang-11-telling-a-story',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Raconter et comparer',
    chapter: 'Lesson 11 : Telling a story',
    title: 'Telling a story: the simple past and the past continuous',
    description: 'Raconter une histoire au passé en articulant le past continuous (action longue en cours : was/were + V-ing) et le simple past (événement bref qui interrompt).',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Simple past', 'Past continuous', 'Storytelling', 'When / While'],
    objectives: [
      'Conjuguer le simple past (régulier en -ed, irréguliers, did/didn’t) pour les actions achevées.',
      'Former le past continuous (was / were + V-ing) pour le décor ou une action en cours dans le passé.',
      'Combiner les deux temps avec when et while pour raconter un récit.'
    ],
    prerequisites: [
      'Connaître was / were (prétérit de be).',
      'Connaître les verbes en -ing.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Simple past : actions terminées et datées',
        paragraphs: [
          'Le simple past s’utilise pour des actions passées et datées (yesterday, last week, in 2020, two days ago). Aux questions et négations, on utilise did / didn’t + base verbale.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Past continuous : was / were + V-ing',
        paragraphs: [
          'Le past continuous décrit une action qui était en train de se dérouler à un moment du passé : « Yesterday at 5 p.m., we were playing football. »'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Combining both tenses with while and when',
        paragraphs: [
          'Quand une action longue est interrompue par un événement soudain : Action longue au past continuous + when + action courte au simple past.',
          'Exemple : « I was walking to school when I met my cousin. » / « While she was cooking, the phone rang. »'
        ],
        callouts: [
          {
            type: 'tip',
            title: 'Astuce while / when',
            body: 'While (pendant que) introduit plutôt l’action longue (past continuous) ; when (quand) introduit souvent l’action soudaine (simple past).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Compléter : « I ... TV when the lights went out. »',
        options: ['watched', 'was watching', 'were watching', 'watch'],
        correctIndex: 1,
        explanation: 'Action longue en cours (« I ») interrompue par « went out » → « was watching ».'
      },
      {
        id: 'q2',
        question: 'Compléter : « While the students were reading, the headmaster ... the room. »',
        options: ['was entering', 'entered', 'enters', 'enter'],
        correctIndex: 1,
        explanation: 'Événement bref qui interrompt la lecture → simple past « entered ».'
      },
      {
        id: 'q3',
        question: 'Compléter : « Did you ... your uncle last Sunday? »',
        options: ['visited', 'visiting', 'visit', 'visits'],
        correctIndex: 2,
        explanation: 'Après « Did », le verbe revient toujours à la base verbale : « visit ».'
      },
      {
        id: 'q4',
        question: 'Compléter : « At 8 o’clock yesterday evening, my parents ... dinner. »',
        options: ['was having', 'were having', 'had', 'have'],
        correctIndex: 1,
        explanation: 'Sujet pluriel « my parents » + action en cours à 8 h → « were having ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Simple past ou Past continuous ?',
        statement: '1) Yesterday, we (go) to the beach.\n2) She (sleep) when her alarm clock (ring).\n3) They (not / watch) the match last night.',
        solution: '1) went ; 2) was sleeping / rang ; 3) didn’t watch.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Remettre dans l’ordre',
        statement: 'Mettre les mots en ordre : « raining / it / started / when / was / we / left / . »',
        solution: 'It was raining when we left. (ou When we left, it was raining.)'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Mini-récit',
        statement: 'Écrire 2 phrases au passé avec First, ... et Suddenly, ... pour raconter une petite surprise.',
        solution: 'Exemple : « First, I was riding my bike near the market. Suddenly, a goat crossed the street and I stopped! »'
      }
    ],
    memo: [
      'Simple past = action achevée/datée (did/didn’t + V).',
      'Past continuous = was/were + V-ing (action en cours dans le passé).',
      'Action longue (past continuous) + when + action soudaine (simple past).'
    ],
    lexicon: [
      { term: 'Suddenly', def: 'Tout à coup, soudainement.' },
      { term: 'While', def: 'Pendant que.' }
    ]
  },
  {
    id: '5eme-ang-12-village-town',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Raconter et comparer',
    chapter: 'Lesson 12 : Village and town',
    title: 'Village and town: comparing',
    description: 'Vocabulaire de la ville et du village (quiet, crowded, noisy, peaceful, polluted), comparatif de supériorité/égalité et superlatif des adjectifs courts et longs.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Comparative', 'Superlative', 'Town vs Village', 'Adjectives'],
    objectives: [
      'Décrire la vie en ville et la vie au village avec un vocabulaire précis.',
      'Former le comparatif de supériorité (-er than / more ... than) et d’égalité (as ... as).',
      'Former le superlatif (the ...-est / the most ...) et connaître les irréguliers (good/bad).'
    ],
    prerequisites: [
      'Connaître des adjectifs descriptifs simples (big, small, quiet, modern).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Life in the village vs life in the town',
        paragraphs: [
          'En ville (town / city), il y a des grands immeubles, des hôpitaux, des universités et beaucoup de circulation (traffic jams, noisy, crowded). Au village (village / countryside), l’air est pur, la vie est calme et paisible (quiet, peaceful, clean).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Comparative and superlative rules',
        table: {
          headers: ['Type d’adjectif', 'Comparatif', 'Superlatif'],
          rows: [
            ['Court (1 syllabe : big, quiet)', 'bigger than, quieter than', 'the biggest, the quietest'],
            ['Finissant en -y (noisy, busy)', 'noisier than, busier than', 'the noisiest, the busiest'],
            ['Long (2+ syllabes : peaceful, modern)', 'more peaceful than', 'the most peaceful'],
            ['Irréguliers : good / bad', 'better than / worse than', 'the best / the worst']
          ]
        },
        callouts: [
          {
            type: 'definition',
            title: 'Comparatif d’égalité',
            body: 'Pour dire « aussi ... que », on utilise as + adjectif + as : « Thiès is not as big as Dakar. »'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Comparing Dakar and a village',
        paragraphs: [
          'Pour rédiger un petit paragraphe comparatif en contrôle, on oppose les avantages et les inconvénients des deux lieux à l’aide des comparatifs et des superlatifs : « Dakar is noisier and more crowded than a village, but it has better schools and bigger hospitals. On the other hand, my grandfather’s village is cleaner, quieter and the most peaceful place to spend the holidays! »'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne mélange jamais « more » et « -er » en même temps : on écrit « bigger than » (jamais *more bigger than).\n2) N’oublie pas l’article « the » devant tout superlatif : « the biggest city », « the most peaceful place ».'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Compléter : « Dakar is ... than Saint-Louis. »',
        options: ['more big', 'bigger', 'biggest', 'the bigger'],
        correctIndex: 1,
        explanation: '« big » est un adjectif court (consonne-voyelle-consonne) → « bigger than ».'
      },
      {
        id: 'q2',
        question: 'Compléter : « Life in the countryside is ... than life in the city. »',
        options: ['peacefuller', 'more peaceful', 'most peaceful', 'as peaceful'],
        correctIndex: 1,
        explanation: '« peaceful » est un adjectif long → « more peaceful than ».'
      },
      {
        id: 'q3',
        question: 'Quel est le superlatif de « good » ?',
        options: ['the goodest', 'better', 'the best', 'the most good'],
        correctIndex: 2,
        explanation: 'good → better → the best.'
      },
      {
        id: 'q4',
        question: 'Compléter : « Traffic in the morning is ... in the evening. » (aussi mauvais que)',
        options: ['as bad as', 'more bad than', 'the worst', 'bad than'],
        correctIndex: 0,
        explanation: 'Comparatif d’égalité : « as + adjectif + as ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Mettre au comparatif',
        statement: '1) A village is (quiet) a big city.\n2) Buses are (cheap) taxis.\n3) This road is (dangerous) that street.',
        solution: '1) quieter than ; 2) cheaper than ; 3) more dangerous than.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Mettre au superlatif',
        statement: '1) Dakar is (large) city in Senegal.\n2) That was (bad) storm of the year.',
        solution: '1) the largest ; 2) the worst.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Comparer deux lieux',
        statement: 'Écrire 2 phrases pour comparer ta ville (ou ton village) avec une autre localité du Sénégal.',
        solution: 'Exemple : « Ziguinchor is greener than Dakar. Kaolack is hotter than Saint-Louis in May. »'
      }
    ],
    memo: [
      'Court : -er than / the -est ; Long : more ... than / the most ...',
      'Égalité : as + adj + as.',
      'Irréguliers : good → better → the best ; bad → worse → the worst.'
    ],
    lexicon: [
      { term: 'Crowded', def: 'Bondé, très peuplé.' },
      { term: 'Peaceful', def: 'Paisible, calme.' }
    ]
  }
];
