/**
 * Complément de 6ème Mathématiques — Lots 3 à 7 (Leçons 7 à 19).
 * Rédaction originale Daraji · Conforme au programme officiel du Sénégal
 *.
 */

export const LESSONS_6EME_MATHS_SUITE = [
  /* ============================================================================
   * LOT 3 — Leçons 7 à 9
   * ============================================================================ */
  {
    id: '6eme-maths-07-organisation-calcul',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Partie 1 · Leçon 7',
    title: 'Organisation d’un calcul',
    description: 'Priorités opératoires (parenthèses, multiplications/divisions), distributivité et calcul réfléchi.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'numerique', 'calcul'],
    objectives: [
      'Respecter l’ordre de priorité dans une expression avec ou sans parenthèses.',
      'Calculer une suite d’additions et de soustractions (ou de multiplications et divisions) de gauche à droite.',
      'Utiliser la distributivité de la multiplication par rapport à l’addition et à la soustraction pour calculer plus vite.'
    ],
    prerequisites: [
      'Maîtriser les quatre opérations sur les nombres décimaux (Leçons 2, 3, 5 et 6).'
    ],
    sections: [
      {
        id: 'sec-6m7-intro',
        title: '1. Situation concrète : calculer une facture sans se tromper',
        paragraphs: [
          'À la librairie de Rufisque, Fatou achète 1 trousse à 1 200 FCFA et 3 cahiers à 450 FCFA l’un. Elle écrit l’expression : 1 200 + 3 × 450.',
          'Si l’on calculait de gauche à droite sans règle (1 203 × 450), le résultat serait faux ! Il faut d’abord calculer le prix des 3 cahiers (3 × 450 = 1 350), puis ajouter 1 200.'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Propriété — Règles de priorité opératoire',
            body: '1) On effectue d’abord les calculs entre parenthèses (en commençant par les plus intérieures).\n2) Ensuite, on effectue les multiplications et les divisions (de gauche à droite).\n3) Enfin, on effectue les additions et les soustractions (de gauche à droite).'
          }
        ]
      },
      {
        id: 'sec-6m7-distrib',
        title: '2. Distributivité et calcul réfléchi',
        paragraphs: [
          'La distributivité permet soit de développer un produit (calculer plus facilement de tête), soit de factoriser une somme qui possède un facteur commun.'
        ],
        formula: 'k × (a + b) = k × a + k × b   |   k × (a − b) = k × a − k × b',
        callouts: [
          {
            type: 'exemple',
            title: 'Exemples entièrement résolus',
            body: '• Exemple 1 (priorités) : A = 25 − 3 × (4 + 2).\nParenthèse : 4 + 2 = 6 → A = 25 − 3 × 6.\nMultiplication prioritaire : 3 × 6 = 18 → A = 25 − 18 = 7.\n\n• Exemple 2 (développer pour calculer de tête) : 14 × 102 = 14 × (100 + 2) = 1 400 + 28 = 1 428.\n\n• Exemple 3 (factoriser) : B = 7,5 × 6,4 + 7,5 × 3,6 = 7,5 × (6,4 + 3,6) = 7,5 × 10 = 75.'
          },
          {
            type: 'attention',
            title: 'Attention — Erreurs fréquentes à éviter',
            body: '1) Dans 18 − 5 + 3, l’addition n’est pas prioritaire sur la soustraction : on calcule de gauche à droite → (18 − 5) + 3 = 13 + 3 = 16 (et non 18 − 8 = 10).\n2) Même règle pour 24 ÷ 4 × 2 : on calcule de gauche à droite → 6 × 2 = 12.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m7-1',
        question: 'Combien vaut 5 + 4 × 3 ?',
        options: ['27', '17', '12'],
        correctIndex: 1,
        explanation: 'La multiplication est prioritaire : 4 × 3 = 12, puis 5 + 12 = 17.'
      },
      {
        id: 'q-6m7-2',
        question: 'Combien vaut 20 − 6 + 4 ?',
        options: ['10', '18', '22'],
        correctIndex: 1,
        explanation: 'Sans parenthèses, additions et soustractions se calculent de gauche à droite : 20 − 6 = 14, puis 14 + 4 = 18.'
      },
      {
        id: 'q-6m7-3',
        question: 'Combien vaut 6 × (8 − 3) ?',
        options: ['45', '30', '11'],
        correctIndex: 1,
        explanation: 'On calcule d’abord la parenthèse : 8 − 3 = 5, puis 6 × 5 = 30.'
      },
      {
        id: 'q-6m7-4',
        question: 'Quelle expression est égale à 9 × 3,2 + 9 × 6,8 ?',
        options: ['9 × (3,2 + 6,8)', '18 × 10', '9 + 3,2 × 6,8'],
        correctIndex: 0,
        explanation: 'En factorisant par le facteur commun 9 : 9 × (3,2 + 6,8) = 9 × 10 = 90.'
      }
    ],
    exercises: [
      {
        id: 'ex-6m7-1',
        title: 'Exercice 1 (Niveau 1 — Priorités)',
        statement: 'Calcule en détaillant chaque étape :\nA = 14 + 2 × 7\nB = (14 + 2) × 7\nC = 30 − 12 ÷ 3',
        solution: 'A = 14 + 14 = 28.\nB = 16 × 7 = 112.\nC = 30 − 4 = 26.'
      },
      {
        id: 'ex-6m7-2',
        title: 'Exercice 2 (Niveau 2 — Factoriser pour calculer vite)',
        statement: 'Calcule astucieusement :\nD = 4,8 × 17 + 4,8 × 83\nE = 12 × 99',
        solution: 'D = 4,8 × (17 + 83) = 4,8 × 100 = 480.\nE = 12 × (100 − 1) = 1 200 − 12 = 1 188.'
      },
      {
        id: 'ex-6m7-3',
        title: 'Exercice 3 (Niveau 3 — Problème en une seule expression)',
        statement: 'Moussa part au marché avec un billet de 5 000 FCFA. Il achète 3 mangues à 250 FCFA l’une et 2 kg de pommes de terre à 550 FCFA le kg.\nÉcris une seule expression permettant de calculer la monnaie qu’on lui rend, puis calcule-la.',
        solution: 'Expression : M = 5 000 − (3 × 250 + 2 × 550).\nCalcul : M = 5 000 − (750 + 1 100) = 5 000 − 1 850 = 3 150 FCFA.'
      }
    ],
    memo: [
      'Ordre des priorités : Parenthèses → × et ÷ (de gauche à droite) → + et − (de gauche à droite).',
      'Distributivité : k × (a + b) = k × a + k × b.'
    ],
    lexicon: [
      { term: 'Priorité opératoire', def: 'Règle qui fixe l’ordre dans lequel on doit effectuer les opérations.' },
      { term: 'Développer / Factoriser', def: 'Transformer un produit en somme (développer) ou une somme en produit (factoriser).' }
    ]
  },

  {
    id: '6eme-maths-08-proportionnalite',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Partie 1 · Leçon 8',
    title: 'Proportionnalité',
    description: 'Grandeurs proportionnelles, coefficient de proportionnalité, tableaux, règle de trois et pourcentages.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'numerique', 'proportionnalite'],
    objectives: [
      'Reconnaître si un tableau traduit une situation de proportionnalité.',
      'Calculer et utiliser le coefficient de proportionnalité.',
      'Compléter un tableau de proportionnalité (passage à l’unité, linéarité, produit en croix).',
      'Calculer un pourcentage simple d’une quantité.'
    ],
    prerequisites: [
      'Maîtriser la multiplication et la division des nombres décimaux (Leçons 5 et 6).'
    ],
    sections: [
      {
        id: 'sec-6m8-intro',
        title: '1. Situation concrète : reconnaître la proportionnalité',
        paragraphs: [
          'Chez un vendeur de jus de bissap à Dakar, 1 bouteille coûte 500 FCFA, 2 bouteilles coûtent 1 000 FCFA et 5 bouteilles coûtent 2 500 FCFA. Pour passer du nombre de bouteilles au prix, on multiplie toujours par le même nombre : 500.',
          'En revanche, la taille d’un élève n’est pas proportionnelle à son âge : à 12 ans, on ne mesure pas forcément le double de sa taille à 6 ans !'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Tableau et coefficient de proportionnalité',
            body: 'Deux grandeurs sont proportionnelles lorsque l’on obtient les valeurs de l’une en multipliant toutes les valeurs de l’autre par un même nombre non nul, appelé coefficient de proportionnalité.'
          }
        ]
      },
      {
        id: 'sec-6m8-pourcentage',
        title: '2. Compléter un tableau et calculer un pourcentage',
        paragraphs: [
          'Un pourcentage p % correspond à une proportion de p pour 100. Calculer p % d’une quantité revient à multiplier cette quantité par p/100.'
        ],
        table: {
          headers: ['Nombre de cahiers', '2', '4', '6', '10'],
          rows: [
            ['Prix (en FCFA)', '700', '1 400', '2 100', '3 500']
          ]
        },
        formula: 'Coefficient = 700 ÷ 2 = 350 FCFA/cahier   |   p % de Q = (p ÷ 100) × Q',
        callouts: [
          {
            type: 'exemple',
            title: 'Exemples entièrement résolus',
            body: '• Exemple 1 (tableau) : 3 kg de mangues coûtent 1 800 FCFA. Combien coûtent 5 kg ?\nPassage à l’unité : 1 kg coûte 1 800 ÷ 3 = 600 FCFA. Donc 5 kg coûtent 5 × 600 = 3 000 FCFA.\n\n• Exemple 2 (pourcentage) : Dans une classe de 6ème de 40 élèves, 60 % sont des filles. Combien y a-t-il de filles ?\n(60 ÷ 100) × 40 = 0,6 × 40 = 24 filles.'
          },
          {
            type: 'attention',
            title: 'Attention — Vérifier TOUTES les colonnes',
            body: 'Pour prouver qu’un tableau est de proportionnalité, vérifie le quotient (ligne du bas ÷ ligne du haut) pour TOUTES les colonnes, pas seulement la première !'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m8-1',
        question: 'Si 4 stylos coûtent 600 FCFA, quel est le coefficient de proportionnalité (prix d’un stylo) ?',
        options: ['150', '2 400', '200'],
        correctIndex: 0,
        explanation: '600 ÷ 4 = 150 FCFA par stylo.'
      },
      {
        id: 'q-6m8-2',
        question: 'Combien valent 25 % de 80 ?',
        options: ['25', '20', '40'],
        correctIndex: 1,
        explanation: '25 % de 80 = (25 ÷ 100) × 80 = 0,25 × 80 = 20 (c’est aussi le quart de 80).'
      },
      {
        id: 'q-6m8-3',
        question: 'Parmi ces grandeurs, lesquelles sont proportionnelles ?',
        options: [
          'La masse de riz achetée et le prix à payer (à prix fixe au kg)',
          'L’âge d’un enfant et sa pointure de chaussures',
          'Le nombre de buts marqués et la durée d’un match'
        ],
        correctIndex: 0,
        explanation: 'À prix fixe par kg, Prix = prix_unitaire × masse : c’est une situation de proportionnalité.'
      },
      {
        id: 'q-6m8-4',
        question: 'Un sac à 4 000 FCFA bénéficie d’une réduction de 10 %. Quel est le montant de la réduction ?',
        options: ['40 FCFA', '400 FCFA', '3 600 FCFA'],
        correctIndex: 1,
        explanation: '10 % de 4 000 = 0,10 × 4 000 = 400 FCFA (le nouveau prix est 3 600 FCFA).'
      }
    ],
    exercises: [
      {
        id: 'ex-6m8-1',
        title: 'Exercice 1 (Niveau 1 — Vérifier la proportionnalité)',
        statement: 'Un cycliste roule à vitesse constante : en 2 h il parcourt 36 km, en 3 h il parcourt 54 km et en 5 h il parcourt 90 km.\n1) Cette situation est-elle proportionnelle ?\n2) Quel est le coefficient de proportionnalité (sa vitesse en km/h) ?',
        solution: '1) Calculons les quotients : 36 ÷ 2 = 18 ; 54 ÷ 3 = 18 ; 90 ÷ 5 = 18. Tous les quotients sont égaux : oui, il y a proportionnalité.\n2) Le coefficient vaut 18 (18 km/h).'
      },
      {
        id: 'ex-6m8-2',
        title: 'Exercice 2 (Niveau 2 — Recette de cuisine)',
        statement: 'Pour préparer du thiéboudienne pour 6 personnes, on utilise 1,5 kg de riz. Quelle masse de riz faut-il pour 10 personnes (dans les mêmes proportions) ?',
        solution: 'Pour 1 personne : 1,5 ÷ 6 = 0,25 kg.\nPour 10 personnes : 0,25 × 10 = 2,5 kg de riz.'
      },
      {
        id: 'ex-6m8-3',
        title: 'Exercice 3 (Niveau 3 — Pourcentage et remise)',
        statement: 'Dans une librairie à Dakar, un dictionnaire affiché à 8 500 FCFA est soldé avec 20 % de remise.\n1) Calcule le montant de la remise.\n2) Calcule le prix payé après remise.',
        solution: '1) Remise : (20 ÷ 100) × 8 500 = 0,2 × 8 500 = 1 700 FCFA.\n2) Prix final : 8 500 − 1 700 = 6 800 FCFA.'
      }
    ],
    memo: [
      'Coefficient de proportionnalité = valeur d’arrivée ÷ valeur de départ (identique dans toutes les colonnes).',
      'Pourcentages rapides : 50 % = ÷ 2 ; 25 % = ÷ 4 ; 10 % = ÷ 10.'
    ],
    lexicon: [
      { term: 'Coefficient de proportionnalité', def: 'Nombre constant par lequel on multiplie les valeurs de la première ligne pour obtenir celles de la seconde.' },
      { term: 'Pourcentage', def: 'Proportion exprimée sur une base de 100 (notation %).' }
    ]
  },

  {
    id: '6eme-maths-09-nombres-relatifs',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Partie 1 · Leçon 9',
    title: 'Nombres décimaux relatifs',
    description: 'Nombres positifs et négatifs, opposé d’un nombre, comparaison, addition et soustraction de relatifs.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'numerique', 'relatifs'],
    objectives: [
      'Comprendre et utiliser les nombres décimaux positifs et négatifs (ensembles ℤ et ID).',
      'Déterminer l’opposé d’un nombre relatif.',
      'Comparer et ranger des nombres décimaux relatifs.',
      'Additionner et soustraire deux nombres décimaux relatifs simples.'
    ],
    prerequisites: [
      'Maîtriser les nombres décimaux arithmétiques et la comparaison (Leçons 1 et 4).'
    ],
    sections: [
      {
        id: 'sec-6m9-intro',
        title: '1. Situation concrète : au-dessus et en dessous de zéro',
        paragraphs: [
          'Dans un ascenseur d’un immeuble au Plateau à Dakar, le rez-de-chaussée est noté 0, les étages supérieurs +1, +2, +3, et les sous-sols du parking −1 et −2.',
          'De même, sur un thermomètre de laboratoire ou en géographie (altitude au-dessous du niveau de la mer), on utilise des nombres précédés d’un signe + ou − : ce sont les nombres décimaux relatifs.'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Nombres relatifs et opposé',
            body: 'Un nombre décimal relatif est formé d’un signe (+ ou −) et d’une distance à zéro.\n• Les nombres positifs s’écrivent avec + (ou sans signe : +4,5 = 4,5).\n• Les nombres négatifs s’écrivent toujours avec − (ex. −3,2).\n• 0 est à la fois positif et négatif.\n• Deux nombres sont opposés s’ils ont la même distance à zéro et des signes contraires (l’opposé de +5,4 est −5,4).'
          }
        ]
      },
      {
        id: 'sec-6m9-ops',
        title: '2. Comparer, additionner et soustraire des relatifs',
        diagram: 'relativesLine',
        paragraphs: [
          'Sur une droite graduée orientée vers la droite, plus un nombre est à droite, plus il est grand. Ainsi, tout nombre positif est supérieur à tout nombre négatif, et entre deux négatifs (−8 et −2), le plus grand est celui qui est le plus proche de 0 (−2 > −8).'
        ],
        formula: 'a − b = a + (opposé de b)',
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Additionner deux nombres relatifs',
            body: '• Même signe : on garde le signe commun et on additionne les distances à zéro.\n  Exemple : (−4) + (−2,5) = −6,5.\n• Signes contraires : on garde le signe de celui qui a la PLUS GRANDE distance à zéro et on soustrait les distances à zéro.\n  Exemple : (−7) + (+3) = −4  |  (+8,5) + (−2) = +6,5.'
          },
          {
            type: 'attention',
            title: 'Attention — Erreurs fréquentes à éviter',
            body: '1) −12 est PLUS PETIT que −3 (−12 < −3), car −12 °C est plus froid que −3 °C !\n2) Pour soustraire un relatif, transforme toujours en addition de son opposé : 4 − (−3) = 4 + (+3) = 7.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m9-1',
        question: 'Quel est l’opposé de −7,5 ?',
        options: ['+7,5', '−7,5', '0,75'],
        correctIndex: 0,
        explanation: 'L’opposé garde la même distance à zéro (7,5) et change le signe (− devient +).'
      },
      {
        id: 'q-6m9-2',
        question: 'Quel est le plus grand nombre entre −9 et −4 ?',
        options: ['−9', '−4', 'Ils sont égaux'],
        correctIndex: 1,
        explanation: 'Entre deux nombres négatifs, le plus proche de 0 est le plus grand : −4 > −9.'
      },
      {
        id: 'q-6m9-3',
        question: 'Combien vaut (−6) + (+10) ?',
        options: ['−16', '+4', '−4'],
        correctIndex: 1,
        explanation: 'Signes contraires : 10 > 6 donc le signe est +, et 10 − 6 = 4.'
      },
      {
        id: 'q-6m9-4',
        question: 'Combien vaut 5 − (−3) ?',
        options: ['2', '8', '−2'],
        correctIndex: 1,
        explanation: 'Soustraire −3 revient à additionner son opposé +3 : 5 + 3 = 8.'
      }
    ],
    exercises: [
      {
        id: 'ex-6m9-1',
        title: 'Exercice 1 (Niveau 1 — Comparaison et opposés)',
        statement: '1) Donne l’opposé de : +12 ; −3,8 ; 0.\n2) Range dans l’ordre croissant : −5 ; +2,4 ; −1,5 ; 0 ; −8,2.',
        solution: '1) Opposés : −12 ; +3,8 ; 0.\n2) Ordre croissant : −8,2 < −5 < −1,5 < 0 < +2,4.'
      },
      {
        id: 'ex-6m9-2',
        title: 'Exercice 2 (Niveau 2 — Additions et soustractions)',
        statement: 'Calcule :\nA = (−4,5) + (−3,5)\nB = (−9) + (+5,2)\nC = (−2) − (+6)\nD = 3 − (−7)',
        solution: 'A = −8\nB = −3,8\nC = (−2) + (−6) = −8\nD = 3 + (+7) = 10'
      },
      {
        id: 'ex-6m9-3',
        title: 'Exercice 3 (Niveau 3 — Variations d’un compte)',
        statement: 'Un élève note ses points dans un jeu : il commence à 0, gagne 12 points, perd 15 points, puis gagne 7 points.\nÉcris le calcul et donne son score final.',
        solution: 'Score = 0 + 12 + (−15) + 7 = −3 + 7 = +4 points.'
      },
      {
        id: 'ex-6m9-4',
        title: 'Exercice 4 (Niveau 3 — Gains et pertes d’un commerçant)',
        statement: 'Un commerçant de Sandaga note chaque jour son résultat en milliers de FCFA : un gain est un nombre positif, une perte un nombre négatif (valeurs choisies pour l’exercice). Lundi : +12 ; mardi : −5 ; mercredi : −8 ; jeudi : +6.\n1) Quel jour a-t-il la plus grande perte ?\n2) Écris le calcul du résultat sur les quatre jours, puis calcule-le.\n3) A-t-il gagné ou perdu de l’argent sur ces quatre jours ? De combien en FCFA ?',
        solution: '1) Les pertes sont −5 et −8. Le plus petit nombre est −8 : la plus grande perte a lieu mercredi.\n2) (+12) + (−5) + (−8) + (+6) = 12 − 5 − 8 + 6 = 5.\n3) Le résultat est +5 (en milliers de FCFA) : il a gagné 5 000 FCFA sur les quatre jours.'
      }
    ],
    memo: [
      'Tout nombre positif est plus grand que tout nombre négatif.',
      'Entre deux négatifs, le plus grand est le plus proche de 0.',
      'Soustraire un nombre relatif = additionner son opposé.'
    ],
    lexicon: [
      { term: 'Nombre relatif', def: 'Nombre muni d’un signe (+ ou −) ; l’ensemble des entiers relatifs se note ℤ.' },
      { term: 'Opposé', def: 'Nombre de même distance à zéro et de signe contraire.' }
    ]
  },

  /* ============================================================================
   * LOT 4 — Leçons 10 à 12
   * ============================================================================ */
  {
    id: '6eme-maths-10-reperage',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Partie 1 · Leçon 10',
    title: 'Repérage',
    description: 'Repérage sur une droite graduée (abscisse) et dans le plan (repère orthogonal, abscisse et ordonnée).',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'reperage', 'a-verifier-partie'],
    objectives: [
      'Lire l’abscisse d’un point sur une droite graduée et placer un point d’abscisse donnée.',
      'Lire les coordonnées (abscisse ; ordonnée) d’un point dans un repère du plan.',
      'Placer un point dans un repère connaissant ses coordonnées.'
    ],
    prerequisites: [
      'Connaître les nombres décimaux relatifs (Leçon 9).'
    ],
    sections: [
      {
        id: 'sec-6m10-droite',
        title: '1. Repérage sur une droite graduée',
        paragraphs: [
          'Sur la route nationale reliant plusieurs villages, des bornes kilométriques permettent de connaître sa position exacte. En mathématiques, on utilise une droite graduée définie par une origine O (d’abscisse 0), un sens (flèche) et une unité de longueur.'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Abscisse d’un point',
            body: 'Sur une droite graduée, chaque point est repéré par un unique nombre relatif appelé son abscisse. On note A(3,5) si l’abscisse du point A est 3,5.'
          },
          {
            type: 'attention',
            title: 'Note de programme (À vérifier)',
            body: 'dans la progression officielle, cette leçon est classée en Partie 1 (Activités numériques), juste après les nombres relatifs. Dans certains guides d’usage, elle est travaillée en lien avec la géométrie. Le contenu mathématique reste identique.'
          }
        ]
      },
      {
        id: 'sec-6m10-plan',
        title: '2. Repérage dans le plan (abscisse et ordonnée)',
        diagram: 'cartesianGrid',
        paragraphs: [
          'Pour repérer un point sur une feuille ou un plan de quartier, une seule droite ne suffit plus : on utilise deux droites graduées perpendiculaires se coupant à l’origine O.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Lire ou placer un point M(x ; y)',
            body: '• Le 1er nombre x se lit sur l’axe horizontal (axe des abscisses).\n• Le 2e nombre y se lit sur l’axe vertical (axe des ordonnées).\nExemple : pour placer P(3 ; −2), pars de O, avance de 3 unités vers la droite, puis descends de 2 unités.'
          },
          {
            type: 'attention',
            title: 'Attention — Ne jamais inverser l’ordre',
            body: 'Le point A(2 ; 5) et le point B(5 ; 2) ne sont pas au même endroit ! On écrit toujours (abscisse ; ordonnée), c’est-à-dire (horizontal ; vertical).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m10-1',
        question: 'Comment s’appelle le nombre qui repère un point sur une droite graduée ?',
        options: ['Son ordonnée', 'Son abscisse', 'Son rayon'],
        correctIndex: 1,
        explanation: 'Sur une droite graduée, la position d’un point est donnée par son abscisse.'
      },
      {
        id: 'q-6m10-2',
        question: 'Dans M(−4 ; 2), quelle est l’ordonnée du point M ?',
        options: ['−4', '2', '−2'],
        correctIndex: 1,
        explanation: 'Le premier nombre (−4) est l’abscisse et le second (2) est l’ordonnée.'
      },
      {
        id: 'q-6m10-3',
        question: 'Quelles sont les coordonnées de l’origine O d’un repère ?',
        options: ['(1 ; 1)', '(0 ; 1)', '(0 ; 0)'],
        correctIndex: 2,
        explanation: 'L’origine O est à l’intersection des deux axes gradués à 0 : O(0 ; 0).'
      },
      {
        id: 'q-6m10-4',
        question: 'Si un point se trouve sur l’axe horizontal à 3 unités à gauche de O, quelles sont ses coordonnées ?',
        options: ['(−3 ; 0)', '(0 ; −3)', '(3 ; 0)'],
        correctIndex: 0,
        explanation: 'À gauche sur l’axe horizontal : abscisse −3 et ordonnée 0 → (−3 ; 0).'
      }
    ],
    exercises: [
      {
        id: 'ex-6m10-1',
        title: 'Exercice 1 (Niveau 1 — Droite graduée)',
        statement: 'Trace une droite graduée d’unité 1 cm et place les points A(2), B(−3), C(0,5) et D(−1,5).',
        solution: 'B(−3) est 3 cm à gauche de O ; D(−1,5) est 1,5 cm à gauche de O ; C(0,5) est 0,5 cm à droite de O ; A(2) est 2 cm à droite de O.'
      },
      {
        id: 'ex-6m10-2',
        title: 'Exercice 2 (Niveau 2 — Points dans le plan)',
        statement: 'Dans un repère orthogonal du plan, place les points E(2 ; 3), F(−2 ; 3), G(−2 ; −1) et H(2 ; −1). Quelle figure obtiens-tu en reliant E-F-G-H ?',
        solution: 'On obtient un carré de côté 4 unités (de −2 à 2 horizontalement et de −1 à 3 verticalement).'
      },
      {
        id: 'ex-6m10-3',
        title: 'Exercice 3 (Niveau 3 — Points sur les axes)',
        statement: 'Parmi les points P(0 ; 4), Q(−5 ; 0) et R(3 ; −2), lequel appartient à l’axe des ordonnées ? Lequel appartient à l’axe des abscisses ?',
        solution: '• P(0 ; 4) a une abscisse nulle : il appartient à l’axe des ordonnées.\n• Q(−5 ; 0) a une ordonnée nulle : il appartient à l’axe des abscisses.'
      },
      {
        id: 'ex-6m10-4',
        title: 'Exercice 4 (Niveau 3 — Le plan d’un village du Saloum)',
        statement: 'Le plan d’un village du Saloum est tracé dans un repère orthogonal : 1 cm sur le plan représente 100 m dans la réalité (valeurs choisies pour l’exercice). L’école est en A(1 ; 2), le puits en B(4 ; 2), le marché en C(4 ; 5) et la mosquée en D(1 ; 5). La case de santé est en S(4 ; 0).\n1) Place ces cinq points. Quelle figure obtiens-tu en reliant A, B, C et D ?\n2) Quelle est la distance réelle entre l’école et le puits ?\n3) Sur quel axe se trouve la case de santé ? Quelle est la distance réelle entre le puits et la case de santé ?',
        solution: '1) AB = 4 − 1 = 3 cm et BC = 5 − 2 = 3 cm ; les côtés sont parallèles aux axes, donc les angles sont droits. ABCD est un carré de côté 3 cm.\n2) AB = 3 cm sur le plan, soit 3 × 100 = 300 m dans la réalité.\n3) S a pour ordonnée 0 : elle est sur l’axe des abscisses. B et S ont la même abscisse 4, donc BS = 2 − 0 = 2 cm sur le plan, soit 200 m dans la réalité.'
      }
    ],
    memo: [
      'Toujours écrire les coordonnées dans l’ordre : (abscisse ; ordonnée).',
      'Abscisse = axe horizontal ; Ordonnée = axe vertical.'
    ],
    lexicon: [
      { term: 'Abscisse', def: 'Première coordonnée d’un point (lue horizontalement).' },
      { term: 'Ordonnée', def: 'Seconde coordonnée d’un point (lue verticalement).' }
    ]
  },

  {
    id: '6eme-maths-11-intro-geometrie',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Partie 2 · Leçon 11',
    title: 'Introduction à la géométrie',
    description: 'Point, droite, demi-droite, segment, appartenance (∈, ∉), mesure de longueurs, milieu et inégalité triangulaire.',
    duration: '10 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'geometrie'],
    objectives: [
      'Connaître et tracer un point, une droite (AB), une demi-droite [AB) et un segment [AB].',
      'Utiliser correctement les symboles ∈ (appartient à) et ∉ (n’appartient pas à).',
      'Différencier le segment [AB] et sa longueur AB, et placer le milieu d’un segment.',
      'Appliquer l’inégalité triangulaire pour savoir si trois points peuvent former un triangle.'
    ],
    prerequisites: [
      'Savoir utiliser une règle graduée et un compas.'
    ],
    sections: [
      {
        id: 'sec-6m11-notations',
        title: '1. Notations fondamentales de géométrie',
        diagram: 'geomNotations',
        paragraphs: [
          'En observant les objets autour de nous (une table, une règle, un fil tendu), la géométrie retient des figures idéales : le point, la droite (illimitée des deux côtés), la demi-droite et le segment.'
        ],
        table: {
          headers: ['Objet géométrique', 'Notation', 'Signification'],
          rows: [
            ['Droite passant par A et B', '(AB)', 'Illimitée des deux côtés'],
            ['Demi-droite d’origine A passant par B', '[AB)', 'Limitée en A, illimitée côté B'],
            ['Segment d’extrémités A et B', '[AB]', 'Portion de droite limitée par A et B'],
            ['Longueur du segment [AB]', 'AB (sans crochets)', 'Nombre avec unité, ex. AB = 4,5 cm']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Attention — Crochets, parenthèses ou rien ?',
            body: 'On écrit I ∈ [AB] pour dire que le point I appartient au segment [AB], mais on écrit AB = 6 cm (sans crochets ni parenthèses) pour la longueur !'
          }
        ]
      },
      {
        id: 'sec-6m11-inegalite',
        title: '2. Milieu d’un segment et inégalité triangulaire',
        paragraphs: [
          'Pour aller de Dakar à Thiès en passant par Rufisque : soit Rufisque est sur le trajet le plus court (les 3 points sont alignés), soit le détour allonge le chemin.'
        ],
        formula: 'Pour tous points A, B, C : AC ≤ AB + BC',
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Milieu d’un segment',
            body: 'Le milieu I d’un segment [AB] est l’unique point de [AB] situé à égale distance des extrémités : I ∈ [AB] et IA = IB = AB ÷ 2.'
          },
          {
            type: 'propriete',
            title: 'Propriété — Inégalité triangulaire',
            body: '• Dans tout triangle ABC, la longueur de chaque côté est inférieure à la somme des longueurs des deux autres côtés (AC < AB + BC).\n• Si AC = AB + BC, alors le point B appartient au segment [AC] (les trois points A, B, C sont alignés dans cet ordre).'
          },
          {
            type: 'exemple',
            title: 'Exemple résolu',
            body: 'Peut-on construire un triangle de côtés 3 cm, 4 cm et 8 cm ?\nLe plus grand côté mesure 8 cm. Somme des deux autres : 3 + 4 = 7 cm. Comme 8 > 7, c’est IMPOSSIBLE.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m11-1',
        question: 'Comment note-t-on la demi-droite d’origine M passant par N ?',
        options: ['(MN)', '[MN]', '[MN)'],
        correctIndex: 2,
        explanation: 'Crochet du côté de l’origine M et parenthèse du côté illimité N : [MN).'
      },
      {
        id: 'q-6m11-2',
        question: 'Si M est le milieu de [AB] et AB = 9 cm, combien vaut AM ?',
        options: ['18 cm', '4,5 cm', '3 cm'],
        correctIndex: 1,
        explanation: 'AM = AB ÷ 2 = 9 ÷ 2 = 4,5 cm.'
      },
      {
        id: 'q-6m11-3',
        question: 'Si E, F, G vérifient EF = 4 cm, FG = 5 cm et EG = 9 cm, que peut-on dire ?',
        options: [
          'EFG est un triangle rectangle',
          'Le point F appartient au segment [EG]',
          'F est le milieu de [EG]'
        ],
        correctIndex: 1,
        explanation: 'Comme EG = EF + FG (9 = 4 + 5), F appartient au segment [EG] (points alignés).'
      },
      {
        id: 'q-6m11-4',
        question: 'Quelle écriture signifie que le point P n’est pas sur la droite (d) ?',
        options: ['P ∈ (d)', 'P ∉ (d)', 'P = (d)'],
        correctIndex: 1,
        explanation: 'Le symbole ∉ signifie « n’appartient pas à ».'
      }
    ],
    exercises: [
      {
        id: 'ex-6m11-1',
        title: 'Exercice 1 (Niveau 1 — Construction et notations)',
        statement: '1) Trace un segment [AB] de longueur 7 cm.\n2) Place son milieu I à la règle graduée et code la figure (deux traits identiques sur [AI] et [IB]).\n3) Complète avec ∈ ou ∉ : I … [AB] ; B … [AI).',
        solution: '1-2) AI = IB = 3,5 cm.\n3) I ∈ [AB] ; B ∈ [AI) (car la demi-droite d’origine A passant par I se prolonge au-delà de I jusqu’à B).'
      },
      {
        id: 'ex-6m11-2',
        title: 'Exercice 2 (Niveau 2 — Inégalité triangulaire)',
        statement: 'Peut-on construire un triangle ABC dans chacun des cas suivants ? Justifie :\na) AB = 5 cm, BC = 6 cm, AC = 8 cm.\nb) AB = 2,5 cm, BC = 3,5 cm, AC = 7 cm.',
        solution: 'a) Plus grand côté AC = 8 cm ; AB + BC = 5 + 6 = 11 cm. Comme 8 < 11, oui, le triangle existe.\nb) Plus grand côté AC = 7 cm ; AB + BC = 2,5 + 3,5 = 6 cm. Comme 7 > 6, non, le triangle n’existe pas.'
      },
      {
        id: 'ex-6m11-3',
        title: 'Exercice 3 (Niveau 3 — Points alignés)',
        statement: 'On donne trois points M, N, P tels que MN = 3,4 cm, NP = 4,6 cm et MP = 8 cm.\nLes points M, N et P sont-ils alignés ? Si oui, lequel est entre les deux autres ?',
        solution: 'On constate que MN + NP = 3,4 + 4,6 = 8 cm = MP.\nD’après le cas d’égalité de l’inégalité triangulaire, M, N et P sont alignés et N appartient au segment [MP].'
      },
      {
        id: 'ex-6m11-4',
        title: 'Exercice 4 (Niveau 3 — Trois villages et l’inégalité triangulaire)',
        statement: 'Trois villages imaginaires A, B et C d’une même région sont tels que AB = 12 km, BC = 7 km et AC = 20 km à vol d’oiseau (valeurs choisies pour l’exercice).\n1) Un élève affirme qu’on peut construire le triangle ABC. A-t-il raison ? Justifie.\n2) Quelle est la plus grande valeur possible de AC ? Dans ce cas, que peut-on dire des points A, B et C ?\n3) Si on avait AC = 15 km, pourrait-on construire le triangle ABC ?',
        solution: '1) AB + BC = 12 + 7 = 19 km, et 19 < 20 = AC. Le plus grand côté dépasse la somme des deux autres : l’inégalité triangulaire n’est pas vérifiée. Il a tort, le triangle est impossible.\n2) Il faut AC ≤ AB + BC, donc AC ≤ 19 km. Pour AC = 19 km, on a AC = AB + BC : les points A, B et C sont alignés, B étant entre A et C.\n3) 15 < 12 + 7 = 19 ; de plus 12 < 7 + 15 et 7 < 12 + 15. Le triangle est constructible.'
      }
    ],
    memo: [
      '(AB) = droite ; [AB) = demi-droite ; [AB] = segment ; AB = longueur.',
      'Un triangle existe si la plus grande longueur est strictement inférieure à la somme des deux autres.'
    ],
    lexicon: [
      { term: 'Points alignés', def: 'Points qui appartiennent à une même droite.' },
      { term: 'Codage', def: 'Petits symboles identiques tracés sur une figure pour indiquer des longueurs égales.' }
    ]
  },

  {
    id: '6eme-maths-12-cercle',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Partie 2 · Leçon 12',
    title: 'Le cercle',
    description: 'Définition du cercle, centre, rayon, diamètre, corde, arc, disque et position d’un point par rapport au cercle.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'geometrie', 'cercle'],
    objectives: [
      'Construire un cercle au compas connaissant son centre et son rayon (ou son diamètre).',
      'Utiliser le vocabulaire : centre, rayon, diamètre, corde, arc et disque.',
      'Calculer le périmètre d’un cercle (et distinguer cercle et disque).',
      'Déterminer si un point est sur, à l’intérieur ou à l’extérieur d’un cercle.'
    ],
    prerequisites: [
      'Connaître la notion de longueur et savoir manipuler un compas (Leçon 11).'
    ],
    sections: [
      {
        id: 'sec-6m12-def',
        title: '1. Définition, vocabulaire et construction au compas',
        diagram: 'circleParts',
        paragraphs: [
          'Si tu plantes un piquet O dans la cour du collège à Thiès ou Kaolack avec une ficelle tendue de longueur R = 3 m, la trace laissée par l’autre extrémité forme un cercle : tous les points du tracé sont exactement à la même distance R du piquet O.',
          'On note C(O ; R) le cercle de centre O et de rayon R. Pour le construire sur cahier, on utilise le compas : la pointe sèche se place sur O et l’écartement entre la pointe sèche et la mine vaut exactement R.'
        ],
        formula: 'Diamètre D = 2 × R   |   Périmètre P = 2 × π × R = π × D (avec π ≈ 3,14)',
        table: {
          headers: ['Terme géométrique', 'Définition', 'Exemple sur C(O ; R)'],
          rows: [
            ['Rayon', 'Segment reliant le centre O à un point du cercle (ou sa longueur R)', '[OA], [OB] avec OA = R'],
            ['Corde', 'Segment dont les deux extrémités sont sur le cercle', '[EF] avec E ∈ C et F ∈ C'],
            ['Diamètre', 'Corde qui passe par le centre O (c’est la plus grande corde)', '[AB] avec O ∈ [AB] et AB = 2R'],
            ['Arc de cercle', 'Portion de cercle comprise entre deux points du cercle', 'Arc EF noté ⌢EF'],
            ['Disque', 'Surface intérieure délimitée par le cercle (bord compris)', 'Points M tels que OM ≤ R']
          ]
        },
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Construction au compas à partir du diamètre',
            body: 'Pour tracer le cercle de centre O et de diamètre 7 cm :\n1) Calcule d’abord le rayon : R = 7 ÷ 2 = 3,5 cm.\n2) Prends un écartement de compas de 3,5 cm sur la règle graduée.\n3) Pique la pointe sèche sur O et trace le cercle d’un seul mouvement sans modifier l’écartement.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne confonds pas rayon et diamètre : si l’énoncé donne un diamètre de 8 cm, règle ton compas à 4 cm, jamais à 8 cm !\n2) Ne confonds pas cercle (la ligne courbe, qui a un périmètre) et disque (la surface pleine, qui a une aire).'
          }
        ]
      },
      {
        id: 'sec-6m12-pos-perimetre',
        title: '2. Position d’un point et périmètre du cercle',
        paragraphs: [
          'Soit un cercle C(O ; R) et un point M du plan. On compare simplement la distance OM au rayon R : si OM < R, le point M est à l’intérieur du cercle ; si OM = R, le point M appartient au cercle (M ∈ C) ; si OM > R, le point M est à l’extérieur du cercle.',
          'Le périmètre (ou circonférence) d’un cercle est proportionnel à son diamètre : P = π × D = 2 × π × R, avec π ≈ 3,14.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Exemple résolu — Arrosage d’un jardin circulaire',
            body: 'Un jardin circulaire à Niayes a un diamètre D = 12 m. Un robinet est placé au centre O, un arbre A est à 4,5 m de O et une clôture passe à 6 m de O.\n1) Le rayon vaut R = 12 ÷ 2 = 6 m.\n2) Comme OA = 4,5 m < 6 m, l’arbre A est à l’intérieur du jardin. La clôture (à 6 m) est exactement sur le bord du cercle.\n3) Longueur du grillage : P = π × D ≈ 3,14 × 12 = 37,68 m.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6m12-1',
        question: 'Si un cercle a un rayon de 4,5 cm, combien mesure son diamètre ?',
        options: ['2,25 cm', '9 cm', '13,5 cm'],
        correctIndex: 1,
        explanation: 'Diamètre = 2 × Rayon = 2 × 4,5 = 9 cm.'
      },
      {
        id: 'q-6m12-2',
        question: 'Comment appelle-t-on une corde qui passe par le centre du cercle ?',
        options: ['Un arc', 'Un diamètre', 'Un rayon'],
        correctIndex: 1,
        explanation: 'Un diamètre est une corde particulière qui passe par le centre.'
      },
      {
        id: 'q-6m12-3',
        question: 'Soit le cercle C(O ; 5 cm). Si un point M vérifie OM = 3,8 cm, où se situe M ?',
        options: ['Sur le cercle', 'À l’intérieur du cercle', 'À l’extérieur du cercle'],
        correctIndex: 1,
        explanation: 'Comme OM < R (3,8 < 5), M est à l’intérieur du cercle.'
      },
      {
        id: 'q-6m12-4',
        question: 'Quel est le périmètre approché d’un cercle de diamètre 10 cm (avec π ≈ 3,14) ?',
        options: ['31,4 cm', '62,8 cm', '13,14 cm'],
        correctIndex: 0,
        explanation: 'P = π × D ≈ 3,14 × 10 = 31,4 cm.'
      }
    ],
    exercises: [
      {
        id: 'ex-6m12-1',
        title: 'Exercice 1 (Niveau 1 — Construction au compas)',
        statement: '1) Place un point O et trace le cercle C de centre O et de rayon 3 cm.\n2) Place deux points A et B sur C tels que [AB] passe par O. Que représente [AB] ? Quelle est sa longueur ?',
        solution: '[AB] est un diamètre du cercle C ; sa longueur est AB = 2 × 3 = 6 cm.'
      },
      {
        id: 'ex-6m12-2',
        title: 'Exercice 2 (Niveau 2 — Position d’un point)',
        statement: 'On considère le cercle C(O ; 4,2 cm) et trois points E, F, G tels que OE = 4,2 cm, OF = 5 cm et OG = 2,9 cm.\nPrécise la position de chaque point par rapport au cercle.',
        solution: '• OE = 4,2 cm = R → E appartient au cercle C.\n• OF = 5 cm > R → F est à l’extérieur du cercle.\n• OG = 2,9 cm < R → G est à l’intérieur du cercle.'
      },
      {
        id: 'ex-6m12-3',
        title: 'Exercice 3 (Niveau 3 — Périmètre d’un bassin circulaire)',
        statement: 'Un bassin circulaire dans un jardin scolaire a un rayon de 2 m. On veut l’entourer d’une bordure.\nCalcule la longueur approchée de cette bordure (prends π ≈ 3,14).',
        solution: 'P = 2 × π × R ≈ 2 × 3,14 × 2 = 12,56 m.'
      },
      {
        id: 'ex-6m12-4',
        title: 'Exercice 4 (Niveau 3 — La place du baobab)',
        statement: 'Autour du baobab d’un village, la place est un disque limité par un cercle de centre O (le baobab) et de rayon 6 m (valeur choisie pour l’exercice). Awa est en A tel que OA = 6 m, Samba est en S tel que OS = 4,5 m et Modou est en M tel que OM = 7,2 m.\n1) Quel est le diamètre de la place ?\n2) Précise la position de chaque personne par rapport au cercle.\n3) On veut border la place avec une corde. Calcule la longueur approchée de cette corde (prends π ≈ 3,14).',
        solution: '1) Diamètre : 2 × 6 = 12 m.\n2) OA = 6 m = rayon : Awa est sur le cercle. OS = 4,5 m < 6 m : Samba est à l’intérieur du cercle. OM = 7,2 m > 6 m : Modou est à l’extérieur du cercle.\n3) Périmètre : 2 × 3,14 × 6 = 37,68 m. La corde mesure environ 37,68 m.'
      }
    ],
    memo: [
      'M ∈ C(O ; R) équivaut à OM = R.',
      'Diamètre = 2 × Rayon ; Périmètre = π × Diamètre (π ≈ 3,14).'
    ],
    lexicon: [
      { term: 'Corde', def: 'Segment dont les deux extrémités appartiennent au cercle.' },
      { term: 'Arc de cercle', def: 'Portion de cercle comprise entre deux points du cercle.' }
    ]
  }
];
