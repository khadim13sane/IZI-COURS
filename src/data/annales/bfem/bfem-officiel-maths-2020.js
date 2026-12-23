/**
 * Annale officielle du BFEM — Mathématiques · Session 2020 (1er groupe · Sénégal)
 * Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Format AnnalesReader DaradjiSN : questions numérotées + barèmes, tableau statistique COVID-19,
 * schéma vectoriel SVG du repère orthonormé (L1, D, rectangle MPNJ) et corrigé détaillé.
 */

const REPERE_MPNJ_2020_SVG = `
<svg viewBox="0 0 380 265" width="380" height="265" role="img" aria-label="Repère orthonormé avec la droite L1 d'équation y = x + 1, la droite D perpendiculaire en M(2;3) et le rectangle MPNJ" class="ar-svg-figure">
  <!-- Origine O=(110,165), échelle 34px par unité (x de -2 à 7, y de -3 à 4) -->
  <g stroke="#E2E8F0" stroke-width="1">
    <line x1="42" y1="29" x2="42" y2="233" />
    <line x1="76" y1="29" x2="76" y2="233" />
    <line x1="110" y1="29" x2="110" y2="233" />
    <line x1="144" y1="29" x2="144" y2="233" />
    <line x1="178" y1="29" x2="178" y2="233" />
    <line x1="212" y1="29" x2="212" y2="233" />
    <line x1="246" y1="29" x2="246" y2="233" />
    <line x1="280" y1="29" x2="280" y2="233" />
    <line x1="314" y1="29" x2="314" y2="233" />
    <line x1="348" y1="29" x2="348" y2="233" />
    <line x1="34" y1="29" x2="356" y2="29" />
    <line x1="34" y1="63" x2="356" y2="63" />
    <line x1="34" y1="97" x2="356" y2="97" />
    <line x1="34" y1="131" x2="356" y2="131" />
    <line x1="34" y1="165" x2="356" y2="165" />
    <line x1="34" y1="199" x2="356" y2="199" />
    <line x1="34" y1="233" x2="356" y2="233" />
  </g>

  <!-- Rectangle MPNJ : M(2,3)=(178,63), P(5,0)=(280,165), N(3,-2)=(212,233), J(0,1)=(110,131) -->
  <polygon points="178,63 280,165 212,233 110,131" fill="rgba(217, 74, 43, 0.12)" stroke="#D94A2B" stroke-width="2" />

  <!-- Axes -->
  <line x1="34" y1="165" x2="362" y2="165" stroke="#0D244D" stroke-width="1.8" />
  <line x1="110" y1="242" x2="110" y2="18" stroke="#0D244D" stroke-width="1.8" />
  <polygon points="362,165 354,161 354,169" fill="#0D244D" />
  <polygon points="110,18 106,26 114,26" fill="#0D244D" />

  <!-- Droite (L1) : y = x + 1 -> de (-2,-1)=(42,199) à (3,4)=(212,29) -->
  <line x1="42" y1="199" x2="212" y2="29" stroke="#0F766E" stroke-width="2.2" />
  <!-- Droite (D) : y = -x + 5 -> de (1,4)=(144,29) à (7,-2)=(348,233) -->
  <line x1="144" y1="29" x2="348" y2="233" stroke="#1D4ED8" stroke-width="2" />

  <!-- Codage angle droit en M(178,63) -->
  <polyline points="169,72 178,81 187,72" fill="none" stroke="#0D244D" stroke-width="1.6" />

  <!-- Points -->
  <circle cx="110" cy="165" r="3" fill="#0D244D" />
  <circle cx="144" cy="165" r="3" fill="#0D244D" />
  <circle cx="110" cy="131" r="4" fill="#D94A2B" />
  <circle cx="178" cy="63" r="4" fill="#D94A2B" />
  <circle cx="280" cy="165" r="4" fill="#D94A2B" />
  <circle cx="212" cy="233" r="4" fill="#D94A2B" />

  <!-- Libellés -->
  <text x="98" y="180" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">O</text>
  <text x="144" y="180" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">I</text>
  <text x="95" y="135" text-anchor="end" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">J(0;1)</text>
  <text x="184" y="53" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">M(2;3)</text>
  <text x="290" y="156" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">P(5;0)</text>
  <text x="220" y="242" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">N(3;-2)</text>

  <text x="58" y="216" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">(L₁) : y = x + 1</text>
  <text x="296" y="216" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#1D4ED8">(D) : y = -x + 5</text>
  <text x="190" y="260" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">(D) ⊥ (L₁) en M · Quadrilatère MPNJ : rectangle</text>
</svg>
`;

export const BFEM_OFFICIEL_MATHS_2020 = {
  id: 'bfem-officiel-maths-2020',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'maths',
  subjectSlug: 'maths',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2020,
  sessionLabel: 'Session 2020 · 1er groupe',
  statusLabel: 'Sujet officiel PrépaBFEM · Corrigé détaillé',
  title: 'Mathématiques — BFEM 2020 (1er groupe · PrépaBFEM)',
  durationMinutes: 120,
  durationLabel: '2 h 00',
  coefficient: 3,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_Maths_2020.html',
  description:
    'Épreuve officielle complète du BFEM 2020 (1er groupe · 2 h · Coef. 3) : Exercice 1 (Vrai/Faux, radicaux et inverses — 6 pts), Exercice 2 (Statistiques — relevé COVID-19 — 6 pts) et Exercice 3 (Géométrie analytique, droites perpendiculaires et rectangle MPNJ — 8 pts).',
  exercises: [
    {
      id: 'bfem-officiel-maths-2020-ex1',
      title: 'Exercice 1 : Vrai / Faux, radicaux et inverses',
      points: 6,
      pointsLabel: '6 points',
      questions: [
        {
          num: '1)',
          text: 'Répondre par Vrai ou Faux dans chacun des cas suivants :',
          subs: [
            { num: 'a)', text: 'Si $m < 0$, alors $\\frac{m}{\\sqrt{m^2}} = -1$.', bareme: '0,5 pt' },
            { num: 'b)', text: 'Les nombres $2 + \\sqrt{3}$ et $2 - \\sqrt{3}$ sont des inverses.', bareme: '0,5 pt' },
            { num: 'c)', text: 'L’inverse de $\\sqrt{5} + 1$ est $\\frac{4}{1 - \\sqrt{5}}$.', bareme: '0,5 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Soit $m$ un entier relatif ; on pose $x = m - 2\\sqrt{6}$ et $y = m + 2\\sqrt{6}$. Déterminer $m$ pour que $x$ et $y$ soient inverses.',
          bareme: '1,5 pt'
        },
        {
          num: '3)',
          text: 'On pose $p = 5 - 2\\sqrt{6}$ et $q = 5 + 2\\sqrt{6}$.',
          subs: [
            { num: 'a)', text: 'Exprimer $p$ en fonction de $q$.', bareme: '0,5 pt' },
            { num: 'b)', text: 'En déduire que $p^2 = \\frac{p}{q}$.', bareme: '0,5 pt' },
            { num: 'c)', text: 'Calculer $p^2$ et $q^2$.', bareme: '1 pt' },
            { num: 'd)', text: 'En déduire une écriture simplifiée de $E = \\sqrt{49 + 20\\sqrt{6}} + \\sqrt{49 - 20\\sqrt{6}}$.', bareme: '1 pt' }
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
              body: '• a) **Vrai** : si $m < 0$, alors $\\sqrt{m^2} = |m| = -m$, donc $\\frac{m}{\\sqrt{m^2}} = \\frac{m}{-m} = -1$.\n• b) **Vrai** : $(2 + \\sqrt{3})(2 - \\sqrt{3}) = 4 - 3 = 1$.\n• c) **Faux** : l’inverse de $\\sqrt{5} + 1$ est $\\frac{1}{\\sqrt{5} + 1} = \\frac{\\sqrt{5} - 1}{4} \\ne \\frac{4}{1 - \\sqrt{5}}$.'
            },
            {
              ref: '2)',
              bareme: '1,5 pt',
              body: '$x$ et $y$ sont inverses si et seulement si $x \\times y = 1$.\nOr $x \\times y = (m - 2\\sqrt{6})(m + 2\\sqrt{6}) = m^2 - 24$.\nAinsi $m^2 - 24 = 1 \\iff m^2 = 25 \\iff m = 5$ ou $m = -5$.'
            },
            {
              ref: '3) a)',
              bareme: '0,5 pt',
              body: 'D’après la question 2) avec $m = 5$, $p$ et $q$ sont inverses : $p \\times q = 1$, donc $p = \\frac{1}{q}$.'
            },
            {
              ref: '3) b)',
              bareme: '0,5 pt',
              body: '$p^2 = p \\times p = p \\times \\frac{1}{q} = \\frac{p}{q}$.'
            },
            {
              ref: '3) c)',
              bareme: '1 pt',
              body: '$p^2 = (5 - 2\\sqrt{6})^2 = 25 - 20\\sqrt{6} + 24 = 49 - 20\\sqrt{6}$.\n$q^2 = (5 + 2\\sqrt{6})^2 = 25 + 20\\sqrt{6} + 24 = 49 + 20\\sqrt{6}$.'
            },
            {
              ref: '3) d)',
              bareme: '1 pt',
              body: '$E = \\sqrt{q^2} + \\sqrt{p^2} = |q| + |p|$.\nOr $q = 5 + 2\\sqrt{6} > 0$, et $5^2 = 25 > 24 = (2\\sqrt{6})^2 \\implies p = 5 - 2\\sqrt{6} > 0$.\nDonc $E = q + p = (5 + 2\\sqrt{6}) + (5 - 2\\sqrt{6}) = 10$.'
            }
          ]
        }
      ],
      finalResult: '1) Vrai, Vrai, Faux · 2) $m = 5$ ou $m = -5$ · 3) $p^2 = 49 - 20\\sqrt{6}$, $q^2 = 49 + 20\\sqrt{6}$, $E = 10$.'
    },
    {
      id: 'bfem-officiel-maths-2020-ex2',
      title: 'Exercice 2 : Statistiques — Suivi épidémiologique COVID-19',
      points: 6,
      pointsLabel: '6 points',
      intro:
        'Pour sensibiliser davantage les populations sur la protection des personnes âgées contre la COVID-19, une structure sanitaire a relevé dans sa zone les $62$ malades durant une période de trois semaines, répartis en cas importés (CI), cas contacts (CC) et cas de transmission communautaire (TC). On sait que $25\\%$ des cas importés, $50\\%$ des cas contacts et $10\\%$ des cas de transmission communautaire sont des malades âgés de plus de $60$ ans, et que le taux de mortalité de la maladie pour cette tranche d’âge est estimé à $15\\%$.',
      dataTable: {
        headers: ['Relevé', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'],
        rows: [
          ['Ligne 1', 'TC', 'CI', 'TC', 'CC', 'CC', 'CC', 'TC', 'TC', 'CC', 'CI', 'CC'],
          ['Ligne 2', 'CC', 'TC', 'CC', 'TC', 'CC', 'CC', 'TC', 'TC', 'CC', 'TC', 'TC'],
          ['Ligne 3', 'CC', 'CC', 'TC', 'CC', 'CC', 'TC', 'TC', 'CC', 'CI', 'CI', 'CC'],
          ['Ligne 4', 'CC', 'CC', 'TC', 'TC', 'CI', 'CI', 'CC', 'TC', 'CC', 'CC', 'CC'],
          ['Ligne 5', 'CI', 'CI', 'TC', 'CC', 'CC', 'TC', 'CC', 'CI', 'CC', 'CI', 'CI'],
          ['Ligne 6', 'CI', 'CC', 'CC', 'TC', 'TC', 'CC', 'CC', '—', '—', '—', '—']
        ]
      },
      questions: [
        {
          num: '1)',
          text: 'En utilisant les outils mathématiques au programme (population, caractère, tableau des effectifs), déterminer le nombre de décès attendus chez les malades de plus de $60$ ans dans cette structure durant ces trois semaines.',
          bareme: '6 pts'
        }
      ],
      solutionTable: {
        headers: ['Modalités', 'CI (Cas importés)', 'CC (Cas contacts)', 'TC (Transmission communautaire)', 'Total'],
        rows: [
          ['Effectifs', '$12$', '$30$', '$20$', '$62$'],
          ['Part des plus de 60 ans', '$25\\%$', '$50\\%$', '$10\\%$', '—'],
          ['Malades de plus de 60 ans', '$3$', '$15$', '$2$', '$20$']
        ]
      },
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 2',
          points: '6 points',
          items: [
            {
              ref: '1.',
              bareme: '1 pt',
              body: '• **Population étudiée** : l’ensemble des $62$ malades de la COVID-19 recensés dans la structure sanitaire.\n• **Caractère étudié** : le type (ou mode) de contamination (caractère qualitatif à $3$ modalités : CI, CC, TC).'
            },
            {
              ref: '2.',
              bareme: '2 pts',
              body: 'Dépouillement du relevé (tableau ci-dessus) : $n_{\\text{CI}} = 12$, $n_{\\text{CC}} = 30$, $n_{\\text{TC}} = 20$, soit un effectif total $N = 12 + 30 + 20 = 62$ malades.'
            },
            {
              ref: '3.',
              bareme: '1,5 pt',
              body: 'Nombre de malades âgés de plus de $60$ ans :\n$N_{>60} = 25\\% \\times 12 + 50\\% \\times 30 + 10\\% \\times 20 = 3 + 15 + 2 = 20$ malades.'
            },
            {
              ref: '4.',
              bareme: '1,5 pt',
              body: 'Nombre de décès attendus chez les plus de $60$ ans (taux de mortalité de $15\\%$) :\n$D = 15\\% \\times 20 = \\frac{15 \\times 20}{100} = 3$ décès.'
            }
          ]
        }
      ],
      finalResult: 'Effectifs : CI $= 12$, CC $= 30$, TC $= 20$ (total $62$) ; $20$ malades de plus de $60$ ans ; **$3$ décès attendus**.'
    },
    {
      id: 'bfem-officiel-maths-2020-ex3',
      title: 'Exercice 3 : Géométrie analytique — Droites et quadrilatère MPNJ',
      points: 8,
      pointsLabel: '8 points',
      intro:
        'Dans le plan muni d’un repère orthonormé $(O, \\overrightarrow{OI}, \\overrightarrow{OJ})$, on donne les droites $(L_1)$ et $(L_2)$ d’équations $(L_1) : ax + y + c = 0$ et $(L_2) : y = mx + p$, où $a, c, m$ et $p$ sont des nombres réels avec $a$ et $m$ non nuls.',
      figureSvg: REPERE_MPNJ_2020_SVG,
      figureCaption: 'Construction des droites $(L_1)$ et $(D)$ et du rectangle $MPNJ$ dans le repère orthonormé $(O, \\overrightarrow{OI}, \\overrightarrow{OJ})$.',
      questions: [
        {
          num: '1)',
          text: 'Recopier et compléter correctement les phrases suivantes :',
          subs: [
            { num: 'a)', text: 'Le coefficient directeur de la droite $(L_1)$ est le réel ………', bareme: '0,5 pt' },
            { num: 'b)', text: 'Un vecteur directeur de la droite $(L_2)$ est ………', bareme: '0,5 pt' },
            { num: 'c)', text: 'Les droites $(L_1)$ et $(L_2)$ sont parallèles si et seulement si $m =$ ………', bareme: '0,5 pt' },
            { num: 'd)', text: 'Les droites $(L_1)$ et $(L_2)$ sont perpendiculaires si et seulement si $m =$ ………', bareme: '0,5 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Construire la droite $(L_1)$ en prenant $OI = OJ = 1\\text{ cm}$, $a = -1$ et $c = -1$. Placer le point $P(5 ; 0)$.',
          bareme: '2 pts'
        },
        {
          num: '3)',
          text: 'Déterminer une équation de la droite $(D)$ perpendiculaire à la droite $(L_1)$ au point $M(2 ; 3)$, puis la tracer.',
          bareme: '2 pts'
        },
        {
          num: '4)',
          text: 'Soit $N$ l’image du point $J(0 ; 1)$ par la translation de vecteur $\\overrightarrow{MP}$.',
          subs: [
            { num: 'a)', text: 'Montrer que $MJ = PN$.', bareme: '1 pt' },
            { num: 'b)', text: 'En déduire la nature exacte du quadrilatère $MPNJ$.', bareme: '1 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 3',
          points: '8 points',
          items: [
            {
              ref: '1)',
              bareme: '2 pts',
              body: '$(L_1) : ax + y + c = 0 \\iff y = -ax - c$.\n• a) Le coefficient directeur de $(L_1)$ est **$-a$**.\n• b) Un vecteur directeur de $(L_2)$ est **$\\vec{u}(1 ; m)$**.\n• c) $(L_1) \\parallel (L_2) \\iff m = -a$.\n• d) $(L_1) \\perp (L_2) \\iff (-a) \\times m = -1 \\iff m = \\frac{1}{a}$.'
            },
            {
              ref: '2)',
              bareme: '2 pts',
              body: 'Pour $a = -1$ et $c = -1$, $(L_1)$ a pour équation $-x + y - 1 = 0$, soit $y = x + 1$.\nElle passe par $J(0 ; 1)$ et $M(2 ; 3)$ (voir figure ci-dessus, ainsi que $P(5 ; 0)$).'
            },
            {
              ref: '3)',
              bareme: '2 pts',
              body: 'Soit $(D) : y = rx + q$. Comme $(D) \\perp (L_1)$ et que le coefficient directeur de $(L_1)$ vaut $1$, on a $r \\times 1 = -1 \\implies r = -1$, donc $(D) : y = -x + q$.\nOr $M(2 ; 3) \\in (D) \\implies 3 = -2 + q \\implies q = 5$.\nAinsi, **$(D) : y = -x + 5$** (on vérifie que $P(5 ; 0) \\in (D)$ car $-5 + 5 = 0$).'
            },
            {
              ref: '4) a)',
              bareme: '1 pt',
              body: '$N$ est l’image de $J$ par la translation de vecteur $\\overrightarrow{MP}$, donc $\\overrightarrow{JN} = \\overrightarrow{MP}$.\nLe quadrilatère $MPNJ$ est donc un parallélogramme, ce qui entraîne $\\overrightarrow{MJ} = \\overrightarrow{PN}$ et par suite **$MJ = PN$**.'
            },
            {
              ref: '4) b)',
              bareme: '1 pt',
              body: 'On sait que $MPNJ$ est un parallélogramme. De plus, $M \\in (L_1)$ et $J \\in (L_1)$ (car $0 + 1 = 1$), et $M \\in (D)$ et $P \\in (D)$ (car $-5 + 5 = 0$). Comme $(D) \\perp (L_1)$ en $M$, l’angle $\\widehat{PMJ} = 90^\\circ$.\nUn parallélogramme possédant un angle droit est un **rectangle** (et $MJ = 2\\sqrt{2} \\ne 3\\sqrt{2} = MP$, donc ce n’est pas un carré). $MPNJ$ est exactement un **rectangle**.'
            }
          ]
        }
      ],
      finalResult: '$(L_1) : y = x + 1$ ; $(D) : y = -x + 5$ ; $N(3 ; -2)$ ; $MPNJ$ est un rectangle.'
    }
  ]
};
