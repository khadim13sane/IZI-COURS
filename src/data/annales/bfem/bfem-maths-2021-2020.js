/**
 * Annales complètes BFEM 3ème — Mathématiques (Sessions 2021, 2020 · Sénégal)
 * Schéma AnnalesReader officiel (Durée 2h, Coefficient 3, /20 pts) · Corrigés 100 % originaux DaradjiSN.
 */

const CIRCLE_RECT_2021_SVG = `
<svg viewBox="0 0 320 210" width="320" height="210" role="img" aria-label="Cercle de diamètre AB avec rectangle AMBN inscrit" class="ar-svg-figure">
  <circle cx="160" cy="105" r="78" fill="rgba(59, 130, 246, 0.05)" stroke="#0D244D" stroke-width="2" />
  <polygon points="82,105 129,34 238,105 191,176" fill="rgba(15, 118, 110, 0.1)" stroke="#0F766E" stroke-width="2" />
  <line x1="82" y1="105" x2="238" y2="105" stroke="#D94A2B" stroke-width="2.2" />
  <line x1="129" y1="34" x2="191" y2="176" stroke="#0D244D" stroke-width="1.5" stroke-dasharray="4,3" />
  <circle cx="160" cy="105" r="3.5" fill="#D94A2B" />
  <text x="68" y="110" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">A</text>
  <text x="246" y="110" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">B</text>
  <text x="122" y="24" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0F766E">M</text>
  <text x="195" y="192" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0F766E">N</text>
  <text x="166" y="98" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">O</text>
  <text x="160" y="203" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="600" fill="#334155">AB = 10 cm · AM = 6 cm</text>
</svg>
`;

const SQUARE_GRID_2020_SVG = `
<svg viewBox="0 0 320 210" width="320" height="210" role="img" aria-label="Carré ABCD dans un repère orthonormé" class="ar-svg-figure">
  <line x1="25" y1="130" x2="295" y2="130" stroke="#94A3B8" stroke-width="1.3" />
  <line x1="115" y1="15" x2="115" y2="195" stroke="#94A3B8" stroke-width="1.3" />
  <polygon points="85,80 205,30 255,130 135,180" fill="rgba(59, 130, 246, 0.1)" stroke="#0D244D" stroke-width="2.2" />
  <circle cx="85" cy="80" r="3.5" fill="#0D244D" />
  <circle cx="205" cy="30" r="3.5" fill="#0D244D" />
  <circle cx="255" cy="130" r="3.5" fill="#0D244D" />
  <circle cx="135" cy="180" r="3.5" fill="#D94A2B" />
  <text x="64" y="78" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0D244D">A(-1;2)</text>
  <text x="212" y="26" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0D244D">B(3;4)</text>
  <text x="262" y="134" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0D244D">C(5;0)</text>
  <text x="142" y="192" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#D94A2B">D(1;-2)</text>
</svg>
`;

export const BFEM_MATHS_2021 = {
  id: 'bfem-maths-2021-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2021,
  coefficient: 3,
  durationMinutes: 120,
  durationLabel: '2 heures',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Mathématiques · Session 2021',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète sur 20 points : Exercice 1 (QCM — valeur absolue, coefficient directeur, système et angle inscrit — 6 pts), Exercice 2 (Système et inéquation — coopérative agricole de Saint-Louis — 6 pts) et Problème (Cercle, triangle inscrit et symétrie centrale — 8 pts).',
  exercises: [
    {
      id: 'bfem-2021-ex1',
      title: 'Exercice 1 : QCM — Notions essentielles de 3ème',
      points: 6,
      intro: 'Recopier le numéro de chaque question suivi de la lettre de l’unique réponse exacte (1,5 pt par question).',
      qcmTable: [
        {
          num: '1',
          question: 'Le nombre réel $\\sqrt{(-7)^2}$ est égal à : (1,5 pt)',
          a: '$-7$',
          b: '$7$',
          c: '$49$'
        },
        {
          num: '2',
          question: 'Le coefficient directeur de la droite $(AB)$ passant par $A(1 ; 3)$ et $B(5 ; 11)$ est : (1,5 pt)',
          a: '$2$',
          b: '$\\frac{1}{2}$',
          c: '$4$'
        },
        {
          num: '3',
          question: 'Le couple solution du système $\\begin{cases} x + y = 10 \\\\ x - y = 2 \\end{cases}$ est : (1,5 pt)',
          a: '$(4 ; 6)$',
          b: '$(6 ; 4)$',
          c: '$(8 ; 2)$'
        },
        {
          num: '4',
          question: 'Un angle inscrit dans un cercle qui intercepte un demi-cercle (diamètre) mesure : (1,5 pt)',
          a: '$45^\\circ$',
          b: '$60^\\circ$',
          c: '$90^\\circ$'
        }
      ],
      qcmCorrection: [
        { num: '1', answer: 'B ($7$)', justification: 'Pour tout réel $a$, $\\sqrt{a^2} = |a|$, donc $\\sqrt{(-7)^2} = |-7| = 7$.' },
        { num: '2', answer: 'A ($2$)', justification: '$a = \\frac{y_B - y_A}{x_B - x_A} = \\frac{11 - 3}{5 - 1} = \\frac{8}{4} = 2$.' },
        { num: '3', answer: 'B ($(6 ; 4)$)', justification: 'En additionnant : $2x = 12 \\Rightarrow x = 6$, puis $y = 10 - 6 = 4$.' },
        { num: '4', answer: 'C ($90^\\circ$)', justification: 'L’angle au centre plat mesure $180^\\circ$, donc l’angle inscrit vaut $\\frac{180^\\circ}{2} = 90^\\circ$.' }
      ]
    },
    {
      id: 'bfem-2021-ex2',
      title: 'Exercice 2 : Système d’équations et inéquation — Coopérative de Saint-Louis',
      points: 6,
      intro:
        'Dans une coopérative de la vallée du fleuve à Saint-Louis, Fatou achète $3$ sacs de riz local et $2$ bidons d’huile pour $57\\,000\\text{ FCFA}$. Le même jour, Ibrahima achète $2$ sacs de riz et $5$ bidons d’huile aux mêmes tarifs pour $71\\,000\\text{ FCFA}$.',
      questions: [
        { text: 'En notant $x$ le prix d’un sac de riz et $y$ celui d’un bidon d’huile (en FCFA), traduire la situation par un système de deux équations.', bareme: '2 pts' },
        { text: 'Résoudre ce système pour déterminer le prix d’un sac de riz et celui d’un bidon d’huile.', bareme: '2,5 pts' },
        { text: 'Une famille dispose d’un budget maximal de $100\\,000\\text{ FCFA}$ et souhaite acheter $4$ bidons d’huile ainsi que $n$ sacs de riz. Combien de sacs de riz au maximum peut-elle acheter ?', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. Système : $\\begin{cases} 3x + 2y = 57\\,000 \\\\ 2x + 5y = 71\\,000 \\end{cases}$.',
        '2. On multiplie la 1re équation par $2$ et la 2e par $3$ : $\\begin{cases} 6x + 4y = 114\\,000 \\\\ 6x + 15y = 213\\,000 \\end{cases}$. Par soustraction : $11y = 99\\,000 \\Rightarrow y = 9\\,000\\text{ FCFA}$. Puis $3x = 57\\,000 - 18\\,000 = 39\\,000 \\Rightarrow x = 13\\,000\\text{ FCFA}$.',
        '3. Coût des $4$ bidons d’huile : $4 \\times 9\\,000 = 36\\,000\\text{ FCFA}$. Inéquation : $13\\,000n + 36\\,000 \\le 100\\,000 \\iff 13\\,000n \\le 64\\,000 \\iff n \\le \\frac{64}{13} \\approx 4,92$. Comme $n$ est entier, elle peut acheter au maximum $4$ sacs de riz.'
      ],
      finalResult: 'Sac de riz $= 13\\,000\\text{ FCFA}$ · Bidon d’huile $= 9\\,000\\text{ FCFA}$ · Maximum $4$ sacs.'
    },
    {
      id: 'bfem-2021-pb',
      title: 'Problème : Cercle, angle inscrit, Pythagore et symétrie centrale',
      points: 8,
      intro: 'On trace un cercle $(\\mathcal{C})$ de centre $O$ et de diamètre $[AB]$ tel que $AB = 10\\text{ cm}$. Soit $M$ un point de $(\\mathcal{C})$ tel que $AM = 6\\text{ cm}$.',
      figureSvg: CIRCLE_RECT_2021_SVG,
      figureCaption: 'Fig. 4 — Cercle $(\\mathcal{C})$ de diamètre $[AB] = 10\\text{ cm}$, $M \\in (\\mathcal{C})$ avec $AM = 6\\text{ cm}$, $N$ symétrique de $M$ par rapport à $O$.',
      parts: [
        {
          title: 'Partie I — Triangle AMB',
          questions: [
            { text: 'Justifier que le triangle $AMB$ est rectangle en $M$.', bareme: '1,5 pt' },
            { text: 'Calculer la longueur exacte $BM$.', bareme: '1,5 pt' },
            { text: 'Calculer $\\cos(\\widehat{MAB})$ et $\\sin(\\widehat{MAB})$.', bareme: '1 pt' }
          ]
        },
        {
          title: 'Partie II — Symétrie centrale et aire du quadrilatère',
          questions: [
            { text: 'Soit $N$ le symétrique du point $M$ par rapport à $O$. Démontrer que le quadrilatère $AMBN$ est un rectangle.', bareme: '2 pts' },
            { text: 'Calculer le périmètre et l’aire du rectangle $AMBN$.', bareme: '2 pts' }
          ]
        }
      ],
      solutionSteps: [
        'Partie I.1 : $M$ appartient au cercle de diamètre $[AB]$, donc l’angle inscrit $\\widehat{AMB}$ mesure $90^\\circ$ : le triangle $AMB$ est rectangle en $M$.',
        'Partie I.2 : Par Pythagore dans $AMB$ rectangle en $M$ : $BM^2 = AB^2 - AM^2 = 100 - 36 = 64 \\Rightarrow BM = 8\\text{ cm}$.',
        'Partie I.3 : $\\cos(\\widehat{MAB}) = \\frac{AM}{AB} = \\frac{6}{10} = 0,6$ et $\\sin(\\widehat{MAB}) = \\frac{BM}{AB} = \\frac{8}{10} = 0,8$.',
        'Partie II.1 : $O$ est le milieu des diagonales $[AB]$ et $[MN]$ qui sont deux diamètres du même cercle, donc $AB = MN = 10\\text{ cm}$. Un quadrilatère dont les diagonales se coupent en leur milieu et ont la même longueur est un rectangle.',
        'Partie II.2 : Périmètre $= 2(AM + BM) = 2(6 + 8) = 28\\text{ cm}$ ; Aire $= AM \\times BM = 6 \\times 8 = 48\\text{ cm}^2$.'
      ],
      finalResult: '$BM = 8\\text{ cm}$, $AMBN$ est un rectangle de périmètre $28\\text{ cm}$ et d’aire $48\\text{ cm}^2$.'
    }
  ]
};

export const BFEM_MATHS_2020 = {
  id: 'bfem-maths-2020-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2020,
  coefficient: 3,
  durationMinutes: 120,
  durationLabel: '2 heures',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Mathématiques · Session 2020',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète sur 20 points : Exercice 1 (Puissances de 10 et racines carrées — 6 pts), Exercice 2 (Statistiques — consommation d’eau à Ziguinchor — 6 pts) et Problème (Repère orthonormé, équation de droite, translation et carré — 8 pts).',
  exercises: [
    {
      id: 'bfem-2020-ex1',
      title: 'Exercice 1 : Puissances de 10 et racines carrées',
      points: 6,
      intro: 'On considère les trois nombres réels suivants :',
      questions: [
        { text: 'Calculer $P = \\frac{3 \\times 10^5 \\times 4 \\times 10^{-2}}{6 \\times 10^2}$ et donner son écriture décimale puis scientifique.', bareme: '2 pts' },
        { text: 'Simplifier $Q = \\sqrt{98} - 2\\sqrt{50} + 3\\sqrt{8}$ sous la forme $a\\sqrt{2}$.', bareme: '2 pts' },
        { text: 'Développer et réduire $R = (\\sqrt{5} - 2)(\\sqrt{5} + 2) + (\\sqrt{3} - 1)^2$.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $P = \\frac{12 \\times 10^{5 - 2}}{6 \\times 10^2} = 2 \\times 10^{3 - 2} = 2 \\times 10^1 = 20$.',
        '2. $\\sqrt{98} = 7\\sqrt{2}$, $2\\sqrt{50} = 10\\sqrt{2}$, $3\\sqrt{8} = 6\\sqrt{2}$, d’où $Q = (7 - 10 + 6)\\sqrt{2} = 3\\sqrt{2}$.',
        '3. $(\\sqrt{5} - 2)(\\sqrt{5} + 2) = 5 - 4 = 1$ et $(\\sqrt{3} - 1)^2 = 3 - 2\\sqrt{3} + 1 = 4 - 2\\sqrt{3}$. Donc $R = 1 + 4 - 2\\sqrt{3} = 5 - 2\\sqrt{3}$.'
      ],
      finalResult: '$P = 2 \\times 10^1 = 20$, $Q = 3\\sqrt{2}$, $R = 5 - 2\\sqrt{3}$.'
    },
    {
      id: 'bfem-2020-ex2',
      title: 'Exercice 2 : Statistiques — Consommation d’eau de 40 ménages à Ziguinchor',
      points: 6,
      intro: 'Une enquête portant sur la consommation mensuelle d’eau (en $\\text{m}^3$) de 40 ménages d’un quartier de Ziguinchor donne les résultats suivants :',
      dataTable: {
        headers: ['Consommation ($\\text{m}^3$)', '[0 ; 10[', '[10 ; 20[', '[20 ; 30[', '[30 ; 40['],
        rows: [['Nombre de ménages ($n_i$)', '6', '14', '12', '8']]
      },
      questions: [
        { text: 'Indiquer la classe modale et le pourcentage de ménages consommant moins de $20\\text{ m}^3$ par mois.', bareme: '1,5 pt' },
        { text: 'Compléter le tableau avec les centres $c_i$, les produits $n_i c_i$, les ECC et les fréquences (%).', bareme: '1,5 pt' },
        { text: 'Calculer la consommation moyenne $\\bar{x}$ de ces 40 ménages.', bareme: '1,5 pt' },
        { text: 'Déterminer la consommation médiane $M_e$.', bareme: '1,5 pt' }
      ],
      solutionTable: {
        headers: ['Classes ($\\text{m}^3$)', '[0 ; 10[', '[10 ; 20[', '[20 ; 30[', '[30 ; 40[', 'Total'],
        rows: [
          ['Effectifs ($n_i$)', '6', '14', '12', '8', '40'],
          ['Centres ($c_i$)', '5', '15', '25', '35', '—'],
          ['Produits ($n_i c_i$)', '30', '210', '300', '280', '820'],
          ['ECC', '6', '20', '32', '40', '—'],
          ['Fréquences (%)', '15 %', '35 %', '30 %', '20 %', '100 %']
        ]
      },
      solutionSteps: [
        '1. Classe modale : $[10 ; 20[$ (effectif maximal 14). Ménages consommant moins de $20\\text{ m}^3$ : $6 + 14 = 20$, soit $\\frac{20}{40} = 50\\%$.',
        '2. Voir le tableau complété ci-dessus.',
        '3. Consommation moyenne : $\\bar{x} = \\frac{30 + 210 + 300 + 280}{40} = \\frac{820}{40} = 20,5\\text{ m}^3$.',
        '4. Comme $\\frac{N}{2} = 20$ correspond exactement à l’ECC de la classe $[10 ; 20[$, la médiane vaut exactement $M_e = 20\\text{ m}^3$.'
      ],
      finalResult: 'Moyenne $\\bar{x} = 20,5\\text{ m}^3$ · Médiane $M_e = 20\\text{ m}^3$.'
    },
    {
      id: 'bfem-2020-pb',
      title: 'Problème : Repère orthonormé, équation de droite et translation',
      points: 8,
      intro: 'Dans le plan muni d’un repère orthonormé $(O; I, J)$, on place les points $A(-1 ; 2)$, $B(3 ; 4)$ et $C(5 ; 0)$.',
      figureSvg: SQUARE_GRID_2020_SVG,
      figureCaption: 'Fig. 5 — Points $A(-1; 2)$, $B(3; 4)$, $C(5; 0)$ et $D(1; -2)$ formant le carré $ABCD$.',
      parts: [
        {
          title: 'Partie I — Nature du triangle ABC',
          questions: [
            { text: 'Calculer les coordonnées des vecteurs $\\overrightarrow{AB}$, $\\overrightarrow{BC}$ et $\\overrightarrow{AC}$.', bareme: '1,5 pt' },
            { text: 'Calculer les longueurs exactes $AB$, $BC$ et $AC$.', bareme: '1,5 pt' },
            { text: 'En déduire que le triangle $ABC$ est rectangle et isocèle en $B$.', bareme: '1 pt' }
          ]
        },
        {
          title: 'Partie II — Équation de droite, translation et carré',
          questions: [
            { text: 'Déterminer l’équation réduite de la droite $(AB)$.', bareme: '1,5 pt' },
            { text: 'Calculer les coordonnées du point $D$, image de $C$ par la translation de vecteur $\\overrightarrow{BA}$.', bareme: '1,5 pt' },
            { text: 'Préciser la nature exacte du quadrilatère $ABCD$ et calculer son aire.', bareme: '1 pt' }
          ]
        }
      ],
      solutionSteps: [
        'Partie I.1 : $\\overrightarrow{AB}(4 ; 2)$, $\\overrightarrow{BC}(2 ; -4)$, $\\overrightarrow{AC}(6 ; -2)$.',
        'Partie I.2 : $AB = \\sqrt{16 + 4} = 2\\sqrt{5}$, $BC = \\sqrt{4 + 16} = 2\\sqrt{5}$, $AC = \\sqrt{36 + 4} = 2\\sqrt{10}$.',
        'Partie I.3 : $AB = BC = 2\\sqrt{5}$ et $AB^2 + BC^2 = 20 + 20 = 40 = AC^2$. Donc $ABC$ est rectangle et isocèle en $B$.',
        'Partie II.1 : Coefficient directeur $a = \\frac{4 - 2}{3 - (-1)} = \\frac{2}{4} = \\frac{1}{2}$. Avec $A(-1 ; 2)$ : $2 = \\frac{1}{2}(-1) + b \\Rightarrow b = \\frac{5}{2}$, donc $(AB) : y = \\frac{1}{2}x + \\frac{5}{2}$.',
        'Partie II.2 : $\\overrightarrow{BA}(-4 ; -2)$. Comme $\\overrightarrow{CD} = \\overrightarrow{BA}$, $x_D = 5 - 4 = 1$ et $y_D = 0 - 2 = -2$, soit $D(1 ; -2)$.',
        'Partie II.3 : $\\overrightarrow{CD} = \\overrightarrow{BA}$ donc $ABCD$ est un parallélogramme ; de plus $\\widehat{ABC} = 90^\\circ$ et $AB = BC$, donc $ABCD$ est un carré d’aire $AB^2 = (2\\sqrt{5})^2 = 20$ unités d’aire.'
      ],
      finalResult: '$(AB) : y = \\frac{1}{2}x + \\frac{5}{2}$ ; $D(1 ; -2)$ ; $ABCD$ carré d’aire $20$.'
    }
  ]
};
