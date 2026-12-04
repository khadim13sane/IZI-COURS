export const LESSONS_3EME_ANGLAIS_PART1 = [
  {
    id: '3eme-ang-01-present-tenses',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Les temps du présent (The Present Tenses)',
    subtitle: 'Distinguishing Present Simple, Present Continuous, Present Perfect and Present Perfect Continuous.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Choisir entre Present Simple (habitude, vérité générale) et Present Continuous (action en cours)',
      'Employer le Present Perfect pour relier un fait passé au présent',
      'Utiliser for, since, already, yet et just avec exactitude au BFEM'
    ],
    memo: [
      'Present Simple : S + V (ou V+s à la 3e pers. sing.) -> habitudes, vérités.',
      'Present Continuous : S + am/is/are + V-ing -> action en cours maintenant.',
      'Present Perfect : S + have/has + participe passé -> bilan, expérience, action qui dure.'
    ],
    sections: [
      {
        title: '1. Present Simple vs Present Continuous',
        body: [
          'Le Present Simple exprime les habitudes quotidiennes, les horaires officiels et les vérités scientifiques : "Every morning, Awa walks to school in Kaolack." À la 3e personne du singulier, le verbe prend -s ou -es ("he teaches", "she studies"). Aux formes négative et interrogative, on utilise do / does.',
          'Le Present Continuous (be + V-ing) décrit une action en train de se dérouler au moment où l’on parle ou une situation temporaire : "Look! The pupils are revising for the BFEM right now." Attention aux verbes d’état (know, like, believe, want, own) qui ne se mettent généralement pas à la forme continue.'
        ],
        table: {
          headers: ['Temps', 'Formation', 'Marqueurs fréquents', 'Exemple'],
          rows: [
            ['Present Simple', 'V / V+s (do/does)', 'always, usually, every day', 'Dakar has a dry season.'],
            ['Present Continuous', 'am/is/are + V-ing', 'now, at the moment, look!', 'They are cleaning the yard now.'],
            ['Present Perfect', 'have/has + V-pp', 'since, for, already, yet, ever', 'She has lived here since 2020.'],
            ['Present Perfect Cont.', 'have/has been + V-ing', 'for two hours, all day', 'He has been reading all morning.']
          ]
        }
      },
      {
        title: '2. Le Present Perfect et ses marqueurs',
        body: [
          'Le Present Perfect (have/has + participe passé) sert à dresser un bilan présent d’une action passée ou à exprimer une action commencée dans le passé qui continue aujourd’hui. Ex. : "Senegal has invested in solar energy for several years."',
          'On utilise since + point de départ précis (since Monday, since 2018) et for + durée (for three years, for two hours). Already s’emploie à l’affirmatif, yet en fin de phrase négative ou interrogative.'
        ],
        callout: {
          type: 'tip',
          title: 'Piège classique du BFEM',
          text: 'Ne traduisez jamais "J’habite ici depuis 5 ans" par *I live here since 5 years*. En anglais, l’action continue dans le présent exige le Present Perfect : "I have lived (ou have been living) here for five years."'
        }
      },
      {
        title: '3. Le Present Perfect Continuous',
        body: [
          'Formé avec have/has + been + V-ing, il insiste sur la durée ou l’effort d’une activité toujours en cours ou qui vient juste de s’arrêter avec un résultat visible : "Moussa is tired because he has been working in the garden."'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-01-1',
        title: 'Exercice 1 : Choisir le bon temps du présent',
        prompt: 'Mettez les verbes entre parenthèses au temps du présent qui convient : 1) Listen! Someone (knock) at the door. 2) My uncle (work) in Thiès every weekday. 3) We (not / finish) our project yet.',
        solution: '1) is knocking (action en cours : Listen!). 2) works (habitude : every weekday). 3) have not finished / haven’t finished (bilan avec yet).'
      },
      {
        id: 'ex-3e-ang-01-2',
        title: 'Exercice 2 : For ou Since ?',
        prompt: 'Complétez avec for ou since : a) Fatou has studied English ___ four years. b) It has been raining ___ 7 a.m.',
        solution: 'a) for (durée : four years). b) since (point de départ : 7 a.m.).'
      },
      {
        id: 'ex-3e-ang-01-3',
        title: 'Exercice 3 : Corriger les erreurs',
        prompt: 'Corrigez la phrase suivante : "I am knowing this teacher since 2022."',
        solution: '"I have known this teacher since 2022." (Le verbe d’état know ne prend pas -ing, et since impose le Present Perfect).'
      }
    ],
    quiz: [
      {
        question: 'Quel marqueur s’utilise avec un point de départ précis ?',
        options: ['for', 'since', 'yet', 'ago'],
        correctIndex: 1,
        explanation: 'Since introduit un point de départ (since 2019), tandis que for introduit une durée (for three years).'
      },
      {
        question: 'Complétez : "Right now, the students ___ an English test."',
        options: ['write', 'are writing', 'have written', 'writes'],
        correctIndex: 1,
        explanation: '"Right now" indique une action en cours au moment où l’on parle : Present Continuous.'
      },
      {
        question: 'Quelle phrase est grammaticalement correcte ?',
        options: ['She don’t like mangoes.', 'She has already eaten.', 'Have you went to Dakar?', 'He is wanting some water.'],
        correctIndex: 1,
        explanation: 'She has already eaten est au Present Perfect correct (already avant le participe passé).'
      },
      {
        question: 'Quel verbe est un verbe d’état qu’on évite au Present Continuous ?',
        options: ['run', 'believe', 'build', 'talk'],
        correctIndex: 1,
        explanation: 'Believe exprime une opinion/état mental et s’emploie normalement aux temps simples.'
      }
    ],
    lexicon: [
      { term: 'Present Simple', definition: 'Temps des habitudes, faits permanents et vérités générales.' },
      { term: 'Present Continuous', definition: 'be + V-ing pour une action en cours ou temporaire.' },
      { term: 'Present Perfect', definition: 'have/has + participe passé reliant passé et présent.' },
      { term: 'State verb', definition: 'Verbe d’état (know, like, belong) incompatible avec la forme progressive.' }
    ]
  },
  {
    id: '3eme-ang-02-past-tenses',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Les temps du passé (The Past Tenses)',
    subtitle: 'Mastering Past Simple, Past Continuous and Past Perfect in narratives.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Conjuguer les verbes réguliers et irréguliers au Past Simple avec did / didn’t',
      'Combiner Past Continuous et Past Simple avec when et while',
      'Employer le Past Perfect pour marquer l’antériorité d’une action passée'
    ],
    memo: [
      'Past Simple : action datée et achevée dans le passé (yesterday, last week, ago).',
      'Past Continuous : was/were + V-ing -> action en cours interrompue par un Past Simple.',
      'Past Perfect : had + participe passé -> action passée antérieure à une autre action passée.'
    ],
    sections: [
      {
        title: '1. Past Simple : l’événement daté et terminé',
        body: [
          'Le Past Simple (prétérit) sert à raconter un événement complètement terminé dans le passé, souvent accompagné d’un repère temporel (yesterday, in 1960, two days ago, last month). Les verbes réguliers prennent -ed ("visited", "stopped"), tandis que les verbes irréguliers ont une forme propre ("went", "saw", "wrote").',
          'À la forme négative et interrogative, l’auxiliaire did porte la marque du passé et le verbe reste à la base verbale : "Did you visit Saint-Louis last year?" — "No, I didn’t go there."'
        ]
      },
      {
        title: '2. Past Continuous + Past Simple (while / when)',
        body: [
          'Le Past Continuous (was/were + V-ing) décrit le décor ou une action longue en train de se dérouler dans le passé. Lorsqu’un événement bref vient l’interrompre, cet événement bref se met au Past Simple.',
          'Exemple : "While we were crossing the bridge, it started to rain." On emploie généralement while devant l’action longue (Past Continuous) et when devant l’action brève (Past Simple).'
        ],
        table: {
          headers: ['Temps', 'Structure', 'Rôle dans le récit', 'Exemple'],
          rows: [
            ['Past Simple', 'V-ed / irrégulier (did)', 'Action principale achevée', 'Ibrahima arrived at 8 p.m.'],
            ['Past Continuous', 'was/were + V-ing', 'Action en cours / décor', 'He was cooking dinner.'],
            ['Past Perfect', 'had + V-pp', 'Action antérieure à une autre', 'The bus had already left.']
          ]
        }
      },
      {
        title: '3. Le Past Perfect : le passé du passé',
        body: [
          'Le Past Perfect (had + participe passé) montre qu’une action s’est produite avant une autre action déjà située au passé : "When Aminata reached the station, the train had already left."',
          'Il est très utile après after, before, by the time, ou pour expliquer une cause passée.'
        ],
        callout: {
          type: 'warning',
          title: 'Attention à la base verbale après did',
          text: 'Écrivez toujours "Did she buy..." et "She didn’t go...", jamais *Did she bought* ni *She didn’t went*.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-02-1',
        title: 'Exercice 1 : Récit au passé',
        prompt: 'Mettez au Past Simple ou Past Continuous : "Yesterday, while Mariama (walk) home, she (find) a lost wallet."',
        solution: 'was walking (action longue en cours) ; found (action brève qui interrompt).'
      },
      {
        id: 'ex-3e-ang-02-2',
        title: 'Exercice 2 : Marquer l’antériorité',
        prompt: 'Complétez avec le Past Simple et le Past Perfect : "By the time the firefighters (arrive), the neighbours (already / put out) the fire."',
        solution: 'arrived ; had already put out.'
      },
      {
        id: 'ex-3e-ang-02-3',
        title: 'Exercice 3 : Forme interrogative et négative',
        prompt: 'Mettez à la forme négative puis interrogative : "They saw the lions in Niokolo-Koba."',
        solution: 'Négative : "They didn’t see the lions in Niokolo-Koba." Interrogative : "Did they see the lions in Niokolo-Koba?"'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "___ they were playing football, a storm broke out."',
        options: ['Ago', 'While', 'During', 'Since'],
        correctIndex: 1,
        explanation: 'While introduit une proposition au Past Continuous (were playing).'
      },
      {
        question: 'Quelle forme est correcte à la négation ?',
        options: ['He didn’t went home.', 'He not went home.', 'He didn’t go home.', 'He wasn’t go home.'],
        correctIndex: 2,
        explanation: 'Après didn’t, le verbe revient à la base verbale (go).'
      },
      {
        question: 'À quoi sert le Past Perfect ?',
        options: ['À exprimer une habitude future', 'À montrer qu’une action passée précède une autre action passée', 'À décrire une action en cours maintenant', 'À donner un ordre'],
        correctIndex: 1,
        explanation: 'Le Past Perfect (had + V-pp) exprime l’antériorité dans le passé.'
      },
      {
        question: 'Complétez : "She was tired because she ___ well the night before."',
        options: ['hasn’t slept', 'hadn’t slept', 'isn’t sleeping', 'doesn’t sleep'],
        correctIndex: 1,
        explanation: 'Le manque de sommeil précède "was tired" au passé : Past Perfect (hadn’t slept).'
      }
    ],
    lexicon: [
      { term: 'Past Simple', definition: 'Temps des événements passés datés et révolus.' },
      { term: 'Past Continuous', definition: 'was/were + V-ing exprimant une action en déroulement dans le passé.' },
      { term: 'Past Perfect', definition: 'had + participe passé exprimant une antériorité par rapport au passé.' },
      { term: 'Base verbale', definition: 'Forme simple du verbe sans to ni terminaison (go, see, work).' }
    ]
  },
  {
    id: '3eme-ang-03-future-tenses',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Le futur (The Future Tenses)',
    subtitle: 'Expressing predictions, intentions, arrangements and future milestones.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer will (décision spontanée, prédiction), be going to (intention, indice) et Present Continuous (rendez-vous fixé)',
      'Utiliser la règle des subordonnées de temps (when, as soon as, before + Present Simple)',
      'Découvrir le Future Continuous et le Future Perfect'
    ],
    memo: [
      'will + BV : décision prise à l’instant, promesse, prédiction générale.',
      'am/is/are + going to + BV : projet déjà décidé ou événement imminent visible.',
      'Pas de will après when, as soon as, until, before dans une subordonnée de temps !'
    ],
    sections: [
      {
        title: '1. Will, Be going to et Present Continuous',
        body: [
          'En anglais, le choix du futur dépend de l’intention du locuteur. On emploie will (négation won’t) pour une décision prise sur le moment ("I’m thirsty, I’ll buy some bissap"), une promesse ou une prédiction ("Senegal will win the match").',
          'On emploie be going to + base verbale pour un projet déjà réfléchi ("Next holiday, we are going to visit Gorée") ou une prédiction fondée sur un indice présent ("Look at those dark clouds! It is going to rain").',
          'Le Present Continuous avec un marqueur futur exprime un arrangement déjà planifié (billet acheté, rendez-vous pris) : "I am meeting the headmaster tomorrow at 10 a.m."'
        ]
      },
      {
        title: '2. Les subordonnées de temps au futur',
        body: [
          'En français, on dit "Quand j’arriverai, je t’appellerai." En anglais, la proposition introduite par when, as soon as, until, before ou after reste au Present Simple même si le sens est futur : "When I arrive, I will call you."',
          'Cette règle tombe très fréquemment dans les QCM et exercices de réécriture du BFEM.'
        ],
        table: {
          headers: ['Forme', 'Emploi principal', 'Exemple'],
          rows: [
            ['will + BV', 'Décision spontanée, promesse', 'I will help you with your bag.'],
            ['be going to + BV', 'Intention, signe évident', 'She is going to study medicine.'],
            ['Future Continuous (will be + V-ing)', 'Action en cours à un moment futur', 'At 9 p.m., we will be sleeping.'],
            ['Future Perfect (will have + V-pp)', 'Action achevée avant un repère futur', 'By July, we will have taken the BFEM.']
          ]
        }
      },
      {
        title: '3. Future Continuous et Future Perfect',
        body: [
          'Le Future Continuous (will be + V-ing) situe une action en plein déroulement à un instant précis du futur. Le Future Perfect (will have + participe passé), souvent introduit par "by + date/moment", indique qu’une action sera déjà terminée avant ce repère futur.'
        ],
        callout: {
          type: 'info',
          title: 'Astuce mémo',
          text: 'Repérez "by next year / by tomorrow" : c’est l’indice typique du Future Perfect (will have + V-pp).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-03-1',
        title: 'Exercice 1 : Will ou Be going to ?',
        prompt: 'Complétez : 1) "Oh, I forgot my pen!" — "Don’t worry, I ___ (lend) you mine." 2) "Look at that boy on the wall! He ___ (fall)!"',
        solution: '1) will lend (décision spontanée). 2) is going to fall (indice visuel imminent).'
      },
      {
        id: 'ex-3e-ang-03-2',
        title: 'Exercice 2 : Subordonnée de temps',
        prompt: 'Conjuguez correctement : "As soon as the bell (ring), the pupils (leave) the classroom."',
        solution: 'rings (Present Simple après as soon as) ; will leave.'
      },
      {
        id: 'ex-3e-ang-03-3',
        title: 'Exercice 3 : Future Perfect',
        prompt: 'Complétez : "By 2030, the village ___ (build) a new health centre."',
        solution: 'will have built.'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "Call me as soon as you ___ home."',
        options: ['will get', 'get', 'got', 'are getting'],
        correctIndex: 1,
        explanation: 'Après as soon as (subordonnée de temps à sens futur), on emploie le Present Simple.'
      },
      {
        question: 'Quelle forme convient pour une décision prise à l’instant même ?',
        options: ['will + BV', 'be going to + BV', 'had + V-pp', 'used to + BV'],
        correctIndex: 0,
        explanation: 'Will exprime une réaction ou décision spontanée.'
      },
      {
        question: 'Complétez : "Look at the sky! It ___."',
        options: ['will raining', 'is going to rain', 'rains', 'has rained'],
        correctIndex: 1,
        explanation: 'Be going to exprime une prédiction fondée sur un indice immédiat (the sky).'
      },
      {
        question: 'Complétez : "By next week, she ___ her revision."',
        options: ['will have finished', 'finishes', 'was finishing', 'finished'],
        correctIndex: 0,
        explanation: 'By next week annonce une action achevée avant un repère futur : Future Perfect.'
      }
    ],
    lexicon: [
      { term: 'Prediction', definition: 'Prévision portant sur un événement à venir.' },
      { term: 'Time clause', definition: 'Proposition subordonnée de temps (when, as soon as, until) conjuguée au présent.' },
      { term: 'Future Perfect', definition: 'will have + participe passé pour un bilan futur.' },
      { term: 'Arrangement', definition: 'Projet futur déjà organisé et fixé à l’agenda.' }
    ]
  },
  {
    id: '3eme-ang-04-conditional-sentences',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Les phrases conditionnelles (Conditional Sentences)',
    subtitle: 'Understanding Types 0, 1, 2 and 3 to express real, hypothetical and past conditions.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser les quatre types de phrases conditionnelles (Types 0, 1, 2 et 3)',
      'Respecter la concordance des temps entre la proposition en if et la principale',
      'Utiliser were à toutes les personnes dans le conditionnel irréel (If I were you)'
    ],
    memo: [
      'Type 0 (vérité générale) : If + Present Simple -> Present Simple.',
      'Type 1 (probable) : If + Present Simple -> will + BV.',
      'Type 2 (irréel présent) : If + Past Simple -> would + BV.',
      'Type 3 (irréel passé) : If + Past Perfect -> would have + V-pp.'
    ],
    sections: [
      {
        title: '1. Types 0 et 1 : faits certains et situations probables',
        body: [
          'Le Type 0 exprime une loi scientifique ou une habitude constante : "If you heat water to 100°C, it boils." Les deux propositions sont au Present Simple.',
          'Le Type 1 exprime une condition réaliste et réalisable dans le futur : "If Modou revises every evening, he will pass his exam." La proposition en if est toujours au Present Simple (jamais will après if !), et la principale contient will (ou can / may / impératif).'
        ]
      },
      {
        title: '2. Type 2 : l’hypothèse imaginaire ou irréelle au présent',
        body: [
          'Le Type 2 imagine une situation contraire à la réalité actuelle ou très peu probable : "If I had a bicycle, I would ride to school faster." La proposition en if prend le Past Simple et la principale prend would + base verbale.',
          'Avec le verbe be, la forme soutenue et attendue aux examens est were à toutes les personnes, notamment dans l’expression de conseil : "If I were you, I would read the text twice."'
        ],
        table: {
          headers: ['Type', 'Proposition en If', 'Proposition principale', 'Sens'],
          rows: [
            ['Type 0', 'Present Simple', 'Present Simple', 'Vérité générale'],
            ['Type 1', 'Present Simple', 'will / can + BV', 'Condition réelle / probable'],
            ['Type 2', 'Past Simple (were)', 'would / could + BV', 'Irréel du présent'],
            ['Type 3', 'had + V-pp', 'would / could have + V-pp', 'Regret / irréel du passé']
          ]
        }
      },
      {
        title: '3. Type 3 : l’irréel du passé et les regrets',
        body: [
          'Le Type 3 revient sur le passé pour imaginer ce qui aurait pu se passer autrement : "If they had left earlier, they wouldn’t have missed the bus."',
          'Règle clé : on ne mélange jamais Type 2 et Type 3 sans raison précise dans les exercices de base : had + V-pp appelle would have + V-pp.'
        ],
        callout: {
          type: 'warning',
          title: 'Erreur à éviter',
          text: 'En anglais, on n’écrit jamais *If I will have time* ni *If he would come*. Le futur et would vont dans la proposition principale, pas après if.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-04-1',
        title: 'Exercice 1 : Identifier et conjuguer (Types 1 et 2)',
        prompt: 'Complétez : 1) If it rains tomorrow, we ___ (stay) at home. 2) If I ___ (be) the mayor, I would plant more trees in the city.',
        solution: '1) will stay (Type 1). 2) were (ou was, mais were est recommandé au BFEM — Type 2).'
      },
      {
        id: 'ex-3e-ang-04-2',
        title: 'Exercice 2 : Type 3 (Passé)',
        prompt: 'Conjuguez : "If Khady ___ (study) harder last term, she ___ (get) a better grade."',
        solution: 'had studied ; would have got (ou gotten).'
      },
      {
        id: 'ex-3e-ang-04-3',
        title: 'Exercice 3 : Vérité générale (Type 0)',
        prompt: 'Complétez : "If you mix blue and yellow, you ___ (get) green."',
        solution: 'get (Type 0 : Present Simple).'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "If I ___ you, I would accept the scholarship."',
        options: ['am', 'were', 'will be', 'had been'],
        correctIndex: 1,
        explanation: 'Dans une hypothèse irréelle au présent (Type 2), on emploie were : If I were you.'
      },
      {
        question: 'Complétez : "If she runs fast, she ___ the bus."',
        options: ['catches', 'would catch', 'will catch', 'caught'],
        correctIndex: 2,
        explanation: 'If + Present Simple appelle will + BV (Type 1).'
      },
      {
        question: 'Complétez : "If we had taken a map, we ___ lost."',
        options: ['wouldn’t get', 'wouldn’t have got', 'won’t get', 'didn’t get'],
        correctIndex: 1,
        explanation: 'Type 3 : If + had + V-pp -> would(n’t) have + V-pp.'
      },
      {
        question: 'Quelle phrase est incorrecte ?',
        options: ['If it is hot, ice melts.', 'If I see him, I will tell him.', 'If he will come, we will celebrate.', 'If they had money, they would travel.'],
        correctIndex: 2,
        explanation: 'On ne met pas will dans la proposition introduite par if.'
      }
    ],
    lexicon: [
      { term: 'If-clause', definition: 'Proposition subordonnée exprimant la condition.' },
      { term: 'Main clause', definition: 'Proposition principale exprimant la conséquence.' },
      { term: 'Type 2', definition: 'Conditionnel irréel du présent (Past Simple + would).' },
      { term: 'Type 3', definition: 'Conditionnel irréel du passé (Past Perfect + would have + V-pp).' }
    ]
  },
  {
    id: '3eme-ang-05-if-clauses-reformulation',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Reformuler une condition (If Clauses)',
    subtitle: 'Using unless, provided that, as long as, in case and inverted conditionals.',
    duration: '2 h',
    difficulty: 'Avancé',
    objectives: [
      'Remplacer if ... not par unless sans erreur de sens',
      'Employer provided (that), as long as et in case',
      'Maîtriser l’inversion formelle (Had I known..., Were I...) et otherwise'
    ],
    memo: [
      'Unless = If ... not (à moins que ... ne) -> toujours suivi d’un verbe affirmatif !',
      'Provided (that) / As long as = à condition que / pourvu que.',
      'Had + sujet + V-pp = If + sujet + had + V-pp (sans if).'
    ],
    sections: [
      {
        title: '1. Unless = If ... not',
        body: [
          'Unless signifie « à moins que / si ... ne ... pas ». Comme unless contient déjà l’idée négative, le verbe qui le suit reste à la forme affirmative : "You will fail unless you work hard" équivaut à "You will fail if you don’t work hard."',
          'Attention : lorsqu’on transforme une phrase de if ... not vers unless, on supprime not (et do/does/did) et on rétablit la forme affirmative du verbe.'
        ]
      },
      {
        title: '2. Provided that, As long as et In case',
        body: [
          'Provided (that) et as long as insistent sur une condition stricte (« à condition que ») : "You can borrow my dictionary as long as you return it tomorrow."',
          'In case exprime la précaution (« au cas où »), à ne pas confondre avec if : "Take an umbrella in case it rains" (prends un parapluie par précaution, qu’il pleuve ou non).'
        ],
        table: {
          headers: ['Connecteur', 'Équivalent / Sens', 'Exemple'],
          rows: [
            ['unless', 'if ... not (à moins que)', 'Unless he hurries, he will be late.'],
            ['provided (that) / as long as', 'à condition que', 'We’ll go out provided the weather is nice.'],
            ['in case', 'au cas où (précaution)', 'Write down the number in case you forget it.'],
            ['otherwise', 'sinon (dans la 2e phrase)', 'Study hard; otherwise you won’t succeed.']
          ]
        }
      },
      {
        title: '3. L’inversion sans If (registre soutenu)',
        body: [
          'Pour supprimer if dans un style élégant, on place l’auxiliaire avant le sujet : "Were she here, she would help us" (= If she were here...), "Had I known the truth, I would have stayed" (= If I had known...).',
          'Au Type 1, on utilise Should + sujet + BV : "Should you need help, call me."'
        ],
        callout: {
          type: 'tip',
          title: 'Méthode de transformation BFEM',
          text: 'Pour passer de "If you don’t water the plants, they will die" à Unless : remplacez "If you don’t" par "Unless you", et gardez le reste : "Unless you water the plants, they will die."'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-05-1',
        title: 'Exercice 1 : Réécrire avec Unless',
        prompt: 'Réécrivez sans changer le sens : "If she doesn’t leave now, she will miss the ferry."',
        solution: '"Unless she leaves now, she will miss the ferry." (Attention au -s de leaves à la 3e personne !).'
      },
      {
        id: 'ex-3e-ang-05-2',
        title: 'Exercice 2 : Supprimer If par inversion',
        prompt: 'Réécrivez en commençant par Had : "If they had listened to the guide, they wouldn’t have lost the way."',
        solution: '"Had they listened to the guide, they wouldn’t have lost the way."'
      },
      {
        id: 'ex-3e-ang-05-3',
        title: 'Exercice 3 : In case ou As long as ?',
        prompt: 'Complétez : "Bring some extra water ___ the trip takes longer than expected."',
        solution: 'in case (précaution).'
      }
    ],
    quiz: [
      {
        question: 'Laquelle de ces phrases a le même sens que "If you don’t revise, you won’t pass" ?',
        options: ['Unless you don’t revise, you won’t pass.', 'Unless you revise, you won’t pass.', 'Unless you revise, you will pass.', 'Provided you revise, you won’t pass.'],
        correctIndex: 1,
        explanation: 'Unless signifie déjà if ... not, donc le verbe qui suit est affirmatif (revise).'
      },
      {
        question: 'Que signifie "Had I seen him, I would have waved" ?',
        options: ['If I see him...', 'If I saw him...', 'If I had seen him...', 'Unless I saw him...'],
        correctIndex: 2,
        explanation: 'Had + sujet + V-pp est l’inversion de If + sujet + had + V-pp.'
      },
      {
        question: 'Complétez : "Save the file now ___ the power goes out."',
        options: ['unless', 'in case', 'otherwise', 'were'],
        correctIndex: 1,
        explanation: 'In case exprime une précaution face à une éventualité.'
      },
      {
        question: 'Complétez : "Hurry up; ___, the gate will be closed."',
        options: ['unless', 'provided', 'otherwise', 'in case'],
        correctIndex: 2,
        explanation: 'Otherwise signifie « sinon » et relie une consigne à sa conséquence négative.'
      }
    ],
    lexicon: [
      { term: 'Unless', definition: 'Conjonction signifiant « à moins que », suivie d’un verbe affirmatif.' },
      { term: 'Inversion', definition: 'Suppression de if en plaçant were, had ou should devant le sujet.' },
      { term: 'In case', definition: 'Locution de précaution signifiant « au cas où ».' },
      { term: 'Otherwise', definition: 'Adverbe de liaison signifiant « sinon ».' }
    ]
  },
  {
    id: '3eme-ang-06-wishes-regrets',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Souhaits et regrets (Wishes and Regrets)',
    subtitle: 'Expressing present wishes, past regrets and annoyance with wish and if only.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Exprimer un souhait sur le présent avec I wish / If only + Past Simple',
      'Exprimer un regret sur le passé avec I wish / If only + Past Perfect',
      'Formuler un reproche ou un souhait de changement avec wish + would + BV'
    ],
    memo: [
      'Souhait sur le présent : I wish + sujet + Past Simple (were pour be).',
      'Regret sur le passé : I wish + sujet + had + V-pp.',
      'Agacement / reproche à autrui : I wish + sujet + would + BV (jamais I wish I would).'
    ],
    sections: [
      {
        title: '1. Souhait irréel dans le présent : Wish + Past Simple',
        body: [
          'Quand on regrette une situation présente et qu’on aimerait qu’elle soit différente, on utilise I wish (ou If only, plus expressif) suivi du Past Simple : "I wish I spoke English fluently" (= malheureusement, je ne le parle pas couramment).',
          'Comme au conditionnel Type 2, on préfère were à was : "If only my village were closer to the main road."'
        ]
      },
      {
        title: '2. Regret sur le passé : Wish + Past Perfect',
        body: [
          'Pour exprimer un regret à propos d’une action déjà passée, on utilise I wish / If only + had + participe passé : "Oumar failed because he played too much. He wishes he had worked harder."',
          'Astuce : si la phrase de départ est au passé négatif ("I didn’t bring my coat"), le regret passe au Past Perfect affirmatif ("I wish I had brought my coat").'
        ],
        table: {
          headers: ['Situation réelle', 'Structure avec Wish / If only', 'Exemple'],
          rows: [
            ['Présent (I am short)', 'wish + Past Simple (were)', 'I wish I were taller.'],
            ['Passé (I missed the bus)', 'wish + Past Perfect (had + V-pp)', 'I wish I hadn’t missed the bus.'],
            ['Agacement (He makes noise)', 'wish + would + BV', 'I wish he would stop shouting.']
          ]
        }
      },
      {
        title: '3. Souhait de changement / agacement : Wish + would',
        body: [
          'Pour demander poliment ou avec agacement qu’une personne ou la météo change de comportement, on emploie wish + sujet différent + would + BV : "I wish it would stop raining!"',
          'Attention : on n’utilise pas would quand le sujet de wish et le sujet du second verbe sont identiques (on dit "I wish I could fly", pas *I wish I would fly*).'
        ],
        callout: {
          type: 'info',
          title: 'Règle d’or de la transformation',
          text: 'On inverse toujours la polarité (affirmatif <-> négatif) et on recule d’un temps : présent -> passé ; passé -> Past Perfect.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-06-1',
        title: 'Exercice 1 : Transformer un constat présent en souhait',
        prompt: 'Réécrivez avec I wish : "It’s a pity I don’t have enough money to buy this book."',
        solution: '"I wish I had enough money to buy this book."'
      },
      {
        id: 'ex-3e-ang-06-2',
        title: 'Exercice 2 : Transformer un fait passé en regret',
        prompt: 'Réécrivez avec If only : "She regrets shouting at her little brother yesterday."',
        solution: '"If only she hadn’t shouted at her little brother yesterday."'
      },
      {
        id: 'ex-3e-ang-06-3',
        title: 'Exercice 3 : Choisir la bonne forme',
        prompt: 'Complétez : "I wish my neighbours ___ (turn) down their music; I can’t sleep!"',
        solution: 'would turn (agacement envers autrui).'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "I don’t know the answer. I wish I ___ it."',
        options: ['know', 'knew', 'had known', 'will know'],
        correctIndex: 1,
        explanation: 'Le constat est au présent ("don’t know"), donc le souhait prend le Past Simple (knew).'
      },
      {
        question: 'Complétez : "She didn’t listen to my advice. Now she wishes she ___ to me."',
        options: ['listens', 'listened', 'had listened', 'would listen'],
        correctIndex: 2,
        explanation: 'Le fait regretté est dans le passé ("didn’t listen") : Past Perfect (had listened).'
      },
      {
        question: 'Quelle phrase est correcte ?',
        options: ['I wish I would be rich.', 'I wish I had a car.', 'I wish I am taller.', 'If only I didn’t forgot my keys.'],
        correctIndex: 1,
        explanation: 'I wish + sujet + Past Simple (had) est correct pour un souhait présent.'
      },
      {
        question: 'Que traduit "If only"?',
        options: ['Une simple habitude', 'Un souhait ou regret encore plus fort que I wish', 'Une obligation légale', 'Une action future certaine'],
        correctIndex: 1,
        explanation: 'If only (« Si seulement ! ») renforce le souhait ou le regret.'
      }
    ],
    lexicon: [
      { term: 'Wish', definition: 'Verbe exprimant un souhait ou un regret avec décalage de temps.' },
      { term: 'If only', definition: 'Locution exclamative équivalente à « Si seulement ».' },
      { term: 'Regret', definition: 'Sentiment portant sur une action passée (wish + Past Perfect).' },
      { term: 'Polarité inversée', definition: 'Passage d’une phrase affirmative à négative (et inversement) lors d’une réécriture.' }
    ]
  },
  {
    id: '3eme-ang-07-would-rather',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Exprimer une préférence (Would rather)',
    subtitle: 'Distinguishing same-subject and different-subject constructions with would rather and prefer.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Utiliser would rather + BV (sans to) quand le sujet ne change pas',
      'Employer would rather + sujet + Past Simple / Past Perfect quand on souhaite qu’un autre agisse',
      'Comparer would rather, had better et prefer'
    ],
    memo: [
      'Même sujet : I would rather stay home than go out (BV sans to).',
      'Sujet différent (présent/futur) : I would rather you stayed home (Past Simple).',
      'Ne pas confondre : would rather (préférence) ≠ had better (conseil fort : il vaudrait mieux).'
    ],
    sections: [
      {
        title: '1. Même sujet : Would rather + base verbale',
        body: [
          'Quand la personne qui exprime la préférence est aussi celle qui fait l’action, on utilise would rather (souvent contracté en ’d rather) suivi directement de la base verbale sans to : "I’d rather drink attaya than coffee."',
          'À la forme négative, not se place devant le verbe : "She’d rather not walk alone at night."'
        ]
      },
      {
        title: '2. Sujet différent : Would rather + sujet + Past Simple / Past Perfect',
        body: [
          'Lorsque l’on préfère que quelqu’un d’autre fasse quelque chose maintenant ou plus tard, on emploie le Past Simple après le nouveau sujet : "My father would rather I studied engineering" (il préférerait que j’étudie...).',
          'Si la préférence porte sur un fait passé (regret), on utilise le Past Perfect : "I’d rather you hadn’t told him the secret."'
        ],
        table: {
          headers: ['Cas', 'Structure', 'Exemple'],
          rows: [
            ['Même sujet (présent/futur)', 'would rather (not) + BV', 'We’d rather take the bus.'],
            ['Sujet différent (présent/futur)', 'would rather + S + Past Simple', 'I’d rather you came tomorrow.'],
            ['Sujet différent (passé)', 'would rather + S + had + V-pp', 'I’d rather she hadn’t left so early.'],
            ['Comparaison avec prefer', 'prefer + V-ing / to + BV', 'I prefer reading to watching TV.']
          ]
        }
      },
      {
        title: '3. Comparer Would rather, Prefer et Had better',
        body: [
          'Prefer s’emploie avec V-ing ("I prefer swimming to running") ou would prefer + to + BV ("I’d prefer to stay").',
          'Had better (’d better) n’exprime pas une préférence personnelle, mais un conseil urgent ou une mise en garde : "You’d better revise now, or you’ll fail."'
        ],
        callout: {
          type: 'warning',
          title: 'Piège de syntaxe',
          text: 'On dit "I’d rather GO" (sans to) mais "I’d prefer TO GO" (avec to), et "I’d rather YOU WENT" (passé quand le sujet change).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-07-1',
        title: 'Exercice 1 : Même sujet vs sujet différent',
        prompt: 'Complétez avec la forme correcte : 1) I’d rather ___ (wait) here. 2) I’d rather you ___ (not / smoke) inside the room.',
        solution: '1) wait (même sujet : BV sans to). 2) didn’t smoke (sujet différent : Past Simple).'
      },
      {
        id: 'ex-3e-ang-07-2',
        title: 'Exercice 2 : Réécrire avec would rather',
        prompt: 'Réécrivez : "I prefer to revise in the morning rather than at night."',
        solution: '"I would rather revise in the morning than at night."'
      },
      {
        id: 'ex-3e-ang-07-3',
        title: 'Exercice 3 : Would rather ou Had better ?',
        prompt: 'Choisissez : "The sky is dark and the exam starts in ten minutes. We ___ hurry up!"',
        solution: 'had better (conseil urgent, pas une simple préférence).'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "I would rather ___ to Saint-Louis by train."',
        options: ['to go', 'go', 'going', 'went'],
        correctIndex: 1,
        explanation: 'Avec le même sujet, would rather est suivi de la base verbale sans to.'
      },
      {
        question: 'Complétez : "My teacher would rather we ___ our homework on time."',
        options: ['hand in', 'handed in', 'to hand in', 'will hand in'],
        correctIndex: 1,
        explanation: 'Le sujet change (my teacher -> we) : on emploie le Past Simple (handed in).'
      },
      {
        question: 'Où se place not dans "would rather" au négatif (même sujet) ?',
        options: ['I wouldn’t rather go.', 'I would rather not go.', 'I would not rather to go.', 'I rather wouldn’t go.'],
        correctIndex: 1,
        explanation: 'La négation usuelle est would rather not + base verbale.'
      },
      {
        question: 'Quelle structure exprime une mise en garde ou un conseil pressant ?',
        options: ['would rather', 'had better', 'prefer', 'wish'],
        correctIndex: 1,
        explanation: 'Had better + BV exprime ce qu’il vaut mieux faire pour éviter un problème.'
      }
    ],
    lexicon: [
      { term: 'Would rather', definition: 'Locution exprimant une préférence (« je préférerais »).' },
      { term: 'Had better', definition: 'Locution exprimant un conseil urgent (« tu ferais mieux de »).' },
      { term: 'Than', definition: 'Conjonction introduisant le second terme de la préférence après rather.' },
      { term: 'Subjonctif passé anglais', definition: 'Emploi du Past Simple après would rather + nouveau sujet.' }
    ]
  },
  {
    id: '3eme-ang-08-reported-speech',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Discours direct et discours rapporté (Reported Speech)',
    subtitle: 'Shifting tenses, pronouns, time expressions, questions and commands accurately.',
    duration: '2 h',
    difficulty: 'Avancé',
    objectives: [
      'Appliquer la concordance des temps (backshift) lorsque le verbe introducteur est au passé',
      'Adapter les pronoms, les adjectifs possessifs et les repères de temps et de lieu',
      'Rapporter des déclarations, des questions (if / wh-) et des ordres (told + to + BV)'
    ],
    memo: [
      'Si le verbe introducteur est au passé (said, told, asked) : Present -> Past, Past -> Past Perfect, will -> would, can -> could.',
      'Question fermée rapportée : asked + if/whether + sujet + verbe (ordre déclaratif !).',
      'Ordre / conseil rapporté : told/asked + personne + (not) to + BV.'
    ],
    sections: [
      {
        title: '1. La concordance des temps et des repères',
        body: [
          'Quand on rapporte les paroles de quelqu’un avec un verbe introducteur au passé ("Aïssatou said that...", "He told me that..."), les verbes reculent d’un cran dans le passé (backshift).',
          'En même temps, les pronoms (I -> he/she), les repères temporels (now -> then, today -> that day, tomorrow -> the next day, yesterday -> the day before) et spatiaux (here -> there, this -> that) s’adaptent au point de vue de celui qui rapporte.'
        ],
        table: {
          headers: ['Discours direct', 'Discours rapporté (verbe au passé)', 'Exemple'],
          rows: [
            ['Present Simple (am/work)', 'Past Simple (was/worked)', '"I like tea" -> He said he liked tea.'],
            ['Present Continuous', 'Past Continuous', '"She is reading" -> He said she was reading.'],
            ['Past Simple / Present Perfect', 'Past Perfect (had + V-pp)', '"I saw him" -> She said she had seen him.'],
            ['will / can / must', 'would / could / had to', '"I will come" -> He said he would come.']
          ]
        }
      },
      {
        title: '2. Rapporter des questions',
        body: [
          'Dans une question rapportée, on supprime le point d’interrogation et l’inversion auxiliaire-sujet : l’ordre redevient sujet + verbe, sans do/does/did !',
          'Pour une question oui/non, on introduit if ou whether : "Where do you live?" -> "He asked me where I lived." ; "Did you pass?" -> "She asked me if I had passed."'
        ]
      },
      {
        title: '3. Rapporter des ordres et des demandes',
        body: [
          'Un impératif devient un infinitif précédé de to (ou not to à la forme négative) après tell, ask, order, advise : "Open your books!" -> "The teacher told us to open our books." ; "Don’t be late!" -> "She told me not to be late."'
        ],
        callout: {
          type: 'warning',
          title: 'Say vs Tell',
          text: 'On écrit "He said (that)..." ou "He said TO me...", mais "He told ME (that)..." sans préposition to après told.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-08-1',
        title: 'Exercice 1 : Déclaration au discours rapporté',
        prompt: 'Transformez : Moussa said: "I am revising my lessons now and I will finish tomorrow."',
        solution: 'Moussa said (that) he was revising his lessons then and (that) he would finish the next day.'
      },
      {
        id: 'ex-3e-ang-08-2',
        title: 'Exercice 2 : Questions rapportées',
        prompt: 'Transformez : 1) The nurse asked me: "Do you feel better today?" 2) She asked: "Where did you buy this mango?"',
        solution: '1) The nurse asked me if/whether I felt better that day. 2) She asked where I had bought that mango.'
      },
      {
        id: 'ex-3e-ang-08-3',
        title: 'Exercice 3 : Ordre négatif',
        prompt: 'Transformez : The coach told the players: "Don’t forget your water bottles!"',
        solution: 'The coach told the players not to forget their water bottles.'
      }
    ],
    quiz: [
      {
        question: 'Transformez : "I can swim," said Ali.',
        options: ['Ali said he can swim.', 'Ali said he could swim.', 'Ali told he could swim.', 'Ali said that I could swim.'],
        correctIndex: 1,
        explanation: 'Can devient could après said, et I devient he.'
      },
      {
        question: 'Transformez : "Are you ready?" she asked me.',
        options: ['She asked me am I ready.', 'She asked me if I was ready.', 'She asked me if was I ready.', 'She asked me that I was ready.'],
        correctIndex: 1,
        explanation: 'Question fermée rapportée : if + sujet + verbe (sans inversion).'
      },
      {
        question: 'Comment devient "yesterday" au discours rapporté ?',
        options: ['the next day', 'that day', 'the day before', 'then'],
        correctIndex: 2,
        explanation: 'Yesterday devient the day before (ou the previous day).'
      },
      {
        question: 'Transformez : "Don’t touch the wire!" he warned us.',
        options: ['He warned us to not touch the wire.', 'He warned us not to touch the wire.', 'He warned us didn’t touch the wire.', 'He said us not touch the wire.'],
        correctIndex: 1,
        explanation: 'L’ordre négatif rapporté suit la structure : verbe + complément + not to + BV.'
      }
    ],
    lexicon: [
      { term: 'Backshift', definition: 'Recul d’un temps vers le passé lorsque le verbe introducteur est au passé.' },
      { term: 'Reporting verb', definition: 'Verbe introducteur du discours (say, tell, ask, explain).' },
      { term: 'If / Whether', definition: 'Conjonctions introduisant une question fermée rapportée.' },
      { term: 'Indirect command', definition: 'Ordre rapporté à l’aide de (not) to + base verbale.' }
    ]
  },
  {
    id: '3eme-ang-09-passive-voice',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Voix active et voix passive (Passive Voice)',
    subtitle: 'Forming the passive across tenses, with modals and double-object verbs.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Passer de la voix active à la voix passive en conservant exactement le temps d’origine',
      'Employer by + agent uniquement quand l’auteur de l’action apporte une information utile',
      'Maîtriser le passif avec les modaux et les verbes à deux compléments (give, offer, tell)'
    ],
    memo: [
      'Formule universelle du passif : BE (conjugué au temps de la phrase active) + participe passé.',
      'L’objet de l’actif devient le sujet du passif ; le sujet actif devient complément d’agent (by ...).',
      'Modaux au passif : modal + be + participe passé (must be cleaned).'
    ],
    sections: [
      {
        title: '1. Mécanisme de transformation Active -> Passive',
        body: [
          'À la voix active, le sujet fait l’action : "Senegalese farmers grow groundnuts." À la voix passive, le sujet subit l’action : "Groundnuts are grown by Senegalese farmers."',
          'Le secret pour ne jamais se tromper est de conjuguer l’auxiliaire BE exactement au même temps que le verbe actif, puis d’ajouter le participe passé du verbe principal.'
        ],
        table: {
          headers: ['Temps', 'Voix active', 'Voix passive (BE + V-pp)'],
          rows: [
            ['Present Simple', 'writes', 'is / are written'],
            ['Present Continuous', 'is writing', 'is / are being written'],
            ['Past Simple', 'wrote', 'was / were written'],
            ['Present Perfect', 'has written', 'has / have been written'],
            ['Future / Modal', 'will write / must write', 'will be written / must be written']
          ]
        }
      },
      {
        title: '2. Omission de l’agent et passif impersonnel',
        body: [
          'Quand le sujet actif est vague (someone, people, they, everybody), on ne met pas "by someone" ou "by people" au passif : "Someone stole my bike" -> "My bike was stolen."',
          'Dans la presse ou les textes scientifiques, on rencontre aussi le passif impersonnel : "It is said that..." ou "Dakar is known to be..."'
        ]
      },
      {
        title: '3. Verbes à deux compléments (give, send, show, ask)',
        body: [
          'Avec un verbe suivi de deux compléments ("The headmaster gave Awa a prize"), on privilégie en anglais le complément de personne comme sujet du passif : "Awa was given a prize by the headmaster." (On peut aussi dire "A prize was given to Awa", mais la première forme est plus naturelle).'
        ],
        callout: {
          type: 'tip',
          title: 'Vérification rapide',
          text: 'Comptez toujours les mots verbaux : un actif continu (is building) donne un passif en trois mots (is being built) ; un actif au Present Perfect (have built) donne un passif en trois mots (have been built).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-09-1',
        title: 'Exercice 1 : Transformer au passif',
        prompt: 'Mettez au passif : 1) People speak Wolof in Senegal. 2) The pupils are decorating the hall. 3) Someone has broken the window.',
        solution: '1) Wolof is spoken in Senegal. 2) The hall is being decorated by the pupils. 3) The window has been broken.'
      },
      {
        id: 'ex-3e-ang-09-2',
        title: 'Exercice 2 : Passif avec modal et double objet',
        prompt: 'Mettez au passif : 1) We must protect the mangrove forests. 2) The NGO offered the school ten computers.',
        solution: '1) The mangrove forests must be protected. 2) The school was offered ten computers by the NGO.'
      },
      {
        id: 'ex-3e-ang-09-3',
        title: 'Exercice 3 : Revenir à la voix active',
        prompt: 'Remettez à la voix active : "The bridge was built by engineers in 2019."',
        solution: '"Engineers built the bridge in 2019."'
      }
    ],
    quiz: [
      {
        question: 'Quel est le passif de "They built this school in 1995" ?',
        options: ['This school is built in 1995.', 'This school was built in 1995.', 'This school were built in 1995.', 'This school has been built in 1995.'],
        correctIndex: 1,
        explanation: 'Built est au Past Simple et school est singulier : was built.'
      },
      {
        question: 'Complétez : "The classroom ___ right now."',
        options: ['is cleaning', 'is being cleaned', 'has cleaned', 'was cleaned'],
        correctIndex: 1,
        explanation: 'Right now + sens passif = Present Continuous passif (is being cleaned).'
      },
      {
        question: 'Complétez : "Plastic bags should ___."',
        options: ['be ban', 'be banned', 'being banned', 'banned'],
        correctIndex: 1,
        explanation: 'Modal + be + participe passé : should be banned.'
      },
      {
        question: 'Dans quel cas omet-on "by ..." au passif ?',
        options: ['Quand l’agent est un nom propre célèbre', 'Quand l’agent est inconnu ou vague (someone, people)', 'Quand le verbe est au Past Simple', 'Jamais'],
        correctIndex: 1,
        explanation: 'On supprime by someone / by people / by they car ils n’apportent aucune précision.'
      }
    ],
    lexicon: [
      { term: 'Passive voice', definition: 'Forme verbale (be + participe passé) mettant l’accent sur l’objet qui subit l’action.' },
      { term: 'Agent', definition: 'Auteur réel de l’action introduit par by.' },
      { term: 'Past participle', definition: 'Troisième colonne des verbes (written, spoken, built).' },
      { term: 'Indirect object', definition: 'Complément d’attribution (Awa dans give Awa a prize) pouvant devenir sujet passif.' }
    ]
  },
  {
    id: '3eme-ang-10-question-words',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Les mots interrogatifs (Question Words)',
    subtitle: 'Asking precise questions with Wh- words, How combinations and subject vs object questions.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Choisir le bon mot interrogatif (who, whom, whose, which, what, where, when, why, how)',
      'Maîtriser les combinaisons avec How (how long, how far, how often, how much/many, how old)',
      'Distinguer question sur le sujet (sans do/does/did) et question sur l’objet (avec auxiliaire)'
    ],
    memo: [
      'Ordre standard : Wh- + auxiliaire + sujet + verbe (Where did you go?).',
      'Question sur le sujet : Who / What + verbe directement, sans do/does/did (Who broke the glass?).',
      'How long (durée), How far (distance), How often (fréquence), How many (dénombrable), How much (indénombrable / prix).'
    ],
    sections: [
      {
        title: '1. Les Wh- words et leurs nuances',
        body: [
          'Les mots interrogatifs précisent l’information recherchée : Who (personne), Whose (possession : « à qui »), What (chose/information large), Which (choix limité parmi un ensemble : "Which bus goes to Rufisque, the 15 or the 23?"), Where (lieu), When (moment), Why (cause/but).'
        ],
        table: {
          headers: ['Mot interrogatif', 'Ce qu’il interroge', 'Exemple'],
          rows: [
            ['Whose', 'Propriétaire', 'Whose bag is this?'],
            ['Which', 'Choix limité', 'Which subject do you prefer?'],
            ['How long', 'Durée', 'How long have you lived in Ziguinchor?'],
            ['How far', 'Distance', 'How far is Mbour from Dakar?'],
            ['How often', 'Fréquence', 'How often do you play basketball?'],
            ['How many / much', 'Quantité / Prix', 'How many pupils are absent?']
          ]
        }
      },
      {
        title: '2. Question sur l’objet vs Question sur le sujet',
        body: [
          'Quand le mot interrogatif porte sur le complément (objet), on utilise l’auxiliaire do/does/did (ou be/have/modal) : "Who did Mariama call?" (Qui Mariama a-t-elle appelé ?).',
          'Quand Who ou What représente le sujet qui fait l’action, on ne met PAS do/does/did : "Who called Mariama?" (Qui a appelé Mariama ?). Cette distinction est un grand classique des épreuves d’anglais.'
        ],
        callout: {
          type: 'info',
          title: 'Préposition en fin de question',
          text: 'En anglais courant, les prépositions se placent à la fin de la question : "Who are you waiting for?" ou "What are they talking about?"'
        }
      },
      {
        title: '3. How + adjectif / adverbe',
        body: [
          'On forme de nombreuses questions précises avec How : How tall (taille), How deep (profondeur), How fast (vitesse), How old (âge). Pour répondre à "How long...", on utilise souvent for ou since.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-10-1',
        title: 'Exercice 1 : Trouver la question correspondant au mot souligné',
        prompt: 'Posez la question portant sur l’élément entre crochets : 1) Fatou goes to the library [twice a week]. 2) It is [80 km] from Dakar to Thiès. 3) [Moussa] won the prize.',
        solution: '1) How often does Fatou go to the library? 2) How far is it from Dakar to Thiès? 3) Who won the prize? (Question sur le sujet : pas de did).'
      },
      {
        id: 'ex-3e-ang-10-2',
        title: 'Exercice 2 : Whose, Which ou What ?',
        prompt: 'Complétez : 1) ___ notebook is on my desk? 2) ___ of these three shirts do you want?',
        solution: '1) Whose (possession). 2) Which (choix limité).'
      },
      {
        id: 'ex-3e-ang-10-3',
        title: 'Exercice 3 : How much ou How many ?',
        prompt: 'Complétez : 1) ___ sugar do you put in your tea? 2) ___ brothers have you got?',
        solution: '1) How much (indénombrable). 2) How many (dénombrable pluriel).'
      }
    ],
    quiz: [
      {
        question: 'Quelle question porte sur la fréquence ?',
        options: ['How long', 'How far', 'How often', 'How much'],
        correctIndex: 2,
        explanation: 'How often signifie « à quelle fréquence / combien de fois ».'
      },
      {
        question: 'Quelle question est correcte pour trouver l’auteur de l’action (sujet) ?',
        options: ['Who did invent the telephone?', 'Who invented the telephone?', 'Who was invent the telephone?', 'Whom invented the telephone?'],
        correctIndex: 1,
        explanation: 'Question sur le sujet : Who + verbe conjugué directement, sans did.'
      },
      {
        question: 'Complétez : "___ pen is this? Is it yours, Aminata?"',
        options: ['Who', 'Whom', 'Whose', 'Which'],
        correctIndex: 2,
        explanation: 'Whose interroge sur le propriétaire (« à qui »).'
      },
      {
        question: 'Complétez : "___ have you been waiting for the bus?" — "For twenty minutes."',
        options: ['How far', 'How many', 'How long', 'How often'],
        correctIndex: 2,
        explanation: 'Une réponse en durée ("for twenty minutes") répond à How long.'
      }
    ],
    lexicon: [
      { term: 'Subject question', definition: 'Question où Who/What est sujet et se passe de do/does/did.' },
      { term: 'Object question', definition: 'Question portant sur le complément et nécessitant un auxiliaire.' },
      { term: 'Whose', definition: 'Mot interrogatif exprimant la possession.' },
      { term: 'Stranded preposition', definition: 'Préposition placée en fin de question (Where do you come from?).' }
    ]
  }
];
