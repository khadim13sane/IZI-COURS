/**
 * 6ème SVT — Programme complet (Lots 1 à 4 : Leçons 1 à 12).
 * Rédaction originale Daraji · Progression alignée sur Sama Cours
 * (https://samacours.com/programmes/6eme/svt) et Programme SVT CEM 2008.
 */

export const LESSONS_6EME_SVT = [
  {
    id: '6eme-svt-01-composantes-environnement',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Thème 1 — L’environnement',
    chapter: 'Thème 1 · Leçon 1',
    title: 'Les composantes de l’environnement',
    description: 'Milieu physique (eau, air, sol, roches), êtres vivants (plantes, animaux), sortie sur le terrain et herbier.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'environnement'],
    objectives: [
      'Distinguer les composantes vivantes (faune, flore) et non vivantes (milieu physique) d’un environnement.',
      'Identifier les besoins vitaux qui caractérisent un être vivant (naître, se nourrir, respirer, grandir, se reproduire, mourir).',
      'Préparer un compte rendu de sortie écologique et réaliser un herbier.'
    ],
    prerequisites: ['Observer la nature autour de son école ou de son quartier.'],
    sections: [
      {
        id: 'sec-6s1-comp',
        title: '1. Vivant et non-vivant autour de nous',
        paragraphs: [
          'Lors d’une sortie dans la cour du collège ou près d’une mare au Sénégal (comme au parc de Hann ou au Technopole de Dakar), on observe des baobabs, des manguiers, des lézards, des oiseaux, mais aussi du sable, de l’eau, des cailloux et de l’air.',
          'Tout environnement associe deux grands ensembles en interaction : les êtres vivants (la faune = animaux, la flore = végétaux, ainsi que les micro-organismes) et les éléments minéraux (non vivants) qui forment le milieu physique.'
        ],
        table: {
          headers: ['Composante', 'Exemples observés', 'Critères de reconnaissance'],
          rows: [
            ['Êtres vivants (animaux, végétaux, micro-organismes)', 'Chèvre, margouillat, manguier, herbe', 'Naissent, se nourrissent, respirent, grandissent, se reproduisent et meurent'],
            ['Milieu physique (non-vivant)', 'Eau, air, sol, roches, lumière, température', 'Ne respirent pas, ne grandissent pas, ne se reproduisent pas']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne classe pas un arbre dans le non-vivant sous prétexte qu’il ne marche pas : un végétal respire, se nourrit, grandit et se reproduit, c’est donc un être vivant !\n2) Le sol contient des racines et de petits animaux, mais la terre minérale (sable, cailloux) appartient au milieu physique.'
          }
        ]
      },
      {
        id: 'sec-6s1-sortie',
        title: '2. Observer sur le terrain : couches du sol et herbier',
        paragraphs: [
          'En observant une coupe de terrain dans un jardin, on distingue souvent trois niveaux : la couche superficielle sombre et riche en débris végétaux (litière et terre arable), une couche intermédiaire plus claire, et le sous-sol rocheux en profondeur.',
          'Pour conserver et étudier les végétaux récoltés lors d’une sortie écologique sans détruire la plante entière, on réalise un herbier.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Réaliser un herbier en sortie de terrain',
            body: '1) Récolte une feuille ou un petit rameau sans abîmer la plante.\n2) Fais-le sécher à plat entre deux feuilles de papier journal sous un livre lourd pendant une semaine.\n3) Colle-le sur une fiche cartonnée en notant : nom de la plante, lieu et date de récolte.'
          },
          {
            type: 'exemple',
            title: 'Exemple d’observation — Sortie près d’un marigot',
            body: 'Au bord d’un marigot en Casamance, on relève : eau douce et vase (milieu physique) ; palétuviers et nénuphars (flore) ; crabes violonistes, tilapias et hérons (faune).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6s1-1', question: 'Lequel de ces éléments appartient au milieu physique (non-vivant) ?', options: ['Le manguier', 'Le sol sableux', 'Le criquet'], correctIndex: 1, explanation: 'Le sol, l’eau, l’air et les roches forment le milieu physique non vivant.' },
      { id: 'q-6s1-2', question: 'Quel critère prouve qu’un arbre est un être vivant ?', options: ['Il est immobile', 'Il grandit, respire, se nourrit et se reproduit', 'Il a des branches'], correctIndex: 1, explanation: 'Les fonctions vitales (nutrition, respiration, croissance, reproduction) caractérisent le vivant.' },
      { id: 'q-6s1-3', question: 'À quoi sert un herbier ?', options: ['À conserver des plantes séchées et étiquetées pour les étudier', 'À élever des poissons', 'À mesurer la température'], correctIndex: 0, explanation: 'Un herbier est une collection de plantes séchées, identifiées et datées.' },
      { id: 'q-6s1-4', question: 'Dans un écosystème, l’eau et l’air font partie :', options: ['De la faune', 'De la flore', 'Des éléments minéraux du milieu'], correctIndex: 2, explanation: 'La faune (animaux) et la flore (végétaux) sont le vivant ; l’eau et l’air sont des composantes minérales.' }
    ],
    exercises: [
      { id: 'ex-6s1-1', title: 'Exercice 1 — Trier vivant et non-vivant', statement: 'Classe ces éléments en « êtres vivants » ou « milieu physique » : eau du puits, tisserin, roche basaltique, cocotier, air, fourmi.', solution: '• Êtres vivants : tisserin, cocotier, fourmi.\n• Milieu physique : eau du puits, roche basaltique, air.' },
      { id: 'ex-6s1-2', title: 'Exercice 2 — Justifier', statement: 'Une voiture consomme du carburant et se déplace. Est-elle un être vivant ? Explique.', solution: 'Non : une voiture est fabriquée par l’Homme ; elle ne naît pas, ne grandit pas et ne se reproduit pas.' },
      { id: 'ex-6s1-3', title: 'Exercice 3 — Compte rendu de sortie', statement: 'Cite 3 informations indispensables à noter sur l’étiquette d’une plante d’herbier.', solution: '1) Le nom de la plante ; 2) Le lieu de récolte ; 3) La date de récolte (et le nom de l’élève).' }
    ],
    memo: ['Environnement = Êtres vivants (faune + flore) + Milieu physique (eau, air, sol, roches).'],
    lexicon: [{ term: 'Faune / Flore', def: 'Ensemble des animaux / ensemble des végétaux d’un milieu.' }]
  },

  {
    id: '6eme-svt-02-classification-repartition',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Thème 1 — L’environnement',
    chapter: 'Thème 1 · Leçon 2',
    title: 'Classification et répartition des êtres vivants',
    description: 'Plantes à fleurs / sans fleurs, animaux vertébrés / invertébrés et facteurs de répartition (eau, lumière, température, sol).',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'classification'],
    objectives: [
      'Classer les animaux en vertébrés (5 classes) et invertébrés.',
      'Distinguer les plantes à fleurs des plantes sans fleurs.',
      'Expliquer comment l’eau, la lumière, la température et le sol influencent la répartition des êtres vivants.'
    ],
    prerequisites: ['Distinguer animal, végétal et milieu physique (Leçon 1).'],
    sections: [
      {
        id: 'sec-6s2-class',
        title: '1. Classification simple des animaux et des végétaux',
        paragraphs: [
          'Pour s’y retrouver parmi des millions d’espèces, les biologistes classent les êtres vivants selon des caractères communs observables (présence d’une colonne vertébrale, de poils, de plumes, de fleurs ou de graines).',
          'Chez les végétaux, on distingue les plantes à fleurs (qui produisent des graines, comme le manguier, le mil ou l’arachide) des plantes sans fleurs (qui se reproduisent par des spores, comme les fougères, les mousses et les algues).'
        ],
        table: {
          headers: ['Grand groupe', 'Critère principal', 'Exemples'],
          rows: [
            ['Vertébrés', 'Possèdent une colonne vertébrale', 'Poissons (thiof), Amphibiens (grenouille), Reptiles (margouillat), Oiseaux (pélican), Mammifères (mouton)'],
            ['Invertébrés', 'Ne possèdent pas de colonne vertébrale', 'Insectes (criquet), araignées, escargots, vers de terre'],
            ['Plantes à fleurs / sans fleurs', 'Produisent des graines (à fleurs) ou des spores (sans fleurs)', 'Manguier, mil (à fleurs) ; fougères, mousses (sans fleurs)']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) La chauve-souris vole, mais ce n’est PAS un oiseau : elle a des poils et allaite ses petits, c’est un mammifère.\n2) Le dauphin et la baleine vivent dans l’eau, mais ce sont des mammifères (ils respirent l’air avec des poumons et allaitent), pas des poissons.'
          }
        ]
      },
      {
        id: 'sec-6s2-repart',
        title: '2. Répartition des êtres vivants et expérience simple',
        paragraphs: [
          'Les êtres vivants ne sont pas répartis au hasard sur la Terre ni au Sénégal : leur présence dépend des facteurs du milieu physique (eau/humidité, lumière, température, nature du sol).',
          'En classe, on peut tester facilement l’influence d’un facteur avec une boîte à choix : on place des cloportes ou des vers de terre au milieu d’une boîte dont une moitié est sèche et éclairée, et l’autre moitié est humide et sombre. Au bout de quelques minutes, ils se regroupent du côté humide et sombre.'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Exemple au Sénégal — Nord sec vs Sud humide',
            body: 'Au Ferlo (climat sahélien sec), on trouve des acacias adaptés à la sécheresse ; en Casamance (climat plus pluvieux), la forêt est dense et les palétuviers peuplent les eaux saumâtres des bolongs.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6s2-1', question: 'Quel animal est un invertébré ?', options: ['Le serpent', 'Le criquet', 'Le pigeon'], correctIndex: 1, explanation: 'Le criquet est un insecte : il n’a pas de colonne vertébrale.' },
      { id: 'q-6s2-2', question: 'À quelle classe de vertébrés appartient la chauve-souris ?', options: ['Oiseaux', 'Mammifères', 'Reptiles'], correctIndex: 1, explanation: 'La chauve-souris a des poils et allaite ses petits : c’est un mammifère.' },
      { id: 'q-6s2-3', question: 'Pourquoi trouve-t-on des cloportes sous les pierres humides plutôt qu’en plein soleil ?', options: ['Ils recherchent l’humidité et fuient la forte lumière', 'Ils mangent des cailloux', 'Ils volent la nuit'], correctIndex: 0, explanation: 'L’humidité et la lumière sont des facteurs physiques de répartition.' },
      { id: 'q-6s2-4', question: 'Quelle plante est une plante sans fleurs ?', options: ['Le baobab', 'La fougère', 'L’arachide'], correctIndex: 1, explanation: 'Les fougères et les mousses se reproduisent sans fleurs ni graines.' }
    ],
    exercises: [
      { id: 'ex-6s2-1', title: 'Exercice 1 — Classer des animaux', statement: 'Classe ces animaux en vertébrés (précise la classe) ou invertébrés : tilapia, fourmi, caméléon, aigle, vache.', solution: 'Vertébrés : tilapia (poisson), caméléon (reptile), aigle (oiseau), vache (mammifère). Invertébré : fourmi (insecte).' },
      { id: 'ex-6s2-2', title: 'Exercice 2 — Facteurs du milieu', statement: 'Au Sénégal, pourquoi la végétation est-elle beaucoup plus dense en Casamance que dans le Ferlo ?', solution: 'Parce que les précipitations (disponibilité en eau) sont beaucoup plus abondantes en Casamance qu’au Ferlo.' },
      { id: 'ex-6s2-3', title: 'Exercice 3 — Expérience simple', statement: 'On place des vers de terre dans une boîte moitié sèche, moitié humide. Où vont-ils se regrouper ? Quel facteur est testé ?', solution: 'Ils se regroupent du côté humide. Le facteur testé est l’eau (humidité).' }
    ],
    memo: ['Vertébrés = colonne vertébrale (5 classes : poissons, amphibiens, reptiles, oiseaux, mammifères).'],
    lexicon: [{ term: 'Vertébré', def: 'Animal possédant un squelette interne avec une colonne vertébrale.' }]
  },

  {
    id: '6eme-svt-03-relations-environnement',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Thème 1 — L’environnement',
    chapter: 'Thème 1 · Leçon 3',
    title: 'Les relations dans l’environnement',
    description: 'Prédation, parasitisme, symbiose, commensalisme, chaînes alimentaires et actions de l’Homme.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'ecologie'],
    objectives: [
      'Identifier les principales relations alimentaires (chaîne alimentaire : producteur, consommateurs).',
      'Distinguer prédation, parasitisme, commensalisme et symbiose.',
      'Évaluer les actions positives et négatives de l’Homme sur son environnement.'
    ],
    prerequisites: ['Connaître les principaux groupes d’êtres vivants (Leçon 2).'],
    sections: [
      {
        id: 'sec-6s3-rel',
        title: '1. Relations entre êtres vivants et chaînes alimentaires',
        diagram: 'foodChain',
        paragraphs: [
          'Dans un même milieu (savane du Niokolo-Koba, champ de mil ou mare), les êtres vivants dépendent les uns des autres pour se nourrir, se protéger ou se reproduire.',
          'Une chaîne alimentaire représente qui mange qui : chaque flèche (→) signifie « est mangé par ». Le premier maillon est toujours un végétal chlorophyllien (producteur), suivi d’un végétarien (consommateur 1), puis de carnivores (consommateurs 2, 3…).'
        ],
        formula: 'Herbe (producteur) → Criquet (consommateur 1) → Lézard (consommateur 2) → Rapace',
        table: {
          headers: ['Relation', 'Effet sur les 2 espèces', 'Exemple'],
          rows: [
            ['Prédation', 'Le prédateur tue et mange la proie', 'Le lion chasse l’antilope'],
            ['Parasitisme', 'Le parasite vit aux dépens de l’hôte sans le tuer tout de suite', 'Le moustique ou la tique sur une vache'],
            ['Commensalisme', 'Un profite sans nuire à l’autre', 'Le pique-bœuf qui mange les insectes près du troupeau'],
            ['Symbiose', 'Bénéfice réciproque obligatoire', 'Bactéries fixatrices d’azote sur les racines d’arachide']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'N’inverse pas le sens des flèches dans une chaîne alimentaire ! La flèche A → B ne veut pas dire « A mange B », mais « A est mangé par B » (elle indique le trajet de la nourriture).'
          }
        ]
      },
      {
        id: 'sec-6s3-homme',
        title: '2. Réseaux alimentaires et actions de l’Homme',
        paragraphs: [
          'Dans la nature, plusieurs chaînes alimentaires se croisent et forment un réseau alimentaire (trophique). Si un maillon disparaît (par exemple les grenouilles d’une mare), les insectes pullulent et les hérons manquent de nourriture.',
          'L’Homme agit sur ces équilibres : négativement par les feux de brousse, la déforestation ou la pollution plastique des plages ; positivement par le reboisement (Grande Muraille Verte), le tri des déchets et la protection des parcs nationaux (Djoudj, Niokolo-Koba).'
        ]
      }
    ],
    quiz: [
      { id: 'q-6s3-1', question: 'Dans une chaîne alimentaire, que signifie la flèche « A → B » ?', options: ['A mange B', 'A est mangé par B', 'A aide B'], correctIndex: 1, explanation: 'La flèche indique le sens de la matière : A est mangé par B.' },
      { id: 'q-6s3-2', question: 'Quel est toujours le premier maillon d’une chaîne alimentaire ?', options: ['Un carnivore', 'Un végétal vert (producteur)', 'Un insecte'], correctIndex: 1, explanation: 'Les végétaux chlorophylliens produisent leur matière à partir d’éléments minéraux.' },
      { id: 'q-6s3-3', question: 'Lorsque deux espèces s’entraident et que chacune en tire profit, c’est :', options: ['La prédation', 'La symbiose', 'Le parasitisme'], correctIndex: 1, explanation: 'La symbiose est une association à bénéfice mutuel.' },
      { id: 'q-6s3-4', question: 'Quelle action humaine protège l’environnement ?', options: ['Les feux de brousse', 'Le reboisement', 'Le rejet de déchets plastiques dans la mer'], correctIndex: 1, explanation: 'Planter des arbres (reboisement) protège les sols et la biodiversité.' }
    ],
    exercises: [
      { id: 'ex-6s3-1', title: 'Exercice 1 — Construire une chaîne alimentaire', statement: 'Remets dans l’ordre pour former une chaîne alimentaire : martin-pêcheur, algue verte, petit poisson.', solution: 'Algue verte → Petit poisson → Martin-pêcheur.' },
      { id: 'ex-6s3-2', title: 'Exercice 2 — Reconnaître la relation', statement: 'Le ver ascaris vit dans l’intestin de l’Homme et lui prend des nutriments. De quelle relation s’agit-il ?', solution: 'C’est du parasitisme (l’ascaris est un parasite).' },
      { id: 'ex-6s3-3', title: 'Exercice 3 — Actions de l’Homme', statement: 'Cite deux actions néfastes et deux actions utiles de l’Homme sur l’environnement au Sénégal.', solution: 'Néfastes : déforestation / feux de brousse, pollution des plages. Utiles : reboisement (Grande Muraille Verte), création de parcs protégés (Djoudj, Niokolo-Koba).' }
    ],
    memo: ['Chaîne alimentaire : Producteur (végétal) → Consommateur 1 → Consommateur 2…', 'Flèche → signifie « est mangé par ».'],
    lexicon: [{ term: 'Producteur', def: 'Végétal chlorophyllien capable de fabriquer sa propre matière organique.' }]
  },

  {
    id: '6eme-svt-04-vegetaux-chlorophylliens',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Thème 2 — La production d’aliments',
    chapter: 'Thème 2 · Leçon 4',
    title: 'La production d’aliments par les végétaux chlorophylliens',
    description: 'Besoins des plantes vertes (eau, sels minéraux, CO₂, lumière, chlorophylle), expériences à l’eau iodée et autotrophie.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'photosynthese'],
    objectives: [
      'Citer les conditions nécessaires à la fabrication d’amidon (matière organique) par les plantes vertes.',
      'Interpréter une expérience de mise en évidence de l’amidon à l’eau iodée.',
      'Distinguer un organisme autotrophe d’un organisme hétérotrophe.'
    ],
    prerequisites: ['Connaître la notion de producteur (Leçon 3).'],
    sections: [
      {
        id: 'sec-6s4-exp',
        title: '1. Conditions de production de matière organique (photosynthèse)',
        paragraphs: [
          'Contrairement aux animaux qui doivent manger d’autres êtres vivants, les plantes vertes fabriquent elles-mêmes leur nourriture (matière organique comme l’amidon) : elles sont dites autotrophes et jouent le rôle de producteurs à la base des chaînes alimentaires.',
          'Grâce au pigment vert de leurs feuilles (la chlorophylle) et à la lumière du soleil, elles transforment l’eau et les sels minéraux (puisés dans le sol par les racines) ainsi que le dioxyde de carbone (CO₂ absorbé dans l’air) en matière organique, tout en rejetant du dioxygène (O₂).'
        ],
        formula: 'Eau + Sels minéraux + CO₂  —(Lumière + Chlorophylle)→  Matière organique (amidon) + O₂',
        callouts: [
          {
            type: 'definition',
            title: 'Autotrophie et hétérotrophie',
            body: '• Autotrophe : être vivant (plante verte) capable de fabriquer sa propre matière organique à partir d’éléments uniquement minéraux.\n• Hétérotrophe : être vivant (animal, champignon) qui doit consommer la matière organique d’autres êtres vivants.'
          }
        ]
      },
      {
        id: 'sec-6s4-protocoles',
        title: '2. Expériences de mise en évidence et interprétation',
        paragraphs: [
          'Pour prouver scientifiquement qu’un facteur (lumière, eau, CO₂ ou chlorophylle) est indispensable, on réalise toujours deux montages identiques : un montage témoin (qui possède tous les facteurs) et un montage test où l’on supprime un seul facteur.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Expérience témoin à l’eau iodée (rôle de la lumière)',
            body: 'On place un cache noir sur la moitié d’une feuille exposée au soleil pendant quelques heures, puis on la décolore à l’alcool chaud et on verse de l’eau iodée (jaune-brun).\n• Observation : la partie éclairée devient bleu-violet foncé (présence d’amidon) ; la partie cachée reste jaune (pas d’amidon).\n• Conclusion : la lumière est indispensable à la fabrication d’amidon.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Les plantes vertes ne « mangent » pas de terre : elles absorbent de l’eau et des sels minéraux dissous par les poils absorbants des racines.\n2) Ne confonds pas le gaz absorbé pour la photosynthèse (CO₂) et le gaz rejeté à la lumière (O₂).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6s4-1', question: 'Quel réactif colore l’amidon en bleu-violet foncé ?', options: ['L’eau de chaux', 'L’eau iodée', 'Le vinaigre'], correctIndex: 1, explanation: 'L’eau iodée est le réactif caractéristique de l’amidon.' },
      { id: 'q-6s4-2', question: 'Quel gaz de l’air est absorbé par la plante verte pour fabriquer sa matière organique ?', options: ['Le dioxyde de carbone (CO₂)', 'L’azote', 'Le butane'], correctIndex: 0, explanation: 'La plante absorbe le CO₂ et rejette du dioxygène à la lumière.' },
      { id: 'q-6s4-3', question: 'Une chèvre qui broute de l’herbe est un organisme :', options: ['Autotrophe', 'Hétérotrophe', 'Chlorophyllien'], correctIndex: 1, explanation: 'Les animaux ne fabriquent pas leur matière à partir du minéral seul : ils sont hétérotrophes.' },
      { id: 'q-6s4-4', question: 'Où la plante puise-t-elle l’eau et les sels minéraux ?', options: ['Dans le sol par ses racines', 'Dans le ciel par ses fleurs', 'Par son écorce'], correctIndex: 0, explanation: 'Les poils absorbants des racines puisent l’eau et les sels minéraux du sol.' }
    ],
    exercises: [
      { id: 'ex-6s4-1', title: 'Exercice 1 — Analyser une expérience', statement: 'Deux plantes vertes identiques sont placées au soleil : la plante A reçoit de l’eau, la plante B n’est pas arrosée pendant 15 jours. Que va-t-il se passer ?', solution: 'La plante B se fane et meurt car l’eau est indispensable à la vie et à la photosynthèse de la plante.' },
      { id: 'ex-6s4-2', title: 'Exercice 2 — Autotrophe ou hétérotrophe ?', statement: 'Classe : manguier, lion, mil, champignon.', solution: 'Autotrophes : manguier, mil. Hétérotrophes : lion, champignon (pas de chlorophylle).' },
      { id: 'ex-6s4-3', title: 'Exercice 3 — Schéma bilan', statement: 'Cite les 5 éléments indispensables pour qu’une feuille fabrique de l’amidon.', solution: '1) Eau ; 2) Sels minéraux ; 3) CO₂ ; 4) Lumière ; 5) Chlorophylle.' }
    ],
    memo: ['Plante verte = autotrophe (eau + sels minéraux + CO₂ + lumière + chlorophylle → amidon + O₂).', 'Eau iodée + amidon → coloration bleu-violet.'],
    lexicon: [{ term: 'Chlorophylle', def: 'Pigment vert des feuilles qui capte l’énergie lumineuse.' }]
  },

  {
    id: '6eme-svt-05-amelioration-production',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Thème 2 — La production d’aliments',
    chapter: 'Thème 2 · Leçon 5',
    title: 'L’amélioration de la production d’aliments par les animaux et les végétaux',
    description: 'Élevage traditionnel et moderne, engrais, irrigation, jachère, sélection et amélioration du rendement.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'agriculture'],
    objectives: [
      'Comparer les méthodes traditionnelles et modernes d’élevage et de culture au Sénégal.',
      'Expliquer le rôle des engrais (organiques et minéraux), de l’irrigation et de la jachère.',
      'Comprendre la notion de rendement agricole.'
    ],
    prerequisites: ['Connaître les besoins nutritifs des plantes (Leçon 4).'],
    sections: [
      {
        id: 'sec-6s5-tech',
        title: '1. Améliorer les récoltes agricoles',
        paragraphs: [
          'Au Sénégal, les rendements de l’agriculture pluviale traditionnelle restent parfois faibles lorsque les pluies sont irrégulières ou que les sols s’appauvrissent. Pour augmenter le rendement (quantité récoltée par hectare) tout en protégeant la terre, on agit sur l’eau, les sels minéraux et le choix des semences.',
          'L’usage raisonné des engrais (fumier, compost organique ou engrais minéraux NPK), l’irrigation en saison sèche (Niayes, vallée du fleuve Sénégal), la jachère et la rotation des cultures (alterner mil et arachide) permettent de maintenir la fertilité du sol.'
        ],
        table: {
          headers: ['Technique', 'Action sur la plante ou l’animal', 'Exemple au Sénégal'],
          rows: [
            ['Irrigation', 'Apporte l’eau manquante en saison sèche', 'Périmètres irrigués de la vallée du fleuve Sénégal'],
            ['Engrais (fumier, compost, NPK)', 'Enrichit le sol en sels minéraux', 'Fumure organique dans le Bassin arachidier'],
            ['Jachère / Rotation', 'Laisse reposer le sol pour qu’il retrouve sa fertilité', 'Alterner mil et arachide'],
            ['Élevage moderne', 'Soins vétérinaires, alimentation équilibrée, sélection', 'Fermes laitières et aviculture autour de Dakar']
          ]
        }
      },
      {
        id: 'sec-6s5-elevage',
        title: '2. Élevage traditionnel vs élevage moderne et précautions',
        paragraphs: [
          'Dans l’élevage extensif traditionnel, les troupeaux parcourent de longues distances à la recherche d’herbe et d’eau, ce qui donne souvent des animaux maigres et exposés aux maladies. Dans l’élevage intensif ou semi-intensif moderne, les animaux reçoivent un abri propre, des vaccins, une ration alimentaire équilibrée et sont sélectionnés pour leur production (lait, viande, œufs).'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes et précautions écologiques',
            body: '1) Trop d’engrais chimiques ne donne pas de meilleures récoltes : cela brûle les racines et pollue les nappes d’eau.\n2) Le compost et le fumier naturel nourrissent la plante tout en améliorant la structure du sol.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6s5-1', question: 'À quoi servent les engrais apportés au sol ?', options: ['À enrichir le sol en sels minéraux', 'À assécher la terre', 'À supprimer la lumière'], correctIndex: 0, explanation: 'Les engrais fournissent les sels minéraux dont les cultures ont besoin.' },
      { id: 'q-6s5-2', question: 'Qu’est-ce que la jachère ?', options: ['Laisser une terre au repos sans la cultiver pendant un temps', 'Brûler toute une forêt', 'Arroser tous les jours'], correctIndex: 0, explanation: 'La jachère permet au sol de reconstituer naturellement sa fertilité.' },
      { id: 'q-6s5-3', question: 'Quel avantage présente l’élevage moderne par rapport à l’élevage extensif ?', options: ['Meilleur suivi sanitaire et alimentation contrôlée', 'Aucun besoin d’eau', 'Aucune surveillance'], correctIndex: 0, explanation: 'La vaccination, l’alimentation et l’abri augmentent la production.' },
      { id: 'q-6s5-4', question: 'Le rendement d’un champ de mil se mesure souvent en :', options: ['Kilogrammes ou tonnes par hectare', 'Degrés Celsius', 'Litres par seconde'], correctIndex: 0, explanation: 'Le rendement rapporte la masse récoltée à la surface cultivée.' }
    ],
    exercises: [
      { id: 'ex-6s5-1', title: 'Exercice 1 — Comparer deux parcelles', statement: 'Un cultivateur obtient 800 kg d’arachides sur un champ de 1 ha sans engrais, et 1 400 kg sur un champ identique avec compost et semences sélectionnées. Explique la différence.', solution: 'Le compost apporte des sels minéraux et les semences sélectionnées résistent mieux : cela augmente le rendement.' },
      { id: 'ex-6s5-2', title: 'Exercice 2 — Rôle de l’irrigation', statement: 'Pourquoi l’irrigation permet-elle de cultiver des légumes (oignons, tomates) même pendant la saison sèche dans les Niayes ?', solution: 'Parce qu’elle compense l’absence de pluie en fournissant l’eau nécessaire aux plantes.' },
      { id: 'ex-6s5-3', title: 'Exercice 3 — Précaution', statement: 'Pourquoi faut-il éviter de mettre trop d’engrais chimiques dans un champ ?', solution: 'Un excès d’engrais chimiques peut polluer les nappes d’eau et abîmer le sol.' }
    ],
    memo: ['Amélioration agricole : eau (irrigation) + minéraux (engrais/compost) + repos du sol (jachère/rotation) + sélection.'],
    lexicon: [{ term: 'Rendement', def: 'Quantité de produit agricole obtenue par unité de surface (ou par animal).' }]
  },

  {
    id: '6eme-svt-06-deplacement-animaux',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Thème 3 — La fonction de relation : le déplacement',
    chapter: 'Thème 3 · Leçon 6',
    title: 'Déplacement chez les animaux : adaptation aux différents milieux',
    description: 'Déplacement terrestre, aquatique et aérien, organisation du membre locomoteur et notion d’adaptation.',
    duration: '10 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'deplacement'],
    objectives: [
      'Décrire les modes de déplacement en milieu terrestre (marche, course, saut, reptation), aquatique (nage) et aérien (vol).',
      'Expliquer comment les organes locomoteurs sont adaptés à chaque milieu.',
      'Identifier le rôle des os, des articulations et des muscles dans le mouvement.'
    ],
    prerequisites: ['Connaître les grands groupes d’animaux (Leçon 2).'],
    sections: [
      {
        id: 'sec-6s6-adapt',
        title: '1. Des organes adaptés à chaque milieu de vie',
        paragraphs: [
          'Pour chercher leur nourriture, fuir un prédateur ou retrouver un partenaire, les animaux se déplacent. Chaque espèce possède des organes locomoteurs dont la forme et la taille sont adaptées à son milieu : appui sur le sol ferme, appui sur l’eau ou appui sur l’air.',
          'Par exemple, le thiof possède un corps fuselé et des nageoires souples pour fendre l’eau, le pélican a de grandes ailes portantes et des pattes palmées, tandis que la gazelle a de longues pattes musclées terminées par des sabots pour courir vite.'
        ],
        table: {
          headers: ['Milieu', 'Modes de déplacement', 'Adaptations observées'],
          rows: [
            ['Terrestre', 'Marche, course, saut, reptation', 'Pattes musclées (saut du criquet/grenouille), sabots pour la course (antilope), corps souple (serpent)'],
            ['Aquatique', 'Nage', 'Corps fuselé hydrodynamique, nageoires (poisson) ou pattes palmées (canard, grenouille)'],
            ['Aérien', 'Vol (battu ou plané)', 'Ailes larges et légères (plumes de l’oiseau, membrane de la chauve-souris), os creux légers']
          ]
        }
      },
      {
        id: 'sec-6s6-mecanisme',
        title: '2. Rôle des os, des articulations, des muscles et du système nerveux',
        paragraphs: [
          'Un déplacement n’est pas dû au hasard : le système nerveux (cerveau et nerfs) commande les muscles. Lorsqu’un muscle se contracte (il se raccourcit et durcit), il tire sur les os grâce aux tendons et fait pivoter le membre autour d’une articulation (comme la charnière d’une porte).',
          'Sur un membre en flexion (comme ton bras qui se plie), deux muscles travaillent en sens inverse (muscles antagonistes) : quand le biceps se contracte, le triceps se relâche.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Un muscle ne « pousse » jamais un os : il ne peut que tirer en se contractant ! C’est pourquoi il faut toujours deux muscles opposés pour plier puis tendre un membre.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6s6-1', question: 'Quel caractère aide un poisson à glisser facilement dans l’eau ?', options: ['Un corps fuselé et des nageoires', 'Des sabots', 'Des plumes'], correctIndex: 0, explanation: 'La forme fuselée réduit la résistance de l’eau et les nageoires assurent la propulsion.' },
      { id: 'q-6s6-2', question: 'Quelle particularité des pattes postérieures permet à la grenouille ou au criquet de sauter loin ?', options: ['Des pattes longues et repliées en Z', 'Des nageoires dorsales', 'Des ailes'], correctIndex: 0, explanation: 'Les pattes postérieures longues et musclées se détendent comme un ressort.' },
      { id: 'q-6s6-3', question: 'Qu’est-ce qui relie deux os et permet le mouvement ?', options: ['Une articulation', 'Une feuille', 'Une écaille'], correctIndex: 0, explanation: 'Les articulations permettent aux os de bouger les uns par rapport aux autres.' },
      { id: 'q-6s6-4', question: 'L’adaptation au vol chez l’oiseau est favorisée par :', options: ['Des ailes, des plumes et des os légers', 'Des pattes palmées lourdes', 'Une carapace'], correctIndex: 0, explanation: 'Ailes larges et squelette léger facilitent le vol.' }
    ],
    exercises: [
      { id: 'ex-6s6-1', title: 'Exercice 1 — Associer animal et adaptation', statement: 'Associe chaque animal à son adaptation : thiof, pélican, cheval.', solution: 'Thiof → corps fuselé et nageoires (nage). Pélican → ailes (vol) et pattes palmées (nage). Cheval → longues pattes terminées par un sabot (course).' },
      { id: 'ex-6s6-2', title: 'Exercice 2 — Rôle des muscles', statement: 'Explique en deux phrases comment ton bras se plie quand tu soulèves ton cartable.', solution: 'Le muscle biceps se contracte (raccourcit) et tire sur l’os de l’avant-bras, qui pivote au niveau de l’articulation du coude.' },
      { id: 'ex-6s6-3', title: 'Exercice 3 — Milieu et forme', statement: 'Pourquoi la grenouille peut-elle se déplacer à la fois sur terre et dans l’eau ?', solution: 'Sur terre, ses longues pattes arrière lui permettent de sauter ; dans l’eau, ses doigts palmés forment une rame efficace pour nager.' }
    ],
    memo: ['Adaptation = accord entre la forme des organes locomoteurs et le milieu de vie (terre, eau, air).'],
    lexicon: [{ term: 'Adaptation', def: 'Caractéristique qui permet à un être vivant d’être efficace dans son milieu.' }]
  },

  {
    id: '6eme-svt-07-cellule-division',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Thème 4 — La reproduction : produire de nouvelles plantes',
    chapter: 'Thème 4 · Leçon 7',
    title: 'Introduction aux notions de cellule et de division cellulaire',
    description: 'Utilisation du microscope, cellule végétale et cellule animale, division binaire et bourgeonnement.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'cellule'],
    objectives: [
      'Connaître les parties essentielles d’un microscope optique.',
      'Comparer une cellule animale et une cellule végétale (membrane, cytoplasme, noyau, paroi).',
      'Expliquer comment les cellules se multiplient (division binaire, bourgeonnement).'
    ],
    prerequisites: ['Connaître la distinction entre être vivant et non-vivant (Leçon 1).'],
    sections: [
      {
        id: 'sec-6s7-cell',
        title: '1. La cellule : l’unité de base du vivant',
        diagram: 'cellSchema',
        paragraphs: [
          'En observant au microscope optique un fin morceau de peau interne d’oignon coloré à l’eau iodée ou un frottis de l’intérieur de la joue, on découvre que tous les êtres vivants sont constitués de minuscules « briques » appelées cellules.',
          'Les êtres vivants formés d’une seule cellule sont dits unicellulaires (bactéries, levures, amibes) ; ceux formés de milliards de cellules sont dits pluricellulaires (baobab, manguier, élève, poisson).'
        ],
        table: {
          headers: ['Élément de la cellule', 'Cellule animale', 'Cellule végétale (ex. oignon)'],
          rows: [
            ['Membrane plasmique', 'Oui (souple)', 'Oui, doublée d’une paroi rigide'],
            ['Cytoplasme', 'Oui', 'Oui (avec grande vacuole)'],
            ['Noyau', 'Oui', 'Oui']
          ]
        }
      },
      {
        id: 'sec-6s7-div',
        title: '2. Microscope et multiplication des cellules',
        paragraphs: [
          'Un microscope optique grossit l’image grâce à deux lentilles : l’oculaire (où l’on place l’œil) et l’objectif (près de la lame). Le grossissement total vaut : Grossissement oculaire × Grossissement objectif.',
          'Une cellule ne naît pas de rien : elle provient toujours de la division d’une cellule mère qui donne deux cellules filles. C’est ainsi qu’un être vivant grandit ou cicatrise une blessure.'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Division binaire et bourgeonnement',
            body: '• Division binaire : chez les bactéries et l’amibe, la cellule mère s’allonge puis se coupe en deux cellules filles identiques.\n• Bourgeonnement : chez la levure de boulanger, une petite bosse (bourgeon) apparaît sur la cellule mère, grandit et se détache.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne règle jamais la mise au point en descendant brutalement l’objectif vers la lame : tu risques de casser la lamelle !\n2) Le grossissement total se calcule par une MULTIPLICATION (oculaire × objectif), pas une addition.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6s7-1', question: 'Quels sont les 3 éléments communs à toute cellule animale ou végétale ?', options: ['Membrane, cytoplasme, noyau', 'Racine, tige, feuille', 'Aile, patte, bec'], correctIndex: 0, explanation: 'Toute cellule eucaryote possède une membrane, du cytoplasme et un noyau.' },
      { id: 'q-6s7-2', question: 'Quel élément supplémentaire entoure la cellule végétale et lui donne une forme géométrique ?', options: ['La paroi rigide', 'La nageoire', 'La coquille'], correctIndex: 0, explanation: 'La paroi cellulosique rigidifie la cellule végétale.' },
      { id: 'q-6s7-3', question: 'Quel appareil permet d’observer des cellules invisibles à l’œil nu ?', options: ['Le microscope', 'Le rapporteur', 'La balance'], correctIndex: 0, explanation: 'Le microscope grossit les objets microscopiques.' },
      { id: 'q-6s7-4', question: 'Comment se multiplie la levure ?', options: ['Par bourgeonnement', 'Par graines', 'Par ponte d’œufs'], correctIndex: 0, explanation: 'La levure forme un bourgeon qui grossit et se sépare.' }
    ],
    exercises: [
      { id: 'ex-6s7-1', title: 'Exercice 1 — Légender une cellule', statement: 'Cite les 4 légendes d’un dessin d’observation d’une cellule d’oignon.', solution: '1) Paroi rigide ; 2) Membrane plasmique ; 3) Cytoplasme ; 4) Noyau.' },
      { id: 'ex-6s7-2', title: 'Exercice 2 — Microscopie', statement: 'L’oculaire d’un microscope grossit 10× et l’objectif utilisé grossit 40×. Quel est le grossissement total ?', solution: '10 × 40 = 400×.' },
      { id: 'ex-6s7-3', title: 'Exercice 3 — Division', statement: 'Si une bactérie se divise en deux toutes les heures par division binaire, combien obtient-on de bactéries après 3 heures en partant d’une seule ?', solution: '1 → 2 (1 h) → 4 (2 h) → 8 bactéries (3 h).' }
    ],
    memo: ['Cellule = unité du vivant (membrane + cytoplasme + noyau ; + paroi chez les végétaux).'],
    lexicon: [{ term: 'Cellule', def: 'Plus petite unité vivante constituant tout être vivant.' }]
  },

  {
    id: '6eme-svt-08-nouvelle-plante',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 4 : Thème 4 — La reproduction : produire de nouvelles plantes',
    chapter: 'Thème 4 · Leçon 8',
    title: 'Comment obtenir une nouvelle plante ?',
    description: 'Graine et conditions de germination, multiplication végétative (bouturage, marcottage, tubercules, bulbes).',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'germination'],
    objectives: [
      'Décrire les parties d’une graine (tégument, cotylédons, plantule/embryon).',
      'Identifier les conditions indispensables à la germination (eau, air/O₂, température convenable).',
      'Connaître les techniques de multiplication végétative sans graine (bouturage, marcottage, tubercule, bulbe).'
    ],
    prerequisites: ['Connaître les besoins de la plante (Leçon 4).'],
    sections: [
      {
        id: 'sec-6s8-germ',
        title: '1. La graine et les conditions de la germination',
        paragraphs: [
          'Si l’on ouvre avec précaution une graine de niébé (haricot) trempée dans l’eau pendant une nuit, on observe trois parties : une enveloppe protectrice (le tégument), deux grosses réserves nutritives (les cotylédons) et une miniature de plante (la plantule ou embryon).',
          'Pour passer de la vie ralentie à une jeune plante (germination), la graine doit être saine et trouver trois conditions extérieures indispensables : de l’eau (humidité), du dioxygène (air) et une température convenable. La lumière n’est pas nécessaire au tout début de la germination, mais elle devient indispensable dès l’apparition des premières feuilles vertes.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Une graine noyée sous trop d’eau ne germe pas (elle pourrit) car elle manque de dioxygène (air) !\n2) Au tout début, la jeune pousse se nourrit des réserves des cotylédons, pas encore de la photosynthèse.'
          }
        ]
      },
      {
        id: 'sec-6s8-vegetative',
        title: '2. La multiplication végétative (obtenir une plante sans graine)',
        paragraphs: [
          'Chez certaines espèces cultivées au Sénégal (manioc, patate douce, oignon, canne à sucre), les agriculteurs produisent de nouvelles plantes directement à partir d’un organe végétatif (tige, racine, bulbe ou tubercule) : c’est la multiplication végétative. Elle est rapide et donne des plantes exactement identiques à la plante mère.'
        ],
        table: {
          headers: ['Technique', 'Principe', 'Exemple courant au Sénégal'],
          rows: [
            ['Germination de graine', 'La plantule se développe grâce aux réserves des cotylédons (eau + air + chaleur)', 'Arachide, mil, niébé, maïs'],
            ['Bouturage', 'On plante un morceau de tige portant des bourgeons', 'Manioc, hibiscus'],
            ['Marcottage', 'On enterre une branche encore attachée à la plante mère jusqu’à ce qu’elle fasse des racines', 'Fraisier, certains arbustes'],
            ['Tubercules et bulbes', 'Tiges souterraines chargées de réserves donnant de nouvelles tiges', 'Pomme de terre (tubercule), oignon (bulbe)']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q-6s8-1', question: 'Quelles conditions sont indispensables pour qu’une graine germe ?', options: ['Eau, air (dioxygène) et température convenable', 'Engrais chimique uniquement', 'Obscurité totale obligatoire'], correctIndex: 0, explanation: 'La graine germe grâce à l’eau, à l’oxygène de l’air et à une chaleur adaptée.' },
      { id: 'q-6s8-2', question: 'Quelle technique consiste à planter une tige de manioc en terre ?', options: ['Le bouturage', 'La pollinisation', 'Le greffage'], correctIndex: 0, explanation: 'Planter un fragment de tige qui produit des racines est le bouturage.' },
      { id: 'q-6s8-3', question: 'Dans une graine de haricot (niébé), à quoi servent les deux cotylédons ?', options: ['À nourrir la jeune plantule au début de la germination', 'À colorer les fleurs', 'À attirer la pluie'], correctIndex: 0, explanation: 'Les cotylédons contiennent les réserves nutritives de départ.' },
      { id: 'q-6s8-4', question: 'L’oignon se multiplie facilement grâce à son :', options: ['Bulbe', 'Noyau', 'Cône'], correctIndex: 0, explanation: 'L’oignon est un bulbe souterrain.' }
    ],
    exercises: [
      { id: 'ex-6s8-1', title: 'Exercice 1 — Expérience de germination', statement: 'On place des graines de niébé sur du coton sec (lot 1) et sur du coton humide à 25 °C (lot 2). Que conclut-on ?', solution: 'Seul le lot 2 germe : l’eau est indispensable à la germination.' },
      { id: 'ex-6s8-2', title: 'Exercice 2 — Associer plante et mode de multiplication', statement: 'Associe : manioc, oignon, arachide.', solution: 'Manioc → bouturage ; Oignon → bulbe ; Arachide → graine.' },
      { id: 'ex-6s8-3', title: 'Exercice 3 — Parties de la graine', statement: 'Cite les trois parties d’une graine de niébé.', solution: '1) Le tégument (enveloppe protectrice) ; 2) Les deux cotylédons (réserves) ; 3) La plantule (futur végétal).' }
    ],
    memo: ['Germination = eau + air + température adaptée (graine saine).', 'Multiplication sans graine : bouturage, marcottage, tubercules, bulbes.'],
    lexicon: [{ term: 'Germination', def: 'Passage de la graine de l’état de vie ralentie à la croissance d’une jeune plante.' }]
  },

  {
    id: '6eme-svt-09-paludisme',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 5 : Thème 5 — Les agressions contre l’Homme',
    chapter: 'Thème 5 · Leçon 9',
    title: 'Le paludisme',
    description: 'Manifestations, agent pathogène (Plasmodium), transmission par l’anophèle femelle et moyens de prévention.',
    duration: '4 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'sante'],
    objectives: [
      'Connaître les principaux symptômes du paludisme et l’importance d’un diagnostic rapide (TDR).',
      'Identifier l’agent pathogène (Plasmodium) et le vecteur (moustique anophèle femelle).',
      'Appliquer les gestes efficaces de prévention au quotidien.'
    ],
    prerequisites: ['Connaître la notion de parasite (Leçon 3).'],
    sections: [
      {
        id: 'sec-6s9-palu',
        title: '1. Manifestations, agent pathogène et vecteur',
        paragraphs: [
          'Le paludisme est une maladie parasitaire fréquente au Sénégal, particulièrement pendant et juste après l’hivernage (saison des pluies), lorsque les mares et flaques d’eau favorisent la reproduction des moustiques.',
          'Il se manifeste par une forte fièvre, des frissons, des sueurs, des maux de tête intenses, des courbatures et parfois des vomissements. Dès ces signes, il faut consulter un poste de santé pour réaliser un Test de Diagnostic Rapide (TDR) et suivre le traitement prescrit jusqu’au bout.'
        ],
        table: {
          headers: ['Élément clé', 'À retenir'],
          rows: [
            ['Agent pathogène (microbe)', 'Le Plasmodium (un parasite microscopique du sang)'],
            ['Vecteur (transporteur)', 'La femelle du moustique Anophèle (qui pique surtout la nuit)'],
            ['Prévention individuelle', 'Dormir sous moustiquaire imprégnée d’insecticide, porter des vêtements longs le soir'],
            ['Prévention collective', 'Supprimer les eaux stagnantes (gîtes larvaires) autour des maisons']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes — Ne pas confondre agent et vecteur',
            body: '1) Le moustique anophèle femelle n’est pas le microbe : il est le VECTEUR qui transmet le parasite Plasmodium d’une personne malade à une personne saine.\n2) Le paludisme ne s’attrape pas en mangeant des mangues vertes ni par le soleil : il est toujours transmis par la piqûre d’un anophèle infecté.'
          }
        ]
      },
      {
        id: 'sec-6s9-prev',
        title: '2. Cycle de transmission et moyens de lutte',
        paragraphs: [
          'Lorsqu’un anophèle femelle pique une personne porteuse du Plasmodium, il aspire le parasite avec le sang, puis l’injecte plus tard à une personne saine lors d’une nouvelle piqûre.',
          'Pour briser cette chaîne, la lutte combine deux niveaux : se protéger des piqûres la nuit (moustiquaire imprégnée d’insecticide à longue durée d’action, MILDA) et détruire les gîtes larvaires (vider les vieux pneus, boîtes, soucoupes et curer les caniveaux).'
        ]
      }
    ],
    quiz: [
      { id: 'q-6s9-1', question: 'Quel est l’agent pathogène responsable du paludisme ?', options: ['L’anophèle', 'Le Plasmodium', 'Le vibrion cholérique'], correctIndex: 1, explanation: 'Le Plasmodium est le parasite responsable ; l’anophèle femelle est son vecteur.' },
      { id: 'q-6s9-2', question: 'Quel moustique transmet le paludisme ?', options: ['L’anophèle femelle', 'L’anophèle mâle', 'Tous les insectes'], correctIndex: 0, explanation: 'Seule la femelle anophèle pique pour se nourrir de sang.' },
      { id: 'q-6s9-3', question: 'Quel est le moyen de protection le plus efficace la nuit ?', options: ['Dormir sous moustiquaire imprégnée', 'Laisser des bassines d’eau ouvertes', 'Ouvrir les fenêtres sans protection'], correctIndex: 0, explanation: 'La moustiquaire imprégnée bloque et repousse les anophèles.' },
      { id: 'q-6s9-4', question: 'En cas de fièvre, que faut-il faire en priorité ?', options: ['Consulter un poste de santé pour un test de diagnostic rapide (TDR)', 'Attendre sans rien faire', 'Prendre n’importe quel médicament sans avis'], correctIndex: 0, explanation: 'Le test rapide confirme le paludisme et permet un traitement adapté.' }
    ],
    exercises: [
      { id: 'ex-6s9-1', title: 'Exercice 1 — Vocabulaire médical', statement: 'Explique la différence entre « agent pathogène » et « vecteur » dans le cas du paludisme.', solution: 'L’agent pathogène (Plasmodium) est le microbe qui provoque la maladie ; le vecteur (anophèle femelle) est l’insecte qui le transporte d’une personne à une autre.' },
      { id: 'ex-6s9-2', title: 'Exercice 2 — Prévention au quartier', statement: 'Pourquoi conseille-t-on de vider les vieux pneus et flaques d’eau après la pluie ?', solution: 'Parce que les eaux stagnantes sont des lieux de ponte (gîtes larvaires) où se développent les larves de moustiques.' },
      { id: 'ex-6s9-3', title: 'Exercice 3 — Conseils pratiques', statement: 'Cite 3 gestes simples pour se protéger du paludisme en famille.', solution: '1) Dormir chaque nuit sous moustiquaire imprégnée ; 2) Assainir la cour (supprimer les eaux stagnantes) ; 3) Consulter rapidement dès les premiers signes de fièvre.' }
    ],
    memo: ['Agent = Plasmodium ; Vecteur = Anophèle femelle ; Prévention = moustiquaire imprégnée + lutte contre les eaux stagnantes.'],
    lexicon: [{ term: 'Vecteur', def: 'Être vivant (souvent un insecte) qui transmet un agent pathogène sans être lui-même la cause directe.' }]
  },

  {
    id: '6eme-svt-10-ascaridiase',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 5 : Thème 5 — Les agressions contre l’Homme',
    chapter: 'Thème 5 · Leçon 10',
    title: 'L’ascaridiase',
    description: 'Manifestations, ver ascaris (agent pathogène), contamination par voie digestive et prévention par l’hygiène.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'sante'],
    objectives: [
      'Connaître l’agent responsable de l’ascaridiase (Ascaris lumbricoides) et ses symptômes.',
      'Expliquer le mode de contamination par voie digestive (mains sales, aliments souillés).',
      'Appliquer les règles d’hygiène alimentaire et corporelle pour l’éviter.'
    ],
    prerequisites: ['Connaître la notion de parasite (Leçon 3).'],
    sections: [
      {
        id: 'sec-6s10-asc',
        title: '1. L’agent pathogène et ses symptômes',
        paragraphs: [
          'L’ascaridiase est une maladie parasitaire fréquente causée par un ver rond blanc-rosé appelé ascaris (Ascaris lumbricoides) qui vit dans l’intestin grêle de l’Homme.',
          'Elle provoque des maux de ventre, des nausées, une perte d’appétit, une fatigue générale et, chez les jeunes enfants non traités, un retard de croissance ou de prise de poids.'
        ]
      },
      {
        id: 'sec-6s10-cycle',
        title: '2. Voie de contamination (péril fécal) et prévention',
        paragraphs: [
          'Les vers adultes présents dans l’intestin pondent des milliers d’œufs microscopiques évacués dans les selles. Si les selles souillent la terre, les mains ou l’eau d’arrosage, les œufs se retrouvent sur des fruits, des légumes crus ou sous les ongles et sont avalés : c’est la contamination par voie digestive.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Règles d’hygiène préventive',
            body: '• Se laver les mains à l’eau propre et au savon avant chaque repas et après les toilettes.\n• Laver soigneusement (et désinfecter si besoin) les fruits et légumes consommés crus.\n• Utiliser des latrines propres et boire de l’eau potable.\n• Effectuer un déparasitage médical régulier prescrit au centre de santé.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'On n’attrape pas l’ascaridiase en mangeant trop de sucre ! Ce sont uniquement les œufs microscopiques d’ascaris avalés avec des mains ou des aliments souillés qui provoquent la maladie.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6s10-1', question: 'Comment attrape-t-on l’ascaridiase ?', options: ['Par piqûre de moustique', 'En avalant des œufs d’ascaris avec des mains sales ou des aliments mal lavés', 'Par le vent'], correctIndex: 1, explanation: 'La contamination se fait par voie digestive (mains sales, eau ou crudités souillées).' },
      { id: 'q-6s10-2', question: 'Où vit le ver ascaris adulte chez l’Homme ?', options: ['Dans l’intestin grêle', 'Dans les cheveux', 'Dans les os'], correctIndex: 0, explanation: 'L’ascaris est un parasite intestinal.' },
      { id: 'q-6s10-3', question: 'Quel geste simple protège de l’ascaridiase ?', options: ['Se laver les mains au savon avant chaque repas', 'Dormir sans couverture', 'Courir vite'], correctIndex: 0, explanation: 'L’hygiène des mains et des aliments bloque la voie digestive.' },
      { id: 'q-6s10-4', question: 'Que signifie « déparasitage » ?', options: ['Prendre un médicament prescrit pour éliminer les vers intestinaux', 'Planter des arbres', 'Boire du thé'], correctIndex: 0, explanation: 'Le traitement vermifuge élimine les vers présents dans l’intestin.' }
    ],
    exercises: [
      { id: 'ex-6s10-1', title: 'Exercice 1 — Chaîne de contamination', statement: 'Remets en ordre : œufs dans le sol → légumes mal lavés → ingestion par l’enfant → vers dans l’intestin.', solution: 'Œufs dans le sol → légumes mal lavés → ingestion par l’enfant → vers dans l’intestin.' },
      { id: 'ex-6s10-2', title: 'Exercice 2 — Prévention', statement: 'Cite 3 habitudes d’hygiène qui protègent toute la famille contre l’ascaridiase.', solution: '1) Lavage des mains au savon ; 2) Lavage soigneux des fruits et légumes ; 3) Utilisation de toilettes propres (péril fécal évité).' },
      { id: 'ex-6s10-3', title: 'Exercice 3 — Comparaison', statement: 'Compare la voie de transmission du paludisme et celle de l’ascaridiase.', solution: 'Paludisme = voie sanguine par piqûre de moustique anophèle ; Ascaridiase = voie digestive (bouche).' }
    ],
    memo: ['Ascaridiase = ver intestinal (ascaris) transmis par voie digestive.', 'Prévention : mains propres, aliments lavés, eau saine, latrines.'],
    lexicon: [{ term: 'Contamination digestive', def: 'Entrée d’un microbe ou parasite par la bouche avec l’eau, les aliments ou les mains.' }]
  },

  {
    id: '6eme-svt-11-cholera',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 5 : Thème 5 — Les agressions contre l’Homme',
    chapter: 'Thème 5 · Leçon 11',
    title: 'Le choléra',
    description: 'Manifestations, bactérie (vibrion cholérique), transmission par l’eau et les aliments souillés, prévention et réhydratation.',
    duration: '2 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'sante'],
    objectives: [
      'Reconnaître les signes d’alerte du choléra (diarrhées aqueuses abondantes, vomissements, déshydratation rapide).',
      'Identifier l’agent pathogène (vibrion cholérique) et son mode de transmission.',
      'Connaître l’urgence de la réhydratation (SRO) et les mesures d’hygiène collective.'
    ],
    prerequisites: ['Connaître la notion de contamination digestive (Leçon 10).'],
    sections: [
      {
        id: 'sec-6s11-chol',
        title: '1. Agent responsable, symptômes et urgence vitale',
        paragraphs: [
          'Le choléra est une maladie infectieuse très contagieuse due à une bactérie microscopique appelée vibrion cholérique (Vibrio cholerae). Elle se transmet par voie digestive en buvant une eau contaminée ou en mangeant des aliments souillés par des mains sales ou des mouches.',
          'Elle se manifeste brutalement par des diarrhées aqueuses très abondantes (aspect « eau de riz ») et des vomissements répétés, qui font perdre en quelques heures plusieurs litres d’eau et de sels minéraux (déshydratation aiguë).'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Urgence vitale — Réhydrater immédiatement',
            body: 'Le danger mortel du choléra est la déshydratation rapide : il faut faire boire immédiatement des Sels de Réhydratation Orale (SRO) et conduire le malade d’urgence au centre de santé.'
          }
        ]
      },
      {
        id: 'sec-6s11-prev',
        title: '2. Mesures d’hygiène et prévention collective',
        paragraphs: [
          'La lutte contre le choléra repose avant tout sur l’assainissement et l’hygiène quotidienne : boire uniquement de l’eau potable (eau du robinet, eau bouillie ou traitée à l’eau de Javel selon le dosage sanitaire), se laver les mains au savon, bien cuire les aliments et les protéger des mouches, et utiliser des latrines.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Ne donne jamais d’anti-diarrhéique sans avis médical et n’attends pas que la fièvre apparaisse (le choléra donne souvent peu ou pas de fièvre) : la priorité absolue est de réhydrater et de consulter.'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6s11-1', question: 'Quel microbe est responsable du choléra ?', options: ['Le vibrion cholérique (bactérie)', 'Le Plasmodium', 'Le ver ascaris'], correctIndex: 0, explanation: 'Le choléra est causé par une bactérie : le vibrion cholérique.' },
      { id: 'q-6s11-2', question: 'Pourquoi le choléra est-il rapidement dangereux ?', options: ['Il provoque une déshydratation sévère', 'Il fait grandir trop vite', 'Il donne sommeil uniquement'], correctIndex: 0, explanation: 'Les pertes d’eau et de sels minéraux doivent être compensées en urgence.' },
      { id: 'q-6s11-3', question: 'Que signifie SRO ?', options: ['Sels de Réhydratation Orale', 'Système Rapide Optique', 'Savoir Répondre Oralement'], correctIndex: 0, explanation: 'Les SRO compensent l’eau et les sels perdus.' },
      { id: 'q-6s11-4', question: 'Comment rendre potable une eau douteuse en situation d’urgence ?', options: ['La faire bouillir ou la traiter avec quelques gouttes d’eau de Javel selon le dosage sanitaire', 'La laisser au soleil 2 minutes', 'Ajouter du sucre'], correctIndex: 0, explanation: 'L’ébullition ou la chloration adaptée détruit les bactéries.' }
    ],
    exercises: [
      { id: 'ex-6s11-1', title: 'Exercice 1 — Réagir face aux signes', statement: 'Un voisin souffre soudain de diarrhées très abondantes. Quels sont les deux gestes urgents à faire ?', solution: '1) Commencer immédiatement la réhydratation (SRO / eau propre) ; 2) L’amener sans délai au poste ou centre de santé.' },
      { id: 'ex-6s11-2', title: 'Exercice 2 — Point commun', statement: 'Quel point commun existe entre la prévention de l’ascaridiase et celle du choléra ?', solution: 'Les deux se transmettent par voie digestive (péril fécal) : l’hygiène des mains, de l’eau et des aliments protège contre les deux.' },
      { id: 'ex-6s11-3', title: 'Exercice 3 — Affiche de sensibilisation', statement: 'Rédige un slogan court (1 phrase) pour sensibiliser tes camarades contre le choléra.', solution: 'Exemple : « Mains propres, eau saine, aliments protégés : barrons la route au choléra ! »' }
    ],
    memo: ['Choléra = bactérie (vibrion cholérique), transmission par eau/aliments souillés.', 'Urgence : réhydratation (SRO) + centre de santé.'],
    lexicon: [{ term: 'Déshydratation', def: 'Perte excessive d’eau et de sels minéraux par l’organisme.' }]
  },

  {
    id: '6eme-svt-12-paysages',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'svt',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 6 : Thème 6 — Les paysages (sciences de la Terre)',
    chapter: 'Thème 6 · Leçon 12',
    title: 'Les éléments du paysage et la diversité des paysages',
    description: 'Éléments d’un paysage et croquis, propriétés des roches, érosion par l’eau et le vent, courbes de niveau.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/svt',
    tags: ['6eme', 'svt', 'geologie', 'paysages'],
    objectives: [
      'Identifier les composantes d’un paysage (relief, cours d’eau, affleurements rocheux, végétation, aménagements humains).',
      'Relier les propriétés des roches (cohérente/meuble, perméable/imperméable) à l’aspect du paysage.',
      'Expliquer l’action des agents d’érosion (eau, vent) et lire des courbes de niveau simples sur une carte topographique.'
    ],
    prerequisites: ['Savoir observer un milieu et décrire des plans (Leçon 1).'],
    sections: [
      {
        id: 'sec-6s12-roches',
        title: '1. Éléments du paysage, roches et érosion',
        paragraphs: [
          'Entre les falaises volcaniques des Mamelles à Dakar, les dunes de sable du littoral, les plateaux latéritiques de Thiès et les collines de Kédougou, les paysages du Sénégal sont très variés. Tout paysage associe cinq éléments : le relief, les affleurements rocheux, l’eau, la végétation et les aménagements humains.',
          'Cette diversité s’explique par les propriétés des roches du sous-sol et par l’action continue des agents d’érosion (pluie, cours d’eau, vagues et vent) qui usent, transportent et déposent les débris rocheux.'
        ],
        table: {
          headers: ['Propriété de la roche', 'Exemple', 'Effet sur le paysage'],
          rows: [
            ['Roche cohérente / dure', 'Basalte, grès, latérite', 'Forme des falaises, corniches et reliefs marqués'],
            ['Roche meuble', 'Sable, argile sèche', 'Facilement emportée par le vent ou le ruissellement (dunes, ravines)'],
            ['Perméable / Imperméable', 'Sable (perméable) / Argile (imperméable)', 'L’eau s’infiltre dans le sable mais stagne ou ruisselle sur l’argile']
          ]
        }
      },
      {
        id: 'sec-6s12-carte',
        title: '2. Lire le relief sur une carte : les courbes de niveau',
        paragraphs: [
          'Pour représenter les collines et les vallées sur une feuille plate (carte topographique), les géographes et géologues utilisent des courbes de niveau, qui relient tous les points situés exactement à la même altitude.',
          'En comparant l’écartement entre deux courbes voisines, on déduit la pente du terrain : si les courbes sont très rapprochées, la pente est raide (falaise ou colline escarpée) ; si elles sont très espacées, le terrain est presque plat (plaine).'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Courbes de niveau',
            body: 'Sur une carte topographique, une courbe de niveau relie tous les points situés à la même altitude. L’écart d’altitude constant entre deux courbes successives s’appelle l’équidistance.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Ne confonds pas une roche « meuble » (dont les grains ne sont pas soudés, comme le sable) avec une roche « perméable » (qui laisse traverser l’eau). Même si le sable est les deux, l’argile sèche est tendre mais devient imperméable une fois humide !'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q-6s12-1', question: 'Quelle roche est une roche meuble et perméable ?', options: ['Le basalte', 'Le sable', 'Le granite'], correctIndex: 1, explanation: 'Le sable est formé de grains libres (meuble) et laisse passer l’eau (perméable).' },
      { id: 'q-6s12-2', question: 'Sur une carte, que signifient des courbes de niveau très rapprochées ?', options: ['Une pente raide', 'Un terrain parfaitement plat', 'Un lac'], correctIndex: 0, explanation: 'Des courbes serrées indiquent une forte dénivellation sur une courte distance.' },
      { id: 'q-6s12-3', question: 'Quels sont les deux principaux agents naturels d’érosion des paysages ?', options: ['L’eau et le vent', 'La lune et les étoiles', 'Le son et la lumière'], correctIndex: 0, explanation: 'La pluie, les cours d’eau, les vagues et le vent usent et transportent les roches.' },
      { id: 'q-6s12-4', question: 'Une route, un pont ou un champ cultivé dans un paysage sont :', options: ['Des aménagements humains', 'Des roches magmatiques', 'Des courbes de niveau'], correctIndex: 0, explanation: 'L’Homme transforme aussi les paysages par ses constructions et cultures.' }
    ],
    exercises: [
      { id: 'ex-6s12-1', title: 'Exercice 1 — Décrire un paysage', statement: 'Cite 4 éléments à observer pour décrire un paysage lors d’une sortie.', solution: '1) Le relief (plat, colline) ; 2) Les roches visibles ; 3) L’eau et la végétation ; 4) Les aménagements humains (maisons, routes, champs).' },
      { id: 'ex-6s12-2', title: 'Exercice 2 — Expérience sur la perméabilité', statement: 'On verse 100 mL d’eau sur un entonnoir rempli de sable (A) et un autre rempli d’argile (B). Où l’eau traverse-t-elle rapidement ?', solution: 'Dans l’entonnoir A (sable perméable). L’argile (B) est imperméable et retient l’eau.' },
      { id: 'ex-6s12-3', title: 'Exercice 3 — Lutter contre l’érosion', statement: 'Pourquoi planter des haies d’arbres ou des bandes herbeuses protège-t-il les champs contre l’érosion ?', solution: 'Les racines retiennent la terre et le feuillage freine le vent et le ruissellement de la pluie.' }
    ],
    memo: ['Paysage = relief + roches + eau + végétation + traces humaines.', 'Courbes serrées = pente forte ; Érosion = eau + vent.'],
    lexicon: [{ term: 'Érosion', def: 'Usure et transport des roches et des sols par l’eau, le vent ou les variations de température.' }]
  }
];
