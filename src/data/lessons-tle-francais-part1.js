export const LESSONS_TLE_FRANCAIS_PART1 = [
  {
    id: 'tle-fr-01-surrealisme',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Le surréalisme : principes et poétique',
    subtitle: 'André Breton, écriture automatique, rêve et convergence avec la Négritude',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir le surréalisme et ses fondements historiques (Manifeste de 1924)',
      'Analyser les procédés surréalistes (écriture automatique, image insolite, cadavre exquis)',
      'Comprendre les liens entre surréalisme et poésie de la Négritude (Césaire, Senghor)'
    ],
    memo: [
      'Fondé par André Breton (Manifeste du surréalisme, 1924), le surréalisme cherche à libérer l’esprit du contrôle exclusif de la raison et de la logique bourgeoise par l’inconscient, le rêve et l’écriture automatique.',
      'Aimé Césaire (Cahier d’un retour au pays natal) s’approprie l’arme poétique surréaliste pour briser la syntaxe coloniale et exprimer la révolte.'
    ],
    sections: [
      {
        id: 'sec-tle-fr-01-1',
        title: '1. Origines et esthétique du surréalisme',
        paragraphs: [
          'Né au lendemain de la Première Guerre mondiale dans le sillage de Dada, le surréalisme refuse le réalisme plat et le rationalisme étroit qui n’ont pas empêché le carnage de 1914-1918. Influencé par la psychanalyse de Freud, Breton définit le surréalisme comme un « automatisme psychique pur » dicté par la pensée en l’absence de tout contrôle moral ou esthétique.',
          'L’image surréaliste rapproche deux réalités très éloignées (« La terre est bleue comme une orange », Paul Éluard) pour créer une étincelle poétique inédite.'
        ],
        table: {
          headers: ['Procédé / Thème', 'Principe', 'Auteurs clés'],
          rows: [
            ['Écriture automatique', 'Écrire vite sans rature ni censure rationnelle', 'André Breton, Philippe Soupault (Les Champs magnétiques)'],
            ['Image surréaliste', 'Rapprochement inattendu de réalités distantes', 'Paul Éluard, Robert Desnos, Benjamin Péret'],
            ['Hasard objectif & rêve', 'Rencontres insolites et exploration onirique', 'Louis Aragon (Le Paysan de Paris), Breton (Nadja)'],
            ['Surréalisme et Négritude', 'Subversion du langage comme arme de désaliénation', 'Aimé Césaire (Tropiques), Léon-Gontran Damas']
          ]
        }
      },
      {
        id: 'sec-tle-fr-01-2',
        title: '2. Surréalisme et Négritude',
        paragraphs: [
          'En 1941, André Breton découvre à la Martinique le Cahier d’un retour au pays natal d’Aimé Césaire et salue un grand poète. Pour Césaire, le surréalisme permet de retrouver les forces profondes de l’être et de dynamiter l’ordre linguistique et colonial.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Image poétique (Reverdy / Breton)',
          body: 'Plus les rapports de deux réalités rapprochées sont lointains et justes, plus l’image sera forte et émouvante.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-01-1',
        title: 'Exercice 1 : L’image surréaliste',
        statement: 'Analysez le célèbre vers de Paul Éluard : « La terre est bleue comme une orange ». Quel en est l’effet ?',
        solution: 'Contradiction logique apparente (une orange est orange, pas bleue) qui associe la rotondité de l’orange et la couleur de la planète bleue, ouvrant l’imaginaire au merveilleux.'
      },
      {
        id: 'ex-tle-fr-01-2',
        title: 'Exercice 2 : Rupture avec le réalisme',
        statement: 'Pourquoi les surréalistes s’opposent-ils au roman réaliste traditionnel ?',
        solution: 'Ils lui reprochent ses descriptions plates, son soumission aux conventions bourgeoises et son ignorance du rêve, du désir et de l’inconscient.'
      },
      {
        id: 'ex-tle-fr-01-3',
        title: 'Exercice 3 : Césaire et Breton',
        statement: 'En quoi Aimé Césaire dépasse-t-il le simple jeu littéraire dans son usage du surréalisme ?',
        solution: 'Césaire met l’audace verbale et les images fulgurantes au service d’une prise de conscience anticoloniale et d’une reconquête de la dignité noire.'
      }
    ],
    quiz: [
      {
        question: 'En quelle année André Breton publie-t-il le premier Manifeste du surréalisme ?',
        options: ['1857', '1924', '1945', '1960'],
        correctIndex: 1,
        explanation: '1924 marque l’acte de naissance officiel du mouvement surréaliste.'
      },
      {
        question: 'Quelle discipline scientifique influence fortement l’exploration surréaliste du rêve et de l’inconscient ?',
        options: ['La psychanalyse de Freud', 'La chimie minérale', 'La botanique', 'La comptabilité'],
        correctIndex: 0,
        explanation: 'Breton avait découvert les travaux de Freud durant ses études de médecine.'
      },
      {
        question: 'Quel grand poète de la Négritude a entretenu un dialogue fécond avec André Breton dès 1941 ?',
        options: ['Victor Hugo', 'Aimé Césaire', 'Émile Zola', 'Gustave Flaubert'],
        correctIndex: 1,
        explanation: 'Breton préface le Cahier d’un retour au pays natal de Césaire.'
      },
      {
        question: 'L’écriture automatique consiste à :',
        options: [
          'Recopier un dictionnaire',
          'Laisser couler la pensée sans contrôle critique ni préoccupation morale ou logique',
          'Compter les syllabes d’un alexandrin',
          'Rédiger un procès-verbal administratif'
        ],
        correctIndex: 1,
        explanation: 'Elle vise à capter la spontanéité de l’inconscient.'
      }
    ],
    lexicon: [
      { term: 'Écriture automatique', definition: 'Technique surréaliste d’écriture spontanée, rapide et sans censure rationnelle.' },
      { term: 'Cadavre exquis', definition: 'Jeu collectif surréaliste où chaque participant ajoute un mot ou un dessin sans voir le précédent.' }
    ]
  },
  {
    id: 'tle-fr-02-poesie-oeuvres',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Esthétique des genres : la poésie (française et africaine)',
    subtitle: 'Lyrisme, versification, poésie engagée et chant négro-africain',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Maîtriser les outils d’analyse poétique (vers, rimes, rythme, sonorités, images)',
      'Comparer la tradition poétique française (Baudelaire, Hugo, Éluard) et africaine (Senghor, David Diop, Birago Diop)',
      'Relier forme poétique et portée lyrique, sacrée ou politique'
    ],
    memo: [
      'La poésie travaille la matérialité sonore et rythmique du langage (mètre, allitérations, assonances, métaphores) pour exprimer l’intime (lyrisme) ou mobiliser les consciences (engagement).',
      'Dans la poésie africaine (Senghor, David Diop), le souffle oral, le tam-tam, la kora et les symboles ancestraux renouvellent profondément la langue française.'
    ],
    sections: [
      {
        id: 'sec-tle-fr-02-1',
        title: '1. Formes, rythmes et sonorités du poème',
        paragraphs: [
          'Qu’elle soit régulière (alexandrin de 12 syllabes, sonnet à forme fixe) ou libre (verset claudélien/senghorien sans rime obligée), la poésie repose sur le rythme (césure, enjambement, rejet) et les échos sonores (allitération de consonnes, assonance de voyelles).',
          'Chez Charles Baudelaire (Les Fleurs du mal), le spleen et l’idéal s’expriment par des correspondances sensorielles et un travail rigoureux du vers.'
        ],
        table: {
          headers: ['Poète / Recueil', 'Tonalité et thèmes', 'Procédés marquants'],
          rows: [
            ['Victor Hugo (Les Contemplations)', 'Lyrique, élégiaque, épique', 'Antithèses, hyperboles, alexandrins amples'],
            ['Charles Baudelaire (Les Fleurs du mal)', 'Spleen, beauté moderne, correspondances', 'Sonnets, synesthésies, oxymores'],
            ['L. S. Senghor (Chants d’ombre, Hosties noires)', 'Célébration de l’Afrique, mémoire des tirailleurs', 'Verset ample, anaphores, instruments africains (kora, balafong)'],
            ['David Diop (Coups de pilon)', 'Révolte anticoloniale, espoir', 'Vers libres percutants, apostrophes, rythme saccadé']
          ]
        }
      },
      {
        id: 'sec-tle-fr-02-2',
        title: '2. Poésie de l’oralité et de la résistance',
        paragraphs: [
          'Dans « Souffles » (Leurres et lueurs), Birago Diop rappelle la présence vivante des ancêtres dans les éléments naturels (« Les morts ne sont pas morts »). David Diop (« Afrique », « Les Vautours ») forge une poésie de combat directe et fraternelle.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Verset senghorien',
          body: 'Inspiré des chants gymniques sérères et de Saint-John Perse, le verset de Senghor privilégie le souffle respiratoire, la répétition incantatoire et l’accompagnement musical.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-02-1',
        title: 'Exercice 1 : Analyse rythmique',
        statement: 'Scandez ce vers et identifiez son mètre et sa césure : « Je viens selon l’usage antique et solennel » (Racine).',
        solution: 'Je / viens / se / lon / l’u / sage // an / ti / que et / so / len / nel = 12 syllabes (alexandrin classique à césure 6//6 ; élision du -e devant voyelle).'
      },
      {
        id: 'ex-tle-fr-02-2',
        title: 'Exercice 2 : Sonorités',
        statement: 'Identifiez la figure sonore dans « Pour qui sont ces serpents qui sifflent sur vos têtes ? » et son effet.',
        solution: 'Allitération en [s] imitant le sifflement menaçant des serpents (harmonie imitative).'
      },
      {
        id: 'ex-tle-fr-02-3',
        title: 'Exercice 3 : Poésie africaine',
        statement: 'Quel contraste thématique observez-vous entre la poésie de Senghor et celle de David Diop ?',
        solution: 'Senghor privilégie la réconciliation culturelle, la nostalgie du royaume d’enfance et le chant solennel, tandis que David Diop adopte un ton plus abrupt, accusateur et révolutionnaire contre la colonisation.'
      }
    ],
    quiz: [
      {
        question: 'Comment appelle-t-on un vers de 12 syllabes ?',
        options: ['Un octosyllabe', 'Un décasyllabe', 'Un alexandrin', 'Un verset'],
        correctIndex: 2,
        explanation: 'L’alexandrin compte 12 syllabes avec généralement une césure à l’hémistiche (6//6).'
      },
      {
        question: 'La répétition d’une même consonne dans un vers s’appelle :',
        options: ['Une assonance', 'Une allitération', 'Une anaphore', 'Une diérèse'],
        correctIndex: 1,
        explanation: 'Allitération = consonnes ; assonance = voyelles.'
      },
      {
        question: 'Quel poète sénégalais est l’auteur du célèbre poème « Souffles » (« Écoute plus souvent les choses que les êtres... ») ?',
        options: ['David Diop', 'Birago Diop', 'Cheikh Hamidou Kane', 'Ousmane Sembène'],
        correctIndex: 1,
        explanation: 'Birago Diop y exprime la spiritualité traditionnelle africaine.'
      },
      {
        question: 'Un poème composé de deux quatrains suivis de deux tercets est :',
        options: ['Une ode', 'Un sonnet', 'Une ballade', 'Un calligramme'],
        correctIndex: 1,
        explanation: '14 vers : 4 + 4 + 3 + 3.'
      }
    ],
    lexicon: [
      { term: 'Enjambement', definition: 'Débordement de la phrase syntaxique au-delà de la fin du vers, sur le vers suivant.' },
      { term: 'Lyrisme', definition: 'Expression poétique des sentiments personnels, émotions et états d’âme.' }
    ]
  },
  {
    id: 'tle-fr-03-roman-oeuvres',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Esthétique des genres : le roman (français et africain)',
    subtitle: 'Points de vue narratifs, roman réaliste/moderne et roman africain des désenchantements',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Analyser la structure narrative d’un roman (narrateur, focalisations, temps du récit)',
      'Connaître l’évolution du roman français (Balzac, Flaubert, Zola, Camus)',
      'Retracer l’évolution du roman africain : de la contestation anticoloniale aux désenchantements post-indépendances'
    ],
    memo: [
      'Le roman africain passe d’une phase anticoloniale et identitaire (Camara Laye, Mongo Beti, Ousmane Sembène, Cheikh Hamidou Kane) à une critique lucide des nouveaux régimes post-coloniaux (Ahmadou Kourouma, Aminata Sow Fall, Sony Labou Tansi).'
    ],
    sections: [
      {
        id: 'sec-tle-fr-03-1',
        title: '1. Outils d’analyse romanesque',
        paragraphs: [
          'Pour étudier un extrait de roman, on identifie le statut du narrateur (interne ou externe) et la focalisation : zéro (narrateur omniscient, ex. Balzac), interne (vision limitée à un personnage, ex. Flaubert dans Madame Bovary) ou externe (observateur neutre). On examine aussi le rythme du récit (scène, sommaire, pause descriptive, ellipse).'
        ],
        table: {
          headers: ['Période du roman africain', 'Œuvres phares', 'Thèmes dominants'],
          rows: [
            ['Années 1950-1960 (coloniale / identitaire)', 'L’Enfant noir (C. Laye), Ville cruelle (E. Boto), Les Bouts de bois de Dieu (O. Sembène), L’Aventure ambiguë (C. H. Kane)', 'Conflit tradition/modernité, exploitation coloniale, grève des cheminots (1947-48), déchirement culturel'],
            ['Fin années 1960-1980 (désenchantement)', 'Les Soleils des indépendances (A. Kourouma), La Grève des bàttu (A. Sow Fall), Une si longue lettre (M. Bâ)', 'Corruption, dérives autoritaires, condition féminine, fractures sociales urbaines']
          ]
        }
      },
      {
        id: 'sec-tle-fr-03-2',
        title: '2. Roman social et polyphonie',
        paragraphs: [
          'Chez Ousmane Sembène (Les Bouts de bois de Dieu, 1960), le héros devient collectif : ouvriers et femmes de Dakar et Thiès mènent la lutte syndicale. Chez Mariama Bâ (Une si longue lettre, 1979), le roman épistolaire porte la voix intime et critique de Ramatoulaye.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'L’Aventure ambiguë (1961)',
          body: 'À travers Samba Diallo, Cheikh Hamidou Kane pose le dilemme tragique de l’intellectuel africain tiraillé entre l’école coranique (« l’être ») et l’école occidentale (« la maîtrise de la matière »).'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-03-1',
        title: 'Exercice 1 : Focalisations',
        statement: 'Identifiez la focalisation : « Il savait ce que pensait chacun des convives, leurs secrets enfouis et même ce qui allait leur arriver l’hiver suivant. »',
        solution: 'Focalisation zéro (narrateur omniscient).'
      },
      {
        id: 'ex-tle-fr-03-2',
        title: 'Exercice 2 : Ousmane Sembène',
        statement: 'Quel événement historique réel inspire Les Bouts de bois de Dieu d’Ousmane Sembène ?',
        solution: 'La grande grève des cheminots du Dakar-Niger en 1947-1948.'
      },
      {
        id: 'ex-tle-fr-03-3',
        title: 'Exercice 3 : Kourouma et la langue',
        statement: 'Comment Ahmadou Kourouma renouvelle-t-il l’écriture romanesque dans Les Soleils des indépendances ?',
        solution: 'En « malinkisant » la syntaxe et les images du français pour lui donner le souffle et la saveur de la langue malinké.'
      }
    ],
    quiz: [
      {
        question: 'Quel roman de Cheikh Hamidou Kane met en scène le déchirement spirituel de Samba Diallo ?',
        options: ['Une si longue lettre', 'L’Aventure ambiguë', 'Le Mandat', 'Les Soleils des indépendances'],
        correctIndex: 1,
        explanation: 'Publié en 1961, L’Aventure ambiguë est un classique majeur de la littérature africaine.'
      },
      {
        question: 'Lorsque le narrateur en sait moins que les personnages et décrit uniquement leurs gestes extérieurs, la focalisation est :',
        options: ['Zéro', 'Interne', 'Externe', 'Omnisciente'],
        correctIndex: 2,
        explanation: 'Effet « caméra » neutre sans accès aux pensées.'
      },
      {
        question: 'L’auteure sénégalaise d’Une si longue lettre (1979) et d’Un chant écarlate est :',
        options: ['Aminata Sow Fall', 'Mariama Bâ', 'Ken Bugul', 'Fatou Diome'],
        correctIndex: 1,
        explanation: 'Mariama Bâ obtint le premier prix Noma en 1980 pour Une si longue lettre.'
      },
      {
        question: 'Dans Les Bouts de bois de Dieu, la victoire des grévistes repose notamment sur :',
        options: [
          'L’abandon total de la grève',
          'La mobilisation décisive des femmes (marche de Thiès à Dakar)',
          'L’aide d’un roi étranger',
          'La fuite des cheminots'
        ],
        correctIndex: 1,
        explanation: 'Penda et les femmes jouent un rôle héroïque dans le roman.'
      }
    ],
    lexicon: [
      { term: 'Focalisation', definition: 'Point de vue adopté par le narrateur pour filtrer les informations du récit (zéro, interne, externe).' },
      { term: 'Roman épistolaire', definition: 'Roman constitué d’un échange de lettres (ou d’une longue lettre) entre personnages.' }
    ]
  },
  {
    id: 'tle-fr-04-theatre-oeuvres',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Esthétique des genres : le théâtre (français et africain)',
    subtitle: 'Double énonciation, tragédie/comédie et théâtre africain contemporain',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Maîtriser les codes de l’écriture dramatique (didascalies, tirade, stichomythie, quiproquo)',
      'Distinguer théâtre classique (règle des trois unités, Molière, Racine) et théâtre contemporain/absurde',
      'Découvrir les grandes figures du théâtre africain (Aimé Césaire, Cheik Aliou Ndao, Guillaume Oyono Mbia)'
    ],
    memo: [
      'Le texte théâtral repose sur la double énonciation (le personnage parle à un autre personnage ET au public) et s’accomplit sur scène. Le théâtre africain francophone explore l’histoire anticoloniale (Césaire, Ndao) et la satire sociale (Oyono Mbia).'
    ],
    sections: [
      {
        id: 'sec-tle-fr-04-1',
        title: '1. Spécificité du texte de théâtre',
        paragraphs: [
          'Le texte théâtral comporte les répliques (dialogues, monologues, apartés) et les didascalies (indications scéniques de jeu, décor, ton). Au XVIIe siècle classique, la tragédie respecte les trois unités (temps : 24 h ; lieu : un seul décor ; action : une intrigue principale) et la bienséance, tandis que la comédie (Molière) corrige les travers humains par le rire (« castigat ridendo mores »).'
        ],
        table: {
          headers: ['Dramaturge', 'Œuvre représentative', 'Orientation'],
          rows: [
            ['Molière / Racine', 'Tartuffe, Dom Juan / Phèdre', 'Comédie de mœurs / Tragédie classique de la fatalité'],
            ['Eugène Ionesco / Beckett', 'La Cantatrice chauve / En attendant Godot', 'Théâtre de l’absurde (crise du langage et du sens)'],
            ['Aimé Césaire', 'La Tragédie du roi Christophe (1963)', 'Défis et dérives du pouvoir après l’indépendance'],
            ['Cheik Aliou Ndao', 'L’Exil d’Albouri (1967)', 'Théâtre historique célébrant le refus de la soumission coloniale'],
            ['Guillaume Oyono Mbia', 'Trois prétendants... un mari (1964)', 'Comédie satirique sur la dot et le conflit des générations']
          ]
        }
      },
      {
        id: 'sec-tle-fr-04-2',
        title: '2. Le théâtre africain comme tribunal et mémoire',
        paragraphs: [
          'Dans L’Exil d’Albouri, le dramaturge sénégalais Cheik Aliou Ndao met en scène le dernier roi du Djolof choisissant l’exil digne plutôt que l’humiliation coloniale, offrant au public postcolonial un miroir de courage civique.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Double énonciation',
          body: 'Au théâtre, toute réplique a deux destinataires simultanés : l’interlocuteur sur scène et le spectateur dans la salle (d’où l’ironie dramatique).'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-04-1',
        title: 'Exercice 1 : Stichomythie',
        statement: 'Qu’est-ce qu’une stichomythie dans une scène de théâtre et quel effet crée-t-elle ?',
        solution: 'Échange rapide de répliques brèves (souvent d’un vers chacune) entre deux personnages ; elle traduit l’affrontement verbal vif ou l’urgence tragique.'
      },
      {
        id: 'ex-tle-fr-04-2',
        title: 'Exercice 2 : Didascalies',
        statement: 'Citez deux fonctions des didascalies dans une pièce.',
        solution: 'Préciser les déplacements, gestes, intonations des acteurs et décrire le décor, l’éclairage ou les costumes pour la mise en scène.'
      },
      {
        id: 'ex-tle-fr-04-3',
        title: 'Exercice 3 : Théâtre historique',
        statement: 'Pourquoi les dramaturges africains des années 1960 (Césaire, Ndao, Dadié) ont-ils souvent puisé dans l’histoire ?',
        solution: 'Pour réhabiliter les héros africains face au discours colonial et interroger la responsabilité des dirigeants modernes.'
      }
    ],
    quiz: [
      {
        question: 'Quel dramaturge sénégalais a écrit la pièce historique « L’Exil d’Albouri » (1967) ?',
        options: ['Ousmane Sembène', 'Cheik Aliou Ndao', 'Birago Diop', 'Mariama Bâ'],
        correctIndex: 1,
        explanation: 'La pièce fut primée au Festival panafricain d’Alger en 1969.'
      },
      {
        question: 'Les indications scéniques (en italique) destinées au metteur en scène et aux comédiens s’appellent :',
        options: ['Des tirades', 'Des didascalies', 'Des apartés', 'Des quiproquos'],
        correctIndex: 1,
        explanation: 'Les didascalies ne sont pas prononcées sur scène.'
      },
      {
        question: 'La règle classique des trois unités impose l’unité de :',
        options: ['Temps, lieu et action', 'Vers, rime et strophe', 'Décor, costume et musique', 'Acte, scène et entracte'],
        correctIndex: 0,
        explanation: 'Une action principale en un seul lieu en 24 heures maximum.'
      },
      {
        question: '« La Tragédie du roi Christophe » d’Aimé Césaire aborde principalement :',
        options: [
          'La guerre de Troie',
          'Les difficultés et dérives de la construction d’un État indépendant en Haïti',
          'La vie d’un avare parisien',
          'Le théâtre médiéval'
        ],
        correctIndex: 1,
        explanation: 'Césaire interroge la démesure politique et l’émancipation postcoloniale.'
      }
    ],
    lexicon: [
      { term: 'Aparté', definition: 'Parole prononcée par un personnage à l’intention du public, censée ne pas être entendue des autres personnages sur scène.' },
      { term: 'Quiproquo', definition: 'Méprise comique ou dramatique consistant à prendre une personne ou une situation pour une autre.' }
    ]
  },
  {
    id: 'tle-fr-05-texte-argumentatif',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Le texte argumentatif : thèses, arguments et stratégies',
    subtitle: 'Convaincre, persuader, réfuter et analyser la logique d’un essai',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Identifier thèse défendue, thèse réfutée, arguments et exemples dans un texte d’idées',
      'Distinguer convaincre (raison) et persuader (émotion, rhétorique)',
      'Repérer les connecteurs logiques et les raisonnements (déductif, inductif, par l’absurde, concessif)'
    ],
    memo: [
      'Un texte argumentatif vise à faire adhérer le lecteur à une thèse en articulant arguments rationnels (convaincre) et appels aux valeurs ou sentiments (persuader). La concession (« certes... mais... ») renforce la crédibilité de l’auteur.'
    ],
    sections: [
      {
        id: 'sec-tle-fr-05-1',
        title: '1. Architecture d’une argumentation',
        paragraphs: [
          'Tout texte argumentatif répond à une question (problème) en soutenant une thèse (position de l’auteur), souvent contre une antithèse (thèse adverse réfutée). Les arguments sont les idées abstraites qui justifient la thèse, tandis que les exemples illustrent concrètement ou prouvent l’argument.'
        ],
        table: {
          headers: ['Stratégie / Raisonnement', 'Fonction', 'Connecteurs typiques'],
          rows: [
            ['Déductif (du général au particulier)', 'Tirer une conséquence logique d’un principe', 'Donc, par conséquent, ainsi'],
            ['Inductif (du particulier au général)', 'Généraliser à partir d’exemples précis', 'On observe que..., d’où la loi...'],
            ['Concessif', 'Admettre partiellement un argument adverse pour mieux le dépasser', 'Certes... mais, bien que... toutefois'],
            ['Par l’absurde', 'Prouver une thèse en montrant que son contraire mène à une absurdité', 'Supposons que... or cela est impossible']
          ]
        }
      },
      {
        id: 'sec-tle-fr-05-2',
        title: '2. Convaincre, persuader, délibérer',
        paragraphs: [
          'Convaincre s’adresse à l’intelligence logique par des preuves et déductions ; persuader touche la sensibilité, l’imagination et les valeurs (pathos, métaphores, apostrophes). L’ironie réfute en disant le contraire de ce que l’on pense pour ridiculiser l’adversaire (ex. Montesquieu, De l’esclavage des nègres).'
        ],
        callouts: [{
          type: 'attention',
          title: 'Ne pas confondre argument et exemple',
          body: 'Un exemple illustre un argument mais ne le remplace pas : un cas isolé ne suffit pas à prouver une règle générale.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-05-1',
        title: 'Exercice 1 : Concession',
        statement: 'Transformez en phrase concessive : « Le numérique facilite l’accès aux cours. Il ne remplace pas l’échange humain avec le professeur. »',
        solution: 'Certes, le numérique facilite l’accès aux cours ; toutefois, il ne saurait remplacer l’échange humain avec le professeur.'
      },
      {
        id: 'ex-tle-fr-05-2',
        title: 'Exercice 2 : Ironie argumentative',
        statement: 'Pourquoi Montesquieu écrit-il dans De l’esclavage des nègres : « Il est impossible que nous supposions que ces gens-là soient des hommes » ?',
        solution: 'Par antiphrase ironique : il feint d’adopter la logique absurde des esclavagistes pour en dénoncer l’inhumanité et la contradiction avec le christianisme.'
      },
      {
        id: 'ex-tle-fr-05-3',
        title: 'Exercice 3 : Connecteurs',
        statement: 'Classez : « en effet », « cependant », « c’est pourquoi », « d’ailleurs » (cause, opposition, conséquence, addition).',
        solution: 'Cause/explication : en effet ; opposition : cependant ; conséquence : c’est pourquoi ; addition : d’ailleurs.'
      }
    ],
    quiz: [
      {
        question: 'Quelle stratégie consiste à reconnaître la part de vérité d’un argument adverse avant de le réfuter ?',
        options: ['La tautologie', 'La concession', 'L’ellipse', 'La digression'],
        correctIndex: 1,
        explanation: 'La concession nuance le propos et désarme les objections.'
      },
      {
        question: 'Faire appel aux émotions, à la pitié ou à l’indignation du lecteur vise à :',
        options: ['Convaincre uniquement par calcul', 'Persuader', 'Résumer objectivement', 'Décrire sans jugement'],
        correctIndex: 1,
        explanation: 'Persuader mobilise la sensibilité et les valeurs.'
      },
      {
        question: 'Le connecteur « néanmoins » introduit une relation de :',
        options: ['Cause', 'Conséquence', 'Opposition / restriction', 'Addition'],
        correctIndex: 2,
        explanation: 'Synonyme de toutefois, cependant.'
      },
      {
        question: 'Dans une argumentation, la thèse réfutée est :',
        options: [
          'L’idée principale soutenue par l’auteur',
          'L’opinion adverse que l’auteur combat et démonte',
          'La conclusion finale',
          'Le titre du livre'
        ],
        correctIndex: 1,
        explanation: 'On distingue toujours thèse défendue et thèse réfutée (adverse).'
      }
    ],
    lexicon: [
      { term: 'Thèse', definition: 'Idée directrice ou prise de position que l’auteur cherche à démontrer ou défendre.' },
      { term: 'Concession', definition: 'Mouvement argumentatif accordant un point à l’adversaire avant de maintenir l’essentiel de sa thèse.' }
    ]
  },
  {
    id: 'tle-fr-06-langue-et-style',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Les ressources de la langue et du style',
    subtitle: 'Énonciation, modalisation, tonalités et figures de style avancées',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Analyser la situation d’énonciation et les marques de subjectivité (modalisateurs)',
      'Identifier les tonalités (lyrique, tragique, épique, satirique, polémique, pathétique)',
      'Interpréter les figures de style en les reliant toujours au sens du texte'
    ],
    memo: [
      'En commentaire ou questions de langue, relever une figure de style sans en expliquer l’effet ne rapporte presque aucun point : nommez le procédé, citez le texte et interprétez sa valeur expressive.'
    ],
    sections: [
      {
        id: 'sec-tle-fr-06-1',
        title: '1. Énonciation et modalisation',
        paragraphs: [
          'L’énonciation s’étudie via les indices de personne (je/nous/on/vous), les déictiques spatio-temporels (ici, demain) et les modalisateurs qui traduisent l’attitude du locuteur face à son propos : adverbes d’opinion (certes, hélas, sans doute), verbes modaux (devoir, sembler), lexique mélioratif ou péjoratif, conditionnel d’incertitude.'
        ],
        table: {
          headers: ['Tonalité (Registre)', 'Effet recherché', 'Indices fréquents'],
          rows: [
            ['Polémique', 'Combattre violemment une idée ou un adversaire', 'Questions rhétoriques, lexique accusateur, impératifs, antithèses'],
            ['Satirique', 'Critiquer des défauts en provoquant le rire ou la moquerie', 'Ironie, caricature, hyperbole, antiphrase'],
            ['Épique', 'Magnifier un exploit collectif ou héroïque', 'Hyperboles, pluriels grandioses, métaphores guerrières, rythme ample'],
            ['Pathétique', 'Émouvoir profondément face à la souffrance', 'Exclamations, champ lexical de la douleur, apostrophes']
          ]
        }
      },
      {
        id: 'sec-tle-fr-06-2',
        title: '2. Figures de style incontournables au Bac',
        paragraphs: [
          'Rappel des figures clés : analogie (comparaison, métaphore, allégorie, personnification), opposition (antithèse, oxymore, chiasme, antiphrase), amplification/atténuation (hyperbole, gradation, litote, euphémisme), substitution (métonymie, synecdoque, périphrase).'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Oxymore vs Antithèse',
          body: 'L’antithèse oppose deux idées dans la phrase ou le paragraphe ; l’oxymore soude directement deux mots contradictoires (« cette obscure clarté », « soleil noir »).'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-06-1',
        title: 'Exercice 1 : Identifier la figure',
        statement: 'Nommez la figure dans : « Il boit un verre » et « Va, je ne te hais point » (Corneille).',
        solution: '1) Métonymie (le contenant pour le contenu) ; 2) Litote (dire moins pour suggérer beaucoup plus : « je t’aime passionnément »).'
      },
      {
        id: 'ex-tle-fr-06-2',
        title: 'Exercice 2 : Modalisateurs',
        statement: 'Relevez les modalisateurs dans : « Il se peut malheureusement que ce projet échoue totalement. »',
        solution: '« Il se peut que » (doute/possibilité), « malheureusement » (jugement affectif négatif), « totalement » (intensité).'
      },
      {
        id: 'ex-tle-fr-06-3',
        title: 'Exercice 3 : Chiasme',
        statement: 'Expliquez la structure de « Il faut manger pour vivre et non pas vivre pour manger » (Molière).',
        solution: 'Chiasme (structure en croix AB / BA) opposant la sagesse raisonnable à la gourmandise ou l’avarice.'
      }
    ],
    quiz: [
      {
        question: 'Quel registre cherche à dénoncer violemment un adversaire ou une injustice comme sur un champ de bataille ?',
        options: ['Le registre élégiaque', 'Le registre polémique', 'Le registre fantastique', 'Le registre bucolique'],
        correctIndex: 1,
        explanation: 'Du grec polemos (guerre).'
      },
      {
        question: 'L’expression « un silence assourdissant » est :',
        options: ['Une périphrase', 'Un oxymore', 'Une métonymie', 'Une anaphore'],
        correctIndex: 1,
        explanation: 'Alliance directe de deux termes contraires.'
      },
      {
        question: 'Dire « il nous a quittés » à la place de « il est mort » est :',
        options: ['Une hyperbole', 'Un euphémisme', 'Une antiphrase', 'Un chiasme'],
        correctIndex: 1,
        explanation: 'L’euphémisme adoucit une réalité brutale ou triste.'
      },
      {
        question: 'Les mots « assurément », « hélas ! », « paraît-il » sont des indices de :',
        options: ['Modalisation', 'Versification', 'Ponctuation faible', 'Récit objectif sans narrateur'],
        correctIndex: 0,
        explanation: 'Ils marquent le jugement ou le degré de certitude de l’énonciateur.'
      }
    ],
    lexicon: [
      { term: 'Modalisation', definition: 'Ensemble des marques linguistiques révélant la subjectivité, les sentiments ou le degré d’adhésion du locuteur.' },
      { term: 'Chiasme', definition: 'Figure de construction croisée suivant le schéma AB / BA.' }
    ]
  },
  {
    id: 'tle-fr-07-oeuvre-integrale',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Lire une œuvre intégrale : fiche et compte rendu de lecture',
    subtitle: 'Mémoriser, synthétiser et préparer l’épreuve orale ou écrite sur œuvre',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Construire une fiche de lecture rigoureuse et exploitable pour le Bac',
      'Rédiger un compte rendu de lecture objectif puis critique',
      'Repérer les axes thématiques et citations clés d’une œuvre au programme'
    ],
    memo: [
      'Une fiche de lecture efficace contient : 1) Carte d’identité de l’œuvre ; 2) Résumé structuré (sans tout raconter) ; 3) Système des personnages ; 4) Thèmes et enjeux majeurs ; 5) Quelques citations exactes et jugement personnel.'
    ],
    sections: [
      {
        id: 'sec-tle-fr-07-1',
        title: '1. Structure de la fiche de lecture',
        paragraphs: [
          'Lire une œuvre intégrale en Terminale sert à nourrir les dissertations et les entretiens oraux. La fiche de lecture synthétise l’architecture du livre pour pouvoir mobiliser avec précision un passage, un personnage ou une citation le jour du Bac.'
        ],
        table: {
          headers: ['Rubrique', 'Contenu précis'],
          rows: [
            ['1. Présentation', 'Auteur, titre complet, date de publication, genre, courant littéraire, contexte historique'],
            ['2. Structure & résumé', 'Découpage en parties/actes, situation initiale, péripéties majeures, dénouement'],
            ['3. Personnages', 'Protagoniste, adjuvants, opposants, évolution psychologique ou morale'],
            ['4. Thèmes & style', 'Grandes questions posées, registres dominants, 3 à 5 citations clés']
          ]
        }
      },
      {
        id: 'sec-tle-fr-07-2',
        title: '2. Du compte rendu objectif au jugement critique',
        paragraphs: [
          'Le compte rendu de lecture ne se contente pas d’une liste de notes : c’est un texte rédigé au présent de narration qui présente fidèlement l’œuvre avant d’en évaluer l’intérêt littéraire, stylistique et humain.'
        ],
        callouts: [{
          type: 'tip',
          title: 'Toujours au présent !',
          body: 'Dans une fiche de lecture ou une dissertation littéraire, résumez l’action d’une œuvre au présent de narration (« Samba Diallo quitte le pays des Diallobé... »).'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-07-1',
        title: 'Exercice 1 : Carte d’identité',
        statement: 'Rédigez en 3 lignes la carte d’identité de Une si longue lettre de Mariama Bâ.',
        solution: 'Une si longue lettre est un roman épistolaire de l’écrivaine sénégalaise Mariama Bâ, publié en 1979 aux Nouvelles Éditions Africaines. Il retrace, à travers la lettre de Ramatoulaye à son amie Aïssatou, les bouleversements de la condition féminine au Sénégal postcolonial.'
      },
      {
        id: 'ex-tle-fr-07-2',
        title: 'Exercice 2 : Citations utiles',
        statement: 'Pourquoi faut-il noter le numéro de page ou le chapitre de chaque citation relevée dans une fiche ?',
        solution: 'Pour retrouver rapidement le contexte exact de la citation lors des révisions et éviter les contresens.'
      },
      {
        id: 'ex-tle-fr-07-3',
        title: 'Exercice 3 : Schéma actantiel',
        statement: 'Dans L’Exil d’Albouri, qui est le sujet, quel est son objet de quête et qui est le principal opposant ?',
        solution: 'Sujet : le roi Albouri ; Objet : préserver la dignité et la souveraineté de son peuple ; Opposant : l’armée coloniale (et les partisans de la capitulation).'
      }
    ],
    quiz: [
      {
        question: 'Quel temps verbal emploie-t-on par convention pour résumer l’intrigue d’un roman dans une fiche de lecture ?',
        options: ['Le futur simple', 'Le présent de narration', 'Le plus-que-parfait', 'L’impératif'],
        correctIndex: 1,
        explanation: 'Le présent actualise l’œuvre littéraire.'
      },
      {
        question: 'Quel élément est indispensable à la fin d’un compte rendu de lecture réussi ?',
        options: [
          'Une appréciation critique justifiée sur les thèmes et l’écriture',
          'La liste des prix de librairie',
          'Uniquement la table des matières copiée',
          'Une biographie de 5 pages sans parler du livre'
        ],
        correctIndex: 0,
        explanation: 'Le compte rendu unit synthèse fidèle et regard critique.'
      },
      {
        question: 'Dans le schéma actantiel de Greimas, le personnage qui aide le héros dans sa quête est :',
        options: ['L’opposant', 'L’adjuvant', 'Le destinateur', 'L’antithèse'],
        correctIndex: 1,
        explanation: 'Adjuvant = allié ; opposant = obstacle.'
      },
      {
        question: 'Pour être utile en dissertation, une fiche de lecture doit contenir :',
        options: [
          'Des citations exactes et brèves classées par thèmes',
          'Uniquement des résumés de 10 pages',
          'Aucune date',
          'Seulement le nom de l’éditeur'
        ],
        correctIndex: 0,
        explanation: 'Des citations précises appuient efficacement les arguments.'
      }
    ],
    lexicon: [
      { term: 'Paratexte', definition: 'Ensemble des éléments entourant le texte (titre, préface, quatrième de couverture, date).' },
      { term: 'Adjuvant', definition: 'Personnage ou force qui assiste le protagoniste dans l’accomplissement de sa quête.' }
    ]
  },
  {
    id: 'tle-fr-08-texte-suivi-questions',
    classId: 'terminale',
    subjectId: 'francais',
    series: 'L, S',
    title: 'Le texte suivi de questions',
    subtitle: 'Compréhension fine, vocabulaire en contexte, grammaire et synthèse',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Répondre avec précision et en phrases rédigées aux questions de compréhension',
      'Expliquer le sens d’un mot ou d’une expression selon son contexte précis',
      'Rédiger une réponse argumentée claire à la question de réflexion finale'
    ],
    memo: [
      'Dans l’épreuve du texte suivi de questions, chaque réponse doit être entièrement rédigée, justifiée par de courtes citations entre guillemets et fidèle au sens contextuel.'
    ],
    sections: [
      {
        id: 'sec-tle-fr-08-1',
        title: '1. Méthode des questions de compréhension et de langue',
        paragraphs: [
          'Lisez le texte au moins deux fois avant de répondre. Repérez d’abord le thème, la thèse ou l’action principale. Pour toute question d’analyse (« Relevez... et expliquez... »), citez précisément l’indice textuel entre guillemets, puis interprétez-le avec vos propres mots.'
        ],
        table: {
          headers: ['Type de question', 'Attendu du correcteur'],
          rows: [
            ['Compréhension globale', 'Reformuler l’idée sans recopier servilement le texte'],
            ['Vocabulaire en contexte', 'Donner le sens précis dans LA phrase du texte (et non tous les sens du dictionnaire)'],
            ['Grammaire / style', 'Identifier la nature/fonction ou la figure, puis expliquer sa valeur dans le passage'],
            ['Question de réflexion', 'Petit paragraphe structuré (thèse + 2 arguments + exemple)']
          ]
        }
      },
      {
        id: 'sec-tle-fr-08-2',
        title: '2. Soigner la présentation et le temps',
        paragraphs: [
          'Numérotez clairement vos réponses conformément au sujet, sautez une ligne entre chaque question et gardez 5 minutes à la fin pour relire orthographe, accords et ponctuation.'
        ],
        callouts: [{
          type: 'attention',
          title: 'Piège du vocabulaire',
          body: 'Pour vérifier votre définition d’un mot en contexte, remplacez-le mentalement dans la phrase du texte par votre synonyme : la phrase doit garder son sens et sa classe grammaticale.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-fr-08-1',
        title: 'Exercice 1 : Sens en contexte',
        statement: 'Dans « Le soleil dévorait la plaine assoiffée », expliquez le sens contextuel de « dévorait ».',
        solution: '« Dévorait » signifie ici qu’une chaleur écrasante et intense desséchait entièrement la plaine (métaphore personnifiante).'
      },
      {
        id: 'ex-tle-fr-08-2',
        title: 'Exercice 2 : Justification textuelle',
        statement: 'Comment formuler proprement une réponse justifiée par le texte ?',
        solution: 'Réponse directe + « comme le montre l’expression "..." (l. X) », suivie d’une brève explication.'
      },
      {
        id: 'ex-tle-fr-08-3',
        title: 'Exercice 3 : Question de synthèse',
        statement: 'Rédigez en 4 lignes votre avis argumenté sur : « La lecture papier a-t-elle encore un avenir face aux écrans ? »',
        solution: 'Malgré la praticité immédiate des écrans, le livre papier conserve un avenir solide : il favorise une attention profonde sans distractions numériques, repose les yeux et reste un objet culturel durable.'
      }
    ],
    quiz: [
      {
        question: 'Pour expliquer un mot du texte, il faut donner :',
        options: [
          'Toutes les définitions du dictionnaire pêle-mêle',
          'Uniquement le sens précis que le mot prend dans ce contexte et de même nature grammaticale',
          'Son étymologie latine seule',
          'Un mot de sens contraire'
        ],
        correctIndex: 1,
        explanation: 'Un verbe s’explique par un verbe, un nom par un nom, selon le contexte.'
      },
      {
        question: 'Une citation intégrée dans une réponse doit toujours être :',
        options: ['Sans guillemets', 'Placée entre guillemets et commentée', 'En majuscules', 'Écrite en anglais'],
        correctIndex: 1,
        explanation: 'Les guillemets distinguent vos mots de ceux de l’auteur.'
      },
      {
        question: 'Dans l’épreuve du texte suivi de questions, les réponses doivent être :',
        options: [
          'Des mots isolés sans verbe',
          'Entièrement rédigées en phrases complètes et correctes',
          'Écrites au crayon',
          'En style télégraphique'
        ],
        correctIndex: 1,
        explanation: 'La qualité de l’expression écrite est évaluée dans chaque réponse.'
      },
      {
        question: 'La question finale de réflexion invite généralement le candidat à :',
        options: [
          'Recopier le premier paragraphe',
          'Prendre position de façon nuancée et argumentée en un paragraphe structuré',
          'Dessiner un schéma',
          'Lister des dates'
        ],
        correctIndex: 1,
        explanation: 'Elle évalue l’esprit critique et la maîtrise argumentative.'
      }
    ],
    lexicon: [
      { term: 'Sens dénoté', definition: 'Sens premier, objectif et littéral d’un mot tel qu’il figure dans le dictionnaire.' },
      { term: 'Sens connoté', definition: 'Ensemble des valeurs affectives, culturelles ou contextuelles ajoutées au sens premier.' }
    ]
  }
];
