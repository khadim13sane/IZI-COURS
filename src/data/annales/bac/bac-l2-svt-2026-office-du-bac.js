/**
 * BAC 2026, Sciences de la Vie et de la Terre L2, 1er groupe, session normale (Office du Baccalauréat, code 2026GL35NA0131).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-SVT-L2-1erGr__2026-07_SVT-L2-1ER-GR-26.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Corr-SVT-L2-1erGr__2026-07_L2_corrige-SVT-L2-1ER-GR-26.pdf
 * Concordance vérifiée : même code 2026GL35NA0131 sur l'épreuve et le corrigé, mêmes sujets (inflammation et phagocytose ; pancréas et glycémie ; arbre généalogique).
 * L'arbre généalogique et la courbe du document 2 sont décrits en texte (figures non reproduites).
 */
const r = String.raw;

export const BAC_L2_SVT_2026_OFFICE = {
  id: 'bac-l2-svt-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: 'Terminale L2',
  seriesCodes: ['L2'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2026 — SVT L2 · 1er groupe (Office du Bac)',
  durationMinutes: 180,
  durationLabel: '3 heures',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète : maîtrise des connaissances (réaction inflammatoire et phagocytose), exercice 1 (rôle du pancréas dans la régulation de la glycémie) et exercice 2 (transmission d’une maladie héréditaire autosomique, arbre généalogique).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GL35NA0131',
    duree: '3 heures',
    series: 'L2',
    coef: 'Coef. 2',
    discipline: 'S C I E N C E S   D E   L A   V I E   E T   D E   L A   T E R R E',
    notice: 'I. Maîtrise des connaissances (08 points) · II. Compétences méthodologiques (10 points) · Communication (02 points).'
  },
  exercises: [
    {
      id: 'bac-l2-svt26o-p1',
      title: 'I. MAÎTRISE DES CONNAISSANCES',
      pointsLabel: '08 points',
      introBlock: r`La défense de l’organisme contre un élément étranger peut se faire, de façon non spécifique, par la réaction inflammatoire suivie de la phagocytose.

Rappelle le déroulement de la réaction inflammatoire puis expose les étapes de la phagocytose.

Ta production comportera une introduction, un développement et une conclusion.`,
      inkSolution: [
        {
          label: 'Introduction (1,5 pt)',
          items: [
            { body: 'L’entrée d’un microbe dans l’organisme déclenche de la part du système immunitaire une réponse immédiate non spécifique, comme la réaction inflammatoire et la phagocytose.', bareme: '0,5 pt' },
            { body: 'Problème : comment se déroulent la réaction inflammatoire et la phagocytose ?', bareme: '0,5 pt' },
            { body: 'Annonce du plan : nous allons d’abord rappeler le déroulement de la réaction inflammatoire puis exposer les différentes étapes de la phagocytose.', bareme: '0,5 pt' }
          ]
        },
        {
          label: 'I. Le déroulement de la réaction inflammatoire (3 pts)',
          items: [
            { body: 'La réaction inflammatoire est une réponse rapide, locale et non spécifique de l’organisme face à une agression (microbes, blessure, corps étranger). Elle se manifeste par un gonflement, une douleur, une rougeur et une chaleur.', bareme: '01 pt' },
            { body: '- Un **gonflement** dû à une sortie de plasma dans le tissu, par une augmentation de la perméabilité vasculaire.', bareme: '0,5 pt' },
            { body: '- Une **douleur** causée par la stimulation des terminaisons nerveuses de la peau.', bareme: '0,5 pt' },
            { body: '- Une **rougeur** liée à une vasodilatation des capillaires.', bareme: '0,5 pt' },
            { body: '- Une **chaleur** due à un afflux massif de sang et à une forte activité cellulaire.', bareme: '0,5 pt' },
            { body: 'La réaction inflammatoire prépare le terrain à la phagocytose.' }
          ]
        },
        {
          label: 'II. Les étapes de la phagocytose (3 pts)',
          items: [
            { body: 'La phagocytose est un mécanisme par lequel des globules blancs (macrophages et polynucléaires) absorbent et détruisent les agents pathogènes. Elle se déroule en quatre étapes :', bareme: '01 pt' },
            { ref: '1re étape', body: '**Approche et adhésion** : le phagocyte s’approche de l’élément étranger et se fixe sur lui.', bareme: '0,5 pt' },
            { ref: '2e étape', body: '**Absorption ou ingestion** : le phagocyte entoure l’élément étranger (microbe) par des pseudopodes et l’enferme dans une vésicule appelée phagosome.', bareme: '0,5 pt' },
            { ref: '3e étape', body: '**Digestion** : le phagosome fusionne avec les lysosomes contenant les enzymes digestives pour former un phagolysosome. Le microbe est alors détruit.', bareme: '0,5 pt' },
            { ref: '4e étape', body: '**Rejet des déchets** : les débris sont expulsés hors de la cellule.', bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Conclusion (0,5 pt)',
          items: [
            { body: 'La réaction inflammatoire et la phagocytose constituent des remparts de l’organisme face à une agression extérieure. Ce mécanisme de défense inné et non spécifique permet de détecter rapidement l’élément étranger, de l’isoler et de le détruire efficacement grâce à l’action des phagocytes.', bareme: '0,5 pt' }
          ]
        }
      ],
      erratum: r`le corrigé écrit « pour fermer un phagolysosome » : il faut lire « pour former un phagolysosome ». La parenthèse du barème de la première étape de la phagocytose est restée ouverte dans l’original (« 0,5 point »). Le total des points du corrigé est bien de 08 : $1{,}5 + 3 + 3 + 0{,}5$.`
    },
    {
      id: 'bac-l2-svt26o-ex1',
      title: 'II. COMPÉTENCES MÉTHODOLOGIQUES — EXERCICE 1',
      pointsLabel: '05 points',
      introBlock: r`Pour mieux comprendre le rôle du pancréas dans la régulation de la glycémie, deux expériences ont été réalisées chez un chien.

**Expérience 1.** Après une ablation totale du pancréas, la glycémie est mesurée toutes les heures. Les résultats obtenus sont consignés dans le tableau suivant (**Document 1**). L’ablation du pancréas a lieu entre la 3ème et la 4ème heure : les mesures des heures 1 à 3 sont faites avant l’ablation.`,
      dataTable: {
        headers: ['Temps (heures)', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
        rows: [['Glycémie (g/L)', '1', '1', '1', '1,2', '1,35', '1,9', '2,4', '2,7', '2,9', '3,5', '3,5', '3,5']]
      },
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            { num: '1)', text: 'Décris l’évolution de la glycémie chez ce chien, puis tire une information sur le rôle du pancréas.', bareme: '02,5 points' }
          ]
        },
        {
          title: 'EXPÉRIENCE 2',
          points: '',
          statement: r`Sur un chien ayant subi une ablation du pancréas, une greffe d’un pancréas est réalisée. Des mesures de la glycémie sont effectuées à des intervalles réguliers. Les résultats obtenus sont représentés par le graphique du **Document 2**.

**Document 2** (figure non reproduite) : courbe de la glycémie (en g/L) en fonction du temps (en h). La glycémie part d’environ $3$ g/L et monte jusqu’à environ $4$ g/L ; la greffe du pancréas est indiquée par une droite verticale en pointillés, vers la 3ème heure. Ensuite la courbe décroît progressivement, atteint environ $1$ g/L vers la 7ème ou la 8ème heure, puis oscille autour de cette valeur jusqu’à la 12ème heure.`,
          questions: [
            { num: '2)', text: 'Décris l’évolution de la glycémie chez ce chien, puis tire une information supplémentaire.', bareme: '02,5 points' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Question 1 (02,5 pts)',
          items: [
            { body: 'De 1 à 3 heures (avant l’ablation du pancréas), la glycémie est constante à $1$ g/L.', bareme: '0,5 pt' },
            { body: 'De l’ablation à la 10ème heure, la glycémie augmente progressivement, passant de $1$ à $3{,}5$ g/L.', bareme: '0,5 pt' },
            { body: 'De 10 à 12 heures, la glycémie reste constante à $3{,}5$ g/L.', bareme: '0,5 pt' },
            { body: '**Information** : le pancréas a un rôle hypoglycémiant.', bareme: '01 pt' }
          ]
        },
        {
          label: 'Question 2 (02,5 pts)',
          items: [
            { body: 'Avant la greffe de pancréas chez le chien dépancréaté, la glycémie, qui était à $3$ g/L, a augmenté jusqu’à environ $4$ g/L.', bareme: '0,5 pt' },
            { body: 'Après la greffe de pancréas, la glycémie baisse progressivement pour retrouver sa valeur normale, au voisinage de $1$ g/L, vers la 7ème heure.', bareme: '01 pt' },
            { body: '**Information supplémentaire** : le pancréas exerce son rôle hypoglycémiant par voie sanguine (humorale).', bareme: '01 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-l2-svt26o-ex2',
      title: 'EXERCICE 2',
      pointsLabel: '05 points',
      introBlock: r`L’arbre généalogique suivant représente celui d’une famille dont certains membres sont atteints d’une maladie héréditaire due à une mutation d’un gène autosomique. Elle est caractérisée par une absorption excessive de fer par l’intestin entraînant son accumulation dans l’organisme.

**Arbre généalogique** (figure non reproduite ; légende : cercle = femme, carré = homme, symbole plein = malade, symbole vide = sain) :
- Génération I : couple I1 (homme sain) – I2 (femme saine) ; couple I3 (femme saine) – I4 (homme sain).
- Génération II : enfants de I1 et I2 : II1 (femme malade, mariée à II2, homme sain), II3 (homme sain) et II4 (homme sain, marié à II5, femme saine). Enfants de I3 et I4 : II6 (femme malade, mariée à II7, homme sain).
- Génération III : enfants de II1 et II2 : III1 (femme saine) et III2 (homme sain), des jumeaux. Enfants de II4 et II5 : III3 (homme sain), III4 (femme saine), III5 (femme saine) et III6 (homme malade). Enfants de II6 et II7 : III7 (homme sain), III8 (homme sain) et III9 (femme saine).`,
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            { num: '1)', text: 'L’allèle responsable de la maladie est-il récessif ou dominant ? Justifie ta réponse.', bareme: '01,5 point' },
            { num: '2)', text: r`Donne le ou les génotypes des individus suivants : $\text{II}_4$ ; $\text{II}_5$ ; $\text{III}_3$ ; $\text{III}_4$ ; $\text{III}_6$.`, bareme: '03,5 points' }
          ]
        },
        {
          title: 'COMMUNICATION',
          points: '02 points',
          statement: 'Plan de la maîtrise des connaissances (01 point) ; présentation (0,5 point) ; expression (0,5 point).',
          questions: []
        }
      ],
      inkSolution: [
        {
          label: 'Question 1 (01,5 pt)',
          items: [
            { body: 'L’allèle responsable de la maladie est **récessif**.', bareme: '0,5 pt' },
            { body: '**Justification** : l’individu $\\text{II}_1$ (ou $\\text{II}_6$ ou $\\text{III}_6$) est malade alors que ses parents sont sains. Donc l’allèle responsable de la maladie est présent chez les parents mais masqué par l’allèle sain, qui est dominant.', bareme: '01 pt' }
          ]
        },
        {
          label: 'Question 2 (03,5 pts)',
          items: [
            { body: 'Soit $S$ l’allèle normal dominant et $m$ l’allèle récessif responsable de la maladie.' },
            { body: r`$\text{II}_4 : \dfrac{S}{m}$ ; $\text{II}_5 : \dfrac{S}{m}$ ; $\text{III}_3 : \dfrac{S}{S}$ ou $\dfrac{S}{m}$ ; $\text{III}_4 : \dfrac{S}{S}$ ou $\dfrac{S}{m}$ ; $\text{III}_6 : \dfrac{m}{m}$.`, bareme: '0,5 pt × 7' }
          ]
        },
        {
          label: 'Communication (02 pts)',
          items: [
            { body: 'Plan de la maîtrise des connaissances : $01$ pt ; présentation : $0{,}5$ pt ; expression : $0{,}5$ pt.' }
          ]
        }
      ],
      erratum: r`$\text{II}_4$ et $\text{II}_5$ sont sains mais ont un enfant malade ($\text{III}_6$ : $\dfrac{m}{m}$) : ils sont nécessairement hétérozygotes $\dfrac{S}{m}$. La notation « $\text{III}_3$ : $\dfrac{S}{S}$ ou $\dfrac{S}{m}$ » compte pour deux génotypes, ce qui explique le « $0{,}5 \times 7$ » du barème : $\text{II}_4$, $\text{II}_5$, $\text{III}_6$ (un génotype chacun) et $\text{III}_3$, $\text{III}_4$ (deux génotypes chacun) font bien $7$ génotypes, soit $3{,}5$ points.`
    }
  ]
};
