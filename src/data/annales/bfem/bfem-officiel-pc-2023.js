/**
 * Annale officielle du BFEM — Physique-Chimie · Session 2023 (1er groupe · Sénégal)
 * Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Format AnnalesReader DaradjiSN : tableau d'unités SI, questions 3 niveaux + barèmes,
 * chimie KaTeX droite et corrigé détaillé.
 */

export const BFEM_OFFICIEL_PC_2023 = {
  id: 'bfem-officiel-physique-chimie-2023',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'physique-chimie',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2023,
  sessionLabel: 'Session 2023 · 1er groupe',
  statusLabel: 'Sujet officiel PrépaBFEM · Corrigé détaillé',
  title: 'Physique-Chimie — BFEM 2023 (1er groupe · PrépaBFEM)',
  durationMinutes: 90,
  durationLabel: '1 h 30',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_SP_2023.html',
  description:
    'Épreuve officielle complète du BFEM 2023 (1er groupe · 1 h 30 · Coef. 2) : Partie 1 (Contrôle des connaissances — 6 pts), Partie 2 (Chimie : hydrocarbures et combustion du butane — 7 pts) et Partie 3 (Électricité : loi d’Ohm, effet Joule et résistivité — 7 pts).',
  exercises: [
    {
      id: 'bfem-officiel-pc-2023-p1',
      partLabel: 'Partie 1',
      title: 'Contrôle des connaissances (Physique et Chimie)',
      points: 6,
      pointsLabel: '6 points',
      dataTable: {
        headers: ['Grandeur physique', 'Unité dans le SI', 'Symbole de l’unité SI'],
        rows: [
          ['Tension électrique', '………', '………'],
          ['………', 'Ampère', '………'],
          ['………', '………', '$\\text{N}$'],
          ['Masse', '………', '………']
        ]
      },
      questions: [
        {
          num: '1)',
          text: 'Recopier et compléter les phrases en ajoutant le mot ou groupe de mots qui convient :',
          subs: [
            { num: 'a)', text: 'Dans une réaction acido-basique, l’augmentation de la ……… notée au niveau du thermomètre montre que la réaction est ……… .', bareme: '0,5 pt' },
            { num: 'b)', text: 'Lors d’une dilution, le ……… du soluté reste invariable.', bareme: '0,5 pt' },
            { num: 'c)', text: 'Le butane est un hydrocarbure gazeux appartenant à la famille des ……… .', bareme: '0,5 pt' },
            { num: 'd)', text: 'Le fer s’oxyde à ……… pour donner de l’oxyde magnétique de fer de formule ……… .', bareme: '0,5 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Répondre par Vrai (V) ou Faux (F) aux affirmations suivantes :',
          subs: [
            { num: 'a)', text: 'La mole est l’unité de la concentration molaire.', bareme: '0,35 pt' },
            { num: 'b)', text: 'Le BBT vire au bleu dans les solutions basiques.', bareme: '0,35 pt' },
            { num: 'c)', text: 'La myopie se corrige par des lentilles convergentes.', bareme: '0,35 pt' },
            { num: 'd)', text: 'La tension d’un fil est une force à distance.', bareme: '0,35 pt' },
            { num: 'e)', text: 'Des charges électriques de même nature s’attirent.', bareme: '0,3 pt' },
            { num: 'f)', text: 'L’énergie cinétique est proportionnelle à la vitesse du mobile.', bareme: '0,3 pt' }
          ]
        },
        {
          num: '3)',
          text: 'Recopier et compléter le tableau des grandeurs physiques et unités SI ci-dessus.',
          bareme: '2 pts'
        }
      ],
      solutionTable: {
        headers: ['Grandeur physique', 'Unité dans le SI', 'Symbole de l’unité SI'],
        rows: [
          ['Tension électrique', 'Volt', '$\\text{V}$'],
          ['Intensité du courant électrique', 'Ampère', '$\\text{A}$'],
          ['Force (ou Poids)', 'Newton', '$\\text{N}$'],
          ['Masse', 'Kilogramme', '$\\text{kg}$']
        ]
      },
      inkSolution: [
        {
          label: 'Corrigé détaillé — Partie 1',
          points: '6 points',
          items: [
            {
              ref: '1)',
              bareme: '2 pts',
              body: '• a) **température** ; **exothermique**.\n• b) **nombre de moles** (ou la **masse**).\n• c) **alcanes**.\n• d) **chaud** ; **$\\text{Fe}_3\\text{O}_4$**.'
            },
            {
              ref: '2)',
              bareme: '2 pts',
              body: '• a) **Faux** (la mole est l’unité de quantité de matière ; la concentration molaire s’exprime en $\\text{mol}\\cdot\\text{L}^{-1}$).\n• b) **Vrai**.\n• c) **Faux** (la myopie se corrige par des lentilles **divergentes**).\n• d) **Faux** (la tension d’un fil est une force de **contact**).\n• e) **Faux** (des charges de même signe se **repoussent**).\n• f) **Faux** (elle est proportionnelle au **carré** de la vitesse : $E_c = \\frac{1}{2}mv^2$).'
            },
            {
              ref: '3)',
              bareme: '2 pts',
              body: 'Voir le tableau complété ci-dessus (Volt / $\\text{V}$, Intensité / $\\text{A}$, Force / Newton, Kilogramme / $\\text{kg}$).'
            }
          ]
        }
      ]
    },
    {
      id: 'bfem-officiel-pc-2023-p2',
      partLabel: 'Partie 2',
      title: 'Exercice d’application de Chimie — Les hydrocarbures',
      points: 7,
      pointsLabel: '7 points',
      intro:
        'Données : $M(\\text{H}) = 1\\text{ g}\\cdot\\text{mol}^{-1}$ ; $M(\\text{C}) = 12\\text{ g}\\cdot\\text{mol}^{-1}$ ; $M(\\text{O}) = 16\\text{ g}\\cdot\\text{mol}^{-1}$ ; $V_m = 22,4\\text{ L}\\cdot\\text{mol}^{-1}$. Les hydrocarbures ou carbures d’hydrogène sont des composés organiques très utilisés dans la vie courante.',
      questions: [
        {
          num: '1)',
          text: 'Définir un hydrocarbure.',
          bareme: '1 pt'
        },
        {
          num: '2)',
          text: 'Rappeler la formule générale des alcanes contenant $n$ atomes de carbone.',
          bareme: '1 pt'
        },
        {
          num: '3)',
          text: 'Donner la formule brute et le nom de l’alcane si $n = 4$.',
          bareme: '1 pt'
        },
        {
          num: '4)',
          text: 'La combustion complète du butane ($\\text{C}_4\\text{H}_{10}$) dans le dioxygène donne du dioxyde de carbone et de l’eau.',
          subs: [
            { num: 'a)', text: 'Écrire l’équation-bilan équilibrée de la réaction de combustion.', bareme: '1,5 pt' },
            { num: 'b)', text: 'Déterminer la masse de butane brûlée dans $5,6\\text{ L}$ de dioxygène dans les CNTP.', bareme: '1,25 pt' },
            { num: 'c)', text: 'Trouver la masse d’eau formée.', bareme: '1,25 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Partie 2',
          points: '7 points',
          items: [
            {
              ref: '1)',
              bareme: '1 pt',
              body: 'Un **hydrocarbure** est un composé organique constitué uniquement d’atomes de **carbone** ($\\text{C}$) et d’**hydrogène** ($\\text{H}$).'
            },
            {
              ref: '2)',
              bareme: '1 pt',
              body: 'Formule générale des alcanes : **$\\text{C}_n\\text{H}_{2n+2}$** (avec $n \\ge 1$).'
            },
            {
              ref: '3)',
              bareme: '1 pt',
              body: 'Pour $n = 4$ : $2n + 2 = 10$, donc la formule brute est **$\\text{C}_4\\text{H}_{10}$** et son nom est le **butane**.'
            },
            {
              ref: '4) a)',
              bareme: '1,5 pt',
              body: 'Équation-bilan équilibrée : $2\\text{C}_4\\text{H}_{10} + 13\\text{O}_2 \\longrightarrow 8\\text{CO}_2 + 10\\text{H}_2\\text{O}$.'
            },
            {
              ref: '4) b)',
              bareme: '1,25 pt',
              body: 'Quantité de matière de dioxygène : $n(\\text{O}_2) = \\frac{V(\\text{O}_2)}{V_m} = \\frac{5,6}{22,4} = 0,25\\text{ mol}$.\nD’après l’équation-bilan : $\\frac{n(\\text{C}_4\\text{H}_{10})}{2} = \\frac{n(\\text{O}_2)}{13} \\implies n(\\text{C}_4\\text{H}_{10}) = \\frac{2 \\times 0,25}{13} = \\frac{0,5}{13} \\approx 0,0385\\text{ mol}$.\nMasse molaire du butane : $M(\\text{C}_4\\text{H}_{10}) = 4 \\times 12 + 10 \\times 1 = 58\\text{ g}\\cdot\\text{mol}^{-1}$.\nMasse brûlée : $m(\\text{C}_4\\text{H}_{10}) = n(\\text{C}_4\\text{H}_{10}) \\times M(\\text{C}_4\\text{H}_{10}) = \\frac{0,5 \\times 58}{13} \\approx 2,23\\text{ g}$.'
            },
            {
              ref: '4) c)',
              bareme: '1,25 pt',
              body: 'D’après l’équation-bilan : $\\frac{n(\\text{H}_2\\text{O})}{10} = \\frac{n(\\text{O}_2)}{13} \\implies n(\\text{H}_2\\text{O}) = \\frac{10 \\times 0,25}{13} = \\frac{2,5}{13} \\approx 0,1923\\text{ mol}$.\nMasse molaire de l’eau : $M(\\text{H}_2\\text{O}) = 2 \\times 1 + 16 = 18\\text{ g}\\cdot\\text{mol}^{-1}$.\nMasse d’eau formée : $m(\\text{H}_2\\text{O}) = \\frac{2,5 \\times 18}{13} \\approx 3,46\\text{ g}$.'
            }
          ]
        }
      ],
      finalResult: '$2\\text{C}_4\\text{H}_{10} + 13\\text{O}_2 \\longrightarrow 8\\text{CO}_2 + 10\\text{H}_2\\text{O}$ ; $m(\\text{C}_4\\text{H}_{10}) \\approx 2,23\\text{ g}$ ; $m(\\text{H}_2\\text{O}) \\approx 3,46\\text{ g}$.'
    },
    {
      id: 'bfem-officiel-pc-2023-p3',
      partLabel: 'Partie 3',
      title: 'Résolution de problème — Conducteur ohmique',
      points: 7,
      pointsLabel: '7 points',
      intro:
        'Un conducteur ohmique est parcouru par un courant d’intensité $I = 250\\text{ mA}$ pendant un temps $t = 15\\text{ min}$. La tension aux bornes de ce conducteur est $U = 50\\text{ V}$. On donne la charge élémentaire $e = 1,6 \\times 10^{-19}\\text{ C}$.',
      questions: [
        { num: '1)', text: 'Énoncer la loi d’Ohm et donner son expression.', bareme: '1 pt' },
        { num: '2)', text: 'Calculer la valeur de la résistance $R$ du conducteur ohmique.', bareme: '1 pt' },
        { num: '3)', text: 'Trouver la quantité d’électricité $Q$ qui traverse le conducteur pendant ce temps.', bareme: '1 pt' },
        { num: '4)', text: 'Déterminer le nombre $N$ de charges électriques (électrons) en mouvement.', bareme: '1,25 pt' },
        { num: '5)', text: 'Trouver la quantité de chaleur $E$ dégagée pendant ce temps.', bareme: '1,25 pt' },
        { num: '6)', text: 'Déterminer la longueur $L$ du fil de ce conducteur de section constante $S = 2\\text{ mm}^2$ et de résistivité $\\rho = 1,4 \\times 10^{-8}\\ \\Omega\\cdot\\text{m}$.', bareme: '1,5 pt' }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Partie 3',
          points: '7 points',
          items: [
            {
              ref: '1)',
              bareme: '1 pt',
              body: '**Énoncé** : la tension $U$ aux bornes d’un conducteur ohmique est proportionnelle à l’intensité $I$ du courant qui le traverse ; le coefficient de proportionnalité est sa résistance $R$.\n**Expression** : $U = R \\times I$ (avec $U$ en $\\text{V}$, $R$ en $\\Omega$ et $I$ en $\\text{A}$).'
            },
            {
              ref: '2)',
              bareme: '1 pt',
              body: 'Convertissons : $I = 250\\text{ mA} = 0,25\\text{ A}$.\n$R = \\frac{U}{I} = \\frac{50}{0,25} = 200\\ \\Omega$.'
            },
            {
              ref: '3)',
              bareme: '1 pt',
              body: 'Convertissons : $t = 15\\text{ min} = 15 \\times 60 = 900\\text{ s}$.\n$Q = I \\times t = 0,25 \\times 900 = 225\\text{ C}$.'
            },
            {
              ref: '4)',
              bareme: '1,25 pt',
              body: '$N = \\frac{Q}{e} = \\frac{225}{1,6 \\times 10^{-19}} \\approx 1,41 \\times 10^{21}\\text{ électrons}$.'
            },
            {
              ref: '5)',
              bareme: '1,25 pt',
              body: 'D’après la loi de Joule : $E = U \\times I \\times t = 50 \\times 0,25 \\times 900 = 11\\,250\\text{ J}$ (soit $11,25\\text{ kJ}$).'
            },
            {
              ref: '6)',
              bareme: '1,5 pt',
              body: 'On a $S = 2\\text{ mm}^2 = 2 \\times 10^{-6}\\text{ m}^2$ et $R = \\rho \\frac{L}{S}$, d’où :\n$L = \\frac{R \\times S}{\\rho} = \\frac{200 \\times 2 \\times 10^{-6}}{1,4 \\times 10^{-8}} = \\frac{4 \\times 10^{-4}}{1,4 \\times 10^{-8}} \\approx 28\\,571,4\\text{ m}$ (soit $\\approx 28,57\\text{ km}$).'
            }
          ]
        }
      ],
      finalResult: '$R = 200\\ \\Omega$ ; $Q = 225\\text{ C}$ ; $N \\approx 1,41 \\times 10^{21}$ ; $E = 11\\,250\\text{ J}$ ; $L \\approx 28\\,571\\text{ m}$.'
    }
  ]
};
