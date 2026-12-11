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
      'Définition de $\\sqrt{a}$ ($a \\ge 0$), distinction $(\\sqrt{a})^2 = a$ et $\\sqrt{a^2} = |a|$, démonstrations des propriétés opératoires, simplification $a\\sqrt{b}$, expression conjuguée, encadrement et résolution de $x^2 = a$.',
    duration: '12 h',
    tags: ['Racine carrée', 'Radicaux', 'Conjugué', 'Encadrement', 'BFEM'],
    objectives: [
      'Définir la racine carrée d’un nombre positif, connaître son domaine d’existence ($a \\ge 0$) et distinguer $(\\sqrt{a})^2 = a$ de $\\sqrt{a^2} = |a|$.',
      'Démontrer et appliquer les propriétés multiplicatives ($\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$, $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$) pour simplifier et réduire sous la forme $a\\sqrt{b}$.',
      'Développer, factoriser et rendre rationnel un dénominateur à l’aide de $\\sqrt{b}$ ou de l’expression conjuguée.',
      'Comparer deux réels comportant des radicaux, encadrer une expression irrationnelle et résoudre $x^2 = a$ selon le signe de $a$.'
    ],
    prerequisites: [
      'Carrés parfaits de $1^2$ à $15^2$ ($1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225$).',
      'Identités remarquables de 4ème : $(a+b)^2$, $(a-b)^2$ et $(a-b)(a+b) = a^2 - b^2$.',
      'Règles de calcul sur les fractions, les puissances et les inégalités (signe négatif).'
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
        title: '1. Définition, vocabulaire et propriétés fondamentales',
        paragraphs: [
          'En géométrie, lorsqu’un carré a un côté de longueur $c$, son aire vaut $A = c^2$. Réciproquement, si l’on connaît l’aire d’un carré — par exemple $2\\text{ m}^2$ ou $75\\text{ m}^2$ —, comment exprimer la longueur exacte de son côté ? Les nombres entiers et les fractions ne suffisent plus : c’est pour répondre à ce problème que l’on introduit la racine carrée.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Définition de $\\sqrt{a}$ et condition d’existence',
            contenu: [
              'Soit $a$ un nombre réel positif ou nul ($a \\ge 0$). On appelle racine carrée de $a$, notée $\\sqrt{a}$, l’unique nombre réel positif ou nul dont le carré est égal à $a$.',
              'Le symbole $\\sqrt{\\phantom{x}}$ s’appelle le radical, et le nombre $a$ placé sous le radical s’appelle le radicande. Comme le carré de tout nombre réel est positif ou nul ($x^2 \\ge 0$), un nombre strictement négatif n’admet jamais de racine carrée dans $\\mathbb{R}$ : par exemple, $\\sqrt{-9}$ n’a aucun sens réel.',
              'Cas particuliers immédiats à connaître par cœur : $\\sqrt{0} = 0$ et $\\sqrt{1} = 1$. Plus généralement, lorsque $a = n^2$ ($n \\in \\mathbb{N}$), on dit que $a$ est un carré parfait et $\\sqrt{a} = n$.'
            ],
            formules: [
              '\\text{Pour } a \\ge 0 : \\quad \\sqrt{a} \\ge 0 \\quad \\text{et} \\quad (\\sqrt{a})^2 = a'
            ],
            tableau: {
              headers: ['$n$', '$0$', '$1$', '$2$', '$3$', '$4$', '$5$', '$6$', '$7$', '$8$', '$9$', '$10$', '$11$', '$12$', '$13$', '$14$', '$15$'],
              rows: [
                ['Carré parfait $n^2$', '$0$', '$1$', '$4$', '$9$', '$16$', '$25$', '$36$', '$49$', '$64$', '$81$', '$100$', '$121$', '$144$', '$169$', '$196$', '$225$'],
                ['Racine $\\sqrt{n^2}$', '$0$', '$1$', '$2$', '$3$', '$4$', '$5$', '$6$', '$7$', '$8$', '$9$', '$10$', '$11$', '$12$', '$13$', '$14$', '$15$']
              ]
            },
            remarque: 'Attention à la condition d’existence sur une expression littérale : $\\sqrt{x - 3}$ existe si et seulement si $x - 3 \\ge 0$, c’est-à-dire $x \\ge 3$.'
          },
          {
            numero: '1.2',
            titre: 'Distinguer $(\\sqrt{a})^2 = a$ et $\\sqrt{a^2} = |a|$',
            contenu: [
              'Beaucoup d’élèves confondent ces deux formules très proches. Dans $(\\sqrt{a})^2 = a$, le nombre $a$ doit nécessairement être positif ou nul pour que $\\sqrt{a}$ existe.',
              'Dans $\\sqrt{a^2}$, au contraire, $a$ peut être quelconque (positif, nul ou négatif) car $a^2$ est toujours positif ou nul. Mais comme une racine carrée est par définition toujours positive ou nulle, $\\sqrt{a^2}$ ne vaut pas toujours $a$ : il vaut la valeur absolue $|a|$.'
            ],
            formules: [
              '\\sqrt{a^2} = |a| = \\begin{cases} a & \\text{si } a \\ge 0 \\\\ -a & \\text{si } a < 0 \\end{cases}'
            ],
            demonstration: {
              titre: 'Justification rigoureuse de $\\sqrt{a^2} = |a|$',
              etapes: [
                'Si $a \\ge 0$, alors $a$ est un nombre positif ou nul dont le carré vaut $a^2$ : par définition, $\\sqrt{a^2} = a = |a|$.',
                'Si $a < 0$, alors $-a > 0$ et $(-a)^2 = a^2$ : l’unique nombre positif dont le carré vaut $a^2$ est donc $-a = |a|$.'
              ],
              conclusion: 'Pour tout nombre réel $a$ (positif ou négatif), $\\sqrt{a^2} = |a|$.'
            },
            exemplesResolus: [
              {
                titre: 'Exemple 1 (Direct) : calculs avec des nombres négatifs',
                enonce: 'Calculer $E_1 = \\sqrt{(-6)^2}$ et $E_2 = \\sqrt{(-\\frac{3}{4})^2}$.',
                etapes: [
                  '$E_1 = |-6| = 6$ (vérification : $(-6)^2 = 36$ et $\\sqrt{36} = 6$).',
                  '$E_2 = |-\\frac{3}{4}| = \\frac{3}{4}$.'
                ],
                conclusion: '$E_1 = 6$ et $E_2 = \\frac{3}{4}$.'
              },
              {
                titre: 'Exemple 2 (Piège BFEM) : racine carrée d’un carré d’expression',
                enonce: 'Écrire sans radical $F_1 = \\sqrt{(2 - \\sqrt{5})^2}$ et $F_2 = \\sqrt{(3 - 2\\sqrt{2})^2}$.',
                etapes: [
                  'Pour $F_1$ : on compare $2$ et $\\sqrt{5}$ en élevant au carré : $2^2 = 4$ et $(\\sqrt{5})^2 = 5$. Comme $4 < 5$, $2 < \\sqrt{5}$, donc $2 - \\sqrt{5} < 0$. Ainsi $F_1 = |2 - \\sqrt{5}| = -(2 - \\sqrt{5}) = \\sqrt{5} - 2$.',
                  'Pour $F_2$ : $3^2 = 9$ et $(2\\sqrt{2})^2 = 8$, donc $3 > 2\\sqrt{2}$, d’où $3 - 2\\sqrt{2} > 0$. Ainsi $F_2 = |3 - 2\\sqrt{2}| = 3 - 2\\sqrt{2}$.'
                ],
                conclusion: '$F_1 = \\sqrt{5} - 2$ et $F_2 = 3 - 2\\sqrt{2}$ (deux résultats bien positifs).'
              }
            ]
          },
          {
            numero: '1.3',
            titre: 'Nombres rationnels, irrationnels et valeurs exactes',
            contenu: [
              'Lorsque $a$ n’est pas le carré d’un nombre rationnel (par exemple $2, 3, 5, 7, 10$), le nombre $\\sqrt{a}$ est un nombre irrationnel : son écriture décimale est infinie et non périodique.',
              'Au BFEM, on conserve toujours la valeur exacte (avec le symbole $\\sqrt{\\phantom{x}}$) tout au long des calculs. On ne passe à une valeur décimale approchée qu’à la toute dernière ligne si l’énoncé le demande explicitement.'
            ],
            tableau: {
              headers: ['Valeur exacte', 'Approximation à $10^{-3}$ près', 'Encadrement au centième'],
              rows: [
                ['$\\sqrt{2}$', '$1,414$', '$1,41 < \\sqrt{2} < 1,42$'],
                ['$\\sqrt{3}$', '$1,732$', '$1,73 < \\sqrt{3} < 1,74$'],
                ['$\\sqrt{5}$', '$2,236$', '$2,23 < \\sqrt{5} < 2,24$']
              ]
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Propriétés opératoires sur les radicaux',
        paragraphs: [
          'Les radicaux obéissent à des règles précises : ils se combinent naturellement avec la multiplication et la division, mais jamais directement avec l’addition ou la soustraction.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Racine carrée d’un produit : $\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}$',
            contenu: [
              'Pour tous nombres réels positifs $a \\ge 0$ et $b \\ge 0$, la racine carrée du produit est égale au produit des racines carrées. Cette règle s’étend à un produit de trois facteurs ou plus : $\\sqrt{a \\times b \\times c} = \\sqrt{a}\\sqrt{b}\\sqrt{c}$.'
            ],
            formules: ['\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b} \\qquad (a \\ge 0,\\; b \\ge 0)'],
            demonstration: {
              titre: 'Démonstration de $\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}$',
              etapes: [
                'Comme $a \\ge 0$ et $b \\ge 0$, les deux nombres $\\sqrt{a}$ et $\\sqrt{b}$ existent et sont positifs, donc leur produit $\\sqrt{a} \\times \\sqrt{b}$ est positif ou nul.',
                'Calculons le carré de ce produit : $(\\sqrt{a} \\times \\sqrt{b})^2 = (\\sqrt{a})^2 \\times (\\sqrt{b})^2 = a \\times b$.',
                'Or $\\sqrt{a \\times b}$ est l’unique nombre positif ou nul dont le carré vaut $a \\times b$.'
              ],
              conclusion: '$\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}$.'
            },
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : utiliser la règle dans les deux sens',
              enonce: 'Calculer $P_1 = \\sqrt{2} \\times \\sqrt{18}$ et $P_2 = \\sqrt{25 \\times 9 \\times 4}$.',
              etapes: [
                'Sens « regrouper » : $P_1 = \\sqrt{2 \\times 18} = \\sqrt{36} = 6$.',
                'Sens « séparer » : $P_2 = \\sqrt{25} \\times \\sqrt{9} \\times \\sqrt{4} = 5 \\times 3 \\times 2 = 30$.'
              ],
              conclusion: '$P_1 = 6$ et $P_2 = 30$.'
            }
          },
          {
            numero: '2.2',
            titre: 'Racine carrée d’un quotient : $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$',
            contenu: [
              'Pour tout réel $a \\ge 0$ et tout réel strictement positif $b > 0$, la racine carrée du quotient est égale au quotient des racines carrées.',
              'Cette propriété est particulièrement pratique pour calculer la racine carrée d’un nombre décimal en le transformant d’abord en fraction décimale.'
            ],
            formules: ['\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}} \\qquad (a \\ge 0,\\; b > 0)'],
            demonstration: {
              titre: 'Démonstration de $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$',
              etapes: [
                'Pour $a \\ge 0$ et $b > 0$, le quotient $\\frac{\\sqrt{a}}{\\sqrt{b}}$ est bien défini (car $\\sqrt{b} > 0$) et positif ou nul.',
                'Élevons-le au carré : $\\left(\\frac{\\sqrt{a}}{\\sqrt{b}}\\right)^2 = \\frac{(\\sqrt{a})^2}{(\\sqrt{b})^2} = \\frac{a}{b}$.'
              ],
              conclusion: 'Par unicité de la racine carrée positive, $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$.'
            },
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : fractions et nombres décimaux',
              enonce: 'Calculer $Q_1 = \\sqrt{\\frac{49}{16}}$, $Q_2 = \\frac{\\sqrt{75}}{\\sqrt{3}}$ et $Q_3 = \\sqrt{0,36}$.',
              etapes: [
                '$Q_1 = \\frac{\\sqrt{49}}{\\sqrt{16}} = \\frac{7}{4} = 1,75$.',
                '$Q_2 = \\sqrt{\\frac{75}{3}} = \\sqrt{25} = 5$.',
                '$Q_3 = \\sqrt{\\frac{36}{100}} = \\frac{\\sqrt{36}}{\\sqrt{100}} = \\frac{6}{10} = 0,6$.'
              ],
              conclusion: '$Q_1 = \\frac{7}{4}$, $Q_2 = 5$ et $Q_3 = 0,6$.'
            }
          },
          {
            numero: '2.3',
            titre: 'Somme et différence : pourquoi $\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$',
            contenu: [
              'Pour tous nombres réels strictement positifs $a > 0$ et $b > 0$, on a toujours $\\sqrt{a + b} < \\sqrt{a} + \\sqrt{b}$. La racine carrée ne se distribue JAMAIS sur une addition ni sur une soustraction.'
            ],
            demonstration: {
              titre: 'Preuve par les carrés',
              etapes: [
                'Comparons les carrés des deux nombres positifs $\\sqrt{a + b}$ et $\\sqrt{a} + \\sqrt{b}$.',
                '$(\\sqrt{a + b})^2 = a + b$.',
                '$(\\sqrt{a} + \\sqrt{b})^2 = (\\sqrt{a})^2 + 2\\sqrt{a}\\sqrt{b} + (\\sqrt{b})^2 = a + b + 2\\sqrt{ab}$.',
                'Comme $a > 0$ et $b > 0$, on a $2\\sqrt{ab} > 0$, donc $a + b < a + b + 2\\sqrt{ab}$.'
              ],
              conclusion: 'Pour $a > 0$ et $b > 0$, $\\sqrt{a + b} < \\sqrt{a} + \\sqrt{b}$ (ils ne sont jamais égaux).'
            },
            erreursFrequentes: [
              '1) Écrire $\\sqrt{9 + 16} = \\sqrt{9} + \\sqrt{16} = 7$ au lieu de calculer d’abord sous le radical : $\\sqrt{25} = 5$.',
              '2) Écrire $\\sqrt{2} + \\sqrt{3} = \\sqrt{5}$ : on ne peut additionner que des termes ayant le même radical (comme $2\\sqrt{3} + 5\\sqrt{3} = 7\\sqrt{3}$).'
            ]
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Simplifier $a\\sqrt{b}$, développer et rendre rationnel un dénominateur',
        paragraphs: [
          'Cette partie regroupe les techniques algébriques les plus évaluées dans les sujets du BFEM au Sénégal.'
        ],
        subsections: [
          {
            numero: '3.1',
            titre: 'Écrire sous la forme $a\\sqrt{b}$ et réduire une somme algébrique',
            contenu: [
              'Simplifier $\\sqrt{N}$ sous la forme $a\\sqrt{b}$ consiste à extraire le plus grand carré parfait qui divise $N$, afin que l’entier $b$ restant sous le radical soit le plus petit possible.',
              'Lorsque $N$ est grand, on peut décomposer $N$ en produit de facteurs premiers : chaque paire de facteurs identiques sort du radical (ex. $180 = 2^2 \\times 3^2 \\times 5 = 6^2 \\times 5$, donc $\\sqrt{180} = 6\\sqrt{5}$).'
            ],
            methode: [
              'Repérer le radical commun $\\sqrt{b}$ (souvent indiqué dans la consigne, ex. « sous la forme $a\\sqrt{2}$ »).',
              'Diviser chaque radicande par $b$ pour faire apparaître un carré parfait ($4, 9, 16, 25, 36, 49, 64, 81, 100\\dots$).',
              'Appliquer $\\sqrt{k^2 \\times b} = k\\sqrt{b}$, puis factoriser par $\\sqrt{b}$ pour additionner/soustraire les coefficients.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : somme de radicaux (sujet BFEM)',
              enonce: 'Écrire $A = 3\\sqrt{8} - 5\\sqrt{18} + \\sqrt{50} + 2\\sqrt{32}$ sous la forme $a\\sqrt{2}$.',
              etapes: [
                '$\\sqrt{8} = \\sqrt{4 \\times 2} = 2\\sqrt{2}$.',
                '$\\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}$.',
                '$\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}$.',
                '$\\sqrt{32} = \\sqrt{16 \\times 2} = 4\\sqrt{2}$.',
                '$A = 3(2\\sqrt{2}) - 5(3\\sqrt{2}) + 5\\sqrt{2} + 2(4\\sqrt{2}) = (6 - 15 + 5 + 8)\\sqrt{2} = 4\\sqrt{2}$.'
              ],
              conclusion: '$A = 4\\sqrt{2}$.'
            }
          },
          {
            numero: '3.2',
            titre: 'Développer, réduire et reconnaître un carré sous un radical',
            contenu: [
              'Les trois identités remarquables s’appliquent intégralement avec les racines carrées. En sens inverse, savoir reconnaître un carré parfait $(u \\pm v)^2$ permet de simplifier une double racine comme $\\sqrt{7 + 4\\sqrt{3}}$ (classique pour viser la mention au BFEM).'
            ],
            formules: [
              '(\\sqrt{a} + \\sqrt{b})^2 = a + b + 2\\sqrt{ab}',
              '(\\sqrt{a} - \\sqrt{b})^2 = a + b - 2\\sqrt{ab}',
              '(\\sqrt{a} - \\sqrt{b})(\\sqrt{a} + \\sqrt{b}) = a - b'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : calcul du carré puis double radical (Mention BFEM)',
              enonce: '1) Développer $(2 + \\sqrt{3})^2$. 2) En déduire une écriture simple de $M = \\sqrt{7 + 4\\sqrt{3}}$.',
              etapes: [
                '$(2 + \\sqrt{3})^2 = 2^2 + 2 \\times 2 \\times \\sqrt{3} + (\\sqrt{3})^2 = 4 + 4\\sqrt{3} + 3 = 7 + 4\\sqrt{3}$.',
                'On remplace dans $M$ : $M = \\sqrt{(2 + \\sqrt{3})^2} = |2 + \\sqrt{3}|$.',
                'Comme $2 + \\sqrt{3} > 0$, on obtient directement $M = 2 + \\sqrt{3}$.'
              ],
              conclusion: '$M = 2 + \\sqrt{3}$.'
            }
          },
          {
            numero: '3.3',
            titre: 'Rendre rationnel un dénominateur (expression conjuguée)',
            contenu: [
              'Rendre rationnel le dénominateur d’une fraction signifie transformer son écriture afin qu’aucun radical ne figure plus au dénominateur, sans changer la valeur de la fraction.',
              'Cas 1 — Dénominateur simple $k\\sqrt{b}$ : on multiplie numérateur et dénominateur par $\\sqrt{b}$.',
              'Cas 2 — Dénominateur binôme $u - \\sqrt{v}$, $u + \\sqrt{v}$ ou $\\sqrt{u} \\pm \\sqrt{v}$ : on multiplie numérateur et dénominateur par son expression conjuguée pour faire apparaître $(A - B)(A + B) = A^2 - B^2$, ce qui élimine tous les radicaux au dénominateur.'
            ],
            formules: [
              '\\frac{c}{\\sqrt{b}} = \\frac{c\\sqrt{b}}{b} \\qquad ; \\qquad \\frac{c}{\\sqrt{a} - \\sqrt{b}} = \\frac{c(\\sqrt{a} + \\sqrt{b})}{a - b}'
            ],
            exemplesResolus: [
              {
                titre: 'Exemple 1 : fraction avec expression conjuguée',
                enonce: 'Rendre rationnel le dénominateur de $B = \\frac{6}{\\sqrt{5} - \\sqrt{2}}$.',
                etapes: [
                  'Le conjugué de $\\sqrt{5} - \\sqrt{2}$ est $\\sqrt{5} + \\sqrt{2}$.',
                  '$B = \\frac{6(\\sqrt{5} + \\sqrt{2})}{(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2})} = \\frac{6(\\sqrt{5} + \\sqrt{2})}{5 - 2} = \\frac{6(\\sqrt{5} + \\sqrt{2})}{3}$.',
                  'On simplifie par $3$ : $B = 2\\sqrt{5} + 2\\sqrt{2}$.'
                ],
                conclusion: '$B = 2\\sqrt{5} + 2\\sqrt{2}$.'
              },
              {
                titre: 'Exemple 2 (Classique BFEM) : somme de deux inverses conjugués',
                enonce: 'Montrer que $S = \\frac{1}{\\sqrt{3} - \\sqrt{2}} + \\frac{1}{\\sqrt{3} + \\sqrt{2}}$ est égal à $2\\sqrt{3}$.',
                etapes: [
                  'On met au même dénominateur $(\\sqrt{3} - \\sqrt{2})(\\sqrt{3} + \\sqrt{2}) = 3 - 2 = 1$.',
                  '$S = \\frac{(\\sqrt{3} + \\sqrt{2}) + (\\sqrt{3} - \\sqrt{2})}{1} = 2\\sqrt{3}$.'
                ],
                conclusion: '$S = 2\\sqrt{3}$.'
              }
            ]
          }
        ]
      },
      {
        id: 'sec-4',
        title: '4. Comparaison, encadrement et résolution de $x^2 = a$',
        paragraphs: [
          'Les propriétés d’ordre permettent de comparer sans calculatrice deux réels contenant des radicaux, d’encadrer une expression irrationnelle et de résoudre les équations du type $x^2 = a$.'
        ],
        subsections: [
          {
            numero: '4.1',
            titre: 'Comparer deux réels avec radicaux et encadrer une expression',
            contenu: [
              'Règle de comparaison : deux nombres réels positifs sont rangés dans le même ordre que leurs carrés ($0 \\le x < y \\iff x^2 < y^2$). En revanche, deux nombres négatifs sont rangés dans l’ordre inverse de leurs carrés.',
              'Règle d’encadrement (très fréquente au BFEM) : lorsqu’on multiplie un encadrement par un nombre négatif, il faut inverser le sens des inégalités (et donc échanger les bornes) !'
            ],
            exemplesResolus: [
              {
                titre: 'Exemple 1 : comparer $3\\sqrt{5}$ et $2\\sqrt{11}$',
                enonce: 'Comparer sans calculatrice $3\\sqrt{5}$ et $2\\sqrt{11}$.',
                etapes: [
                  'Les deux nombres sont positifs. On calcule leurs carrés : $(3\\sqrt{5})^2 = 9 \\times 5 = 45$ et $(2\\sqrt{11})^2 = 4 \\times 11 = 44$.',
                  'Comme $45 > 44$, on conclut $3\\sqrt{5} > 2\\sqrt{11}$.'
                ],
                conclusion: '$3\\sqrt{5} > 2\\sqrt{11}$.'
              },
              {
                titre: 'Exemple 2 (Classique BFEM Sénégal) : encadrement avec signe moins',
                enonce: 'Sachant que $1,732 < \\sqrt{3} < 1,733$, donner un encadrement de $X = 5 - 2\\sqrt{3}$ à $10^{-2}$ près.',
                etapes: [
                  'On multiplie par $-2 < 0$ (le sens des inégalités change !) : $-2 \\times 1,733 < -2\\sqrt{3} < -2 \\times 1,732$, soit $-3,466 < -2\\sqrt{3} < -3,464$.',
                  'On ajoute $5$ à chaque membre : $5 - 3,466 < 5 - 2\\sqrt{3} < 5 - 3,464$, soit $1,534 < X < 1,536$.',
                  'À $10^{-2}$ près (au centième), on arrondit par défaut à gauche et par excès à droite : $1,53 < X < 1,54$.'
                ],
                conclusion: '$1,53 < 5 - 2\\sqrt{3} < 1,54$.'
              }
            ]
          },
          {
            numero: '4.2',
            titre: 'Résolution de l’équation $x^2 = a$ et équations associées',
            contenu: [
              'Résoudre $x^2 = a$ dans $\\mathbb{R}$ revient à chercher tous les réels dont le carré vaut $a$. On distingue trois cas selon le signe de $a$. On ramène aussi facilement à cette forme des équations comme $3x^2 - 12 = 0$ ou $(x - 1)^2 = 5$.'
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
              titre: 'Exemple résolu pas à pas : terrain maraîcher à Thiès et clôture en FCFA',
              enonce: 'À Thiès, un jardin carré a une aire de $75\\text{ m}^2$. 1) Calculer son côté exact $c$ sous la forme $a\\sqrt{3}$. 2) Le grillage coûte $2\\,500\\text{ FCFA}$ le mètre. Estimer le coût de la clôture (avec $\\sqrt{3} \\approx 1,73$).',
              etapes: [
                '1) $c^2 = 75$ donne $c = \\sqrt{75}$ ou $c = -\\sqrt{75}$. Comme une longueur est strictement positive, $c = \\sqrt{75} = \\sqrt{25 \\times 3} = 5\\sqrt{3}\\text{ m}$.',
                '2) Le périmètre vaut $P = 4c = 20\\sqrt{3}\\text{ m} \\approx 20 \\times 1,73 = 34,6\\text{ m}$ (soit $35\\text{ m}$ de grillage à acheter).',
                'Coût estimé : $35 \\times 2\\,500 = 87\\,500\\text{ FCFA}$.'
              ],
              conclusion: 'Le côté mesure exactement $5\\sqrt{3}\\text{ m}$ et la clôture coûte environ $87\\,500\\text{ FCFA}$.'
            },
            erreursFrequentes: [
              '1) Oublier la solution négative $-\\sqrt{a}$ lorsqu’on résout $x^2 = a$ dans $\\mathbb{R}$ (ex. $x^2 = 9$ donne $S = \\{-3 ; 3\\}$).',
              '2) Oublier de retourner les inégalités dans un encadrement lorsqu’on multiplie par un nombre négatif.'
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
      { id: 'q12', question: 'Simplifier $\\sqrt{\\frac{81}{25}}$ :', options: ['$\\frac{9}{25}$', '$\\frac{81}{5}$', '$\\frac{9}{5}$', '$\\frac{3}{5}$'], correctIndex: 2, explanation: '$\\frac{\\sqrt{81}}{\\sqrt{25}} = \\frac{9}{5}$.' },
      { id: 'q13', question: 'Que vaut $\\sqrt{0,36}$ ?', options: ['$0,06$', '$0,6$', '$6$', '$0,18$'], correctIndex: 1, explanation: '$\\sqrt{0,36} = \\sqrt{\\frac{36}{100}} = \\frac{6}{10} = 0,6$.' },
      { id: 'q14', question: 'Pour quelles valeurs de $x$ l’expression $\\sqrt{x - 3}$ existe-t-elle ?', options: ['$x \\ge 0$', '$x \\ge 3$', '$x > -3$', 'Tout réel $x$'], correctIndex: 1, explanation: 'Il faut que le radicande soit positif ou nul : $x - 3 \\ge 0 \\iff x \\ge 3$.' },
      { id: 'q15', question: 'Simplifier $\\sqrt{(2 - \\sqrt{5})^2}$ :', options: ['$2 - \\sqrt{5}$', '$\\sqrt{5} - 2$', '$2 + \\sqrt{5}$', '$9$'], correctIndex: 1, explanation: 'Comme $2 < \\sqrt{5}$, $2 - \\sqrt{5} < 0$, donc $|2 - \\sqrt{5}| = \\sqrt{5} - 2$.' }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Réduire une somme de radicaux (type BFEM)',
        statement: 'Écrire sous la forme $a\\sqrt{2}$ :\n\\[A = 3\\sqrt{8} - 5\\sqrt{18} + \\sqrt{50}\\]',
        solution: 'On extrait les carrés parfaits de chaque radical :\n\\[\\sqrt{8} = \\sqrt{4 \\times 2} = 2\\sqrt{2}, \\quad \\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}, \\quad \\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}\\]\\nOn remplace dans $A$ :\n\\[A = 3(2\\sqrt{2}) - 5(3\\sqrt{2}) + 5\\sqrt{2} = (6 - 15 + 5)\\sqrt{2} = -4\\sqrt{2}\\]'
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
        solution: '1) On calcule les carrés des deux nombres positifs :\n\\[(4\\sqrt{3})^2 = 16 \\times 3 = 48 \\qquad \\text{et} \\qquad (5\\sqrt{2})^2 = 25 \\times 2 = 50\\]\\nComme $48 < 50$, on a $4\\sqrt{3} < 5\\sqrt{2}$, donc $4\\sqrt{3} - 5\\sqrt{2} < 0$.\n2) Par définition, $F = |4\\sqrt{3} - 5\\sqrt{2}| = -(4\\sqrt{3} - 5\\sqrt{2}) = 5\\sqrt{2} - 4\\sqrt{3}$.'
      },
      {
        id: 'ex5',
        title: 'Exercice 5 : Problème BFEM — Terrain maraîcher à Thiès',
        statement: 'Un champ carré à Thiès a une aire de $75\\text{ m}^2$.\n1) Calculer la valeur exacte de son côté $c$ sous la forme $a\\sqrt{3}$.\n2) Calculer son périmètre $P$ sous la forme $k\\sqrt{3}$, puis en donner une valeur approchée au mètre près (on prendra $\\sqrt{3} \\approx 1,73$).',
        solution: '1) $c^2 = 75$ avec $c > 0$, donc :\n\\[c = \\sqrt{75} = \\sqrt{25 \\times 3} = 5\\sqrt{3}\\text{ m}\\]\n2) Le périmètre vaut :\n\\[P = 4 \\times c = 4 \\times 5\\sqrt{3} = 20\\sqrt{3}\\text{ m}\\]\\nValeur approchée : $P \\approx 20 \\times 1,73 = 34,6\\text{ m}$, soit environ $35\\text{ m}$ de clôture.'
      },
      {
        id: 'ex6',
        title: 'Exercice 6 : Sujet complet type BFEM (inverse, double radical et encadrement)',
        statement: 'On donne $a = 2 - \\sqrt{3}$ et $b = \\frac{1}{2 + \\sqrt{3}}$.\n1) Montrer que $a = b$.\n2) Calculer $a^2$ puis en déduire la valeur exacte de $K = \\sqrt{7 - 4\\sqrt{3}}$.\n3) Sachant que $1,732 < \\sqrt{3} < 1,733$, encadrer $a$ à $10^{-2}$ près.',
        solution: '1) On rend rationnel le dénominateur de $b$ en multipliant par $2 - \\sqrt{3}$ :\n\\[b = \\frac{2 - \\sqrt{3}}{(2 + \\sqrt{3})(2 - \\sqrt{3})} = \\frac{2 - \\sqrt{3}}{4 - 3} = 2 - \\sqrt{3} = a\\]\n2) $a^2 = (2 - \\sqrt{3})^2 = 4 - 4\\sqrt{3} + 3 = 7 - 4\\sqrt{3}$. Comme $2 > \\sqrt{3}$, $2 - \\sqrt{3} > 0$, donc :\n\\[K = \\sqrt{(2 - \\sqrt{3})^2} = |2 - \\sqrt{3}| = 2 - \\sqrt{3}\\]\n3) $-1,733 < -\\sqrt{3} < -1,732 \\implies 0,267 < 2 - \\sqrt{3} < 0,268$. À $10^{-2}$ près : $0,26 < a < 0,27$.'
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
      'Définition $f(x) = ax + b$, images et antécédents, démonstration du sens de variation et du taux d’accroissement, représentation graphique, problèmes de tarifs et applications affines par intervalles ($|ax + b|$).',
    duration: '10 h',
    tags: ['Application affine', 'Coefficient directeur', 'Ordonnée à l’origine', 'Intervalles', 'BFEM'],
    objectives: [
      'Reconnaître une application affine $f(x) = ax + b$, identifier son coefficient directeur $a$, son ordonnée à l’origine $b$, et calculer images et antécédents.',
      'Démontrer et utiliser le sens de variation d’une application affine ainsi que la formule $a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$.',
      'Tracer la droite représentative dans un repère et résoudre graphiquement des problèmes de comparaison de tarifs.',
      'Exprimer une fonction comportant une ou plusieurs valeurs absolues comme application affine par intervalles.'
    ],
    prerequisites: [
      'Applications linéaires $f(x) = ax$ et proportionnalité (4ème).',
      'Repérage d’un point dans le plan $(O, I, J)$ et lecture de coordonnées.',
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
          'Les applications affines modélisent toutes les situations où une grandeur évolue de façon régulière à partir d’une valeur initiale fixe : abonnement mensuel + coût par unité, salaire fixe + commission par vente, distance parcourue à vitesse constante.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Définition de $f(x) = ax + b$, cas particuliers et reconnaissance',
            contenu: [
              'Soient $a$ et $b$ deux nombres réels fixés. L’application $f$ qui à tout nombre réel $x$ associe le réel $f(x) = ax + b$ est appelée application affine.',
              'Le nombre $a$ est le coefficient directeur (ou pente) ; le nombre $b = f(0)$ est l’ordonnée à l’origine. Attention à ne pas confondre : $h(x) = \\frac{3x - 1}{2} = \\frac{3}{2}x - \\frac{1}{2}$ EST une application affine, tandis que $p(x) = x^2 + 1$ et $q(x) = \\frac{2}{x} + 3$ ne sont PAS affines.'
            ],
            formules: ['f(x) = ax + b \\qquad (a,\\, b \\in \\mathbb{R})'],
            tableau: {
              headers: ['Cas particulier', 'Expression', 'Nom', 'Représentation graphique'],
              rows: [
                ['$b = 0$', '$f(x) = ax$', 'Application linéaire', 'Droite passant par l’origine $O(0;0)$'],
                ['$a = 0$', '$f(x) = b$', 'Application constante', 'Droite horizontale parallèle à l’axe des abscisses'],
                ['$a \\neq 0$ et $b \\neq 0$', '$f(x) = ax + b$', 'Application affine générale', 'Droite oblique coupant l’axe des ordonnées en $(0 ; b)$']
              ]
            }
          },
          {
            numero: '1.2',
            titre: 'Calcul d’images et recherche d’antécédents',
            contenu: [
              'Calculer l’image d’un nombre $x_0$ consiste à remplacer $x$ par $x_0$ dans $ax + b$.',
              'Chercher l’antécédent d’un nombre $y_0$ consiste à résoudre l’équation du 1er degré $ax + b = y_0$ (lorsque $a \\neq 0$, cet antécédent est unique et vaut $x = \\frac{y_0 - b}{a}$).'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : images et antécédents avec fractions et radicaux',
              enonce: 'Soit $f(x) = -\\frac{2}{3}x + 4$. 1) Calculer $f(6)$ et $f(3\\sqrt{2})$. 2) Déterminer l’antécédent de $-2$.',
              etapes: [
                '1) $f(6) = -\\frac{2}{3}(6) + 4 = -4 + 4 = 0$ ; $f(3\\sqrt{2}) = -\\frac{2}{3}(3\\sqrt{2}) + 4 = 4 - 2\\sqrt{2}$.',
                '2) On résout $-\\frac{2}{3}x + 4 = -2 \\implies -\\frac{2}{3}x = -6 \\implies x = -6 \\times (-\\frac{3}{2}) = 9$.'
              ],
              conclusion: '$f(6) = 0$, $f(3\\sqrt{2}) = 4 - 2\\sqrt{2}$ et l’antécédent de $-2$ est $9$.'
            }
          },
          {
            numero: '1.3',
            titre: 'Sens de variation : théorème et démonstration',
            contenu: [
              'Le sens de variation d’une application affine $f(x) = ax + b$ dépend uniquement du signe de $a$ (jamais de $b$).',
              'Si $a > 0$, $f$ est strictement croissante (conserve l’ordre) ; si $a < 0$, $f$ est strictement décroissante (inverse l’ordre) ; si $a = 0$, $f$ est constante.'
            ],
            demonstration: {
              titre: 'Démonstration du sens de variation',
              etapes: [
                'Soient deux réels $x_1$ et $x_2$ tels que $x_1 < x_2$, donc $x_2 - x_1 > 0$.',
                'Calculons la différence $f(x_2) - f(x_1) = (ax_2 + b) - (ax_1 + b) = a(x_2 - x_1)$.',
                'Si $a > 0$, le produit $a(x_2 - x_1)$ est strictement positif, donc $f(x_1) < f(x_2)$ ($f$ est croissante).',
                'Si $a < 0$, le produit $a(x_2 - x_1)$ est strictement négatif, donc $f(x_1) > f(x_2)$ ($f$ est décroissante).'
              ],
              conclusion: 'Le signe de $a$ détermine entièrement le sens de variation de $f$.'
            },
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : comparer deux images sans les calculer',
              enonce: 'Soit $f(x) = -2x + 5$. Comparer $f(\\sqrt{3})$ et $f(2)$ sans les calculer.',
              etapes: [
                'Ici $a = -2 < 0$, donc $f$ est strictement décroissante sur $\\mathbb{R}$.',
                'On compare $\\sqrt{3}$ et $2$ : $(\\sqrt{3})^2 = 3 < 4 = 2^2$, donc $\\sqrt{3} < 2$.',
                'Comme $f$ est décroissante, elle inverse l’ordre : $f(\\sqrt{3}) > f(2)$.'
              ],
              conclusion: '$f(\\sqrt{3}) > f(2)$.'
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Déterminer l’expression d’une application affine',
        paragraphs: [
          'Deux nombres distincts et leurs images (ou deux points de sa droite représentative) suffisent à déterminer de façon unique une application affine.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Formule du taux d’accroissement $a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$',
            contenu: [
              'L’accroissement des images $f(x_2) - f(x_1)$ est proportionnel à l’accroissement des antécédents $x_2 - x_1$, et le coefficient de proportionnalité est précisément $a$.'
            ],
            formules: ['a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1} \\qquad (x_1 \\neq x_2)'],
            demonstration: {
              titre: 'Démonstration de la formule de $a$',
              etapes: [
                'Par définition, $f(x_2) = ax_2 + b$ et $f(x_1) = ax_1 + b$.',
                'En soustrayant membre à membre, $b$ s’élimine : $f(x_2) - f(x_1) = a(x_2 - x_1)$.',
                'Comme $x_1 \\neq x_2$, on peut diviser par $(x_2 - x_1) \\neq 0$.'
              ],
              conclusion: '$a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$.'
            },
            methode: [
              'Calculer $a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$ en respectant le même ordre des indices en haut et en bas.',
              'Calculer $b$ en remplaçant $a$ dans l’une des deux égalités : $b = f(x_1) - a x_1$.',
              'Vérifier systématiquement avec le second point que $a x_2 + b = f(x_2)$.'
            ]
          },
          {
            numero: '2.2',
            titre: 'Calcul complet de $f(x)$ et lecture graphique de $a$ et $b$',
            contenu: [
              'Graphiquement, $b$ se lit directement à l’intersection de la droite avec l’axe vertical des ordonnées, et $a$ s’obtient en choisissant deux points à coordonnées entières sur la droite : $a = \\frac{\\Delta y}{\\Delta x}$ (déplacement vertical divisé par déplacement horizontal).'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : retrouver $f(x)$ à partir de deux images',
              enonce: 'Déterminer l’application affine $f$ telle que $f(-1) = 5$ et $f(2) = -4$.',
              etapes: [
                'Calcul de $a$ : $a = \\frac{f(2) - f(-1)}{2 - (-1)} = \\frac{-4 - 5}{2 + 1} = \\frac{-9}{3} = -3$.',
                'Calcul de $b$ avec $f(-1) = 5$ : $-3 \\times (-1) + b = 5 \\implies 3 + b = 5 \\implies b = 2$.',
                'Vérification avec $x = 2$ : $f(2) = -3(2) + 2 = -6 + 2 = -4$ (exact !).'
              ],
              conclusion: '$f(x) = -3x + 2$.'
            },
            erreursFrequentes: [
              '1) Inverser la fraction en écrivant $\\frac{x_2 - x_1}{f(x_2) - f(x_1)}$ (les images $f(x)$ sont toujours au numérateur).',
              '2) Oublier les parenthèses sur un négatif : $2 - (-1) = 3$, et non $1$.'
            ]
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Représentation graphique, position relative et modélisation',
        paragraphs: [
          'La représentation graphique transforme les équations et inéquations en intersections et positions relatives de droites, un outil très apprécié dans les problèmes concrets du BFEM.'
        ],
        subsections: [
          {
            numero: '3.1',
            titre: 'Tracer la droite $(D)$, appartenance d’un point et parallélisme',
            contenu: [
              'La représentation graphique de $f(x) = ax + b$ est la droite $(D)$ d’équation $y = ax + b$. Un point $M(x_M ; y_M)$ appartient à $(D)$ si et seulement si $y_M = a x_M + b$.',
              'Deux droites d’équations $y = ax + b$ et $y = a’x + b’$ sont parallèles si et seulement si elles ont le même coefficient directeur ($a = a’$). Si $a \\neq a’$, elles sont sécantes en un unique point.'
            ]
          },
          {
            numero: '3.2',
            titre: 'Résolution graphique de $f(x) = g(x)$ et $f(x) < g(x)$ (problème de tarifs)',
            contenu: [
              'L’abscisse du point d’intersection des droites représentant $f$ et $g$ est la solution de l’équation $f(x) = g(x)$. Les solutions de $f(x) < g(x)$ sont les abscisses où la droite de $f$ est située strictement EN DESSOUS de celle de $g$.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : forfaits Internet à Dakar (FCFA)',
              enonce: 'Un cybercafé à Dakar propose deux formules : Tarif A : $1\\,500\\text{ FCFA}$ d’abonnement mensuel puis $100\\text{ FCFA}$ par heure ; Tarif B : $250\\text{ FCFA}$ par heure sans abonnement. 1) Exprimer $C_A(x)$ et $C_B(x)$. 2) Déterminer le tarif le plus avantageux selon le nombre d’heures $x$.',
              etapes: [
                '1) $C_A(x) = 100x + 1\\,500$ (application affine) et $C_B(x) = 250x$ (application linéaire).',
                '2) Intersection : $C_A(x) = C_B(x) \\iff 100x + 1\\,500 = 250x \\iff 150x = 1\\,500 \\iff x = 10\\text{ h}$ (coût commun : $2\\,500\\text{ FCFA}$).',
                '3) Étude de $C_A(x) < C_B(x)$ : $100x + 1\\,500 < 250x \\iff x > 10$.'
              ],
              conclusion: 'Pour moins de $10\\text{ h}$, le Tarif B est moins cher ; pour $10\\text{ h}$, les deux tarifs sont égaux ($2\\,500\\text{ FCFA}$) ; au-delà de $10\\text{ h}$, le Tarif A est plus avantageux.'
            }
          }
        ]
      },
      {
        id: 'sec-4',
        title: '4. Applications affines par intervalles',
        paragraphs: [
          'Une application affine par intervalles s’exprime par plusieurs formules affines différentes selon l’intervalle de $x$. En 3ème, on rencontre surtout les fonctions comportant une ou deux valeurs absolues.'
        ],
        subsections: [
          {
            numero: '4.1',
            titre: 'Écrire $|ax + b|$ sans barres de valeur absolue',
            contenu: [
              'On cherche d’abord la valeur charnière $x_0 = -\\frac{b}{a}$ qui annule l’intérieur de la valeur absolue, puis on applique $|u| = u$ là où $u \\ge 0$ et $|u| = -u$ là où $u \\le 0$.'
            ],
            formules: ['|u| = u \\;\\text{ si } u \\ge 0 \\qquad ; \\qquad |u| = -u \\;\\text{ si } u \\le 0'],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : étudier $g(x) = |x - 2| + 1$',
              enonce: 'Écrire $g(x) = |x - 2| + 1$ sans valeur absolue et préciser ses variations.',
              etapes: [
                '$x - 2 = 0 \\iff x = 2$.',
                'Sur $[2 ; +\\infty[$ ($x \\ge 2$) : $x - 2 \\ge 0$, donc $g(x) = (x - 2) + 1 = x - 1$ (croissante, $a = 1 > 0$).',
                'Sur $]-\\infty ; 2]$ ($x \\le 2$) : $x - 2 \\le 0$, donc $g(x) = -(x - 2) + 1 = -x + 3$ (décroissante, $a = -1 < 0$).'
              ],
              conclusion: 'La courbe de $g$ est formée de deux demi-droites en « V » se rejoignant au sommet $S(2 ; 1)$.'
            }
          },
          {
            numero: '4.2',
            titre: 'Somme de deux valeurs absolues (classique BFEM)',
            contenu: [
              'Lorsqu’une fonction contient deux valeurs absolues (ex. $k(x) = |x + 1| + |x - 3|$), les deux valeurs charnières découpent la droite réelle en trois intervalles. Un tableau récapitulatif évite toute erreur de signe.'
            ],
            tableau: {
              headers: ['Intervalle de $x$', '$]-\\infty ; -1]$', '$[-1 ; 3]$', '$[3 ; +\\infty[$'],
              rows: [
                ['$|x + 1|$', '$-x - 1$', '$x + 1$', '$x + 1$'],
                ['$|x - 3|$', '$-x + 3$', '$-x + 3$', '$x - 3$'],
                ['$k(x) = |x+1| + |x-3|$', '$-2x + 2$', '$4$ (constante)', '$2x - 2$']
              ]
            },
            remarque: 'Vérification de continuité aux bornes : en $x = -1$, $-2(-1) + 2 = 4$ ; en $x = 3$, $2(3) - 2 = 4$. Les raccords coïncident parfaitement !',
            erreursFrequentes: [
              '1) Oublier de changer TOUS les signes en retirant les barres sur l’intervalle négatif : $-(x - 3) = -x + 3$ (et non $-x - 3$).',
              '2) Ne pas vérifier que les expressions coïncident aux valeurs charnières.'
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
      { id: 'q12', question: 'Deux droites représentant $f(x) = 3x + 1$ et $g(x) = 3x - 4$ sont :', options: ['Perpendiculaires', 'Parallèles', 'Confondues', 'Sécantes à l’origine'], correctIndex: 1, explanation: 'Elles ont le même coefficient directeur $a = 3$ et des ordonnées à l’origine différentes : elles sont parallèles.' },
      { id: 'q13', question: 'La fonction $h(x) = \\frac{3x - 1}{2}$ est-elle affine ?', options: ['Non, à cause de la fraction', 'Oui, avec $a = \\frac{3}{2}$ et $b = -\\frac{1}{2}$', 'Oui, avec $a = 3$ et $b = -1$', 'Non, elle est constante'], correctIndex: 1, explanation: '$\\frac{3x - 1}{2} = \\frac{3}{2}x - \\frac{1}{2}$ est bien de la forme $ax + b$.' },
      { id: 'q14', question: 'Pour $k(x) = |x + 1| + |x - 3|$, que vaut $k(x)$ sur $[-1 ; 3]$ ?', options: ['$2x - 2$', '$-2x + 2$', '$4$', '$0$'], correctIndex: 2, explanation: 'Sur $[-1 ; 3]$, $(x + 1) + (3 - x) = 4$ (fonction constante).' },
      { id: 'q15', question: 'Si $f$ est décroissante et $f(1) = 5$, que peut-on dire de $f(4)$ ?', options: ['$f(4) > 5$', '$f(4) < 5$', '$f(4) = 5$', 'Impossible à savoir'], correctIndex: 1, explanation: 'Comme $1 < 4$ et $f$ décroissante, $f(1) > f(4)$, donc $f(4) < 5$.' }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Déterminer une application affine (type BFEM)',
        statement: 'Déterminer l’application affine $f$ telle que $f(-1) = 5$ et $f(2) = -4$, puis préciser son sens de variation et calculer $f(0)$ et l’antécédent de $-10$.',
        solution: '1) Coefficient directeur :\n\\[a = \\frac{f(2) - f(-1)}{2 - (-1)} = \\frac{-4 - 5}{3} = -3\\]\n2) Ordonnée à l’origine : $f(-1) = 5 \\implies -3(-1) + b = 5 \\implies 3 + b = 5 \\implies b = 2$.\\nDonc $f(x) = -3x + 2$.\n3) Comme $a = -3 < 0$, $f$ est strictement décroissante.\n4) $f(0) = 2$. Antécédent de $-10$ : $-3x + 2 = -10 \\implies -3x = -12 \\implies x = 4$.'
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
        solution: 'Les valeurs charnières sont $x = -1$ et $x = 3$ :\n- Sur $]-\\infty ; -1]$ : $x + 1 \\le 0$ et $x - 3 \\le 0$, donc $k(x) = -(x+1) - (x-3) = -2x + 2$.\n- Sur $[-1 ; 3]$ : $x + 1 \\ge 0$ et $x - 3 \\le 0$, donc $k(x) = (x+1) - (x-3) = 4$ (constante).\n- Sur $[3 ; +\\infty[$ : $x + 1 \\ge 0$ et $x - 3 \\ge 0$, donc $k(x) = (x+1) + (x-3) = 2x - 2$.'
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
        solution: '1) Comme $A(0 ; -2) \\in (D)$, on lit immédiatement $b = -2$.\\nPuis $a = \\frac{6 - (-2)}{4 - 0} = \\frac{8}{4} = 2$. Donc $f(x) = 2x - 2$.\n2) On calcule $f(-2) = 2(-2) - 2 = -4 - 2 = -6$. Comme $f(-2) = y_C$, le point $C$ appartient bien à $(D)$.'
      },
      {
        id: 'ex6',
        title: 'Exercice 6 : Sujet complet type BFEM — Bibliothèque de Saint-Louis',
        statement: 'Une bibliothèque à Saint-Louis propose deux tarifs annuels :\n- Tarif 1 : $500\\text{ FCFA}$ par livre emprunté.\n- Tarif 2 : cotisation fixe de $3\\,000\\text{ FCFA}$ puis $200\\text{ FCFA}$ par livre.\n1) Exprimer $f(x)$ (Tarif 1) et $g(x)$ (Tarif 2) pour $x$ livres empruntés.\n2) Calculer le nombre de livres pour lequel les deux tarifs sont égaux, puis le prix correspondant.\n3) Aïssatou dispose de $6\\,000\\text{ FCFA}$. Quel tarif lui permet d’emprunter le plus grand nombre de livres ?',
        solution: '1) $f(x) = 500x$ et $g(x) = 200x + 3\\,000$.\n2) $f(x) = g(x) \\iff 500x = 200x + 3\\,000 \\iff 300x = 3\\,000 \\iff x = 10$ livres. Prix commun : $500 \\times 10 = 5\\,000\\text{ FCFA}$.\n3) Avec $6\\,000\\text{ FCFA}$ :\n- Tarif 1 : $500x = 6\\,000 \\implies x = 12$ livres.\n- Tarif 2 : $200x + 3\\,000 = 6\\,000 \\implies 200x = 3\\,000 \\implies x = 15$ livres.\\nLe Tarif 2 lui permet d’emprunter $15$ livres (soit $3$ livres de plus).'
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
      'Équations et inéquations avec valeur absolue ($|ax + b| = c$, $|A| = |B|$, $|ax + b| \\le c$), équations se ramenant au produit nul après factorisation, tableaux de signes complets et mise en équation de problèmes BFEM.',
    duration: '10 h',
    tags: ['Équations', 'Valeur absolue', 'Produit nul', 'Tableau de signes', 'BFEM'],
    objectives: [
      'Résoudre une équation $|ax + b| = c$ ou $|A| = |B|$, ainsi que les inéquations $|ax + b| \\le c$ et $|ax + b| \\ge c$.',
      'Factoriser une expression (facteur commun apparent ou caché, $A^2 - B^2$) pour résoudre une équation-produit $A \\times B = 0$.',
      'Démontrer le signe de $ax + b$ et dresser un tableau de signes complet pour résoudre une inéquation-produit.',
      'Mettre en équation ou en inéquation un problème concret et rédiger la conclusion avec l’unité.'
    ],
    prerequisites: [
      'Résolution d’équations et d’inéquations du 1er degré (4ème).',
      'Factorisation par facteur commun et identités remarquables ($A^2 - B^2 = (A - B)(A + B)$).',
      'Règle des signes d’un produit de deux nombres réels et notation des intervalles.'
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
          'Sur une droite graduée, la valeur absolue $|x - a|$ mesure la distance entre le point d’abscisse $x$ et le point d’abscisse $a$. En particulier, $|X|$ est la distance entre $X$ et $0$ : elle est donc toujours positive ou nulle.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Résolution des équations $|ax + b| = c$ et $|A| = |B|$',
            contenu: [
              'Soit $c$ un réel. Le nombre de solutions de $|X| = c$ dépend du signe de $c$. Par ailleurs, deux nombres ont la même valeur absolue si et seulement s’ils sont égaux ou opposés : $|A| = |B| \\iff A = B$ ou $A = -B$.'
            ],
            formules: ['|A| = |B| \\iff A = B \\;\\text{ ou }\\; A = -B'],
            tableau: {
              headers: ['Cas sur $c$', 'Traduction équivalente de $|X| = c$', 'Conclusion'],
              rows: [
                ['$c > 0$', '$X = c$ ou $X = -c$', 'Deux équations du 1er degré à résoudre'],
                ['$c = 0$', '$X = 0$', 'Une seule équation à résoudre'],
                ['$c < 0$', 'Impossible (car $|X| \\ge 0$)', '$S = \\varnothing$']
              ]
            },
            exemplesResolus: [
              {
                titre: 'Exemple 1 : résoudre $|2x - 1| = 5$',
                enonce: 'Résoudre dans $\\mathbb{R}$ l’équation $|2x - 1| = 5$.',
                etapes: [
                  'Comme $5 > 0$, on résout deux équations : $2x - 1 = 5$ ou $2x - 1 = -5$.',
                  'Cas 1 : $2x = 6 \\implies x = 3$.',
                  'Cas 2 : $2x = -4 \\implies x = -2$.'
                ],
                conclusion: '$S = \\{-2 \\,;\\, 3\\}$.'
              },
              {
                titre: 'Exemple 2 (Classique BFEM) : résoudre $|2x - 3| = |x + 1|$',
                enonce: 'Résoudre dans $\\mathbb{R}$ l’équation $|2x - 3| = |x + 1|$.',
                etapes: [
                  'On applique $|A| = |B| \\iff A = B$ ou $A = -B$.',
                  'Cas 1 : $2x - 3 = x + 1 \\implies x = 4$.',
                  'Cas 2 : $2x - 3 = -(x + 1) \\implies 2x - 3 = -x - 1 \\implies 3x = 2 \\implies x = \\frac{2}{3}$.'
                ],
                conclusion: '$S = \\left\\{\\frac{2}{3} \\,;\\, 4\\right\\}$.'
              }
            ]
          },
          {
            numero: '1.2',
            titre: 'Résolution des inéquations $|ax + b| \\le c$ et $|ax + b| \\ge c$',
            contenu: [
              'Pour tout réel $c \\ge 0$, l’inéquation $|X| \\le c$ signifie que $X$ reste à une distance au plus égale à $c$ de $0$, soit $-c \\le X \\le c$ (un segment/intervalle borné).',
              'À l’inverse, $|X| \\ge c$ signifie que $X$ est à une distance au moins égale à $c$ de $0$, soit $X \\le -c$ ou $X \\ge c$ (réunion de deux demi-droites).'
            ],
            formules: [
              '|X| \\le c \\iff -c \\le X \\le c \\qquad (c \\ge 0)',
              '|X| \\ge c \\iff X \\le -c \\;\\text{ ou }\\; X \\ge c \\qquad (c \\ge 0)'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : résoudre $|x - 2| \\le 5$ et $|2x + 1| > 3$',
              enonce: 'Résoudre dans $\\mathbb{R}$ : 1) $|x - 2| \\le 5$ ; 2) $|2x + 1| > 3$.',
              etapes: [
                '1) $|x - 2| \\le 5 \\iff -5 \\le x - 2 \\le 5 \\iff -3 \\le x \\le 7$, d’où $S_1 = [-3 ; 7]$.',
                '2) $|2x + 1| > 3 \\iff 2x + 1 < -3$ ou $2x + 1 > 3 \\iff 2x < -4$ ou $2x > 2 \\iff x < -2$ ou $x > 1$.'
              ],
              conclusion: '$S_1 = [-3 ; 7]$ et $S_2 = ]-\\infty ; -2[ \\cup ]1 ; +\\infty[$.'
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Équations se ramenant au produit nul',
        paragraphs: [
          'En 3ème, on ne résout pas une équation du 2nd degré en la développant : on passe tout dans le premier membre pour obtenir $= 0$, puis on factorise afin d’appliquer la règle du produit nul.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Propriété du produit nul et piège du second membre non nul',
            contenu: [
              'Un produit de facteurs est nul si et seulement si l’un au moins de ses facteurs est nul : $A \\times B = 0 \\iff A = 0$ ou $B = 0$.',
              'Attention : cette règle ne fonctionne QUE si le second membre vaut $0$ ! Par exemple, $(x - 1)(x + 2) = 4$ ne signifie absolument pas $x - 1 = 4$ ou $x + 2 = 4$.'
            ],
            formules: ['A \\times B = 0 \\iff A = 0 \\;\\text{ ou }\\; B = 0']
          },
          {
            numero: '2.2',
            titre: 'Stratégies de factorisation au BFEM (facteur commun ou $A^2 - B^2$)',
            contenu: [
              'Trois cas reviennent presque systématiquement au BFEM : le facteur commun apparent (ex. $(3x - 2)$), le facteur commun caché (ex. $2x - 6 = 2(x - 3)$ ou $3 - x = -(x - 3)$), et la différence de deux carrés $A^2 - B^2 = (A - B)(A + B)$.'
            ],
            methode: [
              'Rassembler tous les termes dans le premier membre pour obtenir $\\dots = 0$.',
              'Chercher d’abord un facteur commun (apparent ou caché), sinon vérifier si l’expression est de la forme $A^2 - B^2$.',
              'Appliquer $A \\times B = 0 \\iff A = 0$ ou $B = 0$ et conclure par l’ensemble $S$.'
            ],
            exemplesResolus: [
              {
                titre: 'Exemple 1 (Identité $A^2 - B^2$) : $(2x + 1)^2 - (x - 3)^2 = 0$',
                enonce: 'Résoudre dans $\\mathbb{R}$ : $(2x + 1)^2 - (x - 3)^2 = 0$.',
                etapes: [
                  'On reconnaît $A^2 - B^2$ avec $A = 2x + 1$ et $B = x - 3$.',
                  'Factorisation : $[(2x + 1) - (x - 3)][(2x + 1) + (x - 3)] = (x + 4)(3x - 2) = 0$.',
                  'Produit nul : $x + 4 = 0 \\implies x = -4$, ou $3x - 2 = 0 \\implies x = \\frac{2}{3}$.'
                ],
                conclusion: '$S = \\left\\{-4 \\,;\\, \\frac{2}{3}\\right\\}$.'
              },
              {
                titre: 'Exemple 2 (Facteur commun caché) : $(x - 3)(2x + 1) + (6 - 2x) = 0$',
                enonce: 'Résoudre dans $\\mathbb{R}$ : $(x - 3)(2x + 1) + (6 - 2x) = 0$.',
                etapes: [
                  'On remarque que $6 - 2x = -2(x - 3)$, ce qui fait apparaître le facteur commun $(x - 3)$.',
                  'Factorisation : $(x - 3)[(2x + 1) - 2] = (x - 3)(2x - 1) = 0$.',
                  'Produit nul : $x = 3$ ou $x = \\frac{1}{2}$.'
                ],
                conclusion: '$S = \\left\\{\\frac{1}{2} \\,;\\, 3\\right\\}$.'
              }
            ],
            erreursFrequentes: [
              '1) Développer $(2x + 1)(x - 3) = 0$ au lieu d’utiliser directement le produit nul.',
              '2) Oublier de changer tous les signes après un moins devant une parenthèse : $-(x - 3) = -x + 3$.'
            ]
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Signe de $ax + b$ et inéquations-produits',
        paragraphs: [
          'Le tableau de signes est la méthode universelle pour résoudre toute inéquation-produit en 3ème et au lycée.'
        ],
        subsections: [
          {
            numero: '3.1',
            titre: 'Étude et démonstration du signe de $ax + b$ ($a \\neq 0$)',
            contenu: [
              'L’expression affine $ax + b$ ($a \\neq 0$) s’annule en un unique nombre appelé racine : $x_0 = -\\frac{b}{a}$. Elle est toujours du signe de $a$ à droite de $x_0$ (pour $x > x_0$) et du signe contraire de $a$ à gauche de $x_0$ (pour $x < x_0$).'
            ],
            demonstration: {
              titre: 'Justification du signe de $ax + b$',
              etapes: [
                'Cherchons quand $ax + b > 0 \\iff ax > -b$.',
                'Si $a > 0$ : on divise par $a > 0$ sans changer le sens, donc $ax + b > 0 \\iff x > -\\frac{b}{a}$ (positif à droite).',
                'Si $a < 0$ : on divise par $a < 0$ en changeant le sens, donc $ax + b > 0 \\iff x < -\\frac{b}{a}$ (positif à gauche, négatif à droite).'
              ],
              conclusion: 'Dans tous les cas, $ax + b$ porte le signe de $a$ à droite de sa racine $-\\frac{b}{a}$.'
            },
            tableau: {
              headers: ['$x$', '$-\\infty$', '$-\\frac{b}{a}$', '$+\\infty$'],
              rows: [['Signe de $ax + b$', 'Signe de $-a$', '$0$', 'Signe de $a$']]
            }
          },
          {
            numero: '3.2',
            titre: 'Résoudre $(ax + b)(cx + d) \\ge 0$ par tableau de signes complet',
            contenu: [
              'On range toujours les racines par ordre croissant sur la première ligne du tableau, on remplit une ligne par facteur, puis on applique la règle des signes sur la ligne du produit.'
            ],
            tableau: {
              headers: ['$x$', '$-\\infty$', '$-1$', '$2$', '$+\\infty$'],
              rows: [
                ['$-2x + 4$ ($a = -2 < 0$)', '$+$', '$+$', '$0$', '$-$'],
                ['$x + 1$ ($a = 1 > 0$)', '$-$', '$0$', '$+$', '$+$'],
                ['$(-2x + 4)(x + 1)$', '$-$', '$0$', '$0$', '$-$ (positif sur $]-1 ; 2[$)']
              ]
            },
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : inéquation-produit issue du tableau ci-dessus',
              enonce: 'Résoudre dans $\\mathbb{R}$ : $(-2x + 4)(x + 1) > 0$.',
              etapes: [
                'Racines : $-2x + 4 = 0 \\implies x = 2$ ; $x + 1 = 0 \\implies x = -1$. Ordre croissant : $-1 < 2$.',
                'À la lecture de la dernière ligne du tableau, le produit est strictement positif uniquement entre $-1$ et $2$.',
                'Comme l’inégalité est stricte ($> 0$), on exclut les racines $-1$ et $2$ (crochets ouverts).'
              ],
              conclusion: '$S = ]-1 \\,;\\, 2[$.'
            }
          },
          {
            numero: '3.3',
            titre: 'Inéquations se ramenant à un produit après factorisation',
            contenu: [
              'Si l’inéquation est de la forme $x^2 - 9 \\le 0$ ou $(2x - 1)^2 - (x + 2)^2 \\ge 0$, on factorise d’abord (comme pour une équation-produit) pour obtenir un produit de facteurs affines, puis on dresse le tableau de signes.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : résoudre $x^2 - 9 \\le 0$',
              enonce: 'Résoudre dans $\\mathbb{R}$ l’inéquation $x^2 - 9 \\le 0$.',
              etapes: [
                'On factorise : $x^2 - 9 = (x - 3)(x + 3) \\le 0$.',
                'Les racines sont $-3$ et $3$. Les deux facteurs ont un coefficient directeur positif ($+1$), donc le produit est négatif ou nul entre les racines.'
              ],
              conclusion: '$S = [-3 \\,;\\, 3]$.'
            },
            erreursFrequentes: [
              '1) Placer les deux racines dans le mauvais ordre dans le tableau de signes.',
              '2) Confondre crochets fermés ($[a ; b]$ pour $\\le, \\ge$) et crochets ouverts ($]a ; b[$ pour $<, >$).'
            ]
          }
        ]
      },
      {
        id: 'sec-4',
        title: '4. Mise en équation et résolution de problèmes (BFEM)',
        paragraphs: [
          'La mise en équation ou en inéquation permet de résoudre des problèmes concrets d’âges, de géométrie ou de budget en FCFA.'
        ],
        subsections: [
          {
            numero: '4.1',
            titre: 'Méthode rigoureuse en 4 étapes et application concrète',
            contenu: [
              'Une rédaction complète au BFEM doit toujours comporter quatre étapes distinctes : choix de l’inconnue, traduction en équation/inéquation, résolution algébrique, puis vérification et phrase-réponse avec unité.'
            ],
            methode: [
              'Choisir et nommer clairement l’inconnue $x$ (avec son unité).',
              'Traduire les phrases de l’énoncé en une équation ou une inéquation.',
              'Résoudre proprement l’équation ou l’inéquation.',
              'Vérifier la vraisemblance du résultat (entier positif si on compte des objets) et rédiger une phrase-réponse.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : budget de fournitures à Kaolack (FCFA)',
              enonce: 'Moussa dispose de $5\\,000\\text{ FCFA}$ pour acheter un livre à $2\\,600\\text{ FCFA}$ et $x$ cahiers à $350\\text{ FCFA}$ pièce. Quel nombre maximal de cahiers peut-il acheter ?',
              etapes: [
                'Choix de l’inconnue : soit $x \\in \\mathbb{N}$ le nombre de cahiers achetés.',
                'Mise en inéquation : $2\\,600 + 350x \\le 5\\,000$.',
                'Résolution : $350x \\le 2\\,400 \\implies x \\le \\frac{2\\,400}{350} = \\frac{48}{7} \\approx 6,85$.',
                'Interprétation : le plus grand entier inférieur ou égal à $6,85$ est $6$. Vérification : $2\\,600 + 6 \\times 350 = 4\\,700\\text{ FCFA} \\le 5\\,000\\text{ FCFA}$.'
              ],
              conclusion: 'Moussa peut acheter au maximum $6$ cahiers (et il lui restera $300\\text{ FCFA}$).'
            }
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
      { id: 'q12', question: 'Dans $(x - 5)(x + 2) > 0$, quels crochets utilise-t-on aux racines ?', options: ['Crochets fermés', 'Crochets ouverts (racines exclues)', 'Aucun crochet', 'Seulement $-2$ inclus'], correctIndex: 1, explanation: 'L’inégalité est stricte ($> 0$), donc les valeurs qui annulent le produit sont exclues.' },
      { id: 'q13', question: 'À quoi équivaut $|A| = |B|$ ?', options: ['$A = B$ seulement', '$A = B$ ou $A = -B$', '$A + B = 0$ seulement', '$A = 0$ et $B = 0$'], correctIndex: 1, explanation: 'Deux réels ont la même valeur absolue s’ils sont égaux ou opposés.' },
      { id: 'q14', question: 'Résoudre $x^2 - 9 \\le 0$ :', options: ['$[-3 ; 3]$', '$[0 ; 9]$', '$]-\\infty ; 3]$', '$[-9 ; 9]$'], correctIndex: 0, explanation: '$(x - 3)(x + 3) \\le 0 \\implies x \\in [-3 ; 3]$.' },
      { id: 'q15', question: 'Peut-on déduire de $(x - 1)(x + 2) = 4$ que $x - 1 = 4$ ou $x + 2 = 4$ ?', options: ['Oui', 'Non, la règle du produit nul ne vaut que pour $= 0$', 'Oui si $x > 0$', 'Seulement pour $x$ entier'], correctIndex: 1, explanation: 'La règle du produit nul ne s’applique jamais avec un second membre différent de $0$.' }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Équations et inéquations avec valeur absolue',
        statement: 'Résoudre dans $\\mathbb{R}$ :\n1) $|2x - 1| = 5$\n2) $|3x + 4| = -2$\n3) $|x - 3| \\le 4$',
        solution: '1) $2x - 1 = 5 \\implies x = 3$, ou $2x - 1 = -5 \\implies x = -2$. Donc $S = \\{-2 ; 3\\}$.\n2) $-2 < 0$, or une valeur absolue est toujours positive ou nulle : $S = \\varnothing$.\n3) $-4 \\le x - 3 \\le 4 \\implies -1 \\le x \\le 7$. Donc $S = [-1 ; 7]$.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Factoriser par $A^2 - B^2$ puis résoudre (type BFEM)',
        statement: 'Résoudre dans $\\mathbb{R}$ l’équation :\n\\[(2x + 1)^2 - (x - 3)^2 = 0\\]',
        solution: 'On factorise à l’aide de $A^2 - B^2 = (A - B)(A + B)$ :\n\\[\\big((2x + 1) - (x - 3)\\big)\\big((2x + 1) + (x - 3)\\big) = 0\\]\n\\[(x + 4)(3x - 2) = 0\\]\\nPar le produit nul : $x + 4 = 0 \\implies x = -4$, ou $3x - 2 = 0 \\implies x = \\frac{2}{3}$.\\nDonc $S = \\left\\{-4 \\,;\\, \\frac{2}{3}\\right\\}$.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Factoriser par facteur commun',
        statement: 'Résoudre dans $\\mathbb{R}$ :\n\\[(3x - 2)(x + 5) - (3x - 2)(2x - 1) = 0\\]',
        solution: 'On factorise par $(3x - 2)$ :\n\\[(3x - 2)\\big[(x + 5) - (2x - 1)\\big] = 0\\]\n\\[(3x - 2)(-x + 6) = 0\\]\\nProduit nul : $3x - 2 = 0 \\implies x = \\frac{2}{3}$, ou $-x + 6 = 0 \\implies x = 6$.\\nDonc $S = \\left\\{\\frac{2}{3} \\,;\\, 6\\right\\}$.'
      },
      {
        id: 'ex4',
        title: 'Exercice 4 : Inéquation-produit par tableau de signes',
        statement: 'Résoudre dans $\\mathbb{R}$ les deux inéquations :\n1) $(x - 2)(x + 3) \\le 0$\n2) $(-2x + 4)(x + 1) > 0$',
        solution: '1) Racines $-3$ et $2$. $x - 2$ et $x + 3$ ont des coefficients directeurs positifs, donc le produit est négatif ou nul entre $-3$ et $2$ : $S_1 = [-3 ; 2]$.\n2) Racines $-1$ et $2$. $-2x + 4$ est positif avant $2$ et négatif après $2$ ; $x + 1$ est négatif avant $-1$ et positif après $-1$. Le produit est strictement positif entre $-1$ et $2$ : $S_2 = ]-1 ; 2[$.'
      },
      {
        id: 'ex5',
        title: 'Exercice 5 : Problème concret — Budget de fournitures à Kaolack',
        statement: 'Moussa dispose de $5\\,000\\text{ FCFA}$ pour acheter un livre de maths à $2\\,600\\text{ FCFA}$ et $x$ cahiers à $350\\text{ FCFA}$ l’unité.\n1) Traduire la contrainte de budget par une inéquation.\n2) Quel nombre maximal de cahiers peut-il acheter ?',
        solution: '1) $2\\,600 + 350x \\le 5\\,000$.\n2) $350x \\le 2\\,400 \\implies x \\le \\frac{48}{7} \\approx 6,85$.\\nMoussa peut acheter au maximum $6$ cahiers (dépense : $4\\,700\\text{ FCFA}$, reste $300\\text{ FCFA}$).'
      },
      {
        id: 'ex6',
        title: 'Exercice 6 : Sujet complet type BFEM — Expression algébrique $E(x)$',
        statement: 'On considère l’expression $E(x) = (2x - 3)^2 - (x + 1)^2$.\n1) Développer et réduire $E(x)$.\n2) Factoriser $E(x)$.\n3) Résoudre l’équation $E(x) = 0$ puis l’inéquation $E(x) \\le 0$.',
        solution: '1) $E(x) = (4x^2 - 12x + 9) - (x^2 + 2x + 1) = 3x^2 - 14x + 8$.\n2) $E(x) = [(2x - 3) - (x + 1)][(2x - 3) + (x + 1)] = (x - 4)(3x - 2)$.\n3) Équation $E(x) = 0$ : $x - 4 = 0 \\implies x = 4$ ou $3x - 2 = 0 \\implies x = \\frac{2}{3}$, donc $S = \\left\\{\\frac{2}{3} ; 4\\right\\}$.\\nInéquation $(x - 4)(3x - 2) \\le 0$ : racines $\\frac{2}{3} < 4$, deux coefficients directeurs positifs, donc produit négatif ou nul entre les racines : $S’ = \\left[\\frac{2}{3} \\,;\\, 4\\right]$.'
      }
    ],
    memo: [
      '$|X| = c$ ($c > 0$) $\\iff X = c$ ou $X = -c$ ; $|A| = |B| \\iff A = B$ ou $A = -B$.',
      '$|X| \\le c \\iff -c \\le X \\le c$ ; $|X| \\ge c \\iff X \\le -c$ ou $X \\ge c$ (pour $c \\ge 0$).',
      'Produit nul : $A \\times B = 0 \\iff A = 0$ ou $B = 0$ (toujours factoriser avant, jamais développer !).',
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
