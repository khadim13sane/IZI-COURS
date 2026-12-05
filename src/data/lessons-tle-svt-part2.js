export const LESSONS_TLE_SVT_PART2 = [
  {
    id: 'tle-svt-16-regulation-glycemie',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'L2, S1, S2',
    title: 'La régulation de la glycémie',
    subtitle: 'Insuline hypoglycémiante, glucagon hyperglycémiant et diabètes',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir la glycémie (~1 g/L) et les réserves glucidiques (glycogène hépatique et musculaire)',
      'Expliquer l’action antagoniste des deux hormones pancréatiques (insuline et glucagon)',
      'Distinguer diabète de type 1 (insulinodépendant) et diabète de type 2'
    ],
    memo: [
      'La glycémie normale oscille autour de 1 g/L (0,8 à 1,1 g/L à jeun). Hyperglycémie → cellules β des îlots de Langerhans sécrètent l’INSULINE (seule hormone hypoglycémiante). Hypoglycémie → cellules α sécrètent le GLUCAGON (hyperglycémiant).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-16-1',
        title: '1. Rôle du pancréas endocrine et du foie',
        paragraphs: [
          'Le pancréas est une glande mixte : sa partie exocrine sécrète le suc digestif, et ses îlots de Langerhans (endocrine) détectent directement la glycémie et libèrent insuline (cellules β) ou glucagon (cellules α).'
        ],
        table: {
          headers: ['Hormone', 'Cellules productrices', 'Effets sur les organes cibles'],
          rows: [
            ['Insuline (hypoglycémiante)', 'Cellules β (îlots de Langerhans)', 'Stimule entrée du glucose dans foie/muscles/tissus adipeux, glycogenèse et lipogenèse ; inhibe glycogénolyse'],
            ['Glucagon (hyperglycémiant)', 'Cellules α (îlots de Langerhans)', 'Stimule la glycogénolyse hépatique (libération de glucose dans le sang) et la néoglucogenèse']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-16-1',
        title: 'Exercice 1 : Ablation du pancréas',
        statement: 'Que provoque l’ablation totale du pancréas (pancréatectomie) chez un animal ?',
        solution: 'Une hyperglycémie sévère et une glycosurie (diabète sucré) par absence d’insuline, accompagnées de troubles digestifs.'
      },
      {
        id: 'ex-tle-svt-16-2',
        title: 'Exercice 2 : Diabète type 1 vs type 2',
        statement: 'Comparez la cause du diabète de type 1 et celle du diabète de type 2.',
        solution: 'Type 1 : destruction auto-immune des cellules β (absence d’insuline, traité par injections d’insuline). Type 2 : résistance des cellules cibles à l’insuline (souvent lié au surpoids/sédentarité).'
      },
      {
        id: 'ex-tle-svt-16-3',
        title: 'Exercice 3 : Foie vs Muscle',
        statement: 'Pourquoi le foie peut-il libérer du glucose dans le sang à jeun alors que le muscle ne le peut pas ?',
        solution: 'Seul le foie possède l’enzyme glucose-6-phosphatase permettant au glucose issu du glycogène de ressortir dans la circulation sanguine.'
      }
    ],
    quiz: [
      {
        question: 'Quelle est la seule hormone hypoglycémiante de l’organisme ?',
        options: ['Le glucagon', 'L’insuline', 'L’adrénaline', 'Le cortisol'],
        correctIndex: 1,
        explanation: 'De nombreuses hormones sont hyperglycémiantes, mais seule l’insuline abaisse la glycémie.'
      },
      {
        question: 'Les cellules β des îlots de Langerhans du pancréas sécrètent :',
        options: ['Le glucagon', 'L’insuline', 'La pepsine', 'La bile'],
        correctIndex: 1,
        explanation: 'Cellules β → insuline ; cellules α → glucagon.'
      },
      {
        question: 'Après un repas riche en glucides, l’insuline stimule dans le foie :',
        options: ['La glycogénolyse', 'La glycogenèse (mise en réserve sous forme de glycogène)', 'La sécrétion d’acide', 'La néoglucogenèse'],
        correctIndex: 1,
        explanation: 'Elle stocke l’excès de glucose.'
      },
      {
        question: 'Le diabète de type 1 est causé par :',
        options: [
          'Un excès de sucre ponctuel',
          'La destruction auto-immune des cellules β productrices d’insuline',
          'Une carence en iode',
          'Une infection par le VIH'
        ],
        correctIndex: 1,
        explanation: 'C’est un diabète insulinodépendant.'
      }
    ],
    lexicon: [
      { term: 'Glycogenèse', definition: 'Synthèse de glycogène à partir du glucose dans le foie et les muscles.' },
      { term: 'Glycogénolyse', definition: 'Hydrolyse du glycogène hépatique libérant du glucose dans le sang lors du jeûne.' }
    ]
  },
  {
    id: 'tle-svt-17-systeme-immunitaire',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'L2, S1, S2',
    title: 'Le système immunitaire : soi, non-soi, organes et cellules',
    subtitle: 'CMH (HLA), organes lymphoïdes primaires/secondaires et leucocytes',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer la reconnaissance du soi et du non-soi (marqueurs CMH / HLA, antigènes)',
      'Distinguer organes lymphoïdes centraux (moelle osseuse, thymus) et périphériques (ganglions, rate)',
      'Identifier les principales cellules immunitaires (phagocytes, lymphocytes B et T)'
    ],
    memo: [
      'Le système immunitaire tolère le « soi » (marqueurs CMH propres à chaque individu) et élimine le « non-soi » (antigènes étrangers ou cellules modifiées). Tous les leucocytes naissent dans la moelle osseuse rouge ; les LB y maturent, tandis que les LT maturent dans le thymus.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-17-1',
        title: '1. Organes et cellules de l’immunité',
        paragraphs: [
          'Les organes lymphoïdes primaires (centraux) assurent la production et la maturation des lymphocytes : moelle osseuse (production de toutes les cellules sanguines + maturation des LB) et thymus (maturation des LT). Les organes secondaires (ganglions lymphatiques, rate, amygdales) sont les lieux de rencontre avec les antigènes et de déclenchement des réponses adaptatives.'
        ],
        table: {
          headers: ['Cellule immunitaire', 'Rôle principal'],
          rows: [
            ['Phagocytes (macrophages, granulocytes)', 'Immunité innée : phagocytose rapide des microbes et présentation de l’antigène (CPA)'],
            ['Lymphocytes B (LB)', 'Immunité humorale : se différencient en plasmocytes sécréteurs d’anticorps'],
            ['Lymphocytes T4 (LT4 / auxiliaires)', 'Pivot central : sécrètent des interleukines activant LB et LT8'],
            ['Lymphocytes T8 (LT8 → LTc)', 'Immunité cellulaire : détruisent par contact les cellules infectées ou cancéreuses']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-17-1',
        title: 'Exercice 1 : Greffe de peau',
        statement: 'Pourquoi une autogreffe de peau réussit-elle toujours alors qu’une allogreffe (entre deux personnes non jumeaux) est rejetée sans traitement ?',
        solution: 'Les cellules du donneur portent des molécules du CMH (HLA) différentes : elles sont reconnues comme non-soi et détruites par les lymphocytes T cytotoxiques.'
      },
      {
        id: 'ex-tle-svt-17-2',
        title: 'Exercice 2 : Maturation des lymphocytes',
        statement: 'Où naissent et où acquièrent leur immunocompétence les lymphocytes T ?',
        solution: 'Ils naissent dans la moelle osseuse rouge et acquièrent leur immunocompétence dans le thymus.'
      },
      {
        id: 'ex-tle-svt-17-3',
        title: 'Exercice 3 : Antigène',
        statement: 'Définissez un antigène.',
        solution: 'Toute molécule reconnue comme étrangère (ou modifiée) par l’organisme et capable de déclencher une réponse immunitaire spécifique.'
      }
    ],
    quiz: [
      {
        question: 'Dans quel organe les lymphocytes T (LT) acquièrent-ils leur maturation (immunocompétence) ?',
        options: ['La rate', 'Le thymus', 'Le foie', 'Les reins'],
        correctIndex: 1,
        explanation: 'T vient de Thymus (B vient de Bone marrow / moelle osseuse).'
      },
      {
        question: 'Les marqueurs moléculaires membranaires définissant l’identité biologique du « soi » chez l’Homme forment le :',
        options: ['Système CMH / HLA', 'Système solaire', 'Complexe QRS', 'Caryotype'],
        correctIndex: 0,
        explanation: 'Complexe Majeur d’Histocompatibilité.'
      },
      {
        question: 'Les cellules qui englobent et digèrent non spécifiquement les bactéries dès leur entrée sont :',
        options: ['Les hématies', 'Les phagocytes (granulocytes, macrophages)', 'Les plaquettes', 'Les neurones'],
        correctIndex: 1,
        explanation: 'La phagocytose est la première ligne de défense cellulaire innée.'
      },
      {
        question: 'Les ganglions lymphatiques et la rate sont des :',
        options: [
          'Organes lymphoïdes primaires',
          'Organes lymphoïdes secondaires (lieux d’activation immunitaire)',
          'Glandes digestives',
          'Organes respiratoires'
        ],
        correctIndex: 1,
        explanation: 'Ils gonflent lors d’une infection en raison de la prolifération des lymphocytes.'
      }
    ],
    lexicon: [
      { term: 'CMH (HLA)', definition: 'Complexe Majeur d’Histocompatibilité : protéines membranaires propres à chaque individu définissant le soi.' },
      { term: 'Antigène', definition: 'Molécule reconnue comme étrangère déclenchant une réaction immunitaire spécifique.' }
    ]
  },
  {
    id: 'tle-svt-18-reponse-immunitaire',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'L2, S1, S2',
    title: 'La réponse immunitaire : innée et adaptative',
    subtitle: 'Réaction inflammatoire, voie humorale (anticorps) et voie cellulaire (LTc)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Décrire la réponse immunitaire non spécifique (barrières, inflammation, phagocytose)',
      'Expliquer les étapes de la réponse spécifique humorale (LB → plasmocytes → anticorps → complexe immun)',
      'Expliquer la réponse spécifique cellulaire (LT8 → LTc) et le rôle pivot des LT4 et de la mémoire'
    ],
    memo: [
      'Immunité innée = immédiate et non spécifique (inflammation + phagocytose). Immunité adaptative = spécifique et mémorisée : voie humorale (anticorps contre pathogènes extracellulaires) et voie cellulaire (LTc par perforine contre cellules infectées/greffons). Les LT4 coordonnent les deux via l’interleukine-2.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-18-1',
        title: '1. Coopération cellulaire et deux voies spécifiques',
        paragraphs: [
          'Après sélection clonale par l’antigène et activation par les interleukines des LT4 auxiliaires (eux-mêmes activés par les macrophages CPA), les clones sélectionnés prolifèrent et se différencient en cellules effectrices et en cellules mémoires (réponse secondaire beaucoup plus rapide et intense).'
        ],
        table: {
          headers: ['Voie spécifique', 'Cellules effectrices', 'Cibles et mécanisme'],
          rows: [
            ['Médiation humorale (RIMH)', 'LB → Plasmocytes sécrétant des anticorps (Ig)', 'Bactéries, toxines libres → formation de complexes immuns neutralisés puis phagocytés'],
            ['Médiation cellulaire (RIMC)', 'LT8 → Lymphocytes T cytotoxiques (LTc)', 'Cellules infectées par virus, cancéreuses ou greffées → lyse par perforine (baiser de la mort)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-18-1',
        title: 'Exercice 1 : Réponse primaire vs secondaire',
        statement: 'Comparez la courbe de production d’anticorps après un 1er contact et après un 2e contact avec le même antigène.',
        solution: 'Lors du 2e contact, grâce aux lymphocytes mémoires, la latence est plus courte, la production d’anticorps est beaucoup plus rapide, massive et durable.'
      },
      {
        id: 'ex-tle-svt-18-2',
        title: 'Exercice 2 : Rôle des anticorps',
        statement: 'Un anticorps détruit-il directement une bactérie tout seul ?',
        solution: 'Non : il se fixe spécifiquement sur l’antigène (complexe immun), neutralisant la toxine ou agglutinant les bactéries pour faciliter leur phagocytose par les macrophages.'
      },
      {
        id: 'ex-tle-svt-18-3',
        title: 'Exercice 3 : Absence de LT4',
        statement: 'Pourquoi la destruction des LT4 paralyse-t-elle aussi bien la voie humorale que la voie cellulaire ?',
        solution: 'Parce que les LT4 sécrètent les interleukines indispensables à l’amplification et à la différenciation des LB et des LT8.'
      }
    ],
    quiz: [
      {
        question: 'Quelles cellules sécrètent massivement les anticorps circulants ?',
        options: ['Les macrophages', 'Les plasmocytes (issus des LB)', 'Les LT8 cytotoxiques', 'Les hématies'],
        correctIndex: 1,
        explanation: 'Les LB activés se différencient en plasmocytes.'
      },
      {
        question: 'La destruction d’une cellule infectée par un virus grâce à la perforine est assurée par :',
        options: ['Les anticorps seuls', 'Les lymphocytes T cytotoxiques (LTc)', 'Les plaquettes', 'L’insuline'],
        correctIndex: 1,
        explanation: 'C’est l’immunité à médiation cellulaire.'
      },
      {
        question: 'Les quatre signes classiques de la réaction inflammatoire aiguë locale sont :',
        options: [
          'Rougeur, chaleur, gonflement (œdème) et douleur',
          'Froid, pâleur, paralysie et sommeil',
          'Fièvre seule',
          'Production d’anticorps uniquement'
        ],
        correctIndex: 0,
        explanation: 'Liés à la vasodilatation et à l’afflux de plasma et phagocytes.'
      },
      {
        question: 'La rapidité et l’amplitude de la réponse lors d’une deuxième infection par le même microbe s’expliquent par :',
        options: [
          'Les lymphocytes B et T mémoires',
          'La baisse de température',
          'L’oubli immunitaire',
          'La destruction des ganglions'
        ],
        correctIndex: 0,
        explanation: 'La mémoire immunitaire fonde le principe de la vaccination.'
      }
    ],
    lexicon: [
      { term: 'Complexe immun', definition: 'Association spécifique d’un anticorps et de son antigène facilitant l’élimination par phagocytose.' },
      { term: 'Interleukines', definition: 'Messagers chimiques (cytokines) sécrétés notamment par les LT4 pour stimuler LB et LT8.' }
    ]
  },
  {
    id: 'tle-svt-19-vih-sida',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'L2, S1, S2',
    title: 'Dysfonctionnement du système immunitaire : l’infection au VIH/sida',
    subtitle: 'Rétrovirus, cible LT4, phases de l’infection, dépistage et prévention',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Décrire la structure du VIH (rétrovirus à ARN et transcriptase inverse) et son cycle dans le LT4',
      'Expliquer les trois phases de l’infection (primo-infection, phase asymptomatique, phase sida déclaré)',
      'Connaître les modes de transmission, le dépistage (ELISA / Western Blot) et les traitements (ARV)'
    ],
    memo: [
      'Le VIH est un rétrovirus (ARN + transcriptase inverse) qui infecte et détruit progressivement les lymphocytes T4 (récepteur CD4). Quand le taux de LT4 s’effondre (< 200/mm³), les défenses s’écroulent (phase sida) face aux maladies opportunistes. Les antirétroviraux (ARV) bloquent la multiplication virale.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-19-1',
        title: '1. Cycle du VIH et évolution clinique',
        paragraphs: [
          'Le VIH se fixe sur la protéine CD4 des LT4 grâce à sa glycoprotéine gp120. Sa transcriptase inverse copie son ARN viral en ADN proviral intégré au génome du LT4, détournant la cellule pour produire de nouveaux virus.',
          'Évolution : 1) Primo-infection (quelques semaines, pic viral puis apparition d’anticorps anti-VIH = séropositivité) ; 2) Phase asymptomatique (plusieurs années, lutte active mais baisse lente des LT4) ; 3) Phase sida (< 200 LT4/mm³ : infections opportunistes comme tuberculose, candidose, sarcome de Kaposi).'
        ],
        table: {
          headers: ['Aspect', 'Faits essentiels'],
          rows: [
            ['Voies de transmission', 'Rapports sexuels non protégés, sang contaminé, mère-enfant (grossesse, accouchement, allaitement)'],
            ['Voies NON contaminantes', 'Poignée de main, repas partagé, moustique, toilettes, salive courante'],
            ['Dépistage & Traitement', 'Tests rapides / ELISA confirmés par Western Blot ; trithérapie ARV (bloque transcriptase inverse, protéase...)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-19-1',
        title: 'Exercice 1 : Séropositivité',
        statement: 'Que signifie être « séropositif pour le VIH » et pourquoi peut-on être séropositif sans avoir encore le sida ?',
        solution: 'Être séropositif signifie posséder des anticorps anti-VIH dans le sérum. Durant la phase asymptomatique, le système immunitaire contient encore le virus et aucune maladie opportuniste grave n’est apparue.'
      },
      {
        id: 'ex-tle-svt-19-2',
        title: 'Exercice 2 : Mode d’action des ARV',
        statement: 'Expliquez pourquoi la trithérapie antirétrovirale associe trois molécules ciblant différentes étapes du cycle viral.',
        solution: 'Pour bloquer plusieurs enzymes clés (transcriptase inverse, intégrase, protéase) simultanément et éviter l’apparition de souches virales résistantes.'
      },
      {
        id: 'ex-tle-svt-19-3',
        title: 'Exercice 3 : Maladie opportuniste',
        statement: 'Qu’est-ce qu’une maladie opportuniste et pourquoi apparaît-elle en phase sida ?',
        solution: 'Une infection bénigne chez un sujet sain qui devient grave ou mortelle lorsque le déficit en LT4 paralyse les défenses immunitaires.'
      }
    ],
    quiz: [
      {
        question: 'Quelle cellule immunitaire clé est la cible principale du VIH ?',
        options: ['Le globule rouge', 'Le lymphocyte T4 (porteur du récepteur CD4)', 'Le plasmocyte seul', 'La plaquette'],
        correctIndex: 1,
        explanation: 'La destruction des LT4 désorganise tout le système immunitaire.'
      },
      {
        question: 'Quelle enzyme virale permet au VIH de copier son ARN en ADN dans la cellule hôte ?',
        options: ['L’amylase', 'La transcriptase inverse (rétrotranscriptase)', 'L’ARN polymérase digestive', 'La lipase'],
        correctIndex: 1,
        explanation: 'D’où le nom de « rétrovirus ».'
      },
      {
        question: 'La séropositivité au VIH est détectée par :',
        options: [
          'La présence d’anticorps anti-VIH dans le sang (test ELISA / Western Blot)',
          'La couleur de la peau',
          'Un électrocardiogramme',
          'Une radiographie osseuse'
        ],
        correctIndex: 0,
        explanation: 'Un individu séropositif a fabriqué des anticorps suite au contact avec le virus.'
      },
      {
        question: 'Quel moyen NE transmet PAS le VIH ?',
        options: [
          'Le partage d’aiguilles souillées',
          'Les piqûres de moustiques ou le partage d’un repas',
          'Les rapports sexuels non protégés',
          'La transmission mère-enfant sans traitement'
        ],
        correctIndex: 1,
        explanation: 'Le VIH ne se multiplie pas chez le moustique et ne survit pas à l’air libre ou dans l’alimentation.'
      }
    ],
    lexicon: [
      { term: 'Rétrovirus', definition: 'Virus à ARN capable de synthétiser de l’ADN grâce à une enzyme : la transcriptase inverse.' },
      { term: 'Maladie opportuniste', definition: 'Infection profitant de l’effondrement des défenses immunitaires pour se développer.' }
    ]
  },
  {
    id: 'tle-svt-20-aides-immunite',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'L2, S1, S2',
    title: 'Aides à la réponse immunitaire',
    subtitle: 'Asepsie, antisepsie, vaccination (préventive) et sérothérapie (curative)',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Distinguer asepsie, antisepsie et antibiothérapie',
      'Comparer vaccination (immunité active durable, préventive) et sérothérapie (immunité passive immédiate, curative)',
      'Expliquer l’intérêt des rappels vaccinaux et de la couverture vaccinale'
    ],
    memo: [
      'Vaccination : injection d’antigènes atténués/tués → stimule l’organisme à produire ses propres anticorps et cellules mémoires (immunité active, lente à s’installer mais durable, préventive). Sérothérapie : injection d’anticorps prêts → protection immédiate mais brève (immunité passive, curative).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-20-1',
        title: '1. Comparaison Vaccination vs Sérothérapie',
        paragraphs: [
          'Lors d’une blessure souillée suspecte de tétanos chez un sujet non vacciné, on associe sérothérapie (protection immédiate) et vaccination (relais durable : sérovaccination).'
        ],
        table: {
          headers: ['Critère', 'Vaccination', 'Sérothérapie'],
          rows: [
            ['Substance injectée', 'Antigène inoffensif (microbe tué, atténué, anatoxine)', 'Sérum contenant des anticorps spécifiques déjà formés'],
            ['Immunité conférée', 'Active (fabriquée par le sujet) + mémoire', 'Passive (apportée de l’extérieur, sans mémoire)'],
            ['Délai & Durée', 'Lente (quelques semaines) mais durable (mois/années)', 'Immédiate mais brève (2 à 3 semaines)'],
            ['Usage principal', 'Préventif', 'Curatif / urgence']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-20-1',
        title: 'Exercice 1 : Sérovaccination',
        statement: 'Pourquoi pratique-t-on une sérovaccination (sérum + vaccin) en cas de morsure suspecte de rage ou plaie tétanique ?',
        solution: 'Le sérum apporte des anticorps immédiats pour bloquer le pathogène tout de suite, le temps que le vaccin induise une immunité active durable.'
      },
      {
        id: 'ex-tle-svt-20-2',
        title: 'Exercice 2 : Asepsie vs Antisepsie',
        statement: 'Distinguez asepsie (ex. bloc opératoire) et antisepsie (ex. désinfection d’une plaie).',
        solution: 'L’asepsie est préventive (empêcher l’introduction de microbes par stérilisation) ; l’antisepsie détruit les microbes déjà présents sur un tissu vivant.'
      },
      {
        id: 'ex-tle-svt-20-3',
        title: 'Exercice 3 : Antibiotiques',
        statement: 'Pourquoi les antibiotiques sont-ils totalement inefficaces contre la grippe ou le VIH ?',
        solution: 'Parce que les antibiotiques ciblent uniquement les bactéries (paroi, métabolisme bactérien), jamais les virus.'
      }
    ],
    quiz: [
      {
        question: 'La vaccination confère à l’organisme une immunité :',
        options: [
          'Passive et immédiate de 15 jours',
          'Active, durable et fondée sur la mémoire immunitaire',
          'Non spécifique',
          'Due aux antibiotiques'
        ],
        correctIndex: 1,
        explanation: 'Le sujet fabrique lui-même ses plasmocytes et lymphocytes mémoires.'
      },
      {
        question: 'La sérothérapie consiste à injecter :',
        options: [
          'Des antigènes vivants',
          'Des anticorps spécifiques déjà fabriqués pour une action immédiate',
          'Des globules rouges',
          'Des antibiotiques'
        ],
        correctIndex: 1,
        explanation: 'Protection passive d’urgence.'
      },
      {
        question: 'À quoi servent les injections de rappel d’un vaccin ?',
        options: [
          'À réactiver et amplifier la mémoire immunitaire pour prolonger la protection',
          'À remplacer le sang',
          'À guérir une fracture',
          'À détruire les LT4'
        ],
        correctIndex: 0,
        explanation: 'Chaque rappel déclenche une réponse secondaire plus forte.'
      },
      {
        question: 'La stérilisation des instruments chirurgicaux avant une opération relève de :',
        options: ['L’asepsie', 'La sérothérapie', 'L’antibiothérapie', 'La phagocytose'],
        correctIndex: 0,
        explanation: 'L’asepsie prévient toute contamination.'
      }
    ],
    lexicon: [
      { term: 'Anatoxine', definition: 'Toxine bactérienne rendue inoffensive mais conservant son pouvoir antigénique (ex. vaccin antitétanique).' },
      { term: 'Sérovaccination', definition: 'Administration simultanée d’un sérum (effet immédiat) et d’un vaccin (effet durable).' }
    ]
  },
  {
    id: 'tle-svt-21-gametogenese',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Organes reproducteurs, gamètes et gamétogenèse',
    subtitle: 'Spermatogenèse vs ovogenèse, structure du spermatozoïde et de l’ovocyte II',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Annoter les appareils génitaux masculin (tubes séminifères) et féminin (ovaire, follicules)',
      'Comparer les étapes de la spermatogenèse et de l’ovogenèse',
      'Décrire la structure adaptée du spermatozoïde et de l’ovocyte II bloqué en métaphase II'
    ],
    memo: [
      'La spermatogenèse (continue dès la puberté dans les tubes séminifères) produit 4 spermatozoïdes haploïdes par spermatocyte I. L’ovogenèse (commencée avant la naissance, discontinue, achevée seulement lors de la fécondation) produit 1 ovule + globules polaires.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-21-1',
        title: '1. Comparaison Spermatogenèse vs Ovogenèse',
        paragraphs: [
          'Toutes deux comportent 4 phases : multiplication (mitoses), accroissement, maturation (méiose : 2n → n) et différenciation (spermiogenèse chez l’homme).'
        ],
        table: {
          headers: ['Critère', 'Spermatogenèse', 'Ovogenèse'],
          rows: [
            ['Lieu & chronologie', 'Tubes séminifères (testicules) ; continue de la puberté à la mort', 'Ovaires (follicules) ; débute chez le fœtus, pauses, s’arrête à la ménopause'],
            ['Achèvement de la méiose', 'Complète avant l’éjaculation (4 spermatozoïdes/cellule)', 'Bloquée en métaphase II à l’ovulation ; s’achève seulement s’il y a fécondation'],
            ['Cellules produites', '4 petits gamètes mobiles (tête + acrosome + flagelle)', '1 gros gamète riche en réserves + 2 globules polaires dégénératifs']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-21-1',
        title: 'Exercice 1 : Acrosome et pièce intermédiaire',
        statement: 'Quel rôle jouent l’acrosome et la pièce intermédiaire du spermatozoïde ?',
        solution: 'Acrosome : sac d’enzymes hydrolytiques permettant de percer les enveloppes de l’ovocyte. Pièce intermédiaire : riche en mitochondries fournissant l’ATP pour les battements du flagelle.'
      },
      {
        id: 'ex-tle-svt-21-2',
        title: 'Exercice 2 : Folliculogenèse',
        statement: 'Classez du plus jeune au plus mûr : follicule tertiaire (cavitaire), primaire, primordial, de De Graaf (mûr), secondaire.',
        solution: 'Primordial → primaire → secondaire → tertiaire (cavitaire) → follicule mûr de De Graaf.'
      },
      {
        id: 'ex-tle-svt-21-3',
        title: 'Exercice 3 : Rôle des cellules de Sertoli et Leydig',
        statement: 'Distinguez les fonctions des cellules de Sertoli et des cellules de Leydig dans le testicule.',
        solution: 'Sertoli (dans les tubes séminifères) : nourrissent et soutiennent les cellules germinales ; Leydig (tissu interstitiel) : sécrètent la testostérone.'
      }
    ],
    quiz: [
      {
        question: 'Au moment de l’ovulation chez la femme, le gamète femelle expulsé est bloqué en :',
        options: ['Prophase I', 'Métaphase II de méiose', 'Interphase G1', 'Télophase I'],
        correctIndex: 1,
        explanation: 'La méiose II ne s’achève que si un spermatozoïde féconde l’ovocyte II.'
      },
      {
        question: 'La testostérone est sécrétée dans le testicule par :',
        options: [
          'Les spermatozoïdes',
          'Les cellules interstitielles de Leydig',
          'La prostate',
          'L’hypophyse'
        ],
        correctIndex: 1,
        explanation: 'Les cellules de Leydig situées entre les tubes séminifères sont endocrines.'
      },
      {
        question: 'Combien de spermatozoïdes fonctionnels proviennent d’un seul spermatocyte I ?',
        options: ['1', '2', '4', '8'],
        correctIndex: 2,
        explanation: 'La méiose produit 4 spermatides qui se différencient toutes en spermatozoïdes.'
      },
      {
        question: 'Quel organite du spermatozoïde fournit l’énergie (ATP) nécessaire à la propulsion du flagelle ?',
        options: ['L’acrosome', 'Les mitochondries de la pièce intermédiaire', 'Le noyau', 'Les globules polaires'],
        correctIndex: 1,
        explanation: 'Les mitochondries entourent en hélice le début du flagelle.'
      }
    ],
    lexicon: [
      { term: 'Acrosome', definition: 'Vésicule enzymatique coiffant le noyau du spermatozoïde et indispensable à la pénétration dans l’ovocyte.' },
      { term: 'Follicule de De Graaf', definition: 'Follicule ovarien mûr prêt à libérer l’ovocyte II lors de l’ovulation.' }
    ]
  },
  {
    id: 'tle-svt-22-fecondation',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'L2, S1, S2',
    title: 'La fécondation et les aides médicales à la procréation',
    subtitle: 'Étapes de la fécondation, caryogamie, blocage de la polyspermie et FIVETE',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Localiser le lieu normal de la fécondation (tiers supérieur de la trompe de Fallope)',
      'Décrire les étapes clés : capacitation, réaction acrosomique, réaction corticale, réveil de l’ovocyte, amphimixie',
      'Expliquer les causes de stérilité et le principe de la FIVETE'
    ],
    memo: [
      'La fécondation unit un spermatozoïde (n) et un ovocyte II (n) dans le tiers supérieur de la trompe pour former une cellule-œuf diploïde (2n). La réaction corticale bloque toute polyspermie, puis les deux pronucléus fusionnent (caryogamie / amphimixie).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-22-1',
        title: '1. Étapes de la fécondation et PMA',
        paragraphs: [
          '1) Capacitation des spermatozoïdes dans les voies femelles ; 2) Réaction acrosomique permettant de traverser la zone pellucide ; 3) Fusion des membranes et réaction corticale (durcissement de la zone pellucide empêchant la polyspermie) ; 4) Achèvement de la méiose II de l’ovocyte (expulsion du 2e globule polaire) ; 5) Rapprochement et fusion des pronucléus mâle et femelle (caryogamie / amphimixie).',
          'En cas d’obstruction des trompes ou d’oligospermie, la Procréation Médicalement Assistée (PMA) propose l’insémination artificielle ou la FIVETE (fécondation in vitro et transfert d’embryon).'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-22-1',
        title: 'Exercice 1 : Monospermie',
        statement: 'Quel mécanisme empêche plusieurs spermatozoïdes de féconder le même ovocyte (polyspermie) ?',
        solution: 'La réaction corticale : dès l’entrée du premier spermatozoïde, les granules corticaux déversent leur contenu, rendant la zone pellucide imperméable aux autres spermatozoïdes.'
      },
      {
        id: 'ex-tle-svt-22-2',
        title: 'Exercice 2 : Lieu et nidation',
        statement: 'Où a lieu la fécondation et où s’implante ensuite l’embryon (nidation) ?',
        solution: 'Fécondation : dans le tiers supérieur de l’oviducte (trompe de Fallope). Nidation : environ 6-7 jours plus tard dans l’endomètre (muqueuse utérine).'
      },
      {
        id: 'ex-tle-svt-22-3',
        title: 'Exercice 3 : FIVETE',
        statement: 'Dans quel cas d’infertilité féminine la FIVETE est-elle particulièrement indiquée ?',
        solution: 'En cas d’obstruction bilatérale des trompes empêchant la rencontre naturelle des gamètes.'
      }
    ],
    quiz: [
      {
        question: 'Où se déroule normalement la fécondation dans l’espèce humaine ?',
        options: [
          'Dans le vagin',
          'Dans le tiers supérieur de la trompe de Fallope',
          'Dans le col de l’utérus',
          'Dans le foie'
        ],
        correctIndex: 1,
        explanation: 'L’embryon migre ensuite vers l’utérus en se divisant.'
      },
      {
        question: 'La fusion des deux pronucléus haploïdes (n + n → 2n) s’appelle :',
        options: ['La réaction corticale', 'La caryogamie (ou amphimixie)', 'La menstruation', 'La capacitation'],
        correctIndex: 1,
        explanation: 'Elle rétablit le nombre diploïde 2n = 46.'
      },
      {
        question: 'Quel événement empêche la polyspermie juste après l’entrée du premier spermatozoïde ?',
        options: ['La réaction corticale modifiant la zone pellucide', 'L’ovulation', 'La nidation', 'La lactation'],
        correctIndex: 0,
        explanation: 'L’exocytose des granules corticaux verrouille la zone pellucide.'
      },
      {
        question: 'Que signifie l’acronyme FIVETE ?',
        options: [
          'Fécondation In Vitro Et Transfert d’Embryon',
          'Formation Interne des Vaisseaux',
          'Filtration Intégrale du Rein',
          'Facteur Immunitaire Viral'
        ],
        correctIndex: 0,
        explanation: 'Technique majeure de PMA.'
      }
    ],
    lexicon: [
      { term: 'Caryogamie', definition: 'Fusion des noyaux (pronucléus) mâle et femelle rétablissant la diploïdie.' },
      { term: 'Polyspermie', definition: 'Pénétration anormale de plusieurs spermatozoïdes dans un même ovocyte.' }
    ]
  },
  {
    id: 'tle-svt-23-regulation-reproduction',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'L2, S1, S2',
    title: 'Régulation du fonctionnement des appareils reproducteurs',
    subtitle: 'Axe hypothalamo-hypophysaire (GnRH, FSH, LH) et rétrocontrôles',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Décrire le contrôle hormonal chez l’homme (GnRH → LH/FSH → testostérone + rétrocontrôle négatif)',
      'Expliquer le cycle ovarien et utérin chez la femme (folliculaire, ovulation par pic de LH, lutéale)',
      'Comprendre le basculement du rétrocontrôle négatif au rétrocontrôle positif avant l’ovulation'
    ],
    memo: [
      'L’hypothalamus libère de façon pulsatile la GnRH, stimulant l’hypophyse antérieure (FSH et LH). Chez l’homme, LH stimule Leydig (testostérone) et FSH stimule Sertoli, avec rétrocontrôle négatif. Chez la femme, un pic d’œstradiol (> seuil pendant ~48 h) déclenche un rétrocontrôle POSITIF provoquant le pic de LH (ovulation au 14e jour).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-23-1',
        title: '1. Cycles féminins et rétrocontrôles',
        paragraphs: [
          'Pour un cycle type de 28 jours : Phase folliculaire (J1-J14 : FSH stimule la croissance folliculaire et la sécrétion croissante d’œstrogènes, qui reconstruisent l’endomètre) → Pic de LH à J13-J14 déclenchant l’ovulation → Phase lutéale (J14-J28 : le corps jaune sécrète progestérone + œstrogènes préparant l’utérus à la nidation ; s’il n’y a pas fécondation, le corps jaune régresse et déclenche les règles).'
        ],
        table: {
          headers: ['Hormone', 'Cible et action chez la femme', 'Cible et action chez l’homme'],
          rows: [
            ['FSH (hypophyse)', 'Croissance des follicules ovariens', 'Stimule cellules de Sertoli (spermatogenèse)'],
            ['LH (hypophyse)', 'Pic de LH → Ovulation + transformation en corps jaune', 'Stimule cellules de Leydig (testostérone)'],
            ['Œstrogènes / Progestérone', 'Épaississement de l’endomètre, dentelle utérine ; rétrocontrôles (- puis +)', 'Testostérone : caractères sexuels, spermatogenèse, rétrocontrôle -']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-23-1',
        title: 'Exercice 1 : Ablation des ovaires (ovariectomie)',
        statement: 'Chez une femelle ovariectomisée, comment évoluent les taux sanguins de FSH et de LH, et pourquoi ?',
        solution: 'FSH et LH augmentent fortement car la suppression des œstrogènes et de la progestérone lève le rétrocontrôle négatif exercé sur l’axe hypothalamo-hypophysaire.'
      },
      {
        id: 'ex-tle-svt-23-2',
        title: 'Exercice 2 : Déclenchement de l’ovulation',
        statement: 'Quel mécanisme hormonal exact déclenche l’ovulation vers le 14e jour d’un cycle de 28 jours ?',
        solution: 'La forte hausse d’œstrogènes sécrétés par le follicule mûr exerce un rétrocontrôle positif sur l’hypophyse, déclenchant un pic massif de LH qui provoque l’ovulation.'
      },
      {
        id: 'ex-tle-svt-23-3',
        title: 'Exercice 3 : Chute hormonale et règles',
        statement: 'Quelle variation hormonale directe provoque l’apparition des menstruations (règles) ?',
        solution: 'La régression du corps jaune en fin de cycle entraîne la chute brutale de progestérone et d’œstrogènes, provoquant la desquamation de la muqueuse utérine.'
      }
    ],
    quiz: [
      {
        question: 'L’ovulation est directement déclenchée par :',
        options: ['Une chute brutale de FSH', 'Un pic plasmatique de LH', 'Un pic de progestérone', 'L’ocytocine'],
        correctIndex: 1,
        explanation: 'Le pic de LH survient ~24-36 h avant la rupture du follicule mûr.'
      },
      {
        question: 'Juste avant l’ovulation, une forte concentration d’œstradiol exerce sur l’hypophyse :',
        options: [
          'Un rétrocontrôle négatif',
          'Un rétrocontrôle positif déclenchant la décharge ovulante de LH',
          'Aucune action',
          'Une destruction des cellules'
        ],
        correctIndex: 1,
        explanation: 'C’est le seul moment du cycle où le rétrocontrôle devient positif.'
      },
      {
        question: 'Quelle hormone sécrétée par le corps jaune maintient la muqueuse utérine en « dentelle » prête pour la nidation ?',
        options: ['La testostérone', 'La progestérone', 'La GnRH', 'L’insuline'],
        correctIndex: 1,
        explanation: 'La progestérone prépare et calme le muscle utérin (silence utérin).'
      },
      {
        question: 'La GnRH est une neurohormone sécrétée de façon pulsatile par :',
        options: ['L’ovaire', 'L’hypothalamus', 'Le testicule', 'Le placenta'],
        correctIndex: 1,
        explanation: 'Elle stimule l’antéhypophyse.'
      }
    ],
    lexicon: [
      { term: 'Corps jaune', definition: 'Structure endocrine issue du follicule rompu après l’ovulation, sécrétant progestérone et œstrogènes.' },
      { term: 'Rétrocontrôle', definition: 'Action en retour des hormones ovariennes ou testiculaires sur le complexe hypothalamo-hypophysaire.' }
    ]
  },
  {
    id: 'tle-svt-24-gestation-accouchement',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S2',
    title: 'Gestation (grossesse) et accouchement',
    subtitle: 'Rôle du placenta (HCG, progestérone), échanges fœto-maternels et parturition',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer le maintien du corps jaune en début de grossesse grâce à la HCG',
      'Décrire les rôles nourricier, respiratoire, protecteur et endocrine du placenta',
      'Expliquer le déclenchement hormonal de l’accouchement (chute progestérone, ocytocine)'
    ],
    memo: [
      'Dès la nidation, le jeune embryon (trophoblaste) sécrète l’hormone HCG qui maintient le corps jaune (empêchant les règles) ; dès le 3e mois, le placenta assure lui-même la production de progestérone et d’œstrogènes ainsi que tous les échanges sans mélange des sangs.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-24-1',
        title: '1. Placenta et déclenchement de l’accouchement',
        paragraphs: [
          'Le placenta est une interface vitale : O₂, nutriments et anticorps maternels (IgG) passent vers le fœtus, tandis que CO₂ et urée retournent vers le sang maternel (attention : alcool, nicotine, médicaments et certains virus comme le VIH peuvent aussi traverser).',
          'À terme (~9 mois), la chute relative de la progestérone lève le silence utérin ; l’ocytocine (hypophyse postérieure) et les prostaglandines déclenchent les contractions rythmiques du myomètre (rétrocontrôle positif du réflexe de Ferguson) jusqu’à l’expulsion du fœtus puis la délivrance (expulsion du placenta).'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-24-1',
        title: 'Exercice 1 : Test de grossesse',
        statement: 'Quelle hormone recherche-t-on dans les urines ou le sang lors d’un test de grossesse précoce, et quel est son rôle ?',
        solution: 'L’hormone HCG (hormone chorionique gonadotrope), sécrétée par le trophoblaste dès la nidation pour maintenir le corps jaune gestatif actif.'
      },
      {
        id: 'ex-tle-svt-24-2',
        title: 'Exercice 2 : Ovariectomie pendant la grossesse',
        statement: 'Pourquoi l’ablation des ovaires provoque-t-elle un avortement au 1er mois de grossesse, mais pas au 5e mois ?',
        solution: 'Au 1er mois, seul le corps jaune ovarien produit la progestérone indispensable à la grossesse ; dès le 3e mois, le placenta prend le relais.'
      },
      {
        id: 'ex-tle-svt-24-3',
        title: 'Exercice 3 : Ocytocine',
        statement: 'Quel rôle joue l’ocytocine lors de l’accouchement ?',
        solution: 'Elle stimule puissamment les contractions rythmiques du muscle utérin (myomètre).'
      }
    ],
    quiz: [
      {
        question: 'Quelle hormone embryonnaire détectée par les tests de grossesse maintient le corps jaune actif les premières semaines ?',
        options: ['La LH', 'La HCG', 'L’ocytocine', 'La prolactine'],
        correctIndex: 1,
        explanation: 'HCG empêche la régression du corps jaune et l’arrivée des règles.'
      },
      {
        question: 'Au niveau du placenta humain, le sang maternel et le sang fœtal :',
        options: [
          'Se mélangent directement à 100 %',
          'Ne se mélangent pas mais échangent gaz, nutriments et déchets à travers une fine barrière',
          'N’échangent rien du tout',
          'Circulent dans le même cœur'
        ],
        correctIndex: 1,
        explanation: 'Les groupes sanguins de la mère et de l’enfant peuvent être différents.'
      },
      {
        question: 'L’hormone hypophysaire qui stimule fortement les contractions utérines lors de l’accouchement est :',
        options: ['L’ocytocine', 'La progestérone', 'Le glucagon', 'La testostérone'],
        correctIndex: 0,
        explanation: 'Sécrétée par la posthypophyse par réflexe neuro-endocrinien.'
      },
      {
        question: 'L’expulsion du placenta après la naissance du bébé s’appelle :',
        options: ['La nidation', 'La délivrance', 'L’ovulation', 'La capacitation'],
        correctIndex: 1,
        explanation: 'Troisième phase de l’accouchement.'
      }
    ],
    lexicon: [
      { term: 'HCG', definition: 'Hormone Chorionique Gonadotrope sécrétée par le trophoblaste dès la nidation.' },
      { term: 'Délivrance', definition: 'Expulsion naturelle du placenta et des membranes fœtales après la naissance.' }
    ]
  },
  {
    id: 'tle-svt-25-lactation',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S2',
    title: 'La lactation : montée laiteuse et entretien',
    subtitle: 'Prolactine (synthèse), ocytocine (éjection) et bienfaits du lait maternel',
    duration: '30 min',
    difficulty: 'Facile',
    objectives: [
      'Distinguer les rôles complémentaires de la prolactine et de l’ocytocine',
      'Expliquer pourquoi la montée laiteuse survient après l’accouchement (levée d’inhibition placentaire)',
      'Souligner les avantages nutritionnels et immunitaires du colostrum et du lait maternel'
    ],
    memo: [
      'Pendant la grossesse, les forts taux d’œstrogènes et progestérone bloquent la sécrétion lactée. Après l’expulsion du placenta, ce frein disparaît : la PROLACTINE (antéhypophyse) déclenche la synthèse du lait, et l’OCYTOCINE (posthypophyse) provoque son éjection lors de la tétée.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-25-1',
        title: '1. Réflexe neuro-hormonal de la tétée',
        paragraphs: [
          'La succion du mamelon par le nourrisson stimule des mécanorécepteurs qui envoient un influx nerveux à l’hypothalamus, entretenant deux hormones : la prolactine (production de lait dans les acini mammaires) et l’ocytocine (contraction des cellules myoépithéliales éjectant le lait). Plus l’enfant tète, plus la lactation est entretenue.',
          'Le premier lait (colostrum) est particulièrement riche en protéines et anticorps maternels (IgA), protégeant le nouveau-né contre les infections.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-25-1',
        title: 'Exercice 1 : Prolactine vs Ocytocine',
        statement: 'Comparez précisément les rôles de la prolactine et de l’ocytocine dans l’allaitement.',
        solution: 'La prolactine stimule la synthèse (fabrication) du lait par les cellules sécrétrices ; l’ocytocine déclenche l’éjection (sortie) du lait hors des canaux galactophores.'
      },
      {
        id: 'ex-tle-svt-25-2',
        title: 'Exercice 2 : Montée laiteuse après l’accouchement',
        statement: 'Pourquoi la montée laiteuse ne se produit-elle qu’après la délivrance ?',
        solution: 'Parce que les taux élevés de progestérone et d’œstrogènes placentaires inhibaient jusque-là l’action de la prolactine sur la glande mammaire.'
      },
      {
        id: 'ex-tle-svt-25-3',
        title: 'Exercice 3 : Colostrum',
        statement: 'Pourquoi recommande-t-on de donner le colostrum au nouveau-né dès les premières heures ?',
        solution: 'Il fournit une immunité passive immédiate (anticorps) et des nutriments adaptés très digestes.'
      }
    ],
    quiz: [
      {
        question: 'Quelle hormone stimule directement la synthèse du lait dans les glandes mammaires ?',
        options: ['La prolactine', 'Le glucagon', 'La testostérone', 'L’ADH'],
        correctIndex: 0,
        explanation: 'Sécrétée par l’antéhypophyse dès la chute des hormones placentaires.'
      },
      {
        question: 'L’éjection du lait hors du sein lors de la tétée est provoquée par :',
        options: ['L’ocytocine', 'La progestérone', 'L’insuline', 'La thyroxine'],
        correctIndex: 0,
        explanation: 'L’ocytocine contracte les cellules myoépithéliales.'
      },
      {
        question: 'La montée laiteuse suit l’accouchement car :',
        options: [
          'L’expulsion du placenta fait chuter œstrogènes et progestérone qui bloquaient la prolactine',
          'La femme boit plus d’eau',
          'L’estomac fabrique du lait',
          'L’ovaire produit du colostrum'
        ],
        correctIndex: 0,
        explanation: 'La levée de l’inhibition placentaire permet à la prolactine d’agir.'
      },
      {
        question: 'Le premier lait jaunâtre sécrété les 2-3 premiers jours après la naissance, très riche en anticorps, est :',
        options: ['Le chyle', 'Le colostrum', 'Le sérum', 'La lymphe'],
        correctIndex: 1,
        explanation: 'Essentiel pour la protection immunitaire du nourrisson.'
      }
    ],
    lexicon: [
      { term: 'Prolactine', definition: 'Hormone antéhypophysaire stimulant la production de lait par les glandes mammaires.' },
      { term: 'Colostrum', definition: 'Premier lait sécrété après l’accouchement, très riche en protéines et anticorps.' }
    ]
  },
  {
    id: 'tle-svt-26-contraception',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S2',
    title: 'Quelques méthodes contraceptives',
    subtitle: 'Méthodes mécaniques, chimiques/hormonales et naturelles ; mode d’action',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Classer les méthodes contraceptives (mécaniques, hormonales, chirurgicales, naturelles)',
      'Expliquer le mode d’action de la pilule œstroprogestative (blocage du pic de LH)',
      'Distinguer contraception préventive et contragestion / prévention des IST (préservatif)'
    ],
    memo: [
      'La pilule combinée (œstrogènes + progestatifs) exerce un rétrocontrôle négatif constant sur l’hypophyse, supprimant le pic de LH (donc pas d’ovulation) tout en modifiant la glaire cervicale et l’endomètre. Seul le préservatif protège aussi contre les IST/VIH.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-26-1',
        title: '1. Panorama des méthodes contraceptives',
        paragraphs: [
          'La contraception regroupe les méthodes réversibles (ou définitives) visant à empêcher une grossesse non désirée.'
        ],
        table: {
          headers: ['Méthode', 'Catégorie', 'Mode d’action principal'],
          rows: [
            ['Préservatif (masculin / féminin)', 'Mécanique (barrière)', 'Bloque les spermatozoïdes ; SEULE méthode protégeant aussi des IST et du VIH'],
            ['Pilule combinée / Implant / Injectable', 'Hormonale', 'Rétrocontrôle négatif constant → bloque le pic de LH (pas d’ovulation) + glaire épaisse'],
            ['DIU (stérilet au cuivre ou hormonal)', 'Intra-utérin', 'Effet spermicide du cuivre + empêche la nidation'],
            ['Pilule du lendemain (urgence)', 'Hormonale post-coïtale', 'Retarde ou bloque l’ovulation si prise rapidement après rapport non protégé']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-26-1',
        title: 'Exercice 1 : Action de la pilule sur FSH/LH',
        statement: 'Chez une femme sous pilule œstroprogestative, pourquoi les courbes de FSH et LH restent-elles plates sans pic au 14e jour ?',
        solution: 'Les hormones de synthèse maintiennent un rétrocontrôle négatif permanent sur l’hypothalamus et l’hypophyse, empêchant la décharge ovulante de LH.'
      },
      {
        id: 'ex-tle-svt-26-2',
        title: 'Exercice 2 : Double protection',
        statement: 'Pourquoi les campagnes de santé recommandent-elles le préservatif même si le couple utilise déjà la pilule ou un implant ?',
        solution: 'Parce que ni la pilule ni l’implant ne protègent contre les infections sexuellement transmissibles (VIH, hépatite B, syphilis...).'
      },
      {
        id: 'ex-tle-svt-26-3',
        title: 'Exercice 3 : Règles sous pilule',
        statement: 'Pourquoi une femme sous pilule combinée a-t-elle des saignements lors des 7 jours d’arrêt ou de comprimés placebo ?',
        solution: 'C’est une « hémorragie de privation » provoquée par l’arrêt temporaire de l’apport hormonal.'
      }
    ],
    quiz: [
      {
        question: 'Quelle méthode contraceptive est la SEULE à protéger efficacement contre le VIH et les autres IST ?',
        options: ['La pilule œstroprogestative', 'Le préservatif (masculin ou féminin)', 'Le stérilet au cuivre', 'L’implant sous-cutané'],
        correctIndex: 1,
        explanation: 'Le préservatif forme une barrière physique étanche aux agents infectieux.'
      },
      {
        question: 'La pilule combinée (œstrogène + progestatif) empêche la grossesse principalement en :',
        options: [
          'Provoquant deux ovulations par mois',
          'Bloquant le pic de LH (suppression de l’ovulation) par rétrocontrôle négatif',
          'Détruisant les ovaires',
          'Augmentant la FSH'
        ],
        correctIndex: 1,
        explanation: 'Elle met les ovaires au repos.'
      },
      {
        question: 'Le dispositif intra-utérin (DIU / stérilet) au cuivre agit notamment par :',
        options: [
          'Blocage des trompes par chirurgie',
          'Action spermicide du cuivre et empêchement de la nidation',
          'Protection contre le VIH',
          'Stimulation de l’ovulation'
        ],
        correctIndex: 1,
        explanation: 'Méthode réversible de longue durée.'
      },
      {
        question: 'Quelle limite présentent les méthodes naturelles d’abstinence périodique (Ogino, température) ?',
        options: [
          'Elles sont irréversibles',
          'Leur taux d’échec est élevé car la date d’ovulation varie facilement',
          'Elles bloquent les règles',
          'Elles nécessitent une opération'
        ],
        correctIndex: 1,
        explanation: 'Stress, fièvre ou irrégularité décalent souvent l’ovulation.'
      }
    ],
    lexicon: [
      { term: 'Contraception', definition: 'Ensemble des méthodes visant à empêcher de façon réversible ou temporaire la fécondation ou la nidation.' },
      { term: 'IST', definition: 'Infection Sexuellement Transmissible (VIH, chlamydia, syphilis, hépatite B...).' }
    ]
  },
  {
    id: 'tle-svt-27-spermaphytes',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S2',
    title: 'Reproduction des spermaphytes (plantes à fleurs)',
    subtitle: 'Fleur, grains de pollen, sac embryonnaire et double fécondation',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Annoter les pièces florales (sépales, pétales, étamines, pistil/carpelle)',
      'Expliquer la formation du grain de pollen (gamétophyte mâle) et du sac embryonnaire (gamétophyte femelle)',
      'Décrire la pollinisation et la double fécondation donnant l’embryon (2n) et l’albumen (3n)'
    ],
    memo: [
      'Chez les Angiospermes (plantes à fleurs), le tube pollinique apporte 2 anthérozoïdes (n) au sac embryonnaire : c’est la DOUBLE FÉCONDATION → 1 anthérozoïde + oosphère (n) = œuf principal (2n → embryon) ; 1 anthérozoïde + 2 noyaux centraux (n + n) = œuf accessoire (3n → albumen nourricier).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-27-1',
        title: '1. De la pollinisation à la double fécondation',
        paragraphs: [
          'Dans l’anthère de l’étamine, la méiose puis une mitose forment le grain de pollen (cellule végétative + cellule reproductrice donnant 2 gamètes mâles). Dans l’ovule du pistil, une macrospore subit 3 mitoses pour former le sac embryonnaire à 7 cellules (dont l’oosphère n et la cellule centrale à 2 noyaux n).',
          'Après pollinisation, le grain de pollen germe en un tube pollinique jusqu’à l’ovule pour réaliser la double fécondation, transformant ensuite l’ovule en graine et l’ovaire en fruit.'
        ],
        table: {
          headers: ['Fusion lors de la double fécondation', 'Ploïdie obtenue', 'Devenir'],
          rows: [
            ['Anthérozoïde (n) + Oosphère (n)', '2n (diploïde)', 'Embryon de la graine'],
            ['Anthérozoïde (n) + Cellule centrale (n + n)', '3n (triploïde)', 'Albumen (tissu de réserve nourricier)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-27-1',
        title: 'Exercice 1 : Devenir des pièces florales',
        statement: 'Après la double fécondation d’une fleur, que deviennent respectivement l’ovule et l’ovaire ?',
        solution: 'L’ovule fécondé se transforme en graine ; la paroi de l’ovaire se transforme en fruit.'
      },
      {
        id: 'ex-tle-svt-27-2',
        title: 'Exercice 2 : Ploïdie de l’albumen',
        statement: 'Si l’espèce de maïs possède 2n = 20 chromosomes dans ses feuilles, combien de chromosomes contiennent l’oosphère, l’embryon et l’albumen ?',
        solution: 'Oosphère : n = 10 ; embryon : 2n = 20 ; albumen : 3n = 30 chromosomes.'
      },
      {
        id: 'ex-tle-svt-27-3',
        title: 'Exercice 3 : Pollinisation croisée',
        statement: 'Citez deux agents assurant la pollinisation croisée des fleurs.',
        solution: 'Les insectes (abeilles, papillons : entomophilie) et le vent (anémophilie).'
      }
    ],
    quiz: [
      {
        question: 'Chez les Angiospermes, la double fécondation produit :',
        options: [
          'Deux embryons identiques toujours',
          'Un œuf principal diploïde (2n → embryon) et un œuf accessoire triploïde (3n → albumen)',
          'Uniquement du pollen',
          'Une graine sans réserves'
        ],
        correctIndex: 1,
        explanation: 'Les deux gamètes mâles du tube pollinique fusionnent respectivement avec l’oosphère et la cellule centrale.'
      },
      {
        question: 'Après fécondation, l’ovaire de la fleur se développe pour former :',
        options: ['La graine', 'Le fruit', 'La racine', 'L’étamine'],
        correctIndex: 1,
        explanation: 'L’ovule donne la graine ; l’ovaire donne le fruit.'
      },
      {
        question: 'L’organe mâle de la fleur produisant les grains de pollen dans son anthère est :',
        options: ['Le carpelle', 'L’étamine', 'Le sépale', 'Le pétale'],
        correctIndex: 1,
        explanation: 'Étamines = androcée ; carpelles/pistil = gynécée.'
      },
      {
        question: 'La cellule reproductrice du sac embryonnaire qui donne directement l’embryon après fécondation est :',
        options: ['L’oosphère', 'L’antipode', 'La synergide', 'Le grain de pollen'],
        correctIndex: 0,
        explanation: 'Oosphère (n) + anthérozoïde (n) → zygote (2n).'
      }
    ],
    lexicon: [
      { term: 'Double fécondation', definition: 'Phénomène propre aux Angiospermes où deux gamètes mâles fécondent l’oosphère (2n) et la cellule centrale (3n).' },
      { term: 'Albumen', definition: 'Tissu triploïde (3n) accumulant des réserves nutritives autour de l’embryon dans la graine.' }
    ]
  },
  {
    id: 'tle-svt-28-genetique-mendelienne',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'L2, S1, S2',
    title: 'Lois statistiques de la transmission des caractères héréditaires',
    subtitle: 'Monohybridisme, dihybridisme, codominance, gènes liés et crossing-over',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Interpréter les résultats de Mendel en F1 (uniformité) et F2 (3/4 - 1/4 ou 1/4 - 1/2 - 1/4)',
      'Distinguer deux gènes indépendants (9:3:3:1 en F2 ; 1:1:1:1 en test-cross) et deux gènes liés',
      'Calculer une distance génétique (en centimorgans) à partir du taux de recombinaison en test-cross'
    ],
    memo: [
      'Monohybridisme F1 × F1 : 3/4 [dominant] : 1/4 [récessif] (ou 1/4 : 1/2 : 1/4 si codominance). Dihybridisme F1 × bi-récessif (test-cross) : 4 phénotypes à 25 % chacun ⇒ gènes INDÉPENDANTS ; 2 phénotypes parentaux majoritaires + 2 recombinés minoritaires ⇒ gènes LIÉS avec crossing-over.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-28-1',
        title: '1. Proportions classiques et test-cross',
        paragraphs: [
          'En génétique formelle, le croisement-test (test-cross : individu F1 hétérozygote × homozygote récessif) révèle directement les proportions de gamètes produits par F1.'
        ],
        table: {
          headers: ['Croisement', 'Proportions phénotypiques', 'Conclusion'],
          rows: [
            ['F1 × F1 (monohybridisme)', '3/4 [A] : 1/4 [a]  (ou 1:2:1 si codominance)', 'Dominance complète (ou codominance)'],
            ['F1 × F1 (dihybridisme indépendant)', '9/16 [AB] : 3/16 [Ab] : 3/16 [aB] : 1/16 [ab]', '2 gènes indépendants (chromosomes différents)'],
            ['Test-cross F1 × [ab] (indépendants)', '25 % : 25 % : 25 % : 25 % (1:1:1:1)', 'Brassage interchromosomique équiprobable'],
            ['Test-cross F1 × [ab] (liés avec CO)', 'Parentaux >> Recombinés (ex. 42 %, 42 %, 8 %, 8 %)', 'Gènes liés sur le même chromosome ; d(A,B) = % recombinés (ici 16 cM)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-28-1',
        title: 'Exercice 1 : Test-cross et distance',
        statement: 'Un test-cross chez la drosophile donne : 440 [VG], 440 [vg], 60 [Vg], 60 [vG] (total = 1 000). Les gènes sont-ils indépendants ou liés ? Calculez la distance génétique.',
        solution: 'Parentaux = 880 (88 %), Recombinés = 120 (12 %) ≠ 25 % chacun ⇒ gènes liés avec crossing-over. Distance d = (120 / 1 000) × 100 = 12 cM.'
      },
      {
        id: 'ex-tle-svt-28-2',
        title: 'Exercice 2 : Codominance',
        statement: 'On croise deux belles-de-nuit à fleurs roses (F1). On obtient en F2 : 25 % rouges, 50 % roses, 25 % blanches. Expliquez.',
        solution: 'Codominance (ou dominance intermédiaire) entre les allèles R et B : F1 est (R//B) rose, et F2 donne 1/4 (R//R) rouge, 1/2 (R//B) rose, 1/4 (B//B) blanc.'
      },
      {
        id: 'ex-tle-svt-28-3',
        title: 'Exercice 3 : Gène létal',
        statement: 'Le croisement de deux souris jaunes donne 2/3 jaunes et 1/3 grises. Pourquoi ?',
        solution: 'L’allèle jaune J est dominant pour la couleur mais létal à l’état homozygote (J//J meurt in utero) : restent 2/3 (J//g) jaunes et 1/3 (g//g) grises.'
      }
    ],
    quiz: [
      {
        question: 'Lors d’un test-cross (F1 × double récessif), l’obtention de 4 phénotypes à 25 % chacun prouve que :',
        options: [
          'Les deux gènes sont portés par le même chromosome sans crossing-over',
          'Les deux gènes sont indépendants (portés par des paires de chromosomes différentes)',
          'Un allèle est létal',
          'Il y a hérédité liée à X'
        ],
        correctIndex: 1,
        explanation: 'Le brassage interchromosomique donne 4 types de gamètes équiprobables (1/4 chacun).'
      },
      {
        question: 'Si un test-cross donne 14 % d’individus recombinés, la distance entre les deux gènes liés sur le chromosome vaut :',
        options: ['7 cM', '14 cM (centimorgans)', '28 cM', '86 cM'],
        correctIndex: 1,
        explanation: '1 % de recombinaison = 1 unité cartographique (1 cM).'
      },
      {
        question: 'En F1 d’un croisement entre deux lignées pures différentes [A] et [a], tous les descendants ont le phénotype [A]. On conclut que :',
        options: [
          'L’allèle a est dominant',
          'L’allèle A domine l’allèle a (1re loi de Mendel : uniformité des hybrides F1)',
          'Les gènes sont liés',
          'Il y a codominance'
        ],
        correctIndex: 1,
        explanation: 'Tous les F1 sont hétérozygotes (A//a) de phénotype [A].'
      },
      {
        question: 'Dans un croisement de deux hétérozygotes (A//a × A//a) avec dominance complète, la probabilité d’obtenir un descendant de phénotype récessif [a] est :',
        options: ['1/2', '1/4', '3/4', '1/16'],
        correctIndex: 1,
        explanation: 'Échiquier : 1/4 (A//A), 1/2 (A//a), 1/4 (a//a).'
      }
    ],
    lexicon: [
      { term: 'Test-cross', definition: 'Croisement d’un individu de phénotype dominant (ou F1) avec un homozygote récessif.' },
      { term: 'Centimorgan (cM)', definition: 'Unité de distance génétique correspondant à 1 % de gamètes recombinés par crossing-over.' }
    ]
  },
  {
    id: 'tle-svt-29-heredite-humaine',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'L2, S1, S2',
    title: 'Hérédité chez l’espèce humaine',
    subtitle: 'Arbres généalogiques, drépanocytose (autosomique) et hémophilie/daltonisme (lié à X)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Déterminer sur un arbre généalogique si un allèle morbide est récessif ou dominant',
      'Distinguer une transmission autosomique d’une transmission liée au chromosome X (ou Y)',
      'Calculer la probabilité qu’un couple ait un enfant atteint (conseil génétique : drépanocytose, hémophilie)'
    ],
    memo: [
      'Allèle RÉCESSIF : deux parents sains peuvent avoir un enfant malade. Allèle DOMINANT : tout enfant malade a au moins un parent malade. Lié à X récessif : touche surtout les garçons ; un père malade ne transmet jamais à ses fils, mais toutes ses filles sont conductrices ; une fille malade a obligatoirement un père malade.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-29-1',
        title: '1. Méthode d’analyse d’un arbre généalogique (pedigree)',
        paragraphs: [
          'En Afrique de l’Ouest, l’exemple majeur d’hérédité autosomique codominante/récessive est la drépanocytose (allèle S vs allèle normal A : les sujets AS sont porteurs sains / trait drépanocytaire, les SS sont malades). Pour l’hérédité liée à X récessive, les exemples classiques sont l’hémophilie et le daltonisme.'
        ],
        table: {
          headers: ['Indice sur l’arbre', 'Mode de transmission déduit / éliminé'],
          rows: [
            ['Parents sains → Enfant malade', 'Allèle morbide RÉCESSIF obligatoirement'],
            ['Parents malades → Enfant sain', 'Allèle morbide DOMINANT obligatoirement'],
            ['Parents sains → FILLE malade', 'Impossible en récessif lié à X (donc AUTOSOMIQUE récessif !)'],
            ['Père malade → Fils malade (mère saine)', 'Impossible en lié à X (le père donne Y au fils) ⇒ autosomique ou lié à Y']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-29-1',
        title: 'Exercice 1 : Conseil génétique (Drépanocytose)',
        statement: 'Deux parents porteurs sains AS (trait drépanocytaire) souhaitent avoir un enfant. Quelle est la probabilité que l’enfant soit drépanocytaire (SS) ?',
        solution: 'A//S × A//S donne 1/4 AA, 1/2 AS, 1/4 SS : probabilité = 1/4 (25 %).'
      },
      {
        id: 'ex-tle-svt-29-2',
        title: 'Exercice 2 : Identifier un mode récessif autosomique',
        statement: 'Dans une famille, deux parents sains ont une fille atteinte d’albinisme. Prouvez que l’allèle est récessif et autosomique.',
        solution: '1) Parents sains avec enfant atteint ⇒ allèle récessif (les parents sont hétérozygotes). 2) Si l’allèle était récessif porté par X, la fille malade (XᵃXᵃ) aurait reçu un Xᵃ de son père, qui serait malade — or il est sain ! Donc le gène est autosomique.'
      },
      {
        id: 'ex-tle-svt-29-3',
        title: 'Exercice 3 : Hémophilie (liée à X)',
        statement: 'Une femme conductrice (XᴴXʰ) épouse un homme sain (XᴴY). Quelle est la probabilité qu’un garçon à naître soit hémophile ?',
        solution: 'Un garçon reçoit Y de son père et X de sa mère : 1/2 de recevoir Xʰ ⇒ probabilité = 1/2 (50 % parmi les garçons ; 1/4 des grossesses totales).'
      }
    ],
    quiz: [
      {
        question: 'Si deux parents phénotypiquement sains ont une fille atteinte d’une maladie génétique, l’allèle responsable est :',
        options: ['Dominant sur X', 'Récessif autosomique', 'Récessif sur Y', 'Récessif sur X'],
        correctIndex: 1,
        explanation: 'Une fille malade avec père sain exclut le récessif lié à X.'
      },
      {
        question: 'Un homme atteint d’hémophilie (récessif lié à X) peut transmettre l’allèle morbide :',
        options: [
          'À tous ses fils',
          'À toutes ses filles (qui deviennent au moins conductrices), jamais à ses fils',
          'À aucun de ses enfants',
          'Uniquement à ses fils'
        ],
        correctIndex: 1,
        explanation: 'Un père transmet son chromosome X à ses filles et son Y à ses fils.'
      },
      {
        question: 'Quelle est la probabilité pour un couple AS × AS d’avoir un enfant phénotypiquement sain (AA ou AS) ?',
        options: ['1/4 (25 %)', '1/2 (50 %)', '3/4 (75 %)', '100 %'],
        correctIndex: 2,
        explanation: 'Seul SS (1/4) est malade ; AA (1/4) + AS (1/2) = 3/4.'
      },
      {
        question: 'La drépanocytose est due à une mutation ponctuelle affectant la chaîne β de :',
        options: ['L’insuline', 'L’hémoglobine (HbS)', 'La myosine', 'L’amylase'],
        correctIndex: 1,
        explanation: 'Remplacement d’un acide aminé déformant les hématies en faucille.'
      }
    ],
    lexicon: [
      { term: 'Autosome', definition: 'Chromosome non sexuel (paires 1 à 22 chez l’être humain).' },
      { term: 'Conductrice', definition: 'Femme phénotypiquement saine portant un allèle morbide récessif sur l’un de ses deux chromosomes X.' }
    ]
  },
  {
    id: 'tle-svt-30-biotechnologies',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S2',
    title: 'Les biotechnologies et le génie génétique',
    subtitle: 'Enzymes de restriction, transgenèse (OGM), PCR, empreintes génétiques et bioéthique',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer les étapes d’une transgenèse bactérienne ou végétale (plasmide, enzyme de restriction, ligase)',
      'Comprendre les applications médicales (insuline humaine), agronomiques (OGM) et judiciaires (PCR, empreinte ADN)',
      'Discuter les enjeux écologiques et bioéthiques des biotechnologies'
    ],
    memo: [
      'Le génie génétique permet de transférer un gène d’une espèce à une autre (transgenèse) grâce à l’universalité du code génétique, en coupant l’ADN par des enzymes de restriction et en le collant dans un vecteur (plasmide) par une ligase.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-30-1',
        title: '1. Outils du génie génétique et applications',
        paragraphs: [
          'En médecine, des bactéries E. coli génétiquement modifiées fabriquent de l’insuline humaine pure sans risque allergique. En laboratoire, la PCR (Polymerase Chain Reaction) amplifie en quelques heures une infime trace d’ADN pour le diagnostic médical (VIH, COVID) ou les empreintes génétiques.'
        ],
        table: {
          headers: ['Outil / Technique', 'Fonction'],
          rows: [
            ['Enzyme de restriction', '« Ciseaux moléculaires » coupant l’ADN à une séquence spécifique'],
            ['ADN ligase', '« Colle moléculaire » soudant le gène d’intérêt au plasmide vecteur'],
            ['PCR', 'Amplification in vitro de millions de copies d’un fragment d’ADN'],
            ['Électrophorèse', 'Séparation des fragments d’ADN selon leur taille (empreinte génétique)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-30-1',
        title: 'Exercice 1 : Universalité du code',
        statement: 'Pourquoi une bactérie E. coli peut-elle traduire correctement le gène humain de l’insuline en une protéine fonctionnelle ?',
        solution: 'Parce que le code génétique est universel : les mêmes codons de l’ARNm désignent les mêmes acides aminés chez la bactérie et chez l’Homme.'
      },
      {
        id: 'ex-tle-svt-30-2',
        title: 'Exercice 2 : Rôles des enzymes',
        statement: 'Citez les deux enzymes clés utilisées pour insérer un gène dans un plasmide bactérien.',
        solution: 'L’enzyme de restriction (pour couper) et l’ADN ligase (pour souder).'
      },
      {
        id: 'ex-tle-svt-30-3',
        title: 'Exercice 3 : Enjeux des OGM',
        statement: 'Citez un avantage potentiel et un risque discuté des plantes OGM en agriculture.',
        solution: 'Avantage : résistance à des ravageurs ou à la sécheresse ; Risque : dissémination de gènes vers des plantes sauvages, perte de biodiversité ou dépendance semencière.'
      }
    ],
    quiz: [
      {
        question: 'Quelles enzymes servent de « ciseaux moléculaires » pour découper l’ADN à des sites précis ?',
        options: ['Les amylases', 'Les enzymes de restriction', 'Les lipases', 'Les lactases'],
        correctIndex: 1,
        explanation: 'Découvertes chez les bactéries, elles coupent l’ADN à des séquences palindromiques.'
      },
      {
        question: 'La technique permettant d’amplifier massivement un minuscule échantillon d’ADN in vitro est :',
        options: ['La dialyse', 'La PCR', 'L’osmose', 'La fermentation'],
        correctIndex: 1,
        explanation: 'Polymerase Chain Reaction.'
      },
      {
        question: 'Dans la transgenèse bactérienne, quel petit ADN circulaire sert souvent de vecteur pour transporter le gène ?',
        options: ['Un ribosome', 'Un plasmide', 'Un lysosome', 'Un chromosome X'],
        correctIndex: 1,
        explanation: 'Les plasmides se répliquent facilement dans les bactéries.'
      },
      {
        question: 'La production d’insuline humaine par des bactéries repose sur :',
        options: [
          'L’universalité du code génétique',
          'La photosynthèse bactérienne',
          'La méiose',
          'La fermentation alcoolique'
        ],
        correctIndex: 0,
        explanation: 'Tous les êtres vivants lisent les mêmes codons de l’ARNm.'
      }
    ],
    lexicon: [
      { term: 'Transgenèse', definition: 'Introduction d’un gène étranger (transgène) dans le génome d’un organisme receveur.' },
      { term: 'Plasmide', definition: 'Petite molécule d’ADN circulaire extra-chromosomique présente chez les bactéries, utilisée comme vecteur.' }
    ]
  }
];
