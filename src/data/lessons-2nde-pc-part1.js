export const LESSONS_2NDE_PC_PART1 = [
  {
    id: '2nde-pc-01-electrisation',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'P1. Phénomènes d’électrisation',
    subtitle: 'Électrisation par frottement, contact et influence ; deux espèces de charges, Q = n·e, conducteurs et isolants.',
    duration: '3 h',
    difficulty: 'Facile',
    objectives: [
      'Expliquer les trois modes d’électrisation (frottement, contact, influence) par transfert d’électrons',
      'Appliquer la quantification de la charge électrique Q = ±n·e (e = 1,6×10^-19 C)',
      'Distinguer conducteurs (électrons libres) et isolants'
    ],
    memo: [
      'Charge élémentaire : e = 1,6×10^-19 C. Un corps chargé négativement a un excès d’électrons (Q = −n·e) ; positivement, un défaut d’électrons (Q = +n·e).',
      'Deux charges de même signe se repoussent ; deux charges de signes contraires s’attirent.',
      'Conducteurs (métaux, eau salée, corps humain) : charges mobiles ; Isolants (verre, plastique, air sec) : charges localisées.'
    ],
    sections: [
      {
        title: '1. Modes d’électrisation et interprétation électronique',
        body: [
          'Un corps électriquement neutre contient autant de protons (+) dans ses noyaux que d’électrons (−). Lorsqu’on frotte une règle en PVC avec de la laine, des électrons passent de la laine vers le PVC : le PVC devient négatif, la laine positive. On distingue l’électrisation par frottement, par contact (partage de charges) et par influence (déplacement de charges à distance sans contact).'
        ],
        table: {
          headers: ['Grandeur / Notion', 'Valeur / Formule', 'Remarque'],
          rows: [
            ['Charge élémentaire e', '1,6 × 10^(−19) C', 'Charge d’un proton (+e) et d’un électron (−e)'],
            ['Charge totale Q', 'Q = ±n · e', 'n = nombre d’électrons gagnés ou perdus'],
            ['Loi d’interaction', 'Même signe : répulsion ; Opposés : attraction', 'Force électrique à distance']
          ]
        }
      },
      {
        title: '2. Conducteurs et isolants',
        body: [
          'Dans un conducteur métallique, certains électrons sont libres de se déplacer dans tout le matériau. Dans un isolant (verre, ébonite, plastique), les électrons restent liés aux atomes et la charge demeure localisée à l’endroit frotté.'
        ],
        callout: {
          type: 'info',
          title: 'Seuls les électrons se déplacent dans les solides',
          text: 'Les noyaux (protons) restent fixes dans les solides : un corps devient positif non pas en gagnant des protons, mais en PERDANT des électrons !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-01-1',
        title: 'Exercice 1 : Calculer un nombre d’électrons',
        prompt: 'Une baguette porte une charge Q = −4,8 × 10^(−10) C. A-t-elle gagné ou perdu des électrons, et combien ?',
        solution: 'Q < 0 donc elle a gagné des électrons. n = |Q| / e = (4,8 × 10^(−10)) / (1,6 × 10^(−19)) = 3 × 10^9 électrons.'
      },
      {
        id: 'ex-2nde-pc-01-2',
        title: 'Exercice 2 : Interaction entre pendules',
        prompt: 'Deux boules A et B s’attirent ; B et C se repoussent. Si C est négative, quel est le signe de A et B ?',
        solution: 'B et C se repoussent donc B est négative. A et B s’attirent donc A est positive (ou neutre par influence).'
      },
      {
        id: 'ex-2nde-pc-01-3',
        title: 'Exercice 3 : Conducteur tenu à la main',
        prompt: 'Pourquoi une tige métallique tenue directement à la main ne reste-t-elle pas électrisée ?',
        solution: 'Parce que le métal et le corps humain sont conducteurs : les charges s’écoulent aussitôt vers la Terre (mise à la terre).'
      }
    ],
    quiz: [
      {
        question: 'Quelle est la valeur de la charge électrique élémentaire e ?',
        options: ['1,6 × 10^(−19) C', '9,81 C', '6,02 × 10^23 C', '3 × 10^8 C'],
        correctIndex: 0,
        explanation: 'e = 1,6 × 10^(−19) coulomb.'
      },
      {
        question: 'Lorsqu’un bâton de verre devient chargé positivement par frottement, il a :',
        options: ['Gagné des protons', 'Perdu des électrons', 'Gagné des électrons', 'Perdu des neutrons'],
        correctIndex: 1,
        explanation: 'Un déficit d’électrons rend le corps globalement positif.'
      },
      {
        question: 'Que font deux charges électriques de même signe ?',
        options: ['Elles s’attirent', 'Elles se repoussent', 'Elles s’annulent', 'Rien'],
        correctIndex: 1,
        explanation: 'Deux charges de même signe (+/+ ou −/−) se repoussent.'
      },
      {
        question: 'Lequel de ces matériaux est un bon conducteur ?',
        options: ['Le verre sec', 'Le cuivre', 'Le plastique PVC', 'L’air sec'],
        correctIndex: 1,
        explanation: 'Les métaux comme le cuivre possèdent des électrons libres.'
      }
    ],
    lexicon: [
      { term: 'Coulomb (C)', definition: 'Unité légale de charge électrique.' },
      { term: 'Électron libre', definition: 'Électron mobile assurant la conduction électrique dans un métal.' },
      { term: 'Électrisation par influence', definition: 'Répartition dissymétrique des charges d’un corps neutre à l’approche d’un corps chargé.' },
      { term: 'Isolant', definition: 'Matériau dépourvu de porteurs de charges mobiles.' }
    ]
  },
  {
    id: '2nde-pc-02-generalites-courant',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'P2. Généralités sur le courant électrique',
    subtitle: 'Circuit électrique, symboles normalisés, montages en série/dérivation, effets et sens du courant.',
    duration: '3 h',
    difficulty: 'Facile',
    objectives: [
      'Schématiser un circuit avec les symboles normalisés (générateur, lampe, interrupteur, résistor, diode)',
      'Distinguer montage en série (boucle unique) et montage en dérivation (nœuds et branches)',
      'Relier le sens conventionnel du courant (+ vers −) au sens réel des porteurs (électrons dans les métaux, ions dans les électrolytes)'
    ],
    memo: [
      'Sens conventionnel du courant : de la borne + vers la borne − à l’extérieur du générateur.',
      'Sens réel des électrons dans les métaux : de la borne − vers la borne + (sens opposé au courant !).',
      'Dans un électrolyte (solution ionique), les cations (+) vont dans le sens du courant et les anions (−) en sens inverse.'
    ],
    sections: [
      {
        title: '1. Circuit électrique et effets du courant',
        body: [
          'Un circuit électrique fermé comporte au moins un générateur (pile, batterie, panneau solaire) et des récepteurs (lampe, moteur, résistor) reliés par des fils conducteurs. Le passage du courant se manifeste par quatre effets : thermique (effet Joule), lumineux, magnétique (déviation d’une aiguille aimantée) et chimique (électrolyse).'
        ],
        table: {
          headers: ['Milieu conducteur', 'Porteurs de charge', 'Sens de déplacement'],
          rows: [
            ['Métaux (fils de cuivre)', 'Électrons libres (−)', 'De − vers + (opposé au sens conventionnel)'],
            ['Solutions électrolytiques', 'Cations (+) et Anions (−)', 'Cations : + vers − ; Anions : − vers +']
          ]
        }
      },
      {
        title: '2. Nature et sens du courant',
        body: [
          'Par convention historique (Ampère), le courant continu circule à l’extérieur du générateur de la borne positive (+) vers la borne négative (−). En réalité, dans les fils métalliques, ce sont les électrons négatifs qui se déplacent de la borne − vers la borne +.'
        ],
        callout: {
          type: 'warning',
          title: 'Danger des installations domestiques',
          text: 'Ne jamais toucher un fil dénudé ni utiliser un appareil électrique les mains mouillées (l’eau du robinet est conductrice). Les disjoncteurs et prises de terre protègent contre les courts-circuits et électrocutions.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-02-1',
        title: 'Exercice 1 : Sens du courant et des électrons',
        prompt: 'Dans un circuit fermé, une pile alimente une lampe. Indiquez le sens du courant I et celui des électrons.',
        solution: 'À l’extérieur de la pile, le courant I va de la borne + vers la borne − ; les électrons circulent de la borne − vers la borne +.'
      },
      {
        id: 'ex-2nde-pc-02-2',
        title: 'Exercice 2 : Série vs Dérivation',
        prompt: 'Pourquoi les lampes d’une maison sont-elles branchées en dérivation et non en série ?',
        solution: 'En dérivation, chaque lampe fonctionne indépendamment sous la même tension (220 V) et si l’une grille, les autres continuent de briller.'
      },
      {
        id: 'ex-2nde-pc-02-3',
        title: 'Exercice 3 : Porteurs dans une solution',
        prompt: 'Quels sont les porteurs de charge dans une solution aqueuse de chlorure de sodium (Na+, Cl−) ?',
        solution: 'Les ions Na+ (cations) et Cl− (anions) : c’est un conducteur ionique (électrolyte).'
      }
    ],
    quiz: [
      {
        question: 'Dans quel sens circulent les électrons dans un fil métallique relié à une pile ?',
        options: ['De la borne + vers la borne −', 'De la borne − vers la borne +', 'Dans les deux sens simultanément', 'Ils restent immobiles'],
        correctIndex: 1,
        explanation: 'Les électrons (négatifs) sont repoussés par la borne − et attirés par la borne +.'
      },
      {
        question: 'Quel est le sens conventionnel du courant électrique à l’extérieur du générateur ?',
        options: ['De + vers −', 'De − vers +', 'Aléatoire', 'Vers la terre uniquement'],
        correctIndex: 0,
        explanation: 'Par convention, I sort par la borne + et rentre par la borne −.'
      },
      {
        question: 'Quels porteurs assurent le passage du courant dans une solution aqueuse salée ?',
        options: ['Les électrons libres', 'Les ions (cations et anions)', 'Les protons libres', 'Les neutrons'],
        correctIndex: 1,
        explanation: 'Dans un électrolyte, le courant est dû au double déplacement des ions.'
      },
      {
        question: 'Quel effet du courant fait chauffer la résistance d’un fer à repasser ?',
        options: ['L’effet magnétique', 'L’effet thermique (Joule)', 'L’effet chimique', 'L’effet photoélectrique'],
        correctIndex: 1,
        explanation: 'L’effet Joule dégage de la chaleur lors du passage du courant dans un conducteur.'
      }
    ],
    lexicon: [
      { term: 'Sens conventionnel', definition: 'Sens du courant défini de la borne + vers la borne − hors du générateur.' },
      { term: 'Électrolyte', definition: 'Solution ou liquide conducteur grâce à la présence d’ions mobiles.' },
      { term: 'Court-circuit', definition: 'Mise en contact direct des deux bornes d’un dipôle ou d’un générateur, provoquant une surintensité dangereuse.' },
      { term: 'Nœud', definition: 'Point de jonction d’au moins trois fils conducteurs dans un circuit.' }
    ]
  },
  {
    id: '2nde-pc-03-intensite-courant',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'P3. Intensité du courant électrique',
    subtitle: 'Débit de charges I = Q/t, ampèremètre, calibre et incertitude, loi d’unicité et loi des nœuds.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Relier l’intensité au débit de charge électrique I = Q / Δt = n·e / Δt (en ampères A)',
      'Brancher un ampèremètre en SÉRIE, choisir le bon calibre et calculer I = (C × L) / E',
      'Appliquer la loi d’unicité en série et la loi des nœuds en dérivation'
    ],
    memo: [
      'I = Q / Δt (Q en C, Δt en s, I en A). 1 A = 1 C/s.',
      'Ampèremètre : toujours en SÉRIE (borne + / mA / 10A vers le + du générateur). Lecture analogique : I = (Calibre × Lecture) / Échelle.',
      'Loi des nœuds : Σ I_entrants = Σ I_sortants.'
    ],
    sections: [
      {
        title: '1. Débit de charges et mesure à l’ampèremètre',
        body: [
          'L’intensité I mesure la quantité d’électricité Q qui traverse une section du conducteur par seconde : I = Q / Δt. Son unité est l’ampère (A).',
          'L’ampèremètre se branche toujours en SÉRIE dans la branche étudiée. Sur un appareil à aiguille de calibre C et d’échelle totale E, si l’aiguille indique L divisions : I = (C × L) / E, avec une incertitude liée à la classe de précision : ΔI = (classe × C) / 100.'
        ],
        table: {
          headers: ['Montage', 'Loi de l’intensité', 'Formule'],
          rows: [
            ['Circuit en série', 'Unicité de l’intensité', 'I1 = I2 = I3'],
            ['Circuit en dérivation', 'Loi des nœuds (conservation de la charge)', 'I_principale = I1 + I2']
          ]
        }
      },
      {
        title: '2. Lois de l’intensité dans les circuits',
        body: [
          'En série, le courant n’a qu’un seul chemin : l’intensité est identique en tout point. En dérivation, à chaque nœud, la somme des intensités des courants qui arrivent au nœud est égale à la somme des intensités des courants qui en repartent.'
        ],
        callout: {
          type: 'tip',
          title: 'Choix du calibre',
          text: 'Commencez toujours par le plus grand calibre (ex. 10 A), puis diminuez jusqu’au calibre immédiatement supérieur à la valeur lue pour obtenir la meilleure précision sans griller le fusible.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-03-1',
        title: 'Exercice 1 : Débit d’électrons',
        prompt: 'Un fil est parcouru par I = 0,8 A pendant Δt = 10 s. Calculez Q puis le nombre n d’électrons passés.',
        solution: 'Q = I·Δt = 0,8 × 10 = 8 C. n = Q / e = 8 / (1,6 × 10^(−19)) = 5 × 10^19 électrons.'
      },
      {
        id: 'ex-2nde-pc-03-2',
        title: 'Exercice 2 : Lecture d’ampèremètre',
        prompt: 'Calibre C = 300 mA, échelle E = 150 divisions, lecture L = 90 divisions, classe 2. Calculez I et ΔI.',
        solution: 'I = (300 × 90) / 150 = 180 mA. ΔI = (2 × 300) / 100 = 6 mA. Donc I = (180 ± 6) mA.'
      },
      {
        id: 'ex-2nde-pc-03-3',
        title: 'Exercice 3 : Loi des nœuds',
        prompt: 'À un nœud arrivent I1 = 1,2 A et I2 = 0,8 A ; en repartent I3 = 0,5 A et I4. Calculez I4.',
        solution: 'I1 + I2 = I3 + I4 => 1,2 + 0,8 = 0,5 + I4 => I4 = 1,5 A.'
      }
    ],
    quiz: [
      {
        question: 'Comment branche-t-on toujours un ampèremètre dans un circuit ?',
        options: ['En dérivation', 'En série', 'Hors du circuit', 'En court-circuit sur la pile'],
        correctIndex: 1,
        explanation: 'Le courant à mesurer doit traverser l’ampèremètre : branchement en série.'
      },
      {
        question: 'Quelle quantité d’électricité transporte un courant de 2 A pendant 5 secondes ?',
        options: ['0,4 C', '2,5 C', '10 C', '7 C'],
        correctIndex: 2,
        explanation: 'Q = I × Δt = 2 × 5 = 10 C.'
      },
      {
        question: 'Dans un circuit en dérivation, si I_principale = 3 A et la branche 1 reçoit 1,2 A, combien reçoit la branche 2 ?',
        options: ['3 A', '1,8 A', '4,2 A', '1,2 A'],
        correctIndex: 1,
        explanation: 'Loi des nœuds : I2 = 3 − 1,2 = 1,8 A.'
      },
      {
        question: 'Avec un calibre de 5 A et une échelle de 100 divisions, que vaut I si l’aiguille est sur 40 ?',
        options: ['2 A', '0,5 A', '4 A', '20 A'],
        correctIndex: 0,
        explanation: 'I = (5 × 40) / 100 = 2 A.'
      }
    ],
    lexicon: [
      { term: 'Ampère (A)', definition: 'Unité SI d’intensité électrique (1 A = 1 C/s).' },
      { term: 'Loi des nœuds', definition: 'En tout nœud, la somme des intensités entrantes égale celle des intensités sortantes.' },
      { term: 'Calibre', definition: 'Intensité maximale mesurable sur une position donnée de l’appareil.' },
      { term: 'Incertitude absolue', definition: 'Marge d’erreur ΔI = (classe × calibre) / 100.' }
    ]
  },
  {
    id: '2nde-pc-04-tension-electrique',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'P4. Tension électrique',
    subtitle: 'Mesure au voltmètre en dérivation, loi des mailles, unicité en dérivation et tensions variables à l’oscilloscope.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Brancher un voltmètre en DÉRIVATION et respecter le signe algébrique U_AB = V_A − V_B',
      'Appliquer la loi d’additivité (loi des mailles) en série et la loi d’unicité en dérivation',
      'Mesurer la tension maximale U_max, la période T et la fréquence f = 1/T d’une tension sinusoïdale à l’oscilloscope'
    ],
    memo: [
      'Voltmètre : toujours en DÉRIVATION (parallèle). U_AB = −U_BA.',
      'En série : loi d’additivité U_G = U_1 + U_2 (loi des mailles : Σ U = 0). En dérivation : U_G = U_1 = U_2.',
      'Oscilloscope : U_max = S_v · Y_max ; T = S_h · X ; f = 1 / T ; U_eff = U_max / sqrt(2).'
    ],
    sections: [
      {
        title: '1. Tension, voltmètre et lois des tensions',
        body: [
          'La tension électrique U_AB = V_A − V_B représente la différence de potentiel entre deux points A et B, mesurée en volts (V) par un voltmètre branché en DÉRIVATION. La masse (0 V) sert de référence.',
          'Dans une boucle fermée (loi des mailles), la somme algébrique des tensions est nulle : pour des récepteurs en série alimentés par un générateur, U_G = U_1 + U_2. Pour des dipôles en dérivation entre les mêmes nœuds, ils sont soumis à la même tension.'
        ],
        table: {
          headers: ['Grandeur oscilloscope', 'Formule', 'Unité'],
          rows: [
            ['Tension maximale U_max', 'S_v (V/div) × nombre de divisions verticales', 'Volt (V)'],
            ['Tension efficace U_eff (sinusoïdale)', 'U_max / sqrt(2) ≈ U_max / 1,414', 'Volt (V)'],
            ['Période T', 'S_h (s/div ou ms/div) × divisions horizontales', 'Seconde (s)'],
            ['Fréquence f', 'f = 1 / T', 'Hertz (Hz)']
          ]
        }
      },
      {
        title: '2. Tensions continues et tensions variables (oscilloscope)',
        body: [
          'Une pile délivre une tension continue constante (ligne horizontale à l’oscilloscope). Le secteur domestique (220 V / 50 Hz au Sénégal) délivre une tension alternative sinusoïdale : sa valeur efficace est 220 V (soit U_max ≈ 311 V) et sa période T = 1/50 = 0,02 s = 20 ms.'
        ],
        callout: {
          type: 'warning',
          title: 'Attention aux unités à l’oscilloscope',
          text: 'Pour calculer f = 1 / T en Hz, convertissez toujours la période T en SECONDES (1 ms = 10^(−3) s) !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-04-1',
        title: 'Exercice 1 : Loi des mailles',
        prompt: 'Une pile de 9 V alimente en série une lampe L1 (U1 = 3,5 V) et une lampe L2. Que vaut U2 ?',
        solution: 'U_pile = U1 + U2 => U2 = 9 − 3,5 = 5,5 V.'
      },
      {
        id: 'ex-2nde-pc-04-2',
        title: 'Exercice 2 : Lecture d’oscillogramme',
        prompt: 'Sur un oscilloscope : S_v = 5 V/div, S_h = 2 ms/div. Une sinusoïde a une amplitude crête de 3 div et une période de 5 div. Calculez U_max, U_eff, T et f.',
        solution: 'U_max = 5 × 3 = 15 V. U_eff = 15 / sqrt(2) ≈ 10,6 V. T = 2 × 5 = 10 ms = 0,01 s. f = 1 / 0,01 = 100 Hz.'
      },
      {
        id: 'ex-2nde-pc-04-3',
        title: 'Exercice 3 : Tension algébrique',
        prompt: 'Si U_AB = +6 V et U_BC = −2 V, que vaut U_AC ?',
        solution: 'Relation de Chasles : U_AC = U_AB + U_BC = 6 + (−2) = +4 V.'
      }
    ],
    quiz: [
      {
        question: 'Comment branche-t-on un voltmètre aux bornes d’une lampe ?',
        options: ['En série', 'En dérivation (parallèle)', 'À la place de la pile', 'Sans fil de masse'],
        correctIndex: 1,
        explanation: 'Le voltmètre mesure la différence de potentiel entre deux points : branchement en dérivation.'
      },
      {
        question: 'Quelle est la période d’une tension alternative de fréquence f = 50 Hz ?',
        options: ['50 s', '0,02 s (20 ms)', '0,2 s', '5 s'],
        correctIndex: 1,
        explanation: 'T = 1 / f = 1 / 50 = 0,02 s = 20 ms.'
      },
      {
        question: 'Dans un circuit en dérivation, deux lampes L1 et L2 ont :',
        options: ['La même tension à leurs bornes', 'Toujours la même intensité', 'Une tension nulle', 'Des tensions qui s’additionnent'],
        correctIndex: 0,
        explanation: 'Deux dipôles en dérivation ont les mêmes bornes donc la même tension.'
      },
      {
        question: 'Si U_max = 14,14 V pour une tension sinusoïdale, que vaut U_eff ?',
        options: ['20 V', '10 V', '7 V', '28 V'],
        correctIndex: 1,
        explanation: 'U_eff = U_max / sqrt(2) ≈ 14,14 / 1,414 = 10 V.'
      }
    ],
    lexicon: [
      { term: 'Voltmètre', definition: 'Appareil mesurant la tension électrique, toujours branché en dérivation.' },
      { term: 'Loi des mailles', definition: 'La somme algébrique des tensions le long d’une boucle fermée est nulle.' },
      { term: 'Période (T)', definition: 'Plus petite durée au bout de laquelle un phénomène périodique se reproduit identique à lui-même.' },
      { term: 'Fréquence (f)', definition: 'Nombre de périodes par seconde (f = 1/T en hertz).' }
    ]
  },
  {
    id: '2nde-pc-05-dipoles-passifs',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'P5. Dipôles passifs',
    subtitle: 'Caractéristique U = f(I) d’un résistor et des diodes, loi d’Ohm, association en série et en parallèle.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Tracer et exploiter la caractéristique d’un conducteur ohmique (loi d’Ohm U = R·I) et d’une diode',
      'Calculer la résistance équivalente d’une association en série et en dérivation',
      'Comprendre le principe du pont diviseur de tension'
    ],
    memo: [
      'Dipôle passif : sa caractéristique passe par l’origine (0 ; 0). Résistor (linéaire) : U = R·I (R en Ω).',
      'Série : R_eq = R1 + R2. Dérivation : 1/R_eq = 1/R1 + 1/R2 (soit R_eq = (R1·R2)/(R1 + R2)).',
      'Diode idéale/à seuil : ne laisse passer le courant que dans un sens (au-delà de sa tension seuil ~0,6 V).'
    ],
    sections: [
      {
        title: '1. Caractéristiques et loi d’Ohm',
        body: [
          'Un dipôle passif ne fournit pas d’énergie électrique : sa courbe U = f(I) passe par O(0 ; 0). Pour un conducteur ohmique (résistor), la caractéristique est une droite passant par l’origine : U = R·I (loi d’Ohm), où R est la résistance en ohms (Ω). La conductance vaut G = 1/R (en siemens S).',
          'Une diode est un dipôle non linéaire et polarisé : bloquée en sens inverse (I = 0), elle devient passante dans le sens direct dès que U ≥ U_seuil (~0,6–0,7 V pour le silicium ; ~1,8–3 V pour une DEL).'
        ],
        table: {
          headers: ['Association', 'Résistance équivalente', 'Propriété utile'],
          rows: [
            ['Série', 'R_eq = R1 + R2', 'R_eq > plus grande résistance ; diviseur de tension U1 = U·R1/(R1+R2)'],
            ['Dérivation (parallèle)', '1/R_eq = 1/R1 + 1/R2', 'R_eq < plus petite résistance ; augmente le courant total']
          ]
        }
      },
      {
        title: '2. Association de résistors et diviseur de tension',
        body: [
          'En série, les résistances s’ajoutent : R_eq = R1 + R2. La tension totale U se partage proportionnellement aux résistances : U1 = U × R1 / (R1 + R2). En dérivation, les conductances s’ajoutent : 1/R_eq = 1/R1 + 1/R2.'
        ],
        callout: {
          type: 'tip',
          title: 'Vérification rapide en parallèle',
          text: 'Pour deux résistances identiques R en parallèle, R_eq = R / 2 ! Et dans tous les cas en parallèle, R_eq est toujours inférieure à la plus petite des résistances.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-05-1',
        title: 'Exercice 1 : Loi d’Ohm',
        prompt: 'Un résistor de 470 Ω est traversé par I = 20 mA. Quelle tension U existe à ses bornes ?',
        solution: 'I = 0,02 A. U = R·I = 470 × 0,02 = 9,4 V.'
      },
      {
        id: 'ex-2nde-pc-05-2',
        title: 'Exercice 2 : Associations série et parallèle',
        prompt: 'On associe R1 = 60 Ω et R2 = 40 Ω. Calculez R_eq en série puis en dérivation.',
        solution: 'En série : R_eq = 60 + 40 = 100 Ω. En dérivation : R_eq = (60 × 40)/(60 + 40) = 2 400 / 100 = 24 Ω.'
      },
      {
        id: 'ex-2nde-pc-05-3',
        title: 'Exercice 3 : Diviseur de tension',
        prompt: 'R1 = 100 Ω et R2 = 200 Ω sont en série sous U = 12 V. Calculez U1 et U2.',
        solution: 'U1 = 12 × 100 / 300 = 4 V ; U2 = 12 × 200 / 300 = 8 V.'
      }
    ],
    quiz: [
      {
        question: 'Quelle est l’expression de la loi d’Ohm pour un conducteur ohmique ?',
        options: ['U = R / I', 'U = R · I', 'I = R · U', 'R = U · I'],
        correctIndex: 1,
        explanation: 'U = R · I (en V, Ω et A).'
      },
      {
        question: 'Deux résistors de 100 Ω chacun sont branchés en dérivation. Que vaut R_eq ?',
        options: ['200 Ω', '50 Ω', '100 Ω', '25 Ω'],
        correctIndex: 1,
        explanation: '1/R_eq = 1/100 + 1/100 = 2/100 => R_eq = 50 Ω.'
      },
      {
        question: 'À quoi reconnaît-on graphiquement un conducteur ohmique idéal ?',
        options: ['Une courbe parabolique', 'Une droite passant par l’origine O(0 ; 0)', 'Une droite horizontale', 'Une courbe en escalier'],
        correctIndex: 1,
        explanation: 'La caractéristique U = f(I) est linéaire (proportionnalité).'
      },
      {
        question: 'Quel dipôle passif ne laisse passer le courant que dans un seul sens ?',
        options: ['Le résistor', 'La diode', 'Le fil de cuivre', 'L’ampèremètre'],
        correctIndex: 1,
        explanation: 'La diode est un dipôle polarisé unidirectionnel.'
      }
    ],
    lexicon: [
      { term: 'Dipôle passif', definition: 'Dipôle dont la caractéristique passe par (0 ; 0) : tension nulle si courant nul.' },
      { term: 'Ohm (Ω)', definition: 'Unité SI de résistance électrique.' },
      { term: 'Diode', definition: 'Dipôle semi-conducteur ne conduisant le courant que dans le sens passant.' },
      { term: 'Diviseur de tension', definition: 'Montage de résistors en série permettant de prélever une fraction de la tension totale.' }
    ]
  },
  {
    id: '2nde-pc-06-dipoles-actifs',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'S',
    title: 'P6. Dipôles actifs (Série S)',
    subtitle: 'Force électromotrice E, résistance interne r (U = E − r·I), point de fonctionnement et loi de Pouillet.',
    duration: '4 h',
    difficulty: 'Avancé',
    objectives: [
      'Déterminer E et r d’un générateur linéaire à partir de sa caractéristique U = E − r·I',
      'Associer des générateurs en série et en parallèle identique',
      'Calculer l’intensité dans un circuit série par la loi de Pouillet'
    ],
    memo: [
      'Générateur réel : U_PN = E − r·I (E = f.é.m. à vide quand I = 0 ; r = résistance interne en Ω).',
      'Récepteur actif (moteur, électrolyseur) : U_AB = E\' + r\'·I (E\' = f.c.é.m.).',
      'Loi de Pouillet (boucle série) : I = (Σ E − Σ E\') / (Σ R + Σ r + Σ r\').'
    ],
    sections: [
      {
        title: '1. Caractéristique d’un générateur et d’un récepteur actif',
        body: [
          'Un générateur réel (pile, batterie) possède une force électromotrice E (tension à vide lorsque I = 0) et une résistance interne r. En fonctionnement, la tension à ses bornes diminue avec le courant : U = E − r·I (droite décroissante d’ordonnée à l’origine E et de pente −r). Le courant de court-circuit vaut I_cc = E / r.',
          'Un récepteur actif (moteur, cuve d’électrolyse) convertit une partie de l’énergie en travail mécanique ou chimique : sa caractéristique suit U = E\' + r\'·I (E\' force contre-électromotrice).'
        ],
        table: {
          headers: ['Dipôle / Loi', 'Relation', 'Grandeurs'],
          rows: [
            ['Générateur linéaire', 'U = E − r·I', 'E (f.é.m. en V), r (résistance interne en Ω)'],
            ['Récepteur actif', 'U = E\' + r\'·I', 'E\' (f.c.é.m. en V), r\' (Ω)'],
            ['Loi de Pouillet', 'I = (E − E\') / (R_ext + r + r\')', 'Intensité dans une maille série unique']
          ]
        }
      },
      {
        title: '2. Point de fonctionnement et loi de Pouillet',
        body: [
          'En associant un générateur (E, r) à une résistance R (ou un moteur E\', r\'), le point de fonctionnement (I_F, U_F) est l’intersection des deux caractéristiques. Algébriquement, E − r·I = R·I donne la loi de Pouillet : I = E / (R + r) (ou I = (E − E\') / (R + r + r\')).'
        ],
        callout: {
          type: 'info',
          title: 'Générateurs en série',
          text: 'Pour n piles identiques (E, r) en série concordante : E_eq = n·E et r_eq = n·r.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-06-1',
        title: 'Exercice 1 : Caractéristique d’une pile',
        prompt: 'Une pile a une tension à vide E = 4,5 V. Quand elle débite I = 0,5 A, sa tension chute à U = 4,0 V. Calculez r et I_cc.',
        solution: 'U = E − r·I => 4,0 = 4,5 − 0,5·r => 0,5·r = 0,5 => r = 1 Ω. I_cc = E / r = 4,5 / 1 = 4,5 A.'
      },
      {
        id: 'ex-2nde-pc-06-2',
        title: 'Exercice 2 : Loi de Pouillet',
        prompt: 'La pile précédente (E = 4,5 V, r = 1 Ω) alimente un moteur (E\' = 1,5 V, r\' = 2 Ω) en série avec R = 3 Ω. Calculez I.',
        solution: 'I = (E − E\') / (R + r + r\') = (4,5 − 1,5) / (3 + 1 + 2) = 3 / 6 = 0,5 A.'
      },
      {
        id: 'ex-2nde-pc-06-3',
        title: 'Exercice 3 : Piles en série',
        prompt: 'On branche 3 piles identiques (1,5 V ; 0,4 Ω) en série. Donnez E_eq et r_eq.',
        solution: 'E_eq = 3 × 1,5 = 4,5 V ; r_eq = 3 × 0,4 = 1,2 Ω.'
      }
    ],
    quiz: [
      {
        question: 'Que vaut la tension U aux bornes d’un générateur (E, r) lorsqu’il ne débite aucun courant (I = 0) ?',
        options: ['0 V', 'E (la force électromotrice)', 'r', 'E / 2'],
        correctIndex: 1,
        explanation: 'U = E − r·0 = E : la f.é.m. est la tension à vide.'
      },
      {
        question: 'Quelle est la formule de la loi de Pouillet pour un générateur (E, r) alimentant un résistor R ?',
        options: ['I = E · (R + r)', 'I = E / (R + r)', 'I = R / (E + r)', 'I = (E − r) / R'],
        correctIndex: 1,
        explanation: 'E − r·I = R·I => I = E / (R + r).'
      },
      {
        question: 'Comment appelle-t-on l’intersection des caractéristiques du générateur et du récepteur ?',
        options: ['Le court-circuit', 'Le point de fonctionnement', 'L’origine', 'La f.c.é.m.'],
        correctIndex: 1,
        explanation: 'Le point de fonctionnement donne le couple (I_F, U_F) réel du circuit.'
      },
      {
        question: 'Si E = 12 V et r = 2 Ω, quel est le courant théorique de court-circuit I_cc ?',
        options: ['24 A', '6 A', '10 A', '14 A'],
        correctIndex: 1,
        explanation: 'I_cc = E / r = 12 / 2 = 6 A.'
      }
    ],
    lexicon: [
      { term: 'Force électromotrice (E)', definition: 'Tension à vide d’un générateur (en volts).' },
      { term: 'Résistance interne (r)', definition: 'Résistance propre d’un générateur causant une chute de tension r·I en charge.' },
      { term: 'F.c.é.m. (E\')', definition: 'Force contre-électromotrice d’un récepteur actif (moteur, électrolyseur).' },
      { term: 'Loi de Pouillet', definition: 'Relation donnant l’intensité dans une boucle série unique.' }
    ]
  },
  {
    id: '2nde-pc-07-amplificateur-operationnel',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'S',
    title: 'P7. Amplificateur opérationnel : amplification d’une tension (Série S)',
    subtitle: 'Bornes et alimentation, régime linéaire (ε = 0), montages inverseur, non-inverseur, suiveur et gain.',
    duration: '6 h',
    difficulty: 'Avancé',
    objectives: [
      'Identifier les bornes d’un AO idéal (E+, E−, sortie S, alimentation ±V_cc) et ses propriétés (i+ = i− = 0)',
      'Appliquer la condition du régime linéaire (contre-réaction sur E− => V+ = V−)',
      'Calculer l’amplification A_v = U_s / U_e des montages inverseur, non-inverseur et suiveur'
    ],
    memo: [
      'AO idéal : i+ = i− = 0. En régime linéaire (boucle de rétroaction sur E−) : ε = V+ − V− = 0 => V+ = V−.',
      'Montage inverseur : U_s = −(R2 / R1)·U_e (A_v = −R2 / R1).',
      'Montage non-inverseur : U_s = (1 + R2 / R1)·U_e. Montage suiveur : U_s = U_e (A_v = 1).'
    ],
    sections: [
      {
        title: '1. L’amplificateur opérationnel idéal et le régime linéaire',
        body: [
          'L’amplificateur opérationnel (AO ou AOP) est un circuit intégré alimenté par une tension symétrique (±15 V ou ±12 V). Il possède une entrée non-inverseuse (+), une entrée inverseuse (−) et une sortie S. Pour un AO idéal, les courants d’entrée sont nuls : i+ = i− = 0.',
          'Lorsqu’un dipôle relie la sortie S à l’entrée inverseuse E− (contre-réaction négative), l’AO fonctionne en régime linéaire tant que |U_s| < V_sat : on a alors ε = V+ − V− = 0, soit V+ = V−.'
        ],
        table: {
          headers: ['Montage', 'Branchement clé', 'Gain en tension A_v = U_s / U_e'],
          rows: [
            ['Suiveur', 'S reliée directement à E− ; U_e sur E+', 'A_v = 1 (U_s = U_e) : adaptation d’impédance'],
            ['Inverseur', 'E+ à la masse ; U_e sur E− via R1 ; R2 entre E− et S', 'A_v = −R2 / R1 (inversion de signe)'],
            ['Non-inverseur', 'U_e sur E+ ; R1 entre E− et masse ; R2 entre E− et S', 'A_v = 1 + R2 / R1 (≥ 1, même signe)']
          ]
        }
      },
      {
        title: '2. Démonstration rapide des montages',
        body: [
          'Dans le montage inverseur, V+ = 0 donc V− = 0 (masse virtuelle). Comme i− = 0, le même courant I traverse R1 et R2 : U_e / R1 = −U_s / R2 => U_s = −(R2 / R1)·U_e.',
          'Dans le montage non-inverseur, V− = V+ = U_e. Le pont diviseur (R1, R2) donne U_e = U_s · R1 / (R1 + R2), d’où U_s = (1 + R2 / R1)·U_e.'
        ],
        callout: {
          type: 'warning',
          title: 'Saturation',
          text: 'La tension de sortie ne peut jamais dépasser les tensions d’alimentation (±V_sat ≈ ±13 V) : si le calcul donne |U_s| > V_sat, l’AO sature à ±V_sat.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-07-1',
        title: 'Exercice 1 : Montage inverseur',
        prompt: 'Dans un montage inverseur, R1 = 2 kΩ, R2 = 10 kΩ et U_e = +1,5 V. Calculez A_v et U_s.',
        solution: 'A_v = −R2 / R1 = −10 / 2 = −5. U_s = −5 × 1,5 = −7,5 V (non saturé si V_sat = 13 V).'
      },
      {
        id: 'ex-2nde-pc-07-2',
        title: 'Exercice 2 : Montage non-inverseur',
        prompt: 'On veut un gain A_v = +4 avec R1 = 1 kΩ en montage non-inverseur. Quelle valeur choisir pour R2 ?',
        solution: '1 + R2 / R1 = 4 => R2 / R1 = 3 => R2 = 3 kΩ.'
      },
      {
        id: 'ex-2nde-pc-07-3',
        title: 'Exercice 3 : Saturation',
        prompt: 'Dans l’exercice 1 (A_v = −5, V_sat = 13 V), que vaut réellement U_s si U_e = −4 V ?',
        solution: 'Le calcul linéaire donnerait (−5)×(−4) = +20 V > 13 V : l’AO sature donc à U_s = +V_sat = +13 V.'
      }
    ],
    quiz: [
      {
        question: 'Dans un AO idéal en régime linéaire, quelle relation lie V+ et V− ?',
        options: ['V+ = −V−', 'V+ = V− (ε = 0)', 'V+ = 2·V−', 'V− = V_sat'],
        correctIndex: 1,
        explanation: 'La contre-réaction négative impose ε = V+ − V− = 0.'
      },
      {
        question: 'Quel est le gain en tension d’un montage suiveur ?',
        options: ['0', '1', '−1', 'Infini'],
        correctIndex: 1,
        explanation: 'Dans un suiveur, U_s = U_e donc A_v = 1.'
      },
      {
        question: 'Pour R1 = 1 kΩ et R2 = 4 kΩ en montage inverseur, que vaut A_v ?',
        options: ['+5', '−4', '+4', '−0,25'],
        correctIndex: 1,
        explanation: 'A_v = −R2 / R1 = −4 / 1 = −4.'
      },
      {
        question: 'Pour R1 = 1 kΩ et R2 = 4 kΩ en montage NON-inverseur, que vaut A_v ?',
        options: ['4', '5', '−4', '3'],
        correctIndex: 1,
        explanation: 'A_v = 1 + R2 / R1 = 1 + 4 = 5.'
      }
    ],
    lexicon: [
      { term: 'AO idéal', definition: 'Amplificateur opérationnel à impédance d’entrée infinie (i+ = i− = 0).' },
      { term: 'Contre-réaction négative', definition: 'Liaison de la sortie vers l’entrée inverseuse E− assurant le régime linéaire.' },
      { term: 'Gain en tension', definition: 'Rapport A_v = U_s / U_e entre tension de sortie et tension d’entrée.' },
      { term: 'Saturation', definition: 'Limitation de la tension de sortie aux valeurs ±V_sat proches de l’alimentation.' }
    ]
  },
  {
    id: '2nde-pc-08-mouvement-vitesse',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'P8. Généralités sur le mouvement',
    subtitle: 'Relativité du mouvement, référentiels, trajectoire, translation/rotation, vitesse moyenne et angulaire.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Montrer la relativité du mouvement selon le référentiel choisi (terrestre, géocentrique, héliocentrique)',
      'Distinguer mouvement de translation (rectiligne ou circulaire) et mouvement de rotation',
      'Calculer vitesse moyenne, vitesse instantanée et vitesse angulaire v = R·ω'
    ],
    memo: [
      'Tout mouvement est relatif : un passager assis dans le TER est immobile par rapport au train, mais en mouvement par rapport à la gare.',
      'Vitesse moyenne : v_m = d / Δt (1 m/s = 3,6 km/h).',
      'Mouvement circulaire uniforme : ω = Δθ / Δt (rad/s) ; v = R · ω ; T = 2π / ω = 1 / N.'
    ],
    sections: [
      {
        title: '1. Référentiel et trajectoire',
        body: [
          'L’état de repos ou de mouvement d’un corps dépend du référentiel d’observation (objet de référence muni d’un repère d’espace et d’une horloge). La trajectoire est l’ensemble des positions successives occupées par un point au cours du temps (rectiligne, circulaire ou curviligne).'
        ],
        table: {
          headers: ['Grandeur', 'Formule', 'Unité SI'],
          rows: [
            ['Vitesse moyenne', 'v_m = d / Δt', 'm/s (× 3,6 -> km/h)'],
            ['Vitesse instantanée (M_i)', 'v_i = M_{i-1}M_{i+1} / (2τ)', 'm/s'],
            ['Vitesse angulaire ω', 'ω = Δθ / Δt = 2π·N = 2π / T', 'rad/s'],
            ['Lien vitesse linéaire / angulaire', 'v = R · ω', 'm/s']
          ]
        }
      },
      {
        title: '2. Translation et rotation',
        body: [
          'Un solide est en translation lorsque tout segment [AB] du solide reste parallèle à lui-même au cours du mouvement (ex. cabine d’ascenseur ou nacelle de grande roue). Il est en rotation autour d’un axe fixe lorsque tous ses points décrivent des cercles centrés sur cet axe avec la même vitesse angulaire ω.'
        ]
      },
      {
        title: '3. Vitesse linéaire et vitesse angulaire',
        body: [
          'Pour un point situé à distance R de l’axe de rotation : v = R·ω. Si la fréquence de rotation est N (en tours/seconde ou tr/s), alors ω = 2π·N et la période vaut T = 1/N.'
        ],
        callout: {
          type: 'tip',
          title: 'Conversion rapide m/s <-> km/h',
          text: 'Pour passer de m/s en km/h, multipliez par 3,6 (ex. 20 m/s = 72 km/h). Pour passer de km/h en m/s, divisez par 3,6 (ex. 90 km/h = 25 m/s).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-08-1',
        title: 'Exercice 1 : Vitesse moyenne et conversion',
        prompt: 'Le TER parcourt 36 km entre Dakar et Diamniadio en 40 min. Calculez sa vitesse moyenne en km/h puis en m/s.',
        solution: '40 min = 2/3 h. v = 36 / (2/3) = 54 km/h. En m/s : 54 / 3,6 = 15 m/s.'
      },
      {
        id: 'ex-2nde-pc-08-2',
        title: 'Exercice 2 : Rotation d’une roue',
        prompt: 'Une roue de rayon R = 0,4 m tourne à 300 tr/min. Calculez sa fréquence N (tr/s), ω et la vitesse d’un point du bord.',
        solution: 'N = 300 / 60 = 5 tr/s. ω = 2π × 5 = 10π ≈ 31,4 rad/s. v = R·ω = 0,4 × 31,4 ≈ 12,57 m/s.'
      },
      {
        id: 'ex-2nde-pc-08-3',
        title: 'Exercice 3 : Vecteur vitesse instantanée',
        prompt: 'Quelles sont la direction et le sens du vecteur vitesse en un point M de la trajectoire ?',
        solution: 'Il est tangent à la trajectoire au point M et orienté dans le sens du mouvement.'
      }
    ],
    quiz: [
      {
        question: 'À combien de m/s correspond une vitesse de 72 km/h ?',
        options: ['10 m/s', '20 m/s', '36 m/s', '72 m/s'],
        correctIndex: 1,
        explanation: '72 / 3,6 = 20 m/s.'
      },
      {
        question: 'Quelle relation lie la vitesse linéaire v et la vitesse angulaire ω sur un cercle de rayon R ?',
        options: ['v = ω / R', 'v = R · ω', 'ω = v · R', 'v = R² · ω'],
        correctIndex: 1,
        explanation: 'v = R · ω (avec R en m et ω en rad/s).'
      },
      {
        question: 'Quel référentiel est adapté pour étudier le mouvement de la Terre autour du Soleil ?',
        options: ['Le référentiel terrestre', 'Le référentiel héliocentrique', 'Le référentiel d’une voiture', 'Le référentiel lunaire'],
        correctIndex: 1,
        explanation: 'Le référentiel héliocentrique a pour origine le centre du Soleil.'
      },
      {
        question: 'Un solide est en translation si :',
        options: ['Tous ses points tournent autour d’un axe', 'Tout segment reliant deux de ses points reste parallèle à lui-même', 'Sa vitesse est nulle', 'Il est immobile'],
        correctIndex: 1,
        explanation: 'C’est la définition géométrique de la translation.'
      }
    ],
    lexicon: [
      { term: 'Référentiel', definition: 'Solide ou système de référence par rapport auquel on décrit un mouvement.' },
      { term: 'Vitesse angulaire (ω)', definition: 'Angle balayé par unité de temps (en rad/s).' },
      { term: 'Translation', definition: 'Mouvement d’un solide dont tout segment garde une direction constante.' },
      { term: 'Vecteur vitesse', definition: 'Vecteur tangent à la trajectoire, orienté dans le sens du mouvement.' }
    ]
  },
  {
    id: '2nde-pc-09-forces-interactions',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'P9. Généralités sur les forces',
    subtitle: 'Actions mécaniques de contact et à distance, caractéristiques d’une force, dynamomètre et principe des interactions.',
    duration: '4 h',
    difficulty: 'Facile',
    objectives: [
      'Distinguer actions de contact (localisées ou réparties) et actions à distance (gravitationnelle, magnétique, électrique)',
      'Représenter une force par un vecteur (point d’application, direction, sens, intensité en N)',
      'Énoncer et appliquer le principe des actions réciproques (3e loi de Newton : F_{A/B} = −F_{B/A})'
    ],
    memo: [
      'Force : modélise une action mécanique capable de déformer un corps ou de modifier son mouvement (unité : newton N).',
      'Mesure : dynamomètre (allongement proportionnel à la force : F = k·x).',
      'Principe des interactions : si A exerce sur B une force vec(F)_{A/B}, alors B exerce simultanément sur A une force vec(F)_{B/A} = −vec(F)_{A/B}.'
    ],
    sections: [
      {
        title: '1. Actions mécaniques et représentation vectorielle',
        body: [
          'Une action mécanique (pousser, tirer, attirer, freiner) se manifeste par un effet statique (déformation) ou dynamique (mise en mouvement, accélération, déviation). Elle peut être de contact (tension d’un fil, réaction d’un support, frottements) ou à distance (poids, force magnétique d’un aimant, force électrique).',
          'Une force se modélise par un vecteur vec(F) caractérisé par : son point d’application, sa direction (droite d’action), son sens et sa valeur (norme) en newtons (N), mesurée au dynamomètre.'
        ],
        table: {
          headers: ['Type d’action', 'Exemples', 'Point d’application'],
          rows: [
            ['Contact localisée', 'Tension d’un fil, pointe d’un clou', 'Point de contact précis'],
            ['Contact répartie', 'Poussée du vent, réaction d’une table sur un livre', 'Centre de la surface de contact'],
            ['À distance', 'Poids (Terre), aimant, force électrique', 'Centre de gravité G (pour le poids)']
          ]
        }
      },
      {
        title: '2. Le principe des actions réciproques (interactions)',
        body: [
          'Tout corps A qui exerce une force sur un corps B subit en retour de la part de B une force de même direction, de même intensité et de sens opposé : vec(F)_{A/B} = −vec(F)_{B/A}. Par exemple, quand vous poussez un mur, le mur vous repousse avec la même intensité.'
        ],
        callout: {
          type: 'warning',
          title: 'Attention aux corps différents !',
          text: 'Les deux forces réciproques vec(F)_{A/B} et vec(F)_{B/A} ne s’annulent pas sur un même objet parce qu’elles s’appliquent sur deux corps DIFFÉRENTS (l’une sur B, l’autre sur A).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-09-1',
        title: 'Exercice 1 : Représenter une force',
        prompt: 'Une force horizontale vers la droite a une intensité de 60 N. Quelle longueur doit avoir son vecteur à l’échelle 1 cm pour 15 N ?',
        solution: 'Longueur = 60 / 15 = 4 cm, flèche horizontale dirigée vers la droite.'
      },
      {
        id: 'ex-2nde-pc-09-2',
        title: 'Exercice 2 : Loi d’un ressort',
        prompt: 'Un ressort de raideur k = 50 N/m s’allonge de x = 4 cm sous l’action d’une force F. Calculez F.',
        solution: 'x = 0,04 m. F = k·x = 50 × 0,04 = 2 N.'
      },
      {
        id: 'ex-2nde-pc-09-3',
        title: 'Exercice 3 : Actions réciproques',
        prompt: 'La Terre attire la Lune avec une force F_{T/L} ≈ 2 × 10^20 N. Quelle force la Lune exerce-t-elle sur la Terre ?',
        solution: 'D’après le principe des interactions, la Lune attire la Terre avec la même intensité F_{L/T} = 2 × 10^20 N, même direction (droite Terre-Lune), mais sens opposé.'
      }
    ],
    quiz: [
      {
        question: 'Quelle est l’unité légale de l’intensité d’une force ?',
        options: ['Le kilogramme (kg)', 'Le newton (N)', 'Le joule (J)', 'Le watt (W)'],
        correctIndex: 1,
        explanation: 'L’intensité d’une force s’exprime en newtons (N).'
      },
      {
        question: 'Quel instrument mesure la valeur d’une force ?',
        options: ['La balance', 'Le dynamomètre', 'Le baromètre', 'L’ampèremètre'],
        correctIndex: 1,
        explanation: 'Le dynamomètre utilise l’allongement d’un ressort étalonné.'
      },
      {
        question: 'Selon le principe des interactions, si A exerce sur B une force de 10 N vers la droite, B exerce sur A :',
        options: ['0 N', '10 N vers la gauche', '10 N vers la droite', '20 N vers la gauche'],
        correctIndex: 1,
        explanation: 'vec(F)_{B/A} = −vec(F)_{A/B} : même intensité, sens opposé.'
      },
      {
        question: 'Laquelle de ces forces est une action à distance ?',
        options: ['La tension d’une corde', 'Le poids d’une mangue qui tombe', 'La poussée d’une main', 'Le frottement d’un pneu'],
        correctIndex: 1,
        explanation: 'La gravitation agit à distance sans contact matériel.'
      }
    ],
    lexicon: [
      { term: 'Force', definition: 'Modèle vectoriel d’une action mécanique capable de modifier le mouvement ou la forme d’un corps.' },
      { term: 'Dynamomètre', definition: 'Instrument à ressort mesurant l’intensité d’une force en newtons.' },
      { term: 'Principe des interactions', definition: 'Égalité vectorielle opposée entre l’action de A sur B et celle de B sur A.' },
      { term: 'Droite d’action', definition: 'Direction suivant laquelle s’exerce une force.' }
    ]
  },
  {
    id: '2nde-pc-10-poids-masse',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'L2 & S',
    title: 'P10. Le poids – La masse – Relation entre poids et masse',
    subtitle: 'Masse volumique ρ, densité d, caractéristiques du poids et relation P = m·g selon le lieu.',
    duration: '5 h',
    difficulty: 'Facile',
    objectives: [
      'Calculer la masse volumique ρ = m / V et la densité d = ρ / ρ_eau (ou ρ / ρ_air)',
      'Distinguer masse m (invariante, kg, balance) et poids P (force, N, dynamomètre)',
      'Appliquer la relation vectorielle vec(P) = m·vec(g) et expliquer la variation de g avec la latitude et l’altitude'
    ],
    memo: [
      'Masse volumique : ρ = m / V (kg/m³ ou g/cm³ ; ρ_eau = 1 000 kg/m³ = 1 g/cm³). Densité d’un solide/liquide : d = ρ / ρ_eau.',
      'Poids : point d’application G (centre de gravité), direction verticale, sens vers le bas, intensité P = m · g.',
      'g ≈ 9,8 N/kg sur Terre (légèrement plus faible à l’équateur et en altitude ; ~1,6 N/kg sur la Lune).'
    ],
    sections: [
      {
        title: '1. Masse, masse volumique et densité',
        body: [
          'La masse m mesure la quantité de matière d’un corps : elle est invariante quel que soit le lieu et se mesure en kilogrammes (kg) avec une balance. La masse volumique vaut ρ = m / V (1 g/cm³ = 1 kg/L = 1 000 kg/m³). La densité d’un liquide ou solide par rapport à l’eau est le nombre sans unité d = ρ / ρ_eau.'
        ],
        table: {
          headers: ['Grandeur', 'Masse m', 'Poids P'],
          rows: [
            ['Nature', 'Grandeur scalaire (quantité de matière)', 'Grandeur vectorielle (force d’attraction terrestre)'],
            ['Unité & Appareil', 'Kilogramme (kg) · Balance', 'Newton (N) · Dynamomètre'],
            ['Invariance', 'Identique partout (Terre, Lune)', 'Varie avec g (latitude, altitude, astre)']
          ]
        }
      },
      {
        title: '2. Caractéristiques du poids et relation P = m·g',
        body: [
          'Le poids vec(P) d’un corps est la force de pesanteur exercée par la Terre (ou un astre) sur lui : il s’applique au centre de gravité G, sa direction est la verticale du lieu, son sens est vers le bas et son intensité vaut P = m · g, où g est l’intensité de la pesanteur (en N/kg ou m/s²).',
          'Sur Terre, g varie légèrement : plus faible à l’équateur (~9,78 N/kg) qu’aux pôles (~9,83 N/kg) et diminue avec l’altitude.'
        ],
        callout: {
          type: 'warning',
          title: 'Unité de m dans P = m·g',
          text: 'Convertissez toujours la masse m en KILOGRAMMES (kg) avant de multiplier par g (ex. 250 g = 0,25 kg).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-10-1',
        title: 'Exercice 1 : Masse volumique et densité',
        prompt: 'Un bloc d’aluminium de volume V = 200 cm³ a une masse m = 540 g. Calculez ρ (en g/cm³ et kg/m³) et sa densité d.',
        solution: 'ρ = 540 / 200 = 2,7 g/cm³ = 2 700 kg/m³. d = 2,7 / 1 = 2,7.'
      },
      {
        id: 'ex-2nde-pc-10-2',
        title: 'Exercice 2 : Poids sur Terre et sur la Lune',
        prompt: 'Un astronaute équipé a une masse totale de 120 kg. Calculez son poids à Dakar (g_T = 9,78 N/kg) puis sur la Lune (g_L = 1,62 N/kg).',
        solution: 'P_Terre = 120 × 9,78 = 1 173,6 N. P_Lune = 120 × 1,62 = 194,4 N (sa masse reste 120 kg).'
      },
      {
        id: 'ex-2nde-pc-10-3',
        title: 'Exercice 3 : Retrouver la masse',
        prompt: 'Un sac de riz a un poids de 490 N là où g = 9,8 N/kg. Quelle est sa masse ?',
        solution: 'm = P / g = 490 / 9,8 = 50 kg.'
      }
    ],
    quiz: [
      {
        question: 'Quelle grandeur reste rigoureusement identique sur Terre et sur la Lune ?',
        options: ['Le poids P', 'La masse m', 'L’intensité de pesanteur g', 'Le poids volumique'],
        correctIndex: 1,
        explanation: 'La masse (quantité de matière) ne dépend pas du lieu.'
      },
      {
        question: 'Quel est le poids d’un objet de masse 500 g là où g = 9,8 N/kg ?',
        options: ['4 900 N', '4,9 N', '49 N', '0,49 N'],
        correctIndex: 1,
        explanation: '500 g = 0,5 kg ; P = 0,5 × 9,8 = 4,9 N.'
      },
      {
        question: 'Si la densité d’un liquide par rapport à l’eau est d = 0,8, sa masse volumique vaut :',
        options: ['0,8 kg/m³', '800 kg/m³ (0,8 g/cm³)', '8 000 kg/m³', '80 kg/m³'],
        correctIndex: 1,
        explanation: 'ρ = d × ρ_eau = 0,8 × 1 000 = 800 kg/m³.'
      },
      {
        question: 'Quel est le point d’application du poids d’un solide homogène ?',
        options: ['Son point le plus bas', 'Son centre de gravité G', 'Son point le plus haut', 'La surface de la table'],
        correctIndex: 1,
        explanation: 'Le poids s’applique au centre de gravité G.'
      }
    ],
    lexicon: [
      { term: 'Masse volumique (ρ)', definition: 'Quotient de la masse d’un corps par son volume (m / V).' },
      { term: 'Densité (d)', definition: 'Rapport sans unité de la masse volumique d’un corps à celle d’un corps de référence (eau).' },
      { term: 'Centre de gravité (G)', definition: 'Point d’application de la résultante des forces de pesanteur (le poids).' },
      { term: 'Pesanteur (g)', definition: 'Intensité du champ de pesanteur en un lieu donné (en N/kg).' }
    ]
  },
  {
    id: '2nde-pc-11-equilibre-forces-non-paralleles',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'S',
    title: 'P11. Équilibre d’un solide soumis à des forces non parallèles (Série S)',
    subtitle: 'Composition de forces, conditions d’équilibre (2 et 3 forces), polygone des forces et projections orthogonales.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Appliquer les conditions d’équilibre d’un solide soumis à deux forces puis à trois forces non parallèles',
      'Résoudre graphiquement un problème d’équilibre par le triangle (polygone) des forces',
      'Résoudre analytiquement par projection des forces sur deux axes orthogonaux (Ox, Oy)'
    ],
    memo: [
      'Équilibre à 2 forces : même droite d’action, même intensité, sens opposés (vec(F1) + vec(F2) = vec(0)).',
      'Équilibre à 3 forces non parallèles : les 3 forces sont COPLANAIRES, CONCOURANTES (leurs droites d’action se coupent en 1 point) et vec(F1) + vec(F2) + vec(F3) = vec(0).',
      'Méthode analytique : Σ F_x = 0 et Σ F_y = 0.'
    ],
    sections: [
      {
        title: '1. Équilibre sous 2 ou 3 forces non parallèles',
        body: [
          'Un solide soumis à deux forces vec(F1) et vec(F2) est en équilibre si et seulement si elles ont la même droite d’action, la même valeur et des sens opposés.',
          'Si le solide est en équilibre sous l’action de trois forces non parallèles vec(F1), vec(F2), vec(F3) : 1) leurs droites d’action sont coplanaires et concourantes en un même point ; 2) leur somme vectorielle est nulle : vec(F1) + vec(F2) + vec(F3) = vec(0) (elles forment un triangle fermé).'
        ],
        table: {
          headers: ['Méthode de résolution', 'Principe', 'Avantage'],
          rows: [
            ['Graphique (triangle des forces)', 'Tracer bout à bout vec(F1), vec(F2), vec(F3) à l’échelle pour fermer le triangle', 'Rapide et visuelle'],
            ['Analytique (projections)', 'Projeter chaque force sur Ox et Oy : Σ F_x = 0 ; Σ F_y = 0', 'Très précise (trigonométrie)']
          ]
        }
      },
      {
        title: '2. Exemple du solide sur un plan incliné lisse',
        body: [
          'Un solide de poids P posé sur un plan incliné d’angle α sans frottement et retenu par un fil parallèle au plan subit trois forces : le poids vec(P) (vertical), la réaction normale vec(R) (perpendiculaire au plan) et la tension vec(T) (le long du plan).',
          'En projetant sur l’axe (Ox) parallèle au plan incliné et (Oy) perpendiculaire au plan : T − P·sin(α) = 0 => T = P·sin(α) ; et R − P·cos(α) = 0 => R = P·cos(α).'
        ],
        callout: {
          type: 'tip',
          title: 'Astuce du repère incliné',
          text: 'Sur un plan incliné d’angle α, choisissez toujours l’axe Ox parallèle au plan et Oy perpendiculaire au plan : deux des trois forces (T et R) n’ont alors qu’une seule composante non nulle !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-11-1',
        title: 'Exercice 1 : Plan incliné sans frottement',
        prompt: 'Un bloc de poids P = 40 N est maintenu en équilibre sur un plan incliné de α = 30° par un câble parallèle au plan. Calculez T et R.',
        solution: 'T = P·sin(30°) = 40 × 0,5 = 20 N. R = P·cos(30°) = 40 × (sqrt(3)/2) ≈ 34,6 N.'
      },
      {
        id: 'ex-2nde-pc-11-2',
        title: 'Exercice 2 : Deux forces concourantes',
        prompt: 'Deux câbles perpendiculaires tirent sur un anneau avec F1 = 30 N et F2 = 40 N. Quelle force F3 équilibre l’anneau ?',
        solution: 'vec(F3) = −(vec(F1) + vec(F2)). Comme F1 ⊥ F2, F3 = sqrt(30² + 40²) = 50 N.'
      },
      {
        id: 'ex-2nde-pc-11-3',
        title: 'Exercice 3 : Droites concourantes',
        prompt: 'Que peut-on affirmer des droites d’action de trois forces non parallèles maintenant un solide en équilibre ?',
        solution: 'Elles sont obligatoirement coplanaires et concourantes en un même point.'
      }
    ],
    quiz: [
      {
        question: 'Si un solide est en équilibre sous trois forces non parallèles, leur somme vectorielle vaut :',
        options: ['vec(P)', 'vec(0)', '3·vec(F)', '1 N'],
        correctIndex: 1,
        explanation: 'La condition d’équilibre de translation est Σ vec(F) = vec(0).'
      },
      {
        question: 'Un solide de poids 100 N est sur un plan incliné lisse d’angle 30°, retenu par un fil parallèle au plan. Que vaut la tension T ?',
        options: ['100 N', '50 N', '86,6 N', '200 N'],
        correctIndex: 1,
        explanation: 'T = P·sin(30°) = 100 × 0,5 = 50 N.'
      },
      {
        question: 'Dans la méthode des projections sur (Ox, Oy), l’équilibre exige :',
        options: ['Σ F_x = 0 et Σ F_y = 0', 'Σ F_x = Σ F_y = 1', 'F_x > F_y', 'Uniquement Σ F_x = 0'],
        correctIndex: 0,
        explanation: 'Les deux composantes de la résultante doivent être nulles.'
      },
      {
        question: 'Comment appelle-t-on le tracé bout à bout de 3 forces en équilibre ?',
        options: ['Un cercle trigonométrique', 'Le triangle (ou polygone) des forces', 'Une droite isocoût', 'Un transect'],
        correctIndex: 1,
        explanation: 'Les 3 vecteurs mis bout à bout forment un triangle fermé.'
      }
    ],
    lexicon: [
      { term: 'Forces concourantes', definition: 'Forces dont les droites d’action se coupent en un même point.' },
      { term: 'Polygone des forces', definition: 'Construction graphique bout à bout des vecteurs forces.' },
      { term: 'Réaction normale (R)', definition: 'Force exercée perpendiculairement par un support lisse sur un solide.' },
      { term: 'Projection orthogonale', definition: 'Décomposition d’un vecteur force suivant les axes d’un repère.' }
    ]
  },
  {
    id: '2nde-pc-12-equilibre-solide-axe',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'S',
    title: 'P12. Équilibre d’un solide mobile autour d’un axe (Série S)',
    subtitle: 'Moment d’une force M = ±F·d, théorème des moments, couple de forces, levier, poulie et treuil.',
    duration: '5 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Calculer le moment d’une force par rapport à un axe fixe Δ : M_Δ(F) = ±F·d (en N·m)',
      'Énoncer et appliquer le théorème des moments (Σ M_Δ = 0) pour un solide en équilibre',
      'Appliquer aux machines simples : levier, balance, poulie et treuil (couple de forces)'
    ],
    memo: [
      'Moment d’une force orthogonale à l’axe Δ : M_Δ(F) = ± F · d, où d est le bras de levier (distance entre Δ et la droite d’action de F).',
      'Une force qui coupe Δ ou lui est parallèle a un moment NUL (M = 0).',
      'Équilibre autour d’un axe Δ : Σ M_Δ(F_ext) = 0 (somme des moments positifs = somme des moments négatifs en valeur absolue) ET Σ vec(F) = vec(0).'
    ],
    sections: [
      {
        title: '1. Moment d’une force et bras de levier',
        body: [
          'L’effet de rotation d’une force vec(F) sur une porte ou un levier mobile autour d’un axe fixe Δ dépend de l’intensité F et de la distance perpendiculaire d entre l’axe Δ et la droite d’action de F (le bras de levier) : M_Δ(F) = ± F · d (en N·m).',
          'On choisit un sens positif arbitraire (par exemple anti-horaire) : les forces qui tendent à faire tourner dans ce sens ont un moment positif (+), les autres négatif (−).'
        ],
        table: {
          headers: ['Machine simple', 'Condition d’équilibre des moments', 'Intérêt mécanique'],
          rows: [
            ['Levier', 'F1 · d1 = F2 · d2', 'Soulever une lourde charge avec un effort faible si d1 > d2'],
            ['Poulie fixe simple', 'T1 · R = T2 · R => T1 = T2', 'Changer la direction de la force sans gain d’intensité'],
            ['Treuil (manivelle L, tambour r)', 'F · L = P · r => F = P·(r/L)', 'Puiser de l’eau au puits avec un effort réduit (r < L)'],
            ['Couple de forces (F, −F)', 'M = F · D (D = distance entre les 2 droites)', 'Rotation pure (volant, tournevis, clé en croix)']
          ]
        }
      },
      {
        title: '2. Théorème des moments et couple de forces',
        body: [
          'Pour qu’un solide mobile autour d’un axe Δ soit en équilibre, la somme algébrique des moments de toutes les forces extérieures par rapport à Δ doit être nulle : Σ M_Δ(vec(F)) = 0.',
          'Un couple de deux forces parallèles, de même intensité F, de sens contraires et séparées d’une distance D possède un moment indépendant de la position de l’axe : M = ± F · D.'
        ],
        callout: {
          type: 'tip',
          title: 'Forces passant par l’axe Δ',
          text: 'La réaction vec(R) de l’axe sur le solide passe toujours par Δ : son bras de levier est d = 0, donc M_Δ(vec(R)) = 0 !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-12-1',
        title: 'Exercice 1 : Levier en équilibre',
        prompt: 'Une barre homogène de masse négligeable pivote en O. À gauche à d1 = 1,5 m on pose un poids P1 = 200 N. Quelle force verticale P2 faut-il appliquer à droite à d2 = 0,5 m pour équilibrer ?',
        solution: 'Théorème des moments : P1·d1 = P2·d2 => 200 × 1,5 = P2 × 0,5 => P2 = 300 / 0,5 = 600 N.'
      },
      {
        id: 'ex-2nde-pc-12-2',
        title: 'Exercice 2 : Treuil d’un puits',
        prompt: 'Un seau d’eau pèse P = 150 N et s’enroule sur un tambour de rayon r = 10 cm. Quelle force F faut-il exercer perpendiculairement sur une manivelle de longueur L = 50 cm ?',
        solution: 'F · L = P · r => F × 0,50 = 150 × 0,10 => F = 15 / 0,50 = 30 N (5 fois moins que le poids !).'
      },
      {
        id: 'ex-2nde-pc-12-3',
        title: 'Exercice 3 : Couple de forces',
        prompt: 'Un conducteur tourne un volant de diamètre D = 40 cm avec deux mains exerçant chacune 15 N tangentes au volant. Calculez le moment du couple.',
        solution: 'M = F · D = 15 × 0,40 = 6 N·m.'
      }
    ],
    quiz: [
      {
        question: 'Quelle est l’unité SI du moment d’une force ?',
        options: ['Le newton (N)', 'Le newton-mètre (N·m)', 'Le pascal (Pa)', 'Le watt (W)'],
        correctIndex: 1,
        explanation: 'M = F · d s’exprime en N·m.'
      },
      {
        question: 'Que vaut le moment d’une force dont la droite d’action coupe l’axe de rotation Δ ?',
        options: ['F · R', '0 N·m', 'Infini', '−F'],
        correctIndex: 1,
        explanation: 'Le bras de levier d est nul donc M_Δ(F) = 0.'
      },
      {
        question: 'Un treuil a un tambour de rayon r = 8 cm et une manivelle L = 32 cm. Pour soulever 200 N, quelle force F suffit ?',
        options: ['200 N', '50 N', '800 N', '25 N'],
        correctIndex: 1,
        explanation: 'F = P × (r / L) = 200 × (8 / 32) = 200 / 4 = 50 N.'
      },
      {
        question: 'Que vaut le moment d’un couple de deux forces de 25 N distantes de D = 0,2 m ?',
        options: ['5 N·m', '125 N·m', '25 N·m', '0,5 N·m'],
        correctIndex: 0,
        explanation: 'M = F · D = 25 × 0,2 = 5 N·m.'
      }
    ],
    lexicon: [
      { term: 'Bras de levier (d)', definition: 'Distance orthogonale entre l’axe de rotation et la droite d’action de la force.' },
      { term: 'Moment d’une force', definition: 'Grandeur mesurant l’efficacité d’une force à faire tourner un solide autour d’un axe (N·m).' },
      { term: 'Couple de forces', definition: 'Système de deux forces parallèles, égales et de sens opposés produisant une rotation pure.' },
      { term: 'Treuil', definition: 'Machine simple composée d’un tambour de rayon r et d’une manivelle de longueur L.' }
    ]
  },
  {
    id: '2nde-pc-13-propagation-lumiere',
    classId: 'seconde',
    subjectId: 'physique-chimie',
    series: 'S',
    title: 'P13. Propagation rectiligne de la lumière (Série S)',
    subtitle: 'Sources et récepteurs, propagation rectiligne, vitesse c, ombre et pénombre, chambre noire et éclipses.',
    duration: '3 h',
    difficulty: 'Facile',
    objectives: [
      'Distinguer sources primaires et objets diffusants, milieux transparents, translucides et opaques',
      'Appliquer le principe de propagation rectiligne dans un milieu homogène et transparent (c ≈ 3 × 10^8 m/s)',
      'Expliquer les phénomènes d’ombre (source ponctuelle vs étendue), la chambre noire (grandissement) et les éclipses'
    ],
    memo: [
      'Principe : dans un milieu transparent et homogène, la lumière se propage en ligne droite à c = 3,0 × 10^8 m/s dans le vide.',
      'Source ponctuelle -> ombre propre + ombre portée nette. Source étendue -> ombre portée + zone de PÉNOMBRE.',
      'Chambre noire : image renversée de taille A\'B\' telle que A\'B\' / AB = d\' / d (Thalès).'
    ],
    sections: [
      {
        title: '1. Sources, milieux et propagation rectiligne',
        body: [
          'Une source primaire produit sa propre lumière (Soleil, flamme, DEL, étoile), tandis qu’un objet diffusant renvoie une partie de la lumière reçue (Lune, page d’un livre).',
          'Dans tout milieu transparent (vide, air, eau pure, verre) et homogène, la lumière se propage en ligne droite sous forme de rayons lumineux. Sa célérité dans le vide vaut c ≈ 3 × 10^8 m/s = 300 000 km/s.'
        ],
        table: {
          headers: ['Phénomène optique', 'Explication par la propagation rectiligne'],
          rows: [
            ['Ombre & Pénombre', 'Source ponctuelle : cône d’ombre net. Source étendue : ombre totale + pénombre'],
            ['Éclipse de Soleil', 'La Lune s’interpose entre le Soleil et la Terre (nouvelle lune)'],
            ['Éclipse de Lune', 'La Terre s’interpose entre le Soleil et la Lune (pleine lune)'],
            ['Chambre noire', 'Le sténopé forme une image réelle renversée (A\'B\'/AB = p\'/p)']
          ]
        }
      },
      {
        title: '2. Chambre noire et éclipses',
        body: [
          'Dans une chambre noire percée d’un petit trou (sténopé), les rayons issus de A et B se croisent au trou et donnent sur l’écran opposé une image renversée A\'B\'. Par le théorème de Thalès : A\'B\' / AB = d\' / d.',
          'Les éclipses illustrent ce principe à l’échelle astronomique : lors d’une éclipse de Soleil, les habitants situés dans le cône d’ombre de la Lune voient une éclipse totale, ceux dans la pénombre une éclipse partielle.'
        ],
        callout: {
          type: 'info',
          title: 'Vérifier une éclipse',
          text: 'Soleil – Lune – Terre alignés = Éclipse de Soleil (ombre de la Lune sur la Terre). Soleil – Terre – Lune alignés = Éclipse de Lune (ombre de la Terre sur la Lune).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-pc-13-1',
        title: 'Exercice 1 : Chambre noire (Thalès)',
        prompt: 'Un arbre de hauteur AB = 6 m se trouve à d = 15 m du trou d’une chambre noire de profondeur d\' = 0,25 m. Quelle est la hauteur de son image A\'B\' ?',
        solution: 'A\'B\' / AB = d\' / d => A\'B\' = 6 × 0,25 / 15 = 1,5 / 15 = 0,10 m = 10 cm (image renversée).'
      },
      {
        id: 'ex-2nde-pc-13-2',
        title: 'Exercice 2 : Temps de trajet de la lumière',
        prompt: 'La distance Terre-Soleil vaut 1,5 × 10^11 m. Combien de temps met la lumière du Soleil pour nous parvenir ?',
        solution: 't = d / c = (1,5 × 10^11) / (3 × 10^8) = 500 s = 8 min 20 s.'
      },
      {
        id: 'ex-2nde-pc-13-3',
        title: 'Exercice 3 : Source ponctuelle vs étendue',
        prompt: 'Pourquoi l’ombre d’un poteau en plein soleil a-t-elle des bords légèrement flous ?',
        solution: 'Parce que le Soleil n’est pas un point mais une source étendue (disque lumineux), ce qui crée une étroite couronne de pénombre autour de l’ombre portée.'
      }
    ],
    quiz: [
      {
        question: 'Quelle est la vitesse de la lumière dans le vide ?',
        options: ['340 m/s', '3,0 × 10^8 m/s', '3,0 × 10^5 m/s', '1,6 × 10^(−19) m/s'],
        correctIndex: 1,
        explanation: 'c ≈ 300 000 km/s = 3,0 × 10^8 m/s.'
      },
      {
        question: 'Comment est l’image obtenue au fond d’une chambre noire ?',
        options: ['Droite et agrandie', 'Renversée', 'Virtuelle', 'Incolore'],
        correctIndex: 1,
        explanation: 'Les rayons se croisent au sténopé : l’image est inversée (haut/bas et gauche/droite).'
      },
      {
        question: 'Quel astre se place entre les deux autres lors d’une éclipse de Soleil ?',
        options: ['La Terre', 'La Lune', 'Mars', 'Le Soleil'],
        correctIndex: 1,
        explanation: 'La Lune s’interpose entre le Soleil et la Terre et projette son ombre sur la Terre.'
      },
      {
        question: 'Dans quel cas observe-t-on une zone de pénombre autour de l’ombre portée ?',
        options: ['Avec une source ponctuelle', 'Avec une source lumineuse étendue', 'Dans le noir total', 'Uniquement avec un laser'],
        correctIndex: 1,
        explanation: 'Une source étendue éclaire partiellement la zone intermédiaire (pénombre).'
      }
    ],
    lexicon: [
      { term: 'Source primaire', definition: 'Corps produisant sa propre lumière (Soleil, lampe allumée).' },
      { term: 'Pénombre', definition: 'Zone partiellement éclairée entourant l’ombre portée derrière une source étendue.' },
      { term: 'Chambre noire', definition: 'Boîte opaque percée d’un sténopé formant une image renversée sur la paroi opposée.' },
      { term: 'Célérité (c)', definition: 'Vitesse de propagation de la lumière dans le vide (~3 × 10^8 m/s).' }
    ]
  }
];
