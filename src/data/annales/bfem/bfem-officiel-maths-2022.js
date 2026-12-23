/**
 * Annale officielle du BFEM — Mathématiques · Session 2022 (1er groupe · Sénégal)
 * Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Format AnnalesReader DaradjiSN : tableau QCM 6 questions, questions numérotées + barèmes,
 * 2 schémas vectoriels SVG (résolution graphique + pyramide SABCD) et corrigé détaillé.
 */

const REPERE_INEQUATIONS_2022_SVG = `
<svg viewBox="0 0 400 255" width="400" height="255" role="img" aria-label="Résolution graphique du système x+y > 12 et 2x+5y <= 36 dans un repère orthonormé" class="ar-svg-figure">
  <!-- Grille de fond (x de 0 à 18, y de 0 à 12 ; origine (40,210), ux=18, uy=15) -->
  <g stroke="#E2E8F0" stroke-width="1">
    <line x1="40" y1="30" x2="40" y2="210" />
    <line x1="76" y1="30" x2="76" y2="210" />
    <line x1="112" y1="30" x2="112" y2="210" />
    <line x1="148" y1="30" x2="148" y2="210" />
    <line x1="184" y1="30" x2="184" y2="210" />
    <line x1="220" y1="30" x2="220" y2="210" />
    <line x1="256" y1="30" x2="256" y2="210" />
    <line x1="292" y1="30" x2="292" y2="210" />
    <line x1="328" y1="30" x2="328" y2="210" />
    <line x1="364" y1="30" x2="364" y2="210" />
    <line x1="40" y1="180" x2="372" y2="180" />
    <line x1="40" y1="150" x2="372" y2="150" />
    <line x1="40" y1="120" x2="372" y2="120" />
    <line x1="40" y1="90" x2="372" y2="90" />
    <line x1="40" y1="60" x2="372" y2="60" />
    <line x1="40" y1="30" x2="372" y2="30" />
  </g>

  <!-- Zone solution (triangle entre (8,4), (12,0), (18,0)) -->
  <polygon points="184,150 256,210 364,210" fill="rgba(15, 118, 110, 0.16)" stroke="none" />

  <!-- Axes -->
  <line x1="34" y1="210" x2="380" y2="210" stroke="#0D244D" stroke-width="1.8" />
  <line x1="40" y1="216" x2="40" y2="22" stroke="#0D244D" stroke-width="1.8" />
  <polygon points="380,210 372,206 372,214" fill="#0D244D" />
  <polygon points="40,22 36,30 44,30" fill="#0D244D" />

  <!-- Droite (D1) : x + y = 12 (pointillés car inégalité stricte) -->
  <line x1="40" y1="30" x2="256" y2="210" stroke="#D94A2B" stroke-width="2" stroke-dasharray="6,4" />
  <!-- Droite (D2) : 2x + 5y = 36 (trait plein) -->
  <line x1="40" y1="102" x2="364" y2="210" stroke="#0F766E" stroke-width="2.2" />

  <!-- Point d'intersection I(8 ; 4) -->
  <circle cx="184" cy="150" r="3.5" fill="#0D244D" />

  <!-- Les 8 couples entiers solutions (x >= 1, y >= 1) -->
  <g fill="#D94A2B">
    <circle cx="220" cy="165" r="3.2" />
    <circle cx="238" cy="180" r="3.2" />
    <circle cx="256" cy="180" r="3.2" />
    <circle cx="274" cy="180" r="3.2" />
    <circle cx="256" cy="195" r="3.2" />
    <circle cx="274" cy="195" r="3.2" />
    <circle cx="292" cy="195" r="3.2" />
    <circle cx="310" cy="195" r="3.2" />
  </g>

  <!-- Graduations -->
  <g font-family="Sora, sans-serif" font-size="10" fill="#475569" text-anchor="middle">
    <text x="32" y="223">0</text>
    <text x="112" y="224">4</text>
    <text x="184" y="224">8</text>
    <text x="256" y="224">12</text>
    <text x="328" y="224">16</text>
    <text x="364" y="224">18</text>
  </g>
  <g font-family="Sora, sans-serif" font-size="10" fill="#475569" text-anchor="end">
    <text x="34" y="184">2</text>
    <text x="34" y="154">4</text>
    <text x="34" y="124">6</text>
    <text x="34" y="94">8</text>
    <text x="34" y="34">12</text>
  </g>

  <!-- Légendes -->
  <text x="384" y="214" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">x</text>
  <text x="28" y="24" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">y</text>
  <text x="108" y="72" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#D94A2B">(D₁) : x + y = 12</text>
  <text x="245" y="142" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">(D₂) : 2x + 5y = 36</text>
  <text x="186" y="140" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#0D244D">I(8 ; 4)</text>
  <text x="205" y="246" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">Zone verte : solutions · 8 points rouges : achats possibles (x ≥ 1, y ≥ 1)</text>
</svg>
`;

const PYRAMIDE_SABCD_2022_SVG = `
<svg viewBox="0 0 360 250" width="360" height="250" role="img" aria-label="Pyramide régulière SABCD de hauteur SO = 6 dm coupée par le plan KLMN parallèle à la base" class="ar-svg-figure">
  <!-- Base carrée ABCD -->
  <polygon points="80,196 220,196 276,158 136,158" fill="rgba(15, 118, 110, 0.08)" stroke="none" />
  <line x1="80" y1="196" x2="220" y2="196" stroke="#0D244D" stroke-width="2" />
  <line x1="220" y1="196" x2="276" y2="158" stroke="#0D244D" stroke-width="2" />
  <line x1="80" y1="196" x2="136" y2="158" stroke="#0D244D" stroke-width="1.5" stroke-dasharray="5,4" />
  <line x1="136" y1="158" x2="276" y2="158" stroke="#0D244D" stroke-width="1.5" stroke-dasharray="5,4" />

  <!-- Section parallèle KLMN (k = 3/4 depuis S=(178,24)) -->
  <polygon points="104.5,153 209.5,153 251.5,124.5 146.5,124.5" fill="rgba(217, 74, 43, 0.16)" stroke="none" />
  <line x1="104.5" y1="153" x2="209.5" y2="153" stroke="#D94A2B" stroke-width="2" />
  <line x1="209.5" y1="153" x2="251.5" y2="124.5" stroke="#D94A2B" stroke-width="2" />
  <line x1="104.5" y1="153" x2="146.5" y2="124.5" stroke="#D94A2B" stroke-width="1.4" stroke-dasharray="4,3" />
  <line x1="146.5" y1="124.5" x2="251.5" y2="124.5" stroke="#D94A2B" stroke-width="1.4" stroke-dasharray="4,3" />

  <!-- Arêtes latérales et hauteur [SO] -->
  <line x1="178" y1="24" x2="80" y2="196" stroke="#0D244D" stroke-width="2" />
  <line x1="178" y1="24" x2="220" y2="196" stroke="#0D244D" stroke-width="2" />
  <line x1="178" y1="24" x2="276" y2="158" stroke="#0D244D" stroke-width="2" />
  <line x1="178" y1="24" x2="136" y2="158" stroke="#0D244D" stroke-width="1.5" stroke-dasharray="5,4" />
  <line x1="178" y1="24" x2="178" y2="177" stroke="#0F766E" stroke-width="1.8" stroke-dasharray="5,3" />

  <!-- Sommets -->
  <circle cx="178" cy="24" r="3.5" fill="#0D244D" />
  <circle cx="178" cy="138.75" r="3" fill="#D94A2B" />
  <circle cx="178" cy="177" r="3" fill="#0F766E" />

  <!-- Libellés -->
  <text x="178" y="16" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">S</text>
  <text x="68" y="202" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">A</text>
  <text x="225" y="206" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">B</text>
  <text x="283" y="162" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">C</text>
  <text x="122" y="156" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0D244D">D</text>
  <text x="90" y="155" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">K</text>
  <text x="215" y="158" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">L</text>
  <text x="259" y="126" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">M</text>
  <text x="133" y="122" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">N</text>
  <text x="186" y="142" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">O'</text>
  <text x="186" y="182" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">O</text>

  <text x="180" y="236" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">SO = 6 dm · V₁ = 32 dm³ · KL = 3 dm</text>
</svg>
`;

export const BFEM_OFFICIEL_MATHS_2022 = {
  id: 'bfem-officiel-maths-2022',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'maths',
  subjectSlug: 'maths',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2022,
  sessionLabel: 'Session 2022 · 1er groupe',
  statusLabel: 'Sujet officiel PrépaBFEM · Corrigé détaillé',
  title: 'Mathématiques — BFEM 2022 (1er groupe · PrépaBFEM)',
  durationMinutes: 120,
  durationLabel: '2 h 00',
  coefficient: 3,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_Maths_2022.html',
  description:
    'Épreuve officielle complète du BFEM 2022 (1er groupe · 2 h · Coef. 3) : Exercice 1 (QCM 6 questions — 6 pts), Exercice 2 (Équation, inéquation, radicaux et encadrement — 5 pts), Exercice 3 (Systèmes d’équations et d’inéquations — 5 pts) et Exercice 4 (Pyramide régulière SABCD et tronc de pyramide — 4 pts).',
  exercises: [
    {
      id: 'bfem-officiel-maths-2022-ex1',
      title: 'Exercice 1 : QCM',
      points: 6,
      pointsLabel: '6 points',
      intro:
        'Pour chacune des questions dans le tableau ci-dessous, trois réponses A, B et C sont proposées dont une seule est correcte. Pour répondre, porte sur ta copie le numéro de la question suivi de la lettre correspondant à la réponse choisie (1 point par bonne réponse).',
      qcmTable: [
        {
          num: '1',
          question: 'On considère deux angles $\\widehat{A}$ et $\\widehat{B}$ tels que : $\\widehat{A} = 90^\\circ - \\widehat{B}$. Quelle relation a-t-on ?',
          a: '$\\cos\\widehat{A} = \\cos\\widehat{B}$',
          b: '$\\cos\\widehat{A} = \\sin\\widehat{B}$',
          c: '$\\sin\\widehat{A} = \\sin\\widehat{B}$'
        },
        {
          num: '2',
          question: 'Soit $MNP$ un triangle rectangle en $N$ tel que $MN = 6\\text{ cm}$ et $\\widehat{MPN} = 30^\\circ$. Quelle est la mesure de la longueur de $[MP]$ ?',
          a: '$3\\text{ cm}$',
          b: '$12\\text{ cm}$',
          c: '$6\\text{ cm}$'
        },
        {
          num: '3',
          question: 'On donne une droite $(D)$ d’équation $3y = 6x + 2$ dans un repère orthonormal. Quel est le coefficient directeur de la droite $(D)$ ?',
          a: '$\\frac{3}{2}$',
          b: '$\\frac{2}{3}$',
          c: '$2$'
        },
        {
          num: '4',
          question: 'Soient $\\overrightarrow{u}(-3 ; 1)$ et $\\overrightarrow{v}(2 ; y)$ deux vecteurs du plan. Pour quelle valeur de $y$ les vecteurs $\\overrightarrow{u}$ et $\\overrightarrow{v}$ sont-ils colinéaires ?',
          a: '$y = -\\frac{2}{3}$',
          b: '$y = -\\frac{3}{2}$',
          c: '$y = -6$'
        },
        {
          num: '5',
          question: 'Dans un repère orthonormal, pour quelles valeurs de $n$ les vecteurs $\\overrightarrow{u}(n ; 1)$ et $\\overrightarrow{v}(n ; -4)$ sont-ils orthogonaux ?',
          a: '$n = 1$ ou $n = 4$',
          b: '$n = 4$ ou $n = -4$',
          c: '$n = 2$ ou $n = -2$'
        },
        {
          num: '6',
          question: 'Quelle est l’aire latérale $\\mathcal{A}_L$ d’un cône de révolution de génératrice $g$, de hauteur $h$ et de rayon de base $r$ ?',
          a: '$\\pi g h$',
          b: '$\\pi r^2 g$',
          c: '$r g \\pi$'
        }
      ],
      qcmCorrection: [
        {
          num: '1',
          answer: 'B ($\\cos\\widehat{A} = \\sin\\widehat{B}$)',
          justification: 'Les angles $\\widehat{A}$ et $\\widehat{B}$ sont complémentaires ($\\widehat{A} + \\widehat{B} = 90^\\circ$), donc $\\cos\\widehat{A} = \\cos(90^\\circ - \\widehat{B}) = \\sin\\widehat{B}$. (1 pt)'
        },
        {
          num: '2',
          answer: 'B ($12\\text{ cm}$)',
          justification: 'Dans $MNP$ rectangle en $N$ : $\\sin\\widehat{MPN} = \\frac{MN}{MP} \\implies MP = \\frac{MN}{\\sin 30^\\circ} = \\frac{6}{0,5} = 12\\text{ cm}$. (1 pt)'
        },
        {
          num: '3',
          answer: 'C ($2$)',
          justification: '$3y = 6x + 2 \\iff y = 2x + \\frac{2}{3}$, donc le coefficient directeur de $(D)$ est $2$. (1 pt)'
        },
        {
          num: '4',
          answer: 'A ($y = -\\frac{2}{3}$)',
          justification: 'Condition de colinéarité : $(-3) \\times y - 1 \\times 2 = 0 \\iff -3y = 2 \\iff y = -\\frac{2}{3}$. (1 pt)'
        },
        {
          num: '5',
          answer: 'C ($n = 2$ ou $n = -2$)',
          justification: 'Condition d’orthogonalité : $n \\times n + 1 \\times (-4) = 0 \\iff n^2 = 4 \\iff n = 2$ ou $n = -2$. (1 pt)'
        },
        {
          num: '6',
          answer: 'C ($r g \\pi$)',
          justification: 'L’aire latérale d’un cône de révolution de rayon $r$ et de génératrice $g$ vaut $\\mathcal{A}_L = \\pi r g = r g \\pi$. (1 pt)'
        }
      ]
    },
    {
      id: 'bfem-officiel-maths-2022-ex2',
      title: 'Exercice 2 : Équation, inéquation, radicaux et encadrement',
      points: 5,
      pointsLabel: '5 points',
      questions: [
        {
          num: '1)',
          text: 'Résoudre dans $\\mathbb{R}$ l’équation $6x^2 - 4x + 5 = -x^2 - 4x + 9$.',
          bareme: '1 pt'
        },
        {
          num: '2)',
          text: 'On considère l’inéquation $2(x - 3)(2x + 3) \\le 0$.',
          subs: [
            {
              num: 'a)',
              text: 'Déterminer le signe de $12 - 18\\sqrt{3}$ puis en déduire que le réel $3 - \\sqrt{3}$ est solution de cette inéquation.',
              bareme: '1 pt'
            },
            {
              num: 'b)',
              text: 'Résoudre dans $\\mathbb{R}$ l’inéquation $2(x - 3)(2x + 3) \\le 0$.',
              bareme: '1 pt'
            }
          ]
        },
        {
          num: '3)',
          text: 'Montrer que $4\\sqrt{3} - 2\\sqrt{75} + 4\\sqrt{12} - \\sqrt{27} + \\sqrt{9} = 3 - \\sqrt{3}$.',
          bareme: '1 pt'
        },
        {
          num: '4)',
          text: 'Donner un encadrement de $3 - \\sqrt{3}$ à $10^{-2}$ près, sachant que $1,732 < \\sqrt{3} < 1,733$.',
          bareme: '1 pt'
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 2',
          points: '5 points',
          items: [
            {
              ref: '1)',
              bareme: '1 pt',
              body: '$6x^2 - 4x + 5 = -x^2 - 4x + 9 \\iff 7x^2 - 4 = 0 \\iff (\\sqrt{7}x - 2)(\\sqrt{7}x + 2) = 0$.\nD’où $x = \\frac{2}{\\sqrt{7}} = \\frac{2\\sqrt{7}}{7}$ ou $x = -\\frac{2}{\\sqrt{7}} = -\\frac{2\\sqrt{7}}{7}$.\nEnsemble solution : $S = \\left\\{-\\frac{2\\sqrt{7}}{7} ; \\frac{2\\sqrt{7}}{7}\\right\\}$.'
            },
            {
              ref: '2) a)',
              bareme: '1 pt',
              body: 'Comparons les carrés : $12^2 = 144$ et $(18\\sqrt{3})^2 = 324 \\times 3 = 972$. Comme $144 < 972$, on a $12 < 18\\sqrt{3}$, donc $12 - 18\\sqrt{3} < 0$.\nRemplaçons $x$ par $3 - \\sqrt{3}$ dans $2(x - 3)(2x + 3)$ :\n$2(3 - \\sqrt{3} - 3)\\bigl(2(3 - \\sqrt{3}) + 3\\bigr) = 2(-\\sqrt{3})(9 - 2\\sqrt{3}) = -18\\sqrt{3} + 12 = 12 - 18\\sqrt{3} < 0$.\nLe produit est négatif, donc $3 - \\sqrt{3}$ est bien solution de l’inéquation $2(x - 3)(2x + 3) \\le 0$.'
            },
            {
              ref: '2) b)',
              bareme: '1 pt',
              body: '$2(x - 3)(2x + 3) = 0 \\iff x = 3$ ou $x = -\\frac{3}{2}$.\nD’après le tableau de signes, le produit $2(x - 3)(2x + 3)$ est négatif ou nul entre ses racines :\n$S = \\left[-\\frac{3}{2} ; 3\\right]$.'
            },
            {
              ref: '3)',
              bareme: '1 pt',
              body: '$4\\sqrt{3} - 2\\sqrt{75} + 4\\sqrt{12} - \\sqrt{27} + \\sqrt{9} = 4\\sqrt{3} - 2(5\\sqrt{3}) + 4(2\\sqrt{3}) - 3\\sqrt{3} + 3$\n$= (4 - 10 + 8 - 3)\\sqrt{3} + 3 = -\\sqrt{3} + 3 = 3 - \\sqrt{3}$.'
            },
            {
              ref: '4)',
              bareme: '1 pt',
              body: 'On a $1,732 < \\sqrt{3} < 1,733$, donc $-1,733 < -\\sqrt{3} < -1,732$.\nEn ajoutant $3$ : $1,267 < 3 - \\sqrt{3} < 1,268$.\nEncadrement à $10^{-2}$ près : $1,26 < 3 - \\sqrt{3} < 1,27$.'
            }
          ]
        }
      ],
      finalResult: '$S = \\left\\{-\\frac{2\\sqrt{7}}{7} ; \\frac{2\\sqrt{7}}{7}\\right\\}$ ; $S_{\\text{in}} = \\left[-\\frac{3}{2} ; 3\\right]$ ; $1,26 < 3 - \\sqrt{3} < 1,27$.'
    },
    {
      id: 'bfem-officiel-maths-2022-ex3',
      title: 'Exercice 3 : Problème — Systèmes d’équations et d’inéquations',
      points: 5,
      pointsLabel: '5 points',
      intro:
        'À la suite des brillants résultats obtenus par ses enfants, un père de famille décide d’organiser une fête en leur honneur. Il décide d’acheter des pintades et des pigeons. Sur le marché, un pigeon coûte $2\\,000\\text{ F}$ et une pintade coûte $5\\,000\\text{ F}$. On désigne par $x$ le nombre de pigeons et par $y$ celui de pintades.',
      figureSvg: REPERE_INEQUATIONS_2022_SVG,
      figureCaption: 'Illustration de la résolution graphique du système d’inéquations de la question 2.',
      questions: [
        {
          num: '1)',
          text: 'Le père veut acheter $10$ volailles avec une somme de $32\\,000\\text{ F}$.',
          subs: [
            {
              num: 'a)',
              text: 'Traduire cette situation par un système d’équations.',
              bareme: '1 pt'
            },
            {
              num: 'b)',
              text: 'Résoudre ce système pour déterminer le nombre de pigeons et de pintades achetés.',
              bareme: '1 pt'
            }
          ]
        },
        {
          num: '2)',
          text: 'Voyant que le nombre d’invités peut augmenter, le père décide d’acheter plus de $12$ volailles mais ne compte pas dépenser plus de $36\\,000\\text{ F}$.',
          subs: [
            {
              num: 'a)',
              text: 'Traduire cette situation par un système d’inéquations.',
              bareme: '1 pt'
            },
            {
              num: 'b)',
              text: 'Résoudre graphiquement ce système d’inéquations.',
              bareme: '1 pt'
            },
            {
              num: 'c)',
              text: 'En se servant du graphique, déterminer :',
              subs: [
                {
                  num: 'i.',
                  text: 'les nombres possibles de pintades qu’il peut avoir s’il décide d’acheter $13$ pigeons ;',
                  bareme: '0,5 pt'
                },
                {
                  num: 'ii.',
                  text: 'toutes les possibilités d’achat de ces volailles ($x \\ge 1$, $y \\ge 1$).',
                  bareme: '0,5 pt'
                }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 3',
          points: '5 points',
          items: [
            {
              ref: '1) a)',
              bareme: '1 pt',
              body: 'La situation se traduit par le système : $\\begin{cases} x + y = 10 \\\\ 2\\,000x + 5\\,000y = 32\\,000 \\end{cases}$, soit en simplifiant par $1\\,000$ : $\\begin{cases} x + y = 10 \\\\ 2x + 5y = 32 \\end{cases}$.'
            },
            {
              ref: '1) b)',
              bareme: '1 pt',
              body: 'De la première équation, $x = 10 - y$. En substituant dans la seconde : $2(10 - y) + 5y = 32 \\iff 20 + 3y = 32 \\iff 3y = 12 \\iff y = 4$.\nAlors $x = 10 - 4 = 6$. Le père achète donc $6$ pigeons et $4$ pintades.'
            },
            {
              ref: '2) a)',
              bareme: '1 pt',
              body: 'Système d’inéquations (avec $x, y \\in \\mathbb{N}^*$) : $\\begin{cases} x + y > 12 \\\\ 2\\,000x + 5\\,000y \\le 36\\,000 \\end{cases}$, soit $\\begin{cases} x + y > 12 \\\\ 2x + 5y \\le 36 \\end{cases}$.'
            },
            {
              ref: '2) b)',
              bareme: '1 pt',
              body: 'Dans un repère orthonormé, on trace $(D_1) : x + y = 12$ (en pointillés, car l’inégalité est stricte) et $(D_2) : 2x + 5y = 36$ (en trait plein). Elles se coupent en $I(8 ; 4)$.\nLes solutions se situent dans le secteur ouvert au-dessus de $(D_1)$ et en dessous (ou sur) $(D_2)$, représenté en vert sur la figure.'
            },
            {
              ref: '2) c)',
              bareme: '1 pt',
              body: 'i) Pour $x = 13$ pigeons : $13 + y > 12$ et $26 + 5y \\le 36 \\iff 5y \\le 10 \\iff y \\le 2$. Il peut donc acheter **$1$ ou $2$ pintades**.\nii) Les $8$ possibilités d’achat ($x \\ge 1$, $y \\ge 1$) sont les couples : $(10 ; 3)$, $(11 ; 2)$, $(12 ; 2)$, $(13 ; 2)$, $(12 ; 1)$, $(13 ; 1)$, $(14 ; 1)$ et $(15 ; 1)$.'
            }
          ]
        }
      ],
      finalResult: '1) $6$ pigeons et $4$ pintades · 2) Pour $13$ pigeons : $1$ ou $2$ pintades ; $8$ couples d’achat possibles.'
    },
    {
      id: 'bfem-officiel-maths-2022-ex4',
      title: 'Exercice 4 : Géométrie dans l’espace — Pyramide régulière SABCD',
      points: 4,
      pointsLabel: '4 points',
      intro:
        'On considère une pyramide régulière $SABCD$, de sommet $S$ et de base carrée $ABCD$. On sectionne cette pyramide par un plan parallèle à sa base passant par $O’$ comme indiqué sur la figure ci-dessous. La pyramide $SABCD$ a une hauteur $SO = 6\\text{ dm}$ et un volume $V_1 = 32\\text{ dm}^3$. Le carré $KLMN$ a pour côté $KL = 3\\text{ dm}$.',
      figureSvg: PYRAMIDE_SABCD_2022_SVG,
      figureCaption: 'Pyramide régulière $SABCD$ de hauteur $[SO]$ et section carrée $KLMN$ parallèle à la base.',
      questions: [
        {
          num: '1)',
          text: 'Justifier que l’aire de la base $ABCD$ est égale à $16\\text{ dm}^2$.',
          bareme: '1 pt'
        },
        {
          num: '2)',
          text: 'Montrer que le coefficient de réduction de la pyramide $SABCD$ en la pyramide $SKLMN$ est $k = \\frac{3}{4}$.',
          bareme: '1 pt'
        },
        {
          num: '3)',
          text: 'Calculer le volume $V_2$ de la pyramide $SKLMN$.',
          bareme: '1 pt'
        },
        {
          num: '4)',
          text: 'Un entrepreneur veut fabriquer des bornes en béton identiques ayant la même forme et les mêmes dimensions que le solide $ABCDKLMN$. Combien pourrait-il en faire s’il dispose d’une quantité de $1,85\\text{ m}^3$ de béton ?',
          bareme: '1 pt'
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 4',
          points: '4 points',
          items: [
            {
              ref: '1)',
              bareme: '1 pt',
              body: 'Le volume de la pyramide est $V_1 = \\frac{1}{3} \\times \\mathcal{A}_{ABCD} \\times SO$, d’où $\\mathcal{A}_{ABCD} = \\frac{3 V_1}{SO} = \\frac{3 \\times 32}{6} = 16\\text{ dm}^2$.'
            },
            {
              ref: '2)',
              bareme: '1 pt',
              body: '$ABCD$ étant un carré d’aire $16\\text{ dm}^2$, son côté mesure $AB = \\sqrt{16} = 4\\text{ dm}$.\nLa section $KLMN$ parallèle à la base étant un carré de côté $KL = 3\\text{ dm}$, le coefficient de réduction vaut : $k = \\frac{KL}{AB} = \\frac{3}{4}$.'
            },
            {
              ref: '3)',
              bareme: '1 pt',
              body: '$SKLMN$ est une réduction de $SABCD$ de rapport $k = \\frac{3}{4}$, donc :\n$V_2 = k^3 \\times V_1 = \\left(\\frac{3}{4}\\right)^3 \\times 32 = \\frac{27}{64} \\times 32 = \\frac{27}{2} = 13,5\\text{ dm}^3$.'
            },
            {
              ref: '4)',
              bareme: '1 pt',
              body: 'Volume d’une borne (tronc de pyramide $ABCDKLMN$) : $V_3 = V_1 - V_2 = 32 - 13,5 = 18,5\\text{ dm}^3$.\nVolume total de béton : $V_4 = 1,85\\text{ m}^3 = 1\\,850\\text{ dm}^3$.\nNombre de bornes : $n = \\frac{V_4}{V_3} = \\frac{1\\,850}{18,5} = 100$ bornes.'
            }
          ]
        }
      ],
      finalResult: '$\\mathcal{A}_{ABCD} = 16\\text{ dm}^2$ ; $k = \\frac{3}{4}$ ; $V_2 = 13,5\\text{ dm}^3$ ; $n = 100$ bornes.'
    }
  ]
};
