export const LESSONS_1ERE_SVT_PART1 = [
  {
    id: '1ere-svt-01-organisation-cellule',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 1,
    title: 'Organisation générale de la cellule',
    subtitle: 'Cellules procaryotes, eucaryotes animales et végétales',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Distinguer microscopie optique (photonique) et microscopie électronique (MET/MEB)',
      'Comparer une cellule procaryote (bactérie) et une cellule eucaryote',
      'Identifier les spécificités de la cellule végétale par rapport à la cellule animale'
    ],
    memo: ['Toute cellule possède une membrane plasmique, un cytoplasme et un matériel génétique. Les eucaryotes ont un vrai noyau délimité par une enveloppe nucléaire, contrairement aux procaryotes.'],
    sections: [
      {
        title: '1. Procaryotes vs Eucaryotes ; Animale vs Végétale',
        paragraphs: ['Les bactéries sont des procaryotes (ADN libre dans le cytoplasme, sans organites membranaires). Les animaux, végétaux, champignons et protistes sont des eucaryotes.'],
        table: {
          headers: ['Critère', 'Cellule animale', 'Cellule végétale'],
          rows: [
            ['Paroi cellulosique', 'Absente', 'Présente (rigide, pectocellulosique)'],
            ['Plastes (chloroplastes)', 'Absents', 'Présents (photosynthèse)'],
            ['Vacuole', 'Petites et nombreuses', 'Grande vacuole centrale (turgescence)'],
            ['Centrosome (centrioles)', 'Présent', 'Absent chez les plantes à fleurs']
          ]
        }
      },
      {
        title: '2. Outils d’observation',
        paragraphs: ['Le microscope optique (grossissement jusqu’à ~1 500×) observe des cellules vivantes colorées ; le microscope électronique à transmission (MET, > 100 000×) révèle l’ultrastructure interne sur coupes ultrafines fixées.'],
        callouts: [{
          type: 'tip',
          title: 'Calcul du grossissement',
          body: 'Grossissement réel = Taille sur le dessin ou la photo / Taille réelle de l’objet (en utilisant la même unité).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Une cellule mesure 4 cm sur une micrographie grossie 2 000 fois. Quelle est sa taille réelle en µm ?',
        solution: '4 cm = 40 000 µm. Taille réelle = 40 000 / 2 000 = 20 µm.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux structures présentes dans une cellule d’oignon mais absentes d’une cellule buccale humaine.',
        solution: 'La paroi pectocellulosique et la grande vacuole centrale (ainsi que les plastes dans les tissus chlorophylliens).'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi les bactéries sont-elles qualifiées de procaryotes ?',
        solution: 'Parce que leur chromosome circulaire baigne directement dans le cytoplasme sans enveloppe nucléaire.'
      },
      {
        title: 'Exercice',
        statement: 'Au lycée de Pikine, un élève observe au microscope optique une cellule épidermique d’oignon, cultivé dans les Niayes. Sur la micrographie, grossie 400 fois, la cellule mesure 6 cm de long.\n1) Calculer la taille réelle de la cellule en µm.\n2) Quelles structures permettent d’affirmer qu’il s’agit d’une cellule végétale ?\n3) Pourquoi ne peut-on pas observer les ribosomes (environ 25 nm) au microscope optique ?',
        solution: '1) 6 cm = 60 000 µm ; taille réelle = 60 000 / 400 = 150 µm.\n2) La paroi pectocellulosique, la grande vacuole centrale (et, dans les cellules chlorophylliennes, les chloroplastes).\n3) Le pouvoir de résolution du microscope optique est d’environ 0,2 µm (200 nm), très supérieur à 25 nm : seul le microscope électronique permet de voir les ribosomes.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel caractère distingue fondamentalement un eucaryote d’un procaryote ?',
        options: [
          'La présence d’une membrane plasmique',
          'La présence d’un noyau entouré d’une enveloppe nucléaire',
          'La présence d’ADN',
          'La présence de ribosomes'
        ],
        correctIndex: 1,
        explanation: 'Eucaryote signifie littéralement « vrai noyau ».'
      },
      {
        title: 'Exercice',
        statement: 'Quel élément confère sa forme géométrique rigide à la cellule végétale ?',
        options: ['Le centrosome', 'La paroi pectocellulosique', 'Le lysosome', 'Le flagelle'],
        correctIndex: 1,
        explanation: 'La paroi riche en cellulose entoure la membrane plasmique.'
      },
      {
        title: 'Exercice',
        statement: 'Pour observer la structure interne des crêtes d’une mitochondrie, on utilise :',
        options: ['Une loupe à main', 'Un microscope optique simple', 'Un microscope électronique à transmission (MET)', 'Un télescope'],
        correctIndex: 2,
        explanation: 'Le MET offre une résolution nanométrique indispensable pour l’ultrastructure.'
      },
      {
        title: 'Exercice',
        statement: 'Le centrosome avec centrioles est caractéristique :',
        options: ['Des bactéries', 'Des cellules animales', 'Des virus', 'Des cellules végétales supérieures'],
        correctIndex: 1,
        explanation: 'Il organise le fuseau mitotique dans la cellule animale.'
      }
    ],
    lexicon: [
      { term: 'Procaryote', definition: 'Organisme unicellulaire sans noyau délimité par une membrane (ex. bactérie).' },
      { term: 'Ultrastructure', definition: 'Organisation fine de la cellule visible uniquement au microscope électronique.' }
    ]
  },
  {
    id: '1ere-svt-02-organites-cellulaires',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 2,
    title: 'Ultrastructure et rôle des organites cellulaires',
    subtitle: 'Compartimentation cellulaire et fonctions vitales',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Identifier chaque organite sur une électronographie',
      'Associer chaque organite à sa fonction biochimique précise',
      'Comprendre la coopération réticulum-Golgi-vésicules dans la sécrétion'
    ],
    memo: ['Noyau = information génétique ; Mitochondrie = respiration et ATP ; Chloroplaste = photosynthèse ; REG + Ribosomes = synthèse protéique ; Appareil de Golgi = maturation et emballage.'],
    sections: [
      {
        title: '1. Les organites énergétiques et génétiques',
        paragraphs: ['La cellule eucaryote est compartimentée en organites spécialisés délimités par des membranes.'],
        table: {
          headers: ['Organite', 'Structure clé', 'Fonction principale'],
          rows: [
            ['Noyau', 'Double enveloppe percée de pores, nucléole, chromatine', 'Stocke l’ADN, réplication et transcription'],
            ['Mitochondrie', 'Double membrane, membrane interne plissée en crêtes', 'Respiration cellulaire et synthèse d’ATP'],
            ['Chloroplaste', 'Double membrane, thylakoïdes avec chlorophylle', 'Photosynthèse (végétaux chlorophylliens)'],
            ['Réticulum endoplasmique rugueux (REG)', 'Saccules tapissés de ribosomes', 'Synthèse et repliement des protéines exportées'],
            ['Appareil de Golgi', 'Empilement de dictyosomes + vésicules', 'Maturation, tri et sécrétion (exocytose)'],
            ['Lysosome', 'Vésicule riche en enzymes lytiques', 'Digestion intracellulaire']
          ]
        }
      },
      {
        title: '2. Voie sécrétoire des protéines',
        paragraphs: ['Dans une cellule sécrétrice (ex. cellule pancréatique), les protéines fabriquées sur le REG transitent par vésicules vers l’appareil de Golgi qui les modifie et les emballe dans des vésicules de sécrétion fusionnant avec la membrane plasmique (exocytose).'],
        callouts: [{
          type: 'note',
          title: 'Endosymbiose',
          body: 'Mitochondries et chloroplastes possèdent leur propre petit ADN circulaire et une double membrane, témoignant d’une origine bactérienne endosymbiotique.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pourquoi les cellules musculaires cardiaques sont-elles particulièrement riches en mitochondries ?',
        solution: 'Elles travaillent en continu et consomment énormément d’ATP produit par la respiration mitochondriale.'
      },
      {
        title: 'Exercice',
        statement: 'Retracez le trajet d’une enzyme digestive sécrétée, de sa synthèse à sa sortie de la cellule.',
        solution: 'Synthèse au niveau des ribosomes du REG → transport vésiculaire vers l’appareil de Golgi (maturation) → vésicule de sécrétion → exocytose à travers la membrane plasmique.'
      },
      {
        title: 'Exercice',
        statement: 'Quel rôle joue le nucléole à l’intérieur du noyau ?',
        solution: 'Il est le site de synthèse des ARN ribosomiques (ARNr) et d’assemblage des sous-unités des ribosomes.'
      },
      {
        title: 'Exercice',
        statement: 'Un lutteur de Dakar s’entraîne tous les matins. Une cellule de son muscle squelettique contient environ 2 000 mitochondries, alors qu’une cellule de peau de la même personne en contient environ 200.\n1) Calculer le rapport entre ces deux nombres.\n2) Rappeler le rôle de la mitochondrie et expliquer la différence observée.\n3) Une cellule de feuille de niébé contient en plus des chloroplastes. Quel est leur rôle ?',
        solution: '1) 2 000 / 200 = 10 : la cellule musculaire contient dix fois plus de mitochondries.\n2) La mitochondrie réalise la respiration cellulaire, qui produit l’ATP (énergie) à partir du glucose et du dioxygène. Le muscle consomme beaucoup d’ATP lors de la contraction, donc il a besoin de nombreuses mitochondries.\n3) Les chloroplastes réalisent la photosynthèse : ils utilisent l’énergie lumineuse, l’eau et le CO₂ pour fabriquer des glucides et du dioxygène.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel organite est le siège principal de la production d’ATP par respiration ?',
        options: ['Le lysosome', 'La mitochondrie', 'L’appareil de Golgi', 'La vacuole'],
        correctIndex: 1,
        explanation: 'Les crêtes mitochondriales portent l’ATP synthase et la chaîne respiratoire.'
      },
      {
        title: 'Exercice',
        statement: 'La présence de ribosomes sur sa face externe caractérise :',
        options: ['Le réticulum endoplasmique lisse', 'Le réticulum endoplasmique rugueux (granuleux)', 'Le chloroplaste', 'Le centrosome'],
        correctIndex: 1,
        explanation: 'Ces ribosomes synthétisent les protéines destinées aux membranes ou à la sécrétion.'
      },
      {
        title: 'Exercice',
        statement: 'Quel organite trie, mature et emballe les protéines avant leur exocytose ?',
        options: ['L’appareil de Golgi', 'Le nucléole', 'Le peroxysome', 'La paroi'],
        correctIndex: 0,
        explanation: 'L’appareil de Golgi forme des vésicules de sécrétion.'
      },
      {
        title: 'Exercice',
        statement: 'La chlorophylle est localisée dans :',
        options: ['Les crêtes mitochondriales', 'Les membranes des thylakoïdes du chloroplaste', 'Le noyau', 'Le cytoplasme des cellules animales'],
        correctIndex: 1,
        explanation: 'Les thylakoïdes captent l’énergie lumineuse lors de la phase claire de la photosynthèse.'
      }
    ],
    lexicon: [
      { term: 'Exocytose', definition: 'Expulsion hors de la cellule du contenu d’une vésicule fusionnant avec la membrane plasmique.' },
      { term: 'Thylakoïde', definition: 'Sac membraneux aplati situé dans le chloroplaste et contenant la chlorophylle.' }
    ]
  },
  {
    id: '1ere-svt-03-echanges-cellulaires',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 3,
    title: 'Les échanges cellulaires : osmose et transports',
    subtitle: 'Diffusion, osmose, turgescence, plasmolyse et transport actif',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer le phénomène d’osmose et prévoir le sens du flux d’eau',
      'Distinguer turgescence et plasmolyse chez la cellule végétale (et hémolyse animale)',
      'Opposer transport passif (sans ATP) et transport actif (contre le gradient, avec ATP)'
    ],
    memo: ['L’osmose est le passage passif de l’eau à travers une membrane semi-perméable du milieu le moins concentré (hypotonique) vers le milieu le plus concentré en solutés (hypertonique).'],
    sections: [
      {
        title: '1. Osmose : turgescence et plasmolyse',
        paragraphs: ['Plongée dans un milieu hypotonique (eau pure), la cellule végétale absorbe de l’eau : sa vacuole gonfle et plaque la membrane contre la paroi rigide qui empêche l’éclatement (turgescence). Une cellule animale sans paroi éclate (hémolyse pour un globule rouge). En milieu hypertonique (eau très salée), l’eau sort : la vacuole se rétracte et la membrane se décolle de la paroi (plasmolyse).'],
        table: {
          headers: ['Milieu extérieur', 'Flux net d’eau', 'Cellule végétale', 'Globule rouge (animal)'],
          rows: [
            ['Hypotonique (moins concentré)', 'Entre dans la cellule', 'Turgescente (protégée par la paroi)', 'Gonfle puis éclate (hémolyse)'],
            ['Isotonique (même concentration)', 'Équilibre dynamique', 'Normale', 'Normal (biconcave)'],
            ['Hypertonique (plus concentré)', 'Sort de la cellule', 'Plasmolysée (membrane décollée)', 'Crénelée (ratatinée)']
          ]
        }
      },
      {
        title: '2. Diffusion facilitée et transport actif',
        paragraphs: ['Les gaz (O₂, CO₂) traversent par diffusion simple selon le gradient décroissant de concentration. Les ions et le glucose utilisent des protéines membranaires (canaux ou perméases) : sans dépense d’énergie (diffusion facilitée) ou contre le gradient grâce à l’hydrolyse d’ATP (transport actif, ex. pompe Na⁺/K⁺).'],
        callouts: [{
          type: 'tip',
          title: 'Moyen mnémotechnique Osmose',
          body: 'L’eau va toujours « diluer le plus salé » : elle se déplace vers le milieu hypertonique.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Que se passe-t-il si l’on arrose une plante d’arachide avec de l’eau de mer très salée ?',
        solution: 'Le sol devient hypertonique par rapport aux cellules racinaires : l’eau sort des poils absorbants par osmose, provoquant la plasmolyse et le flétrissement de la plante.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi perfuse-t-on un patient avec du sérum physiologique (NaCl à 9 g/L) et jamais avec de l’eau distillée pure ?',
        solution: 'Le NaCl à 9 g/L est isotonique au plasma sanguin ; l’eau distillée provoquerait l’entrée brutale d’eau et l’hémolyse des globules rouges.'
      },
      {
        title: 'Exercice',
        statement: 'Comment distingue-t-on expérimentalement un transport actif d’une diffusion facilitée ?',
        solution: 'Le transport actif s’effectue contre le gradient de concentration et s’arrête si on bloque la synthèse d’ATP (respiration).'
      },
      {
        title: 'Exercice',
        statement: 'À Joal, on conserve du poisson en le salant puis en le séchant. Pour comprendre le principe, un élève place des rondelles de pomme de terre de 50 g dans trois solutions. Après une heure : dans l’eau distillée, la masse passe à 54 g ; dans une solution à 9 g/L de NaCl, elle reste à 50 g ; dans une solution saturée de sel, elle passe à 42 g.\n1) Calculer la variation de masse (en %) dans l’eau distillée et dans la solution saturée.\n2) Interpréter chaque résultat (milieu hypotonique, isotonique ou hypertonique).\n3) Expliquer pourquoi le sel permet de conserver le poisson.',
        solution: '1) Eau distillée : (54 − 50) / 50 = +8 %. Solution saturée : (42 − 50) / 50 = −16 %.\n2) Eau distillée : milieu hypotonique, l’eau entre dans les cellules par osmose et la masse augmente. Solution à 9 g/L : milieu isotonique, pas de variation. Solution saturée : milieu hypertonique, l’eau sort des cellules (plasmolyse).\n3) Le sel crée un milieu hypertonique : l’eau sort aussi des cellules des bactéries, qui ne peuvent plus se multiplier, et le poisson se déshydrate, ce qui ralentit son altération.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Une cellule végétale placée dans une solution très sucrée (hypertonique) devient :',
        options: ['Turgescente', 'Plasmolysée', 'Hémolysée', 'Inchangée'],
        correctIndex: 1,
        explanation: 'L’eau quitte la vacuole vers le milieu extérieur hypertonique.'
      },
      {
        title: 'Exercice',
        statement: 'Lors de l’osmose, l’eau traverse la membrane :',
        options: [
          'Du milieu hypertonique vers le milieu hypotonique',
          'Du milieu hypotonique vers le milieu hypertonique',
          'Uniquement avec consommation d’ATP',
          'Jamais chez les végétaux'
        ],
        correctIndex: 1,
        explanation: 'L’eau diffuse passivement vers le compartiment de plus forte concentration en solutés.'
      },
      {
        title: 'Exercice',
        statement: 'Le transport actif d’un ion contre son gradient de concentration nécessite :',
        options: [
          'De l’énergie (ATP) et une protéine transporteuse',
          'Aucune énergie',
          'Uniquement une paroi cellulosique',
          'Une température de 100 °C'
        ],
        correctIndex: 0,
        explanation: 'La pompe protéique consomme de l’ATP pour pomper à contre-courant.'
      },
      {
        title: 'Exercice',
        statement: 'La membrane plasmique est constituée principalement :',
        options: [
          'D’une bicouche de phospholipides et de protéines (mosaïque fluide)',
          'De cellulose pure',
          'De cristaux de quartz',
          'D’ADN uniquement'
        ],
        correctIndex: 0,
        explanation: 'Modèle de la mosaïque fluide de Singer et Nicolson.'
      }
    ],
    lexicon: [
      { term: 'Plasmolyse', definition: 'Rétraction du cytoplasme et décollement de la membrane plasmique suite à une perte d’eau en milieu hypertonique.' },
      { term: 'Turgescence', definition: 'État d’une cellule végétale gonflée d’eau en milieu hypotonique, maintenue par sa paroi rigide.' }
    ]
  },
  {
    id: '1ere-svt-04-adn-arn-replication',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 4,
    title: 'Les acides nucléiques : ADN, ARN et réplication',
    subtitle: 'Double hélice, complémentarité des bases et réplication semi-conservative',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Comparer la structure chimique de l’ADN et de l’ARN (sucre, bases azotées, brins)',
      'Appliquer la règle de complémentarité des bases (A-T / A-U, C-G)',
      'Expliquer le mécanisme semi-conservatif de la réplication de l’ADN'
    ],
    memo: ['L’ADN est une double hélice de nucléotides (désoxyribose, A-T, G-C) qui se réplique de façon semi-conservative pendant la phase S. L’ARN est simple brin (ribose, U remplace T).'],
    sections: [
      {
        title: '1. Comparaison structurale ADN vs ARN',
        paragraphs: ['Un nucléotide comprend un groupement phosphate, un pentose (sucre à 5 carbones) et une base azotée.'],
        table: {
          headers: ['Critère', 'ADN', 'ARN'],
          rows: [
            ['Nombre de brins', 'Double brin (double hélice antiparallèle)', 'Simple brin'],
            ['Sucre (pentose)', 'Désoxyribose', 'Ribose'],
            ['Bases azotées', 'A, T, G, C (Thymine)', 'A, U, G, C (Uracile remplace T)'],
            ['Localisation principale', 'Noyau (chromosomes) + mitochondries/chloroplastes', 'Synthétisé dans le noyau, actif dans le cytoplasme']
          ]
        }
      },
      {
        title: '2. Réplication semi-conservative de l’ADN',
        paragraphs: ['Avant la division cellulaire (phase S de l’interphase), l’hélicase ouvre la double hélice en rompant les liaisons hydrogène entre bases complémentaires. L’ADN polymérase assemble en face de chaque brin ancien (matrice) un nouveau brin complémentaire : chaque molécule fille conserve exactement un brin ancien et un brin néoformé (expérience de Meselson et Stahl, 1958).'],
        callouts: [{
          type: 'tip',
          title: 'Règle de Chargaff',
          body: 'Dans tout ADN double brin : %A = %T et %G = %C, donc (A + G)/(T + C) = 1.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un ADN double brin contient 22 % d’adénine (A). Calculez les pourcentages de T, G et C.',
        solution: 'T = A = 22 %. Reste 100 - 44 = 56 % pour G + C, soit G = 28 % et C = 28 %.'
      },
      {
        title: 'Exercice',
        statement: 'Donnez la séquence du brin d’ADN complémentaire de : 5’-A T G C C T A G-3’.',
        solution: '3’-T A C G G A T C-5’.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi qualifie-t-on la réplication de l’ADN de « semi-conservative » ?',
        solution: 'Parce que chacune des deux doubles hélices filles est constituée d’un brin parental conservé et d’un brin nouvellement synthétisé.'
      },
      {
        title: 'Exercice',
        statement: 'À l’hôpital de Pikine, une infection digestive est causée par la bactérie Escherichia coli, dont le chromosome circulaire compte 4,6 millions de paires de bases. Lors de la réplication, deux fourches se déplacent en sens opposés, chacune à 1 000 paires de bases par seconde.\n1) Calculer la durée de la réplication du chromosome.\n2) Des bactéries cultivées longtemps sur un milieu à azote lourd (15N) sont transférées sur un milieu à azote normal (14N). Quelle proportion des molécules d’ADN contient encore du 15N après 3 générations ?\n3) Quelle propriété de la réplication ce résultat illustre-t-il ?',
        solution: '1) Chaque fourche réplique 4,6 × 10⁶ / 2 = 2,3 × 10⁶ paires de bases à 1 000 par seconde, soit 2 300 s, environ 38 minutes.\n2) Après 3 générations, il y a 2³ = 8 molécules. Comme la réplication est semi-conservative, 2 molécules seulement conservent un brin lourd : 2/8 = 25 %.\n3) La réplication est semi-conservative : chaque molécule fille contient un brin parental et un brin néosynthétisé.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle base azotée est présente dans l’ARN mais absente de l’ADN ?',
        options: ['Adénine (A)', 'Cytosine (C)', 'Uracile (U)', 'Guanine (G)'],
        correctIndex: 2,
        explanation: 'L’uracile remplace la thymine dans l’ARN.'
      },
      {
        title: 'Exercice',
        statement: 'L’enzyme principale qui synthétise le nouveau brin d’ADN lors de la réplication est :',
        options: ['L’amylase', 'L’ADN polymérase', 'La pepsine', 'L’ATP synthase'],
        correctIndex: 1,
        explanation: 'L’ADN polymérase associe les nucléotides complémentaires face au brin matrice.'
      },
      {
        title: 'Exercice',
        statement: 'Si un ADN double brin renferme 30 % de cytosine (C), il contient :',
        options: ['30 % de thymine', '20 % d’adénine', '60 % de guanine', '40 % d’adénine'],
        correctIndex: 1,
        explanation: 'C = G = 30 % (total 60 %) ; donc A + T = 40 %, soit A = 20 %.'
      },
      {
        title: 'Exercice',
        statement: 'Durant quelle phase du cycle cellulaire a lieu la réplication de l’ADN ?',
        options: ['La phase S de l’interphase', 'La métaphase', 'La télophase', 'La cytodiérèse'],
        correctIndex: 0,
        explanation: 'S signifie Synthèse d’ADN.'
      }
    ],
    lexicon: [
      { term: 'Nucléotide', definition: 'Unité de base des acides nucléiques formée d’un phosphate, d’un pentose et d’une base azotée.' },
      { term: 'Réplication', definition: 'Copie fidèle de la molécule d’ADN avant la division cellulaire.' }
    ]
  },
  {
    id: '1ere-svt-05-synthese-proteines',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 5,
    title: 'La synthèse des protéines : transcription et traduction',
    subtitle: 'Du gène au polypeptide via l’ARNm et le code génétique',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Décrire la transcription de l’ADN en ARNm dans le noyau',
      'Expliquer les propriétés du code génétique (universel, redondant, non chevauchant)',
      'Retracer les étapes de la traduction dans le cytoplasme (ribosomes, ARNt)'
    ],
    memo: ['Expression génétique : ADN --(transcription par ARN polymérase dans le noyau)--> ARNm --(traduction par ribosomes + ARNt dans le cytoplasme)--> Chaîne polypeptidique.'],
    sections: [
      {
        title: '1. La transcription (dans le noyau)',
        paragraphs: ['L’ARN polymérase ouvre localement l’ADN et synthétise un ARN messager (ARNm) complémentaire du brin transcrit (A face à T, U face à A, C face à G, G face à C). Chez les eucaryotes, le pré-ARNm subit un épissage (élimination des introns non codants) avant de sortir par les pores nucléaires.'],
        table: {
          headers: ['Étape', 'Lieu', 'Acteurs principaux', 'Produit'],
          rows: [
            ['Transcription', 'Noyau', 'ADN (brin transcrit), ARN polymérase, nucléotides libres (A,U,G,C)', 'ARNm'],
            ['Traduction', 'Cytoplasme (ribosomes)', 'ARNm, ribosomes, ARNt portant les acides aminés, ATP', 'Polypeptide / Protéine']
          ]
        }
      },
      {
        title: '2. Code génétique et traduction',
        paragraphs: ['Un codon (triplet de 3 bases sur l’ARNm) correspond à un acide aminé précis (64 codons pour 20 acides aminés : le code est redondant/dégénéré et universel). La traduction démarre toujours au codon d’initiation AUG (Méthionine), progresse par lecture des codons grâce aux anticodons des ARNt, et s’arrête à un codon STOP (UAA, UAG, UGA).'],
        callouts: [{
          type: 'warning',
          title: 'Codon STOP',
          body: 'Les trois codons STOP (UAA, UAG, UGA) ne codent pour aucun acide aminé : ils signalent la libération du polypeptide.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Soit le brin transcrit d’ADN : 3’-T A C G G A A T T-5’. Écrivez l’ARNm obtenu par transcription.',
        solution: '5’-A U G C C U U A A-3’. (Codons : AUG - CCU - UAA).'
      },
      {
        title: 'Exercice',
        statement: 'Si le codon UAA est un codon STOP, combien d’acides aminés comporte le peptide issu de l’ARNm précédent ?',
        solution: '2 acides aminés (AUG = Met, CCU = Pro, puis arrêt à UAA).'
      },
      {
        title: 'Exercice',
        statement: 'Que signifie le fait que le code génétique soit « redondant » ?',
        solution: 'Plusieurs codons différents (souvent ne différant que par la 3e base) peuvent coder pour le même acide aminé, mais un codon donné ne code jamais pour deux acides aminés différents.'
      },
      {
        title: 'Exercice',
        statement: 'La drépanocytose, fréquente en Afrique de l’Ouest et au Sénégal, est due à une mutation du gène de la chaîne β de l’hémoglobine. Au codon 6, le brin transcrit de l’allèle normal porte 3’-C T C-5’ et celui de l’allèle muté porte 3’-C A C-5’. Extraits du code génétique : GAG et GAA = acide glutamique ; GUG = valine.\n1) Écrire les codons de l’ARNm pour chaque allèle et les acides aminés correspondants.\n2) Quelle est la mutation ponctuelle en cause ?\n3) Expliquer comment cette modification change la forme des globules rouges.',
        solution: '1) Allèle normal : ARNm 5’-G A G-3’ = acide glutamique. Allèle muté : ARNm 5’-G U G-3’ = valine.\n2) Une substitution de base (T remplacé par A sur le brin transcrit), qui remplace un acide glutamique par une valine dans la chaîne β.\n3) La protéine modifiée forme, en faible teneur en dioxygène, de longs polymères qui déforment les globules rouges en faucille. Ces cellules rigides obstruent les capillaires et sont détruites plus vite, d’où l’anémie et les douleurs.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Où se déroule la transcription chez une cellule eucaryote ?',
        options: ['Dans le noyau', 'Dans les lysosomes', 'Dans les ribosomes libres', 'Dans la paroi'],
        correctIndex: 0,
        explanation: 'L’ADN reste protégé dans le noyau ; l’ARNm y est copié puis exporté.'
      },
      {
        title: 'Exercice',
        statement: 'Combien de bases azotées forment un codon sur l’ARNm ?',
        options: ['2', '3', '4', '20'],
        correctIndex: 1,
        explanation: '4³ = 64 combinaisons possibles de triplets pour coder 20 acides aminés.'
      },
      {
        title: 'Exercice',
        statement: 'Quel codon joue toujours le rôle de codon initiateur (Méthionine) ?',
        options: ['UAA', 'AUG', 'UGA', 'GGG'],
        correctIndex: 1,
        explanation: 'Le ribosome démarre la lecture au codon AUG.'
      },
      {
        title: 'Exercice',
        statement: 'Le fait que le code génétique soit identique de la bactérie à l’être humain illustre qu’il est :',
        options: ['Universel', 'Chevauchant', 'Aléatoire', 'Propre aux plantes'],
        correctIndex: 0,
        explanation: 'L’universalité du code génétique témoigne d’une origine évolutive commune du vivant.'
      }
    ],
    lexicon: [
      { term: 'Codon', definition: 'Triplet de trois nucléotides consécutifs de l’ARNm spécifiant un acide aminé ou un arrêt.' },
      { term: 'Anticodon', definition: 'Triplet porté par un ARNt, complémentaire d’un codon de l’ARNm.' }
    ]
  },
  {
    id: '1ere-svt-06-cycle-mitose',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 6,
    title: 'Le cycle cellulaire et la mitose',
    subtitle: 'Interphase (G1, S, G2) et les quatre phases de la mitose',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Décrire les phases de l’interphase (G1, S, G2) et l’évolution de la quantité d’ADN',
      'Reconnaître les 4 étapes de la mitose (prophase, métaphase, anaphase, télophase)',
      'Expliquer pourquoi la mitose est une reproduction conforme'
    ],
    memo: ['La mitose produit à partir d’une cellule mère deux cellules filles génétiquement identiques (même caryotype, même quantité Q d’ADN après division). Phases : PMAT (Prophase, Métaphase, Anaphase, Télophase).'],
    sections: [
      {
        title: '1. L’interphase et la quantité d’ADN',
        paragraphs: ['Avant de se diviser, la cellule traverse l’interphase : en G1, chaque chromosome a 1 chromatide (quantité Q d’ADN) ; en phase S, l’ADN se réplique (la quantité passe de Q à 2Q, chaque chromosome acquiert 2 chromatides sœurs) ; en G2, la cellule se prépare à la mitose avec 2Q.'],
        table: {
          headers: ['Phase de la mitose', 'Comportement des chromosomes', 'Quantité d’ADN'],
          rows: [
            ['Prophase', 'Condensation des chromosomes à 2 chromatides, disparition enveloppe nucléaire, fuseau', '2Q'],
            ['Métaphase', 'Alignement des chromosomes à 2 chromatides sur la plaque équatoriale', '2Q'],
            ['Anaphase', 'Clivage des centromères ; migration des chromatides sœurs vers les pôles opposés', '2Q → Q par lot'],
            ['Télophase + cytodiérèse', 'Décondensation, réapparition des 2 noyaux, séparation en 2 cellules filles', 'Q dans chaque cellule fille']
          ]
        }
      },
      {
        title: '2. Cytodiérèse animale vs végétale',
        paragraphs: ['À la fin de la télophase, la cellule animale se sépare par étranglement équatorial (anneau contractile), tandis que la cellule végétale (rigide) édifie une nouvelle paroi médiane (phragmoplaste) à partir de vésicules golgiennes.'],
        callouts: [{
          type: 'tip',
          title: 'Mémo PMAT',
          body: 'Prophase (Préparation/condensation) → Métaphase (Milieu/équateur) → Anaphase (Ascension/séparation) → Télophase (Terminaison).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'À quel moment exact du cycle cellulaire la quantité d’ADN par noyau passe-t-elle de 2Q à Q ?',
        solution: 'À la télophase (séparation en deux noyaux fils), amorcée dès la séparation des chromatides en anaphase.'
      },
      {
        title: 'Exercice',
        statement: 'Combien de chromatides possède chaque chromosome en métaphase de mitose ? Et en fin d’anaphase dans chaque pôle ?',
        solution: '2 chromatides en métaphase ; 1 chromatide par chromosome dans chaque lot polaire en anaphase.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi dit-on que la mitose est une division conforme ?',
        solution: 'Parce que les deux cellules filles reçoivent exactement le même nombre de chromosomes et la même information génétique que la cellule mère.'
      },
      {
        title: 'Exercice',
        statement: 'Dans un lycée de Kaolack, des élèves observent au microscope une coupe de pointe de racine d’arachide en germination. Sur 200 cellules comptées : 150 en interphase, 20 en prophase, 10 en métaphase, 8 en anaphase et 12 en télophase. On admet que le cycle cellulaire dure 20 heures.\n1) Calculer la durée de chaque phase.\n2) Quelle est la phase la plus longue ? Que se passe-t-il pendant la phase S ?\n3) Quel est l’intérêt de la mitose pour la plante ?',
        solution: '1) Durée = proportion × 20 h : interphase 150/200 × 20 = 15 h ; prophase 2 h ; métaphase 1 h ; anaphase 0,8 h ; télophase 1,2 h (total 20 h).\n2) L’interphase est la plus longue. Pendant la phase S, l’ADN est répliqué : chaque chromosome passe de une à deux chromatides.\n3) La mitose produit deux cellules filles identiques à la cellule mère : elle assure la croissance de la racine et le renouvellement des cellules, en conservant l’information génétique.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Pendant quelle phase de la mitose les chromosomes s’alignent-ils à l’équateur de la cellule ?',
        options: ['Prophase', 'Métaphase', 'Anaphase', 'Télophase'],
        correctIndex: 1,
        explanation: 'La plaque équatoriale caractérise la métaphase.'
      },
      {
        title: 'Exercice',
        statement: 'La séparation des chromatides sœurs au niveau du centromère caractérise :',
        options: ['La prophase', 'L’anaphase', 'La phase G1', 'La télophase'],
        correctIndex: 1,
        explanation: 'Chaque chromatide devient un chromosome fils migrant vers un pôle.'
      },
      {
        title: 'Exercice',
        statement: 'Si une cellule en G1 possède 2n = 14 chromosomes (quantité Q), en G2 elle possède :',
        options: [
          '4n = 28 chromosomes et 2Q',
          '2n = 14 chromosomes à 2 chromatides et 2Q',
          'n = 7 chromosomes et Q/2',
          '2n = 14 chromosomes à 1 chromatide et Q'
        ],
        correctIndex: 1,
        explanation: 'La réplication double la quantité d’ADN (2 chromatides par chromosome) sans doubler le nombre de centromères.'
      },
      {
        title: 'Exercice',
        statement: 'Dans une cellule végétale, la séparation finale des deux cellules filles se fait par :',
        options: [
          'Un étranglement simple sans paroi',
          'La formation d’une paroi médiane (phragmoplaste)',
          'La dissolution du noyau',
          'La méiose'
        ],
        correctIndex: 1,
        explanation: 'La paroi rigide empêche le pincement membranaire.'
      }
    ],
    lexicon: [
      { term: 'Chromatides sœurs', definition: 'Deux molécules d’ADN identiques issues de la réplication, réunies par un centromère.' },
      { term: 'Plaque équatoriale', definition: 'Plan médian de la cellule où s’alignent les centromères des chromosomes en métaphase.' }
    ]
  },
  {
    id: '1ere-svt-07-chromosomes-caryotype',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 7,
    title: 'Chromosomes et caryotype',
    subtitle: 'Structure de la chromatine au chromosome et formule chromosomique',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Relier chromatine (interphase) et chromosome condensé (mitose)',
      'Lire un caryotype et écrire une formule chromosomique (2n = 46 chez l’Homme)',
      'Dépister les principales anomalies chromosomiques (trisomie 21, syndromes de Turner/Klinefelter)'
    ],
    memo: ['Le caryotype ordonne les chromosomes métaphasiques par paires d’homologues, taille décroissante et position du centromère. Chez l’espèce humaine : 2n = 46 (44 autosomes + XX ou XY).'],
    sections: [
      {
        title: '1. De la chromatine au chromosome',
        paragraphs: ['En interphase, l’ADN est décondensé (chromatine en collier de perles autour des protéines histones) pour permettre transcription et réplication. En mitose, il se super-enroule en bâtonnets visibles au microscope optique : les chromosomes (bloqués souvent en métaphase par la colchicine pour réaliser un caryotype).'],
        table: {
          headers: ['Caryotype humain', 'Formule chromosomique', 'Observation'],
          rows: [
            ['Femme normale', '2n = 46 = 44 A + XX', '22 paires d’autosomes + 2 chromosomes X'],
            ['Homme normal', '2n = 46 = 44 A + XY', '22 paires d’autosomes + X et Y'],
            ['Trisomie 21 (Down)', '2n + 1 = 47', '3 exemplaires du chromosome 21'],
            ['Syndrome de Turner', '2n - 1 = 45 (44 A + X0)', 'Monosomie X (femme stérile)'],
            ['Syndrome de Klinefelter', '2n + 1 = 47 (44 A + XXY)', 'Homme stérile']
          ]
        }
      },
      {
        title: '2. Diploïdie et haploïdie',
        paragraphs: ['Les cellules somatiques possèdent deux lots de chromosomes homologues (l’un paternel, l’un maternel) : elles sont diploïdes (2n). Les gamètes (spermatozoïde, ovule) n’en possèdent qu’un seul lot : ils sont haploïdes (n = 23 chez l’Homme).'],
        callouts: [{
          type: 'note',
          title: 'Rôle de la colchicine',
          body: 'Pour réaliser un caryotype, on ajoute de la colchicine qui bloque les cellules en métaphase où les chromosomes sont les plus condensés et lisibles.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un caryotype d’un individu humain montre 44 autosomes et deux chromosomes sexuels XX, mais 3 chromosomes sur la paire 21. Écrivez sa formule et identifiez l’anomalie.',
        solution: '47 chromosomes (45 A + XX) : trisomie 21 chez une fille.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle est la formule chromosomique d’un spermatozoïde humain normal ?',
        solution: 'n = 23 chromosomes : soit 22 A + X, soit 22 A + Y.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi bloque-t-on les cellules en métaphase plutôt qu’en interphase pour établir un caryotype ?',
        solution: 'En interphase, l’ADN est déroulé en chromatine invisible au microscope optique ; en métaphase, les chromosomes sont maximalement condensés et bien individualisés.'
      },
      {
        title: 'Exercice',
        statement: 'Dans un hôpital de Dakar, un enfant présente une trisomie 21. Son caryotype montre 47 chromosomes avec trois chromosomes 21.\n1) Écrire la formule chromosomique de cet enfant s’il s’agit d’un garçon, et celle d’une fille sans anomalie.\n2) Expliquer l’origine possible de cette anomalie lors de la méiose.\n3) Pourquoi le caryotype est-il le même dans toutes les cellules du corps ?',
        solution: '1) Garçon trisomique : 47, XY, +21. Fille sans anomalie : 46, XX.\n2) Lors de la formation d’un gamète, les deux chromosomes 21 ne se sont pas séparés (non-disjonction) à l’anaphase I ou II. Un gamète avec 24 chromosomes (deux chromosomes 21), fécondé par un gamète normal à 23, donne un zygote à 47 chromosomes.\n3) Le zygote se divise par mitoses, qui conservent le caryotype : toutes les cellules héritent des trois chromosomes 21.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle est la formule chromosomique normale d’une cellule somatique humaine masculine ?',
        options: ['2n = 23', '2n = 46 = 44 A + XY', '2n = 46 = 44 A + XX', 'n = 46'],
        correctIndex: 1,
        explanation: '22 paires d’autosomes (44) plus une paire de gonosomes XY.'
      },
      {
        title: 'Exercice',
        statement: 'Les protéines autour desquelles s’enroule l’ADN pour former la chromatine sont :',
        options: ['Les amylases', 'Les histones', 'L’insuline', 'Les lipides'],
        correctIndex: 1,
        explanation: 'L’ADN s’enroule autour d’octamères d’histones formant des nucléosomes.'
      },
      {
        title: 'Exercice',
        statement: 'Une cellule haploïde issue de la méiose chez l’espèce humaine contient :',
        options: ['46 chromosomes', '23 chromosomes', '44 chromosomes', '92 chromosomes'],
        correctIndex: 1,
        explanation: 'n = 23 chromosomes (un de chaque paire).'
      },
      {
        title: 'Exercice',
        statement: 'La formule 44 A + X0 (45 chromosomes) correspond au :',
        options: ['Syndrome de Turner', 'Syndrome de Klinefelter', 'Syndrome de Down', 'Caryotype normal'],
        correctIndex: 0,
        explanation: 'Absence d’un second chromosome sexuel (monosomie X).'
      }
    ],
    lexicon: [
      { term: 'Caryotype', definition: 'Représentation ordonnée et classée des chromosomes d’une cellule.' },
      { term: 'Diploïde (2n)', definition: 'Cellule possédant deux exemplaires homologues de chaque chromosome.' }
    ]
  },
  {
    id: '1ere-svt-08-meiose-gametes',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 8,
    title: 'La méiose et la formation des gamètes',
    subtitle: 'Division réductionnelle, division équationnelle et brassage génétique',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Décrire les deux divisions successives de la méiose (réductionnelle puis équationnelle)',
      'Expliquer les brassages intrachromosomique (crossing-over) et interchromosomique',
      'Comparer mitose et méiose dans un bilan synthétique'
    ],
    memo: ['La méiose comprend une seule réplication (phase S) suivie de deux divisions : 1re division réductionnelle (séparation des homologues, 2n → n) et 2e division équationnelle (séparation des chromatides sœurs). Elle engendre 4 cellules haploïdes génétiquement différentes.'],
    sections: [
      {
        title: '1. Les deux divisions de la méiose',
        paragraphs: ['À partir d’une cellule diploïde (2n, 2Q après phase S), la méiose I (réductionnelle) apparie les chromosomes homologues en prophase I (tétrades, crossing-over) puis sépare les chromosomes homologues en anaphase I (passage à n chromosomes à 2 chromatides). Sans nouvelle réplication, la méiose II (équationnelle) sépare les chromatides sœurs en anaphase II, donnant 4 cellules haploïdes (n, Q/2 chacune).'],
        table: {
          headers: ['Critère', 'Mitose', 'Méiose'],
          rows: [
            ['Cellules concernées', 'Cellules somatiques (et germinales souches)', 'Cellules germinales uniquement (gamétogenèse)'],
            ['Nombre de divisions', '1 division', '2 divisions successives'],
            ['Cellules filles obtenues', '2 cellules diploïdes (2n) identiques', '4 cellules haploïdes (n) génétiquement variées'],
            ['Appariement des homologues / Crossing-over', 'Non', 'Oui (en Prophase I)']
          ]
        }
      },
      {
        title: '2. Double brassage et diversité des gamètes',
        paragraphs: ['Le brassage intrachromosomique (prophase I) échange des segments entre chromatides d’homologues via les chiasmas (crossing-over). Le brassage interchromosomique (anaphase I) répartit aléatoirement les chromosomes paternels et maternels dans les gamètes (2ⁿ combinaisons possibles, soit 2²³ > 8 millions chez l’Homme sans même compter le crossing-over).'],
        callouts: [{
          type: 'note',
          title: 'Méiose + Fécondation = Stabilité de 2n',
          body: 'La méiose divise par deux le nombre de chromosomes (2n → n), et la fécondation le rétablit (n + n → 2n) tout en amplifiant la diversité.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pour une espèce à 2n = 6 chromosomes, combien de combinaisons différentes de gamètes peut-on obtenir par le seul brassage interchromosomique ?',
        solution: '2³ = 8 combinaisons possibles.'
      },
      {
        title: 'Exercice',
        statement: 'À quelle phase exacte de la méiose se produit le crossing-over (brassage intrachromosomique) ?',
        solution: 'En Prophase I, lors de l’appariement des chromosomes homologues en tétrades.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi n’y a-t-il PAS de phase S entre la méiose I et la méiose II ?',
        solution: 'Parce que les chromosomes ont déjà 2 chromatides en fin de méiose I ; une nouvelle réplication empêcherait le passage à l’état haploïde normal.'
      },
      {
        title: 'Exercice',
        statement: 'Le mil, céréale de base de la région de Kaolack et du Sine-Saloum, a 14 chromosomes dans ses cellules somatiques (2n = 14).\n1) Combien de chromosomes comptent ses gamètes ?\n2) En ne considérant que le brassage interchromosomique, combien de types de gamètes une plante peut-elle produire ?\n3) Combien de zygotes différents peut-on obtenir par fécondation entre deux plantes de ce type ? Quel est l’intérêt de ce brassage ?',
        solution: '1) n = 14 / 2 = 7 chromosomes.\n2) Chaque paire de chromosomes se répartit indépendamment : 2⁷ = 128 types de gamètes.\n3) 128 × 128 = 16 384 combinaisons possibles. Le brassage (interchromosomique, auquel s’ajoute le crossing-over, et la fécondation) crée de la diversité génétique, ce qui permet à la population de mil de s’adapter à des conditions variables (sécheresse, maladies).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La séparation des chromosomes homologues a lieu lors de :',
        options: ['L’anaphase de mitose', 'L’anaphase I de méiose', 'L’anaphase II de méiose', 'La métaphase II'],
        correctIndex: 1,
        explanation: 'C’est l’anaphase I (division réductionnelle) qui sépare les homologues.'
      },
      {
        title: 'Exercice',
        statement: 'Le crossing-over (enjambement) se déroule en :',
        options: ['Prophase I', 'Télophase II', 'Anaphase II', 'Interphase G1'],
        correctIndex: 0,
        explanation: 'Les chromatides non sœurs s’échangent des fragments au niveau des chiasmas.'
      },
      {
        title: 'Exercice',
        statement: 'À l’issue de la méiose complète d’une cellule diploïde à 2n = 8 chromosomes, on obtient :',
        options: [
          '2 cellules à 8 chromosomes',
          '4 cellules à 4 chromosomes (1 chromatide chacun)',
          '4 cellules à 8 chromosomes',
          '2 cellules à 4 chromosomes'
        ],
        correctIndex: 1,
        explanation: '4 cellules haploïdes avec n = 4 chromosomes à 1 chromatide.'
      },
      {
        title: 'Exercice',
        statement: 'Si les deux chromatides d’un chromosome ne se séparent pas en anaphase II, la fécondation peut conduire à :',
        options: ['Une trisomie ou monosomie', 'Un clone parfait', 'Une mitose sans ADN', 'Une paroi cellulosique'],
        correctIndex: 0,
        explanation: 'La non-disjonction produit des gamètes à n+1 ou n-1 chromosomes.'
      }
    ],
    lexicon: [
      { term: 'Crossing-over', definition: 'Échange réciproque de segments de chromatides entre chromosomes homologues en prophase I.' },
      { term: 'Tétrade', definition: 'Ensemble de deux chromosomes homologues appariés, soit quatre chromatides.' }
    ]
  },
  {
    id: '1ere-svt-09-aliments-composition',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 9,
    title: 'Les aliments et leur composition',
    subtitle: 'Glucides, lipides, protides, eau, sels minéraux et tests de caractérisation',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Classer les constituants alimentaires en organiques (glucides, lipides, protides, vitamines) et minéraux (eau, ions)',
      'Connaître les réactifs caractéristiques des principaux aliments simples',
      'Distinguer aliments bâtisseurs, énergétiques et protecteurs'
    ],
    memo: ['Tests clés : Amidon + eau iodée → bleu-violet ; Sucre réducteur + liqueur de Fehling à chaud → précipité rouge brique ; Protéine + réactif du biuret → violet ; Lipide → tache translucide persistante sur papier.'],
    sections: [
      {
        title: '1. Aliments simples et réactifs de mise en évidence',
        paragraphs: ['Nos aliments composés (thiéboudienne, pain, lait, mangue) associent en proportions variées des aliments simples minéraux et organiques.'],
        table: {
          headers: ['Famille / Molécule', 'Rôle principal', 'Test de reconnaissance'],
          rows: [
            ['Amidon (glucide complexe)', 'Énergétique (réserve végétale)', 'Eau iodée (lugol) → coloration bleu-noir'],
            ['Sucres réducteurs (glucose, maltose)', 'Énergétique rapide', 'Liqueur de Fehling à chaud → précipité rouge brique'],
            ['Protides (protéines)', 'Bâtisseur / plastique (croissance, enzymes)', 'Réaction du biuret (CuSO₄ + NaOH) → coloration violette'],
            ['Lipides (graisses, huiles)', 'Énergétique de réserve, membranes', 'Tache translucide sur papier ne disparaissant pas à la chaleur'],
            ['Chlorures / Calcium', 'Minéraux (équilibre hydrique, os)', 'AgNO₃ (précipité blanc noircissant) / Oxalate d’ammonium']
          ]
        }
      },
      {
        title: '2. Valeurs énergétiques des nutriments',
        paragraphs: ['L’oxydation dans l’organisme fournit environ 17 kJ/g (4 kcal/g) pour les glucides et les protides, et 38 kJ/g (9 kcal/g) pour les lipides. L’eau, les sels minéraux et les vitamines n’apportent pas d’énergie (0 kJ) mais sont vitaux pour le métabolisme.'],
        callouts: [{
          type: 'tip',
          title: 'Le saccharose est non réducteur',
          body: 'Le saccharose (sucre de canne) ne réagit pas directement avec la liqueur de Fehling : il faut d’abord l’hydrolyser en glucose + fructose.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un morceau de pain donne un précipité rouge brique avec la liqueur de Fehling à chaud et devient bleu-noir avec l’eau iodée. Que contient-il ?',
        solution: 'Il contient de l’amidon (eau iodée) et des sucres réducteurs (Fehling).'
      },
      {
        title: 'Exercice',
        statement: 'Calculez l’énergie apportée par un plat contenant 60 g de glucides, 20 g de protides et 10 g de lipides.',
        solution: '(60 × 17) + (20 × 17) + (10 × 38) = 1 020 + 340 + 380 = 1 740 kJ (ou 410 kcal).'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi dit-on que les protéines sont des aliments principalement « plastiques » (bâtisseurs) ?',
        solution: 'Parce qu’elles servent avant tout à construire et renouveler les tissus, muscles, membranes et enzymes.'
      },
      {
        title: 'Exercice',
        statement: 'Au lycée de Mbour, on teste quatre aliments : le riz, la pâte d’arachide, le niébé cuit et la mangue mûre. Résultats : le riz colore l’eau iodée en bleu-noir ; la pâte d’arachide laisse une tache translucide sur le papier ; le niébé donne une coloration violette avec le réactif du biuret ; le jus de mangue donne un précipité rouge brique avec la liqueur de Fehling chauffée.\n1) Identifier la substance détectée par chaque test.\n2) Pour 100 g d’arachide grillée on admet 26 g de protides, 49 g de lipides et 16 g de glucides (4 kcal/g pour protides et glucides, 9 kcal/g pour les lipides). Calculer l’énergie apportée.\n3) Pourquoi l’arachide est-elle un aliment très énergétique ?',
        solution: '1) Riz : amidon. Pâte d’arachide : lipides. Niébé : protéines (protides). Mangue : sucres réducteurs (glucose, fructose).\n2) 26 × 4 + 49 × 9 + 16 × 4 = 104 + 441 + 64 = 609 kcal pour 100 g.\n3) Elle contient près de la moitié de sa masse en lipides, qui apportent plus de deux fois plus d’énergie par gramme que les protides ou les glucides.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel réactif met en évidence l’amidon ?',
        options: ['La liqueur de Fehling', 'L’eau iodée (lugol)', 'Le réactif du biuret', 'Le nitrate d’argent'],
        correctIndex: 1,
        explanation: 'L’eau iodée vire du brun-jaune au bleu-violet foncé en présence d’amidon.'
      },
      {
        title: 'Exercice',
        statement: 'À masse égale (1 g), quelle famille libère le plus d’énergie ?',
        options: ['Les glucides (17 kJ)', 'Les lipides (38 kJ)', 'Les protides (17 kJ)', 'Les vitamines (0 kJ)'],
        correctIndex: 1,
        explanation: 'Les lipides fournissent plus du double d’énergie par gramme que les glucides.'
      },
      {
        title: 'Exercice',
        statement: 'La coloration violette au test du biuret révèle la présence :',
        options: ['De protéines / liaisons peptidiques', 'De glucose', 'D’eau', 'De chlorures'],
        correctIndex: 0,
        explanation: 'Le sulfate de cuivre en milieu alcalin complexe les liaisons peptidiques.'
      },
      {
        title: 'Exercice',
        statement: 'Les vitamines sont des molécules :',
        options: [
          'Très énergétiques (50 kJ/g)',
          'Non énergétiques mais indispensables en faible quantité au fonctionnement cellulaire',
          'Uniquement minérales',
          'Toxiques en toute quantité'
        ],
        correctIndex: 1,
        explanation: 'Leur carence provoque des avitaminoses (scorbut pour vitamine C, rachitisme pour vitamine D).'
      }
    ],
    lexicon: [
      { term: 'Aliment plastique', definition: 'Aliment servant principalement à la construction et au renouvellement des cellules et tissus (protéines, calcium).' },
      { term: 'Sucre réducteur', definition: 'Glucide capable de réduire l’oxyde de cuivre de la liqueur de Fehling à chaud (glucose, maltose, lactose).' }
    ]
  },
  {
    id: '1ere-svt-10-digestion-enzymes',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 10,
    title: 'La digestion des aliments et l’action des enzymes',
    subtitle: 'Transformation mécanique et chimique jusqu’aux nutriments',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer digestion mécanique et digestion chimique tout au long du tube digestif',
      'Expliquer la spécificité des enzymes digestives (substrat, pH, température)',
      'Suivre la simplification moléculaire des glucides, protides et lipides'
    ],
    memo: ['La digestion simplifie les grosses macromolécules en petits nutriments solubles (glucose, acides aminés, acides gras + glycérol) grâce à des enzymes spécifiques agissant à 37 °C et à un pH optimal.'],
    sections: [
      {
        title: '1. Étapes de la simplification moléculaire',
        paragraphs: ['Les actions mécaniques (mastication, brassage gastrique, péristaltisme) fragmentent les aliments et augmentent la surface d’attaque des enzymes digestives (hydrolases).'],
        table: {
          headers: ['Macromolécule', 'Enzymes & lieux', 'Nutriments finaux absorbables'],
          rows: [
            ['Amidon', 'Amylase salivaire (bouche, pH 7) & pancréatique + maltase (intestin)', 'Glucose'],
            ['Protéines', 'Pepsine (estomac, pH acide 2) + trypsine & peptidases (intestin, pH 8)', 'Acides aminés'],
            ['Lipides', 'Bile (émulsion sans enzyme) + lipases pancréatique et intestinale', 'Acides gras + glycérol']
          ]
        }
      },
      {
        title: '2. Propriétés des enzymes digestives',
        paragraphs: ['Une enzyme est un biocatalyseur protéique : elle agit à faible dose, accélère l’hydrolyse sans être consommée, présente une double spécificité (de substrat et d’action), et dépend strictement de la température (optimale à 37 °C ; dénaturée irréversiblement à > 60 °C) et du pH (pepsine active uniquement en milieu acide).'],
        callouts: [{
          type: 'warning',
          title: 'Rôle de la bile',
          body: 'Produite par le foie et stockée dans la vésicule biliaire, la bile ne contient AUCUNE enzyme : elle émulsionne les graisses en fines gouttelettes pour faciliter l’action de la lipase.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Dans deux tubes contenant de l’empois d’amidon et de l’amylase salivaire à 37 °C puis à 80 °C, quel tube donne du maltose après 15 min ?',
        solution: 'Uniquement le tube à 37 °C ; à 80 °C, l’enzyme protéique est dénaturée et inactive.'
      },
      {
        title: 'Exercice',
        statement: 'Quels sont les produits finaux de la digestion d’une protéine et d’un triglycéride (lipide) ?',
        solution: 'Protéine → acides aminés ; Lipide → acides gras + glycérol.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi l’amylase salivaire cesse-t-elle d’agir dans l’estomac ?',
        solution: 'Parce que le suc gastrique est très acide (pH ≈ 2), ce qui inactive l’amylase (pH optimal ≈ 7).'
      },
      {
        title: 'Exercice',
        statement: 'Au lycée de Pikine, des élèves constatent qu’un morceau de pain ou de riz mâché longtemps prend un goût sucré. Ils réalisent l’expérience suivante avec de l’empois d’amidon et de la salive : tube 1 à 37 °C ; tube 2 à 0 °C ; tube 3 avec de la salive préalablement bouillie, à 37 °C ; tube 4 à 37 °C avec du jus de citron (pH 2). Après 15 minutes, la liqueur de Fehling chauffée donne un précipité rouge brique dans le tube 1 seulement.\n1) Quelle substance l’amylase salivaire produit-elle à partir de l’amidon ?\n2) Interpréter les résultats des tubes 2, 3 et 4.\n3) Pourquoi la digestion de l’amidon se poursuit-elle dans l’intestin grêle ?',
        solution: '1) L’amylase hydrolyse l’amidon en sucres plus simples (maltose, glucose), réducteurs : d’où le goût sucré et le test de Fehling positif.\n2) Tube 2 : le froid ralentit l’enzyme. Tube 3 : la chaleur a dénaturé l’amylase, elle est inactive. Tube 4 : un pH très acide inactive l’enzyme, qui agit à un pH voisin de la neutralité. Une enzyme dépend donc de la température et du pH.\n3) L’action de l’amylase salivaire est interrompue dans l’estomac acide. L’amylase pancréatique, déversée dans l’intestin grêle, prend le relais et achève la digestion jusqu’au glucose.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel est le nutriment final issu de la digestion complète de l’amidon ?',
        options: ['Les acides aminés', 'Le glucose', 'Le glycérol', 'La bile'],
        correctIndex: 1,
        explanation: 'Amidon → maltose (par l’amylase) → glucose (par la maltase).'
      },
      {
        title: 'Exercice',
        statement: 'La pepsine gastrique agit efficacement à un pH :',
        options: ['Basique (pH 9)', 'Neutre (pH 7)', 'Acide (pH ≈ 2)', 'Égal à 14'],
        correctIndex: 2,
        explanation: 'L’acide chlorhydrique de l’estomac active le pepsinogène en pepsine.'
      },
      {
        title: 'Exercice',
        statement: 'Le rôle principal de la bile est :',
        options: [
          'De digérer directement les protéines',
          'D’émulsionner les lipides en fines gouttelettes',
          'D’hydrolyser l’amidon en glucose',
          'De produire du dioxygène'
        ],
        correctIndex: 1,
        explanation: 'Les sels biliaires augmentent la surface d’action des lipases.'
      },
      {
        title: 'Exercice',
        statement: 'À 0 °C, une enzyme est ; à 90 °C, elle est :',
        options: [
          'Dénaturée / activée',
          'Inactivée réversiblement / dénaturée irréversiblement',
          'Détruite / intacte',
          'Toujours maximale'
        ],
        correctIndex: 1,
        explanation: 'Le froid ralentit ou bloque réversiblement ; la forte chaleur détruit la structure 3D de la protéine.'
      }
    ],
    lexicon: [
      { term: 'Enzyme', definition: 'Protéine biocatalyseur accélérant une réaction biochimique spécifique.' },
      { term: 'Émulsion', definition: 'Dispersion de fines gouttelettes lipidiques dans un milieu aqueux sous l’action des sels biliaires.' }
    ]
  },
  {
    id: '1ere-svt-11-absorption-intestinale',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 11,
    title: 'L’absorption intestinale et le devenir des nutriments',
    subtitle: 'Villosités intestinales, voie sanguine et voie lymphatique',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Décrire la structure adaptée de la paroi de l’intestin grêle (valvules, villosités, microvillosités)',
      'Distinguer les deux voies d’absorption (sanguine vs lymphatique)',
      'Suivre l’utilisation des nutriments dans l’organisme (assimilation, stockage)'
    ],
    memo: ['Grâce aux replis, villosités et microvillosités, l’intestin grêle offre une surface d’échange immense (~200 m²). Eau, sels, glucose et acides aminés passent dans le sang (veine porte hépatique) ; les lipides passent surtout dans la lymphe.'],
    sections: [
      {
        title: '1. Une surface d’absorption optimisée',
        paragraphs: ['L’absorption intestinale est le passage des nutriments de la lumière de l’intestin grêle vers le milieu intérieur (sang et lymphe). La paroi présente trois niveaux de replis (valvules conniventes, millions de villosités et bordure en brosse de microvillosités), une paroi épithéliale très fine (1 seule couche d’entérocytes) et une riche vascularisation.'],
        table: {
          headers: ['Voie d’absorption', 'Nutriments transportés', 'Trajet anatomique'],
          rows: [
            ['Voie sanguine', 'Glucose, acides aminés, eau, sels minéraux, vitamines hydrosolubles', 'Capillaires des villosités → Veine porte → Foie → Veine cave → Cœur'],
            ['Voie lymphatique (chylifère)', 'Acides gras à longue chaîne, glycérol (reconstitués en chylomicrons), vitamines liposolubles (A, D, E, K)', 'Vaisseau chylifère → Canal thoracique → Veine sous-clavière → Cœur']
          ]
        }
      },
      {
        title: '2. Devenir des nutriments',
        paragraphs: ['Le foie régule la glycémie en stockant l’excès de glucose sous forme de glycogène (glycogenèse). Les nutriments distribués aux cellules servent soit de carburant énergétique (respiration), soit à la synthèse de nouvelles molécules (assimilation).'],
        callouts: [{
          type: 'tip',
          title: 'Finesse et surface',
          body: 'Une grande surface (~200 m²), une faible épaisseur (quelques µm) et une forte irrigation font de la muqueuse intestinale une surface d’échange idéale.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Citez les trois niveaux d’amplification de la surface interne de l’intestin grêle.',
        solution: 'Les valvules conniventes (replis circulaires), les villosités intestinales et les microvillosités des entérocytes.'
      },
      {
        title: 'Exercice',
        statement: 'Après un repas riche en huile d’arachide, quel liquide biologique devient laiteux (chyle) ?',
        solution: 'La lymphe des vaisseaux chylifères, chargée de gouttelettes lipidiques (chylomicrons).'
      },
      {
        title: 'Exercice',
        statement: 'Quel organe reçoit en premier le sang chargé de glucose et d’acides aminés issu de l’intestin ?',
        solution: 'Le foie, via la veine porte hépatique.'
      },
      {
        title: 'Exercice',
        statement: 'L’intestin grêle d’un adulte mesure environ 6 m de long pour 3 cm de diamètre. On le modélise par un cylindre lisse. Les replis, les villosités et les microvillosités multiplient la surface d’absorption par environ 500. Un enfant de Pikine atteint de diarrhée reçoit une solution de réhydratation orale contenant de l’eau, du sel et du glucose.\n1) Calculer la surface du cylindre lisse, puis la surface réelle d’absorption.\n2) Expliquer le rôle de ces dispositions anatomiques.\n3) Pourquoi la solution de réhydratation contient-elle du glucose ?',
        solution: '1) Surface lisse = π × 0,03 × 6 ≈ 0,57 m². Surface réelle ≈ 0,57 × 500 ≈ 280 m².\n2) Une très grande surface, très vascularisée, de cellules à bordure en brosse augmente les échanges : les nutriments passent dans le sang et la lymphe de manière efficace.\n3) Le glucose est absorbé avec le sodium par un même transporteur, ce qui entraîne l’eau : il facilite la réabsorption de l’eau et du sel malgré la diarrhée.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Par quelle voie principale passent les acides gras à longue chaîne après absorption ?',
        options: ['La voie sanguine directe vers le foie', 'La voie lymphatique (vaisseaux chylifères)', 'Les bronches', 'Les reins'],
        correctIndex: 1,
        explanation: 'Ils rejoignent la circulation générale par le canal thoracique.'
      },
      {
        title: 'Exercice',
        statement: 'Le glucose et les acides aminés empruntent :',
        options: ['La voie sanguine via la veine porte hépatique', 'La lymphe uniquement', 'L’œsophage', 'La trachée'],
        correctIndex: 0,
        explanation: 'Ils passent dans les capillaires sanguins des villosités puis vers le foie.'
      },
      {
        title: 'Exercice',
        statement: 'Sous quelle forme le foie stocke-t-il le glucose excédentaire après un repas ?',
        options: ['Amidon', 'Glycogène', 'Cellulose', 'Urée'],
        correctIndex: 1,
        explanation: 'Le glycogène est le polymère de réserve du glucose chez les animaux.'
      },
      {
        title: 'Exercice',
        statement: 'L’absorption des nutriments a lieu essentiellement dans :',
        options: ['L’estomac', 'L’intestin grêle', 'Le gros intestin uniquement', 'La bouche'],
        correctIndex: 1,
        explanation: 'Sa longueur et ses villosités assurent presque toute l’absorption.'
      }
    ],
    lexicon: [
      { term: 'Villosité intestinale', definition: 'Repli microscopique de la muqueuse intestinale contenant capillaires sanguins et vaisseau chylifère.' },
      { term: 'Glycogène', definition: 'Glucide complexe de réserve stocké dans le foie et les muscles.' }
    ]
  },
  {
    id: '1ere-svt-12-respiration-cellulaire',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 12,
    title: 'La respiration cellulaire et l’ATP',
    subtitle: 'Oxydation complète du glucose et rôle de la mitochondrie',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Écrire le bilan global de la respiration cellulaire aérobie',
      'Localiser glycolyse (hyaloplasme) et cycle de Krebs / chaîne respiratoire (mitochondrie)',
      'Expliquer le rôle de l’ATP comme monnaie énergétique universelle'
    ],
    memo: ['Bilan de la respiration : C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + énergie (~36 à 38 ATP par glucose). La glycolyse a lieu dans le cytoplasme ; l’oxydation complète se fait dans les mitochondries.'],
    sections: [
      {
        title: '1. Étapes de la respiration aérobie',
        paragraphs: ['En présence de dioxygène (O₂), le glucose est totalement dégradé en déchets minéraux sans valeur énergétique (CO₂ et H₂O), libérant une grande quantité d’énergie dont ~40 % est captée sous forme d’ATP et le reste dissipé en chaleur.'],
        table: {
          headers: ['Étape', 'Lieu cellulaire', 'Bilan / Produits majeurs'],
          rows: [
            ['1. Glycolyse', 'Hyaloplasme (cytoplasme)', '1 Glucose → 2 Pyruvates + 2 ATP + 2 NADH (sans O₂)'],
            ['2. Cycle de Krebs', 'Matrice mitochondriale', 'Dégradation du pyruvate en CO₂ + transporteurs réduits (NADH, FADH₂)'],
            ['3. Chaîne respiratoire & phosphorylation oxydative', 'Membrane interne (crêtes mitochondriales)', 'Consommation de O₂ (accepteur final) → H₂O + ~32-34 ATP']
          ]
        }
      },
      {
        title: '2. L’ATP, monnaie énergétique de la cellule',
        paragraphs: ['L’ATP (Adénosine Triphosphate) stocke l’énergie dans ses liaisons phosphate. Son hydrolyse (ATP → ADP + Pi + ~30,5 kJ/mol) fournit immédiatement l’énergie nécessaire à la contraction musculaire, au transport actif et aux biosynthèses.'],
        callouts: [{
          type: 'note',
          title: 'Rôle du dioxygène',
          body: 'Le O₂ respiré sert d’accepteur final d’électrons et de protons dans la mitochondrie pour former H₂O ; le CO₂ rejeté provient de la décarboxylation du glucose.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Écrivez l’équation bilan équilibrée de la respiration cellulaire à partir d’une mole de glucose.',
        solution: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + énergie (36 à 38 ATP + chaleur).'
      },
      {
        title: 'Exercice',
        statement: 'Quel est le devenir des deux molécules de pyruvate issues de la glycolyse en présence d’O₂ ?',
        solution: 'Elles entrent dans la mitochondrie pour y être complètement oxydées via le cycle de Krebs et la chaîne respiratoire.'
      },
      {
        title: 'Exercice',
        statement: 'Calculez le quotient respiratoire (QR = V_CO2 rejeté / V_O2 consommé) pour l’oxydation du glucose.',
        solution: 'QR = 6 CO₂ / 6 O₂ = 1.'
      },
      {
        title: 'Exercice',
        statement: 'Un coureur du cross de Dakar brûle du glucose dans ses muscles. Équation de la respiration : C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O. Masse molaire du glucose : 180 g/mol ; volume molaire des gaz : 24 L/mol. Une mole de glucose produit environ 36 ATP en respiration et 2 ATP en fermentation lactique. On prend 30 kJ par mole d’ATP, et 2 870 kJ par mole de glucose.\n1) Pour 18 g de glucose, calculer le volume de dioxygène consommé et de dioxyde de carbone produit.\n2) Calculer le rendement énergétique de la respiration et celui de la fermentation lactique.\n3) Que peut-on en conclure sur les effets du manque de dioxygène ?',
        solution: '1) 18 g = 0,1 mol de glucose ; O₂ consommé : 0,6 mol, soit 0,6 × 24 = 14,4 L ; CO₂ produit : 0,6 mol, soit 14,4 L.\n2) Respiration : 36 × 30 / 2 870 ≈ 38 %. Fermentation lactique : 2 × 30 / 2 870 ≈ 2 %.\n3) Sans dioxygène suffisant, la cellule passe à la fermentation : le rendement est 18 fois plus faible, la fatigue apparaît vite et l’acide lactique s’accumule.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Où se déroule la glycolyse (transformation du glucose en 2 pyruvates) ?',
        options: ['Dans le noyau', 'Dans le hyaloplasme (cytoplasme)', 'Dans la paroi', 'Dans les chloroplastes'],
        correctIndex: 1,
        explanation: 'La glycolyse est cytoplasmique et ne nécessite pas d’O₂.'
      },
      {
        title: 'Exercice',
        statement: 'Quel organite est indispensable aux étapes aérobies produisant la majorité de l’ATP ?',
        options: ['Le lysosome', 'La mitochondrie', 'L’appareil de Golgi', 'La vacuole'],
        correctIndex: 1,
        explanation: 'Cycle de Krebs et chaîne respiratoire s’y déroulent.'
      },
      {
        title: 'Exercice',
        statement: 'Le quotient respiratoire (QR) du glucose vaut :',
        options: ['0,7', '0,8', '1,0', '1,5'],
        correctIndex: 2,
        explanation: '6 molécules de CO₂ rejetées pour 6 molécules de O₂ consommées.'
      },
      {
        title: 'Exercice',
        statement: 'L’hydrolyse de l’ATP produit :',
        options: ['De l’ADN', 'De l’ADP + Pi + énergie utilisable', 'Du glucose', 'Du dioxygène'],
        correctIndex: 1,
        explanation: 'La rupture de la liaison terminale libère l’énergie cellulaire.'
      }
    ],
    lexicon: [
      { term: 'ATP', definition: 'Adénosine Triphosphate : molécule universelle servant de vecteur immédiat d’énergie dans les cellules.' },
      { term: 'Glycolyse', definition: 'Voie métabolique cytoplasmique oxydant partiellement 1 glucose en 2 pyruvates.' }
    ]
  },
  {
    id: '1ere-svt-13-fermentations',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 13,
    title: 'Les fermentations et le bilan énergétique comparé',
    subtitle: 'Fermentation alcoolique, fermentation lactique et rendement',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Écrire les bilans des fermentations alcoolique et lactique en anaérobiose',
      'Comparer le rendement énergétique de la respiration (~36-38 ATP) et de la fermentation (2 ATP)',
      'Relier les fermentations aux applications agroalimentaires et à l’effort musculaire'
    ],
    memo: ['En absence de O₂ (anaérobiose), la dégradation du glucose est partielle : elle se limite au cytoplasme et ne produit que 2 ATP par glucose (rendement ~2 %), laissant un résidu organique énergétique (éthanol ou acide lactique).'],
    sections: [
      {
        title: '1. Deux fermentations majeures',
        paragraphs: ['Les fermentations se déroulent entièrement dans le hyaloplasme, sans intervention des mitochondries ni de O₂.'],
        table: {
          headers: ['Voie métabolique', 'Équation bilan (à partir du glucose)', 'Bilan ATP & Exemples'],
          rows: [
            ['Fermentation alcoolique', 'C₆H₁₂O₆ → 2 C₂H₅OH (éthanol) + 2 CO₂', '2 ATP ; levures (pain qui lève, bière/vin)'],
            ['Fermentation lactique', 'C₆H₁₂O₆ → 2 CH₃-CHOH-COOH (acide lactique)', '2 ATP ; bactéries du yaourt/lait caillé, muscle en effort intense'],
            ['Respiration aérobie (rappel)', 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O', '36 à 38 ATP ; rendement ≈ 40 %']
          ]
        }
      },
      {
        title: '2. Rendement et applications',
        paragraphs: ['Lors d’un sprint intense où l’apport en O₂ est insuffisant, nos fibres musculaires complètent leur énergie par fermentation lactique, produisant de l’acide lactique. En industrie alimentaire (lait caillé au Sénégal, boulangerie), on exploite la fermentation lactique (Lactobacillus) ou alcoolique (Saccharomyces).'],
        callouts: [{
          type: 'warning',
          title: 'Déchets organiques énergétiques',
          body: 'Contrairement à CO₂ et H₂O, l’éthanol et l’acide lactique contiennent encore beaucoup d’énergie chimique non exploitée.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pourquoi une levure placée en milieu privé d’O₂ consomme-t-elle beaucoup plus de glucose qu’en milieu aéré pour produire la même quantité d’ATP ?',
        solution: 'Parce que la fermentation ne donne que 2 ATP par glucose contre ~36-38 ATP en respiration : il faut environ 18 fois plus de glucose.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi la pâte à pain gonfle-t-elle sous l’action des levures de boulanger ?',
        solution: 'Les levures réalisent la fermentation alcoolique en produisant du gaz CO₂ qui fait lever la pâte (l’éthanol s’évapore à la cuisson).'
      },
      {
        title: 'Exercice',
        statement: 'Calculez le rendement de la fermentation lactique sachant que 2 ATP stockent ~61 kJ et 1 mole de glucose contient 2 840 kJ.',
        solution: '(61 / 2 840) × 100 ≈ 2,15 % (contre ~40 % en respiration).'
      },
      {
        title: 'Exercice',
        statement: 'En Casamance, la sève du palmier récoltée le matin fermente en quelques heures et donne du vin de palme. Cette fermentation est réalisée par des levures : C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. On donne : M(glucose) = 180 g/mol, M(éthanol) = 46 g/mol, volume molaire = 24 L/mol.\n1) À partir de 90 g de glucose, calculer la masse d’éthanol et le volume de CO₂ produits.\n2) Quel est le bilan énergétique de cette fermentation ?\n3) Le lait caillé consommé à Dakar résulte d’une autre fermentation. Laquelle, et pourquoi le lait épaissit-il ?',
        solution: '1) 90 g = 0,5 mol de glucose, d’où 1 mol d’éthanol, soit 46 g, et 1 mol de CO₂, soit 24 L.\n2) La fermentation alcoolique ne produit que 2 ATP par glucose, ce qui est un faible rendement par rapport à la respiration, car l’oxydation du glucose est incomplète.\n3) C’est la fermentation lactique : des bactéries transforment le lactose en acide lactique. L’acidification fait coaguler la caséine, protéine du lait, qui épaissit.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Combien de molécules d’ATP sont produites net par mole de glucose lors d’une fermentation ?',
        options: ['38 ATP', '18 ATP', '2 ATP', '0 ATP'],
        correctIndex: 2,
        explanation: 'Seule la glycolyse produit 2 ATP nets par glucose.'
      },
      {
        title: 'Exercice',
        statement: 'La fabrication du yaourt et du lait caillé repose sur :',
        options: [
          'La fermentation lactique (transformation du lactose en acide lactique)',
          'La photosynthèse',
          'La respiration mitochondriale uniquement',
          'La fermentation acétique uniquement'
        ],
        correctIndex: 0,
        explanation: 'L’acidification fait coaguler les protéines du lait (caséine).'
      },
      {
        title: 'Exercice',
        statement: 'Quelle différence distingue la fermentation alcoolique de la fermentation lactique ?',
        options: [
          'La fermentation alcoolique dégage du CO₂, pas la fermentation lactique',
          'La fermentation lactique consomme du O₂',
          'La fermentation alcoolique produit 38 ATP',
          'Aucune différence'
        ],
        correctIndex: 0,
        explanation: 'Le pyruvate est décarboxylé en acétaldéhyde + CO₂ puis réduit en éthanol.'
      },
      {
        title: 'Exercice',
        statement: 'Dans le muscle humain lors d’un effort bref et très intense, l’accumulation d’acide lactique provient de :',
        options: ['La fermentation lactique', 'La digestion gastrique', 'La photosynthèse', 'L’osmose'],
        correctIndex: 0,
        explanation: 'Elle supplée temporairement un apport insuffisant en dioxygène.'
      }
    ],
    lexicon: [
      { term: 'Anaérobiose', definition: 'Conditions de vie ou de réaction biochimique en absence de dioxygène.' },
      { term: 'Rendement énergétique', definition: 'Pourcentage de l’énergie chimique du substrat effectivement converti en ATP utilisable.' }
    ]
  },
  {
    id: '1ere-svt-14-besoins-energetiques',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 14,
    title: 'Les besoins énergétiques et nutritionnels de l’organisme',
    subtitle: 'Dépense énergétique, métabolisme de base et calorimétrie (S2)',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Mesurer la dépense énergétique par calorimétrie directe et indirecte (thermique respiratoire)',
      'Définir le métabolisme de base (MB) et ses facteurs de variation',
      'Calculer la dépense énergétique totale selon l’activité'
    ],
    memo: ['La dépense énergétique totale = Métabolisme de base + Thermorégulation + Travail digestif + Activité physique. Le métabolisme de base se mesure à jeun, au repos complet et à neutralité thermique (~18-20 °C habillé).'],
    sections: [
      {
        title: '1. Mesure de la dépense énergétique',
        paragraphs: ['En calorimétrie directe, on mesure la chaleur dégagée dans une chambre calorimétrique. En calorimétrie indirecte (plus simple), on mesure le volume de dioxygène consommé : 1 litre d’O₂ consommé libère environ 20 kJ (équivalent énergétique moyen du O₂ pour une alimentation mixte).'],
        table: {
          headers: ['Facteur', 'Influence sur le métabolisme de base (MB)'],
          rows: [
            ['Âge', 'Plus élevé chez l’enfant/adolescent en croissance ; diminue avec l’âge'],
            ['Sexe', 'Légèrement plus élevé chez l’homme (masse musculaire plus importante)'],
            ['État physiologique', 'Augmente lors de la grossesse, l’allaitement et la fièvre'],
            ['Surface corporelle', 'Proportionnel à la surface corporelle (exprimé en kJ/m²/h)']
          ]
        }
      },
      {
        title: '2. Conditions de mesure du métabolisme de base',
        paragraphs: ['Le métabolisme de base (MB) représente l’énergie minimale vitale (cœur, cerveau, poumons, tonus). Il se mesure sur un sujet éveillé, allongé au repos total, à jeun depuis 12 heures et à température de neutralité thermique (~6 000 à 7 000 kJ/jour chez un adulte).'],
        callouts: [{
          type: 'tip',
          title: 'Calcul par calorimétrie indirecte',
          body: 'Dépense énergétique (kJ) ≈ Volume d’O₂ consommé (en L) × 20 kJ/L.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un élève consomme 18 L de O₂ en une heure lors d’un exercice modéré. Estimez sa dépense énergétique horaire.',
        solution: '18 × 20 = 360 kJ/h.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi doit-on être à jeun depuis 12 h et à neutralité thermique pour mesurer le métabolisme de base ?',
        solution: 'Pour éliminer les dépenses liées à la digestion (action dynamique spécifique) et à la lutte contre le froid ou la chaleur.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi une femme allaitante a-t-elle des besoins énergétiques et protéiques accrus ?',
        solution: 'Parce que la synthèse du lait maternel exige un supplément d’énergie (~2 000 kJ/j) et de nutriments bâtisseurs.'
      },
      {
        title: 'Exercice',
        statement: 'Un lycéen de Dakar a un métabolisme de base de 1 700 kcal par jour. Son niveau d’activité physique (NAP) est de 1,6. Un lutteur du même âge s’entraîne trois heures par jour : son métabolisme de base est identique mais son NAP vaut 2,2. On rappelle 1 kcal = 4,18 kJ.\n1) Calculer la dépense énergétique journalière du lycéen en kcal puis en kJ.\n2) Calculer celle du lutteur et comparer.\n3) Citer deux facteurs qui font varier les besoins énergétiques.',
        solution: '1) Dépense = MB × NAP = 1 700 × 1,6 = 2 720 kcal, soit 2 720 × 4,18 ≈ 11 370 kJ.\n2) Lutteur : 1 700 × 2,2 = 3 740 kcal (≈ 15 630 kJ), soit environ 1 020 kcal de plus que le lycéen, soit 37 % de plus.\n3) L’activité physique, l’âge, le sexe, la taille, la température ambiante, la grossesse ou l’allaitement.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle condition N’EST PAS requise pour mesurer le métabolisme de base ?',
        options: [
          'Être à jeun depuis 12 heures',
          'Courir à vitesse maximale',
          'Être à neutralité thermique',
          'Être allongé au repos musculaire'
        ],
        correctIndex: 1,
        explanation: 'Le métabolisme de base correspond à la dépense minimale au repos absolu.'
      },
      {
        title: 'Exercice',
        statement: 'En calorimétrie indirecte, 1 litre de O₂ consommé correspond en moyenne à :',
        options: ['1 kJ', '20 kJ', '100 kJ', '38 kJ'],
        correctIndex: 1,
        explanation: 'Le coefficient thermique du dioxygène est d’environ 20 kJ/L (4,8 kcal/L).'
      },
      {
        title: 'Exercice',
        statement: 'La dépense énergétique d’un individu augmente fortement en cas de :',
        options: ['Sommeil profond', 'Travail physique intense ou froid rigoureux', 'Repos prolongé', 'Jeûne'],
        correctIndex: 1,
        explanation: 'L’activité musculaire et la thermogenèse contre le froid consomment beaucoup d’ATP.'
      },
      {
        title: 'Exercice',
        statement: 'L’unité internationale de l’énergie nutritionnelle est :',
        options: ['Le watt', 'Le joule (kJ)', 'Le newton', 'Le volt'],
        correctIndex: 1,
        explanation: '1 kcal = 4,18 kJ.'
      }
    ],
    lexicon: [
      { term: 'Métabolisme de base', definition: 'Dépense énergétique minimale indispensable au maintien des fonctions vitales au repos.' },
      { term: 'Calorimétrie indirecte', definition: 'Estimation de la dépense énergétique à partir de la consommation de dioxygène.' }
    ]
  },
  {
    id: '1ere-svt-15-rations-equilibre-nutritionnel',
    classId: 'premiere',
    subjectId: 'svt',
    chapterNumber: 15,
    title: 'Rations alimentaires et équilibre nutritionnel',
    subtitle: 'Adaptation des rations et maladies nutritionnelles (kwashiorkor, marasme, obésité)',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Définir une ration alimentaire équilibrée qualitativement et quantitativement (règle GPL)',
      'Adapter la ration à l’âge, au sexe, à l’activité et à l’état physiologique',
      'Expliquer les causes et signes des maladies par carence (kwashiorkor, marasme) ou par excès'
    ],
    memo: ['Une ration équilibrée couvre les besoins énergétiques (environ 55-60 % glucides, 25-30 % lipides, 12-15 % protides) et qualitatifs (acides aminés et acides gras essentiels, vitamines, minéraux, fibres, eau).'],
    sections: [
      {
        title: '1. Règles d’équilibre quantitatif et qualitatif',
        paragraphs: ['Les apports doivent égaler les dépenses et respecter la règle du « 421 GPL » (en parts ou pourcentages énergétiques : ~55 % glucides, ~30 % lipides, ~15 % protides), tout en variant protéines animales et végétales (céréales + légumineuses comme mil/niébé) pour réunir les 8 acides aminés indispensables.'],
        table: {
          headers: ['Trouble nutritionnel', 'Cause principale', 'Signes caractéristiques'],
          rows: [
            ['Kwashiorkor', 'Carence sévère en protéines (sevrage brutal vers bouillie pauvre)', 'Œdèmes (ventre ballonné, membres), retard de croissance, cheveux roux cassants'],
            ['Marasme', 'Carence globale en énergie ET protéines (sous-alimentation)', 'Maigreur extrême, fonte musculaire, visage ridé sans œdèmes'],
            ['Obésité & diabète type 2', 'Excès énergétique durable (sucres, graisses) + sédentarité', 'IMC ≥ 30 kg/m², risques cardiovasculaires'],
            ['Anémie ferriprive / Goitre', 'Carence en fer / carence en iode', 'Fatigue, pâleur / hypertrophie de la thyroïde']
          ]
        }
      },
      {
        title: '2. Variété des rations selon les individus',
        paragraphs: ['On distingue la ration d’entretien (adulte sédentaire, ~9 000 à 10 500 kJ/j), la ration de croissance (enfant/adolescent, riche en protéines, calcium et vitamine D), la ration de travail (sportif/ouvrier, riche en glucides) et la ration de la femme enceinte/allaitante.'],
        callouts: [{
          type: 'tip',
          title: 'Complémentarité céréales + légumineuses',
          body: 'Associer mil/riz (pauvre en lysine) et niébé/arachide (riche en lysine) fournit des protéines végétales complètes et économiques.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Distinguez le kwashiorkor du marasme chez le jeune enfant.',
        solution: 'Le kwashiorkor résulte d’une carence protéique (avec œdèmes caractéristiques), tandis que le marasme résulte d’une carence globale calorique et protéique (maigreur extrême sans œdèmes).'
      },
      {
        title: 'Exercice',
        statement: 'Un homme mesure 1,75 m et pèse 98 kg. Calculez son IMC = m / t² et concluez.',
        solution: 'IMC = 98 / (1,75)² = 98 / 3,0625 = 32 kg/m² ≥ 30 : il est en situation d’obésité.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi recommande-t-on le sel iodé dans les régions éloignées de la mer ?',
        solution: 'Pour prévenir la carence en iode responsable du goitre endémique et des troubles du développement thyroïdien.'
      },
      {
        title: 'Exercice',
        statement: 'La ration d’une journée d’un élève de Dakar, avec un thiéboudienne comprenant une grande portion de riz, apporte : 70 g de protides, 80 g de lipides et 380 g de glucides. On rappelle 4 kcal/g pour les protides et glucides, 9 kcal/g pour les lipides. Les apports recommandés sont d’environ 10 à 15 % pour les protides, 30 à 35 % pour les lipides, 50 à 55 % pour les glucides.\n1) Calculer l’énergie totale de la ration.\n2) Calculer la part de chaque catégorie d’aliments.\n3) La ration est-elle équilibrée ? Que conseiller ?',
        solution: '1) 70 × 4 + 80 × 9 + 380 × 4 = 280 + 720 + 1 520 = 2 520 kcal.\n2) Protides : 280 / 2 520 ≈ 11 % ; lipides : 720 / 2 520 ≈ 29 % ; glucides : 1 520 / 2 520 ≈ 60 %.\n3) Les glucides dépassent la recommandation et les lipides sont un peu en dessous. Il faut réduire la quantité de riz et augmenter les légumes, le poisson et le niébé, riches en fibres, vitamines et protéines.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Le kwashiorkor est dû principalement à :',
        options: [
          'Un excès de vitamines',
          'Une carence sévère en protéines (souvent au sevrage)',
          'Un excès de sel iodé',
          'Une consommation excessive d’eau'
        ],
        correctIndex: 1,
        explanation: 'Le manque d’acides aminés provoque une baisse des protéines plasmatiques et des œdèmes.'
      },
      {
        title: 'Exercice',
        statement: 'Dans une ration alimentaire équilibrée, les glucides doivent fournir environ :',
        options: ['10 % de l’énergie', '55 à 60 % de l’énergie', '90 % de l’énergie', '0 %'],
        correctIndex: 1,
        explanation: 'Les glucides constituent le carburant principal de l’organisme.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle carence minérale provoque fréquemment le goitre ?',
        options: ['Calcium', 'Iode', 'Potassium', 'Magnésium'],
        correctIndex: 1,
        explanation: 'La glande thyroïde utilise l’iode pour fabriquer ses hormones.'
      },
      {
        title: 'Exercice',
        statement: 'L’association alimentaire « riz + haricot (niébé) » est intéressante car elle :',
        options: [
          'Supprime toute eau',
          'Permet de réunir tous les acides aminés essentiels',
          'Remplace les vitamines',
          'Ne contient aucun glucide'
        ],
        correctIndex: 1,
        explanation: 'Les acides aminés déficitaires de l’un sont compensés par l’autre.'
      }
    ],
    lexicon: [
      { term: 'Ration alimentaire', definition: 'Quantité et nature d’aliments qu’un individu doit consommer en 24 h pour couvrir ses besoins.' },
      { term: 'Acide aminé essentiel', definition: 'Acide aminé que l’organisme ne sait pas synthétiser et qui doit être apporté par l’alimentation.' }
    ]
  }
];
