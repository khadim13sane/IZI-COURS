/**
 * Annale officielle du BFEM — Mathématiques · Session 2023 (1er groupe · Sénégal)
 * Source officielle : Direction des Examens et Concours (DEXCO · MEN Sénégal).
 * Format AnnalesReader DaradjiSN : tableau QCM 10 questions, questions numérotées + barèmes,
 * schéma vectoriel SVG de la pyramide SMNOP et corrigé détaillé.
 */

const PYRAMIDE_SMNOP_2023_SVG = `
<svg viewBox="0 0 380 268" width="380" height="268" role="img" aria-label="Pyramide SMNOP à base rectangulaire MNOP, de hauteur SM, coupée par le plan IJKL parallèle à la base" class="ar-svg-figure">
  <!-- Base rectangulaire MNOP -->
  <polygon points="95,208 235,208 315,162 175,162" fill="rgba(15, 118, 110, 0.08)" stroke="none" />
  <line x1="95" y1="208" x2="235" y2="208" stroke="#0D244D" stroke-width="2" />
  <line x1="235" y1="208" x2="315" y2="162" stroke="#0D244D" stroke-width="2" />
  <line x1="95" y1="208" x2="175" y2="162" stroke="#0D244D" stroke-width="1.5" stroke-dasharray="5,4" />
  <line x1="175" y1="162" x2="315" y2="162" stroke="#0D244D" stroke-width="1.5" stroke-dasharray="5,4" />

  <!-- Section parallèle IJKL (k = SI/SM = 4/5) -->
  <polygon points="95,158 196,158 254,125 153,125" fill="rgba(217, 74, 43, 0.16)" stroke="none" />
  <line x1="95" y1="158" x2="196" y2="158" stroke="#D94A2B" stroke-width="2" />
  <line x1="196" y1="158" x2="254" y2="125" stroke="#D94A2B" stroke-width="2" />
  <line x1="95" y1="158" x2="153" y2="125" stroke="#D94A2B" stroke-width="1.5" stroke-dasharray="4,3" />
  <line x1="153" y1="125" x2="254" y2="125" stroke="#D94A2B" stroke-width="1.5" stroke-dasharray="4,3" />

  <!-- Arêtes latérales et hauteur [SM] -->
  <line x1="95" y1="28" x2="95" y2="208" stroke="#0F766E" stroke-width="2.2" />
  <line x1="95" y1="28" x2="235" y2="208" stroke="#0D244D" stroke-width="2" />
  <line x1="95" y1="28" x2="315" y2="162" stroke="#0D244D" stroke-width="2" />
  <line x1="95" y1="28" x2="175" y2="162" stroke="#0D244D" stroke-width="1.5" stroke-dasharray="5,4" />

  <!-- Codage angle droit en M (SM perpendiculaire à la base) -->
  <polyline points="95,196 107,196 107,208" fill="none" stroke="#0F766E" stroke-width="1.6" />

  <!-- Sommets -->
  <circle cx="95" cy="28" r="3.5" fill="#0D244D" />
  <circle cx="95" cy="208" r="3.5" fill="#0D244D" />
  <circle cx="235" cy="208" r="3.5" fill="#0D244D" />
  <circle cx="315" cy="162" r="3.5" fill="#0D244D" />
  <circle cx="175" cy="162" r="3" fill="#0D244D" />

  <circle cx="95" cy="158" r="3.5" fill="#D94A2B" />
  <circle cx="196" cy="158" r="3.5" fill="#D94A2B" />
  <circle cx="254" cy="125" r="3.5" fill="#D94A2B" />
  <circle cx="153" cy="125" r="3" fill="#D94A2B" />

  <!-- Libellés des sommets -->
  <text x="95" y="18" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">S</text>
  <text x="80" y="214" text-anchor="end" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">M</text>
  <text x="239" y="222" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">N</text>
  <text x="323" y="166" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">O</text>
  <text x="172" y="155" text-anchor="end" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">P</text>

  <text x="81" y="162" text-anchor="end" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">I</text>
  <text x="204" y="162" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">J</text>
  <text x="263" y="126" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">K</text>
  <text x="148" y="121" text-anchor="end" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">L</text>

  <!-- Cotations -->
  <text x="52" y="102" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#0F766E">SI = 6 cm</text>
  <text x="48" y="186" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#475569">SM = 7,5 cm</text>
  <text x="165" y="224" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="600" fill="#334155">MN = 4 cm</text>
  <text x="292" y="196" font-family="Sora, sans-serif" font-size="11" font-weight="600" fill="#334155">NO = 5,5 cm</text>

  <!-- Légende basse -->
  <text x="190" y="254" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">Base rectangulaire MNOP · Hauteur [SM] · Section (IJKL) // (MNOP)</text>
</svg>
`;

export const BFEM_OFFICIEL_MATHS_2023 = {
  id: 'bfem-officiel-maths-2023',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'maths',
  subjectSlug: 'maths',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2023,
  sessionLabel: 'Session 2023 · 1er groupe',
  statusLabel: 'Sujet officiel DEXCO · Corrigé détaillé',
  title: 'Mathématiques — BFEM 2023 (1er groupe · DEXCO)',
  durationMinutes: 120,
  durationLabel: '2 h 00',
  coefficient: 3,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : BFEM 2023 · Direction des Examens et Concours (MEN Sénégal)',
  sourceNotice: 'Source officielle : BFEM 2023 · Direction des Examens et Concours (MEN Sénégal)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_Maths_2023.html',
  description:
    'Épreuve officielle complète du BFEM 2023 (1er groupe · 2 h · Coef. 3) : Exercice 1 (QCM 10 questions — 7,5 pts), Exercice 2 (Calculs avec radicaux, inverses et encadrement — 5,5 pts) et Exercice 3 (Pyramide SMNOP, théorèmes de Pythagore et Thalès, réduction et tronc de pyramide — 7 pts).',
  exercises: [
    {
      id: 'bfem-officiel-maths-2023-ex1',
      title: 'Exercice 1 : QCM',
      points: 7.5,
      pointsLabel: '7,5 points',
      intro:
        'Pour chacune des questions dans le tableau ci-dessous, trois réponses A, B et C sont proposées dont une seule est correcte. Pour répondre, porte sur ta copie le numéro de la question suivi de la lettre correspondant à la réponse choisie (0,75 point par bonne réponse).',
      qcmTable: [
        {
          num: '1',
          question: 'Quelle est la valeur du réel $\\frac{5}{6}\\sqrt{\\frac{36}{5}}$ ?',
          a: '$\\frac{1}{6}\\sqrt{36}$',
          b: '$\\sqrt{6}$',
          c: '$\\sqrt{5}$'
        },
        {
          num: '2',
          question: 'Quels sont les réels qui vérifient l’équation $\\sqrt{(2x+7)^2} = |5 - 2\\sqrt{3}|$ ?',
          a: '$-1 - \\sqrt{3}$ et $-6 + \\sqrt{3}$',
          b: '$1 - \\sqrt{3}$ et $6 + \\sqrt{3}$',
          c: '$1 + \\sqrt{3}$ et $6 - \\sqrt{3}$'
        },
        {
          num: '3',
          question: 'Quelle est l’aire latérale en $\\text{cm}^2$ d’un cône de révolution de rayon de base $r = 2\\sqrt{2}\\text{ cm}$ et de génératrice $g = \\sqrt{18}\\text{ cm}$ ?',
          a: '$12\\pi$',
          b: '$4\\sqrt{6}\\pi$',
          c: '$36\\sqrt{2}\\pi$'
        },
        {
          num: '4',
          question: 'On considère la série statistique de notes suivante : $17 ; 9 ; 11 ; 6 ; 13 ; 18 ; 13 ; 15 ; 14 ; 13$. Quelle est la note médiane ?',
          a: '$14$',
          b: '$13$',
          c: '$15$'
        },
        {
          num: '5',
          question: 'Soit $ABC$ un triangle tel que $\\widehat{CAB} = 55^\\circ$ et $\\widehat{CBA} = 80^\\circ$. Soit $O$ le centre du cercle circonscrit au triangle et $P$ le point diamétralement opposé à $B$. Quelle est la mesure de l’angle $\\widehat{AOB}$ ?',
          a: '$90^\\circ$',
          b: '$45^\\circ$',
          c: '$55^\\circ$'
        },
        {
          num: '6',
          question: 'Quelle est l’expression littérale de l’application affine $g$ telle que $g\\left(\\frac{1}{2}\\right) = 2$ et $g(1) = 1$ ?',
          a: '$2x + 3$',
          b: '$-2x - 3$',
          c: '$-2x + 3$'
        },
        {
          num: '7',
          question: 'Quel est le vecteur égal à $\\overrightarrow{U} = \\overrightarrow{GA} - \\overrightarrow{EM} - \\overrightarrow{GF} + \\overrightarrow{EF} + \\overrightarrow{AM}$ ?',
          a: '$2\\overrightarrow{AE}$',
          b: '$\\overrightarrow{0}$',
          c: '$\\frac{1}{2}\\overrightarrow{AE}$'
        },
        {
          num: '8',
          question: 'Soit $ABC$ un triangle équilatéral de côté $a$ et de hauteur $h$. Quelle est la valeur de la hauteur $h$ ?',
          a: '$\\frac{a\\sqrt{3}}{2}$',
          b: '$a\\sqrt{3}$',
          c: '$\\frac{a\\sqrt{2}}{3}$'
        },
        {
          num: '9',
          question: 'Quel est l’ensemble des solutions dans $\\mathbb{R}$ de l’inéquation $(3 - x)(2x + 3) > 0$ ?',
          a: '$\\left[-\\frac{3}{2} ; 3\\right]$',
          b: '$\\left]-\\frac{3}{2} ; 3\\right[$',
          c: '$\\left\\{-\\frac{3}{2} ; 3\\right\\}$'
        },
        {
          num: '10',
          question: 'Soit $ABC$ un triangle inscrit dans un cercle de centre $O$ tel que $\\widehat{OAC} = 55^\\circ$. Quelle est la mesure de l’angle $\\widehat{ABC}$ ?',
          a: '$55^\\circ$',
          b: '$110^\\circ$',
          c: '$35^\\circ$'
        }
      ],
      qcmCorrection: [
        {
          num: '1',
          answer: 'C ($\\sqrt{5}$)',
          justification: '$\\frac{5}{6}\\sqrt{\\frac{36}{5}} = \\frac{5}{6} \\times \\frac{6}{\\sqrt{5}} = \\frac{5}{\\sqrt{5}} = \\sqrt{5}$. (0,75 pt)'
        },
        {
          num: '2',
          answer: 'A ($-1 - \\sqrt{3}$ et $-6 + \\sqrt{3}$)',
          justification: 'On a $|2x + 7| = 5 - 2\\sqrt{3}$ (car $5^2 = 25 > 12 = (2\\sqrt{3})^2$). Donc $2x + 7 = 5 - 2\\sqrt{3} \\iff x = -1 - \\sqrt{3}$, ou $2x + 7 = -5 + 2\\sqrt{3} \\iff x = -6 + \\sqrt{3}$. (0,75 pt)'
        },
        {
          num: '3',
          answer: 'A ($12\\pi$)',
          justification: '$\\mathcal{A}_L = \\pi r g = \\pi \\times 2\\sqrt{2} \\times \\sqrt{18} = 2\\pi\\sqrt{36} = 12\\pi\\text{ cm}^2$. (0,75 pt)'
        },
        {
          num: '4',
          answer: 'B ($13$)',
          justification: 'Série ordonnée (10 valeurs) : $6 ; 9 ; 11 ; 13 ; 13 ; 13 ; 14 ; 15 ; 17 ; 18$. La médiane est la moyenne des 5e et 6e valeurs : $\\frac{13 + 13}{2} = 13$. (0,75 pt)'
        },
        {
          num: '5',
          answer: 'A ($90^\\circ$)',
          justification: '$\\widehat{ACB} = 180^\\circ - (55^\\circ + 80^\\circ) = 45^\\circ$. L’angle au centre $\\widehat{AOB}$ intercepte le même arc que l’angle inscrit $\\widehat{ACB}$, donc $\\widehat{AOB} = 2 \\times 45^\\circ = 90^\\circ$. (0,75 pt)'
        },
        {
          num: '6',
          answer: 'C ($-2x + 3$)',
          justification: 'Coefficient directeur : $a = \\frac{g(1) - g(1/2)}{1 - 1/2} = \\frac{1 - 2}{1/2} = -2$. Puis $g(1) = -2(1) + b = 1 \\implies b = 3$, donc $g(x) = -2x + 3$. (0,75 pt)'
        },
        {
          num: '7',
          answer: 'B ($\\overrightarrow{0}$)',
          justification: '$\\overrightarrow{U} = (\\overrightarrow{FG} + \\overrightarrow{GA}) + \\overrightarrow{EF} + (\\overrightarrow{AM} + \\overrightarrow{ME}) = \\overrightarrow{FA} + \\overrightarrow{EF} + \\overrightarrow{AE} = \\overrightarrow{EA} + \\overrightarrow{AE} = \\overrightarrow{0}$. (0,75 pt)'
        },
        {
          num: '8',
          answer: 'A ($\\frac{a\\sqrt{3}}{2}$)',
          justification: 'Par le théorème de Pythagore dans un demi-triangle équilatéral : $h^2 = a^2 - \\left(\\frac{a}{2}\\right)^2 = \\frac{3a^2}{4}$, donc $h = \\frac{a\\sqrt{3}}{2}$. (0,75 pt)'
        },
        {
          num: '9',
          answer: 'B ($\\left]-\\frac{3}{2} ; 3\\right[$)',
          justification: 'Le produit $(3 - x)(2x + 3)$ s’annule en $-\\frac{3}{2}$ et $3$ ; son signe est strictement positif entre ses racines (car le coefficient de $x^2$ est $-2 < 0$). (0,75 pt)'
        },
        {
          num: '10',
          answer: 'C ($35^\\circ$)',
          justification: '$OA = OC$ donc $OAC$ est isocèle en $O$ : $\\widehat{OCA} = 55^\\circ$ et $\\widehat{AOC} = 180^\\circ - 110^\\circ = 70^\\circ$. L’angle inscrit vaut la moitié de l’angle au centre : $\\widehat{ABC} = \\frac{70^\\circ}{2} = 35^\\circ$. (0,75 pt)'
        }
      ]
    },
    {
      id: 'bfem-officiel-maths-2023-ex2',
      title: 'Exercice 2 : Radicaux, inverses et encadrement',
      points: 5.5,
      pointsLabel: '5,5 points',
      questions: [
        {
          num: '1)',
          text: 'Écrire l’expression $E = \\sqrt{(3 - 3\\sqrt{2})^2} + \\sqrt{50} - 7\\sqrt{32} + \\sqrt{9}$ sous la forme $a\\sqrt{b}$ avec $a$ et $b$ des entiers relatifs, $b$ positif.',
          bareme: '1 pt'
        },
        {
          num: '2)',
          text: 'On pose $p = \\frac{2\\sqrt{3} - 2}{\\sqrt{3} + 2}$ et $q = \\frac{1}{6\\sqrt{3} - 10}$. Montrer que $p$ et $q$ sont des inverses.',
          bareme: '1,5 pt'
        },
        {
          num: '3)',
          text: 'On considère les réels $x$ et $y$ tels que $x = 6\\sqrt{3} - 10$ et $y = \\sqrt{208 - 120\\sqrt{3}}$.',
          subs: [
            {
              num: 'a)',
              text: 'Déterminer le signe de $x$.',
              bareme: '1 pt'
            },
            {
              num: 'b)',
              text: 'Calculer $x^2$. En déduire une écriture simplifiée de $y = \\sqrt{208 - 120\\sqrt{3}}$.',
              bareme: '0,5 pt + 0,5 pt'
            },
            {
              num: 'c)',
              text: 'Encadrer le réel $x$ à $10^{-2}$ près sachant que $1,732 < \\sqrt{3} < 1,733$.',
              bareme: '1 pt'
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 2',
          points: '5,5 points',
          items: [
            {
              ref: '1)',
              bareme: '1 pt',
              body: 'Comparons $3$ et $3\\sqrt{2}$ : $3^2 = 9$ et $(3\\sqrt{2})^2 = 18$, donc $3 < 3\\sqrt{2}$, soit $3 - 3\\sqrt{2} < 0$.\nPar suite, $\\sqrt{(3 - 3\\sqrt{2})^2} = |3 - 3\\sqrt{2}| = 3\\sqrt{2} - 3$.\nOr $\\sqrt{50} = 5\\sqrt{2}$, $7\\sqrt{32} = 7 \\times 4\\sqrt{2} = 28\\sqrt{2}$ et $\\sqrt{9} = 3$.\nDonc : $E = (3\\sqrt{2} - 3) + 5\\sqrt{2} - 28\\sqrt{2} + 3 = (3 + 5 - 28)\\sqrt{2} = -20\\sqrt{2}$.'
            },
            {
              ref: '2)',
              bareme: '1,5 pt',
              body: 'Rendons rationnel le dénominateur de $p$ en multipliant par l’expression conjuguée $(\\sqrt{3} - 2)$ :\n$p = \\frac{(2\\sqrt{3} - 2)(\\sqrt{3} - 2)}{(\\sqrt{3} + 2)(\\sqrt{3} - 2)} = \\frac{6 - 4\\sqrt{3} - 2\\sqrt{3} + 4}{3 - 4} = \\frac{10 - 6\\sqrt{3}}{-1} = 6\\sqrt{3} - 10$.\nAlors $p \\times q = (6\\sqrt{3} - 10) \\times \\frac{1}{6\\sqrt{3} - 10} = 1$.\nDonc $p$ et $q$ sont bien inverses l’un de l’autre.'
            },
            {
              ref: '3) a)',
              bareme: '1 pt',
              body: 'Calculons les carrés : $(6\\sqrt{3})^2 = 36 \\times 3 = 108$ et $10^2 = 100$.\nComme $108 > 100$ et que $6\\sqrt{3} > 0$ et $10 > 0$, on a $6\\sqrt{3} > 10$.\nPar conséquent, $x = 6\\sqrt{3} - 10 > 0$ : le réel $x$ est strictement positif.'
            },
            {
              ref: '3) b)',
              bareme: '0,5 pt + 0,5 pt',
              body: '$x^2 = (6\\sqrt{3} - 10)^2 = (6\\sqrt{3})^2 - 2 \\times 6\\sqrt{3} \\times 10 + 10^2 = 108 - 120\\sqrt{3} + 100 = 208 - 120\\sqrt{3}$.\nOn en déduit : $y = \\sqrt{208 - 120\\sqrt{3}} = \\sqrt{x^2} = |x|$.\nComme $x > 0$ (question 3.a), on obtient $y = x = 6\\sqrt{3} - 10$.'
            },
            {
              ref: '3) c)',
              bareme: '1 pt',
              body: 'On a $1,732 < \\sqrt{3} < 1,733$.\nEn multipliant par $6 > 0$ : $10,392 < 6\\sqrt{3} < 10,398$.\nEn retranchant $10$ : $0,392 < 6\\sqrt{3} - 10 < 0,398$, soit $0,392 < x < 0,398$.\nUn encadrement de $x$ à $10^{-2}$ près est donc : $0,39 < x < 0,40$.'
            }
          ]
        }
      ],
      finalResult: '$E = -20\\sqrt{2}$ ; $p = 6\\sqrt{3} - 10 = \\frac{1}{q}$ ; $x > 0$ ; $y = 6\\sqrt{3} - 10$ ; $0,39 < x < 0,40$.'
    },
    {
      id: 'bfem-officiel-maths-2023-ex3',
      title: 'Exercice 3 : Géométrie dans l’espace — Pyramide SMNOP',
      points: 7,
      pointsLabel: '7 points',
      intro:
        'La figure $SMNOP$ ci-dessous représente une pyramide à base rectangulaire $MNOP$, de hauteur $[SM]$. On donne : $SM = 7,5\\text{ cm}$, $MN = 4\\text{ cm}$ et $NO = 5,5\\text{ cm}$.',
      figureSvg: PYRAMIDE_SMNOP_2023_SVG,
      figureCaption:
        'Pyramide $SMNOP$ à base rectangulaire $MNOP$, de hauteur $[SM]$, et section plane $IJKL$ parallèle à la base.',
      questions: [
        {
          num: '1)',
          text: 'Calculer le volume $V_1$ de la pyramide $SMNOP$.',
          bareme: '1 pt'
        },
        {
          num: '2)',
          text: 'Montrer que $SN = 8,5\\text{ cm}$.',
          bareme: '1 pt'
        },
        {
          num: '3)',
          text: 'Soit $I$ un point de $[SM]$ tel que $SI = 6\\text{ cm}$ et $J$ celui de $[SN]$ tel que $SJ = 6,8\\text{ cm}$.',
          subs: [
            {
              num: 'a)',
              text: 'Montrer que les droites $(IJ)$ et $(MN)$ sont parallèles.',
              bareme: '1 pt'
            },
            {
              num: 'b)',
              text: 'Calculer la longueur $IJ$.',
              bareme: '1 pt'
            }
          ]
        },
        {
          num: '4)',
          text: 'Le plan passant par $I$ et parallèle à la base de la pyramide $SMNOP$ coupe les segments $[SO]$ et $[SP]$ respectivement aux points $K$ et $L$. Calculer le volume $V_2$ du solide $SIJKL$.',
          bareme: '1 pt'
        },
        {
          num: '5)',
          text: 'Un menuisier métallique veut fabriquer un récipient pour servir d’unité de mesure d’un produit céréalier qu’on doit distribuer aux populations d’une commune. Ce récipient est représenté par le solide $IJKLMNOP$ à l’échelle $\\frac{1}{5}$.',
          subs: [
            {
              num: 'a)',
              text: 'Sachant qu’un kilogramme de ce produit occupe un volume de $1\\,400\\text{ cm}^3$, déterminer à $1\\text{ g}$ près par défaut la quantité maximale en grammes de ce produit que peut contenir ce récipient.',
              bareme: '1 pt'
            },
            {
              num: 'b)',
              text: 'Le menuisier souhaite inscrire le nom de la commune sur la face $MNJI$ du récipient. Pour cela, il doit d’abord couvrir cette face avec de la feuille d’aluminium lisse. Sachant que $10\\text{ cm}^2$ de feuille d’aluminium lisse coûtent $150\\text{ FCFA}$, calculer la dépense minimale en feuille d’aluminium lisse.',
              bareme: '1 pt'
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 3',
          points: '7 points',
          items: [
            {
              ref: '1)',
              bareme: '1 pt',
              body: 'Aire de la base rectangulaire $MNOP$ : $\\mathcal{A} = MN \\times NO = 4 \\times 5,5 = 22\\text{ cm}^2$.\nVolume de la pyramide : $V_1 = \\frac{1}{3} \\times \\mathcal{A} \\times SM = \\frac{1}{3} \\times 22 \\times 7,5 = 22 \\times 2,5 = 55\\text{ cm}^3$.'
            },
            {
              ref: '2)',
              bareme: '1 pt',
              body: '$[SM]$ étant la hauteur de la pyramide, la droite $(SM)$ est perpendiculaire au plan de base $(MNOP)$, donc le triangle $SMN$ est rectangle en $M$.\nD’après le théorème de Pythagore : $SN^2 = SM^2 + MN^2 = 7,5^2 + 4^2 = 56,25 + 16 = 72,25$.\nComme $SN > 0$, on obtient $SN = \\sqrt{72,25} = 8,5\\text{ cm}$.'
            },
            {
              ref: '3) a)',
              bareme: '1 pt',
              body: 'Dans le triangle $SMN$, comparons les rapports : $\\frac{SI}{SM} = \\frac{6}{7,5} = 0,8$ et $\\frac{SJ}{SN} = \\frac{6,8}{8,5} = 0,8$.\nAinsi $\\frac{SI}{SM} = \\frac{SJ}{SN}$, et les points $S, I, M$ d’une part et $S, J, N$ d’autre part sont alignés dans le même ordre.\nD’après la réciproque du théorème de Thalès, les droites $(IJ)$ et $(MN)$ sont parallèles.'
            },
            {
              ref: '3) b)',
              bareme: '1 pt',
              body: 'Dans le triangle $SMN$ avec $I \\in [SM]$, $J \\in [SN]$ et $(IJ) \\parallel (MN)$, la conséquence du théorème de Thalès donne :\n$\\frac{IJ}{MN} = \\frac{SI}{SM} = 0,8$, d’où $IJ = 0,8 \\times 4 = 3,2\\text{ cm}$.'
            },
            {
              ref: '4)',
              bareme: '1 pt',
              body: 'La pyramide $SIJKL$ est une réduction de la pyramide $SMNOP$ de rapport $k = \\frac{SI}{SM} = \\frac{6}{7,5} = 0,8$.\nSon volume vaut : $V_2 = k^3 \\times V_1 = (0,8)^3 \\times 55 = 0,512 \\times 55 = 28,16\\text{ cm}^3$.'
            },
            {
              ref: '5) a)',
              bareme: '1 pt',
              body: 'Volume du tronc de pyramide sur la maquette : $V_{\\text{maquette}} = V_1 - V_2 = 55 - 28,16 = 26,84\\text{ cm}^3$.\nL’échelle de représentation étant $\\frac{1}{5}$, les longueurs réelles sont multipliées par $5$, donc le volume réel du récipient est :\n$V_{\\text{réel}} = 26,84 \\times 5^3 = 26,84 \\times 125 = 3\\,355\\text{ cm}^3$.\nPuisque $1\\,400\\text{ cm}^3$ correspondent à $1\\text{ kg} = 1\\,000\\text{ g}$, la quantité maximale de produit est :\n$Q = \\frac{3\\,355 \\times 1\\,000}{1\\,400} \\approx 2\\,396,43\\text{ g}$.\nÀ $1\\text{ g}$ près par défaut, le récipient peut contenir $2\\,396\\text{ g}$ de produit céréalier.'
            },
            {
              ref: '5) b)',
              bareme: '1 pt',
              body: 'La face $MNJI$ est un trapèze rectangle en $M$ et $I$, de bases $MN = 4\\text{ cm}$ et $IJ = 3,2\\text{ cm}$, et de hauteur $IM = SM - SI = 7,5 - 6 = 1,5\\text{ cm}$.\nAire sur la maquette : $\\mathcal{A}_{\\text{maquette}} = \\frac{(MN + IJ) \\times IM}{2} = \\frac{(4 + 3,2) \\times 1,5}{2} = 5,4\\text{ cm}^2$.\nÀ l’échelle $\\frac{1}{5}$, l’aire réelle de la face est multipliée par $5^2 = 25$ : $\\mathcal{A}_{\\text{réelle}} = 5,4 \\times 25 = 135\\text{ cm}^2$.\nLa dépense minimale en feuille d’aluminium lisse est : $D = \\frac{135}{10} \\times 150 = 2\\,025\\text{ FCFA}$.'
            }
          ]
        }
      ],
      finalResult: '$V_1 = 55\\text{ cm}^3$ ; $SN = 8,5\\text{ cm}$ ; $IJ = 3,2\\text{ cm}$ ; $V_2 = 28,16\\text{ cm}^3$ ; $Q = 2\\,396\\text{ g}$ ; $D = 2\\,025\\text{ FCFA}$.'
    }
  ]
};
