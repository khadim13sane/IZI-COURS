export const LESSONS_TLE_HISTOIRE_PART1 = [
  {
    id: 'tle-hist-01-consequences-2nde-gm',
    classId: 'terminale',
    subjectId: 'histoire',
    series: 'L, S',
    title: 'Les conséquences de la Seconde Guerre mondiale et les règlements du conflit',
    subtitle: 'Bilan humain et moral, conférences de Yalta/Potsdam et création de l’ONU',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Mesurer le bilan humain, matériel et moral (Nuremberg) de la Seconde Guerre mondiale',
      'Expliquer les décisions des conférences de Yalta et Potsdam (1945)',
      'Décrire la naissance, les organes et les missions de l’ONU (San Francisco, 1945)'
    ],
    memo: [
      'Avec 50 à 60 millions de morts et l’Europe ruinée, 1945 consacre deux superpuissances : les États-Unis et l’URSS. Yalta et Potsdam décident du sort de l’Allemagne (4 zones) et la Charte de San Francisco fonde l’ONU le 26 juin 1945.'
    ],
    sections: [
      {
        id: 'sec-tle-hist-01-1',
        title: '1. Bilan du conflit et règlements diplomatiques',
        paragraphs: [
          'La guerre laisse un traumatisme moral profond (découverte des camps d’extermination nazis, Hiroshima/Nagasaki, procès de Nuremberg jugeant les crimes contre l’humanité). Sur le plan économique, l’Europe est exsangue tandis que les États-Unis (accords de Bretton Woods, 1944 : dollar, FMI, BIRD) dominent l’économie mondiale.',
          'À Yalta (février 1945, Roosevelt, Churchill, Staline) puis Potsdam (juillet-août 1945, Truman, Attlee, Staline), les Alliés décident la dénazification, la démilitarisation et le partage de l’Allemagne et de Berlin en quatre zones d’occupation (américaine, britannique, française, soviétique).'
        ],
        table: {
          headers: ['Organe de l’ONU (1945)', 'Composition & Rôle'],
          rows: [
            ['Assemblée générale', 'Tous les États membres (1 État = 1 voix) ; vote des résolutions non contraignantes'],
            ['Conseil de sécurité', '15 membres dont 5 permanents avec droit de veto (USA, URSS/Russie, R.-U., France, Chine) ; maintien de la paix'],
            ['Secrétariat général & CIJ', 'Administration (New York) / Cour internationale de justice (La Haye)'],
            ['Institutions spécialisées', 'UNESCO, OMS, FAO, UNICEF, HCR']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-hist-01-1',
        title: 'Exercice 1 : Droit de veto',
        statement: 'Citez les cinq membres permanents du Conseil de sécurité de l’ONU et expliquez pourquoi le veto a souvent paralysé l’ONU.',
        solution: 'États-Unis, URSS (puis Russie), Royaume-Uni, France et Chine. Dès que deux Grands s’opposent (Guerre froide), le veto d’un seul permanent bloque toute décision.'
      },
      {
        id: 'ex-tle-hist-01-2',
        title: 'Exercice 2 : Yalta vs Potsdam',
        statement: 'Quelle évolution politique sépare la conférence de Yalta (fév. 1945) de celle de Potsdam (juil. 1945) ?',
        solution: 'À Potsdam, Roosevelt et Churchill sont remplacés par Truman (plus ferme avec l’arme atomique) et Attlee ; la méfiance s’installe déjà face à l’avancée soviétique en Europe de l’Est.'
      },
      {
        id: 'ex-tle-hist-01-3',
        title: 'Exercice 3 : Bretton Woods',
        statement: 'Quelles institutions financières naissent des accords de Bretton Woods en 1944 ?',
        solution: 'Le Fonds Monétaire International (FMI) et la Banque mondiale (BIRD), avec un système monétaire centré sur le dollar convertible en or.'
      }
    ],
    quiz: [
      {
        question: 'Dans quelle ville la Charte des Nations unies (ONU) est-elle signée le 26 juin 1945 ?',
        options: ['Genève', 'San Francisco', 'Yalta', 'Paris'],
        correctIndex: 1,
        explanation: '50 États fondateurs signent la Charte à San Francisco.'
      },
      {
        question: 'Combien de membres permanents disposent du droit de veto au Conseil de sécurité de l’ONU ?',
        options: ['3', '5', '10', '15'],
        correctIndex: 1,
        explanation: 'Les cinq vainqueurs principaux : USA, URSS/Russie, Royaume-Uni, France, Chine.'
      },
      {
        question: 'Le procès de Nuremberg (1945-1946) innove juridiquement en jugeant la notion de :',
        options: ['Droit de veto', 'Crime contre l’humanité', 'Tarif extérieur commun', 'Mandat colonial'],
        correctIndex: 1,
        explanation: 'Pour la première fois, des dirigeants sont jugés individuellement pour génocide et crimes contre l’humanité.'
      },
      {
        question: 'À l’issue de la guerre en 1945, l’Allemagne et Berlin sont divisées en :',
        options: ['Deux zones', 'Quatre zones d’occupation (USA, URSS, R.-U., France)', 'Six zones', 'Un État neutre unique'],
        correctIndex: 1,
        explanation: 'La France obtient une zone grâce à l’action du général de Gaulle.'
      }
    ],
    lexicon: [
      { term: 'Droit de veto', definition: 'Prérogative des 5 membres permanents du Conseil de sécurité leur permettant de bloquer toute résolution par un vote négatif.' },
      { term: 'Superpuissance', definition: 'État disposant d’une suprématie mondiale à la fois militaire, économique, diplomatique et culturelle.' }
    ]
  },
  {
    id: 'tle-hist-02-relations-est-ouest',
    classId: 'terminale',
    subjectId: 'histoire',
    series: 'L, S',
    title: 'Les relations Est-Ouest : la Guerre froide (1947-1991)',
    subtitle: 'Bipolarisation, grandes crises, coexistence pacifique et chute du bloc de l’Est',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer la rupture de 1947 (doctrines Truman et Jdanov, Plan Marshall)',
      'Analyser les crises majeures (blocus de Berlin, Corée, Mur de Berlin, Cuba 1962)',
      'Retracer la détente, la reprise des tensions puis l’effondrement de l’URSS (1989-1991)'
    ],
    memo: [
      'La Guerre froide oppose de 1947 à 1991 le bloc occidental (États-Unis, OTAN) au bloc soviétique (URSS, Pacte de Varsovie) sans affrontement militaire direct (dissuasion nucléaire), mais via des crises périphériques et une course aux armements et à l’espace.'
    ],
    sections: [
      {
        id: 'sec-tle-hist-02-1',
        title: '1. Formation des blocs et grandes crises (1947-1962)',
        paragraphs: [
          'En 1947, le président américain Harry Truman propose d’endiguer le communisme (containment) et lance le Plan Marshall d’aide économique à l’Europe ; l’URSS réplique par la doctrine Jdanov (Kominform) et impose des démocraties populaires en Europe de l’Est.'
        ],
        table: {
          headers: ['Période / Crise', 'Dates', 'Faits marquants'],
          rows: [
            ['1er blocus de Berlin', '1948-1949', 'Pont aérien allié ; naissance des deux Allemagnes (RFA et RDA en 1949)'],
            ['Guerre de Corée', '1950-1953', 'Premier conflit armé périphérique ; maintien du partage au 38e parallèle'],
            ['Mur de Berlin', '13 août 1961', '« Mur de la honte » érigé par la RDA pour stopper l’exode vers l’Ouest'],
            ['Crise des missiles de Cuba', 'Octobre 1962', 'Apogée de la menace nucléaire (Kennedy vs Khrouchtchev) → téléphone rouge & Détente']
          ]
        }
      },
      {
        id: 'sec-tle-hist-02-2',
        title: '2. Détente, guerre fraîche et fin de l’URSS (1963-1991)',
        paragraphs: [
          'Après Cuba s’ouvre la Détente (accords SALT, Conférence d’Helsinki 1975), interrompue fin années 1970 (euromissiles, invasion soviétique de l’Afghanistan en 1979, guerre des étoiles de Reagan). Incapable de soutenir la course économique et militaire, Mikhaïl Gorbatchev lance en 1985 la Perestroïka et la Glasnost, qui mènent à la chute du Mur de Berlin (9 novembre 1989) et à la dissolution de l’URSS (décembre 1991).'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Équilibre de la terreur',
          body: 'La possession de l’arme nucléaire par les deux Grands (URSS dès 1949) rend une guerre directe suicidaire et explique que le conflit reste « froid ».'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-hist-02-1',
        title: 'Exercice 1 : 1947, année de rupture',
        statement: 'Comparez la doctrine Truman (mars 1947) et la doctrine Jdanov (septembre 1947).',
        solution: 'Truman prône l’endiguement du communisme et l’aide économique (Plan Marshall) ; Jdanov divise le monde en deux camps (« impérialiste » américain et « anti-impérialiste » soviétique).'
      },
      {
        id: 'ex-tle-hist-02-2',
        title: 'Exercice 2 : Crise de Cuba (1962)',
        statement: 'Pourquoi la crise de Cuba marque-t-elle à la fois le point culminant du danger nucléaire et le début de la Détente ?',
        solution: 'Le monde frôle la guerre atomique en octobre 1962 ; effrayés, Kennedy et Khrouchtchev négocient le retrait des missiles et installent le « téléphone rouge » pour dialoguer.'
      },
      {
        id: 'ex-tle-hist-02-3',
        title: 'Exercice 3 : 1989-1991',
        statement: 'Citez les deux réformes lancées par Mikhaïl Gorbatchev à partir de 1985 et leur conséquence sur le bloc de l’Est.',
        solution: 'La Perestroïka (restructuration économique) et la Glasnost (transparence politique), qui libèrent les peuples d’Europe de l’Est (chute du Mur 1989) puis disloquent l’URSS en 1991.'
      }
    ],
    quiz: [
      {
        question: 'Quelle alliance militaire occidentale est créée en 1949 face à la menace soviétique ?',
        options: ['Le Pacte de Varsovie', 'L’OTAN', 'Le Kominform', 'La SDN'],
        correctIndex: 1,
        explanation: 'L’OTAN (1949) précède le Pacte de Varsovie (1955).'
      },
      {
        question: 'En quelle année est construit le Mur de Berlin ?',
        options: ['1949', '1961', '1975', '1989'],
        correctIndex: 1,
        explanation: 'Érigé dans la nuit du 12 au 13 août 1961, détruit le 9 novembre 1989.'
      },
      {
        question: 'La politique américaine visant à empêcher l’expansion du communisme hors de sa zone s’appelle :',
        options: ['La Glasnost', 'Le containment (endiguement)', 'L’Anschluss', 'La Perestroïka'],
        correctIndex: 1,
        explanation: 'Formulée par George Kennan et appliquée par Truman.'
      },
      {
        question: 'La Guerre froide s’achève symboliquement et juridiquement entre :',
        options: ['1950 et 1953', '1962 et 1965', '1989 (chute du Mur) et 1991 (fin de l’URSS)', '1975 et 1979'],
        correctIndex: 2,
        explanation: 'L’URSS disparaît officiellement le 25-26 décembre 1991.'
      }
    ],
    lexicon: [
      { term: 'Rideau de fer', definition: 'Expression de Churchill (1946) désignant la frontière idéologique et militaire coupant l’Europe en deux.' },
      { term: 'Détente', definition: 'Période d’apaisement relatif et de négociation entre États-Unis et URSS (1963-1975).' }
    ]
  },
  {
    id: 'tle-hist-03-chine-1945-1990',
    classId: 'terminale',
    subjectId: 'histoire',
    series: 'L, S',
    title: 'La Chine de 1945 aux années 1990',
    subtitle: 'Victoire de Mao (1949), Grand Bond en avant, Révolution culturelle et réformes de Deng',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Retracer la guerre civile chinoise (1945-1949) et la proclamation de la République populaire de Chine',
      'Analyser les grands tournants maoïstes (Grand Bond en avant, Révolution culturelle)',
      'Expliquer l’ouverture économique de Deng Xiaoping (« socialisme de marché ») et ses limites politiques'
    ],
    memo: [
      'Le 1er octobre 1949, Mao Zedong proclame la République populaire de Chine. Après les drames économiques et politiques du Grand Bond en avant (1958) et de la Révolution culturelle (1966), Deng Xiaoping lance dès 1978 les « Quatre Modernisations », faisant de la Chine l’atelier du monde sous régime à parti unique.'
    ],
    sections: [
      {
        id: 'sec-tle-hist-03-1',
        title: '1. L’ère maoïste (1949-1976)',
        paragraphs: [
          'Vainqueur de Tchang Kaï-chek (replié à Taïwan), Mao réforme d’abord les campagnes et l’éducation. En 1958, voulant rattraper vite l’Occident, il lance le « Grand Bond en avant » (communes populaires, hauts-fourneaux artisanaux), qui désorganise l’agriculture et cause une terrible famine (plus de 20 à 30 millions de morts).',
          'Écarté en partie, Mao reprend le contrôle en 1966 avec la « Révolution culturelle » : il mobilise la jeunesse (Gardes rouges, Petit Livre rouge) pour purger le Parti et les intellectuels, plongeant le pays dans le chaos jusqu’à sa mort en 1976.'
        ],
        table: {
          headers: ['Période', 'Dirigeant', 'Politique et résultats'],
          rows: [
            ['1949 - 1957', 'Mao Zedong', 'Réforme agraire, 1er plan quinquennal inspiré de l’URSS, rupture sino-soviétique naissante'],
            ['1958 - 1961', 'Mao Zedong', 'Grand Bond en avant : échec économique et famine massive'],
            ['1966 - 1976', 'Mao Zedong', 'Révolution culturelle : persécution des élites, culte de la personnalité'],
            ['1978 - 1990s', 'Deng Xiaoping', 'Quatre Modernisations, ZES littorales, ouverture aux IDE, croissance record mais dictature du PCC (Tiananmen 1989)']
          ]
        }
      },
      {
        id: 'sec-tle-hist-03-2',
        title: '2. Le tournant de Deng Xiaoping (dès 1978)',
        paragraphs: [
          'À partir de 1978, Deng Xiaoping décollectivise les campagnes, crée des Zones Économiques Spéciales (Shenzhen) ouvertes aux capitaux étrangers et lance les « Quatre Modernisations » (agriculture, industrie, science/technologie, défense). Toutefois, le Parti communiste chinois maintient un monopole politique strict, réprimant le mouvement étudiant de la place Tiananmen en juin 1989.'
        ],
        callouts: [{
          type: 'note',
          title: 'Paradoxe chinois',
          body: 'Deng Xiaoping résume son pragmatisme économique par : « Peu importe que le chat soit noir ou blanc, pourvu qu’il attrape les souris », tout en refusant le multipartisme.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-hist-03-1',
        title: 'Exercice 1 : 1er octobre 1949',
        statement: 'Quel événement majeur se déroule à Pékin le 1er octobre 1949 et où se réfugie le gouvernement nationaliste ?',
        solution: 'Mao Zedong proclame la République populaire de Chine ; Tchang Kaï-chek et le Guomindang se replient sur l’île de Taïwan.'
      },
      {
        id: 'ex-tle-hist-03-2',
        title: 'Exercice 2 : Gardes rouges',
        statement: 'Quel rôle jouent les Gardes rouges durant la Révolution culturelle (1966-1969) ?',
        solution: 'Mobilisés par Mao, ces jeunes étudiants et lycéens dénoncent et humilient cadres du Parti, enseignants et intellectuels accusés d’être « contre-révolutionnaires ».'
      },
      {
        id: 'ex-tle-hist-03-3',
        title: 'Exercice 3 : Réformes de Deng',
        statement: 'Quelles sont les « Quatre Modernisations » et quel espace symbolise l’ouverture économique de la Chine ?',
        solution: 'Agriculture, industrie, sciences/techniques et défense ; les Zones Économiques Spéciales (ZES) côtières comme Shenzhen.'
      }
    ],
    quiz: [
      {
        question: 'À quelle date Mao Zedong proclame-t-il la République populaire de Chine ?',
        options: ['1er octobre 1949', '8 mai 1945', '24 octobre 1929', '4 juin 1989'],
        correctIndex: 0,
        explanation: 'Après la victoire de l’Armée populaire de libération sur le Guomindang.'
      },
      {
        question: 'Quel programme lancé en 1958 provoque une grave désorganisation agricole et une famine majeure ?',
        options: ['Les Quatre Modernisations', 'Le Grand Bond en avant', 'La Longue Marche', 'Le Plan Marshall'],
        correctIndex: 1,
        explanation: 'Les communes populaires et objectifs irréalistes mènent au désastre alimentaire.'
      },
      {
        question: 'Qui engage la Chine dès 1978 dans l’ouverture économique et le « socialisme de marché » ?',
        options: ['Tchang Kaï-chek', 'Deng Xiaoping', 'Sun Yat-sen', 'Staline'],
        correctIndex: 1,
        explanation: 'Deng réoriente l’économie vers le marché et l’exportation.'
      },
      {
        question: 'Quel événement de juin 1989 montre que le régime chinois refuse la démocratisation politique ?',
        options: [
          'La Conférence de Bandoeng',
          'La répression du mouvement étudiant de la place Tiananmen à Pékin',
          'La chute du Mur de Berlin',
          'La création de l’ONU'
        ],
        correctIndex: 1,
        explanation: 'L’armée écrase les manifestants réclamant libertés et fin de la corruption.'
      }
    ],
    lexicon: [
      { term: 'Gardes rouges', definition: 'Jeunes militants mobilisés par Mao durant la Révolution culturelle pour traquer les « éléments bourgeois ».' },
      { term: 'ZES', definition: 'Zone Économique Spéciale littorale offrant des avantages fiscaux aux investisseurs étrangers en Chine.' }
    ]
  },
  {
    id: 'tle-hist-04-causes-decolonisation',
    classId: 'terminale',
    subjectId: 'histoire',
    series: 'L, S',
    title: 'Les causes générales de la décolonisation',
    subtitle: 'Facteurs internes (nationalismes, élites) et externes (1945, ONU, Bandoeng)',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Identifier les causes internes de la montée des nationalismes dans les colonies',
      'Expliquer les facteurs externes favorables après 1945 (affaiblissement européen, USA/URSS, ONU)',
      'Analyser la portée de la Conférence de Bandoeng (1955) et l’émergence du Tiers-Monde'
    ],
    memo: [
      'La décolonisation accélérée après 1945 résulte de facteurs internes (exploitation coloniale, prise de conscience des anciens combattants et intellectuels formés en Europe) et externes (affaiblissement des métropoles, anticolonialisme américain et soviétique, Charte de l’ONU, Bandoeng 1955).'
    ],
    sections: [
      {
        id: 'sec-tle-hist-04-1',
        title: '1. Facteurs internes et externes',
        paragraphs: [
          'À l’intérieur des colonies, les abus du travail forcé, de l’indigénat, les réquisitions des deux guerres mondiales et la paupérisation urbaine nourrissent la contestation. Une nouvelle élite intellectuelle et syndicale (Gandhi, Nkrumah, Senghor, Hô Chi Minh) retourne les idéaux démocratiques européens contre le colonialisme.',
          'À l’extérieur, la France et le Royaume-Uni sortent affaiblis de 1945, tandis que l’ONU proclame le « droit des peuples à disposer d’eux-mêmes » et que États-Unis et URSS condamnent (pour des raisons différentes) les vieux empires coloniaux.'
        ],
        table: {
          headers: ['Facteurs internes', 'Facteurs externes'],
          rows: [
            ['Exploitation économique, impôts, travail forcé', 'Affaiblissement militaire et financier de l’Europe en 1945'],
            ['Retour des anciens combattants (ex. Thiaroye 1944)', 'Anticolonialisme des deux Grands (USA et URSS)'],
            ['Émergence de partis nationalistes, syndicats et mouvements culturels (Négritude)', 'Charte de l’ONU (1945) et Conférence de Bandoeng (avril 1955)']
          ]
        }
      },
      {
        id: 'sec-tle-hist-04-2',
        title: '2. Bandoeng (1955) et le Tiers-Monde',
        paragraphs: [
          'Réunie du 18 au 24 avril 1955 en Indonésie autour de Soekarno, Nehru, Nasser et Zhou Enlai, la conférence afro-asiatique de Bandoeng condamne solennellement le colonialisme et la discrimination raciale, affirmant le non-alignement des pays du Tiers-Monde face aux deux blocs.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Droit des peuples',
          body: 'La Charte de l’ONU (1945) reconnaît l’égalité des droits des peuples et leur droit à disposer d’eux-mêmes, offrant une tribune juridique aux mouvements indépendantistes.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-hist-04-1',
        title: 'Exercice 1 : Rôle de la Seconde Guerre mondiale',
        statement: 'Montrez par deux arguments que la Seconde Guerre mondiale a brisé le mythe de la toute-puissance coloniale.',
        solution: '1) Les défaites de la France (1940) et du Royaume-Uni (Singapour 1942) montrent leur vulnérabilité ; 2) Les soldats coloniaux ont versé leur sang pour libérer les métropoles et refusent désormais le statut de sujets inférieurs.'
      },
      {
        id: 'ex-tle-hist-04-2',
        title: 'Exercice 2 : Bandoeng (1955)',
        statement: 'Quels sont les deux principes politiques majeurs proclamés à la Conférence de Bandoeng ?',
        solution: 'La condamnation sans appel du colonialisme sous toutes ses formes, et le non-alignement (refus de s’inféoder aux blocs américain ou soviétique).'
      },
      {
        id: 'ex-tle-hist-04-3',
        title: 'Exercice 3 : Paradoxe de l’école coloniale',
        statement: 'Pourquoi l’école coloniale a-t-elle involontairement préparé les indépendances ?',
        solution: 'En formant des cadres autochtones aux idées de liberté, d’égalité et de souveraineté, elle leur a donné les outils intellectuels pour revendiquer l’émancipation.'
      }
    ],
    quiz: [
      {
        question: 'En quelle année et dans quel pays se tient la Conférence afro-asiatique de Bandoeng ?',
        options: ['1945 en France', '1955 en Indonésie', '1960 au Sénégal', '1947 en Inde'],
        correctIndex: 1,
        explanation: 'Réunie du 18 au 24 avril 1955 à Bandung (Indonésie).'
      },
      {
        question: 'L’expression « Tiers-Monde » est inventée en 1952 par le démographe français :',
        options: ['Alfred Sauvy', 'Jules Ferry', 'Charles de Gaulle', 'Jean-Paul Sartre'],
        correctIndex: 0,
        explanation: 'En référence au Tiers État de 1789 qui « n’est rien et veut devenir quelque chose ».'
      },
      {
        question: 'Pourquoi les États-Unis étaient-ils globalement hostiles aux vieux empires coloniaux européens après 1945 ?',
        options: [
          'Par tradition anticoloniale et pour ouvrir de nouveaux marchés commerciaux fermés par les métropoles',
          'Pour donner toutes les colonies à l’URSS',
          'Parce qu’ils n’avaient aucune industrie',
          'Pour rétablir l’esclavage'
        ],
        correctIndex: 0,
        explanation: 'Les monopoles coloniaux freinaient le libre-échange américain.'
      },
      {
        question: 'Le mouvement des Non-Alignés (fondé à Belgrade en 1961 dans la suite de Bandoeng) rassemble des États refusant :',
        options: [
          'Toute indépendance',
          'L’alignement militaire sur l’un des deux blocs de la Guerre froide',
          'L’adhésion à l’ONU',
          'Le commerce international'
        ],
        correctIndex: 1,
        explanation: 'Porté notamment par Nehru, Nasser et Tito.'
      }
    ],
    lexicon: [
      { term: 'Décolonisation', definition: 'Processus historique par lequel un territoire colonisé accède à la souveraineté et à l’indépendance politique.' },
      { term: 'Non-alignement', definition: 'Refus des pays nouvellement indépendants d’entrer dans les alliances militaires des deux superpuissances.' }
    ]
  },
  {
    id: 'tle-hist-05-formes-decolonisation',
    classId: 'terminale',
    subjectId: 'histoire',
    series: 'L, S',
    title: 'Les formes de la décolonisation',
    subtitle: 'Décolonisation négociée (pacifique) vs luttes de libération armées',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Comparer les processus de décolonisation pacifique/négociée et violente/armée',
      'Expliquer pourquoi certaines colonies obtiennent l’indépendance sans guerre et d’autres après de longs conflits',
      'Mesurer les conséquences politiques de ces deux voies sur les nouveaux États'
    ],
    memo: [
      'Deux grandes voies marquent la décolonisation : la voie négociée par étapes constitutionnelles (Inde, Gold Coast/Ghana, Sénégal, Maroc/Tunisie) et la voie armée lorsque la métropole refuse de céder ou défend une colonie de peuplement (Indochine, Algérie, Angola, Guinée-Bissau, Kenya).'
    ],
    sections: [
      {
        id: 'sec-tle-hist-05-1',
        title: '1. Deux grands modèles d’émancipation',
        paragraphs: [
          'Le choix entre négociation et lutte armée dépend de l’attitude de la métropole (pragmatisme britannique ou réformes françaises de 1956-1958 vs obstination portugaise de Salazar), de l’importance stratégique du territoire et de la présence ou non d’une forte minorité de colons européens.'
        ],
        table: {
          headers: ['Voie', 'Conditions fréquentes', 'Exemples'],
          rows: [
            ['Négociée / Pacifique (non-violente ou parlementaire)', 'Partis structurés, pression syndicale, métropole acceptant des étapes constitutionnelles', 'Inde (1947), Ghana (1957), Sénégal (1960), Côte d’Ivoire (1960)'],
            ['Armée / Violente', 'Colonie de peuplement, enjeu stratégique de Guerre froide, refus total de la métropole', 'Indochine (1946-1954), Algérie (1954-1962), Guinée-Bissau & Angola (1961-1975), Kenya (Mau-Mau)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-hist-05-1',
        title: 'Exercice 1 : Facteurs de violence',
        statement: 'Pourquoi la décolonisation de l’Algérie fut-elle beaucoup plus sanglante que celle du Sénégal ?',
        solution: 'L’Algérie était considérée comme départements français avec près d’un million de colons européens (« Pieds-Noirs »), tandis que le Sénégal était une colonie d’encadrement administratif sans vaste peuplement européen.'
      },
      {
        id: 'ex-tle-hist-05-2',
        title: 'Exercice 2 : Le Portugal',
        statement: 'Pourquoi les colonies portugaises (Guinée-Bissau, Angola, Mozambique) n’accèdent-elles à l’indépendance qu’en 1974-1975 ?',
        solution: 'La dictature conservatrice de Salazar puis Caetano refusa toute négociation jusqu’à la Révolution des Œillets au Portugal en avril 1974.'
      },
      {
        id: 'ex-tle-hist-05-3',
        title: 'Exercice 3 : Conséquences',
        statement: 'Quelle différence observe-t-on souvent entre pays émancipés par négociation et pays issus d’une guerre de libération ?',
        solution: 'Les premiers gardent souvent des liens économiques et culturels étroits avec l’ex-métropole ; les seconds rompent plus brutalement et s’orientent parfois vers le camp socialiste.'
      }
    ],
    quiz: [
      {
        question: 'Quel facteur explique le plus souvent le déclenchement d’une guerre de décolonisation ?',
        options: [
          'L’absence totale d’habitants',
          'La présence d’une importante colonie de peuplement européen ou le refus obstiné de la métropole',
          'Le manque de ressources minières',
          'La langue anglaise'
        ],
        correctIndex: 1,
        explanation: 'Les colons et gouvernements conservateurs bloquaient l’émancipation politique.'
      },
      {
        question: 'L’indépendance du Sénégal en 1960 relève d’une décolonisation :',
        options: ['Armée sur 15 ans', 'Négociée par étapes politiques (Loi-cadre, Communauté)', 'Imposée par le Japon', 'Sans aucun parti politique'],
        correctIndex: 1,
        explanation: 'De la Loi-cadre Defferre (1956) aux accords de 1960, le processus est resté politique.'
      },
      {
        question: 'Quel pays africain a dû mener une longue guerre de libération contre le Portugal (PAIGC d’Amílcar Cabral) ?',
        options: ['La Côte d’Ivoire', 'La Guinée-Bissau', 'Le Ghana', 'La Gambie'],
        correctIndex: 1,
        explanation: 'Amílcar Cabral dirigea la lutte armée en Guinée-Bissau et au Cap-Vert.'
      },
      {
        question: 'La stratégie de résistance non-violente (satyagraha) et de désobéissance civile en Inde est associée à :',
        options: ['Hô Chi Minh', 'Mahatma Gandhi', 'Kwame Nkrumah', 'Patrice Lumumba'],
        correctIndex: 1,
        explanation: 'Gandhi mobilisa les masses par la non-violence et le boycott.'
      }
    ],
    lexicon: [
      { term: 'Colonie de peuplement', definition: 'Colonie accueillant durablement un grand nombre de colons venus de la métropole (ex. Algérie, Kenya, Rhodésie).' },
      { term: 'Guérilla', definition: 'Guerre mobile menée par des combattants irréguliers harcelant une armée conventionnelle.' }
    ]
  },
  {
    id: 'tle-hist-06-asie-inde-indochine',
    classId: 'terminale',
    subjectId: 'histoire',
    series: 'L, S',
    title: 'La décolonisation en Asie : Inde et Indochine',
    subtitle: 'Partition de l’Inde (1947) et guerre d’Indochine jusqu’à Diên Biên Phu (1954)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer l’indépendance et la partition tragique de l’Inde britannique (1947)',
      'Retracer les causes, les étapes et l’internationalisation de la guerre d’Indochine (1946-1954)',
      'Connaître les clauses des accords de Genève (juillet 1954)'
    ],
    memo: [
      'En 1947, le Royaume-Uni accorde l’indépendance à l’Inde dans la partition sanglante entre Union indienne (Nehru) et Pakistan (Jinnah). En Indochine, la France refuse l’indépendance du Viêt-nam d’Hô Chi Minh (1946-1954) jusqu’à la défaite de Diên Biên Phu et les accords de Genève (1954).'
    ],
    sections: [
      {
        id: 'sec-tle-hist-06-1',
        title: '1. L’Inde : indépendance et partition (15 août 1947)',
        paragraphs: [
          'Affaibli après 1945 et confronté au Parti du Congrès (Gandhi, Nehru) ainsi qu’à la Ligue musulmane (Ali Jinnah) réclamant un État séparé, le Royaume-Uni décide le retrait rapide (plan Mountbatten). Le 15 août 1947 naissent deux États : l’Union indienne (à majorité hindoue) et le Pakistan (occidental et oriental, futur Bangladesh en 1971). La partition entraîne des exodes massifs (12-15 millions de déplacés), des massacres intercommunautaires et l’assassinat de Gandhi en janvier 1948.'
        ],
        table: {
          headers: ['Territoire', 'Acteurs principaux', 'Issue'],
          rows: [
            ['Inde britannique', 'Gandhi, Nehru (Congrès), Jinnah (Ligue musulmane)', 'Indépendance dans la partition (août 1947) : Inde + Pakistan'],
            ['Indochine française', 'Hô Chi Minh & Giáp (Viêt-minh) vs France (soutenue par USA)', 'Défaite française à Diên Biên Phu (7 mai 1954) ; Accords de Genève (juillet 1954)']
          ]
        }
      },
      {
        id: 'sec-tle-hist-06-2',
        title: '2. La guerre d’Indochine (1946-1954)',
        paragraphs: [
          'Proclamée indépendante par Hô Chi Minh le 2 septembre 1945, la République démocratique du Viêt-nam se heurte au retour militaire français (bombardement de Haïphong, nov. 1946). Dès 1949-1950, le conflit s’inscrit dans la Guerre froide : Chine et URSS soutiennent le Viêt-minh, les États-Unis financent l’effort français. Encerclée dans la cuvette de Diên Biên Phu par le général Giáp (où combattaient aussi des tirailleurs africains), l’armée française capitule le 7 mai 1954. Les accords de Genève (21 juillet 1954) reconnaissent l’indépendance du Laos, du Cambodge et divisent provisoirement le Viêt-nam au 17e parallèle.'
        ],
        callouts: [{
          type: 'note',
          title: 'Vers la guerre du Viêt-nam',
          body: 'Les élections de réunification prévues par Genève n’auront jamais lieu, ouvrant la voie à l’intervention directe des États-Unis au Sud-Viêt-nam dans les années 1960.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-hist-06-1',
        title: 'Exercice 1 : Partition de l’Inde',
        statement: 'Pourquoi la Grande-Bretagne accepte-t-elle la création de deux États distincts (Inde et Pakistan) en 1947 ?',
        solution: 'À cause des tensions violentes entre le Parti du Congrès (favorable à un État unitaire laïque) et la Ligue musulmane d’Ali Jinnah exigeant un État musulman séparé.'
      },
      {
        id: 'ex-tle-hist-06-2',
        title: 'Exercice 2 : Diên Biên Phu',
        statement: 'Quelle est la date de la chute de Diên Biên Phu et quelles en sont les conséquences diplomatiques ?',
        solution: 'Le 7 mai 1954 ; elle précipite les négociations menées par Pierre Mendès France et la signature des accords de Genève (21 juillet 1954).'
      },
      {
        id: 'ex-tle-hist-06-3',
        title: 'Exercice 3 : Accords de Genève',
        statement: 'Quels trois États indochinois deviennent indépendants en 1954 et quel pays reste divisé ?',
        solution: 'Laos, Cambodge et Viêt-nam (divisé provisoirement au 17e parallèle entre Nord communiste et Sud pro-occidental).'
      }
    ],
    quiz: [
      {
        question: 'Quels deux États naissent de la partition de l’Empire des Indes en août 1947 ?',
        options: [
          'Inde et Chine',
          'Union indienne et Pakistan',
          'Viêt-nam et Laos',
          'Indonésie et Malaisie'
        ],
        correctIndex: 1,
        explanation: 'Le Pakistan était initialement divisé en deux ailes (Ouest et Est/Bangladesh).'
      },
      {
        question: 'Qui dirige le mouvement indépendantiste et communiste du Viêt-minh ?',
        options: ['Ali Jinnah', 'Hô Chi Minh', 'Nehru', 'Soekarno'],
        correctIndex: 1,
        explanation: 'Hô Chi Minh proclame l’indépendance du Viêt-nam dès le 2 septembre 1945.'
      },
      {
        question: 'La bataille décisive perdue par la France en Indochine le 7 mai 1954 est :',
        options: ['Alger', 'Diên Biên Phu', 'Saïgon', 'Cachemire'],
        correctIndex: 1,
        explanation: 'Le général Giáp encercle et bat le corps expéditionnaire français à Diên Biên Phu.'
      },
      {
        question: 'Selon les accords de Genève (juillet 1954), le Viêt-nam est provisoirement partagé le long :',
        options: ['Du 38e parallèle', 'Du 17e parallèle', 'De l’équateur', 'Du Mékong uniquement'],
        correctIndex: 1,
        explanation: 'Le 38e parallèle concerne la Corée ; le 17e parallèle concerne le Viêt-nam.'
      }
    ],
    lexicon: [
      { term: 'Partition', definition: 'Division d’un territoire colonial en deux ou plusieurs États distincts lors de l’indépendance.' },
      { term: 'Viêt-minh', definition: 'Front pour l’indépendance du Viêt-nam fondé par Hô Chi Minh en 1941.' }
    ]
  },
  {
    id: 'tle-hist-07-proche-orient-palestine',
    classId: 'terminale',
    subjectId: 'histoire',
    series: 'L, S',
    title: 'Proche-Orient : question palestinienne et guerres israélo-arabes',
    subtitle: 'Du mandat britannique (1920) à la création d’Israël (1948) et aux conflits',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Retracer les origines du conflit (sionisme, déclaration Balfour 1917, mandat britannique, Shoah)',
      'Expliquer le plan de partage de l’ONU (1947) et la guerre de 1948-1949',
      'Analyser les grands conflits israélo-arabes (1956, 1967, 1973) et les tentatives de paix (Oslo 1993)'
    ],
    memo: [
      'En novembre 1947, l’ONU vote le partage de la Palestine sous mandat britannique en un État juif et un État arabe. La proclamation d’Israël (14 mai 1948) déclenche la 1re guerre israélo-arabe et l’exode palestinien (Nakba), suivis des guerres de 1956, 1967 (territoires occupés) et 1973.'
    ],
    sections: [
      {
        id: 'sec-tle-hist-07-1',
        title: '1. Des promesses contradictoires au partage de 1947-1948',
        paragraphs: [
          'Face à l’antisémitisme européen, le sionisme (Theodor Herzl) revendique un foyer national juif en Palestine. En 1917, la déclaration Balfour promet un foyer national juif en Palestine tout en ayant promis l’indépendance aux Arabes. Placé sous mandat britannique (1920), le territoire connaît tensions et attentats, aggravés après le traumatisme de la Shoah.',
          'Le 29 novembre 1947, l’ONU adopte la résolution 181 partageant la Palestine. Le 14 mai 1948, David Ben Gourion proclame l’État d’Israël ; les pays arabes voisins attaquent mais sont battus (1948-1949), entraînant l’exode de plus de 700 000 réfugiés palestiniens (la Nakba).'
        ],
        table: {
          headers: ['Date', 'Conflit / Accord', 'Conséquences majeures'],
          rows: [
            ['1948-1949', '1re guerre israélo-arabe', 'Survie et agrandissement d’Israël ; exode des réfugiés palestiniens'],
            ['1956', 'Crise de Suez', 'Attaque franco-anglo-israélienne contre l’Égypte de Nasser ; retrait sous pression USA/URSS'],
            ['Juin 1967', 'Guerre des Six Jours', 'Israël occupe Cisjordanie, Jérusalem-Est, Gaza, Sinaï et Golan (résolution 242 ONU)'],
            ['Octobre 1973', 'Guerre du Kippour', 'Égypte et Syrie attaquent par surprise ; 1er choc pétrolier ; paix Israël-Égypte à Camp David (1978-79)'],
            ['1987 & 1993', '1re Intifada & Accords d’Oslo', 'Reconnaissance mutuelle Israël-OLP (Yasser Arafat / Yitzhak Rabin), autonomie limitée']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-hist-07-1',
        title: 'Exercice 1 : Guerre des Six Jours (1967)',
        statement: 'Quels territoires Israël occupe-t-il à l’issue de la guerre des Six Jours en juin 1967 ?',
        solution: 'La Cisjordanie et Jérusalem-Est (prises à la Jordanie), la bande de Gaza et le Sinaï (à l’Égypte), et le plateau du Golan (à la Syrie).'
      },
      {
        id: 'ex-tle-hist-07-2',
        title: 'Exercice 2 : Résolution 242 et OLP',
        statement: 'Que demande la résolution 242 de l’ONU (1967) et quel rôle joue l’OLP de Yasser Arafat ?',
        solution: 'La résolution 242 exige le retrait israélien des territoires occupés en échange de la reconnaissance et de la sécurité de tous les États de la région. L’OLP (fondée en 1964) devient le porte-parole national du peuple palestinien.'
      },
      {
        id: 'ex-tle-hist-07-3',
        title: 'Exercice 3 : Accords d’Oslo (1993)',
        statement: 'Pourquoi les accords d’Oslo de 1993 n’ont-ils pas encore abouti à un État palestinien souverain ?',
        solution: 'En raison du blocage sur les questions finales (statut de Jérusalem, frontières, colonies en Cisjordanie, retour des réfugiés), de l’assassinat de Rabin (1995) et de la reprise des violences.'
      }
    ],
    quiz: [
      {
        question: 'Quelle résolution de l’ONU (29 novembre 1947) prévoit le partage de la Palestine en deux États ?',
        options: ['La résolution 181', 'La résolution 242', 'Le traité de Versailles', 'L’Acte de Berlin'],
        correctIndex: 0,
        explanation: 'La résolution 181 recommande un État juif, un État arabe et un statut international pour Jérusalem.'
      },
      {
        question: 'Quelle guerre de juin 1967 entraîne l’occupation par Israël de la Cisjordanie, de Gaza, du Golan et du Sinaï ?',
        options: ['La crise de Suez (1956)', 'La guerre des Six Jours (1967)', 'La guerre du Kippour (1973)', 'La guerre d’Algérie'],
        correctIndex: 1,
        explanation: 'Victoire éclair d’Israël du 5 au 10 juin 1967.'
      },
      {
        question: 'Quel dirigeant égyptien signe la paix avec Israël à Camp David (1978-1979) en récupérant le Sinaï ?',
        options: ['Gamal Abdel Nasser', 'Anouar el-Sadate', 'Yasser Arafat', 'Hafez el-Assad'],
        correctIndex: 1,
        explanation: 'Sadate signe le traité de paix avec Menahem Begin en 1979.'
      },
      {
        question: 'Que signifie « Intifada » (déclenchée fin 1987) ?',
        options: ['Soulèvement (« guerre des pierres ») des Palestiniens dans les territoires occupés', 'Traité commercial', 'Partage de l’eau', 'Cessez-le-feu'],
        correctIndex: 0,
        explanation: 'Mouvement populaire de résistance civile contre l’occupation.'
      }
    ],
    lexicon: [
      { term: 'Sionisme', definition: 'Mouvement politique fondé par Theodor Herzl (fin XIXe s.) visant la création d’un État juif en Palestine.' },
      { term: 'OLP', definition: 'Organisation de Libération de la Palestine, créée en 1964 et dirigée longtemps par Yasser Arafat.' }
    ]
  },
  {
    id: 'tle-hist-08-maghreb-algerie',
    classId: 'terminale',
    subjectId: 'histoire',
    series: 'L, S',
    title: 'La décolonisation au Maghreb : l’Algérie (1954-1962)',
    subtitle: 'Du 1er novembre 1954 (FLN) aux accords d’Évian et à l’indépendance',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer les causes du blocage politique en Algérie avant 1954 (statut colonial, colons)',
      'Retracer les grandes phases de la guerre d’Algérie (1954-1962)',
      'Analyser le rôle du général de Gaulle et les accords d’Évian (mars 1962)'
    ],
    memo: [
      'Déclenchée le 1er novembre 1954 par le FLN (« Toussaint rouge »), la guerre d’Algérie coûte la vie à des centaines de milliers de personnes, provoque la chute de la IVe République (1958) et s’achève par les accords d’Évian (18 mars 1962) et l’indépendance (5 juillet 1962).'
    ],
    sections: [
      {
        id: 'sec-tle-hist-08-1',
        title: '1. Origines et escalade du conflit (1945-1958)',
        paragraphs: [
          'Colonie de peuplement depuis 1830 divisée en trois départements français, l’Algérie connaît de profondes inégalités entre ~1 million d’Européens (Pieds-Noirs) et ~9 millions d’Algériens musulmans. Les massacres de Sétif et Guelma (mai 1945) et les fraudes électorales convainquent de jeunes militants (Ben Bella, Aït Ahmed, Krim Belkacem) que seule la lutte armée paiera : le 1er novembre 1954, le FLN lance l’insurrection.',
          'La guerre s’intensifie : congrès de la Soummam (1956), bataille d’Alger (1957, usage de la torture), envoi du contingent français.'
        ],
        table: {
          headers: ['Date clé', 'Événement'],
          rows: [
            ['1er nov. 1954', '« Toussaint rouge » : attentats du FLN et appel à l’indépendance'],
            ['13 mai 1958', 'Crise d’Alger, chute de la IVe République, retour du général de Gaulle'],
            ['Sept. 1959 / 1961', 'De Gaulle reconnaît l’autodétermination ; échec du putsch des généraux (avril 1961) ; terrorisme de l’OAS'],
            ['18 mars & 5 juil. 1962', 'Accords d’Évian (cessez-le-feu) ; proclamation de l’indépendance le 5 juillet 1962']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-hist-08-1',
        title: 'Exercice 1 : Sétif (mai 1945)',
        statement: 'Quel rôle jouent les événements de Sétif et Guelma (8 mai 1945) dans la radicalisation nationaliste algérienne ?',
        solution: 'La répression sanglante des manifestations indépendantistes brise l’espoir de réformes pacifiques et pousse la jeune génération vers la lutte armée.'
      },
      {
        id: 'ex-tle-hist-08-2',
        title: 'Exercice 2 : Tournant gaullien',
        statement: 'Pourquoi les partisans de l’Algérie française (et plus tard l’OAS) s’opposent-ils finalement à de Gaulle ?',
        solution: 'Rappelé en 1958 avec le soutien des partisans de l’Algérie française, de Gaulle comprend que l’indépendance est inéluctable et propose l’autodétermination dès septembre 1959.'
      },
      {
        id: 'ex-tle-hist-08-3',
        title: 'Exercice 3 : Accords d’Évian',
        statement: 'Que prévoient les accords d’Évian signés le 18 mars 1962 ?',
        solution: 'Le cessez-le-feu immédiat, l’organisation d’un référendum d’autodétermination, la coopération économique et pétrolière (Sahara) et des garanties pour les Européens.'
      }
    ],
    quiz: [
      {
        question: 'Quel mouvement lance l’insurrection armée le 1er novembre 1954 en Algérie ?',
        options: ['L’OAS', 'Le FLN (Front de Libération Nationale)', 'Le Viêt-minh', 'Le PAIGC'],
        correctIndex: 1,
        explanation: 'Le FLN unifie la lutte armée pour l’indépendance algérienne.'
      },
      {
        question: 'Quelle crise politique française résulte directement de la guerre d’Algérie en mai 1958 ?',
        options: [
          'La chute de la IVe République et l’avènement de la Ve République avec de Gaulle',
          'La Révolution de 1789',
          'La signature du traité de Versailles',
          'La création de la SDN'
        ],
        correctIndex: 0,
        explanation: 'De Gaulle revient au pouvoir et fait adopter la Constitution de 1958.'
      },
      {
        question: 'Quels accords mettent fin aux combats entre la France et le GPRA (FLN) le 18 mars 1962 ?',
        options: ['Les accords de Genève', 'Les accords d’Évian', 'Les accords d’Oslo', 'Les accords de Munich'],
        correctIndex: 1,
        explanation: 'Signés à Évian-les-Bains, approuvés par référendum en France et en Algérie.'
      },
      {
        question: 'Qui devient le premier président de la République algérienne indépendante ?',
        options: ['Ahmed Ben Bella', 'Ferhat Abbas', 'Habib Bourguiba', 'Gamal Abdel Nasser'],
        correctIndex: 0,
        explanation: 'Ben Bella dirige l’Algérie de 1962-1963 à 1965.'
      }
    ],
    lexicon: [
      { term: 'FLN', definition: 'Front de Libération Nationale, mouvement dirigeant la lutte pour l’indépendance de l’Algérie.' },
      { term: 'OAS', definition: 'Organisation Armée Secrète : groupe clandestin opposé à l’indépendance algérienne par des attentats en 1961-1962.' }
    ]
  },
  {
    id: 'tle-hist-09-afrique-noire',
    classId: 'terminale',
    subjectId: 'histoire',
    series: 'L, S',
    title: 'Décolonisation en Afrique noire : Gold Coast, Sénégal, Guinée-Bissau, Angola',
    subtitle: 'Quatre itinéraires contrastés vers l’indépendance (1957-1975)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Comparer les voies britannique (Gold Coast/Ghana 1957), française (Sénégal 1960) et portugaise (Guinée-Bissau, Angola 1974-1975)',
      'Retracer les étapes sénégalaises (Lamine Guèye, Senghor, Loi-cadre 1956, Fédération du Mali, 4 avril 1960)',
      'Analyser l’action de Kwame Nkrumah, Léopold Sédar Senghor, Amílcar Cabral et Agostinho Neto'
    ],
    memo: [
      'La Gold Coast devient le premier État subsaharien indépendant sous le nom de Ghana en mars 1957 (Kwame Nkrumah). Le Sénégal accède pacifiquement à l’indépendance via la Fédération du Mali (accords du 4 avril 1960, proclamée en juin, puis séparation le 20 août 1960). Guinée-Bissau et Angola doivent mener une guerre de libération contre le Portugal.'
    ],
    sections: [
      {
        id: 'sec-tle-hist-09-1',
        title: '1. Gold Coast (Ghana) et Sénégal : la voie politique',
        paragraphs: [
          'En Gold Coast britannique, Kwame Nkrumah fonde le CPP (1949) et obtient par grèves, boycotts (« Positive Action ») et victoires électorales l’indépendance du Ghana le 6 mars 1957, inspirant toute l’Afrique.',
          'Au Sénégal (AOF), Lamine Guèye (SFIO) puis Léopold Sédar Senghor (BDS, fondé en 1948) obtiennent la fin de l’indigénat et du travail forcé (1946). La Loi-cadre Defferre (1956) accorde l’autonomie interne mais « balkanise » l’AOF. Après le « Oui » au référendum de 1958 (Communauté franco-africaine, tandis que la Guinée de Sékou Touré vote « Non »), le Sénégal et le Soudan français forment la Fédération du Mali, qui signe les accords d’indépendance le 4 avril 1960 avant d’éclater le 20 août 1960.'
        ],
        table: {
          headers: ['Pays', 'Leader / Parti clé', 'Mode & Date d’indépendance'],
          rows: [
            ['Ghana (ex-Gold Coast)', 'Kwame Nkrumah (CPP)', 'Voie politique/négociée : 6 mars 1957 (1er en Afrique noire)'],
            ['Sénégal', 'Lamine Guèye, L. S. Senghor, Mamadou Dia', 'Voie constitutionnelle : accords du 4 avril 1960 (Féd. du Mali) ; 20 août 1960'],
            ['Guinée-Bissau', 'Amílcar Cabral (PAIGC)', 'Guerre de libération (1963-1973) ; proclamée 1973, reconnue sept. 1974'],
            ['Angola', 'MPLA (A. Neto), FNLA, UNITA', 'Guerre anticoloniale (1961-1974) + guerre civile ; 11 nov. 1975']
          ]
        }
      },
      {
        id: 'sec-tle-hist-09-2',
        title: '2. Guinée-Bissau et Angola : la lutte armée tardive',
        paragraphs: [
          'Face au refus absolu de Lisbonne, Amílcar Cabral organise le PAIGC en Guinée-Bissau (zones libérées administrées dès les années 1960) jusqu’à son assassinat en janvier 1973 ; la Révolution des Œillets au Portugal (avril 1974) précipite la reconnaissance de l’indépendance. En Angola, trois mouvements rivaux (MPLA, FNLA, UNITA) combattent le Portugal puis s’affrontent dans une guerre civile internationalisée (Cuba/URSS vs Afrique du Sud/USA) après novembre 1975.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Dates clés du Sénégal',
          body: '4 avril 1960 : signature des accords transférant les compétences à la Fédération du Mali (fête nationale du Sénégal). 20 août 1960 : éclatement de la Fédération et proclamation de la République du Sénégal.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-hist-09-1',
        title: 'Exercice 1 : Loi-cadre (1956)',
        statement: 'Pourquoi Senghor critique-t-il la Loi-cadre Defferre de 1956 en parlant de « balkanisation » ?',
        solution: 'Parce qu’elle donne l’autonomie séparément à chacun des 8 territoires de l’AOF au lieu de maintenir une grande fédération ouest-africaine unie.'
      },
      {
        id: 'ex-tle-hist-09-2',
        title: 'Exercice 2 : Ghana 1957',
        statement: 'Pourquoi l’indépendance du Ghana le 6 mars 1957 est-elle un tournant continental ?',
        solution: 'Premier pays d’Afrique subsaharienne colonisée à devenir indépendant, le Ghana de Nkrumah devient le phare du panafricanisme.'
      },
      {
        id: 'ex-tle-hist-09-3',
        title: 'Exercice 3 : Angola 1975',
        statement: 'Pourquoi l’indépendance de l’Angola en 1975 débouche-t-elle immédiatement sur une guerre civile ?',
        solution: 'Parce que les trois mouvements nationalistes (MPLA, FNLA, UNITA) sont divisés idéologiquement et soutenus par les camps rivaux de la Guerre froide.'
      }
    ],
    quiz: [
      {
        question: 'Quel pays devient en mars 1957 le premier État d’Afrique noire colonisée à accéder à l’indépendance ?',
        options: ['Le Sénégal', 'Le Ghana (ex-Gold Coast)', 'La Guinée-Bissau', 'L’Angola'],
        correctIndex: 1,
        explanation: 'Dirigé par Kwame Nkrumah, le Ghana ouvre la voie.'
      },
      {
        question: 'Que commémore la fête nationale du 4 avril au Sénégal ?',
        options: [
          'La Conférence de Berlin',
          'La signature des accords d’indépendance de la Fédération du Mali (1960)',
          'La création de la CEDEAO',
          'Le référendum de 1958'
        ],
        correctIndex: 1,
        explanation: 'Les accords du 4 avril 1960 entérinent le transfert de souveraineté.'
      },
      {
        question: 'Qui fonda et dirigea le PAIGC en Guinée-Bissau jusqu’à son assassinat en 1973 ?',
        options: ['Agostinho Neto', 'Amílcar Cabral', 'Kwame Nkrumah', 'Mamadou Dia'],
        correctIndex: 1,
        explanation: 'Amílcar Cabral est une figure majeure de la lutte anticoloniale et de la pensée politique africaine.'
      },
      {
        question: 'Quel événement métropolitain d’avril 1974 accélère la décolonisation de la Guinée-Bissau et de l’Angola ?',
        options: [
          'La Révolution des Œillets au Portugal',
          'La Conférence de Brazzaville',
          'La crise de Cuba',
          'La mort de Mao'
        ],
        correctIndex: 0,
        explanation: 'Le renversement de la dictature portugaise met fin aux guerres coloniales.'
      }
    ],
    lexicon: [
      { term: 'Panafricanisme', definition: 'Mouvement politique et culturel prônant l’unité, la solidarité et la souveraineté de tous les peuples africains.' },
      { term: 'Loi-cadre Defferre', definition: 'Réforme française de juin 1956 accordant l’autonomie interne et le suffrage universel aux territoires d’outre-mer.' }
    ]
  }
];
