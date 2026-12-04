export const LESSONS_2NDE_MATHS_PART2 = [
  {
    id: '2nde-maths-09-intervalles-calcul-approche',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'S',
    title: 'Intervalles et calcul approché',
    subtitle: 'Intervalles, centre et rayon, encadrements, valeurs approchées par défaut/excès et majorants.',
    duration: '4 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Passer d’un intervalle [a ; b] à une inégalité |x − c| ≤ r (centre c, rayon r) et inversement',
      'Opérer sur les encadrements (somme, différence, produit, quotient) sans erreur de signe',
      'Déterminer une valeur approchée à une précision ε donnée et calculer une incertitude'
    ],
    memo: [
      'Pour [a ; b] : centre c = (a + b)/2, rayon r = (b − a)/2, amplitude = b − a = 2r.',
      'Pour soustraire deux encadrements : a ≤ x ≤ b et c ≤ y ≤ d => a − d ≤ x − y ≤ b − c.',
      'x_0 est une valeur approchée de x à ε près <=> |x − x_0| ≤ ε.'
    ],
    sections: [
      {
        title: '1. Intervalles, centre et rayon',
        body: [
          'Un intervalle borné fermé [a ; b] (avec a < b) est caractérisé par son centre c = (a + b)/2 et son rayon r = (b − a)/2 : x ∈ [a ; b] <=> |x − c| ≤ r. Sa longueur b − a = 2r est appelée amplitude.',
          'L’intersection I ∩ J regroupe les réels appartenant à la fois à I et à J ; la réunion I ∪ J regroupe les réels appartenant à au moins l’un des deux intervalles.'
        ],
        table: {
          headers: ['Opération', 'Hypothèses', 'Encadrement résultant'],
          rows: [
            ['Somme', 'a ≤ x ≤ b et c ≤ y ≤ d', 'a + c ≤ x + y ≤ b + d'],
            ['Différence', 'a ≤ x ≤ b et c ≤ y ≤ d', 'a − d ≤ x − y ≤ b − c'],
            ['Produit (positifs)', '0 < a ≤ x ≤ b et 0 < c ≤ y ≤ d', 'a·c ≤ x·y ≤ b·d'],
            ['Inverse (positifs)', '0 < c ≤ y ≤ d', '1/d ≤ 1/y ≤ 1/c']
          ]
        }
      },
      {
        title: '2. Règles sur les encadrements',
        body: [
          'On peut additionner membre à membre deux inégalités de même sens, mais on ne soustrait jamais ni ne divise directement membre à membre ! Pour encadrer x − y, on encadre d’abord −y (−d ≤ −y ≤ −c) puis on additionne. Pour x / y (avec y > 0), on encadre 1/y puis on multiplie.'
        ]
      },
      {
        title: '3. Valeurs approchées et précision',
        body: [
          'On dit que a est une valeur approchée de x à ε près (ε > 0) si |x − a| ≤ ε, soit a − ε ≤ x ≤ a + ε. Si a ≤ x ≤ a + ε, a est une valeur approchée par défaut ; si a − ε ≤ x ≤ a, a est une valeur approchée par excès.'
        ],
        callout: {
          type: 'warning',
          title: 'Erreur fréquente sur x − y',
          text: 'Si 2 ≤ x ≤ 5 et 1 ≤ y ≤ 3, on n’écrit JAMAIS 2 − 1 ≤ x − y ≤ 5 − 3 ! La bonne réponse est 2 − 3 ≤ x − y ≤ 5 − 1, soit −1 ≤ x − y ≤ 4.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-09-1',
        title: 'Exercice 1 : Centre et rayon',
        prompt: 'Écrivez l’intervalle [−1 ; 7] sous la forme |x − c| ≤ r.',
        solution: 'c = (−1 + 7)/2 = 3 ; r = (7 − (−1))/2 = 4. Donc x ∈ [−1 ; 7] <=> |x − 3| ≤ 4.'
      },
      {
        id: 'ex-2nde-maths-09-2',
        title: 'Exercice 2 : Encadrer une différence et un quotient',
        prompt: 'Sachant que 3 ≤ x ≤ 5 et 1 ≤ y ≤ 2, encadrez x − y et x / y.',
        solution: '−2 ≤ −y ≤ −1 => 1 ≤ x − y ≤ 4. Et 1/2 ≤ 1/y ≤ 1 => 3/2 ≤ x/y ≤ 5.'
      },
      {
        id: 'ex-2nde-maths-09-3',
        title: 'Exercice 3 : Valeur approchée',
        prompt: 'On sait que 3,14 ≤ π ≤ 3,15. Donnez le centre de l’encadrement et la précision ε correspondante.',
        solution: 'Centre = 3,145 ; rayon ε = 0,005. Donc 3,145 est une valeur approchée de π à 5·10^(−3) près.'
      }
    ],
    quiz: [
      {
        question: 'Quel est le centre et le rayon de l’intervalle [2 ; 10] ?',
        options: ['Centre 6, rayon 4', 'Centre 4, rayon 6', 'Centre 6, rayon 8', 'Centre 5, rayon 3'],
        correctIndex: 0,
        explanation: 'c = (2 + 10)/2 = 6 et r = (10 − 2)/2 = 4.'
      },
      {
        question: 'Si 4 ≤ x ≤ 6 et 1 ≤ y ≤ 3, quel est l’encadrement exact de x − y ?',
        options: ['3 ≤ x − y ≤ 3', '1 ≤ x − y ≤ 5', '3 ≤ x − y ≤ 5', '−1 ≤ x − y ≤ 5'],
        correctIndex: 1,
        explanation: '4 − 3 ≤ x − y ≤ 6 − 1, donc 1 ≤ x − y ≤ 5.'
      },
      {
        question: 'Que vaut [−2 ; 5] ∩ [1 ; 8] ?',
        options: ['[−2 ; 8]', '[1 ; 5]', '[−2 ; 1]', '[5 ; 8]'],
        correctIndex: 1,
        explanation: 'L’intersection est la partie commune aux deux intervalles : [1 ; 5].'
      },
      {
        question: 'Si |x − 2,5| ≤ 0,1, que vaut l’amplitude de l’intervalle ?',
        options: ['0,1', '0,2', '2,5', '5,0'],
        correctIndex: 1,
        explanation: 'L’intervalle est [2,4 ; 2,6], d’amplitude 2r = 0,2.'
      }
    ],
    lexicon: [
      { term: 'Centre d’un intervalle', definition: 'Demi-somme des bornes (a + b)/2.' },
      { term: 'Rayon d’un intervalle', definition: 'Demi-longueur (b − a)/2.' },
      { term: 'Amplitude', definition: 'Longueur totale b − a d’un intervalle borné.' },
      { term: 'Valeur approchée à ε près', definition: 'Nombre a vérifiant |x − a| ≤ ε.' }
    ]
  },
  {
    id: '2nde-maths-10-fonctions-generalites',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'S',
    title: 'Fonctions numériques : généralités',
    subtitle: 'Ensemble de définition, sens de variation, extremums, parité et résolution graphique d’équations/inéquations.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Déterminer l’ensemble de définition D_f d’une fonction (quotients, racines carrées)',
      'Étudier le sens de variation à l’aide du taux d’accroissement et dresser un tableau de variations',
      'Reconnaître une fonction paire (symétrie axe Oy) ou impaire (symétrie origine O)'
    ],
    memo: [
      'Contraintes sur D_f : dénominateur ≠ 0 et radicande (sous sqrt) ≥ 0.',
      'Taux de variation : T = (f(b) − f(a)) / (b − a) -> positif : croissante ; négatif : décroissante.',
      'Paire : D_f symétrique et f(−x) = f(x). Impaire : D_f symétrique et f(−x) = −f(x).'
    ],
    sections: [
      {
        title: '1. Ensemble de définition et courbe représentative',
        body: [
          'Une fonction f associe à chaque réel x d’un ensemble D_f (ensemble de définition) au plus une image f(x). Pour déterminer D_f, on exclut les valeurs qui annulent un dénominateur et celles qui rendent strictement négative une expression sous une racine carrée.',
          'La courbe représentative C_f est l’ensemble des points M(x ; f(x)) pour x ∈ D_f.'
        ],
        table: {
          headers: ['Notion', 'Définition algébrique', 'Interprétation graphique'],
          rows: [
            ['Croissante sur I', 'a < b => f(a) ≤ f(b)', 'La courbe « monte » de gauche à droite'],
            ['Décroissante sur I', 'a < b => f(a) ≥ f(b)', 'La courbe « descend » de gauche à droite'],
            ['Fonction paire', 'f(−x) = f(x) sur D_f symétrique', 'Courbe symétrique par rapport à (Oy)'],
            ['Fonction impaire', 'f(−x) = −f(x) sur D_f symétrique', 'Courbe symétrique par rapport à O']
          ]
        }
      },
      {
        title: '2. Variations et extremums',
        body: [
          'Pour démontrer le sens de variation sur un intervalle I, on compare f(a) et f(b) pour a < b dans I, ou on étudie le signe du taux d’accroissement (f(b) − f(a)) / (b − a).',
          'Si pour tout x ∈ I, f(x) ≤ f(x_0), alors f(x_0) est le maximum de f sur I (atteint en x_0). Si f(x) ≥ f(x_0), c’est le minimum.'
        ]
      },
      {
        title: '3. Parité et résolutions graphiques',
        body: [
          'Résoudre graphiquement f(x) = k revient à lire les abscisses des points d’intersection de C_f avec la droite horizontale y = k. Résoudre f(x) ≥ g(x) revient à repérer les intervalles où C_f est au-dessus de C_g.'
        ],
        callout: {
          type: 'tip',
          title: 'Vérifier D_f avant la parité',
          text: 'Une fonction définie sur [−2 ; 3] ne peut être ni paire ni impaire car son ensemble de définition n’est pas centré en 0.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-10-1',
        title: 'Exercice 1 : Ensemble de définition',
        prompt: 'Déterminez D_f pour f(x) = sqrt(x − 2) / (x − 5).',
        solution: 'Il faut x − 2 ≥ 0 (soit x ≥ 2) ET x − 5 ≠ 0 (soit x ≠ 5). Donc D_f = [2 ; 5[ ∪ ]5 ; +∞[.'
      },
      {
        id: 'ex-2nde-maths-10-2',
        title: 'Exercice 2 : Parité',
        prompt: 'Étudiez la parité de f(x) = x³ − 4x sur R.',
        solution: 'R est symétrique par rapport à 0. f(−x) = (−x)³ − 4(−x) = −x³ + 4x = −(x³ − 4x) = −f(x). Donc f est impaire.'
      },
      {
        id: 'ex-2nde-maths-10-3',
        title: 'Exercice 3 : Sens de variation',
        prompt: 'Montrez que f(x) = 3x² + 1 est décroissante sur ]−∞ ; 0].',
        solution: 'Soient a < b ≤ 0. Alors a² > b² => 3a² + 1 > 3b² + 1, soit f(a) > f(b). Donc f est strictement décroissante sur ]−∞ ; 0].'
      }
    ],
    quiz: [
      {
        question: 'Quel est l’ensemble de définition de f(x) = 1 / sqrt(3 − x) ?',
        options: ['[3 ; +∞[', ']−∞ ; 3[', ']−∞ ; 3]', 'R \\ {3}'],
        correctIndex: 1,
        explanation: 'Il faut 3 − x > 0 strictement (sous racine et au dénominateur), soit x < 3.'
      },
      {
        question: 'La courbe d’une fonction paire est symétrique par rapport à :',
        options: ['L’axe des abscisses (Ox)', 'L’axe des ordonnées (Oy)', 'L’origine O', 'La droite y = x'],
        correctIndex: 1,
        explanation: 'f(−x) = f(x) traduit une symétrie orthogonale par rapport à (Oy).'
      },
      {
        question: 'Si T(a, b) = (f(b) − f(a))/(b − a) < 0 pour tous a ≠ b dans I, alors f est :',
        options: ['Croissante sur I', 'Strictement décroissante sur I', 'Constante sur I', 'Paire'],
        correctIndex: 1,
        explanation: 'Un taux d’accroissement négatif signifie que f(b) − f(a) et b − a sont de signes contraires.'
      },
      {
        question: 'Résoudre f(x) < 0 graphiquement consiste à lire les abscisses où C_f est :',
        options: ['Au-dessus de l’axe (Ox)', 'Strictement en dessous de l’axe (Ox)', 'À droite de (Oy)', 'Croissante'],
        correctIndex: 1,
        explanation: 'f(x) < 0 correspond aux points de la courbe d’ordonnée strictement négative.'
      }
    ],
    lexicon: [
      { term: 'Ensemble de définition', definition: 'Ensemble des réels x ayant une image par la fonction.' },
      { term: 'Taux d’accroissement', definition: 'Quotient (f(b) − f(a)) / (b − a) mesurant la variation moyenne entre a et b.' },
      { term: 'Fonction paire', definition: 'Fonction vérifiant f(−x) = f(x) sur un domaine symétrique.' },
      { term: 'Extremum', definition: 'Maximum ou minimum d’une fonction sur un intervalle.' }
    ]
  },
  {
    id: '2nde-maths-11-etude-fonctions-usuelles',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'L & S',
    title: 'Étude des fonctions usuelles',
    subtitle: 'Fonctions carré, cube, racine carrée, valeur absolue, inverse, homographiques et partie entière.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Connaître le domaine, les variations et l’allure de la courbe des fonctions de référence (x², ax²+bx+c, x³, 1/x, sqrt(x), |x|)',
      'Mettre une fonction homographique (ax + b)/(cx + d) sous forme canonique pour en déduire ses variations',
      'Découvrir la fonction partie entière E(x) (courbe en escalier)'
    ],
    memo: [
      'f(x) = ax² + bx + c -> parabole de sommet S(−b/(2a) ; f(−b/(2a))).',
      'f(x) = 1/x -> hyperbole décroissante sur ]−∞ ; 0[ et sur ]0 ; +∞[ (impaire).',
      'Partie entière E(x) : unique entier n tel que n ≤ x < n + 1 (ex. E(2,7) = 2, E(−1,2) = −2).'
    ],
    sections: [
      {
        title: '1. Fonctions polynômes du 2nd degré et cube',
        body: [
          'La fonction carré x -> x² est décroissante sur ]−∞ ; 0] et croissante sur [0 ; +∞[ ; sa courbe est une parabole de sommet O(0 ; 0). Plus généralement, f(x) = ax² + bx + c = a(x − α)² + β a pour sommet S(α ; β) avec α = −b/(2a) : tournée vers le haut si a > 0 (minimum β), vers le bas si a < 0 (maximum β).',
          'La fonction cube x -> x³ est impaire et strictement croissante sur tout R.'
        ],
        table: {
          headers: ['Fonction', 'Domaine', 'Variations', 'Courbe'],
          rows: [
            ['x -> x²', 'R', 'Décroissante puis croissante en 0', 'Parabole'],
            ['x -> x³', 'R', 'Strictement croissante sur R', 'Cubique (centre O)'],
            ['x -> 1/x', 'R*', 'Décroissante sur ]−∞;0[ et ]0;+∞[', 'Hyperbole'],
            ['x -> sqrt(x)', '[0 ; +∞[', 'Strictement croissante', 'Demi-parabole'],
            ['x -> |x|', 'R', 'Décroissante puis croissante en 0', 'Demi-droites en V']
          ]
        }
      },
      {
        title: '2. Fonction racine carrée et fonctions homographiques',
        body: [
          'La fonction x -> sqrt(x) est définie et strictement croissante sur [0 ; +∞[. Une fonction homographique s’écrit f(x) = (ax + b)/(cx + d) avec c ≠ 0 et ad − bc ≠ 0, définie sur R \\ {−d/c}.',
          'En effectuant la division, on l’écrit f(x) = β + k / (x − α) : sa courbe est une hyperbole de centre Ω(α ; β) et de même sens de variation que k/x sur chaque intervalle.'
        ]
      },
      {
        title: '3. La fonction partie entière E(x)',
        body: [
          'Pour tout réel x, E(x) (ou floor(x)) est le plus grand entier relatif inférieur ou égal à x : E(x) ≤ x < E(x) + 1. Ainsi E(3,8) = 3, E(4) = 4, et attention aux négatifs : E(−2,3) = −3 (car −3 ≤ −2,3 < −2). Sa courbe est une fonction en escalier.'
        ],
        callout: {
          type: 'warning',
          title: 'Attention aux nombres négatifs avec E(x)',
          text: 'E(−2,3) vaut −3 et NON −2, car −2 est plus grand que −2,3 !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-11-1',
        title: 'Exercice 1 : Sommet d’une parabole',
        prompt: 'Donnez les coordonnées du sommet et le tableau de variations de f(x) = −2x² + 8x − 3.',
        solution: 'α = −b/(2a) = −8/(−4) = 2 ; β = f(2) = −8 + 16 − 3 = 5. Comme a = −2 < 0, f est croissante sur ]−∞ ; 2] et décroissante sur [2 ; +∞[, avec un maximum égal à 5 en x = 2.'
      },
      {
        id: 'ex-2nde-maths-11-2',
        title: 'Exercice 2 : Forme réduite d’une homographique',
        prompt: 'Écrivez f(x) = (2x + 5)/(x + 1) sous la forme β + k/(x + 1) et déduisez son sens de variation.',
        solution: '2x + 5 = 2(x + 1) + 3, donc f(x) = 2 + 3/(x + 1). Comme k = 3 > 0, f est strictement décroissante sur ]−∞ ; −1[ et sur ]−1 ; +∞[.'
      },
      {
        id: 'ex-2nde-maths-11-3',
        title: 'Exercice 3 : Partie entière',
        prompt: 'Calculez E(0,99), E(−0,1) et résolvez E(x) = 4.',
        solution: 'E(0,99) = 0 ; E(−0,1) = −1. E(x) = 4 <=> 4 ≤ x < 5, soit S = [4 ; 5[.'
      }
    ],
    quiz: [
      {
        question: 'Quelle est l’abscisse du sommet de la parabole y = 3x² − 12x + 5 ?',
        options: ['−2', '2', '4', '−4'],
        correctIndex: 1,
        explanation: 'α = −b/(2a) = 12 / 6 = 2.'
      },
      {
        question: 'Que vaut E(−4,2) ?',
        options: ['−4', '−5', '4', '0'],
        correctIndex: 1,
        explanation: '−5 ≤ −4,2 < −4, donc E(−4,2) = −5.'
      },
      {
        question: 'Quel est l’ensemble de définition de f(x) = (x + 1)/(2x − 6) ?',
        options: ['R', 'R \\ {3}', 'R \\ {−1}', '[3 ; +∞['],
        correctIndex: 1,
        explanation: '2x − 6 = 0 <=> x = 3.'
      },
      {
        question: 'Comment varie la fonction f(x) = 1/x sur R* ?',
        options: ['Décroissante sur tout R*', 'Décroissante sur ]−∞;0[ et décroissante sur ]0;+∞[', 'Croissante sur ]0;+∞[', 'Constante'],
        correctIndex: 1,
        explanation: 'Attention : elle n’est pas décroissante sur R* (car f(−1) = −1 < f(1) = 1), mais sur chacun des deux intervalles séparés.'
      }
    ],
    lexicon: [
      { term: 'Parabole', definition: 'Courbe représentative d’un trinôme ax² + bx + c (a ≠ 0).' },
      { term: 'Hyperbole', definition: 'Courbe représentative de la fonction inverse ou d’une fonction homographique.' },
      { term: 'Fonction homographique', definition: 'Quotient de deux fonctions affines (ax + b)/(cx + d).' },
      { term: 'Partie entière', definition: 'Fonction E(x) associant à x le plus grand entier inférieur ou égal à x.' }
    ]
  },
  {
    id: '2nde-maths-12-second-degre',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'L & S',
    title: 'Équations et inéquations du second degré',
    subtitle: 'Forme canonique, discriminant Δ, somme et produit des racines, factorisation et signe du trinôme.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Calculer le discriminant Δ = b² − 4ac et résoudre ax² + bx + c = 0',
      'Utiliser la somme S = −b/a et le produit P = c/a des racines',
      'Déterminer le signe d’un trinôme et résoudre des inéquations du second degré'
    ],
    memo: [
      'Δ = b² − 4ac. Si Δ > 0 : x1,2 = (−b ± sqrt(Δ)) / (2a). Si Δ = 0 : x0 = −b/(2a). Si Δ < 0 : aucune racine réelle.',
      'Somme et produit (Δ ≥ 0) : S = x1 + x2 = −b/a ; P = x1·x2 = c/a.',
      'Signe de ax² + bx + c : du signe de a à l’extérieur des racines, du signe de −a entre les racines.'
    ],
    sections: [
      {
        title: '1. Forme canonique et discriminant',
        body: [
          'Soit P(x) = ax² + bx + c (avec a ≠ 0). En complétant le carré, on obtient la forme canonique : P(x) = a[(x + b/(2a))² − Δ/(4a²)], où Δ = b² − 4ac est le discriminant.',
          'Le nombre de solutions réelles de ax² + bx + c = 0 dépend uniquement du signe de Δ.'
        ],
        table: {
          headers: ['Signe de Δ', 'Racines de ax² + bx + c = 0', 'Factorisation et signe de P(x)'],
          rows: [
            ['Δ > 0', 'Deux racines distinctes x1 < x2', 'a(x − x1)(x − x2) ; signe de a hors [x1 ; x2], −a dedans'],
            ['Δ = 0', 'Une racine double x0 = −b/(2a)', 'a(x − x0)² ; toujours du signe de a (nul en x0)'],
            ['Δ < 0', 'Aucune racine réelle', 'Non factorisable dans R ; toujours strictement du signe de a']
          ]
        }
      },
      {
        title: '2. Somme et produit des racines',
        body: [
          'Lorsque Δ ≥ 0, les deux racines (éventuellement confondues) vérifient S = x1 + x2 = −b/a et P = x1·x2 = c/a.',
          'Réciproquement, deux réels ont pour somme S et pour produit P si et seulement s’ils sont solutions de l’équation X² − SX + P = 0. Astuce utile : si a + b + c = 0, alors x1 = 1 est racine évidente et x2 = c/a ; si a − b + c = 0, alors x1 = −1 est racine évidente et x2 = −c/a.'
        ]
      },
      {
        title: '3. Inéquations du second degré et problèmes',
        body: [
          'Pour résoudre ax² + bx + c ≥ 0 (ou < 0), on calcule Δ et les éventuelles racines, puis on applique la règle du signe du trinôme (« signe de a à l’extérieur des racines ») et on lit l’intervalle solution.'
        ],
        callout: {
          type: 'tip',
          title: 'Vérification express par racines évidentes',
          text: 'Avant de calculer Δ, testez mentalement x = 1 et x = −1 : dans 2x² − 5x + 3 = 0, 2 − 5 + 3 = 0 donc x1 = 1 et x2 = c/a = 3/2 instantanément !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-12-1',
        title: 'Exercice 1 : Résoudre avec Δ',
        prompt: 'Résolvez dans R : 2x² − 3x − 2 = 0.',
        solution: 'Δ = (−3)² − 4(2)(−2) = 9 + 16 = 25 > 0. x1 = (3 − 5)/4 = −1/2 ; x2 = (3 + 5)/4 = 2. S = {−1/2 ; 2}.'
      },
      {
        id: 'ex-2nde-maths-12-2',
        title: 'Exercice 2 : Inéquation du second degré',
        prompt: 'Résolvez −x² + 5x − 4 > 0.',
        solution: 'Racines évidentes : −1 + 5 − 4 = 0 => x1 = 1, et x2 = c/a = −4/(−1) = 4. Ici a = −1 < 0, donc le trinôme est positif (> 0) entre les racines : S = ]1 ; 4[.'
      },
      {
        id: 'ex-2nde-maths-12-3',
        title: 'Exercice 3 : Trouver deux nombres par S et P',
        prompt: 'Trouvez les dimensions d’un rectangle de périmètre 20 m et d’aire 21 m².',
        solution: 'Demi-périmètre S = L + l = 10 et P = L·l = 21. Solutions de X² − 10X + 21 = 0 : Δ = 100 − 84 = 16 => X = 3 ou 7. Dimensions : 7 m et 3 m.'
      }
    ],
    quiz: [
      {
        question: 'Quel est le discriminant de 3x² − 6x + 3 = 0 ?',
        options: ['0', '36', '−36', '72'],
        correctIndex: 0,
        explanation: 'Δ = (−6)² − 4×3×3 = 36 − 36 = 0 (racine double x0 = 1).'
      },
      {
        question: 'Quel est le signe de x² + x + 1 pour tout réel x ?',
        options: ['Toujours strictement positif', 'Toujours négatif', 'Positif sauf entre −1 et 1', 'Nul en 0'],
        correctIndex: 0,
        explanation: 'Δ = 1 − 4 = −3 < 0 et a = 1 > 0, donc x² + x + 1 > 0 sur tout R.'
      },
      {
        question: 'Si x1 et x2 sont les racines de 2x² − 7x + 5 = 0, que vaut x1 + x2 ?',
        options: ['7/2', '−7/2', '5/2', '−5/2'],
        correctIndex: 0,
        explanation: 'S = −b/a = −(−7)/2 = 7/2.'
      },
      {
        question: 'Quel est l’ensemble des solutions de (x − 1)(x − 5) ≤ 0 ?',
        options: [']−∞ ; 1] ∪ [5 ; +∞[', '[1 ; 5]', ']1 ; 5[', '{1 ; 5}'],
        correctIndex: 1,
        explanation: 'a = 1 > 0, donc le trinôme est négatif ou nul entre les racines : [1 ; 5].'
      }
    ],
    lexicon: [
      { term: 'Discriminant', definition: 'Nombre Δ = b² − 4ac déterminant l’existence des racines d’un trinôme.' },
      { term: 'Forme canonique', definition: 'Écriture a(x − α)² + β mettant en évidence l’extremum de la parabole.' },
      { term: 'Racine double', definition: 'Solution unique −b/(2a) lorsque Δ = 0.' },
      { term: 'Trinôme', definition: 'Polynôme du second degré à trois termes ax² + bx + c.' }
    ]
  },
  {
    id: '2nde-maths-13-systemes-programmation-lineaire',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'L & S',
    title: 'Systèmes d’équations et d’inéquations à deux inconnues',
    subtitle: 'Méthodes de substitution, combinaison et déterminant ; régionnement du plan et programmation linéaire.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Résoudre un système linéaire 2×2 (et 3×2) par substitution, combinaison linéaire ou déterminant',
      'Représenter graphiquement les solutions d’une inéquation ou d’un système d’inéquations (demi-plans)',
      'Résoudre un problème d’optimisation par programmation linéaire'
    ],
    memo: [
      'Système ax + by = c ; a\'x + b\'y = c\' : déterminant D = ab\' − a\'b.',
      'Si D ≠ 0 : solution unique (droites sécantes). Si D = 0 : aucune solution ou infinité de solutions.',
      'Programmation linéaire : le maximum ou minimum d’une fonction économique ax + by sur un polygone convexe est atteint en un sommet.'
    ],
    sections: [
      {
        title: '1. Systèmes d’équations à deux inconnues',
        body: [
          'Pour résoudre un système { ax + by = c ; a\'x + b\'y = c\' }, on dispose de la substitution (isoler une inconnue), de la combinaison linéaire (éliminer une inconnue en multipliant les lignes) et du déterminant D = ab\' − a\'b.',
          'Si D ≠ 0, le système admet un couple solution unique (intersection de deux droites sécantes). Si D = 0, les droites sont parallèles : soit strictement parallèles (0 solution), soit confondues (infinité de solutions).'
        ],
        table: {
          headers: ['Cas sur D = ab\' − a\'b', 'Interprétation géométrique', 'Nombre de solutions'],
          rows: [
            ['D ≠ 0', 'Deux droites sécantes en un point', 'Solution unique (x ; y)'],
            ['D = 0 (incompatibles)', 'Deux droites strictement parallèles', 'Aucune solution (S = ∅)'],
            ['D = 0 (proportionnelles)', 'Deux droites confondues', 'Infinité de solutions']
          ]
        }
      },
      {
        title: '2. Inéquations du 1er degré et régionnement du plan',
        body: [
          'Une droite (d) d’équation ax + by + c = 0 partage le plan en deux demi-plans ouverts : dans l’un, ax + by + c > 0 ; dans l’autre, ax + by + c < 0. Pour savoir lequel hachurer (ou garder), on teste un point simple hors de la droite, souvent O(0 ; 0).',
          'Un système de plusieurs inéquations définit l’intersection de plusieurs demi-plans : souvent un polygone convexe des contraintes.'
        ]
      },
      {
        title: '3. Initiation à la programmation linéaire',
        body: [
          'En gestion ou en économie (ex. maximiser le bénéfice B = 300x + 500y d’un artisan produisant x paniers et y nattes sous contraintes de temps et de matière), on trace le polygone des contraintes et on cherche le sommet qui maximise B (ou on déplace la droite ax + by = k parallèlement à elle-même).'
        ],
        callout: {
          type: 'tip',
          title: 'Méthode du point test O(0 ; 0)',
          text: 'Pour 2x + 3y − 6 ≤ 0 : en remplaçant par (0 ; 0), on obtient −6 ≤ 0 (vrai). Le demi-plan solution est donc celui qui contient l’origine O.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-13-1',
        title: 'Exercice 1 : Résoudre par combinaison',
        prompt: 'Résolvez { 2x + 3y = 13 ; 5x − 2y = 4 }.',
        solution: '2×L1 + 3×L2 donne (4 + 15)x = 26 + 12 => 19x = 38 => x = 2. Puis 2(2) + 3y = 13 => 3y = 9 => y = 3. S = {(2 ; 3)}.'
      },
      {
        id: 'ex-2nde-maths-13-2',
        title: 'Exercice 2 : Déterminant nul',
        prompt: 'Le système { 2x − 4y = 6 ; −x + 2y = 1 } a-t-il des solutions ?',
        solution: 'D = 2×2 − (−1)×(−4) = 4 − 4 = 0. En multipliant L2 par −2, on obtient 2x − 4y = −2, incompatible avec 2x − 4y = 6. Donc S = ∅.'
      },
      {
        id: 'ex-2nde-maths-13-3',
        title: 'Exercice 3 : Programmation linéaire',
        prompt: 'Les sommets d’un domaine de contraintes sont A(0 ; 0), B(4 ; 0), C(3 ; 2) et D(0 ; 3). Quel sommet maximise Z = 2x + 5y ?',
        solution: 'Z(A) = 0 ; Z(B) = 8 ; Z(C) = 6 + 10 = 16 ; Z(D) = 15. Le maximum est 16, atteint en C(3 ; 2).'
      }
    ],
    quiz: [
      {
        question: 'Quel est le déterminant du système { 3x + 2y = 5 ; 6x + 4y = 10 } ?',
        options: ['0', '24', '12', '−12'],
        correctIndex: 0,
        explanation: 'D = 3×4 − 6×2 = 0 (les deux équations sont proportionnelles : infinité de solutions).'
      },
      {
        question: 'Le point (1 ; 2) appartient-il au demi-plan 3x − y − 2 ≥ 0 ?',
        options: ['Oui', 'Non'],
        correctIndex: 1,
        explanation: '3(1) − 2 − 2 = −1 < 0, donc (1 ; 2) n’est pas solution.'
      },
      {
        question: 'Où est toujours atteint l’optimum d’une fonction linéaire sur un polygone convexe borné ?',
        options: ['Au centre du repère', 'En au moins un sommet du polygone', 'Toujours sur l’axe des abscisses', 'À l’infini'],
        correctIndex: 1,
        explanation: 'C’est le théorème fondamental de la programmation linéaire.'
      },
      {
        question: 'Quelle méthode consiste à exprimer y en fonction de x dans une équation puis à remplacer dans l’autre ?',
        options: ['La substitution', 'La factorisation', 'Le discriminant', 'La division euclidienne'],
        correctIndex: 0,
        explanation: 'C’est la méthode par substitution.'
      }
    ],
    lexicon: [
      { term: 'Demi-plan', definition: 'Région du plan délimitée par une droite et représentant les solutions d’une inéquation.' },
      { term: 'Système compatible', definition: 'Système possédant au moins une solution.' },
      { term: 'Programmation linéaire', definition: 'Méthode d’optimisation d’une grandeur linéaire sous contraintes d’inéquations.' },
      { term: 'Polygone des contraintes', definition: 'Intersection des demi-plans solutions d’un système d’inéquations.' }
    ]
  },
  {
    id: '2nde-maths-14-polynomes-fractions',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'S',
    title: 'Polynômes et fractions rationnelles',
    subtitle: 'Degré, racines d’un polynôme, factorisation par (x − a), division euclidienne et fractions rationnelles.',
    duration: '5 h',
    difficulty: 'Avancé',
    objectives: [
      'Identifier le degré et les coefficients d’un polynôme et identifier deux polynômes égaux',
      'Montrer que a est racine de P(x) si et seulement si P(x) est factorisable par (x − a)',
      'Effectuer la division euclidienne d’un polynôme et simplifier une fraction rationnelle avec son domaine'
    ],
    memo: [
      'Deux polynômes sont égaux <=> ils ont même degré et mêmes coefficients de même rang.',
      'P(a) = 0 <=> il existe un polynôme Q(x) tel que P(x) = (x − a)·Q(x).',
      'Fraction rationnelle P(x)/Q(x) : définie là où Q(x) ≠ 0 ; signe étudié par tableau de signes.'
    ],
    sections: [
      {
        title: '1. Polynômes et théorème de factorisation',
        body: [
          'Un polynôme P(x) de degré n s’écrit a_n x^n + ... + a_1 x + a_0 avec a_n ≠ 0. Un réel a est un zéro (ou racine) de P si P(a) = 0.',
          'Théorème fondamental : a est racine de P(x) si et seulement si (x − a) divise P(x), c’est-à-dire P(x) = (x − a)·Q(x) avec deg(Q) = deg(P) − 1. On trouve Q(x) par identification des coefficients, par la méthode de Horner ou par division euclidienne.'
        ],
        table: {
          headers: ['Méthode pour trouver Q(x)', 'Principe'],
          rows: [
            ['Identification', 'Développer (x − a)(bx² + cx + d) et égaler les coefficients à P(x)'],
            ['Division euclidienne', 'Poser la division de P(x) par (x − a) comme pour les entiers'],
            ['Schéma de Horner', 'Tableau rapide de calcul des coefficients du quotient et du reste P(a)']
          ]
        }
      },
      {
        title: '2. Division euclidienne de polynômes',
        body: [
          'Pour tous polynômes A(x) et B(x) ≠ 0, il existe un unique quotient Q(x) et un unique reste R(x) tels que A(x) = B(x)·Q(x) + R(x) avec R = 0 ou deg(R) < deg(B). Lorsque B(x) = x − a, le reste est la constante R = A(a).'
        ]
      },
      {
        title: '3. Fractions rationnelles',
        body: [
          'Une fraction rationnelle f(x) = P(x)/Q(x) n’est définie que pour Q(x) ≠ 0. On ne simplifie un facteur commun (x − a) qu’après avoir précisé le domaine de définition initial ! Pour résoudre f(x) ≥ 0, on factorise P et Q puis on dresse un tableau de signes.'
        ],
        callout: {
          type: 'warning',
          title: 'Domaine avant simplification',
          text: 'Dans f(x) = (x² − 1)/(x − 1), on précise d’abord D_f = R \\ {1}, PUIS on simplifie f(x) = x + 1 pour tout x ≠ 1.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-14-1',
        title: 'Exercice 1 : Factoriser un polynôme de degré 3',
        prompt: 'Soit P(x) = x³ − 4x² + x + 6. Vérifiez que −1 est racine, puis factorisez complètement P(x).',
        solution: 'P(−1) = −1 − 4 − 1 + 6 = 0. Par identification : P(x) = (x + 1)(x² − 5x + 6). Le trinôme x² − 5x + 6 a pour racines 2 et 3. Donc P(x) = (x + 1)(x − 2)(x − 3).'
      },
      {
        id: 'ex-2nde-maths-14-2',
        title: 'Exercice 2 : Reste sans poser la division',
        prompt: 'Quel est le reste de la division de A(x) = 2x³ − 5x + 1 par (x − 2) ?',
        solution: 'Le reste vaut A(2) = 2(8) − 5(2) + 1 = 16 − 10 + 1 = 7.'
      },
      {
        id: 'ex-2nde-maths-14-3',
        title: 'Exercice 3 : Inéquation rationnelle',
        prompt: 'Résolvez (x + 2) / (x − 3) ≤ 0.',
        solution: 'Valeur interdite : x = 3. Racine du numérateur : x = −2. Le tableau de signes donne le quotient négatif ou nul sur [−2 ; 3[.'
      }
    ],
    quiz: [
      {
        question: 'Si P(2) = 0 pour un polynôme P(x) de degré 3, alors P(x) est factorisable par :',
        options: ['x + 2', 'x − 2', 'x² + 2', '2x'],
        correctIndex: 1,
        explanation: 'a est racine <=> (x − a) divise P(x).'
      },
      {
        question: 'Quel est le reste de la division euclidienne de P(x) par (x − a) ?',
        options: ['P(0)', 'P(a)', 'P(−a)', '0 toujours'],
        correctIndex: 1,
        explanation: 'En posant x = a dans P(x) = (x − a)Q(x) + R, on trouve R = P(a).'
      },
      {
        question: 'Quel est le degré du produit d’un polynôme de degré 2 par un polynôme de degré 3 ?',
        options: ['5', '6', '3', '1'],
        correctIndex: 0,
        explanation: 'Les degrés s’additionnent : 2 + 3 = 5.'
      },
      {
        question: 'Dans (x + 1)/(x − 4) ≥ 0, la valeur x = 4 est :',
        options: ['Une solution incluse', 'Une valeur interdite exclue', 'Une racine double', 'Le sommet'],
        correctIndex: 1,
        explanation: 'Un dénominateur ne peut jamais s’annuler.'
      }
    ],
    lexicon: [
      { term: 'Polynôme', definition: 'Somme finie de monômes de la forme a_k x^k.' },
      { term: 'Racine (zéro)', definition: 'Valeur a annulant un polynôme : P(a) = 0.' },
      { term: 'Division euclidienne', definition: 'Décomposition A(x) = B(x)Q(x) + R(x) avec deg(R) < deg(B).' },
      { term: 'Fraction rationnelle', definition: 'Quotient de deux polynômes P(x)/Q(x) défini pour Q(x) ≠ 0.' }
    ]
  },
  {
    id: '2nde-maths-15-statistique',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'L & S',
    title: 'Statistique',
    subtitle: 'Consolidation des séries regroupées en classes, moyenne, médiane, quartiles, variance et écart-type.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Calculer les indicateurs de position (mode, médiane, quartiles, moyenne) pour des séries discrètes ou en classes',
      'Calculer et interpréter les indicateurs de dispersion (étendue, écart interquartile, variance, écart-type)',
      'Tracer et exploiter un histogramme ou un polygone des effectifs cumulés croissants'
    ],
    memo: [
      'Moyenne : x̄ = (Σ n_i · x_i) / N (pour des classes, x_i est le centre de chaque classe).',
      'Variance : V = [Σ n_i · (x_i − x̄)²] / N = [Σ n_i · x_i²] / N − x̄² (formule de König-Huygens).',
      'Écart-type : σ = sqrt(V) -> mesure la dispersion moyenne autour de x̄.'
    ],
    sections: [
      {
        title: '1. Indicateurs de position : moyenne, mode, médiane, quartiles',
        body: [
          'Dans une série statistique d’effectif total N, la moyenne x̄ = (1/N) Σ n_i x_i donne l’ordre de grandeur central. La classe modale (ou mode) est la valeur d’effectif (ou de densité) maximal.',
          'La médiane Me partage la série ordonnée en deux moitiés (50 % en dessous, 50 % au-dessus). Le premier quartile Q1 (25 %) et le troisième quartile Q3 (75 %) encadrent la moitié centrale des observations.'
        ],
        table: {
          headers: ['Indicateur', 'Rôle', 'Formule / Lecture'],
          rows: [
            ['Moyenne x̄', 'Position centrale', '(Σ n_i x_i) / N'],
            ['Médiane Me', 'Partage en 50 % / 50 %', 'Polygone des fréquences cumulées à 0,5'],
            ['Écart interquartile', 'Dispersion centrale robuste', 'Q3 − Q1'],
            ['Variance V & Écart-type σ', 'Dispersion autour de x̄', 'V = (Σ n_i x_i²)/N − x̄² ; σ = sqrt(V)']
          ]
        }
      },
      {
        title: '2. Indicateurs de dispersion : variance et écart-type',
        body: [
          'Deux classes peuvent avoir la même moyenne de 12/20 tout en étant très différentes : l’une homogène (notes entre 10 et 14), l’autre très dispersée (notes entre 2 et 19).',
          'Pour mesurer cette dispersion, on calcule la variance V = (1/N) Σ n_i (x_i − x̄)² — ou plus rapidement par König-Huygens : V = (1/N) Σ n_i x_i² − x̄² — puis l’écart-type σ = sqrt(V), qui s’exprime dans la même unité que les données.'
        ]
      },
      {
        title: '3. Séries regroupées en classes et interpolation',
        body: [
          'Lorsque les données sont regroupées par classes [a_i ; a_{i+1}[, on représente la série par un histogramme (aire proportionnelle à l’effectif) et on lit graphiquement Me, Q1, Q3 sur le polygone des fréquences cumulées croissantes (ou par interpolation linéaire).'
        ],
        callout: {
          type: 'tip',
          title: 'Formule rapide de la variance',
          text: 'La formule V = (Σ n_i x_i²)/N − x̄² évite les erreurs d’arrondi de (x_i − x̄)² dans les tableaux à la calculatrice.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-15-1',
        title: 'Exercice 1 : Moyenne, variance et écart-type',
        prompt: 'Notes d’un groupe : 8 (effectif 2), 10 (effectif 3), 12 (effectif 3), 14 (effectif 2). Calculez x̄, V et σ.',
        solution: 'N = 10. Σ n_i x_i = 16 + 30 + 36 + 28 = 110 => x̄ = 11. Σ n_i x_i² = 2×64 + 3×100 + 3×144 + 2×196 = 128 + 300 + 432 + 392 = 1 252. V = 1 252/10 − 11² = 125,2 − 121 = 4,2. σ = sqrt(4,2) ≈ 2,05.'
      },
      {
        id: 'ex-2nde-maths-15-2',
        title: 'Exercice 2 : Comparer deux séries',
        prompt: 'La série A a x̄ = 12 et σ = 1,2 ; la série B a x̄ = 12 et σ = 4,5. Laquelle est la plus homogène ?',
        solution: 'La série A, car son écart-type (1,2) est nettement plus faible : ses valeurs sont regroupées autour de la moyenne.'
      },
      {
        id: 'ex-2nde-maths-15-3',
        title: 'Exercice 3 : Centre de classe',
        prompt: 'Quel est le centre de la classe [10 ; 16[ utilisé pour le calcul approché de la moyenne ?',
        solution: 'c = (10 + 16)/2 = 13.'
      }
    ],
    quiz: [
      {
        question: 'Comment obtient-on l’écart-type σ à partir de la variance V ?',
        options: ['σ = V²', 'σ = sqrt(V)', 'σ = V / N', 'σ = 2·V'],
        correctIndex: 1,
        explanation: 'L’écart-type est la racine carrée positive de la variance.'
      },
      {
        question: 'Quel indicateur mesure l’étalement des 50 % centraux d’une série ?',
        options: ['L’étendue', 'L’écart interquartile Q3 − Q1', 'Le mode', 'La moyenne'],
        correctIndex: 1,
        explanation: 'Entre Q1 (25 %) et Q3 (75 %) se trouvent les 50 % centraux des données.'
      },
      {
        question: 'Quelle propriété vérifie toujours une variance V ?',
        options: ['V peut être négative', 'V ≥ 0', 'V = x̄', 'V < 1'],
        correctIndex: 1,
        explanation: 'Somme de carrés pondérés positifs, une variance est toujours supérieure ou égale à 0.'
      },
      {
        question: 'Si toutes les notes d’une classe augmentent de +2 points, que devient l’écart-type ?',
        options: ['Il augmente de +2', 'Il reste inchangé', 'Il est multiplié par 2', 'Il devient nul'],
        correctIndex: 1,
        explanation: 'Ajouter une constante décale la moyenne de +2 mais ne change pas la dispersion autour de la moyenne.'
      }
    ],
    lexicon: [
      { term: 'Variance', definition: 'Moyenne des carrés des écarts à la moyenne.' },
      { term: 'Écart-type', definition: 'Racine carrée de la variance, exprimée dans la même unité que la série.' },
      { term: 'Quartile', definition: 'Valeur partageant la série ordonnée au quart (Q1 = 25 %) ou aux trois quarts (Q3 = 75 %).' },
      { term: 'Histogramme', definition: 'Diagramme à rectangles contigus représentant une série regroupée en classes.' }
    ]
  },
  {
    id: '2nde-maths-16-proportionnalite',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'L',
    title: 'Situation de proportionnalité (Série L)',
    subtitle: 'Pourcentages d’évolution, coefficients multiplicateurs, échelles de cartes et mouvement uniforme.',
    duration: '3 h',
    difficulty: 'Facile',
    objectives: [
      'Calculer des variations en pourcentage grâce au coefficient multiplicateur (1 ± t/100)',
      'Enchaîner deux évolutions successives et retrouver le taux global ou réciproque',
      'Résoudre des problèmes d’échelles et de vitesse moyenne / mouvement uniforme'
    ],
    memo: [
      'Augmenter de t % <=> multiplier par (1 + t/100). Diminuer de t % <=> multiplier par (1 − t/100).',
      'Deux évolutions successives : k_global = k1 × k2 (on multiplie les coefficients, on n’additionne jamais les % !).',
      'Vitesse moyenne : v = d / t ; Échelle : E = distance sur le plan / distance réelle.'
    ],
    sections: [
      {
        title: '1. Pourcentages et coefficients multiplicateurs',
        body: [
          'Passer par le coefficient multiplicateur k accélère tous les calculs commerciaux et statistiques : une hausse de 15 % revient à multiplier par 1 + 0,15 = 1,15 ; une baisse de 20 % revient à multiplier par 1 − 0,20 = 0,80.',
          'Attention : une hausse de 20 % suivie d’une baisse de 20 % ne ramène PAS au prix initial ! En effet, k = 1,20 × 0,80 = 0,96, soit une baisse globale de 4 %.'
        ],
        table: {
          headers: ['Situation', 'Coefficient / Formule', 'Exemple'],
          rows: [
            ['Hausse de t %', 'k = 1 + t/100', '+18 % (TVA) -> × 1,18'],
            ['Baisse de t %', 'k = 1 − t/100', '−25 % (solde) -> × 0,75'],
            ['Évolutions successives', 'k_global = k1 × k2', '+10 % puis +10 % -> × 1,21 (+21 %)'],
            ['Mouvement uniforme', 'd = v · t', '80 km/h pendant 1 h 30 = 120 km']
          ]
        }
      },
      {
        title: '2. Échelles et plans',
        body: [
          'Une carte à l’échelle 1 / 50 000 signifie que 1 cm sur la carte représente 50 000 cm = 500 m = 0,5 km en réalité. Exprimez toujours les deux longueurs dans la même unité avant de calculer.'
        ]
      },
      {
        title: '3. Mouvement uniforme et vitesse moyenne',
        body: [
          'Dans un mouvement uniforme, la distance parcourue d est proportionnelle à la durée t : d = v · t. Pensez à convertir les minutes en heures décimales (ex. 2 h 15 min = 2,25 h) et retenez que 1 m/s = 3,6 km/h.'
        ],
        callout: {
          type: 'warning',
          title: 'Piège des minutes en heures',
          text: '1 h 30 min = 1,5 h (et non 1,30 h !) ; 1 h 45 min = 1,75 h.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-16-1',
        title: 'Exercice 1 : Évolutions successives',
        prompt: 'Un sac coûte 12 000 FCFA. Son prix augmente de 10 % puis baisse de 10 %. Quel est le prix final ?',
        solution: 'Prix final = 12 000 × 1,10 × 0,90 = 12 000 × 0,99 = 11 880 FCFA (baisse globale de 1 %).'
      },
      {
        id: 'ex-2nde-maths-16-2',
        title: 'Exercice 2 : Retrouver le prix initial',
        prompt: 'Après une remise de 20 %, une paire de chaussures coûte 16 000 FCFA. Quel était son prix avant remise ?',
        solution: 'P_initial × 0,80 = 16 000 => P_initial = 16 000 / 0,80 = 20 000 FCFA.'
      },
      {
        id: 'ex-2nde-maths-16-3',
        title: 'Exercice 3 : Échelle et vitesse',
        prompt: 'Sur une carte au 1/200 000, deux villes sont séparées de 12 cm. Quelle est la distance réelle en km ?',
        solution: 'd_réelle = 12 × 200 000 = 2 400 000 cm = 24 000 m = 24 km.'
      }
    ],
    quiz: [
      {
        question: 'Par quel coefficient multiplie-t-on une quantité qui augmente de 12 % ?',
        options: ['0,12', '1,12', '0,88', '12'],
        correctIndex: 1,
        explanation: '1 + 12/100 = 1,12.'
      },
      {
        question: 'Quel est le taux global de deux hausses successives de 10 % ?',
        options: ['+20 %', '+21 %', '+100 %', '+19 %'],
        correctIndex: 1,
        explanation: '1,10 × 1,10 = 1,21, soit +21 %.'
      },
      {
        question: 'Combien d’heures décimales représente 2 h 15 min ?',
        options: ['2,15 h', '2,25 h', '2,5 h', '2,3 h'],
        correctIndex: 1,
        explanation: '15 min = 15/60 h = 0,25 h, donc 2,25 h.'
      },
      {
        question: 'Sur un plan à l’échelle 1/1 000, une longueur réelle de 50 m mesure :',
        options: ['5 cm', '50 cm', '0,5 cm', '500 cm'],
        correctIndex: 0,
        explanation: '50 m = 5 000 cm ; 5 000 / 1 000 = 5 cm.'
      }
    ],
    lexicon: [
      { term: 'Coefficient multiplicateur', definition: 'Nombre k = 1 ± t/100 par lequel on multiplie une grandeur lors d’une évolution.' },
      { term: 'Échelle', definition: 'Rapport entre une dimension sur un plan et la dimension réelle dans la même unité.' },
      { term: 'Taux réciproque', definition: 'Taux d’évolution annulant une variation précédente (k\' = 1/k).' },
      { term: 'Mouvement uniforme', definition: 'Mouvement à vitesse constante où distance et durée sont proportionnelles.' }
    ]
  },
  {
    id: '2nde-maths-17-lectures-graphiques',
    classId: 'seconde',
    subjectId: 'mathematiques',
    series: 'L',
    title: 'Lectures graphiques et interpolation linéaire (Série L)',
    subtitle: 'Représenter des données, interpréter une courbe, lire images/antécédents et pratiquer l’interpolation linéaire.',
    duration: '3 h',
    difficulty: 'Facile',
    objectives: [
      'Lire graphiquement des images, des antécédents, un maximum/minimum et des intervalles de variation',
      'Interpréter des courbes issues de situations concrètes (économie, démographie, physique)',
      'Calculer une valeur intermédiaire par interpolation linéaire entre deux points connus'
    ],
    memo: [
      'Image de x_0 : partir de x_0 sur (Ox), rejoindre la courbe, lire sur (Oy).',
      'Antécédents de y_0 : partir de y_0 sur (Oy), tracer l’horizontale, lire les abscisses sur (Ox).',
      'Interpolation linéaire entre (x1, y1) et (x2, y2) : y = y1 + [(y2 − y1)/(x2 − x1)]·(x − x1).'
    ],
    sections: [
      {
        title: '1. Lire et interpréter un graphique',
        body: [
          'Face à une courbe, commencez toujours par lire le titre, la grandeur et l’unité de chaque axe (abscisses et ordonnées) ainsi que les graduations.',
          'On lit directement l’image f(a) en partant de a sur l’axe horizontal, tandis que les antécédents d’un nombre k se lisent en repérant toutes les intersections de la droite horizontale y = k avec la courbe (il peut y en avoir 0, 1 ou plusieurs).'
        ]
      },
      {
        title: '2. Variations et comparaison de deux courbes',
        body: [
          'La lecture visuelle permet de décrire l’évolution d’un phénomène (croissance, palier, décroissance, pic maximal) et de comparer deux offres ou évolutions : là où la courbe C_f est au-dessus de C_g, on a f(x) > g(x) ; leurs points d’intersection donnent les solutions de f(x) = g(x).'
        ],
        table: {
          headers: ['Question posée', 'Méthode graphique'],
          rows: [
            ['Lire f(3)', 'Abscisse 3 -> courbe -> lire l’ordonnée'],
            ['Antécédents de 5', 'Ordonnée 5 -> horizontale y = 5 -> lire les abscisses'],
            ['Résoudre f(x) = g(x)', 'Abscisses des points d’intersection de C_f et C_g'],
            ['Estimer entre deux points', 'Interpolation linéaire (segment joignant les deux points)']
          ]
        }
      },
      {
        title: '3. L’interpolation linéaire',
        body: [
          'Lorsqu’un tableau ne donne les valeurs d’une grandeur qu’à certains instants (ex. population en 2020 et en 2025) et qu’on souhaite estimer la valeur en 2022, on assimile localement la courbe au segment reliant A(x1 ; y1) et B(x2 ; y2) : la variation est supposée régulière (taux d’accroissement constant).'
        ],
        callout: {
          type: 'tip',
          title: 'Vérification de cohérence',
          text: 'Dans une interpolation linéaire entre y1 et y2, la valeur trouvée doit toujours être comprise entre y1 et y2 !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-maths-17-1',
        title: 'Exercice 1 : Interpolation linéaire',
        prompt: 'La population d’une commune passe de 20 000 habitants en 2020 à 26 000 habitants en 2024. Estimez la population en 2021 par interpolation linéaire.',
        solution: 'Accroissement annuel moyen = (26 000 − 20 000) / (2024 − 2020) = 6 000 / 4 = 1 500 hab/an. En 2021 : 20 000 + 1×1 500 = 21 500 habitants.'
      },
      {
        id: 'ex-2nde-maths-17-2',
        title: 'Exercice 2 : Image vs Antécédent',
        prompt: 'Soit f une fonction représentée par une courbe. Peut-elle avoir deux images pour un même x ? Peut-elle avoir deux antécédents pour un même y ?',
        solution: 'Non, un réel x a au plus une image. Oui, un réel y peut avoir plusieurs antécédents (ex. y = 4 a deux antécédents −2 et 2 pour x²).'
      },
      {
        id: 'ex-2nde-maths-17-3',
        title: 'Exercice 3 : Comparer deux tarifs',
        prompt: 'Un tarif A est représenté par une droite horizontale y = 5 000 et un tarif B par y = 1 000x (x en heures). Pour quelles durées B est-il plus avantageux que A ?',
        solution: '1 000x < 5 000 <=> x < 5 heures (la droite de B est en dessous de celle de A avant x = 5).'
      }
    ],
    quiz: [
      {
        question: 'Pour trouver les antécédents de 4 sur un graphique, on trace :',
        options: ['La droite verticale x = 4', 'La droite horizontale y = 4', 'La droite y = x', 'Une parabole'],
        correctIndex: 1,
        explanation: 'Les antécédents de 4 sont les abscisses des points de la courbe d’ordonnée y = 4.'
      },
      {
        question: 'Sur quoi repose l’interpolation linéaire entre deux points A et B ?',
        options: ['On remplace la courbe entre A et B par le segment [AB]', 'On trace un cercle passant par A et B', 'On prend toujours la moyenne des ordonnées', 'On suppose la fonction constante'],
        correctIndex: 0,
        explanation: 'L’interpolation linéaire approxime la fonction par une fonction affine entre les deux points.'
      },
      {
        question: 'Si f(10) = 30 et f(14) = 50, que donne l’interpolation linéaire pour f(11) ?',
        options: ['35', '40', '45', '32'],
        correctIndex: 0,
        explanation: 'Pente = (50 − 30)/(14 − 10) = 5 ; f(11) ≈ 30 + 5×1 = 35.'
      },
      {
        question: 'Que lit-on aux points d’intersection de deux courbes C_f et C_g ?',
        options: ['Les extremums de f', 'Les solutions de l’équation f(x) = g(x)', 'Les valeurs interdites', 'L’ordonnée à l’origine'],
        correctIndex: 1,
        explanation: 'En un point commun, les deux fonctions prennent la même image : f(x) = g(x).'
      }
    ],
    lexicon: [
      { term: 'Image', definition: 'Ordonnée f(x) associée à une abscisse x donnée.' },
      { term: 'Antécédent', definition: 'Abscisse x dont l’image par f vaut un nombre donné y.' },
      { term: 'Interpolation linéaire', definition: 'Estimation d’une valeur intermédiaire en supposant une variation affine entre deux points.' },
      { term: 'Ordonnée à l’origine', definition: 'Valeur f(0) lue à l’intersection de la courbe avec l’axe vertical.' }
    ]
  }
];
