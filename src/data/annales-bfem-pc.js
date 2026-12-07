/**
 * Sujets types complets BFEM Physique-Chimie (2020 à 2024) — Calculs et corrigés vérifiés.
 */

export const ANNALES_BFEM_PC_ARCHIVE = [
  {
    id: 'bfem-pc-2024-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Collège · 3ème',
    year: 2024,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Physique-Chimie (2024)',
    durationMinutes: 90,
    durationLabel: '1 h 30',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : lentille convergente, travail et puissance, puissance et énergie électrique Senelec, et combustion du méthane.',
    exercises: [
      {
        id: 'bfem-pc-2024-ex1',
        title: 'Exercice 1 : Optique — Lentille convergente',
        points: 5,
        statement:
          'Une lentille convergente a une distance focale \\(f = 25\\text{ cm}\\).\n1) Calculer sa vergence C en dioptries. (2 pts)\n2) On place un objet lumineux à 40 cm devant la lentille. Préciser la nature de l’image obtenue. (3 pts)',
        solution:
          '1) On convertit \\(f = 25\\text{ cm} = 0,25\\text{ m}\\) :\n\\[C = \\frac{1}{f} = \\frac{1}{0,25} = 4\\ \\delta\\]\n2) Comme \\(OA = 40\\text{ cm} > f = 25\\text{ cm}\\), l’image obtenue est réelle et renversée sur un écran.'
      },
      {
        id: 'bfem-pc-2024-ex2',
        title: 'Exercice 2 : Mécanique — Travail et puissance',
        points: 5,
        statement:
          'Un élève monte une charge de masse m = 45 kg au sommet d’un escalier de hauteur h = 8 m en t = 15 s (\\(g = 10\\text{ N/kg}\\)).\n1) Calculer le poids P de la charge. (1,5 pt)\n2) Calculer le travail mécanique fourni W. (1,5 pt)\n3) En déduire la puissance moyenne développée. (2 pts)',
        solution:
          '1) \\[P = m \\times g = 45 \\times 10 = 450\\text{ N}\\]\n2) \\[W = P \\times h = 450 \\times 8 = 3\\,600\\text{ J}\\]\n3) \\[\\mathcal{P} = \\frac{W}{t} = \\frac{3\\,600}{15} = 240\\text{ W}\\]'
      },
      {
        id: 'bfem-pc-2024-ex3',
        title: 'Exercice 3 : Électricité — Énergie et loi d’Ohm',
        points: 5,
        statement:
          'Un fer à repasser purement thermique fonctionne sous U = 220 V et est traversé par un courant I = 5 A.\n1) Calculer sa puissance électrique P. (1,5 pt)\n2) Calculer sa résistance R. (1,5 pt)\n3) Calculer l’énergie E consommée en kWh pendant 2 heures. (2 pts)',
        solution:
          '1) \\[\\mathcal{P} = U \\times I = 220 \\times 5 = 1\\,100\\text{ W} = 1,1\\text{ kW}\\]\n2) \\[R = \\frac{U}{I} = \\frac{220}{5} = 44\\ \\Omega\\]\n3) \\[E = \\mathcal{P} \\times t = 1,1 \\times 2 = 2,2\\text{ kWh}\\]'
      },
      {
        id: 'bfem-pc-2024-ex4',
        title: 'Exercice 4 : Chimie — Combustion complète du méthane',
        points: 5,
        statement:
          'On réalise la combustion complète de 0,5 mol de méthane (\\(CH_4\\)) dans le dioxygène (\\(V_m = 24\\text{ L/mol}\\), \\(M(CO_2) = 44\\text{ g/mol}\\)).\n1) Écrire l’équation-bilan équilibrée. (2 pts)\n2) Calculer le volume de dioxygène nécessaire et la masse de dioxyde de carbone formé. (3 pts)',
        solution:
          '1) \\[CH_4 + 2O_2 \\to CO_2 + 2H_2O\\]\n2) Il faut \\(n(O_2) = 2 \\times 0,5 = 1\\text{ mol}\\), soit :\n\\[V(O_2) = 1 \\times 24 = 24\\text{ L}\\]\nIl se forme \\(n(CO_2) = 0,5\\text{ mol}\\), soit :\n\\[m(CO_2) = 0,5 \\times 44 = 22\\text{ g}\\]'
      }
    ]
  },
  {
    id: 'bfem-pc-2023-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Collège · 3ème',
    year: 2023,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Physique-Chimie (2023)',
    durationMinutes: 90,
    durationLabel: '1 h 30',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : vergence et dispersion de la lumière, résistors en série, rendement énergétique et action de l’acide sur le fer.',
    exercises: [
      {
        id: 'bfem-pc-2023-ex1',
        title: 'Exercice 1 : Optique — Vergence et lumière blanche',
        points: 5,
        statement:
          '1) Une lentille a une vergence \\(C = 10\\ \\delta\\). Calculer sa distance focale f en cm. (2,5 pts)\n2) Quel phénomène observe-t-on lorsqu’un faisceau de lumière blanche traverse un prisme en verre ? (2,5 pts)',
        solution:
          '1) \\[f = \\frac{1}{C} = \\frac{1}{10} = 0,10\\text{ m} = 10\\text{ cm}\\]\n2) On observe la dispersion de la lumière blanche : un spectre continu de 7 couleurs principales (rouge à violet), car l’indice du verre dépend de la couleur.'
      },
      {
        id: 'bfem-pc-2023-ex2',
        title: 'Exercice 2 : Électricité — Résistors en série',
        points: 5,
        statement:
          'Deux résistors \\(R_1 = 15\\ \\Omega\\) et \\(R_2 = 25\\ \\Omega\\) sont branchés en série sous une tension totale U = 8 V.\n1) Calculer \\(R_{eq}\\). (1,5 pt)\n2) Calculer l’intensité I du courant. (1,5 pt)\n3) Calculer les tensions \\(U_1\\) et \\(U_2\\). (2 pts)',
        solution:
          '1) En série : \\[R_{eq} = R_1 + R_2 = 15 + 25 = 40\\ \\Omega\\]\n2) \\[I = \\frac{U}{R_{eq}} = \\frac{8}{40} = 0,2\\text{ A} = 200\\text{ mA}\\]\n3) \\[U_1 = 15 \\times 0,2 = 3\\text{ V} \\qquad U_2 = 25 \\times 0,2 = 5\\text{ V}\\]'
      },
      {
        id: 'bfem-pc-2023-ex3',
        title: 'Exercice 3 : Énergie et rendement',
        points: 5,
        statement:
          'Une motopompe reçoit une puissance électrique de 1 250 W et fournit une puissance mécanique utile de 1 000 W pour irriguer un champ aux Niayes.\n1) Calculer le rendement \\(\\eta\\) de la motopompe. (3 pts)\n2) Quelle est la puissance perdue sous forme de chaleur et de frottements ? (2 pts)',
        solution:
          '1) \\[\\eta = \\frac{\\mathcal{P}_{utile}}{\\mathcal{P}_{recue}} = \\frac{1\\,000}{1\\,250} = 0,80 = 80\\ \\%\\]\n2) \\[\\mathcal{P}_{perdue} = 1\\,250 - 1\\,000 = 250\\text{ W}\\]'
      },
      {
        id: 'bfem-pc-2023-ex4',
        title: 'Exercice 4 : Chimie — Action de l’acide chlorhydrique sur le fer',
        points: 5,
        statement:
          'On verse de l’acide chlorhydrique sur de la poudre de fer dans un tube à essai.\n1) Décrire les observations et indiquer comment identifier le gaz dégagé. (2,5 pts)\n2) Écrire l’équation-bilan de la réaction. (2,5 pts)',
        solution:
          '1) On observe une effervescence (dégagement gazeux) et la solution devient vert pâle (ions \\(Fe^{2+}\\)). À l’approche d’une flamme, le gaz produit une légère détonation : c’est du dihydrogène (\\(H_2\\)).\n2) \\[Fe + 2HCl \\to FeCl_2 + H_2\\]'
      }
    ]
  },
  {
    id: 'bfem-pc-2022-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Collège · 3ème',
    year: 2022,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Physique-Chimie (2022)',
    durationMinutes: 90,
    durationLabel: '1 h 30',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : lentille divergente, travail et vitesse, énergie électrique et concentration d’une solution de soude.',
    exercises: [
      {
        id: 'bfem-pc-2022-ex1',
        title: 'Exercice 1 : Optique — Lentille divergente',
        points: 5,
        statement:
          'Une lentille de lunettes a une vergence \\(C = -4\\ \\delta\\).\n1) S’agit-il d’une lentille convergente ou divergente ? Quel défaut de l’œil corrige-t-elle ? (2,5 pts)\n2) Calculer sa distance focale algébrique \\(f\\). (2,5 pts)',
        solution:
          '1) Comme \\(C < 0\\), il s’agit d’une lentille divergente, utilisée pour corriger la myopie.\n2) \\[f = \\frac{1}{C} = \\frac{1}{-4} = -0,25\\text{ m} = -25\\text{ cm}\\]'
      },
      {
        id: 'bfem-pc-2022-ex2',
        title: 'Exercice 2 : Mécanique — Travail, puissance et vitesse',
        points: 5,
        statement:
          'Une force motrice constante F = 300 N tire un chariot sur une route horizontale de longueur d = 50 m pendant t = 25 s.\n1) Calculer le travail W de cette force. (2 pts)\n2) Calculer la puissance P et la vitesse moyenne v. (3 pts)',
        solution:
          '1) \\[W = F \\times d = 300 \\times 50 = 15\\,000\\text{ J} = 15\\text{ kJ}\\]\n2) \\[\\mathcal{P} = \\frac{15\\,000}{25} = 600\\text{ W} \\qquad v = \\frac{50}{25} = 2\\text{ m/s}\\]'
      },
      {
        id: 'bfem-pc-2022-ex3',
        title: 'Exercice 3 : Électricité',
        points: 5,
        statement:
          'Un appareil de puissance 440 W fonctionne sous 220 V pendant 30 minutes (1 800 s).\n1) Calculer l’intensité I du courant. (2 pts)\n2) Calculer l’énergie consommée en joules puis en kWh. (3 pts)',
        solution:
          '1) \\[I = \\frac{\\mathcal{P}}{U} = \\frac{440}{220} = 2\\text{ A}\\]\n2) \\[E = 440 \\times 1\\,800 = 792\\,000\\text{ J} \\qquad E = 0,44\\text{ kW} \\times 0,5\\text{ h} = 0,22\\text{ kWh}\\]'
      },
      {
        id: 'bfem-pc-2022-ex4',
        title: 'Exercice 4 : Chimie — Solution de soude',
        points: 5,
        statement:
          'On dissout m = 8 g d’hydroxyde de sodium (NaOH, M = 40 g/mol) dans de l’eau pour obtenir V = 0,4 L de solution.\nCalculer la quantité de matière n, la concentration molaire C et la concentration massique \\(C_m\\).',
        solution:
          '\\[n = \\frac{8}{40} = 0,2\\text{ mol} \\qquad C = \\frac{0,2}{0,4} = 0,5\\text{ mol/L} \\qquad C_m = \\frac{8}{0,4} = 20\\text{ g/L}\\]'
      }
    ]
  },
  {
    id: 'bfem-pc-2021-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Collège · 3ème',
    year: 2021,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Physique-Chimie (2021)',
    durationMinutes: 90,
    durationLabel: '1 h 30',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : optique, travail du poids en montée/descente, loi des nœuds en dérivation et combustion du butane.',
    exercises: [
      {
        id: 'bfem-pc-2021-ex1',
        title: 'Exercice 1 : Optique',
        points: 5,
        statement:
          'Une lentille convergente a pour distance focale f = 12,5 cm.\n1) Calculer sa vergence C. (2,5 pts)\n2) Où doit-on placer un objet pour obtenir une image nette sur un écran ? (2,5 pts)',
        solution:
          '1) \\[C = \\frac{1}{0,125} = 8\\ \\delta\\]\n2) Il faut placer l’objet à une distance supérieure à la distance focale (\\(OA > 12,5\\text{ cm}\\)).'
      },
      {
        id: 'bfem-pc-2021-ex2',
        title: 'Exercice 2 : Travail du poids',
        points: 5,
        statement:
          'Un colis de masse m = 80 kg est monté à une hauteur h = 4 m puis redescendu au point de départ (\\(g = 10\\text{ N/kg}\\)).\n1) Calculer le travail du poids lors de la montée. (2,5 pts)\n2) Calculer le travail du poids lors de la descente et sur l’aller-retour. (2,5 pts)',
        solution:
          '1) À la montée, le travail du poids est résistant :\n\\[W_{montee}(P) = -m \\times g \\times h = -80 \\times 10 \\times 4 = -3\\,200\\text{ J}\\]\n2) À la descente, il est moteur : \\(W_{descente}(P) = +3\\,200\\text{ J}\\). Sur l’aller-retour complet, \\(W_{total} = -3\\,200 + 3\\,200 = 0\\text{ J}\\).'
      },
      {
        id: 'bfem-pc-2021-ex3',
        title: 'Exercice 3 : Électricité — Dérivation et loi des nœuds',
        points: 5,
        statement:
          'On branche en dérivation \\(R_1 = 60\\ \\Omega\\) et \\(R_2 = 30\\ \\Omega\\) sous U = 6 V.\n1) Calculer \\(R_{eq}\\). (2 pts)\n2) Calculer les intensités \\(I_1\\), \\(I_2\\) et l’intensité principale I. (3 pts)',
        solution:
          '1) \\[R_{eq} = \\frac{60 \\times 30}{60 + 30} = \\frac{1\\,800}{90} = 20\\ \\Omega\\]\n2) \\[I_1 = \\frac{6}{60} = 0,1\\text{ A} \\qquad I_2 = \\frac{6}{30} = 0,2\\text{ A} \\qquad I = I_1 + I_2 = 0,3\\text{ A}\\]'
      },
      {
        id: 'bfem-pc-2021-ex4',
        title: 'Exercice 4 : Chimie — Combustion du gaz butane',
        points: 5,
        statement:
          'On brûle complètement 0,2 mol de gaz butane (\\(C_4H_{10}\\)).\n1) Écrire l’équation-bilan équilibrée de la combustion complète. (2,5 pts)\n2) Calculer la quantité de dioxygène consommée et celle de \\(CO_2\\) formée. (2,5 pts)',
        solution:
          '1) \\[2C_4H_{10} + 13O_2 \\to 8CO_2 + 10H_2O\\]\n2) D’après les coefficients stœchiométriques (pour 2 mol de butane, 13 mol de \\(O_2\\) et 8 mol de \\(CO_2\\)) :\n\\[n(O_2) = 0,2 \\times \\frac{13}{2} = 1,3\\text{ mol} \\qquad n(CO_2) = 0,2 \\times \\frac{8}{2} = 0,8\\text{ mol}\\]'
      }
    ]
  },
  {
    id: 'bfem-pc-2020-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Collège · 3ème',
    year: 2020,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Physique-Chimie (2020)',
    durationMinutes: 90,
    durationLabel: '1 h 30',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : lentille convergente, travail et puissance d’une poulie, effet Joule et dilution d’une solution aqueuse.',
    exercises: [
      {
        id: 'bfem-pc-2020-ex1',
        title: 'Exercice 1 : Optique — Distance focale',
        points: 5,
        statement:
          'Une lentille convergente porte l’indication \\(C = +5\\ \\delta\\).\n1) Calculer sa distance focale f en mètres puis en centimètres. (2,5 pts)\n2) À quoi sert le foyer image F’ d’une lentille convergente ? (2,5 pts)',
        solution:
          '1) \\[f = \\frac{1}{C} = \\frac{1}{5} = 0,20\\text{ m} = 20\\text{ cm}\\]\n2) Tout rayon incident parallèle à l’axe optique émerge de la lentille en passant par le foyer image F’.'
      },
      {
        id: 'bfem-pc-2020-ex2',
        title: 'Exercice 2 : Mécanique — Poulie de puits',
        points: 5,
        statement:
          'Une poulie soulève un seau d’eau de masse m = 25 kg d’un puits de profondeur h = 10 m en t = 20 s (\\(g = 10\\text{ N/kg}\\)).\n1) Calculer le poids P du seau plein. (1,5 pt)\n2) Calculer le travail moteur minimal W et la puissance P_m développée. (3,5 pts)',
        solution:
          '1) \\[P = m \\times g = 25 \\times 10 = 250\\text{ N}\\]\n2) \\[W = P \\times h = 250 \\times 10 = 2\\,500\\text{ J} \\qquad \\mathcal{P}_m = \\frac{2\\,500}{20} = 125\\text{ W}\\]'
      },
      {
        id: 'bfem-pc-2020-ex3',
        title: 'Exercice 3 : Électricité — Effet Joule',
        points: 5,
        statement:
          'Un conducteur ohmique de résistance \\(R = 50\\ \\Omega\\) est traversé par un courant d’intensité I = 0,4 A pendant t = 5 minutes (300 s).\n1) Calculer la tension U à ses bornes. (1,5 pt)\n2) Calculer la puissance thermique dissipée par effet Joule. (1,5 pt)\n3) Calculer l’énergie calorifique E dégagée en joules. (2 pts)',
        solution:
          '1) \\[U = R \\times I = 50 \\times 0,4 = 20\\text{ V}\\]\n2) \\[\\mathcal{P} = R \\times I^2 = 50 \\times (0,4)^2 = 50 \\times 0,16 = 8\\text{ W}\\]\n3) \\[E = \\mathcal{P} \\times t = 8 \\times 300 = 2\\,400\\text{ J}\\]'
      },
      {
        id: 'bfem-pc-2020-ex4',
        title: 'Exercice 4 : Chimie — Concentration massique et dilution',
        points: 5,
        statement:
          'On dissout m = 16 g de sulfate de cuivre dans de l’eau pour obtenir V = 0,2 L de solution mère \\(S_1\\).\n1) Calculer la concentration massique \\(C_{m1}\\) de \\(S_1\\). (2 pts)\n2) Quel volume \\(V_1\\) de \\(S_1\\) faut-il prélever pour préparer \\(V_2 = 500\\text{ mL}\\) de solution fille \\(S_2\\) à \\(C_{m2} = 16\\text{ g/L}\\) ? (3 pts)',
        solution:
          '1) \\[C_{m1} = \\frac{m}{V} = \\frac{16}{0,2} = 80\\text{ g/L}\\]\n2) Par conservation de la masse de soluté (\\(C_{m1} \\times V_1 = C_{m2} \\times V_2\\)) :\n\\[V_1 = \\frac{C_{m2} \\times V_2}{C_{m1}} = \\frac{16 \\times 500}{80} = 100\\text{ mL}\\]'
      }
    ]
  }
];
