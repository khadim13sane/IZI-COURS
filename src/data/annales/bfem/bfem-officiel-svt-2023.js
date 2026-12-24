/**
 * Annale officielle du BFEM — SVT · Session 2023 (1er groupe · Sénégal)
 * Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Format AnnalesReader DaradjiSN : appariement en tableau, questions 3 niveaux + barèmes,
 * schéma vectoriel SVG du gradient géothermique + documents officiels SENPROF et corrigé détaillé.
 */

const COURBE_GEOTHERME_2023_SVG = `
<svg viewBox="0 0 390 250" width="390" height="250" role="img" aria-label="Graphique de l'évolution de la température des roches en fonction de la profondeur de 10 km à 100 km" class="ar-svg-figure">
  <!-- Origine (52, 204), échelle : 10 km = 30 px (x: 0..100 -> 52..352), 200 °C = 28 px (y: 0..1200 -> 204..36) -->
  <g stroke="#E2E8F0" stroke-width="1">
    <line x1="82" y1="30" x2="82" y2="204" />
    <line x1="112" y1="30" x2="112" y2="204" />
    <line x1="142" y1="30" x2="142" y2="204" />
    <line x1="172" y1="30" x2="172" y2="204" />
    <line x1="202" y1="30" x2="202" y2="204" />
    <line x1="232" y1="30" x2="232" y2="204" />
    <line x1="262" y1="30" x2="262" y2="204" />
    <line x1="292" y1="30" x2="292" y2="204" />
    <line x1="322" y1="30" x2="322" y2="204" />
    <line x1="352" y1="30" x2="352" y2="204" />
    <line x1="52" y1="176" x2="360" y2="176" />
    <line x1="52" y1="148" x2="360" y2="148" />
    <line x1="52" y1="120" x2="360" y2="120" />
    <line x1="52" y1="92" x2="360" y2="92" />
    <line x1="52" y1="64" x2="360" y2="64" />
    <line x1="52" y1="36" x2="360" y2="36" />
  </g>

  <!-- Axes -->
  <line x1="52" y1="204" x2="370" y2="204" stroke="#0D244D" stroke-width="1.8" />
  <line x1="52" y1="204" x2="52" y2="20" stroke="#0D244D" stroke-width="1.8" />
  <polygon points="370,204 362,200 362,208" fill="#0D244D" />
  <polygon points="52,20 48,28 56,28" fill="#0D244D" />

  <!-- Courbe T(P) : (10,200)=(82,176), (20,400)=(112,148), (40,600)=(172,120), (60,800)=(232,92), (80,1000)=(292,64), (100,1200)=(352,36) -->
  <polyline points="82,176 112,148 172,120 232,92 292,64 352,36" fill="none" stroke="#D94A2B" stroke-width="2.4" />
  <g fill="#D94A2B">
    <circle cx="82" cy="176" r="3.5" />
    <circle cx="112" cy="148" r="3.5" />
    <circle cx="172" cy="120" r="3.5" />
    <circle cx="232" cy="92" r="3.5" />
    <circle cx="292" cy="64" r="3.5" />
    <circle cx="352" cy="36" r="3.5" />
  </g>

  <!-- Lectures graphiques à 30 km (500 °C -> (142,134)) et 50 km (700 °C -> (202,106)) -->
  <line x1="142" y1="204" x2="142" y2="134" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="4,3" />
  <line x1="52" y1="134" x2="142" y2="134" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="4,3" />
  <circle cx="142" cy="134" r="3.5" fill="#0F766E" />

  <line x1="202" y1="204" x2="202" y2="106" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="4,3" />
  <line x1="52" y1="106" x2="202" y2="106" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="4,3" />
  <circle cx="202" cy="106" r="3.5" fill="#0F766E" />

  <!-- Graduations X -->
  <g font-family="Sora, sans-serif" font-size="9.5" fill="#475569" text-anchor="middle">
    <text x="52" y="218">0</text>
    <text x="82" y="218">10</text>
    <text x="112" y="218">20</text>
    <text x="142" y="218" fill="#0F766E" font-weight="700">30</text>
    <text x="172" y="218">40</text>
    <text x="202" y="218" fill="#0F766E" font-weight="700">50</text>
    <text x="232" y="218">60</text>
    <text x="292" y="218">80</text>
    <text x="352" y="218">100</text>
  </g>
  <!-- Graduations Y -->
  <g font-family="Sora, sans-serif" font-size="9.5" fill="#475569" text-anchor="end">
    <text x="46" y="180">200</text>
    <text x="46" y="152">400</text>
    <text x="46" y="124">600</text>
    <text x="46" y="96">800</text>
    <text x="46" y="68">1000</text>
    <text x="46" y="40">1200</text>
  </g>

  <text x="366" y="232" text-anchor="end" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#0D244D">Profondeur (km)</text>
  <text x="58" y="26" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#0D244D">T (°C)</text>
  <text x="205" y="244" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#0F766E">Lectures : à 30 km → 500 °C · à 50 km → 700 °C</text>
</svg>
`;

export const BFEM_OFFICIEL_SVT_2023 = {
  id: 'bfem-officiel-svt-2023',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2023,
  sessionLabel: 'Session 2023 · 1er groupe',
  statusLabel: 'Sujet officiel PrépaBFEM · Corrigé détaillé',
  title: 'SVT — BFEM 2023 (1er groupe · PrépaBFEM)',
  durationMinutes: 90,
  durationLabel: '1 h 30',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_SVT_2023.html',
  description:
    'Épreuve officielle complète du BFEM 2023 (1er groupe · 1 h 30 · Coef. 2) : Partie I (Maîtrise des connaissances — appariement 10 notions — 5 pts) et Partie II (Compétences méthodologiques : effort musculaire — 8 pts ; métamorphisme et gradient géothermique — 7 pts).',
  exercises: [
    {
      id: 'bfem-officiel-svt-2023-ex1',
      partLabel: 'Partie I — Maîtrise des connaissances',
      title: 'Exercice 1 : Appariement de notions clés de SVT',
      points: 5,
      pointsLabel: '5 points',
      intro:
        'Relier sur la copie, sous forme de paires, chaque lettre de la liste 1 au chiffre correspondant de la liste 2 (exemple : K-12).',
      dataTable: {
        headers: ['Liste 1 (Notions)', 'Liste 2 (Définitions)'],
        rows: [
          ['A — Phagocyte', '1 — Étape du cycle des roches'],
          ['B — Inflammation', '2 — Bombement de la face antérieure du cristallin'],
          ['C — Sédimentation', '3 — Réponse immunitaire non spécifique'],
          ['D — Antigène', '4 — Passage de certaines substances du plasma au néphron'],
          ['E — Antibiotique', '5 — Micro-organisme capable de transformer le glucose en alcool'],
          ['F — Courant de convection', '6 — Déplacement circulaire de magma dû à la variation de température'],
          ['G — Ferment', '7 — Renflement de la racine postérieure du nerf rachidien'],
          ['H — Accommodation', '8 — Cellule immunitaire capable d’attaquer différents microbes'],
          ['I — Filtration', '9 — Élément qui déclenche une réponse immunitaire'],
          ['J — Ganglion spinal', '10 — Substance chimique bloquant la multiplication bactérienne']
        ]
      },
      questions: [
        {
          num: '1)',
          text: 'Former les 10 paires exactes associant chaque lettre ($A$ à $J$) au chiffre correspondant ($1$ à $10$).',
          bareme: '5 pts'
        }
      ],
      solutionTable: {
        headers: ['Paire', 'Notion', 'Définition associée'],
        rows: [
          ['A – 8', 'Phagocyte', 'Cellule immunitaire capable d’attaquer différents microbes'],
          ['B – 3', 'Inflammation', 'Réponse immunitaire non spécifique'],
          ['C – 1', 'Sédimentation', 'Étape du cycle des roches'],
          ['D – 9', 'Antigène', 'Élément qui déclenche une réponse immunitaire'],
          ['E – 10', 'Antibiotique', 'Substance chimique bloquant la multiplication bactérienne'],
          ['F – 6', 'Courant de convection', 'Déplacement circulaire de magma dû à la variation de température'],
          ['G – 5', 'Ferment', 'Micro-organisme capable de transformer le glucose en alcool'],
          ['H – 2', 'Accommodation', 'Bombement de la face antérieure du cristallin'],
          ['I – 4', 'Filtration', 'Passage de certaines substances du plasma au néphron'],
          ['J – 7', 'Ganglion spinal', 'Renflement de la racine postérieure du nerf rachidien']
        ]
      },
      finalResult: 'A-8 · B-3 · C-1 · D-9 · E-10 · F-6 · G-5 · H-2 · I-4 · J-7 (0,5 pt par paire).'
    },
    {
      id: 'bfem-officiel-svt-2023-ex2',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Exercice 2 : Effets de l’activité musculaire sur l’organisme',
      points: 8,
      pointsLabel: '8 points',
      intro:
        'L’activité musculaire provoque un changement de plusieurs paramètres physiologiques. On se propose d’étudier ses effets sur le rythme respiratoire, la fréquence cardiaque et la température corporelle à partir des 4 documents officiels ci-dessous.',
      images: [
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/volumedioxygene_B2023_1.png',
          alt: 'Document 1 — Volume de dioxygène consommé pendant l’effort physique puis la récupération (BFEM 2023)'
        },
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/frequencecoeur_B2023_1.png',
          alt: 'Document 2 — Évolution de la fréquence cardiaque pendant l’effort puis la récupération (BFEM 2023)'
        },
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/temperature_B2023_1.png',
          alt: 'Document 3 — Évolution de la température corporelle avant, pendant l’effort et à la récupération (BFEM 2023)'
        },
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/evoresfrecoeur_1.png',
          alt: 'Document 4 — Échanges et utilisation du dioxygène et des nutriments par le muscle (BFEM 2023)'
        }
      ],
      questions: [
        {
          num: '1)',
          text: 'Le document 1 présente le volume de dioxygène consommé par un individu pendant un effort physique, puis pendant la récupération.',
          subs: [
            { num: 'a)', text: 'Décrire l’évolution du volume de dioxygène consommé.', bareme: '1 pt' },
            { num: 'b)', text: 'En déduire l’effet de l’effort physique sur le rythme respiratoire.', bareme: '1 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Le document 2 indique l’évolution de la fréquence cardiaque pendant un effort physique, puis pendant la récupération.',
          subs: [
            { num: 'a)', text: 'Décrire l’évolution de la fréquence cardiaque.', bareme: '1 pt' },
            { num: 'b)', text: 'En déduire l’effet de l’effort physique sur la fréquence cardiaque.', bareme: '1 pt' }
          ]
        },
        {
          num: '3)',
          text: 'À partir du document 3, indiquer l’effet de l’effort physique sur la température corporelle.',
          bareme: '1,5 pt'
        },
        {
          num: '4)',
          text: 'À partir des informations fournies par le document 4 et des réponses précédentes, expliquer l’évolution du rythme respiratoire, de la fréquence cardiaque et de la température du corps pendant un effort physique.',
          bareme: '2,5 pts'
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 2',
          points: '8 points',
          items: [
            {
              ref: '1) a)',
              bareme: '1 pt',
              body: 'Au début de l’effort, le volume de dioxygène consommé augmente rapidement puis se stabilise à un plateau élevé pendant l’effort. Pendant la récupération, ce volume diminue progressivement pour revenir à sa valeur de repos.'
            },
            {
              ref: '1) b)',
              bareme: '1 pt',
              body: 'L’effort physique **augmente** le rythme respiratoire afin d’apporter davantage de dioxygène à l’organisme.'
            },
            {
              ref: '2) a)',
              bareme: '1 pt',
              body: 'La fréquence cardiaque augmente nettement pendant l’effort physique. Pendant la récupération, elle diminue progressivement pour revenir vers sa valeur initiale de repos.'
            },
            {
              ref: '2) b)',
              bareme: '1 pt',
              body: 'L’effort physique **augmente** la fréquence cardiaque.'
            },
            {
              ref: '3)',
              bareme: '1,5 pt',
              body: 'Le document 3 montre que pendant l’effort physique, la température corporelle s’élève (au-dessus de $37^\\circ\\text{C}$) puis redescend à la récupération : l’effort physique **augmente** donc la température corporelle.'
            },
            {
              ref: '4)',
              bareme: '2,5 pts',
              body: 'Le document 4 montre que le muscle utilise le **dioxygène** et le **glucose** (nutriments) apportés par le sang pour produire de l’**énergie** (respiration cellulaire). Une partie de cette énergie assure la contraction musculaire et une autre partie est dissipée sous forme de **chaleur**.\nPendant un effort physique, les besoins énergétiques des muscles augmentent fortement : le **rythme respiratoire** augmente pour capter plus de dioxygène, la **fréquence cardiaque** augmente pour accélérer le transport sanguin du dioxygène et du glucose vers les muscles, et l’accroissement de la production d’énergie libère davantage de chaleur, ce qui entraîne l’**élévation de la température corporelle**.'
            }
          ]
        }
      ]
    },
    {
      id: 'bfem-officiel-svt-2023-ex3',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Exercice 3 : Métamorphisme et gradient géothermique',
      points: 7,
      pointsLabel: '7 points',
      intro:
        'Le métamorphisme désigne l’ensemble des transformations subies à l’état solide par une roche sous l’effet essentiellement de la température et de la pression. Le tableau ci-dessous indique la température des roches en fonction de la profondeur.',
      dataTable: {
        headers: ['Profondeur (en km)', '10', '20', '40', '60', '80', '100'],
        rows: [['Température (en °C)', '200', '400', '600', '800', '1000', '1200']]
      },
      figureSvg: COURBE_GEOTHERME_2023_SVG,
      figureCaption: 'Courbe d’évolution de la température des roches en fonction de la profondeur (avec lectures à $30\\text{ km}$ et $50\\text{ km}$).',
      images: [
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/roches_B2023_1.png',
          alt: 'Document 5 — Domaines de transformation des roches (diagénèse, métamorphisme, anatexie) — BFEM 2023'
        }
      ],
      questions: [
        {
          num: '1)',
          text: 'Construire le graphique de l’évolution de la température des roches en fonction de la profondeur. Échelle : $1\\text{ cm} \\to 10\\text{ km}$ en abscisse et $1\\text{ cm} \\to 100^\\circ\\text{C}$ en ordonnée.',
          bareme: '2 pts'
        },
        {
          num: '2)',
          text: 'Décrire le graphique puis tirer une conclusion.',
          bareme: '1,5 pt'
        },
        {
          num: '3)',
          text: 'Utiliser le graphique pour déterminer les températures des roches aux profondeurs de $30\\text{ km}$ et $50\\text{ km}$.',
          bareme: '1,5 pt'
        },
        {
          num: '4)',
          text: 'Utiliser les valeurs trouvées à la question 3 et le document 5 ci-dessus pour déterminer le domaine dans lequel se trouvent les roches à $30\\text{ km}$ et à $50\\text{ km}$.',
          bareme: '2 pts'
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 3',
          points: '7 points',
          items: [
            {
              ref: '1)',
              bareme: '2 pts',
              body: 'Voir le graphique vectoriel ci-dessus : profondeur (en $\\text{km}$) en abscisse, température (en $^\\circ\\text{C}$) en ordonnée, avec les 6 points placés et reliés.'
            },
            {
              ref: '2)',
              bareme: '1,5 pt',
              body: '**Description** : lorsque la profondeur passe de $10\\text{ km}$ à $100\\text{ km}$, la température des roches passe de $200^\\circ\\text{C}$ à $1\\,200^\\circ\\text{C}$.\n**Conclusion** : la température des roches **augmente avec la profondeur** (gradient géothermique).'
            },
            {
              ref: '3)',
              bareme: '1,5 pt',
              body: 'Par lecture graphique :\n• À $30\\text{ km}$ de profondeur : **$T = 500^\\circ\\text{C}$**.\n• À $50\\text{ km}$ de profondeur : **$T = 700^\\circ\\text{C}$**.'
            },
            {
              ref: '4)',
              bareme: '2 pts',
              body: 'D’après le document 5 :\n• À $30\\text{ km}$ ($500^\\circ\\text{C}$), les roches se trouvent dans le domaine du **métamorphisme**.\n• À $50\\text{ km}$ ($700^\\circ\\text{C}$), les roches se trouvent dans le domaine de l’**anatexie** (fusion partielle / magmatisme).'
            }
          ]
        }
      ],
      finalResult: 'À $30\\text{ km}$ : $500^\\circ\\text{C}$ (métamorphisme) · À $50\\text{ km}$ : $700^\\circ\\text{C}$ (anatexie).'
    }
  ]
};
