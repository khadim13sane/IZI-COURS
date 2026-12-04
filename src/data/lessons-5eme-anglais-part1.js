export const LESSONS_5EME_ANGLAIS_PART1 = [
  {
    id: '5eme-ang-01-back-to-school',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Se présenter et parler du quotidien',
    chapter: 'Lesson 1 : Back to school',
    title: 'Back to school: me, my friends and questions',
    description: 'Se présenter et présenter un camarade à la rentrée, réviser be et have got, et poser des questions avec les mots interrogatifs (Wh- questions).',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Back to school', 'Wh- questions', 'be / have got', 'Presentations'],
    objectives: [
      'Se présenter et présenter un ami (nom, âge, classe, ville, goûts).',
      'Poser des questions ouvertes avec Who, What, Where, When, Why, How old.',
      'Maîtriser les formes affirmative, négative et interrogative de be et have got.'
    ],
    prerequisites: [
      'Connaître les pronoms personnels sujets (I, you, he, she, we, they).',
      'Savoir compter et saluer en anglais (6ème).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Talking about myself and my friends',
        paragraphs: [
          'À la rentrée scolaire (back to school), on utilise le verbe be pour l’identité, l’âge et la classe, et have got pour parler de sa famille ou de ses affaires scolaires.',
          'Exemple : « Hello! My name is Astou. I am twelve years old and I am in Form 2 (5ème) at CEM Pikine. I have got two brothers and a new English textbook. »'
        ],
        table: {
          headers: ['Sujet', 'Be (être)', 'Have got (avoir)'],
          rows: [
            ['I', 'am / ’m not', 'have got / haven’t got'],
            ['He / She / It', 'is / isn’t', 'has got / hasn’t got'],
            ['You / We / They', 'are / aren’t', 'have got / haven’t got']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Asking questions: Wh- words and Yes/No questions',
        paragraphs: [
          'Pour poser une question fermée (réponse Yes/No) avec be, on inverse le verbe et le sujet : « Are you in 5ème B? — Yes, I am. »',
          'Pour poser une question ouverte, on place le mot interrogatif (Wh- word) tout au début : Wh- word + auxiliaire (am/is/are/do/does) + sujet + verbe ?'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Les mots interrogatifs essentiels',
            body: 'Who (qui) • What (quoi / quel) • Where (où) • When (quand) • Why (pourquoi) • How (comment) • How old (quel âge).'
          },
          {
            type: 'attention',
            title: 'L’âge en anglais',
            body: 'On n’utilise jamais have pour l’âge ! On dit « I am 13 years old » et « How old are you? », jamais « I have 13 years ».'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Mini-dialogue de rentrée',
        paragraphs: [
          'Lamine : « Hi! Where do you live? » — Mariama : « I live in Thiès, near the train station. Who is our English teacher this year? » — Lamine : « It’s Mr. Diallo. He is very kind! »'
        ],
        callouts: [
          {
            type: 'tip',
            title: 'Répondre poliment',
            body: 'Pour présenter un ami : « This is my friend Moussa. He comes from Kaolack and he likes football. »'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Comment demande-t-on « Quel âge as-tu ? » en anglais ?',
        options: ['How many years have you?', 'How old are you?', 'What age have you got?', 'Who old are you?'],
        correctIndex: 1,
        explanation: 'L’âge s’exprime avec be : « How old are you? ».'
      },
      {
        id: 'q2',
        question: 'Compléter : « ... does your best friend live? — He lives in Saint-Louis. »',
        options: ['When', 'Who', 'Where', 'Why'],
        correctIndex: 2,
        explanation: 'La réponse indique un lieu (Saint-Louis), donc la question porte sur le lieu : « Where ».'
      },
      {
        id: 'q3',
        question: 'Choisir la bonne forme : « Fatou ... two sisters. »',
        options: ['have got', 'has got', 'is got', 'are got'],
        correctIndex: 1,
        explanation: 'Avec le sujet singulier « Fatou » (she), on emploie « has got ».'
      },
      {
        id: 'q4',
        question: 'Quelle est la bonne réponse courte à « Are you ready for school? »',
        options: ['Yes, I have.', 'Yes, I am.', 'Yes, I do.', 'Yes, I is.'],
        correctIndex: 1,
        explanation: 'La question commence par « Are », la réponse courte reprend l’auxiliaire be : « Yes, I am. »'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Compléter avec le bon mot interrogatif',
        statement: 'Compléter avec Who, Where, What, When :\n1) ... is your name?\n2) ... do you come from?\n3) ... does school start? — At 8 o’clock.\n4) ... is that girl? — She is my cousin.',
        solution: '1) What\n2) Where\n3) When\n4) Who'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Mettre à la forme négative',
        statement: '1) I am in 6ème A.\n2) Moussa has got a blue bicycle.',
        solution: '1) I am not (I’m not) in 6ème A.\n2) Moussa has not got (hasn’t got) a blue bicycle.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Se présenter en 4 phrases',
        statement: 'Écrire 4 phrases en anglais pour dire ton prénom, ton âge, ta ville et si tu as des frères ou sœurs.',
        solution: 'Exemple : « My name is Ibrahima. I am 12 years old. I live in Ziguinchor. I have got one brother and two sisters. »'
      }
    ],
    memo: [
      'Be pour l’identité et l’âge (I am 13) ; have got pour la famille et les objets.',
      'Wh- questions : What, Who, Where, When, Why, How old.'
    ],
    lexicon: [
      { term: 'Textbook', def: 'Manuel scolaire.' },
      { term: 'Classmate', def: 'Camarade de classe.' }
    ]
  },
  {
    id: '5eme-ang-02-everyday-activities',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Se présenter et parler du quotidien',
    chapter: 'Lesson 2 : Everyday activities',
    title: 'Everyday activities: present simple or present continuous?',
    description: 'Distinguer le présent simple (habitudes, routine avec always, usually, sometimes, never) et le présent continu be + V-ing (action en cours maintenant).',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Present simple', 'Present continuous', 'Routine', 'Adverbs of frequency'],
    objectives: [
      'Décrire sa routine quotidienne avec le présent simple et les adverbes de fréquence.',
      'Décrire une action en train de se dérouler avec le présent continu (be + V-ing).',
      'Choisir entre présent simple et présent continu selon les marqueurs de temps.'
    ],
    prerequisites: [
      'Connaître la conjugaison de be au présent.',
      'Connaître les verbes d’action quotidiens (wake up, go, eat, study).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Present simple : habitudes et vérités générales',
        paragraphs: [
          'On emploie le présent simple pour parler des habitudes, des routines et des faits permanents. À la 3e personne du singulier (he, she, it), le verbe prend -s (ou -es après -o, -ch, -sh, -ss, -x).',
          'Les questions et négations utilisent do / does : « Does Awa walk to school? — No, she doesn’t. She takes the bus. »'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Place des adverbes de fréquence',
            body: 'Always, usually, often, sometimes, never se placent AVANT le verbe ordinaire (« I always brush my teeth »), mais APRÈS be (« He is never late »).'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Present continuous : action en cours',
        paragraphs: [
          'Le présent continu (be au présent + verbe en -ing) exprime une action qui se déroule au moment précis où l’on parle.',
          'Marqueurs typiques : now, right now, at the moment, Look!, Listen! Exemple : « Look! The students are cleaning the schoolyard right now. »'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Comparer les deux temps',
        table: {
          headers: ['Critère', 'Present simple', 'Present continuous'],
          rows: [
            ['Emploi', 'Routine, habitude, vérité générale', 'Action en cours maintenant'],
            ['Mots-clés', 'every day, always, usually, on Mondays', 'now, at the moment, right now, Look!'],
            ['Exemple', 'She studies English every day.', 'She is studying English right now.']
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Compléter : « Every morning, Ali ... at 6:30. »',
        options: ['is waking up', 'wakes up', 'wake up', 'waking up'],
        correctIndex: 1,
        explanation: '« Every morning » indique une habitude → présent simple + -s pour Ali (he) : « wakes up ».'
      },
      {
        id: 'q2',
        question: 'Compléter : « Listen! The teacher ... to us right now. »',
        options: ['speaks', 'speak', 'is speaking', 'are speaking'],
        correctIndex: 2,
        explanation: '« Listen! » et « right now » indiquent une action en cours → « is speaking ».'
      },
      {
        id: 'q3',
        question: 'Quelle phrase place correctement l’adverbe de fréquence ?',
        options: ['She goes always to the market.', 'She always goes to the market.', 'Always she is happy.', 'She is late never.'],
        correctIndex: 1,
        explanation: 'L’adverbe de fréquence se place avant le verbe ordinaire (« always goes »).'
      },
      {
        id: 'q4',
        question: 'Compléter la négation : « They ... watch TV on school nights. »',
        options: ['doesn’t', 'aren’t', 'don’t', 'isn’t'],
        correctIndex: 2,
        explanation: 'Au présent simple avec « They », l’auxiliaire négatif est « don’t ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Choisir le bon présent',
        statement: 'Conjuguer au présent simple ou continu :\n1) Look! It (rain) outside.\n2) My mother usually (cook) thiéboudienne on Sundays.\n3) At the moment, we (write) in our notebooks.',
        solution: '1) is raining\n2) cooks\n3) are writing'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Questions au présent simple',
        statement: 'Transformer en question : « Moussa plays basketball after school. »',
        solution: 'Does Moussa play basketball after school?'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Parler de sa journée',
        statement: 'Écrire 3 phrases sur ta routine du matin avec always, sometimes et never.',
        solution: 'Exemple : « I always wash my face at 6:30. I sometimes drink milk for breakfast. I never go to school late. »'
      }
    ],
    memo: [
      'Habitude (every day, always) → Present simple (he/she/it + -s ; do/does).',
      'Action en cours (now, Look!) → Present continuous (am/is/are + V-ing).'
    ],
    lexicon: [
      { term: 'Usually', def: 'D’habitude, généralement.' },
      { term: 'Right now', def: 'En ce moment même, tout de suite.' }
    ]
  },
  {
    id: '5eme-ang-03-food-and-drink',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Se présenter et parler du quotidien',
    chapter: 'Lesson 3 : Food and drink',
    title: 'Food and drink: how much, how many?',
    description: 'Noms dénombrables et indénombrables, emploi de some / any, how much / how many, et vocabulaire des aliments et des courses au marché.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Countable / Uncountable', 'How much / How many', 'Some / Any', 'Food'],
    objectives: [
      'Distinguer les noms dénombrables (bananas, eggs) et indénombrables (rice, water, sugar).',
      'Poser des questions de quantité avec How many et How much.',
      'Utiliser some (phrases affirmatives, offres) et any (négations, questions).'
    ],
    prerequisites: [
      'Connaître les pluriels réguliers en -s.',
      'Connaître la structure There is / There are.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Countable and uncountable nouns',
        paragraphs: [
          'En anglais, les noms dénombrables (countable) désignent des choses que l’on peut compter une par une : one mango, three mangoes, two onions.',
          'Les noms indénombrables (uncountable) désignent des matières, liquides ou aliments en masse qu’on ne compte pas directement : rice, water, oil, milk, sugar, bread, money. Ils restent toujours au singulier !'
        ],
        table: {
          headers: ['Type de nom', 'Question de quantité', 'Exemple'],
          rows: [
            ['Dénombrable (pluriel)', 'How many...?', 'How many oranges are there in the basket?'],
            ['Indénombrable (singulier)', 'How much...?', 'How much rice do we need for lunch?']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Using some, any and a lot of',
        paragraphs: [
          'On utilise some dans les phrases affirmatives et pour proposer/demander poliment (« Would you like some bissap juice? »).',
          'On utilise any dans les phrases négatives et interrogatives (« Is there any sugar left? — No, there isn’t any sugar. »).'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Piège courant : money et bread',
            body: 'En anglais, « money » (argent) et « bread » (pain) sont indénombrables : on dit « How much money have you got? » et « some bread », jamais « moneys » ni « breads ».'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. At the market',
        paragraphs: [
          'Pour compter un indénombrable, on utilise un contenant ou une unité : a bottle of water, a kilo of rice, a cup of tea, a loaf of bread.',
          'Dialogue : « Good morning! How much is a kilo of mangoes? — It’s 600 francs. How many kilos would you like? — Two kilos, please. »'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Compléter : « ... tomatoes do you need for the sauce? »',
        options: ['How much', 'How many', 'How old', 'How long'],
        correctIndex: 1,
        explanation: '« tomatoes » est un nom dénombrable au pluriel → « How many ».'
      },
      {
        id: 'q2',
        question: 'Compléter : « ... water do you drink every day? »',
        options: ['How many', 'How much', 'How are', 'Some'],
        correctIndex: 1,
        explanation: '« water » est indénombrable → « How much ».'
      },
      {
        id: 'q3',
        question: 'Compléter : « There isn’t ... milk in the fridge. »',
        options: ['some', 'a', 'any', 'many'],
        correctIndex: 2,
        explanation: 'Dans une phrase négative (« isn’t »), on emploie « any ».'
      },
      {
        id: 'q4',
        question: 'Lequel de ces mots est indénombrable en anglais ?',
        options: ['carrot', 'banana', 'sugar', 'egg'],
        correctIndex: 2,
        explanation: '« sugar » est une substance indénombrable (toujours au singulier).'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : How much ou How many ?',
        statement: 'Compléter : 1) ... brothers have you got? 2) ... oil is in the bottle? 3) ... money does this book cost? 4) ... apples are on the table?',
        solution: '1) How many\n2) How much\n3) How much\n4) How many'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Some ou Any ?',
        statement: 'Compléter : 1) We have ... fresh fish for lunch. 2) Are there ... lemons in the kitchen? 3) Sorry, we don’t have ... mangoes today.',
        solution: '1) some\n2) any\n3) any'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Liste de courses',
        statement: 'Écrire 3 éléments d’une liste de courses en utilisant « a kilo of... », « a bottle of... » et « some... ».',
        solution: 'Exemple : « a kilo of rice, a bottle of oil, some onions and tomatoes. »'
      }
    ],
    memo: [
      'Dénombrable pluriel → How many ?',
      'Indénombrable singulier (water, rice, sugar, money) → How much ?',
      'Affirmation / offre → some ; Négation / question → any.'
    ],
    lexicon: [
      { term: 'Uncountable noun', def: 'Nom qu’on ne peut pas compter directement (toujours au singulier).' },
      { term: 'A loaf of bread', def: 'Un pain (unité pour compter le pain).' }
    ]
  },
  {
    id: '5eme-ang-04-school-rules',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Règles, avenir et santé',
    chapter: 'Lesson 4 : School rules',
    title: 'School rules: must, mustn’t, have to',
    description: 'Exprimer l’obligation et l’interdiction à l’école avec must, mustn’t et have to / don’t have to.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Modals', 'Must / Mustn’t', 'Have to', 'School rules'],
    objectives: [
      'Exprimer une obligation ou une règle avec must et have to.',
      'Exprimer une interdiction stricte avec mustn’t.',
      'Distinguer mustn’t (interdiction) et don’t have to (absence d’obligation).'
    ],
    prerequisites: [
      'Connaître la forme de base des verbes (infinitif sans to).',
      'Connaître le vocabulaire de la salle de classe.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Must et mustn’t : règle stricte et interdiction',
        paragraphs: [
          'Must est un auxiliaire modal invariable : il ne prend jamais -s à he/she/it et est toujours suivi d’une base verbale sans to.',
          'On emploie must pour une obligation forte (« You must listen to the teacher ») et mustn’t (must not) pour une interdiction formelle (« Students mustn’t use phones in class »).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Have to et don’t have to',
        paragraphs: [
          'Have to (has to avec he/she/it) exprime aussi une obligation imposée par un règlement ou les circonstances : « We have to wear our uniform at school. »',
          'Attention : la négation don’t / doesn’t have to ne signifie pas « il est interdit de », mais « ce n’est pas nécessaire / pas obligatoire » !'
        ],
        table: {
          headers: ['Expression', 'Sens', 'Exemple'],
          rows: [
            ['must / have to', 'Obligation', 'You must arrive on time.'],
            ['mustn’t', 'Interdiction', 'You mustn’t cheat during the test.'],
            ['don’t have to', 'Pas obligatoire', 'On Sundays, we don’t have to go to school.']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Ne jamais écrire « must to »',
            body: 'Après must ou mustn’t, il n’y a jamais « to » : on écrit « You must study », et non « You must to study ».'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Règlement intérieur de la classe',
        paragraphs: [
          '« In our classroom, we must respect our classmates, we must keep the room clean, and we mustn’t throw rubbish on the floor. »'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Compléter : « You ... talk loudly in the library. It is forbidden! »',
        options: ['must', 'don’t have to', 'mustn’t', 'have to'],
        correctIndex: 2,
        explanation: '« It is forbidden » = c’est interdit → « mustn’t ».'
      },
      {
        id: 'q2',
        question: 'Compléter : « Tomorrow is a holiday, so we ... wake up early. »',
        options: ['mustn’t', 'don’t have to', 'must', 'has to'],
        correctIndex: 1,
        explanation: 'Ce n’est pas obligatoire (pas besoin) → « don’t have to ».'
      },
      {
        id: 'q3',
        question: 'Quelle phrase est grammaticalement correcte ?',
        options: ['He musts do his homework.', 'He must to do his homework.', 'He must do his homework.', 'He must doing his homework.'],
        correctIndex: 2,
        explanation: 'Must est invariable et suivi directement de la base verbale sans to.'
      },
      {
        id: 'q4',
        question: 'Compléter : « Awa ... wear her school uniform from Monday to Friday. »',
        options: ['have to', 'has to', 'must to', 'musts'],
        correctIndex: 1,
        explanation: 'Avec le sujet singulier Awa (she), have to devient « has to ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Must ou Mustn’t ?',
        statement: 'Compléter : 1) You ... cross the road when the light is red. 2) Students ... do their homework. 3) You ... eat in the science lab.',
        solution: '1) mustn’t\n2) must\n3) mustn’t'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Mustn’t ou Don’t have to ?',
        statement: '1) You ... bring food tomorrow, the school provides lunch. 2) You ... write on the desks!',
        solution: '1) don’t have to (pas nécessaire)\n2) mustn’t (interdit)'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Rédiger 3 règles de classe',
        statement: 'Écrire 2 obligations avec must et 1 interdiction avec mustn’t pour ta classe.',
        solution: 'Exemple : « We must raise our hand before speaking. We must arrive on time. We mustn’t run in the corridors. »'
      }
    ],
    memo: [
      'must / mustn’t + base verbale (jamais de -s, jamais de to).',
      'mustn’t = interdit ; don’t have to = pas obligatoire.'
    ],
    lexicon: [
      { term: 'Forbidden', def: 'Interdit.' },
      { term: 'School uniform', def: 'Tenue scolaire / uniforme.' }
    ]
  },
  {
    id: '5eme-ang-05-talking-about-future',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Règles, avenir et santé',
    chapter: 'Lesson 5 : Talking about the future',
    title: 'Talking about the future: will, going to, present continuous',
    description: 'Exprimer l’avenir en anglais : prédictions et décisions spontanées avec will, intentions et projets avec be going to, et rendez-vous fixés au présent continu.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Future', 'Will', 'Going to', 'Present continuous'],
    objectives: [
      'Utiliser will / won’t pour une prédiction ou une décision prise sur le moment.',
      'Utiliser be going to + V pour exprimer une intention ou un projet déjà décidé.',
      'Utiliser le présent continu avec un repère futur pour un programme fixé.'
    ],
    prerequisites: [
      'Savoir conjuguer be au présent.',
      'Connaître les marqueurs temporels du futur (tomorrow, next week).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Will / won’t : prédiction et décision spontanée',
        paragraphs: [
          'Will est un modal invariable suivi de la base verbale sans to. Sa forme négative contractée est won’t (will not).',
          'On l’utilise pour faire une prédiction (« In 2030, Dakar will have even more solar buses »), une promesse (« I’ll help you! ») ou une décision prise à l’instant.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Be going to + base verbale : projets et évidence',
        paragraphs: [
          'Be going to sert à parler d’une intention déjà réfléchie avant de parler (« Next holidays, I am going to visit my grandparents in Louga ») ou d’un événement imminent visible (« Look at those dark clouds! It’s going to rain »).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Present continuous for future arrangements',
        paragraphs: [
          'Quand un événement est déjà organisé (billet acheté, date fixée avec quelqu’un), on peut employer le présent continu avec un marqueur futur : « We are playing a football match against 5ème C tomorrow at 4 p.m. »'
        ],
        table: {
          headers: ['Forme', 'Usage principal', 'Exemple'],
          rows: [
            ['will + V', 'Prédiction, promesse, décision instantanée', 'I think Senegal will win the match.'],
            ['be going to + V', 'Intention, projet décidé', 'She is going to study medicine.'],
            ['be + V-ing + futur', 'Rendez-vous / programme fixé', 'We are leaving for Saint-Louis on Saturday.']
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quelle est la forme négative contractée de « will not » ?',
        options: ['willn’t', 'won’t', 'wan’t', 'wouldn’t'],
        correctIndex: 1,
        explanation: 'will not se contracte en « won’t ».'
      },
      {
        id: 'q2',
        question: 'Compléter : « Next year, my sister ... learn Spanish. It’s her plan. »',
        options: ['is going to', 'going to', 'will to', 'are going to'],
        correctIndex: 0,
        explanation: 'Projet déjà décidé avec « my sister » (she) → « is going to ».'
      },
      {
        id: 'q3',
        question: '« Look at the sky! It ... rain soon. »',
        options: ['is going to', 'rained', 'rains', 'will to'],
        correctIndex: 0,
        explanation: 'Évidence visible dans le présent (nuages dans le ciel) → « is going to ».'
      },
      {
        id: 'q4',
        question: '« The phone is ringing! — Don’t worry, I ... answer it. »',
        options: ['am going', '’ll (will)', 'answered', 'am answering'],
        correctIndex: 1,
        explanation: 'Décision prise sur le champ au moment où l’on parle → « I’ll » (will).'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Choisir will ou be going to',
        statement: 'Compléter : 1) Maybe it (be) sunny tomorrow. 2) Look at that boy on the chair, he (fall)! 3) Next weekend, we (visit) Gorée Island; we planned it yesterday.',
        solution: '1) will be\n2) is going to fall\n3) are going to visit'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Mettre à la forme négative',
        statement: 'Mettre au négatif : « Moussa will forget his textbook. »',
        solution: 'Moussa won’t forget his textbook.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Tes projets de vacances',
        statement: 'Écrire 3 phrases sur ce que tu vas faire pendant les prochaines vacances avec « I am going to... ».',
        solution: 'Exemple : « During the next holidays, I am going to read two books. I am going to visit my aunt in Kaolack. I am going to play football with my friends. »'
      }
    ],
    memo: [
      'will / won’t + V : prédiction, promesse, décision spontanée.',
      'be going to + V : projet déjà décidé, évidence.',
      'be + V-ing (+ tomorrow) : rendez-vous fixé.'
    ],
    lexicon: [
      { term: 'Arrangement', def: 'Rendez-vous ou programme déjà organisé.' },
      { term: 'Next week', def: 'La semaine prochaine.' }
    ]
  },
  {
    id: '5eme-ang-06-health-and-body',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Règles, avenir et santé',
    chapter: 'Lesson 6 : Health and the body',
    title: 'Health and the body: giving advice',
    description: 'Vocabulaire du corps humain et des maux courants (headache, stomachache, fever), et donner des conseils de santé avec should / shouldn’t et l’impératif.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/anglais',
    tags: ['Health', 'Body parts', 'Should / Shouldn’t', 'Advice'],
    objectives: [
      'Nommer les principales parties du corps et décrire un malaise (I have got a headache / a fever).',
      'Donner un conseil avec should et shouldn’t.',
      'Comprendre et formuler des consignes simples à l’impératif.'
    ],
    prerequisites: [
      'Connaître have got au présent.',
      'Comprendre le fonctionnement des modaux (base verbale sans to).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Parts of the body and common illnesses',
        paragraphs: [
          'Pour dire où l’on a mal, on utilise souvent « I have got a + [nom + ache] » : a headache (mal à la tête), a stomachache (mal au ventre), a toothache (mal aux dents), an earache (mal à l’oreille).',
          'Autres expressions utiles : « I have got a cold » (un rhume), « I have got a fever » (de la fièvre), « My leg hurts » (ma jambe me fait mal).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Giving advice with should / shouldn’t',
        paragraphs: [
          'Pour conseiller quelqu’un (sans l’obliger), on emploie le modal should (devrait) ou shouldn’t (ne devrait pas) suivi d’une base verbale sans to.',
          'Exemple : « You look tired. You should drink water and sleep early. You shouldn’t play in the sun too long. »'
        ],
        table: {
          headers: ['Problème (What’s the matter?)', 'Conseil avec should / shouldn’t'],
          rows: [
            ['I have got a fever.', 'You should see a doctor and rest.'],
            ['I have got a toothache.', 'You shouldn’t eat too many sweets.'],
            ['I feel very tired.', 'You should go to bed early.']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Using the imperative for instructions',
        paragraphs: [
          'Chez le médecin ou à la pharmacie, on utilise souvent l’impératif pour donner des instructions directes : « Take this medicine twice a day », « Drink plenty of water », « Don’t forget to rest! ».'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Comment dit-on « J’ai mal aux dents » en anglais ?',
        options: ['I have got a headache.', 'I have got a toothache.', 'I have got a stomachache.', 'I have got a cold.'],
        correctIndex: 1,
        explanation: '« tooth » = dent → « a toothache » = mal aux dents.'
      },
      {
        id: 'q2',
        question: 'Compléter le conseil : « You have a bad cough. You ... drink cold water. »',
        options: ['should', 'shouldn’t', 'must to', 'can’t to'],
        correctIndex: 1,
        explanation: 'On déconseille de boire froid quand on tousse : « shouldn’t ».'
      },
      {
        id: 'q3',
        question: 'Que demande le médecin quand il dit « What’s the matter? » ?',
        options: ['Quelle heure est-il ?', 'Qu’est-ce qui ne va pas / Qu’avez-vous ?', 'Où habitez-vous ?', 'Quel est votre nom ?'],
        correctIndex: 1,
        explanation: '« What’s the matter? » signifie « Qu’est-ce qui ne va pas ? ».'
      },
      {
        id: 'q4',
        question: 'Compléter l’impératif négatif : « ... go out without a sweater! »',
        options: ['Not', 'No', 'Don’t', 'Doesn’t'],
        correctIndex: 2,
        explanation: 'L’impératif négatif se forme avec « Don’t + base verbale ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Associer malaise et conseil',
        statement: 'Donner un conseil avec should ou shouldn’t pour chaque situation : 1) Ali has a stomachache. 2) Fatou has a headache.',
        solution: '1) Ali shouldn’t eat spicy or heavy food; he should drink clean water and rest.\n2) Fatou should rest in a quiet room and see a nurse if it continues.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Parties du corps',
        statement: 'Traduire en anglais : la tête, la main, le pied, le ventre, les yeux.',
        solution: 'head, hand, foot, stomach, eyes.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Dialogue chez le médecin',
        statement: 'Écrire un dialogue de 4 répliques entre un élève malade et l’infirmier du collège.',
        solution: 'Nurse : « What’s the matter? » — Student : « I have got a headache and a fever. » — Nurse : « You should drink water and rest at home. » — Student : « Thank you! »'
      }
    ],
    memo: [
      'have got a headache / stomachache / toothache / fever / cold.',
      'should / shouldn’t + base verbale = donner un conseil.',
      'Impératif : V / Don’t + V.'
    ],
    lexicon: [
      { term: 'Fever', def: 'Fièvre.' },
      { term: 'Medicine', def: 'Médicament.' }
    ]
  }
];
