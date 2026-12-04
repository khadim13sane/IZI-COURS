/**
 * 6ème Anglais — Fin du programme (Leçons 11 à 16).
 * Rédaction originale Daraji · Progression alignée sur Sama Cours
 * (https://samacours.com/programmes/6eme/anglais).
 */

export const LESSONS_6EME_ANGLAIS_PART3 = [
  {
    id: '6eme-ang-11-present-continuous',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Parler de ce qui se passe, du temps et de la santé',
    chapter: 'Partie 3 · Leçon 11',
    title: 'Que fais-tu ? Le présent continu',
    description: 'Be + verbe en -ing, décrire une image ou une action en cours, différence entre présent simple et présent continu.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'grammaire'],
    objectives: [
      'Former le présent continu (am / is / are + verbe-ing) aux formes affirmative, négative et interrogative.',
      'Décrire ce qui se passe en ce moment même (now, right now, look!) ou sur une image.',
      'Choisir entre présent simple (habitude) et présent continu (action en cours).'
    ],
    prerequisites: ['Connaître to be au présent et le présent simple (Leçons 1 et 9).'],
    sections: [
      {
        id: 'sec-6a11-ing',
        title: '1. Be + -ing : l’action en train de se dérouler',
        paragraphs: [
          'Quand on regarde par la fenêtre ou qu’on décrit une photo, on emploie le présent continu : « Look! The pupils are playing football right now. »'
        ],
        formula: 'Sujet + am / is / are + Base verbale-ing   |   Négatif : am not / isn’t / aren’t + V-ing',
        table: {
          headers: ['Présent simple (habitude)', 'Présent continu (en ce moment)'],
          rows: [
            ['Every day, Awa walks to school.', 'Today, Awa is taking the bus.'],
            ['Mots-clés : always, often, every day', 'Mots-clés : now, at the moment, Look!']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q-6a11-1', question: 'Complétez : « Look! Samba … a letter now. »', options: ['writes', 'is writing', 'write'], correctIndex: 1, explanation: '« Look! » et « now » indiquent une action en cours → is writing.' },
      { id: 'q-6a11-2', question: 'Quelle est la bonne orthographe de « run + -ing » ?', options: ['runing', 'running', 'runeing'], correctIndex: 1, explanation: 'Verbe court consonne-voyelle-consonne : on double le n → running.' },
      { id: 'q-6a11-3', question: 'Mettez à la forme négative : « They are listening to the radio. »', options: ['They aren’t listening to the radio.', 'They don’t listening.', 'They isn’t listening.'], correctIndex: 0, explanation: 'La négation porte sur l’auxiliaire be : aren’t listening.' },
      { id: 'q-6a11-4', question: 'Quelle phrase exprime une habitude ?', options: ['I am reading now.', 'I read every evening.', 'I am eating at the moment.'], correctIndex: 1, explanation: '« Every evening » marque la répétition → présent simple.' }
    ],
    exercises: [
      { id: 'ex-6a11-1', title: 'Exercice 1 — Former le présent continu', statement: 'Mets au présent continu : a) She (cook) rice now.  b) We (study) English at the moment.', solution: 'a) She is cooking rice now.  b) We are studying English at the moment.' },
      { id: 'ex-6a11-2', title: 'Exercice 2 — Simple ou continu ?', statement: 'Choisis : « Usually, Moussa (plays / is playing) basketball on Saturdays, but today he (does / is doing) his homework. »', solution: 'Usually → plays ; today (en ce moment) → is doing.' },
      { id: 'ex-6a11-3', title: 'Exercice 3 — Décrire une scène', statement: 'Décris en 2 phrases au présent continu ce que font deux personnes autour de toi (ou imaginées).', solution: 'Exemple : « My mother is preparing dinner in the kitchen, and my brother is reading his lesson. »' }
    ],
    memo: ['Présent continu = am/is/are + V-ing (action en cours).', 'Présent simple = habitude (every day, always).'],
    lexicon: [{ term: 'Right now', def: 'En ce moment même.' }]
  },

  {
    id: '6eme-ang-12-market',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Parler de ce qui se passe, du temps et de la santé',
    chapter: 'Partie 3 · Leçon 12',
    title: 'Faire des achats au marché',
    description: 'How much is it ?, Can I have… ?, I’d like…, How much / How many et dialogue client-vendeur.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'marche'],
    objectives: [
      'Demander poliment un article et son prix (Can I have… ?, I’d like…, How much is it ?).',
      'Distinguer How much (prix et indénombrables) et How many (pluriels dénombrables).',
      'Jouer ou rédiger un court dialogue entre un client et un vendeur au marché.'
    ],
    prerequisites: ['Connaître les nombres, les aliments et some/any (Leçons 3 et 8).'],
    sections: [
      {
        id: 'sec-6a12-shop',
        title: '1. Dialogue au marché et emploi de How much / How many',
        paragraphs: [
          'Pour demander le prix, on utilise toujours How much is it? (singulier) ou How much are they? (pluriel). Pour compter des objets précis, on utilise How many.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Dialogue original (au marché de Sandaga)',
            body: 'Seller : Good morning! Can I help you?\nFatou : Yes, please. I’d like two kilos of mangoes. How much are they?\nSeller : They are 1,500 CFA francs.\nFatou : Here you are. Thank you!\nSeller : You’re welcome!'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6a12-1', question: 'Comment demande-t-on « Combien coûte ce sac ? » ?', options: ['How many is this bag?', 'How much is this bag?', 'What time is this bag?'], correctIndex: 1, explanation: 'Pour demander un prix, on utilise « How much is…? ».' },
      { id: 'q-6a12-2', question: 'Complétez : « … oranges would you like? — Five, please. »', options: ['How much', 'How many', 'How old'], correctIndex: 1, explanation: '« Oranges » est un pluriel comptable → How many.' },
      { id: 'q-6a12-3', question: 'Que signifie « I’d like… » ?', options: ['Je voudrais…', 'Je déteste…', 'Je cours…'], correctIndex: 0, explanation: '« I’d like » (I would like) est une formule polie pour commander ou demander.' },
      { id: 'q-6a12-4', question: 'Comment répond-on poliment à « Thank you! » ?', options: ['You’re welcome!', 'Goodbye!', 'How much!'], correctIndex: 0, explanation: '« You’re welcome! » signifie « De rien / Je vous en prie ».' }
    ],
    exercises: [
      { id: 'ex-6a12-1', title: 'Exercice 1 — How much ou How many', statement: 'Complète : a) … water do you need?  b) … bananas do you want?  c) … is this shirt?', solution: 'a) How much  b) How many  c) How much.' },
      { id: 'ex-6a12-2', title: 'Exercice 2 — Remettre le dialogue en ordre', statement: '1) Here you are.  2) Good morning! Can I help you?  3) It’s 500 CFA.  4) Yes, I’d like a notebook. How much is it?', solution: 'Ordre : 2 → 4 → 3 → 1.' },
      { id: 'ex-6a12-3', title: 'Exercice 3 — Écrire un mini-dialogue', statement: 'Écris un dialogue de 4 répliques pour acheter 3 stylos.', solution: 'Seller: Can I help you? / Client: I’d like three pens, please. How much are they? / Seller: They are 300 CFA francs. / Client: Here you are, thank you!' }
    ],
    memo: ['Prix = How much is it / are they?', 'Quantité comptable = How many + pluriel.'],
    lexicon: [{ term: 'Customer / Seller', def: 'Client / Vendeur.' }]
  },

  {
    id: '6eme-ang-13-weather-seasons',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Parler de ce qui se passe, du temps et de la santé',
    chapter: 'Partie 3 · Leçon 13',
    title: 'Le temps qu’il fait et les saisons',
    description: 'It’s hot, it’s sunny, it’s raining, saison sèche / saison des pluies au Sénégal et sensations (I’m hungry, I’m cold).',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'meteo'],
    objectives: [
      'Demander et décrire la météo (What’s the weather like? It’s sunny, hot, windy, cloudy, raining).',
      'Parler des deux grandes saisons au Sénégal (dry season / rainy season).',
      'Exprimer des sensations avec to be (I’m hungry, thirsty, hot, cold, tired).'
    ],
    prerequisites: ['Connaître to be et les mois de l’année (Leçons 1 et 5).'],
    sections: [
      {
        id: 'sec-6a13-weather',
        title: '1. La météo, les saisons et les sensations',
        paragraphs: [
          'Au Sénégal, l’année compte deux grandes saisons : la saison sèche (the dry season, de novembre à mai) et la saison des pluies / hivernage (the rainy season, de juin à octobre).',
          'Attention : en français on dit « J’ai faim / J’ai chaud », mais en anglais on utilise to be (être) : « I am hungry », « I am thirsty », « I am hot », « I am cold ».'
        ],
        table: {
          headers: ['Expression météo / sensation', 'Traduction'],
          rows: [
            ['What’s the weather like today?', 'Quel temps fait-il aujourd’hui ?'],
            ['It’s sunny / It’s hot / It’s windy.', 'Il y a du soleil / Il fait chaud / Il y a du vent.'],
            ['It’s cloudy / It’s raining.', 'C’est nuageux / Il pleut.'],
            ['I’m hungry / I’m thirsty / I’m tired.', 'J’ai faim / J’ai soif / Je suis fatigué(e).']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q-6a13-1', question: 'Comment dit-on « J’ai soif » en anglais ?', options: ['I have thirsty.', 'I am thirsty.', 'I am hungry.'], correctIndex: 1, explanation: 'En anglais, les sensations utilisent « to be » : I am thirsty (soif) / I am hungry (faim).' },
      { id: 'q-6a13-2', question: 'Comment appelle-t-on la saison des pluies en anglais ?', options: ['The dry season', 'The rainy season', 'The cold season'], correctIndex: 1, explanation: '« Rainy » vient de « rain » (pluie) : the rainy season.' },
      { id: 'q-6a13-3', question: 'Que signifie « It’s windy » ?', options: ['Il pleut', 'Il y a du vent', 'Il fait froid'], correctIndex: 1, explanation: '« Wind » = vent ; « windy » = venteux.' },
      { id: 'q-6a13-4', question: 'Quelle question pose-t-on pour connaître la météo ?', options: ['What’s the weather like?', 'How old is the weather?', 'Where is the sun?'], correctIndex: 0, explanation: '« What’s the weather like? » = Quel temps fait-il ?' }
    ],
    exercises: [
      { id: 'ex-6a13-1', title: 'Exercice 1 — Traduire', statement: 'Traduire en anglais : a) Il fait chaud aujourd’hui.  b) J’ai faim.', solution: 'a) It’s hot today.  b) I’m hungry.' },
      { id: 'ex-6a13-2', title: 'Exercice 2 — Saisons au Sénégal', statement: 'Complète : « In Senegal, from June to October, it is the … season and it often … . »', solution: '« rainy » / « rains ».' },
      { id: 'ex-6a13-3', title: 'Exercice 3 — Bulletin météo', statement: 'Écris 2 phrases pour décrire le temps dans ta ville aujourd’hui.', solution: 'Exemple : « Today in Dakar, it is sunny and warm. It is not raining. »' }
    ],
    memo: ['Sensations avec to be : I’m hungry, thirsty, hot, cold.', 'Dry season / Rainy season.'],
    lexicon: [{ term: 'Weather', def: 'Le temps qu’il fait (météo).' }]
  },

  {
    id: '6eme-ang-14-health-modals',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Parler de ce qui se passe, du temps et de la santé',
    chapter: 'Partie 3 · Leçon 14',
    title: 'La santé : can, must et may',
    description: 'Maux courants (headache, fever, stomachache), modaux can, may, must / mustn’t, permission et consignes.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'sante', 'modaux'],
    objectives: [
      'Dire où l’on a mal (I have a headache, a fever, a stomachache, a cough).',
      'Employer les auxiliaires modaux can (capacité/permission), may (permission polie) et must / mustn’t (obligation / interdiction).',
      'Savoir que les modaux sont invariables et suivis de la base verbale sans « to ».'
    ],
    prerequisites: ['Connaître les parties du corps (Leçon 10).'],
    sections: [
      {
        id: 'sec-6a14-mod',
        title: '1. Modaux (can, may, must) et vocabulaire de la santé',
        paragraphs: [
          'Les auxiliaires modaux (can, may, must) ne prennent JAMAIS de -s à la 3e personne et sont suivis directement du verbe sans « to » : « He must see a doctor » (et jamais *He musts to see).'
        ],
        table: {
          headers: ['Modal', 'Sens', 'Exemple'],
          rows: [
            ['can / can’t', 'capacité ou permission courante', 'I can swim. / Can I open the window?'],
            ['may', 'permission très polie (en classe)', 'May I go out, please?'],
            ['must / mustn’t', 'obligation / interdiction stricte', 'You must wash your hands. / You mustn’t drink dirty water.']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q-6a14-1', question: 'Quelle phrase est grammaticalement correcte ?', options: ['She musts drink clean water.', 'She must drink clean water.', 'She must to drink clean water.'], correctIndex: 1, explanation: 'Un modal est invariable et suivi directement de la base verbale sans « to ».' },
      { id: 'q-6a14-2', question: 'Comment demander poliment au professeur la permission d’entrer ?', options: ['May I come in, please?', 'Must I come in?', 'I have a fever.'], correctIndex: 0, explanation: '« May I come in, please? » est la formule polie en classe.' },
      { id: 'q-6a14-3', question: 'Que signifie « I have a headache » ?', options: ['J’ai mal à la tête', 'J’ai mal au pied', 'J’ai faim'], correctIndex: 0, explanation: '« Head » = tête ; « -ache » = douleur → mal de tête.' },
      { id: 'q-6a14-4', question: 'Complétez : « You … sleep under a mosquito net to prevent malaria. »', options: ['must', 'mustn’t', 'can’t'], correctIndex: 0, explanation: 'C’est une recommandation / obligation forte → must.' }
    ],
    exercises: [
      { id: 'ex-6a14-1', title: 'Exercice 1 — Choisir can, may ou must / mustn’t', statement: 'Complète : a) … I go to the toilet, Madam?  b) You … eat unwashed fruit.  c) Awa … speak English well.', solution: 'a) May  b) mustn’t  c) can.' },
      { id: 'ex-6a14-2', title: 'Exercice 2 — Vocabulaire santé', statement: 'Traduire : a) a fever  b) a stomachache  c) see a doctor.', solution: 'a) une fièvre  b) un mal de ventre  c) consulter un médecin.' },
      { id: 'ex-6a14-3', title: 'Exercice 3 — Règles d’hygiène', statement: 'Écris 2 règles de santé avec « You must… » et « You mustn’t… ».', solution: 'Exemple : « You must wash your hands with soap. You mustn’t drink dirty water. »' }
    ],
    memo: ['Modaux (can, may, must) : invariables + base verbale sans « to ».', 'Must = obligation ; Mustn’t = interdiction.'],
    lexicon: [{ term: 'Headache / Fever', def: 'Mal de tête / Fièvre.' }]
  },

  {
    id: '6eme-ang-15-past-simple',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Raconter le passé et parler de l’avenir',
    chapter: 'Partie 4 · Leçon 15',
    title: 'Le week-end dernier : le prétérit simple',
    description: 'Was et were, verbes réguliers en -ed, premiers verbes irréguliers, forme négative/interrogative avec did et prononciation de -ed.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'passe'],
    objectives: [
      'Conjuguer to be au prétérit (was / were).',
      'Former le prétérit des verbes réguliers (+ -ed) et connaître quelques verbes irréguliers fréquents (go → went, have → had, see → saw, do → did, eat → ate).',
      'Poser des questions et faire des phrases négatives au passé avec did / didn’t + base verbale.'
    ],
    prerequisites: ['Connaître le présent simple et la notion de passé (Leçon 9).'],
    sections: [
      {
        id: 'sec-6a15-past',
        title: '1. Raconter un événement passé (yesterday, last weekend)',
        paragraphs: [
          'Pour raconter ce qu’on a fait hier (yesterday) ou le week-end dernier (last weekend), on utilise le prétérit simple.'
        ],
        table: {
          headers: ['Verbe', 'Prétérit affirmatif', 'Négatif / Question'],
          rows: [
            ['to be', 'I/He/She was · You/We/They were', 'wasn’t / weren’t · Was he…?'],
            ['Verbes réguliers (play, visit, watch)', 'played, visited, watched (+ -ed)', 'didn’t play · Did you play?'],
            ['Verbes irréguliers (go, have, see)', 'went, had, saw', 'didn’t go · Did you go?']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Attention — Après did / didn’t, le verbe reste à la base !',
            body: 'On écrit : « I didn’t go to the beach » (et JAMAIS *I didn’t went) et « Did you watch the match? » (et JAMAIS *Did you watched).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6a15-1', question: 'Complétez : « Last Sunday, we … at our grandmother’s house. »', options: ['was', 'were', 'are'], correctIndex: 1, explanation: 'Avec « we » au prétérit, « to be » devient « were ».' },
      { id: 'q-6a15-2', question: 'Quel est le prétérit du verbe irrégulier « go » ?', options: ['goed', 'went', 'goes'], correctIndex: 1, explanation: '« Go » est irrégulier : go → went.' },
      { id: 'q-6a15-3', question: 'Mettez au négatif : « Moussa visited Saint-Louis. »', options: ['Moussa didn’t visit Saint-Louis.', 'Moussa didn’t visited Saint-Louis.', 'Moussa don’t visit.'], correctIndex: 0, explanation: 'Après « didn’t », le verbe revient à la base verbale : didn’t visit.' },
      { id: 'q-6a15-4', question: 'Comment forme-t-on une question au prétérit avec « play » ?', options: ['Do you played?', 'Did you play?', 'Did you played?'], correctIndex: 1, explanation: 'Did + sujet + base verbale : « Did you play? ».' }
    ],
    exercises: [
      { id: 'ex-6a15-1', title: 'Exercice 1 — Was ou were', statement: 'Complète : a) Yesterday, I … happy.  b) My parents … in Kaolack last week.', solution: 'a) was  b) were.' },
      { id: 'ex-6a15-2', title: 'Exercice 2 — Réguliers et irréguliers', statement: 'Mets au prétérit : « On Saturday, Awa (visit) her aunt and (go) to the market. She (buy → bought) fresh mangoes. »', solution: '« On Saturday, Awa visited her aunt and went to the market. She bought fresh mangoes. »' },
      { id: 'ex-6a15-3', title: 'Exercice 3 — Mon week-end dernier', statement: 'Écris 3 phrases au prétérit pour raconter ton dernier week-end.', solution: 'Exemple : « Last weekend, I played football with my friends. On Sunday, I helped my mother and I revised my lessons. »' }
    ],
    memo: ['Be au passé : was / were.', 'Did / didn’t + base verbale (jamais de -ed ni forme irrégulière après did !).'],
    lexicon: [{ term: 'Last weekend / Yesterday', def: 'Le week-end dernier / Hier.' }]
  },

  {
    id: '6eme-ang-16-future-projects',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Raconter le passé et parler de l’avenir',
    chapter: 'Partie 4 · Leçon 16',
    title: 'Projets et fêtes : going to et mots de liaison',
    description: 'Be going to (futur proche / projets), mots de liaison (first, next, then, finally ; and, so, but, because) et offres polies.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'futur'],
    objectives: [
      'Exprimer un projet ou une intention future avec be going to + base verbale.',
      'Organiser un récit ou un programme avec les connecteurs : first, next, then, finally, and, so, but, because.',
      'Faire, accepter ou refuser poliment une invitation ou une offre.'
    ],
    prerequisites: ['Connaître to be au présent (Leçon 1).'],
    sections: [
      {
        id: 'sec-6a16-fut',
        title: '1. Exprimer ses projets avec be going to',
        paragraphs: [
          'Pour parler de ce qu’on a décidé de faire demain (tomorrow) ou pendant les prochaines vacances (next holidays), on utilise am / is / are + going to + base verbale : « Next month, we are going to visit Gorée Island! »'
        ],
        table: {
          headers: ['Connecteur / Formule', 'Rôle', 'Exemple'],
          rows: [
            ['First, … Next, … Then, … Finally, …', 'Ordonner les étapes', 'First, we are going to clean the room, then we are going to decorate it.'],
            ['and / but / so / because', 'Relier (et / mais / donc / car)', 'I am happy because we are going to have a party!'],
            ['Would you like some juice?', 'Proposer / Inviter poliment', 'Yes, please! / No, thank you.']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q-6a16-1', question: 'Complétez : « Tomorrow, Fatou … visit her cousin in Thiès. »', options: ['is going to', 'are going to', 'going to'], correctIndex: 0, explanation: 'Avec « Fatou » (she), on écrit « is going to + base verbale ».' },
      { id: 'q-6a16-2', question: 'Quel mot de liaison signifie « parce que » ?', options: ['so', 'because', 'finally'], correctIndex: 1, explanation: '« Because » introduit la cause ; « so » introduit la conséquence (« donc »).' },
      { id: 'q-6a16-3', question: 'Comment accepter poliment une offre (« Would you like some tea? ») ?', options: ['Yes, please.', 'No, I am.', 'Yes, I going.'], correctIndex: 0, explanation: '« Yes, please. » (Oui, s’il vous plaît) / « No, thank you. » (Non, merci).' },
      { id: 'q-6a16-4', question: 'Quel connecteur annonce la dernière étape d’un programme ?', options: ['First', 'Finally', 'Because'], correctIndex: 1, explanation: '« Finally » signifie « enfin / pour finir ».' }
    ],
    exercises: [
      { id: 'ex-6a16-1', title: 'Exercice 1 — Construire avec be going to', statement: 'Complète : a) I (play) football tomorrow.  b) They (celebrate) Tabaski with their grandparents.', solution: 'a) I am going to play football tomorrow.  b) They are going to celebrate Tabaski with their grandparents.' },
      { id: 'ex-6a16-2', title: 'Exercice 2 — Choisir so ou because', statement: 'a) It is raining, … we stay at home.\nb) We stay at home … it is raining.', solution: 'a) so (donc)  b) because (parce que).' },
      { id: 'ex-6a16-3', title: 'Exercice 3 — Mes projets de vacances', statement: 'Écris 3 phrases sur tes projets de vacances avec going to et des mots de liaison (First, then, finally).', solution: 'Exemple : « Next holidays, I am going to visit my uncle in Saint-Louis. First, we are going to see the Faidherbe bridge, then we are going to go to the beach, and finally we are going to take many photos. »' }
    ],
    memo: ['Projet futur : am/is/are + going to + base verbale.', 'Chronologie : First → Next → Then → Finally ; Cause/Conséquence : because / so.'],
    lexicon: [{ term: 'Holidays', def: 'Vacances.' }]
  }
];
