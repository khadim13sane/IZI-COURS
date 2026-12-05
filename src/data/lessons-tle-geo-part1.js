export const LESSONS_TLE_GEO_PART1 = [
  {
    id: 'tle-geo-01-systeme-monde',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'Le système-monde : des espaces interdépendants',
    subtitle: 'Mondialisation, pôles moteurs, périphéries et hiérarchies spatiales',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Définir le système-monde et la mondialisation (flux de biens, capitaux, informations, hommes)',
      'Identifier les acteurs majeurs (FMN, États, organisations internationales, ONG)',
      'Classer les territoires entre centres moteurs, périphéries intégrées et périphéries marginalisées'
    ],
    memo: [
      'Le système-monde désigne l’espace mondial unifié par des échanges et interdépendances asymétriques : des pôles impulsifs (Amérique du Nord, Europe occidentale, Asie orientale/Chine) organisent la division internationale du travail face à des périphéries plus ou moins intégrées.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-01-1',
        title: '1. Centres, périphéries et acteurs de la mondialisation',
        paragraphs: [
          'La mondialisation met en relation tous les territoires grâce à la baisse des coûts de transport (conteneurisation) et aux réseaux numériques. Les Firmes Multinationales (FMN) fragmentent leurs chaînes de valeur : conception au Nord ou en Chine, assemblage dans les pays à bas coûts, commercialisation mondiale.',
          'Mais cette intégration reste inégale : la Triade élargie (Amérique du Nord, UE, Asie de l’Est) concentre la majorité de la R&D, de la finance et du commerce, tandis que certains PMA restent à l’écart ou limités aux matières premières.'
        ],
        table: {
          headers: ['Type d’espace', 'Rôle dans le système-monde', 'Exemples'],
          rows: [
            ['Centres moteurs', 'Innovation, finance, décisions politiques et économiques', 'USA, UE occidentale, Japon, métropoles chinoises'],
            ['Périphéries intégrées (émergents)', 'Ateliers industriels, grands exportateurs, puissance croissante', 'Chine, Brésil, Inde, Mexique, Afrique du Sud, Maroc'],
            ['Périphéries en voie d’intégration / marginalisées', 'Fournisseurs de matières premières, faible part du commerce mondial', 'Nombreux PMA africains et zones enclavées']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-01-1',
        title: 'Exercice 1 : Acteurs',
        statement: 'Citez trois types d’acteurs majeurs qui structurent le système-monde et précisez le rôle des FMN.',
        solution: 'États/organisations régionales, organisations internationales (OMC, FMI) et Firmes Multinationales (FMN). Les FMN organisent la division internationale du travail via leurs filiales et investissements directs étrangers (IDE).'
      },
      {
        id: 'ex-tle-geo-01-2',
        title: 'Exercice 2 : Asymétrie',
        statement: 'Pourquoi dit-on que le système-monde est « multipolaire mais hiérarchisé » ?',
        solution: 'Plusieurs pôles émergents (Chine, Inde, Brésil) concurrencent désormais l’Occident (multipolarité), mais de profondes inégalités technologiques et financières subsistent.'
      },
      {
        id: 'ex-tle-geo-01-3',
        title: 'Exercice 3 : Archipel métropolitain mondial',
        statement: 'Qu’appelle-t-on l’« archipel métropolitain mondial » ?',
        solution: 'Le réseau des grandes métropoles mondiales (New York, Londres, Tokyo, Paris, Shanghai...) étroitement connectées entre elles par les flux aériens, financiers et numériques.'
      }
    ],
    quiz: [
      {
        question: 'La fragmentation de la fabrication d’un produit entre plusieurs pays par une FMN s’appelle :',
        options: [
          'L’autarcie',
          'La Nouvelle Division Internationale du Travail (NDIT)',
          'La littoralisation agricole',
          'Le protectionnisme pur'
        ],
        correctIndex: 1,
        explanation: 'Chaque étape est localisée là où les coûts ou compétences sont optimaux.'
      },
      {
        question: 'Quel indicateur mesure les investissements durables d’une entreprise dans un pays étranger ?',
        options: ['IDH', 'IDE (Investissement Direct Étranger)', 'PIB', 'TEC'],
        correctIndex: 1,
        explanation: 'Les IDE créent ou rachètent des filiales à l’étranger.'
      },
      {
        question: 'Les pôles qui dominent l’innovation, la finance et le commerce mondial forment :',
        options: ['La périphérie enclavée', 'La Triade élargie (Amérique du Nord, Europe, Asie orientale)', 'Les PMA', 'Les pays neufs seuls'],
        correctIndex: 1,
        explanation: 'Ces trois pôles structurent l’essentiel des échanges mondiaux.'
      },
      {
        question: 'Le terme « système-monde » signifie que :',
        options: [
          'Chaque État vit totalement isolé',
          'Tous les territoires sont reliés par des flux économiques, humains et informationnels interdépendants',
          'Il n’existe plus de frontières politiques',
          'Tous les pays ont le même IDH'
        ],
        correctIndex: 1,
        explanation: 'Une crise ou décision dans un pôle se répercute rapidement ailleurs.'
      }
    ],
    lexicon: [
      { term: 'FMN', definition: 'Firme Multinationale : grande entreprise implantée dans plusieurs pays via des filiales.' },
      { term: 'Système-monde', definition: 'Espace planétaire organisé en réseau hiérarchisé de centres et de périphéries interdépendants.' }
    ]
  },
  {
    id: 'tle-geo-02-amerique-nord-nature',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'L’espace nord-américain : atouts et handicaps naturels',
    subtitle: 'Relief méridien, climats contrastés, hydrographie et risques naturels',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Décrire la disposition méridienne du relief nord-américain (Rocheuses, Plaines, Appalaches)',
      'Expliquer les contrastes climatiques et les risques naturels (tornades, ouragans, froid)',
      'Évaluer les immenses ressources hydrographiques, agricoles et énergétiques'
    ],
    memo: [
      'L’Amérique du Nord (Canada, États-Unis, Mexique) s’organise en bandes nord-sud : hautes montagnes à l’Ouest (Rocheuses), immenses plaines centrales drainées par le Mississippi et les Grands Lacs, vieux massifs à l’Est (Appalaches). Ce relief méridien laisse circuler librement masses d’air polaires et tropicales.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-02-1',
        title: '1. Un continent immense aux ressources généreuses mais risqué',
        paragraphs: [
          'Ouverte sur trois océans (Atlantique, Pacifique, Arctique) et le golfe du Mexique, l’Amérique du Nord dispose d’atouts exceptionnels : vaste plaine fertile (Midwest), Grands Lacs + fleuve Saint-Laurent et réseau Mississippi-Missouri navigables, immenses réserves de pétrole/gaz, charbon, uranium, bois et minerais.',
          'En contrepartie, l’absence de barrière montagneuse Est-Ouest expose les plaines aux vagues de froid polaire en hiver, aux canicules et aux tornades (Tornado Alley), tandis que les côtes du Golfe subissent les ouragans et la côte pacifique le risque sismique (faille de San Andreas).'
        ],
        table: {
          headers: ['Grand ensemble', 'Atouts', 'Contraintes / Risques'],
          rows: [
            ['Ouest (Rocheuses, Sierra Nevada, Mexique)', 'Minerais, hydroélectricité, tourisme', 'Séismes et volcanisme (faille de San Andreas), aridité des bassins intérieurs'],
            ['Plaines centrales & Grands Lacs', 'Terres fertiles, navigation fluviale, hydrocarbures', 'Tornades, blizzards hivernaux, sécheresses à l’Ouest'],
            ['Est & Golfe du Mexique', 'Façade maritime atlantique, charbon des Appalaches', 'Ouragans (cyclones tropicaux) en fin d’été']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-02-1',
        title: 'Exercice 1 : Conséquence climatique du relief',
        statement: 'Pourquoi les plaines du centre des États-Unis connaissent-elles de violentes tornades et de brusques coups de froid ?',
        solution: 'Parce que les chaînes montagneuses (Rocheuses, Appalaches) sont orientées Nord-Sud : aucune barrière Est-Ouest ne bloque l’air glacial venu du Canada ni l’air chaud et humide venu du golfe du Mexique.'
      },
      {
        id: 'ex-tle-geo-02-2',
        title: 'Exercice 2 : Voies d’eau',
        statement: 'Citez les deux grands axes fluvio-lacustres qui désenclavent l’intérieur du continent nord-américain.',
        solution: 'L’axe Grands Lacs – Saint-Laurent vers l’Atlantique Nord, et l’axe Mississippi – Missouri vers le golfe du Mexique.'
      },
      {
        id: 'ex-tle-geo-02-3',
        title: 'Exercice 3 : Risque californien',
        statement: 'Quel aléa géologique majeur menace la Californie ?',
        solution: 'Les séismes le long de la faille transformante de San Andreas (limite entre plaques Pacifique et Nord-Américaine).'
      }
    ],
    quiz: [
      {
        question: 'Comment sont orientées les principales chaînes de montagnes d’Amérique du Nord (Rocheuses, Appalaches) ?',
        options: ['D’Est en Ouest', 'Du Nord au Sud (disposition méridienne)', 'En cercle au centre', 'Elles sont inexistantes'],
        correctIndex: 1,
        explanation: 'Cette orientation méridienne facilite la rencontre des masses d’air polaires et tropicales.'
      },
      {
        question: 'Quel fleuve draine l’essentiel des Grandes Plaines centrales américaines vers le golfe du Mexique ?',
        options: ['Le Saint-Laurent', 'Le Mississippi (et son affluent le Missouri)', 'L’Amazone', 'Le Yukon'],
        correctIndex: 1,
        explanation: 'Le bassin du Mississippi est l’artère fluviale agricole majeure des États-Unis.'
      },
      {
        question: 'La côte pacifique (Californie) est exposée principalement :',
        options: ['Aux ouragans atlantiques', 'Aux séismes le long de la faille de San Andreas et aux incendies', 'Au pergélisol arctique', 'Aux moussons'],
        correctIndex: 1,
        explanation: 'La faille de San Andreas est une faille transformante très active.'
      },
      {
        question: 'Les Grands Lacs séparent les États-Unis et :',
        options: ['Le Mexique', 'Le Canada', 'Cuba', 'La Russie'],
        correctIndex: 1,
        explanation: 'Quatre des cinq Grands Lacs forment la frontière canado-américaine.'
      }
    ],
    lexicon: [
      { term: 'Disposition méridienne', definition: 'Orientation générale Nord-Sud des grands ensembles de relief.' },
      { term: 'Tornado Alley', definition: 'Couloir des Grandes Plaines américaines particulièrement exposé aux tornades.' }
    ]
  },
  {
    id: 'tle-geo-03-amerique-nord-populations',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'L’espace nord-américain : populations, villes et sociétés',
    subtitle: 'Creuset migratoire, métropolisation (Mégalopolis, Sun Belt) et inégalités',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Expliquer la diversité démographique et culturelle nord-américaine (amérindienne, européenne, africaine, hispanique, asiatique)',
      'Localiser la répartition inégale de la population et les mouvements vers la Sun Belt',
      'Analyser la structure des villes américaines (CBD, ghettos, suburbs) et les inégalités sociales'
    ],
    memo: [
      'Peuplée par vagues migratoires successives sur un fond amérindien décimé, l’Amérique du Nord (~500 M hab.) est très urbanisée (80 % aux USA/Canada). Les dynamiques favorisent aujourd’hui la Sun Belt (Sud et Ouest) face à l’ancien Nord-Est industriel.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-03-1',
        title: '1. Une société mosaïque et mobile',
        paragraphs: [
          'Les populations des États-Unis (~335 M), du Mexique (~130 M) et du Canada (~40 M) forment un ensemble multiethnique : descendants d’Européens, Afro-Américains (héritage de la traite puis luttes des droits civiques), minorités hispaniques (en forte croissance aux USA) et asiatiques, et peuples autochtones. Le dynamisme démographique repose surtout sur l’immigration et la jeunesse mexicaine.',
          'Aux États-Unis, la population se déplace de la Manufacturing Belt / Rust Belt (Nord-Est) vers la Sun Belt (Californie, Texas, Floride : climat, pétrole, high-tech).'
        ],
        table: {
          headers: ['Espace urbain américain', 'Caractéristiques'],
          rows: [
            ['CBD (Central Business District)', 'Gratte-ciel d’affaires, banques, forte densité de jour (Manhattan)'],
            ['Inner city / quartiers dégradés', 'Poche de pauvreté, minorités, friches parfois gentrifiées'],
            ['Suburbs & Edge cities', 'Immenses banlieues pavillonnaires étalées, dépendantes de l’automobile'],
            ['Mégalopolis (BosWash)', 'Boston – New York – Philadelphie – Baltimore – Washington (~50 M hab.)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-03-1',
        title: 'Exercice 1 : Sun Belt vs Rust Belt',
        statement: 'Expliquez pourquoi la population et les emplois américains se déplacent vers la Sun Belt.',
        solution: 'Climat ensoleillé attractif pour les retraités, essor des technopoles (Silicon Valley, Austin), aérospatiale (Houston, Floride), coûts salariaux et fiscaux souvent plus bas que dans le Nord-Est.'
      },
      {
        id: 'ex-tle-geo-03-2',
        title: 'Exercice 2 : Ville américaine',
        statement: 'Décrivez l’organisation spatiale typique d’une grande métropole nord-américaine.',
        solution: 'Un CBD vertical très dense au centre, entouré de quartiers internes contrastés puis d’immenses banlieues pavillonnaires (suburbs) très étalées.'
      },
      {
        id: 'ex-tle-geo-03-3',
        title: 'Exercice 3 : Mexique vs Canada',
        statement: 'Comparez la situation démographique du Mexique et du Canada.',
        solution: 'Le Canada a une faible densité concentrée le long de la frontière sud et une population vieillissante soutenue par l’immigration ; le Mexique est plus jeune avec une croissance urbaine rapide (Mexico).'
      }
    ],
    quiz: [
      {
        question: 'Comment appelle-t-on l’immense région urbaine de la côte Nord-Est des États-Unis (de Boston à Washington) ?',
        options: ['La Sun Belt', 'La Mégalopolis (BosWash)', 'La Corn Belt', 'La Rust Belt'],
        correctIndex: 1,
        explanation: 'Jean Gottmann créa le terme Megalopolis en 1961 pour cet ensemble.'
      },
      {
        question: 'La « Sun Belt » regroupe les États dynamiques du :',
        options: [
          'Nord-Est industriel ancien',
          'Sud et de l’Ouest ensoleillés (Floride, Texas, Californie...)',
          'Grand Nord canadien',
          'Centre du Groenland'
        ],
        correctIndex: 1,
        explanation: 'Elle attire entreprises de haute technologie et migrations internes.'
      },
      {
        question: 'Au Canada, où se concentre l’écrasante majorité de la population ?',
        options: [
          'Dans l’Arctique',
          'Dans une bande étroite au sud, près des Grands Lacs et du Saint-Laurent (Montréal, Toronto, Vancouver)',
          'Sur les sommets des Rocheuses',
          'Dans la toundra'
        ],
        correctIndex: 1,
        explanation: 'Près de 80 % des Canadiens vivent à moins de 150 km de la frontière américaine.'
      },
      {
        question: 'L’étalement urbain nord-américain en vastes banlieues pavillonnaires s’accompagne d’une forte dépendance :',
        options: ['Aux transports fluviaux à voile', 'À l’automobile individuelle', 'Aux trains à vapeur', 'Aux pirogues'],
        correctIndex: 1,
        explanation: 'Les suburbs peu denses sont structurées par les autoroutes urbaines.'
      }
    ],
    lexicon: [
      { term: 'Sun Belt', definition: '« Ceinture du soleil » : croissant méridional et occidental des États-Unis à forte croissance.' },
      { term: 'Ségrégation socio-spatiale', definition: 'Séparation géographique des groupes sociaux ou ethniques dans différents quartiers d’une ville.' }
    ]
  },
  {
    id: 'tle-geo-04-construction-economique-alena',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'La construction de l’espace économique nord-américain',
    subtitle: 'De l’ALENA (1994) à l’AEUMC : complémentarités et asymétries USA-Canada-Mexique',
    duration: '35 min',
    difficulty: 'Moyen',
    objectives: [
      'Présenter les objectifs et le fonctionnement de l’ALENA (1994), devenu AEUMC (2020)',
      'Expliquer les complémentarités économiques entre les trois partenaires (maquiladoras, énergie, marchés)',
      'Analyser les limites et asymétries (poids dominant des États-Unis, tensions migratoires)'
    ],
    memo: [
      'Entré en vigueur en 1994 (remplacé par l’AEUMC en 2020), l’accord de libre-échange nord-américain unit deux pays développés (États-Unis, Canada) et un pays émergent (Mexique) autour de complémentarités industrielles (maquiladoras) mais sans monnaie commune ni libre circulation des travailleurs.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-04-1',
        title: '1. Une zone de libre-échange asymétrique',
        paragraphs: [
          'L’ALENA supprime progressivement les droits de douane sur les marchandises entre États-Unis, Canada et Mexique. Le Canada fournit matières premières (bois, pétrole, électricité), pièces automobiles et services ; le Mexique offre une main-d’œuvre jeune et moins coûteuse dans les usines d’assemblage frontalières (maquiladoras) et du pétrole ; les États-Unis dominent par leurs capitaux, technologies et leur immense marché de consommation.'
        ],
        table: {
          headers: ['Critère', 'ALENA / AEUMC', 'Union européenne (comparaison)'],
          rows: [
            ['Nature de l’accord', 'Simple zone de libre-échange (pas de TEC)', 'Marché unique + Union douanière + Euro (20 pays)'],
            ['Circulation des personnes', 'Restreinte (mur et contrôles à la frontière USA-Mexique)', 'Libre circulation (Espace Schengen)'],
            ['Solidarité financière', 'Aucun fonds structurel régional', 'Fonds structurels pour les régions en retard']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-04-1',
        title: 'Exercice 1 : Maquiladoras',
        statement: 'Que sont les « maquiladoras » et où sont-elles principalement implantées au Mexique ?',
        solution: 'Des usines d’assemblage délocalisées (automobile, électronique, textile) situées le long de la frontière nord du Mexique (Tijuana, Ciudad Juárez) pour réexporter à moindre coût vers les États-Unis.'
      },
      {
        id: 'ex-tle-geo-04-2',
        title: 'Exercice 2 : Asymétrie',
        statement: 'Montrez que l’espace économique nord-américain est très déséquilibré au profit des États-Unis.',
        solution: 'Les États-Unis représentent environ 85 % du PIB de la zone, fixent les normes et absorbent l’essentiel des exportations canadiennes et mexicaines.'
      },
      {
        id: 'ex-tle-geo-04-3',
        title: 'Exercice 3 : Limites sociales',
        statement: 'Pourquoi l’ALENA n’a-t-il pas empêché l’émigration mexicaine vers les États-Unis ?',
        solution: 'La concurrence agricole américaine (maïs subventionné) a fragilisé de nombreux petits paysans mexicains, tandis que les salaires restent 5 à 7 fois plus élevés aux États-Unis.'
      }
    ],
    quiz: [
      {
        question: 'En quelle année l’ALENA (Accord de Libre-Échange Nord-Américain) entre-t-il en vigueur ?',
        options: ['1957', '1994', '2008', '2020'],
        correctIndex: 1,
        explanation: 'Signé en 1992, entré en vigueur le 1er janvier 1994, renégocié en AEUMC en 2020.'
      },
      {
        question: 'Les usines d’assemblage situées à la frontière nord du Mexique travaillant pour le marché américain s’appellent :',
        options: ['Des technopoles', 'Des maquiladoras', 'Des kolkhozes', 'Des favelas'],
        correctIndex: 1,
        explanation: 'Elles profitent des bas salaires mexicains et de la proximité immédiate des États-Unis.'
      },
      {
        question: 'À la différence de l’Union européenne, l’ALENA/AEUMC ne prévoit PAS :',
        options: [
          'La baisse des droits de douane sur les biens industriels',
          'La libre circulation des travailleurs ni une monnaie unique',
          'Les échanges entre États-Unis et Canada',
          'Le commerce automobile'
        ],
        correctIndex: 1,
        explanation: 'La frontière USA-Mexique reste fortement militarisée contre les migrations.'
      },
      {
        question: 'Quel pays représente la puissance hégémonique écrasante au sein de l’espace nord-américain ?',
        options: ['Le Mexique', 'Le Canada', 'Les États-Unis', 'Cuba'],
        correctIndex: 2,
        explanation: 'Première économie du continent et du monde.'
      }
    ],
    lexicon: [
      { term: 'Maquiladora', definition: 'Usine mexicaine proche de la frontière américaine bénéficiant d’avantages douaniers pour assembler et réexporter des produits.' },
      { term: 'AEUMC', definition: 'Accord États-Unis–Mexique–Canada entré en vigueur en 2020 en remplacement de l’ALENA.' }
    ]
  },
  {
    id: 'tle-geo-05-modele-americain',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'Le modèle économique américain : puissance et fragilités',
    subtitle: 'Agriculture, industrie high-tech, tertiaire/GAFAM, mais déficits et inégalités',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer les fondements de l’hyperpuissance économique américaine (innovation, dollar, GAFAM, énergie)',
      'Décrire les trois secteurs (agrobusiness, industrie de pointe, services financiers/numériques)',
      'Analyser les faiblesses structurelles du modèle (inégalités, dette, déficit commercial, concurrence chinoise)'
    ],
    memo: [
      'Première puissance économique mondiale par le PIB nominal, l’innovation (Silicon Valley, GAFAM) et le privilège du dollar, les États-Unis doivent affronter de fortes inégalités sociales, un déficit commercial chronique et la rivalité technologique chinoise.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-05-1',
        title: '1. Les piliers d’une puissance complète',
        paragraphs: [
          'La puissance américaine repose sur un immense marché intérieur solvable, des universités de rang mondial (MIT, Stanford, Harvard), la souplesse d’entreprendre et l’indépendance énergétique retrouvée grâce aux hydrocarbures de schiste. L’économie est fortement tertiarisée (~80 % du PIB : finance à Wall Street, numérique avec Apple, Microsoft, Alphabet, Amazon, Meta ; cinéma/culture).',
          'L’agriculture (« Green Power ») et l’industrie haute technologie (aéronautique Boeing, défense, biotechnologies) restent très compétitives.'
        ],
        table: {
          headers: ['Atouts majeurs', 'Faiblesses et limites'],
          rows: [
            ['Innovation R&D, GAFAM, capital-risque', 'Désindustrialisation de secteurs traditionnels (Rust Belt)'],
            ['Privilège du dollar (monnaie de réserve mondiale)', 'Déficit commercial massif (importations > exportations) et dette publique colossale'],
            ['Premier exportateur agricole, énergie abondante', 'Inégalités sociales et raciales marquées, coût élevé de la santé/études, empreinte écologique']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-05-1',
        title: 'Exercice 1 : Rôle du dollar',
        statement: 'Quel avantage exceptionnel procure aux États-Unis le statut du dollar comme monnaie de réserve mondiale ?',
        solution: 'Ils peuvent financer facilement leurs déficits budgétaire et commercial en émettant une monnaie demandée par le monde entier et en payant leurs importations dans leur propre devise.'
      },
      {
        id: 'ex-tle-geo-05-2',
        title: 'Exercice 2 : Limites sociales',
        statement: 'Montrez que la richesse globale américaine masque d’importantes fractures sociales.',
        solution: 'Écarts de revenus records, absence de couverture maladie universelle gratuite, endettement étudiant massif et précarité d’une partie des travailleurs (« working poor »).'
      },
      {
        id: 'ex-tle-geo-05-3',
        title: 'Exercice 3 : Géants du numérique',
        statement: 'Que désigne l’acronyme GAFAM et quel est leur rôle dans la puissance américaine ?',
        solution: 'Google (Alphabet), Apple, Facebook (Meta), Amazon, Microsoft : ils dominent l’économie numérique mondiale et assurent une énorme capitalisation boursière et influence culturelle (soft power).'
      }
    ],
    quiz: [
      {
        question: 'Quel secteur représente aujourd’hui environ 80 % du PIB et des emplois aux États-Unis ?',
        options: ['L’agriculture', 'Le secteur tertiaire (services, finance, numérique)', 'L’extraction minière', 'La pêche'],
        correctIndex: 1,
        explanation: 'Les États-Unis sont une économie post-industrielle tertiarisée.'
      },
      {
        question: 'Sur le plan commercial, la balance des marchandises des États-Unis est :',
        options: [
          'Largement excédentaire',
          'Chroniquement déficitaire (notamment face à la Chine)',
          'Toujours nulle',
          'Interdite aux importations'
        ],
        correctIndex: 1,
        explanation: 'Les ménages américains importent massivement biens de consommation et équipements.'
      },
      {
        question: 'La célèbre technopole californienne berceau des géants du numérique s’appelle :',
        options: ['La Corn Belt', 'La Silicon Valley', 'Wall Street', 'La Ruhr'],
        correctIndex: 1,
        explanation: 'Située au sud de la baie de San Francisco.'
      },
      {
        question: 'Le « soft power » américain s’appuie notamment sur :',
        options: [
          'Le cinéma (Hollywood), la musique, les universités et les plateformes numériques',
          'Uniquement les porte-avions',
          'Les droits de douane',
          'La fermeture des frontières'
        ],
        correctIndex: 0,
        explanation: 'Le soft power désigne la capacité d’influence par la séduction culturelle et technologique.'
      }
    ],
    lexicon: [
      { term: 'Soft power', definition: 'Capacité d’un État à influencer d’autres pays par sa culture, ses valeurs et son modèle technologique sans recourir à la force.' },
      { term: 'Working poor', definition: 'Travailleurs pauvres dont le salaire reste insuffisant pour sortir de la précarité.' }
    ]
  },
  {
    id: 'tle-geo-06-europe-milieux-populations',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'L’espace européen : milieux naturels et populations',
    subtitle: 'Un cap tempéré très humanisé mais confronté au vieillissement démographique',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Décrire la variété des milieux européens (plaines du Nord, montagnes alpines, façade maritime)',
      'Expliquer les fortes densités, la dorsale européenne et l’ancienneté du peuplement urbain',
      'Analyser le défi du vieillissement démographique et le rôle de l’immigration'
    ],
    memo: [
      'Péninsule découpée au climat majoritairement tempéré, l’Europe offre des conditions très favorables au peuplement et aux échanges maritimes. Très urbanisée (~75 %) et densément peuplée le long de la « dorsale européenne » (Londres-Milan), elle connaît aujourd’hui un vieillissement marqué.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-06-1',
        title: '1. Milieux favorables et « dorsale européenne »',
        paragraphs: [
          'Sans vrai désert ni forêt équatoriale, l’Europe combine grande plaine germano-polonaise fertile, fleuves navigables (Rhin, Danube) et côtes très découpées ouvrant sur l’Atlantique et la Méditerranée. Le cœur économique et démographique forme la « dorsale européenne » (ou « Mégalopole européenne » de Londres au Nord de l’Italie via Benelux et vallée du Rhin).',
          'Toutefois, la fécondité basse (< 1,6 enfant/femme) entraîne un vieillissement rapide, posant le défi des retraites et du manque de main-d’œuvre.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-06-1',
        title: 'Exercice 1 : Dorsale européenne',
        statement: 'Situez géographiquement la dorsale européenne (appelée parfois « banane bleue »).',
        solution: 'Axe densément peuplé, urbanisé et industrialisé reliant le Sud-Est de l’Angleterre (Londres) à l’Italie du Nord (Milan) en passant par le Benelux, la vallée du Rhin et la Suisse.'
      },
      {
        id: 'ex-tle-geo-06-2',
        title: 'Exercice 2 : Conséquences du vieillissement',
        statement: 'Citez deux défis posés par le vieillissement démographique aux pays européens.',
        solution: '1) Difficulté de financer les pensions de retraite et les soins de santé avec moins d’actifs cotisants ; 2) Pénurie de main-d’œuvre dans certains secteurs.'
      },
      {
        id: 'ex-tle-geo-06-3',
        title: 'Exercice 3 : Le Rhin',
        statement: 'Pourquoi le Rhin est-il l’artère fluviale la plus fréquentée d’Europe ?',
        solution: 'Il relie les régions industrielles suisses, françaises et allemandes (Ruhr) au premier port européen, Rotterdam (Pays-Bas).'
      }
    ],
    quiz: [
      {
        question: 'Quel fleuve constitue l’axe fluvial industriel et commercial majeur de la dorsale européenne jusqu’à Rotterdam ?',
        options: ['La Seine', 'Le Rhin', 'Le Pô', 'La Loire'],
        correctIndex: 1,
        explanation: 'Le Rhin traverse ou borde Suisse, France, Allemagne et Pays-Bas.'
      },
      {
        question: 'La tendance démographique majeure actuelle de l’Europe est :',
        options: [
          'Un taux de natalité de 45 ‰',
          'Le vieillissement de la population lié à une faible fécondité et une forte espérance de vie',
          'Une explosion des moins de 15 ans',
          'Un exode massif vers les campagnes'
        ],
        correctIndex: 1,
        explanation: 'De nombreux pays européens ont un solde naturel négatif ou quasi nul.'
      },
      {
        question: 'La « dorsale européenne » relie approximativement :',
        options: [
          'Lisbonne à Moscou',
          'Londres à Milan (via Benelux et vallée du Rhin)',
          'Athènes à Oslo',
          'Madrid à Dublin'
        ],
        correctIndex: 1,
        explanation: 'Elle concentre villes, industries, ports et voies rapides.'
      },
      {
        question: 'Quel handicap naturel affecte particulièrement le Sud de l’Europe (Espagne, Grèce, Sud de l’Italie) ?',
        options: [
          'Le froid polaire permanent',
          'La sécheresse estivale et le risque sismique/volcanique méditerranéen',
          'L’absence de côtes',
          'Les moussons tropicales'
        ],
        correctIndex: 1,
        explanation: 'Le climat méditerranéen connaît des étés chauds et secs et des incendies.'
      }
    ],
    lexicon: [
      { term: 'Dorsale européenne', definition: 'Axe majeur de concentration démographique, urbaine et économique de Londres à l’Italie du Nord.' },
      { term: 'Solde naturel négatif', definition: 'Situation où le nombre de décès dépasse celui des naissances sur une année.' }
    ]
  },
  {
    id: 'tle-geo-07-construction-europeenne',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'La construction européenne : réalités et perspectives',
    subtitle: 'De la CECA (1951) et Rome (1957) à l’UE à 27, l’euro et les défis actuels',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Retracer les grandes étapes d’approfondissement (CECA, CEE, Acte unique, Maastricht, Euro) et d’élargissement',
      'Expliquer les principes du marché unique, de l’espace Schengen et de la zone euro',
      'Analyser les crises et défis de l’UE (Brexit, inégalités Est/Ouest, souveraineté)'
    ],
    memo: [
      'Née pour garantir la paix après 1945 (CECA 1951, Traité de Rome 1957 à 6), l’Union européenne (Traité de Maastricht 1992) compte aujourd’hui 27 membres (après le Brexit de 2020), dont 20 partagent l’euro. C’est l’intégration régionale la plus poussée au monde.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-07-1',
        title: '1. Approfondissement et élargissements',
        paragraphs: [
          'Fondée par 6 pays (France, RFA, Italie, Belgique, Pays-Bas, Luxembourg), la construction européenne progresse par deux mouvements : l’élargissement géographique (jusqu’à 28 en 2013, puis 27 après la sortie du Royaume-Uni — Brexit effectif en 2020) et l’approfondissement des politiques communes (PAC, politique régionale de cohésion, monnaie unique).'
        ],
        table: {
          headers: ['Traité / Date', 'Apport décisif'],
          rows: [
            ['CECA (Paris, 1951)', 'Mise en commun du charbon et de l’acier pour rendre la guerre impossible entre France et Allemagne'],
            ['Traités de Rome (1957)', 'Création de la CEE (Marché commun) et d’Euratom'],
            ['Maastricht (1992)', 'Naît l’Union européenne (UE) ; citoyenneté européenne et projet de monnaie unique (euro en 1999/2002)'],
            ['Espace Schengen (1985/1995)', 'Suppression des contrôles aux frontières intérieures entre pays membres']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-07-1',
        title: 'Exercice 1 : Les 6 fondateurs',
        statement: 'Citez les six pays fondateurs de la CECA (1951) et de la CEE (1957).',
        solution: 'France, Allemagne de l’Ouest (RFA), Italie, Belgique, Pays-Bas et Luxembourg.'
      },
      {
        id: 'ex-tle-geo-07-2',
        title: 'Exercice 2 : Géométrie variable',
        statement: 'Tous les pays membres de l’UE utilisent-ils l’euro et appartiennent-ils à Schengen ?',
        solution: 'Non : 20 États sur 27 ont adopté l’euro ; certains membres (ex. Irlande) sont hors Schengen tandis que des non-membres de l’UE (Suisse, Norvège) appartiennent à Schengen.'
      },
      {
        id: 'ex-tle-geo-07-3',
        title: 'Exercice 3 : Défis actuels',
        statement: 'Citez deux grands défis auxquels l’UE est confrontée depuis les années 2010.',
        solution: 'Le choc du Brexit (départ du Royaume-Uni), la montée des populismes/euroscepticismes, la gestion des migrations et le besoin d’autonomie énergétique et de défense.'
      }
    ],
    quiz: [
      {
        question: 'Quel traité signé en 1992 crée l’Union européenne et prépare la monnaie unique (euro) ?',
        options: ['Le traité de Versailles', 'Le traité de Maastricht', 'L’Acte de Berlin', 'Le traité d’Évian'],
        correctIndex: 1,
        explanation: 'Maastricht (février 1992) institue les trois piliers de l’UE et la monnaie unique.'
      },
      {
        question: 'Combien d’États membres compte l’Union européenne depuis le Brexit (2020) ?',
        options: ['15', '20', '27', '28'],
        correctIndex: 2,
        explanation: 'Le départ du Royaume-Uni a ramené l’UE de 28 à 27 États.'
      },
      {
        question: 'Que permet l’Espace Schengen ?',
        options: [
          'La suppression des contrôles systématiques aux frontières intérieures entre pays signataires',
          'L’usage du dollar américain',
          'L’interdiction du commerce agricole',
          'L’adhésion à l’UEMOA'
        ],
        correctIndex: 0,
        explanation: 'Il facilite la libre circulation des personnes.'
      },
      {
        question: 'Quel objectif politique majeur motivait la création de la CECA en 1951 par Robert Schuman et Jean Monnet ?',
        options: [
          'Préparer une nouvelle guerre mondiale',
          'Garantir une paix durable en Europe en réconciliant France et Allemagne',
          'Conquérir l’Amérique',
          'Supprimer l’industrie'
        ],
        correctIndex: 1,
        explanation: 'La solidarité de fait sur le charbon et l’acier rendait la guerre matériellement impossible.'
      }
    ],
    lexicon: [
      { term: 'Brexit', definition: 'Sortie du Royaume-Uni de l’Union européenne votée par référendum en 2016 et effective en 2020.' },
      { term: 'Fonds structurels', definition: 'Aides financières européennes destinées à réduire les écarts de développement entre régions de l’UE.' }
    ]
  },
  {
    id: 'tle-geo-08-france-allemagne',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'Étude économique comparée : France et Allemagne',
    subtitle: 'Deux moteurs complémentaires de l’UE aux modèles industriels distincts',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Comparer les deux premières économies de la zone euro (France et Allemagne)',
      'Expliquer le modèle industriel allemand (Mittelstand, excédents commerciaux, fédéralisme polycentrique)',
      'Identifier les atouts (agroalimentaire, luxe, aéronautique, énergie) et défis (désindustrialisation, dette) de la France'
    ],
    memo: [
      'Première économie de l’UE, l’Allemagne s’appuie sur une industrie exportatrice puissante (automobile, machines-outils, chimie) et un réseau dense de PME (Mittelstand) réparties dans un État fédéral polycentrique. La France brille dans l’agroalimentaire, l’aéronautique (Airbus), le luxe et le tourisme, mais souffre d’un déficit industriel.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-08-1',
        title: '1. Deux modèles économiques complémentaires',
        paragraphs: [
          'La France et l’Allemagne forment le « couple moteur » de l’Union européenne, mais leurs structures diffèrent nettement par l’organisation territoriale (centralisation parisienne vs polycentrisme des Länder allemands) et par le poids de l’industrie manufacturière.'
        ],
        table: {
          headers: ['Critère', 'Allemagne (~84 M hab.)', 'France (~68 M hab.)'],
          rows: [
            ['Organisation territoriale', 'Polycentrique (Berlin, Francfort, Munich, Hambourg, Stuttgart)', 'Macrocéphalie parisienne (Île-de-France ~30 % du PIB)'],
            ['Poids industriel & balance commerciale', 'Forte industrie (~20 % du PIB), Mittelstand ; forts excédents commerciaux', 'Désindustrialisation (~10-12 % PIB) ; balance commerciale déficitaire'],
            ['Points forts sectoriels', 'Automobile, machines-outils, chimie, logistique', 'Agroalimentaire (1re en UE), aéronautique/espace, luxe, nucléaire, tourisme']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-08-1',
        title: 'Exercice 1 : Le Mittelstand',
        statement: 'Qu’est-ce que le « Mittelstand » allemand et pourquoi explique-t-il le succès à l’exportation de l’Allemagne ?',
        solution: 'Un tissu très dense de PME familiales innovantes et spécialisées dans des niches industrielles haut de gamme (machines, composants), formées en lien avec l’apprentissage.'
      },
      {
        id: 'ex-tle-geo-08-2',
        title: 'Exercice 2 : Polycentrisme vs Centralisation',
        statement: 'Comparez la répartition des fonctions économiques entre Berlin/Francfort/Munich en Allemagne et Paris en France.',
        solution: 'En Allemagne, les fonctions sont réparties (politique à Berlin, finance à Francfort, haute technologie à Munich, port à Hambourg), alors que Paris concentre l’essentiel des pouvoirs en France.'
      },
      {
        id: 'ex-tle-geo-08-3',
        title: 'Exercice 3 : Coopération',
        statement: 'Donnez un exemple célèbre de coopération industrielle franco-allemande (et européenne).',
        solution: 'Airbus (aéronautique) ou ArianeGroup (espace).'
      }
    ],
    quiz: [
      {
        question: 'Quelle est la première puissance économique de l’Union européenne par le PIB ?',
        options: ['La France', 'L’Allemagne', 'L’Italie', 'L’Espagne'],
        correctIndex: 1,
        explanation: 'L’Allemagne devance la France et l’Italie.'
      },
      {
        question: 'Le « Mittelstand » désigne en Allemagne :',
        options: [
          'Un réseau de PME industrielles innovantes souvent familiales et exportatrices',
          'La capitale fédérale',
          'Une chaîne de montagnes',
          'Un parti politique'
        ],
        correctIndex: 0,
        explanation: 'Ces PME forment la colonne vertébrale de la compétitivité allemande.'
      },
      {
        question: 'Dans quel secteur agricole et agroalimentaire la France occupe-t-elle le 1er rang de l’UE ?',
        options: [
          'Production agricole globale (blé, vins, produits laitiers)',
          'Culture du cacao',
          'Caoutchouc naturel',
          'Extraction d’or'
        ],
        correctIndex: 0,
        explanation: 'La France est la première puissance agricole de l’Union européenne.'
      },
      {
        question: 'Quelle ville allemande joue le rôle de capitale financière (siège de la BCE et de la bourse) ?',
        options: ['Berlin', 'Francfort-sur-le-Main', 'Munich', 'Cologne'],
        correctIndex: 1,
        explanation: 'Francfort abrite le siège de la Banque Centrale Européenne.'
      }
    ],
    lexicon: [
      { term: 'Mittelstand', definition: 'Ensemble des petites et moyennes entreprises industrielles et technologiques très performantes en Allemagne.' },
      { term: 'Polycentrisme', definition: 'Organisation d’un territoire autour de plusieurs grands pôles urbains complémentaires plutôt qu’une seule capitale.' }
    ]
  },
  {
    id: 'tle-geo-09-asie-pacifique-emergence',
    classId: 'terminale',
    subjectId: 'geographie',
    series: 'L, S',
    title: 'L’Asie-Pacifique : facteurs d’émergence et limites',
    subtitle: 'Du Japon aux Dragons, Tigres et à l’ASEAN : le modèle du « vol d’oies sauvages »',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Identifier les vagues d’industrialisation d’Asie orientale (Japon, 4 Dragons, Nouveaux Pays Industrialisés/Tigres, Chine)',
      'Expliquer les facteurs communs d’émergence (État stratège, éducation, remontée de filière)',
      'Analyser les limites (dépendance extérieure, inégalités, tensions géopolitiques, environnement)'
    ],
    memo: [
      'L’Asie-Pacifique est devenue le premier pôle manufacturier et portuaire du monde grâce à une industrialisation par vagues (« vol d’oies sauvages ») : Japon, puis 4 Dragons (Corée du Sud, Taïwan, Singapour, Hong Kong), puis Tigres de l’ASEAN (Thaïlande, Malaisie, Indonésie, Vietnam) et Chine.'
    ],
    sections: [
      {
        id: 'sec-tle-geo-09-1',
        title: '1. Les vagues d’émergence asiatiques',
        paragraphs: [
          'Dès les années 1960-1970, les « Quatre Dragons » (Corée du Sud, Taïwan, Singapour, Hong Kong) décollent en combinant main-d’œuvre éduquée et disciplinée, épargne élevée, État stratège et stratégie d’exportation : d’abord textile et jouets à bas coût, puis électronique, chantiers navals et semi-conducteurs à haute valeur ajoutée.',
          'Quand leurs salaires augmentent, les firmes délocalisent les tâches simples vers les « Tigres » de l’ASEAN (Indonésie, Thaïlande, Malaisie, Vietnam, Philippines) et vers la Chine.'
        ],
        table: {
          headers: ['Vague', 'Pays / Territoires', 'Spécialisations actuelles'],
          rows: [
            ['1re vague (années 1950-60)', 'Japon', 'Robotique, automobile, électronique de pointe'],
            ['2e vague : 4 Dragons (NPIA)', 'Corée du Sud, Taïwan, Singapour, Hong Kong', 'Semi-conducteurs (TSMC, Samsung), finance, hubs portuaires'],
            ['3e vague : Tigres / ASEAN + Chine', 'Chine, Vietnam, Thaïlande, Malaisie, Indonésie', 'Atelier industriel mondial, textile, électronique, numérique']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-geo-09-1',
        title: 'Exercice 1 : Les 4 Dragons',
        statement: 'Citez les quatre « Dragons » d’Asie orientale et expliquez leur stratégie de « remontée de filière ».',
        solution: 'Corée du Sud, Taïwan, Singapour et Hong Kong. Ils ont démarré par des industries légères (textile) grâce aux bas salaires, puis investi dans l’éducation et la R&D pour monter vers l’électronique, la finance et les semi-conducteurs.'
      },
      {
        id: 'ex-tle-geo-09-2',
        title: 'Exercice 2 : Vol d’oies sauvages',
        statement: 'Que décrit la métaphore du « vol d’oies sauvages » en Asie-Pacifique ?',
        solution: 'Un processus de développement en cascade où le pays leader (Japon) transmet successivement ses industries moins rentables aux pays suiveurs (Dragons, puis Tigres/Chine) au fur et à mesure de la hausse des salaires.'
      },
      {
        id: 'ex-tle-geo-09-3',
        title: 'Exercice 3 : Limites',
        statement: 'Citez deux fragilités du modèle asiatique orienté vers l’exportation.',
        solution: 'Dépendance aux marchés occidentaux et aux importations d’énergie/matières premières, et graves pollutions urbaines et industrielles.'
      }
    ],
    quiz: [
      {
        question: 'Les « Quatre Dragons » asiatiques regroupent :',
        options: [
          'Chine, Inde, Japon, Vietnam',
          'Corée du Sud, Taïwan, Singapour, Hong Kong',
          'Thaïlande, Laos, Cambodge, Birmanie',
          'Australie, Nouvelle-Zélande, Fidji, Japon'
        ],
        correctIndex: 1,
        explanation: 'Ces quatre économies ont connu une croissance fulgurante dès les années 1960-1980.'
      },
      {
        question: 'Quelle organisation régionale rassemble 10 pays d’Asie du Sud-Est (Vietnam, Indonésie, Thaïlande, Singapour...) ?',
        options: ['L’UEMOA', 'L’ASEAN', 'L’ALENA', 'L’OTAN'],
        correctIndex: 1,
        explanation: 'Association of Southeast Asian Nations, fondée en 1967.'
      },
      {
        question: 'Quel détroit stratégique entre Malaisie et Indonésie voit transiter une grande part du commerce maritime d’Asie-Pacifique ?',
        options: ['Le détroit de Gibraltar', 'Le détroit de Malacca', 'Le détroit de Béring', 'Le canal de Panama'],
        correctIndex: 1,
        explanation: 'Singapour contrôle l’entrée méridionale du détroit de Malacca.'
      },
      {
        question: 'Un facteur interne décisif du décollage des pays d’Asie orientale a été :',
        options: [
          'L’abandon total de l’école',
          'L’investissement massif dans l’éducation, l’épargne et l’État stratège',
          'L’interdiction d’exporter',
          'L’abondance de pétrole au Japon'
        ],
        correctIndex: 1,
        explanation: 'Le capital humain et la planification orientée vers l’exportation ont été déterminants.'
      }
    ],
    lexicon: [
      { term: 'Remontée de filière', definition: 'Passage progressif d’industries simples à faible valeur ajoutée vers des productions technologiques complexes.' },
      { term: 'ASEAN', definition: 'Association des nations de l’Asie du Sud-Est visant la coopération économique et la stabilité régionale.' }
    ]
  }
];
