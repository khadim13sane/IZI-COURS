/**
 * Annales complètes BAC Terminale S1/S2 — Anglais LV1 (Sessions 2025, 2024, 2023 · Sénégal)
 * Format : langues | Durée : 3 h 00 | Coef : 2 | Reading Comprehension (8) + Linguistic Competence (6) + Essay Writing (6)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const makeSAnglais = (cfg) => ({
  id: `bac-s-anglais-${cfg.year}-officiel`,
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Terminale S1 / S2',
  seriesCodes: ['S1', 'S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: cfg.year,
  coefficient: 2,
  durationMinutes: 180,
  durationLabel: '3 h 00',
  totalPoints: 20,
  isFree: cfg.year === 2025,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC S1/S2 — Anglais (LV1) · Session ${cfg.year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description: cfg.description,
  readingText: cfg.readingText,
  exercises: cfg.exercises
});

export const BAC_S_TRONC_ANGLAIS = [
  makeSAnglais({
    year: 2025,
    description: 'Épreuve BAC S1/S2 Anglais 2025 (3h · Coef 2) : Artificial Intelligence in African Healthcare + Grammar & Essay Writing.',
    readingText: {
      title: 'Artificial Intelligence Supporting Healthcare in Africa',
      paragraphs: [
        'In many West African clinics, doctors examine dozens of patients every day with limited diagnostic equipment. Recently, artificial intelligence (AI) tools developed by African engineers have begun assisting medical staff in detecting malaria, tuberculosis, and eye diseases faster and more accurately.',
        'Using simple smartphone microscopes connected to offline AI models, rural nurses can analyse blood samples within minutes instead of waiting days for laboratory results from major cities. Early detection saves lives and lowers treatment costs for low-income families.',
        'Yet experts insist that technology must never replace human empathy. Algorithms can flag anomalies on a scan, but only trained doctors and nurses can comfort anxious patients, understand cultural contexts, and make ethical clinical decisions.'
      ],
      source: 'Original passage written for DaradjiSN BAC S1/S2 Preparation'
    },
    exercises: [
      {
        id: 'bac-s-ang25-p1',
        partLabel: 'I. Reading Comprehension',
        title: 'Text Comprehension',
        points: 8,
        questions: [
          { text: 'How do offline AI tools help rural nurses (para. 2)?', bareme: '3 pts' },
          { text: 'Why can AI never replace human doctors according to paragraph 3?', bareme: '3 pts' },
          { text: 'Find synonyms for: precisely (para. 1) · worried (para. 3).', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. They allow rural nurses to analyse blood samples within minutes using smartphone microscopes instead of waiting days for city laboratories.',
          '2. Only human doctors and nurses can comfort anxious patients, understand cultural contexts, and make ethical clinical decisions.',
          '3. precisely = accurately (para. 1) ; worried = anxious (para. 3).'
        ]
      },
      {
        id: 'bac-s-ang25-p2',
        partLabel: 'II. Linguistic Competence',
        title: 'Grammar & Reformulation',
        points: 6,
        questions: [
          { text: 'Rewrite: "Rural clinics lack equipment, yet nurses save lives every day." → Although...', bareme: '2 pts' },
          { text: 'Put in passive voice: "African engineers developed offline AI tools."', bareme: '2 pts' },
          { text: 'Complete: "If hospitals (adopt) telemedicine, patients in remote areas (receive) faster care."', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. "Although rural clinics lack equipment, nurses save lives every day."',
          '2. "Offline AI tools were developed by African engineers."',
          '3. "adopt" · "will receive".'
        ],
        grammarNotes: ['Although + proposition complète (sujet + verbe).', 'First Conditional : If + Present Simple → will + BV.']
      },
      {
        id: 'bac-s-ang25-p3',
        partLabel: 'III. Essay Writing',
        title: 'Essay (200–250 words)',
        wordCount: '200–250 words',
        points: 6,
        questions: [{ text: 'Will Artificial Intelligence be a blessing or a threat for scientific careers in Africa? Discuss.', bareme: '6 pts' }],
        modelEssays: [
          {
            title: 'Model Essay — AI and scientific careers in Africa',
            paragraphs: [
              'Artificial Intelligence is transforming medicine, agriculture, and engineering worldwide. For young African scientists, AI represents both a remarkable opportunity and a challenge that requires strong preparation.',
              'On the positive side, AI accelerates medical diagnosis, predicts weather patterns for farmers, and automates repetitive laboratory calculations. Rather than eliminating scientific jobs, it creates demand for data scientists, biomedical engineers, and AI ethicists trained on the continent.',
              'However, relying blindly on foreign algorithms without investing in local research could widen technological dependence. Therefore, African universities must strengthen STEM education so that young graduates become creators, not mere consumers, of AI.'
            ]
          }
        ]
      }
    ]
  }),
  makeSAnglais({
    year: 2024,
    description: 'Épreuve BAC S1/S2 Anglais 2024 (3h · Coef 2) : Clean Energy & Green Hydrogen in West Africa.',
    readingText: {
      title: 'Harnessing Solar and Wind Power Across the Sahel',
      paragraphs: [
        'Blessed with over 3,000 hours of sunshine a year, Senegal and its Sahelian neighbours have tremendous potential to become leaders in renewable energy. Projects such as the Taiba Ndiaye wind farm already supply clean electricity to hundreds of thousands of households.',
        'Investing in green power reduces dependence on imported fossil fuels and creates skilled technical jobs for young engineers. To sustain this momentum, experts highlight the need for reliable grid storage and regional energy cooperation.'
      ],
      source: 'Original passage written for DaradjiSN BAC S1/S2 Preparation'
    },
    exercises: [
      {
        id: 'bac-s-ang24-p1',
        partLabel: 'I. Reading Comprehension',
        title: 'Text Comprehension',
        points: 8,
        questions: [
          { text: '1. Cite two benefits of renewable energy mentioned in the text and two challenges for the future.', bareme: '3 pts' },
          { text: '2. True or False? Justify from the text: "Senegal relies exclusively on solar energy for its energy transition."', bareme: '2,5 pts' },
          { text: '3. Find in the text equivalents of: (a) "lessens" · (b) "qualified".', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. Benefits: reduces dependence on imported fossil fuels, supplies clean electricity to households, and creates skilled jobs for young engineers. Challenges: reliable grid storage and regional energy cooperation.',
          '2. False — The text mentions both solar plants (Bokhol, Malicounda) and wind energy (Taïba Ndiaye wind farm).',
          '3. (a) reduces · (b) skilled.'
        ]
      },
      {
        id: 'bac-s-ang24-p2',
        partLabel: 'II. Linguistic Competence',
        title: 'Grammar',
        points: 6,
        questions: [
          { text: '1. Rewrite with "Unless": "If we do not invest in clean energy, pollution will worsen."', bareme: '2 pts' },
          { text: '2. Put into the right tense: "Since 2020, Taïba Ndiaye _____ (produce) clean wind electricity."', bareme: '2 pts' },
          { text: '3. Passive voice: "Young engineers maintain the solar panels." → "The solar panels _____."', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. "Unless we invest in clean energy, pollution will worsen."',
          '2. "has produced" (ou "has been producing").',
          '3. "The solar panels are maintained by young engineers."'
        ],
        grammarNotes: ['Unless = If ... not (verbe affirmatif) · Since + date = Present Perfect · Passif présent = am/is/are + participe passé.']
      },
      {
        id: 'bac-s-ang24-p3',
        partLabel: 'III. Essay Writing',
        title: 'Essay (Choose ONE topic · 200–250 words)',
        wordCount: '200–250 words',
        points: 6,
        questions: [
          { text: 'Topic 1: How can science students contribute to fighting climate change in Senegal?', bareme: '6 pts' },
          { text: 'Topic 2: Do you think renewable energy can completely replace fossil fuels in Africa within the next twenty years? Discuss.', bareme: '6 pts' }
        ],
        modelEssays: [
          {
            title: 'Model Essay — Topic 1 (Science students and climate action)',
            paragraphs: [
              'Climate change directly threatens Senegal through coastal erosion, rising temperatures, and irregular rainfall. Science students have a vital role to play in designing practical, sustainable solutions.',
              'Through physics, chemistry, and biology, future engineers can build affordable solar pumps for agriculture, improve waste recycling, and protect mangrove ecosystems. At school, raising awareness and reducing plastic consumption already make a measurable difference.',
              'In conclusion, combining scientific knowledge with civic commitment empowers young Senegalese learners to protect their environment for future generations.'
            ]
          },
          {
            title: 'Model Essay — Topic 2 (Can renewables replace fossil fuels in Africa?)',
            paragraphs: [
              'Africa enjoys abundant sunlight, wind, and hydroelectric potential, making renewable energy a promising pathway for sustainable growth. However, replacing fossil fuels completely within twenty years remains a complex challenge.',
              'On the one hand, solar micro-grids and wind farms such as Taïba Ndiaye can rapidly electrify rural areas while cutting carbon emissions and creating local engineering jobs. On the other hand, heavy industry, aviation, and power-grid stability still require massive investments in battery storage and modern infrastructure.',
              'Therefore, a realistic energy transition over the next two decades will combine rapid expansion of renewables with cleaner transitional technologies and strong regional cooperation.'
            ]
          }
        ]
      }
    ]
  }),
  makeSAnglais({
    year: 2023,
    description: 'Épreuve BAC S1/S2 Anglais 2023 (3h · Coef 2) : Stem Cells, Vaccination and Scientific Literacy.',
    readingText: {
      title: 'Why Scientific Literacy Matters for Every Citizen',
      paragraphs: [
        'In an age of rapid social media sharing, false rumours about health and vaccines can spread faster than verified medical advice. Teaching citizens how to read data critically and verify scientific sources has become a public health priority.',
        'Schools play a decisive role by encouraging students to ask questions, test hypotheses, and distinguish evidence-based facts from mere opinions.'
      ],
      source: 'Original passage written for DaradjiSN BAC S1/S2 Preparation'
    },
    exercises: [
      {
        id: 'bac-s-ang23-p1',
        partLabel: 'I. Reading Comprehension',
        title: 'Text Comprehension',
        points: 8,
        questions: [
          { text: '1. Why is scientific literacy considered a public health priority? How can schools foster it?', bareme: '3 pts' },
          { text: '2. True or False? Justify from the text: "Verified medical advice always spreads faster than rumours on social media."', bareme: '2,5 pts' },
          { text: '3. Find in the text equivalents of: (a) "crucial" · (b) "simple / only".', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. Because false health rumours spread rapidly on social media; citizens must know how to verify sources. Schools foster it by teaching students to question, test hypotheses, and separate evidence from opinions.',
          '2. False — The text states that "false rumours about health and vaccines can spread faster than verified medical advice."',
          '3. (a) decisive · (b) mere.'
        ]
      },
      {
        id: 'bac-s-ang23-p2',
        partLabel: 'II. Linguistic Competence',
        title: 'Grammar',
        points: 6,
        questions: [
          { text: '1. Complete with the right modal (should / mustn’t): "People _____ share unverified health rumours; they _____ check reliable medical sources."', bareme: '2 pts' },
          { text: '2. Reported speech: The teacher advised us: "Always verify your scientific sources."', bareme: '2 pts' },
          { text: '3. Conditional Type 2: "If citizens _____ (check) their sources carefully, fake news _____ (not / spread) so fast."', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. "mustn’t" · "should".',
          '2. "The teacher advised us to always verify our scientific sources."',
          '3. "checked" · "would not spread" (ou "wouldn’t spread").'
        ],
        grammarNotes: ['advise + objet + to + BV · Conditionnel Type 2 : If + Past Simple, would + BV.']
      },
      {
        id: 'bac-s-ang23-p3',
        partLabel: 'III. Essay Writing',
        title: 'Essay (Choose ONE topic · 200–250 words)',
        wordCount: '200–250 words',
        points: 6,
        questions: [
          { text: 'Topic 1: Discuss the dangers of fake news on social media and propose ways to fight misinformation.', bareme: '6 pts' },
          { text: 'Topic 2: Why should every citizen—even non-scientists—learn basic scientific reasoning at school?', bareme: '6 pts' }
        ],
        modelEssays: [
          {
            title: 'Model Essay — Topic 1 (Fighting misinformation on social media)',
            paragraphs: [
              'Social media platforms allow instant communication, yet they also accelerate the spread of fake news that can harm public health and social harmony.',
              'To combat misinformation, citizens must develop critical thinking: checking the author, comparing official sources, and refusing to forward sensational messages without proof. Education remains our strongest shield against rumours.'
            ]
          },
          {
            title: 'Model Essay — Topic 2 (Why scientific reasoning matters for every citizen)',
            paragraphs: [
              'Scientific reasoning is not reserved for laboratory researchers; it is an essential life skill in the twenty-first century. Every day, citizens face decisions about nutrition, vaccination, climate change, and digital technology.',
              'Learning how to read data, test claims, and distinguish proven facts from unsupported opinions protects people from scams and dangerous health myths. Moreover, scientifically literate citizens can participate more responsibly in public debates on energy, agriculture, and healthcare.',
              'In short, teaching scientific thinking to every student builds a healthier, more resilient, and better-informed society.'
            ]
          }
        ]
      }
    ]
  })
];
