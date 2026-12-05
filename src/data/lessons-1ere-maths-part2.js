export const LESSONS_1ERE_MATHS_PART2 = [
  {
    id: '1ere-maths-12-generalites-fonctions',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 12,
    title: 'Généralités sur les fonctions',
    subtitle: 'Domaine de définition, parité, périodicité, composition et monotonie (L & S)',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Déterminer l’ensemble de définition D_f (quotients, racines, valeurs absolues)',
      'Étudier la parité (paire/impaire), les éléments de symétrie et la périodicité',
      'Composer deux fonctions (g ∘ f) et étudier le sens de variation'
    ],
    memo: ['Un dénominateur doit être ≠ 0 et l’expression sous une racine carrée doit être ≥ 0. Fonction paire : D_f centré en 0 et f(-x) = f(x) (symétrie / Oy). Impaire : f(-x) = -f(x) (symétrie / O).'],
    sections: [
      {
        title: '1. Ensemble de définition, parité et symétries',
        paragraphs: ['Pour réduire l’intervalle d’étude d’une fonction, on examine sa parité (sur un domaine symétrique par rapport à 0) ou sa périodicité (f(x + T) = f(x)). Plus généralement, la droite x = a est axe de symétrie de C_f si f(2a - x) = f(x) (ou f(a + h) = f(a - h)), et Ω(a, b) est centre de symétrie si f(2a - x) + f(x) = 2b.'],
        table: {
          headers: ['Propriété', 'Condition sur D_f et f', 'Interprétation graphique'],
          rows: [
            ['Fonction paire', '∀x ∈ D_f, -x ∈ D_f et f(-x) = f(x)', 'Symétrie par rapport à l’axe (Oy)'],
            ['Fonction impaire', '∀x ∈ D_f, -x ∈ D_f et f(-x) = -f(x)', 'Symétrie par rapport à l’origine O'],
            ['Axe de symétrie x = a', 'f(a - h) = f(a + h)', 'Pliage selon la droite verticale x = a'],
            ['Période T > 0', 'f(x + T) = f(x)', 'Translation horizontale de vecteur T i']
          ]
        }
      },
      {
        title: '2. Composition et monotonie',
        paragraphs: ['La composée g ∘ f est définie par (g ∘ f)(x) = g(f(x)) pour x ∈ D_f et f(x) ∈ D_g. Sur les intervalles où f et g sont monotones : la composée de deux fonctions de même sens de variation est croissante ; de sens contraires, elle est décroissante.'],
        callouts: [{
          type: 'tip',
          title: 'Fonction majorée / minorée / bornée',
          body: 'f est bornée sur I s’il existe m et M réels tels que m ≤ f(x) ≤ M pour tout x ∈ I.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Déterminez le domaine de définition de f(x) = √(x - 1) / (x - 4).',
        solution: 'x - 1 ≥ 0 et x - 4 ≠ 0 => D_f = [1 ; 4[ ∪ ]4 ; +∞[.'
      },
      {
        title: 'Exercice',
        statement: 'Étudiez la parité de f(x) = x³ / (x² + 1).',
        solution: 'D_f = ℝ (symétrique). f(-x) = (-x)³ / ((-x)² + 1) = -f(x) : f est impaire.'
      },
      {
        title: 'Exercice',
        statement: 'Soient f(x) = 2x + 1 et g(x) = x². Calculez (g ∘ f)(x) et (f ∘ g)(x).',
        solution: '(g ∘ f)(x) = (2x + 1)² = 4x² + 4x + 1 ; (f ∘ g)(x) = 2x² + 1.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel est le domaine de définition de f(x) = 1 / √(4 - x²) ?',
        options: ['[-2 ; 2]', ']-2 ; 2[', 'ℝ \\ {-2 ; 2}', '[2 ; +∞['],
        correctIndex: 1,
        explanation: 'Il faut 4 - x² > 0 strictement (racine au dénominateur), soit x ∈ ]-2 ; 2[.'
      },
      {
        title: 'Exercice',
        statement: 'La courbe représentative d’une fonction paire est toujours symétrique par rapport à :',
        options: ['L’axe des abscisses (Ox)', 'L’axe des ordonnées (Oy)', 'L’origine O(0, 0)', 'La droite y = x'],
        correctIndex: 1,
        explanation: 'f(-x) = f(x) signifie que (-x, y) et (x, y) sont symétriques par rapport à (Oy).'
      },
      {
        title: 'Exercice',
        statement: 'Si f est décroissante sur I et g est décroissante sur f(I), alors g ∘ f est :',
        options: ['Croissante sur I', 'Décroissante sur I', 'Constante', 'Paire'],
        correctIndex: 0,
        explanation: 'Deux sens contraires inversent deux fois l’ordre : le résultat est croissant.'
      },
      {
        title: 'Exercice',
        statement: 'Pour vérifier que Ω(2, 3) est centre de symétrie de C_f, il faut montrer :',
        options: [
          'f(4 - x) = f(x)',
          'f(4 - x) + f(x) = 6',
          'f(2 - x) + f(x) = 3',
          'f(-x) = -f(x)'
        ],
        correctIndex: 1,
        explanation: 'f(2a - x) + f(x) = 2b avec a = 2 et b = 3.'
      }
    ],
    lexicon: [
      { term: 'Domaine de définition', definition: 'Ensemble des réels x pour lesquels l’expression f(x) est calculable.' },
      { term: 'Fonction composée', definition: 'Fonction g ∘ f obtenue en appliquant g au résultat de f : x ↦ g(f(x)).' }
    ]
  },
  {
    id: '1ere-maths-13-transformations-courbes',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 13,
    title: 'Transformations de courbes et fonctions associées',
    subtitle: 'Translations, symétries et courbes de |f(x)| et f(|x|) (Série S)',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Déduire la courbe de f(x + a) + b de celle de f par translation',
      'Tracer les courbes de -f(x), f(-x), |f(x)| et f(|x|)',
      'Interpréter géométriquement une transformation analytique'
    ],
    memo: ['La courbe de x ↦ f(x - a) + b est l’image de C_f par la translation de vecteur (a, b). Attention au signe : f(x - 2) décale vers la DROITE (+2) !'],
    sections: [
      {
        title: '1. Tableau des transformations de référence',
        paragraphs: ['Connaître le passage géométrique d’une courbe C_f à une courbe associée permet d’esquisser rapidement des fonctions complexes sans tout recalculer.'],
        table: {
          headers: ['Fonction g(x)', 'Transformation géométrique à partir de C_f'],
          rows: [
            ['f(x - a) + b', 'Translation de vecteur u = a i + b j'],
            ['-f(x)', 'Symétrie par rapport à l’axe des abscisses (Ox)'],
            ['f(-x)', 'Symétrie par rapport à l’axe des ordonnées (Oy)'],
            ['|f(x)|', 'Conserver la partie ≥ 0 ; symétriser par rapport à (Ox) la partie < 0'],
            ['f(|x|)', 'Conserver la partie sur [0 ; +∞[ et la symétriser par rapport à (Oy)']
          ]
        }
      },
      {
        title: '2. Applications aux homographiques et polynômes',
        paragraphs: ['Par exemple, f(x) = (2x + 1)/(x - 1) = 2 + 3/(x - 1) : sa courbe (hyperbole) est l’image de celle de x ↦ 3/x par la translation de vecteur (1, 2), d’où les asymptotes immédiates x = 1 et y = 2.'],
        callouts: [{
          type: 'warning',
          title: 'Piège de signe horizontal',
          body: 'Pour passer de f(x) à f(x + 3), on décale la courbe de 3 unités vers la GAUCHE (vecteur -3 i), pas vers la droite !'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Par quelle translation passe-t-on de la parabole y = x² à y = (x - 3)² + 5 ?',
        solution: 'Par la translation de vecteur u(3, 5) : 3 unités à droite et 5 unités vers le haut.'
      },
      {
        title: 'Exercice',
        statement: 'Comment obtient-on la courbe de g(x) = |x² - 4| à partir de y = x² - 4 ?',
        solution: 'On conserve la partie au-dessus de (Ox) (x ≤ -2 ou x ≥ 2) et on remplace l’arc négatif sur ]-2 ; 2[ par son symétrique par rapport à (Ox).'
      },
      {
        title: 'Exercice',
        statement: 'Écrivez h(x) = (x + 2)/(x - 1) sous la forme b + k/(x - a) pour identifier son centre de symétrie.',
        solution: 'h(x) = (x - 1 + 3)/(x - 1) = 1 + 3/(x - 1). Centre de symétrie Ω(1, 1).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La courbe de g(x) = f(x + 2) - 1 s’obtient à partir de C_f par la translation de vecteur :',
        options: ['(2, -1)', '(-2, -1)', '(-2, 1)', '(2, 1)'],
        correctIndex: 1,
        explanation: 'x + 2 = x - (-2), donc abscisse décalée de -2 et ordonnée de -1.'
      },
      {
        title: 'Exercice',
        statement: 'Pour tracer la courbe de h(x) = f(|x|), on :',
        options: [
          'Symétrise tout par rapport à (Ox)',
          'Garde C_f pour x ≥ 0 et on la complète par symétrie par rapport à (Oy)',
          'Efface la partie positive',
          'Translate de 1 vers le haut'
        ],
        correctIndex: 1,
        explanation: 'f(|x|) est une fonction paire qui coïncide avec f sur [0 ; +∞[.'
      },
      {
        title: 'Exercice',
        statement: 'La courbe de y = -f(x) est symétrique de C_f par rapport à :',
        options: ['L’axe (Ox)', 'L’axe (Oy)', 'L’origine O', 'La droite y = x'],
        correctIndex: 0,
        explanation: 'Chaque point (x, y) devient (x, -y).'
      },
      {
        title: 'Exercice',
        statement: 'Le centre de symétrie de l’hyperbole y = -2 + 4/(x + 3) est :',
        options: ['(3, -2)', '(-3, -2)', '(2, 4)', '(-3, 2)'],
        correctIndex: 1,
        explanation: 'Asymptotes x = -3 et y = -2.'
      }
    ],
    lexicon: [
      { term: 'Translation', definition: 'Déplacement rigide d’une courbe selon un vecteur constant u(a, b).' },
      { term: 'Fonction homographique', definition: 'Fonction de la forme (ax + b)/(cx + d) avec c ≠ 0 et ad - bc ≠ 0.' }
    ]
  },
  {
    id: '1ere-maths-14-limites-asymptotes',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 14,
    title: 'Limites de fonctions et asymptotes',
    subtitle: 'Limites finies/infinies, formes indéterminées et asymptotes obliques (L & S)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer des limites en un point et en ±∞ par opérations et factorisation',
      'Lever les quatre formes indéterminées (∞/∞, ∞ - ∞, 0/0, 0×∞)',
      'Identifier et démontrer les asymptotes verticale, horizontale et oblique'
    ],
    memo: ['Les 4 formes indéterminées sont : ∞ - ∞, 0 × ∞, ∞/∞ et 0/0. En ±∞, la limite d’un polynôme égale celle de son terme de plus haut degré ; celle d’une fraction rationnelle égale le rapport des termes de plus haut degré.'],
    sections: [
      {
        title: '1. Lever les formes indéterminées (FI)',
        paragraphs: ['Pour un polynôme ou une fraction rationnelle en ±∞, factorisez par le terme dominant (plus haut degré). Pour une fraction 0/0 avec polynômes en x → a, factorisez par (x - a) ; avec des racines carrées, multipliez par l’expression conjuguée.'],
        table: {
          headers: ['Situation de limite', 'Asymptote correspondante'],
          rows: [
            ['lim_{x→a} f(x) = ±∞', 'Asymptote verticale d’équation x = a'],
            ['lim_{x→±∞} f(x) = b (réel)', 'Asymptote horizontale d’équation y = b'],
            ['lim_{x→±∞} [f(x) - (ax + b)] = 0', 'Asymptote oblique d’équation y = ax + b']
          ]
        }
      },
      {
        title: '2. Théorèmes de comparaison et gendarmes',
        paragraphs: ['Si pour x assez grand, u(x) ≤ f(x) ≤ v(x) et lim u = lim v = L, alors lim f = L (théorème des gendarmes). Si f(x) ≥ u(x) et lim u = +∞, alors lim f = +∞.'],
        callouts: [{
          type: 'tip',
          title: 'Limite trigonométrique de référence',
          body: 'lim_{x→0} (sin x)/x = 1 et lim_{x→0} (1 - cos x)/x² = 1/2.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Calculez lim_{x→+∞} (3x² - 5x + 1) / (2x² + 7).',
        solution: 'Rapport des termes de plus haut degré : lim (3x² / 2x²) = 3/2 (asymptote horizontale y = 3/2).'
      },
      {
        title: 'Exercice',
        statement: 'Calculez lim_{x→2} (x² - 4) / (x - 2).',
        solution: 'FI 0/0 : (x - 2)(x + 2)/(x - 2) = x + 2 → 4 quand x → 2.'
      },
      {
        title: 'Exercice',
        statement: 'Calculez lim_{x→+∞} (√(x² + 3x) - x).',
        solution: 'Expression conjuguée : 3x / (√(x² + 3x) + x) = 3 / (√(1 + 3/x) + 1) → 3/2.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Que vaut lim_{x→-∞} (-2x³ + 5x² - 1) ?',
        options: ['-∞', '+∞', '-2', '0'],
        correctIndex: 1,
        explanation: 'Terme dominant -2x³ : comme x → -∞, x³ → -∞, donc -2x³ → +∞.'
      },
      {
        title: 'Exercice',
        statement: 'Si lim_{x→+∞} [f(x) - (2x - 3)] = 0, alors C_f admet :',
        options: [
          'Une asymptote verticale x = 2',
          'Une asymptote oblique y = 2x - 3 en +∞',
          'Une tangente horizontale',
          'Une asymptote y = 0'
        ],
        correctIndex: 1,
        explanation: 'La différence entre f(x) et ax + b tend vers 0 à l’infini.'
      },
      {
        title: 'Exercice',
        statement: 'La limite en 0 de (sin 3x) / x vaut :',
        options: ['0', '1', '3', '1/3'],
        correctIndex: 2,
        explanation: '3 × (sin 3x)/(3x) → 3 × 1 = 3.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle expression N’EST PAS une forme indéterminée ?',
        options: ['0 / 0', '+∞ - ∞', '+∞ / 0⁺', '0 × ∞'],
        correctIndex: 2,
        explanation: 'Un nombre positif tendant vers +∞ divisé par 0⁺ tend directement vers +∞.'
      }
    ],
    lexicon: [
      { term: 'Forme indéterminée', definition: 'Situation où les théorèmes d’opérations ne donnent pas directement la limite sans transformation algébrique.' },
      { term: 'Asymptote', definition: 'Droite dont une courbe se rapproche indéfiniment à l’infini ou près d’une borne ouverte.' }
    ]
  },
  {
    id: '1ere-maths-15-continuite-tvi',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 15,
    title: 'Continuité et Théorème des Valeurs Intermédiaires',
    subtitle: 'Continuité en un point, prolongement et existence de solutions (Série S)',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Vérifier la continuité d’une fonction en un point x₀ (lim à gauche = lim à droite = f(x₀))',
      'Prolonger une fonction par continuité si possible',
      'Appliquer le TVI et son corollaire (stricte monotonie) pour prouver l’unicité d’une solution à f(x) = k'
    ],
    memo: ['f est continue en x₀ si lim_{x→x₀} f(x) = f(x₀). TVI (corollaire) : si f est continue et strictement monotone sur [a, b], alors pour tout k entre f(a) et f(b), l’équation f(x) = k admet une UNIQUE solution sur [a, b].'],
    sections: [
      {
        title: '1. Continuité en un point et sur un intervalle',
        paragraphs: ['Intuitivement, une fonction est continue sur un intervalle si sa courbe se trace sans lever le crayon. Toutes les fonctions polynômes, rationnelles (sur leur domaine), √x, cos, sin sont continues sur tout intervalle de leur domaine. Pour une fonction définie par morceaux en x₀, il faut vérifier que lim_{x→x₀⁻} f(x) = lim_{x→x₀⁺} f(x) = f(x₀).'],
        table: {
          headers: ['Hypothèses sur [a, b]', 'Conclusion du TVI'],
          rows: [
            ['f continue sur [a, b] et k entre f(a) et f(b)', 'f(x) = k admet AU MOINS une solution dans [a, b]'],
            ['f continue ET strictement monotone sur [a, b] et f(a)·f(b) < 0', 'f(x) = 0 admet une UNIQUE solution α dans ]a, b[']
          ]
        }
      },
      {
        title: '2. Encadrer une solution par balayage ou dichotomie',
        paragraphs: ['Lorsque f(x) = 0 ne se résout pas algébriquement (ex. x³ + x - 1 = 0), le TVI prouve l’existence et l’unicité de α, puis la méthode de dichotomie (ou le tableau de valeurs) permet d’encadrer α à 10⁻¹ ou 10⁻² près.'],
        callouts: [{
          type: 'note',
          title: 'Dérivabilité ⇒ Continuité',
          body: 'Toute fonction dérivable en x₀ est continue en x₀, mais la réciproque est fausse (ex. |x| est continue en 0 mais non dérivable en 0).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Soit f(x) = x² + 1 pour x ≤ 1 et f(x) = ax + 3 pour x > 1. Pour quelle valeur de a la fonction f est-elle continue en 1 ?',
        solution: 'lim_{1⁻} f = 1² + 1 = 2 = f(1) ; lim_{1⁺} f = a + 3. Continuité ⇔ a + 3 = 2 ⇔ a = -1.'
      },
      {
        title: 'Exercice',
        statement: 'Montrez que x³ + 2x - 5 = 0 admet une unique solution α dans [1 ; 2].',
        solution: 'f(x) = x³ + 2x - 5 est continue et strictement croissante (somme de fonctions strictement croissantes) sur [1 ; 2]. f(1) = -2 < 0 et f(2) = 7 > 0. Par le corollaire du TVI, α existe et est unique dans ]1 ; 2[.'
      },
      {
        title: 'Exercice',
        statement: 'La fonction g(x) = (x² - 9)/(x - 3) est-elle prolongeable par continuité en 3 ?',
        solution: 'Oui : pour x ≠ 3, g(x) = x + 3 → 6 quand x → 3. On pose g(3) = 6.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelles conditions garantissent l’UNICITÉ de la solution de f(x) = 0 sur [a, b] ?',
        options: [
          'f(a) et f(b) sont de même signe',
          'f est continue, strictement monotone sur [a, b] et f(a)·f(b) ≤ 0',
          'f est seulement paire',
          'f(a) = f(b) = 1'
        ],
        correctIndex: 1,
        explanation: 'La continuité + changement de signe donne l’existence ; la stricte monotonie donne l’unicité.'
      },
      {
        title: 'Exercice',
        statement: 'La fonction f(x) = |x| est en x₀ = 0 :',
        options: [
          'Continue et dérivable',
          'Continue mais non dérivable',
          'Discontinue mais dérivable',
          'Ni continue ni définie'
        ],
        correctIndex: 1,
        explanation: 'Limites à gauche et à droite valent 0 = f(0), mais les dérivées à gauche (-1) et à droite (+1) diffèrent.'
      },
      {
        title: 'Exercice',
        statement: 'Si f est continue sur [0 ; 3] avec f(0) = -4 et f(3) = 5, que peut-on affirmer pour f(x) = 2 ?',
        options: [
          'Aucune solution',
          'Au moins une solution dans [0 ; 3]',
          'Exactement trois solutions',
          'f est croissante partout'
        ],
        correctIndex: 1,
        explanation: '2 est compris entre -4 et 5 : le TVI assure au moins une solution.'
      },
      {
        title: 'Exercice',
        statement: 'Si f(x) = (sin x)/x pour x ≠ 0, par quelle valeur f(0) la prolonge-t-on par continuité en 0 ?',
        options: ['0', '1', '-1', 'Impossible'],
        correctIndex: 1,
        explanation: 'lim_{x→0} (sin x)/x = 1.'
      }
    ],
    lexicon: [
      { term: 'TVI', definition: 'Théorème des Valeurs Intermédiaires assurant qu’une fonction continue prend toutes les valeurs entre f(a) et f(b).' },
      { term: 'Dichotomie', definition: 'Méthode d’approximation consistant à diviser par deux à chaque étape l’intervalle contenant la racine.' }
    ]
  },
  {
    id: '1ere-maths-16-derivation-base',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 16,
    title: 'Nombre dérivé, tangente et dérivées usuelles',
    subtitle: 'Taux d’accroissement, équation de tangente et formules de dérivation (L & S)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer le nombre dérivé f’(a) comme limite du taux d’accroissement',
      'Écrire l’équation de la tangente à C_f au point d’abscisse a',
      'Dériver sommes, produits, inverses et quotients de fonctions usuelles'
    ],
    memo: ['Tangente en a : y = f’(a)(x - a) + f(a). Produit : (uv)’ = u’v + uv’. Quotient : (u/v)’ = (u’v - uv’) / v². Dérivées clés : (xⁿ)’ = n xⁿ⁻¹, (√x)’ = 1/(2√x), (sin x)’ = cos x, (cos x)’ = -sin x.'],
    sections: [
      {
        title: '1. Nombre dérivé et tangente',
        paragraphs: ['f est dérivable en a si le taux d’accroissement [f(a + h) - f(a)] / h admet une limite finie L lorsque h → 0. Cette limite est notée f’(a) : c’est le coefficient directeur (pente) de la tangente à la courbe au point A(a, f(a)). Si f’(a) = 0, la tangente est horizontale.'],
        table: {
          headers: ['Fonction', 'Dérivée', 'Opération', 'Formule'],
          rows: [
            ['k (constante)', '0', 'u + v', 'u’ + v’'],
            ['xⁿ (n ∈ ℤ)', 'n xⁿ⁻¹', 'k · u', 'k · u’'],
            ['1 / x', '-1 / x²', 'u · v', 'u’v + uv’'],
            ['√x (x > 0)', '1 / (2√x)', 'u / v', '(u’v - uv’) / v²']
          ]
        }
      },
      {
        title: '2. Dérivées à gauche et à droite',
        paragraphs: ['Une fonction est dérivable en a si ses dérivées à gauche f’_g(a) et à droite f’_d(a) existent, sont finies et égales. Si f’_g(a) ≠ f’_d(a), la courbe présente un point anguleux (deux demi-tangentes). Si la limite du taux d’accroissement est ±∞, la courbe admet une tangente verticale.'],
        callouts: [{
          type: 'warning',
          title: 'Erreur classique sur (u/v)’',
          body: 'Dans (u/v)’ = (u’v - uv’)/v², l’ordre est crucial : on dérive d’abord le numérateur u’v, MOINS uv’ !'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Soit f(x) = x³ - 3x + 2. Calculez f’(x) et donnez l’équation de la tangente au point d’abscisse a = 2.',
        solution: 'f’(x) = 3x² - 3. f(2) = 4, f’(2) = 9. Tangente : y = 9(x - 2) + 4 = 9x - 14.'
      },
      {
        title: 'Exercice',
        statement: 'Dérivez g(x) = (2x + 1) / (x - 3) pour x ≠ 3.',
        solution: 'g’(x) = [2(x - 3) - (2x + 1)×1] / (x - 3)² = -7 / (x - 3)².'
      },
      {
        title: 'Exercice',
        statement: 'Dérivez h(x) = x √x pour x > 0.',
        solution: 'h’(x) = 1·√x + x·[1/(2√x)] = √x + (1/2)√x = (3/2)√x.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’équation de la tangente à C_f au point d’abscisse a est :',
        options: [
          'y = f(a)(x - a) + f’(a)',
          'y = f’(a)(x - a) + f(a)',
          'y = f’(x)(x - a) + f(a)',
          'y = f’(a)x + f(a)'
        ],
        correctIndex: 1,
        explanation: 'Le coefficient directeur est f’(a) et la droite passe par (a, f(a)).'
      },
      {
        title: 'Exercice',
        statement: 'La dérivée de (3x² - 5x + 7) est :',
        options: ['3x - 5', '6x - 5', '6x + 7', 'x³ - 5'],
        correctIndex: 1,
        explanation: '3(2x) - 5(1) + 0 = 6x - 5.'
      },
      {
        title: 'Exercice',
        statement: 'La dérivée de cos x est :',
        options: ['sin x', '-sin x', 'cos x', '-cos x'],
        correctIndex: 1,
        explanation: '(cos x)’ = -sin x et (sin x)’ = cos x.'
      },
      {
        title: 'Exercice',
        statement: 'La fonction f(x) = √x en x = 0 admet :',
        options: [
          'Une tangente horizontale',
          'Une demi-tangente verticale (non dérivable en 0)',
          'Une dérivée égale à 0',
          'Une discontinuité'
        ],
        correctIndex: 1,
        explanation: 'Le taux (√h - 0)/h = 1/√h → +∞ quand h → 0⁺.'
      }
    ],
    lexicon: [
      { term: 'Taux d’accroissement', definition: 'Quotient [f(a + h) - f(a)] / h représentant la pente de la sécante.' },
      { term: 'Point anguleux', definition: 'Point où la courbe admet deux demi-tangentes de pentes différentes à gauche et à droite.' }
    ]
  },
  {
    id: '1ere-maths-17-derivation-composee-variations',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 17,
    title: 'Dérivées composées et variations',
    subtitle: 'Dériver f(ax+b), uⁿ, √u et relier signe de f’ et extrema (Série S)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Appliquer la dérivation des fonctions composées (g ∘ u)’ = u’ · (g’ ∘ u)',
      'Utiliser les formules (uⁿ)’ = n u’ uⁿ⁻¹ et (√u)’ = u’ / (2√u)',
      'Déterminer le sens de variation et les extrema locaux d’une fonction grâce au signe de f’'
    ],
    memo: ['Dérivée composée : (g(u(x)))’ = u’(x) g’(u(x)). Si f’ > 0 sur un intervalle I, f est strictement croissante sur I. Un extremum local en a ∈ ]α, β[ implique f’(a) = 0 avec changement de signe.'],
    sections: [
      {
        title: '1. Formules de dérivation composée',
        paragraphs: ['Savoir dériver une fonction composée est indispensable pour étudier les fonctions trigonométriques, puissances ou irrationnelles.'],
        table: {
          headers: ['Fonction', 'Condition', 'Dérivée'],
          rows: [
            ['x ↦ f(ax + b)', 'f dérivable', 'a f’(ax + b)'],
            ['uⁿ (n ∈ ℤ*)', 'u dérivable (et u ≠ 0 si n < 0)', 'n u’ uⁿ⁻¹'],
            ['√u', 'u > 0 et dérivable', 'u’ / (2√u)'],
            ['cos(u) / sin(u)', 'u dérivable', '-u’ sin(u)  /  u’ cos(u)']
          ]
        }
      },
      {
        title: '2. Signe de f’ et recherche d’extrema',
        paragraphs: ['Sur un intervalle I : f’ ≥ 0 ⇒ f croissante ; f’ ≤ 0 ⇒ f décroissante ; f’ = 0 partout ⇒ f constante. Si f’ s’annule en a en changeant de signe (+ puis - ⇒ maximum local ; - puis + ⇒ minimum local). Attention : f’(a) = 0 sans changement de signe (ex. x³ en 0) ne donne PAS d’extremum (point d’inflexion).'],
        callouts: [{
          type: 'tip',
          title: 'Optimisation concrète',
          body: 'Pour maximiser une aire ou un volume sous contrainte, exprimez la grandeur en fonction d’une seule variable x, dérivez et cherchez où la dérivée s’annule en passant du + au -.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Dérivez f(x) = (3x² - 1)⁴.',
        solution: 'f’(x) = 4 × (6x) × (3x² - 1)³ = 24x (3x² - 1)³.'
      },
      {
        title: 'Exercice',
        statement: 'Dérivez g(x) = √(x² + 5) et étudiez ses variations sur ℝ.',
        solution: 'g’(x) = 2x / [2√(x² + 5)] = x / √(x² + 5). Du signe de x : décroissante sur ]-∞ ; 0], croissante sur [0 ; +∞[ (minimum √5 en 0).'
      },
      {
        title: 'Exercice',
        statement: 'Dérivez h(x) = sin(2x - π/3).',
        solution: 'h’(x) = 2 cos(2x - π/3).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La dérivée de cos(3x + 1) est :',
        options: ['-sin(3x + 1)', '-3 sin(3x + 1)', '3 sin(3x + 1)', '-3 cos(3x + 1)'],
        correctIndex: 1,
        explanation: 'On multiplie par u’(x) = 3 : -3 sin(3x + 1).'
      },
      {
        title: 'Exercice',
        statement: 'La dérivée de √(4x + 1) sur ]-1/4 ; +∞[ est :',
        options: ['1 / (2√(4x + 1))', '2 / √(4x + 1)', '4 / √(4x + 1)', '2√(4x + 1)'],
        correctIndex: 1,
        explanation: 'u’ / (2√u) = 4 / (2√(4x + 1)) = 2 / √(4x + 1).'
      },
      {
        title: 'Exercice',
        statement: 'Si f’(a) = 0 et que f’ est positive avant a et positive après a (ex. f(x) = x³ en 0), alors en a :',
        options: [
          'f admet un maximum',
          'f admet un minimum',
          'f n’admet pas d’extremum (point d’inflexion à tangente horizontale)',
          'f est discontinue'
        ],
        correctIndex: 2,
        explanation: 'Un extremum exige un changement de signe de f’.'
      },
      {
        title: 'Exercice',
        statement: 'La dérivée de 1 / (x² + 1)² est :',
        options: ['-4x / (x² + 1)³', '-2 / (x² + 1)³', '4x / (x² + 1)', '-2x / (x² + 1)²'],
        correctIndex: 0,
        explanation: '((x² + 1)⁻²)’ = -2(2x)(x² + 1)⁻³ = -4x / (x² + 1)³.'
      }
    ],
    lexicon: [
      { term: 'Extremum local', definition: 'Maximum ou minimum atteint par f sur un intervalle ouvert autour d’un point.' },
      { term: 'Point d’inflexion', definition: 'Point où la courbe traverse sa tangente (changement de concavité).' }
    ]
  },
  {
    id: '1ere-maths-18-etude-fonctions-rationnelles',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 18,
    title: 'Étude complète de fonctions polynômes et rationnelles',
    subtitle: 'Plan d’étude systématique, tableau de variation et tracé de courbe (L & S)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Mener de bout en bout le plan d’étude d’une fonction (domaine, limites, dérivée, variations, asymptotes, tracé)',
      'Déterminer les constantes a, b, c d’une écriture ax + b + c/(x - d) et l’asymptote oblique',
      'Étudier la position relative d’une courbe et de son asymptote'
    ],
    memo: ['Plan type : 1) Domaine et symétries ; 2) Limites aux bornes ; 3) Dérivabilité et signe de f’ ; 4) Tableau de variation ; 5) Asymptotes et position relative ; 6) Points particuliers, tangentes et tracé.'],
    sections: [
      {
        title: '1. Méthodologie complète d’étude de fonction',
        paragraphs: ['Pour étudier une fonction rationnelle comme f(x) = (x² + x + 1)/(x - 1), on vérifie d’abord le domaine (x ≠ 1), on calcule les limites en ±∞ et en 1⁻, 1⁺ (asymptote verticale x = 1). En divisant ou identifiant, f(x) = x + 2 + 3/(x - 1), ce qui révèle immédiatement l’asymptote oblique y = x + 2.'],
        table: {
          headers: ['Étape', 'Objectif concret'],
          rows: [
            ['1. D_f et symétries', 'Exclure les valeurs interdites ; tester parité ou centre de symétrie'],
            ['2. Limites aux bornes', 'Calculer en ±∞ et aux bornes finies ouvertes'],
            ['3. Dérivée f’ et variations', 'Factoriser f’ pour dresser son tableau de signes et les flèches de f'],
            ['4. Asymptotes & position', 'Étudier le signe de d(x) = f(x) - (ax + b) : C_f au-dessus si d > 0'],
            ['5. Tracé soigné', 'Placer asymptotes, tangentes horizontales, intersections avec les axes']
          ]
        }
      },
      {
        title: '2. Interprétation graphique d’équations f(x) = m',
        paragraphs: ['Le tableau de variation et le tracé permettent de discuter graphiquement le nombre de solutions de f(x) = m (paramètre réel m) en comptant les points d’intersection de C_f avec la droite horizontale y = m.'],
        callouts: [{
          type: 'tip',
          title: 'Cohérence du tableau',
          body: 'Vérifiez toujours que les valeurs aux extrémités des flèches sont compatibles (une flèche montante part d’une valeur inférieure à celle d’arrivée).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Soit f(x) = (x² - 3x + 6) / (x - 2). Écrivez f(x) sous la forme ax + b + c/(x - 2).',
        solution: 'x² - 3x + 6 = (x - 2)(x - 1) + 4, donc f(x) = x - 1 + 4/(x - 2).'
      },
      {
        title: 'Exercice',
        statement: 'Étudiez les variations de f(x) = x - 1 + 4/(x - 2) sur ℝ \\ {2}.',
        solution: 'f’(x) = 1 - 4/(x - 2)² = [(x - 2)² - 4]/(x - 2)² = x(x - 4)/(x - 2)². f’ > 0 sur ]-∞ ; 0[ ∪ ]4 ; +∞[, f’ < 0 sur ]0 ; 2[ ∪ ]2 ; 4[.'
      },
      {
        title: 'Exercice',
        statement: 'Étudiez la position de C_f par rapport à son asymptote oblique D : y = x - 1.',
        solution: 'f(x) - (x - 1) = 4/(x - 2). Positif pour x > 2 (C_f au-dessus de D) et négatif pour x < 2 (C_f en dessous de D).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Si f(x) - (2x + 1) = -5 / (x + 3), alors pour x > -3 la courbe C_f est :',
        options: [
          'Au-dessus de la droite y = 2x + 1',
          'En dessous de la droite y = 2x + 1',
          'Confondue avec la droite',
          'Symétrique par rapport à (Ox)'
        ],
        correctIndex: 1,
        explanation: 'Pour x > -3, x + 3 > 0 donc -5/(x + 3) < 0 : f(x) < 2x + 1.'
      },
      {
        title: 'Exercice',
        statement: 'Dans le tableau de variation d’une fonction rationnelle, une double barre verticale en x = 2 indique :',
        options: [
          'Un maximum local égal à 2',
          'Que 2 n’appartient pas au domaine de définition (valeur interdite)',
          'Une tangente horizontale',
          'Une racine de f'
        ],
        correctIndex: 1,
        explanation: 'La double barre sépare les intervalles autour d’une valeur exclue.'
      },
      {
        title: 'Exercice',
        statement: 'Les solutions de f(x) = m sont les abscisses des points d’intersection de C_f avec :',
        options: ['La droite verticale x = m', 'La droite horizontale y = m', 'La bissectrice y = x', 'L’axe (Oy)'],
        correctIndex: 1,
        explanation: 'f(x) correspond à l’ordonnée y.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle asymptote possède f(x) = (3x + 1)/(x - 2) en +∞ ?',
        options: ['y = 3', 'y = -1/2', 'x = 3', 'y = 3x'],
        correctIndex: 0,
        explanation: 'lim_{x→+∞} (3x/x) = 3 : asymptote horizontale y = 3.'
      }
    ],
    lexicon: [
      { term: 'Position relative', definition: 'Comparaison des ordonnées de C_f et d’une droite (au-dessus, en dessous, intersection) via le signe de f(x) - y.' },
      { term: 'Valeur interdite', definition: 'Nombre annulant un dénominateur ou rendant négatif un radicande, exclu de D_f.' }
    ]
  },
  {
    id: '1ere-maths-19-etude-trigo-irrationnelles',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 19,
    title: 'Étude de fonctions trigonométriques et irrationnelles',
    subtitle: 'Réduction d’intervalle d’étude, demi-tangentes et branches paraboliques (Série S)',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Réduire le domaine d’étude d’une fonction trigonométrique grâce à la périodicité et à la parité',
      'Étudier une fonction irrationnelle (domaine, dérivabilité aux bornes, asymptotes)',
      'Tracer avec précision une période complète ou une demi-conique'
    ],
    memo: ['Pour une fonction T-périodique et paire (ou impaire), il suffit de l’étudier sur [0 ; T/2]. Pour une fonction irrationnelle √u(x), attention à la non-dérivabilité éventuelle aux points où u(x) = 0 (demi-tangente verticale).'],
    sections: [
      {
        title: '1. Réduction d’étude des fonctions trigonométriques',
        paragraphs: ['Soit f(x) = cos(2x) - 2 cos x. Comme cos est 2π-périodique et paire, f est 2π-périodique et paire : on réduit l’étude à [0 ; π]. On complète sur [-π ; π] par symétrie / (Oy), puis sur ℝ par translations de 2π.'],
        table: {
          headers: ['Fonction type', 'Période', 'Intervalle d’étude réduit'],
          rows: [
            ['cos(ωx) ou sin(ωx)', 'T = 2π / ω', '[0 ; π / ω] si paire/impaire'],
            ['tan(x)', 'T = π (impaire)', '[0 ; π/2['],
            ['f(x) = √(x² - 1)', 'Non périodique, paire', '[1 ; +∞[ (attention en x = 1 : demi-tangente verticale)']
          ]
        }
      },
      {
        title: '2. Étude aux bornes d’une fonction irrationnelle',
        paragraphs: ['Pour f(x) = √(x² - 4), D_f = ]-∞ ; -2] ∪ [2 ; +∞[. La dérivée f’(x) = x / √(x² - 4) n’est définie que sur ]-∞ ; -2[ ∪ ]2 ; +∞[. En x = 2⁺, [f(x) - 0]/(x - 2) = √((x+2)/(x-2)) → +∞ : demi-tangente verticale. En +∞, f(x) - x = -4/(√(x²-4)+x) → 0 : asymptote oblique y = x.'],
        callouts: [{
          type: 'warning',
          title: 'Signe de x en -∞ avec √(x²)',
          body: 'Quand x → -∞, √(x² - 4) = |x| √(1 - 4/x²) = -x √(1 - 4/x²). L’asymptote en -∞ est donc y = -x, pas y = x !'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Déterminez la période et la parité de f(x) = sin(2x), puis donnez un intervalle d’étude minimal.',
        solution: 'Période T = 2π/2 = π. Impaire car sin(-2x) = -sin(2x). On étudie sur [0 ; π/2].'
      },
      {
        title: 'Exercice',
        statement: 'Étudiez la dérivabilité en x = 1⁺ de g(x) = √(x² - 1).',
        solution: '[g(x) - g(1)] / (x - 1) = √(x² - 1)/(x - 1) = √[(x + 1)/(x - 1)] → +∞ quand x → 1⁺ : non dérivable en 1, demi-tangente verticale.'
      },
      {
        title: 'Exercice',
        statement: 'Trouvez la dérivée de f(x) = cos(2x) - 2 cos x et ses zéros sur [0 ; π].',
        solution: 'f’(x) = -2 sin(2x) + 2 sin x = 2 sin x (1 - 2 cos x). Nulle pour sin x = 0 (x = 0, π) ou cos x = 1/2 (x = π/3).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle est la période de f(x) = cos(4x) ?',
        options: ['4π', '2π', 'π/2', 'π'],
        correctIndex: 2,
        explanation: 'T = 2π / 4 = π/2.'
      },
      {
        title: 'Exercice',
        statement: 'Si une fonction est 2π-périodique et impaire, on peut réduire son étude à :',
        options: ['[0 ; 2π]', '[0 ; π]', '[-π ; π]', '[0 ; π/4]'],
        correctIndex: 1,
        explanation: 'L’imparité permet de passer de [0 ; π] à [-π ; π] (amplitude 2π = une période).'
      },
      {
        title: 'Exercice',
        statement: 'Quand x → -∞, à quoi est égal √(x² + 1) / x ?',
        options: ['+1', '-1', '0', '+∞'],
        correctIndex: 1,
        explanation: '√(x² + 1) = |x|√(1 + 1/x²) = -x√(1 + 1/x²) pour x < 0, donc le quotient tend vers -1.'
      },
      {
        title: 'Exercice',
        statement: 'Pour g(x) = √(u(x)), aux bornes où u(a) = 0 et u’(a) ≠ 0, la courbe admet en général :',
        options: [
          'Une asymptote horizontale',
          'Une demi-tangente verticale',
          'Une tangente horizontale',
          'Un trou'
        ],
        correctIndex: 1,
        explanation: 'Le taux d’accroissement tend vers l’infini.'
      }
    ],
    lexicon: [
      { term: 'Périodicité', definition: 'Propriété d’une fonction dont les valeurs se répètent à intervalle fixe T : f(x + T) = f(x).' },
      { term: 'Demi-tangente verticale', definition: 'Droite verticale tangente d’un seul côté à une courbe lorsque le taux d’accroissement tend vers ±∞.' }
    ]
  },
  {
    id: '1ere-maths-20-primitives',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 20,
    title: 'Primitives d’une fonction continue',
    subtitle: 'Définition, primitives usuelles et unicité avec condition initiale (Série S)',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir une primitive F de f sur un intervalle I (F’ = f)',
      'Connaître le tableau des primitives usuelles et des formes u’uⁿ, u’/√u',
      'Déterminer l’unique primitive vérifiant une condition initiale F(x₀) = y₀'
    ],
    memo: ['F est une primitive de f sur I si F est dérivable sur I et F’ = f. Deux primitives de f sur un même intervalle diffèrent d’une constante C. Une primitive de u’ uⁿ (n ≠ -1) est uⁿ⁺¹ / (n + 1).'],
    sections: [
      {
        title: '1. Primitives usuelles et linéarité',
        paragraphs: ['Toute fonction continue sur un intervalle I admet une infinité de primitives de la forme F(x) + C (C ∈ ℝ). La primitive est linéaire : une primitive de af + bg est aF + bG.'],
        table: {
          headers: ['Fonction f', 'Une primitive F'],
          rows: [
            ['a (constante)', 'ax'],
            ['xⁿ (n ≠ -1)', 'xⁿ⁺¹ / (n + 1)'],
            ['1 / x²', '-1 / x'],
            ['1 / √x', '2√x'],
            ['cos(ax + b)  /  sin(ax + b)', 'sin(ax + b)/a  /  -cos(ax + b)/a'],
            ['u’ · uⁿ (n ≠ -1)', 'uⁿ⁺¹ / (n + 1)'],
            ['u’ / √u', '2√u']
          ]
        }
      },
      {
        title: '2. Condition initiale F(x₀) = y₀',
        paragraphs: ['Parmi toutes les primitives F(x) + C sur un intervalle I, il en existe une et une seule vérifiant F(x₀) = y₀ : il suffit de calculer C = y₀ - F(x₀).'],
        callouts: [{
          type: 'tip',
          title: 'Vérification infaillible',
          body: 'Dérivez toujours votre primitive F(x) trouvée : vous devez retrouver exactement f(x) !'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Déterminez toutes les primitives sur ℝ de f(x) = 3x² - 4x + 5.',
        solution: 'F(x) = x³ - 2x² + 5x + C (C ∈ ℝ).'
      },
      {
        title: 'Exercice',
        statement: 'Trouvez une primitive de g(x) = x (x² + 1)³ sur ℝ.',
        solution: 'Posons u(x) = x² + 1, u’(x) = 2x. g(x) = (1/2) u’ u³, donc G(x) = (1/2) × (u⁴/4) = (1/8)(x² + 1)⁴.'
      },
      {
        title: 'Exercice',
        statement: 'Déterminez la primitive F de f(x) = cos(2x) sur ℝ telle que F(π/4) = 2.',
        solution: 'F(x) = (1/2)sin(2x) + C. F(π/4) = (1/2)sin(π/2) + C = 1/2 + C = 2 => C = 3/2.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Une primitive sur ℝ de f(x) = 6x² + 1 est :',
        options: ['12x', '2x³ + x', '6x³ + x', '3x² + x'],
        correctIndex: 1,
        explanation: 'La dérivée de 2x³ + x est 6x² + 1.'
      },
      {
        title: 'Exercice',
        statement: 'Une primitive de u’(x) / √(u(x)) (avec u > 0) est :',
        options: ['√u', '2√u', '1 / (2√u)', 'u²/2'],
        correctIndex: 1,
        explanation: '(2√u)’ = 2 × u’/(2√u) = u’/√u.'
      },
      {
        title: 'Exercice',
        statement: 'Combien de primitives de f(x) = x² sur ℝ s’annulent en x = 1 ?',
        options: ['Aucune', 'Une seule : F(x) = x³/3 - 1/3', 'Une infinité', 'Deux'],
        correctIndex: 1,
        explanation: 'Une condition initiale F(x₀) = y₀ fixe de manière unique la constante C.'
      },
      {
        title: 'Exercice',
        statement: 'Une primitive de sin(3x) est :',
        options: ['3 cos(3x)', '-3 cos(3x)', '-(1/3) cos(3x)', '(1/3) cos(3x)'],
        correctIndex: 2,
        explanation: '[-(1/3)cos(3x)]’ = -(1/3)(-3 sin(3x)) = sin(3x).'
      }
    ],
    lexicon: [
      { term: 'Primitive', definition: 'Fonction F dérivable sur I dont la dérivée est égale à la fonction donnée f.' },
      { term: 'Constante d’intégration', definition: 'Nombre réel arbitraire C traduisant le fait qu’une constante a une dérivée nulle.' }
    ]
  },
  {
    id: '1ere-maths-21-suites-arith-geom',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 21,
    title: 'Suites numériques, arithmétiques et géométriques',
    subtitle: 'Modes de génération, terme général et sommes de termes (L & S)',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Distinguer suite explicite uₙ = f(n) et suite récurrente uₙ₊₁ = g(uₙ)',
      'Reconnaître et exprimer le terme général d’une suite arithmétique ou géométrique',
      'Calculer la somme des n premiers termes d’une suite arithmétique ou géométrique'
    ],
    memo: ['Suite arithmétique : uₙ = uₚ + (n - p)r ; S = (nb termes) × (1er + dernier)/2. Suite géométrique : uₙ = uₚ × qⁿ⁻ᵖ ; pour q ≠ 1, S = 1er terme × (1 - q^(nb termes)) / (1 - q).'],
    sections: [
      {
        title: '1. Comparaison des suites arithmétiques et géométriques',
        paragraphs: ['Une suite (uₙ) est une fonction définie sur ℕ (ou à partir d’un rang n₀). Pour étudier sa monotonie, on examine le signe de uₙ₊₁ - uₙ (ou le rapport uₙ₊₁/uₙ si uₙ > 0).'],
        table: {
          headers: ['Critère', 'Suite arithmétique (raison r)', 'Suite géométrique (raison q)'],
          rows: [
            ['Relation de récurrence', 'uₙ₊₁ = uₙ + r', 'uₙ₊₁ = q · uₙ'],
            ['Terme général (à partir de u₀)', 'uₙ = u₀ + nr', 'uₙ = u₀ · qⁿ'],
            ['Terme général (à partir de uₚ)', 'uₙ = uₚ + (n - p)r', 'uₙ = uₚ · qⁿ⁻ᵖ'],
            ['Somme des termes', 'N × (u_début + u_fin) / 2', 'u_début × (1 - q^N) / (1 - q) (q ≠ 1)']
          ]
        }
      },
      {
        title: '2. Suites arithmético-géométriques uₙ₊₁ = auₙ + b',
        paragraphs: ['Pour trouver le terme général d’une suite uₙ₊₁ = auₙ + b (a ≠ 1), on introduit la suite auxiliaire vₙ = uₙ - α où α = aα + b est le point fixe : (vₙ) est alors géométrique de raison a !'],
        callouts: [{
          type: 'tip',
          title: 'Nombre de termes d’une somme',
          body: 'De l’indice p à l’indice n inclus, il y a exactement (n - p + 1) termes ! De 0 à n, il y a (n + 1) termes.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Soit (uₙ) arithmétique avec u₃ = 11 et u₇ = 23. Trouvez r, u₀ et S = u₀ + u₁ + ... + u₁₀.',
        solution: '4r = 23 - 11 = 12 => r = 3. u₀ = 11 - 3×3 = 2. u₁₀ = 2 + 30 = 32. S = 11 × (2 + 32)/2 = 187.'
      },
      {
        title: 'Exercice',
        statement: 'Calculez S = 1 + 2 + 4 + 8 + ... + 2¹⁰.',
        solution: 'Suite géométrique de 1er terme 1, raison q = 2, comportant 11 termes : S = (1 - 2¹¹)/(1 - 2) = 2¹¹ - 1 = 2047.'
      },
      {
        title: 'Exercice',
        statement: 'Soit u₀ = 4 et uₙ₊₁ = 0,5 uₙ + 3. Montrez que vₙ = uₙ - 6 est géométrique et exprimez uₙ.',
        solution: 'vₙ₊₁ = 0,5 uₙ + 3 - 6 = 0,5(uₙ - 6) = 0,5 vₙ. v₀ = -2, donc vₙ = -2 × (0,5)ⁿ et uₙ = 6 - 2(0,5)ⁿ.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Pour une suite arithmétique telle que u₂ = 5 et u₅ = 17, la raison r vaut :',
        options: ['3', '4', '12', '6'],
        correctIndex: 1,
        explanation: 'u₅ - u₂ = 3r = 12 => r = 4.'
      },
      {
        title: 'Exercice',
        statement: 'Combien de termes comporte la somme u₂ + u₃ + ... + u₁₅ ?',
        options: ['13', '14', '15', '17'],
        correctIndex: 1,
        explanation: '15 - 2 + 1 = 14 termes.'
      },
      {
        title: 'Exercice',
        statement: 'La somme 1 + 2 + 3 + ... + 100 vaut :',
        options: ['5 000', '5 050', '10 000', '5 500'],
        correctIndex: 1,
        explanation: '100 × (1 + 100) / 2 = 50 × 101 = 5 050.'
      },
      {
        title: 'Exercice',
        statement: 'Si u₀ = 3 et q = -2, alors u₄ vaut :',
        options: ['-48', '48', '-24', '24'],
        correctIndex: 1,
        explanation: 'u₄ = 3 × (-2)⁴ = 3 × 16 = 48.'
      }
    ],
    lexicon: [
      { term: 'Raison', definition: 'Constante additive r (suite arithmétique) ou multiplicative q (suite géométrique) entre deux termes consécutifs.' },
      { term: 'Suite auxiliaire', definition: 'Suite intermédiaire (souvent géométrique) introduite pour expliciter une suite récurrente.' }
    ]
  },
  {
    id: '1ere-maths-22-convergence-recurrence',
    classId: 'premiere',
    subjectId: 'mathematiques',
    chapterNumber: 22,
    title: 'Convergence des suites et récurrence',
    subtitle: 'Limites de suites, théorème de convergence monotone et récurrence (Série S)',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Rédiger rigoureusement un raisonnement par récurrence (initialisation, hérédité, conclusion)',
      'Calculer la limite d’une suite (notamment qⁿ selon les valeurs de q)',
      'Utiliser le théorème de convergence monotone (croissante majorée / décroissante minorée)'
    ],
    memo: ['Toute suite croissante et majorée converge. Toute suite décroissante et minorée converge. Pour qⁿ : si |q| < 1, lim qⁿ = 0 ; si q > 1, lim qⁿ = +∞ ; si q ≤ -1, pas de limite.'],
    sections: [
      {
        title: '1. Le raisonnement par récurrence',
        paragraphs: ['Pour prouver une propriété P(n) pour tout n ≥ n₀ : 1) Initialisation : vérifier P(n₀) ; 2) Hérédité : supposer P(n) vraie à un rang fixé n ≥ n₀ (hypothèse de récurrence) et démontrer P(n + 1) ; 3) Conclusion : par récurrence, P(n) est vraie pour tout n ≥ n₀.'],
        table: {
          headers: ['Valeurs de q', 'Comportement de (qⁿ) quand n → +∞'],
          rows: [
            ['q > 1', 'Diverge vers +∞'],
            ['q = 1', 'Suite constante égale à 1 (converge vers 1)'],
            ['-1 < q < 1', 'Converge vers 0'],
            ['q ≤ -1', 'Diverge (oscillations, pas de limite)']
          ]
        }
      },
      {
        title: '2. Théorèmes de convergence et point fixe',
        paragraphs: ['Le théorème de convergence monotone assure qu’une suite croissante majorée converge vers une limite finie L (sans la calculer directement). Si uₙ₊₁ = f(uₙ) avec f continue sur un intervalle contenant les termes et L, alors L vérifie L = f(L).'],
        callouts: [{
          type: 'warning',
          title: 'Majorée ≠ Limite égale au majorant',
          body: 'Si (uₙ) est croissante et majorée par 5, elle converge vers une limite L ≤ 5, pas forcément égale à 5 !'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Démontrez par récurrence que pour tout n ≥ 0, uₙ ≥ 2 où u₀ = 5 et uₙ₊₁ = √(uₙ + 2).',
        solution: 'Init : u₀ = 5 ≥ 2. Hérédité : si uₙ ≥ 2, alors uₙ + 2 ≥ 4 ⇒ √(uₙ + 2) ≥ √4 = 2, donc uₙ₊₁ ≥ 2. Conclusion : ∀n ≥ 0, uₙ ≥ 2.'
      },
      {
        title: 'Exercice',
        statement: 'Déterminez la limite de uₙ = 7 - 4 × (0,8)ⁿ quand n → +∞.',
        solution: 'Comme -1 < 0,8 < 1, lim (0,8)ⁿ = 0, donc lim uₙ = 7.'
      },
      {
        title: 'Exercice',
        statement: 'Soit (uₙ) définie par uₙ₊₁ = (1/3)uₙ + 4, croissante et majorée. Quelle est sa limite L ?',
        solution: 'La suite converge vers L vérifiant L = (1/3)L + 4 ⇒ (2/3)L = 4 ⇒ L = 6.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Si -1 < q < 1, quelle est la limite de qⁿ lorsque n → +∞ ?',
        options: ['+∞', '1', '0', 'Pas de limite'],
        correctIndex: 2,
        explanation: 'Les puissances successives d’un nombre compris strictement entre -1 et 1 tendent vers 0.'
      },
      {
        title: 'Exercice',
        statement: 'Une suite décroissante et minorée par 3 :',
        options: [
          'Diverge vers -∞',
          'Converge vers une limite L ≥ 3',
          'Converge obligatoirement vers 3',
          'Est constante'
        ],
        correctIndex: 1,
        explanation: 'Théorème de convergence monotone : toute suite décroissante minorée par m converge vers L ≥ m.'
      },
      {
        title: 'Exercice',
        statement: 'Dans un raisonnement par récurrence, l’étape consistant à vérifier P(0) s’appelle :',
        options: ['L’hérédité', 'L’initialisation', 'La contraposée', 'La convergence'],
        correctIndex: 1,
        explanation: 'On amorce la chaîne de récurrence au premier rang n₀.'
      },
      {
        title: 'Exercice',
        statement: 'La suite ((-1)ⁿ) :',
        options: [
          'Converge vers 0',
          'Converge vers 1',
          'N’a pas de limite (diverge)',
          'Tend vers -∞'
        ],
        correctIndex: 2,
        explanation: 'Elle alterne indéfiniment entre +1 et -1.'
      }
    ],
    lexicon: [
      { term: 'Suite convergente', definition: 'Suite admettant une limite finie L ∈ ℝ lorsque n tend vers +∞.' },
      { term: 'Récurrence', definition: 'Principe de démonstration sur ℕ combinant initialisation au rang initial et hérédité de n à n + 1.' }
    ]
  }
];
