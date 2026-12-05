function buildPcLesson({
  id,
  part,
  chapter,
  title,
  description,
  duration,
  tags,
  objectives,
  prerequisites,
  diagram,
  sections,
  quiz,
  exercises,
  memo,
  lexicon
}) {
  return {
    id,
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'physique-chimie',
    series: 'Tronc commun',
    categoryId: 'cours',
    part,
    chapter,
    title,
    description,
    duration,
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/sciences',
    tags,
    objectives,
    prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)),
    quiz,
    exercises,
    memo,
    lexicon
  };
}

export const LESSONS_4EME_PC_PART1 = [
  buildPcLesson({
    id: '4eme-pc-01-intro-sciences-physiques',
    part: 'Partie 1 : Physique — Introduction et mesures',
    chapter: 'P1 : Introduction aux sciences physiques',
    title: 'P1. Introduction aux sciences physiques',
    description: 'Objet de la physique et de la chimie, distinction entre transformation physique et transformation chimique, démarche scientifique et sécurité au laboratoire.',
    duration: '2 h',
    tags: ['Sciences physiques', 'Démarche scientifique', 'Sécurité', 'Transformations'],
    objectives: [
      'Distinguer les phénomènes physiques (sans changement de nature) des phénomènes chimiques (nouvelles substances).',
      'Connaître les étapes de la démarche expérimentale (observation, hypothèse, expérience, conclusion).',
      'Respecter les règles de sécurité et reconnaître les pictogrammes de danger au laboratoire.'
    ],
    prerequisites: ['Connaître les trois états de la matière (solide, liquide, gaz).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Physique et chimie : deux sciences complémentaires',
        paragraphs: [
          'La physique étudie les propriétés et phénomènes de la matière qui ne modifient pas la nature des substances (chute d’un objet, électricité, lumière, changement d’état de l’eau).',
          'La chimie étudie la composition de la matière et ses transformations en nouvelles substances (combustion du charbon, rouille du fer, cuisson).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. La démarche scientifique (OHERIC)',
        paragraphs: [
          'Pour expliquer un phénomène, le physicien ou le chimiste observe, formule une question et une hypothèse, réalise une expérience reproductible, analyse les résultats et conclut.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Sécurité au laboratoire',
        paragraphs: [
          'Au laboratoire, on porte une blouse en coton, on ne goûte ni ne respire jamais directement un produit, on lit les étiquettes et pictogrammes (inflammable, corrosif, toxique) et on garde son plan de travail dégagé.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'La fusion de la glace en eau liquide est :', options: ['Une transformation chimique', 'Un phénomène physique', 'Une combustion', 'Une réaction nucléaire'], correctIndex: 1, explanation: 'L’eau reste de l’eau : seul son état physique change.' },
      { id: 'q2', question: 'La combustion d’un morceau de bois qui donne des cendres et du gaz est :', options: ['Un phénomène physique', 'Une transformation chimique', 'Un changement d’état', 'Une mesure de longueur'], correctIndex: 1, explanation: 'De nouvelles substances apparaissent : c’est une transformation chimique.' },
      { id: 'q3', question: 'Que faut-il faire avant de manipuler un flacon inconnu au laboratoire ?', options: ['Le goûter', 'Lire son étiquette et les pictogrammes de danger', 'Le chauffer aussitôt', 'Le secouer sans bouchon'], correctIndex: 1, explanation: 'Toujours identifier le produit et ses dangers via l’étiquette.' },
      { id: 'q4', question: 'Quelle étape suit l’observation dans la démarche scientifique ?', options: ['Formuler une hypothèse et la tester par l’expérience', 'Deviner sans vérifier', 'Ignorer les mesures', 'Arrêter l’étude'], correctIndex: 0, explanation: 'On émet une hypothèse puis on la vérifie expérimentalement.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Physique ou chimique ?', statement: 'Classer : 1) L’eau bout dans une marmite ; 2) Un clou en fer rouille à la pluie ; 3) On tord un fil de cuivre.', solution: '1) Physique ; 2) Chimique (apparition de rouille) ; 3) Physique.' },
      { id: 'ex2', title: 'Exercice 2 : Sécurité', statement: 'Citer trois règles de sécurité essentielles lors d’un TP de chimie.', solution: 'Porter une blouse, ne jamais goûter les produits, lire les pictogrammes (et attacher les cheveux longs).' },
      { id: 'ex3', title: 'Exercice 3 : Pictogramme flamme', statement: 'Que signifie un pictogramme représentant une flamme sur un flacon d’alcool ?', solution: 'Produit inflammable : tenir éloigné de toute flamme ou étincelle.' }
    ],
    memo: ['Phénomène physique : même substance ; Transformation chimique : nouvelles substances.', 'Démarche : Observation → Hypothèse → Expérience → Résultats → Conclusion.'],
    lexicon: [
      { term: 'Hypothèse', def: 'Explication provisoire proposée pour répondre à un problème scientifique, à tester par l’expérience.' }
    ]
  }),
  buildPcLesson({
    id: '4eme-pc-02-grandeurs-mesures',
    part: 'Partie 1 : Physique — Introduction et mesures',
    chapter: 'P2 : Grandeurs physiques et mesures',
    title: 'P2. Grandeurs physiques et mesures',
    description: 'Grandeurs fondamentales et unités du Système International (m, kg, s, A, K), mesure des longueurs et volumes (éprouvette graduée, ménisque), incertitudes et chiffres significatifs.',
    duration: '2 h',
    tags: ['Système International', 'Mesures', 'Éprouvette graduée', 'Volumes'],
    objectives: [
      'Associer les grandeurs usuelles (longueur, masse, temps, volume, température) à leurs unités légales (SI) et instruments.',
      'Mesurer correctement le volume d’un liquide à l’éprouvette graduée (lecture au bas du ménisque).',
      'Déterminer le volume d’un solide quelconque par déplacement d’eau.'
    ],
    prerequisites: ['Convertir les unités métriques de longueur, masse et capacité.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Grandeurs, unités SI et instruments',
        paragraphs: [
          'En physique-chimie comme dans la vie courante (peser du riz au marché, chronométrer une course de 100 m, mesurer la taille d’un élève), on exprime chaque grandeur mesurable dans une unité légale du Système International (SI) afin que tous les scientifiques utilisent les mêmes repères.'
        ],
        table: {
          headers: ['Grandeur', 'Unité SI (symbole)', 'Instrument de mesure'],
          rows: [
            ['Longueur (L)', 'mètre (m)', 'Règle graduée, mètre ruban, pied à coulisse'],
            ['Masse (m)', 'kilogramme (kg)', 'Balance électronique ou à plateaux'],
            ['Temps / durée (t)', 'seconde (s)', 'Chronomètre'],
            ['Volume (V)', 'mètre cube (m³) — usuel : L ou mL', 'Éprouvette graduée, fiole jaugée']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Mesurer un volume liquide ou solide',
        paragraphs: [
          'Pour lire un volume dans une éprouvette graduée posée à plat sur la paillasse, on place l’œil bien à l’horizontale au niveau du bas du ménisque (la petite courbure creuse de la surface du liquide).',
          'Pour un solide de forme irrégulière (un caillou ou un boulon qui ne réagit pas avec l’eau), on utilise la méthode par déplacement d’eau : on lit le volume initial V1, on immerge doucement le solide et on lit V2 ; le volume du solide vaut V = V2 - V1.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Précision, incertitudes et conversions utiles',
        paragraphs: [
          'Aucune mesure expérimentale n’est infiniment précise : la précision dépend des graduations de l’instrument et de la lecture de l’expérimentateur. Retiens par cœur les équivalences entre volumes et capacités : 1 L = 1 dm³ = 1 000 cm³ = 1 000 mL, donc 1 cm³ = 1 mL.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne lis jamais l’éprouvette en la tenant penchée dans la main ni en regardant par-dessus (erreur de parallaxe).\n2) Ne confonds pas le millilitre (mL) et le mètre cube (m³) : 1 m³ = 1 000 L = 1 000 000 mL !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est l’unité légale (SI) de la masse ?', options: ['Le gramme (g)', 'Le kilogramme (kg)', 'La tonne (t)', 'Le newton (N)'], correctIndex: 1, explanation: 'L’unité SI de masse est le kilogramme (kg).' },
      { id: 'q2', question: 'À quoi est égal 1 cm³ ?', options: ['1 L', '1 mL', '10 mL', '100 mL'], correctIndex: 1, explanation: '1 dm³ = 1 L = 1 000 cm³ = 1 000 mL, donc 1 cm³ = 1 mL.' },
      { id: 'q3', question: 'Comment lire correctement le volume d’eau dans une éprouvette graduée ?', options: ['L’œil au-dessus, en haut du ménisque', 'L’œil à l’horizontale, au bas du ménisque', 'En inclinant l’éprouvette', 'Par en dessous'], correctIndex: 1, explanation: 'La lecture s’effectue œil horizontal face au bas du ménisque.' },
      { id: 'q4', question: 'Une éprouvette contient 40 mL d’eau. On y plonge une pierre : le niveau monte à 58 mL. Quel est le volume de la pierre ?', options: ['98 cm³', '18 cm³', '40 cm³', '58 cm³'], correctIndex: 1, explanation: 'V = 58 - 40 = 18 mL = 18 cm³.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Conversions', statement: 'Convertir : 2,5 L = ... cm³ ; 450 mL = ... L ; 0,8 m³ = ... L.', solution: '2 500 cm³ ; 0,45 L ; 800 L.' },
      { id: 'ex2', title: 'Exercice 2 : Déplacement d’eau', statement: 'Une éprouvette contient 50 mL d’eau. On y immerge un boulon et le niveau atteint 62,5 mL. Quel est le volume du boulon en cm³ ?', solution: 'V = 62,5 - 50 = 12,5 mL = 12,5 cm³.' },
      { id: 'ex3', title: 'Exercice 3 : Volume géométrique', statement: 'Calculer le volume d’un pavé droit de dimensions 5 cm, 4 cm et 3 cm.', solution: 'V = 5 × 4 × 3 = 60 cm³.' }
    ],
    memo: ['SI : m, kg, s, m³.', '1 L = 1 dm³ = 1 000 mL ; 1 mL = 1 cm³.', 'Volume solide quelconque = V2 - V1 (déplacement d’eau).'],
    lexicon: [
      { term: 'Ménisque', def: 'Surface courbe prise par un liquide au contact des parois d’un tube étroit.' }
    ]
  }),
  buildPcLesson({
    id: '4eme-pc-03-masse-volumique-densite',
    part: 'Partie 2 : Physique — Mécanique',
    chapter: 'P3 : Masse, masse volumique et densité',
    title: 'P3. Masse, masse volumique et densité',
    description: 'Mesure de la masse (invariance), définition et calcul de la masse volumique ρ = m / V (kg/m³ et g/cm³), densité par rapport à l’eau d = ρ / ρ_eau et flottabilité.',
    duration: '5 h',
    tags: ['Masse volumique', 'Densité', 'Flottabilité', 'Mécanique'],
    objectives: [
      'Calculer la masse volumique ρ = m / V et convertir entre g/cm³ et kg/m³.',
      'Calculer la densité d’un solide ou d’un liquide par rapport à l’eau.',
      'Prévoir si un corps flotte ou coule dans l’eau selon sa densité.'
    ],
    prerequisites: ['Mesurer une masse à la balance et un volume à l’éprouvette.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. La masse volumique ρ',
        paragraphs: [
          'À volume égal, un morceau de fer est plus lourd qu’un morceau de bois. La masse volumique ρ (rhô) caractérise chaque matériau : c’est le quotient de sa masse m par son volume V.'
        ],
        formula: 'ρ = m / V   |   m = ρ × V   |   V = m / ρ   |   1 g/cm³ = 1 000 kg/m³'
      },
      {
        id: 'sec-2',
        title: '2. Quelques masses volumiques de référence',
        table: {
          headers: ['Substance', 'Masse volumique (g/cm³)', 'Masse volumique (kg/m³)'],
          rows: [
            ['Eau pure', '1,0 g/cm³', '1 000 kg/m³'],
            ['Huile d’arachide', '0,92 g/cm³', '920 kg/m³'],
            ['Aluminium', '2,7 g/cm³', '2 700 kg/m³'],
            ['Fer', '7,8 g/cm³', '7 800 kg/m³']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Densité par rapport à l’eau et flottabilité',
        paragraphs: [
          'La densité d’un solide ou d’un liquide par rapport à l’eau est le nombre sans unité d = ρ / ρ_eau (numériquement égale à ρ exprimée en g/cm³).',
          'En comparant d à 1, on prévoit le comportement dans l’eau : si d < 1 (comme l’huile d’arachide d = 0,92 ou le bois sec), le corps flotte ; si d > 1 (fer d = 7,8, pierre), le corps coule au fond.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Avant de diviser m par V, vérifie la cohérence des unités : g ÷ cm³ donne des g/cm³ ; kg ÷ m³ donne des kg/m³.\n2) La densité d n’a PAS d’unité !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Un bloc de métal de volume 20 cm³ a une masse de 54 g. Quelle est sa masse volumique ?', options: ['2,7 g/cm³', '1 080 g/cm³', '0,37 g/cm³', '34 g/cm³'], correctIndex: 0, explanation: 'ρ = 54 / 20 = 2,7 g/cm³ (c’est de l’aluminium).' },
      { id: 'q2', question: 'Que vaut 0,8 g/cm³ en kg/m³ ?', options: ['80 kg/m³', '800 kg/m³', '8 000 kg/m³', '0,0008 kg/m³'], correctIndex: 1, explanation: 'On multiplie par 1 000 : 0,8 × 1 000 = 800 kg/m³.' },
      { id: 'q3', question: 'L’huile a une densité d = 0,92. Si on la verse dans de l’eau :', options: ['Elle coule au fond', 'Elle flotte au-dessus de l’eau', 'Elle disparaît', 'Elle se solidifie'], correctIndex: 1, explanation: 'Comme d = 0,92 < 1, l’huile surnage au-dessus de l’eau.' },
      { id: 'q4', question: 'Quelle est l’unité de la densité d’un liquide ?', options: ['g/cm³', 'kg/m³', 'Elle n’a pas d’unité', 'mL'], correctIndex: 2, explanation: 'La densité est le rapport de deux masses volumiques : elle est sans unité.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Identifier un métal', statement: 'Une pièce métallique a une masse de 156 g et un volume de 20 cm³. Calculer sa masse volumique et sa densité.', solution: 'ρ = 156 / 20 = 7,8 g/cm³ (= 7 800 kg/m³). Densité d = 7,8 (c’est du fer).' },
      { id: 'ex2', title: 'Exercice 2 : Calculer une masse', statement: 'Quelle est la masse de 500 cm³ d’huile de masse volumique 0,92 g/cm³ ?', solution: 'm = ρ × V = 0,92 × 500 = 460 g.' },
      { id: 'ex3', title: 'Exercice 3 : Flotte ou coule ?', statement: 'Un objet plein a une masse de 120 g pour un volume de 150 cm³. Flotte-t-il sur l’eau ?', solution: 'ρ = 120 / 150 = 0,8 g/cm³ → d = 0,8 < 1 : oui, il flotte.' }
    ],
    memo: ['ρ = m / V ; 1 g/cm³ = 1 000 kg/m³.', 'Densité d = ρ / ρ_eau (sans unité). d < 1 → flotte ; d > 1 → coule.'],
    lexicon: [
      { term: 'Masse volumique', def: 'Masse par unité de volume d’une substance (ρ = m / V).' }
    ]
  }),
  buildPcLesson({
    id: '4eme-pc-04-poids-masse',
    part: 'Partie 2 : Physique — Mécanique',
    chapter: 'P4 : Poids, relation entre poids et masse',
    title: 'P4. Poids, relation entre poids et masse',
    description: 'Distinction fondamentale entre masse (kg, balance, invariable) et poids (force d’attraction terrestre en newton N, dynamomètre), caractéristiques du vecteur poids et relation P = m × g.',
    duration: '5 h',
    tags: ['Poids', 'Masse', 'Dynamomètre', 'Intensité de pesanteur'],
    objectives: [
      'Distinguer rigoureusement la masse m (en kg) et le poids P (en newton N).',
      'Donner les quatre caractéristiques du poids (point d’application, direction, sens, intensité).',
      'Utiliser la relation P = m × g (avec g ≈ 9,8 N/kg à Dakar / sur Terre).'
    ],
    prerequisites: ['Savoir mesurer une masse en kilogrammes.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Masse et poids : ne plus confondre !',
        table: {
          headers: ['Critère', 'Masse (m)', 'Poids (P)'],
          rows: [
            ['Nature', 'Quantité de matière du corps', 'Force d’attraction exercée par la Terre'],
            ['Unité SI', 'kilogramme (kg)', 'newton (N)'],
            ['Instrument', 'Balance', 'Dynamomètre'],
            ['Variation', 'Invariable (même sur la Lune)', 'Varie selon le lieu (sur la Lune, 6 fois plus faible)']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Caractéristiques du vecteur poids',
        paragraphs: [
          'Le poids d’un objet (par exemple une mangue suspendue à un fil) est une force exercée par la Terre et modélisée par un vecteur vect(P) possédant quatre caractéristiques précises : point d’application = centre de gravité G du corps ; direction = verticale du lieu ; sens = du haut vers le bas (vers le centre de la Terre) ; intensité = valeur P en newtons (N) mesurée au dynamomètre.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Relation P = m × g',
        formula: 'P = m × g   (P en N, m en kg, g en N/kg ; sur Terre g ≈ 9,8 N/kg ou 10 N/kg)',
        paragraphs: [
          'En un lieu donné, le poids est proportionnel à la masse : P = m × g, où g est l’intensité de la pesanteur (environ 9,8 N/kg à Dakar, soit 6 fois plus que sur la Lune où g_L = 1,6 N/kg).'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Dans la formule P = m × g, la masse m doit IMPÉRATIVEMENT être convertie en kilogrammes (kg) ! Si m = 450 g, écris m = 0,45 kg avant de multiplier par g.\n2) Ne dis jamais « mon poids est de 50 kg » en physique : 50 kg est ta MASSE !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Avec quel instrument mesure-t-on le poids d’un objet ?', options: ['Une balance', 'Un dynamomètre', 'Une éprouvette', 'Un voltmètre'], correctIndex: 1, explanation: 'Le dynamomètre mesure les forces (en newtons).' },
      { id: 'q2', question: 'Un élève a une masse de 45 kg sur Terre. Quelle est sa masse sur la Lune ?', options: ['7,5 kg', '45 kg', '450 kg', '0 kg'], correctIndex: 1, explanation: 'La masse est invariable (45 kg partout) ; seul le poids diminue sur la Lune.' },
      { id: 'q3', question: 'Calculer le poids d’un sac de riz de 50 kg là où g = 9,8 N/kg :', options: ['50 N', '490 N', '5,1 N', '500 kg'], correctIndex: 1, explanation: 'P = 50 × 9,8 = 490 N.' },
      { id: 'q4', question: 'Un objet a un poids P = 147 N sur Terre (g = 9,8 N/kg). Quelle est sa masse ?', options: ['15 kg', '14,7 kg', '1 440 kg', '1,5 kg'], correctIndex: 0, explanation: 'm = P / g = 147 / 9,8 = 15 kg.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer le poids', statement: 'Un ballon a une masse de 450 g. Calculer son poids P avec g = 10 N/kg.', solution: 'Convertir d’abord en kg : m = 0,45 kg. P = 0,45 × 10 = 4,5 N.' },
      { id: 'ex2', title: 'Exercice 2 : Terre et Lune', statement: 'Une sonde a une masse de 120 kg. Calculer son poids sur Terre (g_T = 9,8 N/kg) et sur la Lune (g_L = 1,6 N/kg).', solution: 'Sur Terre : P_T = 120 × 9,8 = 1 176 N. Sur la Lune : P_L = 120 × 1,6 = 192 N.' },
      { id: 'ex3', title: 'Exercice 3 : Représentation', statement: 'Donner les 4 caractéristiques du poids d’une mangue suspendue immobile.', solution: 'Point d’application : centre de gravité G ; direction : verticale ; sens : vers le bas ; intensité : P = m·g.' }
    ],
    memo: ['Masse (kg, balance, invariable) ≠ Poids (N, dynamomètre, varie avec le lieu).', 'P = m × g (m impérativement en kg !).'],
    lexicon: [
      { term: 'Dynamomètre', def: 'Appareil à ressort servant à mesurer l’intensité d’une force en newtons (N).' }
    ]
  }),
  buildPcLesson({
    id: '4eme-pc-05-intro-electricite',
    part: 'Partie 3 : Physique — Électricité',
    chapter: 'P5 : Introduction à l’électricité',
    title: 'P5. Introduction à l’électricité',
    description: 'Circuit électrique simple (générateur, récepteur, conducteurs, isolants, interrupteur), symboles normalisés, montage en série et en dérivation, intensité (ampèremètre) et tension (voltmètre).',
    duration: '9 h',
    tags: ['Électricité', 'Circuit en série', 'Dérivation', 'Intensité', 'Tension'],
    objectives: [
      'Schématiser un circuit électrique avec les symboles normalisés et distinguer conducteurs et isolants.',
      'Comparer un circuit en série et un circuit en dérivation (avantages dans la maison).',
      'Mesurer l’intensité I (ampèremètre en série, en ampères A) et la tension U (voltmètre en dérivation, en volts V).'
    ],
    prerequisites: ['Notion d’énergie électrique au quotidien.'],
    diagram: 'electricCircuit',
    sections: [
      {
        id: 'sec-1',
        title: '1. Circuit électrique, conducteurs et sens du courant',
        paragraphs: [
          'Un circuit électrique est une boucle fermée comportant un générateur (pile, batterie, prise) et au moins un récepteur (lampe, moteur) reliés par des fils conducteurs (cuivre). Les métaux et l’eau salée sont conducteurs ; le plastique, le verre, le bois sec et l’air sont isolants.',
          'À l’extérieur du générateur, le courant électrique circule par convention de la borne positive (+) vers la borne négative (−).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Montage en série et montage en dérivation',
        paragraphs: [
          'Dans un circuit en série (une seule boucle), si une lampe grille ou est dévissée, tout le circuit s’éteint. Dans un circuit en dérivation (plusieurs boucles ou branches), chaque appareil fonctionne indépendamment : c’est le montage utilisé dans nos maisons !'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Intensité (A) et Tension (V)',
        table: {
          headers: ['Grandeur', 'Unité (symbole)', 'Appareil et branchement'],
          rows: [
            ['Intensité (I)', 'ampère (A) ou mA', 'Ampèremètre branché EN SÉRIE dans la boucle'],
            ['Tension (U)', 'volt (V)', 'Voltmètre branché EN DÉRIVATION (aux bornes du dipôle)']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q1', question: 'Comment se branche un voltmètre pour mesurer la tension aux bornes d’une lampe ?', options: ['En série', 'En dérivation (parallèle) aux bornes de la lampe', 'À la place du générateur', 'Hors du circuit'], correctIndex: 1, explanation: 'Le voltmètre se branche toujours en dérivation aux bornes du dipôle.' },
      { id: 'q2', question: 'Lequel de ces matériaux est un isolant électrique ?', options: ['Le cuivre', 'L’aluminium', 'Le plastique sec', 'Le fer'], correctIndex: 2, explanation: 'Le plastique sec ne laisse pas passer le courant électrique.' },
      { id: 'q3', question: 'Dans une maison, les lampes et prises sont branchées :', options: ['En série', 'En dérivation', 'Sans générateur', 'En court-circuit'], correctIndex: 1, explanation: 'En dérivation, chaque lampe reste allumée même si une autre est éteinte.' },
      { id: 'q4', question: 'Quel est le sens conventionnel du courant à l’extérieur d’une pile ?', options: ['De la borne − vers la borne +', 'De la borne + vers la borne −', 'Dans les deux sens en même temps', 'Il n’a pas de sens'], correctIndex: 1, explanation: 'Par convention, le courant sort par la borne + et revient à la borne −.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Circuit en série vs dérivation', statement: 'Deux lampes L1 et L2 sont branchées. Quand on dévisse L1, L2 reste allumée. Quel type de montage est-ce ?', solution: 'Un montage en dérivation (chaque lampe est dans sa propre branche).' },
      { id: 'ex2', title: 'Exercice 2 : Brancher les appareils', statement: 'On veut mesurer l’intensité qui traverse un moteur et la tension à ses bornes. Quel appareil met-on en série et lequel en dérivation ?', solution: 'Ampèremètre en série avec le moteur ; voltmètre en dérivation aux bornes du moteur.' },
      { id: 'ex3', title: 'Exercice 3 : Court-circuit', statement: 'Pourquoi est-il dangereux de relier directement les deux bornes + et − d’une pile par un fil de cuivre ?', solution: 'Cela crée un court-circuit : l’intensité devient très élevée, le fil chauffe fortement et risque de provoquer un incendie.' }
    ],
    memo: ['Courant : de + vers − ; Conducteurs (métaux) ≠ Isolants (plastique, verre, bois sec).', 'Ampèremètre (A) en série ; Voltmètre (V) en dérivation.'],
    lexicon: [
      { term: 'Court-circuit', def: 'Mise en contact directe des deux bornes d’un générateur ou d’un dipôle par un conducteur de très faible résistance.' }
    ]
  }),
  buildPcLesson({
    id: '4eme-pc-06-sources-recepteurs-lumiere',
    part: 'Partie 4 : Physique — Optique',
    chapter: 'P6 : Sources et récepteurs de lumière',
    title: 'P6. Sources et récepteurs de lumière',
    description: 'Sources primaires (Soleil, flamme, lampe) et objets diffusants (Lune, page de livre), récepteurs naturels (œil) et artificiels (cellule photovoltaïque, pellicule).',
    duration: '1 h',
    tags: ['Optique', 'Sources primaires', 'Objets diffusants', 'Récepteurs'],
    objectives: [
      'Distinguer une source primaire de lumière d’un objet diffusant (source secondaire).',
      'Expliquer comment l’œil voit un objet éclairé.',
      'Citer des récepteurs naturels et artificiels de lumière.'
    ],
    prerequisites: ['Notion simple de lumière et d’ombre.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Sources primaires et objets diffusants',
        paragraphs: [
          'Une source primaire produit et émet sa propre lumière : le Soleil, les étoiles, une bougie allumée, une lampe LED.',
          'Un objet diffusant (ou source secondaire) ne produit pas sa propre lumière mais renvoie dans toutes les directions une partie de la lumière qu’il reçoit : la Lune, les planètes, un mur blanc, un cahier.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Condition de visibilité d’un objet',
        paragraphs: [
          'Pour qu’un œil voie un objet, il faut que de la lumière issue de cet objet (produite ou diffusée) pénètre dans l’œil.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Les récepteurs de lumière',
        paragraphs: [
          'Un récepteur est sensible à la lumière : l’œil (récepteur naturel), la feuille verte (photosynthèse), la photorésistance, le panneau solaire photovoltaïque (qui transforme la lumière en électricité).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'La Lune qui brille la nuit est :', options: ['Une source primaire', 'Un objet diffusant (renvoie la lumière du Soleil)', 'Un récepteur électrique', 'Une étoile'], correctIndex: 1, explanation: 'La Lune ne produit pas de lumière : elle diffuse celle du Soleil.' },
      { id: 'q2', question: 'Lequel de ces éléments est une source primaire de lumière ?', options: ['Un miroir', 'Le Soleil', 'La Terre', 'Un tableau noir'], correctIndex: 1, explanation: 'Le Soleil produit sa propre lumière.' },
      { id: 'q3', question: 'Quel récepteur transforme directement la lumière du Soleil en électricité ?', options: ['Un panneau photovoltaïque', 'Un thermomètre', 'Une balance', 'Un miroir'], correctIndex: 0, explanation: 'Les cellules photovoltaïques produisent un courant électrique sous l’effet de la lumière.' },
      { id: 'q4', question: 'Pourquoi ne voit-on rien dans une pièce totalement obscure ?', options: ['L’œil est éteint', 'Aucune lumière ne parvient des objets jusqu’à notre œil', 'Les objets disparaissent', 'L’air bloque la vue'], correctIndex: 1, explanation: 'Sans lumière diffusée vers l’œil, aucune vision n’est possible.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Classer', statement: 'Classer en source primaire ou objet diffusant : flamme de bougie, écran de télévision allumé, planète Mars, mur éclairé.', solution: 'Sources primaires : flamme de bougie, écran allumé. Objets diffusants : Mars, mur éclairé.' },
      { id: 'ex2', title: 'Exercice 2 : Récepteurs', statement: 'Citer un récepteur naturel et un récepteur artificiel de lumière.', solution: 'Naturel : l’œil (ou la plante verte). Artificiel : panneau solaire photovoltaïque (ou capteur d’appareil photo).' },
      { id: 'ex3', title: 'Exercice 3 : Vision', statement: 'Expliquer pourquoi on voit une mangue posée sur une table en plein jour.', solution: 'La lumière du Soleil éclaire la mangue, qui diffuse une partie de cette lumière jusqu’à notre œil.' }
    ],
    memo: ['Source primaire (produit) ≠ Objet diffusant (renvoie, ex. : Lune).', 'Récepteurs : œil, plante verte, panneau photovoltaïque.'],
    lexicon: [
      { term: 'Objet diffusant', def: 'Objet qui renvoie dans toutes les directions une partie de la lumière qu’il reçoit.' }
    ]
  }),
  buildPcLesson({
    id: '4eme-pc-07-propagation-rectiligne',
    part: 'Partie 4 : Physique — Optique',
    chapter: 'P7 : Propagation rectiligne de la lumière',
    title: 'P7. Propagation rectiligne de la lumière',
    description: 'Principe de propagation rectiligne dans un milieu transparent et homogène, faisceaux et rayons lumineux, vitesse de la lumière (300 000 km/s), ombres (propre, portée, pénombre) et éclipses.',
    duration: '4 h',
    tags: ['Propagation rectiligne', 'Ombres', 'Éclipses', 'Vitesse lumière'],
    objectives: [
      'Énoncer le principe de propagation rectiligne de la lumière et tracer un rayon lumineux.',
      'Connaître la vitesse de la lumière dans le vide (c ≈ 300 000 km/s) et la notion d’année-lumière.',
      'Expliquer la formation des ombres (ombre propre, cône d’ombre, ombre portée) et des éclipses de Soleil et de Lune.'
    ],
    prerequisites: ['Savoir distinguer source et objet diffusant.'],
    diagram: 'lightPropagation',
    sections: [
      {
        id: 'sec-1',
        title: '1. Propagation rectiligne et vitesse de la lumière',
        paragraphs: [
          'Dans un milieu transparent et homogène (air, vide, eau pure), la lumière se propage en ligne droite : on la représente par un rayon lumineux (segment fléché).',
          'Dans le vide et dans l’air, la lumière voyage à une vitesse prodigieuse : c = 300 000 km/s (= 3 × 10^8 m/s). Elle met environ 8 minutes pour aller du Soleil à la Terre.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Ombres propre et portée',
        paragraphs: [
          'Un objet opaque éclairé par une source ponctuelle présente une face éclairée et une face sombre (ombre propre). Derrière l’objet se forme un cône d’ombre, et sur un écran placé derrière apparaît une tache sombre : l’ombre portée.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Éclipses de Soleil et de Lune',
        paragraphs: [
          'Une éclipse de Soleil se produit lorsque la Lune passe exactement entre le Soleil et la Terre (alignement Soleil – Lune – Terre) : l’ombre de la Lune tombe sur la Terre.',
          'Une éclipse de Lune se produit lorsque la Terre s’interpose entre le Soleil et la Lune (alignement Soleil – Terre – Lune) : la Lune entre dans le cône d’ombre de la Terre.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est la vitesse approximative de la lumière dans le vide ?', options: ['340 m/s', '3 000 km/s', '300 000 km/s', '30 km/s'], correctIndex: 2, explanation: 'c ≈ 300 000 km/s = 3 × 10^8 m/s.' },
      { id: 'q2', question: 'Lors d’une éclipse de Soleil, quel astre se trouve au milieu ?', options: ['La Terre', 'La Lune', 'Le Soleil', 'Mars'], correctIndex: 1, explanation: 'Alignement : Soleil — Lune — Terre.' },
      { id: 'q3', question: 'Comment appelle-t-on la tache sombre projetée par un objet opaque sur un mur ?', options: ['L’ombre propre', 'L’ombre portée', 'La réfraction', 'L’angle d’incidence'], correctIndex: 1, explanation: 'L’ombre portée est l’ombre projetée sur un écran/mur.' },
      { id: 'q4', question: 'Qu’est-ce qu’une année-lumière ?', options: ['Une durée de 365 jours', 'La distance parcourue par la lumière en un an', 'Une vitesse', 'Une lampe puissante'], correctIndex: 1, explanation: 'L’année-lumière est une unité de distance astronomique.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer une distance Soleil-Terre', statement: 'La lumière met 500 s pour aller du Soleil à la Terre à c = 300 000 km/s. Calculer la distance Soleil-Terre.', solution: 'd = c × t = 300 000 × 500 = 150 000 000 km (150 millions de km).' },
      { id: 'ex2', title: 'Exercice 2 : Éclipse de Lune', statement: 'Donner l’alignement des trois astres lors d’une éclipse de Lune.', solution: 'Soleil — Terre — Lune (la Terre projette son ombre sur la Lune).' },
      { id: 'ex3', title: 'Exercice 3 : Chambre noire', statement: 'Dans une chambre noire, pourquoi l’image d’une bougie sur le papier calque apparaît-elle renversée ?', solution: 'Parce que les rayons lumineux issus du haut et du bas de la flamme se croisent au petit trou en se propageant en ligne droite.' }
    ],
    memo: ['Milieu transparent et homogène → propagation rectiligne ; c = 300 000 km/s.', 'Éclipse Soleil : S – L – T ; Éclipse Lune : S – T – L.'],
    lexicon: [
      { term: 'Opaque', def: 'Se dit d’un corps qui ne se laisse pas traverser par la lumière.' }
    ]
  }),
  buildPcLesson({
    id: '4eme-pc-08-reflexion-refraction',
    part: 'Partie 4 : Physique — Optique',
    chapter: 'P8 : Réflexion et réfraction',
    title: 'P8. Réflexion et réfraction de la lumière',
    description: 'Lois de la réflexion sur un miroir plan (rayon incident, normale, rayon réfléchi, i = r) et découverte de la réfraction (changement de direction entre air et eau/verre).',
    duration: '2 h',
    tags: ['Réflexion', 'Miroir plan', 'Réfraction', 'Loi de Descartes'],
    objectives: [
      'Tracer le rayon réfléchi par un miroir plan en utilisant la normale et l’égalité i = r.',
      'Décrire la formation de l’image d’un objet dans un miroir plan (symétrique et virtuelle).',
      'Expliquer le phénomène de réfraction (bâton qui paraît brisé dans l’eau).'
    ],
    prerequisites: ['Savoir mesurer un angle au rapporteur et tracer une perpendiculaire.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. La réflexion sur un miroir plan',
        paragraphs: [
          'Un rayon incident frappe un miroir plan en un point d’incidence I. La droite perpendiculaire au miroir en I s’appelle la normale.',
          'L’angle d’incidence i (entre le rayon incident et la normale) est toujours égal à l’angle de réflexion r (entre la normale et le rayon réfléchi) : i = r.'
        ],
        formula: 'Loi de la réflexion : i = r   (angles mesurés par rapport à la normale !)'
      },
      {
        id: 'sec-2',
        title: '2. Image donnée par un miroir plan',
        paragraphs: [
          'L’image A’ d’un objet A dans un miroir plan est symétrique de A par rapport au plan du miroir : elle est de même taille, droite et virtuelle.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. La réfraction de la lumière',
        paragraphs: [
          'Lorsqu’un rayon lumineux passe obliquement d’un milieu transparent à un autre (par exemple de l’air à l’eau ou au verre), sa direction change brusquement à la surface de séparation : c’est la réfraction. C’est pourquoi un bâton plongé dans l’eau paraît brisé.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Un rayon arrive sur un miroir avec un angle d’incidence i = 35° par rapport à la normale. Quel est l’angle de réflexion r ?', options: ['55°', '35°', '70°', '90°'], correctIndex: 1, explanation: 'Par la loi de la réflexion, r = i = 35°.' },
      { id: 'q2', question: 'Comment s’appelle la droite perpendiculaire au miroir au point d’incidence ?', options: ['La tangente', 'La normale', 'L’hypoténuse', 'La réfraction'], correctIndex: 1, explanation: 'Les angles i et r sont toujours mesurés par rapport à la normale.' },
      { id: 'q3', question: 'Quel phénomène explique qu’une pièce au fond d’un bol d’eau paraisse plus proche qu’elle ne l’est ?', options: ['La réflexion totale', 'La réfraction de la lumière entre l’eau et l’air', 'L’ombre portée', 'La combustion'], correctIndex: 1, explanation: 'La déviation des rayons entre l’eau et l’air est la réfraction.' },
      { id: 'q4', question: 'Un rayon frappe un miroir en faisant un angle de 20° avec la surface du miroir. Combien vaut l’angle d’incidence i ?', options: ['20°', '70°', '40°', '90°'], correctIndex: 1, explanation: 'Attention : i se mesure depuis la normale, donc i = 90° - 20° = 70° !' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Angle d’incidence', statement: 'Un rayon lumineux fait un angle de 30° avec la surface d’un miroir plan. Calculer l’angle d’incidence i et l’angle de réflexion r.', solution: 'La normale est à 90° du miroir : i = 90° - 30° = 60°, et r = i = 60°.' },
      { id: 'ex2', title: 'Exercice 2 : Image dans un miroir', statement: 'Tu te tiens à 1,5 m devant un miroir plan. À quelle distance du miroir se trouve ton image ? Quelle distance te sépare de ton image ?', solution: 'L’image est symétrique, donc à 1,5 m derrière le miroir. Distance entre toi et ton image : 1,5 + 1,5 = 3 m.' },
      { id: 'ex3', title: 'Exercice 3 : Réfraction', statement: 'Dans quelle situation un rayon passant de l’air à l’eau n’est-il pas dévié ?', solution: 'Lorsqu’il arrive perpendiculairement à la surface (angle d’incidence i = 0°).' }
    ],
    memo: ['Réflexion : i = r (mesurés depuis la normale ⊥ au miroir).', 'Réfraction : déviation de la lumière en passant d’un milieu transparent à un autre (air ↔ eau).'],
    lexicon: [
      { term: 'Réfraction', def: 'Changement de direction d’un rayon lumineux lorsqu’il traverse la surface séparant deux milieux transparents différents.' }
    ]
  })
];
