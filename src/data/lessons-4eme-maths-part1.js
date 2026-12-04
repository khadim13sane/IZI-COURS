export const LESSONS_4EME_MATHS_PART1 = [
  {
    id: '4eme-maths-01-nombres-rationnels',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 1 : Nombres rationnels',
    title: 'Nombres rationnels',
    description: 'Ensemble Q des rationnels, opérations (+, -, ×, ÷), inverse d’un rationnel non nul, puissances à exposant entier relatif et approximations décimales.',
    duration: '14 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Rationnels', 'Inverse', 'Division de fractions', 'Puissances'],
    objectives: [
      'Définir un nombre rationnel a/b (a ∈ Z, b ∈ Z*) et simplifier les écritures.',
      'Additionner, soustraire, multiplier et diviser des nombres rationnels.',
      'Calculer les puissances d’exposant négatif (a^(-n) = 1 / a^n) et donner un encadrement décimal.'
    ],
    prerequisites: ['Opérations sur les fractions positives et les nombres relatifs (5ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. L’ensemble Q des nombres rationnels',
        paragraphs: [
          'Un nombre rationnel est un nombre qui peut s’écrire sous la forme d’un quotient a/b où a est un entier relatif et b un entier relatif non nul. Tout entier et tout décimal relatif est un rationnel (ex. : -0,25 = -1/4 ; 3 = 3/1).',
          'Règle des signes : (-a)/(-b) = a/b et (-a)/b = a/(-b) = -(a/b).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Opérations et inverse d’un rationnel',
        paragraphs: [
          'Deux rationnels non nuls sont inverses si leur produit vaut 1. L’inverse de a/b (a ≠ 0, b ≠ 0) est b/a.',
          'Diviser par un rationnel non nul revient à multiplier par son inverse : (a/b) ÷ (c/d) = (a/b) × (d/c).'
        ],
        formula: '(a/b) ÷ (c/d) = (a/b) × (d/c)   |   a^(-n) = 1 / a^n',
        callouts: [
          {
            type: 'attention',
            title: 'Ne pas confondre opposé et inverse',
            body: 'L’opposé de -3/4 est +3/4 (somme = 0). L’inverse de -3/4 est -4/3 (produit = 1).'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Puissances à exposant négatif et notation scientifique',
        paragraphs: [
          'Pour tout rationnel non nul a et tout entier n > 0 : a^(-n) = 1 / a^n. En particulier, 10^(-3) = 0,001.',
          'On écrit les grands ou très petits nombres en notation scientifique : a × 10^p avec 1 ≤ a < 10 et p ∈ Z (ex. : 0,0045 = 4,5 × 10^(-3)).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel est l’inverse de -2/5 ?', options: ['2/5', '-5/2', '5/2', '-2/5'], correctIndex: 1, explanation: '(-2/5) × (-5/2) = 1 : l’inverse garde le même signe.' },
      { id: 'q2', question: 'Combien vaut (-3/4) ÷ (9/8) ?', options: ['-2/3', '-27/32', '2/3', '-3/2'], correctIndex: 0, explanation: '(-3/4) × (8/9) = -24/36 = -2/3.' },
      { id: 'q3', question: 'Que vaut 2^(-3) ?', options: ['-6', '-8', '1/8', '1/6'], correctIndex: 2, explanation: '2^(-3) = 1 / 2^3 = 1/8 = 0,125.' },
      { id: 'q4', question: 'Quelle est l’écriture scientifique de 0,00072 ?', options: ['72 × 10^(-5)', '7,2 × 10^(-4)', '0,72 × 10^(-3)', '7,2 × 10^4'], correctIndex: 1, explanation: 'Le nombre devant 10^p doit être compris entre 1 et 10 exclu : 7,2 × 10^(-4).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Quotient de rationnels', statement: 'Calculer et simplifier : A = (-5/6) ÷ (10/9) ; B = (1/2 - 1/3) ÷ (1/4).', solution: 'A = (-5/6) × (9/10) = -45/60 = -3/4.\nB = (3/6 - 2/6) ÷ (1/4) = (1/6) × 4 = 4/6 = 2/3.' },
      { id: 'ex2', title: 'Exercice 2 : Puissances négatives', statement: 'Calculer : 5^(-2) ; (-3)^(-2) ; 10^4 × 10^(-7).', solution: '5^(-2) = 1/25 = 0,04 ; (-3)^(-2) = 1/9 ; 10^(4-7) = 10^(-3) = 0,001.' },
      { id: 'ex3', title: 'Exercice 3 : Notation scientifique', statement: 'Écrire en notation scientifique : 340 000 et 0,0051.', solution: '340 000 = 3,4 × 10^5 ; 0,0051 = 5,1 × 10^(-3).' }
    ],
    memo: ['Diviser par c/d = multiplier par d/c.', 'a^(-n) = 1 / a^n.', 'Notation scientifique : a × 10^p avec 1 ≤ a < 10.'],
    lexicon: [
      { term: 'Inverse', def: 'Le nombre inverse de x (non nul) est 1/x ; leur produit vaut 1.' },
      { term: 'Notation scientifique', def: 'Écriture d’un nombre sous la forme a × 10^p avec 1 ≤ |a| < 10.' }
    ]
  },
  {
    id: '4eme-maths-02-calcul-algebrique',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 2 : Calcul algébrique',
    title: 'Calcul algébrique',
    description: 'Expressions littérales, réduction, suppression de parenthèses, développement (simple et double distributivité), identités remarquables et factorisation.',
    duration: '12 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Calcul littéral', 'Développement', 'Factorisation', 'Identités remarquables'],
    objectives: [
      'Réduire une expression algébrique en regroupant les termes semblables.',
      'Développer avec k(a + b) et (a + b)(c + d), et utiliser les trois identités remarquables.',
      'Factoriser une expression par un facteur commun ou à l’aide d’une identité remarquable.'
    ],
    prerequisites: ['Règles de calcul sur les nombres relatifs et distributivité simple (5ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Développer et réduire',
        paragraphs: [
          'Développer consiste à transformer un produit en une somme ou une différence : k(a + b) = ka + kb ; (a + b)(c + d) = ac + ad + bc + bd.',
          'Réduire consiste à regrouper les termes de même nature (les x² ensemble, les x ensemble, les constantes ensemble).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Les trois identités remarquables',
        formula: '(a + b)² = a² + 2ab + b²  |  (a - b)² = a² - 2ab + b²  |  (a + b)(a - b) = a² - b²',
        paragraphs: [
          'Ces trois formules permettent de développer plus vite dans un sens, et de factoriser dans l’autre sens.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Ne pas oublier le double produit 2ab !',
            body: '(x + 3)² ne vaut pas x² + 9, mais x² + 2×x×3 + 3² = x² + 6x + 9 !'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Factoriser une expression',
        paragraphs: [
          'Factoriser, c’est transformer une somme (ou différence) en un produit : soit en repérant un facteur commun (ka + kb = k(a + b)), soit en reconnaissant une identité remarquable (ex. : x² - 25 = (x + 5)(x - 5)).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Développer et réduire 3(2x - 4) + 5x :', options: ['11x - 12', '11x - 4', '6x - 12', 'x - 12'], correctIndex: 0, explanation: '6x - 12 + 5x = 11x - 12.' },
      { id: 'q2', question: 'Développer (x + 5)² :', options: ['x² + 25', 'x² + 5x + 25', 'x² + 10x + 25', '2x + 10'], correctIndex: 2, explanation: 'x² + 2×x×5 + 5² = x² + 10x + 25.' },
      { id: 'q3', question: 'Factoriser x² - 49 :', options: ['(x - 7)²', '(x + 7)²', '(x - 7)(x + 7)', 'x(x - 49)'], correctIndex: 2, explanation: 'a² - b² = (a - b)(a + b) avec b = 7.' },
      { id: 'q4', question: 'Factoriser 6x² + 9x :', options: ['3x(2x + 3)', '3(2x² + 9x)', '6x(x + 9)', 'x(6x + 3)'], correctIndex: 0, explanation: 'Le facteur commun maximal est 3x : 3x(2x + 3).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Double distributivité', statement: 'Développer et réduire : A = (2x + 3)(x - 4).', solution: 'A = 2x² - 8x + 3x - 12 = 2x² - 5x - 12.' },
      { id: 'ex2', title: 'Exercice 2 : Identités remarquables', statement: 'Développer : B = (3x - 2)² ; C = (4x + 5)(4x - 5).', solution: 'B = 9x² - 12x + 4 ; C = 16x² - 25.' },
      { id: 'ex3', title: 'Exercice 3 : Factorisation', statement: 'Factoriser : D = (x + 2)(3x - 1) + (x + 2)(x + 5) ; E = 4x² - 12x + 9.', solution: 'D = (x + 2)[(3x - 1) + (x + 5)] = (x + 2)(4x + 4) = 4(x + 2)(x + 1).\nE = (2x - 3)².' }
    ],
    memo: ['Développer = produit → somme ; Factoriser = somme → produit.', '(a ± b)² = a² ± 2ab + b² ; (a + b)(a - b) = a² - b².'],
    lexicon: [
      { term: 'Développer', def: 'Transformer un produit en somme algébrique.' },
      { term: 'Factoriser', def: 'Transformer une somme algébrique en produit de facteurs.' }
    ]
  },
  {
    id: '4eme-maths-03-equations',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 3 : Équations',
    title: 'Équations à une inconnue',
    description: 'Résolution des équations du 1er degré ax + b = cx + d, équations produit nul (ax + b)(cx + d) = 0 et mise en équation de problèmes concrets.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Équations', '1er degré', 'Produit nul', 'Problèmes'],
    objectives: [
      'Résoudre toute équation du premier degré à une inconnue dans Q.',
      'Résoudre une équation-produit de la forme (ax + b)(cx + d) = 0.',
      'Mettre un problème concret en équation et vérifier la solution.'
    ],
    prerequisites: ['Réduire et factoriser une expression algébrique.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Résoudre une équation du 1er degré',
        paragraphs: [
          'Une égalité reste vraie si l’on ajoute (ou retranche) un même nombre aux deux membres, ou si l’on multiplie (ou divise) les deux membres par un même nombre non nul.',
          'Méthode : regrouper les termes en x d’un côté et les constantes de l’autre, réduire, puis diviser par le coefficient de x.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Résoudre 5x - 7 = 2x + 8',
            body: '5x - 2x = 8 + 7 → 3x = 15 → x = 15/3 = 5. Vérification : 5(5) - 7 = 18 et 2(5) + 8 = 18. Solution : S = {5}.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Équation-produit nul',
        paragraphs: [
          'Un produit de facteurs est nul si et seulement si l’un au moins des facteurs est nul : A × B = 0 ↔ A = 0 ou B = 0.'
        ],
        formula: '(ax + b)(cx + d) = 0   ↔   ax + b = 0  ou  cx + d = 0'
      },
      {
        id: 'sec-3',
        title: '3. Mise en équation d’un problème',
        paragraphs: [
          'Étapes : 1) Choisir l’inconnue x ; 2) Traduire l’énoncé par une équation ; 3) Résoudre ; 4) Vérifier et conclure par une phrase avec l’unité.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est la solution de 4x + 3 = 19 ?', options: ['x = 4', 'x = 5,5', 'x = 16', 'x = 3'], correctIndex: 0, explanation: '4x = 19 - 3 = 16, donc x = 4.' },
      { id: 'q2', question: 'Quelles sont les solutions de (x - 3)(2x + 10) = 0 ?', options: ['3 et 5', '3 et -5', '-3 et 5', '-3 et -5'], correctIndex: 1, explanation: 'x - 3 = 0 → x = 3 ; 2x + 10 = 0 → x = -5.' },
      { id: 'q3', question: 'Résoudre 7x - 2 = 4x + 10 :', options: ['x = 4', 'x = 3', 'x = 12', 'x = 8/3'], correctIndex: 0, explanation: '3x = 12 → x = 4.' },
      { id: 'q4', question: 'Un cahier et un stylo coûtent 950 FCFA. Le cahier coûte 450 FCFA de plus que le stylo. Quel est le prix du stylo ?', options: ['250 FCFA', '500 FCFA', '700 FCFA', '200 FCFA'], correctIndex: 0, explanation: 'x + (x + 450) = 950 → 2x = 500 → x = 250 FCFA.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Équations du 1er degré', statement: 'Résoudre : a) 6x - 5 = 2x + 11 ; b) 3(x - 2) = x + 4.', solution: 'a) 4x = 16 → x = 4.\nb) 3x - 6 = x + 4 → 2x = 10 → x = 5.' },
      { id: 'ex2', title: 'Exercice 2 : Équation-produit', statement: 'Résoudre : (3x - 9)(x + 4) = 0.', solution: '3x - 9 = 0 → x = 3 ; ou x + 4 = 0 → x = -4. S = {-4 ; 3}.' },
      { id: 'ex3', title: 'Exercice 3 : Problème d’âges', statement: 'Awa a 14 ans et sa mère a 38 ans. Dans combien d’années l’âge de la mère sera-t-il le double de celui d’Awa ?', solution: 'Soit x le nombre d’années : 38 + x = 2(14 + x) → 38 + x = 28 + 2x → x = 10 ans.' }
    ],
    memo: ['Isoler x en appliquant les mêmes opérations aux deux membres.', 'A × B = 0 ↔ A = 0 ou B = 0.'],
    lexicon: [
      { term: 'Inconnue', def: 'Nombre cherché dans une équation, généralement noté x.' }
    ]
  },
  {
    id: '4eme-maths-04-inequations',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 4 : Inéquations',
    title: 'Inéquations et systèmes de deux inéquations à une inconnue',
    description: 'Propriétés des inégalités (changement de sens quand on multiplie/divise par un négatif), résolution d’inéquations et représentation sur une droite graduée, systèmes de deux inéquations.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Inéquations', 'Inégalités', 'Droite graduée', 'Systèmes'],
    objectives: [
      'Résoudre une inéquation du 1er degré à une inconnue en respectant le sens de l’inégalité.',
      'Représenter l’ensemble des solutions sur une droite graduée (crochet ouvert ou fermé).',
      'Résoudre un système de deux inéquations à une inconnue par intersection.'
    ],
    prerequisites: ['Comparer des nombres rationnels et résoudre une équation du 1er degré.'],
    diagram: 'relativesLine',
    sections: [
      {
        id: 'sec-1',
        title: '1. Règle d’or des inégalités',
        paragraphs: [
          'Ajouter ou soustraire un même nombre ne change pas le sens d’une inégalité. Multiplier ou diviser par un nombre STRICTEMENT POSITIF ne change pas le sens.',
          'En revanche, multiplier ou diviser les deux membres par un nombre STRICTEMENT NÉGATIF INVERSE le sens de l’inégalité !'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Piège classique : diviser par un nombre négatif',
            body: 'Dans -3x < 12, on divise par -3 (négatif) : le signe < devient >, donc x > -4 !'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Représentation graphique des solutions',
        paragraphs: [
          'On trace une droite graduée, on hachure la partie qui n’est pas solution (ou on colore la partie solution), et on place un crochet : fermé (tourné vers les solutions) si ≤ ou ≥ ; ouvert (tourné vers l’extérieur) si < ou >.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Système de deux inéquations à une inconnue',
        paragraphs: [
          'Résoudre un système de deux inéquations revient à résoudre chacune séparément, puis à prendre les nombres qui vérifient LES DEUX à la fois (intersection des solutions sur la droite graduée).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Résoudre -2x ≥ 10 :', options: ['x ≥ -5', 'x ≤ -5', 'x ≥ 5', 'x ≤ 5'], correctIndex: 1, explanation: 'En divisant par -2 (négatif), ≥ devient ≤ : x ≤ -5.' },
      { id: 'q2', question: 'Sur une droite graduée, pour x > 3, le crochet en 3 est :', options: ['Tourné vers 3 (fermé)', 'Tourné à l’opposé des solutions (ouvert)', 'Absent', 'En 0'], correctIndex: 1, explanation: '3 est exclu car l’inégalité est stricte (>).' },
      { id: 'q3', question: 'Quels entiers vérifient à la fois x > 1 et x ≤ 4 ?', options: ['1, 2, 3, 4', '2, 3, 4', '2, 3', '1, 2, 3'], correctIndex: 1, explanation: 'Strictement > 1 et ≤ 4 donne les entiers 2, 3 et 4.' },
      { id: 'q4', question: 'Résoudre 3x - 5 < x + 3 :', options: ['x < 4', 'x > 4', 'x < -1', 'x ≤ 4'], correctIndex: 0, explanation: '2x < 8 → x < 4.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Inéquation simple', statement: 'Résoudre : 5x + 2 ≤ 2x - 7.', solution: '3x ≤ -9 → x ≤ -3.' },
      { id: 'ex2', title: 'Exercice 2 : Coefficient négatif', statement: 'Résoudre : 4 - 3x > 16.', solution: '-3x > 12 → x < -4 (changement de sens).' },
      { id: 'ex3', title: 'Exercice 3 : Système d’inéquations', statement: 'Résoudre le système : { 2x - 1 ≥ 3 ; x + 2 < 7 }.', solution: '1re : 2x ≥ 4 → x ≥ 2. 2e : x < 5. Intersection : 2 ≤ x < 5.' }
    ],
    memo: ['Diviser/multiplier par un négatif → inverser le sens de l’inégalité.', 'Système = intersection des deux ensembles de solutions.'],
    lexicon: [
      { term: 'Inéquation', def: 'Inégalité comportant une inconnue.' }
    ]
  },
  {
    id: '4eme-maths-05-applications-lineaires',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 5 : Applications linéaires',
    title: 'Applications linéaires',
    description: 'Définition f(x) = ax, lien avec la proportionnalité, calcul d’images et d’antécédents, propriétés de linéarité et représentation graphique (droite passant par l’origine).',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Application linéaire', 'Coefficient', 'Droite', 'Proportionnalité'],
    objectives: [
      'Reconnaître une application linéaire f(x) = ax et déterminer son coefficient a.',
      'Calculer l’image d’un nombre et l’antécédent d’un nombre.',
      'Tracer et interpréter la représentation graphique d’une application linéaire.'
    ],
    prerequisites: ['Connaître la proportionnalité et le repère orthogonal (5ème).'],
    diagram: 'cartesianGrid',
    sections: [
      {
        id: 'sec-1',
        title: '1. Définition et vocabulaire',
        paragraphs: [
          'Soit a un nombre rationnel fixé. L’application linéaire de coefficient a est la relation f qui, à tout nombre x, associe le nombre f(x) = a·x.',
          'f(x) est l’image de x par f ; x est l’antécédent de f(x). Toute application linéaire traduit une situation de proportionnalité de coefficient a.'
        ],
        formula: 'f(x) = ax   |   f(x1 + x2) = f(x1) + f(x2)   |   f(k·x) = k·f(x)'
      },
      {
        id: 'sec-2',
        title: '2. Retrouver le coefficient a',
        paragraphs: [
          'Si l’on connaît f(x0) pour un nombre non nul x0, alors a = f(x0) / x0. Exemple : si f(4) = -12, alors a = -12/4 = -3, donc f(x) = -3x.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Représentation graphique',
        paragraphs: [
          'Dans un repère, la représentation graphique de f(x) = ax est une droite passant par l’origine O(0 ; 0) et par le point A(1 ; a). Il suffit donc de placer un seul point autre que O pour la tracer !'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Soit f(x) = 4x. Quelle est l’image de -3 ?', options: ['12', '-12', '-3/4', '1'], correctIndex: 1, explanation: 'f(-3) = 4 × (-3) = -12.' },
      { id: 'q2', question: 'Soit g(x) = -2x. Quel est l’antécédent de 10 ?', options: ['-20', '5', '-5', '8'], correctIndex: 2, explanation: '-2x = 10 → x = 10 / (-2) = -5.' },
      { id: 'q3', question: 'Une application linéaire h vérifie h(5) = 20. Quel est son coefficient ?', options: ['100', '4', '15', '1/4'], correctIndex: 1, explanation: 'a = 20 / 5 = 4.' },
      { id: 'q4', question: 'Par quel point passe obligatoirement la droite représentant toute application linéaire ?', options: ['(1 ; 1)', '(0 ; 0)', '(0 ; 1)', '(1 ; 0)'], correctIndex: 1, explanation: 'f(0) = a × 0 = 0, donc la droite passe toujours par l’origine O(0 ; 0).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Image et antécédent', statement: 'Soit f(x) = -2,5x. Calculer f(4) et trouver l’antécédent de 15.', solution: 'f(4) = -2,5 × 4 = -10. Antécédent de 15 : -2,5x = 15 → x = -6.' },
      { id: 'ex2', title: 'Exercice 2 : Déterminer l’expression', statement: 'La droite d’une application linéaire g passe par B(3 ; -9). Trouver g(x).', solution: 'a = -9 / 3 = -3, donc g(x) = -3x.' },
      { id: 'ex3', title: 'Exercice 3 : Application tarifaire', statement: 'Un taxi facture 300 FCFA par kilomètre (sans prise en charge). Exprimer le prix P(d) pour d km et calculer P(7).', solution: 'P(d) = 300d ; P(7) = 2 100 FCFA.' }
    ],
    memo: ['f(x) = ax ; a = f(x0) / x0.', 'Graphique = droite passant par O(0 ; 0) et (1 ; a).'],
    lexicon: [
      { term: 'Antécédent', def: 'Nombre de départ x dont l’image par f vaut un nombre donné y.' }
    ]
  },
  {
    id: '4eme-maths-06-statistiques',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 6 : Statistiques',
    title: 'Statistiques',
    description: 'Vocabulaire statistique (population, individu, caractère, effectif, fréquence en %), mode, moyenne arithmétique et diagrammes (bâtons, circulaire).',
    duration: '7 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/mathematiques',
    tags: ['Statistiques', 'Effectif', 'Fréquence', 'Moyenne', 'Diagrammes'],
    objectives: [
      'Organiser des données brutes en tableau d’effectifs et calculer les fréquences.',
      'Déterminer le mode et calculer la moyenne d’une série statistique.',
      'Construire et lire un diagramme en bâtons et un diagramme circulaire.'
    ],
    prerequisites: ['Calculer des pourcentages et mesurer des angles au rapporteur.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Effectif, effectif total et fréquence',
        paragraphs: [
          'L’effectif d’une valeur est le nombre de fois qu’elle apparaît. La somme des effectifs est l’effectif total N.',
          'La fréquence d’une valeur est le quotient f = effectif / N (compris entre 0 et 1), souvent exprimé en pourcentage (f × 100).'
        ],
        formula: 'Fréquence = effectif / N   |   Angle (circulaire) = fréquence × 360°'
      },
      {
        id: 'sec-2',
        title: '2. Mode et moyenne',
        paragraphs: [
          'Le mode est la valeur du caractère ayant le plus grand effectif.',
          'La moyenne pondérée s’obtient en divisant la somme des produits (valeur × effectif) par l’effectif total N.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Diagrammes statistiques',
        paragraphs: [
          'Dans un diagramme en bâtons, la hauteur de chaque bâton est proportionnelle à l’effectif. Dans un diagramme circulaire (camembert), l’angle au centre de chaque secteur vaut fréquence × 360°.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Dans une classe de 40 élèves, 10 ont eu 14/20. Quelle est la fréquence en % de la note 14 ?', options: ['10 %', '25 %', '40 %', '14 %'], correctIndex: 1, explanation: '(10 / 40) × 100 = 25 %.' },
      { id: 'q2', question: 'Quel angle au centre représente une fréquence de 25 % dans un diagramme circulaire ?', options: ['25°', '90°', '180°', '45°'], correctIndex: 1, explanation: '0,25 × 360° = 90°.' },
      { id: 'q3', question: 'Comment appelle-t-on la valeur ayant le plus grand effectif ?', options: ['La moyenne', 'Le mode', 'La fréquence', 'L’étendue'], correctIndex: 1, explanation: 'Le mode correspond à l’effectif maximal.' },
      { id: 'q4', question: 'Quelle est la moyenne des notes 10, 12, 14, 16 ?', options: ['12', '13', '14', '12,5'], correctIndex: 1, explanation: '(10 + 12 + 14 + 16) / 4 = 52 / 4 = 13.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Tableau et moyenne', statement: 'Les notes d’un groupe sont : 8 (effectif 2), 11 (effectif 5), 15 (effectif 3). Calculer l’effectif total, la fréquence de 11 et la moyenne.', solution: 'N = 2 + 5 + 3 = 10. Fréquence de 11 : 5/10 = 50 %. Moyenne = (8×2 + 11×5 + 15×3)/10 = 116/10 = 11,6.' },
      { id: 'ex2', title: 'Exercice 2 : Diagramme circulaire', statement: 'Sur 60 élèves, 20 préfèrent le football. Calculer l’angle correspondant.', solution: '(20/60) × 360° = 120°.' },
      { id: 'ex3', title: 'Exercice 3 : Mode', statement: 'Dans la série {1, 2, 2, 3, 4, 2, 5}, quel est le mode ?', solution: '2 (car il apparaît 3 fois).' }
    ],
    memo: ['Fréquence = effectif / N (somme = 1 ou 100 %).', 'Angle circulaire = fréquence × 360°.', 'Mode = valeur d’effectif maximal.'],
    lexicon: [
      { term: 'Fréquence', def: 'Proportion d’individus présentant une valeur donnée (effectif divisé par l’effectif total).' }
    ]
  }
];
