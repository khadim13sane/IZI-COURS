/**
 * 6ème Anglais — Lot 1 (Leçons 1 à 3).
 * Rédaction originale Daraji · Progression alignée sur Sama Cours
 * (https://samacours.com/programmes/6eme/anglais).
 */

export const LESSONS_6EME_ANGLAIS_PART1 = [
  {
    id: '6eme-ang-01-hello-salutations',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Se présenter et vivre à l’école',
    chapter: 'Partie 1 · Leçon 1',
    title: 'Hello ! Salutations, présentations et alphabet',
    description: 'Saluer selon le moment de la journée, se présenter, épeler son nom, to be au présent et adjectifs possessifs.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'presentations'],
    objectives: [
      'Saluer poliment en anglais selon le moment de la journée (Good morning, Good afternoon, Good evening).',
      'Se présenter, demander le prénom d’un camarade et épeler un nom avec l’alphabet anglais.',
      'Conjuguer le verbe to be (être) au présent simple et utiliser les adjectifs possessifs (my, your, his, her).'
    ],
    prerequisites: ['Aucun prérequis en anglais (début du cycle moyen).'],
    sections: [
      {
        id: 'sec-6a1-greetings',
        title: '1. Saluer, se présenter et épeler son nom',
        paragraphs: [
          'En cours d’anglais au collège au Sénégal, on commence par apprendre à saluer le professeur et ses camarades selon l’heure, puis à dire son nom et à l’épeler.'
        ],
        table: {
          headers: ['Expression anglaise', 'Signification en français', 'Moment / Usage'],
          rows: [
            ['Good morning!', 'Bonjour !', 'Le matin (avant 12 h)'],
            ['Good afternoon!', 'Bonjour ! (après-midi)', 'De 12 h à environ 18 h'],
            ['Good evening! / Goodbye!', 'Bonsoir ! / Au revoir !', 'Le soir / Pour prendre congé'],
            ['Hello! / Hi!', 'Bonjour ! / Salut !', 'À tout moment (entre amis : Hi!)'],
            ['What is your name? — My name is Awa.', 'Comment t’appelles-tu ? — Je m’appelle Awa.', 'Se présenter'],
            ['How do you spell it?', 'Comment cela s’épelle-t-il ?', 'Épeler lettre par lettre']
          ]
        },
        callouts: [
          {
            type: 'exemple',
            title: 'Dialogue original (à Dakar)',
            body: 'Moussa : Good morning! I am Moussa. What is your name?\nFatou : Good morning, Moussa! My name is Fatou.\nMoussa : Nice to meet you, Fatou. How do you spell your name?\nFatou : F - A - T - O - U.'
          }
        ]
      },
      {
        id: 'sec-6a1-grammar',
        title: '2. Le verbe to be au présent, les adjectifs possessifs et l’alphabet',
        paragraphs: [
          'En anglais, il ne faut jamais oublier le pronom sujet devant le verbe (I am, you are, he/she is…). Les adjectifs possessifs s’accordent avec le possesseur (his pour un garçon, her pour une fille) et non avec l’objet possédé.',
          'Pour épeler un prénom sénégalais (A-W-A, M-O-U-S-S-A), entraîne-toi à bien prononcer les voyelles anglaises qui prêtent à confusion : A [eɪ], E [iː], I [aɪ], O [əʊ], U [juː].'
        ],
        table: {
          headers: ['Pronom sujet', 'To be (forme pleine / contractée)', 'Adjectif possessif'],
          rows: [
            ['I (je)', 'I am / I’m', 'my (mon, ma, mes)'],
            ['You (tu / vous)', 'You are / You’re', 'your (ton, ta, votre…)'],
            ['He / She / It', 'He is (He’s) / She is (She’s) / It is (It’s)', 'his (son/sa à lui) / her (son/sa à elle) / its'],
            ['We / They', 'We are (We’re) / They are (They’re)', 'our (notre) / their (leur)']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne confonds pas « Good evening! » (pour saluer le soir) et « Good night! » (uniquement pour souhaiter bonne nuit avant de dormir).\n2) Le pronom « I » (je) prend TOUJOURS une majuscule en anglais, même au milieu d’une phrase !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6a1-1', question: 'Que dit-on pour saluer son professeur à 9 heures du matin ?', options: ['Good evening!', 'Good morning!', 'Good night!'], correctIndex: 1, explanation: 'Le matin, on salue par « Good morning! » (« Good night! » sert uniquement avant d’aller dormir).' },
      { id: 'q-6a1-2', question: 'Complétez : « She … my friend. … name is Mariama. »', options: ['is / Her', 'are / His', 'am / My'], correctIndex: 0, explanation: 'Avec « She » (elle), on emploie « is » et l’adjectif possessif féminin « Her ».' },
      { id: 'q-6a1-3', question: 'Comment demande-t-on à quelqu’un d’épeler son nom ?', options: ['How old are you?', 'How do you spell your name?', 'Where are you?'], correctIndex: 1, explanation: '« How do you spell…? » signifie « Comment épelles-tu… ? ».' },
      { id: 'q-6a1-4', question: 'Quelle est la forme correcte de « to be » avec « They » ?', options: ['They is', 'They are', 'They am'], correctIndex: 1, explanation: 'Au pluriel (we, you, they), « to be » devient « are ».' }
    ],
    exercises: [
      { id: 'ex-6a1-1', title: 'Exercice 1 — Compléter avec am, is ou are', statement: 'Complète :\na) I … in 6ème.\nb) Samba … a student.\nc) Awa and Fatou … friends.', solution: 'a) I am in 6ème.\nb) Samba is a student.\nc) Awa and Fatou are friends.' },
      { id: 'ex-6a1-2', title: 'Exercice 2 — Choisir my, your, his ou her', statement: 'Complète : « This is my brother. … name is Ibrahima. And this is my sister. … name is Coumba. »', solution: '« This is my brother. His name is Ibrahima. And this is my sister. Her name is Coumba. »' },
      { id: 'ex-6a1-3', title: 'Exercice 3 — Écrire une courte présentation', statement: 'Écris 3 phrases en anglais pour te présenter (salutation, prénom, classe).', solution: 'Exemple : « Good morning! My name is Cheikh. I am in 6ème. »' }
    ],
    memo: ['I am, You are, He/She/It is, We/They are.', 'His = à lui (garçon) ; Her = à elle (fille).'],
    lexicon: [{ term: 'To spell', def: 'Épeler un mot lettre par lettre.' }]
  },

  {
    id: '6eme-ang-02-classroom',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Se présenter et vivre à l’école',
    chapter: 'Partie 1 · Leçon 2',
    title: 'À l’école : ma salle de classe',
    description: 'Objets de la classe et couleurs, consignes à l’impératif, démonstratifs (this, that, these, those) et prépositions (on, in, under).',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'ecole'],
    objectives: [
      'Nommer les objets courants de la salle de classe et les couleurs en anglais.',
      'Comprendre et utiliser les consignes de classe à l’impératif.',
      'Employer les démonstratifs this / that / these / those et les prépositions de lieu in / on / under.'
    ],
    prerequisites: ['Savoir saluer et utiliser to be au présent (Leçon 1).'],
    sections: [
      {
        id: 'sec-6a2-vocab',
        title: '1. Objets de la classe, couleurs et consignes',
        paragraphs: [
          'En classe de 6ème, le professeur donne les consignes directement en anglais à l’impératif : « Stand up! » (Levez-vous !), « Sit down! » (Asseyez-vous !), « Open your books! » (Ouvrez vos livres !), « Listen! » (Écoutez !).',
          'Pour décrire un objet par sa couleur, l’adjectif se place toujours avant le nom : « a blue pen », « a red bag », « a green ruler ».'
        ],
        table: {
          headers: ['Mot / Expression', 'Traduction', 'Exemple'],
          rows: [
            ['a pen / a pencil / a ruler', 'un stylo / un crayon / une règle', 'My pen is blue.'],
            ['a book / a notebook / a bag', 'un livre / un cahier / un sac', 'Open your notebook!'],
            ['a desk / a chair / the board', 'un bureau / une chaise / le tableau', 'Look at the board!'],
            ['on / in / under', 'sur / dans / sous', 'The book is on the desk. The pen is in the bag.']
          ]
        }
      },
      {
        id: 'sec-6a2-grammar',
        title: '2. Démonstratifs (this/that/these/those) et prépositions de lieu',
        paragraphs: [
          'Pour montrer un objet de la classe, on choisit le démonstratif selon la distance (proche ou éloigné) et le nombre (singulier ou pluriel). Pour situer cet objet, on utilise les prépositions in (dans), on (sur) et under (sous).'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Démonstratifs : proche ou éloigné ?',
            body: '• Proche (ici) : this (singulier : this book) / these (pluriel : these books).\n• Éloigné (là-bas) : that (singulier : that door) / those (pluriel : those chairs).'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) À l’impératif négatif (interdiction), on ajoute « Don’t » devant le verbe : « Don’t talk! » (Ne parlez pas !).\n2) Ne confonds pas « book » (livre) et « notebook » (cahier) !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6a2-1', question: 'Que signifie « Open your notebook! » ?', options: ['Ferme la porte !', 'Ouvre ton cahier !', 'Lève-toi !'], correctIndex: 1, explanation: '« Open » = ouvre ; « notebook » = cahier.' },
      { id: 'q-6a2-2', question: 'Comment dit-on « Le stylo est sous la chaise » ?', options: ['The pen is on the chair.', 'The pen is under the chair.', 'The pen is in the chair.'], correctIndex: 1, explanation: '« Under » signifie « sous ».' },
      { id: 'q-6a2-3', question: 'Quel démonstratif utilise-t-on pour désigner plusieurs cahiers proches de soi ?', options: ['this', 'these', 'that'], correctIndex: 1, explanation: '« These » est le pluriel proche (« ces …-ci »).' },
      { id: 'q-6a2-4', question: 'Comment dit-on « un tableau noir » en anglais ?', options: ['a blackboard', 'a red ruler', 'a blue bag'], correctIndex: 0, explanation: 'En anglais, l’adjectif de couleur se place avant le nom (a black board / blackboard).' }
    ],
    exercises: [
      { id: 'ex-6a2-1', title: 'Exercice 1 — Traduire les consignes', statement: 'Traduire en français : a) Stand up!  b) Be quiet!  c) Write in your notebook!', solution: 'a) Lève-toi / Levez-vous !  b) Silence / Tais-toi !  c) Écris dans ton cahier !' },
      { id: 'ex-6a2-2', title: 'Exercice 2 — Compléter avec on, in ou under', statement: 'a) The ruler is … the bag (dans).\nb) The book is … the table (sur).\nc) The cat is … the desk (sous).', solution: 'a) in  b) on  c) under.' },
      { id: 'ex-6a2-3', title: 'Exercice 3 — Singulier → Pluriel', statement: 'Mets au pluriel : « This pen is red. »', solution: '« These pens are red. »' }
    ],
    memo: ['On = sur ; In = dans ; Under = sous.', 'This/These (proche) vs That/Those (éloigné).'],
    lexicon: [{ term: 'Classroom', def: 'Salle de classe.' }]
  },

  {
    id: '6eme-ang-03-numbers-nationality',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Se présenter et vivre à l’école',
    chapter: 'Partie 1 · Leçon 3',
    title: 'Qui suis-je ? Nombres, adresse, téléphone et nationalité',
    description: 'Nombres cardinaux et ordinaux, pays et nationalités (Senegal / Senegalese), Where are you from ? et pronoms personnels.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'identite'],
    objectives: [
      'Compter en anglais (1 à 100) et utiliser les premiers nombres ordinaux (1st, 2nd, 3rd…).',
      'Dire son âge, son numéro de téléphone et son adresse.',
      'Demander et indiquer son pays et sa nationalité (Senegal / Senegalese).'
    ],
    prerequisites: ['Connaître to be au présent (Leçon 1).'],
    sections: [
      {
        id: 'sec-6a3-nums',
        title: '1. Nombres cardinaux, ordinaux et téléphone',
        paragraphs: [
          'Les nombres de 13 à 19 se terminent par -teen (thirteen, fourteen, fifteen…), tandis que les dizaines se terminent par -ty (twenty, thirty, forty, fifty…). Pour donner un numéro de téléphone, on lit les chiffres un par un (0 se lit « oh » ou « zero »).',
          'Les nombres ordinaux servent à indiquer un rang ou une date : 1st (first), 2nd (second), 3rd (third), puis on ajoute -th (4th fourth, 5th fifth, 6th sixth…).'
        ],
        table: {
          headers: ['Question', 'Réponse modèle'],
          rows: [
            ['How old are you?', 'I am twelve (years old).'],
            ['Where are you from?', 'I am from Senegal. I am Senegalese.'],
            ['Where do you live?', 'I live in Dakar / Saint-Louis.'],
            ['What is your phone number?', 'It is 77 412 30 05.']
          ]
        }
      },
      {
        id: 'sec-6a3-origin',
        title: '2. Dire son âge, son pays et sa nationalité',
        paragraphs: [
          'En anglais, pour donner son âge, on utilise TOUJOURS le verbe to be (être) et non have (avoir) : « I am eleven years old » (et jamais *I have 11 years).',
          'Pour parler de son origine : « Where are you from? — I am from Senegal, I am Senegalese. »'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Les noms de pays ET les nationalités prennent toujours une MAJUSCULE en anglais : Senegal, Senegalese, Mali, Malian, France, French, England, English.\n2) Ne dis jamais « I have 12 years » : dis toujours « I am 12 years old ».'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6a3-1', question: 'Comment dit-on « J’ai 11 ans » en anglais ?', options: ['I have 11 years.', 'I am 11 years old.', 'I is 11.'], correctIndex: 1, explanation: 'Pour l’âge, on emploie toujours « to be » : I am 11 years old.' },
      { id: 'q-6a3-2', question: 'Quelle est la nationalité correspondant à « Senegal » ?', options: ['Senegalese', 'Senegali', 'Senegaler'], correctIndex: 0, explanation: 'On écrit « Senegalese » avec une majuscule.' },
      { id: 'q-6a3-3', question: 'Comment écrit-on « 1st » en toutes lettres ?', options: ['one', 'first', 'second'], correctIndex: 1, explanation: '1st = first (premier), 2nd = second (deuxième), 3rd = third (troisième).' },
      { id: 'q-6a3-4', question: 'Que demande « Where are you from? » ?', options: ['Quel âge as-tu ?', 'D’où viens-tu ?', 'Comment t’appelles-tu ?'], correctIndex: 1, explanation: '« Where are you from? » demande le pays ou la ville d’origine.' }
    ],
    exercises: [
      { id: 'ex-6a3-1', title: 'Exercice 1 — Écrire les nombres en lettres', statement: 'Écris en anglais : 7 ; 12 ; 15 ; 20 ; 1er.', solution: 'seven ; twelve ; fifteen ; twenty ; first.' },
      { id: 'ex-6a3-2', title: 'Exercice 2 — Pays et nationalités', statement: 'Complète : « Aminata is from Senegal, she is … . John is from England, he is … . »', solution: '« Aminata is from Senegal, she is Senegalese. John is from England, he is English. »' },
      { id: 'ex-6a3-3', title: 'Exercice 3 — Fiche d’identité en anglais', statement: 'Rédige 4 phrases pour te présenter : prénom, âge, pays/nationalité et ville où tu habites.', solution: 'Exemple : « My name is Ousmane. I am 12 years old. I am from Senegal, I am Senegalese. I live in Thiès. »' }
    ],
    memo: ['Âge : I am … years old (avec to be).', 'Pays et nationalités prennent une majuscule (Senegal, Senegalese).'],
    lexicon: [{ term: 'Nationality', def: 'Nationalité (ex. Senegalese).' }]
  }
];
