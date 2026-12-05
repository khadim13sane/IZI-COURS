export const LESSONS_TLE_ANGLAIS_PART1 = [
  {
    id: 'tle-ang-01-tenses-review',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Mastering English Tenses: Present, Past, Perfect and Future',
    subtitle: 'Comprehensive Baccalauréat review of aspect and time reference',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Select accurately between simple, continuous and perfect aspects in context',
      'Distinguish Past Simple from Present Perfect and Past Perfect',
      'Apply Present Simple in future time clauses (when, as soon as, until)'
    ],
    memo: [
      'Present Perfect links past to present (for, since, already, yet); Past Simple marks a finished past time (yesterday, in 2020); Past Perfect marks an action prior to another past event.',
      'Never use "will" inside a time clause starting with when, as soon as, before, after, or until.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-01-1',
        title: '1. Aspect Choice in Baccalauréat Grammar',
        paragraphs: [
          'At Terminale level, errors rarely come from verb forms themselves, but from choosing the wrong aspect: simple (habit/fact/completed event), continuous (in progress/temporary), or perfect (anteriority/result).'
        ],
        table: {
          headers: ['Tense', 'Key Signal / Context', 'Example'],
          rows: [
            ['Present Perfect (Simple/Cont.)', 'since, for, so far, recently, just', 'Senegal has invested heavily in solar energy since 2016.'],
            ['Past Simple', 'ago, last week, in 1960, when + past', 'Mariama Bâ published Une si longue lettre in 1979.'],
            ['Past Perfect', 'by the time, before, already (past)', 'When we arrived, the lecture had already begun.'],
            ['Future Perfect', 'by + future date', 'By 2030, they will have completed the highway.']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-01-1',
        title: 'Exercice 1 : Present Perfect vs Past Simple',
        statement: 'Choose the right tense: "Awa (live) in Saint-Louis for six years before she (move) to Dakar in 2022."',
        solution: 'lived / moved (both actions are completely finished in the past!).'
      },
      {
        id: 'ex-tle-ang-01-2',
        title: 'Exercice 2 : Future time clause',
        statement: 'Complete: "As soon as the results (be) published, I (call) you."',
        solution: 'are / will call.'
      },
      {
        id: 'ex-tle-ang-01-3',
        title: 'Exercice 3 : Past Perfect',
        statement: 'Complete: "By the time the firefighters (reach) the market, the fire (destroy) three stalls."',
        solution: 'reached / had destroyed.'
      }
    ],
    quiz: [
      {
        question: 'Complete: "How long ___ you ___ English at high school?" (you are still a student)',
        options: ['did / learn', 'have / been learning', 'are / learning', 'will / learn'],
        correctIndex: 1,
        explanation: 'An action continuing from the past into the present uses Present Perfect Continuous.'
      },
      {
        question: 'Which sentence is correct?',
        options: [
          'I have seen him yesterday.',
          'I saw him yesterday.',
          'I am seeing him since yesterday.',
          'I was see him yesterday.'
        ],
        correctIndex: 1,
        explanation: 'Finished past time markers like "yesterday" require the Past Simple.'
      },
      {
        question: 'Complete: "By next July, we ___ our Baccalauréat."',
        options: ['will take', 'will have taken', 'have taken', 'took'],
        correctIndex: 1,
        explanation: '"By + future point" calls for the Future Perfect.'
      },
      {
        question: 'Complete: "We won’t leave until the rain ___."',
        options: ['will stop', 'stops', 'stopped', 'has stopping'],
        correctIndex: 1,
        explanation: 'Use Present Simple after "until" for future reference.'
      }
    ],
    lexicon: [
      { term: 'Aspect', definition: 'Grammatical category showing how an action unfolds in time (completed, ongoing, or prior).' },
      { term: 'Time clause', definition: 'Subordinate clause introduced by when, while, until, before, after, or as soon as.' }
    ]
  },
  {
    id: 'tle-ang-02-modals',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Modal Auxiliaries in Present and Past',
    subtitle: 'Obligation, prohibition, deduction, advice and past criticism',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Use modals accurately for obligation, prohibition, permission and probability',
      'Distinguish "mustn’t" (prohibition) from "don’t have to / needn’t" (no obligation)',
      'Master modal + have + past participle for past deduction and regret'
    ],
    memo: [
      'Modals take bare infinitives (no "to", no "-s"). Present impossibility = "can’t"; past impossibility = "can’t have + V-pp"; past regret/criticism = "should have + V-pp".'
    ],
    sections: [
      {
        id: 'sec-tle-ang-02-1',
        title: '1. Modals of Deduction and Obligation',
        paragraphs: [
          'Remember that "must" expresses both strong obligation and logical certainty (95%), whereas its negative splits: "mustn’t" = forbidden, "can’t" = logically impossible.'
        ],
        table: {
          headers: ['Meaning', 'Present / Future', 'Past'],
          rows: [
            ['Strong certainty (+)', 'must + V', 'must have + V-pp'],
            ['Impossibility (-)', 'can’t + V', 'can’t have + V-pp'],
            ['Advice / Regret', 'should / ought to + V', 'should have + V-pp'],
            ['No obligation', 'don’t have to / needn’t + V', 'didn’t have to / needn’t have + V-pp']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-02-1',
        title: 'Exercice 1 : Deduction',
        statement: 'Rewrite with a modal: "I’m sure Moussa forgot his notebook at home."',
        solution: 'Moussa must have forgotten his notebook at home.'
      },
      {
        id: 'ex-tle-ang-02-2',
        title: 'Exercice 2 : Prohibition vs Optional',
        statement: 'Complete: "Entry is free for students, so you ___ pay, but you ___ touch the exhibits."',
        solution: 'don’t have to (or needn’t) / mustn’t.'
      },
      {
        id: 'ex-tle-ang-02-3',
        title: 'Exercice 3 : Past criticism',
        statement: 'Express regret: "You didn’t back up your thesis, and now the file is lost." -> "You ___."',
        solution: 'You should have backed up your thesis.'
      }
    ],
    quiz: [
      {
        question: 'Complete: "That ___ be Fatou at the door; she flew to Paris this morning!"',
        options: ['mustn’t', 'can’t', 'needn’t', 'shouldn’t'],
        correctIndex: 1,
        explanation: 'Logical impossibility uses "can’t".'
      },
      {
        question: 'Which sentence expresses past regret?',
        options: [
          'I must have left early.',
          'I should have listened to my teacher.',
          'I might go tomorrow.',
          'I didn’t need to pay.'
        ],
        correctIndex: 1,
        explanation: '"Should have + V-pp" expresses regret or criticism about a past action.'
      },
      {
        question: 'Complete: "Visitors ___ feed the monkeys in the reserve; it is strictly forbidden."',
        options: ['don’t have to', 'needn’t', 'mustn’t', 'mightn’t'],
        correctIndex: 2,
        explanation: '"Mustn’t" expresses prohibition.'
      },
      {
        question: 'What is the past form of "I must wear a uniform at school"?',
        options: ['I musted wear', 'I had to wear', 'I was musting', 'I could wear'],
        correctIndex: 1,
        explanation: 'Use "had to" for past obligation.'
      }
    ],
    lexicon: [
      { term: 'Deduction', definition: 'Logical conclusion drawn from evidence (must, may, might, can’t).' },
      { term: 'Prohibition', definition: 'Strict rule forbidding an action (mustn’t, not allowed to).' }
    ]
  },
  {
    id: 'tle-ang-03-passive-active',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Passive Voice and Active Voice',
    subtitle: 'All tenses, two-object verbs, causative "have/get" and impersonal passives',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Transform active sentences into passive across simple, continuous, perfect and modal tenses',
      'Use personal and impersonal reporting passives (It is said that / He is said to)',
      'Apply the causative structure "have/get something done"'
    ],
    memo: [
      'Passive = be (in active tense) + past participle. Causative ("faire faire quelque chose par quelqu’un") = have/get + object + past participle ("I had my phone repaired").'
    ],
    sections: [
      {
        id: 'sec-tle-ang-03-1',
        title: '1. Passive Transformations and Causative Have',
        paragraphs: [
          'In academic and journalistic English, the passive highlights the action or result when the agent is unknown, obvious, or unimportant. Remember that in "have something done", you arrange for a professional to perform a service for you.'
        ],
        table: {
          headers: ['Structure', 'Active Example', 'Passive / Causative'],
          rows: [
            ['Continuous passive', 'They are building a bridge.', 'A bridge is being built.'],
            ['Modal passive', 'You must obey the law.', 'The law must be obeyed.'],
            ['Impersonal reporting', 'People believe she won.', 'She is believed to have won.'],
            ['Causative', 'A mechanic fixed my bike.', 'I had my bike fixed.']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-03-1',
        title: 'Exercice 1 : Two-object passive',
        statement: 'Turn into passive starting with "The winner": "The jury awarded the winner a gold medal."',
        solution: 'The winner was awarded a gold medal by the jury.'
      },
      {
        id: 'ex-tle-ang-03-2',
        title: 'Exercice 2 : Causative',
        statement: 'Rewrite using "have": "A tailor is making my boubou for Tabaski."',
        solution: 'I am having my boubou made (by a tailor) for Tabaski.'
      },
      {
        id: 'ex-tle-ang-03-3',
        title: 'Exercice 3 : Reporting passive',
        statement: 'Rewrite: "Journalists report that the minister resigned yesterday." -> "The minister ___."',
        solution: 'The minister is reported to have resigned yesterday.'
      }
    ],
    quiz: [
      {
        question: 'Turn into passive: "Someone has stolen my bag."',
        options: [
          'My bag was stolen.',
          'My bag has been stolen.',
          'My bag is being stolen.',
          'My bag had stolen.'
        ],
        correctIndex: 1,
        explanation: 'Present Perfect active ("has stolen") becomes "has been stolen".'
      },
      {
        question: 'Which sentence means "A hairdresser cut Ali’s hair"?',
        options: [
          'Ali cut his hair.',
          'Ali had his hair cut.',
          'Ali was cutting his hair.',
          'Ali has cut hair.'
        ],
        correctIndex: 1,
        explanation: '"Have + object + past participle" expresses causative service.'
      },
      {
        question: 'Choose the correct reporting passive: "It ___ that clean energy will create new jobs."',
        options: ['is hoping', 'is expected', 'expects', 'has expecting'],
        correctIndex: 1,
        explanation: 'Impersonal passive: "It is expected that...".'
      },
      {
        question: 'Identify the correct passive: "They will launch the satellite next month."',
        options: [
          'The satellite will launched next month.',
          'The satellite will be launched next month.',
          'The satellite is launched next month.',
          'The satellite would be launched next month.'
        ],
        correctIndex: 1,
        explanation: 'Future simple passive = will be + past participle.'
      }
    ],
    lexicon: [
      { term: 'Causative have', definition: 'Structure "have + object + V-pp" meaning arranging for someone else to do a task.' },
      { term: 'Agent', definition: 'Doer of an action in a passive sentence, introduced by "by" when mentioned.' }
    ]
  },
  {
    id: 'tle-ang-04-reported-speech',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Direct and Indirect (Reported) Speech',
    subtitle: 'Backshift, reported questions, commands and reporting verbs',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Convert statements, yes/no and wh- questions, and imperatives into reported speech',
      'Apply tense backshift, pronoun changes and time/place shifts',
      'Use varied reporting verbs (advise, warn, deny, suggest, apologize)'
    ],
    memo: [
      'In reported questions, NEVER use question word order or do/did ("He asked where I lived", not "where did I live"). "Suggest + V-ing", "advise/warn + object + (not) to V".'
    ],
    sections: [
      {
        id: 'sec-tle-ang-04-1',
        title: '1. Reporting Statements, Questions and Verbs',
        paragraphs: [
          'When the reporting verb is in the past ("she said"), shift present tenses to past, past/present perfect to past perfect, will to would, and can to could. If the statement is a permanent scientific truth ("The Earth orbits the Sun"), backshift is optional.'
        ],
        table: {
          headers: ['Reporting Verb', 'Pattern', 'Example'],
          rows: [
            ['tell / advise / warn / remind', '+ object + (not) to + V', 'She warned us not to swim there.'],
            ['promise / refuse / agree / offer', '+ (not) to + V', 'He promised to help me.'],
            ['suggest / admit / deny', '+ V-ing (or that-clause)', 'She suggested taking the TER.'],
            ['apologize for / insist on', '+ V-ing', 'He apologized for arriving late.']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-04-1',
        title: 'Exercice 1 : Question',
        statement: 'Report: "Why didn’t you attend yesterday’s meeting?" the manager asked Fatou.',
        solution: 'The manager asked Fatou why she hadn’t attended the previous day’s meeting (or the day before).'
      },
      {
        id: 'ex-tle-ang-04-2',
        title: 'Exercice 2 : Command',
        statement: 'Report: "Don’t waste water!" the campaigner urged the villagers.',
        solution: 'The campaigner urged the villagers not to waste water.'
      },
      {
        id: 'ex-tle-ang-04-3',
        title: 'Exercice 3 : Reporting verb',
        statement: 'Rewrite with "denied": "I didn’t break the lab microscope," said Omar.',
        solution: 'Omar denied breaking (or having broken) the lab microscope.'
      }
    ],
    quiz: [
      {
        question: 'Report: "Are you ready for the exam?" the teacher asked us.',
        options: [
          'The teacher asked us were we ready for the exam.',
          'The teacher asked us if we were ready for the exam.',
          'The teacher asked us if we are ready for the exam.',
          'The teacher told us if we were ready.'
        ],
        correctIndex: 1,
        explanation: 'Yes/No questions use if/whether + subject + backshifted verb.'
      },
      {
        question: 'Complete: "He suggested ___ a solar pump for the garden."',
        options: ['to buy', 'buying', 'us to buy', 'buy'],
        correctIndex: 1,
        explanation: '"Suggest" is followed by V-ing (gerund), never "object + to V".'
      },
      {
        question: 'In reported speech, "tomorrow" normally changes to :',
        options: ['the day before', 'the following day / the next day', 'yesterday', 'that night'],
        correctIndex: 1,
        explanation: 'Future time reference shifts to "the next/following day".'
      },
      {
        question: 'Complete: "My mother ___ me not to forget my ID card."',
        options: ['said', 'reminded', 'suggested', 'explained'],
        correctIndex: 1,
        explanation: '"Remind + object + (not) to V".'
      }
    ],
    lexicon: [
      { term: 'Backshift', definition: 'Shifting a tense one step further into the past when reporting speech.' },
      { term: 'Gerund', definition: 'Verb ending in -ing used as a noun after verbs like suggest, deny, admit.' }
    ]
  },
  {
    id: 'tle-ang-05-conditionals',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Conditionals: Zero, First, Second, Third and Mixed',
    subtitle: 'Hypothetical clauses, unless, provided that and inversion',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Master all conditional patterns including mixed conditionals',
      'Use "unless", "as long as" and "provided that" accurately',
      'Recognize formal conditional inversion (Should..., Were..., Had...)'
    ],
    memo: [
      'Type 1: If + Present, will + V. Type 2: If + Past Simple (were), would + V. Type 3: If + Past Perfect, would have + V-pp. Never put "will" or "would" inside the "if" clause.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-05-1',
        title: '1. Summary of Conditionals and Inversion',
        paragraphs: [
          'In formal Baccalauréat texts, "if" can be omitted by inverting the auxiliary: "Had they invested earlier, the crisis would have been avoided" (= If they had invested earlier...).'
        ],
        table: {
          headers: ['Type', 'If-Clause', 'Result Clause'],
          rows: [
            ['Type 1 (Real)', 'Present Simple', 'will / can / may + V'],
            ['Type 2 (Unreal present)', 'Past Simple (were)', 'would / could + V'],
            ['Type 3 (Unreal past)', 'Past Perfect', 'would / could have + V-pp'],
            ['Mixed (Past → Present)', 'Past Perfect', 'would + V (now)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-05-1',
        title: 'Exercice 1 : Type 3',
        statement: 'Complete: "If the driver (not/speed), the accident (not/happen)."',
        solution: 'had not sped (hadn’t sped) / would not have happened.'
      },
      {
        id: 'ex-tle-ang-05-2',
        title: 'Exercice 2 : Mixed conditional',
        statement: 'Complete: "If she had accepted the job in Dakar last year, she (be) our colleague today."',
        solution: 'would be.'
      },
      {
        id: 'ex-tle-ang-05-3',
        title: 'Exercice 3 : Unless',
        statement: 'Rewrite using "Unless": "If we don’t protect the mangroves, coastal erosion will worsen."',
        solution: 'Unless we protect the mangroves, coastal erosion will worsen.'
      }
    ],
    quiz: [
      {
        question: 'Which sentence is a correct Type 2 conditional?',
        options: [
          'If I would have money, I would travel.',
          'If I had enough money, I would travel across West Africa.',
          'If I have enough money, I would travel.',
          'If I had had money, I will travel.'
        ],
        correctIndex: 1,
        explanation: 'Type 2 = If + Past Simple, would + V.'
      },
      {
        question: 'What does "Had I known, I would have helped" mean?',
        options: [
          'If I knew now, I would help.',
          'If I had known, I would have helped.',
          'Because I knew, I helped.',
          'I will help if I know.'
        ],
        correctIndex: 1,
        explanation: 'Formal Type 3 inversion omitting "if".'
      },
      {
        question: 'Complete: "You cannot enter ___ you show a valid student card."',
        options: ['unless', 'if not', 'provided', 'in spite of'],
        correctIndex: 0,
        explanation: '"Unless" = if...not.'
      },
      {
        question: 'Complete Type 3: "If they had left at 6 a.m., they ___ in Kaolack by noon."',
        options: ['would arrive', 'would have arrived', 'will arrive', 'had arrived'],
        correctIndex: 1,
        explanation: 'Unreal past result takes "would have + V-pp".'
      }
    ],
    lexicon: [
      { term: 'Mixed conditional', definition: 'Conditional sentence combining an unreal past condition with a present result.' },
      { term: 'Unless', definition: 'Subordinating conjunction meaning "except if" or "if...not".' }
    ]
  },
  {
    id: 'tle-ang-06-infinitive-ing-preference',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Imperative, Infinitive, -ing Form, Had Better & Would Rather',
    subtitle: 'Verb complementation, gerunds and expressing preference/advice',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Choose between to-infinitive and -ing (gerund) after key verbs and prepositions',
      'Distinguish meaning changes with stop, remember, forget and regret + to V vs + V-ing',
      'Use had better and would rather (same or different subject) accurately'
    ],
    memo: [
      'After prepositions (including "look forward to", "be used to"), ALWAYS use -ing. "Had better (not) + V" gives urgent advice. "Would rather + S + Past Simple" expresses preference about someone else.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-06-1',
        title: '1. Verbs Changing Meaning: to-Infinitive vs -ing',
        paragraphs: [
          'Some verbs change meaning depending on whether they take to-infinitive or -ing.'
        ],
        table: {
          headers: ['Verb', '+ V-ing (past / activity itself)', '+ to V (future / purpose / duty)'],
          rows: [
            ['remember / forget', 'Recall/forget a past event ("I remember meeting her")', 'Remember/forget a duty ("Remember to lock the door")'],
            ['stop', 'Quit an activity ("He stopped smoking")', 'Pause in order to do something ("He stopped to buy water")'],
            ['regret', 'Be sorry about a past act ("I regret saying that")', 'Announce bad news ("We regret to inform you...")']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-06-1',
        title: 'Exercice 1 : Preposition + -ing',
        statement: 'Complete: "She is used to ___ (wake) up at 5 a.m. and looks forward to ___ (graduate)."',
        solution: 'waking / graduating.'
      },
      {
        id: 'ex-tle-ang-06-2',
        title: 'Exercice 2 : Stop + -ing vs to V',
        statement: 'Choose: "On our way to Thiès, we stopped ___ (have) lunch at a roadside restaurant."',
        solution: 'to have (purpose: paused driving in order to eat).'
      },
      {
        id: 'ex-tle-ang-06-3',
        title: 'Exercice 3 : Would rather + different subject',
        statement: 'Complete: "It’s late; I’d rather you ___ (stay) here tonight."',
        solution: 'stayed (Past Simple for present/future preference with a different subject).'
      }
    ],
    quiz: [
      {
        question: 'Complete: "You’d better ___ your umbrella; it’s about to rain."',
        options: ['to take', 'take', 'taking', 'took'],
        correctIndex: 1,
        explanation: '"Had better" is followed by the bare infinitive.'
      },
      {
        question: 'Which sentence means "He quit his job as a driver"?',
        options: [
          'He stopped to drive.',
          'He stopped driving.',
          'He remembered to drive.',
          'He forgot driving.'
        ],
        correctIndex: 1,
        explanation: '"Stop + V-ing" means to give up an activity.'
      },
      {
        question: 'Complete: "Avoid ___ plastic bags into the ocean."',
        options: ['to throw', 'throwing', 'throw', 'thrown'],
        correctIndex: 1,
        explanation: 'Verbs like avoid, enjoy, finish, mind, suggest take -ing.'
      },
      {
        question: 'Complete: "I’d rather walk than ___ a crowded bus."',
        options: ['taking', 'take', 'to take', 'took'],
        correctIndex: 1,
        explanation: '"Would rather + V + than + V" uses bare infinitives on both sides.'
      }
    ],
    lexicon: [
      { term: 'Bare infinitive', definition: 'Base verb without "to" (after modals, let, make, had better, would rather).' },
      { term: 'Gerund', definition: 'Verb + -ing functioning as a noun (subject, object, or after a preposition).' }
    ]
  },
  {
    id: 'tle-ang-07-relative-clauses',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Relative Clauses',
    subtitle: 'Defining, non-defining, whose, whom, where and sentential relatives',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Use who, whom, whose, which, that, where, when and what accurately',
      'Distinguish defining and non-defining relative clauses',
      'Use "which" to refer to an entire preceding clause'
    ],
    memo: [
      'Non-defining clauses are set off by commas and NEVER use "that". "Whose" shows possession. ", which..." after a comma can comment on the whole previous sentence ("He passed with honours, which delighted his parents").'
    ],
    sections: [
      {
        id: 'sec-tle-ang-07-1',
        title: '1. Key Relative Pronouns and Traps',
        paragraphs: [
          'Use "what" only when there is NO antecedent (= the thing which). Use "which" (after a comma) when referring back to a whole clause.'
        ],
        table: {
          headers: ['Pronoun', 'Use', 'Example'],
          rows: [
            ['who / that', 'People (defining)', 'The researcher who/that led the study...'],
            ['which', 'Things; mandatory in non-defining', 'Gorée, which lies off Dakar, is a UNESCO site.'],
            ['whose', 'Possession', 'The author whose novel we read...'],
            ['what', 'No antecedent', 'Do what is right.']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-07-1',
        title: 'Exercice 1 : Combining sentences',
        statement: 'Join: "Cheikh Anta Diop was a Senegalese scholar. His work transformed African historiography."',
        solution: 'Cheikh Anta Diop was a Senegalese scholar whose work transformed African historiography.'
      },
      {
        id: 'ex-tle-ang-07-2',
        title: 'Exercice 2 : Sentential relative',
        statement: 'Complete: "Solar panels are getting cheaper, ___ helps rural clinics."',
        solution: 'which (refers to the whole preceding clause).'
      },
      {
        id: 'ex-tle-ang-07-3',
        title: 'Exercice 3 : Error correction',
        statement: 'Correct: "Dakar, that is the capital of Senegal, hosts many conferences."',
        solution: 'Dakar, which is the capital of Senegal, hosts many conferences.'
      }
    ],
    quiz: [
      {
        question: 'Complete: "That is the journalist ___ article won the award."',
        options: ['who', 'whom', 'whose', 'which'],
        correctIndex: 2,
        explanation: '"Whose" expresses possession ("his/her article").'
      },
      {
        question: 'Complete: "Tell me ___ happened at the conference."',
        options: ['that', 'which', 'what', 'whose'],
        correctIndex: 2,
        explanation: 'No antecedent precedes the pronoun, so use "what".'
      },
      {
        question: 'Which pronoun is NEVER allowed in a non-defining relative clause (between commas)?',
        options: ['who', 'which', 'that', 'whose'],
        correctIndex: 2,
        explanation: 'Non-defining clauses reject "that".'
      },
      {
        question: 'Complete: "They arrived two hours late, ___ annoyed everyone."',
        options: ['what', 'that', 'which', 'who'],
        correctIndex: 2,
        explanation: '", which" refers to the entire preceding clause.'
      }
    ],
    lexicon: [
      { term: 'Sentential relative', definition: 'Relative clause introduced by ", which" referring to the whole previous statement.' },
      { term: 'Antecedent', definition: 'Noun or phrase replaced by a relative pronoun.' }
    ]
  },
  {
    id: 'tle-ang-08-articles',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Articles: Indefinite, Definite and Zero Article',
    subtitle: 'A/an, the and Ø in general statements, institutions and geography',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Choose between a/an (by sound, not spelling), the and zero article (Ø)',
      'Omit "the" before plural or uncountable nouns used in a general sense',
      'Apply article rules with institutions, meals, languages and geographical names'
    ],
    memo: [
      'Use "a" before consonant SOUNDS ("a university", "a European") and "an" before vowel SOUNDS ("an hour", "an honest man"). Use ZERO article before general plural/uncountable nouns ("Education is vital", "Books are expensive").'
    ],
    sections: [
      {
        id: 'sec-tle-ang-08-1',
        title: '1. Generalizations vs Specific Reference',
        paragraphs: [
          'Francophone learners often overuse "the" for general concepts because French uses "le/la/les". In English, write "Ø Knowledge is power" and "Ø Tigers are endangered", but "The knowledge we gained in Terminale is useful" (specific).'
        ],
        table: {
          headers: ['Category', 'Zero Article (Ø)', 'Definite Article (the)'],
          rows: [
            ['General plurals/uncountables', 'Ø Water is essential; Ø Students need sleep', 'The water in this bottle; The students of 1ère S'],
            ['Countries & rivers/oceans', 'Ø Senegal, Ø France, Ø Mount Kilimanjaro', 'The Gambia, The USA, The Senegal River, The Atlantic'],
            ['Institutions (purpose vs building)', 'go to Ø school/prison/hospital (as pupil/patient)', 'visit the school (as a building)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-08-1',
        title: 'Exercice 1 : A vs An',
        statement: 'Fill in a or an: "___ honest politician", "___ university degree", "___ NGO", "___ hour".',
        solution: 'an honest / a university / an NGO ("en-gee-oh") / an hour.'
      },
      {
        id: 'ex-tle-ang-08-2',
        title: 'Exercice 2 : Zero article vs The',
        statement: 'Complete: "___ patience is a virtue, especially ___ patience required to learn a language."',
        solution: 'Ø Patience / the patience.'
      },
      {
        id: 'ex-tle-ang-08-3',
        title: 'Exercice 3 : Geography',
        statement: 'Complete: "___ Dakar lies on ___ Atlantic Ocean, near ___ Gambia."',
        solution: 'Ø Dakar / the Atlantic Ocean / The Gambia.'
      }
    ],
    quiz: [
      {
        question: 'Which phrase is correct?',
        options: ['an university', 'a university', 'a hour', 'an European country'],
        correctIndex: 1,
        explanation: '"University" starts with the consonant sound /j/ ("you-"), so it takes "a".'
      },
      {
        question: 'Choose the right sentence for a general truth:',
        options: [
          'The life is short.',
          'Life is short, but the life of a scientist is fascinating.',
          'A life is short.',
          'The life are short.'
        ],
        correctIndex: 1,
        explanation: 'General uncountable "life" takes zero article; specific "the life of..." takes "the".'
      },
      {
        question: 'Complete: "My sister is ___ engineer at ___ hospital in Thiès."',
        options: ['a / an', 'an / a', 'an / the', 'Ø / a'],
        correctIndex: 1,
        explanation: 'Profession takes a/an ("an engineer"); unspecified hospital takes "a".'
      },
      {
        question: 'Which geographical name takes "the"?',
        options: ['Senegal', 'Mount Everest', 'Atlantic Ocean', 'Africa'],
        correctIndex: 2,
        explanation: 'Oceans, seas, rivers and mountain ranges take "the".'
      }
    ],
    lexicon: [
      { term: 'Zero article (Ø)', definition: 'Absence of any article before general plurals, uncountables, meals, languages and most countries.' },
      { term: 'Uncountable noun', definition: 'Mass or abstract noun that cannot be counted individually (water, advice, information).' }
    ]
  },
  {
    id: 'tle-ang-09-nouns-pronouns',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Nouns, Pronouns and Quantifiers',
    subtitle: 'Countable/uncountable traps, reflexives and reciprocal pronouns',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Avoid pluralizing English uncountable nouns (advice, information, equipment, luggage, news)',
      'Use reflexive (myself) vs reciprocal (each other / one another) pronouns',
      'Select much/many, a little/a few, and some/any accurately'
    ],
    memo: [
      'Information, advice, furniture, luggage, equipment, knowledge, progress and news are UNCOUNTABLE in English (singular verb, no "-s", use "a piece of advice"). "Each other" = reciprocity; "themselves" = reflexive.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-09-1',
        title: '1. Uncountable Traps and Pronoun Distinctions',
        paragraphs: [
          'Many nouns that are countable in French are uncountable in English: write "useful advice" (not advices), "valuable information" (not informations), "good news IS welcome" (singular verb!).'
        ],
        table: {
          headers: ['Category', 'Countable Plural', 'Uncountable Singular'],
          rows: [
            ['Quantifiers', 'many, (a) few, a number of', 'much, (a) little, a great deal of'],
            ['Positive vs Negative nuance', 'a few (some) / few (almost none)', 'a little (some) / little (almost none)'],
            ['Pronouns', 'each other (mutual action)', 'themselves (action on oneself)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-09-1',
        title: 'Exercice 1 : Uncountable correction',
        statement: 'Correct: "The teacher gave me several good advices and useful informations."',
        solution: 'The teacher gave me some good advice (or several pieces of good advice) and useful information.'
      },
      {
        id: 'ex-tle-ang-09-2',
        title: 'Exercice 2 : Each other vs Themselves',
        statement: 'Contrast: "Awa and Fatou looked at ___ in the mirror" vs "Awa and Fatou helped ___ with homework."',
        solution: 'themselves (in the mirror) / each other (mutual help).'
      },
      {
        id: 'ex-tle-ang-09-3',
        title: 'Exercice 3 : Little vs A little',
        statement: 'Complete: "Hurry up! We have very ___ time left before the bell."',
        solution: 'little ("very little" = almost none, negative sense).'
      }
    ],
    quiz: [
      {
        question: 'Which sentence is grammatically correct?',
        options: [
          'The news are very encouraging today.',
          'The news is very encouraging today.',
          'I bought three new furnitures.',
          'She gave me an advice.'
        ],
        correctIndex: 1,
        explanation: '"News" ends in -s but is uncountable and always takes a singular verb.'
      },
      {
        question: 'Complete: "There are ___ students in the library today because of the holiday." (almost none)',
        options: ['a few', 'few', 'little', 'much'],
        correctIndex: 1,
        explanation: '"Few" (without "a") means "hardly any" with countable plural nouns.'
      },
      {
        question: 'Choose the right pronoun: "Good friends always support ___."',
        options: ['themselves', 'each other', 'itself', 'ourselves'],
        correctIndex: 1,
        explanation: 'Mutual action between people uses "each other" (or "one another").'
      },
      {
        question: 'Which noun is UNCOUNTABLE in English?',
        options: ['suggestion', 'equipment', 'suitcase', 'idea'],
        correctIndex: 1,
        explanation: '"Equipment" never takes -s or "an".'
      }
    ],
    lexicon: [
      { term: 'Reciprocal pronoun', definition: 'Pronoun expressing a mutual action between two or more subjects (each other / one another).' },
      { term: 'Partitive', definition: 'Expression used to count uncountable nouns (a piece of advice, an item of news).' }
    ]
  },
  {
    id: 'tle-ang-10-adjectives',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Adjectives: Order, Comparison, Intensifiers and -ed/-ing',
    subtitle: 'OSASCOMP order, gradable vs extreme adjectives and participles',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Order multiple adjectives before a noun correctly',
      'Distinguish -ed (feeling) from -ing (cause) participial adjectives',
      'Pair gradable vs non-gradable adjectives with the right intensifiers (very vs absolutely)'
    ],
    memo: [
      'Adjective order before a noun: Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose + Noun. "-ed" describes how someone feels ("bored"); "-ing" describes what causes it ("boring").'
    ],
    sections: [
      {
        id: 'sec-tle-ang-10-1',
        title: '1. Order, Intensifiers and Participial Adjectives',
        paragraphs: [
          'Never use "very" with extreme/non-gradable adjectives like exhausted, freezing, enormous, fascinating, furious — use "absolutely", "completely" or "totally" instead.'
        ],
        table: {
          headers: ['Rule', 'Correct Example', 'Avoid'],
          rows: [
            ['Order (OSASCOMP)', 'a beautiful old Senegalese wooden mask', 'a wooden old beautiful mask'],
            ['-ed vs -ing', 'I am interested in an interesting book.', 'I am interesting in...'],
            ['Extreme adjectives', 'absolutely exhausted / completely furious', 'very exhausted / very furious']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-10-1',
        title: 'Exercice 1 : Adjective order',
        statement: 'Order the adjectives: "a (cotton / traditional / colourful / long) dress".',
        solution: 'a colourful long traditional cotton dress (or long colourful traditional cotton).'
      },
      {
        id: 'ex-tle-ang-10-2',
        title: 'Exercice 2 : -ed vs -ing',
        statement: 'Complete: "The results were ___ (disappoint), so the team felt ___ (disappoint)."',
        solution: 'disappointing / disappointed.'
      },
      {
        id: 'ex-tle-ang-10-3',
        title: 'Exercice 3 : Intensifier',
        statement: 'Choose: "After the marathon, he was (very / absolutely) exhausted."',
        solution: 'absolutely exhausted.'
      }
    ],
    quiz: [
      {
        question: 'Which order is correct?',
        options: [
          'a leather black small bag',
          'a small black leather bag',
          'a black small leather bag',
          'a leather small black bag'
        ],
        correctIndex: 1,
        explanation: 'Size (small) → Colour (black) → Material (leather).'
      },
      {
        question: 'Complete: "We were ___ by the magician’s ___ tricks."',
        options: ['amazing / amazed', 'amazed / amazing', 'amaze / amazing', 'amazing / amazing'],
        correctIndex: 1,
        explanation: 'Feelings = -ed (amazed); cause = -ing (amazing).'
      },
      {
        question: 'Which intensifier fits an extreme adjective like "boiling" or "brilliant"?',
        options: ['very', 'a bit', 'absolutely', 'slightly'],
        correctIndex: 2,
        explanation: 'Extreme adjectives take "absolutely / completely / totally".'
      },
      {
        question: 'Note that English adjectives before plural nouns:',
        options: ['Take -s', 'Stay invariable (never take -s)', 'Agree in gender', 'Follow the noun'],
        correctIndex: 1,
        explanation: 'Say "good books", never "goods books".'
      }
    ],
    lexicon: [
      { term: 'Extreme adjective', definition: 'Non-gradable adjective already expressing a maximum degree (e.g., freezing, terrified, spotless).' },
      { term: 'Participial adjective', definition: 'Adjective formed from a present (-ing) or past (-ed) participle.' }
    ]
  },
  {
    id: 'tle-ang-11-adverbs',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Adverbs: Position, Order and Emphasis',
    subtitle: 'Mid-position, end-position (MPT) and negative inversion',
    duration: '35 min',
    difficulty: 'Moyen',
    objectives: [
      'Place frequency, degree and comment adverbs in natural English order',
      'Apply the Manner → Place → Time sequence at the end of a clause',
      'Use fronted negative adverbs (Seldom, Never, Not only) with inversion'
    ],
    memo: [
      'Never split verb + direct object with a manner adverb ("He speaks English well", not "speaks well English"). End order = Manner → Place → Time.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-11-1',
        title: '1. Three Positions of Adverbs',
        paragraphs: [
          'Front position suits comment adverbs ("Fortunately, the rain stopped") and negative inversion ("Never have I seen..."). Mid-position suits frequency adverbs ("always, rarely, already") before the main verb or after "be"/first auxiliary. End position follows Manner → Place → Time.'
        ],
        table: {
          headers: ['Position', 'Adverb Type', 'Example'],
          rows: [
            ['Front', 'Comment / linking / negative inversion', 'Unfortunately, we missed it. / Rarely does it snow here.'],
            ['Mid', 'Frequency / certainty (always, probably)', 'She has always worked hard. / They are never late.'],
            ['End (MPT)', 'Manner + Place + Time', 'They played brilliantly (M) in Dakar (P) last night (T).']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-11-1',
        title: 'Exercice 1 : Mid-position',
        statement: 'Insert "already": "The students have submitted their essays."',
        solution: 'The students have already submitted their essays.'
      },
      {
        id: 'ex-tle-ang-11-2',
        title: 'Exercice 2 : MPT order',
        statement: 'Arrange: "yesterday / fluently / at the conference / she spoke".',
        solution: 'She spoke fluently (M) at the conference (P) yesterday (T).'
      },
      {
        id: 'ex-tle-ang-11-3',
        title: 'Exercice 3 : Inversion',
        statement: 'Rewrite starting with "Seldom": "We seldom witness such generosity."',
        solution: 'Seldom do we witness such generosity.'
      }
    ],
    quiz: [
      {
        question: 'Which sentence has natural English word order?',
        options: [
          'He drives carefully his car.',
          'He always is punctual.',
          'She has never visited Gorée Island.',
          'They yesterday went to Thiès.'
        ],
        correctIndex: 2,
        explanation: 'Frequency adverb "never" goes right after the first auxiliary "has".'
      },
      {
        question: 'Complete the inversion: "Not only ___ the prize, but she also broke the record."',
        options: ['she won', 'did she win', 'she did win', 'won she'],
        correctIndex: 1,
        explanation: 'Fronted "Not only" triggers auxiliary + subject + base verb.'
      },
      {
        question: 'Arrange the end adverbs: "He worked ___."',
        options: [
          'all morning in the lab quietly',
          'quietly in the lab all morning',
          'in the lab quietly all morning',
          'all morning quietly in the lab'
        ],
        correctIndex: 1,
        explanation: 'Manner (quietly) → Place (in the lab) → Time (all morning).'
      },
      {
        question: 'Which word is a comment adverb modifying the whole sentence?',
        options: ['Surprisingly', 'Fast', 'Hardly', 'Weekly'],
        correctIndex: 0,
        explanation: '"Surprisingly," expresses the speaker’s attitude toward the entire fact.'
      }
    ],
    lexicon: [
      { term: 'MPT rule', definition: 'Standard end-clause order of adverbs: Manner, then Place, then Time.' },
      { term: 'Comment adverb', definition: 'Adverb expressing the speaker’s judgment on a clause (fortunately, surprisingly, obviously).' }
    ]
  },
  {
    id: 'tle-ang-12-conjunctions-linkers',
    classId: 'terminale',
    subjectId: 'anglais',
    series: 'L, S',
    title: 'Conjunctions, Linking Adverbs and Subordination',
    subtitle: 'Coordinating, subordinating and discourse markers for Bac essays',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguish coordinating conjunctions (FANBOYS), subordinating conjunctions and linking adverbs',
      'Use concession, cause, purpose and result linkers with accurate punctuation',
      'Upgrade Baccalauréat essay cohesion using formal connectors'
    ],
    memo: [
      'Linking adverbs (However, Therefore, Moreover, Nevertheless) normally start a sentence or follow a semicolon and take a comma. Conjunctions (although, because, whereas) link two clauses directly. Prepositions (despite, because of) take a noun/V-ing.'
    ],
    sections: [
      {
        id: 'sec-tle-ang-12-1',
        title: '1. Essay Linkers by Logical Function',
        paragraphs: [
          'Strong Bac essays clearly signal logical transitions between arguments.'
        ],
        table: {
          headers: ['Function', 'Conjunctions (+ Clause)', 'Prepositions (+ Noun/V-ing)', 'Sentence Adverbs'],
          rows: [
            ['Contrast / Concession', 'although, even though, whereas', 'despite, in spite of', 'However, Nevertheless, Yet'],
            ['Cause', 'because, since, as', 'because of, due to, owing to', '—'],
            ['Result', 'so ... that, so', '—', 'Therefore, Consequently, Thus'],
            ['Purpose', 'so that, in order that', 'to, in order to, so as to (+ V)', '—']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-ang-12-1',
        title: 'Exercice 1 : Despite vs Although',
        statement: 'Complete with "Although" or "Despite": "___ the drought, farmers harvested millet."',
        solution: 'Despite ("the drought" is a noun phrase).'
      },
      {
        id: 'ex-tle-ang-12-2',
        title: 'Exercice 2 : Purpose',
        statement: 'Join using "so as not to": "She left early. She didn’t want to miss the train."',
        solution: 'She left early so as not to miss the train.'
      },
      {
        id: 'ex-tle-ang-12-3',
        title: 'Exercice 3 : Because vs Because of',
        statement: 'Correct: "The match was cancelled because heavy rain."',
        solution: 'The match was cancelled because of heavy rain.'
      }
    ],
    quiz: [
      {
        question: 'Which sentence is punctuated and structured correctly?',
        options: [
          'Despite he was tired, he finished.',
          'Although he was tired, he finished.',
          'However he was tired, he finished.',
          'Because of he was tired, he finished.'
        ],
        correctIndex: 1,
        explanation: '"Although" introduces a full clause (subject + verb).'
      },
      {
        question: 'Complete: "He spoke loudly ___ everyone at the back could hear him."',
        options: ['in order to', 'so that', 'despite', 'due to'],
        correctIndex: 1,
        explanation: '"So that" introduces a purpose clause with a subject ("everyone").'
      },
      {
        question: 'Which linker expresses result/consequence?',
        options: ['Nevertheless', 'Furthermore', 'Consequently', 'Whereas'],
        correctIndex: 2,
        explanation: '"Consequently" = as a result / therefore.'
      },
      {
        question: 'Complete: "___ the high cost, solar power is expanding rapidly."',
        options: ['Although', 'In spite of', 'Even though', 'Because'],
        correctIndex: 1,
        explanation: '"In spite of" precedes a noun phrase ("the high cost").'
      }
    ],
    lexicon: [
      { term: 'Cohesion', definition: 'Logical connectedness of ideas in a text achieved through linkers and pronouns.' },
      { term: 'Linking adverb', definition: 'Adverb connecting two independent sentences logically (However, Moreover, Therefore).' }
    ]
  }
];
