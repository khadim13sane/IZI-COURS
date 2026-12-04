export const LESSONS_5EME_FRANCAIS_PART2 = [
  {
    id: '5eme-fr-07-groupe-nominal',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Étude de la langue',
    chapter: 'Chapitre 7 : Le groupe nominal',
    title: 'Le groupe nominal',
    description: 'Noyau et expansions du nom (épithète, complément du nom, subordonnée relative), déterminants, pronoms de reprise et degrés de l’adjectif.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Groupe nominal', 'Déterminants', 'Pronoms', 'Degrés de l’adjectif'],
    objectives: [
      'Identifier le nom noyau, les déterminants et les expansions du groupe nominal.',
      'Distinguer les différentes classes de déterminants et utiliser les pronoms pour éviter les répétitions.',
      'Former et reconnaître les degrés de l’adjectif (comparatif et superlatif).'
    ],
    prerequisites: [
      'Reconnaître le nom, l’article et l’adjectif qualificatif.',
      'Savoir accorder l’adjectif en genre et en nombre avec le nom.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Structure du groupe nominal et expansions',
        paragraphs: [
          'Un groupe nominal minimal (GN) se compose d’un déterminant et d’un nom noyau : « cette mangue », « les élèves ».',
          'On peut l’enrichir par trois types d’expansions du nom : l’adjectif qualificatif épithète (« une mangue mûre »), le complément du nom introduit par une préposition (« une mangue de Casamance ») et la proposition subordonnée relative (« une mangue que j’ai cueillie »).'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Déterminants et pronoms : ne pas les confondre !',
            body: 'Le déterminant accompagne toujours un nom (« Ce livre est neuf », « Leur classe est propre »). Le pronom remplace le nom pour éviter une répétition (« Celui-ci est neuf », « Je leur parle »).'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Panorama des déterminants et des pronoms',
        paragraphs: [
          'Les déterminants précisent le genre, le nombre et le sens du nom : articles (définis, indéfinis, partitifs), déterminants possessifs, démonstratifs, numéraux, indéfinis, interrogatifs ou exclamatifs.',
          'Les pronoms (personnels, possessifs, démonstratifs, relatifs, indéfinis) assurent la cohésion du texte en reprenant un GN déjà nommé.'
        ],
        table: {
          headers: ['Catégorie', 'Déterminant (+ nom)', 'Pronom (remplace le nom)'],
          rows: [
            ['Possessif', 'mon cahier, leurs sacs', 'le mien, les leurs'],
            ['Démonstratif', 'ce village, cette pirogue', 'celui-ci, celle-là'],
            ['Indéfini', 'chaque élève, plusieurs livres', 'chacun, plusieurs'],
            ['Personnel', '— (jamais devant un nom)', 'il, elle, le, la, lui, leur, en, y']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Les degrés de l’adjectif qualificatif',
        paragraphs: [
          'Un adjectif peut exprimer une qualité à différents degrés d’intensité ou de comparaison.',
          'Le comparatif compare deux éléments (supériorité : plus... que ; égalité : aussi... que ; infériorité : moins... que). Le superlatif exprime le degré le plus élevé ou le plus bas (relatif : le plus / le moins... de ; absolu : très, extrêmement, fort...).'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Comparatifs et superlatifs irréguliers',
            body: 'On ne dit pas « plus bon » ni « le plus bon », mais « meilleur » et « le meilleur ». De même, pour l’adverbe « bien », on dit « mieux ».'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Dans « le stylo bleu de mon voisin », quelle est la nature de « de mon voisin » ?',
        options: ['Adjectif épithète', 'Complément du nom', 'Sujet du verbe', 'Adverbe'],
        correctIndex: 1,
        explanation: 'Introduit par la préposition « de », le groupe « de mon voisin » complète le nom noyau « stylo ».'
      },
      {
        id: 'q2',
        question: 'Dans « Je leur ai prêté mes crayons », quelle est la nature de « leur » ?',
        options: ['Déterminant possessif', 'Pronom personnel', 'Adjectif qualificatif', 'Préposition'],
        correctIndex: 1,
        explanation: 'Placé devant le verbe « ai prêté », « leur » remplace un groupe nominal (= à eux) : c’est un pronom personnel, invariable.'
      },
      {
        id: 'q3',
        question: 'Quel degré exprime l’adjectif dans « C’est le fleuve le plus long du pays » ?',
        options: ['Comparatif d’égalité', 'Superlatif relatif de supériorité', 'Superlatif absolu', 'Positif simple'],
        correctIndex: 1,
        explanation: '« le plus ... de » situe l’élément au sommet d’un ensemble : c’est un superlatif relatif.'
      },
      {
        id: 'q4',
        question: 'Quel est le comparatif correct de supériorité de « bon » ?',
        options: ['plus bon', 'meilleur', 'mieux', 'très bon'],
        correctIndex: 1,
        explanation: 'Le comparatif irrégulier de l’adjectif « bon » est « meilleur ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Identifier les expansions du nom',
        statement: 'Dans le GN « cette grande case en banco que mon oncle a bâtie », relever le nom noyau et les trois expansions en précisant leur nature.',
        solution: 'Nom noyau : « case » (déterminant : « cette »).\n1) « grande » : adjectif qualificatif épithète.\n2) « en banco » : complément du nom.\n3) « que mon oncle a bâtie » : proposition subordonnée relative.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Déterminant ou pronom ?',
        statement: 'Préciser si le mot souligné est déterminant ou pronom : 1) « Leur » maison est fleurie. 2) Je « leur » écris souvent. 3) « Ce » projet est utile. 4) « Celui-ci » est terminé.',
        solution: '1) Déterminant possessif (devant « maison »).\n2) Pronom personnel (devant le verbe « écris »).\n3) Déterminant démonstratif (devant « projet »).\n4) Pronom démonstratif (sujet du verbe « est »).'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Transformer au comparatif et au superlatif',
        statement: 'À partir de l’adjectif « rapide », écrire : a) un comparatif de supériorité ; b) un superlatif absolu ; c) un superlatif relatif d’infériorité.',
        solution: 'a) Le train express est plus rapide que le car.\nb) Ce coureur est extrêmement rapide.\nc) C’est le coureur le moins rapide de la finale.'
      }
    ],
    memo: [
      'GN = déterminant + nom noyau (+ épithète / complément du nom / relative).',
      'Déterminant précède un nom ; pronom remplace un nom.',
      'Comparatif : plus / aussi / moins ... que ; Superlatif : le plus / le moins ... de, ou très...'
    ],
    lexicon: [
      { term: 'Expansion du nom', def: 'Mot ou groupe de mots qui apporte une précision sur le nom noyau d’un GN.' },
      { term: 'Superlatif', def: 'Degré de l’adjectif exprimant l’intensité maximale ou minimale.' }
    ]
  },
  {
    id: '5eme-fr-08-verbe-phrase',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Étude de la langue',
    chapter: 'Chapitre 8 : Le verbe dans la phrase',
    title: 'Le verbe dans la phrase',
    description: 'Construction du verbe (transitif direct, transitif indirect, intransitif, attributif), voix active et voix passive, formes affirmative, négative et impersonnelle.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Transitivité', 'COD / COI', 'Voix passive', 'Formes de phrase'],
    objectives: [
      'Distinguer un verbe transitif direct, transitif indirect, intransitif et attributif.',
      'Passer de la voix active à la voix passive et identifier le complément d’agent.',
      'Reconnaître et employer les formes négative, pronominale et impersonnelle.'
    ],
    prerequisites: [
      'Identifier le sujet et le verbe conjugué.',
      'Connaître la conjugaison de l’auxiliaire être.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Transitivité et verbes attributifs',
        paragraphs: [
          'Selon le sens et les compléments qu’il admet, un verbe peut être employé de différentes façons dans la phrase.',
          'Un verbe transitif demande un complément d’objet (COD sans préposition, ou COI avec préposition « à » ou « de »). Un verbe intransitif n’a pas de complément d’objet. Un verbe attributif (être, sembler, devenir, paraître, rester...) relie le sujet à son attribut.'
        ],
        table: {
          headers: ['Construction', 'Test / Caractéristique', 'Exemple'],
          rows: [
            ['Transitif direct', 'Admet un COD (quoi ? qui ?)', 'Fatou lit « un roman ».'],
            ['Transitif indirect', 'Admet un COI (à qui ? de quoi ?)', 'Moussa parle « à son camarade ».'],
            ['Intransitif', 'Aucun complément d’objet possible', 'Le soleil « brille ». / L’enfant « dort ».'],
            ['Attributif', 'Introduit un attribut du sujet', 'Cette élève devient « sérieuse ».']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Voix active et voix passive',
        paragraphs: [
          'À la voix active, le sujet fait l’action : « Le gardien ouvre le portail. »',
          'À la voix passive, le sujet subit l’action : « Le portail est ouvert par le gardien. » Le COD de la phrase active devient sujet, le verbe se conjugue avec l’auxiliaire « être » au même temps que le verbe actif + participe passé (accordé avec le nouveau sujet), et l’ancien sujet devient complément d’agent (introduit par « par » ou « de »).'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Seuls les verbes transitifs directs ont une voix passive',
            body: 'On ne peut pas mettre à la voix passive une phrase avec un verbe intransitif (« Il court ») ou un COI (« Il téléphone à son père »).'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Formes négative, pronominale et impersonnelle',
        paragraphs: [
          'Une phrase peut être à la forme affirmative ou négative (ne... pas, ne... jamais, ne... plus, ne... rien, ne... personne).',
          'Un verbe est à la forme pronominale s’il se conjugue avec un pronom réfléchi (se laver, se souvenir). Un verbe est impersonnel s’il se conjugue uniquement à la 3e personne du singulier avec le pronom neutre « il » (il pleut, il faut, il est nécessaire de...).'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Distinguer « il » personnel et « il » impersonnel',
            body: 'Dans « Il arrive de Touba », « il » remplace une personne (personnel). Dans « Il pleut sur Ziguinchor », « il » ne désigne personne (impersonnel).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Dans « Les élèves écoutent attentivement le professeur », le verbe « écoutent » est :',
        options: ['Intransitif', 'Transitif direct', 'Transitif indirect', 'Attributif'],
        correctIndex: 1,
        explanation: 'On écoute « quelqu’un » sans préposition : « le professeur » est COD, le verbe est transitif direct.'
      },
      {
        id: 'q2',
        question: 'Quelle est la transformation passive correcte de « L’artiste a peint cette fresque » ?',
        options: ['Cette fresque est peinte par l’artiste.', 'Cette fresque a été peinte par l’artiste.', 'Cette fresque fut peinte par l’artiste.', 'L’artiste est peint par cette fresque.'],
        correctIndex: 1,
        explanation: '« a peint » est au passé composé : au passif, l’auxiliaire être prend le passé composé (« a été ») et « peinte » s’accorde avec « fresque ».'
      },
      {
        id: 'q3',
        question: 'Dans « Ces mangues semblent mûres », quelle est la fonction de « mûres » ?',
        options: ['COD', 'COI', 'Attribut du sujet', 'Complément d’agent'],
        correctIndex: 2,
        explanation: '« sembler » est un verbe attributif qui relie l’adjectif « mûres » au sujet « Ces mangues ».'
      },
      {
        id: 'q4',
        question: 'Laquelle de ces phrases est à la forme impersonnelle ?',
        options: ['Il range son cartable.', 'Il neige rarement ici.', 'Il se lève tôt.', 'Il parle à sa sœur.'],
        correctIndex: 1,
        explanation: '« Il » dans « Il neige » ne représente aucune personne : c’est une tournure impersonnelle.'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Classer les verbes',
        statement: 'Indiquer si le verbe est transitif direct, transitif indirect, intransitif ou attributif :\n1) Le vent souffle fort.\n2) Awa pense à ses vacances.\n3) Ce plat reste délicieux.\n4) Le menuisier répare la table.',
        solution: '1) intransitif.\n2) transitif indirect (« à ses vacances » = COI).\n3) attributif (« délicieux » = attribut du sujet).\n4) transitif direct (« la table » = COD).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Passer à la voix passive ou active',
        statement: '1) Mettre au passif : « Les maçons construiront une nouvelle bibliothèque. »\n2) Mettre à l’actif : « Les cahiers ont été distribués par la déléguée. »',
        solution: '1) Une nouvelle bibliothèque sera construite par les maçons.\n2) La déléguée a distribué les cahiers.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Forme négative et impersonnelle',
        statement: 'Mettre à la forme négative : « Quelqu’un a encore oublié son livre. » Puis écrire une phrase impersonnelle avec le verbe « falloir ».',
        solution: 'Négation : « Personne n’a plus oublié son livre » (ou « Personne n’a jamais oublié son livre »).\nImpersonnel : « Il faut réviser régulièrement ses leçons. »'
      }
    ],
    memo: [
      'Transitif direct → COD ; Transitif indirect → COI ; Intransitif → pas de CO ; Attributif → attribut du sujet.',
      'Passif = être (au même temps que l’actif) + participe passé accordé + par/de (complément d’agent).',
      'Impersonnel : « il » neutre ne remplaçant personne.'
    ],
    lexicon: [
      { term: 'Complément d’agent', def: 'Dans une phrase passive, groupe introduit par « par » ou « de » qui désigne celui qui fait l’action.' },
      { term: 'Verbe attributif', def: 'Verbe (être, paraître, devenir, sembler...) qui unit le sujet à une qualité.' }
    ]
  },
  {
    id: '5eme-fr-09-phrase-complexe',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Étude de la langue',
    chapter: 'Chapitre 9 : La phrase complexe',
    title: 'La phrase complexe',
    description: 'Distinction entre phrase simple et phrase complexe, juxtaposition, coordination et subordination (propositions relatives, complétives et circonstancielles).',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Phrase complexe', 'Juxtaposition', 'Coordination', 'Subordination'],
    objectives: [
      'Compter les verbes conjugués pour distinguer phrase simple et phrase complexe.',
      'Identifier la juxtaposition, la coordination et la subordination.',
      'Distinguer les propositions subordonnées relatives, complétives et circonstancielles.'
    ],
    prerequisites: [
      'Repérer les verbes conjugués dans une phrase.',
      'Connaître les conjonctions de coordination (mais, ou, et, donc, or, ni, car).'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Phrase simple et phrase complexe : le critère du verbe',
        diagram: 'complexSentence',
        paragraphs: [
          'Une phrase simple ne contient qu’un seul verbe conjugué, donc une seule proposition (indépendante) : « Les élèves préparent la fête. »',
          'Une phrase complexe contient au moins deux verbes conjugués, donc au moins deux propositions. Ces propositions peuvent être reliées de trois manières : par juxtaposition, par coordination ou par subordination.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Méthode infaillible',
            body: '1. Souligne tous les verbes conjugués. 2. Compte-les : 1 verbe = phrase simple ; 2 verbes ou plus = phrase complexe. 3. Repère le mot ou signe qui relie les propositions.'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Juxtaposition et coordination',
        paragraphs: [
          'Deux propositions indépendantes sont juxtaposées lorsqu’elles sont simplement séparées par un signe de ponctuation faible (virgule, point-virgule ou deux-points) : « Le ciel s’assombrit, le vent se lève. »',
          'Elles sont coordonnées lorsqu’elles sont reliées par une conjonction de coordination (mais, ou, et, donc, or, ni, car) ou un adverbe de liaison (puis, ensuite, cependant...) : « Le vent se lève et la pluie tombe. »'
        ]
      },
      {
        id: 'sec-3',
        title: '3. La subordination : relative, complétive, circonstancielle',
        paragraphs: [
          'Dans une subordination, une proposition subordonnée dépend d’une proposition principale. Elle est introduite par un mot subordonnant.',
          'On distingue trois grandes familles de subordonnées en 5ème :'
        ],
        table: {
          headers: ['Type de subordonnée', 'Mot introducteur', 'Rôle et exemple'],
          rows: [
            ['Relative', 'Pronom relatif (qui, que, dont, où...)', 'Complète un nom (antécédent) : Le livre « que tu lis » est passionnant.'],
            ['Complétive', 'Conjonction « que » après un verbe', 'Complète un verbe (COD) : Je souhaite « que tu réussisses ».'],
            ['Circonstancielle', 'Conjonction (quand, parce que, si, bien que...)', 'Exprime temps, cause, but, condition... : « Quand il pleut », la terre verdit.']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Ne pas confondre « que » pronom relatif et « que » conjonction',
            body: 'Si « que » suit un NOM (« le film que j’aime »), la subordonnée est relative. Si « que » suit un VERBE (« je sais qu’il viendra »), elle est complétive !'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Combien de propositions contient la phrase : « Le soleil brille, les oiseaux chantent et les enfants jouent » ?',
        options: ['1', '2', '3', '4'],
        correctIndex: 2,
        explanation: 'Il y a 3 verbes conjugués (brille, chantent, jouent), donc 3 propositions.'
      },
      {
        id: 'q2',
        question: 'Comment sont reliées les propositions dans « Il révise sérieusement car il veut progresser » ?',
        options: ['Par juxtaposition', 'Par coordination', 'Par subordination relative', 'C’est une phrase simple'],
        correctIndex: 1,
        explanation: '« car » est une conjonction de coordination.'
      },
      {
        id: 'q3',
        question: 'Dans « L’arbre qui pousse devant l’école donne de l’ombre », « qui pousse devant l’école » est :',
        options: ['Une subordonnée complétive', 'Une subordonnée relative', 'Une subordonnée circonstancielle', 'Une proposition coordonnée'],
        correctIndex: 1,
        explanation: '« qui » est un pronom relatif qui reprend le nom antécédent « L’arbre ».'
      },
      {
        id: 'q4',
        question: 'Dans « Je pense que ce projet est utile », quelle est la nature de « que ce projet est utile » ?',
        options: ['Subordonnée relative', 'Subordonnée complétive', 'Proposition juxtaposée', 'Subordonnée de temps'],
        correctIndex: 1,
        explanation: 'Placée après le verbe « pense », la subordonnée introduite par « que » est une complétive (COD de pense).'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Phrase simple ou complexe ?',
        statement: 'Indiquer si chaque phrase est simple ou complexe :\n1) Demain matin, toute la classe partira en sortie pédagogique au parc de Hann.\n2) Dès que la cloche sonne, les élèves rangent leurs cahiers.',
        solution: '1) Phrase simple (un seul verbe conjugué : « partira »).\n2) Phrase complexe (deux verbes conjugués : « sonne » et « rangent »).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Identifier juxtaposition, coordination, subordination',
        statement: 'Préciser le lien entre les propositions :\n1) La nuit tombe ; les lampadaires s’allument.\n2) Elle est fatiguée mais elle termine son exercice.\n3) Nous sortirons quand la pluie s’arrêtera.',
        solution: '1) Juxtaposition (point-virgule).\n2) Coordination (conjonction « mais »).\n3) Subordination (subordonnée circonstancielle de temps introduite par « quand »).'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Distinguer relative, complétive, circonstancielle',
        statement: 'Classer les subordonnées :\n1) Le conte « que grand-mère raconte » plaît à tous.\n2) Il espère « que son équipe gagnera ».\n3) Il porte un manteau « parce qu’il fait frais ».',
        solution: '1) Relative (complète le nom « conte »).\n2) Complétive (complète le verbe « espère »).\n3) Circonstancielle de cause (introduite par « parce que »).'
      }
    ],
    memo: [
      '1 verbe conjugué = phrase simple ; 2+ verbes = phrase complexe.',
      'Juxtaposition (ponctuation) ; Coordination (mais, ou, et, donc, or, ni, car).',
      'Relative (après un nom) ; Complétive (après un verbe) ; Circonstancielle (temps, cause, but...).'
    ],
    lexicon: [
      { term: 'Antécédent', def: 'Nom ou pronom placé avant un pronom relatif et repris par celui-ci.' },
      { term: 'Proposition', def: 'Groupe de mots organisé autour d’un verbe conjugué.' }
    ]
  },
  {
    id: '5eme-fr-10-conjuguer',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Étude de la langue',
    chapter: 'Chapitre 10 : Conjuguer',
    title: 'Conjuguer : formes et valeurs des temps',
    description: 'Temps simples et temps composés de l’indicatif (présent, imparfait, passé simple, futur, passé composé, plus-que-parfait), valeurs d’emploi et introduction au subjonctif et conditionnel.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Conjugaison', 'Indicatif', 'Valeurs des temps', 'Conditionnel', 'Subjonctif'],
    objectives: [
      'Conjuguer correctement les verbes des trois groupes aux temps simples et composés de l’indicatif.',
      'Maîtriser les valeurs d’emploi du présent, de l’imparfait, du passé simple et des temps composés (antériorité).',
      'Employer le conditionnel présent et le subjonctif présent dans des contextes simples.'
    ],
    prerequisites: [
      'Connaître les terminaisons de base du présent, de l’imparfait et du futur.',
      'Distinguer les trois groupes de verbes.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Temps simples et temps composés : l’antériorité',
        paragraphs: [
          'À chaque temps simple de l’indicatif correspond un temps composé formé avec l’auxiliaire « avoir » ou « être » conjugué à ce temps simple, suivi du participe passé : présent → passé composé ; imparfait → plus-que-parfait ; futur simple → futur antérieur.',
          'Le temps composé exprime une action achevée ou antérieure à celle du temps simple correspondant.'
        ],
        table: {
          headers: ['Temps simple', 'Temps composé correspondant', 'Exemple (finir)'],
          rows: [
            ['Présent', 'Passé composé', 'je finis → j’ai fini'],
            ['Imparfait', 'Plus-que-parfait', 'je finissais → j’avais fini'],
            ['Futur simple', 'Futur antérieur', 'je finirai → j’aurai fini'],
            ['Passé simple', 'Passé antérieur', 'je finis → j’eus fini']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Valeurs des principaux temps de l’indicatif',
        paragraphs: [
          'Un même temps peut exprimer plusieurs nuances selon le contexte : on parle des valeurs du temps.',
          'Le présent exprime l’actualité, l’habitude ou une vérité générale (« L’eau bout à 100 °C »). Dans un récit au passé, l’imparfait sert pour la description, la durée ou l’habitude, tandis que le passé simple marque les actions brèves et successives de premier plan.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Ne pas confondre futur (-ai) et conditionnel (-ais)',
            body: 'À la 1re personne du singulier : « Je chanterai » (futur : action certaine) se termine par -ai ; « Je chanterais » (conditionnel : souhait, hypothèse) se termine par -ais !'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Conditionnel présent et subjonctif présent',
        paragraphs: [
          'Le conditionnel présent (radical du futur + terminaisons de l’imparfait : -ais, -ais, -ait, -ions, -iez, -aient) exprime un fait soumis à une condition (« Si j’avais le temps, je lirais plus »), un souhait ou une demande polie (« Pourriez-vous m’aider ? »).',
          'Le subjonctif présent (toujours précédé de « que », terminaisons -e, -es, -e, -ions, -iez, -ent pour la majorité des verbes) exprime un ordre, un souhait ou une nécessité après des verbes comme vouloir, falloir, craindre : « Il faut que tu viennes. »'
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Quel temps composé correspond à l’imparfait ?',
        options: ['Le passé composé', 'Le plus-que-parfait', 'Le futur antérieur', 'Le passé simple'],
        correctIndex: 1,
        explanation: 'Le plus-que-parfait est formé de l’auxiliaire à l’imparfait + participe passé.'
      },
      {
        id: 'q2',
        question: 'Dans « La Terre tourne autour du Soleil », quelle est la valeur du présent ?',
        options: ['Présent d’actualité', 'Présent de vérité générale', 'Présent de narration', 'Futur proche'],
        correctIndex: 1,
        explanation: 'C’est une loi scientifique toujours vraie : présent de vérité générale.'
      },
      {
        id: 'q3',
        question: 'Compléter : « Si nous partions tôt, nous ... avant midi. »',
        options: ['arriverons', 'arriverions', 'arrivons', 'étions arrivés'],
        correctIndex: 1,
        explanation: 'Avec « Si + imparfait », la principale se met au conditionnel présent : « arriverions ».'
      },
      {
        id: 'q4',
        question: 'Quelle phrase est correctement conjuguée au subjonctif présent ?',
        options: ['Il faut que tu fais ton devoir.', 'Il faut que tu fasses ton devoir.', 'Il faut que tu feras ton devoir.', 'Il faut que tu faisais ton devoir.'],
        correctIndex: 1,
        explanation: 'Après « Il faut que », on emploie le subjonctif : « que tu fasses ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Conjuguer aux temps simples et composés',
        statement: 'Mettre le verbe « partir » à la 3e personne du pluriel au passé simple, au passé composé, au plus-que-parfait et au futur antérieur.',
        solution: 'Passé simple : ils partirent.\nPassé composé : ils sont partis.\nPlus-que-parfait : ils étaient partis.\nFutur antérieur : ils seront partis.'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Identifier les valeurs des temps',
        statement: 'Donner la valeur du temps en italique : 1) Chaque matin, Moussa « prenait » le bus. 2) Tout à coup, le téléphone « sonna ». 3) « Pourriez »-vous fermer la porte ?',
        solution: '1) Imparfait d’habitude.\n2) Passé simple d’action soudaine (premier plan).\n3) Conditionnel de politesse.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Subjonctif après « Il faut que »',
        statement: 'Compléter au subjonctif présent : 1) Il faut que nous (être) à l’heure. 2) Je souhaite que tu (avoir) confiance. 3) Le maître veut que vous (finir) ce travail.',
        solution: '1) que nous soyons.\n2) que tu aies.\n3) que vous finissiez.'
      }
    ],
    memo: [
      'Temps composé = auxiliaire au temps simple correspondant + participe passé.',
      'Récit au passé : imparfait (décor, habitude) / passé simple (actions soudaines).',
      'Conditionnel = radical du futur + terminaisons de l’imparfait (-ais...).'
    ],
    lexicon: [
      { term: 'Antériorité', def: 'Fait qu’une action se déroule avant une autre action.' },
      { term: 'Subjonctif', def: 'Mode verbal utilisé pour exprimer le souhait, la nécessité, le doute ou l’ordre.' }
    ]
  },
  {
    id: '5eme-fr-11-ecrire-sans-fautes',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Étude de la langue',
    chapter: 'Chapitre 11 : Écrire sans fautes',
    title: 'Écrire sans fautes : accords particuliers et homophones',
    description: 'Accord du participe passé avec être et avoir, accord de l’adjectif de couleur, pluriels particuliers et homophones grammaticaux fréquents (ces/ses, ce/se, leur/leurs, quel/quelle/qu’elle).',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Orthographe', 'Participe passé', 'Homophones', 'Accords'],
    objectives: [
      'Accorder correctement le participe passé employé avec « être » et avec « avoir ».',
      'Appliquer les règles d’accord des adjectifs de couleur et des pluriels particuliers (-ou, -al, -ail).',
      'Distinguer les principaux homophones grammaticaux dans une dictée ou une rédaction.'
    ],
    prerequisites: [
      'Identifier le sujet et le COD dans une phrase.',
      'Savoir distinguer un nom, un verbe et un déterminant.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Accord du participe passé (être et avoir)',
        paragraphs: [
          'Employé avec l’auxiliaire « être », le participe passé s’accorde toujours en genre et en nombre avec le sujet : « Les filles sont arrivées tôt. »',
          'Employé avec l’auxiliaire « avoir », le participe passé ne s’accorde jamais avec le sujet ! Il s’accorde uniquement avec le COD si celui-ci est placé AVANT le verbe.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Le test du COD avant le verbe',
            body: '« J’ai lu ces lettres » → COD « ces lettres » après le verbe → « lu » invariable.\n« Les lettres que j’ai lues » → COD « que » (= les lettres) placé avant → « lues » (fém. plur.).'
          }
        ]
      },
      {
        id: 'sec-2',
        title: '2. Accords particuliers : couleurs et pluriels',
        paragraphs: [
          'Un adjectif de couleur simple s’accorde (« des robes bleues »), mais il reste invariable s’il vient d’un nom de fruit, fleur ou pierre (orange, marron, turquoise) ou s’il est composé de deux mots (« des yeux bleu clair »). Exceptions qui s’accordent : rose, mauve, pourpre, écarlate.',
          'Les noms en -ou prennent -s, sauf 7 exceptions en -oux (bijou, caillou, chou, genou, hibou, joujou, pou). Les noms en -al font -aux sauf bal, carnaval, chacal, festival, régal, récital.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Les homophones grammaticaux clés',
        paragraphs: [
          'Pour ne pas confondre deux mots qui se prononcent pareil, on utilise un remplacement grammatical simple.'
        ],
        table: {
          headers: ['Homophones', 'Astuce de vérification', 'Exemple'],
          rows: [
            ['ces / ses', 'ces = ceux-là (démonstratif) ; ses = les siens (possessif)', 'Il range « ses » cahiers. Regarde « ces » nuages.'],
            ['ce / se', 'ce + nom (ou c’est) ; se + verbe pronominal', '« Ce » conte est beau. Il « se » lève.'],
            ['leur / leurs', 'leur + verbe = invariable ; leur(s) + nom = s’accorde', 'Je « leur » parle. Ils prennent « leurs » sacs.'],
            ['quel(s) / quelle(s) / qu’elle(s)', 'qu’elle = que + elle (remplaçable par « qu’il »)', '« Quelle » joie ! Je crois « qu’elle » vient.']
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Compléter : « Les mangues que nous avons ... étaient sucrées. »',
        options: ['acheté', 'achetée', 'achetés', 'achetées'],
        correctIndex: 3,
        explanation: 'Avec « avoir », le COD « que » (= les mangues, fém. plur.) est placé avant le verbe : « achetées ».'
      },
      {
        id: 'q2',
        question: 'Lequel de ces groupes est correctement accordé ?',
        options: ['des chemises oranges', 'des chemises orange', 'des yeux bleus clairs', 'des cahiers marrons'],
        correctIndex: 1,
        explanation: '« orange » et « marron » viennent de noms de fruits et restent invariables ; un adjectif composé (« bleu clair ») est aussi invariable.'
      },
      {
        id: 'q3',
        question: 'Compléter : « Les élèves ont posé ... cartables avant de ... mettre en rang. »',
        options: ['leur / ce', 'leurs / se', 'leurs / ce', 'leur / se'],
        correctIndex: 1,
        explanation: 'Plusieurs cartables → « leurs » ; devant le verbe « mettre » (pronominal) → « se ».'
      },
      {
        id: 'q4',
        question: 'Compléter : « Je sais ... est prête pour le contrôle. »',
        options: ['quelle', 'qu’elle', 'quel', 'quels'],
        correctIndex: 1,
        explanation: 'On peut remplacer par « qu’il » (« Je sais qu’il est prêt ») → « qu’elle ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Accorder les participes passés',
        statement: 'Accorder si nécessaire : 1) Elles sont (partir) à l’aube. 2) Les fleurs qu’il a (cueillir) sont fraîches. 3) Nous avons (terminer) nos devoirs.',
        solution: '1) parties (auxiliaire être → accord avec « Elles »).\n2) cueillies (auxiliaire avoir + COD « que » = les fleurs avant le verbe).\n3) terminé (COD « nos devoirs » placé après).'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Choisir le bon homophone',
        statement: 'Compléter : « ... enfants aiment écouter ... histoires, car ... légendes ... apprennent le courage. » (ces/ses ; leur/leurs).',
        solution: '« Ces » enfants aiment écouter « ses » (ou « ces ») histoires, car « ces » légendes « leur » (pronom devant verbe, invariable) apprennent le courage.'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Pluriels et couleurs',
        statement: 'Mettre au pluriel : un caillou gris ; une robe marron ; un festival local.',
        solution: 'des cailloux gris ; des robes marron (invariable) ; des festivals locaux.'
      }
    ],
    memo: [
      'Être → accord avec le sujet ; Avoir → accord avec le COD uniquement s’il est avant.',
      'Couleurs issues de noms (orange, marron) et composées (bleu foncé) = invariables.',
      'leur + verbe = invariable ; qu’elle = remplaçable par qu’il.'
    ],
    lexicon: [
      { term: 'Homophones', def: 'Mots qui se prononcent de la même façon mais ont une orthographe et un sens différents.' },
      { term: 'Participe passé', def: 'Forme verbale utilisée avec un auxiliaire pour former les temps composés ou la voix passive.' }
    ]
  },
  {
    id: '5eme-fr-12-mots-style',
    isDemo: false,
    status: 'terminée',
    classId: '5eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Étude de la langue',
    chapter: 'Chapitre 12 : Les mots et le style',
    title: 'Les mots et le style',
    description: 'Registres de langue (familier, courant, soutenu), formation et sens des mots (synonymes, antonymes, champ lexical, sens propre et figuré) et principales figures de style.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/5eme/francais',
    tags: ['Vocabulaire', 'Registres de langue', 'Champ lexical', 'Figures de style'],
    objectives: [
      'Adapter le registre de langue (familier, courant, soutenu) à la situation de communication.',
      'Distinguer sens propre et sens figuré, synonymes, antonymes et champs lexicaux.',
      'Reconnaître et utiliser les figures de style essentielles (comparaison, métaphore, personnification, hyperbole).'
    ],
    prerequisites: [
      'Savoir utiliser un dictionnaire.',
      'Avoir découvert la comparaison et la métaphore en description.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les trois registres de langue',
        paragraphs: [
          'On ne parle pas de la même manière à un camarade dans la cour, à un commerçant ou au directeur d’un établissement. On adapte son vocabulaire et sa syntaxe selon trois registres.',
          'Le registre familier s’emploie à l’oral entre proches ; le registre courant est la langue neutre et correcte de tous les jours ; le registre soutenu utilise un vocabulaire recherché et une syntaxe soignée (discours officiels, littérature).'
        ],
        table: {
          headers: ['Familier', 'Courant', 'Soutenu'],
          rows: [
            ['un bouquin', 'un livre', 'un ouvrage'],
            ['avoir la trouille', 'avoir peur', 'éprouver de l’effroi'],
            ['Tu viens ?', 'Est-ce que tu viens ?', 'Viendras-tu ?']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Sens des mots et champ lexical',
        paragraphs: [
          'Un mot peut avoir un sens propre (son sens premier, concret) et un sens figuré (imagé) : « dévorer un fruit » (propre) / « dévorer un roman » (figuré = lire avec passion).',
          'Un champ lexical regroupe tous les mots (noms, verbes, adjectifs) qui se rapportent à un même thème dans un texte (par exemple le champ lexical de la mer : vagues, pirogue, écume, naviguer, salé).'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Synonymes et antonymes',
            body: 'Deux synonymes ont un sens voisin (courageux / brave) ; deux antonymes ont un sens contraire (courageux / lâche). Ils appartiennent toujours à la même classe grammaticale.'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Récapitulatif des figures de style en 5ème',
        paragraphs: [
          'Les figures de style enrichissent l’expression écrite et orale en créant des images ou en mettant une idée en valeur.',
          'En 5ème, il faut savoir reconnaître et produire la comparaison, la métaphore, la personnification et l’hyperbole.'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'Boîte à outils stylistique',
            body: '• Comparaison : « fort comme un lion » (avec outil).\n• Métaphore : « ce lion sur le terrain » (sans outil).\n• Personnification : « le soleil souriait à la ville ».\n• Hyperbole : « je t’ai appelé mille fois ! » (exagération).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'À quel registre appartient la phrase : « J’ai paumé mes clés » ?',
        options: ['Soutenu', 'Courant', 'Familier', 'Poétique'],
        correctIndex: 2,
        explanation: 'Le verbe « paumer » (pour « perdre ») appartient au registre familier.'
      },
      {
        id: 'q2',
        question: 'Dans « Il a un cœur d’or », l’expression est employée au :',
        options: ['Sens propre', 'Sens figuré', 'Registre familier', 'Temps composé'],
        correctIndex: 1,
        explanation: 'Un cœur n’est pas réellement en métal : « d’or » signifie ici « très généreux » (sens figuré).'
      },
      {
        id: 'q3',
        question: '« Cartable, tableau, cahier, réciter, élève » forment :',
        options: ['Une famille de mots', 'Un champ lexical (de l’école)', 'Des antonymes', 'Des homophones'],
        correctIndex: 1,
        explanation: 'Ces mots de natures variées renvoient tous au thème de l’école : c’est un champ lexical.'
      },
      {
        id: 'q4',
        question: 'Quel est l’antonyme de l’adjectif « généreux » ?',
        options: ['Générosité', 'Avare', 'Bienveillant', 'Donner'],
        correctIndex: 1,
        explanation: 'L’antonyme d’un adjectif doit être un adjectif de sens opposé : « avare ».'
      }
    ],
    exercises: [
      {
        id: 'ex1',
        title: 'Exercice 1 : Changer de registre de langue',
        statement: 'Traduire cette phrase familière en registre courant puis soutenu : « Mon pote a eu une sacrée frousse devant le gros chien. »',
        solution: 'Courant : « Mon ami a eu très peur devant le gros chien. »\nSoutenu : « Mon compagnon a éprouvé une vive frayeur face à cet imposant molosse. »'
      },
      {
        id: 'ex2',
        title: 'Exercice 2 : Sens propre et sens figuré',
        statement: 'Pour le verbe « briser », écrire une phrase au sens propre et une phrase au sens figuré.',
        solution: 'Sens propre : « Le vent violent a brisé une branche du manguier. »\nSens figuré : « Cette mauvaise nouvelle lui a brisé le cœur. »'
      },
      {
        id: 'ex3',
        title: 'Exercice 3 : Champ lexical et figures de style',
        statement: 'Trouver 5 mots du champ lexical du voyage, puis rédiger une phrase contenant une personnification de la route.',
        solution: 'Champ lexical : valise, gare, horizon, partir, trajet.\nPersonnification : « La longue route semblait nous appeler vers les collines lointaines. »'
      }
    ],
    memo: [
      '3 registres : familier (entre amis), courant (neutre), soutenu (recherché).',
      'Sens propre (concret) vs sens figuré (imagé).',
      'Champ lexical = ensemble de mots autour d’un même thème.'
    ],
    lexicon: [
      { term: 'Champ lexical', def: 'Ensemble des mots d’un texte qui renvoient à une même idée ou un même thème.' },
      { term: 'Antonyme', def: 'Mot de même nature grammaticale ayant un sens opposé à un autre mot.' }
    ]
  }
];
