/**
 * Annale officielle du BFEM — SVT · Session 2020 (1er groupe · Sénégal)
 * Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Format AnnalesReader DaradjiSN : tableau expérimental, questions 3 niveaux + barèmes,
 * schéma vectoriel SVG de l'arc réflexe (grenouille C) + documents officiels levures et corrigé détaillé.
 */

const ARC_REFLEXE_GRENOUILLE_2020_SVG = `
<svg viewBox="0 0 400 205" width="400" height="205" role="img" aria-label="Schéma annoté du trajet de l'influx nerveux dans l'arc réflexe médullaire chez la grenouille C" class="ar-svg-figure">
  <!-- Boîtes des 5 organes -->
  <rect x="14" y="24" width="112" height="44" rx="8" fill="rgba(15, 118, 110, 0.1)" stroke="#0F766E" stroke-width="2" />
  <text x="70" y="43" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0F766E">Peau patte gauche</text>
  <text x="70" y="58" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" fill="#334155">(Récepteur)</text>

  <rect x="152" y="76" width="110" height="48" rx="8" fill="rgba(109, 40, 217, 0.1)" stroke="#6D28D9" stroke-width="2" />
  <text x="207" y="97" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#6D28D9">Moelle épinière</text>
  <text x="207" y="112" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" fill="#334155">(Centre nerveux)</text>

  <rect x="14" y="132" width="112" height="44" rx="8" fill="rgba(217, 74, 43, 0.1)" stroke="#D94A2B" stroke-width="2" />
  <text x="70" y="151" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#D94A2B">Muscles patte G</text>
  <text x="70" y="166" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" fill="#334155">(Effecteur)</text>

  <!-- Flèche sensitive (centripète) -->
  <path d="M 126 46 L 207 46 L 207 74" fill="none" stroke="#0F766E" stroke-width="2.2" />
  <polygon points="207,76 202,66 212,66" fill="#0F766E" />
  <text x="220" y="38" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#0F766E">Nerf sciatique gauche</text>
  <text x="220" y="52" font-family="Sora, sans-serif" font-size="9" fill="#0F766E">(fibres sensitives · influx centripète)</text>

  <!-- Flèche motrice (centrifuge) -->
  <path d="M 207 124 L 207 154 L 128 154" fill="none" stroke="#D94A2B" stroke-width="2.2" />
  <polygon points="126,154 136,149 136,159" fill="#D94A2B" />
  <text x="220" y="148" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#D94A2B">Nerf sciatique gauche</text>
  <text x="220" y="162" font-family="Sora, sans-serif" font-size="9" fill="#D94A2B">(fibres motrices · influx centrifuge)</text>

  <!-- Légende -->
  <text x="200" y="196" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#0D244D">Arc réflexe médullaire chez la grenouille C (retrait de la patte postérieure gauche)</text>
</svg>
`;

export const BFEM_OFFICIEL_SVT_2020 = {
  id: 'bfem-officiel-svt-2020',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2020,
  sessionLabel: 'Session 2020 · 1er groupe',
  statusLabel: 'Sujet officiel PrépaBFEM · Corrigé détaillé',
  title: 'SVT — BFEM 2020 (1er groupe · PrépaBFEM)',
  durationMinutes: 90,
  durationLabel: '1 h 30',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_SVT_2020.html',
  description:
    'Épreuve officielle complète du BFEM 2020 (1er groupe · 1 h 30 · Coef. 2) : Partie I (Maîtrise des connaissances — Vrai/Faux, corrections et trajet de l’air — 6 pts) et Partie II (Compétences méthodologiques : réflexes chez la grenouille — 7 pts ; respiration et fermentation des levures — 7 pts).',
  exercises: [
    {
      id: 'bfem-officiel-svt-2020-ex1',
      partLabel: 'Partie I — Maîtrise des connaissances',
      title: 'Exercice 1 : Réflexes, respiration et appareil urinaire',
      points: 6,
      pointsLabel: '6 points',
      questions: [
        {
          num: '1)',
          text: 'Relever sur la copie les lettres qui désignent les affirmations vraies d’une part et celles qui désignent les affirmations fausses d’autre part :',
          subs: [
            { num: 'a.', text: 'Dans un réflexe, il y a toujours l’intervention d’un centre nerveux.', bareme: '0,4 pt' },
            { num: 'b.', text: 'La toxémie est l’accumulation de toxines dans le sang.', bareme: '0,4 pt' },
            { num: 'c.', text: 'L’énergie produite par la fermentation est moins importante que celle produite par la respiration.', bareme: '0,4 pt' },
            { num: 'd.', text: 'L’accommodation est l’effort que l’œil effectue pour diminuer la convergence du cristallin.', bareme: '0,4 pt' },
            { num: 'e.', text: 'La rougeur est un signe de la réaction inflammatoire.', bareme: '0,4 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Parmi les affirmations suivantes, relever la lettre de la seule affirmation exacte et corriger les trois affirmations inexactes :',
          subs: [
            { num: 'a.', text: 'Les uretères transportent l’urine des reins à la vessie.', bareme: '0,5 pt' },
            { num: 'b.', text: 'L’inspiration et l’expiration sont des phénomènes actifs.', bareme: '0,5 pt' },
            { num: 'c.', text: 'Le muscle ne consomme de l’énergie que lorsqu’il est en activité.', bareme: '0,5 pt' },
            { num: 'd.', text: 'L’urine contient normalement du glucose, de l’eau et de l’acide urique.', bareme: '0,5 pt' }
          ]
        },
        {
          num: '3)',
          text: 'Indiquer dans l’ordre, en utilisant les lettres ($a, b, c, d, e$), le trajet suivi par l’air inspiré :\na. Bronches · b. Alvéoles pulmonaires · c. Fosses nasales · d. Trachée artère · e. Bronchioles.',
          bareme: '2 pts'
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 1',
          points: '6 points',
          items: [
            {
              ref: '1)',
              bareme: '2 pts',
              body: '• **Affirmations vraies** : **a**, **b**, **c**, **e**.\n• **Affirmation fausse** : **d** (l’accommodation **augmente** la convergence du cristallin pour voir net de près).'
            },
            {
              ref: '2)',
              bareme: '2 pts',
              body: '• **Affirmation exacte** : **a**.\n• **Corrections** :\n  – b. L’inspiration est un phénomène actif, mais l’expiration normale est un phénomène **passif**.\n  – c. Le muscle consomme de l’énergie **même au repos** (davantage en activité).\n  – d. L’urine normale **ne contient pas de glucose** (elle contient de l’eau, des sels minéraux, de l’urée et de l’acide urique).'
            },
            {
              ref: '3)',
              bareme: '2 pts',
              body: 'Trajet de l’air inspiré : **c → d → a → e → b** (Fosses nasales → Trachée artère → Bronches → Bronchioles → Alvéoles pulmonaires).'
            }
          ]
        }
      ]
    },
    {
      id: 'bfem-officiel-svt-2020-ex2',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Exercice 2 : Système nerveux et réflexes chez la grenouille',
      points: 7,
      pointsLabel: '7 points',
      intro: 'Un laborantin réalise des expériences sur 5 grenouilles A, B, C, D et E. Le tableau ci-dessous présente les conditions expérimentales.',
      dataTable: {
        headers: ['Grenouille', 'Conditions expérimentales'],
        rows: [
          ['A', 'Encéphale détruit'],
          ['B', 'Encéphale et moelle épinière détruits'],
          ['C', 'Encéphale détruit et nerf sciatique droit sectionné (coupé)'],
          ['D', 'Encéphale détruit et anesthésie de la patte postérieure gauche'],
          ['E', 'Grenouille intacte']
        ]
      },
      figureSvg: ARC_REFLEXE_GRENOUILLE_2020_SVG,
      figureCaption: 'Schéma annoté du trajet de l’influx nerveux lors du retrait réflexe de la patte gauche chez la grenouille C.',
      questions: [
        {
          num: '1)',
          text: 'À l’approche du laborantin, l’une des grenouilles s’enfuit. De quelle grenouille s’agit-il ? Quel type d’acte a-t-elle réalisé ? Justifier.',
          bareme: '2 pts'
        },
        {
          num: '2)',
          text: 'Le laborantin excite la patte postérieure gauche de chacune des 4 autres grenouilles. Les grenouilles A et C la retirent brusquement.',
          subs: [
            { num: 'a)', text: 'De quel type de réaction s’agit-il ?', bareme: '1 pt' },
            { num: 'b)', text: 'Par un raisonnement, expliquer pourquoi chacune des deux autres grenouilles (B et D) n’a pas réagi.', bareme: '2 pts' }
          ]
        },
        {
          num: '3)',
          text: 'Représenter par un schéma annoté le trajet de l’influx nerveux dans l’accomplissement de la réaction chez la grenouille C en nommant les organes qui interviennent.',
          bareme: '2 pts'
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 2',
          points: '7 points',
          items: [
            {
              ref: '1)',
              bareme: '2 pts',
              body: '• **Grenouille** : il s’agit de la **grenouille E**.\n• **Acte réalisé** : un **acte volontaire** (mouvement volontaire).\n• **Justification** : c’est la seule grenouille intacte possédant un **encéphale** (centre nerveux des actes volontaires et de la vision).'
            },
            {
              ref: '2) a)',
              bareme: '1 pt',
              body: 'Il s’agit d’une **réaction réflexe** (réflexe médullaire involontaire).'
            },
            {
              ref: '2) b)',
              bareme: '2 pts',
              body: '• **Grenouille B** : sa **moelle épinière** (centre nerveux des réflexes médullaires) est détruite, l’influx sensitif ne peut donc pas être transformé en influx moteur.\n• **Grenouille D** : sa patte postérieure gauche est **anesthésiée**, les récepteurs sensoriels de la peau sont insensibilisés et aucun influx nerveux sensitif ne naît.'
            },
            {
              ref: '3)',
              bareme: '2 pts',
              body: 'Chez la grenouille C, seul le nerf sciatique droit est sectionné : tout le trajet gauche est intact. Voir schéma vectoriel annoté ci-dessus :\nPeau de la patte gauche (récepteur) → Fibres sensitives du nerf sciatique gauche → Moelle épinière (centre nerveux) → Fibres motrices du nerf sciatique gauche → Muscles de la patte gauche (effecteur).'
            }
          ]
        }
      ]
    },
    {
      id: 'bfem-officiel-svt-2020-ex3',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Exercice 3 : Respiration et fermentation chez les levures',
      points: 7,
      pointsLabel: '7 points',
      intro:
        'Les levures sont des champignons unicellulaires capables de vivre en présence ou en absence de dioxygène. On évalue la concentration de glucose, d’éthanol (alcool) et la masse des levures dans un milieu oxygéné initialement riche en glucose (Document 1), puis on compare le bilan quantitatif de la respiration et de la fermentation (Document 2).',
      images: [
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/levure_B2020-01_1.png',
          alt: 'Document 1 — Évolution du glucose, de l’éthanol et de la masse des levures en fonction du temps (BFEM 2020)'
        },
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/levure_B2020-02.png',
          alt: 'Document 2 — Bilan quantitatif de la respiration et de la fermentation chez la levure (BFEM 2020)'
        }
      ],
      questions: [
        {
          num: '1)',
          text: 'Décrire l’évolution des trois paramètres (glucose, éthanol et masse des levures) en fonction du temps (Document 1).',
          bareme: '2,5 pts'
        },
        {
          num: '2)',
          text: 'Utiliser le document 1 pour trouver la concentration de glucose aux temps $5\\text{ heures}$ et $15\\text{ heures}$.',
          bareme: '1,5 pt'
        },
        {
          num: '3)',
          text: 'À partir du document 2 :',
          subs: [
            { num: 'a)', text: 'Comparer l’augmentation de la masse de levures lors de la respiration et lors de la fermentation puis proposer une explication.', bareme: '2 pts' },
            { num: 'b)', text: 'Montrer alors que les levures peuvent vivre en présence ou en absence de dioxygène gazeux.', bareme: '1 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 3',
          points: '7 points',
          items: [
            {
              ref: '1)',
              bareme: '2,5 pts',
              body: '• **Glucose** : élevé au départ ($t = 0\\text{ h}$), sa concentration diminue progressivement jusqu’à s’épuiser complètement.\n• **Éthanol** : nul au départ, sa concentration augmente fortement jusqu’à un maximum (phase de fermentation) puis décroît progressivement lorsque le glucose est épuisé.\n• **Masse des levures** : très faible au départ, elle augmente fortement en deux phases successives (croissance rapide en présence de glucose puis reprise plus modérée en utilisant l’éthanol en présence de dioxygène).'
            },
            {
              ref: '2)',
              bareme: '1,5 pt',
              body: 'Par lecture directe sur la courbe du glucose du Document 1 : relever l’ordonnée correspondant à l’abscisse $t = 5\\text{ h}$ (glucose encore abondant) et à $t = 15\\text{ h}$ (concentration fortement diminuée ou nulle selon l’épuisement du milieu).'
            },
            {
              ref: '3) a)',
              bareme: '2 pts',
              body: '**Comparaison** : l’augmentation de la masse de levures est **beaucoup plus importante** pendant la respiration que pendant la fermentation.\n**Explication** : lors de la **respiration** (en présence de $\\text{O}_2$), la dégradation du glucose est **complète** et libère une **grande quantité d’énergie**, ce qui permet une forte multiplication cellulaire. Lors de la **fermentation** (en absence de $\\text{O}_2$), la dégradation du glucose est **incomplète** (formation d’éthanol encore riche en énergie), libérant une **faible quantité d’énergie**, d’où une faible multiplication des levures.'
            },
            {
              ref: '3) b)',
              bareme: '1 pt',
              body: 'Les levures se multiplient aussi bien en présence de dioxygène (par respiration aérobie) qu’en absence de dioxygène (par fermentation alcoolique anaérobie) : ce sont des organismes **aéro-anaérobies facultatifs**.'
            }
          ]
        }
      ]
    }
  ]
};
