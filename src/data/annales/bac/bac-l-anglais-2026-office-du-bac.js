/**
 * BAC 2026, Anglais LV1, séries L’1 · L2 · L1a · L1b, 1er groupe, session normale (Office du Baccalauréat, code 2026GL07NA0112).
 * Transcription de l'épreuve et de l'answer key officielles :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-Ang-LV1-1erGr__2026-06_ANGLAIS-LV-1-1ER-GR-2026.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Corr-Ang-LV1-1erGr__2026-06_CORRIGE-ANG-LV1-1ER-GR-26.pdf
 * Concordance vérifiée : même code 2026GL07NA0112 sur l'épreuve et sur l'answer key (l'épreuve de remplacement d'octobre est un autre sujet).
 * Dans le texte original, « This » (l. 15) et « the country » (l. 23) sont soulignés ; la numérotation des lignes n'est pas reproduite,
 * les paragraphes sont numérotés [1] à [4].
 */
const r = String.raw;

export const BAC_L_ANGLAIS_2026_OFFICE = {
  id: 'bac-l-anglais-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Terminale L’1 · L2 · L1a · L1b',
  seriesCodes: ['L1', 'L2'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2026 — Anglais LV1 L’1-L2-L1a-L1b · 1er groupe (Office du Bac)',
  durationMinutes: 180,
  durationLabel: '3 heures',
  coefficient: 4,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète d’Anglais LV1 (3 h) : texte sur la stratégie numérique du Sénégal (« New Deal Technologique »), Reading Comprehension (8 marks), Linguistic and Communicative Competence (6 marks) et Writing (6 marks), avec l’answer key officielle.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GL07NA0112',
    duree: '3 heures',
    series: 'L’1 – L2 (coef. 4) · L1a (coef. 2) · L1b (coef. 3)',
    coef: 'Langue vivante I',
    discipline: 'A N G L A I S',
    notice: 'Barème officiel : I. Reading Comprehension 8 marks · II. Linguistic and Communicative Competence 6 marks · III. Writing 6 marks.'
  },
  readingText: {
    title: 'Senegal’s digital strategy : the “New Deal Technologique”',
    paragraphs: [
      'Senegal has initiated an ambitious digital strategy known as the “New Deal Technologique,” aiming at transforming the country into a regional and international tech centre by 2034. With a projected budget of US$1.7 billion, the country struggles to improve its presence in Africa’s digital economy.',
      'The digital strategy is based on four main priorities. The first is focused on achieving digital sovereignty, which involves reducing dependence on foreign technologies while promoting local innovation. This includes ameliorating cybersecurity, developing data centres, and ensuring long-term technological independence. The second priority is the digitisation of the public services. The Senegalese government aims at digitising 90% of public services by 2034, making these services more accessible and efficient for citizens. The third priority is the expansion of the digital economy. Key initiatives will include improving internet access, fostering tech entrepreneurship, and integrating Artificial Intelligence. Various sectors, such as agriculture, healthcare, and education, will experience significant digital transformations. The final priority is positioning Senegal as a leader in Africa’s tech industry. This will be achieved by attracting foreign investments and nourishing local technological enterprises.',
      'To reach these goals, the government has developed a complete Digital Master Plan including 12 major programmes and 50 key projects. This plan emphasizes the importance of safeguarding critical infrastructure, establishing a robust system, and supporting tech start-ups. There is also a focus on digitising the informal economy.',
      'By 2034, Senegal aims at achieving 95% affordable internet coverage, generate over 150,000 direct jobs, and establish more than 500 certified tech start-ups. The goal is to elevate the country’s position among Africa’s digital service exporters from 12th to one of the top three positions. Nearly all government services will be available digitally, and 80% of the population will actively use these services. Furthermore, the strategy includes training 100,000 digital professionals, with 90% achieving industry-recognised certifications and ensuring that all sensitive data is stored within Senegal’s borders.'
    ],
    source: 'Adapted from : https://broadcastmediaafrica.com, February 27, 2025'
  },
  exercises: [
    {
      id: 'bac-l-ang26o-comprehension',
      title: 'I. READING COMPREHENSION',
      pointsLabel: '8 marks',
      parts: [
        {
          title: 'A. Read the indicated paragraphs to complete this passage with the equivalents of the words in brackets.',
          points: '0.5 × 4 = 2 marks',
          statement:
            'Senegal has launched an audacious initiative known as the ‘New Deal Technologique’ to (ameliorate) = …………… (parag. 1) the digital infrastructures and support the development of the tech sector. This plan includes strong partnership with (external) = …………… (parag. 2) investors and aims at encouraging the creation of (new companies) = …………… (parag. 3). It also seeks to push the limits of what is possible by expanding digital services beyond current (frontiers) = …………… (parag. 4) making technologies more accessible.',
          questions: [
            { num: '1.', text: 'ameliorate (parag. 1) = ……………' },
            { num: '2.', text: 'external (parag. 2) = ……………' },
            { num: '3.', text: 'new companies (parag. 3) = ……………' },
            { num: '4.', text: 'frontiers (parag. 4) = ……………' }
          ]
        },
        {
          title: 'B. Read paragraphs 1 and 2 to complete this table with adequate information.',
          points: '0.5 × 4 = 2 marks',
          statement: 'Table : « The New Deal Technologique » — Objective of the Project (5) · One priority of the Project (6) · Two domains which will benefit from the digital changes (7 and 8).',
          questions: [
            { num: '5.', text: 'Objective of the Project : ……………' },
            { num: '6.', text: 'One priority of the Project : ……………' },
            { num: '7.', text: 'Domain which will benefit from the digital changes (1) : ……………' },
            { num: '8.', text: 'Domain which will benefit from the digital changes (2) : ……………' }
          ]
        },
        {
          title: 'C. Both statements are TRUE. Justify them with relevant passages from the text.',
          points: '1 × 2 = 2 marks',
          questions: [
            { num: '9.', text: 'Senegal attempts to be among Africa’s top countries in terms of digitisation. Justification : ……………' },
            { num: '10.', text: 'Senegal’s administration intends to computerise most of its civil administration. Justification : ……………' }
          ]
        },
        {
          title: 'D. Read paragraphs 3 and 4 to complete this sentence appropriately.',
          points: '1 × 1 = 1 mark',
          questions: [{ num: '11.', text: 'To achieve its digital strategy objectives, Senegal has …………………………………………………' }]
        },
        {
          title: 'E. What do these words refer to in the text?',
          points: '0.5 × 2 = 1 mark',
          questions: [
            { num: '12.', text: '« This » (parag. 2) : ……………' },
            { num: '13.', text: '« the country » (parag. 4) : ……………' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'A. Finding words similar in meaning',
          points: '0.5 × 4 = 2 marks',
          items: [
            { ref: '1.', body: 'improve', bareme: '0.5' },
            { ref: '2.', body: 'foreign', bareme: '0.5' },
            { ref: '3.', body: 'start-ups', bareme: '0.5' },
            { ref: '4.', body: 'borders', bareme: '0.5' }
          ]
        },
        {
          label: 'B. Table completion',
          points: '0.5 × 4 = 2 marks',
          items: [
            { ref: '5.', body: '‘…transforming the country into a regional and international tech centre by 2034.’', bareme: '0.5' },
            { ref: '6.', body: 'achieving digital sovereignty / digitisation of the public services / the expansion of the digital economy', bareme: '0.5' },
            { ref: '7.', body: 'agriculture', bareme: '0.5' },
            { ref: '8.', body: 'healthcare / education', bareme: '0.5' }
          ]
        },
        {
          label: 'C. True statements / Justifications',
          points: '1 × 2 = 2 marks',
          items: [
            { ref: '9.', body: '‘…the country struggles to improve its presence in Africa’s digital economy.’ / ‘The goal is to elevate the country’s position among Africa’s digital service exporters from 12th to one of the top three positions.’', bareme: '1 mark' },
            { ref: '10.', body: '‘The Senegalese government aims at digitising 90% of public services by 2034.’', bareme: '1 mark' }
          ]
        },
        {
          label: 'D. Sentence completion',
          points: '1 mark',
          items: [{ ref: '11.', body: '‘…developed a complete Digital Master Plan including 12 major programmes and 50 key projects.’', bareme: '1 mark' }]
        },
        {
          label: 'E. References',
          points: '0.5 × 2 = 1 mark',
          items: [
            { ref: '12.', body: '‘…positioning Senegal as a leader in Africa’s tech industry.’', bareme: '0.5' },
            { ref: '13.', body: 'Senegal', bareme: '0.5' }
          ]
        }
      ]
    },
    {
      id: 'bac-l-ang26o-linguistic',
      title: 'II. LINGUISTIC AND COMMUNICATIVE COMPETENCE',
      pointsLabel: '6 marks',
      parts: [
        {
          title: 'F. Complete this passage with the right prepositions from the box below. One does not apply.',
          points: '0.5 × 4 = 2 marks',
          statement:
            'Box : to – by – of – in – for\n\n‘The New Deal Technologique’ is based on innovation and digital transformation. It represents one of the major responses to the challenges created (14) …… globalisation. New technologies are developed (15) …… economic growth and social inclusion. In fact, many countries invest (16) …… technology to improve education, health, and public services. Today, information is globally shared and people are able to work at home thanks (17) …… technology.',
          questions: [
            { num: '14.', text: '……' },
            { num: '15.', text: '……' },
            { num: '16.', text: '……' },
            { num: '17.', text: '……' }
          ]
        },
        {
          title: 'G. Fill in the gaps in this passage with the appropriate words derived from the ones in brackets.',
          points: '0.5 × 4 = 2 marks',
          statement:
            '‘The New Deal Technologique’ aims at transforming modern economies by reducing excessive (18) …………… (reliant) on imported digital solutions. Public services are being (19) …………… (digital) improved by the government. These reforms intend to (20) …………… (strength) national capacities and promote sustainable development. As a result, (21) …………… (technology) innovation will play a central role in economic growth, education, and international competitiveness.',
          questions: [
            { num: '18.', text: 'reliant → ……………' },
            { num: '19.', text: 'digital → ……………' },
            { num: '20.', text: 'strength → ……………' },
            { num: '21.', text: 'technology → ……………' }
          ]
        },
        {
          title: 'H. This is an extract of a conversation between Ngagne and Mbène. Complete it meaningfully.',
          points: '0.5 × 4 = 2 marks',
          statement: [
            'Ngagne : Have you noticed how much ‘The New Deal Technologique’ is being discussed in Senegal ?',
            'Mbène : Yes, indeed. It has become a key strategy for economic development. I believe it can (22) …………… our economy and reduce our dependence on traditional sectors.',
            'Ngagne : Definitely. It can significantly transform the country, (23) …………… ?',
            'Mbène : Of course. Moreover, by (24) …………… (digitalise) public services, the government will increase transparency and efficiency.',
            'Ngagne : I strongly believe that if ‘The New Deal Technologique’ is well implemented, it can help Senegal (25) …………………………………………………'
          ].join('\n\n'),
          questions: [
            { num: '22.', text: 'I believe it can …………… our economy' },
            { num: '23.', text: 'It can significantly transform the country, …………… ?' },
            { num: '24.', text: 'by …………… (digitalise) public services' },
            { num: '25.', text: 'it can help Senegal ……………………………' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'F. Using prepositions',
          points: '0.5 × 4 = 2 marks',
          items: [
            { ref: '14.', body: 'by', bareme: '0.5' },
            { ref: '15.', body: 'for', bareme: '0.5' },
            { ref: '16.', body: 'in', bareme: '0.5' },
            { ref: '17.', body: 'to', bareme: '0.5' }
          ]
        },
        {
          label: 'G. Word derivation',
          points: '0.5 × 4 = 2 marks',
          items: [
            { ref: '18.', body: 'reliance', bareme: '0.5' },
            { ref: '19.', body: 'digitally', bareme: '0.5' },
            { ref: '20.', body: 'strengthen', bareme: '0.5' },
            { ref: '21.', body: 'technological', bareme: '0.5' }
          ]
        },
        {
          label: 'H. Dialogue completion',
          points: '0.5 × 4 = 2 marks',
          items: [
            { ref: '22.', body: 'improve / enhance / ameliorate / modernise / develop / boost or any other relevant answer', bareme: '0.5' },
            { ref: '23.', body: 'can’t it ?', bareme: '0.5' },
            { ref: '24.', body: 'digitalising', bareme: '0.5' },
            { ref: '25.', body: 'Any relevant answer', bareme: '0.5' }
          ]
        }
      ]
    },
    {
      id: 'bac-l-ang26o-writing',
      title: 'III. WRITING',
      pointsLabel: '6 marks',
      introBlock: r`Choose one topic and write about 200 words on it.

**Topic 1** : Senegal has initiated an ambitious digital strategy known as ‘The New Deal Technologique’. However, the Minister of Education has restricted students’ use of cellphone in schools. Write an email to him in which you explain the importance of using this electronic gadget in education.

**Topic 2** : Two students are discussing the use of Artificial Intelligence in schools. The first believes that AI can help them learn better, but the second disagrees. Write down their conversation.`,
      inkSolution: [
        {
          label: 'Writing : grille de notation officielle',
          points: '6 marks',
          items: [
            { body: 'Presentation', bareme: '1 mark' },
            { body: 'Topic understanding', bareme: '1 mark' },
            { body: 'Coherence', bareme: '1 mark' },
            { body: 'Relevance', bareme: '1 mark' },
            { body: 'Accuracy', bareme: '1 mark' },
            { body: 'Originality', bareme: '1 mark' }
          ]
        }
      ]
    }
  ]
};
