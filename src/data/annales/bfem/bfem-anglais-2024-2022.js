/**
 * Annales complètes BFEM 3ème — Anglais LV1 (Sessions 2024, 2023, 2022 · Sénégal)
 * Format : langues | Durée : 2 h 00 | Coef : 2 | Reading Comprehension (8) + Linguistic Competence (6) + Essay Writing (6)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

export const BFEM_ANGLAIS_2024 = {
  id: 'bfem-anglais-2024-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2024,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Anglais (LV1) · Session 2024',
  sourceNotice: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  description:
    'Épreuve complète d’Anglais BFEM 2024 (20 pts) : Reading Comprehension (Girls Leading Science Clubs in Saint-Louis), Linguistic Competence et Essay Writing avec modèles.',
  readingText: {
    title: 'Girls Leading Science Clubs in Saint-Louis',
    paragraphs: [
      'Every Wednesday afternoon, the science laboratory of CEM Amadou Fara Mbodj in Saint-Louis comes alive with curiosity. A group of fifteen third-form girls gather around wooden tables to build simple electrical circuits, test water quality, and solve challenging mathematics puzzles.',
      'Only five years ago, very few female pupils chose scientific streams in high school because many believed that physics and engineering were meant mainly for boys. Today, thanks to supportive teachers and the national Miss Mathematics competition, attitudes are changing rapidly.',
      'Fatoumata, the fourteen-year-old president of the club, dreams of becoming a civil engineer. "When we explain experiments to younger students, they realise that science has no gender," she says with pride.',
      'Parents and school principals now praise the club’s impact: exam pass rates in mathematics and physics have increased by twenty percent, and more girls feel confident about pursuing scientific careers.'
    ],
    source: 'Original reading passage written for DaradjiSN BFEM Preparation'
  },
  exercises: [
    {
      id: 'bfem-ang-24-p1',
      partLabel: 'I. Reading Comprehension',
      title: 'Compréhension du texte',
      points: 8,
      questions: [
        { text: 'True or False? Justify from the text: a) The science club meets on Monday mornings. b) Exam pass rates in science have improved.', bareme: '2 pts' },
        { text: 'Answer the questions: a) Why did few girls choose scientific streams five years ago? b) What is Fatoumata’s dream job?', bareme: '4 pts' },
        { text: 'Find synonyms in the text for: 1) difficult (para. 1) · 2) quickly (para. 2).', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1a. False. Justification (para. 1): "Every Wednesday afternoon, the science laboratory... comes alive".',
        '1b. True. Justification (para. 4): "exam pass rates in mathematics and physics have increased by twenty percent".',
        '2a. Many people believed that physics and engineering were meant mainly for boys (para. 2).',
        '2b. Fatoumata dreams of becoming a civil engineer (para. 3).',
        '3. Synonyms: difficult = challenging (para. 1) ; quickly = rapidly (para. 2).'
      ]
    },
    {
      id: 'bfem-ang-24-p2',
      partLabel: 'II. Linguistic Competence',
      title: 'Grammar & Vocabulary',
      points: 6,
      questions: [
        { text: 'Put the verbs in brackets in the right tense: a) Fatoumata (join) the science club two years ago. b) Look! The girls (test) a solar circuit right now. c) Since 2021, more pupils (participate) in the Miss Sciences contest.', bareme: '3 pts' },
        { text: 'Turn into reported speech: Fatoumata said: "Science has no gender."', bareme: '1,5 pt' },
        { text: 'Fill in with the right preposition (in / at / of): "She is very good ___ mathematics and proud ___ her club ___ Saint-Louis."', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. a) joined (Simple Past avec "two years ago") ; b) are testing (Present Continuous avec "Look! ... right now") ; c) have participated (Present Perfect avec "Since 2021").',
        '2. Reported speech: "Fatoumata said that science had (or: has, vérité générale) no gender."',
        '3. Prepositions: good **at** · proud **of** · **in** Saint-Louis.'
      ],
      grammarNotes: [
        'ago + durée → Simple Past (prétérit).',
        'good at + matière/activité ; proud of + nom.',
        'Look! / right now → Present Continuous (be + V-ing).'
      ]
    },
    {
      id: 'bfem-ang-24-p3',
      partLabel: 'III. Essay Writing',
      title: 'Production écrite (Choose ONE topic)',
      wordCount: '120–150 words',
      points: 6,
      questions: [
        { text: 'Topic 1: Why should girls and boys have equal opportunities in science and technology? Give concrete reasons.', bareme: '6 pts' },
        { text: 'Topic 2: Describe a club or activity you would like to create in your school.', bareme: '6 pts' }
      ],
      modelEssays: [
        {
          title: 'Model Essay — Topic 1 (Equal opportunities in science)',
          paragraphs: [
            'Giving girls and boys equal opportunities in science and technology is essential for the progress of Senegal and Africa. Intelligence and creativity do not depend on gender.',
            'First, when girls are encouraged to study mathematics, physics, and computer science, our country doubles its pool of talented doctors, engineers, and researchers. Second, competitions such as Miss Mathematics inspire younger pupils to work hard and believe in their abilities.',
            'In conclusion, schools and families must support every student equally so that boys and girls can build a brighter, more innovative future together.'
          ]
        },
        {
          title: 'Model Essay — Topic 2 (Creating a Science & Robotics Club at school)',
          paragraphs: [
            'If I could create a new club in my school, it would be a Science and Digital Innovation Club open to all middle-school pupils, both boys and girls.',
            'We would meet every Wednesday afternoon in the library or science room to carry out simple physics experiments, practise basic coding, and prepare together for national competitions like Miss Mathematics and science fairs. Older pupils in 3ème could mentor younger students in 6ème and 5ème.',
            'Such a club would make scientific subjects lively and practical, build teamwork, and encourage students to imagine local solutions for clean energy and agriculture in Senegal.'
          ]
        }
      ]
    }
  ]
};

export const BFEM_ANGLAIS_2023 = {
  id: 'bfem-anglais-2023-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2023,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Anglais (LV1) · Session 2023',
  sourceNotice: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  description:
    'Épreuve complète d’Anglais BFEM 2023 (20 pts) : Reading Comprehension (Mangrove Forests of the Sine-Saloum Delta), Linguistic Competence et Essay Writing.',
  readingText: {
    title: 'Protecting the Mangrove Forests of the Sine-Saloum Delta',
    paragraphs: [
      'The Sine-Saloum Delta in western Senegal is famous for its winding creeks, colourful birds, and dense mangrove forests. For generations, local villages have depended on these coastal trees for fishing, oyster harvesting, and protection against ocean waves.',
      'Unfortunately, over the last decades, drought, rising salinity, and excessive wood cutting destroyed large areas of mangroves. As the trees disappeared, fish stocks declined and coastal erosion threatened nearby homes.',
      'To reverse this trend, local women’s associations, fishermen, and schoolchildren joined forces to replant millions of mangrove seedlings along the mudflats. Every rainy season, volunteers walk knee-deep in the water to plant young propagules.',
      'Today, the results are visible: fish and crabs have returned to the restored creeks, and ecotourism brings new income to the villages. Protecting nature has proved to be the best way to protect local livelihoods.'
    ],
    source: 'Original reading passage written for DaradjiSN BFEM Preparation'
  },
  exercises: [
    {
      id: 'bfem-ang-23-p1',
      partLabel: 'I. Reading Comprehension',
      title: 'Compréhension du texte',
      points: 8,
      questions: [
        { text: 'True or False? Justify: a) Mangrove trees protect villages from ocean waves. b) Only fishermen took part in replanting mangroves.', bareme: '2 pts' },
        { text: 'Answer: a) Name two causes of mangrove destruction (para. 2). b) What positive results can be seen today (para. 4)?', bareme: '4 pts' },
        { text: 'Find opposites in the text for: 1) increased (para. 2) · 2) old (para. 3).', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1a. True. Justification (para. 1): "local villages have depended on these coastal trees for... protection against ocean waves".',
        '1b. False. Justification (para. 3): "local women’s associations, fishermen, and schoolchildren joined forces".',
        '2a. Drought, rising salinity, and excessive wood cutting (any two from para. 2).',
        '2b. Fish and crabs have returned to the restored creeks, and ecotourism brings new income to the villages (para. 4).',
        '3. Opposites: increased ≠ declined (para. 2) ; old ≠ young (para. 3).'
      ]
    },
    {
      id: 'bfem-ang-23-p2',
      partLabel: 'II. Linguistic Competence',
      title: 'Grammar & Vocabulary',
      points: 6,
      questions: [
        { text: 'Rewrite in the passive voice: "Volunteers planted millions of mangrove trees."', bareme: '2 pts' },
        { text: 'Complete the conditional sentences: a) If we cut down all the trees, fish stocks (disappear). b) If I were the mayor, I (protect) every coastal forest.', bareme: '2 pts' },
        { text: 'Choose the right modal (must / mustn’t / can): "Citizens _____ throw plastic into the sea; we _____ preserve our coastline."', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. "Millions of mangrove trees were planted by volunteers."',
        '2. a) will disappear (Type 1) ; b) would protect (Type 2 : If + Past Simple → would + BV).',
        '3. "mustn’t" (interdiction) · "must" (obligation morale).'
      ],
      grammarNotes: [
        'Second Conditional (hypothèse irréelle) : If + Past Simple, subject + would + BV.',
        'mustn’t = interdiction stricte ; must = obligation.'
      ]
    },
    {
      id: 'bfem-ang-23-p3',
      partLabel: 'III. Essay Writing',
      title: 'Production écrite (Choose ONE topic)',
      wordCount: '120–150 words',
      points: 6,
      questions: [
        { text: 'Topic 1: Write a short article for your school magazine explaining how pupils can protect the environment in their town or village.', bareme: '6 pts' },
        { text: 'Topic 2: Describe a natural place in Senegal that you admire and explain why tourists should respect it.', bareme: '6 pts' }
      ],
      modelEssays: [
        {
          title: 'Model Essay — Topic 1 (School magazine article)',
          paragraphs: [
            'Protecting our environment starts with simple actions that every pupil can take at school and at home. Today, plastic waste and deforestation threaten the beauty and health of our communities.',
            'First, we must never throw bottles or plastic bags on the ground; instead, we should use dustbins and organise monthly clean-up days in our schoolyard. Second, planting and watering trees during the rainy season provides shade and fights desertification. Finally, saving water and electricity at home helps preserve precious resources.',
            'Let us remember that small daily habits, multiplied by thousands of students, can keep Senegal green and clean!'
          ]
        },
        {
          title: 'Model Essay — Topic 2 (A natural place in Senegal I admire)',
          paragraphs: [
            'One of the natural places I admire most in Senegal is the Sine-Saloum Delta, a UNESCO World Heritage site located south of Dakar. It is famous for its peaceful mangrove islands, winding bolongs, and thousands of migratory birds.',
            'Tourists love visiting the delta by pirogue to observe pelicans, dolphins, and traditional fishing villages. However, this fragile ecosystem must be deeply respected.',
            'Visitors should never leave plastic bottles in the water, disturb wildlife, or cut mangrove branches. By respecting local guides and keeping the area clean, tourists help preserve the Sine-Saloum for future generations.'
          ]
        }
      ]
    }
  ]
};

export const BFEM_ANGLAIS_2022 = {
  id: 'bfem-anglais-2022-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2022,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Anglais (LV1) · Session 2022',
  sourceNotice: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  description:
    'Épreuve complète d’Anglais BFEM 2022 (20 pts) : Reading Comprehension (Smartphones and Study Habits), Linguistic Competence et Essay Writing.',
  readingText: {
    title: 'Smartphones and Study Habits Among Teenagers',
    paragraphs: [
      'Smartphones have become everyday companions for teenagers in Dakar, Thiès, and across Senegal. With a single tap, a student can look up an English word, download a lesson summary, or exchange exercises with classmates.',
      'However, teachers warn that uncontrolled phone use can harm concentration. When notifications pop up every two minutes, a pupil who tries to revise a chapter often loses focus and ends up watching short videos late into the night.',
      'Psychologists recommend simple rules to get the best out of technology: turn off social media alerts during study sessions, keep the phone in another room before sleeping, and set a fixed daily schedule.',
      'Used wisely, a smartphone is like a pocket library; used without discipline, it quickly becomes a thief of time.'
    ],
    source: 'Original reading passage written for DaradjiSN BFEM Preparation'
  },
  exercises: [
    {
      id: 'bfem-ang-22-p1',
      partLabel: 'I. Reading Comprehension',
      title: 'Compréhension du texte',
      points: 8,
      questions: [
        { text: 'Give two educational uses of smartphones mentioned in paragraph 1.', bareme: '2,5 pts' },
        { text: 'What danger do teachers warn about (para. 2), and what two rules do psychologists recommend (para. 3)?', bareme: '3,5 pts' },
        { text: 'Explain in your own words the sentence: "a smartphone is like a pocket library" (para. 4).', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. Looking up an English word, downloading a lesson summary, or exchanging exercises with classmates (any two from para. 1).',
        '2. Danger: uncontrolled phone use harms concentration because frequent notifications distract pupils into watching videos late at night. Rules: turn off social media alerts during study sessions, keep the phone in another room before sleeping, and follow a fixed daily schedule.',
        '3. It means a smartphone gives you immediate access to thousands of lessons, dictionaries, and educational resources wherever you go.'
      ]
    },
    {
      id: 'bfem-ang-22-p2',
      partLabel: 'II. Linguistic Competence',
      title: 'Grammar & Vocabulary',
      points: 6,
      questions: [
        { text: 'Add the correct question tag: a) Smartphones are useful for studying, _____? b) She didn’t waste her time on games, _____?', bareme: '2 pts' },
        { text: 'Join with a relative pronoun (who / which / where): a) This is the app _____ helps me revise. b) Awa is a student _____ always turns off notifications.', bareme: '2 pts' },
        { text: 'Use the comparative form: "Reading a quiet book is (effective) than checking messages every minute."', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. a) aren’t they? ; b) did she?',
        '2. a) which (ou that) ; b) who (ou that).',
        '3. "more effective" (adjectif long → more + adjectif + than).'
      ],
      grammarNotes: [
        'Question tag : phrase affirmative → tag négatif ; phrase négative → tag affirmatif.',
        'Pronoms relatifs : who (personnes) ; which (choses/animaux).'
      ]
    },
    {
      id: 'bfem-ang-22-p3',
      partLabel: 'III. Essay Writing',
      title: 'Production écrite (Choose ONE topic)',
      wordCount: '120–150 words',
      points: 6,
      questions: [
        { text: 'Topic 1: Are smartphones good or bad for middle-school pupils? Discuss both sides and give your opinion.', bareme: '6 pts' },
        { text: 'Topic 2: Write a dialogue between a parent and a teenager about managing screen time before exams.', bareme: '6 pts' }
      ],
      modelEssays: [
        {
          title: 'Model Essay — Topic 1 (Smartphones for pupils)',
          paragraphs: [
            'Smartphones play a major role in the lives of middle-school students today, bringing both clear advantages and real risks.',
            'On the one hand, a smartphone is a fantastic learning tool. Pupils can read revision notes offline, practise quizzes, and ask teachers or classmates for help when they are stuck on homework. On the other hand, spending hours on social media or video games wastes valuable revision time and reduces sleep.',
            'In my opinion, smartphones are neither good nor bad by themselves: everything depends on self-discipline. If students set clear study hours and switch off distractions, smartphones become powerful allies for academic success.'
          ]
        },
        {
          title: 'Model Essay — Topic 2 (Dialogue between a parent and a teenager)',
          paragraphs: [
            'Mother: Moussa, you have been staring at your phone for over an hour! Remember that the BFEM starts in three weeks.',
            'Moussa: I know, Mum, I was just checking a maths exercise in our class group, and then I started watching short videos.',
            'Mother: That is the problem with smartphones—they easily distract you. Why don’t we make a clear agreement? You can keep your phone off during your two hours of evening revision, and use it for thirty minutes afterwards.',
            'Moussa: That sounds fair, Mum. I will leave it on the living room table while I study so I can stay focused and sleep early.'
          ]
        }
      ]
    }
  ]
};
