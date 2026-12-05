export const LESSONS_1ERE_ECONOMIE_PART2 = [
  {
    id: '1ere-eco-13-fonction-consommation',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 13,
    title: 'Fonction de consommation et propensions',
    subtitle: 'Propensions moyenne et marginale à consommer et à épargner',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer la propension moyenne à consommer (PMC) et à épargner (PME)',
      'Calculer la propension marginale à consommer (PmC) et à épargner (PmE)',
      'Interpréter la loi psychologique fondamentale de Keynes : C = cY + C0'
    ],
    memo: ['Pour tout revenu Y = C + S : PMC + PME = 1 et PmC + PmE = 1. Selon Keynes, lorsque le revenu augmente, la consommation augmente mais dans une proportion moindre (0 < PmC < 1).'],
    sections: [
      {
        title: '1. Propensions moyennes et marginales',
        paragraphs: ['La propension moyenne mesure la part globale du revenu consacrée à la consommation (PMC = C/Y) ou à l’épargne (PME = S/Y). La propension marginale mesure l’utilisation d’un franc CFA supplémentaire de revenu : PmC = ΔC/ΔY et PmE = ΔS/ΔY.'],
        table: {
          headers: ['Indicateur', 'Formule', 'Propriété'],
          rows: [
            ['PMC', 'C / Y', 'PMC + PME = 1'],
            ['PME', 'S / Y', 'Croît généralement avec le revenu'],
            ['PmC (c)', 'ΔC / ΔY', '0 < c < 1 ; PmC + PmE = 1'],
            ['PmE (s)', 'ΔS / ΔY = 1 - c', 'Part épargnée d’un revenu additionnel']
          ]
        }
      },
      {
        title: '2. La fonction de consommation keynésienne',
        paragraphs: ['Keynes écrit C = cY + C0, où C0 est la consommation incompressible (autonome, même si Y = 0, financée par désépargne) et c est la propension marginale à consommer. Ainsi, plus le revenu augmente, plus la PMC diminue et se rapproche de c.'],
        callouts: [{
          type: 'tip',
          title: 'Conséquence sociale',
          body: 'Les ménages modestes ont une PmC proche de 1 (ils dépensent presque tout revenu supplémentaire), alors que les ménages aisés ont une PmE plus élevée.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Le revenu d’un ménage passe de 200 000 à 250 000 FCFA, et sa consommation de 180 000 à 215 000 FCFA. Calculez PmC et PmE.',
        solution: 'ΔY = 50 000, ΔC = 35 000 => PmC = 35 000 / 50 000 = 0,7 (70 %). PmE = 1 - 0,7 = 0,3 (30 %).'
      },
      {
        title: 'Exercice',
        statement: 'Si C = 0,8Y + 30 000, calculez la consommation et l’épargne pour Y = 200 000 FCFA.',
        solution: 'C = 0,8(200 000) + 30 000 = 190 000 FCFA. S = 200 000 - 190 000 = 10 000 FCFA.'
      },
      {
        title: 'Exercice',
        statement: 'Vérifiez que PMC + PME = 1 pour l’exercice précédent.',
        solution: 'PMC = 190 000 / 200 000 = 0,95 ; PME = 10 000 / 200 000 = 0,05 ; 0,95 + 0,05 = 1.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Si la propension marginale à consommer vaut 0,75, la propension marginale à épargner vaut :',
        options: ['0,75', '0,25', '1,75', '0,50'],
        correctIndex: 1,
        explanation: 'PmC + PmE = 1, donc PmE = 1 - 0,75 = 0,25.'
      },
      {
        title: 'Exercice',
        statement: 'Dans C = 0,8Y + 25 000, que représente 25 000 ?',
        options: ['Le taux d’intérêt', 'La consommation incompressible (autonome)', 'L’épargne totale', 'L’impôt sur le revenu'],
        correctIndex: 1,
        explanation: 'C’est le niveau minimum de consommation lorsque Y = 0.'
      },
      {
        title: 'Exercice',
        statement: 'La propension moyenne à consommer (PMC) se calcule par :',
        options: ['ΔC / ΔY', 'C / Y', 'Y / C', 'S / C'],
        correctIndex: 1,
        explanation: 'La propension moyenne rapporte la consommation totale au revenu total.'
      },
      {
        title: 'Exercice',
        statement: 'Selon la loi psychologique fondamentale de Keynes, quand le revenu croît :',
        options: [
          'La consommation augmente plus que le revenu',
          'La consommation augmente moins que le revenu',
          'L’épargne devient négative',
          'Les prix chutent'
        ],
        correctIndex: 1,
        explanation: 'Une fraction du revenu supplémentaire est épargnée (PmC < 1).'
      }
    ],
    lexicon: [
      { term: 'Propension marginale à consommer', definition: 'Part d’une augmentation de revenu consacrée à une augmentation de la consommation.' },
      { term: 'Désépargne', definition: 'Consommation supérieure au revenu courant financée en puisant dans l’épargne passée ou par emprunt.' }
    ]
  },
  {
    id: '1ere-eco-14-financement-economie',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 14,
    title: 'Capacité et besoin de financement',
    subtitle: 'Financement interne, externe, direct et indirect',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer agents à capacité de financement et agents à besoin de financement',
      'Opposer financement interne (autofinancement) et financement externe',
      'Distinguer finance directe (marchés financiers) et finance indirecte (banques)'
    ],
    memo: ['Les ménages dégagent globalement une capacité de financement (S > I), tandis que les entreprises et souvent l’État ont un besoin de financement (I > S). Le système financier assure la rencontre entre les deux.'],
    sections: [
      {
        title: '1. Capacité vs besoin de financement',
        paragraphs: ['Un agent économique a une capacité de financement lorsque son épargne dépasse ses investissements (cas typique des ménages). Il a un besoin de financement lorsque ses investissements dépassent son épargne propre (cas des entreprises en croissance ou de l’État en déficit budgétaire).'],
        table: {
          headers: ['Canal de financement', 'Acteurs clés', 'Instruments'],
          rows: [
            ['Financement interne', 'Entreprise seule', 'Autofinancement (bénéfices non distribués, amortissements)'],
            ['Finance indirecte (intermédiée)', 'Banques commerciales, IMF', 'Crédits bancaires financés par les dépôts'],
            ['Finance directe (de marché)', 'Bourse (BRVM), investisseurs', 'Émission d’actions et d’obligations']
          ]
        }
      },
      {
        title: '2. Économie d’endettement vs économie de marchés',
        paragraphs: ['Au Sénégal et dans l’UEMOA, le financement externe reste largement dominé par les banques (économie d’endettement), bien que la Bourse Régionale des Valeurs Mobilières (BRVM) d’Abidjan et les émissions d’obligations d’État gagnent du terrain.'],
        callouts: [{
          type: 'note',
          title: 'Action vs Obligation',
          body: 'L’action est un titre de propriété donnant droit à un dividende variable. L’obligation est un titre de créance (prêt) donnant droit à un intérêt fixe et au remboursement du capital.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Une PME sénégalaise investit 80 millions FCFA grâce à 30 millions de bénéfices conservés et 50 millions d’emprunt bancaire. Identifiez les deux modes de financement.',
        solution: '30 millions par financement interne (autofinancement) et 50 millions par financement externe indirect (crédit bancaire).'
      },
      {
        title: 'Exercice',
        statement: 'L’État émet des bons du Trésor sur le marché financier régional UEMOA. Est-ce de la finance directe ou indirecte ?',
        solution: 'De la finance directe (recours direct aux investisseurs sur le marché des capitaux).'
      },
      {
        title: 'Exercice',
        statement: 'Quel secteur institutionnel présente traditionnellement une capacité de financement globale ?',
        solution: 'Les ménages.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Un agent économique a un besoin de financement lorsque :',
        options: [
          'Son épargne dépasse son investissement',
          'Son investissement dépasse son épargne',
          'Il thésaurise ses billets',
          'Il ne paie aucun impôt'
        ],
        correctIndex: 1,
        explanation: 'Ses ressources propres ne suffisent pas à couvrir ses dépenses d’investissement.'
      },
      {
        title: 'Exercice',
        statement: 'L’autofinancement consiste pour une entreprise à :',
        options: [
          'Emprunter à une banque',
          'Utiliser ses propres ressources dégagées (profits non distribués)',
          'Émettre des actions en bourse',
          'Demander une subvention'
        ],
        correctIndex: 1,
        explanation: 'C’est le financement interne sans appel à des créanciers ou nouveaux actionnaires.'
      },
      {
        title: 'Exercice',
        statement: 'La finance indirecte repose sur l’intervention :',
        options: ['D’un intermédiaire financier (banque)', 'D’aucun intermédiaire', 'Uniquement des ménages entre eux', 'De l’OMC'],
        correctIndex: 0,
        explanation: 'La banque collecte l’épargne et accorde des crédits en assumant le risque.'
      },
      {
        title: 'Exercice',
        statement: 'Un détenteur d’obligation d’une entreprise est :',
        options: ['Copropriétaire', 'Créancier', 'Salarié', 'Fournisseur'],
        correctIndex: 1,
        explanation: 'L’obligation matérialise un prêt remboursable à échéance.'
      }
    ],
    lexicon: [
      { term: 'Autofinancement', definition: 'Financement des investissements par les ressources internes de l’entreprise.' },
      { term: 'Intermédiation financière', definition: 'Rôle des banques mettant en relation épargnants et emprunteurs.' }
    ]
  },
  {
    id: '1ere-eco-15-methodo-calculs',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 15,
    title: 'Méthodologie 2 : Calculs économiques essentiels',
    subtitle: 'Taux de variation, indices, coefficients multiplicateurs et parts',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer une variation absolue, un taux de variation (%) et un coefficient multiplicateur',
      'Passer d’un indice base 100 au taux de variation et inversement',
      'Distinguer pourcentage (%) et point de pourcentage'
    ],
    memo: ['Taux de variation = ((Vf - Vi) / Vi) × 100. Coefficient multiplicateur = Vf / Vi. Règle d’or : entre deux taux exprimés en %, l’écart se mesure en POINTS de pourcentage.'],
    sections: [
      {
        title: '1. Formules incontournables',
        paragraphs: ['Les exercices économiques de Première exigent de maîtriser quatre outils de mesure permettant de comparer des grandeurs dans le temps ou dans l’espace.'],
        table: {
          headers: ['Outil', 'Formule', 'Exemple rapide'],
          rows: [
            ['Variation absolue', 'Vf - Vi', 'De 200 à 250 : +50'],
            ['Taux de variation (%)', '((Vf - Vi) / Vi) × 100', '((250 - 200)/200) × 100 = +25 %'],
            ['Coefficient multiplicateur (CM)', 'Vf / Vi = 1 + t/100', '250 / 200 = 1,25 (multiplié par 1,25)'],
            ['Indice (base 100 à l’année 0)', '(Vt / V0) × 100', 'Si CM = 1,25 alors Indice = 125'],
            ['Part (proportion en %)', '(Sous-ensemble / Total) × 100', '30 / 150 = 20 %']
          ]
        }
      },
      {
        title: '2. Pièges fréquents : pourcentages et points',
        paragraphs: ['Si le taux de chômage passe de 10 % à 12 %, il augmente de 2 POINTS de pourcentage (12 - 10), mais son taux de variation relatif est de +20 % ((12 - 10)/10 × 100). De même, une hausse de +100 % correspond à un doublement (CM = 2), et +200 % à un triplement (CM = 3).'],
        callouts: [{
          type: 'warning',
          title: 'Hausses et baisses successives ne s’additionnent pas !',
          body: 'Une hausse de +20 % suivie d’une baisse de -20 % ne ramène pas au point de départ : 100 × 1,2 × 0,8 = 96 (-4 %).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Le chiffre d’affaires d’une coopérative passe de 40 millions à 60 millions FCFA. Calculez le taux de variation et le coefficient multiplicateur.',
        solution: 'Taux = ((60 - 40)/40) × 100 = +50 %. Coefficient multiplicateur = 60 / 40 = 1,5.'
      },
      {
        title: 'Exercice',
        statement: 'Un prix est multiplié par 3,4 entre 2015 et 2024. Quel est son taux de croissance en % ?',
        solution: '(3,4 - 1) × 100 = +240 %.'
      },
      {
        title: 'Exercice',
        statement: 'Le taux d’épargne passe de 15 % à 18 %. Exprimez l’évolution en points et en pourcentage.',
        solution: '+3 points de pourcentage ; ((18 - 15)/15) × 100 = +20 % en valeur relative.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Un coefficient multiplicateur égal à 2,5 correspond à un taux de variation de :',
        options: ['+2,5 %', '+25 %', '+150 %', '+250 %'],
        correctIndex: 2,
        explanation: '(2,5 - 1) × 100 = +150 %.'
      },
      {
        title: 'Exercice',
        statement: 'Une grandeur baisse de 20 % puis baisse encore de 20 %. Au total, elle baisse de :',
        options: ['-40 %', '-36 %', '-20 %', '-4 %'],
        correctIndex: 1,
        explanation: '0,8 × 0,8 = 0,64, soit une baisse globale de 36 %.'
      },
      {
        title: 'Exercice',
        statement: 'Quand faut-il préférer le coefficient multiplicateur au pourcentage ?',
        options: [
          'Pour les très faibles variations (< 1 %)',
          'Quand la grandeur est plus que doublée (> +100 %)',
          'Pour calculer une moyenne',
          'Jamais en économie'
        ],
        correctIndex: 1,
        explanation: 'Dire « multiplié par 4 » est plus parlant que « +300 % ».'
      },
      {
        title: 'Exercice',
        statement: 'Si la part des services dans le PIB passe de 52 % à 56 %, elle augmente de :',
        options: ['4 points de pourcentage', '4 % seulement', '56 points', '0,4 point'],
        correctIndex: 0,
        explanation: 'La différence entre deux pourcentages s’exprime en points.'
      }
    ],
    lexicon: [
      { term: 'Coefficient multiplicateur', definition: 'Rapport entre la valeur finale et la valeur initiale.' },
      { term: 'Point de pourcentage', definition: 'Différence arithmétique entre deux grandeurs déjà exprimées en pourcentage.' }
    ]
  },
  {
    id: '1ere-eco-16-methodo-graphiques',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 16,
    title: 'Méthodologie 2 bis : Graphiques économiques',
    subtitle: 'Courbes d’évolution, histogrammes, diagrammes circulaires',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Choisir le type de graphique adapté aux données (série temporelle, répartition, comparaison)',
      'Construire un graphique lisible (axes, échelles, titre, légende)',
      'Interpréter les tendances, ruptures et corrélations sur un graphique'
    ],
    memo: ['Utilisez une courbe pour une évolution dans le temps, un diagramme en bâtons pour comparer des catégories, et un diagramme circulaire (360° × part) pour une répartition en % d’un total.'],
    sections: [
      {
        title: '1. Choisir la bonne représentation graphique',
        paragraphs: ['Chaque graphique répond à une question statistique précise.'],
        table: {
          headers: ['Type de graphique', 'Usage privilégié', 'Règle de construction'],
          rows: [
            ['Courbe chronologique', 'Évolution dans le temps (PIB, inflation)', 'Temps en abscisse (X), grandeur en ordonnée (Y)'],
            ['Diagramme en barres / bâtons', 'Comparer des pays, secteurs ou années isolées', 'Largeur uniforme, échelle débutant à 0'],
            ['Diagramme circulaire (camembert)', 'Structure en % d’un ensemble (total = 100 %)', 'Angle = (% / 100) × 360°'],
            ['Nuage de points', 'Relation entre deux variables (ex. revenu et épargne)', 'Repérer une corrélation positive ou négative']
          ]
        }
      },
      {
        title: '2. Lire et éviter les illusions graphiques',
        paragraphs: ['Vérifiez toujours si l’axe vertical démarre à zéro : un axe tronqué exagère visuellement les variations. Pour commenter une courbe, dégagez d’abord la tendance générale (hausse, baisse, stagnation), puis les sous-périodes ou ruptures majeures.'],
        callouts: [{
          type: 'tip',
          title: 'Checklist d’un graphique réussi',
          body: 'Titre précis + unités sur chaque axe + échelle régulière + légende si plusieurs courbes + source.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Dans le budget d’un ménage, l’alimentation représente 40 %, le logement 25 % et les autres postes 35 %. Calculez les angles d’un diagramme circulaire.',
        solution: 'Alimentation : 0,40 × 360 = 144° ; Logement : 0,25 × 360 = 90° ; Autres : 0,35 × 360 = 126° (total = 360°).'
      },
      {
        title: 'Exercice',
        statement: 'Quel graphique choisir pour représenter l’évolution du taux d’urbanisation du Sénégal de 1960 à 2025 ?',
        solution: 'Une courbe chronologique (série temporelle).'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi faut-il vérifier l’origine de l’axe des ordonnées avant d’interpréter une forte pente ?',
        solution: 'Un axe qui ne commence pas à 0 amplifie visuellement de petites variations.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Pour représenter la répartition par secteur (primaire, secondaire, tertiaire) du PIB en 2024, on privilégie :',
        options: ['Un diagramme circulaire ou en barres empilées à 100 %', 'Une courbe temporelle', 'Un axe sans unité', 'Un tableau sans total'],
        correctIndex: 0,
        explanation: 'Il s’agit d’une structure en parts d’un total égal à 100 %.'
      },
      {
        title: 'Exercice',
        statement: 'Dans un diagramme circulaire, une part de 25 % correspond à un angle de :',
        options: ['25°', '45°', '90°', '180°'],
        correctIndex: 2,
        explanation: '25 % de 360° = 90°.'
      },
      {
        title: 'Exercice',
        statement: 'Sur une courbe chronologique, on place toujours en abscisse (axe horizontal) :',
        options: ['Le temps (années, mois)', 'Les pourcentages', 'Les sources', 'Les coûts'],
        correctIndex: 0,
        explanation: 'Par convention, le temps s’écoule de gauche à droite sur l’axe horizontal.'
      },
      {
        title: 'Exercice',
        statement: 'Une corrélation positive sur un nuage de points signifie que :',
        options: [
          'Les deux variables évoluent globalement dans le même sens',
          'Une variable augmente quand l’autre baisse',
          'Il n’y a aucun lien',
          'Le graphique est faux'
        ],
        correctIndex: 0,
        explanation: 'Le nuage de points s’oriente du bas à gauche vers le haut à droite.'
      }
    ],
    lexicon: [
      { term: 'Série chronologique', definition: 'Suite d’observations statistiques d’une variable mesurée à intervalles réguliers dans le temps.' },
      { term: 'Corrélation', definition: 'Liaison statistique entre deux variables évoluant ensemble.' }
    ]
  },
  {
    id: '1ere-eco-17-investissement-fbcf',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 17,
    title: 'L’investissement : notion, typologie et mesure',
    subtitle: 'FBCF, investissement matériel/immatériel et renouvellement',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir l’investissement et la Formation Brute de Capital Fixe (FBCF)',
      'Distinguer investissement de remplacement, de capacité et de productivité',
      'Calculer le taux d’investissement (FBCF / PIB)'
    ],
    memo: ['En comptabilité nationale, l’investissement correspond à la FBCF : acquisition de biens durables (machines, bâtiments, logiciels) servant à produire pendant plus d’un an. Taux d’investissement = (FBCF / PIB) × 100.'],
    sections: [
      {
        title: '1. Nature et mesure de l’investissement',
        paragraphs: ['Acheter des matières premières est une consommation intermédiaire ; acheter des actions en bourse est un placement financier ; acheter une machine ou construire un entrepôt est un investissement économique réel. La FBCF inclut aussi les dépenses en logiciels, recherche et brevets (investissement immatériel).'],
        table: {
          headers: ['Type selon l’objectif', 'But recherché', 'Exemple'],
          rows: [
            ['De remplacement (renouvellement)', 'Remplacer le matériel usé ou obsolète', 'Changer un camion après 10 ans'],
            ['De capacité (extension)', 'Augmenter les quantités produites', 'Construire une nouvelle ligne d’embouteillage'],
            ['De productivité (modernisation)', 'Produire plus efficacement, baisser les coûts', 'Automatiser une chaîne d’emballage']
          ]
        }
      },
      {
        title: '2. Investissement brut vs investissement net',
        paragraphs: ['L’investissement brut (FBCF) comprend l’usure du capital existant (amortissements). L’investissement net = Investissement brut - Amortissements : s’il est positif, le stock de capital productif du pays augmente réellement.'],
        callouts: [{
          type: 'tip',
          title: 'Taux d’investissement',
          body: 'Pour une entreprise : (FBCF / Valeur ajoutée) × 100. Pour un pays : (FBCF / PIB) × 100.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Classez ces opérations : achat de ciment par un entrepreneur en BTP, achat d’une grue de chantier, achat de logiciels de gestion.',
        solution: 'Ciment : consommation intermédiaire ; grue : FBCF matérielle ; logiciels : FBCF immatérielle.'
      },
      {
        title: 'Exercice',
        statement: 'Un pays a un PIB de 18 000 milliards FCFA et une FBCF de 5 400 milliards FCFA. Calculez son taux d’investissement.',
        solution: '(5 400 / 18 000) × 100 = 30 %.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle différence entre investissement de capacité et investissement de productivité ?',
        solution: 'Le premier augmente le volume de production ; le second améliore l’efficacité (productivité) et réduit les coûts unitaires.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’indicateur macroéconomique mesurant l’investissement d’un pays est :',
        options: ['Le SMIG', 'La FBCF', 'La masse monétaire', 'L’indice des prix'],
        correctIndex: 1,
        explanation: 'FBCF signifie Formation Brute de Capital Fixe.'
      },
      {
        title: 'Exercice',
        statement: 'Les dépenses de formation du personnel et de recherche-développement constituent :',
        options: ['Des investissements immatériels', 'Des consommations intermédiaires', 'De la thésaurisation', 'Des importations'],
        correctIndex: 0,
        explanation: 'Elles accroissent durablement la capacité productive sans être des biens physiques.'
      },
      {
        title: 'Exercice',
        statement: 'L’investissement net est égal à :',
        options: ['FBCF + PIB', 'FBCF - Amortissements (consommation de capital fixe)', 'Épargne + Impôts', 'Exportations - Importations'],
        correctIndex: 1,
        explanation: 'Il mesure l’accroissement net du stock de capital.'
      },
      {
        title: 'Exercice',
        statement: 'Le taux d’investissement d’une entreprise se rapporte à :',
        options: ['Sa valeur ajoutée (FBCF / VA)', 'Son nombre de congés', 'Ses impôts directs', 'Sa consommation d’eau'],
        correctIndex: 0,
        explanation: 'On mesure la part de la richesse créée réinvestie dans l’outil productif.'
      }
    ],
    lexicon: [
      { term: 'FBCF', definition: 'Formation Brute de Capital Fixe : valeur des biens durables acquis pour être utilisés plus d’un an dans la production.' },
      { term: 'Amortissement', definition: 'Constatation comptable et économique de la dépréciation (usure ou obsolescence) du capital fixe.' }
    ]
  },
  {
    id: '1ere-eco-18-determinants-investissement',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 18,
    title: 'Les déterminants de l’investissement',
    subtitle: 'Demande anticipée, rentabilité, effet de levier et taux d’intérêt',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Expliquer le rôle de la demande anticipée (accélérateur)',
      'Comparer rentabilité économique, taux d’intérêt réel et effet de levier',
      'Analyser le rôle du taux d’utilisation des capacités et des profits'
    ],
    memo: ['Une entreprise investit si elle anticipe des débouchés (demande) et si la rentabilité attendue dépasse le coût du financement (taux d’intérêt réel).'],
    sections: [
      {
        title: '1. Demande anticipée et capacités de production',
        paragraphs: ['Pour Keynes, la décision d’investir dépend d’abord de la demande effective anticipée (les carnets de commandes futurs) et de la confiance des entrepreneurs. Si les usines tournent déjà à 95 % de leur capacité face à une demande croissante, de nouveaux investissements de capacité deviennent indispensables.'],
        table: {
          headers: ['Déterminant', 'Sens de l’effet sur l’investissement'],
          rows: [
            ['Demande anticipée en hausse', 'Effet positif fort (principe d’accélération)'],
            ['Taux d’intérêt réel en hausse', 'Effet négatif (coût du crédit plus élevé, arbitrage vers les placements)'],
            ['Profits / autofinancement élevés', 'Effet positif (facilite le financement sans dette)'],
            ['Effet de levier positif (R_eco > i)', 'Incite à s’endetter pour investir']
          ]
        }
      },
      {
        title: '2. Rentabilité et effet de levier',
        paragraphs: ['On compare la rentabilité économique du projet (R_eco) au taux d’intérêt de l’emprunt (i). Tant que R_eco > i, l’endettement augmente la rentabilité des capitaux propres : c’est l’effet de levier. Si R_eco < i, l’effet de massue réduit les profits et peut mener à la faillite.'],
        callouts: [{
          type: 'warning',
          title: 'Effet de massue',
          body: 'S’endetter lorsque le taux d’intérêt dépasse la rentabilité du projet détruit la rentabilité financière de l’entreprise.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un projet hôtelier sur la Petite-Côte offre une rentabilité économique de 14 % par an, et la banque prête à 8 %. L’entreprise a-t-elle intérêt à emprunter ?',
        solution: 'Oui : R_eco (14 %) > i (8 %), l’effet de levier est positif.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi une baisse des taux d’intérêt ne suffit-elle pas toujours à relancer l’investissement en période de récession ?',
        solution: 'Parce que si les entreprises n’anticipent aucune demande pour leurs produits et ont des machines inutilisées, elles n’investiront pas malgré le crédit bon marché.'
      },
      {
        title: 'Exercice',
        statement: 'Comment la stabilité juridique et fiscale d’un pays influence-t-elle l’investissement ?',
        solution: 'Elle réduit l’incertitude et améliore les anticipations de rentabilité à long terme.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’effet de levier joue favorablement lorsque :',
        options: [
          'Le taux d’intérêt est supérieur à la rentabilité économique',
          'La rentabilité économique est supérieure au taux d’intérêt',
          'Les ventes sont nulles',
          'L’entreprise n’a aucun profit'
        ],
        correctIndex: 1,
        explanation: 'Emprunter à un coût inférieur au rendement du projet accroît le rendement des fonds propres.'
      },
      {
        title: 'Exercice',
        statement: 'Pour Keynes, le principal moteur de l’investissement reste :',
        options: ['La demande effective anticipée', 'La thésaurisation', 'La baisse des salaires uniquement', 'Les droits de douane'],
        correctIndex: 0,
        explanation: 'Sans perspectives de vente, aucun entrepreneur n’agrandit sa capacité productive.'
      },
      {
        title: 'Exercice',
        statement: 'Une hausse du taux d’intérêt réel tend généralement à :',
        options: ['Freiner l’investissement', 'Doubler les investissements de capacité', 'Annuler la FBCF', 'Créer de l’inflation'],
        correctIndex: 0,
        explanation: 'Le crédit devient plus coûteux et les placements sans risque plus attractifs.'
      },
      {
        title: 'Exercice',
        statement: 'Lorsque le taux d’utilisation des capacités de production est très faible (ex. 55 %), les firmes :',
        options: [
          'Construisent vite de nouvelles usines',
          'Reportent leurs investissements de capacité',
          'Embauchent massivement',
          'Manquent de machines'
        ],
        correctIndex: 1,
        explanation: 'Elles peuvent répondre à une reprise en utilisant d’abord leurs équipements disponibles.'
      }
    ],
    lexicon: [
      { term: 'Effet de levier', definition: 'Amplification de la rentabilité des capitaux propres grâce à l’endettement lorsque R_eco > taux d’intérêt.' },
      { term: 'Demande anticipée', definition: 'Prévision des ventes futures sur laquelle les entrepreneurs fondent leurs décisions.' }
    ]
  },
  {
    id: '1ere-eco-19-effets-investissement',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 19,
    title: 'Financement et effets de l’investissement',
    subtitle: 'Double effet sur la demande (multiplicateur) et sur l’offre',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Expliquer le double effet de l’investissement sur la demande et sur l’offre',
      'Calculer et appliquer le multiplicateur keynésien k = 1 / (1 - c)',
      'Comprendre les limites du multiplicateur (fuites : épargne, importations, impôts)'
    ],
    memo: ['L’investissement stimule à court terme la demande globale via le multiplicateur k = 1 / (1 - PmC), et accroît à moyen/long terme les capacités d’offre, la productivité et la compétitivité.'],
    sections: [
      {
        title: '1. Le multiplicateur d’investissement (court terme)',
        paragraphs: ['Une dépense d’investissement initiale ΔI génère des revenus (salaires, commandes aux fournisseurs) qui sont à leur tour partiellement consommés (selon PmC = c), créant une chaîne de revenus supplémentaires : ΔY = k × ΔI, avec k = 1 / (1 - c) = 1 / PmE.'],
        table: {
          headers: ['Valeur de PmC (c)', 'PmE (1 - c)', 'Multiplicateur k', 'Effet d’un investissement ΔI = 100'],
          rows: [
            ['0,5', '0,5', '2', 'ΔY = 200'],
            ['0,8', '0,2', '5', 'ΔY = 500'],
            ['0,75', '0,25', '4', 'ΔY = 400']
          ]
        }
      },
      {
        title: '2. Effets sur l’offre et limites du multiplicateur',
        paragraphs: ['À long terme, l’investissement augmente le stock de capital, diffuse le progrès technique et renforce la compétitivité-prix et hors-prix. Toutefois, en économie ouverte (comme au Sénégal), une partie des revenus supplémentaires sert à acheter des biens importés : les importations, l’épargne et les impôts réduisent la valeur réelle du multiplicateur.'],
        callouts: [{
          type: 'warning',
          title: 'Fuites du circuit',
          body: 'Plus la propension à importer est élevée, plus l’effet multiplicateur national est faible, car une part de la relance profite aux producteurs étrangers.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Dans une économie fermée où PmC = 0,8, l’État investit 50 milliards FCFA dans des routes. Calculez k et la hausse totale du PIB ΔY.',
        solution: 'k = 1 / (1 - 0,8) = 5. ΔY = 5 × 50 = 250 milliards FCFA.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi l’investissement est-il à la fois une composante de la demande et un moteur de l’offre ?',
        solution: 'Aujourd’hui il crée des commandes (demande) ; demain les équipements installés permettent de produire plus et mieux (offre).'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux « fuites » qui atténuent le multiplicateur keynésien.',
        solution: 'L’épargne et les importations (ainsi que les prélèvements fiscaux).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Si la propension marginale à épargner (PmE) est égale à 0,25, le multiplicateur d’investissement vaut :',
        options: ['0,25', '2', '4', '5'],
        correctIndex: 2,
        explanation: 'k = 1 / PmE = 1 / 0,25 = 4.'
      },
      {
        title: 'Exercice',
        statement: 'Plus la propension marginale à consommer est élevée, plus le multiplicateur est :',
        options: ['Faible', 'Grand', 'Négatif', 'Égal à zéro'],
        correctIndex: 1,
        explanation: 'Moins les agents épargnent, plus le revenu initial circule fortement.'
      },
      {
        title: 'Exercice',
        statement: 'Une forte hausse des importations suite à un plan de relance :',
        options: [
          'Augmente le multiplicateur national',
          'Réduit l’effet multiplicateur sur la production nationale',
          'Annule l’épargne',
          'Crée un monopole'
        ],
        correctIndex: 1,
        explanation: 'La dépense adressée à l’étranger ne génère pas de revenus locaux.'
      },
      {
        title: 'Exercice',
        statement: 'À long terme, l’investissement de productivité améliore principalement :',
        options: [
          'La compétitivité et la croissance potentielle',
          'La thésaurisation',
          'Les pénuries',
          'L’inflation galopante'
        ],
        correctIndex: 0,
        explanation: 'Il augmente la productivité du travail et la qualité des produits.'
      }
    ],
    lexicon: [
      { term: 'Multiplicateur d’investissement', definition: 'Rapport entre la variation du revenu national et la variation initiale de l’investissement.' },
      { term: 'Fuite', definition: 'Fraction du revenu qui sort du circuit de consommation nationale (épargne, impôt, importation).' }
    ]
  },
  {
    id: '1ere-eco-20-investissement-public-senegal',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 20,
    title: 'Investissement public et infrastructures au Sénégal',
    subtitle: 'Rôle de l’État, PPP, capital humain et défis d’endettement',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Comprendre pourquoi l’État investit dans les infrastructures économiques et sociales',
      'Analyser les effets d’entraînement et le risque d’effet d’éviction',
      'Identifier le rôle des Partenariats Public-Privé (PPP) au Sénégal'
    ],
    memo: ['Les investissements publics (routes, ports, TER, énergie, écoles, hôpitaux) créent des externalités positives indispensables au secteur privé, mais posent la question de la soutenabilité de la dette.'],
    sections: [
      {
        title: '1. Infrastructures, capital humain et attractivité',
        paragraphs: ['L’investissement public dote le pays d’infrastructures lourdes (autoroutes, port de Dakar/Ndayane, électrification rurale, réseaux hydrauliques) et renforce le capital humain (éducation, santé). Ces équipements réduisent les coûts logistiques des PME et attirent les investissements directs étrangers (IDE).'],
        table: {
          headers: ['Domaine', 'Exemples au Sénégal', 'Impact économique'],
          rows: [
            ['Transport & logistique', 'TER Dakar-Diamniadio, BRT, autoroutes, ports', 'Gain de temps, intégration territoriale'],
            ['Énergie', 'Centrales solaires, parc éolien de Taïba Ndiaye', 'Réduction du coût de l’électricité et décarbonation'],
            ['Capital humain', 'Universités, ISEP, centres de santé', 'Hausse de la productivité du travail']
          ]
        }
      },
      {
        title: '2. Financement, PPP et soutenabilité',
        paragraphs: ['Face aux contraintes budgétaires, l’État combine recettes fiscales, emprunts publics et Partenariats Public-Privé (PPP), où une entreprise privée finance et exploite une infrastructure pendant une durée définie. Il doit toutefois veiller à éviter l’effet d’éviction (si l’État absorbe trop d’épargne bancaire au détriment des PME) et maîtriser le ratio dette/PIB.'],
        callouts: [{
          type: 'note',
          title: 'Effet d’entraînement vs Effet d’éviction',
          body: 'L’investissement public entraîne le privé s’il fournit des infrastructures utiles ; il l’évince s’il fait monter les taux d’intérêt ou capte tout le crédit disponible.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Comment une centrale solaire publique ou en PPP améliore-t-elle la compétitivité des industries agroalimentaires ?',
        solution: 'En réduisant les coupures et le coût de l’électricité (coût intermédiaire majeur).'
      },
      {
        title: 'Exercice',
        statement: 'Expliquez ce qu’est un Partenariat Public-Privé (PPP).',
        solution: 'Un contrat par lequel l’État confie à un opérateur privé le financement, la construction et/ou l’exploitation d’un équipement public.'
      },
      {
        title: 'Exercice',
        statement: 'Quel risque financier guette un État qui finance tous ses grands projets uniquement par emprunt extérieur ?',
        solution: 'Le surendettement (charge élevée du service de la dette) et la dépendance aux devises.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Investir dans les ISEP et la formation professionnelle développe :',
        options: ['Le capital humain', 'La thésaurisation', 'Le monopole naturel', 'La consommation intermédiaire'],
        correctIndex: 0,
        explanation: 'Les compétences et qualifications des travailleurs constituent le capital humain.'
      },
      {
        title: 'Exercice',
        statement: 'On parle d’effet d’éviction lorsque :',
        options: [
          'Les dépenses publiques stimulent les PME',
          'L’emprunt public capte l’épargne disponible et freine l’investissement privé',
          'Les impôts baissent',
          'Les exportations augmentent'
        ],
        correctIndex: 1,
        explanation: 'L’État concurrence le secteur privé sur le marché des capitaux.'
      },
      {
        title: 'Exercice',
        statement: 'Un investissement direct étranger (IDE) correspond à :',
        options: [
          'Un achat de bien de consommation importé',
          'La création ou prise de contrôle durable d’une entreprise dans un autre pays',
          'Un prêt personnel entre amis',
          'Une taxe douanière'
        ],
        correctIndex: 1,
        explanation: 'L’IDE implique un engagement durable (au moins 10 % du capital) dans une unité productive étrangère.'
      },
      {
        title: 'Exercice',
        statement: 'L’avantage principal d’un PPP bien encadré pour l’État est :',
        options: [
          'De mobiliser capitaux et expertise privés pour livrer l’infrastructure',
          'De supprimer toute règle de transparence',
          'D’interdire les usagers',
          'De rendre l’eau toujours gratuite sans coût'
        ],
        correctIndex: 0,
        explanation: 'Le PPP étale la charge budgétaire et bénéficie du savoir-faire technique privé.'
      }
    ],
    lexicon: [
      { term: 'Capital humain', definition: 'Ensemble des connaissances, qualifications et état de santé d’un individu améliorant sa productivité.' },
      { term: 'Effet d’éviction', definition: 'Réduction de l’investissement privé causée par le poids de l’endettement public sur les financements.' }
    ]
  },
  {
    id: '1ere-eco-21-monnaie',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 21,
    title: 'La monnaie : fonctions, formes et masse monétaire',
    subtitle: 'Du troc à la monnaie scripturale et électronique',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer les trois fonctions de la monnaie (compte, échange, réserve)',
      'Retracer l’évolution des formes monétaires jusqu’au mobile money',
      'Définir les agrégats de la masse monétaire (M1, M2, M3)'
    ],
    memo: ['La monnaie remplit trois fonctions : unité de compte, intermédiaire des échanges et réserve de valeur. Aujourd’hui, elle circule surtout sous forme scripturale (comptes) et électronique.'],
    sections: [
      {
        title: '1. Limites du troc et fonctions de la monnaie',
        paragraphs: ['Le troc exige la « double coïncidence des besoins » et rend difficile la division des biens ou le calcul des prix relatifs. La monnaie résout ces coûts de transaction grâce à trois fonctions : intermédiaire des échanges (acceptée par tous), unité de compte (étalon de mesure des prix) et réserve de valeur (pouvoir d’achat conservé dans le temps, menacé toutefois par l’inflation).'],
        table: {
          headers: ['Forme de monnaie', 'Support', 'Exemples'],
          rows: [
            ['Monnaie marchandise', 'Bien à valeur intrinsèque', 'Coquillages (cauris), or, argent'],
            ['Monnaie divisionnaire', 'Pièces métalliques', 'Pièces de 100, 250, 500 FCFA'],
            ['Monnaie fiduciaire', 'Billets (reposant sur la confiance)', 'Billets BCEAO de 1 000 à 10 000 FCFA'],
            ['Monnaie scripturale', 'Écritures sur comptes à vue', 'Virement, chèque, carte bancaire'],
            ['Monnaie électronique', 'Support numérique / téléphone', 'Wave, Orange Money']
          ]
        }
      },
      {
        title: '2. La masse monétaire',
        paragraphs: ['La masse monétaire mesure la quantité totale de monnaie détenue par les agents non financiers à un moment donné. Elle est classée par liquidité décroissante : M1 (billets, pièces et dépôts à vue immédiatement disponibles), M2 (M1 + dépôts à court terme/livrets), M3 (M2 + placements liquides à terme).'],
        callouts: [{
          type: 'tip',
          title: 'Dématérialisation',
          body: 'La monnaie fiduciaire ne représente aujourd’hui qu’une part minoritaire des paiements en valeur face aux virements et au mobile money.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quelle fonction de la monnaie est directement fragilisée en cas d’hyperinflation ?',
        solution: 'La fonction de réserve de valeur (la monnaie perd rapidement son pouvoir d’achat).'
      },
      {
        title: 'Exercice',
        statement: 'Classez dans M1 ou hors M1 : un billet de 5 000 FCFA, le solde d’un compte courant bancaire, un dépôt bloqué sur 2 ans.',
        solution: 'Billet et compte courant = M1 ; dépôt bloqué sur 2 ans = hors M1 (M2/M3 selon l’échéance).'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi dit-on que la monnaie actuelle est « fiduciaire » (du latin fiducia) ?',
        solution: 'Parce que sa valeur repose sur la confiance collective dans la banque centrale émettrice et non sur la valeur du papier.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle n’est PAS une des trois fonctions économiques classiques de la monnaie ?',
        options: ['Unité de compte', 'Intermédiaire des échanges', 'Réserve de valeur', 'Facteur de production naturel'],
        correctIndex: 3,
        explanation: 'Les trois fonctions sont mesure des valeurs, moyen de paiement et réserve de valeur.'
      },
      {
        title: 'Exercice',
        statement: 'Un paiement par virement bancaire utilise :',
        options: ['La monnaie marchandise', 'La monnaie scripturale', 'Le troc', 'Des pièces métalliques'],
        correctIndex: 1,
        explanation: 'Il s’agit d’un simple jeu d’écritures entre comptes.'
      },
      {
        title: 'Exercice',
        statement: 'L’agrégat M1 regroupe :',
        options: [
          'Uniquement les actions en bourse',
          'La monnaie fiduciaire et les dépôts à vue',
          'Les immeubles',
          'Les dettes publiques à 30 ans'
        ],
        correctIndex: 1,
        explanation: 'M1 représente les liquidités immédiatement utilisables pour payer.'
      },
      {
        title: 'Exercice',
        statement: 'La principale limite du troc est :',
        options: ['L’existence de banques', 'La nécessité d’une double coïncidence des désirs', 'L’usage d’internet', 'L’excès de liquidité'],
        correctIndex: 1,
        explanation: 'Chaque échangiste doit vouloir exactement ce que l’autre propose au même moment.'
      }
    ],
    lexicon: [
      { term: 'Monnaie scripturale', definition: 'Monnaie inscrite au crédit des comptes à vue et circulant par virement, carte ou chèque.' },
      { term: 'Liquidité', definition: 'Facilité avec laquelle un actif peut être utilisé immédiatement comme moyen de paiement sans perte de valeur.' }
    ]
  },
  {
    id: '1ere-eco-22-creation-monetaire',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 22,
    title: 'La création monétaire et le rôle des banques',
    subtitle: '« Les crédits font les dépôts » et limites par la Banque centrale',
    duration: '45 min',
    difficulty: 'Difficile',
    objectives: [
      'Comprendre le mécanisme principal de création monétaire par le crédit bancaire',
      'Identifier les deux autres sources (entrée de devises, financement du Trésor)',
      'Expliquer comment la Banque centrale contrôle la création monétaire'
    ],
    memo: ['La monnaie est créée principalement par les banques commerciales lorsqu’elles accordent des crédits (« les crédits font les dépôts ») et détruite lors du remboursement du capital.'],
    sections: [
      {
        title: '1. Le mécanisme du crédit bancaire',
        paragraphs: ['Lorsqu’une banque commerciale accorde un prêt de 10 millions FCFA à une entreprise, elle ne puise pas nécessairement dans un coffre : elle crédite le compte de l’entreprise de 10 millions FCFA par une écriture comptable, augmentant ainsi la masse monétaire. Inversement, chaque remboursement de l’emprunteur détruit la monnaie créée.'],
        table: {
          headers: ['Source de création monétaire', 'Mécanisme'],
          rows: [
            ['Crédits à l’économie (source majeure)', 'Une banque crédite le compte d’un emprunteur'],
            ['Entrées de devises étrangères', 'Conversion d’euros ou de dollars en FCFA lors d’exportations ou de transferts'],
            ['Concours au Trésor public (encadré)', 'Achat de titres publics par le système bancaire']
          ]
        }
      },
      {
        title: '2. Les limites au pouvoir de création des banques',
        paragraphs: ['Une banque ne peut pas créer de la monnaie sans limite : elle doit faire face aux retraits en billets (fuites vers la monnaie centrale), régler les paiements vers les autres banques et respecter les règles de la Banque centrale : réserves obligatoires et taux directeur de refinancement.'],
        callouts: [{
          type: 'warning',
          title: 'Création vs Destruction',
          body: 'Le paiement des intérêts rémunère la banque (transfert de monnaie existante) ; seul le remboursement du principal détruit de la monnaie.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Une banque accorde un prêt de 5 millions FCFA à un artisan. Quel est l’impact immédiat sur M1 ?',
        solution: 'M1 augmente de 5 millions FCFA (création de monnaie scripturale).'
      },
      {
        title: 'Exercice',
        statement: 'Que se passe-t-il pour la masse monétaire lorsque cet artisan rembourse 1 million FCFA de capital ?',
        solution: '1 million FCFA de monnaie est détruit.'
      },
      {
        title: 'Exercice',
        statement: 'Si la Banque centrale relève son taux directeur et le taux des réserves obligatoires, quel est l’effet sur le crédit ?',
        solution: 'Le refinancement coûte plus cher aux banques, ce qui freine l’octroi de crédits et la création monétaire.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Que signifie l’adage « les crédits font les dépôts » ?',
        options: [
          'Les banques attendent d’avoir des billets pour prêter',
          'En accordant un crédit, la banque crée un nouveau dépôt scriptural',
          'Les clients refusent les prêts',
          'L’État supprime les banques'
        ],
        correctIndex: 1,
        explanation: 'Le crédit bancaire est le moteur principal de la création monétaire moderne.'
      },
      {
        title: 'Exercice',
        statement: 'La destruction monétaire intervient lors :',
        options: [
          'De l’octroi d’un crédit',
          'Du remboursement du capital d’un emprunt',
          'D’un retrait au distributeur',
          'D’une hausse des salaires'
        ],
        correctIndex: 1,
        explanation: 'Rembourser le principal efface la créance et annule la monnaie scripturale correspondante.'
      },
      {
        title: 'Exercice',
        statement: 'Le taux directeur est fixé par :',
        options: ['Les clients', 'La Banque centrale', 'Les commerçants', 'Les assurances'],
        correctIndex: 1,
        explanation: 'C’est le taux auquel la Banque centrale prête de la monnaie centrale aux banques commerciales.'
      },
      {
        title: 'Exercice',
        statement: 'Les réserves obligatoires imposent aux banques commerciales :',
        options: [
          'De bloquer une fraction de leurs dépôts auprès de la Banque centrale',
          'De prêter à taux zéro',
          'De fermer le vendredi',
          'D’acheter de l’or'
        ],
        correctIndex: 0,
        explanation: 'Elles limitent mécaniquement la capacité de prêt des banques.'
      }
    ],
    lexicon: [
      { term: 'Monnaie centrale', definition: 'Monnaie émise exclusivement par la Banque centrale (billets et avoirs des banques à la BC).' },
      { term: 'Taux directeur', definition: 'Taux d’intérêt de référence fixé par la Banque centrale pour piloter le coût du crédit.' }
    ]
  },
  {
    id: '1ere-eco-23-credit-financement',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 23,
    title: 'Le crédit et le financement de l’activité',
    subtitle: 'Types de crédits, coût du crédit, microfinance et risques',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Classer les crédits selon leur durée et leur bénéficiaire (trésorerie, équipement, consommation)',
      'Comprendre le rôle de la microfinance (SFD) dans l’inclusion financière',
      'Évaluer le risque de surendettement et l’importance des garanties'
    ],
    memo: ['Le crédit anticipe une richesse future : il finance la trésorerie et les équipements des entreprises comme les projets des ménages. Au Sénégal, les Systèmes Financiers Décentralisés (microfinance) complètent les banques.'],
    sections: [
      {
        title: '1. Typologie des crédits et coût de l’emprunt',
        paragraphs: ['On distingue les crédits à court terme (trésorerie, crédit de campagne agricole, consommation), à moyen terme (2 à 7 ans : matériel, véhicules) et à long terme (> 7 ans : immobilier, usines). Le coût total pour l’emprunteur comprend les intérêts, les frais de dossier et l’assurance (TEG / TAEG).'],
        table: {
          headers: ['Catégorie', 'Durée indicative', 'Usage type'],
          rows: [
            ['Crédit de trésorerie / campagne', 'Court terme (< 2 ans)', 'Payer fournisseurs ou semences avant la récolte'],
            ['Crédit d’équipement', 'Moyen terme (2-7 ans)', 'Machines, utilitaires, informatisation'],
            ['Crédit immobilier / infrastructure', 'Long terme (> 7 ans)', 'Logement, bâtiment industriel'],
            ['Microcrédit (SFD)', 'Court / moyen terme', 'Petits commerces, artisans, groupements de femmes']
          ]
        }
      },
      {
        title: '2. Microfinance et maîtrise des risques',
        paragraphs: ['Les institutions de microfinance (PAMECAS, CMS, ACEP...) facilitent l’accès au crédit des populations exclues des banques classiques grâce à la proximité et parfois aux garanties solidaires. Toutefois, un recours excessif au crédit sans capacité de remboursement entraîne le surendettement et fragilise les prêteurs (créances douteuses).'],
        callouts: [{
          type: 'tip',
          title: 'Rôle des garanties',
          body: 'Pour réduire l’asymétrie d’information, les banques demandent des sûretés (hypothèque, nantissement, caution) ou l’appui de fonds de garantie publics (ex. FONGIP).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un commerçant obtient un découvert de 3 mois pour acheter son stock avant la Korité. De quel type de crédit s’agit-il ?',
        solution: 'Un crédit de trésorerie à court terme.'
      },
      {
        title: 'Exercice',
        statement: 'Quel rôle joue un fonds de garantie comme le FONGIP auprès des PME sénégalaises ?',
        solution: 'Il partage le risque avec la banque en garantissant une partie du prêt, facilitant l’accès au crédit des PME sans grandes hypothèques.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle différence entre intérêt nominal et coût total du crédit ?',
        solution: 'Le coût total inclut non seulement les intérêts mais aussi les commissions, frais de dossier et primes d’assurance.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Un crédit destiné à financer l’achat d’une presse industrielle remboursable sur 5 ans est un :',
        options: ['Crédit de trésorerie', 'Crédit d’équipement à moyen terme', 'Crédit de consommation', 'Découvert journalier'],
        correctIndex: 1,
        explanation: 'Il finance un bien de capital durable sur 2 à 7 ans.'
      },
      {
        title: 'Exercice',
        statement: 'Au Sénégal, les institutions de microfinance sont officiellement appelées :',
        options: ['SFD (Systèmes Financiers Décentralisés)', 'Bourses régionales', 'Trésors publics', 'Cartels bancaires'],
        correctIndex: 0,
        explanation: 'Les SFD jouent un rôle majeur d’inclusion financière.'
      },
      {
        title: 'Exercice',
        statement: 'Le surendettement d’un ménage survient lorsque :',
        options: [
          'Ses revenus dépassent ses dépenses',
          'Il ne parvient plus durablement à faire face à l’ensemble de ses échéances de dettes',
          'Il épargne sur un livret',
          'Il paie comptant'
        ],
        correctIndex: 1,
        explanation: 'Les remboursements dépassent la capacité financière du ménage.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi les taux d’intérêt de la microfinance sont-ils souvent plus élevés que ceux des grandes banques ?',
        options: [
          'Coûts de gestion élevés sur de très petits montants et risque accru',
          'Interdiction de recevoir des dépôts',
          'Absence de monnaie',
          'Exigence de la BCEAO d’enrichir les clients'
        ],
        correctIndex: 0,
        explanation: 'Suivre mille petits prêts coûte proportionnellement plus cher qu’un seul grand prêt.'
      }
    ],
    lexicon: [
      { term: 'SFD (Microfinance)', definition: 'Système Financier Décentralisé offrant épargne et crédit de proximité aux petits porteurs de projets.' },
      { term: 'Créance douteuse', definition: 'Prêt dont le remboursement par l’emprunteur est incertain ou en retard.' }
    ]
  },
  {
    id: '1ere-eco-24-bceao-uemoa',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 24,
    title: 'La BCEAO, le franc CFA et l’UEMOA',
    subtitle: 'Union monétaire, stabilité des prix et parité fixe',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Connaître les missions de la BCEAO et les huit pays membres de l’UEMOA',
      'Expliquer les principes du franc CFA (parité fixe avec l’euro, convertibilité)',
      'Analyser les avantages et limites de l’union monétaire'
    ],
    memo: ['La BCEAO est la banque centrale commune aux 8 États de l’UEMOA (Bénin, Burkina Faso, Côte d’Ivoire, Guinée-Bissau, Mali, Niger, Sénégal, Togo). Sa mission prioritaire est la stabilité des prix.'],
    sections: [
      {
        title: '1. La BCEAO et l’UEMOA',
        paragraphs: ['L’Union Économique et Monétaire Ouest-Africaine (UEMOA) regroupe huit pays partageant le franc CFA (Franc de la Communauté Financière Africaine). La Banque Centrale des États de l’Afrique de l’Ouest (BCEAO), dont le siège est à Dakar, émet la monnaie, gère les réserves de change communes, supervise les banques (via la Commission bancaire) et conduit la politique monétaire.'],
        table: {
          headers: ['Avantages du franc CFA / UEMOA', 'Débats et limites'],
          rows: [
            ['Faible inflation comparée à la moyenne africaine', 'Politique monétaire parfois jugée prudente face au besoin de croissance'],
            ['Stabilité de change (1 EUR = 655,957 FCFA), absence de risque de change entre les 8 pays', 'Perte d’autonomie monétaire nationale et compétitivité-prix contrainte si l’euro s’apprécie'],
            ['Crédibilité pour attirer les investisseurs', 'Projets de réforme vers la future monnaie régionale (Eco)']
          ]
        }
      },
      {
        title: '2. Objectifs et instruments de la BCEAO',
        paragraphs: ['La BCEAO maintient la stabilité interne (maîtrise de l’inflation) et la stabilité externe (couverture suffisante de l’émission monétaire par des réserves en devises). Elle ajuste ses taux directeurs et les coefficients de réserves obligatoires pour réguler la liquidité bancaire.'],
        callouts: [{
          type: 'note',
          title: 'Parité fixe',
          body: 'La parité fixe 1 euro = 655,957 FCFA facilite les échanges avec la zone euro mais empêche un État membre de dévaluer seul sa monnaie.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Citez les huit pays membres de l’UEMOA.',
        solution: 'Bénin, Burkina Faso, Côte d’Ivoire, Guinée-Bissau, Mali, Niger, Sénégal, Togo.'
      },
      {
        title: 'Exercice',
        statement: 'Un exportateur sénégalais vend des mangues en Côte d’Ivoire. Quel avantage tire-t-il de l’appartenance à l’UEMOA ?',
        solution: 'Aucun coût de conversion ni risque de change puisque les deux pays utilisent la même monnaie (le franc CFA).'
      },
      {
        title: 'Exercice',
        statement: 'Comment la BCEAO réagit-elle si une forte inflation menace la zone UEMOA ?',
        solution: 'Elle resserre sa politique monétaire en relevant ses taux directeurs pour freiner le crédit et la demande.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Où se situe le siège de la BCEAO ?',
        options: ['Abidjan', 'Dakar', 'Lomé', 'Ouagadougou'],
        correctIndex: 1,
        explanation: 'Le siège de la BCEAO est installé à Dakar (Sénégal).'
      },
      {
        title: 'Exercice',
        statement: 'La mission prioritaire de la BCEAO est :',
        options: [
          'De fixer les prix du riz dans chaque marché',
          'D’assurer la stabilité des prix et de la monnaie',
          'De collecter la TVA nationale',
          'De gérer les douanes portuaires'
        ],
        correctIndex: 1,
        explanation: 'Comme la plupart des banques centrales modernes, la stabilité des prix est son mandat premier.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle est la parité fixe entre l’euro et le franc CFA ?',
        options: ['1 EUR = 100 FCFA', '1 EUR = 500 FCFA', '1 EUR = 655,957 FCFA', '1 EUR = 1 000 FCFA'],
        correctIndex: 2,
        explanation: 'Cette parité fixe est en vigueur depuis le passage à l’euro en 1999.'
      },
      {
        title: 'Exercice',
        statement: 'Combien d’États composent l’UEMOA ?',
        options: ['6', '8', '12', '15'],
        correctIndex: 1,
        explanation: 'L’UEMOA rassemble 8 États membres d’Afrique de l’Ouest.'
      }
    ],
    lexicon: [
      { term: 'Union monétaire', definition: 'Espace regroupant plusieurs pays partageant une monnaie unique et une banque centrale commune.' },
      { term: 'Parité fixe', definition: 'Régime de change où la valeur d’une monnaie est rattachée à un taux constant à une autre devise.' }
    ]
  },
  {
    id: '1ere-eco-25-methodo-question-analyse',
    classId: 'premiere',
    subjectId: 'economie',
    chapterNumber: 25,
    title: 'Méthodologie 3 : La question d’analyse économique',
    subtitle: 'Construire une argumentation structurée en économie',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Analyser le sujet et définir les termes économiques clés',
      'Organiser une réponse structurée (introduction, développement en 2 parties, conclusion)',
      'Articuler connaissances théoriques et exemples tirés des documents'
    ],
    memo: ['Une question d’analyse économique n’est pas une récitation : il faut définir les concepts, exposer les mécanismes de cause à effet, nuancer la réponse et s’appuyer sur les documents.'],
    sections: [
      {
        title: '1. Décrypter la consigne et bâtir un plan',
        paragraphs: ['Repérez le verbe d’action du sujet (« montrez que », « expliquez », « dans quelle mesure »). Un sujet « montrez que » appelle un plan thématique en 2 paragraphes ; un sujet « discutez / dans quelle mesure » appelle un plan nuancé (oui, mais / limites).'],
        table: {
          headers: ['Partie du devoir', 'Contenu attendu'],
          rows: [
            ['Introduction (4-6 lignes)', 'Accroche factuelle, définition des termes clés, reformulation de la problématique, annonce du plan'],
            ['Développement (2 parties)', 'Chaque partie = 1 idée directrice + mécanismes économiques + illustration chiffrée / exemple'],
            ['Conclusion (3-4 lignes)', 'Réponse synthétique directe à la question posée + ouverture éventuelle']
          ]
        }
      },
      {
        title: '2. La méthode AEI pour chaque paragraphe',
        paragraphs: ['Structurez chaque paragraphe selon la règle AEI : Affirmer l’idée principale (argument), Expliquer le mécanisme économique (avec les concepts précis du cours), Illustrer par un chiffre du dossier ou un exemple concret (Sénégal / UEMOA).'],
        callouts: [{
          type: 'tip',
          title: 'Connecteurs logiques',
          body: 'Reliez vos idées par des connecteurs clairs : « En effet », « Par conséquent », « Toutefois », « À l’inverse », « Ainsi ».'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Sujet : « Dans quelle mesure la baisse des taux d’intérêt suffit-elle à relancer l’investissement ? » Proposez une problématique et un plan en 2 parties.',
        solution: 'Problématique : Comment la baisse du coût du crédit stimule-t-elle l’investissement, et pourquoi d’autres facteurs peuvent-ils en limiter l’effet ? I. Une incitation financière favorable à l’investissement (coût du crédit, effet de levier). II. Une efficacité conditionnée par les anticipations de demande et le climat économique.'
      },
      {
        title: 'Exercice',
        statement: 'Identifiez l’intrus dans une introduction économique : définition des concepts, annonce du plan, réponse détaillée avec tous les calculs, problématique.',
        solution: 'La réponse détaillée avec tous les calculs (sa place est dans le développement).'
      },
      {
        title: 'Exercice',
        statement: 'Rédigez un paragraphe AEI montrant qu’une hausse de l’épargne placée en banque favorise l’investissement.',
        solution: 'A : L’épargne financière alimente le financement de l’économie. E : En déposant leur épargne en banque, les ménages procurent des ressources permettant aux banques d’accorder des crédits d’équipement aux entreprises (finance indirecte). I : Par exemple, les dépôts à terme dans l’UEMOA contribuent au financement des PME industrielles.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Une question commençant par « Dans quelle mesure... » exige :',
        options: [
          'Une réponse uniquement positive sans nuance',
          'Un plan nuancé montrant d’abord la validité de la thèse puis ses limites',
          'Une liste de définitions sans phrases',
          'Uniquement un graphique'
        ],
        correctIndex: 1,
        explanation: '« Dans quelle mesure » invite à peser l’importance et les limites d’un phénomène.'
      },
      {
        title: 'Exercice',
        statement: 'Dans la méthode AEI, le « E » signifie :',
        options: ['Écrire vite', 'Expliquer le mécanisme économique', 'Éviter les exemples', 'Effacer la conclusion'],
        correctIndex: 1,
        explanation: 'Un argument doit toujours être expliqué par des liens logiques de cause à effet.'
      },
      {
        title: 'Exercice',
        statement: 'Où doit-on définir les termes clés du sujet ?',
        options: [
          'Uniquement dans la dernière phrase de la conclusion',
          'Dès l’introduction',
          'Jamais',
          'En note de bas de page seulement'
        ],
        correctIndex: 1,
        explanation: 'Définir les concepts en introduction fixe le cadre exact du raisonnement.'
      },
      {
        title: 'Exercice',
        statement: 'Quel défaut faut-il absolument éviter lorsqu’on utilise un dossier documentaire ?',
        options: [
          'Citer les unités des chiffres',
          'Juxtaposer des résumés de documents sans répondre à la question',
          'Mobiliser les notions du cours',
          'Sauter une ligne entre les parties'
        ],
        correctIndex: 1,
        explanation: 'Les documents sont des outils au service de votre démonstration, pas un catalogue à résumer.'
      }
    ],
    lexicon: [
      { term: 'Problématique', definition: 'Question directrice reformulant l’enjeu économique du sujet.' },
      { term: 'Méthode AEI', definition: 'Structure de paragraphe argumenté : Affirmer, Expliquer, Illustrer.' }
    ]
  }
];
