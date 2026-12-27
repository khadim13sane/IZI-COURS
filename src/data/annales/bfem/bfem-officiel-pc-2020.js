/**
 * Annale officielle du BFEM — Physique-Chimie · Session 2020 (1er groupe · Sénégal)
 * Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Format AnnalesReader DaradjiSN : QCM, questions 3 niveaux + barèmes alignés à droite,
 * 2 schémas vectoriels SVG (lentille convergente + circuit loi d'Ohm) et corrigé détaillé.
 */

const LENTILLE_2020_SVG = `
<svg viewBox="0 0 400 220" width="400" height="220" role="img" aria-label="Construction de l'image réelle renversée A'B' d'un objet AB de 2 cm placé à 4 cm d'une lentille convergente de distance focale f = 2 cm" class="ar-svg-figure">
  <!-- Axe optique principal (O=(200,110), 1 cm = 32 px : F=(136,110), F'=(264,110), A=(72,110), A'=(328,110)) -->
  <line x1="20" y1="110" x2="380" y2="110" stroke="#475569" stroke-width="1.5" />
  <polygon points="380,110 372,106 372,114" fill="#475569" />

  <!-- Lentille convergente en x = 200 -->
  <line x1="200" y1="24" x2="200" y2="196" stroke="#0D244D" stroke-width="2.4" />
  <polyline points="193,34 200,24 207,34" fill="none" stroke="#0D244D" stroke-width="2" />
  <polyline points="193,186 200,196 207,186" fill="none" stroke="#0D244D" stroke-width="2" />

  <!-- Foyers F et F' -->
  <circle cx="136" cy="110" r="3" fill="#0D244D" />
  <circle cx="264" cy="110" r="3" fill="#0D244D" />
  <circle cx="200" cy="110" r="3" fill="#0D244D" />

  <!-- Objet AB (hauteur 2 cm -> 56 px : A=(72,110), B=(72,54)) -->
  <line x1="72" y1="110" x2="72" y2="54" stroke="#0F766E" stroke-width="2.8" />
  <polygon points="72,48 67,58 77,58" fill="#0F766E" />

  <!-- Image A'B' (réelle, renversée, même taille : A'=(328,110), B'=(328,166)) -->
  <line x1="328" y1="110" x2="328" y2="166" stroke="#D94A2B" stroke-width="2.8" />
  <polygon points="328,172 323,162 333,162" fill="#D94A2B" />

  <!-- Rayons particuliers -->
  <!-- Rayon 1 : parallèle à l'axe puis passe par F' -->
  <line x1="72" y1="54" x2="200" y2="54" stroke="#2563EB" stroke-width="1.6" />
  <line x1="200" y1="54" x2="328" y2="166" stroke="#2563EB" stroke-width="1.6" />
  <!-- Rayon 2 : passe par le centre optique O sans déviation -->
  <line x1="72" y1="54" x2="328" y2="166" stroke="#D97706" stroke-width="1.6" stroke-dasharray="5,3" />
  <!-- Rayon 3 : passe par F puis ressort parallèle à l'axe -->
  <line x1="72" y1="54" x2="200" y2="166" stroke="#7C3AED" stroke-width="1.4" stroke-dasharray="3,3" />
  <line x1="200" y1="166" x2="328" y2="166" stroke="#7C3AED" stroke-width="1.4" stroke-dasharray="3,3" />

  <!-- Libellés -->
  <text x="66" y="126" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0F766E">A</text>
  <text x="64" y="46" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0F766E">B</text>
  <text x="136" y="127" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0D244D">F</text>
  <text x="208" y="125" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0D244D">O</text>
  <text x="264" y="127" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0D244D">F'</text>
  <text x="334" y="102" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">A'</text>
  <text x="336" y="182" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">B'</text>

  <text x="200" y="210" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">f = 2 cm · OA = 2f = 4 cm → Image A'B' réelle, renversée, A'B' = AB = 2 cm</text>
</svg>
`;

const CIRCUIT_OHM_2020_SVG = `
<svg viewBox="0 0 380 220" width="380" height="220" role="img" aria-label="Circuit série fermé comportant un générateur, un interrupteur K, un ampèremètre en série, un résistor R1 et un voltmètre en dérivation aux bornes de R1" class="ar-svg-figure">
  <!-- Boucle principale du circuit -->
  <line x1="65" y1="50" x2="145" y2="50" stroke="#0D244D" stroke-width="2" />
  <line x1="185" y1="50" x2="315" y2="50" stroke="#0D244D" stroke-width="2" />
  <line x1="315" y1="50" x2="315" y2="150" stroke="#0D244D" stroke-width="2" />
  <line x1="315" y1="150" x2="245" y2="150" stroke="#0D244D" stroke-width="2" />
  <line x1="155" y1="150" x2="65" y2="150" stroke="#0D244D" stroke-width="2" />
  <line x1="65" y1="150" x2="65" y2="112" stroke="#0D244D" stroke-width="2" />
  <line x1="65" y1="88" x2="65" y2="50" stroke="#0D244D" stroke-width="2" />

  <!-- Générateur G sur la branche gauche -->
  <circle cx="65" cy="100" r="18" fill="#FFFFFF" stroke="#0D244D" stroke-width="2" />
  <text x="65" y="105" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">G</text>
  <text x="48" y="78" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">+</text>
  <text x="48" y="130" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0D244D">−</text>

  <!-- Interrupteur fermé K en haut -->
  <circle cx="145" cy="50" r="3" fill="#0D244D" />
  <circle cx="185" cy="50" r="3" fill="#0D244D" />
  <line x1="145" y1="50" x2="185" y2="50" stroke="#0F766E" stroke-width="2.4" />
  <text x="165" y="36" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#0F766E">K (fermé)</text>

  <!-- Ampèremètre A en série sur la branche droite -->
  <circle cx="315" cy="100" r="18" fill="#FFFFFF" stroke="#0F766E" stroke-width="2" />
  <text x="315" y="105" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#0F766E">A</text>
  <text x="342" y="104" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">I = 3 A</text>

  <!-- Résistor R1 sur la branche basse -->
  <rect x="155" y="136" width="90" height="28" rx="4" fill="rgba(59, 130, 246, 0.1)" stroke="#0D244D" stroke-width="2" />
  <text x="200" y="154" text-anchor="middle" font-family="Sora, sans-serif" font-size="12.5" font-weight="700" fill="#0D244D">R₁</text>

  <!-- Voltmètre V en dérivation aux bornes de R1 -->
  <line x1="142" y1="150" x2="142" y2="195" stroke="#D94A2B" stroke-width="1.8" />
  <line x1="258" y1="150" x2="258" y2="195" stroke="#D94A2B" stroke-width="1.8" />
  <line x1="142" y1="195" x2="182" y2="195" stroke="#D94A2B" stroke-width="1.8" />
  <line x1="218" y1="195" x2="258" y2="195" stroke="#D94A2B" stroke-width="1.8" />
  <circle cx="142" cy="150" r="3" fill="#D94A2B" />
  <circle cx="258" cy="150" r="3" fill="#D94A2B" />
  <circle cx="200" cy="195" r="17" fill="#FFFFFF" stroke="#D94A2B" stroke-width="2" />
  <text x="200" y="200" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#D94A2B">V</text>
  <text x="288" y="199" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#D94A2B">U = 120 V</text>
</svg>
`;

export const BFEM_OFFICIEL_PC_2020 = {
  id: 'bfem-officiel-physique-chimie-2020',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'physique-chimie',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2020,
  sessionLabel: 'Session 2020 · 1er groupe',
  statusLabel: 'Sujet officiel PrépaBFEM · Corrigé détaillé',
  title: 'Physique-Chimie — BFEM 2020 (1er groupe · PrépaBFEM)',
  durationMinutes: 90,
  durationLabel: '1 h 30',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_SP_2020.html',
  description:
    'Épreuve officielle complète du BFEM 2020 (1er groupe · 1 h 30 · Coef. 2) : Exercice 1 (Chimie générale et dosage acido-basique — 5 pts), Exercice 2 (Solution d’éosine et hydrocarbures insaturés — 5 pts), Exercice 3 (Mécanique et lentille convergente — 5 pts) et Exercice 4 (Circuit série, loi d’Ohm et association de résistors — 5 pts).',
  exercises: [
    {
      id: 'bfem-officiel-pc-2020-ex1',
      title: 'Exercice 1 : Chimie générale et dosage acido-basique',
      points: 5,
      pointsLabel: '5 points',
      intro: 'Données en $\\text{g}\\cdot\\text{mol}^{-1}$ : $M(\\text{C}) = 12$ ; $M(\\text{H}) = 1$.',
      qcmTable: [
        {
          num: '1',
          question: 'Le fer s’oxyde à froid pour donner un oxyde de formule :',
          a: '$\\text{Fe}_3\\text{O}_4$',
          b: '$\\text{Fe}_2\\text{O}_3$',
          c: '$\\text{FeO}$'
        },
        {
          num: '2',
          question: 'Une réaction chimique qui dégage de la chaleur est une réaction :',
          a: 'endothermique',
          b: 'exothermique',
          c: 'athermique'
        },
        {
          num: '3',
          question: 'La densité de l’éthylène ($\\text{C}_2\\text{H}_4$) par rapport à l’air vaut :',
          a: '$0,97$',
          b: '$1,52$',
          c: '$0,55$'
        }
      ],
      questions: [
        {
          num: '1)',
          text: 'Recopier et corriger chacune des phrases suivantes :',
          subs: [
            { num: 'a)', text: 'Une solution est dite aqueuse si le solvant est un liquide.', bareme: '0,5 pt' },
            { num: 'b)', text: 'Si on dilue une solution, sa concentration molaire diminue mais le nombre de moles de soluté augmente.', bareme: '0,5 pt' },
            { num: 'c)', text: 'La coloration du BBT dans une solution acide est verte.', bareme: '0,5 pt' },
            { num: 'd)', text: 'La combustion complète du propane ($\\text{C}_3\\text{H}_8$) dans le dioxygène donne de l’eau et du carbone.', bareme: '0,5 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Choisir la bonne réponse pour chaque question du tableau QCM ci-dessus.',
          bareme: '1,5 pt'
        },
        {
          num: '3)',
          text: 'Quel volume $V_a$ d’acide chlorhydrique de concentration molaire $C_a = 0,2\\text{ mol}\\cdot\\text{L}^{-1}$ faut-il pour neutraliser un volume $V_b = 30\\text{ mL}$ d’une solution d’hydroxyde de sodium de concentration molaire $C_b = 0,1\\text{ mol}\\cdot\\text{L}^{-1}$ ?',
          bareme: '1,5 pt'
        }
      ],
      qcmCorrection: [
        { num: '1', answer: 'B ($\\text{Fe}_2\\text{O}_3$)', justification: 'À froid (air humide), l’oxydation du fer forme l’oxyde ferrique $\\text{Fe}_2\\text{O}_3$ (rouille).' },
        { num: '2', answer: 'B (exothermique)', justification: 'Une réaction qui libère de la chaleur est dite exothermique.' },
        { num: '3', answer: 'A ($0,97$)', justification: '$M(\\text{C}_2\\text{H}_4) = 2 \\times 12 + 4 \\times 1 = 28\\text{ g}\\cdot\\text{mol}^{-1}$, donc $d = \\frac{M}{29} = \\frac{28}{29} \\approx 0,97$.' }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 1',
          points: '3,5 points',
          items: [
            {
              ref: '1)',
              bareme: '2 pts',
              body: '• a) Une solution est dite aqueuse si le **solvant est l’eau**.\n• b) Si on dilue une solution, sa concentration molaire diminue mais le nombre de moles de soluté **reste constant**.\n• c) La coloration du BBT dans une solution acide est **jaune**.\n• d) La combustion complète du propane ($\\text{C}_3\\text{H}_8$) dans le dioxygène donne de l’eau et du **dioxyde de carbone** ($\\text{CO}_2$).'
            },
            {
              ref: '3)',
              bareme: '1,5 pt',
              body: 'À l’équivalence acido-basique : $C_a \\times V_a = C_b \\times V_b$, d’où :\n$V_a = \\frac{C_b \\times V_b}{C_a} = \\frac{0,1 \\times 30}{0,2} = 15\\text{ mL}$.'
            }
          ]
        }
      ],
      finalResult: '$V_a = 15\\text{ mL}$.'
    },
    {
      id: 'bfem-officiel-pc-2020-ex2',
      title: 'Exercice 2 : Solution d’éosine et hydrocarbures non saturés',
      points: 5,
      pointsLabel: '5 points',
      questions: [
        {
          num: '1)',
          text: 'L’éosine est une substance colorée ayant des propriétés antiseptique et asséchante. Sa masse molaire vaut $M = 693,6\\text{ g}\\cdot\\text{mol}^{-1}$.',
          subs: [
            { num: 'a)', text: 'Déterminer la quantité de matière $n$ d’éosine qu’il faut dissoudre dans $250\\text{ mL}$ d’eau pure pour obtenir une solution de concentration molaire $C = 2,90 \\times 10^{-1}\\text{ mol}\\cdot\\text{L}^{-1}$.', bareme: '1 pt' },
            { num: 'b)', text: 'Trouver la masse $m$ du soluté.', bareme: '1 pt' }
          ]
        },
        {
          num: '2)',
          text: 'L’éthylène ($\\text{C}_2\\text{H}_4$) et l’acétylène ($\\text{C}_2\\text{H}_2$) sont des hydrocarbures non saturés.',
          subs: [
            { num: 'a)', text: 'Donner le nom de la famille de chacun de ces hydrocarbures.', bareme: '1 pt' },
            { num: 'b)', text: 'Écrire la formule générale de chaque famille.', bareme: '1 pt' },
            { num: 'c)', text: 'Écrire l’équation-bilan équilibrée de la combustion complète de l’éthylène dans le dioxygène.', bareme: '1 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 2',
          points: '5 points',
          items: [
            {
              ref: '1) a)',
              bareme: '1 pt',
              body: '$V = 250\\text{ mL} = 0,25\\text{ L}$.\n$n = C \\times V = 2,90 \\times 10^{-1} \\times 0,25 = 7,25 \\times 10^{-2}\\text{ mol}$ (soit $0,0725\\text{ mol}$).'
            },
            {
              ref: '1) b)',
              bareme: '1 pt',
              body: '$m = n \\times M = 7,25 \\times 10^{-2} \\times 693,6 = 50,286\\text{ g}$ (soit $\\approx 50,3\\text{ g}$).'
            },
            {
              ref: '2) a)',
              bareme: '1 pt',
              body: '• L’éthylène ($\\text{C}_2\\text{H}_4$) appartient à la famille des **alcènes**.\n• L’acétylène ($\\text{C}_2\\text{H}_2$) appartient à la famille des **alcynes**.'
            },
            {
              ref: '2) b)',
              bareme: '1 pt',
              body: '• Alcènes : **$\\text{C}_n\\text{H}_{2n}$** ($n \\ge 2$).\n• Alcynes : **$\\text{C}_n\\text{H}_{2n-2}$** ($n \\ge 2$).'
            },
            {
              ref: '2) c)',
              bareme: '1 pt',
              body: '$\\text{C}_2\\text{H}_4 + 3\\text{O}_2 \\longrightarrow 2\\text{CO}_2 + 2\\text{H}_2\\text{O}$.'
            }
          ]
        }
      ],
      finalResult: '$n = 7,25 \\times 10^{-2}\\text{ mol}$ ; $m \\approx 50,3\\text{ g}$ ; $\\text{C}_2\\text{H}_4 + 3\\text{O}_2 \\longrightarrow 2\\text{CO}_2 + 2\\text{H}_2\\text{O}$.'
    },
    {
      id: 'bfem-officiel-pc-2020-ex3',
      title: 'Exercice 3 : Forces et lentille convergente',
      points: 5,
      pointsLabel: '5 points',
      figureSvg: LENTILLE_2020_SVG,
      figureCaption: 'Construction géométrique de l’image $A’B’$ d’un objet $AB$ ($2\\text{ cm}$) placé à $OA = 4\\text{ cm} = 2f$ d’une lentille convergente ($f = 2\\text{ cm}$).',
      questions: [
        {
          num: '1)',
          text: 'Recopier les phrases suivantes et répondre par Vrai ou Faux :',
          subs: [
            { num: 'a)', text: 'Le poids d’un corps est une force de direction verticale.', bareme: '0,5 pt' },
            { num: 'b)', text: 'Deux forces sont directement opposées si elles agissent en sens contraires.', bareme: '0,5 pt' },
            { num: 'c)', text: 'L’image d’un objet placé entre le foyer objet ($F$) et le centre optique ($O$) d’une lentille convergente est réelle.', bareme: '0,5 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Un objet droit $AB$ de taille $2\\text{ cm}$ est placé devant une lentille de vergence $C = +50\\ \\delta$. L’objet est à $4\\text{ cm}$ du centre optique $O$, le point $A$ étant sur l’axe optique principal.',
          subs: [
            { num: 'a)', text: 'Donner la nature de la lentille. Justifier la réponse.', bareme: '1 pt' },
            { num: 'b)', text: 'Calculer la distance focale $f$ de la lentille.', bareme: '1 pt' },
            { num: 'c)', text: 'Construire l’image $A’B’$ de l’objet $AB$ puis donner ses caractéristiques.', bareme: '1,5 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 3',
          points: '5 points',
          items: [
            {
              ref: '1)',
              bareme: '1,5 pt',
              body: '• a) **Vrai**.\n• b) **Faux** (elles doivent avoir la **même droite d’action**, la **même intensité** et des sens contraires).\n• c) **Faux** (elle est **virtuelle**, droite et agrandie : principe de la loupe).'
            },
            {
              ref: '2) a)',
              bareme: '1 pt',
              body: 'La lentille est **convergente**, car sa vergence est positive ($C = +50\\ \\delta > 0$).'
            },
            {
              ref: '2) b)',
              bareme: '1 pt',
              body: '$f = \\frac{1}{C} = \\frac{1}{50} = 0,02\\text{ m} = 2\\text{ cm}$.'
            },
            {
              ref: '2) c)',
              bareme: '1,5 pt',
              body: 'L’objet étant placé à $OA = 4\\text{ cm} = 2f$, l’image $A’B’$ se forme symétriquement à $OA’ = 2f = 4\\text{ cm}$ derrière la lentille (voir schéma ci-dessus).\n**Caractéristiques** : l’image $A’B’$ est **réelle**, **renversée** et de **même taille** que l’objet ($A’B’ = AB = 2\\text{ cm}$).'
            }
          ]
        }
      ],
      finalResult: 'Lentille convergente ; $f = 2\\text{ cm}$ ; image $A’B’$ réelle, renversée et égale à $AB$ ($2\\text{ cm}$).'
    },
    {
      id: 'bfem-officiel-pc-2020-ex4',
      title: 'Exercice 4 : Circuit électrique, loi d’Ohm et association de résistors',
      points: 5,
      pointsLabel: '5 points',
      intro:
        'Au laboratoire, un groupe d’élèves réalise une expérience pour déterminer la résistance $R_1$ d’un résistor. Il réalise un circuit série fermé comportant un générateur, le résistor $R_1$, un interrupteur, un ampèremètre, un voltmètre et des fils de connexion. L’intensité du courant qui traverse le résistor est $I = 3\\text{ A}$ et la tension aux bornes du résistor est $U = 120\\text{ V}$.',
      figureSvg: CIRCUIT_OHM_2020_SVG,
      figureCaption: 'Schéma normalisé du montage : générateur $G$, interrupteur $K$ fermé, ampèremètre $A$ en série, résistor $R_1$ et voltmètre $V$ en dérivation.',
      questions: [
        {
          num: '1)',
          text: 'Schématiser le circuit série réalisé.',
          bareme: '1 pt'
        },
        {
          num: '2)',
          text: 'Énoncer la loi d’Ohm pour un conducteur ohmique et donner son expression.',
          bareme: '1 pt'
        },
        {
          num: '3)',
          text: 'Trouver la valeur de la résistance $R_1$ du résistor.',
          bareme: '1 pt'
        },
        {
          num: '4)',
          text: 'On associe au résistor de résistance $R_1$ un autre résistor de résistance $R_2$. La résistance équivalente à l’association de $R_1$ et $R_2$ est alors $R_e = 20\\ \\Omega$.',
          subs: [
            { num: 'a)', text: 'Les deux résistors sont-ils associés en série ou en parallèle ? Justifier la réponse.', bareme: '1 pt' },
            { num: 'b)', text: 'Déterminer la valeur de la résistance $R_2$.', bareme: '1 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 4',
          points: '5 points',
          items: [
            {
              ref: '1)',
              bareme: '1 pt',
              body: 'Voir schéma normalisé ci-dessus (ampèremètre $A$ en série dans la boucle principale, voltmètre $V$ en dérivation aux bornes de $R_1$).'
            },
            {
              ref: '2)',
              bareme: '1 pt',
              body: 'La tension $U$ aux bornes d’un conducteur ohmique est proportionnelle à l’intensité $I$ du courant qui le traverse : **$U = R \\times I$**.'
            },
            {
              ref: '3)',
              bareme: '1 pt',
              body: 'D’après la loi d’Ohm : $R_1 = \\frac{U}{I} = \\frac{120}{3} = 40\\ \\Omega$.'
            },
            {
              ref: '4) a)',
              bareme: '1 pt',
              body: 'Les deux résistors sont associés **en parallèle (dérivation)**, car la résistance équivalente est inférieure à $R_1$ ($R_e = 20\\ \\Omega < R_1 = 40\\ \\Omega$).'
            },
            {
              ref: '4) b)',
              bareme: '1 pt',
              body: 'En parallèle : $\\frac{1}{R_e} = \\frac{1}{R_1} + \\frac{1}{R_2} \\iff \\frac{1}{R_2} = \\frac{1}{R_e} - \\frac{1}{R_1} = \\frac{R_1 - R_e}{R_e \\times R_1}$.\nSoit $R_2 = \\frac{R_e \\times R_1}{R_1 - R_e} = \\frac{20 \\times 40}{40 - 20} = \\frac{800}{20} = 40\\ \\Omega$.'
            }
          ]
        }
      ],
      finalResult: '$R_1 = 40\\ \\Omega$ ; association en parallèle ; $R_2 = 40\\ \\Omega$.'
    }
  ]
};
