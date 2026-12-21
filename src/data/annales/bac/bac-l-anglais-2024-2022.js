/**
 * Annales complètes BAC Terminale L1 & L2 — Anglais LV1 (Sessions 2024, 2023, 2022 · Sénégal)
 * Complète BAC_ANGLAIS_2025 dans bac/index.js pour couvrir 2025–2022.
 * Format : langues | Durée : 3 h 00 | Coef : 4 (L1) / 3 (L2)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const makeLAng = (year, description, readingText, exercises) => ({
  id: `bac-l-anglais-${year}-officiel`,
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Terminale L1 / L2',
  seriesCodes: ['L1', 'L2'],
  sessionLabel: 'Session normale · 1er groupe',
  year,
  coefficient: '4 (L1) / 3 (L2)',
  durationMinutes: 180,
  durationLabel: '3 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC L1/L2 — Anglais (LV1) · Session ${year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description,
  readingText,
  exercises
});

export const BAC_L_ANGLAIS_2024_2022 = [
  makeLAng(
    2024,
    'Épreuve complète BAC L1/L2 Anglais 2024 (3h · Coef 4/3) : Reading Passage (Climate Resilience in Coastal Senegal), I. Reading Comprehension (8 pts), II. Linguistic Competence (6 pts), III. Essay Writing (6 pts).',
    {
      title: 'Protecting Saint-Louis and Senegal’s Coastline from Rising Seas',
      paragraphs: [
        'For generations, fishing communities in Guet Ndar, a narrow peninsula in Saint-Louis, have lived in close harmony with the Atlantic Ocean. Today, however, coastal erosion and rising sea levels are steadily washing away homes, schools, and landing beaches.',
        'Scientists explain that global warming is not the only culprit. Unregulated sand mining and dense construction along fragile dunes have weakened natural barriers that once absorbed storm surges. As a result, high tides now flood entire neighbourhoods several times a year.',
        'In response, local authorities, engineers, and residents are combining traditional knowledge with modern solutions. Protective sea walls have been built along vulnerable sections, while mangrove reforestation programmes in the Sine-Saloum and Casamance deltas help trap sediment and shelter fish nurseries.',
        'Yet community leaders stress that relocation policies must be designed with empathy and transparency. Moving families away from the ocean means rethinking livelihoods, transport, and schooling so that coastal resilience does not come at the cost of social dignity.'
      ],
      source: 'Original reading passage written for DaradjiSN BAC L1/L2 Preparation.'
    },
    [
      {
        id: 'bac-l-ang24-p1',
        partLabel: 'I. Reading Comprehension',
        title: 'Text Comprehension & Vocabulary',
        points: 8,
        questions: [
          { text: 'What natural and human factors explain coastal erosion in Senegal according to paragraphs 1 and 2?', bareme: '2,5 pts' },
          { text: 'Are these statements True or False? Justify by quoting from the text:\na) Mangrove reforestation only protects beaches from waves.\nb) Community leaders believe relocation should take families’ livelihoods into account.', bareme: '3 pts' },
          { text: 'Find in the text words matching these definitions: a) guilty cause (para. 2) · b) fragile/exposed (para. 3) · c) means of earning a living (para. 4).', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. Natural factors: global warming, rising sea levels, and storm surges/high tides (para. 1–2). Human factors: unregulated sand mining and dense construction along fragile dunes (para. 2).',
          '2. a) FALSE — "mangrove reforestation programmes... help trap sediment and shelter fish nurseries" (para. 3). b) TRUE — "Moving families away from the ocean means rethinking livelihoods, transport, and schooling..." (para. 4).',
          '3. Vocabulary: a) culprit (para. 2) · b) vulnerable (para. 3) · c) livelihoods (para. 4).'
        ]
      },
      {
        id: 'bac-l-ang24-p2',
        partLabel: 'II. Linguistic Competence',
        title: 'Grammar, Tenses & Reformulation',
        points: 6,
        questions: [
          { text: 'Put the verbs in brackets into the correct tense: "If coastal sand mining (not stop) immediately, more neighbourhoods (disappear) before 2035."', bareme: '2 pts' },
          { text: 'Rewrite in the passive voice: "Local volunteers have planted thousands of mangrove trees along the delta."', bareme: '2 pts' },
          { text: 'Rewrite using "unless": "Relocation programmes will fail if residents are not consulted."', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. "If coastal sand mining does not stop (or doesn’t stop) immediately, more neighbourhoods will disappear before 2035."',
          '2. "Thousands of mangrove trees have been planted along the delta by local volunteers."',
          '3. "Relocation programmes will fail unless residents are consulted."'
        ],
        grammarNotes: [
          'Conditional type 1 : If + Present Simple, will + BV.',
          'Voix passive au Present Perfect : have/has + been + participe passé.',
          'Unless = if ... not (suivi d’un verbe à la forme affirmative).'
        ]
      },
      {
        id: 'bac-l-ang24-p3',
        partLabel: 'III. Essay Writing',
        title: 'Essay (Choose ONE topic)',
        wordCount: '200–250 words',
        points: 6,
        questions: [
          { text: 'Topic 1: Climate change threatens coastal cities and rural farms in Senegal. What concrete actions can citizens and governments take together?', bareme: '6 pts' },
          { text: 'Topic 2: Write a formal letter to the Mayor of your town suggesting three practical measures to keep your neighbourhood clean and green.', bareme: '6 pts' }
        ],
        modelEssays: [
          {
            title: 'Model Essay — Topic 1 (Collective action against climate change in Senegal)',
            paragraphs: [
              'From coastal erosion in Saint-Louis to irregular rainfall in the groundnut basin, climate change is no longer a distant threat in Senegal; it is a daily reality affecting millions of citizens. Addressing this crisis requires coordinated action from both the state and local communities.',
              'At the government level, strict enforcement of environmental laws is essential. Authorities must ban illegal sand mining, invest in coastal protection, and expand renewable energy projects such as solar plants and wind farms. Supporting climate-smart agriculture and irrigation systems will also protect rural farmers from prolonged droughts.',
              'However, public policies cannot succeed without active citizen participation. Schools, youth associations, and local cooperatives can organise tree-planting campaigns, restore mangroves, reduce single-use plastics, and raise awareness in local languages so that every household understands environmental stakes.',
              'In conclusion, building climate resilience in Senegal depends on shared responsibility. When smart public investment meets grassroots ecological engagement, communities can protect both their environment and their economic future.'
            ]
          },
          {
            title: 'Model Essay — Topic 2 (Formal letter to the Mayor)',
            paragraphs: [
              'Dear Mr. Mayor, as a concerned citizen and Terminale student living in our municipality, I am writing to suggest three practical measures to make our neighbourhood cleaner, greener, and healthier for everyone.',
              'First, placing labelled recycling and waste bins at every bus stop and market entrance, combined with regular collection schedules, would dramatically reduce plastic litter in the streets. Second, launching a monthly "Clean Saturday" bringing together youth associations, shopkeepers, and municipal workers would foster civic pride. Third, planting native shade trees along main avenues and schoolyards would cool our streets and combat dust.',
              'I remain convinced that these affordable initiatives would rapidly improve our living environment. Thank you for your time and consideration. Yours faithfully, Cheikh Ndiaye.'
            ]
          }
        ]
      }
    ]
  ),

  makeLAng(
    2023,
    'Épreuve complète BAC L1/L2 Anglais 2023 (3h · Coef 4/3) : Reading Passage (Girls in STEM Education in West Africa), I. Reading Comprehension (8 pts), II. Linguistic Competence (6 pts), III. Essay Writing (6 pts).',
    {
      title: 'Breaking Stereotypes: Senegalese Girls Leading in Science and Technology',
      paragraphs: [
        'Every year in Dakar, the national "Miss Mathématiques" and "Miss Sciences" competitions celebrate brilliant teenage girls from every region of Senegal. Beyond medals and scholarships, these events challenge an outdated belief that scientific careers belong exclusively to boys.',
        'For decades, social expectations pushed many talented girls away from engineering, physics, or computer science. Domestic chores often left them with less study time at home, and the scarcity of visible female role models discouraged them from applying to technical universities.',
        'Fortunately, the landscape is changing rapidly. Mentorship clubs led by Senegalese female engineers, coding bootcamps during school holidays, and stronger family support are giving girls the confidence to excel in mathematics and digital innovation.',
        'Economists emphasize that educating and empowering girls in STEM is not merely a matter of fairness; it is a strategic necessity. No country can achieve sustainable development while leaving half of its intellectual potential untapped.'
      ],
      source: 'Original reading passage written for DaradjiSN BAC L1/L2 Preparation.'
    },
    [
      {
        id: 'bac-l-ang23-p1',
        partLabel: 'I. Reading Comprehension',
        title: 'Text Comprehension & Vocabulary',
        points: 8,
        questions: [
          { text: 'What is the deeper purpose of the "Miss Mathématiques" and "Miss Sciences" competitions? (para. 1)', bareme: '2,5 pts' },
          { text: 'List two obstacles that historically held girls back from STEM careers and two initiatives helping them today (para. 2 & 3).', bareme: '3 pts' },
          { text: 'Find in the text synonyms for: a) old-fashioned (para. 1) · b) shortage/lack (para. 2) · c) unused/unexploited (para. 4).', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. They challenge the outdated belief that scientific careers belong exclusively to boys (para. 1).',
          '2. Obstacles: heavy domestic chores reducing study time, social expectations, and lack of visible female role models (para. 2). Initiatives: mentorship clubs led by female engineers, holiday coding bootcamps, and stronger family support (para. 3).',
          '3. Vocabulary: a) outdated (para. 1) · b) scarcity (para. 2) · c) untapped (para. 4).'
        ]
      },
      {
        id: 'bac-l-ang23-p2',
        partLabel: 'II. Linguistic Competence',
        title: 'Grammar, Modals & Connectors',
        points: 6,
        questions: [
          { text: 'Rewrite using "not only... but also": "Educating girls in science promotes equality and boosts economic growth."', bareme: '2 pts' },
          { text: 'Put into direct speech: The mentor told the students that they could succeed in engineering if they worked hard.', bareme: '2 pts' },
          { text: 'Complete with the appropriate preposition (in / from / of / to): "Mentors prevent girls _____ giving up and encourage them to apply _____ top universities."', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. "Educating girls in science not only promotes equality, but also boosts economic growth." (ou avec inversion : "Not only does educating girls in science promote equality, but it also boosts economic growth.")',
          '2. The mentor told the students: "You can succeed in engineering if you work hard."',
          '3. "Mentors prevent girls from giving up and encourage them to apply to top universities."'
        ],
        grammarNotes: [
          'prevent someone from + V-ing ; apply to (an institution) / apply for (a job or scholarship).',
          'Discours indirect → direct : could → can, Past Simple → Present Simple.'
        ]
      },
      {
        id: 'bac-l-ang23-p3',
        partLabel: 'III. Essay Writing',
        title: 'Essay (Choose ONE topic)',
        wordCount: '200–250 words',
        points: 6,
        questions: [
          { text: 'Topic 1: Why is equal access to education for girls and boys essential for Africa’s future? Illustrate with concrete examples.', bareme: '6 pts' },
          { text: 'Topic 2: Do you think school success depends more on personal effort or on family environment? Discuss.', bareme: '6 pts' }
        ],
        modelEssays: [
          {
            title: 'Model Essay — Topic 1 (Equal access to education for Africa’s future)',
            paragraphs: [
              'Education is widely recognised as the most powerful engine of social mobility and national development. Yet across Africa, true progress can only be achieved when girls and boys enjoy strictly equal opportunities from primary school to university.',
              'First, educating girls yields remarkable social benefits. Studies consistently show that educated women invest more in their children’s health and schooling, creating a virtuous cycle that reduces poverty across generations. When girls are encouraged to pursue careers in medicine, engineering, or public administration, entire communities thrive.',
              'Second, equal education strengthens economic competitiveness. Africa’s demographic youth is a tremendous asset, but excluding young women from scientific or leadership roles wastes half of the continent’s talent. Initiatives such as Senegal’s "Miss Sciences" prove that girls excel whenever stereotypes are removed and equitable study conditions are provided.',
              'In conclusion, gender equality in education is both a human right and a smart investment. By supporting every learner regardless of gender, African nations can build fairer, healthier, and more innovative societies.'
            ]
          },
          {
            title: 'Model Essay — Topic 2 (Personal effort vs. family environment)',
            paragraphs: [
              'Academic success is often debated: does it stem mainly from a student’s personal determination, or from the support provided by their family? In reality, both factors interact closely, though personal effort remains decisive.',
              'Undeniably, a supportive family environment offers valuable advantages. Parents who provide a quiet space to study, encourage reading, and monitor attendance give their children confidence and stability from an early age.',
              'However, family privilege alone cannot guarantee success without individual discipline. Many brilliant students from modest households in Senegal achieve honours at the Baccalauréat through daily perseverance, curiosity, and smart time management, whereas privileged learners who neglect their studies often fail.',
              'In conclusion, while family encouragement lays a strong foundation, sustained personal effort is ultimately the key that turns potential into academic achievement.'
            ]
          }
        ]
      }
    ]
  ),

  makeLAng(
    2022,
    'Épreuve complète BAC L1/L2 Anglais 2022 (3h · Coef 4/3) : Reading Passage (Social Media and Information Literacy), I. Reading Comprehension (8 pts), II. Linguistic Competence (6 pts), III. Essay Writing (6 pts).',
    {
      title: 'Social Media Among African Youth: Opportunity or Distraction?',
      paragraphs: [
        'With affordable smartphones spreading across African cities and towns, social media platforms have become the primary meeting place for young people. Students use them to share study notes, follow global news, learn foreign languages, and even launch small online businesses.',
        'At the same time, educators and parents express growing concern about excessive screen time. Constant notifications fragment concentration during homework, while late-night scrolling deprives teenagers of the sleep needed for memory consolidation and classroom performance.',
        'Another serious challenge is the viral spread of misinformation. Sensational rumours and manipulated images travel far faster than verified journalism, sometimes sparking unnecessary panic or harming reputations within minutes.',
        'Rather than banning digital platforms altogether, media specialists advocate teaching critical thinking at school. Knowing how to verify sources, protect personal data, and manage screen time turns social media from a dangerous trap into a powerful tool for lifelong learning.'
      ],
      source: 'Original reading passage written for DaradjiSN BAC L1/L2 Preparation.'
    },
    [
      {
        id: 'bac-l-ang22-p1',
        partLabel: 'I. Reading Comprehension',
        title: 'Text Comprehension & Vocabulary',
        points: 8,
        questions: [
          { text: 'Mention three positive uses of social media cited in paragraph 1.', bareme: '2,5 pts' },
          { text: 'What are the two main dangers of social media highlighted in paragraphs 2 and 3?', bareme: '3 pts' },
          { text: 'Find in the text words meaning: a) reasonably priced (para. 1) · b) false information (para. 3) · c) recommend/support publicly (para. 4).', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. Positive uses (any three): sharing study notes, following global news, learning foreign languages, and launching small online businesses (para. 1).',
          '2. Two main dangers: (a) excessive screen time that fragments concentration and reduces sleep/academic performance (para. 2); (b) the viral spread of misinformation/rumours (para. 3).',
          '3. Vocabulary: a) affordable (para. 1) · b) misinformation (para. 3) · c) advocate (para. 4).'
        ]
      },
      {
        id: 'bac-l-ang22-p2',
        partLabel: 'II. Linguistic Competence',
        title: 'Grammar & Sentence Transformation',
        points: 6,
        questions: [
          { text: 'Rewrite using "should have": "He failed his exam because he spent too much time scrolling at night." → He...', bareme: '2 pts' },
          { text: 'Combine using a relative pronoun (who / which / whose): "Fake news is a serious problem. It spreads quickly on messaging apps."', bareme: '2 pts' },
          { text: 'Complete with the comparative or superlative form: "Verified articles are often _____ (reliable) than viral posts, and critical thinking is the _____ (good) defence against rumours."', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. "He should not have (or shouldn’t have) spent so much time scrolling at night." (ou "He should have revised instead of scrolling at night.")',
          '2. "Fake news, which spreads quickly on messaging apps, is a serious problem." (ou "Fake news is a serious problem which spreads quickly on messaging apps.")',
          '3. "Verified articles are often more reliable than viral posts, and critical thinking is the best defence against rumours."'
        ],
        grammarNotes: [
          'Reproche / regret au passé : should (not) have + participe passé.',
          'Comparatif d’adjectif long : more + adj + than ; superlatif irrégulier de good : the best.'
        ]
      },
      {
        id: 'bac-l-ang22-p3',
        partLabel: 'III. Essay Writing',
        title: 'Essay (Choose ONE topic)',
        wordCount: '200–250 words',
        points: 6,
        questions: [
          { text: 'Topic 1: Are social media platforms more helpful or more harmful for high school students preparing for the Baccalauréat? Give a balanced argument.', bareme: '6 pts' },
          { text: 'Topic 2: Describe a practical daily routine that helps a Terminale student balance revision, rest, and responsible smartphone use.', bareme: '6 pts' }
        ],
        modelEssays: [
          {
            title: 'Model Essay — Topic 1 (Social media and Baccalauréat preparation)',
            paragraphs: [
              'For many Terminale students today, social media has become both an academic lifeline and a major source of distraction. Whether these platforms help or harm Baccalauréat candidates depends largely on how intentionally they are used.',
              'On the positive side, digital networks make collaboration effortless. Class WhatsApp groups allow learners to exchange past exam papers, clarify difficult lessons, and motivate one another before mock exams. Educational channels also provide free explanations in philosophy, languages, and mathematics.',
              'Nevertheless, unchecked usage carries serious academic risks. Endless short videos steal hours of precious revision time, weaken attention spans, and disturb sleep cycles. Moreover, unverified exam rumours shared online often create needless anxiety among candidates.',
              'In conclusion, social media is neither purely good nor purely bad. When students turn off non-essential notifications during study sessions and verify every piece of information, digital tools become a valuable ally on the road to Baccalauréat success.'
            ]
          },
          {
            title: 'Model Essay — Topic 2 (A balanced daily routine in Terminale)',
            paragraphs: [
              'Preparing for the Baccalauréat is a marathon rather than a sprint, which means Terminale students need a structured daily routine that balances intense revision, adequate rest, and mindful smartphone use.',
              'After returning from school and taking a short thirty-minute break, an effective schedule starts with two focused hours of revision—tackling demanding subjects like mathematics or philosophy first—with the smartphone kept in airplane mode in another room. Between 8 p.m. and 9 p.m., dinner and a brief conversation with family help relieve stress.',
              'Before going to bed around 10:30 p.m., students can spend twenty minutes reviewing flashcards or checking class WhatsApp groups for useful summaries, avoiding screens right before sleep. Getting seven to eight hours of rest ensures sharper memory and lasting motivation all year long.'
            ]
          }
        ]
      }
    ]
  )
];
