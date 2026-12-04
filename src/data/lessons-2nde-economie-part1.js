export const LESSONS_2NDE_ECONOMIE_PART1 = [
  {
    id: '2nde-eco-01-biens-besoins',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Les notions de biens et de besoins économiques',
    subtitle: 'Acte économique, objet de la science économique, rareté et classification des biens et des besoins.',
    duration: '3 h',
    difficulty: 'Facile',
    objectives: [
      'Distinguer un acte économique d’un acte non économique et définir l’objet de la science économique',
      'Classer les besoins (primaires, secondaires, individuels, collectifs) selon leurs caractéristiques',
      'Classer les biens (libres vs économiques, durables vs non durables, de consommation vs de production)'
    ],
    memo: [
      'Rareté = besoins illimités face à des ressources limitées -> nécessité de faire des choix.',
      'Bien libre (air, soleil : abondant, gratuit) vs Bien économique (rare, utile, produit par le travail, a un prix).',
      'Besoins : primaires (vitaux : se nourrir), secondaires (culture, loisirs) ; individuels vs collectifs.'
    ],
    sections: [
      {
        title: '1. Rareté, acte économique et objet de l’économie',
        body: [
          'L’économie naît d’un paradoxe fondamental : les besoins humains sont pratiquement illimités et se renouvellent sans cesse, alors que les ressources disponibles (temps, revenus, matières premières) sont limitées. Cette rareté oblige les individus et les sociétés à choisir comment produire, répartir et consommer.',
          'Un acte est dit économique lorsqu’il mobilise des ressources rares pour satisfaire un besoin (acheter du riz au marché, fabriquer un meuble, dispenser un cours rémunéré), par opposition à un acte non économique (respirer à l’air libre, discuter gratuitement entre amis).'
        ],
        table: {
          headers: ['Critère de classement', 'Catégories', 'Exemples'],
          rows: [
            ['Disponibilité', 'Bien libre / Bien économique', 'Air ambiant / Pain, téléphone, cours d’eau traité'],
            ['Usage final', 'Bien de consommation / Bien de production', 'Mangue achetée / Machine à coudre du tailleur'],
            ['Durée d’utilisation', 'Durable / Semi-durable / Non durable', 'Réfrigérateur / Vêtement / Carburant, aliment'],
            ['Nature matérielle', 'Bien matériel / Service (immatériel)', 'Cahier / Consultation médicale, transport en bus']
          ]
        }
      },
      {
        title: '2. Classification des besoins',
        body: [
          'Un besoin est une sensation de manque accompagnée du désir de la faire disparaître. On distingue les besoins primaires ou physiologiques (se nourrir, boire, se loger, se soigner) des besoins secondaires ou sociaux (éducation, loisirs, téléphone, voyage).',
          'Certains besoins sont individuels, d’autres collectifs (sécurité publique, routes, éclairage public, hôpitaux), pris en charge par l’État ou les collectivités.'
        ]
      },
      {
        title: '3. Classification des biens économiques',
        body: [
          'Un bien économique doit réunir trois qualités : être utile, être rare et nécessiter un effort de production. Deux biens peuvent être complémentaires (voiture et carburant, téléphone et crédit d’appel) ou substituables (thé et café, bus et train).'
        ],
        callout: {
          type: 'info',
          title: 'Un même objet peut changer de statut',
          text: 'Une voiture achetée par une famille pour ses déplacements est un bien de consommation durable ; achetée par un chauffeur de taxi pour travailler, c’est un bien de production (capital fixe) !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-01-1',
        title: 'Exercice 1 : Bien libre ou bien économique ?',
        prompt: 'Classez : l’eau de pluie en plein champ, une bouteille d’eau minérale, l’air respiré, une bouteille d’oxygène médical.',
        solution: 'Biens libres : l’eau de pluie en plein champ, l’air ambiant. Biens économiques : la bouteille d’eau minérale, la bouteille d’oxygène médical (traités, conditionnés, rares et marchands).'
      },
      {
        id: 'ex-2nde-eco-01-2',
        title: 'Exercice 2 : Complémentaires ou substituables ?',
        prompt: 'Qualifiez ces paires : 1) Riz et mil pour le dîner — 2) Imprimante et cartouche d’encre.',
        solution: '1) Biens substituables (l’un peut remplacer l’autre). 2) Biens complémentaires (s’utilisent ensemble).'
      },
      {
        id: 'ex-2nde-eco-01-3',
        title: 'Exercice 3 : Besoins primaires et collectifs',
        prompt: 'Citez deux besoins primaires et deux besoins collectifs dans une ville sénégalaise.',
        solution: 'Primaires : alimentation et logement. Collectifs : assainissement/évacuation des eaux pluviales et sécurité publique.'
      }
    ],
    quiz: [
      {
        question: 'Quel problème fondamental justifie l’existence de la science économique ?',
        options: ['L’abondance gratuite de tous les biens', 'La rareté des ressources face à des besoins illimités', 'L’absence de monnaie', 'La disparition des échanges'],
        correctIndex: 1,
        explanation: 'La rareté impose des choix d’allocation des ressources.'
      },
      {
        question: 'Quelles sont les caractéristiques d’un bien économique ?',
        options: ['Gratuit et illimité', 'Utile, rare et issu d’un effort de production', 'Uniquement matériel', 'Toujours consommé en une seule fois'],
        correctIndex: 1,
        explanation: 'Un bien économique répond à un besoin, existe en quantité limitée et a un coût de production.'
      },
      {
        question: 'Un four acheté par un boulanger est :',
        options: ['Un bien libre', 'Un bien de production (équipement)', 'Un bien non durable', 'Un service immatériel'],
        correctIndex: 1,
        explanation: 'Il sert à produire d’autres biens (du pain) sur plusieurs années.'
      },
      {
        question: 'Comment qualifie-t-on le stylo et le cahier utilisés ensemble ?',
        options: ['Biens libres', 'Biens complémentaires', 'Biens substituables', 'Besoins collectifs'],
        correctIndex: 1,
        explanation: 'Deux biens sont complémentaires lorsqu’ils s’associent pour satisfaire un besoin.'
      }
    ],
    lexicon: [
      { term: 'Rareté', definition: 'Caractère limité des ressources disponibles par rapport aux besoins humains.' },
      { term: 'Bien libre', definition: 'Bien offert gratuitement par la nature en quantité abondante.' },
      { term: 'Bien de production', definition: 'Bien utilisé par une entreprise pour fabriquer d’autres biens ou services.' },
      { term: 'Substituabilité', definition: 'Possibilité de remplacer un bien par un autre pour satisfaire le même besoin.' }
    ]
  },
  {
    id: '2nde-eco-02-courants-pensee',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Les principaux courants de pensée économique',
    subtitle: 'Classiques (science des richesses), Marxistes (rapports sociaux) et Néoclassiques (calcul rationnel et rareté).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier l’objet de l’économie selon les Classiques, les Marxistes et les Néoclassiques',
      'Citer les auteurs fondateurs de chaque courant (Smith, Ricardo, Marx, Walras, Marshall)',
      'Comparer leurs visions de la valeur, du marché et du rôle de l’État'
    ],
    memo: [
      'Classiques (A. Smith, D. Ricardo, J.-B. Say) : science des richesses, valeur-travail, libre marché (« main invisible »).',
      'Marxistes (K. Marx) : étude des rapports sociaux de production, lutte des classes, plus-value.',
      'Néoclassiques (Walras, Menger, Jevons) : science des choix rationnels sous contrainte de rareté, valeur-utilité marginale.'
    ],
    sections: [
      {
        title: '1. L’école classique : la science des richesses (XVIIIe-XIXe s.)',
        body: [
          'Fondée par Adam Smith (La Richesse des nations, 1776), David Ricardo et Jean-Baptiste Say, l’école classique définit l’économie comme la science de la production, de la répartition et de la consommation des richesses.',
          'Pour Smith, la division du travail accroît la productivité et le marché s’autorégule comme guidé par une « main invisible » : l’État doit donc limiter son rôle aux fonctions régaliennes (« laisser-faire, laisser-passer »).'
        ],
        table: {
          headers: ['Courant', 'Auteurs clés', 'Objet & Théorie de la valeur'],
          rows: [
            ['Classique', 'A. Smith, D. Ricardo, J.-B. Say', 'Richesses matérielles ; valeur fondée sur le travail'],
            ['Marxiste', 'Karl Marx, F. Engels', 'Rapports sociaux de production ; exploitation et plus-value'],
            ['Néoclassique', 'L. Walras, C. Menger, W. Jevons', 'Choix rationnels face à la rareté ; utilité marginale']
          ]
        }
      },
      {
        title: '2. L’analyse marxiste : l’anatomie du corps social',
        body: [
          'Dans Le Capital (1867), Karl Marx critique le capitalisme en montrant que l’économie étudie avant tout les rapports sociaux entre classes (bourgeoisie propriétaire du capital et prolétariat vendant sa force de travail). Selon Marx, la valeur vient du travail, et le profit capitaliste provient de la plus-value prélevée sur le travail non payé à l’ouvrier.'
        ]
      },
      {
        title: '3. L’école néoclassique : choix, utilité et équilibre',
        body: [
          'À partir des années 1870 (révolution marginaliste : Walras, Jevons, Menger), les néoclassiques recentrent l’économie sur le comportement individuel de l’homo oeconomicus rationnel qui maximise sa satisfaction (utilité marginale) sous contrainte de budget. Les prix se forment par la rencontre de l’offre et de la demande en concurrence pure et parfaite.'
        ],
        callout: {
          type: 'info',
          title: 'Prolongement au XXe siècle',
          text: 'Face à la crise de 1929, John Maynard Keynes montrera ensuite que le marché ne garantit pas toujours le plein-emploi et justifiera l’intervention active de l’État.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-02-1',
        title: 'Exercice 1 : Associer auteur et courant',
        prompt: 'Associez chaque penseur à son courant : Adam Smith, Karl Marx, Léon Walras.',
        solution: 'Adam Smith -> Classique ; Karl Marx -> Marxiste ; Léon Walras -> Néoclassique.'
      },
      {
        id: 'ex-2nde-eco-02-2',
        title: 'Exercice 2 : Valeur-travail vs Valeur-utilité',
        prompt: 'Quelle différence sépare la théorie de la valeur des Classiques/Marxistes de celle des Néoclassiques ?',
        solution: 'Les Classiques et Marx fondent la valeur d’un bien sur la quantité de travail nécessaire pour le produire (approche objective), tandis que les Néoclassiques la fondent sur l’utilité marginale ressentie par le consommateur et la rareté (approche subjective).'
      },
      {
        id: 'ex-2nde-eco-02-3',
        title: 'Exercice 3 : La « main invisible »',
        prompt: 'Que désigne l’expression « main invisible » chez Adam Smith ?',
        solution: 'L’idée que, sur un marché concurrentiel, la poursuite par chacun de son intérêt personnel aboutit spontanément à l’intérêt général et à l’équilibre économique.'
      }
    ],
    quiz: [
      {
        question: 'Qui est l’auteur de « Recherches sur la nature et les causes de la richesse des nations » (1776) ?',
        options: ['Karl Marx', 'Adam Smith', 'Léon Walras', 'John Maynard Keynes'],
        correctIndex: 1,
        explanation: 'Adam Smith publie cet ouvrage fondateur de l’école classique en 1776.'
      },
      {
        question: 'Selon Karl Marx, d’où provient le profit du capitaliste ?',
        options: ['De l’utilité marginale', 'De la plus-value issue du travail ouvrier', 'De la main invisible', 'Des impôts de l’État'],
        correctIndex: 1,
        explanation: 'La plus-value est la différence entre la valeur créée par le travailleur et son salaire.'
      },
      {
        question: 'Comment les Néoclassiques expliquent-ils la valeur d’un bien ?',
        options: ['Par son utilité marginale et sa rareté', 'Uniquement par son poids en or', 'Par décret de l’État', 'Par le nombre d’heures de travail seul'],
        correctIndex: 0,
        explanation: 'L’école marginaliste/néoclassique relie la valeur à l’utilité de la dernière unité consommée.'
      },
      {
        question: 'Quel courant prône l’État gendarme (« laisser-faire ») et la confiance dans le marché ?',
        options: ['Le marxisme', 'Le courant classique libéral', 'Le socialisme planifié', 'Le mercantilisme'],
        correctIndex: 1,
        explanation: 'Les classiques limitent l’État à la sécurité, la justice et les infrastructures de base.'
      }
    ],
    lexicon: [
      { term: 'Main invisible', definition: 'Mécanisme d’autorégulation du marché selon Adam Smith.' },
      { term: 'Plus-value', definition: 'Chez Marx, part de valeur produite par le salarié et non rémunérée par le salaire.' },
      { term: 'Utilité marginale', definition: 'Satisfaction supplémentaire procurée par la consommation d’une unité additionnelle d’un bien.' },
      { term: 'Homo oeconomicus', definition: 'Modèle d’individu parfaitement rationnel cherchant à maximiser son utilité ou son profit.' }
    ]
  },
  {
    id: '2nde-eco-03-relations-autres-sciences',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Les relations de la science économique avec les autres sciences et techniques',
    subtitle: 'Économie et mathématiques, statistique, histoire, géographie, sociologie, droit et informatique.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Montrer que l’économie est une science sociale au carrefour d’autres disciplines',
      'Expliquer les apports des mathématiques, de la statistique et de l’informatique à l’analyse économique',
      'Illustrer les liens avec l’histoire, la géographie, la sociologie et le droit'
    ],
    memo: [
      'L’économie est une science humaine et sociale : elle étudie les comportements humains dans la société.',
      'Outils quantitatifs : mathématiques (modèles, fonctions), statistique (indices, enquêtes), informatique (données).',
      'Sciences humaines voisines : histoire (évolution), géographie (territoires/ressources), sociologie (comportements), droit (règles).'
    ],
    sections: [
      {
        title: '1. L’économie, une science sociale ouverte',
        body: [
          'L’économie n’est pas une discipline isolée : comme elle analyse des décisions prises par des êtres humains vivant en société, elle dialogue constamment avec les autres sciences humaines et sociales ainsi qu’avec les sciences formelles et techniques.'
        ],
        table: {
          headers: ['Discipline voisine', 'Ce qu’elle apporte à l’économie'],
          rows: [
            ['Mathématiques & Statistique', 'Calcul d’indices, PIB, moyennes, modélisation, économétrie'],
            ['Histoire', 'Compréhension des crises passées et de l’évolution des systèmes'],
            ['Géographie', 'Localisation des ressources, démographie, flux commerciaux'],
            ['Sociologie & Psychologie', 'Habitudes de consommation, mobilité sociale, confiance'],
            ['Droit', 'Cadre légal des contrats, propriété, fiscalité, droit du travail'],
            ['Informatique / Gestion', 'Traitement des grandes bases de données et prévisions']
          ]
        }
      },
      {
        title: '2. L’apport des outils quantitatifs et du droit',
        body: [
          'Les mathématiques et la statistique fournissent à l’économiste le langage rigoureux permettant de mesurer le chômage, l’inflation ou la productivité (ANSD au Sénégal). Le droit fixe les règles du jeu (code du travail, droit des affaires OHADA, fiscalité) sans lesquelles aucun marché stable ne peut fonctionner.'
        ]
      },
      {
        title: '3. Histoire, géographie et sociologie',
        body: [
          'La géographie éclaire l’inégale répartition des ressources et des échanges mondiaux ; l’histoire évite de répéter les erreurs des crises passées ; la sociologie explique pourquoi les ménages ne consomment pas uniquement selon les prix, mais aussi selon leur culture, leur milieu et leurs valeurs.'
        ],
        callout: {
          type: 'tip',
          title: 'Rôle de la statistique en Seconde L2',
          text: 'Dès la Seconde L2, vous utiliserez directement les mathématiques et la statistique pour calculer des taux de croissance, le PIB ou la productivité du travail.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-03-1',
        title: 'Exercice 1 : Identifier les apports',
        prompt: 'Expliquez en une phrase ce que le droit et la statistique apportent chacun à l’économie.',
        solution: 'Le droit encadre les échanges par des lois (contrats, propriété, fiscalité) ; la statistique mesure les phénomènes économiques réels (inflation, chômage, croissance).'
      },
      {
        id: 'ex-2nde-eco-03-2',
        title: 'Exercice 2 : Sociologie et consommation',
        prompt: 'Donnez un exemple montrant que la consommation au Sénégal dépend aussi de facteurs sociologiques et culturels.',
        solution: 'Lors des fêtes religieuses (Tabaski, Korité, Magal), les dépenses en moutons, tissus et repas augmentent fortement sous l’effet des normes sociales et culturelles, au-delà du seul calcul de prix.'
      },
      {
        id: 'ex-2nde-eco-03-3',
        title: 'Exercice 3 : Géographie économique',
        prompt: 'Pourquoi un économiste s’intéresse-t-il à la géographie des transports ?',
        solution: 'Parce que la qualité des ports, routes et corridors ferroviaires conditionne directement les coûts de production et d’exportation des marchandises.'
      }
    ],
    quiz: [
      {
        question: 'À quelle grande famille de sciences appartient l’économie ?',
        options: ['Aux sciences physiques', 'Aux sciences sociales et humaines', 'À l’astronomie', 'À la biologie marine'],
        correctIndex: 1,
        explanation: 'L’économie étudie les choix et interactions des hommes en société.'
      },
      {
        question: 'Quelle discipline fournit les méthodes de mesure du chômage, du PIB et de l’inflation ?',
        options: ['La statistique', 'La géologie', 'La botanique', 'L’archéologie'],
        correctIndex: 0,
        explanation: 'La statistique collecte et traite les données économiques quantitatives.'
      },
      {
        question: 'Quel est le rôle du droit dans la vie économique ?',
        options: ['Fixer les températures', 'Encadrer les contrats, la propriété et les règles de concurrence', 'Remplacer les banques', 'Supprimer les entreprises'],
        correctIndex: 1,
        explanation: 'Le droit garantit la sécurité juridique des échanges économiques.'
      },
      {
        question: 'Que permet l’économétrie ?',
        options: ['D’appliquer les mathématiques et la statistique à la vérification des théories économiques', 'De mesurer les séismes', 'De rédiger des lois pénales', 'De classer les espèces animales'],
        correctIndex: 0,
        explanation: 'L’économétrie combine théorie économique, mathématiques et statistiques.'
      }
    ],
    lexicon: [
      { term: 'Science sociale', definition: 'Discipline étudiant un aspect des comportements et organisations humaines.' },
      { term: 'Économétrie', definition: 'Branche de l’économie utilisant les statistiques et mathématiques pour tester des modèles.' },
      { term: 'OHADA', definition: 'Organisation pour l’Harmonisation en Afrique du Droit des Affaires (cadre juridique commun).' },
      { term: 'ANSD', definition: 'Agence Nationale de la Statistique et de la Démographie du Sénégal.' }
    ]
  },
  {
    id: '2nde-eco-04-etude-texte-economique',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Méthodologie 1 : Étude préliminaire d’un texte économique',
    subtitle: 'Lecture active, définition des concepts, explication des données chiffrées et structuration des idées en plan.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Pratiquer une lecture active d’un texte économique (auteur, source, date, mots-clés)',
      'Définir avec précision les termes économiques et commenter les chiffres cités',
      'Dégager l’idée générale, les idées principales/secondaires et les classer dans un plan structuré'
    ],
    memo: [
      'Étape 1 : Identifier le paratexte (auteur, journal/ouvrage, date, thème central).',
      'Étape 2 : Lire activement (souligner mots-clés, définir les notions, expliciter chaque chiffre avec son unité).',
      'Étape 3 : Découper en unités de sens, titrer chaque idée principale et organiser un plan cohérent.'
    ],
    sections: [
      {
        title: '1. La lecture active et l’analyse du paratexte',
        body: [
          'En série L2, l’étude d’un texte économique commence par l’observation de sa source (ex. rapport de la BCEAO, article de presse économique, ouvrage d’auteur) et de sa date, qui éclairent le contexte.',
          'Lors de deux lectures attentives, soulignez les connecteurs logiques (cependant, par conséquent, en revanche), entourez les termes techniques à définir et relevez toutes les données chiffrées (en précisant s’il s’agit de valeurs absolues en FCFA, de pourcentages ou de taux de variation).'
        ],
        table: {
          headers: ['Étape méthodologique', 'Ce qu’il faut faire', 'Piège à éviter'],
          rows: [
            ['1. Paratexte & Idée générale', 'Repérer auteur, date, source et thèse centrale', 'Confondre un exemple avec l’idée générale'],
            ['2. Analyse lexicale & chiffrée', 'Définir les concepts ; interpréter les chiffres', 'Recopier un chiffre sans l’expliquer'],
            ['3. Découpage en idées', 'Titrer chaque paragraphe / idée principale', 'Faire des phrases trop longues en titre'],
            ['4. Classement en plan', 'Regrouper les idées titrées par thèmes logiques', 'Suivre aveuglément l’ordre si le texte saute d’un thème à l’autre']
          ]
        }
      },
      {
        title: '2. Expliquer un chiffre économique',
        body: [
          'Un chiffre ne se cite jamais nu : il doit être contextualisé. Par exemple, lire « le PIB a progressé de 5,3 % en 2024 » signifie que la richesse créée dans le pays a augmenté de 5,3 % par rapport à 2023 (rythme de croissance), et non qu’elle vaut 5,3 milliards !'
        ]
      },
      {
        title: '3. Dégager et ordonner les idées en plan',
        body: [
          'Chaque paragraphe ou unité logique reçoit un titre nominal court (ex. « Causes de la hausse des prix »). On regroupe ensuite ces idées principales et secondaires sous 2 ou 3 grands axes (par exemple : I. Constat et facteurs explicatifs ; II. Conséquences économiques et solutions).'
        ],
        callout: {
          type: 'tip',
          title: 'Reformuler sans paraphraser',
          text: 'Pour formuler une idée principale, utilisez vos propres mots et des termes économiques précis plutôt que de recopier une phrase entière du texte.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-04-1',
        title: 'Exercice 1 : Interpréter une donnée chiffrée',
        prompt: 'Un article indique : « Au Sénégal, le taux de chômage des jeunes diplômés a reculé de 2 points pour s’établir à 18 %. » Expliquez cette phrase.',
        solution: 'Avant la baisse, le taux était de 20 %. Il a diminué de 2 points de pourcentage (et non de 2 %), ce qui signifie que 18 jeunes diplômés actifs sur 100 sont à la recherche d’un emploi.'
      },
      {
        id: 'ex-2nde-eco-04-2',
        title: 'Exercice 2 : Titrer une idée principale',
        prompt: 'Donnez un titre nominal court au passage : « La sécheresse a réduit les récoltes de mil, entraînant une hausse des prix sur les marchés ruraux et une baisse du pouvoir d’achat des ménages. »',
        solution: '« Impacts économiques d’une mauvaise récolte (inflation et baisse du pouvoir d’achat) ».'
      },
      {
        id: 'ex-2nde-eco-04-3',
        title: 'Exercice 3 : Construire un plan',
        prompt: 'Classez ces quatre idées en deux grandes parties : A) Baisse des pluies ; B) Exode des jeunes vers Dakar ; C) Solutions d’irrigation ; D) Subventions aux semences.',
        solution: 'I. Causes et manifestations de la crise rurale (A et B). II. Réponses et pistes de relance agricole (C et D).'
      }
    ],
    quiz: [
      {
        question: 'Que faut-il toujours vérifier avant de lire le corps d’un texte économique ?',
        options: ['Le paratexte (auteur, source, date)', 'Le nombre de virgules', 'La police de caractères', 'Le prix du journal'],
        correctIndex: 0,
        explanation: 'Le paratexte situe l’époque, le pays et le point de vue de l’auteur.'
      },
      {
        question: 'Si un taux passe de 10 % à 12 %, de combien a-t-il augmenté ?',
        options: ['De 2 % exactement', 'De 2 points de pourcentage (soit +20 % en valeur relative)', 'De 12 points', 'De 0,2 %'],
        correctIndex: 1,
        explanation: 'La différence brute entre deux pourcentages s’exprime en points de pourcentage (12 − 10 = 2 points).'
      },
      {
        question: 'Comment doit être formulé le titre d’une idée principale dans un plan ?',
        options: ['Sous forme nominale courte et claire', 'Par une phrase recopiée mot à mot', 'Par un seul mot vague', 'Par une question sans réponse'],
        correctIndex: 0,
        explanation: 'Les titres nominaux rendent la structure logique immédiatement lisible.'
      },
      {
        question: 'Que signifie « éviter la paraphrase » ?',
        options: ['Ne pas lire le texte', 'Reformuler les idées avec le vocabulaire économique approprié sans recopier le texte', 'Inventer des chiffres', 'Supprimer la conclusion'],
        correctIndex: 1,
        explanation: 'L’analyse économique exige de conceptualiser et reformuler fidèlement.'
      }
    ],
    lexicon: [
      { term: 'Paratexte', definition: 'Éléments entourant le texte (titre, auteur, source, date de publication).' },
      { term: 'Point de pourcentage', definition: 'Écart arithmétique entre deux valeurs déjà exprimées en pourcentage.' },
      { term: 'Paraphrase', definition: 'Répétition du texte avec des mots voisins sans véritable analyse.' },
      { term: 'Idée directrice', definition: 'Thèse centrale que l’auteur défend dans l’ensemble du document.' }
    ]
  },
  {
    id: '2nde-eco-05-comptabilite-nationale-role',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Définition et rôle de la comptabilité nationale',
    subtitle: 'Représentation chiffrée de l’activité économique nationale : définition, utilité et limites.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir la comptabilité nationale et son cadre de référence (SCN)',
      'Expliquer son intérêt pour les décideurs publics et les entreprises',
      'Identifier ses principales limites (secteur informel, travail domestique, environnement, bien-être)'
    ],
    memo: [
      'Comptabilité nationale : représentation synthétique et chiffrée de toute l’activité économique d’un pays sur un an.',
      'Rôle : outil de diagnostic, de prévision budgétaire et de comparaison internationale.',
      'Limites : sous-estimation du secteur informel, exclusion du travail domestique gratuit, oubli des dégâts écologiques.'
    ],
    sections: [
      {
        title: '1. Définition de la comptabilité nationale',
        body: [
          'La comptabilité nationale est une technique statistique et économique qui enregistre, classe et mesure l’ensemble des flux économiques (production, revenus, dépenses, échanges extérieurs) réalisés par les agents économiques d’un pays durant une année civile.',
          'Elle obéit à des normes internationales harmonisées (Système de Comptabilité Nationale de l’ONU) afin de pouvoir comparer les économies entre elles.'
        ]
      },
      {
        title: '2. Utilité et rôles pratiques',
        body: [
          'Elle sert de « tableau de bord » à l’État pour préparer le budget, concevoir les politiques économiques et sociales, négocier avec les partenaires financiers et suivre la croissance. Les entreprises et les banques s’en servent aussi pour anticiper la demande et orienter leurs investissements.'
        ],
        table: {
          headers: ['Utilités majeures', 'Limites reconnues'],
          rows: [
            ['Mesurer la croissance et le niveau de vie moyen', 'Moyenne statistique qui masque les inégalités'],
            ['Éclairer le budget de l’État et les prévisions', 'Ne mesure pas directement le bien-être ou le bonheur'],
            ['Comparer les pays selon des normes communes', 'Saisit difficilement le secteur informel et le travail domestique'],
            ['Suivre les relations avec le reste du monde', 'Ignore l’épuisement des ressources et les pollutions']
          ]
        }
      },
      {
        title: '3. Les limites de la comptabilité nationale',
        body: [
          'D’une part, la comptabilité nationale mesure mal les activités non déclarées (secteur informel très important au Sénégal : artisanat, petit commerce, agriculture d’autoconsommation, même si des estimations sont ajoutées). D’autre part, elle exclut le travail domestique bénévole et comptabilise parfois positivement des dépenses liées à des dégâts (ex. réparer une route après une inondation ou soigner des maladies dues à la pollution).'
        ],
        callout: {
          type: 'info',
          title: 'Au Sénégal : l’ANSD',
          text: 'C’est l’Agence Nationale de la Statistique et de la Démographie (ANSD) qui élabore les comptes nationaux du Sénégal.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-05-1',
        title: 'Exercice 1 : Rôle de tableau de bord',
        prompt: 'Pourquoi un ministre des Finances a-t-il besoin des comptes nationaux avant de voter le budget de l’année suivante ?',
        solution: 'Pour connaître le rythme de croissance, les recettes fiscales probables et les secteurs en difficulté ayant besoin de soutien public.'
      },
      {
        id: 'ex-2nde-eco-05-2',
        title: 'Exercice 2 : Le travail domestique',
        prompt: 'Un parent qui cuisine gratuitement pour sa famille crée-t-il de la valeur mesurée par la comptabilité nationale ? Et un restaurant qui vend le même repas ?',
        solution: 'Le travail domestique gratuit n’est pas comptabilisé, alors que le repas vendu par le restaurant est une production marchande enregistrée dans les comptes nationaux.'
      },
      {
        id: 'ex-2nde-eco-05-3',
        title: 'Exercice 3 : Limite écologique',
        prompt: 'Expliquez pourquoi une coupe massive de forêt vendue comme bois augmente les chiffres de production alors qu’elle appauvrit le patrimoine naturel.',
        solution: 'La comptabilité nationale enregistre la valeur marchande du bois vendu mais ne déduit pas la perte du capital écologique (déforestation).'
      }
    ],
    quiz: [
      {
        question: 'Sur quelle période porte généralement l’enregistrement de la comptabilité nationale ?',
        options: ['Une semaine', 'Une année civile', 'Un siècle', 'Un jour'],
        correctIndex: 1,
        explanation: 'Les comptes nationaux annuels retracent l’activité sur une année civile (complétés par des comptes trimestriels).'
      },
      {
        question: 'Lequel de ces éléments échappe en grande partie à l’enregistrement direct de la comptabilité nationale ?',
        options: ['Les exportations d’arachide', 'Le travail ménager bénévole au foyer', 'Les salaires des fonctionnaires', 'Les ventes des supermarchés'],
        correctIndex: 1,
        explanation: 'Les services domestiques gratuits rendus au sein du foyer sont exclus par convention.'
      },
      {
        question: 'Quel organisme produit les comptes nationaux au Sénégal ?',
        options: ['L’UNESCO', 'L’ANSD', 'L’OMVS', 'La FIFA'],
        correctIndex: 1,
        explanation: 'L’ANSD (Agence Nationale de la Statistique et de la Démographie) publie les comptes nationaux.'
      },
      {
        question: 'Pourquoi faut-il compléter les chiffres de la comptabilité nationale par d’autres indicateurs (comme l’IDH) ?',
        options: ['Parce qu’ils ne mesurent ni les inégalités, ni l’éducation/santé directement, ni l’état écologique', 'Parce qu’ils sont toujours faux à 100 %', 'Parce qu’ils ne concernent que l’agriculture', 'Parce qu’ils interdisent les comparaisons'],
        correctIndex: 0,
        explanation: 'La richesse produite ne reflète pas à elle seule le développement humain ni la durabilité.'
      }
    ],
    lexicon: [
      { term: 'Comptabilité nationale', definition: 'Système statistique mesurant l’ensemble des flux économiques d’un pays.' },
      { term: 'Autoconsommation', definition: 'Consommation par un ménage de sa propre production (ex. mil ou légumes du champ familial).' },
      { term: 'Flux économique', definition: 'Mouvement de biens, services ou monnaie entre agents sur une période donnée.' },
      { term: 'Externalité négative', definition: 'Dommage causé à autrui ou à l’environnement (pollution) non payé par son auteur.' }
    ]
  },
  {
    id: '2nde-eco-06-secteurs-circuit-economique',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Les secteurs institutionnels et le circuit économique',
    subtitle: 'Agents économiques, fonction principale, ressources principales et construction du circuit économique.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier les six secteurs institutionnels de la comptabilité nationale (5 résidents + Reste du monde)',
      'Associer à chaque secteur sa fonction principale et sa ressource principale',
      'Construire et lire un circuit économique simplifié (flux réels et flux monétaires)'
    ],
    memo: [
      '5 secteurs résidents : Ménages, Sociétés non financières (SNF), Sociétés financières (SF), Administrations publiques (APU), ISBLSM.',
      '+ 1 secteur non-résident : le Reste du monde (RDM).',
      'Dans le circuit : chaque flux réel (travail, bien) a en sens inverse un flux monétaire (salaire, dépense).'
    ],
    sections: [
      {
        title: '1. Les agents et les secteurs institutionnels',
        body: [
          'La comptabilité nationale regroupe les agents économiques ayant un comportement similaire en secteurs institutionnels selon leur fonction économique principale et l’origine de leurs ressources principales. On distingue cinq secteurs résidents sur le territoire économique national, plus le Reste du monde.'
        ],
        table: {
          headers: ['Secteur institutionnel', 'Fonction principale', 'Ressource principale'],
          rows: [
            ['Ménages', 'Consommer (et produire pour les entrepreneurs individuels)', 'Salaires, revenus de propriété, prestations sociales'],
            ['Sociétés non financières (SNF)', 'Produire des biens et services marchands non financiers', 'Vente de biens et services (chiffre d’affaires)'],
            ['Sociétés financières (SF)', 'Financer, collecter l’épargne, assurer (banques, assurances)', 'Intérêts perçus, commissions, primes d’assurance'],
            ['Administrations publiques (APU)', 'Produire des services non marchands et redistribuer', 'Prélèvements obligatoires (impôts, taxes, cotisations)'],
            ['ISBLSM (ONG, associations)', 'Produire des services non marchands privés', 'Dons, cotisations volontaires, subventions'],
            ['Reste du monde (RDM)', 'Échanger avec les agents résidents', 'Exportations / Importations, transferts']
          ]
        }
      },
      {
        title: '2. Flux réels et flux monétaires',
        body: [
          'Les secteurs entretiennent des échanges permanents. La plupart des opérations donnent lieu à un double flux en sens opposé : un flux réel (quantité de travail fournie par un ménage, marchandise vendue par une entreprise) et un flux monétaire en contrepartie (salaire versé, prix payé).'
        ]
      },
      {
        title: '3. Le circuit économique simplifié',
        body: [
          'Dans un circuit simplifié à deux agents, les Ménages fournissent du travail aux Entreprises qui leur versent des revenus ; les Ménages utilisent ces revenus pour consommer les biens produits par les Entreprises (et épargnent le reste auprès des Banques qui prêtent pour l’investissement). En ajoutant les APU (impôts -> services publics et transferts) et le Reste du monde (exportations/importations), on obtient une vue d’ensemble complète de l’économie nationale.'
        ],
        callout: {
          type: 'tip',
          title: 'Équilibre ressources = emplois',
          text: 'Dans tout circuit économique fermé ou ouvert, la valeur totale des biens produits + importés (ressources) est toujours égale à la valeur de ce qui est consommé, investi ou exporté (emplois).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-06-1',
        title: 'Exercice 1 : Classer les agents',
        prompt: 'Classez dans le bon secteur institutionnel : 1) Une mairie — 2) Une banque commerciale — 3) Une boulangerie SARL — 4) Une association sportive.',
        solution: '1) APU. 2) Société financière (SF). 3) Société non financière (SNF). 4) ISBLSM.'
      },
      {
        id: 'ex-2nde-eco-06-2',
        title: 'Exercice 2 : Flux réel vs monétaire',
        prompt: 'Moussa achète un sac de riz à 22 000 FCFA dans une boutique. Identifiez les deux flux.',
        solution: 'Flux réel : le sac de riz va de la boutique (SNF) vers Moussa (Ménage). Flux monétaire : 22 000 FCFA vont de Moussa vers la boutique.'
      },
      {
        id: 'ex-2nde-eco-06-3',
        title: 'Exercice 3 : Ressource des APU',
        prompt: 'D’où proviennent les ressources principales permettant à l’État de payer les écoles et hôpitaux publics ?',
        solution: 'Des prélèvements obligatoires : impôts, taxes (TVA, droits de douane) et cotisations sociales.'
      }
    ],
    quiz: [
      {
        question: 'Quelle est la fonction principale des Sociétés non financières (SNF) ?',
        options: ['Collecter les impôts', 'Produire des biens et services marchands non financiers', 'Consommer uniquement', 'Émettre des passeports'],
        correctIndex: 1,
        explanation: 'Les SNF produisent des biens et services destinés à être vendus sur le marché.'
      },
      {
        question: 'À quel secteur institutionnel appartient un lycée public ou un hôpital public ?',
        options: ['SNF', 'Sociétés financières', 'Administrations publiques (APU)', 'ISBLSM'],
        correctIndex: 2,
        explanation: 'Les services publics gratuits ou quasi gratuits relèvent des Administrations publiques.'
      },
      {
        question: 'Quelle est la ressource principale des Sociétés financières (banques) ?',
        options: ['Les impôts', 'Les intérêts et commissions', 'Les dons bénévoles', 'Les salaires'],
        correctIndex: 1,
        explanation: 'Les banques tirent leurs revenus des intérêts sur prêts et des commissions sur services financiers.'
      },
      {
        question: 'Que représente le « Reste du monde » dans la comptabilité nationale ?',
        options: ['Uniquement les pays voisins', 'L’ensemble des agents économiques non-résidents qui échangent avec le pays', 'Les ménages ruraux', 'Les ONG nationales'],
        correctIndex: 1,
        explanation: 'Le RDM regroupe tous les partenaires étrangers (importations, exportations, transferts).'
      }
    ],
    lexicon: [
      { term: 'Secteur institutionnel', definition: 'Regroupement d’agents économiques ayant même fonction et mêmes ressources principales.' },
      { term: 'APU', definition: 'Administrations publiques (État, collectivités locales, sécurité sociale).' },
      { term: 'ISBLSM', definition: 'Institutions Sans But Lucratif au Service des Ménages (ONG, associations, syndicats).' },
      { term: 'Flux monétaire', definition: 'Mouvement d’argent constituant la contrepartie d’un flux réel ou financier.' }
    ]
  },
  {
    id: '2nde-eco-07-operations-comptabilite',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Les opérations de la comptabilité nationale',
    subtitle: 'Opérations sur biens et services, opérations de répartition et opérations financières.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer les trois grandes catégories d’opérations économiques',
      'Identifier l’équilibre emplois-ressources sur biens et services (P + M = CI + CF + FBCF + ΔS + X)',
      'Comprendre les opérations de répartition (primaire et secondaire) et les opérations financières'
    ],
    memo: [
      '1. Opérations sur biens et services : origine (Production + Importations) = utilisation (CI + CF + FBCF + ΔS + Exportations).',
      '2. Opérations de répartition : partage de la valeur ajoutée (salaires, impôts, profits) et redistribution (prestations).',
      '3. Opérations financières : variations des créances et des dettes (dépôts, crédits, titres).'
    ],
    sections: [
      {
        title: '1. Les opérations sur biens et services',
        body: [
          'Elles retracent l’origine et l’utilisation des biens et services dans l’économie. Les ressources proviennent de la Production nationale (P) et des Importations (M).',
          'Les emplois comprennent la Consommation intermédiaire (CI : matières premières détruites ou transformées dans la production), la Consommation finale (CF des ménages et des APU), l’Investissement ou Formation Brute de Capital Fixe (FBCF : machines, bâtiments, routes), la variation de stocks (ΔS) et les Exportations (X). D’où l’équation fondamentale : P + M = CI + CF + FBCF + ΔS + X.'
        ],
        table: {
          headers: ['Catégorie d’opération', 'Contenu', 'Exemples'],
          rows: [
            ['Biens et services', 'Création et utilisation des produits', 'Production de mil, achat de machines (FBCF), exportation de poisson'],
            ['Répartition', 'Distribution et redistribution des revenus', 'Salaires, loyers, impôts sur la production, pensions de retraite'],
            ['Financières', 'Création, collecte et mise à disposition de fonds', 'Crédit bancaire, dépôt sur un compte, achat d’actions/obligations']
          ]
        }
      },
      {
        title: '2. Les opérations de répartition',
        body: [
          'Elles décrivent comment la richesse créée (valeur ajoutée) est partagée entre ceux qui ont contribué à la produire (salaires aux travailleurs, intérêts aux prêteurs, impôts à l’État, bénéfices aux entreprises : répartition primaire), puis redistribuée (impôts directs -> allocations, bourses, retraites : répartition secondaire).'
        ]
      },
      {
        title: '3. Les opérations financières',
        body: [
          'Elles portent sur les moyens de paiement et de placement (monnaie, dépôts bancaires, crédits, actions, bons du Trésor). Elles permettent de relier les agents à capacité de financement (qui épargnent plus qu’ils n’investissent) aux agents à besoin de financement (entreprises, État).'
        ],
        callout: {
          type: 'warning',
          title: 'Consommation intermédiaire vs FBCF',
          text: 'Pour un tailleur, le tissu et le fil sont des consommations intermédiaires (incorporés dans le vêtement) ; la machine à coudre est une FBCF (utilisée durablement).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-07-1',
        title: 'Exercice 1 : Classer les opérations',
        prompt: 'Classez : 1) Versement des salaires — 2) Octroi d’un prêt bancaire — 3) Achat d’un tracteur par une coopérative.',
        solution: '1) Opération de répartition. 2) Opération financière. 3) Opération sur biens et services (FBCF).'
      },
      {
        id: 'ex-2nde-eco-07-2',
        title: 'Exercice 2 : Équilibre ressources-emplois',
        prompt: 'Dans une économie, P = 1 000, M = 250, CI = 400, CF = 550, FBCF = 150, ΔS = 0. Calculez les exportations X.',
        solution: 'Ressources = 1 000 + 250 = 1 250. Emplois hors X = 400 + 550 + 150 = 1 100. Donc X = 1 250 − 1 100 = 150.'
      },
      {
        id: 'ex-2nde-eco-07-3',
        title: 'Exercice 3 : CI ou CF ?',
        prompt: 'La farine achetée par une boulangerie et celle achetée par une mère de famille relèvent-elles du même emploi ?',
        solution: 'Non : pour la boulangerie, c’est une consommation intermédiaire (CI) ; pour la famille, c’est une consommation finale (CF).'
      }
    ],
    quiz: [
      {
        question: 'Que signifie le sigle FBCF en comptabilité nationale ?',
        options: ['Fonds Bancaire de Crédit Foncier', 'Formation Brute de Capital Fixe (investissement)', 'Flux Budgétaire des Collectivités Françaises', 'Facteur Brut de Croissance Finale'],
        correctIndex: 1,
        explanation: 'La FBCF mesure l’investissement en biens de production durables (machines, bâtiments, infrastructures).'
      },
      {
        question: 'À quelle catégorie appartient le versement d’une pension de retraite ?',
        options: ['Opération sur biens et services', 'Opération de répartition', 'Opération financière', 'Consommation intermédiaire'],
        correctIndex: 1,
        explanation: 'Les prestations sociales et transferts de revenus sont des opérations de répartition.'
      },
      {
        question: 'Dans P + M = CI + CF + FBCF + ΔS + X, que représente M ?',
        options: ['La monnaie', 'Les importations', 'Les ménages', 'La marge brute'],
        correctIndex: 1,
        explanation: 'P (production) et M (importations) forment les ressources disponibles.'
      },
      {
        question: 'L’achat d’électricité par une usine pour faire tourner ses machines est :',
        options: ['Une consommation intermédiaire', 'Une FBCF', 'Une opération financière', 'Une exportation'],
        correctIndex: 0,
        explanation: 'L’énergie détruite dans le processus de production est une consommation intermédiaire.'
      }
    ],
    lexicon: [
      { term: 'Consommation intermédiaire', definition: 'Biens et services transformés ou détruits au cours du processus de production.' },
      { term: 'FBCF', definition: 'Formation Brute de Capital Fixe : acquisition de biens durables servant à produire pendant plus d’un an.' },
      { term: 'Capacité de financement', definition: 'Situation d’un agent dont l’épargne dépasse les besoins d’investissement.' },
      { term: 'Répartition primaire', definition: 'Partage initial des revenus issus directement de la production (salaires, profits).' }
    ]
  },
  {
    id: '2nde-eco-08-agregats-comptabilite',
    classId: 'seconde',
    subjectId: 'economie',
    series: 'L2',
    title: 'Les agrégats de la comptabilité nationale',
    subtitle: 'Valeur ajoutée, PIB, PNB (RNB), Revenu national, prix du marché vs coût des facteurs et PNB par habitant.',
    duration: '6 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Calculer la valeur ajoutée (VA = Production − CI) et comprendre pourquoi le PIB additionne les VA',
      'Passer du PIB au PNB/RNB, du produit brut au produit net (amortissements) et des prix du marché au coût des facteurs',
      'Calculer et interpréter le PIB/PNB par habitant et la croissance réelle vs nominale'
    ],
    memo: [
      'VA = Production − Consommations intermédiaires. PIB = Σ VA + Impôts nets sur produits.',
      'PNB (ou RNB) = PIB + Revenus reçus du reste du monde − Revenus versés au reste du monde.',
      'Agrégat net = Agrégat brut − Amortissements. Coût des facteurs = Prix du marché − Impôts indirects + Subventions.'
    ],
    sections: [
      {
        title: '1. De la Valeur Ajoutée au PIB',
        body: [
          'Un agrégat est une grandeur synthétique mesurant l’activité économique d’un pays. Le plus connu est le PIB (Produit Intérieur Brut).',
          'Pour éviter de compter deux fois la même matière première (par exemple le blé compté chez l’agriculteur puis dans le prix du pain chez le boulanger), on additionne uniquement les Valeurs Ajoutées (VA = Valeur de la production − Consommations intermédiaires) de toutes les unités résidentes sur le territoire, augmentées des impôts sur les produits nets de subventions.'
        ],
        table: {
          headers: ['Passage d’un agrégat à l’autre', 'Formule'],
          rows: [
            ['Valeur Ajoutée (VA)', 'Production − Consommations intermédiaires (CI)'],
            ['PIB -> PNB (critère territorial -> national)', 'PNB = PIB + Revenus reçus de l’étranger − Revenus versés à l’étranger'],
            ['Brut -> Net (usure du capital)', 'PIN = PIB − Amortissements ; PNN = PNB − Amortissements'],
            ['Prix du marché -> Coût des facteurs', 'Coût des facteurs = Prix du marché − Impôts indirects + Subventions'],
            ['Revenu National (RN)', 'PNN au coût des facteurs (somme des revenus primaires des résidents)']
          ]
        }
      },
      {
        title: '2. PIB (territoire) vs PNB (nationalité/résidence) et Revenu national',
        body: [
          'Le PIB obéit à un critère territorial : il mesure toute la richesse créée à l’intérieur du Sénégal, quelle que soit la nationalité de l’entreprise. Le PNB (aujourd’hui appelé RNB, Revenu National Brut) ajoute les revenus reçus du reste du monde par les résidents et retranche les revenus versés à l’étranger (dividendes rapatriés, salaires versés aux non-résidents).',
          'En retranchant les amortissements (usure annuelle des machines et bâtiments) puis les impôts indirects nets de subventions, on obtient le Produit National Net au coût des facteurs, appelé Revenu National.'
        ]
      },
      {
        title: '3. PIB/PNB par habitant et PIB nominal vs réel',
        body: [
          'Diviser le PIB ou le PNB par la population totale donne le PIB/PNB par habitant, indicateur du niveau de vie moyen. Attention : une hausse du PIB en francs courants (nominal) peut venir en partie de l’inflation ; seul le PIB en volume (réel, à prix constants) mesure la véritable croissance économique.'
        ],
        callout: {
          type: 'tip',
          title: 'Mémo « Prix du marché vs Coût des facteurs »',
          text: 'Les impôts indirects (comme la TVA) gonflent le prix payé sur le marché sans rémunérer les facteurs de production ; les subventions le diminuent. Donc : Coût des facteurs = Prix du marché − Impôts indirects + Subventions.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-eco-08-1',
        title: 'Exercice 1 : Calculer la valeur ajoutée',
        prompt: 'Une menuiserie fabrique des meubles vendus 5 000 000 FCFA en utilisant 1 800 000 FCFA de bois, colle et vernis et 200 000 FCFA d’électricité. Calculez sa VA.',
        solution: 'CI = 1 800 000 + 200 000 = 2 000 000 FCFA. VA = 5 000 000 − 2 000 000 = 3 000 000 FCFA.'
      },
      {
        id: 'ex-2nde-eco-08-2',
        title: 'Exercice 2 : Passer du PIB au Revenu National',
        prompt: 'Soient (en milliards FCFA) : PIB au prix du marché = 18 000 ; revenus reçus du RDM = 400 ; revenus versés au RDM = 650 ; amortissements = 1 200 ; impôts indirects = 1 500 ; subventions = 300. Calculez PNB, PNN et Revenu National.',
        solution: 'PNB = 18 000 + 400 − 650 = 17 750. PNN (au prix du marché) = 17 750 − 1 200 = 16 550. Revenu National (PNN au coût des facteurs) = 16 550 − 1 500 + 300 = 15 350 milliards FCFA.'
      },
      {
        id: 'ex-2nde-eco-08-3',
        title: 'Exercice 3 : PNB par habitant',
        prompt: 'Avec un PNB de 18 000 milliards FCFA et 18 millions d’habitants, quel est le PNB par habitant ?',
        solution: '18 000 000 000 000 / 18 000 000 = 1 000 000 FCFA par habitant.'
      }
    ],
    quiz: [
      {
        question: 'Comment calcule-t-on la Valeur Ajoutée (VA) d’une entreprise ?',
        options: ['Production + Consommations intermédiaires', 'Production − Consommations intermédiaires', 'Salaires + Impôts uniquement', 'Importations − Exportations'],
        correctIndex: 1,
        explanation: 'La VA mesure la richesse nouvelle réellement créée par l’entreprise.'
      },
      {
        question: 'Que soustrait-on d’un agrégat brut (PIB) pour obtenir un agrégat net (PIN) ?',
        options: ['Les exportations', 'Les amortissements (consommation de capital fixe)', 'Les salaires', 'Les subventions'],
        correctIndex: 1,
        explanation: 'Net = Brut − Amortissements.'
      },
      {
        question: 'Quelle différence distingue le PIB du PNB ?',
        options: ['Le PIB mesure l’activité sur le territoire national, le PNB ajoute les revenus nets reçus de l’étranger', 'Le PNB exclut l’industrie', 'Le PIB est toujours inférieur à zéro', 'Il n’y a aucune différence'],
        correctIndex: 0,
        explanation: 'PIB = critère territorial ; PNB/RNB = critère de résidence nationale.'
      },
      {
        question: 'Pour passer du prix du marché au coût des facteurs, on :',
        options: ['Ajoute les impôts indirects et retranche les subventions', 'Retranche les impôts indirects et ajoute les subventions', 'Divise par la population', 'Multiplie par l’inflation'],
        correctIndex: 1,
        explanation: 'Coût des facteurs = Prix du marché − Impôts indirects + Subventions.'
      }
    ],
    lexicon: [
      { term: 'Valeur ajoutée', definition: 'Richesse nouvelle créée par une unité de production (Production − CI).' },
      { term: 'PIB', definition: 'Produit Intérieur Brut : somme des valeurs ajoutées créées sur le territoire national en un an.' },
      { term: 'Amortissement', definition: 'Dépréciation annuelle du capital fixe (usure des machines et bâtiments).' },
      { term: 'PIB réel (en volume)', definition: 'PIB mesuré à prix constants afin d’éliminer l’effet de l’inflation.' }
    ]
  }
];
