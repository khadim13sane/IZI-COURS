export const LESSONS_2NDE_SVT = [
  {
    id: '2nde-svt-01-structure-ecosysteme',
    classId: 'seconde',
    subjectId: 'svt',
    series: 'L & S',
    title: 'Structure d’un écosystème',
    subtitle: 'Biotope, biocénose, peuplement végétal et animal, et méthodes d’étude sur le terrain.',
    duration: '8 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir écosystème, biotope, biocénose et peuplement',
      'Maîtriser les techniques d’échantillonnage du peuplement végétal (quadrat, transect) et animal',
      'Relier la répartition des êtres vivants aux conditions physiques et chimiques du milieu'
    ],
    memo: [
      'Écosystème = Biotope (milieu physico-chimique) + Biocénose (ensemble des êtres vivants) + leurs interactions.',
      'Étude de la végétation : méthode du quadrat (aire minimale, abondance-dominance) et transect (profil de végétation).',
      'Biomasse : masse de matière sèche ou fraîche des êtres vivants par unité de surface ou de volume.'
    ],
    sections: [
      {
        title: '1. Composantes d’un écosystème : biotope et biocénose',
        body: [
          'Un écosystème est une unité fonctionnelle formée par un milieu de vie physico-chimique appelé biotope (sol, eau, lumière, température, salinité) et par l’ensemble des êtres vivants qui l’habitent et interagissent : la biocénose (phytocénose pour les végétaux, zoocénose pour les animaux, micro-organismes).',
          'Au Sénégal, la mangrove du Sine-Saloum, le lac de Guiers ou la savane arborée de Bandia constituent des écosystèmes distincts où chaque espèce occupe une niche écologique précise.'
        ],
        table: {
          headers: ['Concept', 'Définition', 'Exemple (mangrove du Saloum)'],
          rows: [
            ['Biotope', 'Support minéral et paramètres physico-chimiques', 'Vase salée, eau saumâtre, marées, fort ensoleillement'],
            ['Biocénose', 'Communauté des êtres vivants du milieu', 'Palétuviers, huîtres, crabes violonistes, oiseaux, poissons'],
            ['Stratification', 'Étagement vertical de la végétation', 'Strates herbacée, arbustive et arborescente'],
            ['Aire minimale', 'Plus petite surface contenant presque toutes les espèces du milieu', 'Carrés emboîtés (1 m², 2 m², 4 m²...) jusqu’au palier']
          ]
        }
      },
      {
        title: '2. Étude quantitative du peuplement végétal et animal',
        body: [
          'Sur le terrain, on évalue la végétation par des relevés floristiques (quadrats de surface supérieure à l’aire minimale) en mesurant l’abondance-dominance et la fréquence de chaque espèce, ou par un transect le long d’un gradient (par exemple de la plage vers l’intérieur des terres).',
          'Pour la faune, on utilise des pièges adaptés (filets fauchoirs, pièges Barber, appareil de Berlèse pour la microfaune du sol) et on estime les effectifs par comptage direct ou capture-marquage-recapture.'
        ]
      },
      {
        title: '3. Relations entre peuplement et facteurs du milieu',
        body: [
          'La présence ou l’absence d’une espèce dépend des conditions locales : les palétuviers (Rhizophora, Avicennia) possèdent des racines échasses et des pneumatophores adaptés à la vase pauvre en dioxygène et à l’eau salée, alors que le baobab ou l’acacia dominent dans la savane sèche.'
        ],
        callout: {
          type: 'tip',
          title: 'Méthode de l’aire minimale',
          text: 'Pour tracer la courbe aire-espèces, doublez progressivement la surface du quadrat (1 m², 2 m², 4 m², 8 m²...) : l’aire minimale correspond au début du plateau où aucune nouvelle espèce n’apparaît.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-svt-01-1',
        title: 'Exercice 1 : Identifier biotope et biocénose',
        prompt: 'Dans une mare temporaire du Ferlo, classez : eau boueuse, nénuphars, température de 32 °C, têtards, sels dissous, bactéries.',
        solution: 'Biotope : eau boueuse, température de 32 °C, sels dissous. Biocénose : nénuphars, têtards, bactéries.'
      },
      {
        id: 'ex-2nde-svt-01-2',
        title: 'Exercice 2 : Transect littoral',
        prompt: 'Pourquoi utilise-t-on un transect plutôt qu’un seul quadrat pour étudier la végétation d’une dune côtière jusqu’à la mangrove ?',
        solution: 'Parce que les conditions du milieu (salinité, humidité, vent) varient selon un gradient continu : le transect montre la zonation successive des espèces le long d’une ligne.'
      },
      {
        id: 'ex-2nde-svt-01-3',
        title: 'Exercice 3 : Appareil de Berlèse',
        prompt: 'Quel est le principe de l’appareil de Berlèse pour récolter la faune du sol ?',
        solution: 'Une lampe chauffe et éclaire le haut de l’échantillon de litière/sol ; les petits arthropodes lucifuges et fuyant la dessiccation descendent à travers le tamis et tombent dans le flacon d’alcool.'
      },
      {
        id: 'ex-2nde-svt-01-4',
        title: 'Exercice 4 : Aire minimale en savane de Bandia',
        prompt: 'Dans la Réserve de Bandia (savane arborée, région de Thiès), un élève de seconde compte les espèces végétales dans des carrés emboîtés. Surface (m²) : 1, 2, 4, 8, 16, 32, 64. Nombre d’espèces recensées : 4, 7, 10, 12, 13, 13, 13. Ensuite, il pose 20 quadrats de 16 m² : Acacia seyal est présent dans 15 d’entre eux. 1) Représentez la courbe nombre d’espèces en fonction de la surface (aire en abscisse). 2) Déterminez l’aire minimale et justifiez. 3) Calculez la fréquence d’Acacia seyal. 4) Pourquoi les quadrats de l’étude doivent-ils avoir une surface au moins égale à l’aire minimale ?',
        solution: '1) La courbe monte vite (4 à 12 espèces entre 1 et 8 m²), puis se stabilise à 13 espèces à partir de 16 m² : elle présente un palier. 2) L’aire minimale est de 16 m² : c’est la plus petite surface qui contient presque toutes les espèces du milieu (13 sur 13), l’agrandir n’en fait plus apparaître. 3) Fréquence = nombre de quadrats où l’espèce est présente / nombre total de quadrats = 15 / 20 = 0,75, soit 75 %. Acacia seyal est donc une espèce très fréquente dans ce milieu. 4) Un quadrat plus petit que l’aire minimale passerait à côté d’espèces présentes et donnerait une image fausse de la composition floristique du milieu ; on ne pourrait ni comparer correctement deux milieux ni calculer des fréquences fiables.'
      }
    ],
    quiz: [
      {
        question: 'Que désigne le terme « biocénose » ?',
        options: ['Les facteurs climatiques d’un milieu', 'L’ensemble des êtres vivants d’un écosystème', 'La nature chimique du sol', 'Une courbe de température'],
        correctIndex: 1,
        explanation: 'La biocénose regroupe tous les êtres vivants (animaux, végétaux, micro-organismes) d’un biotope.'
      },
      {
        question: 'Comment appelle-t-on la plus petite surface d’un relevé végétal contenant la quasi-totalité des espèces ?',
        options: ['Le transect', 'L’aire minimale', 'La pyramide écologique', 'La niche trophique'],
        correctIndex: 1,
        explanation: 'L’aire minimale est déterminée par la méthode des carrés emboîtés.'
      },
      {
        question: 'Quel appareil permet d’extraire les petits animaux de la litière du sol grâce à la lumière et la chaleur ?',
        options: ['Le filet à plancton', 'L’appareil de Berlèse', 'Le pluviomètre', 'L’anémomètre'],
        correctIndex: 1,
        explanation: 'L’appareil de Berlèse pousse la faune lucifuge vers le bas dans un flacon collecteur.'
      },
      {
        question: 'Quelle relation définit un écosystème ?',
        options: ['Biotope + Biocénose + Interactions', 'Sol + Climat uniquement', 'Faune + Flore sans milieu', 'Producteurs − Décomposeurs'],
        correctIndex: 0,
        explanation: 'Un écosystème associe indissociablement le biotope, la biocénose et leurs échanges.'
      }
    ],
    lexicon: [
      { term: 'Biotope', definition: 'Milieu physico-chimique délimité offrant des conditions de vie relativement uniformes.' },
      { term: 'Biocénose', definition: 'Ensemble des organismes vivants peuplant un biotope donné.' },
      { term: 'Transect', definition: 'Ligne d’observation traversant un milieu pour étudier la succession des espèces selon un gradient.' },
      { term: 'Quadrat', definition: 'Cadre de surface définie servant au dénombrement des végétaux ou organismes fixes.' }
    ]
  },
  {
    id: '2nde-svt-02-fonctionnement-ecosysteme',
    classId: 'seconde',
    subjectId: 'svt',
    series: 'L & S',
    title: 'Fonctionnement et évolution de l’écosystème',
    subtitle: 'Facteurs écologiques, chaînes trophiques, pyramides de productivité, cycles du carbone/azote et succession écologique.',
    duration: '12 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Analyser l’influence des facteurs abiotiques (climatiques, édaphiques) et biotiques (compétition, prédation, symbiose)',
      'Construire des réseaux trophiques et des pyramides écologiques (nombres, biomasses, énergies)',
      'Décrire le flux d’énergie, le cycle de la matière (carbone, azote) et l’évolution vers le climax'
    ],
    memo: [
      'Facteurs limitants (loi de Liebig) et valence écologique (espèces sténoèces vs euryèces).',
      'Transfert d’énergie : ~10 % seulement d’un niveau trophique au suivant (pertes respiratoires).',
      'Évolution d’un écosystème : série progressive (stade pionnier -> stade intermédiaire -> climax).'
    ],
    sections: [
      {
        title: '1. Facteurs écologiques et interactions biotiques',
        body: [
          'Les êtres vivants subissent des facteurs abiotiques : climatiques (lumière, température, pluviosité, vent, représentés par des diagrammes ombrothermiques ou climogrammes) et édaphiques (texture, pH, humidité du sol). Un facteur trop faible ou excessif devient un facteur limitant.',
          'Les facteurs biotiques regroupent les relations entre organismes : compétition, prédation, parasitisme, commensalisme et symbiose (ex. : bactéries Rhizobium dans les nodosités des racines d’arachide ou de niébé fixant l’azote atmosphérique).'
        ],
        table: {
          headers: ['Niveau trophique', 'Rôle', 'Exemples'],
          rows: [
            ['Producteurs (P)', 'Autotrophes photosynthétiques (matière organique)', 'Herbes de savane, mil, phytoplancton'],
            ['Consommateurs I (C1)', 'Herbivores / phytophages', 'Criquet, antilope, zooplancton'],
            ['Consommateurs II (C2)', 'Carnivores primaires', 'Mante religieuse, chacal, sardine'],
            ['Décomposeurs', 'Minéralisation de la matière organique morte', 'Bactéries, champignons, termites, vers']
          ]
        }
      },
      {
        title: '2. Production, flux d’énergie et cycle de la matière',
        body: [
          'Les végétaux chlorophylliens captent l’énergie solaire : la Production Primaire Brute (PPB) moins la respiration donne la Production Primaire Nette (PPN). D’un maillon trophique au suivant, environ 90 % de l’énergie est dissipée (respiration, chaleur, matière non assimilée) : le flux d’énergie est donc décroissant et unidirectionnel.',
          'À l’inverse, la matière (carbone, azote, eau, sels minéraux) circule en cycle fermé grâce aux décomposeurs qui transforment la litière et les cadavres en sels minéraux réutilisables par les plantes.'
        ]
      },
      {
        title: '3. Évolution et dynamique des écosystèmes',
        body: [
          'Un écosystème n’est jamais figé : sur un sol nu (dune, champ abandonné), des espèces pionnières (lichens, herbes annuelles) s’installent, enrichissent le sol et cèdent la place à des arbustes puis à une forêt stable adaptée au climat : le climax. Une perturbation (feu de brousse, déboisement) provoque une régression.'
        ],
        callout: {
          type: 'info',
          title: 'Formules clés de productivité',
          text: 'PPN = PPB − R (Respiration). Pour un consommateur : A (Assimilé) = I (Ingéré) − NA (Non assimilé) ; PS (Production secondaire) = A − R.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-svt-02-1',
        title: 'Exercice 1 : Bilan énergétique',
        prompt: 'Une plante fixe 1 200 kJ/m²/an par photosynthèse (PPB) et dépense 450 kJ/m²/an par respiration. Calculez sa PPN.',
        solution: 'PPN = PPB − R = 1 200 − 450 = 750 kJ/m²/an.'
      },
      {
        id: 'ex-2nde-svt-02-2',
        title: 'Exercice 2 : Symbiose en agriculture sénégalaise',
        prompt: 'Pourquoi les paysans associent-ils souvent le niébé (légumineuse) au mil ?',
        solution: 'Les nodosités racinaires du niébé abritent des bactéries Rhizobium en symbiose qui fixent l’azote atmosphérique et enrichissent naturellement le sol en nitrates utilisables par le mil.'
      },
      {
        id: 'ex-2nde-svt-02-3',
        title: 'Exercice 3 : Pyramide d’énergie',
        prompt: 'Pourquoi les chaînes alimentaires dépassent-elles rarement 4 ou 5 maillons ?',
        solution: 'En raison des pertes d’énergie (environ 90 % à chaque transfert), il ne reste plus assez d’énergie disponible pour nourrir un niveau supplémentaire viable.'
      },
      {
        id: 'ex-2nde-svt-02-4',
        title: 'Exercice 4 : Rendements de transfert dans une prairie du Ferlo',
        prompt: 'Dans une prairie du Ferlo (nord du Sénégal), on mesure pour une année la production de matière, exprimée en énergie : producteurs (herbes) 12 000 kJ/m²/an ; herbivores (moutons, criquets) 1 080 kJ/m²/an ; carnivores (chacals, rapaces) 99 kJ/m²/an. 1) Calculez le rendement écologique de chaque transfert (production du niveau suivant divisée par production du niveau précédent). 2) Comparez-les à la règle des 10 %. 3) Où est passée l’énergie non transmise ? 4) Pourquoi les chaînes trophiques comptent-elles rarement plus de quatre ou cinq maillons ?',
        solution: '1) Producteurs vers herbivores : 1 080 / 12 000 = 0,09, soit 9 %. Herbivores vers carnivores : 99 / 1 080 ≈ 0,092, soit environ 9,2 %. 2) Les deux rendements sont voisins de 10 % : ils vérifient la règle empirique selon laquelle environ 10 % de l’énergie passent au maillon suivant. 3) Le reste (environ 90 %) est dissipé : respiration (perdue sous forme de chaleur), matière non consommée ou non assimilée (excréments, parties non mangées) qui retourne aux décomposeurs. L’énergie ne fait pas de cycle : le flux est unidirectionnel et décroissant. 4) À chaque transfert l’énergie disponible est divisée par dix environ : au bout de quatre ou cinq maillons il n’en reste plus assez pour entretenir une population viable de prédateurs.'
      }
    ],
    quiz: [
      {
        question: 'Quel type d’organisme assure le retour de la matière organique morte à l’état minéral ?',
        options: ['Les producteurs', 'Les carnivores tertiaires', 'Les décomposeurs', 'Les herbivores'],
        correctIndex: 2,
        explanation: 'Les décomposeurs (bactéries, champignons) minéralisent la matière organique.'
      },
      {
        question: 'Quelle relation unit l’arachide et les bactéries Rhizobium de ses nodosités ?',
        options: ['Le parasitisme', 'La symbiose (mutualisme obligatoire)', 'La prédation', 'L’amensalisme'],
        correctIndex: 1,
        explanation: 'Les deux partenaires tirent un bénéfice réciproque : azote fixé pour la plante, sucres et abri pour la bactérie.'
      },
      {
        question: 'Comment appelle-t-on l’état d’équilibre stable terminal d’une succession écologique ?',
        options: ['Le stade pionnier', 'Le biotope', 'Le climax', 'La valence'],
        correctIndex: 2,
        explanation: 'Le climax est le stade le plus complexe et stable en équilibre avec le climat.'
      },
      {
        question: 'Quelle affirmation sur l’énergie et la matière est exacte ?',
        options: ['L’énergie circule en cycle fermé', 'La matière suit un flux ouvert non recyclable', 'L’énergie suit un flux décroissant tandis que la matière est recyclée', 'Aucune perte n’a lieu entre niveaux trophiques'],
        correctIndex: 2,
        explanation: 'L’énergie est dissipée en chaleur à chaque maillon alors que les atomes (C, N, P) sont recyclés.'
      }
    ],
    lexicon: [
      { term: 'Facteur limitant', definition: 'Facteur écologique le plus éloigné de l’optimum qui freine le développement d’une espèce.' },
      { term: 'Symbiose', definition: 'Association étroite et mutuellement bénéfique entre deux espèces différentes.' },
      { term: 'PPN', definition: 'Production Primaire Nette : biomasse végétale réellement accumulée après déduction de la respiration.' },
      { term: 'Climax', definition: 'Stade d’équilibre durable atteint par un écosystème au terme de sa succession.' }
    ]
  },
  {
    id: '2nde-svt-03-ecosystemes-senegal',
    classId: 'seconde',
    subjectId: 'svt',
    series: 'L & S',
    title: 'Diversité et répartition des écosystèmes au Sénégal',
    subtitle: 'Du Sahel septentrional à la forêt subguinéenne de Casamance, mangroves et écosystèmes marins.',
    duration: '4 h',
    difficulty: 'Facile',
    objectives: [
      'Relier les grands domaines bioclimatiques du Sénégal au gradient pluviométrique Nord-Sud',
      'Décrire les principaux écosystèmes terrestres (steppe, savane, forêt) et aquatiques (fleuves, mangroves, océan)',
      'Expliquer l’importance écologique et socio-économique de ces milieux'
    ],
    memo: [
      'Gradient pluviométrique au Sénégal : ~200-300 mm/an au Nord (domaine sahélien) à >1 200 mm/an au Sud (domaine subguinéen).',
      'Écosystèmes terrestres : steppe à épineux (Ferlo), savanes soudaniennes (Centre-Est), forêt dense sèche/galerie (Casamance, Kédougou).',
      'Écosystèmes aquatiques : delta du Sénégal (Djoudj), mangrove (Sine-Saloum, Casamance), littoral à upwelling.'
    ],
    sections: [
      {
        title: '1. Un gradient climatique Nord-Sud déterminant',
        body: [
          'Au Sénégal, la durée de l’hivernage et les précipitations annuelles augmentent régulièrement du nord au sud. Cette variation commande la répartition des écosystèmes terrestres : au nord (Saint-Louis, Louga, Matam, Ferlo), le domaine sahélien reçoit moins de 400 mm de pluie et porte une steppe à acacias (Acacia tortilis, Balanites) adaptée à l’aridité.',
          'Au centre et à l’est (Bassin arachidier, Tambacounda), le domaine soudanien (500 à 1 000 mm) développe des savanes arborées et boisées (baobab, kapokier, néré, karité). Au sud-ouest (Basse-Casamance) et au sud-est (Kédougou), le domaine subguinéen dépasse 1 000 à 1 400 mm et abrite des forêts denses sèches et forêts-galeries.'
        ],
        table: {
          headers: ['Écosystème / Domaine', 'Localisation', 'Espèces emblématiques'],
          rows: [
            ['Steppe sahélienne', 'Nord et Ferlo', 'Acacias, Balanites aegyptiaca, gazelles, outardes'],
            ['Savane soudanienne', 'Centre, Est (Niokolo-Koba)', 'Baobab, rôniers, lions, élans de Derby, antilopes'],
            ['Forêt subguinéenne', 'Casamance, Kédougou', 'Fromager, caïlcédrat, palmier à huile, singes'],
            ['Mangrove & Zones humides', 'Sine-Saloum, Casamance, Djoudj', 'Palétuviers, huîtres, crevettes, pélicans, flamants']
          ]
        }
      },
      {
        title: '2. Écosystèmes aquatiques et côtiers',
        body: [
          'Le Sénégal possède des milieux aquatiques d’une richesse exceptionnelle : les deltas et lacs (Parc national des oiseaux du Djoudj, lac de Guiers), les estuaires à mangroves (Sine-Saloum et Casamance), et un océan Atlantique enrichi par le phénomène d’upwelling (remontée d’eaux froides profondes riches en sels minéraux nourrissant le plancton et d’importants bancs de poissons).'
        ]
      },
      {
        title: '3. Rôle et préservation',
        body: [
          'Ces écosystèmes assurent la sécurité alimentaire (pêche, élevage pastoral, cueillette), protègent contre l’avancée du désert et l’érosion marine, et soutiennent l’écotourisme. D’où la création de parcs nationaux (Niokolo-Koba, Djoudj, Langue de Barbarie) et de réserves communautaires.'
        ],
        callout: {
          type: 'info',
          title: 'Phénomène d’upwelling',
          text: 'Les alizés côtiers repoussent les eaux de surface vers le large, provoquant la remontée d’eaux profondes froides riches en nutriments : c’est le secret de la productivité halieutique des côtes sénégalaises.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-svt-03-1',
        title: 'Exercice 1 : Expliquer la zonation végétale',
        prompt: 'Pourquoi la végétation est-elle plus dense en Basse-Casamance qu’au Ferlo ?',
        solution: 'Parce que la Basse-Casamance reçoit plus de 1 200 mm de pluie par an sur 4 à 5 mois d’hivernage, contre moins de 350 mm sur 2 à 3 mois au Ferlo.'
      },
      {
        id: 'ex-2nde-svt-03-2',
        title: 'Exercice 2 : Le Parc du Djoudj',
        prompt: 'Pourquoi le Parc national du Djoudj est-il vital pour l’avifaune mondiale ?',
        solution: 'Situé dans le delta du fleuve Sénégal juste après la traversée du Sahara, il constitue une zone humide d’accueil et de nidification indispensable pour des millions d’oiseaux migrateurs paléarctiques.'
      },
      {
        id: 'ex-2nde-svt-03-3',
        title: 'Exercice 3 : Upwelling',
        prompt: 'Expliquez en deux phrases comment l’upwelling favorise la pêche au Sénégal.',
        solution: 'L’upwelling fait remonter des eaux profondes riches en sels minéraux vers la zone éclairée, stimulant la prolifération du phytoplancton puis du zooplancton, ce qui attire d’abondants bancs de poissons pélagiques.'
      },
      {
        id: 'ex-2nde-svt-03-4',
        title: 'Exercice 4 : Pluviométrie et domaines du Sénégal',
        prompt: 'Précipitations annuelles moyennes, arrondies, de cinq stations : Saint-Louis 300 mm ; Kaolack 650 mm ; Tambacounda 800 mm ; Kédougou 1 150 mm ; Ziguinchor 1 400 mm. On rappelle : domaine sahélien moins de 400 mm, domaine soudanien de 500 à 1 000 mm, domaine subguinéen plus de 1 000 mm. 1) Classez chaque station dans son domaine. 2) Quelle formation végétale attendez-vous à Saint-Louis et à Ziguinchor ? 3) Décrivez la variation de la pluviométrie du nord au sud et son effet sur la végétation. 4) Citez un écosystème qui ne dépend pas seulement de la pluie, et expliquez pourquoi.',
        solution: '1) Saint-Louis (300 mm) : domaine sahélien. Kaolack (650 mm) et Tambacounda (800 mm) : domaine soudanien. Kédougou (1 150 mm) et Ziguinchor (1 400 mm) : domaine subguinéen. 2) À Saint-Louis : une steppe à acacias (Acacia tortilis, Balanites) adaptée à l’aridité. À Ziguinchor : forêts denses sèches et forêts-galeries, avec fromager et palmier à huile. 3) La pluviométrie augmente régulièrement du nord vers le sud (de 300 à 1 400 mm), la saison des pluies s’allonge, et la végétation passe de la steppe à la savane arborée puis à la forêt : plus il pleut, plus le couvert végétal est dense et haut. 4) La mangrove du Sine-Saloum (ou le Djoudj) : ces milieux dépendent surtout de l’eau des fleuves, des marées et de la salinité, pas seulement de la pluie locale.'
      }
    ],
    quiz: [
      {
        question: 'Quel facteur climatique explique principalement la succession steppe -> savane -> forêt du nord au sud du Sénégal ?',
        options: ['L’altitude des montagnes', 'Le gradient croissant des précipitations', 'La salinité des océans', 'La durée du jour'],
        correctIndex: 1,
        explanation: 'Les précipitations annuelles croissent régulièrement du nord sahélien au sud subguinéen.'
      },
      {
        question: 'Quel parc sénégalais est célèbre dans le monde entier pour les oiseaux migrateurs ?',
        options: ['Le Niokolo-Koba', 'Le Djoudj', 'La réserve de Bandia', 'Les îles de la Madeleine'],
        correctIndex: 1,
        explanation: 'Le Parc national des oiseaux du Djoudj est inscrit au patrimoine mondial de l’UNESCO.'
      },
      {
        question: 'Quel arbre caractérise les estuaires salés du Sine-Saloum et de Casamance ?',
        options: ['Le sapin', 'Le palétuvier', 'L’acacia du désert', 'Le peuplier'],
        correctIndex: 1,
        explanation: 'Les palétuviers forment la mangrove dans les estuaires tropicaux soumis aux marées.'
      },
      {
        question: 'Qu’est-ce que l’upwelling sur la côte sénégalaise ?',
        options: ['Une marée noire', 'La remontée d’eaux profondes froides et nutritives', 'Une sécheresse continentale', 'Un vent chaud du désert'],
        correctIndex: 1,
        explanation: 'L’upwelling enrichit les eaux côtières en nutriments.'
      }
    ],
    lexicon: [
      { term: 'Steppe', definition: 'Formation végétale ouverte de zone semi-aride à herbes basses et arbustes épineux.' },
      { term: 'Savane', definition: 'Formation tropicale mêlant un tapis herbacé continu et des arbres ou arbustes dispersés.' },
      { term: 'Upwelling', definition: 'Remontée d’eaux océaniques profondes froides et riches en sels nutritifs.' },
      { term: 'Forêt-galerie', definition: 'Bande boisée dense longeant un cours d’eau en région de savane.' }
    ]
  },
  {
    id: '2nde-svt-04-les-sols',
    classId: 'seconde',
    subjectId: 'svt',
    series: 'L & S',
    title: 'Les sols',
    subtitle: 'Formation, constituants, types de sols du Sénégal et lutte contre la dégradation des terres.',
    duration: '4 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Décrire la structure (horizons A, B, C) et les constituants minéraux et organiques (complexe argilo-humique) du sol',
      'Connaître les grands types de sols du Sénégal (sols Dior, Deck, halomorphes/tannes, ferrallitiques)',
      'Expliquer les causes de dégradation des sols et les techniques de gestion durable'
    ],
    memo: [
      'Sol = fraction minérale (sable, limon, argile) + matière organique (humus) + eau + air + êtres vivants.',
      'Complexe argilo-humique (CAH) : retient les cations nutritifs (Ca2+, K+, NH4+) et évite le lessivage.',
      'Sols du Sénégal : sols Dior (sableux, bassin arachidier), sols Deck (argileux, bas-fonds/Niayes), tannes (salés).'
    ],
    sections: [
      {
        title: '1. Constitution et propriétés d’un sol',
        body: [
          'Le sol naît de l’altération de la roche-mère sous l’action du climat et des êtres vivants (pédogenèse), formant des couches superposées appelées horizons (litière O, horizon humifère A, horizon d’accumulation B, roche-mère C).',
          'Sa fertilité dépend du complexe argilo-humique (CAH), association d’argile et d’humus chargée négativement qui fixe l’eau et les sels minéraux indispensables aux plantes tout en leur laissant une structure aérée.'
        ],
        table: {
          headers: ['Type de sol au Sénégal', 'Localisation / Texture', 'Aptitude / Contrainte'],
          rows: [
            ['Sols ferrugineux tropicaux (Dior)', 'Bassin arachidier, Cayor (sableux)', 'Légers et perméables, mais pauvres et sensibles à l’érosion'],
            ['Sols hydromorphes (Deck / Niayes)', 'Vallées, bas-fonds, Niayes (argilo-humifères)', 'Riches pour le maraîchage et le riz, parfois inondables'],
            ['Sols halomorphes (Tannes)', 'Estuaires (Saloum, Casamance, Delta)', 'Forte salinité/acidité (sulfates) limitant les cultures'],
            ['Sols ferrallitiques / cuirasses', 'Sud et Sud-Est (Casamance, Kédougou)', 'Profonds et rouges, risque de lessivage ou cuirassement']
          ]
        }
      },
      {
        title: '2. Dégradation des sols',
        body: [
          'Les sols sont menacés par l’érosion hydrique (ruissellement en début d’hivernage) et éolienne (harmattan sur sols nus), la salinisation (remontée de sel dans les deltas et le bassin du fleuve), l’épuisement organique dû à la suppression de la jachère et le surpâturage.'
        ]
      },
      {
        title: '3. Gestion durable et restauration des sols',
        body: [
          'Pour protéger et restaurer les terres, on pratique les haies vives brise-vent, les cordons pierreux en courbes de niveau, l’agroforesterie (maintien de Faidherbia albida / kadd dans les champs), l’apport de compost/fumier, la rotation culturale avec des légumineuses et les diguettes anti-sel en Basse-Casamance.'
        ],
        callout: {
          type: 'tip',
          title: 'L’arbre miracle des champs : le Kadd',
          text: 'Le Faidherbia albida (kadd) perd ses feuilles pendant la saison des pluies (sans faire d’ombre aux cultures) et les garde en saison sèche, tout en enrichissant le sol en azote et en matière organique.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-svt-04-1',
        title: 'Exercice 1 : Dior vs Deck',
        prompt: 'Comparez un sol Dior et un sol Deck du point de vue de la texture et de la rétention en eau.',
        solution: 'Le sol Dior est très sableux, léger et très perméable (retient peu l’eau). Le sol Deck est riche en argile et limon, plus lourd et retient mieux l’eau et les minéraux.'
      },
      {
        id: 'ex-2nde-svt-04-2',
        title: 'Exercice 2 : Complexe argilo-humique',
        prompt: 'Pourquoi un sol sableux sans humus perd-il rapidement les engrais lors des fortes pluies ?',
        solution: 'Faute d’argile et d’humus pour former le CAH, les sels minéraux ne sont pas retenus et sont entraînés en profondeur par l’eau de pluie (lessivage).'
      },
      {
        id: 'ex-2nde-svt-04-3',
        title: 'Exercice 3 : Lutte contre l’érosion',
        prompt: 'Citez deux aménagements adaptés pour freiner le ruissellement sur un terrain en pente.',
        solution: 'Les cordons pierreux disposés selon les courbes de niveau et les haies vives / bandes enherbées.'
      },
      {
        id: 'ex-2nde-svt-04-4',
        title: 'Exercice 4 : Mesurer l’érosion d’une parcelle de Dior',
        prompt: 'Dans le Bassin arachidier, on suit trois parcelles voisines sur sol Dior (sol sableux, pente faible). Pertes de sol mesurées en tonnes par hectare et par an : parcelle A en sol nu 18 t/ha/an ; parcelle B avec cordons de pierres et haies 4 t/ha/an ; parcelle C avec paillage (résidus de mil) 2 t/ha/an. 1) Calculez la réduction des pertes de B et de C par rapport à A, en pourcentage. 2) Sachant qu’une couche de 1 mm de sol représente environ 13 t/ha, de quelle épaisseur la parcelle A perd-elle son sol chaque année ? 3) Expliquez pourquoi le paillage et les haies protègent le sol. 4) Pourquoi la perte de la couche superficielle réduit-elle la fertilité ?',
        solution: '1) Parcelle B : (18 − 4) / 18 = 14 / 18 ≈ 0,78, soit environ 78 % de pertes en moins. Parcelle C : (18 − 2) / 18 = 16 / 18 ≈ 0,89, soit environ 89 % de pertes en moins. 2) 18 / 13 ≈ 1,4 mm de sol perdu par an, soit près de 14 mm en dix ans, alors qu’un sol se forme extrêmement lentement : la perte est quasi irréversible à l’échelle humaine. 3) Le paillage amortit l’impact des gouttes de pluie et ralentit le ruissellement ; les haies et cordons freinent l’eau, la font s’infiltrer et retiennent les particules. Un sol nu est exposé au ruissellement de début d’hivernage et à l’harmattan. 4) La couche superficielle contient l’humus et le complexe argilo-humique, qui fixent l’eau et les sels minéraux : l’emporter laisse un sol plus pauvre, plus sableux et moins productif.'
      }
    ],
    quiz: [
      {
        question: 'Quel élément du sol retient efficacement les sels minéraux nutritifs grâce à ses charges négatives ?',
        options: ['Le sable grossier', 'Le complexe argilo-humique (CAH)', 'Les graviers', 'L’air du sol'],
        correctIndex: 1,
        explanation: 'Le complexe argilo-humique fixe les ions minéraux (K+, Ca2+, Mg2+) et évite leur lessivage.'
      },
      {
        question: 'Comment appelle-t-on les sols sableux typiques du bassin arachidier sénégalais ?',
        options: ['Les sols Dior', 'Les tannes', 'Les podzols', 'Les pergélisols'],
        correctIndex: 0,
        explanation: 'Les sols Dior sont les sols ferrugineux tropicaux sableux du centre-nord.'
      },
      {
        question: 'Quel problème affecte principalement les tannes du Sine-Saloum ?',
        options: ['Le gel permanent', 'La salinisation et l’acidification', 'L’excès de neige', 'La présence de volcans'],
        correctIndex: 1,
        explanation: 'Les tannes sont des étendues sursalées et souvent acides dans les zones estuariennes.'
      },
      {
        question: 'Quel arbre enrichit les champs sénégalais tout en perdant ses feuilles durant l’hivernage ?',
        options: ['Le pin maritime', 'Le kadd (Faidherbia albida)', 'L’eucalyptus', 'Le cocotier'],
        correctIndex: 1,
        explanation: 'Le Faidherbia albida possède une phénologie inversée idéale pour l’agroforesterie sahélienne.'
      }
    ],
    lexicon: [
      { term: 'Humus', definition: 'Matière organique sombre issue de la décomposition partielle des débris végétaux et animaux.' },
      { term: 'Complexe argilo-humique', definition: 'Association d’argile et d’humus assurant fertilité et bonne structure du sol.' },
      { term: 'Lessivage', definition: 'Entraînement des sels minéraux vers les couches profondes par les eaux d’infiltration.' },
      { term: 'Salinisation', definition: 'Accumulation excessive de sels dans un sol, le rendant impropre à la plupart des cultures.' }
    ]
  },
  {
    id: '2nde-svt-05-eau',
    classId: 'seconde',
    subjectId: 'svt',
    series: 'L & S',
    title: 'L’eau',
    subtitle: 'Réservoirs d’eau sur Terre, cycle hydrologique, ressources du Sénégal et gestion intégrée de l’eau.',
    duration: '4 h',
    difficulty: 'Facile',
    objectives: [
      'Connaître la répartition des réservoirs d’eau sur Terre (salée vs douce utilisable)',
      'Décrire les étapes du cycle de l’eau et le bilan hydrologique (infiltration, ruissellement, évapotranspiration)',
      'Identifier les ressources en eau du Sénégal (fleuves, lac de Guiers, nappes) et les principes de gestion durable'
    ],
    memo: [
      '97,2 % d’eau salée ; seulement 2,8 % d’eau douce (dont l’essentiel est bloqué dans les glaciers ; < 1 % directement accessible).',
      'Cycle de l’eau : évaporation/transpiration -> condensation -> précipitations -> ruissellement / infiltration.',
      'Sénégal : fleuves Sénégal, Gambie, Casamance ; lac de Guiers ; nappes du Maastrichtien et du Quaternaire.'
    ],
    sections: [
      {
        title: '1. Où se trouve l’eau sur la planète ?',
        body: [
          'Bien que l’eau couvre 71 % du globe, l’eau salée des océans et mers représente environ 97,2 % du volume total. L’eau douce ne compte que pour 2,8 %, majoritairement immobilisée dans les calottes glaciaires et les nappes très profondes : moins de 1 % de l’eau terrestre (lacs, rivières, nappes accessibles) est directement utilisable pour les besoins humains.'
        ],
        table: {
          headers: ['Ressource au Sénégal', 'Type', 'Usages majeurs'],
          rows: [
            ['Fleuve Sénégal & Lac de Guiers', 'Eaux de surface', 'Eau potable (Dakar), irrigation (CSS, riz), énergie (OMVS)'],
            ['Fleuves Gambie & Casamance', 'Eaux de surface', 'Agriculture, pêche, navigation, biodiversité'],
            ['Nappe du Maastrichtien', 'Nappe profonde fossile/captive', 'Forages ruraux, villes de l’intérieur (Touba, Kaolack)'],
            ['Nappes superficielles (Niayes)', 'Nappes phréatiques', 'Maraîchage côtier (menacées par l’intrusion salée)']
          ]
        }
      },
      {
        title: '2. Le trajet de l’eau dans la nature',
        body: [
          'Sous l’effet de l’énergie solaire, l’eau des océans et des continents s’évapore, rejoint la transpiration des végétaux (évapotranspiration), se condense en nuages et retombe en précipitations.',
          'Sur les continents, une partie ruisselle vers les cours d’eau et la mer, tandis qu’une autre s’infiltre à travers les roches perméables pour recharger les nappes phréatiques.'
        ]
      },
      {
        title: '3. Menaces et gestion durable de l’eau',
        body: [
          'La ressource est fragilisée par les pollutions (eaux usées, pesticides, mercure/cyanure liés à l’orpaillage dans la Falémé), le gaspillage, le surpompage provoquant des biseaux salés sur le littoral et les sécheresses. La gestion durable passe par l’épuration des eaux, l’irrigation au goutte-à-goutte, les bassins de rétention et la coopération transfrontalière (OMVS, OMVG).'
        ],
        callout: {
          type: 'warning',
          title: 'Attention au biseau salé',
          text: 'Sur la côte (Dakar, Niayes, Saloum), pomper excessivement dans une nappe douce fait baisser son niveau et attire l’eau salée de l’océan, rendant les puits saumâtres.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-svt-05-1',
        title: 'Exercice 1 : Eau disponible',
        prompt: 'Pourquoi l’eau douce est-elle une ressource rare malgré l’abondance d’eau sur la planète ?',
        solution: 'Parce que 97,2 % de l’eau terrestre est salée et que la majorité des 2,8 % d’eau douce est gelée aux pôles ou très profonde ; moins de 1 % est facilement accessible.'
      },
      {
        id: 'ex-2nde-svt-05-2',
        title: 'Exercice 2 : Rôle du lac de Guiers',
        prompt: 'Expliquez l’importance stratégique du lac de Guiers pour l’approvisionnement urbain au Sénégal.',
        solution: 'Alimenté par le fleuve Sénégal (régulé par le barrage de Diama), il fournit une grande part de l’eau potable de Dakar et de plusieurs villes via des usines de traitement (Keur Momar Sarr).'
      },
      {
        id: 'ex-2nde-svt-05-3',
        title: 'Exercice 3 : Pollution et santé',
        prompt: 'Citez deux sources de pollution des eaux douces au Sénégal et une conséquence sanitaire.',
        solution: 'Rejets domestiques non traités et rejets miniers (orpaillage) ou agricoles (nitrates/pesticides). Conséquence : maladies hydriques (diarrhées, choléra) ou intoxication aux métaux lourds.'
      },
      {
        id: 'ex-2nde-svt-05-4',
        title: 'Exercice 4 : Besoins en eau d’un village et débit du forage',
        prompt: 'Un village du centre du Sénégal compte 1 200 habitants et dispose d’un forage dans la nappe du Maastrichtien. On admet un besoin de 30 litres par habitant et par jour. Le forage fournit 15 m³ par heure. 1) Calculez le besoin journalier du village en m³. 2) Pendant combien d’heures le forage doit-il fonctionner chaque jour ? 3) En fin de saison sèche, le débit tombe à 9 m³ par heure : quelle durée de pompage faut-il alors ? 4) La population augmente de 3 % par an : combien d’habitants dans dix ans, et que faut-il prévoir pour la gestion de la nappe ?',
        solution: '1) 1 200 × 30 = 36 000 litres par jour, soit 36 m³ par jour. 2) Durée = 36 / 15 = 2,4 h, soit 2 h 24 min de pompage par jour. 3) 36 / 9 = 4 h de pompage par jour : la durée augmente quand le débit baisse. 4) 1 200 × 1,03^10 ≈ 1 200 × 1,344 ≈ 1 613 habitants : le besoin passerait à environ 48 m³ par jour. Une nappe profonde se renouvelle très lentement : il faut limiter les prélèvements, éviter le gaspillage, surveiller le niveau de la nappe, réparer les fuites et développer d’autres ressources (récupération des eaux de pluie) pour ne pas épuiser la ressource.'
      }
    ],
    quiz: [
      {
        question: 'Quel est le moteur énergétique du cycle naturel de l’eau ?',
        options: ['Le champ magnétique', 'L’énergie solaire (et la gravité)', 'Les marées uniquement', 'La chaleur du noyau terrestre'],
        correctIndex: 1,
        explanation: 'Le Soleil provoque l’évaporation et la gravité assure précipitations, ruissellement et infiltration.'
      },
      {
        question: 'Quelle nappe profonde alimente de nombreux forages à l’intérieur du Sénégal ?',
        options: ['La nappe du Maastrichtien', 'La nappe alpine', 'La banquise', 'Le lac Victoria'],
        correctIndex: 0,
        explanation: 'L’aquifère du Maastrichtien couvre la majeure partie du bassin sénégalo-mauritanien.'
      },
      {
        question: 'Quel phénomène se produit lorsqu’on surexploite une nappe côtière ?',
        options: ['L’intrusion d’eau salée (biseau salé)', 'La formation de glaciers', 'L’augmentation immédiate des pluies', 'La disparition de la gravité'],
        correctIndex: 0,
        explanation: 'La baisse piézométrique laisse pénétrer l’eau de mer dans l’aquifère.'
      },
      {
        question: 'Quelle technique agricole réduit fortement les pertes d’eau par évaporation ?',
        options: ['L’inondation permanente', 'L’irrigation au goutte-à-goutte', 'L’arrosage à midi en plein soleil', 'Le labour profond quotidien'],
        correctIndex: 1,
        explanation: 'Le goutte-à-goutte apporte l’eau directement au pied des racines.'
      }
    ],
    lexicon: [
      { term: 'Aquifère', definition: 'Formation géologique perméable contenant une nappe d’eau souterraine exploitable.' },
      { term: 'Évapotranspiration', definition: 'Somme de l’évaporation directe du sol/eau et de la transpiration des plantes.' },
      { term: 'Biseau salé', definition: 'Pénétration d’eau marine salée dans une nappe côtière surexploitée.' },
      { term: 'Eutrophisation', definition: 'Prolifération d’algues due à un excès de nitrates/phosphates asphyxiant un lac.' }
    ]
  },
  {
    id: '2nde-svt-06-energie',
    classId: 'seconde',
    subjectId: 'svt',
    series: 'L & S',
    title: 'L’énergie',
    subtitle: 'Sources d’énergie fossiles et renouvelables, mix énergétique du Sénégal et transition durable.',
    duration: '4 h',
    difficulty: 'Facile',
    objectives: [
      'Classer les sources d’énergie en fossiles/non renouvelables et renouvelables',
      'Analyser le mix énergétique sénégalais (biomasse, thermique, solaire, éolien, hydroélectricité, gaz/pétrole)',
      'Promouvoir les économies d’énergie et la transition vers les énergies propres'
    ],
    memo: [
      'Énergies non renouvelables : charbon, pétrole, gaz naturel, uranium (émettrices de CO2 pour les fossiles).',
      'Énergies renouvelables : solaire (Bokhol, Malicounda), éolien (Taïba Ndiaye), hydraulique (Manantali), biomasse.',
      'Enjeu au Sénégal : réduire la pression du bois de chauffe / charbon de bois sur les forêts et maîtriser le mix.'
    ],
    sections: [
      {
        title: '1. Les grandes sources d’énergie',
        body: [
          'Les sociétés humaines utilisent des énergies non renouvelables issues de stocks géologiques formés sur des millions d’années : combustibles fossiles (pétrole, charbon, gaz naturel) et énergie nucléaire (uranium). Leur combustion libère du dioxyde de carbone (CO2), responsable du réchauffement climatique.',
          'Les énergies renouvelables se régénèrent à l’échelle humaine : solaire photovoltaïque et thermique, éolienne, hydraulique, géothermique et biomasse (bois, biogaz, résidus agricoles comme la bagasse de canne à sucre à Richard-Toll).'
        ],
        table: {
          headers: ['Source d’énergie', 'Type', 'Exemple ou usage au Sénégal'],
          rows: [
            ['Solaire & Éolien', 'Renouvelable propre', 'Centrales solaires (Bokhol, Senergy), parc éolien de Taïba Ndiaye'],
            ['Hydroélectricité', 'Renouvelable', 'Barrages de Manantali, Félou et Gouina (OMVS)'],
            ['Biomasse (bois/biogaz)', 'Renouvelable si gérée', 'Cuisson domestique (risque de déboisement), biodigesteurs'],
            ['Pétrole & Gaz', 'Fossile non renouvelable', 'Centrales thermiques, transports, gisements offshore (Sangomar, GTA)']
          ]
        }
      },
      {
        title: '2. Défis énergétiques au Sénégal',
        body: [
          'Dans les zones rurales et périurbaines, la dépendance au bois de chauffe et au charbon de bois pèse lourdement sur le couvert forestier. Parallèlement, la croissance urbaine et industrielle exige une électricité fiable et abordable.',
          'Le Sénégal développe un mix diversifié combinant centrales solaires, éoliennes et hydroélectriques, tout en valorisant le gaz naturel (moins polluant que le fioul lourd) comme énergie de transition.'
        ]
      },
      {
        title: '3. Sobriété et efficacité énergétique',
        body: [
          'La meilleure énergie reste celle qu’on ne gaspille pas : diffusion des foyers améliorés (qui divisent par deux la consommation de bois), lampes LED basse consommation, biodigesteurs ruraux produisant du méthane propre à partir des déjections animales, et transports collectifs électriques ou propres.'
        ],
        callout: {
          type: 'tip',
          title: 'Le biodigesteur familial',
          text: 'Dans les zones d’élevage, un biodigesteur transforme le fumier en biogaz pour cuisiner sans fumée toxique et fournit un excellent engrais organique (effluent) pour les champs.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-svt-06-1',
        title: 'Exercice 1 : Foyers améliorés et forêt',
        prompt: 'Quel est le double avantage des foyers améliorés par rapport au foyer traditionnel à trois pierres ?',
        solution: '1) Ils concentrent la chaleur et consomment 40 à 50 % de bois/charbon en moins, freinant la déforestation. 2) Ils réduisent les fumées nocives pour les voies respiratoires et les yeux.'
      },
      {
        id: 'ex-2nde-svt-06-2',
        title: 'Exercice 2 : Énergies propres au Sénégal',
        prompt: 'Citez deux grandes installations d’énergies renouvelables au Sénégal.',
        solution: 'Le parc éolien de Taïba Ndiaye et les centrales solaires photovoltaïques (par exemple Bokhol, Malicounda ou Kahone).'
      },
      {
        id: 'ex-2nde-svt-06-3',
        title: 'Exercice 3 : Biomasse durable',
        prompt: 'À quelle condition le bois-énergie reste-t-il une énergie renouvelable ?',
        solution: 'Uniquement si la coupe de bois est compensée par le reboisement et la régénération naturelle des forêts.'
      },
      {
        id: 'ex-2nde-svt-06-4',
        title: 'Exercice 4 : Électrifier une case de santé par le solaire',
        prompt: 'Une case de santé d’un village de Kédougou n’est pas reliée au réseau. Ses besoins quotidiens : 4 lampes LED de 10 W allumées 5 h ; un réfrigérateur à vaccins de 60 W qui fonctionne l’équivalent de 10 h ; la recharge de téléphones, 20 Wh. Un panneau solaire de 250 W-crête reçoit l’équivalent de 5,5 h de plein soleil par jour ; on admet que 75 % de l’énergie produite est réellement utilisable. 1) Calculez l’énergie consommée par jour. 2) Calculez l’énergie utilisable fournie par un panneau. 3) Combien de panneaux faut-il ? 4) Un groupe électrogène émet environ 0,8 kg de CO2 par kWh : quelle masse de CO2 le solaire évite-t-il en un an ?',
        solution: '1) Lampes : 4 × 10 W × 5 h = 200 Wh. Réfrigérateur : 60 W × 10 h = 600 Wh. Téléphones : 20 Wh. Total : 820 Wh par jour. 2) Production brute : 250 × 5,5 = 1 375 Wh ; énergie utilisable : 1 375 × 0,75 ≈ 1 031 Wh par jour. 3) 820 / 1 031 ≈ 0,8 : un seul panneau suffit en principe ; on en prévoit souvent deux et une batterie pour les jours nuageux et la nuit. 4) 820 Wh = 0,82 kWh par jour, soit 0,82 × 365 ≈ 299 kWh par an, et 299 × 0,8 ≈ 240 kg de CO2 évités par an. Le solaire est une énergie renouvelable qui limite les émissions responsables du réchauffement climatique.'
      }
    ],
    quiz: [
      {
        question: 'Laquelle de ces énergies est une énergie fossile non renouvelable ?',
        options: ['L’énergie éolienne', 'Le gaz naturel', 'L’énergie solaire', 'L’hydroélectricité'],
        correctIndex: 1,
        explanation: 'Le gaz naturel, le pétrole et le charbon sont des combustibles fossiles non renouvelables.'
      },
      {
        question: 'Où se situe le premier grand parc éolien du Sénégal ?',
        options: ['À Taïba Ndiaye', 'À Kédougou', 'À Ziguinchor', 'À Matam'],
        correctIndex: 0,
        explanation: 'Le parc éolien de Taïba Ndiaye (région de Thiès) fournit une part notable de l’électricité renouvelable.'
      },
      {
        question: 'Quel gaz combustible est produit par un biodigesteur à partir de déchets organiques ?',
        options: ['Le dioxygène', 'Le méthane (biogaz)', 'L’azote', 'L’ozone'],
        correctIndex: 1,
        explanation: 'La méthanisation anaérobie produit du biogaz riche en méthane (CH4).'
      },
      {
        question: 'Quel est l’impact principal du recours massif au charbon de bois sans reboisement ?',
        options: ['La déforestation et l’érosion des sols', 'L’augmentation des glaciers', 'La baisse du niveau marin', 'L’enrichissement des nappes'],
        correctIndex: 0,
        explanation: 'La coupe excessive réduit le couvert végétal et expose les sols à l’érosion.'
      }
    ],
    lexicon: [
      { term: 'Énergie fossile', definition: 'Énergie issue de la transformation géologique de matière organique ancienne (pétrole, charbon, gaz).' },
      { term: 'Mix énergétique', definition: 'Répartition des différentes sources d’énergie utilisées par un pays.' },
      { term: 'Biomasse', definition: 'Ensemble de la matière organique végétale ou animale utilisable comme source d’énergie.' },
      { term: 'Biodigesteur', definition: 'Cuve fermée produisant du biogaz par fermentation de déchets organiques.' }
    ]
  },
  {
    id: '2nde-svt-07-espace-rural',
    classId: 'seconde',
    subjectId: 'svt',
    series: 'L & S',
    title: 'L’espace rural',
    subtitle: 'Dégradation des campagnes, lutte anti-érosive, grands aménagements hydro-agricoles et leurs impacts.',
    duration: '4 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier les formes de dégradation de l’espace rural (déboisement, feux de brousse, appauvrissement des sols)',
      'Expliquer les moyens de lutte et de restauration des écosystèmes ruraux',
      'Évaluer les impacts positifs et négatifs des grands travaux (barrages de Diama et Manantali, pistes)'
    ],
    memo: [
      'Dégradation rurale : feux de brousse, défrichements abusifs, monoculture épuisante, surpâturage.',
      'Lutte : pare-feu, reboisement (Grande Muraille Verte), agroforesterie, gestion communautaire.',
      'Grands travaux (barrages) : + électricité, irrigation, maîtrise de l’eau ; − bilharziose, plantes envahissantes (Typha), perte de crues naturelles.'
    ],
    sections: [
      {
        title: '1. Formes et causes de dégradation de l’espace rural',
        body: [
          'L’espace rural sénégalais subit une pression croissante : feux de brousse tardifs détruisant la strate herbacée et les jeunes arbres, défrichements pour étendre les surfaces cultivées, réduction ou disparition de la jachère, surpâturage autour des forages du Ferlo et pollution liée aux intrants chimiques ou à l’orpaillage dans le Sud-Est.'
        ]
      },
      {
        title: '2. Moyens de lutte et aménagement durable',
        body: [
          'La restauration passe par l’ouverture de pare-feu avant la saison sèche, les comités villageois de lutte contre les feux, la mise en défens de parcelles dégradées, la régénération naturelle assistée (RNA) et les programmes de reboisement comme la Grande Muraille Verte.'
        ],
        table: {
          headers: ['Impact des grands barrages (ex. Diama/Manantali)', 'Aspects positifs', 'Effets négatifs à maîtriser'],
          rows: [
            ['Agriculture & Énergie', 'Double culture irriguée (riz), hydroélectricité', 'Salinisation des périmètres mal drainés'],
            ['Écologie fluviale', 'Arrêt de la remontée salée en saison sèche', 'Prolifération du Typha et de la jacinthe d’eau'],
            ['Santé publique', 'Sécurisation de l’eau potable', 'Hausse de maladies liées à l’eau stagnante (bilharziose, paludisme)']
          ]
        }
      },
      {
        title: '3. Grands travaux et études d’impact environnemental',
        body: [
          'Avant tout grand ouvrage (barrage, mine, autoroute rurale), une étude d’impact environnemental et social (EIES) est indispensable pour anticiper les déplacements de populations, préserver les couloirs de transhumance et prévoir des mesures sanitaires et écologiques compensatoires.'
        ],
        callout: {
          type: 'info',
          title: 'Le cas du Typha australis',
          text: 'Suite à la stabilisation de l’eau douce en amont du barrage de Diama, le roseau Typha a envahi le delta, bouchant les canaux d’irrigation. Des projets cherchent aujourd’hui à le valoriser en biocarburant (charbon vert) ou en matériau isolant.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-svt-07-1',
        title: 'Exercice 1 : Pare-feu et RNA',
        prompt: 'Expliquez l’utilité d’un pare-feu et de la Régénération Naturelle Assistée (RNA).',
        solution: 'Un pare-feu est une bande désherbée qui stoppe la propagation d’un feu de brousse. La RNA consiste à protéger et tailler les jeunes pousses d’arbres déjà présentes dans les champs pour reboiser à moindre coût.'
      },
      {
        id: 'ex-2nde-svt-07-2',
        title: 'Exercice 2 : Bilan d’un barrage',
        prompt: 'Citez deux avantages et deux inconvénients écologiques ou sanitaires d’un grand barrage sur un fleuve tropical.',
        solution: 'Avantages : production d’hydroélectricité et irrigation permanente. Inconvénients : prolifération de plantes aquatiques (Typha) et développement de vecteurs de maladies (bilharziose, moustiques).'
      },
      {
        id: 'ex-2nde-svt-07-3',
        title: 'Exercice 3 : Cultures de décrue',
        prompt: 'Pourquoi la construction de barrages réduit-elle les cultures traditionnelles de décrue ?',
        solution: 'Parce que le barrage régularise le débit du fleuve et supprime ou réduit l’inondation naturelle saisonnière des terres du Walo.'
      },
      {
        id: 'ex-2nde-svt-07-4',
        title: 'Exercice 4 : Bilan des feux de brousse dans une zone de Tambacounda',
        prompt: 'Une zone de 150 000 ha de la région de Tambacounda est touchée chaque année par les feux de brousse : 18 % de la surface brûlait avant la création de comités villageois. Après trois ans de pare-feu ouverts avant la saison sèche et de sensibilisation, 11 % seulement de la surface brûle. 1) Calculez la surface brûlée avant, puis après. 2) Quelle surface est épargnée chaque année ? 3) Exprimez la baisse en pourcentage de la surface brûlée initiale. 4) Expliquez trois effets des feux tardifs sur le milieu et pourquoi les pare-feu doivent être ouverts avant la saison sèche.',
        solution: '1) Avant : 150 000 × 0,18 = 27 000 ha. Après : 150 000 × 0,11 = 16 500 ha. 2) 27 000 − 16 500 = 10 500 ha épargnés chaque année. 3) Baisse = (18 − 11) / 18 ≈ 0,39, soit environ 39 % de moins de surface brûlée. 4) Les feux tardifs détruisent la strate herbacée, brûlent les jeunes arbres et la régénération, appauvrissent le sol en humus et en micro-organismes, et chassent ou tuent la faune. Les pare-feu doivent être ouverts avant la saison sèche, quand l’herbe est encore peu inflammable : une fois la végétation sèche, le feu part trop vite pour être arrêté.'
      }
    ],
    quiz: [
      {
        question: 'Quelle bande désherbée empêche la propagation des feux de brousse ?',
        options: ['Le transect', 'Le pare-feu', 'Le quadrat', 'La digue salée'],
        correctIndex: 1,
        explanation: 'Le pare-feu interrompt la continuité du tapis herbacé sec.'
      },
      {
        question: 'Quelle plante aquatique a proliféré dans le delta du fleuve Sénégal après la mise en eau de Diama ?',
        options: ['Le baobab', 'Le Typha australis', 'Le mil', 'Le palétuvier rouge'],
        correctIndex: 1,
        explanation: 'L’adoucisement permanent des eaux a favorisé l’expansion rapide du Typha.'
      },
      {
        question: 'Quelle maladie parasitaire liée aux eaux douces stagnantes peut augmenter autour des canaux d’irrigation ?',
        options: ['La bilharziose (schistosomiase)', 'Le scorbut', 'Le rachitisme', 'L’appendicite'],
        correctIndex: 0,
        explanation: 'Les mollusques d’eau douce (bulins) hôtes de la bilharziose prospèrent dans les eaux calmes.'
      },
      {
        question: 'Que signifie EIES avant un grand chantier ?',
        options: ['Étude d’Impact Environnemental et Social', 'École Internationale d’Écologie du Sahel', 'Énergie Industrielle et Solaire', 'Eau Irriguée en Espace Sahélien'],
        correctIndex: 0,
        explanation: 'L’EIES évalue les conséquences écologiques et humaines d’un projet avant son exécution.'
      }
    ],
    lexicon: [
      { term: 'Pare-feu', definition: 'Bande de terrain dénudée destinée à arrêter la progression d’un incendie.' },
      { term: 'RNA', definition: 'Régénération Naturelle Assistée : protection des repousses d’arbres dans les parcelles agricoles.' },
      { term: 'Bilharziose', definition: 'Maladie parasitaire transmise lors de contacts avec des eaux douces hébergeant des mollusques vecteurs.' },
      { term: 'EIES', definition: 'Étude d’Impact Environnemental et Social préalable à tout grand aménagement.' }
    ]
  },
  {
    id: '2nde-svt-08-espace-urbain',
    classId: 'seconde',
    subjectId: 'svt',
    series: 'L & S',
    title: 'L’espace urbain',
    subtitle: 'Croissance urbaine, pollutions, gestion des déchets et des eaux usées, inondations et ville durable.',
    duration: '4 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier les principales formes de dégradation de l’environnement urbain (déchets, pollution de l’air, bruit, inondations)',
      'Analyser les conséquences sanitaires et écologiques de l’urbanisation non maîtrisée',
      'Proposer des solutions d’aménagement et d’assainissement urbain durable'
    ],
    memo: [
      'Dégradations urbaines : déchets solides (Mbeubeuss), eaux usées, pollution atmosphérique (vieux véhicules, industries), nuisances sonores.',
      'Inondations urbaines (banlieue de Dakar, Touba, Kaolack) : construction en zones inondables (bas-fonds) + imperméabilisation des sols.',
      'Solutions : tri et valorisation des déchets, stations d’épuration, drainage pluvial, espaces verts, transports collectifs (TER, BRT).'
    ],
    sections: [
      {
        title: '1. Formes de dégradation de l’espace urbain',
        body: [
          'L’urbanisation rapide des métropoles africaines (Dakar concentre près d’un quart de la population sénégalaise sur 0,3 % du territoire) génère d’importantes pressions : accumulation de déchets ménagers et plastiques, rejet d’eaux usées non épurées dans les rues ou la mer (baie de Hann), pollution de l’air par le trafic routier et les industries, et nuisances sonores.',
          'Par ailleurs, l’occupation spontanée de zones basses et le bétonnage empêchent l’infiltration des pluies, aggravant les inondations pendant l’hivernage.'
        ],
        table: {
          headers: ['Problème urbain', 'Causes principales', 'Solutions durables'],
          rows: [
            ['Déchets solides & plastiques', 'Consommation urbaine, faible tri', 'Collecte sélective, compostage, recyclage, réhabilitation de décharges'],
            ['Eaux usées & Inondations', 'Réseau d’égouts incomplet, imperméabilisation', 'Stations d’épuration, bassins de rétention, libération des zones humides'],
            ['Pollution de l’air', 'Vieux parcs automobiles, poussières, usines', 'Transports collectifs propres (TER, BRT), contrôle technique, espaces verts']
          ]
        }
      },
      {
        title: '2. Conséquences sur la santé et le cadre de vie',
        body: [
          'La pollution de l’air accroît les maladies respiratoires (asthme, bronchites). Les eaux stagnantes favorisent le paludisme, la dengue et les maladies diarrhéiques. La perte d’espaces verts accentue aussi les îlots de chaleur urbains.'
        ]
      },
      {
        title: '3. Vers une ville durable et résiliente',
        body: [
          'Aménager durablement la ville suppose de planifier l’extension urbaine (SDAU), de préserver les zones humides tampons (Niayes, Technopole), de dépolluer les baies côtières, de développer les transports en commun électriques/hybrides et d’impliquer les citoyens dans la propreté des quartiers (set-setal).'
        ],
        callout: {
          type: 'tip',
          title: 'Règle des 3R pour les déchets',
          text: 'Réduire à la source (éviter le plastique à usage unique), Réutiliser (sacs, contenants) et Recycler / Composter la fraction organique.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-svt-08-1',
        title: 'Exercice 1 : Causes des inondations urbaines',
        prompt: 'Expliquez deux raisons pour lesquelles les inondations sont plus fréquentes dans certains quartiers urbains que dans les campagnes voisines.',
        solution: '1) Le goudron et le béton imperméabilisent les sols et empêchent l’infiltration. 2) Des habitations sont construites dans d’anciens bas-fonds naturels ou obstruent les canaux de drainage.'
      },
      {
        id: 'ex-2nde-svt-08-2',
        title: 'Exercice 2 : Transports et air urbain',
        prompt: 'En quoi le TER et le BRT contribuent-ils à améliorer la qualité de l’air à Dakar ?',
        solution: 'En transportant des dizaines de milliers de passagers avec une motorisation électrique, ils réduisent le nombre de voitures individuelles et de vieux bus polluants émettant particules fines et CO2.'
      },
      {
        id: 'ex-2nde-svt-08-3',
        title: 'Exercice 3 : Valorisation des déchets',
        prompt: 'Quelle part des ordures ménagères peut être transformée en compost utile pour les Niayes ?',
        solution: 'La fraction organique biodégradable (épluchures, restes alimentaires, déchets verts), qui représente souvent plus de la moitié du poids des ordures ménagères.'
      },
      {
        id: 'ex-2nde-svt-08-4',
        title: 'Exercice 4 : Déchets d’une ville moyenne',
        prompt: 'Une ville moyenne du Sénégal compte 500 000 habitants. Chaque habitant produit en moyenne 0,6 kg de déchets par jour. Le service de collecte ramasse 70 % des déchets ; les matières organiques représentent 55 % des déchets collectés. 1) Calculez la masse de déchets produite par jour, en tonnes. 2) Quelle masse est collectée, et quelle masse reste dans les rues ou les terrains vagues ? 3) Quelle masse de matière organique est collectée chaque jour ? Si on la transforme en compost avec un rendement de 1 tonne de compost pour 3 tonnes de déchets organiques, combien de compost obtient-on ? 4) Citez deux conséquences sanitaires des déchets non collectés pendant l’hivernage.',
        solution: '1) 500 000 × 0,6 = 300 000 kg, soit 300 t par jour. 2) Collecté : 300 × 0,70 = 210 t par jour. Non collecté : 300 − 210 = 90 t par jour, soit environ 32 850 t par an. 3) Matière organique : 210 × 0,55 ≈ 115,5 t par jour. Compost : 115,5 / 3 = 38,5 t par jour. Le compostage réduit le volume à enfouir et fournit un amendement pour les sols pauvres. 4) Les déchets bouchent les caniveaux, l’eau stagne et favorise les moustiques (paludisme, dengue), aggrave les inondations et peut contaminer l’eau par des maladies diarrhéiques (choléra, typhoïde). La pollution de l’air due à la combustion des déchets augmente aussi les maladies respiratoires.'
      }
    ],
    quiz: [
      {
        question: 'Quel facteur aggrave directement les inondations lors des fortes pluies en ville ?',
        options: ['L’imperméabilisation des sols par le béton et le bitume', 'La plantation d’arbres dans les parcs', 'Le curage des caniveaux', 'Le tri des déchets'],
        correctIndex: 0,
        explanation: 'Les surfaces imperméables empêchent l’infiltration et multiplient le ruissellement.'
      },
      {
        question: 'Que signifie la règle des « 3R » dans la gestion des déchets ?',
        options: ['Rouler, Ralentir, Réparer', 'Réduire, Réutiliser, Recycler', 'Rejeter, Remblayer, Raser', 'Respirer, Reboiser, Récolter'],
        correctIndex: 1,
        explanation: 'Réduire à la source, Réutiliser les objets et Recycler les matériaux.'
      },
      {
        question: 'Quel écosystème périurbain de Dakar joue un rôle de tampon naturel contre les inondations ?',
        options: ['Les zones humides des Niayes', 'Les autoroutes à péage', 'Les parkings', 'Les carrières de basalte'],
        correctIndex: 0,
        explanation: 'Les dépressions humides des Niayes absorbent et stockent une partie des eaux pluviales.'
      },
      {
        question: 'Quelle pathologie augmente particulièrement avec la pollution de l’air urbain par les particules fines ?',
        options: ['Les infections et allergies respiratoires (asthme, bronchites)', 'La carie dentaire', 'La myopie', 'Les fractures osseuses'],
        correctIndex: 0,
        explanation: 'Les particules fines et oxydes d’azote irritent directement les voies respiratoires.'
      }
    ],
    lexicon: [
      { term: 'Imperméabilisation', definition: 'Couverture du sol par des matériaux étanches (béton, asphalte) empêchant l’infiltration.' },
      { term: 'Îlot de chaleur urbain', definition: 'Surélévation locale des températures en ville due au béton et au manque de végétation.' },
      { term: 'Assainissement', definition: 'Ensemble des techniques d’évacuation et de traitement des eaux usées et pluviales.' },
      { term: 'Compostage', definition: 'Transformation biologique des déchets organiques en amendement fertile pour les sols.' }
    ]
  },
  {
    id: '2nde-svt-09-espece-variation',
    classId: 'seconde',
    subjectId: 'svt',
    series: 'S',
    title: 'L’espèce et la variation (Série S)',
    subtitle: 'Critères de l’espèce, variations continues et discontinues, biométrie (moyenne, mode, écart-type).',
    duration: '3 h',
    difficulty: 'Avancé',
    objectives: [
      'Définir l’espèce selon les critères morphologique, écologique et d’interfécondité',
      'Distinguer variation discontinue (qualitative) et variation continue (quantitative)',
      'Construire un histogramme/polygone de fréquences et interpréter moyenne, mode et écart-type en biométrie'
    ],
    memo: [
      'Espèce : ensemble d’individus morphologiquement semblables, interféconds et donnant une descendance fertile.',
      'Variation discontinue : caractères qualitatifs tranchés (groupe sanguin, couleur). Variation continue : mesure numérique (taille, masse).',
      'Courbe bimodale = deux populations ou deux variétés/sexes mélangés dans l’échantillon.'
    ],
    sections: [
      {
        title: '1. La notion d’espèce',
        body: [
          'En biologie, la ressemblance physique ne suffit pas toujours à définir une espèce : on observe parfois un dimorphisme sexuel marqué (lion et lionne) ou des races très différentes dans une même espèce (chiens).',
          'Le critère biologique fondamental est l’interfécondité : appartiennent à la même espèce les individus capables de se reproduire entre eux dans les conditions naturelles et d’engendrer une descendance elle-même fertile. Le mulet (croisement âne × jument) est stérile : l’âne et le cheval sont donc deux espèces distinctes.'
        ],
        table: {
          headers: ['Paramètre biométrique', 'Signification', 'Interprétation biologique'],
          rows: [
            ['Mode (Mo)', 'Valeur ou classe la plus fréquente', 'Courbe unimodale (population homogène) vs bimodale (hétérogène)'],
            ['Moyenne (x̄)', 'Somme des valeurs divisée par l’effectif total', 'Position centrale de la population'],
            ['Variance (s²) & Écart-type (s)', 'Mesure de la dispersion autour de la moyenne', 'Plus s est grand, plus la population est variable']
          ]
        }
      },
      {
        title: '2. Les deux types de variations intraspécifiques',
        body: [
          'Au sein d’une même espèce, les individus diffèrent par des variations : 1) discontinues (caractères discrets sans intermédiaires : groupes sanguins A, B, AB, O ; couleur des graines) ; 2) continues (caractères mesurables variant de façon progressive : taille des élèves, longueur des gousses d’arachide, masse des poissons).'
        ]
      },
      {
        title: '3. Applications de la biométrie',
        body: [
          'L’étude statistique d’un caractère continu (biométrie) consiste à regrouper les mesures en classes, tracer un histogramme et un polygone de fréquences, puis calculer la moyenne et l’écart-type. Une courbe en cloche symétrique (courbe de Gauss) traduit une population pure homogène ; une courbe à deux sommets (bimodale) révèle un mélange de deux groupes (ex. mâles et femelles, ou deux variétés).'
        ],
        callout: {
          type: 'info',
          title: 'Hérédité vs Milieu',
          text: 'Une variation peut être génétique (héréditaire, sélectionnable) ou due à l’environnement (somatique, comme une meilleure croissance grâce à l’engrais, non transmise à la descendance).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-svt-09-1',
        title: 'Exercice 1 : Critère d’interfécondité',
        prompt: 'Un chihuahua et un dogue allemand sont très différents d’aspect mais donnent des chiots fertiles. Un cheval et un âne donnent un mulet stérile. Que concluez-vous ?',
        solution: 'Le chihuahua et le dogue appartiennent à la même espèce (races différentes). Le cheval et l’âne appartiennent à deux espèces distinctes car leur hybride est stérile.'
      },
      {
        id: 'ex-2nde-svt-09-2',
        title: 'Exercice 2 : Interpréter un polygone de fréquences',
        prompt: 'La mesure de la longueur de 200 gousses d’arachide donne un polygone de fréquences à deux pics nets (2,5 cm et 4,2 cm). Que révèle ce résultat ?',
        solution: 'Une courbe bimodale indique que le lot étudié n’est pas homogène : il mélange probablement deux variétés distinctes (ou deux populations cultivées dans des conditions différentes).'
      },
      {
        id: 'ex-2nde-svt-09-3',
        title: 'Exercice 3 : Calculer une moyenne simple',
        prompt: 'Cinq gousses mesurent 3,0 cm ; 3,4 cm ; 3,2 cm ; 3,6 cm ; 3,8 cm. Calculez la longueur moyenne.',
        solution: 'Moyenne = (3,0 + 3,4 + 3,2 + 3,6 + 3,8) / 5 = 17,0 / 5 = 3,4 cm.'
      },
      {
        id: 'ex-2nde-svt-09-4',
        title: 'Exercice 4 : Biométrie des gousses d’arachide',
        prompt: 'À Kaolack, on mesure la longueur de 30 gousses d’arachide d’une même variété. Classes en mm (effectifs) : [24 ; 28[ : 3 ; [28 ; 32[ : 6 ; [32 ; 36[ : 10 ; [36 ; 40[ : 7 ; [40 ; 44[ : 4. On prend le centre de chaque classe (26, 30, 34, 38, 42). 1) Tracez l’histogramme et indiquez la classe modale. 2) Calculez la moyenne. 3) Calculez la variance et l’écart-type. 4) La courbe est-elle unimodale ou bimodale ? Que dit-elle de la population ? Cette variation est-elle continue ou discontinue ?',
        solution: '1) Les effectifs sont 3, 6, 10, 7, 4 : l’histogramme a un seul sommet, la classe modale est [32 ; 36[ (effectif 10). 2) Moyenne = (26×3 + 30×6 + 34×10 + 38×7 + 42×4) / 30 = 1 032 / 30 = 34,4 mm. 3) Variance : somme des effectifs × (centre − moyenne)² = 3×70,56 + 6×19,36 + 10×0,16 + 7×12,96 + 4×57,76 = 651,2, divisée par 30 : s² ≈ 21,7 mm². Écart-type s = racine de 21,7 ≈ 4,7 mm. 4) La courbe est unimodale (un seul mode) : la population est homogène, centrée sur 34 mm. La longueur est mesurable avec toutes les valeurs intermédiaires : c’est une variation continue (à la différence d’un caractère comme le groupe sanguin).'
      }
    ],
    quiz: [
      {
        question: 'Quel est le critère biologique décisif pour définir une espèce ?',
        options: ['La couleur du pelage', 'L’interfécondité avec descendance fertile', 'Le lieu de vie identique', 'La même taille'],
        correctIndex: 1,
        explanation: 'Deux individus sont de la même espèce s’ils peuvent avoir des descendants eux-mêmes fertiles.'
      },
      {
        question: 'Le groupe sanguin humain (A, B, AB, O) est un exemple de :',
        options: ['Variation continue', 'Variation discontinue', 'Courbe bimodale', 'Variation somatique'],
        correctIndex: 1,
        explanation: 'Il n’existe pas d’intermédiaires numériques entre ces catégories tranchées.'
      },
      {
        question: 'Que traduit un polygone de fréquences unimodal en cloche symétrique ?',
        options: ['Une population homogène pour le caractère étudié', 'Un mélange de trois espèces', 'Une erreur de mesure', 'Une extinction immédiate'],
        correctIndex: 0,
        explanation: 'Un seul mode et une dispersion régulière caractérisent une lignée ou population homogène.'
      },
      {
        question: 'Quel paramètre mesure la dispersion des valeurs autour de la moyenne ?',
        options: ['Le mode', 'L’écart-type', 'L’effectif total', 'Le critère écologique'],
        correctIndex: 1,
        explanation: 'L’écart-type (racine de la variance) quantifie l’étalement des mesures.'
      }
    ],
    lexicon: [
      { term: 'Interfécondité', definition: 'Capacité de deux individus à se reproduire ensemble en donnant une descendance fertile.' },
      { term: 'Biométrie', definition: 'Application des méthodes statistiques à l’étude quantitative des caractères des êtres vivants.' },
      { term: 'Mode', definition: 'Valeur ou classe d’un caractère présentant l’effectif maximal.' },
      { term: 'Courbe bimodale', definition: 'Polygone de fréquences possédant deux pics distincts, signe d’hétérogénéité.' }
    ]
  },
  {
    id: '2nde-svt-10-evolution-etres-vivants',
    classId: 'seconde',
    subjectId: 'svt',
    series: 'S',
    title: 'L’évolution des êtres vivants (Série S)',
    subtitle: 'Anatomie comparée des Vertébrés, théories de Lamarck et Darwin, mutations et théorie synthétique de l’évolution.',
    duration: '3 h',
    difficulty: 'Avancé',
    objectives: [
      'Comparer l’organisation du cœur et de l’encéphale dans les classes de Vertébrés',
      'Distinguer les thèses du lamarckisme, du darwinisme et du mutationnisme',
      'Expliquer la théorie synthétique de l’évolution (mutations + sélection naturelle + isolement)'
    ],
    memo: [
      'Anatomie comparée : du cœur à 2 cavités (Poissons) à 3 cavités (Amphibiens/Reptiles) puis 4 cavités complètes (Oiseaux, Mammifères).',
      'Lamarck (1809) : usage/non-usage et hérédité des caractères acquis (réfuté).',
      'Darwin (1859) : variations naturelles + sélection naturelle. Théorie synthétique = Darwin + génétique (mutations).'
    ],
    sections: [
      {
        title: '1. Arguments de l’anatomie comparée : cœur et encéphale',
        body: [
          'L’anatomie comparée des Vertébrés révèle une unité de plan d’organisation et une complexification progressive. Le cœur passe de 2 cavités en série (1 oreillette, 1 ventricule, circulation simple chez les Poissons), à 3 cavités (2 oreillettes, 1 ventricule chez les Amphibiens et la plupart des Reptiles), puis à 4 cavités séparées (2 oreillettes, 2 ventricules chez les Oiseaux et les Mammifères, évitant tout mélange entre sang oxygéné et sang désoxygéné).',
          'De même, l’encéphale montre un développement spectaculaire des hémisphères cérébraux (télencéphale) et du cervelet chez les Oiseaux et surtout les Mammifères.'
        ],
        table: {
          headers: ['Théorie évolutive', 'Auteur(s) & Date', 'Mécanisme proposé'],
          rows: [
            ['Lamarckisme', 'Jean-Baptiste de Lamarck (1809)', 'Le besoin crée l’organe ; transmission des caractères acquis'],
            ['Darwinisme', 'Charles Darwin (1859)', 'Variations héréditaires + lutte pour la vie + sélection naturelle'],
            ['Mutationnisme', 'Hugo de Vries (1901)', 'Apparition brusque de nouveaux caractères par mutations génétiques'],
            ['Théorie synthétique', 'XXe siècle (néodarwinisme)', 'Mutations aléatoires + sélection naturelle + dérive et isolement']
          ]
        }
      },
      {
        title: '2. Des théories anciennes à la théorie synthétique',
        body: [
          'Lamarck a eu le mérite de proposer le transformisme, mais son idée d’hérédité des caractères acquis au cours de la vie a été réfutée par la génétique (seules les modifications des cellules reproductrices se transmettent).',
          'Darwin a montré que la sélection naturelle favorise la survie et la reproduction des individus porteurs de caractères avantageux dans un milieu donné, mais il ignorait l’origine des variations. La théorie synthétique moderne réunit Darwin et la génétique : les mutations aléatoires de l’ADN créent la diversité sur laquelle agit la sélection naturelle.'
        ]
      },
      {
        title: '3. Mécanisme de la spéciation',
        body: [
          'Lorsqu’une population est séparée par une barrière géographique (fleuve, désert, océan), chaque groupe accumule des mutations différentes et subit des pressions sélectives distinctes jusqu’à perdre l’interfécondité : une nouvelle espèce apparaît.'
        ],
        callout: {
          type: 'info',
          title: 'Exemple classique : les pinsons des Galápagos',
          text: 'Issus d’un ancêtre commun, les pinsons observés par Darwin ont évolué vers des becs différents (épais pour casser les graines, fins pour attraper les insectes) selon les ressources alimentaires de chaque île.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-svt-10-1',
        title: 'Exercice 1 : Lamarck vs Darwin',
        prompt: 'Comment Lamarck puis Darwin expliqueraient-ils le long cou de la girafe ?',
        solution: 'Lamarck : à force de tendre le cou vers les feuilles hautes, la girafe l’a allongé et a transmis ce caractère acquis à ses petits. Darwin : parmi les ancêtres, certains avaient naturellement un cou un peu plus long, ont mieux survécu en période de sécheresse et ont eu plus de descendants.'
      },
      {
        id: 'ex-2nde-svt-10-2',
        title: 'Exercice 2 : Évolution du cœur des Vertébrés',
        prompt: 'Quel avantage physiologique apporte le cœur à 4 cavités des Mammifères par rapport à celui à 3 cavités des Amphibiens ?',
        solution: 'La cloison interventriculaire complète empêche le mélange du sang oxygéné et du sang riche en CO2, permettant un métabolisme élevé et la constance thermique (homéothermie).'
      },
      {
        id: 'ex-2nde-svt-10-3',
        title: 'Exercice 3 : Résistance bactérienne',
        prompt: 'Expliquez l’apparition de bactéries résistantes aux antibiotiques selon la théorie synthétique.',
        solution: 'Des mutations aléatoires préexistantes confèrent à quelques bactéries une résistance ; l’antibiotique élimine les bactéries sensibles et sélectionne les résistantes qui se multiplient.'
      },
      {
        id: 'ex-2nde-svt-10-4',
        title: 'Exercice 4 : Moustiques résistants aux insecticides',
        prompt: 'Dans un village de la vallée du fleuve Sénégal, une population de 1 000 moustiques Anopheles (vecteur du paludisme) contient 2 % d’individus porteurs d’un allèle de résistance à un insecticide, soit 20 moustiques. On pulvérise l’insecticide : on admet que tous les résistants survivent et que 98 % des non résistants meurent. 1) Calculez le nombre de survivants parmi les non résistants, puis le nombre total de survivants. 2) Quelle est alors la proportion de résistants ? 3) Interprétez ce résultat avec la sélection naturelle de Darwin. 4) Pourquoi l’explication de Lamarck (l’insecticide ferait acquérir la résistance aux moustiques) ne convient-elle pas ? Quelle conséquence pour la lutte contre le paludisme ?',
        solution: '1) Non résistants : 1 000 − 20 = 980 ; 2 % survivent, soit 980 × 0,02 ≈ 20 moustiques. Total de survivants : 20 + 20 = 40 environ. 2) Résistants : 20 sur 40, soit environ 50 % (contre 2 % au départ). 3) Il existait une variation héréditaire préexistante dans la population ; l’insecticide, facteur du milieu, exerce une sélection : les résistants survivent et se reproduisent davantage, et transmettent l’allèle à leurs descendants. La proportion de résistants augmente de génération en génération. 4) Les résistants n’ont pas acquis leur résistance pendant leur vie : l’allèle existait déjà par mutation, avant le traitement, et c’est le tri par le milieu qui l’a rendu fréquent ; les caractères acquis ne se transmettent pas. Conséquence : un même insecticide employé seul perd son efficacité, il faut alterner les moyens de lutte (moustiquaires imprégnées, assainissement, suppression des eaux stagnantes).'
      }
    ],
    quiz: [
      {
        question: 'Combien de cavités possède le cœur d’un Poisson ?',
        options: ['2 cavités (1 oreillette, 1 ventricule)', '3 cavités', '4 cavités', '6 cavités'],
        correctIndex: 0,
        explanation: 'Les Poissons ont un cœur à deux cavités assurant une circulation simple.'
      },
      {
        question: 'Quelle idée de Lamarck a été invalidée par la génétique moderne ?',
        options: ['L’existence des fossiles', 'La transmission héréditaire des caractères acquis par l’usage', 'La présence de Vertébrés marins', 'L’adaptation au milieu'],
        correctIndex: 1,
        explanation: 'Une modification acquise au cours de la vie sur des organes somatiques ne modifie pas l’ADN des gamètes.'
      },
      {
        question: 'Quels deux mécanismes principaux associe la théorie synthétique de l’évolution ?',
        options: ['Clonage et lamarckisme', 'Mutations génétiques aléatoires et sélection naturelle', 'Fixisme et créationnisme', 'Usage des organes et climat seul'],
        correctIndex: 1,
        explanation: 'Le néodarwinisme combine l’apparition de variations génétiques (mutations) et le tri par la sélection naturelle.'
      },
      {
        question: 'Chez quels Vertébrés les hémisphères cérébraux atteignent-ils le plus grand développement relatif ?',
        options: ['Les Poissons', 'Les Amphibiens', 'Les Mammifères', 'Les Cyclostomes'],
        correctIndex: 2,
        explanation: 'L’encéphalisation et le cortex cérébral sont maximalement développés chez les Mammifères.'
      }
    ],
    lexicon: [
      { term: 'Sélection naturelle', definition: 'Survie et reproduction différentielles des individus les mieux adaptés à leur milieu.' },
      { term: 'Mutation', definition: 'Modification aléatoire et héréditaire de la séquence d’ADN.' },
      { term: 'Spéciation', definition: 'Formation d’une ou plusieurs nouvelles espèces à partir d’une espèce ancestrale.' },
      { term: 'Anatomie comparée', definition: 'Étude des ressemblances et transformations d’un même organe entre groupes voisins.' }
    ]
  }
];
