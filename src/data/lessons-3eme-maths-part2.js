function buildM3Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '3eme', subjectId: 'mathematiques', series: 'Tronc commun (BFEM)',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_3EME_MATHS_PART2 = [
  buildM3Lesson({
    id: '3eme-maths-07-thales',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 7 : Théorème de Thalès',
    title: 'Théorème de Thalès',
    description: 'Configurations de Thalès (triangle et papillon), théorème direct pour calculer des longueurs, réciproque et contraposée pour démontrer le parallélisme, et partage d’un segment.',
    duration: '9 h',
    tags: ['Thalès', 'Parallélisme', 'Rapports égaux', 'BFEM'],
    objectives: ['Calculer une longueur avec le théorème de Thalès.', 'Démontrer que deux droites sont parallèles (réciproque) ou non parallèles (contraposée).'],
    prerequisites: ['Droite des milieux (4ème) et produit en croix.'],
    diagram: 'thalesTriangle',
    sections: [
      {
        id: 'sec-1',
        title: '1. Théorème direct de Thalès',
        formula: 'AM / AB = AN / AC = MN / BC',
        paragraphs: [
          'Soient (BM) et (CN) deux droites sécantes en A. Si les droites (MN) et (BC) sont parallèles, alors les longueurs des côtés des triangles AMN et ABC sont proportionnelles : AM / AB = AN / AC = MN / BC.',
          'Ce théorème est valable aussi bien lorsque M ∈ [AB] et N ∈ [AC] (configuration emboîtée du triangle) que lorsque A est situé entre M et B et entre N et C (configuration papillon). Exemple : si AM = 3 cm, AB = 9 cm et BC = 12 cm, alors MN / 12 = 3 / 9 = 1 / 3, d’où MN = 4 cm.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Réciproque et contraposée du théorème de Thalès',
        paragraphs: [
          'La réciproque sert à démontrer que deux droites sont parallèles : si les points A, M, B d’une part et A, N, C d’autre part sont alignés dans le même ordre, et si AM / AB = AN / AC (en valeurs exactes, sans arrondi), alors (MN) // (BC).',
          'À l’inverse, la contraposée sert à prouver que deux droites ne sont pas parallèles : si AM / AB ≠ AN / AC, alors (MN) et (BC) sont sécantes.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Construction : partager un segment en n parts égales',
        paragraphs: [
          'Pour partager un segment [AB] en n parts égales sans règle graduée, on trace une demi-droite auxiliaire [Ax) non alignée avec (AB), on y reporte au compas n segments consécutifs de même longueur jusqu’au point C_n, puis on trace (C_n B) et ses parallèles passant par les points intermédiaires.',
          'D’après le théorème de Thalès, les intersections obtenues sur [AB] découpent exactement ce segment en n parties égales.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Dans la réciproque, comparer deux rapports avec des valeurs décimales arrondies (ex. : 0,67 = 0,67) : il faut toujours utiliser des fractions simplifiées ou les produits en croix exacts ! 2) Oublier de préciser que les points sont alignés dans le même ordre avant de conclure au parallélisme.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Dans ABC, M ∈ [AB], N ∈ [AC] et (MN) // (BC). AM = 3, AB = 9, BC = 12. Que vaut MN ?', options: ['4', '36', '6', '3'], correctIndex: 0, explanation: 'MN / 12 = 3 / 9 = 1/3 → MN = 4.' },
      { id: 'q2', question: 'Pour appliquer la réciproque de Thalès, il faut vérifier l’égalité de deux rapports ET :', options: ['L’alignement des points dans le même ordre', 'Un angle droit', 'Un cercle', 'Des longueurs entières'], correctIndex: 0, explanation: 'L’ordre d’alignement est indispensable.' },
      { id: 'q3', question: 'Si AM / AB = 2/5 et AN / AC = 3/7, alors les droites (MN) et (BC) sont :', options: ['Parallèles', 'Non parallèles (sécantes)', 'Confondues', 'Perpendiculaires'], correctIndex: 1, explanation: '2/5 = 14/35 ≠ 15/35 = 3/7 → pas parallèles.' },
      { id: 'q4', question: 'Le théorème de Thalès s’applique aussi lorsque A est entre M et B (configuration papillon) ?', options: ['Oui', 'Non', 'Seulement si AM = AB', 'Seulement dans un carré'], correctIndex: 0, explanation: 'Les deux configurations (emboîtée et papillon) obéissent au même théorème.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer deux longueurs', statement: 'M ∈ [AB], N ∈ [AC], (MN) // (BC). AM = 4, AB = 10, AC = 15, MN = 6. Calculer AN et BC.', solution: '4/10 = AN/15 = 6/BC → AN = 6 et BC = 15.' },
      { id: 'ex2', title: 'Exercice 2 : Réciproque', statement: 'A, M, B et A, N, C alignés dans le même ordre avec AM = 6, AB = 9, AN = 8, AC = 12. (MN) // (BC) ?', solution: 'AM/AB = 6/9 = 2/3 ; AN/AC = 8/12 = 2/3. Égalité + même ordre → (MN) // (BC).' },
      { id: 'ex3', title: 'Exercice 3 : Papillon', statement: '(BC) // (DE), A intersection de (BD) et (CE), AB = 3, AD = 6, BC = 4. Calculer DE.', solution: 'AB/AD = BC/DE → 3/6 = 4/DE → DE = 8.' }
    ],
    memo: ['(MN) // (BC) → AM/AB = AN/AC = MN/BC.', 'Réciproque : égalité des rapports + même ordre → parallélisme.'],
    lexicon: [{ term: 'Configuration papillon', def: 'Configuration de Thalès où le sommet commun A est situé entre les deux droites parallèles.' }]
  }),
  buildM3Lesson({
    id: '3eme-maths-08-trigonometrie',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 8 : Trigonométrie',
    title: 'Relations trigonométriques dans un triangle rectangle',
    description: 'Cosinus, sinus et tangente d’un angle aigu dans un triangle rectangle, relation fondamentale cos²α + sin²α = 1, angles remarquables (30°, 45°, 60°) et calcul de longueurs/angles.',
    duration: '7 h',
    tags: ['Trigonométrie', 'Cosinus', 'Sinus', 'Tangente', 'BFEM'],
    objectives: ['Calculer une longueur ou la mesure d’un angle aigu dans un triangle rectangle avec cos, sin, tan.', 'Utiliser cos²α + sin²α = 1, tan α = sin α / cos α et les valeurs exactes de 30°, 45°, 60°.'],
    prerequisites: ['Théorème de Pythagore (4ème).'],
    diagram: 'trigTriangle',
    sections: [
      {
        id: 'sec-1',
        title: '1. Définitions dans le triangle rectangle (SOH-CAH-TOA)',
        formula: 'cos(C) = adj / hyp  |  sin(C) = opp / hyp  |  tan(C) = opp / adj',
        paragraphs: [
          'Dans un triangle rectangle, l’hypoténuse est toujours le côté opposé à l’angle droit (le plus long). Pour un angle aigu α, on distingue le côté adjacent (qui forme l’angle α avec l’hypoténuse) et le côté opposé (situé en face de α).',
          'Comme l’hypoténuse est plus grande que les deux autres côtés, le sinus et le cosinus d’un angle aigu sont toujours compris strictement entre 0 et 1. Exemple : dans ABC rectangle en A, si BC = 10 cm et mes(C) = 30°, alors AB = BC × sin(30°) = 10 × 0,5 = 5 cm.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Relations fondamentales et angles complémentaires',
        formula: 'cos²α + sin²α = 1   |   tan α = sin α / cos α   |   Si α + β = 90°, sin α = cos β',
        paragraphs: [
          'La relation cos²α + sin²α = 1 découle directement du théorème de Pythagore et permet de calculer sin α connaissant cos α (ou inversement) sans connaître les longueurs du triangle.',
          'Par ailleurs, deux angles aigus complémentaires (α + β = 90°) échangent leur sinus et leur cosinus : par exemple, sin(30°) = cos(60°) = 1/2.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Valeurs remarquables (30°, 45°, 60°)',
        paragraphs: [
          'Au BFEM, les valeurs exactes des angles remarquables 30°, 45° et 60° doivent être connues par cœur pour répondre sans calculatrice et conserver des racines carrées exactes.',
          'Le tableau ci-dessous résume ces valeurs indispensables pour résoudre rapidement les exercices de trigonométrie.'
        ],
        table: { headers: ['Angle α', '30°', '45°', '60°'], rows: [['sin α', '1/2', '√2 / 2', '√3 / 2'], ['cos α', '√3 / 2', '√2 / 2', '1/2'], ['tan α', '√3 / 3', '1', '√3']] },
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Appliquer cos, sin ou tan dans un triangle qui n’est pas rectangle ! Il faut toujours justifier d’abord que le triangle est rectangle. 2) Confondre côté adjacent et côté opposé en changeant d’angle aigu. 3) Utiliser la calculatrice en mode radians au lieu de degrés (DEG).' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Dans ABC rectangle en A, sin(B) vaut :', options: ['AB / BC', 'AC / BC', 'AC / AB', 'BC / AC'], correctIndex: 1, explanation: 'sin(B) = côté opposé AC / hypoténuse BC.' },
      { id: 'q2', question: 'Si cos(α) = 0,6 (α aigu), que vaut sin(α) ?', options: ['0,4', '0,8', '0,36', '0,64'], correctIndex: 1, explanation: 'sin²α = 1 - 0,36 = 0,64 → sin α = 0,8.' },
      { id: 'q3', question: 'Que vaut cos(60°) ?', options: ['√3 / 2', '1/2', '√2 / 2', '1'], correctIndex: 1, explanation: 'cos(60°) = sin(30°) = 1/2.' },
      { id: 'q4', question: 'Que vaut tan(45°) ?', options: ['0', '1', '√3', '1/2'], correctIndex: 1, explanation: 'Dans un triangle rectangle isocèle (45°), opp = adj donc tan(45°) = 1.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer un côté', statement: 'ABC est rectangle en A avec BC = 10 cm et mes(C) = 30°. Calculer AB et AC (exact).', solution: 'AB = BC·sin(30°) = 10 × 1/2 = 5 cm. AC = BC·cos(30°) = 10 × √3/2 = 5√3 cm.' },
      { id: 'ex2', title: 'Exercice 2 : Trouver un angle', statement: 'MNP est rectangle en M avec MN = 4 cm et MP = 4√3 cm. Calculer tan(N) et en déduire mes(N).', solution: 'tan(N) = MP / MN = √3 → mes(N) = 60°.' },
      { id: 'ex3', title: 'Exercice 3 : Identité', statement: 'Si sin α = 5/13 (α aigu), calculer cos α et tan α.', solution: 'cos²α = 1 - 25/169 = 144/169 → cos α = 12/13 ; tan α = (5/13)/(12/13) = 5/12.' }
    ],
    memo: ['SOH-CAH-TOA : sin = opp/hyp, cos = adj/hyp, tan = opp/adj.', 'cos²α + sin²α = 1 ; sin(30°)=cos(60°)=1/2 ; tan(45°)=1.'],
    lexicon: [{ term: 'Cosinus', def: 'Rapport de la longueur du côté adjacent à l’angle aigu sur celle de l’hypoténuse.' }]
  }),
  buildM3Lesson({
    id: '3eme-maths-09-angle-inscrit',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 9 : Angle inscrit',
    title: 'Angle inscrit',
    description: 'Angle inscrit et angle au centre interceptant le même arc, théorème de l’angle au centre ($\\widehat{AOB} = 2\\widehat{AMB}$), égalité de deux angles inscrits et quadrilatère inscriptible.',
    duration: '6 h',
    tags: ['Angle inscrit', 'Angle au centre', 'Cercle', 'BFEM'],
    objectives: ['Reconnaître un angle inscrit et l’angle au centre associé à un même arc.', 'Calculer des mesures d’angles avec $\\widehat{AOB} = 2\\widehat{AMB}$ et l’égalité des angles inscrits interceptant le même arc.'],
    prerequisites: ['Angles et triangle inscrit dans un demi-cercle (4ème).'],
    diagram: 'inscribedAngle',
    sections: [
      {
        id: 'sec-1',
        title: '1. Angle inscrit et angle au centre associé',
        formula: 'mes(AOB) = 2 × mes(AMB)',
        paragraphs: [
          'Sur un cercle de centre O, un angle inscrit AMB a son sommet M sur le cercle et ses côtés [MA) et [MB) coupent le cercle en A et B. L’angle au centre AOB (dont le sommet est le centre O) intercepte le même arc AB et est appelé angle au centre associé.',
          'Théorème fondamental : dans un cercle, la mesure d’un angle au centre est le double de celle de tout angle inscrit interceptant le même arc. Exemple : si mes(AMB) = 38°, alors mes(AOB) = 2 × 38° = 76°.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Deux conséquences majeures sur le cercle',
        paragraphs: [
          '1) Deux angles inscrits qui interceptent le même arc AB ont exactement la même mesure : mes(AMB) = mes(ANB) = (1/2) mes(AOB), car ils valent tous deux la moitié du même angle au centre.',
          '2) Cas particulier du diamètre : si [AB] est un diamètre du cercle, l’angle au centre plat mesure 180°, donc tout angle inscrit AMB vaut 180° / 2 = 90° : le triangle ABM est rectangle en M.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Quadrilatère inscrit dans un cercle',
        paragraphs: [
          'Lorsque quatre points A, B, C, D appartiennent à un même cercle dans cet ordre, le quadrilatère ABCD est dit inscriptible et ses angles opposés sont supplémentaires : mes(A) + mes(C) = 180° et mes(B) + mes(D) = 180°.',
          'Exemple : si mes(A) = 72°, alors l’angle opposé C mesure 180° − 72° = 108°.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Appliquer mes(AOB) = 2 × mes(AMB) à deux angles qui n’interceptent pas le même arc (bien vérifier si M est sur le grand arc ou sur le petit arc AB). 2) Confondre le facteur 2 : c’est toujours l’angle au centre qui est le double de l’angle inscrit, jamais l’inverse !' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Sur un cercle de centre O, l’angle inscrit AMB mesure 38°. Combien mesure l’angle au centre AOB ?', options: ['19°', '38°', '76°', '142°'], correctIndex: 2, explanation: 'AOB = 2 × 38° = 76°.' },
      { id: 'q2', question: 'L’angle au centre AOB mesure 110°. Combien mesure tout angle inscrit AMB interceptant le même petit arc AB ?', options: ['55°', '110°', '220°', '70°'], correctIndex: 0, explanation: 'AMB = 110° / 2 = 55°.' },
      { id: 'q3', question: 'Si M et N sont sur le même grand arc AB d’un cercle, alors les angles AMB et ANB :', options: ['Sont supplémentaires', 'Ont la même mesure', 'Mesurent 90°', 'Sont complémentaires'], correctIndex: 1, explanation: 'Ils interceptent le même arc AB : ils sont égaux.' },
      { id: 'q4', question: 'ABCD est inscrit dans un cercle et mes(A) = 72°. Combien mesure l’angle opposé C ?', options: ['72°', '18°', '108°', '144°'], correctIndex: 2, explanation: 'Angles opposés supplémentaires : 180° - 72° = 108°.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calcul d’angles', statement: 'A, B, C sont sur C(O ; r) avec mes(AOB) = 84° (C sur le grand arc AB). Calculer mes(ACB).', solution: 'mes(ACB) = 84° / 2 = 42°.' },
      { id: 'ex2', title: 'Exercice 2 : Triangle équilatéral inscrit', statement: 'ABC est un triangle équilatéral inscrit dans C(O ; r). Calculer mes(AOB).', solution: 'mes(ACB) = 60°, donc mes(AOB) = 2 × 60° = 120°.' },
      { id: 'ex3', title: 'Exercice 3 : Bissectrice', statement: 'M est le milieu de l’arc AB (ne contenant pas C). Que dire de [CM) pour l’angle ACB ?', solution: 'Les arcs AM et MB étant égaux, les angles inscrits ACM et MCB sont égaux : [CM) est la bissectrice de ACB.' }
    ],
    memo: ['Angle au centre = 2 × angle inscrit (même arc).', 'Angles inscrits sur le même arc = égaux ; quadrilatère inscrit → angles opposés supplémentaires.'],
    lexicon: [{ term: 'Angle inscrit', def: 'Angle dont le sommet appartient à un cercle et dont les côtés sont des cordes (ou une corde et une tangente).' }]
  }),
  buildM3Lesson({
    id: '3eme-maths-10-vecteurs',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 10 : Vecteurs',
    title: 'Vecteurs',
    description: 'Multiplication d’un vecteur par un réel $k\\cdot\\vec{AB}$, colinéarité de deux vecteurs (alignement de trois points et parallélisme de deux droites) et calculs vectoriels.',
    duration: '8 h',
    tags: ['Vecteurs', 'Colinéarité', 'Alignement', 'Parallélisme'],
    objectives: ['Construire $k\\cdot\\vec{u}$ et utiliser les propriétés de distributivité.', 'Démontrer que deux droites sont parallèles ou que trois points sont alignés par colinéarité ($\\vec{v} = k\\cdot\\vec{u}$).'],
    prerequisites: ['Translation, égalité de vecteurs et Chasles (4ème).'],
    diagram: 'vectorTranslation',
    sections: [
      {
        id: 'sec-1',
        title: '1. Produit d’un vecteur par un nombre réel k',
        paragraphs: [
          'Soit k un nombre réel non nul et vect(AB) un vecteur non nul. Le vecteur k·vect(AB) possède toujours la même direction que vect(AB), le même sens si k > 0 (ou le sens contraire si k < 0), et pour norme (longueur) |k| × AB.',
          'Exemple : si AB = 6 cm et vect(CD) = −0,5 vect(AB), alors les droites (CD) et (AB) sont parallèles, vect(CD) est de sens opposé à vect(AB), et la longueur CD vaut |−0,5| × 6 = 3 cm.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Vecteurs colinéaires : parallélisme et alignement',
        formula: 'vect(CD) = k · vect(AB)  ↔  (AB) // (CD)   |   vect(AC) = k · vect(AB)  ↔  A, B, C alignés',
        paragraphs: [
          'Deux vecteurs non nuls sont colinéaires s’ils ont la même direction, c’est-à-dire s’il existe un réel k tel que vect(v) = k·vect(u). Le vecteur nul vect(0) est colinéaire à tout vecteur.',
          'Cette notion est l’outil roi pour démontrer en géométrie vectorielle que deux droites (AB) et (CD) sont parallèles, ou que trois points A, B, C sont alignés (deux vecteurs colinéaires ayant un point commun A).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Traduction vectorielle du milieu et calculs avec Chasles',
        paragraphs: [
          'Dire que I est le milieu du segment [AB] équivaut à écrire vect(AB) = 2 vect(AI), ou encore vect(IA) + vect(IB) = vect(0).',
          'En combinant la relation de Chasles (vect(AB) + vect(BC) = vect(AC)) et la distributivité k(vect(u) + vect(v)) = k·vect(u) + k·vect(v), on démontre facilement la propriété de la droite des milieux : vect(IJ) = (1/2) vect(BC).'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Donner une longueur négative lorsque k < 0 (une longueur est toujours positive : |k| × AB). 2) Confondre égalité vectorielle vect(AB) = vect(DC) (parallélogramme ABCD, attention à l’ordre des lettres !) et égalité de longueurs AB = DC.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Si vect(EF) = -3 vect(AB), alors les droites (EF) et (AB) sont :', options: ['Perpendiculaires', 'Parallèles', 'Sécantes à 60°', 'Confondues'], correctIndex: 1, explanation: 'vect(EF) et vect(AB) sont colinéaires → droites parallèles.' },
      { id: 'q2', question: 'Si vect(AM) = (2/3) vect(AB), que peut-on conclure pour A, M, B ?', options: ['Ils forment un triangle équilatéral', 'Ils sont alignés', 'M est le milieu de [AB]', 'AB = AM'], correctIndex: 1, explanation: 'Même point A et vecteurs colinéaires → points alignés.' },
      { id: 'q3', question: 'Simplifier 2 vect(AB) + 3 vect(AB) - vect(AB) :', options: ['4 vect(AB)', '5 vect(AB)', '6 vect(AB)', 'vect(0)'], correctIndex: 0, explanation: '(2 + 3 - 1) vect(AB) = 4 vect(AB).' },
      { id: 'q4', question: 'Si AB = 6 cm et vect(CD) = -0,5 vect(AB), combien mesure CD ?', options: ['-3 cm', '3 cm', '12 cm', '6 cm'], correctIndex: 1, explanation: 'Une longueur est positive : |-0,5| × 6 = 3 cm.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Démontrer un alignement', statement: 'On donne vect(AE) = 2 vect(AB) + vect(BC) et vect(AF) = vect(AB) + vect(AC). Montrer que A, E, F sont alignés.', solution: 'vect(AE) = vect(AB) + (vect(AB) + vect(BC)) = vect(AB) + vect(AC) = vect(AF), donc E = F (cas particulier d’alignement).' },
      { id: 'ex2', title: 'Exercice 2 : Droite des milieux vectorielle', statement: 'I milieu de [AB] et J milieu de [AC]. Montrer par Chasles que vect(IJ) = (1/2) vect(BC).', solution: 'vect(IJ) = vect(IA) + vect(AJ) = (1/2) vect(BA) + (1/2) vect(AC) = (1/2) vect(BC).' },
      { id: 'ex3', title: 'Exercice 3 : Sens contraire', statement: 'Si vect(MN) = -2 vect(PQ), comparer leurs sens et longueurs.', solution: 'Sens contraires et MN = 2 × PQ.' }
    ],
    memo: ['k·vect(u) : même sens si k > 0, contraire si k < 0, longueur |k|·u.', 'Colinéarité ↔ parallélisme (ou alignement si point commun).'],
    lexicon: [{ term: 'Vecteurs colinéaires', def: 'Vecteurs ayant la même direction (l’un s’écrit k fois l’autre).' }]
  }),
  buildM3Lesson({
    id: '3eme-maths-11-transformations',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 11 : Transformations du plan',
    title: 'Transformations du plan',
    description: 'Bilan des isométries (symétrie axiale, symétrie centrale, translation, rotation) : conservation des longueurs, angles et aires, et composée de deux symétries ou deux translations.',
    duration: '8 h',
    tags: ['Isométries', 'Symétries', 'Translation', 'Rotation'],
    objectives: ['Reconnaître l’image d’une figure par chacune des quatre transformations du collège.', 'Déterminer la transformation résultant de deux symétries orthogonales d’axes parallèles (translation) ou sécants (rotation), ou de deux symétries centrales (translation).'],
    prerequisites: ['Symétries (6e/5e), translation et rotation (4e).'],
    diagram: 'centralSymmetry',
    sections: [
      {
        id: 'sec-1',
        title: '1. Les quatre isométries du collège',
        paragraphs: [
          'Une isométrie est une transformation géométrique du plan qui conserve toutes les longueurs. Les quatre transformations étudiées au collège — symétrie orthogonale (d’axe d), symétrie centrale (de centre O), translation (de vecteur u) et rotation (de centre O et d’angle α) — sont toutes des isométries.',
          'Par conséquent, elles conservent aussi l’alignement des points, le parallélisme, la perpendicularité, les mesures d’angles géométriques et les aires des figures.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Enchaîner deux transformations (composées)',
        paragraphs: [
          'En 3ème, on étudie le résultat obtenu lorsqu’on applique successivement deux transformations (composée). En particulier, deux symétries centrales successives de centres I puis J équivalent à une translation de vecteur 2·vect(IJ).',
          'Le tableau suivant récapitule les composées au programme du BFEM, très utilisées dans les exercices de géométrie.'
        ],
        table: { headers: ['Transformations enchaînées', 'Transformation résultante'], rows: [['Translation(u) suivie de Translation(v)', 'Translation de vecteur u + v'], ['Symétrie centrale(I) suivie de Symétrie centrale(J)', 'Translation de vecteur 2·vect(IJ)'], ['Symétrie axiale(d1) suivie de Symétrie axiale(d2) avec d1 // d2', 'Translation orthogonale de vecteur 2·vect(HH’)'], ['Symétrie axiale(d1) suivie de Symétrie axiale(d2) sécantes en O', 'Rotation de centre O et d’angle 2·(d1, d2)']] }
      },
      {
        id: 'sec-3',
        title: '3. Méthode d’identification sur figure',
        paragraphs: [
          'Pour reconnaître une transformation sur une figure ou un pavage (comme les motifs géométriques des tissus ou mosaïques), on observe d’abord l’orientation et la position de la figure image.',
          'Si la figure a simplement glissé sans tourner, c’est une translation ; si elle est retournée comme dans un miroir, c’est une symétrie axiale ; si elle a fait un demi-tour (180°), c’est une symétrie centrale ; si elle a tourné d’un autre angle autour d’un point fixe, c’est une rotation.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Oublier le facteur 2 dans la composée de deux symétries (translation de vecteur 2·vect(IJ), rotation d’angle double). 2) Confondre symétrie centrale (demi-tour qui conserve l’orientation) et symétrie axiale (effet miroir qui retourne la figure).' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'La composée de deux symétries centrales de centres distincts I et J est :', options: ['Une symétrie centrale', 'Une translation de vecteur 2·vect(IJ)', 'Une rotation de 90°', 'Une symétrie axiale'], correctIndex: 1, explanation: 'S_J o S_I = translation de vecteur 2·vect(IJ).' },
      { id: 'q2', question: 'La composée de deux symétries axiales d’axes perpendiculaires en O est :', options: ['Une translation', 'Une symétrie centrale de centre O (rotation de 180°)', 'Une rotation de 90°', 'L’identité'], correctIndex: 1, explanation: 'Angle 2 × 90° = 180°, soit la symétrie centrale de centre O.' },
      { id: 'q3', question: 'La composée de deux translations de vecteurs vect(AB) et vect(BC) est :', options: ['La translation de vecteur vect(AC)', 'Une rotation', 'Une symétrie centrale', 'Le vecteur nul'], correctIndex: 0, explanation: 'Par la relation de Chasles : vect(AB) + vect(BC) = vect(AC).' },
      { id: 'q4', question: 'Laquelle de ces transformations « retourne » l’orientation d’une figure (comme un miroir) ?', options: ['La translation', 'La symétrie orthogonale (axiale)', 'La rotation', 'La symétrie centrale'], correctIndex: 1, explanation: 'Seule la symétrie axiale inverse l’orientation du plan.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Deux symétries centrales', statement: 'I et J sont deux points distants de 3 cm. A’ est le symétrique de A par rapport à I, et A’’ le symétrique de A’ par rapport à J. Quelle est la distance AA’’ ?', solution: 'vect(AA’’) = 2 vect(IJ), donc AA’’ = 2 × 3 = 6 cm.' },
      { id: 'ex2', title: 'Exercice 2 : Axes parallèles', statement: '(d1) et (d2) sont parallèles et distantes de 4 cm. On effectue la symétrie par rapport à (d1) puis par rapport à (d2). De combien glisse la figure ?', solution: 'Elle subit une translation perpendiculaire aux axes de longueur 2 × 4 = 8 cm.' },
      { id: 'ex3', title: 'Exercice 3 : Pavage / Frise', statement: 'Un motif de carré tourne de 90° autour d’un sommet O quatre fois. Que retrouve-t-on ?', solution: '4 × 90° = 360° : on revient sur le motif de départ.' }
    ],
    memo: ['Isométries = conservent longueurs, angles et aires.', '2 symétries centrales (I puis J) = translation 2·vect(IJ).', '2 symétries axiales d’axes parallèles = translation ; d’axes sécants en O = rotation d’angle double.'],
    lexicon: [{ term: 'Isométrie', def: 'Transformation géométrique qui conserve les longueurs.' }]
  }),
  buildM3Lesson({
    id: '3eme-maths-12-reperage',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 12 : Repérage dans le plan',
    title: 'Repérage dans le plan',
    description: 'Coordonnées d’un vecteur $\\vec{AB}(x_B - x_A \\,;\\, y_B - y_A)$, coordonnées du milieu, distance $AB$ dans un repère orthonormé, condition de colinéarité ($xy’ - x’y = 0$) et équation réduite de droite $y = mx + p$.',
    duration: '12 h',
    tags: ['Coordonnées', 'Distance', 'Colinéarité', 'Équation de droite', 'BFEM'],
    objectives: ['Calculer les coordonnées d’un vecteur, d’un milieu et la distance entre deux points en repère orthonormé.', 'Tester la colinéarité (xy’ - x’y = 0) et l’orthogonalité (xx’ + yy’ = 0).', 'Déterminer l’équation d’une droite (passant par 2 points, parallèle ou perpendiculaire).'],
    prerequisites: ['Repère du plan, Pythagore et applications affines.'],
    diagram: 'cartesianGrid',
    sections: [
      {
        id: 'sec-1',
        title: '1. Vecteur, milieu et distance en repère orthonormé',
        formula: 'vect(AB) (xB - xA ; yB - yA)  |  I((xA+xB)/2 ; (yA+yB)/2)  |  AB = √((xB-xA)² + (yB-yA)²)',
        paragraphs: [
          'Dans un repère (O, I, J), les coordonnées du vecteur vect(AB) s’obtiennent en soustrayant les coordonnées du point de départ A à celles du point d’arrivée B : (xB − xA ; yB − yA). Le milieu I de [AB] a pour coordonnées la moyenne des abscisses et la moyenne des ordonnées.',
          'La formule de la distance AB = √((xB − xA)² + (yB − yA)²) n’est valable que dans un repère orthonormé. Exemple : pour A(1 ; −2) et B(5 ; 1), vect(AB) a pour coordonnées (4 ; 3) et AB = √(4² + 3²) = √25 = 5.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Colinéarité et orthogonalité analytiques',
        formula: 'Colinéaires : x·y’ - x’·y = 0   |   Orthogonaux : x·x’ + y·y’ = 0',
        paragraphs: [
          'Soient deux vecteurs vect(u)(x ; y) et vect(v)(x’ ; y’). Ils sont colinéaires (même direction, donc droites parallèles ou points alignés) si et seulement si leur déterminant est nul : x·y’ − x’·y = 0.',
          'En repère orthonormé, ils sont orthogonaux (directions perpendiculaires) si et seulement si x·x’ + y·y’ = 0. Par exemple, vect(u)(3 ; −2) et vect(v)(4 ; 6) vérifient 3×4 + (−2)×6 = 0 : ils sont orthogonaux.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Équations réduites de droites',
        paragraphs: [
          'Toute droite non parallèle à l’axe des ordonnées admet une équation réduite de la forme y = mx + p, où m = (yB − yA) / (xB − xA) est le coefficient directeur et p l’ordonnée à l’origine (une droite verticale a pour équation x = k).',
          'Deux droites d’équations y = mx + p et y = m’x + p’ sont parallèles si et seulement si m = m’, et perpendiculaires (en repère orthonormé) si et seulement si m × m’ = −1.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Calculer (xA − xB ; yA − yB) au lieu de (xB − xA ; yB − yA) pour vect(AB) : on obtient le vecteur opposé vect(BA). 2) Confondre les deux critères analytiques : xy’ − x’y = 0 teste la colinéarité, tandis que xx’ + yy’ = 0 teste l’orthogonalité.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Soient A(1 ; -2) et B(5 ; 1). Quelles sont les coordonnées de vect(AB) ?', options: ['(4 ; 3)', '(6 ; -1)', '(-4 ; -3)', '(3 ; 4)'], correctIndex: 0, explanation: '(5 - 1 ; 1 - (-2)) = (4 ; 3).' },
      { id: 'q2', question: 'Quelle est la distance AB pour A(1 ; -2) et B(5 ; 1) ?', options: ['7', '5', '25', '√7'], correctIndex: 1, explanation: 'AB = √(4² + 3²) = √25 = 5.' },
      { id: 'q3', question: 'Les vecteurs vect(u)(2 ; 6) et vect(v)(-3 ; -9) sont :', options: ['Orthogonaux', 'Colinéaires (car 2×(-9) - (-3)×6 = 0)', 'Égaux', 'Opposés'], correctIndex: 1, explanation: '-18 - (-18) = 0 → colinéaires.' },
      { id: 'q4', question: 'Deux droites d’équations y = 2x + 1 et y = m’x - 4 sont perpendiculaires si m’ vaut :', options: ['2', '-2', '-1/2', '1/2'], correctIndex: 2, explanation: 'm × m’ = -1 → 2 × (-1/2) = -1.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Nature d’un triangle au BFEM', statement: 'On donne A(1 ; 1), B(4 ; 2), C(2 ; 4). Calculer AB², AC², BC² et en déduire la nature de ABC.', solution: 'vect(AB)(3;1) → AB²=10. vect(AC)(1;3) → AC²=10. vect(BC)(-2;2) → BC²=8. AB = AC donc ABC est isocèle en A.' },
      { id: 'ex2', title: 'Exercice 2 : Équation de droite', statement: 'Trouver l’équation réduite de la droite (AB) avec A(0 ; 3) et B(2 ; 7).', solution: 'm = (7 - 3)/(2 - 0) = 2 ; p = 3 (ordonnée en x=0) → y = 2x + 3.' },
      { id: 'ex3', title: 'Exercice 3 : Orthogonalité', statement: 'Vérifier si vect(u)(3 ; -2) et vect(v)(4 ; 6) sont orthogonaux.', solution: '3×4 + (-2)×6 = 12 - 12 = 0 → Oui, ils sont orthogonaux.' }
    ],
    memo: ['vect(AB)(xB-xA ; yB-yA) ; AB = √((xB-xA)² + (yB-yA)²).', 'Colinéaires : xy’ - x’y = 0 ; Orthogonaux : xx’ + yy’ = 0 ; Droites ⊥ : m·m’ = -1.'],
    lexicon: [{ term: 'Repère orthonormé', def: 'Repère dont les axes sont perpendiculaires et gradués avec la même unité de longueur.' }]
  }),
  buildM3Lesson({
    id: '3eme-maths-13-geometrie-espace',
    part: 'Partie 2 : Activités géométriques',
    chapter: 'Chapitre 13 : Géométrie dans l’espace',
    title: 'Géométrie dans l’espace',
    description: 'Sections planes de solides (pyramide, cône de révolution), réduction et agrandissement (rapports k, k², k³ sur longueurs, aires et volumes) et volume du tronc de pyramide ou de cône.',
    duration: '12 h',
    tags: ['Sections planes', 'Réduction', 'Agrandissement', 'Tronc de cône', 'BFEM'],
    objectives: ['Déterminer la nature de la section d’une pyramide ou d’un cône par un plan parallèle à la base.', 'Appliquer les coefficients d’agrandissement/réduction k (longueurs × k, aires × k², volumes × k³).', 'Calculer le volume d’un tronc de pyramide ou de cône par différence.'],
    prerequisites: ['Pyramide, cône (4ème) et théorème de Thalès.'],
    diagram: 'solids3d',
    sections: [
      {
        id: 'sec-1',
        title: '1. Section d’une pyramide ou d’un cône parallèlement à la base',
        paragraphs: [
          'Lorsqu’on coupe une pyramide ou un cône de révolution par un plan parallèle à sa base, la section obtenue est une figure de même nature que la base (polygone semblable pour la pyramide, disque pour le cône).',
          'Le petit solide situé du côté du sommet est une réduction du solide initial à l’échelle k = h’ / h = SO’ / SO (avec 0 < k < 1), où h’ est la hauteur du petit solide et h la hauteur totale.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Effet d’une réduction ou d’un agrandissement de rapport k',
        formula: 'Longueurs × k   |   Aires × k²   |   Volumes × k³',
        paragraphs: [
          'Si toutes les dimensions d’un solide sont multipliées par un rapport k (réduction si 0 < k < 1, agrandissement si k > 1), alors toutes les aires sont multipliées par k² et les volumes sont multipliés par k³.',
          'Exemple : si un cône de volume 81 cm³ est coupé au tiers de sa hauteur depuis le sommet (k = 1/3), le volume du petit cône vaut V_petit = 81 × (1/3)³ = 81 / 27 = 3 cm³.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Volume du tronc de cône ou de pyramide',
        paragraphs: [
          'En retirant la petite pyramide (ou le petit cône) du sommet, la partie inférieure restante forme un tronc de pyramide (ou un tronc de cône, qui modélise par exemple un seau ou un mortier traditionnel).',
          'Son volume se calcule simplement par différence : V_tronc = V_grand − V_petit = V_grand × (1 − k³). Dans l’exemple précédent, V_tronc = 81 − 3 = 78 cm³.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Multiplier le volume par k au lieu de k³ (ou l’aire par k au lieu de k²). 2) Calculer k avec la hauteur du tronc (h − h’) au lieu de la hauteur h’ du petit cône issu du sommet : on mesure toujours h’ depuis le sommet !' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'On coupe une pyramide à mi-hauteur parallèlement à sa base (k = 1/2). Par combien est multiplié le volume de la petite pyramide ?', options: ['1/2', '1/4', '1/8', '1/6'], correctIndex: 2, explanation: 'Les volumes sont multipliés par k³ = (1/2)³ = 1/8.' },
      { id: 'q2', question: 'Quelle est la nature de la section d’un cône de révolution par un plan parallèle à sa base ?', options: ['Un carré', 'Un triangle', 'Un disque de rayon r’ = k·R', 'Un rectangle'], correctIndex: 2, explanation: 'La section est une réduction du disque de base, donc un disque.' },
      { id: 'q3', question: 'Si l’on triple (k = 3) le rayon d’une sphère ou les arêtes d’un cube, son aire totale est multipliée par :', options: ['3', '6', '9', '27'], correctIndex: 2, explanation: 'Les aires sont multipliées par k² = 3² = 9.' },
      { id: 'q4', question: 'Un cône a un volume de 81 cm³. On le coupe à k = 1/3 de sa hauteur. Quel est le volume du tronc de cône ?', options: ['78 cm³', '27 cm³', '54 cm³', '3 cm³'], correctIndex: 0, explanation: 'V_petit = 81 × (1/3)³ = 81 / 27 = 3 cm³. V_tronc = 81 - 3 = 78 cm³.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Réduction d’un cône', statement: 'Un cône de hauteur 12 cm et rayon 6 cm est coupé parallèlement à sa base à 4 cm du sommet. Calculer k, le rayon r’ de la section et le rapport des volumes.', solution: 'k = 4 / 12 = 1/3. r’ = 6 × 1/3 = 2 cm. V_petit / V_grand = (1/3)³ = 1/27.' },
      { id: 'ex2', title: 'Exercice 2 : Récipient (seau)', statement: 'Un seau est un tronc de cône obtenu à partir d’un grand cône de volume 16 L dont on retire un petit cône de hauteur moitié (k = 1/2). Quelle est la capacité du seau ?', solution: 'V_petit = 16 × (1/2)³ = 2 L. Capacité du seau = 16 - 2 = 14 L.' },
      { id: 'ex3', title: 'Exercice 3 : Aire de section', statement: 'Une pyramide a une base carrée d’aire 45 cm². On la coupe parallèlement à la base avec k = 2/3. Calculer l’aire de la section.', solution: 'A_section = 45 × (2/3)² = 45 × 4/9 = 20 cm².' }
    ],
    memo: ['Section // base → réduction de rapport k = h’ / h.', 'Longueurs × k ; Aires × k² ; Volumes × k³.', 'V_tronc = V_grand - V_petit.'],
    lexicon: [{ term: 'Tronc de cône', def: 'Solide obtenu en coupant un cône par un plan parallèle à sa base et en retirant la partie supérieure.' }]
  })
];
