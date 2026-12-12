/**
 * Annales complètes BAC Terminale S1 — Mathématiques (Sessions 2024 à 2020 · Sénégal)
 * Format : sciences | Durée : 4 h 00 | Coef : 8 | Arithmétique, Complexes, Suites, Analyse & Éq. Diff. (20/20 pts)
 * Corrigés 100 % originaux rédigés pas à pas pour DaradjiSN.
 */

export const BAC_S1_MATHS_2024 = {
  id: 'bac-s1-maths-2024-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S1',
  seriesCodes: ['S1'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2024,
  coefficient: 8,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S1 — Mathématiques · Session 2024',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S1 (Coef 8 · 4h) : Arithmétique diophantienne (5 pts), Similitude directe complexe (4 pts) et Problème équation différentielle & f(x) = x e^(-x) (11 pts).',
  exercises: [
    {
      id: 'bac-s1-m24-ex1',
      title: 'Exercice 1 : Arithmétique — Équation diophantienne (Bézout & Gauss)',
      points: 5,
      intro: 'On considère dans $\\mathbb{Z}^2$ l’équation $(E) : 7x - 5y = 1$.',
      questions: [
        { text: 'Justifier l’existence de solutions et vérifier que $(3 ; 4)$ est solution particulière.', bareme: '2 pts' },
        { text: 'Résoudre complètement $(E)$ dans $\\mathbb{Z}^2$ à l’aide du théorème de Gauss.', bareme: '3 pts' }
      ],
      solutionSteps: [
        '1. $\\text{PGCD}(7 ; 5) = 1$ (Bézout). $7(3) - 5(4) = 21 - 20 = 1$, donc $(3 ; 4)$ est solution particulière.',
        '2. $7(x - 3) = 5(y - 4)$. Comme $7$ et $5$ sont premiers entre eux, par Gauss, $x - 3 = 5k$ et $y - 4 = 7k$ ($k \\in \\mathbb{Z}$), soit $S = \\{(3 + 5k ; 4 + 7k),\\; k \\in \\mathbb{Z}\\}$.'
      ],
      finalResult: '$S = \\{(3 + 5k ;\\; 4 + 7k),\\; k \\in \\mathbb{Z}\\}$.'
    },
    {
      id: 'bac-s1-m24-ex2',
      title: 'Exercice 2 : Similitude plane directe',
      points: 4,
      intro: 'Soit $s$ la transformation complexe définie par $z\' = (1 + i)z + 2$.',
      questions: [
        { text: 'Déterminer les éléments caractéristiques de $s$ (rapport, angle et centre $\\Omega$).', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $a = 1 + i = \\sqrt{2}e^{i\\frac{\\pi}{4}}$ : similitude directe de rapport $k = \\sqrt{2}$ et d’angle $\\theta = \\frac{\\pi}{4}$. Point invariant : $\\omega = (1 + i)\\omega + 2 \\iff -i\\omega = 2 \\iff \\omega = 2i$.'
      ],
      finalResult: 'Similitude directe : rapport $\\sqrt{2}$, angle $\\frac{\\pi}{4}$, centre $\\Omega(0 ; 2)$.'
    },
    {
      id: 'bac-s1-m24-pb',
      title: 'Problème : Équation différentielle et fonction f(x) = x e^(-x)',
      points: 11,
      questions: [
        { text: 'Résoudre l’équation différentielle $(E_0) : y\' + y = 0$, puis vérifier que $f(x) = x e^{-x}$ est solution de $(E) : y\' + y = e^{-x}$ vérifiant $f(0) = 0$.', bareme: '4 pts' },
        { text: 'Étudier les variations de $f$ sur $\\mathbb{R}$ et calculer $I_n = \\int_0^1 x^n e^{-x}\\,dx$ pour $n = 0$ et $n = 1$.', bareme: '7 pts' }
      ],
      solutionSteps: [
        '1. Solutions de $(E_0)$ : $y(x) = C e^{-x}$. Pour $f(x) = x e^{-x}$, $f\'(x) = (1 - x)e^{-x}$, donc $f\'(x) + f(x) = e^{-x}$ et $f(0) = 0$.',
        '2. $f\'(x) = (1 - x)e^{-x}$ : max en $x = 1$ vaut $e^{-1}$. $I_0 = 1 - e^{-1}$. Par IPP, $I_1 = [-x e^{-x}]_0^1 + I_0 = 1 - 2e^{-1}$.'
      ],
      finalResult: '$f(x) = x e^{-x}$, max $e^{-1}$, $I_1 = 1 - 2e^{-1}$.'
    }
  ]
};

export const BAC_S1_MATHS_2023 = {
  id: 'bac-s1-maths-2023-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S1',
  seriesCodes: ['S1'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2023,
  coefficient: 8,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S1 — Mathématiques · Session 2023',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S1 (Coef 8 · 4h) : Congruences et Fermat (5 pts), Probabilités (4 pts) et Problème f(x) = ln(e^x + 1) (11 pts).',
  exercises: [
    {
      id: 'bac-s1-m23-ex1',
      title: 'Exercice 1 : Arithmétique — Congruences et petit théorème de Fermat',
      points: 5,
      questions: [
        { text: 'Déterminer les restes de $2^n$ dans la division euclidienne par $7$ selon $n \\in \\mathbb{N}$.', bareme: '2,5 pts' },
        { text: 'En déduire le reste de la division euclidienne de $2^{2023}$ par $7$.', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. $2^0 \\equiv 1$, $2^1 \\equiv 2$, $2^2 \\equiv 4$, $2^3 = 8 \\equiv 1\\;[7]$ (période $3$).',
        '2. $2023 = 3 \\times 674 + 1$, donc $2^{2023} = (2^3)^{674} \\times 2 \\equiv 1 \\times 2 \\equiv 2\\;[7]$.'
      ],
      finalResult: 'Reste de $2^{2023}$ par $7$ égal à $2$.'
    },
    {
      id: 'bac-s1-m23-ex2',
      title: 'Exercice 2 : Probabilités',
      points: 4,
      intro: 'On lance deux dés équilibrés et on note $S$ la somme des faces.',
      questions: [
        { text: 'Calculer $P(S = 7)$ et $P(S \\ge 10)$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $36$ issues équiprobables. $S = 7$ : $6$ cas $\\Rightarrow \\frac{6}{36} = \\frac{1}{6}$. $S \\ge 10$ : $(4,6),(5,5),(6,4),(5,6),(6,5),(6,6)$ soit $6$ cas $\\Rightarrow \\frac{1}{6}$.'
      ],
      finalResult: '$P(S = 7) = P(S \\ge 10) = \\frac{1}{6}$.'
    },
    {
      id: 'bac-s1-m23-pb',
      title: 'Problème : Fonction f(x) = ln(e^x + 1)',
      points: 11,
      questions: [
        { text: 'Montrer que $f$ est définie et strictement croissante sur $\\mathbb{R}$, et que $(D) : y = x$ est asymptote oblique en $+\\infty$.', bareme: '6 pts' },
        { text: 'Montrer que $f$ réalise une bijection de $\\mathbb{R}$ sur $]0 ; +\\infty[$ et expliciter $f^{-1}(y)$.', bareme: '5 pts' }
      ],
      solutionSteps: [
        '1. $e^x + 1 > 0$, $f\'(x) = \\frac{e^x}{e^x + 1} > 0$. $f(x) - x = \\ln(1 + e^{-x}) \\to 0^+$ en $+\\infty$ (asymptote $y = x$).',
        '2. $f$ continue strictement croissante, $\\lim_{-\\infty} f = 0^+$ et $\\lim_{+\\infty} f = +\\infty$. $y = \\ln(e^x + 1) \\iff e^x = e^y - 1 \\iff f^{-1}(y) = \\ln(e^y - 1)$.'
      ],
      finalResult: 'Asymptote $y = x$ en $+\\infty$ · $f^{-1}(y) = \\ln(e^y - 1)$.'
    }
  ]
};

export const BAC_S1_MATHS_2022 = {
  id: 'bac-s1-maths-2022-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S1',
  seriesCodes: ['S1'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2022,
  coefficient: 8,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S1 — Mathématiques · Session 2022',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S1 (Coef 8 · 4h) : Racines quatrièmes complexes (5 pts), PGCD/PPCM (4 pts) et Problème f(x) = x - ln(x^2 + 1) (11 pts).',
  exercises: [
    {
      id: 'bac-s1-m22-ex1',
      title: 'Exercice 1 : Racines quatrièmes de -4',
      points: 5,
      questions: [
        { text: 'Résoudre $z^4 = -4$ dans $\\mathbb{C}$ et montrer que les points images forment un carré.', bareme: '5 pts' }
      ],
      solutionSteps: [
        '1. $-4 = 4e^{i\\pi} \\Rightarrow z_k = \\sqrt{2}e^{i(\\frac{\\pi}{4} + \\frac{k\\pi}{2})}$ : $1 + i$, $-1 + i$, $-1 - i$, $1 - i$, sommets d’un carré centré en $O$ de côté $2$.'
      ],
      finalResult: '$S = \\{1+i ;\\; -1+i ;\\; -1-i ;\\; 1-i\\}$.'
    },
    {
      id: 'bac-s1-m22-ex2',
      title: 'Exercice 2 : PGCD et PPCM',
      points: 4,
      questions: [
        { text: 'Déterminer tous les couples d’entiers naturels $(a, b)$ ($a \\le b$) tels que $\\text{PGCD}(a, b) = 12$ et $\\text{PPCM}(a, b) = 360$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $a = 12a\'$, $b = 12b\'$ avec $\\text{PGCD}(a\', b\') = 1$ et $a\'b\' = \\frac{360}{12} = 30$. Couples $(a\', b\')$ : $(1, 30), (2, 15), (3, 10), (5, 6)$, donc $(12, 360), (24, 180), (36, 120), (60, 72)$.'
      ],
      finalResult: '$(12, 360), (24, 180), (36, 120), (60, 72)$.'
    },
    {
      id: 'bac-s1-m22-pb',
      title: 'Problème : Fonction f(x) = x - ln(x^2 + 1)',
      points: 11,
      questions: [
        { text: 'Calculer $f\'(x)$, montrer que $f\'(x) = \\frac{(x - 1)^2}{x^2 + 1} \\ge 0$ et en déduire les variations de $f$.', bareme: '6 pts' },
        { text: 'Déterminer la tangente au point d’abscisse $1$ et montrer que c’est un point d’inflexion.', bareme: '5 pts' }
      ],
      solutionSteps: [
        '1. $f\'(x) = 1 - \\frac{2x}{x^2 + 1} = \\frac{x^2 - 2x + 1}{x^2 + 1} = \\frac{(x - 1)^2}{x^2 + 1} \\ge 0$ : $f$ est croissante sur $\\mathbb{R}$ avec tangente horizontale en $x = 1$ ($y = 1 - \\ln 2$).',
        '2. $f\'\'(x) = \\frac{2(x - 1)(1 - x^2 + \\dots)}{(x^2+1)^2}$ s’annule en changeant de signe en $x = 1$ : le point $(1 ; 1 - \\ln 2)$ est un point d’inflexion.'
      ],
      finalResult: '$f\'(x) = \\frac{(x - 1)^2}{x^2 + 1} \\ge 0$ · Point d’inflexion $(1 ; 1 - \\ln 2)$.'
    }
  ]
};

export const BAC_S1_MATHS_2021 = {
  id: 'bac-s1-maths-2021-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S1',
  seriesCodes: ['S1'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2021,
  coefficient: 8,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S1 — Mathématiques · Session 2021',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S1 (Coef 8 · 4h) : Suite récurrente et récurrence (5 pts), Rotation complexe (4 pts) et Problème f(x) = (e^x - 1)/(e^x + 1) (11 pts).',
  exercises: [
    {
      id: 'bac-s1-m21-ex1',
      title: 'Exercice 1 : Suite récurrente et convergence monotone',
      points: 5,
      intro: 'Soit $u_0 = 0$ et $u_{n+1} = \\sqrt{2 + u_n}$.',
      questions: [
        { text: 'Montrer par récurrence que $0 \\le u_n < 2$ et que $(u_n)$ est croissante, puis calculer sa limite $\\ell$.', bareme: '5 pts' }
      ],
      solutionSteps: [
        '1. Récurrence immédiate : $0 \\le u_n < 2 \\Rightarrow 2 \\le 2 + u_n < 4 \\Rightarrow 0 \\le u_{n+1} < 2$. $u_{n+1}^2 - u_n^2 = 2 + u_n - u_n^2 = (2 - u_n)(1 + u_n) > 0$, donc croissante majorée → converge vers $\\ell \\ge 0$ vérifiant $\\ell^2 - \\ell - 2 = 0 \\Rightarrow \\ell = 2$.'
      ],
      finalResult: '$(u_n)$ converge vers $\\ell = 2$.'
    },
    {
      id: 'bac-s1-m21-ex2',
      title: 'Exercice 2 : Rotation complexe',
      points: 4,
      questions: [
        { text: 'Déterminer l’écriture complexe de la rotation de centre $\\Omega(1 + i)$ et d’angle $\\frac{\\pi}{2}$, puis l’image de $A(3 + i)$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $z\' - (1 + i) = i(z - (1 + i)) \\iff z\' = iz + 2$. Image de $A(3 + i)$ : $z_{A\'} = i(3 + i) + 2 = 1 + 3i$.'
      ],
      finalResult: '$z\' = iz + 2$ · $A\'(1 ; 3)$.'
    },
    {
      id: 'bac-s1-m21-pb',
      title: 'Problème : Fonction f(x) = (e^x - 1) / (e^x + 1)',
      points: 11,
      questions: [
        { text: 'Montrer que $f$ est impaire, calculer ses limites en $\\pm\\infty$ et étudier ses variations.', bareme: '6 pts' },
        { text: 'Déterminer une primitive de $f$ en écrivant $f(x) = \\frac{2e^x}{e^x + 1} - 1$ et calculer $\\int_0^{\\ln 2} f(x)\\,dx$.', bareme: '5 pts' }
      ],
      solutionSteps: [
        '1. $f(-x) = \\frac{e^{-x}-1}{e^{-x}+1} = \\frac{1 - e^x}{1 + e^x} = -f(x)$ (impaire). $\\lim_{+\\infty} f = 1$, $\\lim_{-\\infty} f = -1$. $f\'(x) = \\frac{2e^x}{(e^x + 1)^2} > 0$.',
        '2. $F(x) = 2\\ln(e^x + 1) - x$. $\\int_0^{\\ln 2} f(x)\\,dx = (2\\ln 3 - \\ln 2) - 2\\ln 2 = 2\\ln 3 - 3\\ln 2 = \\ln\\left(\\frac{9}{8}\\right)$.'
      ],
      finalResult: '$f$ impaire strictement croissante de $-1$ à $1$ · $I = \\ln\\left(\\frac{9}{8}\\right)$.'
    }
  ]
};

export const BAC_S1_MATHS_2020 = {
  id: 'bac-s1-maths-2020-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S1',
  seriesCodes: ['S1'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2020,
  coefficient: 8,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S1 — Mathématiques · Session 2020',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S1 (Coef 8 · 4h) : Arithmétique (5 pts), Probabilités (4 pts) et Problème f(x) = x / ln(x) (11 pts).',
  exercises: [
    {
      id: 'bac-s1-m20-ex1',
      title: 'Exercice 1 : Arithmétique — Algorithme d’Euclide',
      points: 5,
      questions: [
        { text: 'Résoudre dans $\\mathbb{Z}^2$ l’équation $13x - 9y = 1$ après avoir déterminé une solution particulière.', bareme: '5 pts' }
      ],
      solutionSteps: [
        '1. $13(7) - 9(10) = 91 - 90 = 1$. Par Gauss : $13(x - 7) = 9(y - 10) \\Rightarrow x = 7 + 9k$, $y = 10 + 13k$ ($k \\in \\mathbb{Z}$).'
      ],
      finalResult: '$S = \\{(7 + 9k ;\\; 10 + 13k),\\; k \\in \\mathbb{Z}\\}$.'
    },
    {
      id: 'bac-s1-m20-ex2',
      title: 'Exercice 2 : Probabilités',
      points: 4,
      intro: 'Une boîte contient $6$ stylos bleus et $4$ stylos noirs. On tire $2$ stylos simultanément.',
      questions: [
        { text: 'Calculer la probabilité d’obtenir $2$ stylos de couleurs différentes.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $C_{10}^2 = 45$. $P(\\text{différentes}) = \\frac{6 \\times 4}{45} = \\frac{24}{45} = \\frac{8}{15}$.'
      ],
      finalResult: '$P = \\frac{8}{15}$.'
    },
    {
      id: 'bac-s1-m20-pb',
      title: 'Problème : Étude de f(x) = x / ln(x) sur ]1 ; +∞[',
      points: 11,
      questions: [
        { text: 'Calculer les limites en $1^+$ et $+\\infty$, calculer $f\'(x)$ et dresser le tableau de variations de $f$.', bareme: '7 pts' },
        { text: 'En déduire que pour tout $x > 1$, $\\frac{x}{\\ln x} \\ge e$, puis comparer $e^\\pi$ et $\\pi^e$.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\lim_{1^+} f = +\\infty$ (asymptote $x = 1$), $\\lim_{+\\infty} f = +\\infty$. $f\'(x) = \\frac{\\ln x - 1}{(\\ln x)^2}$ : décroissante sur $]1 ; e]$, croissante sur $[e ; +\\infty[$, minimum absolu $f(e) = e$.',
        '2. Pour $x = \\pi > e$, $f(\\pi) > f(e) \\iff \\frac{\\pi}{\\ln \\pi} > e \\iff \\pi > e\\ln \\pi \\iff e^\\pi > \\pi^e$.'
      ],
      finalResult: 'Min $f(e) = e$ et $e^\\pi > \\pi^e$.'
    }
  ]
};

export const BAC_S1_MATHS_ARCHIVE = [
  BAC_S1_MATHS_2024,
  BAC_S1_MATHS_2023,
  BAC_S1_MATHS_2022,
  BAC_S1_MATHS_2021,
  BAC_S1_MATHS_2020
];
