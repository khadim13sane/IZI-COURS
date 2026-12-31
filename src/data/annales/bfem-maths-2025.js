/**
 * Sujet pilote BFEM 2025 — Mathématiques (Sénégal · DEXCO)
 * Corrigé 100 % original rédigé et vérifié pour DaradjiSN.
 */

const THALES_SVG = `
<svg viewBox="0 0 360 210" width="360" height="210" role="img" aria-label="Triangle ABC coupé par une parallèle (MN) à (BC)" class="ar-svg-figure">
  <polygon points="180,22 48,184 312,184" fill="rgba(59, 130, 246, 0.06)" stroke="#0D244D" stroke-width="2.2" stroke-linejoin="round" />
  <line x1="127" y1="87" x2="233" y2="87" stroke="#D94A2B" stroke-width="2.4" />
  <circle cx="180" cy="22" r="3.5" fill="#0D244D" />
  <circle cx="48" cy="184" r="3.5" fill="#0D244D" />
  <circle cx="312" cy="184" r="3.5" fill="#0D244D" />
  <circle cx="127" cy="87" r="3.5" fill="#D94A2B" />
  <circle cx="233" cy="87" r="3.5" fill="#D94A2B" />
  <text x="180" y="14" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">A</text>
  <text x="34" y="192" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">B</text>
  <text x="326" y="192" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">C</text>
  <text x="111" y="88" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#D94A2B">M</text>
  <text x="249" y="88" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#D94A2B">N</text>
  <text x="134" y="54" text-anchor="end" font-family="Sora, sans-serif" font-size="11.5" font-weight="600" fill="#334155">AM = 4 cm</text>
  <text x="72" y="140" text-anchor="end" font-family="Sora, sans-serif" font-size="11.5" font-weight="600" fill="#334155">AB = 10 cm</text>
  <text x="180" y="203" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="600" fill="#334155">BC = 15 cm</text>
  <text x="180" y="79" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">(MN) // (BC)</text>
</svg>
`;

const CONE_SVG = `
<svg viewBox="0 0 340 230" width="340" height="230" role="img" aria-label="Cône de révolution coupé à mi-hauteur parallèlement à sa base" class="ar-svg-figure">
  <ellipse cx="170" cy="186" rx="92" ry="20" fill="rgba(15, 118, 110, 0.08)" stroke="#0D244D" stroke-width="2" />
  <ellipse cx="170" cy="108" rx="46" ry="10" fill="rgba(217, 74, 43, 0.14)" stroke="#D94A2B" stroke-width="2" />
  <line x1="170" y1="30" x2="78" y2="186" stroke="#0D244D" stroke-width="2.1" />
  <line x1="170" y1="30" x2="262" y2="186" stroke="#0D244D" stroke-width="2.1" />
  <line x1="170" y1="30" x2="170" y2="186" stroke="#0F766E" stroke-width="1.8" stroke-dasharray="5,4" />
  <line x1="170" y1="186" x2="262" y2="186" stroke="#0D244D" stroke-width="1.6" stroke-dasharray="4,3" />
  <line x1="170" y1="108" x2="216" y2="108" stroke="#D94A2B" stroke-width="1.6" stroke-dasharray="4,3" />
  <circle cx="170" cy="30" r="3.5" fill="#0D244D" />
  <circle cx="170" cy="108" r="3" fill="#D94A2B" />
  <circle cx="170" cy="186" r="3" fill="#0D244D" />
  <text x="170" y="20" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">S</text>
  <text x="158" y="112" text-anchor="end" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">O'</text>
  <text x="158" y="191" text-anchor="end" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">O</text>
  <text x="272" y="190" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">A</text>
  <text x="225" y="111" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">A'</text>
  <text x="218" y="178" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="600" fill="#334155">R = 6 cm</text>
  <text x="162" y="152" text-anchor="end" font-family="Sora, sans-serif" font-size="11" font-weight="600" fill="#0F766E">h = 8 cm</text>
</svg>
`;

export const BFEM_MATHS_2025 = {
  id: 'bfem-maths-2025-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  series: 'Collège · 3ème',
  sessionLabel: 'Session normale · 1er groupe',
  year: 2025,
  coefficient: 3,
  durationMinutes: 120,
  durationLabel: '2 heures',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  title: 'Annales du BFEM — Mathématiques · Session 2025',
  sourceNotice: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  description:
    'Épreuve complète sur 20 points : Exercice 1 (QCM et figure de Thalès — 6 pts), Exercice 2 (Statistiques en classes — 6 pts) et Problème (Cône de révolution et tronc de cône — 8 pts).',
  exercises: [
    {
      id: 'bfem-2025-ex1',
      title: 'Exercice 1 : QCM — Calcul numérique, équations, Thalès et trigonométrie',
      points: 6,
      intro:
        'Pour chacune des quatre questions du tableau ci-dessous, une seule des trois réponses proposées (A, B ou C) est exacte. Indiquer sur la copie le numéro de la question suivi de la lettre correspondant à la bonne réponse. Chaque bonne réponse rapporte 1,5 point.',
      figureSvg: THALES_SVG,
      figureCaption: 'Fig. 1 — Triangle $ABC$ avec $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$ ($AM = 4\\text{ cm}$, $AB = 10\\text{ cm}$, $BC = 15\\text{ cm}$).',
      qcmTable: [
        {
          num: '1',
          question: 'L’écriture simplifiée de $\\sqrt{48} - \\sqrt{12}$ sous la forme $a\\sqrt{3}$ est : (1,5 pt)',
          a: '$2\\sqrt{3}$',
          b: '$6\\sqrt{3}$',
          c: '$\\sqrt{36}$'
        },
        {
          num: '2',
          question: 'L’ensemble des solutions dans $\\mathbb{R}$ de $(2x - 6)(x + 5) = 0$ est : (1,5 pt)',
          a: '$\\{-3 \\,;\\, 5\\}$',
          b: '$\\{3 \\,;\\, -5\\}$',
          c: '$\\{6 \\,;\\, -5\\}$'
        },
        {
          num: '3',
          question: 'Sur la figure 1 ci-dessus, la longueur exacte du segment $[MN]$ est : (1,5 pt)',
          a: '$4\\text{ cm}$',
          b: '$6\\text{ cm}$',
          c: '$7,5\\text{ cm}$'
        },
        {
          num: '4',
          question: 'Si $\\alpha$ est un angle aigu tel que $\\cos\\alpha = 0,6$, alors $\\sin\\alpha$ vaut : (1,5 pt)',
          a: '$0,4$',
          b: '$0,64$',
          c: '$0,8$'
        }
      ],
      qcmCorrection: [
        {
          num: '1',
          answer: 'A ($2\\sqrt{3}$)',
          justification: '$\\sqrt{48} = \\sqrt{16 \\times 3} = 4\\sqrt{3}$ et $\\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt{3}$, donc $4\\sqrt{3} - 2\\sqrt{3} = 2\\sqrt{3}$.'
        },
        {
          num: '2',
          answer: 'B ($\\{3 \\,;\\, -5\\}$)',
          justification: 'Par la règle du produit nul : $2x - 6 = 0 \\iff x = 3$ ou $x + 5 = 0 \\iff x = -5$.'
        },
        {
          num: '3',
          answer: 'B ($6\\text{ cm}$)',
          justification: 'D’après le théorème de Thalès (Fig. 1), $\\frac{MN}{BC} = \\frac{AM}{AB} \\implies \\frac{MN}{15} = \\frac{4}{10} \\implies MN = \\frac{4 \\times 15}{10} = 6\\text{ cm}$.'
        },
        {
          num: '4',
          answer: 'C ($0,8$)',
          justification: '$\\cos^2\\alpha + \\sin^2\\alpha = 1 \\implies \\sin^2\\alpha = 1 - 0,36 = 0,64$. Comme $\\sin\\alpha > 0$, $\\sin\\alpha = \\sqrt{0,64} = 0,8$.'
        }
      ]
    },
    {
      id: 'bfem-2025-ex2',
      title: 'Exercice 2 : Statistiques — Résultats d’une classe de 3ème',
      points: 6,
      intro:
        'Le tableau ci-dessous présente la répartition des notes sur 20 obtenues par les $40$ élèves d’une classe de 3ème lors d’un devoir commun de Mathématiques :',
      dataTable: {
        headers: ['Classes de notes', '$[0 ; 5[$', '$[5 ; 10[$', '$[10 ; 15[$', '$[15 ; 20[$'],
        rows: [['Effectifs ($n_i$)', '$4$', '$12$', '$16$', '$8$']]
      },
      questions: [
        { text: 'Préciser la population étudiée, le caractère et sa nature, puis indiquer la classe modale.', bareme: '1 pt' },
        { text: 'Recopier et compléter le tableau en ajoutant les centres de classes $c_i$, les effectifs cumulés croissants (ECC) et les fréquences en pourcentage ($f_i$).', bareme: '1,5 pt' },
        { text: 'Calculer la note moyenne $\\bar{x}$ de la classe.', bareme: '1,5 pt' },
        { text: 'Déterminer la classe médiane puis calculer la note médiane $M_e$ par interpolation linéaire.', bareme: '2 pts' }
      ],
      solutionTable: {
        headers: ['Classes', '$[0 ; 5[$', '$[5 ; 10[$', '$[10 ; 15[$', '$[15 ; 20[$', 'Total'],
        rows: [
          ['Effectif $n_i$', '$4$', '$12$', '$16$', '$8$', '$N = 40$'],
          ['Centre $c_i$', '$2,5$', '$7,5$', '$12,5$', '$17,5$', '—'],
          ['$n_i \\times c_i$', '$10$', '$90$', '$200$', '$140$', '$440$'],
          ['ECC', '$4$', '$16$', '$32$', '$40$', '—'],
          ['Fréquence $f_i$ (en $\\%$)', '$10\\%$', '$30\\%$', '$40\\%$', '$20\\%$', '$100\\%$']
        ]
      },
      solutionSteps: [
        'Population : les $40$ élèves de la classe de 3ème. Caractère : la note obtenue en Mathématiques (caractère quantitatif continu). Comme toutes les classes ont la même amplitude ($5$), la classe modale est celle d’effectif maximal ($16$) : $[10 ; 15[$.',
        'Tableau complété ci-dessus : les centres valent $\\frac{a+b}{2}$, les ECC s’obtiennent par sommes cumulées ($4$, $16$, $32$, $40$) et les fréquences valent $\\frac{n_i}{40} \\times 100$.',
        'Calcul de la moyenne : $\\bar{x} = \\frac{\\sum n_i c_i}{N} = \\frac{10 + 90 + 200 + 140}{40} = \\frac{440}{40} = 11$.',
        'Demi-effectif : $\\frac{N}{2} = \\frac{40}{2} = 20$. Comme $\\text{ECC}([5;10[) = 16 < 20 \\le 32 = \\text{ECC}([10;15[)$, la classe médiane est $[10 ; 15[$ (effectif $16$, amplitude $5$). Par interpolation linéaire : $M_e = 10 + \\frac{20 - 16}{16} \\times 5 = 10 + 1,25 = 11,25$.'
      ],
      finalResult: 'Classe modale : $[10 ; 15[$ · Moyenne $\\bar{x} = 11/20$ · Médiane $M_e = 11,25/20$.'
    },
    {
      id: 'bfem-2025-prob',
      title: 'Problème : Géométrie dans l’espace — Cône de révolution et tronc de cône',
      points: 8,
      intro:
        'Un artisan fabrique des récipients coniques métalliques. On modélise le cône de révolution complet de sommet $S$, de centre de base $O$, de rayon $OA = R = 6\\text{ cm}$ et de hauteur $SO = h = 8\\text{ cm}$ (voir Figure 2). On prendra $\\pi \\approx 3,14$ pour les valeurs approchées.',
      figureSvg: CONE_SVG,
      figureCaption: 'Fig. 2 — Cône de révolution $(S, O, A)$ de rayon $R = 6\\text{ cm}$, de hauteur $h = 8\\text{ cm}$, coupé à mi-hauteur en $O’$ parallèlement à sa base.',
      questions: [
        { text: 'Calculer la longueur exacte de la génératrice $SA$ du cône.', bareme: '1,5 pt' },
        { text: 'Calculer l’aire latérale exacte $\\mathcal{A}_{\\text{lat}}$ puis le volume exact $V$ du grand cône (en fonction de $\\pi$), ainsi qu’une valeur approchée de $V$ au centième près.', bareme: '2 pts' },
        { text: 'On coupe ce cône par un plan parallèle à sa base passant par le milieu $O’$ de $[SO]$. Préciser la nature de la section et calculer son rayon $R’ = O’A’$.', bareme: '1,5 pt' },
        { text: 'Calculer le volume exact $V’$ du petit cône de sommet $S$ obtenu après section.', bareme: '1,5 pt' },
        { text: 'En déduire le volume exact $V_{\\text{tronc}}$ (en fonction de $\\pi$) puis la valeur approchée en $\\text{cm}^3$ du récipient en forme de tronc de cône.', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        'Le triangle $SOA$ est rectangle en $O$. D’après le théorème de Pythagore : $SA^2 = SO^2 + OA^2 = 8^2 + 6^2 = 64 + 36 = 100$, d’où $SA = \\sqrt{100} = 10\\text{ cm}$.',
        'Aire latérale : $\\mathcal{A}_{\\text{lat}} = \\pi \\times R \\times g = \\pi \\times 6 \\times 10 = 60\\pi\\text{ cm}^2$. Volume du grand cône : $V = \\frac{1}{3}\\pi R^2 h = \\frac{1}{3}\\pi \\times 6^2 \\times 8 = 96\\pi\\text{ cm}^3 \\approx 96 \\times 3,14 = 301,44\\text{ cm}^3$.',
        'La section d’un cône par un plan parallèle à sa base est un disque réduit de centre $O’$. Le rapport de réduction vaut $k = \\frac{SO’}{SO} = \\frac{4}{8} = \\frac{1}{2}$, donc $R’ = k \\times R = \\frac{1}{2} \\times 6 = 3\\text{ cm}$.',
        'Le volume est multiplié par $k^3 = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$ : $V’ = \\frac{1}{8} \\times V = \\frac{96\\pi}{8} = 12\\pi\\text{ cm}^3$.',
        'Volume du tronc de cône : $V_{\\text{tronc}} = V - V’ = 96\\pi - 12\\pi = 84\\pi\\text{ cm}^3 \\approx 84 \\times 3,14 = 263,76\\text{ cm}^3$.'
      ],
      finalResult: '$SA = 10\\text{ cm}$ · $V = 96\\pi\\text{ cm}^3$ · $V’ = 12\\pi\\text{ cm}^3$ · $V_{\\text{tronc}} = 84\\pi\\text{ cm}^3 \\approx 263,76\\text{ cm}^3$.'
    }
  ]
};
