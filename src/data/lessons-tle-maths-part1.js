export const LESSONS_TLE_MATHS_PART1 = [
  {
    id: 'tle-maths-01-limites-continuite-bijection',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'L, S1-S3, S2-S4',
    title: 'Limites, continuité, TVI et bijection réciproque',
    subtitle: 'Prolongement par continuité, théorème de la bijection et branches infinies',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Lever les formes indéterminées et étudier toutes les branches infinies (asymptotes, branches paraboliques)',
      'Appliquer le TVI et le théorème de la bijection (f continue et strictement monotone)',
      'Déterminer les propriétés et la dérivée d’une fonction réciproque f⁻¹'
    ],
    memo: [
      'Théorème de la bijection : si f est continue et strictement monotone sur un intervalle I, alors f réalise une bijection de I sur J = f(I), et f⁻¹ est continue et strictement monotone de même sens sur J.',
      'Courbes C_f et C_{f⁻¹} sont symétriques par rapport à la première bissectrice y = x.'
    ],
    sections: [
      {
        id: 'sec-tle-maths-01-1',
        title: '1. Branches infinies et bijection réciproque',
        paragraphs: [
          'En Terminale, l’étude des branches infinies en ±∞ complète les asymptotes vues en Première : lorsque lim f(x) = ±∞, on calcule lim f(x)/x.'
        ],
        table: {
          headers: ['Calcul en ±∞', 'Interprétation géométrique'],
          rows: [
            ['lim f(x)/x = 0', 'Branche parabolique de direction l’axe des abscisses (Ox)'],
            ['lim f(x)/x = ±∞', 'Branche parabolique de direction l’axe des ordonnées (Oy)'],
            ['lim f(x)/x = a (a ≠ 0) et lim [f(x) - ax] = b', 'Asymptote oblique y = ax + b'],
            ['lim f(x)/x = a et lim [f(x) - ax] = ±∞', 'Branche parabolique de direction y = ax']
          ]
        }
      },
      {
        id: 'sec-tle-maths-01-2',
        title: '2. Dérivabilité de la bijection réciproque',
        paragraphs: [
          'Si f est dérivable en x₀ avec y₀ = f(x₀) et f’(x₀) ≠ 0, alors f⁻¹ est dérivable en y₀ et (f⁻¹)’(y₀) = 1 / f’(x₀). Si f’(x₀) = 0, C_{f⁻¹} admet une tangente verticale en y₀.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Image d’un intervalle',
          body: 'Si f est continue et strictement décroissante sur [a, b], l’image est [f(b), f(a)] (l’ordre des bornes s’inverse !).'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-01-1',
        title: 'Exercice 1 : Bijection',
        statement: 'Montrez que f(x) = x³ + 2x - 1 réalise une bijection de ℝ sur ℝ, et calculez (f⁻¹)’(2).',
        solution: 'f est dérivable sur ℝ et f’(x) = 3x² + 2 > 0 : f est continue et strictement croissante de ℝ sur ℝ. De plus f(1) = 2 ⇒ f⁻¹(2) = 1, donc (f⁻¹)’(2) = 1 / f’(1) = 1 / 5.'
      },
      {
        id: 'ex-tle-maths-01-2',
        title: 'Exercice 2 : Branche infinie',
        statement: 'Déterminez la nature de la branche infinie en +∞ de g(x) = x - √x.',
        solution: 'lim g(x) = +∞. g(x)/x = 1 - 1/√x → 1. Mais g(x) - x = -√x → -∞ : branche parabolique de direction la droite y = x.'
      },
      {
        id: 'ex-tle-maths-01-3',
        title: 'Exercice 3 : TVI',
        statement: 'Montrez que cos x = x admet une unique solution α dans [0 ; π/2].',
        solution: 'h(x) = cos x - x est continue et strictement décroissante (h’(x) = -sin x - 1 < 0). h(0) = 1 > 0 et h(π/2) = -π/2 < 0 ⇒ unique solution α ∈ ]0 ; π/2[.'
      }
    ],
    quiz: [
      {
        question: 'Si lim_{x→+∞} f(x) = +∞ et lim_{x→+∞} f(x)/x = 0, alors C_f présente :',
        options: [
          'Une asymptote horizontale',
          'Une branche parabolique de direction (Ox)',
          'Une branche parabolique de direction (Oy)',
          'Une asymptote verticale'
        ],
        correctIndex: 1,
        explanation: 'f(x) croît beaucoup plus lentement que x (comme √x ou ln x).'
      },
      {
        question: 'Si f est une bijection dérivable avec f(2) = 5 et f’(2) = 4, que vaut (f⁻¹)’(5) ?',
        options: ['4', '1/4', '1/5', '-4'],
        correctIndex: 1,
        explanation: '(f⁻¹)’(5) = 1 / f’(f⁻¹(5)) = 1 / f’(2) = 1/4.'
      },
      {
        question: 'Les courbes C_f et C_{f⁻¹} en repère orthonormé sont symétriques par rapport à :',
        options: ['L’axe (Ox)', 'La droite y = x', 'L’axe (Oy)', 'L’origine O'],
        correctIndex: 1,
        explanation: '(x, y) ∈ C_f ⇔ (y, x) ∈ C_{f⁻¹}.'
      },
      {
        question: 'Si f est continue et strictement décroissante sur ]-∞ ; 2], son image f(]-∞ ; 2]) est :',
        options: [
          ']lim_{-∞} f ; f(2)]',
          '[f(2) ; lim_{-∞} f[',
          'ℝ toujours',
          '[2 ; +∞['
        ],
        correctIndex: 1,
        explanation: 'La décroissance renverse l’ordre des bornes.'
      }
    ],
    lexicon: [
      { term: 'Bijection', definition: 'Application où chaque élément de l’ensemble d’arrivée possède un unique antécédent dans l’ensemble de départ.' },
      { term: 'Branche parabolique', definition: 'Comportement à l’infini d’une courbe s’éloignant indéfiniment d’une direction asymptotique.' }
    ]
  },
  {
    id: 'tle-maths-02-derivabilite-taf',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'L, S1-S3, S2-S4',
    title: 'Dérivabilité, inégalité des accroissements finis et études',
    subtitle: 'Dérivées successives, point d’inflexion (f’’) et IAF',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Utiliser la dérivée seconde f’’ pour déterminer la concavité et les points d’inflexion',
      'Énoncer et appliquer l’inégalité des accroissements finis (IAF) pour encadrer f(b) - f(a)',
      'Maîtriser les dérivées des fonctions composées et réciproques'
    ],
    memo: [
      'Inégalité des accroissements finis (IAF) : si |f’(x)| ≤ M sur [a, b], alors |f(b) - f(a)| ≤ M |b - a|. Si f’’ s’annule en x₀ en changeant de signe, le point (x₀, f(x₀)) est un point d’inflexion.'
    ],
    sections: [
      {
        id: 'sec-tle-maths-02-1',
        title: '1. Théorème et Inégalité des Accroissements Finis (TAF / IAF)',
        paragraphs: [
          'Si f est continue sur [a, b] et dérivable sur ]a, b[, il existe c ∈ ]a, b[ tel que f(b) - f(a) = f’(c)(b - a). On en déduit l’IAF : si m ≤ f’(x) ≤ M sur I, alors pour tous a < b de I : m(b - a) ≤ f(b) - f(a) ≤ M(b - a).',
          'L’IAF est un outil majeur au Bac pour majorer l’écart |uₙ₊₁ - α| ≤ k |uₙ - α| dans l’étude de suites récurrentes !'
        ],
        table: {
          headers: ['Signe de f’’ sur I', 'Concavité de C_f', 'Position / tangentes'],
          rows: [
            ['f’’ ≥ 0', 'Convexe (tournée vers le haut)', 'C_f au-dessus de ses tangentes'],
            ['f’’ ≤ 0', 'Concave (tournée vers le bas)', 'C_f en dessous de ses tangentes'],
            ['f’’ s’annule et change de signe en x₀', 'Point d’inflexion en x₀', 'La courbe traverse sa tangente en x₀']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-02-1',
        title: 'Exercice 1 : Point d’inflexion',
        statement: 'Étudiez la concavité et trouvez le point d’inflexion de f(x) = x³ - 3x² + 2.',
        solution: 'f’(x) = 3x² - 6x ; f’’(x) = 6x - 6 = 6(x - 1). f’’ s’annule et change de signe en x = 1 : point d’inflexion I(1, 0).'
      },
      {
        id: 'ex-tle-maths-02-2',
        title: 'Exercice 2 : Encadrement par IAF',
        statement: 'En appliquant l’IAF à f(x) = √x sur [100 ; 101], donnez un encadrement de √101 - 10.',
        solution: 'f’(x) = 1/(2√x). Sur [100 ; 101], 1/(2√101) ≤ f’(x) ≤ 1/(2×10) = 1/20. Donc 0 < √101 - 10 ≤ 0,05 ⇒ 10 < √101 ≤ 10,05.'
      },
      {
        id: 'ex-tle-maths-02-3',
        title: 'Exercice 3 : Application aux suites',
        statement: 'Soit g(x) = cos(x)/2. Montrez que pour tous x, y ∈ ℝ, |g(x) - g(y)| ≤ (1/2)|x - y|.',
        solution: '|g’(x)| = |-(1/2)sin x| ≤ 1/2 pour tout x ∈ ℝ. Par l’IAF, |g(x) - g(y)| ≤ (1/2)|x - y|.'
      }
    ],
    quiz: [
      {
        question: 'Si pour tout x ∈ [a, b], |f’(x)| ≤ k, alors l’inégalité des accroissements finis assure que :',
        options: [
          '|f(b) - f(a)| ≥ k|b - a|',
          '|f(b) - f(a)| ≤ k|b - a|',
          'f(b) = f(a)',
          'f est constante'
        ],
        correctIndex: 1,
        explanation: 'L’IAF borne l’accroissement de f par le maximum de |f’|.'
      },
      {
        question: 'Un point d’inflexion sur C_f correspond à :',
        options: [
          'Un changement de signe de f’',
          'Un changement de signe de la dérivée seconde f’’',
          'Une asymptote verticale',
          'Une discontinuité'
        ],
        correctIndex: 1,
        explanation: 'La courbe change de concavité et traverse sa tangente.'
      },
      {
        question: 'Si f’’(x) > 0 sur un intervalle I, la fonction f est dite :',
        options: ['Concave', 'Convexe', 'Décroissante', 'Paire'],
        correctIndex: 1,
        explanation: 'Sa courbe est située au-dessus de chacune de ses tangentes.'
      },
      {
        question: 'La dérivée de x ↦ sin(x² + 1) est :',
        options: ['cos(x² + 1)', '2x cos(x² + 1)', '-2x cos(x² + 1)', '2x sin(x² + 1)'],
        correctIndex: 1,
        explanation: '(sin u)’ = u’ cos u.'
      }
    ],
    lexicon: [
      { term: 'Convexité', definition: 'Propriété d’une courbe située au-dessus de ses tangentes (f’’ ≥ 0).' },
      { term: 'IAF', definition: 'Inégalité des accroissements finis permettant de majorer |f(b) - f(a)|.' }
    ]
  },
  {
    id: 'tle-maths-03-primitives-tableau',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'L, S1-S3, S2-S4',
    title: 'Primitives et reconnaissance de formes usuelles',
    subtitle: 'Tableau complet incluant u’/u, u’eᵘ et puissances rationnelles',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Reconnaître toutes les formes usuelles de primitives (u’uⁿ, u’/√u, u’/u, u’eᵘ, trigo)',
      'Transformer une fraction rationnelle par division ou décomposition en éléments simples',
      'Déterminer l’unique primitive satisfaisant F(x₀) = y₀'
    ],
    memo: [
      'Formes clés de Terminale : ∫ u’ uⁿ → uⁿ⁺¹/(n+1) (n ≠ -1) ; ∫ u’/u → ln|u| ; ∫ u’ eᵘ → eᵘ ; ∫ u’/√u → 2√u.'
    ],
    sections: [
      {
        id: 'sec-tle-maths-03-1',
        title: '1. Tableau général des primitives composées',
        paragraphs: [
          'En Terminale, le calcul intégral et les équations différentielles exigent une maîtrise immédiate des primitives des fonctions composées.'
        ],
        table: {
          headers: ['Fonction f', 'Une primitive F', 'Condition'],
          rows: [
            ['u’ · uⁿ (n ∈ ℚ \\ {-1})', 'uⁿ⁺¹ / (n + 1)', 'u > 0 si n ∉ ℤ ; u ≠ 0 si n < 0'],
            ['u’ / u', 'ln |u|', 'u ne s’annule pas sur I'],
            ['u’ · eᵘ', 'eᵘ', 'u dérivable sur I'],
            ['u’ / √u', '2√u', 'u > 0 sur I'],
            ['u’ cos(u)  /  u’ sin(u)', 'sin(u)  /  -cos(u)', 'u dérivable sur I']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-03-1',
        title: 'Exercice 1 : Forme u’/u',
        statement: 'Trouvez une primitive sur ℝ de f(x) = x / (x² + 3).',
        solution: 'u(x) = x² + 3 > 0, u’(x) = 2x. f(x) = (1/2) u’/u ⇒ F(x) = (1/2) ln(x² + 3).'
      },
      {
        id: 'ex-tle-maths-03-2',
        title: 'Exercice 2 : Forme u’ eᵘ',
        statement: 'Déterminez la primitive F de g(x) = (2x - 1) e^(x² - x) telle que F(0) = 3.',
        solution: 'F(x) = e^(x² - x) + C. F(0) = e⁰ + C = 1 + C = 3 ⇒ C = 2.'
      },
      {
        id: 'ex-tle-maths-03-3',
        title: 'Exercice 3 : Décomposition simple',
        statement: 'Écrivez h(x) = (x + 3)/(x + 1) sous la forme a + b/(x + 1) puis trouvez une primitive sur ]-1 ; +∞[.',
        solution: 'h(x) = 1 + 2/(x + 1) ⇒ H(x) = x + 2 ln(x + 1).'
      }
    ],
    quiz: [
      {
        question: 'Une primitive sur ]0 ; +∞[ de f(x) = (ln x) / x est :',
        options: ['1/x²', '(ln x)² / 2', 'ln(ln x)', 'x ln x'],
        correctIndex: 1,
        explanation: 'Forme u’ u¹ avec u = ln x et u’ = 1/x.'
      },
      {
        question: 'Une primitive sur ℝ de f(x) = e^(3x - 1) est :',
        options: ['3 e^(3x - 1)', '(1/3) e^(3x - 1)', 'e^(3x)', '-3 e^(3x - 1)'],
        correctIndex: 1,
        explanation: 'On divise par la dérivée 3 de l’exposant.'
      },
      {
        question: 'Sur ]1 ; +∞[, une primitive de 1 / (x - 1) est :',
        options: ['-1 / (x - 1)²', 'ln(x - 1)', 'e^(x - 1)', '√(x - 1)'],
        correctIndex: 1,
        explanation: 'Forme u’ / u avec u(x) = x - 1 > 0.'
      },
      {
        question: 'Une primitive de tan x = (sin x)/(cos x) sur ]-π/2 ; π/2[ est :',
        options: ['ln(cos x)', '-ln(cos x)', '1/cos²x', 'cos x'],
        correctIndex: 1,
        explanation: '-(-sin x)/(cos x) = -u’/u ⇒ -ln(cos x).'
      }
    ],
    lexicon: [
      { term: 'Primitive', definition: 'Fonction dérivable F vérifiant F’ = f sur un intervalle donné.' },
      { term: 'Condition initiale', definition: 'Valeur imposée F(x₀) = y₀ fixant de manière unique la constante d’intégration C.' }
    ]
  },
  {
    id: 'tle-maths-04-logarithme-neperien',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'L, S1-S3, S2-S4',
    title: 'La fonction logarithme népérien (ln)',
    subtitle: 'Propriétés algébriques, dérivée, limites remarquables et équations',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Maîtriser les propriétés algébriques de ln (produit, quotient, puissance) sur ]0 ; +∞[',
      'Connaître les limites usuelles de ln x en 0⁺ et +∞ (croissance comparée)',
      'Résoudre équations et inéquations avec ln en pensant au domaine de validité'
    ],
    memo: [
      'ln est définie et strictement croissante sur ]0 ; +∞[, avec ln(1) = 0, ln(e) = 1 et (ln x)’ = 1/x. Propriété clé : ln(ab) = ln a + ln b (a, b > 0). Limites : lim_{0⁺} ln x = -∞, lim_{+∞} (ln x)/x = 0, lim_{0⁺} x ln x = 0.'
    ],
    sections: [
      {
        id: 'sec-tle-maths-04-1',
        title: '1. Propriétés, limites et dérivée',
        paragraphs: [
          'La fonction ln est l’unique primitive de x ↦ 1/x sur ]0 ; +∞[ qui s’annule en 1. Elle transforme les produits en sommes et les quotients en différences.'
        ],
        table: {
          headers: ['Propriété / Limite', 'Formule (a, b > 0)'],
          rows: [
            ['Algébriques', 'ln(ab) = ln a + ln b ; ln(a/b) = ln a - ln b ; ln(aⁿ) = n ln a'],
            ['Équations / Inéquations', 'ln A = ln B ⇔ A = B (avec A, B > 0) ; ln A < ln B ⇔ 0 < A < B'],
            ['Limites en +∞ et 0⁺', 'lim_{+∞} ln x = +∞ ; lim_{0⁺} ln x = -∞ ; lim_{x→0} ln(1+x)/x = 1'],
            ['Croissances comparées', 'lim_{+∞} (ln x)/xⁿ = 0  et  lim_{0⁺} xⁿ ln x = 0 (pour tout n > 0)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-04-1',
        title: 'Exercice 1 : Équation avec domaine',
        statement: 'Résolvez dans ℝ : ln(x - 1) + ln(x + 2) = ln 4.',
        solution: 'Domaine : x - 1 > 0 et x + 2 > 0 ⇒ x > 1. Équation : (x - 1)(x + 2) = 4 ⇒ x² + x - 6 = 0 ⇒ x = 2 ou x = -3. Comme x > 1, S = {2}.'
      },
      {
        id: 'ex-tle-maths-04-2',
        title: 'Exercice 2 : Limite',
        statement: 'Calculez lim_{x→+∞} (2x - 3 ln x).',
        solution: 'Factorisons x : x (2 - 3 (ln x)/x). Comme (ln x)/x → 0, la parenthèse tend vers 2 et la limite est +∞.'
      },
      {
        id: 'ex-tle-maths-04-3',
        title: 'Exercice 3 : Dérivation',
        statement: 'Dérivez f(x) = ln(x² + 1) et g(x) = x ln x - x sur ]0 ; +∞[.',
        solution: 'f’(x) = 2x / (x² + 1) ; g’(x) = 1·ln x + x(1/x) - 1 = ln x.'
      }
    ],
    quiz: [
      {
        question: 'Quel est le domaine de définition de f(x) = ln(3 - x) ?',
        options: ['[3 ; +∞[', ']-∞ ; 3[', ']3 ; +∞[', 'ℝ \\ {3}'],
        correctIndex: 1,
        explanation: 'Il faut 3 - x > 0 ⇔ x < 3.'
      },
      {
        question: 'Que vaut lim_{x→0⁺} x ln x ?',
        options: ['-∞', '+∞', '0', '1'],
        correctIndex: 2,
        explanation: 'Croissance comparée : x l’emporte sur ln x en 0⁺.'
      },
      {
        question: 'L’expression ln(8) - 2 ln(2) est égale à :',
        options: ['ln(4)', 'ln(2)', 'ln(6)', '0'],
        correctIndex: 1,
        explanation: 'ln(8) - ln(2²) = ln(8/4) = ln(2).'
      },
      {
        question: 'Les solutions de ln(x) ≤ 0 sur ]0 ; +∞[ forment l’intervalle :',
        options: [']0 ; 1]', '[1 ; +∞[', ']-∞ ; 0]', '{1}'],
        correctIndex: 0,
        explanation: 'ln x ≤ ln 1 ⇔ 0 < x ≤ 1.'
      }
    ],
    lexicon: [
      { term: 'Nombre e', definition: 'Base du logarithme népérien telle que ln(e) = 1 ; e ≈ 2,718.' },
      { term: 'Croissance comparée', definition: 'Hiérarchie des vitesses de croissance à l’infini : ln x ≪ xⁿ ≪ eˣ.' }
    ]
  },
  {
    id: 'tle-maths-05-exponentielle-puissances',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'L, S1-S3, S2-S4',
    title: 'Fonction exponentielle et fonctions puissances',
    subtitle: 'Propriétés de eˣ, croissances comparées et aˣ = e^(x ln a)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Maîtriser la fonction exponentielle (bijection réciproque de ln, toujours > 0, (eˣ)’ = eˣ)',
      'Utiliser les croissances comparées entre eˣ, xⁿ et ln x',
      'Étudier les fonctions puissances x^α et exponentielles de base a (aˣ)'
    ],
    memo: [
      'exp(x) = eˣ est définie, strictement positive et strictement croissante sur ℝ, avec (eᵘ)’ = u’ eᵘ. Croissances comparées en +∞ : lim eˣ/xⁿ = +∞ ; en -∞ : lim xⁿ eˣ = 0.'
    ],
    sections: [
      {
        id: 'sec-tle-maths-05-1',
        title: '1. Propriétés et limites de l’exponentielle',
        paragraphs: [
          'Réciproque de ln, eˣ > 0 pour tout x ∈ ℝ, e⁰ = 1 et e^(a+b) = eᵃ · eᵇ. Pour a > 0, la fonction exponentielle de base a est définie sur ℝ par aˣ = e^(x ln a), et la fonction puissance d’exposant réel α sur ]0 ; +∞[ par x^α = e^(α ln x).'
        ],
        table: {
          headers: ['Propriété / Limite', 'Formule'],
          rows: [
            ['Relations fonctionnelles', 'e^(a+b) = eᵃ eᵇ ; e^(a-b) = eᵃ / eᵇ ; (eᵃ)ⁿ = e^(na)'],
            ['Équations / Inéquations', 'eᴬ = eᴮ ⇔ A = B ; eᴬ < eᴮ ⇔ A < B'],
            ['Limites clés', 'lim_{-∞} eˣ = 0 ; lim_{+∞} eˣ = +∞ ; lim_{x→0} (eˣ - 1)/x = 1'],
            ['Croissances comparées', 'lim_{+∞} eˣ / xⁿ = +∞  et  lim_{-∞} xⁿ eˣ = 0 (n > 0)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-05-1',
        title: 'Exercice 1 : Équation en eˣ',
        statement: 'Résolvez dans ℝ : e^(2x) - 3 eˣ + 2 = 0.',
        solution: 'Posons X = eˣ > 0 : X² - 3X + 2 = 0 ⇒ X = 1 ou X = 2 ⇒ eˣ = 1 (x = 0) ou eˣ = 2 (x = ln 2).'
      },
      {
        id: 'ex-tle-maths-05-2',
        title: 'Exercice 2 : Limite en -∞',
        statement: 'Calculez lim_{x→-∞} (x² + 3x) eˣ.',
        solution: 'Par croissance comparée en -∞, x² eˣ → 0 et x eˣ → 0, donc la limite est 0.'
      },
      {
        id: 'ex-tle-maths-05-3',
        title: 'Exercice 3 : Dérivation de aˣ',
        statement: 'Calculez la dérivée de f(x) = 2ˣ sur ℝ.',
        solution: '2ˣ = e^(x ln 2) ⇒ f’(x) = (ln 2) e^(x ln 2) = (ln 2) · 2ˣ.'
      }
    ],
    quiz: [
      {
        question: 'Pour tout réel x, le signe de eˣ est :',
        options: ['Négatif pour x < 0', 'Strictement positif sur tout ℝ', 'Nul en x = 0', 'Variable'],
        correctIndex: 1,
        explanation: 'eˣ > 0 quel que soit x ∈ ℝ.'
      },
      {
        question: 'Que vaut lim_{x→+∞} (eˣ / x³) ?',
        options: ['0', '1', '+∞', '3'],
        correctIndex: 2,
        explanation: 'L’exponentielle croît plus vite que toute puissance de x en +∞.'
      },
      {
        question: 'La dérivée de e^(-2x + 5) est :',
        options: ['e^(-2x + 5)', '-2 e^(-2x + 5)', '5 e^(-2x + 5)', '-2x e^(-2x + 5)'],
        correctIndex: 1,
        explanation: '(eᵘ)’ = u’ eᵘ avec u’ = -2.'
      },
      {
        question: 'Résoudre eˣ = 5 dans ℝ donne :',
        options: ['x = e⁵', 'x = ln 5', 'x = 5/e', 'Aucune solution'],
        correctIndex: 1,
        explanation: 'ln et exp sont réciproques.'
      }
    ],
    lexicon: [
      { term: 'Fonction exponentielle', definition: 'Bijection réciproque de ln, égale à sa propre dérivée avec exp(0) = 1.' },
      { term: 'Exponentielle de base a', definition: 'Fonction x ↦ aˣ = e^(x ln a) pour a > 0.' }
    ]
  },
  {
    id: 'tle-maths-06-calcul-integral',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'L, S1-S3, S2-S4',
    title: 'Calcul intégral : primitives, IPP et aires',
    subtitle: 'Intégrale d’une fonction continue, intégration par parties et valeur moyenne',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer ∫_a^b f(t) dt = F(b) - F(a) et appliquer linéarité, Chasles et positivité',
      'Maîtriser l’intégration par parties (IPP) : ∫ u’v = [uv] - ∫ uv’',
      'Calculer des aires planes entre deux courbes et des volumes de révolution (S)'
    ],
    memo: [
      '∫_a^b f(x) dx = [F(x)]_a^b = F(b) - F(a). Intégration par parties : ∫_a^b u’(x)v(x) dx = [u(x)v(x)]_a^b - ∫_a^b u(x)v’(x) dx. Aire entre f et g (f ≥ g sur [a, b]) : A = ∫_a^b (f(x) - g(x)) dx × (unité d’aire).'
    ],
    sections: [
      {
        id: 'sec-tle-maths-06-1',
        title: '1. Propriétés, IPP et calcul d’aires',
        paragraphs: [
          'Si f est continue et positive sur [a, b] (a ≤ b), ∫_a^b f(x) dx représente l’aire du domaine sous C_f entre x = a et x = b en unités d’aire (u.a. = ||i|| × ||j||). La valeur moyenne de f sur [a, b] vaut μ = (1/(b - a)) ∫_a^b f(x) dx.'
        ],
        table: {
          headers: ['Outil', 'Formule'],
          rows: [
            ['Relation de Chasles', '∫_a^c f + ∫_c^b f = ∫_a^b f'],
            ['Inégalité de la moyenne', 'Si m ≤ f ≤ M sur [a, b], m(b-a) ≤ ∫_a^b f ≤ M(b-a)'],
            ['Intégration par parties (IPP)', '∫_a^b u’v = [uv]_a^b - ∫_a^b uv’'],
            ['Volume de révolution autour de (Ox)', 'V = π ∫_a^b [f(x)]² dx']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-06-1',
        title: 'Exercice 1 : Intégrale directe',
        statement: 'Calculez I = ∫_1^e (1/x + 2x) dx.',
        solution: '[ln x + x²]_1^e = (1 + e²) - (0 + 1) = e².'
      },
      {
        id: 'ex-tle-maths-06-2',
        title: 'Exercice 2 : Intégration par parties',
        statement: 'Calculez J = ∫_0^1 x eˣ dx par IPP.',
        solution: 'Posons v(x) = x (v’ = 1) et u’(x) = eˣ (u = eˣ). J = [x eˣ]_0^1 - ∫_0^1 eˣ dx = e - (e - 1) = 1.'
      },
      {
        id: 'ex-tle-maths-06-3',
        title: 'Exercice 3 : Aire entre deux courbes',
        statement: 'Calculez l’aire comprise entre y = x et y = x² sur [0 ; 1] (en u.a.).',
        solution: 'Sur [0 ; 1], x ≥ x². A = ∫_0^1 (x - x²) dx = [x²/2 - x³/3]_0^1 = 1/2 - 1/3 = 1/6 u.a.'
      }
    ],
    quiz: [
      {
        question: 'Que vaut ∫_0^1 e^(2x) dx ?',
        options: ['e² - 1', '(e² - 1)/2', '2(e² - 1)', 'e²'],
        correctIndex: 1,
        explanation: '[(1/2)e^(2x)]_0^1 = (e² - 1)/2.'
      },
      {
        question: 'Pour intégrer ∫_1^e ln x dx par parties, on choisit généralement :',
        options: [
          'v(x) = ln x et u’(x) = 1',
          'v(x) = 1 et u’(x) = ln x',
          'v(x) = x et u’(x) = 1/x',
          'C’est impossible'
        ],
        correctIndex: 0,
        explanation: 'On dérive ln x (v’ = 1/x) et on intègre 1 (u = x), donnant [x ln x - x]_1^e = 1.'
      },
      {
        question: 'Si f est impaire et continue sur [-a ; a], alors ∫_{-a}^a f(x) dx vaut :',
        options: ['2 ∫_0^a f(x) dx', '0', 'f(a)', 'a²'],
        correctIndex: 1,
        explanation: 'Les aires algébriques sur [-a ; 0] et [0 ; a] sont opposées.'
      },
      {
        question: 'La valeur moyenne de f(x) = 3x² sur [0 ; 2] vaut :',
        options: ['8', '4', '6', '2'],
        correctIndex: 1,
        explanation: '(1/2) ∫_0^2 3x² dx = (1/2) [x³]_0^2 = 8/2 = 4.'
      }
    ],
    lexicon: [
      { term: 'Unité d’aire (u.a.)', definition: 'Aire du rectangle construit sur les vecteurs de base i et j du repère.' },
      { term: 'Intégration par parties', definition: 'Technique issue de la dérivée d’un produit permettant de transformer ∫ u’v en [uv] - ∫ uv’.' }
    ]
  },
  {
    id: 'tle-maths-07-suites-numeriques',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'L, S1-S3, S2-S4',
    title: 'Suites numériques : convergence, adjacentes et récurrence',
    subtitle: 'Comparaison, gendarmes, suites adjacentes et uₙ₊₁ = f(uₙ)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Appliquer les théorèmes de convergence (monotone, gendarmes, suites adjacentes)',
      'Étudier complètement une suite récurrente uₙ₊₁ = f(uₙ) (récurrence, monotonie, limite L = f(L))',
      'Encadrer la limite d’une suite par la méthode des suites adjacentes'
    ],
    memo: [
      'Deux suites (uₙ) et (vₙ) sont adjacentes si : (uₙ) est croissante, (vₙ) est décroissante et lim(vₙ - uₙ) = 0. Elles convergent alors vers la MÊME limite L, avec uₙ ≤ L ≤ vₙ.'
    ],
    sections: [
      {
        id: 'sec-tle-maths-07-1',
        title: '1. Étude d’une suite uₙ₊₁ = f(uₙ) et suites adjacentes',
        paragraphs: [
          'Pour étudier uₙ₊₁ = f(uₙ) : 1) Montrer par récurrence que uₙ ∈ I (intervalle stable : f(I) ⊂ I). 2) Étudier la monotonie (signe de uₙ₊₁ - uₙ = f(uₙ) - uₙ, ou si f est croissante, comparer u₁ et u₀ par récurrence). 3) Conclure à la convergence (monotone bornée) vers L vérifiant f(L) = L (si f est continue).'
        ],
        table: {
          headers: ['Théorème', 'Hypothèses', 'Conclusion'],
          rows: [
            ['Gendarmes', 'vₙ ≤ uₙ ≤ wₙ et lim vₙ = lim wₙ = L', 'lim uₙ = L'],
            ['Monotone bornée', '(uₙ) croissante majorée (ou décroissante minorée)', '(uₙ) converge vers L ∈ ℝ'],
            ['Suites adjacentes', '(uₙ) croissante, (vₙ) décroissante, lim(vₙ - uₙ) = 0', 'Convergent vers une même limite L']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-07-1',
        title: 'Exercice 1 : Limite par gendarmes',
        statement: 'Calculez lim_{n→+∞} [2n + (-1)ⁿ] / (n + 1).',
        solution: '(2n - 1)/(n + 1) ≤ uₙ ≤ (2n + 1)/(n + 1). Les deux bornes tendent vers 2 ⇒ lim uₙ = 2.'
      },
      {
        id: 'ex-tle-maths-07-2',
        title: 'Exercice 2 : Point fixe',
        statement: 'Soit u₀ = 1 et uₙ₊₁ = √(2 + uₙ). Montrez par récurrence que 0 ≤ uₙ ≤ 2 et que (uₙ) est croissante, puis trouvez sa limite.',
        solution: 'Si 0 ≤ uₙ ≤ 2, 2 ≤ 2 + uₙ ≤ 4 ⇒ √2 ≤ uₙ₊₁ ≤ 2. f(x) = √(2+x) croissante et u₁ = √3 > u₀ = 1 ⇒ (uₙ) croissante majorée par 2, donc converge vers L ∈ [1 ; 2] tel que L = √(2+L) ⇒ L² - L - 2 = 0 ⇒ L = 2.'
      },
      {
        id: 'ex-tle-maths-07-3',
        title: 'Exercice 3 : Suites adjacentes',
        statement: 'Vérifiez que uₙ = 1 - 1/n et vₙ = 1 + 1/n (n ≥ 1) sont adjacentes.',
        solution: '(uₙ) croissante, (vₙ) décroissante, et vₙ - uₙ = 2/n → 0 : elles sont adjacentes (limite commune 1).'
      }
    ],
    quiz: [
      {
        question: 'Quelles sont les trois conditions définissant deux suites adjacentes (uₙ) et (vₙ) ?',
        options: [
          'Toutes deux croissantes et de limite infinie',
          '(uₙ) croissante, (vₙ) décroissante et lim(vₙ - uₙ) = 0',
          'uₙ = -vₙ pour tout n',
          'Suites géométriques de raison 2'
        ],
        correctIndex: 1,
        explanation: 'Elles se rapprochent de façon monotone et encadrent leur limite commune.'
      },
      {
        question: 'Si uₙ₊₁ = f(uₙ) avec f croissante et u₁ < u₀, alors par récurrence la suite (uₙ) est :',
        options: ['Croissante', 'Décroissante', 'Alternée', 'Divergente vers +∞'],
        correctIndex: 1,
        explanation: 'u₁ < u₀ ⇒ f(u₁) < f(u₀) c’est-à-dire u₂ < u₁, etc.'
      },
      {
        question: 'Si uₙ₊₁ = f(uₙ) converge vers L et f est continue en L, alors L vérifie :',
        options: ['f’(L) = 0', 'f(L) = L', 'f(L) = 0', 'L = 1'],
        correctIndex: 1,
        explanation: 'Par passage à la limite dans uₙ₊₁ = f(uₙ).'
      },
      {
        question: 'Que vaut lim_{n→+∞} (sin n) / n ?',
        options: ['1', '0', '+∞', 'Pas de limite'],
        correctIndex: 1,
        explanation: '-1/n ≤ (sin n)/n ≤ 1/n → 0 par les gendarmes.'
      }
    ],
    lexicon: [
      { term: 'Suites adjacentes', definition: 'Couple de suites monotones de sens contraires dont la différence tend vers 0.' },
      { term: 'Point fixe', definition: 'Solution de l’équation f(L) = L, candidate à être la limite d’une suite récurrente.' }
    ]
  },
  {
    id: 'tle-maths-08-equations-differentielles',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'S1-S3, S2-S4',
    title: 'Équations différentielles linéaires',
    subtitle: '1er ordre (y’ = ay + b) et 2nd ordre (y’’ + ω²y = 0 ; ay’’ + by’ + cy = 0)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Résoudre les équations différentielles du 1er ordre y’ = ay et y’ = ay + b (avec condition initiale)',
      'Résoudre y’’ + ω²y = 0 (oscillateur harmonique) et déterminer les constantes',
      'Résoudre ay’’ + by’ + cy = 0 via l’équation caractéristique ar² + br + c = 0 (S)'
    ],
    memo: [
      '1er ordre : y’ = ay ⇒ y(x) = C e^(ax) ; y’ = ay + b (a ≠ 0) ⇒ y(x) = C e^(ax) - b/a. 2nd ordre : y’’ + ω²y = 0 ⇒ y(x) = A cos(ωx) + B sin(ωx).'
    ],
    sections: [
      {
        id: 'sec-tle-maths-08-1',
        title: '1. Récapitulatif des équations différentielles au Bac S',
        paragraphs: [
          'Les équations différentielles modélisent la radioactivité, la charge d’un condensateur RC (1er ordre) et les oscillations mécaniques ou électriques LC (2nd ordre).'
        ],
        table: {
          headers: ['Équation différentielle', 'Solutions générales sur ℝ (C, A, B ∈ ℝ)'],
          rows: [
            ['y’ = a y', 'y(x) = C e^(ax)'],
            ['y’ = a y + b  (a ≠ 0)', 'y(x) = C e^(ax) - b/a'],
            ['y’’ + ω² y = 0  (ω > 0)', 'y(x) = A cos(ωx) + B sin(ωx)'],
            ['ay’’ + by’ + cy = 0 (Δ > 0, r₁ ≠ r₂)', 'y(x) = A e^(r₁x) + B e^(r₂x)'],
            ['ay’’ + by’ + cy = 0 (Δ = 0, r₀)', 'y(x) = (Ax + B) e^(r₀x)'],
            ['ay’’ + by’ + cy = 0 (Δ < 0, α ± iβ)', 'y(x) = e^(αx) [A cos(βx) + B sin(βx)]']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-08-1',
        title: 'Exercice 1 : 1er ordre avec second membre',
        statement: 'Résolvez y’ + 2y = 6 avec y(0) = 1.',
        solution: 'y’ = -2y + 6 ⇒ solution générale y(x) = C e^(-2x) + 3. y(0) = C + 3 = 1 ⇒ C = -2. Donc y(x) = -2 e^(-2x) + 3.'
      },
      {
        id: 'ex-tle-maths-08-2',
        title: 'Exercice 2 : Oscillateur harmonique',
        statement: 'Résolvez y’’ + 9y = 0 sachant que y(0) = 2 et y’(0) = 3.',
        solution: 'ω = 3 : y(x) = A cos(3x) + B sin(3x). y(0) = A = 2. y’(0) = 3B = 3 ⇒ B = 1. Donc y(x) = 2 cos(3x) + sin(3x).'
      },
      {
        id: 'ex-tle-maths-08-3',
        title: 'Exercice 3 : Équation caractéristique',
        statement: 'Résolvez y’’ - 4y’ + 4y = 0.',
        solution: 'r² - 4r + 4 = (r - 2)² = 0 (racine double r₀ = 2) ⇒ y(x) = (Ax + B) e^(2x).'
      }
    ],
    quiz: [
      {
        question: 'Les solutions sur ℝ de y’ = 3y - 12 sont de la forme :',
        options: ['C e^(3x) + 4', 'C e^(3x) - 4', 'C e^(-3x) + 4', 'C e^(3x) - 12'],
        correctIndex: 0,
        explanation: 'y = C e^(3x) - (-12)/3 = C e^(3x) + 4 (vérification : y_p = 4 ⇒ 0 = 12 - 12).'
      },
      {
        question: 'Les solutions de y’’ + 16y = 0 sur ℝ sont :',
        options: [
          'A e^(4x) + B e^(-4x)',
          'A cos(4x) + B sin(4x)',
          '(Ax + B) e^(4x)',
          'A cos(16x) + B sin(16x)'
        ],
        correctIndex: 1,
        explanation: 'ω² = 16 ⇒ ω = 4.'
      },
      {
        question: 'Pour y’’ + 2y’ + 5y = 0, les racines de r² + 2r + 5 = 0 sont -1 ± 2i. La solution générale est :',
        options: [
          'A e^(-x) + B e^(2x)',
          'e^(-x) (A cos 2x + B sin 2x)',
          '(Ax + B) e^(-x)',
          'e^(2x) (A cos x + B sin x)'
        ],
        correctIndex: 1,
        explanation: 'Partie réelle α = -1 en exponentielle, partie imaginaire β = 2 dans cos et sin.'
      },
      {
        question: 'Si f est solution de y’ = -0,5 y avec f(0) = 10, alors f(x) vaut :',
        options: ['10 e^(0,5x)', '10 e^(-0,5x)', '-10 e^(-0,5x)', 'e^(-0,5x) + 9'],
        correctIndex: 1,
        explanation: 'f(0) = C = 10.'
      }
    ],
    lexicon: [
      { term: 'Équation caractéristique', definition: 'Équation algébrique ar² + br + c = 0 associée à l’équation différentielle ay’’ + by’ + cy = 0.' },
      { term: 'Solution particulière', definition: 'Fonction spécifique vérifiant l’équation avec second membre (souvent une constante).' }
    ]
  },
  {
    id: 'tle-maths-09-statistiques-doubles',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'L, S2-S4',
    title: 'Statistiques à deux variables et ajustement linéaire',
    subtitle: 'Covariance, droites de régression (y en x et x en y) et prévisions',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Calculer le point moyen G(x̄, ȳ), les variances V(X), V(Y) et la covariance Cov(X, Y)',
      'Déterminer les deux droites de régression D_{y/x} et D_{x/y}',
      'Calculer et interpréter le coefficient de corrélation linéaire r'
    ],
    memo: [
      'Droite de régression de y en x : y - ȳ = a(x - x̄) avec a = Cov(X,Y) / V(X). Droite de régression de x en y : x - x̄ = a’(y - ȳ) avec a’ = Cov(X,Y) / V(Y). On a r² = a · a’.'
    ],
    sections: [
      {
        id: 'sec-tle-maths-09-1',
        title: '1. Formules de régression et corrélation',
        paragraphs: [
          'En Terminale L et S2, un exercice classique consiste à ajuster un nuage de points (souvent après un changement de variable z = ln y si la croissance est exponentielle) par une droite des moindres carrés afin de faire des prévisions.'
        ],
        table: {
          headers: ['Grandeur', 'Formule'],
          rows: [
            ['Cov(X, Y)', '(1/N) ∑ xᵢyᵢ - x̄ȳ'],
            ['Pente a de y en x', 'Cov(X, Y) / V(X)'],
            ['Pente a’ de x en y', 'Cov(X, Y) / V(Y)'],
            ['Corrélation r', 'Cov(X, Y) / (σ_X σ_Y), avec |r| = √(a·a’) ≤ 1']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-09-1',
        title: 'Exercice 1 : Droites de régression',
        statement: 'On donne x̄ = 5, ȳ = 12, V(X) = 4, V(Y) = 16 et Cov(X,Y) = 7. Calculez les pentes a, a’ et le coefficient r.',
        solution: 'a = 7/4 = 1,75 ; a’ = 7/16 = 0,4375. r = 7 / (2 × 4) = 7/8 = 0,875 (forte corrélation positive).'
      },
      {
        id: 'ex-tle-maths-09-2',
        title: 'Exercice 2 : Équation de D_{y/x}',
        statement: 'Déduisez l’équation de la droite de régression de y en x pour l’exercice précédent.',
        solution: 'y = 1,75(x - 5) + 12 = 1,75x + 3,25.'
      },
      {
        id: 'ex-tle-maths-09-3',
        title: 'Exercice 3 : Changement de variable',
        statement: 'Si z = ln y suit la droite z = 0,2x + 1, exprimez y en fonction de x.',
        solution: 'y = e^(0,2x + 1) = e¹ · e^(0,2x).'
      }
    ],
    quiz: [
      {
        question: 'Si la droite de régression de y en x a pour pente a = 0,8 et celle de x en y a pour pente a’ = 0,8 (Cov > 0), alors r vaut :',
        options: ['0,64', '0,8', '1,6', '0,4'],
        correctIndex: 1,
        explanation: 'r² = a · a’ = 0,64 ⇒ r = +0,8.'
      },
      {
        question: 'Les deux droites de régression D_{y/x} et D_{x/y} se coupent toujours en :',
        options: ['(0, 0)', 'Le point moyen G(x̄, ȳ)', '(1, 1)', 'Elles sont toujours parallèles'],
        correctIndex: 1,
        explanation: 'Elles passent toutes deux par G(x̄, ȳ).'
      },
      {
        question: 'Un ajustement affine est jugé très satisfaisant lorsque :',
        options: ['r ≈ 0', '|r| est proche de 1 (≥ 0,87)', 'r > 2', 'Cov(X,Y) = 0'],
        correctIndex: 1,
        explanation: 'Plus |r| approche 1, plus les points sont alignés.'
      },
      {
        question: 'Si toutes les observations sont exactement alignées sur une droite décroissante, alors r vaut :',
        options: ['+1', '-1', '0', '-0,5'],
        correctIndex: 1,
        explanation: 'Alignement parfait décroissant ⇒ r = -1.'
      }
    ],
    lexicon: [
      { term: 'Moindres carrés', definition: 'Méthode minimisant la somme des carrés des écarts entre les points du nuage et la droite d’ajustement.' },
      { term: 'Point moyen G', definition: 'Point de coordonnées (x̄, ȳ) représentant le centre de gravité du nuage.' }
    ]
  },
  {
    id: 'tle-maths-10-probabilites-conditionnelles',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'L, S1-S3, S2-S4',
    title: 'Probabilités et probabilités conditionnelles',
    subtitle: 'Arbres pondérés, probabilités totales, formule de Bayes et indépendance',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer des probabilités en situation d’équiprobabilité via le dénombrement',
      'Utiliser P_A(B) = P(A ∩ B)/P(A), la formule des probabilités totales et Bayes',
      'Tester l’indépendance de deux événements : P(A ∩ B) = P(A)·P(B)'
    ],
    memo: [
      'P(A ∪ B) = P(A) + P(B) - P(A ∩ B). Conditionnelle : P(A ∩ B) = P(A) × P_A(B). Si {A₁, A₂} partitionne Ω : P(B) = P(A₁)P_{A₁}(B) + P(A₂)P_{A₂}(B). Indépendance : P(A ∩ B) = P(A)P(B).'
    ],
    sections: [
      {
        id: 'sec-tle-maths-10-1',
        title: '1. Arbres pondérés, probabilités totales et Bayes',
        paragraphs: [
          'Sur un arbre pondéré : la somme des probabilités issues d’un même nœud vaut 1 ; la probabilité d’un chemin est le produit des probabilités de ses branches ; la probabilité d’un événement B (formule des probabilités totales) est la somme des probabilités de tous les chemins menant à B.'
        ],
        table: {
          headers: ['Formule', 'Signification'],
          rows: [
            ['Événement contraire', 'P(Ā) = 1 - P(A)'],
            ['Probabilité conditionnelle', 'P_A(B) = P(A ∩ B) / P(A)  (P(A) > 0)'],
            ['Formule de Bayes', 'P_B(A) = [P(A) · P_A(B)] / P(B)'],
            ['Indépendance de A et B', 'P(A ∩ B) = P(A) · P(B)  (⇔ P_A(B) = P(B))']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-10-1',
        title: 'Exercice 1 : Probabilités totales et Bayes',
        statement: 'Une usine utilise deux machines M₁ (60 % de la production, 2 % de défauts) et M₂ (40 %, 5 % de défauts). On tire une pièce au hasard. Calculez P(D) puis P_D(M₁).',
        solution: 'P(D) = 0,60×0,02 + 0,40×0,05 = 0,012 + 0,020 = 0,032. P_D(M₁) = 0,012 / 0,032 = 0,375.'
      },
      {
        id: 'ex-tle-maths-10-2',
        title: 'Exercice 2 : Indépendance',
        statement: 'On donne P(A) = 0,4, P(B) = 0,5 et P(A ∪ B) = 0,7. A et B sont-ils indépendants ?',
        solution: 'P(A ∩ B) = 0,4 + 0,5 - 0,7 = 0,2. Or P(A)·P(B) = 0,4 × 0,5 = 0,2 = P(A ∩ B) : oui, A et B sont indépendants.'
      },
      {
        id: 'ex-tle-maths-10-3',
        title: 'Exercice 3 : Tirage simultané',
        statement: 'Une urne contient 4 boules rouges et 6 vertes. On tire simultanément 2 boules. Quelle est la probabilité d’obtenir 2 couleurs différentes ?',
        solution: 'Total = C₁₀² = 45. Favorables = C₄¹ × C₆¹ = 24. P = 24/45 = 8/15.'
      }
    ],
    quiz: [
      {
        question: 'Deux événements A et B de probabilités non nulles sont indépendants si et seulement si :',
        options: ['P(A ∩ B) = 0', 'P(A ∩ B) = P(A) · P(B)', 'P(A) + P(B) = 1', 'A ∪ B = Ω'],
        correctIndex: 1,
        explanation: 'Ne pas confondre incompatibles (P(A ∩ B) = 0) et indépendants !'
      },
      {
        question: 'Si P(A) = 0,3, P_A(B) = 0,6, alors P(A ∩ B) vaut :',
        options: ['0,9', '0,18', '0,5', '0,2'],
        correctIndex: 1,
        explanation: 'P(A ∩ B) = P(A) × P_A(B) = 0,3 × 0,6 = 0,18.'
      },
      {
        question: 'Si P(A) = 0,5, P(B) = 0,4 et P(A ∩ B) = 0,1, alors P(A ∪ B) vaut :',
        options: ['0,9', '0,8', '1,0', '0,2'],
        correctIndex: 1,
        explanation: '0,5 + 0,4 - 0,1 = 0,8.'
      },
      {
        question: 'La somme des probabilités des branches issues d’un même nœud d’un arbre pondéré vaut toujours :',
        options: ['0', '0,5', '1', '2'],
        correctIndex: 2,
        explanation: 'Elles forment une partition de l’événement conditionnant.'
      }
    ],
    lexicon: [
      { term: 'Événements incompatibles', definition: 'Événements disjoints ne pouvant pas se réaliser simultanément (A ∩ B = ∅).' },
      { term: 'Partition de Ω', definition: 'Famille d’événements non vides, deux à deux incompatibles, dont la réunion égale l’univers Ω.' }
    ]
  }
];
