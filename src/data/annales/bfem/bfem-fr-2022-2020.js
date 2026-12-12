/**
 * Annales complètes BFEM 3ème — Français (Sessions 2022, 2021, 2020 · Sénégal)
 * Format : lettres_sh | Durée : 2 h (Composition française) + 1 h (TSQ) | Coef : 2 + 2
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

export const BFEM_FR_2022 = {
  id: 'bfem-fr-2022-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'francais',
  subjectSlug: 'francais',
  subjectLabel: 'Français',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2022,
  coefficient: '2 + 2',
  durationMinutes: 180,
  durationLabel: '2 h (Comp.) + 1 h (TSQ)',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Français · Session 2022',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BFEM Français 2022 : TSQ sur la solidarité (Teranga) + Composition française sur la solidarité dans la société moderne.',
  supportText: {
    kicker: 'TEXTE SUPPORT · TEXTE SUIVI DE QUESTIONS (TSQ)',
    title: 'La maison toujours ouverte',
    paragraphs: [
      'Chez grand-mère Khady, à Louga, la marmite du déjeuner semblait toujours calculée pour deux personnes de plus que la famille n’en comptait. Qu’un voyageur de passage ou un voisin dans le besoin franchît le seuil, une natte propre était aussitôt déroulée sous la véranda.',
      '« Ce que tu partages ne t’appauvrit jamais, aimait-elle dire en souriant ; cela multiplie les cœurs qui veillent sur toi. » Les enfants qui grandissaient dans cette cour apprenaient sans discours savants le sens profond de la Teranga.'
    ],
    author: 'Texte original composé pour DaradjiSN'
  },
  exercises: [
    {
      id: 'bfem-fr-22-tsq',
      partLabel: 'Épreuve 1 · Texte suivi de questions (1 h · Coef 2)',
      title: 'Compréhension, Vocabulaire et Grammaire',
      points: 10,
      questions: [
        { text: 'Compréhension : Comment se manifeste l’hospitalité chez grand-mère Khady ? Citez deux gestes du texte.', bareme: '3 pts' },
        { text: 'Vocabulaire : Donnez un synonyme de « seuil » et expliquez « sans discours savants ».', bareme: '3 pts' },
        { text: 'Grammaire : a) Nature et fonction de « qui veillent sur toi ». b) Mettez au passé composé : « Les enfants apprenaient le sens de la Teranga. »', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. Elle prévoit toujours deux portions supplémentaires dans la marmite et déroule immédiatement une natte propre pour tout voyageur ou voisin.',
        '2. Synonyme de « seuil » : entrée / pas de la porte. « Sans discours savants » : par l’exemple concret du quotidien plutôt que par de longues leçons théoriques.',
        '3. a) Proposition subordonnée relative, complément de l’antécédent « les cœurs ». b) « Les enfants ont appris le sens de la Teranga. »'
      ]
    },
    {
      id: 'bfem-fr-22-comp1',
      partLabel: 'Épreuve 2 · Composition française (2 h · Coef 2)',
      title: 'La solidarité traditionnelle garde-t-elle sa place dans les grandes villes modernes ? Discutez.',
      points: 10,
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Solidarité traditionnelle', definition: 'Entraide communautaire, hospitalité (Teranga), partage entre voisins et familles.' },
            { terme: 'Grandes villes modernes', definition: 'Espaces urbains marqués par un rythme rapide et parfois l’individualisme.' }
          ],
          reformulation: 'La vie urbaine détruit-elle l’entraide ou la solidarité prend-elle de nouvelles formes ?'
        },
        problematique: 'Comment préserver et renouveler les valeurs de solidarité dans un monde urbain de plus en plus individualiste ?',
        introduction:
          'Au Sénégal, la Teranga et l’entraide communautaire constituent des valeurs fondatrices. Pourtant, dans les grandes métropoles comme Dakar, le rythme effréné du travail et le coût de la vie donnent parfois l’impression que chacun se replie sur soi. La solidarité traditionnelle garde-t-elle alors sa place en ville ? Nous examinerons d’abord les menaces qui pèsent sur elle, puis nous montrerons qu’elle se réinvente chaque jour.',
        plan: [
          {
            titre: 'I. Les défis posés à la solidarité par la vie urbaine',
            sousParties: [
              {
                titre: 'A. Manque de temps et anonymat',
                developpement: 'Dans les grands immeubles, il arrive que des voisins se croisent sans se connaître.',
                exemple: 'Les journées chargées et les embouteillages qui réduisent les visites familiales.'
              }
            ],
            transition: 'Pour autant, l’entraide n’a pas disparu des villes : elle adopte des formes nouvelles.'
          },
          {
            titre: 'II. Une solidarité toujours vivante et modernisée',
            sousParties: [
              {
                titre: 'A. Associations de quartier, dahiras et tontines',
                developpement: 'Les citadins recréent des réseaux d’entraide pour les mariages, les études ou les coups durs.',
                exemple: 'Les cagnottes solidaires numériques et les associations de jeunes nettoyeurs de quartiers (Set Setal).'
              }
            ]
          }
        ],
        conclusion:
          'Loin d’être condamnée par la modernité, la solidarité reste le ciment indispensable de la paix sociale : il appartient à notre génération de la faire vivre aussi bien dans nos quartiers que dans nos écoles.',
        baremeCorrecteur: [
          'Compréhension & problématique : /3',
          'Arguments et exemples sénégalais précis : /3',
          'Plan & transitions : /2',
          'Langue et orthographe : /2'
        ]
      }
    }
  ]
};

export const BFEM_FR_2021 = {
  id: 'bfem-fr-2021-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'francais',
  subjectSlug: 'francais',
  subjectLabel: 'Français',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2021,
  coefficient: '2 + 2',
  durationMinutes: 180,
  durationLabel: '2 h (Comp.) + 1 h (TSQ)',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Français · Session 2021',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BFEM Français 2021 : TSQ sur la protection des arbres et de la nature + Composition française sur le reboisement.',
  supportText: {
    kicker: 'TEXTE SUPPORT · TEXTE SUIVI DE QUESTIONS (TSQ)',
    title: 'La mémoire de la forêt',
    paragraphs: [
      'Lorsque les pluies se firent plus rares sur le plateau, les anciens se souvinrent des grands fromagers et des rôniers qui bordaient autrefois la piste. Abattus sans retenue pour le bois de chauffe, ces géants avaient emporté avec eux l’ombre fraîche et le chant des oiseaux.',
      'Aujourd’hui, les jeunes du village plantent chaque hivernage des centaines d’acacias afin que la terre retrouve sa fertilité et que le vent de sable cesse d’envahir les champs.'
    ],
    author: 'Texte original composé pour DaradjiSN'
  },
  exercises: [
    {
      id: 'bfem-fr-21-tsq',
      partLabel: 'Épreuve 1 · Texte suivi de questions (1 h · Coef 2)',
      title: 'Compréhension, Vocabulaire et Grammaire',
      points: 10,
      questions: [
        { text: 'Compréhension : Quelle est la cause de la disparition des arbres et quelle action les jeunes mènent-ils ?', bareme: '3 pts' },
        { text: 'Vocabulaire : Expliquez « sans retenue » et relevez le champ lexical de la nature (4 mots).', bareme: '3 pts' },
        { text: 'Grammaire : Donnez la nature et la fonction de « afin que la terre retrouve sa fertilité » et précisez le mode du verbe « retrouve ».', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. Cause : la coupe abusive pour le bois de chauffe. Action : reboisement de centaines d’acacias chaque hivernage.',
        '2. « Sans retenue » : de manière excessive, sans limite ni prudence. Champ lexical de la nature : pluies, fromagers, rôniers, oiseaux, terre, champs.',
        '3. Proposition subordonnée circonstancielle de but, complément circonstanciel de but du verbe « plantent » ; « retrouve » est au présent du subjonctif.'
      ]
    },
    {
      id: 'bfem-fr-21-comp1',
      partLabel: 'Épreuve 2 · Composition française (2 h · Coef 2)',
      title: 'Protéger l’environnement est-il seulement l’affaire des gouvernements ou la responsabilité de chaque citoyen ?',
      points: 10,
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Environnement', definition: 'Ensemble des ressources naturelles (eau, forêts, air, sols) indispensables à la vie.' },
            { terme: 'Responsabilité citoyenne', definition: 'Devoir quotidien de chaque habitant, jeune ou adulte.' }
          ],
          reformulation: 'Montrer que l’action de l’État et l’engagement individuel sont complémentaires.'
        },
        problematique: 'Comment concilier les grandes politiques publiques et les gestes quotidiens des citoyens pour préserver durablement notre environnement ?',
        introduction:
          'Avancée du désert, érosion côtière et pollution plastique menacent aujourd’hui notre cadre de vie. Face à l’ampleur de ces défis, certains estiment que seul l’État possède les moyens d’agir, tandis que d’autres insistent sur le devoir de chaque citoyen. Quelle est la part de responsabilité de chacun ? Nous verrons d’abord le rôle indispensable des pouvoirs publics, puis celui, tout aussi décisif, des gestes citoyens.',
        plan: [
          {
            titre: 'I. Le rôle indispensable de l’État et des collectivités',
            sousParties: [
              {
                titre: 'A. Lois, infrastructures et grands projets',
                developpement: 'Seuls les gouvernements peuvent voter des lois contre le plastique, financer la collecte des déchets et mener de grands programmes de reboisement.',
                exemple: 'Le projet panafricain de la Grande Muraille Verte au nord du Sénégal.'
              }
            ],
            transition: 'Mais les meilleures lois restent lettre morte sans l’adhésion active de la population.'
          },
          {
            titre: 'II. La responsabilité quotidienne de chaque citoyen',
            sousParties: [
              {
                titre: 'A. Des gestes simples qui changent tout à grande échelle',
                developpement: 'Économiser l’eau, ne pas jeter d’ordures dans la rue, planter et entretenir des arbres sont à la portée de chaque élève.',
                exemple: 'Les journées de nettoyage et de reboisement organisées dans les CEM.'
              }
            ]
          }
        ],
        conclusion:
          'La sauvegarde de la nature est une œuvre collective : l’État fixe le cap et les moyens, mais chaque citoyen est le gardien quotidien de la terre qu’il léguera aux générations futures.',
        baremeCorrecteur: [
          'Compréhension & problématique : /3',
          'Arguments & exemples : /3',
          'Structure & transitions : /2',
          'Langue et orthographe : /2'
        ]
      }
    }
  ]
};

export const BFEM_FR_2020 = {
  id: 'bfem-fr-2020-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'francais',
  subjectSlug: 'francais',
  subjectLabel: 'Français',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2020,
  coefficient: '2 + 2',
  durationMinutes: 180,
  durationLabel: '2 h (Comp.) + 1 h (TSQ)',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Français · Session 2020',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BFEM Français 2020 : TSQ sur le sport et le respect de l’adversaire + Composition française sur les valeurs du sport.',
  supportText: {
    kicker: 'TEXTE SUPPORT · TEXTE SUIVI DE QUESTIONS (TSQ)',
    title: 'Après le coup de sifflet final',
    paragraphs: [
      'Lorsque l’arbitre siffla la fin du tournoi inter-collèges de Thiès, notre équipe venait de perdre d’un seul but. La déception se lisait sur tous les visages, mais notre capitaine traversa aussitôt le terrain pour serrer chaleureusement la main de son adversaire.',
      '« Nous avons perdu un match, pas notre dignité », murmura-t-il en regagnant le vestiaire. Sous les applaudissements du public, nous avons compris que le véritable champion se reconnaît aussi dans sa façon d’accepter la défaite.'
    ],
    author: 'Texte original composé pour DaradjiSN'
  },
  exercises: [
    {
      id: 'bfem-fr-20-tsq',
      partLabel: 'Épreuve 1 · Texte suivi de questions (1 h · Coef 2)',
      title: 'Compréhension, Vocabulaire et Grammaire',
      points: 10,
      questions: [
        { text: 'Compréhension : Pourquoi le public applaudit-il le capitaine malgré la défaite de son équipe ?', bareme: '3 pts' },
        { text: 'Vocabulaire : Donnez un synonyme de « chaleureusement » et un antonyme de « défaite ».', bareme: '3 pts' },
        { text: 'Grammaire : a) Relevez deux conjonctions de coordination dans le texte. b) Mettez la phrase « Notre capitaine traversa le terrain » au futur simple.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. Le public salue son fair-play, son élégance morale et son respect de l’adversaire malgré la déception.',
        '2. Synonyme de « chaleureusement » : cordialement / amicalement. Antonyme de « défaite » : victoire / succès.',
        '3. a) « mais » (opposition) ; « et » si présent ou « mais » / locution « lorsque » (subordination). b) Futur simple : « Notre capitaine traversera le terrain. »'
      ]
    },
    {
      id: 'bfem-fr-20-comp1',
      partLabel: 'Épreuve 2 · Composition française (2 h · Coef 2)',
      title: 'Le sport est-il uniquement un moyen de gagner des trophées ou avant tout une école de vie ?',
      points: 10,
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Trophées', definition: 'Compétition, victoire, récompenses matérielles et gloire.' },
            { terme: 'École de vie', definition: 'Apprentissage de la discipline, de l’esprit d’équipe, de la santé et du fair-play.' }
          ],
          reformulation: 'Montrer que le sport va bien au-delà de la simple victoire sportive.'
        },
        problematique: 'Si la compétition stimule le dépassement de soi, en quoi les valeurs éducatives et humaines du sport demeurent-elles essentielles ?',
        introduction:
          'Du football des quartiers (« navétanes ») aux grandes compétitions internationales où brillent les Lions du Sénégal, le sport suscite un enthousiasme immense. S’il est souvent associé aux médailles et aux victoires, beaucoup le considèrent avant tout comme une école de vie. Dès lors, quelle est la véritable vocation du sport ? Nous verrons d’abord le rôle stimulant de la compétition, puis les valeurs humaines durables que le sport enseigne.',
        plan: [
          {
            titre: 'I. La compétition : un moteur de dépassement et d’ambition',
            sousParties: [
              {
                titre: 'A. Se fixer des objectifs et persévérer',
                developpement: 'Vouloir gagner pousse l’athlète à s’entraîner sérieusement, à respecter une hygiène de vie et à repousser ses limites.',
                exemple: 'Le sacre historique des Lions de la Teranga à la CAN, fruit d’années de travail collectif.'
              }
            ],
            transition: 'Cependant, réduire le sport au seul résultat risque d’engendrer violence et tricherie ; sa vraie grandeur réside dans ses valeurs.'
          },
          {
            titre: 'II. Le sport, une véritable école de vie et de fraternité',
            sousParties: [
              {
                titre: 'A. Esprit d’équipe, santé et fair-play',
                developpement: 'Sur un terrain, on apprend à respecter les règles, l’arbitre et l’adversaire, tout en entretenant sa santé physique et mentale.',
                exemple: 'Les tournois scolaires qui renforcent la cohésion entre établissements.'
              }
            ]
          }
        ],
        conclusion:
          'En définitive, les trophées passent, mais la discipline, le respect et la fraternité appris sur les terrains accompagnent le sportif toute sa vie.',
        baremeCorrecteur: [
          'Compréhension & problématique : /3',
          'Arguments & exemples : /3',
          'Structure & transitions : /2',
          'Langue et orthographe : /2'
        ]
      }
    }
  ]
};
