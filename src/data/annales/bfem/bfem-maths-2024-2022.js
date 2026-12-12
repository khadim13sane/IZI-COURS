/**
 * Annales complètes BFEM 3ème — Mathématiques (Sessions 2024, 2023, 2022 · Sénégal)
 * Schéma AnnalesReader officiel (Durée 2h, Coefficient 3, /20 pts) · Corrigés 100 % originaux DaradjiSN.
 */

const CIRCLE_ANGLE_2024_SVG = `
<svg viewBox="0 0 320 210" width="320" height="210" role="img" aria-label="Cercle de centre O avec angle inscrit AMB et angle au centre AOB" class="ar-svg-figure">
  <circle cx="160" cy="108" r="76" fill="rgba(59, 130, 246, 0.05)" stroke="#0D244D" stroke-width="2" />
  <polygon points="160,108 104,159 216,159" fill="rgba(217, 74, 43, 0.1)" stroke="#D94A2B" stroke-width="2" />
  <polyline points="104,159 124,41 216,159" fill="none" stroke="#0F766E" stroke-width="2" />
  <circle cx="160" cy="108" r="3.5" fill="#0D244D" />
  <circle cx="104" cy="159" r="3.5" fill="#0D244D" />
  <circle cx="216" cy="159" r="3.5" fill="#0D244D" />
  <circle cx="124" cy="41" r="3.5" fill="#0F766E" />
  <text x="172" y="106" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">O</text>
  <text x="90" y="172" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">A</text>
  <text x="224" y="172" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">B</text>
  <text x="116" y="31" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0F766E">M</text>
  <text x="135" y="76" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">38°</text>
  <text x="160" y="138" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">?</text>
</svg>
`;

const PYRAMID_2023_SVG = `
<svg viewBox="0 0 340 230" width="340" height="230" role="img" aria-label="Pyramide régulière SABCD coupée à mi-hauteur parallèlement à sa base carrée" class="ar-svg-figure">
  <polygon points="85,188 215,188 265,154 135,154" fill="rgba(15, 118, 110, 0.08)" stroke="#0D244D" stroke-width="2" />
  <polygon points="130,111 195,111 220,94 155,94" fill="rgba(217, 74, 43, 0.16)" stroke="#D94A2B" stroke-width="2" />
  <line x1="175" y1="26" x2="85" y2="188" stroke="#0D244D" stroke-width="2" />
  <line x1="175" y1="26" x2="215" y2="188" stroke="#0D244D" stroke-width="2" />
  <line x1="175" y1="26" x2="265" y2="154" stroke="#0D244D" stroke-width="2" />
  <line x1="175" y1="26" x2="135" y2="154" stroke="#0D244D" stroke-width="1.5" stroke-dasharray="4,3" />
  <line x1="175" y1="26" x2="175" y2="171" stroke="#0F766E" stroke-width="1.8" stroke-dasharray="5,4" />
  <circle cx="175" cy="26" r="3.5" fill="#0D244D" />
  <circle cx="175" cy="102" r="3" fill="#D94A2B" />
  <circle cx="175" cy="171" r="3" fill="#0D244D" />
  <text x="175" y="18" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">S</text>
  <text x="72" y="196" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">A</text>
  <text x="220" y="198" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">B</text>
  <text x="272" y="158" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">C</text>
  <text x="122" y="150" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">D</text>
  <text x="184" y="106" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">H'</text>
  <text x="184" y="176" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">H</text>
  <text x="150" y="206" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="600" fill="#334155">AB = 12 cm · SH = 16 cm</text>
</svg>
`;

const BUTTERFLY_2022_SVG = `
<svg viewBox="0 0 360 205" width="360" height="205" role="img" aria-label="Configuration papillon de Thalès avec droites (AC) et (BD) parallèles" class="ar-svg-figure">
  <polygon points="150,104 68,52 68,156" fill="rgba(59, 130, 246, 0.08)" stroke="#0D244D" stroke-width="2" />
  <polygon points="150,104 274,26 274,182" fill="rgba(217, 74, 43, 0.08)" stroke="#D94A2B" stroke-width="2" />
  <circle cx="150" cy="104" r="3.5" fill="#0D244D" />
  <text x="150" y="92" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">O</text>
  <text x="54" y="50" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">A</text>
  <text x="54" y="164" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">C</text>
  <text x="284" y="28" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">D</text>
  <text x="284" y="188" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">B</text>
  <text x="28" y="108" font-family="Sora, sans-serif" font-size="11" font-weight="600" fill="#334155">AC = 10</text>
  <text x="165" y="198" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">(AC) // (BD) · OA = 6 · OC = 8 · OB = 9</text>
</svg>
`;

export const BFEM_MATHS_2024 = {
  id: 'bfem-maths-2024-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2024,
  coefficient: 3,
  durationMinutes: 120,
  durationLabel: '2 heures',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Mathématiques · Session 2024',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète sur 20 points : Exercice 1 (QCM — racines carrées, factorisation, angle inscrit et fonction affine — 6 pts), Exercice 2 (Applications affines et tarification téléphonique — 6 pts) et Problème (Repère orthonormé, vecteurs, cercle circonscrit et trigonométrie — 8 pts).',
  exercises: [
    {
      id: 'bfem-2024-ex1',
      title: 'Exercice 1 : QCM — Calculs numériques, angle inscrit et fonctions',
      points: 6,
      intro:
        'Pour chaque question, une seule réponse (A, B ou C) est exacte. Indiquer sur la copie le numéro de la question suivi de la lettre choisie. Chaque bonne réponse rapporte 1,5 point.',
      figureSvg: CIRCLE_ANGLE_2024_SVG,
      figureCaption: 'Fig. 1 — Cercle de centre $O$ contenant les points $A$, $B$ et $M$ avec $\\widehat{AMB} = 38^\\circ$.',
      qcmTable: [
        {
          num: '1',
          question: 'L’écriture simplifiée de $\\sqrt{75} - 2\\sqrt{12} + \\sqrt{27}$ est : (1,5 pt)',
          a: '$4\\sqrt{3}$',
          b: '$2\\sqrt{3}$',
          c: '$10\\sqrt{3}$'
        },
        {
          num: '2',
          question: 'La forme factorisée de $(3x - 2)^2 - 9$ est : (1,5 pt)',
          a: '$(3x - 11)(3x + 7)$',
          b: '$(3x - 5)(3x + 1)$',
          c: '$(3x - 5)^2$'
        },
        {
          num: '3',
          question: 'Sur la figure 1 ci-dessus, la mesure de l’angle au centre $\\widehat{AOB}$ vaut : (1,5 pt)',
          a: '$19^\\circ$',
          b: '$38^\\circ$',
          c: '$76^\\circ$'
        },
        {
          num: '4',
          question: 'Soit $f(x) = -2x + 5$. L’image de $-3$ par $f$ est : (1,5 pt)',
          a: '$-1$',
          b: '$11$',
          c: '$-11$'
        }
      ],
      qcmCorrection: [
        {
          num: '1',
          answer: 'A ($4\\sqrt{3}$)',
          justification: '$\\sqrt{75} = 5\\sqrt{3}$, $2\\sqrt{12} = 4\\sqrt{3}$ et $\\sqrt{27} = 3\\sqrt{3}$, donc $(5 - 4 + 3)\\sqrt{3} = 4\\sqrt{3}$.'
        },
        {
          num: '2',
          answer: 'B ($(3x - 5)(3x + 1)$)',
          justification: 'Avec $a^2 - b^2 = (a - b)(a + b)$ pour $a = 3x - 2$ et $b = 3$ : $(3x - 2 - 3)(3x - 2 + 3) = (3x - 5)(3x + 1)$.'
        },
        {
          num: '3',
          answer: 'C ($76^\\circ$)',
          justification: 'L’angle au centre mesure le double de l’angle inscrit interceptant le même arc : $\\widehat{AOB} = 2 \\times 38^\\circ = 76^\\circ$.'
        },
        {
          num: '4',
          answer: 'B ($11$)',
          justification: '$f(-3) = -2 \\times (-3) + 5 = 6 + 5 = 11$.'
        }
      ]
    },
    {
      id: 'bfem-2024-ex2',
      title: 'Exercice 2 : Applications affines — Choix d’un forfait téléphonique',
      points: 6,
      intro:
        'Un opérateur téléphonique au Sénégal propose deux formules mensuelles d’appels pour les élèves :\n• Forfait A : un abonnement fixe de $1\\,500\\text{ FCFA}$ plus $25\\text{ FCFA}$ la minute d’appel.\n• Forfait B : aucun abonnement fixe, mais $50\\text{ FCFA}$ la minute d’appel.\nOn note $x$ le nombre de minutes d’appel effectuées dans le mois.',
      questions: [
        { text: 'Calculer le coût mensuel de chaque forfait pour $40$ minutes d’appel et indiquer le forfait le plus avantageux.', bareme: '1,5 pt' },
        { text: 'Exprimer en fonction de $x$ le prix $f(x)$ avec le Forfait A et le prix $g(x)$ avec le Forfait B.', bareme: '1,5 pt' },
        { text: 'Résoudre l’équation $f(x) = g(x)$ et interpréter concrètement le résultat.', bareme: '1,5 pt' },
        { text: 'Résoudre l’inéquation $f(x) < g(x)$ et conclure à partir de quelle durée d’appel le Forfait A devient plus économique.', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. Pour $x = 40\\text{ min}$ : Forfait A $= 1\\,500 + 25 \\times 40 = 2\\,500\\text{ FCFA}$ ; Forfait B $= 50 \\times 40 = 2\\,000\\text{ FCFA}$. Pour $40$ minutes, le Forfait B est plus avantageux.',
        '2. $f(x) = 25x + 1\\,500$ (application affine) et $g(x) = 50x$ (application linéaire).',
        '3. $25x + 1\\,500 = 50x \\iff 1\\,500 = 25x \\iff x = 60$. Pour exactement $60$ minutes (1 heure) d’appel par mois, les deux forfaits coûtent le même prix : $3\\,000\\text{ FCFA}$.',
        '4. $25x + 1\\,500 < 50x \\iff 1\\,500 < 25x \\iff x > 60$. Le Forfait A est strictement plus économique dès que l’élève appelle plus de $60$ minutes dans le mois.'
      ],
      finalResult: '$f(x) = 25x + 1\\,500$, $g(x) = 50x$ ; égalité à $60\\text{ min}$ ($3\\,000\\text{ FCFA}$) ; Forfait A avantageux pour $x > 60\\text{ min}$.'
    },
    {
      id: 'bfem-2024-pb',
      title: 'Problème : Repérage dans le plan, vecteurs, cercle circonscrit et trigonométrie',
      points: 8,
      intro: 'Dans le plan muni d’un repère orthonormé $(O; I, J)$ (unité $1\\text{ cm}$), on considère les points $A(-2 ; 1)$, $B(4 ; 1)$ et $C(4 ; 9)$.',
      parts: [
        {
          title: 'Partie I — Vecteurs, distances et nature du triangle',
          questions: [
            { text: 'Calculer les coordonnées des vecteurs $\\overrightarrow{AB}$, $\\overrightarrow{BC}$ et $\\overrightarrow{AC}$.', bareme: '1,5 pt' },
            { text: 'Calculer les longueurs exactes $AB$, $BC$ et $AC$.', bareme: '1,5 pt' },
            { text: 'Démontrer que le triangle $ABC$ est rectangle en $B$.', bareme: '1 pt' }
          ]
        },
        {
          title: 'Partie II — Trigonométrie, cercle circonscrit et quadrilatère',
          questions: [
            { text: 'Calculer $\\cos(\\widehat{BAC})$ et $\\tan(\\widehat{BAC})$.', bareme: '1,5 pt' },
            { text: 'Déterminer les coordonnées du centre $K$ et le rayon $R$ du cercle circonscrit au triangle $ABC$.', bareme: '1,5 pt' },
            { text: 'Déterminer les coordonnées du point $D$ tel que le quadrilatère $ABCD$ soit un rectangle.', bareme: '1 pt' }
          ]
        }
      ],
      solutionSteps: [
        'Partie I.1 : $\\overrightarrow{AB}(4 - (-2) ; 1 - 1) = (6 ; 0)$, $\\overrightarrow{BC}(4 - 4 ; 9 - 1) = (0 ; 8)$, $\\overrightarrow{AC}(6 ; 8)$.',
        'Partie I.2 : $AB = \\sqrt{6^2 + 0^2} = 6\\text{ cm}$, $BC = \\sqrt{0^2 + 8^2} = 8\\text{ cm}$, $AC = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}$.',
        'Partie I.3 : $AB^2 + BC^2 = 36 + 64 = 100 = AC^2$. D’après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $B$.',
        'Partie II.1 : Dans $ABC$ rectangle en $B$, $\\cos(\\widehat{BAC}) = \\frac{AB}{AC} = \\frac{6}{10} = 0,6$ et $\\tan(\\widehat{BAC}) = \\frac{BC}{AB} = \\frac{8}{6} = \\frac{4}{3}$.',
        'Partie II.2 : Le centre $K$ du cercle circonscrit à un triangle rectangle est le milieu de son hypoténuse $[AC]$ : $K\\left(\\frac{-2+4}{2} ; \\frac{1+9}{2}\\right) = K(1 ; 5)$ et $R = \\frac{AC}{2} = 5\\text{ cm}$.',
        'Partie II.3 : $ABCD$ est un rectangle (car $ABC$ rectangle en $B$) si et seulement si $\\overrightarrow{AD} = \\overrightarrow{BC}(0 ; 8)$, d’où $x_D = -2 + 0 = -2$ et $y_D = 1 + 8 = 9$, soit $D(-2 ; 9)$.'
      ],
      finalResult: '$ABC$ rectangle en $B$ ($6, 8, 10\\text{ cm}$) ; $K(1 ; 5)$, $R = 5\\text{ cm}$ ; $D(-2 ; 9)$.'
    }
  ]
};

export const BFEM_MATHS_2023 = {
  id: 'bfem-maths-2023-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2023,
  coefficient: 3,
  durationMinutes: 120,
  durationLabel: '2 heures',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Mathématiques · Session 2023',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète sur 20 points : Exercice 1 (Racines carrées et encadrement — 6 pts), Exercice 2 (Statistiques groupées d’un CEM de Kaolack — 6 pts) et Problème (Pyramide régulière à base carrée et tronc de pyramide — 8 pts).',
  exercises: [
    {
      id: 'bfem-2023-ex1',
      title: 'Exercice 1 : Calculs avec les radicaux et encadrement',
      points: 6,
      intro: 'On donne les nombres réels $A = 2\\sqrt{50} - 3\\sqrt{18} + \\sqrt{32}$, $B = (2\\sqrt{3} - 1)^2$ et $C = \\frac{4}{\\sqrt{7} - \\sqrt{3}}$.',
      questions: [
        { text: 'Écrire $A$ sous la forme $a\\sqrt{2}$ où $a$ est un entier relatif.', bareme: '1,5 pt' },
        { text: 'Développer et réduire $B$.', bareme: '1,5 pt' },
        { text: 'Rendre rationnel le dénominateur de $C$.', bareme: '1,5 pt' },
        { text: 'Sachant que $1,414 < \\sqrt{2} < 1,415$, donner un encadrement de $A$ à $10^{-2}$ près.', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. $\\sqrt{50} = 5\\sqrt{2}$, $\\sqrt{18} = 3\\sqrt{2}$ et $\\sqrt{32} = 4\\sqrt{2}$. Donc $A = 10\\sqrt{2} - 9\\sqrt{2} + 4\\sqrt{2} = 5\\sqrt{2}$.',
        '2. $B = (2\\sqrt{3})^2 - 2(2\\sqrt{3})(1) + 1^2 = 12 - 4\\sqrt{3} + 1 = 13 - 4\\sqrt{3}$.',
        '3. On multiplie par le conjugué $(\\sqrt{7} + \\sqrt{3})$ : $C = \\frac{4(\\sqrt{7} + \\sqrt{3})}{7 - 3} = \\frac{4(\\sqrt{7} + \\sqrt{3})}{4} = \\sqrt{7} + \\sqrt{3}$.',
        '4. $5 \\times 1,414 < 5\\sqrt{2} < 5 \\times 1,415 \\iff 7,070 < A < 7,075$, donc à $10^{-2}$ près : $7,07 < A < 7,08$.'
      ],
      finalResult: '$A = 5\\sqrt{2}$, $B = 13 - 4\\sqrt{3}$, $C = \\sqrt{7} + \\sqrt{3}$ et $7,07 < A < 7,08$.'
    },
    {
      id: 'bfem-2023-ex2',
      title: 'Exercice 2 : Statistiques — Tailles des élèves d’un CEM à Kaolack',
      points: 6,
      intro: 'La visite médicale de 50 élèves de 3ème d’un CEM de Kaolack a permis de relever leurs tailles (en cm) dans le tableau ci-dessous :',
      dataTable: {
        headers: ['Tailles (cm)', '[140 ; 150[', '[150 ; 160[', '[160 ; 170[', '[170 ; 180['],
        rows: [['Effectifs ($n_i$)', '5', '15', '20', '10']]
      },
      questions: [
        { text: 'Préciser la population, le caractère étudié et la classe modale.', bareme: '1 pt' },
        { text: 'Compléter le tableau avec les centres de classes $c_i$, les effectifs cumulés croissants (ECC) et les fréquences en pourcentage.', bareme: '1,5 pt' },
        { text: 'Calculer la taille moyenne $\\bar{x}$ des élèves.', bareme: '1,5 pt' },
        { text: 'Déterminer la classe médiane puis calculer la taille médiane $M_e$ par interpolation linéaire.', bareme: '2 pts' }
      ],
      solutionTable: {
        headers: ['Classes', '[140 ; 150[', '[150 ; 160[', '[160 ; 170[', '[170 ; 180[', 'Total'],
        rows: [
          ['Effectifs ($n_i$)', '5', '15', '20', '10', '50'],
          ['Centres ($c_i$)', '145', '155', '165', '175', '—'],
          ['Produits ($n_i c_i$)', '725', '2 325', '3 300', '1 750', '8 100'],
          ['ECC', '5', '20', '40', '50', '—'],
          ['Fréquences (%)', '10 %', '30 %', '40 %', '20 %', '100 %']
        ]
      },
      solutionSteps: [
        '1. Population : les 50 élèves de 3ème. Caractère : la taille en cm (quantitatif continu). Classe modale : $[160 ; 170[$ (effectif maximal 20).',
        '2. Voir le tableau complété ci-dessus.',
        '3. Moyenne : $\\bar{x} = \\frac{725 + 2\\,325 + 3\\,300 + 1\\,750}{50} = \\frac{8\\,100}{50} = 162\\text{ cm}$.',
        '4. Effectif médian $\\frac{N}{2} = 25$ : la classe médiane est $[160 ; 170[$ (ECC passe de 20 à 40). Par interpolation linéaire : $M_e = 160 + 10 \\times \\frac{25 - 20}{40 - 20} = 160 + 2,5 = 162,5\\text{ cm}$.'
      ],
      finalResult: 'Moyenne $\\bar{x} = 162\\text{ cm}$ · Médiane $M_e = 162,5\\text{ cm}$.'
    },
    {
      id: 'bfem-2023-pb',
      title: 'Problème : Géométrie dans l’espace — Pyramide régulière et tronc de pyramide',
      points: 8,
      intro: 'On considère une pyramide régulière $SABCD$ de sommet $S$, de base carrée $ABCD$ de côté $AB = 12\\text{ cm}$ et de hauteur $SH = 16\\text{ cm}$ ($H$ centre du carré).',
      figureSvg: PYRAMID_2023_SVG,
      figureCaption: 'Fig. 2 — Pyramide régulière $SABCD$ ($AB = 12\\text{ cm}$, $SH = 16\\text{ cm}$) coupée à mi-hauteur ($SH\' = 8\\text{ cm}$).',
      parts: [
        {
          title: 'Partie I — Étude de la pyramide complète',
          questions: [
            { text: 'Calculer l’aire $\\mathcal{A}$ de la base carrée $ABCD$, puis le volume $V$ de la pyramide $SABCD$.', bareme: '2 pts' },
            { text: 'Soit $M$ le milieu de $[BC]$. Calculer l’apothème $SM$ (arrondi à $0,01\\text{ cm}$ près).', bareme: '2 pts' }
          ]
        },
        {
          title: 'Partie II — Section plane à mi-hauteur et tronc de pyramide',
          questions: [
            { text: 'On coupe la pyramide par un plan parallèle à la base passant par $H\' \\in [SH]$ tel que $SH\' = 8\\text{ cm}$. Calculer le coefficient de réduction $k$, le côté $A\'B\'$ et l’aire $\\mathcal{A}\'$ de la section.', bareme: '2 pts' },
            { text: 'En déduire le volume $V\'$ de la pyramide réduite $SA\'B\'C\'D\'$ puis le volume $V_{\\text{tronc}}$ du tronc de pyramide.', bareme: '2 pts' }
          ]
        }
      ],
      solutionSteps: [
        'Partie I.1 : $\\mathcal{A} = AB^2 = 12^2 = 144\\text{ cm}^2$. $V = \\frac{1}{3} \\times \\mathcal{A} \\times SH = \\frac{1}{3} \\times 144 \\times 16 = 768\\text{ cm}^3$.',
        'Partie I.2 : $HM = \\frac{AB}{2} = 6\\text{ cm}$. Dans le triangle $SHM$ rectangle en $H$, $SM^2 = SH^2 + HM^2 = 16^2 + 6^2 = 256 + 36 = 292 \\Rightarrow SM = 2\\sqrt{73} \\approx 17,09\\text{ cm}$.',
        'Partie II.1 : $k = \\frac{SH\'}{SH} = \\frac{8}{16} = \\frac{1}{2}$. Donc $A\'B\' = \\frac{1}{2} \\times 12 = 6\\text{ cm}$ et $\\mathcal{A}\' = k^2 \\times \\mathcal{A} = \\frac{1}{4} \\times 144 = 36\\text{ cm}^2$.',
        'Partie II.2 : $V\' = k^3 \\times V = \\left(\\frac{1}{2}\\right)^3 \\times 768 = \\frac{768}{8} = 96\\text{ cm}^3$. Donc $V_{\\text{tronc}} = V - V\' = 768 - 96 = 672\\text{ cm}^3$.'
      ],
      finalResult: '$V = 768\\text{ cm}^3$, $V\' = 96\\text{ cm}^3$ et $V_{\\text{tronc}} = 672\\text{ cm}^3$.'
    }
  ]
};

export const BFEM_MATHS_2022 = {
  id: 'bfem-maths-2022-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2022,
  coefficient: 3,
  durationMinutes: 120,
  durationLabel: '2 heures',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Mathématiques · Session 2022',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète sur 20 points : Exercice 1 (QCM — fractions, inéquations, distance et cylindre — 6 pts), Exercice 2 (Calcul littéral et équation-produit — 6 pts) et Problème (Configuration papillon de Thalès, Pythagore et trigonométrie — 8 pts).',
  exercises: [
    {
      id: 'bfem-2022-ex1',
      title: 'Exercice 1 : QCM — Activités numériques et géométriques',
      points: 6,
      intro: 'Indiquer pour chaque question la lettre correspondant à l’unique réponse exacte (1,5 pt par question).',
      qcmTable: [
        {
          num: '1',
          question: 'La fraction irréductible égale à $\\frac{5}{6} - \\frac{2}{3} \\times \\frac{3}{4}$ est : (1,5 pt)',
          a: '$\\frac{1}{8}$',
          b: '$\\frac{1}{3}$',
          c: '$\\frac{1}{2}$'
        },
        {
          num: '2',
          question: 'L’ensemble solution de l’inéquation $-3x + 6 \\ge 0$ est : (1,5 pt)',
          a: '$]-\\infty ; 2]$',
          b: '$[2 ; +\\infty[$',
          c: '$]-\\infty ; -2]$'
        },
        {
          num: '3',
          question: 'Dans un repère orthonormé, la distance entre $E(1 ; -2)$ et $F(4 ; 2)$ vaut : (1,5 pt)',
          a: '$3$',
          b: '$5$',
          c: '$\\sqrt{7}$'
        },
        {
          num: '4',
          question: 'Le volume exact d’un cylindre de rayon $R = 5\\text{ cm}$ et hauteur $h = 10\\text{ cm}$ est : (1,5 pt)',
          a: '$100\\pi\\text{ cm}^3$',
          b: '$250\\pi\\text{ cm}^3$',
          c: '$500\\pi\\text{ cm}^3$'
        }
      ],
      qcmCorrection: [
        { num: '1', answer: 'B ($\\frac{1}{3}$)', justification: 'Priorité au produit : $\\frac{2}{3} \\times \\frac{3}{4} = \\frac{1}{2}$, puis $\\frac{5}{6} - \\frac{3}{6} = \\frac{2}{6} = \\frac{1}{3}$.' },
        { num: '2', answer: 'A ($]-\\infty ; 2]$)', justification: '$-3x \\ge -6 \\iff x \\le 2$ (division par $-3 < 0$ inverse le sens de l’inégalité).' },
        { num: '3', answer: 'B ($5$)', justification: '$EF = \\sqrt{(4 - 1)^2 + (2 - (-2))^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$.' },
        { num: '4', answer: 'B ($250\\pi\\text{ cm}^3$)', justification: '$V = \\pi R^2 h = \\pi \\times 5^2 \\times 10 = 250\\pi\\text{ cm}^3$.' }
      ]
    },
    {
      id: 'bfem-2022-ex2',
      title: 'Exercice 2 : Calcul littéral — Développement, factorisation et équation',
      points: 6,
      intro: 'On considère l’expression algébrique $E(x) = (2x - 5)^2 - (x + 1)(2x - 5)$.',
      questions: [
        { text: 'Développer, réduire et ordonner $E(x)$.', bareme: '1,5 pt' },
        { text: 'Factoriser $E(x)$.', bareme: '1,5 pt' },
        { text: 'Résoudre dans $\\mathbb{R}$ l’équation $E(x) = 0$.', bareme: '1,5 pt' },
        { text: 'Calculer la valeur exacte de $E(\\sqrt{3})$.', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. $E(x) = (4x^2 - 20x + 25) - (2x^2 - 5x + 2x - 5) = 4x^2 - 20x + 25 - 2x^2 + 3x + 5 = 2x^2 - 17x + 30$.',
        '2. Facteur commun $(2x - 5)$ : $E(x) = (2x - 5)[(2x - 5) - (x + 1)] = (2x - 5)(x - 6)$.',
        '3. $(2x - 5)(x - 6) = 0 \\iff 2x - 5 = 0 \\text{ ou } x - 6 = 0 \\iff x = \\frac{5}{2} \\text{ ou } x = 6$.',
        '4. $E(\\sqrt{3}) = 2(\\sqrt{3})^2 - 17\\sqrt{3} + 30 = 6 - 17\\sqrt{3} + 30 = 36 - 17\\sqrt{3}$.'
      ],
      finalResult: '$E(x) = 2x^2 - 17x + 30 = (2x - 5)(x - 6)$ ; $S = \\{\\frac{5}{2} ; 6\\}$ ; $E(\\sqrt{3}) = 36 - 17\\sqrt{3}$.'
    },
    {
      id: 'bfem-2022-pb',
      title: 'Problème : Configuration « papillon » de Thalès, Pythagore et aires',
      points: 8,
      intro: 'Deux droites $(AB)$ et $(CD)$ sont sécantes en un point $O$ de sorte que $(AC) \\parallel (BD)$. On donne $OA = 6\\text{ cm}$, $OC = 8\\text{ cm}$, $AC = 10\\text{ cm}$ et $OB = 9\\text{ cm}$.',
      figureSvg: BUTTERFLY_2022_SVG,
      figureCaption: 'Fig. 3 — Configuration « papillon » avec $(AC) \\parallel (BD)$, $OA = 6\\text{ cm}$, $OC = 8\\text{ cm}$, $AC = 10\\text{ cm}$, $OB = 9\\text{ cm}$.',
      parts: [
        {
          title: 'Partie I — Triangle OAC et trigonométrie',
          questions: [
            { text: 'Démontrer que le triangle $OAC$ est rectangle en $O$.', bareme: '2 pts' },
            { text: 'Calculer $\\cos(\\widehat{OAC})$, $\\sin(\\widehat{OAC})$ et $\\tan(\\widehat{OAC})$.', bareme: '2 pts' }
          ]
        },
        {
          title: 'Partie II — Théorème de Thalès et rapport des aires',
          questions: [
            { text: 'Calculer les longueurs exactes $OD$ et $BD$.', bareme: '2,5 pts' },
            { text: 'Calculer les aires des triangles $OAC$ et $OBD$, puis vérifier la relation d’agrandissement des aires.', bareme: '1,5 pt' }
          ]
        }
      ],
      solutionSteps: [
        'Partie I.1 : $OA^2 + OC^2 = 6^2 + 8^2 = 36 + 64 = 100 = AC^2$. Par la réciproque de Pythagore, $OAC$ est rectangle en $O$.',
        'Partie I.2 : $\\cos(\\widehat{OAC}) = \\frac{6}{10} = 0,6$, $\\sin(\\widehat{OAC}) = \\frac{8}{10} = 0,8$, $\\tan(\\widehat{OAC}) = \\frac{8}{6} = \\frac{4}{3}$.',
        'Partie II.1 : $(AB)$ et $(CD)$ sécantes en $O$ avec $(AC) \\parallel (BD)$. D’après Thalès : $\\frac{OA}{OB} = \\frac{OC}{OD} = \\frac{AC}{BD} = \\frac{6}{9} = \\frac{2}{3}$. Donc $OD = 8 \\times \\frac{3}{2} = 12\\text{ cm}$ et $BD = 10 \\times \\frac{3}{2} = 15\\text{ cm}$.',
        'Partie II.2 : $\\mathcal{A}(OAC) = \\frac{6 \\times 8}{2} = 24\\text{ cm}^2$. Comme $OBD$ est aussi rectangle en $O$ (angles opposés par le sommet), $\\mathcal{A}(OBD) = \\frac{9 \\times 12}{2} = 54\\text{ cm}^2$. On vérifie bien $k^2 \\times 24 = \\left(\\frac{3}{2}\\right)^2 \\times 24 = \\frac{9}{4} \\times 24 = 54\\text{ cm}^2$.'
      ],
      finalResult: '$OD = 12\\text{ cm}$, $BD = 15\\text{ cm}$, $\\mathcal{A}(OAC) = 24\\text{ cm}^2$, $\\mathcal{A}(OBD) = 54\\text{ cm}^2$.'
    }
  ]
};
