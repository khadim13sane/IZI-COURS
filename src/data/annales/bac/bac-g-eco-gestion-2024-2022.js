/**
 * Annales complètes BAC Terminale Série G — Économie, Comptabilité-Gestion & Maths financières (Sessions 2024, 2023, 2022 · Sénégal)
 * Complète BAC_G_ECO_2025 dans bac/index.js pour couvrir 2025–2022.
 * Format : sciences | Durée : 4 h 00 | Coef : 8 (Gestion) / 5 (Économie)
 * Corrigés 100 % originaux et calculs SYSCOHADA / FCFA vérifiés pour DaradjiSN.
 */

const makeGEco = (year, description, exercises) => ({
  id: `bac-g-eco-${year}-officiel`,
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'economie',
  subjectSlug: 'economie',
  subjectLabel: 'Économie & Gestion',
  typeEpreuve: 'sciences',
  series: 'Terminale G',
  seriesCodes: ['G'],
  sessionLabel: 'Session normale · 1er groupe',
  year,
  coefficient: '8 (Gestion) / 5 (Éco)',
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC G — Économie, Comptabilité-Gestion & Maths financières · Session ${year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description,
  exercises
});

export const BAC_G_ECO_GESTION_2024_2022 = [
  makeGEco(
    2024,
    'Épreuve complète BAC Série G 2024 (4h) : Exercice 1 (Comptabilité SYSCOHADA — Amortissement linéaire & cession), Exercice 2 (Maths financières — Intérêts composés), Exercice 3 (Économie — Inflation et politique monétaire BCEAO).',
    [
      {
        id: 'bac-g-24-ex1',
        partLabel: 'Partie I · Comptabilité-Gestion (SYSCOHADA)',
        title: 'Amortissement linéaire et cession d’une immobilisation',
        points: 7,
        intro: 'Le 1er janvier 2021, une entreprise de transport de Kaolack acquiert un camion de livraison pour un coût d’acquisition de $15\\,000\\,000\\text{ FCFA}$ HT, amortissable en mode linéaire sur $5$ ans. Le 31 décembre 2023, elle cède ce camion pour $7\\,200\\,000\\text{ FCFA}$ HT.',
        questions: [
          { text: 'Calculer le taux d’amortissement linéaire et l’annuité constante d’amortissement.', bareme: '2 pts' },
          { text: 'Calculer le cumul des amortissements au 31/12/2023 et la Valeur Nette Comptable (VNC) à cette date.', bareme: '2,5 pts' },
          { text: 'Déterminer le résultat de cession (plus-value ou moins-value) et commenter.', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. Taux linéaire : $t = \\frac{100}{5} = 20\\%$. Annuité annuelle : $A = 15\\,000\\,000 \\times 20\\% = 3\\,000\\,000\\text{ FCFA}$.',
          '2. Du 01/01/2021 au 31/12/2023, il s’écoule exactement $3$ exercices pleins (2021, 2022, 2023). Cumul des amortissements : $\\sum A = 3 \\times 3\\,000\\,000 = 9\\,000\\,000\\text{ FCFA}$. $\\text{VNC} = 15\\,000\\,000 - 9\\,000\\,000 = 6\\,000\\,000\\text{ FCFA}$.',
          '3. Résultat de cession $= \\text{Prix de cession} - \\text{VNC} = 7\\,200\\,000 - 6\\,000\\,000 = +1\\,200\\,000\\text{ FCFA}$. L’entreprise réalise une plus-value de cession (produit hors activités ordinaires en SYSCOHADA).'
        ],
        finalResult: '$A = 3\\,000\\,000\\text{ FCFA}$, $\\text{VNC} = 6\\,000\\,000\\text{ FCFA}$, Plus-value $= +1\\,200\\,000\\text{ FCFA}$.'
      },
      {
        id: 'bac-g-24-ex2',
        partLabel: 'Partie II · Mathématiques financières',
        title: 'Placement à intérêts composés et temps de doublement',
        points: 6,
        intro: 'Une coopérative de pêcheurs de Mbour place un capital $C_0 = 2\\,000\\,000\\text{ FCFA}$ à intérêts composés au taux annuel de $6\\%$.',
        questions: [
          { text: 'Calculer la valeur acquise $C_4$ au bout de $4$ ans, puis le montant total des intérêts produits. (On donne $1,06^4 \\approx 1,262477$)', bareme: '3 pts' },
          { text: 'Au bout de combien d’années entières le capital placé aura-t-il au moins doublé ? (On donne $\\ln 2 \\approx 0,6931$ et $\\ln 1,06 \\approx 0,0583$)', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. $C_4 = C_0 (1 + i)^4 = 2\\,000\\,000 \\times (1,06)^4 = 2\\,000\\,000 \\times 1,26247696 \\approx 2\\,524\\,954\\text{ FCFA}$. Intérêts : $I = C_4 - C_0 = 524\\,954\\text{ FCFA}$.',
          '2. On cherche $n$ tel que $(1,06)^n \\ge 2 \\iff n\\ln(1,06) \\ge \\ln 2 \\iff n \\ge \\frac{0,6931}{0,0583} \\approx 11,89$. Il faut donc $12$ années entières pour que le capital double.'
        ],
        finalResult: '$C_4 \\approx 2\\,524\\,954\\text{ FCFA}$, $I \\approx 524\\,954\\text{ FCFA}$, doublement en $12$ ans.'
      },
      {
        id: 'bac-g-24-ex3',
        partLabel: 'Partie III · Économie générale',
        title: 'Inflation et politique monétaire dans la zone UEMOA',
        points: 7,
        intro: 'Dans un pays de l’UEMOA, l’Indice des Prix à la Consommation (IPC, base $100$) passe de $108$ en année $N$ à $113,4$ en année $N+1$.',
        questions: [
          { text: 'Calculer le taux d’inflation annuel entre $N$ et $N+1$ et le comparer à la norme communautaire de l’UEMOA ($3\\%$).', bareme: '2,5 pts' },
          { text: 'Expliquer deux causes majeures de l’inflation en Afrique de l’Ouest (inflation importée et offre locale).', bareme: '2 pts' },
          { text: 'Présenter deux instruments dont dispose la BCEAO pour contenir l’inflation tout en préservant la croissance.', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. Taux d’inflation $= \\frac{113,4 - 108}{108} \\times 100 = \\frac{5,4}{108} \\times 100 = 5\\%$. Ce taux dépasse le critère de convergence de l’UEMOA (plafond de $3\\%$), signalant une perte de pouvoir d’achat des ménages.',
          '2. Causes : (a) inflation importée (hausse des cours mondiaux du pétrole, du riz, du blé et du fret maritime) ; (b) insuffisance de l’offre agricole locale lors des aléas climatiques et coûts logistiques élevés.',
          '3. Instruments de la BCEAO : relèvement des taux directeurs (pour freiner la création monétaire excessive et contenir la demande), gestion des réserves obligatoires des banques commerciales, et opérations d’open-market.'
        ],
        finalResult: 'Taux d’inflation $= 5\\%$ (> norme UEMOA de $3\\%$), leviers BCEAO (taux directeurs et réserves obligatoires).'
      }
    ]
  ),

  makeGEco(
    2023,
    'Épreuve complète BAC Série G 2023 (4h) : Exercice 1 (Comptabilité analytique — Coût d’achat, coût de production et résultat analytique), Exercice 2 (Maths financières — Emprunt indivis à amortissements constants), Exercice 3 (Économie — Croissance du PIB et IDH).',
    [
      {
        id: 'bac-g-23-ex1',
        partLabel: 'Partie I · Comptabilité analytique de gestion',
        title: 'Calcul des coûts complets et du résultat analytique',
        points: 7,
        intro: 'Une PME de Thiès achète $500\\text{ kg}$ de matière première à $1\\,200\\text{ FCFA/kg}$ avec $100\\,000\\text{ FCFA}$ de frais d’achat. Elle consomme la totalité des $500\\text{ kg}$ pour fabriquer $1\\,000$ unités de produit fini (main-d’œuvre directe : $300\\,000\\text{ FCFA}$, charges indirectes d’atelier : $200\\,000\\text{ FCFA}$). Elle vend les $1\\,000$ unités à $1\\,650\\text{ FCFA}$ pièce avec $150\\,000\\text{ FCFA}$ de frais de distribution.',
        questions: [
          { text: 'Calculer le coût d’achat total et le coût d’achat unitaire (par kg) de la matière première.', bareme: '2 pts' },
          { text: 'Calculer le coût de production total et unitaire des $1\\,000$ unités fabriquées.', bareme: '2,5 pts' },
          { text: 'Calculer le coût de revient, le chiffre d’affaires et le résultat analytique total et unitaire.', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. Coût d’achat $= 500 \\times 1\\,200 + 100\\,000 = 600\\,000 + 100\\,000 = 700\\,000\\text{ FCFA}$, soit $\\frac{700\\,000}{500} = 1\\,400\\text{ FCFA/kg}$.',
          '2. Coût de production $= 700\\,000 + 300\\,000 + 200\\,000 = 1\\,200\\,000\\text{ FCFA}$, soit $\\frac{1\\,200\\,000}{1\\,000} = 1\\,200\\text{ FCFA/unité}$.',
          '3. Coût de revient $= 1\\,200\\,000 + 150\\,000 = 1\\,350\\,000\\text{ FCFA}$. $\\text{CA} = 1\\,000 \\times 1\\,650 = 1\\,650\\,000\\text{ FCFA}$. Résultat analytique $= 1\\,650\\,000 - 1\\,350\\,000 = +300\\,000\\text{ FCFA}$, soit $+300\\text{ FCFA/unité}$ (bénéfice).'
        ],
        finalResult: 'Coût d’achat $1\\,400$ F/kg, Coût de production $1\\,200$ F/u, Résultat $= +300\\,000\\text{ FCFA}$ ($+300$ F/u).'
      },
      {
        id: 'bac-g-23-ex2',
        partLabel: 'Partie II · Mathématiques financières',
        title: 'Tableau d’amortissement d’un emprunt indivis',
        points: 6,
        intro: 'Une entreprise contracte un emprunt bancaire de $V_0 = 10\\,000\\,000\\text{ FCFA}$ remboursable sur $5$ ans par amortissements constants au taux annuel de $8\\%$.',
        questions: [
          { text: 'Calculer le montant de l’amortissement constant annuel $A$.', bareme: '1,5 pt' },
          { text: 'Calculer les intérêts et les annuités des années $1$, $2$ et $5$.', bareme: '2,5 pts' },
          { text: 'Calculer le coût total des intérêts payés sur les $5$ années.', bareme: '2 pts' }
        ],
        solutionSteps: [
          '1. $A = \\frac{V_0}{n} = \\frac{10\\,000\\,000}{5} = 2\\,000\\,000\\text{ FCFA/an}$.',
          '2. Année 1 : capital restant $= 10\\,000\\,000$, $I_1 = 10\\,000\\,000 \\times 0,08 = 800\\,000$, $a_1 = 2\\,800\\,000\\text{ FCFA}$. Année 2 : capital restant $= 8\\,000\\,000$, $I_2 = 640\\,000$, $a_2 = 2\\,640\\,000\\text{ FCFA}$. Année 5 : capital restant $= 2\\,000\\,000$, $I_5 = 160\\,000$, $a_5 = 2\\,160\\,000\\text{ FCFA}$.',
          '3. Les intérêts forment une suite arithmétique de raison $-160\\,000$ : $\\sum I = 800\\,000 + 640\\,000 + 480\\,000 + 320\\,000 + 160\\,000 = 2\\,400\\,000\\text{ FCFA}$.'
        ],
        finalResult: '$A = 2\\,000\\,000$ F, $a_1 = 2\\,800\\,000$ F, $a_5 = 2\\,160\\,000$ F, Total intérêts $= 2\\,400\\,000\\text{ FCFA}$.'
      },
      {
        id: 'bac-g-23-ex3',
        partLabel: 'Partie III · Économie générale',
        title: 'Croissance économique (PIB) et développement humain (IDH)',
        points: 7,
        intro: 'Le PIB réel d’un pays passe de $16\\,000$ milliards de FCFA en 2022 à $17\\,200$ milliards de FCFA en 2023.',
        questions: [
          { text: 'Calculer le taux de croissance économique entre 2022 et 2023.', bareme: '2 pts' },
          { text: 'Expliquer la différence entre croissance économique et développement, puis rappeler les trois dimensions de l’IDH.', bareme: '2,5 pts' },
          { text: 'Montrer pourquoi le PIB seul ne suffit pas à mesurer le bien-être d’une population.', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. Taux de croissance $= \\frac{17\\,200 - 16\\,000}{16\\,000} \\times 100 = \\frac{1\\,200}{16\\,000} \\times 100 = +7,5\\%$.',
          '2. La croissance est un phénomène quantitatif (hausse durable du PIB), alors que le développement est qualitatif et structurel (amélioration des conditions de vie, éducation, santé, institutions). L’IDH du PNUD combine : (1) le niveau de vie (RNB/hab. en PPA), (2) la santé (espérance de vie à la naissance) et (3) l’éducation (durée moyenne et attendue de scolarisation).',
          '3. Limites du PIB : il ignore les inégalités de répartition des revenus, ne comptabilise pas le travail domestique ni l’économie informelle, et ne retranche pas les dégradations environnementales (pollution, déforestation).'
        ],
        finalResult: 'Croissance $= +7,5\\%$ ; distinction PIB (quantitatif) / IDH (santé, éducation, revenu).'
      }
    ]
  ),

  makeGEco(
    2022,
    'Épreuve complète BAC Série G 2022 (4h) : Exercice 1 (Analyse financière — Bilan fonctionnel, FRNG, BFR, Trésorerie nette), Exercice 2 (Maths financières — Annuités constantes de placement), Exercice 3 (Économie — Financement des PME et secteur informel au Sénégal).',
    [
      {
        id: 'bac-g-22-ex1',
        partLabel: 'Partie I · Analyse financière (SYSCOHADA)',
        title: 'Équilibre financier : FRNG, BFR et Trésorerie nette',
        points: 7,
        intro: 'On extrait du bilan fonctionnel condensé d’une société commerciale de Dakar (en FCFA) : Ressources stables $= 25\\,000\\,000$, Emplois stables $= 18\\,000\\,000$, Actif circulant $= 9\\,500\\,000$, Passif circulant $= 4\\,500\\,000$.',
        questions: [
          { text: 'Calculer le Fonds de Roulement Net Global (FRNG).', bareme: '2 pts' },
          { text: 'Calculer le Besoin en Fonds de Roulement (BFR).', bareme: '2 pts' },
          { text: 'Calculer la Trésorerie Nette (TN) et apprécier la situation financière de l’entreprise.', bareme: '3 pts' }
        ],
        solutionSteps: [
          '1. $\\text{FRNG} = \\text{Ressources stables} - \\text{Emplois stables} = 25\\,000\\,000 - 18\\,000\\,000 = +7\\,000\\,000\\text{ FCFA}$.',
          '2. $\\text{BFR} = \\text{Actif circulant} - \\text{Passif circulant} = 9\\,500\\,000 - 4\\,500\\,000 = +5\\,000\\,000\\text{ FCFA}$.',
          '3. $\\text{TN} = \\text{FRNG} - \\text{BFR} = 7\\,000\\,000 - 5\\,000\\,000 = +2\\,000\\,000\\text{ FCFA}$. La structure financière est saine : les ressources stables financent intégralement les immobilisations et dégagent un excédent ($7\\text{ M}$) qui couvre le besoin d’exploitation ($5\\text{ M}$) tout en laissant une trésorerie positive de $2\\,000\\,000\\text{ FCFA}$.'
        ],
        finalResult: '$\\text{FRNG} = +7\\,000\\,000$ F, $\\text{BFR} = +5\\,000\\,000$ F, $\\text{TN} = +2\\,000\\,000$ F (équilibre financier sain).'
      },
      {
        id: 'bac-g-22-ex2',
        partLabel: 'Partie II · Mathématiques financières',
        title: 'Suite d’annuités constantes de capitalisation',
        points: 6,
        intro: 'Pour constituer un fonds d’équipement, un artisan de Ziguinchor effectue $5$ versements annuels constants de $a = 500\\,000\\text{ FCFA}$ à un taux d’intérêt composé de $5\\%$ l’an.',
        questions: [
          { text: 'Calculer la valeur acquise $V_5$ juste après le $5^\\text{e}$ versement. (On donne $1,05^5 \\approx 1,27628156$)', bareme: '3,5 pts' },
          { text: 'En déduire le montant total des intérêts acquis sur l’opération.', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. Formule de capitalisation : $V_n = a \\times \\frac{(1 + i)^n - 1}{i}$. Ici $V_5 = 500\\,000 \\times \\frac{1,05^5 - 1}{0,05} = 500\\,000 \\times \\frac{0,2762815625}{0,05} = 500\\,000 \\times 5,52563125 \\approx 2\\,762\\,816\\text{ FCFA}$.',
          '2. Total versé $= 5 \\times 500\\,000 = 2\\,500\\,000\\text{ FCFA}$. Intérêts acquis $= 2\\,762\\,816 - 2\\,500\\,000 = 262\\,816\\text{ FCFA}$.'
        ],
        finalResult: '$V_5 \\approx 2\\,762\\,816\\text{ FCFA}$ dont $262\\,816\\text{ FCFA}$ d’intérêts.'
      },
      {
        id: 'bac-g-22-ex3',
        partLabel: 'Partie III · Économie générale',
        title: 'Financement des PME et formalisation du secteur informel au Sénégal',
        points: 7,
        intro: 'Au Sénégal, le secteur informel représente une part majeure des emplois urbains et ruraux, mais de nombreuses petites entreprises peinent à accéder au crédit bancaire classique.',
        questions: [
          { text: 'Expliquer le rôle économique et social du secteur informel dans les pays en développement.', bareme: '2,5 pts' },
          { text: 'Identifier deux obstacles principaux au financement bancaire des PME sénégalaises.', bareme: '2 pts' },
          { text: 'Proposer deux solutions concrètes favorisant l’inclusion financière et la formalisation progressive de ces entreprises.', bareme: '2,5 pts' }
        ],
        solutionSteps: [
          '1. Rôle du secteur informel : amortisseur social face au chômage des jeunes, fourniture de biens et services accessibles aux ménages modestes, apprentissage de métiers artisanaux et contribution notable à l’activité nationale.',
          '2. Obstacles au crédit bancaire : absence de comptabilité formelle (états financiers SYSCOHADA), manque de garanties réelles (titres fonciers), taux d’intérêt jugés élevés.',
          '3. Solutions : développement des institutions de microfinance et du mobile money (traçabilité des revenus), dispositifs publics de garantie et d’accompagnement (DER/FJ, FONGIP, ADEPME), et fiscalité simplifiée (contribution globale unique) incitant à la formalisation.'
        ],
        finalResult: 'Diagnostic du secteur informel, freins bancaires et leviers d’inclusion (microfinance, numérique, garanties publiques).'
      }
    ]
  )
];
