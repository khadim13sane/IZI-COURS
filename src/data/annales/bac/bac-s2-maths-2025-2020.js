/**
 * Annales complètes BAC Terminale S2 — Mathématiques (Sessions 2025 à 2020 · Sénégal)
 * Format : sciences | Durée : 4 h 00 | Coef : 5 | 2 Exercices + 1 Problème d'Analyse (20/20 pts)
 * Corrigés 100 % originaux rédigés pas à pas pour DaradjiSN.
 */

const CURVE_EXP_2025_SVG = `
<svg viewBox="0 0 360 190" width="360" height="190" role="img" aria-label="Courbe représentative de f(x) = (x+1)e^(-x) avec maximum en (0, 1)" class="ar-svg-figure">
  <line x1="25" y1="142" x2="340" y2="142" stroke="#0D244D" stroke-width="1.6" />
  <line x1="125" y1="18" x2="125" y2="178" stroke="#0D244D" stroke-width="1.6" />
  <!-- Courbe f(x) = (x+1)e^(-x) : passe par (-1,0), max (0,1), décroît vers 0+ -->
  <path d="M 65,175 Q 80,152 85,142 Q 105,62 125,62 Q 155,62 195,98 Q 245,130 335,139" fill="none" stroke="#D94A2B" stroke-width="2.6" />
  <circle cx="85" cy="142" r="3.5" fill="#0F766E" />
  <circle cx="125" cy="62" r="3.8" fill="#D94A2B" />
  <line x1="100" y1="62" x2="150" y2="62" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="4,3" />
  <text x="133" y="54" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">Max (0 ; 1)</text>
  <text x="72" y="158" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">-1</text>
  <text x="330" y="156" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">x</text>
  <text x="132" y="28" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">y</text>
  <text x="245" y="120" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#334155">Asymptote y = 0</text>
</svg>
`;

const CURVE_LNX_2022_SVG = `
<svg viewBox="0 0 360 190" width="360" height="190" role="img" aria-label="Courbe représentative de f(x) = ln(x)/x avec maximum en (e, 1/e)" class="ar-svg-figure">
  <line x1="30" y1="135" x2="340" y2="135" stroke="#0D244D" stroke-width="1.6" />
  <line x1="65" y1="18" x2="65" y2="178" stroke="#0D244D" stroke-width="1.6" />
  <!-- Courbe f(x) = ln(x)/x : asymptote x=0, passe par (1,0), max en (e, 1/e), tend vers 0+ -->
  <path d="M 74,178 Q 82,150 98,135 Q 130,68 165,68 Q 215,68 270,98 Q 310,115 338,122" fill="none" stroke="#3B82F6" stroke-width="2.6" />
  <circle cx="98" cy="135" r="3.5" fill="#0F766E" />
  <circle cx="165" cy="68" r="3.8" fill="#D94A2B" />
  <line x1="165" y1="68" x2="165" y2="135" stroke="#D94A2B" stroke-width="1.3" stroke-dasharray="4,3" />
  <text x="165" y="56" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">Max (e ; 1/e)</text>
  <text x="96" y="152" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">1</text>
  <text x="162" y="152" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#D94A2B">e</text>
  <text x="330" y="150" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">x</text>
  <text x="73" y="28" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">y</text>
</svg>
`;

export const BAC_S2_MATHS_2025 = {
  id: 'bac-s2-maths-2025-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2025,
  coefficient: 5,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: true,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S2 — Mathématiques · Session 2025',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S2 sur 20 points : Nombres complexes (5 pts), Probabilités (4 pts) et Problème d’Analyse f(x) = (x+1)e^(-x) avec courbe SVG et intégrale (11 pts).',
  exercises: [
    {
      id: 'bac-s2-m25-ex1',
      title: 'Exercice 1 : Nombres complexes',
      points: 5,
      intro: 'Dans le plan complexe rapporté au repère orthonormé direct $(O; \\vec{u}, \\vec{v})$, on considère l’équation $(E) : z^2 - 4z + 8 = 0$.',
      questions: [
        { text: 'Résoudre $(E)$ dans $\\mathbb{C}$ et écrire les solutions $z_A$ (partie imaginaire positive) et $z_B$ sous forme exponentielle.', bareme: '2,5 pts' },
        { text: 'Calculer $\\frac{z_A}{z_B}$ et en déduire la nature exacte du triangle $OAB$.', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. $\\Delta = (-4)^2 - 4(1)(8) = -16 = (4i)^2$. Solutions : $z_A = 2 + 2i = 2\\sqrt{2}e^{i\\frac{\\pi}{4}}$ et $z_B = 2 - 2i = 2\\sqrt{2}e^{-i\\frac{\\pi}{4}}$.',
        '2. $\\frac{z_A}{z_B} = e^{i\\frac{\\pi}{2}} = i$. Donc $\\frac{OA}{OB} = |i| = 1$ et $(\\overrightarrow{OB}, \\overrightarrow{OA}) = \\frac{\\pi}{2}$ : le triangle $OAB$ est rectangle et isocèle en $O$.'
      ],
      finalResult: '$z_A = 2\\sqrt{2}e^{i\\frac{\\pi}{4}}$, $z_B = 2\\sqrt{2}e^{-i\\frac{\\pi}{4}}$, triangle $OAB$ rectangle isocèle en $O$.'
    },
    {
      id: 'bac-s2-m25-ex2',
      title: 'Exercice 2 : Probabilités — Tirages successifs sans remise',
      points: 4,
      intro: 'Une urne contient $4$ boules rouges et $6$ boules vertes indiscernables au toucher. On tire successivement et sans remise $2$ boules.',
      questions: [
        { text: 'Calculer la probabilité d’obtenir $2$ boules rouges ($R$) puis celle d’obtenir $2$ boules de même couleur.', bareme: '2 pts' },
        { text: 'Soit $X$ le nombre de boules rouges obtenues. Donner la loi de probabilité de $X$ et calculer son espérance $E(X)$.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. Nombre d’arrangements : $A_{10}^2 = 90$. $P(X=2) = \\frac{4 \\times 3}{90} = \\frac{2}{15}$. $P(X=0) = \\frac{6 \\times 5}{90} = \\frac{1}{3}$. Même couleur : $\\frac{2}{15} + \\frac{5}{15} = \\frac{7}{15}$.',
        '2. $P(X=1) = 1 - \\frac{7}{15} = \\frac{8}{15}$. Espérance : $E(X) = 0\\cdot\\frac{5}{15} + 1\\cdot\\frac{8}{15} + 2\\cdot\\frac{2}{15} = \\frac{12}{15} = 0,8$.'
      ],
      finalResult: '$P(\\text{même couleur}) = \\frac{7}{15}$ · $E(X) = 0,8$.'
    },
    {
      id: 'bac-s2-m25-pb',
      title: 'Problème : Étude de la fonction exponentielle f(x) = (x + 1)e^(-x)',
      points: 11,
      intro: 'On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = (x + 1)e^{-x}$ et $(\\mathcal{C}_f)$ sa courbe dans un repère orthonormé (unité $2\\text{ cm}$).',
      figureSvg: CURVE_EXP_2025_SVG,
      figureCaption: 'Allure de la courbe $(\\mathcal{C}_f)$ de $f(x) = (x + 1)e^{-x}$ (asymptote horizontale $y = 0$ en $+\\infty$).',
      parts: [
        {
          title: 'Partie I — Limites, variations et courbe',
          questions: [
            { text: 'Déterminer les limites de $f$ en $-\\infty$ et en $+\\infty$. Interpréter graphiquement la limite en $+\\infty$.', bareme: '2,5 pts' },
            { text: 'Calculer $f\'(x)$, étudier le signe de $f\'(x)$ et dresser le tableau de variations de $f$.', bareme: '3,5 pts' },
            { text: 'Déterminer une équation de la tangente $(T)$ à $(\\mathcal{C}_f)$ au point d’abscisse $-1$.', bareme: '1,5 pt' }
          ]
        },
        {
          title: 'Partie II — Calcul intégral et aire',
          questions: [
            { text: 'Vérifier que $F(x) = -(x + 2)e^{-x}$ est une primitive de $f$ sur $\\mathbb{R}$.', bareme: '1,5 pt' },
            { text: 'Calculer l’intégrale $I = \\int_0^1 f(x)\\,dx$ puis en déduire en $\\text{cm}^2$ l’aire du domaine compris entre $(\\mathcal{C}_f)$, l’axe des abscisses et les droites $x = 0$ et $x = 1$.', bareme: '2 pts' }
          ]
        }
      ],
      solutionSteps: [
        'Partie I.1 : En $-\\infty$, $(x+1) \\to -\\infty$ et $e^{-x} \\to +\\infty \\Rightarrow \\lim_{-\\infty} f = -\\infty$. En $+\\infty$, $f(x) = \\frac{x}{e^x} + \\frac{1}{e^x} \\to 0^+$ (asymptote horizontale $y = 0$).',
        'Partie I.2 : $f\'(x) = 1\\cdot e^{-x} - (x+1)e^{-x} = -x e^{-x}$. $f\'(x) \\ge 0$ sur $]-\\infty ; 0]$ et $f\'(x) \\le 0$ sur $[0 ; +\\infty[$. Maximum absolu $f(0) = 1$.',
        'Partie I.3 : $f(-1) = 0$ et $f\'(-1) = e$, donc $(T) : y = e(x + 1)$.',
        'Partie II.1 : $F\'(x) = -e^{-x} + (x + 2)e^{-x} = (x + 1)e^{-x} = f(x)$.',
        'Partie II.2 : $I = F(1) - F(0) = -3e^{-1} - (-2) = 2 - \\frac{3}{e}$. Unité d’aire $= 2^2 = 4\\text{ cm}^2$, donc $\\mathcal{A} = 4\\left(2 - \\frac{3}{e}\\right) \\approx 3,59\\text{ cm}^2$.'
      ],
      finalResult: 'Max $f(0) = 1$ · $I = 2 - \\frac{3}{e}$ · Aire $= 4\\left(2 - \\frac{3}{e}\\right)\\text{ cm}^2$.'
    }
  ]
};

export const BAC_S2_MATHS_2024 = {
  id: 'bac-s2-maths-2024-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2024,
  coefficient: 5,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S2 — Mathématiques · Session 2024',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S2 sur 20 points : Nombres complexes (5 pts), Suite arithmético-géométrique (4 pts) et Problème d’Analyse f(x) = x - 2 + ln(x) (11 pts).',
  exercises: [
    {
      id: 'bac-s2-m24-ex1',
      title: 'Exercice 1 : Nombres complexes et puissance',
      points: 5,
      intro: 'On résout dans $\\mathbb{C}$ l’équation $z^2 - 2\\sqrt{3}z + 4 = 0$.',
      questions: [
        { text: 'Déterminer les solutions $z_1$ et $z_2$ sous forme algébrique puis trigonométrique.', bareme: '2,5 pts' },
        { text: 'Calculer $(z_1)^6$ et montrer que c’est un nombre réel négatif.', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. $\\Delta = 12 - 16 = -4 = (2i)^2$. $z_1 = \\sqrt{3} + i = 2e^{i\\frac{\\pi}{6}}$ et $z_2 = \\sqrt{3} - i = 2e^{-i\\frac{\\pi}{6}}$.',
        '2. $(z_1)^6 = 2^6 e^{i\\pi} = 64(-1) = -64 \\in \\mathbb{R}_-$.'
      ],
      finalResult: '$z_1 = 2e^{i\\frac{\\pi}{6}}$, $z_2 = 2e^{-i\\frac{\\pi}{6}}$ et $(z_1)^6 = -64$.'
    },
    {
      id: 'bac-s2-m24-ex2',
      title: 'Exercice 2 : Suite numérique',
      points: 4,
      intro: 'Soit $(u_n)$ définie par $u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 3$, et on pose $v_n = u_n - 6$.',
      questions: [
        { text: 'Montrer que $(v_n)$ est géométrique de raison $\\frac{1}{2}$ et préciser $v_0$.', bareme: '2 pts' },
        { text: 'Exprimer $u_n$ en fonction de $n$ et déterminer $\\lim_{n \\to +\\infty} u_n$.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $v_{n+1} = u_{n+1} - 6 = \\frac{1}{2}u_n - 3 = \\frac{1}{2}(u_n - 6) = \\frac{1}{2}v_n$ ; $v_0 = 2 - 6 = -4$.',
        '2. $v_n = -4\\left(\\frac{1}{2}\\right)^n \\Rightarrow u_n = 6 - 4\\left(\\frac{1}{2}\\right)^n$. Comme $\\left|\\frac{1}{2}\\right| < 1$, $\\lim u_n = 6$.'
      ],
      finalResult: '$u_n = 6 - 4\\left(\\frac{1}{2}\\right)^n$ et $\\lim_{n \\to +\\infty} u_n = 6$.'
    },
    {
      id: 'bac-s2-m24-pb',
      title: 'Problème : Fonction logarithme f(x) = x - 2 + ln(x)',
      points: 11,
      intro: 'On étudie $f(x) = x - 2 + \\ln(x)$ sur $]0 ; +\\infty[$.',
      parts: [
        {
          title: 'Partie I — Variations et équation f(x) = 0',
          questions: [
            { text: 'Calculer les limites en $0^+$ et $+\\infty$, puis étudier les variations de $f$.', bareme: '4 pts' },
            { text: 'Montrer que $f(x) = 0$ admet une unique solution $\\alpha \\in ]1,5 ; 1,6[$.', bareme: '3 pts' }
          ]
        },
        {
          title: 'Partie II — Intégrale',
          questions: [
            { text: 'En rappelant qu’une primitive de $\\ln(x)$ est $x\\ln(x) - x$, calculer $I = \\int_1^e f(x)\\,dx$.', bareme: '4 pts' }
          ]
        }
      ],
      solutionSteps: [
        'Partie I.1 : $\\lim_{0^+} f = -\\infty$, $\\lim_{+\\infty} f = +\\infty$. $f\'(x) = 1 + \\frac{1}{x} > 0$ : $f$ est strictement croissante sur $]0;+\\infty[$.',
        'Partie I.2 : $f$ continue et strictement croissante ; $f(1,5) = -0,5 + \\ln(1,5) \\approx -0,095 < 0$ et $f(1,6) = -0,4 + \\ln(1,6) \\approx +0,070 > 0$. Par le corollaire du TVI, unique $\\alpha \\in ]1,5 ; 1,6[$.',
        'Partie II : $F(x) = \\frac{x^2}{2} - 2x + x\\ln x - x = \\frac{x^2}{2} - 3x + x\\ln x$. $I = F(e) - F(1) = \\left(\\frac{e^2}{2} - 2e\\right) - \\left(\\frac{1}{2} - 3\\right) = \\frac{e^2 - 4e + 5}{2}$.'
      ],
      finalResult: '$f$ strictement croissante · unique $\\alpha \\in ]1,5 ; 1,6[$ · $I = \\frac{e^2 - 4e + 5}{2}$.'
    }
  ]
};

export const BAC_S2_MATHS_2023 = {
  id: 'bac-s2-maths-2023-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2023,
  coefficient: 5,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S2 — Mathématiques · Session 2023',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S2 sur 20 points : Loi binomiale (5 pts), Nombres complexes (4 pts) et Problème f(x) = 2x - 1 - e^x (11 pts).',
  exercises: [
    {
      id: 'bac-s2-m23-ex1',
      title: 'Exercice 1 : Probabilités — Loi binomiale',
      points: 5,
      intro: 'Un tireur atteint sa cible avec la probabilité $p = 0,6$ à chaque essai indépendant. Il effectue $5$ tirs successifs. Soit $X$ le nombre de succès.',
      questions: [
        { text: 'Justifier la loi suivie par $X$, puis calculer $P(X = 3)$ et $P(X \\ge 1)$.', bareme: '3 pts' },
        { text: 'Calculer l’espérance $E(X)$ et la variance $V(X)$.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $X \\sim \\mathcal{B}(5 ; 0,6)$. $P(X=3) = C_5^3 (0,6)^3 (0,4)^2 = 10 \\times 0,216 \\times 0,16 = 0,3456$. $P(X \\ge 1) = 1 - (0,4)^5 = 1 - 0,01024 = 0,98976$.',
        '2. $E(X) = np = 5 \\times 0,6 = 3$ ; $V(X) = np(1 - p) = 3 \\times 0,4 = 1,2$.'
      ],
      finalResult: '$P(X=3) = 0,3456$ · $P(X \\ge 1) = 0,98976$ · $E(X) = 3$, $V(X) = 1,2$.'
    },
    {
      id: 'bac-s2-m23-ex2',
      title: 'Exercice 2 : Complexes et carré',
      points: 4,
      intro: 'Soient $A(1+i)$, $B(-1+i)$, $C(-1-i)$ et $D(1-i)$.',
      questions: [
        { text: 'Calculer le rapport $\\frac{z_B - z_A}{z_D - z_A}$ et démontrer que $ABCD$ est un carré dont on précisera l’aire.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\overrightarrow{AB}(-2;0)$ et $\\overrightarrow{DC}(-2;0)$ donc $ABCD$ est un parallélogramme. $\\frac{z_B - z_A}{z_D - z_A} = \\frac{-2}{-2i} = -i$, de module $1$ et d’argument $-\\frac{\\pi}{2}$ : $AB = AD = 2$ et $(AB) \\perp (AD)$, donc $ABCD$ est un carré de côté $2$ et d’aire $4$.'
      ],
      finalResult: '$ABCD$ est un carré de côté $2$ et d’aire $4$.'
    },
    {
      id: 'bac-s2-m23-pb',
      title: 'Problème : Fonction f(x) = 2x - 1 - e^x',
      points: 11,
      intro: 'On étudie $f(x) = 2x - 1 - e^x$ sur $\\mathbb{R}$.',
      questions: [
        { text: 'Déterminer les limites en $-\\infty$ et $+\\infty$ (en factorisant par $e^x$ en $+\\infty$) et montrer que $(D) : y = 2x - 1$ est asymptote oblique en $-\\infty$.', bareme: '3,5 pts' },
        { text: 'Calculer $f\'(x)$, dresser le tableau de variations et montrer que $f(x) < 0$ pour tout $x \\in \\mathbb{R}$.', bareme: '4 pts' },
        { text: 'Calculer l’intégrale $I = \\int_0^{\\ln 2} f(x)\\,dx$.', bareme: '3,5 pts' }
      ],
      solutionSteps: [
        '1. En $-\\infty$, $e^x \\to 0$, donc $f(x) \\to -\\infty$ et $f(x) - (2x-1) = -e^x \\to 0$ (asymptote oblique $y = 2x - 1$). En $+\\infty$, $f(x) = e^x(\\frac{2x}{e^x} - \\frac{1}{e^x} - 1) \\to -\\infty$.',
        '2. $f\'(x) = 2 - e^x$. $f\'(x) = 0 \\iff x = \\ln 2$. Maximum $f(\\ln 2) = 2\\ln 2 - 1 - 2 = 2\\ln 2 - 3 \\approx -1,61 < 0$. Donc $\\forall x \\in \\mathbb{R}, f(x) < 0$.',
        '3. $I = [x^2 - x - e^x]_0^{\\ln 2} = ((\\ln 2)^2 - \\ln 2 - 2) - (-1) = (\\ln 2)^2 - \\ln 2 - 1$.'
      ],
      finalResult: 'Asymptote $y = 2x - 1$ en $-\\infty$ · Max $2\\ln 2 - 3 < 0$ · $I = (\\ln 2)^2 - \\ln 2 - 1$.'
    }
  ]
};

export const BAC_S2_MATHS_2022 = {
  id: 'bac-s2-maths-2022-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2022,
  coefficient: 5,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S2 — Mathématiques · Session 2022',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S2 sur 20 points : Statistiques à deux variables (5 pts), Racines cubiques complexes (4 pts) et Problème f(x) = ln(x)/x avec courbe SVG (11 pts).',
  exercises: [
    {
      id: 'bac-s2-m22-ex1',
      title: 'Exercice 1 : Statistique à deux variables — Ajustement affine',
      points: 5,
      dataTable: {
        headers: ['Rang année ($x_i$)', '1', '2', '3', '4', '5'],
        rows: [['Production ($y_i$, en tonnes)', '6', '8', '10', '12', '14']]
      },
      questions: [
        { text: 'Calculer les coordonnées du point moyen $G(\\bar{x} ; \\bar{y})$.', bareme: '2 pts' },
        { text: 'Déterminer la droite de régression de $y$ en $x$ et estimer la production pour $x = 8$.', bareme: '3 pts' }
      ],
      solutionSteps: [
        '1. $\\bar{x} = 3$ et $\\bar{y} = 10$, donc $G(3 ; 10)$.',
        '2. On remarque que tous les points sont alignés sur $y = 2x + 4$ ($\\text{Cov}(X,Y) = 4$, $V(X) = 2$, $a = 2$, $b = 10 - 6 = 4$). Pour $x = 8$, $y = 20$ tonnes.'
      ],
      finalResult: '$G(3 ; 10)$ · $y = 2x + 4$ · Pour $x = 8$, $20$ tonnes.'
    },
    {
      id: 'bac-s2-m22-ex2',
      title: 'Exercice 2 : Racines cubiques d’un nombre complexe',
      points: 4,
      questions: [
        { text: 'Déterminer les trois racines cubiques de $Z = 8i$ sous forme exponentielle puis algébrique.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $8i = 8e^{i\\frac{\\pi}{2}}$. Les racines cubiques sont $z_k = 2e^{i(\\frac{\\pi}{6} + \\frac{2k\\pi}{3})}$ pour $k \\in \\{0, 1, 2\\}$ : $z_0 = \\sqrt{3} + i$, $z_1 = -\\sqrt{3} + i$ et $z_2 = -2i$.'
      ],
      finalResult: '$\\{\\sqrt{3} + i ;\\; -\\sqrt{3} + i ;\\; -2i\\}$.'
    },
    {
      id: 'bac-s2-m22-pb',
      title: 'Problème : Étude de f(x) = ln(x) / x',
      points: 11,
      figureSvg: CURVE_LNX_2022_SVG,
      figureCaption: 'Courbe représentative de $f(x) = \\frac{\\ln x}{x}$ sur $]0 ; +\\infty[$ (maximum absolu en $x = e$).',
      questions: [
        { text: 'Déterminer les limites en $0^+$ et $+\\infty$ et préciser les deux asymptotes de $(\\mathcal{C}_f)$.', bareme: '3 pts' },
        { text: 'Calculer $f\'(x)$, étudier les variations et déterminer le maximum de $f$.', bareme: '4 pts' },
        { text: 'Calculer $I = \\int_1^e \\frac{\\ln x}{x}\\,dx$ (forme $u\'u$).', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $\\lim_{0^+} f = -\\infty$ (asymptote verticale $x = 0$) ; $\\lim_{+\\infty} f = 0^+$ (asymptote horizontale $y = 0$).',
        '2. $f\'(x) = \\frac{1 - \\ln x}{x^2}$. Croissante sur $]0 ; e]$, décroissante sur $[e ; +\\infty[$, maximum $f(e) = \\frac{1}{e}$.',
        '3. Une primitive de $\\frac{1}{x}\\ln x$ est $\\frac{1}{2}(\\ln x)^2$, donc $I = \\left[\\frac{(\\ln x)^2}{2}\\right]_1^e = \\frac{1}{2} - 0 = \\frac{1}{2}$.'
      ],
      finalResult: 'Max $f(e) = \\frac{1}{e}$ · $I = \\frac{1}{2}$.'
    }
  ]
};

export const BAC_S2_MATHS_2021 = {
  id: 'bac-s2-maths-2021-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2021,
  coefficient: 5,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S2 — Mathématiques · Session 2021',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S2 sur 20 points : Suite récurrente (5 pts), Tirage simultané (4 pts) et Problème f(x) = (2 - x)e^x (11 pts).',
  exercises: [
    {
      id: 'bac-s2-m21-ex1',
      title: 'Exercice 1 : Suite récurrente',
      points: 5,
      intro: 'On donne $u_0 = 3$ et $u_{n+1} = \\frac{2}{3}u_n + 4$. On pose $v_n = u_n - 12$.',
      questions: [
        { text: 'Montrer que $(v_n)$ est géométrique de raison $\\frac{2}{3}$, puis exprimer $u_n$ en fonction de $n$ et calculer $\\lim u_n$.', bareme: '5 pts' }
      ],
      solutionSteps: [
        '1. $v_{n+1} = \\frac{2}{3}u_n - 8 = \\frac{2}{3}v_n$, $v_0 = -9$, donc $v_n = -9(\\frac{2}{3})^n$ et $u_n = 12 - 9(\\frac{2}{3})^n \\to 12$.'
      ],
      finalResult: '$u_n = 12 - 9\\left(\\frac{2}{3}\\right)^n$ et $\\lim u_n = 12$.'
    },
    {
      id: 'bac-s2-m21-ex2',
      title: 'Exercice 2 : Probabilités — Tirage simultané',
      points: 4,
      intro: 'Un sac contient $5$ boules blanches et $3$ boules noires. On tire simultanément $3$ boules.',
      questions: [
        { text: 'Calculer la probabilité d’obtenir $3$ boules blanches, puis au moins $1$ boule noire.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $C_8^3 = 56$. $P(\\text{3 blanches}) = \\frac{C_5^3}{56} = \\frac{10}{56} = \\frac{5}{28}$. $P(\\text{au moins 1 noire}) = 1 - \\frac{5}{28} = \\frac{23}{28}$.'
      ],
      finalResult: '$P(\\text{3B}) = \\frac{5}{28}$ · $P(\\ge 1\\text{N}) = \\frac{23}{28}$.'
    },
    {
      id: 'bac-s2-m21-pb',
      title: 'Problème : Fonction f(x) = (2 - x)e^x',
      points: 11,
      questions: [
        { text: 'Étudier les limites en $-\\infty$ et $+\\infty$, calculer $f\'(x)$ et dresser le tableau de variations.', bareme: '6 pts' },
        { text: 'À l’aide d’une intégration par parties, calculer $I = \\int_0^1 (2 - x)e^x\\,dx$.', bareme: '5 pts' }
      ],
      solutionSteps: [
        '1. $\\lim_{-\\infty} f = 0^+$ (asymptote $y = 0$), $\\lim_{+\\infty} f = -\\infty$. $f\'(x) = (1 - x)e^x$ : croissante sur $]-\\infty ; 1]$, décroissante sur $[1 ; +\\infty[$, max $f(1) = e$.',
        '2. En posant $u = 2 - x$ ($u\' = -1$) et $v\' = e^x$ ($v = e^x$) : $I = [(2-x)e^x]_0^1 + \\int_0^1 e^x\\,dx = (e - 2) + (e - 1) = 2e - 3$.'
      ],
      finalResult: 'Max $f(1) = e$ · $I = 2e - 3$.'
    }
  ]
};

export const BAC_S2_MATHS_2020 = {
  id: 'bac-s2-maths-2020-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2020,
  coefficient: 5,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BAC S2 — Mathématiques · Session 2020',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S2 sur 20 points : Polynôme complexe (5 pts), Probabilités conditionnelles (4 pts) et Problème f(x) = x + 1 - 2ln(x) (11 pts).',
  exercises: [
    {
      id: 'bac-s2-m20-ex1',
      title: 'Exercice 1 : Polynôme complexe de degré 3',
      points: 5,
      intro: 'Soit $P(z) = z^3 - 3z^2 + 4z - 2$.',
      questions: [
        { text: 'Calculer $P(1)$, factoriser $P(z)$ puis résoudre $P(z) = 0$ dans $\\mathbb{C}$.', bareme: '5 pts' }
      ],
      solutionSteps: [
        '1. $P(1) = 1 - 3 + 4 - 2 = 0$. $P(z) = (z - 1)(z^2 - 2z + 2)$. Pour $z^2 - 2z + 2 = 0$, $\\Delta = -4$, racines $1 + i$ et $1 - i$.'
      ],
      finalResult: '$S = \\{1 ;\\; 1 + i ;\\; 1 - i\\}$.'
    },
    {
      id: 'bac-s2-m20-ex2',
      title: 'Exercice 2 : Probabilités conditionnelles (Test médical)',
      points: 4,
      intro: 'Dans une population, $5\\%$ des individus sont porteurs d’un virus ($M$). Un test est positif ($T$) pour $96\\%$ des malades et pour $2\\%$ des personnes saines.',
      questions: [
        { text: 'Calculer $P(T)$ puis $P_T(M)$ (arrondi à $10^{-3}$ près).', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. $P(T) = 0,05 \\times 0,96 + 0,95 \\times 0,02 = 0,048 + 0,019 = 0,067$. $P_T(M) = \\frac{0,048}{0,067} \\approx 0,716$.'
      ],
      finalResult: '$P(T) = 0,067$ · $P_T(M) \\approx 0,716$.'
    },
    {
      id: 'bac-s2-m20-pb',
      title: 'Problème : Fonction f(x) = x + 1 - 2ln(x)',
      points: 11,
      questions: [
        { text: 'Étudier les limites en $0^+$ et $+\\infty$, calculer $f\'(x)$ et montrer que $f(x) > 0$ sur $]0 ; +\\infty[$.', bareme: '6 pts' },
        { text: 'Calculer l’intégrale $I = \\int_1^e f(x)\\,dx$.', bareme: '5 pts' }
      ],
      solutionSteps: [
        '1. $\\lim_{0^+} f = +\\infty$, $\\lim_{+\\infty} f = +\\infty$. $f\'(x) = 1 - \\frac{2}{x} = \\frac{x - 2}{x}$. Minimum en $x = 2$ : $f(2) = 3 - 2\\ln 2 \\approx 1,61 > 0$, donc $f > 0$.',
        '2. $F(x) = \\frac{x^2}{2} + x - 2(x\\ln x - x) = \\frac{x^2}{2} + 3x - 2x\\ln x$. $I = F(e) - F(1) = (\\frac{e^2}{2} + e) - (\\frac{7}{2}) = \\frac{e^2 + 2e - 7}{2}$.'
      ],
      finalResult: 'Min $f(2) = 3 - 2\\ln 2 > 0$ · $I = \\frac{e^2 + 2e - 7}{2}$.'
    }
  ]
};

export const BAC_S2_MATHS_PAPERS = [
  BAC_S2_MATHS_2025,
  BAC_S2_MATHS_2024,
  BAC_S2_MATHS_2023,
  BAC_S2_MATHS_2022,
  BAC_S2_MATHS_2021,
  BAC_S2_MATHS_2020
];
