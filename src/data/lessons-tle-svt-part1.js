export const LESSONS_TLE_SVT_PART1 = [
  {
    id: 'tle-svt-01-encephale',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Organisation de l’encéphale',
    subtitle: 'Cerveau, cervelet, tronc cérébral, méninges et cortex cérébral',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Identifier les trois grandes parties de l’encéphale (cerveau, cervelet, tronc cérébral)',
      'Localiser substance grise (cortex, noyaux) et substance blanche',
      'Expliquer les moyens de protection (boîte crânienne, méninges, LCR) et les aires corticales'
    ],
    memo: [
      'Logé dans la boîte crânienne et protégé par trois méninges (dure-mère, arachnoïde, pie-mère) et le liquide céphalorachidien (LCR), l’encéphale comprend le cerveau (substance grise périphérique en cortex), le cervelet (équilibre/coordination) et le tronc cérébral (fonctions vitales).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-01-1',
        title: '1. Structure et fonctions de l’encéphale',
        paragraphs: [
          'Le cerveau est divisé en deux hémisphères cérébraux reliés par le corps calleux et creusés de ventricules contenant le LCR. La substance grise est périphérique (cortex cérébral plissé en circonvolutions), tandis que la substance blanche est interne.'
        ],
        table: {
          headers: ['Structure', 'Rôle principal'],
          rows: [
            ['Cortex cérébral (substance grise)', 'Aires sensitives (vision, audition, toucher), motrice (commande volontaire) et associatives'],
            ['Cervelet', 'Équilibre, posture et coordination fine des mouvements'],
            ['Tronc cérébral (bulbe rachidien)', 'Centre réflexe vital (rythme cardiaque, respiration, déglutition)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-01-1',
        title: 'Exercice 1 : Méninges',
        statement: 'Citez de l’extérieur vers l’intérieur les trois enveloppes méningées protégeant l’encéphale.',
        solution: 'Dure-mère (externe, fibreuse), arachnoïde (moyenne) et pie-mère (interne, accolée au tissu nerveux et vascularisée).'
      },
      {
        id: 'ex-tle-svt-01-2',
        title: 'Exercice 2 : Substance grise vs blanche',
        statement: 'Comment sont disposées substance grise et substance blanche dans le cerveau par rapport à la moelle épinière ?',
        solution: 'Dans le cerveau, la substance grise est externe (cortex) et la blanche interne ; dans la moelle épinière, c’est l’inverse (grise centrale en H, blanche périphérique).'
      },
      {
        id: 'ex-tle-svt-01-3',
        title: 'Exercice 3 : Corps calleux',
        statement: 'Quel rôle joue le corps calleux ?',
        solution: 'C’est une lame de substance blanche (fibres nerveuses) reliant et coordonnant les deux hémisphères cérébraux.'
      }
    ],
    quiz: [
      {
        question: 'Dans le cerveau humain, le cortex périphérique est constitué de :',
        options: ['Substance blanche', 'Substance grise (corps cellulaires des neurones)', 'LCR uniquement', 'Cartilage'],
        correctIndex: 1,
        explanation: 'Le cortex cérébral est une couche de substance grise plissée.'
      },
      {
        question: 'Quel organe encéphalique assure principalement l’équilibre et la coordination des mouvements ?',
        options: ['Le cervelet', 'Le corps calleux', 'L’hypophyse', 'La pie-mère'],
        correctIndex: 0,
        explanation: 'Le cervelet ajuste posture et coordination motrice.'
      },
      {
        question: 'Le liquide céphalorachidien (LCR) circule notamment entre :',
        options: ['La pie-mère et l’arachnoïde (et dans les ventricules)', 'L’os et la peau', 'Les deux poumons', 'Les muscles'],
        correctIndex: 0,
        explanation: 'Il amortit les chocs et nourrit le tissu nerveux.'
      },
      {
        question: 'La liaison nerveuse entre les deux hémisphères cérébraux est assurée par :',
        options: ['Le bulbe rachidien', 'Le corps calleux', 'Le nerf sciatique', 'La dure-mère'],
        correctIndex: 1,
        explanation: 'Le corps calleux est une commissure interhémisphérique.'
      }
    ],
    lexicon: [
      { term: 'Méninges', definition: 'Trois membranes protectrices (dure-mère, arachnoïde, pie-mère) enveloppant l’encéphale et la moelle épinière.' },
      { term: 'Cortex cérébral', definition: 'Couche superficielle de substance grise recouvrant les hémisphères cérébraux.' }
    ]
  },
  {
    id: 'tle-svt-02-moelle-epiniere',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Organisation de la moelle épinière',
    subtitle: 'Coupe transversale, racines rachidiennes et expériences de Magendie',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Décrire la coupe transversale de la moelle épinière (corne dorsale/ventrale, canal de l’épendyme)',
      'Interpréter les expériences historiques de Bell et Magendie sur les racines rachidiennes',
      'Localiser le ganglion spinal et le caractère mixte du nerf rachidien'
    ],
    memo: [
      'Expériences de Bell et Magendie : la racine postérieure (dorsale, portant le ganglion spinal) est exclusivement SENSITIVE ; la racine antérieure (ventrale) est exclusivement MOTRICE. Leur réunion forme un nerf rachidien MIXTE.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-02-1',
        title: '1. Structure interne et racines des nerfs rachidiens',
        paragraphs: [
          'Logée dans le canal rachidien des vertèbres, la moelle épinière présente en coupe une substance grise centrale en forme de papillon (ou H) percée du canal de l’épendyme, entourée de substance blanche périphérique (cordons).'
        ],
        table: {
          headers: ['Expérience de section (Magendie)', 'Conséquence observée', 'Conclusion'],
          rows: [
            ['Section du nerf rachidien', 'Paralysie ET perte de sensibilité du territoire', 'Le nerf rachidien est MIXTE'],
            ['Section de la racine antérieure (ventrale)', 'Paralysie motrice (sensibilité conservée)', 'La racine antérieure est MOTRICE'],
            ['Section de la racine postérieure (dorsale)', 'Anesthésie / perte de sensibilité (motricité conservée)', 'La racine postérieure est SENSITIVE']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-02-1',
        title: 'Exercice 1 : Stimulation des bouts',
        statement: 'Après section de la racine postérieure, que provoque l’excitation du bout central (côté moelle) vs bout périphérique (côté ganglion) ?',
        solution: 'Excitation du bout central → douleur / réaction réflexe (influx sensitif va vers la moelle). Excitation du bout périphérique → aucune réaction.'
      },
      {
        id: 'ex-tle-svt-02-2',
        title: 'Exercice 2 : Dégénérescence wallérienne',
        statement: 'Où se situent les corps cellulaires des neurones sensitifs et ceux des motoneurones ?',
        solution: 'Neurones sensitifs : dans le ganglion spinal (racine postérieure). Motoneurones : dans la corne antérieure de la substance grise médullaire.'
      },
      {
        id: 'ex-tle-svt-02-3',
        title: 'Exercice 3 : Canal central',
        statement: 'Quel canal traverse le centre de la substance grise médullaire ?',
        solution: 'Le canal de l’épendyme, rempli de liquide céphalorachidien.'
      }
    ],
    quiz: [
      {
        question: 'La section de la racine antérieure d’un nerf rachidien provoque :',
        options: [
          'Une perte de sensibilité uniquement',
          'Une paralysie motrice du territoire innervé (sensibilité conservée)',
          'Aucun trouble',
          'La mort immédiate'
        ],
        correctIndex: 1,
        explanation: 'La racine antérieure véhicule exclusivement les axones moteurs.'
      },
      {
        question: 'Où sont localisés les corps cellulaires des neurones sensitifs (en T) ?',
        options: [
          'Dans le ganglion spinal de la racine postérieure',
          'Dans le cervelet',
          'Dans la racine antérieure',
          'Dans le muscle'
        ],
        correctIndex: 0,
        explanation: 'Le renflement ganglionnaire dorsal abrite leurs corps cellulaires.'
      },
      {
        question: 'Un nerf rachidien issu de la fusion des deux racines est :',
        options: ['Uniquement sensitif', 'Uniquement moteur', 'Mixte (sensitif et moteur)', 'Végétatif uniquement'],
        correctIndex: 2,
        explanation: 'Il réunit fibres sensitives afférentes et fibres motrices efférentes.'
      },
      {
        question: 'Dans la moelle épinière, la substance grise a une forme :',
        options: ['De couronne externe', 'De H ou de papillon au centre', 'De sphère isolée', 'De tube creux sans cellules'],
        correctIndex: 1,
        explanation: 'Cornes dorsales (sensitives) et cornes ventrales (motrices).'
      }
    ],
    lexicon: [
      { term: 'Ganglion spinal', definition: 'Renflement de la racine dorsale contenant les corps cellulaires des neurones sensitifs.' },
      { term: 'Nerf mixte', definition: 'Nerf contenant à la fois des fibres sensitives (afférentes) et des fibres motrices (efférentes).' }
    ]
  },
  {
    id: 'tle-svt-03-tissu-nerveux',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Structure du tissu nerveux',
    subtitle: 'Neurone, cellules gliales, fibre myélinisée et organisation d’un nerf',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Annoter un neurone multipolaire (soma, dendrites, axone, gaine de myéline, nœuds de Ranvier)',
      'Distinguer substance grise (corps cellulaires) et substance blanche (fibres myélinisées)',
      'Expliquer l’expérience de mérotomie et la dégénérescence wallérienne'
    ],
    memo: [
      'Le neurone est l’unité structurale et fonctionnelle du système nerveux : corps cellulaire (soma avec corps de Nissl), dendrites (réception) et axone (conduction vers l’arborisation terminale). Toute partie séparée du noyau dégénère (Waller).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-03-1',
        title: '1. Neurone, névroglie et fibres nerveuses',
        paragraphs: [
          'Le tissu nerveux associe les neurones (excitables et conducteurs) et les cellules gliales (névroglie : nutrition, soutien, synthèse de la gaine de myéline par les cellules de Schwann dans le SNP ou les oligodendrocytes dans le SNC).',
          'La gaine de myéline (isolant lipidique) est interrompue régulièrement aux nœuds de Ranvier. Dans un nerf, des faisceaux de fibres sont regroupés dans du tissu conjonctif (épinèvre, périnèvre).'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Dégénérescence wallérienne',
          body: 'Si l’on sectionne un axone, le bout distal (séparé du corps cellulaire nucléé) dégénère, tandis que le bout proximal lié au noyau peut régénérer lentement.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-03-1',
        title: 'Exercice 1 : Substance grise vs blanche',
        statement: 'Pourquoi la substance blanche apparaît-elle blanche à l’œil nu ?',
        solution: 'En raison de la richesse en lipides blanchâtres de la gaine de myéline entourant les axones.'
      },
      {
        id: 'ex-tle-svt-03-2',
        title: 'Exercice 2 : Corps de Nissl',
        statement: 'Que révèle la présence abondante de corps de Nissl (REG) dans le péricaryon du neurone ?',
        solution: 'Une synthèse protéique intense (enzymes, neurotransmetteurs, renouvellement membranaire).'
      },
      {
        id: 'ex-tle-svt-03-3',
        title: 'Exercice 3 : Cellules de Schwann',
        statement: 'Quelle est la fonction des cellules de Schwann dans un nerf périphérique ?',
        solution: 'Elles s’enroulent autour de l’axone pour former la gaine de myéline isolante, accélérant la conduction nerveuse.'
      }
    ],
    quiz: [
      {
        question: 'L’unité structurale et fonctionnelle de base du système nerveux est :',
        options: ['La fibre musculaire', 'Le neurone', 'Le globule rouge', 'L’hépatocyte'],
        correctIndex: 1,
        explanation: 'Le neurone reçoit, intègre et transmet les messages nerveux.'
      },
      {
        question: 'Les interruptions régulières de la gaine de myéline le long d’un axone s’appellent :',
        options: ['Les synapses', 'Les nœuds de Ranvier', 'Les corps de Nissl', 'Les crêtes'],
        correctIndex: 1,
        explanation: 'Les nœuds de Ranvier permettent la conduction saltatoire.'
      },
      {
        question: 'Suite à la section d’une fibre nerveuse, la dégénérescence wallérienne touche :',
        options: [
          'Le bout central contenant le noyau',
          'Le bout périphérique séparé du corps cellulaire',
          'Uniquement les os voisins',
          'Rien du tout'
        ],
        correctIndex: 1,
        explanation: 'Le cytoplasme axonal privé de noyau ne peut se renouveler.'
      },
      {
        question: 'Les prolongements courts et ramifiés du neurone spécialisés dans la réception des signaux sont :',
        options: ['Les dendrites', 'Les axones', 'Les myofibrilles', 'Les villosités'],
        correctIndex: 0,
        explanation: 'Dendrites (réception) → Soma → Axone (émission).'
      }
    ],
    lexicon: [
      { term: 'Myéline', definition: 'Gaine lipidique isolante formée autour des axones par les cellules de Schwann ou oligodendrocytes.' },
      { term: 'Névroglie', definition: 'Ensemble des cellules gliales soutenant, nourrissant et protégeant les neurones.' }
    ]
  },
  {
    id: 'tle-svt-04-proprietes-tissu-nerveux',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Propriétés du tissu nerveux : excitabilité et conductibilité',
    subtitle: 'Rhéobase, chronaxie, courbe intensité-durée et loi du tout ou rien',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir les deux propriétés fondamentales du nerf et du neurone : excitabilité et conductibilité',
      'Tracer et exploiter la courbe seuil (intensité-durée) : rhéobase, temps utile et chronaxie',
      'Distinguer la réponse graduée d’un nerf entier de la loi du tout ou rien d’une fibre isolée'
    ],
    memo: [
      'La rhéobase (I_rh) est l’intensité minimale efficace pour une durée prolongée. La chronaxie est le temps minimal nécessaire pour exciter avec une intensité double de la rhéobase (2 I_rh) : plus un tissu est excitable, plus sa chronaxie est faible.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-04-1',
        title: '1. Courbe d’excitabilité (Lapicque) et loi du tout ou rien',
        paragraphs: [
          'Pour déclencher un message nerveux, une stimulation électrique doit atteindre un seuil minimal dépendant de son intensité I et de sa durée t (courbe hyperbolique d’excitabilité). En dessous de la courbe, la stimulation est infraliminaire (inefficace) ; au-dessus, elle est supraliminaire (efficace).',
          'Une fibre isolée obéit à la loi du tout ou rien : dès que le seuil est atteint, le potentiel d’action garde une amplitude constante maximale. En revanche, un nerf entier contient des milliers de fibres à seuils différents : l’amplitude du potentiel global augmente avec l’intensité jusqu’à saturation (recrutement spatial).'
        ],
        table: {
          headers: ['Paramètre', 'Définition'],
          rows: [
            ['Rhéobase (I_rh)', 'Intensité seuil minimale en dessous de laquelle aucune excitation n’est possible, quelle que soit la durée'],
            ['Temps utile', 'Durée minimale nécessaire pour exciter avec la rhéobase'],
            ['Chronaxie (t_c)', 'Durée minimale nécessaire pour obtenir une réponse avec une intensité égale à 2 × I_rh']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-04-1',
        title: 'Exercice 1 : Chronaxie et excitabilité',
        statement: 'Un nerf A a une chronaxie de 0,2 ms et un nerf B une chronaxie de 0,8 ms. Lequel est le plus excitable ?',
        solution: 'Le nerf A est le plus excitable car sa chronaxie est plus petite (il répond plus vite).'
      },
      {
        id: 'ex-tle-svt-04-2',
        title: 'Exercice 2 : Fibre vs Nerf',
        statement: 'Pourquoi l’amplitude du potentiel enregistré sur un nerf sciatique augmente-t-elle par paliers puis plafonne quand on augmente l’intensité de stimulation ?',
        solution: 'Phénomène de recrutement : plus l’intensité croît, plus un grand nombre de fibres du nerf atteignent leur seuil ; le plafond correspond à l’excitation de 100 % des fibres.'
      },
      {
        id: 'ex-tle-svt-04-3',
        title: 'Exercice 3 : Conditions de conductibilité',
        statement: 'Citez deux facteurs qui suppriment réversiblement la conductibilité d’un nerf.',
        solution: 'Le refroidissement intense, l’anesthésie locale (éther, lidocaïne) ou la compression mécanique modérée (alors que l’écrasement ou la section l’abolissent).'
      }
    ],
    quiz: [
      {
        question: 'La chronaxie correspond à la durée minimale de passage du courant d’intensité égale à :',
        options: ['La moitié de la rhéobase', 'La rhéobase', 'Le double de la rhéobase (2 I_rh)', 'Dix fois la rhéobase'],
        correctIndex: 2,
        explanation: 'Définition de Lapicque pour comparer l’excitabilité des tissus.'
      },
      {
        question: 'Une fibre nerveuse isolée excitée au-delà de son seuil répond selon :',
        options: [
          'Une amplitude proportionnelle à l’intensité',
          'La loi du tout ou rien (amplitude constante)',
          'Une diminution progressive',
          'Aucune réponse'
        ],
        correctIndex: 1,
        explanation: 'Le message élémentaire est codé en fréquence de potentiels d’action, pas en amplitude.'
      },
      {
        question: 'Une stimulation inférieure à la rhéobase est dite :',
        options: ['Supraliminaire', 'Infraliminaire (inefficace)', 'Maximale', 'Tétanisante'],
        correctIndex: 1,
        explanation: 'Elle ne déclenche pas de potentiel d’action.'
      },
      {
        question: 'Sur un nerf entier (faisceau de fibres), l’augmentation d’amplitude de la réponse avec l’intensité s’explique par :',
        options: [
          'La violation du tout ou rien par chaque fibre',
          'Le recrutement progressif d’un nombre croissant de fibres',
          'La fusion des axones',
          'L’augmentation de température'
        ],
        correctIndex: 1,
        explanation: 'Chaque fibre répond en tout ou rien, mais leurs seuils varient.'
      }
    ],
    lexicon: [
      { term: 'Rhéobase', definition: 'Intensité seuil minimale capable d’exciter un tissu pour une durée d’application suffisante.' },
      { term: 'Chronaxie', definition: 'Temps minimal d’excitation pour une intensité double de la rhéobase.' }
    ]
  },
  {
    id: 'tle-svt-05-phenomenes-electriques',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Phénomènes électriques de l’influx nerveux',
    subtitle: 'Potentiel de repos (-70 mV), potentiel d’action monophasique et diphasique',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer l’origine ionique du potentiel de repos (-70 mV : Na⁺, K⁺, pompe Na⁺/K⁺)',
      'Décrire les phases d’un potentiel d’action monophasique (dépolarisation Na⁺, repolarisation K⁺, hyperpolarisation)',
      'Interpréter un potentiel d’action diphasique enregistré à l’oscilloscope'
    ],
    memo: [
      'Au repos, la membrane est polarisée à -70 mV (intérieur négatif, riche en K⁺ ; extérieur riche en Na⁺), maintenue par la pompe Na⁺/K⁺ (ATP). Le potentiel d’action (+30 mV) résulte d’une entrée brutale de Na⁺ (dépolarisation) suivie d’une sortie de K⁺ (repolarisation).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-05-1',
        title: '1. Potentiel de repos et potentiel d’action',
        paragraphs: [
          'En plaçant une microélectrode à l’intérieur d’un axone géant de calmar et une autre à l’extérieur, on mesure -70 mV : c’est le potentiel de repos (PR). Après une stimulation efficace, on enregistre un potentiel d’action (PA) monophasique comportant : artéfact de stimulation, temps de latence, dépolarisation brutale jusqu’à +30 mV (ouverture des canaux Na⁺ voltage-dépendants), repolarisation (fermeture Na⁺ et ouverture des canaux K⁺ voltage-dépendants), puis légère hyperpolarisation.'
        ],
        table: {
          headers: ['Phase du PA', 'Mouvement ionique dominant', 'Variation de potentiel'],
          rows: [
            ['Potentiel de repos (PR)', 'Fuites de K⁺ compensées par pompe Na⁺/K⁺ (3 Na⁺ sortis / 2 K⁺ entrés)', 'Constant à -70 mV'],
            ['Dépolarisation', 'Entrée massive et rapide de Na⁺', '-70 mV → +30 mV'],
            ['Repolarisation', 'Sortie massive de K⁺', '+30 mV → -70 mV'],
            ['Hyperpolarisation', 'Fermeture lente des canaux K⁺', '-70 mV → -80 mV puis retour à -70 mV']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-05-1',
        title: 'Exercice 1 : Période réfractaire',
        statement: 'Distinguez période réfractaire absolue et période réfractaire relative.',
        solution: 'Absolue : juste après le PA (canaux Na⁺ inactivés), aucune stimulation même très forte ne peut déclencher un nouveau PA. Relative : seule une stimulation supraliminaire forte peut déclencher un PA.'
      },
      {
        id: 'ex-tle-svt-05-2',
        title: 'Exercice 2 : Monophasique vs Diphasique',
        statement: 'À quoi est dû un tracé de PA diphasique (deux ondes inversées) sur un oscilloscope ?',
        solution: 'Les deux électrodes réceptrices R₁ et R₂ sont posées en surface de l’axone : le passage de l’onde de négativité sous R₁ puis sous R₂ crée successivement deux déviations de signes contraires.'
      },
      {
        id: 'ex-tle-svt-05-3',
        title: 'Exercice 3 : Rôle de l’ATP',
        statement: 'Que devient le potentiel de repos si l’on bloque la respiration cellulaire (plus d’ATP) pendant longtemps ?',
        solution: 'La pompe Na⁺/K⁺ s’arrête, les gradients ioniques s’annulent progressivement et le potentiel de repos tend vers 0 mV.'
      }
    ],
    quiz: [
      {
        question: 'La phase de dépolarisation rapide d’un potentiel d’action est due à :',
        options: [
          'Une sortie de Na⁺',
          'Une entrée massive d’ions Na⁺ dans l’axone',
          'Une entrée de protéines',
          'La pompe Na⁺/K⁺ seule'
        ],
        correctIndex: 1,
        explanation: 'L’ouverture des canaux Na⁺ voltage-dépendants laisse entrer Na⁺ selon son gradient.'
      },
      {
        question: 'La repolarisation de la membrane vers -70 mV est assurée principalement par :',
        options: [
          'Une sortie d’ions K⁺',
          'Une entrée de Ca²⁺',
          'Une entrée de Cl⁻ uniquement',
          'L’arrêt de tout flux ionique'
        ],
        correctIndex: 0,
        explanation: 'Les canaux K⁺ voltage-dépendants s’ouvrent et laissent sortir K⁺.'
      },
      {
        question: 'La pompe Na⁺/K⁺ consomme de l’ATP pour :',
        options: [
          'Faire entrer 3 Na⁺ et sortir 2 K⁺',
          'Expulser 3 Na⁺ et faire entrer 2 K⁺ contre leurs gradients',
          'Détruire la myéline',
          'Produire du glucose'
        ],
        correctIndex: 1,
        explanation: 'Ce transport actif maintient le déséquilibre ionique indispensable au PR.'
      },
      {
        question: 'Pendant la période réfractaire absolue, la fibre nerveuse est :',
        options: [
          'Inexcitable quelle que soit l’intensité de stimulation',
          'Hyperexcitable',
          'En train de se diviser',
          'Morte'
        ],
        correctIndex: 0,
        explanation: 'Elle impose un sens unique de propagation le long de l’axone.'
      }
    ],
    lexicon: [
      { term: 'Potentiel de repos', definition: 'Différence de potentiel transmembranaire stable (~ -70 mV) d’un neurone non stimulé.' },
      { term: 'Période réfractaire', definition: 'Bref laps de temps suivant un potentiel d’action durant lequel la membrane ne peut être réexcitée normalement.' }
    ]
  },
  {
    id: 'tle-svt-06-conduction-influx',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Conduction de l’influx nerveux',
    subtitle: 'Courants locaux, conduction saltatoire et codage en fréquence',
    duration: '35 min',
    difficulty: 'Moyen',
    objectives: [
      'Comparer la conduction continue (fibre amyélinique) et la conduction saltatoire (fibre myélinisée)',
      'Calculer la vitesse de propagation d’un influx nerveux v = Δd / Δt',
      'Expliquer les facteurs influençant la vitesse (diamètre, myéline, température) et le codage en fréquence'
    ],
    memo: [
      'Dans une fibre sans myéline, la propagation se fait de proche en proche par courants locaux (lente). Dans une fibre myélinisée, les PA sautent d’un nœud de Ranvier à l’autre : c’est la conduction saltatoire, beaucoup plus rapide et économe en ATP.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-06-1',
        title: '1. Modes de propagation et codage du message',
        paragraphs: [
          'La vitesse v = Δd / Δt (calculée à partir du décalage entre deux artéfacts ou deux sommets de PA sur un oscilloscope) augmente avec le diamètre de la fibre, la présence de myéline (conduction saltatoire jusqu’à ~120 m/s) et la température physiologique.',
          'Tout au long de l’axone, l’amplitude du PA reste constante ; l’intensité d’un stimulus est donc codée en FRÉQUENCE de potentiels d’action.'
        ],
        table: {
          headers: ['Type de fibre', 'Mécanisme', 'Vitesse'],
          rows: [
            ['Fibre amyélinique (sans myéline)', 'Courants locaux continus de proche en proche', 'Lente (~0,5 à 2 m/s)'],
            ['Fibre myélinisée', 'Conduction saltatoire de nœud de Ranvier en nœud de Ranvier', 'Très rapide (~15 à 120 m/s)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-06-1',
        title: 'Exercice 1 : Calcul de vitesse',
        statement: 'Deux électrodes réceptrices distantes de 4 cm enregistrent un décalage de latence Δt = 0,8 ms. Calculez la vitesse de conduction.',
        solution: 'Δd = 0,04 m ; Δt = 0,8×10⁻³ s ⇒ v = 0,04 / 0,0008 = 50 m/s.'
      },
      {
        id: 'ex-tle-svt-06-2',
        title: 'Exercice 2 : Codage de l’intensité',
        statement: 'Comment le cerveau distingue-t-il une piqûre légère d’une piqûre forte si tous les PA d’un neurone ont la même amplitude (+30 mV) ?',
        solution: 'Par la fréquence des potentiels d’action émis (train de PA plus serré quand la stimulation est plus forte) et par le nombre de fibres recrutées.'
      },
      {
        id: 'ex-tle-svt-06-3',
        title: 'Exercice 3 : Sens unique in vivo',
        statement: 'Pourquoi un potentiel d’action ne revient-il jamais en arrière sur un axone ?',
        solution: 'Parce que la zone membranaire qu’il vient de quitter est en période réfractaire.'
      }
    ],
    quiz: [
      {
        question: 'La conduction saltatoire est caractéristique :',
        options: [
          'Des fibres sans myéline',
          'Des fibres myélinisées (sauts d’un nœud de Ranvier à l’autre)',
          'Des globules rouges',
          'Des os longs'
        ],
        correctIndex: 1,
        explanation: 'La myéline isole l’axone sauf aux nœuds de Ranvier.'
      },
      {
        question: 'La vitesse de propagation de l’influx nerveux est d’autant plus grande que :',
        options: [
          'La fibre est plus fine et sans myéline',
          'La fibre est myélinisée et de grand diamètre',
          'La température est proche de 0 °C',
          'L’axone est sectionné'
        ],
        correctIndex: 1,
        explanation: 'Diamètre élevé et gaine de myéline réduisent la résistance interne et les pertes.'
      },
      {
        question: 'L’intensité d’une stimulation sur un récepteur sensoriel est codée le long de l’axone en :',
        options: ['Amplitude des PA', 'Fréquence des potentiels d’action', 'Couleur', 'Vitesse variable'],
        correctIndex: 1,
        explanation: 'Codage en modulation de fréquence.'
      },
      {
        question: 'Un délai de 2 ms mesuré sur une distance de 6 cm correspond à une vitesse de :',
        options: ['3 m/s', '30 m/s', '12 m/s', '300 m/s'],
        correctIndex: 1,
        explanation: '0,06 m / 0,002 s = 30 m/s.'
      }
    ],
    lexicon: [
      { term: 'Conduction saltatoire', definition: 'Propagation rapide des PA par sauts successifs d’un nœud de Ranvier à l’autre.' },
      { term: 'Codage en fréquence', definition: 'Traduction de l’intensité d’un stimulus par le nombre de PA émis par seconde.' }
    ]
  },
  {
    id: 'tle-svt-07-synapse',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Notion de synapse et transmission synaptique',
    subtitle: 'Synapse chimique, exocytose (Ca²⁺), PPSE/PPSI et intégration neuronale',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Annoter l’ultrastructure d’une synapse chimique (bouton synaptique, vésicules, fente, récepteurs)',
      'Décrire les étapes de la transmission synaptique (rôle indispensable du Ca²⁺)',
      'Distinguer synapse excitatrice (PPSE) et inhibitrice (PPSI) et expliquer la sommation neuronale'
    ],
    memo: [
      'Dans une synapse chimique, l’arrivée du PA ouvre des canaux Ca²⁺, provoquant l’exocytose du neurotransmetteur dans la fente synaptique. Sa fixation sur les récepteurs postsynaptiques ouvre des canaux : entrée Na⁺ → PPSE (excitateur) ; entrée Cl⁻ ou sortie K⁺ → PPSI (inhibiteur). La transmission est unidirectionnelle (~0,5 ms de délai).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-07-1',
        title: '1. Mécanisme de la synapse chimique et intégration',
        paragraphs: [
          'Entre deux neurones (ou entre un neurone et une cellule musculaire : plaque motrice), l’influx franchit la fente synaptique (~20-40 nm) grâce à un messager chimique (acétylcholine, glutamate, GABA, dopamine). Après action, le neurotransmetteur est rapidement dégradé par une enzyme (ex. acétylcholinestérase) ou recapturé.',
          'Un motoneurone reçoit des milliers de synapses : il effectue une sommation algébrique (temporelle et spatiale) des PPSE et PPSI au niveau du cône d’implantation de son axone.'
        ],
        table: {
          headers: ['Type de synapse', 'Ion & flux postsynaptique', 'Potentiel créé'],
          rows: [
            ['Excitatrice (ex. Ach, glutamate)', 'Entrée de Na⁺', 'PPSE (dépolarisation locale) favorisant un PA'],
            ['Inhibitrice (ex. GABA)', 'Entrée de Cl⁻ (ou sortie de K⁺)', 'PPSI (hyperpolarisation) freinant le PA']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-07-1',
        title: 'Exercice 1 : Rôle du calcium',
        statement: 'Que se passe-t-il si l’on supprime les ions Ca²⁺ du milieu extracellulaire au niveau d’une synapse chimique ?',
        solution: 'Les PA arrivent bien au bouton présynaptique, mais sans entrée de Ca²⁺, il n’y a aucune exocytose du neurotransmetteur : la transmission synaptique est bloquée.'
      },
      {
        id: 'ex-tle-svt-07-2',
        title: 'Exercice 2 : Curare et poisons',
        statement: 'Le curare se fixe sur les récepteurs à acétylcholine de la plaque motrice sans ouvrir les canaux Na⁺. Quel est son effet ?',
        solution: 'Il empêche l’acétylcholine naturelle d’agir (antagoniste compétitif), provoquant une paralysie musculaire.'
      },
      {
        id: 'ex-tle-svt-07-3',
        title: 'Exercice 3 : Délai synaptique',
        statement: 'Pourquoi une chaîne polysynaptique conduit-elle l’information plus lentement qu’un axone continu de même longueur ?',
        solution: 'Chaque synapse introduit un retard synaptique (~0,5 à 1 ms) lié à la diffusion chimique et à l’ouverture des récepteurs.'
      }
    ],
    quiz: [
      {
        question: 'Quel ion déclenche l’exocytose des vésicules synaptiques lors de l’arrivée du PA au bouton terminal ?',
        options: ['Cl⁻', 'Ca²⁺', 'K⁺', 'Fe²⁺'],
        correctIndex: 1,
        explanation: 'L’entrée de Ca²⁺ provoque la fusion des vésicules avec la membrane présynaptique.'
      },
      {
        question: 'Une synapse inhibitrice provoque sur la membrane postsynaptique :',
        options: [
          'Un PPSE (dépolarisation)',
          'Un PPSI (hyperpolarisation)',
          'Une entrée de Ca²⁺ dans le noyau',
          'Une destruction de l’axone'
        ],
        correctIndex: 1,
        explanation: 'Le PPSI éloigne le potentiel du seuil de déclenchement du PA.'
      },
      {
        question: 'La transmission au niveau d’une synapse chimique se fait :',
        options: [
          'Dans les deux sens indifféremment',
          'À sens unique : du neurone présynaptique vers le neurone postsynaptique',
          'Sans aucun délai',
          'Sans neurotransmetteur'
        ],
        correctIndex: 1,
        explanation: 'Les vésicules sont uniquement du côté présynaptique et les récepteurs du côté postsynaptique.'
      },
      {
        question: 'L’enzyme qui dégrade rapidement l’acétylcholine dans la fente synaptique pour stopper son action est :',
        options: ['L’amylase', 'L’acétylcholinestérase', 'La pepsine', 'L’ATP synthase'],
        correctIndex: 1,
        explanation: 'Elle évite une contraction musculaire tétanique prolongée.'
      }
    ],
    lexicon: [
      { term: 'PPSE / PPSI', definition: 'Potentiel Postsynaptique Excitateur (dépolarisant) ou Inhibiteur (hyperpolarisant).' },
      { term: 'Neurotransmetteur', definition: 'Molécule chimique libérée par un neurone dans la fente synaptique pour agir sur la cellule cible.' }
    ]
  },
  {
    id: 'tle-svt-08-reflexes',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Les mouvements involontaires ou réflexes',
    subtitle: 'Arc réflexe médullaire, réflexe myotatique et réflexes conditionnels (Pavlov)',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Décrire les cinq éléments anatomiques d’un arc réflexe médullaire inné',
      'Expliquer le réflexe myotatique (rotulien/achilléen) et l’innervation réciproque',
      'Distinguer réflexe inné (absolu) et réflexe acquis (conditionnel de Pavlov)'
    ],
    memo: [
      'Arc réflexe : Récepteur sensoriel → Voie afférente (sensitive) → Centre nerveux (moelle épinière ou tronc) → Voie efférente (motrice) → Effecteur (muscle/glande). Le réflexe myotatique est monosynaptique (contraction du muscle étiré + relâchement de l’antagoniste via interneurone inhibiteur).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-08-1',
        title: '1. Réflexes innés vs conditionnels',
        paragraphs: [
          'Un réflexe inné (ex. retrait de la main devant une brûlure, réflexe rotulien) est automatique, stéréotypé, présent dès la naissance et coordonné par la moelle épinière (démontré chez la grenouille spinale : encéphale détruit, moelle intacte).',
          'À l’inverse, un réflexe conditionnel (Ivan Pavlov : salivation d’un chien au son d’une cloche associée à la viande) est acquis par apprentissage, nécessite le cortex cérébral et s’éteint si le stimulus conditionnel n’est plus renforcé.'
        ],
        table: {
          headers: ['Critère', 'Réflexe inné (médullaire)', 'Réflexe conditionnel (Pavlov)'],
          rows: [
            ['Apparition', 'Héréditaire, présent dès la naissance', 'Acquis par association répétée'],
            ['Centre nerveux', 'Moelle épinière (ou tronc cérébral)', 'Cortex cérébral indispensable'],
            ['Stabilité', 'Immuable toute la vie', 'Temporaire (extinction sans renforcement)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-08-1',
        title: 'Exercice 1 : Grenouille spinale',
        statement: 'Que montre le fait qu’une grenouille décérébrée (moelle intacte) retire encore sa patte plongée dans de l’acide dilué ?',
        solution: 'Que le centre nerveux de ce réflexe de flexion est la moelle épinière et non le cerveau.'
      },
      {
        id: 'ex-tle-svt-08-2',
        title: 'Exercice 2 : Innervation réciproque',
        statement: 'Lors du réflexe rotulien (étirement du quadriceps), que fait le muscle antagoniste (ischio-jambier) et pourquoi ?',
        solution: 'Il se relâche grâce à un interneurone inhibiteur médullaire (PPSI) afin de ne pas s’opposer à l’extension de la jambe.'
      },
      {
        id: 'ex-tle-svt-08-3',
        title: 'Exercice 3 : Pavlov',
        statement: 'Dans l’expérience de Pavlov, identifiez le stimulus absolu et le stimulus conditionnel.',
        solution: 'Stimulus absolu (inné) : la nourriture (viande) ; stimulus conditionnel (neutre au départ) : le son de la cloche.'
      }
    ],
    quiz: [
      {
        question: 'Quel est le centre nerveux du réflexe rotulien (myotatique) ?',
        options: ['Le cortex moteur', 'La moelle épinière', 'Le cervelet uniquement', 'L’estomac'],
        correctIndex: 1,
        explanation: 'C’est un réflexe médullaire monosynaptique.'
      },
      {
        question: 'Si l’on détruit la moelle épinière d’une grenouille spinale, ses réflexes de retrait :',
        options: ['Deviennent deux fois plus rapides', 'Disparaissent totalement', 'Passent par le cœur', 'Restent identiques'],
        correctIndex: 1,
        explanation: 'Le centre réflexe étant détruit, l’arc réflexe est rompu.'
      },
      {
        question: 'Le réflexe conditionnel étudié par Pavlov :',
        options: [
          'Ne nécessite jamais d’apprentissage',
          'Exige l’intégrité du cortex cérébral et s’éteint sans renforcement',
          'Est identique au réflexe achilléen',
          'Se passe dans la peau seule'
        ],
        correctIndex: 1,
        explanation: 'De nouvelles liaisons synaptiques corticales sont établies.'
      },
      {
        question: 'Dans le réflexe myotatique, le récepteur sensible à l’étirement du muscle est :',
        options: ['La rétine', 'Le fuseau neuromusculaire', 'La papille gustative', 'La cochlée'],
        correctIndex: 1,
        explanation: 'Situé parallèlement aux fibres musculaires.'
      }
    ],
    lexicon: [
      { term: 'Arc réflexe', definition: 'Trajet anatomique suivi par l’influx nerveux lors d’un acte réflexe (du récepteur à l’effecteur).' },
      { term: 'Réflexe myotatique', definition: 'Contraction réflexe d’un muscle en réponse à son propre étirement, maintenant posture et tonus.' }
    ]
  },
  {
    id: 'tle-svt-09-mouvements-volontaires',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Les mouvements volontaires ou spontanés',
    subtitle: 'Aire motrice corticale, voies pyramidales croisées et commande motrice',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Localiser l’aire motrice primaire dans le cortex frontal (homonculus moteur)',
      'Expliquer le croisement des voies motrices pyramidales au niveau du bulbe rachidien',
      'Relier lésions cérébrales (AVC) et hémiplégie controlatérale'
    ],
    memo: [
      'La motricité volontaire prend naissance dans l’aire motrice primaire du cortex cérébral (lobe frontal). Les fibres pyramidales croisent la ligne médiane (décussation) au bulbe rachidien : l’hémisphère gauche commande donc la moitié droite du corps.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-09-1',
        title: '1. Commande corticale et voies motrices',
        paragraphs: [
          'La réalisation d’un geste volontaire implique : l’aire prémotrice (planification), l’aire motrice primaire (exécution, où chaque région du corps est représentée proportionnellement à sa précision motrice : mains, lèvres — homonculus moteur) et les noyaux gris/cervelet (ajustement).',
          'Les axones des neurones pyramidaux descendent vers la moelle épinière en croisant la ligne médiane (voie pyramidale croisée), expliquant qu’une lésion de l’hémisphère gauche provoque une paralysie (hémiplégie) du côté droit.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-09-1',
        title: 'Exercice 1 : Lésion croisée',
        statement: 'Un patient victime d’un AVC présente une paralysie du bras et de la jambe gauches. Quel hémisphère cérébral est touché ?',
        solution: 'L’hémisphère cérébral droit, en raison du croisement des voies motrices pyramidales.'
      },
      {
        id: 'ex-tle-svt-09-2',
        title: 'Exercice 2 : Homonculus moteur',
        statement: 'Pourquoi la surface corticale dédiée à la main et aux lèvres est-elle beaucoup plus grande que celle dédiée au dos ?',
        solution: 'Parce que la main et la face exécutent des mouvements très fins et complexes nécessitant beaucoup plus de neurones moteurs.'
      },
      {
        id: 'ex-tle-svt-09-3',
        title: 'Exercice 3 : Rôle de la moelle',
        statement: 'Lors d’une section accidentelle haute de la moelle épinière (tétraplégie), pourquoi les réflexes médullaires des jambes persistent-ils souvent malgré la perte des mouvements volontaires ?',
        solution: 'Les ordres volontaires venus du cerveau sont bloqués par la section, mais l’arc réflexe local dans la moelle sous-jacente reste intact.'
      }
    ],
    quiz: [
      {
        question: 'Où se situe l’aire motrice primaire commandant les mouvements volontaires ?',
        options: ['Dans la moelle épinière', 'Dans le cortex du lobe frontal du cerveau', 'Dans le nerf sciatique', 'Dans le muscle'],
        correctIndex: 1,
        explanation: 'Juste en avant du sillon central (scissure de Rolando).'
      },
      {
        question: 'Une lésion de l’aire motrice de l’hémisphère cérébral gauche entraîne :',
        options: [
          'Une paralysie du côté gauche',
          'Une paralysie (hémiplégie) du côté droit du corps',
          'La perte du réflexe rotulien uniquement',
          'Aucun symptôme'
        ],
        correctIndex: 1,
        explanation: 'Les faisceaux pyramidaux croisent la ligne médiane (décussation).'
      },
      {
        question: 'Sur l’homonculus moteur de Penfield, les organes les plus largement représentés sont :',
        options: ['Le dos et les cuisses', 'Les mains (pouce) et le visage/lèvres', 'Les genoux', 'Les côtes'],
        correctIndex: 1,
        explanation: 'La surface corticale reflète la précision motrice, pas la taille anatomique.'
      },
      {
        question: 'La motricité volontaire fait intervenir une chaîne minimale de combien de neurones entre le cortex et le muscle ?',
        options: ['Un neurone', 'Deux neurones (neurone pyramidal cortical → motoneurone médullaire)', 'Dix neurones', 'Aucun neurone'],
        correctIndex: 1,
        explanation: 'Relais dans la corne antérieure de la moelle épinière.'
      }
    ],
    lexicon: [
      { term: 'Décussation', definition: 'Croisement des fibres nerveuses d’un côté à l’autre de l’axe nerveux.' },
      { term: 'Hémiplégie', definition: 'Paralysie complète ou partielle d’une moitié verticale du corps (droite ou gauche).' }
    ]
  },
  {
    id: 'tle-svt-10-structure-muscle',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Structure du muscle strié squelettique',
    subtitle: 'Fibre musculaire, myofibrilles, sarcomère (actine et myosine)',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Décrire les échelles d’organisation du muscle (faisceaux, fibre multinucléée, myofibrilles)',
      'Annoter un sarcomère (stries Z, bandes sombres A, bandes claires I, zone H)',
      'Identifier les myofilaments fins d’actine et épais de myosine'
    ],
    memo: [
      'La cellule musculaire (fibre) est multinucléée, riche en mitochondries, réticulum sarcoplasmique (réserve de Ca²⁺) et myofibrilles. L’unité contractile est le sarcomère, délimité par deux stries Z et formé de filaments fins d’actine et épais de myosine.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-10-1',
        title: '1. Ultrastructure du sarcomère',
        paragraphs: [
          'La striation transversale visible au microscope s’explique par l’alternance régulière des disques sombres A (anisotropes : myosine + chevauchement d’actine) et des disques clairs I (isotropes : actine seule, coupés par la strie Z).'
        ],
        table: {
          headers: ['Élément du sarcomère', 'Composition', 'Lors de la contraction'],
          rows: [
            ['Stries Z', 'Limites du sarcomère', 'Se rapprochent (raccourcissement)'],
            ['Bande claire I', 'Filaments fins d’actine seuls', 'Se raccourcit'],
            ['Bande sombre A', 'Filaments épais de myosine (+ actine)', 'Longueur CONSTANTE'],
            ['Zone H', 'Centre de la bande A (myosine seule)', 'Se réduit ou disparaît']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-10-1',
        title: 'Exercice 1 : Glissement des filaments',
        statement: 'Pourquoi la longueur de la bande sombre A reste-t-elle constante lors de la contraction alors que le sarcomère raccourcit ?',
        solution: 'Parce que les filaments d’actine et de myosine ne raccourcissent pas : les filaments d’actine glissent simplement entre ceux de myosine vers le centre du sarcomère.'
      },
      {
        id: 'ex-tle-svt-10-2',
        title: 'Exercice 2 : Réserve de Ca²⁺',
        statement: 'Quel organite intracellulaire spécialisé de la fibre musculaire stocke les ions Ca²⁺ ?',
        solution: 'Le réticulum sarcoplasmique.'
      },
      {
        id: 'ex-tle-svt-10-3',
        title: 'Exercice 3 : Unité motrice',
        statement: 'Qu’appelle-t-on une « unité motrice » ?',
        solution: 'L’ensemble formé par un motoneurone et toutes les fibres musculaires qu’il innerve.'
      }
    ],
    quiz: [
      {
        question: 'L’unité structurale et fonctionnelle contractile de la myofibrille est :',
        options: ['Le néphron', 'Le sarcomère (entre deux stries Z)', 'Le nœud de Ranvier', 'Le globule'],
        correctIndex: 1,
        explanation: 'Les sarcomères se raccourcissent en série.'
      },
      {
        question: 'Les filaments épais situés au centre du sarcomère (bande A) sont constitués de :',
        options: ['Cellulose', 'Myosine', 'Kératine', 'Amidon'],
        correctIndex: 1,
        explanation: 'La myosine porte des têtes globulaires ATPasiques.'
      },
      {
        question: 'Lors de la contraction musculaire, quelle bande conserve exactement la même longueur ?',
        options: ['La bande claire I', 'La bande sombre A', 'La zone H', 'Le sarcomère entier'],
        correctIndex: 1,
        explanation: 'La bande A correspond à la longueur des filaments de myosine.'
      },
      {
        question: 'La fibre musculaire striée squelettique possède :',
        options: ['Un seul noyau central', 'Plusieurs noyaux périphériques (syncytium)', 'Aucun noyau', 'Une paroi cellulosique'],
        correctIndex: 1,
        explanation: 'Elle résulte de la fusion de nombreux myoblastes.'
      }
    ],
    lexicon: [
      { term: 'Sarcomère', definition: 'Segment de myofibrille compris entre deux stries Z successives, unité élémentaire de contraction.' },
      { term: 'Myofilaments', definition: 'Filaments protéiques contractiles d’actine (fins) et de myosine (épais).' }
    ]
  },
  {
    id: 'tle-svt-11-fonctionnement-muscle',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Fonctionnement du muscle squelettique',
    subtitle: 'Secousse musculaire, tétanos, couplage excitation-contraction et régénération d’ATP',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Analyser un myogramme (secousse isolée, sommation, tétanos imparfait et parfait, fatigue)',
      'Expliquer le mécanisme moléculaire de la contraction (rôle du Ca²⁺ et de l’ATP)',
      'Comparer les trois voies de régénération de l’ATP (phosphocréatine, fermentation lactique, respiration)'
    ],
    memo: [
      'Un PA musculaire libère le Ca²⁺ du réticulum sarcoplasmique, permettant la fixation des têtes de myosine sur l’actine et le glissement grâce à l’hydrolyse d’ATP. L’ATP est régénéré par 3 voies : rapide (phosphocréatine), anaérobie (fermentation lactique) et aérobie (respiration).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-11-1',
        title: '1. Mécanique musculaire et bioénergétique',
        paragraphs: [
          'Une stimulation isolée donne une secousse musculaire (latence, contraction, relâchement). Des stimulations rapprochées fusionnent : si la 2e survient pendant le relâchement → tétanos imparfait (plateau ondulé) ; pendant la contraction → tétanos parfait (plateau rectiligne).',
          'La fibre ne stocke de l’ATP que pour 1-2 secondes : elle doit le régénérer en permanence sans quoi survient la fatigue (ou la rigidité cadavérique post-mortem par manque d’ATP pour détacher actine-myosine).'
        ],
        table: {
          headers: ['Voie de régénération de l’ATP', 'Délai & Durée', 'Bilan / Remarque'],
          rows: [
            ['1. Phosphocréatine (anaérobie alactique)', 'Immédiate (0-15 s)', 'PCr + ADP → Créatine + ATP (sprint très bref)'],
            ['2. Fermentation lactique (anaérobie lactique)', 'Rapide (15 s - 2 min)', '2 ATP/glucose + acide lactique (fatigue/crampes)'],
            ['3. Respiration cellulaire (aérobie)', 'Plus lente mais durable (> 2 min)', '~36-38 ATP/glucose ; effort d’endurance']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-11-1',
        title: 'Exercice 1 : Tétanos parfait vs imparfait',
        statement: 'À quelle condition une série de stimulations répétées produit-elle un tétanos parfait plutôt qu’imparfait ?',
        solution: 'Lorsque la fréquence de stimulation est assez élevée pour que chaque nouvelle stimulation tombe pendant la phase de contraction de la secousse précédente (fusion complète).'
      },
      {
        id: 'ex-tle-svt-11-2',
        title: 'Exercice 2 : Rôle de l’ATP et du Ca²⁺',
        statement: 'Quel double rôle joue l’ATP dans le cycle actine-myosine ?',
        solution: '1) Son hydrolyse fournit l’énergie du pivotement de la tête de myosine (glissement) ; 2) La fixation d’un nouvel ATP est indispensable pour détacher la myosine de l’actine (relâchement).'
      },
      {
        id: 'ex-tle-svt-11-3',
        title: 'Exercice 3 : Chaleur musculaire',
        statement: 'Que traduisent la chaleur initiale (contraction) et la chaleur retardée (après contraction) ?',
        solution: 'Chaleur initiale : hydrolyse de l’ATP et phosphocréatine pendant l’effort ; chaleur retardée : réactions aérobies de récupération reconstituant les réserves.'
      }
    ],
    quiz: [
      {
        question: 'Quel ion libéré par le réticulum sarcoplasmique déclenche la liaison actine-myosine ?',
        options: ['Na⁺', 'Ca²⁺', 'Cl⁻', 'K⁺'],
        correctIndex: 1,
        explanation: 'Ca²⁺ démasque les sites de liaison sur l’actine.'
      },
      {
        question: 'Pour un sprint de 100 m (environ 10 secondes), la voie principale immédiate de régénération de l’ATP est :',
        options: [
          'La photosynthèse',
          'La voie anaérobie alactique (hydrolyse de la phosphocréatine)',
          'La digestion gastrique',
          'L’oxydation des lipides sur 2 heures'
        ],
        correctIndex: 1,
        explanation: 'La phosphocréatine fournit instantanément l’ATP des premières secondes.'
      },
      {
        question: 'Un tétanos parfait sur un myogramme se traduit par :',
        options: [
          'Une secousse unique isolée',
          'Un plateau rectiligne continu sans oscillations',
          'Un tracé plat nul',
          'Un plateau fortement ondulé'
        ],
        correctIndex: 1,
        explanation: 'La fusion des secousses est totale à haute fréquence.'
      },
      {
        question: 'Pourquoi les muscles deviennent-ils rigides après la mort (rigidité cadavérique) ?',
        options: [
          'Par excès d’ATP',
          'Par épuisement de l’ATP, empêchant le détachement des têtes de myosine de l’actine',
          'Par manque de myosine',
          'Par division cellulaire'
        ],
        correctIndex: 1,
        explanation: 'Sans nouvel ATP, les ponts actine-myosine restent bloqués.'
      }
    ],
    lexicon: [
      { term: 'Tétanos physiologique', definition: 'Contraction soutenue obtenue par fusion de secousses musculaires suite à des stimulations rapprochées.' },
      { term: 'Phosphocréatine', definition: 'Molécule riche en phosphate stockée dans le muscle pour régénérer très vite l’ATP.' }
    ]
  },
  {
    id: 'tle-svt-12-automatisme-cardiaque',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'L’automatisme cardiaque',
    subtitle: 'Tissu nodal (nœud sinusal, faisceau de His) et électrocardiogramme (ECG)',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Démontrer que le cœur bat de façon automatique (myogénique) même isolé',
      'Localiser les éléments du tissu nodal et connaître la fréquence imposée par le nœud sinusal',
      'Interpréter les ondes P, QRS et T d’un électrocardiogramme'
    ],
    memo: [
      'Isolé et perfusé, le cœur continue de battre grâce à son tissu nodal (nœud sinusal de Keith et Flack = pacemaker à ~70 batt/min → nœud septal → faisceau de His → réseau de Purkinje). Sur l’ECG : onde P = dépolarisation auriculaire ; complexe QRS = dépolarisation ventriculaire ; onde T = repolarisation ventriculaire.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-12-1',
        title: '1. Tissu nodal et ECG',
        paragraphs: [
          'Le cœur possède ses propres cellules cardionectrices capables de se dépolariser spontanément et rythmiquement. Le nœud sinusal (oreillette droite) impose son rythme rapide à tout le cœur.'
        ],
        table: {
          headers: ['Onde de l’ECG', 'Signification électrique / mécanique'],
          rows: [
            ['Onde P', 'Dépolarisation des oreillettes (précède la systole auriculaire)'],
            ['Complexe QRS', 'Dépolarisation des ventricules (précède la systole ventriculaire)'],
            ['Onde T', 'Repolarisation des ventricules (précède la diastole générale)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-12-1',
        title: 'Exercice 1 : Ligatures de Stannius',
        statement: 'Si le nœud sinusal est détruit ou refroidi, le cœur s’arrête-t-il définitivement ?',
        solution: 'Non : le nœud septal (auriculo-ventriculaire) prend le relais à une fréquence plus lente (~40-50 batt/min).'
      },
      {
        id: 'ex-tle-svt-12-2',
        title: 'Exercice 2 : ECG et fréquence',
        statement: 'Sur un ECG, deux complexes QRS successifs sont séparés par 0,75 s. Calculez la fréquence cardiaque en battements/min.',
        solution: 'f = 60 / 0,75 = 80 battements/min.'
      },
      {
        id: 'ex-tle-svt-12-3',
        title: 'Exercice 3 : Loi du tout ou rien cardiaque',
        statement: 'Pourquoi le myocarde entier répond-il comme une seule fibre (loi du tout ou rien) contrairement au muscle squelettique ?',
        solution: 'Parce que les cellules myocardiques sont reliées par des jonctions communicantes (disques intercalaires) qui propagent l’excitation à tout le ventricule.'
      }
    ],
    quiz: [
      {
        question: 'Quel élément du tissu nodal joue normalement le rôle de « pacemaker » naturel imposant son rythme (~70/min) ?',
        options: ['Le réseau de Purkinje', 'Le nœud sinusal (Keith et Flack)', 'Le nerf vague', 'La valvule mitrale'],
        correctIndex: 1,
        explanation: 'C’est le foyer d’automatisme le plus rapide.'
      },
      {
        question: 'Sur un électrocardiogramme (ECG), le complexe QRS correspond à :',
        options: [
          'La dépolarisation des oreillettes',
          'La dépolarisation des ventricules',
          'La repolarisation des oreillettes',
          'La fermeture des artères'
        ],
        correctIndex: 1,
        explanation: 'Il précède immédiatement la systole ventriculaire.'
      },
      {
        question: 'Un cœur isolé de grenouille ou de mammifère placé dans un liquide physiologique oxygéné à bonne température :',
        options: [
          'S’arrête immédiatement',
          'Continue de battre spontanément grâce au tissu nodal',
          'Ne bat que si on le pique',
          'Bat à l’envers'
        ],
        correctIndex: 1,
        explanation: 'L’automatisme est intrinsèque (myogénique).'
      },
      {
        question: 'La période réfractaire très longue du myocarde empêche :',
        options: ['Toute contraction', 'La tétanisation du cœur', 'La circulation du sang', 'L’onde P'],
        correctIndex: 1,
        explanation: 'Le cœur ne peut jamais être tétanisé, assurant le remplissage diastolique.'
      }
    ],
    lexicon: [
      { term: 'Tissu nodal', definition: 'Tissu cardiaque spécialisé générant et conduisant spontanément les potentiels d’action rythmiques.' },
      { term: 'Électrocardiogramme', definition: 'Enregistrement de l’activité électrique globale du cœur à la surface du corps.' }
    ]
  },
  {
    id: 'tle-svt-13-pression-arterielle',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Activité cardiaque et régulation de la pression artérielle',
    subtitle: 'Nerfs X et sympathiques, barorécepteurs (Hering/Cyon) et système rénine-angiotensine',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Relier la pression artérielle au débit cardiaque et aux résistances vasculaires (PA = Qc × R)',
      'Expliquer la régulation nerveuse à court terme (barorécepteurs, nerfs de Hering/Cyon, nerf X cardiomodérateur, sympathique cardioaccélérateur)',
      'Décrire la régulation hormonale à moyen/long terme (rénine-angiotensine-aldostérone, ADH, adrénaline)'
    ],
    memo: [
      'Régulation nerveuse rapide : une hausse de PA étire les barorécepteurs (sinus carotidien, crosse aortique) → nerfs de Hering et Cyon → centre bulbaire → stimulation du nerf pneumogastrique X (parasympathique, acétylcholine, ralentit le cœur) et inhibition du sympathique (noradrénaline) → baisse de PA.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-13-1',
        title: '1. Régulation nerveuse (rapide) et hormonale (durable)',
        paragraphs: [
          'La pression artérielle (ex. 120/80 mmHg) doit rester dans des limites physiologiques pour irriguer les organes sans rompre les vaisseaux.'
        ],
        table: {
          headers: ['Voie / Mécanisme', 'Action sur le cœur et les vaisseaux', 'Effet sur la PA'],
          rows: [
            ['Nerf X (parasympathique, Ach)', 'Cardiomodérateur (baisse fréquence cardiaque)', 'Diminue la PA'],
            ['Nerfs sympathiques (noradrénaline)', 'Cardioaccélérateur + vasoconstriction artériolaire', 'Augmente la PA'],
            ['Système Rénine-Angiotensine-Aldostérone', 'Vasoconstriction (angiotensine II) + réabsorption Na⁺/eau (aldostérone)', 'Corrige une hypotension durable / hémorragie'],
            ['ADH (vasopressine)', 'Réabsorption d’eau au niveau des reins', 'Maintient volémie et PA']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-13-1',
        title: 'Exercice 1 : Section des deux nerfs vagues (X)',
        statement: 'Que se passe-t-il si l’on sectionne les deux nerfs X (pneumogastriques) chez un chien ?',
        solution: 'La fréquence cardiaque et la pression artérielle augmentent fortement : cela prouve que le nerf X exerce en permanence un frein cardiomodérateur.'
      },
      {
        id: 'ex-tle-svt-13-2',
        title: 'Exercice 2 : Clampage des carotides',
        statement: 'En pinçant les carotides en amont du sinus carotidien (baisse de pression locale), comment réagissent le cœur et la PA générale ?',
        solution: 'Les barorécepteurs carotidiens ne sont plus étirés → levée du frein parasympathique et activation du sympathique → tachycardie, vasoconstriction et hausse de la PA.'
      },
      {
        id: 'ex-tle-svt-13-3',
        title: 'Exercice 3 : Réaction à une hémorragie',
        statement: 'Quel système hormonal s’active lors d’une chute de volémie et de PA après une hémorragie ?',
        solution: 'Le système rénine-angiotensine-aldostérone (et l’ADH) pour restaurer vasoconstriction et volume sanguin.'
      }
    ],
    quiz: [
      {
        question: 'Le nerf pneumogastrique (nerf X / parasympathique) exerce sur le cœur une action :',
        options: ['Cardioaccélératrice', 'Cardiomodératrice (ralentit le cœur via l’acétylcholine)', 'Vasoconstrictrice directe', 'Nulle'],
        correctIndex: 1,
        explanation: 'Il freine le nœud sinusal en permanence.'
      },
      {
        question: 'Les barorécepteurs sensibles à l’étirement par la pression artérielle sont situés notamment dans :',
        options: [
          'Le sinus carotidien et la crosse aortique',
          'Le foie et la rate',
          'La rétine',
          'Les os longs'
        ],
        correctIndex: 0,
        explanation: 'Ils informent le bulbe rachidien via les nerfs de Hering et de Cyon.'
      },
      {
        question: 'Quelle hormone provoque une vasoconstriction puissante et stimule la sécrétion d’aldostérone en cas d’hypotension ?',
        options: ['L’insuline', 'L’angiotensine II', 'L’acétylcholine', 'L’amylase'],
        correctIndex: 1,
        explanation: 'Produite après libération de rénine par le rein.'
      },
      {
        question: 'L’excitation du bout périphérique d’un nerf sympathique cardiaque entraîne :',
        options: [
          'Un arrêt cardiaque immédiat',
          'Une accélération du rythme cardiaque et une hausse de la PA',
          'Une baisse de la PA',
          'Aucune modification'
        ],
        correctIndex: 1,
        explanation: 'La noradrénaline stimule le tissu nodal et le myocarde.'
      }
    ],
    lexicon: [
      { term: 'Barorécepteur', definition: 'Récepteur sensible à la pression (étirement) situé dans la paroi des grosses artères.' },
      { term: 'Vasoconstriction', definition: 'Diminution du calibre des artérioles augmentant la résistance périphérique et la PA.' }
    ]
  },
  {
    id: 'tle-svt-14-milieu-interieur',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Composition et rôles du milieu intérieur',
    subtitle: 'Sang, lymphe interstitielle, lymphe canalisée et échanges cellulaires',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Définir le milieu intérieur (Claude Bernard) et ses trois compartiments',
      'Comparer la composition du plasma sanguin et de la lymphe interstitielle',
      'Expliquer le rôle d’interface du milieu intérieur entre le milieu extérieur et les cellules'
    ],
    memo: [
      'Le milieu intérieur (Claude Bernard) baigne toutes nos cellules : il comprend le sang (plasma + éléments figurés), la lymphe interstitielle (au contact direct des cellules) et la lymphe canalisée. La lymphe a presque la composition du plasma mais est beaucoup plus pauvre en protéines.'
    ],
    sections: [
      {
        id: 'sec-tle-svt-14-1',
        title: '1. Compartiments et échanges',
        paragraphs: [
          'Les cellules ne sont pas en contact direct avec l’air ou les aliments : le milieu intérieur assure l’apport en O₂ et nutriments, l’évacuation des déchets (CO₂, urée) et la stabilité physico-chimique (pH ~ 7,4, température 37 °C, pression osmotique).'
        ],
        table: {
          headers: ['Compartiment', 'Composition clé', 'Rôle'],
          rows: [
            ['Sang (plasma + hématies, leucocytes, plaquettes)', 'Eau, ions, nutriments, protéines plasmatiques, gaz', 'Transport rapide à travers tout l’organisme'],
            ['Lymphe interstitielle', 'Filtrat du plasma (très pauvre en grosses protéines, sans hématies)', 'Baigne directement les cellules et assure les échanges'],
            ['Lymphe canalisée', 'Circule dans les vaisseaux lymphatiques + lymphocytes', 'Draine l’excès de liquide interstitiel et participe à l’immunité']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-14-1',
        title: 'Exercice 1 : Plasma vs Lymphe',
        statement: 'Quelle différence chimique majeure distingue le plasma sanguin de la lymphe interstitielle ?',
        solution: 'La concentration en protéines est beaucoup plus élevée dans le plasma que dans la lymphe interstitielle, car les grosses protéines traversent difficilement la paroi des capillaires.'
      },
      {
        id: 'ex-tle-svt-14-2',
        title: 'Exercice 2 : Pression osmotique',
        statement: 'Que risque une cellule si la pression osmotique du milieu intérieur baisse brutalement ?',
        solution: 'L’eau entre dans la cellule par osmose, provoquant un gonflement voire l’éclatement (hémolyse).'
      },
      {
        id: 'ex-tle-svt-14-3',
        title: 'Exercice 3 : Rôle des hématies',
        statement: 'Quel gaz est transporté principalement par l’hémoglobine des globules rouges ?',
        solution: 'Le dioxygène (O₂) sous forme d’oxyhémoglobine.'
      }
    ],
    quiz: [
      {
        question: 'Quel physiologiste du XIXe siècle a formulé le concept fondamental de « milieu intérieur » ?',
        options: ['Louis Pasteur', 'Claude Bernard', 'Charles Darwin', 'Gregor Mendel'],
        correctIndex: 1,
        explanation: '« La fixité du milieu intérieur est la condition de la vie libre. »'
      },
      {
        question: 'Quel liquide du milieu intérieur se trouve au contact direct de la majorité des cellules des organes ?',
        options: ['Le suc gastrique', 'La lymphe interstitielle', 'L’urine', 'La bile'],
        correctIndex: 1,
        explanation: 'Les nutriments et gaz diffusent à travers la lymphe interstitielle.'
      },
      {
        question: 'Le pH normal du sang humain est maintenu étroitement autour de :',
        options: ['2,0', '5,5', '7,35 - 7,45', '9,5'],
        correctIndex: 2,
        explanation: 'Maintenu par les systèmes tampons (bicarbonates) et l’excrétion pulmonaire/rénale.'
      },
      {
        question: 'Par rapport au plasma sanguin, la lymphe interstitielle est nettement plus pauvre en :',
        options: ['Eau', 'Grosses protéines plasmatiques et globules rouges', 'Sodium', 'Glucose'],
        correctIndex: 1,
        explanation: 'La paroi capillaire retient hématies et grosses protéines.'
      }
    ],
    lexicon: [
      { term: 'Milieu intérieur', definition: 'Ensemble des liquides extracellulaires (sang et lymphes) dans lesquels baignent les cellules.' },
      { term: 'Plasma', definition: 'Partie liquide du sang dépourvue de cellules.' }
    ]
  },
  {
    id: 'tle-svt-15-homeostasie',
    classId: 'terminale',
    subjectId: 'svt',
    series: 'S1, S2',
    title: 'Régulation de la constance du milieu intérieur : homéostasie',
    subtitle: 'Rôle du néphron rénal, régulation hydrominérale (ADH, aldostérone) et pH',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir l’homéostasie et le principe de rétrocontrôle négatif',
      'Expliquer les étapes de formation de l’urine dans le néphron (filtration, réabsorption, sécrétion)',
      'Décrire la régulation de la teneur en eau (ADH) et en Na⁺ (aldostérone)'
    ],
    memo: [
      'L’homéostasie maintient constantes les caractéristiques du milieu intérieur (température, pH, glycémie, volémie, osmolarité) grâce à des boucles de rétrocontrôle négatif. Le néphron rénal filtre le plasma, réabsorbe 100 % du glucose et ajuste eau (sous contrôle de l’ADH) et Na⁺ (aldostérone).'
    ],
    sections: [
      {
        id: 'sec-tle-svt-15-1',
        title: '1. Le néphron et la régulation hydro-minérale',
        paragraphs: [
          'Unité fonctionnelle du rein, le néphron réalise : 1) la filtration glomérulaire (formation de l’urine primitive sans protéines ni cellules) ; 2) la réabsorption tubulaire sélective (100 % du glucose jusqu’au seuil rénal de ~1,8 g/L, ~99 % de l’eau et ions utiles) ; 3) la sécrétion tubulaire (ions H⁺, K⁺, médicaments).'
        ],
        table: {
          headers: ['Hormone', 'Stimulus déclencheur', 'Action sur le néphron'],
          rows: [
            ['ADH (hormone antidiurétique)', 'Hausse de l’osmolarité (soif) ou baisse de volémie', 'Augmente la perméabilité à l’eau du tube collecteur → urine concentrée et peu abondante'],
            ['Aldostérone (corticosurrénale)', 'Baisse de Na⁺ ou de PA (via angiotensine II)', 'Stimule la réabsorption de Na⁺ (et d’eau) et l’excrétion de K⁺']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-svt-15-1',
        title: 'Exercice 1 : Rôle de l’ADH après un repas salé',
        statement: 'Après avoir mangé très salé, comment évoluent l’osmolarité sanguine, la sécrétion d’ADH et le volume d’urine ?',
        solution: 'L’osmolarité sanguine augmente → stimulation des osmorécepteurs hypothalamiques → sécrétion accrue d’ADH → réabsorption d’eau accrue dans les reins → urine peu abondante et très concentrée.'
      },
      {
        id: 'ex-tle-svt-15-2',
        title: 'Exercice 2 : Glucose dans l’urine',
        statement: 'Pourquoi l’urine d’une personne saine ne contient-elle pas de glucose alors que l’urine primitive glomérulaire en contient 1 g/L ?',
        solution: 'Parce que la totalité du glucose filtré est activement réabsorbée dans le tube contourné proximal (tant que la glycémie reste sous ~1,8 g/L).'
      },
      {
        id: 'ex-tle-svt-15-3',
        title: 'Exercice 3 : Boucle de rétrocontrôle',
        statement: 'Pourquoi dit-on que la régulation homéostatique fonctionne par rétrocontrôle négatif ?',
        solution: 'Parce que toute déviation d’un paramètre (trop haut ou trop bas) déclenche une réponse qui corrige l’écart en sens inverse pour revenir à la valeur de consigne.'
      }
    ],
    quiz: [
      {
        question: 'L’unité structurale et fonctionnelle du rein qui élabore l’urine est :',
        options: ['Le sarcomère', 'Le néphron', 'L’alvéole', 'La villosité'],
        correctIndex: 1,
        explanation: 'Chaque rein humain compte environ un million de néphrons.'
      },
      {
        question: 'Lors d’une déshydratation, l’hypophyse postérieure libère davantage d’ADH, ce qui provoque :',
        options: [
          'Une urine très abondante et claire',
          'Une forte réabsorption d’eau par le rein et une urine concentrée et réduite',
          'Une fuite de glucose dans l’urine',
          'L’arrêt de la filtration glomérulaire'
        ],
        correctIndex: 1,
        explanation: 'ADH = Hormone Anti-Diurétique (économise l’eau).'
      },
      {
        question: 'Normalement, les protéines plasmatiques ne se retrouvent pas dans l’urine primitive car :',
        options: [
          'Elles sont trop volumineuses pour traverser le filtre glomérulaire',
          'Elles sont détruites par le cœur',
          'Elles n’existent pas dans le sang',
          'Elles s’évaporent'
        ],
        correctIndex: 0,
        explanation: 'La présence d’albumine dans les urines signale une lésion glomérulaire.'
      },
      {
        question: 'L’aldostérone agit sur le néphron pour favoriser :',
        options: ['L’élimination du glucose', 'La réabsorption de Na⁺', 'La sécrétion de HCl', 'La production de bile'],
        correctIndex: 1,
        explanation: 'Elle maintient la natrémie et la volémie.'
      }
    ],
    lexicon: [
      { term: 'Homéostasie', definition: 'Maintien dynamique de la constance des paramètres du milieu intérieur malgré les variations externes.' },
      { term: 'Néphron', definition: 'Tube urinifère microscopique du rein assurant filtration, réabsorption et sécrétion.' }
    ]
  }
];
