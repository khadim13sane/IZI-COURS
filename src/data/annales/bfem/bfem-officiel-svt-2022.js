/**
 * Annale officielle du BFEM — SVT · Session 2022 (1er groupe · Sénégal)
 * Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0).
 * Format AnnalesReader DaradjiSN : questions 3 niveaux + barèmes alignés à droite,
 * documents officiels SENPROF (immunité + tectonique de l'Inde) et corrigé détaillé.
 */

export const BFEM_OFFICIEL_SVT_2022 = {
  id: 'bfem-officiel-svt-2022',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: '3ème · Collège',
  seriesCodes: ['3eme'],
  year: 2022,
  sessionLabel: 'Session 2022 · 1er groupe',
  statusLabel: 'Sujet officiel PrépaBFEM · Corrigé détaillé',
  title: 'SVT — BFEM 2022 (1er groupe · PrépaBFEM)',
  durationMinutes: 90,
  durationLabel: '1 h 30',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceLabel: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceNotice: 'Source officielle : PrépaBFEM · SENPROF (MEN Sénégal · CC BY-SA 4.0)',
  sourceUrl: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/activities/B_SVT_2022.html',
  description:
    'Épreuve officielle complète du BFEM 2022 (1er groupe · 1 h 30 · Coef. 2) : Partie I (Maîtrise des connaissances — 6 définitions — 6 pts) et Partie II (Compétences méthodologiques : spécificité et mémoire immunitaire — 7 pts ; déplacement de la plaque indienne — 7 pts).',
  exercises: [
    {
      id: 'bfem-officiel-svt-2022-ex1',
      partLabel: 'Partie I — Maîtrise des connaissances',
      title: 'Exercice 1 : Vocabulaire biologique',
      points: 6,
      pointsLabel: '6 points',
      intro: 'Trouver pour chaque lettre correspondant à une définition le mot ou l’expression qui convient (exemple : g → rétine).',
      questions: [
        { num: 'a)', text: 'Dégradation incomplète du glucose dans un milieu dépourvu de dioxygène.', bareme: '1 pt' },
        { num: 'b)', text: 'Zone d’échange des gaz respiratoires au niveau des poumons.', bareme: '1 pt' },
        { num: 'c)', text: 'Centre nerveux composé du cerveau, du cervelet et du bulbe rachidien.', bareme: '1 pt' },
        { num: 'd)', text: 'Variation du diamètre de la pupille en fonction de l’intensité lumineuse.', bareme: '1 pt' },
        { num: 'e)', text: 'Phénomène de passage du glucose du néphron vers le sang.', bareme: '1 pt' },
        { num: 'f)', text: 'Vaisseau transportant du sang riche en dioxygène au muscle.', bareme: '1 pt' }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 1',
          points: '6 points',
          items: [
            {
              ref: 'a) à f)',
              bareme: '6 pts',
              body: '• a) **Fermentation** (1 pt)\n• b) **Alvéoles pulmonaires** (1 pt)\n• c) **Encéphale** (1 pt)\n• d) **Réflexe pupillaire** (ou adaptation de la pupille) (1 pt)\n• e) **Réabsorption** (1 pt)\n• f) **Artère** (1 pt)'
            }
          ]
        }
      ]
    },
    {
      id: 'bfem-officiel-svt-2022-ex2',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Exercice 2 : Aspects de la réponse immunitaire',
      points: 7,
      pointsLabel: '7 points',
      intro:
        'On se propose d’étudier certains aspects de la réponse immunitaire à travers deux expériences réalisées sur des souris $S_1$ et $S_2$ avec deux toxines atténuées $T_1$ et $T_2$.',
      images: [
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/toxines_B2022-01_1.png',
          alt: 'Document 1 — Observation schématique au microscope électronique du sérum de S1 mélangé à la toxine T1 (BFEM 2022)'
        },
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/toxines_B2022-02_1.png',
          alt: 'Document 2 — Évolution de la quantité d’anticorps antitoxine T1 et T2 dans le sang de S2 (BFEM 2022)'
        }
      ],
      questions: [
        {
          num: '1)',
          text: '**Expérience 1** : On injecte à une souris $S_1$ deux toxines $T_1$ et $T_2$ atténuées. Après 15 jours, on prélève du sérum de la souris qu’on mélange avec un liquide physiologique contenant la toxine $T_1$ (Document 1).',
          subs: [
            { num: 'a)', text: 'Nommer le phénomène qui s’est produit entre les anticorps anti-toxine $T_1$ et les toxines $T_1$.', bareme: '1 pt' },
            { num: 'b)', text: 'À partir du document 1, expliquer pourquoi ce phénomène ne se produit pas entre les anticorps anti-toxine $T_2$ et les toxines $T_1$.', bareme: '1,5 pt' },
            { num: 'c)', text: 'À partir des résultats du document 1, déduire une caractéristique des anticorps.', bareme: '1 pt' }
          ]
        },
        {
          num: '2)',
          text: '**Expérience 2** : On injecte à une souris $S_2$ la toxine $T_2$. Huit jours après, on injecte à la même souris les toxines $T_1$ et $T_2$, puis on suit l’évolution de la quantité d’anticorps dans le sang (Document 2).',
          subs: [
            { num: 'a)', text: 'Comparer la production d’anticorps anti-toxine $T_2$ suite à la première injection de $T_2$ et à la deuxième injection de la même toxine. En déduire la caractéristique du système immunitaire ainsi mise en évidence.', bareme: '1,75 pt' },
            { num: 'b)', text: 'Comparer la production d’anticorps anti-toxine $T_1$ et celle d’anticorps anti-toxine $T_2$ suite à la deuxième injection. En déduire la caractéristique du système immunitaire ainsi mise en évidence.', bareme: '1,75 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 2',
          points: '7 points',
          items: [
            {
              ref: '1) a)',
              bareme: '1 pt',
              body: 'Il s’agit de la **neutralisation** (formation de **complexes immuns** antigène-anticorps).'
            },
            {
              ref: '1) b)',
              bareme: '1,5 pt',
              body: 'Il n’y a **pas de complémentarité de forme** entre les sites de fixation des anticorps anti-toxine $T_2$ et les déterminants antigéniques de la toxine $T_1$ : les anticorps anti-$T_2$ ne peuvent donc pas se fixer sur $T_1$.'
            },
            {
              ref: '1) c)',
              bareme: '1 pt',
              body: 'On en déduit la **spécificité** des anticorps : un anticorps ne neutralise que l’antigène qui a provoqué sa production.'
            },
            {
              ref: '2) a)',
              bareme: '1,75 pt',
              body: '**Comparaison** : suite à la deuxième injection de $T_2$, la production d’anticorps anti-$T_2$ est **plus rapide** (temps de latence réduit) et la quantité d’anticorps produite est **beaucoup plus importante** que lors de la première injection.\n**Déduction** : cette expérience met en évidence la **mémoire immunitaire**.'
            },
            {
              ref: '2) b)',
              bareme: '1,75 pt',
              body: '**Comparaison** : lors de la deuxième injection (simultanée de $T_1$ et $T_2$), la production d’anticorps anti-$T_1$ (premier contact) est **plus lente et plus faible** que celle d’anticorps anti-$T_2$ (second contact).\n**Déduction** : la mémoire immunitaire est **spécifique** à chaque antigène déjà rencontré.'
            }
          ]
        }
      ]
    },
    {
      id: 'bfem-officiel-svt-2022-ex3',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Exercice 3 : Tectonique des plaques — Déplacement de l’Inde',
      points: 7,
      pointsLabel: '7 points',
      intro:
        'Le globe terrestre est le siège de plusieurs phénomènes géologiques dont les conséquences sont entre autres la formation de chaînes de montagnes telles que les Alpes et l’Himalaya. Le document 3 schématise le déplacement de l’Inde vers le continent asiatique et le document 4 montre l’évolution de sa vitesse de déplacement.',
      images: [
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/Inde_B2022-01_1.png',
          alt: 'Document 3 — Schéma du déplacement de l’Inde vers la plaque eurasiatique (BFEM 2022)'
        },
        {
          src: 'https://senprof2.education.sn/%C3%89l%C3%A8ves/3.Moyen/4.Troisi%C3%A8me/PrepaBFEM/res/Inde_B2022-02.png',
          alt: 'Document 4 — Évolution de la vitesse de déplacement de l’Inde en fonction du temps (BFEM 2022)'
        }
      ],
      questions: [
        {
          num: '1)',
          text: 'À partir du document 3 :',
          subs: [
            { num: 'a)', text: 'Indiquer le phénomène géologique responsable du déplacement de l’Inde.', bareme: '1 pt' },
            { num: 'b)', text: 'Préciser trois (3) conséquences de ce phénomène géologique.', bareme: '1,5 pt' }
          ]
        },
        {
          num: '2)',
          text: 'Utiliser le document 4 pour déterminer la vitesse de déplacement de l’Inde à $-60$ millions d’années et à $-40$ millions d’années.',
          bareme: '1,5 pt'
        },
        {
          num: '3)',
          text: 'Comparer les valeurs trouvées et indiquer le constat qui s’en dégage.',
          bareme: '1,5 pt'
        },
        {
          num: '4)',
          text: 'Deux élèves, Modou et Françoise, discutent à propos du déplacement de l’Inde. Modou considère que l’Inde ne se déplace plus aujourd’hui ; Françoise soutient le contraire. Utiliser le document 4 pour indiquer lequel des deux élèves a raison et justifier la réponse.',
          bareme: '1,5 pt'
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé détaillé — Exercice 3',
          points: '7 points',
          items: [
            {
              ref: '1) a)',
              bareme: '1 pt',
              body: 'Il s’agit de la **tectonique des plaques** (ou **dérive des continents / convergence des plaques**).'
            },
            {
              ref: '1) b)',
              bareme: '1,5 pt',
              body: 'Trois conséquences majeures : la **formation de chaînes de montagnes** (orogenèse, ex. Himalaya), les **séismes**, et le **métamorphisme** (ou volcanisme / plissements et failles).'
            },
            {
              ref: '2)',
              bareme: '1,5 pt',
              body: 'Par lecture sur le document 4 :\n• À $-60\\text{ Ma}$ : vitesse élevée (environ $15\\text{ à }16\\text{ cm/an}$ selon la courbe du document 4).\n• À $-40\\text{ Ma}$ : vitesse fortement réduite (environ $5\\text{ cm/an}$).'
            },
            {
              ref: '3)',
              bareme: '1,5 pt',
              body: '**Comparaison** : la vitesse de déplacement de l’Inde est **plus grande** à $-60\\text{ Ma}$ qu’à $-40\\text{ Ma}$.\n**Constat** : il y a un **ralentissement** du déplacement de l’Inde vers l’Eurasie entre $-60$ et $-40\\text{ Ma}$ (lié à la collision continentale).'
            },
            {
              ref: '4)',
              bareme: '1,5 pt',
              body: '**Françoise** a raison : l’Inde **continue de se déplacer** aujourd’hui ($t = 0\\text{ Ma}$), car la courbe du document 4 indique une vitesse actuelle non nulle (environ $4\\text{ à }5\\text{ cm/an}$).'
            }
          ]
        }
      ]
    }
  ]
};
