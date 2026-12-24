/**
 * Annale officielle du BFEM — Physique-Chimie · Session 2021 (1er groupe · Sénégal)
 * Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Format AnnalesReader DaradjiSN : questions 3 niveaux + barèmes alignés à droite,
 * équations chimiques KaTeX droites et corrigé détaillé.
 */

export const BFEM_OFFICIEL_PC_2021 = {
  id: 'bfem-officiel-physique-chimie-2021',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'physique-chimie',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2021,
  sessionLabel: 'Session 2021 · 1er groupe',
  statusLabel: 'Sujet officiel PrépaBFEM · Corrigé détaillé',
  title: 'Physique-Chimie — BFEM 2021 (1er groupe · PrépaBFEM)',
  durationMinutes: 90,
  durationLabel: '1 h 30',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_SP_2021.html',
  description:
    'Épreuve officielle complète du BFEM 2021 (1er groupe · 1 h 30 · Coef. 2) : Exercice 1 (Connaissances de chimie — 4 pts), Exercice 2 (Équilibrage d’équations et solution d’hydroxyde de sodium — 6 pts), Exercice 3 (Optique, électricité et travail du poids — 5 pts) et Exercice 4 (Loi d’Ohm, puissance et effet Joule — 5 pts).',
  exercises: [
    {
      id: 'bfem-officiel-pc-2021-ex1',
      title: 'Exercice 1 : Connaissances de Chimie',
      points: 4,
      pointsLabel: '4 points',
      questions: [
        {
          num: '1)',
          text: 'Recopier et compléter les phrases suivantes :',
          subs: [
            { num: 'a)', text: 'Le méthane de formule brute $\\text{CH}_4$ et le ……… de formule brute $\\text{C}_3\\text{H}_8$ appartiennent à la famille des ……… .', bareme: '0,5 pt' },
            { num: 'b)', text: 'Une solution est ……… lorsque le solvant ne peut plus dissoudre le soluté.', bareme: '0,5 pt' },
            { num: 'c)', text: 'L’oxydation du fer à froid donne de l’oxyde ……… de formule chimique ……… , alors que la combustion du fer dans le dioxygène donne de l’oxyde ……… de formule chimique ……… .', bareme: '0,5 pt' },
            { num: 'd)', text: 'À l’équivalence acido-basique, le nombre de moles d’acide est ……… au nombre de moles de base.', bareme: '0,5 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Recopier et répondre par Vrai (V) ou Faux (F) :',
          subs: [
            { num: 'a)', text: 'Un hydrocarbure est un composé formé uniquement d’éléments de carbone et d’oxygène.', bareme: '0,5 pt' },
            { num: 'b)', text: 'En présence d’une solution d’acide chlorhydrique, le BBT prend une coloration bleue.', bareme: '0,5 pt' },
            { num: 'c)', text: 'La concentration massique d’une solution est la masse de soluté par litre de solution.', bareme: '0,5 pt' },
            { num: 'd)', text: 'L’oxydation du massicot ($\\text{PbO}$) donne du minium ($\\text{Pb}_3\\text{O}_4$).', bareme: '0,5 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 1',
          points: '4 points',
          items: [
            {
              ref: '1)',
              bareme: '2 pts',
              body: '• a) **propane** ; **alcanes**.\n• b) **saturée**.\n• c) oxyde **ferrique** ($\\text{Fe}_2\\text{O}_3$) ; oxyde **magnétique** ($\\text{Fe}_3\\text{O}_4$).\n• d) **égal**.'
            },
            {
              ref: '2)',
              bareme: '2 pts',
              body: '• a) **Faux** (carbone et **hydrogène**).\n• b) **Faux** (en milieu acide, le BBT vire au **jaune**).\n• c) **Vrai**.\n• d) **Vrai**.'
            }
          ]
        }
      ]
    },
    {
      id: 'bfem-officiel-pc-2021-ex2',
      title: 'Exercice 2 : Équations chimiques et solution de soude',
      points: 6,
      pointsLabel: '6 points',
      intro:
        'Données en $\\text{g}\\cdot\\text{mol}^{-1}$ : $M(\\text{Cl}) = 35,5$ ; $M(\\text{H}) = 1$ ; $M(\\text{Na}) = 23$ ; $M(\\text{O}) = 16$.',
      questions: [
        {
          num: '1)',
          text: 'Équilibrer les équations des réactions chimiques suivantes :',
          subs: [
            { num: 'a)', text: '$\\text{Al} + \\text{H}^+ \\longrightarrow \\text{Al}^{3+} + \\text{H}_2$', bareme: '0,5 pt' },
            { num: 'b)', text: '$\\text{PbO} + \\text{O}_2 \\longrightarrow \\text{Pb}_3\\text{O}_4$', bareme: '0,5 pt' },
            { num: 'c)', text: '$\\text{Al}_4\\text{C}_3 + \\text{H}_2\\text{O} \\longrightarrow \\text{CH}_4 + \\text{Al(OH)}_3$', bareme: '0,5 pt' },
            { num: 'd)', text: '$\\text{C}_3\\text{H}_6 + \\text{O}_2 \\longrightarrow \\text{CO}_2 + \\text{H}_2\\text{O}$', bareme: '0,5 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Un professeur et un groupe d’élèves préparent une solution $S_1$ d’hydroxyde de sodium ($\\text{Na}^+ + \\text{HO}^-$) de molarité $C_1 = 1,5\\text{ mol}\\cdot\\text{L}^{-1}$.',
          subs: [
            { num: 'a)', text: 'Déterminer la masse $m$ de soude qu’il faut dissoudre dans $500\\text{ mL}$ d’eau pure pour préparer la solution $S_1$.', bareme: '2 pts' },
            { num: 'b)', text: 'On prélève $10\\text{ mL}$ de la solution $S_1$ auxquels on ajoute $40\\text{ mL}$ d’eau pure. On obtient ainsi une solution $S_2$. Trouver la concentration molaire $C_2$ de la solution $S_2$.', bareme: '2 pts' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 2',
          points: '6 points',
          items: [
            {
              ref: '1)',
              bareme: '2 pts',
              body: '• a) $2\\text{Al} + 6\\text{H}^+ \\longrightarrow 2\\text{Al}^{3+} + 3\\text{H}_2$\n• b) $6\\text{PbO} + \\text{O}_2 \\longrightarrow 2\\text{Pb}_3\\text{O}_4$\n• c) $\\text{Al}_4\\text{C}_3 + 12\\text{H}_2\\text{O} \\longrightarrow 3\\text{CH}_4 + 4\\text{Al(OH)}_3$\n• d) $2\\text{C}_3\\text{H}_6 + 9\\text{O}_2 \\longrightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O}$'
            },
            {
              ref: '2) a)',
              bareme: '2 pts',
              body: 'Masse molaire de la soude ($\\text{NaOH}$) : $M = 23 + 16 + 1 = 40\\text{ g}\\cdot\\text{mol}^{-1}$.\nVolume : $V_1 = 500\\text{ mL} = 0,5\\text{ L}$.\nMasse à dissoudre : $m = C_1 \\times V_1 \\times M = 1,5 \\times 0,5 \\times 40 = 30\\text{ g}$.'
            },
            {
              ref: '2) b)',
              bareme: '2 pts',
              body: 'Volume final après dilution : $V_2 = V_p + V_{\\text{eau}} = 10 + 40 = 50\\text{ mL}$.\nLors d’une dilution, le nombre de moles de soluté se conserve : $C_1 \\times V_p = C_2 \\times V_2$, d’où :\n$C_2 = \\frac{C_1 \\times V_p}{V_2} = \\frac{1,5 \\times 10}{50} = 0,3\\text{ mol}\\cdot\\text{L}^{-1}$.'
            }
          ]
        }
      ],
      erratum:
        'Dans l’activité PrépaBFEM d’origine, la 4e équation portait la coquille $\\text{C}_3\\text{H}_5$ au lieu du propène $\\text{C}_3\\text{H}_6$ (rétablissant la formule d’un alcène du programme de 3ème).',
      finalResult: '$m = 30\\text{ g}$ ; $C_2 = 0,3\\text{ mol}\\cdot\\text{L}^{-1}$.'
    },
    {
      id: 'bfem-officiel-pc-2021-ex3',
      title: 'Exercice 3 : Optique, courant électrique et travail du poids',
      points: 5,
      pointsLabel: '5 points',
      intro: 'Données : $g = 10\\text{ N}\\cdot\\text{kg}^{-1}$ ; $e = 1,6 \\times 10^{-19}\\text{ C}$.',
      questions: [
        {
          num: '1)',
          text: 'La myopie et l’hypermétropie sont des anomalies de l’œil. Où se situe l’image d’un objet éloigné par rapport à la rétine pour chaque défaut de l’œil ?',
          bareme: '1 pt'
        },
        {
          num: '2)',
          text: 'Écrire la relation entre la vergence ($C$) et la distance focale ($f$) d’une lentille.',
          bareme: '0,5 pt'
        },
        {
          num: '3)',
          text: 'Deux lentilles $L_1$ et $L_2$ ont pour distances focales respectives $f_1 = +50\\text{ mm}$ et $f_2 = -2\\text{ cm}$. Calculer la vergence de chaque lentille et en déduire sa nature.',
          bareme: '1 pt'
        },
        {
          num: '4)',
          text: 'Un conducteur est parcouru par un courant d’intensité $I = 400\\text{ mA}$ pendant $10\\text{ min}$.',
          subs: [
            { num: 'a)', text: 'Calculer la quantité d’électricité $q$ qui traverse ce conducteur.', bareme: '0,75 pt' },
            { num: 'b)', text: 'Calculer le nombre $N$ d’électrons qui traverse une section droite du conducteur pendant la même durée.', bareme: '0,75 pt' }
          ]
        },
        {
          num: '5)',
          text: 'Calculer le travail du poids d’un objet de masse $m = 500\\text{ g}$ qui tombe d’une hauteur $h = 150\\text{ cm}$.',
          bareme: '1 pt'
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
              body: '• **Myopie** : l’image d’un objet éloigné se forme **avant la rétine**.\n• **Hypermétropie** : l’image d’un objet éloigné se forme **après (derrière) la rétine**.'
            },
            {
              ref: '2)',
              bareme: '0,5 pt',
              body: '$C = \\frac{1}{f}$ (avec $f$ en mètres et $C$ en dioptries $\\delta$).'
            },
            {
              ref: '3)',
              bareme: '1 pt',
              body: '• $f_1 = +50\\text{ mm} = +0,05\\text{ m} \\implies C_1 = \\frac{1}{+0,05} = +20\\ \\delta > 0$ : $L_1$ est une lentille **convergente**.\n• $f_2 = -2\\text{ cm} = -0,02\\text{ m} \\implies C_2 = \\frac{1}{-0,02} = -50\\ \\delta < 0$ : $L_2$ est une lentille **divergente**.'
            },
            {
              ref: '4) a)',
              bareme: '0,75 pt',
              body: '$I = 400\\text{ mA} = 0,4\\text{ A}$ et $t = 10\\text{ min} = 600\\text{ s}$, donc $q = I \\times t = 0,4 \\times 600 = 240\\text{ C}$.'
            },
            {
              ref: '4) b)',
              bareme: '0,75 pt',
              body: '$N = \\frac{q}{e} = \\frac{240}{1,6 \\times 10^{-19}} = 1,5 \\times 10^{21}\\text{ électrons}$.'
            },
            {
              ref: '5)',
              bareme: '1 pt',
              body: '$m = 500\\text{ g} = 0,5\\text{ kg}$ et $h = 150\\text{ cm} = 1,5\\text{ m}$.\n$W(\\overrightarrow{P}) = m \\times g \\times h = 0,5 \\times 10 \\times 1,5 = 7,5\\text{ J}$.'
            }
          ]
        }
      ],
      finalResult: '$C_1 = +20\\ \\delta$ (convergente), $C_2 = -50\\ \\delta$ (divergente) ; $q = 240\\text{ C}$ ; $N = 1,5 \\times 10^{21}$ ; $W(\\overrightarrow{P}) = 7,5\\text{ J}$.'
    },
    {
      id: 'bfem-officiel-pc-2021-ex4',
      title: 'Exercice 4 : Loi d’Ohm, puissance électrique et effet Joule',
      points: 5,
      pointsLabel: '5 points',
      questions: [
        {
          num: '1)',
          text: 'Énoncer la loi d’Ohm et donner son expression.',
          bareme: '1 pt'
        },
        {
          num: '2)',
          text: 'Sur la notice d’un conducteur ohmique, on peut lire : $12\\text{ V}$ et $300\\text{ mA}$.',
          subs: [
            { num: 'a)', text: 'Donner la signification de ces valeurs. Quels sont les appareils de mesure qui permettent de les obtenir et comment sont-ils montés dans un circuit électrique ?', bareme: '1,5 pt' },
            { num: 'b)', text: 'Calculer la valeur de la puissance électrique $P$.', bareme: '1 pt' }
          ]
        },
        {
          num: '3)',
          text: 'La quantité de chaleur dégagée par effet Joule par ce conducteur est $E = 36\\text{ kJ}$. Calculer le temps $t$ (en heures) pendant lequel le conducteur est parcouru par le courant électrique.',
          bareme: '1,5 pt'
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
              body: 'La tension $U$ aux bornes d’un conducteur ohmique est proportionnelle à l’intensité $I$ du courant qui le traverse : **$U = R \\times I$**.'
            },
            {
              ref: '2) a)',
              bareme: '1,5 pt',
              body: '• $12\\text{ V}$ est la **tension nominale** ($U$), mesurée par un **voltmètre** branché en **dérivation (parallèle)** aux bornes du dipôle.\n• $300\\text{ mA}$ est l’**intensité nominale** ($I$), mesurée par un **ampèremètre** branché en **série** dans le circuit.'
            },
            {
              ref: '2) b)',
              bareme: '1 pt',
              body: '$I = 300\\text{ mA} = 0,3\\text{ A}$, donc $P = U \\times I = 12 \\times 0,3 = 3,6\\text{ W}$.'
            },
            {
              ref: '3)',
              bareme: '1,5 pt',
              body: '$E = 36\\text{ kJ} = 36\\,000\\text{ J}$. Comme $E = P \\times t$, on a :\n$t = \\frac{E}{P} = \\frac{36\\,000}{3,6} = 10\\,000\\text{ s} = 2\\text{ h } 46\\text{ min } 40\\text{ s}$ (soit $\\approx 2,78\\text{ h}$).'
            }
          ]
        }
      ],
      finalResult: '$P = 3,6\\text{ W}$ ; $t = 10\\,000\\text{ s} = 2\\text{ h } 46\\text{ min } 40\\text{ s}$ ($\\approx 2,78\\text{ h}$).'
    }
  ]
};
