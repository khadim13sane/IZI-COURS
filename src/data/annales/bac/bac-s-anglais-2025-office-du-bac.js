/**
 * BAC 2025, Anglais, séries S1 · S2 · S1A · S2A · S4 · S5, 1er groupe, session normale (Office du Baccalauréat, code 2025GS33NA0139).
 * Transcription de l'épreuve et de l'answer key officielles :
 *   scripts/pdfs/officedubac/2025/epreuve__Epreuve-Ang-S-1erGr__2025-07_ANGLAIS-S1-S1A-S2-S2A-S4-et-S5.pdf
 *   scripts/pdfs/officedubac/2025/corrige__Corrige-Ang-S-1erGr__2025-07_CORRIGE-ANGLAIS-S1-S1A-S2-S2A-S4-et-S5.pdf
 * Concordance vérifiée : même code 2025GS33NA0139 sur l'épreuve (pages 1-3) et l'answer key (page 4 / fichier corrigé).
 * Écart du corrigé officiel signalé dans l'encadré « Vérification DaradjiSN » : question 28 (prompt « Neither Aunt Adama, ... » vs corrigé conditionnel).
 */
const r = String.raw;

export const BAC_S_ANGLAIS_2025_OFFICE = {
  id: 'bac-s-anglais-2025-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Terminale S1 · S2 · S1A · S2A · S4 · S5',
  seriesCodes: ['S1', 'S2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2025 — Anglais S1-S2-S1A-S2A-S4-S5 · 1er groupe (Office du Bac)',
  durationMinutes: 120,
  durationLabel: '2 heures',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2025, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète d’Anglais (2 h) : texte sur l’insuffisance rénale aiguë en Afrique (« Kidney disease »), Reading Comprehension (8 marks), Linguistic Competence (8 marks) et Writing (4 marks), avec l’answer key officielle.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2025',
    groupe: 'Épreuve du 1er groupe',
    code: '2025GS33NA0139',
    duree: '2 heures',
    series: 'S1 – S2 – S1A – S2A – S4 – S5',
    coef: 'Coef. 2',
    discipline: 'A N G L A I S',
    notice: 'Barème officiel : I. Reading Comprehension 8 marks · II. Linguistic Competence 8 marks · III. Writing 4 marks.'
  },
  readingText: {
    title: 'Kidney disease',
    paragraphs: [
      'Worldwide, it is estimated that Acute Kidney Injury (AKI) causes 1.7 million deaths every year. For this reason, the International Society of Nephrology has set a goal to have zero preventable deaths from acute kidney failure by 2025, especially in Africa, Asia and Latin America.',
      'In order to eliminate death from Acute Kidney Injury, strategies need to be developed to detect, diagnose, monitor and manage it. There is little information on the burden of **this disease** in Africa and availability of facilities for acute dialysis. A systematic review demonstrated the inadequate care available for the management of AKI in sub-Saharan Africa. The provision of care for patients was limited by delays in hospitalization. The poor access to health care was the result of an inability to pay for dialysis or the diagnosis of AKI was not made because of limited resources.',
      'Mortality in patients for whom dialysis was indicated but not received was 74% in children and 86% in adults. This excess in mortality was predicted by an inability to pay for dialysis and patients reporting late with severe symptoms. However, if kidney failure is not met with the right initial treatment, life-threatening complications may develop, necessitating dialysis that is expensive and requires specialized care. Added to **that**, are overburdened healthcare systems, lack of facilities to provide adequate care due to cost constraints, and lack of trained staff.',
      'This has resulted in discrepancy between those that need dialysis for AKI and those that receive it. A multinational survey assessing global kidney healthcare highlights the disadvantages experienced in Africa. In the African countries that responded to the survey, only a handful had full funding by government healthcare for hemodialysis and three out of ten for peritoneal dialysis facilities for AKI.'
    ],
    source: 'Adapted from http://creativecommons.org/licenses/by-nc/4.0/.'
  },
  exercises: [
    {
      id: 'bac-s-ang25o-comprehension',
      title: 'I. READING COMPREHENSION',
      pointsLabel: '8 marks',
      parts: [
        {
          title: 'A. Find equivalents of the following words in the indicated paragraphs. An example is provided.',
          points: '2 marks',
          statement: 'Example : objective (Paragraph I) = **goal** (Line 2, Paragraph I).',
          questions: [
            { num: '1.', text: 'severe = …………… (Paragraph I)' },
            { num: '2.', text: 'slowdowns = …………… (Paragraph II)' },
            { num: '3.', text: 'personnel = …………… (Paragraph III)' },
            { num: '4.', text: 'difference = …………… (Paragraph IV)' }
          ]
        },
        {
          title: 'B. Say whether the following statements are TRUE or FALSE based on the text and justify with reference to it.',
          points: '2 marks',
          questions: [
            { num: '5.', text: 'There is no deadline for the eradication of AKI ravages in Africa. TRUE / FALSE · Justification : ……………' },
            { num: '6.', text: 'In Africa, proper measures are set up to manage correctly the acute kidney injury. TRUE / FALSE · Justification : ……………' }
          ]
        },
        {
          title: 'C. Circle the right option based on the information in the text, and justify with reference to it.',
          points: '2 marks',
          questions: [
            {
              num: '7.',
              text: 'The most appropriate text title among the following is…\na. Kidney disease: a serious silent killer · b. The ravages of kidney disease in the developed world · c. Challenges in the treatment of kidney disease in Africa · d. The ravages of kidney disease in the Third World'
            },
            {
              num: '8.',
              text: 'The main idea in Paragraph 2 is…\na. In search for solutions to kidney disease · b. Deficiencies in the treatment of kidney disease · c. Absence of AKI facilities in the world · d. Successes in the treatment of kidney disease'
            },
            {
              num: '9.',
              text: 'In line 5, “this disease” refers to…\na. Acute dialysis need · b. Kidney disease or AKI · c. Hemodialysis care · d. Acute Kidney Injury'
            },
            {
              num: '10.',
              text: 'In line 14 the word “that” refers to…\na. Consequences from failure in treatment · b. Successes in initial treatment · c. Complications in the initial treatment · d. Neither a, b, nor c.'
            }
          ]
        },
        {
          title: 'D. Read the text and complete the table below based on the text. An example is provided.',
          points: '2 marks',
          statement:
            'Obstacles to kidney failure treatment — Example : little information on the disease (11, 12, 13). Solutions to kidney failure management (14).',
          questions: [
            { num: '11.', text: 'Obstacle to kidney failure treatment (1) : ……………' },
            { num: '12.', text: 'Obstacle to kidney failure treatment (2) : ……………' },
            { num: '13.', text: 'Obstacle to kidney failure treatment (3) : ……………' },
            { num: '14.', text: 'Solutions to kidney failure management : ……………' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'A. Equivalents in the text',
          points: '2 marks',
          items: [
            { ref: '1.', body: 'acute' },
            { ref: '2.', body: 'delays' },
            { ref: '3.', body: 'staff' },
            { ref: '4.', body: 'discrepancy' }
          ]
        },
        {
          label: 'B. TRUE or FALSE and justification',
          points: '2 marks',
          items: [
            {
              ref: '5.',
              body: 'False (Lines 2-3-4) : “the International Society of Nephrology has set a goal to have zero preventable deaths from acute kidney failure by 2025, especially in Africa, Asia and Latin America.”'
            },
            {
              ref: '6.',
              body: 'False (Lines 6-7-8) : “There is little information on the burden of this disease in Africa and availability of facilities for acute dialysis. A systematic review demonstrated the inadequate care available for the management of AKI in sub-Saharan Africa.”'
            }
          ]
        },
        {
          label: 'C. Multiple choice',
          points: '2 marks',
          items: [
            { ref: '7.', body: 'c (Challenges in the treatment of kidney disease in Africa)' },
            { ref: '8.', body: 'b (Deficiencies in the treatment of kidney disease)' },
            { ref: '9.', body: 'd (Acute Kidney Injury)' },
            { ref: '10.', body: 'c (Complications in the initial treatment)' }
          ]
        },
        {
          label: 'D. Table completion',
          points: '2 marks',
          items: [
            { ref: '11.', body: 'Inadequate management of AKI' },
            { ref: '12.', body: 'Late reporting – delays in hospitalization.' },
            { ref: '13.', body: '…lack of facilities to provide adequate care due to cost constraints, lack of trained staff, poor access to health care. (NB : or any other answers that apply.)' },
            { ref: '14.', body: 'Strategies need to be developed to detect, diagnose, monitor and manage kidney failure.' }
          ]
        }
      ]
    },
    {
      id: 'bac-s-ang25o-linguistic',
      title: 'II. LINGUISTIC COMPETENCE',
      pointsLabel: '8 marks',
      parts: [
        {
          title: 'E. Put the verbs between parentheses in the right tenses and forms.',
          points: '2 marks',
          statement:
            'Three years ago, the young Cheikh **15.** …………… (to get) one of his kidneys removed through a surgical operation at Fann hospital. He **16.** …………… (to suffer) for a long time before the nephrologist **17.** …………… (to find out) the source of his pain. If he **18.** …………… (not to operate) in time, he would have lost his life.',
          questions: [
            { num: '15.', text: '(to get) → ……………' },
            { num: '16.', text: '(to suffer) → ……………' },
            { num: '17.', text: '(to find out) → ……………' },
            { num: '18.', text: '(not to operate) → ……………' }
          ]
        },
        {
          title: 'F. Fill in the gaps in the following passage with words from the table.',
          points: '2 marks',
          statement:
            'Mots proposés : **besides — due to — which — whatever — fortunately**\n\nKidney disease is gaining ground in Africa **(19.)** …………… the fact that people do not care much about what they eat and drink. **(20.)** …………… they tend to resort to auto medication, **(21.)** …………… can jeopardize their health. **(22.)** …………… the virtues of herbal medicine, its use is problematic in the sense that its promoters do not fully master the dosage.',
          questions: [
            { num: '19.', text: 'Gap 19 : ……………' },
            { num: '20.', text: 'Gap 20 : ……………' },
            { num: '21.', text: 'Gap 21 : ……………' },
            { num: '22.', text: 'Gap 22 : ……………' }
          ]
        },
        {
          title: 'G. Circle to indicate the option that would make the sentence correct and meaningful.',
          points: '2 marks',
          questions: [
            { num: '23.', text: 'Acute kidney disease is among the **(curable – curing – incurable)** disorders that is affecting people more and more.' },
            { num: '24.', text: 'Chronic kidney disease **(should – must – can)** be diagnosed using blood and urine tests.' },
            { num: '25.', text: 'These tests look **(on – at – for)** certain substances in the blood of the patient.' },
            { num: '26.', text: 'People suffering from high blood pressure and diabetes are more **(on – at – for)** risk of developing kidney disease.' }
          ]
        },
        {
          title: 'H. Reformulate the following sentences using the prompts provided without changing the original meaning. An example is provided.',
          points: '2 marks',
          statement:
            'Example : He was diagnosed with kidney disease since childhood, yet he led an almost normal life up to his seventies.\n→ *Although he was diagnosed with kidney disease since childhood, he led an almost normal life up to his seventies.*',
          questions: [
            { num: '27.', text: 'Ali is a victim of kidney disease but he manages to keep working moderately.\nDespite ……………' },
            { num: '28.', text: 'Aunt Adama was not able to pay for regular dialysis; and Uncle Moussa was in the same situation.\nNeither Aunt Adama, ……………' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'E. Tenses and forms',
          points: '2 marks',
          items: [
            { ref: '15.', body: 'got' },
            { ref: '16.', body: 'had suffered' },
            { ref: '17.', body: 'found out' },
            { ref: '18.', body: 'had not been operated' }
          ]
        },
        {
          label: 'F. Gap filling',
          points: '2 marks',
          items: [
            { ref: '19.', body: 'due to' },
            { ref: '20.', body: 'Besides' },
            { ref: '21.', body: 'which' },
            { ref: '22.', body: 'Whatever' }
          ]
        },
        {
          label: 'G. Correct option',
          points: '2 marks',
          items: [
            { ref: '23.', body: 'incurable' },
            { ref: '24.', body: 'can' },
            { ref: '25.', body: 'for' },
            { ref: '26.', body: 'at' }
          ]
        },
        {
          label: 'H. Reformulation',
          points: '2 marks',
          items: [
            {
              ref: '27.',
              body: 'Despite being a victim of kidney disease, Ali manages to keep working moderately. / Despite the fact that Ali is a victim of kidney disease, he manages to keep working moderately.'
            },
            {
              ref: '28.',
              body: 'Corrigé PDF officiel : « If Aunt Adama had been able to pay for regular dialysis, she would not have died prematurely of kidney failure. » (Voir note de vérification ci-dessous.)'
            }
          ]
        }
      ],
      erratum: r`à la question 28, l’énoncé demande une reformulation avec « Neither Aunt Adama, ... » (réponse grammaticale attendue : « Neither Aunt Adama nor Uncle Moussa was able to pay for regular dialysis. »), tandis que le PDF de l’Answer Key officiel publie une phrase conditionnelle (« If Aunt Adama had been able to pay for regular dialysis, she would not have died prematurely of kidney failure. »), issue d’un autre énoncé. À la question 18, en anglais courant, le passif de « operate on » prend la préposition « on » (« had not been operated on »).`
    },
    {
      id: 'bac-s-ang25o-writing',
      title: 'III. WRITING',
      pointsLabel: '4 marks',
      introBlock: 'Choose **one topic ONLY** and write a text of about **150 to 200 words**.',
      parts: [
        {
          title: 'Topics (choose one)',
          points: '4 marks',
          questions: [
            {
              num: 'TOPIC 1.',
              text: '**Essay.** You have a family member with kidney disease, and you have just realized the many problems faced by patients with this condition. Write an article to a newspaper to call attention on the issue and suggest solutions.'
            },
            {
              num: 'TOPIC 2.',
              text: '**Letter writing.** As a responsible citizen, write a letter to the Head of the medical center in your area suggesting ways of improving the functioning of the center.'
            },
            {
              num: 'TOPIC 3.',
              text: '**Dialogue.** You and your friend are discussing the treatment of patients in Senegalese hospitals. Write down your conversation.'
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Suggested grade distribution criteria for the marking of writing',
          points: '4 marks',
          items: [
            { ref: 'Length & format', body: 'Text satisfies required length and shows acceptable textual features.', bareme: 'up to 1 mark' },
            { ref: 'Relevance', body: 'Text shows understanding of topic / text is relevant to topic.', bareme: 'up to 1 mark' },
            { ref: 'Accuracy', body: 'Text is free of grammar, spelling and vocabulary errors.', bareme: 'up to 1 mark' },
            { ref: 'Quality', body: 'Text is comprehensible, shows overall textual quality and originality.', bareme: 'up to 1 mark' },
            { ref: 'NB', body: 'Other features of relevance to writing : legibility, punctuation, capitalization, etc.' }
          ]
        }
      ]
    }
  ]
};
