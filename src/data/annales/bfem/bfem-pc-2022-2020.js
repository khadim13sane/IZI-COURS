/**
 * Annales complètes BFEM 3ème — Physique-Chimie (Sessions 2022, 2021, 2020 · Sénégal)
 * Format : sciences | Durée : 1 h 30 | Coef : 2 | Chimie (2 ex.) + Physique (2 ex. avec schémas SVG & KaTeX)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const LENS_2022_SVG = `
<svg viewBox="0 0 380 185" width="380" height="185" role="img" aria-label="Lentille convergente de focale 10 cm avec objet à 15 cm et image agrandie à 30 cm" class="ar-svg-figure">
  <line x1="15" y1="90" x2="365" y2="90" stroke="#64748B" stroke-width="1.4" stroke-dasharray="5,4" />
  <line x1="155" y1="18" x2="155" y2="164" stroke="#0D244D" stroke-width="2.6" />
  <polyline points="148,26 155,16 162,26" fill="none" stroke="#0D244D" stroke-width="2.2" />
  <polyline points="148,156 155,166 162,156" fill="none" stroke="#0D244D" stroke-width="2.2" />
  <line x1="65" y1="90" x2="65" y2="54" stroke="#0F766E" stroke-width="2.6" />
  <line x1="335" y1="90" x2="335" y2="162" stroke="#D94A2B" stroke-width="2.6" />
  <polyline points="65,54 155,54 335,162" fill="none" stroke="#3B82F6" stroke-width="1.5" />
  <line x1="65" y1="54" x2="335" y2="162" stroke="#D97706" stroke-width="1.5" />
  <circle cx="95" cy="90" r="3" fill="#0D244D" />
  <circle cx="215" cy="90" r="3" fill="#0D244D" />
  <text x="58" y="106" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">A</text>
  <text x="58" y="46" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">B</text>
  <text x="90" y="106" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">F</text>
  <text x="160" y="106" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">O</text>
  <text x="211" y="106" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">F'</text>
  <text x="330" y="82" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">A'</text>
  <text x="342" y="166" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">B'</text>
  <text x="190" y="180" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#334155">f = 10 cm · OA = 15 cm · OA' = 30 cm (γ = 2)</text>
</svg>
`;

const SERIES_CIRCUIT_2021_SVG = `
<svg viewBox="0 0 360 165" width="360" height="165" role="img" aria-label="Circuit en série avec R1 = 40 ohms et R2 = 60 ohms sous 20 V" class="ar-svg-figure">
  <rect x="40" y="34" width="280" height="96" fill="none" stroke="#0D244D" stroke-width="2" rx="4" />
  <circle cx="40" cy="82" r="17" fill="#FFFFFF" stroke="#0D244D" stroke-width="2" />
  <text x="40" y="86" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="800" fill="#0D244D">G</text>
  <text x="14" y="60" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#D94A2B">20 V</text>
  <rect x="95" y="23" width="76" height="22" rx="4" fill="#EEF2FF" stroke="#3B82F6" stroke-width="2" />
  <text x="133" y="38" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#1E3A8A">R1 = 40 Ω</text>
  <rect x="205" y="23" width="76" height="22" rx="4" fill="#E6F7F5" stroke="#0F766E" stroke-width="2" />
  <text x="243" y="38" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">R2 = 60 Ω</text>
  <text x="180" y="152" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#334155">Montage série (diviseur de tension) : U = 20 V</text>
</svg>
`;

const LOUPE_2020_SVG = `
<svg viewBox="0 0 360 175" width="360" height="175" role="img" aria-label="Principe de la loupe : objet entre O et F donnant une image virtuelle droite et agrandie" class="ar-svg-figure">
  <line x1="20" y1="115" x2="340" y2="115" stroke="#64748B" stroke-width="1.4" stroke-dasharray="5,4" />
  <line x1="220" y1="22" x2="220" y2="155" stroke="#0D244D" stroke-width="2.6" />
  <polyline points="213,30 220,20 227,30" fill="none" stroke="#0D244D" stroke-width="2.2" />
  <polyline points="213,147 220,157 227,147" fill="none" stroke="#0D244D" stroke-width="2.2" />
  <!-- Image virtuelle A'B' -->
  <line x1="80" y1="115" x2="80" y2="38" stroke="#D94A2B" stroke-width="2.2" stroke-dasharray="5,3" />
  <!-- Objet AB -->
  <line x1="164" y1="115" x2="164" y2="84" stroke="#0F766E" stroke-width="2.6" />
  <circle cx="126" cy="115" r="3" fill="#0D244D" />
  <circle cx="314" cy="115" r="3" fill="#0D244D" />
  <line x1="80" y1="38" x2="220" y2="84" stroke="#3B82F6" stroke-width="1.3" stroke-dasharray="3,3" />
  <line x1="164" y1="84" x2="220" y2="84" stroke="#3B82F6" stroke-width="1.6" />
  <line x1="220" y1="84" x2="314" y2="115" stroke="#3B82F6" stroke-width="1.6" />
  <text x="160" y="132" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">A</text>
  <text x="160" y="76" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0F766E">B</text>
  <text x="122" y="132" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">F</text>
  <text x="225" y="132" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">O</text>
  <text x="310" y="132" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0D244D">F'</text>
  <text x="72" y="132" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">A'</text>
  <text x="72" y="30" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#D94A2B">B'</text>
  <text x="180" y="169" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#334155">Loupe : OA = 3 cm &lt; f = 5 cm → image virtuelle droite agrandie</text>
</svg>
`;

export const BFEM_PC_2022 = {
  id: 'bfem-pc-2022-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2022,
  coefficient: 2,
  durationMinutes: 90,
  durationLabel: '1 h 30',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Physique-Chimie · Session 2022',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète sur 20 points : Chimie (Combustion du méthane & Échelle de pH — 8 pts) et Physique (Lentille convergente agrandissement SVG & Énergie cinétique — 12 pts).',
  exercises: [
    {
      id: 'bfem-pc-22-ex1',
      partLabel: 'Chimie · Exercice 1',
      title: 'Combustion complète du méthane',
      points: 4,
      intro: 'On brûle complètement un volume $V = 12\\text{ L}$ de méthane ($\\text{CH}_4$) dans l’air ($20\\%$ de dioxygène). On donne $V_m = 24\\text{ L/mol}$ et $M(\\text{H}_2\\text{O}) = 18\\text{ g/mol}$.',
      questions: [
        { text: 'Écrire l’équation-bilan équilibrée de la réaction.', bareme: '1 pt' },
        { text: 'Calculer le volume de dioxygène puis le volume d’air nécessaires.', bareme: '1,5 pt' },
        { text: 'Calculer la masse d’eau formée.', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. $\\text{CH}_4 + 2\\text{O}_2 \\longrightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}$.',
        '2. $n(\\text{CH}_4) = \\frac{12}{24} = 0,5\\text{ mol}$. $n(\\text{O}_2) = 2 \\times 0,5 = 1\\text{ mol}$, soit $V(\\text{O}_2) = 24\\text{ L}$ et $V_{\\text{air}} = 5 \\times 24 = 120\\text{ L}$.',
        '3. $n(\\text{H}_2\\text{O}) = 2 \\times 0,5 = 1\\text{ mol} \\Rightarrow m(\\text{H}_2\\text{O}) = 1 \\times 18 = 18\\text{ g}$.'
      ],
      finalResult: '$V(\\text{O}_2) = 24\\text{ L}$ · $V_{\\text{air}} = 120\\text{ L}$ · $m(\\text{H}_2\\text{O}) = 18\\text{ g}$.'
    },
    {
      id: 'bfem-pc-22-ex2',
      partLabel: 'Chimie · Exercice 2',
      title: 'Solutions acides, basiques et neutres (pH)',
      points: 4,
      dataTable: {
        headers: ['Solution', 'Jus de citron', 'Eau distillée', 'Eau de mer', 'Soude concentrée'],
        rows: [['pH mesuré', '2,5', '7,0', '8,2', '12,5']]
      },
      questions: [
        { text: 'Classer ces quatre solutions en acides, neutre et basiques. Indiquer la plus acide et la plus basique.', bareme: '2 pts' },
        { text: 'Comment évolue le pH du jus de citron si on le dilue fortement avec de l’eau distillée ? Peut-il dépasser 7 ?', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. Acide : jus de citron ($\\text{pH} = 2,5 < 7$, la plus acide). Neutre : eau distillée ($\\text{pH} = 7$). Basiques : eau de mer ($8,2$) et soude ($12,5$, la plus basique).',
        '2. Lors de la dilution d’une solution acide, son pH augmente et se rapproche de 7 sans jamais le dépasser (elle reste acide).'
      ],
      finalResult: 'Acide : citron · Neutre : eau distillée · Basiques : eau de mer, soude · Dilution : pH → 7.'
    },
    {
      id: 'bfem-pc-22-ex3',
      partLabel: 'Physique · Exercice 3',
      title: 'Optique — Agrandissement par une lentille convergente',
      points: 6,
      intro: 'Une lentille convergente a pour distance focale $f = 10\\text{ cm}$. Un objet lumineux $AB = 3\\text{ cm}$ est placé à $OA = 15\\text{ cm}$ devant la lentille.',
      figureSvg: LENS_2022_SVG,
      figureCaption: 'Fig. 5 — Image réelle agrandie $A\'B\' = 6\\text{ cm}$ située à $OA\' = 30\\text{ cm}$ ($f = 10\\text{ cm}$, $OA = 15\\text{ cm}$).',
      questions: [
        { text: 'Calculer la vergence $C$ de cette lentille.', bareme: '1,5 pt' },
        { text: 'Déterminer la position $OA\'$ de l’image $A\'B\'$ puis le grandissement $\\gamma = \\frac{OA\'}{OA}$.', bareme: '2,5 pts' },
        { text: 'En déduire la hauteur $A\'B\'$ et préciser la nature et le sens de l’image.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $f = 0,10\\text{ m} \\Rightarrow C = \\frac{1}{0,10} = +10\\text{ }\\delta$.',
        '2. $\\frac{1}{OA\'} = \\frac{1}{f} - \\frac{1}{OA} = \\frac{1}{10} - \\frac{1}{15} = \\frac{3 - 2}{30} = \\frac{1}{30} \\Rightarrow OA\' = 30\\text{ cm}$. Grandissement $\\gamma = \\frac{30}{15} = 2$.',
        '3. $A\'B\' = \\gamma \\times AB = 2 \\times 3 = 6\\text{ cm}$. L’image est réelle, renversée et deux fois plus grande que l’objet.'
      ],
      finalResult: '$C = +10\\text{ }\\delta$ · $OA\' = 30\\text{ cm}$ · $A\'B\' = 6\\text{ cm}$ (image réelle, renversée).'
    },
    {
      id: 'bfem-pc-22-ex4',
      partLabel: 'Physique · Exercice 4',
      title: 'Mécanique — Poids et énergie cinétique sur l’autoroute à péage',
      points: 6,
      intro: 'Une voiture de masse $m = 1\\,200\\text{ kg}$ circule sur l’autoroute Dakar–Diamniadio à la vitesse constante $v = 72\\text{ km/h}$ ($g = 9,8\\text{ N/kg}$).',
      questions: [
        { text: 'Calculer le poids $P$ de la voiture et convertir sa vitesse $v$ en $\\text{m/s}$.', bareme: '2 pts' },
        { text: 'Calculer son énergie cinétique $E_c$ en joules puis en kilojoules.', bareme: '2 pts' },
        { text: 'Par quel facteur son énergie cinétique est-elle multipliée si sa vitesse double ($144\\text{ km/h}$) ? Calculer la nouvelle valeur.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $P = 1\\,200 \\times 9,8 = 11\\,760\\text{ N}$ ; $v = \\frac{72}{3,6} = 20\\text{ m/s}$.',
        '2. $E_c = \\frac{1}{2} m v^2 = \\frac{1}{2} \\times 1\\,200 \\times 20^2 = 240\\,000\\text{ J} = 240\\text{ kJ}$.',
        '3. Comme $E_c$ est proportionnelle à $v^2$, si $v$ est multipliée par $2$, $E_c$ est multipliée par $2^2 = 4$ : $E_c\' = 4 \\times 240 = 960\\text{ kJ}$.'
      ],
      finalResult: '$P = 11\\,760\\text{ N}$ · $E_c = 240\\text{ kJ}$ · Si $v$ double : $E_c\' = 960\\text{ kJ}$ ($\\times 4$).'
    }
  ]
};

export const BFEM_PC_2021 = {
  id: 'bfem-pc-2021-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2021,
  coefficient: 2,
  durationMinutes: 90,
  durationLabel: '1 h 30',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Physique-Chimie · Session 2021',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète sur 20 points : Chimie (Oxydation du fer & Solution d’acide sulfurique — 8 pts) et Physique (Diviseur de tension SVG & Rendement d’une poulie — 12 pts).',
  exercises: [
    {
      id: 'bfem-pc-21-ex1',
      partLabel: 'Chimie · Exercice 1',
      title: 'Oxydation du fer et protection contre la corrosion',
      points: 4,
      intro: 'À l’air humide en bord de mer à Saint-Louis, le fer s’oxyde pour former de la rouille assimilée à l’oxyde ferrique $\\text{Fe}_2\\text{O}_3$. On oxyde $m = 22,4\\text{ g}$ de fer ($M(\\text{Fe}) = 56\\text{ g/mol}$, $M(\\text{O}) = 16\\text{ g/mol}$).',
      questions: [
        { text: 'Écrire l’équation-bilan équilibrée de formation de $\\text{Fe}_2\\text{O}_3$ et expliquer pourquoi la rouille détruit le fer alors que l’alumine protège l’aluminium.', bareme: '2 pts' },
        { text: 'Calculer la masse d’oxyde ferrique $\\text{Fe}_2\\text{O}_3$ formée.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $4\\text{Fe} + 3\\text{O}_2 \\longrightarrow 2\\text{Fe}_2\\text{O}_3$. La rouille est poreuse et laisse passer l’air et l’eau jusqu’au cœur du métal ; l’alumine ($\\text{Al}_2\\text{O}_3$) forme une couche imperméable et adhérente qui protège l’aluminium.',
        '2. $n(\\text{Fe}) = \\frac{22,4}{56} = 0,4\\text{ mol}$ ; $n(\\text{Fe}_2\\text{O}_3) = \\frac{0,4}{2} = 0,2\\text{ mol}$ ; $M(\\text{Fe}_2\\text{O}_3) = 2(56) + 3(16) = 160\\text{ g/mol}$, d’où $m = 0,2 \\times 160 = 32\\text{ g}$.'
      ],
      finalResult: '$m(\\text{Fe}_2\\text{O}_3) = 32\\text{ g}$.'
    },
    {
      id: 'bfem-pc-21-ex2',
      partLabel: 'Chimie · Exercice 2',
      title: 'Solution d’acide sulfurique et neutralisation',
      points: 4,
      intro: 'On dispose de $V = 400\\text{ mL}$ d’une solution d’acide sulfurique ($\\text{H}_2\\text{SO}_4$, $M = 98\\text{ g/mol}$) de concentration molaire $C = 0,25\\text{ mol/L}$.',
      questions: [
        { text: 'Calculer la quantité de matière $n$, la masse $m$ dissoute et la concentration massique $C_m$.', bareme: '2 pts' },
        { text: 'Quel volume $V_b$ de soude ($\\text{NaOH}$) à $C_b = 0,5\\text{ mol/L}$ faut-il pour neutraliser complètement cette solution ($\\text{H}_2\\text{SO}_4 + 2\\text{NaOH} \\to \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$) ?', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $n = 0,25 \\times 0,4 = 0,1\\text{ mol}$ ; $m = 0,1 \\times 98 = 9,8\\text{ g}$ ; $C_m = \\frac{9,8}{0,4} = 24,5\\text{ g/L}$.',
        '2. $n(\\text{NaOH}) = 2 \\times n(\\text{H}_2\\text{SO}_4) = 0,2\\text{ mol} \\Rightarrow V_b = \\frac{0,2}{0,5} = 0,4\\text{ L} = 400\\text{ mL}$.'
      ],
      finalResult: '$m = 9,8\\text{ g}$, $C_m = 24,5\\text{ g/L}$, $V_b = 400\\text{ mL}$.'
    },
    {
      id: 'bfem-pc-21-ex3',
      partLabel: 'Physique · Exercice 3',
      title: 'Électricité — Montage série et diviseur de tension',
      points: 6,
      intro: 'Deux résistors $R_1 = 40\\text{ }\\Omega$ et $R_2 = 60\\text{ }\\Omega$ sont montés en série aux bornes d’un générateur de tension constante $U = 20\\text{ V}$.',
      figureSvg: SERIES_CIRCUIT_2021_SVG,
      figureCaption: 'Fig. 6 — Circuit série ($R_1 = 40\\text{ }\\Omega$, $R_2 = 60\\text{ }\\Omega$, $U = 20\\text{ V}$).',
      questions: [
        { text: 'Calculer la résistance équivalente $R_{eq}$ et l’intensité $I$ du courant.', bareme: '2 pts' },
        { text: 'Calculer les tensions $U_1$ et $U_2$ aux bornes de chaque résistor et vérifier la loi d’additivité des tensions.', bareme: '2 pts' },
        { text: 'Calculer les puissances $\\mathcal{P}_1$, $\\mathcal{P}_2$ et la puissance totale $\\mathcal{P}$.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $R_{eq} = 40 + 60 = 100\\text{ }\\Omega$ ; $I = \\frac{20}{100} = 0,2\\text{ A}$.',
        '2. $U_1 = 40 \\times 0,2 = 8\\text{ V}$ et $U_2 = 60 \\times 0,2 = 12\\text{ V}$ ; vérification : $U_1 + U_2 = 20\\text{ V} = U$.',
        '3. $\\mathcal{P}_1 = 8 \\times 0,2 = 1,6\\text{ W}$, $\\mathcal{P}_2 = 12 \\times 0,2 = 2,4\\text{ W}$, $\\mathcal{P} = 1,6 + 2,4 = 4\\text{ W}$.'
      ],
      finalResult: '$R_{eq} = 100\\text{ }\\Omega$ · $I = 0,2\\text{ A}$ · $U_1 = 8\\text{ V}$, $U_2 = 12\\text{ V}$ · $\\mathcal{P} = 4\\text{ W}$.'
    },
    {
      id: 'bfem-pc-21-ex4',
      partLabel: 'Physique · Exercice 4',
      title: 'Mécanique — Travail des forces et rendement d’une poulie',
      points: 6,
      intro: 'Sur un chantier à Thiès, un ouvrier utilise une poulie pour hisser un seau de béton de masse $m = 40\\text{ kg}$ à une hauteur $h = 8\\text{ m}$ ($g = 10\\text{ N/kg}$). Il exerce sur la corde une force constante $F = 450\\text{ N}$.',
      questions: [
        { text: 'Calculer le travail utile $W_{\\text{utile}}$ correspondant à la montée du poids.', bareme: '2 pts' },
        { text: 'Calculer le travail moteur $W_{\\text{fourni}}$ fourni par l’ouvrier.', bareme: '2 pts' },
        { text: 'Calculer le rendement $\\eta$ de la poulie et le travail des forces de frottement.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $W_{\\text{utile}} = m g h = 40 \\times 10 \\times 8 = 3\\,200\\text{ J}$.',
        '2. $W_{\\text{fourni}} = F \\times h = 450 \\times 8 = 3\\,600\\text{ J}$.',
        '3. $\\eta = \\frac{3\\,200}{3\\,600} \\approx 0,889 = 88,9\\%$. Travail résistant des frottements : $W_f = 3\\,200 - 3\\,600 = -400\\text{ J}$.'
      ],
      finalResult: '$W_{\\text{utile}} = 3\\,200\\text{ J}$ · $W_{\\text{fourni}} = 3\\,600\\text{ J}$ · $\\eta \\approx 88,9\\%$.'
    }
  ]
};

export const BFEM_PC_2020 = {
  id: 'bfem-pc-2020-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'pc',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2020,
  coefficient: 2,
  durationMinutes: 90,
  durationLabel: '1 h 30',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Physique-Chimie · Session 2020',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète sur 20 points : Chimie (Combustion du propane & Tests d’identification des ions — 8 pts) et Physique (Principe de la loupe SVG & Sécurité électrique domestique — 12 pts).',
  exercises: [
    {
      id: 'bfem-pc-20-ex1',
      partLabel: 'Chimie · Exercice 1',
      title: 'Combustion complète du propane',
      points: 4,
      intro: 'On brûle complètement $m = 8,8\\text{ g}$ de propane ($\\text{C}_3\\text{H}_8$, $M = 44\\text{ g/mol}$) dans du dioxygène ($V_m = 24\\text{ L/mol}$).',
      questions: [
        { text: 'Écrire et équilibrer l’équation-bilan de la combustion complète du propane.', bareme: '1,5 pt' },
        { text: 'Calculer les volumes de dioxygène consommé et de dioxyde de carbone dégagé.', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. $\\text{C}_3\\text{H}_8 + 5\\text{O}_2 \\longrightarrow 3\\text{CO}_2 + 4\\text{H}_2\\text{O}$.',
        '2. $n(\\text{C}_3\\text{H}_8) = \\frac{8,8}{44} = 0,2\\text{ mol}$. $n(\\text{O}_2) = 5 \\times 0,2 = 1\\text{ mol} \\Rightarrow V(\\text{O}_2) = 24\\text{ L}$. $n(\\text{CO}_2) = 3 \\times 0,2 = 0,6\\text{ mol} \\Rightarrow V(\\text{CO}_2) = 14,4\\text{ L}$.'
      ],
      finalResult: '$V(\\text{O}_2) = 24\\text{ L}$ · $V(\\text{CO}_2) = 14,4\\text{ L}$.'
    },
    {
      id: 'bfem-pc-20-ex2',
      partLabel: 'Chimie · Exercice 2',
      title: 'Tests d’identification des ions en solution aqueuse',
      points: 4,
      intro: 'Au laboratoire, un élève souhaite identifier les ions $\\text{Cu}^{2+}$, $\\text{Fe}^{3+}$, $\\text{Cl}^-$ et $\\text{SO}_4^{2-}$ présents dans quatre flacons distincts.',
      questions: [
        { text: 'Indiquer pour chaque ion le réactif utilisé et la couleur du précipité caractéristique obtenu.', bareme: '4 pts' }
      ],
      solutionTable: {
        headers: ['Ion recherché', 'Réactif utilisé', 'Couleur du précipité', 'Formule du précipité'],
        rows: [
          ['$\\text{Cu}^{2+}$ (Cuivre II)', 'Soude ($\\text{NaOH}$)', 'Bleu', '$\\text{Cu(OH)}_2$'],
          ['$\\text{Fe}^{3+}$ (Fer III)', 'Soude ($\\text{NaOH}$)', 'Rouille (ocre)', '$\\text{Fe(OH)}_3$'],
          ['$\\text{Cl}^-$ (Chlorure)', 'Nitrate d’argent ($\\text{AgNO}_3$)', 'Blanc noircissant à la lumière', '$\\text{AgCl}$'],
          ['$\\text{SO}_4^{2-}$ (Sulfate)', 'Chlorure de baryum ($\\text{BaCl}_2$)', 'Blanc', '$\\text{BaSO}_4$']
        ]
      },
      finalResult: 'Tableau complet d’identification des 4 ions validé.'
    },
    {
      id: 'bfem-pc-20-ex3',
      partLabel: 'Physique · Exercice 3',
      title: 'Optique — Principe de la loupe',
      points: 6,
      intro: 'Une lentille mince convergente utilisée comme loupe a une distance focale $f = 5\\text{ cm}$. On observe un petit objet $AB = 1\\text{ cm}$ placé à $OA = 3\\text{ cm}$ devant la lentille.',
      figureSvg: LOUPE_2020_SVG,
      figureCaption: 'Fig. 7 — Fonctionnement en loupe ($OA = 3\\text{ cm} < f = 5\\text{ cm}$) : image virtuelle, droite et agrandie.',
      questions: [
        { text: 'Calculer la vergence $C$ de cette loupe.', bareme: '1,5 pt' },
        { text: 'Expliquer pourquoi l’image $A\'B\'$ ne peut pas être recueillie sur un écran.', bareme: '2 pts' },
        { text: 'Donner les caractéristiques de l’image observée à travers la loupe.', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. $f = 0,05\\text{ m} \\Rightarrow C = \\frac{1}{0,05} = +20\\text{ }\\delta$.',
        '2. Comme $OA = 3\\text{ cm} < f = 5\\text{ cm}$, les rayons émergents divergent : leurs prolongements se coupent du même côté que l’objet pour former une image virtuelle, impossible à projeter sur un écran.',
        '3. L’image $A\'B\'$ est virtuelle, droite (même sens que $AB$), agrandie et située devant la lentille (du même côté que l’objet).'
      ],
      finalResult: '$C = +20\\text{ }\\delta$ · Image virtuelle, droite et agrandie.'
    },
    {
      id: 'bfem-pc-20-ex4',
      partLabel: 'Physique · Exercice 4',
      title: 'Électricité — Sécurité d’une installation domestique à Dakar',
      points: 6,
      intro: 'Une maison alimentée en $U = 220\\text{ V}$ est protégée par un disjoncteur réglé à $I_{\\max} = 15\\text{ A}$. On souhaite faire fonctionner simultanément : 4 lampes de $25\\text{ W}$ chacune, 1 réfrigérateur de $300\\text{ W}$, 1 climatiseur de $1\\,800\\text{ W}$ et 1 fer à repasser de $1\\,200\\text{ W}$.',
      questions: [
        { text: 'Calculer la puissance maximale $\\mathcal{P}_{\\max}$ supportée par l’installation.', bareme: '1,5 pt' },
        { text: 'Calculer la puissance totale $\\mathcal{P}_{\\text{tot}}$ appelée par l’ensemble des appareils.', bareme: '2 pts' },
        { text: 'Le disjoncteur va-t-il déclencher ? Calculer l’intensité totale $I_{\\text{tot}}$ et proposer une solution simple.', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. $\\mathcal{P}_{\\max} = U \\times I_{\\max} = 220 \\times 15 = 3\\,300\\text{ W}$.',
        '2. $\\mathcal{P}_{\\text{tot}} = 4(25) + 300 + 1\\,800 + 1\\,200 = 100 + 300 + 1\\,800 + 1\\,200 = 3\\,400\\text{ W}$.',
        '3. Comme $\\mathcal{P}_{\\text{tot}} = 3\\,400\\text{ W} > \\mathcal{P}_{\\max} = 3\\,300\\text{ W}$ (soit $I_{\\text{tot}} = \\frac{3\\,400}{220} \\approx 15,45\\text{ A} > 15\\text{ A}$), le disjoncteur déclenche pour éviter une surcharge. Solution : éviter d’utiliser le fer à repasser en même temps que le climatiseur.'
      ],
      finalResult: '$\\mathcal{P}_{\\max} = 3\\,300\\text{ W} < \\mathcal{P}_{\\text{tot}} = 3\\,400\\text{ W}$ ($15,45\\text{ A}$) → le disjoncteur saute.'
    }
  ]
};
