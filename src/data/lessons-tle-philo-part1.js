export const LESSONS_TLE_PHILO_PART1 = [
  {
    id: 'tle-philo-01-origines-specificite',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Les origines et la spécificité de la réflexion philosophique',
    subtitle: 'Du mythe au logos, l’étonnement et la rupture critique',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer le passage du mythe (mythos) à la raison critique (logos)',
      'Distinguer la philosophie de la religion, de la science et du sens commun',
      'Comprendre l’étonnement et le doute comme moteurs du questionnement'
    ],
    memo: [
      'La philosophie naît de l’étonnement (thaumazein) face au monde et de l’exigence de fonder le discours sur la raison (logos) plutôt que sur l’autorité du mythe.',
      'Contrairement aux sciences spécialisées ou aux dogmes religieux, elle interroge le sens global de l’existence et les fondements mêmes de nos savoirs.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-01-1',
        title: '1. Du mythe au logos : l’éveil critique',
        paragraphs: [
          'Le mythe propose un récit sacré et symbolique des origines qui exige l’adhésion collective sans démonstration. La philosophie apparaît lorsque le penseur refuse d’accepter les réponses toutes faites de la tradition et exige des raisons universellement examinables.',
          'Platon et Aristote rappellent que « l’étonnement est le commencement de la philosophie » : ce qui paraît évident à l’opinion commune devient soudain problème.'
        ],
        table: {
          headers: ['Registre', 'Fondement', 'Rapport à la vérité'],
          rows: [
            ['Mythe / Opinion', 'Tradition, autorité, croyance immédiate', 'Vérité reçue et peu questionnée'],
            ['Science', 'Observation, expérience, démonstration formelle', 'Vérité partielle, objective et vérifiable'],
            ['Philosophie', 'Raison critique, concept, argumentation', 'Recherche ouverte du sens et des principes']
          ]
        }
      },
      {
        id: 'sec-tle-philo-01-2',
        title: '2. Spécificité de la démarche philosophique',
        paragraphs: [
          'Philosopher, c’est pratiquer une pensée réflexive (revenir sur ses propres certitudes) et radicale (aller à la racine des questions). Comme l’écrit Karl Jaspers, « en philosophie, les questions sont plus essentielles que les réponses ».'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Socrate et l’ironie',
          body: '« Je sais que je ne sais rien » : reconnaître son ignorance est la condition première pour entrer dans une recherche authentique de la vérité.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-01-1',
        title: 'Exercice 1 : Mythe et logos',
        statement: 'Expliquez pourquoi la philosophie ne se contente pas des explications mythologiques ou coutumières.',
        solution: 'Le mythe repose sur la foi et la tradition, tandis que la philosophie exige l’examen libre, la preuve rationnelle et la discussion critique.'
      },
      {
        id: 'ex-tle-philo-01-2',
        title: 'Exercice 2 : Philosophie et opinion',
        statement: 'Montrez la différence entre « avoir une opinion » et « soutenir une thèse philosophique ».',
        solution: 'L’opinion (doxa) est une croyance subjective non justifiée ; la thèse philosophique s’appuie sur des concepts précis et une argumentation cohérente.'
      },
      {
        id: 'ex-tle-philo-01-3',
        title: 'Exercice 3 : Citation de Jaspers',
        statement: 'Commentez brièvement : « Faire de la philosophie, c’est être en route. »',
        solution: 'La philosophie n’est pas un savoir clos définitivement acquis, mais une quête permanente d’élucidation.'
      }
    ],
    quiz: [
      {
        question: 'Selon Platon et Aristote, quel sentiment est à l’origine de la philosophie ?',
        options: ['La paresse', 'L’étonnement', 'La soumission aveugle', 'La peur du calcul'],
        correctIndex: 1,
        explanation: 'L’étonnement pousse à interroger ce qui semblait aller de soi.'
      },
      {
        question: 'Le mot grec « logos » désigne principalement :',
        options: ['La fable sacrée', 'La raison et le discours argumenté', 'L’instinct animal', 'La richesse matérielle'],
        correctIndex: 1,
        explanation: 'Le passage du mythos au logos marque l’avènement de l’explication rationnelle.'
      },
      {
        question: 'Pour Platon, l’opinion immédiate sans justification se nomme :',
        options: ['L’épistémè', 'La doxa', 'La catharsis', 'L’aporie'],
        correctIndex: 1,
        explanation: 'La doxa désigne l’opinion commune, par opposition au savoir fondé (épistémè).'
      },
      {
        question: 'La philosophie se distingue des sciences particulières car elle :',
        options: [
          'N’utilise aucun raisonnement',
          'Interroge le sens global, les valeurs et les fondements mêmes de la connaissance',
          'Réalise des expériences en laboratoire uniquement',
          'Interdit la discussion'
        ],
        correctIndex: 1,
        explanation: 'Elle porte un regard critique et totalisant sur les savoirs et l’existence.'
      }
    ],
    lexicon: [
      { term: 'Logos', definition: 'Raison, parole argumentée et principe d’intelligibilité.' },
      { term: 'Doxa', definition: 'Opinion commune, croyance non examinée rationnellement.' }
    ]
  },
  {
    id: 'tle-philo-02-grandes-interrogations',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Les grandes interrogations philosophiques',
    subtitle: 'Les quatre questions de Kant : connaître, agir, espérer et l’homme',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Formuler les quatre questions fondamentales résumées par Emmanuel Kant',
      'Relier chaque interrogation au domaine philosophique correspondant',
      'Comprendre l’unité anthropologique du questionnement philosophique'
    ],
    memo: [
      'Kant synthétise toute la philosophie en 4 questions : Que puis-je savoir ? (métaphysique/épistémologie), Que dois-je faire ? (morale/politique), Que m’est-il permis d’espérer ? (religion/histoire), Qu’est-ce que l’homme ? (anthropologie).'
    ],
    sections: [
      {
        id: 'sec-tle-philo-02-1',
        title: '1. Les quatre questions kantiennes',
        paragraphs: [
          'Dans sa Logique, Emmanuel Kant montre que toute réflexion philosophique se ramène à quatre interrogations complémentaires qui convergent vers la question de l’être humain.'
        ],
        table: {
          headers: ['Question de Kant', 'Domaine concerné', 'Enjeu central'],
          rows: [
            ['Que puis-je savoir ?', 'Épistémologie & métaphysique', 'Portée et limites de la connaissance humaine'],
            ['Que dois-je faire ?', 'Morale & politique', 'Devoir, justice, liberté et vivre-ensemble'],
            ['Que m’est-il permis d’espérer ?', 'Philosophie de la religion & histoire', 'Sens de l’histoire, bonheur et destinée'],
            ['Qu’est-ce que l’homme ?', 'Anthropologie philosophique', 'Synthèse des trois premières questions']
          ]
        }
      },
      {
        id: 'sec-tle-philo-02-2',
        title: '2. L’être humain comme être de question',
        paragraphs: [
          'À la différence des autres êtres naturels, l’homme ne coïncide pas simplement avec lui-même : il se questionne sur son origine, sa finitude (la mort), ses valeurs et sa place dans le cosmos.'
        ],
        callouts: [{
          type: 'definition',
          title: 'Anthropologie philosophique',
          body: 'Réflexion sur la nature, la condition et la vocation de l’être humain comme sujet libre et responsable.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-02-1',
        title: 'Exercice 1 : Classer une question',
        statement: 'À quelle question kantienne rattachez-vous : « La vérité scientifique est-elle absolue ? » et « Faut-il obéir à une loi injuste ? »',
        solution: 'La première relève de « Que puis-je savoir ? » (épistémologie) ; la seconde de « Que dois-je faire ? » (morale/politique).'
      },
      {
        id: 'ex-tle-philo-02-2',
        title: 'Exercice 2 : Unité des questions',
        statement: 'Pourquoi Kant affirme-t-il que les trois premières questions se rapportent toutes à la quatrième (« Qu’est-ce que l’homme ? ») ?',
        solution: 'Parce que c’est toujours l’être humain qui connaît, qui agit moralement et qui espère.'
      },
      {
        id: 'ex-tle-philo-02-3',
        title: 'Exercice 3 : Finitude et questionnement',
        statement: 'Expliquez pourquoi un être omniscient et immortel n’aurait probablement pas besoin de philosopher.',
        solution: 'La philosophie naît du manque, de la limite humaine et du désir de savoir (philo-sophia), non de la possession totale du savoir.'
      }
    ],
    quiz: [
      {
        question: 'Quel philosophe a formulé les quatre questions célèbres (« Que puis-je savoir ? Que dois-je faire ? ... ») ?',
        options: ['Platon', 'Emmanuel Kant', 'Karl Marx', 'Descartes'],
        correctIndex: 1,
        explanation: 'Kant résume ainsi le champ de la philosophie dans son cours de Logique.'
      },
      {
        question: 'La question « Que dois-je faire ? » relève avant tout de :',
        options: ['La physique', 'La morale et la philosophie pratique', 'La géométrie', 'L’esthétique pure'],
        correctIndex: 1,
        explanation: 'Elle interroge le devoir, le bien et l’action juste.'
      },
      {
        question: 'Pour Kant, la quatrième question qui englobe les trois autres est :',
        options: ['Qu’est-ce que l’atome ?', 'Qu’est-ce que l’homme ?', 'Quel est le meilleur climat ?', 'Comment calculer une aire ?'],
        correctIndex: 1,
        explanation: 'L’anthropologie rassemble les dimensions théorique, pratique et téléologique.'
      },
      {
        question: 'Étymologiquement, « philosophie » signifie :',
        options: ['Possession absolue de la science', 'Amour (désir) de la sagesse', 'Mépris du savoir', 'Art de convaincre par la ruse'],
        correctIndex: 1,
        explanation: 'Du grec philein (aimer) et sophia (sagesse).'
      }
    ],
    lexicon: [
      { term: 'Épistémologie', definition: 'Étude critique des principes, méthodes et limites des sciences.' },
      { term: 'Finitude', definition: 'Caractère limité de l’être humain dans sa connaissance, son pouvoir et sa durée de vie.' }
    ]
  },
  {
    id: 'tle-philo-03-enjeux-finalites',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Enjeux, finalités et perspectives philosophiques',
    subtitle: 'La philosophie est-elle inutile ou indispensable à la cité ?',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Répondre aux critiques utilitaristes jugeant la philosophie abstraite ou inutile',
      'Montrer la fonction émancipatrice de la philosophie (autonomie intellectuelle)',
      'Relier réflexion philosophique, citoyenneté démocratique et éthique contemporaine'
    ],
    memo: [
      'Loin d’être un luxe stérile, la philosophie libère l’esprit des préjugés, forme le jugement critique du citoyen et éclaire les choix éthiques posés par la technique moderne.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-03-1',
        title: '1. L’illusion de l’inutilité',
        paragraphs: [
          'Dans une société obsédée par la rentabilité immédiate, la philosophie semble « ne servir à rien » car elle ne produit pas d’objets marchands. Or, comme le montre Bertrand Russell, sa valeur réside précisément dans sa capacité à briser les certitudes étroites du sens commun et à élargir l’horizon de la pensée.',
          'Descartes compare la philosophie à un arbre dont les racines sont la métaphysique, le tronc la physique et les branches la médecine, la mécanique et la morale.'
        ]
      },
      {
        id: 'sec-tle-philo-03-2',
        title: '2. Émancipation et responsabilité dans la cité',
        paragraphs: [
          'Apprendre à penser par soi-même (Sapere aude ! chez Kant) protège contre la manipulation idéologique et le fanatisme. Aujourd’hui, face à l’intelligence artificielle, aux crises écologiques et à la bioéthique, la philosophie demeure indispensable pour décider de ce qui est souhaitable et juste.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Devise des Lumières (Kant)',
          body: '« Sapere aude ! Aie le courage de te servir de ton propre entendement ! » — sortir de la minorité intellectuelle.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-03-1',
        title: 'Exercice 1 : Utilité pratique vs utilité humaine',
        statement: 'Comment répondre à quelqu’un qui affirme que la philosophie est inutile parce qu’elle ne donne pas directement un métier technique ?',
        solution: 'Elle ne fabrique pas d’outils matériels, mais elle forme l’esprit critique qui permet d’évaluer le sens, l’éthique et la finalité de tous les métiers et techniques.'
      },
      {
        id: 'ex-tle-philo-03-2',
        title: 'Exercice 2 : Métaphore de Descartes',
        statement: 'Que signifie l’image cartésienne de l’arbre de la philosophie ?',
        solution: 'Toutes les sciences et techniques utiles (médecine, mécanique, morale) tirent leur fécondité des principes philosophiques qui les fondent.'
      },
      {
        id: 'ex-tle-philo-03-3',
        title: 'Exercice 3 : Philosophie et démocratie',
        statement: 'Pourquoi un régime démocratique a-t-il particulièrement besoin d’esprits formés à l’examen critique ?',
        solution: 'Parce que la démocratie suppose des citoyens capables de débattre rationnellement, de résister à la propagande et de juger les lois.'
      }
    ],
    quiz: [
      {
        question: 'Que signifie la formule latine « Sapere aude » reprise par Kant ?',
        options: [
          'Obéis sans réfléchir',
          'Aie le courage de penser par toi-même',
          'Rejette toute science',
          'Ne pose jamais de questions'
        ],
        correctIndex: 1,
        explanation: 'C’est la devise de l’émancipation intellectuelle des Lumières.'
      },
      {
        question: 'Dans la métaphore de Descartes, que représentent les racines de l’arbre de la philosophie ?',
        options: ['La mécanique', 'La métaphysique', 'La médecine', 'La politique'],
        correctIndex: 1,
        explanation: 'Métaphysique (racines), physique (tronc), sciences appliquées et morale (branches).'
      },
      {
        question: 'Face aux défis contemporains (bioéthique, IA, écologie), la philosophie intervient pour :',
        options: [
          'Interdire tout progrès technique',
          'Interroger les fins, la justice et la responsabilité humaine dans l’usage des sciences',
          'Remplacer les ingénieurs',
          'Supprimer les lois'
        ],
        correctIndex: 1,
        explanation: 'La technique dit ce qu’on peut faire ; l’éthique et la philosophie interrogent ce qu’on doit faire.'
      },
      {
        question: 'Selon Karl Marx dans la 11e Thèse sur Feuerbach, les philosophes n’ont fait qu’interpréter le monde ; il importe désormais :',
        options: ['De l’ignorer', 'De le transformer', 'De le copier', 'De le fuir'],
        correctIndex: 1,
        explanation: 'Marx lie la réflexion philosophique à l’action historique concrète (praxis).'
      }
    ],
    lexicon: [
      { term: 'Autonomie intellectuelle', definition: 'Capacité d’un sujet à juger par sa propre raison sans tutelle dogmatique.' },
      { term: 'Bioéthique', definition: 'Réflexion morale sur les pratiques biomédicales et le respect de la dignité humaine.' }
    ]
  },
  {
    id: 'tle-philo-04-philosophie-africaine',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'L’idée d’une philosophie africaine',
    subtitle: 'Débat sur l’ethnophilosophie, la critique et l’universalité de la raison',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Comprendre les enjeux historiques de la controverse autour de la philosophie africaine',
      'Opposer l’ethnophilosophie (Tempels, Kagame) à sa critique par Marcien Towa et Paulin Hountondji',
      'Situer les apports de Cheikh Anta Diop et de la philosophie africaine contemporaine'
    ],
    memo: [
      'Le débat oppose l’ethnophilosophie (qui assimile sagesse collective, mythes et proverbes à une philosophie spontanée) aux philosophes critiques (Towa, Hountondji) qui exigent une réflexion personnelle, écrite, critique et ouverte à l’universel.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-04-1',
        title: '1. L’ethnophilosophie et la réhabilitation culturelle',
        paragraphs: [
          'En réaction au préjugé colonial niant toute rationalité africaine (Lévy-Bruhl, Hegel), Placide Tempels publie La Philosophie bantoue (1945), suivi par Alexis Kagame et John Mbiti. Ils cherchent une « philosophie collective » implicite dans les langues, les contes et les visions du monde traditionnelles (notion de force vitale).',
          'Parallèlement, Cheikh Anta Diop met en lumière l’antériorité et l’apport intellectuel de l’Égypte pharaonique nègre à la civilisation grecque et universelle.'
        ],
        table: {
          headers: ['Courant', 'Auteurs clés', 'Thèse principale'],
          rows: [
            ['Ethnophilosophie', 'P. Tempels, A. Kagame, J. Mbiti', 'Il existe une philosophie africaine collective, implicite dans les traditions et langues'],
            ['Critique de l’ethnophilosophie', 'M. Towa, P. Hountondji, F. Eboussi Boulaga', 'La philosophie exige critique individuelle, argumentation et rupture avec le dogme collectif'],
            ['Historisme / Afrocentricité scientifique', 'Cheikh Anta Diop, Théophile Obenga', 'Réappropriation du patrimoine rationnel africain depuis l’Égypte antique (Maât, textes anciens)']
          ]
        }
      },
      {
        id: 'sec-tle-philo-04-2',
        title: '2. La critique de Hountondji et Towa',
        paragraphs: [
          'Paulin Hountondji (Sur la « philosophie africaine », 1977) et Marcien Towa (Essai sur la problématique philosophique dans l’Afrique actuelle, 1971) dénoncent l’ethnophilosophie comme un piège : réduire la pensée africaine à un folklore collectif figé dispense d’exercer la critique libre et d’affronter les défis scientifiques et politiques modernes.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Définition de Hountondji',
          body: 'Pour Paulin Hountondji, la philosophie africaine désigne l’ensemble des textes explicitement philosophiques produits par des auteurs africains et inscrits dans un débat critique universel.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-04-1',
        title: 'Exercice 1 : Critique de l’ethnophilosophie',
        statement: 'Pourquoi Marcien Towa et Paulin Hountondji refusent-ils de confondre proverbes traditionnels et philosophie au sens strict ?',
        solution: 'Parce que la philosophie suppose une prise de position personnelle, critique et argumentée qui interroge la tradition, alors que l’ethnophilosophie suppose une adhésion unanime et implicite au passé.'
      },
      {
        id: 'ex-tle-philo-04-2',
        title: 'Exercice 2 : Place de l’Afrique dans l’universel',
        statement: 'En quoi la philosophie africaine peut-elle être à la fois ancrée dans les réalités africaines et universelle ?',
        solution: 'Parce que la raison critique est universelle, tout en s’appliquant aux problèmes historiques, culturels, politiques et scientifiques vécus en Afrique.'
      },
      {
        id: 'ex-tle-philo-04-3',
        title: 'Exercice 3 : Apport de Cheikh Anta Diop',
        statement: 'Quel rôle joue la référence à l’Égypte antique chez Cheikh Anta Diop dans ce débat ?',
        solution: 'Elle restitue à l’Afrique une tradition savante, mathématique et philosophique millénaire (notamment la notion éthique et cosmique de Maât).'
      }
    ],
    quiz: [
      {
        question: 'Quel auteur critique sévèrement l’ethnophilosophie dans « Sur la philosophie africaine » (1977) ?',
        options: ['Placide Tempels', 'Paulin Hountondji', 'Alexis Kagame', 'Lucien Lévy-Bruhl'],
        correctIndex: 1,
        explanation: 'Hountondji définit la philosophie africaine comme une littérature critique produite par des Africains.'
      },
      {
        question: 'Quel concept central Placide Tempels place-t-il au cœur de « La Philosophie bantoue » ?',
        options: ['L’impératif catégorique', 'La force vitale', 'Le cogito', 'La lutte des classes'],
        correctIndex: 1,
        explanation: 'Tempels interprète l’ontologie bantoue autour de la notion de force vitale.'
      },
      {
        question: 'Selon Marcien Towa, l’Afrique actuelle a surtout besoin :',
        options: [
          'De répéter passivement les mythes anciens',
          'De s’approprier l’esprit critique, la science et la technique pour se libérer',
          'D’interdire l’écriture',
          'De rejeter toute modernité'
        ],
        correctIndex: 1,
        explanation: 'Towa prône une pensée libre orientée vers l’émancipation politique et scientifique.'
      },
      {
        question: 'Dans l’Égypte antique étudiée par Cheikh Anta Diop, quel concept désigne l’ordre cosmique, la vérité et la justice ?',
        options: ['La doxa', 'La Maât', 'Le logos grec', 'L’ataraxie'],
        correctIndex: 1,
        explanation: 'La Maât fonde à la fois la connaissance, l’éthique et la justice politique.'
      }
    ],
    lexicon: [
      { term: 'Ethnophilosophie', definition: 'Démarche consistant à extraire une supposée philosophie collective des mythes, langues et coutumes traditionnelles.' },
      { term: 'Universalisme critique', definition: 'Exigence d’une raison partageable par tout être humain, par-delà les particularismes.' }
    ]
  },
  {
    id: 'tle-philo-05-nature-culture',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Nature et culture',
    subtitle: 'Inné et acquis, travail, langage et diversité culturelle',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer ce qui relève de la nature (inné, universel, biologique) et de la culture (acquis, institué)',
      'Expliquer l’articulation nature/culture chez Rousseau, Lévi-Strauss et Hegel',
      'Critiquer l’ethnocentrisme au nom de l’unité et de la diversité des cultures'
    ],
    memo: [
      'La nature est ce qui est donné à la naissance et régi par des lois universelles ; la culture est tout ce que l’homme ajoute à la nature par le travail, le langage, l’art et les institutions. L’homme est un être naturellement culturel.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-05-1',
        title: '1. Critères de distinction entre nature et culture',
        paragraphs: [
          'Claude Lévi-Strauss propose un critère précis : relève de la nature ce qui est universel et spontané (respirer, avoir faim), relève de la culture ce qui est soumis à une règle particulière et variable selon les sociétés (la manière de cuisiner, les langues, les rites).',
          'La prohibition de l’inceste occupe selon Lévi-Strauss la charnière même entre nature (universelle) et culture (règle sociale instituant l’échange).'
        ],
        table: {
          headers: ['Critère', 'Nature', 'Culture'],
          rows: [
            ['Transmission', 'Hérédité génétique (inné)', 'Éducation, apprentissage, tradition (acquis)'],
            ['Étendue', 'Universelle dans l’espèce', 'Particulière et diverse selon les peuples'],
            ['Rapport au temps', 'Stabilité biologique relative', 'Histoire, progrès et transformation']
          ]
        }
      },
      {
        id: 'sec-tle-philo-05-2',
        title: '2. Travail, transformation et ethnocentrisme',
        paragraphs: [
          'Par le travail et la technique, l’être humain transforme à la fois le milieu naturel et lui-même (Hegel). Enfin, juger les autres cultures à l’aune de la sienne constitue l’ethnocentrisme : la « barbarie », écrit Lévi-Strauss, est d’abord le fait de celui qui croit à la barbarie.'
        ],
        callouts: [{
          type: 'attention',
          title: 'Éviter le dualisme simpliste',
          body: 'Chez l’homme, même les besoins naturels (manger, dormir, parler) sont toujours médiatisés par des règles culturelles.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-05-1',
        title: 'Exercice 1 : L’enfant sauvage',
        statement: 'Que montre le cas des enfants élevés hors de toute société humaine (ex. Victor de l’Aveyron) sur le langage et la raison ?',
        solution: 'Sans éducation ni milieu culturel humain, les facultés proprement humaines (langage articulé, pensée abstraite, station sociale) ne se développent pas spontanément.'
      },
      {
        id: 'ex-tle-philo-05-2',
        title: 'Exercice 2 : Ethnocentrisme',
        statement: 'Expliquez la formule de Lévi-Strauss : « Le barbare, c’est d’abord l’homme qui croit à la barbarie. »',
        solution: 'Qualifier une autre culture d’inférieure ou de sauvage révèle précisément notre propre fermeture d’esprit ethnocentrique.'
      },
      {
        id: 'ex-tle-philo-05-3',
        title: 'Exercice 3 : Nature et travail',
        statement: 'En quoi le travail humanise-t-il à la fois la nature et le travailleur ?',
        solution: 'En façonnant la matière selon un projet conscient, l’homme plie le monde à ses besoins et développe son intelligence et sa maîtrise technique.'
      }
    ],
    quiz: [
      {
        question: 'Selon Claude Lévi-Strauss, quelle règle universelle marque le passage de la nature à la culture ?',
        options: ['L’agriculture mécanique', 'La prohibition de l’inceste', 'L’invention de la roue', 'La propriété privée'],
        correctIndex: 1,
        explanation: 'Elle est à la fois universelle (comme la nature) et règle sociale (comme la culture).'
      },
      {
        question: 'L’ethnocentrisme consiste à :',
        options: [
          'Étudier toutes les langues avec respect',
          'Prendre sa propre culture comme modèle absolu pour juger les autres',
          'Refuser toute tradition',
          'Pratiquer l’agriculture biologique'
        ],
        correctIndex: 1,
        explanation: 'L’ethnocentrisme hiérarchise les cultures à partir de ses propres normes.'
      },
      {
        question: 'Pour Rousseau, l’homme se distingue de l’animal par sa capacité à se transformer au fil de l’histoire, appelée :',
        options: ['L’instinct', 'La perfectibilité', 'La génétique', 'La mécanique'],
        correctIndex: 1,
        explanation: 'L’animal est fixé par son instinct ; l’homme est perfectible.'
      },
      {
        question: 'Ce qui est acquis par l’éducation et transmis par la société relève de :',
        options: ['La culture', 'L’instinct biologique', 'La gravitation', 'L’hérédité chromosomique'],
        correctIndex: 0,
        explanation: 'La culture s’apprend et se transmet socialement.'
      }
    ],
    lexicon: [
      { term: 'Ethnocentrisme', definition: 'Attitude consistant à juger les autres cultures selon les normes et valeurs de sa propre société.' },
      { term: 'Perfectibilité', definition: 'Faculté humaine (Rousseau) de se transformer et d’apprendre au-delà de l’instinct.' }
    ]
  },
  {
    id: 'tle-philo-06-individu-societe',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Individu et société',
    subtitle: 'Sociabilité, contrat social, conflit et solidarité',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Opposer la sociabilité naturelle (Aristote) aux théories du contrat social (Hobbes, Rousseau)',
      'Analyser la tension entre autonomie individuelle et contrainte sociale (Durkheim, Kant)',
      'Comprendre l’« insociable sociabilité » et le rôle des échanges'
    ],
    memo: [
      'Aristote définit l’homme comme un « animal politique » naturellement sociable ; Hobbes et Rousseau montrent que la société civile repose sur un pacte. Loin de simplement brider l’individu, la société lui permet d’exister et de s’accomplir.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-06-1',
        title: '1. Sociabilité naturelle ou artifice du contrat ?',
        paragraphs: [
          'Pour Aristote, l’homme possède le logos (parole juste/injuste) et ne peut réaliser sa nature que dans la cité : qui vit hors de la cité est « soit une bête, soit un dieu ». À l’inverse, Thomas Hobbes décrit un état de nature conflictuel (« l’homme est un loup pour l’homme », guerre de tous contre tous) rendant nécessaire un contrat de sécurité.',
          'Jean-Jacques Rousseau propose un contrat social légitime où chacun, en s’unissant à tous, n’obéit qu’à la volonté générale qu’il contribue à former.'
        ]
      },
      {
        id: 'sec-tle-philo-06-2',
        title: '2. L’individu façonné par le fait social',
        paragraphs: [
          'Pour Émile Durkheim, les normes, langues et valeurs s’imposent à l’individu de l’extérieur (coercition sociale) tout en lui donnant ses repères. Kant résume ce paradoxe par l’« insociable sociabilité » : l’homme a besoin des autres mais entre sans cesse en rivalité avec eux, moteur même du progrès.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Insociable sociabilité (Kant)',
          body: 'L’homme ne peut ni se passer de ses semblables, ni s’empêcher de chercher à s’affirmer contre eux.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-06-1',
        title: 'Exercice 1 : Aristote vs Hobbes',
        statement: 'Comparez la vision de la sociabilité humaine chez Aristote et chez Thomas Hobbes.',
        solution: 'Aristote voit l’homme naturellement fait pour vivre en cité ; Hobbes considère que l’égoïsme naturel mène à la guerre et exige un État fort né d’un contrat.'
      },
      {
        id: 'ex-tle-philo-06-2',
        title: 'Exercice 2 : Rôle du conflit',
        statement: 'Selon Kant, pourquoi la rivalité entre les hommes dans la société peut-elle être féconde ?',
        solution: 'Elle tire l’homme de la paresse, stimule les talents, le travail et le développement des arts et des sciences.'
      },
      {
        id: 'ex-tle-philo-06-3',
        title: 'Exercice 3 : Solidarité',
        statement: 'Comment la division du travail social crée-t-elle une interdépendance entre individus ?',
        solution: 'Chacun se spécialisant dans une tâche a besoin du travail des autres pour satisfaire ses propres besoins (solidarité organique chez Durkheim).'
      }
    ],
    quiz: [
      {
        question: 'Quel philosophe affirme que « l’homme est par nature un animal politique » ?',
        options: ['Thomas Hobbes', 'Aristote', 'Sigmund Freud', 'Descartes'],
        correctIndex: 1,
        explanation: 'Politikon zoon signifie être fait pour la vie dans la polis (cité).'
      },
      {
        question: 'L’expression « L’homme est un loup pour l’homme » illustre l’état de nature selon :',
        options: ['Rousseau', 'Thomas Hobbes', 'Aristote', 'Kant'],
        correctIndex: 1,
        explanation: 'Dans le Léviathan, Hobbes décrit l’état de nature comme une guerre de tous contre tous.'
      },
      {
        question: 'Chez Rousseau, le contrat social vise à soumettre les citoyens à :',
        options: ['Un tyran absolu', 'La volonté générale orientée vers le bien commun', 'L’instinct pur', 'La loi du plus fort'],
        correctIndex: 1,
        explanation: 'Obéir à la loi qu’on s’est prescrite est liberté.'
      },
      {
        question: 'Le concept d’« insociable sociabilité » appartient à :',
        options: ['Emmanuel Kant', 'Platon', 'Auguste Comte', 'Spinoza'],
        correctIndex: 0,
        explanation: 'Kant l’expose dans son Idée d’une histoire universelle au point de vue cosmopolitique.'
      }
    ],
    lexicon: [
      { term: 'Contrat social', definition: 'Pacte théorique par lequel des individus instituent une société politique et des lois communes.' },
      { term: 'Volonté générale', definition: 'Chez Rousseau, volonté du corps politique visant l’intérêt commun, distincte de la simple somme d’intérêts privés.' }
    ]
  },
  {
    id: 'tle-philo-07-conscience-inconscient',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Conscience et inconscient',
    subtitle: 'Du cogito cartésien à l’inconscient psychique de Freud',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir la conscience psychologique et morale (Descartes, Husserl, Sartre)',
      'Expliquer l’hypothèse freudienne de l’inconscient (Ça, Moi, Surmoi ; refoulement)',
      'Évaluer le débat sur la responsabilité face à l’inconscient (critique d’Alain et Sartre)'
    ],
    memo: [
      'Pour Descartes, la conscience est transparente à elle-même (« Je pense, donc je suis »). Freud montre que le Moi « n’est pas maître dans sa propre maison » : des désirs refoulés dans l’inconscient agissent via rêves, lapsus et névroses.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-07-1',
        title: '1. La conscience : transparence et intentionnalité',
        paragraphs: [
          'La conscience est la connaissance immédiate que le sujet a de ses pensées, de ses actes et du monde. Par le doute méthodique, Descartes découvre le Cogito (« Je pense, donc je suis ») comme première vérité indubitable.',
          'Au XXe siècle, Husserl montre que « toute conscience est conscience de quelque chose » (intentionnalité) : elle n’est pas une boîte fermée mais une ouverture au monde.'
        ],
        table: {
          headers: ['Instance (2e topique de Freud)', 'Rôle et principe'],
          rows: [
            ['Le Ça', 'Réservoir inconscient des pulsions ; obéit au principe de plaisir'],
            ['Le Surmoi', 'Intériorisation des interdits parentaux et sociaux (conscience morale / censure)'],
            ['Le Moi', 'Instance médiatrice confrontée au principe de réalité (entre Ça, Surmoi et monde)']
          ]
        }
      },
      {
        id: 'sec-tle-philo-07-2',
        title: '2. L’inconscient freudien et ses critiques',
        paragraphs: [
          'Sigmund Freud postule un inconscient psychique dynamique : des représentations inacceptables sont maintenues hors de la conscience par le refoulement, mais s’expriment de façon déguisée dans les rêves, les actes manqués, les lapsus et les symptômes névrotiques. La psychanalyse vise à en prendre conscience (« Là où était du Ça doit advenir du Moi »).',
          'Toutefois, Alain et Sartre critiquent l’inconscient comme une excuse commode (« mauvaise foi ») qui déresponsabiliserait le sujet libre.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Critique de Sartre',
          body: 'Pour Sartre, le refoulement lui-même suppose une forme de choix conscient (mauvaise foi) : l’homme reste responsable de ses actes.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-07-1',
        title: 'Exercice 1 : Intentionnalité',
        statement: 'Expliquez la formule de Husserl : « Toute conscience est conscience de quelque chose. »',
        solution: 'La conscience n’est pas un contenu clos mais un mouvement de visée vers un objet extérieur, un souvenir ou une idée.'
      },
      {
        id: 'ex-tle-philo-07-2',
        title: 'Exercice 2 : Indices de l’inconscient',
        statement: 'Citez trois manifestations de l’inconscient selon Freud dans la vie quotidienne.',
        solution: 'Le rêve (voie royale), le lapsus (erreur de parole révélatrice) et l’acte manqué (oubli ou geste involontaire significatif).'
      },
      {
        id: 'ex-tle-philo-07-3',
        title: 'Exercice 3 : Psychanalyse et liberté',
        statement: 'La découverte de l’inconscient condamne-t-elle l’être humain à être esclave de ses pulsions ?',
        solution: 'Non : Freud conçoit la cure psychanalytique pour élargir le champ de lucidité et de maîtrise du Moi sur ce qui le déterminait à son insu.'
      }
    ],
    quiz: [
      {
        question: 'La formule « Le Moi n’est pas maître dans sa propre maison » résume la thèse de :',
        options: ['Descartes', 'Sigmund Freud', 'Platon', 'Aristote'],
        correctIndex: 1,
        explanation: 'Freud compare la psychanalyse à une troisième blessure narcissique après Copernic et Darwin.'
      },
      {
        question: 'Dans la seconde topique freudienne, l’instance qui intériorise les interdits moraux et parentaux est :',
        options: ['Le Ça', 'Le Moi', 'Le Surmoi', 'Le Cogito'],
        correctIndex: 2,
        explanation: 'Le Surmoi exerce la censure morale et la culpabilité.'
      },
      {
        question: 'Quel philosophe critique l’inconscient freudien au nom de la liberté et dénonce la « mauvaise foi » ?',
        options: ['Jean-Paul Sartre', 'Sigmund Freud', 'Karl Marx', 'Spinoza'],
        correctIndex: 0,
        explanation: 'Sartre refuse d’admettre un autre sujet caché dans le psychisme qui excuserait nos actes.'
      },
      {
        question: 'Pour Husserl, la propriété fondamentale de la conscience d’être toujours tendue vers un objet s’appelle :',
        options: ['Le refoulement', 'L’intentionnalité', 'L’ataraxie', 'Le déterminisme'],
        correctIndex: 1,
        explanation: 'Toute conscience vise quelque chose.'
      }
    ],
    lexicon: [
      { term: 'Refoulement', definition: 'Mécanisme inconscient repoussant hors de la conscience des désirs ou souvenirs jugés inacceptables.' },
      { term: 'Mauvaise foi', definition: 'Chez Sartre, attitude par laquelle un sujet se ment à lui-même pour fuir sa liberté et sa responsabilité.' }
    ]
  },
  {
    id: 'tle-philo-08-liberte',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'La liberté',
    subtitle: 'Libre arbitre, déterminisme, autonomie et responsabilité',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer licence (faire ce qu’on veut), libre arbitre et autonomie morale',
      'Comprendre la critique du libre arbitre par le déterminisme (Spinoza)',
      'Articuler liberté, obéissance à la loi et responsabilité (Rousseau, Kant, Sartre)'
    ],
    memo: [
      'La liberté n’est pas le simple caprice (licence) : chez Spinoza, le libre arbitre est une illusion née de l’ignorance des causes qui nous déterminent. Pour Rousseau et Kant, être libre c’est être autonome (obéir à la loi rationnelle qu’on s’est donnée).'
    ],
    sections: [
      {
        id: 'sec-tle-philo-08-1',
        title: '1. Libre arbitre et illusion déterministe',
        paragraphs: [
          'Le libre arbitre désigne le pouvoir de choisir sans être contraint par des causes antérieures (Descartes). Or Spinoza objecte que les hommes se croient libres « parce qu’ils ont conscience de leurs désirs mais ignorent les causes qui les déterminent » : la vraie liberté consiste à comprendre la nécessité naturelle.',
          'De même, les sciences humaines (sociologie, psychanalyse) mettent en évidence des déterminismes sociaux et psychiques.'
        ],
        table: {
          headers: ['Conception de la liberté', 'Auteur', 'Idée clé'],
          rows: [
            ['Libre arbitre', 'Descartes', 'Pouvoir de vouloir ou de ne pas vouloir sans contrainte'],
            ['Critique déterministe', 'Spinoza', 'Connaissance rationnelle des causes plutôt qu’illusion d’un choix sans cause'],
            ['Autonomie morale et politique', 'Rousseau, Kant', 'Obéir à la loi que l’on se prescrit (devoir, volonté générale)'],
            ['Liberté existentielle', 'Jean-Paul Sartre', '« L’existence précède l’essence » : l’homme est condamné à être libre']
          ]
        }
      },
      {
        id: 'sec-tle-philo-08-2',
        title: '2. Liberté, loi et responsabilité',
        paragraphs: [
          'Si tout était permis (licence), le plus fort opprimerait le plus faible. « La liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui » (Déclaration de 1789). Chez Sartre, même en situation contraignante, l’homme se définit par ses choix et porte l’entière responsabilité de ses actes.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Rousseau sur la loi',
          body: '« L’obéissance à la loi qu’on s’est prescrite est liberté. »'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-08-1',
        title: 'Exercice 1 : Licence vs Autonomie',
        statement: 'Pourquoi confondre liberté et « faire tout ce qui me plaît » détruit-il la liberté ?',
        solution: 'Faire uniquement ce qui nous plaît, c’est obéir aveuglément à nos impulsions (esclavage des passions) et menacer la liberté d’autrui.'
      },
      {
        id: 'ex-tle-philo-08-2',
        title: 'Exercice 2 : La pierre de Spinoza',
        statement: 'Que veut montrer Spinoza en imaginant une pierre qui pense alors qu’elle est lancée en l’air ?',
        solution: 'Elle croirait voler librement par sa propre décision, ignorant la main qui l’a lancée : image de l’illusion du libre arbitre.'
      },
      {
        id: 'ex-tle-philo-08-3',
        title: 'Exercice 3 : Responsabilité sartrienne',
        statement: 'Expliquez « L’homme est condamné à être libre » chez Sartre.',
        solution: 'L’homme n’a pas choisi d’exister, mais dès qu’il existe, il ne peut s’empêcher de choisir (ne pas choisir est encore un choix) et en est responsable.'
      }
    ],
    quiz: [
      {
        question: 'Quel philosophe considère le libre arbitre comme une illusion due à l’ignorance des causes ?',
        options: ['Descartes', 'Spinoza', 'Sartre', 'Bergson'],
        correctIndex: 1,
        explanation: 'Spinoza montre que tout obéit à la nécessité naturelle.'
      },
      {
        question: 'L’autonomie au sens kantien et rousseauiste signifie :',
        options: [
          'L’absence totale de règles',
          'La soumission volontaire à la loi rationnelle que l’on se donne à soi-même',
          'L’obéissance aveugle à un maître étranger',
          'Le hasard pur'
        ],
        correctIndex: 1,
        explanation: 'Auto-nomos = se donner sa propre loi.'
      },
      {
        question: 'La formule « L’existence précède l’essence » signifie chez Sartre que :',
        options: [
          'L’homme a un destin fixé avant de naître',
          'L’homme existe d’abord puis se définit librement par ses actes et projets',
          'Les objets techniques sont libres',
          'La liberté est impossible'
        ],
        correctIndex: 1,
        explanation: 'Aucune nature humaine préétablie ne dicte nos choix.'
      },
      {
        question: 'Comment appelle-t-on le fait d’agir selon ses seuls caprices immédiats sans règle ni limite ?',
        options: ['L’autonomie', 'La licence', 'La vertu', 'La justice'],
        correctIndex: 1,
        explanation: 'La licence s’oppose à la liberté réglée par la raison et la loi.'
      }
    ],
    lexicon: [
      { term: 'Déterminisme', definition: 'Doctrine selon laquelle tout événement (y compris humain) est nécessairement produit par des causes antérieures.' },
      { term: 'Autonomie', definition: 'Capacité d’un sujet rationnel à se gouverner selon des lois qu’il reconnaît et institue lui-même.' }
    ]
  },
  {
    id: 'tle-philo-09-etat',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'L’État : souveraineté, justice et légitimité',
    subtitle: 'Fonctions de l’État, État de droit, séparation des pouvoirs et critiques',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir l’État, la souveraineté et le « monopole de la violence légitime » (Max Weber)',
      'Expliquer les garanties de l’État de droit (séparation des pouvoirs de Montesquieu)',
      'Confronter les justifications de l’État (Hobbes, Hegel) à ses critiques (anarchisme, Marx)'
    ],
    memo: [
      'L’État est l’institution souveraine qui garantit la sécurité, la justice et l’intérêt général sur un territoire donné. Pour éviter la tyrannie, l’État de droit repose sur la constitution et la séparation des pouvoirs (législatif, exécutif, judiciaire).'
    ],
    sections: [
      {
        id: 'sec-tle-philo-09-1',
        title: '1. Nécessité et légitimité de l’État',
        paragraphs: [
          'Max Weber définit l’État moderne par « le monopole de la violence physique légitime » : seul l’État (police, justice, armée) est habilité à user de la contrainte selon la loi, mettant fin à la vengeance privée.',
          'Pour Spinoza, « la fin de l’État est en réalité la liberté » : il protège les citoyens contre la peur et assure la paix civile.'
        ],
        table: {
          headers: ['Courant / Penseur', 'Position sur l’État'],
          rows: [
            ['Hobbes / Spinoza', 'L’État garantit la sécurité, la paix et la liberté civile'],
            ['Montesquieu', '« Pour qu’on ne puisse abuser du pouvoir, il faut que par la disposition des choses, le pouvoir arrête le pouvoir »'],
            ['Karl Marx', 'L’État est historiquement l’instrument de domination de la classe économiquement dominante'],
            ['Anarchisme (Bakounine, Proudhon)', 'Tout État est oppressif et doit être aboli au profit d’associations libres']
          ]
        }
      },
      {
        id: 'sec-tle-philo-09-2',
        title: '2. État de droit et désobéissance civile',
        paragraphs: [
          'Un État est légitime lorsqu’il respecte les droits fondamentaux et la séparation des trois pouvoirs (législatif, exécutif, judiciaire). Lorsqu’une loi contredit gravement la justice ou la conscience morale (ex. ségrégation, dictature), des penseurs comme Thoreau, Gandhi ou Martin Luther King justifient la désobéissance civile pacifique.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Légalité vs Légitimité',
          body: 'Une mesure peut être légale (votée selon les formes) tout en étant illégitime si elle viole la justice fondamentale.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-09-1',
        title: 'Exercice 1 : Monopole de la violence légitime',
        statement: 'Pourquoi Max Weber qualifie-t-il de « légitime » la contrainte exercée par l’État ?',
        solution: 'Parce qu’elle est encadrée par la loi, acceptée par les citoyens et destinée à empêcher la violence privée arbitraire.'
      },
      {
        id: 'ex-tle-philo-09-2',
        title: 'Exercice 2 : Séparation des pouvoirs',
        statement: 'Citez les trois pouvoirs distingués par Montesquieu et le danger de leur concentration.',
        solution: 'Législatif (faire les lois), exécutif (appliquer), judiciaire (juger). S’ils sont réunis dans les mêmes mains, il n’y a plus de liberté mais despotisme.'
      },
      {
        id: 'ex-tle-philo-09-3',
        title: 'Exercice 3 : Critique marxiste',
        statement: 'Comment Karl Marx analyse-t-il le rôle de l’État dans la société capitaliste ?',
        solution: 'Il y voit un appareil au service de la bourgeoisie pour protéger la propriété privée et maintenir l’ordre social inégalitaire.'
      }
    ],
    quiz: [
      {
        question: 'Qui a défini l’État par le « monopole de la violence physique légitime » ?',
        options: ['Montesquieu', 'Max Weber', 'Platon', 'Rousseau'],
        correctIndex: 1,
        explanation: 'Formule célèbre de Max Weber dans Le Savant et le Politique.'
      },
      {
        question: 'Quel penseur théorise la séparation des pouvoirs législatif, exécutif et judiciaire dans « L’Esprit des lois » ?',
        options: ['Hobbes', 'Montesquieu', 'Marx', 'Bakounine'],
        correctIndex: 1,
        explanation: 'Le pouvoir doit arrêter le pouvoir pour garantir la liberté politique.'
      },
      {
        question: 'Pour Spinoza, la véritable finalité de l’État est :',
        options: ['La terreur absolue', 'La liberté et la sécurité des citoyens', 'La richesse d’un seul roi', 'La guerre permanente'],
        correctIndex: 1,
        explanation: 'Traité théologico-politique, chapitre XX.'
      },
      {
        question: 'La désobéissance civile (Thoreau, Gandhi) consiste à :',
        options: [
          'Commettre des violences secrètes',
          'Refuser publiquement et pacifiquement d’obéir à une loi jugée gravement injuste',
          'Ne jamais payer aucun service',
          'Abolir toute justice'
        ],
        correctIndex: 1,
        explanation: 'Elle accepte la sanction légale pour éveiller la conscience morale publique.'
      }
    ],
    lexicon: [
      { term: 'État de droit', definition: 'État dans lequel la puissance publique elle-même est soumise au respect du droit et des libertés fondamentales.' },
      { term: 'Souveraineté', definition: 'Autorité suprême d’un État qui n’est subordonnée à aucun pouvoir supérieur.' }
    ]
  }
];
