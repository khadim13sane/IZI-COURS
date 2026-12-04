export const LESSONS_3EME_HISTOIRE_PART2 = [
  {
    id: '3eme-hist-13-revolutions-chinoises',
    classId: '3eme',
    subjectId: 'histoire',
    title: 'Les révolutions chinoises de Sun Wen à Mao Zedong',
    subtitle: 'Chute de l’Empire (1911), lutte entre Guomindang et Parti communiste, et victoire de 1949.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer les causes et la portée de la révolution de 1911 conduite par Sun Yat-sen (Sun Wen)',
      'Retracer l’affrontement entre nationalistes (Tchang Kaï-chek) et communistes (Mao Zedong), y compris la Longue Marche',
      'Comprendre la victoire communiste et la proclamation de la République populaire de Chine (1er octobre 1949)'
    ],
    memo: [
      '1911 : Sun Yat-sen (Sun Wen) renverse la dynastie Qing et proclame la République (1912) ; Trois Principes du Peuple.',
      '1927-1949 : guerre civile entre Guomindang (Tchang Kaï-chek) et PCC (Mao Zedong), interrompue par le front uni contre le Japon (1937-1945).',
      '1er octobre 1949 : Mao Zedong proclame la République populaire de Chine à Pékin.'
    ],
    sections: [
      {
        title: '1. La révolution de 1911 et la République de Sun Wen',
        body: [
          'Humiliée par les traités inégaux et sa défaite face au Japon, la Chine voit se développer un mouvement réformateur et nationaliste animé par le docteur Sun Yat-sen (Sun Wen), fondateur du Guomindang. Sa doctrine repose sur les « Trois Principes du Peuple » : nationalisme, démocratie et bien-être social.',
          'En octobre 1911, la révolution éclate et renverse la dynastie impériale mandchoue des Qing : la République de Chine est proclamée en janvier 1912. Mais le pays sombre rapidement dans la division sous l’autorité des « seigneurs de la guerre ».'
        ]
      },
      {
        title: '2. Nationalistes contre Communistes et la Longue Marche',
        body: [
          'Après la mort de Sun Wen (1925), son successeur Tchang Kaï-chek rompt avec le Parti communiste chinois (PCC, fondé en 1921) et déclenche la guerre civile en 1927. Encerclés dans le sud, les communistes dirigés par Mao Zedong entament en 1934-1935 la « Longue Marche » (près de 10 000 km) vers le nord-ouest (Yanan), où Mao s’appuie sur la paysannerie pauvre.',
          'Face à l’invasion japonaise à partir de 1937, nationalistes et communistes forment un front uni fragile jusqu’en 1945.'
        ],
        table: {
          headers: ['Date', 'Événement clé', 'Acteurs principaux'],
          rows: [
            ['1911-1912', 'Chute des Qing, proclamation de la République', 'Sun Yat-sen (Sun Wen)'],
            ['1927', 'Rupture Guomindang-PCC, guerre civile', 'Tchang Kaï-chek vs Mao Zedong'],
            ['1934-1935', 'La Longue Marche vers Yanan', 'Armée rouge de Mao Zedong'],
            ['1er oct. 1949', 'Proclamation de la République populaire de Chine', 'Mao Zedong (Tchang se replie à Taïwan)']
          ]
        }
      },
      {
        title: '3. La victoire de 1949 et son impact mondial',
        body: [
          'À la reprise de la guerre civile (1946-1949), le régime nationaliste, miné par la corruption et l’inflation, s’effondre devant l’Armée populaire de libération soutenue par les paysans. Le 1er octobre 1949, Mao Zedong proclame la République populaire de Chine (RPC), tandis que Tchang Kaï-chek se réfugie à Taïwan. Ce basculement modifie profondément l’équilibre de la guerre froide.'
        ],
        callout: {
          type: 'info',
          title: 'Originalité du maoïsme',
          text: 'Alors que Lénine appuyait la révolution sur les ouvriers des villes, Mao Zedong adapte le marxisme à la Chine en faisant des paysans pauvres le moteur de la révolution.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-hist-13-1',
        title: 'Exercice 1 : Les Trois Principes du Peuple',
        prompt: 'Qui a formulé les Trois Principes du Peuple et quels sont-ils ?',
        solution: 'Sun Yat-sen (Sun Wen) : le nationalisme (indépendance face aux puissances), la démocratie (souveraineté populaire) et le bien-être du peuple (justice sociale/agraire).'
      },
      {
        id: 'ex-3e-hist-13-2',
        title: 'Exercice 2 : La Longue Marche',
        prompt: 'Qu’est-ce que la Longue Marche (1934-1935) et quel en a été le résultat politique pour Mao ?',
        solution: 'C’est le repli stratégique de l’Armée rouge communiste sur environ 10 000 km pour échapper à l’encerclement nationaliste. Elle a consacré Mao Zedong comme chef incontesté du PCC.'
      },
      {
        id: 'ex-3e-hist-13-3',
        title: 'Exercice 3 : 1949',
        prompt: 'Quelle conséquence territoriale et politique immédiate suit la victoire de Mao en octobre 1949 ?',
        solution: 'Création de la République populaire de Chine communiste sur le continent ; repli du gouvernement nationaliste de Tchang Kaï-chek sur l’île de Taïwan.'
      }
    ],
    quiz: [
      {
        question: 'Quel dirigeant conduit la révolution républicaine de 1911 en Chine ?',
        options: ['Mao Zedong', 'Sun Yat-sen (Sun Wen)', 'Deng Xiaoping', 'Ho Chi Minh'],
        correctIndex: 1,
        explanation: 'Sun Yat-sen (Sun Wen) est le père de la République de Chine (1912).'
      },
      {
        question: 'Sur quelle classe sociale Mao Zedong appuie-t-il principalement sa stratégie révolutionnaire ?',
        options: ['La bourgeoisie marchande', 'La paysannerie pauvre', 'Les seigneurs de la guerre', 'L’aristocratie mandchoue'],
        correctIndex: 1,
        explanation: 'Mao fait de la paysannerie encerclant les villes la force motrice de la révolution chinoise.'
      },
      {
        question: 'Quand la République populaire de Chine est-elle proclamée ?',
        options: ['1911', '1935', '1er octobre 1949', '1955'],
        correctIndex: 2,
        explanation: 'Mao Zedong proclame la RPC le 1er octobre 1949 à Pékin.'
      },
      {
        question: 'Où se réfugie Tchang Kaï-chek en 1949 ?',
        options: ['À Hong Kong', 'À Taïwan', 'Au Japon', 'À Singapour'],
        correctIndex: 1,
        explanation: 'Le Guomindang se replie sur l’île de Taïwan (Formose).'
      }
    ],
    lexicon: [
      { term: 'Guomindang', definition: 'Parti nationaliste chinois fondé par Sun Yat-sen puis dirigé par Tchang Kaï-chek.' },
      { term: 'Longue Marche', definition: 'Retraite militaire de 1934-1935 qui sauve le PCC et impose le leadership de Mao.' },
      { term: 'Seigneurs de la guerre', definition: 'Chefs militaires régionaux se disputant la Chine après 1912.' },
      { term: 'RPC', definition: 'République populaire de Chine, proclamée le 1er octobre 1949.' }
    ]
  },
  {
    id: '3eme-hist-14-premiere-guerre-mondiale',
    classId: '3eme',
    subjectId: 'histoire',
    title: 'La première guerre mondiale : causes et conséquences',
    subtitle: 'Engrenage des alliances (1914-1918), guerre totale, participation africaine et traités de paix.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer les causes profondes (rivalités, nationalismes, alliances) de l’étincelle de Sarajevo (28 juin 1914)',
      'Caractériser la guerre totale (tranchées, arrière, participation des colonies africaines)',
      'Analyser le bilan humain, économique et géopolitique (traité de Versailles 1919, SDN)'
    ],
    memo: [
      'Alliances : Triple-Entente (France, Royaume-Uni, Russie + Italie en 1915, É.-U. en 1917) vs Empires centraux (Allemagne, Autriche-Hongrie, Empire ottoman).',
      '28 juin 1914 : attentat de Sarajevo -> déclenchement en août 1914 ; Armistice le 11 novembre 1918.',
      'Conséquences : 10 M de morts, déclin de l’Europe, traité de Versailles (1919), création de la SDN.'
    ],
    sections: [
      {
        title: '1. Les causes de la Grande Guerre',
        body: [
          'Les causes profondes tiennent aux rivalités impérialistes et économiques (Allemagne contre Royaume-Uni et France), aux nationalismes exacerbés (Alsace-Lorraine, poudrière des Balkans) et à la course aux armements. L’Europe est coupée en deux blocs militaires : la Triple-Entente et la Triple-Alliance.',
          'L’étincelle éclate le 28 juin 1914 à Sarajevo avec l’assassinat de l’archiduc héritier d’Autriche-Hongrie François-Ferdinand. Par le jeu des alliances, la guerre devient européenne puis mondiale dès août 1914.'
        ]
      },
      {
        title: '2. Une guerre totale et mondiale (1914-1918)',
        body: [
          'Après la guerre de mouvement (1914), le front occidental s’enlise dans la guerre des tranchées (Verdun, Somme) marquée par l’artillerie, les gaz et les chars. C’est une guerre totale : toute l’économie, les femmes à l’arrière et les colonies sont mobilisées.',
          'L’Afrique participe activement : près de 200 000 tirailleurs d’AOF et d’AEF combattent en Europe ou dans les colonies allemandes (Togo, Cameroun), tandis que les populations fournissent vivres et impôts. En 1917, la Russie se retire après la révolution et les États-Unis entrent en guerre aux côtés de l’Entente, faisant pencher la balance jusqu’à l’armistice du 11 novembre 1918.'
        ],
        table: {
          headers: ['Type de conséquences', 'Faits marquants'],
          rows: [
            ['Humaines et sociales', 'Environ 10 millions de morts, millions de blessés/mutilés, traumatisme durable'],
            ['Économiques', 'Europe ruinée et endettée ; essor économique des États-Unis et du Japon'],
            ['Territoriales', 'Disparition de 4 empires (allemand, austro-hongrois, russe, ottoman)'],
            ['Diplomatiques', 'Traité de Versailles (1919) jugé « Diktat » en Allemagne ; création de la SDN']
          ]
        }
      },
      {
        title: '3. Les conséquences et l’éveil des colonies',
        body: [
          'Le traité de Versailles (28 juin 1919) rend l’Allemagne responsable de la guerre, lui retire ses colonies (partagées sous mandats de la SDN), l’Alsace-Lorraine et lui impose de lourdes réparations. La Société des Nations (SDN) est créée pour préserver la paix, mais reste fragile sans les États-Unis.',
          'Dans les colonies, le prestige de l’homme blanc est entamé : les anciens combattants africains prennent conscience de leurs droits et réclament davantage de considération.'
        ],
        callout: {
          type: 'warning',
          title: 'Attention aux dates',
          text: 'Ne confondez pas le 11 novembre 1918 (armistice mettant fin aux combats) et le 28 juin 1919 (signature du traité de paix de Versailles).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-hist-14-1',
        title: 'Exercice 1 : Causes profondes vs cause immédiate',
        prompt: 'Distinguez deux causes profondes et la cause immédiate de la Première Guerre mondiale.',
        solution: 'Causes profondes : rivalités coloniales/économiques, course aux armements et système des alliances. Cause immédiate : l’attentat de Sarajevo du 28 juin 1914.'
      },
      {
        id: 'ex-3e-hist-14-2',
        title: 'Exercice 2 : Tournant de 1917',
        prompt: 'Quels sont les deux événements majeurs de l’année 1917 qui modifient le cours de la guerre ?',
        solution: 'L’entrée en guerre des États-Unis aux côtés de l’Entente (avril 1917) et le retrait progressif de la Russie après les révolutions de 1917.'
      },
      {
        id: 'ex-3e-hist-14-3',
        title: 'Exercice 3 : Le traité de Versailles',
        prompt: 'Pourquoi les Allemands ont-ils qualifié le traité de Versailles de « Diktat » ?',
        solution: 'Parce qu’il leur a été imposé sans négociation et comportait des clauses territoriales, militaires et financières (réparations) jugées humiliantes.'
      }
    ],
    quiz: [
      {
        question: 'Quel événement déclenche l’engrenage des déclarations de guerre en 1914 ?',
        options: ['L’invasion de la Pologne', 'L’attentat de Sarajevo', 'La crise de Fachoda', 'Le krach de Wall Street'],
        correctIndex: 1,
        explanation: 'L’assassinat de l’archiduc François-Ferdinand à Sarajevo le 28 juin 1914 déclenche la crise de juillet.'
      },
      {
        question: 'À quelle date l’armistice met-il fin aux combats de la Première Guerre mondiale ?',
        options: ['28 juin 1919', '11 novembre 1918', '8 mai 1945', '4 août 1914'],
        correctIndex: 1,
        explanation: 'L’armistice est signé à Rethondes le 11 novembre 1918.'
      },
      {
        question: 'Quelle organisation internationale est créée en 1919 pour garantir la paix ?',
        options: ['L’ONU', 'La Société des Nations (SDN)', 'L’OTAN', 'L’OUA'],
        correctIndex: 1,
        explanation: 'La SDN est instituée par les traités de paix de 1919 avec son siège à Genève.'
      },
      {
        question: 'Quel pays sort grand vainqueur économique de la guerre de 1914-1918 ?',
        options: ['L’Autriche-Hongrie', 'Les États-Unis', 'L’Empire ottoman', 'La Russie'],
        correctIndex: 1,
        explanation: 'Épargnés sur leur sol et créanciers des Alliés, les États-Unis deviennent le premier créancier mondial.'
      }
    ],
    lexicon: [
      { term: 'Guerre totale', definition: 'Conflit mobilisant toutes les ressources humaines, économiques, coloniales et morales des États.' },
      { term: 'Armistice', definition: 'Convention militaire arrêtant les combats avant le traité de paix.' },
      { term: 'SDN', definition: 'Société des Nations, créée en 1919 pour régler pacifiquement les différends.' },
      { term: 'Diktat', definition: 'Terme allemand désignant un traité imposé par la force (Versailles, 1919).' }
    ]
  },
  {
    id: '3eme-hist-15-revolution-russe',
    classId: '3eme',
    subjectId: 'histoire',
    title: 'La révolution russe et la consolidation du régime (1915-1928)',
    subtitle: 'De la crise de la Première Guerre mondiale aux révolutions de 1917, guerre civile, NEP et naissance de l’URSS.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer comment les défaites de 1915-1916 provoquent les deux révolutions de 1917 (février et octobre)',
      'Comprendre les mesures immédiates des bolcheviks (paix de Brest-Litovsk, terres aux paysans)',
      'Retracer la consolidation du pouvoir : guerre civile, NEP (1921), création de l’URSS (1922) et arrivée de Staline'
    ],
    memo: [
      'Février 1917 : chute du tsar Nicolas II, gouvernement provisoire. Octobre 1917 : Lénine et les bolcheviks prennent le pouvoir.',
      '1918-1921 : guerre civile (Armée rouge vs Armées blanches) et « communisme de guerre ».',
      '1921 : NEP (Nouvelle Politique Économique) pour relancer le pays ; 1922 : création de l’URSS.'
    ],
    sections: [
      {
        title: '1. La crise de l’Empire russe et les deux révolutions de 1917',
        body: [
          'Dès 1915-1916, l’armée russe subit de lourdes défaites face à l’Allemagne ; les villes souffrent de pénuries de pain et de charbon, tandis que l’autocratie du tsar Nicolas II est discréditée.',
          'En février 1917 (mars selon notre calendrier), grèves et manifestations à Petrograd entraînent l’abdication du tsar et la formation d’un Gouvernement provisoire, concurrencé par les soviets (conseils d’ouvriers et de soldats). Revenu d’exil, Lénine promet « la paix, le pain et la terre » et dirige avec Trotski l’insurrection bolchevique d’octobre 1917.'
        ]
      },
      {
        title: '2. Guerre civile et communisme de guerre (1918-1921)',
        body: [
          'Les bolcheviks signent la paix séparée de Brest-Litovsk avec l’Allemagne (mars 1918), distribuent les terres aux paysans et nationalisent les usines. Mais ils doivent affronter une terrible guerre civile (1918-1921) contre les Armées blanches soutenues par les puissances étrangères.',
          'L’Armée rouge organisée par Trotski l’emporte grâce au « communisme de guerre » (réquisitions agricoles, contrôle total de l’économie) et à l’appareil répressif (Tchéka), laissant toutefois le pays exsangue et frappé par la famine.'
        ],
        table: {
          headers: ['Période', 'Phase politique / économique', 'Mesure principale'],
          rows: [
            ['Fév. / Oct. 1917', 'Double révolution', 'Chute du tsar puis prise du pouvoir par Lénine'],
            ['1918-1921', 'Guerre civile & communisme de guerre', 'Nationalisations, réquisitions, victoire de l’Armée rouge'],
            ['1921-1928', 'NEP (Nouvelle Politique Économique)', 'Retour partiel du commerce privé et petit capitalisme'],
            ['1922 / 1924-28', 'URSS et succession de Lénine', 'Création de l’URSS (1922) ; Staline élimine Trotski (1928)']
          ]
        }
      },
      {
        title: '3. La NEP, l’URSS et la victoire de Staline (1921-1928)',
        body: [
          'Pour sauver l’économie, Lénine lance en 1921 la NEP (Nouvelle Politique Économique) : fin des réquisitions, autorisation du petit commerce et de l’artisanat privé, tout en gardant les banques et la grande industrie aux mains de l’État. En décembre 1922 est fondée l’URSS (Union des Républiques socialistes soviétiques).',
          'Après la mort de Lénine (1924), Joseph Staline écarte ses rivaux (dont Trotski) et impose en 1928 la fin de la NEP au profit de la planification quinquennale et de la collectivisation.'
        ],
        callout: {
          type: 'info',
          title: 'Repère important',
          text: 'Ne confondez pas février 1917 (révolution démocratique renversant le tsar) et octobre 1917 (révolution bolchevique instaurant le régime communiste).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-hist-15-1',
        title: 'Exercice 1 : Février vs Octobre 1917',
        prompt: 'Distinguez la révolution de février 1917 de celle d’octobre 1917.',
        solution: 'Février 1917 renverse le tsar Nicolas II et installe un Gouvernement provisoire ; Octobre 1917 voit les bolcheviks de Lénine renverser ce gouvernement pour instaurer le pouvoir des soviets.'
      },
      {
        id: 'ex-3e-hist-15-2',
        title: 'Exercice 2 : Pourquoi la NEP en 1921 ?',
        prompt: 'Pourquoi Lénine décide-t-il de lancer la NEP en 1921 ?',
        solution: 'Pour mettre fin à l’effondrement économique, aux famines et aux révoltes paysannes causées par le communisme de guerre, en rétablissant une part d’initiative privée.'
      },
      {
        id: 'ex-3e-hist-15-3',
        title: 'Exercice 3 : 1924-1928',
        prompt: 'Qui succède à Lénine après une lutte de pouvoir et quel changement économique impose-t-il en 1928 ?',
        solution: 'Joseph Staline élimine Trotski et ses adversaires, met fin à la NEP en 1928 et lance les plans quinquennaux.'
      }
    ],
    quiz: [
      {
        question: 'Quel slogan résume le programme de Lénine en 1917 ?',
        options: ['La paix, le pain et la terre', 'L’Amérique aux Américains', 'Liberté, égalité, fraternité', 'Travail, famille, patrie'],
        correctIndex: 0,
        explanation: 'Ce slogan répond aux attentes immédiates des soldats, ouvriers et paysans russes.'
      },
      {
        question: 'Quel traité signe la Russie bolchevique pour sortir de la Première Guerre mondiale ?',
        options: ['Le traité de Versailles', 'Le traité de Brest-Litovsk (1918)', 'Le traité de Berlin', 'Le traité de Portsmouth'],
        correctIndex: 1,
        explanation: 'La paix de Brest-Litovsk (mars 1918) retire la Russie du conflit mondial.'
      },
      {
        question: 'Que signifie le sigle NEP (1921) ?',
        options: ['Nouvelle École Populaire', 'Nouvelle Politique Économique', 'Nationalisation des Entreprises Privées', 'Nouvel État Prolétarien'],
        correctIndex: 1,
        explanation: 'La NEP réintroduit temporairement le marché et l’artisanat pour relancer la production.'
      },
      {
        question: 'En quelle année l’URSS est-elle officiellement créée ?',
        options: ['1917', '1922', '1928', '1939'],
        correctIndex: 1,
        explanation: 'L’Union des Républiques socialistes soviétiques est fondée en décembre 1922.'
      }
    ],
    lexicon: [
      { term: 'Soviet', definition: 'Conseil élu d’ouvriers, de paysans ou de soldats en Russie.' },
      { term: 'Bolchevik', definition: 'Partisan de l’aile révolutionnaire du parti ouvrier russe dirigée par Lénine.' },
      { term: 'NEP', definition: 'Nouvelle Politique Économique (1921-1928) combinant État fort et liberté partielle du commerce.' },
      { term: 'URSS', definition: 'État fédéral socialiste fondé en 1922 autour de la Russie.' }
    ]
  },
  {
    id: '3eme-hist-16-crise-annees-30',
    classId: '3eme',
    subjectId: 'histoire',
    title: 'La crise des années 30',
    subtitle: 'Du krach de Wall Street (octobre 1929) à la Grande Dépression mondiale, au New Deal et à la montée des fascismes.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer les origines du krach boursier de Wall Street (24 octobre 1929) et son extension mondiale',
      'Décrire les manifestations économiques et sociales de la Grande Dépression (chômage, baisse des prix coloniaux)',
      'Comparer les réponses à la crise : le New Deal américain (Roosevelt) et le repli autoritaire/fasciste en Europe'
    ],
    memo: [
      'Jeudi noir : 24 octobre 1929 à la Bourse de New York (spéculation excessive et surproduction).',
      'Extension mondiale : rapatriement des capitaux américains, faillites bancaires, protectionnisme, chômage massif.',
      'Réponses : New Deal de F. D. Roosevelt (1933) aux États-Unis ; montée d’Hitler (1933) en Allemagne et réarmement.'
    ],
    sections: [
      {
        title: '1. Du krach boursier de 1929 à la Grande Dépression',
        body: [
          'Pendant les « années folles », l’économie américaine connaît une croissance rapide accompagnée d’une spéculation boursière à crédit déconnectée de l’économie réelle (surproduction agricole et industrielle). Le jeudi 24 octobre 1929 (« jeudi noir »), les cours s’effondrent à Wall Street.',
          'La crise boursière devient crise bancaire (faillites en chaîne), puis crise économique et sociale (fermeture d’usines, plus de 12 millions de chômeurs aux États-Unis). En rapatriant leurs capitaux placés en Europe (notamment en Allemagne) et en adoptant des tarifs douaniers protectionnistes, les États-Unis propagent la récession au monde entier, y compris aux colonies africaines dont les cours de l’arachide et du cacao s’effondrent.'
        ],
        table: {
          headers: ['Pôle touché', 'Manifestations de la crise', 'Réponse adoptée'],
          rows: [
            ['États-Unis', 'Krach, faillites bancaires, 25 % de chômage', 'New Deal de F. D. Roosevelt (grands travaux, État-providence)'],
            ['Europe (Allemagne)', '6 millions de chômeurs, crise politique', 'Arrivée d’Hitler au pouvoir (1933), économie de guerre'],
            ['Colonies (AOF)', 'Chute des prix agricoles (arachide), baisse des budgets', 'Maintien de la pression fiscale sur les paysans']
          ]
        }
      },
      {
        title: '2. La réponse démocratique : le New Deal de Roosevelt',
        body: [
          'Élu en 1932, le président Franklin D. Roosevelt rompt avec le libéralisme pur et lance le New Deal (« Nouvelle Donne ») : contrôle des banques, grands travaux publics (barrages de la Tennessee Valley Authority) pour créer des emplois, soutien aux prix agricoles et création d’une sécurité sociale (Social Security Act, 1935).'
        ]
      },
      {
        title: '3. La crise politique et la montée des totalitarismes',
        body: [
          'En Europe centrale, la misère discrédite les démocraties. En Allemagne, Adolf Hitler et le parti nazi exploitent le chômage et le ressentiment contre le traité de Versailles pour accéder au pouvoir en janvier 1933. L’Italie fasciste de Mussolini et le Japon militariste cherchent eux aussi une sortie de crise par l’autarcie, le réarmement et les conquêtes extérieures.'
        ],
        callout: {
          type: 'info',
          title: 'Impact en Afrique',
          text: 'Pendant les années 1930, l’effondrement des cours mondiaux de l’arachide et du cacao réduit les revenus des paysans africains tandis que l’impôt colonial reste élevé, aggravant le mécontentement.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-hist-16-1',
        title: 'Exercice 1 : L’enchaînement de la crise',
        prompt: 'Expliquez en trois étapes comment une crise boursière à New York a provoqué du chômage en Europe.',
        solution: '1) Le krach ruine les banques américaines. 2) Celles-ci rapatrient leurs capitaux prêtés à l’Europe (notamment l’Allemagne). 3) Les usines européennes manquent de crédit, réduisent leur production et licencient massivement.'
      },
      {
        id: 'ex-3e-hist-16-2',
        title: 'Exercice 2 : Le New Deal',
        prompt: 'Citez deux mesures phares du New Deal de Roosevelt.',
        solution: 'Lancement de grands travaux publics financés par l’État (TVA) pour résorber le chômage, et adoption du Social Security Act (retraites et assurance chômage).'
      },
      {
        id: 'ex-3e-hist-16-3',
        title: 'Exercice 3 : Conséquences politiques en Europe',
        prompt: 'Quel lien existe-t-il entre la crise économique des années 30 et l’arrivée d’Hitler au pouvoir ?',
        solution: 'Le chômage massif (6 millions de chômeurs) et la peur du déclassement poussent une grande partie des électeurs allemands vers le parti nazi qui promet emploi et revanche nationale.'
      }
    ],
    quiz: [
      {
        question: 'Quelle date marque le déclenchement du krach boursier de Wall Street ?',
        options: ['11 novembre 1918', '24 octobre 1929', '30 janvier 1933', '1er septembre 1939'],
        correctIndex: 1,
        explanation: 'Le jeudi 24 octobre 1929 (« jeudi noir ») voit l’effondrement de la Bourse de New York.'
      },
      {
        question: 'Comment s’appelle le programme de relance économique lancé par F. D. Roosevelt en 1933 ?',
        options: ['La NEP', 'Le Plan Marshall', 'Le New Deal', 'Le Pacte d’acier'],
        correctIndex: 2,
        explanation: 'Le New Deal (« Nouvelle Donne ») instaure une intervention active de l’État fédéral.'
      },
      {
        question: 'Quelle politique commerciale aggrave la contraction des échanges mondiaux après 1929 ?',
        options: ['Le libre-échange intégral', 'Le protectionnisme (hausse des droits de douane)', 'La suppression des monnaies', 'L’abolition des frontières'],
        correctIndex: 1,
        explanation: 'Chaque pays relève ses barrières douanières (tarif Hawley-Smoot), paralysant le commerce mondial.'
      },
      {
        question: 'En quelle année Adolf Hitler devient-il chancelier en Allemagne ?',
        options: ['1922', '1929', '1933', '1939'],
        correctIndex: 2,
        explanation: 'Hitler est nommé chancelier le 30 janvier 1933 en pleine crise économique.'
      }
    ],
    lexicon: [
      { term: 'Krach boursier', definition: 'Effondrement brutal et massif des cours des actions en bourse.' },
      { term: 'Protectionnisme', definition: 'Politique visant à protéger la production nationale par des taxes sur les importations.' },
      { term: 'New Deal', definition: 'Politique interventionniste de F. D. Roosevelt pour sortir les États-Unis de la crise.' },
      { term: 'Totalitarisme', definition: 'Régime politique à parti unique contrôlant toute la société et les esprits (nazisme, stalinisme).' }
    ]
  },
  {
    id: '3eme-hist-17-deuxieme-guerre-mondiale',
    classId: '3eme',
    subjectId: 'histoire',
    title: 'La deuxième guerre mondiale : causes et conséquences',
    subtitle: 'Agressions de l’Axe, mondialisation du conflit (1939-1945), rôle de l’Afrique, génocide et création de l’ONU.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier les causes du conflit (agressions de l’Axe, faiblesse de la SDN, pacte germano-soviétique)',
      'Distinguer les grandes phases de la guerre (victoires de l’Axe 1939-1942 ; tournants et victoire alliée 1942-1945)',
      'Mesurer le bilan humain, moral (Shoah, bombe atomique) et géopolitique (ONU, bipolarisation, essor des indépendances)'
    ],
    memo: [
      '1er septembre 1939 : invasion de la Pologne par l’Allemagne -> début de la guerre en Europe.',
      'Tournants (1942-1943) : Midway (Pacifique), El-Alamein (Afrique du Nord), Stalingrad (URSS).',
      'Capitulations : Allemagne (8 mai 1945) et Japon après Hiroshima/Nagasaki (2 sept. 1945). Création de l’ONU (juin 1945).'
    ],
    sections: [
      {
        title: '1. Les causes et l’éclatement du conflit',
        body: [
          'La guerre résulte de la politique agressive des puissances de l’Axe (Allemagne nazie, Italie fasciste, Japon impérial) face aux démocraties passives et à une SDN impuissante : invasion japonaise de la Mandchourie (1931) et de la Chine (1937), conquête de l’Éthiopie par Mussolini (1935-1936), remilitarisation et annexions d’Hitler (Autriche, Sudètes, Tchécoslovaquie).',
          'Après la signature du pacte germano-soviétique (août 1939), l’Allemagne envahit la Pologne le 1er septembre 1939 : la France et le Royaume-Uni déclarent la guerre le 3 septembre.'
        ]
      },
      {
        title: '2. Un conflit planétaire : de l’apogée de l’Axe à la victoire alliée',
        body: [
          'De 1939 à 1942, l’Axe remporte des succès foudroyants (chute de la France en juin 1940, invasion de l’URSS en juin 1941, attaque japonaise de Pearl Harbor en décembre 1941 qui fait entrer les États-Unis en guerre).',
          'Les années 1942-1943 marquent le tournant grâce aux victoires alliées de Midway, d’El-Alamein (en Égypte) et de Stalingrad. L’Afrique joue un rôle stratégique majeur (base de la France Libre à Brazzaville, débarquement en Afrique du Nord, engagement des tirailleurs africains sur les fronts d’Afrique, d’Italie et de France). Après les débarquements en Normandie et en Provence (1944), l’Allemagne capitule le 8 mai 1945 et le Japon le 2 septembre 1945 après les bombardements atomiques d’Hiroshima et Nagasaki.'
        ],
        table: {
          headers: ['Type de bilan', 'Faits essentiels (1945)'],
          rows: [
            ['Humain et moral', '50 à 60 millions de morts (majorité de civils) ; génocide juif (Shoah : 6 M) ; bombe atomique'],
            ['Politique mondiale', 'Création de l’ONU (Charte de San Francisco, juin 1945) ; procès de Nuremberg'],
            ['Géopolitique', 'Effacement de l’Europe ; émergence des deux supergrands (États-Unis et URSS)'],
            ['Colonial', 'Affaiblissement des métropoles européennes et éveil des nationalismes africains et asiatiques']
          ]
        }
      },
      {
        title: '3. Conséquences et naissance d’un monde nouveau',
        body: [
          'Plus meurtrière de l’histoire (50 à 60 millions de morts), la guerre révèle l’horreur des camps d’extermination nazis (crimes contre l’humanité jugés à Nuremberg) et ouvre l’ère nucléaire. En juin 1945, la Charte de San Francisco fonde l’ONU pour maintenir la paix et garantir le droit des peuples à disposer d’eux-mêmes, accélérant le processus de décolonisation.'
        ],
        callout: {
          type: 'warning',
          title: 'Mémoire coloniale : Thiaroye (1944)',
          text: 'Au Sénégal, le massacre de Thiaroye (1er décembre 1944), où des tirailleurs démobilisés réclamant leurs soldes furent abattus, révèle les contradictions de l’ordre colonial à la veille de 1945.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-hist-17-1',
        title: 'Exercice 1 : Les tournants de 1942-1943',
        prompt: 'Citez les trois grandes batailles qui marquent le retournement du conflit en faveur des Alliés.',
        solution: 'Midway (Pacifique, juin 1942), El-Alamein (Afrique du Nord, octobre-novembre 1942) et Stalingrad (URSS, hiver 1942-1943).'
      },
      {
        id: 'ex-3e-hist-17-2',
        title: 'Exercice 2 : Rôle de l’Afrique',
        prompt: 'Montrez par deux exemples comment l’Afrique a contribué à la victoire alliée.',
        solution: '1) Mobilisation de centaines de milliers de soldats (tirailleurs) combattant en Afrique, en Italie et en France. 2) Base territoriale, financière et logistique de la France Libre (AEF/Brazzaville, Afrique du Nord).'
      },
      {
        id: 'ex-3e-hist-17-3',
        title: 'Exercice 3 : Conséquences sur la décolonisation',
        prompt: 'Pourquoi la Seconde Guerre mondiale a-t-elle accéléré la décolonisation ?',
        solution: 'Les métropoles européennes sortent ruinées et affaiblies, les deux nouveaux géants (É.-U. et URSS) sont hostiles aux empires coloniaux, et la Charte de l’ONU proclame le droit des peuples à disposer d’eux-mêmes.'
      }
    ],
    quiz: [
      {
        question: 'Quel événement fait entrer les États-Unis dans la Seconde Guerre mondiale en décembre 1941 ?',
        options: ['La bataille de Stalingrad', 'L’attaque japonaise de Pearl Harbor', 'Le débarquement de Normandie', 'Le pacte germano-soviétique'],
        correctIndex: 1,
        explanation: 'L’attaque de Pearl Harbor (7 décembre 1941) entraîne l’entrée en guerre des États-Unis.'
      },
      {
        question: 'À quelle date l’Allemagne nazie capitule-t-elle sans condition ?',
        options: ['11 novembre 1918', '6 juin 1944', '8 mai 1945', '2 septembre 1945'],
        correctIndex: 2,
        explanation: 'La capitulation allemande est signée les 7 et 8 mai 1945.'
      },
      {
        question: 'Quel concept juridique est formulé au procès de Nuremberg (1945-1946) ?',
        options: ['Le crime contre l’humanité', 'La doctrine Monroe', 'Le pacte colonial', 'L’occupation effective'],
        correctIndex: 0,
        explanation: 'Nuremberg juge les dirigeants nazis pour crimes de guerre et crimes contre l’humanité (Shoah).'
      },
      {
        question: 'Où la Charte fondatrice de l’ONU est-elle signée en juin 1945 ?',
        options: ['Genève', 'San Francisco', 'Berlin', 'Bandoeng'],
        correctIndex: 1,
        explanation: 'La Charte des Nations unies est signée à San Francisco le 26 juin 1945.'
      }
    ],
    lexicon: [
      { term: 'Axe', definition: 'Alliance militaire regroupant l’Allemagne, l’Italie et le Japon.' },
      { term: 'Shoah', definition: 'Génocide des Juifs d’Europe perpétré par l’Allemagne nazie (environ 6 millions de victimes).' },
      { term: 'ONU', definition: 'Organisation des Nations unies fondée en 1945 pour maintenir la paix internationale.' },
      { term: 'Crime contre l’humanité', definition: 'Violation massive et systématique des droits humains fondamentaux.' }
    ]
  },
  {
    id: '3eme-hist-18-relations-est-ouest',
    classId: '3eme',
    subjectId: 'histoire',
    title: 'Les relations Est-Ouest de 1945 aux années 90',
    subtitle: 'Guerre froide, crises de Berlin et de Cuba, détente, reprise des tensions et chute du bloc soviétique (1989-1991).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre la formation des deux blocs antagonistes (États-Unis / OTAN vs URSS / Pacte de Varsovie)',
      'Retracer les grandes crises de la guerre froide (Berlin, Corée, Cuba) et la phase de détente',
      'Expliquer l’effondrement du bloc de l’Est (Gorbatchev, chute du mur de Berlin en 1989, fin de l’URSS en 1991)'
    ],
    memo: [
      '1947 : rupture (doctrine Truman / plan Marshall vs doctrine Jdanov). Deux alliances : OTAN (1949) et Pacte de Varsovie (1955).',
      'Crises majeures : blocus de Berlin (1948-49), guerre de Corée (1950-53), mur de Berlin (1961), crise de Cuba (1962).',
      '1985 : Gorbatchev (perestroïka, glasnost) -> 9 nov. 1989 : chute du mur de Berlin -> déc. 1991 : dissolution de l’URSS.'
    ],
    sections: [
      {
        title: '1. La formation des deux blocs et les grandes crises (1947-1962)',
        body: [
          'Dès 1947, l’alliance de guerre entre Américains et Soviétiques se brise. Les États-Unis lancent la doctrine Truman (endiguement du communisme) et le plan Marshall pour reconstruire l’Europe occidentale, puis créent l’OTAN (1949). L’URSS de Staline riposte par la doctrine Jdanov, contrôle l’Europe de l’Est (« rideau de fer ») et fonde le Pacte de Varsovie (1955).',
          'Sans s’affronter directement par crainte de la bombe atomique (« équilibre de la terreur »), les deux blocs s’opposent lors de crises aiguës : blocus de Berlin (1948-1949) suivi de la division de l’Allemagne (RFA / RDA), guerre de Corée (1950-1953), construction du mur de Berlin (1961) et crise des missiles de Cuba (octobre 1962), qui amène le monde au bord de la guerre nucléaire.'
        ],
        table: {
          headers: ['Phase', 'Dates', 'Événements clés'],
          rows: [
            ['Guerre froide aiguë', '1947-1962', 'Plan Marshall, OTAN/Varsovie, Berlin, Corée, Cuba (1962)'],
            ['Coexistence / Détente', '1963-1975', 'Téléphone rouge, accords SALT, conférence d’Helsinki (1975)'],
            ['« Guerre fraîche »', '1979-1985', 'Invasion soviétique de l’Afghanistan, crise des euromissiles'],
            ['Fin de la guerre froide', '1985-1991', 'Gorbatchev, chute du mur de Berlin (1989), fin de l’URSS (1991)']
          ]
        }
      },
      {
        title: '2. De la Détente au regain de tension (1963-1985)',
        body: [
          'Après la peur de 1962, Kennedy et Khrouchtchev ouvrent une phase de dialogue : installation du « téléphone rouge », traités de limitation des armements nucléaires (SALT I) et acte final d’Helsinki (1975).',
          'Mais les tensions reprennent à la fin des années 1970 (guerre fraîche) avec l’intervention soviétique en Afghanistan (1979) et le durcissement américain sous Ronald Reagan.'
        ]
      },
      {
        title: '3. L’effondrement du bloc soviétique (1985-1991)',
        body: [
          'Arrivé au pouvoir en 1985, Mikhaïl Gorbatchev tente de sauver une URSS essoufflée par des réformes : la perestroïka (restructuration économique) et la glasnost (transparence politique), tout en signant des accords de désarmement avec Washington.',
          'Mais les démocraties populaires d’Europe de l’Est s’émancipent pacifiquement : le 9 novembre 1989, le mur de Berlin tombe. En décembre 1991, l’URSS éclate en 15 républiques indépendantes, mettant fin à la guerre froide.'
        ],
        callout: {
          type: 'info',
          title: 'Lien avec l’Afrique',
          text: 'La guerre froide a souvent transformé des conflits africains (Angola, Corne de l’Afrique, Congo) en terrains d’affrontement indirect entre Washington, Moscou et leurs alliés.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-hist-18-1',
        title: 'Exercice 1 : Définir la guerre froide',
        prompt: 'Pourquoi parle-t-on de « guerre froide » entre 1947 et 1991 ?',
        solution: 'Parce que les États-Unis et l’URSS s’opposent idéologiquement, politiquement et par conflits interposés dans le monde entier, sans jamais déclencher de guerre militaire directe entre eux (dissuasion nucléaire).'
      },
      {
        id: 'ex-3e-hist-18-2',
        title: 'Exercice 2 : Les deux alliances',
        prompt: 'Associez chaque alliance à son bloc : OTAN, Pacte de Varsovie, Plan Marshall.',
        solution: 'OTAN et Plan Marshall -> bloc occidental (États-Unis). Pacte de Varsovie -> bloc oriental (URSS).'
      },
      {
        id: 'ex-3e-hist-18-3',
        title: 'Exercice 3 : 1989-1991',
        prompt: 'Donnez la signification des deux grandes dates : 9 novembre 1989 et décembre 1991.',
        solution: '9 novembre 1989 : chute du mur de Berlin (symbole de la fin du rideau de fer). Décembre 1991 : dissolution officielle de l’URSS.'
      }
    ],
    quiz: [
      {
        question: 'Quel programme américain finance la reconstruction de l’Europe de l’Ouest à partir de 1947 ?',
        options: ['Le New Deal', 'Le Plan Marshall', 'La Perestroïka', 'Le Pacte de Varsovie'],
        correctIndex: 1,
        explanation: 'Le Plan Marshall apporte une aide financière massive pour relever l’Europe occidentale et contenir le communisme.'
      },
      {
        question: 'Quelle crise de 1962 porte le monde au bord de la guerre nucléaire ?',
        options: ['Le blocus de Berlin', 'La crise des missiles de Cuba', 'La guerre du Vietnam', 'L’invasion de l’Afghanistan'],
        correctIndex: 1,
        explanation: 'L’installation de missiles soviétiques à Cuba en octobre 1962 provoque un bras de fer extrême entre Kennedy et Khrouchtchev.'
      },
      {
        question: 'Que signifie le mot russe « glasnost » lancé par Gorbatchev ?',
        options: ['Armement nucléaire', 'Transparence et liberté d’expression', 'Blocus économique', 'Parti unique'],
        correctIndex: 1,
        explanation: 'La glasnost ouvre le débat public et la critique politique en URSS.'
      },
      {
        question: 'En quelle année tombe le mur de Berlin ?',
        options: ['1961', '1975', '1989', '1991'],
        correctIndex: 2,
        explanation: 'Le mur de Berlin est ouvert puis abattu le 9 novembre 1989.'
      }
    ],
    lexicon: [
      { term: 'Guerre froide', definition: 'Période de tension bipolaire (1947-1991) sans affrontement militaire direct entre É.-U. et URSS.' },
      { term: 'Rideau de fer', definition: 'Expression de Churchill désignant la frontière idéologique et militaire coupant l’Europe en deux.' },
      { term: 'Dissuasion nucléaire', definition: 'Équilibre empêchant une guerre directe par la menace de destruction mutuelle.' },
      { term: 'Perestroïka', definition: 'Réforme économique lancée par Gorbatchev à partir de 1985.' }
    ]
  },
  {
    id: '3eme-hist-19-tirailleurs-senegalais',
    classId: '3eme',
    subjectId: 'histoire',
    title: 'Dossier sur les tirailleurs sénégalais dans les deux guerres (activité de consolidation)',
    subtitle: 'Recrutement, champs de bataille, « dette du sang » et drame de Thiaroye (1944) : dossier thématique.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer l’origine du corps des « tirailleurs sénégalais » et son recrutement massif en 1914-1918 et 1939-1945',
      'Retracer leur engagement sur les fronts d’Europe, d’Afrique et d’Orient',
      'Analyser les conséquences politiques et mémorielles (Blaise Diagne, Thiaroye 1944, prise de conscience anticoloniale)'
    ],
    memo: [
      'Corps créé en 1857 par Faidherbe à Saint-Louis ; regroupe ensuite des soldats de toute l’AOF et l’AEF.',
      '1914-1918 : ~200 000 soldats africains (Verdun, Chemin des Dames, Dardanelles). Rôle de Blaise Diagne (1918).',
      '1939-1945 : batailles de 1940, Bir Hakeim, Italie, Provence ; 1er décembre 1944 : massacre de Thiaroye.'
    ],
    sections: [
      {
        title: '1. Origine et recrutement dans les deux guerres mondiales',
        body: [
          'Créé en 1857 par Faidherbe à Saint-Louis, le corps des « tirailleurs sénégalais » finit par désigner l’ensemble des soldats africains de l’armée coloniale française (originaires du Sénégal, du Soudan français, de Guinée, de Côte d’Ivoire, du Burkina...).',
          'Pendant la Première Guerre mondiale, la France mobilise près de 200 000 tirailleurs (« la Force noire »). En 1918, le député sénégalais Blaise Diagne est nommé commissaire général au recrutement en échange de promesses de droits et d’avantages sociaux. En 1939-1945, des dizaines de milliers d’Africains sont de nouveau mobilisés.'
        ],
        table: {
          headers: ['Conflit', 'Principaux théâtres d’opérations', 'Faits marquants'],
          rows: [
            ['1914-1918', 'Yser, Somme, Verdun, Chemin des Dames, Dardanelles', 'Lourdes pertes ; loi Diagne (1916) pour les 4 Communes'],
            ['1939-1945', 'France (1940), Afrique (Koufra, Bir Hakeim), Italie, Provence', 'Exécutions racistes en 1940 ; « blanchiment » de 1944 ; Thiaroye']
          ]
        }
      },
      {
        title: '2. Des champs de bataille au drame de Thiaroye (1944)',
        body: [
          'En mai-juin 1940, les unités africaines défendent courageusement le territoire français et subissent parfois des massacres perpétrés par l’armée allemande (Chasselay). Plus tard, ils participent à la libération de la France (débarquement de Provence, août 1944) avant d’être remplacés par des recrues métropolitaines (« blanchiment » des troupes).',
          'Rapatriés au camp de Thiaroye (près de Dakar) sans avoir perçu l’intégralité de leurs soldes et primes de démobilisation, des ex-prisonniers de guerre protestent : le 1er décembre 1944, l’armée coloniale ouvre le feu, faisant officiellement plusieurs dizaines de morts (bilan réel probablement bien supérieur).'
        ]
      },
      {
        title: '3. La « dette du sang » et l’éveil politique',
        body: [
          'Ces sacrifices brisent le mythe de la supériorité européenne : les anciens combattants deviennent des acteurs écoutés dans les villages et les villes, réclamant l’égalité des droits, la fin de l’indigénat et, bientôt, l’autonomie puis l’indépendance. Construire un dossier sur ce thème permet de rendre hommage à ces hommes à partir de témoignages et de documents d’archives.'
        ],
        callout: {
          type: 'info',
          title: 'Axes d’un dossier modèle',
          text: '1) Pourquoi et comment ont-ils été recrutés ? 2) Où ont-ils combattu et dans quelles conditions ? 3) Quel traitement ont-ils reçu au retour (pensions, Thiaroye) et quel impact sur le nationalisme ?'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-hist-19-1',
        title: 'Exercice 1 : L’origine du nom',
        prompt: 'Pourquoi appelait-on « tirailleurs sénégalais » des soldats venus aussi du Mali, de Guinée ou de Côte d’Ivoire ?',
        solution: 'Parce que les premiers bataillons furent créés au Sénégal en 1857 par Faidherbe ; l’administration coloniale garda ensuite cette appellation générique pour tous les fantassins d’AOF et d’AEF.'
      },
      {
        id: 'ex-3e-hist-19-2',
        title: 'Exercice 2 : Le drame de Thiaroye',
        prompt: 'Que réclamaient les tirailleurs au camp de Thiaroye le 1er décembre 1944 ?',
        solution: 'Le versement intégral de leurs soldes, arriérés de captivité et primes de démobilisation avant leur retour dans leurs foyers.'
      },
      {
        id: 'ex-3e-hist-19-3',
        title: 'Exercice 3 : Conséquence politique',
        prompt: 'Comment la participation aux deux guerres a-t-elle nourri la revendication d’indépendance ?',
        solution: 'Ayant combattu pour la liberté de la France au nom des valeurs démocratiques, les anciens combattants et les élites africaines ont exigé la fin du régime colonial et l’égalité des droits.'
      }
    ],
    quiz: [
      {
        question: 'En quelle année Faidherbe crée-t-il le corps des tirailleurs sénégalais ?',
        options: ['1857', '1885', '1914', '1944'],
        correctIndex: 0,
        explanation: 'Le décret impérial de création date de juillet 1857 à Saint-Louis.'
      },
      {
        question: 'Quel député sénégalais dirige le recrutement africain en 1918 tout en obtenant des droits pour les 4 Communes ?',
        options: ['Lamine Guèye', 'Blaise Diagne', 'Léopold Sédar Senghor', 'Mamadou Dia'],
        correctIndex: 1,
        explanation: 'Blaise Diagne, premier député africain à l’Assemblée nationale française (1914), joue ce rôle majeur.'
      },
      {
        question: 'À quelle date a lieu la répression du camp de Thiaroye près de Dakar ?',
        options: ['11 novembre 1918', '18 juin 1940', '1er décembre 1944', '4 avril 1960'],
        correctIndex: 2,
        explanation: 'Le massacre de Thiaroye se produit le 1er décembre 1944.'
      },
      {
        question: 'Que désigne l’expression « Force noire » ?',
        options: ['Un parti politique', 'La doctrine militaire française prônant l’emploi massif de troupes africaines', 'Un syndicat cheminot', 'Une conférence internationale'],
        correctIndex: 1,
        explanation: 'Le général Mangin théorisa en 1910 l’usage des troupes africaines sous le nom de « Force noire ».'
      }
    ],
    lexicon: [
      { term: 'Tirailleurs sénégalais', definition: 'Corps d’infanterie coloniale regroupant des soldats de toute l’Afrique francophone.' },
      { term: 'Dette du sang', definition: 'Reconnaissance morale invoquée par les colonisés après leurs sacrifices militaires.' },
      { term: 'Thiaroye', definition: 'Camp militaire près de Dakar où des tirailleurs démobilisés furent abattus le 1er décembre 1944.' },
      { term: 'Blanchiment', definition: 'Remplacement en 1944 des soldats africains de l’armée française par des recrues européennes.' }
    ]
  },
  {
    id: '3eme-hist-20-decolonisation-causes-formes',
    classId: '3eme',
    subjectId: 'histoire',
    title: 'Causes et formes de la décolonisation',
    subtitle: 'Facteurs internes et externes de l’émancipation des peuples colonisés et voies d’accès à l’indépendance.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Classer les causes internes (nationalismes, élites, anciens combattants) et externes (1945, ONU, É.-U./URSS) de la décolonisation',
      'Distinguer les deux grandes formes de décolonisation : négociée/pacifique et armée/violente',
      'Illustrer chaque forme par des exemples précis en Asie et en Afrique'
    ],
    memo: [
      'Causes internes : exploitation coloniale, élites instruites, partis politiques, syndicats, anciens combattants.',
      'Causes externes : affaiblissement de l’Europe en 1945, anticolonialisme des É.-U. et de l’URSS, Charte de l’ONU.',
      'Formes : négociée (Inde 1947, Ghana 1957, Sénégal 1960) vs armée (Indochine 1946-54, Algérie 1954-62, colonies portugaises).'
    ],
    sections: [
      {
        title: '1. Les causes profondes de la décolonisation',
        body: [
          'La décolonisation (1945-1975) résulte de la rencontre entre des facteurs internes et externes. À l’intérieur des colonies, les abus du système (impôts, travail forcé, racisme) nourrissent des mouvements nationalistes portés par des élites formées à l’école occidentale (Gandhi, Nehru, Ho Chi Minh, Nkrumah, Senghor), des syndicats actifs et les anciens combattants.',
          'À l’extérieur, la Seconde Guerre mondiale a ruiné la France et le Royaume-Uni. Les deux supergrands (États-Unis et URSS) critiquent les empires coloniaux, tandis que la Charte de l’ONU (1945) affirme le droit des peuples à disposer d’eux-mêmes.'
        ],
        table: {
          headers: ['Forme de décolonisation', 'Caractéristiques', 'Exemples marquants'],
          rows: [
            ['Pacifique / Négociée', 'Pression politique, grèves, référendums, accords', 'Inde (1947), Ghana (1957), Afrique noire francophone (1960)'],
            ['Armée / Violente', 'Guerre de libération contre le refus de la métropole', 'Indochine (1946-1954), Algérie (1954-1962), Angola/Mozambique (1975)']
          ]
        }
      },
      {
        title: '2. La voie pacifique ou négociée',
        body: [
          'En Asie, le Royaume-Uni accepte l’indépendance de l’Inde et du Pakistan (1947) après la lutte non-violente de Gandhi et du Parti du Congrès. En Afrique, le Ghana de Kwame Nkrumah devient en 1957 le premier pays d’Afrique noire colonisée à obtenir son indépendance, ouvrant la voie aux indépendances africaines de 1960.'
        ]
      },
      {
        title: '3. La voie armée : guerres de libération nationale',
        body: [
          'Lorsque la métropole refuse de céder (présence de nombreux colons européens comme en Algérie, ou prestige impérial), les peuples recourent aux armes : guerre d’Indochine (défaite française de Diên Biên Phu en 1954), guerre d’Algérie menée par le FLN jusqu’aux accords d’Évian (1962), luttes des colonies portugaises (Guinée-Bissau d’Amílcar Cabral, Angola, Mozambique) jusqu’en 1974-1975.'
        ],
        callout: {
          type: 'info',
          title: 'Nuance importante',
          text: 'Même dans les décolonisations dites « pacifiques », la conquête de l’indépendance n’a pas été un cadeau : elle a été arrachée par des grèves (cheminots de l’AOF en 1947-1948), des mobilisations populaires et une intense lutte politique.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-hist-20-1',
        title: 'Exercice 1 : Causes internes et externes',
        prompt: 'Classez ces facteurs en « cause interne » ou « cause externe » : 1) Rôle de l’ONU — 2) Action des partis et syndicats africains — 3) Affaiblissement de la France en 1945.',
        solution: '1) Externe. 2) Interne. 3) Externe.'
      },
      {
        id: 'ex-3e-hist-20-2',
        title: 'Exercice 2 : Négociée ou armée ?',
        prompt: 'Classez ces indépendances selon leur forme : Algérie (1962), Ghana (1957), Indochine (1954), Sénégal (1960).',
        solution: 'Négociée : Ghana (1957), Sénégal (1960). Armée : Indochine (1954), Algérie (1962).'
      },
      {
        id: 'ex-3e-hist-20-3',
        title: 'Exercice 3 : Le cas de l’Algérie',
        prompt: 'Pourquoi la France a-t-elle résisté militairement en Algérie jusqu’en 1962 ?',
        solution: 'Parce que l’Algérie était considérée comme trois départements français et comptait près d’un million de colons européens (« pieds-noirs »).'
      }
    ],
    quiz: [
      {
        question: 'Quel pays d’Afrique subsaharienne obtient le premier son indépendance en 1957 ?',
        options: ['Le Sénégal', 'Le Ghana (Gold Coast)', 'Le Kenya', 'Le Cameroun'],
        correctIndex: 1,
        explanation: 'Mené par Kwame Nkrumah, le Ghana devient indépendant le 6 mars 1957.'
      },
      {
        question: 'Quelle bataille marque la fin de la guerre d’Indochine pour la France en 1954 ?',
        options: ['Verdun', 'Diên Biên Phu', 'El-Alamein', 'Adoua'],
        correctIndex: 1,
        explanation: 'La défaite de Diên Biên Phu (mai 1954) conduit aux accords de Genève.'
      },
      {
        question: 'Quel leader dirige la lutte non-violente pour l’indépendance de l’Inde ?',
        options: ['Ho Chi Minh', 'Mahatma Gandhi', 'Amílcar Cabral', 'Jomo Kenyatta'],
        correctIndex: 1,
        explanation: 'Gandhi mobilise les masses indiennes par la non-violence et la désobéissance civile.'
      },
      {
        question: 'Quels accords mettent fin à la guerre d’Algérie en mars 1962 ?',
        options: ['Les accords de Berlin', 'Les accords d’Évian', 'Les accords de San Francisco', 'Les accords de Matignon'],
        correctIndex: 1,
        explanation: 'Les accords d’Évian (18 mars 1962) reconnaissent l’indépendance de l’Algérie.'
      }
    ],
    lexicon: [
      { term: 'Décolonisation', definition: 'Processus par lequel un territoire colonisé accède à la souveraineté et à l’indépendance.' },
      { term: 'Nationalisme', definition: 'Mouvement revendiquant l’autonomie puis l’indépendance d’une nation.' },
      { term: 'Autodétermination', definition: 'Principe reconnaissant à chaque peuple le droit de choisir librement son destin politique.' },
      { term: 'FLN', definition: 'Front de Libération Nationale qui dirigea la guerre d’indépendance algérienne.' }
    ]
  },
  {
    id: '3eme-hist-21-senegal-1944-1962',
    classId: '3eme',
    subjectId: 'histoire',
    title: 'Le Sénégal : vie politique de 1944 à 1962',
    subtitle: 'De la conférence de Brazzaville et de la loi-cadre à la Fédération du Mali, à l’indépendance (1960) et à la crise de 1962.',
    duration: '3 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Retracer les grandes réformes de l’Union française (Brazzaville 1944, Constitution 1946, loi Lamine Guèye) et l’essor des partis (SFIO, BDS/UPS)',
      'Expliquer les étapes décisives vers la souveraineté : Loi-cadre Defferre (1956), Communauté (1958), Fédération du Mali (1959-1960), 4 avril / 20 août 1960',
      'Comprendre les enjeux de la crise politique de décembre 1962 entre Léopold Sédar Senghor et Mamadou Dia'
    ],
    memo: [
      '1944 (Brazzaville) -> 1946 (abolition du travail forcé/indigénat, loi Lamine Guèye) -> 1948 (Senghor crée le BDS).',
      '1956 : Loi-cadre (autonomie interne, Mamadou Dia vice-président) -> 1958 : Référendum « Oui » -> 1959 : Fédération du Mali.',
      '4 avril 1960 (signature des accords) / 20 juin 1960 (proclamation fédérale) / 20 août 1960 (éclatement et indépendance du Sénégal) -> déc. 1962 : crise Senghor/Dia.'
    ],
    sections: [
      {
        title: '1. De Brazzaville (1944) à la Loi-cadre (1956)',
        body: [
          'En 1944, la conférence de Brazzaville promet des réformes sans envisager l’indépendance. En 1946, l’Union française est créée : la loi Houphouët-Boigny abolit le travail forcé, la loi Lamine Guèye accorde la citoyenneté à tous les habitants des territoires d’outre-mer, et l’indigénat est supprimé.',
          'La vie politique sénégalaise s’anime autour de la SFIO de Lamine Guèye, puis du Bloc Démocratique Sénégalais (BDS) fondé en 1948 par Léopold Sédar Senghor et Mamadou Dia, qui s’appuie sur le monde rural et remporte les élections dès 1951. Parallèlement, les syndicats mènent la grande grève des cheminots du Dakar-Niger (1947-1948).'
        ],
        table: {
          headers: ['Date', 'Étape politique majeure', 'Portée pour le Sénégal'],
          rows: [
            ['1946', 'Constitution IVe République & loi Lamine Guèye', 'Fin de l’indigénat et du travail forcé, citoyenneté'],
            ['1948', 'Création du BDS (Senghor, Mamadou Dia)', 'Renouvellement politique tourné vers les campagnes'],
            ['1956', 'Loi-cadre Defferre', 'Suffrage universel, conseil de gouvernement autonome'],
            ['1958', 'Référendum sur la Communauté (« Oui » majoritaire)', 'République du Sénégal autonome (25 nov. 1958)'],
            ['1959-1960', 'Fédération du Mali puis 4 avril / 20 août 1960', 'Indépendance du Sénégal (4 avril fêté, 20 août effectif)']
          ]
        }
      },
      {
        title: '2. De la Communauté à l’indépendance (1958-1960)',
        body: [
          'La Loi-cadre de 1956 accorde le suffrage universel et une large autonomie interne (Mamadou Dia dirige le Conseil de gouvernement, transférant la capitale de Saint-Louis à Dakar). En septembre 1958, lors du référendum proposé par de Gaulle, l’UPS (Union Progressiste Sénégalaise) appelle à voter « Oui » à la Communauté, tandis que le PAI (Majhemout Diop) et une partie des jeunes militent pour le « Non » et l’indépendance immédiate.',
          'Souhaitant préserver l’unité ouest-africaine, le Sénégal et le Soudan français forment la Fédération du Mali (1959). Les accords de transfert des compétences sont signés à Paris le 4 avril 1960 et la Fédération accède à l’indépendance le 20 juin 1960. Mais des désaccords politiques et économiques provoquent son éclatement le 20 août 1960 : le Sénégal proclame son indépendance nationale.'
        ]
      },
      {
        title: '3. La construction de l’État et la crise de décembre 1962',
        body: [
          'En septembre 1960, Léopold Sédar Senghor est élu président de la République et Mamadou Dia devient président du Conseil (chef du gouvernement). Ce régime parlementaire bicéphale fonctionne d’abord bien, mais des divergences s’aggravent sur le rythme des réformes économiques (coopératives, planification) et le pouvoir politique.',
          'En décembre 1962, face à une motion de censure parlementaire contre son gouvernement, Mamadou Dia fait occuper l’Assemblée nationale par des gendarmes ; Senghor l’accuse de tentative de coup d’État, le fait arrêter et condamner en 1963. Une nouvelle Constitution (mars 1963) instaure alors un régime présidentiel fort.'
        ],
        callout: {
          type: 'info',
          title: 'Pourquoi fête-t-on le 4 avril ?',
          text: 'Le 4 avril 1960 est la date de signature des accords franco-maliens d’indépendance ; elle a été retenue comme fête nationale du Sénégal.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-hist-21-1',
        title: 'Exercice 1 : Trois dates de 1960',
        prompt: 'Expliquez la différence entre le 4 avril 1960, le 20 juin 1960 et le 20 août 1960 dans l’histoire du Sénégal.',
        solution: '4 avril 1960 : signature des accords d’indépendance entre la France et la Fédération du Mali. 20 juin 1960 : proclamation officielle de l’indépendance de la Fédération du Mali. 20 août 1960 : éclatement de la Fédération et proclamation de l’indépendance du Sénégal seul.'
      },
      {
        id: 'ex-3e-hist-21-2',
        title: 'Exercice 2 : Le BDS en 1948',
        prompt: 'Qu’apporte la création du BDS par Senghor et Mamadou Dia en 1948 face à la SFIO de Lamine Guèye ?',
        solution: 'Le BDS élargit la base politique des villes (Quatre Communes) vers les campagnes et les masses rurales de l’intérieur du pays.'
      },
      {
        id: 'ex-3e-hist-21-3',
        title: 'Exercice 3 : Conséquence constitutionnelle de 1962',
        prompt: 'Quelle est la conséquence institutionnelle majeure de la crise de décembre 1962 ?',
        solution: 'La suppression du poste de président du Conseil et l’adoption de la Constitution de 1963 instaurant un régime présidentiel concentrant l’exécutif entre les mains du président de la République.'
      }
    ],
    quiz: [
      {
        question: 'Quelle réforme de 1946 accorde la citoyenneté aux habitants des territoires d’outre-mer ?',
        options: ['La loi Defferre', 'La loi Lamine Guèye', 'La charte de Bandoeng', 'Le plan Marshall'],
        correctIndex: 1,
        explanation: 'La loi Lamine Guèye (mai 1946) généralise la citoyenneté, complétée par la fin de l’indigénat et du travail forcé.'
      },
      {
        question: 'Quels deux territoires formaient la Fédération du Mali en 1959-1960 ?',
        options: ['Sénégal et Guinée', 'Sénégal et Soudan français (actuel Mali)', 'Sénégal et Côte d’Ivoire', 'Sénégal et Mauritanie'],
        correctIndex: 1,
        explanation: 'Après le retrait de la Haute-Volta et du Dahomey, seuls le Sénégal et le Soudan français restent dans la Fédération.'
      },
      {
        question: 'Quel parti appelle à voter « Non » au référendum de 1958 pour l’indépendance immédiate ?',
        options: ['L’UPS', 'Le PAI (Parti Africain de l’Indépendance)', 'Le BDS', 'La SFIO'],
        correctIndex: 1,
        explanation: 'Le PAI dirigé par Majhemout Diop milite pour le « Non » en septembre 1958.'
      },
      {
        question: 'Qui sont les deux principaux protagonistes de la crise politique sénégalaise de décembre 1962 ?',
        options: ['Blaise Diagne et Lamine Guèye', 'Léopold Sédar Senghor et Mamadou Dia', 'Abdou Diouf et Abdoulaye Wade', 'Modibo Keïta et Houphouët-Boigny'],
        correctIndex: 1,
        explanation: 'La crise oppose le président Senghor au président du Conseil Mamadou Dia.'
      }
    ],
    lexicon: [
      { term: 'Loi-cadre (1956)', definition: 'Réforme Defferre instaurant le suffrage universel et des gouvernements locaux autonomes.' },
      { term: 'BDS / UPS', definition: 'Partis politiques fondés par Senghor et Dia (Bloc Démocratique Sénégalais puis Union Progressiste Sénégalaise).' },
      { term: 'Fédération du Mali', definition: 'Union politique entre le Sénégal et le Soudan français (1959 - août 1960).' },
      { term: 'Régime bicéphale', definition: 'Système politique à deux têtes (président de la République et chef de gouvernement).' }
    ]
  },
  {
    id: '3eme-hist-22-bandoeng-tiers-monde',
    classId: '3eme',
    subjectId: 'histoire',
    title: 'Bandoeng et l’émergence du Tiers-monde',
    subtitle: 'La conférence afro-asiatique de 1955, le non-alignement (Belgrade 1961) et les défis du développement.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Situer la conférence de Bandoeng (avril 1955) et identifier ses figures motrices (Nehru, Nasser, Sukarno, Zhou Enlai)',
      'Énoncer les grands principes adoptés à Bandoeng et leur prolongement dans le Mouvement des non-alignés (1961)',
      'Analyser l’émergence politique du Tiers-monde et ses défis économiques et d’unité'
    ],
    memo: [
      '18-24 avril 1955 : conférence de Bandoeng (Indonésie), 29 pays d’Asie et d’Afrique.',
      'Principes : anticolonialisme, souveraineté des États, égalité raciale, coexistence pacifique, refus des blocs.',
      '1961 (Belgrade) : naissance officielle du Mouvement des non-alignés (Tito, Nasser, Nehru, Nkrumah).'
    ],
    sections: [
      {
        title: '1. La conférence de Bandoeng (avril 1955) : un acte fondateur',
        body: [
          'Du 18 au 24 avril 1955, 29 pays indépendants d’Asie et d’Afrique (plus des observateurs de mouvements de libération comme le FLN algérien) se réunissent à Bandoeng, en Indonésie, à l’initiative de Sukarno (Indonésie), Nehru (Inde), Nasser (Égypte) et avec la participation remarquée de Zhou Enlai (Chine).',
          'Pour la première fois, les peuples anciennement colonisés se réunissent sans aucune puissance occidentale pour affirmer leur voix propre sur la scène mondiale. L’expression « Tiers-monde », forgée par le démographe Alfred Sauvy (1952), désigne alors cet ensemble qui réclame dignité et place dans l’histoire.'
        ],
        table: {
          headers: ['Étape', 'Lieu & Date', 'Acteurs & Décisions'],
          rows: [
            ['Conférence afro-asiatique', 'Bandoeng (Indonésie), avril 1955', '29 États : condamnation du colonialisme et du racisme ; 10 principes de paix'],
            ['Naissance du non-alignement', 'Belgrade (Yougoslavie), sept. 1961', 'Nehru, Nasser, Tito, Nkrumah : refus d’adhérer aux blocs OTAN/Varsovie'],
            ['Revendications économiques', 'CNUCED / Groupe des 77 (années 1960-70)', 'Demande d’un Nouvel Ordre Économique International (NOEI)']
          ]
        }
      },
      {
        title: '2. Du message de Bandoeng au Mouvement des non-alignés',
        body: [
          'Le communiqué final de Bandoeng proclame dix principes : respect de la souveraineté et de l’intégrité territoriale, égalité des races et des nations, non-ingérence, condamnation du colonialisme « dans toutes ses manifestations » et règlement pacifique des différends.',
          'Ce courant aboutit en 1961 à la conférence de Belgrade qui fonde le Mouvement des non-alignés (MNA) : les nouveaux États refusent d’entrer dans les alliances militaires de la guerre froide afin de préserver leur indépendance et de soutenir les peuples encore colonisés (notamment en Afrique australe et en Algérie).'
        ]
      },
      {
        title: '3. Solidarité politique et difficultés du Tiers-monde',
        body: [
          'Devenus majoritaires à l’Assemblée générale de l’ONU dans les années 1960, les pays du Tiers-monde obtiennent l’adoption de résolutions anticoloniales majeures et la création de l’OUA en 1963. Toutefois, leur unité reste fragile face aux conflits frontaliers, à la dépendance économique (détérioration des termes de l’échange) et aux pressions des deux supergrands.'
        ],
        callout: {
          type: 'info',
          title: 'Mot-clé : Non-alignement',
          text: 'Le non-alignement ne signifie pas indifférence ou neutralité passive : c’est une politique active d’indépendance vis-à-vis des deux blocs de la guerre froide et de soutien à la décolonisation.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-3e-hist-22-1',
        title: 'Exercice 1 : Bandoeng en 1955',
        prompt: 'Pourquoi la conférence de Bandoeng (1955) est-elle considérée comme l’acte de naissance politique du Tiers-monde ?',
        solution: 'Parce que 29 États d’Asie et d’Afrique s’y réunissent pour la première fois sans les puissances occidentales afin de condamner le colonialisme et d’affirmer une voie diplomatique autonome.'
      },
      {
        id: 'ex-3e-hist-22-2',
        title: 'Exercice 2 : Bandoeng et Belgrade',
        prompt: 'Quel mouvement international naît à Belgrade en 1961 dans le prolongement de Bandoeng ?',
        solution: 'Le Mouvement des non-alignés (MNA), porté notamment par Nehru, Nasser, Tito et Nkrumah.'
      },
      {
        id: 'ex-3e-hist-22-3',
        title: 'Exercice 3 : Limites du Tiers-monde',
        prompt: 'Citez deux difficultés qui ont freiné l’unité du Tiers-monde après les indépendances.',
        solution: '1) Des divergences politiques et conflits régionaux (certains États se rapprochant des É.-U. ou de l’URSS). 2) La dépendance économique et financière envers les pays industrialisés.'
      }
    ],
    quiz: [
      {
        question: 'En quelle année et dans quel pays se tient la conférence de Bandoeng ?',
        options: ['1945 aux États-Unis', '1955 en Indonésie', '1961 en Yougoslavie', '1963 en Éthiopie'],
        correctIndex: 1,
        explanation: 'La conférence de Bandoeng réunit 29 pays afro-asiatiques en Indonésie en avril 1955.'
      },
      {
        question: 'Qui a inventé l’expression « Tiers-monde » en 1952 (par analogie avec le Tiers État) ?',
        options: ['Alfred Sauvy', 'Jawaharlal Nehru', 'Kwame Nkrumah', 'Gamal Abdel Nasser'],
        correctIndex: 0,
        explanation: 'L’économiste et démographe français Alfred Sauvy forge l’expression en 1952.'
      },
      {
        question: 'Quel est le principe central du non-alignement fondé à Belgrade en 1961 ?',
        options: ['Rejoindre l’OTAN', 'Refuser d’intégrer les blocs militaires de la guerre froide', 'Créer une monnaie unique mondiale', 'Interdire l’ONU'],
        correctIndex: 1,
        explanation: 'Les non-alignés refusent la tutelle militaire et politique des deux blocs.'
      },
      {
        question: 'Lequel de ces dirigeants était présent à Bandoeng en 1955 ?',
        options: ['Gamal Abdel Nasser', 'Otto von Bismarck', 'Mikhaïl Gorbatchev', 'Theodore Roosevelt'],
        correctIndex: 0,
        explanation: 'Nasser (Égypte), Nehru (Inde), Sukarno (Indonésie) et Zhou Enlai (Chine) comptent parmi les figures phares de Bandoeng.'
      }
    ],
    lexicon: [
      { term: 'Tiers-monde', definition: 'Ensemble des pays d’Afrique, d’Asie et d’Amérique latine en quête d’émancipation politique et économique.' },
      { term: 'Non-alignement', definition: 'Refus de s’inféoder au bloc américain ou au bloc soviétique durant la guerre froide.' },
      { term: 'Coexistence pacifique', definition: 'Principe de relations pacifiques entre États aux régimes politiques différents.' },
      { term: 'Termes de l’échange', definition: 'Rapport entre les prix des produits exportés (matières premières) et des produits importés (biens manufacturés).' }
    ]
  }
];
