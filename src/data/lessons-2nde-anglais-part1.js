export const LESSONS_2NDE_ANGLAIS_PART1 = [
  {
    id: '2nde-ang-01-present-tenses',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Les temps du présent (The Present Tenses)',
    subtitle: 'Present Simple, Present Continuous, Present Perfect and Present Perfect Continuous in context.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer état permanent, action en cours, bilan présent et action qui dure jusqu’au présent',
      'Employer le Present Simple pour les titres de presse, résumés et emplois du temps',
      'Maîtriser les nuances entre Present Perfect Simple (résultat) et Continuous (activité / durée)'
    ],
    memo: [
      'Present Simple : habitude, vérité générale, horaire fixe, commentaire sportif.',
      'Present Continuous : action en cours, évolution graduelle ("getting better"), irritation avec always ("He is always complaining").',
      'Present Perfect Simple (résultat quantifié : "I have read 3 books") vs Continuous (durée : "I have been reading for 2 hours").'
    ],
    sections: [
      {
        title: '1. Present Simple vs Present Continuous : nuances de Seconde',
        body: [
          'Au lycée, on dépasse la règle simple : le Present Continuous s’emploie aussi avec always / constantly pour exprimer un reproche ("She is always losing her keys!") ou pour décrire un changement progressif ("Dakar’s public transport is expanding rapidly").',
          'Attention aux verbes d’état (see, think, have, taste) qui changent parfois de sens à la forme continue : "I think you are right" (opinion = état) vs "I am thinking about my future" (réflexion active = action).'
        ],
        table: {
          headers: ['Temps', 'Focus principal', 'Exemple'],
          rows: [
            ['Present Simple', 'Fait permanent, routine, horaire', 'The train leaves Thiès at 7:30 a.m.'],
            ['Present Continuous', 'Action en cours, évolution, agacement', 'More girls are entering engineering schools.'],
            ['Present Perfect Simple', 'Résultat achevé, expérience, quantité', 'She has written four essays this term.'],
            ['Present Perfect Cont.', 'Durée, effort continu jusqu’à maintenant', 'They have been discussing the project since 9 a.m.']
          ]
        }
      },
      {
        title: '2. Present Perfect Simple vs Present Perfect Continuous',
        body: [
          'Le Present Perfect Simple met l’accent sur le résultat accompli ou la quantité ("Someone has eaten all the mangoes" -> il n’en reste plus). Le Present Perfect Continuous insiste sur le déroulement ou la durée ("Someone has been eating my mangoes" -> il en reste peut-être, on voit les traces).'
        ]
      },
      {
        title: '3. Been to vs Gone to',
        body: [
          '"Awa has been to Saint-Louis" = elle y est allée et en est revenue (expérience). "Awa has gone to Saint-Louis" = elle est partie là-bas et n’est pas encore rentrée.'
        ],
        callout: {
          type: 'tip',
          title: 'How many vs How long',
          text: '"How many pages have you read?" -> Present Perfect Simple (résultat chiffré). "How long have you been reading?" -> Present Perfect Continuous (durée).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-01-1',
        title: 'Exercice 1 : Verbe d’état ou d’action ?',
        prompt: 'Complétez : 1) I ___ (have) a new laptop. 2) Don’t disturb him; he ___ (have) lunch right now.',
        solution: '1) have (possession = état). 2) is having (action de manger).'
      },
      {
        id: 'ex-2nde-ang-01-2',
        title: 'Exercice 2 : Simple ou Continuous ?',
        prompt: 'Complétez : "Look at your muddy shoes! What ___ (you / do)?"',
        solution: 'have you been doing (activité récente dont on voit les traces).'
      },
      {
        id: 'ex-2nde-ang-01-3',
        title: 'Exercice 3 : Been ou Gone ?',
        prompt: 'Complétez : "Where is Moussa?" — "He has ___ to the library; he’ll be back at 5 p.m."',
        solution: 'gone (il y est encore).'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "How many emails ___ today?"',
        options: ['have you been sending', 'have you sent', 'are you sending', 'do you sent'],
        correctIndex: 1,
        explanation: 'How many demande un bilan quantifié : Present Perfect Simple (have you sent).'
      },
      {
        question: 'Que signifie "You are always interrupting me!" ?',
        options: ['Une vérité scientifique', 'Un reproche / une irritation', 'Une action passée', 'Une promesse'],
        correctIndex: 1,
        explanation: 'Present Continuous + always exprime une habitude jugée agaçante.'
      },
      {
        question: 'Complétez : "The climate ___ warmer every decade."',
        options: ['gets', 'is getting', 'has got', 'was getting'],
        correctIndex: 1,
        explanation: 'Une évolution progressive en cours s’exprime au Present Continuous.'
      },
      {
        question: 'Quelle phrase signifie « Elle est déjà allée à Ziguinchor (et elle est ici maintenant) » ?',
        options: ['She has gone to Ziguinchor.', 'She has been to Ziguinchor.', 'She is going to Ziguinchor.', 'She went to Ziguinchor now.'],
        correctIndex: 1,
        explanation: 'Has been to indique un aller-retour déjà effectué.'
      }
    ],
    lexicon: [
      { term: 'Dynamic verb', definition: 'Verbe d’action compatible avec la forme progressive (-ing).' },
      { term: 'Stative verb', definition: 'Verbe d’état (know, belong, seem) généralement incompatible avec -ing.' },
      { term: 'Been to', definition: 'Allé et revenu d’un lieu.' },
      { term: 'Gone to', definition: 'Parti vers un lieu et toujours là-bas.' }
    ]
  },
  {
    id: '2nde-ang-02-past-tenses',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Les temps du passé (The Past Tenses)',
    subtitle: 'Past Simple, Past Continuous, Past Perfect and contrasting used to, would and be used to.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Enchaîner avec précision Past Simple, Past Continuous et Past Perfect (Simple et Continuous)',
      'Distinguer used to + BV (état ou habitude passée révolue) et would + BV (habitude passée répétée, action seulement)',
      'Ne plus confondre used to + BV et be/get used to + V-ing'
    ],
    memo: [
      'used to + BV : état ou action habituelle du passé qui n’existe plus ("There used to be a cinema here").',
      'would + BV (passé) : action répétée dans le passé (jamais pour un état comme *would live* ou *would be*).',
      'be / get used to + V-ing / nom : être / s’habituer à quelque chose (à tous les temps !).'
    ],
    sections: [
      {
        title: '1. Past Simple, Past Continuous et Past Perfect',
        body: [
          'Dans un récit, le Past Simple fait avancer l’histoire, le Past Continuous pose le décor ou l’action interrompue, et le Past Perfect (had + V-pp) ou Past Perfect Continuous (had been + V-ing) situe une action ou une durée antérieure au repère passé : "When they arrived, we had been waiting for an hour."'
        ]
      },
      {
        title: '2. Habitudes passées : Used to vs Would',
        body: [
          'Used to + base verbale (négation didn’t use to, question Did ... use to?) exprime aussi bien une action répétée qu’un état passé révolu : "I used to live in Kaolack" / "I used to play football every Sunday."',
          'Would + base verbale peut remplacer used to uniquement pour des ACTIONS répétées dans un récit nostalgique ("Every evening, our grandmother would tell us stories"), jamais pour un état (*My father would have a blue car* est incorrect).'
        ],
        table: {
          headers: ['Structure', 'Suivi de', 'Sens'],
          rows: [
            ['used to', 'Base verbale', 'Habitude ou état passé aujourd’hui terminé'],
            ['would (passé)', 'Base verbale', 'Action répétée du passé (jamais un état)'],
            ['be used to', 'V-ing ou nom', 'Avoir l’habitude de (présent, passé ou futur)'],
            ['get used to', 'V-ing ou nom', 'S’habituer progressivement à']
          ]
        }
      },
      {
        title: '3. Be used to / Get used to + V-ing',
        body: [
          'Ici, used est un adjectif (« habitué ») et to est une préposition suivie d’un nom ou d’un gérondif (-ing) : "She isn’t used to speaking in public yet, but she’ll soon get used to it."'
        ],
        callout: {
          type: 'warning',
          title: 'Attention à didn’t use to',
          text: 'À la forme négative et interrogative de used to, le -d disparaît après did : "Did you use to walk to school?" / "He didn’t use to like coffee."'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-02-1',
        title: 'Exercice 1 : Used to ou Would ?',
        prompt: 'Dans quelle phrase peut-on utiliser would à la place de used to ? a) There used to be a baobab in the yard. b) In summer, we used to swim every afternoon.',
        solution: 'Uniquement dans b) ("we would swim..."), car swim est une action répétée, alors que be dans a) est un verbe d’état.'
      },
      {
        id: 'ex-2nde-ang-02-2',
        title: 'Exercice 2 : Used to + BV vs Be used to + V-ing',
        prompt: 'Complétez : 1) Before moving to Dakar, I used to ___ (live) in a quiet village. 2) Now I am used to ___ (take) the bus in heavy traffic.',
        solution: '1) live. 2) taking.'
      },
      {
        id: 'ex-2nde-ang-02-3',
        title: 'Exercice 3 : Past Perfect Continuous',
        prompt: 'Complétez : "Her eyes were red because she ___ (cry) for a long time."',
        solution: 'had been crying.'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "My grandfather ___ tell us folk tales under the mango tree."',
        options: ['was used to', 'would', 'uses to', 'had'],
        correctIndex: 1,
        explanation: 'Would + BV exprime une action répétée dans le passé.'
      },
      {
        question: 'Complétez : "Did you ___ play basketball at middle school?"',
        options: ['used to', 'use to', 'using to', 'be used to'],
        correctIndex: 1,
        explanation: 'Après did, use to perd son -d final.'
      },
      {
        question: 'Complétez : "It took him two months to get used to ___ on the left in London."',
        options: ['drive', 'driving', 'drove', 'driven'],
        correctIndex: 1,
        explanation: 'Get used to est suivi du gérondif (-ing) : driving.'
      },
      {
        question: 'Quelle phrase est incorrecte ?',
        options: ['She used to have long hair.', 'She would have long hair.', 'She didn’t use to wear glasses.', 'She is used to waking up early.'],
        correctIndex: 1,
        explanation: 'On ne peut pas utiliser would pour un état passé (have long hair).'
      }
    ],
    lexicon: [
      { term: 'Used to', definition: 'Auxiliaire du passé exprimant une habitude ou situation révolue.' },
      { term: 'Be used to', definition: 'Être habitué à (+ nom ou V-ing).' },
      { term: 'Get used to', definition: 'S’habituer progressivement à (+ nom ou V-ing).' },
      { term: 'Past Perfect Continuous', definition: 'had been + V-ing, soulignant la durée d’une action antérieure dans le passé.' }
    ]
  },
  {
    id: '2nde-ang-03-future-tenses',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Le futur (The Future Tenses)',
    subtitle: 'Will, be going to, present forms, Future Continuous, Future Perfect and be about to.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser toutes les façons d’exprimer le futur (will, going to, Present Continuous, Present Simple pour horaires)',
      'Employer le Future Continuous et le Future Perfect (Simple & Continuous)',
      'Utiliser be about to / be on the point of pour le futur imminent'
    ],
    memo: [
      'Present Simple : horaires officiels fixes ("The plane takes off at 8"). Present Continuous : rendez-vous personnel fixé.',
      'Future Continuous (will be + V-ing) : action en cours à un moment précis futur.',
      'Future Perfect (will have + V-pp) : bilan achevé avant un repère futur ("by next Friday").'
    ],
    sections: [
      {
        title: '1. Nuances des formes de futur',
        body: [
          'En Seconde, on distingue clairement le Present Simple des horaires officiels ("The semester ends on June 30th"), le Present Continuous des arrangements personnels ("We are visiting the museum on Saturday"), be going to des intentions et signes évidents, et will des décisions spontanées, promesses et prévisions.'
        ],
        table: {
          headers: ['Forme', 'Valeur', 'Exemple'],
          rows: [
            ['Present Simple', 'Horaire officiel, calendrier', 'Our flight lands at Blaise Diagne at 6 a.m.'],
            ['be about to + BV', 'Futur immédiat (sur le point de)', 'Hurry up! The show is about to start.'],
            ['Future Continuous', 'Action en cours à un instant futur', 'This time tomorrow, we’ll be crossing the river.'],
            ['Future Perfect', 'Action terminée avant un repère futur', 'By 2028, she will have graduated.']
          ]
        }
      },
      {
        title: '2. Future Perfect Simple vs Continuous',
        body: [
          '"By 6 p.m., I will have finished my essay" (bilan achevé). "By next June, we will have been studying English for six years" (insistance sur la durée cumulée jusqu’à un moment futur).'
        ]
      },
      {
        title: '3. Futur immédiat : be about to / be on the point of',
        body: [
          'Pour dire qu’une action va se produire dans les secondes qui viennent, on emploie be about to + BV ("The train is about to leave") ou be on the point of + V-ing ("They were on the point of giving up").'
        ],
        callout: {
          type: 'info',
          title: 'Rappel des subordonnées de temps',
          text: 'Toujours pas de will après when, as soon as, until, before, once : "Once you finish, hand in your paper."'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-03-1',
        title: 'Exercice 1 : Choisir le bon futur',
        prompt: 'Complétez : 1) The coach ___ (leave) Dakar at 7:00 a.m. every morning. 2) This time next week, I ___ (lie) on the beach in Saly.',
        solution: '1) leaves (horaire régulier). 2) will be lying (Future Continuous).'
      },
      {
        id: 'ex-2nde-ang-03-2',
        title: 'Exercice 2 : Future Perfect',
        prompt: 'Complétez : "By the end of this month, the workers ___ (build) the new classroom."',
        solution: 'will have built.'
      },
      {
        id: 'ex-2nde-ang-03-3',
        title: 'Exercice 3 : Futur imminent',
        prompt: 'Traduisez : « L’examen est sur le point de commencer. »',
        solution: '"The exam is about to start."'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "Don’t call at 8 p.m.; we ___ dinner."',
        options: ['will have', 'will be having', 'have had', 'are about to had'],
        correctIndex: 1,
        explanation: 'Action en cours à un moment précis du futur : Future Continuous (will be having).'
      },
      {
        question: 'Complétez : "By 2030, Senegal ___ more solar power plants."',
        options: ['will have built', 'builds', 'was building', 'is built'],
        correctIndex: 0,
        explanation: 'By + date future appelle le Future Perfect.'
      },
      {
        question: 'Complétez : "Quiet please! The headmaster ___ speak."',
        options: ['is about to', 'will be', 'has been', 'is used to'],
        correctIndex: 0,
        explanation: 'Be about to + BV exprime une imminence immédiate.'
      },
      {
        question: 'Complétez : "I’ll text you once I ___ at the station."',
        options: ['will arrive', 'arrive', 'arrived', 'will have arrive'],
        correctIndex: 1,
        explanation: 'Après once (subordonnée de temps), on emploie le Present Simple.'
      }
    ],
    lexicon: [
      { term: 'Be about to', definition: 'Être sur le point de (+ base verbale).' },
      { term: 'Future Continuous', definition: 'will be + V-ing pour une action en déroulement dans le futur.' },
      { term: 'Future Perfect', definition: 'will have + participe passé pour une action achevée avant une échéance future.' },
      { term: 'Timetable future', definition: 'Emploi du Present Simple pour un horaire officiel.' }
    ]
  },
  {
    id: '2nde-ang-04-conditional-sentences',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Les phrases conditionnelles (Conditional Sentences)',
    subtitle: 'Reviewing Types 0, 1, 2, 3 and mastering Mixed Conditionals in Seconde.',
    duration: '2 h',
    difficulty: 'Avancé',
    objectives: [
      'Réviser les 4 types de conditionnelles (Types 0, 1, 2, 3)',
      'Construire et comprendre les conditionnels mixtes (passé -> présent, et présent -> passé)',
      'Utiliser should, could et might dans la proposition principale'
    ],
    memo: [
      'Types classiques : 0 (Pres/Pres), 1 (Pres/will), 2 (Past/would), 3 (had+pp / would have+pp).',
      'Mixte 1 (cause passée -> conséquence présente) : If + had + V-pp -> would + BV (+ now/today).',
      'Mixte 2 (caractère permanent présent -> conséquence passée) : If + Past Simple -> would have + V-pp (+ yesterday).'
    ],
    sections: [
      {
        title: '1. Rappel des quatre types standards',
        body: [
          'Type 0 énonce une vérité générale ; Type 1 une condition réaliste ; Type 2 une hypothèse irréelle au présent ("If I had wings...") ; Type 3 une hypothèse irréelle dans le passé ("If they had left earlier...").'
        ],
        table: {
          headers: ['Conditionnel mixte', 'If-clause', 'Main clause', 'Exemple'],
          rows: [
            ['Passé -> Présent', 'had + V-pp (Type 3)', 'would + BV (Type 2)', 'If I had taken my umbrella, I wouldn’t be wet now.'],
            ['Présent/Permanent -> Passé', 'Past Simple (Type 2)', 'would have + V-pp (Type 3)', 'If she spoke Wolof, she would have understood the joke yesterday.']
          ]
        }
      },
      {
        title: '2. Les conditionnels mixtes (Mixed Conditionals)',
        body: [
          'Dans la vie réelle, une erreur passée a souvent une conséquence aujourd’hui : "If he had studied medicine, he would be a doctor now" (Type 3 dans if + Type 2 dans la principale).',
          'Inversement, un trait permanent ou présent explique un fait passé : "If I weren’t afraid of heights, I would have climbed the tower with you yesterday" (Type 2 dans if + Type 3 dans la principale).'
        ]
      },
      {
        title: '3. Variantes avec could et might',
        body: [
          'On remplace would par could pour exprimer la capacité (« aurait pu » / « pourrait ») et par might pour une simple éventualité.'
        ],
        callout: {
          type: 'tip',
          title: 'Repérer un conditionnel mixte',
          text: 'Regardez les marqueurs de temps ! "yesterday / last week" dans une principale après un Past Simple ou "now / today" après un Past Perfect signale un conditionnel mixte.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-04-1',
        title: 'Exercice 1 : Conditionnel mixte (Passé -> Présent)',
        prompt: 'Complétez : "If we ___ (save) more money last year, we ___ (not / be) broke today."',
        solution: 'had saved ; wouldn’t be.'
      },
      {
        id: 'ex-2nde-ang-04-2',
        title: 'Exercice 2 : Conditionnel mixte (Présent -> Passé)',
        prompt: 'Complétez : "If Moussa ___ (be) more organized, he ___ (not / miss) his flight yesterday."',
        solution: 'were (ou was) ; wouldn’t have missed.'
      },
      {
        id: 'ex-2nde-ang-04-3',
        title: 'Exercice 3 : Type 3 avec could',
        prompt: 'Traduisez : « Si j’avais eu son numéro, j’aurais pu l’appeler. »',
        solution: '"If I had had his number, I could have called him."'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "If she had followed the map, she wouldn’t ___ lost right now."',
        options: ['have been', 'be', 'was', 'being'],
        correctIndex: 1,
        explanation: 'Right now indique une conséquence présente : conditionnel mixte (wouldn’t be).'
      },
      {
        question: 'Complétez : "If I ___ taller, I would have joined the basketball team last season."',
        options: ['am', 'were', 'had been', 'would be'],
        correctIndex: 1,
        explanation: 'Trait physique actuel (Type 2 : were) -> conséquence passée (Type 3).'
      },
      {
        question: 'Quel modal exprime l’éventualité (« aurait peut-être ») au Type 3 ?',
        options: ['must have', 'might have', 'shall have', 'will have'],
        correctIndex: 1,
        explanation: 'Might have + V-pp exprime une possibilité passée non réalisée.'
      },
      {
        question: 'Complétez : "If you freeze water, it ___ into ice."',
        options: ['will turn', 'turns', 'would turn', 'turned'],
        correctIndex: 1,
        explanation: 'Vérité physique permanente (Type 0) : Present Simple.'
      }
    ],
    lexicon: [
      { term: 'Mixed conditional', definition: 'Phrase conditionnelle mêlant deux époques (ex. cause passée et conséquence présente).' },
      { term: 'Hypothetical', definition: 'Relatif à une supposition irréelle ou imaginaire.' },
      { term: 'Might have', definition: 'Modal exprimant une possibilité éventuelle dans le passé.' },
      { term: 'Could have', definition: 'Modal exprimant une capacité passée non exploitée.' }
    ]
  },
  {
    id: '2nde-ang-05-if-clauses-reformulation',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Reformuler une condition (If Clauses)',
    subtitle: 'Unless, only if, provided that, otherwise, or else, because / that’s why and formal inversions.',
    duration: '2 h',
    difficulty: 'Avancé',
    objectives: [
      'Reformuler des conditions complexes avec unless, only if, provided that, supposing',
      'Relier condition, cause et conséquence avec because, because of, that’s why, otherwise, or else',
      'Maîtriser les inversions formelles (Were..., Had..., Should...) sans erreur'
    ],
    memo: [
      'Unless = If ... not ; Only if = seulement si (entraîne l’inversion dans la principale s’il est en tête de phrase !).',
      'Otherwise / Or else = sinon (introduit la conséquence négative).',
      'Because + S+V  |  Because of + nom  |  That’s why + conséquence.'
    ],
    sections: [
      {
        title: '1. Nuances de condition : Unless, Only if, Provided that',
        body: [
          'Unless (« à moins que ») s’emploie avec un verbe affirmatif. Provided (that) / as long as insistent sur une condition indispensable.',
          'Attention à Only if placé en début de phrase : il déclenche l’inversion auxiliaire-sujet dans la proposition PRINCIPALE : "Only if you work hard will you succeed."'
        ],
        table: {
          headers: ['Expression', 'Structure', 'Exemple'],
          rows: [
            ['unless', 'unless + S + V affirmatif', 'Unless it rains, we’ll hold the match.'],
            ['only if (en tête)', 'Only if + S+V + aux + S + V', 'Only if he apologizes will I forgive him.'],
            ['otherwise / or else', 'Consigne ; otherwise / or else + résultat', 'Leave now, or else you’ll miss the ferry.'],
            ['that’s why', 'Cause. That’s why + conséquence', 'He was ill; that’s why he stayed home.']
          ]
        }
      },
      {
        title: '2. Otherwise, Or else et But for',
        body: [
          'Otherwise et or else signifient « sinon / sans quoi » : "Save your work, or else you may lose it." Pour dire « sans (l’aide de) » dans un contexte irréel, on utilise But for + nom : "But for your help, I would have failed" (= If it hadn’t been for your help...).'
        ]
      },
      {
        title: '3. Cause vs Conséquence : Because, Because of, That’s why',
        body: [
          'Ne confondez pas because (+ proposition) et because of / owing to (+ nom), ni that’s why qui introduit le résultat (« c’est pourquoi ») alors que because introduit la cause.'
        ],
        callout: {
          type: 'tip',
          title: 'Astuce avec But for',
          text: 'But for + nom = If it were not for... (Type 2) ou If it hadn’t been for... (Type 3).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-05-1',
        title: 'Exercice 1 : Reformuler avec Otherwise / Or else',
        prompt: 'Réécrivez avec or else : "If you don’t water the seedlings, they will dry out."',
        solution: '"Water the seedlings, or else they will dry out."'
      },
      {
        id: 'ex-2nde-ang-05-2',
        title: 'Exercice 2 : But for',
        prompt: 'Réécrivez avec But for : "If it hadn’t been for the doctor’s quick action, the patient would have died."',
        solution: '"But for the doctor’s quick action, the patient would have died."'
      },
      {
        id: 'ex-2nde-ang-05-3',
        title: 'Exercice 3 : Because vs That’s why',
        prompt: 'Reliez : "The bridge was flooded." / "The bus took another route." (une fois avec because, une fois avec that’s why).',
        solution: '1) The bus took another route because the bridge was flooded. 2) The bridge was flooded; that’s why the bus took another route.'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "Only if you finish early ___ go out."',
        options: ['you can', 'can you', 'will you can', 'do you'],
        correctIndex: 1,
        explanation: 'Only if en début de phrase impose l’inversion dans la proposition principale : can you.'
      },
      {
        question: 'Que signifie "But for his courage, the boat would have sunk" ?',
        options: ['Grâce à son courage (sans son courage)...', 'À cause de sa peur...', 'Bien qu’il soit courageux...', 'Sauf s’il vient...'],
        correctIndex: 0,
        explanation: 'But for + nom signifie « sans l’intervention de... ».'
      },
      {
        question: 'Complétez : "Wear a helmet, ___ you could get injured."',
        options: ['unless', 'or else', 'provided', 'because of'],
        correctIndex: 1,
        explanation: 'Or else / otherwise signifie « sinon ».'
      },
      {
        question: 'Complétez : "The match was cancelled ___ the storm."',
        options: ['because', 'because of', 'that’s why', 'unless'],
        correctIndex: 1,
        explanation: 'Because of précède un groupe nominal (the storm).'
      }
    ],
    lexicon: [
      { term: 'Or else / Otherwise', definition: 'Connecteurs signifiant « sinon / sans quoi ».' },
      { term: 'But for', definition: 'Préposition conditionnelle signifiant « sans (+ nom) ».' },
      { term: 'Only if', definition: '« Seulement si », entraînant une inversion en tête de phrase.' },
      { term: 'That’s why', definition: 'Locution introduisant une conséquence (« c’est pourquoi »).' }
    ]
  },
  {
    id: '2nde-ang-06-wishes-regrets',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Souhaits et regrets (Wishes and Regrets)',
    subtitle: 'Wish, if only, regrets/reproaches (should have), It’s (high) time and as if / as though.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser wish / if only au présent (Past Simple), au passé (Past Perfect) et avec would',
      'Exprimer le reproche ou le regret avec should have / ought to have + participe passé',
      'Employer It’s (high) time + Past Simple et as if / as though + irréel'
    ],
    memo: [
      'Wish / If only : présent -> Past Simple ; passé -> Past Perfect ; irritation -> would + BV.',
      'It’s (high) time + sujet + Past Simple = il est grand temps que... (sens présent/urgent !).',
      'As if / As though + Past Simple (ou Past Perfect) : « comme si » (situation irréelle).'
    ],
    sections: [
      {
        title: '1. Wish, If only et Should have (regrets et reproches)',
        body: [
          'En plus de I wish / If only + Past Perfect ("I wish I hadn’t spent all my savings"), on exprime fréquemment un regret ou un reproche par should (not) have + participe passé ou ought (not) to have + V-pp : "You should have told me earlier!" (= Tu aurais dû me le dire plus tôt !).'
        ],
        table: {
          headers: ['Structure', 'Temps après la locution', 'Exemple'],
          rows: [
            ['I wish / If only (présent)', 'Past Simple (were)', 'If only we had more clean water!'],
            ['I wish / If only (passé)', 'Past Perfect', 'He wishes he hadn’t lied.'],
            ['It’s (high) time + S', 'Past Simple', 'It’s high time we protected our beaches.'],
            ['as if / as though (irréel)', 'Past Simple / Past Perfect', 'He talks as if he knew everything.']
          ]
        }
      },
      {
        title: '2. It’s (high) time + sujet + Past Simple',
        body: [
          'Pour dire « Il est temps / grand temps que quelqu’un fasse quelque chose », on utilise soit It’s time + to + BV (sans sujet précis : "It’s time to leave"), soit It’s (high/about) time + sujet + Past Simple : "It’s high time the government repaired that bridge." Bien que le verbe soit au passé, le sens est présent/futur !'
        ]
      },
      {
        title: '3. As if / As though (« comme si »)',
        body: [
          'Quand ce qui suit as if / as though est faux ou imaginaire, on emploie le Past Simple (fait présent imaginaire : "She acts as if she owned the place") ou le Past Perfect (fait passé imaginaire : "You look as though you had seen a ghost").'
        ],
        callout: {
          type: 'warning',
          title: 'Piège de It’s time',
          text: 'Écrivez "It’s time we WENT home" (Past Simple, pas *go* ni *will go*).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-06-1',
        title: 'Exercice 1 : It’s high time',
        prompt: 'Complétez : "It’s high time you ___ (start) revising for the end-of-term exams."',
        solution: 'started.'
      },
      {
        id: 'ex-2nde-ang-06-2',
        title: 'Exercice 2 : As if / As though',
        prompt: 'Complétez : "He spends money as if he ___ (be) a millionaire, though he isn’t."',
        solution: 'were (irréel après as if).'
      },
      {
        id: 'ex-2nde-ang-06-3',
        title: 'Exercice 3 : Reproche au passé',
        prompt: 'Transformez avec shouldn’t have : "I regret buying such an expensive phone."',
        solution: '"I shouldn’t have bought such an expensive phone."'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "It’s high time they ___ a solution to the traffic jam."',
        options: ['find', 'found', 'will find', 'finding'],
        correctIndex: 1,
        explanation: 'It’s (high) time + sujet demande le Past Simple (found).'
      },
      {
        question: 'Complétez : "You look exhausted, as if you ___ all night."',
        options: ['work', 'had been working', 'will work', 'are working'],
        correctIndex: 1,
        explanation: 'Hypothèse sur une cause passée après as if : Past Perfect (Continuous).'
      },
      {
        question: 'Quelle phrase exprime un reproche sur le passé ?',
        options: ['You must wait here.', 'You ought to have warned us.', 'You’d better leave.', 'You may enter.'],
        correctIndex: 1,
        explanation: 'Ought to have / should have + V-pp exprime un reproche ou regret sur le passé.'
      },
      {
        question: 'Complétez : "If only I ___ how to fix this engine!"',
        options: ['know', 'knew', 'will know', 'am knowing'],
        correctIndex: 1,
        explanation: 'Souhait présent avec If only : Past Simple (knew).'
      }
    ],
    lexicon: [
      { term: 'It’s high time', definition: 'Expression signifiant « il est grand temps que » (+ Past Simple).' },
      { term: 'As if / As though', definition: 'Locutions signifiant « comme si ».' },
      { term: 'Should have + V-pp', definition: 'Forme exprimant un regret ou un reproche sur une action passée.' },
      { term: 'Reproach', definition: 'Critique adressée à quelqu’un pour ce qu’il a fait ou omis de faire.' }
    ]
  },
  {
    id: '2nde-ang-07-would-rather',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Exprimer une préférence (Would Rather)',
    subtitle: 'Would rather (present & past), would sooner, prefer and would prefer.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser would rather / would sooner avec même sujet (présent et passé : would rather have + V-pp)',
      'Maîtriser would rather + nouveau sujet (Past Simple / Past Perfect)',
      'Distinguer prefer + V-ing / to + BV et would prefer + to + BV'
    ],
    memo: [
      'Même sujet : would rather + BV (présent/futur) ; would rather have + V-pp (préférence passée non réalisée).',
      'Sujet différent : would rather + S + Past Simple (présent/futur) ; would rather + S + Past Perfect (passé).',
      'Would sooner = synonyme exact de would rather.'
    ],
    sections: [
      {
        title: '1. Would rather / Would sooner au présent et au passé (même sujet)',
        body: [
          'Pour exprimer une préférence présente ou future pour soi-même, on utilise would rather (ou would sooner) + BV sans to : "I’d rather walk than wait."',
          'Pour exprimer une préférence sur le PASSÉ (ce qu’on aurait préféré faire autrement), on utilise would rather have + participe passé : "I’d rather have stayed in Thiès than come here."'
        ],
        table: {
          headers: ['Forme', 'Même sujet', 'Sujet différent'],
          rows: [
            ['Préférence présente/future', 'would rather + BV', 'would rather + S + Past Simple'],
            ['Préférence passée', 'would rather have + V-pp', 'would rather + S + had + V-pp'],
            ['Alternative avec prefer', 'prefer V-ing to V-ing / would prefer to BV', 'would prefer + O + to + BV']
          ]
        }
      },
      {
        title: '2. Would rather avec changement de sujet',
        body: [
          '"My mother would rather I studied law" (présent/futur). "The coach would rather we hadn’t played in the mud yesterday" (passé : Past Perfect).'
        ]
      },
      {
        title: '3. Prefer vs Would prefer',
        body: [
          'Prefer + V-ing + to + V-ing exprime une préférence générale ("I prefer cycling to walking"). Would prefer + to + BV + rather than + BV exprime un choix ponctuel ("I’d prefer to stay rather than go out").'
        ],
        callout: {
          type: 'tip',
          title: 'Préposition après prefer vs rather',
          text: 'On dit "prefer A TO B" ("I prefer tea to coffee"), mais "would rather A THAN B" ("I’d rather have tea than coffee").'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-07-1',
        title: 'Exercice 1 : Préférence passée',
        prompt: 'Complétez : "Yesterday’s concert was boring; I’d rather ___ (stay) at home."',
        solution: 'have stayed (même sujet au passé : would rather have + V-pp).'
      },
      {
        id: 'ex-2nde-ang-07-2',
        title: 'Exercice 2 : Sujet différent',
        prompt: 'Complétez : "I’d rather you ___ (not / tell) anyone what happened last night."',
        solution: 'didn’t tell (souhait pour maintenant/futur).'
      },
      {
        id: 'ex-2nde-ang-07-3',
        title: 'Exercice 3 : Prefer vs Would rather',
        prompt: 'Complétez avec to ou than : 1) She prefers reading ___ watching TV. 2) She’d rather read ___ watch TV.',
        solution: '1) to. 2) than.'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "I’d rather ___ by train yesterday, because the road was blocked."',
        options: ['travel', 'have travelled', 'travelled', 'to travel'],
        correctIndex: 1,
        explanation: 'Même sujet + repère passé (yesterday) : would rather have + participe passé.'
      },
      {
        question: 'Complétez : "I prefer mangoes ___ oranges."',
        options: ['than', 'to', 'over than', 'from'],
        correctIndex: 1,
        explanation: 'Le verbe prefer se construit avec to.'
      },
      {
        question: 'Quel synonyme exact peut remplacer "would rather" ?',
        options: ['had better', 'would sooner', 'used to', 'ought to'],
        correctIndex: 1,
        explanation: 'Would sooner a le même sens et la même construction que would rather.'
      },
      {
        question: 'Complétez : "Would you rather we ___ later this afternoon?"',
        options: ['meet', 'met', 'will meet', 'meeting'],
        correctIndex: 1,
        explanation: 'Changement de sujet (you -> we) : Past Simple (met).'
      }
    ],
    lexicon: [
      { term: 'Would sooner', definition: 'Synonyme de would rather exprimant une préférence.' },
      { term: 'Would rather have + V-pp', definition: 'Préférence portant sur une action passée non réalisée.' },
      { term: 'Prefer ... to ...', definition: 'Structure de préférence générale (suivie de noms ou de V-ing).' },
      { term: 'Rather than', definition: 'Locution conjonctive signifiant « plutôt que ».' }
    ]
  },
  {
    id: '2nde-ang-08-reported-speech',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Discours direct et discours rapporté (Reported Speech)',
    subtitle: 'Tense backshift, when tenses do not shift, and varied reporting verbs (advise, warn, promise, deny).',
    duration: '2 h',
    difficulty: 'Avancé',
    objectives: [
      'Appliquer la concordance des temps (backshift) et savoir quand le temps ne recule pas',
      'Employer des verbes introducteurs précis au-delà de say/tell (advise, warn, promise, suggest, deny, apologize)',
      'Maîtriser les structures infinitives et gérondives après ces verbes'
    ],
    memo: [
      'Pas de backshift si : verbe introducteur au présent ("He says..."), vérité générale toujours vraie, ou situation encore actuelle.',
      'Reporting verb + to + BV : promise, refuse, agree, offer  |  + O + to + BV : advise, warn, remind, invite.',
      'Reporting verb + V-ing : suggest, admit, deny ; apologize for + V-ing ; accuse O of + V-ing.'
    ],
    sections: [
      {
        title: '1. Quand les temps ne reculent pas (No Backshift)',
        body: [
          'Si le verbe introducteur est au présent ou au Present Perfect ("The teacher says that..."), les temps ne changent pas. Même après said/told, on ne recule pas le temps lorsqu’on rapporte une vérité scientifique ("Galileo proved that the Earth moves around the Sun") ou un fait toujours vrai au moment où l’on parle.'
        ],
        table: {
          headers: ['Structure', 'Verbes introducteurs', 'Exemple'],
          rows: [
            ['Verbe + (not) to + BV', 'promise, refuse, offer, threaten', 'He promised to help us.'],
            ['Verbe + Objet + (not) to + BV', 'advise, warn, remind, order', 'She advised me to check the map.'],
            ['Verbe + V-ing', 'suggest, admit, deny, recommend', 'He denied breaking the window.'],
            ['Verbe + prép. + V-ing', 'apologize for, insist on, accuse of', 'She apologized for arriving late.']
          ]
        }
      },
      {
        title: '2. Varier les verbes introducteurs',
        body: [
          'En Seconde, évitez de tout rapporter avec said. Utilisez des verbes qui résument l’intention : "Let’s plant trees!" -> "She suggested planting trees." ; "Don’t swim here!" -> "The lifeguard warned us not to swim there." ; "I’m sorry I forgot" -> "He apologized for forgetting."'
        ]
      },
      {
        title: '3. Modaux spéciaux : would, could, should, might',
        body: [
          'Les modaux déjà au passé ou conditionnel (would, could, should, might, ought to) ne changent pas au discours rapporté : "You should rest" -> "The nurse said I should rest."'
        ],
        callout: {
          type: 'warning',
          title: 'Suggest : jamais *suggest someone to do*',
          text: 'On dit "She suggested going..." (V-ing) ou "She suggested that we (should) go...", mais JAMAIS *She suggested me to go*.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-08-1',
        title: 'Exercice 1 : Verbes introducteurs variés',
        prompt: 'Rapportez avec le verbe entre parenthèses : 1) "I didn’t take your pen," said Ali. (deny) 2) "Why don’t we take a taxi?" said Awa. (suggest)',
        solution: '1) Ali denied taking (ou having taken) my pen. 2) Awa suggested taking a taxi.'
      },
      {
        id: 'ex-2nde-ang-08-2',
        title: 'Exercice 2 : Vérité générale',
        prompt: 'Rapportez : Our physics teacher said: "Light travels faster than sound."',
        solution: 'Our physics teacher said that light travels faster than sound. (Vérité scientifique : pas de recul obligatoire).'
      },
      {
        id: 'ex-2nde-ang-08-3',
        title: 'Exercice 3 : Warn / Remind',
        prompt: 'Rapportez : "Don’t forget to lock the gate," my father told me. (remind)',
        solution: 'My father reminded me to lock the gate.'
      }
    ],
    quiz: [
      {
        question: 'Quelle phrase est grammaticalement correcte ?',
        options: ['He suggested me to buy a dictionary.', 'He suggested buying a dictionary.', 'He denied to steal the bike.', 'She apologized to be late.'],
        correctIndex: 1,
        explanation: 'Suggest est suivi de V-ing (ou that + S + V), jamais de *objet + to + BV*.'
      },
      {
        question: 'Comment rapporte-t-on "I’m sorry I broke the cup" avec apologize ?',
        options: ['He apologized for breaking the cup.', 'He apologized to break the cup.', 'He apologized me for break.', 'He apologized that breaking.'],
        correctIndex: 0,
        explanation: 'Apologize for + V-ing.'
      },
      {
        question: 'Dans quel cas le temps verbal reste-t-il au présent après "said" ?',
        options: ['Uniquement pour les ordres', 'Pour une vérité générale ou scientifique toujours vraie', 'Pour les questions', 'Jamais'],
        correctIndex: 1,
        explanation: 'Les lois scientifiques et vérités permanentes peuvent rester au présent.'
      },
      {
        question: 'Complétez : "The doctor advised him ___ less salt."',
        options: ['eat', 'eating', 'to eat', 'ate'],
        correctIndex: 2,
        explanation: 'Advise + objet + to + BV : advised him to eat.'
      }
    ],
    lexicon: [
      { term: 'Deny + V-ing', definition: 'Nier avoir fait quelque chose.' },
      { term: 'Apologize for + V-ing', definition: 'S’excuser d’avoir fait quelque chose.' },
      { term: 'Suggest + V-ing', definition: 'Suggérer de faire quelque chose.' },
      { term: 'General truth', definition: 'Vérité permanente dispensée du recul des temps.' }
    ]
  },
  {
    id: '2nde-ang-09-passive-voice',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Voix active et voix passive (Passive Voice)',
    subtitle: 'Double-object passives, impersonal passives (it is said that / he is said to) and causative have/get.',
    duration: '2 h',
    difficulty: 'Avancé',
    objectives: [
      'Maîtriser le passif des verbes à deux compléments et des phrasal verbs',
      'Former le passif impersonnel ("It is believed that..." / "She is believed to...")',
      'Employer la structure causative have / get something done (« faire faire quelque chose »)'
    ],
    memo: [
      'Passif impersonnel : "People say that he is rich" -> "It is said that he is rich" OU "He is said to be rich".',
      'Causatif : have / get + objet + participe passé ("I had my hair cut" = je me suis fait couper les cheveux).',
      'Phrasal verb au passif : ne jamais oublier la particule ("The children are well looked after").'
    ],
    sections: [
      {
        title: '1. Passif impersonnel (It is said that... / He is said to...)',
        body: [
          'Avec les verbes d’opinion ou de déclaration (say, think, believe, know, report, expect), la presse et les textes académiques utilisent deux tournures passives élégantes :',
          '1) Impersonnelle : "It is reported that the bridge will open soon." 2) Personnelle avec infinitif : "The bridge is reported to open soon" (ou "to have opened" pour un fait passé).'
        ],
        table: {
          headers: ['Structure', 'Voix active', 'Voix passive'],
          rows: [
            ['Passif impersonnel', 'People believe he lives in Thiès.', 'It is believed that he lives in Thiès.'],
            ['Passif personnel + infinitif', 'People believe he lives in Thiès.', 'He is believed to live in Thiès.'],
            ['Infinitif passé', 'People say she won the prize.', 'She is said to have won the prize.'],
            ['Causatif (faire faire)', 'A tailor made my boubou.', 'I had my boubou made (by a tailor).']
          ]
        }
      },
      {
        title: '2. Le causatif : Have / Get something done',
        body: [
          'Pour dire qu’on fait faire un travail par un professionnel plutôt que de le faire soi-même, on utilise : sujet + have (ou get) + objet + participe passé. Ex. : "We are having our roof repaired before the rainy season."'
        ]
      },
      {
        title: '3. Phrasal verbs et prépositions au passif',
        body: [
          'La préposition ou particule reste collée au verbe : "Someone broke into the shop" -> "The shop was broken into." / "They laughed at him" -> "He was laughed at."'
        ],
        callout: {
          type: 'tip',
          title: 'Distinguer "I repaired my bike" et "I had my bike repaired"',
          text: '"I repaired my bike" = je l’ai réparé moi-même. "I had my bike repaired" = je l’ai fait réparer par un mécanicien.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-09-1',
        title: 'Exercice 1 : Passif personnel',
        prompt: 'Transformez en commençant par le sujet indiqué : "People think that the ancient manuscript is very valuable." -> The ancient manuscript...',
        solution: 'The ancient manuscript is thought to be very valuable.'
      },
      {
        id: 'ex-2nde-ang-09-2',
        title: 'Exercice 2 : Causatif',
        prompt: 'Réécrivez avec have + objet + V-pp : "A technician fixed Awa’s computer yesterday."',
        solution: 'Awa had her computer fixed yesterday.'
      },
      {
        id: 'ex-2nde-ang-09-3',
        title: 'Exercice 3 : Phrasal verb au passif',
        prompt: 'Mettez au passif : "Grandmother looks after the twins."',
        solution: 'The twins are looked after by grandmother.'
      }
    ],
    quiz: [
      {
        question: 'Quel est l’équivalent de "People say that he speaks five languages" ?',
        options: ['He is said that he speaks five languages.', 'He is said to speak five languages.', 'It is said him to speak five languages.', 'He said to speak five languages.'],
        correctIndex: 1,
        explanation: 'Sujet + is said + to + BV.'
      },
      {
        question: 'Que signifie "Moussa had his car washed" ?',
        options: ['Moussa a lavé sa voiture lui-même.', 'Moussa a fait laver sa voiture par quelqu’un.', 'Moussa a vendu sa voiture.', 'Moussa voulait laver sa voiture.'],
        correctIndex: 1,
        explanation: 'Have + objet + V-pp exprime le causatif (faire faire).'
      },
      {
        question: 'Complétez : "The new hospital ___ to have cost two billion francs."',
        options: ['is reported', 'reports', 'is reporting', 'was report'],
        correctIndex: 0,
        explanation: 'Passif personnel + infinitif passé : is reported to have cost.'
      },
      {
        question: 'Quel est le passif correct de "They will deal with the problem" ?',
        options: ['The problem will be dealt.', 'The problem will be dealt with.', 'The problem will deal with.', 'With the problem will be dealt.'],
        correctIndex: 1,
        explanation: 'La préposition with reste après le participe passé dealt.'
      }
    ],
    lexicon: [
      { term: 'Impersonal passive', definition: 'Tournure en "It is said/believed that..." sans agent précis.' },
      { term: 'Causative have/get', definition: 'Structure have/get + objet + participe passé signifiant « faire faire ».' },
      { term: 'Perfect infinitive', definition: 'Forme "to have + participe passé" exprimant l’antériorité après is said/thought.' },
      { term: 'Prepositional passive', definition: 'Passif conservant la préposition ou particule après le verbe.' }
    ]
  },
  {
    id: '2nde-ang-10-question-words',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Les mots interrogatifs (Question Words)',
    subtitle: 'Nuances of what vs which, whose, how + adjective/adverb, and embedded (indirect) questions.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer les nuances de what / which, who / whom / whose et how + adjectif',
      'Construire des questions indirectes polies (Could you tell me where...?, Do you know if...?) sans inversion',
      'Maîtriser les questions négatives et les réponses courtes'
    ],
    memo: [
      'Question indirecte : formule polie + wh-/if + SUJET + VERBE (jamais d’inversion ni de do/does/did !).',
      'Ex. : "Where does she live?" -> "Do you know where she lives?"',
      'What (choix ouvert) vs Which (choix limité) ; What ... like? (description) vs How ...? (état/santé/manière).'
    ],
    sections: [
      {
        title: '1. Les questions indirectes (Embedded Questions)',
        body: [
          'Pour poser une question poliment ou l’intégrer dans une phrase ("Could you tell me...", "Do you know...", "I wonder...", "I have no idea..."), l’ordre des mots redevient celui d’une phrase affirmative : sujet + verbe, sans do/does/did !',
          'Exemple : "What time does the bus leave?" -> "Could you tell me what time the bus leaves?" Pour une question oui/non, on ajoute if ou whether : "Do you know if she passed?"'
        ],
        table: {
          headers: ['Question directe', 'Question indirecte (ordre S + V)'],
          rows: [
            ['Where is the post office?', 'Could you tell me where the post office is?'],
            ['Why did he leave early?', 'I wonder why he left early.'],
            ['Is the library open today?', 'Do you know if/whether the library is open today?'],
            ['Who wrote this poem?', 'Do you know who wrote this poem?']
          ]
        }
      },
      {
        title: '2. What ... like? vs How ...?',
        body: [
          '"How is your mother?" interroge sur la santé ou l’état (« Comment va-t-elle ? »). "What is your new teacher like?" demande une description physique ou morale (« Comment est-il ? »). "What does she look like?" porte uniquement sur l’apparence physique.'
        ]
      },
      {
        title: '3. Combinaisons avancées avec How et What',
        body: [
          'How come...? (« Comment se fait-il que... ? ») s’utilise sans inversion : "How come you didn’t call?" ; What for? signifie « Pourquoi / Dans quel but ? ».'
        ],
        callout: {
          type: 'warning',
          title: 'Pas d’inversion dans les questions indirectes',
          text: 'N’écrivez jamais *Could you tell me where is the bank?* — écrivez toujours "Could you tell me where the bank is?"'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-10-1',
        title: 'Exercice 1 : Transformer en question indirecte',
        prompt: 'Complétez : 1) "How much did this book cost?" -> Do you remember ___? 2) "Did Fatou get the message?" -> Could you tell me ___?',
        solution: '1) Do you remember how much this book cost? 2) Could you tell me if/whether Fatou got the message?'
      },
      {
        id: 'ex-2nde-ang-10-2',
        title: 'Exercice 2 : What ... like? vs How ...?',
        prompt: 'Posez la question pour connaître : 1) Le caractère d’un nouvel ami — 2) La météo à Saint-Louis — 3) La santé de votre grand-père.',
        solution: '1) What is your new friend like? 2) What is the weather like in Saint-Louis? 3) How is your grandfather?'
      },
      {
        id: 'ex-2nde-ang-10-3',
        title: 'Exercice 3 : Corriger l’ordre des mots',
        prompt: 'Corrigez : "I don’t know what does this word mean."',
        solution: '"I don’t know what this word means."'
      }
    ],
    quiz: [
      {
        question: 'Quelle question indirecte est correcte ?',
        options: ['Could you tell me what time does the train leave?', 'Could you tell me what time the train leaves?', 'Could you tell me what time leaves the train?', 'Could you tell me when is leaving the train?'],
        correctIndex: 1,
        explanation: 'Dans une question indirecte, on garde l’ordre sujet + verbe sans does.'
      },
      {
        question: 'Quelle question demande la description du climat d’une ville ?',
        options: ['How is the weather?', 'What is the weather like?', 'Which is the weather?', 'Who is the weather?'],
        correctIndex: 1,
        explanation: 'What + be + ... + like? demande une description.'
      },
      {
        question: 'Complétez : "I have no idea ___ she will attend the meeting or not."',
        options: ['what', 'whether', 'which', 'whose'],
        correctIndex: 1,
        explanation: 'Whether ... or not introduit une alternative.'
      },
      {
        question: 'Complétez : "___ of these two routes is shorter?"',
        options: ['What', 'Which', 'Who', 'How'],
        correctIndex: 1,
        explanation: 'Which s’emploie devant un choix limité (these two routes).'
      }
    ],
    lexicon: [
      { term: 'Embedded question', definition: 'Question intégrée dans une proposition principale avec ordre déclaratif (S + V).' },
      { term: 'What ... like?', definition: 'Tournure demandant de décrire une personne, un lieu ou la météo.' },
      { term: 'Whether', definition: 'Conjonction introduisant une interrogation fermée ou une alternative.' },
      { term: 'How come', definition: 'Locution familière signifiant « comment se fait-il que » sans inversion.' }
    ]
  }
];
