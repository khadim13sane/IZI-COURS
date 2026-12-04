export const LESSONS_3EME_ANGLAIS_PART2 = [
  {
    id: '3eme-ang-11-comparatives-superlatives',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Comparatifs et superlatifs',
    subtitle: 'Comparing qualities and quantities with regular, irregular and double comparatives.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Former les comparatifs et superlatifs des adjectifs courts, longs et irréguliers',
      'Exprimer l’égalité (as ... as) et l’infériorité (less ... than / not as ... as)',
      'Utiliser les doubles comparatifs (more and more, the more ..., the more ...)'
    ],
    memo: [
      'Adjectif court (1 syllabe ou 2 en -y) : -er than / the -est.',
      'Adjectif long (2+ syllabes) : more ... than / the most ....',
      'Irréguliers : good -> better -> best ; bad -> worse -> worst ; far -> farther/further -> farthest/furthest.'
    ],
    sections: [
      {
        title: '1. Adjectifs courts, longs et irréguliers',
        body: [
          'Les adjectifs d’une syllabe (tall, fast) et de deux syllabes terminés par -y (happy, easy -> -ier / -iest) prennent -er au comparatif de supériorité et the -est au superlatif. Les adjectifs longs (interesting, expensive) utilisent more ... than et the most ....',
          'Attention à l’orthographe : big -> bigger -> biggest (doublement de consonne après voyelle brève). Après un superlatif, un lieu s’introduit par in ("the tallest building in Dakar"), pas of.'
        ],
        table: {
          headers: ['Adjectif', 'Comparatif', 'Superlatif'],
          rows: [
            ['short', 'shorter than', 'the shortest'],
            ['busy', 'busier than', 'the busiest'],
            ['important', 'more important than', 'the most important'],
            ['good', 'better than', 'the best'],
            ['bad', 'worse than', 'the worst']
          ]
        }
      },
      {
        title: '2. Égalité et infériorité',
        body: [
          'On exprime l’égalité avec as + adjectif + as ("Kolda is as warm as Tambacounda") et l’inégalité avec not as/so + adjectif + as ou less + adjectif + than ("This exercise is less difficult than the previous one").'
        ]
      },
      {
        title: '3. Doubles comparatifs (progression et proportion)',
        body: [
          'Pour dire « de plus en plus », on répète le comparatif : "hotter and hotter" (adjectif court) ou "more and more popular" (adjectif long).',
          'Pour exprimer une proportion (« plus ... plus ... »), on utilise la structure : The + comparatif ..., the + comparatif ... : "The more you read, the better you write."'
        ],
        callout: {
          type: 'tip',
          title: 'Modificateurs du comparatif',
          text: 'On renforce un comparatif avec much ou far ("much better", "far more useful"), jamais *very better*.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-11-1',
        title: 'Exercice 1 : Comparatifs et superlatifs',
        prompt: 'Complétez : 1) Touba is one of ___ (large) cities in Senegal. 2) Today’s traffic is ___ (bad) than yesterday’s.',
        solution: '1) the largest. 2) worse (comparatif irrégulier de bad).'
      },
      {
        id: 'ex-3e-ang-11-2',
        title: 'Exercice 2 : Double comparatif',
        prompt: 'Traduisez : "Plus tu travailles, plus tu as confiance en toi."',
        solution: '"The harder you work, the more confident you feel."'
      },
      {
        id: 'ex-3e-ang-11-3',
        title: 'Exercice 3 : Égalité',
        prompt: 'Réécrivez sans changer le sens : "Dakar is more expensive than Kaolack." -> "Kaolack is not ___"',
        solution: '"Kaolack is not as expensive as Dakar."'
      }
    ],
    quiz: [
      {
        question: 'Quel est le superlatif de "good" ?',
        options: ['the goodest', 'the better', 'the best', 'the most good'],
        correctIndex: 2,
        explanation: 'Good -> better -> the best (irrégulier).'
      },
      {
        question: 'Complétez : "Lake Retba is ___ famous lake in the region."',
        options: ['most', 'the most', 'the more', 'more'],
        correctIndex: 1,
        explanation: 'Le superlatif d’un adjectif long nécessite l’article the : the most famous.'
      },
      {
        question: 'Complétez : "The weather is getting ___."',
        options: ['more and more hot', 'hotter and hotter', 'the hotter the hotter', 'very hotter'],
        correctIndex: 1,
        explanation: 'Hot est un adjectif court : hotter and hotter.'
      },
      {
        question: 'Quelle préposition suit un superlatif devant un lieu ?',
        options: ['of', 'in', 'to', 'for'],
        correctIndex: 1,
        explanation: 'On dit "the biggest port in West Africa" (in devant un lieu ou groupe).'
      }
    ],
    lexicon: [
      { term: 'Comparative', definition: 'Forme servant à comparer deux éléments (-er than / more ... than).' },
      { term: 'Superlative', definition: 'Forme désignant le degré extrême dans un ensemble (the -est / the most ...).' },
      { term: 'Double comparative', definition: 'Structure exprimant une progression (more and more) ou une corrélation (the more..., the more...).' },
      { term: 'Irregular adjective', definition: 'Adjectif dont le comparatif change de radical (good, bad, far).' }
    ]
  },
  {
    id: '3eme-ang-12-relative-clauses',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Les relatives déterminatives (Relative Clauses)',
    subtitle: 'Connecting ideas smoothly with who, whom, which, that, whose, where and when.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Choisir le pronom relatif adapté à l’antécédent (personne, chose, possession, lieu, temps)',
      'Savoir quand on peut omettre le pronom relatif (pronom objet)',
      'Distinguer les relatives déterminatives (sans virgule) des explicatives (avec virgules)'
    ],
    memo: [
      'Who (sujet/objet personne), Whom (objet personne formel / après préposition), Which (chose/animal), That (personne ou chose en relative déterminative).',
      'Whose = dont / duquel (suivi d’un nom sans article : the boy whose father...).',
      'Where = où (lieu) ; When = où / quand (temps).'
    ],
    sections: [
      {
        title: '1. Choisir le bon pronom relatif',
        body: [
          'Une proposition relative sert à préciser un nom appelé antécédent. Si l’antécédent est une personne, on utilise who (ou that). S’il s’agit d’une chose ou d’un animal, on utilise which (ou that) : "The woman who teaches physics is very kind." / "The river which flows through Saint-Louis is the Senegal River."',
          'Pour exprimer la possession (« dont le/la/les »), on emploie whose + nom (sans the) : "I met a student whose sister studies in Louga."'
        ],
        table: {
          headers: ['Pronom', 'Antécédent / Rôle', 'Exemple'],
          rows: [
            ['who / that', 'Personne (sujet ou objet)', 'The doctor who treated me is here.'],
            ['which / that', 'Chose / animal', 'The book which you lent me is great.'],
            ['whose', 'Possession (personne ou chose)', 'The village whose well dried up got aid.'],
            ['where / when', 'Lieu / Moment', 'The school where I study; the day when we met.']
          ]
        }
      },
      {
        title: '2. Omission du pronom relatif',
        body: [
          'Dans une relative déterminative (sans virgules), on peut supprimer who, which ou that uniquement lorsqu’il est complément d’objet (suivi d’un autre sujet) : "The film (that/which) we watched was inspiring."',
          'En revanche, si le pronom relatif est sujet du verbe qui suit, on ne peut jamais le supprimer : "The girl who won the race is my cousin."'
        ]
      },
      {
        title: '3. Relative déterminative vs explicative',
        body: [
          'La relative déterminative (defining) est indispensable au sens et ne prend pas de virgules (that est autorisé). La relative explicative (non-defining) apporte une précision secondaire entre virgules : on n’y utilise jamais that, ni l’omission : "Gorée, which is near Dakar, is a UNESCO site."'
        ],
        callout: {
          type: 'warning',
          title: 'Piège classique : Whose vs Who’s',
          text: 'Whose marque la possession (the girl whose bag...), alors que who’s = who is ou who has.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-12-1',
        title: 'Exercice 1 : Relier deux phrases',
        prompt: 'Reliez avec un pronom relatif : 1) That is the craftsman. His carvings are famous. 2) This is the town. I was born there.',
        solution: '1) That is the craftsman whose carvings are famous. 2) This is the town where I was born.'
      },
      {
        id: 'ex-3e-ang-12-2',
        title: 'Exercice 2 : Omission possible ou non ?',
        prompt: 'Dans quelle phrase peut-on supprimer le pronom relatif ? a) The mango that fell was ripe. b) The mango that I ate was sweet.',
        solution: 'Dans b), car that est objet (suivi du sujet I) : "The mango I ate was sweet." Dans a), that est sujet de fell, donc obligatoire.'
      },
      {
        id: 'ex-3e-ang-12-3',
        title: 'Exercice 3 : Relative entre virgules',
        prompt: 'Complétez : "Cheikh Anta Diop, ___ wrote major historical works, was a Senegalese scholar."',
        solution: 'who (jamais that après une virgule).'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "The engineer ___ designed this solar plant lives in Dakar."',
        options: ['which', 'whose', 'who', 'where'],
        correctIndex: 2,
        explanation: 'L’antécédent est une personne (the engineer) en fonction sujet : who.'
      },
      {
        question: 'Complétez : "I visited the museum ___ the paintings are exhibited."',
        options: ['which', 'where', 'whose', 'who'],
        correctIndex: 1,
        explanation: 'On exprime le lieu où se déroule l’action : where (= in which).'
      },
      {
        question: 'Complétez : "The pupil ___ phone rang was embarrassed."',
        options: ['who’s', 'whose', 'whom', 'which'],
        correctIndex: 1,
        explanation: 'Whose exprime la possession (« dont le téléphone »).'
      },
      {
        question: 'Quel pronom est interdit dans une relative explicative (entre virgules) ?',
        options: ['who', 'which', 'that', 'whose'],
        correctIndex: 2,
        explanation: 'On n’emploie jamais that après une virgule dans une non-defining relative clause.'
      }
    ],
    lexicon: [
      { term: 'Antecedent', definition: 'Nom ou pronom repris et précisé par la proposition relative.' },
      { term: 'Defining relative clause', definition: 'Relative essentielle au sens, sans virgules.' },
      { term: 'Whose', definition: 'Pronom relatif possessif (« dont le/la/les »).' },
      { term: 'Zero relative', definition: 'Suppression du pronom relatif lorsqu’il est complément d’objet.' }
    ]
  },
  {
    id: '3eme-ang-13-modals',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Les modaux (Defectives and Semi-Defectives)',
    subtitle: 'Expressing ability, obligation, prohibition, advice and deduction with modals and equivalents.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Connaître les règles grammaticales des modaux (invariables, sans to, sans do)',
      'Utiliser les équivalents aux temps manquants (be able to, have to, be allowed to)',
      'Distinguer mustn’t (interdiction) de don’t have to / needn’t (absence d’obligation)'
    ],
    memo: [
      'Modaux purs : can, could, may, might, must, shall, should, will, would -> suivis de BV sans to, sans -s à he/she.',
      'Équivalents : can -> be able to ; must -> have to ; may -> be allowed to.',
      'mustn’t = interdit ! / don’t have to = pas obligé.'
    ],
    sections: [
      {
        title: '1. Règles et valeurs des modaux',
        body: [
          'Les verbes modaux sont dits « défectifs » car il leur manque l’infinitif, le participe et certains temps (pas de *to can*, pas de *he musts*, pas de *will can*). Ils sont toujours suivis de la base verbale sans to.',
          'Can / could expriment la capacité ou la demande ; may / might la permission ou l’éventualité ; should / ought to le conseil ; must l’obligation ou la quasi-certitude.'
        ],
        table: {
          headers: ['Modal', 'Valeur principale', 'Équivalent (futur / passé)'],
          rows: [
            ['can', 'Capacité, permission', 'be able to (will be able to)'],
            ['must', 'Obligation interne, forte probabilité', 'have to (had to / will have to)'],
            ['may', 'Permission polie, possibilité', 'be allowed to'],
            ['should / ought to', 'Conseil, devoir moral', 'should have + V-pp (regret/reproche)']
          ]
        }
      },
      {
        title: '2. Mustn’t vs Don’t have to',
        body: [
          'C’est l’opposition la plus testée au BFEM : "You mustn’t cheat during the exam" signifie qu’il est strictement interdit de tricher. "You don’t have to bring a calculator" signifie que ce n’est pas obligatoire (tu peux si tu veux, mais rien ne t’y oblige).'
        ]
      },
      {
        title: '3. Déduction dans le présent et le passé',
        body: [
          'Pour déduire quelque chose logiquement : must + BV (quasi-certitude positive : "He has a medal, he must be proud"), can’t + BV (impossibilité : "It can’t be true!"), may/might + BV (doute). Au passé, on ajoute have + participe passé : "She must have forgotten."'
        ],
        callout: {
          type: 'warning',
          title: 'Attention à ought to et used to',
          text: 'Ought to (conseil) et have to (obligation) sont des semi-modaux qui gardent to devant la base verbale. Have to utilise do/does/did aux questions et négations.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-13-1',
        title: 'Exercice 1 : Remplacer par un équivalent au futur ou au passé',
        prompt: 'Mettez au futur (next year) : 1) I can speak Spanish. 2) She must wear a uniform.',
        solution: '1) Next year, I will be able to speak Spanish. 2) Next year, she will have to wear a uniform.'
      },
      {
        id: 'ex-3e-ang-13-2',
        title: 'Exercice 2 : Mustn’t ou Don’t have to ?',
        prompt: 'Complétez : 1) Entry is free, so you ___ pay. 2) This water is polluted; you ___ drink it!',
        solution: '1) don’t have to (pas obligatoire). 2) mustn’t (interdit/dangereux).'
      },
      {
        id: 'ex-3e-ang-13-3',
        title: 'Exercice 3 : Déduction',
        prompt: 'Complétez avec must, can’t ou might : "Ali hasn’t eaten since morning; he ___ be starving!"',
        solution: 'must (déduction quasi certaine).'
      }
    ],
    quiz: [
      {
        question: 'Quelle phrase signifie « Tu n’es pas obligé de venir tôt » ?',
        options: ['You mustn’t come early.', 'You don’t have to come early.', 'You can’t come early.', 'You shouldn’t have come early.'],
        correctIndex: 1,
        explanation: 'Don’t have to exprime l’absence d’obligation, contrairement à mustn’t (interdiction).'
      },
      {
        question: 'Comment exprime-t-on « Il pourra conduire l’an prochain » ?',
        options: ['He will can drive next year.', 'He cans drive next year.', 'He will be able to drive next year.', 'He must drive next year.'],
        correctIndex: 2,
        explanation: 'Can n’a pas de futur ; on utilise will be able to.'
      },
      {
        question: 'Complétez : "The lights are off and nobody answers. They ___ out."',
        options: ['must have gone', 'must go', 'can’t go', 'shouldn’t go'],
        correctIndex: 0,
        explanation: 'Déduction quasi certaine sur le passé : must have + participe passé.'
      },
      {
        question: 'Laquelle de ces phrases est grammaticalement correcte ?',
        options: ['She musts finish today.', 'Do you can help me?', 'He ought to apologize.', 'We should to leave now.'],
        correctIndex: 2,
        explanation: 'Ought prend to devant le verbe, tandis que must et should sont invariables et sans do/to.'
      }
    ],
    lexicon: [
      { term: 'Modal auxiliary', definition: 'Auxiliaire invariable exprimant attitude, possibilité, obligation ou déduction.' },
      { term: 'Prohibition', definition: 'Interdiction stricte exprimée par mustn’t ou can’t.' },
      { term: 'Be able to', definition: 'Équivalent de can utilisable à tous les temps.' },
      { term: 'Deduction', definition: 'Conclusion logique tirée d’indices (must, can’t, might).' }
    ]
  },
  {
    id: '3eme-ang-14-linking-words',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Les mots de liaison (Linking Words)',
    subtitle: 'Structuring essays and arguments with connectors of cause, contrast, purpose and addition.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Classer les connecteurs logiques par fonction (addition, cause, conséquence, opposition, but)',
      'Respecter la syntaxe spécifique de chaque connecteur (+ proposition vs + nom / V-ing)',
      'Enrichir une rédaction ou un paragraphe argumenté pour le BFEM'
    ],
    memo: [
      'Cause : because + S+V  |  because of / due to + nom.',
      'Opposition : although / even though + S+V  |  despite / in spite of + nom/V-ing.',
      'But : in order to / so as to + BV  |  so that + S + can/will/could.'
    ],
    sections: [
      {
        title: '1. Cause, conséquence et addition',
        body: [
          'Pour expliquer une cause, because, since et as introduisent une proposition complète (sujet + verbe), tandis que because of, thanks to (positif) et due to introduisent un groupe nominal : "The match was delayed because of the rain" / "...because it was raining."',
          'Pour exprimer la conséquence, on emploie so, therefore, as a result ou consequently. Pour l’addition, on utilise moreover, furthermore, in addition ou besides.'
        ],
        table: {
          headers: ['Fonction', '+ Proposition (S + V)', '+ Nom / V-ing ou début de phrase'],
          rows: [
            ['Cause', 'because, since, as', 'because of, due to, thanks to'],
            ['Concession / Opposition', 'although, even though, whereas', 'despite, in spite of / however'],
            ['Conséquence', 'so, so ... that', 'therefore, as a result, consequently'],
            ['But', 'so that (+ S + modal)', 'to, in order to, so as to (+ BV)']
          ]
        }
      },
      {
        title: '2. Opposition et concession (Although vs Despite)',
        body: [
          'Although et even though (« bien que ») sont suivis d’un sujet et d’un verbe : "Although she was tired, she finished her homework."',
          'Despite et in spite of (« malgré ») sont suivis d’un nom, d’un pronom ou de V-ing (jamais of après despite !) : "Despite her tiredness, she finished her homework" ou "In spite of being tired..."'
        ]
      },
      {
        title: '3. Exprimer le but (Purpose)',
        body: [
          'Quand le sujet est le même, on utilise to, in order (not) to ou so as (not) to + base verbale : "He woke up early in order not to miss the bus." Quand il y a un sujet ou un modal dans le but, on utilise so that : "Speak louder so that everyone can hear you."'
        ],
        callout: {
          type: 'warning',
          title: 'Erreur fréquente',
          text: 'N’écrivez jamais *despite of* ! On écrit "despite + nom" ou "in spite of + nom".'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-14-1',
        title: 'Exercice 1 : Although ou Despite ?',
        prompt: 'Complétez : 1) ___ the heavy rain, the farmers continued planting. 2) ___ it rained heavily, they went out.',
        solution: '1) Despite / In spite of (suivi d’un nom : the heavy rain). 2) Although / Even though (suivi de S + V).'
      },
      {
        id: 'ex-3e-ang-14-2',
        title: 'Exercice 2 : Because ou Because of ?',
        prompt: 'Complétez : "Many tourists visit Sine-Saloum ___ its rich biodiversity."',
        solution: 'because of (ou thanks to), suivi du groupe nominal.'
      },
      {
        id: 'ex-3e-ang-14-3',
        title: 'Exercice 3 : Exprimer le but',
        prompt: 'Reliez avec in order not to : "She wrote down the address. She didn’t want to forget it."',
        solution: '"She wrote down the address in order not to forget it."'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "___ being young, Coumba is very wise."',
        options: ['Although', 'Despite of', 'In spite of', 'Because'],
        correctIndex: 2,
        explanation: 'In spite of (ou despite sans of) précède V-ing.'
      },
      {
        question: 'Complétez : "The road was closed ___ a fallen tree."',
        options: ['because', 'due to', 'since', 'although'],
        correctIndex: 1,
        explanation: 'Due to / because of s’emploient devant un groupe nominal.'
      },
      {
        question: 'Complétez : "I gave him my map ___ he could find the village."',
        options: ['in order to', 'so that', 'despite', 'because of'],
        correctIndex: 1,
        explanation: 'So that introduit une proposition de but avec sujet + modal (he could).'
      },
      {
        question: 'Quel connecteur exprime l’addition ?',
        options: ['However', 'Therefore', 'Moreover', 'Whereas'],
        correctIndex: 2,
        explanation: 'Moreover (« de plus ») ajoute un nouvel argument.'
      }
    ],
    lexicon: [
      { term: 'Linking word', definition: 'Mot ou locution assurant la cohérence logique entre deux idées.' },
      { term: 'Concession', definition: 'Reconnaissance d’un obstacle qui n’empêche pas le fait principal (although, despite).' },
      { term: 'Purpose', definition: 'Objectif visé par une action (in order to, so that).' },
      { term: 'Clause', definition: 'Proposition contenant un sujet et un verbe conjugué.' }
    ]
  },
  {
    id: '3eme-ang-15-negative-inversion',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'L’inversion après un adverbe négatif (Fronting)',
    subtitle: 'Creating emphasis with Never, Seldom, Rarely, Hardly and Not only at the start of a sentence.',
    duration: '2 h',
    difficulty: 'Avancé',
    objectives: [
      'Comprendre l’effet d’emphase du fronting avec un adverbe négatif ou restrictif',
      'Appliquer la règle : Adverbe négatif + auxiliaire + sujet + verbe',
      'Maîtriser les couples No sooner ... than et Hardly ... when, ainsi que Not only ... but also'
    ],
    memo: [
      'Structure : Adverbe négatif + auxiliaire (do/did/have/was/modal) + sujet + verbe.',
      'Ex. : "Never have I seen..." / "Seldom does he complain."',
      'No sooner ... than  |  Hardly / Scarcely ... when.'
    ],
    sections: [
      {
        title: '1. Principe de l’inversion négative',
        body: [
          'En anglais soutenu, pour insister fortement sur une idée négative ou restrictive, on place l’adverbe en tête de phrase (fronting). En contrepartie, on inverse le sujet et l’auxiliaire exactement comme dans une question !',
          'Exemples : "I have never seen such a beautiful sunset" -> "Never have I seen such a beautiful sunset." Si la phrase d’origine n’a pas d’auxiliaire visible (Present Simple ou Past Simple), on fait apparaître do, does ou did : "He rarely arrives late" -> "Rarely does he arrive late."'
        ],
        table: {
          headers: ['Expression en tête', 'Sens', 'Exemple avec inversion'],
          rows: [
            ['Never / Rarely / Seldom', 'Jamais / Rarement', 'Seldom did we hear such good news.'],
            ['Not only ... but also', 'Non seulement ... mais aussi', 'Not only does she sing, but she also writes.'],
            ['Hardly / Scarcely ... when', 'À peine ... que', 'Hardly had I sat down when the phone rang.'],
            ['No sooner ... than', 'Pas plus tôt ... que', 'No sooner had he left than it rained.'],
            ['Under no circumstances', 'En aucun cas', 'Under no circumstances must you open this door.']
          ]
        }
      },
      {
        title: '2. Hardly ... when et No sooner ... than',
        body: [
          'Ces deux structures servent à montrer que deux actions passées se succèdent immédiatement. La première est presque toujours au Past Perfect inversé (had + sujet + V-pp), et la seconde au Past Simple.',
          'Attention à la conjonction : Hardly / Scarcely s’associent avec when, tandis que No sooner (comparatif) s’associe obligatoirement avec than.'
        ],
        callout: {
          type: 'warning',
          title: 'Ne pas oublier do/does/did',
          text: 'Après "Seldom" ou "Never" en début de phrase au Past Simple, on écrit "Never did I imagine...", jamais *Never I imagined*.'
        }
      },
      {
        title: '3. Only after / Only when / Not until',
        body: [
          'Avec Only after, Only when ou Not until, l’inversion ne se fait pas dans la subordonnée qui suit immédiatement, mais dans la proposition principale : "Not until he arrived did we start eating."'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-15-1',
        title: 'Exercice 1 : Appliquer l’inversion',
        prompt: 'Réécrivez en commençant par le mot entre parenthèses : 1) We have never visited Gorée. (Never) 2) She seldom misses class. (Seldom)',
        solution: '1) Never have we visited Gorée. 2) Seldom does she miss class.'
      },
      {
        id: 'ex-3e-ang-15-2',
        title: 'Exercice 2 : No sooner / Hardly',
        prompt: 'Complétez : "No sooner ___ the match started ___ it began to pour."',
        solution: 'had ; than.'
      },
      {
        id: 'ex-3e-ang-15-3',
        title: 'Exercice 3 : Not only',
        prompt: 'Réécrivez en commençant par Not only : "He speaks Wolof and he also speaks English fluently."',
        solution: '"Not only does he speak Wolof, but he also speaks English fluently."'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "Never ___ such a thrilling match!"',
        options: ['I have seen', 'have I seen', 'did I saw', 'saw I'],
        correctIndex: 1,
        explanation: 'Never en tête de phrase impose l’inversion auxiliaire + sujet : have I seen.'
      },
      {
        question: 'Quel mot complète obligatoirement "No sooner had we arrived ___..." ?',
        options: ['when', 'than', 'that', 'as'],
        correctIndex: 1,
        explanation: 'No sooner est un comparatif et appelle toujours than.'
      },
      {
        question: 'Complétez : "Rarely ___ to the cinema these days."',
        options: ['they go', 'do they go', 'are they go', 'go they'],
        correctIndex: 1,
        explanation: 'Au Present Simple sans auxiliaire, on insère do : Rarely do they go.'
      },
      {
        question: 'Complétez : "Hardly had she entered the room ___ the lights went out."',
        options: ['than', 'when', 'then', 'that'],
        correctIndex: 1,
        explanation: 'Hardly ... when est le couple attendu.'
      }
    ],
    lexicon: [
      { term: 'Fronting', definition: 'Déplacement d’un élément en tête de phrase pour le mettre en relief.' },
      { term: 'Negative inversion', definition: 'Ordre auxiliaire + sujet + verbe après un adverbe négatif initial.' },
      { term: 'No sooner ... than', definition: 'Locution exprimant une succession immédiate (« à peine ... que »).' },
      { term: 'Seldom', definition: 'Adverbe restrictif signifiant « rarement ».' }
    ]
  },
  {
    id: '3eme-ang-16-phrasal-verbs',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Prépositions et verbes à particule (Phrasal Verbs)',
    subtitle: 'Mastering essential phrasal verbs, separable vs inseparable rules and verb+preposition collocations.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre que la particule modifie le sens du verbe de base',
      'Mémoriser les verbes à particule les plus fréquents aux examens',
      'Placer correctement le pronom complément avec un phrasal verb séparable'
    ],
    memo: [
      'look for (chercher), look after (s’occuper de), look forward to + V-ing (avoir hâte de).',
      'give up (abandonner), put off (reporter), put out (éteindre un feu), turn on/off (allumer/éteindre).',
      'Si le complément est un pronom (it, them) avec un verbe séparable : "Turn it off!", jamais *Turn off it*.'
    ],
    sections: [
      {
        title: '1. Qu’est-ce qu’un phrasal verb ?',
        body: [
          'Un phrasal verb associe un verbe courant (get, look, put, take, give, turn) à une particule adverbiale ou une préposition (up, out, off, after, for). Le sens obtenu est souvent très différent du verbe seul : "give" = donner, mais "give up" = abandonner.',
          'Dans "look forward to" (« avoir hâte de »), to est une préposition : il est donc suivi d’un nom ou de V-ing ("I look forward to seeing you").'
        ],
        table: {
          headers: ['Phrasal verb', 'Sens en français', 'Exemple'],
          rows: [
            ['look after', 's’occuper de, veiller sur', 'She looks after her younger sister.'],
            ['look up', 'chercher (dans un dictionnaire)', 'Look up this word in your dictionary.'],
            ['give up', 'abandonner, renoncer', 'Never give up your dreams!'],
            ['put off', 'reporter, remettre à plus tard', 'They put off the meeting until Monday.'],
            ['put out', 'éteindre (un feu, une cigarette)', 'The villagers put out the bushfire.'],
            ['run out of', 'tomber à court de', 'We have run out of sugar.']
          ]
        }
      },
      {
        title: '2. Verbes séparables et pronoms compléments',
        body: [
          'Beaucoup de verbes à particule transitifs sont séparables quand le complément est un nom ("Turn off the radio" ou "Turn the radio off"). Mais si le complément est un pronom (it, him, her, them), il DOIT se placer entre le verbe et la particule : "Turn it off", "Pick them up".',
          'À l’inverse, certains verbes sont inséparables (look after, run into, depend on) : "She looks after him."'
        ],
        callout: {
          type: 'tip',
          title: 'Prépositions après adjectifs et verbes courants',
          text: 'À retenir par cœur : interested IN, good AT, afraid OF, proud OF, depend ON, listen TO, wait FOR, apologize FOR.'
        }
      },
      {
        title: '3. Réussir les exercices à trous du BFEM',
        body: [
          'Pour trouver la bonne particule dans un texte à trous, identifiez d’abord le sens global de la phrase (commencer, continuer, arrêter, chercher, reporter) avant de choisir entre up, out, off, on ou for.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-16-1',
        title: 'Exercice 1 : Choisir le bon phrasal verb',
        prompt: 'Complétez avec look after, give up, put off ou run out of : 1) Don’t ___! Keep trying. 2) Because of the storm, the match was ___. 3) We need to buy milk; we have ___ it.',
        solution: '1) give up. 2) put off. 3) run out of.'
      },
      {
        id: 'ex-3e-ang-16-2',
        title: 'Exercice 2 : Place du pronom',
        prompt: 'Remplacez "your shoes" par "them" : "Take off your shoes before entering."',
        solution: '"Take them off before entering."'
      },
      {
        id: 'ex-3e-ang-16-3',
        title: 'Exercice 3 : Prépositions usuelles',
        prompt: 'Complétez : "Ousmane is very good ___ mathematics and proud ___ his progress."',
        solution: 'at ; of.'
      }
    ],
    quiz: [
      {
        question: 'Que signifie "put off" ?',
        options: ['Éteindre', 'Reporter', 'Mettre un vêtement', 'Chercher'],
        correctIndex: 1,
        explanation: 'Put off signifie reporter à plus tard (postpone).'
      },
      {
        question: 'Quelle phrase est correcte ?',
        options: ['Switch off it!', 'Switch it off!', 'Look it after!', 'I look forward to meet you.'],
        correctIndex: 1,
        explanation: 'Le pronom it se place entre le verbe séparable (switch) et la particule (off).'
      },
      {
        question: 'Complétez : "I am looking forward to ___ from you soon."',
        options: ['hear', 'hearing', 'heard', 'to hear'],
        correctIndex: 1,
        explanation: 'Look forward to est suivi d’un gérondif (-ing) : hearing.'
      },
      {
        question: 'Complétez : "Don’t depend ___ luck; work hard!"',
        options: ['at', 'of', 'on', 'for'],
        correctIndex: 2,
        explanation: 'Le verbe depend se construit toujours avec on (ou upon).'
      }
    ],
    lexicon: [
      { term: 'Phrasal verb', definition: 'Verbe suivi d’une particule ou préposition formant une unité de sens.' },
      { term: 'Separable', definition: 'Verbe à particule permettant d’insérer un complément entre le verbe et la particule.' },
      { term: 'Collocation', definition: 'Association habituelle d’un verbe ou adjectif avec une préposition précise.' },
      { term: 'Give up', definition: 'Verbe à particule signifiant abandonner ou arrêter une habitude.' }
    ]
  },
  {
    id: '3eme-ang-17-compound-nouns-adjectives',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Noms et adjectifs composés',
    subtitle: 'Building concise compound nouns and hyphenated adjectives in English.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre l’ordre des mots dans un nom composé anglais (déterminant + noyau)',
      'Former des adjectifs composés invariables avec trait d’union (a ten-year-old boy)',
      'Accorder correctement le pluriel des noms composés'
    ],
    memo: [
      'En anglais, le mot principal (le noyau) est toujours en DERNIER : a football match (un match de football).',
      'Dans un adjectif composé devant un nom, les éléments restent au SINGULIER : a two-hour journey (pas *two-hours*).',
      'Au pluriel d’un nom composé simple, seul le dernier nom prend -s : bus stops, classrooms.'
    ],
    sections: [
      {
        title: '1. Les noms composés (Compound Nouns)',
        body: [
          'Alors que le français dit « un bus scolaire » ou « une salle de classe » (nom principal d’abord), l’anglais place le mot qui précise EN PREMIER et le nom principal EN DERNIER : "a school bus", "a classroom", "a solar panel".',
          'Le premier nom joue le rôle d’un adjectif et reste donc invariable au singulier : "a shoe shop" (un magasin de chaussures, sans -s à shoe), "toothbrush" (brosse à dents, tooth au singulier).'
        ],
        table: {
          headers: ['Type de composé', 'Structure', 'Exemple'],
          rows: [
            ['Nom + Nom', 'Précision + Noyau', 'a football pitch, a bus driver'],
            ['V-ing + Nom', 'Usage / fonction', 'a swimming pool, a washing machine'],
            ['Nombre + Nom (adjectif)', 'Nombre-singulier + nom', 'a five-kilometre walk'],
            ['Adjectif + V-ed / V-ing', 'Qualité + participe', 'a hard-working pupil, a well-known writer']
          ]
        }
      },
      {
        title: '2. Les adjectifs composés (Compound Adjectives)',
        body: [
          'Les adjectifs composés s’écrivent généralement avec un trait d’union devant le nom qu’ils qualifient. Ils sont totalement invariables : "a three-page essay", "a twenty-minute break", "a 15-year-old student".',
          'D’autres adjectifs composés utilisent un participe passé (well-dressed, sun-dried, handmade) ou un participe présent (time-saving, English-speaking).'
        ]
      },
      {
        title: '3. Le pluriel des noms composés',
        body: [
          'Dans la majorité des noms composés (nom + nom), seul le dernier mot prend la marque du pluriel : "two bus stops", "three mobile phones". Avec passer-by ou mother-in-law, c’est le nom central qui s’accorde : "passers-by", "mothers-in-law".'
        ],
        callout: {
          type: 'warning',
          title: 'Piège du pluriel dans les adjectifs composés',
          text: 'Écrivez "He is fifteen years old" (avec -s, car ce n’est pas devant un nom), mais "He is a fifteen-year-old boy" (sans -s à year !).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-17-1',
        title: 'Exercice 1 : Former un adjectif composé',
        prompt: 'Transformez en groupe avec adjectif composé : 1) a flight that lasts four hours -> 2) a girl who is fourteen years old ->',
        solution: '1) a four-hour flight. 2) a fourteen-year-old girl.'
      },
      {
        id: 'ex-3e-ang-17-2',
        title: 'Exercice 2 : Traduire des noms composés',
        prompt: 'Traduisez en anglais : 1) un chauffeur de taxi, 2) une plantation de mangues, 3) un pays anglophone.',
        solution: '1) a taxi driver. 2) a mango plantation. 3) an English-speaking country.'
      },
      {
        id: 'ex-3e-ang-17-3',
        title: 'Exercice 3 : Corriger l’erreur',
        prompt: 'Corrigez : "We had a two-weeks holiday in Casamance."',
        solution: '"We had a two-week holiday in Casamance."'
      }
    ],
    quiz: [
      {
        question: 'Quelle forme est correcte ?',
        options: ['a ten-dollars note', 'a ten-dollar note', 'a ten-dollars notes', 'a ten dollar’s note'],
        correctIndex: 1,
        explanation: 'Dans un adjectif composé devant un nom, dollar reste au singulier.'
      },
      {
        question: 'Comment dit-on « une usine de tomates » ?',
        options: ['a factory tomato', 'a tomatoes factory', 'a tomato factory', 'a factory of tomatoes'],
        correctIndex: 2,
        explanation: 'Le mot qui précise (tomato) précède le noyau (factory) et reste au singulier.'
      },
      {
        question: 'Complétez : "Mariama is a very ___ student; she revises every day."',
        options: ['hard-work', 'hard-working', 'hard-worked', 'working-hard'],
        correctIndex: 1,
        explanation: 'L’adjectif composé signifiant « travailleur / sérieux » est hard-working.'
      },
      {
        question: 'Quel est le pluriel de "bus stop" ?',
        options: ['buses stop', 'bus stops', 'buses stops', 'bus stopes'],
        correctIndex: 1,
        explanation: 'Seul le nom principal (stop) prend la marque du pluriel.'
      }
    ],
    lexicon: [
      { term: 'Compound noun', definition: 'Nom formé de deux ou plusieurs mots dont le dernier est le noyau.' },
      { term: 'Compound adjective', definition: 'Adjectif composé (souvent avec trait d’union) toujours invariable.' },
      { term: 'Hyphen', definition: 'Trait d’union reliant les éléments d’un adjectif composé.' },
      { term: 'Head noun', definition: 'Nom principal d’un groupe nominal, placé en dernière position.' }
    ]
  },
  {
    id: '3eme-ang-18-no-matter',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'La concession avec No matter',
    subtitle: 'Expressing "peu importe" using no matter + wh- and wh-ever words.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Construire des phrases concessives avec no matter + mot interrogatif',
      'Passer de no matter + wh- à whatever, whoever, wherever, whenever, however',
      'Respecter la place de l’adjectif après no matter how / however'
    ],
    memo: [
      'no matter what = whatever ; no matter who = whoever ; no matter where = wherever.',
      'no matter how + adjectif/adverbe + sujet + verbe : "No matter how hard it is..."',
      'Attention : le verbe après no matter / wh-ever reste au présent pour exprimer le futur.'
    ],
    sections: [
      {
        title: '1. Structure : No matter + Wh- word',
        body: [
          'Pour dire « peu importe ce que / qui / où / quand / comment », on combine no matter avec un mot interrogatif : "No matter what happens, stay calm." / "No matter where you go, remember your roots."',
          'Cette structure exprime une concession : le fait principal reste vrai quelles que soient les circonstances.'
        ],
        table: {
          headers: ['Forme avec No matter', 'Équivalent en -ever', 'Sens'],
          rows: [
            ['no matter what', 'whatever', 'quoi que / peu importe ce que'],
            ['no matter who', 'whoever', 'qui que ce soit qui'],
            ['no matter where', 'wherever', 'où que'],
            ['no matter when', 'whenever', 'à quelque moment que'],
            ['no matter how (+ adj)', 'however (+ adj)', 'si ... que / quel que soit']
          ]
        }
      },
      {
        title: '2. Le cas particulier de No matter how / However',
        body: [
          'Quand no matter how (ou however) porte sur un adjectif ou un adverbe, cet adjectif se place juste après how / however, AVANT le sujet : "No matter how difficult the exam is, you can pass it" (= "However difficult the exam is...").',
          'Ne placez jamais l’adjectif après le verbe dans cette construction (*No matter how the exam is difficult* est incorrect).'
        ],
        callout: {
          type: 'info',
          title: 'Pas de will dans la subordonnée',
          text: 'Comme avec if ou when, on n’emploie pas will après no matter ou whatever : "Whatever he says tomorrow, don’t worry."'
        }
      },
      {
        title: '3. Équivalence avec Whatever / Whoever',
        body: [
          'En rédaction et en réécriture au BFEM, savoir remplacer "no matter what" par "whatever" (ou inversement) permet d’éviter les répétitions et montre une excellente maîtrise de la langue.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-18-1',
        title: 'Exercice 1 : Compléter avec le bon mot interrogatif',
        prompt: 'Complétez : 1) No matter ___ calls, tell them I’m busy. 2) No matter ___ tired she feels, she always smiles.',
        solution: '1) who. 2) how (suivi de l’adjectif tired).'
      },
      {
        id: 'ex-3e-ang-18-2',
        title: 'Exercice 2 : Remplacer par un mot en -ever',
        prompt: 'Réécrivez sans changer le sens : "No matter what you decide, I will support you."',
        solution: '"Whatever you decide, I will support you."'
      },
      {
        id: 'ex-3e-ang-18-3',
        title: 'Exercice 3 : Ordre des mots avec how',
        prompt: 'Remettez dans l’ordre : "fast / runs / no matter / he / how / he won’t catch the train."',
        solution: '"No matter how fast he runs, he won’t catch the train."'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "No matter ___ expensive the ticket is, I will travel to see my family."',
        options: ['what', 'which', 'how', 'who'],
        correctIndex: 2,
        explanation: 'Devant un adjectif (expensive), on utilise no matter how.'
      },
      {
        question: 'Quel mot équivaut à "no matter where" ?',
        options: ['whatever', 'whoever', 'wherever', 'whenever'],
        correctIndex: 2,
        explanation: 'No matter where = wherever.'
      },
      {
        question: 'Quelle phrase est correcte ?',
        options: ['However hard he tries, he fails.', 'However he tries hard, he fails.', 'No matter what he will say, ignore it.', 'No matter who you are, you can’t enter. (faux ? non, juste)'],
        correctIndex: 0,
        explanation: 'L’adverbe hard se place juste après however/no matter how, avant le sujet he.'
      },
      {
        question: 'Complétez : "___ happens, never lose hope."',
        options: ['However', 'Whatever', 'Wherever', 'Whenever'],
        correctIndex: 1,
        explanation: 'Whatever happens signifie « Quoi qu’il arrive ».'
      }
    ],
    lexicon: [
      { term: 'No matter', definition: 'Locution concessive signifiant « peu importe ».' },
      { term: 'However + adj', definition: 'Équivalent soutenu de no matter how + adjectif.' },
      { term: 'Whatever', definition: 'Pronom/déterminant concessif équivalent à no matter what.' },
      { term: 'Concessive clause', definition: 'Subordonnée indiquant qu’une circonstance n’empêche pas l’action principale.' }
    ]
  },
  {
    id: '3eme-ang-19-question-tags',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Les question tags',
    subtitle: 'Checking information and inviting agreement with accurate question tags and exceptions.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Appliquer la règle de base : phrase affirmative -> tag négatif ; phrase négative -> tag affirmatif',
      'Reprendre le bon auxiliaire et le bon pronom personnel sujet',
      'Connaître les exceptions majeures (I am, Let’s, impératif, nobody/nothing, never/seldom)'
    ],
    memo: [
      'Règle générale : (+) -> (-)  |  (-) -> (+), avec le même auxiliaire (ou do/does/did) + pronom.',
      'Exceptions : I am -> aren’t I?  |  Let’s -> shall we?  |  Impératif -> will you?',
      'Mots négatifs cachés (never, seldom, nobody, nothing) -> tag AFFIRMATIF !'
    ],
    sections: [
      {
        title: '1. La règle générale des question tags',
        body: [
          'Un question tag est une petite question ajoutée en fin de phrase (« n’est-ce pas ? »). Si la phrase est affirmative, le tag est négatif (contraction obligatoire : isn’t, doesn’t, didn’t) ; si elle est négative, le tag est affirmatif.',
          'Le tag reprend toujours l’auxiliaire de la phrase (be, have, can, will...) et transforme le sujet en pronom personnel : "Fatou can swim, can’t she?" Si le verbe est au Present Simple ou Past Simple sans auxiliaire, on utilise do/does/did : "Moussa lives in Tamba, doesn’t he?"'
        ],
        table: {
          headers: ['Cas particulier', 'Exemple', 'Tag attendu'],
          rows: [
            ['I am ...', 'I am late', 'aren’t I?'],
            ['Let’s ...', 'Let’s revise together', 'shall we?'],
            ['Impératif', 'Close the door', 'will you? (ou won’t you?)'],
            ['Nobody / Everyone', 'Nobody called / Everyone came', 'did they? / didn’t they?'],
            ['Nothing / Something', 'Nothing is wrong', 'is it?'],
            ['Never / Hardly / Seldom', 'She never complains', 'does she? (tag affirmatif)']
          ]
        }
      },
      {
        title: '2. Attention aux sujets indéfinis et mots négatifs',
        body: [
          'Les pronoms everyone, everybody, someone, nobody se reprennent par THEY au tag : "Everybody enjoyed the trip, didn’t they?"',
          'Everything, something, nothing se reprennent par IT. De plus, nothing, nobody, never, seldom, hardly rendent la phrase négative : le tag doit donc être AFFIRMATIF ("He hardly ever speaks, does he?").'
        ]
      },
      {
        title: '3. L’apostrophe ’d et ’s : ne pas se tromper d’auxiliaire',
        body: [
          'Méfiez-vous des contractions : "She’s tired" -> isn’t she? (be) ; "She’s finished" -> hasn’t she? (have). De même, "He’d like tea" -> wouldn’t he? (would), alors que "He’d left" -> hadn’t he? (had).'
        ],
        callout: {
          type: 'warning',
          title: 'I am ... -> aren’t I?',
          text: 'C’est l’exception la plus célèbre : "I am your friend, aren’t I?" (jamais *amn’t I*).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-19-1',
        title: 'Exercice 1 : Tags classiques',
        prompt: 'Ajoutez le question tag : 1) You didn’t see him, ___? 2) Awa speaks Pulaar, ___? 3) We will succeed, ___?',
        solution: '1) did you? 2) doesn’t she? 3) won’t we?'
      },
      {
        id: 'ex-3e-ang-19-2',
        title: 'Exercice 2 : Exceptions et pronoms indéfinis',
        prompt: 'Ajoutez le question tag : 1) Let’s start the meeting, ___? 2) Nobody knows the password, ___? 3) I’m right, ___?',
        solution: '1) shall we? 2) do they? (nobody est négatif et se reprend par they). 3) aren’t I?'
      },
      {
        id: 'ex-3e-ang-19-3',
        title: 'Exercice 3 : Contractions ’s et ’d',
        prompt: 'Ajoutez le question tag : 1) She’s been to Ziguinchor, ___? 2) You’d rather stay, ___?',
        solution: '1) hasn’t she? 2) wouldn’t you?'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "Let’s help our parents today, ___?"',
        options: ['will we', 'shall we', 'aren’t we', 'do we'],
        correctIndex: 1,
        explanation: 'Après Let’s, le tag est toujours shall we?.'
      },
      {
        question: 'Complétez : "She never arrives late, ___?"',
        options: ['doesn’t she', 'does she', 'is she', 'did she'],
        correctIndex: 1,
        explanation: 'Never rend la phrase négative : le tag est affirmatif (does she?).'
      },
      {
        question: 'Complétez : "Everyone passed the test, ___?"',
        options: ['didn’t he', 'didn’t they', 'did they', 'wasn’t it'],
        correctIndex: 1,
        explanation: 'Everyone se reprend par they dans le question tag.'
      },
      {
        question: 'Complétez : "I am on the list, ___?"',
        options: ['amn’t I', 'isn’t I', 'aren’t I', 'don’t I'],
        correctIndex: 2,
        explanation: 'I am appelle le tag irrégulier aren’t I?.'
      }
    ],
    lexicon: [
      { term: 'Question tag', definition: 'Courte question en fin de phrase pour vérifier ou demander confirmation.' },
      { term: 'Polarity', definition: 'Opposition positif/négatif entre la phrase et son tag.' },
      { term: 'Indefinite pronoun', definition: 'Pronom comme everybody ou nobody repris par they au tag.' },
      { term: 'Contraction', definition: 'Forme abrégée obligatoire dans un tag négatif (isn’t, won’t).' }
    ]
  },
  {
    id: '3eme-ang-20-gerunds',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'Le gérondif (The Gerunds)',
    subtitle: 'Using V-ing as a noun, after prepositions and after specific verbs vs to-infinitive.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Employer le gérondif (V-ing) en position de sujet ou de complément nominal',
      'Appliquer la règle absolue : toute préposition (of, in, without, before, after, to préposition) est suivie de V-ing',
      'Distinguer les verbes suivis du gérondif (enjoy, avoid, finish) des verbes suivis de to + BV (want, decide, hope)'
    ],
    memo: [
      'Préposition + V-ing : without saying, instead of sleeping, good at drawing.',
      'Verbes + V-ing : enjoy, avoid, finish, mind, suggest, keep, can’t stand.',
      'Locutions avec to prépositionnel + V-ing : look forward to, be used to, get used to.'
    ],
    sections: [
      {
        title: '1. Le gérondif : un verbe qui fonctionne comme un nom',
        body: [
          'Le gérondif se forme avec base verbale + -ing (reading, swimming, planting). Il peut être sujet d’une phrase ("Reading develops vocabulary" — le verbe qui suit est au singulier) ou complément d’objet ("I enjoy playing football").'
        ]
      },
      {
        title: '2. Après toute préposition et certaines expressions',
        body: [
          'En anglais, après une préposition (about, after, before, by, for, in, of, on, without), un verbe se met OBLIGATOIREMENT au gérondif : "He left without saying goodbye." / "Thank you for helping me."',
          'Il en va de même après les expressions : it’s no use / it’s worth ("This book is worth reading"), can’t help ("I can’t help laughing"), look forward to et be used to ("She is used to waking up early").'
        ],
        table: {
          headers: ['Catégorie', 'Mots déclencheurs', 'Exemple'],
          rows: [
            ['Sujet', 'V-ing en tête de phrase', 'Smoking harms your health.'],
            ['Après préposition', 'by, without, after, for, of, at', 'You learn by practicing.'],
            ['Verbes + V-ing', 'enjoy, avoid, finish, suggest, mind', 'Would you mind opening the window?'],
            ['To préposition + V-ing', 'be used to, look forward to', 'I’m used to walking to school.']
          ]
        }
      },
      {
        title: '3. Gérondif vs Infinitif (Stop, Remember, Forget)',
        body: [
          'Certains verbes changent de sens selon qu’ils sont suivis de V-ing ou de to + BV. "He stopped smoking" = il a arrêté de fumer (définitivement) ; "He stopped to smoke" = il s’est arrêté dans sa marche pour fumer.',
          '"I remember locking the door" = je me souviens l’avoir fermée (passé) ; "Remember to lock the door" = n’oublie pas de la fermer (futur).'
        ],
        callout: {
          type: 'warning',
          title: 'Used to vs Be used to',
          text: '"I used to live in Louga" (habitude passée -> + BV), mais "I am used to living in Dakar" (être habitué à -> + V-ing).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-20-1',
        title: 'Exercice 1 : Gérondif ou Infinitif ?',
        prompt: 'Complétez : 1) Avoid ___ (make) the same mistake. 2) She decided ___ (study) law. 3) Before ___ (leave), turn off the fan.',
        solution: '1) making (avoid + V-ing). 2) to study (decide + to + BV). 3) leaving (après préposition before).'
      },
      {
        id: 'ex-3e-ang-20-2',
        title: 'Exercice 2 : Be used to vs Used to',
        prompt: 'Complétez : "At first the heat was hard, but now we are used to ___ (work) in the afternoon."',
        solution: 'working (be used to + V-ing).'
      },
      {
        id: 'ex-3e-ang-20-3',
        title: 'Exercice 3 : Stop + V-ing vs Stop + to',
        prompt: 'Expliquez la différence : a) Moussa stopped talking. b) Moussa stopped to talk to me.',
        solution: 'a) Moussa s’est tu (a cessé de parler). b) Moussa s’est arrêté (de marcher/travailler) pour me parler.'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "She left the room without ___ a word."',
        options: ['say', 'to say', 'saying', 'said'],
        correctIndex: 2,
        explanation: 'Without est une préposition : elle impose le gérondif (saying).'
      },
      {
        question: 'Complétez : "Would you mind ___ down?"',
        options: ['sit', 'to sit', 'sitting', 'sat'],
        correctIndex: 2,
        explanation: 'Le verbe mind est toujours suivi de V-ing.'
      },
      {
        question: 'Complétez : "This film is really worth ___."',
        options: ['watch', 'to watch', 'watching', 'watched'],
        correctIndex: 2,
        explanation: 'L’expression be worth est suivie du gérondif.'
      },
      {
        question: 'Complétez : "I am used to ___ early for school."',
        options: ['wake up', 'waking up', 'woke up', 'waken up'],
        correctIndex: 1,
        explanation: 'Be used to + V-ing signifie « avoir l’habitude de ».'
      }
    ],
    lexicon: [
      { term: 'Gerund', definition: 'Forme en -ing utilisée comme nom (sujet, objet ou après préposition).' },
      { term: 'Prepositional to', definition: 'Mot to ayant valeur de préposition (look forward to, be used to) et exigeant V-ing.' },
      { term: 'Be worth', definition: 'Expression signifiant « valoir la peine de », suivie du gérondif.' },
      { term: 'To-infinitive', definition: 'Forme to + base verbale exigée après want, hope, decide.' }
    ]
  },
  {
    id: '3eme-ang-21-word-building',
    classId: '3eme',
    subjectId: 'anglais',
    title: 'La formation des mots (Word Building)',
    subtitle: 'Expanding vocabulary using prefixes, suffixes and word-family transformations for the BFEM.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Former des contraires avec les préfixes négatifs (un-, in-, im-, il-, ir-, dis-, mis-)',
      'Identifier la nature grammaticale attendue dans une phrase (nom, verbe, adjectif, adverbe)',
      'Utiliser les suffixes courants pour dériver des noms (-tion, -ment, -ness, -ity), adjectifs (-ful, -less, -able) et adverbes (-ly)'
    ],
    memo: [
      'Préfixes négatifs : im- devant p/b/m (impossible), il- devant l (illegal), ir- devant r (irregular).',
      'Suffixes de noms : -tion/-sion (education), -ment (development), -ness (kindness), -ity (equality).',
      'Suffixes d’adjectifs : -ful (avec : useful), -less (sans : useless), -able/-ible, -ous, -al.'
    ],
    sections: [
      {
        title: '1. Les préfixes : modifier le sens sans changer la classe',
        body: [
          'Un préfixe se place au début du mot. Les préfixes un-, in-, dis- forment généralement le contraire : happy -> unhappy, correct -> incorrect, agree -> disagree.',
          'Devant m, p ou b, in- devient im- (impolite, impatient) ; devant l, il devient il- (illiterate) ; devant r, il devient ir- (irresponsible). Le préfixe mis- indique une erreur ("misunderstand"), re- une répétition ("rewrite") et over- un excès ("overpopulated").'
        ],
        table: {
          headers: ['Classe cible', 'Suffixes fréquents', 'Exemples'],
          rows: [
            ['Nom (action/état)', '-tion, -ment, -ness, -ity, -ance', 'pollute -> pollution ; dark -> darkness'],
            ['Nom (personne)', '-er, -or, -ist, -ian', 'teach -> teacher ; science -> scientist'],
            ['Adjectif', '-ful, -less, -able, -ous, -al', 'care -> careful / careless ; danger -> dangerous'],
            ['Adverbe', '-ly (adj + ly)', 'quick -> quickly ; happy -> happily'],
            ['Verbe', '-ize, -ify, -en, en-', 'wide -> widen ; courage -> encourage']
          ]
        }
      },
      {
        title: '2. Les suffixes : changer la nature grammaticale',
        body: [
          'Au BFEM, l’exercice de Word Formation donne un mot entre parenthèses qu’il faut transformer selon sa place dans la phrase. Repérez d’abord la fonction manquante :',
          'Après the / a / an / my + [mot] + of -> il faut souvent un NOM ("the protection of forests"). Entre a/the et un nom, ou après be / very -> il faut un ADJECTIF ("a successful student"). Pour modifier un verbe ou un adjectif -> il faut un ADVERBE en -ly ("She answered politely").'
        ]
      },
      {
        title: '3. Pièges d’orthographe lors de la dérivation',
        body: [
          'Quand un adjectif se termine par consonne + -y, le -y devient -i devant -ly ou -ness : happy -> happily / happiness. Certains mots changent de radical : strong -> strength, deep -> depth, high -> height, succeed -> success -> successful.'
        ],
        callout: {
          type: 'tip',
          title: 'Méthode en 3 étapes au BFEM',
          text: '1) Identifier la nature attendue (nom, adj, adv, verbe). 2) Vérifier si le sens de la phrase demande un contraire (préfixe négatif). 3) Vérifier le singulier/pluriel et l’orthographe.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-ang-21-1',
        title: 'Exercice 1 : Transformer le mot entre parenthèses',
        prompt: 'Complétez : 1) Good (educate) is the key to (develop). 2) Driving too fast is very (danger). 3) He spoke (clear) during the debate.',
        solution: '1) education ; development. 2) dangerous. 3) clearly.'
      },
      {
        id: 'ex-3e-ang-21-2',
        title: 'Exercice 2 : Former les contraires',
        prompt: 'Donnez le contraire à l’aide d’un préfixe : possible, responsible, literate, honest, patient.',
        solution: 'impossible, irresponsible, illiterate, dishonest, impatient.'
      },
      {
        id: 'ex-3e-ang-21-3',
        title: 'Exercice 3 : -ful ou -less ?',
        prompt: 'Complétez avec careful ou careless : "Because of his ___ driving, he almost caused an accident."',
        solution: 'careless (imprudent).'
      }
    ],
    quiz: [
      {
        question: 'Quel préfixe forme le contraire de "responsible" ?',
        options: ['un-', 'in-', 'ir-', 'il-'],
        correctIndex: 2,
        explanation: 'Devant r, le préfixe négatif s’assimile en ir- : irresponsible.'
      },
      {
        question: 'Complétez : "The ___ (protect) of the environment concerns everyone."',
        options: ['protective', 'protection', 'protectly', 'unprotect'],
        correctIndex: 1,
        explanation: 'Après The et devant of, la phrase attend un nom : protection.'
      },
      {
        question: 'Quel adjectif vient du verbe "succeed" ?',
        options: ['succeedful', 'success', 'successful', 'successfully'],
        correctIndex: 2,
        explanation: 'Succeed (verbe) -> success (nom) -> successful (adjectif) -> successfully (adverbe).'
      },
      {
        question: 'Quel suffixe signifie « sans » ?',
        options: ['-ful', '-less', '-ness', '-ment'],
        correctIndex: 1,
        explanation: 'Le suffixe -less exprime l’absence (homeless = sans abri, careless = sans attention).'
      }
    ],
    lexicon: [
      { term: 'Prefix', definition: 'Élément placé devant un radical pour en modifier le sens (un-, dis-, re-).' },
      { term: 'Suffix', definition: 'Élément ajouté à la fin d’un mot pour changer sa classe grammaticale.' },
      { term: 'Root word', definition: 'Mot de base ou radical à partir duquel on forme une famille de mots.' },
      { term: 'Adverb of manner', definition: 'Adverbe souvent formé en -ly précisant comment se déroule l’action.' }
    ]
  }
];
