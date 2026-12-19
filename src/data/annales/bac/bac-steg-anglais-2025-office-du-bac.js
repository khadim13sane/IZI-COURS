/**
 * BAC 2025, Anglais, série STEG, 1er groupe, session normale (Office du Baccalauréat, code 2025TSTEG38NA0113).
 * Transcription de l'épreuve et de l'answer key officielles :
 *   scripts/pdfs/officedubac/2025/epreuve__Epreuve-Anglais-STEG-1erGr__2025-06_Anglais_STEG-2025.pdf
 *   scripts/pdfs/officedubac/2025/corrige__Corrige-Anglais-STEG-1erGr__2025-06_ANGLAIS-STEG-2025_Answer_Key.pdf
 * Concordance vérifiée : même code 2025TSTEG38NA0113 sur l'épreuve et l'answer key, mêmes 24 items numérotés (A à G) et même barème total (10 + 6 + 4).
 * La numérotation des lignes du texte n'est pas reproduite ; les trois paragraphes sont numérotés [1] à [3] dans le sujet.
 * L'answer key ne propose aucun modèle de rédaction pour la partie Writing, seulement une grille de notation.
 */
const r = String.raw;

export const BAC_STEG_ANGLAIS_2025_OFFICE = {
  id: 'bac-steg-anglais-2025-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Terminale STEG',
  seriesCodes: ['G'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2025 — Anglais STEG · 1er groupe (Office du Bac)',
  durationMinutes: 120,
  durationLabel: '2 heures',
  coefficient: 1,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session 2025, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète d’Anglais STEG (2 h) : texte sur Wiz, Google et le marché de la cyber-sécurité (The Economist), Text Comprehension (10 marks), Linguistic and Communicative Competence (6 marks) et Writing (4 marks, entreprises publiques et privées au Sénégal ou négociation de rachat), avec l’answer key officiel.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'Téléfax (221) 864 67 39 · Tél. : 824 95 92 – 824 65 81',
    session: 'BAC 2025',
    groupe: 'Épreuve du 1er groupe',
    code: '2025TSTEG38NA0113',
    duree: '2 heures',
    series: 'STEG',
    coef: 'Coef. 1',
    discipline: 'A N G L A I S',
    notice: 'Barème officiel : I. Text Comprehension 10 marks · II. Linguistic and Communicative Competence 6 marks · III. Writing 4 marks.'
  },
  readingText: {
    title: 'Google, Microsoft, and Cyber-Security Business',
    paragraphs: [
      'In late 2022, the cyber-security startup Wiz boasted that it was “the fastest-growing software company ever.” A stretch, maybe, but not a big one. At that point, 18 months after it was founded, annualized sales hit $100m. By 2023, they were $350m. In May, Wiz raised $1bn at a $12bn valuation. On July 14, it emerged that Alphabet, Google’s parent company, was in talks to acquire Wiz for $23bn. It would be the biggest purchase of a cyber-security firm in history and Alphabet’s biggest takeover ever. Wiz’s technology helps clients identify security risks in the cloud, such as which employees are using which apps or who has a weak password. By combining lots of data, Wiz allows customers to spot vulnerabilities that hackers could exploit.',
      'The firm sits at the intersection of two trends reshaping the cyber-security business. The first is computing’s inexorable move to the cloud. This year, businesses will spend around $300bn worldwide on cloud services. This creates new vulnerabilities—and new opportunities for startups like Wiz. In 2023, global sales of cloud-security products grew by 32%, compared with 13% for computer-security overall, according to Gartner, a research firm. And whereas many cyber-security firms, such as Palo Alto Networks and Fortinet, mostly sell firewalls and other safeguards for older IT systems, Wiz has, from the start, specialized in protecting the cloud.',
      'The second change is in how companies buy security software. They used to purchase lots of individual tools, layered one on top of another. As a result, big businesses often have between 50 and 70 separate security applications, notes Charlie Winckless of Gartner; duplication is widespread, costs are high and IT managers unable to tell which tools work and which do not. In February Nikesh Arora, boss of Palo Alto Networks, admitted that “customers are facing spending fatigue.”'
    ],
    source: 'Adapted from www.economist.com/business/2024/07/18/google-wants-a-piece-of-microsofts-cyber-security-business, July 18, 2024. NB : Cloud (ligne 6) : un réseau de serveurs lointains qui stocke et traite des données pour d’autres outils informatiques.'
  },
  exercises: [
    {
      id: 'bac-steg-ang25o-comprehension',
      title: 'I. TEXT COMPREHENSION',
      pointsLabel: '10 marks',
      parts: [
        {
          title: 'A) Complete the following table with appropriate dates from Paragraph 1.',
          points: '2 marks',
          statement:
            'Tableau « Important Dates in the evolution of Wiz » (colonne « Accomplishments ») : 1. [date] : First annual sales information was published · In May 2024 : Company net worth was estimated in billion for the first time · 2. [date] : A colossal contract was negotiated · 3. [date] : Annual sales more than tripled · 4. [date] : Company’s progress rate surpassed that of all its rivals.',
          questions: [
            { num: '1.', text: 'Date : ……… (First annual sales information was published).' },
            { num: '2.', text: 'Date : ……… (A colossal contract was negotiated).' },
            { num: '3.', text: 'Date : ……… (Annual sales more than tripled).' },
            { num: '4.', text: 'Date : ……… (Company’s progress rate surpassed that of all its rivals).' }
          ]
        },
        {
          title: 'B) Read Paragraph 1 again and select the 4 functions of Wiz’s technology from the list below.',
          points: '2 marks',
          statement:
            'a) Determination of risky clients’ identities\nb) Assistance with the prevention of security risks\nc) Identification of app users in the cloud\nd) Identification of users with login risks\ne) Combination of cloud and security info\nf) Exploitation of vulnerable websites\ng) Assistance with the arrest of hackers\nh) Assistance against hacking\n\nWrite your answers here (a-h) : 5. 6. 7. 8.',
          questions: [
            { num: '5.', text: 'Function : ……' },
            { num: '6.', text: 'Function : ……' },
            { num: '7.', text: 'Function : ……' },
            { num: '8.', text: 'Function : ……' }
          ]
        },
        {
          title: 'C) Complete the following statements with information from paragraph 2.',
          points: '3 marks',
          questions: [
            { num: '9.', text: 'New vulnerabilities are created by ………' },
            { num: '10.', text: 'In 2023, Gartner compared cloud-security and computer-security products. They concluded that computer-security products sell ……… than cloud-security products.' },
            { num: '11.', text: 'The main difference between Wiz and Palo Alto Networks or Fortinet is that Wiz doesn’t sell ………' }
          ]
        },
        {
          title: 'D) Read paragraph 3 and identify the specific passages where situations X-Y-Z are mentioned.',
          points: '3 marks',
          questions: [
            { num: '12.', text: 'Situation X : The same or similar products are reproduced many times ………' },
            { num: '13.', text: 'Situation Y : System administrators are confused ………' },
            { num: '14.', text: 'Situation Z : Someone had to make a concession or confession ………' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'A) Table completion',
          points: '2 marks',
          items: [
            { ref: '1.', body: '18 months after it was founded' },
            { ref: '2.', body: 'July 14 (2024)' },
            { ref: '3.', body: '(By) 2023' },
            { ref: '4.', body: 'In 2022' }
          ]
        },
        {
          label: 'B) Discrimination (selection of functions)',
          points: '2 marks',
          items: [
            { ref: '5-6-7-8.', body: 'b) Assistance with the prevention of security risks ; c) Identification of app users in the cloud ; d) Identification of users with login risks ; h) Assistance against hacking. *(The grader shall grant the full score no matter the order in which the answers are arranged.)*' }
          ]
        },
        {
          label: 'C) Statement completion',
          points: '3 marks',
          items: [
            { ref: '9.', body: 'the fact that businesses will spend around $300bn worldwide on cloud services / (the) spending (of) around $300bn worldwide on cloud services' },
            { ref: '10.', body: 'slower / at a slower rate / less fast' },
            { ref: '11.', body: 'firewalls and other safeguards for older IT systems' }
          ]
        },
        {
          label: 'D) Scanning',
          points: '3 marks',
          items: [
            { ref: '12.', body: 'duplication is widespread (line 18)' },
            { ref: '13.', body: 'IT managers unable to tell which tools work and which do not' },
            { ref: '14.', body: 'Nikesh Arora, boss of Palo Alto Networks, admitted (that “customers are facing spending fatigue”)' }
          ]
        }
      ]
    },
    {
      id: 'bac-steg-ang25o-linguistic',
      title: 'II. LINGUISTIC and COMMUNICATIVE COMPETENCE',
      pointsLabel: '6 marks',
      parts: [
        {
          title: 'E) Fill in the blanks with appropriate words or phrases from the box below.',
          points: '2 marks',
          statement:
            'Box : Finished products – supply chain – procurements – interest rates – that’s conducted\n\nBusiness-to-business (B2B) is a form of transaction between businesses such as a manufacturer and wholesaler or a wholesaler and a retailer. It refers to commerce (15) ……… between companies rather than companies and individual consumers. Business-to-business transaction are common in a typical (16) ……… because companies must purchase components and raw materials for use in their manufacturing processes. (17) ……… can then be sold to individuals via business-to-consumer transactions. Company websites allow interested parties to learn about a business’s products and services and to establish contact. The internet allows businesses to search for products and services and then initiate (18) ……… through e-commerce interfaces.',
          source: 'Adapted from https://www.investopedia.com/terms/b/btob.asp',
          questions: [
            { num: '15.', text: '……' },
            { num: '16.', text: '……' },
            { num: '17.', text: '……' },
            { num: '18.', text: '……' }
          ]
        },
        {
          title: 'F) Choose appropriate sentences from the box below to complete the following conversation.',
          points: '2 marks',
          statement:
            'Box : I haven’t seen him since yesterday – Well, I’m not an accountancy expert but I’m not surprised at all. – The CEO and five shareholders are in the conference room. – Which one are you talking about? – Oh, I wasn’t there.\n\n**Remy** : Hello Khoudia! How did the meeting go this morning?\n**Khoudia** : Meeting? Err… (19) ……\n**Remy** : You know, the meeting about our new contract.\n**Khoudia** : (20) ……\n**Remy** : Yes, I know you didn’t attend it. But Diégane did, didn’t he? So what did he tell you about it?\n**Khoudia** : (21) ……\n**Remy** : Ok. Guess what? He’s in big trouble. The boss just found out he has faked the annual report.\n**Khoudia** : (22) Really! ……',
          questions: [
            { num: '19.', text: 'Khoudia : ……' },
            { num: '20.', text: 'Khoudia : ……' },
            { num: '21.', text: 'Khoudia : ……' },
            { num: '22.', text: 'Khoudia : Really! ……' }
          ]
        },
        {
          title: 'G) Look at the example below and re-arrange the phrases in numbers 23. and 24. to make meaningful definitions of the phrases “bankrupt” and “creditor”.',
          points: '2 marks',
          statement:
            'Example. Audit : financial records. / an auditor or tax official / checks on your / Audit is the / process by which → Audit is the process by which an auditor or tax official checks on your financial records.\n\n23. Bankrupt : an agreement / cannot pay their / not able to reach / bankrupt when they / A person is / with their creditors. / debts and are\n\n24. Creditor : good or service / purchase a / later date. / A creditor is / to pay at a / from whom you / with an agreement / a person or business',
          questions: [
            { num: '23.', text: 'Bankrupt : ……' },
            { num: '24.', text: 'Creditor : ……' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'E) Cloze test',
          points: '2 marks',
          items: [
            { ref: '15.', body: 'that’s conducted' },
            { ref: '16.', body: 'supply chain' },
            { ref: '17.', body: 'Finished products' },
            { ref: '18.', body: 'procurements' }
          ]
        },
        {
          label: 'F) Skeleton dialogue',
          points: '2 marks',
          items: [
            { ref: '19.', body: 'Which one are you talking about?' },
            { ref: '20.', body: 'Oh, I wasn’t there.' },
            { ref: '21.', body: 'I haven’t seen him since yesterday.' },
            { ref: '22.', body: 'Well, I’m not an accountancy expert but I’m not surprised at all.' }
          ]
        },
        {
          label: 'G) Phrase set unscrambling',
          points: '2 marks',
          items: [
            { ref: '23.', body: 'Bankrupt : A person is bankrupt when they cannot pay their debts and are not able to reach an agreement with their creditors. *(Note that the use of “they-their” has nothing to do with number.)*' },
            { ref: '24.', body: 'Creditor : A creditor is a person or business from whom you purchase a good or service with an agreement to pay at a later date.' }
          ]
        }
      ]
    },
    {
      id: 'bac-steg-ang25o-writing',
      title: 'III. WRITING',
      pointsLabel: '4 marks',
      introBlock: r`Choose ONE topic and write about it.

**Topic 1 :** In Senegal, many state owned companies such as Sonatel and SDE (now Sen’Eau) have been leased to private investors. Usually, these companies become cost-effective after being ceded to foreign corporations. Explain why public businesses often go bankrupt while private ones get more and more successful. Give practical examples to support your views.

**Topic 2 :** Ten years ago, you launched a new start-up that has now grown into a very successful business. Today, representatives of a prosperous multinational company are offering to buy your start-up at a very generous price. Write the negotiations between you and the delegates.`,
      inkSolution: [
        {
          label: 'Writing : grille de notation officielle',
          points: '4 marks',
          items: [
            { ref: 'Relevance of ideas', body: '2 marks' },
            { ref: 'Coherence', body: '1 mark' },
            { ref: 'Language use', body: '1 mark' },
            { ref: 'Originality and creativity', body: '1 mark' }
          ]
        }
      ],
      erratum: r`la grille de l’answer key officiel liste quatre critères (2 + 1 + 1 + 1 = 5 marks) alors que la partie Writing est notée sur 4 marks dans l’énoncé ; la grille est reproduite telle quelle. L’épreuve donne la date « In May 2024 » dans le tableau de la partie A ; l’answer key complète « July 14 (2024) » pour la case 2.`
    }
  ]
};
