/**
 * Annale officielle du BFEM — Mathématiques · Session 2021 (1er groupe · Sénégal)
 * Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Format AnnalesReader DaradjiSN : questions numérotées + barèmes alignés à droite,
 * 2 schémas vectoriels SVG (triangle ACD / Thalès + cône de révolution) et corrigé détaillé.
 */

const TRIANGLE_THALES_2021_SVG = `
<svg viewBox="0 0 360 215" width="360" height="215" role="img" aria-label="Triangle ACD rectangle en C avec BE parallèle à CD, BC = 4, BE = 3 et CD = 5" class="ar-svg-figure">
  <!-- Triangle ACD rectangle en C : A=(44,175), C=(304,175), D=(304,45) ; B=(200,175), E=(200,97) -->
  <polygon points="44,175 304,175 304,45" fill="rgba(59, 130, 246, 0.06)" stroke="#0D244D" stroke-width="2" />
  <line x1="200" y1="175" x2="200" y2="97" stroke="#D94A2B" stroke-width="2.2" />

  <!-- Codage angle droit en C et en B -->
  <polyline points="292,175 292,163 304,163" fill="none" stroke="#0F766E" stroke-width="1.6" />
  <polyline points="188,175 188,163 200,163" fill="none" stroke="#D94A2B" stroke-width="1.4" />

  <!-- Sommets -->
  <circle cx="44" cy="175" r="3.5" fill="#0D244D" />
  <circle cx="200" cy="175" r="3.5" fill="#D94A2B" />
  <circle cx="304" cy="175" r="3.5" fill="#0D244D" />
  <circle cx="304" cy="45" r="3.5" fill="#0D244D" />
  <circle cx="200" cy="97" r="3.5" fill="#D94A2B" />

  <!-- Libellés -->
  <text x="32" y="182" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">A</text>
  <text x="200" y="193" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">B</text>
  <text x="312" y="182" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">C</text>
  <text x="312" y="46" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">D</text>
  <text x="193" y="88" text-anchor="end" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">E</text>

  <!-- Cotations -->
  <text x="122" y="192" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="600" fill="#0F766E">AB = m</text>
  <text x="252" y="192" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="600" fill="#334155">BC = 4</text>
  <text x="218" y="140" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">BE = 3</text>
  <text x="322" y="114" font-family="Sora, sans-serif" font-size="11" font-weight="600" fill="#334155">CD = 5</text>

  <text x="180" y="210" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">(BE) // (CD) · Triangle ACD rectangle en C · AC = n</text>
</svg>
`;

const CONE_2021_SVG = `
<svg viewBox="0 0 340 250" width="340" height="250" role="img" aria-label="Cône de révolution de sommet S, centre de base O, rayon OA = 6u et demi-angle au sommet alpha = 30 degrés" class="ar-svg-figure">
  <!-- Base elliptique de centre O=(170,192), rx=86, ry=24 -->
  <ellipse cx="170" cy="192" rx="86" ry="24" fill="rgba(15, 118, 110, 0.08)" stroke="#0D244D" stroke-width="2" />
  <!-- Section parallèle au tiers depuis S=(170,26) : y = 26 + 55.3 = 81.3, rx = 28.7, ry = 8 -->
  <ellipse cx="170" cy="82" rx="29" ry="8.5" fill="rgba(217, 74, 43, 0.16)" stroke="#D94A2B" stroke-width="1.8" />

  <!-- Génératrices et hauteur [SO] -->
  <line x1="170" y1="26" x2="84" y2="192" stroke="#0D244D" stroke-width="2" />
  <line x1="170" y1="26" x2="256" y2="192" stroke="#0D244D" stroke-width="2" />
  <line x1="170" y1="26" x2="170" y2="192" stroke="#0F766E" stroke-width="1.8" stroke-dasharray="5,3" />
  <line x1="170" y1="192" x2="256" y2="192" stroke="#D94A2B" stroke-width="2" />

  <!-- Codage angle droit en O -->
  <polyline points="170,180 182,180 182,192" fill="none" stroke="#0F766E" stroke-width="1.5" />
  <!-- Arc angle alpha au sommet S -->
  <path d="M 170 60 A 34 34 0 0 0 185 56" fill="none" stroke="#D94A2B" stroke-width="1.6" />

  <!-- Sommets -->
  <circle cx="170" cy="26" r="3.5" fill="#0D244D" />
  <circle cx="170" cy="192" r="3.5" fill="#0F766E" />
  <circle cx="256" cy="192" r="3.5" fill="#D94A2B" />

  <!-- Libellés -->
  <text x="170" y="18" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">S</text>
  <text x="160" y="206" text-anchor="end" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0F766E">O</text>
  <text x="266" y="197" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">A</text>
  <text x="186" y="70" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">α = 30°</text>
  <text x="213" y="185" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">OA = 6u</text>

  <text x="170" y="238" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">Cône de révolution · Hauteur [SO] · Génératrice [SA]</text>
</svg>
`;

export const BFEM_OFFICIEL_MATHS_2021 = {
  id: 'bfem-officiel-maths-2021',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'maths',
  subjectSlug: 'maths',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2021,
  sessionLabel: 'Session 2021 · 1er groupe',
  statusLabel: 'Sujet officiel PrépaBFEM · Corrigé détaillé',
  title: 'Mathématiques — BFEM 2021 (1er groupe · PrépaBFEM)',
  durationMinutes: 120,
  durationLabel: '2 h 00',
  coefficient: 3,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_Maths_2021.html',
  description:
    'Épreuve officielle complète du BFEM 2021 (1er groupe · 2 h · Coef. 3) : Exercice 1 (Calculs avec radicaux et encadrement — 6 pts), Exercice 2 (Équation, système, théorème de Thalès et cosinus — 7 pts) et Exercice 3 (Cône de révolution et tronc de cône — 7 pts).',
  exercises: [
    {
      id: 'bfem-officiel-maths-2021-ex1',
      title: 'Exercice 1 : Radicaux et encadrement',
      points: 6,
      pointsLabel: '6 points',
      questions: [
        {
          num: '1)',
          text: 'On considère les réels $A = (2 - \\sqrt{5})(2 + \\sqrt{5})^2$ et $B = 3\\sqrt{12} - \\frac{1}{2}\\sqrt{108} - \\sqrt{8} \\times \\sqrt{2}$, ainsi que $a = -3\\sqrt{3} + 4$, $b = -2 - \\sqrt{5}$, $c = 2 + \\sqrt{5}$ et $d = 3\\sqrt{3} - 4$. Parmi $a$, $b$, $c$ et $d$, indiquer celui qui est égal à $A$ et celui qui est égal à $B$.',
          bareme: '1,5 pt'
        },
        {
          num: '2)',
          text: 'On donne $x = \\frac{-1}{3 - 2\\sqrt{2}}$, $y = \\sqrt{\\frac{1}{2}} - \\sqrt{\\frac{3}{2}}$ et $z = \\sqrt{\\frac{1}{2}} + \\sqrt{\\frac{3}{2}}$.',
          subs: [
            {
              num: 'a)',
              text: 'Montrer que $x = -3 - 2\\sqrt{2}$.',
              bareme: '1 pt'
            },
            {
              num: 'b)',
              text: 'Donner un encadrement de $x$ à $10^{-1}$ près sachant que $1,414 < \\sqrt{2} < 1,415$.',
              bareme: '1 pt'
            },
            {
              num: 'c)',
              text: 'Calculer $y^2$ et $z^2$.',
              bareme: '1 pt'
            },
            {
              num: 'd)',
              text: 'Déduire de la question précédente que $\\sqrt{2 - \\sqrt{3}} + \\sqrt{2 + \\sqrt{3}} = \\sqrt{6}$.',
              bareme: '1,5 pt'
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 1',
          points: '6 points',
          items: [
            {
              ref: '1)',
              bareme: '1,5 pt',
              body: '$A = \\bigl[(2 - \\sqrt{5})(2 + \\sqrt{5})\\bigr](2 + \\sqrt{5}) = (4 - 5)(2 + \\sqrt{5}) = -(2 + \\sqrt{5}) = -2 - \\sqrt{5} = b$.\n$B = 3(2\\sqrt{3}) - \\frac{1}{2}(6\\sqrt{3}) - \\sqrt{16} = 6\\sqrt{3} - 3\\sqrt{3} - 4 = 3\\sqrt{3} - 4 = d$.\nDonc **$A = b$** et **$B = d$**.'
            },
            {
              ref: '2) a)',
              bareme: '1 pt',
              body: 'En multipliant par l’expression conjuguée $(3 + 2\\sqrt{2})$ :\n$x = \\frac{-1(3 + 2\\sqrt{2})}{(3 - 2\\sqrt{2})(3 + 2\\sqrt{2})} = \\frac{-3 - 2\\sqrt{2}}{9 - 8} = -3 - 2\\sqrt{2}$.'
            },
            {
              ref: '2) b)',
              bareme: '1 pt',
              body: 'On a $1,414 < \\sqrt{2} < 1,415 \\implies 2,828 < 2\\sqrt{2} < 2,830 \\implies -2,830 < -2\\sqrt{2} < -2,828$.\nEn ajoutant $-3$ : $-5,830 < x < -5,828$.\nEncadrement à $10^{-1}$ près : $-5,9 < x < -5,8$.'
            },
            {
              ref: '2) c)',
              bareme: '1 pt',
              body: '$y^2 = \\left(\\sqrt{\\frac{1}{2}} - \\sqrt{\\frac{3}{2}}\\right)^2 = \\frac{1}{2} - 2\\sqrt{\\frac{3}{4}} + \\frac{3}{2} = 2 - \\sqrt{3}$.\n$z^2 = \\left(\\sqrt{\\frac{1}{2}} + \\sqrt{\\frac{3}{2}}\\right)^2 = \\frac{1}{2} + 2\\sqrt{\\frac{3}{4}} + \\frac{3}{2} = 2 + \\sqrt{3}$.'
            },
            {
              ref: '2) d)',
              bareme: '1,5 pt',
              body: '$\\sqrt{2 - \\sqrt{3}} + \\sqrt{2 + \\sqrt{3}} = \\sqrt{y^2} + \\sqrt{z^2} = |y| + |z|$.\nOr $\\frac{1}{2} < \\frac{3}{2} \\implies y < 0$, donc $|y| = -y = \\sqrt{\\frac{3}{2}} - \\sqrt{\\frac{1}{2}}$, tandis que $z > 0$, donc $|z| = z = \\sqrt{\\frac{1}{2}} + \\sqrt{\\frac{3}{2}}$.\nD’où $\\sqrt{2 - \\sqrt{3}} + \\sqrt{2 + \\sqrt{3}} = \\left(\\sqrt{\\frac{3}{2}} - \\sqrt{\\frac{1}{2}}\\right) + \\left(\\sqrt{\\frac{1}{2}} + \\sqrt{\\frac{3}{2}}\\right) = 2\\sqrt{\\frac{3}{2}} = \\sqrt{4 \\times \\frac{3}{2}} = \\sqrt{6}$.'
            }
          ]
        }
      ],
      finalResult: '$A = b$ ; $B = d$ ; $x = -3 - 2\\sqrt{2}$ ; $-5,9 < x < -5,8$ ; $y^2 = 2 - \\sqrt{3}$ ; $z^2 = 2 + \\sqrt{3}$.'
    },
    {
      id: 'bfem-officiel-maths-2021-ex2',
      title: 'Exercice 2 : Équation, système, Thalès et trigonométrie',
      points: 7,
      pointsLabel: '7 points',
      figureSvg: TRIANGLE_THALES_2021_SVG,
      figureCaption: 'Figure de la question 3 : triangle $ACD$ rectangle en $C$ avec $(BE) \\parallel (CD)$.',
      questions: [
        {
          num: '1)',
          text: 'On considère l’équation $0,2y - \\frac{1}{5}x = 0,8$. Parmi les couples suivants, trouver ceux qui sont solutions : a) $(0 ; -1)$ ; b) $\\left(0,5 ; \\frac{9}{2}\\right)$ ; c) $(\\pi ; 7,14)$ ; d) $\\left(-\\frac{6}{7} ; \\frac{22}{7}\\right)$.',
          bareme: '1,5 pt'
        },
        {
          num: '2)',
          text: 'Résoudre dans $\\mathbb{R}^2$ le système d’équations : $\\begin{cases} x - y + 4 = 0 \\\\ x - \\frac{3}{5}y = 0 \\end{cases}$.',
          bareme: '1,5 pt'
        },
        {
          num: '3)',
          text: 'Sur la figure ci-dessus, $ACD$ est un triangle rectangle en $C$ et $(BE) \\parallel (CD)$. On donne $BC = 4$, $CD = 5$, $BE = 3$, et on pose $AB = m$ et $AC = n$.',
          subs: [
            {
              num: 'a)',
              text: 'Montrer que les réels $m$ et $n$ vérifient le système : $\\begin{cases} n = m + 4 \\\\ 5m - 3n = 0 \\end{cases}$.',
              bareme: '1,5 pt'
            },
            {
              num: 'b)',
              text: 'Calculer $m$ et $n$.',
              bareme: '1 pt'
            },
            {
              num: 'c)',
              text: 'Calculer $\\cos\\widehat{BAE}$.',
              bareme: '1,5 pt'
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 2',
          points: '7 points',
          items: [
            {
              ref: '1)',
              bareme: '1,5 pt',
              body: 'Comme $\\frac{1}{5} = 0,2$, l’équation équivaut à $0,2(y - x) = 0,8 \\iff y - x = 4$.\n• a) $-1 - 0 = -1 \\ne 4$ (non).\n• b) $\\frac{9}{2} - 0,5 = 4,5 - 0,5 = 4$ (**oui**).\n• c) $7,14 - \\pi \\ne 4$ car $\\pi \\ne 3,14$ (non).\n• d) $\\frac{22}{7} - \\left(-\\frac{6}{7}\\right) = \\frac{28}{7} = 4$ (**oui**).\nLes couples solutions sont **b) $\\left(0,5 ; \\frac{9}{2}\\right)$** et **d) $\\left(-\\frac{6}{7} ; \\frac{22}{7}\\right)$**.'
            },
            {
              ref: '2)',
              bareme: '1,5 pt',
              body: 'De la 2e équation, $x = \\frac{3}{5}y$. En reportant dans la 1re : $\\frac{3}{5}y - y + 4 = 0 \\iff -\\frac{2}{5}y = -4 \\iff y = 10$.\nAlors $x = \\frac{3}{5} \\times 10 = 6$. Ensemble solution : $S = \\{(6 ; 10)\\}$.'
            },
            {
              ref: '3) a)',
              bareme: '1,5 pt',
              body: '• $B \\in [AC]$, donc $AC = AB + BC$, soit $n = m + 4$.\n• Dans le triangle $ACD$ avec $B \\in [AC]$, $E \\in [AD]$ et $(BE) \\parallel (CD)$, le théorème de Thalès donne $\\frac{AB}{AC} = \\frac{BE}{CD} \\iff \\frac{m}{n} = \\frac{3}{5} \\iff 5m - 3n = 0$.'
            },
            {
              ref: '3) b)',
              bareme: '1 pt',
              body: 'Le système $\\begin{cases} m - n + 4 = 0 \\\\ m - \\frac{3}{5}n = 0 \\end{cases}$ est identique à celui de la question 2) : on obtient donc **$m = 6$** et **$n = 10$**.'
            },
            {
              ref: '3) c)',
              bareme: '1,5 pt',
              body: 'L’angle $\\widehat{BAE}$ coïncide avec $\\widehat{CAD}$. Dans le triangle $ACD$ rectangle en $C$, le théorème de Pythagore donne :\n$AD^2 = AC^2 + CD^2 = 10^2 + 5^2 = 125 \\implies AD = \\sqrt{125} = 5\\sqrt{5}$.\nDonc $\\cos\\widehat{BAE} = \\cos\\widehat{CAD} = \\frac{AC}{AD} = \\frac{10}{5\\sqrt{5}} = \\frac{2}{\\sqrt{5}} = \\frac{2\\sqrt{5}}{5}$.'
            }
          ]
        }
      ],
      finalResult: 'Couples b) et d) ; $S = \\{(6 ; 10)\\}$ ; $m = 6$, $n = 10$ ; $\\cos\\widehat{BAE} = \\frac{2\\sqrt{5}}{5}$.'
    },
    {
      id: 'bfem-officiel-maths-2021-ex3',
      title: 'Exercice 3 : Géométrie dans l’espace — Cône de révolution',
      points: 7,
      pointsLabel: '7 points',
      intro: 'Le dessin ci-dessous est une représentation en perspective cavalière d’un solide de sommet $S$, de centre de base $O$ et de point $A$ sur le bord de la base.',
      figureSvg: CONE_2021_SVG,
      figureCaption: 'Cône de révolution de sommet $S$, de hauteur $[SO]$, de rayon $[OA]$ et de demi-angle au sommet $\\alpha = \\widehat{OSA} = 30^\\circ$.',
      questions: [
        {
          num: '1)',
          text: 'À partir de la figure ci-dessus, répondre aux questions suivantes :',
          subs: [
            { num: 'a)', text: 'Indiquer le nom du solide qu’elle représente.', bareme: '0,3 pt' },
            { num: 'b)', text: 'Que représente le segment $[SO]$ pour ce solide ?', bareme: '0,3 pt' },
            { num: 'c)', text: 'Que représente le segment $[SA]$ pour ce solide ?', bareme: '0,3 pt' },
            { num: 'd)', text: 'Que représente le disque de rayon $[AO]$ pour ce solide ?', bareme: '0,3 pt' },
            { num: 'e)', text: 'L’expression $\\pi \\times OA \\times SA$ est l’aire d’une partie de ce solide. Laquelle ?', bareme: '0,3 pt' }
          ]
        },
        {
          num: '2)',
          text: 'On donne $\\alpha = \\widehat{OSA} = 30^\\circ$ et $OA = 6u$, où $u$ est une unité de longueur.',
          subs: [
            { num: 'a)', text: 'Justifier que le segment $[SA]$ mesure $12u$.', bareme: '1 pt' },
            { num: 'b)', text: 'Justifier que le segment $[SO]$ mesure $6\\sqrt{3}u$.', bareme: '1 pt' },
            { num: 'c)', text: 'Calculer l’aire de la surface totale de ce solide en fonction de $u$.', bareme: '1 pt' },
            { num: 'd)', text: 'Calculer le volume de ce solide en fonction de $u$.', bareme: '1 pt' }
          ]
        },
        {
          num: '3)',
          text: 'Pour fabriquer un récipient qui doit contenir des sachets de jus de fruit de $30\\text{ cL}$, un Groupement d’Intérêt Économique (GIE) dispose d’un solide en matière plastique ayant la forme du solide ci-dessus avec $OA = 6\\text{ dm}$ et $\\alpha = 30^\\circ$. On sectionne ce solide par un plan parallèle au plan de base situé à $4\\sqrt{3}\\text{ dm}$ à partir du point $O$ pour obtenir une bassine en forme de tronc de cône. Déterminer le nombre maximal de sachets que ce récipient peut contenir.',
          bareme: '1,5 pt'
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 3',
          points: '7 points',
          items: [
            {
              ref: '1)',
              bareme: '1,5 pt',
              body: 'a) Ce solide est un **cône de révolution**.\nb) $[SO]$ est la **hauteur** du cône.\nc) $[SA]$ est une **génératrice** du cône.\nd) Le disque de rayon $[AO]$ est la **base** du cône.\ne) $\\pi \\times OA \\times SA$ est l’**aire latérale** du cône.'
            },
            {
              ref: '2) a)',
              bareme: '1 pt',
              body: 'Le triangle $SAO$ est rectangle en $O$. On a $\\sin\\widehat{OSA} = \\frac{OA}{SA}$, d’où $SA = \\frac{OA}{\\sin 30^\\circ} = \\frac{6u}{1/2} = 12u$.'
            },
            {
              ref: '2) b)',
              bareme: '1 pt',
              body: 'Dans le triangle $SAO$ rectangle en $O$ : $\\cos 30^\\circ = \\frac{SO}{SA}$, d’où $SO = SA \\times \\cos 30^\\circ = 12u \\times \\frac{\\sqrt{3}}{2} = 6\\sqrt{3}u$.'
            },
            {
              ref: '2) c)',
              bareme: '1 pt',
              body: 'Aire de base : $\\mathcal{A}_B = \\pi \\times OA^2 = 36\\pi u^2$.\nAire latérale : $\\mathcal{A}_L = \\pi \\times OA \\times SA = \\pi \\times 6u \\times 12u = 72\\pi u^2$.\nAire totale : $\\mathcal{A}_T = 36\\pi u^2 + 72\\pi u^2 = 108\\pi u^2$.'
            },
            {
              ref: '2) d)',
              bareme: '1 pt',
              body: 'Volume du cône : $V = \\frac{1}{3} \\times \\mathcal{A}_B \\times SO = \\frac{1}{3} \\times 36\\pi u^2 \\times 6\\sqrt{3}u = 72\\pi\\sqrt{3}\\,u^3$.'
            },
            {
              ref: '3)',
              bareme: '1,5 pt',
              body: 'La hauteur du petit cône retiré est $h’ = SO - 4\\sqrt{3} = 6\\sqrt{3} - 4\\sqrt{3} = 2\\sqrt{3}\\text{ dm}$, d’où le rapport de réduction $k = \\frac{2\\sqrt{3}}{6\\sqrt{3}} = \\frac{1}{3}$.\nVolume du tronc de cône : $V_{TC} = V(1 - k^3) = 72\\pi\\sqrt{3}\\left(1 - \\frac{1}{27}\\right) = 72\\pi\\sqrt{3} \\times \\frac{26}{27} = \\frac{208\\pi\\sqrt{3}}{3} \\approx 377,27\\text{ dm}^3$.\nUn sachet occupe $30\\text{ cL} = 0,3\\text{ L} = 0,3\\text{ dm}^3$.\nNombre maximal de sachets : $n = \\frac{377,27}{0,3} \\approx 1\\,257,5$, soit **$1\\,257$ sachets**.'
            }
          ]
        }
      ],
      finalResult: '$SA = 12u$ ; $SO = 6\\sqrt{3}u$ ; $\\mathcal{A}_T = 108\\pi u^2$ ; $V = 72\\pi\\sqrt{3}\\,u^3$ ; $n = 1\\,257$ sachets.'
    }
  ]
};
