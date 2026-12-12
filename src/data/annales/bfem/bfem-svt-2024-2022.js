/**
 * Annales complètes BFEM 3ème — SVT (Sessions 2024, 2023, 2022 · Sénégal)
 * Format : svt | Durée : 1 h 30 | Coef : 2 | Partie I (Maîtrise des connaissances · 8 pts) + Partie II (Compétences méthodologiques · 12 pts)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const ANTIBODY_CURVE_2023_SVG = `
<svg viewBox="0 0 380 195" width="380" height="195" role="img" aria-label="Courbe du taux d'anticorps après 1re et 2e injection d'antigène" class="ar-svg-figure">
  <line x1="45" y1="158" x2="355" y2="158" stroke="#0D244D" stroke-width="1.8" />
  <line x1="45" y1="22" x2="45" y2="158" stroke="#0D244D" stroke-width="1.8" />
  <!-- 1re injection (J0) : réponse primaire -->
  <path d="M 45,156 L 85,156 Q 110,154 128,118 Q 145,86 162,124 Q 182,150 212,152" fill="none" stroke="#3B82F6" stroke-width="2.4" />
  <!-- 2e injection (J30) : réponse secondaire rapide et intense -->
  <path d="M 212,152 Q 222,148 232,68 Q 244,28 264,46 Q 295,72 348,88" fill="none" stroke="#D94A2B" stroke-width="2.6" />
  <!-- Repères injections -->
  <line x1="65" y1="158" x2="65" y2="164" stroke="#3B82F6" stroke-width="2" />
  <line x1="212" y1="158" x2="212" y2="164" stroke="#D94A2B" stroke-width="2" />
  <text x="200" y="186" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#334155">Temps (jours) — J0 (1re injection) · J30 (2e injection)</text>
  <text x="16" y="92" transform="rotate(-90 16 92)" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0D244D">Taux d'anticorps (u.a.)</text>
  <text x="145" y="84" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#1E3A8A">Réponse primaire</text>
  <text x="288" y="34" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#B6240E">Réponse secondaire</text>
  <text x="65" y="173" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#3B82F6">J0</text>
  <text x="212" y="173" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#D94A2B">J30</text>
</svg>
`;

export const BFEM_SVT_2024 = {
  id: 'bfem-svt-2024-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2024,
  coefficient: 2,
  durationMinutes: 90,
  durationLabel: '1 h 30',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — SVT · Session 2024',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète de SVT sur 20 points : Partie I (Maîtrise des connaissances — la vision et les défauts de l’œil) et Partie II (Compétences méthodologiques — excrétion urinaire et rôle du rein).',
  exercises: [
    {
      id: 'bfem-svt-24-p1',
      partLabel: 'Partie I — Maîtrise des connaissances',
      title: 'La vision : fonctionnement de l’œil et correction des anomalies',
      points: 8,
      intro: 'L’œil est l’organe sensoriel qui permet de percevoir les formes, les couleurs et les distances grâce à la formation d’images nettes sur la rétine.',
      questions: [
        { text: 'Citer les quatre milieux transparents traversés par la lumière de l’extérieur jusqu’à la rétine.', bareme: '2 pts' },
        { text: 'Expliquer le phénomène d’accommodation lorsque l’œil observe un objet proche (rôle du cristallin).', bareme: '3 pts' },
        { text: 'Comparer un œil myope et un œil hypermétrope (position de l’image par rapport à la rétine et type de verre correcteur).', bareme: '3 pts' }
      ],
      solutionSteps: [
        '1. Les 4 milieux transparents dans l’ordre : la cornée, l’humeur aqueuse, le cristallin et l’humeur vitrée.',
        '2. L’accommodation est la mise au point automatique de l’œil pour voir nettement de près : les muscles ciliaires se contractent, le cristallin se bombe (devient plus convergent), ce qui ramène l’image exactement sur la rétine.',
        '3. Œil myope : œil trop long ou trop convergent → l’image d’un objet éloigné se forme en avant de la rétine → correction par lentille divergente (biconcave). Œil hypermétrope : œil trop court ou pas assez convergent → l’image se forme en arrière de la rétine → correction par lentille convergente (biconvexe).'
      ],
      synthesisBox:
        'Trajet lumineux : Cornée → Humeur aqueuse → Cristallin (accommodation) → Humeur vitrée → Rétine (image renversée) → Nerf optique → Aire visuelle du cerveau.'
    },
    {
      id: 'bfem-svt-24-p2',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Rôle épurateur du rein et diagnostic médical par analyse d’urine',
      points: 12,
      intro: 'À l’hôpital régional de Kaolack, un médecin compare la composition du plasma sanguin et de l’urine définitive chez un sujet sain et chez un patient X souffrant de fatigue intense.',
      documents: [
        {
          label: 'Document 1',
          title: 'Comparaison de la composition du plasma et de l’urine (en g/L)',
          dataTable: {
            headers: ['Constituants (en g/L)', 'Plasma sanguin', 'Urine sujet sain', 'Urine patient X'],
            rows: [
              ['Eau', '900', '950', '950'],
              ['Protéines', '70', '0', '0'],
              ['Glucose', '1,0', '0', '8,5'],
              ['Urée', '0,3', '20', '19'],
              ['Acide urique', '0,03', '0,6', '0,55']
            ]
          },
          source: 'Adaptation pédagogique — Programme officiel SVT 3ème (Sénégal)'
        },
        {
          label: 'Document 2',
          title: 'Étapes de la formation de l’urine dans le néphron',
          text: 'Chaque rein contient environ un million de néphrons. L’urine se forme en trois étapes : (1) filtration glomérulaire (laisse passer eau, glucose, sels minéraux et déchets azotés, mais retient les grosses protéines), (2) réabsorption tubulaire (100 % du glucose est réabsorbé chez un sujet sain si la glycémie reste normale), (3) sécrétion tubulaire de certains déchets.'
        }
      ],
      questions: [
        { text: 'En comparant le plasma et l’urine du sujet sain (Document 1), classer les constituants en trois groupes : ceux présents uniquement dans le plasma, ceux présents dans les deux mais plus concentrés dans l’urine, et l’eau.', bareme: '3 pts' },
        { text: 'Expliquer, à l’aide du Document 2, pourquoi l’urine d’un sujet sain ne contient ni protéines ni glucose.', bareme: '4 pts' },
        { text: 'Identifier l’anomalie observée dans l’urine du patient X et nommer la maladie probable associée.', bareme: '3 pts' },
        { text: 'En déduire les deux rôles physiologiques essentiels du rein dans l’organisme.', bareme: '2 pts' }
      ],
      docInterpretation:
        'Chez le sujet sain, les protéines (70 g/L) et le glucose (1 g/L) sont totalement absents de l’urine, tandis que l’urée (20 g/L vs 0,3 g/L) et l’acide urique sont fortement concentrés. Chez le patient X, la présence anormale de glucose dans l’urine (glycosurie = 8,5 g/L) signale un excès de sucre dans le sang dépassant la capacité de réabsorption du rein.',
      solutionSteps: [
        '1. Uniquement dans le plasma : protéines et glucose. Présents dans les deux mais beaucoup plus concentrés dans l’urine : urée (×66) et acide urique (×20). Eau présente dans les deux milieux.',
        '2. Absence de protéines : molécules trop volumineuses pour traverser la barrière de filtration glomérulaire (rôle de filtre sélectif). Absence de glucose : bien que filtré, il est intégralement réabsorbé dans le sang au niveau du tubule rénal.',
        '3. Anomalie du patient X : présence de glucose dans l’urine (glycosurie = 8,5 g/L). Maladie probable : le diabète sucré.',
        '4. Rôles du rein : (1) rôle d’épuration (élimination des déchets azotés toxiques : urée, acide urique) ; (2) rôle de régulation du milieu intérieur (maintien constant du volume d’eau et des sels minéraux).'
      ],
      synthesisBox:
        'Le néphron filtre le plasma (barrière aux protéines), réabsorbe totalement le glucose chez le sujet sain et concentre les déchets azotés (urée, acide urique) dans l’urine.'
    }
  ]
};

export const BFEM_SVT_2023 = {
  id: 'bfem-svt-2023-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2023,
  coefficient: 2,
  durationMinutes: 90,
  durationLabel: '1 h 30',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — SVT · Session 2023',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète de SVT sur 20 points : Partie I (Respiration et échanges gazeux alvéolaires) et Partie II (Mémoire immunitaire — analyse de courbe SVG des anticorps).',
  exercises: [
    {
      id: 'bfem-svt-23-p1',
      partLabel: 'Partie I — Maîtrise des connaissances',
      title: 'La respiration et les échanges gazeux au niveau des poumons',
      points: 8,
      questions: [
        { text: 'Décrire le trajet de l’air inspiré depuis les fosses nasales jusqu’aux alvéoles pulmonaires.', bareme: '2,5 pts' },
        { text: 'Citer trois caractéristiques anatomiques des alvéoles pulmonaires qui en font une excellente surface d’échange.', bareme: '3 pts' },
        { text: 'Expliquer sous quelle forme le dioxygène est transporté par le sang des poumons vers les organes.', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. Trajet de l’air : fosses nasales → pharynx → larynx → trachée → bronches → bronchioles → alvéoles pulmonaires.',
        '2. Caractéristiques des alvéoles : très grand nombre (~300 millions, surface ~70–100 m²), paroi extrêmement fine, et très riche vascularisation par des capillaires sanguins.',
        '3. Le dioxygène diffuse de l’alvéole vers le sang et se fixe principalement sur l’hémoglobine ($\\text{Hb}$) contenue dans les globules rouges (hématies) pour former l’oxyhémoglobine ($\\text{HbO}_2$), de couleur rouge vif.'
      ],
      synthesisBox:
        'Au niveau alvéolo-capillaire : O₂ passe de l’alvéole vers le sang (fixation sur l’hémoglobine) et CO₂ passe du sang vers l’alvéole pour être expiré.'
    },
    {
      id: 'bfem-svt-23-p2',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Mémoire immunitaire et principe des rappels vaccinaux',
      points: 12,
      intro: 'On injecte à un animal un antigène X (anatoxine) au jour $J_0$, puis une seconde fois au jour $J_{30}$. On suit l’évolution du taux d’anticorps anti-X dans son plasma.',
      documents: [
        {
          label: 'Document 1',
          title: 'Évolution du taux d’anticorps anti-X après 1re et 2e injections',
          figureSvg: ANTIBODY_CURVE_2023_SVG,
          figureCaption: 'Courbe du taux plasmatique d’anticorps anti-X en fonction du temps (réponse primaire vs secondaire).'
        }
      ],
      questions: [
        { text: 'Décrire l’évolution du taux d’anticorps après la première injection (délai d’apparition, amplitude, durée).', bareme: '3,5 pts' },
        { text: 'Comparer cette réponse primaire à la réponse secondaire obtenue après la deuxième injection à $J_{30}$.', bareme: '4 pts' },
        { text: 'Expliquer le rôle des cellules immunitaires responsables de cette différence et justifier l’intérêt médical des rappels vaccinaux.', bareme: '4,5 pts' }
      ],
      docInterpretation:
        'Après la 1re injection ($J_0$), le taux d’anticorps reste nul pendant ~5 jours, puis augmente modérément et redescend lentement. Après la 2e injection ($J_{30}$), la production d’anticorps est quasi immédiate, beaucoup plus intense (pic très élevé) et persiste durablement.',
      solutionSteps: [
        '1. Réponse primaire ($J_0$) : temps de latence de plusieurs jours, amplitude modeste et décroissance progressive.',
        '2. Réponse secondaire ($J_{30}$) : délai très court (quasi immédiat), production massive d’anticorps (très forte amplitude) et maintien durable à un taux protecteur.',
        '3. Explication : lors du premier contact, l’organisme forme des lymphocytes B mémoire spécifiques de l’antigène X. Lors du rappel ($J_{30}$), ces cellules mémoire reconnaissent immédiatement l’antigène et se multiplient très vite en plasmocytes sécréteurs d’anticorps. C’est pourquoi les rappels vaccinaux renforcent et prolongent l’immunité.'
      ],
      synthesisBox:
        '1er contact → Formation de lymphocytes mémoire (réponse primaire lente) → Rappel vaccinal → Réponse secondaire immédiate, massive et durable.'
    }
  ]
};

export const BFEM_SVT_2022 = {
  id: 'bfem-svt-2022-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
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
  title: 'Annales du BFEM — SVT · Session 2022',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète de SVT sur 20 points : Partie I (Tectonique des plaques : dorsales et subduction) et Partie II (Action de l’alcool sur le système nerveux et sécurité routière).',
  exercises: [
    {
      id: 'bfem-svt-22-p1',
      partLabel: 'Partie I — Maîtrise des connaissances',
      title: 'Tectonique des plaques : divergence et convergence lithosphériques',
      points: 8,
      questions: [
        { text: 'Définir une plaque lithosphérique et préciser sur quelle couche moins rigide elle se déplace.', bareme: '2,5 pts' },
        { text: 'Expliquer ce qui se passe au niveau d’une dorsale océanique (zone de divergence).', bareme: '2,5 pts' },
        { text: 'Expliquer le phénomène de subduction au niveau d’une fosse océanique et citer deux conséquences géologiques.', bareme: '3 pts' }
      ],
      solutionSteps: [
        '1. Une plaque lithosphérique est un vaste fragment rigide de la surface terrestre (croûte + partie supérieure du manteau) qui se déplace lentement (quelques cm/an) sur l’asthénosphère ductile.',
        '2. Au niveau d’une dorsale océanique, deux plaques s’écartent (divergence) : du magma remonte, refroidit et forme en continu de la nouvelle croûte océanique (expansion des fonds océaniques).',
        '3. Lors d’une subduction (convergence), la plaque océanique plus dense plonge sous une plaque continentale (ou océanique moins dense). Conséquences : séismes profonds, volcanisme explosif et formation de chaînes de montagnes.'
      ],
      synthesisBox:
        'Dorsale = divergence (création de lithosphère océanique) · Fosse de subduction = convergence (disparition de lithosphère, séismes et volcanisme).'
    },
    {
      id: 'bfem-svt-22-p2',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Effets de l’alcool sur le système nerveux et la sécurité routière',
      points: 12,
      intro: 'Dans le cadre d’une campagne de prévention routière sur l’axe Dakar–Thiès, on mesure le temps de réaction d’un conducteur roulant à $72\\text{ km/h}$ ($20\\text{ m/s}$) selon son taux d’alcoolémie.',
      documents: [
        {
          label: 'Document 1',
          title: 'Temps de réaction et distance parcourue avant freinage à 72 km/h (20 m/s)',
          dataTable: {
            headers: ['Alcoolémie (g/L de sang)', '0,0', '0,5', '0,8', '1,2'],
            rows: [
              ['Temps de réaction (s)', '0,8', '1,2', '1,6', '2,4'],
              ['Distance parcourue avant freinage (m)', '16', '24', '32', '48']
            ]
          },
          source: 'Adaptation pédagogique — Prévention routière & SVT 3ème'
        },
        {
          label: 'Document 2',
          title: 'Mode d’action de l’alcool sur le cerveau',
          text: 'L’alcool passe rapidement dans le sang puis atteint l’encéphale où il perturbe la transmission des messages nerveux au niveau des synapses : il ralentit les réflexes, rétrécit le champ visuel et altère l’appréciation des distances.'
        }
      ],
      questions: [
        { text: 'Décrire l’évolution du temps de réaction lorsque l’alcoolémie passe de $0,0$ à $1,2\\text{ g/L}$.', bareme: '3 pts' },
        { text: 'Expliquer pourquoi un conducteur ayant $1,2\\text{ g/L}$ d’alcool dans le sang parcourt $32\\text{ m}$ de plus avant même d’appuyer sur la pédale de frein.', bareme: '3 pts' },
        { text: 'À l’aide du Document 2, expliquer à l’échelle cellulaire (synapses) comment l’alcool provoque cet allongement du temps de réaction.', bareme: '3,5 pts' },
        { text: 'Citer deux autres substances ou comportements qui perturbent le fonctionnement du système nerveux.', bareme: '2,5 pts' }
      ],
      docInterpretation:
        'Le temps de réaction triple lorsque l’alcoolémie passe de $0$ à $1,2\\text{ g/L}$ (de $0,8\\text{ s}$ à $2,4\\text{ s}$), faisant passer la distance de réaction de $16\\text{ m}$ à $48\\text{ m}$ ($+32\\text{ m}$), ce qui multiplie gravement le risque de collision.',
      solutionSteps: [
        '1. Le temps de réaction augmente fortement avec l’alcoolémie : il passe de $0,8\\text{ s}$ (à jeun) à $1,2\\text{ s}$ ($0,5\\text{ g/L}$), $1,6\\text{ s}$ ($0,8\\text{ g/L}$) et $2,4\\text{ s}$ ($1,2\\text{ g/L}$), soit 3 fois plus long.',
        '2. À $20\\text{ m/s}$, $d = v \\times t$ : $20 \\times 2,4 = 48\\text{ m}$ contre $20 \\times 0,8 = 16\\text{ m}$, soit $32\\text{ m}$ supplémentaires parcourus avant même le début du freinage.',
        '3. L’alcool perturbe la libération et la réception des neurotransmetteurs au niveau des synapses du système nerveux central, ralentissant l’intégration cérébrale et la commande motrice.',
        '4. Autres facteurs perturbateurs : drogues (cannabis, stupéfiants), manque de sommeil / fatigue intense, ou usage du téléphone au volant.'
      ],
      synthesisBox:
        'L’alcool perturbe la transmission synaptique → allongement du temps de réaction → augmentation dangereuse de la distance d’arrêt.'
    }
  ]
};
