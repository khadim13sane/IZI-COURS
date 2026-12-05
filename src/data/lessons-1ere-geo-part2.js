export const LESSONS_1ERE_GEO_PART2 = [
  {
    id: '1ere-geo-12-campagnes-pays-neufs',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 12,
    title: 'Les campagnes des pays neufs',
    subtitle: 'États-Unis, Canada, Australie : grandes exploitations et agrobusiness',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer les conditions historiques et spatiales des campagnes des pays neufs',
      'Caractériser les ceintures agricoles (belts), le ranching et l’agrobusiness nord-américain',
      'Analyser la puissance exportatrice et les défis écologiques de ce modèle'
    ],
    memo: ['Aux États-Unis, au Canada ou en Australie, l’abondance des terres et le manque initial de main-d’œuvre ont forgé une agriculture très mécanisée, extensive en travail, intégrée aux firmes agroalimentaires et tournée vers l’exportation mondiale.'],
    sections: [
      {
        title: '1. Géométrie, mécanisation et spécialisation régionale',
        paragraphs: ['Conquises au XIXe siècle sur les peuples autochtones, les immenses plaines (Grandes Plaines d’Amérique du Nord, Murray-Darling en Australie) ont été découpées en parcelles géométriques (townships américains). Faute de main-d’œuvre nombreuse, la mécanisation extrême (moissonneuses géantes, GPS, drones) permet à moins de 2 % d’actifs de faire des États-Unis la première puissance agricole exportatrice.'],
        table: {
          headers: ['Pays neuf', 'Spécialisations célèbres', 'Organisation spatiale'],
          rows: [
            ['États-Unis', 'Maïs/soja (Corn Belt), blé (Wheat Belt), élevage bovin (ranching, feed-lots), fruits/légumes (Californie)', 'Spécialisation en « belts » intégrées aux firmes (Cargill, ADM)'],
            ['Canada', 'Blé, colza (canola), bois, élevage laitier', 'Immenses fermes des Prairies (Saskatchewan, Alberta)'],
            ['Australie', 'Blé, élevage ovin (laine) et bovin extensif', 'Stations géantes dans les zones semi-arides de l’Outback']
          ]
        }
      },
      {
        title: '2. Puissance et fragilités environnementales',
        paragraphs: ['Liées aux bourses agricoles (Chicago) et aux subventions fédérales (Farm Bill), ces campagnes dominent le commerce mondial des céréales et du soja. Mais la monoculture intensive expose les sols à l’érosion éolienne (souvenir du Dust Bowl des années 1930) et épuise les nappes aquifères (nappe de l’Ogallala).'],
        callouts: [{
          type: 'note',
          title: 'Township et Range',
          body: 'Vue du ciel, la campagne du Midwest américain forme un damier parfait de carrés réguliers hérité du Homestead Act (1862).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pourquoi les pays neufs ont-ils mécanisé leur agriculture beaucoup plus tôt que l’Europe ?',
        solution: 'Parce qu’ils disposaient d’immenses surfaces de terres vierges mais d’une main-d’œuvre rare et chère.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux « belts » agricoles célèbres des États-Unis et leur production.',
        solution: 'La Corn Belt (maïs et soja dans le Midwest) et la Wheat Belt (blé dans les Grandes Plaines).'
      },
      {
        title: 'Exercice',
        statement: 'Quel risque menace l’agriculture irriguée des Grandes Plaines américaines ?',
        solution: 'L’épuisement progressif de la grande nappe fossile de l’Ogallala et la sécheresse.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Dans le langage géographique, on appelle « pays neufs » :',
        options: [
          'Les pays créés en 2020',
          'Des territoires vastes peuplés récemment par la colonisation européenne (États-Unis, Canada, Australie, Argentine)',
          'Les pays d’Europe médiévale',
          'Uniquement les petites îles'
        ],
        correctIndex: 1,
        explanation: 'Ils se caractérisent par l’immensité des terres et une mise en valeur agricole récente.'
      },
      {
        title: 'Exercice',
        statement: 'L’élevage bovin intensif en parcs d’engraissement aux États-Unis s’appelle :',
        options: ['Le ranching', 'Le feed-lot', 'La transhumance', 'Le brûlis'],
        correctIndex: 1,
        explanation: 'Les bovins nés dans les grands ranchs sont engraissés au maïs et soja dans des feed-lots.'
      },
      {
        title: 'Exercice',
        statement: 'La ville américaine célèbre pour sa bourse mondiale des matières premières agricoles est :',
        options: ['Miami', 'Chicago', 'Seattle', 'Boston'],
        correctIndex: 1,
        explanation: 'Le Chicago Board of Trade fixe les cours mondiaux de référence du blé, maïs et soja.'
      },
      {
        title: 'Exercice',
        statement: 'Le paysage rural typique des Grandes Plaines nord-américaines se présente sous forme :',
        options: [
          'De minuscules terrasses de montagne',
          'D’un vaste damier géométrique de grandes exploitations',
          'De bocages fermés par des haies médiévales',
          'De rizières inondées en gradins'
        ],
        correctIndex: 1,
        explanation: 'Le cadastre carré (township) structure l’espace rural.'
      }
    ],
    lexicon: [
      { term: 'Belts', definition: 'Grandes zones agricoles spécialisées des États-Unis (Corn Belt, Wheat Belt...).' },
      { term: 'Ranching', definition: 'Élevage extensif sur de très grands domaines herbagers dans les pays neufs.' }
    ]
  },
  {
    id: '1ere-geo-13-peche-monde-senegal',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 13,
    title: 'La pêche dans le monde et au Sénégal',
    subtitle: 'Zones halieutiques, pêche artisanale/industrielle, aquaculture et surpêche',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer la localisation des grandes zones poissonneuses mondiales (courants froids, upwellings)',
      'Distinguer pêche artisanale, pêche industrielle et aquaculture',
      'Analyser l’importance et les menaces pesant sur la pêche au Sénégal'
    ],
    memo: ['Les eaux les plus poissonneuses se trouvent sur les plateaux continentaux et dans les zones de remontées d’eaux froides (upwelling, comme au large du Sénégal). Face à la surpêche, l’aquaculture et la gestion durable (repos biologique) deviennent cruciales.'],
    sections: [
      {
        title: '1. Grands foyers mondiaux et types de pêche',
        paragraphs: ['La productivité marine dépend du plancton, abondant sur les plateaux continentaux peu profonds et là où se rencontrent courants chauds et froids ou remontées d’eaux profondes riches en sels minéraux (upwelling le long du Pérou et de l’Afrique de l’Ouest). Aujourd’hui, l’aquaculture (élevage de poissons, crevettes, algues, dominée par la Chine) fournit environ la moitié du poisson consommé dans le monde.'],
        table: {
          headers: ['Type de pêche au Sénégal', 'Moyens et acteurs', 'Rôle économique et social'],
          rows: [
            ['Pêche artisanale piroguière', 'Pirogues motorisées (Guet-Ndar à Saint-Louis, Kayar, Mbour, Joal)', 'Plus de 80 % des débarquements ; fournit protéines locales et milliers d’emplois (mareyeurs, femmes transformatrices)'],
            ['Pêche industrielle', 'Chalutiers, thoniers, navires congélateurs (Dakar) et flottes étrangères', 'Orientée vers l’exportation (Europe, Asie) ; forte pression sur les stocks']
          ]
        }
      },
      {
        title: '2. Le défi de la surpêche au Sénégal',
        paragraphs: ['Grâce à 700 km de côtes et à l’upwelling du courant froid des Canaries, la pêche est un pilier de l’économie sénégalaise (emplois, sécurité alimentaire, exportations). Toutefois, la surexploitation par la pêche illicite, les chalutiers étrangers et la multiplication des usines de farine de poisson raréfient des espèces emblématiques (thiof, sardinelles), imposant licences strictes et repos biologique.'],
        callouts: [{
          type: 'warning',
          title: 'ZEE (200 milles nautiques)',
          body: 'La Zone Économique Exclusive donne à l’État côtier des droits souverains d’exploitation des ressources marines jusqu’à 200 milles (370 km) des côtes.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quel phénomène océanographique rend les côtes sénégalaises et mauritaniennes particulièrement poissonneuses ?',
        solution: 'L’upwelling (remontée d’eaux froides profondes riches en nutriments qui nourrissent le plancton).'
      },
      {
        title: 'Exercice',
        statement: 'Citez trois grands centres de pêche artisanale du littoral sénégalais.',
        solution: 'Saint-Louis (Guet-Ndar), Kayar, Mbour ou Joal-Fadiouth.'
      },
      {
        title: 'Exercice',
        statement: 'Quelles mesures permettent de lutter contre l’épuisement des ressources halieutiques ?',
        solution: 'Instaurer des périodes de repos biologique, interdire les filets à mailles trop fines, contrôler les licences industrielles et lutter contre la pêche illicite.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Le phénomène d’upwelling désigne :',
        options: [
          'La fonte des icebergs',
          'La remontée d’eaux profondes froides et riches en nutriments vers la surface',
          'Un type de chalutier',
          'La baisse du niveau des mers'
        ],
        correctIndex: 1,
        explanation: 'L’upwelling stimule la production de plancton et attire de grands bancs de poissons.'
      },
      {
        title: 'Exercice',
        statement: 'Au Sénégal, quel secteur assure l’essentiel des captures débarquées et de la consommation locale ?',
        options: ['La pêche artisanale piroguière', 'L’aquaculture en serre', 'Les brise-glaces polaires', 'La pêche baleinière'],
        correctIndex: 0,
        explanation: 'La pêche artisanale mobilise des milliers de pirogues et fait vivre toute la filière côtière.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle est la largeur maximale d’une Zone Économique Exclusive (ZEE) ?',
        options: ['12 milles nautiques', '200 milles nautiques', '1 000 km', '50 km'],
        correctIndex: 1,
        explanation: 'Fixée par la Convention de Montego Bay (1982) à 200 milles marins.'
      },
      {
        title: 'Exercice',
        statement: 'Quel pays domine très largement l’aquaculture mondiale ?',
        options: ['La Chine', 'La Suisse', 'Le Mali', 'L’Australie'],
        correctIndex: 0,
        explanation: 'La Chine réalise à elle seule plus de la moitié de la production aquacole mondiale.'
      }
    ],
    lexicon: [
      { term: 'Surpêche', definition: 'Prélèvement de poissons à un rythme supérieur à leur capacité naturelle de reproduction.' },
      { term: 'Aquaculture', definition: 'Élevage contrôlé d’espèces aquatiques (poissons, crustacés, coquillages) en eau douce ou marine.' }
    ]
  },
  {
    id: '1ere-geo-14-milieu-urbain-fonctions',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 14,
    title: 'Le milieu urbain : définition et fonctions des villes',
    subtitle: 'Critères statistiques, morphologie et fonctions urbaines',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Comprendre pourquoi la définition statistique de la ville varie selon les pays',
      'Identifier les critères qualitatifs du milieu urbain (densité, bâti, activités non agricoles)',
      'Classer les fonctions des villes et définir un réseau urbain'
    ],
    memo: ['Une ville se définit par un seuil démographique (variable : 2 000 hab. en France, souvent 10 000 ou chef-lieu au Sénégal), un habitat continu et dense, et la prédominance d’activités non agricoles (industrie, commerce, services).'],
    sections: [
      {
        title: '1. Comment définir la ville ?',
        paragraphs: ['Il n’existe pas de seuil universel : le Danemark classe ville toute agglomération de 200 habitants, la France 2 000 habitants agglomérés, le Japon 50 000 habitants. On combine donc le critère numérique à la densité du bâti et à la domination des secteurs secondaire et tertiaire.'],
        table: {
          headers: ['Fonction urbaine', 'Rôle et exemples'],
          rows: [
            ['Politique et administrative', 'Capitales, préfectures, ministères (Dakar, Washington, Brasilia)'],
            ['Commerciale et portuaire', 'Échanges, marchés, ports (Dakar, Rotterdam, Singapour, Kaolack)'],
            ['Industrielle', 'Production manufacturière (Ruhr, Shenzhen, Rufisque/Diamniadio)'],
            ['Religieuse et culturelle', 'Pèlerinages, universités (Touba, Tivaouane, La Mecque, Oxford)']
          ]
        }
      },
      {
        title: '2. Rayonnement et réseau urbain',
        paragraphs: ['Une ville exerce une influence sur sa région (aire d’attraction) en fournissant emplois, hôpitaux, lycées/universités et commerces. Lorsqu’une seule ville domine très largement toutes les autres du pays (comme Dakar au Sénégal ou Abidjan en Côte d’Ivoire), on parle de macrocéphalie urbaine.'],
        callouts: [{
          type: 'tip',
          title: 'Site vs Situation',
          body: 'Le « site » est le cadre topographique immédiat (presqu’île du Cap-Vert pour Dakar) ; la « situation » est sa position géographique régionale ou mondiale (carrefour maritime atlantique).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Distinguez le site et la situation de la ville de Saint-Louis du Sénégal.',
        solution: 'Site : île et langue de Barbarie à l’embouchure du fleuve Sénégal ; situation : carrefour entre Sahel, océan Atlantique et vallée du fleuve.'
      },
      {
        title: 'Exercice',
        statement: 'Qu’appelle-t-on la « macrocéphalie urbaine » ?',
        solution: 'Le déséquilibre d’un réseau urbain où la ville principale (souvent la capitale) concentre une part écrasante de la population urbaine, des industries et des services du pays.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux villes sénégalaises à forte fonction religieuse.',
        solution: 'Touba et Tivaouane (ainsi que Médina Baye à Kaolack, Popenguine...).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel critère distingue universellement la ville de la campagne malgré les différences de seuils ?',
        options: [
          'La présence d’un aéroport international',
          'La densité du bâti et la prédominance d’activités non agricoles (tertiaire, industrie)',
          'Un climat froid',
          'Une altitude supérieure à 500 m'
        ],
        correctIndex: 1,
        explanation: 'Les citadins travaillent majoritairement hors de l’agriculture.'
      },
      {
        title: 'Exercice',
        statement: 'La ville de Touba au Sénégal illustre particulièrement :',
        options: [
          'Une ville exclusivement portuaire',
          'Une croissance urbaine rapide portée par une fonction religieuse et commerciale',
          'Une capitale administrative coloniale',
          'Une station de ski'
        ],
        correctIndex: 1,
        explanation: 'Touba est devenue la deuxième agglomération du Sénégal.'
      },
      {
        title: 'Exercice',
        statement: 'La « situation » d’une ville désigne :',
        options: [
          'Le nombre de feux rouges',
          'Sa position relative à grande échelle (carrefour maritime, fluvial, routier)',
          'La pente d’une seule rue',
          'Son budget annuel'
        ],
        correctIndex: 1,
        explanation: 'La situation explique l’importance stratégique et commerciale d’une ville.'
      },
      {
        title: 'Exercice',
        statement: 'On parle de macrocéphalie urbaine lorsque :',
        options: [
          'Toutes les villes ont exactement la même taille',
          'La métropole principale est plusieurs fois plus peuplée et puissante que la deuxième ville du pays',
          'Il n’y a aucune ville',
          'La capitale est inhabitée'
        ],
        correctIndex: 1,
        explanation: 'Dakar concentre environ la moitié de la population urbaine du Sénégal.'
      }
    ],
    lexicon: [
      { term: 'Agglomération', definition: 'Ensemble formé par une ville-centre et ses banlieues continues.' },
      { term: 'Macrocéphalie urbaine', definition: 'Domination écrasante d’une unique métropole sur l’ensemble du réseau urbain national.' }
    ]
  },
  {
    id: '1ere-geo-15-urbanisation-monde',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 15,
    title: 'L’urbanisation dans le monde',
    subtitle: 'Croissance urbaine Nord/Sud, mégapoles et métropolisation',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer taux d’urbanisation et rythme de croissance urbaine',
      'Comparer l’urbanisation achevée des pays du Nord et l’explosion urbaine actuelle du Sud',
      'Définir mégapole, mégalopole et métropole mondiale'
    ],
    memo: ['Depuis 2007, plus de la moitié de l’humanité vit en ville (~57 % aujourd’hui). Le taux d’urbanisation est plus élevé au Nord (75-85 %), mais la croissance urbaine la plus rapide se produit aujourd’hui en Afrique et en Asie.'],
    sections: [
      {
        title: '1. Taux d’urbanisation vs croissance urbaine',
        paragraphs: ['Le taux d’urbanisation mesure la part de la population urbaine dans la population totale (Population urbaine / Population totale × 100). En Europe ou en Amérique du Nord, l’urbanisation est ancienne et stabilisée autour de 80 %. En Afrique subsaharienne, le taux d’urbanisation reste encore proche de 43-48 % (environ 49 % au Sénégal), mais les villes croissent très vite sous l’effet de l’accroissement naturel urbain et de l’exode rural.'],
        table: {
          headers: ['Concept', 'Définition', 'Exemples'],
          rows: [
            ['Mégapole', 'Agglomération dépassant 10 millions d’habitants', 'Tokyo, Delhi, Shanghai, Lagos, Le Caire, Kinshasa'],
            ['Mégalopole', 'Vaste région urbaine polycentrique reliant plusieurs grandes métropoles', 'BosWash (États-Unis), Dorsale européenne, Mégalopole japonaise'],
            ['Métropole mondiale (ville globale)', 'Ville concentrant pouvoirs financier, politique et informationnel mondiaux', 'New York, Londres, Tokyo, Paris']
          ]
        }
      },
      {
        title: '2. Des mégapoles majoritairement au Sud',
        paragraphs: ['Alors qu’en 1950 les plus grandes villes étaient au Nord (New York, Londres), la majorité des mégapoles de plus de 10 millions d’habitants se situent désormais dans les pays du Sud (Asie, Amérique latine, Afrique : Lagos, Le Caire, Kinshasa).'],
        callouts: [{
          type: 'tip',
          title: 'Ne pas confondre Mégapole et Mégalopole',
          body: 'Mégapole = UNE très grande agglomération (> 10 M hab.). Mégalopole = UN CHAPELET continu de plusieurs grandes villes reliées par des réseaux denses.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un pays de 20 millions d’habitants compte 9,6 millions de citadins. Calculez son taux d’urbanisation.',
        solution: '(9,6 / 20) × 100 = 48 %.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi la croissance urbaine africaine est-elle aujourd’hui la plus rapide du monde ?',
        solution: 'Elle cumule un fort accroissement naturel à l’intérieur même des villes et la poursuite de l’exode rural.'
      },
      {
        title: 'Exercice',
        statement: 'Distinguez une mégapole d’une métropole mondiale.',
        solution: 'Une mégapole se définit par sa taille démographique (> 10 M hab.) ; une métropole mondiale se définit par son rayonnement économique, financier et décisionnel planétaire.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Depuis quelle année environ la population mondiale est-elle majoritairement urbaine (> 50 %) ?',
        options: ['1900', '1950', '2007', '2025'],
        correctIndex: 2,
        explanation: 'L’humanité a franchi le seuil historique des 50 % de citadins en 2007.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle région du monde connaît aujourd’hui le rythme de croissance urbaine le plus rapide ?',
        options: ['L’Europe occidentale', 'L’Afrique subsaharienne et l’Asie du Sud', 'Le Japon', 'L’Amérique du Nord'],
        correctIndex: 1,
        explanation: 'Les villes africaines doublent de population en quelques décennies.'
      },
      {
        title: 'Exercice',
        statement: 'Une agglomération dépassant 10 millions d’habitants s’appelle :',
        options: ['Une bastide', 'Une mégapole', 'Un bourg rural', 'Une ZEE'],
        correctIndex: 1,
        explanation: 'Lagos, Le Caire et Kinshasa sont les trois plus grandes mégapoles d’Afrique.'
      },
      {
        title: 'Exercice',
        statement: 'Le taux d’urbanisation le plus élevé (> 80 %) s’observe actuellement :',
        options: [
          'Dans les pays développés et en Amérique latine',
          'En Afrique de l’Est',
          'En Asie centrale rurale',
          'Dans les PMA'
        ],
        correctIndex: 0,
        explanation: 'L’Amérique du Sud et les pays développés dépassent souvent 80 % de citadins.'
      }
    ],
    lexicon: [
      { term: 'Taux d’urbanisation', definition: 'Pourcentage de la population totale d’un territoire résidant en milieu urbain.' },
      { term: 'Périurbanisation', definition: 'Extension de l’habitat urbain et des modes de vie citadins dans les couronnes rurales périphériques.' }
    ]
  },
  {
    id: '1ere-geo-16-industrie-ville',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 16,
    title: 'L’industrie dans la ville',
    subtitle: 'Localisation industrielle, zones franches, technopoles et désindustrialisation',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer les liens historiques entre industrialisation et croissance urbaine',
      'Comprendre la relocalisation des usines vers les périphéries, zones portuaires et technopoles',
      'Identifier l’exemple de Diamniadio et de la zone portuaire de Dakar'
    ],
    memo: ['Née au cœur des villes au XIXe siècle, l’industrie s’est progressivement déplacée vers les périphéries, les zones industrialo-portuaires (ZIP) et les parcs industriels dédiés (comme Diamniadio au Sénégal) pour disposer d’espace et réduire les nuisances.'],
    sections: [
      {
        title: '1. De l’usine urbaine aux zones industrielles périphériques',
        paragraphs: ['Au XIXe siècle, les usines s’implantaient près des gares, canaux et bassins de main-d’œuvre urbains. Aujourd’hui, le manque de place, le prix du foncier, les embouteillages et les normes environnementales poussent les industries hors des centres-villes vers des zones industrielles aménagées ou des Zones Industrialo-Portuaires (ZIP).'],
        table: {
          headers: ['Type d’espace industriel', 'Atouts recherchés', 'Exemples'],
          rows: [
            ['Zone industrialo-portuaire (ZIP)', 'Accès direct aux navires pour matières premières et export', 'Rotterdam, Dakar (Bel-Air / port), Tanger-Med'],
            ['Parc industriel / Zone économique spéciale', 'Terrains équipés, avantages fiscaux, proximité autoroutière', 'Parc industriel de Diamniadio (Sénégal), Shenzhen'],
            ['Technopole', 'Synergie entre universités, laboratoires R&D et start-ups high-tech', 'Silicon Valley, Sophia Antipolis']
          ]
        }
      },
      {
        title: '2. Friches industrielles et tertiarisation des centres',
        paragraphs: ['Dans les anciennes villes industrielles du Nord, la désindustrialisation et les délocalisations ont laissé des friches reconverties en logements, musées ou bureaux. Dans les villes du Sud, l’industrie cohabite entre usines formelles (agroalimentaire, cimenterie, textile) et un vaste artisanat de production urbain.'],
        callouts: [{
          type: 'note',
          title: 'Pôle urbain de Diamniadio',
          body: 'Situé à 30 km de Dakar près de l’autoroute à péage, du TER et de l’aéroport AIBD, Diamniadio vise à désengorger la capitale et à accueillir parcs industriels et ministères.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Citez trois raisons expliquant le départ des usines hors des centres-villes.',
        solution: 'Coût élevé du foncier central, manque de surface pour s’agrandir, congestion routière pour les camions et nuisances (bruit, pollution).'
      },
      {
        title: 'Exercice',
        statement: 'Quels atouts logistiques expliquent le choix de Diamniadio pour un parc industriel ?',
        solution: 'Proximité du port de Dakar, de l’aéroport international Blaise Diagne (AIBD), de l’autoroute et du TER.'
      },
      {
        title: 'Exercice',
        statement: 'Qu’est-ce qu’une technopole ?',
        solution: 'Un espace aménagé regroupant entreprises de haute technologie, centres de recherche et universités.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Une Zone Industrialo-Portuaire (ZIP) associe :',
        options: [
          'Un port maritime en eau profonde et des industries lourdes/logistiques',
          'Uniquement des fermes laitières',
          'Des pistes de ski et des hôtels',
          'Un désert sans routes'
        ],
        correctIndex: 0,
        explanation: 'Elle réduit les coûts de rupture de charge pour les matières importées et produits exportés.'
      },
      {
        title: 'Exercice',
        statement: 'Dans les métropoles du Nord, les anciens terrains d’usines abandonnés s’appellent :',
        options: ['Des technopoles', 'Des friches industrielles', 'Des bidonvilles', 'Des belts'],
        correctIndex: 1,
        explanation: 'Elles font souvent l’objet de projets de réhabilitation urbaine.'
      },
      {
        title: 'Exercice',
        statement: 'La Silicon Valley en Californie est l’exemple mondial le plus célèbre de :',
        options: ['Friche minière', 'Technopole (pôle de haute technologie)', 'Zone pastorale', 'Port de pêche artisanale'],
        correctIndex: 1,
        explanation: 'Elle associe l’université de Stanford, capitaux-risqueurs et géants du numérique.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi de nombreuses industries de biens de consommation ont-elles été délocalisées vers l’Asie ou certains pays émergents ?',
        options: [
          'Coût plus faible de la main-d’œuvre et accès à de nouveaux marchés en croissance',
          'Absence de ports en Asie',
          'Interdiction de vendre aux États-Unis',
          'Climat plus froid'
        ],
        correctIndex: 0,
        explanation: 'Les firmes multinationales optimisent leurs coûts de production dans une division internationale du travail.'
      }
    ],
    lexicon: [
      { term: 'Technopole', definition: 'Parc d’activités réunissant recherche scientifique, enseignement supérieur et industries innovantes.' },
      { term: 'Friche industrielle', definition: 'Terrain et bâtiments industriels laissés à l’abandon après la fermeture d’une usine.' }
    ]
  },
  {
    id: '1ere-geo-17-commerce-services-ville',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 17,
    title: 'Commerce et services en milieu urbain',
    subtitle: 'Centralité (CBD), centres commerciaux et secteur informel',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer l’organisation des services et commerces dans la ville (centre des affaires, périphéries)',
      'Comprendre le rôle économique et social du secteur informel dans les villes du Sud',
      'Analyser la montée du e-commerce et des services numériques (mobile money)'
    ],
    memo: ['Les villes concentrent les fonctions tertiaires : commerces, banques, santé, enseignement, administration. Dans les villes du Sud, le tertiaire moderne (banques, malls, Plateau de Dakar) coexiste avec un secteur informel très actif.'],
    sections: [
      {
        title: '1. Hiérarchie des commerces et quartiers d’affaires',
        paragraphs: ['Les services rares et décisionnels (sièges bancaires, assurances, cabinets juridiques, hôtels) se concentrent dans le quartier central des affaires (CBD : Manhattan à New York, Plateau à Dakar) où le prix du m² est le plus élevé. À l’inverse, les grands centres commerciaux (malls) et hypermarchés s’installent souvent aux nœuds routiers périphériques.'],
        table: {
          headers: ['Tertiaire urbain', 'Caractéristiques', 'Exemples à Dakar / Afrique'],
          rows: [
            ['Tertiaire supérieur / formel', 'Entreprises déclarées, emplois qualifiés, forte productivité', 'Banques du Plateau, télécoms, assurances, universités'],
            ['Grandes surfaces et e-commerce', 'Chaînes de distribution, livraison rapide', 'Centres commerciaux (Sea Plaza, Auchan, Jumia)'],
            ['Secteur informel', 'Petits commerces non enregistrés, flexibilité, micro-crédits', 'Marchés (Sandaga, Colobane), marchands ambulants, ateliers de quartier']
          ]
        }
      },
      {
        title: '2. Le poids du secteur informel au Sud',
        paragraphs: ['Dans de nombreuses métropoles africaines, le secteur informel fournit 60 à 80 % des emplois urbains : commerce de détail fractionné (vente à l’unité adaptée aux petits budgets), réparation, transport artisanal (cars rapides, taxis, motos-taxis). Il amortit le chômage urbain mais offre peu de protection sociale et échappe souvent à l’impôt.'],
        callouts: [{
          type: 'tip',
          title: 'Inclusion financière numérique',
          body: 'Le mobile money (Wave, Orange Money) transforme rapidement le petit commerce urbain africain en facilitant les paiements sans compte bancaire classique.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quel quartier de Dakar joue le rôle de Central Business District (CBD) ?',
        solution: 'Le Plateau (concentration des banques, ministères, ambassades et sièges d’entreprises).'
      },
      {
        title: 'Exercice',
        statement: 'Expliquez pourquoi le secteur informel est à la fois un amortisseur social et un défi pour l’État.',
        solution: 'Il fournit des revenus et des biens abordables à la majorité des citadins (amortisseur), mais prive l’État de recettes fiscales et laisse les travailleurs sans couverture sociale.'
      },
      {
        title: 'Exercice',
        statement: 'Comment la vente de produits en très petites quantités (sachets, à l’unité) dans les quartiers populaires s’adapte-t-elle aux revenus ?',
        solution: 'Elle permet aux ménages à revenus journaliers irréguliers d’acheter selon leurs moyens immédiats.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Que signifie l’acronyme CBD en géographie urbaine ?',
        options: [
          'Centre de Bâtiment Durable',
          'Central Business District (quartier central des affaires)',
          'Comité des Banques de Dakar',
          'Croissance Brute Démographique'
        ],
        correctIndex: 1,
        explanation: 'Le CBD regroupe les fonctions de commandement économique et financier au cœur de la métropole.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle part des emplois urbains représente souvent le secteur informel en Afrique subsaharienne ?',
        options: ['Moins de 5 %', 'Entre 60 % et 80 %', 'Exactement 10 %', '0 %'],
        correctIndex: 1,
        explanation: 'Il constitue le principal pourvoyeur d’emplois pour les jeunes et les femmes en ville.'
      },
      {
        title: 'Exercice',
        statement: 'Les services « rares » (chirurgie spécialisée, siège de banque internationale, bourse) se localisent surtout :',
        options: [
          'Dans les petits villages isolés',
          'Au sommet de la hiérarchie urbaine (grandes métropoles)',
          'Uniquement dans les forêts',
          'Dans chaque hameau'
        ],
        correctIndex: 1,
        explanation: 'Ils nécessitent une vaste clientèle et une main-d’œuvre très qualifiée.'
      },
      {
        title: 'Exercice',
        statement: 'Quel outil numérique a fortement facilité les transactions du petit commerce urbain au Sénégal ?',
        options: ['Le télégraphe', 'Le paiement mobile (mobile money)', 'Le chèque en or', 'Le troc'],
        correctIndex: 1,
        explanation: 'Les portefeuilles mobiles sécurisent et accélèrent les paiements quotidiens.'
      }
    ],
    lexicon: [
      { term: 'Secteur informel', definition: 'Ensemble des activités économiques légales mais non enregistrées officiellement sur le plan fiscal et social.' },
      { term: 'CBD', definition: 'Central Business District : quartier central regroupant gratte-ciel de bureaux, banques et commerces de haut niveau.' }
    ]
  },
  {
    id: '1ere-geo-18-problemes-urbains-tiers-monde',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 18,
    title: 'Les problèmes urbains dans les villes du Tiers-Monde',
    subtitle: 'Bidonvilles, saturation des transports, inondations et solutions durables',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer le décalage entre croissance démographique urbaine et capacité d’équipement',
      'Décrire les principaux maux urbains (habitat précaire, congestion, assainissement, chômage)',
      'Analyser les politiques d’aménagement urbain (ex. TER/BRT et restructuration à Dakar)'
    ],
    memo: ['Dans les villes du Sud, la population croît plus vite que les infrastructures et les emplois formels, engendrant habitat spontané (bidonvilles), congestion routière, problèmes de déchets/inondations et insécurité.'],
    sections: [
      {
        title: '1. Des défis sociaux, environnementaux et de mobilité',
        paragraphs: ['L’arrivée rapide de nouveaux habitants et le coût élevé du foncier légal poussent de nombreux ménages vers des quartiers non lotis ou inondables en périphérie (bidonvilles, favelas au Brésil, quartiers irréguliers). Le sous-équipement en réseaux d’égouts et de drainage provoque des inondations récurrentes pendant l’hivernage (ex. banlieue de Dakar), tandis que la concentration des emplois au centre engendre des embouteillages quotidiens.'],
        table: {
          headers: ['Problème urbain', 'Manifestations', 'Pistes de solutions'],
          rows: [
            ['Logement & foncier', 'Bidonvilles, quartiers précaires sans titre foncier', 'Restructuration urbaine, logements sociaux, villes nouvelles (Diamniadio)'],
            ['Transports', 'Congestion, pollution, temps de trajet très longs', 'Transports collectifs capacitaires (TER, BRT à Dakar)'],
            ['Environnement & santé', 'Déchets non collectés, inondations, manque d’eau potable', 'Bassins de rétention, canaux de drainage, tri et recyclage'],
            ['Emploi & sécurité', 'Sous-emploi des jeunes, précarité informelle', 'Formation professionnelle, soutien aux PME, éclairage public']
          ]
        }
      },
      {
        title: '2. Vers des villes africaines plus durables',
        paragraphs: ['Les États et municipalités combinent désormais modernisation des transports de masse (Train Express Régional et Bus Rapid Transit à Dakar, métro d’Abidjan/Addis-Abeba), programmes de relogement et aménagement de pôles secondaires pour rééquilibrer le territoire.'],
        callouts: [{
          type: 'note',
          title: 'Macrocéphalie et congestion',
          body: 'À Dakar, la configuration en presqu’île (goulet d’étranglement géographique) accentue la saturation routière entre la banlieue (Pikine, Guédiawaye, Keur Massar) et le Plateau.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pourquoi parle-t-on souvent d’« urbanisation sans industrialisation » dans certaines villes d’Afrique subsaharienne ?',
        solution: 'Parce que la croissance urbaine a devancé la création d’usines et d’emplois formels, contraignant la majorité des nouveaux citadins au secteur informel.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux grands projets de transport collectif visant à décongestionner l’agglomération dakaroise.',
        solution: 'Le Train Express Régional (TER) reliant Dakar à Diamniadio/AIBD et le Bus Rapid Transit (BRT) sur voie dédiée.'
      },
      {
        title: 'Exercice',
        statement: 'Comment les inondations urbaines s’expliquent-elles dans certaines banlieues construites sans plan d’urbanisme ?',
        solution: 'Occupation de zones basses/marécageuses naturelles, imperméabilisation des sols par le béton et insuffisance des réseaux de drainage des eaux pluviales.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La cause fondamentale de la crise des équipements dans les métropoles du Sud est :',
        options: [
          'La baisse rapide de la population urbaine',
          'Une croissance démographique urbaine plus rapide que les investissements publics en infrastructures',
          'L’absence de jeunes',
          'Un excès de transports en commun'
        ],
        correctIndex: 1,
        explanation: 'Les budgets municipaux peinent à suivre le rythme annuel d’arrivée de nouveaux habitants.'
      },
      {
        title: 'Exercice',
        statement: 'Au Brésil, les quartiers d’habitat précaire et informel s’appellent :',
        options: ['Les favelas', 'Les belts', 'Les technopoles', 'Les townships nord-américains'],
        correctIndex: 0,
        explanation: 'Favelas au Brésil, bidonvilles au Maghreb/Afrique francophone, slums en anglais.'
      },
      {
        title: 'Exercice',
        statement: 'Quel transport en commun sur voie réservée (BRT) complète le TER à Dakar ?',
        options: [
          'Un téléphérique polaire',
          'Un bus rapide sur couloir dédié (Bus Rapid Transit)',
          'Un canal navigable',
          'Un train à vapeur'
        ],
        correctIndex: 1,
        explanation: 'Le BRT relie Guédiawaye au centre de Dakar en site propre.'
      },
      {
        title: 'Exercice',
        statement: 'L’imperméabilisation des sols en ville aggrave principalement :',
        options: ['Les inondations lors des fortes pluies', 'La production de blé', 'La baisse des températures polaires', 'L’exode vers la mer'],
        correctIndex: 0,
        explanation: 'L’eau de pluie ne s’infiltre plus dans le sol et ruisselle brutalement.'
      }
    ],
    lexicon: [
      { term: 'Bidonville', definition: 'Quartier urbain précaire construit sans autorisation légale ni équipements de base (eau, égouts, voirie).' },
      { term: 'Congestion urbaine', definition: 'Saturation des axes de circulation entraînant embouteillages, perte de temps et pollution.' }
    ]
  },
  {
    id: '1ere-geo-19-transports-telecommunications',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 19,
    title: 'Transports et télécommunications dans la mondialisation',
    subtitle: 'Conteneurisation, hubs maritimes/aériens et câbles sous-marins',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer le rôle de la conteneurisation et des grands corridors maritimes dans les échanges',
      'Définir un hub portuaire ou aéroportuaire et l’intermodalité',
      'Comprendre les infrastructures numériques (câbles sous-marins) et la fracture numérique'
    ],
    memo: ['La mondialisation repose sur l’effondrement des coûts de transport (conteneurisation) et l’instantanéité des communications (câbles sous-marins de fibre optique, satellites), mais creuse l’écart entre pôles hyperconnectés et espaces enclavés.'],
    sections: [
      {
        title: '1. La révolution des transports : conteneurisation et hubs',
        paragraphs: ['Plus de 80 % du commerce mondial en volume circule par voie maritime. L’invention du conteneur standardisé (EVP) permet l’intermodalité (passage rapide du porte-conteneurs au train ou au camion sans ouvrir la marchandise). Les routes maritimes majeures relient Asie orientale, Europe et Amérique du Nord via des détroits et canaux stratégiques (Malacca, Suez, Panama).'],
        table: {
          headers: ['Mode', 'Usage dominant', 'Infrastructures clés'],
          rows: [
            ['Maritime', 'Marchandises lourdes, conteneurs, hydrocarbures', 'Ports en eau profonde (Shanghai, Singapour, Rotterdam, Tanger-Med, Dakar/Ndayane)'],
            ['Aérien', 'Passagers longue distance, fret léger/périssable à haute valeur', 'Hubs internationaux (Dubaï, Atlanta, Paris, AIBD Dakar)'],
            ['Télécommunications', 'Données financières, internet, appels', 'Câbles sous-marins en fibre optique, data centers, 4G/5G']
          ]
        }
      },
      {
        title: '2. Fracture numérique et désenclavement',
        paragraphs: ['Près de 98 % du trafic internet mondial transite par des câbles sous-marins en fibre optique atterrissant dans les villes côtières (comme Dakar pour plusieurs câbles atlantiques). Si la téléphonie mobile progresse vite en Afrique, des inégalités d’accès au haut débit persistent entre métropoles et zones rurales enclavées (fracture numérique).'],
        callouts: [{
          type: 'tip',
          title: 'Intermodalité',
          body: 'Un port performant comme Dakar ou Tanger-Med doit être relié efficacement à son hinterland par autoroutes et voies ferrées.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Comment le conteneur a-t-il transformé le transport mondial de marchandises ?',
        solution: 'Il a standardisé les dimensions, accéléré le chargement/déchargement dans les ports, réduit les vols/avaries et permis l’intermodalité (bateau-train-camion).'
      },
      {
        title: 'Exercice',
        statement: 'Par quel support physique transite l’écrasante majorité des données internet entre continents ?',
        solution: 'Par des câbles sous-marins en fibre optique posés au fond des océans.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux détroits ou canaux stratégiques pour la navigation maritime mondiale.',
        solution: 'Le canal de Suez, le canal de Panama, le détroit de Malacca, Ormuz ou Gibraltar.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle part approximative du commerce mondial en volume est transportée par mer ?',
        options: ['10 %', '35 %', 'Plus de 80 %', '100 %'],
        correctIndex: 2,
        explanation: 'Le transport maritime reste le moyen le plus économique pour les gros volumes.'
      },
      {
        title: 'Exercice',
        statement: 'L’intermodalité désigne :',
        options: [
          'L’utilisation successive de plusieurs modes de transport (navire, train, camion) pour une même cargaison conteneurisée',
          'L’interdiction des camions',
          'Un seul type de navire',
          'Le transport uniquement à pied'
        ],
        correctIndex: 0,
        explanation: 'Le conteneur passe d’un mode à l’autre sans manipulation des produits à l’intérieur.'
      },
      {
        title: 'Exercice',
        statement: 'Dans le transport aérien, un « hub » est :',
        options: [
          'Un avion de petite taille',
          'Une grande plate-forme de correspondance concentrant et redistribuant les flux',
          'Une piste en terre',
          'Une compagnie maritime'
        ],
        correctIndex: 1,
        explanation: 'Les voyageurs ou colis y transitent vers de multiples destinations régionales ou mondiales.'
      },
      {
        title: 'Exercice',
        statement: 'La « fracture numérique » traduit :',
        options: [
          'La coupure d’un seul câble',
          'Les inégalités d’accès et de maîtrise des technologies numériques (internet haut débit) selon les territoires et revenus',
          'La disparition des téléphones mobiles',
          'L’excès de fibres optiques dans les déserts'
        ],
        correctIndex: 1,
        explanation: 'Elle oppose régions hyperconnectées et zones rurales ou défavorisées.'
      }
    ],
    lexicon: [
      { term: 'Conteneurisation', definition: 'Généralisation de caisses métalliques standardisées (EVP) facilitant le transport maritime et intermodal.' },
      { term: 'Hub', definition: 'Nœud de correspondance majeur où convergent et d’où repartent de nombreux flux de transport.' }
    ]
  },
  {
    id: '1ere-geo-20-monnaie-bourses',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 20,
    title: 'Monnaie, banques et places boursières mondiales',
    subtitle: 'Devises dominantes, bourses mondiales et finance en Afrique',
    duration: '35 min',
    difficulty: 'Moyen',
    objectives: [
      'Identifier les principales devises internationales (dollar, euro, yen, yuan)',
      'Localiser les grandes places financières mondiales (New York, Londres, Tokyo, Hong Kong) et régionales (BRVM)',
      'Comprendre le fonctionnement continu de la finance mondiale et ses risques (crises, paradis fiscaux)'
    ],
    memo: ['La finance mondiale fonctionne 24h/24 autour d’un réseau de grandes places boursières (New York, Londres, Tokyo, Francfort, Hong Kong) et de monnaies de réserve dominées par le dollar américain et l’euro.'],
    sections: [
      {
        title: '1. Devises clés et réseau des places boursières',
        paragraphs: ['Le dollar américain (USD) reste la première monnaie de facturation du commerce mondial (pétrole, matières premières) et de réserve des banques centrales, suivi de l’euro (EUR). Grâce aux fuseaux horaires, les marchés financiers tournent en continu : Asie (Tokyo, Hong Kong, Singapour), puis Europe (Londres, Francfort, Paris), puis Amérique (New York — Wall Street).'],
        table: {
          headers: ['Échelle', 'Place financière / Institution', 'Rôle'],
          rows: [
            ['Mondiale', 'Wall Street (New York), City (Londres), Tokyo, Hong Kong', 'Cotations des géants mondiaux, devises, matières premières'],
            ['Africaine', 'Johannesburg (JSE), Casablanca, Lagos, Nairobi, BRVM (Abidjan)', 'Financement des entreprises et États africains'],
            ['Offshore', 'Paradis fiscaux (Îles Caïmans, Luxembourg, etc.)', 'Optimisation/évasion fiscale et secret bancaire']
          ]
        }
      },
      {
        title: '2. Globalisation financière et risques systémiques',
        paragraphs: ['La déréglementation et l’informatisation permettent aux capitaux de circuler instantanément d’une bourse à l’autre. Si cela facilite l’investissement international, cela favorise aussi la spéculation rapide et la contagion des crises financières (comme en 2008). En Afrique de l’Ouest, la BRVM (Abidjan) finance les grandes sociétés et emprunts publics des 8 pays de l’UEMOA.'],
        callouts: [{
          type: 'note',
          title: 'La BRVM',
          body: 'La Bourse Régionale des Valeurs Mobilières (BRVM), commune aux huit pays de l’UEMOA, cote notamment des entreprises sénégalaises comme Sonatel ou BOA Sénégal.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pourquoi dit-on que la finance mondiale fonctionne 24 heures sur 24 ?',
        solution: 'Parce que lorsque les bourses américaines ferment, les places asiatiques (Tokyo, Hong Kong) ouvrent, suivies par l’Europe (Londres, Paris), assurant un relais continu.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle devise domine encore les transactions de pétrole et les réserves mondiales ?',
        solution: 'Le dollar américain (USD).'
      },
      {
        title: 'Exercice',
        statement: 'Quel rôle joue la BRVM pour les entreprises des pays de l’UEMOA ?',
        solution: 'Elle permet aux entreprises et États d’émettre des actions ou obligations pour lever des capitaux à long terme à l’échelle régionale.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle place financière demeure la première bourse mondiale par capitalisation ?',
        options: ['Dakar', 'New York (Wall Street)', 'Abidjan', 'Genève'],
        correctIndex: 1,
        explanation: 'Le NYSE et le NASDAQ à New York dominent la capitalisation boursière mondiale.'
      },
      {
        title: 'Exercice',
        statement: 'Où siège la Bourse Régionale des Valeurs Mobilières (BRVM) de l’UEMOA ?',
        options: ['À Dakar', 'À Abidjan', 'À Lomé', 'À Niamey'],
        correctIndex: 1,
        explanation: 'Le siège central de la BRVM est à Abidjan, avec des antennes nationales dans chaque État membre.'
      },
      {
        title: 'Exercice',
        statement: 'Un « paradis fiscal » attire les capitaux par :',
        options: [
          'Des impôts très élevés',
          'Une fiscalité nulle ou très faible et une forte opacité financière',
          'L’interdiction des banques',
          'Ses usines sidérurgiques'
        ],
        correctIndex: 1,
        explanation: 'Ces territoires privent les États d’importantes recettes fiscales.'
      },
      {
        title: 'Exercice',
        statement: 'La principale monnaie de réserve mondiale utilisée par les banques centrales est :',
        options: ['Le dollar américain', 'Le yen', 'Le franc suisse', 'Le real brésilien'],
        correctIndex: 0,
        explanation: 'Le dollar représente encore près de 58-60 % des réserves officielles mondiales.'
      }
    ],
    lexicon: [
      { term: 'Place financière', definition: 'Ville concentrant bourses, grandes banques, assureurs et gestionnaires de capitaux.' },
      { term: 'Monnaie de réserve', definition: 'Devise étrangère détenue par les banques centrales pour régler les échanges internationaux et stabiliser leur monnaie.' }
    ]
  },
  {
    id: '1ere-geo-21-commerce-mondial-echange-inegal',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 21,
    title: 'Le commerce mondial et l’échange inégal',
    subtitle: 'Triade élargie, OMC, balance commerciale et termes de l’échange',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Décrire la géographie des échanges mondiaux (pôles majeurs, montée de la Chine, part de l’Afrique)',
      'Calculer une balance commerciale et définir les termes de l’échange',
      'Expliquer le mécanisme de l’échange inégal et le rôle du commerce équitable'
    ],
    memo: ['Le commerce mondial est dominé par les produits manufacturés et les services échangés entre Asie orientale, Europe et Amérique du Nord. L’Afrique ne pèse qu’environ 2 à 3 % du commerce mondial et souffre souvent de la détérioration des termes de l’échange.'],
    sections: [
      {
        title: '1. Géographie déséquilibrée des échanges',
        paragraphs: ['Plus des trois quarts du commerce mondial s’effectuent au sein ou entre trois grands pôles (Europe, Asie orientale avec la Chine devenue premier exportateur de biens, Amérique du Nord). L’Afrique reste marginalisée (~2-3 % des échanges mondiaux), exportant surtout des matières premières brutes (hydrocarbures, minerais, produits agricoles) et important des biens manufacturés et alimentaires.'],
        table: {
          headers: ['Indicateur', 'Formule / Signification', 'Situation fréquente des pays exportateurs de matières brutes'],
          rows: [
            ['Balance commerciale', 'Exportations (X) - Importations (M)', 'Souvent déficitaire hors pays pétroliers (ex. Sénégal : M > X)'],
            ['Taux de couverture', '(X / M) × 100', 'Inférieur à 100 % en cas de déficit commercial'],
            ['Termes de l’échange', '(Indice prix export / Indice prix import) × 100', 'Dégradation lorsque le prix des matières brutes baisse ou stagne face aux machines importées']
          ]
        }
      },
      {
        title: '2. L’échange inégal et les réponses possibles',
        paragraphs: ['On parle d’échange inégal lorsque les pays du Sud doivent exporter des volumes croissants de matières premières brutes pour importer la même quantité d’équipements industriels coûteux. Face au libre-échange asymétrique (subventions agricoles du Nord, règles de l’OMC), les pays africains misent sur l’industrialisation locale, la diversification des partenaires (Chine, Inde, Turquie) et le commerce équitable.'],
        callouts: [{
          type: 'warning',
          title: 'Commerce équitable',
          body: 'Le commerce équitable garantit aux petits producteurs du Sud un prix minimum rémunérateur et des relations commerciales durables, mais reste encore minoritaire.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un pays exporte pour 3 600 milliards FCFA et importe pour 6 000 milliards FCFA. Calculez sa balance commerciale et son taux de couverture.',
        solution: 'Balance = 3 600 - 6 000 = -2 400 milliards FCFA (déficit). Taux de couverture = (3 600 / 6 000) × 100 = 60 %.'
      },
      {
        title: 'Exercice',
        statement: 'Que signifie une « détérioration des termes de l’échange » pour un pays exportateur de cacao ou de coton ?',
        solution: 'Les prix de ses exportations baissent relativement à ceux des biens manufacturés qu’il importe : son pouvoir d’achat international diminue.'
      },
      {
        title: 'Exercice',
        statement: 'Comment un pays comme le Sénégal peut-il réduire durablement son déficit commercial ?',
        solution: 'En transformant localement ses ressources (phosphates, arachide, pétrole/gaz, produits halieutiques), en produisant davantage de riz/denrées sur place et en développant les services numériques/touristiques.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle est la part approximative de l’Afrique dans le commerce mondial de marchandises ?',
        options: ['Environ 2 à 3 %', 'Environ 25 %', 'Environ 50 %', 'Plus de 70 %'],
        correctIndex: 0,
        explanation: 'La faible industrialisation explique cette part marginale malgré le poids démographique.'
      },
      {
        title: 'Exercice',
        statement: 'Si les importations dépassent les exportations, la balance commerciale est :',
        options: ['Excédentaire', 'Déficitaire', 'Équilibrée', 'Supérieure à 100 %'],
        correctIndex: 1,
        explanation: 'Solde = X - M < 0 signifie un déficit commercial.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle organisation internationale créée en 1995 fixe les règles du commerce mondial et arbitre les différends ?',
        options: ['L’OMC (Organisation Mondiale du Commerce)', 'L’UNESCO', 'La BCEAO', 'La FAO'],
        correctIndex: 0,
        explanation: 'L’OMC a succédé au GATT en 1995.'
      },
      {
        title: 'Exercice',
        statement: 'Un taux de couverture de 120 % signifie que :',
        options: [
          'Les exportations couvrent largement les importations (excédent de 20 %)',
          'Le pays est en déficit grave',
          'Le pays n’exporte rien',
          'Les prix ont augmenté de 120 %'
        ],
        correctIndex: 0,
        explanation: 'X = 1,2 × M.'
      }
    ],
    lexicon: [
      { term: 'Termes de l’échange', definition: 'Rapport entre l’indice des prix des exportations d’un pays et l’indice des prix de ses importations.' },
      { term: 'Balance commerciale', definition: 'Différence entre la valeur des exportations et celle des importations de biens d’un pays sur une année.' }
    ]
  },
  {
    id: '1ere-geo-22-integration-regionale',
    classId: 'premiere',
    subjectId: 'geographie',
    chapterNumber: 22,
    title: 'L’intégration économique régionale',
    subtitle: 'CEDEAO, UEMOA, ZLECAf, Union européenne et AEUMC',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Connaître les étapes de l’intégration économique (zone de libre-échange -> union économique et monétaire)',
      'Comparer les organisations africaines (UEMOA, CEDEAO, ZLECAf) et mondiales (UE, AEUMC/ALENA)',
      'Analyser les acquis et les obstacles à l’intégration en Afrique de l’Ouest'
    ],
    memo: ['L’intégration régionale vise à créer un grand marché intérieur pour stimuler le commerce et peser dans la mondialisation. En Afrique de l’Ouest, l’UEMOA (8 pays, monnaie commune) et la CEDEAO coexistent avec le projet continental de la ZLECAf.'],
    sections: [
      {
        title: '1. Les degrés de l’intégration économique',
        paragraphs: ['Selon Bela Balassa, l’intégration progresse par paliers : 1) Zone de libre-échange (suppression des droits de douane internes, ex. ex-ALENA/AEUMC, ZLECAf) ; 2) Union douanière (tarif extérieur commun, ex. UEMOA/CEDEAO) ; 3) Marché commun (libre circulation des biens, capitaux et travailleurs) ; 4) Union économique et monétaire (monnaie et politiques communes, ex. zone euro, UEMOA).'],
        table: {
          headers: ['Organisation', 'Membres / Espace', 'Degré et caractéristiques'],
          rows: [
            ['UEMOA (1994)', '8 États d’Afrique de l’Ouest', 'Union économique et monétaire (franc CFA, BCEAO, TEC, BRVM)'],
            ['CEDEAO (1975)', 'Afrique de l’Ouest (francophones, anglophones, lusophones)', 'Communauté économique (libre circulation des personnes/biens, passeport CEDEAO)'],
            ['ZLECAf (2018-2021)', 'Pays de l’Union africaine', 'Zone de Libre-Échange Continentale Africaine (plus vaste marché mondial par le nombre d’États)'],
            ['Union européenne (UE)', '27 États européens', 'Marché unique + union monétaire (euro pour 20 États)'],
            ['AEUMC (ex-ALENA)', 'États-Unis, Canada, Mexique', 'Zone de libre-échange sans monnaie unique ni libre circulation totale du travail']
          ]
        }
      },
      {
        title: '2. Bilan et défis en Afrique de l’Ouest',
        paragraphs: ['L’UEMOA et la CEDEAO ont facilité la mobilité des citoyens et harmonisé certaines règles douanières (TEC). Toutefois, le commerce intra-africain reste modeste (~12-15 % du total contre > 60 % en Europe) en raison de productions agricoles/minières similaires et peu complémentaires, du déficit d’infrastructures routières/ferroviaires transfrontalières, des tracasseries routières et des tensions politiques.'],
        callouts: [{
          type: 'tip',
          title: 'ZLECAf',
          body: 'Lancée par l’Union africaine (secrétariat à Accra), la ZLECAf ambitionne de lever progressivement les barrières douanières entre pays africains pour stimuler l’industrialisation intra-africaine.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Classez du moins intégré au plus intégré : union douanière, union économique et monétaire, zone de libre-échange.',
        solution: '1) Zone de libre-échange -> 2) Union douanière -> 3) Union économique et monétaire.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle différence essentielle distingue l’Union européenne de l’AEUMC (ex-ALENA) ?',
        solution: 'L’AEUMC est une simple zone de libre-échange de marchandises/services, alors que l’UE est un marché unique doté d’institutions communes, d’une libre circulation des personnes et d’une monnaie unique pour 20 membres.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux obstacles qui freinent encore le commerce entre pays voisins d’Afrique de l’Ouest.',
        solution: 'La faiblesse des infrastructures de transport transfrontalières, les contrôles/tracasseries douanières et le manque de complémentarité industrielle.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Qu’ajoute une union douanière par rapport à une simple zone de libre-échange ?',
        options: [
          'Une armée unique',
          'Un Tarif Extérieur Commun (TEC) appliqué aux importations venues des pays tiers',
          'Une langue unique obligatoire',
          'La fermeture des frontières internes'
        ],
        correctIndex: 1,
        explanation: 'Tous les membres appliquent les mêmes droits de douane envers le reste du monde.'
      },
      {
        title: 'Exercice',
        statement: 'Combien de pays partagent le franc CFA au sein de l’UEMOA ?',
        options: ['5', '8', '15', '27'],
        correctIndex: 1,
        explanation: 'Huit pays : Bénin, Burkina Faso, Côte d’Ivoire, Guinée-Bissau, Mali, Niger, Sénégal, Togo.'
      },
      {
        title: 'Exercice',
        statement: 'L’acronyme ZLECAf désigne :',
        options: [
          'La Zone de Libre-Échange Continentale Africaine',
          'La Zone Littorale Économique de Dakar',
          'Le Fonds Monétaire Africain',
          'L’Union européenne'
        ],
        correctIndex: 0,
        explanation: 'Projet phare de l’Agenda 2063 de l’Union africaine.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi le commerce intra-africain reste-t-il encore limité (~15 %)?',
        options: [
          'Productions peu complémentaires, infrastructures transfrontalières insuffisantes et barrières non tarifaires',
          'Absence totale de routes',
          'Interdiction de vendre entre voisins',
          'Trop de monnaies identiques'
        ],
        correctIndex: 0,
        explanation: 'Les pays exportent souvent les mêmes matières premières brutes vers l’extérieur.'
      }
    ],
    lexicon: [
      { term: 'Tarif Extérieur Commun (TEC)', definition: 'Grille de droits de douane identique appliquée par tous les membres d’une union douanière aux produits extérieurs.' },
      { term: 'Intégration régionale', definition: 'Processus par lequel des États voisins suppriment leurs barrières économiques et coordonnent leurs politiques.' }
    ]
  }
];
