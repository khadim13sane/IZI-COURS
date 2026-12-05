export const LESSONS_1ERE_ANGLAIS_PART1 = [
  {
    id: '1ere-anglais-01-present-tenses',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 1,
    title: 'Present Tenses: Simple, Continuous and Perfect',
    subtitle: 'Habits, ongoing actions and past-to-present connections',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguish between Present Simple, Present Continuous and Present Perfect',
      'Use stative verbs accurately without -ing forms',
      'Apply time markers (always, currently, since, for, already, yet) in context'
    ],
    memo: ['Use Present Simple for routines and general truths, Present Continuous for actions happening right now or temporary trends, and Present Perfect (have/has + past participle) for experiences or actions linking the past to the present.'],
    sections: [
      {
        title: '1. Present Simple vs Present Continuous',
        paragraphs: ['In English, the Present Simple expresses permanent states, daily routines and scientific facts (e.g., "Dakar lies on the Cap-Vert peninsula"). The Present Continuous expresses actions in progress at the moment of speaking or temporary situations (e.g., "Students in Saint-Louis are preparing for their mock exams this week"). Note that stative verbs of feeling, possession and thought (know, believe, own, prefer) normally reject the continuous form.'],
        table: {
          headers: ['Tense', 'Structure', 'Main Uses', 'Time Markers'],
          rows: [
            ['Present Simple', 'V / V+s (3rd sg)', 'Habits, facts, schedules', 'always, usually, every day'],
            ['Present Continuous', 'am/is/are + V-ing', 'Now, temporary trends, arranged future', 'now, at present, this week'],
            ['Present Perfect', 'have/has + V-pp', 'Past action with present result, life experience', 'since, for, already, yet, ever']
          ]
        }
      },
      {
        title: '2. Present Perfect and Present Perfect Continuous',
        paragraphs: ['The Present Perfect links a past event to the present moment. Use "for" with a duration ("for five years") and "since" with a starting point ("since 2021"). When emphasizing the ongoing duration of an activity that started in the past and continues now, use the Present Perfect Continuous: "has/have been + V-ing" (e.g., "She has been studying English since 6ème").'],
        callouts: [{
          type: 'tip',
          title: 'Key Rule: Since vs For',
          body: 'Use "since" before a date, year, or clause in the Past Simple (since Monday, since I arrived in Thiès). Use "for" before a length of time (for three hours, for two decades).'
        }]
      },
      {
        title: '3. Common Pitfalls for Francophone Learners',
        paragraphs: ['French uses the present tense with "depuis" ("J’habite à Ziguinchor depuis 2020"), whereas English requires the Present Perfect ("I have lived in Ziguinchor since 2020"). Never write "I am living here since 2020".']
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Put the verb in brackets into the correct present tense: "Awa (work) on her biology project since 8 a.m. and she still hasn’t finished."',
        solution: 'has been working (emphasis on ongoing duration from 8 a.m. until now).'
      },
      {
        title: 'Exercice',
        statement: 'Correct the sentence: "I am knowing the director of the Lycée Lamine Guèye very well."',
        solution: '"I know the director of the Lycée Lamine Guèye very well." (know is a stative verb).'
      },
      {
        title: 'Exercice',
        statement: 'Complete with "since" or "for": "Senegal has been an independent republic ___ 1960, and our school has organized this debate ___ ten years."',
        solution: 'since 1960 / for ten years.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence correctly translates "Il pleut depuis ce matin" ?',
        options: [
          'It rains since this morning.',
          'It is raining since this morning.',
          'It has been raining since this morning.',
          'It rained for this morning.'
        ],
        correctIndex: 2,
        explanation: 'An action that started in the past and continues into the present requires the Present Perfect (Continuous) with since.'
      },
      {
        title: 'Exercice',
        statement: 'Which verb is a stative verb rarely used in the continuous form?',
        options: ['run', 'believe', 'build', 'write'],
        correctIndex: 1,
        explanation: '"Believe" expresses a mental state and is normally used in simple or perfect tenses, not continuous.'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right option: "Look! The ferry to Gorée Island ___ the port."',
        options: ['leaves', 'is leaving', 'has left', 'leave'],
        correctIndex: 1,
        explanation: '"Look!" indicates an action happening right at the moment of speaking, requiring Present Continuous.'
      },
      {
        title: 'Exercice',
        statement: 'Select the correct time marker: "Have you ___ visited the Bandia Reserve?"',
        options: ['yet', 'since', 'ever', 'for'],
        correctIndex: 2,
        explanation: '"Ever" is used in Present Perfect questions to ask about life experience at any time up to now.'
      }
    ],
    lexicon: [
      { term: 'Stative verb', definition: 'A verb describing a state rather than an action (e.g., know, own, love).' },
      { term: 'Time marker', definition: 'An adverb or expression indicating when an action occurs (e.g., already, currently).' }
    ]
  },
  {
    id: '1ere-anglais-02-past-tenses',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 2,
    title: 'Past Simple, Past Continuous and Past Perfect',
    subtitle: 'Narrating events and ordering past actions',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Contrast Past Simple and Past Continuous in storytelling',
      'Use Past Perfect (had + past participle) for an earlier past event',
      'Combine while, when and by the time accurately'
    ],
    memo: ['In narration, Past Simple moves the story forward, Past Continuous sets the background scene, and Past Perfect marks an action completed before another past action.'],
    sections: [
      {
        title: '1. Background Action vs Interrupting Event',
        paragraphs: ['Use the Past Continuous (was/were + V-ing) for an ongoing action in the past, and the Past Simple for a shorter event that interrupted it: "While the students were revising in the library, the power went out." Notice that "while" typically introduces the continuous action, while "when" often introduces the short Past Simple event.'],
        callouts: [{
          type: 'note',
          title: 'Simultaneous Past Actions',
          body: 'Two long actions happening at the same time both take the Past Continuous: "While Moussa was reading, Fatou was taking notes."'
        }]
      },
      {
        title: '2. Past Perfect: The Past Before the Past',
        paragraphs: ['The Past Perfect (had + past participle) clarifies chronology when two past events are mentioned out of order: "When we arrived at the bus station in Kaolack, the coach had already left." Leaving came first (Past Perfect); arriving came second (Past Simple).'],
        table: {
          headers: ['Tense', 'Form', 'Chronological Role'],
          rows: [
            ['Past Simple', 'V-ed / irregular V2', 'Main completed event in the past'],
            ['Past Continuous', 'was/were + V-ing', 'Ongoing background action at a past moment'],
            ['Past Perfect', 'had + V-pp', 'Earlier action completed before another past event']
          ]
        }
      },
      {
        title: '3. Used to and Would for Past Habits',
        paragraphs: ['To describe repeated habits or states in the past that no longer exist, use "used to + base verb" (for states and actions) or "would + base verb" (for repeated actions only): "My grandfather used to live in Rufisque, and every evening he would tell us stories."']
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Combine using Past Simple and Past Continuous: "I (walk) near Place de l’Indépendance when I (meet) my former teacher."',
        solution: 'I was walking near Place de l’Indépendance when I met my former teacher.'
      },
      {
        title: 'Exercice',
        statement: 'Use the Past Perfect where needed: "By the time the ambulance (arrive), the neighbours (already/help) the injured cyclist."',
        solution: 'By the time the ambulance arrived, the neighbours had already helped the injured cyclist.'
      },
      {
        title: 'Exercice',
        statement: 'Choose between "used to" and "would": "Before 2015, there ___ be fewer traffic jams in this neighbourhood."',
        solution: 'used to (because "be" is a state verb; "would" cannot be used for past states).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence shows that the train left BEFORE Ali reached the station?',
        options: [
          'When Ali reached the station, the train left.',
          'When Ali reached the station, the train had left.',
          'When Ali had reached the station, the train was leaving.',
          'While Ali reached the station, the train left.'
        ],
        correctIndex: 1,
        explanation: 'Past Perfect ("had left") indicates an action completed before the Past Simple event ("reached").'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "While the teacher ___, a bird flew into the classroom."',
        options: ['explains', 'had explained', 'was explaining', 'explain'],
        correctIndex: 2,
        explanation: 'The ongoing background action interrupted by "flew" takes the Past Continuous.'
      },
      {
        title: 'Exercice',
        statement: 'Which sentence is grammatically incorrect?',
        options: [
          'She used to play basketball at school.',
          'She would play basketball every Saturday.',
          'She would have a blue bicycle when she was ten.',
          'She used to have a blue bicycle when she was ten.'
        ],
        correctIndex: 2,
        explanation: '"Would" cannot express past states like possession ("have"). Use "used to" instead.'
      },
      {
        title: 'Exercice',
        statement: 'What is the negative form of "They used to travel by train"?',
        options: [
          'They didn’t used to travel by train.',
          'They didn’t use to travel by train.',
          'They hadn’t use to travel by train.',
          'They weren’t using to travel by train.'
        ],
        correctIndex: 1,
        explanation: 'With "did/didn’t", the main verb returns to the base form "use to".'
      }
    ],
    lexicon: [
      { term: 'Chronology', definition: 'The order in which past events occurred in time.' },
      { term: 'Past habit', definition: 'An action repeated regularly in the past that has now stopped.' }
    ]
  },
  {
    id: '1ere-anglais-03-future-forms',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 3,
    title: 'Expressing the Future',
    subtitle: 'Will, be going to, present continuous and future continuous',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Choose between will, be going to and Present Continuous for future meaning',
      'Use Future Continuous and Future Perfect accurately',
      'Apply Present Simple in future time clauses (when, as soon as, until)'
    ],
    memo: ['Use "will" for spontaneous decisions and predictions, "be going to" for prior intentions and visible evidence, Present Continuous for fixed arrangements, and Present Simple after time conjunctions like "when" or "as soon as".'],
    sections: [
      {
        title: '1. Four Core Ways to Express the Future',
        paragraphs: ['English has no single future tense; instead, speakers select a form according to intention and certainty. A spontaneous offer at a market takes "will" ("I will carry that bag for you"). A pre-decided plan takes "be going to" ("I am going to study law at UCAD"). A confirmed appointment with a time and place takes Present Continuous ("We are meeting the headmaster at 10 a.m. tomorrow").'],
        table: {
          headers: ['Form', 'Function', 'Example'],
          rows: [
            ['will + V', 'Spontaneous decision, promise, prediction', 'I’ll call you tonight.'],
            ['be going to + V', 'Prior intention, present evidence', 'Look at those dark clouds! It’s going to rain.'],
            ['Present Continuous', 'Fixed personal arrangement', 'She’s flying to Abidjan on Friday.'],
            ['Future Continuous', 'Action in progress at a future time', 'At 9 p.m., we’ll be watching the match.']
          ]
        }
      },
      {
        title: '2. Future Time Clauses: No "Will" After When!',
        paragraphs: ['In subordinate clauses introduced by when, as soon as, before, after, until, or once, English uses the Present Simple (or Present Perfect) even though the meaning is future: "As soon as the bell rings, we will leave" (NOT "As soon as the bell will ring").'],
        callouts: [{
          type: 'warning',
          title: 'Common Error',
          body: 'Never use "will" directly after "when", "until", or "as soon as" in a time clause. Use Present Simple instead.'
        }]
      },
      {
        title: '3. Future Perfect (will have + V-pp)',
        paragraphs: ['Use the Future Perfect with "by + future time" to express an action that will be completed before a specific point in the future: "By June next year, our class will have finished the entire syllabus."']
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Choose the best form: "A: The phone is ringing! B: Don’t get up, I (answer) it."',
        solution: 'will answer (spontaneous decision made at the moment of speaking).'
      },
      {
        title: 'Exercice',
        statement: 'Complete the time clause: "We won’t start the ceremony until the mayor (arrive)."',
        solution: 'arrives (Present Simple in a future time clause after "until").'
      },
      {
        title: 'Exercice',
        statement: 'Put in the Future Perfect: "By 2030, engineers (build) three new solar power plants in the region."',
        solution: 'will have built.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Complete: "Look at the queue at the stadium! It ___ take hours to get in."',
        options: ['is going to', 'will be', 'is taking', 'takes'],
        correctIndex: 0,
        explanation: 'Present visible evidence (the long queue) calls for "be going to".'
      },
      {
        title: 'Exercice',
        statement: 'Which sentence is correct?',
        options: [
          'Call me as soon as you will reach Saint-Louis.',
          'Call me as soon as you reach Saint-Louis.',
          'Call me as soon as you are going to reach Saint-Louis.',
          'Call me as soon as you reaching Saint-Louis.'
        ],
        correctIndex: 1,
        explanation: 'After "as soon as", use the Present Simple for future reference.'
      },
      {
        title: 'Exercice',
        statement: 'What does "This time tomorrow, I’ll be sitting on the plane" express?',
        options: [
          'A finished action before tomorrow',
          'An action in progress at a specific future moment',
          'A past habit',
          'A general truth'
        ],
        correctIndex: 1,
        explanation: 'The Future Continuous ("will be + V-ing") describes an action in progress at a stated future time.'
      },
      {
        title: 'Exercice',
        statement: 'Which form is best for a scheduled train timetable: "The express train to Diamniadio ___ at 7:15 a.m."?',
        options: ['will be leaving', 'leaves', 'is going to have left', 'has left'],
        correctIndex: 1,
        explanation: 'Official timetables and schedules regularly use the Present Simple.'
      }
    ],
    lexicon: [
      { term: 'Time clause', definition: 'A dependent clause starting with when, while, until, or as soon as.' },
      { term: 'Arrangement', definition: 'A future plan already organized with a fixed time or place.' }
    ]
  },
  {
    id: '1ere-anglais-04-passive-voice',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 4,
    title: 'The Passive Voice',
    subtitle: 'Transforming active structures and impersonal passives',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Convert active sentences into passive across all main tenses',
      'Use passive forms with modal verbs and two-object verbs',
      'Master impersonal passives (It is said that / He is said to)'
    ],
    memo: ['Form the passive with "be (in the active tense) + past participle". Keep the agent ("by ...") only when it adds essential new information.'],
    sections: [
      {
        title: '1. Structure and Tense Correspondence',
        paragraphs: ['In a passive sentence, the object of the active verb becomes the subject, shifting focus onto the action or receiver rather than the doer: "Farmers grow groundnuts in the Sine-Saloum" becomes "Groundnuts are grown in the Sine-Saloum."'],
        table: {
          headers: ['Active Tense', 'Passive Structure', 'Example'],
          rows: [
            ['Present Simple', 'am/is/are + V-pp', 'The gates are locked at 6 p.m.'],
            ['Past Simple', 'was/were + V-pp', 'The bridge was built in 1995.'],
            ['Present Continuous', 'am/is/are being + V-pp', 'A new clinic is being constructed.'],
            ['Present Perfect', 'have/has been + V-pp', 'The results have been published.'],
            ['Modal + V', 'modal + be + V-pp', 'The rules must be respected.']
          ]
        }
      },
      {
        title: '2. Verbs with Two Objects',
        paragraphs: ['Verbs like give, offer, send, teach and show can take two objects. In English, the personal object most commonly becomes the passive subject: "The ministry awarded Aminata a scholarship" -> "Aminata was awarded a scholarship by the ministry."']
      },
      {
        title: '3. Impersonal Reporting Passives',
        paragraphs: ['To report general beliefs or rumours formally, use two structures with verbs like say, think, believe, report: "It is believed that the site dates back to the 12th century" OR "The site is believed to date back to the 12th century."'],
        callouts: [{
          type: 'tip',
          title: 'Personal Infinitive Passive',
          body: 'Use "to + base verb" for present reference ("is said to live") and "to have + V-pp" for past reference ("is said to have built").'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Turn into the passive: "Someone is repairing the school computers right now."',
        solution: 'The school computers are being repaired right now.'
      },
      {
        title: 'Exercice',
        statement: 'Turn into the passive starting with "The students": "The principal gave the students new textbooks."',
        solution: 'The students were given new textbooks by the principal.'
      },
      {
        title: 'Exercice',
        statement: 'Rewrite using a personal passive: "People say that this baobab tree is over 500 years old."',
        solution: 'This baobab tree is said to be over 500 years old.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which passive form corresponds to "They will announce the winners tomorrow"?',
        options: [
          'The winners are announced tomorrow.',
          'The winners will be announced tomorrow.',
          'The winners will have announced tomorrow.',
          'The winners were announced tomorrow.'
        ],
        correctIndex: 1,
        explanation: 'Future simple active ("will announce") becomes "will be + past participle".'
      },
      {
        title: 'Exercice',
        statement: 'Identify the correct passive of "You must submit the essay before Friday":',
        options: [
          'The essay must submitted before Friday.',
          'The essay must be submit before Friday.',
          'The essay must be submitted before Friday.',
          'The essay has must be submitted before Friday.'
        ],
        correctIndex: 2,
        explanation: 'With modals, the passive structure is modal + be + past participle.'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right impersonal passive: "It ___ that the solar project will create 400 jobs."',
        options: ['is expecting', 'is expected', 'expects', 'has expecting'],
        correctIndex: 1,
        explanation: '"It is expected that..." is the standard impersonal passive reporting structure.'
      },
      {
        title: 'Exercice',
        statement: 'When should "by + agent" be omitted?',
        options: [
          'When the agent is a famous author',
          'When the agent is unknown, obvious, or "someone/people"',
          'Always in the Present Simple',
          'Never in formal English'
        ],
        correctIndex: 1,
        explanation: 'Agents like "someone", "people", or obvious doers ("the police arrested him") are omitted in natural English.'
      }
    ],
    lexicon: [
      { term: 'Agent', definition: 'The person or thing performing the action, introduced by "by" if mentioned.' },
      { term: 'Impersonal passive', definition: 'A reporting structure using "It is said/thought/believed that...".' }
    ]
  },
  {
    id: '1ere-anglais-05-modals-perfect',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 5,
    title: 'Modal Verbs and Modal + Have + Past Participle',
    subtitle: 'Present deduction vs past speculation and regret',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Use modals for present/future deduction (must, may, might, can’t)',
      'Express past deduction and criticism using modal + have + past participle',
      'Distinguish between didn’t need to and needn’t have + V-pp'
    ],
    memo: ['Modals never take -s, do not use do/does, and are followed by a bare infinitive. To refer to the past, use modal + have + past participle.'],
    sections: [
      {
        title: '1. Degrees of Certainty in the Present and Past',
        paragraphs: ['When deducing facts from evidence, English uses "must" for near certainty (95%), "may/might/could" for possibility (50%), and "can’t/couldn’t" for impossibility (0% — never "mustn’t" for deduction!). To deduce about a past event, add "have + V-pp".'],
        table: {
          headers: ['Certainty', 'Present Deduction', 'Past Deduction'],
          rows: [
            ['Almost certain (+)', 'He must be tired.', 'He must have missed the bus.'],
            ['Possible', 'She may/might know.', 'She might have forgotten.'],
            ['Impossible (-)', 'That can’t be true!', 'They can’t have left already.']
          ]
        }
      },
      {
        title: '2. Criticism, Regret and Unfulfilled Past',
        paragraphs: ['"Should have + V-pp" (or "ought to have + V-pp") criticizes a past mistake or expresses regret: "You should have revised earlier." "Shouldn’t have + V-pp" criticizes doing something wrong: "I shouldn’t have spent all my pocket money." "Could have + V-pp" shows an unused past opportunity: "We could have won, but we missed two penalties."'],
        callouts: [{
          type: 'warning',
          title: 'Didn’t need to vs Needn’t have',
          body: '"I didn’t need to buy a ticket" = It wasn’t necessary, so I didn’t buy one. "I needn’t have bought a ticket" = I bought one, and later realized it wasn’t necessary.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Express a strong past deduction: "The ground is completely wet this morning. It (rain) heavily last night."',
        solution: 'must have rained.'
      },
      {
        title: 'Exercice',
        statement: 'Express impossibility in the past: "Modou (steal) the book; he was in Ziguinchor all week!"',
        solution: 'can’t have stolen (or couldn’t have stolen).'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right form: "You (not/bring) an umbrella; the forecast promised sunny weather, and now you’re carrying it for nothing."',
        solution: 'needn’t have brought.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence expresses past regret or criticism?',
        options: [
          'You must have locked the door.',
          'You should have checked the oil before driving.',
          'You may have seen her at the market.',
          'You can’t have read the whole novel in one hour.'
        ],
        correctIndex: 1,
        explanation: '"Should have + V-pp" expresses that an action was advisable in the past but did not happen.'
      },
      {
        title: 'Exercice',
        statement: 'What is the opposite of "She must be at home" (deduction)?',
        options: [
          'She mustn’t be at home.',
          'She can’t be at home.',
          'She shouldn’t be at home.',
          'She needn’t be at home.'
        ],
        correctIndex: 1,
        explanation: 'For logical impossibility, English uses "can’t", never "mustn’t".'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "I didn’t hear my phone. I ___ asleep."',
        options: ['must be', 'must have been', 'can’t be', 'should be'],
        correctIndex: 1,
        explanation: 'A past situation ("didn’t hear") requires the past deduction form "must have been".'
      },
      {
        title: 'Exercice',
        statement: 'Which sentence means "It was unnecessary, and I didn’t do it"?',
        options: [
          'I needn’t have woken up early.',
          'I didn’t need to wake up early.',
          'I shouldn’t have woken up early.',
          'I couldn’t have woken up early.'
        ],
        correctIndex: 1,
        explanation: '"Didn’t need to" states lack of necessity, usually meaning the action was not performed.'
      }
    ],
    lexicon: [
      { term: 'Deduction', definition: 'A logical conclusion drawn from available evidence.' },
      { term: 'Bare infinitive', definition: 'The base form of a verb without "to" (e.g., go, see).' }
    ]
  },
  {
    id: '1ere-anglais-06-conditionals',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 6,
    title: 'Conditionals (Types 0, 1, 2, 3 and Mixed)',
    subtitle: 'Real possibilities, hypothetical scenarios and past regrets',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Form and distinguish Conditional Types 0, 1, 2 and 3 accurately',
      'Use "were" for all persons in formal Type 2 conditionals',
      'Construct mixed conditionals linking past actions to present results'
    ],
    memo: ['Type 1: If + Present, will + V (real). Type 2: If + Past Simple, would + V (unreal present). Type 3: If + Past Perfect, would have + V-pp (unreal past). Never put "would" inside the "if" clause.'],
    sections: [
      {
        title: '1. Overview of the Four Main Types',
        paragraphs: ['Conditional sentences contain a condition clause ("if"-clause) and a result clause. Type 0 states universal truths ("If you heat water to 100°C, it boils"). Type 1 deals with likely future outcomes. Type 2 imagines an unlikely or impossible present situation. Type 3 imagines how a past outcome could have been different.'],
        table: {
          headers: ['Type', 'If-Clause', 'Main Clause', 'Meaning'],
          rows: [
            ['Type 0', 'Present Simple', 'Present Simple', 'General truth / scientific fact'],
            ['Type 1', 'Present Simple', 'will / may / can + V', 'Real, likely future situation'],
            ['Type 2', 'Past Simple (were)', 'would / could + V', 'Unreal or imaginary present/future'],
            ['Type 3', 'Past Perfect', 'would / could have + V-pp', 'Unreal past (impossible to change)']
          ]
        }
      },
      {
        title: '2. Mixed Conditionals and Inversion',
        paragraphs: ['A mixed conditional connects an unreal past condition to a present result: "If I had studied medicine, I would be a doctor now" (Type 3 + Type 2). In formal writing, "if" can be omitted with subject-auxiliary inversion: "Had we known earlier, we would have acted" (= If we had known earlier).'],
        callouts: [{
          type: 'tip',
          title: 'Golden Rule',
          body: 'Never use "will" or "would" inside the "if"-clause in standard conditionals. Write "If I had time, I would help you", not "If I would have time...".'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Put the verbs in Type 2: "If I (be) the minister of environment, I (plant) millions of trees across the Sahel."',
        solution: 'were (or was) / would plant.'
      },
      {
        title: 'Exercice',
        statement: 'Put the verbs in Type 3: "If the goalkeeper (catch) the ball, our team (win) the regional cup."',
        solution: 'had caught / would have won.'
      },
      {
        title: 'Exercice',
        statement: 'Complete the mixed conditional: "If she had saved her money last year, she (not/be) broke today."',
        solution: 'would not be (wouldn’t be).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Choose the correct Type 1 sentence:',
        options: [
          'If it will rain tomorrow, we stay inside.',
          'If it rains tomorrow, we will stay inside.',
          'If it rained tomorrow, we will stay inside.',
          'If it rains tomorrow, we would stay inside.'
        ],
        correctIndex: 1,
        explanation: 'Type 1 pairs Present Simple in the if-clause with "will + V" in the main clause.'
      },
      {
        title: 'Exercice',
        statement: 'Complete Type 3: "If they had left earlier, they ___ the ferry."',
        options: [
          'wouldn’t miss',
          'wouldn’t have missed',
          'hadn’t missed',
          'won’t have missed'
        ],
        correctIndex: 1,
        explanation: 'Type 3 requires "would have + past participle" in the result clause.'
      },
      {
        title: 'Exercice',
        statement: 'What does "Were I in your shoes, I would accept the offer" mean?',
        options: [
          'I was in your shoes yesterday.',
          'If I were in your shoes, I would accept the offer.',
          'If I had been in your shoes, I would have accepted.',
          'Because I am in your shoes, I accept.'
        ],
        correctIndex: 1,
        explanation: '"Were I..." is a formal inverted Type 2 conditional equivalent to "If I were...".'
      },
      {
        title: 'Exercice',
        statement: 'Which sentence is a mixed conditional?',
        options: [
          'If you study hard, you pass.',
          'If he hadn’t missed his flight, he would be in Dakar now.',
          'If she had called, I would have answered.',
          'If we had a car, we would drive to Tambacounda.'
        ],
        correctIndex: 1,
        explanation: 'It combines a Type 3 past condition ("hadn’t missed") with a Type 2 present result ("would be... now").'
      }
    ],
    lexicon: [
      { term: 'Mixed conditional', definition: 'A conditional combining two different time frames (usually past condition + present result).' },
      { term: 'Inversion', definition: 'Placing the auxiliary before the subject (e.g., Had I known...) to omit "if".' }
    ]
  },
  {
    id: '1ere-anglais-07-subjunctive-unreal-past',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 7,
    title: 'Subjunctive and Unreal Past',
    subtitle: 'Wish, If only, It’s time, As if and Would rather',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Express present and past wishes with "I wish" and "If only"',
      'Use "It’s (high) time", "would rather" and "as if / as though" correctly',
      'Recognize the formal mandative subjunctive after verbs of demand'
    ],
    memo: ['"Wish / If only" + Past Simple expresses a present wish; + Past Perfect expresses a past regret; + would + V expresses annoyance at someone’s behaviour.'],
    sections: [
      {
        title: '1. Wish and If Only',
        paragraphs: ['Both "I wish" and the more emphatic "If only" shift tenses backward to show unreality. To wish for a different present state: "I wish I spoke Wolof fluently" (Past Simple). To regret a past event: "If only I had listened to my mother’s advice" (Past Perfect). To complain about someone else’s habit: "I wish my neighbour would stop playing loud music" (would + V — never use "I wish I would").'],
        table: {
          headers: ['Expression', 'Structure', 'Time Reference & Meaning'],
          rows: [
            ['I wish / If only', '+ Past Simple (were)', 'Unreal wish about the present'],
            ['I wish / If only', '+ Past Perfect', 'Regret about the past'],
            ['I wish / If only', '+ someone + would + V', 'Irritation / desire for change'],
            ['It’s (high) time', '+ Subject + Past Simple', 'Something should happen now (overdue)'],
            ['Would rather', '+ Subject + Past Simple / Past Perfect', 'Preference about someone else’s action']
          ]
        }
      },
      {
        title: '2. It’s Time, Would Rather and As If',
        paragraphs: ['"It’s high time we cleaned the classroom" uses Past Simple for present urgency. With "would rather", if two different subjects are involved, use Past Simple for present/future preference ("I’d rather you came tomorrow") and Past Perfect for past ("I’d rather you hadn’t told him"). After "as if / as though", use Past Simple or Past Perfect for unreal comparisons: "He talks as if he knew everything."'],
        callouts: [{
          type: 'note',
          title: 'Formal Mandative Subjunctive',
          body: 'After verbs/adjectives of recommendation or urgency (insist, suggest, demand, vital, essential), formal English uses the base verb without -s: "The committee insists that every candidate arrive on time."'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Express a present wish: "I don’t have a laptop." -> "I wish ___."',
        solution: 'I wish I had a laptop.'
      },
      {
        title: 'Exercice',
        statement: 'Express a past regret: "I didn’t revise the irregular verbs." -> "If only ___."',
        solution: 'If only I had revised the irregular verbs.'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "It’s high time the local council (repair) this road."',
        solution: 'repaired.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence expresses regret about a past decision?',
        options: [
          'I wish I lived near the beach.',
          'I wish I hadn’t sold my motorcycle.',
          'I wish you would listen to me.',
          'It’s time we went home.'
        ],
        correctIndex: 1,
        explanation: '"Wish + Past Perfect" ("hadn’t sold") expresses regret about the past.'
      },
      {
        title: 'Exercice',
        statement: 'Choose the correct form: "I’d rather you ___ smoke inside the house."',
        options: ['don’t', 'didn’t', 'won’t', 'haven’t'],
        correctIndex: 1,
        explanation: 'When "would rather" has a different subject ("you"), it takes the Past Simple ("didn’t") for present/future preference.'
      },
      {
        title: 'Exercice',
        statement: 'Which sentence uses the formal mandative subjunctive?',
        options: [
          'It is essential that he submits the report today.',
          'It is essential that he submit the report today.',
          'It is essential that he submitted the report today.',
          'It is essential that he will submit the report today.'
        ],
        correctIndex: 1,
        explanation: 'The mandative subjunctive uses the bare infinitive ("submit") regardless of the subject.'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "She acts as if she ___ the boss, though she started yesterday."',
        options: ['is', 'were', 'has been', 'will be'],
        correctIndex: 1,
        explanation: 'After "as if" for an unreal comparison, use Past Simple ("were" or "was").'
      }
    ],
    lexicon: [
      { term: 'Unreal past', definition: 'Using a past tense form to express a hypothetical or wished-for present situation.' },
      { term: 'Mandative subjunctive', definition: 'Use of the base verb after expressions of demand, suggestion, or necessity.' }
    ]
  },
  {
    id: '1ere-anglais-08-phrasal-verbs',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 8,
    title: 'Phrasal Verbs',
    subtitle: 'Separable, inseparable and three-word phrasal verbs',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Understand how particles change a verb’s literal meaning',
      'Apply pronoun placement rules with separable phrasal verbs',
      'Master essential B1-B2 phrasal verbs for exams and essays'
    ],
    memo: ['With separable phrasal verbs, a noun object can go before or after the particle ("turn off the light" / "turn the light off"), but a pronoun MUST go in the middle ("turn it off", never "turn off it").'],
    sections: [
      {
        title: '1. Separable vs Inseparable Phrasal Verbs',
        paragraphs: ['A phrasal verb combines a verb with an adverbial particle or preposition, creating an idiomatic meaning (e.g., "give up" = stop trying, "put off" = postpone). Separable verbs allow the object between verb and particle, whereas inseparable verbs ("look after", "run into", "come across") always keep verb and particle together.'],
        table: {
          headers: ['Phrasal Verb', 'Type', 'Meaning', 'Example'],
          rows: [
            ['put off', 'Separable', 'postpone', 'They put the match off. / put it off'],
            ['bring up', 'Separable', 'raise (a child) / mention', 'She brought her cousins up in Louga.'],
            ['look after', 'Inseparable', 'take care of', 'He looks after his younger sister.'],
            ['come across', 'Inseparable', 'find by chance', 'I came across an old photo.'],
            ['put up with', '3-word (inseparable)', 'tolerate', 'We can’t put up with the noise.']
          ]
        }
      },
      {
        title: '2. Essential Three-Word Phrasal Verbs',
        paragraphs: ['Three-word phrasal verbs (verb + adverb + preposition) are always inseparable: "look forward to" (+ V-ing!), "run out of" (have none left), "get on with" (have a good relationship), "catch up with" (reach the same level). Remember that "to" in "look forward to" is a preposition, so write "I look forward to seeing you."'],
        callouts: [{
          type: 'warning',
          title: 'Pronoun Position',
          body: 'Say "pick it up", "turn it down", "fill it in" — never "pick up it" or "turn down it".'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Replace the underlined noun with a pronoun: "Please turn down the radio."',
        solution: 'Please turn it down.'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right phrasal verb: "We have ___ sugar; could you buy a packet at the shop?" (run out of / put off)',
        solution: 'run out of.'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "The students are looking forward to ___ (visit) the museum next week."',
        solution: 'visiting (because "to" here is a preposition followed by a gerund).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence is grammatically correct?',
        options: [
          'Here is the form; please fill out it.',
          'Here is the form; please fill it out.',
          'Here is the form; please it fill out.',
          'Here is the form; please filling out it.'
        ],
        correctIndex: 1,
        explanation: 'A pronoun object must be placed between the verb and the particle in separable phrasal verbs.'
      },
      {
        title: 'Exercice',
        statement: 'What does "call off" mean in "They called off the strike"?',
        options: ['postpone', 'cancel', 'start', 'support'],
        correctIndex: 1,
        explanation: '"Call off" means cancel, whereas "put off" means postpone.'
      },
      {
        title: 'Exercice',
        statement: 'Choose the synonym of "tolerate":',
        options: ['give up', 'put up with', 'look down on', 'get away with'],
        correctIndex: 1,
        explanation: '"Put up with" means to tolerate or accept something unpleasant.'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "Who will ___ the children while you are in Dakar?"',
        options: ['look for', 'look after', 'look up', 'look into'],
        correctIndex: 1,
        explanation: '"Look after" means take care of.'
      }
    ],
    lexicon: [
      { term: 'Particle', definition: 'An adverb or preposition combined with a verb to form a phrasal verb (e.g., up, off, out).' },
      { term: 'Idiomatic meaning', definition: 'A meaning that cannot be guessed directly from the individual words.' }
    ]
  },
  {
    id: '1ere-anglais-09-compound-nouns',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 9,
    title: 'Compound Nouns',
    subtitle: 'Formation, meaning order, hyphenation and plurals',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Form compound nouns from noun+noun, V-ing+noun, and adjective+noun patterns',
      'Place the modifying noun before the head noun in the singular',
      'Form plurals of compound nouns accurately'
    ],
    memo: ['In English compound nouns, the first noun acts like an adjective and stays singular ("a two-hour journey", "a shoe shop"). Only the final head noun normally takes the plural (-s).'],
    sections: [
      {
        title: '1. Word Order: Modifier + Head Noun',
        paragraphs: ['Unlike French ("un jus de mangue"), English reverses the order: modifier first, main noun second ("a mango juice"). Notice that the first noun is normally singular even when it represents multiple items: we say "a toothache" (not teethache) and "a bookshop" (not booksshop).'],
        table: {
          headers: ['Pattern', 'Examples', 'Note'],
          rows: [
            ['Noun + Noun', 'bus stop, solar panel, football pitch', 'First noun acts as modifier'],
            ['V-ing + Noun', 'swimming pool, driving licence', 'Indicates purpose of the noun'],
            ['Noun + V-ing', 'birdwatching, sightseeing, weight-lifting', 'Activity noun'],
            ['Number + Noun + Noun', 'a five-star hotel, a ten-page essay', 'No -s after the number when modifying']
          ]
        }
      },
      {
        title: '2. Plurals and Hyphenated Compounds',
        paragraphs: ['Usually, only the last word takes the plural: "post offices", "girlfriends", "traffic lights". However, when a compound has a noun + preposition + noun, the main noun takes the plural: "mothers-in-law", "passers-by", "editors-in-chief".'],
        callouts: [{
          type: 'tip',
          title: 'Exam Trap: Number + Singular Noun',
          body: 'Write "a three-week holiday" and "a 50-year-old building" (singular!), never "three-weeks" or "50-years-old" before a noun.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Translate into a compound noun: "une salle de classe" and "une bouteille d’eau".',
        solution: 'a classroom / a water bottle.'
      },
      {
        title: 'Exercice',
        statement: 'Correct the error: "We stayed at a four-stars hotel near Saly."',
        solution: 'We stayed at a four-star hotel near Saly.'
      },
      {
        title: 'Exercice',
        statement: 'Give the plural of "brother-in-law" and "passer-by".',
        solution: 'brothers-in-law / passers-by.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which phrase is grammatically correct?',
        options: [
          'a two-hours exam',
          'a two-hour exam',
          'an exam of two hours-long',
          'a twos-hour exam'
        ],
        correctIndex: 1,
        explanation: 'Compound modifiers before a noun stay singular: "two-hour".'
      },
      {
        title: 'Exercice',
        statement: 'What is "a waiting room"?',
        options: [
          'A room that is waiting',
          'A room for waiting in',
          'A room built by waiters',
          'A room with no chairs'
        ],
        correctIndex: 1,
        explanation: 'V-ing + noun indicates the purpose for which the noun is used.'
      },
      {
        title: 'Exercice',
        statement: 'Select the correct plural:',
        options: [
          'mother-in-laws',
          'mothers-in-law',
          'mothers-in-laws',
          'mother-ins-law'
        ],
        correctIndex: 1,
        explanation: 'The head noun "mother" receives the plural -s.'
      },
      {
        title: 'Exercice',
        statement: 'Which order means "a shop that sells shoes"?',
        options: ['a shop shoe', 'a shoes shop', 'a shoe shop', 'a shop of shoes'],
        correctIndex: 2,
        explanation: 'Modifier comes first in the singular: "shoe shop".'
      }
    ],
    lexicon: [
      { term: 'Head noun', definition: 'The main noun in a compound that determines its core meaning and category.' },
      { term: 'Compound modifier', definition: 'Two or more words joined (often with a hyphen) before a noun.' }
    ]
  },
  {
    id: '1ere-anglais-10-relative-clauses',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 10,
    title: 'Relative Clauses',
    subtitle: 'Defining vs non-defining clauses and relative pronouns',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Choose accurately between who, whom, whose, which, that, where and when',
      'Distinguish defining from non-defining relative clauses using commas',
      'Know when the relative pronoun can be omitted'
    ],
    memo: ['Use "who/that" for people, "which/that" for things, "whose" for possession, and "where/when" for place/time. Non-defining clauses take commas and NEVER use "that".'],
    sections: [
      {
        title: '1. Relative Pronouns and Adverbs',
        paragraphs: ['Relative clauses add information about a noun (the antecedent). "Who" refers to people, "which" to things and animals, "that" to people or things (in defining clauses only), and "whose" replaces a possessive determiner ("the student whose essay won").'],
        table: {
          headers: ['Pronoun', 'Refers to', 'Example'],
          rows: [
            ['who / that', 'People', 'The scientist who discovered the vaccine...'],
            ['which / that', 'Things / animals', 'The solar lamp which/that we bought...'],
            ['whose', 'Possession (people/things)', 'The village whose well dried up...'],
            ['where / when', 'Place / Time', 'The town where I was born...'],
            ['what', 'No antecedent (= the thing which)', 'Tell me what you need.']
          ]
        }
      },
      {
        title: '2. Defining vs Non-Defining Relative Clauses',
        paragraphs: ['A defining clause is essential to identify the noun ("The book that I lent you is rare"). Here, when the pronoun is the object, it can be omitted ("The book I lent you is rare"). A non-defining clause gives extra, non-essential information separated by commas ("Cheikh Anta Diop, who was born in Thieytou, was a renowned historian"). You CANNOT use "that" or omit the pronoun in a non-defining clause.'],
        callouts: [{
          type: 'warning',
          title: 'Prepositions in Relative Clauses',
          body: 'Informal: "The friend (who) I spoke to." Formal: "The friend to whom I spoke." Never say "to who" or "about that".'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Join using a relative pronoun: "That is the teacher. Her daughter won the national debate."',
        solution: 'That is the teacher whose daughter won the national debate.'
      },
      {
        title: 'Exercice',
        statement: 'Fix the punctuation and pronoun: "Saint-Louis that used to be the capital of Senegal is famous for its jazz festival."',
        solution: 'Saint-Louis, which used to be the capital of Senegal, is famous for its jazz festival. (non-defining -> commas + which, not that).'
      },
      {
        title: 'Exercice',
        statement: 'Decide if "that" can be omitted: "The mango (that) I ate this morning was delicious."',
        solution: 'Yes, "that" is the object of "ate", so "The mango I ate this morning was delicious" is correct.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Complete: "Dakar, ___ is located on the Atlantic coast, has a lively port."',
        options: ['that', 'which', 'who', 'what'],
        correctIndex: 1,
        explanation: 'After a comma in a non-defining clause for a place/thing, only "which" is valid (never "that").'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right pronoun: "I don’t understand ___ you mean."',
        options: ['which', 'that', 'what', 'whose'],
        correctIndex: 2,
        explanation: '"What" means "the thing which" and does not need a preceding noun.'
      },
      {
        title: 'Exercice',
        statement: 'In which sentence can the relative pronoun NOT be omitted?',
        options: [
          'The film (that) we saw was inspiring.',
          'The woman (whom) I met works at the clinic.',
          'The boy who won the race is my cousin.',
          'The notebook (which) she lost was blue.'
        ],
        correctIndex: 2,
        explanation: '"Who" is the subject of "won", so it cannot be omitted.'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "This is the school ___ my father studied in the 1990s."',
        options: ['which', 'where', 'whose', 'whom'],
        correctIndex: 1,
        explanation: '"Where" replaces "in which" for a location where an action happens.'
      }
    ],
    lexicon: [
      { term: 'Antecedent', definition: 'The noun or noun phrase to which a relative pronoun refers.' },
      { term: 'Non-defining clause', definition: 'An extra-information relative clause set off by commas.' }
    ]
  }
];
