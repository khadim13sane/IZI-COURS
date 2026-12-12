/**
 * Banque de sujets types d'annales BFEM & Baccalauréat (Sénégal) pour Daraji.
 * Sujets originaux datés et vérifiés (calculs, signes et barèmes sur 20 points).
 */

import { MODULAR_ANNALES, normalizeAnnalePaper } from './annales/index.js';
import { ANNALES_BFEM_ARCHIVE } from './annales-bfem.js';
import { ANNALES_BFEM_PC_ARCHIVE } from './annales-bfem-pc.js';
import { ANNALES_BFEM_FR_ARCHIVE } from './annales-bfem-fr.js';
import { ANNALES_BAC_ARCHIVE } from './annales-bac.js';
import { ANNALES_BAC_PC_ARCHIVE } from './annales-bac-pc.js';

const ANNALES_2025 = [
  {
    id: 'bfem-maths-2025-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Collège · 3ème',
    year: 2025,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Mathématiques (2025)',
    durationMinutes: 120,
    durationLabel: '2 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : calculs numériques (fractions et radicaux), calcul littéral, géométrie (Thalès et trigonométrie) et problème à deux inconnues.',
    exercises: [
      {
        id: 'bfem-m-ex1',
        title: 'Exercice 1 : Calcul numérique, fractions et racines carrées',
        points: 5,
        statement:
          'On donne les trois nombres réels A, B et C suivants :\n\\[A = \\frac{3}{4} + \\frac{5}{6} \\times \\frac{2}{5} \\qquad B = 2\\sqrt{45} - 3\\sqrt{20} + \\sqrt{80} \\qquad C = \\frac{2}{\\sqrt{5} - \\sqrt{3}}\\]\n1) Calculer A et donner le résultat sous forme de fraction irréductible. (1,5 pt)\n2) Écrire B sous la forme \\(a\\sqrt{5}\\) où \\(a\\) est un entier naturel. (2 pts)\n3) Rendre rationnel le dénominateur de C. (1,5 pt)',
        solution:
          '1) On respecte la priorité de la multiplication :\n\\[A = \\frac{3}{4} + \\frac{10}{30} = \\frac{3}{4} + \\frac{1}{3} = \\frac{9}{12} + \\frac{4}{12} = \\frac{13}{12}\\]\n2) On simplifie chaque radical en extrayant les carrés parfaits :\n\\[\\sqrt{45} = 3\\sqrt{5} \\qquad \\sqrt{20} = 2\\sqrt{5} \\qquad \\sqrt{80} = 4\\sqrt{5}\\]\n\\[B = 2(3\\sqrt{5}) - 3(2\\sqrt{5}) + 4\\sqrt{5} = (6 - 6 + 4)\\sqrt{5} = 4\\sqrt{5}\\]\n3) On multiplie haut et bas par l’expression conjuguée \\(\\sqrt{5} + \\sqrt{3}\\) :\n\\[C = \\frac{2(\\sqrt{5} + \\sqrt{3})}{(\\sqrt{5} - \\sqrt{3})(\\sqrt{5} + \\sqrt{3})} = \\frac{2(\\sqrt{5} + \\sqrt{3})}{5 - 3} = \\sqrt{5} + \\sqrt{3}\\]'
      },
      {
        id: 'bfem-m-ex2',
        title: 'Exercice 2 : Calcul littéral et équation-produit',
        points: 5,
        statement:
          'On considère l’expression \\(f(x) = (2x - 3)^2 - (x + 1)^2\\).\n1) Développer, réduire et ordonner \\(f(x)\\). (1,5 pt)\n2) Factoriser \\(f(x)\\). (1,5 pt)\n3) Résoudre dans les réels l’équation \\(f(x) = 0\\). (1 pt)\n4) Calculer la valeur exacte de \\(f(\\sqrt{2})\\). (1 pt)',
        solution:
          '1) Développement à l’aide des identités remarquables :\n\\[f(x) = (4x^2 - 12x + 9) - (x^2 + 2x + 1) = 3x^2 - 14x + 8\\]\n2) Factorisation avec \\(a^2 - b^2 = (a - b)(a + b)\\) :\n\\[f(x) = [(2x - 3) - (x + 1)][(2x - 3) + (x + 1)] = (x - 4)(3x - 2)\\]\n3) Produit nul : \\(x - 4 = 0\\) ou \\(3x - 2 = 0\\), soit :\n\\[x = 4 \\qquad \\text{ou} \\qquad x = \\frac{2}{3}\\]\n4) En remplaçant \\(x\\) par \\(\\sqrt{2}\\) dans la forme développée :\n\\[f(\\sqrt{2}) = 3(\\sqrt{2})^2 - 14\\sqrt{2} + 8 = 6 - 14\\sqrt{2} + 8 = 14 - 14\\sqrt{2}\\]'
      },
      {
        id: 'bfem-m-ex3',
        title: 'Exercice 3 : Géométrie (Pythagore, Trigonométrie et Thalès)',
        points: 5,
        statement:
          'ABC est un triangle rectangle en A tel que AB = 6 cm et AC = 8 cm.\n1) Calculer la longueur BC. (1 pt)\n2) Calculer \\(\\cos(\\widehat{ABC})\\) et \\(\\sin(\\widehat{ABC})\\). (1,5 pt)\n3) Soit M le point du segment [AB] tel que AM = 4,5 cm. La parallèle à (BC) passant par M coupe [AC] en N. Calculer AN et MN. (2,5 pts)',
        solution:
          '1) D’après le théorème de Pythagore dans ABC rectangle en A :\n\\[BC^2 = AB^2 + AC^2 = 6^2 + 8^2 = 36 + 64 = 100 \\Rightarrow BC = \\sqrt{100} = 10\\text{ cm}\\]\n2) Dans le triangle rectangle ABC :\n\\[\\cos(\\widehat{ABC}) = \\frac{AB}{BC} = \\frac{6}{10} = \\frac{3}{5} = 0,6 \\qquad \\sin(\\widehat{ABC}) = \\frac{AC}{BC} = \\frac{8}{10} = \\frac{4}{5} = 0,8\\]\n3) Comme \\(M \\in [AB]\\), \\(N \\in [AC]\\) et \\((MN) // (BC)\\), le théorème de Thalès donne :\n\\[\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC} \\qquad \\text{avec} \\qquad \\frac{AM}{AB} = \\frac{4,5}{6} = \\frac{3}{4}\\]\n\\[AN = 8 \\times \\frac{3}{4} = 6\\text{ cm} \\qquad MN = 10 \\times \\frac{3}{4} = 7,5\\text{ cm}\\]'
      },
      {
        id: 'bfem-m-ex4',
        title: 'Exercice 4 : Problème (Système d’équations à deux inconnues)',
        points: 5,
        statement:
          'Dans une librairie à Saint-Louis, Awa achète 3 cahiers et 2 stylos pour 3 100 FCFA. Son camarade Moussa achète 2 cahiers et 5 stylos des mêmes modèles pour 3 900 FCFA.\n1) Traduire cette situation par un système de deux équations à deux inconnues. (2 pts)\n2) Déterminer le prix d’un cahier et le prix d’un stylo. (3 pts)',
        solution:
          '1) Soient \\(x\\) le prix d’un cahier et \\(y\\) le prix d’un stylo (en FCFA) :\n\\[3x + 2y = 3\\,100 \\qquad \\text{et} \\qquad 2x + 5y = 3\\,900\\]\n2) On multiplie la première équation par 5 et la seconde par 2 :\n\\[15x + 10y = 15\\,500 \\qquad \\text{et} \\qquad 4x + 10y = 7\\,800\\]\nPar soustraction membre à membre :\n\\[11x = 7\\,700 \\Rightarrow x = \\frac{7\\,700}{11} = 700\\text{ FCFA}\\]\nOn remplace dans la première équation :\n\\[3(700) + 2y = 3\\,100 \\Rightarrow 2y = 1\\,000 \\Rightarrow y = 500\\text{ FCFA}\\]\nUn cahier coûte 700 FCFA et un stylo coûte 500 FCFA.'
      }
    ]
  },
  {
    id: 'bfem-pc-2025-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'pc',
    subjectLabel: 'Physique-Chimie',
    series: 'Collège · 3ème',
    year: 2025,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Physique-Chimie (2025)',
    durationMinutes: 90,
    durationLabel: '1 h 30',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : lentilles minces, travail et puissance mécaniques, résistance électrique en dérivation et solutions aqueuses.',
    exercises: [
      {
        id: 'bfem-pc-ex1',
        title: 'Exercice 1 : Optique — Lentille convergente',
        points: 5,
        statement:
          'Une lentille convergente a une distance focale \\(f = 20\\text{ cm}\\).\n1) Calculer sa vergence C en dioptries (\\(\\delta\\)). (2 pts)\n2) On place un objet lumineux AB de hauteur 2 cm à 30 cm devant la lentille. L’image A’B’ est-elle réelle ou virtuelle ? Justifier. (3 pts)',
        solution:
          '1) On convertit la distance focale en mètres : \\(f = 0,20\\text{ m}\\).\n\\[C = \\frac{1}{f} = \\frac{1}{0,20} = 5\\ \\delta\\]\n2) L’objet est situé à 30 cm de la lentille, donc à une distance supérieure à la distance focale (\\(OA = 30\\text{ cm} > f = 20\\text{ cm}\\)). L’image A’B’ obtenue est donc réelle et renversée (observable sur un écran).'
      },
      {
        id: 'bfem-pc-ex2',
        title: 'Exercice 2 : Mécanique — Travail et puissance',
        points: 5,
        statement:
          'Un ouvrier de masse négligeable monte un sac de riz de masse m = 60 kg à une hauteur h = 5 m en une durée t = 12 s (on prend \\(g = 10\\text{ N/kg}\\)).\n1) Calculer le poids P du sac de riz. (1,5 pt)\n2) Calculer le travail mécanique W fourni pour monter le sac. (1,5 pt)\n3) Calculer la puissance moyenne développée. (2 pts)',
        solution:
          '1) Poids du sac :\n\\[P = m \\times g = 60 \\times 10 = 600\\text{ N}\\]\n2) Travail minimum pour vaincre le poids sur une hauteur \\(h = 5\\text{ m}\\) :\n\\[W = P \\times h = 600 \\times 5 = 3\\,000\\text{ J}\\]\n3) Puissance moyenne :\n\\[\\mathcal{P} = \\frac{W}{t} = \\frac{3\\,000}{12} = 250\\text{ W}\\]'
      },
      {
        id: 'bfem-pc-ex3',
        title: 'Exercice 3 : Électricité — Association de résistances',
        points: 5,
        statement:
          'Deux résistors de résistances \\(R_1 = 20\\ \\Omega\\) et \\(R_2 = 30\\ \\Omega\\) sont montés en dérivation aux bornes d’un générateur de tension constante U = 12 V.\n1) Calculer la résistance équivalente \\(R_{eq}\\) de cette association. (2 pts)\n2) Calculer l’intensité principale I délivrée par le générateur. (1,5 pt)\n3) Calculer la puissance électrique reçue par l’ensemble. (1,5 pt)',
        solution:
          '1) En dérivation :\n\\[\\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\Rightarrow R_{eq} = \\frac{R_1 \\times R_2}{R_1 + R_2} = \\frac{20 \\times 30}{20 + 30} = \\frac{600}{50} = 12\\ \\Omega\\]\n2) D’après la loi d’Ohm :\n\\[I = \\frac{U}{R_{eq}} = \\frac{12}{12} = 1\\text{ A}\\]\n3) Puissance électrique :\n\\[\\mathcal{P} = U \\times I = 12 \\times 1 = 12\\text{ W}\\]'
      },
      {
        id: 'bfem-pc-ex4',
        title: 'Exercice 4 : Chimie — Solutions aqueuses et dilution',
        points: 5,
        statement:
          'On dissout une masse m = 11,7 g de chlorure de sodium (NaCl, \\(M = 58,5\\text{ g/mol}\\)) dans de l’eau distillée pour obtenir V = 0,5 L de solution \\(S_1\\).\n1) Calculer la concentration massique \\(C_m\\) de \\(S_1\\). (1,5 pt)\n2) Calculer la concentration molaire \\(C_1\\) de \\(S_1\\). (1,5 pt)\n3) Quel volume \\(V_1\\) de \\(S_1\\) faut-il prélever pour préparer \\(V_2 = 200\\text{ mL}\\) d’une solution \\(S_2\\) à \\(C_2 = 0,1\\text{ mol/L}\\) ? (2 pts)',
        solution:
          '1) Concentration massique :\n\\[C_m = \\frac{m}{V} = \\frac{11,7}{0,5} = 23,4\\text{ g/L}\\]\n2) Quantité de matière puis concentration molaire :\n\\[n = \\frac{m}{M} = \\frac{11,7}{58,5} = 0,2\\text{ mol} \\qquad C_1 = \\frac{n}{V} = \\frac{0,2}{0,5} = 0,4\\text{ mol/L}\\]\n3) Par conservation de la quantité de matière lors de la dilution (\\(C_1 \\times V_1 = C_2 \\times V_2\\)) :\n\\[V_1 = \\frac{C_2 \\times V_2}{C_1} = \\frac{0,1 \\times 200}{0,4} = 50\\text{ mL}\\]'
      }
    ]
  },
  {
    id: 'bac-s2-maths-2025-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Terminale S2',
    year: 2025,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac S2 — Mathématiques (2025)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète de Terminale S2 sur 20 points : nombres complexes, probabilités, suites arithmético-géométriques et étude de fonction exponentielle.',
    exercises: [
      {
        id: 'bac-s2-ex1',
        title: 'Exercice 1 : Nombres complexes',
        points: 4,
        statement:
          'On pose \\(z_1 = 1 + i\\sqrt{3}\\).\n1) Calculer le module et un argument de \\(z_1\\). (2 pts)\n2) En déduire la forme algébrique de \\(z_1^3\\). (2 pts)',
        solution:
          '1) Module de \\(z_1\\) :\n\\[|z_1| = \\sqrt{1^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = 2\\]\nOn factorise par 2 :\n\\[z_1 = 2\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = 2\\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right)\\]\nDonc un argument de \\(z_1\\) est \\(\\frac{\\pi}{3}\\).\n2) D’après la formule de Moivre :\n\\[|z_1^3| = 2^3 = 8 \\qquad \\text{et} \\qquad \\arg(z_1^3) = 3 \\times \\frac{\\pi}{3} = \\pi\\]\nD’où \\(z_1^3 = 8(\\cos \\pi + i\\sin \\pi) = -8\\).'
      },
      {
        id: 'bac-s2-ex2',
        title: 'Exercice 2 : Probabilités',
        points: 5,
        statement:
          'Une urne contient 4 boules blanches et 6 boules rouges indiscernables au toucher. On tire simultanément 2 boules de l’urne.\n1) Déterminer le nombre total de tirages possibles. (1 pt)\n2) Calculer la probabilité d’obtenir :\na) deux boules blanches ; (2 pts)\nb) deux boules de couleurs différentes. (2 pts)',
        solution:
          '1) Le nombre total de tirages simultanés de 2 boules parmi 10 est :\n\\[N = \\frac{10 \\times 9}{2} = 45\\]\n2a) Nombre de façons de tirer 2 blanches parmi 4 : \\(\\frac{4 \\times 3}{2} = 6\\).\n\\[P(\\text{2 blanches}) = \\frac{6}{45} = \\frac{2}{15}\\]\n2b) Nombre de façons de tirer 1 blanche et 1 rouge : \\(4 \\times 6 = 24\\).\n\\[P(\\text{couleurs différentes}) = \\frac{24}{45} = \\frac{8}{15}\\]'
      },
      {
        id: 'bac-s2-ex3',
        title: 'Exercice 3 : Suites numériques',
        points: 5,
        statement:
          'On considère la suite \\((u_n)\\) définie par \\(u_0 = 2\\) et \\(u_{n+1} = \\frac{1}{3}u_n + 2\\).\n1) On pose \\(v_n = u_n - 3\\). Montrer que \\((v_n)\\) est une suite géométrique dont on précisera la raison et le premier terme. (2,5 pts)\n2) Exprimer \\(v_n\\) puis \\(u_n\\) en fonction de \\(n\\), et déterminer \\(\\lim_{n \\to +\\infty} u_n\\). (2,5 pts)',
        solution:
          '1) Pour tout entier \\(n\\) :\n\\[v_{n+1} = u_{n+1} - 3 = \\frac{1}{3}u_n + 2 - 3 = \\frac{1}{3}u_n - 1 = \\frac{1}{3}(u_n - 3) = \\frac{1}{3}v_n\\]\n\\((v_n)\\) est donc géométrique de raison \\(q = \\frac{1}{3}\\) et de premier terme \\(v_0 = u_0 - 3 = -1\\).\n2) On en déduit :\n\\[v_n = -\\left(\\frac{1}{3}\\right)^n \\qquad \\text{et} \\qquad u_n = 3 - \\left(\\frac{1}{3}\\right)^n\\]\nComme \\(-1 < \\frac{1}{3} < 1\\), \\(\\left(\\frac{1}{3}\\right)^n \\to 0\\), donc \\(\\lim_{n \\to +\\infty} u_n = 3\\).'
      },
      {
        id: 'bac-s2-ex4',
        title: 'Problème : Étude d’une fonction exponentielle',
        points: 6,
        statement:
          'Soit \\(f\\) la fonction définie sur les réels par \\(f(x) = (x - 1)e^x\\).\n1) Déterminer les limites de \\(f\\) en \\(-\\infty\\) et en \\(+\\infty\\). (2 pts)\n2) Calculer \\(f\'(x)\\) et dresser le tableau de variations de \\(f\\). (2,5 pts)\n3) Résoudre l’équation \\(f(x) = 0\\). (1,5 pt)',
        solution:
          '1) Par croissances comparées, \\(xe^x \\to 0\\) et \\(-e^x \\to 0\\) en \\(-\\infty\\), donc \\(\\lim_{x \\to -\\infty} f(x) = 0\\).\nEn \\(+\\infty\\), \\((x - 1) \\to +\\infty\\) et \\(e^x \\to +\\infty\\), donc \\(\\lim_{x \\to +\\infty} f(x) = +\\infty\\).\n2) \\(f\\) est dérivable :\n\\[f\'(x) = 1 \\cdot e^x + (x - 1)e^x = x e^x\\]\nComme \\(e^x > 0\\), \\(f\'(x)\\) a le signe de \\(x\\) : \\(f\\) est décroissante sur \\(]-\\infty ; 0]\\) et croissante sur \\([0 ; +\\infty[\\), avec un minimum en \\(x = 0\\) valant \\(f(0) = -1\\).\n3) Comme \\(e^x > 0\\), \\(f(x) = 0 \\iff x - 1 = 0 \\iff x = 1\\).'
      }
    ]
  },
  {
    id: 'bac-l-francais-2025-entrainement',
    exam: 'Baccalauréat',
    classId: 'terminale',
    subjectId: 'francais',
    subjectLabel: 'Français',
    series: 'Terminale L2 / L’1',
    year: 2025,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type Bac L — Dissertation littéraire (2025)',
    durationMinutes: 240,
    durationLabel: '4 h 00',
    totalPoints: 20,
    description:
      'Sujet de dissertation littéraire sur l’engagement de l’écrivain africain, accompagné d’une problématique, d’un plan détaillé et d’exemples précis d’œuvres au programme.',
    exercises: [
      {
        id: 'bac-l-fr-sujet',
        title: 'Sujet unique : Dissertation littéraire',
        points: 20,
        statement:
          'Sujet : « La littérature africaine ne doit pas seulement dénoncer les injustices de la société ; elle doit aussi offrir au lecteur la beauté du verbe et le plaisir de l’imagination. »\nEn vous appuyant sur des œuvres lues ou étudiées au programme, discutez cette affirmation.',
        solution:
          '1) Analyse du sujet et problématique :\nLe sujet invite à discuter la double fonction de l’œuvre littéraire africaine : sa portée engagée (critique sociale, politique ou culturelle) et sa dimension esthétique (style, poésie, art du récit).\nProblématique : L’écrivain africain doit-il privilégier la dénonciation sociale ou l’art de la forme, ou ces deux exigences se nourrissent-elles mutuellement ?\n\n2) Plan dialectique détaillé :\n• I. Thèse — La littérature comme arme de dénonciation et de prise de conscience :\n  - Dénonciation de l’exploitation coloniale et des luttes ouvrières (Ousmane Sembène, Les Bouts de bois de Dieu).\n  - Critique des inégalités sociales et de la condition féminine (Mariama Bâ, Une si longue lettre).\n• II. Antithèse — Une œuvre littéraire vaut d’abord par la beauté de son écriture et son pouvoir d’évasion :\n  - Travail du rythme, des images et du lyrisme (Léopold Sédar Senghor, Chants d’ombre).\n  - Plaisir romanesque et richesse de l’imaginaire transmis par l’oralité et les contes (Birago Diop).\n• III. Synthèse — Engagement et esthétique sont indissociables :\n  - C’est précisément la qualité du style qui rend la critique mémorable et universelle.\n\n3) Conclusion :\nBilan nuancé répondant à la problématique, suivi d’une ouverture sur le renouvellement de l’écriture chez les auteurs contemporains.'
      }
    ]
  }
];

const RAW_ANNALES = [
  ...MODULAR_ANNALES,
  ...ANNALES_2025.filter(
    (p) =>
      p.id !== 'bfem-maths-2025-entrainement' &&
      p.id !== 'bfem-pc-2025-entrainement' &&
      p.id !== 'bac-s2-maths-2025-entrainement' &&
      p.id !== 'bac-l-francais-2025-entrainement'
  )
];

export const ANNALES_PAPERS = RAW_ANNALES.map(normalizeAnnalePaper);
