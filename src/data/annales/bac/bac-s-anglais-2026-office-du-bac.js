/**
 * BAC 2026, Anglais LV1, séries S1 · S2 · S1A · S2A · S4 · S5, 1er groupe, session normale (Office du Baccalauréat, code 2026GS33NA0139).
 * Transcription de l'épreuve et de l'answer key officielles :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-Ang-S-1erGr__2026-07_ANGLAIS-S-1er-gr-26.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Corr-Ang-S-1erGr__2026-07_corrige-ANGLAIS-S-1ER-GR-.pdf
 * Concordance vérifiée : l'answer key ne porte pas de code (intitulé « Drinking water ANSWER KEY ») ; la concordance est établie par le texte
 * (« Drinking water: Senegal’s Challenge »), la structure (I. 8 marks, II. 8 marks, III. 4 marks) et les 32 items identiques
 * (mêmes citations de lignes 7-9, 11-13 et 18 pour les items 5 et 6).
 * La numérotation des lignes du texte n'est pas reproduite, les paragraphes sont numérotés [1] à [4] ; ils correspondent aux lignes 1-6, 7-13, 14-17 et 18-23.
 */
const r = String.raw;

export const BAC_S_ANGLAIS_2026_OFFICE = {
  id: 'bac-s-anglais-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Terminale S1 · S2 · S1A · S2A · S4 · S5',
  seriesCodes: ['S1', 'S2'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2026 — Anglais S1-S2-S1A-S2A-S4-S5 · 1er groupe (Office du Bac)',
  durationMinutes: 120,
  durationLabel: '2 heures',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète d’Anglais (2 h) : texte sur l’accès à l’eau potable au Sénégal (« Drinking water: Senegal’s Challenge »), Reading Comprehension (8 marks), Linguistic Competence (8 marks) et Writing (4 marks), avec l’answer key officielle.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GS33NA0139',
    duree: '2 heures',
    series: 'S1 – S2 – S1A – S2A – S4 – S5',
    coef: 'Coef. 2',
    discipline: 'A N G L A I S',
    notice: 'Barème officiel : I. Reading Comprehension 8 marks · II. Linguistic Competence 8 marks · III. Writing 4 marks.'
  },
  readingText: {
    title: 'Drinking water: Senegal’s Challenge',
    paragraphs: [
      'Achieving universal access to drinking water by 2030 is the ambitious goal Senegal has set itself. For this, the country needs to guarantee access to drinking water and sanitation for all of its inhabitants, but also to ensure the sustainable management of water resources, which are essential for the well-being of the population. However, while significant progress has been made, challenges remain, particularly in terms of equity, accessibility and management of water resources, especially in rural and remote areas.',
      'Senegal has encouraging statistics on access to drinking water, particularly in urban areas, with a rate of 99% by 2022. In rural areas, the rate of access to drinking water was 96.9% in the same year, also a promising result. Despite this progress, the reality on the ground is less encouraging: water may be available, but not accessible to everybody due to high cost of the connections and equipment needed to connect to the water supply network. Moreover, the high cost per cubic meter of water and often exorbitant bills are major obstacles to universal access to water for many families.',
      'To achieve the goal mentioned above, Senegal must deploy strategies aimed at improving the management of water resources and reducing inequalities between urban and rural areas. In addition, Senegal must also continue to reduce the costs of access to water and improve the quality of services, in particular, wastewater treatment and sanitation.',
      'Overall, Senegal is well on its way to achieving universal access to drinking water by 2030, but many challenges remain. Disparities between urban and rural areas, as well as difficulties in accessing affordable and quality water, underline the importance of more equitable and sustainable management of water resources. The country must continue to strengthen its efforts to ensure reliable and equitable access to drinking water for all citizens, while working on transboundary management of this essential resource.'
    ],
    source: 'https://blue-community.net/2024/12/22/drinking-water-senegals-challenges/'
  },
  exercises: [
    {
      id: 'bac-s-ang26o-comprehension',
      title: 'I. READING COMPREHENSION',
      pointsLabel: '8 marks',
      parts: [
        {
          title: 'A. Find synonyms or equivalents for the following words in the indicated paragraphs of the text.',
          points: '2 marks',
          questions: [
            { num: '1.', text: 'Objective = …………… (Paragraph 1)' },
            { num: '2.', text: 'Expensive = …………… (Paragraph 2)' },
            { num: '3.', text: 'Ameliorate = …………… (Paragraph 3)' },
            { num: '4.', text: 'Reinforce = …………… (Paragraph 4)' }
          ]
        },
        {
          title: 'B. Circle to indicate whether the following statements are true or false then, justify by quoting from the text.',
          points: '2 marks',
          questions: [
            { num: '5.', text: 'Financial issues in Senegal are not considered an obstacle to accessing drinking water. True or False ? Justification : ……………' },
            { num: '6.', text: 'Senegal is far from reaching its goal of universal access to drinking water. True or False ? Justification : ……………' }
          ]
        },
        {
          title: 'C. Underline to indicate which of a., b., c., or d., is right, based on the text.',
          points: '2 marks',
          questions: [
            { num: '7.', text: 'Senegal aims to achieve universal access to drinking water :\na- in 2025 · b- before 2030 · c- after 2030 · d- in 2030' },
            { num: '8.', text: 'Access to drinking water in Senegal is generally :\na- higher in rural areas · b- the same in all regions · c- lower in rural areas · d- only available in the capital city' },
            { num: '9.', text: 'Indicate with a tick (√) the option a., b., c., or d., that is the right answer to the question : Overall, how is Senegal’s progress on access to drinking water ?\na- a complete failure. · b- very slow with no improvement. · c- on the right path. · d- already fully successful.' },
            { num: '10.', text: 'Show right knowledge of vocabulary with a tick (√). The opposite (antonym) of affordable in paragraph 4 is :\na- available · b- scarce · c- overpriced · d- public' }
          ]
        },
        {
          title: 'D. Fill in the table with the right information from the text.',
          points: '2 marks',
          statement:
            'Tableau : « The main objective of Senegal in the text » (11) · « Two major challenges related to water access in Senegal » (12 et 13) · « One strategy to face challenges in access to water » (14).',
          questions: [
            { num: '11.', text: 'The main objective of Senegal in the text : ……………' },
            { num: '12.', text: 'Major challenge related to water access in Senegal (1) : ……………' },
            { num: '13.', text: 'Major challenge related to water access in Senegal (2) : ……………' },
            { num: '14.', text: 'One strategy to face challenges in access to water : ……………' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'A. Synonyms or equivalents',
          points: '2 marks',
          items: [
            { ref: '1.', body: 'goal' },
            { ref: '2.', body: 'exorbitant' },
            { ref: '3.', body: 'improve' },
            { ref: '4.', body: 'strengthen' }
          ]
        },
        {
          label: 'B. True / False and justification',
          points: '2 marks',
          items: [
            { ref: '5.', body: 'False : lines 11-12 « but not accessible to everybody due to high cost of the connections and equipment needed to connect to the water supply network. » / lines 12-13 « Moreover, the high cost per cubic meter of water and often exorbitant bills are major obstacles to universal access to water for many families. »' },
            { ref: '6.', body: 'False : (lines 7, 8 and 9) « Senegal has encouraging statistics on access to drinking water, particularly in urban areas, with a rate of 99% by 2022. In rural areas, the rate of access to drinking water was 96.9% in the same year, also a promising result. » / (line 18) « Overall, Senegal is well on its way to achieving universal access to drinking water by 2030, but many challenges remain. »' }
          ]
        },
        {
          label: 'C. Multiple choice',
          points: '2 marks',
          items: [
            { ref: '7.', body: 'b- before 2030' },
            { ref: '8.', body: 'c- lower in rural areas' },
            { ref: '9.', body: 'c- on the right path' },
            { ref: '10.', body: 'c- overpriced' }
          ]
        },
        {
          label: 'D. Table completion',
          points: '2 marks',
          items: [
            { ref: '11.', body: 'achieving universal access to drinking water by 2030' },
            { ref: '12.', body: 'high cost per cubic meter' },
            { ref: '13.', body: 'exorbitant bills, or any other relevant answer from the text' },
            { ref: '14.', body: 'reduce the costs of access to water / improve the quality of services, or any other relevant answer from the text' }
          ]
        }
      ]
    },
    {
      id: 'bac-s-ang26o-linguistic',
      title: 'II. LINGUISTIC COMPETENCE',
      pointsLabel: '8 marks',
      parts: [
        {
          title: 'E. Circle to indicate the option among the words between parentheses that would make the sentence correct and meaningful.',
          points: '1.5 marks',
          questions: [
            { num: '15.', text: 'The well (where – which – that) people fetch water is far from the village.' },
            { num: '16.', text: 'The world water day is celebrated (in – on – at) March 22nd every year.' },
            { num: '17.', text: 'The village people would (better – rather – like) the Minister found solutions to the water shortage.' }
          ]
        },
        {
          title: 'F. Reformulate the sentences using the prompts provided without changing their original meaning. Item 18 is given as an example.',
          points: '1 mark',
          statement:
            '**18. Example** : Water is necessary but it is often wasted. → *Despite the necessity of water, it is often wasted.*',
          questions: [
            { num: '19.', text: 'No liquid is as precious as water. → Water is ……………' },
            { num: '20.', text: 'It’s a pity I didn’t attend the last World Water Forum. → I wish ……………' }
          ]
        },
        {
          title: 'G. Match the statements with their corresponding functions below ; 21 is given as an example.',
          points: '1.5 marks',
          statement:
            'Functions : Recommendation – Obligation – Reproach – Deduction – Possibility\n\n**21. Example** : He has stayed a whole day without drinking ; he must be thirsty now. → *Deduction*',
          questions: [
            { num: '22.', text: 'We can build reservoirs to fight against the evaporation of water in arid zones. → ……………' },
            { num: '23.', text: 'We should look for ways of desalinating sea water. → ……………' },
            { num: '24.', text: 'You should have paid your water bill earlier. → ……………' }
          ]
        },
        {
          title: 'H. Choose the right option among those between parentheses to complete the passage.',
          points: '2 marks',
          statement:
            'Universal access to drinking water means that everyone, regardless of their location or social status can obtain clean and safe water for (25) …… use (daily – day – daytime). Without access to drinking water, people are (26) …… (exposition – exposed – expose) to health risks that can affect education and productivity. However, the (27) …… (achievement – achieving – achieved) of universal access to drinking water faces many obstacles. Authorities have to find solutions because water bills are (28) …… (excessively – excessive – excess) expensive for most of the population.',
          questions: [
            { num: '25.', text: '……' },
            { num: '26.', text: '……' },
            { num: '27.', text: '……' },
            { num: '28.', text: '……' }
          ]
        },
        {
          title: 'I. Complete the following passage with the right tense or form of the verbs between parentheses.',
          points: '2 marks',
          statement:
            'Although the government (29) …… (to implement) several reforms for the last decades, access to drinking water remains imbalanced across the country. In some villages, women are used to (30) …… (to fetch) water from wells. If sufficient funds were allocated to rural infrastructures, disparities (31) …… (to reduce). It is high time authorities (32) …… (to find) solutions to put an end to this issue.',
          questions: [
            { num: '29.', text: '(to implement) ……' },
            { num: '30.', text: '(to fetch) ……' },
            { num: '31.', text: '(to reduce) ……' },
            { num: '32.', text: '(to find) ……' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'E. Choice of the right word',
          points: '1.5 marks',
          items: [
            { ref: '15.', body: 'where' },
            { ref: '16.', body: 'on' },
            { ref: '17.', body: 'rather' }
          ]
        },
        {
          label: 'F. Reformulation',
          points: '1 mark',
          items: [
            { ref: '19.', body: 'Water is the most precious liquid.' },
            { ref: '20.', body: 'I wish I had attended the last World Water Forum.' }
          ]
        },
        {
          label: 'G. Functions',
          points: '1.5 marks',
          items: [
            { ref: '22.', body: 'Possibility' },
            { ref: '23.', body: 'Recommendation' },
            { ref: '24.', body: 'Reproach' }
          ]
        },
        {
          label: 'H. Choice of the right option',
          points: '2 marks',
          items: [
            { ref: '25.', body: 'daily' },
            { ref: '26.', body: 'exposed' },
            { ref: '27.', body: 'achievement' },
            { ref: '28.', body: 'excessively' }
          ]
        },
        {
          label: 'I. Tenses and verb forms',
          points: '2 marks',
          items: [
            { ref: '29.', body: 'has implemented / has been implementing' },
            { ref: '30.', body: 'fetching' },
            { ref: '31.', body: 'would be reduced / would reduce' },
            { ref: '32.', body: 'found' }
          ]
        }
      ]
    },
    {
      id: 'bac-s-ang26o-writing',
      title: 'III. WRITING',
      pointsLabel: '4 marks',
      introBlock: r`Choose one topic only and write a text of about 200 words.

**Topic 1** : It is said that water is essential in our everyday life. Do you agree with this statement ? Write your answer in the form of an **essay** with arguments in support of your position.

**Topic 2** : You are facing a situation of water shortage in your area. As the representative of an association, write down a **letter or email** for the Mayor of your locality to inform her/him and call for solutions.

**Topic 3** : Two citizens are discussing Senegal’s ambition to reach universal access to drinking water. One thinks it is possible whereas the other thinks the contrary. Write down their **conversation**.`,
      inkSolution: [
        {
          label: 'Writing : grille de notation officielle (sauf autre consigne de la réunion de coordination)',
          points: '4 marks',
          items: [
            { body: 'Degree to which the text satisfies the length requirement and other mechanical features', bareme: '1 mark' },
            { body: 'Degree to which the candidate shows understanding of the topic / the text is relevant to the topic', bareme: '1 mark' },
            { body: 'Degree to which the text is free of grammar, spelling and vocabulary errors', bareme: '1 mark' },
            { body: 'Degree of text understandability, overall quality and originality', bareme: '1 mark' },
            { body: 'NB : autres critères pertinents : lisibilité, ponctuation, majuscules / minuscules, etc.' }
          ]
        }
      ]
    }
  ]
};
