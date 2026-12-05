export const LESSONS_1ERE_ANGLAIS_PART2 = [
  {
    id: '1ere-anglais-11-comparatives-superlatives',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 11,
    title: 'Comparatives, Superlatives and Degree',
    subtitle: 'Comparing qualities, double comparatives and too / enough',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Form comparatives and superlatives of short, long and irregular adjectives',
      'Use parallel comparatives (the more..., the more...) and gradual increase',
      'Distinguish too, enough, so...that and such...that'
    ],
    memo: ['Short adjectives take -er / -est; long adjectives take more / the most. Use "the + comparative, the + comparative" for proportional cause and effect.'],
    sections: [
      {
        title: '1. Regular, Irregular and Parallel Comparatives',
        paragraphs: ['One-syllable adjectives and two-syllable adjectives ending in -y form comparatives with -er and superlatives with -est ("fast -> faster -> the fastest"; "happy -> happier -> the happiest"). Longer adjectives use "more / the most" ("more efficient", "the most important"). Irregular forms: good/better/best, bad/worse/worst, far/farther(further)/farthest(furthest).'],
        table: {
          headers: ['Structure', 'Meaning', 'Example'],
          rows: [
            ['as + adj + as', 'Equality', 'Thiès is as busy as Mbour.'],
            ['less + adj + than', 'Inferiority', 'This exercise is less difficult than the first.'],
            ['comparative + and + comparative', 'Gradual change', 'The climate is getting hotter and hotter.'],
            ['the + comp..., the + comp...', 'Proportional link', 'The more you read, the better you write.']
          ]
        }
      },
      {
        title: '2. Too, Enough, So and Such',
        paragraphs: ['"Too + adj/adv" indicates excess (negative): "The box is too heavy to lift." "Adj/adv + enough" indicates sufficiency ("tall enough"), whereas "enough + noun" precedes nouns ("enough time"). Use "so + adj/adv + that" vs "such + (a/an) + adj + noun + that": "It was such a hot day that we stayed indoors."'],
        callouts: [{
          type: 'warning',
          title: 'Word Order with Enough',
          body: 'Place "enough" AFTER adjectives ("good enough") and BEFORE nouns ("enough money").'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Complete with a parallel comparative: "(Fast) we finish the survey, (early) we can leave."',
        solution: 'The faster we finish the survey, the earlier we can leave.'
      },
      {
        title: 'Exercice',
        statement: 'Rewrite using "such...that": "The speech was so inspiring that everyone applauded."',
        solution: 'It was such an inspiring speech that everyone applauded.'
      },
      {
        title: 'Exercice',
        statement: 'Correct the word order: "He doesn’t have courage enough to speak in public."',
        solution: 'He doesn’t have enough courage to speak in public.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence is grammatically correct?',
        options: [
          'This road is more narrow than the highway.',
          'The climate is becoming more and more warm.',
          'The more you practice, the more confident you feel.',
          'She is the most tall girl in the class.'
        ],
        correctIndex: 2,
        explanation: '"The + comparative..., the + comparative..." expresses proportional progression accurately.'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "She isn’t ___ to drive a car yet."',
        options: ['enough old', 'old enough', 'too old', 'so old'],
        correctIndex: 1,
        explanation: '"Enough" always follows the adjective it modifies.'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right word: "There were ___ many people at the concert that we couldn’t see the stage."',
        options: ['such', 'too', 'so', 'very'],
        correctIndex: 2,
        explanation: 'Before "many/much/few/little + noun", English uses "so...that", not "such".'
      },
      {
        title: 'Exercice',
        statement: 'What is the comparative of "far" when meaning "additional" (e.g., information)?',
        options: ['farer', 'further', 'more far', 'farthest'],
        correctIndex: 1,
        explanation: '"Further" is used for metaphorical distance or "additional" ("further details").'
      }
    ],
    lexicon: [
      { term: 'Double comparative', definition: 'Repeating a comparative (e.g., better and better) to show continuous change.' },
      { term: 'Proportional comparative', definition: 'Structure "the + comp..., the + comp..." showing two things changing together.' }
    ]
  },
  {
    id: '1ere-anglais-12-adverbs',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 12,
    title: 'Adverbs: Formation and Position',
    subtitle: 'Manner, frequency, degree and sentence adverbs',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Form adverbs from adjectives and recognize irregular adverbs (fast, hard, well)',
      'Place frequency and manner adverbs in the right sentence slot',
      'Distinguish hard/hardly and late/lately'
    ],
    memo: ['Frequency adverbs (always, often, never) go BEFORE the main verb ("She always arrives early") but AFTER "be" ("He is always polite") and after the first auxiliary ("They have never seen snow").'],
    sections: [
      {
        title: '1. Formation and Tricky Pairs',
        paragraphs: ['Most adverbs of manner add -ly to the adjective (careful -> carefully, easy -> easily). However, "good" becomes "well", and fast, hard, early, late keep the same form as adverbs. Beware of pairs where -ly changes the meaning completely: "hard" (with effort) vs "hardly" (almost not); "late" (after time) vs "lately" (recently).'],
        table: {
          headers: ['Word', 'Adverb Meaning', 'Example'],
          rows: [
            ['hard', 'with great effort', 'She works hard every day.'],
            ['hardly', 'almost not / scarcely', 'I could hardly hear the speaker.'],
            ['late', 'not on time', 'The bus arrived late.'],
            ['lately', 'recently', 'Have you seen Issa lately?']
          ]
        }
      },
      {
        title: '2. Word Order of Adverbs',
        paragraphs: ['Never place an adverb of manner between a verb and its direct object: say "He speaks English fluently", NOT "He speaks fluently English". When several adverbs appear at the end of a clause, follow the Manner -> Place -> Time order: "They performed brilliantly (M) at the festival (P) yesterday (T)."'],
        callouts: [{
          type: 'warning',
          title: 'Adjectives ending in -ly',
          body: 'Words like friendly, lovely, silly, lonely are adjectives, not adverbs! To use them as adverbs, say "in a friendly way".'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Place "never" correctly: "Aminata has been to Tambacounda."',
        solution: 'Aminata has never been to Tambacounda.'
      },
      {
        title: 'Exercice',
        statement: 'Choose between "hard" and "hardly": "There was so much dust that we could ___ see the road."',
        solution: 'hardly.'
      },
      {
        title: 'Exercice',
        statement: 'Correct the word order: "She plays very well the kora."',
        solution: 'She plays the kora very well.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence has correct word order?',
        options: [
          'He reads carefully the instructions.',
          'He always is ready on time.',
          'We usually have lunch at 1 p.m.',
          'She speaks very well Wolof.'
        ],
        correctIndex: 2,
        explanation: 'Frequency adverbs ("usually") precede main verbs ("have") and never split verb + direct object.'
      },
      {
        title: 'Exercice',
        statement: 'What does "I have hardly any money left" mean?',
        options: [
          'I worked hard for my money.',
          'I have almost no money left.',
          'I have plenty of money left.',
          'I lost my wallet yesterday.'
        ],
        correctIndex: 1,
        explanation: '"Hardly any" means almost none.'
      },
      {
        title: 'Exercice',
        statement: 'Which word is an adjective, NOT an adverb?',
        options: ['quickly', 'well', 'friendly', 'often'],
        correctIndex: 2,
        explanation: '"Friendly" ends in -ly but is an adjective (a friendly person).'
      },
      {
        title: 'Exercice',
        statement: 'Arrange the adverbs (Manner - Place - Time): "She sang ___."',
        options: [
          'last night at the theatre beautifully',
          'beautifully at the theatre last night',
          'at the theatre beautifully last night',
          'last night beautifully at the theatre'
        ],
        correctIndex: 1,
        explanation: 'Standard end-position order is Manner -> Place -> Time.'
      }
    ],
    lexicon: [
      { term: 'Manner adverb', definition: 'An adverb explaining how an action is performed (e.g., quietly, well).' },
      { term: 'Mid-position', definition: 'The slot before the main verb or after the first auxiliary / "be".' }
    ]
  },
  {
    id: '1ere-anglais-13-questions-tags',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 13,
    title: 'Question Formation and Question Tags',
    subtitle: 'Subject/object questions, indirect questions and tags',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguish subject questions from object questions',
      'Form indirect questions without subject-auxiliary inversion',
      'Use question tags accurately, including special cases (Let’s, I’m, nobody)'
    ],
    memo: ['Object questions use auxiliary + subject + verb ("Who did you call?"), while subject questions keep normal word order without do/did ("Who called you?"). Question tags reverse polarity: positive statement -> negative tag.'],
    sections: [
      {
        title: '1. Subject Questions vs Object Questions',
        paragraphs: ['When who, what, or which asks about the object, invert with do/did/auxiliary: "What did Moussa buy?" When the question word IS the subject, do NOT add do/did: "Who wrote Une si longue lettre?" -> "Mariama Bâ wrote it."'],
        table: {
          headers: ['Statement', 'Question Tag', 'Rule'],
          rows: [
            ['You live in Rufisque,', 'don’t you?', 'Positive -> negative auxiliary'],
            ['She hasn’t arrived,', 'has she?', 'Negative -> positive auxiliary'],
            ['I’m late,', 'aren’t I?', 'Special tag for "I am"'],
            ['Let’s start now,', 'shall we?', 'Special tag for "Let’s"'],
            ['Nobody called,', 'did they?', 'Negative word -> positive tag + they']
          ]
        }
      },
      {
        title: '2. Indirect Questions',
        paragraphs: ['Polite questions starting with "Could you tell me...", "Do you know...", or "I wonder..." use statement word order (subject before verb, no do/did): "Could you tell me where the library is?" (NOT "where is the library?").'],
        callouts: [{
          type: 'tip',
          title: 'Prepositions in Wh-Questions',
          body: 'Keep short prepositions at the end of natural questions: "Who are you waiting for?" / "What is this tool used for?"'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Write a subject question for the underlined words: "__Cheikh Anta Diop__ wrote Nations Nègres et Culture."',
        solution: 'Who wrote Nations Nègres et Culture?'
      },
      {
        title: 'Exercice',
        statement: 'Add the question tag: "Everyone enjoyed the concert, ___?"',
        solution: 'didn’t they?'
      },
      {
        title: 'Exercice',
        statement: 'Make this question polite/indirect: "When does the ferry leave?" -> "Could you tell me ___?"',
        solution: 'Could you tell me when the ferry leaves?'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which is a correct indirect question?',
        options: [
          'Do you know what time does the exam start?',
          'Do you know what time the exam starts?',
          'Do you know when starts the exam?',
          'Do you know what time is starting the exam?'
        ],
        correctIndex: 1,
        explanation: 'Indirect questions keep subject-before-verb order without "do/does".'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right tag: "Nothing can stop us, ___?"',
        options: ['can’t it', 'can it', 'does it', 'isn’t it'],
        correctIndex: 1,
        explanation: '"Nothing" is negative in meaning, so it takes a positive tag ("can it?").'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right subject question:',
        options: [
          'What did cause the blackout?',
          'What caused the blackout?',
          'What was caused the blackout?',
          'Did what cause the blackout?'
        ],
        correctIndex: 1,
        explanation: 'No "did" is used when "What" is the subject of the verb.'
      },
      {
        title: 'Exercice',
        statement: 'Add the tag: "Open the window, ___?"',
        options: ['aren’t you', 'will you', 'don’t you', 'shall we'],
        correctIndex: 1,
        explanation: 'Imperative requests usually take "will you?" (or "would you?").'
      }
    ],
    lexicon: [
      { term: 'Polarity', definition: 'Whether a clause is positive (affirmative) or negative.' },
      { term: 'Indirect question', definition: 'A question embedded inside a polite introductory phrase using statement order.' }
    ]
  },
  {
    id: '1ere-anglais-14-negative-inversion',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 14,
    title: 'Negative Inversion for Emphasis',
    subtitle: 'Never, seldom, not only...but also, hardly and no sooner',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Invert subject and auxiliary after fronted negative or restrictive adverbials',
      'Use "no sooner...than" and "hardly/scarcely...when" correctly',
      'Apply negative inversion to elevate formal essay writing'
    ],
    memo: ['When a negative or restrictive expression starts a sentence (Never, Seldom, Rarely, Not only, Only after, Little), invert auxiliary + subject + main verb, just like in a question.'],
    sections: [
      {
        title: '1. Structure of Negative Inversion',
        paragraphs: ['Fronting a negative adverbial adds dramatic emphasis in formal speeches and essays. If the verb has no auxiliary (Present/Past Simple), insert do, does, or did: "Never have I seen such determination." / "Seldom does she complain." / "Little did they know that help was already on the way."'],
        table: {
          headers: ['Negative Fronting', 'Inverted Structure', 'Example'],
          rows: [
            ['Never / Rarely / Seldom', 'Aux + S + V', 'Rarely have we witnessed such solidarity.'],
            ['Not only ... but also', 'Aux + S + V', 'Not only did he win, but he also broke the record.'],
            ['No sooner ... than', 'had + S + V-pp ... than', 'No sooner had we sat down than the bell rang.'],
            ['Hardly / Scarcely ... when', 'had + S + V-pp ... when', 'Hardly had she arrived when it started raining.'],
            ['Under no circumstances', 'Aux + S + V', 'Under no circumstances must you leave the lab.']
          ]
        }
      },
      {
        title: '2. "Only After / Only When / Only By"',
        paragraphs: ['With expressions like "Only after", "Only when", or "Not until", the inversion takes place in the MAIN clause, NOT inside the time clause itself: "Only after the results were announced did everyone celebrate."'],
        callouts: [{
          type: 'warning',
          title: 'Pairing Conjunctions',
          body: 'Always pair "No sooner" with "than" (comparative!) and "Hardly / Scarcely" with "when". Never mix them.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Rewrite starting with "Never": "I have never tasted such sweet mangoes."',
        solution: 'Never have I tasted such sweet mangoes.'
      },
      {
        title: 'Exercice',
        statement: 'Rewrite starting with "Not only": "She speaks French and she also writes poetry in English."',
        solution: 'Not only does she speak French, but she also writes poetry in English.'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "No sooner had the plane landed ___ the passengers applauded."',
        solution: 'than.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence is correctly inverted?',
        options: [
          'Seldom I have met a kinder person.',
          'Seldom have I met a kinder person.',
          'Seldom did I met a kinder person.',
          'Seldom I met a kinder person.'
        ],
        correctIndex: 1,
        explanation: 'After fronted "Seldom", invert auxiliary ("have") before subject ("I").'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "Hardly had the match begun ___ it started pouring."',
        options: ['than', 'when', 'that', 'as'],
        correctIndex: 1,
        explanation: '"Hardly" pairs with "when" (whereas "no sooner" pairs with "than").'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right inversion with "Only when":',
        options: [
          'Only when did the sun rise we saw the island.',
          'Only when the sun rose did we see the island.',
          'Only when the sun rose we saw the island.',
          'Only when did the sun rise did we see the island.'
        ],
        correctIndex: 1,
        explanation: 'Inversion occurs in the main clause ("did we see"), not in the "when" clause.'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "Under no circumstances ___ open this door."',
        options: ['you should', 'should you', 'you must', 'do you should'],
        correctIndex: 1,
        explanation: 'Invert modal "should" and subject "you" after "Under no circumstances".'
      }
    ],
    lexicon: [
      { term: 'Fronting', definition: 'Moving a word or phrase to the very beginning of a sentence for emphasis.' },
      { term: 'Restrictive adverbial', definition: 'Words like seldom, rarely, hardly, or only that limit or negate a statement.' }
    ]
  },
  {
    id: '1ere-anglais-15-subordinating-conjunctions',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 15,
    title: 'Subordinating Conjunctions',
    subtitle: 'Condition, concession and cause-effect linkers',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Use unless, provided that and as long as for conditions',
      'Contrast clauses (although, even though) with prepositional phrases (despite, in spite of)',
      'Distinguish because / since / as from because of / due to'
    ],
    memo: ['Conjunctions (although, because, unless) are followed by a CLAUSE (subject + verb). Prepositions (despite, in spite of, because of, due to) are followed by a NOUN or -ing form.'],
    sections: [
      {
        title: '1. Conditional Linkers: Unless and Provided That',
        paragraphs: ['"Unless" means "if...not": "You won’t pass unless you work regularly" (= if you don’t work). Never put a negative verb right after "unless". "Provided (that)" and "as long as" mean "on condition that": "You can borrow my notes provided you return them by Monday."'],
        table: {
          headers: ['Relation', 'Conjunction (+ S + V)', 'Preposition (+ Noun / V-ing)'],
          rows: [
            ['Concession', 'although / even though / though', 'despite / in spite of'],
            ['Cause', 'because / since / as', 'because of / due to / owing to'],
            ['Condition', 'if / unless / provided that / as long as', 'in case of (+ noun)']
          ]
        }
      },
      {
        title: '2. Concession and Cause Traps',
        paragraphs: ['Never write "Despite of" or "Although of". Say "Despite the heat, they continued" or "In spite of the heat, they continued." Similarly, "Because it rained" takes a clause, while "Because of the rain" takes a noun phrase.'],
        callouts: [{
          type: 'tip',
          title: 'In case vs If',
          body: '"Take an umbrella in case it rains" = take precautions beforehand. "Open your umbrella if it rains" = act only when it happens.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Rewrite using "unless": "If you don’t water the seedlings, they will dry out."',
        solution: 'Unless you water the seedlings, they will dry out.'
      },
      {
        title: 'Exercice',
        statement: 'Rewrite using "Despite": "Although the journey was long, nobody complained."',
        solution: 'Despite the long journey (or Despite the journey being long), nobody complained.'
      },
      {
        title: 'Exercice',
        statement: 'Choose "because" or "because of": "The flight was delayed ___ thick fog."',
        solution: 'because of (followed by a noun phrase).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence is grammatically correct?',
        options: [
          'Despite of his injury, he finished the marathon.',
          'Although his injury, he finished the marathon.',
          'In spite of his injury, he finished the marathon.',
          'Even though of his injury, he finished the marathon.'
        ],
        correctIndex: 2,
        explanation: '"In spite of" and "Despite" (without "of") take a noun phrase.'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "We won’t go out ___ the storm stops."',
        options: ['unless', 'if not', 'provided', 'in spite of'],
        correctIndex: 0,
        explanation: '"Unless the storm stops" = if the storm does not stop.'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right linker: "___ it was midnight, the street in Médina was still lively."',
        options: ['Despite', 'Because of', 'Although', 'Due to'],
        correctIndex: 2,
        explanation: 'A full clause ("it was midnight") requires a conjunction like "Although".'
      },
      {
        title: 'Exercice',
        statement: 'What does "You may use the lab as long as you wear goggles" mean?',
        options: [
          'Only if you wear goggles',
          'For a long time without goggles',
          'Even if you don’t wear goggles',
          'Because you wore goggles yesterday'
        ],
        correctIndex: 0,
        explanation: '"As long as" expresses a strict condition ("on condition that").'
      }
    ],
    lexicon: [
      { term: 'Concession', definition: 'Acknowledging an obstacle or contrasting fact (e.g., although, despite).' },
      { term: 'Clause', definition: 'A grammatical unit containing at least a subject and a conjugated verb.' }
    ]
  },
  {
    id: '1ere-anglais-16-prepositions',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 16,
    title: 'Prepositions of Time, Place and Dependent Prepositions',
    subtitle: 'Mastering at/in/on and verb/adjective prepositions',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Apply at, in and on accurately for time and space',
      'Use common verb + preposition and adjective + preposition pairs',
      'Avoid French interference on verbs without prepositions in English'
    ],
    memo: ['Use "at" for exact times and points, "on" for days, dates and surfaces, and "in" for months, years, seasons and enclosed spaces. Remember: verbs like "discuss", "enter", "marry", "obey" take NO preposition in English.'],
    sections: [
      {
        title: '1. At, On, In for Time and Place',
        paragraphs: ['In time expressions: "at 7:30, at noon, at night", "on Monday, on April 4th, on Independence Day", "in July, in 2026, in the morning". In space: "at the bus stop" (point), "on the wall / on the first floor" (surface), "in Dakar / in the classroom" (enclosed area or city/country).'],
        table: {
          headers: ['Category', 'Correct English Pair', 'Common Mistake to Avoid'],
          rows: [
            ['Adjectives', 'interested in, good at, proud of, afraid of', 'interested on, good in'],
            ['Adjectives', 'responsible for, keen on, similar to', 'responsible of, similar with'],
            ['Verbs', 'depend on, insist on, apologize for, succeed in', 'depend of, insist to'],
            ['No preposition!', 'discuss, enter, marry, obey, attend', 'discuss about, enter in, marry with']
          ]
        }
      },
      {
        title: '2. For vs During vs While',
        paragraphs: ['"For" answers "how long?" + duration ("for three weeks"). "During" answers "when?" + noun ("during the holidays"). "While" is a conjunction + clause ("while we were travelling").'],
        callouts: [{
          type: 'warning',
          title: 'Arrive IN vs Arrive AT',
          body: 'Use "arrive in" for cities and countries ("arrive in Kaolack") and "arrive at" for buildings, stations, or airports ("arrive at Blaise Diagne Airport"). Never say "arrive to".'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Fill in at, on, or in: "The conference begins ___ Monday morning ___ 9 a.m. ___ October."',
        solution: 'on Monday morning / at 9 a.m. / in October.'
      },
      {
        title: 'Exercice',
        statement: 'Correct the preposition errors: "We discussed about the project and arrived to Dakar at night."',
        solution: 'We discussed the project and arrived in Dakar at night.'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right preposition: "Fatou is very good ___ mathematics and proud ___ her progress."',
        solution: 'good at / proud of.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence is correct?',
        options: [
          'The outcome depends of our effort.',
          'The outcome depends on our effort.',
          'The outcome depends from our effort.',
          'The outcome depends in our effort.'
        ],
        correctIndex: 1,
        explanation: '"Depend" is always followed by "on" (or "upon").'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "She apologised ___ arriving late ___ the meeting."',
        options: ['for / to', 'of / at', 'for / at', 'about / in'],
        correctIndex: 2,
        explanation: 'We say "apologise for + V-ing" and "arrive at a meeting".'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right word: "It rained heavily ___ the night."',
        options: ['while', 'during', 'for', 'since'],
        correctIndex: 1,
        explanation: '"During" precedes a noun ("the night") to say when something happened.'
      },
      {
        title: 'Exercice',
        statement: 'Which verb takes NO preposition before its direct object?',
        options: ['listen', 'wait', 'discuss', 'belong'],
        correctIndex: 2,
        explanation: '"Discuss" is transitive without a preposition ("discuss a topic").'
      }
    ],
    lexicon: [
      { term: 'Dependent preposition', definition: 'A specific preposition required by a given verb, adjective, or noun.' },
      { term: 'Transitive verb', definition: 'A verb that takes a direct object without an intervening preposition.' }
    ]
  },
  {
    id: '1ere-anglais-17-reported-speech',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 17,
    title: 'Reported Speech',
    subtitle: 'Statements, questions, commands and reporting verbs',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Apply tense backshift, pronoun changes and time/place shifts',
      'Report yes/no and wh- questions without inversion',
      'Report orders and advice using ask/tell/advise + object + to-infinitive'
    ],
    memo: ['When the reporting verb is in the past ("She said..."), shift tenses one step back, adapt pronouns and time markers (today -> that day), and keep statement word order in reported questions.'],
    sections: [
      {
        title: '1. Tense Backshift and Time/Place Shifts',
        paragraphs: ['In reported statements, "said (that)" has no personal object, while "told + person (that)" requires one. When reporting in the past: Present Simple -> Past Simple; Present Continuous -> Past Continuous; Past Simple / Present Perfect -> Past Perfect; will -> would; can -> could; must -> had to.'],
        table: {
          headers: ['Direct Speech', 'Reported Speech'],
          rows: [
            ['now / today', 'then / that day'],
            ['yesterday', 'the day before / the previous day'],
            ['tomorrow', 'the next day / the following day'],
            ['this / here', 'that / there']
          ]
        }
      },
      {
        title: '2. Reported Questions and Commands',
        paragraphs: ['Report Yes/No questions with "asked + if/whether" and Wh- questions with the same question word, always using SUBJECT + VERB order: "Where do you live?" -> "He asked me where I lived." For commands and requests, use "told/asked/ordered + object + (not) to + V": "Don’t touch the wires!" -> "The technician warned us not to touch the wires."'],
        callouts: [{
          type: 'tip',
          title: 'Reporting Verbs with Patterns',
          body: 'suggest + V-ing ("He suggested leaving early"); promise/refuse + to V ("She promised to help"); warn/advise + object + to V.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Report: "I will finish the report tomorrow," said Oumar.',
        solution: 'Oumar said (that) he would finish the report the next day / the following day.'
      },
      {
        title: 'Exercice',
        statement: 'Report the question: "Did you see the eclipse yesterday?" Awa asked me.',
        solution: 'Awa asked me if/whether I had seen the eclipse the day before.'
      },
      {
        title: 'Exercice',
        statement: 'Report the command: "Please sit down and open your books," the teacher told us.',
        solution: 'The teacher asked/told us to sit down and open our books.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Report: "Where are you going?" she asked him.',
        options: [
          'She asked him where was he going.',
          'She asked him where he was going.',
          'She asked him where is he going.',
          'She told him where he was going.'
        ],
        correctIndex: 1,
        explanation: 'Reported questions use subject-before-verb order and backshift "are" to "was".'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right reporting verb: "She ___ me that the bus had left."',
        options: ['said', 'told', 'spoke', 'explained'],
        correctIndex: 1,
        explanation: '"Told" takes a direct personal object ("me"), whereas "said" needs "to me".'
      },
      {
        title: 'Exercice',
        statement: 'Report: "Don’t forget your ID card!" my father reminded me.',
        options: [
          'My father reminded me to not forget my ID card.',
          'My father reminded me not to forget my ID card.',
          'My father reminded me didn’t forget my ID card.',
          'My father reminded that I don’t forget my ID card.'
        ],
        correctIndex: 1,
        explanation: 'Negative infinitives place "not" before "to": "not to forget".'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "He suggested ___ by train instead of flying."',
        options: ['to travel', 'travelling', 'us to travel', 'travel'],
        correctIndex: 1,
        explanation: '"Suggest" is followed by a gerund (-ing) or "that + subject + (should) V", never "object + to V".'
      }
    ],
    lexicon: [
      { term: 'Backshift', definition: 'Moving a verb tense one step further into the past in reported speech.' },
      { term: 'Reporting verb', definition: 'A verb introducing indirect speech, such as say, tell, ask, advise, suggest.' }
    ]
  },
  {
    id: '1ere-anglais-18-preference-regret',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 18,
    title: 'Expressing Preference and Regret',
    subtitle: 'Prefer, would rather, had better and regret + -ing / to',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Compare things and actions using prefer and would rather',
      'Give urgent advice using had better (not)',
      'Contrast regret + V-ing (past) with regret + to-infinitive (bad news)'
    ],
    memo: ['Use "prefer + V-ing + to + V-ing" for general preference, "would rather + bare V + than + bare V" for specific preference, and "had better (not) + bare V" for urgent advice.'],
    sections: [
      {
        title: '1. Prefer vs Would Rather',
        paragraphs: ['For general preferences, use "prefer + noun/V-ing + to + noun/V-ing": "I prefer tea to coffee" / "She prefers reading to watching TV." With "would prefer", use "to-infinitive + rather than + bare infinitive": "I’d prefer to stay rather than go out." With "would rather", always use a bare infinitive: "I’d rather walk than wait for a taxi."'],
        table: {
          headers: ['Expression', 'Pattern', 'Example'],
          rows: [
            ['prefer', 'prefer A to B / prefer V-ing to V-ing', 'I prefer studying in the morning to staying up late.'],
            ['would rather', 'would rather V than V', 'He’d rather revise now than panic later.'],
            ['had better', 'had better (not) + V', 'You’d better hurry, or you’ll miss the bus.'],
            ['regret + V-ing', 'Past action one wishes undone', 'I regret leaving the meeting so early.'],
            ['regret + to V', 'Polite announcement of bad news', 'We regret to inform you that the flight is delayed.']
          ]
        }
      },
      {
        title: '2. Had Better for Urgent Warnings',
        paragraphs: ['"Had better" (contracted "’d better") refers to the present or future, NOT the past! Its negative is "had better not + V": "You’d better not forget your passport."'],
        callouts: [{
          type: 'warning',
          title: 'Prefer A TO B, not THAN B',
          body: 'With "prefer + noun/V-ing", always use "to" ("I prefer mango juice to soda"), never "than".'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Complete: "I prefer ___ (listen) to podcasts ___ (scroll) on social media."',
        solution: 'listening ... to scrolling.'
      },
      {
        title: 'Exercice',
        statement: 'Rewrite using "had better": "It is urgent that you don’t touch that broken wire."',
        solution: 'You had better (You’d better) not touch that broken wire.'
      },
      {
        title: 'Exercice',
        statement: 'Choose the right form: "I deeply regret ___ (not/apply) for that internship last summer."',
        solution: 'not applying (or not having applied) — past regret takes V-ing.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence is grammatically correct?',
        options: [
          'I prefer cycling than driving.',
          'I’d rather to stay at home tonight.',
          'I prefer cycling to driving.',
          'You’d better don’t be late.'
        ],
        correctIndex: 2,
        explanation: '"Prefer + V-ing + to + V-ing" is the standard pattern for comparing two activities.'
      },
      {
        title: 'Exercice',
        statement: 'What does "We regret to announce that the concert is cancelled" express?',
        options: [
          'A past mistake made by the organizers',
          'A polite way to deliver bad news now',
          'A preference for another concert',
          'An unreal past wish'
        ],
        correctIndex: 1,
        explanation: '"Regret + to-infinitive" is used formally to announce unpleasant news (to inform, to announce, to say).'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "She’d rather ___ by train than ___."',
        options: ['travel / fly', 'to travel / to fly', 'travelling / flying', 'travel / flying'],
        correctIndex: 0,
        explanation: '"Would rather" takes bare infinitives on both sides of "than".'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "Look at those dark clouds! We ___ take a raincoat."',
        options: ['prefer', 'would rather', 'had better', 'regret'],
        correctIndex: 2,
        explanation: '"Had better" gives strong practical advice for an immediate situation.'
      }
    ],
    lexicon: [
      { term: 'Gerund', definition: 'The -ing form of a verb functioning as a noun (e.g., swimming, reading).' },
      { term: 'Urgent advice', definition: 'A warning about a specific immediate consequence if an action is not taken.' }
    ]
  },
  {
    id: '1ere-anglais-19-comparing-contrast',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 19,
    title: 'Comparing, Similarity and Difference',
    subtitle: 'Like, unlike, whereas, while, similarly and on the contrary',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Distinguish "like" (similarity) from "as" (role/function)',
      'Contrast ideas using whereas, while, unlike and on the other hand',
      'Use "on the contrary" accurately only after a negative idea'
    ],
    memo: ['Use "like + noun" for similarity ("Like Dakar, Lagos is a coastal city") and "as + noun" for a job or function ("She works as a nurse"). Contrast two facts with "whereas/while", and use "on the contrary" only to deny a previous statement.'],
    sections: [
      {
        title: '1. Similarity: Like, As, Similarly, Both...and',
        paragraphs: ['"Like" is a preposition meaning "similar to", while "as" introduces a role or a clause ("Do as I say", "He works as an engineer"). To link two parallel subjects positively, use "both ... and" or "neither ... nor" (with a positive verb!).'],
        table: {
          headers: ['Function', 'Expressions', 'Example'],
          rows: [
            ['Similarity', 'like, similarly, likewise, in the same way', 'Like my brother, I enjoy history.'],
            ['Role / Function', 'as + job/role', 'She volunteered as a translator.'],
            ['Direct Contrast', 'whereas, while, unlike, on the other hand', 'Unlike rice, millet needs very little water.'],
            ['Contradiction', 'on the contrary', 'It wasn’t boring; on the contrary, it was thrilling.']
          ]
        }
      },
      {
        title: '2. On the Other Hand vs On the Contrary',
        paragraphs: ['Francophone learners often confuse these two linkers. "On the other hand" balances two different aspects of a topic ("Solar energy is clean; on the other hand, installation costs are high"). "On the contrary" strongly contradicts a negative claim ("He is not lazy; on the contrary, he works twelve hours a day").'],
        callouts: [{
          type: 'tip',
          title: 'Neither...nor Agreement',
          body: '"Neither Moussa nor Ali was absent" (never "wasn’t" — avoid double negatives with neither).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Choose "like" or "as": "___ a student representative, Fatou attended the board meeting, and she spoke ___ a true leader."',
        solution: 'As a student representative (role) / like a true leader (similarity).'
      },
      {
        title: 'Exercice',
        statement: 'Choose "on the other hand" or "on the contrary": "The exam was not difficult; ___, most students finished early."',
        solution: 'on the contrary.'
      },
      {
        title: 'Exercice',
        statement: 'Combine with "whereas": "Northern regions are semi-arid. Casamance receives abundant rainfall."',
        solution: 'Northern regions are semi-arid, whereas Casamance receives abundant rainfall.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence uses "as" correctly for a profession?',
        options: [
          'He works like a pharmacist in Saint-Louis.',
          'He works as a pharmacist in Saint-Louis.',
          'He works such as a pharmacist in Saint-Louis.',
          'He works alike a pharmacist in Saint-Louis.'
        ],
        correctIndex: 1,
        explanation: '"Work as + profession" expresses someone’s actual job.'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "___ my sister, who loves maths, I prefer literature."',
        options: ['Unlike', 'Whereas', 'On the contrary', 'Similarly'],
        correctIndex: 0,
        explanation: '"Unlike" is a preposition placed before a noun phrase to mark contrast.'
      },
      {
        title: 'Exercice',
        statement: 'Which sentence is grammatically correct?',
        options: [
          'Neither Amadou nor Awa didn’t come.',
          'Neither Amadou nor Awa came.',
          'Neither Amadou or Awa came.',
          'Both Amadou nor Awa came.'
        ],
        correctIndex: 1,
        explanation: '"Neither...nor" already carries negative meaning and takes an affirmative verb.'
      },
      {
        title: 'Exercice',
        statement: 'When do we use "on the other hand"?',
        options: [
          'To present a contrasting point or disadvantage',
          'To introduce an example',
          'To express a cause',
          'To give an order'
        ],
        correctIndex: 0,
        explanation: '"On the other hand" balances two contrasting aspects of a topic.'
      }
    ],
    lexicon: [
      { term: 'Contrast linker', definition: 'A word or phrase highlighting differences between two ideas (whereas, unlike).' },
      { term: 'Double negative', definition: 'Using two negative markers in one clause (incorrect in standard English).' }
    ]
  },
  {
    id: '1ere-anglais-20-necessity-obligation-capacity',
    classId: 'premiere',
    subjectId: 'anglais',
    chapterNumber: 20,
    title: 'Necessity, Obligation, Capacity and Possibility',
    subtitle: 'Must vs have to, don’t have to vs mustn’t, and be able to',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Contrast internal obligation (must) with external obligation (have to)',
      'Distinguish prohibition (mustn’t) from absence of obligation (don’t have to)',
      'Use could, was/were able to and managed to for past ability'
    ],
    memo: ['"Mustn’t" means prohibition (interdiction), whereas "don’t have to / needn’t" means lack of obligation (pas obligé). For a single past achievement, use "was/were able to" or "managed to", NOT "could".'],
    sections: [
      {
        title: '1. Obligation, Prohibition and No Obligation',
        paragraphs: ['"Must" often expresses a personal or urgent obligation ("I must call my grandmother"), while "have to" expresses a rule or external requirement ("Students have to wear a lab coat"). In the past, both become "had to". In the negative, their meanings split completely: "You mustn’t park here" (forbidden) vs "You don’t have to pay today" (free / optional).'],
        table: {
          headers: ['Function', 'Present', 'Past', 'Future'],
          rows: [
            ['Obligation', 'must / have to', 'had to', 'will have to'],
            ['Prohibition', 'mustn’t / can’t', 'wasn’t allowed to', 'won’t be allowed to'],
            ['No obligation', 'don’t have to / needn’t', 'didn’t have to', 'won’t have to'],
            ['General ability', 'can / am able to', 'could', 'will be able to'],
            ['Single past success', '—', 'was able to / managed to', '—']
          ]
        }
      },
      {
        title: '2. Could vs Was Able To / Managed To',
        paragraphs: ['Use "could" for a general skill in the past ("At age eight, he could swim across the river"). When referring to succeeding in a specific difficult event on one occasion, use "was/were able to" or "managed to": "The fire was huge, yet firefighters managed to save the building" (NOT "could save").'],
        callouts: [{
          type: 'note',
          title: 'Negative Past Ability',
          body: 'In the negative, "couldn’t" works for BOTH general and single past situations: "We couldn’t open the gate yesterday."'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Choose "mustn’t" or "don’t have to": "Entrance to the museum is free on Sundays, so you ___ buy a ticket."',
        solution: 'don’t have to.'
      },
      {
        title: 'Exercice',
        statement: 'Choose "could" or "managed to": "Although the test was tough, I ___ answer every question in time."',
        solution: 'managed to (or was able to — single specific past achievement).'
      },
      {
        title: 'Exercice',
        statement: 'Put into the future: "She can speak three languages" -> "Next year, she ___ speak four languages."',
        solution: 'will be able to.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Which sentence means "It is forbidden to use phones during the exam"?',
        options: [
          'You don’t have to use phones during the exam.',
          'You needn’t use phones during the exam.',
          'You mustn’t use phones during the exam.',
          'You haven’t to use phones during the exam.'
        ],
        correctIndex: 2,
        explanation: '"Mustn’t" expresses prohibition, whereas "don’t have to" means optional.'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "Yesterday, the boat engine broke down, but the crew ___ reach the shore safely."',
        options: ['could', 'was able to', 'can', 'had to'],
        correctIndex: 1,
        explanation: 'For a single past success in a difficult situation, use "was/were able to" or "managed to".'
      },
      {
        title: 'Exercice',
        statement: 'What is the past tense of "I must leave early"?',
        options: ['I musted leave early.', 'I had to leave early.', 'I was musting leave early.', 'I could leave early.'],
        correctIndex: 1,
        explanation: '"Must" has no past form for obligation; use "had to".'
      },
      {
        title: 'Exercice',
        statement: 'Complete: "I’m sorry, I ___ attend tomorrow’s rehearsal."',
        options: ['won’t can', 'won’t be able to', 'don’t can', 'mustn’t can'],
        correctIndex: 1,
        explanation: 'Future ability/possibility uses "will / won’t be able to".'
      }
    ],
    lexicon: [
      { term: 'Prohibition', definition: 'A strict rule stating that an action is not allowed (mustn’t, cannot).' },
      { term: 'Specific achievement', definition: 'Succeeding in doing something difficult on one particular occasion.' }
    ]
  }
];
