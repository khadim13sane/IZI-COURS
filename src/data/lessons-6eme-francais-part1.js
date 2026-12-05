/**
 * 6ème Français — Lots 1 & 2 (Leçons 1 à 6).
 * Rédaction originale Daraji · Progression alignée sur Sama Cours
 * (https://samacours.com/programmes/6eme/francais).
 */

export const LESSONS_6EME_FRANCAIS_PART1 = [
  /* ============================================================================
   * LOT 1 — Leçons 1 à 3
   * ============================================================================ */
  {
    id: '6eme-fr-01-communication-registres',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Communiquer, lire et écrire',
    chapter: 'Partie 1 · Leçon 1',
    title: 'Communiquer : la situation de communication et les registres de langue',
    description: 'Émetteur, récepteur, message, canal, code oral/écrit et choix du registre (familier, courant, soutenu).',
    duration: 'Non précisée (6 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'communication'],
    objectives: [
      'Identifier les éléments d’une situation de communication (émetteur, récepteur, message, canal, code, référent).',
      'Distinguer le code oral du code écrit.',
      'Reconnaître et employer les trois registres de langue : familier, courant et soutenu.',
      'Adapter sa façon de parler ou d’écrire à son interlocuteur (camarade, parent, professeur, principal).'
    ],
    prerequisites: [
      'Savoir lire un court dialogue et formuler une phrase simple.'
    ],
    sections: [
      {
        id: 'sec-6f1-sit',
        title: '1. La situation de communication : qui parle à qui ?',
        diagram: 'commSchema',
        paragraphs: [
          'Dans la cour du collège à Dakar, Moussa dit à son ami Ibrahima : « N’oublie pas ton cahier de maths cet après-midi ! ». À la même heure, le principal lit une note devant les élèves.',
          'Dans toute communication, on peut répondre à six questions précises qui forment la situation de communication.'
        ],
        table: {
          headers: ['Élément', 'Question à se poser', 'Exemple (Moussa et Ibrahima)'],
          rows: [
            ['Émetteur', 'Qui parle ou qui écrit ?', 'Moussa'],
            ['Récepteur (destinataire)', 'À qui s’adresse-t-on ?', 'Ibrahima'],
            ['Message', 'Qu’est-ce qui est dit ou écrit ?', '« N’oublie pas ton cahier… »'],
            ['Canal', 'Par quel moyen passe le message ?', 'L’air (la voix, à l’oral) ou le papier/écran (à l’écrit)'],
            ['Code', 'Quelle langue ou quel système ?', 'La langue française (code oral)'],
            ['Référent (contexte)', 'De quoi parle-t-on ? Où et quand ?', 'Le cahier de maths, dans la cour du collège']
          ]
        },
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Code oral et code écrit',
            body: 'À l’oral, on s’appuie sur la voix, les gestes et les expressions du visage. À l’écrit, le destinataire n’est pas en face de nous : il faut donc des phrases complètes, une ponctuation claire et une orthographe soignée.'
          }
        ]
      },
      {
        id: 'sec-6f1-reg',
        title: '2. Les trois registres (ou niveaux) de langue',
        paragraphs: [
          'On ne s’adresse pas de la même manière à son petit frère pendant la récréation et à la directrice du collège. On choisit le registre adapté :'
        ],
        table: {
          headers: ['Registre', 'Quand l’utiliser ?', 'Exemples'],
          rows: [
            ['Familier', 'Entre amis proches ou en famille à l’oral', '« Passe-moi vite ce bouquin ! » / « J’ai la flemme. »'],
            ['Courant', 'En classe, dans les devoirs, dans la vie de tous les jours', '« Prête-moi ce livre, s’il te plaît. » / « Je suis fatigué. »'],
            ['Soutenu', 'Lettre officielle, discours, texte littéraire', '« Auriez-vous l’obligeance de me prêter cet ouvrage ? »']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Attention — Erreur fréquente',
            body: 'Dans une rédaction ou une réponse de contrôle en classe, n’utilise pas le registre familier (« truc », « machin », « bouquin », suppression de « ne » dans « je sais pas ») : emploie le registre courant (ou soutenu).'
          },
          {
            type: 'exemple',
            title: 'Exemple résolu — Transformer un registre',
            body: 'Phrase familière : « Mon vieux, je pige rien à cet exo ! »\n• En registre courant : « Mon ami, je ne comprends pas cet exercice. »\n• En registre soutenu : « Cher camarade, cet exercice me demeure incompréhensible. »'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6f1-1',
        question: 'Dans « Le professeur explique la consigne aux élèves », qui est le récepteur ?',
        options: ['Le professeur', 'Les élèves', 'La consigne'],
        correctIndex: 1,
        explanation: 'Les élèves reçoivent le message : ils sont les récepteurs (destinataires).'
      },
      {
        id: 'q-6f1-2',
        question: 'À quel registre appartient la phrase : « Ce gosse a paumé ses godasses » ?',
        options: ['Familier', 'Courant', 'Soutenu'],
        correctIndex: 0,
        explanation: '« Gosse », « paumé » et « godasses » sont des mots du registre familier.'
      },
      {
        id: 'q-6f1-3',
        question: 'Quel registre faut-il employer dans un devoir de français ou un exposé en classe ?',
        options: ['Familier', 'Courant', 'Argotique'],
        correctIndex: 1,
        explanation: 'Le registre courant est la norme attendue dans les travaux scolaires.'
      },
      {
        id: 'q-6f1-4',
        question: 'Quel élément désigne le moyen matériel utilisé pour transmettre un message (voix, lettre, téléphone) ?',
        options: ['Le canal', 'L’émetteur', 'Le référent'],
        correctIndex: 0,
        explanation: 'Le canal est la voie de transmission (orale, écrite, numérique).'
      }
    ],
    exercises: [
      {
        id: 'ex-6f1-1',
        title: 'Exercice 1 (Niveau 1 — Analyser une situation de communication)',
        statement: 'Awa envoie un SMS à sa tante restée à Saint-Louis : « Tante, je suis bien arrivée à Dakar ce matin. »\nIdentifie l’émetteur, le récepteur, le canal et le message.',
        solution: '• Émetteur : Awa.\n• Récepteur : sa tante.\n• Canal : le téléphone (message écrit / SMS).\n• Message : « Tante, je suis bien arrivée à Dakar ce matin. »'
      },
      {
        id: 'ex-6f1-2',
        title: 'Exercice 2 (Niveau 2 — Changer de registre)',
        statement: 'Réécris ces phrases familières en registre courant :\na) « Grouille-toi, le car va démarrer ! »\nb) « J’ai trop bossé pour ce contrôle. »',
        solution: 'a) « Dépêche-toi, le car va partir ! »\nb) « J’ai beaucoup travaillé pour ce contrôle. »'
      },
      {
        id: 'ex-6f1-3',
        title: 'Exercice 3 (Niveau 3 — Production écrite courte)',
        statement: 'Tu dois demander au directeur de ton collège l’autorisation d’organiser une séance de lecture dans la bibliothèque. Rédige deux ou trois phrases en registre courant/soutenu adaptées à cette situation.',
        solution: 'Exemple de production : « Monsieur le Directeur, les élèves de 6ème B souhaitent organiser un club de lecture chaque mercredi après-midi. Auriez-vous l’amabilité de nous autoriser à utiliser la bibliothèque du collège ? Nous vous remercions par avance de votre attention. »'
      }
    ],
    memo: [
      '6 éléments : émetteur, récepteur, message, canal, code, référent.',
      '3 registres : familier (amis), courant (école, vie quotidienne), soutenu (lettre officielle, littérature).'
    ],
    lexicon: [
      { term: 'Émetteur / Récepteur', def: 'Celui qui produit le message / celui qui le reçoit.' },
      { term: 'Registre de langue', def: 'Manière de s’exprimer adaptée à la situation et à l’interlocuteur.' }
    ]
  },

  {
    id: '6eme-fr-02-conte-merveilleux',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Communiquer, lire et écrire',
    chapter: 'Partie 1 · Leçon 2',
    title: 'Le conte et le récit merveilleux',
    description: 'Formules d’ouverture et de clôture, schéma narratif, schéma actantiel, le merveilleux et la morale.',
    duration: '12 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'conte'],
    objectives: [
      'Reconnaître les caractéristiques du conte (formules d’ouverture et de clôture, oralité, merveilleux).',
      'Repérer les cinq étapes du schéma narratif.',
      'Identifier les rôles des personnages (schéma actantiel : héros, quête, adjuvants, opposants).',
      'Dégager la morale d’un conte et rédiger la fin d’un conte.'
    ],
    prerequisites: [
      'Savoir lire un récit court et identifier les personnages principaux.'
    ],
    sections: [
      {
        id: 'sec-6f2-def',
        title: '1. Qu’est-ce qu’un conte ? Le merveilleux et la tradition orale',
        paragraphs: [
          'Le soir, sous l’arbre à palabre ou en famille au Sénégal, les anciens racontent des histoires où les animaux parlent (comme Leuk le lièvre et Bouki l’hyène) et où des objets magiques viennent en aide aux héros courageux.',
          'Le conte est un récit court, d’origine souvent orale, situé dans un temps et un lieu indéterminés (« Il était une fois… », « Jadis, dans un village lointain… ») et qui se termine souvent par une formule de clôture (« Et c’est depuis ce jour que… ») et une morale.'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Le merveilleux',
            body: 'On parle de merveilleux lorsque des éléments surnaturels ou magiques (animaux qui parlent, génies bienveillants, calebasses magiques, tapis volants) apparaissent dans le récit et sont acceptés comme normaux par les personnages.'
          }
        ]
      },
      {
        id: 'sec-6f2-schemas',
        title: '2. Schéma narratif et schéma actantiel',
        diagram: 'narrativeSchema',
        paragraphs: [
          'Pour comprendre comment un conte est construit, on repère ses cinq étapes (schéma narratif) et le rôle de chaque personnage (schéma actantiel).'
        ],
        table: {
          headers: ['Étape du schéma narratif', 'Rôle dans l’histoire'],
          rows: [
            ['1. Situation initiale', 'Présente le héros, le lieu, le temps et le calme de départ (souvent à l’imparfait)'],
            ['2. Élément perturbateur', 'Événement soudain qui brise l’équilibre (« Un jour… », « Soudain… »)'],
            ['3. Péripéties', 'Épreuves et actions menées par le héros pour résoudre le problème'],
            ['4. Élément de résolution', 'Ce qui permet de dénouer la situation (aide magique, ruse, courage)'],
            ['5. Situation finale', 'Retour au calme et morale du conte']
          ]
        },
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Repérer les rôles (schéma actantiel)',
            body: '• Le sujet (héros) cherche à atteindre un objet (sa quête : trouver de l’eau, sauver le village, réussir une épreuve).\n• Les adjuvants l’aident (un sage, un animal reconnaissant, un talisman).\n• Les opposants lui barrent la route (un monstre, un rival jaloux, une tempête).'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6f2-1',
        question: 'Quelle formule ouvre traditionnellement un conte ?',
        options: ['« Il était une fois… »', '« Dakar, le 12 mars 2026 »', '« Article 1 : Il est interdit de… »'],
        correctIndex: 0,
        explanation: '« Il était une fois… » situe l’histoire dans un passé indéterminé, typique du conte.'
      },
      {
        id: 'q-6f2-2',
        question: 'Comment appelle-t-on le personnage ou l’objet qui aide le héros dans sa quête ?',
        options: ['L’opposant', 'L’adjuvant', 'L’élément perturbateur'],
        correctIndex: 1,
        explanation: 'Un adjuvant aide le héros à surmonter les épreuves ; un opposant lui fait obstacle.'
      },
      {
        id: 'q-6f2-3',
        question: 'Quelle étape du schéma narratif vient juste après la situation initiale ?',
        options: ['La situation finale', 'L’élément perturbateur', 'La morale'],
        correctIndex: 1,
        explanation: 'L’élément perturbateur vient troubler l’équilibre de la situation initiale et lance l’aventure.'
      },
      {
        id: 'q-6f2-4',
        question: 'Dans un conte merveilleux, l’apparition d’un oiseau qui parle :',
        options: [
          'Semble normale dans l’univers du conte',
          'Est une faute d’orthographe',
          'Prouve qu’il s’agit d’une lettre personnelle'
        ],
        correctIndex: 0,
        explanation: 'Dans le merveilleux, le surnaturel fait partie des règles normales du récit.'
      }
    ],
    exercises: [
      {
        id: 'ex-6f2-1',
        title: 'Exercice 1 (Niveau 1 — Identifier les étapes)',
        statement: 'Lis ce mini-conte :\n« Autrefois, une jeune fille nommée Coumba vivait paisiblement près du fleuve. Un matin, la source du village tarit brusquement. Coumba marcha trois jours dans la brousse, aida une vieille femme qui lui offrit une calebasse d’eau pure, puis revint sauver son village. Depuis, chacun respecte les anciens. »\nRepère la situation initiale, l’élément perturbateur et l’adjuvant.',
        solution: '• Situation initiale : Coumba vivait paisiblement près du fleuve.\n• Élément perturbateur : Un matin, la source tarit brusquement.\n• Adjuvant : la vieille femme (et sa calebasse magique).'
      },
      {
        id: 'ex-6f2-2',
        title: 'Exercice 2 (Niveau 2 — Dégager une morale)',
        statement: 'Quelle morale peut-on retenir du mini-conte de l’exercice 1 ?',
        solution: 'La bonté et le respect envers les personnes âgées sont toujours récompensés, et le courage profite à toute la communauté.'
      },
      {
        id: 'ex-6f2-3',
        title: 'Exercice 3 (Niveau 3 — Production écrite : imaginer une fin)',
        statement: 'Imagine en 5 à 7 lignes la fin d’un conte où un petit pêcheur patient parvient à délivrer son village d’une sécheresse grâce à sa générosité. Termine par une formule de clôture.',
        solution: 'Piste de rédaction : « Le jeune pêcheur partagea son dernier poisson avec un héron blessé. Aussitôt, l’oiseau déploya ses ailes et fit tomber une pluie douce sur les champs assoiffés. Les greniers se remplirent à nouveau. C’est depuis ce jour que les villageois accueillent toujours les voyageurs avec générosité. »'
      }
    ],
    memo: [
      'Schéma narratif : Situation initiale → Élément perturbateur → Péripéties → Résolution → Situation finale.',
      'Adjuvant = aide le héros ; Opposant = freine le héros.'
    ],
    lexicon: [
      { term: 'Merveilleux', def: 'Univers imaginaire où la magie et le surnaturel sont acceptés sans surprise.' },
      { term: 'Morale', def: 'Leçon de sagesse ou de conduite que l’on tire d’une histoire.' }
    ]
  },

  {
    id: '6eme-fr-03-texte-narratif',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Communiquer, lire et écrire',
    chapter: 'Partie 1 · Leçon 3',
    title: 'Raconter : le texte narratif',
    description: 'Structure du récit, emploi du passé simple et de l’imparfait, indicateurs temporels/spatiaux et point de vue.',
    duration: 'Non précisée (6 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'narratif'],
    objectives: [
      'Distinguer un texte narratif d’un texte descriptif ou injonctif.',
      'Employer correctement l’imparfait (actions longues, décor, habitudes) et le passé simple (actions brèves et successives) dans un récit au passé.',
      'Organiser la chronologie du récit grâce aux connecteurs de temps et de lieu.',
      'Rédiger un récit complet, cohérent et ponctué.'
    ],
    prerequisites: [
      'Connaître les étapes du schéma narratif (Leçon 2).'
    ],
    sections: [
      {
        id: 'sec-6f3-temps',
        title: '1. Les temps du récit au passé : imparfait et passé simple',
        paragraphs: [
          'Quand tu racontes une sortie scolaire à l’île de Gorée ou un match de quartier, tu produis un texte narratif. Lorsqu’on raconte au passé, deux temps se complètent : l’imparfait peint le décor et les actions qui durent, tandis que le passé simple fait avancer l’histoire par des actions brèves et soudaines.'
        ],
        table: {
          headers: ['Temps du récit', 'Valeurs principales', 'Exemple'],
          rows: [
            ['Imparfait', 'Décor, description, action qui dure ou habitude (arrière-plan)', 'Le soleil brillait et les pêcheurs réparaient leurs filets.'],
            ['Passé simple', 'Action brève, soudaine, qui fait progresser l’histoire (premier plan)', 'Soudain, une vague souleva la pirogue et Saliou sauta à l’eau.']
          ]
        },
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Enchaîner les actions avec des connecteurs',
            body: 'Utilise des repères chronologiques clairs : D’abord, puis, ensuite, soudain, aussitôt, quelques minutes plus tard, finalement.\nAjoute des repères de lieu pour situer la scène : sur la plage, devant le portail, au bord de la rivière.'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne mélange pas sans raison le présent et le passé dans le même paragraphe : si ton récit commence au passé, garde le passé jusqu’à la fin !\n2) Attention aux terminaisons du passé simple à la 3e personne du singulier : -a (1er groupe : il sauta), -it (2e/3e groupe : il finit, il prit), -ut (il courut).'
          }
        ]
      },
      {
        id: 'sec-6f3-point-de-vue',
        title: '2. Le narrateur et le point de vue dans le récit',
        paragraphs: [
          'Avant d’écrire un récit, il faut choisir qui raconte : si le narrateur est un personnage de l’histoire (« je » ou « nous »), le récit est mené à la 1re personne ; si le narrateur est extérieur à l’histoire (« il », « elle », « ils »), le récit est à la 3e personne.',
          'Pour réussir une rédaction narrative en 6ème, on suit la progression : situation initiale (qui ? où ? quand ? à l’imparfait) → événement déclencheur (« Soudain… » au passé simple) → péripéties → dénouement.'
        ],
        callouts: [
          {
            type: 'exemple',
            title: 'Exemple guidé — Mini-récit cohérent',
            body: '« Ce matin-là, la cour du collège bruissait de rires (imparfait : décor). Tout à coup, la cloche retentit et les élèves se rangèrent en silence (passé simple : action brève). »'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6f3-1',
        question: 'Dans « Il pleuvait fort quand Samba ouvrit la porte », quelle est la valeur de « pleuvait » ?',
        options: [
          'Action brève et soudaine',
          'Décor / action qui dure (arrière-plan)',
          'Action future'
        ],
        correctIndex: 1,
        explanation: '« Pleuvait » est à l’imparfait : il décrit le décor durable pendant lequel survient l’action brève « ouvrit ».'
      },
      {
        id: 'q-6f3-2',
        question: 'Lequel de ces mots est un connecteur temporel marquant un événement soudain ?',
        options: ['Tout à coup', 'En face de', 'Parce que'],
        correctIndex: 0,
        explanation: '« Tout à coup » annonce une action brusque.'
      },
      {
        id: 'q-6f3-3',
        question: 'Un récit écrit avec « je » et « nous » est mené :',
        options: ['À la 1re personne', 'À la 3e personne', 'Sans narrateur'],
        correctIndex: 0,
        explanation: '« Je » et « nous » correspondent au narrateur à la 1re personne.'
      },
      {
        id: 'q-6f3-4',
        question: 'Quel temps utilise-t-on pour une série d’actions rapides qui s’enchaînent dans un récit littéraire au passé ?',
        options: ['Le passé simple', 'Le futur simple', 'L’impératif'],
        correctIndex: 0,
        explanation: 'Le passé simple exprime des actions brèves et successives au passé.'
      }
    ],
    exercises: [
      {
        id: 'ex-6f3-1',
        title: 'Exercice 1 (Niveau 1 — Imparfait ou passé simple ?)',
        statement: 'Choisis le temps qui convient (imparfait ou passé simple) :\n« Ce matin-là, la rue (était / fut) calme. Soudain, un ballon (roulait / roula) devant la porte et le chien (aboyait / aboya). »',
        solution: '« Ce matin-là, la rue était (imparfait : décor) calme. Soudain, un ballon roula (passé simple : action soudaine) devant la porte et le chien aboya (passé simple : action brève suivante). »'
      },
      {
        id: 'ex-6f3-2',
        title: 'Exercice 2 (Niveau 2 — Repérer les connecteurs)',
        statement: 'Complète avec des connecteurs temporels : « … , nous avons préparé nos sacs. … , nous sommes montés dans le car. … , nous sommes arrivés à Gorée. »',
        solution: 'Exemple : « D’abord, nous avons préparé nos sacs. Ensuite, nous sommes montés dans le car. Finalement, nous sommes arrivés à Gorée. »'
      },
      {
        id: 'ex-6f3-3',
        title: 'Exercice 3 (Niveau 3 — Rédiger un court récit)',
        statement: 'Raconte en 8 à 10 lignes une journée de rentrée scolaire ou une sortie de classe qui t’a marqué(e). Respecte les temps du passé et utilise au moins 3 connecteurs de temps.',
        solution: 'Critères de réussite : 1) Situation de départ posée ; 2) Un événement marquant raconté dans l’ordre chronologique ; 3) Temps du passé cohérents ; 4) Présence de connecteurs (d’abord, soudain, ensuite, enfin).'
      }
    ],
    memo: [
      'Imparfait = décor, durée, habitude ; Passé simple = action soudaine, achevée.',
      'Structurer le récit avec des connecteurs temporels et spatiaux.'
    ],
    lexicon: [
      { term: 'Narrateur', def: 'Celui ou celle qui raconte l’histoire (à ne pas confondre avec l’auteur).' },
      { term: 'Connecteur temporel', def: 'Mot ou expression qui indique le moment ou l’ordre des événements.' }
    ]
  },

  /* ============================================================================
   * LOT 2 — Leçons 4 à 6
   * ============================================================================ */
  {
    id: '6eme-fr-04-description-image',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Communiquer, lire et écrire',
    chapter: 'Partie 1 · Leçon 4',
    title: 'Décrire un lieu, un personnage, une image',
    description: 'Organisation spatiale d’une description, portrait physique et moral, expansions du nom et lecture d’image.',
    duration: 'Non précisée (6 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'description'],
    objectives: [
      'Repérer un passage descriptif dans un récit et comprendre son rôle.',
      'Organiser une description dans l’espace (du général au particulier, de gauche à droite, de haut en bas).',
      'Rédiger le portrait physique et moral d’un personnage.',
      'Lire et décrire une image (cadrage, plans, couleurs, lumière).'
    ],
    prerequisites: [
      'Savoir identifier un nom et un adjectif qualificatif.'
    ],
    sections: [
      {
        id: 'sec-6f4-orga',
        title: '1. Organiser la description d’un lieu ou d’un personnage',
        paragraphs: [
          'Pour que le lecteur imagine clairement un marché animé ou un village côtier, on ne décrit pas tout dans le désordre : on suit un trajet du regard (de l’ensemble vers les détails, du premier plan vers l’arrière-plan) et on mobilise les cinq sens (vue, ouïe, odorat, toucher, goût).',
          'Lorsqu’on décrit une personne, on réalise son portrait : le portrait physique (taille, visage, regard, vêtements) et le portrait moral (caractère, qualités, défauts).'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Enrichir une description',
            body: '1) Choisis des verbes d’état ou de perception (être, paraître, sembler, se dresser, on entendait, on apercevait).\n2) Utilise des adjectifs qualificatifs précis et des comparaisons (« rapide comme le vent », « des vagues bleues comme l’indigo »).\n3) Situe les éléments avec des repères d’espace : au premier plan, au fond, à gauche, au centre.'
          }
        ]
      },
      {
        id: 'sec-6f4-image',
        title: '2. Lire et analyser une image',
        paragraphs: [
          'Une photographie, une affiche ou une illustration se lit aussi avec méthode : on observe le sujet principal, les plans, le cadrage et la lumière.'
        ],
        table: {
          headers: ['Critère d’analyse', 'Questions à poser'],
          rows: [
            ['Plans', 'Que voit-on au premier plan (devant), au second plan, à l’arrière-plan (au fond) ?'],
            ['Cadrage / Angle', 'Plan large (paysage), plan moyen (personnage entier), gros plan (visage/détail) ?'],
            ['Couleurs et lumière', 'Couleurs chaudes (joie, soleil) ou froides (calme, nuit) ? Lumière vive ou douce ?']
          ]
        }
      }
    ],
    quiz: [
      {
        id: 'q-6f4-1',
        question: 'Décrire la gentillesse et le courage d’un personnage relève :',
        options: ['Du portrait physique', 'Du portrait moral', 'Du cadrage'],
        correctIndex: 1,
        explanation: 'Le portrait moral concerne le caractère, les sentiments et les qualités/défauts.'
      },
      {
        id: 'q-6f4-2',
        question: 'Quel mot sert à situer un élément dans l’espace ?',
        options: ['Autrefois', 'À l’arrière-plan', 'Cependant'],
        correctIndex: 1,
        explanation: '« À l’arrière-plan » situe un élément dans l’espace (au fond).'
      },
      {
        id: 'q-6f4-3',
        question: 'Un gros plan sur un visage sert généralement à :',
        options: [
          'Montrer l’émotion et le regard du personnage',
          'Montrer toute une ville vue du ciel',
          'Indiquer la date d’un événement'
        ],
        correctIndex: 0,
        explanation: 'Le gros plan isole un visage ou un détail pour mettre en valeur une émotion.'
      },
      {
        id: 'q-6f4-4',
        question: 'Quel temps emploie-t-on le plus souvent dans une description intégrée à un récit au passé ?',
        options: ['L’imparfait', 'Le futur antérieur', 'L’impératif'],
        correctIndex: 0,
        explanation: 'Dans un récit au passé, les descriptions sont généralement à l’imparfait.'
      }
    ],
    exercises: [
      {
        id: 'ex-6f4-1',
        title: 'Exercice 1 (Niveau 1 — Portrait physique / moral)',
        statement: 'Classe ces informations en deux colonnes (Physique / Moral) : « grand et mince », « généreux », « regard vif », « très patient », « boubou bleu brodé ».',
        solution: '• Physique : grand et mince, regard vif, boubou bleu brodé.\n• Moral : généreux, très patient.'
      },
      {
        id: 'ex-6f4-2',
        title: 'Exercice 2 (Niveau 2 — Enrichir une phrase)',
        statement: 'Enrichis cette phrase simple à l’aide d’adjectifs et d’un complément de lieu : « Une maison se trouvait sur la place. »',
        solution: 'Exemple : « Une grande maison blanche aux volets verts se trouvait au centre de la place animée. »'
      },
      {
        id: 'ex-6f4-3',
        title: 'Exercice 3 (Niveau 3 — Production écrite : décrire un lieu)',
        statement: 'Décris en 6 à 8 lignes la cour de ton collège (ou un lieu que tu aimes au Sénégal) en organisant ton texte du premier plan vers l’arrière-plan et en employant au moins trois adjectifs.',
        solution: 'Vérifier : organisation spatiale claire (devant, au milieu, au fond), vocabulaire des sens (couleurs, bruits), temps cohérent (présent ou imparfait) et accords corrects.'
      }
    ],
    memo: [
      'Organiser la description dans l’espace (premier plan → arrière-plan).',
      'Portrait = aspect physique + caractère moral.'
    ],
    lexicon: [
      { term: 'Portrait', def: 'Description d’une personne (physique et morale).' },
      { term: 'Cadrage', def: 'Manière dont un sujet est découpé et présenté dans une image.' }
    ]
  },

  {
    id: '6eme-fr-05-lettre-personnelle',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Communiquer, lire et écrire',
    chapter: 'Partie 1 · Leçon 5',
    title: 'La lettre personnelle',
    description: 'Présentation matérielle (lieu, date, formule d’appel, corps, prise de congé, signature) et rédaction de l’enveloppe.',
    duration: '11 h 30',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'lettre'],
    objectives: [
      'Connaître la disposition exacte d’une lettre personnelle.',
      'Adapter les formules d’appel et de prise de congé au destinataire (ami, parent, professeur).',
      'Organiser le corps de la lettre en paragraphes clairs.',
      'Rédiger correctement l’adresse de l’expéditeur et celle du destinataire sur une enveloppe.'
    ],
    prerequisites: [
      'Savoir identifier l’émetteur, le récepteur et le registre de langue adapté (Leçon 1).'
    ],
    sections: [
      {
        id: 'sec-6f5-structure',
        title: '1. Les six éléments obligatoires d’une lettre personnelle',
        paragraphs: [
          'Même à l’ère des messages rapides sur téléphone, savoir rédiger une vraie lettre reste indispensable. Une lettre personnelle obéit à une mise en page précise qui facilite la lecture et montre du respect au destinataire.'
        ],
        table: {
          headers: ['Élément', 'Place sur la page', 'Exemple'],
          rows: [
            ['1. Lieu et date', 'En haut à droite', 'Thiès, le 14 novembre 2026'],
            ['2. Formule d’appel', 'À gauche, suivie d’une virgule', 'Cher cousin, / Chère Maman,'],
            ['3. Corps de la lettre', 'En paragraphes avec alinéa', 'Nouvelles, récit, questions posées au destinataire'],
            ['4. Formule de prise de congé', 'Avant la signature', 'Je t’embrasse bien fort. / À bientôt !'],
            ['5. Signature', 'En bas à droite', 'Mariama'],
            ['6. Post-scriptum (P.-S.)', 'Tout en bas (facultatif)', 'P.-S. : N’oublie pas de saluer grand-mère.']
          ]
        },
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) N’écris pas « Cher ami » sans virgule et sans retour à la ligne.\n2) N’oublie pas de demander des nouvelles de ton correspondant avant de parler uniquement de toi !\n3) Sur l’enveloppe, ne confonds pas le recto (destinataire + timbre) et le verso (expéditeur).'
          }
        ]
      },
      {
        id: 'sec-6f5-enveloppe',
        title: '2. Rédiger le corps de la lettre et préparer l’enveloppe',
        paragraphs: [
          'Le corps de la lettre s’organise en trois petits paragraphes clairs (avec un alinéa au début de chacun) : d’abord les salutations et la raison de la lettre, ensuite les nouvelles ou le récit demandé, enfin les questions au correspondant avant la formule de prise de congé.',
          'Le ton doit s’adapter au destinataire : familier ou courant avec un camarade (« Salut Moussa, comment vas-tu ? »), plus respectueux avec un oncle, une grand-mère ou un professeur (« Cher Oncle, j’espère que vous vous portez bien… »).'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Rédiger l’enveloppe',
            body: '• Sur le recto (face avant) : écris en bas à droite l’adresse complète du destinataire (Prénom Nom, Rue/Quartier, Ville, Pays) et colle le timbre en haut à droite.\n• Au verso (ou en haut à gauche) : indique le nom et l’adresse de l’expéditeur.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6f5-1',
        question: 'Où place-t-on le lieu et la date dans une lettre personnelle ?',
        options: ['En haut à droite', 'Tout en bas à gauche', 'Au milieu du texte'],
        correctIndex: 0,
        explanation: 'En français, le lieu et la date se placent en haut à droite.'
      },
      {
        id: 'q-6f5-2',
        question: 'Que signifie l’abréviation « P.-S. » en bas d’une lettre ?',
        options: ['Pour Saluer', 'Post-scriptum (ajout après la signature)', 'Page Suivante'],
        correctIndex: 1,
        explanation: 'Post-scriptum signifie « écrit après » : c’est un court ajout oublié avant la signature.'
      },
      {
        id: 'q-6f5-3',
        question: 'Quelle formule convient à une lettre adressée à un grand-père ?',
        options: [
          'Salut mec !',
          'Cher Grand-père, … Je vous embrasse respectueusement.',
          'Madame la Directrice,'
        ],
        correctIndex: 1,
        explanation: 'On marque respect et affection à un aîné.'
      },
      {
        id: 'q-6f5-4',
        question: 'Sur la face avant de l’enveloppe, où colle-t-on le timbre ?',
        options: ['En haut à droite', 'En bas à gauche', 'Au centre'],
        correctIndex: 0,
        explanation: 'Le timbre se colle en haut à droite et l’adresse du destinataire s’écrit en bas à droite.'
      }
    ],
    exercises: [
      {
        id: 'ex-6f5-1',
        title: 'Exercice 1 (Niveau 1 — Remettre en ordre)',
        statement: 'Remets ces éléments dans l’ordre d’une lettre : Signature « Modou » / « Chère sœur, » / « Dakar, le 5 décembre 2026 » / « Je t’embrasse. » / « Comment vas-tu ? Ma rentrée en 6ème s’est très bien passée. »',
        solution: '1) Dakar, le 5 décembre 2026\n2) Chère sœur,\n3) Comment vas-tu ? Ma rentrée en 6ème s’est très bien passée.\n4) Je t’embrasse.\n5) Modou'
      },
      {
        id: 'ex-6f5-2',
        title: 'Exercice 2 (Niveau 2 — Rédiger une enveloppe)',
        statement: 'Écris correctement l’adresse de destination sur une enveloppe pour envoyer une lettre à M. Cheikh Diop, habitant au Quartier Escale, Kaolack, Sénégal.',
        solution: 'M. Cheikh Diop\nQuartier Escale\nKaolack\nSÉNÉGAL'
      },
      {
        id: 'ex-6f5-3',
        title: 'Exercice 3 (Niveau 3 — Production écrite : lettre complète)',
        statement: 'Écris une lettre personnelle (10 à 12 lignes) à ton meilleur ami ou à ta cousine qui habite dans une autre ville du Sénégal pour lui raconter ta première semaine au collège. Respecte toutes les parties de la lettre.',
        solution: 'Vérifier la présence des 5 éléments obligatoires (lieu/date, appel, corps en 2 paragraphes, prise de congé, signature), le respect du registre courant/affectueux et l’orthographe.'
      }
    ],
    memo: [
      'Structure : Lieu & date → Formule d’appel → Corps (en paragraphes) → Formule finale → Signature.',
      'Adapter le ton au destinataire (tu / vous, affectueux / respectueux).'
    ],
    lexicon: [
      { term: 'Expéditeur / Destinataire', def: 'Celui qui envoie la lettre / celui qui la reçoit.' },
      { term: 'Alinéa', def: 'Léger retrait au début d’un nouveau paragraphe.' }
    ]
  },

  {
    id: '6eme-fr-06-decouvrir-poesie',
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Poésie, fables et théâtre',
    chapter: 'Partie 2 · Leçon 6',
    title: 'Découvrir la poésie',
    description: 'Différence entre poème et prose, vers, strophe, rime, rythme, sens propre et sens figuré, récitation.',
    duration: 'Non précisée (6 h/semaine)',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/6eme/francais',
    tags: ['6eme', 'francais', 'poesie'],
    objectives: [
      'Distinguer un poème en vers d’un texte en prose.',
      'Identifier les vers, les strophes et les types de rimes (suivies, croisées, embrassées).',
      'Comprendre des images poétiques (sens propre vs sens figuré, comparaison).',
      'Dire et réciter un poème en respectant le rythme et les pauses.'
    ],
    prerequisites: [
      'Savoir compter les syllabes d’un mot simple.'
    ],
    sections: [
      {
        id: 'sec-6f6-vers',
        title: '1. Vers, strophes et dispositions de rimes',
        paragraphs: [
          'Dans un texte en prose (un roman, un article ou une lettre), les phrases vont jusqu’au bout de la ligne. Dans un poème en vers, le poète revient à la ligne après chaque vers, regroupe les vers en strophes (tercet = 3 vers, quatrain = 4 vers) et crée une musique grâce aux rimes et au rythme.'
        ],
        table: {
          headers: ['Disposition des rimes', 'Schéma', 'Nom'],
          rows: [
            ['2 vers qui se suivent riment ensemble', 'AA BB', 'Rimes suivies (ou plates)'],
            ['Alternance un vers sur deux', 'AB AB', 'Rimes croisées'],
            ['Deux rimes identiques entourent deux autres', 'AB BA', 'Rimes embrassées']
          ]
        },
        callouts: [
          {
            type: 'exemple',
            title: 'Exemple original de quatrain (4 vers)',
            body: 'Sous le grand baobab où s’endort la chaleur, (A)\nLe vent du soir murmure une douce chanson, (B)\nEt les oiseaux dorés s’envolent sans frayeur, (A)\nPour saluer la nuit qui couvre la maison. (B)\n→ Ce poème forme une strophe de 4 vers (un quatrain) avec des rimes croisées (ABAB).'
          }
        ]
      },
      {
        id: 'sec-6f6-images',
        title: '2. Images poétiques, rythme et récitation',
        paragraphs: [
          'Le poète utilise souvent les mots au sens figuré et emploie des comparaisons (avec « comme », « tel », « semblable à ») pour faire voir et ressentir une émotion. Pour bien réciter un poème, on articule clairement, on respecte la ponctuation (pauses) et on ne coupe pas une phrase en plein milieu sans raison.'
        ],
        callouts: [
          {
            type: 'definition',
            title: 'Définition — Sens propre et sens figuré',
            body: '• Au sens propre, un mot a son sens habituel et concret (« Il regarde le soleil brillant »).\n• Au sens figuré, le mot crée une image poétique (« Un soleil de joie brille dans son cœur »).'
          },
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne confonds pas un vers (une ligne du poème) et une phrase : une seule phrase peut s’étendre sur 2 ou 3 vers !\n2) Pour la récitation, ne récite pas « comme un robot » en marquant un arrêt brutal à chaque fin de vers s’il n’y a pas de virgule ou de point.'
          }
        ]
      }
    ],
    quiz: [
      {
        id: 'q-6f6-1',
        question: 'Comment appelle-t-on une ligne d’un poème ?',
        options: ['Un paragraphe', 'Un vers', 'Une scène'],
        correctIndex: 1,
        explanation: 'Chaque ligne d’un poème s’appelle un vers ; un groupe de vers s’appelle une strophe.'
      },
      {
        id: 'q-6f6-2',
        question: 'Des rimes disposées selon le schéma ABAB sont des rimes :',
        options: ['Suivies', 'Croisées', 'Embrassées'],
        correctIndex: 1,
        explanation: 'A alterne avec B : ABAB sont des rimes croisées.'
      },
      {
        id: 'q-6f6-3',
        question: 'Dans « Cet élève a un cœur d’or », l’expression « cœur d’or » est employée au :',
        options: ['Sens propre', 'Sens figuré', 'Sens mathématique'],
        correctIndex: 1,
        explanation: 'Son cœur n’est pas littéralement en métal d’or : cela signifie qu’il est très généreux (sens figuré).'
      },
      {
        id: 'q-6f6-4',
        question: 'Une strophe de quatre vers s’appelle :',
        options: ['Un tercet', 'Un quatrain', 'Un dialogue'],
        correctIndex: 1,
        explanation: 'Un quatrain comporte 4 vers (un tercet en comporte 3).'
      }
    ],
    exercises: [
      {
        id: 'ex-6f6-1',
        title: 'Exercice 1 (Niveau 1 — Repérer les rimes)',
        statement: 'Indique le schéma des rimes (suivies, croisées ou embrassées) :\n« Le fleuve calme avance vers la mer,\nLe ciel du soir s’allume doucement,\nUn vent léger caresse tout dans l’air,\nEt le pêcheur sourit au firmament. »',
        solution: 'mer (A) / doucement (B) / air (A) / firmament (B) → Rimes croisées (ABAB).'
      },
      {
        id: 'ex-6f6-2',
        title: 'Exercice 2 (Niveau 2 — Sens propre / sens figuré)',
        statement: 'Indique si le mot en gras est au sens propre ou au sens figuré :\na) Il a mangé une **mangue** sucrée.\nb) Ce garçon est une **lumière** en mathématiques.',
        solution: 'a) Sens propre (fruit réel).\nb) Sens figuré (très intelligent / brillant).'
      },
      {
        id: 'ex-6f6-3',
        title: 'Exercice 3 (Niveau 3 — Production écrite poétique)',
        statement: 'Écris un petit poème de 4 vers (un quatrain) sur un moment de la journée au Sénégal (le matin à l’école, la pluie, ou le coucher du soleil), avec des rimes suivies (AABB) ou croisées (ABAB).',
        solution: 'Exemple (AABB) :\nLe matin se lève sur la cour dorée, (A)\nLes élèves arrivent dès la première heure, (B — ou rime en -ée : « en rangée » A)\nLa cloche résonne avec grande ardeur, (B)\nEt la belle journée vient de commencer. (rime adaptée). Vérifier la disposition des rimes et le rythme.'
      }
    ],
    memo: [
      'Prose ≠ Poème (vers + strophes + rimes + rythme).',
      'Rimes : suivies (AABB), croisées (ABAB), embrassées (ABBA).'
    ],
    lexicon: [
      { term: 'Strophe', def: 'Groupe de vers séparé des autres par un saut de ligne.' },
      { term: 'Rime', def: 'Retour d’un même son à la fin de deux ou plusieurs vers.' }
    ]
  }
];
