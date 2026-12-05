export const LESSONS_1ERE_MATHS_PART1 = [
  {
    id: '1ere-maths-01-second-degre',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 1,
    title: 'Équations et inéquations du second degré',
    subtitle: 'Discriminant, somme et produit des racines, signe du trinôme (Séries L et S)',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Résoudre toute équation ax² + bx + c = 0 à l’aide du discriminant Δ',
      'Utiliser les relations somme-produit (S = -b/a, P = c/a) pour factoriser ou trouver deux nombres',
      'Déterminer le signe d’un trinôme et résoudre une inéquation du second degré'
    ],
    memo: ['Pour ax² + bx + c (a ≠ 0), Δ = b² - 4ac. Si Δ > 0 : deux racines x₁, x₂ et le trinôme est du signe de (-a) entre les racines. Si Δ ≤ 0, le trinôme garde toujours le signe de a (nul en -b/2a si Δ = 0).'],
    sections: [
      {
        title: '1. Résolution de ax² + bx + c = 0 et factorisation',
        paragraphs: ['La forme canonique a(x + b/2a)² - Δ/(4a) permet de discuter selon le signe de Δ = b² - 4ac.'],
        table: {
          headers: ['Cas sur Δ', 'Solutions de ax² + bx + c = 0', 'Factorisation'],
          rows: [
            ['Δ > 0', 'x₁ = (-b - √Δ)/(2a) ; x₂ = (-b + √Δ)/(2a)', 'a(x - x₁)(x - x₂)'],
            ['Δ = 0', 'Racine double x₀ = -b/(2a)', 'a(x - x₀)²'],
            ['Δ < 0', 'Aucune solution dans ℝ', 'Pas de factorisation dans ℝ']
          ]
        }
      },
      {
        title: '2. Somme, produit et signe du trinôme',
        paragraphs: ['Lorsque Δ ≥ 0, les racines vérifient S = x₁ + x₂ = -b/a et P = x₁x₂ = c/a. Réciproquement, deux réels de somme S et produit P sont solutions de X² - SX + P = 0. Pour résoudre ax² + bx + c ≥ 0, on applique la règle du signe : du signe de a à l’extérieur des racines, du signe de -a entre les racines.'],
        callouts: [{
          type: 'tip',
          title: 'Racine évidente',
          body: 'Si a + b + c = 0, alors x₁ = 1 et x₂ = c/a. Si a - b + c = 0, alors x₁ = -1 et x₂ = -c/a. Cela évite de calculer Δ !'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Résolvez dans ℝ : 2x² - 7x + 3 = 0 et déduisez la factorisation du trinôme.',
        solution: 'Δ = 49 - 24 = 25. x₁ = (7 - 5)/4 = 1/2 ; x₂ = (7 + 5)/4 = 3. Factorisation : 2(x - 1/2)(x - 3) = (2x - 1)(x - 3).'
      },
      {
        title: 'Exercice',
        statement: 'Trouvez deux nombres dont la somme vaut 11 et le produit vaut 24.',
        solution: 'Solutions de X² - 11X + 24 = 0 : Δ = 121 - 96 = 25 => X₁ = 3 et X₂ = 8.'
      },
      {
        title: 'Exercice',
        statement: 'Résolvez l’inéquation -x² + 4x - 3 > 0.',
        solution: 'Racines évidentes (a+b+c = 0) : 1 et 3. Comme a = -1 < 0, le trinôme est positif (signe de -a) entre les racines : S = ]1 ; 3[.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelles sont les solutions de x² - 5x + 6 = 0 ?',
        options: ['1 et 6', '2 et 3', '-2 et -3', 'Aucune solution'],
        correctIndex: 1,
        explanation: 'Somme = 5, Produit = 6 => 2 et 3.'
      },
      {
        title: 'Exercice',
        statement: 'Si Δ < 0 pour ax² + bx + c avec a = 3 > 0, alors pour tout x réel :',
        options: ['ax² + bx + c > 0', 'ax² + bx + c < 0', 'ax² + bx + c s’annule deux fois', 'On ne peut pas savoir'],
        correctIndex: 0,
        explanation: 'Sans racine réelle, le trinôme garde constamment le signe de a > 0.'
      },
      {
        title: 'Exercice',
        statement: 'Si a + b + c = 0 dans ax² + bx + c = 0, une racine est toujours :',
        options: ['0', '1', '-1', 'b'],
        correctIndex: 1,
        explanation: 'En remplaçant x par 1, on obtient a(1)² + b(1) + c = a + b + c = 0.'
      },
      {
        title: 'Exercice',
        statement: 'L’ensemble solution de x² - 9 ≤ 0 est :',
        options: [']-∞ ; -3] ∪ [3 ; +∞[', '[-3 ; 3]', '] -3 ; 3 [', '{-3 ; 3}'],
        correctIndex: 1,
        explanation: 'a = 1 > 0, donc le trinôme est négatif ou nul entre les racines -3 et 3.'
      }
    ],
    lexicon: [
      { term: 'Discriminant', definition: 'Nombre Δ = b² - 4ac déterminant le nombre de racines réelles d’un trinôme.' },
      { term: 'Racine évidente', definition: 'Valeur simple (-1, 0, 1, 2...) annulant immédiatement un polynôme.' }
    ]
  },
  {
    id: '1ere-maths-02-polynomes',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 2,
    title: 'Polynômes, factorisation et division euclidienne',
    subtitle: 'Degré, racines, méthode de Horner et identification des coefficients',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Maîtriser la propriété fondamentale : P(a) = 0 ⇔ P(x) = (x - a)Q(x)',
      'Factoriser un polynôme de degré 3 ou 4 par identification, division euclidienne ou Horner',
      'Résoudre des équations et inéquations polynômiales de degré ≥ 3'
    ],
    memo: ['Un réel α est racine d’un polynôme P si et seulement si P(α) = 0, ce qui équivaut à dire que P(x) est factorisable par (x - α). Un polynôme de degré n admet au plus n racines réelles.'],
    sections: [
      {
        title: '1. Racines et factorisation par (x - α)',
        paragraphs: ['Si P est un polynôme de degré n ≥ 1 et α une racine de P (P(α) = 0), alors il existe un unique polynôme Q de degré n - 1 tel que P(x) = (x - α)Q(x). On détermine Q(x) par division euclidienne de P(x) par (x - α), par identification des coefficients ou par le tableau de Horner.'],
        table: {
          headers: ['Méthode', 'Principe', 'Atout'],
          rows: [
            ['Identification', 'Écrire P(x) = (x - α)(ax² + bx + c), développer et identifier chaque degré', 'Fiable et directe pour degré 3'],
            ['Division euclidienne', 'Poser la division de polynômes comme une division entière', 'Fonctionne pour tout diviseur (x - α) ou (x² + px + q)'],
            ['Schéma de Horner', 'Tableau rapide des coefficients multipliés par α', 'Très rapide en examen']
          ]
        }
      },
      {
        title: '2. Équations bicarrées et changements de variable',
        paragraphs: ['Une équation bicarrée ax⁴ + bx² + c = 0 se ramène au second degré en posant X = x² (avec la condition X ≥ 0). On résout d’abord en X, puis on extrait les racines réelles x = ±√X pour chaque X ≥ 0.'],
        callouts: [{
          type: 'tip',
          title: 'Égalité de deux polynômes',
          body: 'Deux polynômes sont égaux si et seulement si ils ont le même degré et exactement les mêmes coefficients terme à terme.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Soit P(x) = x³ - 6x² + 11x - 6. Vérifiez que 1 est racine, puis factorisez complètement P(x).',
        solution: 'P(1) = 1 - 6 + 11 - 6 = 0. Par identification : P(x) = (x - 1)(x² - 5x + 6) = (x - 1)(x - 2)(x - 3).'
      },
      {
        title: 'Exercice',
        statement: 'Résolvez dans ℝ l’équation bicarrée x⁴ - 5x² + 4 = 0.',
        solution: 'Posons X = x² ≥ 0 : X² - 5X + 4 = 0 => X = 1 ou X = 4. D’où x ∈ {-2 ; -1 ; 1 ; 2}.'
      },
      {
        title: 'Exercice',
        statement: 'Déterminez les réels a et b pour que P(x) = x³ + ax² + bx - 2 soit divisible par (x - 1) et (x + 2).',
        solution: 'P(1) = 0 => a + b = 1 ; P(-2) = 0 => 4a - 2b = 10 => 2a - b = 5. Par somme : 3a = 6 => a = 2, b = -1.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Si P(2) = 0 pour un polynôme P de degré 3, alors P(x) s’écrit :',
        options: ['(x + 2)Q(x)', '(x - 2)Q(x) avec deg(Q) = 2', 'x²Q(x)', 'P(x) n’a pas d’autre racine'],
        correctIndex: 1,
        explanation: 'Chaque racine α permet de factoriser par (x - α), abaissant le degré du quotient Q de 1.'
      },
      {
        title: 'Exercice',
        statement: 'Combien de racines réelles distinctes un polynôme de degré 4 peut-il posséder au maximum ?',
        options: ['2', '3', '4', '5'],
        correctIndex: 2,
        explanation: 'Un polynôme non nul de degré n possède au plus n racines.'
      },
      {
        title: 'Exercice',
        statement: 'Pour résoudre x⁴ + 3x² - 4 = 0, on pose X = x². Les valeurs de X trouvées sont X₁ = 1 et X₂ = -4. Les solutions réelles en x sont :',
        options: ['-1, 1, -2, 2', 'Uniquement -1 et 1', 'Uniquement -2 et 2', 'Aucune solution'],
        correctIndex: 1,
        explanation: 'X = x² ≥ 0 donc X₂ = -4 est rejetée dans ℝ ; seul X₁ = 1 donne x = ±1.'
      },
      {
        title: 'Exercice',
        statement: 'Deux polynômes P et Q sont identiquement égaux si et seulement si :',
        options: [
          'P(0) = Q(0)',
          'Ils ont le même degré et mêmes coefficients de même rang',
          'Ils ont le même coefficient dominant',
          'P(1) = Q(1)'
        ],
        correctIndex: 1,
        explanation: 'C’est le principe d’identification des polynômes.'
      }
    ],
    lexicon: [
      { term: 'Polynôme', definition: 'Expression de la forme aₙxⁿ + ... + a₁x + a₀ avec aₙ ≠ 0.' },
      { term: 'Équation bicarrée', definition: 'Équation de degré 4 ne contenant que les puissances paires : ax⁴ + bx² + c = 0.' }
    ]
  },
  {
    id: '1ere-maths-03-irrationnelles-valeur-absolue',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 3,
    title: 'Équations irrationnelles et valeur absolue',
    subtitle: 'Domaine de validité, élévation au carré et inéquations avec radicaux (Série S)',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Résoudre √A(x) = B(x) sans introduire de fausses solutions',
      'Résoudre √A(x) ≤ B(x) et √A(x) ≥ B(x) par disjonction de cas',
      'Résoudre des équations et inéquations avec |x - a| ou sommes de valeurs absolues'
    ],
    memo: ['Équivalence fondamentale : √A = B ⇔ (B ≥ 0 et A = B²). Attention : √A ≥ B est toujours vérifiée lorsque A ≥ 0 et B < 0 !'],
    sections: [
      {
        title: '1. Équations et inéquations irrationnelles',
        paragraphs: ['Élever au carré sans précaution crée des solutions parasites (car (-3)² = 3²). Il faut donc impérativement poser les conditions d’existence (A ≥ 0) et de signe du second membre.'],
        table: {
          headers: ['Équation / Inéquation', 'Système équivalent'],
          rows: [
            ['√A(x) = √B(x)', 'A(x) ≥ 0 (ou B(x) ≥ 0) et A(x) = B(x)'],
            ['√A(x) = B(x)', 'B(x) ≥ 0 et A(x) = [B(x)]²'],
            ['√A(x) ≤ B(x)', 'A(x) ≥ 0, B(x) ≥ 0 et A(x) ≤ [B(x)]²'],
            ['√A(x) ≥ B(x)', '[A(x) ≥ 0 et B(x) < 0] OU [B(x) ≥ 0 et A(x) ≥ [B(x)]²]']
          ]
        }
      },
      {
        title: '2. Équations et inéquations avec valeur absolue',
        paragraphs: ['Pour r > 0 : |X| ≤ r ⇔ -r ≤ X ≤ r ; |X| ≥ r ⇔ (X ≤ -r ou X ≥ r). Pour une somme de valeurs absolues comme |x - 1| + |x + 2| = 5, on dresse un tableau de signes pour supprimer les barres de valeur absolue sur chaque intervalle.'],
        callouts: [{
          type: 'warning',
          title: 'Piège classique sur √(x²)',
          body: 'Pour tout réel x, √(x²) = |x|, et non x ! Si x < 0, √(x²) = -x.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Résolvez dans ℝ : √(x + 6) = x.',
        solution: 'Condition : x ≥ 0 et x + 6 = x² => x² - x - 6 = 0 => x = 3 ou x = -2. Comme x ≥ 0, seule x = 3 convient : S = {3}.'
      },
      {
        title: 'Exercice',
        statement: 'Résolvez dans ℝ : √(x - 1) ≥ -2.',
        solution: 'Une racine carrée est toujours ≥ 0 donc toujours ≥ -2 dès qu’elle existe : il suffit que x - 1 ≥ 0, soit S = [1 ; +∞[.'
      },
      {
        title: 'Exercice',
        statement: 'Résolvez |2x - 3| < 5.',
        solution: '-5 < 2x - 3 < 5 => -2 < 2x < 8 => -1 < x < 4, soit S = ]-1 ; 4[.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’équation √(x + 2) = -3 admet pour ensemble solution dans ℝ :',
        options: ['{7}', '{-3}', '∅ (ensemble vide)', '{-2}'],
        correctIndex: 2,
        explanation: 'Une racine carrée réelle est toujours positive ou nulle, jamais égale à -3.'
      },
      {
        title: 'Exercice',
        statement: 'L’équivalence correcte de √A = B est :',
        options: ['A = B²', 'A ≥ 0 et A = B²', 'B ≥ 0 et A = B²', 'A ≥ 0 et B ≤ 0'],
        correctIndex: 2,
        explanation: 'Si A = B², alors A est automatiquement ≥ 0 ; la condition indispensable est B ≥ 0.'
      },
      {
        title: 'Exercice',
        statement: 'Pour tout réel x, √((x - 5)²) est égal à :',
        options: ['x - 5', '|x - 5|', '5 - x', '(x - 5)²'],
        correctIndex: 1,
        explanation: 'La racine carrée d’un carré est toujours la valeur absolue.'
      },
      {
        title: 'Exercice',
        statement: 'L’inéquation |x - 4| ≤ 2 équivaut à :',
        options: ['x ∈ [2 ; 6]', 'x ∈ ]-∞ ; 2] ∪ [6 ; +∞[', 'x ∈ [-2 ; 2]', 'x = 6'],
        correctIndex: 0,
        explanation: '-2 ≤ x - 4 ≤ 2 donne 2 ≤ x ≤ 6.'
      }
    ],
    lexicon: [
      { term: 'Équation irrationnelle', definition: 'Équation dans laquelle l’inconnue figure sous au moins un radical (racine carrée).' },
      { term: 'Solution parasite', definition: 'Valeur obtenue après élévation au carré mais ne vérifiant pas les conditions de signe initiales.' }
    ]
  },
  {
    id: '1ere-maths-04-systemes-lineaires',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 4,
    title: 'Systèmes linéaires dans ℝ² et ℝ³ (Pivot de Gauss)',
    subtitle: 'Déterminant 2×2 et méthode du pivot de Gauss pour 3 inconnues',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Discuter un système 2×2 grâce au déterminant D = ab’ - a’b',
      'Résoudre un système linéaire 3×3 par la méthode du pivot de Gauss',
      'Modéliser un problème concret (économie, géométrie) par un système'
    ],
    memo: ['Dans ℝ², un système de déterminant D ≠ 0 admet une solution unique. Dans ℝ³, la méthode du pivot de Gauss triangule le système par opérations élémentaires sur les lignes (Lᵢ ← αLᵢ + βLⱼ) sans modifier l’ensemble solution.'],
    sections: [
      {
        title: '1. Systèmes 2×2 et déterminant',
        paragraphs: ['Pour { ax + by = c ; a’x + b’y = c’ }, le déterminant vaut D = ab’ - a’b. Si D ≠ 0, les deux droites sont sécantes et la solution est unique : x = (cb’ - c’b)/D, y = (ac’ - a’c)/D (formules de Cramer). Si D = 0, les droites sont parallèles : soit confondues (infinité de solutions), soit strictement parallèles (aucune solution).'],
        table: {
          headers: ['Opération de Gauss autorisée', 'Effet sur les solutions'],
          rows: [
            ['Échanger deux lignes (Lᵢ ↔ Lⱼ)', 'Inchangé'],
            ['Multiplier une ligne par k ≠ 0 (Lᵢ ← kLᵢ)', 'Inchangé'],
            ['Ajouter à une ligne un multiple d’une autre (Lᵢ ← Lᵢ + αLⱼ)', 'Inchangé (permet d’éliminer x puis y)']
          ]
        }
      },
      {
        title: '2. Méthode du pivot de Gauss dans ℝ³',
        paragraphs: ['Étape 1 : choisir une équation pivot (idéalement avec coefficient 1 devant x) et éliminer x dans L₂ et L₃. Étape 2 : utiliser la nouvelle L₂ pour éliminer y dans L₃. Étape 3 : remonter depuis L₃ (z, puis y, puis x).'],
        callouts: [{
          type: 'tip',
          title: 'Vérification rapide',
          body: 'Remplacez toujours le triplet (x, y, z) trouvé dans les trois équations initiales pour vérifier qu’il n’y a aucune erreur de signe.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Calculez le déterminant et résolvez : { 2x + 3y = 8 ; 5x - y = 3 }.',
        solution: 'D = 2(-1) - 5(3) = -17 ≠ 0. y = 5x - 3 => 2x + 15x - 9 = 8 => 17x = 17 => x = 1, y = 2. S = {(1, 2)}.'
      },
      {
        title: 'Exercice',
        statement: 'Par le pivot de Gauss, résolvez : { x + y + z = 6 ; 2x - y + z = 3 ; x + 2y - z = 2 }.',
        solution: 'L₂ ← L₂ - 2L₁ : -3y - z = -9 ; L₃ ← L₃ - L₁ : y - 2z = -4. D’où 7z = 21 => z = 3, y = 2, x = 1. S = {(1, 2, 3)}.'
      },
      {
        title: 'Exercice',
        statement: 'Pour quelle valeur de m le système { mx + 2y = 4 ; 3x + 6y = 12 } admet-il une infinité de solutions ?',
        solution: 'D = 6m - 6 = 0 => m = 1. Pour m = 1, la 2e équation est exactement 3 fois la 1re : infinité de solutions.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Le déterminant du système { 3x - 2y = 5 ; 6x - 4y = 1 } vaut :',
        options: ['0', '12', '-24', '2'],
        correctIndex: 0,
        explanation: 'D = 3(-4) - 6(-2) = -12 + 12 = 0 (système impossible ici car 1 ≠ 10).'
      },
      {
        title: 'Exercice',
        statement: 'Dans la méthode du pivot de Gauss, si la dernière ligne devient 0z = 5, alors le système :',
        options: ['Admet une infinité de solutions', 'N’admet aucune solution (S = ∅)', 'Admet z = 5', 'Admet (0, 0, 5)'],
        correctIndex: 1,
        explanation: 'L’égalité 0 = 5 est impossible.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle opération est INTERDITE dans l’algorithme de Gauss ?',
        options: [
          'L₂ ← L₂ - 3L₁',
          'L₁ ↔ L₃',
          'Multiplier une ligne par 0 (L₂ ← 0×L₂)',
          'L₃ ← 2L₃ + L₂'
        ],
        correctIndex: 2,
        explanation: 'Multiplier par 0 détruit l’information de l’équation.'
      },
      {
        title: 'Exercice',
        statement: 'Si D ≠ 0 dans un système linéaire 2×2, géométriquement les deux droites sont :',
        options: ['Parallèles strictes', 'Confondues', 'Sécantes en un unique point', 'Perpendiculaires obligatoirement'],
        correctIndex: 2,
        explanation: 'Les vecteurs directeurs ne sont pas colinéaires.'
      }
    ],
    lexicon: [
      { term: 'Déterminant', definition: 'Nombre ab’ - a’b indiquant si un système 2×2 possède une solution unique (D ≠ 0).' },
      { term: 'Système triangulaire', definition: 'Système échelonné où chaque ligne contient une inconnue de moins que la précédente.' }
    ]
  },
  {
    id: '1ere-maths-05-barycentre',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 5,
    title: 'Barycentre dans le plan et dans l’espace',
    subtitle: 'Points pondérés, associativité, coordonnées et lignes de niveau (Série S)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir le barycentre G de n points pondérés lorsque la somme des masses est non nulle',
      'Utiliser la propriété d’associativité et calculer les coordonnées de G',
      'Appliquer le barycentre à l’alignement, au concours de droites et aux ensembles de points'
    ],
    memo: ['Si α + β + γ ≠ 0, G = bar{(A,α), (B,β), (C,γ)} vérifie αGA + βGB + γGC = 0 (en vecteurs). Pour tout point M, αMA + βMB + γMC = (α + β + γ)MG.'],
    sections: [
      {
        title: '1. Définition, réduction vectorielle et coordonnées',
        paragraphs: ['Le barycentre de {(A, α), (B, β)} existe si et seulement si α + β ≠ 0. L’homogénéité permet de multiplier tous les coefficients par un même réel k ≠ 0 sans changer G. Si α = β = γ ≠ 0, G est l’isobarycentre (milieu pour 2 points, centre de gravité pour 3 points).'],
        table: {
          headers: ['Propriété', 'Formule (en vecteurs ou coordonnées)'],
          rows: [
            ['Définition (n points)', '∑ αᵢ GAᵢ = 0 (avec ∑ αᵢ ≠ 0)'],
            ['Réduction de somme', '∑ αᵢ MAᵢ = (∑ αᵢ) MG'],
            ['Position à partir de A (2 pts)', 'AG = [β / (α + β)] AB'],
            ['Coordonnées dans un repère', 'x_G = (αx_A + βx_B + γx_C) / (α + β + γ) (idem y_G, z_G)']
          ]
        }
      },
      {
        title: '2. Associativité et lieux géométriques',
        paragraphs: ['Le théorème d’associativité permet de remplacer deux points (A, α) et (B, β) (avec α + β ≠ 0) par leur barycentre partiel (H, α + β) : c’est l’outil idéal pour démontrer que trois droites sont concourantes. De plus, la réduction vectorielle simplifie des ensembles du type ||2MA + MB|| = 6, qui devient 3MG = 6 ⇔ MG = 2 (cercle ou sphère de centre G et rayon 2).'],
        callouts: [{
          type: 'tip',
          title: 'Alignement',
          body: 'G = bar{(A, α), (B, β)} appartient toujours à la droite (AB). Si α et β sont de même signe, G est sur le segment [AB].'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Soient A(1, 2) et B(7, -4). Calculez les coordonnées de G = bar{(A, 2), (B, 1)}.',
        solution: 'x_G = (2×1 + 1×7)/3 = 3 ; y_G = (2×2 + 1×(-4))/3 = 0. Donc G(3, 0).'
      },
      {
        title: 'Exercice',
        statement: 'Déterminez l’ensemble des points M du plan vérifiant ||MA + 2MB|| = ||3MA - MB|| (où 3 - 1 = 2 ≠ 0).',
        solution: 'Soit G = bar{(A,1),(B,2)} et H = bar{(A,3),(B,-1)}. On obtient 3MG = 2MH, soit MG/MH = 2/3 (ou cas égalité de coefficients si normes égales).'
      },
      {
        title: 'Exercice',
        statement: 'Soit I milieu de [AB] et G = bar{(A,1), (B,1), (C,2)}. Montrez que G est le milieu de [IC].',
        solution: 'Par associativité, (A,1) et (B,1) sont remplacés par (I, 2). Donc G = bar{(I,2), (C,2)} = isobarycentre de I et C = milieu de [IC].'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Le barycentre de {(A, 3), (B, -1), (C, -2)} :',
        options: ['Est l’isobarycentre', 'N’existe pas car 3 - 1 - 2 = 0', 'Est le milieu de [AB]', 'Est confondu avec A'],
        correctIndex: 1,
        explanation: 'La somme des coefficients est nulle, donc le barycentre n’est pas défini.'
      },
      {
        title: 'Exercice',
        statement: 'Si G = bar{(A, 1), (B, 3)}, alors le vecteur AG vaut :',
        options: ['(1/4) AB', '(3/4) AB', '(4/3) AB', '-3 AB'],
        correctIndex: 1,
        explanation: 'AG = [β / (α + β)] AB = (3 / 4) AB.'
      },
      {
        title: 'Exercice',
        statement: 'L’ensemble des points M du plan vérifiant ||2MA + 3MB|| = 10, avec G = bar{(A,2),(B,3)}, est :',
        options: ['La médiatrice de [AB]', 'Le cercle de centre G et de rayon 2', 'La droite (AB)', 'Un point unique'],
        correctIndex: 1,
        explanation: '5 MG = 10 ⇔ MG = 2.'
      },
      {
        title: 'Exercice',
        statement: 'Si α + β + γ = 0, le vecteur V = αMA + βMB + γMC est :',
        options: ['Nul pour tout M', 'Indépendant du point M (vecteur constant)', 'Égal à MG', 'Toujours unitaire'],
        correctIndex: 1,
        explanation: 'En introduisant un point O fixe, les termes en MO s’annulent car (α+β+γ)MO = 0.'
      }
    ],
    lexicon: [
      { term: 'Isobarycentre', definition: 'Barycentre de points affectés de coefficients tous égaux (non nuls).' },
      { term: 'Associativité', definition: 'Propriété permettant de regrouper une partie des points pondérés en leur barycentre partiel affecté de la somme de leurs masses.' }
    ]
  },
  {
    id: '1ere-maths-06-produit-scalaire',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 6,
    title: 'Produit scalaire dans le plan et applications',
    subtitle: 'Formules, orthogonalité, théorème d’Al-Kashi et médiane (Série S)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer un produit scalaire par les normes/angle, le projeté orthogonal ou les coordonnées',
      'Utiliser les identités remarquables scalaires et le théorème d’Al-Kashi',
      'Déterminer l’équation d’une droite (vecteur normal) et d’un cercle'
    ],
    memo: ['u·v = ||u|| ||v|| cos(u,v) = xx’ + yy’ (en base orthonormée). Orthogonalité : u ⊥ v ⇔ u·v = 0. Dans tout triangle ABC : a² = b² + c² - 2bc cos(Â) (Al-Kashi).'],
    sections: [
      {
        title: '1. Expressions du produit scalaire et orthogonalité',
        paragraphs: ['Le produit scalaire de deux vecteurs est un nombre réel. En repère orthonormé, u(x,y)·v(x’,y’) = xx’ + yy’. Géométriquement, AB·AC = AB × AH si H est le projeté orthogonal de C sur (AB) (affecté d’un signe - si AB et AH sont de sens contraires).'],
        table: {
          headers: ['Théorème / Formule', 'Expression'],
          rows: [
            ['Al-Kashi (Pythagore généralisé)', 'BC² = AB² + AC² - 2 AB·AC cos(Â)'],
            ['Théorème de la médiane (I milieu de [BC])', 'AB² + AC² = 2 AI² + BC²/2'],
            ['Produit scalaire et normes', 'u·v = 1/2 (||u + v||² - ||u||² - ||v||²)'],
            ['Équation de cercle (diamètre [AB])', 'MA·MB = 0 ⇔ (x - x₀)² + (y - y₀)² = R²']
          ]
        }
      },
      {
        title: '2. Vecteur normal à une droite et distance',
        paragraphs: ['Une droite d’équation cartésienne ax + by + c = 0 admet pour vecteur normal n(a, b) (orthogonal à la droite). La distance d’un point M₀(x₀, y₀) à cette droite vaut |ax₀ + by₀ + c| / √(a² + b²).'],
        callouts: [{
          type: 'tip',
          title: 'Signe du produit scalaire',
          body: 'Si l’angle entre u et v est aigu, u·v > 0 ; s’il est droit, u·v = 0 ; s’il est obtus, u·v < 0.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Soient u(3, -2) et v(4, 6) en repère orthonormé. Ces deux vecteurs sont-ils orthogonaux ?',
        solution: 'u·v = 3×4 + (-2)×6 = 12 - 12 = 0 : oui, ils sont orthogonaux.'
      },
      {
        title: 'Exercice',
        statement: 'Dans ABC, AB = 5, AC = 8 et Â = 60°. Calculez BC par Al-Kashi.',
        solution: 'BC² = 25 + 64 - 2×5×8×cos(60°) = 89 - 80×(1/2) = 49 => BC = 7.'
      },
      {
        title: 'Exercice',
        statement: 'Déterminez l’équation du cercle de diamètre [AB] avec A(1, 2) et B(5, 4).',
        solution: 'MA·MB = 0 => (x - 1)(x - 5) + (y - 2)(y - 4) = 0 => x² + y² - 6x - 6y + 13 = 0.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'En repère orthonormé, le produit scalaire de u(2, -5) par v(-3, -1) vaut :',
        options: ['-1', '-11', '1', '11'],
        correctIndex: 0,
        explanation: '2×(-3) + (-5)×(-1) = -6 + 5 = -1.'
      },
      {
        title: 'Exercice',
        statement: 'Dans le théorème d’Al-Kashi, si l’angle Â vaut 90°, on retrouve :',
        options: ['Le théorème de Thalès', 'Le théorème de Pythagore', 'Le binôme de Newton', 'La formule de Héron'],
        correctIndex: 1,
        explanation: 'cos(90°) = 0, donc a² = b² + c².'
      },
      {
        title: 'Exercice',
        statement: 'Un vecteur normal à la droite d’équation 3x - 4y + 7 = 0 est :',
        options: ['n(4, 3)', 'n(3, -4)', 'n(-4, -3)', 'n(7, 3)'],
        correctIndex: 1,
        explanation: 'Les coefficients (a, b) de ax + by + c = 0 forment un vecteur normal.'
      },
      {
        title: 'Exercice',
        statement: 'Dans un triangle ABC où I est le milieu de [BC], AB² + AC² est égal à :',
        options: ['2AI² + BC²/2', 'AI² + BC²', '2AI² - BC²', 'BC²/4'],
        correctIndex: 0,
        explanation: 'C’est le théorème de la médiane.'
      }
    ],
    lexicon: [
      { term: 'Vecteur normal', definition: 'Vecteur non nul orthogonal à tout vecteur directeur d’une droite (ou d’un plan).' },
      { term: 'Projeté orthogonal', definition: 'Pied de la perpendiculaire abaissée d’un point sur une droite.' }
    ]
  },
  {
    id: '1ere-maths-07-trigonometrie-formules',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 7,
    title: 'Angles orientés et formules trigonométriques',
    subtitle: 'Radian, mesure principale, addition, duplication et linéarisation (Série S)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Déterminer la mesure principale d’un angle orienté dans ]-π ; π]',
      'Maîtriser les formules d’addition cos(a±b), sin(a±b) et de duplication cos(2a), sin(2a)',
      'Transformer a cos x + b sin x sous forme R cos(x - φ)'
    ],
    memo: ['cos(a + b) = cos a cos b - sin a sin b ; sin(a + b) = sin a cos b + cos a sin b. Duplication : sin(2a) = 2 sin a cos a ; cos(2a) = cos²a - sin²a = 2cos²a - 1 = 1 - 2sin²a.'],
    sections: [
      {
        title: '1. Mesure principale et formules d’addition',
        paragraphs: ['Tout angle orienté admet une unique mesure principale θ ∈ ]-π ; π] telle que toute autre mesure s’écrive θ + 2kπ (k ∈ ℤ). Les formules d’addition et de duplication permettent de calculer les valeurs exactes (ex. π/12 = π/3 - π/4) et de linéariser cos²x ou sin²x.'],
        table: {
          headers: ['Formule', 'Expression exacte'],
          rows: [
            ['cos(a - b)', 'cos a cos b + sin a sin b'],
            ['cos(a + b)', 'cos a cos b - sin a sin b'],
            ['sin(a + b)', 'sin a cos b + cos a sin b'],
            ['sin(2a)', '2 sin a cos a'],
            ['Linéarisation', 'cos²a = (1 + cos 2a)/2 ; sin²a = (1 - cos 2a)/2']
          ]
        }
      },
      {
        title: '2. Transformation de a cos x + b sin x',
        paragraphs: ['En posant R = √(a² + b²), on factorise R : a cos x + b sin x = R ( (a/R)cos x + (b/R)sin x ) = R cos(x - φ) où cos φ = a/R et sin φ = b/R. Cette astuce résout immédiatement les équations du type √3 cos x + sin x = 1.'],
        callouts: [{
          type: 'tip',
          title: 'Relation de Chasles angulaire',
          body: '(u, v) + (v, w) = (u, w) [2π]. De plus, (-u, v) = (u, v) + π [2π] et (v, u) = -(u, v) [2π].'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Déterminez la mesure principale de 19π/4.',
        solution: '19π/4 = 20π/4 - π/4 = 5π - π/4 = 4π + 3π/4. Comme 3π/4 ∈ ]-π ; π], la mesure principale est 3π/4.'
      },
      {
        title: 'Exercice',
        statement: 'Calculez cos(π/12) en écrivant π/12 = π/3 - π/4.',
        solution: 'cos(π/3)cos(π/4) + sin(π/3)sin(π/4) = (1/2)(√2/2) + (√3/2)(√2/2) = (√2 + √6)/4.'
      },
      {
        title: 'Exercice',
        statement: 'Mettez √3 cos x + sin x sous la forme R cos(x - φ).',
        solution: 'R = √(3 + 1) = 2. On factorise 2 : 2( (√3/2)cos x + (1/2)sin x ) = 2 cos(x - π/6).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La mesure principale de -7π/3 est :',
        options: ['-π/3', 'π/3', '-7π/3', '5π/3'],
        correctIndex: 0,
        explanation: '-7π/3 = -2π - π/3, et -π/3 ∈ ]-π ; π].'
      },
      {
        title: 'Exercice',
        statement: 'À quoi est égal sin(2a) ?',
        options: ['2 sin a', '2 sin a cos a', 'sin²a - cos²a', 'cos²a - sin²a'],
        correctIndex: 1,
        explanation: 'Formule de duplication du sinus : sin(a + a) = 2 sin a cos a.'
      },
      {
        title: 'Exercice',
        statement: 'La linéarisation de sin²x donne :',
        options: ['(1 + cos 2x)/2', '(1 - cos 2x)/2', '1 - cos 2x', '(1 - sin 2x)/2'],
        correctIndex: 1,
        explanation: 'Puisque cos(2x) = 1 - 2sin²x, on isole sin²x = (1 - cos 2x)/2.'
      },
      {
        title: 'Exercice',
        statement: 'cos(a + b) est égal à :',
        options: [
          'cos a + cos b',
          'cos a cos b - sin a sin b',
          'cos a cos b + sin a sin b',
          'sin a cos b - cos a sin b'
        ],
        correctIndex: 1,
        explanation: 'Attention au signe moins pour cos(a + b).'
      }
    ],
    lexicon: [
      { term: 'Mesure principale', definition: 'Unique mesure d’un angle orienté appartenant à l’intervalle ]-π ; π].' },
      { term: 'Linéarisation', definition: 'Transformation d’une puissance de cos ou sin en somme de termes du premier degré (sans exposant).' }
    ]
  },
  {
    id: '1ere-maths-08-equations-trigo',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 8,
    title: 'Équations et inéquations trigonométriques',
    subtitle: 'Résolution dans ℝ et sur [0 ; 2π[ ou [-π ; π] (Série S)',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Résoudre cos x = cos α, sin x = sin α et tan x = tan α dans ℝ',
      'Sélectionner les solutions appartenant à un intervalle borné donné',
      'Résoudre graphiquement des inéquations sur le cercle trigonométrique'
    ],
    memo: ['cos x = cos α ⇔ x = α + 2kπ ou x = -α + 2kπ. sin x = sin α ⇔ x = α + 2kπ ou x = π - α + 2kπ. tan x = tan α ⇔ x = α + kπ (k ∈ ℤ).'],
    sections: [
      {
        title: '1. Équations fondamentales dans ℝ',
        paragraphs: ['Sur le cercle trigonométrique, deux angles ont le même cosinus s’ils sont égaux ou opposés (à 2kπ près) ; ils ont le même sinus s’ils sont égaux ou supplémentaires (π - α) ; ils ont la même tangente s’ils diffèrent d’un multiple de π.'],
        table: {
          headers: ['Équation', 'Solutions dans ℝ (k ∈ ℤ)'],
          rows: [
            ['cos x = cos α', 'x = α + 2kπ  ou  x = -α + 2kπ'],
            ['sin x = sin α', 'x = α + 2kπ  ou  x = π - α + 2kπ'],
            ['tan x = tan α (x, α ≠ π/2 + kπ)', 'x = α + kπ']
          ]
        }
      },
      {
        title: '2. Inéquations sur le cercle trigonométrique',
        paragraphs: ['Pour résoudre cos x ≥ 1/2 sur ]-π ; π], on repère sur l’axe des abscisses la droite x = 1/2 : l’arc situé à droite de cette droite correspond à [-π/3 ; π/3]. Pour sin x < √2/2 sur [0 ; 2π[, on lit l’arc situé strictement sous l’ordonnée y = √2/2.'],
        callouts: [{
          type: 'tip',
          title: 'Encadrement de k',
          body: 'Pour trouver toutes les solutions dans [0 ; 2π[, résolvez 0 ≤ x(k) < 2π afin d’obtenir exactement les entiers k valides.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Résolvez dans [0 ; 2π[ : cos(2x) = 1/2.',
        solution: '2x = ±π/3 + 2kπ => x = π/6 + kπ ou x = -π/6 + kπ. Dans [0 ; 2π[ : S = {π/6 ; 5π/6 ; 7π/6 ; 11π/6}.'
      },
      {
        title: 'Exercice',
        statement: 'Résolvez dans ℝ : sin x = √3/2.',
        solution: 'x = π/3 + 2kπ ou x = 2π/3 + 2kπ (k ∈ ℤ).'
      },
      {
        title: 'Exercice',
        statement: 'Résolvez sur [-π ; π] : cos x ≤ 0.',
        solution: 'S = [-π ; -π/2] ∪ [π/2 ; π].'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Les solutions dans ℝ de cos x = cos(π/4) sont :',
        options: [
          'π/4 + kπ',
          'π/4 + 2kπ ou -π/4 + 2kπ',
          'π/4 + 2kπ ou 3π/4 + 2kπ',
          'Uniquement π/4'
        ],
        correctIndex: 1,
        explanation: 'Deux angles ont même cosinus s’ils sont égaux ou opposés modulo 2π.'
      },
      {
        title: 'Exercice',
        statement: 'Sur [0 ; 2π[, combien de solutions possède l’équation sin(3x) = 0 ?',
        options: ['2', '3', '6', '1'],
        correctIndex: 2,
        explanation: '3x = kπ => x = kπ/3, soit pour k ∈ {0, 1, 2, 3, 4, 5} : 6 solutions.'
      },
      {
        title: 'Exercice',
        statement: 'Les solutions de tan x = 1 dans ℝ sont :',
        options: ['π/4 + 2kπ', 'π/4 + kπ', '-π/4 + 2kπ', 'π/2 + kπ'],
        correctIndex: 1,
        explanation: 'La fonction tangente est π-périodique.'
      },
      {
        title: 'Exercice',
        statement: 'Sur ]-π ; π], l’inéquation sin x ≥ 1/2 a pour solution :',
        options: ['[π/6 ; 5π/6]', '[-π/6 ; π/6]', '[0 ; π/6]', '[π/3 ; 2π/3]'],
        correctIndex: 0,
        explanation: 'Sur le cercle trigonométrique, l’ordonnée est ≥ 1/2 entre π/6 et 5π/6.'
      }
    ],
    lexicon: [
      { term: 'Cercle trigonométrique', definition: 'Cercle de rayon 1 orienté dans le sens direct (inverse des aiguilles d’une montre).' },
      { term: 'Modulo 2π', definition: 'À un multiple entier de 2π près (un ou plusieurs tours complets).' }
    ]
  },
  {
    id: '1ere-maths-09-geometrie-espace',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 9,
    title: 'Géométrie dans l’espace et produit scalaire',
    subtitle: 'Orthogonalité, vecteurs de l’espace, plans et sphères (Série S)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer droites perpendiculaires (coplanaires) et orthogonales dans l’espace',
      'Démontrer qu’une droite est orthogonale à un plan',
      'Utiliser le produit scalaire dans l’espace et l’équation cartésienne d’un plan'
    ],
    memo: ['Une droite (d) est orthogonale à un plan (P) si et seulement si elle est orthogonale à deux droites sécantes de (P). En repère orthonormé de l’espace, un plan de vecteur normal n(a,b,c) a pour équation ax + by + cz + d = 0.'],
    sections: [
      {
        title: '1. Positions relatives et orthogonalité dans l’espace',
        paragraphs: ['Deux droites de l’espace peuvent être sécantes, parallèles ou non coplanaires. Deux droites non coplanaires peuvent être orthogonales (leurs vecteurs directeurs sont orthogonaux) sans être sécantes. Si une droite (d) est orthogonale à un plan (P), alors (d) est orthogonale à TOUTES les droites contenues dans (P).'],
        table: {
          headers: ['Objet dans l’espace (RON)', 'Formule / Équation'],
          rows: [
            ['Produit scalaire', 'u(x,y,z)·v(x’,y’,z’) = xx’ + yy’ + zz’'],
            ['Norme / Distance AB', 'AB = √((x_B-x_A)² + (y_B-y_A)² + (z_B-z_A)²)'],
            ['Plan de vecteur normal n(a,b,c)', 'ax + by + cz + d = 0'],
            ['Sphère de centre Ω(x₀,y₀,z₀) et rayon R', '(x - x₀)² + (y - y₀)² + (z - z₀)² = R²']
          ]
        }
      },
      {
        title: '2. Théorème des trois perpendiculaires et sections',
        paragraphs: ['Les vecteurs u, v, w sont coplanaires s’il existe deux réels α, β tels que w = αu + βv. L’intersection d’une sphère et d’un plan est soit vide, soit un point (plan tangent), soit un cercle (si la distance du centre au plan est inférieure au rayon).'],
        callouts: [{
          type: 'tip',
          title: 'Critère pratique d’orthogonalité droite/plan',
          body: 'Il suffit de vérifier que le vecteur directeur de la droite est orthogonal à deux vecteurs non colinéaires du plan.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Soit n(2, -1, 3) normal à un plan (P) passant par A(1, 0, -2). Déterminez une équation cartésienne de (P).',
        solution: '2(x - 1) - 1(y - 0) + 3(z + 2) = 0 => 2x - y + 3z + 4 = 0.'
      },
      {
        title: 'Exercice',
        statement: 'Calculez le produit scalaire de u(1, -2, 4) et v(2, 3, 1). Sont-ils orthogonaux ?',
        solution: 'u·v = 1×2 + (-2)×3 + 4×1 = 2 - 6 + 4 = 0 : oui, ils sont orthogonaux.'
      },
      {
        title: 'Exercice',
        statement: 'Quel est le centre et le rayon de la sphère x² + y² + z² - 4x + 2y - 4 = 0 ?',
        solution: '(x - 2)² + (y + 1)² + z² = 4 + 1 + 4 = 9. Centre Ω(2, -1, 0), rayon R = 3.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Pour prouver qu’une droite (d) est orthogonale à un plan (P), il suffit de montrer qu’elle est orthogonale à :',
        options: [
          'Une seule droite de (P)',
          'Deux droites sécantes de (P)',
          'Deux droites parallèles de (P)',
          'Un point de (P)'
        ],
        correctIndex: 1,
        explanation: 'Deux droites sécantes définissent entièrement la direction du plan.'
      },
      {
        title: 'Exercice',
        statement: 'Un vecteur normal au plan d’équation x - 3y + 2z - 5 = 0 est :',
        options: ['n(1, -3, 2)', 'n(1, 3, 2)', 'n(-3, 2, -5)', 'n(0, 0, -5)'],
        correctIndex: 0,
        explanation: 'Les coefficients de x, y, z donnent directement un vecteur normal.'
      },
      {
        title: 'Exercice',
        statement: 'La distance entre A(1, 2, 0) et B(3, 0, 1) vaut :',
        options: ['3', '9', '√5', '√14'],
        correctIndex: 0,
        explanation: '√((3-1)² + (0-2)² + (1-0)²) = √(4 + 4 + 1) = √9 = 3.'
      },
      {
        title: 'Exercice',
        statement: 'Si la distance d’un plan (P) au centre d’une sphère de rayon R = 5 vaut d = 3, leur intersection est :',
        options: ['Vide', 'Un point unique', 'Un cercle de rayon 4', 'Un cercle de rayon 5'],
        correctIndex: 2,
        explanation: 'Par Pythagore, r = √(R² - d²) = √(25 - 9) = 4.'
      }
    ],
    lexicon: [
      { term: 'Vecteurs coplanaires', definition: 'Vecteurs qui peuvent être représentés dans un même plan (l’un est combinaison linéaire des autres).' },
      { term: 'Plan tangent', definition: 'Plan ayant un unique point commun avec une sphère et orthogonal au rayon en ce point.' }
    ]
  },
  {
    id: '1ere-maths-10-denombrement',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 10,
    title: 'Dénombrement et binôme de Newton',
    subtitle: 'p-listes, arrangements, permutations, combinaisons (Séries L et S)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Utiliser les principes additif et multiplicatif (arbres, cardinaux)',
      'Choisir entre p-liste (nᵖ), arrangement (Aₙᵖ), permutation (n!) et combinaison (Cₙᵖ)',
      'Appliquer le triangle de Pascal et la formule du binôme de Newton'
    ],
    memo: ['Ordre + remise = nᵖ. Ordre + sans remise = Aₙᵖ = n!/(n-p)!. Sans ordre + sans remise = Cₙᵖ = n!/[p!(n-p)!]. Symétrie : Cₙᵖ = Cₙⁿ⁻ᵖ et relation de Pascal : Cₙᵖ + Cₙᵖ⁺¹ = Cₙ₊₁ᵖ⁺¹.'],
    sections: [
      {
        title: '1. Les quatre modèles de tirage',
        paragraphs: ['Pour bien dénombrer, posez toujours deux questions : L’ordre compte-t-il ? Y a-t-il répétition (remise) possible ?'],
        table: {
          headers: ['Type de tirage (p parmi n)', 'Ordre ?', 'Répétition ?', 'Formule'],
          rows: [
            ['Tirage successif AVEC remise (p-liste)', 'Oui', 'Oui', 'nᵖ'],
            ['Tirage successif SANS remise (arrangement)', 'Oui', 'Non', 'Aₙᵖ = n! / (n - p)!'],
            ['Permutation de n éléments', 'Oui (p = n)', 'Non', 'n! = n(n-1)...×1 (avec 0! = 1)'],
            ['Tirage simultané (combinaison)', 'Non', 'Non', 'Cₙᵖ = n! / [p!(n - p)!]']
          ]
        }
      },
      {
        title: '2. Formule du binôme de Newton',
        paragraphs: ['Pour tous réels a, b et tout entier n ≥ 0 : (a + b)ⁿ = ∑_{k=0}^n Cₙᵏ aⁿ⁻ᵏ bᵏ. En particulier, en prenant a = b = 1, on obtient le nombre total de sous-ensembles d’un ensemble à n éléments : ∑ Cₙᵏ = 2ⁿ.'],
        callouts: [{
          type: 'tip',
          title: '« Au moins un » = complémentaire',
          body: 'Pour compter les tirages contenant « au moins un élément de type X », calculez : Total - Cas sans aucun élément X.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un code PIN comporte 4 chiffres (de 0 à 9) avec répétition possible. Combien de codes existent ?',
        solution: 'Ordre + remise : 10⁴ = 10 000 codes.'
      },
      {
        title: 'Exercice',
        statement: 'Une classe de 30 élèves élit un bureau de 3 personnes (1 président, 1 secrétaire, 1 trésorier). Combien de bureaux possibles ?',
        solution: 'Ordre (postes distincts) + sans remise : A₃₀³ = 30 × 29 × 28 = 24 360.'
      },
      {
        title: 'Exercice',
        statement: 'Dans une urne contenant 5 boules rouges et 4 bleues, on tire simultanément 3 boules. Combien de tirages contiennent exactement 2 rouges et 1 bleue ?',
        solution: 'C₅² × C₄¹ = 10 × 4 = 40 tirages.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Combien de façons y a-t-il de choisir simultanément 2 délégués parmi 10 élèves ?',
        options: ['100', '90', '45', '20'],
        correctIndex: 2,
        explanation: 'Tirage simultané (sans ordre) : C₁₀² = (10 × 9)/2 = 45.'
      },
      {
        title: 'Exercice',
        statement: 'Combien d’anagrammes (avec ou sans sens) peut-on former avec les 5 lettres toutes distinctes du mot « DAKAR » si les deux A étaient distincts ? Et réellement avec les deux A identiques ?',
        options: ['120 et 60', '25 et 10', '60 et 30', '120 et 24'],
        correctIndex: 0,
        explanation: '5! = 120 ; en divisant par 2! pour les deux A identiques, 120 / 2 = 60.'
      },
      {
        title: 'Exercice',
        statement: 'Selon la relation de Pascal, C₆² + C₆³ est égal à :',
        options: ['C₇³', 'C₇²', 'C₁₂⁵', 'C₆⁵'],
        correctIndex: 0,
        explanation: 'Cₙᵖ + Cₙᵖ⁺¹ = Cₙ₊₁ᵖ⁺¹.'
      },
      {
        title: 'Exercice',
        statement: 'Dans le développement de (x + 2)⁴, le coefficient de x² est :',
        options: ['6', '12', '24', '4'],
        correctIndex: 2,
        explanation: 'Terme en x² : C₄² × x² × 2² = 6 × 4 x² = 24x².'
      }
    ],
    lexicon: [
      { term: 'Factorielle n!', definition: 'Produit des entiers de 1 à n (avec 0! = 1 par convention).' },
      { term: 'Combinaison Cₙᵖ', definition: 'Nombre de sous-ensembles (sans ordre) de p éléments pris parmi n.' }
    ]
  },
  {
    id: '1ere-maths-11-statistiques',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 11,
    title: 'Statistique à une et deux variables',
    subtitle: 'Moyenne, variance, écart-type, covariance et droite de régression (Séries L et S)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer moyenne, médiane, quartiles, variance et écart-type d’une série statistique',
      'Représenter un nuage de points et calculer les coordonnées du point moyen G(x̄, ȳ)',
      'Déterminer la droite d’ajustement affine par la méthode des moindres carrés'
    ],
    memo: ['Variance : V(X) = [ (1/N) ∑ nᵢ xᵢ² ] - x̄², écart-type σ = √V(X). Pour deux variables (X, Y), la droite de régression de Y en X passe par G(x̄, ȳ) et a pour pente a = Cov(X,Y) / V(X).'],
    sections: [
      {
        title: '1. Statistique à une variable : position et dispersion',
        paragraphs: ['Les paramètres de position (moyenne x̄, médiane Me) résument le centre de la série. Les paramètres de dispersion mesurent l’étalement : étendue, écart interquartile (Q₃ - Q₁) et écart-type σ = √V(X). L’utilisation de la formule de König-Huygens V(X) = moyenne(X²) - x̄² simplifie beaucoup les calculs.'],
        table: {
          headers: ['Paramètre', 'Formule'],
          rows: [
            ['Moyenne x̄', '(1/N) ∑ nᵢ xᵢ'],
            ['Variance V(X)', '(1/N) ∑ nᵢ xᵢ² - x̄²'],
            ['Covariance Cov(X,Y)', '(1/N) ∑ xᵢyᵢ - x̄ȳ'],
            ['Droite de régression y = ax + b', 'a = Cov(X,Y) / V(X) ; b = ȳ - a x̄']
          ]
        }
      },
      {
        title: '2. Ajustement linéaire (moindres carrés)',
        paragraphs: ['Lorsqu’un nuage de points Mᵢ(xᵢ, yᵢ) présente une forme allongée, on ajuste une droite y = ax + b passant par le point moyen G(x̄, ȳ). Le coefficient de corrélation linéaire r = Cov(X,Y) / (σ_X σ_Y) est compris entre -1 et +1 : plus |r| est proche de 1 (≥ 0,87), plus l’ajustement affine est pertinent.'],
        callouts: [{
          type: 'note',
          title: 'Passage obligé par G',
          body: 'La droite de régression des moindres carrés passe toujours par le point moyen G(x̄, ȳ).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Calculez la moyenne et la variance de la série : {2, 4, 6, 8}.',
        solution: 'x̄ = (2+4+6+8)/4 = 5. Moyenne des carrés = (4+16+36+64)/4 = 30. V(X) = 30 - 5² = 5 ; σ = √5 ≈ 2,24.'
      },
      {
        title: 'Exercice',
        statement: 'Pour une série double, on donne x̄ = 4, ȳ = 10, V(X) = 2 et Cov(X,Y) = 3. Trouvez la droite de régression de y en x.',
        solution: 'a = 3 / 2 = 1,5. b = 10 - 1,5×4 = 4. Donc y = 1,5x + 4.'
      },
      {
        title: 'Exercice',
        statement: 'Estimez y pour x = 10 à l’aide de la droite précédente.',
        solution: 'y = 1,5(10) + 4 = 19.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’écart-type σ d’une série statistique est toujours égal à :',
        options: ['Le carré de la variance', 'La racine carrée de la variance', 'La médiane', 'L’étendue'],
        correctIndex: 1,
        explanation: 'σ = √V(X) s’exprime dans la même unité que les données.'
      },
      {
        title: 'Exercice',
        statement: 'Par quel point remarquable passe obligatoirement la droite de régression de y en x ?',
        options: ['L’origine (0, 0)', 'Le point moyen G(x̄, ȳ)', 'Le point d’ordonnée maximale', 'Le premier quartile'],
        correctIndex: 1,
        explanation: 'Par construction, b = ȳ - ax̄ assure que ȳ = ax̄ + b.'
      },
      {
        title: 'Exercice',
        statement: 'Un coefficient de corrélation linéaire r = -0,96 indique :',
        options: [
          'Aucune relation linéaire',
          'Une forte corrélation linéaire négative',
          'Une erreur de calcul car r ne peut être négatif',
          'Une pente positive'
        ],
        correctIndex: 1,
        explanation: '|r| = 0,96 est très proche de 1 et le signe négatif indique une pente décroissante.'
      },
      {
        title: 'Exercice',
        statement: 'Si l’on ajoute +5 à toutes les valeurs d’une série, son écart-type :',
        options: ['Augmente de 5', 'Est multiplié par 5', 'Reste inchangé', 'Devient nul'],
        correctIndex: 2,
        explanation: 'Translater toutes les valeurs ne change pas leur dispersion autour de la moyenne.'
      }
    ],
    lexicon: [
      { term: 'Covariance', definition: 'Mesure de la variation simultanée de deux variables statistiques autour de leurs moyennes.' },
      { term: 'Coefficient de corrélation', definition: 'Nombre r ∈ [-1 ; 1] mesurant l’intensité de la liaison linéaire entre deux variables.' }
    ]
  }
];
