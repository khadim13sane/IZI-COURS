/**
 * 6ème Anglais — Lots 2, 3 et début Lot 4 (Leçons 4 à 10).
 * Rédaction originale Daraji · Progression alignée sur Sama Cours
 * (https://samacours.com/programmes/6eme/anglais).
 */

export const LESSONS_6EME_ANGLAIS_PART2 = [
  {
    id: '6eme-ang-04-jobs',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Se présenter et vivre à l’école',
    chapter: 'Partie 1 · Leçon 4',
    title: 'Les métiers : que font-ils ?',
    description: 'Noms de métiers, What does he/she do ?, présent simple à la 3e personne (-s/-es) et articles a/an.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'metiers'],
    objectives: [
      'Nommer les principaux métiers en anglais avec l’article a ou an.',
      'Demander et dire la profession de quelqu’un (What does he/she do?).',
      'Conjuguer un verbe au présent simple à la 3e personne du singulier (-s / -es).'
    ],
    prerequisites: ['Connaître to be au présent et les pronoms personnels (Leçon 1).'],
    sections: [
      {
        id: 'sec-6a4-jobs',
        title: '1. Métiers courants et présent simple à la 3e personne',
        paragraphs: [
          'En anglais, on met toujours l’article a (devant un son consonne) ou an (devant un son voyelle) devant un nom de métier au singulier : « She is a teacher », « He is an engineer ».'
        ],
        table: {
          headers: ['Métier (anglais)', 'Traduction', 'Action au présent simple (he/she)'],
          rows: [
            ['a teacher / a nurse', 'un(e) enseignant(e) / un(e) infirmier(ère)', 'She teaches English. / He helps patients.'],
            ['a farmer / a fisherman', 'un agriculteur / un pêcheur', 'He grows millet. / He catches fish.'],
            ['a tailor / a baker', 'un tailleur / un boulanger', 'She makes dresses. / He bakes bread.'],
            ['a driver / a doctor', 'un chauffeur / un médecin', 'He drives a bus. / She works in a hospital.']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Attention — Règle du -s à he / she / it',
            body: 'Au présent simple, avec he, she ou it, le verbe prend -s (works, drives) ou -es après -ch, -sh, -s, -o, -x (teaches, catches, goes). À la question : « What does she do? » (et pas *do).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6a4-1', question: 'Complétez : « My father is … engineer. »', options: ['a', 'an', 'the'], correctIndex: 1, explanation: '« Engineer » commence par un son voyelle : on emploie « an ».' },
      { id: 'q-6a4-2', question: 'Quelle forme est correcte : « She … in a school in Thiès. » ?', options: ['teach', 'teaches', 'teaching'], correctIndex: 1, explanation: 'Avec « She » au présent simple, « teach » prend -es → teaches.' },
      { id: 'q-6a4-3', question: 'Comment demande-t-on « Que fait-il dans la vie ? » ?', options: ['What does he do?', 'What is he name?', 'Where does he?'], correctIndex: 0, explanation: '« What does he do? » ou « What is his job? ».' },
      { id: 'q-6a4-4', question: 'Que signifie « a fisherman » ?', options: ['Un boulanger', 'Un pêcheur', 'Un tailleur'], correctIndex: 1, explanation: '« Fish » = poisson ; « fisherman » = pêcheur.' }
    ],
    exercises: [
      { id: 'ex-6a4-1', title: 'Exercice 1 — Articles a / an', statement: 'Complète avec a ou an : … doctor ; … artist ; … tailor ; … actor.', solution: 'a doctor ; an artist ; a tailor ; an actor.' },
      { id: 'ex-6a4-2', title: 'Exercice 2 — Présent simple (he/she)', statement: 'Conjugue au présent simple : « Awa (work) in a pharmacy. Her brother (fix) cars. »', solution: '« Awa works in a pharmacy. Her brother fixes cars. »' },
      { id: 'ex-6a4-3', title: 'Exercice 3 — Présenter un métier', statement: 'Écris 2 phrases en anglais pour présenter le métier d’un membre de ta famille.', solution: 'Exemple : « My aunt is a nurse. She works in a clinic in Dakar. »' }
    ],
    memo: ['Devant un métier au singulier : toujours a ou an.', 'Présent simple he/she/it : verbe + -s (ou -es).'],
    lexicon: [{ term: 'Job / Occupation', def: 'Métier, profession.' }]
  },

  {
    id: '6eme-ang-05-time-dates',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Se présenter et vivre à l’école',
    chapter: 'Partie 1 · Leçon 5',
    title: 'L’heure, les jours, les mois et les dates',
    description: 'Lire l’heure (o’clock, half past, quarter past/to), jours de la semaine, mois, dates et prépositions at, on, in.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'heure', 'dates'],
    objectives: [
      'Demander et dire l’heure en anglais (What time is it ?).',
      'Connaître les 7 jours de la semaine et les 12 mois de l’année (avec majuscule).',
      'Choisir la bonne préposition de temps : at (heure), on (jour/date), in (mois/année).'
    ],
    prerequisites: ['Connaître les nombres cardinaux et ordinaux (Leçon 3).'],
    sections: [
      {
        id: 'sec-6a5-time',
        title: '1. Dire l’heure et utiliser at, on, in',
        paragraphs: [
          'Pour demander l’heure, on dit « What time is it? ». Pour l’heure pile : « It’s eight o’clock ». Pour les minutes de 1 à 30 après l’heure, on utilise « past » ; pour les minutes avant l’heure suivante, on utilise « to ».'
        ],
        table: {
          headers: ['Heure / Temps', 'En anglais', 'Préposition'],
          rows: [
            ['8:00', 'It’s eight o’clock.', 'at 8 o’clock'],
            ['8:15 / 8:30 / 8:45', 'quarter past eight / half past eight / quarter to nine', 'at half past eight'],
            ['Lundi / 4 avril', 'Monday / April 4th (ou the 4th of April)', 'on Monday / on April 4th'],
            ['Octobre / 2026', 'October / 2026', 'in October / in 2026']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Attention — Majuscules obligatoires',
            body: 'En anglais, les jours (Monday, Tuesday…) et les mois (January, February…) prennent TOUJOURS une majuscule !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6a5-1', question: 'Comment dit-on « Il est 9 h 30 » en anglais ?', options: ['It’s half past nine.', 'It’s quarter to nine.', 'It’s nine o’clock.'], correctIndex: 0, explanation: '« Half past nine » signifie « 9 heures et demie ».' },
      { id: 'q-6a5-2', question: 'Quelle préposition emploie-t-on devant un jour de la semaine (« … Friday ») ?', options: ['at', 'on', 'in'], correctIndex: 1, explanation: 'On emploie « on » devant un jour ou une date précise : on Friday.' },
      { id: 'q-6a5-3', question: 'Complétez : « School starts … October … 8 o’clock. »', options: ['in / at', 'at / on', 'on / in'], correctIndex: 0, explanation: '« in » pour un mois (in October) et « at » pour une heure (at 8 o’clock).' },
      { id: 'q-6a5-4', question: 'Que signifie « quarter to ten » ?', options: ['9 h 45 (dix heures moins le quart)', '10 h 15', '10 h 30'], correctIndex: 0, explanation: '« Quarter to ten » = un quart d’heure avant 10 h = 9 h 45.' }
    ],
    exercises: [
      { id: 'ex-6a5-1', title: 'Exercice 1 — Lire l’heure', statement: 'Écris en anglais : a) 7:00  b) 10:30  c) 3:15.', solution: 'a) It’s seven o’clock.  b) It’s half past ten.  c) It’s quarter past three.' },
      { id: 'ex-6a5-2', title: 'Exercice 2 — Prépositions at, on, in', statement: 'Complète : a) … Monday  b) … 7:30  c) … December  d) … May 1st.', solution: 'a) on Monday  b) at 7:30  c) in December  d) on May 1st.' },
      { id: 'ex-6a5-3', title: 'Exercice 3 — Dire sa date d’anniversaire', statement: 'Complète avec ta vraie ou fausse date : « My birthday is on … » et « I get up at … ».', solution: 'Exemple : « My birthday is on June 12th. I get up at half past six. »' }
    ],
    memo: ['at + heure ; on + jour/date ; in + mois/année/saison.', 'Majuscule aux jours et aux mois en anglais.'],
    lexicon: [{ term: 'Half past / Quarter to', def: 'Et demie / Moins le quart.' }]
  },

  {
    id: '6eme-ang-06-family',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : La famille, la maison et la vie de tous les jours',
    chapter: 'Partie 2 · Leçon 6',
    title: 'Ma famille',
    description: 'Membres de la famille, have got / has got, le génitif (’s) et questions / réponses courtes.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'famille'],
    objectives: [
      'Nommer les membres de sa famille en anglais (parents, siblings, grandparents, aunt, uncle, cousin).',
      'Employer have got / has got (affirmatif, négatif, interrogatif + réponses courtes).',
      'Exprimer la possession ou le lien familial avec le génitif (’s).'
    ],
    prerequisites: ['Connaître les pronoms personnels et les nombres (Leçons 1 et 3).'],
    sections: [
      {
        id: 'sec-6a6-fam',
        title: '1. La famille, have got et le génitif ’s',
        paragraphs: [
          'Pour dire ce qu’on possède ou parler de sa famille, on utilise have got (I/you/we/they have got) ou has got (he/she/it has got).',
          'Pour indiquer un lien de parenté, on utilise le génitif : « Moussa’s sister » signifie « la sœur de Moussa » (on inverse l’ordre par rapport au français !).'
        ],
        table: {
          headers: ['Forme', 'I / You / We / They', 'He / She / It'],
          rows: [
            ['Affirmatif', 'I have got (I’ve got) two brothers.', 'She has got (She’s got) a cousin.'],
            ['Négatif', 'We haven’t got a dog.', 'He hasn’t got any sisters.'],
            ['Interrogatif', 'Have you got a brother? — Yes, I have. / No, I haven’t.', 'Has she got an uncle? — Yes, she has.']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q-6a6-1', question: 'Complétez : « Fatou … two sisters and one brother. »', options: ['have got', 'has got', 'are got'], correctIndex: 1, explanation: 'Avec « Fatou » (she), on utilise « has got ».' },
      { id: 'q-6a6-2', question: 'Comment dit-on « le père d’Awa » avec le génitif ?', options: ['the father Awa', 'Awa’s father', 'Awa father’s'], correctIndex: 1, explanation: 'Le possesseur vient en premier avec ’s : Awa’s father.' },
      { id: 'q-6a6-3', question: 'Répondez brièvement (oui) à : « Have you got a cousin in Kaolack? »', options: ['Yes, I have.', 'Yes, I got.', 'Yes, I do got.'], correctIndex: 0, explanation: 'Dans une réponse courte avec have got, on reprend l’auxiliaire have : « Yes, I have. ».' },
      { id: 'q-6a6-4', question: 'Que signifie « aunt » en français ?', options: ['Oncle', 'Tante', 'Grand-mère'], correctIndex: 1, explanation: '« Aunt » = tante ; « uncle » = oncle.' }
    ],
    exercises: [
      { id: 'ex-6a6-1', title: 'Exercice 1 — Have got ou has got', statement: 'Complète : a) I … a big family.  b) Samba … three cousins.  c) … you got a sister?', solution: 'a) have got  b) has got  c) Have.' },
      { id: 'ex-6a6-2', title: 'Exercice 2 — Utiliser le génitif ’s', statement: 'Traduire en anglais : a) la mère de Modou ; b) le cahier de Mariama.', solution: 'a) Modou’s mother  b) Mariama’s notebook.' },
      { id: 'ex-6a6-3', title: 'Exercice 3 — Présenter sa famille', statement: 'Écris 3 phrases en anglais sur ta famille (frères, sœurs, cousins).', solution: 'Exemple : « I have got one brother and two sisters. My brother’s name is Aliou. We live with our parents in Dakar. »' }
    ],
    memo: ['He/She/It → has got (négatif hasn’t got).', 'Génitif : Possesseur + ’s + chose/personne (Samba’s brother).'],
    lexicon: [{ term: 'Siblings', def: 'Frères et sœurs.' }]
  },

  {
    id: '6eme-ang-07-house',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : La famille, la maison et la vie de tous les jours',
    chapter: 'Partie 2 · Leçon 7',
    title: 'Ma maison : pièces et meubles',
    description: 'Pièces et meubles de la maison, there is / there are, prépositions de lieu et How many… ?',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'maison'],
    objectives: [
      'Nommer les pièces de la maison (living room, bedroom, kitchen, bathroom, courtyard) et les meubles.',
      'Utiliser there is (singulier) et there are (pluriel) pour décrire un lieu.',
      'Poser la question How many… are there ? et situer les objets (next to, between, in front of, behind).'
    ],
    prerequisites: ['Connaître les prépositions in, on, under (Leçon 2).'],
    sections: [
      {
        id: 'sec-6a7-there',
        title: '1. Décrire sa maison avec there is / there are',
        paragraphs: [
          'Pour dire « il y a » en anglais, on utilise There is devant un nom singulier et There are devant un nom pluriel.'
        ],
        table: {
          headers: ['Structure', 'Singulier', 'Pluriel'],
          rows: [
            ['Affirmatif (Il y a)', 'There is a table in the kitchen.', 'There are three bedrooms in my house.'],
            ['Négatif (Il n’y a pas)', 'There isn’t a TV in my bedroom.', 'There aren’t any chairs here.'],
            ['Question', 'Is there a courtyard? — Yes, there is.', 'How many rooms are there? — There are five.']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q-6a7-1', question: 'Complétez : « … four chairs around the table. »', options: ['There is', 'There are', 'They is'], correctIndex: 1, explanation: '« Four chairs » est au pluriel : on emploie « There are ».' },
      { id: 'q-6a7-2', question: 'Dans quelle pièce prépare-t-on le repas ?', options: ['The bedroom', 'The kitchen', 'The bathroom'], correctIndex: 1, explanation: '« Kitchen » = cuisine.' },
      { id: 'q-6a7-3', question: 'Comment demande-t-on « Combien y a-t-il de fenêtres ? » ?', options: ['How many windows are there?', 'How much windows is there?', 'Where is windows?'], correctIndex: 0, explanation: 'Devant un nom pluriel comptable, on utilise « How many … are there? ».' },
      { id: 'q-6a7-4', question: 'Que signifie « next to the bed » ?', options: ['Sous le lit', 'À côté du lit', 'Derrière le lit'], correctIndex: 1, explanation: '« Next to » = à côté de.' }
    ],
    exercises: [
      { id: 'ex-6a7-1', title: 'Exercice 1 — There is ou There are', statement: 'Complète : a) … a big courtyard.  b) … two beds in the room.  c) … a lamp on the desk?', solution: 'a) There is  b) There are  c) Is there.' },
      { id: 'ex-6a7-2', title: 'Exercice 2 — Prépositions', statement: 'Traduire : « The sofa is between the table and the window. »', solution: '« Le canapé est entre la table et la fenêtre. »' },
      { id: 'ex-6a7-3', title: 'Exercice 3 — Décrire sa chambre', statement: 'Écris 3 phrases avec there is / there are pour décrire ta chambre.', solution: 'Exemple : « In my bedroom, there is a bed and a small desk. There are two posters on the wall. There is a blue carpet on the floor. »' }
    ],
    memo: ['There is + singulier ; There are + pluriel.', 'How many + pluriel + are there?'],
    lexicon: [{ term: 'Courtyard', def: 'Cour intérieure d’une maison.' }]
  },

  {
    id: '6eme-ang-08-food-likes',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : La famille, la maison et la vie de tous les jours',
    chapter: 'Partie 2 · Leçon 8',
    title: 'Repas, boissons et goûts : I like…',
    description: 'Aliments et boissons, exprimer ses goûts (I like / I don’t like), some et any, questions avec Do you… ?.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'alimentation'],
    objectives: [
      'Nommer des aliments, fruits et boissons courants en anglais.',
      'Exprimer ce qu’on aime ou n’aime pas (I like / I love / I don’t like / He likes).',
      'Distinguer l’emploi de some (phrase affirmative) et any (phrase négative ou interrogative).'
    ],
    prerequisites: ['Connaître le présent simple à la 3e personne (Leçon 4).'],
    sections: [
      {
        id: 'sec-6a8-food',
        title: '1. Exprimer ses goûts et employer some / any',
        paragraphs: [
          'Pour dire ce qu’on aime manger au petit-déjeuner (breakfast), au déjeuner (lunch) ou au dîner (dinner) : « I like rice and fish, but I don’t like cold milk. »',
          'Pour parler d’une quantité indéterminée (« du », « de la », « des »), on emploie some dans une phrase affirmative et any dans une phrase négative ou une question.'
        ],
        table: {
          headers: ['Mot', 'Emploi', 'Exemple'],
          rows: [
            ['some', 'Phrase affirmative (et offre polie)', 'There is some water. / Would you like some tea?'],
            ['any', 'Phrase négative et question', 'We haven’t got any mangoes. / Is there any bread?']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q-6a8-1', question: 'Complétez : « Do you like mangoes? — Yes, I … . »', options: ['do', 'does', 'am'], correctIndex: 0, explanation: 'On répond à « Do you…? » par « Yes, I do. » ou « No, I don’t. ».' },
      { id: 'q-6a8-2', question: 'Complétez : « There isn’t … sugar in the kitchen. »', options: ['some', 'any', 'a'], correctIndex: 1, explanation: 'Dans une phrase négative, on utilise « any ».' },
      { id: 'q-6a8-3', question: 'Complétez : « I have … bread and … bananas for breakfast. »', options: ['some / some', 'any / any', 'a / some'], correctIndex: 0, explanation: 'Phrase affirmative : « some » devant un indénombrable (bread) et devant un pluriel (bananas).' },
      { id: 'q-6a8-4', question: 'Que signifie « lunch » ?', options: ['Le petit-déjeuner', 'Le déjeuner (repas de midi)', 'Le goûter'], correctIndex: 1, explanation: 'Breakfast = petit-déjeuner ; lunch = déjeuner ; dinner = dîner.' }
    ],
    exercises: [
      { id: 'ex-6a8-1', title: 'Exercice 1 — Some ou any', statement: 'Complète : a) I want … water.  b) She doesn’t eat … meat.  c) Have we got … rice?', solution: 'a) some  b) any  c) any.' },
      { id: 'ex-6a8-2', title: 'Exercice 2 — Poser une question sur les goûts', statement: 'Mets à la forme interrogative : « Samba likes oranges. »', solution: '« Does Samba like oranges? »' },
      { id: 'ex-6a8-3', title: 'Exercice 3 — Mes goûts', statement: 'Écris 2 phrases : ce que tu aimes manger et ce que tu n’aimes pas boire.', solution: 'Exemple : « I like rice and grilled fish. I don’t like coffee. »' }
    ],
    memo: ['Some = affirmatif (+ offre polie) ; Any = négatif et question.', 'Do you like…? / Does he like…?'],
    lexicon: [{ term: 'Breakfast / Lunch / Dinner', def: 'Petit-déjeuner / Déjeuner / Dîner.' }]
  },

  {
    id: '6eme-ang-09-daily-routine',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : La famille, la maison et la vie de tous les jours',
    chapter: 'Partie 2 · Leçon 9',
    title: 'Ma journée : les habitudes',
    description: 'Présent simple (do / does / don’t / doesn’t), adverbes de fréquence (always, usually, often, sometimes, never), and et but.',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'routine'],
    objectives: [
      'Raconter sa journée habituelle d’écolier (get up, have breakfast, go to school, do homework, go to bed).',
      'Employer le présent simple à toutes les formes avec do / does.',
      'Placer correctement les adverbes de fréquence et relier deux idées avec and et but.'
    ],
    prerequisites: ['Savoir dire l’heure (Leçon 5).'],
    sections: [
      {
        id: 'sec-6a9-freq',
        title: '1. Présent simple des habitudes et adverbes de fréquence',
        paragraphs: [
          'Le présent simple sert à exprimer les habitudes de tous les jours. L’adverbe de fréquence se place AVANT le verbe principal (mais APRÈS le verbe to be) : « I always do my homework », « He is never late ».'
        ],
        table: {
          headers: ['Adverbe de fréquence', 'Sens', 'Exemple'],
          rows: [
            ['always (100 %)', 'toujours', 'She always wakes up at 6:30.'],
            ['usually / often', 'd’habitude / souvent', 'We often play football after school.'],
            ['sometimes', 'parfois', 'Sometimes, I walk to school.'],
            ['never (0 %)', 'jamais (verbe positif !)', 'He never eats sweets.']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q-6a9-1', question: 'Où se place « always » dans la phrase : « I … brush my teeth … . » ?', options: ['Avant le verbe : I always brush my teeth.', 'Après le verbe : I brush always my teeth.', 'Au milieu de « my teeth »'], correctIndex: 0, explanation: 'L’adverbe de fréquence se place avant le verbe principal.' },
      { id: 'q-6a9-2', question: 'Complétez : « My sister … go to school on Sunday. »', options: ['don’t', 'doesn’t', 'isn’t'], correctIndex: 1, explanation: 'Avec « My sister » (she), la négation au présent simple est « doesn’t + base verbale ».' },
      { id: 'q-6a9-3', question: 'Quel mot de liaison exprime une opposition (« mais ») ?', options: ['and', 'but', 'then'], correctIndex: 1, explanation: '« And » = et ; « but » = mais.' },
      { id: 'q-6a9-4', question: 'Que signifie « I do my homework in the evening » ?', options: ['Je fais mes devoirs le soir.', 'Je dors le matin.', 'Je vais à l’école à midi.'], correctIndex: 0, explanation: '« Do homework » = faire ses devoirs ; « in the evening » = le soir.' }
    ],
    exercises: [
      { id: 'ex-6a9-1', title: 'Exercice 1 — Négation au présent simple', statement: 'Mets à la forme négative : a) I watch TV at night.  b) He walks to school.', solution: 'a) I don’t watch TV at night.  b) He doesn’t walk to school.' },
      { id: 'ex-6a9-2', title: 'Exercice 2 — Placer l’adverbe', statement: 'Place l’adverbe entre parenthèses : « Moussa is late (never). Awa reads a book (often). »', solution: '« Moussa is never late (après be). Awa often reads a book (avant le verbe). »' },
      { id: 'ex-6a9-3', title: 'Exercice 3 — Ma routine', statement: 'Écris 3 phrases sur ta journée avec des heures.', solution: 'Exemple : « I get up at 6:30. I go to school at 7:30, and I do my homework at 6:00 p.m. »' }
    ],
    memo: ['Adverbe de fréquence : avant le verbe (mais après am/is/are).', 'He/She : doesn’t + base verbale (pas de -s au verbe !).'],
    lexicon: [{ term: 'Daily routine', def: 'Emploi du temps / habitudes quotidiennes.' }]
  },

  {
    id: '6eme-ang-10-people-clothes',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'anglais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : La famille, la maison et la vie de tous les jours',
    chapter: 'Partie 2 · Leçon 10',
    title: 'Décrire les gens : le corps et les vêtements',
    description: 'Parties du corps, vêtements et couleurs, place de l’adjectif (invariable) et premiers comparatifs (-er than / more… than).',
    duration: 'Non précisée (5 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/anglais',
    tags: ['6eme', 'anglais', 'description'],
    objectives: [
      'Nommer les principales parties du corps et du visage ainsi que les vêtements courants.',
      'Placer correctement l’adjectif qualificatif en anglais (avant le nom, toujours invariable).',
      'Comparer deux personnes ou deux objets avec le comparatif de supériorité (-er than / more… than).'
    ],
    prerequisites: ['Connaître to be, have got et les couleurs (Leçons 1, 2 et 6).'],
    sections: [
      {
        id: 'sec-6a10-desc',
        title: '1. Adjectifs invariables et comparatifs',
        paragraphs: [
          'En anglais, l’adjectif se place TOUJOURS avant le nom et ne prend JAMAIS de -s au pluriel : « white shoes » (des chaussures blanches, jamais *whites shoes).',
          'Pour comparer deux personnes : adjectif court (1 syllabe) → adjectif + -er + than (« Moussa is taller than Ali ») ; adjectif long → more + adjectif + than (« This dress is more expensive than that shirt »).'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Attention — Comparatifs irréguliers',
            body: '• good → better than (meilleur que)\n• bad → worse than (pire que)\n• big → bigger than (on double le g final).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6a10-1', question: 'Quelle phrase est correcte ?', options: ['She wears a dress blue.', 'She wears a blue dress.', 'She wears a blues dress.'], correctIndex: 1, explanation: 'L’adjectif se place avant le nom et reste invariable : « a blue dress ».' },
      { id: 'q-6a10-2', question: 'Complétez : « Fatou is … than her little brother. » (tall)', options: ['taller', 'more tall', 'tallest'], correctIndex: 0, explanation: '« Tall » est un adjectif court : on ajoute -er → taller than.' },
      { id: 'q-6a10-3', question: 'Que signifie « shoes » ?', options: ['Chaussettes', 'Chaussures', 'Chemise'], correctIndex: 1, explanation: '« Shoes » = chaussures ; « shirt » = chemise ; « trousers » = pantalon.' },
      { id: 'q-6a10-4', question: 'Quel est le comparatif de « good » ?', options: ['gooder', 'better', 'more good'], correctIndex: 1, explanation: '« Good » est irrégulier : « better than ».' }
    ],
    exercises: [
      { id: 'ex-6a10-1', title: 'Exercice 1 — Placer l’adjectif', statement: 'Traduire : a) un grand garçon ; b) des chaussures noires.', solution: 'a) a tall boy  b) black shoes.' },
      { id: 'ex-6a10-2', title: 'Exercice 2 — Comparatifs', statement: 'Complète au comparatif : a) Dakar is (big) … Saint-Louis.  b) This book is (interesting) … that magazine.', solution: 'a) bigger than  b) more interesting than.' },
      { id: 'ex-6a10-3', title: 'Exercice 3 — Décrire un camarade', statement: 'Décris en 3 phrases un camarade (taille, cheveux/yeux, vêtements).', solution: 'Exemple : « My friend Ibrahima is tall. He has got short black hair and brown eyes. Today, he is wearing a white shirt and blue trousers. »' }
    ],
    memo: ['Adjectif anglais = avant le nom + invariable.', 'Comparatif : court → -er than ; long → more … than.'],
    lexicon: [{ term: 'Clothes', def: 'Vêtements.' }]
  }
];
