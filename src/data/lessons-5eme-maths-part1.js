export const LESSONS_5EME_MATHS_PART1 = [
  {
    id: '5eme-maths-01-puissances',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 1 : Puissances',
    title: 'Puissances dans D',
    description: 'Notation puissance d’un nombre décimal positif, exposants particuliers, règles de calcul sur les puissances et priorités opératoires.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Puissances', 'Exposant', 'Priorités opératoires', 'Calcul numérique'],
    objectives: [
      'Écrire un produit de facteurs égaux sous la forme d’une puissance a^n.',
      'Calculer la puissance d’un nombre décimal positif, y compris pour n = 0 et n = 1.',
      'Appliquer les règles de calcul : produit de puissances, puissance d’un produit, puissance d’une puissance.',
      'Respecter les priorités opératoires dans une suite de calculs comportant des puissances.'
    ],
    prerequisites: [
      'Multiplier des nombres décimaux positifs.',
      'Respecter les priorités opératoires (parenthèses, multiplications/divisions, additions/soustractions).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Définition et vocabulaire d’une puissance',
        paragraphs: [
          'Lorsqu’un même nombre décimal positif est multiplié plusieurs fois par lui-même, on utilise une écriture abrégée appelée puissance.',
          'Par exemple, si une coopérative scolaire de Thiès double sa réserve de cahiers chaque mois pendant 4 mois à partir de 1 cahier, le nombre de cahiers vaut 2 × 2 × 2 × 2 = 2^4 = 16.'
        ],
        formula: 'a^n = a × a × ... × a (n facteurs égaux, pour n ≥ 2) ; a^1 = a ; a^0 = 1 (pour a ≠ 0)',
        callouts: [
          {
            type: 'definition',
            title: 'Notation a^n',
            body: 'Soit a un nombre décimal positif et n un entier naturel. Dans l’écriture a^n (lue « a exposant n »), a est la base et n est l’exposant. Par convention, a^1 = a et si a ≠ 0, a^0 = 1.'
          },
          {
            type: 'attention',
            title: 'Erreur fréquente : confondre a^n et a × n',
            body: '2^3 ne vaut pas 2 × 3 = 6 ! 2^3 signifie 2 × 2 × 2 = 8. De même, 0,5^2 = 0,5 × 0,5 = 0,25 et non 1.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Puissances de 10 et cas particuliers',
        paragraphs: [
          'Les puissances de 10 permettent d’écrire rapidement de grands nombres. Pour tout entier naturel n non nul, 10^n est égal au chiffre 1 suivi de n zéros.',
          'On appelle aussi a^2 le « carré de a » et a^3 le « cube de a », en référence à l’aire d’un carré de côté a et au volume d’un cube d’arête a.'
        ],
        table: {
          headers: ['Écriture', 'Signification', 'Valeur décimale'],
          rows: [
            ['10^0', 'Convention (base non nulle)', '1'],
            ['10^1', '10', '10'],
            ['10^2', '10 × 10', '100'],
            ['10^4', '10 × 10 × 10 × 10', '10 000'],
            ['0,3^2', '0,3 × 0,3', '0,09']
          ]
        },
        callouts: [
          {
            type: 'exemple',
            title: 'Application concrète',
            body: 'Un réservoir cubique d’arête 1,2 m utilisé dans un jardin maraîcher à Saint-Louis a un volume V = 1,2^3 = 1,2 × 1,2 × 1,2 = 1,728 m³.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Règles de calcul et priorités opératoires',
        paragraphs: [
          'Pour calculer plus vite sans tout développer, on utilise trois propriétés fondamentales valables pour tous nombres décimaux positifs a et b et tous entiers naturels m et n.',
          'Dans une expression numérique sans parenthèses, les puissances sont prioritaires sur les multiplications et divisions, qui elles-mêmes sont prioritaires sur les additions et soustractions.'
        ],
        formula: 'a^m × a^n = a^(m+n)  |  (a × b)^n = a^n × b^n  |  (a^m)^n = a^(m×n)',
        callouts: [
          {
            type: 'propriete',
            title: 'Les trois propriétés à retenir',
            body: '1) Produit de deux puissances de même base : on garde la base et on additionne les exposants. 2) Puissance d’un produit : on distribue l’exposant à chaque facteur. 3) Puissance d’une puissance : on garde la base et on multiplie les exposants.'
          },
          {
            type: 'methode',
            title: 'Ordre de priorité dans un calcul',
            body: '1. Parenthèses d’abord → 2. Puissances → 3. Multiplications et divisions (de gauche à droite) → 4. Additions et soustractions.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quelle est la valeur de 3^4 ?',
        options: ['12', '64', '81', '34'],
        correctIndex: 2,
        explanation: '3^4 = 3 × 3 × 3 × 3 = 9 × 9 = 81.'
      },
      {
        id: 'q2',
        question: 'À quoi est égal 5^2 × 5^3 ?',
        options: ['5^6', '5^5', '25^5', '25^6'],
        correctIndex: 1,
        explanation: 'On additionne les exposants pour une même base : 5^2 × 5^3 = 5^(2+3) = 5^5.'
      },
      {
        id: 'q3',
        question: 'Combien vaut 2 + 3 × 4^2 ?',
        options: ['80', '50', '146', '26'],
        correctIndex: 1,
        explanation: 'La puissance d’abord : 4^2 = 16. Puis la multiplication : 3 × 16 = 48. Enfin l’addition : 2 + 48 = 50.'
      },
      {
        id: 'q4',
        question: 'Quelle est la valeur de (2,5)^0 ?',
        options: ['0', '2,5', '1', '0,25'],
        correctIndex: 2,
        explanation: 'Tout nombre non nul élevé à la puissance 0 est égal à 1.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Calculer des puissances simples',
        statement: 'Calculer : A = 4^3 ; B = 0,2^3 ; C = 10^5 ; D = 17^0 ; E = (1,5)^2.',
        solution: 'A = 4 × 4 × 4 = 64.\nB = 0,2 × 0,2 × 0,2 = 0,008.\nC = 100 000.\nD = 1.\nE = 1,5 × 1,5 = 2,25.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Simplifier avec les propriétés',
        statement: 'Écrire sous la forme d’une seule puissance : F = 7^4 × 7^5 ; G = (3^2)^4 ; H = 2^3 × 5^3.',
        solution: 'F = 7^(4+5) = 7^9.\nG = 3^(2×4) = 3^8.\nH = (2 × 5)^3 = 10^3 (= 1 000).'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Priorités opératoires',
        statement: 'Calculer étape par étape : K = 5 × 2^3 - (3 + 1)^2.',
        solution: '1. Parenthèse : (3 + 1) = 4, donc K = 5 × 2^3 - 4^2.\n2. Puissances : 2^3 = 8 et 4^2 = 16, donc K = 5 × 8 - 16.\n3. Multiplication : 5 × 8 = 40.\n4. Soustraction : K = 40 - 16 = 24.'
      }
    ],
    memo: [
      'a^n = a × a × ... × a (n fois).',
      'a^1 = a et a^0 = 1 (si a ≠ 0).',
      'a^m × a^n = a^(m+n) et (a^m)^n = a^(m×n).',
      '(a × b)^n = a^n × b^n.',
      'Priorité : parenthèses → puissances → × et ÷ → + et -.'
    ],
    lexicon: [
      { term: 'Base', def: 'Le nombre répété dans une puissance (a dans a^n).' },
      { term: 'Exposant', def: 'Le nombre entier qui indique combien de fois la base est multipliée par elle-même (n dans a^n).' },
      { term: 'Carré', def: 'Puissance d’exposant 2 (a^2).' },
      { term: 'Cube', def: 'Puissance d’exposant 3 (a^3).' }
    ]
  },
  {
    id: '5eme-maths-02-multiples-diviseurs',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 2 : Arithmétique dans N',
    title: 'Multiples et diviseurs',
    description: 'Division euclidienne, nombres premiers, décomposition en facteurs premiers, PPCM et PGCD de deux entiers naturels.',
    duration: '10 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Division euclidienne', 'Nombres premiers', 'PGCD', 'PPCM'],
    objectives: [
      'Effectuer une division euclidienne et écrire l’égalité a = b × q + r avec r < b.',
      'Reconnaître un nombre premier et décomposer un entier en produit de facteurs premiers.',
      'Déterminer le PPCM et le PGCD de deux entiers naturels.',
      'Résoudre des problèmes de partage équitable et de périodicité.'
    ],
    prerequisites: [
      'Connaître les tables de multiplication.',
      'Utiliser les critères de divisibilité par 2, 3, 5, 9 et 10.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Division euclidienne, multiples et diviseurs',
        paragraphs: [
          'Dans l’ensemble N des entiers naturels, effectuer la division euclidienne d’un dividende a par un diviseur b non nul consiste à trouver le quotient entier q et le reste r tels que a = b × q + r avec 0 ≤ r < b.',
          'Lorsque le reste r vaut 0, on dit que a est un multiple de b, ou encore que b est un diviseur de a.'
        ],
        formula: 'a = b × q + r   avec   0 ≤ r < b',
        callouts: [
          {
            type: 'exemple',
            title: 'Partage de cahiers à Kaolack',
            body: 'On répartit 157 cahiers en paquets de 12. On trouve 157 = 12 × 13 + 1. On peut faire 13 paquets complets et il reste 1 cahier. Comme r = 1 ≠ 0, 12 n’est pas un diviseur de 157.'
          },
          {
            type: 'attention',
            title: 'Condition sur le reste',
            body: 'Le reste r doit toujours être strictement inférieur au diviseur b. Si tu obtiens r ≥ b, ton quotient q est trop petit !'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Nombres premiers et décomposition en facteurs premiers',
        paragraphs: [
          'Un nombre entier naturel est dit premier s’il admet exactement deux diviseurs : 1 et lui-même. Attention : 1 n’est pas premier car il n’a qu’un seul diviseur (1).',
          'Les premiers nombres premiers sont : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31...'
        ],
        table: {
          headers: ['Nombre', 'Diviseurs', 'Premier ?'],
          rows: [
            ['1', '1', 'Non (un seul diviseur)'],
            ['2', '1 ; 2', 'Oui (seul nombre premier pair)'],
            ['15', '1 ; 3 ; 5 ; 15', 'Non (composé : 3 × 5)'],
            ['19', '1 ; 19', 'Oui']
          ]
        },
        callouts: [
          {
            type: 'methode',
            title: 'Décomposer en produit de facteurs premiers',
            body: 'On divise successivement le nombre par les plus petits nombres premiers possibles (2, puis 3, puis 5, puis 7...) jusqu’à obtenir 1. Exemple pour 60 : 60 ÷ 2 = 30 ; 30 ÷ 2 = 15 ; 15 ÷ 3 = 5 ; 5 ÷ 5 = 1. Donc 60 = 2^2 × 3 × 5.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. PPCM et PGCD de deux entiers naturels',
        paragraphs: [
          'Le Plus Grand Commun Diviseur (PGCD) de deux entiers a et b est le plus grand entier qui divise à la fois a et b. Il sert notamment à simplifier des fractions ou à réaliser des partages maximaux sans reste.',
          'Le Plus Petit Commun Multiple (PPCM) de deux entiers non nuls a et b est le plus petit multiple commun non nul à a et b. Il sert à trouver quand deux événements périodiques se produisent en même temps.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Calculer PGCD et PPCM avec la décomposition',
            body: 'Pour le PGCD : on prend uniquement les facteurs premiers communs affectés du plus petit exposant. Pour le PPCM : on prend tous les facteurs premiers présents dans au moins une décomposition, affectés du plus grand exposant.'
          },
          {
            type: 'exemple',
            title: 'Avec 36 = 2^2 × 3^2 et 60 = 2^2 × 3 × 5',
            body: 'PGCD(36 ; 60) = 2^2 × 3 = 12. PPCM(36 ; 60) = 2^2 × 3^2 × 5 = 180.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Lequel de ces nombres est premier ?',
        options: ['1', '21', '29', '51'],
        correctIndex: 2,
        explanation: '1 n’a qu’un diviseur ; 21 = 3 × 7 ; 51 = 3 × 17 ; 29 n’est divisible que par 1 et 29.'
      },
      {
        id: 'q2',
        question: 'Quelle égalité traduit la division euclidienne de 89 par 7 ?',
        options: ['89 = 7 × 11 + 12', '89 = 7 × 12 + 5', '89 = 7 × 13 - 2', '89 = 5 × 17 + 4'],
        correctIndex: 1,
        explanation: '7 × 12 = 84 et 89 - 84 = 5. Comme 0 ≤ 5 < 7, l’égalité est bien 89 = 7 × 12 + 5.'
      },
      {
        id: 'q3',
        question: 'Quelle est la décomposition en facteurs premiers de 84 ?',
        options: ['4 × 21', '2^2 × 3 × 7', '2 × 3 × 14', '2^3 × 3 × 7'],
        correctIndex: 1,
        explanation: '84 = 2 × 42 = 2 × 2 × 21 = 2^2 × 3 × 7.'
      },
      {
        id: 'q4',
        question: 'Que vaut PGCD(24 ; 36) ?',
        options: ['6', '12', '72', '4'],
        correctIndex: 1,
        explanation: '24 = 2^3 × 3 et 36 = 2^2 × 3^2. Le PGCD vaut 2^2 × 3 = 12.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Décomposition en facteurs premiers',
        statement: 'Décomposer 72 et 108 en produit de facteurs premiers.',
        solution: '72 = 2 × 36 = 2 × 2 × 18 = 2 × 2 × 2 × 9 = 2^3 × 3^2.\n108 = 2 × 54 = 2 × 2 × 27 = 2^2 × 3^3.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Partage maximal (PGCD)',
        statement: 'Une commerçante de Ziguinchor dispose de 72 mangues et 108 oranges. Elle veut composer le plus grand nombre possible de paniers identiques utilisant tous les fruits. Combien de paniers fera-t-elle et quelle sera la composition de chaque panier ?',
        solution: 'Le nombre de paniers divise 72 et 108 et doit être maximal : c’est PGCD(72 ; 108).\nAvec 72 = 2^3 × 3^2 et 108 = 2^2 × 3^3, PGCD(72 ; 108) = 2^2 × 3^2 = 36 paniers.\nChaque panier contiendra 72 ÷ 36 = 2 mangues et 108 ÷ 36 = 3 oranges.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Rencontre de deux cars (PPCM)',
        statement: 'À la gare routière, un car part vers Mbour toutes les 18 minutes et un autre part vers Thiès toutes les 24 minutes. S’ils partent ensemble à 8 h 00, à quelle heure partiront-ils de nouveau ensemble ?',
        solution: 'On cherche PPCM(18 ; 24).\n18 = 2 × 3^2 et 24 = 2^3 × 3, donc PPCM(18 ; 24) = 2^3 × 3^2 = 72 minutes (soit 1 h 12 min).\nIls repartiront ensemble à 8 h 00 + 1 h 12 min = 9 h 12.'
      }
    ],
    memo: [
      'Division euclidienne : a = b × q + r avec 0 ≤ r < b.',
      'Un nombre premier a exactement 2 diviseurs (1 et lui-même).',
      'PGCD : facteurs communs avec le plus petit exposant.',
      'PPCM : tous les facteurs avec le plus grand exposant.'
    ],
    lexicon: [
      { term: 'Dividende / Diviseur', def: 'Dans a = b × q + r, a est le dividende et b est le diviseur.' },
      { term: 'Nombre premier', def: 'Entier naturel supérieur ou égal à 2 qui n’est divisible que par 1 et par lui-même.' },
      { term: 'PGCD', def: 'Plus Grand Commun Diviseur de deux entiers.' },
      { term: 'PPCM', def: 'Plus Petit Commun Multiple non nul de deux entiers.' }
    ]
  },
  {
    id: '5eme-maths-03-fractions',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 3 : Nombres en écriture fractionnaire',
    title: 'Les fractions',
    description: 'Simplification de fractions, comparaison, réduction au même dénominateur, addition, soustraction et multiplication de fractions.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Fractions', 'Simplification', 'Dénominateur commun', 'Opérations'],
    objectives: [
      'Simplifier une fraction jusqu’à la rendre irréductible à l’aide du PGCD ou des critères de divisibilité.',
      'Comparer deux fractions en les réduisant au même dénominateur ou en les comparant à 1.',
      'Additionner, soustraire et multiplier des fractions.'
    ],
    prerequisites: [
      'Comprendre la notion de fraction vue en 6ème.',
      'Calculer le PPCM et le PGCD de deux entiers.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Égalité et simplification de fractions',
        paragraphs: [
          'On ne change pas la valeur d’une fraction en multipliant ou en divisant son numérateur et son dénominateur par un même nombre non nul.',
          'Simplifier une fraction consiste à diviser le numérateur et le dénominateur par un même diviseur commun supérieur à 1. Lorsqu’on divise par leur PGCD, on obtient une fraction irréductible.'
        ],
        formula: '(a × k) / (b × k) = a / b   (avec b ≠ 0 et k ≠ 0)',
        callouts: [
          {
            type: 'exemple',
            title: 'Rendre irréductible 36/60',
            body: 'PGCD(36 ; 60) = 12. En divisant numérateur et dénominateur par 12, on obtient 36/60 = 3/5.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Comparer deux fractions',
        paragraphs: [
          'Pour comparer deux fractions, on peut utiliser trois méthodes selon le cas : comparer à l’unité 1, réduire au même dénominateur, ou comparer les numérateurs s’ils ont le même dénominateur.',
          'Une fraction a/b (b > 0) est inférieure à 1 si a < b, égale à 1 si a = b, et supérieure à 1 si a > b.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Comparer 5/6 et 7/9',
            body: 'Le PPCM de 6 et 9 est 18. On écrit 5/6 = 15/18 et 7/9 = 14/18. Comme 15 > 14, on a 5/6 > 7/9.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Addition, soustraction et multiplication de fractions',
        paragraphs: [
          'Pour additionner ou soustraire deux fractions, il faut d’abord qu’elles aient le même dénominateur. On garde ce dénominateur commun et on additionne (ou soustrait) les numérateurs.',
          'Pour multiplier deux fractions, il n’est pas nécessaire de les mettre au même dénominateur : on multiplie les numérateurs entre eux et les dénominateurs entre eux.'
        ],
        formula: 'a/d + b/d = (a + b)/d   |   (a/b) × (c/d) = (a × c) / (b × d)',
        callouts: [
          {
            type: 'attention',
            title: 'Ne jamais additionner les dénominateurs',
            body: '1/2 + 1/3 n’est pas égal à 2/5 ! Il faut réduire au dénominateur 6 : 3/6 + 2/6 = 5/6.'
          },
          {
            type: 'tip',
            title: 'Astuce pour la multiplication',
            body: 'Avant de multiplier, simplifie en croix si possible ! Par exemple, (4/9) × (3/8) = (4×3)/(9×8) = (1×1)/(3×2) = 1/6.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quelle est la forme irréductible de 24/36 ?',
        options: ['12/18', '4/6', '2/3', '6/9'],
        correctIndex: 2,
        explanation: 'En divisant 24 et 36 par leur PGCD 12, on obtient 2/3.'
      },
      {
        id: 'q2',
        question: 'Quelle fraction est la plus grande entre 3/4 et 5/8 ?',
        options: ['5/8', '3/4', 'Elles sont égales', 'On ne peut pas savoir'],
        correctIndex: 1,
        explanation: '3/4 = 6/8, et 6/8 > 5/8.'
      },
      {
        id: 'q3',
        question: 'Combien vaut 2/5 + 1/10 ?',
        options: ['3/15', '3/10', '5/10 = 1/2', '2/50'],
        correctIndex: 2,
        explanation: '2/5 = 4/10, donc 4/10 + 1/10 = 5/10 = 1/2.'
      },
      {
        id: 'q4',
        question: 'Combien vaut (3/5) × (10/9) ?',
        options: ['2/3', '30/45', '13/14', '6/15'],
        correctIndex: 0,
        explanation: '(3 × 10) / (5 × 9) = 30/45 = 2/3 (en simplifiant par 15).'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Simplifier et comparer',
        statement: 'Simplifier 45/75 puis comparer 45/75 et 7/10.',
        solution: '45/75 = (45÷15)/(75÷15) = 3/5.\nOr 3/5 = 6/10, et 6/10 < 7/10, donc 45/75 < 7/10.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Calculer des sommes et produits',
        statement: 'Calculer et simplifier : A = 5/6 - 1/4 ; B = 7/12 × 8/21.',
        solution: 'A = 10/12 - 3/12 = 7/12.\nB = (7 × 8)/(12 × 21) = (1 × 2)/(3 × 3) = 2/9.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Budget familial',
        statement: 'Un ménage à Dakar consacre 2/5 de son revenu mensuel à la nourriture et 1/4 au loyer. Quelle fraction du revenu reste-t-il pour les autres dépenses ?',
        solution: 'Part dépensée : 2/5 + 1/4 = 8/20 + 5/20 = 13/20.\nPart restante : 1 - 13/20 = 20/20 - 13/20 = 7/20.'
      }
    ],
    memo: [
      'Simplifier une fraction : diviser haut et bas par un même diviseur commun (idéalement le PGCD).',
      'Addition / Soustraction : réduire d’abord au même dénominateur.',
      'Multiplication : multiplier les numérateurs entre eux et les dénominateurs entre eux.'
    ],
    lexicon: [
      { term: 'Fraction irréductible', def: 'Fraction dont le numérateur et le dénominateur n’ont que 1 pour diviseur commun.' },
      { term: 'Dénominateur commun', def: 'Multiple commun aux dénominateurs de plusieurs fractions pour pouvoir les comparer ou les additionner.' }
    ]
  },
  {
    id: '5eme-maths-04-proportionnalite',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 4 : Proportionnalité',
    title: 'La proportionnalité',
    description: 'Tableau de proportionnalité, coefficient de proportionnalité, produit en croix, pourcentages, échelles et vitesse moyenne.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Proportionnalité', 'Pourcentage', 'Échelle', 'Vitesse moyenne'],
    objectives: [
      'Reconnaître une situation de proportionnalité et calculer le coefficient de proportionnalité.',
      'Compléter un tableau de proportionnalité à l’aide de la linéarité ou du produit en croix.',
      'Appliquer un pourcentage, utiliser une échelle et calculer une vitesse moyenne.'
    ],
    prerequisites: [
      'Maîtriser la multiplication et la division des nombres décimaux.',
      'Connaître les unités de longueur et de durée.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Tableau et coefficient de proportionnalité',
        paragraphs: [
          'Deux grandeurs sont proportionnelles lorsque l’on obtient les valeurs de l’une en multipliant toujours les valeurs de l’autre par un même nombre non nul, appelé coefficient de proportionnalité.',
          'Par exemple, si 1 kg de riz coûte 450 FCFA à Saint-Louis, le prix à payer est proportionnel à la masse achetée, avec un coefficient k = 450.'
        ],
        table: {
          headers: ['Masse (kg)', '1', '3', '5', '10'],
          rows: [
            ['Prix (FCFA)', '450', '1 350', '2 250', '4 500']
          ]
        },
        callouts: [
          {
            type: 'methode',
            title: 'Calculer une quatrième proportionnelle (produit en croix)',
            body: 'Dans un tableau de proportionnalité à 4 cases (a, b sur la ligne 1 ; c, x sur la ligne 2), on a a × x = b × c, donc x = (b × c) / a.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Pourcentages',
        paragraphs: [
          'Un pourcentage est une fraction de dénominateur 100. Prendre p % d’une quantité Q revient à calculer Q × (p / 100).',
          'Inversement, pour exprimer une part A sur un total T en pourcentage, on calcule (A / T) × 100.'
        ],
        formula: 'p % de Q = Q × (p / 100)',
        callouts: [
          {
            type: 'exemple',
            title: 'Remise sur un sac scolaire',
            body: 'Un sac affiché à 8 000 FCFA bénéficie d’une réduction de 15 %. Réduction = 8 000 × 15 / 100 = 1 200 FCFA. Prix final = 8 000 - 1 200 = 6 800 FCFA.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Échelles et vitesse moyenne',
        paragraphs: [
          'Sur un plan ou une carte routière du Sénégal, les longueurs représentées sont proportionnelles aux longueurs réelles (exprimées dans la même unité). L’échelle est égale au quotient : distance sur le plan / distance réelle.',
          'Pour un mobile se déplaçant à vitesse constante, la distance parcourue d est proportionnelle à la durée t : d = v × t, où v est la vitesse moyenne.'
        ],
        formula: 'Échelle = d_plan / d_réelle (même unité)   |   v = d / t   ;   d = v × t   ;   t = d / v',
        callouts: [
          {
            type: 'exemple',
            title: 'Trajet Dakar – Thiès',
            body: 'La distance entre Dakar et Thiès est d’environ 70 km. Si une carte est à l’échelle 1 / 1 000 000, alors 70 km = 7 000 000 cm sont représentés par 7 000 000 / 1 000 000 = 7 cm sur la carte.'
          },
          {
            type: 'attention',
            title: 'Attention aux unités !',
            body: 'Pour calculer une échelle, convertis toujours les deux distances dans la même unité (souvent en cm). Pour la vitesse en km/h, la distance doit être en km et le temps en heures.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Si 4 stylos coûtent 600 FCFA, combien coûtent 7 stylos au même tarif ?',
        options: ['900 FCFA', '1 050 FCFA', '1 200 FCFA', '850 FCFA'],
        correctIndex: 1,
        explanation: '1 stylo coûte 600 ÷ 4 = 150 FCFA. Donc 7 stylos coûtent 7 × 150 = 1 050 FCFA.'
      },
      {
        id: 'q2',
        question: 'Dans une classe de 40 élèves, 24 sont des filles. Quel pourcentage représentent les filles ?',
        options: ['24 %', '40 %', '60 %', '65 %'],
        correctIndex: 2,
        explanation: '(24 / 40) × 100 = 0,6 × 100 = 60 %.'
      },
      {
        id: 'q3',
        question: 'Sur un plan à l’échelle 1/500, un segment de 6 cm représente en réalité :',
        options: ['30 m', '3 m', '300 m', '12 m'],
        correctIndex: 0,
        explanation: '6 cm × 500 = 3 000 cm = 30 m.'
      },
      {
        id: 'q4',
        question: 'Un car parcourt 180 km en 2 h 30 min. Quelle est sa vitesse moyenne ?',
        options: ['72 km/h', '90 km/h', '60 km/h', '80 km/h'],
        correctIndex: 0,
        explanation: '2 h 30 min = 2,5 h. v = 180 / 2,5 = 72 km/h.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Quatrième proportionnelle',
        statement: 'Un artisan tisse 12 mètres de tissu en 8 heures. Combien de mètres tissera-t-il en 14 heures au même rythme ?',
        solution: 'On utilise le produit en croix : x = (12 × 14) / 8 = 168 / 8 = 21 mètres.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Pourcentage de réussite',
        statement: 'Sur 150 candidats inscrits à un concours blanc, 114 ont obtenu la moyenne. Quel est le pourcentage de réussite ?',
        solution: 'Pourcentage = (114 / 150) × 100 = 0,76 × 100 = 76 %.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Échelle et vitesse',
        statement: '1) La façade d’une salle de classe mesure 9 m. Quelle longueur a-t-elle sur un plan à l’échelle 1/200 ?\n2) Un cycliste roule à 24 km/h pendant 1 h 15 min. Quelle distance parcourt-il ?',
        solution: '1) 9 m = 900 cm. Sur le plan : 900 / 200 = 4,5 cm.\n2) 1 h 15 min = 1,25 h. Distance d = 24 × 1,25 = 30 km.'
      }
    ],
    memo: [
      'Coefficient k : Ligne 2 = k × Ligne 1.',
      'p % d’une quantité Q = Q × p / 100.',
      'Échelle = distance plan / distance réelle (même unité).',
      'Vitesse : v = d / t ; d = v × t ; t = d / v.'
    ],
    lexicon: [
      { term: 'Coefficient de proportionnalité', def: 'Nombre constant par lequel on multiplie les valeurs d’une grandeur pour obtenir celles de l’autre.' },
      { term: 'Échelle', def: 'Rapport entre une longueur sur un dessin/plan et la longueur réelle correspondante.' }
    ]
  },
  {
    id: '5eme-maths-05-relatifs',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 5 : Nombres décimaux relatifs',
    title: 'Nombres décimaux relatifs',
    description: 'Repérage sur une droite graduée, distance à zéro, nombres opposés, comparaison, addition et soustraction des décimaux relatifs.',
    duration: '10 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Nombres relatifs', 'Droite graduée', 'Opposé', 'Somme algébrique'],
    objectives: [
      'Placer et lire l’abscisse d’un point sur une droite graduée.',
      'Déterminer la distance à zéro et l’opposé d’un nombre relatif, et comparer deux relatifs.',
      'Additionner et soustraire deux nombres décimaux relatifs.',
      'Calculer une somme algébrique en simplifiant les écritures.'
    ],
    prerequisites: [
      'Connaître les nombres décimaux positifs.',
      'Savoir lire une graduation régulière.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Droite graduée, distance à zéro et comparaison',
        diagram: 'relativesLine',
        paragraphs: [
          'L’ensemble D des nombres décimaux relatifs comprend les nombres positifs (précédés du signe + ou sans signe), les nombres négatifs (précédés du signe -) et zéro (à la fois positif et négatif).',
          'Sur une droite graduée munie d’une origine O (abscisse 0) et d’un sens, la distance à zéro d’un nombre est sa valeur sans son signe. Deux nombres opposés ont la même distance à zéro et des signes contraires (ex : -3,5 et +3,5).'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Règles de comparaison',
            body: '1) Tout nombre positif est supérieur à tout nombre négatif. 2) Entre deux nombres négatifs, le plus grand est celui qui a la plus petite distance à zéro (le plus proche de 0). Exemple : -2 > -7.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Addition de deux nombres relatifs',
        paragraphs: [
          'Pour additionner deux nombres relatifs de même signe, on garde le signe commun et on additionne leurs distances à zéro.',
          'Pour additionner deux nombres relatifs de signes contraires, on prend le signe de celui qui a la plus grande distance à zéro, et on soustrait la plus petite distance à zéro de la plus grande.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Exemples d’additions',
            body: '(-4,5) + (-2,5) = -7 (même signe - ; 4,5 + 2,5 = 7).   (+3) + (-8) = -5 (signe de -8 car 8 > 3 ; 8 - 3 = 5).'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Soustraction et somme algébrique',
        paragraphs: [
          'Soustraire un nombre relatif revient à ajouter son opposé : a - b = a + (-b).',
          'Pour calculer une suite d’additions et de soustractions (somme algébrique), on transforme les soustractions en additions d’opposés, ou on supprime les parenthèses en appliquant la règle des signes, puis on regroupe les termes positifs et les termes négatifs.'
        ],
        formula: 'a - b = a + opp(b)   |   - (-x) = +x   ;   - (+x) = -x',
        callouts: [
          {
            type: 'methode',
            title: 'Calculer S = (-5) - (-9) + (-3) - (+4)',
            body: 'On transforme : S = (-5) + (+9) + (-3) + (-4). On regroupe : positifs = +9 ; négatifs = (-5) + (-3) + (-4) = -12. Donc S = 9 - 12 = -3.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Entre deux nombres négatifs, l’ordre est inversé par rapport aux positifs : -2 > -7 (car -2 est plus proche de 0 sur la droite graduée).\n2) Ne confonds pas « opposé » (on change le signe : l’opposé de -4 est +4) et « soustraction » : soustraire (-9), c’est ajouter (+9) !'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel est le nombre le plus grand parmi -12,4 ; -12,04 ; -13 ; -12,45 ?',
        options: ['-13', '-12,4', '-12,04', '-12,45'],
        correctIndex: 2,
        explanation: 'Entre deux négatifs, le plus grand a la plus petite distance à zéro : 12,04 < 12,4 < 12,45 < 13, donc -12,04 est le plus grand.'
      },
      {
        id: 'q2',
        question: 'Combien vaut (-6,5) + (+2,5) ?',
        options: ['-9', '+4', '-4', '+9'],
        correctIndex: 2,
        explanation: 'Signes contraires : 6,5 > 2,5 donc le signe est -, et 6,5 - 2,5 = 4. Résultat : -4.'
      },
      {
        id: 'q3',
        question: 'Combien vaut (+4) - (-7) ?',
        options: ['-3', '+11', '-11', '+3'],
        correctIndex: 1,
        explanation: 'Soustraire (-7) revient à ajouter (+7) : 4 + 7 = +11.'
      },
      {
        id: 'q4',
        question: 'Quelle est la somme de deux nombres opposés ?',
        options: ['Le double du nombre', '1', '0', '-1'],
        correctIndex: 2,
        explanation: 'La somme d’un nombre et de son opposé est toujours égale à 0.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Ranger des nombres relatifs',
        statement: 'Ranger dans l’ordre croissant : -4,2 ; +1,5 ; 0 ; -4,09 ; -7 ; +0,8.',
        solution: '-7 < -4,2 < -4,09 < 0 < +0,8 < +1,5.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Additions et soustractions',
        statement: 'Calculer : A = (-8) + (-5) ; B = (+12) + (-19) ; C = (-6) - (-10) ; D = (+3,5) - (+8,5).',
        solution: 'A = -13\nB = -7\nC = (-6) + (+10) = +4\nD = (+3,5) + (-8,5) = -5'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Somme algébrique',
        statement: 'Calculer : E = (-12) + (+7) - (-15) - (+10) + (-4).',
        solution: 'E = (-12) + (+7) + (+15) + (-10) + (-4)\nPositifs : 7 + 15 = +22.\nNégatifs : -12 - 10 - 4 = -26.\nE = 22 - 26 = -4.'
      }
    ],
    memo: [
      'Entre deux négatifs, le plus grand est le plus proche de zéro.',
      'Même signe → on garde le signe et on additionne les distances à zéro.',
      'Signes contraires → signe du plus grand en distance à zéro, et on soustrait.',
      'Soustraire un relatif = ajouter son opposé.'
    ],
    lexicon: [
      { term: 'Abscisse', def: 'Nombre relatif qui repère la position d’un point sur une droite graduée.' },
      { term: 'Opposé', def: 'Nombre ayant la même distance à zéro mais le signe contraire.' }
    ]
  },
  {
    id: '5eme-maths-06-graphiques',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 6 : Représentations graphiques',
    title: 'Représentation graphique d’un tableau de correspondance',
    description: 'Repère orthogonal du plan, coordonnées d’un point, lecture et construction du graphique d’un tableau de correspondance et reconnaissance de la proportionnalité.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/mathematiques',
    tags: ['Repère du plan', 'Coordonnées', 'Graphique', 'Proportionnalité'],
    objectives: [
      'Lire et placer les coordonnées (abscisse ; ordonnée) d’un point dans un repère.',
      'Construire la représentation graphique d’un tableau de correspondance.',
      'Reconnaître graphiquement une situation de proportionnalité.'
    ],
    prerequisites: [
      'Savoir placer des nombres relatifs sur une droite graduée.',
      'Comprendre les tableaux de proportionnalité.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Repère du plan et coordonnées d’un point',
        diagram: 'cartesianGrid',
        paragraphs: [
          'Un repère orthogonal du plan est formé de deux droites graduées perpendiculaires se coupant en leur origine O(0 ; 0) : l’axe horizontal (axe des abscisses) et l’axe vertical (axe des ordonnées).',
          'Tout point M du plan est repéré par un couple de nombres (x ; y) : x est son abscisse (lue sur l’axe horizontal) et y est son ordonnée (lue sur l’axe vertical).'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Ordre des coordonnées',
            body: 'On écrit toujours (abscisse ; ordonnée), c’est-à-dire (horizontal ; vertical). Le point A(3 ; 2) n’est pas au même endroit que B(2 ; 3) !'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Tracer le graphique d’un tableau de correspondance',
        paragraphs: [
          'Chaque colonne d’un tableau de correspondance à deux lignes fournit un couple (x ; y) qui correspond à un point dans le repère.',
          'Par exemple, si l’on relève la température à Tambacounda selon l’heure de la journée, l’heure est portée sur l’axe des abscisses et la température sur l’axe des ordonnées, puis on relie éventuellement les points.'
        ],
        table: {
          headers: ['Heure (h)', '6', '9', '12', '15'],
          rows: [
            ['Température (°C)', '24', '29', '36', '38']
          ]
        },
        callouts: [
          {
            type: 'methode',
            title: 'Étapes de construction',
            body: '1. Choisir une échelle adaptée sur chaque axe et indiquer les unités. 2. Placer chaque point (x ; y) issu du tableau. 3. Relier les points si le phénomène est continu.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Reconnaître la proportionnalité sur un graphique',
        paragraphs: [
          'Une propriété essentielle lie les tableaux de proportionnalité et leur graphique.',
          'Si les points d’un graphique sont alignés sur une droite passant par l’origine O(0 ; 0), alors il s’agit d’une situation de proportionnalité. Réciproquement, toute situation de proportionnalité se représente par des points alignés avec l’origine O.'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Critère graphique de proportionnalité',
            body: 'Deux conditions doivent être réunies : 1) Les points sont alignés sur une même droite. 2) Cette droite passe par l’origine O(0 ; 0).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Dans le repère, quelles sont les coordonnées de l’origine O ?',
        options: ['(1 ; 1)', '(0 ; 1)', '(0 ; 0)', '(1 ; 0)'],
        correctIndex: 2,
        explanation: 'L’origine O se trouve à l’intersection des deux axes gradués à 0 : O(0 ; 0).'
      },
      {
        id: 'q2',
        question: 'Pour le point P(-2 ; 5), quel nombre est l’ordonnée ?',
        options: ['-2', '5', '3', '-5'],
        correctIndex: 1,
        explanation: 'Le premier nombre (-2) est l’abscisse ; le second (5) est l’ordonnée.'
      },
      {
        id: 'q3',
        question: 'Un graphique montre des points alignés sur une droite qui coupe l’axe vertical en (0 ; 3). Est-ce une situation de proportionnalité ?',
        options: ['Oui, car les points sont alignés', 'Non, car la droite ne passe pas par l’origine (0 ; 0)', 'Oui, car l’ordonnée est positive', 'On ne peut pas savoir'],
        correctIndex: 1,
        explanation: 'Pour qu’il y ait proportionnalité, la droite doit impérativement passer par l’origine (0 ; 0).'
      },
      {
        id: 'q4',
        question: 'Où se situe un point dont l’ordonnée vaut 0 ?',
        options: ['Sur l’axe des ordonnées', 'Sur l’axe des abscisses', 'Uniquement en O', 'Dans le quadrant négatif'],
        correctIndex: 1,
        explanation: 'Si y = 0, le point est à hauteur zéro, donc sur l’axe horizontal (axe des abscisses).'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Lire et placer des coordonnées',
        statement: 'Dans un repère orthogonal, placer les points A(2 ; 3), B(-3 ; 1), C(0 ; -2) et D(4 ; 0). Préciser ceux qui appartiennent à un axe.',
        solution: 'A est dans le quadrant (+ ; +) à 2 unités à droite et 3 en haut.\nB est à 3 unités à gauche et 1 en haut.\nC(0 ; -2) a une abscisse nulle : il est sur l’axe des ordonnées.\nD(4 ; 0) a une ordonnée nulle : il est sur l’axe des abscisses.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Construire et interpréter',
        statement: 'Un vendeur vend des mangues à 250 FCFA l’unité.\n1) Compléter le tableau pour 1, 2, 4 et 6 mangues.\n2) Si l’on place les points (nombre ; prix), quelle forme obtient-on ?',
        solution: '1) 1 mangue → 250 ; 2 → 500 ; 4 → 1 000 ; 6 → 1 500 FCFA.\n2) C’est une situation de proportionnalité : les points (1 ; 250), (2 ; 500), (4 ; 1000), (6 ; 1500) sont alignés sur une droite passant par l’origine O(0 ; 0).'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Vrai ou Faux sur un graphique',
        statement: 'Les points (1 ; 4), (2 ; 7) et (3 ; 10) sont alignés sur une droite. Représentent-ils une situation de proportionnalité ?',
        solution: 'Non. Vérifions les quotients : 4/1 = 4 ; 7/2 = 3,5 ; 10/3 ≈ 3,33. Le quotient n’est pas constant et la droite ne passe pas par (0 ; 0) (car pour x = 0, y = 1).'
      }
    ],
    memo: [
      'Coordonnées d’un point : M(abscisse ; ordonnée).',
      'Axe horizontal = abscisses ; axe vertical = ordonnées.',
      'Proportionnalité ↔ points alignés sur une droite passant par l’origine O(0 ; 0).'
    ],
    lexicon: [
      { term: 'Repère orthogonal', def: 'Système de deux axes gradués perpendiculaires se coupant en O(0 ; 0).' },
      { term: 'Ordonnée', def: 'Deuxième coordonnée d’un point, lue sur l’axe vertical.' }
    ]
  }
];
