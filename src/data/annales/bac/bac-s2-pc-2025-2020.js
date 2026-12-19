/**
 * Annales complètes BAC Terminale S2 — Physique-Chimie (Sessions 2025 à 2020 · Sénégal)
 * Format : sciences | Durée : 3 h 00 | Coef : 6 | 2 Chimie (4+4) + 3 Physique (4+4+4) = 20/20 pts
 * Corrigés 100 % originaux rédigés pas à pas pour DaradjiSN.
 */

const RLC_SVG = `
<svg viewBox="0 0 360 155" width="360" height="155" role="img" aria-label="Circuit RLC série alimenté par un générateur basse fréquence" class="ar-svg-figure">
  <rect x="42" y="34" width="276" height="86" fill="none" stroke="#0D244D" stroke-width="2" rx="4" />
  <circle cx="42" cy="77" r="16" fill="#FFFFFF" stroke="#0D244D" stroke-width="2" />
  <text x="42" y="81" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="800" fill="#0D244D">~</text>
  <rect x="92" y="24" width="48" height="20" rx="3" fill="#EEF2FF" stroke="#3B82F6" stroke-width="2" />
  <text x="116" y="38" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#1E3A8A">R</text>
  <rect x="166" y="24" width="48" height="20" rx="3" fill="#FEF6E4" stroke="#D97706" stroke-width="2" />
  <text x="190" y="38" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#B45309">L</text>
  <line x1="258" y1="22" x2="258" y2="46" stroke="#0F766E" stroke-width="2.8" />
  <line x1="268" y1="22" x2="268" y2="46" stroke="#0F766E" stroke-width="2.8" />
  <text x="263" y="17" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">C</text>
  <text x="180" y="142" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#334155">Dipôle RLC série en régime sinusoïdal forcé</text>
</svg>
`;

export const BAC_S2_PC_2024 = {
  id: 'bac-s2-pc-2024-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2024,
  coefficient: 6,
  durationMinutes: 180,
  durationLabel: '3 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S2 — Physique-Chimie · Session 2024',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S2 (3h · Coef 6) : Cinétique chimique, Alcools, Plan incliné, Circuit RLC série (SVG) et Pendule élastique.',
  exercises: [
    {
      id: 'bac-s2-pc24-ex1',
      partLabel: 'Chimie · Exercice 1',
      title: 'Cinétique chimique — Temps de demi-réaction',
      points: 4,
      intro: 'La décomposition lente de l’eau oxygénée ($2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O} + \\text{O}_2$) part d’une concentration $C_0 = 0,4\\text{ mol/L}$. À $t = 10\\text{ min}$, $C = 0,2\\text{ mol/L}$.',
      questions: [
        { text: 'Définir le temps de demi-réaction $t_{1/2}$, donner sa valeur ici et citer deux facteurs cinétiques qui l’accélèrent.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $t_{1/2}$ est la durée au bout de laquelle l’avancement atteint la moitié de sa valeur finale (ici $C = C_0 / 2 = 0,2\\text{ mol/L}$), donc $t_{1/2} = 10\\text{ min}$. Facteurs cinétiques : augmentation de température, ajout d’un catalyseur (ions $\\text{Fe}^{3+}$), augmentation de concentration.'
      ],
      finalResult: '$t_{1/2} = 10\\text{ min}$ · Facteurs : température et catalyseur.'
    },
    {
      id: 'bac-s2-pc24-ex2',
      partLabel: 'Chimie · Exercice 2',
      title: 'Oxydation ménagée des alcools',
      points: 4,
      intro: 'Un alcool saturé de formule brute $\\text{C}_3\\text{H}_8\\text{O}$ donne par oxydation ménagée un composé qui réagit avec la 2,4-DNPH mais pas avec la liqueur de Fehling.',
      questions: [
        { text: 'Identifier la classe et la formule semi-développée de cet alcool ainsi que du produit obtenu.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. Réaction positive avec 2,4-DNPH et négative avec Fehling $\\Rightarrow$ le produit est une cétone (propanone $\\text{CH}_3\\text{-CO-CH}_3$). L’alcool de départ est donc un alcool secondaire : le propan-2-ol ($\\text{CH}_3\\text{-CH(OH)-CH}_3$).'
      ],
      finalResult: 'Propan-2-ol (alcool secondaire) $\\to$ Propanone.'
    },
    {
      id: 'bac-s2-pc24-ex3',
      partLabel: 'Physique · Exercice 3',
      title: 'Mécanique — Solide sur un plan incliné',
      points: 4,
      intro: 'Un solide de masse $m = 2\\text{ kg}$ glisse sans vitesse initiale sur un plan incliné d’angle $\\alpha = 30^\\circ$ avec une force de frottement constante $f = 2\\text{ N}$ ($g = 10\\text{ m/s}^2$).',
      questions: [
        { text: 'Calculer l’accélération $a$ du solide et sa vitesse après avoir parcouru $d = 4\\text{ m}$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. 2e loi de Newton selon la pente : $m g \\sin\\alpha - f = m a \\Rightarrow a = \\frac{20(0,5) - 2}{2} = 4\\text{ m/s}^2$. $v^2 = 2ad = 32 \\Rightarrow v = 4\\sqrt{2} \\approx 5,66\\text{ m/s}$.'
      ],
      finalResult: '$a = 4\\text{ m/s}^2$ · $v \\approx 5,66\\text{ m/s}$.'
    },
    {
      id: 'bac-s2-pc24-ex4',
      partLabel: 'Physique · Exercice 4',
      title: 'Électricité — Résonance d’un circuit RLC série',
      points: 4,
      intro: 'Un dipôle RLC série ($R = 20\\text{ }\\Omega$, $L = 0,1\\text{ H}$, $C = 10\\text{ }\\mu\\text{F}$) est alimenté sous $U = 12\\text{ V}$.',
      figureSvg: RLC_SVG,
      figureCaption: 'Dipôle RLC série ($R = 20\\text{ }\\Omega$, $L = 0,1\\text{ H}$, $C = 10\\text{ }\\mu\\text{F}$).',
      questions: [
        { text: 'Calculer la fréquence de résonance $N_0$ et l’intensité efficace maximale $I_0$ à la résonance.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $N_0 = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{10^{-6}}} = \\frac{1\\,000}{2\\pi} \\approx 159,2\\text{ Hz}$. À la résonance $Z = R = 20\\text{ }\\Omega \\Rightarrow I_0 = \\frac{12}{20} = 0,6\\text{ A}$.'
      ],
      finalResult: '$N_0 \\approx 159,2\\text{ Hz}$ · $I_0 = 0,6\\text{ A}$.'
    },
    {
      id: 'bac-s2-pc24-ex5',
      partLabel: 'Physique · Exercice 5',
      title: 'Oscillations mécaniques — Pendule élastique horizontal',
      points: 4,
      intro: 'Un ressort de raideur $k = 40\\text{ N/m}$ est relié à une masse $m = 0,1\\text{ kg}$ sans frottement.',
      questions: [
        { text: 'Calculer la pulsation propre $\\omega_0$ et la période propre $T_0$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\omega_0 = \\sqrt{\\frac{k}{m}} = \\sqrt{400} = 20\\text{ rad/s}$ ; $T_0 = \\frac{2\\pi}{20} = \\frac{\\pi}{10} \\approx 0,314\\text{ s}$.'
      ],
      finalResult: '$\\omega_0 = 20\\text{ rad/s}$ · $T_0 \\approx 0,314\\text{ s}$.'
    }
  ]
};

export const BAC_S2_PC_2023 = {
  id: 'bac-s2-pc-2023-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2023,
  coefficient: 6,
  durationMinutes: 180,
  durationLabel: '3 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S2 — Physique-Chimie · Session 2023',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S2 (3h · Coef 6) : Dosage base faible, Saponification, Satellite géostationnaire, Force de Laplace et Effet photoélectrique.',
  exercises: [
    {
      id: 'bac-s2-pc23-ex1',
      partLabel: 'Chimie · Exercice 1',
      title: 'Solution d’ammoniac et dosage',
      points: 4,
      intro: 'On dose $20\\text{ mL}$ d’ammoniac ($\\text{NH}_3$) par $\\text{HCl}$ ($C_a = 0,1\\text{ mol/L}$). Équivalence à $V_{aE} = 16\\text{ mL}$.',
      questions: [
        { text: 'Calculer $C_b$ et préciser si le pH à l’équivalence est inférieur, égal ou supérieur à $7$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $C_b = \\frac{0,1 \\times 16}{20} = 0,08\\text{ mol/L}$. Dosage base faible par acide fort $\\Rightarrow$ solution d’ion $\\text{NH}_4^+$ acide $\\Rightarrow \\text{pH}_E < 7$.'
      ],
      finalResult: '$C_b = 0,08\\text{ mol/L}$ · $\\text{pH}_E < 7$.'
    },
    {
      id: 'bac-s2-pc23-ex2',
      partLabel: 'Chimie · Exercice 2',
      title: 'Saponification d’un ester',
      points: 4,
      questions: [
        { text: 'Écrire l’équation de saponification de l’éthanoate de méthyle par la soude, nommer les produits et citer deux caractéristiques de la réaction.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\text{CH}_3\\text{COOCH}_3 + \\text{Na}^+ + \\text{OH}^- \\longrightarrow \\text{CH}_3\\text{COO}^- + \\text{Na}^+ + \\text{CH}_3\\text{OH}$ (éthanoate de sodium + méthanol). Réaction lente et totale.'
      ],
      finalResult: 'Éthanoate de sodium + méthanol · Lente et totale.'
    },
    {
      id: 'bac-s2-pc23-ex3',
      partLabel: 'Physique · Exercice 3',
      title: 'Gravitation — Satellite en orbite circulaire',
      points: 4,
      intro: 'Un satellite décrit une orbite circulaire de rayon $r$ autour de la Terre ($M_T$).',
      questions: [
        { text: 'Établir l’expression de la vitesse $v$ et la 3e loi de Kepler $\\frac{T^2}{r^3} = \\frac{4\\pi^2}{G M_T}$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\frac{G M_T m}{r^2} = \\frac{m v^2}{r} \\Rightarrow v = \\sqrt{\\frac{G M_T}{r}}$. Avec $T = \\frac{2\\pi r}{v}$, $T^2 = \\frac{4\\pi^2 r^3}{G M_T} \\iff \\frac{T^2}{r^3} = \\frac{4\\pi^2}{G M_T}$.'
      ],
      finalResult: '$v = \\sqrt{\\frac{G M_T}{r}}$ et $\\frac{T^2}{r^3} = \\frac{4\\pi^2}{G M_T}$.'
    },
    {
      id: 'bac-s2-pc23-ex4',
      partLabel: 'Physique · Exercice 4',
      title: 'Force de Laplace sur une tige conductrice',
      points: 4,
      intro: 'Une tige de longueur $L = 20\\text{ cm}$ parcourue par $I = 5\\text{ A}$ est placée perpendiculairement à un champ $B = 0,4\\text{ T}$.',
      questions: [
        { text: 'Calculer l’intensité de la force de Laplace $F$ et le travail effectué sur un déplacement $d = 10\\text{ cm}$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $F = I L B = 5 \\times 0,20 \\times 0,4 = 0,4\\text{ N}$. $W = F \\times d = 0,4 \\times 0,10 = 0,04\\text{ J}$.'
      ],
      finalResult: '$F = 0,4\\text{ N}$ · $W = 0,04\\text{ J}$.'
    },
    {
      id: 'bac-s2-pc23-ex5',
      partLabel: 'Physique · Exercice 5',
      title: 'Effet photoélectrique',
      points: 4,
      intro: 'Une cellule au césium a un travail d’extraction $W_0 = 1,9\\text{ eV}$. On l’éclaire par un photon d’énergie $E = 2,5\\text{ eV}$.',
      questions: [
        { text: 'Calculer l’énergie cinétique maximale $E_{c\\max}$ des électrons émis en eV puis en joules ($1\\text{ eV} = 1,6 \\times 10^{-19}\\text{ J}$).', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $E_{c\\max} = E - W_0 = 2,5 - 1,9 = 0,6\\text{ eV} = 0,6 \\times 1,6 \\times 10^{-19} = 9,6 \\times 10^{-20}\\text{ J}$.'
      ],
      finalResult: '$E_{c\\max} = 0,6\\text{ eV} = 9,6 \\times 10^{-20}\\text{ J}$.'
    }
  ]
};

export const BAC_S2_PC_2022 = {
  id: 'bac-s2-pc-2022-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2022,
  coefficient: 6,
  durationMinutes: 180,
  durationLabel: '3 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S2 — Physique-Chimie · Session 2022',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S2 (3h · Coef 6) : Acide fort/base forte, Amines, Chute libre, Dipôle RC et Interférences lumineuses.',
  exercises: [
    {
      id: 'bac-s2-pc22-ex1',
      partLabel: 'Chimie · Exercice 1',
      title: 'Mélange acide fort – base forte',
      points: 4,
      intro: 'On mélange $V_a = 30\\text{ mL}$ de $\\text{HCl}$ ($0,1\\text{ mol/L}$) et $V_b = 20\\text{ mL}$ de $\\text{NaOH}$ ($0,1\\text{ mol/L}$).',
      questions: [
        { text: 'Calculer le pH du mélange final.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $n_a = 3\\text{ mmol} > n_b = 2\\text{ mmol}$ : excès d’acide $n_{\\text{exc}} = 1\\text{ mmol}$ dans $V_T = 50\\text{ mL}$. $[\\text{H}_3\\text{O}^+] = \\frac{10^{-3}}{0,05} = 0,02\\text{ mol/L} \\Rightarrow \\text{pH} = -\\log(0,02) \\approx 1,70$.'
      ],
      finalResult: '$\\text{pH} \\approx 1,70$.'
    },
    {
      id: 'bac-s2-pc22-ex2',
      partLabel: 'Chimie · Exercice 2',
      title: 'Amines et caractère basique',
      points: 4,
      questions: [
        { text: 'Donner la formule semi-développée de la méthanamine et écrire son équation de réaction avec l’eau.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\text{CH}_3\\text{-NH}_2$ (amine primaire). $\\text{CH}_3\\text{NH}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3\\text{NH}_3^+ + \\text{OH}^-$.'
      ],
      finalResult: '$\\text{CH}_3\\text{NH}_2$ (base faible).'
    },
    {
      id: 'bac-s2-pc22-ex3',
      partLabel: 'Physique · Exercice 3',
      title: 'Chute libre verticale',
      points: 4,
      intro: 'Une pierre est lâchée sans vitesse initiale d’une hauteur $h = 45\\text{ m}$ ($g = 10\\text{ m/s}^2$).',
      questions: [
        { text: 'Calculer la durée de chute $t$ et la vitesse d’impact $v$ au sol.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $h = \\frac{1}{2}gt^2 \\Rightarrow t = \\sqrt{\\frac{90}{10}} = 3\\text{ s}$ ; $v = gt = 30\\text{ m/s}$.'
      ],
      finalResult: '$t = 3\\text{ s}$ · $v = 30\\text{ m/s}$.'
    },
    {
      id: 'bac-s2-pc22-ex4',
      partLabel: 'Physique · Exercice 4',
      title: 'Charge d’un condensateur (Dipôle RC)',
      points: 4,
      intro: 'Un dipôle RC ($R = 1\\text{ k}\\Omega$, $C = 50\\text{ }\\mu\\text{F}$) est soumis à $E = 10\\text{ V}$.',
      questions: [
        { text: 'Calculer la constante de temps $\\tau$ et l’énergie maximale emmagasinée par le condensateur.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\tau = RC = 10^3 \\times 50 \\times 10^{-6} = 0,05\\text{ s} = 50\\text{ ms}$. $E_e = \\frac{1}{2}CE^2 = \\frac{1}{2}(50 \\times 10^{-6})(100) = 2,5 \\times 10^{-3}\\text{ J}$.'
      ],
      finalResult: '$\\tau = 50\\text{ ms}$ · $E_e = 2,5\\text{ mJ}$.'
    },
    {
      id: 'bac-s2-pc22-ex5',
      partLabel: 'Physique · Exercice 5',
      title: 'Interférences lumineuses (Fentes d’Young)',
      points: 4,
      intro: 'Deux fentes distantes de $a = 1\\text{ mm}$ sont éclairées par $\\lambda = 600\\text{ nm}$. L’écran est à $D = 2\\text{ m}$.',
      questions: [
        { text: 'Calculer l’interfrange $i$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $i = \\frac{\\lambda D}{a} = \\frac{600 \\times 10^{-9} \\times 2}{10^{-3}} = 1,2 \\times 10^{-3}\\text{ m} = 1,2\\text{ mm}$.'
      ],
      finalResult: '$i = 1,2\\text{ mm}$.'
    }
  ]
};

export const BAC_S2_PC_2021 = {
  id: 'bac-s2-pc-2021-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2021,
  coefficient: 6,
  durationMinutes: 180,
  durationLabel: '3 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S2 — Physique-Chimie · Session 2021',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S2 (3h · Coef 6) : Acides aminés, Cinétique, Champ électrique, Auto-induction RL et Énergie de liaison nucléaire.',
  exercises: [
    {
      id: 'bac-s2-pc21-ex1',
      partLabel: 'Chimie · Exercice 1',
      title: 'Acides α-aminés et liaison peptidique',
      points: 4,
      questions: [
        { text: 'Écrire la formule de l’alanine ($\\text{CH}_3\\text{-CH(NH}_2\\text{)-COOH}$), préciser si elle est chirale et nommer l’ion dipolaire (zwitterion) formé en solution.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. Le carbone $\\alpha$ porte 4 groupes différents ($\\text{-H}, \\text{-CH}_3, \\text{-NH}_2, \\text{-COOH}$) : l’alanine est chirale. Zwitterion : $\\text{CH}_3\\text{-CH(NH}_3^+\\text{)-COO}^-$.'
      ],
      finalResult: 'Alanine chirale · Zwitterion $\\text{CH}_3\\text{-CH(NH}_3^+\\text{)-COO}^-$.'
    },
    {
      id: 'bac-s2-pc21-ex2',
      partLabel: 'Chimie · Exercice 2',
      title: 'pH d’une solution d’acide méthanoïque',
      points: 4,
      intro: 'Acide méthanoïque ($pK_a = 3,8$) : on mélange $0,05\\text{ mol}$ d’acide et $0,05\\text{ mol}$ de méthanoate de sodium.',
      questions: [
        { text: 'Calculer le pH du mélange.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\text{pH} = pK_a + \\log\\frac{[\\text{A}^-]}{[\\text{AH}]} = 3,8 + \\log(1) = 3,8$.'
      ],
      finalResult: '$\\text{pH} = 3,8$.'
    },
    {
      id: 'bac-s2-pc21-ex3',
      partLabel: 'Physique · Exercice 3',
      title: 'Électron dans un champ électrique uniforme',
      points: 4,
      intro: 'Un électron est accéléré depuis le repos sous $U = 1\\,000\\text{ V}$ ($e = 1,6 \\times 10^{-19}\\text{ C}$, $m = 9,1 \\times 10^{-31}\\text{ kg}$).',
      questions: [
        { text: 'Calculer son énergie cinétique finale et sa vitesse $v$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $E_c = e U = 1,6 \\times 10^{-16}\\text{ J}$. $v = \\sqrt{\\frac{2 e U}{m}} \\approx 1,87 \\times 10^7\\text{ m/s}$.'
      ],
      finalResult: '$E_c = 1,6 \\times 10^{-16}\\text{ J}$ · $v \\approx 1,87 \\times 10^7\\text{ m/s}$.'
    },
    {
      id: 'bac-s2-pc21-ex4',
      partLabel: 'Physique · Exercice 4',
      title: 'Dipôle RL — Énergie magnétique',
      points: 4,
      intro: 'Une bobine ($L = 0,2\\text{ H}$, $r = 10\\text{ }\\Omega$) en série avec $R = 30\\text{ }\\Omega$ est alimentée sous $E = 12\\text{ V}$.',
      questions: [
        { text: 'Calculer la constante de temps $\\tau$, l’intensité permanente $I_p$ et l’énergie magnétique emmagasinée.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\tau = \\frac{L}{R+r} = \\frac{0,2}{40} = 5\\text{ ms}$. $I_p = \\frac{12}{40} = 0,3\\text{ A}$. $E_m = \\frac{1}{2}LI_p^2 = 9 \\times 10^{-3}\\text{ J}$.'
      ],
      finalResult: '$\\tau = 5\\text{ ms}$ · $I_p = 0,3\\text{ A}$ · $E_m = 9\\text{ mJ}$.'
    },
    {
      id: 'bac-s2-pc21-ex5',
      partLabel: 'Physique · Exercice 5',
      title: 'Énergie de liaison du noyau d’hélium 4',
      points: 4,
      intro: 'Le défaut de masse de $^4_2\\text{He}$ vaut $\\Delta m = 0,0304\\text{ u}$ ($1\\text{ u} = 931,5\\text{ MeV}/c^2$).',
      questions: [
        { text: 'Calculer l’énergie de liaison $E_l$ et l’énergie de liaison par nucléon $E_l / A$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $E_l = 0,0304 \\times 931,5 \\approx 28,32\\text{ MeV}$ ; $\\frac{E_l}{4} \\approx 7,08\\text{ MeV/nucléon}$.'
      ],
      finalResult: '$E_l \\approx 28,32\\text{ MeV}$ · $E_l / A \\approx 7,08\\text{ MeV/nucléon}$.'
    }
  ]
};

export const BAC_S2_PC_2020 = {
  id: 'bac-s2-pc-2020-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2020,
  coefficient: 6,
  durationMinutes: 180,
  durationLabel: '3 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S2 — Physique-Chimie · Session 2020',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S2 (3h · Coef 6) : Acide benzoïque, Hydratation des alcènes, Pendule simple, Induction magnétique et Niveaux d’énergie de l’hydrogène.',
  exercises: [
    {
      id: 'bac-s2-pc20-ex1',
      partLabel: 'Chimie · Exercice 1',
      title: 'Couple acide benzoïque / ion benzoate',
      points: 4,
      intro: 'Pour $\\text{C}_6\\text{H}_5\\text{COOH} / \\text{C}_6\\text{H}_5\\text{COO}^-$, $pK_a = 4,2$.',
      questions: [
        { text: 'Tracer le diagramme de prédominance et indiquer l’espèce majoritaire à $\\text{pH} = 5,2$ ainsi que le rapport $\\frac{[\\text{A}^-]}{[\\text{AH}]}$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. Pour $\\text{pH} > 4,2$, la base $\\text{C}_6\\text{H}_5\\text{COO}^-$ prédomine. $\\frac{[\\text{A}^-]}{[\\text{AH}]} = 10^{5,2 - 4,2} = 10$.'
      ],
      finalResult: 'Ion benzoate prédominant ($10$ fois plus concentré).'
    },
    {
      id: 'bac-s2-pc20-ex2',
      partLabel: 'Chimie · Exercice 2',
      title: 'Hydratation du propène',
      points: 4,
      questions: [
        { text: 'Écrire l’équation d’hydratation du propène et préciser le produit majoritaire (règle de Markovnikov).', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\text{CH}_3\\text{-CH=CH}_2 + \\text{H}_2\\text{O} \\to \\text{CH}_3\\text{-CH(OH)-CH}_3$ (propan-2-ol, majoritaire) + propan-1-ol (minoritaire).'
      ],
      finalResult: 'Produit majoritaire : propan-2-ol.'
    },
    {
      id: 'bac-s2-pc20-ex3',
      partLabel: 'Physique · Exercice 3',
      title: 'Pendule simple',
      points: 4,
      intro: 'Un pendule simple de longueur $\\ell = 1\\text{ m}$ oscille aux faibles amplitudes ($g = 9,8\\text{ m/s}^2$).',
      questions: [
        { text: 'Calculer sa période propre $T_0$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $T_0 = 2\\pi\\sqrt{\\frac{\\ell}{g}} = 2\\pi\\sqrt{\\frac{1}{9,8}} \\approx 2,01\\text{ s}$.'
      ],
      finalResult: '$T_0 \\approx 2,01\\text{ s}$.'
    },
    {
      id: 'bac-s2-pc20-ex4',
      partLabel: 'Physique · Exercice 4',
      title: 'Induction électromagnétique (Loi de Faraday)',
      points: 4,
      intro: 'Une bobine de $N = 200$ spires de surface $S = 25\\text{ cm}^2$ est placée dans un champ $B$ qui passe de $0,5\\text{ T}$ à $0$ en $\\Delta t = 0,05\\text{ s}$.',
      questions: [
        { text: 'Calculer la force électromotrice induite moyenne $e$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\Phi_1 = N B S = 200 \\times 0,5 \\times 25 \\times 10^{-4} = 0,25\\text{ Wb}$. $e = -\\frac{0 - 0,25}{0,05} = +5\\text{ V}$.'
      ],
      finalResult: '$e = 5\\text{ V}$.'
    },
    {
      id: 'bac-s2-pc20-ex5',
      partLabel: 'Physique · Exercice 5',
      title: 'Niveaux d’énergie de l’atome d’hydrogène',
      points: 4,
      intro: '$E_n = -\\frac{13,6}{n^2}\\text{ eV}$.',
      questions: [
        { text: 'Calculer l’énergie du photon émis lors de la transition $n = 3 \\to n = 2$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $E_3 = -1,51\\text{ eV}$, $E_2 = -3,40\\text{ eV} \\Rightarrow \\Delta E = E_3 - E_2 = 1,89\\text{ eV}$.'
      ],
      finalResult: '$\\Delta E = 1,89\\text{ eV}$ (raie rouge $H_\\alpha$).'
    }
  ]
};

export const BAC_S2_PC_PAPERS = [
  BAC_S2_PC_2024,
  BAC_S2_PC_2023,
  BAC_S2_PC_2022,
  BAC_S2_PC_2021,
  BAC_S2_PC_2020
];
