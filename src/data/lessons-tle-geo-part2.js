export const LESSONS_TLE_GEO_PART2 = [
  {
    id: 'tle-geo-10-modele-japonais',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'Le modèle économique japonais : puissance et défis',
    subtitle: 'Archipel sans ressources devenu géant technologique face au vieillissement',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer comment le Japon a surmonté l’exiguïté montagnarde, les séismes et le manque de matières premières',
      'Caractériser le modèle japonais (mégalopole Tokyo-Osaka, keiretsu, robotique, kaizen)',
      'Analyser les difficultés actuelles (vieillissement démographique, dette, concurrence chinoise/coréenne)'
    ],
    memo: [
      'Archipel montagnard pauvre en matières premières et très exposé aux séismes, le Japon a bâti sa puissance sur l’éducation, la recherche, l’organisation industrielle (toyotisme, keiretsu) et la Mégalopole littorale. Il affronte aujourd’hui déclin démographique, dette publique élevée et concurrence asiatique.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-10-1',
        title: '1. Triomphe de l’organisation sur les contraintes naturelles',
        paragraphs: [
          'Sur un territoire exigu (80 % de montagnes, risque sismique et tsunamis, quasi-absence de pétrole et minerais), le Japon concentre 80 % de sa population et de son industrie sur la façade pacifique : la Mégalopole japonaise (Tokyo-Yokohama, Nagoya, Osaka-Kobe-Kyoto), reliée par le train à grande vitesse Shinkansen et les ports gagnés sur la mer (terre-pleins).',
          'Les grands conglomérats (keiretsu : Toyota, Sony, Mitsubishi) misent sur la qualité totale (toyotisme, zéro défaut) et la robotique.'
        ],
        table: {
          headers: ['Atouts du modèle japonais', 'Défis contemporains'],
          rows: [
            ['Main-d’œuvre très qualifiée, fort investissement R&D (robotique, automobile hybride)', 'Vieillissement record (> 29 % de 65 ans et +) et baisse de la population'],
            ['Ports en eau profonde et haute technologie', 'Dépendance énergétique (aggravée après Fukushima 2011) et matières premières'],
            ['Culture de qualité et d’innovation', 'Stagnation relative depuis les années 1990, dette publique > 250 % du PIB, concurrence de la Chine et Corée']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-10-1',
        title: 'Exercice 1 : Littoralisation',
        statement: 'Pourquoi les grandes usines sidérurgiques et automobiles japonaises sont-elles construites sur des terre-pleins littoraux ?',
        solution: 'Par manque de plaines disponibles à l’intérieur et pour recevoir directement par navires les matières premières importées puis réexporter les produits finis à moindre coût.'
      },
      {
        id: 'ex-tle-geo-10-2',
        title: 'Exercice 2 : Toyotisme',
        statement: 'Citez deux principes du toyotisme (organisation du travail née au Japon).',
        solution: 'La production en « juste-à-temps » (flux tendus sans stocks coûteux) et la recherche du zéro défaut (amélioration continue / kaizen).'
      },
      {
        id: 'ex-tle-geo-10-3',
        title: 'Exercice 3 : Défi démographique',
        statement: 'Comment le Japon tente-t-il de compenser la baisse de sa population active ?',
        solution: 'Par une robotisation et automatisation très poussées, le recul de l’âge de la retraite et une ouverture progressive mais encore limitée à l’immigration.'
      }
    ],
    quiz: [
      {
        question: 'Comment s’appelle la façade urbaine et industrielle concentrant la majorité des Japonais de Tokyo à Fukuoka ?',
        options: ['La Corn Belt', 'La Mégalopole japonaise', 'La Dorsale européenne', 'Le Ferlo'],
        correctIndex: 1,
        explanation: 'Elle s’étire le long du littoral pacifique et de la mer Intérieure.'
      },
      {
        question: 'Quel défi démographique majeur frappe le Japon aujourd’hui ?',
        options: [
          'Une explosion des naissances',
          'Un vieillissement accéléré et une diminution de la population totale',
          'Un âge médian de 16 ans',
          'L’absence de grandes villes'
        ],
        correctIndex: 1,
        explanation: 'Le Japon a l’une des populations les plus âgées du monde.'
      },
      {
        question: 'L’accident nucléaire de 2011 qui a contraint le Japon à importer davantage de gaz et de pétrole est celui de :',
        options: ['Tchernobyl', 'Fukushima', 'Three Mile Island', 'Hiroshima'],
        correctIndex: 1,
        explanation: 'Provoqué par un séisme et un tsunami le 11 mars 2011.'
      },
      {
        question: 'Le Japon compense son manque de matières premières et d’énergie par :',
        options: [
          'L’exportation de produits manufacturés de haute technologie à forte valeur ajoutée',
          'L’autarcie totale',
          'L’agriculture extensive sur brûlis',
          'La fermeture de ses ports'
        ],
        correctIndex: 0,
        explanation: 'La matière grise et l’industrie compensent la pauvreté du sous-sol.'
      }
    ],
    lexicon: [
      { term: 'Keiretsu', definition: 'Grand groupe industriel et financier japonais structuré autour d’une banque et de filiales coordonnées.' },
      { term: 'Toyotisme', definition: 'Méthode de production en flux tendus (« juste-à-temps ») privilégiant flexibilité et qualité totale.' }
    ]
  },
  {
    id: 'tle-geo-11-chine-demographie',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'La Chine : les problèmes démographiques',
    subtitle: 'De l’enfant unique au vieillissement accéléré et au déséquilibre hommes/femmes',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Retracer l’évolution démographique chinoise (natalisme maoïste → politique de l’enfant unique de 1979 → assouplissement)',
      'Expliquer les conséquences sociales de l’enfant unique (vieillissement rapide, déficit de filles)',
      'Décrire la répartition inégale (Chine côtière peuplée vs Ouest intérieur) et les migrations internes (mingong)'
    ],
    memo: [
      'Avec ~1,41 milliard d’habitants (récemment dépassée par l’Inde), la Chine a freiné sa croissance par la politique de l’enfant unique (1979-2015), mais subit aujourd’hui un vieillissement très rapide (« vieillir avant d’être riche ») et un déficit de femmes.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-11-1',
        title: '1. De la maîtrise des naissances au défi du vieillissement',
        paragraphs: [
          'Redoutant la famine après une forte croissance démographique, Pékin impose dès 1979 la politique de l’enfant unique (amendes, contrôles stricts en ville). La fécondité chute brutalement sous 1,5 enfant/femme. En 2015 puis 2021, l’État autorise 2 puis 3 enfants, mais le coût élevé du logement et des études freine les naissances : la population chinoise a commencé à diminuer.',
          'Parallèlement, ~280 millions de travailleurs migrants ruraux (mingong) alimentent les usines des littoraux orientaux, malgré les limites du passeport intérieur (hukou).'
        ],
        table: {
          headers: ['Problème démographique', 'Origine et effets'],
          rows: [
            ['Vieillissement accéléré', 'Chute brutale de la natalité + hausse de l’espérance de vie (~78 ans) → moins d’actifs pour financer les retraites'],
            ['Déséquilibre des sexes', 'Préférence traditionnelle pour les garçons → déficit de dizaines de millions de femmes'],
            ['Contraste spatial Est / Ouest', '> 90 % des Chinois vivent sur la moitié Est (plaines et côtes) contre déserts et montagnes à l’Ouest']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-11-1',
        title: 'Exercice 1 : « Vieillir avant d’être riche »',
        statement: 'Expliquez l’expression « la Chine risque de vieillir avant d’être riche ».',
        solution: 'Son vieillissement démographique est si rapide (héritage de l’enfant unique) que la part des personnes âgées atteint des niveaux européens alors que le PIB/habitant reste encore celui d’un pays à revenu intermédiaire.'
      },
      {
        id: 'ex-tle-geo-11-2',
        title: 'Exercice 2 : Mingong et hukou',
        statement: 'Qui sont les « mingong » et quelle difficulté rencontrent-ils avec le système du hukou ?',
        solution: 'Travailleurs migrants issus des campagnes travaillant dans les métropoles côtières ; leur permis de résidence rural (hukou) limite souvent leur accès aux écoles et soins publics urbains.'
      },
      {
        id: 'ex-tle-geo-11-3',
        title: 'Exercice 3 : Répartition spatiale',
        statement: 'Où se concentre l’immense majorité de la population chinoise ?',
        solution: 'Dans la moitié orientale (plaines alluviales du fleuve Jaune et du Yangzi, et façade littorale pacifique).'
      }
    ],
    quiz: [
      {
        question: 'Quel pays a récemment dépassé la Chine pour devenir le plus peuplé du monde (~1,43 milliard d’habitants) ?',
        options: ['Les États-Unis', 'L’Inde', 'L’Indonésie', 'Le Brésil'],
        correctIndex: 1,
        explanation: 'L’Inde a dépassé la Chine en 2023 selon l’ONU.'
      },
      {
        question: 'La politique de l’enfant unique (1979-2015) a provoqué aujourd’hui en Chine :',
        options: [
          'Un rajeunissement extrême',
          'Un vieillissement rapide et un déséquilibre numérique entre hommes et femmes',
          'Une hausse de la fécondité à 5 enfants/femme',
          'L’abandon des villes côtières'
        ],
        correctIndex: 1,
        explanation: 'Le taux de fécondité est tombé bien en dessous du seuil de renouvellement.'
      },
      {
        question: 'Les millions de travailleurs ruraux chinois partis travailler dans les usines des villes côtières sont appelés :',
        options: ['Les keiretsu', 'Les mingong', 'Les navétanes', 'Les maquiladoras'],
        correctIndex: 1,
        explanation: 'Ils ont constitué la main-d’œuvre bon marché du miracle industriel chinois.'
      },
      {
        question: 'Plus de 90 % de la population chinoise se concentre :',
        options: ['Au Tibet et au Xinjiang', 'Dans la moitié orientale et littorale du pays', 'Dans le désert de Gobi', 'En Mandchourie du Nord seule'],
        correctIndex: 1,
        explanation: 'Plaines fertiles, climat de mousson et ports ouverts sur le Pacifique.'
      }
    ],
    lexicon: [
      { term: 'Mingong', definition: 'Travailleurs migrants ruraux chinois travaillant dans les usines et chantiers urbains.' },
      { term: 'Hukou', definition: 'Livret d’enregistrement résidentiel chinois distinguant statut rural et urbain.' }
    ]
  },
  {
    id: 'tle-geo-12-chine-developpement',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'La Chine : modèle de développement économique et social',
    subtitle: 'De « l’atelier du monde » aux « Nouvelles Routes de la Soie »',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer la montée en puissance économique de la Chine depuis 1978 (2e PIB, 1er exportateur de biens)',
      'Montrer le passage de l’industrie à bas coût vers la haute technologie (5G, IA, solaire, spatial)',
      'Analyser les fractures territoriales et sociales (littoral riche vs intérieur, pollution, droits)'
    ],
    memo: [
      'Devenue la 2e économie mondiale et le 1er exportateur de marchandises, la Chine monte en gamme technologique (« Made in China 2025 ») et déploie son influence mondiale via les « Nouvelles Routes de la Soie » (BRI), notamment en Afrique. Mais inégalités, pollution et ralentissement pèsent.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-12-1',
        title: '1. Puissance industrielle, technologique et géopolitique',
        paragraphs: [
          'Après avoir servi d’« atelier du monde » grâce aux ZES littorales (Shenzhen, Shanghai, Canton), la Chine investit massivement dans la R&D (Huawei, BYD, panneaux solaires, TGV, spatial) et sécurise ses approvisionnements mondiaux par le projet des « Nouvelles Routes de la Soie » (Belt and Road Initiative : ports, routes, chemins de fer en Asie, Europe et Afrique).'
        ],
        table: {
          headers: ['Forces chinoises', 'Limites et tensions'],
          rows: [
            ['1er exportateur de biens, géants technologiques et énergies vertes', 'Forte pollution (charbon encore ~55 % de l’électricité), stress hydrique au Nord'],
            ['Sortie de centaines de millions de personnes de l’extrême pauvreté', 'Vives inégalités villes/campagnes et littoral Est / Ouest intérieur'],
            ['Projets mondiaux (Routes de la Soie, présence en Afrique)', 'Endettement immobilier/local, vieillissement, tensions avec USA et voisins']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-12-1',
        title: 'Exercice 1 : Montée en gamme',
        statement: 'Citez deux secteurs de haute technologie où la Chine est devenue un leader mondial.',
        solution: 'Les véhicules électriques et batteries (BYD), les panneaux solaires/éoliennes, les télécoms 5G (Huawei) ou les trains à grande vitesse.'
      },
      {
        id: 'ex-tle-geo-12-2',
        title: 'Exercice 2 : Inégalités spatiales',
        statement: 'Comparez la façade littorale orientale et les provinces intérieures de l’Ouest chinois.',
        solution: 'La côte Est concentre métropoles mondiales (Shanghai, Pékin, Hong Kong), ports et hauts revenus ; l’Ouest reste plus rural, enclavé et moins développé.'
      },
      {
        id: 'ex-tle-geo-12-3',
        title: 'Exercice 3 : Chine-Afrique',
        statement: 'Sous quelle forme se manifeste le partenariat économique sino-africain ?',
        solution: 'Construction d’infrastructures (routes, ports, stades, autoroutes comme au Sénégal), prêts, importation de matières premières et vente de biens manufacturés.'
      }
    ],
    quiz: [
      {
        question: 'Quel rang mondial occupe aujourd’hui la Chine pour les exportations de marchandises ?',
        options: ['1er rang mondial', '5e rang', '10e rang', '20e rang'],
        correctIndex: 0,
        explanation: 'La Chine est le premier exportateur de biens manufacturés devant les États-Unis et l’Allemagne.'
      },
      {
        question: 'L’initiative chinoise « Belt and Road » (Nouvelles Routes de la Soie) vise à :',
        options: [
          'Fermer tous les ports chinois',
          'Financer un vaste réseau mondial de corridors maritimes, ports, rails et routes reliant la Chine au monde',
          'Supprimer le commerce avec l’Afrique',
          'Remplacer l’agriculture par la pêche'
        ],
        correctIndex: 1,
        explanation: 'Lancée en 2013 par Xi Jinping, elle renforce les débouchés et l’influence chinoise.'
      },
      {
        question: 'Quelle source d’énergie fossile très polluante reste encore majoritaire dans la production électrique chinoise ?',
        options: ['Le charbon', 'L’éolien seul', 'La géothermie', 'L’uranium seul'],
        correctIndex: 0,
        explanation: 'Malgré son leadership dans le solaire, la Chine brûle encore énormément de charbon.'
      },
      {
        question: 'Sur le plan politique, le modèle chinois associe :',
        options: [
          'Économie ouverte au marché mondial et régime autoritaire à parti unique (PCC)',
          'Multipartisme parlementaire libéral',
          'Autarcie complète',
          'Monarchie constitutionnelle'
        ],
        correctIndex: 0,
        explanation: 'C’est le « socialisme de marché » contrôlé par le Parti communiste chinois.'
      }
    ],
    lexicon: [
      { term: 'Atelier du monde', definition: 'Surnom donné à la Chine devenue la principale base manufacturière de la planète.' },
      { term: 'Nouvelles Routes de la Soie', definition: 'Programme mondial d’infrastructures (ports, rails, routes) lancé par Pékin en 2013.' }
    ]
  },
  {
    id: 'tle-geo-13-amerique-latine-milieux-pop',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'L’Amérique latine : milieux naturels et populations',
    subtitle: 'Cordillère des Andes, Amazonie, métissage et urbanisation précoce',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Identifier les trois grands ensembles physiques (Andes, bassin amazonien/plaines, plateaux anciens)',
      'Expliquer le métissage historique (amérindien, européen, africain) de la population',
      'Analyser la très forte urbanisation (~80 %) et les inégalités foncières et sociales'
    ],
    memo: [
      'Immense ensemble latino-ibérique (langues espagnole et portugaise), l’Amérique latine associe la cordillère des Andes à l’Ouest, l’Amazonie et la Pampa à l’Est. Sa population métissée est aujourd’hui majoritairement urbaine (> 80 %) avec de très grandes mégapoles (São Paulo, Mexico, Buenos Aires).'
    ],
    sections: [
      {
        id: 'sec-tle-geo-13-1',
        title: '1. Milieux contrastés et société métissée',
        paragraphs: [
          'À l’Ouest s’étire la jeune chaîne volcanique et sismique des Andes (> 6 900 m à l’Aconcagua) ; au centre-est s’étendent le bassin de l’Amazone (plus grande forêt tropicale et plus puissant fleuve du monde) et les plaines fertiles (Pampa argentine).',
          'La population (~660 M hab.) résulte du métissage entre peuples amérindiens, colons ibériques et descendants d’Africains déportés lors de la traite (surtout au Brésil, Caraïbes et côtes). La transition démographique est avancée mais les inégalités sociales restent parmi les plus fortes du monde.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-13-1',
        title: 'Exercice 1 : Trois composantes humaines',
        statement: 'Quelles sont les trois grandes origines historiques du peuplement de l’Amérique latine ?',
        solution: 'Les peuples autochtones amérindiens, les colonisateurs/immigrants européens (surtout Espagnols et Portugais) et les Africains déportés durant la traite négrière.'
      },
      {
        id: 'ex-tle-geo-13-2',
        title: 'Exercice 2 : Urbanisation',
        statement: 'Citez deux mégapoles latino-américaines dépassant 15 millions d’habitants.',
        solution: 'São Paulo, Mexico (ainsi que Buenos Aires et Rio de Janeiro proches/supérieures à 13-15 M).'
      },
      {
        id: 'ex-tle-geo-13-3',
        title: 'Exercice 3 : Étagement andin',
        statement: 'Comment les populations des Andes s’adaptent-elles à l’altitude ?',
        solution: 'Par l’étagement des cultures (terres chaudes en bas, café/maïs aux étages tempérés, pommes de terre et élevage de lamas sur les hauts plateaux froids / Altiplano).'
      }
    ],
    quiz: [
      {
        question: 'Quel taux d’urbanisation caractérise aujourd’hui l’Amérique latine ?',
        options: ['Environ 25 %', 'Environ 45 %', 'Plus de 80 %', '10 %'],
        correctIndex: 2,
        explanation: 'L’Amérique latine est l’une des régions en développement les plus urbanisées.'
      },
      {
        question: 'La plus grande chaîne de montagnes bordant la façade pacifique de l’Amérique du Sud est :',
        options: ['Les Rocheuses', 'La Cordillère des Andes', 'Les Appalaches', 'L’Atlas'],
        correctIndex: 1,
        explanation: 'Elle s’étire sur plus de 7 000 km du Venezuela à la Terre de Feu.'
      },
      {
        question: 'Quelle langue officielle domine au Brésil à la différence du reste de l’Amérique du Sud hispanophone ?',
        options: ['L’anglais', 'Le portugais', 'Le français', 'L’italien'],
        correctIndex: 1,
        explanation: 'Héritage du traité de Tordesillas (1494) et de la colonisation portugaise.'
      },
      {
        question: 'Un problème social majeur persistant dans les campagnes latino-américaines est :',
        options: [
          'L’absence totale de terres cultivables',
          'La forte concentration des terres entre les mains de grands propriétaires (latifundios)',
          'Le climat polaire généralisé',
          'Le manque de fleuves'
        ],
        correctIndex: 1,
        explanation: 'Les inégalités agraires opposent grands domaines (latifundios) et petits paysans sans terre.'
      }
    ],
    lexicon: [
      { term: 'Latifundio', definition: 'Très vaste domaine agricole appartenant à un grand propriétaire en Amérique latine.' },
      { term: 'Altiplano', definition: 'Haut plateau d’altitude situé au cœur des Andes (Pérou, Bolivie).' }
    ]
  },
  {
    id: 'tle-geo-14-bresil',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'Le Brésil : une puissance émergente du Tiers-Monde',
    subtitle: 'Géant agroalimentaire et industriel face aux inégalités et à l’enjeu amazonien',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Analyser les atouts de la puissance brésilienne (territoire, ressources, agrobusiness, industrie aéronautique)',
      'Expliquer les déséquilibres régionaux (Sudeste moteur vs Nordeste pauvre) et sociaux (favelas)',
      'Évaluer les tensions autour de la mise en valeur et la préservation de l’Amazonie'
    ],
    memo: [
      'Membre des BRICS et 1re économie d’Amérique latine, le Brésil est un géant agro-exportateur (soja, café, sucre, viande) et industriel (Embraer). Mais de profondes inégalités sociales (favelas) et régionales (Sudeste vs Nordeste) ainsi que la déforestation amazonienne fragilisent son modèle.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-14-1',
        title: '1. Puissance agricole/industrielle et fractures internes',
        paragraphs: [
          'Cinquième pays du monde par sa superficie (8,5 M km²) et doté de ~215 M d’habitants, le Brésil domine l’exportation mondiale de soja, jus d’orange, sucre/éthanol, café et viande bovine. Son pôle du Sudeste (triangle São Paulo – Rio de Janeiro – Belo Horizonte) concentre industrie, finance et recherche (aéronautique Embraer).',
          'En revanche, le Nordeste reste marqué par la sécheresse intérieure et la pauvreté, tandis que les métropoles juxtaposent quartiers riches sécurisés et favelas précaires.'
        ],
        table: {
          headers: ['Région brésilienne', 'Profil géographique et économique'],
          rows: [
            ['Sudeste (São Paulo, Rio)', 'Cœur industriel, financier et urbain (~50 % du PIB brésilien)'],
            ['Centre-Ouest (Brasilia, Mato Grosso)', 'Front pionnier agricole géant (soja, élevage extensif)'],
            ['Nordeste (Recife, Salvador)', 'Ancienne région sucrière, sécheresses (sertão), fort départ migratoire'],
            ['Amazonie (Nord)', 'Poumon vert mondial, réserves minières/hydroélectriques menacées par la déforestation']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-14-1',
        title: 'Exercice 1 : Déforestation en Amazonie',
        statement: 'Citez trois causes principales de la déforestation amazonienne au Brésil.',
        solution: 'L’extension des pâturages pour l’élevage bovin, l’avancée des cultures commerciales (soja), l’exploitation illégale du bois/or et les routes pionnières.'
      },
      {
        id: 'ex-tle-geo-14-2',
        title: 'Exercice 2 : Triangle du Sudeste',
        statement: 'Quelles trois grandes villes forment le cœur économique du Brésil ?',
        solution: 'São Paulo (capitale financière et industrielle), Rio de Janeiro et Belo Horizonte.'
      },
      {
        id: 'ex-tle-geo-14-3',
        title: 'Exercice 3 : Brésil et Suds',
        statement: 'Pourquoi le Brésil est-il qualifié à la fois de puissance émergente (BRICS) et de pays encore marqué par le sous-développement ?',
        solution: 'Il possède un PIB élevé, des industries de pointe et un rôle diplomatique mondial, mais conserve une forte pauvreté urbaine (favelas), des inégalités agraires extrêmes et une dépendance aux exportations de matières premières.'
      }
    ],
    quiz: [
      {
        question: 'Quelle région concentre près de la moitié de la richesse et des industries du Brésil ?',
        options: ['L’Amazonie', 'Le Sudeste (São Paulo – Rio – Belo Horizonte)', 'Le Sertão du Nordeste', 'Le Pantanal'],
        correctIndex: 1,
        explanation: 'Le Sudeste est le centre moteur du Brésil.'
      },
      {
        question: 'La capitale politique du Brésil inaugurée en 1960 à l’intérieur des terres pour rééquilibrer le territoire est :',
        options: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'],
        correctIndex: 2,
        explanation: 'Ville nouvelle dessinée par Lucio Costa et Oscar Niemeyer.'
      },
      {
        question: 'Quel groupe de pays émergents le Brésil forme-t-il initialement avec Russie, Inde, Chine et Afrique du Sud ?',
        options: ['L’UE', 'Les BRICS', 'L’UEMOA', 'L’OPEP'],
        correctIndex: 1,
        explanation: 'BRICS = Brésil, Russie, Inde, Chine, Afrique du Sud (élargi récemment).'
      },
      {
        question: 'Les quartiers précaires autoconstruits sur les pentes ou périphéries des villes brésiliennes s’appellent :',
        options: ['Des favelas', 'Des townships', 'Des polders', 'Des medinas'],
        correctIndex: 0,
        explanation: 'Les favelas symbolisent les inégalités urbaines brésiliennes.'
      }
    ],
    lexicon: [
      { term: 'Front pionnier', definition: 'Zone de conquête agricole et routière avançant sur un espace naturel (forêt amazonienne, cerrado).' },
      { term: 'BRICS', definition: 'Groupement géopolitique et économique de grandes puissances émergentes.' }
    ]
  },
  {
    id: 'tle-geo-15-afrique-problemes-perspectives',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'L’Afrique : problèmes et perspectives de développement',
    subtitle: 'Défis démographiques, économiques, climatiques et leviers de transformation',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Analyser les grands défis du continent africain (croissance démographique, dépendance brute, dette, climat)',
      'Identifier les atouts majeurs (jeunesse, terres arables, minerais stratégiques, renouvelables, numérique)',
      'Évaluer les stratégies d’avenir (ZLECAf, industrialisation locale, bonne gouvernance)'
    ],
    memo: [
      'Riche en ressources naturelles, solaires et humaines (jeunesse), l’Afrique reste freinée par la faible transformation locale, l’insuffisance des infrastructures, l’endettement et le changement climatique. La ZLECAf, l’industrialisation, l’éducation et la gouvernance sont ses leviers clés.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-15-1',
        title: '1. Contraintes structurelles et leviers d’avenir',
        paragraphs: [
          'Avec ~1,45 milliard d’habitants (plus de 2,5 milliards prévus en 2050), l’Afrique doit créer des millions d’emplois décents chaque année. Son intégration commerciale reste pénalisée par l’exportation de produits bruts et la faible part du commerce intra-africain (~15 %).',
          'Pourtant, le continent dispose d’atouts exceptionnels : terres cultivables disponibles, minerais critiques de la transition énergétique (cobalt, lithium, manganèse), potentiel solaire/hydroélectrique immense et saut technologique du mobile money.'
        ],
        table: {
          headers: ['Défi majeur', 'Perspective / Solution stratégique'],
          rows: [
            ['Dépendance aux matières premières brutes', 'Transformation industrielle locale (agrobusiness, raffinage, batteries) et ZLECAf'],
            ['Déficit énergétique et de transports', 'Corridors ferroviaires/portuaires régionaux, centrales solaires et hydroélectriques'],
            ['Croissance démographique très rapide', 'Investissement massif dans la santé, l’école et la formation professionnelle (dividende démographique)'],
            ['Instabilité et endettement', 'Bonne gouvernance, transparence, mobilisation de l’épargne et des ressources fiscales']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-15-1',
        title: 'Exercice 1 : Dividende démographique',
        statement: 'À quelles conditions la jeunesse africaine devient-elle un atout économique plutôt qu’un facteur de chômage ?',
        solution: 'Éducation de qualité, formation technique adaptée aux métiers productifs, santé et création d’emplois par l’industrialisation et l’entrepreneuriat.'
      },
      {
        id: 'ex-tle-geo-15-2',
        title: 'Exercice 2 : ZLECAf',
        statement: 'Quel rôle peut jouer la Zone de Libre-Échange Continentale Africaine (ZLECAf) ?',
        solution: 'Supprimer progressivement les droits de douane entre pays africains pour élargir les marchés des industries locales et stimuler le commerce intra-africain.'
      },
      {
        id: 'ex-tle-geo-15-3',
        title: 'Exercice 3 : Leapfrogging numérique',
        statement: 'Donnez un exemple de « saut technologique » réussi en Afrique sans passer par toutes les étapes anciennes.',
        solution: 'Le passage direct à la téléphonie mobile et au paiement par mobile money (Wave, M-Pesa, Orange Money) sans généralisation préalable du téléphone fixe ou de la carte bancaire.'
      }
    ],
    quiz: [
      {
        question: 'Quelle part approximative du commerce total des pays africains représente aujourd’hui le commerce intra-africain ?',
        options: ['Environ 12 à 15 %', 'Environ 65 %', 'Plus de 80 %', '0 %'],
        correctIndex: 0,
        explanation: 'Contre plus de 60 % en Europe ; c’est tout l’enjeu de la ZLECAf.'
      },
      {
        question: 'Quel minerai critique abondant en Afrique (RDC) est indispensable aux batteries des véhicules électriques ?',
        options: ['Le cobalt', 'Le sel gemme', 'Le sable siliceux', 'La craie'],
        correctIndex: 0,
        explanation: 'La RDC assure plus des deux tiers de la production mondiale de cobalt.'
      },
      {
        question: 'Le projet continental visant à créer un grand marché unique africain se nomme :',
        options: ['L’ALENA', 'La ZLECAf', 'Le Mercosur', 'L’ASEAN'],
        correctIndex: 1,
        explanation: 'Zone de Libre-Échange Continentale Africaine.'
      },
      {
        question: 'Quel secteur est prioritaire pour transformer la croissance démographique africaine en dividende démographique ?',
        options: [
          'La baisse des budgets scolaires',
          'L’éducation, la formation professionnelle et la création d’emplois',
          'L’arrêt des infrastructures',
          'La monoculture exclusive'
        ],
        correctIndex: 1,
        explanation: 'Le capital humain qualifié est le moteur du développement.'
      }
    ],
    lexicon: [
      { term: 'Saut technologique (leapfrogging)', definition: 'Adoption directe d’une technologie moderne sans passer par l’infrastructure intermédiaire ancienne.' },
      { term: 'Dividende démographique', definition: 'Accélération économique rendue possible lorsque la population active formée dépasse la population dépendante.' }
    ]
  },
  {
    id: 'tle-geo-16-senegal-milieux-pop',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'Le Sénégal : milieux naturels et populations',
    subtitle: 'Du Sahel nord à la Casamance humide : bioclimats, jeunesse et littoralisation',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Décrire la zonation climatique et végétale Nord-Sud du Sénégal (sahélien, soudanien, subguinéen)',
      'Analyser la structure jeune (~18 M hab.) et la croissance démographique du Sénégal',
      'Expliquer la répartition inégale de la population (concentration ouest/Dakar vs Est)'
    ],
    memo: [
      'Pays plat ouvert sur l’Atlantique (700 km de côtes), le Sénégal présente un gradient pluviométrique croissant du Nord sahélien (< 300 mm) au Sud casamançais (> 1 200 mm). Sa population jeune (~18 millions hab.) est très concentrée à l’Ouest (triangle Dakar-Thiès-Diourbel).'
    ],
    sections: [
      {
        id: 'sec-tle-geo-16-1',
        title: '1. Zonation bioclimatique et peuplement contrasté',
        paragraphs: [
          'Le climat tropical à deux saisons (saison sèche de nov. à mai, hivernage de juin à oct.) varie selon la latitude : domaine sahélien au Nord (steppe épineuse du Ferlo), domaine soudanien au Centre (savane arborée, Bassin arachidier) et domaine subguinéen en Basse-Casamance (forêt claire, mangroves).',
          'Sur le plan humain, le Sénégal compte environ 18 millions d’habitants (RGPH-5, 2023), très jeunes (> 60 % ont moins de 25 ans) et urbanisés à près de 49 %. La région de Dakar concentre près du quart de la population sur 0,3 % du territoire.'
        ],
        table: {
          headers: ['Domaine bioclimatique', 'Précipitations / Végétation', 'Régions & activités dominantes'],
          rows: [
            ['Sahélien (Nord)', '< 400 mm ; steppe à acacias', 'Saint-Louis, Louga, Matam, Ferlo → élevage pastoral et cultures irriguées'],
            ['Soudanien (Centre & Est)', '400 à 900 mm ; savane boisée', 'Bassin arachidier (Kaolack, Diourbel, Thiès), Tambacounda → arachide, mil, coton'],
            ['Subguinéen (Sud)', '1 000 à 1 500 mm ; forêt dense, mangrove', 'Ziguinchor, Sédhiou, Kolda → riziculture, fruits, tourisme']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-16-1',
        title: 'Exercice 1 : Gradient pluviométrique',
        statement: 'Comment évoluent les précipitations annuelles du Nord au Sud du Sénégal, et quel facteur explique l’hivernage ?',
        solution: 'Elles augmentent nettement du Nord (< 300 mm à Podor/Saint-Louis) vers le Sud (> 1 200 mm en Basse-Casamance) avec l’arrivée estivale de la mousson atlantique (alizé humide du Sud-Ouest).'
      },
      {
        id: 'ex-tle-geo-16-2',
        title: 'Exercice 2 : Déséquilibre Dakar / Est',
        statement: 'Expliquez le contraste démographique entre l’Ouest sénégalais (Dakar-Thiès-Diourbel) et le Sénégal oriental.',
        solution: 'L’Ouest concentre la façade maritime, les ports, les voies ferrées/autoroutes, les industries, l’administration et les grands foyers religieux (Touba), tandis que l’Est souffre d’éloignement et de moindre équipement.'
      },
      {
        id: 'ex-tle-geo-16-3',
        title: 'Exercice 3 : Littoral des Niayes',
        statement: 'Quelle particularité climatique adoucit la bande côtière de Dakar à Saint-Louis ?',
        solution: 'L’influence rafraîchissante du courant froid des Canaries et des alizés maritimes, favorisant le maraîchage des Niayes.'
      }
    ],
    quiz: [
      {
        question: 'Selon le dernier recensement (RGPH-5, 2023), la population du Sénégal est d’environ :',
        options: ['8 millions d’habitants', '18 millions d’habitants', '35 millions d’habitants', '5 millions d’habitants'],
        correctIndex: 1,
        explanation: 'Le Sénégal compte environ 18,1 millions d’habitants.'
      },
      {
        question: 'Quel vent humide venu de l’océan Atlantique Sud apporte les pluies d’hivernage au Sénégal ?',
        options: ['L’harmattan', 'La mousson', 'Le mistral', 'Le blizzard'],
        correctIndex: 1,
        explanation: 'L’harmattan est sec et chaud (saison sèche) ; la mousson apporte l’hivernage.'
      },
      {
        question: 'Sur environ 0,3 % du territoire national, la région de Dakar regroupe près de :',
        options: ['2 % de la population', '22 à 25 % de la population', '75 % de la population', '5 % de la population'],
        correctIndex: 1,
        explanation: 'Dakar concentre environ un quart des habitants et l’essentiel de l’activité moderne.'
      },
      {
        question: 'Le domaine climatique le plus arrosé (> 1 200 mm/an) avec forêts et mangroves se situe :',
        options: ['Dans le Ferlo', 'En Basse-Casamance (Ziguinchor)', 'À Matam', 'À Louga'],
        correctIndex: 1,
        explanation: 'La Casamance bénéficie du domaine subguinéen.'
      }
    ],
    lexicon: [
      { term: 'Harmattan', definition: 'Alizé continental sec, chaud et chargé de poussières sahariennes soufflant en saison sèche.' },
      { term: 'Hivernage', definition: 'Saison des pluies (juin à octobre) liée à la remontée de la mousson.' }
    ]
  },
  {
    id: 'tle-geo-17-senegal-eau',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'Le Sénégal : la question de l’eau',
    subtitle: 'Bassins fluviaux (OMVS, OMVG), nappes souterraines, lac de Guiers et défis',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Inventorier les ressources en eau de surface (Sénégal, Gambie, Casamance, lac de Guiers) et souterraines (Maestrichtien)',
      'Expliquer le rôle des barrages de Diama et Manantali (OMVS) et de l’OMVG',
      'Analyser les enjeux de maîtrise de l’eau (alimentation de Dakar, agriculture, salinisation, inondations)'
    ],
    memo: [
      'Malgré deux grands fleuves allogènes (Sénégal, Gambie) et d’importantes nappes souterraines (Maestrichtien), le Sénégal connaît de forts contrastes saisonniers et géographiques. Les barrages de l’OMVS (Diama, Manantali) et les usines du lac de Guiers (Keur Momar Sarr) sont vitaux.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-17-1',
        title: '1. Ressources hydrauliques et grands aménagements',
        paragraphs: [
          'Les fleuves Sénégal et Gambie prennent leur source dans le massif arrosé du Fouta-Djalon (Guinée), ce qui en fait des cours d’eau allogènes gérés conjointement via l’OMVS (Organisation pour la Mise en Valeur du fleuve Sénégal) et l’OMVG. Le lac de Guiers fournit une grande partie de l’eau potable de Dakar et de la Petite-Côte grâce aux stations de Keur Momar Sarr.',
          'En sous-sol, la nappe profonde du Maestrichtien alimente les forages ruraux du Ferlo et du Bassin arachidier, tandis que les nappes littorales (Thiaroye, Niayes) souffrent parfois d’intrusion salée ou de pollution.'
        ],
        table: {
          headers: ['Ouvrage / Ressource', 'Localisation & Organisme', 'Fonctions principales'],
          rows: [
            ['Barrage de Diama (1986)', 'Delta du Sénégal (OMVS)', 'Bloque la remontée d’eau salée, maintient le niveau du lac de Guiers et irrigue'],
            ['Barrage de Manantali (1988)', 'Bafing au Mali (OMVS)', 'Régularise le fleuve, produit de l’hydroélectricité pour Mali-Sénégal-Mauritanie'],
            ['Lac de Guiers (KMS 1, 2, 3)', 'Nord-Ouest (Louga/Saint-Louis)', 'Approvisionnement en eau potable de Dakar et irrigation agro-industrielle'],
            ['Nappe du Maestrichtien', 'Sous-sol du bassin sédimentaire', 'Forages d’eau potable et pastorale dans le centre et le Ferlo']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-17-1',
        title: 'Exercice 1 : Fleuve allogène',
        statement: 'Pourquoi dit-on que le fleuve Sénégal est un fleuve « allogène » et quel organisme gère ses eaux ?',
        solution: 'Il prend sa source hors du Sénégal, dans les montagnes pluvieuses du Fouta-Djalon en Guinée, et traverse des régions sahéliennes sèches. Il est géré par l’OMVS (Guinée, Mali, Mauritanie, Sénégal).'
      },
      {
        id: 'ex-tle-geo-17-2',
        title: 'Exercice 2 : Complémentarité Diama / Manantali',
        statement: 'Expliquez la complémentarité des barrages de Diama et de Manantali.',
        solution: 'Diama (en aval) empêche l’intrusion marine et stocke l’eau douce ; Manantali (en amont) stocke les crues, régularise le débit toute l’année et produit de l’électricité.'
      },
      {
        id: 'ex-tle-geo-17-3',
        title: 'Exercice 3 : Paradoxe de l’eau',
        statement: 'Quel paradoxe touche la gestion de l’eau au Sénégal entre saison sèche et hivernage ?',
        solution: 'Manque d’eau et sécheresse dans le Ferlo/Centre en saison sèche, mais inondations destructrices dans la banlieue de Dakar et certaines vallées durant l’hivernage faute de drainage suffisant.'
      }
    ],
    quiz: [
      {
        question: 'Où prennent leur source les fleuves Sénégal et Gambie ?',
        options: ['Dans le Ferlo', 'Dans le massif du Fouta-Djalon en Guinée', 'Au Cap-Vert', 'Dans le lac de Guiers'],
        correctIndex: 1,
        explanation: 'Le Fouta-Djalon est surnommé le « château d’eau de l’Afrique de l’Ouest ».'
      },
      {
        question: 'Quel réservoir naturel du Nord alimente en grande partie la ville de Dakar en eau potable (via Keur Momar Sarr) ?',
        options: ['Le lac Rose', 'Le lac de Guiers', 'La Falémé', 'Le Sine'],
        correctIndex: 1,
        explanation: 'Le lac de Guiers est relié au fleuve Sénégal par le canal de la Taouey.'
      },
      {
        question: 'Les quatre États membres de l’OMVS sont :',
        options: [
          'Sénégal, Gambie, Cap-Vert, Maroc',
          'Sénégal, Mali, Mauritanie, Guinée',
          'Sénégal, Côte d’Ivoire, Ghana, Togo',
          'Sénégal, Niger, Tchad, Nigeria'
        ],
        correctIndex: 1,
        explanation: 'L’OMVS est citée en exemple mondial de gestion pacifique d’un bassin transfrontalier.'
      },
      {
        question: 'Le barrage de Diama a principalement été construit pour :',
        options: [
          'Produire de l’énergie nucléaire',
          'Empêcher la remontée de l’eau salée océanique dans le fleuve et permettre l’irrigation',
          'Assécher le lac de Guiers',
          'Relier Dakar à Ziguinchor'
        ],
        correctIndex: 1,
        explanation: 'C’est un barrage anti-sel indispensable à la riziculture du delta.'
      }
    ],
    lexicon: [
      { term: 'OMVS', definition: 'Organisation pour la Mise en Valeur du fleuve Sénégal (créée en 1972).' },
      { term: 'Intrusion saline', definition: 'Pénétration d’eau salée marine dans un fleuve ou une nappe côtière surexploitée.' }
    ]
  },
  {
    id: 'tle-geo-18-senegal-economie-politiques',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'Le Sénégal : problèmes économiques et politiques de développement',
    subtitle: 'Agriculture, pêche, industrie/hydrocarbures, tertiaire et souveraineté économique',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Dresser le bilan sectoriel de l’économie sénégalaise (primaire, secondaire, tertiaire)',
      'Identifier les défis structurels (déficit commercial, emploi des jeunes, dette, dépendance alimentaire)',
      'Analyser les politiques de développement (PSE, Vision Sénégal 2050, industrialisation, énergie)'
    ],
    memo: [
      'Économie tertiarisée (~60 % du PIB : télécoms, commerce, transport, tourisme) ouverte sur l’UEMOA et le monde, le Sénégal vise la souveraineté alimentaire (riz, horticulture), la transformation locale des ressources (phosphates, pêche, gaz/pétrole de Sangomar et GTA) et l’emploi des jeunes.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-18-1',
        title: '1. Structure sectorielle et défis économiques',
        paragraphs: [
          'Le secteur primaire emploie encore une grande part des actifs ruraux (arachide, mil, riz irrigué, maraîchage des Niayes, élevage, pêche artisanale piroguière), mais reste vulnérable aux aléas climatiques et à la surpêche, obligeant le pays à importer une part importante de son riz et de son blé.',
          'Le secteur secondaire (agroalimentaire, cimenteries, chimie des phosphates ICS, BTP, mines d’or/zircon, et désormais pétrole de Sangomar et gaz de GTA) cherche à monter en puissance via les parcs industriels (Diamniadio) et le mix énergétique (solaire, éolien, gaz).'
        ],
        table: {
          headers: ['Problème économique', 'Leviers et politiques publiques'],
          rows: [
            ['Déficit commercial et dépendance alimentaire', 'Autosuffisance rizicole, transformation agro-industrielle, substitution aux importations'],
            ['Chômage et sous-emploi des jeunes', 'Formation professionnelle (ISEP), soutien aux PME/start-ups, agropoles'],
            ['Déséquilibre territorial (Dakar vs intérieur)', 'Pôles de développement régionaux, désenclavement autoroutier/ferroviaire, TER/BRT'],
            ['Coût de l’énergie et vulnérabilité climatique', 'Mix énergétique (solaire, éolien de Taïba Ndiaye, gaz domestique), Grande Muraille Verte']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-18-1',
        title: 'Exercice 1 : Déficit commercial',
        statement: 'Citez deux produits que le Sénégal importe massivement et qui pèsent sur sa balance commerciale.',
        solution: 'Les produits pétroliers raffinés (avant valorisation locale), les denrées alimentaires (riz, blé, lait) et les biens d’équipement/machines.'
      },
      {
        id: 'ex-tle-geo-18-2',
        title: 'Exercice 2 : Hydrocarbures et développement',
        statement: 'Comment les recettes du pétrole (Sangomar) et du gaz (GTA) peuvent-elles éviter la « malédiction des ressources » ?',
        solution: 'Par la transparence budgétaire (fonds souverain pour les générations futures), le contenu local (emplois sénégalais) et le réinvestissement dans l’éducation, l’agriculture et l’électricité moins chère (gas-to-power).'
      },
      {
        id: 'ex-tle-geo-18-3',
        title: 'Exercice 3 : Tertiaire moteur',
        statement: 'Quelles branches tirent la croissance du secteur tertiaire au Sénégal ?',
        solution: 'Les télécommunications et services numériques (mobile money), le commerce, les banques/assurances, le transport logistique (port de Dakar/Ndayane) et le tourisme.'
      }
    ],
    quiz: [
      {
        question: 'Quel secteur contribue le plus fortement à la formation du PIB du Sénégal (~55-60 %) ?',
        options: ['Le secteur primaire', 'Le secteur secondaire', 'Le secteur tertiaire (services, commerce, télécoms)', 'La sylviculture seule'],
        correctIndex: 2,
        explanation: 'Comme beaucoup d’économies modernes ouest-africaines, les services dominent le PIB.'
      },
      {
        question: 'Le projet gazier transfrontalier partagé entre le Sénégal et la Mauritanie au large de Saint-Louis s’appelle :',
        options: ['Sangomar', 'Grand Tortue Ahmeyim (GTA)', 'Taïba Ndiaye', 'Sabodala'],
        correctIndex: 1,
        explanation: 'GTA est exploité conjointement par le Sénégal et la Mauritanie.'
      },
      {
        question: 'Quel parc d’énergie renouvelable situé dans la région de Thiès est le plus grand parc éolien d’Afrique de l’Ouest ?',
        options: ['Diama', 'Taïba Ndiaye', 'Manantali', 'Bargny'],
        correctIndex: 1,
        explanation: 'Le parc éolien de Taïba Ndiaye fournit une part notable de l’électricité nationale.'
      },
      {
        question: 'Pour réduire durablement le déficit commercial et créer des emplois, le Sénégal mise en priorité sur :',
        options: [
          'L’arrêt de toute agriculture',
          'La transformation locale des ressources agricoles/minières et la souveraineté alimentaire',
          'L’augmentation des importations de riz',
          'La fermeture du port de Dakar'
        ],
        correctIndex: 1,
        explanation: 'Les agropoles et parcs industriels visent à capter la valeur ajoutée sur place.'
      }
    ],
    lexicon: [
      { term: 'Souveraineté alimentaire', definition: 'Capacité d’un pays à produire l’essentiel de sa nourriture de base pour réduire sa dépendance aux importations.' },
      { term: 'Contenu local', definition: 'Part des emplois, sous-traitants et capitaux nationaux intégrés dans les grands projets miniers ou pétroliers.' }
    ]
  }
];
