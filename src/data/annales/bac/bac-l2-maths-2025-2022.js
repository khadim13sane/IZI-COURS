/**
 * Annales complètes BAC Terminale L2 — Mathématiques (Sessions 2025, 2024, 2023, 2022 · Sénégal)
 * Format : sciences | Durée : 2 h 00 | Coef : 2
 * Structure : 2 Exercices (Suites, Probabilités, Statistiques, Polynômes/Logarithmes) + 1 Problème d'Analyse
 * Corrigés 100 % originaux et calculs vérifiés pour DaradjiSN.
 */

const makeL2Maths = (year, description, exercises) => ({
  id: `bac-l2-maths-${year}-officiel`,
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale L2',
  seriesCodes: ['L2'],
  sessionLabel: 'Session normale · 1er groupe',
  year,
  coefficient: 2,
  durationMinutes: 120,
  durationLabel: '2 h 00',
  totalPoints: 20,
  isFree: year === 2025,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC L2 — Mathématiques · Session ${year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description,
  exercises
});

export const BAC_L2_MATHS_2025_2022 = [
  makeL2Maths(
    2025,
    'Épreuve complète BAC L2 Mathématiques 2025 (2h · Coef 2) : Exercice 1 (Suite géométrique en FCFA), Exercice 2 (Probabilités et tirage simultané), Problème (Étude d’une fonction rationnelle).',
    [
      {
        id: 'bac-l2-m25-ex1',
        title: 'Exercice 1 : Suite géométrique et épargne',
        points: 5,
        intro: 'Une association culturelle de Thiès place un capital initial $u_0 = 200\\,000\\text{ FCFA}$ sur un compte rémunéré à $5\\%$ par an à intérêts composés. On note $u_n$ le capital disponible au bout de $n$ années.',
        questions: [
          { text: 'Calculer $u_1$ et $u_2$.', bareme: '1,5 pt' },
          { text: 'Montrer que $(u_n)$ est une suite géométrique dont on précisera la raison $q$, puis exprimer $u_n$ en fonction de $n$.', bareme: '1,5 pt' },
          { text: 'Calculer la somme cumulée $S_4 = u_0 + u_1 + u_2 + u_3 + u_4$ arrondie au franc près. (On donne $1,05^5 \\approx 1,27628$)', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. Augmenter de $5\\%$ revient à multiplier par $1 + \\frac{5}{100} = 1,05$ : $u_1 = 200\\,000 \\times 1,05 = 210\\,000\\text{ FCFA}$ et $u_2 = 210\\,000 \\times 1,05 = 220\\,500\\text{ FCFA}$.',
          '2. Pour tout $n \\in \\mathbb{N}$, $u_{n+1} = 1,05\\,u_n$ : $(u_n)$ est donc une suite géométrique de premier terme $u_0 = 200\\,000$ et de raison $q = 1,05$. Terme général : $u_n = 200\\,000 \\times 1,05^n$.',
          '3. Somme des $5$ premiers termes : $S_4 = u_0 \\times \\frac{1,05^5 - 1}{1,05 - 1} = 200\\,000 \\times \\frac{1,27628156 - 1}{0,05} = 200\\,000 \\times 5,52563125 \\approx 1\\,105\\,126\\text{ FCFA}$.'
        ],
        finalResult: '$u_n = 200\\,000 \\times 1,05^n$ et $S_4 \\approx 1\\,105\\,126\\text{ FCFA}$.'
      },
      {
        id: 'bac-l2-m25-ex2',
        title: 'Exercice 2 : Dénombrement et probabilités',
        points: 5,
        intro: 'Une urne contient $10$ boules indiscernables au toucher : $5$ boules vertes, $3$ boules jaunes et $2$ boules rouges. On tire simultanément $2$ boules de l’urne.',
        questions: [
          { text: 'Calculer le nombre total de tirages possibles.', bareme: '1 pt' },
          { text: 'Calculer la probabilité de l’événement $A$ : « obtenir $2$ boules vertes ».', bareme: '1 pt' },
          { text: 'Calculer la probabilité de l’événement $B$ : « obtenir $2$ boules de même couleur », puis en déduire $P(C)$ où $C$ est « obtenir $2$ boules de couleurs différentes ».', bareme: '1,5 pt' },
          { text: 'Calculer la probabilité de l’événement $D$ : « obtenir au moins une boule rouge ».', bareme: '1,5 pt' }
        ],
        solutionSteps: [
          '1. Tirage simultané de $2$ boules parmi $10$ : $\\text{Card}(\\Omega) = C_{10}^2 = \\frac{10 \\times 9}{2} = 45$.',
          '2. $\\text{Card}(A) = C_5^2 = 10$, donc $P(A) = \\frac{10}{45} = \\frac{2}{9}$.',
          '3. $\\text{Card}(B) = C_5^2 + C_3^2 + C_2^2 = 10 + 3 + 1 = 14$, donc $P(B) = \\frac{14}{45}$. $C = \\overline{B}$, donc $P(C) = 1 - \\frac{14}{45} = \\frac{31}{45}$.',
          '4. L’événement contraire $\\overline{D}$ (« aucune boule rouge ») correspond au choix de $2$ boules parmi les $8$ non rouges : $\\text{Card}(\\overline{D}) = C_8^2 = 28$. Donc $P(D) = 1 - \\frac{28}{45} = \\frac{17}{45}$.'
        ],
        finalResult: '$P(A) = \\frac{2}{9}$, $P(B) = \\frac{14}{45}$, $P(C) = \\frac{31}{45}$ et $P(D) = \\frac{17}{45}$.'
      },
      {
        id: 'bac-l2-m25-pb',
        title: 'Problème : Étude d’une fonction rationnelle',
        points: 10,
        intro: 'On considère la fonction $f$ définie sur $D_f = \\mathbb{R} \\setminus \\{1\\}$ par $f(x) = \\frac{x^2 - x + 4}{x - 1}$. On note $(\\mathcal{C}_f)$ sa courbe représentative dans un repère orthonormé $(O; \\vec{i}, \\vec{j})$.',
        questions: [
          { text: 'Vérifier que pour tout $x \\in D_f$, $f(x) = x + \\frac{4}{x - 1}$.', bareme: '1,5 pt' },
          { text: 'Calculer les limites de $f$ aux bornes de $D_f$ et préciser les asymptotes de $(\\mathcal{C}_f)$.', bareme: '2,5 pts' },
          { text: 'Calculer $f\'(x)$, étudier son signe et dresser le tableau de variations complet de $f$.', bareme: '3 pts' },
          { text: 'Déterminer une équation de la tangente $(T)$ à $(\\mathcal{C}_f)$ au point d’abscisse $x_0 = 0$.', bareme: '1,5 pt' },
          { text: 'Montrer que le point $I(1 ; 1)$ est centre de symétrie de $(\\mathcal{C}_f)$.', bareme: '1,5 pt' }
        ],
        solutionSteps: [
          '1. $x + \\frac{4}{x - 1} = \\frac{x(x - 1) + 4}{x - 1} = \\frac{x^2 - x + 4}{x - 1} = f(x)$.',
          '2. $\\lim_{x \\to -\\infty} f(x) = -\\infty$, $\\lim_{x \\to +\\infty} f(x) = +\\infty$. $\\lim_{x \\to 1^-} f(x) = -\\infty$ et $\\lim_{x \\to 1^+} f(x) = +\\infty$ $\\Rightarrow$ asymptote verticale d’équation $x = 1$. Comme $\\lim_{x \\to \\pm\\infty} [f(x) - x] = \\lim \\frac{4}{x - 1} = 0$, la droite $(D) : y = x$ est asymptote oblique en $\\pm\\infty$.',
          '3. $f\'(x) = 1 - \\frac{4}{(x - 1)^2} = \\frac{(x - 1)^2 - 4}{(x - 1)^2} = \\frac{(x - 3)(x + 1)}{(x - 1)^2}$. Signe du numérateur : positif sur $]-\\infty ; -1[$ et $]3 ; +\\infty[$, négatif sur $]-1 ; 1[$ et $]1 ; 3[$. Maximum local en $x = -1$ ($f(-1) = -3$) et minimum local en $x = 3$ ($f(3) = 5$).',
          '4. $f(0) = -4$ et $f\'(0) = 1 - 4 = -3$. Équation de $(T)$ : $y = -3(x - 0) - 4 = -3x - 4$.',
          '5. Pour tout $h \\neq 0$, $1 - h$ et $1 + h \\in D_f$, et $f(1 - h) + f(1 + h) = (1 - h - \\frac{4}{h}) + (1 + h + \\frac{4}{h}) = 2 = 2 \\times 1$. Donc $I(1 ; 1)$ est bien centre de symétrie.'
        ],
        finalResult: 'Asymptotes $x = 1$ et $y = x$, extrema $f(-1) = -3$ et $f(3) = 5$, tangente $y = -3x - 4$, centre $I(1 ; 1)$.'
      }
    ]
  ),

  makeL2Maths(
    2024,
    'Épreuve complète BAC L2 Mathématiques 2024 (2h · Coef 2) : Exercice 1 (Statistique à deux variables et ajustement affine), Exercice 2 (Équation et inéquation logarithmiques), Problème (Fonction logarithme).',
    [
      {
        id: 'bac-l2-m24-ex1',
        title: 'Exercice 1 : Statistique à deux variables',
        points: 6,
        intro: 'On relève pendant $5$ années le chiffre d’affaires $y_i$ (en millions de FCFA) d’une librairie de Dakar en fonction du rang de l’année $x_i$ :',
        dataTable: {
          headers: ['Rang de l’année $x_i$', '1', '2', '3', '4', '5'],
          rows: [['Chiffre d’affaires $y_i$', '12', '15', '19', '21', '23']]
        },
        questions: [
          { text: 'Calculer les coordonnées du point moyen $G(\\bar{x} ; \\bar{y})$.', bareme: '1,5 pt' },
          { text: 'Calculer la variance $V(X)$ et la covariance $\\text{Cov}(X, Y)$.', bareme: '2 pts' },
          { text: 'Déterminer l’équation réduite $y = ax + b$ de la droite de régression de $Y$ en $X$ par la méthode des moindres carrés.', bareme: '1,5 pt' },
          { text: 'En utilisant cet ajustement, estimer le chiffre d’affaires prévisible à la $8^\\text{e}$ année ($x = 8$).', bareme: '1 pt' }
        ],
        solutionSteps: [
          '1. $\\bar{x} = \\frac{1+2+3+4+5}{5} = 3$ et $\\bar{y} = \\frac{12+15+19+21+23}{5} = \\frac{90}{5} = 18$. Donc $G(3 ; 18)$.',
          '2. $\\sum (x_i - 3)^2 = 4 + 1 + 0 + 1 + 4 = 10 \\Rightarrow V(X) = \\frac{10}{5} = 2$. $\\sum (x_i - 3)(y_i - 18) = (-2)(-6) + (-1)(-3) + 0(1) + 1(3) + 2(5) = 28 \\Rightarrow \\text{Cov}(X, Y) = \\frac{28}{5} = 5,6$.',
          '3. $a = \\frac{\\text{Cov}(X, Y)}{V(X)} = \\frac{5,6}{2} = 2,8$ et $b = \\bar{y} - a\\bar{x} = 18 - 2,8 \\times 3 = 9,6$. Droite : $y = 2,8x + 9,6$.',
          '4. Pour $x = 8$ : $y = 2,8 \\times 8 + 9,6 = 22,4 + 9,6 = 32$ millions de FCFA.'
        ],
        finalResult: '$G(3 ; 18)$, droite $y = 2,8x + 9,6$, prévision pour $x = 8$ : $32$ millions FCFA.'
      },
      {
        id: 'bac-l2-m24-ex2',
        title: 'Exercice 2 : Équation et inéquation avec logarithme népérien',
        points: 5,
        questions: [
          { text: 'Résoudre dans $\\mathbb{R}$ l’équation : $\\ln(x - 1) + \\ln(x + 2) = \\ln 4$.', bareme: '3 pts' },
          { text: 'Résoudre dans $\\mathbb{R}$ l’inéquation : $\\ln(2x - 3) \\le 0$.', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. Conditions d’existence : $x - 1 > 0$ et $x + 2 > 0 \\iff x > 1$. Sur $]1 ; +\\infty[$, $\\ln[(x - 1)(x + 2)] = \\ln 4 \\iff (x - 1)(x + 2) = 4 \\iff x^2 + x - 6 = 0 \\iff (x + 3)(x - 2) = 0$. Comme $x > 1$, seule la racine $x = 2$ convient : $S = \\{2\\}$.',
          '2. Existence : $2x - 3 > 0 \\iff x > \\frac{3}{2}$. Puis $\\ln(2x - 3) \\le \\ln 1 \\iff 2x - 3 \\le 1 \\iff x \\le 2$. Donc $S = \\left]\\frac{3}{2} ; 2\\right]$.'
        ],
        finalResult: '$S_1 = \\{2\\}$ et $S_2 = \\left]\\frac{3}{2} ; 2\\right]$.'
      },
      {
        id: 'bac-l2-m24-pb',
        title: 'Problème : Étude d’une fonction logarithme',
        points: 9,
        intro: 'On considère la fonction $f$ définie sur $]0 ; +\\infty[$ par $f(x) = x - 2\\ln x$.',
        questions: [
          { text: 'Calculer $\\lim_{x \\to 0^+} f(x)$ et $\\lim_{x \\to +\\infty} f(x)$. En déduire une asymptote à $(\\mathcal{C}_f)$.', bareme: '2,5 pts' },
          { text: 'Calculer $f\'(x)$ et dresser le tableau de variations de $f$ sur $]0 ; +\\infty[$.', bareme: '3 pts' },
          { text: 'En déduire que pour tout $x > 0$, $f(x) > 0$. (On donne $\\ln 2 \\approx 0,69$)', bareme: '1,5 pt' },
          { text: 'Déterminer une équation de la tangente $(T)$ à $(\\mathcal{C}_f)$ au point d’abscisse $1$.', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. $\\lim_{x \\to 0^+} (-2\\ln x) = +\\infty$, donc $\\lim_{x \\to 0^+} f(x) = +\\infty$ (l’axe des ordonnées $x = 0$ est asymptote verticale). En $+\\infty$, $f(x) = x\\left(1 - 2\\frac{\\ln x}{x}\\right) \\to +\\infty$ car $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x} = 0$.',
          '2. $f\'(x) = 1 - \\frac{2}{x} = \\frac{x - 2}{x}$. Sur $]0 ; 2[$, $f\'(x) < 0$ ($f$ décroît) ; sur $]2 ; +\\infty[$, $f\'(x) > 0$ ($f$ croît). Minimum absolu en $x = 2$ : $f(2) = 2 - 2\\ln 2$.',
          '3. $f(2) = 2 - 2\\ln 2 \\approx 2 - 1,38 = 0,62 > 0$. Comme $f(2)$ est le minimum global sur $]0 ; +\\infty[$, on a $f(x) > 0$ pour tout $x > 0$.',
          '4. $f(1) = 1 - 0 = 1$ et $f\'(1) = 1 - 2 = -1$. Équation de $(T)$ : $y = -(x - 1) + 1 = -x + 2$.'
        ],
        finalResult: 'Asymptote $x = 0$, minimum $f(2) = 2 - 2\\ln 2 > 0$, tangente en $1$ : $y = -x + 2$.'
      }
    ]
  ),

  makeL2Maths(
    2023,
    'Épreuve complète BAC L2 Mathématiques 2023 (2h · Coef 2) : Exercice 1 (Suite arithmético-géométrique), Exercice 2 (Probabilités conditionnelles), Problème (Fonction exponentielle).',
    [
      {
        id: 'bac-l2-m23-ex1',
        title: 'Exercice 1 : Suite arithmético-géométrique',
        points: 6,
        intro: 'On considère la suite $(u_n)$ définie par $u_0 = 500$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = 0,8\\,u_n + 60$. On pose $v_n = u_n - 300$.',
        questions: [
          { text: 'Calculer $u_1$ et $u_2$.', bareme: '1,5 pt' },
          { text: 'Montrer que $(v_n)$ est une suite géométrique de raison $0,8$ et calculer $v_0$.', bareme: '2 pts' },
          { text: 'Exprimer $v_n$ puis $u_n$ en fonction de $n$, et déterminer $\\lim_{n \\to +\\infty} u_n$.', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. $u_1 = 0,8(500) + 60 = 460$ ; $u_2 = 0,8(460) + 60 = 368 + 60 = 428$.',
          '2. $v_{n+1} = u_{n+1} - 300 = 0,8\\,u_n + 60 - 300 = 0,8\\,u_n - 240 = 0,8(u_n - 300) = 0,8\\,v_n$. Donc $(v_n)$ est géométrique de raison $0,8$ et de premier terme $v_0 = 500 - 300 = 200$.',
          '3. $v_n = 200 \\times 0,8^n$, donc $u_n = 300 + 200 \\times 0,8^n$. Comme $0 < 0,8 < 1$, $\\lim_{n \\to +\\infty} 0,8^n = 0$, d’où $\\lim_{n \\to +\\infty} u_n = 300$.'
        ],
        finalResult: '$u_n = 300 + 200 \\times 0,8^n$ et $\\lim_{n \\to +\\infty} u_n = 300$.'
      },
      {
        id: 'bac-l2-m23-ex2',
        title: 'Exercice 2 : Probabilités dans une classe de Terminale',
        points: 5,
        intro: 'Dans une classe de $30$ élèves de Terminale L2, $18$ étudient l’Anglais ($A$), $15$ étudient l’Espagnol ($E$) et $7$ étudient les deux langues. On choisit un élève au hasard.',
        questions: [
          { text: 'Calculer $P(A)$, $P(E)$ et $P(A \\cap E)$.', bareme: '1,5 pt' },
          { text: 'Calculer la probabilité qu’il étudie au moins une de ces deux langues, puis aucune des deux.', bareme: '2 pts' },
          { text: 'Sachant que l’élève choisi étudie l’Anglais, quelle est la probabilité qu’il étudie aussi l’Espagnol ?', bareme: '1,5 pt' }
        ],
        solutionSteps: [
          '1. $P(A) = \\frac{18}{30} = \\frac{3}{5}$, $P(E) = \\frac{15}{30} = \\frac{1}{2}$, $P(A \\cap E) = \\frac{7}{30}$.',
          '2. $P(A \\cup E) = P(A) + P(E) - P(A \\cap E) = \\frac{18 + 15 - 7}{30} = \\frac{26}{30} = \\frac{13}{15}$. Aucune des deux : $1 - \\frac{13}{15} = \\frac{2}{15}$.',
          '3. $P_A(E) = \\frac{P(A \\cap E)}{P(A)} = \\frac{7/30}{18/30} = \\frac{7}{18}$.'
        ],
        finalResult: '$P(A \\cup E) = \\frac{13}{15}$, aucune $= \\frac{2}{15}$ et $P_A(E) = \\frac{7}{18}$.'
      },
      {
        id: 'bac-l2-m23-pb',
        title: 'Problème : Étude d’une fonction exponentielle',
        points: 9,
        intro: 'On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = (x - 1)e^x$.',
        questions: [
          { text: 'Calculer $\\lim_{x \\to -\\infty} f(x)$ et $\\lim_{x \\to +\\infty} f(x)$. En déduire une asymptote.', bareme: '2,5 pts' },
          { text: 'Calculer $f\'(x)$ et dresser le tableau de variations de $f$ sur $\\mathbb{R}$.', bareme: '3 pts' },
          { text: 'Résoudre l’équation $f(x) = 0$ et déterminer l’équation de la tangente $(T)$ au point d’abscisse $1$.', bareme: '2 pts' },
          { text: 'Montrer que $F(x) = (x - 2)e^x$ est une primitive de $f$ sur $\\mathbb{R}$.', bareme: '1,5 pt' }
        ],
        solutionSteps: [
          '1. En $-\\infty$, $f(x) = xe^x - e^x \\to 0$ (asymptote horizontale $y = 0$). En $+\\infty$, $x - 1 \\to +\\infty$ et $e^x \\to +\\infty$, donc $\\lim_{x \\to +\\infty} f(x) = +\\infty$.',
          '2. $f\'(x) = 1 \\cdot e^x + (x - 1)e^x = xe^x$. Comme $e^x > 0$, $f\'(x)$ a le signe de $x$ : $f$ décroît sur $]-\\infty ; 0]$ et croît sur $[0 ; +\\infty[$, avec un minimum $f(0) = -1$.',
          '3. $(x - 1)e^x = 0 \\iff x = 1$. En $x = 1$ : $f(1) = 0$ et $f\'(1) = e$, donc $(T) : y = e(x - 1)$.',
          '4. $F\'(x) = 1 \\cdot e^x + (x - 2)e^x = (x - 1)e^x = f(x)$, donc $F$ est bien une primitive de $f$.'
        ],
        finalResult: 'Asymptote $y = 0$, minimum $f(0) = -1$, tangente $y = e(x - 1)$ et primitive $F(x) = (x - 2)e^x$.'
      }
    ]
  ),

  makeL2Maths(
    2022,
    'Épreuve complète BAC L2 Mathématiques 2022 (2h · Coef 2) : Exercice 1 (Polynôme de degré 3 et équation exponentielle), Exercice 2 (Variable aléatoire et espérance), Problème (Fonction polynôme et point d’inflexion).',
    [
      {
        id: 'bac-l2-m22-ex1',
        title: 'Exercice 1 : Factorisation d’un polynôme et équation exponentielle',
        points: 6,
        intro: 'On considère le polynôme $P(x) = x^3 - 4x^2 + x + 6$.',
        questions: [
          { text: 'Calculer $P(-1)$, puis déterminer les réels $a$, $b$, $c$ tels que $P(x) = (x + 1)(ax^2 + bx + c)$.', bareme: '2 pts' },
          { text: 'Résoudre dans $\\mathbb{R}$ l’équation $P(x) = 0$.', bareme: '2 pts' },
          { text: 'En déduire les solutions dans $\\mathbb{R}$ de l’équation $e^{3x} - 4e^{2x} + e^x + 6 = 0$.', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. $P(-1) = -1 - 4 - 1 + 6 = 0$. Par identification : $(x + 1)(x^2 - 5x + 6) = x^3 - 4x^2 + x + 6$, donc $a = 1$, $b = -5$, $c = 6$.',
          '2. $\\Delta = (-5)^2 - 4(1)(6) = 1$, racines $x_1 = 2$ et $x_2 = 3$. Ainsi $S = \\{-1 ; 2 ; 3\\}$.',
          '3. On pose $X = e^x > 0$ : $P(X) = 0 \\iff X \\in \\{2 ; 3\\}$ (car $-1 < 0$ est exclu). Donc $e^x = 2$ ou $e^x = 3$, soit $S\' = \\{\\ln 2 ; \\ln 3\\}$.'
        ],
        finalResult: '$S = \\{-1 ; 2 ; 3\\}$ et $S\' = \\{\\ln 2 ; \\ln 3\\}$.'
      },
      {
        id: 'bac-l2-m22-ex2',
        title: 'Exercice 2 : Variable aléatoire et espérance mathématique',
        points: 5,
        intro: 'On lance un dé équilibré à $6$ faces numérotées de $1$ à $6$. Si la face obtenue est $6$, le joueur gagne $1\\,000\\text{ FCFA}$ ; si c’est $4$ ou $5$, il gagne $200\\text{ FCFA}$ ; sinon ($1$, $2$ ou $3$), il perd $300\\text{ FCFA}$. Soit $X$ le gain algébrique.',
        questions: [
          { text: 'Donner la loi de probabilité de la variable aléatoire $X$.', bareme: '2,5 pts' },
          { text: 'Calculer l’espérance mathématique $E(X)$. Le jeu est-il favorable au joueur ?', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. Valeurs prises par $X$ : $-300$ (proba $\\frac{3}{6} = \\frac{1}{2}$), $+200$ (proba $\\frac{2}{6} = \\frac{1}{3}$) et $+1\\,000$ (proba $\\frac{1}{6}$). Somme des probabilités $= 1$.',
          '2. $E(X) = (-300)\\times\\frac{3}{6} + 200\\times\\frac{2}{6} + 1\\,000\\times\\frac{1}{6} = \\frac{-900 + 400 + 1\\,000}{6} = \\frac{500}{6} \\approx +83,33\\text{ FCFA}$. Comme $E(X) > 0$, le jeu est favorable au joueur.'
        ],
        finalResult: '$E(X) = \\frac{500}{6} \\approx +83,33\\text{ FCFA}$ (favorable au joueur).'
      },
      {
        id: 'bac-l2-m22-pb',
        title: 'Problème : Étude d’une fonction polynôme du troisième degré',
        points: 9,
        intro: 'Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = x^3 - 3x^2 + 2$.',
        questions: [
          { text: 'Calculer les limites de $f$ en $-\\infty$ et en $+\\infty$.', bareme: '1,5 pt' },
          { text: 'Calculer $f\'(x)$ et dresser le tableau de variations de $f$.', bareme: '3 pts' },
          { text: 'Montrer que le point $I(1 ; 0)$ est un point d’inflexion de $(\\mathcal{C}_f)$ et déterminer l’équation de la tangente $(T)$ en $I$.', bareme: '2,5 pts' },
          { text: 'Vérifier que $f(1) = 0$, puis résoudre l’équation $f(x) = 0$.', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. $\\lim_{x \\to -\\infty} f(x) = -\\infty$ et $\\lim_{x \\to +\\infty} f(x) = +\\infty$.',
          '2. $f\'(x) = 3x^2 - 6x = 3x(x - 2)$. $f$ croît sur $]-\\infty ; 0]$ et $[2 ; +\\infty[$, décroît sur $[0 ; 2]$. Maximum local $f(0) = 2$ et minimum local $f(2) = -2$.',
          '3. $f\'\'(x) = 6x - 6$ s’annule en changeant de signe en $x = 1$, et $f(1) = 0$, donc $I(1 ; 0)$ est point d’inflexion. $f\'(1) = -3$, donc $(T) : y = -3(x - 1) = -3x + 3$.',
          '4. $f(x) = (x - 1)(x^2 - 2x - 2)$. $\\Delta = 4 + 8 = 12 \\Rightarrow x = 1 \\pm \\sqrt{3}$. Solutions : $S = \\{1 - \\sqrt{3} ; 1 ; 1 + \\sqrt{3}\\}$.'
        ],
        finalResult: 'Extrema $f(0)=2$ et $f(2)=-2$, inflexion $I(1 ; 0)$, tangente $y = -3x + 3$.'
      }
    ]
  )
];
