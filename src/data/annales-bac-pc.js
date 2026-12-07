/**
 * Sujets types complets Baccalauréat S2 Physique-Chimie (2020 à 2025) — Calculs et corrigés vérifiés.
 */

export const ANNALES_BAC_PC_ARCHIVE = [
  {
    id: 'bac-s2-pc-2025-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Terminale S2',
    year: 2025,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Physique-Chimie (2025)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : dosage acide fort/base forte, estérification, chute libre et constante de temps d’un dipôle RC.',
    exercises: [
      {
        id: 'bac-pc-2025-ex1',
        title: 'Exercice 1 : Chimie — Dosage d’un acide fort',
        points: 5,
        statement:
          'On dispose d’une solution d’acide chlorhydrique (HCl) de concentration \\(C_a = 10^{-2}\\text{ mol/L}\\).\n1) Calculer son pH. (2 pts)\n2) On dose \\(V_a = 20\\text{ mL}\\) de cette solution par une solution de soude (NaOH) de concentration \\(C_b = 2 \\times 10^{-2}\\text{ mol/L}\\). Calculer le volume \\(V_{bE}\\) versé à l’équivalence. (3 pts)',
        solution:
          '1) HCl est un acide fort totalement dissocié dans l’eau :\n\\[pH = -\\log(C_a) = -\\log(10^{-2}) = 2\\]\n2) À l’équivalence acido-basique, \\(C_a V_a = C_b V_{bE}\\) :\n\\[V_{bE} = \\frac{C_a \\times V_a}{C_b} = \\frac{10^{-2} \\times 20}{2 \\times 10^{-2}} = 10\\text{ mL}\\]'
      },
      {
        id: 'bac-pc-2025-ex2',
        title: 'Exercice 2 : Chimie organique — Estérification',
        points: 5,
        statement:
          'On chauffe à reflux un mélange équimolaire de 0,5 mol d’acide éthanoïque et de 0,5 mol d’éthanol en présence de quelques gouttes d’acide sulfurique.\n1) Écrire l’équation-bilan de la réaction et nommer l’ester formé. (2,5 pts)\n2) Sachant que le rendement à l’équilibre est de 67 %, calculer la quantité de matière d’ester obtenue. (2,5 pts)',
        solution:
          '1) \\[CH_3COOH + C_2H_5OH \\rightleftharpoons CH_3COOC_2H_5 + H_2O\\]\nL’ester formé est l’éthanoate d’éthyle.\n2) Pour un mélange équimolaire de 0,5 mol :\n\\[n_{ester} = 0,5 \\times \\frac{67}{100} = 0,335\\text{ mol}\\]'
      },
      {
        id: 'bac-pc-2025-ex3',
        title: 'Exercice 3 : Mécanique — Chute libre',
        points: 5,
        statement:
          'On lâche sans vitesse initiale une bille d’une hauteur h = 20 m (frottements négligés, \\(g = 10\\text{ m/s}^2\\)).\n1) Calculer la durée de chute t. (2,5 pts)\n2) Calculer la vitesse v de la bille lorsqu’elle touche le sol. (2,5 pts)',
        solution:
          '1) Mouvement rectiligne uniformément accéléré avec \\(z(t) = \\frac{1}{2}gt^2 = h\\) :\n\\[t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\times 20}{10}} = \\sqrt{4} = 2\\text{ s}\\]\n2) \\[v = g \\times t = 10 \\times 2 = 20\\text{ m/s}\\]'
      },
      {
        id: 'bac-pc-2025-ex4',
        title: 'Exercice 4 : Électricité — Dipôle RC',
        points: 5,
        statement:
          'Un condensateur de capacité \\(C = 20\\ \\mu\\text{F}\\) est chargé à travers un résistor de résistance \\(R = 1\\,000\\ \\Omega\\) sous une tension E = 12 V.\n1) Calculer la constante de temps \\(\\tau\\) du circuit. (2,5 pts)\n2) Calculer l’énergie maximale emmagasinée par le condensateur. (2,5 pts)',
        solution:
          '1) On convertit \\(C = 20 \\times 10^{-6}\\text{ F}\\) :\n\\[\\tau = R \\times C = 1\\,000 \\times 20 \\times 10^{-6} = 0,02\\text{ s} = 20\\text{ ms}\\]\n2) \\[E_{max} = \\frac{1}{2}CE^2 = \\frac{1}{2} \\times 20 \\times 10^{-6} \\times 12^2 = 1,44 \\times 10^{-3}\\text{ J} = 1,44\\text{ mJ}\\]'
      }
    ]
  },
  {
    id: 'bac-s2-pc-2024-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Terminale S2',
    year: 2024,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Physique-Chimie (2024)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : cinétique chimique, acide faible, oscillateur mécanique et radioactivité.',
    exercises: [
      {
        id: 'bac-pc-2024-ex1',
        title: 'Exercice 1 : Cinétique chimique',
        points: 5,
        statement:
          'Lors d’une réaction lente dans un volume V = 0,1 L, il se forme \\(2 \\times 10^{-3}\\text{ mol}\\) de diiode (\\(I_2\\)) pendant les 40 premières secondes.\nCalculer la concentration \\([I_2]\\) à t = 40 s puis la vitesse moyenne volumique de formation entre 0 et 40 s.',
        solution:
          '\\[\\left[I_2\\right] = \\frac{n}{V} = \\frac{2 \\times 10^{-3}}{0,1} = 2 \\times 10^{-2}\\text{ mol/L}\\]\n\\[v_m = \\frac{\\left[I_2\\right]}{\\Delta t} = \\frac{2 \\times 10^{-2}}{40} = 5 \\times 10^{-4}\\text{ mol/(L}\\cdot\\text{s)}\\]'
      },
      {
        id: 'bac-pc-2024-ex2',
        title: 'Exercice 2 : Acide faible',
        points: 5,
        statement:
          'Une solution d’acide éthanoïque de concentration \\(C = 10^{-2}\\text{ mol/L}\\) a un pH = 3,4.\nMontrer que l’acide éthanoïque est un acide faible.',
        solution:
          'La concentration en ions oxonium vaut :\n\\[\\left[H_3O^+\\right] = 10^{-pH} = 10^{-3,4} \\approx 4 \\times 10^{-4}\\text{ mol/L}\\]\nComme \\(\\left[H_3O^+\\right] < C = 10^{-2}\\text{ mol/L}\\) (ou \\(pH = 3,4 > -\\log C = 2\\)), la dissociation est partielle : c’est un acide faible.'
      },
      {
        id: 'bac-pc-2024-ex3',
        title: 'Exercice 3 : Oscillateur mécanique horizontal',
        points: 5,
        statement:
          'Un solide de masse m = 0,4 kg est accroché à un ressort de raideur k = 40 N/m sans frottement.\nCalculer la pulsation propre \\(\\omega_0\\) et la période propre \\(T_0\\).',
        solution:
          '\\[\\omega_0 = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{40}{0,4}} = \\sqrt{100} = 10\\text{ rad/s}\\]\n\\[T_0 = \\frac{2\\pi}{\\omega_0} = \\frac{2\\pi}{10} = 0,2\\pi \\approx 0,628\\text{ s}\\]'
      },
      {
        id: 'bac-pc-2024-ex4',
        title: 'Exercice 4 : Radioactivité',
        points: 5,
        statement:
          'Un échantillon d’iode 131 de période radioactive T = 8 jours contient initialement \\(N_0 = 8 \\times 10^{12}\\) noyaux.\nCombien reste-t-il de noyaux non désintégrés après 24 jours ?',
        solution:
          'La durée t = 24 jours correspond à \\(n = \\frac{24}{8} = 3\\) périodes :\n\\[N = \\frac{N_0}{2^3} = \\frac{8 \\times 10^{12}}{8} = 10^{12}\\text{ noyaux}\\]'
      }
    ]
  },
  {
    id: 'bac-s2-pc-2023-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Terminale S2',
    year: 2023,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Physique-Chimie (2023)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : saponification, solution tampon, force de Lorentz et dipôle RL.',
    exercises: [
      {
        id: 'bac-pc-2023-ex1',
        title: 'Exercice 1 : Chimie — Saponification',
        points: 5,
        statement:
          'On fait réagir à chaud 0,1 mol d’un ester avec un excès de soude. On obtient un savon de masse molaire M = 306 g/mol.\n1) Citer deux caractéristiques de la réaction de saponification. (2 pts)\n2) Calculer la masse maximale de savon obtenue. (3 pts)',
        solution:
          '1) La saponification est une réaction totale et lente (accélérée par chauffage).\n2) Comme la réaction est totale, \\(n_{savon} = 0,1\\text{ mol}\\) :\n\\[m = n \\times M = 0,1 \\times 306 = 30,6\\text{ g}\\]'
      },
      {
        id: 'bac-pc-2023-ex2',
        title: 'Exercice 2 : Solution tampon',
        points: 5,
        statement:
          'On mélange 50 mL d’acide éthanoïque à 0,1 mol/L et 50 mL d’éthanoate de sodium à 0,1 mol/L (\\(pK_a = 4,8\\)).\nCalculer le pH du mélange et préciser sa propriété principale.',
        solution:
          'Les quantités de matière d’acide et de base conjuguée sont égales :\n\\[pH = pK_a + \\log\\left(\\frac{\\left[CH_3COO^-\\right]}{\\left[CH_3COOH\\right]}\\right) = 4,8 + \\log(1) = 4,8\\]\nC’est une solution tampon : son pH varie très peu lors d’une dilution modérée ou d’un ajout modéré d’acide ou de base.'
      },
      {
        id: 'bac-pc-2023-ex3',
        title: 'Exercice 3 : Force de Lorentz',
        points: 5,
        statement:
          'Un proton (\\(q = 1,6 \\times 10^{-19}\\text{ C}\\)) pénètre avec une vitesse \\(v = 10^6\\text{ m/s}\\) perpendiculairement à un champ magnétique uniforme B = 0,5 T.\nCalculer la valeur de la force magnétique F subie par le proton.',
        solution:
          'Comme \\(\\vec{v} \\perp \\vec{B}\\), \\(\\sin(90^\\circ) = 1\\) :\n\\[F = q \\times v \\times B = 1,6 \\times 10^{-19} \\times 10^6 \\times 0,5 = 8 \\times 10^{-14}\\text{ N}\\]'
      },
      {
        id: 'bac-pc-2023-ex4',
        title: 'Exercice 4 : Dipôle RL',
        points: 5,
        statement:
          'Une bobine idéale d’inductance L = 0,2 H est branchée en série avec un résistor \\(R = 20\\ \\Omega\\) sous une tension constante E = 10 V.\nCalculer la constante de temps \\(\\tau\\) et l’intensité permanente \\(I_0\\).',
        solution:
          '\\[\\tau = \\frac{L}{R} = \\frac{0,2}{20} = 0,01\\text{ s} = 10\\text{ ms} \\qquad I_0 = \\frac{E}{R} = \\frac{10}{20} = 0,5\\text{ A}\\]'
      }
    ]
  },
  {
    id: 'bac-s2-pc-2022-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Terminale S2',
    year: 2022,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Physique-Chimie (2022)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : oxydation des alcools, base forte, plan incliné et effet photoélectrique.',
    exercises: [
      {
        id: 'bac-pc-2022-ex1',
        title: 'Exercice 1 : Chimie — Oxydation ménagée des alcools',
        points: 5,
        statement:
          'On réalise l’oxydation ménagée du propan-1-ol puis celle du propan-2-ol par un excès d’ions dichromate en milieu acide.\nNommer les produits organiques obtenus dans chaque cas.',
        solution:
          '1) Le propan-1-ol (alcool primaire) donne du propanal (si oxydant en défaut) puis de l’acide propanoïque (oxydant en excès).\n2) Le propan-2-ol (alcool secondaire) donne de la propanone (cétone).'
      },
      {
        id: 'bac-pc-2022-ex2',
        title: 'Exercice 2 : Base forte',
        points: 5,
        statement:
          'Calculer le pH d’une solution d’hydroxyde de sodium (NaOH) de concentration \\(C_b = 10^{-3}\\text{ mol/L}\\) à 25 °C (\\(K_e = 10^{-14}\\)).',
        solution:
          'NaOH est une base forte : \\(\\left[OH^-\\right] = C_b = 10^{-3}\\text{ mol/L}\\).\n\\[pH = 14 + \\log(C_b) = 14 + \\log(10^{-3}) = 14 - 3 = 11\\]'
      },
      {
        id: 'bac-pc-2022-ex3',
        title: 'Exercice 3 : Mouvement sur un plan incliné',
        points: 5,
        statement:
          'Un mobile glisse sans frottement depuis le repos le long d’un plan incliné d’angle \\(\\alpha = 30^\\circ\\) (\\(g = 10\\text{ m/s}^2\\)).\n1) Calculer son accélération a. (2,5 pts)\n2) Calculer sa vitesse et la distance parcourue au bout de t = 4 s. (2,5 pts)',
        solution:
          '1) Par le théorème du centre d’inertie :\n\\[a = g \\sin(30^\\circ) = 10 \\times \\frac{1}{2} = 5\\text{ m/s}^2\\]\n2) \\[v = a \\times t = 5 \\times 4 = 20\\text{ m/s} \\qquad x = \\frac{1}{2}at^2 = \\frac{1}{2} \\times 5 \\times 16 = 40\\text{ m}\\]'
      },
      {
        id: 'bac-pc-2022-ex4',
        title: 'Exercice 4 : Effet photoélectrique',
        points: 5,
        statement:
          'Le travail d’extraction d’un métal vaut \\(W_0 = 2,1\\text{ eV}\\). On l’éclaire avec une radiation de fréquence \\(\\nu = 8 \\times 10^{14}\\text{ Hz}\\) (\\(h = 6,62 \\times 10^{-34}\\text{ J}\\cdot\\text{s}\\), \\(1\\text{ eV} = 1,6 \\times 10^{-19}\\text{ J}\\)).\nCalculer l’énergie du photon en eV puis l’énergie cinétique maximale des électrons émis.',
        solution:
          '\\[E_{photon} = \\frac{h\\nu}{1,6 \\times 10^{-19}} = \\frac{6,62 \\times 10^{-34} \\times 8 \\times 10^{14}}{1,6 \\times 10^{-19}} = 3,31\\text{ eV}\\]\n\\[E_{c,max} = E_{photon} - W_0 = 3,31 - 2,1 = 1,21\\text{ eV}\\]'
      }
    ]
  },
  {
    id: 'bac-s2-pc-2021-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Terminale S2',
    year: 2021,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Physique-Chimie (2021)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : chimie organique, dosage acide-base, gravitation/satellites et résonance RLC.',
    exercises: [
      {
        id: 'bac-pc-2021-ex1',
        title: 'Exercice 1 : Quantité de matière d’acide carboxylique',
        points: 5,
        statement:
          'Calculer la quantité de matière contenue dans m = 12 g d’acide éthanoïque (\\(CH_3COOH\\), M = 60 g/mol).',
        solution:
          '\\[n = \\frac{m}{M} = \\frac{12}{60} = 0,2\\text{ mol}\\]'
      },
      {
        id: 'bac-pc-2021-ex2',
        title: 'Exercice 2 : Dosage acide fort — base forte',
        points: 5,
        statement:
          'On dose \\(V_a = 25\\text{ mL}\\) d’acide chlorhydrique de concentration inconnue \\(C_a\\) par de la soude à \\(C_b = 0,1\\text{ mol/L}\\). L’équivalence est atteinte pour \\(V_{bE} = 15\\text{ mL}\\). Calculer \\(C_a\\).',
        solution:
          'À l’équivalence : \\(C_a V_a = C_b V_{bE}\\), donc :\n\\[C_a = \\frac{C_b \\times V_{bE}}{V_a} = \\frac{0,1 \\times 15}{25} = 0,06\\text{ mol/L}\\]'
      },
      {
        id: 'bac-pc-2021-ex3',
        title: 'Exercice 3 : Satellite en orbite circulaire',
        points: 5,
        statement:
          'Un satellite décrit une orbite circulaire à l’altitude h autour de la Terre (masse \\(M_T\\), rayon \\(R_T\\)).\nMontrer que son mouvement est uniforme et exprimer sa vitesse v en fonction de G, \\(M_T\\), \\(R_T\\) et h.',
        solution:
          'La force de gravitation est radiale et centripète : l’accélération tangentielle est nulle, donc la vitesse v est constante (mouvement uniforme).\nEn égalant \\(a_n = \\frac{v^2}{R_T + h}\\) à \\(\\frac{GM_T}{(R_T + h)^2}\\) :\n\\[v = \\sqrt{\\frac{GM_T}{R_T + h}}\\]'
      },
      {
        id: 'bac-pc-2021-ex4',
        title: 'Exercice 4 : Résonance d’un circuit RLC série',
        points: 5,
        statement:
          'Un circuit RLC série comporte une bobine d’inductance L = 0,1 H et un condensateur de capacité \\(C = 10\\ \\mu\\text{F}\\).\nCalculer la pulsation de résonance \\(\\omega_0\\) et la fréquence de résonance \\(N_0\\).',
        solution:
          '\\[\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{0,1 \\times 10 \\times 10^{-6}}} = \\frac{1}{10^{-3}} = 1\\,000\\text{ rad/s}\\]\n\\[N_0 = \\frac{\\omega_0}{2\\pi} = \\frac{1\\,000}{2\\pi} \\approx 159\\text{ Hz}\\]'
      }
    ]
  },
  {
    id: 'bac-s2-pc-2020-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Terminale S2',
    year: 2020,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Physique-Chimie (2020)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : acides α-aminés, dilution d’acide fort, tir balistique et énergie nucléaire.',
    exercises: [
      {
        id: 'bac-pc-2020-ex1',
        title: 'Exercice 1 : Chimie — Acide α-aminé',
        points: 5,
        statement:
          'On considère la glycine de formule \\(H_2N - CH_2 - COOH\\).\nÉcrire la formule de l’espèce majoritaire en solution aqueuse neutre (zwitterion / amphion) et justifier son caractère amphotère.',
        solution:
          'En solution aqueuse neutre, le groupe carboxyle cède un proton au groupe amine pour former l’amphion :\n\\[H_3N^+ - CH_2 - COO^-\\]\nIl est amphotère car il peut capter un proton en milieu acide et en céder un en milieu basique.'
      },
      {
        id: 'bac-pc-2020-ex2',
        title: 'Exercice 2 : Dilution d’une solution d’acide fort',
        points: 5,
        statement:
          'On dilue 10 fois une solution d’acide chlorhydrique dont le pH initial est égal à 2.\nCalculer la nouvelle concentration puis le nouveau pH de la solution diluée.',
        solution:
          'Initialement, \\(C_1 = 10^{-2}\\text{ mol/L}\\). Après dilution au dixième :\n\\[C_2 = \\frac{C_1}{10} = 10^{-3}\\text{ mol/L} \\Rightarrow pH_2 = -\\log(10^{-3}) = 3\\]'
      },
      {
        id: 'bac-pc-2020-ex3',
        title: 'Exercice 3 : Tir dans le champ de pesanteur',
        points: 5,
        statement:
          'Un projectile est lancé depuis le sol avec une vitesse initiale \\(v_0 = 20\\text{ m/s}\\) faisant un angle \\(\\alpha = 45^\\circ\\) avec l’horizontale (\\(g = 10\\text{ m/s}^2\\)).\nCalculer la portée horizontale du tir.',
        solution:
          'La portée d’un tir depuis le sol vaut :\n\\[x_P = \\frac{v_0^2 \\sin(2\\alpha)}{g} = \\frac{20^2 \\times \\sin(90^\\circ)}{10} = \\frac{400 \\times 1}{10} = 40\\text{ m}\\]'
      },
      {
        id: 'bac-pc-2020-ex4',
        title: 'Exercice 4 : Énergie nucléaire',
        points: 5,
        statement:
          'Une réaction nucléaire s’accompagne d’une perte de masse \\(\\Delta m = 0,02\\text{ u}\\) (on donne \\(1\\text{ u} = 931,5\\text{ MeV}/c^2\\)).\nCalculer l’énergie libérée en MeV.',
        solution:
          '\\[E_{lib} = \\Delta m \\times c^2 = 0,02 \\times 931,5 = 18,63\\text{ MeV}\\]'
      }
    ]
  }
];
