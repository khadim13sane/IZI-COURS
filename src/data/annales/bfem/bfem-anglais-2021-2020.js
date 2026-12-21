/**
 * Annales complètes BFEM 3ème — Anglais LV1 (Sessions 2021, 2020 · Sénégal)
 * Format : langues | Durée : 2 h 00 | Coef : 2 | Reading Comprehension (8) + Linguistic Competence (6) + Essay Writing (6)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

export const BFEM_ANGLAIS_2021 = {
  id: 'bfem-anglais-2021-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2021,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Anglais (LV1) · Session 2021',
  sourceNotice: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  description:
    'Épreuve complète d’Anglais BFEM 2021 (20 pts) : Reading Comprehension (Clean Water and Hygiene), Linguistic Competence et Essay Writing.',
  readingText: {
    title: 'Clean Water and Hygiene in Rural Communities',
    paragraphs: [
      'Access to safe drinking water is one of the most important foundations of good health. In the past, women and children in several remote villages had to walk kilometres every morning to fetch water from open wells.',
      'Recently, community boreholes powered by solar pumps have been built in many districts of Louga and Kaffrine. Clean water is now available near homes and schools, saving precious hours that children can devote to their studies.',
      'Alongside water access, school health clubs teach simple hygiene habits: washing hands with soap before meals, keeping water containers covered, and sleeping under mosquito nets to prevent malaria.',
      'Local nurses confirm that waterborne diseases have dropped sharply since these projects began. Prevention, as the proverb says, is always better than cure.'
    ],
    source: 'Original reading passage written for DaradjiSN BFEM Preparation'
  },
  exercises: [
    {
      id: 'bfem-ang-21-p1',
      partLabel: 'I. Reading Comprehension',
      title: 'Compréhension du texte',
      points: 8,
      questions: [
        { text: 'True or False? Justify: a) Solar-powered boreholes save time for schoolchildren. b) Waterborne diseases have increased recently.', bareme: '2 pts' },
        { text: 'Cite three hygiene habits taught by school health clubs (para. 3).', bareme: '4 pts' },
        { text: 'Find in the text synonyms of: 1) distant (para. 1) · 2) fallen (para. 4).', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1a. True. Justification (para. 2): "saving precious hours that children can devote to their studies".',
        '1b. False. Justification (para. 4): "waterborne diseases have dropped sharply".',
        '2. Washing hands with soap before meals, keeping water containers covered, and sleeping under mosquito nets (para. 3).',
        '3. Synonyms: distant = remote (para. 1) ; fallen = dropped (para. 4).'
      ]
    },
    {
      id: 'bfem-ang-21-p2',
      partLabel: 'II. Linguistic Competence',
      title: 'Grammar & Vocabulary',
      points: 6,
      questions: [
        { text: 'Choose the right linking word (because / although / so): "Clean water is near the school, _____ pupils arrive on time. They stay healthy _____ they wash their hands regularly."', bareme: '2 pts' },
        { text: 'Put into the right tense: "Before the borehole (be) built, villagers (walk) long distances every day."', bareme: '2 pts' },
        { text: 'Form nouns from these verbs: prevent → _____ ; educate → _____.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. "so" (conséquence) · "because" (cause).',
        '2. "was" · "walked" (Simple Past, habitude révolue dans le passé).',
        '3. prevent → prevention ; educate → education.'
      ],
      grammarNotes: [
        'so introduit une conséquence ; because introduit une cause.',
        'Suffixe -tion pour former de nombreux noms à partir de verbes.'
      ]
    },
    {
      id: 'bfem-ang-21-p3',
      partLabel: 'III. Essay Writing',
      title: 'Production écrite (Choose ONE topic)',
      wordCount: '120–150 words',
      points: 6,
      questions: [
        { text: 'Topic 1: "Prevention is better than cure." Explain how young people can stay healthy every day.', bareme: '6 pts' },
        { text: 'Topic 2: Write a letter to the mayor of your town asking for clean water taps and dustbins in your neighbourhood.', bareme: '6 pts' }
      ],
      modelEssays: [
        {
          title: 'Model Essay — Topic 1 (Prevention is better than cure)',
          paragraphs: [
            'Good health is the greatest treasure a person can have, and staying healthy begins with simple daily prevention rather than waiting to fall ill.',
            'First, personal hygiene is vital: washing hands with soap before eating and drinking clean water protect us from infections. Second, eating balanced meals with local fruits, vegetables, and cereals gives our bodies the energy needed to study well. Finally, regular exercise and sleeping under a mosquito net keep both body and mind strong.',
            'In short, healthy habits cost very little, yet they protect our future and help us succeed at school.'
          ]
        },
        {
          title: 'Model Essay — Topic 2 (Formal letter to the Mayor)',
          paragraphs: [
            'Dear Mr. Mayor, I am writing on behalf of the young residents of our neighbourhood in Pikine to respectfully request the installation of public clean water taps and additional dustbins in our streets.',
            'Currently, several families have to walk a long distance to fetch drinking water, and the lack of rubbish bins leads to piles of plastic waste near the school gate, especially during the rainy season. This situation creates serious health risks such as malaria and stomach infections.',
            'Installing two water fountains and six covered dustbins would greatly improve hygiene and protect children’s health. Thank you in advance for your attention to our request. Yours sincerely, Awa Diop.'
          ]
        }
      ]
    }
  ]
};

export const BFEM_ANGLAIS_2020 = {
  id: 'bfem-anglais-2020-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2020,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Anglais (LV1) · Session 2020',
  sourceNotice: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  description:
    'Épreuve complète d’Anglais BFEM 2020 (20 pts) : Reading Comprehension (School Sports and Team Spirit), Linguistic Competence et Essay Writing.',
  readingText: {
    title: 'The Power of School Sports and Team Spirit',
    paragraphs: [
      'Every Saturday morning, the sports field of CEM Demba Diop in Mbour echoes with laughter and encouragement. Boys and girls gather to play football, basketball, and athletics under the guidance of their physical education teachers.',
      'For many pupils, school sports are much more than physical exercise. On the pitch, teammates learn to communicate clearly, trust one another, and respect the referee’s decisions even during tense matches.',
      'Teachers also notice a strong link between regular sport and academic performance. Students who practise a sport manage stress better, sleep more soundly, and show greater discipline when preparing for national exams.',
      'Whether a team wins the trophy or loses by one goal, shaking hands at the end of the game reminds everyone that friendship and fair play are the true victories.'
    ],
    source: 'Original reading passage written for DaradjiSN BFEM Preparation'
  },
  exercises: [
    {
      id: 'bfem-ang-20-p1',
      partLabel: 'I. Reading Comprehension',
      title: 'Compréhension du texte',
      points: 8,
      questions: [
        { text: 'What three sports are mentioned in paragraph 1?', bareme: '2 pts' },
        { text: 'How does regular sport help students in their studies (para. 3)? Give two reasons.', bareme: '4 pts' },
        { text: 'Find in the text words meaning: 1) difficult/stressful (para. 2) · 2) connection (para. 3).', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. Football, basketball, and athletics (para. 1).',
        '2. Students who practise a sport manage stress better, sleep more soundly, and show greater discipline when preparing for exams (any two from para. 3).',
        '3. Vocabulary: difficult/stressful = tense (para. 2) ; connection = link (para. 3).'
      ]
    },
    {
      id: 'bfem-ang-20-p2',
      partLabel: 'II. Linguistic Competence',
      title: 'Grammar & Vocabulary',
      points: 6,
      questions: [
        { text: 'Complete with the correct form: "If our team (train) hard every week, we (win) the regional tournament."', bareme: '2 pts' },
        { text: 'Turn into reported speech: The coach told us: "Respect the referee and play fair."', bareme: '2 pts' },
        { text: 'Give the adverb form of these adjectives: clear → _____ ; regular → _____.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. "trains" · "will win" (First Conditional, 3e personne du singulier pour "our team").',
        '2. "The coach told us to respect the referee and play fair." (Impératif au discours indirect → tell + objet + to + BV).',
        '3. clear → clearly ; regular → regularly.'
      ],
      grammarNotes: [
        'Impératif au discours indirect : tell/ask + personne + to + base verbale.',
        'Formation des adverbes de manière : adjectif + -ly.'
      ]
    },
    {
      id: 'bfem-ang-20-p3',
      partLabel: 'III. Essay Writing',
      title: 'Production écrite (Choose ONE topic)',
      wordCount: '120–150 words',
      points: 6,
      questions: [
        { text: 'Topic 1: What is your favourite sport and why do you recommend it to other students?', bareme: '6 pts' },
        { text: 'Topic 2: Tell the story of a memorable match or race you watched or took part in.', bareme: '6 pts' }
      ],
      modelEssays: [
        {
          title: 'Model Essay — Topic 1 (My favourite sport)',
          paragraphs: [
            'My favourite sport is basketball because it combines speed, intelligence, and true team spirit. I play twice a week with my friends at school.',
            'First, basketball keeps the body strong and energetic, which helps me stay concentrated in class. Second, nobody can win a basketball game alone: you must pass the ball, defend together, and encourage teammates when they miss a shot. Finally, it teaches discipline and respect for the rules.',
            'For all these reasons, I strongly recommend basketball to every student who wants to stay fit while making lifelong friends.'
          ]
        },
        {
          title: 'Model Essay — Topic 2 (A memorable school match)',
          paragraphs: [
            'The most memorable match I ever took part in was our inter-school football final last April in Thiès. The pitch was packed with cheering students, teachers, and parents.',
            'During the first half, the opposing team scored early and defended very well. At half-time, our captain reminded us to stay calm and pass the ball quickly. Ten minutes before the end, I received a corner kick and headed the equaliser into the net, and our striker scored the winning goal in the final minute.',
            'When the referee blew the final whistle, we hugged each other with joy. That day taught me never to give up before the very last second.'
          ]
        }
      ]
    }
  ]
};
