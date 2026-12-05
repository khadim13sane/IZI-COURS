export const LESSONS_TLE_FRANCAIS_PART2 = [
  {
    id: 'tle-fr-09-ecriture-invention',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'L’écriture d’invention : pastiche et parodie',
    subtitle: 'Imiter un style avec fidélité ou le détourner sur un mode comique',
    duration: '35 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer le pastiche (imitation admirative ou neutre d’un style) et la parodie (détournement comique ou satirique d’une œuvre)',
      'Repérer les traits stylistiques d’un auteur pour les reproduire avec justesse',
      'Respecter strictement les contraintes de genre, d’énonciation et de registre du sujet'
    ],
    memo: [
      'Pastiche = imiter le style (lexique, syntaxe, figures) d’un écrivain sur un sujet nouveau (« à la manière de... »). Parodie = détourner une œuvre ou un genre connu en créant un décalage comique ou critique.'
    ],
    sections: [
      {
        id: 'sec-tle-fr-09-1',
        title: '1. Pastiche vs Parodie',
        paragraphs: [
          'Dans un pastiche, on reprend les tics d’écriture d’un auteur (ex. les phrases longues de Proust, les alexandrins antithétiques de Hugo, les formules de La Fontaine) pour traiter un thème nouveau. Dans une parodie, on transpose un texte noble ou célèbre dans un cadre trivial (burlesque) ou critique.'
        ],
        table: {
          headers: ['Procédé', 'Objet imité', 'Intention dominante'],
          rows: [
            ['Pastiche', 'Le style personnel d’un auteur ou d’un courant', 'Hommage, exercice de style, virtuosité'],
            ['Parodie', 'Une œuvre précise, un personnage ou un code de genre', 'Rire, satire, mise à distance critique']
          ]
        }
      },
      {
        id: 'sec-tle-fr-09-2',
        title: '2. Méthode de rédaction',
        paragraphs: [
          'Avant d’écrire, dressez la liste des 4 ou 5 contraintes du sujet : statut de l’énonciateur, destinataire, genre (lettre, scène de théâtre, fable, article), tonalité et traits de style à imiter.'
        ],
        callouts: [{
          type: 'tip',
          title: 'Cohérence énonciative',
          body: 'Ne sortez jamais du cadre fictif imposé : si le sujet demande une lettre d’un personnage du XVIIe siècle, évitez tout anachronisme de vocabulaire.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-09-1',
        title: 'Exercice 1 : Pastiche ou parodie ?',
        statement: 'Récrire la scène du balcon de Roméo et Juliette en remplaçant les déclarations lyriques par une dispute sur le prix d’un forfait téléphonique : pastiche ou parodie ?',
        solution: 'Une parodie (détournement burlesque d’une scène tragique célèbre).'
      },
      {
        id: 'ex-tle-fr-09-2',
        title: 'Exercice 2 : Repérer des traits à pasticher',
        statement: 'Quels traits faudrait-il imiter pour écrire une fable « à la manière de La Fontaine » ?',
        solution: 'Vers irréguliers (alexandrins et octosyllabes), personnages animaux symbolisant des défauts humains, récit vif au présent de narration et morale finale concise.'
      },
      {
        id: 'ex-tle-fr-09-3',
        title: 'Exercice 3 : Contraintes',
        statement: 'Citez deux erreurs fatales dans un sujet d’écriture d’invention au Bac.',
        solution: 'Transformer le texte en simple commentaire analytique au lieu d’écrire l’œuvre demandée, ou oublier les contraintes de destinataire et de registre.'
      }
    ],
    quiz: [
      {
        question: 'Quel terme désigne l’imitation du style particulier d’un écrivain sur un sujet différent ?',
        options: ['Le pastiche', 'Le plagiat', 'L’ellipse', 'L’anaphore'],
        correctIndex: 0,
        explanation: 'Le pastiche reproduit la « manière » d’un auteur sans copier mot à mot.'
      },
      {
        question: 'La parodie se caractérise principalement par :',
        options: [
          'Un résumé scolaire neutre',
          'Un détournement ludique, comique ou satirique d’une œuvre ou d’un genre',
          'Une copie servile sans humour',
          'Un traité scientifique'
        ],
        correctIndex: 1,
        explanation: 'Elle joue sur le décalage entre le modèle connu et la version détournée.'
      },
      {
        question: 'Dans un pastiche d’une lettre du XVIIIe siècle, il faut impérativement éviter :',
        options: ['Les formules de politesse d’époque', 'Les anachronismes lexicaux modernes', 'Les connecteurs logiques', 'La ponctuation'],
        correctIndex: 1,
        explanation: 'Le vocabulaire doit respecter l’époque et le registre du modèle.'
      },
      {
        question: 'La réécriture d’un passage noble dans un langage familier ou trivial s’appelle :',
        options: ['Le travestissement burlesque', 'L’éloge funèbre', 'La tragédie pure', 'L’ode pindarique'],
        correctIndex: 0,
        explanation: 'Le burlesque crée un contraste comique entre sujet noble et style bas.'
      }
    ],
    lexicon: [
      { term: 'Pastiche', definition: 'Texte écrit en imitant fidèlement le style et les procédés d’un auteur.' },
      { term: 'Intertextualité', definition: 'Dialogue explicite ou implicite entre un texte nouveau et des textes antérieurs.' }
    ]
  },
  {
    id: 'tle-fr-10-resume',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Méthodologie du Bac : le résumé de texte',
    subtitle: 'Contraction fidèle, reformulation personnelle et respect du nombre de mots',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Dégager la structure logique et l’enchaînement des idées d’un texte argumentatif',
      'Reformuler avec concision en respectant le système d’énonciation de l’auteur',
      'Respecter scrupuleusement la marge de mots autorisée (±10 %)'
    ],
    memo: [
      'Le résumé n’est ni un commentaire (« L’auteur dit que... » est INTERDIT) ni un montage de citations. Il suit l’ordre du texte, garde la personne utilisée par l’auteur (je/nous/on) et respecte la limite de mots (ex. 150 mots ± 10 %).'
    ],
    sections: [
      {
        id: 'sec-tle-fr-10-1',
        title: '1. Les quatre règles d’or du résumé',
        paragraphs: [
          '1) Fidélité absolue aux idées de l’auteur (aucun ajout personnel, aucune critique, aucune suppression d’une idée majeure). 2) Ordre conservé (respecter la progression logique et les transitions). 3) Reformulation personnelle (éviter de recopier des phrases entières). 4) Même énonciation (si l’auteur écrit « je » ou « nous », le résumé écrit « je » ou « nous »).'
        ],
        table: {
          headers: ['À FAIRE', 'À PROSCRIRE'],
          rows: [
            ['Respecter l’ordre du texte et ses articulations', 'Écrire « L’auteur affirme que... » ou « Dans ce texte... »'],
            ['Reformuler de façon dense (supprimer exemples secondaires et redites)', 'Recopier des propositions entières mot pour mot'],
            ['Compter exactement les mots et indiquer le total à la fin', 'Dépasser la marge de ±10 %']
          ]
        }
      },
      {
        id: 'sec-tle-fr-10-2',
        title: '2. Technique de contraction et comptage des mots',
        paragraphs: [
          'Au brouillon, découpez le texte en unités de sens, titrez chaque bloc et supprimez les exemples illustratifs, parenthèses et développements redondants. Rappelez-vous la règle du comptage : toute unité typographique séparée par un espace compte pour 1 mot ; l’apostrophe sépare deux mots (« l’école » = 2 mots ; « c’est-à-dire » = 4 mots).'
        ],
        callouts: [{
          type: 'warning',
          title: 'Ne jamais commenter dans le résumé',
          body: 'Dans l’épreuve du Bac (résumé + discussion), vos avis personnels vont uniquement dans la discussion, jamais dans le résumé.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-10-1',
        title: 'Exercice 1 : Compter les mots',
        statement: 'Combien de mots compte la phrase suivante : « L’éducation reste aujourd’hui l’outil le plus sûr contre l’exclusion. » ?',
        solution: 'L’ (1) éducation (2) reste (3) aujourd’hui (4) l’ (5) outil (6) le (7) plus (8) sûr (9) contre (10) l’ (11) exclusion (12) = 12 mots.'
      },
      {
        id: 'ex-tle-fr-10-2',
        title: 'Exercice 2 : Corriger un début de résumé',
        statement: 'Corrigez ce début fautif : « Dans cet extrait, le journaliste explique que nous devons protéger les forêts. »',
        solution: '« Nous devons protéger les forêts... » (supprimer « Dans cet extrait, le journaliste explique que »).'
      },
      {
        id: 'ex-tle-fr-10-3',
        title: 'Exercice 3 : Contracter une phrase',
        statement: 'Contractez en moins de 10 mots : « De nos jours, les téléphones portables, les tablettes et les ordinateurs connectés prennent une place immense dans la vie quotidienne des adolescents. »',
        solution: '« Aujourd’hui, les écrans connectés dominent le quotidien des adolescents. » (9 mots).'
      }
    ],
    quiz: [
      {
        question: 'Dans un résumé de texte, quelle tournure est formellement interdite ?',
        options: [
          'L’usage de connecteurs logiques (donc, cependant)',
          '« L’auteur pense que... » ou « Selon ce texte... »',
          'La reformulation par synonymes',
          'Le respect des paragraphes'
        ],
        correctIndex: 1,
        explanation: 'Le résumé se met directement à la place de l’énonciateur sans métadiscours.'
      },
      {
        question: 'Pour un résumé demandé en 200 mots avec tolérance de ±10 %, la fourchette acceptée est :',
        options: ['150 à 250 mots', '180 à 220 mots', '190 à 210 mots', '200 mots exactement sans écart'],
        correctIndex: 1,
        explanation: '10 % de 200 = 20 mots, soit [180 ; 220].'
      },
      {
        question: 'Combien de mots compte l’expression « l’aujourd’hui » ou « c’est-à-dire » (selon apostrophes et traits d’union) ?',
        options: [
          '1 mot pour c’est-à-dire',
          '4 mots pour c’ / est / à / dire',
          '2 mots pour c’est-à-dire',
          '0 mot'
        ],
        correctIndex: 1,
        explanation: 'Apostrophes et traits d’union séparent généralement les mots lexicaux (c’ + est + à + dire = 4).'
      },
      {
        question: 'Que doit-on faire des longs exemples chiffrés ou anecdotes purement illustratives lors d’un résumé ?',
        options: [
          'Les recopier intégralement',
          'Les supprimer ou les condenser dans l’idée générale qu’ils illustrent',
          'Les placer en note de bas de page',
          'En inventer d’autres'
        ],
        correctIndex: 1,
        explanation: 'On conserve la charpente argumentative, pas les ornements illustratifs.'
      }
    ],
    lexicon: [
      { term: 'Contraction de texte', definition: 'Réduction proportionnelle d’un texte conservant ses idées essentielles et son mouvement logique.' },
      { term: 'Métadiscours', definition: 'Discours sur le texte (« L’auteur dit que... »), proscrit dans le résumé.' }
    ]
  },
  {
    id: 'tle-fr-11-dissertation-discussion',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Méthodologie du Bac : dissertation et discussion',
    subtitle: 'Problématique littéraire ou générale, plan structuré et exemples précis',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer le sujet de dissertation littéraire et le sujet de discussion (suite au résumé)',
      'Construire une introduction complète (accroche, sujet/citation, problématique, plan)',
      'Rédiger des paragraphes argumentés appuyés sur des œuvres littéraires précises'
    ],
    memo: [
      'La dissertation littéraire porte sur un genre, un mouvement ou le rôle de l’écrivain ; la discussion approfondit une thèse tirée du texte résumé. Dans les deux cas : Introduction (3 temps) → 2 ou 3 grandes parties équilibrées → Conclusion (bilan + ouverture).'
    ],
    sections: [
      {
        id: 'sec-tle-fr-11-1',
        title: '1. Analyser le libellé et choisir le bon plan',
        paragraphs: [
          'Repérez la consigne : « Discutez », « Dans quelle mesure », « Pensez-vous que... » appellent un plan dialectique (1. Validité de la thèse / 2. Limites ou antithèse / 3. Dépassement ou conditions). « Montrez que », « Quelles sont les fonctions de... » appellent un plan thématique ou analytique (2 ou 3 aspects complémentaires).'
        ],
        table: {
          headers: ['Partie', 'Contenu obligatoire'],
          rows: [
            ['Introduction', '1. Amener le sujet (contexte) ; 2. Poser la citation/problématique ; 3. Annoncer le plan'],
            ['Développement (paragraphe type)', 'Idée directrice (argument) + Explication + Exemple littéraire ou culturel précis et analysé'],
            ['Transitions', 'Bilan de la partie qui s’achève + question relançant vers la partie suivante'],
            ['Conclusion', 'Synthèse ferme répondant à la problématique + ouverture pertinente sans hors-sujet']
          ]
        }
      },
      {
        id: 'sec-tle-fr-11-2',
        title: '2. Mobiliser ses lectures efficacement',
        paragraphs: [
          'Évitez le « catalogue de titres » : un exemple n’est probant que si vous expliquez en 3 ou 4 phrases ce que l’œuvre montre précisément par rapport à votre argument (ex. L’Aventure ambiguë pour le conflit culturel, Les Bouts de bois de Dieu pour l’engagement social).'
        ],
        callouts: [{
          type: 'tip',
          title: 'Souligner les titres d’œuvres',
          body: 'Dans une copie manuscrite, soulignez toujours les titres d’ouvrages complets (Les Fleurs du mal) et mettez entre guillemets les titres de poèmes ou chapitres.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-11-1',
        title: 'Exercice 1 : Plan dialectique',
        statement: 'Proposez un plan en 3 parties pour : « La littérature doit-elle uniquement chercher à plaire au lecteur ? »',
        solution: 'I. Le plaisir esthétique et l’évasion comme moteurs premiers de la lecture. II. Toutefois, la littérature vise aussi à instruire, témoigner et éveiller les consciences (engagement). III. L’idéal classique et moderne unit souvent « plaire et instruire » grâce à la beauté de la forme.'
      },
      {
        id: 'ex-tle-fr-11-2',
        title: 'Exercice 2 : Annonce de plan',
        statement: 'Reformulez cette annonce maladroite : « Dans un premier temps je vais dire oui et dans un second temps je dirai non. »',
        solution: '« Nous montrerons d’abord en quoi la littérature offre un espace privilégié de plaisir et d’évasion, avant d’examiner sa portée critique et engagée, puis de voir comment beauté formelle et utilité morale se conjuguent. »'
      },
      {
        id: 'ex-tle-fr-11-3',
        title: 'Exercice 3 : Exploiter un exemple',
        statement: 'Reliez La Grève des bàttu d’Aminata Sow Fall à l’idée que le roman est un miroir critique de la société.',
        solution: 'En mettant en scène l’expulsion des mendiants pour attirer les touristes et la riposte organisée des mendiants, Sow Fall dénonce l’hypocrisie sociale et les dérives utilitaristes des élites urbaines.'
      }
    ],
    quiz: [
      {
        question: 'Quel type de plan convient à une consigne contenant « Discutez cette affirmation » ?',
        options: ['Un plan purement descriptif', 'Un plan dialectique (thèse / limites / dépassement)', 'Un résumé linéaire', 'Une liste sans transitions'],
        correctIndex: 1,
        explanation: 'Discuter signifie examiner les arguments pour, les limites et proposer une synthèse.'
      },
      {
        question: 'Dans une copie manuscrite, comment marque-t-on le titre d’un roman ou d’un recueil ?',
        options: ['On le met entre parenthèses', 'On le souligne', 'On l’écrit au crayon', 'On l’abrège'],
        correctIndex: 1,
        explanation: 'Le soulignement manuscrit équivaut à l’italique imprimé.'
      },
      {
        question: 'Un paragraphe argumentatif complet en dissertation associe :',
        options: [
          'Un titre de livre seul',
          'Une idée directrice + une explication + un exemple précis analysé',
          'Une série de questions sans réponses',
          'Un résumé du chapitre 1'
        ],
        correctIndex: 1,
        explanation: 'L’exemple doit toujours être rattaché à l’argument.'
      },
      {
        question: 'À quel moment annonce-t-on le plan du devoir ?',
        options: [
          'À la toute fin de l’introduction',
          'Au milieu de la conclusion',
          'Dans le titre',
          'Jamais'
        ],
        correctIndex: 0,
        explanation: 'L’introduction se clôt par l’annonce claire des axes du développement.'
      }
    ],
    lexicon: [
      { term: 'Plan dialectique', definition: 'Plan critique examinant une thèse, ses limites/antithèse, puis un dépassement synthétique.' },
      { term: 'Ouverture', definition: 'Dernière phrase de la conclusion élargissant la réflexion vers une question connexe pertinente.' }
    ]
  },
  {
    id: 'tle-fr-12-commentaire-compose',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Commentaire suivi et commentaire composé',
    subtitle: 'Projet de lecture, axes thématiques et articulation fond/forme',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer le commentaire suivi (progression linéaire) du commentaire composé (plan thématique en axes)',
      'Formuler un projet de lecture pertinent après repérage des procédés',
      'Fusionner constamment l’analyse du sens (fond) et des procédés stylistiques (forme)'
    ],
    memo: [
      'Le commentaire composé regroupe les observations en 2 ou 3 axes thématiques et stylistiques (sans séparer « le fond » et « la forme »). Chaque sous-partie cite un procédé précis (champ lexical, temps verbal, figure, rythme) et en interprète l’effet.'
    ],
    sections: [
      {
        id: 'sec-tle-fr-12-1',
        title: '1. Commentaire composé vs Commentaire suivi',
        paragraphs: [
          'Le commentaire suivi explique le texte dans l’ordre de ses mouvements successifs (1er mouvement, 2e mouvement...), en veillant à ne pas tomber dans la paraphrase. Le commentaire composé réorganise l’étude autour de 2 ou 3 centres d’intérêt (axes de lecture) répondant à une problématique littéraire.'
        ],
        table: {
          headers: ['Étape du commentaire composé', 'Objectif'],
          rows: [
            ['Introduction', 'Situer (auteur, œuvre, date, contexte), présenter l’extrait, poser la problématique et annoncer les 2 ou 3 axes'],
            ['Axe I & Axe II (2 à 3 sous-parties chacun)', 'Démontrer chaque axe par : Idée → Citation brève → Procédé nommé → Interprétation'],
            ['Conclusion', 'Bilan des axes + réponse à la problématique + rapprochement pertinent (ouverture)']
          ]
        }
      },
      {
        id: 'sec-tle-fr-12-2',
        title: '2. Éviter les deux grands écueils',
        paragraphs: [
          '1) La paraphrase : répéter ce que dit le texte sans analyser comment il le dit. 2) Le catalogue technique : aligner des noms de figures (« il y a une métaphore l. 3, une allitération l. 5 ») sans expliquer ce qu’elles expriment.'
        ],
        callouts: [{
          type: 'attention',
          title: 'Règle d’or : Fond + Forme ensemble',
          body: 'Ne faites jamais une partie I sur « les thèmes » et une partie II sur « le style » ! Chaque sous-partie doit mêler sens et écriture.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-12-1',
        title: 'Exercice 1 : Améliorer un plan',
        statement: 'Pourquoi ce plan est-il mauvais pour commenter un poème de Senghor : « I. Les thèmes du poème ; II. Les figures de style du poème » ?',
        solution: 'Il dissocie artificiellement le fond et la forme. Il faut plutôt des axes liant sens et écriture, par exemple : « I. Une évocation lyrique et musicale de l’enfance ; II. Un chant engagé célébrant la dignité africaine ».'
      },
      {
        id: 'ex-tle-fr-12-2',
        title: 'Exercice 2 : Interpréter un procédé',
        statement: 'Comment commenter l’anaphore de « Femme noire, femme africaine » chez Senghor ?',
        solution: 'La répétition incantatoire en début de vers (anaphore) rythme le poème à la manière d’un chant solennel et exprime l’admiration fervente et protectrice du poète.'
      },
      {
        id: 'ex-tle-fr-12-3',
        title: 'Exercice 3 : Citation intégrée',
        statement: 'Intégrez proprement la citation « ce fleuve de feu » dans une phrase d’analyse.',
        solution: 'L’auteur suggère la violence de la colère grâce à la métaphore « ce fleuve de feu », qui associe l’écoulement irrésistible à la brûlure.'
      }
    ],
    quiz: [
      {
        question: 'Dans un commentaire composé, les axes du plan doivent :',
        options: [
          'Séparer les idées dans l’axe I et la grammaire dans l’axe II',
          'Associer à chaque étape l’analyse du sens et l’étude des procédés littéraires',
          'Résumer toute la vie de l’auteur',
          'Paraphraser ligne par ligne'
        ],
        correctIndex: 1,
        explanation: 'Forme et sens sont toujours analysés conjointement.'
      },
      {
        question: 'Comment appelle-t-on le défaut consistant à redire le contenu d’un texte avec d’autres mots sans analyser sa portée littéraire ?',
        options: ['L’ironie', 'La paraphrase', 'La synthèse', 'La versification'],
        correctIndex: 1,
        explanation: 'La paraphrase répète ; le commentaire explique et interprète.'
      },
      {
        question: 'Le commentaire suivi étudie le texte :',
        options: [
          'Dans l’ordre chronologique de ses mouvements successifs',
          'En commençant par la fin',
          'Sans aucune citation',
          'En un seul mot'
        ],
        correctIndex: 0,
        explanation: 'Il suit la progression linéaire du passage.'
      },
      {
        question: 'Pour être convaincant, chaque relevé stylistique dans un commentaire doit comporter :',
        options: [
          'Uniquement le numéro de ligne',
          'La citation précise, le nom du procédé et son effet/sens dans le passage',
          'Le prix du livre',
          'Un synonyme aléatoire'
        ],
        correctIndex: 1,
        explanation: 'Citer + nommer + interpréter est le triptyque gagnant.'
      }
    ],
    lexicon: [
      { term: 'Projet de lecture', definition: 'Problématique directrice orientant l’interprétation d’un texte en commentaire composé.' },
      { term: 'Paraphrase', definition: 'Simple reformulation du sens littéral d’un texte sans analyse des procédés ni interprétation.' }
    ]
  },
  {
    id: 'tle-fr-13-synthese-documents',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'La synthèse de documents',
    subtitle: 'Confronter plusieurs sources avec objectivité et sans avis personnel',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Confronter un corpus de 3 ou 4 documents (textes, tableaux, images) autour d’une problématique',
      'Organiser un plan thématique croisant les documents (jamais document par document)',
      'Maintenir une stricte neutralité (aucun avis personnel ni exemple extérieur)'
    ],
    memo: [
      'Règle absolue de la synthèse : 1) Jamais de plan « Doc 1, puis Doc 2, puis Doc 3 » ; 2) Toujours confronter les documents à l’intérieur de parties thématiques ; 3) Rester strictement objectif sans utiliser « je » ni ajouter d’idées extérieures au dossier.'
    ],
    sections: [
      {
        id: 'sec-tle-fr-13-1',
        title: '1. Méthode du tableau de confrontation',
        paragraphs: [
          'Lisez rapidement tous les documents pour identifier le thème commun, puis dressez au brouillon un tableau à double entrée : en colonnes les documents (Doc 1, Doc 2, Doc 3...), en lignes les grands thèmes (constats, causes, conséquences, solutions). Ce tableau révèle aussitôt les convergences et les divergences, dictant votre plan en 2 ou 3 parties.'
        ],
        table: {
          headers: ['Critère', 'Synthèse de documents', 'Dissertation / Discussion'],
          rows: [
            ['Sources utilisées', 'Uniquement les documents du dossier', 'Culture personnelle, lectures, exemples'],
            ['Avis personnel (« je »)', 'Strictement interdit (neutralité totale)', 'Attendu via une prise de position argumentée'],
            ['Organisation', 'Plan thématique confrontant plusieurs docs par paragraphe', 'Plan dialectique ou thématique']
          ]
        }
      },
      {
        id: 'sec-tle-fr-13-2',
        title: '2. Rédiger la synthèse',
        paragraphs: [
          'En introduction, présentez le thème général, les documents du dossier (auteurs, titres, dates) et la problématique, puis annoncez le plan. Dans chaque paragraphe, faites dialoguer au moins deux documents (« Tandis que A souligne..., B nuance en montrant... »).'
        ],
        callouts: [{
          type: 'warning',
          title: 'Interdit d’analyser document par document',
          body: 'Consacrer la partie I au document 1 et la partie II au document 2 est un hors-méthode sanctionné : chaque partie doit croiser les sources.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-13-1',
        title: 'Exercice 1 : Repérer les erreurs de méthode',
        statement: 'Un élève écrit dans sa synthèse : « Comme le prouve le roman Germinal que j’ai lu l’an dernier, le document 2 a tout à fait raison. » Relevez deux fautes de méthode.',
        solution: '1) Ajout d’une référence extérieure au dossier (Germinal) ; 2) Prise de position subjective (« j’ai lu », « a tout à fait raison »).'
      },
      {
        id: 'ex-tle-fr-13-2',
        title: 'Exercice 2 : Formule de confrontation',
        statement: 'Reliez deux idées opposées du Doc 1 (favorable au télétravail) et du Doc 3 (inquiet de l’isolement social) de façon neutre.',
        solution: '« Si le document 1 met en avant les gains de flexibilité du télétravail, le document 3 alerte en revanche sur le risque d’isolement professionnel qu’il engendre. »'
      },
      {
        id: 'ex-tle-fr-13-3',
        title: 'Exercice 3 : Intégrer un graphique',
        statement: 'Comment exploiter un tableau statistique dans une synthèse ?',
        solution: 'En dégageant la tendance chiffrée principale (sans recopier toutes les lignes) pour confirmer ou nuancer les textes.'
      }
    ],
    quiz: [
      {
        question: 'Dans une synthèse de documents, a-t-on le droit de donner son opinion personnelle dans la conclusion ?',
        options: [
          'Oui, toujours avec « Je pense que »',
          'Non, la synthèse reste rigoureusement objective et fidèle au seul dossier',
          'Oui, uniquement sur le document 1',
          'Oui, en inventant de nouveaux chiffres'
        ],
        correctIndex: 1,
        explanation: 'La conclusion dresse uniquement le bilan objectif des apports du dossier.'
      },
      {
        question: 'Quel type de plan est OBLIGATOIRE en synthèse ?',
        options: [
          'Un plan document par document',
          'Un plan thématique croisant et confrontant les documents dans chaque partie',
          'Un résumé du seul premier texte',
          'Un poème en alexandrins'
        ],
        correctIndex: 1,
        explanation: 'Synthétiser signifie mettre en relation les sources autour d’idées communes.'
      },
      {
        question: 'Quel outil de brouillon permet de croiser efficacement 3 ou 4 documents ?',
        options: ['Un tableau synoptique (lignes = thèmes, colonnes = documents)', 'Une liste de courses', 'Un dessin libre', 'Une règle de trois'],
        correctIndex: 0,
        explanation: 'Il visualise immédiatement accords, nuances et oppositions.'
      },
      {
        question: 'Peut-on citer une citation longue de 5 lignes dans une synthèse ?',
        options: [
          'Oui, autant qu’on veut',
          'Non, il faut reformuler de manière concise et claire',
          'Oui, en remplaçant toute analyse',
          'Seulement en latin'
        ],
        correctIndex: 1,
        explanation: 'La synthèse exige concision et reformulation.'
      }
    ],
    lexicon: [
      { term: 'Corpus', definition: 'Ensemble cohérent de documents (textes, tableaux, images) réunis autour d’une même question.' },
      { term: 'Confrontation', definition: 'Mise en regard des convergences et divergences entre plusieurs sources.' }
    ]
  },
  {
    id: 'tle-fr-14-compte-rendu-rapport',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Le compte rendu et le rapport',
    subtitle: 'Rédaction professionnelle : informer fidèlement vs analyser et proposer',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Distinguer les fonctions du compte rendu (relation fidèle et neutre) et du rapport (étude approfondie débouchant sur des propositions)',
      'Maîtriser les mentions d’en-tête et la structure de chaque écrit professionnel',
      'Adapter le niveau de langue (courant/soutenu, clair, impersonnel)'
    ],
    memo: [
      'Le compte rendu relate objectivement un événement, une réunion ou une mission sans prendre parti. Le rapport analyse un problème constaté sur le terrain, en établit les causes et formule des recommandations précises à un supérieur.'
    ],
    sections: [
      {
        id: 'sec-tle-fr-14-1',
        title: '1. Comparaison entre compte rendu et rapport',
        paragraphs: [
          'En milieu associatif, scolaire ou professionnel, ces deux documents répondent à des besoins distincts de communication interne.'
        ],
        table: {
          headers: ['Critère', 'Compte rendu (CR)', 'Rapport'],
          rows: [
            ['Objectif', 'Rendre compte fidèlement d’une réunion, visite ou activité', 'Étudier une situation/problème et proposer des solutions'],
            ['Objectivité / Avis', 'Strictement factuel et neutre', 'Analytique, argumenté, avec recommandations concrètes'],
            ['Structure type', 'En-tête (objet, date, présents) → Ordre du jour / Faits → Décisions', 'En-tête (De/À/Objet) → Introduction → Faits & causes → Propositions → Conclusion']
          ]
        }
      },
      {
        id: 'sec-tle-fr-14-2',
        title: '2. Qualités rédactionnelles attendues',
        paragraphs: [
          'Privilégiez des phrases courtes, un vocabulaire précis, des titres de rubriques visibles et une stricte clarté chronologique ou logique. Évitez les jugements affectifs.'
        ],
        callouts: [{
          type: 'tip',
          title: 'Compte rendu de réunion',
          body: 'Notez toujours la date, l’heure, le lieu, les noms des participants (présents/excusés), l’ordre du jour, les échanges essentiels et les décisions votées.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-14-1',
        title: 'Exercice 1 : Choisir le bon document',
        statement: 'Le proviseur vous demande d’enquêter sur les causes des retards répétés en classe de Terminale et de lui soumettre trois solutions pratiques. Compte rendu ou rapport ?',
        solution: 'Un rapport (analyse des causes + propositions de solutions destinées à un décideur).'
      },
      {
        id: 'ex-tle-fr-14-2',
        title: 'Exercice 2 : Reformulation neutre',
        statement: 'Rendez objectif ce passage d’un compte rendu : « Le trésorier a crié de façon ridicule sur tout le monde parce qu’il ne sait pas compter. »',
        solution: '« Un vif désaccord a opposé le trésorier aux membres au sujet de la vérification des comptes. »'
      },
      {
        id: 'ex-tle-fr-14-3',
        title: 'Exercice 3 : Structure du rapport',
        statement: 'Citez les trois grandes sections du corps d’un rapport.',
        solution: '1) Exposé des faits constatés ; 2) Analyse des causes et conséquences ; 3) Recommandations et plan d’action proposé.'
      }
    ],
    quiz: [
      {
        question: 'Quel document se limite à relater fidèlement ce qui s’est dit et décidé lors d’une assemblée ?',
        options: ['Le rapport d’expertise', 'Le compte rendu de réunion', 'Le pastiche', 'La dissertation'],
        correctIndex: 1,
        explanation: 'Le compte rendu est purement descriptif et informatif.'
      },
      {
        question: 'À la différence du compte rendu, le rapport comporte obligatoirement à la fin :',
        options: [
          'Des poèmes',
          'Une analyse critique débouchant sur des propositions / recommandations d’action',
          'La liste des absents uniquement',
          'Des devinettes'
        ],
        correctIndex: 1,
        explanation: 'Le rapport éclaire la prise de décision d’un responsable.'
      },
      {
        question: 'Quel registre de langue convient à un rapport adressé au proviseur ou à un directeur ?',
        options: ['Familier', 'Courant à soutenu, précis et courtois', 'Argotique', 'Lyrique excessif'],
        correctIndex: 1,
        explanation: 'La clarté et la courtoisie institutionnelle sont de rigueur.'
      },
      {
        question: 'Dans un compte rendu de réunion, que faut-il indiquer dès l’en-tête ?',
        options: [
          'Date, lieu, objet de la réunion, liste des présents et ordre du jour',
          'Uniquement sa signature',
          'Le résumé d’un roman',
          'Aucune date'
        ],
        correctIndex: 0,
        explanation: 'Ces mentions authentifient le document.'
      }
    ],
    lexicon: [
      { term: 'Ordre du jour', definition: 'Liste des points prévus pour être examinés au cours d’une réunion.' },
      { term: 'Recommandation', definition: 'Proposition d’action concrète formulée à la fin d’un rapport.' }
    ]
  },
  {
    id: 'tle-fr-15-correspondance',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'La correspondance : lettre administrative et lettre de motivation',
    subtitle: 'Codes de présentation, formules d’appel, courtoisie et argumentation',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Respecter la mise en page normée d’une lettre administrative ou officielle',
      'Maîtriser les formules d’appel et de politesse selon le destinataire',
      'Rédiger une lettre de motivation convaincante (Vous - Moi - Nous)'
    ],
    memo: [
      'Une lettre officielle comprend : coordonnées de l’expéditeur (haut gauche), lieu et date (haut droite), destinataire (haut droite), objet, formule d’appel, corps structuré (3 paragraphes), formule de politesse reprenant la formule d’appel, et signature.'
    ],
    sections: [
      {
        id: 'sec-tle-fr-15-1',
        title: '1. Présentation et règles de la lettre administrative',
        paragraphs: [
          'La lettre officielle obéit à des codes stricts de respect et de clarté. L’objet résume en une ligne le motif du courrier (ex. « Objet : Demande d’inscription en classe préparatoire »). Le corps va droit au but sans familiarité.'
        ],
        table: {
          headers: ['Élément', 'Règle précise'],
          rows: [
            ['Formule d’appel', '« Monsieur le Proviseur, » / « Madame la Directrice, » (reprise exacte du titre)'],
            ['Structure motivation (« Vous - Moi - Nous »)', '1. Pourquoi votre établissement/entreprise (Vous) ; 2. Mes compétences et parcours (Moi) ; 3. Notre collaboration future (Nous)'],
            ['Formule de politesse finale', 'Doit reprendre la formule d’appel : « Je vous prie d’agréer, Madame la Directrice, l’expression de mes salutations distinguées. »']
          ]
        }
      },
      {
        id: 'sec-tle-fr-15-2',
        title: '2. Pièges à éviter dans la politesse',
        paragraphs: [
          'On adresse « l’expression de sa considération distinguée » ou « de ses salutations respectueuses » à un supérieur, mais on n’écrit jamais « Recevez mes sentiments » dans un cadre professionnel strict (surtout d’un homme à une femme ou inversement). Évitez aussi « Merci d’avance » en fin de lettre officielle.'
        ],
        callouts: [{
          type: 'tip',
          title: 'Concordance appel / politesse',
          body: 'Si vous commencez par « Monsieur le Maire, », votre phrase finale doit impérativement répéter « Monsieur le Maire » (et non « Monsieur » tout court).'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-15-1',
        title: 'Exercice 1 : Corriger une formule de politesse',
        statement: 'Corrigez : « En espérant une réponse vite, merci d’avance, cordialement. » pour une lettre adressée à un doyen d’université.',
        solution: '« Dans l’attente de votre réponse, je vous prie d’agréer, Monsieur le Doyen, l’expression de ma haute considération. »'
      },
      {
        id: 'ex-tle-fr-15-2',
        title: 'Exercice 2 : Rédiger un objet',
        statement: 'Formulez un objet précis pour une lettre demandant un stage de deux mois dans un laboratoire d’analyses à Dakar.',
        solution: '« Objet : Candidature à un stage de deux mois en laboratoire d’analyses médicales. »'
      },
      {
        id: 'ex-tle-fr-15-3',
        title: 'Exercice 3 : Schéma Vous - Moi - Nous',
        statement: 'À quoi correspond la partie « Nous » dans une lettre de motivation ?',
        solution: 'À la projection concrète de ce que le candidat et l’institution réaliseront ensemble (disponibilité pour un entretien, contribution aux projets de l’équipe).'
      }
    ],
    quiz: [
      {
        question: 'Dans une lettre officielle, la formule de politesse finale doit :',
        options: [
          'Être écrite en langage familier',
          'Reprendre exactement la formule d’appel utilisée en début de lettre',
          'Comporter des points d’exclamation',
          'Se terminer par « Bisous » ou « À bientôt »'
        ],
        correctIndex: 1,
        explanation: 'Ex. « Madame la Directrice » en appel ⇒ reprise de « Madame la Directrice » dans la salutation finale.'
      },
      {
        question: 'Dans une lettre de motivation structurée « Vous - Moi - Nous », le paragraphe « Moi » présente :',
        options: [
          'L’histoire de l’entreprise',
          'Les diplômes, qualités et expériences du candidat en lien avec le poste',
          'La date du jour',
          'Le salaire souhaité uniquement'
        ],
        correctIndex: 1,
        explanation: 'Il valorise les atouts pertinents du candidat.'
      },
      {
        question: 'À quoi sert la mention « Objet : ... » en haut d’une lettre administrative ?',
        options: [
          'À résumer en quelques mots le motif précis du courrier',
          'À remplacer la signature',
          'À indiquer le poids de la lettre',
          'À remercier le lecteur'
        ],
        correctIndex: 0,
        explanation: 'Elle facilite le tri et la compréhension immédiate.'
      },
      {
        question: 'Où place-t-on normalement les coordonnées de l’expéditeur dans une lettre administrative française ?',
        options: ['En haut à gauche', 'Tout en bas à gauche', 'Au verso de la feuille', 'Au centre en gros caractères'],
        correctIndex: 0,
        explanation: 'Expéditeur en haut à gauche ; lieu/date et destinataire en haut à droite.'
      }
    ],
    lexicon: [
      { term: 'Formule d’appel', definition: 'Désignation respectueuse du destinataire ouvrant le corps de la lettre (« Monsieur le Directeur, »).' },
      { term: 'Pièce jointe (PJ)', definition: 'Document annexé à la lettre (CV, relevé de notes, attestation) mentionné au bas du courrier.' }
    ]
  }
];
