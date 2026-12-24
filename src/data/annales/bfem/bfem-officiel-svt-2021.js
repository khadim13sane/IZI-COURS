/**
 * Annale officielle du BFEM — SVT · Session 2021 (1er groupe · Sénégal)
 * Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Format AnnalesReader DaradjiSN : questions 3 niveaux + barèmes alignés à droite,
 * documents officiels SENPROF (sérothérapie/vaccination + coupe stratigraphique) et corrigé détaillé.
 */

export const BFEM_OFFICIEL_SVT_2021 = {
  id: 'bfem-officiel-svt-2021',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2021,
  sessionLabel: 'Session 2021 · 1er groupe',
  statusLabel: 'Sujet officiel PrépaBFEM · Corrigé détaillé',
  title: 'SVT — BFEM 2021 (1er groupe · PrépaBFEM)',
  durationMinutes: 90,
  durationLabel: '1 h 30',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_SVT_2021.html',
  description:
    'Épreuve officielle complète du BFEM 2021 (1er groupe · 1 h 30 · Coef. 2) : Partie I (Maîtrise des connaissances — relations cause-effet et néphron — 6 pts) et Partie II (Compétences méthodologiques : sérothérapie & vaccination antitétanique — 7 pts ; chronologie relative et stratigraphie — 7 pts).',
  exercises: [
    {
      id: 'bfem-officiel-svt-2021-ex1',
      partLabel: 'Partie I — Maîtrise des connaissances',
      title: 'Exercice 1 : Relations de cause à effet et fonctionnement du néphron',
      points: 6,
      pointsLabel: '6 points',
      intro:
        'Pour la question 1, répondre par : **1** si les deux propositions sont vraies avec relation de cause à effet ; **2** si elles sont vraies sans relation de cause à effet ; **3** si l’une seulement est fausse ; **4** si les deux sont fausses.',
      questions: [
        {
          num: '1)',
          text: 'Associer à chaque lettre ($A$ à $D$) le chiffre correspondant ($1$, $2$, $3$ ou $4$) :',
          subs: [
            { num: 'A.', text: 'La phagocytose est un type de réaction immunitaire non spécifique **car** elle permet la présentation de l’antigène.', bareme: '1 pt' },
            { num: 'B.', text: 'L’hypermétropie est une vision floue des objets proches **car** l’image se forme derrière la rétine.', bareme: '1 pt' },
            { num: 'C.', text: 'Les plaques lithosphériques sont en mouvement **car** les continents les poussent.', bareme: '1 pt' },
            { num: 'D.', text: 'Les roches métamorphiques ont la même composition chimique globale que d’autres roches **car** le métamorphisme est dû à des variations de pression et de température.', bareme: '1 pt' }
          ]
        },
        {
          num: '2)',
          text: 'En utilisant les lettres, relever sur la copie la (ou les) réponse(s) exacte(s) : « Au niveau des glomérules des néphrons, il y a : »\na. réabsorption · b. passage d’eau et de petites molécules dissoutes · c. passage d’eau et de macromolécules dissoutes · d. filtration · e. sécrétion.',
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
              bareme: '4 pts',
              body: '• **A → 2** : les deux propositions sont vraies, mais la phagocytose est dite non spécifique parce qu’elle s’attaque indifféremment à tout corps étranger (pas parce qu’elle présente l’antigène).\n• **B → 1** : les deux propositions sont vraies avec relation directe de cause à effet.\n• **C → 3** : les plaques lithosphériques sont bien en mouvement (vrai), mais ce sont les courants de convection du manteau qui les déplacent, pas les continents (faux).\n• **D → 1** : les deux propositions sont vraies avec relation de cause à effet (transformation minéralogique à l’état solide sous $P$ et $T$ sans apport de matière).'
            },
            {
              ref: '2)',
              bareme: '2 pts',
              body: 'Réponses exactes : **b** (passage d’eau et de petites molécules dissoutes) et **d** (filtration glomérulaire).'
            }
          ]
        }
      ]
    },
    {
      id: 'bfem-officiel-svt-2021-ex2',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Exercice 2 : Sérothérapie et vaccination antitétanique',
      points: 7,
      pointsLabel: '7 points',
      intro:
        'Texte : « La vaccination sauve la vie de millions de personnes chaque année dans le monde. Elle a pour effet de diminuer l’incidence des maladies concernées (nombre de cas), réduire la mortalité, éviter la douleur, les traitements toujours coûteux. En outre, elle diminue le taux d’hospitalisation, les handicaps résultant de certaines pathologies et la perte de productivité à l’échelle nationale. »\nUn élève se blesse en jouant au football. À l’hôpital, le médecin lui fait deux injections en deux endroits différents : un **sérum** contenant des anticorps antitétaniques (sérothérapie) et un **vaccin** antitétanique contenant de l’anatoxine tétanique (vaccination).',
      images: [
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/injection_B2021_1.png',
          alt: 'Document 1 — Évolution du taux plasmatique d’anticorps antitétaniques dû au sérum et au vaccin (BFEM 2021)'
        }
      ],
      questions: [
        {
          num: '1)',
          text: 'Relever, à partir du texte, deux avantages individuels de la vaccination.',
          bareme: '1,5 pt'
        },
        {
          num: '2)',
          text: 'À partir du graphique ci-dessus :',
          subs: [
            { num: 'a)', text: 'Décrire l’évolution du taux d’anticorps lié à la sérothérapie et en déduire l’avantage de cette technique.', bareme: '2 pts' },
            { num: 'b)', text: 'Décrire l’évolution du taux d’anticorps lié à la vaccination et en déduire l’avantage de cette technique.', bareme: '2 pts' },
            { num: 'c)', text: 'Dégager l’avantage d’utiliser simultanément les deux techniques (sérovaccination).', bareme: '1,5 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 2',
          points: '7 points',
          items: [
            {
              ref: '1)',
              bareme: '1,5 pt',
              body: 'Deux avantages individuels tirés du texte (au choix) : **éviter la douleur**, **éviter les traitements coûteux**, **éviter l’hospitalisation** ou **éviter les handicaps** (ou réduire le risque de mortalité).'
            },
            {
              ref: '2) a)',
              bareme: '2 pts',
              body: '**Description** : dès l’injection, le taux d’anticorps apporté par le sérum est maximal ($0,5\\text{ UI}\\cdot\\text{mL}^{-1}$) puis diminue progressivement jusqu’à s’annuler ($0\\text{ UI}\\cdot\\text{mL}^{-1}$) à la $7^\\text{e}$ semaine.\n**Avantage** : le sérum confère une **protection immédiate** (immunité passive curative).'
            },
            {
              ref: '2) b)',
              bareme: '2 pts',
              body: '**Description** : après un temps de latence, le taux d’anticorps produit grâce au vaccin augmente jusqu’à un pic à la $4^\\text{e}$ semaine ($0,06\\text{ UI}\\cdot\\text{mL}^{-1}$) puis redescend progressivement (un rappel réactive la mémoire immunitaire pour une protection durable).\n**Avantage** : le vaccin confère une **protection active et durable** (grâce à la mémoire immunitaire).'
            },
            {
              ref: '2) c)',
              bareme: '1,5 pt',
              body: 'La **sérovaccination** combine les avantages des deux techniques : le sérum assure une **protection immédiate** pendant que l’organisme fabrique ses propres anticorps grâce au vaccin, qui prend le relais pour assurer une **protection durable**.'
            }
          ]
        }
      ]
    },
    {
      id: 'bfem-officiel-svt-2021-ex3',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Exercice 3 : Chronologie relative et coupe géologique',
      points: 7,
      pointsLabel: '7 points',
      intro: 'Le document ci-dessous montre la coupe géologique d’une région, siège de différents événements géologiques.',
      images: [
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/strate_B2021_1.png',
          alt: 'Document 2 — Coupe géologique stratigraphique avec zone X (BFEM 2021)'
        }
      ],
      questions: [
        { num: '1)', text: 'Indiquer l’ordre chronologique de dépôt des strates de la plus ancienne à la plus récente.', bareme: '1,5 pt' },
        { num: '2)', text: 'Énoncer le principe stratigraphique utilisé.', bareme: '1,5 pt' },
        { num: '3)', text: 'Identifier les strates absentes dans la zone $X$.', bareme: '1,5 pt' },
        { num: '4)', text: 'Émettre une hypothèse expliquant l’absence de ces strates.', bareme: '1 pt' },
        { num: '5)', text: 'À partir des réponses précédentes, retracer l’ordre des événements géologiques.', bareme: '1,5 pt' }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 3',
          points: '7 points',
          items: [
            {
              ref: '1)',
              bareme: '1,5 pt',
              body: 'En lisant la coupe de bas en haut, les strates sédimentaires horizontales se sont déposées successivement de la couche inférieure (la plus ancienne) vers la couche sommitale (la plus récente).'
            },
            {
              ref: '2)',
              bareme: '1,5 pt',
              body: '**Principe de superposition** : dans une série sédimentaire non déformée, toute couche est plus **récente** que celle qu’elle recouvre (qui est en dessous) et plus **ancienne** que celle qui la recouvre (qui est au-dessus).'
            },
            {
              ref: '3)',
              bareme: '1,5 pt',
              body: 'Dans la zone $X$ (vallée / dépression creusée sur la coupe), les **trois strates supérieures** visibles sur les flancs manquent (lacune stratigraphique).'
            },
            {
              ref: '4)',
              bareme: '1 pt',
              body: '**Hypothèse** : ces couches se sont d’abord déposées sur toute la région puis ont été **érodées** (emportées par l’érosion hydrique ou éolienne) dans la zone $X$.'
            },
            {
              ref: '5)',
              bareme: '1,5 pt',
              body: '**Histoire géologique** : 1) Phase de **sédimentation** (dépôt successif de toutes les strates horizontales de la plus ancienne à la plus récente) ; 2) Phase d’**érosion** qui a creusé la zone $X$ en faisant disparaître les couches supérieures.'
            }
          ]
        }
      ]
    }
  ]
};
