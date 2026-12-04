export const LESSONS_4EME_FRANCAIS_PART1 = [
  {
    id: '4eme-fr-01-nouvelle-fantastique',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Lecture',
    chapter: 'Chapitre 1 : La nouvelle et le conte fantastique',
    title: 'La nouvelle et le conte fantastique',
    description: 'Caractéristiques de la nouvelle (récit bref, chute), distinction entre merveilleux et fantastique (hésitation entre explication rationnelle et surnaturelle) et procédés de l’étrange.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Nouvelle', 'Fantastique', 'Chute', 'Surnaturel'],
    objectives: [
      'Identifier les traits d’une nouvelle : brièveté, peu de personnages, unité d’action et chute.',
      'Distinguer le fantastique (irruption de l’inexplicable dans le réel) du merveilleux (conte).',
      'Repérer les procédés qui créent l’atmosphère d’angoisse et d’hésitation.'
    ],
    prerequisites: ['Connaître le schéma narratif et le conte merveilleux (6ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Qu’est-ce qu’une nouvelle ?',
        diagram: 'narrativeSchema',
        paragraphs: [
          'La nouvelle est un récit bref en prose, centré sur un événement unique et un petit nombre de personnages. À la différence du roman, elle resserre l’action sur un moment décisif et s’achève souvent par une fin inattendue appelée « chute ».'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Le fantastique : le doute entre réel et surnaturel',
        paragraphs: [
          'Dans un conte merveilleux, la magie est normale dès le début (« Il était une fois... »). Dans un récit fantastique (Maupassant, Birago Diop dans certains contes étranges), l’histoire commence dans un cadre réaliste et banal, puis un phénomène inexplicable surgit.',
          'Le personnage et le lecteur hésitent : est-ce une hallucination, un rêve, une coïncidence ou un phénomène surnaturel ?'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Les procédés de l’étrange et de l’angoisse',
        paragraphs: [
          'L’auteur utilise le point de vue interne (à la 1re personne « je », ce qui renforce le doute), des cadres propices (nuit, brouillard, maison isolée, vieux puits), le champ lexical de la peur et des phrases interrogatives ou exclamatives traduisant le trouble du narrateur.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Comment appelle-t-on la fin brutale et surprenante d’une nouvelle ?', options: ['L’exposition', 'La chute', 'La didascalie', 'La rime'], correctIndex: 1, explanation: 'La chute éclaire ou renverse toute la nouvelle dans ses dernières lignes.' },
      { id: 'q2', question: 'Ce qui caractérise le registre fantastique, c’est :', options: ['Un monde magique accepté dès le début', 'L’hésitation entre une explication rationnelle et une explication surnaturelle dans un cadre réel', 'Des dialogues de comédie', 'Une description scientifique'], correctIndex: 1, explanation: 'Le doute face à l’irruption de l’étrange dans le réel définit le fantastique.' },
      { id: 'q3', question: 'Quel point de vue narratif favorise le plus le doute du lecteur ?', options: ['Le point de vue interne (« je »)', 'Un article de dictionnaire', 'Le point de vue externe neutre', 'Une liste de courses'], correctIndex: 0, explanation: 'À travers la perception limitée et troublée du « je », le lecteur partage son incertitude.' },
      { id: 'q4', question: 'À la différence du roman, la nouvelle :', options: ['Compte plusieurs centaines de pages et des dizaines de personnages', 'Est courte et centrée sur une seule action principale', 'Est toujours écrite en vers', 'Ne comporte pas de narrateur'], correctIndex: 1, explanation: 'La nouvelle privilégie la concision et l’efficacité dramatique.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Merveilleux ou fantastique ?', statement: 'Classer : 1) « Une fée transforma la calebasse en carrosse. » 2) « Dans ma chambre fermée à clé, j’entendis pourtant des pas lourds s’approcher ; je crus devenir fou. »', solution: '1) Merveilleux (magie naturelle du conte).\n2) Fantastique (cadre réel + doute/peur face à l’inexplicable).' },
      { id: 'ex2', title: 'Exercice 2 : Relever les indices de peur', statement: 'Relever deux procédés créant l’angoisse dans : « L’ombre grandissait sur le mur ; mon cœur battait à tout rompre. Était-ce le vent ou quelqu’un ? »', solution: 'Champ lexical de la peur (« ombre », « cœur battait à tout rompre ») et question traduisant l’hésitation (« Était-ce le vent ou quelqu’un ? »).' },
      { id: 'ex3', title: 'Exercice 3 : Imaginer une chute', statement: 'Un marcheur croit voir un fantôme immobile au bord de la route déserte toute la nuit. Proposer une chute rationnelle en deux lignes.', solution: '« Au lever du jour, il s’approcha en tremblant et éclata de rire : ce n’était qu’un vieux drap blanc oublié sur un poteau par le vent. »' }
    ],
    memo: ['Nouvelle = récit bref + unité d’action + chute.', 'Fantastique = cadre réel + phénomène étrange + hésitation/doute.'],
    lexicon: [
      { term: 'Chute', def: 'Dénouement bref et inattendu qui termine une nouvelle.' },
      { term: 'Point de vue interne', def: 'Point de vue où le récit est raconté à travers les perceptions et pensées d’un personnage.' }
    ]
  },
  {
    id: '4eme-fr-02-roman-oeuvre-integrale',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Lecture',
    chapter: 'Chapitre 2 : Le roman',
    title: 'Le roman : lire une œuvre intégrale',
    description: 'Découvrir la construction d’un roman (chapitres, personnages principaux et secondaires, temps et lieux, points de vue narratifs) et tenir un carnet de lecture sur une œuvre intégrale.',
    duration: '12 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Roman', 'Œuvre intégrale', 'Narration', 'Personnages'],
    objectives: [
      'Comprendre les spécificités du roman (récit long, intrigue ramifiée, évolution des personnages).',
      'Identifier le statut du narrateur et les trois points de vue (omniscient, interne, externe).',
      'Tenir une fiche ou un carnet de lecture pour analyser une œuvre intégrale (ex. : roman africain ou d’aventure).'
    ],
    prerequisites: ['Distinguer auteur et narrateur (6ème/5ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Qu’est-ce qu’un roman ?',
        paragraphs: [
          'Le roman est un récit de fiction en prose, généralement long et découpé en chapitres. Il met en scène plusieurs personnages qui évoluent au fil d’une intrigue principale et d’intrigues secondaires dans des lieux et des époques variés.',
          'En 4ème, on lit une œuvre intégrale (roman africain comme « L’Enfant noir » de Camara Laye, « Sous l’orage » de Seydou Badian ou un roman d’aventure/réaliste).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Narrateur et points de vue (focalisations)',
        table: {
          headers: ['Point de vue', 'Ce que sait le narrateur', 'Indice'],
          rows: [
            ['Omniscient', 'Sait tout de tous les personnages (passé, pensées, futur)', 'Récit à la 3e personne, connaît les pensées de chacun'],
            ['Interne', 'Voit et sait uniquement ce que perçoit un personnage', 'Souvent « je » ou « il » avec verbes de perception/pensée'],
            ['Externe', 'Observe de l’extérieur comme une caméra, sans entrer dans les pensées', 'Description neutre des gestes et paroles']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Méthode pour lire une œuvre intégrale',
        paragraphs: [
          'Pour suivre un roman sans se perdre, on tient une fiche de lecture : titre, auteur, date, liste des personnages avec leurs relations, résumé chapitre par chapitre, thèmes majeurs (tradition/modernité, éducation, amitié, justice) et citations marquantes.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel point de vue permet au narrateur de connaître les pensées secrètes de tous les personnages ?', options: ['Externe', 'Interne', 'Omniscient', 'Théâtral'], correctIndex: 2, explanation: 'Omniscient signifie « qui sait tout ».' },
      { id: 'q2', question: 'Quelle différence y a-t-il entre l’auteur et le narrateur ?', options: ['Aucune, c’est toujours la même personne', 'L’auteur est la personne réelle qui écrit ; le narrateur est la voix qui raconte dans le livre', 'Le narrateur vend le livre', 'L’auteur est un personnage fictif'], correctIndex: 1, explanation: 'Même dans un récit à la 1re personne, l’auteur crée un narrateur.' },
      { id: 'q3', question: 'À quoi sert une fiche de lecture ?', options: ['À recopier tout le roman', 'À retenir la structure, les personnages, les thèmes et son avis personnel', 'À remplacer la lecture', 'À compter les virgules'], correctIndex: 1, explanation: 'La fiche synthétise l’œuvre pour préparer les contrôles et exposés.' },
      { id: 'q4', question: 'Un roman réaliste cherche avant tout à :', options: ['Créer un monde magique de dragons', 'Donner l’illusion du réel en peignant la société et les gens ordinaires', 'Écrire uniquement en vers', 'Supprimer toute description'], correctIndex: 1, explanation: 'Le roman réaliste s’ancre dans une société vraisemblable.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Identifier le point de vue', statement: 'Identifier le point de vue : « Moussa ne savait pas encore que son frère arrivait le soir même, mais Fatou, elle, préparait déjà le repas en souriant. »', solution: 'Point de vue omniscient (le narrateur connaît les pensées de Moussa et les actions secrètes de Fatou).' },
      { id: 'ex2', title: 'Exercice 2 : Structurer une fiche de lecture', statement: 'Citer 4 rubriques indispensables d’une fiche de lecture sur un roman.', solution: '1) Présentation (auteur, titre, genre) ; 2) Personnages principaux ; 3) Résumé de l’intrigue ; 4) Thèmes et appréciation personnelle.' },
      { id: 'ex3', title: 'Exercice 3 : Thèmes littéraires', statement: 'Dans « Sous l’orage » ou « L’Enfant noir », quel grand thème traverse souvent le roman africain ?', solution: 'Le dialogue ou le conflit entre tradition et modernité, l’éducation et le passage à l’âge adulte.' }
    ],
    memo: ['Roman = récit long en chapitres, personnages qui évoluent.', '3 points de vue : omniscient, interne, externe.', 'Tenir une fiche de lecture au fil des chapitres.'],
    lexicon: [
      { term: 'Narrateur omniscient', def: 'Narrateur qui connaît tout des personnages, de leurs pensées et de l’histoire.' }
    ]
  },
  {
    id: '4eme-fr-03-poesie',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 1 : Lecture',
    chapter: 'Chapitre 3 : La poésie',
    title: 'La poésie : lire, dire et écrire un poème',
    description: 'Versification (strophes, syllabes/alexandrin, octosyllabe, rimes croisées/embrassées/suivies), musique du poème (allitérations, assonances), poésie africaine et vers libres.',
    duration: '10 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Poésie', 'Versification', 'Rimes', 'Sonorités'],
    objectives: [
      'Compter les syllabes d’un vers (règle du -e muet) et identifier les principaux mètres (octosyllabe, alexandrin).',
      'Reconnaître les dispositions des rimes (suivies, croisées, embrassées) et les jeux sonores (allitération, assonance).',
      'Dire un poème de manière expressive et écrire un court poème (en vers réguliers ou libres).'
    ],
    prerequisites: ['Identifier une rime et une strophe (6ème/5ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Vers, strophes et décompte des syllabes',
        paragraphs: [
          'Un poème s’organise souvent en strophes (tercet = 3 vers, quatrain = 4 vers). Pour compter les syllabes d’un vers, on applique la règle du -e muet : le « e » en fin de mot se prononce devant une consonne, mais s’élide (ne se compte pas) devant une voyelle ou en fin de vers.',
          'Les mètres les plus célèbres sont l’octosyllabe (8 syllabes), le décasyllabe (10 syllabes) et l’alexandrin (12 syllabes).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Rimes et musicalité',
        table: {
          headers: ['Disposition des rimes', 'Schéma', 'Effet'],
          rows: [
            ['Rimes plates (suivies)', 'AABB', 'Rythme régulier, narratif'],
            ['Rimes croisées', 'ABAB', 'Alternance souple et chantante'],
            ['Rimes embrassées', 'ABBA', 'Effet d’enveloppement, fréquent dans les quatrains']
          ]
        },
        callouts: [
          {
            type: 'definition',
            title: 'Assonance et allitération',
            body: 'L’assonance répète un même son voyelle (« tout m’afflige et me nuit ») ; l’allitération répète un même son consonne (« Pour qui sont ces serpents qui sifflent... »).'
          }
        ]
      },
      {
        id: 'sec-3',
        title: '3. Poésie en vers libres et poésie sénégalaise',
        paragraphs: [
          'La poésie moderne (comme celle de Léopold Sédar Senghor, Birago Diop ou David Diop) utilise souvent le vers libre sans rimes fixes, mais garde un rythme fort grâce aux répétitions (anaphores), aux images et à l’accompagnement musical (tama, kora).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Combien de syllabes compte un alexandrin ?', options: ['8', '10', '12', '14'], correctIndex: 2, explanation: 'L’alexandrin est un vers de 12 syllabes.' },
      { id: 'q2', question: 'Quel schéma correspond à des rimes embrassées ?', options: ['AABB', 'ABAB', 'ABBA', 'AAAA'], correctIndex: 2, explanation: 'Les deux rimes extrêmes A « embrassent » les deux rimes intérieures B (ABBA).' },
      { id: 'q3', question: 'La répétition d’un même son consonne (ex. : [s] ou [f]) dans un vers s’appelle :', options: ['Une allitération', 'Une assonance', 'Un quatrain', 'Une strophe'], correctIndex: 0, explanation: 'Allitération = répétition de consonnes ; assonance = répétition de voyelles.' },
      { id: 'q4', question: 'En poésie, une strophe de 4 vers s’appelle :', options: ['Un tercet', 'Un quatrain', 'Un distique', 'Un sonnet'], correctIndex: 1, explanation: '4 vers = quatrain ; 3 vers = tercet.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Compter les syllabes', statement: 'Compter les syllabes de ce vers : « La brise du matin caresse le rivage. »', solution: 'La / bri / se / du / ma / tin / ca / res / se / le / ri / va / ge (e final muet) → Attention : ca-res-se (3) + le = 12 syllabes ? Vérifions : La(1)-bri(2)-se(3)-du(4)-ma(5)-tin(6)-ca(7)-res(8)-se(9)-le(10)-ri(11)-va(12)-ge(muet) → 12 syllabes : c’est un alexandrin !' },
      { id: 'ex2', title: 'Exercice 2 : Identifier les rimes', statement: 'Donner le schéma des rimes : soir / calme / palme / espoir.', solution: 'soir (A) / calme (B) / palme (B) / espoir (A) → Rimes embrassées (ABBA).' },
      { id: 'ex3', title: 'Exercice 3 : Créer une allitération', statement: 'Écrire une phrase poétique sur le vent ou la mer contenant une allitération en [s] ou [v].', solution: 'Exemple : « Le vent vif siffle sur les sables silencieux. »' }
    ],
    memo: ['Mètres : octosyllabe (8), décasyllabe (10), alexandrin (12).', 'Rimes : suivies (AABB), croisées (ABAB), embrassées (ABBA).', 'Sonorités : allitération (consonnes) / assonance (voyelles).'],
    lexicon: [
      { term: 'Allitération', def: 'Répétition d’un même son consonne dans un vers ou une phrase pour créer un effet musical.' },
      { term: 'Quatrain', def: 'Strophe composée de quatre vers.' }
    ]
  },
  {
    id: '4eme-fr-04-informer-fait-divers',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Expression écrite',
    chapter: 'Chapitre 4 : Informer',
    title: 'Informer : le fait divers, le journal et le compte rendu',
    description: 'Rédiger un fait divers et un article de presse (règle des 5 W / QQOQCP, titre, chapeau, objectivité) et rédiger le compte rendu d’une sortie ou d’une réunion.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Fait divers', 'Journal', 'Compte rendu', 'Information'],
    objectives: [
      'Structurer un article ou un fait divers (titre accrocheur, chapeau, corps, règle du QQOQCP).',
      'Employer les temps adaptés à l’information (passé composé, imparfait, voix passive).',
      'Rédiger un compte rendu fidèle, objectif et ordonné d’une réunion ou d’une visite.'
    ],
    prerequisites: ['Distinguer faits vérifiés et opinions.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. La structure d’un article et la règle du QQOQCP',
        diagram: 'commSchema',
        paragraphs: [
          'Un article de journal informe rapidement le lecteur grâce à une présentation en pyramide inversée (l’essentiel dès le début) : un titre court, un chapeau (résumé en 2-3 lignes), puis des paragraphes répondant aux questions clés : Qui ? Quoi ? Où ? Quand ? Comment ? Pourquoi ? (QQOQCP).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Le fait divers : insolite ou accidentel',
        paragraphs: [
          'Le fait divers raconte un événement réel, court et frappant (sauvetage héroïque, incendie maîtrisé, découverte insolite). On y utilise souvent le passé composé (actions), l’imparfait (circonstances) et le conditionnel journalistique si une information n’est pas encore confirmée (« Le feu serait parti d’un court-circuit »).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Le compte rendu objectif',
        paragraphs: [
          'Le compte rendu (de réunion, de sortie pédagogique) rapporte fidèlement ce qui a été dit, observé ou décidé, en précisant la date, le lieu, les participants, le déroulement et les décisions retenues, sans prendre parti.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Que signifie le sigle QQOQCP pour rédiger un article d’information ?', options: ['Qui, Quoi, Où, Quand, Comment, Pourquoi', 'Quel, Quelle, Où, Quand, Combien, Prix', 'Question, Quête, Ordre', 'Quatre Quartiers'], correctIndex: 0, explanation: 'Ces 6 questions garantissent qu’aucune information essentielle ne manque.' },
      { id: 'q2', question: 'Quel temps emploie un journaliste pour exprimer un fait non encore vérifié ?', options: ['Le passé simple', 'Le conditionnel (« serait », « aurait »)', 'L’impératif', 'Le futur antérieur'], correctIndex: 1, explanation: 'Le conditionnel marque la prudence journalistique.' },
      { id: 'q3', question: 'Quelle qualité est indispensable dans un compte rendu ?', options: ['L’objectivité et la fidélité aux faits', 'L’exagération comique', 'L’invention de personnages', 'L’usage du tutoiement'], correctIndex: 0, explanation: 'Un compte rendu rapporte exactement ce qui s’est passé ou décidé.' },
      { id: 'q4', question: 'Dans un journal, comment appelle-t-on le court résumé placé sous le titre ?', options: ['La chute', 'Le chapeau', 'La didascalie', 'Le glossaire'], correctIndex: 1, explanation: 'Le chapeau résume l’essentiel de l’article juste sous le titre.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Analyser un fait divers avec QQOQCP', statement: 'Lire : « Hier matin à 9 h, un pêcheur de Kayar a ramené dans ses filets une tortue géante blessée qu’il a immédiatement confiée aux gardes du littoral pour la soigner. » Relever Qui, Quoi, Où, Quand.', solution: 'Qui : un pêcheur de Kayar. Quoi : a sauvé une tortue géante blessée. Où : Kayar. Quand : hier matin à 9 h.' },
      { id: 'ex2', title: 'Exercice 2 : Trouver un titre et un chapeau', statement: 'Proposer un titre court (sans verbe conjugué ou avec verbe au présent) pour le fait divers précédent.', solution: 'Titre : « Sauvetage d’une tortue géante à Kayar ».' },
      { id: 'ex3', title: 'Exercice 3 : Plan d’un compte rendu', statement: 'Donner les 3 éléments d’en-tête d’un compte rendu de réunion du club d’anglais.', solution: 'Date et heure, lieu, noms/fonctions des participants (et ordre du jour).' }
    ],
    memo: ['Article = Titre + Chapeau + Corps (QQOQCP).', 'Conditionnel journalistique = prudence.', 'Compte rendu = fidèle, ordonné et objectif.'],
    lexicon: [
      { term: 'Chapeau', def: 'Court texte d’introduction placé entre le titre et le corps d’un article de presse.' }
    ]
  },
  {
    id: '4eme-fr-05-recit-enrichi',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Expression écrite',
    chapter: 'Chapitre 5 : Le récit enrichi',
    title: 'Le récit enrichi : raconter, décrire, faire parler',
    description: 'Articuler narration, pauses descriptives (sensations, sentiments) et dialogues vivants dans un récit complexe, avec maîtrise des temps et des transitions.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Récit enrichi', 'Description', 'Dialogue', 'Cohérence'],
    objectives: [
      'Intégrer harmonieusement une description et un dialogue au cœur d’un récit.',
      'Exprimer les sentiments et perceptions des personnages pour rendre le récit vivant.',
      'Assurer la cohérence des temps (passé simple / imparfait / plus-que-parfait) et des connecteurs.'
    ],
    prerequisites: ['Maîtriser la ponctuation du dialogue et l’organisation d’une description (5ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Combiner trois types d’écriture dans un même récit',
        paragraphs: [
          'En 4ème, un bon récit ne se contente pas d’enchaîner des actions : il alterne des passages narratifs (ce qui arrive), des passages descriptifs (ce que voient et ressentent les personnages) et des dialogues (ce qu’ils se disent).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Utiliser la description pour servir l’action',
        paragraphs: [
          'La description doit éclairer le récit : décrire un orage menaçant crée du suspense avant un incident ; décrire le visage tendu d’un personnage annonce sa colère ou sa peur.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Soigner les transitions et les temps',
        paragraphs: [
          'On ménage des transitions naturelles entre narration et description (verbes de perception : apercevoir, entendre, sentir) et on utilise le plus-que-parfait pour rappeler un événement antérieur au récit.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel temps exprime un événement antérieur dans un récit au passé simple / imparfait ?', options: ['Le futur', 'Le plus-que-parfait', 'Le présent', 'L’impératif'], correctIndex: 1, explanation: 'Le plus-que-parfait (« avait oublié ») indique une action passée avant une autre.' },
      { id: 'q2', question: 'Quel type de verbe facilite le passage du récit à la description d’un lieu ?', options: ['Un verbe de perception (aperçut, entendit, découvrit)', 'Un verbe impersonnel', 'Un verbe modal', 'Un adverbe'], correctIndex: 0, explanation: 'Les verbes de perception motivent la description à travers le regard d’un personnage.' },
      { id: 'q3', question: 'Quel rôle joue un dialogue bien placé dans un récit ?', options: ['Ralentir inutilement', 'Rendre la scène vivante et révéler le caractère des personnages', 'Supprimer l’intrigue', 'Remplacer le titre'], correctIndex: 1, explanation: 'Le dialogue dynamise l’action et montre les émotions.' },
      { id: 'q4', question: 'Dans « Le ciel devint noir ; soudain, un éclair déchira la nuit », l’effet créé est :', options: ['Comique', 'Dramatique / suspense', 'Scientifique', 'Administratif'], correctIndex: 1, explanation: 'La description de l’orage crée une tension dramatique.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Insérer une pause descriptive', statement: 'Enrichir la phrase « Awa entra dans la vieille bibliothèque » en ajoutant 2 phrases de description sensorielle (vue, odeur).', solution: 'Exemple : « Awa entra dans la vieille bibliothèque. De hautes étagères poussiéreuses montaient jusqu’au plafond, et une odeur de papier ancien flottait dans la pénombre. »' },
      { id: 'ex2', title: 'Exercice 2 : Antériorité au plus-que-parfait', statement: 'Compléter : « Quand il ouvrit son sac, il comprit qu’il (oublier) ses clés chez lui. »', solution: 'qu’il avait oublié ses clés chez lui.' },
      { id: 'ex3', title: 'Exercice 3 : Transition vers le dialogue', statement: 'Rédiger 4 lignes mêlant action, sentiment et une réplique.', solution: 'Vérifier la cohérence des temps et la ponctuation exacte du dialogue.' }
    ],
    memo: ['Récit enrichi = Narration + Description fonctionnelle + Dialogue vivant.', 'Verbes de perception = transition naturelle ; plus-que-parfait = antériorité.'],
    lexicon: [
      { term: 'Pause descriptive', def: 'Moment du récit où l’action s’arrête brièvement pour décrire un lieu, un objet ou un personnage.' }
    ]
  },
  {
    id: '4eme-fr-06-lettre-administrative',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Expression écrite',
    chapter: 'Chapitre 6 : La lettre administrative',
    title: 'La lettre de demande et la lettre administrative',
    description: 'Normes précises de la lettre officielle/administrative (en-tête, objet, référence, corps argumenté, formule de politesse, pièces jointes) et registre soutenu.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Lettre administrative', 'Demande officielle', 'Registre soutenu', 'Objet'],
    objectives: [
      'Maîtriser la disposition normalisée d’une lettre administrative ou officielle.',
      'Formuler clairement l’objet et justifier une demande (stage, bourse, autorisation, certificat).',
      'Employer les formules de politesse et le vocabulaire administratif appropriés.'
    ],
    prerequisites: ['Connaître la lettre de demande simple (5ème).'],
    diagram: 'commSchema',
    sections: [
      {
        id: 'sec-1',
        title: '1. Les mentions obligatoires de la lettre officielle',
        paragraphs: [
          'Une lettre adressée à une administration (Principal, Inspecteur d’Académie, Maire, Directeur d’entreprise) suit une présentation rigoureuse : 1) Coordonnées complètes de l’expéditeur (en haut à gauche) ; 2) Lieu et date (en haut à droite) ; 3) Fonction et adresse du destinataire (sous la date, à droite ou centré) ; 4) Mention « Objet : ... » résumant la demande ; 5) Formule d’appel ; 6) Corps structuré en 3 paragraphes ; 7) Formule de politesse et signature ; 8) Pièces jointes (PJ) si nécessaire.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Structurer le corps de la lettre',
        paragraphs: [
          'Paragraphe 1 : Exposer clairement sa situation et sa demande (« J’ai l’honneur de solliciter de votre haute bienveillance... »). Paragraphe 2 : Apporter les justifications et précisions utiles (dates, classe, motivation). Paragraphe 3 : Remercier et annoncer sa disponibilité.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Formules de politesse exactes',
        paragraphs: [
          'La formule finale doit reprendre exactement la formule d’appel : « Je vous prie d’agréer, Monsieur le Maire, l’expression de ma considération distinguée / de mon profond respect. »'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'À quoi sert la mention « Objet : » dans une lettre administrative ?', options: ['À saluer le lecteur', 'À résumer en quelques mots le motif de la lettre', 'À indiquer la signature', 'À remplacer la date'], correctIndex: 1, explanation: 'L’objet permet au destinataire de connaître immédiatement le sujet de la lettre.' },
      { id: 'q2', question: 'Si l’on commence par « Madame la Directrice, », que doit contenir la formule de politesse finale ?', options: ['« Cher ami, »', '« ... Madame la Directrice, l’expression de mes salutations respectueuses. »', '« À bientôt ! »', '« Monsieur, »'], correctIndex: 1, explanation: 'On reprend toujours l’appel exact dans la formule finale.' },
      { id: 'q3', question: 'Quel verbe convient en registre soutenu pour formuler une demande ?', options: ['Je veux', 'J’ai l’honneur de solliciter', 'Donnez-moi', 'Je réclame vite'], correctIndex: 1, explanation: '« J’ai l’honneur de solliciter » est une formule consacrée et respectueuse.' },
      { id: 'q4', question: 'Où indique-t-on les documents annexés (ex. : copie de bulletin) ?', options: ['Dans le titre', 'En bas sous la mention « Pièce(s) jointe(s) »', 'Au milieu du 1er paragraphe', 'On ne les mentionne pas'], correctIndex: 1, explanation: 'La mention « PJ : ... » figure au bas de la lettre.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Rédiger un objet précis', statement: 'Rédiger la ligne « Objet : » pour demander au Principal la création d’un club scientifique au collège.', solution: 'Objet : Demande d’autorisation de création d’un club scientifique.' },
      { id: 'ex2', title: 'Exercice 2 : Corriger une formule', statement: 'Corriger : « Salut Monsieur le Maire, je vous prie d’agréer mes amitiés. »', solution: '« Monsieur le Maire, ... Je vous prie d’agréer, Monsieur le Maire, l’expression de ma haute considération. »' },
      { id: 'ex3', title: 'Exercice 3 : Rédiger le 1er paragraphe', statement: 'Rédiger les 3 premières lignes d’une lettre de demande d’attestation de scolarité adressée au Principal.', solution: '« Monsieur le Principal,\nÉlève en classe de 4ème A dans votre établissement, j’ai l’honneur de solliciter la délivrance d’une attestation de scolarité pour l’année en cours. »' }
    ],
    memo: ['8 éléments : Expéditeur, Lieu/Date, Destinataire, Objet, Appel, Corps (3 §), Politesse + Signature, PJ.', 'Toujours reprendre la formule d’appel dans la formule de politesse.'],
    lexicon: [
      { term: 'Objet', def: 'Mention brève en tête de lettre officielle indiquant le motif précis du courrier.' }
    ]
  },
  {
    id: '4eme-fr-07-initiation-argumentation',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 2 : Expression écrite',
    chapter: 'Chapitre 7 : Initiation à l’argumentation',
    title: 'Initiation à l’argumentation : du paragraphe au plan',
    description: 'Distinguer thèse, argument et exemple ; construire un paragraphe argumentatif structuré avec connecteurs logiques et organiser un plan simple (thématique ou dialectique).',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Argumentation', 'Thèse', 'Connecteurs logiques', 'Paragraphe'],
    objectives: [
      'Distinguer clairement une thèse (opinion défendue), un argument (preuve/raison) et un exemple (illustration).',
      'Rédiger un paragraphe argumentatif complet et cohérent.',
      'Employer les connecteurs logiques (cause, conséquence, opposition, addition) et bâtir un plan.'
    ],
    prerequisites: ['Avoir pratiqué le débat argumenté en 5ème.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Thèse, argument et exemple',
        paragraphs: [
          'Argumenter, c’est défendre un point de vue (la thèse) pour convaincre le lecteur ou l’interlocuteur à l’aide de raisons logiques (les arguments) appuyées sur des faits concrets (les exemples).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Construire un paragraphe argumentatif',
        paragraphs: [
          'Un paragraphe argumentatif suit un enchaînement clair : 1) Connecteur d’introduction (D’abord / En outre) + Argument ; 2) Explication (En effet, car...) ; 3) Exemple précis (Par exemple, notamment...) ; 4) Mini-bilan (Donc / Ainsi).'
        ],
        table: {
          headers: ['Relation logique', 'Connecteurs utiles'],
          rows: [
            ['Addition / classement', 'D’abord, ensuite, de plus, en outre, enfin'],
            ['Cause', 'car, parce que, en effet, puisque, grâce à'],
            ['Conséquence', 'donc, ainsi, c’est pourquoi, par conséquent'],
            ['Opposition / concession', 'mais, cependant, pourtant, toutefois, bien que']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Du paragraphe au devoir structuré',
        paragraphs: [
          'Un texte argumentatif comporte une introduction (présenter le thème et annoncer la thèse ou le plan), un développement en 2 ou 3 paragraphes distincts, et une conclusion résumant l’essentiel.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel élément illustre concrètement un argument par un fait précis ?', options: ['La thèse', 'L’exemple', 'Le titre', 'La ponctuation'], correctIndex: 1, explanation: 'L’exemple rend l’argument concret et crédible.' },
      { id: 'q2', question: 'Quel connecteur exprime la conséquence ?', options: ['Car', 'Cependant', 'Par conséquent', 'Bien que'], correctIndex: 2, explanation: '« Par conséquent », « donc » et « ainsi » introduisent une conséquence.' },
      { id: 'q3', question: 'Quel connecteur exprime l’opposition ?', options: ['De plus', 'Toutefois', 'En effet', 'D’abord'], correctIndex: 1, explanation: '« Toutefois », « mais » et « cependant » marquent une opposition.' },
      { id: 'q4', question: 'Que contient obligatoirement la conclusion d’un devoir argumentatif ?', options: ['Une nouvelle histoire sans lien', 'Le bilan de la démonstration répondant au sujet', 'Seulement une question', 'La liste des connecteurs'], correctIndex: 1, explanation: 'La conclusion dresse le bilan des arguments et confirme la réponse au sujet.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Distinguer thèse, argument, exemple', statement: 'Classer : a) « Par exemple, lire chaque soir améliore le vocabulaire de 20 %. » b) « La lecture est indispensable au collège. » c) « Elle développe la maîtrise de la langue. »', solution: 'b) Thèse ; c) Argument ; a) Exemple.' },
      { id: 'ex2', title: 'Exercice 2 : Connecteurs logiques', statement: 'Relier avec un connecteur adapté : « Il a beaucoup révisé ; ... il a réussi son devoir. »', solution: 'donc / par conséquent / ainsi.' },
      { id: 'ex3', title: 'Exercice 3 : Rédiger un paragraphe argumentatif', statement: 'Rédiger un paragraphe de 5 lignes défendant l’importance du sport au collège (1 argument + 1 exemple + connecteurs).', solution: '« D’abord, la pratique du sport au collège est essentielle pour la santé des élèves. En effet, l’exercice physique régulier renforce le cœur et réduit le stress des examens. Par exemple, une séance de course ou de basketball par semaine aide à mieux se concentrer en classe. Ainsi, le sport favorise la réussite scolaire. »' }
    ],
    memo: ['Paragraphe = Connecteur + Argument + Explication + Exemple.', 'Devoir = Introduction + Développement (2-3 §) + Conclusion.'],
    lexicon: [
      { term: 'Thèse', def: 'Idée ou opinion principale défendue par celui qui argumente.' }
    ]
  }
];
