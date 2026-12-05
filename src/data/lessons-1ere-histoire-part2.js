export const LESSONS_1ERE_HISTOIRE_PART2 = [
  {
    id: '1ere-hist-12-premiere-guerre-mondiale',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 12,
    title: 'La Première Guerre mondiale (1914-1918)',
    subtitle: 'Causes, guerre totale des tranchées, bilan et traités de paix',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Identifier les causes profondes (alliances, nationalismes) et immédiates (Sarajevo) du conflit',
      'Caractériser les grandes phases et la notion de guerre totale',
      'Analyser le bilan humain, économique et la réorganisation de la carte (traité de Versailles)'
    ],
    memo: ['Déclenchée en août 1914 après l’attentat de Sarajevo (28 juin 1914), la Grande Guerre oppose la Triple-Entente aux Empires centraux jusqu’à l’armistice du 11 novembre 1918. C’est la première guerre totale de l’histoire.'],
    sections: [
      {
        title: '1. Engrenage des alliances et grandes phases',
        paragraphs: ['L’Europe est divisée entre Triple-Alliance (Allemagne, Autriche-Hongrie, puis Empire ottoman/Bulgarie ; l’Italie reste neutre puis rejoint l’Entente en 1915) et Triple-Entente (France, Royaume-Uni, Russie, rejoints par les États-Unis en 1917). L’attentat de Sarajevo (28 juin 1914) active le jeu des alliances. Après la guerre de mouvement (août-novembre 1914), le front ouest s’enlise dans la guerre de tranchées (Verdun, la Somme, 1916). En 1917, la Russie se retire (révolution) tandis que les États-Unis entrent en guerre, donnant un avantage matériel décisif à l’Entente.'],
        table: {
          headers: ['Date clé', 'Événement'],
          rows: [
            ['28 juin 1914', 'Attentat de Sarajevo contre l’archiduc François-Ferdinand'],
            ['1915 - 1916', 'Guerre de position meurtrière (Verdun, Somme, gaz asphyxiants)'],
            ['1917', 'Entrée en guerre des États-Unis (avril) et retrait russe (révolution d’Octobre)'],
            ['11 novembre 1918', 'Armistice de Rethondes ; défaite des Empires centraux'],
            ['28 juin 1919', 'Traité de Versailles imposé à l’Allemagne']
          ]
        }
      },
      {
        title: '2. Guerre totale, bilan et paix fragile',
        paragraphs: ['Toute la société est mobilisée (économie de guerre, femmes dans les usines, propagande, troupes coloniales). Le bilan approche 10 millions de morts militaires, des millions de blessés et d’immenses destructions. Le traité de Versailles (1919) ampute l’Allemagne de ses colonies et de l’Alsace-Lorraine, limite son armée et lui impose de lourdes réparations, nourrissant un fort ressentiment (« Diktat »).'],
        callouts: [{
          type: 'note',
          title: 'Nouvelle carte européenne',
          body: 'Quatre empires disparaissent : allemand, austro-hongrois, russe et ottoman. De nouveaux États naissent (Pologne, Tchécoslovaquie, Yougoslavie).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pourquoi qualifie-t-on la Première Guerre mondiale de « guerre totale » ?',
        solution: 'Parce qu’elle mobilise toutes les ressources humaines (soldats, colonies, femmes à l’arrière), économiques (usines d’armement), scientifiques (gaz, aviation) et morales (propagande, censure).'
      },
      {
        title: 'Exercice',
        statement: 'Quels deux événements majeurs de 1917 modifient le rapport de force ?',
        solution: 'L’entrée en guerre des États-Unis aux côtés de l’Entente (avril 1917) et la révolution russe menant au retrait de la Russie (paix de Brest-Litovsk, mars 1918).'
      },
      {
        title: 'Exercice',
        statement: 'Quelles sont les trois grandes sanctions du traité de Versailles contre l’Allemagne ?',
        solution: 'Pertes territoriales et coloniales, désarmement strict (armée limitée à 100 000 hommes) et paiement de réparations financières.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel événement sert d’étincelle au déclenchement de la Première Guerre mondiale ?',
        options: [
          'La crise de 1929',
          'L’attentat de Sarajevo le 28 juin 1914',
          'La Conférence de Berlin',
          'L’armistice de 1918'
        ],
        correctIndex: 1,
        explanation: 'L’assassinat de l’héritier austro-hongrois déclenche la crise diplomatique de juillet 1914.'
      },
      {
        title: 'Exercice',
        statement: 'Quels pays forment initialement la Triple-Entente ?',
        options: [
          'Allemagne, Autriche-Hongrie, Italie',
          'France, Royaume-Uni, Russie',
          'États-Unis, Japon, Chine',
          'Espagne, Portugal, Belgique'
        ],
        correctIndex: 1,
        explanation: 'La France, le Royaume-Uni et l’Empire russe s’allient face aux Empires centraux.'
      },
      {
        title: 'Exercice',
        statement: 'Le traité de paix signé avec l’Allemagne le 28 juin 1919 est le :',
        options: ['Traité de Berlin', 'Traité de Versailles', 'Traité de Trianon', 'Traité de Rome'],
        correctIndex: 1,
        explanation: 'Signé dans la galerie des Glaces du château de Versailles.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle organisation internationale est créée en 1919 pour préserver la paix ?',
        options: ['L’ONU', 'La Société des Nations (SDN)', 'L’UEMOA', 'L’OTAN'],
        correctIndex: 1,
        explanation: 'La SDN (siège à Genève) est voulue par le président américain Wilson.'
      }
    ],
    lexicon: [
      { term: 'Guerre totale', definition: 'Conflit engageant l’ensemble de la population, de l’économie et de l’opinion d’un État pour la victoire.' },
      { term: 'Armistice', definition: 'Convention militaire arrêtant les combats avant la signature d’un traité de paix.' }
    ]
  },
  {
    id: '1ere-hist-13-afrique-1ere-gm',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 13,
    title: 'L’Afrique dans la Première Guerre mondiale',
    subtitle: 'Combats en Afrique, effort économique et tirailleurs africains',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Localiser les fronts de guerre sur le continent africain (colonies allemandes)',
      'Mesurer la contribution humaine et matérielle de l’Afrique (tirailleurs, porteurs, denrées)',
      'Analyser les conséquences politiques et sociales de la guerre en Afrique'
    ],
    memo: ['L’Afrique participe activement à la Grande Guerre : elle est un champ de bataille (conquête des colonies allemandes), un réservoir de soldats et de porteurs (plus de 200 000 tirailleurs d’AOF) et un fournisseur de matières premières.'],
    sections: [
      {
        title: '1. L’Afrique, champ de bataille et base logistique',
        paragraphs: ['Dès août 1914, les Alliés attaquent les quatre colonies allemandes : le Togo capitule rapidement, le Cameroun résiste jusqu’en 1916, le Sud-Ouest africain est pris par l’Afrique du Sud, tandis qu’en Afrique orientale, le général allemand Lettow-Vorbeck mène une guérilla jusqu’en novembre 1918, mobilisant des centaines de milliers de porteurs africains dans des conditions extrêmes.'],
        table: {
          headers: ['Contribution africaine', 'Contenu'],
          rows: [
            ['Militaire', 'Tirailleurs sénégalais (AOF), soldats d’Afrique du Nord, du Nigeria, du Kenya ; engagés sur les fronts d’Europe (Verdun, Somme, Chemin des Dames) et d’Orient'],
            ['Économique', 'Réquisitions de céréales, arachide, huile de palme, caoutchouc, bétail et impôts de guerre'],
            ['Territoriale (1919)', 'Partage des ex-colonies allemandes sous mandats de la SDN (France, Royaume-Uni, Belgique, Afrique du Sud)']
          ]
        }
      },
      {
        title: '2. Prise de conscience et mutations d’après-guerre',
        paragraphs: ['Le retour des anciens combattants bouleverse les rapports coloniaux : ayant combattu aux côtés des soldats européens et constaté leur vulnérabilité, les tirailleurs réclament plus de respect, la fin des abus de l’indigénat et une meilleure reconnaissance politique. Parallèlement, la pression fiscale et les recrutements forcés ont provoqué plusieurs révoltes (Ouest-Volta, Bénin, Niger) durant le conflit.'],
        callouts: [{
          type: 'note',
          title: 'Mandats de la SDN',
          body: 'Le Togo et le Cameroun sont partagés entre la France et le Royaume-Uni sous statut juridique de « mandats » de la SDN.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quels deux pays se partagent l’administration du Togo et du Cameroun sous mandat de la SDN après 1919 ?',
        solution: 'La France et le Royaume-Uni.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux formes de contribution économique de l’Afrique à l’effort de guerre allié.',
        solution: 'La fourniture à bas prix de denrées agricoles (arachide, caoutchouc, riz, bétail) et le paiement d’impôts/souscriptions de guerre.'
      },
      {
        title: 'Exercice',
        statement: 'Quel changement psychologique et politique le retour des tirailleurs entraîne-t-il ?',
        solution: 'La chute du mythe de l’invincibilité de l’homme blanc et la revendication de droits civiques et d’égalité.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel statut juridique reçoivent les anciennes colonies allemandes d’Afrique en 1919 ?',
        options: ['États indépendants immédiats', 'Mandats de la Société des Nations (SDN)', 'Possessions américaines', 'Colonies italiennes'],
        correctIndex: 1,
        explanation: 'Les vainqueurs les administrent théoriquement sous le contrôle de la SDN.'
      },
      {
        title: 'Exercice',
        statement: 'Sous le nom de « tirailleurs sénégalais », la France recrutait :',
        options: [
          'Uniquement des habitants de Dakar',
          'Des soldats venus de toute l’AOF et de l’AEF',
          'Uniquement des officiers européens',
          'Des volontaires américains'
        ],
        correctIndex: 1,
        explanation: 'Le corps créé par Faidherbe en 1857 regroupait des soldats de l’ensemble de l’Afrique noire française.'
      },
      {
        title: 'Exercice',
        statement: 'Sur quel front européen les tirailleurs africains ont-ils notamment combattu ?',
        options: ['Verdun, la Somme et le Chemin des Dames', 'Uniquement en Islande', 'Au Japon', 'Au Brésil'],
        correctIndex: 0,
        explanation: 'Ils furent engagés en première ligne sur les grands champs de bataille de France et aux Dardanelles.'
      },
      {
        title: 'Exercice',
        statement: 'En Afrique orientale (Tanganyika), la guerre entraîna surtout une hécatombe chez :',
        options: ['Les aviateurs', 'Les porteurs africains réquisitionnés pour la logistique', 'Les marins japonais', 'Les mineurs européens'],
        correctIndex: 1,
        explanation: 'Plus de 100 000 porteurs périrent d’épuisement, de faim et de maladies.'
      }
    ],
    lexicon: [
      { term: 'Mandat de la SDN', definition: 'Régime confiant l’administration d’une ancienne colonie allemande ou ottomane à une puissance alliée sous contrôle international.' },
      { term: 'Anciens combattants', definition: 'Soldats démobilisés après la guerre revendiquant reconnaissance, pensions et droits.' }
    ]
  },
  {
    id: '1ere-hist-14-revolution-russe',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 14,
    title: 'La Révolution russe de 1917 et la naissance de l’URSS',
    subtitle: 'De la chute du tsar au premier État socialiste (Lénine, Staline)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer les deux révolutions de 1917 (Février et Octobre)',
      'Expliquer le programme des bolcheviks (« La paix, le pain, la terre ») et la guerre civile',
      'Retracer la création de l’URSS (1922) et la mise en place du régime stalinien'
    ],
    memo: ['En 1917, la Russie connaît deux révolutions : Février renverse le tsar Nicolas II ; Octobre porte les bolcheviks de Lénine au pouvoir. Après la guerre civile et la NEP, Staline instaure un régime totalitaire dès la fin des années 1920.'],
    sections: [
      {
        title: '1. Février et Octobre 1917',
        paragraphs: ['Épuisée par les défaites militaires, la famine et l’autocratie du tsar Nicolas II, la Russie se soulève en février 1917 (calendrier julien) : le tsar abdique et un Gouvernement provisoire libéral cohabite avec les soviets (conseils d’ouvriers et de soldats). Le gouvernement poursuit la guerre, perdant le soutien populaire. Dans la nuit du 24 au 25 octobre 1917, Lénine et Trotski organisent l’insurrection armée des bolcheviks, qui prennent le pouvoir à Petrograd.'],
        table: {
          headers: ['Étape', 'Date', 'Mesures et faits clés'],
          rows: [
            ['Révolution de Février', 'Février/mars 1917', 'Abdication du tsar, Gouvernement provisoire, double pouvoir avec les soviets'],
            ['Révolution d’Octobre', 'Octobre/nov. 1917', 'Prise du pouvoir par les bolcheviks ; décrets sur la paix (Brest-Litovsk) et la terre'],
            ['Guerre civile & Communisme de guerre', '1918-1921', 'Armée rouge (Trotski) vs Armées blanches ; réquisitions et terreur'],
            ['NEP et création de l’URSS', '1921-1922', 'Nouvelle Politique Économique (retour limité au marché) ; naissance de l’URSS (déc. 1922)']
          ]
        }
      },
      {
        title: '2. De Lénine au totalitarisme stalinien',
        paragraphs: ['À la mort de Lénine (1924), Staline écarte ses rivaux (Trotski) et impose dès 1928 les plans quinquennaux : collectivisation forcée des terres (kolkhozes, famine en Ukraine), industrialisation prioritaire lourde, parti unique, culte de la personnalité et répression de masse (Goulag, Grandes Purges de 1936-1938).'],
        callouts: [{
          type: 'note',
          title: 'Impact mondial',
          body: 'La création de la IIIe Internationale (Komintern, 1919) diffuse le modèle communiste dans le monde et soutient souvent les luttes anticoloniales.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quelles étaient les trois promesses immédiates des bolcheviks en 1917 ?',
        solution: 'La paix immédiate (arrêt de la guerre), la terre aux paysans et le pain / pouvoir aux soviets.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi Lénine lance-t-il la NEP (Nouvelle Politique Économique) en 1921 ?',
        solution: 'Pour relancer l’économie et la production agricole ruinées par la guerre civile et les réquisitions du communisme de guerre.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux caractéristiques du système économique stalinien après 1928.',
        solution: 'La planification impérative (plans quinquennaux privilégiant l’industrie lourde) et la collectivisation des campagnes (kolkhozes, sovkhozes).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle révolution met fin au règne du tsar Nicolas II ?',
        options: ['La révolution de Février 1917', 'La révolution d’Octobre 1917', 'La guerre de 1905', 'La création du Komintern'],
        correctIndex: 0,
        explanation: 'Les grèves et mutineries de février 1917 entraînent l’abdication du tsar.'
      },
      {
        title: 'Exercice',
        statement: 'Qui dirige l’Armée rouge durant la guerre civile russe (1918-1921) ?',
        options: ['Staline', 'Léon Trotski', 'Kerenski', 'Nicolas II'],
        correctIndex: 1,
        explanation: 'Trotski organise et discipline l’Armée rouge victorieuse des Armées blanches.'
      },
      {
        title: 'Exercice',
        statement: 'L’URSS (Union des Républiques Socialistes Soviétiques) est officiellement fondée en :',
        options: ['1914', '1922', '1929', '1939'],
        correctIndex: 1,
        explanation: 'Le traité instituant l’URSS est adopté en décembre 1922.'
      },
      {
        title: 'Exercice',
        statement: 'En URSS sous Staline, les « kolkhozes » désignent :',
        options: [
          'Des banques privées',
          'Des fermes collectives issues de la collectivisation forcée',
          'Des syndicats britanniques',
          'Des traités de paix'
        ],
        correctIndex: 1,
        explanation: 'Les paysans doivent regrouper terres et bétail dans des coopératives contrôlées par l’État.'
      }
    ],
    lexicon: [
      { term: 'Soviet', definition: 'Conseil d’ouvriers, de paysans ou de soldats apparu en Russie en 1905 et 1917.' },
      { term: 'Plan quinquennal', definition: 'Programme économique fixé par l’État soviétique sur cinq ans pour diriger toute la production.' }
    ]
  },
  {
    id: '1ere-hist-15-chine-1911-1945',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 15,
    title: 'La Chine de 1911 à 1945',
    subtitle: 'Chute de l’Empire, Guomindang, Parti communiste et résistance au Japon',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer la chute de la dynastie Qing (1911) et la période des seigneurs de la guerre',
      'Retracer la rivalité entre le Guomindang (Tchang Kaï-chek) et le PCC (Mao Zedong)',
      'Comprendre la Longue Marche et le front uni contre l’invasion japonaise (1937-1945)'
    ],
    memo: ['Proclamée république en 1912 par Sun Yat-sen, la Chine sombre dans la division avant que le Guomindang nationaliste et le Parti communiste chinois ne s’affrontent puis forment un front uni contre l’invasion japonaise (1937-1945).'],
    sections: [
      {
        title: '1. De la République de 1912 à la Longue Marche',
        paragraphs: ['En 1911-1912, Sun Yat-sen fonde la République chinoise autour des « Trois principes du peuple » (nationalisme, démocratie, bien-être). Mais le pays se fragmente sous les « seigneurs de la guerre ». Après l’alliance temporaire entre le Guomindang (repris par Tchang Kaï-chek) et le Parti communiste chinois (fondé en 1921, avec Mao Zedong), Tchang rompt violemment en 1927 (massacre de Shanghai). Encerclés dans le Jiangxi, les communistes entreprennent la « Longue Marche » (1934-1935, près de 10 000 km) vers Yan’an.'],
        table: {
          headers: ['Date', 'Événement majeur en Chine'],
          rows: [
            ['1911 - 1912', 'Révolution chinoise ; abdication du dernier empereur (Pu Yi) ; République'],
            ['1927 - 1936', 'Guerre civile entre Guomindang (Tchang Kaï-chek) et PCC (Mao Zedong) ; Longue Marche (1934-1935)'],
            ['1931 / 1937', 'Invasion de la Mandchourie (1931) puis guerre sino-japonaise totale (1937-1945)'],
            ['1937 - 1945', 'Deuxième Front uni antijaponais entre nationalistes et communistes']
          ]
        }
      },
      {
        title: '2. La guerre contre le Japon (1937-1945)',
        paragraphs: ['En juillet 1937, le Japon lance une invasion générale de la Chine (prise de Pékin, Shanghai, massacre de Nankin). Nationalistes et communistes suspendent partiellement leur guerre civile. Grâce à la guérilla rurale et à la réforme agraire dans les zones libérées, le PCC sort renforcé et populaire en 1945, préparant sa victoire finale de 1949.'],
        callouts: [{
          type: 'note',
          title: 'Stratégie de Mao',
          body: 'À la différence du modèle soviétique centré sur les ouvriers urbains, Mao Zedong appuie la révolution chinoise sur la paysannerie.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quels sont les deux partis politiques chinois qui s’affrontent à partir de 1927 ?',
        solution: 'Le Guomindang (Parti nationaliste de Tchang Kaï-chek) et le Parti communiste chinois (PCC, dirigé par Mao Zedong).'
      },
      {
        title: 'Exercice',
        statement: 'Qu’est-ce que la Longue Marche (1934-1935) ?',
        solution: 'La retraite stratégique d’environ 10 000 km de l’Armée rouge chinoise pour échapper à l’encerclement nationaliste et s’installer au Nord-Ouest (Yan’an).'
      },
      {
        title: 'Exercice',
        statement: 'Quel événement extérieur force Tchang Kaï-chek et Mao à s’allier à nouveau en 1937 ?',
        solution: 'L’invasion générale de la Chine par l’armée impériale japonaise.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Qui est considéré comme le père fondateur de la République chinoise en 1912 ?',
        options: ['Sun Yat-sen', 'Mao Zedong', 'Lénine', 'Mutsuhito'],
        correctIndex: 0,
        explanation: 'Sun Yat-sen fonda le Guomindang et devint le premier président provisoire de la République.'
      },
      {
        title: 'Exercice',
        statement: 'Au sein du PCC, Mao Zedong appuie principalement la révolution sur :',
        options: ['La paysannerie pauvre des campagnes', 'La noblesse impériale', 'Les banquiers de Londres', 'Les samouraïs'],
        correctIndex: 0,
        explanation: 'Les campagnes constituent la base démographique et stratégique du maoïsme.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle région chinoise le Japon envahit-il dès 1931 ?',
        options: ['Le Tibet', 'La Mandchourie', 'Hong Kong', 'Le Sichuan'],
        correctIndex: 1,
        explanation: 'Le Japon y crée l’État fantoche du Mandchoukouo.'
      },
      {
        title: 'Exercice',
        statement: 'À la fin de la Seconde Guerre mondiale en 1945, le PCC sort :',
        options: [
          'Complètement disparu',
          'Renforcé par son rôle dans la guérilla antijaponaise et son ancrage paysan',
          'Allié au Japon',
          'Dirigé par Tchang Kaï-chek'
        ],
        correctIndex: 1,
        explanation: 'Sa popularité et son armée ouvrent la voie à la victoire de 1949.'
      }
    ],
    lexicon: [
      { term: 'Guomindang', definition: 'Parti nationaliste chinois fondé par Sun Yat-sen puis dirigé par Tchang Kaï-chek.' },
      { term: 'Front uni', definition: 'Alliance temporaire entre nationalistes et communistes chinois contre l’envahisseur japonais.' }
    ]
  },
  {
    id: '1ere-hist-16-crise-1929-fascismes',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 16,
    title: 'La crise de 1929 et la montée des fascismes',
    subtitle: 'Du krach de Wall Street à la Grande Dépression et aux régimes totalitaires',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer les mécanismes du krach de 1929 et sa diffusion mondiale (y compris aux colonies)',
      'Comparer les réponses démocratiques (New Deal de Roosevelt) et autoritaires',
      'Caractériser le fascisme italien (Mussolini) et le nazisme allemand (Hitler)'
    ],
    memo: ['Le krach boursier d’octobre 1929 à New York déclenche une crise bancaire, industrielle et sociale mondiale. Tandis que Roosevelt répond par le New Deal, la crise favorise l’arrivée d’Hitler au pouvoir en Allemagne (1933).'],
    sections: [
      {
        title: '1. La Grande Dépression (1929-1935) et le New Deal',
        paragraphs: ['Le « jeudi noir » (24 octobre 1929) à Wall Street éclate après une bulle spéculative et une surproduction agricole et industrielle. Les faillites bancaires entraînent chômage massif (jusqu’à 25 % aux États-Unis, 6 millions de chômeurs en Allemagne), chute des prix et repli protectionniste. Aux colonies (comme au Sénégal), les cours de l’arachide et des matières premières s’effondrent. Aux États-Unis, Franklin D. Roosevelt lance le New Deal (1933) : grands travaux, aides sociales et régulation bancaire.'],
        table: {
          headers: ['Régime', 'Chef et arrivée au pouvoir', 'Caractéristiques clés'],
          rows: [
            ['Fascisme italien', 'Benito Mussolini (Marche sur Rome, oct. 1922)', 'Parti unique, État corporatiste, culte du Duce, nationalisme impérial'],
            ['Nazisme allemand', 'Adolf Hitler (chancelier le 30 janv. 1933)', 'Parti unique (NSDAP), racisme biologique et antisémitisme d’État (lois de Nuremberg, Shoah), espace vital (Lebensraum)']
          ]
        }
      },
      {
        title: '2. Le triomphe des régimes fascistes en Europe',
        paragraphs: ['Humiliation du traité de Versailles, peur du communisme et chômage de masse portent Hitler à la chancellerie en janvier 1933. En quelques mois, il supprime les libertés, dissout les syndicats, réarme l’Allemagne et met en place un État policier (Gestapo, camps de concentration) fondé sur l’idéologie raciste et la propagande.'],
        callouts: [{
          type: 'warning',
          title: 'Fascisme vs Nazisme',
          body: 'Tous deux sont des dictatures nationalistes, anticommunistes et antidémocratiques, mais le nazisme place le racisme biologique et l’antisémitisme au cœur même de l’État.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Comment la crise partie de New York en 1929 a-t-elle touché l’Afrique et notamment le Sénégal ?',
        solution: 'Par la baisse brutale de la demande européenne et l’effondrement des prix des produits d’exportation (arachide, cacao, minerais), alors que les impôts coloniaux restaient lourds.'
      },
      {
        title: 'Exercice',
        statement: 'Citez deux mesures emblématiques du New Deal de F. D. Roosevelt.',
        solution: 'La relance par de grands travaux publics (barrages de la Tennessee Valley Authority) et la création de la Sécurité sociale / encadrement des banques.'
      },
      {
        title: 'Exercice',
        statement: 'Par quel moyen légal ou illégal Adolf Hitler accède-t-il au pouvoir le 30 janvier 1933 ?',
        solution: 'Il est nommé chancelier légalement par le président Hindenburg après les succès électoraux du parti nazi (NSDAP), avant d’instaurer la dictature.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Le krach boursier de Wall Street éclate en :',
        options: ['Août 1914', 'Octobre 1929', 'Janvier 1933', 'Septembre 1939'],
        correctIndex: 1,
        explanation: 'Le jeudi noir a lieu le 24 octobre 1929.'
      },
      {
        title: 'Exercice',
        statement: 'Qui lance le « New Deal » en 1933 pour relancer l’économie américaine ?',
        options: ['Theodore Roosevelt', 'Franklin D. Roosevelt', 'Winston Churchill', 'Woodrow Wilson'],
        correctIndex: 1,
        explanation: 'F. D. Roosevelt met en place une politique interventionniste inspirée des idées keynésiennes.'
      },
      {
        title: 'Exercice',
        statement: 'Le mouvement fasciste de Benito Mussolini prend le pouvoir en Italie en :',
        options: ['1917', '1922', '1936', '1940'],
        correctIndex: 1,
        explanation: 'En octobre 1922 après la Marche sur Rome.'
      },
      {
        title: 'Exercice',
        statement: 'Quel pilier idéologique distingue particulièrement le nazisme allemand du fascisme italien initial ?',
        options: [
          'L’antisémitisme et le racisme biologique d’État',
          'Le parlementarisme libéral',
          'Le pacifisme absolu',
          'La séparation des pouvoirs'
        ],
        correctIndex: 0,
        explanation: 'Les lois raciales de Nuremberg (1935) et la persécution systématique des Juifs sont centrales dans le régime nazi.'
      }
    ],
    lexicon: [
      { term: 'Krach boursier', definition: 'Effondrement brutal et massif du cours des actions sur une place financière.' },
      { term: 'État totalitaire', definition: 'Régime à parti unique qui contrôle toute la vie politique, sociale, économique et mentale de la population.' }
    ]
  },
  {
    id: '1ere-hist-17-faillite-securite-collective',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 17,
    title: 'La faillite de la sécurité collective (1931-1939)',
    subtitle: 'Impuissance de la SDN, agressions fascistes et politique d’apaisement',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer les faiblesses structurelles de la Société des Nations (SDN)',
      'Retracer les agressions impunies des années 1930 (Mandchourie, Éthiopie, Espagne, Autriche, Tchécoslovaquie)',
      'Analyser la conférence de Munich (1938) et le pacte germano-soviétique (1939)'
    ],
    memo: ['Privée de force armée et de grandes puissances (États-Unis absents), la SDN échoue à stopper les agressions du Japon, de l’Italie (Éthiopie 1935) et de l’Allemagne nazie jusqu’à la capitulation diplomatique de Munich (1938).'],
    sections: [
      {
        title: '1. Faiblesses de la SDN et coups de force (1931-1938)',
        paragraphs: ['La SDN exige l’unanimité, ne dispose d’aucune armée et n’inclut pas les États-Unis (le Sénat refuse de ratifier Versailles). Dès 1931, le Japon envahit la Mandchourie et quitte la SDN. En 1935-1936, l’Italie de Mussolini envahit l’Éthiopie malgré l’appel de l’empereur Haïlé Sélassié ; les sanctions restent inefficaces. En 1936-1939, Allemagne et Italie soutiennent Franco lors de la guerre d’Espagne.'],
        table: {
          headers: ['Année', 'Agression / Crise', 'Réaction internationale'],
          rows: [
            ['1931', 'Invasion japonaise de la Mandchourie', 'Condamnation morale sans sanctions efficaces'],
            ['1935-1936', 'Conquête de l’Éthiopie par l’Italie fasciste', 'Sanctions partielles inefficaces (pétrole exclu)'],
            ['1936', 'Remilitarisation de la Rhénanie par Hitler', 'Aucune réaction militaire franco-britannique'],
            ['Mars / Sept. 1938', 'Anschluss (Autriche) puis Accords de Munich (Sudètes)', 'Politique d’apaisement : la Tchécoslovaquie est sacrifiée'],
            ['23 août 1939', 'Pacte germano-soviétique de non-agression', 'Protocole secret partageant l’Europe de l’Est ; voie libre vers la Pologne']
          ]
        }
      },
      {
        title: '2. De Munich à l’invasion de la Pologne',
        paragraphs: ['À la conférence de Munich (29-30 septembre 1938), la France (Daladier) et le Royaume-Uni (Chamberlain) cèdent à Hitler la région tchécoslovaque des Sudètes pour « sauver la paix ». Mais dès mars 1939, Hitler envahit le reste de la Tchécoslovaquie, puis signe le pacte germano-soviétique avec Staline (23 août 1939) avant d’attaquer la Pologne le 1er septembre 1939.'],
        callouts: [{
          type: 'warning',
          title: 'L’échec de l’apaisement',
          body: 'Céder aux exigences d’Hitler à Munich a convaincu le dictateur nazi que les démocraties occidentales n’oseraient pas intervenir militairement.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Citez deux raisons expliquant l’impuissance de la SDN dans les années 1930.',
        solution: 'Absence des États-Unis, règle de l’unanimité bloquant les décisions et absence de force armée propre.'
      },
      {
        title: 'Exercice',
        statement: 'Que dénonce l’empereur éthiopien Haïlé Sélassié devant la SDN en 1936 ?',
        solution: 'L’agression fasciste italienne (utilisation de gaz toxiques) et l’abandon d’un État membre par la communauté internationale.'
      },
      {
        title: 'Exercice',
        statement: 'Quel avantage immédiat Hitler retire-t-il du pacte germano-soviétique d’août 1939 ?',
        solution: 'Il évite une guerre sur deux fronts et peut attaquer la Pologne sans craindre une intervention soviétique.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel pays africain membre de la SDN est envahi par l’Italie de Mussolini en 1935-1936 ?',
        options: ['Le Liberia', 'L’Éthiopie', 'L’Égypte', 'Le Maroc'],
        correctIndex: 1,
        explanation: 'Mussolini cherche à venger Adoua (1896) et à créer un empire italien.'
      },
      {
        title: 'Exercice',
        statement: 'Les accords de Munich (septembre 1938) livrent à l’Allemagne nazie :',
        options: ['La Pologne', 'La région des Sudètes en Tchécoslovaquie', 'La Belgique', 'L’Alsace'],
        correctIndex: 1,
        explanation: 'Les démocraties sacrifient la Tchécoslovaquie dans l’espoir illusoire d’éviter la guerre.'
      },
      {
        title: 'Exercice',
        statement: 'Le terme « Anschluss » (mars 1938) désigne :',
        options: [
          'L’annexion de l’Autriche par l’Allemagne nazie',
          'Le débarquement en Normandie',
          'La création de l’ONU',
          'L’invasion du Japon'
        ],
        correctIndex: 0,
        explanation: 'Hitler rattache son pays natal au Reich allemand.'
      },
      {
        title: 'Exercice',
        statement: 'Le pacte germano-soviétique (23 août 1939) est signé entre :',
        options: [
          'La France et le Royaume-Uni',
          'L’Allemagne nazie et l’URSS',
          'Les États-Unis et le Japon',
          'L’Italie et l’Éthiopie'
        ],
        correctIndex: 1,
        explanation: 'Cet accord surprenant contient un protocole secret partageant la Pologne et les pays baltes.'
      }
    ],
    lexicon: [
      { term: 'Sécurité collective', definition: 'Principe selon lequel tous les États s’unissent pour sanctionner tout agresseur et garantir la paix.' },
      { term: 'Politique d’apaisement', definition: 'Stratégie franco-britannique des années 1930 consistant à faire des concessions à Hitler pour éviter la guerre.' }
    ]
  },
  {
    id: '1ere-hist-18-seconde-guerre-mondiale',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 18,
    title: 'La Seconde Guerre mondiale (1939-1945)',
    subtitle: 'Axe contre Alliés, génocide et bilan mondial',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer les deux grandes phases : victoires de l’Axe (1939-1942) puis contre-offensive alliée (1942-1945)',
      'Comprendre la dimension idéologique et génocidaire (Shoah) du conflit',
      'Mesurer le bilan humain, matériel et géopolitique (ONU, bipolarisation)'
    ],
    memo: ['Déclenchée le 1er septembre 1939, la guerre devient mondiale en 1941 (invasion de l’URSS, Pearl Harbor). Après les tournants de Stalingrad, El-Alamein et Midway (1942-1943), les Alliés l’emportent en Europe (8 mai 1945) et dans le Pacifique (2 septembre 1945).'],
    sections: [
      {
        title: '1. De l’expansion de l’Axe au tournant de 1942-1943',
        paragraphs: ['Grâce à la Blitzkrieg (« guerre éclair »), l’Allemagne écrase la Pologne (sept. 1939) puis l’Europe de l’Ouest (France en juin 1940), tandis que le Royaume-Uni de Churchill résiste. En 1941, Hitler attaque l’URSS (juin) et le Japon attaque Pearl Harbor (7 décembre), faisant entrer l’URSS et les États-Unis dans la Grande Alliance.'],
        table: {
          headers: ['Phase', 'Dates clés', 'Batailles et événements décisifs'],
          rows: [
            ['Victoires de l’Axe', '1939 - 1942', 'Pologne, France (juin 1940), Barbarossa (1941), Pearl Harbor (7 déc. 1941)'],
            ['Tournants stratégiques', '1942 - 1943', 'Midway (juin 1942), El-Alamein (nov. 1942), Stalingrad (fév. 1943)'],
            ['Victoire des Alliés', '1944 - 1945', 'Débarquements (Normandie 6 juin 1944, Provence), capitulation allemande (8 mai 1945), Hiroshima/Nagasaki (août 1945), capitulation japonaise (2 sept. 1945)']
          ]
        }
      },
      {
        title: '2. Guerre d’anéantissement et bilan',
        paragraphs: ['Le conflit tue 50 à 60 millions de personnes (majoritairement des civils), dont 6 millions de Juifs victimes de la Shoah (« Solution finale », camps d’extermination comme Auschwitz-Birkenau) et des centaines de milliers de Tsiganes et opposants. L’Europe sort ruinée et affaiblie ; les États-Unis et l’URSS deviennent les deux superpuissances, et l’ONU est créée en 1945.'],
        callouts: [{
          type: 'warning',
          title: 'Crimes contre l’humanité',
          body: 'Le procès de Nuremberg (1945-1946) juge pour la première fois des dirigeants pour crimes de guerre et crimes contre l’humanité.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quels deux événements de 1941 transforment le conflit européen en véritable guerre mondiale ?',
        solution: 'L’invasion allemande de l’URSS (opération Barbarossa, 22 juin 1941) et l’attaque japonaise contre la base américaine de Pearl Harbor (7 décembre 1941).'
      },
      {
        title: 'Exercice',
        statement: 'Citez les trois grandes batailles marquant le retournement du conflit en 1942-1943.',
        solution: 'Midway (Pacifique), El-Alamein (Afrique du Nord) et Stalingrad (front de l’Est).'
      },
      {
        title: 'Exercice',
        statement: 'Qu’appelle-t-on la Shoah ?',
        solution: 'Le génocide systématique de près de 6 millions de Juifs d’Europe perpétré par l’Allemagne nazie.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle date marque la capitulation sans condition de l’Allemagne nazie ?',
        options: ['6 juin 1944', '8 mai 1945', '15 août 1945', '11 novembre 1918'],
        correctIndex: 1,
        explanation: 'L’acte de capitulation à Berlin est signé le 8 mai 1945 (fin de la guerre en Europe).'
      },
      {
        title: 'Exercice',
        statement: 'Quelle bataille en URSS (1942-1943) marque le grand coup d’arrêt de l’armée allemande en Europe ?',
        options: ['Verdun', 'Stalingrad', 'Waterloo', 'Adoua'],
        correctIndex: 1,
        explanation: 'La capitulation de la VIe armée allemande à Stalingrad (février 1943) inverse le cours de la guerre à l’Est.'
      },
      {
        title: 'Exercice',
        statement: 'En août 1945, les États-Unis utilisent l’arme atomique contre deux villes japonaises :',
        options: ['Tokyo et Kyoto', 'Hiroshima et Nagasaki', 'Osaka et Sapporo', 'Pékin et Nankin'],
        correctIndex: 1,
        explanation: 'Ces bombardements précipitent la capitulation du Japon.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle organisation remplace la SDN en 1945 pour maintenir la paix mondiale ?',
        options: ['L’ONU (Organisation des Nations Unies)', 'L’OTAN', 'Le Pacte de Varsovie', 'L’UEMOA'],
        correctIndex: 0,
        explanation: 'La Charte des Nations unies est signée à San Francisco le 26 juin 1945.'
      }
    ],
    lexicon: [
      { term: 'Blitzkrieg', definition: '« Guerre éclair » combinant blindés, aviation et infanterie motorisée pour percer rapidement le front adverse.' },
      { term: 'Génocide', definition: 'Extermination planifiée et systématique d’un groupe humain en raison de son origine, sa religion ou son appartenance.' }
    ]
  },
  {
    id: '1ere-hist-19-senegal-1ere-gm',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 19,
    title: 'Le Sénégal pendant la Première Guerre mondiale',
    subtitle: 'Blaise Diagne, recrutement des tirailleurs et effort de guerre',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Expliquer l’élection historique de Blaise Diagne (1914) et la loi de 1916',
      'Analyser la campagne de recrutement de 1918 et ses réactions dans les campagnes',
      'Mesurer l’impact économique et politique de la guerre au Sénégal'
    ],
    memo: ['Élu premier député africain noir au Parlement français en 1914, Blaise Diagne fait voter la loi du 29 septembre 1916 confirmant la citoyenneté des originaires des Quatre Communes en échange du service militaire, puis dirige le grand recrutement de 1918.'],
    sections: [
      {
        title: '1. L’action politique de Blaise Diagne (1914-1918)',
        paragraphs: ['En mai 1914, Blaise Diagne devient le premier Africain noir élu député du Sénégal à l’Assemblée nationale française. Alors que l’administration veut mobiliser les Sénégalais comme sujets, Diagne obtient la loi du 29 septembre 1916 : les originaires des Quatre Communes (Dakar, Saint-Louis, Gorée, Rufisque) et leurs descendants sont reconnus citoyens français à part entière, et servent dans l’armée métropolitaine et non comme tirailleurs soumis à l’indigénat.'],
        table: {
          headers: ['Année', 'Événement au Sénégal'],
          rows: [
            ['Mai 1914', 'Élection de Blaise Diagne comme député du Sénégal'],
            ['29 sept. 1916', 'Loi Diagne reconnaissant la citoyenneté française aux originaires des Quatre Communes'],
            ['1918', 'Mission de Blaise Diagne (Commissaire de la République) : recrutement de ~63 000 hommes en AOF']
          ]
        }
      },
      {
        title: '2. Effort de guerre et transformations internes',
        paragraphs: ['En 1918, Clemenceau nomme Blaise Diagne Commissaire de la République pour accélérer le recrutement en AOF (plus de 60 000 recrues levées, avec promesse d’écoles, de dispensaires et d’exemptions fiscales). Parallèlement, le port de Dakar devient une escale stratégique alliée et les paysans subissent réquisitions d’arachide et hausse des prix.'],
        callouts: [{
          type: 'note',
          title: 'Citoyens vs Sujets',
          body: 'La guerre accentue le clivage juridique entre les citoyens des Quatre Communes et les « sujets » de l’intérieur toujours soumis au Code de l’indigénat.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quel acquis juridique majeur obtient Blaise Diagne par la loi du 29 septembre 1916 ?',
        solution: 'La reconnaissance pleine et entière de la citoyenneté française pour les originaires des Quatre Communes et leurs descendants.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi le gouverneur général Van Vollenhoven démissionna-t-il en 1918 lors de la mission de Blaise Diagne ?',
        solution: 'Il jugeait que les campagnes d’AOF étaient déjà épuisées par les levées d’hommes et s’opposait aux pouvoirs donnés à Diagne.'
      },
      {
        title: 'Exercice',
        statement: 'Quel rôle stratégique joua le port de Dakar durant la guerre ?',
        solution: 'Il servit de base navale alliée et de point d’embarquement des troupes et des matières premières (arachide) vers l’Europe.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'En quelle année Blaise Diagne est-il élu pour la première fois député du Sénégal ?',
        options: ['1886', '1914', '1919', '1944'],
        correctIndex: 1,
        explanation: 'Il remporte les élections législatives de mai 1914 face aux candidats métropolitains et créoles.'
      },
      {
        title: 'Exercice',
        statement: 'La loi Diagne du 29 septembre 1916 concerne :',
        options: [
          'L’indépendance immédiate du Sénégal',
          'La citoyenneté française des originaires des Quatre Communes',
          'La construction du canal de Suez',
          'La création de l’ONU'
        ],
        correctIndex: 1,
        explanation: 'Elle impose en contrepartie le service militaire dans les régiments métropolitains.'
      },
      {
        title: 'Exercice',
        statement: 'En 1918, quel président du Conseil français charge Blaise Diagne de recruter de nouveaux soldats en AOF ?',
        options: ['Jules Ferry', 'Georges Clemenceau', 'Charles de Gaulle', 'Napoléon III'],
        correctIndex: 1,
        explanation: 'Clemenceau le nomme Commissaire de la République avec rang équivalent à celui du gouverneur général.'
      },
      {
        title: 'Exercice',
        statement: 'Dans les campagnes de l’intérieur du Sénégal, les populations restent soumises après 1918 :',
        options: [
          'Au statut de citoyens des Quatre Communes',
          'Au statut de « sujets » sous le Code de l’indigénat',
          'Au gouvernement britannique',
          'À l’exonération totale d’impôts'
        ],
        correctIndex: 1,
        explanation: 'Les promesses de réforme générale pour les campagnes ne sont pas tenues après 1918.'
      }
    ],
    lexicon: [
      { term: 'Originaires', definition: 'Habitants nés dans les Quatre Communes (Saint-Louis, Gorée, Rufisque, Dakar) et leurs descendants.' },
      { term: 'Commissaire de la République', definition: 'Titre officiel confié à Blaise Diagne en 1918 pour superviser le recrutement en AOF.' }
    ]
  },
  {
    id: '1ere-hist-20-senegal-2nde-gm',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 20,
    title: 'Le Sénégal pendant la Seconde Guerre mondiale',
    subtitle: 'Vichy, bataille de Dakar (1940), Brazzaville et Thiaroye (1944)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Retracer le ralliement de l’AOF à Vichy (1940-1942) puis à la France libre',
      'Expliquer l’échec du débarquement anglo-gaulliste à Dakar (septembre 1940)',
      'Analyser la portée de la Conférence de Brazzaville (1944) et du drame de Thiaroye (1er déc. 1944)'
    ],
    memo: ['Sous contrôle de Vichy jusqu’en novembre 1942 (bataille de Dakar, sept. 1940), le Sénégal subit pénuries et réquisitions avant de rejoindre les Alliés. L’année 1944 est marquée par les promesses de Brazzaville et le massacre des tirailleurs à Thiaroye.'],
    sections: [
      {
        title: '1. De Vichy (1940) au basculement allié (1942)',
        paragraphs: ['Après la défaite française de juin 1940, le gouverneur général Boisson maintient l’AOF et Dakar sous l’autorité du régime de Vichy. Du 23 au 25 septembre 1940, une flotte britannique et les Forces françaises libres du général de Gaulle tentent en vain de rallier Dakar (bataille de Dakar). Jusqu’en novembre 1942, la colonie subit le blocus britannique, le rationnement, l’effort de guerre et l’autoritarisme (arrestation d’Aline Sitoé Diatta en 1942). Après le débarquement allié en Afrique du Nord, l’AOF bascule du côté des Alliés.'],
        table: {
          headers: ['Date', 'Événement'],
          rows: [
            ['23-25 sept. 1940', 'Bataille de Dakar : échec de la tentative anglo-gaulliste'],
            ['Novembre 1942', 'Ralliement de Dakar et de l’AOF au camp allié'],
            ['30 janv. - 8 fév. 1944', 'Conférence de Brazzaville : promesses de réformes (fin de l’indigénat), mais refus de l’indépendance'],
            ['1er décembre 1944', 'Massacre de Thiaroye : répression meurtrière de tirailleurs rapatriés réclamant leurs soldes']
          ]
        }
      },
      {
        title: '2. 1944 : espoirs de Brazzaville et drame de Thiaroye',
        paragraphs: ['Réunie par de Gaulle en 1944, la Conférence de Brazzaville annonce l’abolition prochaine du travail forcé et de l’indigénat, tout en écartant toute idée d’autonomie ou d’indépendance. Mais le 1er décembre 1944, au camp de Thiaroye près de Dakar, des tirailleurs africains libérés des camps allemands réclament le paiement intégral de leurs arriérés de solde et indemnités : l’armée coloniale ouvre le feu, faisant des dizaines de morts. Ce drame devient un symbole majeur de la prise de conscience anticoloniale.'],
        callouts: [{
          type: 'warning',
          title: 'Thiaroye (1er décembre 1944)',
          body: 'Le massacre de Thiaroye inspire notamment le poème Hosties noires de Léopold Sédar Senghor et le film Camp de Thiaroye d’Ousmane Sembène.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Pourquoi de Gaulle et les Britanniques ont-ils tenté de prendre Dakar en septembre 1940 ?',
        solution: 'Pour contrôler un port stratégique sur l’Atlantique, l’or de la Banque de France évacué à Dakar/Bamako et rallier l’AOF à la France libre.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle contradiction caractérise les recommandations de la Conférence de Brazzaville (1944) ?',
        solution: 'Elle promet des réformes sociales et politiques (fin du travail forcé, représentation accrue), mais rejette explicitement toute perspective d’indépendance.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle était la revendication légitime des tirailleurs rassemblés au camp de Thiaroye en novembre-décembre 1944 ?',
        solution: 'Le paiement complet et juste de leurs rappels de solde et primes de démobilisation au même taux que les soldats métropolitains.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Entre juin 1940 et novembre 1942, l’administration de l’AOF à Dakar obéissait :',
        options: ['Au régime de Vichy (Pétain)', 'À l’URSS', 'Aux États-Unis', 'Au Japon'],
        correctIndex: 0,
        explanation: 'Le gouverneur général Pierre Boisson refusa d’abord le ralliement à de Gaulle.'
      },
      {
        title: 'Exercice',
        statement: 'Que rejette explicitement la Conférence de Brazzaville (janvier-février 1944) ?',
        options: [
          'L’abolition du travail forcé',
          'Toute idée d’autonomie ou d’indépendance des colonies',
          'L’effort de guerre allié',
          'L’enseignement scolaire'
        ],
        correctIndex: 1,
        explanation: 'Son texte déclare que les fins de l’œuvre civilisatrice écartent toute idée d’autonomie hors du bloc français.'
      },
      {
        title: 'Exercice',
        statement: 'Que s’est-il passé le 1er décembre 1944 au camp de Thiaroye ?',
        options: [
          'La signature de l’indépendance du Sénégal',
          'La répression sanglante de tirailleurs africains réclamant leurs soldes dues',
          'L’ouverture de l’université de Dakar',
          'Le débarquement japonais'
        ],
        correctIndex: 1,
        explanation: 'L’armée coloniale tira sur des tirailleurs démobilisés revenus d’Europe.'
      },
      {
        title: 'Exercice',
        statement: 'Quel dirigeant sénégalais futur président a immortalisé le drame de Thiaroye dans « Hosties noires » ?',
        options: ['Blaise Diagne', 'Léopold Sédar Senghor', 'Lamine Guèye', 'Lat Dior'],
        correctIndex: 1,
        explanation: 'Senghor publia le recueil Hosties noires en 1948.'
      }
    ],
    lexicon: [
      { term: 'France libre', definition: 'Mouvement de résistance extérieure fondé à Londres par le général de Gaulle le 18 juin 1940.' },
      { term: 'Rappel de solde', definition: 'Arriérés de salaire militaire dus aux soldats pour la période de captivité ou de service.' }
    ]
  },
  {
    id: '1ere-hist-21-senegal-eco-1914-1945',
    classId: 'premiere',
    subjectId: 'histoire',
    chapterNumber: 21,
    title: 'Vie économique et sociale du Sénégal (1914-1945)',
    subtitle: 'Économie de traite arachidière, infrastructures, villes et syndicalisme',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Décrire le fonctionnement de l’économie de traite fondée sur la monoculture arachidière',
      'Expliquer l’impact des voies ferrées, des ports et des crises (1929, guerre) sur la société',
      'Retracer les débuts du mouvement syndical et des revendications sociales (grève des cheminots)'
    ],
    memo: ['De 1914 à 1945, le Sénégal vit au rythme de l’économie de traite arachidière dominée par les grandes maisons de commerce bordelaises et marseillaises. L’achèvement du Dakar-Niger (1923) stimule l’urbanisation et la naissance d’un salariat syndiqué.'],
    sections: [
      {
        title: '1. L’économie de traite et l’arachide',
        paragraphs: ['Le Sénégal devient le premier pôle économique de l’AOF grâce à l’arachide, encouragée par l’administration (sociétés de prévoyance, travail agricole des confréries dans le Bassin arachidier). Les grandes maisons commerciales (CFA0, SCOA, Maurel & Prom) achètent la graine à bas prix aux paysans endettés (navétanes saisonniers) et vendent des produits manufacturés importés (tissus, quincaillerie, riz d’Indochine).'],
        table: {
          headers: ['Secteur / Aspect', 'Évolution 1914-1945'],
          rows: [
            ['Agriculture', 'Spécialisation extrême dans l’arachide ; vulnérabilité à la crise de 1929 et aux sécheresses'],
            ['Transports', 'Achèvement du chemin de fer Thiès-Kayes-Niger (1923) ; essor des ports de Dakar, Kaolack, Rufisque'],
            ['Industrie naissante', 'Premières huileries locales (Lesieur, Petersen) durant les années 1930-1940'],
            ['Société & Syndicats', 'Croissance de Dakar et Thiès ; premières grèves ouvrières (cheminots de Thiès en 1938)']
          ]
        }
      },
      {
        title: '2. Crises, urbanisation et éveil syndical',
        paragraphs: ['La crise des années 1930 fait chuter les revenus paysans et accélère l’exode vers Dakar, Thiès, Kaolack et Saint-Louis. Dans les villes et les ateliers ferroviaires de Thiès, les travailleurs prennent conscience de leur force : en septembre 1938, la grève des cheminots de Thiès pour l’égalité salariale et de meilleures conditions est durement réprimée (plusieurs morts), annonçant les grandes luttes syndicales d’après-1945.'],
        callouts: [{
          type: 'tip',
          title: 'Dakar-Niger (1923)',
          body: 'L’achèvement de la ligne reliant Dakar à Bamako/Koulikoro déplace le centre de gravité arachidier vers le Sine-Saloum (Kaolack) et le Baol.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quels acteurs dominent le circuit commercial de l’économie de traite au Sénégal entre les deux guerres ?',
        solution: 'Les grandes maisons de négoce coloniales (CFAO, SCOA, Maurel & Prom) appuyées par des commerçants intermédiaires.'
      },
      {
        title: 'Exercice',
        statement: 'Qui appelait-on les « navétanes » dans le Bassin arachidier ?',
        solution: 'Des travailleurs saisonniers venus notamment du Soudan français (Mali), de Guinée ou d’autres régions du Sénégal pour cultiver l’arachide durant l’hivernage.'
      },
      {
        title: 'Exercice',
        statement: 'Quel événement social majeur éclate à Thiès en septembre 1938 ?',
        solution: 'La grève des cheminots du Dakar-Niger, sévèrement réprimée par l’autorité coloniale.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle culture d’exportation domine écrasamment l’économie du Sénégal de 1914 à 1945 ?',
        options: ['Le café', 'L’arachide', 'Le caoutchouc', 'Le cacao'],
        correctIndex: 1,
        explanation: 'L’arachide assure l’essentiel des exportations et des recettes douanières du territoire.'
      },
      {
        title: 'Exercice',
        statement: 'L’achèvement de la voie ferrée Dakar-Niger en 1923 relie directement Dakar à :',
        options: ['Abidjan', 'Bamako / Koulikoro (Soudan français)', 'Conakry', 'Lagos'],
        correctIndex: 1,
        explanation: 'La ligne Thiès-Kayes-Niger désenclave le Soudan français via le port de Dakar.'
      },
      {
        title: 'Exercice',
        statement: 'La grève d’août-septembre 1938 au Sénégal touche particulièrement :',
        options: [
          'Les cheminots de Thiès',
          'Les pêcheurs de Saint-Louis uniquement',
          'Les mineurs du Sahara',
          'Les planteurs d’hévéa'
        ],
        correctIndex: 0,
        explanation: 'Les ateliers ferroviaires de Thiès sont le foyer historique du syndicalisme ouvrier.'
      },
      {
        title: 'Exercice',
        statement: 'Durant la Seconde Guerre mondiale, pourquoi les premières huileries se développent-elles à Dakar ?',
        options: [
          'Pour exporter de l’huile plutôt que des graines encombrantes en période de pénurie de navires',
          'Parce que l’arachide avait disparu',
          'Sur ordre du Japon',
          'Pour remplacer le port de Dakar'
        ],
        correctIndex: 0,
        explanation: 'Transformer sur place économisait du fret maritime pendant le blocus et la guerre.'
      }
    ],
    lexicon: [
      { term: 'Économie de traite', definition: 'Système colonial d’échange inégal fondé sur l’exportation de matières premières agricoles brutes et l’importation de produits manufacturés.' },
      { term: 'Navétane', definition: 'Ouvrier agricole saisonnier venant travailler pendant la saison des pluies (navet) dans le Bassin arachidier.' }
    ]
  }
];
