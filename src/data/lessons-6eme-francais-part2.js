/**
 * 6ème Français — Lots 3 & 4 (Leçons 7 à 12).
 * Rédaction originale Daraji · Progression alignée sur Sama Cours
 * (https://samacours.com/programmes/6eme/francais).
 */

export const LESSONS_6EME_FRANCAIS_PART2 = [
  /* ============================================================================
   * LOT 3 — Leçons 7 à 9
   * ============================================================================ */
  {
    id: '6eme-fr-07-fables-theatre',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Poésie, fables et théâtre',
    chapter: 'Partie 2 · Leçon 7',
    title: 'Fables, proverbes, devinettes et premières scènes de théâtre',
    description: 'Morale de la fable, sagesse des proverbes et devinettes, répliques, didascalies et écriture d’une courte scène.',
    duration: 'Non précisée (6 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'theatre', 'fables'],
    objectives: [
      'Comprendre la structure d’une fable (récit court + morale) et le sens d’un proverbe ou d’une devinette.',
      'Identifier les éléments d’un texte de théâtre : personnages, répliques et didascalies.',
      'Écrire une courte scène de théâtre dialoguée.'
    ],
    prerequisites: [
      'Savoir lire un dialogue et distinguer prose et vers (Leçon 6).'
    ],
    sections: [
      {
        id: 'sec-6f7-fables',
        title: '1. Fables, proverbes et devinettes',
        paragraphs: [
          'La fable est un court récit (en vers ou en prose) mettant souvent en scène des animaux qui agissent comme des humains pour donner une leçon de vie appelée morale (ex. « La patience vient toujours à bout de la ruse »).',
          'Les proverbes résument une sagesse populaire en une phrase brève (« Petit à petit, l’oiseau fait son nid »), tandis que les devinettes jouent sur l’imagination et le vocabulaire pour faire réfléchir l’auditoire.'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Le texte de théâtre',
            body: 'Une pièce de théâtre est faite pour être jouée sur une scène devant un public. Le texte ne contient pas de narrateur : on y trouve :\n• le nom du personnage qui parle ;\n• ses paroles appelées répliques ;\n• des indications scéniques en italique appelées didascalies (gestes, ton, décor, déplacements).'
          }
        ]
      },
      {
        id: 'sec-6f7-scene',
        title: '2. Exemple de courte scène de théâtre',
        paragraphs: [
          'Observe comment les didascalies ne doivent jamais être lues à voix haute par les acteurs : elles leur indiquent comment jouer.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Extrait théâtral original',
            body: 'Scène 1 — Dans la cour du collège.\nFATOU (cherchant dans son cartable, inquiète) : Où ai-je mis mon cahier d’exercices ?\nMOUSSA (souriant, lui tendant un cahier bleu) : Ne cherche plus ! Tu l’avais laissé sur le banc près de la cantine.\nFATOU (soulagée) : Merci beaucoup, Moussa ! Tu me sauves la mise avant le cours.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6f7-1',
        question: 'Comment appelle-t-on les indications en italique qui précisent les gestes ou le décor au théâtre ?',
        options: ['Les répliques', 'Les didascalies', 'Les strophes'],
        correctIndex: 1,
        explanation: 'Les didascalies renseignent les acteurs et le metteur en scène sur le jeu, les gestes et le décor.'
      },
      {
        id: 'q-6f7-2',
        question: 'Quel est le but principal d’une fable ?',
        options: [
          'Donner une leçon de morale à travers une histoire courte',
          'Indiquer la date d’un événement historique',
          'Expliquer une formule géométrique'
        ],
        correctIndex: 0,
        explanation: 'Une fable associe un récit plaisant (souvent avec des animaux) et une morale.'
      },
      {
        id: 'q-6f7-3',
        question: 'Que signifie le proverbe « Qui veut voyager loin ménage sa monture » ?',
        options: [
          'Il faut avancer à un rythme raisonnable pour tenir dans la durée',
          'Il ne faut jamais voyager',
          'Il faut courir le plus vite possible dès le départ'
        ],
        correctIndex: 0,
        explanation: 'Ce proverbe conseille la prudence et la régularité dans l’effort.'
      },
      {
        id: 'q-6f7-4',
        question: 'Au théâtre, lorsqu’un acteur parle seul sur scène pour exprimer ses pensées, on appelle cela :',
        options: ['Un monologue', 'Une rime croisée', 'Un post-scriptum'],
        correctIndex: 0,
        explanation: 'Un monologue est une longue réplique prononcée par un personnage seul sur scène.'
      }
    ],
    exercises: [
      {
        id: 'ex-6f7-1',
        title: 'Exercice 1 (Niveau 1 — Repérer répliques et didascalies)',
        statement: 'Dans l’extrait suivant, relève une didascalie et une réplique :\n« SAMBA (à voix basse, regardant vers la porte) : Le principal arrive, rangeons vite nos affaires ! »',
        solution: '• Didascalie : « (à voix basse, regardant vers la porte) ».\n• Réplique : « Le principal arrive, rangeons vite nos affaires ! ».'
      },
      {
        id: 'ex-6f7-2',
        title: 'Exercice 2 (Niveau 2 — Devinettes et proverbes)',
        statement: 'Trouve la réponse à cette devinette : « Je n’ai pas de bouche mais je parle toutes les langues du monde quand on m’ouvre. Qui suis-je ? »',
        solution: 'Un livre !'
      },
      {
        id: 'ex-6f7-3',
        title: 'Exercice 3 (Niveau 3 — Production écrite : écrire une courte scène)',
        statement: 'Écris une courte scène de théâtre (4 à 6 répliques) entre deux camarades qui préparent un exposé en bibliothèque. Ajoute au moins deux didascalies.',
        solution: 'Vérifier : noms des personnages en majuscules suivis de deux-points, didascalies entre parenthèses/italique indiquant le ton ou les gestes, dialogue vivant.'
      }
    ],
    memo: [
      'Fable = récit court + morale.',
      'Théâtre = noms des personnages + répliques + didascalies (non prononcées).'
    ],
    lexicon: [
      { term: 'Réplique', def: 'Paroles prononcées par un personnage de théâtre.' },
      { term: 'Didascalie', def: 'Indication donnée par l’auteur sur la mise en scène, les gestes ou le ton.' }
    ]
  },

  {
    id: '6eme-fr-08-phrase-groupe-nominal',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Étude de la langue',
    chapter: 'Partie 3 · Leçon 8',
    title: 'La phrase simple et le groupe nominal',
    description: 'Types et formes de phrases, groupe nominal (déterminant, nom, adjectif), pronoms personnels et constituants de la phrase.',
    duration: 'Non précisée (6 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'grammaire'],
    objectives: [
      'Distinguer les types de phrases (déclarative, interrogative, injonctive/impérative, exclamative) et les formes (affirmative, négative).',
      'Repérer le groupe nominal sujet (GNS) et le groupe verbal (GV) dans une phrase simple.',
      'Identifier le nom noyau, les déterminants, les adjectifs qualificatifs et les pronoms personnels.'
    ],
    prerequisites: [
      'Savoir reconnaître une phrase (majuscule au début, point à la fin, sens complet).'
    ],
    sections: [
      {
        id: 'sec-6f8-types',
        title: '1. Types et formes de phrases',
        paragraphs: [
          'Une phrase simple contient un seul verbe conjugué. On la classe selon l’intention de celui qui parle (le type) et selon la présence ou non d’une négation (la forme).'
        ],
        table: {
          headers: ['Type de phrase', 'Rôle et ponctuation', 'Exemple'],
          rows: [
            ['Déclarative', 'Donne une information (.)', 'Les élèves préparent leur contrôle.'],
            ['Interrogative', 'Pose une question (?)', 'Avez-vous relu la leçon ?'],
            ['Injonctive (impérative)', 'Donne un ordre ou un conseil (. ou !)', 'Écoute attentivement la consigne.'],
            ['Exclamative', 'Exprime une émotion vive (!)', 'Quelle belle réussite !']
          ]
        },
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Forme affirmative et forme négative',
            body: 'Chaque type de phrase peut être à la forme affirmative (« Il vient ») ou à la forme négative grâce à une locution de négation encadrant le verbe : ne… pas, ne… jamais, ne… plus, ne… rien (« Il ne vient pas »).'
          }
        ]
      },
      {
        id: 'sec-6f8-gn',
        title: '2. Le groupe nominal (GN) et ses constituants',
        paragraphs: [
          'Une phrase simple se découpe en deux grands blocs : le groupe nominal sujet (GNS, qui fait l’action ou dont on parle) et le groupe verbal (GV, le verbe et ses compléments). Dans la phrase « Le jeune élève attentif lit un livre passionnant », « Le jeune élève attentif » est un groupe nominal dont le mot principal (noyau) est le nom « élève ».',
          'Pour enrichir un groupe nominal minimal (Déterminant + Nom), on ajoute des expansions : un adjectif qualificatif (« un grand cahier ») ou un complément du nom introduit par une préposition (« un cahier de mathématiques »).'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Composition du groupe nominal',
            body: '• Groupe nominal minimal = Déterminant + Nom (ex. « un livre », « cette école »).\n• Groupe nominal étendu = Déterminant + Nom + Adjectif(s) ou complément du nom (ex. « un grand livre d’histoire »).\n• Le pronom personnel (je, tu, il, elle, nous, vous, ils, elles, le, la, lui…) remplace souvent un GN pour éviter les répétitions.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'À la forme négative, à l’oral on oublie parfois « ne » ou « n’ », mais à l’écrit il est OBLIGATOIRE : on écrit « Il ne vient pas » (jamais « Il vient pas »).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6f8-1',
        question: 'De quel type est la phrase : « Rangez vos cahiers avant de sortir. » ?',
        options: ['Déclarative', 'Interrogative', 'Injonctive (impérative)'],
        correctIndex: 2,
        explanation: 'Elle donne un ordre avec un verbe à l’impératif : c’est une phrase injonctive.'
      },
      {
        id: 'q-6f8-2',
        question: 'Quel est le nom noyau dans le groupe nominal « cette jolie mangue bien mûre » ?',
        options: ['jolie', 'mangue', 'cette'],
        correctIndex: 1,
        explanation: '« Mangue » est le nom principal (noyau) ; « cette » est le déterminant et « jolie / mûre » sont des adjectifs.'
      },
      {
        id: 'q-6f8-3',
        question: 'Mettez à la forme négative : « Awa oublie toujours son stylo. »',
        options: [
          'Awa n’oublie jamais son stylo.',
          'Awa n’oublie toujours pas son stylo.',
          'Awa oublie pas son stylo.'
        ],
        correctIndex: 0,
        explanation: 'Le contraire de « toujours » à la forme négative est « ne… jamais ».'
      },
      {
        id: 'q-6f8-4',
        question: 'Dans « Les élèves écoutent le cours ; ils prennent des notes », quel mot est un pronom personnel ?',
        options: ['cours', 'ils', 'notes'],
        correctIndex: 1,
        explanation: '« Ils » est un pronom personnel qui reprend le GN « Les élèves ».'
      }
    ],
    exercises: [
      {
        id: 'ex-6f8-1',
        title: 'Exercice 1 (Niveau 1 — Types et formes)',
        statement: 'Indique le type et la forme de chaque phrase :\na) « Ne traverse jamais sans regarder ! »\nb) « Quelle chance nous avons ! »\nc) « Viens-tu au stade demain ? »',
        solution: 'a) Type injonctif, forme négative.\nb) Type exclamatif, forme affirmative.\nc) Type interrogatif, forme affirmative.'
      },
      {
        id: 'ex-6f8-2',
        title: 'Exercice 2 (Niveau 2 — Analyser un GN)',
        statement: 'Dans la phrase « Mon petit frère courageux prépare son cartable neuf », relève les deux groupes nominaux et souligne le nom noyau de chacun.',
        solution: '1) « Mon petit frère courageux » (noyau : frère).\n2) « son cartable neuf » (noyau : cartable).'
      },
      {
        id: 'ex-6f8-3',
        title: 'Exercice 3 (Niveau 3 — Éviter les répétitions)',
        statement: 'Remplace les groupes nominaux répétés par des pronoms personnels : « Fatou prend sa règle. Fatou prête sa règle à Moussa. »',
        solution: '« Fatou prend sa règle. Elle la prête à Moussa. »'
      }
    ],
    memo: [
      '4 types de phrases : déclarative (.), interrogative (?), injonctive (. / !), exclamative (!).',
      'GN = Déterminant + Nom (+ expansions). Le pronom remplace le GN.'
    ],
    lexicon: [
      { term: 'Phrase simple', def: 'Phrase qui ne contient qu’un seul verbe conjugué.' },
      { term: 'Déterminant', def: 'Petit mot placé devant le nom (le, un, mon, ce, trois…) qui indique le genre et le nombre.' }
    ]
  },

  {
    id: '6eme-fr-09-verbe-complements',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Étude de la langue',
    chapter: 'Partie 3 · Leçon 9',
    title: 'Le verbe et ses compléments, relier les phrases',
    description: 'Verbes d’action et d’état, attribut du sujet, COD, COI, compléments circonstanciels, juxtaposition et coordination.',
    duration: 'Non précisée (6 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'grammaire'],
    objectives: [
      'Distinguer un verbe d’action d’un verbe d’état (être, paraître, sembler, devenir, rester…).',
      'Identifier l’attribut du sujet, le COD et le COI.',
      'Repérer les compléments circonstanciels de temps et de lieu (déplaçables et supprimables).',
      'Relier deux propositions par juxtaposition (virgule, point-virgule) ou coordination (mais, ou, et, donc, or, ni, car).'
    ],
    prerequisites: [
      'Savoir trouver le verbe conjugué et le sujet dans une phrase simple (Leçon 8).'
    ],
    sections: [
      {
        id: 'sec-6f9-comp',
        title: '1. Verbes d’action / d’état et compléments du verbe',
        paragraphs: [
          'Dans une phrase, le verbe est le noyau du groupe verbal. Un verbe d’action (courir, écrire, offrir) exprime ce que fait le sujet et peut être complété par un COD ou un COI. Un verbe d’état (être, sembler, paraître, devenir, rester, demeurer) exprime comment est le sujet et introduit un attribut du sujet.',
          'Les compléments essentiels (COD, COI) ne peuvent généralement ni être déplacés ni supprimés, contrairement aux compléments circonstanciels (temps, lieu) qui précisent le cadre de l’action.'
        ],
        table: {
          headers: ['Fonction', 'Comment la repérer ?', 'Exemple'],
          rows: [
            ['Attribut du sujet', 'Après un verbe d’état ; s’accorde avec le sujet', 'Ces élèves semblent **attentifs**.'],
            ['COD (Complément d’Objet Direct)', 'Répond à Qui ? ou Quoi ? directement après le verbe', 'Samba lit **un roman**.'],
            ['COI (Complément d’Objet Indirect)', 'Introduit par à ou de (À qui ? De quoi ?)', 'Il téléphone **à sa mère**.'],
            ['Complément circonstanciel (CC)', 'Temps (Quand ?) ou Lieu (Où ?) ; supprimable et déplaçable', '**Ce matin**, elle travaille **au calme**.']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Ne confonds pas COD et attribut du sujet ! Dans « Awa devient médecin », « médecin » suit le verbe d’état « devient » et désigne la même personne que « Awa » : c’est un attribut du sujet, pas un COD.'
          }
        ]
      },
      {
        id: 'sec-6f9-relier',
        title: '2. Relier deux phrases : juxtaposition et coordination',
        paragraphs: [
          'Pour éviter une suite de phrases trop courtes et hachées dans une rédaction, on relie deux propositions indépendantes soit par la ponctuation (juxtaposition), soit par un mot de liaison (coordination) qui exprime la cause, la conséquence, l’addition ou l’opposition.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Relier deux propositions',
            body: '• Juxtaposition : on relie deux propositions par une virgule (,), un point-virgule (;) ou deux-points (:).\n  Ex. : « Il pleut, je prends mon parapluie. »\n• Coordination : on utilise une conjonction de coordination (mais, ou, et, donc, or, ni, car).\n  Ex. : « Il pleut, donc je prends mon parapluie. »'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6f9-1',
        question: 'Dans « Le ciel devient sombre », quelle est la fonction de « sombre » ?',
        options: ['COD', 'Attribut du sujet', 'Complément circonstanciel de lieu'],
        correctIndex: 1,
        explanation: '« Devient » est un verbe d’état : « sombre » caractérise le sujet « Le ciel », c’est un attribut du sujet.'
      },
      {
        id: 'q-6f9-2',
        question: 'Dans « Fatou écrit une lettre à son cousin », quelle est la fonction de « une lettre » ?',
        options: ['COD', 'COI', 'Sujet'],
        correctIndex: 0,
        explanation: 'Fatou écrit QUOI ? « une lettre » (sans préposition) : c’est le COD.'
      },
      {
        id: 'q-6f9-3',
        question: 'Lequel de ces mots est une conjonction de coordination ?',
        options: ['Mais', 'Sur', 'Très'],
        correctIndex: 0,
        explanation: 'Les sept conjonctions de coordination sont : mais, ou, et, donc, or, ni, car.'
      },
      {
        id: 'q-6f9-4',
        question: 'Dans « À Saint-Louis, les pirogues rentrent le soir », « À Saint-Louis » est un :',
        options: ['COD', 'Complément circonstanciel de lieu', 'Attribut du sujet'],
        correctIndex: 1,
        explanation: 'Il répond à « Où ? » et peut être déplacé ou supprimé.'
      }
    ],
    exercises: [
      {
        id: 'ex-6f9-1',
        title: 'Exercice 1 (Niveau 1 — COD ou COI ?)',
        statement: 'Indique si le groupe en gras est COD ou COI :\na) Le professeur corrige **les copies**.\nb) Les élèves parlent **de leur projet**.',
        solution: 'a) « les copies » = COD (corrige QUOI ?).\nb) « de leur projet » = COI (parlent DE QUOI ?).'
      },
      {
        id: 'ex-6f9-2',
        title: 'Exercice 2 (Niveau 2 — Relier deux phrases)',
        statement: 'Relie ces deux phrases par coordination (choisis le mot logique parmi : car, mais, donc) :\n« Awa a bien révisé. Elle réussit son devoir. »',
        solution: '« Awa a bien révisé, donc elle réussit son devoir. » (ou « Elle réussit son devoir car elle a bien révisé. »).'
      },
      {
        id: 'ex-6f9-3',
        title: 'Exercice 3 (Niveau 3 — Déplacer les CC)',
        statement: 'Dans la phrase « Moussa joue au football dans la cour après les cours », relève les deux compléments circonstanciels et réécris la phrase en plaçant l’un d’eux au début.',
        solution: 'CC de lieu : « dans la cour » ; CC de temps : « après les cours ».\nRéécriture : « Après les cours, Moussa joue au football dans la cour. »'
      }
    ],
    memo: [
      'COD / COI : compléments essentiels du verbe (non supprimables).',
      'CC (temps, lieu…) : déplaçables et supprimables.',
      'Conjonctions de coordination : mais, ou, et, donc, or, ni, car.'
    ],
    lexicon: [
      { term: 'Verbe d’état', def: 'Verbe qui relie le sujet à une qualité ou un état (être, paraître, sembler, devenir, rester…).' },
      { term: 'Coordination', def: 'Liaison de mots ou de propositions à l’aide d’une conjonction de coordination.' }
    ]
  },

  /* ============================================================================
   * LOT 4 — Leçons 10 à 12
   * ============================================================================ */
  {
    id: '6eme-fr-10-conjugaison-temps',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Étude de la langue',
    chapter: 'Partie 3 · Leçon 10',
    title: 'Conjuguer : groupes, modes et temps',
    description: 'Les 3 groupes de verbes, auxiliaires être et avoir, temps de l’indicatif, impératif, conditionnel et subjonctif présents.',
    duration: 'Non précisée (6 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'conjugaison'],
    objectives: [
      'Classer un verbe dans son groupe (1er, 2e, 3e) et connaître les auxiliaires être et avoir.',
      'Conjuguer les verbes usuels aux principaux temps de l’indicatif (présent, imparfait, futur simple, passé simple, passé composé).',
      'Reconnaître et employer l’impératif présent, le conditionnel présent et le subjonctif présent dans des phrases simples.'
    ],
    prerequisites: [
      'Savoir repérer le verbe dans une phrase et trouver son infinitif.'
    ],
    sections: [
      {
        id: 'sec-6f10-groupes',
        title: '1. Les trois groupes de verbes et les auxiliaires',
        paragraphs: [
          'Pour savoir conjuguer un verbe, on regarde d’abord son infinitif et sa terminaison :'
        ],
        table: {
          headers: ['Groupe', 'Reconnaissance à l’infinitif', 'Exemples'],
          rows: [
            ['1er groupe', 'Infinitif en -er (sauf aller)', 'parler, chanter, travailler, manger'],
            ['2e groupe', 'Infinitif en -ir et participe présent en -issant (nous -issons)', 'finir (nous finissons), choisir, réussir'],
            ['3e groupe', 'Tous les autres verbes (en -ir sans -issons, -oir, -re, plus aller)', 'partir, venir, voir, prendre, faire, aller']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Attention — Piège classique du 2e et du 3e groupe',
            body: '« Partir » et « dormir » se terminent par -ir, mais on dit « nous partons » (pas *partissons) et « nous dormons » : ils appartiennent donc au 3e groupe !'
          }
        ]
      },
      {
        id: 'sec-6f10-modes',
        title: '2. Temps de l’indicatif et autres modes (impératif, conditionnel, subjonctif)',
        paragraphs: [
          'L’indicatif est le mode de la réalité et de la certitude : il situe l’action dans le présent (il lit), le passé (imparfait, passé composé, passé simple : il lisait, il a lu, il lut) ou le futur (futur simple : il lira).',
          'Pour ne pas se tromper en conjugaison, on repère d’abord le radical du verbe et l’auxiliaire utilisé aux temps composés (être ou avoir + participe passé).'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Valeurs des principaux modes',
            body: '• Impératif présent : ordre ou conseil, sans pronom sujet (« Finis ton devoir ! », « Écoutons ! » ; pas de -s à la 2e personne du singulier des verbes en -er : « Chante ! »).\n• Conditionnel présent : souhait, politesse ou fait soumis à une condition (« J’aimerais visiter Gorée. »).\n• Subjonctif présent : souhait, doute ou obligation après « il faut que » (« Il faut que tu viennes à l’heure. »).'
          },
          {
            type: 'exemple',
            title: 'Exemple comparé — Même verbe « chanter »',
            body: '• Indicatif présent : Tu chantes bien.\n• Impératif présent : Chante ! (sans -s)\n• Futur simple : Tu chanteras demain.\n• Conditionnel présent : Tu chanterais si tu avais le micro.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6f10-1',
        question: 'À quel groupe appartient le verbe « venir » ?',
        options: ['1er groupe', '2e groupe', '3e groupe'],
        correctIndex: 2,
        explanation: 'On dit « nous venons » (et non *venissons) : « venir » est du 3e groupe.'
      },
      {
        id: 'q-6f10-2',
        question: 'Quelle forme est correcte à l’impératif présent ?',
        options: ['Regardes le tableau !', 'Regarde le tableau !', 'Regardez-tu le tableau !'],
        correctIndex: 1,
        explanation: 'À l’impératif présent, les verbes du 1er groupe ne prennent pas de -s à la 2e personne du singulier : « Regarde ! ».'
      },
      {
        id: 'q-6f10-3',
        question: 'Dans « Il faut que nous soyons prêts », à quel mode est le verbe « soyons » ?',
        options: ['Indicatif présent', 'Subjonctif présent', 'Futur simple'],
        correctIndex: 1,
        explanation: 'Après « il faut que », le verbe est au subjonctif présent (« que nous soyons »).'
      },
      {
        id: 'q-6f10-4',
        question: 'Dans « Nous avons terminé l’exercice », « avons terminé » est conjugué au :',
        options: ['Passé composé', 'Imparfait', 'Plus-que-parfait'],
        correctIndex: 0,
        explanation: 'Auxiliaire avoir au présent (« avons ») + participe passé (« terminé ») = passé composé.'
      }
    ],
    exercises: [
      {
        id: 'ex-6f10-1',
        title: 'Exercice 1 (Niveau 1 — Classer par groupe)',
        statement: 'Indique le groupe de chaque verbe : réviser, aller, choisir, courir, prendre.',
        solution: '• 1er groupe : réviser.\n• 2e groupe : choisir (nous choisissons).\n• 3e groupe : aller, courir, prendre.'
      },
      {
        id: 'ex-6f10-2',
        title: 'Exercice 2 (Niveau 2 — Conjuguer aux temps de l’indicatif)',
        statement: 'Conjugue le verbe « réussir » avec « nous » : au présent, à l’imparfait, au futur simple et au passé composé.',
        solution: 'Présent : nous réussissons.\nImparfait : nous réussissions.\nFutur simple : nous réussirons.\nPassé composé : nous avons réussi.'
      },
      {
        id: 'ex-6f10-3',
        title: 'Exercice 3 (Niveau 3 — Impératif et politesse)',
        statement: '1) Mets au présent de l’impératif (2e personne du singulier) : « Tu ranges tes livres. »\n2) Réécris au conditionnel présent pour être plus poli : « Je veux un verre d’eau. »',
        solution: '1) « Range tes livres ! » (sans -s).\n2) « Je voudrais un verre d’eau. »'
      }
    ],
    memo: [
      '1er groupe (-er sauf aller) ; 2e groupe (-ir / -issons) ; 3e groupe (les autres + aller).',
      'Impératif : pas de pronom sujet ; pas de -s pour le 1er groupe à « tu » (Chante !).'
    ],
    lexicon: [
      { term: 'Auxiliaire', def: 'Verbe être ou avoir utilisé pour former les temps composés (ex. passé composé).' },
      { term: 'Mode', def: 'Manière dont le verbe présente l’action (fait réel = indicatif ; ordre = impératif ; possibilité = conditionnel).' }
    ]
  },

  {
    id: '6eme-fr-11-orthographe-accords',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Étude de la langue',
    chapter: 'Partie 3 · Leçon 11',
    title: 'Écrire sans fautes : accords, accents, ponctuation, homophones',
    description: 'Accords dans le GN et sujet-verbe, participe passé avec être et avoir, accents, ponctuation et homophones grammaticaux.',
    duration: 'Non précisée (6 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'orthographe'],
    objectives: [
      'Accorder sans faute les noms et les adjectifs dans le groupe nominal, et le verbe avec son sujet.',
      'Accorder le participe passé employé avec l’auxiliaire être (et connaître la règle de base avec avoir).',
      'Distinguer les homophones grammaticaux courants : a / à, et / est, son / sont, on / ont, ou / où, ce / se.'
    ],
    prerequisites: [
      'Savoir identifier le sujet, le verbe et le groupe nominal (Leçons 8 et 9).'
    ],
    sections: [
      {
        id: 'sec-6f11-accords',
        title: '1. Les accords essentiels dans le GN et avec le verbe',
        paragraphs: [
          'En français, les mots d’une même chaîne s’accordent en genre (masculin/féminin) et en nombre (singulier/pluriel). La relecture attentive d’une dictée ou d’une rédaction consiste d’abord à vérifier ces accords : tracer une flèche mentale du nom noyau vers ses adjectifs, puis du sujet vers son verbe.',
          'Quand le sujet est inversé ou séparé du verbe par un complément (« Les cahiers de ma petite sœur sont neufs »), on cherche toujours « Qui est-ce qui ? » pour ne pas accorder le verbe avec le mot le plus proche.'
        ],
        callouts: [
          {
            type: 'propriete',
            title: 'Règles d’or des accords',
            body: '• Dans le GN : le déterminant, le nom et l’adjectif portent la même marque de genre et de nombre (« des mangues sucrées »).\n• Sujet-verbe : le verbe s’accorde toujours avec son sujet, même si un pronom ou un complément est intercalé (« Les élèves de 6ème travaillent sérieusement »).\n• Participe passé : avec « être », il s’accorde avec le sujet (« Elles sont arrivées ») ; avec « avoir », il ne s’accorde JAMAIS avec le sujet (« Elles ont lu »).'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'N’écris jamais *« elles ont mangées » : avec l’auxiliaire avoir (« ont »), le participe passé ne s’accorde pas avec le sujet (« elles ») ! On écrit « elles ont mangé ».'
          }
        ]
      },,
      {
        id: 'sec-6f11-homophones',
        title: '2. Méthode pour distinguer les homophones grammaticaux',
        paragraphs: [
          'Les homophones se prononcent pareil mais s’écrivent différemment. Pour choisir la bonne orthographe, on utilise un test de remplacement très simple :'
        ],
        table: {
          headers: ['Homophones', 'Astuce de remplacement', 'Exemple'],
          rows: [
            ['a / à', 'Remplacer par « avait » → a ; sinon → à', 'Il a (avait) faim ; il va à (≠ avait) l’école.'],
            ['et / est', 'Remplacer par « était » → est ; par « et puis » → et', 'Le ciel est (était) bleu et (et puis) clair.'],
            ['son / sont', 'Remplacer par « étaient » → sont ; par « mon » → son', 'Ils sont (étaient) fiers de son (mon) travail.'],
            ['ou / où', 'Remplacer par « ou bien » → ou ; lieu/temps → où', 'Veux-tu du thé ou (ou bien) du jus ? La ville où je vis.']
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q-6f11-1',
        question: 'Quelle phrase est correctement orthographiée ?',
        options: [
          'Les petites filles sont parti tôt.',
          'Les petites filles sont parties tôt.',
          'Les petite filles sont partie tôt.'
        ],
        correctIndex: 1,
        explanation: 'Dans le GN : petites filles (féminin pluriel). Avec l’auxiliaire être, le participe passé s’accorde avec le sujet : parties (-es).'
      },
      {
        id: 'q-6f11-2',
        question: 'Complétez : « Moussa … pris … cahier … il révise … la maison. »',
        options: ['a / son / et / à', 'à / sont / est / a', 'a / sont / et / à'],
        correctIndex: 0,
        explanation: 'Moussa a (avait) pris son (mon) cahier et (et puis) il révise à (≠ avait) la maison.'
      },
      {
        id: 'q-6f11-3',
        question: 'Dans « Les oiseaux du jardin chantent le matin », pourquoi écrit-on « chantent » avec -nt ?',
        options: [
          'Parce que le sujet est « jardin »',
          'Parce que le sujet « Les oiseaux du jardin » est au pluriel',
          'Parce que c’est un adjectif'
        ],
        correctIndex: 1,
        explanation: 'Le noyau du sujet est « oiseaux » (3e personne du pluriel) → chantent.'
      },
      {
        id: 'q-6f11-4',
        question: 'Quelle est la bonne écriture : « Elles ont … leur devoir » ?',
        options: ['terminées', 'terminé', 'terminer'],
        correctIndex: 1,
        explanation: 'Avec l’auxiliaire avoir (« ont »), le participe passé ne s’accorde pas avec le sujet (« Elles ») : terminé.'
      }
    ],
    exercises: [
      {
        id: 'ex-6f11-1',
        title: 'Exercice 1 (Niveau 1 — Homophones)',
        statement: 'Complète avec a/à, et/est, son/sont :\n« Fatou … arrivée … l’heure. … sac … neuf … ses livres … bien rangés. »',
        solution: '« Fatou est arrivée à l’heure. Son sac est neuf et ses livres sont bien rangés. »'
      },
      {
        id: 'ex-6f11-2',
        title: 'Exercice 2 (Niveau 2 — Accords)',
        statement: 'Accorde les mots entre parenthèses :\n« Les (jeune) (élève) de la classe ont (préparé) une (joli) exposition ; elles sont très (fier) du résultat. »',
        solution: '« Les jeunes élèves de la classe ont préparé une jolie exposition ; elles sont très fières du résultat. »'
      },
      {
        id: 'ex-6f11-3',
        title: 'Exercice 3 (Niveau 3 — Chasse aux fautes)',
        statement: 'Corrige les 4 erreurs glissées dans ce texte :\n« Ce matin, les pêcheur sont partis sur la mer calme. Ils ont ramenés de gros poissons frais et il les vendent a la plage. »',
        solution: '1) pêcheurs (-s)\n2) ramené (avec avoir, pas d’accord avec le sujet « Ils »)\n3) ils (-s)\n4) à (préposition avec accent).'
      }
    ],
    memo: [
      'Avec être : accord du participe passé avec le sujet. Avec avoir : jamais d’accord avec le sujet.',
      'Toujours tester a/à (avait), et/est (était), son/sont (étaient), ou/où (ou bien).'
    ],
    lexicon: [
      { term: 'Homophones', def: 'Mots qui se prononcent de la même façon mais n’ont ni le même sens ni la même orthographe.' },
      { term: 'Participe passé', def: 'Forme du verbe utilisée après les auxiliaires être ou avoir (ex. fini, chanté, pris).' }
    ]
  },

  {
    id: '6eme-fr-12-formation-sens-mot',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Étude de la langue',
    chapter: 'Partie 3 · Leçon 12',
    title: 'Le mot : formation, sens et dictionnaire',
    description: 'Radical, préfixe, suffixe, famille de mots, champ lexical, synonymes, antonymes et lecture d’un article de dictionnaire.',
    duration: 'Non précisée (6 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'vocabulaire'],
    objectives: [
      'Décomposer un mot dérivé en préfixe + radical + suffixe.',
      'Distinguer une famille de mots (même radical) d’un champ lexical (même thème).',
      'Trouver des synonymes et des antonymes (contraires), et savoir utiliser un dictionnaire.'
    ],
    prerequisites: [
      'Connaître l’ordre alphabétique.'
    ],
    sections: [
      {
        id: 'sec-6f12-formation',
        title: '1. Formation des mots et familles de mots',
        paragraphs: [
          'Beaucoup de mots sont construits à partir d’un élément central porteur de sens : le radical. On peut lui ajouter un préfixe (placé devant) et/ou un suffixe (placé après).'
        ],
        formula: 're + lire = relire (préfixe + radical)   |   jardin + ier = jardinier (radical + suffixe)',
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Famille de mots vs Champ lexical',
            body: '• Une famille de mots rassemble tous les mots construits sur le même radical : terre, terrain, atterrir, enterrer, terrestre.\n• Un champ lexical rassemble tous les mots (noms, verbes, adjectifs) qui évoquent un même thème : pour le champ lexical de l’école, on trouve élève, cahier, réviser, tableau, studieux.'
          }
        ]
      },
      {
        id: 'sec-6f12-dico',
        title: '2. Sens des mots et utilisation du dictionnaire',
        paragraphs: [
          'Un mot peut avoir plusieurs sens selon le contexte (polysémie) : par exemple, « feuille » peut désigner la feuille d’un baobab ou une feuille de cahier. Un article de dictionnaire indique dans l’ordre : l’orthographe, la classe grammaticale (n.m., v., adj.), les différents sens numérotés et des exemples d’emploi.',
          'Pour enrichir son expression écrite, on cherche des synonymes (mots de sens proche) et des antonymes (mots de sens contraire), en veillant à ce qu’ils appartiennent toujours à la même classe grammaticale que le mot de départ.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Synonymes et antonymes',
            body: '• Synonymes (sens proche, même classe grammaticale) : courageux / brave ; rapide / véloce.\n• Antonymes (sens contraire) : courageux / peureux ; possible / impossible (souvent formé avec les préfixes in-, im-, dé-, mal-).'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: 'Ne confonds pas une famille de mots (mots qui ont le même radical ET un lien de sens, comme mer / marin / maritime) avec des mots qui se ressemblent seulement par le son (mer / mère / mercredi).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6f12-1',
        question: 'Dans le mot « invisible », quel est le préfixe ?',
        options: ['vis', 'in-', '-ible'],
        correctIndex: 1,
        explanation: 'in- est placé devant le radical « vis » (qui vient de voir) ; -ible est le suffixe.'
      },
      {
        id: 'q-6f12-2',
        question: 'Lequel de ces mots n’appartient PAS à la famille de « dent » ?',
        options: ['dentiste', 'dentifrice', 'danser'],
        correctIndex: 2,
        explanation: '« Danser » n’a ni le même radical ni le même sens que « dent ».'
      },
      {
        id: 'q-6f12-3',
        question: 'Quel ensemble forme le champ lexical de la mer ?',
        options: [
          'vague, pirogue, marée, salé, naviguer',
          'mer, amer, mercredi, merci',
          'cahier, stylo, règle, gomme'
        ],
        correctIndex: 0,
        explanation: 'Tous ces mots renvoient au thème de la mer.'
      },
      {
        id: 'q-6f12-4',
        question: 'L’abréviation « adj. » dans un dictionnaire signifie :',
        options: ['Adverbe', 'Adjectif', 'Adjuvant'],
        correctIndex: 1,
        explanation: '« adj. » indique que le mot est un adjectif.'
      }
    ],
    exercises: [
      {
        id: 'ex-6f12-1',
        title: 'Exercice 1 (Niveau 1 — Préfixe, radical, suffixe)',
        statement: 'Décompose les mots suivants : « rejouer », « lentement », « malheureux ».',
        solution: '• rejouer : préfixe re- + radical jou- + terminaison -er.\n• lentement : radical lent(e) + suffixe -ment.\n• malheureux : préfixe mal- + radical heur + suffixe -eux.'
      },
      {
        id: 'ex-6f12-2',
        title: 'Exercice 2 (Niveau 2 — Synonymes et antonymes)',
        statement: 'Donne un synonyme et un antonyme pour chacun de ces mots : « joyeux », « commencer ».',
        solution: '• joyeux : synonyme = heureux / gai ; antonyme = triste.\n• commencer : synonyme = débuter ; antonyme = terminer / finir.'
      },
      {
        id: 'ex-6f12-3',
        title: 'Exercice 3 (Niveau 3 — Champ lexical)',
        statement: 'Trouve au moins 5 mots (noms, verbes ou adjectifs) appartenant au champ lexical du voyage.',
        solution: 'Exemples : route, car, train, bagage, partir, arriver, paysage, lointain.'
      }
    ],
    memo: [
      'Mot dérivé = (préfixe) + radical + (suffixe).',
      'Famille de mots = même radical ; Champ lexical = même thème.'
    ],
    lexicon: [
      { term: 'Radical', def: 'Partie centrale d’un mot qui porte son sens de base.' },
      { term: 'Synonyme / Antonyme', def: 'Mot de sens proche / mot de sens contraire (de même classe grammaticale).' }
    ]
  }
];
