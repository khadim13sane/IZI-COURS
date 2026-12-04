function buildHistoryLesson({
  id,
  part,
  chapter,
  title,
  description,
  duration,
  tags,
  objectives,
  prerequisites,
  diagram,
  sections,
  quiz,
  exercises,
  memo,
  lexicon
}) {
  return {
    id,
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'histoire',
    series: 'Tronc commun',
    categoryId: 'cours',
    part,
    chapter,
    title,
    description,
    duration,
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/histoire',
    tags,
    objectives,
    prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)),
    quiz,
    exercises,
    memo,
    lexicon
  };
}

export const LESSONS_5EME_HISTOIRE_PART1 = [
  buildHistoryLesson({
    id: '5eme-hist-01-monde-fin-vie-siecle',
    part: 'Partie 1 : La civilisation musulmane',
    chapter: 'Chapitre 1 : Introduction',
    title: 'Introduction : le monde à la fin du VIe siècle',
    description: 'Tableau géopolitique de la Méditerranée, du Proche-Orient (Empire byzantin, Empire perse sassanide), de l’Europe morcelée et de l’Afrique à la veille de l’islam.',
    duration: '1 h',
    tags: ['VIe siècle', 'Byzance', 'Sassanides', 'Moyen Âge'],
    objectives: [
      'Situer les grandes puissances autour de la Méditerranée et du Proche-Orient vers la fin du VIe siècle.',
      'Expliquer l’affaiblissement mutuel des empires byzantin et perse.',
      'Situer l’Afrique et la péninsule Arabique dans les échanges de l’époque.'
    ],
    prerequisites: ['Savoir lire une carte historique et une frise chronologique (6ème).'],
    diagram: 'historyTimeline',
    sections: [
      {
        id: 'sec-1',
        title: '1. Deux grands empires rivaux en Orient',
        paragraphs: [
          'À la fin du VIe siècle (vers 580-600), deux empires dominent le Proche-Orient et la Méditerranée orientale : l’Empire byzantin (Empire romain d’Orient, chrétien, capitale Constantinople) et l’Empire perse sassanide (en Iran et Mésopotamie).',
          'Leurs guerres incessantes épuisent leurs armées, ruinent les campagnes et mécontentent les populations soumises à de lourds impôts.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. L’Europe morcelée et le monde africain',
        paragraphs: [
          'En Europe occidentale, après la chute de Rome en 476, plusieurs royaumes germaniques (Francs, Wisigoths, Lombards) se partagent le territoire dans un climat d’insécurité.',
          'En Afrique, l’Afrique du Nord est sous autorité byzantine, le royaume chrétien d’Aksoum rayonne en Éthiopie, tandis qu’au Sahel l’empire naissant du Ghana contrôle les échanges d’or.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. L’Arabie, carrefour caravanier',
        paragraphs: [
          'Située entre les deux empires rivaux, la péninsule Arabique est traversée par d’importantes routes commerciales reliant l’océan Indien à la Méditerranée (encens, épices, tissus).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est la capitale de l’Empire byzantin ?', options: ['Rome', 'Constantinople', 'La Mecque', 'Koumbi Saleh'], correctIndex: 1, explanation: 'Constantinople (l’actuelle Istanbul) était la capitale de l’Empire byzantin.' },
      { id: 'q2', question: 'Quel empire rivalise avec Byzance au Proche-Orient à la fin du VIe siècle ?', options: ['L’Empire perse sassanide', 'L’Empire inca', 'L’Empire du Mali', 'Le royaume du Jolof'], correctIndex: 0, explanation: 'Les Perses sassanides et les Byzantins s’affrontaient depuis des décennies.' },
      { id: 'q3', question: 'En Afrique de l’Est, quel royaume chrétien est influent au VIe siècle ?', options: ['Aksoum', 'Gaabu', 'Bénin', 'Carthage'], correctIndex: 0, explanation: 'Le royaume d’Aksoum (Éthiopie actuelle) était une grande puissance commerçante.' },
      { id: 'q4', question: 'Quelle activité économique anime les villes d’Arabie occidentale ?', options: ['La pêche industrielle', 'Le commerce caravanier', 'La sidérurgie lourde', 'La culture du cacao'], correctIndex: 1, explanation: 'Les caravanes reliaient le Yémen à la Syrie et à la Méditerranée.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Situer les empires', statement: 'Citer les deux grands empires du Proche-Orient à la fin du VIe siècle et leurs capitales ou régions.', solution: 'L’Empire byzantin (capitale Constantinople, Méditerranée orientale) et l’Empire perse sassanide (Iran/Mésopotamie).' },
      { id: 'ex2', title: 'Exercice 2 : Conséquences des guerres', statement: 'Pourquoi les guerres byzantino-perses facilitent-elles des changements majeurs au VIIe siècle ?', solution: 'Elles épuisent militairement et financièrement les deux empires et mécontentent leurs populations.' },
      { id: 'ex3', title: 'Exercice 3 : Frise rapide', statement: 'Rappeler à quel siècle correspond l’an 580.', solution: 'Au VIe siècle après J.-C.' }
    ],
    memo: ['Fin VIe siècle : Byzance (Constantinople) vs Perses sassanides.', 'Europe morcelée en royaumes germaniques ; Arabie = carrefour caravanier.'],
    lexicon: [
      { term: 'Caravane', def: 'Convoi de marchands voyageant ensemble à travers le désert avec des chameaux.' },
      { term: 'Byzantin', def: 'Relatif à l’Empire romain d’Orient, dont la capitale est Constantinople.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-02-naissance-islam',
    part: 'Partie 1 : La civilisation musulmane',
    chapter: 'Chapitre 2 : Naissance de l’islam',
    title: 'Naissance de l’islam : Arabie préislamique, Mohamed, le Coran',
    description: 'L’Arabie préislamique, la vie du prophète Mohamed (PSL), l’Hégire (622), le Coran et les cinq piliers de l’islam.',
    duration: '2 h',
    tags: ['Islam', 'Hégire', 'Coran', 'Cinq piliers'],
    objectives: [
      'Décrire la société et les croyances de l’Arabie avant l’islam.',
      'Rappeler les grandes étapes de la vie de Mohamed (PSL), dont l’Hégire en 622.',
      'Présenter le Coran et les cinq piliers de l’islam.'
    ],
    prerequisites: ['Connaître la notion de religion monothéiste (6ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. L’Arabie préislamique',
        paragraphs: [
          'Avant l’islam, la péninsule Arabique est peuplée de tribus nomades (Bédouins) et de commerçants sédentaires dans des villes comme La Mecque et Yathrib (Médine). La majorité des Arabes sont polythéistes (vénérant des idoles autour de la Kaaba), aux côtés de communautés juives et chrétiennes.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Le Prophète Mohamed (PSL) et l’Hégire (622)',
        paragraphs: [
          'Né à La Mecque vers 570 dans la tribu de Qoraych, Mohamed (PSL) reçoit vers 610 les premières révélations du Coran, qui prêche la foi en un Dieu unique (Allah), la justice et l’entraide.',
          'Face à l’hostilité des notables mecquois, il émigre avec ses compagnons à Yathrib (Médine) en 622 : c’est l’Hégire, point de départ du calendrier musulman. En 630, il revient pacifiquement à La Mecque.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Le Coran et les cinq piliers de l’islam',
        paragraphs: [
          'Le Coran est le livre sacré des musulmans, complété par la Sunna (paroles et actes du Prophète). Tout musulman observe cinq devoirs fondamentaux, les cinq piliers : la profession de foi (Chahada), les cinq prières quotidiennes (Salat), l’aumône légale (Zakat), le jeûne du mois de Ramadan (Sawm) et le pèlerinage à La Mecque (Hadj) si l’on en a les moyens.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Que marque l’année 622 (l’Hégire) ?', options: ['La naissance de Mohamed', 'L’émigration de Mohamed de La Mecque vers Médine', 'La prise de Constantinople', 'La découverte de l’Amérique'], correctIndex: 1, explanation: 'L’Hégire en 622 marque le départ vers Médine et le début de l’ère musulmane.' },
      { id: 'q2', question: 'Quel est le livre sacré de l’islam ?', options: ['La Bible', 'La Torah', 'Le Coran', 'L’Iliade'], correctIndex: 2, explanation: 'Le Coran rassemble les révélations transmises au prophète Mohamed (PSL).' },
      { id: 'q3', question: 'Lequel de ces actes fait partie des cinq piliers de l’islam ?', options: ['La Zakat (aumône légale)', 'Le baptême', 'La féodalité', 'L’oracle'], correctIndex: 0, explanation: 'Les 5 piliers sont Chahada, Salat, Zakat, jeûne du Ramadan et Hadj.' },
      { id: 'q4', question: 'Avant l’islam, la majorité des habitants de La Mecque étaient :', options: ['Monothéistes', 'Polythéistes', 'Bouddhistes', 'Athées'], correctIndex: 1, explanation: 'Ils adoraient de nombreuses divinités (idoles) à la Kaaba.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Date clé', statement: 'Que représente l’année 622 dans le calendrier musulman ?', solution: 'C’est l’Hégire (départ de La Mecque vers Médine), année 1 du calendrier musulman.' },
      { id: 'ex2', title: 'Exercice 2 : Les cinq piliers', statement: 'Citer les cinq piliers de l’islam.', solution: '1) Chahada (profession de foi) ; 2) Salat (5 prières quotidiennes) ; 3) Zakat (aumône légale) ; 4) Jeûne du Ramadan ; 5) Hadj (pèlerinage à La Mecque).' },
      { id: 'ex3', title: 'Exercice 3 : Coran et Sunna', statement: 'Quelle différence distingue le Coran de la Sunna ?', solution: 'Le Coran est le livre sacré contenant la parole révélée de Dieu ; la Sunna rassemble les enseignements et comportements exemplaires du Prophète.' }
    ],
    memo: ['622 : Hégire (La Mecque → Médine), début du calendrier musulman.', 'Coran + Sunna ; 5 piliers : Chahada, Salat, Zakat, Ramadan, Hadj.'],
    lexicon: [
      { term: 'Hégire', def: 'Émigration du prophète Mohamed (PSL) de La Mecque vers Médine en 622.' },
      { term: 'Zakat', def: 'Aumône légale destinée aux pauvres et aux nécessiteux.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-03-expansion-musulmane',
    part: 'Partie 1 : La civilisation musulmane',
    chapter: 'Chapitre 3 : L’expansion musulmane',
    title: 'L’expansion musulmane : étapes, organisation, structures sociopolitiques',
    description: 'Des califes bien guidés aux Omeyyades (Damas) et Abbassides (Bagdad) : conquêtes rapides, administration de l’Empire et diffusion de l’islam.',
    duration: '2 h',
    tags: ['Califes', 'Omeyyades', 'Abbassides', 'Expansion'],
    objectives: [
      'Retracer les grandes étapes de l’expansion musulmane aux VIIe et VIIIe siècles.',
      'Distinguer les trois périodes politiques : Califes bien guidés, Omeyyades (Damas), Abbassides (Bagdad).',
      'Expliquer l’organisation administrative et sociale de l’Empire musulman.'
    ],
    prerequisites: ['Connaître la date de l’Hégire (622).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les étapes rapides de la conquête (632 – 750)',
        paragraphs: [
          'Après la mort du Prophète en 632, les quatre premiers califes (« bien guidés » : Abou Bakr, Omar, Othman, Ali) unifient l’Arabie et conquièrent la Syrie, l’Égypte et l’Empire perse.',
          'Sous la dynastie des Omeyyades (capitale Damas, 661-750), l’Empire s’étend jusqu’en Afrique du Nord (Maghreb), en Espagne (Al-Andalus, 711) et aux frontières de l’Inde. En 732, l’avancée en Europe est arrêtée à Poitiers.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Des Omeyyades aux Abbassides (Bagdad)',
        paragraphs: [
          'En 750, la dynastie des Abbassides renverse les Omeyyades et fonde une nouvelle capitale prestigieuse : Bagdad. Le calife détient l’autorité politique et religieuse, assisté par un premier ministre (le vizir) et des gouverneurs de provinces (émirs ou walis).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Société et statut des populations',
        paragraphs: [
          'L’arabe devient la langue administrative et religieuse commune. Les populations juives et chrétiennes (« gens du Livre ») conservent leur culte en échange du paiement d’un impôt spécial (la djizya), ce qui favorise la stabilité de l’Empire.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est la capitale de la dynastie des Omeyyades ?', options: ['Bagdad', 'Damas', 'Médine', 'Le Caire'], correctIndex: 1, explanation: 'Les Omeyyades installèrent leur capitale à Damas (Syrie).' },
      { id: 'q2', question: 'Quelle ville devient la capitale des Abbassides à partir de 750 ?', options: ['La Mecque', 'Damas', 'Bagdad', 'Cordoue'], correctIndex: 2, explanation: 'Bagdad fut fondée et choisie comme capitale par les Abbassides.' },
      { id: 'q3', question: 'Comment appelle-t-on le chef politique et religieux de l’Empire musulman ?', options: ['Le pharaon', 'Le calife', 'Le seigneur', 'Le consul'], correctIndex: 1, explanation: 'Le calife (« successeur ») dirige la communauté musulmane et l’État.' },
      { id: 'q4', question: 'En quelle année les musulmans entrent-ils en Espagne (Al-Andalus) ?', options: ['622', '711', '1492', '1066'], correctIndex: 1, explanation: 'En 711, Tariq ibn Ziyad franchit le détroit de Gibraltar.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Chronologie politique', statement: 'Classer dans l’ordre chronologique : Abbassides (Bagdad), Califes bien guidés, Omeyyades (Damas).', solution: '1) Califes bien guidés (632-661) → 2) Omeyyades (661-750) → 3) Abbassides (à partir de 750).' },
      { id: 'ex2', title: 'Exercice 2 : Facteurs de l’expansion', statement: 'Citer deux raisons expliquant la rapidité des conquêtes musulmanes.', solution: '1) L’affaiblissement des empires byzantin et perse après leurs longues guerres. 2) La cohésion et la mobilité des troupes arabes ainsi que la tolérance relative envers les populations soumises.' },
      { id: 'ex3', title: 'Exercice 3 : Administration', statement: 'Quel est le rôle du vizir auprès du calife ?', solution: 'Le vizir est le principal ministre qui dirige l’administration et conseille le calife.' }
    ],
    memo: ['Califes bien guidés → Omeyyades (Damas) → Abbassides (Bagdad).', 'Extension de l’Espagne (711) jusqu’à l’Indus.'],
    lexicon: [
      { term: 'Calife', def: 'Successeur du Prophète, chef suprême de l’Empire musulman.' },
      { term: 'Vizir', def: 'Premier ministre qui dirige l’administration sous l’autorité du calife.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-04-civilisation-musulmane',
    part: 'Partie 1 : La civilisation musulmane',
    chapter: 'Chapitre 4 : Vie économique et culturelle',
    title: 'Vie politico-religieuse, économique et culturelle',
    description: 'Essor du commerce, des villes et de l’artisanat, rayonnement des sciences (algèbre, médecine, astronomie), philosophie et architecture (mosquées, arabesques).',
    duration: '2 h',
    tags: ['Civilisation musulmane', 'Sciences', 'Commerce', 'Architecture'],
    objectives: [
      'Montrer le dynamisme commercial et agricole du monde musulman médiéval.',
      'Identifier les grandes contributions scientifiques et culturelles (chiffres, algèbre, médecine, philosophie).',
      'Décrire les éléments caractéristiques de l’art et de la mosquée.'
    ],
    prerequisites: ['Connaître l’étendue géographique de l’Empire musulman.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Une économie prospère entre trois continents',
        paragraphs: [
          'L’unité linguistique (l’arabe) et monétaire (le dinar d’or et le dirham d’argent) favorise un immense commerce maritime et caravanier reliant la Chine, l’Inde, l’Afrique sahélienne et la Méditerranée.',
          'Les villes comme Bagdad, Le Caire, Kairouan et Cordoue deviennent de grands foyers d’artisanat (tissus, papier, céramique, travail du cuir) et d’agriculture irriguée.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. L’âge d’or scientifique et intellectuel',
        paragraphs: [
          'Les savants musulmans traduisent les œuvres grecques, persanes et indiennes (Maison de la Sagesse à Bagdad) et réalisent des progrès décisifs : Al-Khwarizmi fonde l’algèbre et diffuse les chiffres indo-arabes ; Ibn Sina (Avicenne) rédige de grands traités de médecine ; Al-Idrisi dessine des cartes géographiques célèbres.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Art et architecture : la mosquée',
        paragraphs: [
          'La mosquée est le lieu de prière et d’enseignement (salle de prière, mihrab indiquant la direction de La Mecque, minbar, cour avec fontaine aux ablutions et minaret). La décoration privilégie la calligraphie arabe, les motifs géométriques et les arabesques.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel savant est considéré comme l’un des fondateurs de l’algèbre ?', options: ['Al-Khwarizmi', 'Charlemagne', 'Christophe Colomb', 'Périclès'], correctIndex: 0, explanation: 'Al-Khwarizmi a donné son nom à « algorithme » et publié le premier traité d’algèbre.' },
      { id: 'q2', question: 'Dans une mosquée, comment appelle-t-on la tour d’où le muezzin appelle à la prière ?', options: ['Le mihrab', 'Le minaret', 'Le donjon', 'La nef'], correctIndex: 1, explanation: 'Le minaret est la tour de la mosquée.' },
      { id: 'q3', question: 'Quelle invention venue de Chine se diffuse largement grâce au monde musulman ?', options: ['Le papier', 'La machine à vapeur', 'L’électricité', 'L’imprimerie numérique'], correctIndex: 0, explanation: 'Les ateliers de papier de Samarcande et Bagdad ont permis la diffusion des livres.' },
      { id: 'q4', question: 'Quel savant musulman est célèbre pour son « Canon de la médecine » ?', options: ['Ibn Sina (Avicenne)', 'Hannibal', 'Mansa Moussa', 'Vasco de Gama'], correctIndex: 0, explanation: 'Ibn Sina (Avicenne) fut l’une des plus grandes figures de la médecine médiévale.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Héritage scientifique', statement: 'Citer trois domaines scientifiques où les savants du monde musulman ont excellé au Moyen Âge.', solution: 'Mathématiques (algèbre, chiffres), médecine (Ibn Sina), astronomie/géographie (astrolabe, cartes d’Al-Idrisi).' },
      { id: 'ex2', title: 'Exercice 2 : Parties d’une mosquée', statement: 'Définir : minaret, mihrab, calligraphie.', solution: 'Minaret : tour d’appel à la prière. Mihrab : niche orientée vers La Mecque. Calligraphie : art de la belle écriture.' },
      { id: 'ex3', title: 'Exercice 3 : Rôle du commerce', statement: 'Comment le commerce favorise-t-il les échanges culturels ?', solution: 'Les marchands transportent aussi des livres, des techniques (papier, irrigation) et des idées entre l’Asie, l’Afrique et l’Europe.' }
    ],
    memo: ['Prospérité : dinar/dirham, caravanes, villes (Bagdad, Cordoue, Le Caire).', 'Sciences : Al-Khwarizmi (algèbre), Ibn Sina (médecine), papier.'],
    lexicon: [
      { term: 'Mihrab', def: 'Niche aménagée dans le mur d’une mosquée pour indiquer la direction de La Mecque (qibla).' },
      { term: 'Calligraphie', def: 'Art de former les lettres de manière élégante et décorative.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-05-enquete-chefs-religieux',
    part: 'Partie 1 : La civilisation musulmane',
    chapter: 'Chapitre 5 : Activité complémentaire',
    title: 'Enquête sur les chefs religieux de la localité (activité complémentaire)',
    description: 'Méthodologie d’une enquête historique et sociale locale : préparer un questionnaire, recueillir la mémoire orale et rédiger un compte rendu respectueux sur un guide religieux.',
    duration: '2 h',
    tags: ['Enquête locale', 'Méthodologie', 'Patrimoine', 'Sénégal'],
    objectives: [
      'Préparer une grille d’entretien structurée sur l’histoire d’un foyer ou chef religieux local.',
      'Recueillir et recouper des témoignages oraux et des documents écrits.',
      'Rédiger un compte rendu clair mettant en valeur le rôle éducatif, social et pacifique des guides religieux.'
    ],
    prerequisites: ['Savoir poser des questions ouvertes et prendre des notes.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Préparer l’enquête sur le terrain',
        paragraphs: [
          'Au Sénégal, les guides religieux (imams, marabouts, prêtres, pasteurs) jouent un rôle majeur dans l’éducation morale, la cohésion sociale et la médiation. Une enquête historique permet de mieux connaître son quartier ou son village.',
          'Avant de partir, on définit le sujet précis (un personnage, une mosquée ou une église ancienne), on demande l’accord des personnes ressources et on rédige un questionnaire court (6 à 8 questions claires).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Conduire l’entretien et vérifier les informations',
        paragraphs: [
          'Pendant la rencontre, il faut écouter avec respect, noter les dates, les lieux d’origine, la lignée ou la formation, et les réalisations (école, daara, actions de solidarité).',
          'Comme tout travail d’historien, on recoupe les récits oraux avec des archives locales ou d’autres témoins pour vérifier les dates.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Présenter les résultats en classe',
        paragraphs: [
          'Le compte rendu final comporte : 1) une introduction présentant le lieu et la personne enquêtée ; 2) la biographie et le rôle communautaire ; 3) une conclusion sur ce que cette figure apporte à la paix et à la solidarité.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est la première étape d’une enquête historique locale ?', options: ['Rédiger la conclusion', 'Définir le thème et préparer un questionnaire', 'Publier sans relire', 'Inventer des dates'], correctIndex: 1, explanation: 'On prépare toujours l’objectif et les questions avant l’entretien.' },
      { id: 'q2', question: 'Pourquoi faut-il recouper un témoignage oral avec d’autres sources ?', options: ['Pour allonger le texte', 'Pour vérifier l’exactitude des faits et des dates', 'Pour contredire l’interlocuteur', 'Ce n’est pas nécessaire'], correctIndex: 1, explanation: 'L’historien vérifie et croise toujours ses sources.' },
      { id: 'q3', question: 'Quel rôle social assurent fréquemment les chefs religieux au Sénégal ?', options: ['Médiation, éducation et solidarité', 'Perception d’impôts d’État', 'Arbitrage sportif uniquement', 'Commerce maritime'], correctIndex: 0, explanation: 'Ils contribuent fortement à la cohésion sociale, à l’éducation et au dialogue.' },
      { id: 'q4', question: 'Quelle attitude adopter lors d’un entretien d’enquête ?', options: ['Couper la parole', 'Écouter attentivement et poliment', 'Ne prendre aucune note', 'Poser des questions hors sujet'], correctIndex: 1, explanation: 'Le respect et l’écoute attentive garantissent la qualité du recueil.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Rédiger 4 questions d’enquête', statement: 'Proposer 4 questions pertinentes pour interroger un notable sur l’histoire du lieu de culte de votre quartier.', solution: '1) En quelle année ce lieu a-t-il été fondé ? 2) Qui en ont été les premiers responsables ? 3) Quelles actions éducatives ou sociales y sont menées ? 4) Quels événements marquants s’y sont déroulés ?' },
      { id: 'ex2', title: 'Exercice 2 : Distinguer fait et opinion', statement: 'Dans une fiche d’enquête, pourquoi séparer les dates vérifiées des appréciations personnelles ?', solution: 'Pour garantir la rigueur historique et la clarté du compte rendu.' },
      { id: 'ex3', title: 'Exercice 3 : Plan d’exposé', statement: 'Donner les 3 parties du compte rendu à présenter en classe.', solution: '1) Présentation du sujet et des sources ; 2) Parcours et rôle religieux/social ; 3) Bilan et enseignements sur la cohésion locale.' }
    ],
    memo: ['Enquête : préparer → écouter et noter → recouper les sources → restituer.', 'Valoriser le rôle éducatif, pacifique et solidaire dans la communauté.'],
    lexicon: [
      { term: 'Source orale', def: 'Témoignage recueilli par la parole auprès d’un témoin ou d’un dépositaire de la mémoire.' },
      { term: 'Recouper', def: 'Comparer plusieurs sources différentes pour vérifier une information.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-06-empire-ghana',
    part: 'Partie 2 : Les civilisations de l’Afrique occidentale',
    chapter: 'Chapitre 6 : L’empire du Ghana',
    title: 'L’empire du Ghana',
    description: 'Origines du Wagadou (Soninkés), organisation politique autour du Kaya Maghan (Tounka) à Koumbi Saleh, richesse tirée de l’or et du commerce transsaharien, et déclin.',
    duration: '2 h',
    tags: ['Ghana', 'Wagadou', 'Koumbi Saleh', 'Soninkés', 'Or'],
    objectives: [
      'Situer l’empire du Ghana (Wagadou) dans l’espace sahélien et dans le temps (VIIIe – XIe siècle).',
      'Expliquer l’organisation du pouvoir autour du roi (Kaya Maghan) et de la capitale double Koumbi Saleh.',
      'Montrer le rôle de l’or et des taxes commerciales dans sa prospérité, puis les causes de son déclin.'
    ],
    prerequisites: ['Savoir localiser le Sahara et le Sahel en Afrique de l’Ouest.'],
    diagram: 'westAfricaEmpires',
    sections: [
      {
        id: 'sec-1',
        title: '1. Origine et situation du Wagadou',
        paragraphs: [
          'Fondé par le peuple soninké entre les fleuves Sénégal et Niger (Sud-Est de la Mauritanie et Ouest du Mali actuels), l’empire que ses habitants appelaient le Wagadou est connu des auteurs arabes (comme Al-Bakri) sous le nom d’empire du Ghana, titre de son souverain.',
          'Il atteint son apogée entre le IXe et le XIe siècle.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Organisation politique et capitale Koumbi Saleh',
        paragraphs: [
          'Le roi, appelé Tounka ou Kaya Maghan (« maître de l’or »), gouverne un État organisé avec des provinces tributaires et une armée puissante.',
          'Sa capitale, Koumbi Saleh, est composée de deux quartiers distincts : la ville royale animiste (avec le palais et le bois sacré) et la ville marchande musulmane (avec ses mosquées et ses négociants).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Prospérité économique et déclin',
        paragraphs: [
          'Le Ghana contrôle le commerce entre le sel du Sahara (Teghazza) et l’or des régions méridionales (Bambouk, Bouré). Le roi perçoit des taxes sur chaque chargement d’or, de sel ou de cuivre, et réserve les pépites d’or pur au trésor royal.',
          'Au XIe siècle, l’empire s’affaiblit sous les attaques des Almoravides (1076), l’épuisement écologique et l’émancipation des provinces vassales (comme le Sosso).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel peuple a fondé l’empire du Ghana (Wagadou) ?', options: ['Les Soninkés', 'Les Mossis', 'Les Yoroubas', 'Les Incas'], correctIndex: 0, explanation: 'Le Wagadou fut fondé par les Soninkés.' },
      { id: 'q2', question: 'Quelle était la capitale de l’empire du Ghana ?', options: ['Gao', 'Niani', 'Koumbi Saleh', 'Tombouctou'], correctIndex: 2, explanation: 'Koumbi Saleh était une ville double (royale et marchande).' },
      { id: 'q3', question: 'Que signifie le titre royal « Kaya Maghan » ?', options: ['Maître de la mer', 'Maître de l’or', 'Chef des armées', 'Griot du palais'], correctIndex: 1, explanation: 'Le souverain contrôlait les pépites d’or et les taxes sur le commerce de l’or.' },
      { id: 'q4', question: 'Quels deux produits majeurs alimentaient le commerce du Ghana ?', options: ['Le café et le cacao', 'L’or et le sel', 'Le pétrole et le fer', 'La soie et le thé'], correctIndex: 1, explanation: 'Le sel saharien était échangé contre l’or du Soudan occidental.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Koumbi Saleh, ville double', statement: 'Décrire les deux quartiers de Koumbi Saleh et expliquer ce que cela révèle sur la tolérance religieuse au Ghana.', solution: 'Un quartier royal animiste (résidence du Tounka) et un quartier marchand musulman (avec des mosquées). Le roi accueillait les marchands musulmans et leur confiait parfois des postes de secrétaires.' },
      { id: 'ex2', title: 'Exercice 2 : Le sel et l’or', statement: 'Pourquoi le sel du Sahara valait-il presque autant que l’or en Afrique occidentale ?', solution: 'Le sel était rare et vital pour l’alimentation humaine et animale ainsi que pour la conservation des aliments, tandis que le Sud produisait l’or.' },
      { id: 'ex3', title: 'Exercice 3 : Ne pas confondre', statement: 'L’empire médiéval du Ghana correspond-il à l’État actuel du Ghana ?', solution: 'Non : le Ghana médiéval (Wagadou) se situait entre la Mauritanie et le Mali actuels ; la République du Ghana actuelle a pris ce nom à son indépendance en 1957 en hommage à ce prestigieux empire.' }
    ],
    memo: ['Wagadou (Ghana) : VIIIe–XIe s., peuple soninké, capitale Koumbi Saleh.', 'Roi = Kaya Maghan ; richesse = taxes sur l’or et le sel.'],
    lexicon: [
      { term: 'Kaya Maghan', def: 'Titre du roi du Ghana signifiant « maître de l’or ».' },
      { term: 'Tribut', def: 'Impôt versé par un peuple ou une province soumise à un souverain.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-07-mouvement-almoravide',
    part: 'Partie 2 : Les civilisations de l’Afrique occidentale',
    chapter: 'Chapitre 7 : Le mouvement almoravide',
    title: 'Le mouvement almoravide',
    description: 'Origine berbère saharienne (Sanhadja), rôle d’Abdallah ibn Yacin et de Youssef ibn Tachfin, ribat, conquête du Maroc/Al-Andalus et impact sur le Ghana et le Tekrour.',
    duration: '1 h',
    tags: ['Almoravides', 'Sanhadja', 'Islamisation', 'XIe siècle'],
    objectives: [
      'Expliquer l’origine religieuse et politique du mouvement almoravide au XIe siècle.',
      'Identifier l’action d’Abdallah ibn Yacin et de Youssef ibn Tachfin.',
      'Évaluer les conséquences de ce mouvement en Afrique occidentale et au Maghreb.'
    ],
    prerequisites: ['Connaître l’empire du Ghana et les routes transsahariennes.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Naissance d’un mouvement réformateur au Sahara',
        paragraphs: [
          'Au XIe siècle, des tribus berbères nomades du Sahara occidental (les Sanhadja) font appel au savant Abdallah ibn Yacin pour purifier et approfondir leur pratique de l’islam.',
          'Ses disciples se regroupent dans un centre fortifié d’étude et de combat appelé « ribat » (d’où leur nom Al-Mourabitoun → Almoravides).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. L’expansion vers le Nord et vers le Sud',
        paragraphs: [
          'Les Almoravides s’emparent d’abord des routes caravanières (Aoudaghost, Sijilmassa), puis fondent Marrakech au Maroc sous la conduite de Youssef ibn Tachfin et interviennent même en Espagne musulmane.',
          'Au Sud, Abou Bakr ibn Omar mène des campagnes contre l’empire du Ghana (prise de Koumbi Saleh vers 1076), accélérant l’islamisation de certains royaumes sahéliens (en lien avec le Tekrour déjà musulman).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Bilan historique',
        paragraphs: [
          'Si le pouvoir almoravide décline au XIIe siècle, le mouvement a durablement renforcé les liens religieux, culturels et commerciaux entre le Maghreb et l’Afrique occidentale.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'D’où vient le nom « Almoravides » (Al-Mourabitoun) ?', options: ['D’une rivière', 'Des gens du ribat (monastère fortifié)', 'D’un métal précieux', 'D’une ville d’Europe'], correctIndex: 1, explanation: 'Ils se rassemblaient dans un ribat pour étudier l’islam et mener le combat.' },
      { id: 'q2', question: 'Qui fut le guide spirituel fondateur du mouvement almoravide ?', options: ['Abdallah ibn Yacin', 'Soundjata Keïta', 'Askia Mohamed', 'Kankou Moussa'], correctIndex: 0, explanation: 'Abdallah ibn Yacin organisa la réforme religieuse auprès des Sanhadja.' },
      { id: 'q3', question: 'Quelle ville du Maroc fut fondée par les Almoravides ?', options: ['Marrakech', 'Alger', 'Tunis', 'Le Caire'], correctIndex: 0, explanation: 'Marrakech fut fondée vers 1062-1070 et devint leur capitale au Nord.' },
      { id: 'q4', question: 'Quel empire sahélien fut affaibli par les attaques almoravides vers 1076 ?', options: ['L’empire du Ghana', 'L’empire du Gaabu', 'L’empire aztèque', 'L’empire romain'], correctIndex: 0, explanation: 'L’offensive de 1076 porta un coup sévère à la puissance du Ghana.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Origine du mouvement', statement: 'Quelles tribus sahariennes sont à l’origine des Almoravides et pourquoi ont-elles fait appel à Abdallah ibn Yacin ?', solution: 'Les tribus berbères Sanhadja, pour mieux enseigner et réformer la pratique de l’islam dans le Sahara occidental.' },
      { id: 'ex2', title: 'Exercice 2 : Double direction', statement: 'Dans quelles deux directions géographiques les Almoravides se sont-ils étendus ?', solution: 'Vers le Nord (Maroc, fondation de Marrakech, Espagne) et vers le Sud (Aoudaghost, Koumbi Saleh / Ghana).' },
      { id: 'ex3', title: 'Exercice 3 : Conséquence religieuse', statement: 'Quel effet durable le mouvement almoravide a-t-il eu en Afrique de l’Ouest ?', solution: 'L’accélération de la diffusion de l’islam le long des routes commerciales du Sahel.' }
    ],
    memo: ['XIe siècle : Sanhadja + Abdallah ibn Yacin (ribat) → Almoravides.', 'Nord : Marrakech, Espagne (Youssef ibn Tachfin) ; Sud : prise de Koumbi Saleh (1076).'],
    lexicon: [
      { term: 'Ribat', def: 'Lieu fortifié servant à la fois de centre d’enseignement religieux et de garnison.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-08-empire-mali',
    part: 'Partie 2 : Les civilisations de l’Afrique occidentale',
    chapter: 'Chapitre 8 : L’empire du Mali',
    title: 'L’empire du Mali',
    description: 'Fondation par Soundjata Keïta (bataille de Kirina, 1235 ; charte de Kouroukan Fouga), apogée sous Mansa Moussa (pèlerinage de 1324, Tombouctou), et déclin.',
    duration: '2 h',
    tags: ['Empire du Mali', 'Soundjata Keïta', 'Kankou Moussa', 'Tombouctou'],
    objectives: [
      'Raconter la fondation de l’empire du Mali par Soundjata Keïta après Kirina (1235).',
      'Expliquer l’importance de la charte de Kouroukan Fouga et l’organisation du royaume.',
      'Décrire l’apogée de l’empire sous Kankou Moussa (Mansa Moussa) au XIVe siècle.'
    ],
    prerequisites: ['Connaître la chute de l’empire du Ghana.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Soundjata Keïta et la bataille de Kirina (1235)',
        paragraphs: [
          'Après le déclin du Ghana, le roi du Sosso, Soumaoro Kanté, soumet les petits royaumes voisins. Le prince mandingue Soundjata Keïta réunit les clans alliés et bat Soumaoro à la bataille de Kirina vers 1235.',
          'À Kouroukan Fouga, Soundjata proclame une grande charte orale organisant la paix sociale, le respect de la vie et les droits entre clans, puis installe sa capitale à Niani.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. L’apogée sous Kankou Moussa (1312 – 1337)',
        paragraphs: [
          'L’empire du Mali s’étend alors de l’océan Atlantique (embouchure du Sénégal et de la Gambie) jusqu’à la boucle du Niger (Gao, Tombouctou).',
          'En 1324, l’empereur Kankou Moussa (Mansa Moussa) accomplit un pèlerinage grandiose à La Mecque avec des milliers d’accompagnateurs et tant d’or que le cours de l’or baisse au Caire. À son retour, l’architecte Es-Saheli construit de célèbres mosquées à Gao et Tombouctou.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Rayonnement culturel et déclin',
        paragraphs: [
          'Tombouctou devient un centre universitaire et religieux mondialement connu. Aux XVe et XVIe siècles, des querelles de succession, les attaques des Mossis et des Touaregs et l’essor du Sonrhaï entraînent le déclin du Mali.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Contre quel souverain Soundjata Keïta remporte-t-il la victoire à Kirina (vers 1235) ?', options: ['Soumaoro Kanté', 'Sonni Ali Ber', 'Askia Mohamed', 'Lat Dior'], correctIndex: 0, explanation: 'Soundjata Keïta vainquit Soumaoro Kanté, roi du Sosso, à Kirina.' },
      { id: 'q2', question: 'Quelle était la capitale de l’empire du Mali ?', options: ['Niani', 'Koumbi Saleh', 'Gao', 'Constantinople'], correctIndex: 0, explanation: 'Niani (sur le Haut-Niger) fut la capitale du Mali.' },
      { id: 'q3', question: 'Quel empereur du Mali est célèbre pour son pèlerinage à La Mecque en 1324 ?', options: ['Soundjata Keïta', 'Kankou Moussa (Mansa Moussa)', 'Ndiadiane Ndiaye', 'Tounka'], correctIndex: 1, explanation: 'Kankou Moussa fit connaître la richesse du Mali jusqu’en Égypte et en Europe.' },
      { id: 'q4', question: 'Quelle ville du Mali devient un grand centre intellectuel et universitaire ?', options: ['Tombouctou', 'Banjul', 'Bissau', 'Ségou'], correctIndex: 0, explanation: 'Tombouctou (avec l’université de Sankoré) rayonna dans tout le monde musulman.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Kouroukan Fouga', statement: 'Pourquoi la charte de Kouroukan Fouga est-elle un texte historique majeur ?', solution: 'Proclamée par Soundjata Keïta vers 1236, elle fixe les règles de gouvernance, de paix sociale, de solidarité et de respect mutuel dans l’empire du Mali.' },
      { id: 'ex2', title: 'Exercice 2 : L’impact du pèlerinage de 1324', statement: 'Quelles furent deux conséquences du voyage de Kankou Moussa à La Mecque ?', solution: '1) Le rayonnement international du Mali (représenté sur des cartes européennes comme l’Atlas catalan). 2) L’essor architectural et intellectuel de Tombouctou et Gao grâce aux savants et architectes ramenés.' },
      { id: 'ex3', title: 'Exercice 3 : Causes du déclin', statement: 'Citer deux causes du déclin de l’empire du Mali.', solution: 'Les luttes de succession au trône et les attaques extérieures (Mossis, Touaregs, puis montée de l’empire sonrhaï).' }
    ],
    memo: ['1235 : Kirina → Soundjata Keïta fonde le Mali (capitale Niani ; charte de Kouroukan Fouga).', '1324 : pèlerinage de Mansa Moussa ; essor de Tombouctou.'],
    lexicon: [
      { term: 'Mansa', def: 'Titre porté par l’empereur du Mali (signifiant « roi » ou « souverain »).' },
      { term: 'Charte', def: 'Ensemble de lois ou de principes fondamentaux régissant une société.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-09-empire-sonrhai',
    part: 'Partie 2 : Les civilisations de l’Afrique occidentale',
    chapter: 'Chapitre 9 : L’empire sonrhaï',
    title: 'L’empire sonrhaï',
    description: 'Essor autour de Gao avec Sonni Ali Ber, apogée administratif, militaire et culturel sous Askia Mohamed, et chute face à l’expédition marocaine de Tondibi (1591).',
    duration: '2 h',
    tags: ['Sonrhaï', 'Gao', 'Sonni Ali Ber', 'Askia Mohamed', 'Tondibi'],
    objectives: [
      'Situer l’empire sonrhaï autour de Gao et de la boucle du Niger aux XVe et XVIe siècles.',
      'Comparer l’action conquérante de Sonni Ali Ber et l’œuvre organisatrice d’Askia Mohamed.',
      'Expliquer la chute de l’empire à la bataille de Tondibi en 1591.'
    ],
    prerequisites: ['Connaître l’empire du Mali et le rôle de Tombouctou.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Sonni Ali Ber, le bâtisseur d’empire (1464 – 1492)',
        paragraphs: [
          'À partir du royaume de Gao, Sonni Ali Ber s’émancipe de la tutelle du Mali et mène durant près de trente ans des campagnes victorieuses grâce à sa cavalerie et à une flottille sur le fleuve Niger. Il s’empare de Tombouctou (1468) et de Djenné.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. L’apogée sous Askia Mohamed (1493 – 1528)',
        paragraphs: [
          'Askia Mohamed réorganise l’empire : il le divise en provinces confiées à des gouverneurs (fari), crée une armée permanente, unifie les poids et mesures et favorise les savants musulmans à Tombouctou (Sankoré), Djenné et Gao.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. La bataille de Tondibi (1591) et la chute',
        paragraphs: [
          'Attiré par l’or du Soudan et les salines de Teghazza, le sultan du Maroc envoie une armée équipée d’armes à feu (arquebuses) dirigée par Djouder. À Tondibi en 1591, l’armée sonrhaï, équipée d’armes traditionnelles, est vaincue. L’empire éclate en plusieurs principautés.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle était la capitale de l’empire sonrhaï ?', options: ['Niani', 'Gao', 'Koumbi Saleh', 'Abomey'], correctIndex: 1, explanation: 'Gao, sur le fleuve Niger, était le cœur politique de l’empire sonrhaï.' },
      { id: 'q2', question: 'Quel souverain a divisé l’empire en provinces et favorisé les savants de Tombouctou ?', options: ['Askia Mohamed', 'Soumaoro Kanté', 'Chaka Zoulou', 'Béhanzin'], correctIndex: 0, explanation: 'Askia Mohamed fut un grand organisateur et mécène des lettrés.' },
      { id: 'q3', question: 'Quelle bataille de 1591 marque la défaite du Sonrhaï face à l’armée marocaine ?', options: ['Kirina', 'Tondibi', 'Poitiers', 'Marignan'], correctIndex: 1, explanation: 'En 1591, les troupes marocaines équipées d’arquebuses remportèrent la bataille de Tondibi.' },
      { id: 'q4', question: 'Quel avantage militaire décisif possédait l’armée marocaine à Tondibi ?', options: ['Des chars romains', 'Des armes à feu (arquebuses)', 'Des sous-marins', 'Des avions'], correctIndex: 1, explanation: 'Les armes à feu firent la différence face aux lances et flèches.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Sonni Ali Ber et Askia Mohamed', statement: 'Résumer en une phrase le rôle principal de chacun de ces deux souverains.', solution: 'Sonni Ali Ber fut le conquérant qui agrandit l’empire par les armes (Tombouctou, Djenné) ; Askia Mohamed fut l’administrateur qui organisa l’État et protégea les lettres et les sciences.' },
      { id: 'ex2', title: 'Exercice 2 : Tondibi (1591)', statement: 'Quelles furent les conséquences de la défaite de Tondibi ?', solution: 'L’effondrement de l’empire sonrhaï, le morcellement politique de la boucle du Niger et le déclin progressif du commerce transsaharien vers le Maroc.' },
      { id: 'ex3', title: 'Exercice 3 : Unifier les poids et mesures', statement: 'Pourquoi Askia Mohamed a-t-il unifié les poids et mesures ?', solution: 'Pour sécuriser et faciliter les échanges commerciaux dans tout l’empire.' }
    ],
    memo: ['Sonrhaï (capitale Gao) : XVe–XVIe s.', 'Sonni Ali Ber (conquêtes) → Askia Mohamed (administration, Tombouctou).', '1591 : défaite de Tondibi face au Maroc (armes à feu).'],
    lexicon: [
      { term: 'Arquebuse', def: 'Ancienne arme à feu portative utilisée aux XVe et XVIe siècles.' },
      { term: 'Flottille', def: 'Ensemble de petites embarcations militaires ou de transport sur un fleuve.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-10-royaumes-mossis',
    part: 'Partie 2 : Les civilisations de l’Afrique occidentale',
    chapter: 'Chapitre 10 : Les royaumes mossis',
    title: 'Les royaumes mossis',
    description: 'Origine (Ouédraogo, Yennenga), principaux royaumes (Ouagadougou, Yatenga, Tenkodogo), organisation centralisée autour du Mogho Naba et résistance aux empires voisins.',
    duration: '1 h',
    tags: ['Mossis', 'Mogho Naba', 'Ouagadougou', 'Yatenga'],
    objectives: [
      'Situer les royaumes mossis dans le bassin des Volta (Burkina Faso actuel).',
      'Expliquer l’organisation politique autour du Mogho Naba.',
      'Montrer comment les royaumes mossis ont préservé leur indépendance et leurs traditions face au Mali et au Sonrhaï.'
    ],
    prerequisites: ['Connaître les grands empires du Mali et du Sonrhaï.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Origine et implantation des royaumes mossis',
        paragraphs: [
          'Selon la tradition orale, les royaumes mossis sont issus de la princesse Yennenga (venue du pays dagomba) et de son fils Ouédraogo, fondateur de Tenkodogo. À partir du XIe–XIIe siècle, plusieurs royaumes se forment dans la boucle de la Volta (Burkina Faso actuel), dont les plus puissants sont Ouagadougou et le Yatenga.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Une monarchie fortement structurée',
        paragraphs: [
          'À la tête du royaume de Ouagadougou règne le Mogho Naba (« roi du monde »), entouré de ministres spécialisés (chef de la cavalerie, chef de l’infanterie, trésorier, responsable des cérémonies) et de gouverneurs de provinces.',
          'Cette organisation solide et une cavalerie mobile permettent aux Mossis de résister longtemps aux attaques du Mali et du Sonrhaï et de garder leurs croyances traditionnelles jusqu’au XIXe siècle.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Économie et société',
        paragraphs: [
          'L’économie repose sur l’agriculture (mil, sorgho), l’élevage, l’artisanat (forge, tissage) et les échanges régionaux (colportage entre la savane et la forêt pour la noix de cola et le sel).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Comment s’appelle le souverain suprême du royaume mossi de Ouagadougou ?', options: ['Le Mansa', 'Le Mogho Naba', 'L’Askia', 'Le Bourba'], correctIndex: 1, explanation: 'Le Mogho Naba est le chef suprême des Mossis de Ouagadougou.' },
      { id: 'q2', question: 'Quel pays actuel correspond au cœur historique des royaumes mossis ?', options: ['Le Sénégal', 'Le Burkina Faso', 'La Tunisie', 'Le Cameroun'], correctIndex: 1, explanation: 'Les royaumes mossis occupaient le plateau central du Burkina Faso actuel.' },
      { id: 'q3', question: 'Quelle figure légendaire est considérée comme l’ancêtre des Mossis ?', options: ['La princesse Yennenga', 'Cléopâtre', 'Aline Sitoé Diatta', 'Ndate Yalla'], correctIndex: 0, explanation: 'Yennenga, mère de Ouédraogo, est la figure fondatrice de la tradition mossi.' },
      { id: 'q4', question: 'Face aux empires voisins du Mali et du Sonrhaï, les royaumes mossis ont :', options: ['Disparu dès le XIIIe siècle', 'Préservé leur indépendance politique et leurs traditions', 'Été annexés par le Maroc', 'Émigré vers l’Europe'], correctIndex: 1, explanation: 'Leur cohésion politique et militaire leur permit de rester indépendants.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Organisation du pouvoir', statement: 'Citer deux éléments qui expliquent la solidité et la longévité des royaumes mossis.', solution: '1) Une administration hiérarchisée autour du Mogho Naba et de ses ministres. 2) Une armée efficace (cavalerie) protégeant les frontières.' },
      { id: 'ex2', title: 'Exercice 2 : Situer sur une carte', statement: 'Nommer deux grands royaumes mossis.', solution: 'Ouagadougou et Yatenga (ainsi que Tenkodogo).' },
      { id: 'ex3', title: 'Exercice 3 : Échanges économiques', statement: 'Quels produits circulaient entre le Sahel et la forêt via le pays mossi ?', solution: 'Le sel et le bétail du Nord étaient échangés contre la noix de cola et l’or du Sud.' }
    ],
    memo: ['Royaumes mossis (Ouagadougou, Yatenga) : plateau central du Burkina Faso.', 'Souverain : Mogho Naba ; indépendance préservée face au Mali et au Sonrhaï.'],
    lexicon: [
      { term: 'Mogho Naba', def: 'Titre du roi suprême des Mossis à Ouagadougou.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-11-royaumes-golfe-guinee',
    part: 'Partie 2 : Les civilisations de l’Afrique occidentale',
    chapter: 'Chapitre 11 : Les royaumes du golfe de Guinée',
    title: 'Les royaumes du golfe de Guinée (cités yoroubas, Bénin)',
    description: 'Cités-États yoroubas (Ifé, Oyo) et royaume du Bénin (Oba, Edo) : organisation politique, commerce forestier et chefs-d’œuvre artistiques en bronze et terre cuite.',
    duration: '1 h',
    tags: ['Yoroubas', 'Ifé', 'Oyo', 'Royaume du Bénin', 'Bronzes'],
    objectives: [
      'Situer les cités yoroubas (Ifé, Oyo) et le royaume du Bénin dans la zone forestière du golfe de Guinée.',
      'Décrire leur organisation politique (Oni d’Ifé, Alafin d’Oyo, Oba du Bénin).',
      'Apprécier la maîtrise artistique des bronzes d’Ifé et du Bénin.'
    ],
    prerequisites: ['Connaître la différence entre zone de savane/Sahel et zone forestière.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les cités-États yoroubas : Ifé et Oyo',
        paragraphs: [
          'Dans le Sud-Ouest du Nigeria actuel, les Yoroubas fondent dès les Xe–XIIe siècles des cités prospères entourées de remparts, dont Ifé (centre spirituel dirigé par l’Oni) et Oyo (puissance militaire dirigée par l’Alafin).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Le royaume du Bénin (Edo)',
        paragraphs: [
          'Plus à l’Est (Sud du Nigeria actuel, à ne pas confondre avec la République du Bénin), le royaume du Bénin atteint son apogée aux XVe et XVIe siècles sous le règne de grands souverains appelés Oba (comme Oba Ewuare).',
          'La capitale, Benin City, impressionne les premiers voyageurs européens par ses larges avenues droites, son palais royal et ses murailles.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Un art royal exceptionnel : terre cuite, ivoire et bronze',
        paragraphs: [
          'Les artistes d’Ifé et du Bénin maîtrisent parfaitement la technique de la « cire perdue » pour couler des têtes royales et des plaques en laiton ou en bronze d’un réalisme remarquable, aujourd’hui reconnus parmi les chefs-d’œuvre de l’art mondial.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel titre portait le roi du royaume du Bénin ?', options: ['Le Tounka', 'L’Oba', 'Le Bourba', 'Le Calife'], correctIndex: 1, explanation: 'Le souverain du royaume du Bénin portait le titre d’Oba.' },
      { id: 'q2', question: 'Pour quel art les cités d’Ifé et du Bénin sont-elles mondialement célèbres ?', options: ['Les pyramides de glace', 'Les sculptures en bronze (cire perdue), ivoire et terre cuite', 'Les fresques sous-marines', 'Les vitraux'], correctIndex: 1, explanation: 'Les bronzes d’Ifé et du Bénin témoignent d’une maîtrise métallurgique exceptionnelle.' },
      { id: 'q3', question: 'Dans quel pays actuel se trouvaient les cités historiques d’Ifé, Oyo et Benin City ?', options: ['Au Nigeria', 'En Mauritanie', 'Au Sénégal', 'Au Maroc'], correctIndex: 0, explanation: 'Ifé, Oyo et Benin City sont situés dans le Sud du Nigeria actuel.' },
      { id: 'q4', question: 'Quelle cité yorouba était considérée comme le berceau sacré et spirituel ?', options: ['Ifé', 'Gao', 'Koumbi Saleh', 'Dakar'], correctIndex: 0, explanation: 'Ifé était la cité sacrée des Yoroubas, dirigée par l’Oni.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Associer cité et souverain', statement: 'Associer : Ifé, Oyo, Bénin avec Alafin, Oba, Oni.', solution: 'Ifé → Oni ; Oyo → Alafin ; Bénin → Oba.' },
      { id: 'ex2', title: 'Exercice 2 : Technique artistique', statement: 'Quelle technique les fondeurs d’Ifé et du Bénin utilisaient-ils pour fabriquer leurs sculptures en bronze ?', solution: 'La technique de la cire perdue.' },
      { id: 'ex3', title: 'Exercice 3 : Ne pas confondre', statement: 'Pourquoi ne faut-il pas confondre le royaume historique du Bénin avec l’actuelle République du Bénin ?', solution: 'Le royaume du Bénin se trouvait au Sud du Nigeria actuel (peuple Edo), alors que l’actuelle République du Bénin (ancien Dahomey) est située plus à l’Ouest.' }
    ],
    memo: ['Cités yoroubas : Ifé (Oni), Oyo (Alafin) ; Royaume du Bénin (Oba, Nigeria actuel).', 'Chefs-d’œuvre en bronze (cire perdue), ivoire et terre cuite.'],
    lexicon: [
      { term: 'Cire perdue', def: 'Procédé de moulage permettant de réaliser des sculptures métalliques creuses très fines.' },
      { term: 'Oba', def: 'Titre porté par le souverain du royaume du Bénin.' }
    ]
  }),
  buildHistoryLesson({
    id: '5eme-hist-12-dossier-commerce-transsaharien',
    part: 'Partie 2 : Les civilisations de l’Afrique occidentale',
    chapter: 'Chapitre 12 : Activité complémentaire',
    title: 'Dossier documentaire sur le commerce transsaharien (activité complémentaire)',
    description: 'Étudier et analyser un dossier de documents historiques (récits d’Ibn Battuta ou d’Al-Bakri, cartes des pistes caravanières) sur le commerce entre le Maghreb et le Soudan occidental.',
    duration: '2 h',
    tags: ['Commerce transsaharien', 'Dossier documentaire', 'Ibn Battuta', 'Méthode'],
    objectives: [
      'Lire et exploiter un texte historique (Al-Bakri, Ibn Battuta) et une carte commerciale.',
      'Identifier les acteurs, les moyens de transport (dromadaire), les pistes et les produits échangés.',
      'Rédiger une synthèse structurée à partir de plusieurs documents.'
    ],
    prerequisites: ['Connaître les empires du Ghana, du Mali et du Sonrhaï.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Comment analyser un dossier documentaire ?',
        paragraphs: [
          'Un dossier documentaire rassemble généralement une carte des pistes caravanières et un ou deux extraits de voyageurs arabes médiévaux (comme Al-Bakri au XIe s. ou Ibn Battuta au XIVe s.).',
          'Pour chaque document, on identifie d’abord : la nature du document, l’auteur, la date, le thème principal, puis on relève les informations précises répondant aux questions.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Les rouages du commerce transsaharien',
        table: {
          headers: ['Élément du commerce', 'Détails historiques'],
          rows: [
            ['Moyen de transport', 'Le dromadaire (« vaisseau du désert »), capable de marcher plusieurs jours sans boire'],
            ['Produits du Nord → Sud', 'Sel en barres (Teghazza), tissus, cuivre, chevaux, livres et manuscrits'],
            ['Produits du Sud → Nord', 'Or en poudre et pépites, ivoire, noix de cola, peaux, captifs'],
            ['Villes-relais', 'Sijilmassa, Teghazza, Oualata, Tombouctou, Gao, Koumbi Saleh']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Conséquences culturelles et religieuses',
        paragraphs: [
          'Au-delà des marchandises, les caravanes ont permis la diffusion de l’islam, de l’écriture arabe, des livres scientifiques et de nouvelles techniques architecturales en Afrique occidentale.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel animal a rendu possible la traversée régulière du Sahara par de lourdes caravanes ?', options: ['Le cheval de trait', 'Le dromadaire', 'L’éléphant', 'Le bœuf'], correctIndex: 1, explanation: 'Le dromadaire supporte la chaleur, marche sur le sable et résiste longtemps à la soif.' },
      { id: 'q2', question: 'Quel célèbre voyageur marocain du XIVe siècle a décrit l’empire du Mali ?', options: ['Ibn Battuta', 'Marco Polo', 'Hérodote', 'Christophe Colomb'], correctIndex: 0, explanation: 'Ibn Battuta visita l’empire du Mali vers 1352-1353 et laissa un récit précieux.' },
      { id: 'q3', question: 'Quel produit venant du Sahara était indispensable dans les empires du Sahel ?', options: ['Le sel en barres', 'Le bois tropical', 'La noix de cola', 'Le cacao'], correctIndex: 0, explanation: 'Les mines de Teghazza fournissaient le sel échangé contre l’or du Sud.' },
      { id: 'q4', question: 'Outre le commerce, qu’ont diffusé les caravanes transsahariennes ?', options: ['L’islam et l’écriture arabe (manuscrits)', 'L’imprimerie à vapeur', 'Le chemin de fer', 'La culture de la pomme de terre'], correctIndex: 0, explanation: 'Elles ont favorisé l’essor des foyers intellectuels comme Tombouctou.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Présenter un document', statement: 'Donner les 4 questions réflexes à poser devant un texte d’Ibn Battuta.', solution: '1) Qui est l’auteur ? 2) Quelle est la nature du document ? 3) De quand date-t-il ? 4) De quoi parle-t-il ?' },
      { id: 'ex2', title: 'Exercice 2 : Trier les marchandises', statement: 'Classer selon le sens du trajet (Nord → Sud ou Sud → Nord) : barres de sel, poudre d’or, manuscrits arabes, ivoire.', solution: 'Nord → Sud : barres de sel, manuscrits arabes. Sud → Nord : poudre d’or, ivoire.' },
      { id: 'ex3', title: 'Exercice 3 : Rédiger un court bilan', statement: 'En 3 lignes, expliquer pourquoi les villes comme Tombouctou ou Oualata étaient appelées « ports du désert ».', solution: 'Situées à la limite entre le Sahara et la savane, elles accueillaient les caravanes venues du Nord et redistribuaient les marchandises vers les fleuves et la forêt, exactement comme des ports maritimes.' }
    ],
    memo: ['Dromadaire = clé du transport saharien.', 'Échanges : sel/livres/tissus (Nord) ↔ or/cola/ivoire (Sud).'],
    lexicon: [
      { term: 'Villes-relais', def: 'Cités situées aux bords du Sahara où les caravanes se ravitaillent et échangent leurs marchandises.' }
    ]
  })
];
