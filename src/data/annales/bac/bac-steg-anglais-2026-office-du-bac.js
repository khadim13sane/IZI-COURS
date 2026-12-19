/**
 * BAC 2026, Anglais, série STEG, 1er groupe, session normale (Office du Baccalauréat, code 2026TSTEG38NA0113).
 * Transcription de l'épreuve et de l'answer key officielles :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-Ang-STEG-1erGr__2026-06_Anglais_STEG-2026.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Corr-Ang-STEG-1erGr__2026-06_STEG_2026_Answer_Key.pdf
 * Concordance vérifiée : même code 2026TSTEG38NA0113 sur l'épreuve et l'answer key, mêmes 26 items (A à G) et même barème total (10 + 6 + 4).
 * Écarts du corrigé signalés dans les encadrés « Vérification DaradjiSN » : en-tête « Séries : T1-T2-STIDD », lettres de sections et barèmes C/D.
 * Dans le texte original, « one thing » (l. 8), « This » (l. 15) et « the technology » (l. 16) sont mis en évidence ; la numérotation des lignes
 * n'est pas reproduite, les paragraphes sont numérotés [1] à [3]. L'illustration de la partie Writing (trois recruteurs) n'est pas reproduite.
 */
const r = String.raw;

export const BAC_STEG_ANGLAIS_2026_OFFICE = {
  id: 'bac-steg-anglais-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Terminale STEG',
  seriesCodes: ['G'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2026 — Anglais STEG · 1er groupe (Office du Bac)',
  durationMinutes: 120,
  durationLabel: '2 heures',
  coefficient: 1,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète d’Anglais STEG (2 h) : texte sur l’adoption de l’intelligence artificielle par les entreprises (The Economist), Comprehension (10 marks), Linguistic and Communicative Competence (6 marks) et Writing (4 marks, entretien d’embauche), avec l’answer key officielle.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'Téléfax (221) 33 864 67 39 · Tél. : 33 824 95 92 – 33 824 65 81',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026TSTEG38NA0113',
    duree: '2 heures',
    series: 'STEG',
    coef: 'Coef. 1',
    discipline: 'A N G L A I S',
    notice: 'Barème officiel : I. Comprehension 10 marks · II. Linguistic and Communicative Competence 6 marks · III. Writing 4 marks.'
  },
  readingText: {
    title: '',
    paragraphs: [
      'Some 800 million people worldwide use ChatGPT; many employees admit in surveys to using AI at work. But when it comes to formal adoption by businesses, the numbers are still modest. According to America’s Census Bureau, just over 10% of businesses with more than 250 employees say they have embedded AI into their production processes. A survey by the Massachusetts Institute of Technology (MIT) released in July found that 95% of businesses’ AI pilots failed to generate a return at all.',
      'As a consequence, venture capitalists, entrepreneurs, and tech giants in Silicon Valley are all focused on **one thing** : how to speed up adoption by companies. There is a potential fortune to be made if businesses can integrate AI into their operations and boost productivity. Startups have cropped up to help businesses, in particular industries, or with particular processes : Harvey AI, for instance, works with lawyers to parse piles of contracts, while Sierra helps companies use AI in customer service. Even OpenAI and Anthropic, the world’s leading AI labs, are tailoring some of their services in order to help financiers or life-science researchers. A key indicator to watch in 2026 will therefore be the rate of formal adoption, and the extent to which these efforts are succeeding.',
      '**This** matters not just for the impact of AI on productivity and economic growth, but also for the huge financial boom that is based on **the technology**’s success. […] History shows that even useful technologies, such as railways and the internet, have been accompanied by financial exuberance. A market correction in AI would have knock-on consequences for America’s economy. Investment in data centres and the wealth effects from a roaring stock market have helped mask the impact of tariffs, lower migration and uncertainty. But if the AI boom falters, trillion of dollars in American households’ wealth could be wiped away.'
    ],
    source: 'The World Ahead 2026, The Economist, November 15, 2026, p. 18'
  },
  exercises: [
    {
      id: 'bac-steg-ang26o-comprehension',
      title: 'I. COMPREHENSION',
      pointsLabel: '10 marks',
      parts: [
        {
          title: 'A) Complete the following statements with appropriate information from Paragraph 1.',
          points: '3 marks',
          questions: [
            { num: '1.', text: 'The number of employees who use AI at work is more …………… than the number of businesses that have formally adopted AI.' },
            { num: '2.', text: 'The percentage of American businesses with more than 250 employees not using AI to process their production is approximately ……… %.' },
            { num: '3.', text: 'The MIT survey revealed that ……… % of companies using AI pilots made profit as of July while the percentage of companies that didn’t make profit was ……… %.' }
          ]
        },
        {
          title: 'B) Read paragraph 2 and tick (✓) option a), b), or c) to answer questions 4, 5, and 6.',
          points: '3 marks',
          questions: [
            { num: '4.', text: '« Venture capitalists » (line 7) are business people…\na) who sell AI solutions to companies ;\nb) who collaborate with other business people to invest in, and manage companies ;\nc) who take high risks investing in startup companies in exchange for the potential of high returns.' },
            { num: '5.', text: '« To parse piles of contracts » (line 11) means…\na) to analyze the details of numerous contracts ;\nb) to classify contracts from the most profitable to the least profitable ;\nc) to prepare a company’s defense in case of legal dispute or contract termination.' },
            { num: '6.', text: '« The world’s leading AI labs are tailoring some of their services » (lines 12-13) means…\na) OpenAI and Anthropic are making offers to fashion design companies ;\nb) OpenAI and Anthropic are proposing solutions adapted to the needs of their customers ;\nc) OpenAI and Anthropic are in competition with financiers and researchers to take their customers.' }
          ]
        },
        {
          title: 'C) The activities and situations listed in the box are mentioned in Paragraph 3. They AFFECT or ARE AFFECTED by technologies such as AI, railways, and the internet. Classify each activity or situation into the right category in the table below.',
          points: '2.5 marks',
          statement:
            'Activities : Productivity and economic growth (line 15) · Huge financial boom (line 16) · Financial exuberance (line 17) · Market correction (line 18) · Investment in data centres\n\nTableau : « Activities and situations affecting technologies » (7, 8, 9) · « Activities and situations being affected by technologies » (10, 11).',
          questions: [
            { num: '7.', text: 'Activity or situation affecting technologies (1) : ……………' },
            { num: '8.', text: 'Activity or situation affecting technologies (2) : ……………' },
            { num: '9.', text: 'Activity or situation affecting technologies (3) : ……………' },
            { num: '10.', text: 'Activity or situation being affected by technologies (1) : ……………' },
            { num: '11.', text: 'Activity or situation being affected by technologies (2) : ……………' }
          ]
        },
        {
          title: 'D) Indicate WHAT these words or phrases refer to in the text.',
          points: '1.5 marks',
          questions: [
            { num: '12.', text: 'One thing (line 8) : ……………' },
            { num: '13.', text: 'This (line 15) : ……………' },
            { num: '14.', text: 'The technology (line 16) : ……………' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'A) Statement completion',
          points: '3 marks',
          items: [
            { ref: '1.', body: 'important / significant / substantial' },
            { ref: '2.', body: '10 %' },
            { ref: '3.', body: '5 % made profit and 95 % didn’t' }
          ]
        },
        {
          label: 'B) Multiple choice',
          points: '3 marks',
          items: [
            { ref: '4.', body: 'c)' },
            { ref: '5.', body: 'a)' },
            { ref: '6.', body: 'b)' }
          ]
        },
        {
          label: 'C) Classification',
          points: '2.5 marks',
          items: [
            { ref: '7-8-9.', body: '« Financial exuberance » – « Market correction » – « Investment in data centres »' },
            { ref: '10-11.', body: '« Productivity and economic growth » and « Huge financial boom »' }
          ]
        },
        {
          label: 'D) Referencing',
          points: '1.5 marks',
          items: [
            { ref: '12.', body: 'One thing : how to speed up adoption by companies' },
            { ref: '13.', body: 'This : watching the rate of formal adoption, and the extent to which these efforts are succeeding' },
            { ref: '14.', body: 'The technology : AI' }
          ]
        }
      ],
      erratum: r`les barèmes indiqués par le corrigé pour les parties C (« 02 marks ») et D (« 03 marks ») ne correspondent pas à ceux de l’énoncé (C : 2,5 marks ; D : 1,5 marks). Le barème de l’énoncé, qui totalise bien 10 marks (3 + 3 + 2,5 + 1,5), est celui retenu ici. Par ailleurs, l’en-tête du corrigé mentionne « Séries : T1-T2-STIDD » alors que l’épreuve est celle de la série STEG (même code 2026TSTEG38NA0113).`
    },
    {
      id: 'bac-steg-ang26o-linguistic',
      title: 'II. LINGUISTIC and COMMUNICATIVE COMPETENCE',
      pointsLabel: '6 marks',
      parts: [
        {
          title: 'F) Collé is in an electronics shop, trying to use their website to find a laptop. Jules, the shop assistant, is helping her. Write the lines A-D in the correct spaces (15-18) to complete Collé’s responses.',
          points: '2 marks',
          statement:
            'A - *Excellent, thanks for your precious help.*\nB - *Oh, perfect ! Does the “Discount Offer” apply for occasional customers like me ?*\nC - *That’s not necessary, I think I can find it on my own. Thanks !*\nD - *Sure ! It’s this one — the MacBook 15. It has a perfect design and the screen is unique.*\n\n**Jules** : Good morning, Madam ! Welcome to TechZone. Can I help you find something today ?\n\n**Collé** : Hi. Yes, I’m trying to use your website to find a rare laptop but I’m not sure if it’s in stock here.\n\n**Jules** : I can certainly help with that. Could you show me the type of laptop you’re looking for ?\n\n**Collé** : (15) ……\n\n**Jules** : Ah, I see. If you click here, the web page will show you the exact section of the shop where the product is. It looks like it is in Section 4, right behind the camera zone.\n\n**Collé** : (16) ……\n\n**Jules** : Yes, it does. When you get to the checkout, just click on this icon and show it to the cashier.\n\n**Collé** : (17) ……\n\n**Jules** : You’re welcome. Would you like me to take you to Section 4 ?\n\n**Collé** : (18) ……',
          questions: [
            { num: '15.', text: 'Collé : ……' },
            { num: '16.', text: 'Collé : ……' },
            { num: '17.', text: 'Collé : ……' },
            { num: '18.', text: 'Collé : ……' }
          ]
        },
        {
          title: 'G) Collé was very dissatisfied with the laptop she bought from TechZone after using it for 2 days only. So, she wrote a complaint email to Jules about the quality of the product. Read Jules’s response below and complete his email with appropriate words and phrases from the box.',
          points: '2 marks',
          statement:
            'Box : replacement or refund – order number – transaction – expectations – ensuring\n\n**To** : colle.diba4512@gmail.com\n**Subject** : Complaint about MacBook 15 Laptop\n\nDear Collé,\n\nWe are sorry about your recent experience and the issues you have encountered with our product. We take quality seriously and regret that this did not meet your (19) ……\n\nTo resolve this, we would like to offer a (20) …… Your satisfaction is crucial to us, and we’re committed to (21) …… this does not happen again.\n\nThank you for bringing this to our attention. Like I said on the day of your (22) ……, you can return the product anytime and we will either replace it or refund you.\n\nBest regards,\nJules',
          questions: [
            { num: '19.', text: '……' },
            { num: '20.', text: '……' },
            { num: '21.', text: '……' },
            { num: '22.', text: '……' }
          ]
        },
        {
          title: 'G) The text segments in the box are all from the same paragraph but they are not in the correct order. Write each segment (a-c) on the correct line (23-26) to reconstruct the normal version of the paragraph. The beginning has already been written for you.',
          points: '2 marks',
          statement:
            'a) [buy online, they still want to be able to pick up or return items in-store. If they shop in-store, they also want]\nb) [demands of today’s consumers. Customers want retailers to blend their ecommerce strategies with their showroom experiences to provide 360-degree service. If customers]\nc) [retail now. That’s why companies are using technology in every aspect of the shopping or service cycle to meet customers’ expectations and needs.]\nd) [to deal with customer service chatbots online to address any issues. Retail is no longer just retail ; it is digital]\n\nIn the world of retail, customer expectations evolve constantly. Customers expect exceptional service from every organization. As ecommerce continues to grow, retailers need to continually innovate and adapt their customer service strategies to meet the (23) …… (24) …… (25) …… (26) ……',
          source: 'Adapted from www.apu.apus.edu/areas-of-study/business-and-management/resources/ai-in-customer-service/',
          questions: [
            { num: '23.', text: 'Segment : ……' },
            { num: '24.', text: 'Segment : ……' },
            { num: '25.', text: 'Segment : ……' },
            { num: '26.', text: 'Segment : ……' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Skeleton dialogue (énoncé : F)',
          points: '2 marks',
          items: [
            { ref: '15.', body: 'D' },
            { ref: '16.', body: 'B' },
            { ref: '17.', body: 'A' },
            { ref: '18.', body: 'C' }
          ]
        },
        {
          label: 'Email cloze test (énoncé : G)',
          points: '2 marks',
          items: [
            { ref: '19.', body: 'expectations' },
            { ref: '20.', body: 'replacement or refund' },
            { ref: '21.', body: 'ensuring' },
            { ref: '22.', body: 'transaction' }
          ]
        },
        {
          label: 'Paragraph reconstruction (énoncé : seconde partie « G »)',
          points: '2 marks',
          items: [
            { ref: '23.', body: 'b)' },
            { ref: '24.', body: 'a)' },
            { ref: '25.', body: 'd)' },
            { ref: '26.', body: 'c)' },
            { body: 'Paragraphe reconstitué : « …to meet the demands of today’s consumers. Customers want retailers to blend their ecommerce strategies with their showroom experiences to provide 360-degree service. If customers buy online, they still want to be able to pick up or return items in-store. If they shop in-store, they also want to deal with customer service chatbots online to address any issues. Retail is no longer just retail ; it is digital retail now. That’s why companies are using technology in every aspect of the shopping or service cycle to meet customers’ expectations and needs. »' }
          ]
        }
      ],
      erratum: r`le corrigé désigne ces trois exercices par les lettres E, F et G, alors que l’énoncé les intitule F, G et (une seconde fois) G ; l’ordre est le même, seule la lettre diffère (la dernière devrait être « H » dans l’énoncé). L’énoncé de la reconstitution du paragraphe parle de « segment (a-c) » alors que quatre segments (a à d) sont proposés ; le corrigé utilise bien les quatre (b, a, d, c).`
    },
    {
      id: 'bac-steg-ang26o-writing',
      title: 'III. WRITING',
      pointsLabel: '4 marks',
      introBlock: r`Suppose you have now finished your studies and graduated from a prestigious training program. You have also applied for a job in a well-paying company. Your job interview is today. Write a complete response to each of the questions asked by the recruiters during the interview. *(Do NOT write your name !)*

**1st Interviewer** : Welcome to this job interview. We are happy that you are interested in this position. To begin with, I want you to tell us a little bit about yourself, your educational background, and professional experience.

**You** : Thank you for giving me this opportunity. Yes, I’m very interested in this position. But first of all, let me tell you about myself, as you requested. I’m ……

**2nd Interviewer** : All right ! Now, how did you learn about this job offer ?

**You** : ……

**2nd Interviewer** : Thank you for that response. Please, give us a good reason why our company should hire someone like you. As you know, there are many other candidates to this job. Tell us why you ?

**You** : I think the main reason why you should hire me is ……

**1st Interviewer** : Hmm. Interesting. Why do you want this job ? Is it just for the salary or… is there another motive ?

**You** : ……

**2nd Interviewer** : Great ! And if you get this job now, where do you see yourself in five years ?

**You** : ……

**Interviewer** : Thank you very much and good luck !

**You** : Again thank you for the opportunity. Good-bye !`,
      inkSolution: [
        {
          label: 'Writing : grille de notation officielle',
          points: '4 marks',
          items: [
            { body: 'Relevance of ideas', bareme: '2 marks' },
            { body: 'Coherence', bareme: '1 mark' },
            { body: 'Language use', bareme: '1 mark' }
          ]
        }
      ]
    }
  ]
};
