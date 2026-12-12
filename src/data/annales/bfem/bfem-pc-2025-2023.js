/**
 * Annales complètes BFEM 3ème — Physique-Chimie (Sessions 2025, 2024, 2023 · Sénégal)
 * Format : sciences | Durée : 1 h 30 | Coef : 2 | Chimie (2 ex.) + Physique (2 ex. avec schémas SVG & KaTeX)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const LENS_2025_SVG = `
<svg viewBox="0 0 380 185" width="380" height="185" role="img" aria-label="Schéma optique d'une lentille convergente avec objet AB à 2f et image réelle A'B'" class="ar-svg-figure">
  <line x1="15" y1="95" x2="365" y2="95" stroke="#64748B" stroke-width="1.4" stroke-dasharray="5,4" />
  <line x1="190" y1="22" x2="190" y2="168" stroke="#0D244D" stroke-width="2.6" />
  <polyline points="183,30 190,20 197,30" fill="none" stroke="#0D244D" stroke-width="2.2" />
  <polyline points="183,160 190,170 197,160" fill="none" stroke="#0D244D" stroke-width="2.2" />
  <!-- Objet AB -->
  <line x1="70" y1="95" x2="70" y2="48" stroke="#0F766E" stroke-width="2.6" />
  <polyline points="64,56 70,46 76,56" fill="none" stroke="#0F766E" stroke-width="2.2" />
  <!-- Image A'B' -->
  <line x1="310" y1="95" x2="310" y2="142" stroke="#D94A2B" stroke-width="2.6" />
  <polyline points="304,134 310,144 316,134" fill="none" stroke="#D94A2B" stroke-width="2.2" />
  <!-- Rayons lumineux -->
  <polyline points="70,48 190,48 310,142" fill="none" stroke="#3B82F6" stroke-width="1.5" />
  <line x1="70" y1="48" x2="310" y2="142" stroke="#D97706" stroke-width="1.5" />
  <!-- Foyers -->
  <circle cx="130" cy="95" r="3" fill="#0D244D" />
  <circle cx="250" cy="95" r="3" fill="#0D244D" />
  <circle cx="190" cy="95" r="3" fill="#0D244D" />
  <text x="64" y="112" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0F766E">A</text>
  <text x="64" y="40" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0F766E">B</text>
  <text x="125" y="112" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0D244D">F</text>
  <text x="195" y="112" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0D244D">O</text>
  <text x="246" y="112" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0D244D">F'</text>
  <text x="305" y="88" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#D94A2B">A'</text>
  <text x="305" y="159" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#D94A2B">B'</text>
  <text x="190" y="180" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#334155">f = 20 cm · OA = 40 cm · OA' = 40 cm</text>
</svg>
`;

const PARALLEL_CIRCUIT_2025_SVG = `
<svg viewBox="0 0 360 180" width="360" height="180" role="img" aria-label="Circuit électrique avec deux résistors R1 et R2 en dérivation sous 12 V" class="ar-svg-figure">
  <rect x="45" y="34" width="270" height="114" fill="none" stroke="#0D244D" stroke-width="2" rx="4" />
  <line x1="135" y1="34" x2="135" y2="148" stroke="#0D244D" stroke-width="2" />
  <line x1="135" y1="91" x2="315" y2="91" stroke="#0D244D" stroke-width="2" />
  <!-- Générateur -->
  <circle cx="45" cy="91" r="18" fill="#FFFFFF" stroke="#0D244D" stroke-width="2" />
  <text x="45" y="95" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="800" fill="#0D244D">G</text>
  <text x="20" y="76" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">12 V</text>
  <!-- R1 -->
  <rect x="195" y="23" width="60" height="22" rx="4" fill="#EEF2FF" stroke="#3B82F6" stroke-width="2" />
  <text x="225" y="38" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#1E3A8A">R1 = 20 Ω</text>
  <!-- R2 -->
  <rect x="195" y="80" width="60" height="22" rx="4" fill="#E6F7F5" stroke="#0F766E" stroke-width="2" />
  <text x="225" y="95" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">R2 = 30 Ω</text>
  <circle cx="135" cy="34" r="3.5" fill="#D94A2B" />
  <circle cx="315" cy="91" r="3.5" fill="#D94A2B" />
  <text x="90" y="26" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">I →</text>
  <text x="180" y="169" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#334155">Association en dérivation : U = 12 V</text>
</svg>
`;

const MIXED_CIRCUIT_2024_SVG = `
<svg viewBox="0 0 370 175" width="370" height="175" role="img" aria-label="Circuit mixte R1 en série avec R2 et R3 en dérivation sous 16 V" class="ar-svg-figure">
  <rect x="35" y="34" width="300" height="108" fill="none" stroke="#0D244D" stroke-width="2" rx="4" />
  <line x1="195" y1="34" x2="195" y2="88" stroke="#0D244D" stroke-width="2" />
  <line x1="195" y1="88" x2="335" y2="88" stroke="#0D244D" stroke-width="2" />
  <circle cx="35" cy="88" r="17" fill="#FFFFFF" stroke="#0D244D" stroke-width="2" />
  <text x="35" y="92" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="800" fill="#0D244D">G</text>
  <text x="15" y="65" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#D94A2B">16 V</text>
  <rect x="88" y="23" width="66" height="22" rx="4" fill="#FFEDE9" stroke="#D94A2B" stroke-width="2" />
  <text x="121" y="38" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#B6240E">R1 = 10 Ω</text>
  <rect x="235" y="23" width="66" height="22" rx="4" fill="#EEF2FF" stroke="#3B82F6" stroke-width="2" />
  <text x="268" y="38" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#1E3A8A">R2 = 20 Ω</text>
  <rect x="235" y="77" width="66" height="22" rx="4" fill="#E6F7F5" stroke="#0F766E" stroke-width="2" />
  <text x="268" y="92" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">R3 = 20 Ω</text>
  <text x="185" y="164" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#334155">R1 en série avec (R2 // R3) · U = 16 V</text>
</svg>
`;

const TWO_LENSES_2023_SVG = `
<svg viewBox="0 0 360 165" width="360" height="165" role="img" aria-label="Association d'une lentille convergente L1 et d'une lentille divergente L2" class="ar-svg-figure">
  <line x1="20" y1="82" x2="340" y2="82" stroke="#64748B" stroke-width="1.4" stroke-dasharray="5,4" />
  <!-- L1 convergente -->
  <line x1="120" y1="22" x2="120" y2="142" stroke="#0F766E" stroke-width="2.6" />
  <polyline points="113,30 120,20 127,30" fill="none" stroke="#0F766E" stroke-width="2.2" />
  <polyline points="113,134 120,144 127,134" fill="none" stroke="#0F766E" stroke-width="2.2" />
  <text x="120" y="15" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0F766E">L1 (+4 δ)</text>
  <!-- L2 divergente -->
  <line x1="240" y1="22" x2="240" y2="142" stroke="#D94A2B" stroke-width="2.6" />
  <polyline points="233,20 240,30 247,20" fill="none" stroke="#D94A2B" stroke-width="2.2" />
  <polyline points="233,144 240,134 247,144" fill="none" stroke="#D94A2B" stroke-width="2.2" />
  <text x="240" y="15" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#D94A2B">L2 (-2 δ)</text>
  <text x="180" y="159" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#334155">L1 convergente (f1 = 25 cm) · L2 divergente (f2 = -50 cm)</text>
</svg>
`;

export const BFEM_PC_2025 = {
  id: 'bfem-pc-2025-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2025,
  coefficient: 2,
  durationMinutes: 90,
  durationLabel: '1 h 30',
  totalPoints: 20,
  isFree: true,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Physique-Chimie · Session 2025',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète sur 20 points : Chimie (Solutions aqueuses NaCl & réaction Acide–Zinc — 8 pts) et Physique (Lentille convergente & Résistances en dérivation — 12 pts).',
  exercises: [
    {
      id: 'bfem-pc-25-ex1',
      partLabel: 'Chimie · Exercice 1',
      title: 'Solutions aqueuses et dilution (Chlorure de sodium)',
      points: 4,
      intro:
        'On dissout une masse $m = 11,7\\text{ g}$ de chlorure de sodium ($\\text{NaCl}$, $M = 58,5\\text{ g/mol}$) dans l’eau distillée pour préparer $V = 0,5\\text{ L}$ d’une solution $S_1$.',
      questions: [
        { text: 'Calculer la concentration massique $C_m$ de la solution $S_1$.', bareme: '1 pt' },
        { text: 'Calculer la quantité de matière $n$ de $\\text{NaCl}$ dissoute puis la concentration molaire $C_1$ de $S_1$.', bareme: '1,5 pt' },
        { text: 'Quel volume $V_1$ de $S_1$ faut-il prélever pour préparer $V_2 = 200\\text{ mL}$ d’une solution diluée $S_2$ de concentration $C_2 = 0,1\\text{ mol/L}$ ? Préciser le volume d’eau distillée à ajouter.', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. $C_m = \\frac{m}{V} = \\frac{11,7}{0,5} = 23,4\\text{ g/L}$.',
        '2. $n = \\frac{m}{M} = \\frac{11,7}{58,5} = 0,2\\text{ mol}$ ; $C_1 = \\frac{n}{V} = \\frac{0,2}{0,5} = 0,4\\text{ mol/L}$.',
        '3. Au cours d’une dilution, $C_1 V_1 = C_2 V_2 \\Rightarrow V_1 = \\frac{0,1 \\times 200}{0,4} = 50\\text{ mL}$. Volume d’eau à ajouter : $V_{\\text{eau}} = V_2 - V_1 = 200 - 50 = 150\\text{ mL}$.'
      ],
      finalResult: '$C_m = 23,4\\text{ g/L}$ · $C_1 = 0,4\\text{ mol/L}$ · $V_1 = 50\\text{ mL}$ ($+ 150\\text{ mL}$ d’eau).'
    },
    {
      id: 'bfem-pc-25-ex2',
      partLabel: 'Chimie · Exercice 2',
      title: 'Action de l’acide chlorhydrique sur le zinc',
      points: 4,
      intro:
        'Dans un laboratoire de CEM à Dakar, on verse un excès d’acide chlorhydrique ($\\text{HCl}$) sur une masse $m = 6,5\\text{ g}$ de grenaille de zinc ($\\text{Zn}$). On donne $M(\\text{Zn}) = 65\\text{ g/mol}$ et $V_m = 24\\text{ L/mol}$.',
      questions: [
        { text: 'Écrire l’équation-bilan équilibrée de la réaction chimique.', bareme: '1 pt' },
        { text: 'Comment identifie-t-on expérimentalement le gaz qui se dégage ?', bareme: '1 pt' },
        { text: 'Calculer la quantité de matière de zinc réagi puis le volume $V(\\text{H}_2)$ de dihydrogène formé.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $\\text{Zn} + 2\\text{HCl} \\longrightarrow \\text{ZnCl}_2 + \\text{H}_2 \\uparrow$.',
        '2. Le gaz dégagé est le dihydrogène ($\\text{H}_2$) : il provoque une petite détonation (« aboiement ») à l’approche d’une flamme.',
        '3. $n(\\text{Zn}) = \\frac{6,5}{65} = 0,1\\text{ mol}$. D’après la stœchiométrie, $n(\\text{H}_2) = n(\\text{Zn}) = 0,1\\text{ mol}$, donc $V(\\text{H}_2) = 0,1 \\times 24 = 2,4\\text{ L}$.'
      ],
      finalResult: '$n(\\text{Zn}) = 0,1\\text{ mol}$ · $V(\\text{H}_2) = 2,4\\text{ L}$.'
    },
    {
      id: 'bfem-pc-25-ex3',
      partLabel: 'Physique · Exercice 3',
      title: 'Optique — Lentille convergente et construction d’image',
      points: 6,
      intro: 'Une lentille mince convergente $(L)$ possède une distance focale $f = 20\\text{ cm}$. On place un objet lumineux droit $AB$ de hauteur $2\\text{ cm}$ perpendiculairement à l’axe optique, à la distance $OA = 40\\text{ cm}$ devant la lentille.',
      figureSvg: LENS_2025_SVG,
      figureCaption: 'Fig. 1 — Construction de l’image $A\'B\'$ d’un objet $AB$ placé à $OA = 2f = 40\\text{ cm}$ d’une lentille convergente.',
      questions: [
        { text: 'Calculer la vergence $C$ de cette lentille en dioptries ($\\delta$).', bareme: '1,5 pt' },
        { text: 'Expliquer le tracé des deux rayons particuliers permettant de construire l’image $A\'B\'$ de $AB$.', bareme: '2 pts' },
        { text: 'Déterminer les caractéristiques exactes de l’image $A\'B\'$ (nature, sens, position $OA\'$ et taille $A\'B\'$).', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. On convertit $f = 20\\text{ cm} = 0,20\\text{ m}$ : $C = \\frac{1}{f} = \\frac{1}{0,20} = +5\\text{ }\\delta$.',
        '2. Rayon 1 : issu de $B$ et parallèle à l’axe optique, il émerge en passant par le foyer image $F\'$. Rayon 2 : issu de $B$ et passant par le centre optique $O$, il n’est pas dévié. Leur intersection donne $B\'$, puis $A\'$ est le projeté orthogonal de $B\'$ sur l’axe.',
        '3. Comme $OA = 2f = 40\\text{ cm}$, l’image $A\'B\'$ est réelle, renversée, située à $OA\' = 2f = 40\\text{ cm}$ derrière la lentille, et de même taille que l’objet : $A\'B\' = AB = 2\\text{ cm}$.'
      ],
      finalResult: '$C = +5\\text{ }\\delta$ · Image réelle, renversée, $OA\' = 40\\text{ cm}$ et $A\'B\' = 2\\text{ cm}$.'
    },
    {
      id: 'bfem-pc-25-ex4',
      partLabel: 'Physique · Exercice 4',
      title: 'Électricité — Association de résistors en dérivation',
      points: 6,
      intro: 'Deux résistors de résistances $R_1 = 20\\text{ }\\Omega$ et $R_2 = 30\\text{ }\\Omega$ sont montés en dérivation aux bornes d’un générateur maintenant une tension constante $U = 12\\text{ V}$.',
      figureSvg: PARALLEL_CIRCUIT_2025_SVG,
      figureCaption: 'Fig. 2 — Circuit électrique comprenant $R_1 = 20\\text{ }\\Omega$ et $R_2 = 30\\text{ }\\Omega$ en dérivation sous $U = 12\\text{ V}$.',
      questions: [
        { text: 'Calculer la résistance équivalente $R_{eq}$ de l’association.', bareme: '1,5 pt' },
        { text: 'Calculer l’intensité principale $I$ ainsi que les intensités $I_1$ et $I_2$ dans chaque branche.', bareme: '2 pts' },
        { text: 'Calculer la puissance électrique totale $\\mathcal{P}$ consommée et l’énergie $E$ dissipée en $30$ minutes (en joules puis en Wh).', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. $R_{eq} = \\frac{R_1 \\times R_2}{R_1 + R_2} = \\frac{20 \\times 30}{20 + 30} = \\frac{600}{50} = 12\\text{ }\\Omega$.',
        '2. $I = \\frac{U}{R_{eq}} = \\frac{12}{12} = 1\\text{ A}$. $I_1 = \\frac{12}{20} = 0,6\\text{ A}$ et $I_2 = \\frac{12}{30} = 0,4\\text{ A}$ (vérification : $I_1 + I_2 = 1\\text{ A}$).',
        '3. $\\mathcal{P} = U \\times I = 12 \\times 1 = 12\\text{ W}$. En $t = 30\\text{ min} = 1\\,800\\text{ s} = 0,5\\text{ h}$ : $E = 12 \\times 1\\,800 = 21\\,600\\text{ J}$ et $E = 12 \\times 0,5 = 6\\text{ Wh}$.'
      ],
      finalResult: '$R_{eq} = 12\\text{ }\\Omega$ · $I = 1\\text{ A}$ · $\\mathcal{P} = 12\\text{ W}$ · $E = 21\\,600\\text{ J} = 6\\text{ Wh}$.'
    }
  ]
};

export const BFEM_PC_2024 = {
  id: 'bfem-pc-2024-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2024,
  coefficient: 2,
  durationMinutes: 90,
  durationLabel: '1 h 30',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Physique-Chimie · Session 2024',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète sur 20 points : Chimie (Dosage acide–base & Combustion du butane — 8 pts) et Physique (Travail/puissance mécanique & Circuit mixte SVG — 12 pts).',
  exercises: [
    {
      id: 'bfem-pc-24-ex1',
      partLabel: 'Chimie · Exercice 1',
      title: 'Dosage acide-base (Acide chlorhydrique et soude)',
      points: 4,
      intro: 'On dose un volume $V_a = 20\\text{ mL}$ d’une solution d’acide chlorhydrique ($\\text{HCl}$) de concentration inconnue $C_a$ par une solution de soude ($\\text{NaOH}$) de concentration $C_b = 0,2\\text{ mol/L}$. L’équivalence est atteinte pour $V_b = 15\\text{ mL}$. ($M(\\text{NaCl}) = 58,5\\text{ g/mol}$)',
      questions: [
        { text: 'Écrire l’équation-bilan de la réaction de neutralisation et indiquer la valeur du pH à l’équivalence.', bareme: '1,5 pt' },
        { text: 'Calculer la concentration molaire $C_a$ de la solution acide.', bareme: '1,5 pt' },
        { text: 'Calculer la masse de sel ($\\text{NaCl}$) formé à l’équivalence.', bareme: '1 pt' }
      ],
      solutionSteps: [
        '1. $\\text{HCl} + \\text{NaOH} \\longrightarrow \\text{NaCl} + \\text{H}_2\\text{O}$. À l’équivalence, la solution est neutre : $\\text{pH} = 7$.',
        '2. Relation d’équivalence : $C_a V_a = C_b V_b \\Rightarrow C_a = \\frac{0,2 \\times 15}{20} = 0,15\\text{ mol/L}$.',
        '3. $n(\\text{NaCl}) = n_a = 0,15 \\times 0,020 = 3 \\times 10^{-3}\\text{ mol}$, donc $m(\\text{NaCl}) = 3 \\times 10^{-3} \\times 58,5 = 0,1755\\text{ g}$.'
      ],
      finalResult: '$C_a = 0,15\\text{ mol/L}$ · $m(\\text{NaCl}) = 0,1755\\text{ g}$.'
    },
    {
      id: 'bfem-pc-24-ex2',
      partLabel: 'Chimie · Exercice 2',
      title: 'Combustion complète du gaz butane',
      points: 4,
      intro: 'Une bouteille de gaz domestique au Sénégal contient du butane ($\\text{C}_4\\text{H}_{10}$). On réalise la combustion complète de $n = 0,2\\text{ mol}$ de butane dans le dioxygène ($V_m = 24\\text{ L/mol}$).',
      questions: [
        { text: 'Écrire et équilibrer l’équation-bilan de la combustion complète du butane.', bareme: '1,5 pt' },
        { text: 'Calculer le volume de dioxygène $V(\\text{O}_2)$ consommé.', bareme: '1,5 pt' },
        { text: 'Calculer le volume de dioxyde de carbone $V(\\text{CO}_2)$ dégagé.', bareme: '1 pt' }
      ],
      solutionSteps: [
        '1. $2\\text{C}_4\\text{H}_{10} + 13\\text{O}_2 \\longrightarrow 8\\text{CO}_2 + 10\\text{H}_2\\text{O}$.',
        '2. $\\frac{n(\\text{O}_2)}{13} = \\frac{n(\\text{C}_4\\text{H}_{10})}{2} \\Rightarrow n(\\text{O}_2) = \\frac{13}{2} \\times 0,2 = 1,3\\text{ mol}$, soit $V(\\text{O}_2) = 1,3 \\times 24 = 31,2\\text{ L}$.',
        '3. $n(\\text{CO}_2) = 4 \\times 0,2 = 0,8\\text{ mol}$, donc $V(\\text{CO}_2) = 0,8 \\times 24 = 19,2\\text{ L}$.'
      ],
      finalResult: '$V(\\text{O}_2) = 31,2\\text{ L}$ · $V(\\text{CO}_2) = 19,2\\text{ L}$.'
    },
    {
      id: 'bfem-pc-24-ex3',
      partLabel: 'Physique · Exercice 3',
      title: 'Mécanique — Travail, puissance et énergie potentielle',
      points: 6,
      intro: 'Un manœuvre monte un sac de mil de masse $m = 50\\text{ kg}$ du sol jusqu’au premier étage situé à une hauteur $h = 6\\text{ m}$ en une durée $t = 15\\text{ s}$. On prend $g = 10\\text{ N/kg}$.',
      questions: [
        { text: 'Calculer l’intensité du poids $P$ du sac de mil.', bareme: '1,5 pt' },
        { text: 'Calculer le travail mécanique $W$ nécessaire pour soulever ce sac à vitesse constante.', bareme: '1,5 pt' },
        { text: 'Calculer la puissance moyenne $\\mathcal{P}$ développée par le manœuvre.', bareme: '1,5 pt' },
        { text: 'Quelle est l’énergie potentielle de pesanteur $E_p$ acquise par le sac au premier étage ?', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. $P = m \\times g = 50 \\times 10 = 500\\text{ N}$.',
        '2. $W = P \\times h = 500 \\times 6 = 3\\,000\\text{ J}$.',
        '3. $\\mathcal{P} = \\frac{W}{t} = \\frac{3\\,000}{15} = 200\\text{ W}$.',
        '4. $E_p = m \\times g \\times h = 50 \\times 10 \\times 6 = 3\\,000\\text{ J}$.'
      ],
      finalResult: '$P = 500\\text{ N}$ · $W = E_p = 3\\,000\\text{ J}$ · $\\mathcal{P} = 200\\text{ W}$.'
    },
    {
      id: 'bfem-pc-24-ex4',
      partLabel: 'Physique · Exercice 4',
      title: 'Électricité — Association mixte de résistors',
      points: 6,
      intro: 'Un circuit alimenté sous $U = 16\\text{ V}$ associe un résistor $R_1 = 10\\text{ }\\Omega$ en série avec deux résistors identiques $R_2 = 20\\text{ }\\Omega$ et $R_3 = 20\\text{ }\\Omega$ montés en dérivation.',
      figureSvg: MIXED_CIRCUIT_2024_SVG,
      figureCaption: 'Fig. 3 — Association mixte : $R_1 = 10\\text{ }\\Omega$ en série avec $(R_2 // R_3)$ sous $U = 16\\text{ V}$.',
      questions: [
        { text: 'Calculer la résistance équivalente $R_{23}$ de la dérivation $(R_2 // R_3)$ puis la résistance totale $R_{eq}$.', bareme: '2 pts' },
        { text: 'Calculer l’intensité principale $I$ débitée par le générateur.', bareme: '1,5 pt' },
        { text: 'Déterminer les tensions $U_1$ aux bornes de $R_1$ et $U_{23}$ aux bornes de la dérivation, puis les intensités $I_2$ et $I_3$.', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. $R_{23} = \\frac{20 \\times 20}{20 + 20} = 10\\text{ }\\Omega$, donc $R_{eq} = R_1 + R_{23} = 10 + 10 = 20\\text{ }\\Omega$.',
        '2. $I = \\frac{U}{R_{eq}} = \\frac{16}{20} = 0,8\\text{ A}$.',
        '3. $U_1 = R_1 \\times I = 10 \\times 0,8 = 8\\text{ V}$ ; $U_{23} = U - U_1 = 16 - 8 = 8\\text{ V}$. $I_2 = I_3 = \\frac{8}{20} = 0,4\\text{ A}$.'
      ],
      finalResult: '$R_{eq} = 20\\text{ }\\Omega$ · $I = 0,8\\text{ A}$ · $U_1 = U_{23} = 8\\text{ V}$ · $I_2 = I_3 = 0,4\\text{ A}$.'
    }
  ]
};

export const BFEM_PC_2023 = {
  id: 'bfem-pc-2023-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2023,
  coefficient: 2,
  durationMinutes: 90,
  durationLabel: '1 h 30',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Physique-Chimie · Session 2023',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète sur 20 points : Chimie (Solution de soude & Réaction Acide–Fer — 8 pts) et Physique (Lentilles accolées / défauts de l’œil SVG & Facture électrique FCFA — 12 pts).',
  exercises: [
    {
      id: 'bfem-pc-23-ex1',
      partLabel: 'Chimie · Exercice 1',
      title: 'Préparation et dilution d’une solution d’hydroxyde de sodium',
      points: 4,
      intro: 'On dissout $m = 8\\text{ g}$ d’hydroxyde de sodium ($\\text{NaOH}$, $M = 40\\text{ g/mol}$) dans de l’eau distillée pour obtenir $V = 400\\text{ mL}$ de solution $S$.',
      questions: [
        { text: 'Calculer la concentration massique $C_m$ et la concentration molaire $C$ de $S$.', bareme: '2 pts' },
        { text: 'On prélève $100\\text{ mL}$ de $S$ auxquels on ajoute $400\\text{ mL}$ d’eau distillée. Calculer la nouvelle concentration $C\'$.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $V = 0,4\\text{ L}$ : $C_m = \\frac{8}{0,4} = 20\\text{ g/L}$ ; $n = \\frac{8}{40} = 0,2\\text{ mol}$ ; $C = \\frac{0,2}{0,4} = 0,5\\text{ mol/L}$.',
        '2. Volume final $V\' = 100 + 400 = 500\\text{ mL}$. $C\' = \\frac{C \\times 100}{500} = \\frac{0,5}{5} = 0,1\\text{ mol/L}$.'
      ],
      finalResult: '$C_m = 20\\text{ g/L}$ · $C = 0,5\\text{ mol/L}$ · $C\' = 0,1\\text{ mol/L}$.'
    },
    {
      id: 'bfem-pc-23-ex2',
      partLabel: 'Chimie · Exercice 2',
      title: 'Action de l’acide chlorhydrique sur le fer',
      points: 4,
      intro: 'On attaque $m = 5,6\\text{ g}$ de limaille de fer ($M(\\text{Fe}) = 56\\text{ g/mol}$) par un excès d’acide chlorhydrique ($V_m = 24\\text{ L/mol}$).',
      questions: [
        { text: 'Écrire l’équation-bilan de la réaction et indiquer le test caractérisant les ions $\\text{Fe}^{2+}$ formés.', bareme: '2 pts' },
        { text: 'Calculer le volume de dihydrogène dégagé.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $\\text{Fe} + 2\\text{HCl} \\longrightarrow \\text{FeCl}_2 + \\text{H}_2 \\uparrow$. Avec la soude ($\\text{NaOH}$), les ions $\\text{Fe}^{2+}$ donnent un précipité vert d’hydroxyde de fer (II).',
        '2. $n(\\text{Fe}) = \\frac{5,6}{56} = 0,1\\text{ mol} = n(\\text{H}_2) \\Rightarrow V(\\text{H}_2) = 0,1 \\times 24 = 2,4\\text{ L}$.'
      ],
      finalResult: 'Précipité vert avec $\\text{NaOH}$ · $V(\\text{H}_2) = 2,4\\text{ L}$.'
    },
    {
      id: 'bfem-pc-23-ex3',
      partLabel: 'Physique · Exercice 3',
      title: 'Optique — Lentilles accolées et défauts de l’œil',
      points: 6,
      intro: 'On dispose d’une lentille convergente $L_1$ de distance focale $f_1 = 25\\text{ cm}$ et d’une lentille divergente $L_2$ de vergence $C_2 = -2\\text{ }\\delta$.',
      figureSvg: TWO_LENSES_2023_SVG,
      figureCaption: 'Fig. 4 — Représentation symbolique des lentilles $L_1$ (convergente) et $L_2$ (divergente).',
      questions: [
        { text: 'Calculer la vergence $C_1$ de $L_1$ et la distance focale $f_2$ de $L_2$.', bareme: '2 pts' },
        { text: 'On accole $L_1$ et $L_2$. Calculer la vergence $C$ et la distance focale $f$ du système équivalent. Est-il convergent ou divergent ?', bareme: '2 pts' },
        { text: 'Laquelle de ces deux lentilles permet de corriger un œil myope ? Justifier.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $C_1 = \\frac{1}{0,25} = +4\\text{ }\\delta$ ; $f_2 = \\frac{1}{-2} = -0,5\\text{ m} = -50\\text{ cm}$.',
        '2. Pour deux lentilles accolées : $C = C_1 + C_2 = 4 - 2 = +2\\text{ }\\delta > 0$ (système convergent) et $f = \\frac{1}{2} = 0,5\\text{ m} = 50\\text{ cm}$.',
        '3. Un œil myope est trop convergent (l’image se forme avant la rétine) : on le corrige avec une lentille divergente ($L_2$).'
      ],
      finalResult: '$C_1 = +4\\text{ }\\delta$, $f_2 = -50\\text{ cm}$, $C = +2\\text{ }\\delta$ ($f = 50\\text{ cm}$) · Myopie corrigée par $L_2$.'
    },
    {
      id: 'bfem-pc-23-ex4',
      partLabel: 'Physique · Exercice 4',
      title: 'Électricité — Effet Joule et consommation domestique (FCFA)',
      points: 6,
      intro: 'Un fer à repasser porte les indications nominales ($220\\text{ V}$ ; $1\\,100\\text{ W}$). Il fonctionne $2\\text{ heures}$ par jour pendant un mois de $30\\text{ jours}$. Le prix du kilowattheure est de $100\\text{ FCFA}$.',
      questions: [
        { text: 'Calculer l’intensité nominale $I$ et la résistance $R$ du fer à repasser.', bareme: '2 pts' },
        { text: 'Calculer l’énergie électrique consommée en un mois en kWh puis en mégajoules (MJ).', bareme: '2,5 pts' },
        { text: 'Calculer le coût mensuel de fonctionnement de cet appareil en FCFA.', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. $I = \\frac{\\mathcal{P}}{U} = \\frac{1\\,100}{220} = 5\\text{ A}$ ; $R = \\frac{U}{I} = \\frac{220}{5} = 44\\text{ }\\Omega$.',
        '2. Durée totale $t = 2 \\times 30 = 60\\text{ h}$. $E = 1,1\\text{ kW} \\times 60\\text{ h} = 66\\text{ kWh}$. En MJ : $66 \\times 3,6 = 237,6\\text{ MJ}$.',
        '3. Coût $= 66 \\times 100 = 6\\,600\\text{ FCFA}$.'
      ],
      finalResult: '$I = 5\\text{ A}$, $R = 44\\text{ }\\Omega$, $E = 66\\text{ kWh} = 237,6\\text{ MJ}$, Coût $= 6\\,600\\text{ FCFA}$.'
    }
  ]
};
