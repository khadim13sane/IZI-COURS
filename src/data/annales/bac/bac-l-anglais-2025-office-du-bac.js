/**
 * BAC 2025, Anglais LV1, séries L'1 · L2 · L1a · L1b, 1er groupe, session normale de juillet
 * (Office du Baccalauréat, code 2025GL07NA0112).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2025/epreuve__Epreuve-Ang-LVI-1erGr__2025-07_anglais-lv1.pdf
 *   scripts/pdfs/officedubac/2025/corrige__Corrige-Ang-LVI-1erGr__2025-07_corrige-anglais-lv1.pdf
 * Dans le texte original, « they » (l. 10) et « it » (l. 12) sont soulignés ; la numérotation des lignes
 * (5, 10, 15, 20) n'est pas reproduite, les paragraphes sont numérotés [1] à [5].
 * Ne pas confondre avec l'épreuve de remplacement d'octobre (code 2025GL07RA0112), qui est un autre sujet.
 */
const r = String.raw;

export const BAC_L_ANGLAIS_2025_OFFICE = {
  id: 'bac-l-anglais-2025-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Terminale L’1 · L2 · L1a · L1b',
  seriesCodes: ['L1', 'L2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2025 — Anglais LV1 L’1-L2-L1a-L1b · 1er groupe (Office du Bac)',
  durationMinutes: 180,
  durationLabel: '3 heures',
  coefficient: 4,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session 2025, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète d’Anglais LV1 (3 h) : texte sur l’éviction des vendeurs ambulants du marché Petersen à Dakar, Comprehension (8 marks), Linguistic and Communicative Competence (6 marks) et Writing (6 marks), avec la clé de correction officielle (Answer key).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2025',
    groupe: 'Épreuve du 1er groupe',
    code: '2025GL07NA0112',
    duree: '3 heures',
    series: 'L’1 – L2 (coef. 4) · L1a (coef. 2) · L1b (coef. 3)',
    coef: 'Langue vivante I',
    discipline: 'A N G L A I S',
    notice: 'Barème officiel : I. Comprehension 8 marks · II. Linguistic and Communicative Competence 6 marks · III. Writing 6 marks.'
  },
  readingText: {
    title: 'Street vendors and urban development in Dakar',
    paragraphs: [
      'Since the beginning of 2023, Dakar’s police have evicted around 3,000 street vendors from Petersen Market, reaching other regions in Senegal. The reason behind these evictions is the current urban development projects aiming at cleaning up the country and achieving the government’s Zero Waste Program goals (Programme Zéro Déchet), launched in 2019. In an address to the Nation on December 31, 2019, the president called for “a national mobilization against insalubrity and anarchic occupation of the streets.”',
      'However, street vendors claim that if the authorities refuse to let them work in the streets, they should provide better vending sites. They accuse national and local authorities of lack of transparency and having failed to include street vendors so far in the decision-making process, even though they are significant actors in the social fabric.',
      'The authorities have proposed financial compensation based on a census contested by street vendors because it seems to exclude most of them. In addition, the authorities are proposing to relocate them to recently built shopping centres, which are poorly accessible to street vendors’ traditional customers given the geographic location.',
      'The street vendors’ organizations are committed to working together to federate and speak on behalf of all their members to avoid obstacles in future mobilizations seeking to defend their rights.',
      'To find a way out of the crisis, street vendors have already identified private plots of land for sale in several locations around the city, where they could carry on with their work. Through the Platform of Informal Sector Actors, they have requested city authorities’ support to purchase the land. However, so far, negotiations with the authorities have resulted in unfulfilled promises. Numerous case studies conducted have shown that forced evictions are counterproductive.'
    ],
    source: 'Adapted from : https://www.wiego.org'
  },
  exercises: [
    {
      id: 'bac-l-ang25o-comprehension',
      title: 'I. COMPREHENSION',
      pointsLabel: '8 marks',
      parts: [
        {
          title: 'A. Find in the text the equivalent of the French statement.',
          points: '1 × 1 = 1 mark',
          statement: 'French statement : « Ils reprochent aux dirigeants de n’avoir pas fait preuve de clarté. »',
          questions: [{ num: '1.', text: 'Equivalent in the text : ……………………………………………………' }]
        },
        {
          title: 'B. Complete this chart with adequate information from paragraph 1.',
          points: '0.5 × 4 = 2 marks',
          statement: 'Chart : « Urban Development Projects » — Two purposes (2 and 3) · Two causes for evicting street vendors (4 and 5).',
          questions: [
            { num: '2.', text: 'Purpose 1 : ……………………………………………………' },
            { num: '3.', text: 'Purpose 2 : ……………………………………………………' },
            { num: '4.', text: 'Cause for evicting street vendors 1 : ……………………………………………………' },
            { num: '5.', text: 'Cause for evicting street vendors 2 : ……………………………………………………' }
          ]
        },
        {
          title: 'C. Complete the passage with adequate words or phrases from the indicated paragraphs.',
          points: '0.5 × 4 = 2 marks',
          statement:
            'Most Senegalese youths have no qualification. Thus, they find it difficult to get decent jobs in town. Consequently, they illegally occupy roads, public places and sidewalks in (6) …………… (parag. 1) areas. To solve this problem, the government has launched a program to remove these unwanted (7) …………… (parag. 2) from the streets and proposes to relocate them. In response to this measure, their association asks for (8) …………… (parag. 3). The population positively appreciates this decision. However, they think this might be (9) …………… (parag. 5) if there is no sustainable monitoring.',
          questions: [
            { num: '6.', text: '(parag. 1) : ……………' },
            { num: '7.', text: '(parag. 2) : ……………' },
            { num: '8.', text: '(parag. 3) : ……………' },
            { num: '9.', text: '(parag. 5) : ……………' }
          ]
        },
        {
          title: 'D. These statements are FALSE. Justify them with relevant information from the text.',
          points: '1 × 2 = 2 marks',
          questions: [
            {
              num: '10.',
              text: 'The government launched the urban development projects in collaboration with all the street vendors. Justification : ……………………………………………………'
            },
            {
              num: '11.',
              text: 'After the mass eviction, streets and sidewalks were totally cleared, making the programme successful. Justification : ……………………………………………………'
            }
          ]
        },
        {
          title: 'E. Say who or what the underlined words refer to.',
          points: '0.5 × 2 = 1 mark',
          questions: [
            { num: '12.', text: '« they » (paragraph 2) = ……………………………' },
            { num: '13.', text: '« it » (paragraph 3) = ……………………………' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'A. English equivalent',
          points: '1 mark',
          items: [
            { ref: '1.', body: 'They accuse national and local authorities of having shown a total lack of transparency.', bareme: '1 mark' }
          ]
        },
        {
          label: 'B. Information transfer',
          points: '0.5 × 4 = 2 marks',
          items: [
            { ref: '2.', body: 'cleaning up the country', bareme: '0.5' },
            { ref: '3.', body: 'achieving the government’s Zero Waste Program goals', bareme: '0.5' },
            { ref: '4.', body: 'the insalubrity', bareme: '0.5' },
            { ref: '5.', body: 'the anarchic occupation of the streets', bareme: '0.5' }
          ]
        },
        {
          label: 'C. Cloze passage',
          points: '0.5 × 4 = 2 marks',
          items: [
            { ref: '6.', body: 'urban', bareme: '0.5' },
            { ref: '7.', body: 'vendors', bareme: '0.5' },
            { ref: '8.', body: 'compensation', bareme: '0.5' },
            { ref: '9.', body: 'counterproductive', bareme: '0.5' }
          ]
        },
        {
          label: 'D. False statements / Justifications',
          points: '1 × 2 = 2 marks',
          items: [
            {
              ref: '10.',
              body: 'They accuse national and local authorities … having failed to include street vendors so far in the decision-making process.',
              bareme: '1 mark'
            },
            {
              ref: '11.',
              body: 'Yet, numerous case studies conducted have shown that forced evictions are counterproductive.',
              bareme: '1 mark'
            }
          ]
        },
        {
          label: 'E. References',
          points: '0.5 × 2 = 1 mark',
          items: [
            { ref: '12.', body: 'street vendors', bareme: '0.5' },
            { ref: '13.', body: 'financial compensation', bareme: '0.5' }
          ]
        }
      ]
    },
    {
      id: 'bac-l-ang25o-linguistic',
      title: 'II. LINGUISTIC AND COMMUNICATIVE COMPETENCE',
      pointsLabel: '6 marks',
      parts: [
        {
          title: 'F. Fill in the gaps with words derived from the ones in brackets.',
          points: '0.5 × 4 = 2 marks',
          statement:
            'Residents of urban areas are always complaining about the anarchic occupation of the streets. The government has initiated some measures to (14) …………… (solution) the problem. In this regard, they have proposed the (15) …………… (relocate) of street vendors. Much to their great surprise, the street vendors contested this measure in a (16) …………… (defend) manner invoking a lack of transparency and the fact of not being associated in the decision-making process. They have reacted this way because they believe the government’s approach is (17) …………… (question).',
          questions: [
            { num: '14.', text: 'solution → ……………' },
            { num: '15.', text: 'relocate → ……………' },
            { num: '16.', text: 'defend → ……………' },
            { num: '17.', text: 'question → ……………' }
          ]
        },
        {
          title: 'G. This is an extract of an interview between a journalist and the president of the street vendors’ association about the crisis. Complete it meaningfully.',
          points: '0.5 × 4 = 2 marks',
          statement: [
            'Journalist : How do you welcome the Zero Waste Program initiated by the government ?',
            'Street vendor : The (18) …………… concerning the street vendors haven’t been discussed over by both parties. So, we can’t accept them !',
            'Journalist : (19) For what reasons …………………………… ?',
            'Street vendor : It is necessary to relocate us in adequate areas before (20) …………… (plan) any eviction procedures.',
            'Journalist : The government has already identified a site for you, but most of you refuse to go there. What’s wrong with that site ?',
            'Street vendor : In fact, there is no harm in going there, but we would rather (21) ……………………………'
          ].join('\n\n'),
          questions: [
            { num: '18.', text: '……………' },
            { num: '19.', text: 'For what reasons …………………………… ?' },
            { num: '20.', text: 'plan → ……………' },
            { num: '21.', text: 'we would rather …………………………… (complete the sentence)' }
          ]
        },
        {
          title: 'H. Complete the following passage with the right prepositions from the box.',
          points: '0.5 × 4 = 2 marks',
          statement:
            'Box : on – with – for – in – from\n\nIn Dakar and its suburbs, anger is growing among street vendors. The government has decided to evict them (22) …… the streets and the sidewalks. The president of the street vendors’ association is dissatisfied (23) …… this decision. They insist they should be involved (24) …… the management of this issue. According to him, the search (25) …… a consensus is the only viable option.',
          questions: [
            { num: '22.', text: '……' },
            { num: '23.', text: '……' },
            { num: '24.', text: '……' },
            { num: '25.', text: '……' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'F. Word derivation',
          points: '0.5 × 4 = 2 marks',
          items: [
            { ref: '14.', body: 'solve', bareme: '0.5' },
            { ref: '15.', body: 'relocation', bareme: '0.5' },
            { ref: '16.', body: 'defensive', bareme: '0.5' },
            { ref: '17.', body: 'questionable', bareme: '0.5' }
          ]
        },
        {
          label: 'G. Dialogue completion',
          points: '0.5 × 4 = 2 marks',
          items: [
            { ref: '18.', body: 'measures / decisions', bareme: '0.5' },
            { ref: '19.', body: 'Any relevant answer', bareme: '0.5' },
            { ref: '20.', body: 'planning', bareme: '0.5' },
            { ref: '21.', body: 'Any relevant answer', bareme: '0.5' }
          ]
        },
        {
          label: 'H. Using prepositions',
          points: '0.5 × 4 = 2 marks',
          items: [
            { ref: '22.', body: 'from', bareme: '0.5' },
            { ref: '23.', body: 'with', bareme: '0.5' },
            { ref: '24.', body: 'in', bareme: '0.5' },
            { ref: '25.', body: 'for', bareme: '0.5' }
          ]
        }
      ]
    },
    {
      id: 'bac-l-ang25o-writing',
      title: 'III. WRITING',
      pointsLabel: '6 marks',
      introBlock: r`Choose ONE topic and write about 200 words on it.

**TOPIC 1** : Modu, a taxi driver, strongly believes that street vendors must stop selling on sidewalks and street corners. Amadu, a vendor, disagrees with him. Write down their conversation.

**TOPIC 2** : The number of street vendors has considerably increased over the past few years. Are you for or against evicting them from the streets? Develop your arguments in about 200 words.`,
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
