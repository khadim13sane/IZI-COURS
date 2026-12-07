function buildM3Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '3eme', subjectId: 'mathematiques', series: 'Tronc commun (BFEM)',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/3eme/mathematiques', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_3EME_MATHS_PART1 = [
  buildM3Lesson({
    id: '3eme-maths-01-racine-carree',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 1 : Racine carrée',
    title: 'Racine carrée',
    description: 'Définition de √a (a ≥ 0), propriétés opératoires (√(ab) = √a × √b, √(a/b) = √a / √b), simplification a√b, suppression du radical au dénominateur (expression conjuguée) et comparaison.',
    duration: '12 h',
    tags: ['Racine carrée', 'Radicaux', 'Conjugué', 'BFEM'],
    objectives: ['Calculer et simplifier des expressions avec des racines carrées.', 'Écrire sous la forme a√b et rendre rationnel un dénominateur.', 'Résoudre x² = a selon le signe de a.'],
    prerequisites: ['Carrés parfaits et identités remarquables (4ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Définition et propriétés opératoires',
        formula: '(√a)² = a (a ≥ 0)  |  √(a²) = |a|  |  √(ab) = √a · √b  |  √(a/b) = √a / √b',
        paragraphs: [
          'Pour tout nombre réel positif ou nul a (a ≥ 0), la racine carrée √a est l’unique nombre positif dont le carré vaut a. Un nombre strictement négatif n’a jamais de racine carrée dans l’ensemble des réels.',
          'Les propriétés multiplicatives permettent de regrouper ou de séparer les radicaux sous une même racine : √(a × b) = √a × √b et √(a / b) = √a / √b (avec b > 0). En revanche, il n’existe aucune règle simple pour √(a + b).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Simplifier a√b et rendre rationnel un dénominateur',
        paragraphs: [
          'Pour écrire √N sous la forme a√b (où b est le plus petit entier possible), on décompose N en produit contenant le plus grand carré parfait possible (4, 9, 16, 25, 36, 49, 64, 81, 100...). Par exemple, √75 = √(25 × 3) = 5√3 et √72 = √(36 × 2) = 6√2.',
          'Pour supprimer un radical au dénominateur d’une fraction, on multiplie numérateur et dénominateur par √b (si le dénominateur est k√b) ou par l’expression conjuguée (pour √5 − 2, le conjugué est √5 + 2, afin d’utiliser (A − B)(A + B) = A² − B²).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Résolution de x² = a et comparaison',
        paragraphs: [
          'Pour résoudre x² = a : si a > 0, l’équation admet deux solutions opposées √a et −√a ; si a = 0, une unique solution 0 ; si a < 0, aucune solution réelle.',
          'Pour comparer deux nombres positifs comportant des racines carrées (comme 3√5 et 2√11), on compare leurs carrés : (3√5)² = 45 et (2√11)² = 44, donc 3√5 > 2√11.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Écrire √(9 + 16) = √9 + √16 = 7 alors que √25 = 5 : la racine carrée ne se distribue jamais sur l’addition ou la soustraction ! 2) Oublier la valeur absolue dans √(a²) = |a| : par exemple √((-5)²) = 5 et non -5.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Simplifier √48 :', options: ['4√3', '3√4', '16√3', '2√12'], correctIndex: 0, explanation: '√48 = √(16×3) = 4√3.' },
      { id: 'q2', question: 'Que vaut √((-5)²) ?', options: ['-5', '5', '25', '-25'], correctIndex: 1, explanation: '√(a²) = |a| = 5 (toujours positif).' },
      { id: 'q3', question: 'Quelles sont les solutions de x² = 7 ?', options: ['7 et -7', '√7 et -√7', '√7 seulement', 'Aucune'], correctIndex: 1, explanation: '7 > 0 donc deux solutions opposées : √7 et -√7.' },
      { id: 'q4', question: 'Rendre rationnel le dénominateur de 6 / √3 :', options: ['2√3', '6√3', '3√2', '2'], correctIndex: 0, explanation: '6√3 / 3 = 2√3.' }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Réduire une somme de radicaux',
        statement: 'Écrire sous la forme a√2 :\n\\[A = 3\\sqrt{8} - 5\\sqrt{18} + \\sqrt{50}\\]',
        solution: 'On extrait les carrés parfaits de chaque radical :\n\\[\\sqrt{8} = \\sqrt{4 \\times 2} = 2\\sqrt{2}\\]\n\\[\\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}\\]\n\\[\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}\\]\nOn remplace dans A :\n\\[A = 3(2\\sqrt{2}) - 5(3\\sqrt{2}) + 5\\sqrt{2} = (6 - 15 + 5)\\sqrt{2} = -4\\sqrt{2}\\]'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Supprimer un radical au dénominateur',
        statement: 'Écrire sans radical au dénominateur :\n\\[B = \\frac{3}{\\sqrt{5} - \\sqrt{2}}\\]',
        solution: 'On multiplie le numérateur et le dénominateur par l’expression conjuguée \\(\\sqrt{5} + \\sqrt{2}\\) :\n\\[B = \\frac{3(\\sqrt{5} + \\sqrt{2})}{(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2})}\\]\n\\[B = \\frac{3(\\sqrt{5} + \\sqrt{2})}{(\\sqrt{5})^2 - (\\sqrt{2})^2} = \\frac{3(\\sqrt{5} + \\sqrt{2})}{5 - 2} = \\sqrt{5} + \\sqrt{2}\\]'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Comparer deux nombres avec radicaux',
        statement: 'Comparer les deux nombres positifs \\(3\\sqrt{5}\\) et \\(2\\sqrt{11}\\).',
        solution: 'On calcule le carré de chaque nombre positif :\n\\[(3\\sqrt{5})^2 = 9 \\times 5 = 45\\]\n\\[(2\\sqrt{11})^2 = 4 \\times 11 = 44\\]\nComme \\(45 > 44\\) et que les deux nombres sont positifs, on conclut : \\(3\\sqrt{5} > 2\\sqrt{11}\\).'
      },
      {
        id: 'ex4',
        title: 'Exercice 4 : Calculer des quotients écrits en fractions',
        statement: 'Calculer les quatre quotients suivants :\n\\[\\frac{14,7}{7} \\qquad \\frac{123}{8} \\qquad \\frac{154}{11} \\qquad \\frac{18,75}{7,5}\\]',
        solution: 'On effectue chaque division étape par étape :\n\\[\\frac{14,7}{7} = 2,1\\]\n\\[\\frac{123}{8} = 15,375\\]\n\\[\\frac{154}{11} = 14\\]\n\\[\\frac{18,75}{7,5} = \\frac{187,5}{75} = 2,5\\]'
      },
      {
        id: 'ex5',
        title: 'Exercice 5 : Somme de racines carrées de fractions',
        statement: 'Calculer et simplifier :\n\\[C = \\sqrt{\\frac{49}{16}} + \\sqrt{\\frac{25}{4}}\\]',
        solution: 'On utilise \\(\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}\\) :\n\\[C = \\frac{\\sqrt{49}}{\\sqrt{16}} + \\frac{\\sqrt{25}}{\\sqrt{4}} = \\frac{7}{4} + \\frac{5}{2}\\]\nOn met au même dénominateur 4 :\n\\[C = \\frac{7}{4} + \\frac{10}{4} = \\frac{17}{4}\\]'
      },
      {
        id: 'ex6',
        title: 'Exercice 6 : Développer un carré simple',
        statement: 'Développer et réduire :\n\\[f(x) = (3x + 2)^2\\]',
        solution: 'On applique l’identité remarquable \\((a + b)^2 = a^2 + 2ab + b^2\\) avec \\(a = 3x\\) et \\(b = 2\\) :\n\\[f(x) = (3x)^2 + 2 \\times 3x \\times 2 + 2^2\\]\n\\[f(x) = 9x^2 + 12x + 4\\]'
      },
      {
        id: 'ex7',
        title: 'Exercice 7 : Développer avec une racine carrée',
        statement: 'Développer et réduire :\n\\[g(x) = (2\\sqrt{3}\\,x - 3)^2\\]',
        solution: 'On applique \\((a - b)^2 = a^2 - 2ab + b^2\\) avec \\(a = 2\\sqrt{3}\\,x\\) et \\(b = 3\\) :\n\\[g(x) = (2\\sqrt{3}\\,x)^2 - 2 \\times 2\\sqrt{3}\\,x \\times 3 + 3^2\\]\n\\[g(x) = 12x^2 - 12\\sqrt{3}\\,x + 9\\]'
      },
      {
        id: 'ex8',
        title: 'Exercice 8 : Produit de conjugués avec radicaux',
        statement: 'Développer et réduire :\n\\[h(x) = (2\\sqrt{3}\\,x - 2\\sqrt{7})(2\\sqrt{3}\\,x + 2\\sqrt{7})\\]',
        solution: 'On reconnaît \\((a - b)(a + b) = a^2 - b^2\\) :\n\\[h(x) = (2\\sqrt{3}\\,x)^2 - (2\\sqrt{7})^2\\]\n\\[h(x) = 4 \\times 3 x^2 - 4 \\times 7 = 12x^2 - 28\\]'
      },
      {
        id: 'ex9',
        title: 'Exercice 9 : Identité remarquable avec fractions (différence)',
        statement: 'Développer et réduire :\n\\[r(x) = \\left(\\frac{2}{3}x - \\frac{3}{2}\\right)^2\\]',
        solution: 'On utilise \\((a - b)^2 = a^2 - 2ab + b^2\\) :\n\\[r(x) = \\left(\\frac{2}{3}x\\right)^2 - 2 \\times \\frac{2}{3}x \\times \\frac{3}{2} + \\left(\\frac{3}{2}\\right)^2\\]\n\\[r(x) = \\frac{4}{9}x^2 - 2x + \\frac{9}{4}\\]'
      },
      {
        id: 'ex10',
        title: 'Exercice 10 : Identité remarquable avec fractions (somme)',
        statement: 'Développer et réduire :\n\\[s(x) = \\left(\\frac{3}{2} + \\frac{5}{3}x\\right)^2\\]',
        solution: 'On utilise \\((a + b)^2 = a^2 + 2ab + b^2\\) et on ordonne selon les puissances de \\(x\\) :\n\\[s(x) = \\left(\\frac{5}{3}x\\right)^2 + 2 \\times \\frac{3}{2} \\times \\frac{5}{3}x + \\left(\\frac{3}{2}\\right)^2\\]\n\\[s(x) = \\frac{25}{9}x^2 + 5x + \\frac{9}{4}\\]'
      },
      {
        id: 'ex11',
        title: 'Exercice 11 : Différence de deux carrés avec fractions',
        statement: 'Développer et réduire :\n\\[t(x) = \\left(-\\frac{4}{3}x - \\frac{3}{2}\\right)\\left(-\\frac{4}{3}x + \\frac{3}{2}\\right)\\]',
        solution: 'On applique \\((a - b)(a + b) = a^2 - b^2\\) avec \\(a = -\\frac{4}{3}x\\) et \\(b = \\frac{3}{2}\\) :\n\\[t(x) = \\left(-\\frac{4}{3}x\\right)^2 - \\left(\\frac{3}{2}\\right)^2\\]\n\\[t(x) = \\frac{16}{9}x^2 - \\frac{9}{4}\\]'
      },
      {
        id: 'ex12',
        title: 'Exercice 12 : Résoudre des équations de la forme x² = a',
        statement: 'Résoudre dans les réels :\n1) \\(x^2 = \\frac{25}{9}\\)\n2) \\(x^2 + 4 = 0\\)',
        solution: '1) Comme \\(\\frac{25}{9} > 0\\), l’équation admet deux solutions opposées :\n\\[x = \\sqrt{\\frac{25}{9}} = \\frac{5}{3} \\qquad \\text{ou} \\qquad x = -\\frac{5}{3}\\]\n2) \\(x^2 + 4 = 0\\) équivaut à \\(x^2 = -4\\). Comme un carré est toujours positif ou nul, cette équation n’a aucune solution réelle.'
      },
      {
        id: 'ex13',
        title: 'Exercice 13 : Problème géométrique (terrain à Thiès)',
        statement: 'Un jardin carré à Thiès a une aire de 75 m². Calculer la valeur exacte de son côté \\(c\\), puis son périmètre \\(P\\) sous la forme \\(a\\sqrt{3}\\).',
        solution: 'L’aire d’un carré vaut \\(c^2 = 75\\), avec \\(c > 0\\) :\n\\[c = \\sqrt{75} = \\sqrt{25 \\times 3} = 5\\sqrt{3}\\text{ m}\\]\nLe périmètre vaut donc :\n\\[P = 4 \\times c = 4 \\times 5\\sqrt{3} = 20\\sqrt{3}\\text{ m}\\]'
      },
      {
        id: 'ex14',
        title: 'Exercice 14 : Simplifier un quotient de radicaux',
        statement: 'Simplifier au maximum l’expression :\n\\[D = \\frac{\\sqrt{48} + \\sqrt{12}}{\\sqrt{3}}\\]',
        solution: 'On simplifie d’abord le numérateur en fonction de \\(\\sqrt{3}\\) :\n\\[\\sqrt{48} = \\sqrt{16 \\times 3} = 4\\sqrt{3} \\qquad \\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt{3}\\]\nOn remplace et on simplifie par \\(\\sqrt{3}\\) :\n\\[D = \\frac{4\\sqrt{3} + 2\\sqrt{3}}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{\\sqrt{3}} = 6\\]'
      }
    ],
    memo: ['√(ab) = √a·√b ; √(a²) = |a| ; jamais √(a+b) = √a + √b.', 'Dénominateur √a - b → multiplier par le conjugué √a + b.'],
    lexicon: [{ term: 'Expression conjuguée', def: 'Pour a + b, son conjugué est a - b (utile avec les radicaux grâce à a² - b²).' }]
  }),
  buildM3Lesson({
    id: '3eme-maths-02-applications-affines',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 2 : Applications affines',
    title: 'Applications affines et applications affines par intervalles',
    description: 'Définition f(x) = ax + b, sens de variation selon le signe de a, détermination de a et b à partir de deux points, représentation graphique et applications affines par intervalles (valeur absolue |x - c|).',
    duration: '10 h',
    tags: ['Application affine', 'Coefficient directeur', 'Ordonnée à l’origine', 'Intervalles'],
    objectives: ['Déterminer l’expression f(x) = ax + b connaissant deux images.', 'Étudier le sens de variation et tracer la droite représentative.', 'Exprimer |ax + b| comme application affine par intervalles.'],
    prerequisites: ['Applications linéaires f(x) = ax (4ème).'],
    diagram: 'cartesianGrid',
    sections: [
      {
        id: 'sec-1',
        title: '1. Définition, coefficient directeur et sens de variation',
        formula: 'f(x) = ax + b   |   a = (f(x2) - f(x1)) / (x2 - x1)',
        paragraphs: [
          'Une application affine f associe à tout réel x le nombre f(x) = ax + b, où a est le coefficient directeur (pente) et b est l’ordonnée à l’origine (image de 0, soit f(0) = b). Lorsque b = 0, f(x) = ax est une application linéaire.',
          'Le sens de variation dépend uniquement du signe de a : si a > 0, f est strictement croissante ; si a < 0, f est strictement décroissante ; si a = 0, f est constante. Exemple : si f(1) = 4 et f(3) = 10, alors a = (10 − 4)/(3 − 1) = 3, puis 4 = 3(1) + b donne b = 1.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Représentation graphique dans un repère',
        paragraphs: [
          'Dans un repère du plan, la représentation graphique de f(x) = ax + b est une droite passant par le point (0 ; b). Pour la tracer avec précision, il suffit de choisir deux valeurs simples de x, de calculer leurs images et de relier les deux points obtenus.',
          'Par exemple, le coût d’un forfait téléphonique au Sénégal comprenant 2 000 FCFA d’abonnement fixe puis 100 FCFA par heure se modélise par C(x) = 100x + 2 000.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Applications affines par intervalles',
        paragraphs: [
          'Une fonction comportant une valeur absolue, telle que g(x) = |x − 2| + 1, s’écrit sans barres de valeur absolue selon les intervalles déterminés par la valeur qui annule l’intérieur (ici x = 2).',
          'Pour x ≥ 2, x − 2 ≥ 0 donc g(x) = (x − 2) + 1 = x − 1 (demi-droite croissante). Pour x ≤ 2, x − 2 ≤ 0 donc g(x) = −(x − 2) + 1 = −x + 3 (demi-droite décroissante).'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Inverser le numérateur et le dénominateur dans le calcul de a = (f(x2) − f(x1)) / (x2 − x1), ou mélanger l’ordre des points entre le haut et le bas. 2) Oublier de changer tous les signes lorsqu’on enlève la valeur absolue sur l’intervalle où l’expression est négative.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Soit f(x) = -3x + 5. Quel est son sens de variation ?', options: ['Croissante', 'Décroissante (car a = -3 < 0)', 'Constante', 'Nulle'], correctIndex: 1, explanation: 'a = -3 < 0 → fonction affine décroissante.' },
      { id: 'q2', question: 'Si f(1) = 4 et f(3) = 10, quel est le coefficient directeur a ?', options: ['3', '6', '2', '7'], correctIndex: 0, explanation: 'a = (10 - 4) / (3 - 1) = 6 / 2 = 3.' },
      { id: 'q3', question: 'Quelle est l’ordonnée à l’origine de g(x) = 2x - 7 ?', options: ['2', '-7', '7/2', '0'], correctIndex: 1, explanation: 'g(0) = -7.' },
      { id: 'q4', question: 'Pour x < 3, comment s’écrit |x - 3| sans valeur absolue ?', options: ['x - 3', '3 - x', 'x + 3', '-x - 3'], correctIndex: 1, explanation: 'Si x < 3, x - 3 < 0 donc |x - 3| = -(x - 3) = 3 - x.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Retrouver f(x)', statement: 'Trouver l’application affine f telle que f(-1) = 5 et f(2) = -4.', solution: 'a = (-4 - 5) / (2 - (-1)) = -9 / 3 = -3. Puis 5 = -3(-1) + b → b = 2. Donc f(x) = -3x + 2.' },
      { id: 'ex2', title: 'Exercice 2 : Valeur absolue', statement: 'Écrire h(x) = |2x - 6| par intervalles.', solution: 'Pour x ≥ 3 : h(x) = 2x - 6. Pour x ≤ 3 : h(x) = -2x + 6.' },
      { id: 'ex3', title: 'Exercice 3 : Problème de tarif', statement: 'Un abonnement coûte 2 000 FCFA puis 100 FCFA par heure. Exprimer C(x).', solution: 'C(x) = 100x + 2 000.' }
    ],
    memo: ['f(x) = ax + b ; a = (f(x2)-f(x1))/(x2-x1).', '|u| = u si u ≥ 0, et -u si u ≤ 0.'],
    lexicon: [{ term: 'Ordonnée à l’origine', def: 'Valeur b = f(0) où la droite coupe l’axe vertical.' }]
  }),
  buildM3Lesson({
    id: '3eme-maths-03-equations-inequations',
    part: 'Partie 1 : Activités numériques',
    chapter: 'Chapitre 3 : Équations et inéquations (1 inconnue)',
    title: 'Équations et inéquations à une inconnue',
    description: 'Équations avec valeur absolue |ax + b| = c, équations se ramenant au produit nul après factorisation, et inéquations produit (ax + b)(cx + d) ≥ 0 par tableau de signes.',
    duration: '10 h',
    tags: ['Équations', 'Valeur absolue', 'Tableau de signes', 'BFEM'],
    objectives: ['Résoudre |ax + b| = c et |ax + b| ≤ c.', 'Factoriser pour résoudre des équations de degré 2.', 'Dresser un tableau de signes pour résoudre une inéquation-produit.'],
    prerequisites: ['Factorisation et inéquations du 1er degré (4ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Équations et inéquations avec valeur absolue',
        paragraphs: [
          'La valeur absolue |X| représente la distance entre X et 0 sur la droite graduée : elle est donc toujours positive ou nulle. Pour tout réel c > 0, l’équation |X| = c équivaut à deux cas : X = c ou X = −c (si c < 0, il n’y a aucune solution).',
          'De même, l’inéquation |X| ≤ c (avec c ≥ 0) signifie que −c ≤ X ≤ c, tandis que |X| ≥ c signifie que X ≤ −c ou X ≥ c. Exemple : |x − 4| = 3 donne x − 4 = 3 (x = 7) ou x − 4 = −3 (x = 1).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Équations se ramenant au produit nul',
        paragraphs: [
          'Pour résoudre une équation du second degré au programme de 3ème, on rassemble tous les termes dans le premier membre pour obtenir « Expression = 0 », puis on factorise à l’aide d’un facteur commun ou de l’identité remarquable A² − B² = (A − B)(A + B).',
          'On applique ensuite la propriété du produit nul : A × B = 0 équivaut à A = 0 ou B = 0. Exemple : (x − 1)² − 9 = 0 se factorise en (x − 1 − 3)(x − 1 + 3) = (x − 4)(x + 2) = 0, d’où S = {−2 ; 4}.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Signe de ax + b et inéquation-produit',
        paragraphs: [
          'L’expression affine ax + b (avec a ≠ 0) s’annule en x = −b/a. Elle est du signe de a à droite de −b/a (pour x > −b/a) et du signe contraire de a à gauche (pour x < −b/a).',
          'Pour résoudre une inéquation-produit du type (ax + b)(cx + d) ≥ 0, on place les deux racines dans l’ordre croissant sur la première ligne d’un tableau de signes, on remplit le signe de chaque facteur, puis on applique la règle des signes d’un produit sur la dernière ligne.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Développer une équation comme (2x + 1)(x − 3) = 0 au lieu de la laisser factorisée : on perd l’accès immédiat au produit nul ! 2) Oublier de changer le sens de l’inégalité lorsqu’on divise ou multiplie par un nombre négatif. 3) Mal ordonner les deux racines dans le tableau de signes.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelles sont les solutions de |x - 4| = 3 ?', options: ['7 seulement', '1 et 7', '-1 et 7', 'Aucune'], correctIndex: 1, explanation: 'x - 4 = 3 → 7 ; x - 4 = -3 → 1.' },
      { id: 'q2', question: 'Résoudre (x - 1)² - 9 = 0 :', options: ['-2 et 4', '1 et 9', '-8 et 10', '4 seulement'], correctIndex: 0, explanation: '(x - 1 - 3)(x - 1 + 3) = (x - 4)(x + 2) = 0 → x = 4 ou x = -2.' },
      { id: 'q3', question: 'Pour quelle valeur s’annule 2x + 6 ?', options: ['3', '-3', '6', '-6'], correctIndex: 1, explanation: '2x + 6 = 0 → x = -3.' },
      { id: 'q4', question: 'Résoudre |x| ≤ 5 :', options: ['-5 ≤ x ≤ 5', 'x ≤ -5', 'x ≥ 5', 'x = 5'], correctIndex: 0, explanation: 'La distance à zéro est au plus 5 : x ∈ [-5 ; 5].' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Factoriser et résoudre', statement: 'Résoudre (2x + 1)² - (x - 3)² = 0.', solution: '[(2x+1)-(x-3)][(2x+1)+(x-3)] = (x + 4)(3x - 2) = 0 → S = {-4 ; 2/3}.' },
      { id: 'ex2', title: 'Exercice 2 : Tableau de signes', statement: 'Résoudre (x - 2)(x + 3) ≤ 0.', solution: 'Racines -3 et 2. Produit négatif entre les racines : S = [-3 ; 2].' },
      { id: 'ex3', title: 'Exercice 3 : Valeur absolue', statement: 'Résoudre |2x - 1| = 5.', solution: '2x - 1 = 5 → x = 3 ; ou 2x - 1 = -5 → x = -2. S = {-2 ; 3}.' }
    ],
    memo: ['|X| = c (c > 0) ↔ X = c ou X = -c.', 'Tableau de signes : signe de a à droite de la racine -b/a.'],
    lexicon: [{ term: 'Tableau de signes', def: 'Tableau récapitulant le signe d’expressions affines et de leur produit selon les intervalles de x.' }]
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
