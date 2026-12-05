export const LESSONS_1ERE_HISTOIRE_PART1 = [
  {
    id: '1ere-hist-01-revolution-industrielle',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 1,
    title: 'La Révolution industrielle en Europe',
    subtitle: 'Innovations techniques, capitalisme et mutations sociales',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer les deux vagues de la Révolution industrielle (charbon/vapeur puis électricité/pétrole)',
      'Expliquer l’essor du capitalisme financier et de la grande entreprise',
      'Analyser les bouleversements sociaux (bourgeoisie, prolétariat, urbanisation)'
    ],
    memo: ['Née en Angleterre à la fin du XVIIIe siècle, la Révolution industrielle transforme l’Europe et l’Amérique du Nord en deux âges : vapeur/charbon/textile, puis électricité/pétrole/chimie/automobile à la fin du XIXe siècle.'],
    sections: [
      {
        title: '1. Deux âges industriels et essor des transports',
        paragraphs: ['Le passage du travail artisanal à la production mécanisée en usine repose sur des innovations majeures : machine à vapeur de James Watt, métallurgie de l’acier (Bessemer), puis moteur à explosion, électricité et chimie de synthèse. Le chemin de fer et le bateau à vapeur réduisent drastiquement les coûts et les délais de transport, unifiant les marchés nationaux et mondiaux.'],
        table: {
          headers: ['Critère', '1re Révolution industrielle (fin XVIIIe - 1850)', '2e Révolution industrielle (1870 - 1914)'],
          rows: [
            ['Énergies dominantes', 'Charbon, vapeur', 'Électricité, pétrole'],
            ['Secteurs moteurs', 'Textile, sidérurgie (fer), chemin de fer', 'Acier, chimie, automobile, électricité'],
            ['Pays leaders', 'Royaume-Uni, puis France, Belgique', 'États-Unis, Allemagne, Royaume-Uni']
          ]
        }
      },
      {
        title: '2. Capitalisme et nouvelle société industrielle',
        paragraphs: ['L’ampleur des investissements favorise les sociétés anonymes, les banques d’affaires, les bourses et la concentration des entreprises (trusts, cartels). Socialement, deux classes dominent : la bourgeoisie industrielle et financière qui détient les capitaux, et le prolétariat ouvrier soumis à de longues journées de travail (12 à 14 heures), aux bas salaires et au travail des femmes et des enfants.'],
        callouts: [{
          type: 'note',
          title: 'Exode rural et urbanisation',
          body: 'La mécanisation agricole et l’attrait des usines provoquent un exode rural massif vers les bassins industriels (Manchester, Ruhr, Nord français).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Comparez les sources d’énergie de la première et de la deuxième révolution industrielle.',
        solution: '1re : charbon et machine à vapeur ; 2e : électricité et pétrole (moteur à explosion).'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi les banques et les sociétés par actions deviennent-elles indispensables à la fin du XIXe siècle ?',
        solution: 'Parce que la construction des usines sidérurgiques, chimiques et des chemins de fer exige des capitaux colossaux dépassant la fortune d’une seule famille.'
      },
      {
        title: 'Exercice',
        statement: 'Décrivez deux aspects de la condition ouvrière au XIXe siècle.',
        solution: 'Journées de travail très longues (12-14 h), absence de protection sociale/retraite, logements insalubres et travail des enfants.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Dans quel pays débute la première Révolution industrielle ?',
        options: ['En Allemagne', 'En Angleterre (Grande-Bretagne)', 'En Russie', 'En Espagne'],
        correctIndex: 1,
        explanation: 'La Grande-Bretagne réunit dès 1760 charbon, capitaux commerciaux, main-d’œuvre et innovations techniques.'
      },
      {
        title: 'Exercice',
        statement: 'La deuxième Révolution industrielle (fin XIXe siècle) est portée par :',
        options: ['L’électricité, le pétrole et la chimie', 'Uniquement les moulins à vent', 'Le troc agricole', 'Le travail manuel à domicile'],
        correctIndex: 0,
        explanation: 'Ces nouvelles énergies et industries propulsent l’Allemagne et les États-Unis au premier rang.'
      },
      {
        title: 'Exercice',
        statement: 'On appelle « prolétariat » :',
        options: [
          'Les propriétaires de banques',
          'La classe des ouvriers ne possédant que leur force de travail',
          'Les grands propriétaires terriens',
          'Les fonctionnaires royaux'
        ],
        correctIndex: 1,
        explanation: 'Le prolétaire vend sa force de travail contre un salaire.'
      },
      {
        title: 'Exercice',
        statement: 'Une société anonyme (SA) permet :',
        options: [
          'D’interdire tout commerce',
          'De réunir d’importants capitaux en vendant des actions à de nombreux associés',
          'De supprimer les machines',
          'De limiter la production à un village'
        ],
        correctIndex: 1,
        explanation: 'Elle limite la responsabilité des actionnaires à leur mise de fonds.'
      }
    ],
    lexicon: [
      { term: 'Capitalisme industriel', definition: 'Système économique fondé sur la propriété privée des moyens de production et la recherche du profit.' },
      { term: 'Concentration économique', definition: 'Regroupement d’entreprises (trusts, cartels) pour maîtriser un marché ou réaliser des économies d’échelle.' }
    ]
  },
  {
    id: '1ere-hist-02-syndicalisme-socialisme',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 2,
    title: 'Syndicalisme et doctrines socialistes',
    subtitle: 'Les luttes ouvrières et la naissance du mouvement ouvrier',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Retracer l’émergence des syndicats et la légalisation du droit de grève',
      'Distinguer socialisme utopique, marxisme et anarchisme',
      'Identifier les grandes conquêtes sociales obtenues avant 1914'
    ],
    memo: ['Face à la misère ouvrière, les travailleurs s’organisent en syndicats et s’appuient sur des doctrines socialistes (utopique, marxiste, réformiste) pour obtenir droits politiques et lois sociales.'],
    sections: [
      {
        title: '1. La naissance du syndicalisme',
        paragraphs: ['D’abord interdits (loi Le Chapelier en France, Combination Acts en Angleterre), les regroupements ouvriers passent des sociétés de secours mutuel aux véritables syndicats : Trade Unions britanniques légalisées dès 1824-1871, droit de grève reconnu en France en 1864 et liberté syndicale en 1884 (loi Waldeck-Rousseau).'],
        table: {
          headers: ['Courant', 'Penseurs clés', 'Idées centrales'],
          rows: [
            ['Socialisme utopique', 'Saint-Simon, Fourier, Owen, Proudhon', 'Coopératives, phalanstères, réforme pacifique sans lutte de classes'],
            ['Socialisme scientifique (Marxisme)', 'Karl Marx, Friedrich Engels', 'Lutte des classes, abolition de la propriété privée des moyens de production, dictature du prolétariat'],
            ['Anarchisme', 'Bakounine, Kropotkine', 'Suppression immédiate de l’État et de toute autorité'],
            ['Social-démocratie (réformiste)', 'Jaurès, Bernstein', 'Conquête du pouvoir par les urnes et réformes sociales progressives']
          ]
        }
      },
      {
        title: '2. Les Internationales et les acquis sociaux',
        paragraphs: ['Les mouvements ouvriers se fédèrent dans la Ire Internationale (1864, Londres) puis la IIe Internationale (1889, Paris), qui instaure le 1er Mai comme journée internationale des travailleurs. Sous cette pression, les États votent les premières lois sociales : limitation du travail des enfants, repos hebdomadaire, assurances maladie/accident (Allemagne de Bismarck).'],
        callouts: [{
          type: 'tip',
          title: 'Rupture réformistes / révolutionnaires',
          body: 'À la fin du XIXe siècle, le mouvement socialiste se divise entre ceux qui veulent renverser le capitalisme par la révolution et ceux qui préfèrent le réformer par le Parlement.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Distinguez la stratégie du marxisme révolutionnaire de celle de la social-démocratie réformiste.',
        solution: 'Le marxisme prône la prise du pouvoir révolutionnaire par le prolétariat ; le réformisme mise sur le suffrage universel et les lois sociales progressives.'
      },
      {
        title: 'Exercice',
        statement: 'Que permet la loi Waldeck-Rousseau de 1884 en France ?',
        solution: 'Elle autorise officiellement la création et l’activité des syndicats professionnels.'
      },
      {
        title: 'Exercice',
        statement: 'Quel événement commémore le 1er Mai instauré par la IIe Internationale ?',
        solution: 'La lutte des ouvriers de Chicago (1886) pour la journée de 8 heures.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Les auteurs du Manifeste du Parti communiste (1848) sont :',
        options: ['Fourier et Proudhon', 'Karl Marx et Friedrich Engels', 'Bismarck et Watt', 'Jaurès et Ferry'],
        correctIndex: 1,
        explanation: 'Marx et Engels y exposent le matérialisme historique et la lutte des classes.'
      },
      {
        title: 'Exercice',
        statement: 'L’anarchisme se distingue du marxisme principalement par :',
        options: [
          'Son soutien aux patrons d’usine',
          'Son rejet total de l’État, y compris d’un État prolétarien',
          'Son refus de toute grève',
          'Son alliance avec la monarchie'
        ],
        correctIndex: 1,
        explanation: 'Les anarchistes veulent abolir immédiatement toute forme d’autorité étatique.'
      },
      {
        title: 'Exercice',
        statement: 'En Grande-Bretagne, les syndicats ouvriers s’appellent :',
        options: ['Trade Unions', 'Phalanstères', 'Cartels', 'Trusts'],
        correctIndex: 0,
        explanation: 'Les Trade Unions constituent le premier grand mouvement syndical européen.'
      },
      {
        title: 'Exercice',
        statement: 'La IIe Internationale ouvrière (1889) institue :',
        options: [
          'La suppression du repos dominical',
          'La journée du 1er Mai pour revendiquer la journée de 8 heures',
          'Le partage de l’Afrique',
          'La Société des Nations'
        ],
        correctIndex: 1,
        explanation: 'Le 1er Mai devient le symbole mondial de la solidarité ouvrière.'
      }
    ],
    lexicon: [
      { term: 'Lutte des classes', definition: 'Concept marxiste désignant l’affrontement historique entre classe dominante (bourgeoisie) et classe exploitée (prolétariat).' },
      { term: 'Syndicat', definition: 'Association permanente de travailleurs défendant leurs intérêts matériels et moraux.' }
    ]
  },
  {
    id: '1ere-hist-03-methodologie',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 3,
    title: 'Méthodologie : commentaire et dissertation en histoire',
    subtitle: 'Maîtriser les deux épreuves fondamentales du second cycle',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Rédiger l’introduction, le développement et la conclusion d’une dissertation historique',
      'Présenter, expliquer et critiquer un document historique (texte, carte, discours)',
      'Éviter la paraphrase et les anachronismes'
    ],
    memo: ['La dissertation répond à une problématique par un plan chronologique ou thématique appuyé sur des faits datés. Le commentaire explique le document en le replaçant dans son contexte sans le paraphraser.'],
    sections: [
      {
        title: '1. La dissertation historique',
        paragraphs: ['L’introduction comprend 4 temps : l’accroche et la délimitation spatio-temporelle du sujet, la définition des termes clés, la problématique et l’annonce du plan (en 2 ou 3 parties). Chaque partie regroupe des paragraphes argumentés illustrés par des dates, lieux et acteurs précis.'],
        table: {
          headers: ['Épreuve', 'Introduction', 'Développement', 'Écueil majeur'],
          rows: [
            ['Dissertation', 'Bornes chronologiques/spatiales + problématique + plan', '2 à 3 parties structurées par des faits historiques datés', 'Récitation hors-sujet ou absence de dates'],
            ['Commentaire de document', 'Nature, auteur, date, destinataire, contexte, idée générale', 'Explication linéaire ou thématique + portée critique du document', 'Paraphrase ou oubli du texte']
          ]
        }
      },
      {
        title: '2. Le commentaire de document historique',
        paragraphs: ['Le commentaire croise constamment les citations du texte avec les connaissances historiques. Il faut aussi exercer son esprit critique : qui parle ? Quel est son intérêt ou son parti pris (propagande, témoignage officiel, discours militant) ? Quelles sont les limites ou les silences du document ?'],
        callouts: [{
          type: 'warning',
          title: 'Proscrire l’anachronisme',
          body: 'Ne jugez jamais les acteurs du XIXe siècle avec les réalités politiques du XXIe siècle, et respectez strictement la chronologie des faits.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Sujet de dissertation : « Les causes et les étapes de la conquête coloniale de l’Afrique (1880-1914) ». Proposez un plan en deux parties.',
        solution: 'I. Les causes multiples de la ruée coloniale (économiques, politiques, idéologiques). II. Les étapes et modalités de la conquête, de Berlin (1884-1885) aux résistances africaines jusqu’en 1914.'
      },
      {
        title: 'Exercice',
        statement: 'Quels éléments doivent impérativement figurer dès le premier paragraphe d’un commentaire de discours de Jules Ferry (1885) ?',
        solution: 'Nature (discours parlementaire), auteur (Jules Ferry, homme politique français), date (28 juillet 1885), destinataires (députés français), contexte (expansion coloniale de la IIIe République) et idée générale.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi la critique interne d’un document est-elle indispensable ?',
        solution: 'Pour identifier la subjectivité, les objectifs politiques ou les omissions de l’auteur selon sa position.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'En commentaire de document, recopier des phrases du texte en changeant quelques mots s’appelle :',
        options: ['La problématique', 'La paraphrase', 'La synthèse', 'L’ouverture'],
        correctIndex: 1,
        explanation: 'La paraphrase répète le texte au lieu de l’expliquer par le contexte historique.'
      },
      {
        title: 'Exercice',
        statement: 'Un anachronisme consiste à :',
        options: [
          'Citer une date exacte',
          'Situer un fait ou une notion à une époque où ils n’existaient pas',
          'Faire une introduction',
          'Utiliser une carte historique'
        ],
        correctIndex: 1,
        explanation: 'Respecter la chronologie est la règle de base de l’historien.'
      },
      {
        title: 'Exercice',
        statement: 'La présentation d’un document historique doit préciser :',
        options: [
          'Uniquement le nombre de lignes',
          'Nature, auteur, date, contexte historique et idée maîtresse',
          'La biographie complète du professeur',
          'La conclusion finale'
        ],
        correctIndex: 1,
        explanation: 'Ces éléments permettent de situer et comprendre immédiatement la source.'
      },
      {
        title: 'Exercice',
        statement: 'Quel plan convient le mieux au sujet « Le Sénégal dans les deux guerres mondiales » ?',
        options: [
          'Un plan comparatif ou chronologique en deux parties (1914-1918 puis 1939-1945)',
          'Un plan sur la Révolution russe',
          'Une liste de rois du Moyen Âge',
          'Un texte sans paragraphes'
        ],
        correctIndex: 0,
        explanation: 'Les deux séquences chronologiques structurent naturellement le sujet.'
      }
    ],
    lexicon: [
      { term: 'Anachronisme', definition: 'Erreur consistant à attribuer à une époque des réalités, idées ou objets d’une autre époque.' },
      { term: 'Critique historique', definition: 'Examen de la fiabilité, de l’intention et des limites d’une source historique.' }
    ]
  },
  {
    id: '1ere-hist-04-imperialisme-afrique-causes',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 4,
    title: 'L’impérialisme en Afrique : causes, doctrines et méthodes',
    subtitle: 'Pourquoi et comment l’Europe a-t-elle conquis l’Afrique ?',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer les causes économiques, politiques, démographiques et idéologiques de l’impérialisme',
      'Analyser les doctrines coloniales (assimilation, association, Indirect Rule)',
      'Identifier les moyens techniques et militaires de la conquête'
    ],
    memo: ['L’impérialisme européen de la fin du XIXe siècle repose sur le besoin de matières premières et de débouchés (Jules Ferry), le nationalisme de prestige, et la justification raciste ou « civilisatrice ».'],
    sections: [
      {
        title: '1. Les causes profondes de la ruée impérialiste',
        paragraphs: ['La grande dépression (1873-1896) pousse les puissances industrielles à chercher de nouveaux marchés protégés, des matières premières (caoutchouc, huile de palme, arachide, minerais) et des zones d’investissement. À ces causes économiques s’ajoutent la rivalité stratégique et de prestige entre nations européennes (France après 1871, Royaume-Uni, Allemagne) et l’idéologie de « mission civilisatrice » ou d’évangélisation.'],
        table: {
          headers: ['Système colonial', 'Puissance', 'Principe'],
          rows: [
            ['Administration directe / Assimilation', 'France (théorie), Portugal', 'Centralisation, gouverneurs français, statut de sujet (indigénat) sauf exceptions (4 communes du Sénégal)'],
            ['Administration indirecte (Indirect Rule)', 'Royaume-Uni (Lord Lugard)', 'Gouverner par l’intermédiaire des chefs traditionnels locaux sous contrôle britannique'],
            ['Association', 'France (début XXe siècle)', 'Maintien pragmatique de certains chefs locaux sous tutelle administrative']
          ]
        }
      },
      {
        title: '2. Moyens et méthodes de pénétration',
        paragraphs: ['Les explorateurs et missionnaires (Brazza, Stanley, Livingstone) préparent la voie par des traités souvent inégaux ou mal compris. Les compagnies à charte (Royal Niger Company) et les armées coloniales dotées d’armes modernes (fusils à répétition, mitrailleuses Maxim, canonnières fluviales, quinine contre le paludisme) s’imposent ensuite face à des armées africaines moins équipées.'],
        callouts: [{
          type: 'note',
          title: 'Les Quatre Communes du Sénégal',
          body: 'Saint-Louis, Gorée, Rufisque et Dakar bénéficiaient d’un statut particulier donnant à leurs « originaires » la citoyenneté française, à la différence du reste de l’AOF soumis au Code de l’indigénat.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Résumez les trois principaux arguments avancés par Jules Ferry (1885) pour justifier la colonisation.',
        solution: 'Arguments économiques (débouchés pour l’industrie), humanitaires/idéologiques (« mission civilisatrice ») et politiques (maintenir le rang de la France face aux rivaux).'
      },
      {
        title: 'Exercice',
        statement: 'Distinguez l’administration directe française de l’Indirect Rule britannique.',
        solution: 'L’administration directe place des fonctionnaires européens à tous les échelons (ou des chefs nommés), alors que l’Indirect Rule conserve les structures et chefs traditionnels sous supervision d’un résident britannique.'
      },
      {
        title: 'Exercice',
        statement: 'Quel rôle médical a facilité la pénétration européenne à l’intérieur de l’Afrique ?',
        solution: 'L’utilisation préventive de la quinine contre le paludisme.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’Indirect Rule théorisé par Lord Lugard consiste à :',
        options: [
          'Supprimer tous les chefs traditionnels',
          'Gouverner les colonies via les autorités traditionnelles locales encadrées',
          'Accorder l’indépendance immédiate',
          'Interdire le commerce'
        ],
        correctIndex: 1,
        explanation: 'Les Britanniques utilisent les chefferies existantes (comme au Nigeria du Nord) pour réduire les coûts.'
      },
      {
        title: 'Exercice',
        statement: 'Quel facteur technique a donné un avantage militaire décisif aux armées coloniales ?',
        options: ['La mitrailleuse Maxim et les fusils à tir rapide', 'Les chars nucléaires', 'La cavalerie médiévale', 'Les voiliers romains'],
        correctIndex: 0,
        explanation: 'L’écart d’armement issu de l’industrie européenne a souvent pesé lourd dans les batailles rangées.'
      },
      {
        title: 'Exercice',
        statement: 'Quelles étaient les « Quatre Communes » du Sénégal ?',
        options: [
          'Thiès, Kaolack, Louga, Matam',
          'Saint-Louis, Gorée, Rufisque, Dakar',
          'Ziguinchor, Kolda, Tambacounda, Kedougou',
          'Touba, Tivaouane, Mbour, Podor'
        ],
        correctIndex: 1,
        explanation: 'Leurs habitants originaires jouissaient de droits civiques spécifiques depuis la Seconde et Troisième Républiques.'
      },
      {
        title: 'Exercice',
        statement: 'Sur le plan économique, l’impérialisme recherche avant tout :',
        options: [
          'Des matières premières à bas coût et des débouchés protégés',
          'L’industrialisation lourde immédiate des colonies',
          'La fermeture des ports européens',
          'La gratuité des impôts'
        ],
        correctIndex: 0,
        explanation: 'C’est le pacte colonial : les colonies exportent des produits bruts et importent les produits manufacturés de la métropole.'
      }
    ],
    lexicon: [
      { term: 'Impérialisme', definition: 'Politique d’expansion territoriale, économique et culturelle d’un État visant à dominer d’autres peuples.' },
      { term: 'Code de l’indigénat', definition: 'Régime juridique d’exception appliqué aux sujets coloniaux (travail forcé, sanctions administratives sans procès).' }
    ]
  },
  {
    id: '1ere-hist-05-carte-afrique-1870',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 5,
    title: 'La carte politique de l’Afrique en 1870',
    subtitle: 'Des États africains souverains face à une présence européenne encore côtière',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Localiser les grandes formations politiques africaines autonomes vers 1870',
      'Mesurer le caractère encore limité des possessions européennes en 1870',
      'Comprendre les dynamiques politiques internes de l’Afrique avant le partage'
    ],
    memo: ['En 1870, plus de 80 % du continent africain est gouverné par des États et royaumes africains souverains. Les Européens n’occupent que l’Algérie, la Colonie du Cap et quelques comptoirs côtiers.'],
    sections: [
      {
        title: '1. Une présence européenne encore marginale',
        paragraphs: ['À la veille de 1870, les Européens contrôlent moins de 15 % du continent : la France occupe l’Algérie (depuis 1830) et des comptoirs au Sénégal (Saint-Louis, Gorée, vallée du fleuve sous Faidherbe) ; la Grande-Bretagne tient la Colonie du Cap, le Natal, la Sierra Leone, la Gambie et la Côte de l’Or ; le Portugal possède des enclaves côtières en Angola et au Mozambique.'],
        table: {
          headers: ['Région d’Afrique', 'Grands États africains vers 1870'],
          rows: [
            ['Afrique de l’Ouest', 'Empire toucouleur (Ahmadou Tall), Empire du Wassoulou (Samory Touré en formation), Royaume du Cayor, Dahomey, Ashanti, Califat de Sokoto'],
            ['Afrique du Nord & Nil', 'Maroc indépendant, Régence de Tunis, Égypte (Khédivat), Éthiopie'],
            ['Afrique centrale & orientale', 'Royaumes du Kongo, Lunda, Buganda, Sultanat de Zanzibar'],
            ['Afrique australe', 'Royaume zoulou (Cetshwayo), républiques boers (Transvaal, Orange)']
          ]
        }
      },
      {
        title: '2. Des États africains en recomposition',
        paragraphs: ['Loin d’être figée, l’Afrique de 1870 connaît d’importantes transformations : essor d’États réformateurs et militaires en Afrique de l’Ouest (empire d’El Hadj Omar Tall hérité par Ahmadou, futur empire de Samory), modernisation de l’Égypte (canal de Suez ouvert en 1869) et commerce actif avec le monde.'],
        callouts: [{
          type: 'note',
          title: 'Contraste 1870 vs 1914',
          body: 'En seulement quarante ans (1870-1914), l’Afrique passe de plus de 80 % de souveraineté africaine à plus de 90 % de domination coloniale européenne.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Citez trois territoires africains déjà contrôlés par des puissances européennes en 1870.',
        solution: 'L’Algérie (France), la Colonie du Cap (Grande-Bretagne) et les comptoirs côtiers du Sénégal ou d’Angola/Mozambique.'
      },
      {
        title: 'Exercice',
        statement: 'Nommez deux grands ensembles politiques souverains d’Afrique de l’Ouest vers 1870.',
        solution: 'L’Empire toucouleur (Ségou/Macina), le Califat de Sokoto, le Royaume d’Ashanti, le Dahomey ou le Cayor.'
      },
      {
        title: 'Exercice',
        statement: 'Quel événement majeur de 1869 en Égypte renforce l’intérêt stratégique britannique pour l’Afrique du Nord-Est ?',
        solution: 'L’inauguration du canal de Suez, route directe vers l’Inde.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'En 1870, quelle proportion approximative de l’Afrique échappe encore au contrôle européen ?',
        options: ['Environ 10 %', 'Plus de 80 %', 'Exactement 50 %', '0 %'],
        correctIndex: 1,
        explanation: 'La pénétration massive à l’intérieur des terres ne commence véritablement qu’après 1880.'
      },
      {
        title: 'Exercice',
        statement: 'En 1870, l’intérieur de l’Afrique centrale et australe est :',
        options: [
          'Totalement colonisé par l’Allemagne',
          'Essentiellement contrôlé par des royaumes et sociétés africaines souveraines',
          'Sous mandat de la SDN',
          'Désertique et inhabité'
        ],
        correctIndex: 1,
        explanation: 'Les puissances européennes se limitent alors à quelques points littoraux et au Cap.'
      },
      {
        title: 'Exercice',
        statement: 'Quel ouvrage inauguré en 1869 bouleverse la géopolitique vers l’océan Indien ?',
        options: ['Le canal de Panama', 'Le canal de Suez', 'Le barrage d’Assouan', 'Le port de Dakar'],
        correctIndex: 1,
        explanation: 'Le canal de Suez relie directement la Méditerranée à la mer Rouge.'
      },
      {
        title: 'Exercice',
        statement: 'Avant 1880, la présence portugaise en Afrique se concentrait surtout :',
        options: [
          'Au Sahara central',
          'Sur les côtes de l’Angola et du Mozambique',
          'En Égypte',
          'En Afrique du Sud boer'
        ],
        correctIndex: 1,
        explanation: 'Le Portugal tenait d’anciens comptoirs côtiers sans maîtriser l’arrière-pays.'
      }
    ],
    lexicon: [
      { term: 'Comptoir colonial', definition: 'Établissement commercial et militaire installé sur le littoral ou un fleuve sans contrôle de l’intérieur.' },
      { term: 'Souveraineté', definition: 'Pouvoir suprême d’un État qui ne dépend d’aucune autorité extérieure.' }
    ]
  },
  {
    id: '1ere-hist-06-conference-berlin',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 6,
    title: 'La Conférence de Berlin (1884-1885)',
    subtitle: 'Les règles diplomatiques du partage de l’Afrique',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer les rivalités franco-anglo-belges à l’origine de la conférence',
      'Connaître les principales clauses de l’Acte général de Berlin (26 février 1885)',
      'Mesurer les conséquences de Berlin sur l’accélération du partage colonial'
    ],
    memo: ['Réunie par Bismarck du 15 novembre 1884 au 26 février 1885 sans aucun représentant africain, la Conférence de Berlin fixe les règles de l’occupation effective et déclenche la course aux traités et aux conquêtes.'],
    sections: [
      {
        title: '1. Contexte et déroulement (nov. 1884 - fév. 1885)',
        paragraphs: ['Les tensions s’aiguisent au début des années 1880 autour du bassin du Congo (rivalité entre Léopold II de Belgique via Stanley et la France via Brazza) et de l’Égypte (occupée par les Britanniques en 1882). Le chancelier allemand Otto von Bismarck convoque 14 puissances occidentales (plus l’Empire ottoman) à Berlin pour éviter une guerre européenne et encadrer le partage.'],
        table: {
          headers: ['Clause majeure de l’Acte de Berlin', 'Signification concrète'],
          rows: [
            ['Liberté commerciale', 'Libre navigation et commerce dans les bassins du Congo et du Niger'],
            ['Reconnaissance de l’EIC', 'L’État Indépendant du Congo devient possession personnelle de Léopold II'],
            ['Principe de l’occupation effective', 'Pour revendiquer un littoral ou un territoire, il faut y exercer une autorité réelle et notifier les autres puissances'],
            ['Clause de la sphère d’influence (hinterland)', 'Le contrôle de la côte donne priorité sur l’arrière-pays']
          ]
        }
      },
      {
        title: '2. Conséquences : la ruée vers l’intérieur',
        paragraphs: ['Le principe d’occupation effective oblige chaque métropole à envoyer rapidement colonnes militaires et missions de délimitation pour devancer ses rivales (course au Niger, course au Tchad, crise de Fachoda en 1898 entre France et Angleterre). Les frontières sont tracées à la règle sur des cartes, morcelant peuples et royaumes.'],
        callouts: [{
          type: 'warning',
          title: 'Absence totale des Africains',
          body: 'Aucun souverain ou représentant africain ne fut invité à Berlin : le continent fut traité comme une « terra nullius » (terre sans maître) à partager.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quelles sont les dates exactes d’ouverture et de clôture de la Conférence de Berlin ?',
        solution: 'Du 15 novembre 1884 au 26 février 1885.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi le principe d’« occupation effective » accélère-t-il la conquête militaire ?',
        solution: 'Il ne suffit plus de planter un drapeau sur la côte : chaque puissance doit prouver sa présence administrative et militaire à l’intérieur sous peine de voir une rivale s’y installer.'
      },
      {
        title: 'Exercice',
        statement: 'Quel incident faillit déclencher une guerre franco-britannique au Soudan en 1898 ?',
        solution: 'La crise de Fachoda (rencontre entre la mission Marchand et les troupes de Kitchener).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Qui a convoqué et présidé la Conférence de Berlin (1884-1885) ?',
        options: ['Jules Ferry', 'Le chancelier allemand Otto von Bismarck', 'La reine Victoria', 'Léopold II'],
        correctIndex: 1,
        explanation: 'Bismarck arbitre les rivalités coloniales tout en obtenant la reconnaissance des possessions allemandes.'
      },
      {
        title: 'Exercice',
        statement: 'Combien de dirigeants africains participaient à la Conférence de Berlin ?',
        options: ['Aucun', 'Trois', 'Douze', 'Vingt'],
        correctIndex: 0,
        explanation: 'La conférence réunit uniquement des puissances européennes, les États-Unis et l’Empire ottoman.'
      },
      {
        title: 'Exercice',
        statement: 'Le principe d’occupation effective oblige les puissances à :',
        options: [
          'Libérer immédiatement leurs colonies',
          'Établir une autorité réelle sur les territoires revendiqués et le notifier',
          'Payer un tribut à l’Éthiopie',
          'Interdire le commerce sur le Niger'
        ],
        correctIndex: 1,
        explanation: 'Il met fin aux revendications purement théoriques sur carte.'
      },
      {
        title: 'Exercice',
        statement: 'Quel territoire est reconnu à titre personnel au roi Léopold II de Belgique en 1885 ?',
        options: ['Le Sénégal', 'L’État Indépendant du Congo', 'Le Kenya', 'Le Maroc'],
        correctIndex: 1,
        explanation: 'Léopold II exploite ensuite le Congo comme propriété personnelle avant de le céder à l’État belge en 1908.'
      }
    ],
    lexicon: [
      { term: 'Occupation effective', definition: 'Principe de Berlin exigeant présence administrative, traités et force armée pour valider une annexion.' },
      { term: 'Hinterland', definition: 'Arrière-pays situé derrière une zone côtière revendiqué par une puissance coloniale.' }
    ]
  },
  {
    id: '1ere-hist-07-carte-afrique-1914',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 7,
    title: 'La carte politique de l’Afrique en 1914',
    subtitle: 'Un continent presque entièrement partagé entre sept puissances',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Identifier les empires coloniaux en Afrique à la veille de la Première Guerre mondiale',
      'Repérer les deux seuls États africains restés indépendants en 1914',
      'Comprendre les conséquences géopolitiques des frontières coloniales'
    ],
    memo: ['En 1914, toute l’Afrique est colonisée à l’exception de deux États : l’Éthiopie (qui a battu l’Italie à Adoua en 1896) et le Liberia. Royaume-Uni et France détiennent les deux plus vastes empires.'],
    sections: [
      {
        title: '1. La répartition des empires coloniaux en 1914',
        paragraphs: ['Sept puissances européennes se partagent le continent. L’Empire britannique relie Le Caire au Cap (sauf l’Afrique orientale allemande avant 1918) et contrôle le Nigeria et la Côte de l’Or. La France forme un bloc compact du Maghreb à l’AOF (dont le Sénégal) et l’AEF, plus Madagascar.'],
        table: {
          headers: ['Puissance coloniale', 'Principales colonies africaines en 1914'],
          rows: [
            ['Royaume-Uni', 'Égypte, Soudan, Nigeria, Gold Coast, Sierra Leone, Kenya, Ouganda, Rhodésies, Union sud-africaine'],
            ['France', 'Algérie, Tunisie, Maroc (1912), AOF (8 territoires dont Sénégal), AEF (4 territoires), Madagascar'],
            ['Allemagne', 'Togo, Cameroun, Sud-Ouest africain (Namibie), Afrique orientale allemande (Tanganyika)'],
            ['Belgique / Portugal / Italie / Espagne', 'Congo belge ; Angola, Mozambique, Guinée-Bissau ; Libye, Érythrée, Somalie ; Maroc espagnol, Guinée équatoriale']
          ]
        }
      },
      {
        title: '2. Les deux exceptions : Éthiopie et Liberia',
        paragraphs: ['L’Éthiopie de Ménélik II sauvegarde son indépendance en écrasant l’armée italienne à la bataille d’Adoua le 1er mars 1896. Le Liberia, fondé au XIXe siècle pour des esclaves affranchis venus des États-Unis, reste officiellement indépendant sous protection diplomatique américaine.'],
        callouts: [{
          type: 'tip',
          title: 'Fédérations françaises : AOF et AEF',
          body: 'Dakar devient la capitale de l’Afrique Occidentale Française (AOF), créée en 1895 et regroupant Sénégal, Mauritanie, Soudan français (Mali), Guinée, Côte d’Ivoire, Haute-Volta, Niger et Dahomey.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quels sont les deux seuls pays d’Afrique restés indépendants en 1914 ?',
        solution: 'L’Éthiopie et le Liberia.'
      },
      {
        title: 'Exercice',
        statement: 'Citez les quatre colonies allemandes en Afrique avant la Première Guerre mondiale.',
        solution: 'Togo, Cameroun, Sud-Ouest africain (Namibie) et Afrique orientale allemande (Tanganyika/Rwanda-Urundi).'
      },
      {
        title: 'Exercice',
        statement: 'Quelle ville était le siège du Gouverneur général de l’AOF ?',
        solution: 'Dakar (transféré de Saint-Louis à Dakar en 1902).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle bataille de 1896 a permis à l’Éthiopie de préserver son indépendance face à l’Italie ?',
        options: ['Fachoda', 'Adoua', 'Omdurman', 'Dakar'],
        correctIndex: 1,
        explanation: 'L’empereur Ménélik II remporte une victoire décisive à Adoua le 1er mars 1896.'
      },
      {
        title: 'Exercice',
        statement: 'En 1914, les deux plus grands empires coloniaux en Afrique sont détenus par :',
        options: [
          'L’Espagne et le Portugal',
          'Le Royaume-Uni et la France',
          'L’Italie et la Belgique',
          'L’Allemagne et les Pays-Bas'
        ],
        correctIndex: 1,
        explanation: 'Ils contrôlent à eux deux près des deux tiers du continent.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle colonie portugaise bordait le sud du Sénégal en 1914 ?',
        options: ['La Guinée-Bissau (Guinée portugaise)', 'Le Togo', 'Le Ghana', 'La Namibie'],
        correctIndex: 0,
        explanation: 'La Guinée-Bissau est restée colonie portugaise jusqu’en 1974.'
      },
      {
        title: 'Exercice',
        statement: 'Quel territoire africain fut placé sous protectorat français en 1912 ?',
        options: ['L’Égypte', 'Le Maroc', 'Le Kenya', 'L’Angola'],
        correctIndex: 1,
        explanation: 'Le traité de Fès (1912) instaure le protectorat français sur la majeure partie du Maroc.'
      }
    ],
    lexicon: [
      { term: 'AOF', definition: 'Afrique Occidentale Française : fédération de huit colonies d’Afrique de l’Ouest administrée depuis Dakar.' },
      { term: 'Protectorat', definition: 'Régime où un État conserve formellement son souverain local mais cède sa défense, sa diplomatie et son administration réelle à la puissance tutélaire.' }
    ]
  },
  {
    id: '1ere-hist-08-resistances-africaines',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 8,
    title: 'Les résistances africaines à la conquête coloniale',
    subtitle: 'Formes armées, diplomatiques et culturelles face à l’invasion',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer les formes de résistance (armée, diplomatique, religieuse/culturelle)',
      'Connaître les grandes figures de la résistance africaine (Samory, Béhanzin, Rabah, Ménélik II, Chaka/Zoulous)',
      'Expliquer les causes de la défaite militaire de la plupart des résistances'
    ],
    memo: ['Loin d’accepter passivement la colonisation, les peuples et souverains africains ont mené des résistances longues et variées (armées, diplomatiques, culturelles) qui ont souvent duré plus de vingt ans.'],
    sections: [
      {
        title: '1. Typologie des résistances africaines',
        paragraphs: ['La résistance prit plusieurs visages : résistance militaire ouverte (Samory Touré pendant 16 ans, Béhanzin au Dahomey, Prempeh en Ashanti, Ahmadou Tall, Rabah au Tchad, Mahdi au Soudan), résistance diplomatique (traités tactiques pour gagner du temps ou diviser les rivaux, comme Ménélik II), et résistance culturelle, passive ou religieuse (refus de l’impôt, boycotts, mouvements maraboutiques et prophétiques).'],
        table: {
          headers: ['Figure / Peuple', 'Région', 'Forme et durée de résistance'],
          rows: [
            ['Samory Touré', 'Guinée / Mali / Côte d’Ivoire', 'Armée mobile organisée (sofas), ateliers d’armement, terre brûlée (1882-1898)'],
            ['Béhanzin', 'Royaume du Dahomey (Bénin)', 'Résistance militaire avec le corps d’élite des Amazones (1890-1894)'],
            ['Al-Mahdi (Soudan)', 'Soudan nilotique', 'État théocratique résistant aux Britanniques (1881-1898, prise de Khartoum 1885)'],
            ['Maji-Maji', 'Afrique orientale allemande', 'Insurrection populaire unissant plusieurs peuples (1905-1907)']
          ]
        }
      },
      {
        title: '2. Pourquoi la conquête l’a-t-elle emporté ?',
        paragraphs: ['Malgré leur courage et leur sens tactique, la majorité des résistances échouent face à la supériorité technologique européenne (artillerie, mitrailleuses), aux divisions internes entre États africains exploitées par la politique du « diviser pour régner », et aux ravages économiques des guerres prolongées.'],
        callouts: [{
          type: 'note',
          title: 'Exception éthiopienne',
          body: 'Unie derrière Ménélik II et dotée d’armes modernes achetées en Europe, l’Éthiopie inflige à l’Italie une défaite historique à Adoua (1896).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Comment Samory Touré parvint-il à résister à l’armée française pendant seize ans ?',
        solution: 'Par une armée disciplinée (les sofas), des forges fabriquant et réparant des fusils, la mobilité et la tactique de la terre brûlée.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux causes principales expliquant l’échec militaire de nombreuses résistances africaines.',
        solution: 'L’inégalité d’armement (mitrailleuses/canons européens) et les rivalités entre royaumes africains exploitées par les colonisateurs.'
      },
      {
        title: 'Exercice',
        statement: 'Donnez un exemple de résistance non armée ou passive face à l’ordre colonial.',
        solution: 'Le refus de payer l’impôt de capitation, l’exode vers des zones voisines ou le maintien des écoles et confréries traditionnelles.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Qui dirigea le royaume du Dahomey face à l’expédition française de Dodds (1890-1894) ?',
        options: ['Samory Touré', 'Le roi Béhanzin', 'Ménélik II', 'Rabah'],
        correctIndex: 1,
        explanation: 'Béhanzin défendit Abomey avec ses troupes dont les célèbres Amazones avant d’être déporté.'
      },
      {
        title: 'Exercice',
        statement: 'La tactique de la « terre brûlée » employée par Samory Touré consistait à :',
        options: [
          'Construire des usines d’acier',
          'Détruire récoltes et villages en se repliant pour priver l’ennemi de ravitaillement',
          'Signer la reddition immédiate',
          'Naviguer vers l’Europe'
        ],
        correctIndex: 1,
        explanation: 'Elle compliquait l’avancée des colonnes françaises mais épuisait aussi les populations.'
      },
      {
        title: 'Exercice',
        statement: 'Qu’est-ce que l’impôt de capitation ?',
        options: [
          'Un impôt par tête exigé en monnaie coloniale pour contraindre au travail salarié ou aux cultures d’exportation',
          'Une prime versée aux chefs résistants',
          'Une taxe sur les usines de Londres',
          'Un don volontaire'
        ],
        correctIndex: 0,
        explanation: 'Il servait à financer la colonie et à monétariser de force les campagnes.'
      },
      {
        title: 'Exercice',
        statement: 'La révolte des Maji-Maji (1905-1907) eut lieu contre :',
        options: ['La colonisation portugaise', 'La colonisation allemande en Tanzanie actuelle', 'La colonisation belge', 'La colonisation italienne'],
        correctIndex: 1,
        explanation: 'Elle fut provoquée notamment par le travail forcé dans les plantations de coton.'
      }
    ],
    lexicon: [
      { term: 'Sofas', definition: 'Soldats de l’armée de métier organisée par Samory Touré.' },
      { term: 'Résistance passive', definition: 'Opposition sans armes à l’ordre colonial (refus d’impôt, grève, boycottage, repli culturel).' }
    ]
  },
  {
    id: '1ere-hist-09-resistances-senegal',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 9,
    title: 'Résistances au Sénégal et en Afrique de l’Ouest',
    subtitle: 'Lat Dior, Alboury Ndiaye, Maba Diakhou, Cheikh Ahmadou Bamba, Aline Sitoé Diatta',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Connaître les figures majeures de la résistance armée au Sénégal (Lat Dior, Alboury Ndiaye, Maba Diakhou Bâ, Mamadou Lamine Dramé)',
      'Comprendre les résistances spirituelles et populaires (Cheikh Ahmadou Bamba, El Hadj Malick Sy, Aline Sitoé Diatta)',
      'Situer les batailles et événements clés (Dekheulé, Paos Koto, Casamance)'
    ],
    memo: ['Au Sénégal, la résistance fut d’abord militaire et royale (Lat Dior contre le chemin de fer Dakar-Saint-Louis, Alboury Ndiaye, Maba Diakhou, Mamadou Lamine Dramé), puis spirituelle et populaire (Cheikh Ahmadou Bamba, Aline Sitoé Diatta).'],
    sections: [
      {
        title: '1. Les résistances armées et royales',
        paragraphs: ['Le gouverneur Faidherbe puis ses successeurs se heurtent à une opposition tenace : Maba Diakhou Bâ dans le Rip (bataille de Paos Koto en 1865), Mamadou Lamine Dramé en Haute-Gambie (1885-1887), Alboury Ndiaye dernier bourba du Djolof qui refuse la soumission et rejoint Ahmadou Tall, et surtout Lat Dior Diop, damel du Cayor. D’abord opposé à la construction du chemin de fer Dakar-Saint-Louis qu’il voit comme l’instrument de perte de sa souveraineté, Lat Dior tombe les armes à la main à Dekheulé le 27 octobre 1886.'],
        table: {
          headers: ['Figure', 'Territoire / Mouvement', 'Action marquante'],
          rows: [
            ['Lat Dior Diop', 'Cayor', 'Refus du rail Dakar-Saint-Louis ; mort au combat à Dekheulé (1886)'],
            ['Alboury Ndiaye', 'Djolof', 'Refus de soumission ; exil combattant vers Ségou et le Niger'],
            ['Maba Diakhou Bâ', 'Rip / Saloum', 'Résistance armée et religieuse (1861-1867)'],
            ['Mamadou Lamine Dramé', 'Boundou / Sénégal oriental', 'Soulèvement contre l’occupation française (1885-1887)'],
            ['Cheikh Ahmadou Bamba', 'Mouridisme (Baol)', 'Résistance pacifique, culturelle et spirituelle (exils au Gabon 1895-1902 et Mauritanie)'],
            ['Aline Sitoé Diatta', 'Casamance (Kabrousse)', 'Refus des réquisitions de riz et de l’impôt (1942), déportée à Tombouctou']
          ]
        }
      },
      {
        title: '2. Résistances spirituelles et populaires',
        paragraphs: ['Après la défaite militaire des royaumes, la société sénégalaise préserve son identité à travers les confréries musulmanes (Cheikh Ahmadou Bamba, El Hadj Malick Sy, Bou Kounta) qui reconstruisent le tissu social et économique autour du travail et de l’éducation islamique. En Casamance, durant la Seconde Guerre mondiale (1942), Aline Sitoé Diatta mobilise les paysans contre les réquisitions coloniales de riz et de bétail.'],
        callouts: [{
          type: 'tip',
          title: 'Dekheulé (27 octobre 1886)',
          body: 'La mort de Lat Dior à Dekheulé marque symboliquement la fin des grandes résistances royales armées dans le Sénégal septentrional et central.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pourquoi Lat Dior s’opposa-t-il farouchement à la construction du chemin de fer Dakar-Saint-Louis à travers le Cayor ?',
        solution: 'Il comprit que la voie ferrée permettrait le déploiement rapide des troupes coloniales et mettrait fin à l’indépendance du Cayor.'
      },
      {
        title: 'Exercice',
        statement: 'En quoi la résistance de Cheikh Ahmadou Bamba diffère-t-elle de celle de Lat Dior ?',
        solution: 'C’est une résistance pacifique, spirituelle et culturelle visant à préserver l’âme, la foi et l’autonomie morale des populations face à l’assimilation.'
      },
      {
        title: 'Exercice',
        statement: 'Quel fut le motif de la lutte menée par Aline Sitoé Diatta en Casamance en 1942 ?',
        solution: 'Le refus des réquisitions forcées de riz, de bétail et d’hommes imposées par l’administration coloniale de Vichy.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Où et quand Lat Dior Diop est-il tombé au combat ?',
        options: ['À Paos Koto en 1865', 'À Dekheulé le 27 octobre 1886', 'À Adoua en 1896', 'À Dakar en 1944'],
        correctIndex: 1,
        explanation: 'Lat Dior choisit de mourir en combattant à Dekheulé plutôt que d’accepter la tutelle sur le Cayor.'
      },
      {
        title: 'Exercice',
        statement: 'Quel souverain du Djolof choisit l’exil pour poursuivre la lutte aux côtés d’Ahmadou Tall ?',
        options: ['Alboury Ndiaye', 'Béhanzin', 'Ménélik II', 'Blaise Diagne'],
        correctIndex: 0,
        explanation: 'Alboury Ndiaye quitte Yang-Yang en 1890 plutôt que de capituler.'
      },
      {
        title: 'Exercice',
        statement: 'Où Cheikh Ahmadou Bamba fut-il exilé par l’administration coloniale de 1895 à 1902 ?',
        options: ['En Algérie', 'Au Gabon (Mayombe)', 'À Madagascar', 'En Indochine'],
        correctIndex: 1,
        explanation: 'Craignant son influence croissante, l’administration l’exila sept ans au Gabon.'
      },
      {
        title: 'Exercice',
        statement: 'Aline Sitoé Diatta est une grande figure de la résistance :',
        options: ['En Casamance (1942)', 'Dans le Fouta Toro (1850)', 'Au Gabon', 'En Éthiopie'],
        correctIndex: 0,
        explanation: 'Prêtresse et leader diola de Kabrousse, elle appela à refuser les réquisitions coloniales.'
      }
    ],
    lexicon: [
      { term: 'Damel', definition: 'Titre porté par le souverain traditionnel du royaume du Cayor.' },
      { term: 'Bourba', definition: 'Titre du roi du Djolof.' }
    ]
  },
  {
    id: '1ere-hist-10-imperialisme-asie',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 10,
    title: 'L’impérialisme en Asie et le modèle japonais',
    subtitle: 'Inde britannique, Chine semi-colonisée, Indochine et ère Meiji',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Décrire la domination coloniale en Inde (Raj britannique) et en Indochine française',
      'Expliquer le dépeçage économique de la Chine (guerres de l’opium, traités inégaux)',
      'Analyser la modernisation réussie du Japon sous l’ère Meiji (1868-1912)'
    ],
    memo: ['À la différence de l’Afrique, l’impérialisme en Asie touche de vieux empires peuplés : l’Inde devient colonie britannique, la Chine une semi-colonie soumise aux traités inégaux, tandis que le Japon (Meiji) se modernise pour devenir lui-même une puissance impérialiste.'],
    sections: [
      {
        title: '1. Inde, Indochine et Chine des « traités inégaux »',
        paragraphs: ['Après la révolte des Cipayes (1857), la Couronne britannique administre directement l’Inde, « joyau de l’Empire ». La France conquiert progressivement l’Indochine (1858-1887). Quant à la Chine des Qing, vaincue lors des guerres de l’opium (1839-1842, 1856-1860), elle doit céder Hong Kong, ouvrir ses ports et accepter des zones d’influence occidentales et japonaises sans être formellement annexée.'],
        table: {
          headers: ['Pays asiatique', 'Statut face à l’impérialisme', 'Réaction / Tournant'],
          rows: [
            ['Inde', 'Colonie britannique directe (1858)', 'Naissance du Congrès national indien (1885)'],
            ['Indochine', 'Colonie / protectorats français (1887)', 'Mouvements nationalistes dès le début du XXe s.'],
            ['Chine', 'Semi-colonie (traités inégaux, concessions)', 'Révolte des Boxers (1900), Révolution de 1911'],
            ['Japon', 'Souveraineté préservée', 'Révolution Meiji (1868) : industrialisation et armée moderne']
          ]
        }
      },
      {
        title: '2. L’exception japonaise : l’ère Meiji (1868-1912)',
        paragraphs: ['Contraint de s’ouvrir au commerce américain en 1853 (commodore Perry), le Japon évite la colonisation en renversant le shogunat en 1868 : l’empereur Mutsuhito lance l’ère Meiji (« gouvernement éclairé »). En adoptant les techniques occidentales (éducation, industrie, chemins de fer, armée), le Japon bat la Chine (1895) puis la Russie (1905), devenant la première puissance moderne non-occidentale.'],
        callouts: [{
          type: 'tip',
          title: 'Choc mondial de 1905',
          body: 'La victoire du Japon sur la Russie tsariste en 1905 prouve aux peuples colonisés qu’une puissance européenne n’est pas invincible.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pourquoi qualifie-t-on la Chine du XIXe siècle de « semi-colonie » plutôt que de colonie ?',
        solution: 'Parce que l’empereur et l’État chinois subsistent officiellement, mais les puissances étrangères imposent des concessions portuaires, des droits de douane bas et l’extraterritorialité par des traités inégaux.'
      },
      {
        title: 'Exercice',
        statement: 'Quelles réformes majeures expliquent la réussite de l’ère Meiji au Japon ?',
        solution: 'Abolition de la féodalité, scolarisation massive, industrialisation soutenue par l’État (zaibatsu) et modernisation de l’armée.'
      },
      {
        title: 'Exercice',
        statement: 'Quel impact psychologique eut la victoire japonaise de 1905 sur les mouvements anticoloniaux ?',
        solution: 'Elle brisa le mythe de l’invincibilité des puissances européennes.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’ère Meiji débute au Japon en :',
        options: ['1789', '1868', '1914', '1945'],
        correctIndex: 1,
        explanation: 'La restauration Meiji de 1868 lance la modernisation rapide du Japon.'
      },
      {
        title: 'Exercice',
        statement: 'À la suite de la guerre de l’opium (1842, traité de Nankin), la Chine cède aux Britanniques :',
        options: ['Pékin', 'Hong Kong', 'Tokyo', 'Saïgon'],
        correctIndex: 1,
        explanation: 'Hong Kong reste britannique jusqu’en 1997.'
      },
      {
        title: 'Exercice',
        statement: 'Quel événement pousse la Couronne britannique à gouverner directement l’Inde en 1858 ?',
        options: ['La révolte des Cipayes (1857)', 'La révolution russe', 'La crise de 1929', 'La guerre de Sécession'],
        correctIndex: 0,
        explanation: 'La Compagnie des Indes orientales est dissoute après le soulèvement de 1857.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle puissance européenne le Japon bat-il militairement en 1904-1905 ?',
        options: ['La France', 'La Russie', 'L’Espagne', 'Le Portugal'],
        correctIndex: 1,
        explanation: 'Le Japon l’emporte en Mandchourie et à Tsushima (1905).'
      }
    ],
    lexicon: [
      { term: 'Traités inégaux', definition: 'Accords imposés par la force à la Chine (et d’abord au Japon), accordant privilèges commerciaux et concessions aux puissances étrangères.' },
      { term: 'Ère Meiji', definition: 'Période de modernisation accélérée du Japon (1868-1912) sous l’empereur Mutsuhito.' }
    ]
  },
  {
    id: '1ere-hist-11-imperialisme-amerique',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 11,
    title: 'L’impérialisme en Amérique latine et dans les Caraïbes',
    subtitle: 'Doctrine Monroe, diplomatie du dollar et Big Stick américain',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer l’évolution de la doctrine Monroe (1823) vers le corollaire Roosevelt (1904)',
      'Analyser les méthodes de l’impérialisme américain (guerre de 1898, canal de Panama, diplomatie du dollar)',
      'Comprendre la dépendance économique de l’Amérique latine'
    ],
    memo: ['Dès la fin du XIXe siècle, les États-Unis transforment la doctrine Monroe (« l’Amérique aux Américains ») en droit d’ingérence (« Big Stick » et diplomatie du dollar) sur l’Amérique centrale et les Caraïbes.'],
    sections: [
      {
        title: '1. De la doctrine Monroe au « Big Stick »',
        paragraphs: ['Énoncée en 1823 pour empêcher le retour des puissances européennes en Amérique, la doctrine Monroe est réinterprétée en 1904 par Theodore Roosevelt : les États-Unis s’arrogent un pouvoir de « police internationale » dans l’hémisphère occidental (« Parler doucement tout en portant un gros bâton », Big Stick).'],
        table: {
          headers: ['Étape / Méthode', 'Date / Zone', 'Portée'],
          rows: [
            ['Guerre hispano-américaine', '1898 (Cuba, Porto Rico)', 'Fin de l’empire espagnol ; Cuba sous tutelle (amendement Platt), Porto Rico annexé'],
            ['Canal de Panama', '1903-1914', 'Soutien à la sécession du Panama et contrôle américain de la zone du canal'],
            ['Diplomatie du dollar', 'Début XXe s. (Taft)', 'Contrôle des douanes, banques, plantations (United Fruit) et chemins de fer']
          ]
        }
      },
      {
        title: '2. Une domination surtout économique et stratégique',
        paragraphs: ['Contrairement à l’Afrique colonisée directement, les États d’Amérique latine restent juridiquement indépendants mais subissent une forte dépendance financière et agricole (« républiques bananières » en Amérique centrale) ainsi que des interventions militaires répétées des Marines américains (Nicaragua, Haïti, République dominicaine).'],
        callouts: [{
          type: 'note',
          title: 'Canal de Panama (1914)',
          body: 'Reliant l’Atlantique au Pacifique, le canal de Panama offre aux États-Unis un atout stratégique et commercial majeur.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Comment le corollaire Roosevelt de 1904 détourne-t-il l’esprit initial de la doctrine Monroe (1823) ?',
        solution: 'Initialement défensive contre l’Europe, elle devient un prétexte pour légitimer les interventions militaires et financières des États-Unis en Amérique latine.'
      },
      {
        title: 'Exercice',
        statement: 'Que désigne la « diplomatie du dollar » ?',
        solution: 'L’usage des investissements, prêts bancaires et grandes firmes américaines pour assurer l’influence politique des États-Unis à l’étranger.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle conséquence la guerre de 1898 a-t-elle eue sur Cuba et Porto Rico ?',
        solution: 'L’Espagne perd ses colonies ; Porto Rico passe sous contrôle américain et Cuba devient un quasi-protectorat (amendement Platt).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La formule « Parler doucement mais porter un gros bâton » (Big Stick) est associée à :',
        options: ['Theodore Roosevelt', 'Otto von Bismarck', 'Jules Ferry', 'Lénine'],
        correctIndex: 0,
        explanation: 'Theodore Roosevelt illustre ainsi la politique interventionniste américaine en Amérique latine.'
      },
      {
        title: 'Exercice',
        statement: 'Inauguré en 1914 sous contrôle américain, le canal de Panama relie :',
        options: [
          'La mer Rouge à la Méditerranée',
          'L’océan Atlantique à l’océan Pacifique',
          'Le Nil au Niger',
          'La mer Noire à la Baltique'
        ],
        correctIndex: 1,
        explanation: 'Il évite le long contournement du cap Horn à la pointe sud de l’Amérique.'
      },
      {
        title: 'Exercice',
        statement: 'Contrairement à l’Afrique en 1914, la plupart des pays d’Amérique latine étaient :',
        options: [
          'Politiquement indépendants mais économiquement dépendants',
          'Colonies allemandes',
          'Rattachés au Japon',
          'Inhabités'
        ],
        correctIndex: 0,
        explanation: 'Ils avaient conquis leur indépendance politique au début du XIXe siècle.'
      },
      {
        title: 'Exercice',
        statement: 'En 1898, les États-Unis entrent en guerre contre ___ et prennent pied aux Caraïbes et aux Philippines :',
        options: ['L’Espagne', 'La France', 'L’Allemagne', 'Le Portugal'],
        correctIndex: 0,
        explanation: 'La guerre hispano-américaine marque l’entrée des États-Unis parmi les puissances impériales.'
      }
    ],
    lexicon: [
      { term: 'Doctrine Monroe', definition: 'Principe formulé en 1823 refusant toute nouvelle colonisation européenne sur le continent américain.' },
      { term: 'Diplomatie du dollar', definition: 'Politique d’influence reposant sur les capitaux et investissements américains à l’étranger.' }
    ]
  }
];
