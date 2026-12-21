/**
 * BAC 2025, Anglais, série S3, 1er groupe, session normale (Office du Baccalauréat, code 2025GS32NA0138).
 * Transcription de l'épreuve et de l'answer key officielles :
 *   scripts/pdfs/officedubac/2025/epreuve__Epreuve-AAng-S3-1erGr__2025-07_ANGLAIS_S3-2025.pdf
 *   scripts/pdfs/officedubac/2025/corrige__Corrige-Ang-S3-1erGr__2025-07_CORRIGE-ANGLAIS-S3-2025.pdf
 * Concordance vérifiée : même code 2025GS32NA0138, même série S3 coef. 2, mêmes 27 items et mêmes 3 sections (10 + 6 + 4 marks).
 */
const r = String.raw;

export const BAC_S3_ANGLAIS_2025_OFFICE = {
  id: 'bac-s3-anglais-2025-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Terminale S3',
  seriesCodes: ['S1', 'S2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2025 — Anglais S3 · 1er groupe (Office du Bac)',
  durationMinutes: 120,
  durationLabel: '2 heures',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2025, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète d’Anglais série S3 (2 h) : texte scientifique sur la conversion solaire du CO₂ en carburant durable (« Solar-Powered Device Generates Sustainable Fuel »), Text Comprehension (10 marks), Linguistic and Communicative Competence (6 marks) et Writing (4 marks), avec l’answer key officielle.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2025',
    groupe: 'Épreuve du 1er groupe',
    code: '2025GS32NA0138',
    duree: '2 heures',
    series: 'S3',
    coef: 'Coef. 2',
    discipline: 'A N G L A I S',
    notice: 'Barème officiel : I. Text Comprehension 10 marks · II. Linguistic and Communicative Competence 6 marks · III. Writing 4 marks.'
  },
  readingText: {
    title: 'Solar-Powered Device Generates Sustainable Fuel',
    paragraphs: [
      r`Researchers from the university of Cambridge have developed a reactor that pulls carbon dioxide directly from the air and converts it into sustainable fuel, using sunlight as the power source. The researchers say their solar-powered reactor could be used to make fuel to power cars and planes, or the many chemicals and pharmaceuticals products we rely on. It could also be used to generate fuel in remote or hard-access locations. Unlike most carbon capture technologies, the reactor developed by the Cambridge scientists does not require fossil-fuel-based power, or the transport and storage of carbon dioxide, but instead converts atmospheric $\mathrm{CO}_2$ into something useful, using sunlight.`,
      r`Carbon Capture and Storage (CCS) has been publicized as a possible solution to the climate crisis, and has recently received £22 billion in funding from the UK government. However, CCS is energy-intensive and there are concerns about the long-term safety of storing pressurised $\mathrm{CO}_2$ deep underground, although safety studies are currently being carried out. “Aside from the expense and the energy intensity, CCS provides an excuse to carry on burning fossil fuels, which is what caused the climate crisis in the first place,” said Professor Erwin Reisner, who led the research. “CCS is also a non-circular process, since the pressurised $\mathrm{CO}_2$ is, at best, stored underground indefinitely, where it’s of no use to anyone.” First author Dr. Sayan Kar from Cambridge’s Yusuf Hamied Department of Chemistry added: “What if, instead of pumping the carbon dioxide underground, we made something useful from it? $\mathrm{CO}_2$ is a harmful greenhouse gas, but it can also be turned into useful chemicals without contributing to global warming.”`,
      r`The focus of Reisner’s research group is the development of devices that convert waste, water, and air into practical fuels and chemicals. These devices take their inspiration from photosynthesis, the process by which plants convert sunlight into food. The devices don’t use any outside power: no cables, no batteries—all they need is the power of the sun. The team’s newest system takes $\mathrm{CO}_2$ directly from the air and converts it into syngas, a key intermediate in the production of many chemicals and pharmaceuticals. The researchers say their approach, which does not require any transportation or storage, is much easier to scale up than earlier solar-powered devices.`
    ],
    source: 'Adapted from https://www.cam.ac.uk/research/news/solar-powered-device-captures-carbon-dioxide-from-air-to-make-sustainable-fuel'
  },
  exercises: [
    {
      id: 'bac-s3-ang25o-comprehension',
      title: 'I. TEXT COMPREHENSION',
      pointsLabel: '10 marks',
      parts: [
        {
          title: 'A) Read Paragraph 1 and tick (✓) the correct category (Reality / Possibility / Unreality) to classify characteristics 1-2-3-4.',
          points: '02 marks',
          statement: 'Example 0 : It pulls carbon dioxide directly from the air. → **Reality**.',
          questions: [
            { num: '1.', text: 'It is powered by sunlight. (Reality / Possibility / Unreality)' },
            { num: '2.', text: 'It produces fuel for cars and planes. (Reality / Possibility / Unreality)' },
            { num: '3.', text: 'It helps generate fuel in remote locations. (Reality / Possibility / Unreality)' },
            { num: '4.', text: r`It converts atmospheric $\mathrm{CO}_2$. (Reality / Possibility / Unreality)` }
          ]
        },
        {
          title: r`B) Read Paragraph 2 and list 6 (six) problems related to the storage of pressurised $\mathrm{CO}_2$.`,
          points: '03 marks',
          questions: [
            { num: '5–10.', text: r`List six problems related to Carbon Capture and Storage (CCS) and the storage of pressurised $\mathrm{CO}_2$ mentioned in Paragraph 2.` }
          ]
        },
        {
          title: 'C) Read Paragraph 3 and match the items in Box X (11-14) to the items in Box Y (a-e).',
          points: '02 marks',
          statement:
            '**Box Y :** a) How the Devices Work · b) Inventors’ Major Activity · c) Very Inspirational Tech · d) Unlimited Energy Autonomy · e) Tech Imitating Nature',
          questions: [
            { num: '11.', text: 'Development of devices that convert waste into fuel → ………' },
            { num: '12.', text: 'These devices take their inspiration from photosynthesis → ………' },
            { num: '13.', text: 'All these devices need is the power of the sun → ………' },
            { num: '14.', text: r`The system takes $\mathrm{CO}_2$ from the air, converts it into syngas → ………` }
          ]
        },
        {
          title: 'D) Find English EQUIVALENTS of the following French phrases in the paragraphs indicated.',
          points: '03 marks',
          questions: [
            { num: '15.', text: '« zones enclavées » : …………… (Paragraph 1)' },
            { num: '16.', text: '« il est inutilisable » : …………… (Paragraph 2)' },
            { num: '17.', text: '« ne nécessite ni transfert ni entreposage » : …………… (Paragraph 3)' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'A) Table Completion',
          points: '02 marks',
          items: [
            { ref: '1.', body: 'Reality' },
            { ref: '2.', body: 'Possibility' },
            { ref: '3.', body: 'Possibility' },
            { ref: '4.', body: 'Reality' }
          ]
        },
        {
          label: 'B) Problem Itemization',
          points: '03 marks',
          items: [
            { ref: '5.', body: 'CCS is energy-intensive.' },
            { ref: '6.', body: r`There are concerns about the long-term safety of storing pressurised $\mathrm{CO}_2$ deep underground.` },
            { ref: '7.', body: 'CCS raises expense and energy intensity issues.' },
            { ref: '8.', body: 'CCS provides an excuse to carry on burning fossil fuels.' },
            { ref: '9.', body: 'CCS caused the climate crisis in the first place.' },
            { ref: '10.', body: r`CCS is also a non-circular process (or The pressurised $\mathrm{CO}_2$ is, at best, stored underground indefinitely). *The grader shall ensure that the quoted passages are complete and concise.*` }
          ]
        },
        {
          label: 'C) Matching',
          points: '02 marks',
          items: [
            { ref: '11.', body: 'b) Inventors’ Major Activity' },
            { ref: '12.', body: 'e) Tech Imitating Nature' },
            { ref: '13.', body: 'd) Unlimited Energy Autonomy' },
            { ref: '14.', body: 'a) How the Devices Work' }
          ]
        },
        {
          label: 'D) French-English Equivalents',
          points: '03 marks',
          items: [
            { ref: '15.', body: 'hard-access locations' },
            { ref: '16.', body: 'it’s of no use to anyone' },
            { ref: '17.', body: 'does not require any transportation or storage' }
          ]
        }
      ],
      erratum: r`à l’item 9 de la partie B, l’Answer Key officiel indique « CCS caused the climate crisis in the first place » ; dans le texte (lignes 13–14), c’est en réalité la combustion des énergies fossiles (« burning fossil fuels ») qui a causé la crise climatique, le CCS servant d’excuse pour continuer à les brûler.`
    },
    {
      id: 'bac-s3-ang25o-linguistic',
      title: 'II. LINGUISTIC and COMMUNICATIVE COMPETENCE',
      pointsLabel: '06 marks',
      parts: [
        {
          title: 'E) Fill in the blanks in the passage below with correct forms of the words in parentheses.',
          points: '02 marks',
          statement: r`Carbon capture and storage (CCS) is a way of reducing carbon dioxide ($\mathrm{CO}_2$) emissions, which is very important in helping tackle global warming. $\mathrm{CO}_2$ emissions usually **(18)** …………… *(origin)* from industrial activity such as steel and cement production, or from the burning of fossil fuels in power generation. CCS is a three-step process that involves **(19)** …………… *(captures)* the carbon dioxide, transporting it via ship or pipeline to clearly identified areas, and then permanently storing it deep underground. The International Panel on Climate Change (IPCC) **(20)** …………… *(proclamation)* that if we want to accomplish the ambitions of the Paris Agreement and limit future temperatures increases to $1{,}5°$, we must do more than just making **(21)** …………… *(collectiveness)* efforts to reduce emissions — we also need to deploy technologies to remove $\mathrm{CO}_2$ from the atmosphere. CCS is one of these technologies. *(Adapted from nationalgrid.com)*`,
          questions: [
            { num: '18.', text: '(origin) → ……………' },
            { num: '19.', text: '(captures) → ……………' },
            { num: '20.', text: '(proclamation) → ……………' },
            { num: '21.', text: '(collectiveness) → ……………' }
          ]
        },
        {
          title: 'F) Read the description and use the phrases in the box to fill in the legend (22-25).',
          points: '02 marks',
          statement: r`**Box :** Storage · Transport · Carbon Capture · Carbon Dioxide Removal · Utilization

- **Storage :** In geologic storage, $\mathrm{CO}_2$ is injected into deep underground geological formations for permanent/durable storage.
- **Transport :** Moving compressed $\mathrm{CO}_2$ by ship or pipeline from the point of capture to the point of use or storage location.
- **Carbon capture :** Technology used to capture $\mathrm{CO}_2$ before it is emitted into the atmosphere from power plants or industrial facilities.
- **Carbon dioxide removal (CDR) :** Methods that remove $\mathrm{CO}_2$ already in the atmosphere (oceans, forests, soils, direct air capture).
- **Utilization :** $\mathrm{CO}_2$ is converted into useful products (liquid fuels, plastics, etc.).

*(Schéma de l’épreuve : 22 désigne le retrait du $\mathrm{CO}_2$ ambiant par océans/biomasse/sols/captage direct ; 23 désigne les émissions industrielles captées à la sortie d’usine ; 24 désigne la transformation en carburants liquides et plastiques ; 25 désigne l’injection dans le sous-sol géologique.)*`,
          questions: [
            { num: '22.', text: r`Légende 22 (Ambient $\mathrm{CO}_2$, Ocean/Soil/Biomass Sequestration, Direct air capture) : ……………` },
            { num: '23.', text: r`Légende 23 (Industrial $\mathrm{CO}_2$ emissions at factory) : ……………` },
            { num: '24.', text: 'Légende 24 (liquid fuels, plastics, etc.) : ……………' },
            { num: '25.', text: 'Légende 25 (underground geological formation) : ……………' }
          ]
        },
        {
          title: 'G) Reorder the following sets of phrases to make meaningful sentences, as in the example.',
          points: '02 marks',
          statement: r`Example : odorless gas that / role in the climate. / Carbon dioxide ($\mathrm{CO}_2$) / plays a vital / is a colorless, → *Carbon dioxide ($\mathrm{CO}_2$) is a colorless, odorless gas that plays a vital role in the climate.*`,
          questions: [
            { num: '26.', text: 'plants and is a / It is essential for / gas. / significant greenhouse / photosynthesis in' },
            { num: '27.', text: 'its concentration. / While it is naturally / drastically increased / present in the atmosphere, / human activities have' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'E) Word Derivation Cloze Test',
          points: '02 marks',
          items: [
            { ref: '18.', body: 'originate' },
            { ref: '19.', body: 'capturing' },
            { ref: '20.', body: 'proclaims / proclaimed' },
            { ref: '21.', body: 'collective' }
          ]
        },
        {
          label: 'F) Legend Completion',
          points: '02 marks',
          items: [
            { ref: '22.', body: 'Carbon Dioxide Removal' },
            { ref: '23.', body: 'Carbon Capture' },
            { ref: '24.', body: 'Utilization' },
            { ref: '25.', body: 'Storage' }
          ]
        },
        {
          label: 'G) Phrase Unscrambling',
          points: '02 marks',
          items: [
            { ref: '26.', body: 'It is essential for photosynthesis in plants and is a significant greenhouse gas.' },
            { ref: '27.', body: 'While it is naturally present in the atmosphere, human activities have drastically increased its concentration.' }
          ]
        }
      ]
    },
    {
      id: 'bac-s3-ang25o-writing',
      title: 'III. WRITING',
      pointsLabel: '04 marks',
      introBlock: 'Choose **ONE** topic and write between **100 and 150 words** about it.',
      parts: [
        {
          title: 'Topics (choose one)',
          points: '04 marks',
          questions: [
            {
              num: 'Topic 1.',
              text: 'All developed countries have built their economies on the extensive consumption of fossil-fuel-based energy. Now, they are using scientific arguments to discourage African leaders from exploiting their oil and gas deposits, officially to fight against global warming. Do you think our government should listen to these arguments? Why or why not?'
            },
            {
              num: 'Topic 2.',
              text: r`French president Emmanuel Macron was quoted saying: “By polluting the oceans, by not mitigating $\mathrm{CO}_2$ emissions, and by destroying our biodiversity, we are killing our planet. Let’s face it, there is no planet B.” Write down your reaction to this statement.`
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Marking scheme (official Answer Key)',
          points: '04 marks',
          items: [
            { ref: 'Relevance of ideas', body: 'Pertinence des idées par rapport au sujet choisi.', bareme: '02 marks' },
            { ref: 'Coherence', body: 'Cohérence logique et organisation du paragraphe.', bareme: '01 mark' },
            { ref: 'Language Use', body: 'Correction grammaticale, orthographe et richesse lexicale.', bareme: '01 mark' }
          ]
        }
      ]
    }
  ]
};
