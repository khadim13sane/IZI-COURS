/**
 * Annale officielle du BFEM — Physique-Chimie · Session 2022 (1er groupe · Sénégal)
 * Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Format AnnalesReader DaradjiSN : QCM, questions 3 niveaux + barèmes,
 * schéma vectoriel SVG des forces à l'équilibre + schéma officiel circuit annoté et corrigé détaillé.
 */

const FORCES_EQUILIBRE_2022_SVG = `
<svg viewBox="0 0 320 250" width="320" height="250" role="img" aria-label="Solide suspendu à un fil en équilibre soumis à son poids P vers le bas et à la tension T du fil vers le haut" class="ar-svg-figure">
  <!-- Plafond / support -->
  <line x1="90" y1="22" x2="230" y2="22" stroke="#0D244D" stroke-width="2.5" />
  <g stroke="#64748B" stroke-width="1.2">
    <line x1="100" y1="22" x2="110" y2="12" />
    <line x1="120" y1="22" x2="130" y2="12" />
    <line x1="140" y1="22" x2="150" y2="12" />
    <line x1="160" y1="22" x2="170" y2="12" />
    <line x1="180" y1="22" x2="190" y2="12" />
    <line x1="200" y1="22" x2="210" y2="12" />
  </g>

  <!-- Fil vertical -->
  <line x1="160" y1="22" x2="160" y2="108" stroke="#475569" stroke-width="1.8" />

  <!-- Solide (cube) -->
  <rect x="136" y="108" width="48" height="44" rx="4" fill="rgba(59, 130, 246, 0.1)" stroke="#0D244D" stroke-width="2" />
  <circle cx="160" cy="130" r="3" fill="#0D244D" />
  <circle cx="160" cy="108" r="3" fill="#0F766E" />

  <!-- Vecteur Tension T (vers le haut, 3 cm -> 60 px depuis A=(160,108) vers (160,48)) -->
  <line x1="160" y1="108" x2="160" y2="48" stroke="#0F766E" stroke-width="2.6" />
  <polygon points="160,42 154,53 166,53" fill="#0F766E" />
  <text x="174" y="64" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#0F766E">T (2 N → 3 cm)</text>

  <!-- Vecteur Poids P (vers le bas, 3 cm -> 60 px depuis G=(160,130) vers (160,190)) -->
  <line x1="160" y1="130" x2="160" y2="190" stroke="#D94A2B" stroke-width="2.6" />
  <polygon points="160,196 154,185 166,185" fill="#D94A2B" />
  <text x="174" y="182" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#D94A2B">P (2 N → 3 cm)</text>

  <!-- Points A et G -->
  <text x="148" y="105" text-anchor="end" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">A</text>
  <text x="148" y="134" text-anchor="end" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">G</text>

  <!-- Sol -->
  <line x1="70" y1="222" x2="250" y2="222" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="5,4" />
  <text x="160" y="242" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">Échelle : 1,5 cm ↔ 1 N · À l’équilibre : P + T = 0</text>
</svg>
`;

export const BFEM_OFFICIEL_PC_2022 = {
  id: 'bfem-officiel-physique-chimie-2022',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'physique-chimie',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2022,
  sessionLabel: 'Session 2022 · 1er groupe',
  statusLabel: 'Sujet officiel PrépaBFEM · Corrigé détaillé',
  title: 'Physique-Chimie — BFEM 2022 (1er groupe · PrépaBFEM)',
  durationMinutes: 90,
  durationLabel: '1 h 30',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_SP_2022.html',
  description:
    'Épreuve officielle complète du BFEM 2022 (1er groupe · 1 h 30 · Coef. 2) : Exercice 1 (Connaissances de chimie — 4 pts), Exercice 2 (Oxydation et combustion de l’aluminium — 5 pts), Exercice 3 (Optique et équilibre d’un solide — 5 pts) et Exercice 4 (Circuit électrique, loi d’Ohm, effet Joule et association de résistors — 6 pts).',
  exercises: [
    {
      id: 'bfem-officiel-pc-2022-ex1',
      title: 'Exercice 1 : Connaissances de Chimie',
      points: 4,
      pointsLabel: '4 points',
      qcmTable: [
        {
          num: '1',
          question: 'Les alcynes ont pour formule générale :',
          a: '$\\text{C}_n\\text{H}_{2n+2}$',
          b: '$\\text{C}_n\\text{H}_{2n-2}$',
          c: '$\\text{C}_n\\text{H}_{2n}$'
        },
        {
          num: '2',
          question: 'L’oxydation du fer à froid donne un oxyde de fer de formule :',
          a: '$\\text{Fe}_2\\text{O}_3$',
          b: '$\\text{Fe}_3\\text{O}_4$',
          c: '$\\text{FeO}$'
        },
        {
          num: '3',
          question: 'Dans une solution électrolytique, les porteurs de charges libres sont des :',
          a: 'atomes',
          b: 'électrons',
          c: 'ions'
        }
      ],
      questions: [
        {
          num: '1)',
          text: 'Recopier et corriger les phrases ci-dessous :',
          subs: [
            { num: 'a)', text: 'La concentration massique d’une solution est la quantité de matière de soluté dans un litre de solvant.', bareme: '0,5 pt' },
            { num: 'b)', text: 'Si on dilue une solution, la masse du soluté diminue mais la concentration de la solution reste invariable.', bareme: '0,5 pt' },
            { num: 'c)', text: 'La combustion complète d’un hydrocarbure donne de l’eau et du dioxygène.', bareme: '0,5 pt' },
            { num: 'd)', text: 'La combustion du zinc dans le dioxygène donne un produit appelé oxyde de zinc de formule $\\text{Zn}$.', bareme: '0,5 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Choisir la bonne réponse pour chacune des 3 questions du tableau QCM ci-dessus.',
          bareme: '2 pts'
        }
      ],
      qcmCorrection: [
        { num: '1', answer: 'B ($\\text{C}_n\\text{H}_{2n-2}$)', justification: 'Les alcynes possèdent une triple liaison carbone-carbone : $\\text{C}_n\\text{H}_{2n-2}$ ($n \\ge 2$).' },
        { num: '2', answer: 'A ($\\text{Fe}_2\\text{O}_3$)', justification: 'À froid (à l’air humide), le fer forme la rouille (oxyde ferrique $\\text{Fe}_2\\text{O}_3$).' },
        { num: '3', answer: 'C (ions)', justification: 'Dans une solution électrolytique, le courant est assuré par le déplacement des ions (cations et anions).' }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 1 (Question 1)',
          points: '2 points',
          items: [
            {
              ref: '1)',
              bareme: '2 pts',
              body: '• a) La concentration massique d’une solution est la **masse** de soluté dans un litre de **solution**.\n• b) Si on dilue une solution, la masse du soluté **reste constante** mais la concentration de la solution **diminue**.\n• c) La combustion complète d’un hydrocarbure donne de l’**eau** et du **dioxyde de carbone** ($\\text{CO}_2$).\n• d) La combustion du zinc dans le dioxygène donne un produit appelé oxyde de zinc de formule **$\\text{ZnO}$**.'
            }
          ]
        }
      ]
    },
    {
      id: 'bfem-officiel-pc-2022-ex2',
      title: 'Exercice 2 : Oxydation des métaux et combustion de l’aluminium',
      points: 5,
      pointsLabel: '5 points',
      intro:
        'Le fer s’oxyde à l’air humide en donnant de l’oxyde ferrique. Pour le protéger, on le recouvre d’une couche de peinture. L’aluminium s’oxyde dans les mêmes conditions et donne un produit appelé alumine qui le protège. Données : $M(\\text{Al}) = 27\\text{ g}\\cdot\\text{mol}^{-1}$ ; $M(\\text{O}) = 16\\text{ g}\\cdot\\text{mol}^{-1}$ ; $V_m = 22,4\\text{ L}\\cdot\\text{mol}^{-1}$.',
      questions: [
        {
          num: '1)',
          text: 'Donner les formules chimiques de l’alumine et de l’oxyde ferrique.',
          bareme: '1 pt'
        },
        {
          num: '2)',
          text: 'On réalise la combustion de $5,4\\text{ g}$ d’aluminium dans le dioxygène. Il se forme une fumée blanche d’oxyde d’aluminium ($\\text{Al}_2\\text{O}_3$).',
          subs: [
            { num: 'a)', text: 'Écrire l’équation-bilan équilibrée de la réaction.', bareme: '1 pt' },
            { num: 'b)', text: 'Calculer la quantité de matière d’aluminium brûlée.', bareme: '1 pt' },
            { num: 'c)', text: 'Déterminer la masse d’oxyde d’aluminium obtenue.', bareme: '1 pt' },
            { num: 'd)', text: 'Déterminer le volume de dioxygène qu’il faut utiliser pour brûler tout le métal.', bareme: '1 pt' }
          ]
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
              body: 'Alumine (oxyde d’aluminium) : **$\\text{Al}_2\\text{O}_3$** ; oxyde ferrique : **$\\text{Fe}_2\\text{O}_3$**.'
            },
            {
              ref: '2) a)',
              bareme: '1 pt',
              body: '$4\\text{Al} + 3\\text{O}_2 \\longrightarrow 2\\text{Al}_2\\text{O}_3$.'
            },
            {
              ref: '2) b)',
              bareme: '1 pt',
              body: '$n(\\text{Al}) = \\frac{m(\\text{Al})}{M(\\text{Al})} = \\frac{5,4}{27} = 0,2\\text{ mol}$.'
            },
            {
              ref: '2) c)',
              bareme: '1 pt',
              body: 'D’après l’équation-bilan : $\\frac{n(\\text{Al}_2\\text{O}_3)}{2} = \\frac{n(\\text{Al})}{4} \\implies n(\\text{Al}_2\\text{O}_3) = \\frac{0,2}{2} = 0,1\\text{ mol}$.\nOr $M(\\text{Al}_2\\text{O}_3) = 2 \\times 27 + 3 \\times 16 = 102\\text{ g}\\cdot\\text{mol}^{-1}$, donc :\n$m(\\text{Al}_2\\text{O}_3) = 0,1 \\times 102 = 10,2\\text{ g}$.'
            },
            {
              ref: '2) d)',
              bareme: '1 pt',
              body: 'D’après l’équation-bilan : $\\frac{n(\\text{O}_2)}{3} = \\frac{n(\\text{Al})}{4} \\implies n(\\text{O}_2) = \\frac{3 \\times 0,2}{4} = 0,15\\text{ mol}$.\n$V(\\text{O}_2) = n(\\text{O}_2) \\times V_m = 0,15 \\times 22,4 = 3,36\\text{ L}$.'
            }
          ]
        }
      ],
      finalResult: '$n(\\text{Al}) = 0,2\\text{ mol}$ ; $m(\\text{Al}_2\\text{O}_3) = 10,2\\text{ g}$ ; $V(\\text{O}_2) = 3,36\\text{ L}$.'
    },
    {
      id: 'bfem-officiel-pc-2022-ex3',
      title: 'Exercice 3 : Optique et équilibre d’un solide',
      points: 5,
      pointsLabel: '5 points',
      figureSvg: FORCES_EQUILIBRE_2022_SVG,
      figureCaption: 'Représentation vectorielle à l’échelle ($1,5\\text{ cm} \\leftrightarrow 1\\text{ N}$) du poids $\\overrightarrow{P}$ et de la tension $\\overrightarrow{T}$ du fil.',
      questions: [
        {
          num: '1)',
          text: 'Recopier et compléter les phrases en utilisant les mots : *virtuelle*, *convergente*, *divergentes* et *distance focale*.',
          subs: [
            { num: 'a)', text: 'Une lentille à bords minces est ……… .', bareme: '0,25 pt' },
            { num: 'b)', text: 'La distance entre le centre optique d’une lentille et son foyer image est la ……… .', bareme: '0,25 pt' },
            { num: 'c)', text: 'L’image $A’B’$ d’un objet $AB$ donnée par une lentille divergente est toujours ……… .', bareme: '0,25 pt' },
            { num: 'd)', text: 'La myopie est corrigée par des lentilles ……… .', bareme: '0,25 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Répondre par Vrai (V) ou Faux (F) :',
          subs: [
            { num: 'a)', text: 'Le poids d’un objet posé sur une table et la réaction de la table ont la même direction.', bareme: '0,25 pt' },
            { num: 'b)', text: 'Le travail du poids d’un objet en chute libre est un travail résistant.', bareme: '0,25 pt' },
            { num: 'c)', text: 'La tension électrique s’exprime en ampère.', bareme: '0,25 pt' },
            { num: 'd)', text: 'Dans un conducteur ohmique, la tension électrique $U$ et l’intensité $I$ du courant sont proportionnelles.', bareme: '0,25 pt' }
          ]
        },
        {
          num: '3)',
          text: 'Un solide de masse $m = 200\\text{ g}$ est maintenu en équilibre à une hauteur $h = 10\\text{ m}$ au-dessus du sol par l’intermédiaire d’un fil souple de masse négligeable ($g = 10\\text{ N}\\cdot\\text{kg}^{-1}$).',
          subs: [
            { num: 'a)', text: 'Quelles sont les forces qui s’appliquent sur le solide en équilibre ?', bareme: '0,75 pt' },
            { num: 'b)', text: 'Écrire la relation vectorielle qui traduit la condition d’équilibre du solide.', bareme: '0,75 pt' },
            { num: 'c)', text: 'Calculer l’intensité $T$ de la tension du fil.', bareme: '0,75 pt' },
            { num: 'd)', text: 'Sur un schéma, représenter les forces qui s’appliquent au solide. Échelle : $1,5\\text{ cm} \\leftrightarrow 1\\text{ N}$.', bareme: '0,75 pt' }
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
              bareme: '1 pt',
              body: '• a) **convergente** · b) **distance focale** · c) **virtuelle** · d) **divergentes**.'
            },
            {
              ref: '2)',
              bareme: '1 pt',
              body: '• a) **Vrai** · b) **Faux** (travail **moteur**) · c) **Faux** (en **volt**) · d) **Vrai**.'
            },
            {
              ref: '3) a)',
              bareme: '0,75 pt',
              body: 'Les deux forces appliquées au solide sont : son **poids $\\overrightarrow{P}$** (appliqué au centre de gravité $G$, vertical vers le bas) et la **tension du fil $\\overrightarrow{T}$** (appliquée au point d’attache $A$, verticale vers le haut).'
            },
            {
              ref: '3) b)',
              bareme: '0,75 pt',
              body: 'Condition d’équilibre : **$\\overrightarrow{P} + \\overrightarrow{T} = \\overrightarrow{0}$**.'
            },
            {
              ref: '3) c)',
              bareme: '0,75 pt',
              body: 'À l’équilibre, $T = P = m \\times g = 0,2\\text{ kg} \\times 10\\text{ N}\\cdot\\text{kg}^{-1} = 2\\text{ N}$.'
            },
            {
              ref: '3) d)',
              bareme: '0,75 pt',
              body: 'À l’échelle $1,5\\text{ cm} \\leftrightarrow 1\\text{ N}$, chaque vecteur a une longueur de $2 \\times 1,5 = 3\\text{ cm}$ (voir schéma vectoriel ci-dessus).'
            }
          ]
        }
      ],
      finalResult: '$\\overrightarrow{P} + \\overrightarrow{T} = \\overrightarrow{0}$ ; $T = P = 2\\text{ N}$ (vecteurs de $3\\text{ cm}$).'
    },
    {
      id: 'bfem-officiel-pc-2022-ex4',
      title: 'Exercice 4 : Circuit électrique, effet Joule et association de résistors',
      points: 6,
      pointsLabel: '6 points',
      intro:
        'Lors d’une séance de travaux pratiques, un professeur et ses élèves ont réalisé le circuit électrique ci-dessous. On donne $e = 1,6 \\times 10^{-19}\\text{ C}$.',
      images: [
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/resistor_B2022-01.png',
          alt: 'Schéma officiel du circuit électrique numéroté (1 à 7) — BFEM 2022'
        }
      ],
      questions: [
        {
          num: '1)',
          text: 'Annoter le schéma ci-dessus en associant à chaque numéro (1 à 7) le composant correspondant : *Générateur*, *Rhéostat*, *Curseur*, *Ampèremètre*, *Voltmètre*, *Résistor*, *Fils de connexion*.',
          bareme: '1,5 pt'
        },
        {
          num: '2)',
          text: 'La valeur de la résistance du résistor est $R_1 = 60\\ \\Omega$. L’ampèremètre affiche une intensité $I = 200\\text{ mA}$.',
          subs: [
            { num: 'a)', text: 'Calculer la valeur de la tension $U$ aux bornes du résistor.', bareme: '0,75 pt' },
            { num: 'b)', text: 'Calculer la quantité de chaleur $E$ dégagée par effet Joule pour une durée de $5\\text{ min}$.', bareme: '1 pt' },
            { num: 'c)', text: 'Déterminer le nombre $N$ d’électrons qui traverse une section droite de ce conducteur ohmique au bout de ces $5\\text{ min}$.', bareme: '1 pt' }
          ]
        },
        {
          num: '3)',
          text: 'Ce résistor de résistance $R_1$ est associé à un second conducteur ohmique de résistance $R_2$. La valeur de la résistance équivalente à l’association est $R_{\\text{eq}} = 20\\ \\Omega$.',
          subs: [
            { num: 'a)', text: 'Comment sont associés (en série ou en dérivation) les deux résistors ? Justifier la réponse.', bareme: '0,75 pt' },
            { num: 'b)', text: 'Déterminer la valeur de la résistance $R_2$.', bareme: '1 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 4',
          points: '6 points',
          items: [
            {
              ref: '1)',
              bareme: '1,5 pt',
              body: 'Identification des 7 composants sur le montage : générateur (alimentation continue), rhéostat + curseur (réglage de $I$), ampèremètre (en série dans la branche principale), résistor $R_1$, voltmètre (en dérivation aux bornes de $R_1$) et fils de connexion.'
            },
            {
              ref: '2) a)',
              bareme: '0,75 pt',
              body: '$I = 200\\text{ mA} = 0,2\\text{ A}$. D’après la loi d’Ohm : $U = R_1 \\times I = 60 \\times 0,2 = 12\\text{ V}$.'
            },
            {
              ref: '2) b)',
              bareme: '1 pt',
              body: '$t = 5\\text{ min} = 300\\text{ s}$. D’après la loi de Joule : $E = U \\times I \\times t = 12 \\times 0,2 \\times 300 = 720\\text{ J}$.'
            },
            {
              ref: '2) c)',
              bareme: '1 pt',
              body: 'Quantité d’électricité : $Q = I \\times t = 0,2 \\times 300 = 60\\text{ C}$.\nNombre d’électrons : $N = \\frac{Q}{e} = \\frac{60}{1,6 \\times 10^{-19}} = 3,75 \\times 10^{20}\\text{ électrons}$.'
            },
            {
              ref: '3) a)',
              bareme: '0,75 pt',
              body: 'Les deux résistors sont associés **en dérivation (parallèle)**, car la résistance équivalente est inférieure à celle de $R_1$ ($R_{\\text{eq}} = 20\\ \\Omega < R_1 = 60\\ \\Omega$).'
            },
            {
              ref: '3) b)',
              bareme: '1 pt',
              body: 'En dérivation : $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\iff \\frac{1}{R_2} = \\frac{1}{R_{\\text{eq}}} - \\frac{1}{R_1} = \\frac{R_1 - R_{\\text{eq}}}{R_{\\text{eq}} \\times R_1}$.\nSoit $R_2 = \\frac{R_{\\text{eq}} \\times R_1}{R_1 - R_{\\text{eq}}} = \\frac{20 \\times 60}{60 - 20} = \\frac{1\\,200}{40} = 30\\ \\Omega$.'
            }
          ]
        }
      ],
      finalResult: '$U = 12\\text{ V}$ ; $E = 720\\text{ J}$ ; $N = 3,75 \\times 10^{20}$ ; dérivation ; $R_2 = 30\\ \\Omega$.'
    }
  ]
};
