/**
 * Annales complètes BAC Terminale S2 — SVT (Sessions 2024 à 2020 · Sénégal)
 * Format : svt | Durée : 4 h 00 | Coef : 6 | Maîtrise des connaissances (8) + Compétences méthodologiques (12) = 20/20 pts
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const PEDIGREE_2024_SVG = `
<svg viewBox="0 0 340 165" width="340" height="165" role="img" aria-label="Arbre généalogique illustrant la transmission d'une maladie autosomale récessive" class="ar-svg-figure">
  <!-- Génération I : parents sains I1 (carré), I2 (rond) -->
  <rect x="108" y="20" width="24" height="24" fill="#FFFFFF" stroke="#0D244D" stroke-width="2" />
  <circle cx="220" cy="32" r="12" fill="#FFFFFF" stroke="#0D244D" stroke-width="2" />
  <line x1="132" y1="32" x2="208" y2="32" stroke="#0D244D" stroke-width="1.8" />
  <line x1="170" y1="32" x2="170" y2="74" stroke="#0D244D" stroke-width="1.8" />
  <line x1="85" y1="74" x2="255" y2="74" stroke="#0D244D" stroke-width="1.8" />
  <!-- Enfants II1 (sain), II2 (fille malade), II3 (garçon sain) -->
  <line x1="85" y1="74" x2="85" y2="100" stroke="#0D244D" stroke-width="1.8" />
  <line x1="170" y1="74" x2="170" y2="100" stroke="#0D244D" stroke-width="1.8" />
  <line x1="255" y1="74" x2="255" y2="100" stroke="#0D244D" stroke-width="1.8" />
  <rect x="73" y="100" width="24" height="24" fill="#FFFFFF" stroke="#0D244D" stroke-width="2" />
  <circle cx="170" cy="112" r="12" fill="#D94A2B" stroke="#0D244D" stroke-width="2" />
  <rect x="243" y="100" width="24" height="24" fill="#FFFFFF" stroke="#0D244D" stroke-width="2" />
  <text x="120" y="14" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0D244D">I1</text>
  <text x="220" y="14" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0D244D">I2</text>
  <text x="85" y="140" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0D244D">II1</text>
  <text x="170" y="140" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#D94A2B">II2 (malade)</text>
  <text x="255" y="140" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0D244D">II3</text>
  <text x="170" y="158" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="600" fill="#334155">Parents sains I1 × I2 → Fille malade II2 (drépanocytose)</text>
</svg>
`;

const makeS2Svt = (cfg) => ({
  id: `bac-s2-svt-${cfg.year}-officiel`,
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: cfg.year,
  coefficient: 6,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC S2 — SVT · Session ${cfg.year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description: cfg.description,
  exercises: cfg.exercises
});

export const BAC_S2_SVT_ARCHIVE = [
  makeS2Svt({
    year: 2024,
    description: 'Épreuve complète BAC S2 SVT (4h · Coef 6) : Brassages génétiques lors de la méiose (8 pts) + Génétique humaine — drépanocytose avec pedigree SVG (12 pts).',
    exercises: [
      {
        id: 's2-svt24-p1',
        partLabel: 'Partie I — Maîtrise des connaissances',
        title: 'Méiose et diversité génétique des gamètes',
        points: 8,
        questions: [
          { text: 'Expliquer le mécanisme du brassage intrachromosomique (crossing-over) en prophase I.', bareme: '4 pts' },
          { text: 'Expliquer le brassage interchromosomique en anaphase I et montrer comment ces deux brassages assurent l’unicité génétique des individus.', bareme: '4 pts' }
        ],
        solutionSteps: [
          '1. En prophase I, les chromosomes homologues s’apparient en bivalents et échangent des fragments de chromatides au niveau des chiasmas (crossing-over), créant de nouvelles combinaisons alléliques sur un même chromosome.',
          '2. En anaphase I, la migration aléatoire et indépendante de chaque chromosome homologue vers l’un ou l’autre pôle produit $2^n$ combinaisons chromosomiques possibles (soit $2^{23} > 8$ millions chez l’Homme). La fécondation amplifie encore cette diversité.'
        ],
        synthesisBox: 'Prophase I (crossing-over) + Anaphase I (ségrégation indépendante) + Fécondation aléatoire = diversité infinie des génotypes.'
      },
      {
        id: 's2-svt24-p2',
        partLabel: 'Partie II — Compétences méthodologiques',
        title: 'Génétique humaine — Transmission de la drépanocytose',
        points: 12,
        documents: [
          {
            label: 'Document 1',
            title: 'Arbre généalogique d’une famille sénégalaise suivie pour la drépanocytose',
            figureSvg: PEDIGREE_2024_SVG,
            figureCaption: 'Parents phénotypiquement sains I1 et I2 ayant une fille II2 atteinte de drépanocytose.'
          }
        ],
        questions: [
          { text: 'Déterminer si l’allèle responsable de la maladie ($S$) est dominant ou récessif par rapport à l’allèle normal ($A$). Justifier.', bareme: '4 pts' },
          { text: 'Démontrer si le gène est porté par un autosome ou par le chromosome sexuel $X$.', bareme: '4 pts' },
          { text: 'Écrire les génotypes des parents I1, I2 et de II2, puis calculer la probabilité que le couple ait un prochain enfant malade.', bareme: '4 pts' }
        ],
        docInterpretation: 'I1 et I2 sont sains mais ont une fille malade II2 : l’allèle morbide est masqué chez les parents donc récessif. Si le gène était porté par X, une fille malade ($X^S X^S$) devrait recevoir $X^S$ de son père I1 qui serait obligatoirement malade — or I1 est sain : la transmission est donc autosomale récessive.',
        solutionSteps: [
          '1. Allèle $S$ récessif car deux parents sains (I1, I2) donnent naissance à une enfant malade (II2).',
          '2. Gène autosomal (sur le chromosome 11) car une fille malade issue d’un père sain exclut une transmission récessive liée à X.',
          '3. Génotypes : I1 ($A//S$), I2 ($A//S$), II2 ($S//S$). Échiquier de croisement $A//S \\times A//S$ : $\\frac{1}{4}\\,A//A$, $\\frac{1}{2}\\,A//S$, $\\frac{1}{4}\\,S//S$. Probabilité d’un enfant malade $= \\frac{1}{4} = 25\\%$.'
        ],
        synthesisBox: 'Transmission autosomale récessive : parents hétérozygotes $A//S$ → risque de $25\\%$ à chaque grossesse.'
      }
    ]
  }),
  makeS2Svt({
    year: 2023,
    description: 'Épreuve complète BAC S2 SVT (4h · Coef 6) : Coopération cellulaire immunitaire (8 pts) + Action du VIH sur les lymphocytes T4 (12 pts).',
    exercises: [
      {
        id: 's2-svt23-p1',
        partLabel: 'Partie I — Maîtrise des connaissances',
        title: 'Coopération cellulaire dans la réponse immunitaire spécifique',
        points: 8,
        questions: [
          { text: 'Décrire les trois phases d’une réponse immunitaire adaptative (induction, amplification/différenciation, phase effectrice).', bareme: '4 pts' },
          { text: 'Préciser le rôle central des lymphocytes T4 (LT auxiliaires) et des interleukines.', bareme: '4 pts' }
        ],
        solutionSteps: [
          '1. Phase d’induction : reconnaissance de l’antigène par les LB et présentation via CMH par les CPA aux LT4/LT8. Phase d’amplification : prolifération clonale et différenciation en plasmocytes (RIMH) et LT cytotoxiques (RIMC). Phase effectrice : neutralisation par anticorps ou lyse cellulaire.',
          '2. Les LT4 activés sécrètent des interleukines (IL-2) indispensables à la multiplication et à la différenciation des LB et des LT8.'
        ],
        synthesisBox: 'Sans les LT4 (chefs d’orchestre sécrétant les interleukines), ni la RIMH ni la RIMC ne peuvent s’amplifier efficacement.'
      },
      {
        id: 's2-svt23-p2',
        partLabel: 'Partie II — Compétences méthodologiques',
        title: 'Évolution de l’infection par le VIH et déficience immunitaire',
        points: 12,
        documents: [
          {
            label: 'Document 1',
            title: 'Suivi biologique d’un patient infecté par le VIH sans traitement antirétroviral',
            dataTable: {
              headers: ['Années après infection', '0 (Primo-infection)', '1 an', '5 ans', '9 ans (SIDA)'],
              rows: [
                ['Taux de LT4 (cellules/mm³)', '1 000', '700', '420', '140'],
                ['Charge virale (copies/mL)', '100 000', '5 000', '25 000', '500 000'],
                ['Anticorps anti-VIH', 'Absents puis présents', 'Élevés', 'Élevés', 'En baisse']
              ]
            }
          }
        ],
        questions: [
          { text: 'Décrire l’évolution comparée du taux de LT4 et de la charge virale sur les 9 années.', bareme: '4 pts' },
          { text: 'Expliquer pourquoi les maladies opportunistes apparaissent lorsque le taux de LT4 chute sous $200/\\text{mm}^3$.', bareme: '4 pts' },
          { text: 'Expliquer le principe d’action des antirétroviraux (ARV) dans la prise en charge du VIH.', bareme: '4 pts' }
        ],
        docInterpretation: 'Le VIH infecte et détruit progressivement les LT4 (de 1000 à 140/mm³), provoquant l’effondrement des défenses immunitaires et l’explosion de la charge virale en phase SIDA.',
        solutionSteps: [
          '1. Après le pic de primo-infection, la réponse immunitaire contrôle partiellement le virus pendant la phase asymptomatique (1–5 ans), mais les LT4 diminuent inexorablement jusqu’à 140/mm³ tandis que la charge virale remonte à 500 000 copies/mL.',
          '2. Sous 200 LT4/mm³, la coopération immunitaire s’effondre : l’organisme ne peut plus combattre des microbes habituellement bénins (maladies opportunistes).',
          '3. Les ARV bloquent des enzymes clés du virus (transcriptase inverse, protéase), rendant la charge virale indétectable et restaurant le taux de LT4.'
        ],
        synthesisBox: 'Cible du VIH = LT4 (récepteur CD4) → Chute des LT4 → Immunodéficience → Traitements ARV bloquent la réplication virale.'
      }
    ]
  }),
  makeS2Svt({
    year: 2022,
    description: 'Épreuve complète BAC S2 SVT (4h · Coef 6) : Régulation hormonale du cycle sexuel féminin (8 pts) + Réflexe myotatique et potentiel d’action (12 pts).',
    exercises: [
      {
        id: 's2-svt22-p1',
        partLabel: 'Partie I — Maîtrise des connaissances',
        title: 'Régulation neuro-hormonale du cycle sexuel chez la femme',
        points: 8,
        questions: [
          { text: 'Préciser le rôle du complexe hypothalamo-hypophysaire (GnRH, FSH, LH) sur les ovaires au cours du cycle.', bareme: '4 pts' },
          { text: 'Expliquer les rétrocontrôles négatif et positif exercés par les œstrogènes et la progestérone.', bareme: '4 pts' }
        ],
        solutionSteps: [
          '1. L’hypothalamus sécrète la GnRH qui stimule l’hypophyse : la FSH assure la maturation folliculaire, et le pic de LH (J14) déclenche l’ovulation puis la formation du corps jaune.',
          '2. En début de phase folliculaire et en phase lutéale, les hormones ovariennes exercent un rétrocontrôle négatif. Juste avant J14, le taux élevé d’œstradiol exerce un rétrocontrôle positif provoquant le pic de LH.'
        ],
        synthesisBox: 'Hypothalamus (GnRH) → Hypophyse (FSH/LH) → Ovaires (Œstrogènes/Progestérone) → Utérus + Rétrocontrôles.'
      },
      {
        id: 's2-svt22-p2',
        partLabel: 'Partie II — Compétences méthodologiques',
        title: 'Codage du message nerveux et réflexe myotatique',
        points: 12,
        documents: [
          {
            label: 'Document 1',
            title: 'Fréquence des potentiels d’action enregistrés sur une fibre sensitive en fonction de l’étirement d’un muscle',
            dataTable: {
              headers: ['Masse suspendue au muscle (g)', '0', '20', '50', '100'],
              rows: [
                ['Amplitude d’un PA (mV)', '0', '100', '100', '100'],
                ['Fréquence des PA (PA/s)', '0', '18', '45', '85']
              ]
            }
          }
        ],
        questions: [
          { text: 'Analyser le tableau pour montrer que le message nerveux est codé en fréquence de potentiels d’action (loi du tout ou rien).', bareme: '6 pts' },
          { text: 'Expliquer l’organisation monosynaptique du réflexe myotatique (rôle du fuseau neuromusculaire et du motoneurone $\\alpha$).', bareme: '6 pts' }
        ],
        docInterpretation: 'Lorsque l’étirement augmente (de 20 g à 100 g), l’amplitude de chaque PA reste strictement constante (100 mV : loi du tout ou rien) tandis que leur fréquence passe de 18 à 85 PA/s.',
        solutionSteps: [
          '1. Dès que le seuil d’excitation est atteint, le PA a une amplitude constante (100 mV). L’intensité du stimulus est donc codée en modulation de fréquence des PA.',
          '2. Étirement → Fuseau neuromusculaire (récepteur) → Fibre Ia → Synapse unique dans la moelle épinière avec le motoneurone α → Contraction du même muscle (et relâchement de l’antagoniste via interneurone inhibiteur).'
        ],
        synthesisBox: 'Message nerveux = trains de PA d’amplitude constante codés en fréquence.'
      }
    ]
  }),
  makeS2Svt({
    year: 2021,
    description: 'Épreuve complète BAC S2 SVT (4h · Coef 6) : Régulation de la pression artérielle (8 pts) + Dihybridisme et liaison génétique (12 pts).',
    exercises: [
      {
        id: 's2-svt21-p1',
        partLabel: 'Partie I — Maîtrise des connaissances',
        title: 'Régulation nerveuse à court terme de la pression artérielle',
        points: 8,
        questions: [
          { text: 'Expliquer la boucle réflexe corrigant une hausse brutale de pression artérielle (barorécepteurs, nerfs de Cyon/Hering, centre bulbaire, nerf parasympathique X).', bareme: '8 pts' }
        ],
        solutionSteps: [
          '1. Hausse de PA → stimulation des barorécepteurs (sinus carotidien, crosse aortique) → augmentation de la fréquence des PA sur les nerfs sensitifs de Hering et Cyon → centre cardio-modérateur bulbaire activé → nerf parasympathique (pneumogastrique X) libère l’acétylcholine → bradycardie et vasodilatation → retour de la PA à la normale.'
        ],
        synthesisBox: 'Hypertension → Barorécepteurs → Nerfs Hering/Cyon → Bulbe → Nerf X (ACh) → Ralentissement cardiaque → Normotension.'
      },
      {
        id: 's2-svt21-p2',
        partLabel: 'Partie II — Compétences méthodologiques',
        title: 'Croisement test (Test-cross) et gènes indépendants vs liés',
        points: 12,
        documents: [
          {
            label: 'Document 1',
            title: 'Résultats d’un test-cross chez la drosophile (couleurs du corps et longueur des ailes)',
            dataTable: {
              headers: ['Phénotypes obtenus', '[Gris, Longues]', '[Ébène, Vestigiales]', '[Gris, Vestigiales]', '[Ébène, Longues]'],
              rows: [['Effectifs (Total = 1 000)', '415', '415', '85', '85']]
            }
          }
        ],
        questions: [
          { text: 'Les deux gènes sont-ils indépendants ou liés ? Justifier rigoureusement à partir des pourcentages observés.', bareme: '6 pts' },
          { text: 'Calculer le taux de recombinaison et en déduire la distance génétique en centimorgans (cM).', bareme: '6 pts' }
        ],
        docInterpretation: 'Si les gènes étaient indépendants, le test-cross donnerait 4 phénotypes équiprobables (25 % chacun). Ici on observe 83 % de phénotypes parentaux et 17 % de recombinés : les gènes sont liés avec crossing-over.',
        solutionSteps: [
          '1. Phénotypes parentaux $= 41,5\\% + 41,5\\% = 83\\% \\gg$ recombinés ($8,5\\% + 8,5\\% = 17\\%$) : les deux gènes sont liés (portés par la même paire de chromosomes) avec liaison partielle (crossing-over).',
          '2. Taux de recombinaison $= \\frac{85 + 85}{1\\,000} = 17\\%$, soit une distance génétique $d = 17\\text{ cM}$.'
        ],
        synthesisBox: 'Test-cross avec parentaux >> recombinés ⇒ gènes liés ; % recombinés = distance en cM (ici 17 cM).'
      }
    ]
  }),
  makeS2Svt({
    year: 2020,
    description: 'Épreuve complète BAC S2 SVT (4h · Coef 6) : Contraction musculaire et régénération de l’ATP (8 pts) + Contrôle hormonal de la glycémie (12 pts).',
    exercises: [
      {
        id: 's2-svt20-p1',
        partLabel: 'Partie I — Maîtrise des connaissances',
        title: 'Structure du sarcomère et voies de régénération de l’ATP musculaire',
        points: 8,
        questions: [
          { text: 'Expliquer le glissement des myofilaments d’actine et de myosine lors de la contraction (rôle de $\\text{Ca}^{2+}$ et de l’ATP).', bareme: '4 pts' },
          { text: 'Comparer les trois voies de régénération de l’ATP (phosphocréatine, fermentation lactique, respiration cellulaire).', bareme: '4 pts' }
        ],
        solutionSteps: [
          '1. Libération de $\\text{Ca}^{2+}$ par le réticulum sarcoplasmique → formation de ponts actine-myosine → hydrolyse de l’ATP provoquant le pivotement des têtes de myosine et le raccourcissement du sarcomère.',
          '2. Voie rapide anaérobie alactique (phosphocréatine, effort < 10 s), voie anaérobie lactique (glycolyse, 2 ATP/glucose, acide lactique), voie aérobie respiratoire (mitochondrie, ~36–38 ATP/glucose, effort d’endurance).'
        ],
        synthesisBox: 'Effort bref = phosphocréatine · Effort moyen intense = fermentation lactique · Endurance = respiration aérobie.'
      },
      {
        id: 's2-svt20-p2',
        partLabel: 'Partie II — Compétences méthodologiques',
        title: 'Expériences historiques de Claude Bernard (Foie lavé et fonction glycogénique)',
        points: 12,
        documents: [
          {
            label: 'Document 1',
            title: 'Résultats de l’expérience du foie lavé',
            text: 'Un foie frais est lavé à l’eau jusqu’à ce que l’eau sortante ne contienne plus de glucose. Abandonné 24 heures à température ambiante puis rincé à nouveau, l’eau de lavage contient à nouveau beaucoup de glucose.'
          }
        ],
        questions: [
          { text: 'Interpréter cette expérience et nommer la molécule de réserve stockée dans les hépatocytes.', bareme: '6 pts' },
          { text: 'Indiquer quelle hormone pancréatique stimule l’hydrolyse de cette réserve en cas d’hypoglycémie et nommer les cellules qui la sécrètent.', bareme: '6 pts' }
        ],
        docInterpretation: 'Le foie est capable de libérer du glucose à partir d’une réserve insoluble (glycogène) par glycogénolyse.',
        solutionSteps: [
          '1. Le foie stocke le glucose sous forme de glycogène insoluble (non entraîné par le premier lavage) puis l’hydrolyse en glucose soluble (glycogénolyse).',
          '2. En cas d’hypoglycémie, les cellules $\\alpha$ des îlots de Langerhans sécrètent le glucagon (hormone hyperglycémiante) qui stimule la glycogénolyse hépatique.'
        ],
        synthesisBox: 'Glucagon (cellules α) → Glycogénolyse hépatique → Hausse de la glycémie.'
      }
    ]
  })
];
