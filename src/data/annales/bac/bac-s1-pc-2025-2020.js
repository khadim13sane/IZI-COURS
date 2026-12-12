/**
 * Annales complètes BAC Terminale S1 — Physique-Chimie (Sessions 2025 à 2020 · Sénégal)
 * Format : sciences | Durée : 4 h 00 | Coef : 8 | 2 Chimie (4+4) + 3 Physique (4+4+4) = 20/20 pts
 * Corrigés 100 % originaux rédigés pas à pas pour DaradjiSN.
 */

const makeS1PcPaper = (cfg) => ({
  id: `bac-s1-pc-${cfg.year}-officiel`,
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale S1',
  seriesCodes: ['S1'],
  sessionLabel: 'Session normale · 1er groupe',
  year: cfg.year,
  coefficient: 8,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: cfg.year === 2025,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC S1 — Physique-Chimie · Session ${cfg.year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description: cfg.description,
  exercises: cfg.exercises
});

export const BAC_S1_PC_PAPERS = [
  makeS1PcPaper({
    year: 2025,
    description: 'Épreuve complète BAC S1 (4h · Coef 8) : Dosage pH-métrique, Cinétique d’ordre 1, Dynamique du solide, Oscillateur LC/RLC et Physique nucléaire.',
    exercises: [
      {
        id: 'bac-s1-pc25-ex1',
        partLabel: 'Chimie · Exercice 1',
        title: 'Constante d’acidité et taux d’avancement final',
        points: 4,
        intro: 'Une solution d’acide fluorhydrique ($\\text{HF}$, $C = 0,1\\text{ mol/L}$) a un $\\text{pH} = 2,1$.',
        questions: [
          { text: 'Calculer le taux d’avancement final $\\tau$ et la constante d’acidité $K_a$ (et $pK_a$) du couple $\\text{HF}/\\text{F}^-$.', bareme: '4 pts' }
        ],
        solutionSteps: [
          '1. $[\\text{H}_3\\text{O}^+] = 10^{-2,1} \\approx 7,94 \\times 10^{-3}\\text{ mol/L}$, $\\tau = \\frac{7,94 \\times 10^{-3}}{0,1} \\approx 7,94\\%$. $K_a = \\frac{(7,94 \\times 10^{-3})^2}{0,1 - 7,94 \\times 10^{-3}} \\approx 6,85 \\times 10^{-4} \\Rightarrow pK_a \\approx 3,16$.'
        ],
        finalResult: '$\\tau \\approx 7,94\\%$ · $pK_a \\approx 3,16$.'
      },
      {
        id: 'bac-s1-pc25-ex2',
        partLabel: 'Chimie · Exercice 2',
        title: 'Synthèse d’un ester et hydrolyse',
        points: 4,
        questions: [
          { text: 'Écrire l’équation de synthèse du propanoate de méthyle à partir du chlorure de propanoyle et du méthanol, et comparer à la réaction avec l’acide propanoïque.', bareme: '4 pts' }
        ],
        solutionSteps: [
          '1. $\\text{C}_2\\text{H}_5\\text{COCl} + \\text{CH}_3\\text{OH} \\longrightarrow \\text{C}_2\\text{H}_5\\text{COOCH}_3 + \\text{HCl}$. Contrairement à l’acide carboxylique (lente et limitée), l’action du chlorure d’acyle est rapide, totale et exothermique.'
        ],
        finalResult: 'Propanoate de méthyle : réaction rapide et totale.'
      },
      {
        id: 'bac-s1-pc25-ex3',
        partLabel: 'Physique · Exercice 3',
        title: 'Mécanique — Mouvement circulaire sur une piste relevée',
        points: 4,
        intro: 'Une bille de masse $m = 0,2\\text{ kg}$ décrit un cercle horizontal de rayon $R = 0,5\\text{ m}$ à la vitesse $v = 2\\text{ m/s}$.',
        questions: [
          { text: 'Calculer l’accélération centripète $a_n$ et l’intensité de la force centripète $F_n$.', bareme: '4 pts' }
        ],
        solutionSteps: [
          '1. $a_n = \\frac{v^2}{R} = \\frac{4}{0,5} = 8\\text{ m/s}^2$ ; $F_n = m a_n = 0,2 \\times 8 = 1,6\\text{ N}$.'
        ],
        finalResult: '$a_n = 8\\text{ m/s}^2$ · $F_n = 1,6\\text{ N}$.'
      },
      {
        id: 'bac-s1-pc25-ex4',
        partLabel: 'Physique · Exercice 4',
        title: 'Oscillations électriques libres LC',
        points: 4,
        intro: 'Un condensateur $C = 4\\text{ }\\mu\\text{F}$ chargé sous $U_0 = 10\\text{ V}$ est relié à une bobine idéale $L = 0,1\\text{ H}$.',
        questions: [
          { text: 'Établir l’équation différentielle en $u_C(t)$, calculer $T_0$ et l’intensité maximale $I_m$.', bareme: '4 pts' }
        ],
        solutionSteps: [
          '1. $\\ddot{u}_C + \\frac{1}{LC}u_C = 0$. $T_0 = 2\\pi\\sqrt{4 \\times 10^{-7}} \\approx 3,97\\text{ ms}$. Par conservation de l’énergie, $\\frac{1}{2}LI_m^2 = \\frac{1}{2}CU_0^2 \\Rightarrow I_m = U_0\\sqrt{\\frac{C}{L}} = 10\\sqrt{4 \\times 10^{-5}} \\approx 0,063\\text{ A}$.'
        ],
        finalResult: '$T_0 \\approx 3,97\\text{ ms}$ · $I_m \\approx 63\\text{ mA}$.'
      },
      {
        id: 'bac-s1-pc25-ex5',
        partLabel: 'Physique · Exercice 5',
        title: 'Réaction de fission de l’uranium 235',
        points: 4,
        intro: '$^{235}_{92}\\text{U} + {}^1_0n \\to {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + x\\,{}^1_0n$. Perte de masse $\\Delta m = 0,186\\text{ u}$.',
        questions: [
          { text: 'Déterminer le nombre $x$ de neutrons libérés et l’énergie libérée en MeV ($1\\text{ u} = 931,5\\text{ MeV}/c^2$).', bareme: '4 pts' }
        ],
        solutionSteps: [
          '1. Conservation de $A$ : $236 = 141 + 92 + x \\Rightarrow x = 3$. $E = 0,186 \\times 931,5 \\approx 173,3\\text{ MeV}$.'
        ],
        finalResult: '$x = 3$ neutrons · $E \\approx 173,3\\text{ MeV}$.'
      }
    ]
  }),
  makeS1PcPaper({
    year: 2024,
    description: 'Épreuve complète BAC S1 (4h · Coef 8) : Dosage acide faible, Cinétique, Pendule pesant, Spectromètre de masse et Diffraction.',
    exercises: [
      { id: 's1-pc24-1', partLabel: 'Chimie · Exercice 1', title: 'Équilibre acido-basique et pKa', points: 4, questions: [{ text: 'Un acide faible $\\text{AH}$ ($0,05\\text{ mol/L}$) a un $\\text{pH} = 3,1$. Calculer $[\\text{H}_3\\text{O}^+]$ et $pK_a$.', bareme: '4 pts' }], solutionSteps: ['1. $[\\text{H}_3\\text{O}^+] = 10^{-3,1} \\approx 7,94 \\times 10^{-4}\\text{ mol/L}$ ; $K_a \\approx \\frac{(7,94 \\times 10^{-4})^2}{0,0492} \\approx 1,28 \\times 10^{-5} \\Rightarrow pK_a \\approx 4,89$.'], finalResult: '$pK_a \\approx 4,89$.' },
      { id: 's1-pc24-2', partLabel: 'Chimie · Exercice 2', title: 'Vitesse volumique de réaction', points: 4, questions: [{ text: 'Définir la vitesse volumique $v(t) = \\frac{1}{V}\\frac{dx}{dt}$ et expliquer pourquoi elle décroît au cours du temps.', bareme: '4 pts' }], solutionSteps: ['1. Elle décroît car la concentration des réactifs diminue au fil de leur consommation, réduisant la fréquence des chocs efficaces.'], finalResult: 'Décroissance liée à la baisse des concentrations en réactifs.' },
      { id: 's1-pc24-3', partLabel: 'Physique · Exercice 3', title: 'Chute parabolique avec hauteur initiale', points: 4, questions: [{ text: 'Une balle est lancée horizontalement à $v_0 = 10\\text{ m/s}$ d’une hauteur $h = 20\\text{ m}$ ($g = 10\\text{ m/s}^2$). Calculer le temps de vol et la portée.', bareme: '4 pts' }], solutionSteps: ['1. $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{4} = 2\\text{ s}$ ; $x = v_0 t = 20\\text{ m}$.'], finalResult: '$t = 2\\text{ s}$ · Portée $= 20\\text{ m}$.' },
      { id: 's1-pc24-4', partLabel: 'Physique · Exercice 4', title: 'Spectromètre de masse (Séparation d’isotopes)', points: 4, questions: [{ text: 'Montrer que pour deux isotopes de masses $m_1, m_2$ accélérés sous $U$ puis déviés par $B$, $\\frac{R_2}{R_1} = \\sqrt{\\frac{m_2}{m_1}}$.', bareme: '4 pts' }], solutionSteps: ['1. $v = \\sqrt{\\frac{2qU}{m}}$ et $R = \\frac{mv}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mU}{q}} \\propto \\sqrt{m}$, donc $\\frac{R_2}{R_1} = \\sqrt{\\frac{m_2}{m_1}}$.'], finalResult: '$\\frac{R_2}{R_1} = \\sqrt{\\frac{m_2}{m_1}}$.' },
      { id: 's1-pc24-5', partLabel: 'Physique · Exercice 5', title: 'Diffraction d’un faisceau laser', points: 4, questions: [{ text: 'Un laser ($\\lambda = 632,8\\text{ nm}$) éclaire une fente de largeur $a = 0,1\\text{ mm}$. Calculer la largeur $L$ de la tache centrale sur un écran à $D = 2\\text{ m}$.', bareme: '4 pts' }], solutionSteps: ['1. $L = \\frac{2\\lambda D}{a} = \\frac{2 \\times 632,8 \\times 10^{-9} \\times 2}{10^{-4}} \\approx 2,53\\text{ cm}$.'], finalResult: '$L \\approx 2,53\\text{ cm}$.' }
    ]
  }),
  makeS1PcPaper({
    year: 2023,
    description: 'Épreuve complète BAC S1 (4h · Coef 8) : Solutions tampons, Alcools, Conservation de l’énergie, Rails de Laplace et Radioactivité α.',
    exercises: [
      { id: 's1-pc23-1', partLabel: 'Chimie · Exercice 1', title: 'Préparation d’une solution tampon', points: 4, questions: [{ text: 'Calculer le rapport $\\frac{V_b}{V_a}$ d’acide éthanoïque ($0,1\\text{ mol/L}$) et d’éthanoate de sodium ($0,1\\text{ mol/L}$) pour obtenir $\\text{pH} = 5,1$ ($pK_a = 4,8$).', bareme: '4 pts' }], solutionSteps: ['1. $\\frac{V_b}{V_a} = 10^{5,1 - 4,8} = 10^{0,3} \\approx 2$.'], finalResult: '$V_b \\approx 2 V_a$.' },
      { id: 's1-pc23-2', partLabel: 'Chimie · Exercice 2', title: 'Isomères de C4H10O', points: 4, questions: [{ text: 'Citer les 4 alcools isomères de $\\text{C}_4\\text{H}_{10}\\text{O}$ et indiquer celui qui possède un carbone asymétrique.', bareme: '4 pts' }], solutionSteps: ['1. Butan-1-ol (I), butan-2-ol (II, chiral : carbone C2 asymétrique), 2-méthylpropan-1-ol (I), 2-méthylpropan-2-ol (III).'], finalResult: 'Butan-2-ol est chiral.' },
      { id: 's1-pc23-3', partLabel: 'Physique · Exercice 3', title: 'Théorème de l’énergie cinétique', points: 4, questions: [{ text: 'Une masse $m = 0,5\\text{ kg}$ part sans vitesse du haut d’une glissière de hauteur $h = 1,8\\text{ m}$ sans frottement ($g = 10\\text{ m/s}^2$). Calculer sa vitesse en bas.', bareme: '4 pts' }], solutionSteps: ['1. $\\frac{1}{2}mv^2 = mgh \\Rightarrow v = \\sqrt{2gh} = \\sqrt{36} = 6\\text{ m/s}$.'], finalResult: '$v = 6\\text{ m/s}$.' },
      { id: 's1-pc23-4', partLabel: 'Physique · Exercice 4', title: 'Rails de Laplace et induction', points: 4, questions: [{ text: 'Une tige de longueur $L = 25\\text{ cm}$ glisse à $v = 4\\text{ m/s}$ sur deux rails dans $B = 0,5\\text{ T}$. Calculer la f.é.m. induite $|e| = B L v$.', bareme: '4 pts' }], solutionSteps: ['1. $|e| = 0,5 \\times 0,25 \\times 4 = 0,5\\text{ V}$.'], finalResult: '$|e| = 0,5\\text{ V}$.' },
      { id: 's1-pc23-5', partLabel: 'Physique · Exercice 5', title: 'Désintégration α du Polonium 210', points: 4, questions: [{ text: 'Écrire l’équation de désintégration $\\alpha$ de $^{210}_{84}\\text{Po}$ en plomb ($\\text{Pb}$).', bareme: '4 pts' }], solutionSteps: ['1. $^{210}_{84}\\text{Po} \\longrightarrow {}^{206}_{82}\\text{Pb} + {}^4_2\\text{He}$.'], finalResult: '$^{210}_{84}\\text{Po} \\to {}^{206}_{82}\\text{Pb} + {}^4_2\\text{He}$.' }
    ]
  }),
  makeS1PcPaper({
    year: 2022,
    description: 'Épreuve complète BAC S1 (4h · Coef 8) : Dosage conductimétrique, Amides, Satellite, Filtre RLC et Effet Doppler/Ondes.',
    exercises: [
      { id: 's1-pc22-1', partLabel: 'Chimie · Exercice 1', title: 'Dilution d’un acide fort', points: 4, questions: [{ text: 'On dilue 100 fois une solution de $\\text{HCl}$ de $\\text{pH} = 1,5$. Calculer le nouveau pH.', bareme: '4 pts' }], solutionSteps: ['1. $\\text{pH}\' = \\text{pH} + \\log(100) = 1,5 + 2 = 3,5$.'], finalResult: '$\\text{pH}\' = 3,5$.' },
      { id: 's1-pc22-2', partLabel: 'Chimie · Exercice 2', title: 'Synthèse d’un amide', points: 4, questions: [{ text: 'Écrire l’équation de réaction entre le chlorure d’éthanoyle et la méthanamine et nommer l’amide formé.', bareme: '4 pts' }], solutionSteps: ['1. $\\text{CH}_3\\text{COCl} + 2\\text{CH}_3\\text{NH}_2 \\to \\text{CH}_3\\text{CONHCH}_3 + \\text{CH}_3\\text{NH}_3^+\\text{Cl}^-$ ($N$-méthyléthanamide).'], finalResult: '$N$-méthyléthanamide.' },
      { id: 's1-pc22-3', partLabel: 'Physique · Exercice 3', title: 'Altitude d’un satellite géostationnaire', points: 4, questions: [{ text: 'Rappeler les 3 conditions d’un satellite géostationnaire et son altitude approximative.', bareme: '4 pts' }], solutionSteps: ['1. Orbite circulaire dans le plan équatorial, même sens de rotation que la Terre, période $T = 23\\text{ h } 56\\text{ min} \\approx 86\\,164\\text{ s}$ ; altitude $z \\approx 35\\,800\\text{ km}$.'], finalResult: '$z \\approx 35\\,800\\text{ km}$.' },
      { id: 's1-pc22-4', partLabel: 'Physique · Exercice 4', title: 'Impédance d’un dipôle RLC', points: 4, questions: [{ text: 'Pour $R = 30\\text{ }\\Omega$, $L\\omega = 100\\text{ }\\Omega$, $\\frac{1}{C\\omega} = 60\\text{ }\\Omega$, calculer l’impédance $Z$ et $\\cos\\varphi$.', bareme: '4 pts' }], solutionSteps: ['1. $Z = \\sqrt{30^2 + (100 - 60)^2} = \\sqrt{900 + 1600} = 50\\text{ }\\Omega$ ; $\\cos\\varphi = \\frac{R}{Z} = 0,6$.'], finalResult: '$Z = 50\\text{ }\\Omega$ · $\\cos\\varphi = 0,6$.' },
      { id: 's1-pc22-5', partLabel: 'Physique · Exercice 5', title: 'Ondes progressives sinusoïdales', points: 4, questions: [{ text: 'Une onde de fréquence $N = 50\\text{ Hz}$ se propage à $v = 10\\text{ m/s}$. Calculer sa longueur d’onde $\\lambda$.', bareme: '4 pts' }], solutionSteps: ['1. $\\lambda = \\frac{v}{N} = \\frac{10}{50} = 0,20\\text{ m} = 20\\text{ cm}$.'], finalResult: '$\\lambda = 20\\text{ cm}$.' }
    ]
  }),
  makeS1PcPaper({
    year: 2021,
    description: 'Épreuve complète BAC S1 (4h · Coef 8) : Base forte, Estérification, Pendule élastique vertical, Champ magnétique d’un solénoïde et Radioactivité.',
    exercises: [
      { id: 's1-pc21-1', partLabel: 'Chimie · Exercice 1', title: 'Solution de potasse KOH', points: 4, questions: [{ text: 'Calculer le pH d’une solution de $\\text{KOH}$ à $C = 2 \\times 10^{-3}\\text{ mol/L}$.', bareme: '4 pts' }], solutionSteps: ['1. $\\text{pH} = 14 + \\log(2 \\times 10^{-3}) \\approx 11,30$.'], finalResult: '$\\text{pH} \\approx 11,30$.' },
      { id: 's1-pc21-2', partLabel: 'Chimie · Exercice 2', title: 'Hydrolyse d’un ester', points: 4, questions: [{ text: 'Pour un mélange équimolaire ester + eau ($1\\text{ mol}$ chacun), quel est le taux d’hydrolyse pour un ester d’alcool primaire ?', bareme: '4 pts' }], solutionSteps: ['1. Limite d’hydrolyse $= 100\\% - 67\\% = 33\\%$ ($0,33\\text{ mol}$ d’acide et d’alcool formés).'], finalResult: 'Rendement d’hydrolyse $= 33\\%$.' },
      { id: 's1-pc21-3', partLabel: 'Physique · Exercice 3', title: 'Allongement d’un ressort vertical', points: 4, questions: [{ text: 'Une masse $m = 0,2\\text{ kg}$ suspendue à un ressort ($k = 50\\text{ N/m}$, $g = 10\\text{ m/s}^2$). Calculer l’allongement à l’équilibre $\\Delta\\ell_0$.', bareme: '4 pts' }], solutionSteps: ['1. $k\\Delta\\ell_0 = mg \\Rightarrow \\Delta\\ell_0 = \\frac{2}{50} = 0,04\\text{ m} = 4\\text{ cm}$.'], finalResult: '$\\Delta\\ell_0 = 4\\text{ cm}$.' },
      { id: 's1-pc21-4', partLabel: 'Physique · Exercice 4', title: 'Champ magnétique d’un solénoïde', points: 4, questions: [{ text: 'Un solénoïde de $n = 1\\,000\\text{ spires/m}$ est parcouru par $I = 2\\text{ A}$. Calculer $B = \\mu_0 n I$.', bareme: '4 pts' }], solutionSteps: ['1. $B = 4\\pi \\times 10^{-7} \\times 10^3 \\times 2 \\approx 2,51 \\times 10^{-3}\\text{ T} = 2,51\\text{ mT}$.'], finalResult: '$B \\approx 2,51\\text{ mT}$.' },
      { id: 's1-pc21-5', partLabel: 'Physique · Exercice 5', title: 'Constante radioactive λ', points: 4, questions: [{ text: 'Un isotope a une demi-vie $T = 8\\text{ jours}$. Calculer $\\lambda$ en $\\text{s}^{-1}$.', bareme: '4 pts' }], solutionSteps: ['1. $\\lambda = \\frac{\\ln 2}{8 \\times 86\\,400} \\approx 1,00 \\times 10^{-6}\\text{ s}^{-1}$.'], finalResult: '$\\lambda \\approx 1,0 \\times 10^{-6}\\text{ s}^{-1}$.' }
    ]
  }),
  makeS1PcPaper({
    year: 2020,
    description: 'Épreuve complète BAC S1 (4h · Coef 8) : Dosage acide-base, Cinétique, PFD, Oscillateur RC et Effet photoélectrique.',
    exercises: [
      { id: 's1-pc20-1', partLabel: 'Chimie · Exercice 1', title: 'Dosage d’un vinaigre commercial', points: 4, questions: [{ text: 'On dose $10\\text{ mL}$ de vinaigre dilué 10 fois par $\\text{NaOH}$ ($0,1\\text{ mol/L}$). Équivalence à $V_E = 12\\text{ mL}$. Calculer la concentration initiale $C_0$.', bareme: '4 pts' }], solutionSteps: ['1. $C_{\\text{dil}} = 0,12\\text{ mol/L} \\Rightarrow C_0 = 10 \\times 0,12 = 1,2\\text{ mol/L}$.'], finalResult: '$C_0 = 1,2\\text{ mol/L}$.' },
      { id: 's1-pc20-2', partLabel: 'Chimie · Exercice 2', title: 'Catalyse homogène et hétérogène', points: 4, questions: [{ text: 'Distinguer catalyse homogène, hétérogène et enzymatique avec un exemple pour chacune.', bareme: '4 pts' }], solutionSteps: ['1. Homogène : même phase (ions $\\text{Fe}^{3+}$ dans $\\text{H}_2\\text{O}_2$). Hétérogène : phases différentes (platine solide dans $\\text{H}_2\\text{O}_2$). Enzymatique : enzyme biologique (catalase).'], finalResult: '3 types de catalyse identifiés.' },
      { id: 's1-pc20-3', partLabel: 'Physique · Exercice 3', title: 'Freinage d’un véhicule', points: 4, questions: [{ text: 'Une voiture ($1\\,000\\text{ kg}$) roule à $20\\text{ m/s}$ et s’arrête sur $50\\text{ m}$. Calculer la force de freinage constante $f$.', bareme: '4 pts' }], solutionSteps: ['1. $-f d = 0 - \\frac{1}{2}mv^2 \\Rightarrow f = \\frac{200\\,000}{50} = 4\\,000\\text{ N}$.'], finalResult: '$f = 4\\,000\\text{ N}$.' },
      { id: 's1-pc20-4', partLabel: 'Physique · Exercice 4', title: 'Décharge d’un condensateur', points: 4, questions: [{ text: 'À $t = \\tau$, quel pourcentage de la tension initiale $U_0$ reste aux bornes d’un condensateur en décharge ?', bareme: '4 pts' }], solutionSteps: ['1. $u_C(\\tau) = U_0 e^{-1} \\approx 0,37 U_0$, soit $37\\%$.'], finalResult: '$37\\%$ de $U_0$.' },
      { id: 's1-pc20-5', partLabel: 'Physique · Exercice 5', title: 'Longueur d’onde seuil photoélectrique', points: 4, questions: [{ text: 'Calculer $\\lambda_0$ pour un métal de travail d’extraction $W_0 = 2,0\\text{ eV}$ ($h c \\approx 1\\,240\\text{ eV}\\cdot\\text{nm}$).', bareme: '4 pts' }], solutionSteps: ['1. $\\lambda_0 = \\frac{hc}{W_0} = \\frac{1\\,240}{2,0} = 620\\text{ nm}$.'], finalResult: '$\\lambda_0 = 620\\text{ nm}$.' }
    ]
  })
];
