import { MATHS_3EME_PART1_SCHEMAS } from './maths3emeSchemas.js';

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
      'Carrés parfaits de $1^2$ à $15^2$ (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225).',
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
      },
      {
        id: 'ex7',
        title: 'Exercice 7 : Les tables d\'un menuisier de Kaolack',
        statement: 'Un menuisier de Kaolack fabrique deux tables carrées dont les plateaux ont pour aires $18\\text{ dm}^2$ et $50\\text{ dm}^2$.\n1) Calculer le côté de chaque plateau, sous la forme $a\\sqrt{2}$.\n2) Il borde les quatre côtés des deux plateaux avec une baguette de bois. Montrer que la longueur totale de baguette est $32\\sqrt{2}\\text{ dm}$.\n3) Avec $\\sqrt{2} \\approx 1{,}41$, donner une valeur approchée de cette longueur au dixième près, puis le coût de la baguette vendue $120\\text{ FCFA}$ le décimètre (arrondi à la centaine de FCFA).',
        solution: '1) Le côté $c_1$ du premier plateau vérifie $c_1^2 = 18$ avec $c_1 > 0$ : $c_1 = \\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}\\text{ dm}$. De même $c_2 = \\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}\\text{ dm}$.\n2) Longueur totale $= 4c_1 + 4c_2 = 4 \\times 3\\sqrt{2} + 4 \\times 5\\sqrt{2} = 12\\sqrt{2} + 20\\sqrt{2} = 32\\sqrt{2}\\text{ dm}$.\n3) $32\\sqrt{2} \\approx 32 \\times 1{,}41 = 45{,}12$, soit environ $45{,}1\\text{ dm}$. Coût : $45{,}12 \\times 120 = 5\\,414{,}4$, soit environ $5\\,400\\text{ FCFA}$.'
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
      { term: 'Carré parfait', def: 'Entier égal au carré d’un autre entier (1, 4, 9, 16, 25, 36, 49, 64, 81, 100…).' },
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
      },
      {
        id: 'ex7',
        title: 'Exercice 7 : Facture d\'électricité et choix de formule',
        statement: 'Une famille de Dakar paie son électricité selon la formule A : une prime fixe de $1\\,500\\text{ FCFA}$ plus $100\\text{ FCFA}$ par kWh consommé. On note $f(x)$ le montant de la facture, en FCFA, pour $x$ kWh. La formule B (sans prime fixe importante) est $g(x) = 120x + 500$.\n1) Exprimer $f(x)$ en fonction de $x$. Quel est le sens de variation de $f$ ?\n2) Calculer $f(40)$. Quelle consommation correspond à une facture de $6\\,500\\text{ FCFA}$ avec la formule A ?\n3) Résoudre $f(x) = g(x)$. Pour quelle consommation la formule A est-elle la moins chère ?',
        solution: '1) $f(x) = 100x + 1\\,500$. Le coefficient $100$ est positif donc $f$ est croissante.\n2) $f(40) = 100 \\times 40 + 1\\,500 = 5\\,500\\text{ FCFA}$. $f(x) = 6\\,500 \\iff 100x = 5\\,000 \\iff x = 50$ : la famille a consommé $50\\text{ kWh}$.\n3) $100x + 1\\,500 = 120x + 500 \\iff 1\\,000 = 20x \\iff x = 50$. Pour $x > 50$ : $f(x) < g(x) \\iff 1\\,000 < 20x$, donc la formule A est la moins chère au-delà de $50\\text{ kWh}$ ; en dessous, la formule B est moins chère (par exemple pour $40\\text{ kWh}$ : $f(40) = 5\\,500$ et $g(40) = 5\\,300$).'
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
      },
      {
        id: 'ex7',
        title: 'Exercice 7 : Un groupement de femmes de Kolda vend du miel',
        statement: 'Un groupement de femmes de Kolda vend $x$ pots de miel à $3\\,500\\text{ FCFA}$ le pot. Il paie $24\\,500\\text{ FCFA}$ de frais fixes (location de l\'emplacement au marché) et $1\\,500\\text{ FCFA}$ d\'achat de matières par pot vendu.\n1) Montrer que le bénéfice, en FCFA, est $B(x) = 2\\,000x - 24\\,500$.\n2) Résoudre dans $\\mathbb{R}$ l\'inéquation $B(x) > 0$. Combien de pots faut-il vendre au minimum pour réaliser un bénéfice ?\n3) Combien de pots faut-il vendre pour un bénéfice de $35\\,500\\text{ FCFA}$ ?',
        solution: '1) Recette $= 3\\,500x$ ; dépenses $= 24\\,500 + 1\\,500x$. Donc $B(x) = 3\\,500x - (24\\,500 + 1\\,500x) = 2\\,000x - 24\\,500$.\n2) $B(x) > 0 \\iff 2\\,000x > 24\\,500 \\iff x > 12{,}25$. Comme $x$ est un entier, il faut vendre au moins $13$ pots.\n3) $B(x) = 35\\,500 \\iff 2\\,000x = 60\\,000 \\iff x = 30$ : il faut vendre $30$ pots.'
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
    description:
      'Équation $ax + by + c = 0$ et sa droite représentative, résolution algébrique d’un système par substitution et par combinaison linéaire, interprétation graphique (droites sécantes, parallèles, confondues) et problèmes BFEM.',
    duration: '8 h',
    tags: ['Système d’équations', 'Substitution', 'Combinaison', 'Droites', 'BFEM'],
    objectives: [
      'Vérifier si un couple $(x ; y)$ est solution d’une équation $ax + by + c = 0$ et représenter l’ensemble de ses solutions par une droite.',
      'Résoudre un système de deux équations à deux inconnues par substitution et par combinaison linéaire.',
      'Résoudre graphiquement un système et interpréter le nombre de solutions (droites sécantes, parallèles ou confondues).',
      'Mettre un problème concret à deux inconnues en système et rédiger la réponse avec unités.'
    ],
    prerequisites: [
      'Résolution d’équations du 1er degré à une inconnue.',
      'Applications affines et tracé d’une droite dans un repère $(O, I, J)$.'
    ],
    diagnosticQuiz: [
      {
        id: 'dq1',
        question: 'Le couple $(2 ; 3)$ vérifie-t-il l’équation $2x + y = 7$ ?',
        options: ['Oui, car $2(2) + 3 = 7$', 'Non, car $2(2) + 3 = 5$', 'Seulement pour $x$', 'Non'],
        correctIndex: 0,
        explanation: 'On remplace $x$ par $2$ et $y$ par $3$ : $2 \\times 2 + 3 = 4 + 3 = 7$.'
      },
      {
        id: 'dq2',
        question: 'Si $x + 2y = 10$, comment exprimer $x$ en fonction de $y$ ?',
        options: ['$x = 10 + 2y$', '$x = 10 - 2y$', '$x = 5 - y$', '$x = 2y - 10$'],
        correctIndex: 1,
        explanation: 'On soustrait $2y$ aux deux membres : $x = 10 - 2y$.'
      },
      {
        id: 'dq3',
        question: 'Si on multiplie toute l’équation $3x - y = 5$ par $2$, on obtient :',
        options: ['$6x - y = 10$', '$6x - 2y = 5$', '$6x - 2y = 10$', '$3x - 2y = 10$'],
        correctIndex: 2,
        explanation: 'Il faut multiplier CHAQUE terme des deux membres par $2$ : $6x - 2y = 10$.'
      }
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Équation du 1er degré à deux inconnues',
        paragraphs: [
          'Une seule équation à deux inconnues $x$ et $y$ possède une infinité de couples solutions : il faut connaître une seconde condition pour fixer un couple unique.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Définition et couples solutions',
            contenu: [
              'Une équation du premier degré à deux inconnues $x$ et $y$ est une équation de la forme $ax + by + c = 0$ (ou $ax + by = d$), où $a, b, c$ sont des réels donnés avec $(a, b) \\neq (0, 0)$.',
              'Un couple ordonné $(x_0 ; y_0)$ est solution de cette équation si l’égalité $a x_0 + b y_0 + c = 0$ est vraie. Attention : l’ordre compte ! En général, si $(2 ; 3)$ est solution, $(3 ; 2)$ ne l’est pas.'
            ],
            formules: ['ax + by + c = 0 \\qquad \\text{avec } (a,\\, b) \\neq (0,\\, 0)']
          },
          {
            numero: '1.2',
            titre: 'Représentation graphique par une droite',
            contenu: [
              'Dans un repère du plan, l’ensemble des points $M(x ; y)$ dont les coordonnées vérifient $ax + by + c = 0$ est une droite $(D)$.',
              'Si $b \\neq 0$, on peut isoler $y$ pour écrire l’équation réduite $y = mx + p$ et choisir deux valeurs simples de $x$ pour tracer $(D)$.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : trouver deux points d’une droite',
              enonce: 'Déterminer deux couples solutions de $2x + y - 4 = 0$ afin de tracer sa droite $(D)$.',
              etapes: [
                'On isole $y$ : $y = -2x + 4$.',
                'Pour $x = 0$ : $y = 4$, d’où le point $A(0 ; 4)$.',
                'Pour $x = 2$ : $y = -2(2) + 4 = 0$, d’où le point $B(2 ; 0)$.'
              ],
              conclusion: 'La droite $(D)$ passe par $A(0 ; 4)$ et $B(2 ; 0)$.'
            }
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Résoudre un système par substitution',
        paragraphs: [
          'Un système de deux équations à deux inconnues s’écrit entre accolades : on cherche tous les couples $(x ; y)$ qui vérifient SIMULTANÉMENT les deux équations.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Principe de la méthode par substitution',
            contenu: [
              'La méthode par substitution est idéale dès qu’une inconnue a pour coefficient $1$ ou $-1$ dans l’une des deux équations (aucune fraction n’apparaît !).'
            ],
            methode: [
              'Exprimer l’inconnue de coefficient $1$ ou $-1$ en fonction de l’autre dans la première équation.',
              'Remplacer (substituer) cette expression entre parenthèses dans la seconde équation : on obtient une équation à une seule inconnue.',
              'Résoudre cette équation, puis reporter la valeur trouvée dans l’expression isolée à l’étape 1.',
              'Vérifier le couple $(x ; y)$ dans les deux équations initiales et conclure : $S = \\{(x ; y)\\}$.'
            ]
          },
          {
            numero: '2.2',
            titre: 'Application complète par substitution',
            contenu: [
              'Appliquons rigoureusement les quatre étapes sur un système type BFEM.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : substitution',
              enonce: 'Résoudre dans $\\mathbb{R}^2$ le système : $\\begin{cases} 2x - y = 1 \\quad (E_1) \\\\ 3x + 2y = 12 \\quad (E_2) \\end{cases}$.',
              etapes: [
                'De $(E_1)$, on isole $y$ (coefficient $-1$) : $y = 2x - 1$.',
                'On remplace $y$ par $(2x - 1)$ dans $(E_2)$ : $3x + 2(2x - 1) = 12 \\implies 3x + 4x - 2 = 12 \\implies 7x = 14 \\implies x = 2$.',
                'On calcule $y$ : $y = 2(2) - 1 = 3$.',
                'Vérification : $2(2) - 3 = 1$ (vrai) et $3(2) + 2(3) = 6 + 6 = 12$ (vrai).'
              ],
              conclusion: '$S = \\{(2 ; 3)\\}$.'
            }
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Méthode par combinaison linéaire et résolution graphique',
        paragraphs: [
          'Lorsque aucun coefficient ne vaut $1$ ou $-1$, la combinaison linéaire évite les calculs de fractions et reste très rapide.'
        ],
        subsections: [
          {
            numero: '3.1',
            titre: 'La méthode par combinaison linéaire (addition)',
            contenu: [
              'Elle consiste à multiplier chaque équation par un nombre non nul bien choisi afin que les coefficients d’une même inconnue deviennent opposés, puis à additionner les deux équations membre à membre pour faire disparaître cette inconnue.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : éliminer $y$ par combinaison',
              enonce: 'Résoudre dans $\\mathbb{R}^2$ : $\\begin{cases} 2x + 3y = 13 \\quad (E_1) \\\\ 5x - 2y = 4 \\quad (E_2) \\end{cases}$.',
              etapes: [
                'Pour éliminer $y$, on multiplie $(E_1)$ par $2$ et $(E_2)$ par $3$ : $\\begin{cases} 4x + 6y = 26 \\\\ 15x - 6y = 12 \\end{cases}$.',
                'On additionne membre à membre : $(4x + 15x) + (6y - 6y) = 26 + 12 \\implies 19x = 38 \\implies x = 2$.',
                'On remplace $x = 2$ dans $(E_1)$ : $2(2) + 3y = 13 \\implies 3y = 9 \\implies y = 3$.',
                'Vérification dans $(E_2)$ : $5(2) - 2(3) = 10 - 6 = 4$ (exact !).'
              ],
              conclusion: '$S = \\{(2 ; 3)\\}$.'
            },
            erreursFrequentes: [
              '1) Oublier de multiplier le second membre (après le signe $=$) lorsqu’on multiplie une équation.',
              '2) Inverser l’ordre du couple solution : toujours écrire $(x ; y)$ dans cet ordre.'
            ]
          },
          {
            numero: '3.2',
            titre: 'Interprétation graphique et nombre de solutions',
            contenu: [
              'Résoudre graphiquement un système revient à tracer les deux droites $(D_1)$ et $(D_2)$ associées aux deux équations et à chercher leurs points communs.'
            ],
            tableau: {
              headers: ['Position des droites $(D_1)$ et $(D_2)$', 'Condition sur les pentes', 'Nombre de solutions du système'],
              rows: [
                ['Droites sécantes en un point $I(x_0 ; y_0)$', '$m_1 \\neq m_2$', '1 couple solution unique : $S = \\{(x_0 ; y_0)\\}$'],
                ['Droites strictement parallèles', '$m_1 = m_2$ et $p_1 \\neq p_2$', 'Aucune solution : $S = \\varnothing$'],
                ['Droites confondues', '$m_1 = m_2$ et $p_1 = p_2$', 'Infinité de solutions (tous les points de la droite)']
              ]
            },
            methode: [
              'Mettre chaque équation sous forme réduite $y = m_1 x + p_1$ et $y = m_2 x + p_2$ (ou repérer les vecteurs directeurs).',
              'Comparer $m_1$ et $m_2$ : si $m_1 \\neq m_2$, les droites sont sécantes et le système admet une unique solution.',
              'Choisir deux points simples pour tracer $(D_1)$ et deux points simples pour tracer $(D_2)$ dans un repère orthonormé $(O, I, J)$.',
              'Lire les coordonnées $(x_0 ; y_0)$ du point d’intersection $I$ et vérifier impérativement par le calcul dans les deux équations.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : reconnaître un système sans solution ou à infinité de solutions',
              enonce: 'Étudier graphiquement et algébriquement le système $\\begin{cases} 2x - y = 3 \\quad (E_1) \\\\ 4x - 2y = 10 \\quad (E_2) \\end{cases}$.',
              etapes: [
                'On écrit chaque équation sous forme réduite : $(E_1) \\iff y = 2x - 3$ et $(E_2) \\iff 2y = 4x - 10 \\iff y = 2x - 5$.',
                'Les deux droites ont le même coefficient directeur $m_1 = m_2 = 2$, mais des ordonnées à l’origine différentes ($-3 \\neq -5$).',
                'Algébriquement, $2(E_1) - (E_2)$ donne $0x + 0y = 6 - 10 = -4$, soit $0 = -4$ (impossible).'
              ],
              conclusion: 'Les deux droites sont strictement parallèles : le système n’admet aucune solution ($S = \\varnothing$).'
            }
          },
          {
            numero: '3.3',
            titre: 'Critère du déterminant et choix rapide de la méthode au BFEM',
            contenu: [
              'Pour un système $\\begin{cases} ax + by = c \\\\ a\'x + b\'y = c\' \\end{cases}$, le nombre $D = ab\' - a\'b$ s’appelle le déterminant du système. Si $D \\neq 0$, le système admet un couple solution unique ; si $D = 0$, les droites sont parallèles (strictement parallèles ou confondues).',
              'Pour gagner du temps le jour du BFEM : utilisez la **substitution** dès qu’une inconnue a pour coefficient $1$ ou $-1$ ; utilisez la **combinaison linéaire** dès que tous les coefficients sont différents de $\\pm 1$ ou que deux coefficients sont déjà opposés ou égaux ; utilisez la **méthode graphique** uniquement si l’énoncé demande explicitement de tracer les droites ou de lire un point d’intersection.'
            ],
            formules: ['D = ab\' - a\'b \\neq 0 \\iff \\text{solution unique } (x_0 ; y_0)']
          }
        ]
      },
      {
        id: 'sec-4',
        title: '4. Mise en système de problèmes (type BFEM Sénégal)',
        paragraphs: [
          'Au BFEM, l’exercice sur les systèmes est très souvent accompagné d’un problème concret d’achats au marché, de billets ou de géométrie.'
        ],
        subsections: [
          {
            numero: '4.1',
            titre: 'Problème complet au marché Sandaga (Dakar)',
            contenu: [
              'Il faut toujours nommer clairement les deux inconnues $x$ et $y$ (avec leurs unités), écrire le système, le résoudre, puis répondre par une phrase en vérifiant la cohérence.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : mangues et bananes au marché Sandaga',
              enonce: 'Au marché Sandaga, Fatou achète $3\\text{ kg}$ de mangues et $2\\text{ kg}$ de bananes pour $3\\,400\\text{ FCFA}$. Moussa achète au même prix $2\\text{ kg}$ de mangues et $5\\text{ kg}$ de bananes pour $4\\,100\\text{ FCFA}$. Trouver le prix d’un kilogramme de chaque fruit.',
              etapes: [
                'Soient $x$ le prix d’$1\\text{ kg}$ de mangues et $y$ le prix d’$1\\text{ kg}$ de bananes (en FCFA).',
                'Système : $\\begin{cases} 3x + 2y = 3\\,400 \\quad (E_1) \\\\ 2x + 5y = 4\\,100 \\quad (E_2) \\end{cases}$.',
                'On élimine $x$ : $2(E_1) - 3(E_2)$ donne $(6x + 4y) - (6x + 15y) = 6\\,800 - 12\\,300 \\implies -11y = -5\\,500 \\implies y = 500$.',
                'On remplace dans $(E_1)$ : $3x + 2(500) = 3\\,400 \\implies 3x = 2\\,400 \\implies x = 800$.'
              ],
              conclusion: 'Le kilogramme de mangues coûte $800\\text{ FCFA}$ et celui de bananes coûte $500\\text{ FCFA}$.'
            }
          },
          {
            numero: '4.2',
            titre: 'Problèmes d’âges, de géométrie et de périmètres',
            contenu: [
              'Au BFEM, un système sert aussi à déterminer les dimensions d’un terrain rectangulaire (périmètre $2(L + l)$ et différence $L - l$) ou les âges de deux personnes à deux dates différentes. La règle d’or reste identique : traduire chaque phrase de l’énoncé en une équation, vérifier la cohérence des unités (mètres, FCFA, années) et contrôler que les valeurs trouvées sont positives.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : dimensions d’un champ rectangulaire à Thiès',
              enonce: 'Un champ rectangulaire a un périmètre de $140\\text{ m}$. Sa longueur dépasse sa largeur de $10\\text{ m}$. Calculer sa longueur $L$, sa largeur $l$ et son aire.',
              etapes: [
                'Le demi-périmètre vaut $\\frac{140}{2} = 70\\text{ m}$, d’où la première équation : $L + l = 70$.',
                'La longueur dépasse la largeur de $10\\text{ m}$, d’où la seconde équation : $L - l = 10$.',
                'Par addition des deux équations : $2L = 80 \\implies L = 40\\text{ m}$, puis $l = 70 - 40 = 30\\text{ m}$.',
                'Aire du champ : $\\mathcal{A} = L \\times l = 40 \\times 30 = 1\\,200\\text{ m}^2$.'
              ],
              conclusion: 'Le champ mesure $40\\text{ m}$ de long sur $30\\text{ m}$ de large, pour une aire de $1\\,200\\text{ m}^2$.'
            }
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Résoudre $\\begin{cases} x + y = 10 \\\\ x - y = 4 \\end{cases}$ :', options: ['$(7 ; 3)$', '$(6 ; 4)$', '$(3 ; 7)$', '$(8 ; 2)$'], correctIndex: 0, explanation: 'Par addition : $2x = 14 \\implies x = 7$, donc $y = 3$.' },
      { id: 'q2', question: 'Le couple $(2 ; -1)$ est-il solution de $3x + 2y = 4$ ?', options: ['Oui', 'Non', 'Seulement pour $x$', 'Impossible à savoir'], correctIndex: 0, explanation: '$3(2) + 2(-1) = 6 - 2 = 4$ : oui.' },
      { id: 'q3', question: 'Graphiquement, deux droites strictement parallèles correspondent à un système ayant :', options: ['Une solution unique', 'Aucune solution ($S = \\varnothing$)', 'Une infinité de solutions', 'Deux solutions'], correctIndex: 1, explanation: 'Pas de point d’intersection $\\implies$ aucune solution.' },
      { id: 'q4', question: '$2$ cahiers et $1$ stylo coûtent $900\\text{ FCFA}$ ; $1$ cahier et $1$ stylo coûtent $550\\text{ FCFA}$. Prix d’un cahier ?', options: ['$350\\text{ FCFA}$', '$200\\text{ FCFA}$', '$450\\text{ FCFA}$', '$300\\text{ FCFA}$'], correctIndex: 0, explanation: 'Par soustraction : $1$ cahier $= 900 - 550 = 350\\text{ FCFA}$.' },
      { id: 'q5', question: 'Si $2x + y = 9$ et $x = 3$, que vaut $y$ ?', options: ['$6$', '$3$', '$-3$', '$15$'], correctIndex: 1, explanation: '$6 + y = 9 \\implies y = 3$.' },
      { id: 'q6', question: 'Pour éliminer $y$ dans $\\begin{cases} 3x + 2y = 8 \\\\ x - y = 1 \\end{cases}$, par quoi multiplie-t-on la 2e équation ?', options: ['Par $2$', 'Par $3$', 'Par $-1$', 'Par $8$'], correctIndex: 0, explanation: 'En multipliant par $2$, on obtient $-2y$, opposé de $+2y$.' },
      { id: 'q7', question: 'Le couple $(1 ; 4)$ est solution de $\\begin{cases} x + y = 5 \\\\ 2x - y = -2 \\end{cases}$ ?', options: ['Oui', 'Non', 'Seulement de la 1re', 'Seulement de la 2e'], correctIndex: 0, explanation: '$1 + 4 = 5$ et $2(1) - 4 = -2$ : les deux équations sont vérifiées.' },
      { id: 'q8', question: 'Si deux équations d’un système représentent la même droite, le système admet :', options: ['$0$ solution', '$1$ solution', 'Une infinité de solutions', '$2$ solutions'], correctIndex: 2, explanation: 'Tous les points de la droite sont solutions.' },
      { id: 'q9', question: 'Quelle méthode est la plus rapide pour $\\begin{cases} y = 3x - 2 \\\\ 2x + y = 8 \\end{cases}$ ?', options: ['Substitution', 'Tableau de signes', 'Théorème de Thalès', 'Moyenne pondérée'], correctIndex: 0, explanation: '$y$ est déjà isolé : on substitue directement dans la 2e équation.' },
      { id: 'q10', question: 'Dans $\\begin{cases} y = 3x - 2 \\\\ 2x + y = 8 \\end{cases}$, que vaut $x$ ?', options: ['$1$', '$2$', '$3$', '$4$'], correctIndex: 1, explanation: '$2x + (3x - 2) = 8 \\implies 5x = 10 \\implies x = 2$.' },
      { id: 'q11', question: 'Résoudre $\\begin{cases} 2x + y = 5 \\\\ 2x + y = 9 \\end{cases}$ :', options: ['$S = \\{(2 ; 1)\\}$', '$S = \\varnothing$', 'Infinité de solutions', '$S = \\{(0 ; 5)\\}$'], correctIndex: 1, explanation: '$2x + y$ ne peut pas valoir simultanément $5$ et $9$ (droites strictement parallèles).' },
      { id: 'q12', question: 'Si $p + m = 20$ et $2p + 4m = 56$, combien vaut $m$ ?', options: ['$12$', '$8$', '$10$', '$6$'], correctIndex: 1, explanation: 'On divise la 2e par $2$ : $p + 2m = 28$. Par soustraction, $m = 28 - 20 = 8$.' },
      { id: 'q13', question: 'Quelle est l’équation réduite associée à $4x + 2y = 6$ ?', options: ['$y = 2x + 3$', '$y = -2x + 3$', '$y = -4x + 6$', '$y = 2x - 3$'], correctIndex: 1, explanation: '$2y = -4x + 6 \\implies y = -2x + 3$.' },
      { id: 'q14', question: 'Le point d’intersection des droites $y = x + 1$ et $y = -x + 5$ a pour coordonnées :', options: ['$(2 ; 3)$', '$(3 ; 2)$', '$(1 ; 4)$', '$(4 ; 1)$'], correctIndex: 0, explanation: '$x + 1 = -x + 5 \\implies 2x = 4 \\implies x = 2$, puis $y = 3$.' },
      { id: 'q15', question: 'Une équation $ax + by = c$ (avec $a, b$ non tous nuls) possède :', options: ['Une seule solution', 'Deux solutions', 'Une infinité de couples solutions', 'Aucune solution'], correctIndex: 2, explanation: 'Tous les points de la droite associée sont des couples solutions.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Résolution par substitution', statement: 'Résoudre dans $\\mathbb{R}^2$ : $\\begin{cases} y = 2x - 1 \\\\ 3x + y = 14 \\end{cases}$.', solution: 'On remplace $y$ dans la 2e équation :\n\\[3x + (2x - 1) = 14 \\implies 5x = 15 \\implies x = 3\\]\\nPuis $y = 2(3) - 1 = 5$. Vérification : $3(3) + 5 = 14$. Donc $S = \\{(3 ; 5)\\}$.' },
      { id: 'ex2', title: 'Exercice 2 : Résolution par combinaison linéaire', statement: 'Résoudre dans $\\mathbb{R}^2$ : $\\begin{cases} 2x + 3y = 13 \\\\ 4x - 3y = 5 \\end{cases}$.', solution: 'En additionnant les deux équations, $+3y$ et $-3y$ s’annulent :\n\\[6x = 18 \\implies x = 3\\]\\nDans la 1re équation : $2(3) + 3y = 13 \\implies 3y = 7 \\implies y = \\frac{7}{3}$. Donc $S = \\left\\{\\left(3 ; \\frac{7}{3}\\right)\\right\\}$.' },
      { id: 'ex3', title: 'Exercice 3 : Combinaison avec double multiplication', statement: 'Résoudre dans $\\mathbb{R}^2$ : $\\begin{cases} 3x + 4y = 18 \\\\ 2x - 3y = -5 \\end{cases}$.', solution: 'On multiplie la 1re par $3$ et la 2e par $4$ :\n\\[\\begin{cases} 9x + 12y = 54 \\\\ 8x - 12y = -20 \\end{cases}\\]En additionnant : $17x = 34 \\implies x = 2$. Puis $3(2) + 4y = 18 \\implies 4y = 12 \\implies y = 3$. $S = \\{(2 ; 3)\\}$.' },
      { id: 'ex4', title: 'Exercice 4 : Résolution graphique', statement: 'Résoudre graphiquement et vérifier par le calcul : $\\begin{cases} x + y = 6 \\\\ y = 2x \\end{cases}$.', solution: 'Droite $(D_1) : y = -x + 6$ passe par $(0 ; 6)$ et $(6 ; 0)$. Droite $(D_2) : y = 2x$ passe par $(0 ; 0)$ et $(2 ; 4)$.\\nPoint commun : $(2 ; 4)$. Vérification : $2 + 4 = 6$ et $4 = 2(2)$. $S = \\{(2 ; 4)\\}$.' },
      { id: 'ex5', title: 'Exercice 5 : Problème classique — Têtes et pattes', statement: 'Dans une cour à Louga, on compte $20$ animaux (poules et moutons) et $56$ pattes au total. Combien y a-t-il de poules et de moutons ?', solution: 'Soient $p$ le nombre de poules et $m$ le nombre de moutons :\n\\[\\begin{cases} p + m = 20 \\\\ 2p + 4m = 56 \\end{cases} \\iff \\begin{cases} p + m = 20 \\\\ p + 2m = 28 \\end{cases}\\]Par soustraction : $m = 8$, puis $p = 20 - 8 = 12$. Il y a $12$ poules et $8$ moutons.' },
      { id: 'ex6', title: 'Exercice 6 : Sujet complet type BFEM — Billets en FCFA', statement: 'Aliou règle une facture de $29\\,000\\text{ FCFA}$ avec exactement $10$ billets, composés uniquement de billets de $2\\,000\\text{ FCFA}$ et de billets de $5\\,000\\text{ FCFA}$.\n1) Mettre ce problème en système.\n2) Déterminer le nombre de billets de chaque sorte.', solution: '1) Soient $x$ le nombre de billets de $2\\,000\\text{ F}$ et $y$ le nombre de billets de $5\\,000\\text{ F}$ :\n\\[\\begin{cases} x + y = 10 \\\\ 2\\,000x + 5\\,000y = 29\\,000 \\end{cases} \\iff \\begin{cases} x + y = 10 \\\\ 2x + 5y = 29 \\end{cases}\\]2) De la 1re : $x = 10 - y$. On substitue : $2(10 - y) + 5y = 29 \\implies 20 + 3y = 29 \\implies 3y = 9 \\implies y = 3$, puis $x = 7$.\\nAliou a utilisé $7$ billets de $2\\,000\\text{ FCFA}$ et $3$ billets de $5\\,000\\text{ FCFA}$ (vérification : $14\\,000 + 15\\,000 = 29\\,000\\text{ FCFA}$).' },
      {
        id: 'ex1',
        title: 'Exercice 1 : Les achats au marché Sandaga',
        statement: 'Au marché Sandaga, à Dakar, Aminata achète $3\\text{ kg}$ d\'oignons et $2\\text{ kg}$ de pommes de terre pour $2\\,400\\text{ FCFA}$. Fatou achète $2\\text{ kg}$ d\'oignons et $5\\text{ kg}$ de pommes de terre pour $3\\,800\\text{ FCFA}$. On note $x$ le prix d\'un kilogramme d\'oignons et $y$ celui d\'un kilogramme de pommes de terre, en FCFA.\n1) Écrire le système d\'équations traduisant la situation.\n2) Résoudre ce système par combinaison linéaire.\n3) Combien paiera-t-on pour $5\\text{ kg}$ d\'oignons et $4\\text{ kg}$ de pommes de terre ?',
        solution: '1) $\\begin{cases} 3x + 2y = 2\\,400 \\\\ 2x + 5y = 3\\,800 \\end{cases}$\n2) On multiplie la première équation par $5$ et la seconde par $2$ : $\\begin{cases} 15x + 10y = 12\\,000 \\\\ 4x + 10y = 7\\,600 \\end{cases}$. En soustrayant : $11x = 4\\,400$, donc $x = 400$. Dans $3x + 2y = 2\\,400$ : $1\\,200 + 2y = 2\\,400$, donc $y = 600$. Le kilogramme d\'oignons coûte $400\\text{ FCFA}$ et celui de pommes de terre $600\\text{ FCFA}$. Vérification : $2 \\times 400 + 5 \\times 600 = 3\\,800$.\n3) $5 \\times 400 + 4 \\times 600 = 2\\,000 + 2\\,400 = 4\\,400\\text{ FCFA}$.'
      }
    ],
    memo: [
      'Substitution : isoler une inconnue de coefficient $1$ ou $-1$, puis remplacer dans l’autre équation.',
      'Combinaison linéaire : multiplier chaque équation (tous les termes !) pour obtenir des coefficients opposés puis additionner.',
      'Graphiquement : $1$ solution $\\iff$ droites sécantes ; $0$ solution $\\iff$ droites strictement parallèles ; infinité $\\iff$ confondues.',
      'Toujours vérifier le couple $(x ; y)$ dans les DEUX équations de départ.'
    ],
    lexicon: [
      { term: 'Couple solution', def: 'Paire ordonnée $(x ; y)$ vérifiant simultanément les deux équations du système.' },
      { term: 'Substitution', def: 'Méthode consistant à exprimer une inconnue en fonction de l’autre puis à la remplacer dans la seconde équation.' },
      { term: 'Combinaison linéaire', def: 'Méthode consistant à additionner des multiples des deux équations pour éliminer une inconnue.' },
      { term: 'Système impossible', def: 'Système sans aucune solution ($S = \\varnothing$), correspondant à deux droites strictement parallèles.' },
      { term: 'Système indéterminé', def: 'Système possédant une infinité de solutions (deux droites confondues).' }
    ],
    flashcards: [
      { tag: 'Méthode', front: 'Quand privilégier la méthode par substitution ?', back: 'Dès qu’une inconnue a pour coefficient $1$ ou $-1$ dans l’une des deux équations (zéro fraction).' },
      { tag: 'Piège BFEM', front: 'Quelle est l’erreur la plus fréquente en combinaison linéaire ?', back: 'Oublier de multiplier le nombre après le signe $=$ (le second membre) lorsqu’on multiplie une équation.' },
      { tag: 'Graphique', front: 'Que représente graphiquement la solution unique d’un système ?', back: 'Les coordonnées $(x ; y)$ du point d’intersection des deux droites.' },
      { tag: 'Cas particulier', front: 'Quand un système n’a-t-il aucune solution ?', back: 'Lorsque les deux droites associées sont strictement parallèles (même pente, ordonnées à l’origine différentes).' },
      { tag: 'Notation', front: 'Comment écrire correctement l’ensemble solution d’un système ?', back: 'Sous forme d’un ensemble contenant le couple ordonné : $S = \\{(x ; y)\\}$ ($x$ toujours en premier).' },
      { tag: 'Vérification', front: 'Comment être sûr à 100 % de sa solution au BFEM ?', back: 'En remplaçant $x$ et $y$ par les valeurs trouvées dans les DEUX équations de départ.' }
    ]
  }),
  buildM3Lesson({
    id: '3eme-maths-05-systemes-inequations',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 5 : Systèmes d’inéquations (2 inconnues)',
    title: 'Inéquations et système d’inéquations à deux inconnues',
    description:
      'Régionnement du plan par une droite frontière $ax + by + c = 0$, méthode du point-test, inclusion ou exclusion de la frontière, résolution graphique d’un système de contraintes par hachurage et problèmes en FCFA.',
    duration: '4 h',
    tags: ['Demi-plan', 'Régionnement', 'Point-test', 'Système d’inéquations', 'BFEM'],
    objectives: [
      'Vérifier algébriquement si un point $M(x ; y)$ est solution d’une inéquation ou d’un système d’inéquations à deux inconnues.',
      'Représenter graphiquement l’ensemble des solutions de $ax + by + c \\le 0$ (ou $<, \\ge, >$) par un demi-plan.',
      'Déterminer la région solution d’un système d’inéquations en hachurant les zones qui ne conviennent pas.',
      'Traduire un problème de contraintes de budget ou de production en système d’inéquations.'
    ],
    prerequisites: [
      'Tracer une droite d’équation $ax + by + c = 0$ dans un repère.',
      'Signes d’inégalités larges ($\\le, \\ge$) et strictes ($<, >$).'
    ],
    diagnosticQuiz: [
      {
        id: 'dq1',
        question: 'Le point $O(0 ; 0)$ vérifie-t-il l’inéquation $2x - 3y + 5 \\ge 0$ ?',
        options: ['Oui, car $5 \\ge 0$', 'Non', 'Seulement si $x = 1$', 'On ne peut pas savoir'],
        correctIndex: 0,
        explanation: 'En remplaçant $x = 0$ et $y = 0$, on obtient $5 \\ge 0$, qui est vrai.'
      },
      {
        id: 'dq2',
        question: 'Le point $A(3 ; 2)$ appartient-il à la droite d’équation $x + y - 5 = 0$ ?',
        options: ['Oui, car $3 + 2 - 5 = 0$', 'Non', 'Seulement si $x > 0$', 'Impossible'],
        correctIndex: 0,
        explanation: '$3 + 2 - 5 = 0$ : le point $A$ est bien sur la droite.'
      },
      {
        id: 'dq3',
        question: 'Dans un repère, quelle zone correspond à $x \\ge 0$ et $y \\ge 0$ ?',
        options: ['Le 1er quadrant (en haut à droite)', 'Tout le plan', 'Le bas à gauche', 'Uniquement l’axe des abscisses'],
        correctIndex: 0,
        explanation: 'Abscisses positives ($x \\ge 0$) et ordonnées positives ($y \\ge 0$) forment le 1er quadrant.'
      }
    ],
    diagram: 'cartesianGrid',
    sections: [
      {
        id: 'sec-1',
        title: '1. Inéquation à deux inconnues et demi-plans',
        paragraphs: [
          'Alors qu’une équation $ax + by + c = 0$ définit une droite, une inéquation $ax + by + c \\le 0$ définit toute une moitié du plan appelée demi-plan.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'La droite frontière et le partage du plan',
            contenu: [
              'Toute droite $(D)$ d’équation $ax + by + c = 0$ partage le plan en deux demi-plans ouverts $(P_1)$ et $(P_2)$ : dans l’un, l’expression $ax + by + c$ est strictement positive ($> 0$) ; dans l’autre, elle est strictement négative ($< 0$) ; sur $(D)$, elle est nulle ($= 0$).',
              'Si l’inégalité est large ($\\le$ ou $\\ge$), la droite frontière $(D)$ fait partie des solutions (on la trace en trait plein). Si l’inégalité est stricte ($<$ ou $>$), la droite frontière est exclue (on la trace en pointillés).'
            ],
            tableau: {
              headers: ['Type d’inégalité', 'Droite frontière $(D)$', 'Tracé conventionnel'],
              rows: [
                ['Large : $\\le$ ou $\\ge$', 'Incluse dans les solutions', 'Trait plein'],
                ['Stricte : $<$ ou $>$', 'Exclue des solutions', 'Trait en pointillés']
              ]
            }
          },
          {
            numero: '1.2',
            titre: 'Méthode du point-test et règle du hachurage',
            contenu: [
              'Pour savoir quel demi-plan est solution, on choisit un point-test qui N’APPARTIENT PAS à la droite frontière $(D)$. Le plus rapide est l’origine $O(0 ; 0)$ dès que $c \\neq 0$. Si $(D)$ passe par $O(0 ; 0)$, on teste un autre point simple comme $A(1 ; 0)$ ou $B(0 ; 1)$.'
            ],
            methode: [
              'Tracer la droite frontière $(D) : ax + by + c = 0$ (trait plein si $\\le/\\ge$, pointillés si $</>$).',
              'Choisir un point-test hors de $(D)$ (souvent $O(0 ; 0)$) et remplacer ses coordonnées dans l’inéquation.',
              'Si l’inégalité est VRAIE, le demi-plan contenant le point-test est solution : on hachure l’AUTRE demi-plan.',
              'Si l’inégalité est FAUSSE, on hachure le demi-plan contenant le point-test.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : représenter $2x - y + 4 \\ge 0$',
              enonce: 'Déterminer graphiquement le demi-plan solution de $2x - y + 4 \\ge 0$.',
              etapes: [
                'Droite frontière $(D) : y = 2x + 4$. Elle passe par $A(0 ; 4)$ et $B(-2 ; 0)$ (trait plein car $\\ge$).',
                'On teste $O(0 ; 0)$ (hors de $(D)$) : $2(0) - 0 + 4 = 4 \\ge 0$ (VRAI).',
                'Le demi-plan solution est donc celui qui contient l’origine $O(0 ; 0)$ : on laisse cette zone blanche et on hachure l’autre côté.'
              ],
              conclusion: 'La zone solution est le demi-plan fermé de frontière $(D)$ contenant $O(0 ; 0)$.'
            },
            erreursFrequentes: [
              '1) Tester l’origine $O(0 ; 0)$ alors que la droite passe par $O$ (ex. $y - 2x \\le 0$) : il faut alors tester $A(1 ; 0)$ ou $B(0 ; 1)$.',
              '2) Oublier d’indiquer sur la copie une légende claire (« Zone non hachurée = ensemble des solutions »).'
            ]
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Système de deux inéquations et région solution',
        paragraphs: [
          'Un système d’inéquations combine plusieurs conditions simultanées : un point $M(x ; y)$ est solution s’il appartient à l’intersection de tous les demi-plans solutions.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Déterminer la région solution par hachurages successifs',
            contenu: [
              'Pourquoi hachure-t-on ce qui NE convient PAS ? Parce qu’avec 2, 3 ou 4 inéquations, superposer des hachures sur la zone solution deviendrait illisible. En éliminant (hachurant) à chaque étape la zone interdite, la région restée parfaitement blanche à la fin est l’ensemble exact des solutions !'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : système de 2 inéquations',
              enonce: 'Décrire la résolution graphique de $\\begin{cases} x + y - 4 \\le 0 \\\\ y - x \\ge 0 \\end{cases}$.',
              etapes: [
                'Inéquation 1 : droite $(D_1) : y = -x + 4$ passant par $(0 ; 4)$ et $(4 ; 0)$. Test de $O(0 ; 0)$ : $-4 \\le 0$ (vrai) $\\implies$ on hachure au-dessus de $(D_1)$.',
                'Inéquation 2 : droite $(D_2) : y = x$ passant par $(0 ; 0)$ et $(2 ; 2)$. Comme $O \\in (D_2)$, on teste $A(1 ; 0)$ : $0 - 1 = -1 \\ge 0$ (faux) $\\implies$ on hachure le demi-plan contenant $A$ (en dessous de $(D_2)$).',
                'Vérification d’un point de la zone blanche, par exemple $M(1 ; 2)$ : $1 + 2 - 4 = -1 \\le 0$ (vrai) et $2 - 1 = 1 \\ge 0$ (vrai).'
              ],
              conclusion: 'La région solution est le secteur angulaire laissé blanc (bordé par les demi-droites issues du point d’intersection $I(2 ; 2)$).'
            }
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Application concrète : gestion de contraintes (BFEM)',
        paragraphs: [
          'Les systèmes d’inéquations modélisent les contraintes de production, de temps ou de budget dans les activités économiques.'
        ],
        subsections: [
          {
            numero: '3.1',
            titre: 'Problème de l’atelier de couture à Dakar',
            contenu: [
              'Lorsque $x$ et $y$ représentent des quantités d’objets (vêtements, cahiers, sacs), on ajoute toujours les deux contraintes implicites $x \\ge 0$ et $y \\ge 0$ (on travaille dans le 1er quadrant) et les solutions réalisables sont les points à coordonnées entières de la zone blanche.'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : atelier de couture à Dakar',
              enonce: 'Un tailleur à Dakar confectionne $x$ boubous ($3\\text{ m}$ de tissu et $2\\text{ h}$ de travail chacun) et $y$ chemises ($2\\text{ m}$ de tissu et $1\\text{ h}$ de travail chacune). Il dispose de $18\\text{ m}$ de tissu et de $10\\text{ h}$ de travail. 1) Écrire le système de contraintes. 2) Peut-il coudre $4$ boubous et $2$ chemises ? Et $5$ boubous et $1$ chemise ?',
              etapes: [
                '1) Contrainte tissu : $3x + 2y \\le 18$. Contrainte temps : $2x + y \\le 10$. Contraintes de positivité : $x \\ge 0$ et $y \\ge 0$.',
                '2) Test de $(4 ; 2)$ : tissu $3(4) + 2(2) = 16 \\le 18$ (vrai) ; temps $2(4) + 2 = 10 \\le 10$ (vrai) $\\implies$ OUI, réalisable !',
                'Test de $(5 ; 1)$ : tissu $3(5) + 2(1) = 17 \\le 18$ (vrai) ; temps $2(5) + 1 = 11 > 10$ (faux) $\\implies$ NON, manque de temps.'
              ],
              conclusion: 'Le couple $(4 ; 2)$ est solution du système, tandis que $(5 ; 1)$ ne l’est pas.'
            }
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Le point $O(0 ; 0)$ est-il solution de $2x - 3y + 5 \\ge 0$ ?', options: ['Oui (car $5 \\ge 0$)', 'Non', 'Seulement si $x = 1$', 'Impossible'], correctIndex: 0, explanation: 'En remplaçant $x=0, y=0$, on obtient $5 \\ge 0$, qui est vrai.' },
      { id: 'q2', question: 'Le point $A(3 ; 2)$ est-il solution de $x + y < 4$ ?', options: ['Oui', 'Non (car $3 + 2 = 5 \\ge 4$)', 'Si $x = 0$', 'Toujours'], correctIndex: 1, explanation: '$5 < 4$ est faux.' },
      { id: 'q3', question: 'Dans la méthode usuelle au BFEM, que représente la zone laissée non hachurée ?', options: ['Les points interdits', 'L’ensemble des couples $(x ; y)$ solutions du système', 'Une erreur de tracé', 'L’axe des abscisses'], correctIndex: 1, explanation: 'On hachure ce qui ne convient pas pour garder la zone solution lisible en blanc.' },
      { id: 'q4', question: 'Que signifie graphiquement $x \\ge 0$ et $y \\ge 0$ ?', options: ['1er quadrant (haut droite)', 'Tout le plan', 'Sous l’axe des abscisses', 'Sur une seule droite'], correctIndex: 0, explanation: 'Abscisse et ordonnée positives = 1er quadrant.' },
      { id: 'q5', question: 'Pour $2x + y - 6 < 0$, la droite frontière $2x + y - 6 = 0$ est tracée en :', options: ['Trait plein', 'Pointillés (exclue)', 'Rouge épais', 'Cercle'], correctIndex: 1, explanation: 'Inégalité stricte ($<$) $\\implies$ la frontière ne fait pas partie des solutions.' },
      { id: 'q6', question: 'Peut-on utiliser $O(0 ; 0)$ comme point-test pour l’inéquation $y - 3x \\ge 0$ ?', options: ['Oui', 'Non, car $O$ appartient à la droite frontière', 'Oui toujours', 'Seulement si $x > 0$'], correctIndex: 1, explanation: 'Pour $(0 ; 0)$, $0 - 3(0) = 0$ : $O$ est sur la droite, il faut tester un point extérieur comme $(1 ; 0)$.' },
      { id: 'q7', question: 'Le point $B(1 ; 0)$ est-il solution de $y - 3x \\ge 0$ ?', options: ['Oui', 'Non, car $-3 \\ge 0$ est faux', 'Oui car $1 > 0$', 'Impossible'], correctIndex: 1, explanation: '$0 - 3(1) = -3$, qui n’est pas $\\ge 0$.' },
      { id: 'q8', question: 'Parmi ces points, lequel vérifie $x + 2y \\le 6$ ?', options: ['$(4 ; 2)$', '$(2 ; 2)$', '$(5 ; 1)$', '$(0 ; 4)$'], correctIndex: 1, explanation: '$2 + 2(2) = 6 \\le 6$ (vrai).' },
      { id: 'q9', question: 'Quel demi-plan vérifie $y \\ge 3$ ?', options: ['Au-dessus de la droite horizontale $y = 3$', 'En dessous de $y = 3$', 'À droite de $x = 3$', 'À gauche de $x = 3$'], correctIndex: 0, explanation: 'Les ordonnées supérieures ou égales à $3$ sont au-dessus de la droite $y = 3$.' },
      { id: 'q10', question: 'Un élève achète $x$ cahiers à $300\\text{ F}$ et $y$ stylos à $100\\text{ F}$ avec au plus $1\\,500\\text{ F}$. Quelle inéquation ?', options: ['$300x + 100y \\ge 1\\,500$', '$300x + 100y \\le 1\\,500$', '$x + y \\le 1\\,500$', '$3x + y = 15$'], correctIndex: 1, explanation: '« Au plus » signifie $\\le$ : $300x + 100y \\le 1\\,500$ (soit $3x + y \\le 15$).' },
      { id: 'q11', question: 'Si un point vérifie la 1re inéquation mais pas la 2e, est-il solution du système ?', options: ['Oui', 'Non, il doit vérifier TOUTES les inéquations', 'Seulement s’il est entier', 'Oui si $x = 0$'], correctIndex: 1, explanation: 'La solution d’un système est l’intersection de tous les demi-plans solutions.' },
      { id: 'q12', question: 'Le point $(2 ; 1)$ est-il solution de $\\begin{cases} x + y \\le 4 \\\\ x - y \\ge 0 \\end{cases}$ ?', options: ['Oui', 'Non', 'Seulement la 1re', 'Seulement la 2e'], correctIndex: 0, explanation: '$2 + 1 = 3 \\le 4$ et $2 - 1 = 1 \\ge 0$ : les deux sont vraies.' },
      { id: 'q13', question: 'Que représente $x < 2$ graphiquement ?', options: ['Le demi-plan ouvert à gauche de la verticale $x = 2$', 'À droite de $x = 2$', 'Au-dessus de $y = 2$', 'Un point'], correctIndex: 0, explanation: 'Abscisses strictement inférieures à $2$ : à gauche de $x = 2$ (frontière en pointillés).' },
      { id: 'q14', question: 'Pour $3x + 2y \\le 18$, quelle est l’ordonnée du point de la frontière d’abscisse $0$ ?', options: ['$6$', '$9$', '$18$', '$3$'], correctIndex: 1, explanation: '$2y = 18 \\implies y = 9$, point $(0 ; 9)$.' },
      { id: 'q15', question: 'Pour $3x + 2y \\le 18$, quelle est l’abscisse du point de la frontière d’ordonnée $0$ ?', options: ['$9$', '$6$', '$18$', '$2$'], correctIndex: 1, explanation: '$3x = 18 \\implies x = 6$, point $(6 ; 0)$.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Tester des points', statement: 'Parmi $O(0 ; 0)$, $A(2 ; 3)$, $B(1 ; 2)$ et $C(4 ; -1)$, lesquels sont solutions de $2x + y - 5 \\le 0$ ?', solution: '- $O(0 ; 0)$ : $-5 \\le 0$ (oui).\n- $A(2 ; 3)$ : $4 + 3 - 5 = 2 \\le 0$ (non).\n- $B(1 ; 2)$ : $2 + 2 - 5 = -1 \\le 0$ (oui).\n- $C(4 ; -1)$ : $8 - 1 - 5 = 2 \\le 0$ (non).' },
      { id: 'ex2', title: 'Exercice 2 : Représenter un demi-plan', statement: 'Décrire la construction graphique de l’ensemble des solutions de $y \\ge 2x - 1$.', solution: '1) Tracer en trait plein la droite $(D) : y = 2x - 1$ passant par $(0 ; -1)$ et $(1 ; 1)$.\n2) Tester $O(0 ; 0)$ : $0 \\ge -1$ est vrai.\n3) On garde en blanc le demi-plan contenant $O$ (au-dessus de $(D)$) et on hachure le demi-plan inférieur.' },
      { id: 'ex3', title: 'Exercice 3 : Droite passant par l’origine', statement: 'Déterminer le demi-plan solution de $2x - y > 0$.', solution: 'Droite frontière $(D) : y = 2x$ tracée en pointillés (inégalité stricte), passant par $(0 ; 0)$ et $(1 ; 2)$.\\nOn teste $A(1 ; 0)$ hors de $(D)$ : $2(1) - 0 = 2 > 0$ (vrai). La zone solution est le demi-plan ouvert contenant $A(1 ; 0)$ (en dessous de $(D)$).' },
      { id: 'ex4', title: 'Exercice 4 : Système de deux inéquations', statement: 'Résoudre graphiquement (en décrivant les droites et les hachurages) : $\\begin{cases} x + y \\le 5 \\\\ 2x - y \\ge 1 \\end{cases}$.', solution: '- $(D_1) : y = -x + 5$ passe par $(0 ; 5)$ et $(5 ; 0)$. $O(0 ; 0)$ vérifie $0 \\le 5$ $\\implies$ on hachure au-dessus de $(D_1)$.\n- $(D_2) : y = 2x - 1$ passe par $(0 ; -1)$ et $(2 ; 3)$. $O(0 ; 0)$ donne $0 \\ge 1$ (faux) $\\implies$ on hachure le côté contenant $O$ (au-dessus de $(D_2)$).\n- Point d’intersection : $I(2 ; 3)$. La zone solution est la région restée blanche.' },
      { id: 'ex5', title: 'Exercice 5 : Contraintes d’achats scolaires (FCFA)', statement: 'Un élève achète $x$ cahiers à $300\\text{ FCFA}$ et $y$ stylos à $100\\text{ FCFA}$ avec un budget maximal de $1\\,500\\text{ FCFA}$ et souhaite au moins $6$ articles au total.\n1) Traduire par un système d’inéquations.\n2) Le choix $(3 ; 4)$ convient-il ?', solution: '1) $\\begin{cases} 300x + 100y \\le 1\\,500 \\\\ x + y \\ge 6 \\\\ x \\ge 0,\\; y \\ge 0 \\end{cases} \\iff \\begin{cases} 3x + y \\le 15 \\\\ x + y \\ge 6 \\\\ x \\ge 0,\\; y \\ge 0 \\end{cases}$.\n2) Pour $(3 ; 4)$ : $3(3) + 4 = 13 \\le 15$ (vrai) et $3 + 4 = 7 \\ge 6$ (vrai). Oui, il dépense $1\\,300\\text{ FCFA}$ pour $7$ articles.' },
      { id: 'ex6', title: 'Exercice 6 : Sujet complet type BFEM — Atelier de couture à Dakar', statement: 'Un atelier dispose de $18\\text{ m}$ de tissu et $10\\text{ h}$ pour coudre $x$ boubous ($3\\text{ m}$, $2\\text{ h}$) et $y$ chemises ($2\\text{ m}$, $1\\text{ h}$).\n1) Écrire le système de contraintes.\n2) Sachant qu’un boubou rapporte $5\\,000\\text{ FCFA}$ et une chemise $3\\,000\\text{ FCFA}$, calculer le bénéfice pour les couples solutions $(4 ; 2)$, $(2 ; 6)$ et $(0 ; 9)$, puis indiquer le plus rentable.', solution: '1) $3x + 2y \\le 18$, $2x + y \\le 10$, $x \\ge 0$, $y \\ge 0$.\n2) Vérification et bénéfice $B = 5\\,000x + 3\\,000y$ :\n- $(4 ; 2)$ : $16 \\le 18$, $10 \\le 10$ (valide) $\\implies B = 20\\,000 + 6\\,000 = 26\\,000\\text{ FCFA}$.\n- $(2 ; 6)$ : $18 \\le 18$, $10 \\le 10$ (valide) $\\implies B = 10\\,000 + 18\\,000 = 28\\,000\\text{ FCFA}$.\n- $(0 ; 9)$ : $18 \\le 18$, $9 \\le 10$ (valide) $\\implies B = 27\\,000\\text{ FCFA}$.\\nLe couple $(2 ; 6)$ ($2$ boubous et $6$ chemises) est le plus rentable avec $28\\,000\\text{ FCFA}$.' }
    ],
    memo: [
      'Une droite $ax + by + c = 0$ partage le plan en deux demi-plans.',
      'Frontière en trait plein si $\\le$ ou $\\ge$ ; en pointillés si $<$ ou $>$.',
      'Point-test hors de la droite (souvent $O(0 ; 0)$) : on hachure toujours la zone qui NE convient PAS.',
      'La zone laissée blanche est l’ensemble des solutions du système.'
    ],
    lexicon: [
      { term: 'Droite frontière', def: 'Droite d’équation $ax + by + c = 0$ séparant les deux demi-plans associés à une inéquation.' },
      { term: 'Demi-plan', def: 'Chacune des deux régions du plan délimitées par une droite.' },
      { term: 'Point-test', def: 'Point choisi hors de la droite frontière pour déterminer quel demi-plan vérifie l’inéquation.' },
      { term: 'Région solution', def: 'Zone laissée non hachurée correspondant à l’intersection des demi-plans solutions.' },
      { term: 'Contraintes de positivité', def: 'Conditions $x \\ge 0$ et $y \\ge 0$ limitant l’étude au premier quadrant.' }
    ],
    flashcards: [
      { tag: 'Tracé', front: 'Quand trace-t-on la droite frontière en pointillés ?', back: 'Lorsque l’inégalité est stricte ($<$ ou $>$), car les points de la droite ne sont pas solutions.' },
      { tag: 'Méthode', front: 'Que faire si le point-test $O(0 ; 0)$ vérifie l’inéquation ?', back: 'On garde le demi-plan contenant $O(0 ; 0)$ en blanc et on hachure l’autre demi-plan.' },
      { tag: 'Piège BFEM', front: 'Que faire si la droite frontière passe par l’origine $O(0 ; 0)$ ?', back: 'On ne peut pas tester $O(0 ; 0)$ : on teste un autre point simple hors de la droite, comme $A(1 ; 0)$ ou $B(0 ; 1)$.' },
      { tag: 'Système', front: 'Quelle zone représente l’ensemble solution d’un système de 3 inéquations ?', back: 'La zone restée entièrement blanche (non hachurée), intersection des 3 demi-plans solutions.' },
      { tag: 'Quadrant', front: 'Que signifient les contraintes $x \\ge 0$ et $y \\ge 0$ ?', back: 'On élimine tout sauf le 1er quadrant (en haut à droite du repère).' },
      { tag: 'Vérification', front: 'Comment vérifier qu’un point $M(x ; y)$ appartient à la région solution ?', back: 'En vérifiant que ses coordonnées rendent VRAIES toutes les inéquations du système.' }
    ]
  }),
  buildM3Lesson({
    id: '3eme-maths-06-statistiques',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 6 : Statistiques',
    title: 'Statistiques',
    description:
      'Vocabulaire statistique, regroupement en classes d’égale amplitude, effectifs et fréquences cumulés (ECC/ECD, FCC/FCD), diagrammes (bâtons, histogramme, circulaire, polygone des ECC), moyenne, classe modale, médiane et étendue.',
    duration: '8 h',
    tags: ['Statistiques', 'Classes', 'ECC', 'Médiane', 'Histogramme', 'BFEM'],
    objectives: [
      'Organiser une série statistique en classes d’égale amplitude et calculer centres de classes, effectifs cumulés (ECC/ECD) et fréquences cumulées.',
      'Représenter une série par un histogramme, un diagramme circulaire (angles en degrés) et le polygone des effectifs cumulés croissants.',
      'Calculer la moyenne, déterminer la classe modale et l’étendue d’une série.',
      'Déterminer la médiane d’une série (discrète ou regroupée en classes, graphiquement et par interpolation linéaire).'
    ],
    prerequisites: [
      'Effectifs, fréquences, pourcentages et moyenne simple (4ème).',
      'Proportionnalité et mesure d’angles au rapporteur ($360^\\circ$).'
    ],
    diagnosticQuiz: [
      {
        id: 'dq1',
        question: 'Dans une classe de $40$ élèves, $12$ ont eu la moyenne en maths. Quelle est la fréquence en pourcentage ?',
        options: ['$12\\%$', '$25\\%$', '$30\\%$', '$40\\%$'],
        correctIndex: 2,
        explanation: '$\\frac{12}{40} = 0,3 = 30\\%$.'
      },
      {
        id: 'dq2',
        question: 'Quel est le centre de l’intervalle $[10 ; 14[$ ?',
        options: ['$10$', '$12$', '$14$', '$4$'],
        correctIndex: 1,
        explanation: 'Centre $= \\frac{10 + 14}{2} = 12$.'
      },
      {
        id: 'dq3',
        question: 'Quelle est la moyenne des notes $8$, $12$ et $16$ ?',
        options: ['$11$', '$12$', '$13$', '$14$'],
        correctIndex: 1,
        explanation: '$\\frac{8 + 12 + 16}{3} = \\frac{36}{3} = 12$.'
      }
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Vocabulaire statistique et effectifs cumulés',
        paragraphs: [
          'La statistique permet de recueillir, organiser et analyser des données chiffrées sur un groupe (notes d’un collège, âges, tailles, récoltes). Lorsque les valeurs sont nombreuses, on les regroupe en classes.'
        ],
        subsections: [
          {
            numero: '1.1',
            titre: 'Population, caractère, classes et centres de classes',
            contenu: [
              'La population est l’ensemble étudié (ex. les $40$ élèves d’une classe de 3ème à Saint-Louis) ; chaque élément est un individu. La grandeur observée est le caractère (qualitatif comme la couleur, ou quantitatif comme la note ou la taille).',
              'Pour une série regroupée en classes $[a ; b[$ : l’amplitude vaut $b - a$ et le centre de classe vaut $c_i = \\frac{a + b}{2}$. L’effectif total $N$ est la somme de tous les effectifs $n_i$.'
            ],
            formules: ['\\text{Amplitude de } [a ; b[ = b - a \\qquad ; \\qquad \\text{Centre } c_i = \\frac{a + b}{2}']
          },
          {
            numero: '1.2',
            titre: 'Effectifs cumulés croissants (ECC) et décroissants (ECD)',
            contenu: [
              'L’effectif cumulé croissant (ECC) d’une classe est la somme de son effectif et de tous les effectifs des classes qui la précèdent : il indique combien d’individus ont une valeur STRICTEMENT INFÉRIEURE à la borne supérieure de la classe.',
              'L’effectif cumulé décroissant (ECD) indique combien d’individus ont une valeur SUPÉRIEURE OU ÉGALE à la borne inférieure de la classe.'
            ],
            tableau: {
              headers: ['Notes sur 20', '$[0 ; 5[$', '$[5 ; 10[$', '$[10 ; 15[$', '$[15 ; 20[$', 'Total'],
              rows: [
                ['Effectif $n_i$', '$4$', '$12$', '$16$', '$8$', '$N = 40$'],
                ['Centre $c_i$', '$2,5$', '$7,5$', '$12,5$', '$17,5$', '—'],
                ['ECC', '$4$', '$16$', '$32$', '$40$', '—'],
                ['ECD', '$40$', '$36$', '$24$', '$8$', '—'],
                ['Fréquence $f_i$ ($\\%$)', '$10\\%$', '$30\\%$', '$40\\%$', '$20\\%$', '$100\\%$'],
                ['Angle circulaire', '$36^\\circ$', '$108^\\circ$', '$144^\\circ$', '$72^\\circ$', '$360^\\circ$']
              ]
            },
            remarque: 'Lecture du tableau : $\\text{ECC}([5;10[) = 16$ signifie que $16$ élèves ont une note strictement inférieure à $10/20$. $\\text{ECD}([10;15[) = 24$ signifie que $24$ élèves ont au moins $10/20$.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Fréquences et représentations graphiques',
        paragraphs: [
          'Un graphique bien construit permet de lire instantanément la répartition d’une série statistique.'
        ],
        subsections: [
          {
            numero: '2.1',
            titre: 'Fréquences, fréquences cumulées et diagramme circulaire',
            contenu: [
              'La fréquence d’une valeur ou d’une classe est $f_i = \\frac{n_i}{N}$ (comprise entre $0$ et $1$, ou exprimée en pourcentage $f_i \\times 100\\%$). La somme de toutes les fréquences vaut toujours exactement $1$ (ou $100\\%$).',
              'Dans un diagramme circulaire, la mesure de l’angle au centre de chaque secteur est proportionnelle à son effectif : $\\theta_i = f_i \\times 360^\\circ = \\frac{n_i}{N} \\times 360^\\circ$.'
            ],
            formules: ['f_i = \\frac{n_i}{N} \\qquad ; \\qquad \\sum f_i = 1 \\qquad ; \\qquad \\theta_i = \\frac{n_i}{N} \\times 360^\\circ']
          },
          {
            numero: '2.2',
            titre: 'Diagramme en bâtons, histogramme et polygone des ECC',
            contenu: [
              '- Diagramme en bâtons : utilisé pour un caractère quantitatif discret (notes entières, nombre d’enfants).',
              '- Histogramme : utilisé pour une série regroupée en classes. Les rectangles sont accolés et, lorsque les classes ont la même amplitude, leurs hauteurs sont proportionnelles aux effectifs.',
              '- Polygone des ECC : on place les points $(\\text{borne supérieure} ; \\text{ECC})$ en partant de $(\\text{borne inférieure de la 1re classe} ; 0)$, puis on relie par des segments. Il sert à lire graphiquement la médiane.'
            ]
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Paramètres de position et de dispersion (Moyenne, Médiane, Mode, Étendue)',
        paragraphs: [
          'Les paramètres résument toute une série statistique en quelques nombres clés très demandés au BFEM.'
        ],
        subsections: [
          {
            numero: '3.1',
            titre: 'Moyenne arithmétique et moyenne pondérée (cas des classes)',
            contenu: [
              'Pour une série regroupée en classes, on remplace chaque classe par son centre $c_i$ et on calcule la moyenne pondérée par les effectifs $n_i$ :'
            ],
            formules: ['\\bar{x} = \\frac{n_1 c_1 + n_2 c_2 + \\dots + n_k c_k}{N} = \\frac{\\sum n_i c_i}{N}'],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : moyenne des $40$ élèves de Saint-Louis',
              enonce: 'À partir du tableau de la partie 1.2, calculer la note moyenne $\\bar{x}$ de la classe.',
              etapes: [
                'On calcule chaque produit $n_i c_i$ : $4 \\times 2,5 = 10$ ; $12 \\times 7,5 = 90$ ; $16 \\times 12,5 = 200$ ; $8 \\times 17,5 = 140$.',
                'Somme totale : $10 + 90 + 200 + 140 = 440$.',
                'On divise par l’effectif total $N = 40$ : $\\bar{x} = \\frac{440}{40} = 11$.'
              ],
              conclusion: 'La note moyenne de la classe est de $11/20$.'
            }
          },
          {
            numero: '3.2',
            titre: 'Médiane (série discrète et série en classes par interpolation)',
            contenu: [
              'La médiane $M_e$ partage la série ordonnée en deux groupes de même effectif : au moins $50\\%$ des valeurs sont inférieures ou égales à $M_e$, et au moins $50\\%$ sont supérieures ou égales à $M_e$.',
              'Cas discret (valeurs rangées par ordre croissant) : si $N$ est impair, $M_e$ est la valeur de rang $\\frac{N+1}{2}$ ; si $N$ est pair, $M_e$ est la demi-somme des valeurs de rangs $\\frac{N}{2}$ et $\\frac{N}{2} + 1$.',
              'Cas en classes (type BFEM) : la classe médiane est la première classe dont l’ECC atteint ou dépasse $\\frac{N}{2}$. On peut lire $M_e$ sur le polygone des ECC à l’ordonnée $\\frac{N}{2}$, ou la calculer précisément par interpolation linéaire (Thalès) :'
            ],
            formules: ['M_e = a + \\frac{\\frac{N}{2} - \\text{ECC}_{\\text{précédent}}}{n_{\\text{médiane}}} \\times (b - a)'],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : classe médiane et calcul exact de la médiane',
              enonce: 'Déterminer la classe médiane puis calculer la médiane $M_e$ de la série des $40$ élèves.',
              etapes: [
                'Demi-effectif : $\\frac{N}{2} = \\frac{40}{2} = 20$.',
                'On repère $20$ dans la ligne des ECC : $\\text{ECC}([5;10[) = 16 < 20 \\le 32 = \\text{ECC}([10;15[)$. La classe médiane est donc $[10 ; 15[$ (d’effectif $16$ et d’amplitude $5$).',
                'Interpolation linéaire : $M_e = 10 + \\frac{20 - 16}{16} \\times 5 = 10 + \\frac{4}{16} \\times 5 = 10 + 1,25 = 11,25$.'
              ],
              conclusion: 'La médiane vaut $M_e = 11,25/20$ (la moitié des élèves ont moins de $11,25$ et l’autre moitié plus de $11,25$).'
            }
          },
          {
            numero: '3.3',
            titre: 'Mode, classe modale et étendue',
            contenu: [
              '- Mode / classe modale : valeur (ou classe, à amplitudes égales) qui a le plus grand effectif. Dans notre exemple, la classe modale est $[10 ; 15[$ (effectif maximal $16$).',
              '- Étendue : différence entre la plus grande et la plus petite valeur de la série ($\\text{Étendue} = x_{\\max} - x_{\\min}$). Elle mesure la dispersion.'
            ],
            erreursFrequentes: [
              '1) Oublier de ranger les valeurs par ordre croissant avant de chercher la médiane d’une série discrète.',
              '2) Confondre l’effectif maximal ($16$) avec la classe modale ($[10 ; 15[$) : la classe modale est un intervalle, pas un effectif !',
              '3) Diviser par le nombre de classes ($4$) au lieu de l’effectif total ($N = 40$) lors du calcul de la moyenne.'
            ]
          },
          {
            numero: '3.4',
            titre: 'Interpréter et comparer deux séries statistiques au BFEM',
            contenu: [
              'Au BFEM, la dernière question d’un exercice de statistique demande souvent d’interpréter un pourcentage à l’aide des ECC/ECD ou de comparer les performances de deux classes (ou de deux groupes).',
              'La **moyenne** $\\bar{x}$ résume le niveau global mais elle est sensible aux valeurs extrêmes (une note très basse ou très haute la fait varier). La **médiane** $M_e$ est insensible aux valeurs extrêmes et indique le seuil qui partage l’effectif en deux moitiés égales. Enfin, plus l’**étendue** est petite, plus la série est homogène.'
            ],
            methode: [
              'Pour trouver le pourcentage d’individus ayant **moins de** $x$ : lire l’$\\text{ECC}$ correspondant à la borne $x$, diviser par $N$ et multiplier par $100$.',
              'Pour trouver le pourcentage d’individus ayant **au moins** $x$ : lire l’$\\text{ECD}$ à la borne $x$ (ou calculer $N - \\text{ECC}$), diviser par $N$ et multiplier par $100$.',
              'Pour comparer deux classes : comparer d’abord leurs moyennes (niveau global), puis leurs médianes et leurs étendues (homogénéité du groupe).'
            ],
            exempleResolu: {
              titre: 'Exemple résolu pas à pas : lecture de pourcentages et interprétation',
              enonce: 'Dans la classe de $40$ élèves de Saint-Louis (tableau de la partie 1.2), quel pourcentage d’élèves a obtenu au moins $10/20$ ? Comparer la moyenne ($11$) et la médiane ($11,25$).',
              etapes: [
                'D’après le tableau, $\\text{ECC}([5 ; 10[) = 16$ élèves ont strictement moins de $10/20$.',
                'Le nombre d’élèves ayant au moins $10/20$ vaut donc $\\text{ECD}([10 ; 15[) = 40 - 16 = 24$ élèves.',
                'Pourcentage : $\\frac{24}{40} \\times 100 = 60\\%$.',
                'Comme $M_e = 11,25 > \\bar{x} = 11$, plus de la moitié des élèves ont une note supérieure à $11,25/20$, mais les $4$ notes basses de $[0 ; 5[$ tirent légèrement la moyenne vers le bas.'
              ],
              conclusion: '$60\\%$ des élèves ont obtenu la moyenne ($\\ge 10/20$) et la classe présente un niveau global satisfaisant.'
            }
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel est le centre de la classe $[10 ; 14[$ ?', options: ['$10$', '$12$', '$14$', '$4$'], correctIndex: 1, explanation: '$\\frac{10 + 14}{2} = 12$.' },
      { id: 'q2', question: 'Dans une série de $60$ élèves, à quel effectif cumulé croissant lit-on la médiane ?', options: ['$15$', '$30$ ($N / 2$)', '$60$', '$45$'], correctIndex: 1, explanation: 'La médiane correspond à $\\frac{N}{2} = \\frac{60}{2} = 30$.' },
      { id: 'q3', question: 'Comment appelle-t-on la classe ayant le plus grand effectif (à amplitudes égales) ?', options: ['La classe médiane', 'La classe modale', 'La moyenne', 'L’amplitude'], correctIndex: 1, explanation: 'C’est la classe modale.' },
      { id: 'q4', question: 'Quelle est la médiane de la série ordonnée : $7 ; 9 ; 11 ; 14 ; 18$ ?', options: ['$9$', '$11$', '$11,8$', '$14$'], correctIndex: 1, explanation: 'Valeur centrale ($3^\\text{e}$ sur $5$) $= 11$.' },
      { id: 'q5', question: 'Quelle est la médiane de la série ordonnée : $4 ; 6 ; 10 ; 14$ ?', options: ['$6$', '$8$', '$10$', '$8,5$'], correctIndex: 1, explanation: '$N = 4$ (pair) : moyenne des $2^\\text{e}$ et $3^\\text{e}$ valeurs $\\frac{6 + 10}{2} = 8$.' },
      { id: 'q6', question: 'Quelle est l’étendue de la série $7 ; 9 ; 11 ; 14 ; 18$ ?', options: ['$11$', '$18$', '$7$', '$25$'], correctIndex: 0, explanation: '$\\text{Étendue} = 18 - 7 = 11$.' },
      { id: 'q7', question: 'Quelle est l’amplitude de la classe $[15 ; 20[$ ?', options: ['$17,5$', '$5$', '$20$', '$35$'], correctIndex: 1, explanation: 'Amplitude $= 20 - 15 = 5$.' },
      { id: 'q8', question: 'La somme de toutes les fréquences d’une série statistique vaut toujours :', options: ['$N$', '$1$ (ou $100\\%$)', '$360$', '$0$'], correctIndex: 1, explanation: '$\\sum f_i = \\frac{\\sum n_i}{N} = \\frac{N}{N} = 1$.' },
      { id: 'q9', question: 'Dans un diagramme circulaire, quel angle correspond à une fréquence de $25\\%$ ?', options: ['$25^\\circ$', '$45^\\circ$', '$90^\\circ$', '$180^\\circ$'], correctIndex: 2, explanation: '$0,25 \\times 360^\\circ = 90^\\circ$.' },
      { id: 'q10', question: 'Si les effectifs de $3$ classes sont $5$, $12$ et $8$, quel est le 2e ECC ?', options: ['$12$', '$17$', '$25$', '$5$'], correctIndex: 1, explanation: '$\\text{ECC}_2 = 5 + 12 = 17$.' },
      { id: 'q11', question: 'Pour tracer le polygone des ECC, on place en abscisse de chaque point :', options: ['Le centre de classe', 'La borne supérieure de chaque classe', 'L’effectif', 'La fréquence'], correctIndex: 1, explanation: 'Chaque ECC correspond au nombre d’individus en dessous de la borne supérieure.' },
      { id: 'q12', question: 'Dans une série de $40$ élèves, $16$ ont moins de $10/20$. Combien ont au moins $10/20$ ?', options: ['$16$', '$24$', '$40$', '$20$'], correctIndex: 1, explanation: '$40 - 16 = 24$ élèves (c’est l’ECD).' },
      { id: 'q13', question: 'Quel graphique utilise des rectangles accolés pour des classes ?', options: ['Le diagramme circulaire', 'L’histogramme', 'Le diagramme en bâtons', 'Le nuage de points'], correctIndex: 1, explanation: 'Les séries continues en classes se représentent par un histogramme.' },
      { id: 'q14', question: 'Si la moyenne de $4$ notes est $12$, quelle est la somme de ces $4$ notes ?', options: ['$3$', '$16$', '$48$', '$36$'], correctIndex: 2, explanation: '$\\text{Somme} = 4 \\times 12 = 48$.' },
      { id: 'q15', question: 'Le premier ECC d’une série est toujours égal à :', options: ['$0$', 'L’effectif de la 1re classe', '$N$', '$N/2$'], correctIndex: 1, explanation: 'Il cumule uniquement l’effectif de la première classe.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Tableau statistique complet en classes', statement: 'Notes sur $20$ d’une classe : $[0;5[$ (eff. $4$), $[5;10[$ (eff. $12$), $[10;15[$ (eff. $16$), $[15;20[$ (eff. $8$).\\nCalculer $N$, les ECC, les fréquences en $\\%$, la classe modale et la moyenne $\\bar{x}$.', solution: '$N = 4 + 12 + 16 + 8 = 40$.\\nECC : $4 ; 16 ; 32 ; 40$. Fréquences : $10\\% ; 30\\% ; 40\\% ; 20\\%$.\\nClasse modale : $[10 ; 15[$ (effectif maximal $16$).\\nCentres : $2,5 ; 7,5 ; 12,5 ; 17,5$.\\nMoyenne : $\\bar{x} = \\frac{4(2,5) + 12(7,5) + 16(12,5) + 8(17,5)}{40} = \\frac{440}{40} = 11$.' },
      { id: 'ex2', title: 'Exercice 2 : Classe médiane et interpolation linéaire', statement: 'Pour la série de l’exercice 1 ($N = 40$), déterminer la classe médiane puis calculer la médiane $M_e$.', solution: '$\\frac{N}{2} = 20$. Comme $16 < 20 \\le 32$, la classe médiane est $[10 ; 15[$.\\nInterpolation : $M_e = 10 + \\frac{20 - 16}{16} \\times 5 = 10 + 1,25 = 11,25$.' },
      { id: 'ex3', title: 'Exercice 3 : Série discrète (médiane, moyenne, étendue)', statement: 'Voici les notes de $8$ élèves en SVT : $14 ; 8 ; 12 ; 16 ; 10 ; 12 ; 9 ; 15$. Calculer la moyenne, la médiane et l’étendue.', solution: '1) On ordonne : $8 ; 9 ; 10 ; 12 ; 12 ; 14 ; 15 ; 16$.\n2) Moyenne : $\\bar{x} = \\frac{96}{8} = 12$.\n3) $N = 8$ (pair) : moyenne des $4^\\text{e}$ et $5^\\text{e}$ valeurs $\\implies M_e = \\frac{12 + 12}{2} = 12$.\n4) Étendue : $16 - 8 = 8$.' },
      { id: 'ex4', title: 'Exercice 4 : Diagramme circulaire (angles)', statement: 'Sur $50$ élèves interrogés sur leur sport préféré : $25$ football, $15$ basket, $10$ lutte sénégalaise. Calculer les fréquences en $\\%$ et les angles du diagramme circulaire.', solution: '- Football : $\\frac{25}{50} = 50\\% \\implies 180^\\circ$.\n- Basket : $\\frac{15}{50} = 30\\% \\implies 108^\\circ$.\n- Lutte : $\\frac{10}{50} = 20\\% \\implies 72^\\circ$.\\nVérification : $180^\\circ + 108^\\circ + 72^\\circ = 360^\\circ$.' },
      { id: 'ex5', title: 'Exercice 5 : Retrouver une note manquante', statement: 'Fatou a obtenu $11$, $14$ et $13$ à ses trois premiers devoirs de maths. Quelle note $x$ doit-elle obtenir au 4e devoir pour avoir exactement $13$ de moyenne ?', solution: '1) Pour obtenir $13$ de moyenne sur $4$ devoirs, la somme totale des $4$ notes doit valoir $4 \\times 13 = 52$.\\n2) La somme des $3$ premières notes vaut $11 + 14 + 13 = 38$.\\n3) On résout l’équation : $\\frac{38 + x}{4} = 13 \\implies 38 + x = 52 \\implies x = 52 - 38 = 14$.\\nConclusion : Fatou doit obtenir exactement $14/20$ au 4e devoir (vérification : $\\frac{11+14+13+14}{4} = \\frac{52}{4} = 13$).' },
      { id: 'ex6', title: 'Exercice 6 : Sujet complet type BFEM — Âges d’un club sportif à Ziguinchor', statement: 'Les âges des $50$ membres d’un club sportif à Ziguinchor sont répartis ainsi : $[12;16[$ ($10$), $[16;20[$ ($20$), $[20;24[$ ($15$), $[24;28[$ ($5$).\n1) Quelle est la population et le caractère étudié ?\n2) Dresser la ligne des ECC et trouver le pourcentage de membres ayant moins de $20$ ans.\n3) Calculer l’âge moyen $\\bar{x}$ et la médiane $M_e$.', solution: '1) Population : les $50$ membres du club. Caractère : l’âge (quantitatif continu).\n2) ECC : $10 ; 30 ; 45 ; 50$. Membres de moins de $20$ ans : $30$, soit $\\frac{30}{50} = 60\\%$.\n3) Centres : $14 ; 18 ; 22 ; 26$. Moyenne : $\\bar{x} = \\frac{10(14) + 20(18) + 15(22) + 5(26)}{50} = \\frac{140 + 360 + 330 + 130}{50} = \\frac{960}{50} = 19,2\\text{ ans}$.\\nMédiane : $\\frac{N}{2} = 25 \\in [16 ; 20[$ (car $10 < 25 \\le 30$). $M_e = 16 + \\frac{25 - 10}{20} \\times 4 = 16 + 3 = 19\\text{ ans}$.' },
      {
        id: 'ex1',
        title: 'Exercice 1 : La pluviométrie de la saison des pluies à Tambacounda',
        statement: 'Voici les précipitations mensuelles, en millimètres, relevées pendant la saison des pluies à Tambacounda (valeurs données à titre d\'exercice) :\nmai : $20$ ; juin : $110$ ; juillet : $190$ ; août : $260$ ; septembre : $150$ ; octobre : $30$.\n\n1) Calculer le cumul de pluie sur les six mois, puis la moyenne mensuelle (arrondie au dixième).\n2) Calculer la médiane et l\'étendue de cette série.\n3) Quel pourcentage du cumul tombe en août (arrondi au dixième) ?',
        solution: '1) Cumul $= 20 + 110 + 190 + 260 + 150 + 30 = 760\\text{ mm}$. Moyenne $= \\frac{760}{6} \\approx 126{,}7\\text{ mm}$ par mois.\n2) On range les valeurs : $20 ; 30 ; 110 ; 150 ; 190 ; 260$. L\'effectif $6$ est pair : la médiane est la moyenne des 3e et 4e valeurs, $\\frac{110 + 150}{2} = 130\\text{ mm}$. Étendue $= 260 - 20 = 240\\text{ mm}$.\n3) $\\frac{260}{760} \\times 100 \\approx 34{,}2\\ \\%$ du cumul tombe en août.'
      }
    ],
    memo: [
      'Centre de $[a ; b[$ $= \\frac{a + b}{2}$ ; Amplitude $= b - a$.',
      'Moyenne en classes : $\\bar{x} = \\frac{\\sum n_i c_i}{N}$ (diviser par l’effectif total $N$, pas par le nombre de classes).',
      'Médiane : partage la série en $50\\% / 50\\%$ (ECC $= \\frac{N}{2}$).',
      'Diagramme circulaire : angle $\\theta_i = \\frac{n_i}{N} \\times 360^\\circ$.',
      'Classe modale = classe d’effectif maximal (à amplitudes égales) ; Étendue $= x_{\\max} - x_{\\min}$.'
    ],
    lexicon: [
      { term: 'Effectif cumulé croissant (ECC)', def: 'Somme des effectifs jusqu’à une classe donnée (nombre d’individus sous sa borne supérieure).' },
      { term: 'Fréquence', def: 'Quotient $f_i = \\frac{n_i}{N}$ compris entre $0$ et $1$ (ou en pourcentage).' },
      { term: 'Classe modale', def: 'Classe possédant le plus grand effectif (pour des classes de même amplitude).' },
      { term: 'Médiane', def: 'Valeur qui partage une série statistique ordonnée en deux moitiés d’égal effectif.' },
      { term: 'Histogramme', def: 'Représentation graphique d’une série en classes par des rectangles accolés.' }
    ],
    flashcards: [
      { tag: 'Formule', front: 'Comment calcule-t-on le centre d’une classe $[a ; b[$ ?', back: '$c = \\frac{a + b}{2}$. Exemple : centre de $[10 ; 15[$ $= 12,5$.' },
      { tag: 'Moyenne', front: 'Comment calculer la moyenne d’une série regroupée en classes ?', back: '$\\bar{x} = \\frac{\\sum (n_i \\times c_i)}{N}$ en utilisant les centres de classes $c_i$ et l’effectif total $N$.' },
      { tag: 'Médiane', front: 'Comment repérer la classe médiane dans un tableau d’ECC ?', back: 'C’est la première classe dont l’ECC est supérieur ou égal à $\\frac{N}{2}$.' },
      { tag: 'Interpolation', front: 'Quelle est la formule d’interpolation linéaire pour la médiane dans $[a ; b[$ ?', back: '$M_e = a + \\frac{\\frac{N}{2} - \\text{ECC}_{\\text{précédent}}}{n_{\\text{médiane}}} \\times (b - a)$.' },
      { tag: 'Diagramme', front: 'Comment calculer l’angle d’un secteur dans un diagramme circulaire ?', back: '$\\theta = \\frac{n_i}{N} \\times 360^\\circ = f_i \\times 360^\\circ$.' },
      { tag: 'Piège BFEM', front: 'Quelle erreur éviter avant de chercher la médiane d’une série discrète ?', back: 'Toujours ranger d’abord toutes les valeurs par ordre croissant !' }
    ]
  })
];

const PART1_SCHEMA_SECTION_TARGET = {
  '3eme-maths-01-racine-carree': 'sec-1',
  '3eme-maths-03-equations-inequations': 'sec-3',
  '3eme-maths-04-systemes-equations': 'sec-3',
  '3eme-maths-06-statistiques': 'sec-2'
};

LESSONS_3EME_MATHS_PART1.forEach((lesson) => {
  const schema = MATHS_3EME_PART1_SCHEMAS[lesson.id];
  if (!schema) return;
  lesson.schemas = [schema];
  const targetSecId = PART1_SCHEMA_SECTION_TARGET[lesson.id];
  const sec = (lesson.sections || []).find((s) => s.id === targetSecId) || lesson.sections?.[0];
  if (sec) {
    sec.schemaIds = Array.isArray(sec.schemaIds) ? [...sec.schemaIds, schema.id] : [schema.id];
  }
});
