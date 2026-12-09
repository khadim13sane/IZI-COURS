/**
 * Données pédagogiques du module "Méthodo & Dissertations" (Programme officiel du Sénégal).
 * Chaque fiche, sujet corrigé et citation est tagué par classe exacte :
 * '3eme' (BFEM), 'seconde' (Lycée), 'premiere' (Lycée), 'terminale' (BAC).
 */

export const METHODO_CLASSES = [
  {
    id: '3eme',
    label: '3ème',
    examBadge: 'BFEM',
    subtitle: 'Méthode de rédaction et dissertation 3ème, sujets corrigés type BFEM et citations.'
  },
  {
    id: 'seconde',
    label: 'Seconde',
    examBadge: 'Lycée',
    subtitle: 'Initiation à la dissertation littéraire, commentaire de texte, sujets corrigés et citations de Seconde.'
  },
  {
    id: 'premiere',
    label: 'Première',
    examBadge: 'Lycée',
    subtitle: 'Dissertation littéraire, commentaire composé, résumé de texte, sujets corrigés et citations de Première.'
  },
  {
    id: 'terminale',
    label: 'Terminale',
    examBadge: 'BAC',
    subtitle: 'Dissertation littéraire et philosophique, commentaire composé, sujets corrigés type BAC et citations.'
  }
];

export const METHODO_GUIDES = [
  /* ===================== 3ème (BFEM) ===================== */
  {
    id: 'redaction-dissertation-3eme',
    classes: ['3eme'],
    title: 'Rédaction & Dissertation (3ème · BFEM)',
    subject: 'Français',
    level: '3ème · BFEM',
    duration: '2 h au BFEM',
    summary:
      'Apprends à rédiger un texte argumentatif structuré de niveau 3ème : comprendre la consigne, organiser deux ou trois paragraphes argumentés avec exemples concrets et conclure clairement.',
    steps: {
      introduction: [
        'Amener le sujet par une phrase simple et actuelle liée au thème.',
        'Reformuler clairement la question posée dans l’énoncé du sujet.',
        'Annoncer en une phrase les grandes étapes de ta réponse.'
      ],
      developpement: [
        'Rédiger 2 ou 3 paragraphes distincts (un paragraphe par idée principale).',
        'Dans chaque paragraphe : énoncer l’argument, l’expliquer simplement et l’illustrer par un exemple précis (vie quotidienne au Sénégal ou lecture du collège).',
        'Utiliser des connecteurs logiques clairs (d’abord, ensuite, cependant, enfin) et soigner la transition entre les parties.'
      ],
      conclusion: [
        'Répondre nettement à la question posée en résumant tes principaux arguments.',
        'Terminer par une phrase d’ouverture simple et cohérente.'
      ]
    },
    tips: [
      'Relis toujours ta copie 10 minutes avant la fin pour corriger l’orthographe, les accords et la ponctuation.',
      'Évite le hors-sujet en vérifiant que chaque paragraphe répond bien aux mots clés de la consigne.'
    ]
  },
  {
    id: 'resume-texte-3eme',
    classes: ['3eme'],
    title: 'Résumé de texte & Compréhension (3ème · BFEM)',
    subject: 'Français',
    level: '3ème · BFEM',
    duration: '2 h au BFEM',
    summary:
      'Maîtrise l’épreuve de compréhension et de résumé au collège : repérer les idées essentielles d’un texte et les reformuler avec tes propres mots sans recopier.',
    steps: {
      introduction: [
        'Lire le texte deux fois en soulignant le thème principal et les connecteurs logiques.',
        'Repérer l’idée essentielle de chaque paragraphe au brouillon.'
      ],
      developpement: [
        'Reformuler chaque idée clé avec un vocabulaire personnel, clair et concis.',
        'Respecter l’ordre du texte et garder le même point de vue que l’auteur.',
        'Supprimer les détails secondaires, les répétitions et les exemples trop longs.'
      ],
      conclusion: [
        'Vérifier que la longueur respecte la limite demandée.',
        'Contrôler que ton résumé reste neutre (sans ajouter ton avis personnel).'
      ]
    },
    tips: [
      'Ne commence jamais ton résumé par « Dans ce texte, l’auteur parle de… » : résume directement les idées.',
      'Soigne les liaisons logiques (cause, opposition, conséquence) entre tes phrases.'
    ]
  },

  /* ===================== Seconde (Lycée) ===================== */
  {
    id: 'initiation-dissertation-seconde',
    classes: ['seconde'],
    title: 'Initiation à la dissertation littéraire (Seconde)',
    subject: 'Français',
    level: 'Seconde · Lycée',
    duration: '3 h',
    summary:
      'Découvre les bases de la dissertation littéraire au lycée : analyser une citation, poser une problématique claire et bâtir un plan organisé avec des exemples d’œuvres.',
    steps: {
      introduction: [
        'Amorce : situer le thème ou le genre littéraire (roman, poésie, théâtre).',
        'Présentation de la question et formulation de la problématique.',
        'Annonce simple et fluide du plan en deux grandes parties.'
      ],
      developpement: [
        'Organiser le devoir en deux parties équilibrées (chaque partie comporte deux sous-parties).',
        'Appuyer chaque idée sur un exemple littéraire précis (auteur, titre, épisode ou personnage).',
        'Rédiger une phrase de transition entre la première et la seconde partie.'
      ],
      conclusion: [
        'Dresser le bilan clair des deux parties pour répondre à la problématique.',
        'Proposer une ouverture vers une autre œuvre étudiée au lycée.'
      ]
    },
    tips: [
      'Ne raconte pas toute l’histoire d’un roman : sélectionne uniquement le passage qui prouve ton argument.',
      'Souligne toujours les titres d’œuvres sur ta copie.'
    ]
  },
  {
    id: 'initiation-commentaire-seconde',
    classes: ['seconde'],
    title: 'Initiation au commentaire de texte (Seconde)',
    subject: 'Français',
    level: 'Seconde · Lycée',
    duration: '3 h',
    summary:
      'Apprends à analyser un extrait littéraire en reliant les procédés d’écriture (champ lexical, figures de style, tonalité) au sens profond du passage.',
    steps: {
      introduction: [
        'Présenter l’auteur, l’œuvre, la situation du passage et le thème du texte.',
        'Formuler la question de lecture (intérêt principal de l’extrait).',
        'Annoncer deux axes de lecture complémentaires.'
      ],
      developpement: [
        'Regrouper tes remarques par axes thématiques sans paraphraser le texte ligne à ligne.',
        'Pour chaque analyse : citer un mot ou une courte expression entre guillemets, nommer le procédé et expliquer son effet.',
        'Relier les deux axes par une transition claire.'
      ],
      conclusion: [
        'Synthétiser ce que révèle l’extrait sur l’art de l’auteur.',
        'Ouvrir sur un autre texte du même genre ou thème.'
      ]
    },
    tips: [
      'Une figure de style repérée sans explication de son effet ne rapporte pas de points.',
      'Vérifie que toutes tes citations sont courtes et exactes.'
    ]
  },

  /* ===================== Première (Lycée) ===================== */
  {
    id: 'dissertation-litteraire-premiere',
    classes: ['premiere'],
    title: 'Dissertation littéraire (Première)',
    subject: 'Français',
    level: 'Première · Lycée',
    duration: '4 h',
    summary:
      'Construis une dissertation littéraire complète de niveau Première : problématisation nuancée, plan dialectique ou thématique et références précises aux mouvements littéraires.',
    steps: {
      introduction: [
        'Amorce contextualisée (courant littéraire ou enjeu culturel précis).',
        'Présentation et analyse des termes de la citation ou de la question.',
        'Problématique mettant en tension les aspects du sujet et annonce du plan.'
      ],
      developpement: [
        'Structurer en 2 ou 3 grandes parties équilibrées divisées en sous-parties argumentées.',
        'Suivre le schéma : Idée directrice → Explication → Exemple précis d’œuvre → Bilan partiel.',
        'Soigner les transitions explicites entre chaque grande partie.'
      ],
      conclusion: [
        'Bilan synthétique répondant avec nuance à la problématique.',
        'Ouverture pertinente vers une autre œuvre ou problématique littéraire.'
      ]
    },
    tips: [
      'Varie tes références entre littérature africaine et littérature francophone/universelle.',
      'Explique toujours comment ton exemple justifie l’argument avancé.'
    ]
  },
  {
    id: 'commentaire-compose-premiere',
    classes: ['premiere'],
    title: 'Commentaire composé (Première)',
    subject: 'Français',
    level: 'Première · Lycée',
    duration: '4 h',
    summary:
      'Maîtrise l’analyse conjointe du fond et de la forme d’un poème, d’un extrait de roman ou d’une scène de théâtre en classe de Première.',
    steps: {
      introduction: [
        'Présentation de l’auteur, de l’œuvre, du courant littéraire et situation précise de l’extrait.',
        'Formulation du projet de lecture (problématique).',
        'Annonce des 2 ou 3 axes de lecture.'
      ],
      developpement: [
        'Organiser par axes thématiques et stylistiques (jamais de paraphrase).',
        'Associer systématiquement procédé repéré + citation courte + effet produit.',
        'Assurer une progression logique et des transitions soignées entre les axes.'
      ],
      conclusion: [
        'Synthèse des apports de chaque axe en réponse au projet de lecture.',
        'Élargissement vers un autre texte du même auteur ou mouvement.'
      ]
    },
    tips: [
      'Intègre grammaticalement les citations dans tes phrases.',
      'Étudie aussi le rythme, la ponctuation et les temps verbaux.'
    ]
  },
  {
    id: 'resume-discussion-premiere',
    classes: ['premiere'],
    title: 'Résumé de texte & Discussion (Première)',
    subject: 'Français',
    level: 'Première · Lycée',
    duration: '4 h',
    summary:
      'Contracte un texte argumentatif au quart de sa longueur avec fidélité, puis rédige une discussion structurée sur la thèse de l’auteur.',
    steps: {
      introduction: [
        'Repérer la thèse, les arguments clés et les connecteurs logiques du texte.',
        'Calculer la limite exacte de mots (1/4 du texte, marge ± 10 %).'
      ],
      developpement: [
        'Reformuler chaque idée majeure sans recopier de phrases du texte.',
        'Conserver le système d’énonciation de l’auteur (« je », « nous ») et l’ordre des idées.',
        'Pour la discussion : bâtir un devoir en 2 parties avec exemples précis.'
      ],
      conclusion: [
        'Indiquer le nombre exact de mots à la fin du résumé.',
        'Conclure la discussion par une prise de position claire et nuancée.'
      ]
    },
    tips: [
      'Ne donne jamais ton avis dans la partie résumé : réserve-le à la discussion.',
      'Élimine les parenthèses, répétitions et exemples anecdotiques dans le résumé.'
    ]
  },

  /* ===================== Terminale (BAC) ===================== */
  {
    id: 'dissertation-philosophique-tle',
    classes: ['terminale'],
    title: 'Dissertation philosophique (Terminale · BAC)',
    subject: 'Philosophie',
    level: 'Terminale · BAC',
    duration: '4 h au BAC',
    summary:
      'Maîtrise l’art de problématiser une question philosophique au Baccalauréat, de définir les concepts clés et de conduire une discussion critique rigoureuse.',
    steps: {
      introduction: [
        'Amorce : partir d’un paradoxe ou d’une tension entre deux idées reçues.',
        'Analyse des concepts du sujet et mise en évidence du problème philosophique.',
        'Formulation nette de la problématique et annonce fluide du cheminement.'
      ],
      developpement: [
        'Partie I : Examen de la thèse la plus immédiate avec ses arguments et ses limites.',
        'Transition critique justifiant le passage à la Partie II.',
        'Partie II : Antithèse ou approfondissement conceptuel appuyé sur les auteurs.',
        'Partie III : Dépassement et synthèse cohérente résolvant la tension initiale.'
      ],
      conclusion: [
        'Réponse ferme, claire et justifiée à la question posée.',
        'Rappel de l’enjeu humain, moral ou politique de la réflexion.'
      ]
    },
    tips: [
      'Une citation philosophique ne remplace jamais une démonstration : explique-la toujours.',
      'Définis chaque notion du sujet dès l’introduction ou la première partie.'
    ]
  },
  {
    id: 'dissertation-litteraire-tle',
    classes: ['terminale'],
    title: 'Dissertation littéraire (Terminale · BAC)',
    subject: 'Français',
    level: 'Terminale · BAC',
    duration: '4 h au BAC',
    summary:
      'Réussis la dissertation littéraire au Baccalauréat en articulant problématique exigeante, plan progressif et références littéraires précises.',
    steps: {
      introduction: [
        'Amorce littéraire ciblée sans lieu commun.',
        'Citation exacte ou reformulation rigoureuse du sujet et formulation de la problématique.',
        'Annonce claire des grandes parties du devoir.'
      ],
      developpement: [
        'Développer 2 ou 3 grandes parties équilibrées avec sous-parties argumentées.',
        'Mobiliser des exemples d’œuvres analysés en profondeur (personnages, style, contexte).',
        'Rédiger des transitions explicites montrant l’évolution de la pensée.'
      ],
      conclusion: [
        'Synthèse nuancée répondant précisément à la problématique.',
        'Ouverture culturelle ou littéraire pertinente.'
      ]
    },
    tips: [
      'Soigne l’expression écrite et la variété du vocabulaire critique.',
      'Relis les œuvres au programme de Terminale pour citer des passages exacts.'
    ]
  },
  {
    id: 'commentaire-compose-tle',
    classes: ['terminale'],
    title: 'Commentaire composé (Terminale · BAC)',
    subject: 'Français',
    level: 'Terminale · BAC',
    duration: '4 h au BAC',
    summary:
      'Rédige un commentaire composé de niveau Baccalauréat en mettant en lumière la richesse stylistique et la portée thématique d’un texte.',
    steps: {
      introduction: [
        'Situations biographique, historique et littéraire précises de l’extrait.',
        'Problématique (projet de lecture) mettant en valeur la singularité du texte.',
        'Annonce des axes de lecture structurés.'
      ],
      developpement: [
        'Analyser conjointement le sens et les procédés d’écriture (lexique, syntaxe, figures, rythme).',
        'Éviter tout catalogue de procédés et toute paraphrase.',
        'Conclure chaque axe par un bilan partiel relié au projet de lecture.'
      ],
      conclusion: [
        'Bilan global montrant comment le texte répond au projet de lecture.',
        'Ouverture vers une autre œuvre du même courant ou thème.'
      ]
    },
    tips: [
      'Équilibre la longueur de tes axes et multiplie les citations brèves bien intégrées.',
      'Vérifie l’orthographe des noms propres et des termes techniques.'
    ]
  }
];

export const CORRECTED_DISSERTATIONS = [
  /* ===================== 3ème (BFEM) ===================== */
  {
    id: 'diss-3eme-lecture-ecole',
    classes: ['3eme'],
    subject: 'Français',
    theme: 'Éducation & Lecture',
    level: '3ème · BFEM',
    title: 'Les livres ont-ils encore une place à l’ère du téléphone et d’Internet ?',
    prompt:
      'Sujet type BFEM : « Certains jeunes pensent que les livres ne sont plus utiles depuis l’arrivée du téléphone et d’Internet. Partagez-vous cet avis ? Vous répondrez dans un développement organisé et appuyé sur des exemples précis. »',
    problematique:
      'Si le numérique facilite l’accès rapide à l’information, le livre ne reste-t-il pas indispensable pour apprendre en profondeur, enrichir son vocabulaire et développer son esprit critique ?',
    plan: [
      {
        part: 'I. Les atouts du téléphone et d’Internet pour les élèves d’aujourd’hui',
        subparts: [
          'A. Un accès rapide aux cours, aux dictionnaires et aux vidéos éducatives.',
          'B. Un outil pratique pour réviser partout et échanger avec ses camarades.'
        ]
      },
      {
        part: 'II. Pourquoi le livre demeure irremplaçable dans la formation du collégien',
        subparts: [
          'A. La lecture calme favorise la concentration, l’orthographe et la maîtrise de la langue.',
          'B. Les œuvres littéraires (comme Une si longue lettre ou les contes africains) développent l’imagination et la réflexion.'
        ]
      },
      {
        part: 'III. Associer intelligemment le livre et le numérique',
        subparts: [
          'A. Utiliser le téléphone pour réviser efficacement sans se laisser distraire.',
          'B. Garder le goût de la lecture sur papier pour réussir au BFEM et dans la vie.'
        ]
      }
    ],
    modelEssay: {
      intro:
        'Aujourd’hui, au Sénégal comme ailleurs, de nombreux collégiens utilisent quotidiennement un smartphone pour chercher des informations ou communiquer. Certains en concluent que les livres seraient devenus dépassés. Dès lors, les outils numériques peuvent-ils vraiment remplacer le livre, ou celui-ci conserve-t-il un rôle essentiel dans la réussite scolaire ?',
      transition1:
        'Certes, le téléphone et Internet offrent une rapidité remarquable pour accéder au savoir ; cependant, ils ne sauraient remplacer les bienfaits profonds de la lecture d’un livre.',
      bodyExcerpt:
        'En effet, lire un roman ou un manuel sur papier habitue l’élève à se concentrer durablement sans être interrompu par des notifications. De plus, la fréquentation régulière des livres enrichit le vocabulaire et améliore naturellement l’orthographe, comme le rappelle Mariama Bâ lorsqu’elle affirme que « les livres sont une arme pacifique mais sûre ».',
      transition2:
        'Plutôt que d’opposer livre et numérique, il convient donc de les rendre complémentaires.',
      conclusion:
        'En conclusion, même à l’ère d’Internet, le livre demeure un compagnon indispensable du collégien. L’élève qui combine lectures personnelles et révisions numériques met toutes les chances de son côté pour réussir.'
    }
  },
  {
    id: 'diss-3eme-contes-tradition',
    classes: ['3eme'],
    subject: 'Français',
    theme: 'Culture africaine',
    level: '3ème · BFEM',
    title: 'Les contes traditionnels ont-ils encore une utilité pour les jeunes d’aujourd’hui ?',
    prompt:
      'Sujet type BFEM : « Pensez-vous que les contes traditionnels africains ont encore quelque chose à apprendre aux jeunes d’aujourd’hui ? Justifiez votre point de vue à l’aide d’exemples précis. »',
    problematique:
      'Malgré l’attrait des écrans et de la vie moderne, les contes hérités de nos anciens ne continuent-ils pas à transmettre des valeurs morales et culturelles essentielles aux jeunes ?',
    plan: [
      {
        part: 'I. Pourquoi certains jeunes s’éloignent des contes traditionnels',
        subparts: [
          'A. La concurrence de la télévision, des séries et des réseaux sociaux.',
          'B. L’impression que les histoires d’animaux ou de veillées appartiennent au passé.'
        ]
      },
      {
        part: 'II. Les richesses éducatives et morales toujours actuelles du conte',
        subparts: [
          'A. Le conte enseigne le courage, l’honnêteté, la solidarité et le respect des anciens (Birago Diop, Les Contes d’Amadou Koumba).',
          'B. Il entretient la mémoire collective, l’humour et l’amour de la belle parole.'
        ]
      }
    ],
    modelEssay: {
      intro:
        'Autrefois, les veillées autour des anciens rythmaient l’éducation des enfants grâce aux contes et aux proverbes. Aujourd’hui, face à la place prise par la télévision et les téléphones, certains jeunes estiment que ces récits sont dépassés. Les contes traditionnels ont-ils pourtant perdu leur utilité, ou restent-ils une école de vie précieuse ?',
      transition1:
        'Si les modes de divertissement ont changé avec la modernité, les leçons de sagesse contenues dans les contes demeurent pleinement utiles aux jeunes.',
      bodyExcerpt:
        'À travers les aventures de Leuk-le-Lièvre ou de Bouki-l’Hyène recueillies par Birago Diop dans Les Contes d’Amadou Koumba, le lecteur apprend que l’intelligence et la prudence l’emportent sur la ruse malhonnête et la gourmandise. Ces récits amusent tout en formant le caractère.',
      transition2:
        'C’est pourquoi préserver ces récits, à l’oral comme dans les livres, permet de rester fier de ses racines.',
      conclusion:
        'En définitive, loin d’être dépassés, les contes traditionnels aident les jeunes d’aujourd’hui à grandir en cultivant des valeurs humaines universelles.'
    }
  },

  /* ===================== Seconde (Lycée) ===================== */
  {
    id: 'diss-2nde-roman-societe',
    classes: ['seconde'],
    subject: 'Français',
    theme: 'Roman & Société',
    level: 'Seconde · Lycée',
    title: 'Le roman sert-il seulement à divertir le lecteur ?',
    prompt:
      'Sujet de Seconde : « Le roman n’a-t-il pour seul but que de divertir et de faire rêver le lecteur ? »',
    problematique:
      'Si le roman offre d’abord le plaisir de l’évasion et de l’imaginaire, ne permet-il pas également d’observer la société et de mieux comprendre la nature humaine ?',
    plan: [
      {
        part: 'I. Le roman comme source d’évasion et de plaisir',
        subparts: [
          'A. Le suspense, l’aventure et la découverte d’univers nouveaux captivent le lecteur.',
          'B. L’identification aux personnages permet de vivre mille vies par procuration.'
        ]
      },
      {
        part: 'II. Le roman comme miroir critique de la société et école de réflexion',
        subparts: [
          'A. Décrire fidèlement les mœurs d’une époque (Honoré de Balzac, le projet réaliste).',
          'B. Interroger les injustices sociales et familiales (Mariama Bâ, Une si longue lettre).'
        ]
      }
    ],
    modelEssay: {
      intro:
        'Ouvrir un roman, c’est souvent accepter de quitter le quotidien pour suivre des personnages attachants dans leurs aventures. Pourtant, les grands romanciers cherchent-ils uniquement à distraire leur public ? On peut se demander si le roman se limite au divertissement ou s’il constitue aussi un moyen privilégié de comprendre le monde.',
      transition1:
        'S’il est vrai que le plaisir de la lecture repose d’abord sur l’évasion, le roman va bien au-delà du simple passe-temps en éclairant les réalités sociales.',
      bodyExcerpt:
        'Chez Honoré de Balzac, le romancier se veut le « secrétaire » de la société afin d’en révéler les ambitions et les travers. De même, dans Une si longue lettre, Mariama Bâ fait du récit épistolaire une réflexion profonde sur la condition des femmes et les mutations de la société sénégalaise.',
      transition2:
        'Ainsi, divertissement et réflexion s’unissent dans les œuvres les plus marquantes.',
      conclusion:
        'En somme, le roman ne sert pas seulement à divertir : il éveille la sensibilité et affine le regard du lecteur sur la société qui l’entoure.'
    }
  },
  {
    id: 'diss-2nde-poesie-sentiments',
    classes: ['seconde'],
    subject: 'Français',
    theme: 'Poésie & Sensibilité',
    level: 'Seconde · Lycée',
    title: 'La poésie n’exprime-t-elle que les sentiments personnels du poète ?',
    prompt:
      'Sujet de Seconde : « La poésie est-elle uniquement le lieu d’expression des sentiments intimes du poète ? »',
    problematique:
      'Si la poésie lyrique donne voix aux joies et aux peines individuelles, ne dépasse-t-elle pas le simple moi du poète pour célébrer une culture ou défendre des valeurs collectives ?',
    plan: [
      {
        part: 'I. La poésie comme chant de l’intime (le lyrisme)',
        subparts: [
          'A. Exprimer l’amour, la nostalgie et le deuil avec musicalité (Victor Hugo, Les Contemplations).',
          'B. Transformer une émotion personnelle en beauté partageable par le lecteur.'
        ]
      },
      {
        part: 'II. La poésie ouverte sur la communauté et le monde',
        subparts: [
          'A. Célébrer l’identité, la terre natale et la mémoire collective (Léopold Sédar Senghor, Chants d’ombre).',
          'B. Porter un message d’espoir et de justice face aux épreuves de l’histoire.'
        ]
      }
    ],
    modelEssay: {
      intro:
        'On associe volontiers la poésie à la confidence amoureuse, à la mélancolie ou au souvenir personnel. Toutefois, le poète parle-t-il uniquement de lui-même ? Il convient d’examiner si la poésie se réduit à l’expression des sentiments intimes ou si elle porte aussi une voix collective.',
      transition1:
        'Bien que le lyrisme personnel soit au cœur de nombreux poèmes, la parole poétique sait également s’élargir à toute une communauté.',
      bodyExcerpt:
        'Lorsque Léopold Sédar Senghor évoque son enfance à Joal dans Chants d’ombre, son émotion intime rejoint la célébration de toute la culture sérère et africaine. De son côté, Victor Hugo rappelle que le poète « marche devant les peuples comme une lumière ».',
      transition2:
        'Le « je » poétique devient ainsi le porte-parole d’une expérience humaine partagée.',
      conclusion:
        'En définitive, la poésie puise souvent sa source dans la sensibilité personnelle, mais sa force réside dans sa capacité à toucher l’universel.'
    }
  },

  /* ===================== Première (Lycée) ===================== */
  {
    id: 'diss-1ere-engagee',
    classes: ['premiere', 'terminale'],
    subject: 'Français',
    theme: 'Littérature engagée',
    level: 'Première · Terminale',
    title: 'L’écrivain doit-il s’engager dans les luttes de son temps ?',
    prompt:
      'Sujet : « Selon vous, la littérature doit-elle nécessairement s’engager pour défendre des causes sociales et politiques ? »',
    problematique:
      'La mission de l’écrivain est-elle d’éveiller les consciences face aux injustices de son époque, ou risque-t-il de sacrifier la beauté littéraire s’il transforme son œuvre en simple discours militant ?',
    plan: [
      {
        part: 'I. La littérature engagée : une arme de conscience et de liberté',
        subparts: [
          'A. Dénoncer l’oppression et l’injustice (Aimé Césaire, Cahier d’un retour au pays natal ; Ousmane Sembène, Les Bouts de bois de Dieu).',
          'B. Donner une voix aux sans-voix et éveiller l’esprit critique du lecteur.'
        ]
      },
      {
        part: 'II. Les risques d’une littérature purement militante et les droits de l’art',
        subparts: [
          'A. Le danger de la propagande : une œuvre réduite à un slogan vieillit vite.',
          'B. La littérature comme quête esthétique, évasion et exploration intime des sentiments.'
        ]
      },
      {
        part: 'III. L’engagement par la beauté du style',
        subparts: [
          'A. Les plus grandes œuvres engagées touchent durablement grâce à la puissance de leur écriture (Mariama Bâ, Une si longue lettre).',
          'B. L’écrivain s’engage d’abord en nommant le monde avec justesse et sincérité.'
        ]
      }
    ],
    modelEssay: {
      intro:
        'Face aux crises sociales, aux inégalités ou à la colonisation, de nombreux écrivains ont choisi de mettre leur plume au service de la justice. Toutefois, certains artistes estiment que la littérature n’a pas à servir une cause extérieure à la beauté du langage. La littérature doit-elle donc nécessairement être engagée, ou peut-elle trouver sa valeur en dehors des combats de son temps ?',
      transition1:
        'Force est de constater que l’écriture a souvent joué un rôle décisif dans l’éveil des consciences ; néanmoins, l’exigence d’engagement ne doit pas faire oublier la dimension proprement artistique de la littérature.',
      bodyExcerpt:
        'Dans Les Bouts de bois de Dieu, Ousmane Sembène retrace la grève des cheminots du Dakar-Niger pour montrer la dignité et la solidarité d’un peuple en lutte. De la même manière, Mariama Bâ dans Une si longue lettre interroge la condition féminine avec sensibilité. Mais si ces œuvres marquent les esprits, c’est précisément parce qu’elles unissent la force du témoignage à la maîtrise du récit.',
      transition2:
        'Il apparaît ainsi que l’engagement et la recherche esthétique, loin de s’exclure, se renforcent mutuellement.',
      conclusion:
        'En conclusion, l’écrivain n’est pas tenu d’écrire des manifestes politiques, mais toute grande œuvre, par sa lucidité et la justesse de son style, éclaire son époque et libère le regard du lecteur.'
    }
  },
  {
    id: 'diss-1ere-culture',
    classes: ['premiere'],
    subject: 'Français',
    theme: 'Culture africaine',
    level: 'Première · Lycée',
    title: 'Tradition orale et modernité dans la littérature africaine',
    prompt:
      'Sujet : « La littérature africaine écrite rompt-elle avec la tradition orale ou en est-elle le prolongement ? »',
    problematique:
      'En adoptant le livre et parfois la langue française, les écrivains africains s’éloignent-ils de l’oralité ancestrale, ou réinventent-ils au contraire la parole du griot dans une forme moderne ?',
    plan: [
      {
        part: 'I. Une rupture apparente liée au passage à l’écrit et au monde moderne',
        subparts: [
          'A. Le passage de la performance collective du conteur à la lecture solitaire.',
          'B. L’usage d’une langue étrangère et des genres écrits (roman, théâtre imprimé).'
        ]
      },
      {
        part: 'II. Un prolongement vivant de la sagesse et du rythme de l’oralité',
        subparts: [
          'A. L’intégration des contes, proverbes et mythes dans les textes écrits (Birago Diop, Les Contes d’Amadou Koumba).',
          'B. La musicalité et les images inspirées des langues africaines (Léopold Sédar Senghor, Chants d’ombre).'
        ]
      },
      {
        part: 'III. Une synthèse créatrice : le rendez-vous du donner et du recevoir',
        subparts: [
          'A. L’écrit fixe et préserve la mémoire orale menacée d’oubli (Amadou Hampâté Bâ).',
          'B. La littérature africaine contemporaine dialogue avec le monde tout en restant enracinée.'
        ]
      }
    ],
    modelEssay: {
      intro:
        'Longtemps transmise par la voix des griots et des anciens, la culture africaine s’est exprimée au XXe siècle à travers des romans, des poèmes et des pièces de théâtre publiés sous forme de livres. Ce passage de la parole vive à la page imprimée marque-t-il une rupture avec les racines, ou constitue-t-il une nouvelle manière de faire vivre l’oralité ?',
      transition1:
        'Bien que l’écriture modifie les conditions de transmission du récit, elle permet paradoxalement de recueillir et de diffuser la richesse de la tradition orale.',
      bodyExcerpt:
        'Chez Birago Diop, dans Les Contes d’Amadou Koumba, la prose française retrouve les tournures, les silences et l’humour du conteur traditionnel. De même, Léopold Sédar Senghor célèbre le rythme des tam-tams et des instruments traditionnels pour affirmer la vitalité de la Négritude tout en s’ouvrant à l’universel.',
      transition2:
        'C’est pourquoi le livre devient moins un substitut qu’un allié précieux de la mémoire collective.',
      conclusion:
        'En somme, loin de trahir la tradition orale, la littérature africaine écrite en assure la continuité et le rayonnement auprès des nouvelles générations.'
    }
  },

  /* ===================== Terminale (BAC) ===================== */
  {
    id: 'diss-philo-liberte',
    classes: ['terminale'],
    subject: 'Philosophie',
    theme: 'Liberté',
    level: 'Terminale · BAC',
    title: 'La liberté consiste-t-elle à faire tout ce que l’on veut ?',
    prompt: 'Sujet type BAC : « La liberté consiste-t-elle à faire tout ce que l’on veut ? »',
    problematique:
      'Si la liberté semble d’abord s’identifier à l’absence totale de contrainte, ne risque-t-elle pas de se détruire elle-même en caprice ou en servitude des désirs si elle n’est pas réglée par la raison et par la loi ?',
    plan: [
      {
        part: 'I. L’illusion d’une liberté sans limites (le libre arbitre immédiat)',
        subparts: [
          'A. Être libre, c’est d’abord agir sans contrainte extérieure (Spinoza : sentiment d’être cause de ses actes).',
          'B. Faire ce que l’on veut apparaît comme l’expression spontanée de la souveraineté individuelle.'
        ]
      },
      {
        part: 'II. Les impasses du « tout vouloir » : esclavage des passions et conflit social',
        subparts: [
          'A. Obéir à tous ses désirs, c’est devenir esclave de ses impulsions (Rousseau : « L’impulsion du seul appétit est esclavage »).',
          'B. La liberté absolue d’un individu entre nécessairement en conflit avec celle d’autrui (Hobbes : état de guerre).'
        ]
      },
      {
        part: 'III. La vraie liberté comme autonomie rationnelle et obéissance à la loi',
        subparts: [
          'A. Être libre, c’est vouloir ce que la raison juge juste (Kant : autonomie morale).',
          'B. Dans la cité, la loi juste garantit la liberté de chacun en protégeant tous les citoyens.'
        ]
      }
    ],
    modelEssay: {
      intro:
        'Dans le langage courant, se sentir libre signifie pouvoir choisir sans entrave ce que l’on désire faire à chaque instant. Pourtant, celui qui cède à tous ses caprices ou qui empiète sur les droits d’autrui est-il véritablement libre ? Dès lors, la liberté consiste-t-elle simplement à faire tout ce que l’on veut, ou exige-t-elle au contraire une maîtrise rationnelle de soi et le respect d’une loi commune ?',
      transition1:
        'Certes, l’absence de contrainte extérieure constitue la condition première de la liberté ; toutefois, identifier la liberté à la satisfaction immédiate de tous nos désirs conduit rapidement à une contradiction.',
      bodyExcerpt:
        'En effet, comme le montre Jean-Jacques Rousseau dans Du contrat social, « l’impulsion du seul appétit est esclavage, et l’obéissance à la loi qu’on s’est prescrite est liberté ». Celui qui suit aveuglément ses envies ne se gouverne pas lui-même : il est gouverné par ses passions.',
      transition2:
        'Il convient donc de dépasser l’opposition simpliste entre désir et règle pour comprendre que la véritable liberté s’accomplit dans l’autonomie.',
      conclusion:
        'En définitive, la liberté ne se réduit pas à l’arbitraire du « tout vouloir ». Elle suppose la capacité de réfléchir, de hiérarchiser ses choix par la raison et de reconnaître autrui comme un égal devant la loi.'
    }
  },
  {
    id: 'diss-philo-etat',
    classes: ['terminale'],
    subject: 'Philosophie',
    theme: 'État',
    level: 'Terminale · BAC',
    title: 'L’État est-il l’ennemi de la liberté individuelle ?',
    prompt: 'Sujet type BAC : « L’État est-il l’ennemi de la liberté individuelle ? »',
    problematique:
      'Comment une institution dotée du monopole de la contrainte légale peut-elle prétendre protéger la liberté des citoyens sans risquer de l’étouffer ?',
    plan: [
      {
        part: 'I. L’État perçu comme une menace pour les libertés individuelles',
        subparts: [
          'A. L’État impose des lois, des impôts et des sanctions qui limitent la sphère privée.',
          'B. La critique anti-autoritaire : le pouvoir tend toujours à abuser de sa force.'
        ]
      },
      {
        part: 'II. L’État comme condition nécessaire de la sécurité et de la liberté civile',
        subparts: [
          'A. Sans État, la loi du plus fort règne et personne n’est en sécurité (Hobbes).',
          'B. L’État de droit protège les faibles contre l’arbitraire et garantit les droits fondamentaux.'
        ]
      },
      {
        part: 'III. Concilier autorité de l’État et liberté par la démocratie',
        subparts: [
          'A. La séparation des pouvoirs (Montesquieu) empêche la tyrannie : « le pouvoir arrête le pouvoir ».',
          'B. La participation citoyenne fait de l’obéissance à la loi une expression de la souveraineté du peuple.'
        ]
      }
    ],
    modelEssay: {
      intro:
        'Par ses lois, ses forces de l’ordre et sa fiscalité, l’État semble d’abord restreindre ce que chaque individu pourrait faire à sa guise. Cependant, l’absence totale d’autorité publique garantirait-elle davantage de liberté, ou livrerait-elle chacun à l’insécurité ? Il faut donc se demander si l’État est par nature l’ennemi de la liberté individuelle ou s’il en est au contraire le garant.',
      transition1:
        'Si l’appareil étatique peut effectivement dériver vers l’oppression lorsque le pouvoir n’est pas contrôlé, il reste néanmoins indispensable pour sortir de la violence généralisée.',
      bodyExcerpt:
        'Dans l’état de nature décrit par Thomas Hobbes, l’individu jouit d’une liberté théorique illimitée mais vit dans la crainte permanente de la violence d’autrui. En instituant des lois communes et des tribunaux impartiaux, l’État de droit transforme une liberté précaire en une liberté civile garantie pour tous.',
      transition2:
        'Toutefois, pour que l’État ne devienne pas lui-même un danger, son pouvoir doit être encadré par des institutions équilibrées.',
      conclusion:
        'Ainsi, l’État n’est pas l’ennemi de la liberté individuelle lorsqu’il repose sur le droit, la séparation des pouvoirs et le contrôle démocratique des citoyens.'
    }
  },
  {
    id: 'diss-philo-travail',
    classes: ['terminale'],
    subject: 'Philosophie',
    theme: 'Travail',
    level: 'Terminale · BAC',
    title: 'Le travail n’est-il qu’une contrainte pour l’homme ?',
    prompt: 'Sujet type BAC : « Le travail n’est-il qu’une contrainte pour l’homme ? »',
    problematique:
      'Si le travail s’impose d’abord comme une nécessité pénible pour survivre, ne constitue-t-il pas aussi le moyen par lequel l’être humain transforme le monde et s’accomplit lui-même ?',
    plan: [
      {
        part: 'I. Le travail vécu comme une nécessité et une aliénation',
        subparts: [
          'A. Étymologiquement lié à la peine (tripalium), le travail répond d’abord au besoin vital de subsistance.',
          'B. Le travail mécanisé ou exploité peut déshumaniser le travailleur (Marx : aliénation).'
        ]
      },
      {
        part: 'II. Le travail comme facteur d’humanisation et de reconnaissance sociale',
        subparts: [
          'A. En transformant la nature, l’homme se transforme et prend conscience de ses capacités (Hegel).',
          'B. Le travail inscrit l’individu dans la société, lui donne une utilité et une dignité.'
        ]
      },
      {
        part: 'III. Vers un travail libérateur et créateur',
        subparts: [
          'A. La distinction entre travail subi et œuvre créatrice (Hannah Arendt).',
          'B. La nécessité de conditions de travail justes pour que l’effort devienne source d’épanouissement.'
        ]
      }
    ],
    modelEssay: {
      intro:
        'Souvent associé à la fatigue, aux horaires imposés et à l’obligation de gagner sa vie, le travail apparaît spontanément comme un fardeau dont on rêve de s’affranchir. Pourtant, une existence totalement dépourvue d’activité constructive rendrait-elle l’homme plus heureux ou plus libre ? Dès lors, le travail n’est-il qu’une contrainte subie, ou peut-il être un véritable vecteur d’accomplissement humain ?',
      transition1:
        'Bien que le travail comporte indéniablement une part de peine et de nécessité matérielle, le réduire à une simple punition empêche de comprendre sa fonction formatrice.',
      bodyExcerpt:
        'Selon Hegel, par le travail, l’homme imprime sa marque sur le monde extérieur et cesse de subir passivement la nature. De même, dans la société, le métier exercé avec compétence procure estime de soi et reconnaissance par la communauté.',
      transition2:
        'Cependant, cette valeur émancipatrice du travail ne peut se réaliser que si les conditions sociales respectent la dignité du travailleur.',
      conclusion:
        'En somme, le travail est d’abord une contrainte vitale, mais il devient une source de liberté et de création dès qu’il permet à l’homme de développer son intelligence et de contribuer utilement au bien commun.'
    }
  }
];

export const QUOTES_BANK = [
  {
    id: 'quote-hampate-ba',
    classes: ['3eme', 'seconde', 'premiere'],
    author: 'Amadou Hampâté Bâ',
    work: 'Discours à l’UNESCO (1960)',
    movement: 'Tradition orale & Culture africaine',
    theme: 'Culture africaine',
    quote: 'En Afrique, un vieillard qui meurt est une bibliothèque qui brûle.',
    usageContext: 'Idéal pour montrer la valeur de la transmission orale, des contes et de la mémoire des anciens.'
  },
  {
    id: 'quote-mariama-ba',
    classes: ['3eme', 'seconde', 'premiere', 'terminale'],
    author: 'Mariama Bâ',
    work: 'Une si longue lettre',
    movement: 'Littérature africaine',
    theme: 'Éducation & Lecture',
    quote: 'Les livres sont une arme pacifique mais sûre.',
    usageContext: 'Utile pour défendre l’école, la lecture et l’émancipation par le savoir.'
  },
  {
    id: 'quote-senghor-culture',
    classes: ['3eme', 'seconde', 'premiere', 'terminale'],
    author: 'Léopold Sédar Senghor',
    work: 'Liberté I',
    movement: 'Négritude',
    theme: 'Culture africaine',
    quote: 'La culture est au début et à la fin du développement.',
    usageContext: 'Pertinent pour montrer le rôle de la culture et de l’éducation dans le progrès d’un pays.'
  },
  {
    id: 'quote-birago-diop',
    classes: ['3eme', 'seconde'],
    author: 'Birago Diop',
    work: 'Les Contes d’Amadou Koumba',
    movement: 'Tradition orale & Culture africaine',
    theme: 'Culture africaine',
    quote: 'Écoute plus souvent les choses que les êtres.',
    usageContext: 'Parfait pour illustrer la sensibilité à la nature et la sagesse transmise par les contes.'
  },
  {
    id: 'quote-cesaire-negritude',
    classes: ['premiere', 'terminale'],
    author: 'Aimé Césaire',
    work: 'Cahier d’un retour au pays natal',
    movement: 'Négritude',
    theme: 'Littérature engagée',
    quote: 'Ma bouche sera la bouche des malheurs qui n’ont point de bouche, ma voix, la liberté de celles qui s’affaissent au cachot du désespoir.',
    usageContext: 'Référence clé pour illustrer le rôle du poète engagé qui prête sa voix aux opprimés.'
  },
  {
    id: 'quote-hugo-romantisme',
    classes: ['seconde', 'premiere', 'terminale'],
    author: 'Victor Hugo',
    work: 'Les Contemplations',
    movement: 'Romantisme',
    theme: 'Poésie & Sensibilité',
    quote: 'Fonction du poète : il marche devant les peuples comme une lumière et leur montre le chemin.',
    usageContext: 'Pertinent pour illustrer la mission morale et sociale du poète romantique.'
  },
  {
    id: 'quote-balzac-realisme',
    classes: ['seconde', 'premiere'],
    author: 'Honoré de Balzac',
    work: 'Avant-propos de La Comédie humaine',
    movement: 'Réalisme',
    theme: 'Roman & Société',
    quote: 'La Société française allait être l’historien, je ne devais être que le secrétaire.',
    usageContext: 'Utile pour définir le projet réaliste : observer fidèlement la société et les mœurs de son époque.'
  },
  {
    id: 'quote-rousseau-liberte',
    classes: ['terminale'],
    author: 'Jean-Jacques Rousseau',
    work: 'Du contrat social',
    movement: 'Lumières',
    theme: 'Liberté',
    quote: 'L’impulsion du seul appétit est esclavage, et l’obéissance à la loi qu’on s’est prescrite est liberté.',
    usageContext: 'Référence centrale en Philosophie pour distinguer le caprice de la véritable liberté morale et civique.'
  },
  {
    id: 'quote-montesquieu-etat',
    classes: ['terminale'],
    author: 'Montesquieu',
    work: 'De l’esprit des lois',
    movement: 'Lumières',
    theme: 'État',
    quote: 'La liberté est le droit de faire tout ce que les lois permettent.',
    usageContext: 'Permet de montrer que la loi juste ne détruit pas la liberté mais en fixe le cadre protecteur.'
  },
  {
    id: 'quote-kant-morale',
    classes: ['terminale'],
    author: 'Emmanuel Kant',
    work: 'Fondements de la métaphysique des mœurs',
    movement: 'Philosophie morale & politique',
    theme: 'Liberté',
    quote: 'Agis de telle sorte que tu traites l’humanité aussi bien dans ta personne que dans la personne de tout autre toujours en même temps comme une fin, et jamais simplement comme un moyen.',
    usageContext: 'Citation clé sur la dignité humaine, le respect d’autrui et l’éthique du travail.'
  },
  {
    id: 'quote-voltaire-travail',
    classes: ['terminale'],
    author: 'Voltaire',
    work: 'Candide',
    movement: 'Lumières',
    theme: 'Travail',
    quote: 'Le travail éloigne de nous trois grands maux : l’ennui, le vice et le besoin.',
    usageContext: 'Idéal pour conclure ou nuancer un devoir sur la valeur morale et pratique du travail.'
  }
];
