/**
 * Sujets types complets Baccalauréat S2 (2020 à 2024) — Calculs et corrigés vérifiés.
 */

export const ANNALES_BAC_ARCHIVE = [
  {
    id: 'bac-s2-maths-2024-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Terminale S2',
    year: 2024,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Mathématiques (2024)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : nombres complexes, probabilités (lancers de dé), suites numériques et fonction logarithme.',
    exercises: [
      {
        id: 'bac-2024-ex1',
        title: 'Exercice 1 : Nombres complexes',
        points: 4,
        statement:
          'On pose \\(z = \\sqrt{3} - i\\).\n1) Calculer le module et un argument de \\(z\\). (2 pts)\n2) Déterminer la forme algébrique de \\(z^6\\). (2 pts)',
        solution:
          '1) Module : \\(|z| = \\sqrt{(\\sqrt{3})^2 + (-1)^2} = \\sqrt{3 + 1} = 2\\).\n\\[z = 2\\left(\\frac{\\sqrt{3}}{2} - \\frac{1}{2}i\\right) = 2\\left(\\cos\\left(-\\frac{\\pi}{6}\\right) + i\\sin\\left(-\\frac{\\pi}{6}\\right)\\right)\\]\nUn argument de \\(z\\) est donc \\(-\\frac{\\pi}{6}\\).\n2) Par la formule de Moivre :\n\\[z^6 = 2^6(\\cos(-\\pi) + i\\sin(-\\pi)) = 64(-1 + 0) = -64\\]'
      },
      {
        id: 'bac-2024-ex2',
        title: 'Exercice 2 : Probabilités',
        points: 5,
        statement:
          'On lance trois fois de suite un dé cubique équilibré numéroté de 1 à 6. Soit X la variable aléatoire égale au nombre de « 6 » obtenus.\n1) Calculer la probabilité de n’obtenir aucun « 6 ». (1,5 pt)\n2) En déduire la probabilité d’obtenir au moins un « 6 ». (1,5 pt)\n3) Calculer l’espérance mathématique E(X). (2 pts)',
        solution:
          '1) À chaque lancer, la probabilité de ne pas obtenir 6 est \\(\\frac{5}{6}\\). Par indépendance :\n\\[P(X = 0) = \\left(\\frac{5}{6}\\right)^3 = \\frac{125}{216}\\]\n2) Événement contraire :\n\\[P(X \\ge 1) = 1 - \\frac{125}{216} = \\frac{91}{216}\\]\n3) X suit la loi binomiale \\(B\\left(3 ; \\frac{1}{6}\\right)\\), donc :\n\\[E(X) = n \\times p = 3 \\times \\frac{1}{6} = \\frac{1}{2}\\]'
      },
      {
        id: 'bac-2024-ex3',
        title: 'Exercice 3 : Suites numériques',
        points: 5,
        statement:
          'Soit \\((u_n)\\) la suite définie par \\(u_0 = 5\\) et \\(u_{n+1} = \\frac{1}{2}u_n + 1\\).\n1) On pose \\(v_n = u_n - 2\\). Montrer que \\((v_n)\\) est géométrique. (2,5 pts)\n2) Exprimer \\(u_n\\) en fonction de \\(n\\) et calculer \\(\\lim_{n \\to +\\infty} u_n\\). (2,5 pts)',
        solution:
          '1) \\[v_{n+1} = u_{n+1} - 2 = \\frac{1}{2}u_n + 1 - 2 = \\frac{1}{2}(u_n - 2) = \\frac{1}{2}v_n\\]\n\\((v_n)\\) est géométrique de raison \\(q = \\frac{1}{2}\\) et de premier terme \\(v_0 = 5 - 2 = 3\\).\n2) \\[v_n = 3\\left(\\frac{1}{2}\\right)^n \\Rightarrow u_n = 2 + 3\\left(\\frac{1}{2}\\right)^n\\]\nComme \\(\\left(\\frac{1}{2}\\right)^n \\to 0\\), on obtient \\(\\lim_{n \\to +\\infty} u_n = 2\\).'
      },
      {
        id: 'bac-2024-ex4',
        title: 'Problème : Étude d’une fonction logarithme',
        points: 6,
        statement:
          'Soit \\(f\\) définie sur \\(]0 ; +\\infty[\\) par \\(f(x) = x - 1 + \\ln(x)\\).\n1) Calculer les limites de \\(f\\) aux bornes de son ensemble de définition. (2 pts)\n2) Calculer \\(f\'(x)\\) et donner le sens de variation de \\(f\\). (2 pts)\n3) Calculer \\(f(1)\\) et en déduire le signe de \\(f(x)\\) sur \\(]0 ; +\\infty[\\). (2 pts)',
        solution:
          '1) En \\(0^+\\), \\(\\ln(x) \\to -\\infty\\), donc \\(\\lim_{x \\to 0^+} f(x) = -\\infty\\). En \\(+\\infty\\), \\(\\lim_{x \\to +\\infty} f(x) = +\\infty\\).\n2) \\[f\'(x) = 1 + \\frac{1}{x} > 0\\]\n\\(f\\) est strictement croissante sur \\(]0 ; +\\infty[\\).\n3) \\(f(1) = 1 - 1 + \\ln(1) = 0\\). Comme \\(f\\) est strictement croissante : \\(f(x) < 0\\) sur \\(]0 ; 1[\\) et \\(f(x) > 0\\) sur \\(]1 ; +\\infty[\\).'
      }
    ]
  },
  {
    id: 'bac-s2-maths-2023-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Terminale S2',
    year: 2023,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Mathématiques (2023)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : équation complexe du 2nd degré, probabilités sans remise, calcul intégral et fonction ln(x)/x.',
    exercises: [
      {
        id: 'bac-2023-ex1',
        title: 'Exercice 1 : Équation dans C',
        points: 4,
        statement:
          '1) Résoudre dans les complexes l’équation \\(z^2 - 4z + 8 = 0\\). (2 pts)\n2) Déterminer le module et un argument de la solution \\(z_2\\) de partie imaginaire positive. (2 pts)',
        solution:
          '1) Discriminant : \\(\\Delta = (-4)^2 - 4(1)(8) = 16 - 32 = -16 = (4i)^2\\).\n\\[z_1 = \\frac{4 - 4i}{2} = 2 - 2i \\qquad z_2 = \\frac{4 + 4i}{2} = 2 + 2i\\]\n2) \\[|z_2| = \\sqrt{2^2 + 2^2} = \\sqrt{8} = 2\\sqrt{2} \\qquad \\arg(z_2) = \\frac{\\pi}{4}\\]'
      },
      {
        id: 'bac-2023-ex2',
        title: 'Exercice 2 : Probabilités (tirages successifs sans remise)',
        points: 5,
        statement:
          'Un sac contient 5 jetons verts et 3 jetons jaunes. On tire successivement et sans remise 2 jetons.\nCalculer la probabilité d’obtenir :\n1) deux jetons verts ; (2 pts)\n2) deux jetons jaunes ; (1,5 pt)\n3) deux jetons de même couleur. (1,5 pt)',
        solution:
          'Nombre total d’issues : \\(8 \\times 7 = 56\\).\n1) \\[P(\\text{2 verts}) = \\frac{5 \\times 4}{56} = \\frac{20}{56} = \\frac{5}{14}\\]\n2) \\[P(\\text{2 jaunes}) = \\frac{3 \\times 2}{56} = \\frac{6}{56} = \\frac{3}{28}\\]\n3) \\[P(\\text{même couleur}) = \\frac{20 + 6}{56} = \\frac{26}{56} = \\frac{13}{28}\\]'
      },
      {
        id: 'bac-2023-ex3',
        title: 'Exercice 3 : Calcul intégral',
        points: 5,
        statement:
          'Calculer la valeur exacte de l’intégrale :\n\\[I = \\int_0^1 (2x + e^x)\\,dx\\]',
        solution:
          'Une primitive de \\(2x + e^x\\) est \\(x^2 + e^x\\) :\n\\[I = \\left[x^2 + e^x\\right]_0^1 = (1^2 + e^1) - (0^2 + e^0) = (1 + e) - 1 = e\\]'
      },
      {
        id: 'bac-2023-ex4',
        title: 'Problème : Étude de g(x) = ln(x)/x',
        points: 6,
        statement:
          'Soit \\(g(x) = \\frac{\\ln(x)}{x}\\) sur \\(]0 ; +\\infty[\\).\n1) Déterminer les limites en \\(0^+\\) et en \\(+\\infty\\). (2 pts)\n2) Calculer \\(g\'(x)\\) et déterminer le maximum de \\(g\\). (4 pts)',
        solution:
          '1) \\(\\lim_{x \\to 0^+} g(x) = -\\infty\\) et par croissance comparée \\(\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x} = 0\\).\n2) \\[g\'(x) = \\frac{\\frac{1}{x} \\cdot x - \\ln(x)}{x^2} = \\frac{1 - \\ln(x)}{x^2}\\]\n\\(g\'(x) = 0 \\iff \\ln(x) = 1 \\iff x = e\\). \\(g\\) est croissante sur \\(]0 ; e]\\) puis décroissante sur \\([e ; +\\infty[\\), avec un maximum égal à \\(g(e) = \\frac{1}{e}\\).'
      }
    ]
  },
  {
    id: 'bac-s2-maths-2022-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Terminale S2',
    year: 2022,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Mathématiques (2022)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : quotient complexe, probabilités conditionnelles (Bayes), suite rationnelle et fonction exponentielle.',
    exercises: [
      {
        id: 'bac-2022-ex1',
        title: 'Exercice 1 : Géométrie et nombres complexes',
        points: 4,
        statement:
          'Dans le plan complexe, on donne A d’affixe \\(z_A = 2 + 2i\\) et B d’affixe \\(z_B = -2 + 2i\\).\n1) Calculer le quotient \\(\\frac{z_B}{z_A}\\). (2 pts)\n2) En déduire la nature du triangle OAB. (2 pts)',
        solution:
          '1) \\[\\frac{z_B}{z_A} = \\frac{-2 + 2i}{2 + 2i} = \\frac{-1 + i}{1 + i} = \\frac{(-1 + i)(1 - i)}{1 + 1} = \\frac{2i}{2} = i\\]\n2) Comme \\(\\left|\\frac{z_B}{z_A}\\right| = |i| = 1\\) et \\(\\arg\\left(\\frac{z_B}{z_A}\\right) = \\frac{\\pi}{2}\\), on a \\(OB = OA\\) et \\((\\overrightarrow{OA}, \\overrightarrow{OB}) = \\frac{\\pi}{2}\\) : le triangle OAB est rectangle isocèle en O.'
      },
      {
        id: 'bac-2022-ex2',
        title: 'Exercice 2 : Probabilités conditionnelles',
        points: 5,
        statement:
          'Dans un lycée, 40 % des élèves font du sport en club (événement A). Parmi eux, 80 % réussissent un test d’endurance (B). Parmi ceux qui ne sont pas en club, seuls 30 % réussissent ce test.\n1) Calculer \\(P(B)\\). (2,5 pts)\n2) Sachant qu’un élève a réussi le test, quelle est la probabilité qu’il soit en club ? (2,5 pts)',
        solution:
          '1) Par la formule des probabilités totales :\n\\[P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B) = 0,4 \\times 0,8 + 0,6 \\times 0,3 = 0,32 + 0,18 = 0,50\\]\n2) \\[P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0,32}{0,50} = \\frac{16}{25} = 0,64\\]'
      },
      {
        id: 'bac-2022-ex3',
        title: 'Exercice 3 : Suite explicite',
        points: 5,
        statement:
          'Soit la suite définie pour tout entier naturel \\(n\\) par \\(u_n = \\frac{3n + 1}{n + 2}\\).\n1) Calculer \\(u_0\\) et \\(u_1\\). (1 pt)\n2) Étudier le sens de variation de \\((u_n)\\). (2,5 pts)\n3) Déterminer \\(\\lim_{n \\to +\\infty} u_n\\). (1,5 pt)',
        solution:
          '1) \\(u_0 = \\frac{1}{2}\\) et \\(u_1 = \\frac{4}{3}\\).\n2) \\[u_{n+1} - u_n = \\frac{3n + 4}{n + 3} - \\frac{3n + 1}{n + 2} = \\frac{5}{(n + 3)(n + 2)} > 0\\]\nLa suite est strictement croissante.\n3) \\[\\lim_{n \\to +\\infty} u_n = \\lim_{n \\to +\\infty} \\frac{3n}{n} = 3\\]'
      },
      {
        id: 'bac-2022-ex4',
        title: 'Problème : Fonction avec exponentielle négative',
        points: 6,
        statement:
          'Soit \\(f(x) = (2x + 1)e^{-x}\\) sur les réels.\n1) Calculer \\(f\'(x)\\). (2 pts)\n2) Dresser le tableau de variations de \\(f\\) et donner son maximum exact. (4 pts)',
        solution:
          '1) \\[f\'(x) = 2e^{-x} - (2x + 1)e^{-x} = (1 - 2x)e^{-x}\\]\n2) Comme \\(e^{-x} > 0\\), \\(f\'(x)\\) s’annule en \\(x = \\frac{1}{2}\\). \\(f\\) est croissante sur \\(]-\\infty ; \\frac{1}{2}]\\) et décroissante sur \\([\\frac{1}{2} ; +\\infty[\\).\nMaximum : \\(f\\left(\\frac{1}{2}\\right) = 2e^{-1/2} = \\frac{2}{\\sqrt{e}}\\)'
      }
    ]
  },
  {
    id: 'bac-s2-maths-2021-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Terminale S2',
    year: 2021,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Mathématiques (2021)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : équation exponentielle, puissance complexe, loi binomiale et étude de fonction.',
    exercises: [
      {
        id: 'bac-2021-ex1',
        title: 'Exercice 1 : Équation avec exponentielle',
        points: 4,
        statement:
          'Résoudre dans les réels l’équation :\n\\[e^{2x} - 5e^x + 6 = 0\\]',
        solution:
          'On pose \\(X = e^x > 0\\). L’équation devient \\(X^2 - 5X + 6 = 0\\), soit \\((X - 2)(X - 3) = 0\\).\nDonc \\(e^x = 2\\) ou \\(e^x = 3\\), d’où :\n\\[x = \\ln(2) \\qquad \\text{ou} \\qquad x = \\ln(3)\\]'
      },
      {
        id: 'bac-2021-ex2',
        title: 'Exercice 2 : Puissance d’un nombre complexe',
        points: 5,
        statement:
          'On pose \\(z = \\frac{1 + i}{1 - i}\\).\n1) Écrire \\(z\\) sous forme algébrique. (2,5 pts)\n2) En déduire \\(z^{2021}\\). (2,5 pts)',
        solution:
          '1) \\[z = \\frac{(1 + i)^2}{(1 - i)(1 + i)} = \\frac{1 + 2i - 1}{2} = \\frac{2i}{2} = i\\]\n2) Comme \\(i^4 = 1\\) et \\(2021 = 4 \\times 505 + 1\\), on a :\n\\[z^{2021} = i^{2021} = (i^4)^{505} \\times i^1 = i\\]'
      },
      {
        id: 'bac-2021-ex3',
        title: 'Exercice 3 : Loi binomiale',
        points: 5,
        statement:
          'On lance 4 fois une pièce de monnaie équilibrée et on note X le nombre de « Face » obtenus.\n1) Calculer \\(P(X = 2)\\). (2,5 pts)\n2) Calculer l’espérance E(X) et la variance V(X). (2,5 pts)',
        solution:
          'X suit la loi binomiale \\(B\\left(4 ; \\frac{1}{2}\\right)\\).\n1) \\[P(X = 2) = 6 \\times \\left(\\frac{1}{2}\\right)^4 = \\frac{6}{16} = \\frac{3}{8}\\]\n2) \\[E(X) = 4 \\times \\frac{1}{2} = 2 \\qquad V(X) = 4 \\times \\frac{1}{2} \\times \\frac{1}{2} = 1\\]'
      },
      {
        id: 'bac-2021-ex4',
        title: 'Problème : Étude de f(x) = x² - 2ln(x)',
        points: 6,
        statement:
          'Soit \\(f(x) = x^2 - 2\\ln(x)\\) sur \\(]0 ; +\\infty[\\).\n1) Calculer \\(f\'(x)\\). (2 pts)\n2) Étudier les variations de \\(f\\) et montrer que pour tout \\(x > 0\\), \\(f(x) \\ge 1\\). (4 pts)',
        solution:
          '1) \\[f\'(x) = 2x - \\frac{2}{x} = \\frac{2(x^2 - 1)}{x} = \\frac{2(x - 1)(x + 1)}{x}\\]\n2) Sur \\(]0 ; +\\infty[\\), \\(f\'(x) < 0\\) sur \\(]0 ; 1[\\) et \\(f\'(x) > 0\\) sur \\(]1 ; +\\infty[\\). Le minimum est atteint en \\(x = 1\\) et vaut \\(f(1) = 1^2 - 2\\ln(1) = 1\\), donc \\(f(x) \\ge 1\\) pour tout \\(x > 0\\).'
      }
    ]
  },
  {
    id: 'bac-s2-maths-2020-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Terminale S2',
    year: 2020,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Mathématiques (2020)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : intégrales, suites géométriques, équation complexe et fonction sigmoïde exponentielle.',
    exercises: [
      {
        id: 'bac-2020-ex1',
        title: 'Exercice 1 : Calcul intégral',
        points: 4,
        statement:
          'Calculer les deux intégrales suivantes :\n\\[I = \\int_1^e \\frac{1}{x}\\,dx \\qquad \\text{et} \\qquad J = \\int_0^{\\frac{\\pi}{2}} \\cos(x)\\,dx\\]',
        solution:
          '1) \\[I = \\left[\\ln(x)\\right]_1^e = \\ln(e) - \\ln(1) = 1 - 0 = 1\\]\n2) \\[J = \\left[\\sin(x)\\right]_0^{\\frac{\\pi}{2}} = \\sin\\left(\\frac{\\pi}{2}\\right) - \\sin(0) = 1 - 0 = 1\\]'
      },
      {
        id: 'bac-2020-ex2',
        title: 'Exercice 2 : Suite arithmético-géométrique',
        points: 5,
        statement:
          'Soit \\(u_0 = 1\\) et \\(u_{n+1} = \\frac{2}{3}u_n + 1\\).\n1) Montrer que \\(v_n = u_n - 3\\) est géométrique. (2,5 pts)\n2) Exprimer \\(u_n\\) en fonction de \\(n\\) et donner sa limite. (2,5 pts)',
        solution:
          '1) \\[v_{n+1} = \\frac{2}{3}u_n + 1 - 3 = \\frac{2}{3}(u_n - 3) = \\frac{2}{3}v_n\\]\nGéométrique de raison \\(\\frac{2}{3}\\) et de premier terme \\(v_0 = -2\\).\n2) \\[u_n = 3 - 2\\left(\\frac{2}{3}\\right)^n \\qquad \\text{et} \\qquad \\lim_{n \\to +\\infty} u_n = 3\\]'
      },
      {
        id: 'bac-2020-ex3',
        title: 'Exercice 3 : Équation du second degré dans C',
        points: 5,
        statement:
          'Résoudre dans les complexes \\(z^2 + 2z + 5 = 0\\), puis calculer le module des deux solutions.',
        solution:
          'Discriminant : \\(\\Delta = 2^2 - 4(1)(5) = 4 - 20 = -16 = (4i)^2\\).\n\\[z_1 = \\frac{-2 - 4i}{2} = -1 - 2i \\qquad z_2 = \\frac{-2 + 4i}{2} = -1 + 2i\\]\nModule commun : \\(|z_1| = |z_2| = \\sqrt{(-1)^2 + 2^2} = \\sqrt{5}\\).'
      },
      {
        id: 'bac-2020-ex4',
        title: 'Problème : Étude de f(x) = eˣ / (eˣ + 1)',
        points: 6,
        statement:
          'Soit \\(f(x) = \\frac{e^x}{e^x + 1}\\) sur les réels.\n1) Calculer les limites en \\(-\\infty\\) et \\(+\\infty\\). (2 pts)\n2) Calculer \\(f\'(x)\\) et donner le sens de variation de \\(f\\). (2,5 pts)\n3) Calculer \\(f(0)\\). (1,5 pt)',
        solution:
          '1) En \\(-\\infty\\), \\(e^x \\to 0\\), donc \\(\\lim_{x \\to -\\infty} f(x) = \\frac{0}{1} = 0\\).\nEn \\(+\\infty\\), \\(f(x) = \\frac{1}{1 + e^{-x}} \\to 1\\).\n2) \\[f\'(x) = \\frac{e^x(e^x + 1) - e^x \\cdot e^x}{(e^x + 1)^2} = \\frac{e^x}{(e^x + 1)^2} > 0\\]\n\\(f\\) est strictement croissante sur les réels.\n3) \\[f(0) = \\frac{e^0}{e^0 + 1} = \\frac{1}{2}\\]'
      }
    ]
  }
];
