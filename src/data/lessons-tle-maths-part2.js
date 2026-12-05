export const LESSONS_TLE_MATHS_PART2 = [
  {
    id: 'tle-maths-11-variables-aleatoires-binomiale',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'S1-S3, S2-S4',
    title: 'Variables aléatoires et loi binomiale',
    subtitle: 'Loi de probabilité, espérance, variance, schéma de Bernoulli et B(n, p)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Établir la loi de probabilité d’une variable aléatoire discrète X et sa fonction de répartition',
      'Calculer espérance E(X), variance V(X) et écart-type σ(X)',
      'Reconnaître un schéma de Bernoulli et appliquer la loi binomiale B(n, p)'
    ],
    memo: [
      'Pour toute loi de probabilité : ∑ pᵢ = 1. E(X) = ∑ xᵢ pᵢ ; V(X) = ∑ xᵢ² pᵢ - [E(X)]². Pour X ~ B(n, p) : P(X = k) = Cₙᵏ pᵏ (1 - p)ⁿ⁻ᵏ, E(X) = np et V(X) = np(1 - p).'
    ],
    sections: [
      {
        id: 'sec-tle-maths-11-1',
        title: '1. Paramètres d’une variable aléatoire et loi binomiale',
        paragraphs: [
          'Un schéma de Bernoulli répète n fois de manière indépendante une même épreuve à deux issues (succès de probabilité p, échec 1 - p). La variable X comptant le nombre de succès suit la loi binomiale B(n, p).'
        ],
        table: {
          headers: ['Paramètre', 'Cas général discret', 'Cas particulier X ~ B(n, p)'],
          rows: [
            ['Probabilité P(X = k)', 'pₖ ≥ 0 avec ∑ pₖ = 1', 'Cₙᵏ pᵏ (1 - p)ⁿ⁻ᵏ  (k = 0,...,n)'],
            ['Espérance E(X)', '∑ xᵢ pᵢ', 'n · p'],
            ['Variance V(X)', '∑ xᵢ² pᵢ - [E(X)]²', 'n · p · (1 - p)'],
            ['Linéarité', 'E(aX + b) = aE(X) + b', 'V(aX + b) = a² V(X)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-11-1',
        title: 'Exercice 1 : Loi binomiale',
        statement: 'Un élève répond au hasard à un QCM de 5 questions (4 choix chacune, 1 seule bonne). Soit X le nombre de bonnes réponses. Donnez la loi de X, E(X) et P(X ≥ 1).',
        solution: 'X ~ B(5 ; 0,25). E(X) = 5 × 0,25 = 1,25. P(X ≥ 1) = 1 - P(X = 0) = 1 - (0,75)⁵ ≈ 0,763.'
      },
      {
        id: 'ex-tle-maths-11-2',
        title: 'Exercice 2 : Espérance d’un jeu',
        statement: 'Un jeu donne +500 F avec p = 0,2, +100 F avec p = 0,3 et -200 F sinon. Calculez le gain moyen E(G).',
        solution: 'E(G) = 500(0,2) + 100(0,3) - 200(0,5) = 100 + 30 - 100 = +30 F.'
      },
      {
        id: 'ex-tle-maths-11-3',
        title: 'Exercice 3 : Écart-type binomial',
        statement: 'Calculez V(X) et σ(X) si X ~ B(100 ; 0,2).',
        solution: 'V(X) = 100 × 0,2 × 0,8 = 16 ⇒ σ(X) = √16 = 4.'
      }
    ],
    quiz: [
      {
        question: 'Si X suit la loi binomiale B(10 ; 0,3), son espérance E(X) vaut :',
        options: ['0,3', '3', '7', '2,1'],
        correctIndex: 1,
        explanation: 'E(X) = n · p = 10 × 0,3 = 3.'
      },
      {
        question: 'Pour X ~ B(n, p), la probabilité d’obtenir AU MOINS un succès vaut :',
        options: ['pⁿ', '1 - (1 - p)ⁿ', 'n p', '(1 - p)ⁿ'],
        correctIndex: 1,
        explanation: 'Événement contraire : « aucun succès » = (1 - p)ⁿ.'
      },
      {
        question: 'Si V(X) = 4, alors V(3X + 5) vaut :',
        options: ['12', '17', '36', '41'],
        correctIndex: 2,
        explanation: 'V(aX + b) = a² V(X) = 9 × 4 = 36.'
      },
      {
        question: 'Quelle condition est indispensable pour appliquer la loi binomiale B(n, p) ?',
        options: [
          'Les n épreuves sont identiques et indépendantes',
          'La probabilité p change à chaque tirage sans remise',
          'Il y a 5 issues possibles par épreuve',
          'n = 1 toujours'
        ],
        correctIndex: 0,
        explanation: 'Un tirage sans remise (petit effectif) ne suit pas B(n, p).'
      }
    ],
    lexicon: [
      { term: 'Épreuve de Bernoulli', definition: 'Expérience aléatoire n’ayant que deux issues possibles : succès (p) ou échec (1 - p).' },
      { term: 'Espérance mathématique', definition: 'Valeur moyenne théorique prise par une variable aléatoire sur un grand nombre de répétitions.' }
    ]
  },
  {
    id: 'tle-maths-12-complexes-algebrique',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'S1-S3, S2-S4',
    title: 'Nombres complexes (1) : forme algébrique et géométrie',
    subtitle: 'Ensemble ℂ, conjugué, module, affixes et équations du second degré',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Effectuer les opérations algébriques dans ℂ (i² = -1) et mettre un quotient sous forme a + ib',
      'Utiliser le conjugué z̄ et le module |z| = √(a² + b²) pour calculer distances et tester réel/imaginaire pur',
      'Résoudre dans ℂ toute équation az² + bz + c = 0 à coefficients réels (même Δ < 0)'
    ],
    memo: [
      'z = a + ib (a, b ∈ ℝ), z̄ = a - ib, z·z̄ = |z|² = a² + b². z ∈ ℝ ⇔ z̄ = z (Im(z) = 0) ; z ∈ iℝ ⇔ z̄ = -z (Re(z) = 0). Si Δ < 0 dans az² + bz + c = 0 (a,b,c ∈ ℝ), deux racines complexes conjuguées : (-b ± i√|Δ|)/(2a).'
    ],
    sections: [
      {
        id: 'sec-tle-maths-12-1',
        title: '1. Forme algébrique, conjugué et module',
        paragraphs: [
          'À tout point M(a, b) du plan complexe on associe son affixe z = a + ib. L’affixe du vecteur AB est z_B - z_A, et la distance AB vaut |z_B - z_A|.'
        ],
        table: {
          headers: ['Propriété', 'Formule'],
          rows: [
            ['Conjugué', 'z₁ + z₂ (bar) = z̄₁ + z̄₂ ; (z₁ z₂)(bar) = z̄₁ z̄₂ ; (z₁/z₂)(bar) = z̄₁/z̄₂'],
            ['Module', '|z₁ z₂| = |z₁||z₂| ; |z₁/z₂| = |z₁|/|z₂| ; |zⁿ| = |z|ⁿ'],
            ['Inégalité triangulaire', '|z₁ + z₂| ≤ |z₁| + |z₂|'],
            ['Quotient', '1 / (a + ib) = (a - ib) / (a² + b²)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-12-1',
        title: 'Exercice 1 : Forme algébrique',
        statement: 'Mettez sous forme algébrique z = (3 + i) / (1 - 2i).',
        solution: 'Multiplions par (1 + 2i) : [(3 + i)(1 + 2i)] / (1² + 2²) = (3 + 6i + i - 2) / 5 = 1/5 + (7/5)i.'
      },
      {
        id: 'ex-tle-maths-12-2',
        title: 'Exercice 2 : Équation dans ℂ',
        statement: 'Résolvez dans ℂ : z² - 4z + 13 = 0.',
        solution: 'Δ = 16 - 52 = -36 = (6i)². Racines : z₁ = (4 - 6i)/2 = 2 - 3i et z₂ = 2 + 3i.'
      },
      {
        id: 'ex-tle-maths-12-3',
        title: 'Exercice 3 : Lieu géométrique',
        statement: 'Déterminez l’ensemble des points M(z) vérifiant |z - 2i| = |z + 1|.',
        solution: 'Soit A(2i) et B(-1). L’égalité signifie AM = BM : c’est la médiatrice du segment [AB].'
      }
    ],
    quiz: [
      {
        question: 'Le module du nombre complexe z = 3 - 4i est :',
        options: ['7', '5', '√7', '25'],
        correctIndex: 1,
        explanation: '|z| = √(3² + (-4)²) = √(9 + 16) = 5.'
      },
      {
        question: 'Quelles sont les solutions dans ℂ de z² + 9 = 0 ?',
        options: ['Pas de solution', '3 et -3', '3i et -3i', '9i et -9i'],
        correctIndex: 2,
        explanation: '(±3i)² = -9.'
      },
      {
        question: 'Un complexe z non nul est imaginaire pur si et seulement si :',
        options: ['z̄ = z', 'z̄ = -z', '|z| = 1', 'Re(z) = 1'],
        correctIndex: 1,
        explanation: 'a - ib = -(a + ib) ⇔ a = 0.'
      },
      {
        question: 'Si A(z_A) et B(z_B), l’affixe du milieu I de [AB] est :',
        options: ['z_B - z_A', '(z_A + z_B)/2', 'z_A · z_B', '|z_A + z_B|'],
        correctIndex: 1,
        explanation: 'Moyenne des affixes.'
      }
    ],
    lexicon: [
      { term: 'Affixe', definition: 'Nombre complexe z = x + iy associé au point M(x, y) ou au vecteur u(x, y).' },
      { term: 'Conjugué', definition: 'Nombre z̄ = a - ib symétrique de z = a + ib par rapport à l’axe réel.' }
    ]
  },
  {
    id: 'tle-maths-13-complexes-exponentielle',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'S1-S3, S2-S4',
    title: 'Nombres complexes (2) : argument et forme exponentielle',
    subtitle: 'Formes trigonométrique et exponentielle, Moivre et Euler',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Passer de la forme algébrique z = a + ib à la forme trigonométrique / exponentielle r e^(iθ)',
      'Utiliser les propriétés de l’argument (produit, quotient, puissance)',
      'Appliquer les formules de Moivre et d’Euler (linéarisation trigonométrique)'
    ],
    memo: [
      'Pour z ≠ 0 : z = r(cos θ + i sin θ) = r e^(iθ) avec r = |z|, cos θ = a/r, sin θ = b/r. arg(z₁z₂) ≡ arg(z₁) + arg(z₂) [2π]. Euler : cos θ = (e^(iθ) + e^(-iθ))/2 ; sin θ = (e^(iθ) - e^(-iθ))/(2i).'
    ],
    sections: [
      {
        id: 'sec-tle-maths-13-1',
        title: '1. Formules de Moivre et d’Euler',
        paragraphs: [
          'La notation exponentielle e^(iθ) = cos θ + i sin θ transforme les produits et puissances en sommes et multiplications d’angles, rendant immédiats les calculs d’angles et la linéarisation.'
        ],
        table: {
          headers: ['Formule', 'Expression'],
          rows: [
            ['Formule de Moivre', '(cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ)  (soit (e^(iθ))ⁿ = e^(inθ))'],
            ['Formules d’Euler', 'cos θ = (e^(iθ) + e^(-iθ))/2  ;  sin θ = (e^(iθ) - e^(-iθ))/(2i)'],
            ['Argument d’un quotient', 'arg(z₁ / z₂) ≡ arg(z₁) - arg(z₂) [2π]'],
            ['Cas particuliers', '1 = e^(i·0) ; -1 = e^(iπ) ; i = e^(iπ/2) ; -i = e^(-iπ/2)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-13-1',
        title: 'Exercice 1 : Forme exponentielle',
        statement: 'Écrivez z = 1 + i√3 sous forme exponentielle puis calculez z⁶.',
        solution: '|z| = √(1 + 3) = 2 ; cos θ = 1/2, sin θ = √3/2 ⇒ θ = π/3. Donc z = 2 e^(iπ/3). z⁶ = 2⁶ e^(i·2π) = 64.'
      },
      {
        id: 'ex-tle-maths-13-2',
        title: 'Exercice 2 : Linéarisation par Euler',
        statement: 'Linéarisez cos³ x à l’aide de la formule d’Euler.',
        solution: 'cos³ x = [(e^(ix) + e^(-ix))/2]³ = (1/8)(e^(3ix) + 3e^(ix) + 3e^(-ix) + e^(-3ix)) = (1/4)cos(3x) + (3/4)cos(x).'
      },
      {
        id: 'ex-tle-maths-13-3',
        title: 'Exercice 3 : Argument d’un quotient',
        statement: 'Calculez un argument de z = (1 + i) / (1 - i√3).',
        solution: 'arg(1+i) = π/4 ; arg(1-i√3) = -π/3 ⇒ arg(z) = π/4 - (-π/3) = 7π/12.'
      }
    ],
    quiz: [
      {
        question: 'La forme exponentielle de z = -2i est :',
        options: ['2 e^(iπ/2)', '2 e^(-iπ/2)', '2 e^(iπ)', '-2 e^(iπ/2)'],
        correctIndex: 1,
        explanation: 'Module r = 2 > 0, argument -π/2.'
      },
      {
        question: 'Selon la formule d’Euler, (e^(iθ) - e^(-iθ)) / (2i) est égal à :',
        options: ['cos θ', 'sin θ', 'i sin θ', 'tan θ'],
        correctIndex: 1,
        explanation: 'C’est l’expression complexe de sin θ.'
      },
      {
        question: 'Que vaut arg(z₁ / z₂) modulo 2π ?',
        options: ['arg(z₁) + arg(z₂)', 'arg(z₁) - arg(z₂)', 'arg(z₁) / arg(z₂)', '-arg(z₁)'],
        correctIndex: 1,
        explanation: 'L’argument fonctionne comme un logarithme sur les produits et quotients.'
      },
      {
        question: 'Que vaut (e^(iπ/4))⁴ ?',
        options: ['1', '-1', 'i', '-i'],
        correctIndex: 1,
        explanation: 'e^(iπ) = cos π + i sin π = -1.'
      }
    ],
    lexicon: [
      { term: 'Argument', definition: 'Mesure θ de l’angle orienté (u, OM) pour un complexe z ≠ 0 d’image M.' },
      { term: 'Formule de Moivre', definition: 'Identité (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ) pour tout n ∈ ℤ.' }
    ]
  },
  {
    id: 'tle-maths-14-complexes-geometrie',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'S1-S3, S2-S4',
    title: 'Nombres complexes, racines n-ièmes et géométrie',
    subtitle: 'Nature d’un triangle, colinéarité/orthogonalité et transformations planes',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Calculer les racines carrées d’un complexe et les racines n-ièmes d’un nombre complexe',
      'Interpréter géométriquement module et argument de (z_C - z_A)/(z_B - z_A)',
      'Reconnaître translation, homothétie, rotation et similitude directe via z’ = az + b'
    ],
    memo: [
      '(AB, AC) ≡ arg((z_C - z_A)/(z_B - z_A)) [2π] et AC/AB = |(z_C - z_A)/(z_B - z_A)|. Transformation z’ = az + b (a ≠ 0) : si a = 1, translation ; si a ∈ ℝ\\{0,1}, homothétie ; si |a| = 1 et a ≠ 1, rotation ; sinon similitude directe.'
    ],
    sections: [
      {
        id: 'sec-tle-maths-14-1',
        title: '1. Géométrie et écriture complexe z’ = az + b',
        paragraphs: [
          'L’étude du rapport Z = (z_C - z_A)/(z_B - z_A) permet de caractériser immédiatement un triangle ABC : Z = ±i ⇒ triangle rectangle isocèle en A ; Z = e^(±iπ/3) ⇒ triangle équilatéral ; Z ∈ ℝ ⇒ points alignés ; Z ∈ iℝ* ⇒ (AB) ⊥ (AC).'
        ],
        table: {
          headers: ['Écriture z’ = az + b (a ≠ 0)', 'Nature géométrique', 'Éléments caractéristiques'],
          rows: [
            ['a = 1', 'Translation de vecteur u(b)', 'Pas de point invariant si b ≠ 0'],
            ['a ∈ ℝ \\ {0, 1}', 'Homothétie de rapport k = a', 'Centre Ω d’affixe ω = b / (1 - a)'],
            ['|a| = 1, a = e^(iθ) ≠ 1', 'Rotation d’angle θ', 'Centre Ω d’affixe ω = b / (1 - a)'],
            ['a = k e^(iθ) (k > 0, k ≠ 1)', 'Similitude directe', 'Centre ω = b/(1 - a), rapport k = |a|, angle θ = arg(a)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-14-1',
        title: 'Exercice 1 : Racines cubiques de l’unité',
        statement: 'Résolvez z³ = 1 dans ℂ.',
        solution: 'z = e^(i·2kπ/3) pour k ∈ {0, 1, 2} : 1, j = -1/2 + i√3/2 et j² = -1/2 - i√3/2.'
      },
      {
        id: 'ex-tle-maths-14-2',
        title: 'Exercice 2 : Nature de transformation',
        statement: 'Identifiez la transformation f : z’ = i z + 1 - i.',
        solution: 'a = i : |a| = 1, arg(a) = π/2 ⇒ rotation d’angle π/2. Centre : ω = (1 - i)/(1 - i) = 1 (point Ω(1, 0)).'
      },
      {
        id: 'ex-tle-maths-14-3',
        title: 'Exercice 3 : Triangle rectangle isocèle',
        statement: 'Si (z_C - z_A)/(z_B - z_A) = i, que dire du triangle ABC ?',
        solution: 'AC/AB = |i| = 1 (donc AC = AB) et (AB, AC) = π/2 : ABC est rectangle isocèle en A (sens direct).'
      }
    ],
    quiz: [
      {
        question: 'Si (z_C - z_A)/(z_B - z_A) est un réel non nul, alors les points A, B et C sont :',
        options: ['Sommets d’un triangle équilatéral', 'Alignés', 'Sur un même cercle de centre O', 'Formant un angle droit'],
        correctIndex: 1,
        explanation: 'Argument égal à 0 ou π modulo 2π ⇒ vecteurs AB et AC colinéaires.'
      },
      {
        question: 'La transformation complexe z’ = 2z - 3 est :',
        options: [
          'Une translation',
          'Une homothétie de rapport 2 et de centre ω = 3',
          'Une rotation d’angle π/2',
          'Une symétrie orthogonale'
        ],
        correctIndex: 1,
        explanation: 'a = 2 ∈ ℝ \\ {1} et ω = -3/(1 - 2) = 3.'
      },
      {
        question: 'Combien de racines n-ièmes distinctes possède tout nombre complexe non nul ?',
        options: ['1', '2', 'n', 'Une infinité'],
        correctIndex: 2,
        explanation: 'Elles forment un polygone régulier à n côtés.'
      },
      {
        question: 'Si j = e^(i2π/3), que vaut 1 + j + j² ?',
        options: ['1', '3', '0', '-1'],
        correctIndex: 2,
        explanation: 'Somme des racines cubiques de l’unité = (1 - j³)/(1 - j) = 0.'
      }
    ],
    lexicon: [
      { term: 'Racine n-ième', definition: 'Tout complexe z vérifiant zⁿ = Z pour un complexe Z donné.' },
      { term: 'Similitude directe', definition: 'Transformation conservant les angles orientés et multipliant les distances par un rapport k > 0 (z’ = az + b).' }
    ]
  },
  {
    id: 'tle-maths-15-arithmetique-congruences',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'S1-S3',
    title: 'Arithmétique (1) : divisibilité et congruences',
    subtitle: 'Division euclidienne dans ℤ, congruence modulo n et critères',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Effectuer la division euclidienne de a par b > 0 dans ℤ (0 ≤ r < b)',
      'Maîtriser les propriétés de la congruence modulo n (addition, multiplication, puissance)',
      'Résoudre des équations de congruence et déterminer des restes de grandes puissances'
    ],
    memo: [
      'a ≡ b [n] ⇔ n divise (a - b) ⇔ a et b ont le même reste dans la division par n. La congruence est compatible avec l’addition, la multiplication et l’élévation à une puissance entière k ≥ 1 (jamais la division sans précaution !).'
    ],
    sections: [
      {
        id: 'sec-tle-maths-15-1',
        title: '1. Division euclidienne et congruences',
        paragraphs: [
          'Pour tout a ∈ ℤ et b ∈ ℕ*, il existe un unique couple (q, r) ∈ ℤ × ℕ tel que a = bq + r et 0 ≤ r < b. La congruence modulo n permet de remplacer un grand entier par son reste (ou par un petit entier négatif comme -1) avant d’élever à une puissance.'
        ],
        table: {
          headers: ['Propriété', 'Énoncé'],
          rows: [
            ['Compatibilité + et ×', 'Si a ≡ b [n] et c ≡ d [n], alors a + c ≡ b + d [n] et ac ≡ bd [n]'],
            ['Puissances', 'Si a ≡ b [n], alors ∀k ∈ ℕ*, aᵏ ≡ bᵏ [n]'],
            ['Reste par 10 / 9 / 3', '10 ≡ 1 [9] ⇒ critère de divisibilité par 3 et 9 ; 10 ≡ -1 [11]']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-15-1',
        title: 'Exercice 1 : Grande puissance',
        statement: 'Quel est le reste de la division euclidienne de 2²⁰²⁶ par 7 ?',
        solution: '2³ = 8 ≡ 1 [7]. Or 2026 = 3 × 675 + 1. Donc 2²⁰²⁶ = (2³)⁶⁷⁵ × 2¹ ≡ 1⁶⁷⁵ × 2 ≡ 2 [7]. Reste = 2.'
      },
      {
        id: 'ex-tle-maths-15-2',
        title: 'Exercice 2 : Division dans ℤ négatif',
        statement: 'Effectuez la division euclidienne de -25 par 4.',
        solution: '-25 = 4 × (-7) + 3 (le reste r doit vérifier 0 ≤ r < 4, donc r = 3 et q = -7).'
      },
      {
        id: 'ex-tle-maths-15-3',
        title: 'Exercice 3 : Équation modulo 5',
        statement: 'Résolvez dans ℤ : 3x ≡ 2 [5].',
        solution: 'Multiplions par 2 (car 2×3 = 6 ≡ 1 [5]) : x ≡ 4 [5], soit x = 5k + 4 (k ∈ ℤ).'
      }
    ],
    quiz: [
      {
        question: 'Quel est le reste de la division euclidienne de -17 par 5 ?',
        options: ['-2', '2', '3', '4'],
        correctIndex: 2,
        explanation: '-17 = 5 × (-4) + 3 avec 0 ≤ 3 < 5.'
      },
      {
        question: 'Sachant que 3² ≡ 2 [7], que vaut 3⁴ modulo 7 ?',
        options: ['1', '4', '2', '6'],
        correctIndex: 1,
        explanation: '3⁴ = (3²)² ≡ 2² = 4 [7].'
      },
      {
        question: 'Si a ≡ 1 [n], alors pour tout entier k ≥ 1, aᵏ est congru modulo n à :',
        options: ['k', '1', '0', 'n - 1'],
        correctIndex: 1,
        explanation: '1ᵏ = 1.'
      },
      {
        question: 'Le chiffre des unités de 7⁴ⁿ⁺¹ (n ∈ ℕ) est toujours :',
        options: ['1', '3', '7', '9'],
        correctIndex: 2,
        explanation: '7⁴ = 2401 ≡ 1 [10], donc 7⁴ⁿ⁺¹ ≡ 7 [10].'
      }
    ],
    lexicon: [
      { term: 'Congruence modulo n', definition: 'Relation a ≡ b [n] signifiant que n divise la différence a - b.' },
      { term: 'Division euclidienne', definition: 'Écriture unique a = bq + r avec 0 ≤ r < |b|.' }
    ]
  },
  {
    id: 'tle-maths-16-arithmetique-bezout-gauss',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'S1-S3',
    title: 'Arithmétique (2) : PGCD, Bézout, Gauss et nombres premiers',
    subtitle: 'Algorithme d’Euclide, équations diophantiennes ax + by = c et PPCM',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Calculer le PGCD par l’algorithme d’Euclide et utiliser PGCD(a, b) × PPCM(a, b) = |ab|',
      'Appliquer les théorèmes de Bézout et de Gauss pour résoudre ax + by = c dans ℤ²',
      'Utiliser la décomposition en facteurs premiers et le petit théorème de Fermat'
    ],
    memo: [
      'Bézout : a et b premiers entre eux ⇔ ∃(u, v) ∈ ℤ² tel que au + bv = 1. Gauss : si a | bc et PGCD(a, b) = 1, alors a | c. Équation ax + by = c admet des solutions ⇔ PGCD(a, b) divise c.'
    ],
    sections: [
      {
        id: 'sec-tle-maths-16-1',
        title: '1. Bézout, Gauss et équations diophantiennes',
        paragraphs: [
          'Pour résoudre ax + by = c dans ℤ² : 1) Simplifier par d = PGCD(a, b) (sinon pas de solution si d ∤ c). 2) Trouver une solution particulière (x₀, y₀) (évidente ou par remontée d’Euclide). 3) Écrire a(x - x₀) = -b(y - y₀) et appliquer le théorème de Gauss.'
        ],
        table: {
          headers: ['Théorème', 'Énoncé exact'],
          rows: [
            ['Bézout', 'PGCD(a, b) = 1 ⇔ ∃(u, v) ∈ ℤ², au + bv = 1'],
            ['Gauss', 'Si a divise bc et PGCD(a, b) = 1, alors a divise c'],
            ['PGCD et PPCM', 'PGCD(a, b) × PPCM(a, b) = |a · b|'],
            ['Petit théorème de Fermat', 'Si p premier ne divise pas a, alors a^(p-1) ≡ 1 [p]']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-16-1',
        title: 'Exercice 1 : Algorithme d’Euclide',
        statement: 'Calculez PGCD(84, 30) et trouvez un couple (u, v) tel que 84u + 30v = 6.',
        solution: '84 = 2×30 + 24 ; 30 = 1×24 + 6 ; 24 = 4×6 + 0 ⇒ PGCD = 6. Remontée : 6 = 30 - 24 = 30 - (84 - 2×30) = 3×30 - 1×84 ⇒ u = -1, v = 3.'
      },
      {
        id: 'ex-tle-maths-16-2',
        title: 'Exercice 2 : Équation diophantienne',
        statement: 'Résolvez dans ℤ² : 5x - 3y = 1.',
        solution: 'Solution particulière évidente : (2, 3) car 10 - 9 = 1. 5(x - 2) = 3(y - 3). Comme PGCD(5, 3) = 1, par Gauss : x - 2 = 3k ⇒ x = 3k + 2 et y = 5k + 3 (k ∈ ℤ).'
      },
      {
        id: 'ex-tle-maths-16-3',
        title: 'Exercice 3 : Fermat',
        statement: 'Quel est le reste de 3¹⁰⁰ modulo 11 ?',
        solution: '11 est premier et 11 ∤ 3, donc par Fermat 3¹⁰ ≡ 1 [11]. D’où 3¹⁰⁰ = (3¹⁰)¹⁰ ≡ 1 [11].'
      }
    ],
    quiz: [
      {
        question: 'L’équation 6x + 9y = 14 dans ℤ² possède :',
        options: [
          'Une solution unique',
          'Une infinité de solutions',
          'Aucune solution car PGCD(6, 9) = 3 ne divise pas 14',
          'Exactement deux solutions'
        ],
        correctIndex: 2,
        explanation: '6x + 9y est toujours un multiple de 3, donc jamais égal à 14.'
      },
      {
        question: 'Si PGCD(a, b) = 6 et a·b = 180, alors PPCM(a, b) vaut :',
        options: ['1 080', '30', '18', '60'],
        correctIndex: 1,
        explanation: 'PPCM = 180 / 6 = 30.'
      },
      {
        question: 'Selon le théorème de Gauss, si 7 divise 5n, alors :',
        options: ['7 divise 5', '7 divise n car PGCD(7, 5) = 1', 'n = 5', 'n = 7'],
        correctIndex: 1,
        explanation: '7 et 5 étant premiers entre eux, 7 divise obligatoirement n.'
      },
      {
        question: 'Si p est un nombre premier et p ne divise pas a, alors a^(p-1) ≡ ___ [p] :',
        options: ['0', '1', 'p - 1', 'a'],
        correctIndex: 1,
        explanation: 'C’est le petit théorème de Fermat.'
      }
    ],
    lexicon: [
      { term: 'Nombres premiers entre eux', definition: 'Deux entiers dont le seul diviseur positif commun est 1 (PGCD = 1).' },
      { term: 'Équation diophantienne', definition: 'Équation polynomiale dont on cherche uniquement les solutions entières.' }
    ]
  },
  {
    id: 'tle-maths-17-espace-vectoriel',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'S1-S3',
    title: 'Calculs barycentriques et géométrie dans l’espace',
    subtitle: 'Représentation paramétrique, produit vectoriel, distances et volumes',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Écrire la représentation paramétrique d’une droite et l’équation cartésienne d’un plan',
      'Calculer le produit vectoriel u ∧ v (vecteur orthogonal, aire d’un triangle, volume d’un tétraèdre)',
      'Calculer la distance d’un point à un plan et étudier intersections droite/plan ou plan/plan'
    ],
    memo: [
      'Produit vectoriel u ∧ v : orthogonal à u et v, de norme ||u|| ||v|| sin(u, v) = aire du parallélogramme. En base orthonormée directe, (u ∧ v) a pour coordonnées (yz’ - zy’, zx’ - xz’, xy’ - yx’). Distance point-plan : d(M₀, P) = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²).'
    ],
    sections: [
      {
        id: 'sec-tle-maths-17-1',
        title: '1. Produit vectoriel et géométrie analytique',
        paragraphs: [
          'Le produit vectoriel u ∧ v est nul si et seulement si u et v sont colinéaires. Il fournit immédiatement un vecteur normal à un plan (ABC) : n = AB ∧ AC, ainsi que l’aire du triangle ABC = (1/2) ||AB ∧ AC|| et le volume du tétraèdre ABCD = (1/6) |(AB ∧ AC) · AD|.'
        ],
        table: {
          headers: ['Grandeur / Objet', 'Formule dans l’espace (ROND)'],
          rows: [
            ['Droite passant par A, directeur u(α,β,γ)', 'x = x_A + αt ; y = y_A + βt ; z = z_A + γt  (t ∈ ℝ)'],
            ['Aire du triangle ABC', '(1/2) ||AB ∧ AC||'],
            ['Volume tétraèdre ABCD', '(1/6) |(AB ∧ AC) · AD|'],
            ['Distance point A à droite (D)(B, u)', '||AB ∧ u|| / ||u||']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-17-1',
        title: 'Exercice 1 : Produit vectoriel et équation de plan',
        statement: 'Soient A(1, 0, 0), B(0, 2, 0) et C(0, 0, 3). Calculez AB ∧ AC et l’équation du plan (ABC).',
        solution: 'AB(-1, 2, 0), AC(-1, 0, 3). AB ∧ AC = (6, 3, 2). Plan : 6(x - 1) + 3y + 2z = 0 ⇒ 6x + 3y + 2z - 6 = 0.'
      },
      {
        id: 'ex-tle-maths-17-2',
        title: 'Exercice 2 : Distance d’un point à un plan',
        statement: 'Calculez la distance de l’origine O(0, 0, 0) au plan (P) : 2x - 2y + z - 9 = 0.',
        solution: 'd(O, P) = |-9| / √(4 + 4 + 1) = 9 / 3 = 3.'
      },
      {
        id: 'ex-tle-maths-17-3',
        title: 'Exercice 3 : Volume du tétraèdre',
        statement: 'Calculez le volume du tétraèdre OABC avec A(1,0,0), B(0,2,0), C(0,0,3).',
        solution: '|(OA ∧ OB) · OC| / 6 = |(0, 0, 2) · (0, 0, 3)| / 6 = 6/6 = 1.'
      }
    ],
    quiz: [
      {
        question: 'Le produit vectoriel u ∧ v est égal au vecteur nul si et seulement si :',
        options: ['u et v sont orthogonaux', 'u et v sont colinéaires', '||u|| = ||v||', 'u · v = 1'],
        correctIndex: 1,
        explanation: 'sin(u, v) = 0 ⇔ u et v colinéaires.'
      },
      {
        question: 'L’aire d’un triangle ABC dans l’espace est égale à :',
        options: ['||AB ∧ AC||', '(1/2) ||AB ∧ AC||', 'AB · AC', '(1/6) ||AB ∧ AC||'],
        correctIndex: 1,
        explanation: 'Moitié de l’aire du parallélogramme construit sur AB et AC.'
      },
      {
        question: 'La distance du point M(1, 2, 2) au plan x + 2y - 2z + 5 = 0 vaut :',
        options: ['2', '6/3 = 2', '10/3', '5/3'],
        correctIndex: 1,
        explanation: '|1 + 4 - 4 + 5| / √(1 + 4 + 4) = 6 / 3 = 2.'
      },
      {
        question: 'En base orthonormée directe (i, j, k), que vaut j ∧ i ?',
        options: ['k', '-k', '0', 'i'],
        correctIndex: 1,
        explanation: 'Le produit vectoriel est antisymétrique : v ∧ u = -(u ∧ v).'
      }
    ],
    lexicon: [
      { term: 'Produit vectoriel', definition: 'Opération associant à deux vecteurs de l’espace un vecteur orthogonal au plan qu’ils engendrent.' },
      { term: 'Produit mixte', definition: 'Nombre (u ∧ v) · w dont la valeur absolue donne le volume du parallélépipède construit sur u, v, w.' }
    ]
  },
  {
    id: 'tle-maths-18-isometries-similitudes',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'S1-S3',
    title: 'Géométrie plane : isométries et similitudes',
    subtitle: 'Déplacements, antidéplacements, composition et similitudes indirectes',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Classer les isométries du plan (déplacements : translation, rotation ; antidéplacements : réflexion, symétrie glissée)',
      'Décomposer une rotation en deux réflexions (et réciproquement)',
      'Reconnaître une similitude directe (z’ = az + b) ou indirecte (z’ = a z̄ + b)'
    ],
    memo: [
      'Une isométrie conserve les distances. Déplacements (conservent les angles orientés) : translations et rotations ; antidéplacements (renversent les angles) : réflexions et symétries glissées. Similitude indirecte : z’ = a z̄ + b (a ≠ 0).'
    ],
    sections: [
      {
        id: 'sec-tle-maths-18-1',
        title: '1. Classification des isométries et similitudes',
        paragraphs: [
          'Toute isométrie plane se décompose en au plus 3 réflexions : 1 réflexion = réflexion ; 2 réflexions = translation (axes parallèles) ou rotation d’angle 2α (axes sécants d’angle α) ; 3 réflexions = symétrie glissée.'
        ],
        table: {
          headers: ['Type', 'Points invariants', 'Écriture complexe (directe / indirecte)'],
          rows: [
            ['Translation (u ≠ 0)', 'Aucun', 'z’ = z + b'],
            ['Rotation (angle θ ≠ 0)', '1 point (centre Ω)', 'z’ = e^(iθ) z + b'],
            ['Réflexion d’axe (D)', 'Toute la droite (D)', 'z’ = e^(iφ) z̄ + b (avec condition)'],
            ['Similitude directe (k ≠ 1)', '1 point (centre Ω)', 'z’ = a z + b  (rapport |a|, angle arg a)'],
            ['Similitude indirecte (k ≠ 1)', '1 point (centre Ω)', 'z’ = a z̄ + b  (rapport |a|)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-18-1',
        title: 'Exercice 1 : Composition de deux réflexions',
        statement: 'Que donne la composée s_{D₂} ∘ s_{D₁} de deux réflexions d’axes sécants en O faisant l’angle (D₁, D₂) = π/6 ?',
        solution: 'Une rotation de centre O et d’angle 2 × (π/6) = π/3.'
      },
      {
        id: 'ex-tle-maths-18-2',
        title: 'Exercice 2 : Similitude indirecte',
        statement: 'Identifiez la nature et le rapport de f : z’ = 2i z̄ + 1.',
        solution: 'Forme z’ = a z̄ + b avec |a| = |2i| = 2 ≠ 1 : similitude indirecte de rapport 2.'
      },
      {
        id: 'ex-tle-maths-18-3',
        title: 'Exercice 3 : Théorème fondamental',
        statement: 'Combien de similitudes directes envoient un segment [AB] (A ≠ B) sur un segment [CD] (C ≠ D) ?',
        solution: 'Une et une seule : rapport k = CD/AB et angle θ = (AB, CD).'
      }
    ],
    quiz: [
      {
        question: 'La composée de deux réflexions d’axes parallèles distants de d est :',
        options: [
          'Une rotation',
          'Une translation de vecteur orthogonal aux axes et de norme 2d',
          'Une homothétie',
          'Une symétrie glissée'
        ],
        correctIndex: 1,
        explanation: 'Deux axes parallèles donnent une translation de vecteur 2·H₁H₂.'
      },
      {
        question: 'Une transformation d’écriture complexe z’ = 3 e^(iπ/3) z̄ + 2 est :',
        options: [
          'Une similitude directe',
          'Une similitude indirecte de rapport 3',
          'Une translation',
          'Une rotation'
        ],
        correctIndex: 1,
        explanation: 'La présence de z̄ caractérise une similitude indirecte.'
      },
      {
        question: 'Toute isométrie du plan ayant exactement une droite de points invariants est :',
        options: ['Une translation', 'Une réflexion (symétrie axiale)', 'Une rotation', 'Une similitude de rapport 2'],
        correctIndex: 1,
        explanation: 'L’axe de la réflexion est invariant point par point.'
      },
      {
        question: 'Quel invariant distingue un déplacement d’un antidéplacement ?',
        options: [
          'Les déplacements conservent les angles orientés, les antidéplacements les inversent',
          'Les déplacements changent les longueurs',
          'Les antidéplacements sont tous des translations',
          'Aucune différence'
        ],
        correctIndex: 0,
        explanation: 'Tous deux sont des isométries (conservent les longueurs).'
      }
    ],
    lexicon: [
      { term: 'Isométrie', definition: 'Transformation géométrique qui conserve les longueurs.' },
      { term: 'Antidéplacement', definition: 'Isométrie qui inverse l’orientation des angles (réflexion ou symétrie glissée).' }
    ]
  },
  {
    id: 'tle-maths-19-courbes-parametrees',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'S1-S3',
    title: 'Courbes paramétrées dans le plan',
    subtitle: 'Domaine, symétries, vecteur dérivé, tangentes et points stationnaires',
    duration: '40 min',
    difficulty: 'Difficile',
    objectives: [
      'Réduire l’intervalle d’étude d’une courbe paramétrée M(t) = (x(t), y(t)) par périodicité et symétries',
      'Étudier conjointement x’(t) et y’(t) et tracer le tableau de variations double',
      'Déterminer les tangentes (verticale, horizontale, oblique) et les points stationnaires'
    ],
    memo: [
      'Vecteur vitesse : V(t) = (x’(t), y’(t)). Si V(t₀) ≠ 0, il dirige la tangente en M(t₀) : horizontale si y’(t₀) = 0 et x’(t₀) ≠ 0 ; verticale si x’(t₀) = 0 et y’(t₀) ≠ 0. Si V(t₀) = 0, le point est stationnaire (rebroussement ou inflexion).'
    ],
    sections: [
      {
        id: 'sec-tle-maths-19-1',
        title: '1. Symétries et étude locale des tangentes',
        paragraphs: [
          'Si x(-t) = x(t) et y(-t) = -y(t), la courbe est symétrique par rapport à (Ox) ; si x(-t) = -x(t) et y(-t) = y(t), symétrie par rapport à (Oy) ; si les deux changent de signe, symétrie centrale par rapport à O.'
        ],
        table: {
          headers: ['Condition en t₀', 'Tangente à la courbe en M(t₀)'],
          rows: [
            ['x’(t₀) ≠ 0 et y’(t₀) = 0', 'Tangente horizontale'],
            ['x’(t₀) = 0 et y’(t₀) ≠ 0', 'Tangente verticale'],
            ['x’(t₀) ≠ 0 et y’(t₀) ≠ 0', 'Tangente de pente y’(t₀) / x’(t₀)'],
            ['x’(t₀) = 0 et y’(t₀) = 0', 'Point stationnaire : étudier lim [y(t)-y(t₀)] / [x(t)-x(t₀)]']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-19-1',
        title: 'Exercice 1 : Symétrie',
        statement: 'Soit x(t) = cos(t) et y(t) = sin(2t) pour t ∈ ℝ. Réduisez l’intervalle d’étude.',
        solution: '2π-périodique ⇒ [-π ; π]. En t ↦ -t : x(-t) = x(t), y(-t) = -y(t) (symétrie / Ox) ⇒ [0 ; π]. En t ↦ π - t : x(π-t) = -x(t), y(π-t) = -y(t) (symétrie / O) ⇒ on étudie sur [0 ; π/2].'
      },
      {
        id: 'ex-tle-maths-19-2',
        title: 'Exercice 2 : Tangente verticale / horizontale',
        statement: 'Pour x(t) = t² - 1, y(t) = t³ - 3t, trouvez les points à tangente verticale et horizontale.',
        solution: 'x’(t) = 2t = 0 en t = 0 (y’(0) = -3 ≠ 0 ⇒ tangente verticale en (-1, 0)). y’(t) = 3(t² - 1) = 0 en t = ±1 (x’(±1) = ±2 ≠ 0 ⇒ tangentes horizontales en (0, -2) et (0, 2)).'
      },
      {
        id: 'ex-tle-maths-19-3',
        title: 'Exercice 3 : Point stationnaire',
        statement: 'Étudiez la tangente en t = 0 pour x(t) = t², y(t) = t³.',
        solution: 'x’(0) = y’(0) = 0 (stationnaire). [y(t) - 0]/[x(t) - 0] = t³/t² = t → 0 ⇒ tangente horizontale (point de rebroussement de 1re espèce).'
      }
    ],
    quiz: [
      {
        question: 'Si x’(t₀) = 0 et y’(t₀) = 4, la tangente au point M(t₀) est :',
        options: ['Horizontale', 'Verticale', 'De pente 4', 'Inexistante'],
        correctIndex: 1,
        explanation: 'Le vecteur directeur V(0, 4) est vertical.'
      },
      {
        question: 'Si x(-t) = -x(t) et y(-t) = y(t), la courbe est symétrique par rapport à :',
        options: ['L’axe (Ox)', 'L’axe (Oy)', 'L’origine O', 'La droite y = x'],
        correctIndex: 1,
        explanation: 'M(-t) = (-x, y) est le symétrique de M(t) = (x, y) par rapport à (Oy).'
      },
      {
        question: 'Un point M(t₀) où x’(t₀) = y’(t₀) = 0 est appelé :',
        options: ['Un point ordinaire', 'Un point stationnaire (ou singulier)', 'Un foyer', 'Une asymptote'],
        correctIndex: 1,
        explanation: 'Le vecteur vitesse s’annule en ce point.'
      },
      {
        question: 'Si x’(t₀) = 2 et y’(t₀) = 6, le coefficient directeur de la tangente en M(t₀) vaut :',
        options: ['1/3', '3', '12', '4'],
        correctIndex: 1,
        explanation: 'Pente = y’(t₀) / x’(t₀) = 6 / 2 = 3.'
      }
    ],
    lexicon: [
      { term: 'Point stationnaire', definition: 'Point d’une courbe paramétrée où les deux dérivées x’(t₀) et y’(t₀) s’annulent simultanément.' },
      { term: 'Point de rebroussement', definition: 'Point singulier où la courbe change brusquement de sens en formant une pointe.' }
    ]
  },
  {
    id: 'tle-maths-20-coniques',
    classId: 'terminale',
    subjectId: 'mathematiques',
    series: 'S1-S3',
    title: 'Les coniques : parabole, ellipse et hyperbole',
    subtitle: 'Définition par foyer et directrice, équations réduites et excentricité',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Définir une conique par foyer F, directrice (D) et excentricité e (MF = e · MH)',
      'Reconnaître et utiliser les équations réduites de la parabole, de l’ellipse et de l’hyperbole',
      'Déterminer sommets, foyers, asymptotes et tangentes'
    ],
    memo: [
      'Excentricité e = MF / d(M, D) : e = 1 ⇒ Parabole ; 0 < e < 1 ⇒ Ellipse ; e > 1 ⇒ Hyperbole. Ellipse x²/a² + y²/b² = 1 (a > b) : c² = a² - b², e = c/a. Hyperbole x²/a² - y²/b² = 1 : c² = a² + b², asymptotes y = ±(b/a)x.'
    ],
    sections: [
      {
        id: 'sec-tle-maths-20-1',
        title: '1. Équations réduites et éléments caractéristiques',
        paragraphs: [
          'En choisissant un repère orthonormé adapté au centre (ou au sommet pour la parabole), toute conique possède une équation réduite simple.'
        ],
        table: {
          headers: ['Conique', 'Excentricité e', 'Équation réduite (axe focal Ox)', 'Relations clés'],
          rows: [
            ['Parabole', 'e = 1', 'y² = 2px  (p > 0)', 'Sommet O(0,0), foyer F(p/2, 0), directrice x = -p/2'],
            ['Ellipse (a > b)', 'e = c/a < 1', 'x²/a² + y²/b² = 1', 'c = √(a² - b²), foyers (±c, 0), MF + MF’ = 2a'],
            ['Hyperbole', 'e = c/a > 1', 'x²/a² - y²/b² = 1', 'c = √(a² + b²), asymptotes y = ±(b/a)x, |MF - MF’| = 2a']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-maths-20-1',
        title: 'Exercice 1 : Ellipse',
        statement: 'Soit l’ellipse x²/25 + y²/9 = 1. Calculez a, b, c, les foyers et l’excentricité e.',
        solution: 'a = 5, b = 3 ⇒ c = √(25 - 9) = 4. Foyers F(4, 0) et F’(-4, 0). Excentricité e = c/a = 4/5 = 0,8 < 1.'
      },
      {
        id: 'ex-tle-maths-20-2',
        title: 'Exercice 2 : Hyperbole',
        statement: 'Donnez les foyers et les asymptotes de l’hyperbole x²/16 - y²/9 = 1.',
        solution: 'a = 4, b = 3 ⇒ c = √(16 + 9) = 5. Foyers (±5, 0) ; asymptotes y = ±(3/4)x.'
      },
      {
        id: 'ex-tle-maths-20-3',
        title: 'Exercice 3 : Parabole',
        statement: 'Déterminez le foyer et la directrice de la parabole y² = 8x.',
        solution: '2p = 8 ⇒ p = 4. Foyer F(p/2, 0) = (2, 0) et directrice x = -2.'
      }
    ],
    quiz: [
      {
        question: 'Pour une conique de foyer F et directrice (D) définie par MF = e · d(M, D), si e > 1 il s’agit :',
        options: ['D’une ellipse', 'D’une parabole', 'D’une hyperbole', 'D’un cercle'],
        correctIndex: 2,
        explanation: 'e < 1 : ellipse ; e = 1 : parabole ; e > 1 : hyperbole.'
      },
      {
        question: 'Pour l’ellipse x²/a² + y²/b² = 1 avec a > b, la demi-distance focale c vérifie :',
        options: ['c² = a² + b²', 'c² = a² - b²', 'c² = b² - a²', 'c = a + b'],
        correctIndex: 1,
        explanation: 'Dans l’ellipse, les foyers sont à l’intérieur : c < a.'
      },
      {
        question: 'Les asymptotes de l’hyperbole x²/4 - y²/9 = 1 ont pour équations :',
        options: ['y = ±(2/3)x', 'y = ±(3/2)x', 'y = ±(4/9)x', 'y = ±x'],
        correctIndex: 1,
        explanation: 'a = 2, b = 3 ⇒ y = ±(b/a)x = ±(3/2)x.'
      },
      {
        question: 'Le foyer de la parabole d’équation y² = 12x a pour coordonnées :',
        options: ['(12, 0)', '(6, 0)', '(3, 0)', '(0, 3)'],
        correctIndex: 2,
        explanation: '2p = 12 ⇒ p = 6 ⇒ F(p/2, 0) = (3, 0).'
      }
    ],
    lexicon: [
      { term: 'Excentricité (e)', definition: 'Rapport constant MF / d(M, D) caractérisant la forme d’une conique.' },
      { term: 'Directrice', definition: 'Droite fixe associée au foyer dans la définition monofocale d’une conique.' }
    ]
  }
];
