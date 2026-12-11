function buildM3Lesson({
  id,
  part,
  chapter,
  title,
  description,
  duration,
  tags,
  objectives,
  prerequisites,
  diagnosticQuiz,
  diagram,
  sections,
  quiz,
  exercises,
  memo,
  lexicon,
  flashcards
}) {
  return {
    id,
    isDemo: false,
    status: 'terminée',
    classId: '3eme',
    subjectId: 'mathematiques',
    series: 'Tronc commun (BFEM)',
    categoryId: 'cours',
    part,
    chapter,
    title,
    description,
    duration,
    offlineReady: true,
    hasVideo: false,
    tags,
    objectives,
    prerequisites,
    ...(diagnosticQuiz ? { diagnosticQuiz } : {}),
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)),
    quiz,
    exercises,
    memo,
    lexicon,
    ...(flashcards ? { flashcards } : {})
  };
}

export const LESSONS_3EME_MATHS_PART1 = [
  buildM3Lesson({
    id: '3eme-maths-01-racine-carree',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 1 : Racine carrée',
    title: 'Racine carrée',
    description:
      'Définition de $\\sqrt{a}$ ($a \\ge 0$), propriétés opératoires ($\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$), simplification $a\\sqrt{b}$, suppression du radical au dénominateur (expression conjuguée), comparaison et résolution de $x^2 = a$.',
    duration: '12 h',
    tags: ['Racine carrée', 'Radicaux', 'Conjugué', 'BFEM'],
    objectives: [
      'Définir la racine carrée d’un nombre positif et connaître son domaine d’existence ($a \\ge 0$).',
      'Appliquer les propriétés opératoires pour simplifier et réduire une expression sous la forme $a\\sqrt{b}$.',
      'Rendre rationnel un dénominateur contenant un radical à l’aide de $\\sqrt{b}$ ou de l’expression conjuguée.',
      'Comparer deux nombres comportant des radicaux et résoudre l’équation $x^2 = a$ selon le signe de $a$.'
    ],
    prerequisites: [
      'Carrés parfaits de $1^2$ à $15^2$ ($1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225$).',
      'Identités remarquables de 4ème : $(a+b)^2$, $(a-b)^2$ et $(a-b)(a+b) = a^2 - b^2$.',
      'Règles de calcul sur les fractions et les puissances.'
    ],
    diagnosticQuiz: [
      {
        id: 'dq1',
        question: 'Quel est le carré de $-7$ ?',
        options: ['$-49$', '$49$', '$-14$', '$14$'],
        correctIndex: 1,
        explanation: '$(-7)^2 = (-7) \\times (-7) = 49$ : le carré d’un réel est toujours positif ou nul.'
      },
      {
        id: 'dq2',
        question: 'À quoi est égal $(a - b)(a + b)$ ?',
        options: ['$a^2 + b^2$', '$a^2 - 2ab + b^2$', '$a^2 - b^2$', '$(a-b)^2$'],
        correctIndex: 2,
        explanation: 'C’est la 3ème identité remarquable : $(a - b)(a + b) = a^2 - b^2$, indispensable pour l’expression conjuguée.'
      },
      {
        id: 'dq3',
        question: 'Parmi ces nombres, lequel est un carré parfait ?',
        options: ['$48$', '$72$', '$144$', '$125$'],
        correctIndex: 2,
        explanation: '$144 = 12^2$ est un carré parfait ($12 \\times 12 = 144$).'
      }
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Définition et condition d’existence',
        paragraphs: [
          'En géométrie comme en algèbre, on cherche souvent la longueur du côté d’un carré connaissant son aire. C’est précisément le rôle de la racine carrée.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Définition de $\\sqrt{a}$ et domaine d’existence',
            contenu: [
              'Soit $a$ un nombre réel positif ou nul ($a \\ge 0$). On appelle racine carrée de $a$, notée $\\sqrt{a}$, l’unique nombre réel positif ou nul dont le carré est égal à $a$.',
              'Le symbole $\\sqrt{\\phantom{x}}$ s’appelle le radical, et le nombre $a$ placé dessous s’appelle le radicande. Un nombre strictement négatif n’a jamais de racine carrée réelle (par exemple, $\\sqrt{-9}$ n’existe pas dans $\\mathbb{R}$).'
            ],
            formules: [
              '\\text{Pour } a \\ge 0 : \\quad \\sqrt{a} \\ge 0 \\quad \\text{et} \\quad (\\sqrt{a})^2 = a'
            ],
            tableau: {
              headers: ['Carré parfait $a$', '$0$', '$1$', '$4$', '$9$', '$16$', '$25$', '$36$', '$49$', '$64$', '$81$', '$100$', '$121$', '$144$'],
              rows: [['Racine $\\sqrt{a}$', '$0$', '$1$', '$2$', '$3$', '$4$', '$5$', '$6$', '$7$', '$8$', '$9$', '$10$', '$11$', '$12$']]
            }
          },
          {
            numero: '1.2',
            titre: 'Racine carrée d’un carré : $\\sqrt{a^2} = |a|$',
            contenu: [
              'Quel que soit le nombre réel $a$ (positif ou négatif), son carré $a^2$ est toujours positif ou nul, donc $\\sqrt{a^2}$ existe toujours et est positif ou nul.',
              'Ainsi, $\\sqrt{a^2} = |a|$ : cela vaut $a$ si $a \\ge 0$, et $-a$ si $a < 0$.'
            ],
            formules: ['\\sqrt{a^2} = |a| = \\begin{cases} a & \\text{si } a \\ge 0 \\\\ -a & \\text{si } a < 0 \\end{cases}'],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : calculer $\\sqrt{a^2}$ sans piège de signe',
              enonce: 'Calculer $E = \\sqrt{(-6)^2}$ et $F = \\sqrt{(2 - \\sqrt{5})^2}$.',
              etapes: [
                'Pour $E$ : $(-6)^2 = 36$, donc $E = \\sqrt{36} = 6 = |-6|$.',
                'Pour $F$ : on compare $2$ et $\\sqrt{5}$ en élevant au carré : $2^2 = 4$ et $(\\sqrt{5})^2 = 5$. Comme $4 < 5$, on a $2 < \\sqrt{5}$, donc $2 - \\sqrt{5} < 0$.',
                'Par suite, $F = |2 - \\sqrt{5}| = -(2 - \\sqrt{5}) = \\sqrt{5} - 2$.'
              ],
              conclusion: '$E = 6$ et $F = \\sqrt{5} - 2$ (les deux résultats sont bien positifs).'
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Propriétés opératoires sur les radicaux',
        paragraphs: [
          'Les racines carrées se combinent très bien avec la multiplication et la division, mais jamais directement avec l’addition ou la soustraction.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Produit et quotient de racines carrées',
            contenu: [
              'Pour tous nombres réels positifs $a \\ge 0$ et $b \\ge 0$, la racine carrée d’un produit est égale au produit des racines carrées.',
              'De même, pour $a \\ge 0$ et $b > 0$, la racine carrée d’un quotient est égale au quotient des racines carrées.'
            ],
            formules: [
              '\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b} \\quad (a \\ge 0,\\; b \\ge 0)',
              '\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}} \\quad (a \\ge 0,\\; b > 0)'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : produit et quotient',
              enonce: 'Calculer $P = \\sqrt{2} \\times \\sqrt{18}$ et $Q = \\sqrt{\\frac{49}{16}}$.',
              etapes: [
                '$P = \\sqrt{2 \\times 18} = \\sqrt{36} = 6$.',
                '$Q = \\frac{\\sqrt{49}}{\\sqrt{16}} = \\frac{7}{4} = 1,75$.'
              ],
              conclusion: '$P = 6$ et $Q = \\frac{7}{4}$.'
            }
          },
          {
            numero: '2.2',
            titre: 'Somme et différence : ce qui est interdit',
            contenu: [
              'En général, pour $a > 0$ et $b > 0$, $\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$ et $\\sqrt{a - b} \\neq \\sqrt{a} - \\sqrt{b}$.',
              'Contre-exemple classique au BFEM : $\\sqrt{9 + 16} = \\sqrt{25} = 5$, alors que $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7 \\neq 5$.'
            ],
            erreursFrequentes: [
              '1) Écrire $\\sqrt{9 + 16} = \\sqrt{9} + \\sqrt{16} = 7$ au lieu de calculer d’abord sous le radical ($\\sqrt{25} = 5$).',
              '2) Additionner des radicaux différents comme $\\sqrt{2} + \\sqrt{3} = \\sqrt{5}$ (faux : on ne peut regrouper que des termes ayant le même radical).'
            ]
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Simplifier $a\\sqrt{b}$ et rendre rationnel un dénominateur',
        paragraphs: [
          'C’est le savoir-faire le plus évalué dans l’exercice 1 du BFEM au Sénégal.'
        ],
        subsections: [
          {
            numero: '3.1',
            titre: 'Écrire sous la forme $a\\sqrt{b}$ et réduire une somme',
            contenu: [
              'Pour simplifier $\\sqrt{N}$ sous la forme $a\\sqrt{b}$ (avec $b$ entier naturel le plus petit possible), on décompose $N$ en produit faisant apparaître le plus grand carré parfait possible.',
              'Une fois tous les radicaux ramenés au même radical $\\sqrt{b}$, on factorise par $\\sqrt{b}$ exactement comme avec une lettre $x$.'
            ],
            methode: [
              'Repérer le radical cible $\\sqrt{b}$ (souvent donné dans l’énoncé, ex. $\\sqrt{2}$ ou $\\sqrt{3}$).',
              'Diviser chaque radicande par $b$ pour faire apparaître un carré parfait ($4, 9, 16, 25, 36\\dots$).',
              'Appliquer $\\sqrt{k^2 \\times b} = k\\sqrt{b}$, puis réduire les coefficients devant $\\sqrt{b}$.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : réduire une somme (type BFEM)',
              enonce: 'Écrire $A = 3\\sqrt{8} - 5\\sqrt{18} + \\sqrt{50}$ sous la forme $a\\sqrt{2}$.',
              etapes: [
                '$\\sqrt{8} = \\sqrt{4 \\times 2} = 2\\sqrt{2}$.',
                '$\\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}$.',
                '$\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}$.',
                '$A = 3(2\\sqrt{2}) - 5(3\\sqrt{2}) + 5\\sqrt{2} = (6 - 15 + 5)\\sqrt{2} = -4\\sqrt{2}$.'
              ],
              conclusion: '$A = -4\\sqrt{2}$.'
            }
          },
          {
            numero: '3.2',
            titre: 'Supprimer un radical au dénominateur (expression conjuguée)',
            contenu: [
              'Cas 1 — Dénominateur de la forme $k\\sqrt{b}$ : on multiplie le numérateur et le dénominateur par $\\sqrt{b}$.',
              'Cas 2 — Dénominateur de la forme $u + \\sqrt{v}$ ou $\\sqrt{u} - \\sqrt{v}$ : on multiplie le numérateur et le dénominateur par son expression conjuguée (obtenue en changeant le signe entre les deux termes) pour appliquer $(A - B)(A + B) = A^2 - B^2$.'
            ],
            formules: [
              '\\frac{c}{\\sqrt{b}} = \\frac{c\\sqrt{b}}{b} \\qquad \\text{et} \\qquad (\\sqrt{a} - \\sqrt{b})(\\sqrt{a} + \\sqrt{b}) = a - b'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : expression conjuguée',
              enonce: 'Rendre rationnel le dénominateur de $B = \\frac{6}{\\sqrt{5} - \\sqrt{2}}$.',
              etapes: [
                'L’expression conjuguée de $\\sqrt{5} - \\sqrt{2}$ est $\\sqrt{5} + \\sqrt{2}$.',
                '$B = \\frac{6(\\sqrt{5} + \\sqrt{2})}{(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2})} = \\frac{6(\\sqrt{5} + \\sqrt{2})}{5 - 2} = \\frac{6(\\sqrt{5} + \\sqrt{2})}{3}$.',
                'On simplifie par $3$ : $B = 2(\\sqrt{5} + \\sqrt{2}) = 2\\sqrt{5} + 2\\sqrt{2}$.'
              ],
              conclusion: '$B = 2\\sqrt{5} + 2\\sqrt{2}$.'
            }
          }
        ]
      },
      {
        id: 'sec-4',
        title: '4. Comparaison et résolution de l’équation $x^2 = a$',
        paragraphs: [
          'Les racines carrées permettent de comparer des grandeurs exactes et de résoudre les équations simples du second degré.'
        ],
        subsections: [
          {
            numero: '4.1',
            titre: 'Comparer deux nombres comportant des racines carrées',
            contenu: [
              'Deux nombres réels positifs sont rangés dans le même ordre que leurs carrés : pour $x \\ge 0$ et $y \\ge 0$, $x < y \\iff x^2 < y^2$.',
              'Attention : si les deux nombres sont négatifs, leurs carrés sont rangés dans l’ordre inverse !'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : comparer $3\\sqrt{5}$ et $2\\sqrt{11}$',
              enonce: 'Comparer sans calculatrice les deux nombres positifs $3\\sqrt{5}$ et $2\\sqrt{11}$.',
              etapes: [
                '$(3\\sqrt{5})^2 = 3^2 \\times 5 = 9 \\times 5 = 45$.',
                '$(2\\sqrt{11})^2 = 2^2 \\times 11 = 4 \\times 11 = 44$.',
                'Comme $45 > 44$ et que $3\\sqrt{5} > 0$ et $2\\sqrt{11} > 0$, on en déduit $3\\sqrt{5} > 2\\sqrt{11}$.'
              ],
              conclusion: '$3\\sqrt{5} > 2\\sqrt{11}$.'
            }
          },
          {
            numero: '4.2',
            titre: 'Résolution de l’équation $x^2 = a$',
            contenu: [
              'Le nombre de solutions réelles de l’équation $x^2 = a$ dépend uniquement du signe de $a$ :'
            ],
            tableau: {
              headers: ['Signe de $a$', 'Nombre de solutions', 'Ensemble des solutions $S$'],
              rows: [
                ['$a > 0$', '2 solutions opposées', '$S = \\{-\\sqrt{a} \\,;\\, \\sqrt{a}\\}$'],
                ['$a = 0$', '1 solution unique', '$S = \\{0\\}$'],
                ['$a < 0$', 'Aucune solution réelle', '$S = \\varnothing$']
              ]
            },
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : jardin carré à Thiès',
              enonce: 'À Thiès, un jardin carré a une aire de $75\\text{ m}^2$. Calculer la valeur exacte de son côté $c$ sous la forme $a\\sqrt{3}$.',
              etapes: [
                'L’aire vaut $c^2 = 75$. L’équation $c^2 = 75$ a deux solutions réelles : $\\sqrt{75}$ et $-\\sqrt{75}$.',
                'Comme une longueur est strictement positive ($c > 0$), on retient uniquement $c = \\sqrt{75}$.',
                'On simplifie : $c = \\sqrt{25 \\times 3} = 5\\sqrt{3}\\text{ m}$.'
              ],
              conclusion: 'Le côté du jardin mesure exactement $5\\sqrt{3}\\text{ m}$ (soit environ $8,66\\text{ m}$).'
            },
            erreursFrequentes: [
              '1) Oublier la solution négative $-\\sqrt{a}$ lorsqu’on résout $x^2 = a$ dans $\\mathbb{R}$ (ex. $x^2 = 9$ donne $S = \\{-3 \\,;\\, 3\\}$, pas seulement $3$).',
              '2) Écrire $x = \\sqrt{-4} = -2$ pour $x^2 = -4$, alors qu’un carré ne peut jamais être négatif ($S = \\varnothing$).'
            ]
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Simplifier $\\sqrt{48}$ sous la forme $a\\sqrt{3}$ :', options: ['$4\\sqrt{3}$', '$3\\sqrt{4}$', '$16\\sqrt{3}$', '$2\\sqrt{12}$'], correctIndex: 0, explanation: '$\\sqrt{48} = \\sqrt{16 \\times 3} = 4\\sqrt{3}$.' },
      { id: 'q2', question: 'Que vaut $\\sqrt{(-5)^2}$ ?', options: ['$-5$', '$5$', '$25$', '$-25$'], correctIndex: 1, explanation: '$\\sqrt{a^2} = |a|$, donc $\\sqrt{(-5)^2} = |-5| = 5$.' },
      { id: 'q3', question: 'Quelles sont les solutions réelles de $x^2 = 7$ ?', options: ['$7$ et $-7$', '$\\sqrt{7}$ et $-\\sqrt{7}$', '$\\sqrt{7}$ seulement', 'Aucune solution'], correctIndex: 1, explanation: 'Comme $7 > 0$, il y a deux solutions opposées : $-\\sqrt{7}$ et $\\sqrt{7}$.' },
      { id: 'q4', question: 'Rendre rationnel le dénominateur de $\\frac{6}{\\sqrt{3}}$ :', options: ['$2\\sqrt{3}$', '$6\\sqrt{3}$', '$3\\sqrt{2}$', '$2$'], correctIndex: 0, explanation: '$\\frac{6\\sqrt{3}}{(\\sqrt{3})^2} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$.' },
      { id: 'q5', question: 'Que vaut $\\sqrt{9 + 16}$ ?', options: ['$7$', '$5$', '$25$', '$12$'], correctIndex: 1, explanation: '$\\sqrt{9 + 16} = \\sqrt{25} = 5$ (jamais $\\sqrt{9} + \\sqrt{16}$).' },
      { id: 'q6', question: 'Calculer $\\sqrt{3} \\times \\sqrt{12}$ :', options: ['$6$', '$15$', '$36$', '$4\\sqrt{3}$'], correctIndex: 0, explanation: '$\\sqrt{3 \\times 12} = \\sqrt{36} = 6$.' },
      { id: 'q7', question: 'Simplifier $\\sqrt{75} - \\sqrt{12}$ :', options: ['$\\sqrt{63}$', '$3\\sqrt{3}$', '$7\\sqrt{3}$', '$5\\sqrt{3}$'], correctIndex: 1, explanation: '$\\sqrt{75} = 5\\sqrt{3}$ et $\\sqrt{12} = 2\\sqrt{3}$, donc $5\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3}$.' },
      { id: 'q8', question: 'Quelle est l’expression conjuguée de $\\sqrt{7} - 2$ ?', options: ['$\\sqrt{7} - 2$', '$-\\sqrt{7} - 2$', '$\\sqrt{7} + 2$', '$7 + 4$'], correctIndex: 2, explanation: 'On change le signe entre les deux termes : le conjugué de $\\sqrt{7} - 2$ est $\\sqrt{7} + 2$.' },
      { id: 'q9', question: 'Calculer $(\\sqrt{5} - 2)(\\sqrt{5} + 2)$ :', options: ['$1$', '$3$', '$9$', '$\\sqrt{5}$'], correctIndex: 0, explanation: '$(\\sqrt{5})^2 - 2^2 = 5 - 4 = 1$.' },
      { id: 'q10', question: 'Quel est le plus grand nombre entre $2\\sqrt{7}$ et $3\\sqrt{3}$ ?', options: ['$3\\sqrt{3}$', '$2\\sqrt{7}$', 'Ils sont égaux', 'Impossible à savoir'], correctIndex: 1, explanation: '$(2\\sqrt{7})^2 = 28$ et $(3\\sqrt{3})^2 = 27$. Comme $28 > 27$, $2\\sqrt{7} > 3\\sqrt{3}$.' },
      { id: 'q11', question: 'Combien de solutions réelles possède l’équation $x^2 + 9 = 0$ ?', options: ['$2$', '$1$', '$0$ (aucune)', '$3$'], correctIndex: 2, explanation: '$x^2 = -9 < 0$, or un carré est toujours positif ou nul : $S = \\varnothing$.' },
      { id: 'q12', question: 'Simplifier $\\sqrt{\\frac{81}{25}}$ :', options: ['$\\frac{9}{25}$', '$\\frac{81}{5}$', '$\\frac{9}{5}$', '$\\frac{3}{5}$'], correctIndex: 2, explanation: '$\\frac{\\sqrt{81}}{\\sqrt{25}} = \\frac{9}{5}$.' }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Réduire une somme de radicaux (type BFEM)',
        statement: 'Écrire sous la forme $a\\sqrt{2}$ :\n\\[A = 3\\sqrt{8} - 5\\sqrt{18} + \\sqrt{50}\\]',
        solution: 'On extrait les carrés parfaits de chaque radical :\n\\[\\sqrt{8} = \\sqrt{4 \\times 2} = 2\\sqrt{2}\\]\n\\[\\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}\\]\n\\[\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}\\]\nOn remplace dans $A$ :\n\\[A = 3(2\\sqrt{2}) - 5(3\\sqrt{2}) + 5\\sqrt{2} = (6 - 15 + 5)\\sqrt{2} = -4\\sqrt{2}\\]'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Supprimer un radical au dénominateur',
        statement: 'Écrire sans radical au dénominateur :\n\\[B = \\frac{3}{\\sqrt{5} - \\sqrt{2}} \\qquad \\text{et} \\qquad C = \\frac{10}{\\sqrt{5}}\\]',
        solution: '1) Pour $B$, on multiplie numérateur et dénominateur par le conjugué $\\sqrt{5} + \\sqrt{2}$ :\n\\[B = \\frac{3(\\sqrt{5} + \\sqrt{2})}{(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2})} = \\frac{3(\\sqrt{5} + \\sqrt{2})}{5 - 2} = \\sqrt{5} + \\sqrt{2}\\]\n2) Pour $C$, on multiplie par $\\sqrt{5}$ :\n\\[C = \\frac{10\\sqrt{5}}{5} = 2\\sqrt{5}\\]'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Développer et simplifier avec radicaux',
        statement: 'Développer et réduire :\n\\[D = (2\\sqrt{3} - 3)^2 \\qquad \\text{et} \\qquad E = (3\\sqrt{2} - \\sqrt{7})(3\\sqrt{2} + \\sqrt{7})\\]',
        solution: '1) On applique $(a - b)^2 = a^2 - 2ab + b^2$ :\n\\[D = (2\\sqrt{3})^2 - 2 \\times 2\\sqrt{3} \\times 3 + 3^2 = 12 - 12\\sqrt{3} + 9 = 21 - 12\\sqrt{3}\\]\n2) On applique $(a - b)(a + b) = a^2 - b^2$ :\n\\[E = (3\\sqrt{2})^2 - (\\sqrt{7})^2 = 18 - 7 = 11\\]'
      },
      {
        id: 'ex4',
        title: 'Exercice 4 : Comparaison et valeur absolue',
        statement: '1) Comparer $4\\sqrt{3}$ et $5\\sqrt{2}$.\n2) En déduire une écriture sans radical de $F = \\sqrt{(4\\sqrt{3} - 5\\sqrt{2})^2}$.',
        solution: '1) On calcule les carrés des deux nombres positifs :\n\\[(4\\sqrt{3})^2 = 16 \\times 3 = 48 \\qquad \\text{et} \\qquad (5\\sqrt{2})^2 = 25 \\times 2 = 50\\]\nComme $48 < 50$, on a $4\\sqrt{3} < 5\\sqrt{2}$, donc $4\\sqrt{3} - 5\\sqrt{2} < 0$.\n2) Par définition, $F = |4\\sqrt{3} - 5\\sqrt{2}| = -(4\\sqrt{3} - 5\\sqrt{2}) = 5\\sqrt{2} - 4\\sqrt{3}$.'
      },
      {
        id: 'ex5',
        title: 'Exercice 5 : Problème BFEM — Terrain maraîcher à Thiès',
        statement: 'Un champ carré à Thiès a une aire de $75\\text{ m}^2$.\n1) Calculer la valeur exacte de son côté $c$ sous la forme $a\\sqrt{3}$.\n2) Calculer son périmètre $P$ sous la forme $k\\sqrt{3}$, puis en donner une valeur approchée au mètre près (on prendra $\\sqrt{3} \\approx 1,73$).',
        solution: '1) $c^2 = 75$ avec $c > 0$, donc :\n\\[c = \\sqrt{75} = \\sqrt{25 \\times 3} = 5\\sqrt{3}\\text{ m}\\]\n2) Le périmètre vaut :\n\\[P = 4 \\times c = 4 \\times 5\\sqrt{3} = 20\\sqrt{3}\\text{ m}\\]\nValeur approchée : $P \\approx 20 \\times 1,73 = 34,6\\text{ m}$, soit environ $35\\text{ m}$ de clôture.'
      }
    ],
    memo: [
      'Pour $a \\ge 0$ : $(\\sqrt{a})^2 = a$ et $\\sqrt{a} \\ge 0$. Un nombre négatif n’a pas de racine carrée réelle.',
      'Pour tout réel $a$ : $\\sqrt{a^2} = |a|$ (toujours positif).',
      '$\\sqrt{a \\times b} = \\sqrt{a}\\sqrt{b}$ et $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$ ($b > 0$), mais JAMAIS $\\sqrt{a+b} = \\sqrt{a}+\\sqrt{b}$.',
      'Pour rendre rationnel $\\frac{1}{\\sqrt{a} - b}$, on multiplie haut et bas par le conjugué $\\sqrt{a} + b$.',
      'Équation $x^2 = a$ : deux solutions $\\pm\\sqrt{a}$ si $a > 0$ ; $0$ si $a = 0$ ; aucune solution si $a < 0$.'
    ],
    lexicon: [
      { term: 'Radical', def: 'Symbole $\\sqrt{\\phantom{x}}$ désignant la racine carrée positive.' },
      { term: 'Radicande', def: 'Nombre ou expression positif placé sous le symbole radical.' },
      { term: 'Carré parfait', def: 'Entier égal au carré d’un autre entier ($1, 4, 9, 16, 25, 36, 49, 64, 81, 100\\dots$).' },
      { term: 'Expression conjuguée', def: 'Pour $u - v$, son conjugué est $u + v$ ; leur produit vaut $u^2 - v^2$, ce qui supprime les radicaux.' },
      { term: 'Rendre rationnel un dénominateur', def: 'Transformer une fraction pour qu’aucune racine carrée ne figure plus au dénominateur.' }
    ],
    flashcards: [
      { tag: 'Définition', front: 'Que vaut $\\sqrt{a^2}$ pour tout nombre réel $a$ ?', back: '$\\sqrt{a^2} = |a|$ (égal à $a$ si $a \\ge 0$, et à $-a$ si $a < 0$). Exemple : $\\sqrt{(-5)^2} = 5$.' },
      { tag: 'Piège BFEM', front: 'Est-ce que $\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$ ?', back: 'NON ! Contre-exemple : $\\sqrt{9 + 16} = \\sqrt{25} = 5$, alors que $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$.' },
      { tag: 'Propriété', front: 'Comment simplifier $\\sqrt{72}$ sous la forme $a\\sqrt{b}$ ?', back: 'On extrait le plus grand carré parfait : $\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}$.' },
      { tag: 'Méthode', front: 'Quelle est l’expression conjuguée de $\\sqrt{a} - b$ et à quoi sert-elle ?', back: '$\\sqrt{a} + b$. Elle permet de supprimer le radical au dénominateur grâce à $(\\sqrt{a} - b)(\\sqrt{a} + b) = a - b^2$.' },
      { tag: 'Comparaison', front: 'Comment comparer deux nombres positifs avec radicaux (ex. $3\\sqrt{5}$ et $2\\sqrt{11}$) ?', back: 'On compare leurs carrés : $(3\\sqrt{5})^2 = 45$ et $(2\\sqrt{11})^2 = 44$, donc $3\\sqrt{5} > 2\\sqrt{11}$.' },
      { tag: 'Équation', front: 'Quelles sont les solutions de $x^2 = a$ selon le signe de $a$ ?', back: 'Si $a > 0$ : deux solutions $\\sqrt{a}$ et $-\\sqrt{a}$. Si $a = 0$ : $x = 0$. Si $a < 0$ : aucune solution réelle ($S = \\varnothing$).' }
    ]
  }),
  buildM3Lesson({
    id: '3eme-maths-02-applications-affines',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 2 : Applications affines',
    title: 'Applications affines et applications affines par intervalles',
    description:
      'Définition $f(x) = ax + b$, sens de variation selon le signe de $a$, détermination de $a$ et $b$ à partir de deux images, représentation graphique et applications affines par intervalles ($|ax + b|$).',
    duration: '10 h',
    tags: ['Application affine', 'Coefficient directeur', 'Ordonnée à l’origine', 'Intervalles', 'BFEM'],
    objectives: [
      'Reconnaître une application affine $f(x) = ax + b$, identifier son coefficient directeur $a$ et son ordonnée à l’origine $b$.',
      'Déterminer l’expression d’une application affine connaissant deux nombres et leurs images.',
      'Étudier le sens de variation d’une application affine et tracer sa droite représentative dans un repère.',
      'Exprimer une fonction comportant une valeur absolue (ex. $|ax + b|$) comme application affine par intervalles.'
    ],
    prerequisites: [
      'Applications linéaires $f(x) = ax$ et proportionnalité (4ème).',
      'Repérage d’un point dans le plan $(O, I, J)$ et lecture graphique.',
      'Valeur absolue d’un nombre réel : $|u| = u$ si $u \\ge 0$, et $|u| = -u$ si $u \\le 0$.'
    ],
    diagnosticQuiz: [
      {
        id: 'dq1',
        question: 'Soit $f(x) = 3x - 2$. Quelle est l’image de $4$ par $f$ ?',
        options: ['$10$', '$14$', '$5$', '$12$'],
        correctIndex: 0,
        explanation: '$f(4) = 3 \\times 4 - 2 = 12 - 2 = 10$.'
      },
      {
        id: 'dq2',
        question: 'Que vaut $|-8|$ ?',
        options: ['$-8$', '$8$', '$0$', '$64$'],
        correctIndex: 1,
        explanation: 'La valeur absolue est la distance à zéro : $|-8| = 8$.'
      },
      {
        id: 'dq3',
        question: 'La représentation graphique d’une application linéaire $g(x) = 2x$ est :',
        options: ['Un cercle', 'Une droite passant par l’origine $O(0 ; 0)$', 'Une droite horizontale', 'Une parabole'],
        correctIndex: 1,
        explanation: 'Pour toute application linéaire $g(x) = ax$, $g(0) = 0$, donc la droite passe par l’origine.'
      }
    ],
    diagram: 'cartesianGrid',
    sections: [
      {
        id: 'sec-1',
        title: '1. Définition, vocabulaire et sens de variation',
        paragraphs: [
          'Les applications affines modélisent toutes les situations où une grandeur varie de façon régulière à partir d’une valeur initiale fixe (abonnement + coût unitaire, température, distance parcourue à vitesse constante).'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Définition de $f(x) = ax + b$ et cas particuliers',
            contenu: [
              'Soient $a$ et $b$ deux nombres réels donnés. L’application $f$ qui à tout nombre réel $x$ associe le nombre $f(x) = ax + b$ s’appelle une application affine.',
              'Le nombre $a$ est appelé coefficient directeur (ou pente) ; le nombre $b = f(0)$ est appelé ordonnée à l’origine.'
            ],
            formules: ['f(x) = ax + b \\qquad \\text{avec } a,\\, b \\in \\mathbb{R}'],
            tableau: {
              headers: ['Cas particulier', 'Expression', 'Nom', 'Représentation graphique'],
              rows: [
                ['$b = 0$', '$f(x) = ax$', 'Application linéaire', 'Droite passant par l’origine $O(0;0)$'],
                ['$a = 0$', '$f(x) = b$', 'Application constante', 'Droite horizontale (parallèle à l’axe des abscisses)'],
                ['$a \\neq 0$ et $b \\neq 0$', '$f(x) = ax + b$', 'Application affine générale', 'Droite oblique passant par $(0 ; b)$']
              ]
            }
          },
          {
            numero: '1.2',
            titre: 'Sens de variation selon le signe de $a$',
            contenu: [
              'Le sens de variation d’une application affine $f(x) = ax + b$ dépend uniquement du signe de son coefficient directeur $a$ (jamais de $b$).',
              'Si $a > 0$, $f$ est strictement croissante (elle conserve l’ordre : $x_1 < x_2 \\implies f(x_1) < f(x_2)$). Si $a < 0$, $f$ est strictement décroissante (elle inverse l’ordre : $x_1 < x_2 \\implies f(x_1) > f(x_2)$). Si $a = 0$, $f$ est constante.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : étudier le sens de variation',
              enonce: 'Déterminer le sens de variation de $f(x) = -2x + 5$ puis comparer $f(\\sqrt{3})$ et $f(2)$ sans les calculer.',
              etapes: [
                'Ici $a = -2 < 0$, donc $f$ est strictement décroissante sur $\\mathbb{R}$.',
                'On compare $\\sqrt{3}$ et $2$ : $(\\sqrt{3})^2 = 3 < 4 = 2^2$, donc $\\sqrt{3} < 2$.',
                'Comme $f$ est décroissante, elle inverse l’ordre : $f(\\sqrt{3}) > f(2)$.'
              ],
              conclusion: '$f$ est strictement décroissante et $f(\\sqrt{3}) > f(2)$.'
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Déterminer l’expression d’une application affine',
        paragraphs: [
          'Deux nombres distincts et leurs images suffisent pour retrouver de manière unique les réels $a$ et $b$ d’une application affine.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Calcul du coefficient directeur $a$',
            contenu: [
              'Pour toute application affine $f(x) = ax + b$ et tous réels distincts $x_1 \\neq x_2$, l’accroissement des images est proportionnel à l’accroissement des antécédents :'
            ],
            formules: ['a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1} \\qquad (x_1 \\neq x_2)'],
            methode: [
              'Calculer d’abord $a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$ en gardant le même ordre des points au numérateur et au dénominateur.',
              'Remplacer $a$ dans l’une des deux égalités (ex. $f(x_1) = a x_1 + b$) pour trouver $b$.',
              'Vérifier avec le second point que $a x_2 + b$ redonne bien $f(x_2)$.'
            ]
          },
          {
            numero: '2.2',
            titre: 'Calcul de $b$ et vérification complète',
            contenu: [
              'Une fois $a$ connu, on obtient directement $b = f(x_1) - a x_1$.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : retrouver $f(x)$ à partir de deux images',
              enonce: 'Déterminer l’application affine $f$ telle que $f(-1) = 5$ et $f(2) = -4$.',
              etapes: [
                'Calcul de $a$ : $a = \\frac{f(2) - f(-1)}{2 - (-1)} = \\frac{-4 - 5}{2 + 1} = \\frac{-9}{3} = -3$.',
                'Calcul de $b$ à l’aide de $f(-1) = 5$ : $-3 \\times (-1) + b = 5 \\implies 3 + b = 5 \\implies b = 2$.',
                'Vérification avec $x = 2$ : $f(2) = -3(2) + 2 = -6 + 2 = -4$ (exact !).'
              ],
              conclusion: 'L’application affine cherchée est $f(x) = -3x + 2$.'
            },
            erreursFrequentes: [
              '1) Inverser la fraction en écrivant $\\frac{x_2 - x_1}{f(x_2) - f(x_1)}$ (les images $f(x)$ sont toujours au numérateur !).',
              '2) Oublier les parenthèses autour d’un nombre négatif : $2 - (-1) = 2 + 1 = 3$, et non $2 - 1 = 1$.'
            ]
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Représentation graphique et problèmes de tarifs',
        paragraphs: [
          'Dans un repère, la représentation graphique de $f(x) = ax + b$ est une droite. Elle permet de comparer visuellement deux offres ou deux situations concrètes.'
        ],
        subsections: [
          {
            numero: '3.1',
            titre: 'Tracer la droite représentative',
            contenu: [
              'Pour tracer la droite $(D)$ d’équation $y = ax + b$, il suffit de placer deux points (un troisième sert de vérification). On choisit souvent $x = 0$ qui donne immédiatement le point $(0 ; b)$, puis une seconde valeur simple de $x$.'
            ]
          },
          {
            numero: '3.2',
            titre: 'Modélisation et comparaison de tarifs (type BFEM)',
            contenu: [
              'Lorsque deux tarifs sont modélisés par deux applications affines $C_A(x)$ et $C_B(x)$, le point d’intersection de leurs droites correspond à la valeur de $x$ pour laquelle les deux tarifs reviennent exactement au même prix.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : forfaits Internet à Dakar',
              enonce: 'Un cybercafé à Dakar propose deux formules : Tarif A : $1\\,500\\text{ FCFA}$ de carte mensuelle puis $100\\text{ FCFA}$ par heure ; Tarif B : $250\\text{ FCFA}$ par heure sans abonnement. Pour combien d’heures les deux tarifs sont-ils égaux ?',
              etapes: [
                'On exprime les deux coûts pour $x$ heures : $C_A(x) = 100x + 1\\,500$ et $C_B(x) = 250x$.',
                'On résout $C_A(x) = C_B(x)$ : $100x + 1\\,500 = 250x \\implies 1\\,500 = 150x \\implies x = \\frac{1\\,500}{150} = 10$.',
                'Pour $x = 10\\text{ h}$, les deux tarifs coûtent $250 \\times 10 = 2\\,500\\text{ FCFA}$.'
              ],
              conclusion: 'Les deux tarifs sont égaux pour $10\\text{ heures}$ ($2\\,500\\text{ FCFA}$). Au-delà de $10\\text{ h}$, le Tarif A est plus avantageux.'
            }
          }
        ]
      },
      {
        id: 'sec-4',
        title: '4. Applications affines par intervalles',
        paragraphs: [
          'Une application affine par intervalles coïncide avec différentes expressions affines selon l’intervalle dans lequel se trouve $x$. Le cas le plus fréquent en 3ème est celui des fonctions contenant une valeur absolue.'
        ],
        subsections: [
          {
            numero: '4.1',
            titre: 'Écrire $|ax + b|$ sans barres de valeur absolue',
            contenu: [
              'Pour supprimer les barres de valeur absolue dans $|ax + b|$, on cherche d’abord la valeur charnière $x_0 = -\\frac{b}{a}$ qui annule $ax + b$, puis on distingue les deux intervalles selon le signe de $ax + b$.'
            ],
            formules: [
              '|u| = u \\;\\text{ si } u \\ge 0 \\qquad ; \\qquad |u| = -u \\;\\text{ si } u \\le 0'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : exprimer $g(x) = |x - 2| + 1$ par intervalles',
              enonce: 'Écrire $g(x) = |x - 2| + 1$ sans symbole de valeur absolue.',
              etapes: [
                'L’expression $x - 2$ s’annule pour $x = 2$.',
                'Sur $[2 ; +\\infty[$ ($x \\ge 2$) : $x - 2 \\ge 0$, donc $|x - 2| = x - 2$, d’où $g(x) = (x - 2) + 1 = x - 1$.',
                'Sur $]-\\infty ; 2]$ ($x \\le 2$) : $x - 2 \\le 0$, donc $|x - 2| = -(x - 2) = -x + 2$, d’où $g(x) = -x + 2 + 1 = -x + 3$.'
              ],
              conclusion: '$g$ est décroissante sur $]-\\infty ; 2]$ ($g(x) = -x + 3$) puis croissante sur $[2 ; +\\infty[$ ($g(x) = x - 1$), avec un sommet en $(2 ; 1)$.'
            },
            erreursFrequentes: [
              '1) Oublier de distribuer le signe moins sur tous les termes quand $u \\le 0$ : $-(x - 2) = -x + 2$ (et non $-x - 2$).',
              '2) Prolonger une demi-droite au-delà de son intervalle de définition sur le graphique.'
            ]
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Soit $f(x) = -3x + 5$. Quel est son sens de variation ?', options: ['Strictement croissante', 'Strictement décroissante', 'Constante', 'Nulle'], correctIndex: 1, explanation: '$a = -3 < 0$, donc $f$ est strictement décroissante.' },
      { id: 'q2', question: 'Si $f(1) = 4$ et $f(3) = 10$, quel est le coefficient directeur $a$ ?', options: ['$3$', '$6$', '$2$', '$7$'], correctIndex: 0, explanation: '$a = \\frac{10 - 4}{3 - 1} = \\frac{6}{2} = 3$.' },
      { id: 'q3', question: 'Quelle est l’ordonnée à l’origine de $g(x) = 2x - 7$ ?', options: ['$2$', '$-7$', '$\\frac{7}{2}$', '$0$'], correctIndex: 1, explanation: '$g(0) = -7$.' },
      { id: 'q4', question: 'Pour $x < 3$, comment s’écrit $|x - 3|$ sans valeur absolue ?', options: ['$x - 3$', '$3 - x$', '$x + 3$', '$-x - 3$'], correctIndex: 1, explanation: 'Si $x < 3$, $x - 3 < 0$, donc $|x - 3| = -(x - 3) = 3 - x$.' },
      { id: 'q5', question: 'Parmi ces fonctions, laquelle est une application linéaire ?', options: ['$f(x) = 4x + 1$', '$g(x) = -5x$', '$h(x) = x^2$', '$k(x) = 7$'], correctIndex: 1, explanation: 'Une application linéaire est de la forme $g(x) = ax$ (ici $b = 0$).' },
      { id: 'q6', question: 'Quel est l’antécédent de $11$ par $f(x) = 2x + 3$ ?', options: ['$25$', '$4$', '$7$', '$-4$'], correctIndex: 1, explanation: '$2x + 3 = 11 \\implies 2x = 8 \\implies x = 4$.' },
      { id: 'q7', question: 'La droite représentative de $f(x) = 4$ est :', options: ['Oblique montante', 'Parallèle à l’axe des abscisses', 'Parallèle à l’axe des ordonnées', 'Passant par l’origine'], correctIndex: 1, explanation: '$a = 0$ : fonction constante, droite horizontale passant par $(0 ; 4)$.' },
      { id: 'q8', question: 'Si $f$ est affine avec $a = 2$ et $f(0) = -5$, alors $f(x)$ vaut :', options: ['$-5x + 2$', '$2x + 5$', '$2x - 5$', '$5x - 2$'], correctIndex: 2, explanation: '$a = 2$ et $b = f(0) = -5$, donc $f(x) = 2x - 5$.' },
      { id: 'q9', question: 'Si $f$ est strictement croissante et $x_1 < x_2$, alors :', options: ['$f(x_1) > f(x_2)$', '$f(x_1) < f(x_2)$', '$f(x_1) = f(x_2)$', '$f(x_1) + f(x_2) = 0$'], correctIndex: 1, explanation: 'Une fonction croissante conserve l’ordre.' },
      { id: 'q10', question: 'Le point $M(2 ; 7)$ appartient-il à la droite d’équation $y = 3x + 1$ ?', options: ['Oui, car $3(2) + 1 = 7$', 'Non, car $3(2) + 1 = 6$', 'Oui, car $2 + 7 = 9$', 'Non'], correctIndex: 0, explanation: 'Pour $x = 2$, $y = 3 \\times 2 + 1 = 7$ : le point $M$ appartient bien à la droite.' },
      { id: 'q11', question: 'Pour quelle valeur de $x$ l’expression $|2x - 6|$ change-t-elle d’écriture ?', options: ['$x = 6$', '$x = 2$', '$x = 3$', '$x = -3$'], correctIndex: 2, explanation: '$2x - 6 = 0 \\iff x = 3$.' },
      { id: 'q12', question: 'Deux droites représentant $f(x) = 3x + 1$ et $g(x) = 3x - 4$ sont :', options: ['Perpendiculaires', 'Parallèles', 'Confondues', 'Sécantes à l’origine'], correctIndex: 1, explanation: 'Elles ont le même coefficient directeur $a = 3$ et des ordonnées à l’origine différentes : elles sont parallèles.' }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Déterminer une application affine (type BFEM)',
        statement: 'Déterminer l’application affine $f$ telle que $f(-1) = 5$ et $f(2) = -4$, puis préciser son sens de variation et calculer $f(0)$ et l’antécédent de $-10$.',
        solution: '1) Coefficient directeur :\n\\[a = \\frac{f(2) - f(-1)}{2 - (-1)} = \\frac{-4 - 5}{3} = -3\\]\n2) Ordonnée à l’origine : $f(-1) = 5 \\implies -3(-1) + b = 5 \\implies 3 + b = 5 \\implies b = 2$.\nDonc $f(x) = -3x + 2$.\n3) Comme $a = -3 < 0$, $f$ est strictement décroissante.\n4) $f(0) = 2$. Antécédent de $-10$ : $-3x + 2 = -10 \\implies -3x = -12 \\implies x = 4$.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Application affine par intervalles (1 valeur absolue)',
        statement: 'On considère la fonction $h(x) = |2x - 6|$.\n1) Écrire $h(x)$ sans barres de valeur absolue selon les valeurs de $x$.\n2) Calculer $h(0)$, $h(3)$ et $h(5)$.',
        solution: '1) $2x - 6 = 0 \\iff x = 3$.\n- Pour $x \\ge 3$ : $2x - 6 \\ge 0$, donc $h(x) = 2x - 6$.\n- Pour $x \\le 3$ : $2x - 6 \\le 0$, donc $h(x) = -(2x - 6) = -2x + 6$.\n2) $h(0) = 6$, $h(3) = 0$ et $h(5) = 4$.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Somme de deux valeurs absolues (niveau BFEM)',
        statement: 'Écrire la fonction $k(x) = |x + 1| + |x - 3|$ comme application affine par intervalles sur chacun des trois intervalles $]-\\infty ; -1]$, $[-1 ; 3]$ et $[3 ; +\\infty[$.',
        solution: 'Les valeurs charnières sont $x = -1$ et $x = 3$ :\n- Sur $]-\\infty ; -1]$ : $x + 1 \\le 0$ et $x - 3 \\le 0$, donc $k(x) = -(x+1) - (x-3) = -2x + 2$.\n- Sur $[-1 ; 3]$ : $x + 1 \\ge 0$ et $x - 3 \\le 0$, donc $k(x) = (x+1) - (x-3) = 4$ (constante !).\n- Sur $[3 ; +\\infty[$ : $x + 1 \\ge 0$ et $x - 3 \\ge 0$, donc $k(x) = (x+1) + (x-3) = 2x - 2$.'
      },
      {
        id: 'ex4',
        title: 'Exercice 4 : Problème de transport Dakar–Rufisque (FCFA)',
        statement: 'Pour ses trajets mensuels, Fatou hésite entre deux formules de bus :\n- Formule A : carte d’abonnement de $4\\,000\\text{ FCFA}$ puis $200\\text{ FCFA}$ par trajet.\n- Formule B : $400\\text{ FCFA}$ par trajet sans carte.\n1) Exprimer $P_A(x)$ et $P_B(x)$ en fonction du nombre $x$ de trajets.\n2) À partir de combien de trajets la Formule A devient-elle strictement plus avantageuse ?',
        solution: '1) $P_A(x) = 200x + 4\\,000$ et $P_B(x) = 400x$.\n2) On résout $P_A(x) < P_B(x)$ :\n\\[200x + 4\\,000 < 400x \\implies 4\\,000 < 200x \\implies x > 20\\]\nÀ partir de $21$ trajets dans le mois, la Formule A est strictement plus avantageuse.'
      },
      {
        id: 'ex5',
        title: 'Exercice 5 : Lecture et équation de droite',
        statement: 'Une droite $(D)$ passe par $A(0 ; -2)$ et $B(4 ; 6)$.\n1) Déterminer l’application affine $f$ représentée par $(D)$.\n2) Le point $C(-2 ; -6)$ appartient-il à $(D)$ ?',
        solution: '1) Comme $A(0 ; -2) \\in (D)$, on lit immédiatement $b = -2$.\nPuis $a = \\frac{6 - (-2)}{4 - 0} = \\frac{8}{4} = 2$. Donc $f(x) = 2x - 2$.\n2) On calcule $f(-2) = 2(-2) - 2 = -4 - 2 = -6$. Comme $f(-2) = y_C$, le point $C$ appartient bien à $(D)$.'
      }
    ],
    memo: [
      'Application affine : $f(x) = ax + b$ ($a$ = coefficient directeur, $b = f(0)$ = ordonnée à l’origine).',
      'Formule clé : $a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$ pour $x_1 \\neq x_2$.',
      'Sens de variation : $a > 0 \\implies$ croissante ; $a < 0 \\implies$ décroissante ; $a = 0 \\implies$ constante.',
      'Représentation graphique : droite passant par $(0 ; b)$. Deux droites de même pente $a$ sont parallèles.',
      'Valeur absolue : $|u| = u$ si $u \\ge 0$ et $|u| = -u$ si $u \\le 0$.'
    ],
    lexicon: [
      { term: 'Coefficient directeur', def: 'Nombre $a$ dans $f(x) = ax + b$ qui mesure la pente de la droite et fixe le sens de variation.' },
      { term: 'Ordonnée à l’origine', def: 'Nombre $b = f(0)$ où la droite coupe l’axe des ordonnées.' },
      { term: 'Image', def: 'Résultat $f(x)$ obtenu en appliquant la fonction au nombre $x$.' },
      { term: 'Antécédent', def: 'Nombre $x$ tel que $f(x) = y$ (on le trouve en résolvant l’équation $ax + b = y$).' },
      { term: 'Application affine par intervalles', def: 'Fonction dont l’expression est une application affine différente sur chaque intervalle (ex. $|ax + b|$).' }
    ],
    flashcards: [
      { tag: 'Formule', front: 'Comment calculer le coefficient directeur $a$ connaissant $f(x_1)$ et $f(x_2)$ ?', back: '$a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$ (avec $x_1 \\neq x_2$ et les images toujours au numérateur).' },
      { tag: 'Variation', front: 'Comment connaître le sens de variation de $f(x) = ax + b$ ?', back: 'Uniquement grâce au signe de $a$ : croissante si $a > 0$, décroissante si $a < 0$, constante si $a = 0$.' },
      { tag: 'Vocabulaire', front: 'Que représente $b$ dans $f(x) = ax + b$ ?', back: 'L’ordonnée à l’origine : $b = f(0)$, c’est l’ordonnée du point où la droite coupe l’axe vertical.' },
      { tag: 'Cas particulier', front: 'Quand une application affine est-elle une application linéaire ?', back: 'Lorsque $b = 0$, soit $f(x) = ax$. Sa droite passe alors par l’origine $O(0 ; 0)$.' },
      { tag: 'Valeur absolue', front: 'Comment écrire $|x - 4|$ sans barres de valeur absolue ?', back: 'Pour $x \\ge 4$ : $x - 4$. Pour $x \\le 4$ : $-(x - 4) = -x + 4$.' },
      { tag: 'Méthode', front: 'Comment trouver l’antécédent d’un nombre $y$ par $f(x) = ax + b$ ?', back: 'On résout l’équation $ax + b = y$ pour isoler $x$.' }
    ]
  }),
  buildM3Lesson({
    id: '3eme-maths-03-equations-inequations',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 3 : Équations et inéquations (1 inconnue)',
    title: 'Équations et inéquations à une inconnue',
    description:
      'Équations et inéquations avec valeur absolue ($|ax + b| = c$, $|ax + b| \\le c$), équations se ramenant au produit nul après factorisation, et inéquations-produits $(ax + b)(cx + d) \\ge 0$ par tableau de signes.',
    duration: '10 h',
    tags: ['Équations', 'Valeur absolue', 'Produit nul', 'Tableau de signes', 'BFEM'],
    objectives: [
      'Résoudre une équation $|ax + b| = c$ et une inéquation $|ax + b| \\le c$ ou $|ax + b| \\ge c$.',
      'Factoriser une expression (facteur commun ou $A^2 - B^2$) pour résoudre une équation-produit $A \\times B = 0$.',
      'Déterminer le signe de l’expression affine $ax + b$ selon les valeurs de $x$.',
      'Dresser un tableau de signes complet pour résoudre une inéquation-produit $(ax + b)(cx + d) \\ge 0$ (ou $\\le, >, <$).'
    ],
    prerequisites: [
      'Résolution d’équations et d’inéquations du 1er degré (4ème).',
      'Factorisation par facteur commun et identités remarquables ($A^2 - B^2 = (A - B)(A + B)$).',
      'Règle des signes d’un produit de deux nombres réels.'
    ],
    diagnosticQuiz: [
      {
        id: 'dq1',
        question: 'Quelle est la solution de l’équation $3x - 7 = 8$ ?',
        options: ['$x = 5$', '$x = \\frac{1}{3}$', '$x = -5$', '$x = 15$'],
        correctIndex: 0,
        explanation: '$3x = 8 + 7 = 15 \\implies x = \\frac{15}{3} = 5$.'
      },
      {
        id: 'dq2',
        question: 'Si $-2x \\le 6$, quelle est l’inégalité équivalente ?',
        options: ['$x \\le -3$', '$x \\ge -3$', '$x \\le 3$', '$x \\ge 3$'],
        correctIndex: 1,
        explanation: 'Lorsqu’on divise par un nombre négatif ($-2$), on change le sens de l’inégalité : $x \\ge -3$.'
      },
      {
        id: 'dq3',
        question: 'Factoriser $x^2 - 16$ :',
        options: ['$(x - 4)^2$', '$(x - 8)(x + 8)$', '$(x - 4)(x + 4)$', '$(x + 4)^2$'],
        correctIndex: 2,
        explanation: '$x^2 - 4^2 = (x - 4)(x + 4)$.'
      }
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Équations et inéquations avec valeur absolue',
        paragraphs: [
          'Sur une droite graduée, la valeur absolue $|X|$ mesure la distance entre le nombre $X$ et $0$. Elle est donc toujours positive ou nulle.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Résolution de l’équation $|ax + b| = c$',
            contenu: [
              'Soit $c$ un nombre réel. Le nombre de solutions de $|X| = c$ dépend du signe de $c$ :'
            ],
            tableau: {
              headers: ['Cas sur $c$', 'Traduction équivalente', 'Conclusion'],
              rows: [
                ['$c > 0$', '$X = c$ ou $X = -c$', 'Deux équations du 1er degré à résoudre'],
                ['$c = 0$', '$X = 0$', 'Une seule équation à résoudre'],
                ['$c < 0$', 'Impossible (car $|X| \\ge 0$)', '$S = \\varnothing$']
              ]
            },
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : résoudre $|2x - 1| = 5$',
              enonce: 'Résoudre dans $\\mathbb{R}$ l’équation $|2x - 1| = 5$.',
              etapes: [
                'Comme $5 > 0$, on a deux cas : $2x - 1 = 5$ ou $2x - 1 = -5$.',
                'Cas 1 : $2x = 6 \\implies x = 3$.',
                'Cas 2 : $2x = -4 \\implies x = -2$.'
              ],
              conclusion: '$S = \\{-2 \\,;\\, 3\\}$.'
            }
          },
          {
            numero: '1.2',
            titre: 'Résolution des inéquations $|ax + b| \\le c$ et $|ax + b| \\ge c$',
            contenu: [
              'Pour tout réel $c \\ge 0$, l’inéquation $|X| \\le c$ signifie que la distance à zéro est inférieure ou égale à $c$, soit $-c \\le X \\le c$.',
              'À l’inverse, $|X| \\ge c$ signifie que $X \\le -c$ ou $X \\ge c$ (réunion de deux intervalles).'
            ],
            formules: [
              '|X| \\le c \\iff -c \\le X \\le c \\qquad (c \\ge 0)',
              '|X| \\ge c \\iff X \\le -c \\;\\text{ ou }\\; X \\ge c \\qquad (c \\ge 0)'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : résoudre $|x - 2| \\le 5$',
              enonce: 'Résoudre dans $\\mathbb{R}$ l’inéquation $|x - 2| \\le 5$.',
              etapes: [
                '$|x - 2| \\le 5 \\iff -5 \\le x - 2 \\le 5$.',
                'On ajoute $2$ aux trois membres : $-5 + 2 \\le x \\le 5 + 2$, soit $-3 \\le x \\le 7$.'
              ],
              conclusion: '$S = [-3 \\,;\\, 7]$.'
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Équations se ramenant au produit nul',
        paragraphs: [
          'En 3ème, on ne développe pas une équation de degré 2 : on la ramène à zéro puis on la factorise pour appliquer la règle du produit nul.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Propriété du produit nul',
            contenu: [
              'Un produit de facteurs est nul si et seulement si l’un au moins de ses facteurs est nul.'
            ],
            formules: ['A \\times B = 0 \\iff A = 0 \\;\\text{ ou }\\; B = 0']
          },
          {
            numero: '2.2',
            titre: 'Factoriser avant de résoudre (facteur commun ou $A^2 - B^2$)',
            contenu: [
              'Lorsque l’équation n’est pas encore factorisée, on passe tous les termes dans le premier membre pour obtenir $= 0$, puis on repère soit un facteur commun, soit une différence de deux carrés $A^2 - B^2 = (A - B)(A + B)$.'
            ],
            methode: [
              'Regrouper tous les termes à gauche pour avoir $\\dots = 0$.',
              'Factoriser l’expression (facteur commun ou $A^2 - B^2$).',
              'Appliquer $A \\times B = 0 \\iff A = 0$ ou $B = 0$ et écrire l’ensemble $S$.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : équation avec $A^2 - B^2$ (type BFEM)',
              enonce: 'Résoudre dans $\\mathbb{R}$ : $(2x + 1)^2 - (x - 3)^2 = 0$.',
              etapes: [
                'On reconnaît $A^2 - B^2$ avec $A = 2x + 1$ et $B = x - 3$.',
                'Factorisation : $[(2x + 1) - (x - 3)][(2x + 1) + (x - 3)] = (2x + 1 - x + 3)(3x - 2) = (x + 4)(3x - 2) = 0$.',
                'Produit nul : $x + 4 = 0 \\implies x = -4$, ou $3x - 2 = 0 \\implies x = \\frac{2}{3}$.'
              ],
              conclusion: '$S = \\left\\{-4 \\,;\\, \\frac{2}{3}\\right\\}$.'
            },
            erreursFrequentes: [
              '1) Développer $(2x + 1)(x - 3) = 0$ : on obtient $2x^2 - 5x - 3 = 0$, qu’on ne sait pas résoudre directement en 3ème !',
              '2) Oublier de changer les signes après un moins devant une parenthèse : $-(x - 3) = -x + 3$.'
            ]
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Signe de $ax + b$ et inéquations-produits',
        paragraphs: [
          'Le tableau de signes est un outil incontournable du BFEM et du lycée pour résoudre les inéquations faisant intervenir un produit de facteurs affines.'
        ],
        subsections: [
          {
            numero: '3.1',
            titre: 'Signe de l’expression affine $ax + b$ ($a \\neq 0$)',
            contenu: [
              'L’expression $ax + b$ ($a \\neq 0$) s’annule pour la racine $x_0 = -\\frac{b}{a}$. Elle est toujours du signe de $a$ à droite de $x_0$ (pour $x > x_0$) et du signe contraire de $a$ à gauche de $x_0$ (pour $x < x_0$).'
            ],
            tableau: {
              headers: ['$x$', '$-\\infty$', '$-\\frac{b}{a}$', '$+\\infty$'],
              rows: [['Signe de $ax + b$', 'Signe de $-a$', '$0$', 'Signe de $a$']]
            }
          },
          {
            numero: '3.2',
            titre: 'Résoudre $(ax + b)(cx + d) \\ge 0$ par tableau de signes',
            contenu: [
              'Pour résoudre une inéquation-produit, on compare toujours à $0$, on cherche les deux racines, on les range par ordre croissant dans le tableau, puis on applique la règle des signes d’un produit ($+ \\times + = +$, $+ \\times - = -$, $- \\times - = +$).'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : inéquation-produit avec coefficient négatif',
              enonce: 'Résoudre dans $\\mathbb{R}$ : $(-2x + 4)(x + 1) > 0$.',
              etapes: [
                'Racines : $-2x + 4 = 0 \\implies x = 2$ ; $x + 1 = 0 \\implies x = -1$. On range dans l’ordre croissant : $-1 < 2$.',
                'Signe de $-2x + 4$ ($a = -2 < 0$) : positif avant $2$, nul en $2$, négatif après $2$.',
                'Signe de $x + 1$ ($a = 1 > 0$) : négatif avant $-1$, nul en $-1$, positif après $-1$.',
                'Produit $(-2x + 4)(x + 1)$ : négatif sur $]-\\infty ; -1[$, positif sur $]-1 ; 2[$, négatif sur $]2 ; +\\infty[$.'
              ],
              conclusion: 'Comme l’inégalité est stricte ($> 0$), on exclut les bornes : $S = ]-1 \\,;\\, 2[$.'
            },
            erreursFrequentes: [
              '1) Placer les deux racines dans le mauvais ordre sur la ligne de $x$ (toujours ranger de la plus petite à la plus grande !).',
              '2) Se tromper de crochets : inclus $[a ; b]$ pour $\\ge 0$ ou $\\le 0$, exclus $]a ; b[$ pour $> 0$ ou $< 0$.'
            ]
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelles sont les solutions de $|x - 4| = 3$ ?', options: ['$7$ seulement', '$1$ et $7$', '$-1$ et $7$', 'Aucune'], correctIndex: 1, explanation: '$x - 4 = 3 \\implies x = 7$ ou $x - 4 = -3 \\implies x = 1$.' },
      { id: 'q2', question: 'Résoudre $(x - 1)^2 - 9 = 0$ :', options: ['$-2$ et $4$', '$1$ et $9$', '$-8$ et $10$', '$4$ seulement'], correctIndex: 0, explanation: '$(x - 1 - 3)(x - 1 + 3) = (x - 4)(x + 2) = 0 \\implies S = \\{-2 ; 4\\}$.' },
      { id: 'q3', question: 'Pour quelle valeur s’annule $2x + 6$ ?', options: ['$3$', '$-3$', '$6$', '$-6$'], correctIndex: 1, explanation: '$2x + 6 = 0 \\implies x = -3$.' },
      { id: 'q4', question: 'Résoudre $|x| \\le 5$ :', options: ['$-5 \\le x \\le 5$', '$x \\le -5$', '$x \\ge 5$', '$x = 5$'], correctIndex: 0, explanation: 'La distance à zéro est au plus $5$, donc $x \\in [-5 ; 5]$.' },
      { id: 'q5', question: 'Combien de solutions possède $|3x + 2| = -4$ ?', options: ['$2$', '$1$', '$0$ ($S = \\varnothing$)', 'Une infinité'], correctIndex: 2, explanation: 'Une valeur absolue est toujours positive ou nulle, jamais égale à $-4$.' },
      { id: 'q6', question: 'Quelles sont les solutions de $(2x - 6)(x + 5) = 0$ ?', options: ['$3$ et $-5$', '$-3$ et $5$', '$6$ et $-5$', '$3$ et $5$'], correctIndex: 0, explanation: '$2x - 6 = 0 \\implies x = 3$ ou $x + 5 = 0 \\implies x = -5$.' },
      { id: 'q7', question: 'Quel est le signe de $-3x + 6$ pour $x > 2$ ?', options: ['Positif', 'Négatif', 'Nul', 'Impossible à dire'], correctIndex: 1, explanation: 'À droite de la racine $2$, $-3x + 6$ est du signe de $a = -3$, donc négatif.' },
      { id: 'q8', question: 'Résoudre $(x - 2)(x + 3) \\le 0$ :', options: ['$]-\\infty ; -3] \\cup [2 ; +\\infty[$', '$[-3 ; 2]$', '$]-3 ; 2[$', '$[2 ; 3]$'], correctIndex: 1, explanation: 'Les racines sont $-3$ et $2$ ; le produit est négatif ou nul entre les racines : $[-3 ; 2]$.' },
      { id: 'q9', question: 'Résoudre $x^2 - 5x = 0$ :', options: ['$x = 5$ seulement', '$S = \\{0 ; 5\\}$', '$S = \\{-5 ; 5\\}$', '$S = \\varnothing$'], correctIndex: 1, explanation: 'On factorise : $x(x - 5) = 0 \\implies x = 0$ ou $x = 5$.' },
      { id: 'q10', question: 'Résoudre $|x + 1| = 0$ :', options: ['$S = \\{1\\}$', '$S = \\{-1\\}$', '$S = \\{-1 ; 1\\}$', '$S = \\varnothing$'], correctIndex: 1, explanation: '$|X| = 0 \\iff X = 0$, donc $x + 1 = 0 \\implies x = -1$.' },
      { id: 'q11', question: 'L’inéquation $|x| \\ge 3$ a pour ensemble solution :', options: ['$[-3 ; 3]$', '$]-\\infty ; -3] \\cup [3 ; +\\infty[$', '$[3 ; +\\infty[$', '$]-3 ; 3[$'], correctIndex: 1, explanation: 'La distance à zéro est au moins $3$ : $x \\le -3$ ou $x \\ge 3$.' },
      { id: 'q12', question: 'Dans un tableau de signes pour $(x - 5)(x + 2) > 0$, quels crochets utilise-t-on aux racines ?', options: ['Crochets fermés', 'Crochets ouverts (racines exclues)', 'Aucun crochet', 'Seulement $-2$ inclus'], correctIndex: 1, explanation: 'L’inégalité est stricte ($> 0$), donc les valeurs qui annulent le produit sont exclues.' }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Équations avec valeur absolue',
        statement: 'Résoudre dans $\\mathbb{R}$ :\n1) $|2x - 1| = 5$\n2) $|3x + 4| = -2$\n3) $|x - 3| \\le 4$',
        solution: '1) $2x - 1 = 5 \\implies x = 3$, ou $2x - 1 = -5 \\implies x = -2$. Donc $S = \\{-2 ; 3\\}$.\n2) $-2 < 0$, or une valeur absolue est toujours positive ou nulle : $S = \\varnothing$.\n3) $-4 \\le x - 3 \\le 4 \\implies -1 \\le x \\le 7$. Donc $S = [-1 ; 7]$.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Factoriser par $A^2 - B^2$ puis résoudre (type BFEM)',
        statement: 'Résoudre dans $\\mathbb{R}$ l’équation :\n\\[(2x + 1)^2 - (x - 3)^2 = 0\\]',
        solution: 'On factorise à l’aide de $A^2 - B^2 = (A - B)(A + B)$ :\n\\[\\big((2x + 1) - (x - 3)\\big)\\big((2x + 1) + (x - 3)\\big) = 0\\]\n\\[(x + 4)(3x - 2) = 0\\]\nPar le produit nul : $x + 4 = 0 \\implies x = -4$, ou $3x - 2 = 0 \\implies x = \\frac{2}{3}$.\nDonc $S = \\left\\{-4 \\,;\\, \\frac{2}{3}\\right\\}$.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Factoriser par facteur commun',
        statement: 'Résoudre dans $\\mathbb{R}$ :\n\\[(3x - 2)(x + 5) - (3x - 2)(2x - 1) = 0\\]',
        solution: 'On factorise par $(3x - 2)$ :\n\\[(3x - 2)\\big[(x + 5) - (2x - 1)\\big] = 0\\]\n\\[(3x - 2)(-x + 6) = 0\\]\nProduit nul : $3x - 2 = 0 \\implies x = \\frac{2}{3}$, ou $-x + 6 = 0 \\implies x = 6$.\nDonc $S = \\left\\{\\frac{2}{3} \\,;\\, 6\\right\\}$.'
      },
      {
        id: 'ex4',
        title: 'Exercice 4 : Inéquation-produit par tableau de signes',
        statement: 'Résoudre dans $\\mathbb{R}$ les deux inéquations :\n1) $(x - 2)(x + 3) \\le 0$\n2) $(-2x + 4)(x + 1) > 0$',
        solution: '1) Racines $-3$ et $2$. $x - 2$ et $x + 3$ ont des coefficients directeurs positifs, donc le produit est positif à l’extérieur des racines et négatif entre $-3$ et $2$.\nAinsi $S_1 = [-3 ; 2]$.\n2) Racines $-1$ et $2$. $-2x + 4$ est positif avant $2$ et négatif après $2$ ; $x + 1$ est négatif avant $-1$ et positif après $-1$.\nLe produit est strictement positif entre $-1$ et $2$ : $S_2 = ]-1 ; 2[$.'
      },
      {
        id: 'ex5',
        title: 'Exercice 5 : Problème concret — Budget de fournitures à Kaolack',
        statement: 'Moussa dispose de $5\\,000\\text{ FCFA}$ pour acheter un livre de maths à $2\\,600\\text{ FCFA}$ et $x$ cahiers à $350\\text{ FCFA}$ l’unité.\n1) Traduire la contrainte de budget par une inéquation.\n2) Quel nombre maximal de cahiers peut-il acheter ?',
        solution: '1) La dépense totale vaut $2\\,600 + 350x$. Elle ne doit pas dépasser $5\\,000\\text{ FCFA}$ :\n\\[2\\,600 + 350x \\le 5\\,000\\]\n2) On résout : $350x \\le 2\\,400 \\implies x \\le \\frac{2\\,400}{350} = \\frac{48}{7} \\approx 6,85$.\nComme $x$ est un entier, Moussa peut acheter au maximum $6$ cahiers (dépense : $2\\,600 + 6 \\times 350 = 4\\,700\\text{ FCFA}$, il lui reste $300\\text{ FCFA}$).'
      }
    ],
    memo: [
      '$|X| = c$ ($c > 0$) $\\iff X = c$ ou $X = -c$. Si $c < 0$, $S = \\varnothing$.',
      '$|X| \\le c \\iff -c \\le X \\le c$ ; $|X| \\ge c \\iff X \\le -c$ ou $X \\ge c$ (pour $c \\ge 0$).',
      'Produit nul : $A \\times B = 0 \\iff A = 0$ ou $B = 0$ (toujours factoriser avant !).',
      'Dans un tableau de signes, $ax + b$ est du signe de $a$ à droite de sa racine $-\\frac{b}{a}$.',
      'Diviser ou multiplier une inéquation par un nombre négatif inverse le sens de l’inégalité.'
    ],
    lexicon: [
      { term: 'Valeur absolue', def: 'Distance d’un nombre réel $X$ à zéro sur la droite graduée, notée $|X| \\ge 0$.' },
      { term: 'Équation-produit', def: 'Équation de la forme $A \\times B = 0$ qui se résout en annulant chaque facteur séparément.' },
      { term: 'Racine d’une expression affine', def: 'Valeur $x_0 = -\\frac{b}{a}$ qui annule $ax + b$.' },
      { term: 'Tableau de signes', def: 'Tableau récapitulant le signe de chaque facteur affine puis celui de leur produit selon les intervalles de $x$.' },
      { term: 'Ensemble des solutions', def: 'Notation $S$ regroupant toutes les valeurs réelles qui vérifient l’équation ou l’inéquation.' }
    ],
    flashcards: [
      { tag: 'Valeur absolue', front: 'Comment résoudre $|X| = c$ lorsque $c > 0$ ?', back: 'On résout deux équations : $X = c$ ou $X = -c$. (Si $c < 0$, $S = \\varnothing$.)' },
      { tag: 'Inéquation', front: 'À quoi équivaut $|X| \\le c$ pour $c \\ge 0$ ?', back: 'À l’encadrement $-c \\le X \\le c$, soit $X \\in [-c ; c]$.' },
      { tag: 'Produit nul', front: 'Quelle est la règle du produit nul ?', back: '$A \\times B = 0 \\iff A = 0$ ou $B = 0$. Il faut toujours factoriser et ne jamais développer.' },
      { tag: 'Tableau de signes', front: 'Quel est le signe de $ax + b$ à droite de sa racine $-\\frac{b}{a}$ ?', back: 'Toujours du signe de $a$ à droite de $-\\frac{b}{a}$, et du signe de $-a$ à gauche.' },
      { tag: 'Piège BFEM', front: 'Que se passe-t-il quand on divise une inéquation par $-3$ ?', back: 'Le sens de l’inégalité change ($\\le$ devient $\\ge$, $<$ devient $>$).' },
      { tag: 'Crochets', front: 'Dans $(x-1)(x+2) > 0$, les bornes $-2$ et $1$ sont-elles incluses ou exclues ?', back: 'Exclues (crochets ouverts) car l’inégalité est stricte ($> 0$).' }
    ]
  }),
  buildM3Lesson({
    id: '3eme-maths-04-systemes-equations',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 4 : Systèmes d’équations (2 inconnues)',
    title: 'Équations et système d’équations à deux inconnues',
    description: 'Équation ax + by + c = 0 (droite du plan), résolution algébrique d’un système de 2 équations à 2 inconnues (substitution, combinaison linéaire), méthode graphique et problèmes.',
    duration: '8 h',
    tags: ['Système d’équations', 'Substitution', 'Combinaison', 'BFEM'],
    objectives: ['Résoudre un système par substitution, par combinaison linéaire et graphiquement.', 'Mettre un problème à deux inconnues en système et le résoudre.'],
    prerequisites: ['Équations du 1er degré et droites dans un repère.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Méthode par substitution',
        paragraphs: [
          'La méthode par substitution est particulièrement efficace lorsqu’une des deux inconnues a pour coefficient 1 ou −1 dans l’une des équations.',
          'On isole cette inconnue en fonction de l’autre (par exemple y = 2x − 1), puis on remplace y par (2x − 1) dans la deuxième équation pour obtenir une équation à une seule inconnue x. Une fois x trouvé, on calcule y et on note le couple solution S = {(x ; y)}.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Méthode par combinaison linéaire (addition)',
        paragraphs: [
          'Lorsque les coefficients sont différents de 1, la méthode par combinaison évite les fractions : on multiplie chaque équation par un nombre bien choisi afin que les coefficients de x (ou de y) deviennent opposés, puis on additionne les deux équations membre à membre pour éliminer cette inconnue.',
          'Exemple concret : au marché de Kaolack, 2 cahiers et 1 stylo coûtent 900 FCFA (2c + s = 900), tandis que 1 cahier et 1 stylo coûtent 550 FCFA (c + s = 550). En soustrayant la seconde de la première, s disparaît et il reste c = 350 FCFA, puis s = 200 FCFA.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Interprétation graphique',
        paragraphs: [
          'Chaque équation ax + by = c (avec a et b non tous deux nuls) représente une droite dans le plan muni d’un repère. Résoudre graphiquement le système revient à tracer les deux droites et lire les coordonnées (x ; y) de leur point d’intersection.',
          'Si les deux droites sont strictement parallèles, le système n’a aucune solution ; si elles sont confondues, il admet une infinité de solutions.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Oublier de multiplier tous les termes d’une équation (y compris le second membre après le signe =) lors d’une combinaison linéaire. 2) Confondre l’ordre du couple solution (x ; y) : toujours mettre x en premier et y en second, et vérifier le couple dans les deux équations de départ.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Résoudre { x + y = 10 ; x - y = 4 } :', options: ['(7 ; 3)', '(6 ; 4)', '(3 ; 7)', '(8 ; 2)'], correctIndex: 0, explanation: 'Par addition : 2x = 14 → x = 7, donc y = 3.' },
      { id: 'q2', question: 'Le couple (2 ; -1) est-il solution de 3x + 2y = 4 ?', options: ['Oui', 'Non', 'Seulement pour x', 'On ne peut pas savoir'], correctIndex: 0, explanation: '3(2) + 2(-1) = 6 - 2 = 4 : oui !' },
      { id: 'q3', question: 'Graphiquement, deux droites strictement parallèles correspondent à un système ayant :', options: ['Une solution unique', 'Aucune solution', 'Une infinité de solutions', 'Deux solutions'], correctIndex: 1, explanation: 'Pas de point d’intersection → aucune solution.' },
      { id: 'q4', question: '2 cahiers et 1 stylo coûtent 900 FCFA ; 1 cahier et 1 stylo coûtent 550 FCFA. Prix d’un cahier ?', options: ['350 FCFA', '200 FCFA', '450 FCFA', '300 FCFA'], correctIndex: 0, explanation: 'Par soustraction : 1 cahier = 900 - 550 = 350 FCFA.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Substitution', statement: 'Résoudre { y = 2x - 1 ; 3x + y = 14 }.', solution: '3x + (2x - 1) = 14 → 5x = 15 → x = 3 ; y = 5. S = {(3 ; 5)}.' },
      { id: 'ex2', title: 'Exercice 2 : Combinaison', statement: 'Résoudre { 2x + 3y = 13 ; 4x - 3y = 5 }.', solution: 'Addition : 6x = 18 → x = 3 ; 6 + 3y = 13 → y = 7/3. S = {(3 ; 7/3)}.' },
      { id: 'ex3', title: 'Exercice 3 : Problème BFEM', statement: 'Dans une cour, on compte 20 têtes et 56 pattes (poules et moutons). Combien y a-t-il de poules et de moutons ?', solution: 'p + m = 20 et 2p + 4m = 56 → p + 2m = 28 → m = 8 moutons et p = 12 poules.' }
    ],
    memo: ['Substitution (isoler une inconnue) ou Combinaison (éliminer par addition).', 'Graphique = intersection de deux droites.'],
    lexicon: [{ term: 'Couple solution', def: 'Paire ordonnée (x ; y) vérifiant simultanément les deux équations du système.' }]
  }),
  buildM3Lesson({
    id: '3eme-maths-05-systemes-inequations',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 5 : Systèmes d’inéquations (2 inconnues)',
    title: 'Inéquations et système d’inéquations à deux inconnues',
    description: 'Régionnement du plan par une droite ax + by + c = 0, résolution graphique d’une inéquation et d’un système d’inéquations à deux inconnues par demi-plans.',
    duration: '4 h',
    tags: ['Demi-plan', 'Régionnement', 'Système d’inéquations', 'Graphique'],
    objectives: ['Représenter graphiquement les solutions de ax + by + c ≤ 0 dans un repère.', 'Déterminer le polygone ou la région solution d’un système d’inéquations (en hachurant les zones non solutions).'],
    prerequisites: ['Tracer une droite dans un repère.'],
    diagram: 'cartesianGrid',
    sections: [
      { id: 'sec-1', title: '1. Demi-plans et point-test', paragraphs: ['Une droite (D) : ax + by + c = 0 partage le plan en deux demi-plans. Pour savoir lequel vérifie ax + by + c ≤ 0, on teste un point hors de (D), souvent l’origine O(0 ; 0) : si O vérifie l’inéquation, on garde le demi-plan contenant O et on hachure l’autre !'] },
      { id: 'sec-2', title: '2. Système de plusieurs inéquations', paragraphs: ['On trace chaque droite frontière et on hachure à chaque fois la région qui NE convient PAS. La zone restée blanche (non hachurée) est l’ensemble des solutions du système.'] },
      { id: 'sec-3', title: '3. Application concrète (contraintes)', paragraphs: ['Ces systèmes modélisent des contraintes de budget ou de production (ex. : x ≥ 0, y ≥ 0, 2x + y ≤ 10).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Le point O(0 ; 0) est-il solution de 2x - 3y + 5 ≥ 0 ?', options: ['Oui (car 5 ≥ 0)', 'Non', 'Seulement si x = 1', 'Impossible'], correctIndex: 0, explanation: 'En remplaçant x=0, y=0, on obtient 5 ≥ 0, qui est vrai.' },
      { id: 'q2', question: 'Le point A(3 ; 2) est-il solution de x + y < 4 ?', options: ['Oui', 'Non (car 3 + 2 = 5 ≥ 4)', 'Si x = 0', 'Toujours'], correctIndex: 1, explanation: '5 < 4 est faux.' },
      { id: 'q3', question: 'Dans la méthode usuelle au BFEM, que représente la zone laissée non hachurée ?', options: ['Les points interdits', 'L’ensemble des couples (x ; y) solutions du système', 'Une erreur de tracé', 'L’axe des abscisses'], correctIndex: 1, explanation: 'On hachure ce qui ne convient pas pour garder la zone solution bien lisible en blanc.' },
      { id: 'q4', question: 'Que signifie graphiquement la contrainte x ≥ 0 et y ≥ 0 ?', options: ['On travaille uniquement dans le 1er quadrant (haut droite)', 'Tout le plan', 'Sous l’axe des abscisses', 'Sur une seule droite'], correctIndex: 0, explanation: 'Abscisse et ordonnée positives = 1er quadrant.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Tester des points', statement: 'Parmi (0 ; 0), (2 ; 3) et (4 ; -1), lesquels sont solutions de 2x + y - 5 ≤ 0 ?', solution: '(0 ; 0) → -5 ≤ 0 (oui). (2 ; 3) → 4+3-5 = 2 ≤ 0 (non). (4 ; -1) → 8-1-5 = 2 ≤ 0 (non).' },
      { id: 'ex2', title: 'Exercice 2 : Demi-plan', statement: 'Décrire la méthode pour représenter graphiquement y ≥ 2x - 1.', solution: 'Tracer la droite (D) : y = 2x - 1 passant par (0 ; -1) et (1 ; 1). Tester O(0 ; 0) : 0 ≥ -1 est vrai, donc on garde le demi-plan contenant O (au-dessus de D) et on hachure le dessous.' },
      { id: 'ex3', title: 'Exercice 3 : Contrainte', statement: 'Un élève achète x cahiers à 300 F et y stylos à 100 F avec au maximum 1 500 F. Traduire par une inéquation.', solution: '300x + 100y ≤ 1 500 (soit 3x + y ≤ 15), avec x ≥ 0, y ≥ 0.' }
    ],
    memo: ['Tracer la droite frontière + tester un point (souvent O(0 ; 0)).', 'Hachurer les zones qui ne conviennent pas → la zone blanche est solution.'],
    lexicon: [{ term: 'Point-test', def: 'Point choisi hors de la droite frontière pour déterminer quel demi-plan vérifie une inéquation.' }]
  }),
  buildM3Lesson({
    id: '3eme-maths-06-statistiques',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 6 : Statistiques',
    title: 'Statistiques',
    description: 'Séries regroupées en classes d’égale amplitude, centre de classe, effectifs et fréquences cumulées (ECC/ECD, FCC/FCD), moyenne, classe modale, médiane et histogramme / polygone des effectifs cumulés.',
    duration: '8 h',
    tags: ['Classes', 'Médiane', 'Effectifs cumulés', 'Histogramme', 'BFEM'],
    objectives: ['Organiser une série continue en classes, calculer les centres et les effectifs/fréquences cumulés.', 'Calculer la moyenne, identifier la classe modale et déterminer la médiane (graphiquement ou par calcul).', 'Tracer un histogramme et le polygone des effectifs cumulés croissants.'],
    prerequisites: ['Statistiques de 4ème (effectifs, fréquences, moyenne).'],
    sections: [
      { id: 'sec-1', title: '1. Regroupement en classes et effectifs cumulés', paragraphs: ['Quand les valeurs sont nombreuses, on les regroupe en classes [a ; b[ d’amplitude b - a et de centre (a + b)/2.', 'L’effectif cumulé croissant (ECC) d’une classe s’obtient en additionnant son effectif à ceux des classes précédentes.'] },
      { id: 'sec-2', title: '2. Moyenne, classe modale et médiane', paragraphs: ['La moyenne d’une série en classes se calcule en utilisant les centres de classes : x̄ = Σ(centre × effectif) / N.', 'La médiane M partage la série ordonnée en deux groupes de même effectif (50 % en dessous, 50 % au-dessus). Graphiquement, elle se lit sur le polygone des ECC à l’ordonnée N / 2 (ou 50 % sur les FCC).'] },
      { id: 'sec-3', title: '3. Représentations graphiques', paragraphs: ['L’histogramme représente les classes par des rectangles accolés (aires proportionnelles aux effectifs).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel est le centre de la classe [10 ; 14[ ?', options: ['10', '12', '14', '4'], correctIndex: 1, explanation: '(10 + 14) / 2 = 12.' },
      { id: 'q2', question: 'Dans une série de 60 élèves, à quel effectif cumulé croissant lit-on la médiane ?', options: ['15', '30 (N / 2)', '60', '45'], correctIndex: 1, explanation: 'La médiane correspond à N / 2 = 60 / 2 = 30.' },
      { id: 'q3', question: 'Comment appelle-t-on la classe ayant le plus grand effectif (à amplitudes égales) ?', options: ['La classe médiane', 'La classe modale', 'La moyenne', 'L’amplitude'], correctIndex: 1, explanation: 'C’est la classe modale.' },
      { id: 'q4', question: 'Quelle est la médiane de la série ordonnée : 7 ; 9 ; 11 ; 14 ; 18 ?', options: ['9', '11', '11,8', '14'], correctIndex: 1, explanation: 'Valeur centrale (3e sur 5) = 11.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Tableau en classes', statement: 'Notes sur 20 : [0;5[ (eff. 4), [5;10[ (eff. 12), [10;15[ (eff. 16), [15;20[ (eff. 8). Calculer N, les ECC, la classe modale et la moyenne.', solution: 'N = 40. ECC : 4 ; 16 ; 32 ; 40. Classe modale : [10;15[. Centres : 2,5 ; 7,5 ; 12,5 ; 17,5. Moyenne = (10 + 90 + 200 + 140) / 40 = 440 / 40 = 11.' },
      { id: 'ex2', title: 'Exercice 2 : Classe médiane', statement: 'Dans l’exercice précédent (N = 40), dans quelle classe se trouve la médiane ?', solution: 'N/2 = 20. Comme ECC([5;10[) = 16 < 20 ≤ 32 = ECC([10;15[), la médiane appartient à [10 ; 15[.' },
      { id: 'ex3', title: 'Exercice 3 : Interpolation', statement: 'Estimer la médiane dans [10 ; 15[ pour l’exercice 1.', solution: 'M ≈ 10 + (20 - 16) / (32 - 16) × 5 = 10 + 4/16 × 5 = 11,25.' }
    ],
    memo: ['Centre de [a ; b[ = (a + b) / 2 ; Moyenne = Σ(centre × eff) / N.', 'Médiane : partage la série en 50 % / 50 % (ECC = N / 2).'],
    lexicon: [{ term: 'Médiane', def: 'Valeur qui partage une série statistique ordonnée en deux moitiés d’égal effectif.' }]
  })
];
