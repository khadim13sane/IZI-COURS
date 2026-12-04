export const LESSONS_2NDE_FRANCAIS_PART1 = [
  {
    id: '2nde-fr-01-reperes-courants-genres',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Quelques repères, la notion de courant et la notion de genre littéraire',
    subtitle: 'Dimensions de la littérature (esthétique, identitaire, historique), mouvements littéraires et grands genres.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Comprendre les trois dimensions d’une œuvre littéraire (esthétique, identitaire, historique)',
      'Distinguer courant/mouvement littéraire et école littéraire',
      'Classer les œuvres selon les grands genres (narratif, poétique, dramatique, argumentatif)'
    ],
    memo: [
      'Trois dimensions : esthétique (beauté du style), identitaire (valeurs/culture), historique (contexte d’une époque).',
      'Courant littéraire : sensibilité partagée sur une période (Humanisme, Classicisme, Négritude) ; École : groupe avec chef de file et manifeste.',
      'Grands genres : récit (roman, nouvelle, épopée), poésie, théâtre, littérature d’idées (essai).'
    ],
    sections: [
      {
        title: '1. Les dimensions de la littérature',
        body: [
          'Une œuvre littéraire ne se réduit jamais à un simple résumé : elle porte une dimension esthétique (recherche de la beauté, travail sur la langue et les images), une dimension identitaire (expression d’une culture, d’une mémoire, comme la littérature africaine orale et écrite) et une dimension historique (témoignage sur les débats et crises de son époque).'
        ],
        table: {
          headers: ['Genre littéraire', 'Formes principales', 'Caractéristiques clés'],
          rows: [
            ['Narratif', 'Épopée, conte, nouvelle, roman', 'Narrateur, personnages, intrigue, temps du récit'],
            ['Poétique', 'Sonnet, ode, vers libre, poème en prose', 'Travail du rythme, des sonorités et des images'],
            ['Dramatique', 'Tragédie, comédie, drame', 'Dialogues, didascalies, destiné à la représentation'],
            ['Argumentatif', 'Essai, discours, pamphlet, lettre ouverte', 'Thèse défendue par des arguments et exemples']
          ]
        }
      },
      {
        title: '2. Courant, mouvement et école littéraire',
        body: [
          'Un courant ou mouvement littéraire réunit des écrivains d’une même époque partageant une vision du monde et des principes esthétiques (ex. l’Humanisme au XVIe s., les Lumières au XVIIIe s., la Négritude au XXe s.). Une école littéraire désigne un groupe plus restreint, souvent doté d’un manifeste et d’un chef de file (ex. La Pléiade autour de Ronsard et Du Bellay).'
        ]
      },
      {
        title: '3. La classification des genres et son évolution',
        body: [
          'Héritée d’Aristote, la division entre épique, lyrique et dramatique s’est enrichie au fil des siècles avec l’essor du roman moderne, de l’essai et de formes hybrides (poème en prose, roman épistolaire).'
        ],
        callout: {
          type: 'info',
          title: 'Repère chronologique',
          text: 'En Seconde, vous explorez la littérature du XVIe siècle (Renaissance) au XXe siècle (Négritude) tout en consolidant l’analyse des types de textes.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-01-1',
        title: 'Exercice 1 : Identifier les genres',
        prompt: 'Classez par genre : L’Avare (Molière), Cahier d’un retour au pays natal (Césaire), Une si longue lettre (Mariama Bâ), De l’esprit des lois (Montesquieu).',
        solution: 'L’Avare : théâtre (comédie) ; Cahier... : poésie ; Une si longue lettre : roman (narratif épistolaire) ; De l’esprit des lois : essai (argumentatif).'
      },
      {
        id: 'ex-2nde-fr-01-2',
        title: 'Exercice 2 : Courant vs École',
        prompt: 'Quelle nuance distingue un courant littéraire d’une école littéraire ?',
        solution: 'Le courant est une tendance large qui traverse une époque, tandis que l’école est un groupe structuré autour d’un programme ou d’un manifeste commun.'
      },
      {
        id: 'ex-2nde-fr-01-3',
        title: 'Exercice 3 : Dimensions d’un texte',
        prompt: 'Montrez en deux phrases comment un roman africain peut réunir les trois dimensions de la littérature.',
        solution: 'Il travaille le style et les images (esthétique), exprime des traditions et une langue culturelle propres (identitaire) et reflète les transformations sociales d’une époque (historique).'
      }
    ],
    quiz: [
      {
        question: 'À quel grand genre appartient une œuvre écrite en dialogues avec des didascalies pour la scène ?',
        options: ['Le genre narratif', 'Le genre dramatique', 'Le genre épique', 'L’essai'],
        correctIndex: 1,
        explanation: 'Le théâtre (genre dramatique) repose sur le dialogue et la représentation.'
      },
      {
        question: 'Quelle dimension de la littérature renvoie au travail sur le rythme, le style et la beauté du texte ?',
        options: ['La dimension historique', 'La dimension esthétique', 'La dimension juridique', 'La dimension statistique'],
        correctIndex: 1,
        explanation: 'L’esthétique concerne l’art du langage et la recherche du beau.'
      },
      {
        question: 'La Pléiade autour de Ronsard et Du Bellay est un exemple de :',
        options: ['Genre théâtral', 'Groupe/école poétique doté d’un manifeste', 'Roman épistolaire', 'Conte merveilleux'],
        correctIndex: 1,
        explanation: 'La Pléiade publie La Défense et illustration de la langue française (1549).'
      },
      {
        question: 'Quel genre vise principalement à défendre une thèse à l’aide d’arguments ?',
        options: ['La poésie lyrique', 'La littérature d’idées (argumentatif / essai)', 'La farce', 'L’épopée'],
        correctIndex: 1,
        explanation: 'L’essai et les textes d’idées relèvent de l’argumentation.'
      }
    ],
    lexicon: [
      { term: 'Genre littéraire', definition: 'Catégorie d’œuvres partageant des codes formels (roman, poésie, théâtre, essai).' },
      { term: 'Courant littéraire', definition: 'Ensemble d’auteurs d’une époque animés par des idéaux et une esthétique communs.' },
      { term: 'Didascalie', definition: 'Indication scénique donnée par le dramaturge (lieu, gestes, ton).' },
      { term: 'Esthétique', definition: 'Ensemble des choix stylistiques visant à produire une émotion artistique.' }
    ]
  },
  {
    id: '2nde-fr-02-recit-epopee-nouvelle-roman',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le récit : épopée, nouvelle et roman',
    subtitle: 'Schéma narratif, épopée héroïque, nouvelle brève à chute et roman moderne.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Maîtriser les cinq étapes du schéma narratif et le schéma actantiel',
      'Distinguer l’épopée (orale ou écrite), la nouvelle (brièveté, chute) et le roman (ampleur, psychologie)',
      'Identifier le statut du narrateur et les points de vue (focalisations)'
    ],
    memo: [
      'Schéma narratif : Situation initiale -> Élément perturbateur -> Péripéties -> Élément de résolution -> Situation finale.',
      'Épopée : exploits d’un héros collectif (ex. Soundiata Keïta). Nouvelle : récit court, peu de personnages, chute surprenante.',
      'Focalisations : zéro (omniscient), interne (à travers un personnage), externe (caméra neutre).'
    ],
    sections: [
      {
        title: '1. Structure du récit et points de vue',
        body: [
          'Tout récit s’articule autour d’un schéma narratif en cinq étapes et met en scène des personnages liés par des rôles (sujet, objet, destinateur, destinataire, adjuvant, opposant : schéma actantiel).',
          'Il importe de ne pas confondre l’auteur (personne réelle) et le narrateur (instance qui raconte), ainsi que le point de vue adopté : focalisation zéro (narrateur omniscient qui sait tout), interne (perception limitée à un personnage) ou externe (observation objective).'
        ],
        table: {
          headers: ['Forme narrative', 'Longueur & Intrigue', 'Traits caractéristiques'],
          rows: [
            ['Épopée', 'Longue, souvent orale ou en vers', 'Héros légendaire incarnant un peuple, merveilleux, ton épique'],
            ['Nouvelle', 'Courte, intrigue unique et resserrée', 'Peu de personnages, rythme tendu, fin inattendue (chute)'],
            ['Roman', 'Longue, intrigues multiples', 'Évolution psychologique des personnages, peinture sociale']
          ]
        }
      },
      {
        title: '2. L’épopée, la nouvelle et le roman',
        body: [
          'L’épopée célèbre les hauts faits d’un héros fondateur (comme Soundiata ou l’épopée mandingue transmise par les griots, ou L’Iliade d’Homère). La nouvelle (ex. Maupassant, Sembène Ousmane dans Voltaïque) concentre l’action sur un moment décisif et se termine souvent par une chute.',
          'Le roman (ex. Une si longue lettre de Mariama Bâ, L’Aventure ambiguë de Cheikh Hamidou Kane) déploie un univers vaste et complexe.'
        ]
      },
      {
        title: '3. Temps du récit et rythme',
        body: [
          'L’auteur module le rythme par la scène (dialogue, temps réel), le sommaire (résumé rapide), l’ellipse (saut temporel) ou la pause (description).'
        ],
        callout: {
          type: 'tip',
          title: 'Distinguer narrateur et auteur',
          text: 'Même quand le récit est à la 1re personne (« je »), ne dites pas « l’auteur raconte » sauf s’il s’agit d’une autobiographie : dites « le narrateur ».'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-02-1',
        title: 'Exercice 1 : Identifier la focalisation',
        prompt: 'Identifiez la focalisation : « Awa ouvrit la lettre en tremblant ; elle ignorait que son frère l’observait depuis le manguier, prêt à rire de sa surprise. »',
        solution: 'Focalisation zéro (narrateur omniscient), car il connaît à la fois les émotions intimes d’Awa et les pensées cachées de son frère.'
      },
      {
        id: 'ex-2nde-fr-02-2',
        title: 'Exercice 2 : Nouvelle vs Roman',
        prompt: 'Citez deux critères permettant de reconnaître une nouvelle par rapport à un roman.',
        solution: '1) Brièveté et unité d’action (un seul événement central, peu de personnages). 2) Fin brusque ou surprenante appelée chute.'
      },
      {
        id: 'ex-2nde-fr-02-3',
        title: 'Exercice 3 : Schéma actantiel',
        prompt: 'Dans l’épopée de Soundiata, qui est le Sujet, l’Objet et le principal Opposant ?',
        solution: 'Sujet : Soundiata Keïta ; Objet : libérer et unifier le Mandé ; Opposant : Soumaoro Kanté.'
      }
    ],
    quiz: [
      {
        question: 'Quel élément marque la fin souvent surprenante d’une nouvelle ?',
        options: ['La didascalie', 'La chute', 'L’alexandrin', 'La préface'],
        correctIndex: 1,
        explanation: 'La chute conclut brutalement la nouvelle en éclairant le récit d’un jour nouveau.'
      },
      {
        question: 'Quelle focalisation limite le récit aux pensées et perceptions d’un seul personnage ?',
        options: ['Focalisation zéro', 'Focalisation interne', 'Focalisation externe', 'Focalisation épique'],
        correctIndex: 1,
        explanation: 'En focalisation interne, le lecteur voit et ressent à travers un personnage.'
      },
      {
        question: 'Quel genre narratif célèbre les exploits d’un héros légendaire fondateur d’un peuple ?',
        options: ['La nouvelle réaliste', 'L’épopée', 'La comédie', 'L’essai'],
        correctIndex: 1,
        explanation: 'L’épopée magnifie des héros et valeurs collectives.'
      },
      {
        question: 'Comment appelle-t-on un saut dans le temps qui passe sous silence une période ?',
        options: ['Une pause', 'Une ellipse', 'Une scène', 'Une périphrase'],
        correctIndex: 1,
        explanation: 'L’ellipse narrative accélère le récit en omettant une durée.'
      }
    ],
    lexicon: [
      { term: 'Focalisation', definition: 'Point de vue adopté par le narrateur (zéro, interne ou externe).' },
      { term: 'Chute', definition: 'Fin brève et inattendue caractéristique de la nouvelle.' },
      { term: 'Épopée', definition: 'Long récit héroïque exaltant les exploits d’un héros exemplaire.' },
      { term: 'Ellipse', definition: 'Procédé narratif consistant à passer sous silence un intervalle de temps.' }
    ]
  },
  {
    id: '2nde-fr-03-poesie',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'La poésie',
    subtitle: 'Versification (formes fixes, vers libre, poème en prose, verset) et fonctions de la poésie.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier les principales formes poétiques (sonnet, ode, ballade, vers libre, poème en prose, verset)',
      'Compter les syllabes d’un vers (règle du e muet) et repérer rimes et rythmes',
      'Distinguer les fonctions de la poésie (lyrique, didactique, satirique, engagée/militante)'
    ],
    memo: [
      'Formes classiques : alexandrin (12 syllabes), décasyllabe (10), octosyllabe (8). Sonnet = 2 quatrains + 2 tercets.',
      'Règle du e muet : il compte devant consonne, s’élide devant voyelle/h muet et ne compte jamais en fin de vers.',
      'Fonctions : lyrique (sentiments), engagée/militante (combat politique/culturel), satirique (moquerie), didactique (enseigner).'
    ],
    sections: [
      {
        title: '1. Formes poétiques : du vers régulier au verset',
        body: [
          'La poésie classique repose sur la versification régulière : décompte des syllabes, césure à l’hémistiche de l’alexandrin, rimes (plates AABB, croisées ABAB, embrassées ABBA) et formes fixes comme le sonnet (14 vers : deux quatrains et deux tercets).',
          'Aux XIXe et XXe siècles apparaissent le vers libre (sans mètre ni rime imposés), le poème en prose (Baudelaire) et le verset — très présent chez Léopold Sédar Senghor — qui privilégie le souffle musical et les répétitions rythmiques proches de la parole orale.'
        ],
        table: {
          headers: ['Fonction poétique', 'Objectif principal', 'Exemple / Auteur'],
          rows: [
            ['Lyrique', 'Exprimer les sentiments intimes (amour, nostalgie, joie)', 'Ronsard, Lamartine, Senghor (Chants d’ombre)'],
            ['Engagée / Militante', 'Dénoncer l’injustice, défendre la liberté et la dignité', 'Césaire, David Diop (Coups de pilon), Hugo'],
            ['Satirique', 'Critiquer les travers et abus par l’ironie', 'Boileau, Hugo (Les Châtiments)'],
            ['Didactique', 'Transmettre un savoir ou une morale', 'La Fontaine (Fables)']
          ]
        }
      },
      {
        title: '2. Sonorités et rythme',
        body: [
          'Le poète crée une musique intérieure par les assonances (répétition d’un même son voyelle) et les allitérations (répétition d’un même son consonne), ainsi que par les enjambements et rejets.'
        ]
      },
      {
        title: '3. Les fonctions de la poésie',
        body: [
          'Loin d’être un simple jeu de rimes, la poésie remplit des fonctions variées : chanter l’émotion intime (lyrisme), instruire (didactique), ridiculiser les puissants (satire) ou mobiliser les consciences (poésie militante de la Négritude).'
        ],
        callout: {
          type: 'tip',
          title: 'Compter un alexandrin sans erreur',
          text: 'Dans « Je veux lire en trois jours l’Iliade d’Homère » (Ronsard) : le e de « lire » s’élide devant « en » (voyelle), et le e final de « Homère » ne compte pas -> 12 syllabes exactes !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-03-1',
        title: 'Exercice 1 : Compter les syllabes',
        prompt: 'Comptez les syllabes de ce vers : « Heureux qui, comme Ulysse, a fait un beau voyage » (Du Bellay).',
        solution: 'Heu/reux / qui, / comm(e) U/lyss(e), a / fait / un / beau / voy/age (e final muet) = 12 syllabes (alexandrin).'
      },
      {
        id: 'ex-2nde-fr-03-2',
        title: 'Exercice 2 : Identifier la fonction',
        prompt: 'À quelle fonction rattachez-vous le poème « Afrique » de David Diop ?',
        solution: 'À la fonction engagée / militante (et lyrique), car il célèbre la dignité africaine et appelle à la libération face au joug colonial.'
      },
      {
        id: 'ex-2nde-fr-03-3',
        title: 'Exercice 3 : Structure du sonnet',
        prompt: 'De combien de strophes et de vers se compose un sonnet classique ?',
        solution: 'De 4 strophes (deux quatrains puis deux tercets) pour un total de 14 vers.'
      }
    ],
    quiz: [
      {
        question: 'Combien de syllabes compte un alexandrin ?',
        options: ['8', '10', '12', '14'],
        correctIndex: 2,
        explanation: 'L’alexandrin est un vers de 12 syllabes, généralement divisé en deux hémistiches de 6.'
      },
      {
        question: 'Comment appelle-t-on la répétition d’un même son consonne dans un vers ?',
        options: ['Une assonance', 'Une allitération', 'Une strophe', 'Une césure'],
        correctIndex: 1,
        explanation: 'Allitération = consonnes répétées ; assonance = voyelles répétées.'
      },
      {
        question: 'Quelle forme poétique sans rime ni mètre fixe rappelle le souffle du chant oral chez Senghor ?',
        options: ['Le sonnet', 'Le verset', 'Le rondeau', 'L’octosyllabe'],
        correctIndex: 1,
        explanation: 'Le verset (inspiré aussi de Claudel et de la tradition orale) rythme les poèmes de Senghor.'
      },
      {
        question: 'Quelle disposition de rimes correspond au schéma ABBA ?',
        options: ['Rimes plates', 'Rimes croisées', 'Rimes embrassées', 'Rimes libres'],
        correctIndex: 2,
        explanation: 'Les rimes A encadrent (« embrassent ») les rimes B.'
      }
    ],
    lexicon: [
      { term: 'Alexandrin', definition: 'Vers de 12 syllabes, mètre noble de la poésie et de la tragédie classiques.' },
      { term: 'Verset', definition: 'Unité rythmique large sans mètre fixe, scandée par les répétitions et la respiration.' },
      { term: 'Allitération', definition: 'Répétition expressive d’un même son consonantique.' },
      { term: 'Lyrisme', definition: 'Registre poétique exprimant les sentiments personnels (amour, regret, mélancolie).' }
    ]
  },
  {
    id: '2nde-fr-04-theatre',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le théâtre',
    subtitle: 'Texte et représentation (actes, scènes, répliques, didascalies) et grands genres dramatiques.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Maîtriser le vocabulaire spécifique du texte théâtral (acte, scène, réplique, tirade, monologue, aparté, didascalie)',
      'Comprendre la double énonciation au théâtre',
      'Distinguer tragédie, comédie et drame (romantique ou moderne)'
    ],
    memo: [
      'Double énonciation : un personnage parle à un autre personnage ET au public.',
      'Didascalies : indications de mise en scène (en italique) non prononcées par les acteurs.',
      'Tragédie (destin, mort, rois) vs Comédie (rires, défauts humains, fin heureuse) vs Drame (mélange des tons).'
    ],
    sections: [
      {
        title: '1. L’écriture théâtrale et la double énonciation',
        body: [
          'Un texte de théâtre est conçu pour être joué sur scène : il comporte des dialogues (répliques rapides ou stichomythies, longues tirades, monologues d’un personnage seul, apartés destinés au public) et des didascalies (noms des personnages, entrées/sorties, gestes, décors).',
          'Il fonctionne sur la double énonciation : chaque parole est adressée simultanément à un interlocuteur sur scène et aux spectateurs dans la salle.'
        ],
        table: {
          headers: ['Genre dramatique', 'Personnages & Ton', 'Dénouement'],
          rows: [
            ['Tragédie', 'Héros nobles (rois, princes), registre soutenu, fatalité', 'Malheureux (mort, exil)'],
            ['Comédie', 'Personnages ordinaires/bourgeois, satire des défauts', 'Heureux (mariage, réconciliation)'],
            ['Drame', 'Mélange du sublime et du grotesque, critique sociale', 'Souvent tragique ou grave']
          ]
        }
      },
      {
        title: '2. Structure d’une pièce : exposition, nœud, dénouement',
        body: [
          'Une pièce est découpée en actes (grands moments de l’action) et en scènes (marquées par l’entrée ou la sortie d’un personnage). Les premières scènes forment l’exposition (présentation des personnages et du conflit) ; le nœud noue l’intrigue jusqu’aux péripéties et au dénouement final.'
        ]
      },
      {
        title: '3. Tragédie, comédie et théâtre africain contemporain',
        body: [
          'La comédie utilise le comique de mots, de gestes, de situation et de caractère (Molière). La tragédie met l’homme face à un destin implacable (Racine, Sophocle). En Afrique, le théâtre contemporain (Cheik Aliou Ndao avec L’Exil d’Albouri, Aimé Césaire avec La Tragédie du roi Christophe) met en scène l’histoire et les dilemmes politiques.'
        ],
        callout: {
          type: 'info',
          title: 'Quiproquo vs Aparté',
          text: 'Un quiproquo est un malentendu où un personnage prend une personne ou une situation pour une autre. Un aparté est une remarque dite « à part » que seul le public est censé entendre.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-04-1',
        title: 'Exercice 1 : Vocabulaire théâtral',
        prompt: 'Distinguez une tirade d’un monologue, puis un aparté d’une didascalie.',
        solution: 'La tirade est un long discours adressé à un autre personnage ; le monologue est prononcé par un personnage seul sur scène. L’aparté est dit par l’acteur pour le public ; la didascalie est une indication écrite non prononcée.'
      },
      {
        id: 'ex-2nde-fr-04-2',
        title: 'Exercice 2 : Changement de scène',
        prompt: 'À quel moment change-t-on généralement de scène dans le théâtre classique ?',
        solution: 'À chaque entrée ou sortie d’un personnage.'
      },
      {
        id: 'ex-2nde-fr-04-3',
        title: 'Exercice 3 : Tragédie ou Comédie ?',
        prompt: 'Une pièce montre un père avare qui veut marier sa fille sans dot à un vieillard riche, mais les jeunes amoureux triomphent à la fin grâce à un valet rusé. Quel est le genre ?',
        solution: 'Une comédie (intrigue bourgeoise/familiale, satire d’un défaut moral, rôle du valet, dénouement heureux).'
      }
    ],
    quiz: [
      {
        question: 'Qu’est-ce que la double énonciation au théâtre ?',
        options: ['Deux acteurs qui parlent en même temps', 'Le fait qu’une réplique s’adresse à la fois au personnage sur scène et au public', 'Une pièce traduite en deux langues', 'Un dialogue en deux actes'],
        correctIndex: 1,
        explanation: 'Tout discours théâtral a un double destinataire : l’interlocuteur scénique et le spectateur.'
      },
      {
        question: 'Comment appelle-t-on une longue réplique ininterrompue adressée à un interlocuteur ?',
        options: ['Une tirade', 'Un aparté', 'Une stichomythie', 'Une didascalie'],
        correctIndex: 0,
        explanation: 'Une tirade est une longue prise de parole devant un autre personnage.'
      },
      {
        question: 'Quel genre théâtral met en scène des héros nobles écrasés par la fatalité jusqu’à un dénouement funeste ?',
        options: ['La farce', 'La comédie', 'La tragédie', 'Le vaudeville'],
        correctIndex: 2,
        explanation: 'La tragédie unit noblesse des personnages, fatalité et fin malheureuse.'
      },
      {
        question: 'Quelle pièce de Cheik Aliou Ndao illustre le théâtre historique sénégalais ?',
        options: ['L’Exil d’Albouri', 'L’Avare', 'Le Cid', 'Candide'],
        correctIndex: 0,
        explanation: 'L’Exil d’Albouri (1967) retrace le choix héroïque du Bourba Djolof face à la conquête coloniale.'
      }
    ],
    lexicon: [
      { term: 'Double énonciation', definition: 'Situation propre au théâtre où le dialogue vise à la fois un personnage et le public.' },
      { term: 'Scène d’exposition', definition: 'Première(s) scène(s) présentant les personnages, les lieux et le sujet du conflit.' },
      { term: 'Quiproquo', definition: 'Méprise comique ou dramatique consistant à prendre une personne ou chose pour une autre.' },
      { term: 'Monologue', definition: 'Discours d’un personnage seul sur scène exprimant ses pensées intimes.' }
    ]
  },
  {
    id: '2nde-fr-05-texte-narratif',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le texte narratif',
    subtitle: 'Schéma narratif, valeur des temps du récit (imparfait, passé simple, présent de narration) et rythme.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Repérer les indices d’un texte narratif (repères spatio-temporels, verbes d’action, personnages)',
      'Distinguer les valeurs de l’imparfait (arrière-plan, durée, habitude) et du passé simple (premier plan, action brève)',
      'Comprendre l’effet du présent de narration'
    ],
    memo: [
      'Passé simple = actions de premier plan, limitées dans le temps, qui font avancer le récit.',
      'Imparfait = arrière-plan, descriptions, habitudes, actions simultanées en cours.',
      'Présent de narration = actualise une scène passée pour la rendre plus vivante et immédiate.'
    ],
    sections: [
      {
        title: '1. Caractéristiques du texte narratif',
        body: [
          'Le texte narratif raconte une histoire réelle ou fictive située dans le temps et l’espace. Il s’appuie sur des verbes d’action, des connecteurs temporels (d’abord, soudain, ensuite, enfin) et une progression dramatique (schéma narratif).'
        ]
      },
      {
        title: '2. Le système des temps dans le récit au passé',
        body: [
          'Dans un récit au passé, le couple imparfait / passé simple structure les plans : l’imparfait installe le décor, les portraits, les habitudes et les actions en cours (arrière-plan) ; le passé simple marque les événements nouveaux, bornés et successifs qui font avancer l’intrigue (premier plan).'
        ],
        table: {
          headers: ['Temps verbal', 'Valeur principale', 'Exemple'],
          rows: [
            ['Imparfait', 'Description, durée, habitude, décor', 'Le soleil descendait sur le fleuve ; les pirogues rentraient.'],
            ['Passé simple', 'Action brève, soudaine ou achevée (premier plan)', 'Soudain, un coup de tonnerre retentit.'],
            ['Plus-que-parfait', 'Antériorité par rapport au passé', 'Il retrouva le livre qu’il avait égaré.'],
            ['Présent de narration', 'Rendre un épisode passé présent et saisissant', 'Il avance, ouvre la porte et découvre la salle vide.']
          ]
        }
      },
      {
        title: '3. Discours rapporté dans le récit',
        body: [
          'Le récit intègre souvent les paroles des personnages au discours direct (vivacité), indirect (subordination) ou indirect libre (fusion de la voix du narrateur et des pensées du personnage sans verbe introducteur).'
        ],
        callout: {
          type: 'tip',
          title: 'Test imparfait / passé simple',
          text: 'Dans « Il lisait quand le téléphone sonna » : lisait (action en cours = imparfait) ; sonna (événement bref qui interrompt = passé simple).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-05-1',
        title: 'Exercice 1 : Valeur des temps',
        prompt: 'Expliquez l’emploi de l’imparfait et du passé simple : « Chaque matin, Awa traversait la place ; ce jour-là, elle aperçut une foule devant la mairie. »',
        solution: 'traversait : imparfait d’habitude ; aperçut : passé simple marquant un fait ponctuel nouveau qui fait avancer l’histoire.'
      },
      {
        id: 'ex-2nde-fr-05-2',
        title: 'Exercice 2 : Présent de narration',
        prompt: 'Réécrivez au présent de narration : « Le lion bondit, manqua sa proie et disparut dans les hautes herbes. »',
        solution: '« Le lion bondit, manque sa proie et disparaît dans les hautes herbes. »'
      },
      {
        id: 'ex-2nde-fr-05-3',
        title: 'Exercice 3 : Discours indirect libre',
        prompt: 'Repérez le discours indirect libre : « Modou hésitait devant l’embarcadère. Partirait-il dès ce soir sans prévenir sa mère ? »',
        solution: 'La seconde phrase (« Partirait-il... ») rapporte les pensées de Modou sans guillemets ni « il se demanda si » : c’est du discours indirect libre.'
      }
    ],
    quiz: [
      {
        question: 'Quel temps exprime les actions brèves de premier plan qui font progresser un récit au passé ?',
        options: ['L’imparfait', 'Le passé simple', 'Le futur simple', 'Le conditionnel'],
        correctIndex: 1,
        explanation: 'Le passé simple exprime des actions bornées et successives.'
      },
      {
        question: 'Quel effet produit le présent de narration au milieu d’un récit au passé ?',
        options: ['Il ralentit le récit par une description', 'Il rend la scène plus vivante et immédiate pour le lecteur', 'Il marque l’antériorité', 'Il exprime un regret'],
        correctIndex: 1,
        explanation: 'Le présent de narration actualise l’action sous les yeux du lecteur.'
      },
      {
        question: 'Dans « Les rues étaient désertes », quelle est la valeur de l’imparfait ?',
        options: ['Action soudaine', 'Description / arrière-plan', 'Antériorité', 'Ordre'],
        correctIndex: 1,
        explanation: 'L’imparfait sert à décrire le décor de la scène.'
      },
      {
        question: 'Quel temps marque une action passée antérieure à un fait au passé simple ?',
        options: ['Le plus-que-parfait', 'Le futur antérieur', 'L’imparfait d’habitude', 'Le présent'],
        correctIndex: 0,
        explanation: 'Le plus-que-parfait (avait + participe passé) exprime l’antériorité dans le passé.'
      }
    ],
    lexicon: [
      { term: 'Premier plan', definition: 'Suite des actions principales qui font avancer l’intrigue (passé simple).' },
      { term: 'Arrière-plan', definition: 'Cadre descriptif, circonstances et habitudes accompagnant l’action (imparfait).' },
      { term: 'Présent de narration', definition: 'Emploi du présent pour raconter un fait passé avec intensité.' },
      { term: 'Discours indirect libre', definition: 'Insertion des paroles ou pensées d’un personnage dans le récit sans subordination.' }
    ]
  },
  {
    id: '2nde-fr-06-texte-descriptif',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le texte descriptif',
    subtitle: 'Organisation spatiale de la description, portrait physique et moral, fonctions réaliste ou symbolique.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Repérer l’organisation d’une description (du général au particulier, de haut en bas, premier plan -> arrière-plan)',
      'Distinguer portrait physique, portrait moral et caractérisation en action',
      'Analyser la fonction d’une description (informative, réaliste, poétique ou symbolique)'
    ],
    memo: [
      'Outils du descriptif : verbes d’état et de perception, adjectifs qualificatifs, expansions du nom, figures de comparaison/métaphore.',
      'Organisation spatiale : connecteurs de lieu (au premier plan, à l’horizon, au-dessus, autour).',
      'Fonctions : créer un effet de réel, révéler l’état d’âme d’un personnage ou ralentir le rythme avant un moment fort.'
    ],
    sections: [
      {
        title: '1. Procédés grammaticaux et lexicaux de la description',
        body: [
          'Le texte descriptif donne à voir un lieu, un objet ou un personnage (portrait). Il privilégie les verbes d’état (être, paraître, sembler) et de perception (voir, briller, résonner), les adjectifs qualificatifs, les compléments du nom et propositions relatives, ainsi que l’imparfait ou le présent descriptif.',
          'Les sensations sollicitées (vue, ouïe, odorat, toucher) enrichissent la scène et lui donnent du relief.'
        ]
      },
      {
        title: '2. L’ordre et le point de vue dans la description',
        body: [
          'Une description suit un itinéraire logique : vue panoramique puis zoom sur un détail (ou inversement), parcours vertical (de la tête aux pieds pour un portrait), ou progression d’un observateur en mouvement (description itinérante).'
        ],
        table: {
          headers: ['Fonction de la description', 'Effet produit'],
          rows: [
            ['Réaliste / Documentaire', 'Ancrer le récit dans un cadre crédible (Balzac, Zola, Sembène Ousmane)'],
            ['Expressive / Symbolique', 'Refléter l’état d’âme du personnage (paysage sombre = tristesse)'],
            ['Narrative / Dramatique', 'Installer le suspense en ralentissant l’action avant une péripétie']
          ]
        }
      },
      {
        title: '3. Le portrait physique et moral',
        body: [
          'Le portrait mêle traits physiques (visage, stature, vêtements) et traits moraux (caractère, valeurs, attitudes). Un portrait peut être mélioratif (valorisant) ou péjoratif/caricatural (critique).'
        ],
        callout: {
          type: 'tip',
          title: 'Connecteurs spatiaux à utiliser',
          text: 'Au premier plan, au second plan, à l’arrière-plan, en contrebas, à l’horizon, de part et d’autre...'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-06-1',
        title: 'Exercice 1 : Analyser un court portrait',
        prompt: 'Relevez les indices physiques et moraux : « Grand et sec, le vieux pêcheur portait un bonnet délavé ; son regard calme imposait le respect à tout le quai. »',
        solution: 'Physique : grand, sec, bonnet délavé. Moral : calme, digne, respecté par tous.'
      },
      {
        id: 'ex-2nde-fr-06-2',
        title: 'Exercice 2 : Mélioratif ou péjoratif ?',
        prompt: 'Le texte suivant est-il mélioratif ou péjoratif ? « Une lumière dorée caressait les dunes paisibles et l’océan étincelant. »',
        solution: 'Mélioratif (vocabulaire valorisant : dorée, caressait, paisibles, étincelant).'
      },
      {
        id: 'ex-2nde-fr-06-3',
        title: 'Exercice 3 : Fonction symbolique',
        prompt: 'Pourquoi un romancier décrit-il parfois une tempête menaçante juste avant une dispute ou un deuil ?',
        solution: 'Fonction symbolique et dramatique : la nature reflète l’angoisse intérieure et prépare le lecteur au drame.'
      }
    ],
    quiz: [
      {
        question: 'Quel temps verbal domine dans une description insérée dans un récit au passé ?',
        options: ['Le passé simple', 'L’imparfait', 'Le futur simple', 'L’impératif'],
        correctIndex: 1,
        explanation: 'L’imparfait est le temps privilégié de la description dans un récit au passé.'
      },
      {
        question: 'Comment appelle-t-on une description qui présente un personnage ou un lieu sous un jour favorable ?',
        options: ['Péjorative', 'Méliorative (valorisante)', 'Injonctive', 'Ellipse'],
        correctIndex: 1,
        explanation: 'Un lexique mélioratif met en valeur ce qui est décrit.'
      },
      {
        question: 'Quels mots organisent principalement un texte descriptif ?',
        options: ['Des connecteurs logiques de cause', 'Des connecteurs spatiaux (au loin, à gauche, au sommet)', 'Des verbes à l’impératif', 'Des chiffres de statistiques'],
        correctIndex: 1,
        explanation: 'Les repères spatiaux guident le regard du lecteur dans l’espace.'
      },
      {
        question: 'Qu’associe un portrait complet ?',
        options: ['Uniquement la taille', 'Traits physiques et traits moraux', 'Uniquement les dialogues', 'Uniquement les dates'],
        correctIndex: 1,
        explanation: 'Un portrait combine l’apparence extérieure et le caractère moral.'
      }
    ],
    lexicon: [
      { term: 'Mélioratif', definition: 'Qui valorise et présente positivement l’objet ou la personne décrite.' },
      { term: 'Péjoratif', definition: 'Qui dévalorise ou critique l’objet ou la personne décrite.' },
      { term: 'Portrait moral', definition: 'Présentation du caractère, des sentiments et des valeurs d’un personnage.' },
      { term: 'Connecteur spatial', definition: 'Mot ou locution situant les éléments dans l’espace.' }
    ]
  },
  {
    id: '2nde-fr-07-texte-argumentatif',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le texte argumentatif',
    subtitle: 'Thèse, arguments, exemples, stratégies (convaincre et persuader) et réfutation.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier le thème, la thèse défendue et la thèse réfutée dans un texte argumentatif',
      'Distinguer convaincre (raison, logique, faits) et persuader (émotions, valeurs, images)',
      'Maîtriser les connecteurs logiques et le principe de la concession / réfutation'
    ],
    memo: [
      'Thème (de quoi parle-t-on ?) ≠ Thèse (quelle opinion l’auteur défend-il ?).',
      'Convaincre (s’adresser à la raison par des preuves et déductions) vs Persuader (toucher la sensibilité et les émotions).',
      'Concession : admettre un point adverse (Certes...) avant de le dépasser (Mais / Toutefois...).'
    ],
    sections: [
      {
        title: '1. Structure de l’argumentation : thèse, arguments, exemples',
        body: [
          'Un texte argumentatif vise à faire adhérer le destinataire à une opinion appelée thèse (ou à combattre une thèse adverse). Pour soutenir sa thèse, l’auteur avance des arguments (idées justificatives) illustrés par des exemples concrets (faits historiques, données, citations, expériences).'
        ],
        table: {
          headers: ['Stratégie', 'Moyen utilisé', 'Registres / Procédés fréquents'],
          rows: [
            ['Convaincre', 'Raison, logique, preuves objectives', 'Didactique, connecteurs logiques, chiffres, déduction'],
            ['Persuader', 'Émotions, valeurs, empathie', 'Pathétique, oratoire, métaphores, questions rhétoriques'],
            ['Réfuter / Concéder', 'Contredire ou nuancer l’adversaire', 'Concession (Certes... mais...), ironie, contre-exemples']
          ]
        }
      },
      {
        title: '2. Convaincre et persuader',
        body: [
          'Convaincre fait appel à l’intelligence et au raisonnement logique (syllogisme, cause -> conséquence, comparaison). Persuader fait appel aux sentiments (pitié, indignation, fierté, humour) et aux valeurs morales du lecteur. Les grands discours (comme ceux des Lumières ou de la Négritude) combinent souvent les deux.'
        ]
      },
      {
        title: '3. Connecteurs logiques et concession',
        body: [
          'Les connecteurs structurent la pensée : addition (de plus, en outre), cause (car, en effet), conséquence (donc, par conséquent), opposition (cependant, néanmoins). La concession (« Certes les réseaux sociaux facilitent l’accès au savoir, mais ils exposent aussi à la désinformation ») renforce la crédibilité de l’orateur.'
        ],
        callout: {
          type: 'tip',
          title: 'Distinguer thème et thèse',
          text: 'Thème = « l’éducation des filles » (un nom). Thèse = « L’éducation des filles est un levier décisif du développement » (une prise de position complète).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-07-1',
        title: 'Exercice 1 : Thèse, argument, exemple',
        prompt: 'Identifiez thèse, argument et exemple : « Il faut préserver les mangroves (1), car elles protègent les côtes et nourrissent les poissons (2) : ainsi, dans le Sine-Saloum, le reboisement a relancé la pêche aux huîtres (3). »',
        solution: '(1) Thèse ; (2) Argument ; (3) Exemple.'
      },
      {
        id: 'ex-2nde-fr-07-2',
        title: 'Exercice 2 : Convaincre ou persuader ?',
        prompt: 'Quelle stratégie domine ici ? « Pouvez-vous rester indifférents devant les larmes de ces enfants privés d’école ? »',
        solution: 'Persuader (question rhétorique et appel à l’émotion / registre pathétique).'
      },
      {
        id: 'ex-2nde-fr-07-3',
        title: 'Exercice 3 : Rédiger une concession',
        prompt: 'Reliez ces deux idées par une concession (Certes... mais...) : « Le téléphone aide aux recherches » / « Il distrait en classe ».',
        solution: '« Certes, le téléphone facilite les recherches scolaires, mais son usage incontrôlé nuit à la concentration en classe. »'
      }
    ],
    quiz: [
      {
        question: 'Quelle différence sépare « convaincre » de « persuader » ?',
        options: ['Convaincre s’adresse à la raison, persuader touche les émotions', 'Il n’y a aucune différence', 'Convaincre utilise uniquement la poésie', 'Persuader repose sur des équations'],
        correctIndex: 0,
        explanation: 'Convaincre vise l’adhésion rationnelle ; persuader vise l’adhésion affective et morale.'
      },
      {
        question: 'Que fait-on lorsqu’on utilise « Certes... mais... » dans un devoir ?',
        options: ['Une ellipse', 'Une concession suivie d’une réfutation/nuance', 'Une description', 'Un monologue'],
        correctIndex: 1,
        explanation: 'On concède un aspect juste à la thèse adverse avant de réaffirmer son propre point de vue.'
      },
      {
        question: 'Lequel de ces connecteurs exprime la conséquence ?',
        options: ['Parce que', 'Par conséquent', 'Certes', 'En outre'],
        correctIndex: 1,
        explanation: 'Par conséquent, donc, ainsi introduisent une conséquence.'
      },
      {
        question: 'Qu’est-ce que la thèse d’un texte argumentatif ?',
        options: ['Le titre du livre', 'L’opinion centrale défendue par l’auteur', 'Un simple exemple chiffré', 'Le nom du narrateur'],
        correctIndex: 1,
        explanation: 'La thèse est la position que l’auteur cherche à faire admettre.'
      }
    ],
    lexicon: [
      { term: 'Thèse', definition: 'Idée ou opinion défendue par celui qui argumente.' },
      { term: 'Argument', definition: 'Raison logique venant appuyer une thèse.' },
      { term: 'Concession', definition: 'Reconnaissance partielle d’un argument adverse avant de le nuancer.' },
      { term: 'Réfutation', definition: 'Démonstration de la fausseté ou des limites de la thèse adverse.' }
    ]
  },
  {
    id: '2nde-fr-08-texte-injonctif',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le texte injonctif',
    subtitle: 'Ordres, consignes, conseils et interdictions : modes verbaux et usages pratiques ou littéraires.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Identifier la visée d’un texte injonctif (faire agir : ordonner, conseiller, recommander, interdire)',
      'Reconnaître ses outils grammaticaux (impératif, infinitif, subjonctif, futur, verbes modaux)',
      'Adapter le degré de politesse ou d’autorité selon la situation d’énonciation'
    ],
    memo: [
      'Visée injonctive : agir sur le comportement du destinataire (recette, notice, règlement, consigne d’examen, appel).',
      'Formes verbales : impératif présent (« Lisez »), infinitif (« Ne pas jeter »), subjonctif (« Qu’il sorte ! »), futur de consigne, « il faut / devoir ».',
      'Nuances : ordre strict, consigne neutre, conseil bienveillant, interdiction.'
    ],
    sections: [
      {
        title: '1. Fonction et domaines du texte injonctif',
        body: [
          'Le texte injonctif (ou prescriptif) cherche à faire agir le destinataire : modes d’emploi, recettes de cuisine, notices de médicaments, règlements intérieurs, consignes de sujets d’examen, slogans de prévention routière ou sanitaire.'
        ],
        table: {
          headers: ['Procédé grammatical', 'Nuance / Registre', 'Exemple'],
          rows: [
            ['Impératif présent', 'Ordre direct, conseil ou exhortation', 'Protégeons nos forêts contre les feux de brousse !'],
            ['Infinitif', 'Consigne neutre, impersonnelle (notices, lois)', 'Agiter avant emploi. Ne pas dépasser la dose.'],
            ['Futur simple', 'Ordre solennel ou moral (lois, préceptes)', 'Tu respecteras le règlement de l’établissement.'],
            ['Il faut / Devoir / Subjonctif', 'Obligation ou souhait pressant', 'Il faut vérifier vos calculs. Que chacun participe !']
          ]
        }
      },
      {
        title: '2. Du règlement à l’injonction littéraire',
        body: [
          'L’injonction apparaît aussi dans les poèmes engagés ou les discours politiques (ex. « Peuples, levez-vous ! ») où l’impératif mobilise les consciences, et dans le théâtre (ordres et prières entre personnages).'
        ]
      },
      {
        title: '3. Réussir les consignes au lycée',
        body: [
          'Dans un devoir, lisez attentivement le verbe injonctif de la consigne : « Relevez » demande une citation exacte ; « Expliquez » demande de développer ; « Justifiez » exige une preuve tirée du texte.'
        ],
        callout: {
          type: 'tip',
          title: 'Attention à l’orthographe de l’impératif',
          text: 'Les verbes du 1er groupe (et aller) ne prennent PAS de -s à la 2e personne du singulier à l’impératif (« Pense à réviser », « Va vite »), sauf devant en et y (« Penses-y », « Vas-y »).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-08-1',
        title: 'Exercice 1 : Identifier les outils injonctifs',
        prompt: 'Relevez les formes injonctives et précisez leur mode : « Lavez-vous les mains, ne pas gaspiller l’eau, et il faut trier les déchets. »',
        solution: 'Lavez-vous (impératif présent) ; ne pas gaspiller (infinitif négatif) ; il faut trier (tournure impersonnelle d’obligation + infinitif).'
      },
      {
        id: 'ex-2nde-fr-08-2',
        title: 'Exercice 2 : Varier le degré d’autorité',
        prompt: 'Transformez « Ferme la fenêtre ! » en consigne impersonnelle (infinitif) puis en demande polie (conditionnel).',
        solution: 'Consigne : « Fermer la fenêtre après usage. » Demande polie : « Pourriez-vous fermer la fenêtre, s’il vous plaît ? »'
      },
      {
        id: 'ex-2nde-fr-08-3',
        title: 'Exercice 3 : Orthographe de l’impératif',
        prompt: 'Complétez : 1) « ___ (Parler) plus fort ! » — 2) « ___ (Penser)-y avant de répondre. »',
        solution: '1) Parle (sans -s). 2) Penses-y (avec -s euphonique devant y).'
      }
    ],
    quiz: [
      {
        question: 'Quel mode verbal est le plus caractéristique d’une consigne impersonnelle dans une notice ?',
        options: ['Le plus-que-parfait', 'L’infinitif', 'Le passé simple', 'Le gérondif'],
        correctIndex: 1,
        explanation: 'Les notices utilisent l’infinitif (« Brancher l’appareil », « Ne pas ouvrir ») pour s’adresser à tout lecteur.'
      },
      {
        question: 'Quelle forme est correctement orthographiée à l’impératif ?',
        options: ['Écoutes ton professeur.', 'Écoute ton professeur.', 'Vas à l’école.', 'Pense-y bien.'],
        correctIndex: 1,
        explanation: 'Écoute (1er groupe, 2e pers. sing.) ne prend pas de -s.'
      },
      {
        question: 'Quelle est la visée principale d’un texte injonctif ?',
        options: ['Raconter un souvenir', 'Faire agir le destinataire', 'Décrire un paysage', 'Prouver un théorème'],
        correctIndex: 1,
        explanation: 'Le texte injonctif oriente l’action du lecteur (ordre, conseil, consigne).'
      },
      {
        question: 'Dans « Que nul n’entre ici ! », quel mode exprime l’interdiction ?',
        options: ['L’indicatif', 'Le subjonctif présent', 'Le conditionnel', 'L’infinitif'],
        correctIndex: 1,
        explanation: 'Le subjonctif à la 3e personne exprime un ordre ou une défense.'
      }
    ],
    lexicon: [
      { term: 'Injonctif (prescriptif)', definition: 'Type de texte visant à dicter une conduite, une consigne ou une interdiction.' },
      { term: 'Impératif', definition: 'Mode verbal de l’ordre, du conseil et de la prière.' },
      { term: 'Verbe modal', definition: 'Verbe exprimant l’obligation, la permission ou la possibilité (devoir, falloir, pouvoir).' },
      { term: 'Consigne', definition: 'Instruction précise indiquant la marche à suivre.' }
    ]
  },
  {
    id: '2nde-fr-09-texte-explicatif',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Le texte explicatif',
    subtitle: 'Faire comprendre un phénomène : objectivité, liens de causalité, définitions et reformulations.',
    duration: '1 h',
    difficulty: 'Facile',
    objectives: [
      'Distinguer le texte explicatif (répondre à « pourquoi ? » / « comment ? » de façon neutre) du texte argumentatif',
      'Repérer les procédés de l’explication (définition, exemple, comparaison pédagogique, schéma, reformulation)',
      'Rédiger un paragraphe explicatif clair et objectif'
    ],
    memo: [
      'But : faire comprendre un fait, un mécanisme naturel, technique ou historique (manuels, encyclopédies, articles scientifiques).',
      'Énonciation neutre et objective : 3e personne, présent de vérité générale, absence d’émotions ou d’opinion personnelle.',
      'Outils : définitions, reformulations (« c’est-à-dire », « autrement dit »), liens cause-conséquence.'
    ],
    sections: [
      {
        title: '1. Visée et ton du texte explicatif',
        body: [
          'Alors que l’argumentation cherche à défendre une opinion personnelle discutable, le texte explicatif répond aux questions « pourquoi ? » et « comment ? » à propos d’un phénomène avéré (ex. comment se forment les pluies de mousson au Sénégal, comment fonctionne la photosynthèse).',
          'Son ton est neutre, didactique et objectif : emploi de la 3e personne (ou « on »), du présent de vérité générale et d’un vocabulaire technique précis.'
        ],
        table: {
          headers: ['Procédé explicatif', 'Marqueurs courants', 'Exemple'],
          rows: [
            ['Définition', 'est, désigne, signifie, appelle-t-on', 'L’upwelling désigne la remontée d’eaux froides profondes.'],
            ['Reformulation', 'c’est-à-dire, autrement dit, soit', 'Les gaz à effet de serre, autrement dit les gaz qui retiennent la chaleur...'],
            ['Illustration', 'par exemple, ainsi, notamment', 'Les énergies renouvelables, par exemple le solaire et l’éolien...'],
            ['Causalité', 'car, en raison de, provoque, entraîne', 'La baisse de pression entraîne la formation de nuages.']
          ]
        }
      },
      {
        title: '2. Structure type d’un exposé explicatif',
        body: [
          'Un texte explicatif suit souvent trois étapes : 1) Constat / questionnement initial (poser le phénomène) ; 2) Phase explicative (enchaînement des causes et mécanismes) ; 3) Phase conclusive (synthèse ou conséquence générale).'
        ]
      },
      {
        title: '3. Explicatif vs Informatif',
        body: [
          'Le texte purement informatif répond à « qui ? quoi ? où ? quand ? » (une brève journalistique), tandis que le texte explicatif va plus loin en démontant les mécanismes et les causes profondes (« comment ? pourquoi ? »).'
        ],
        callout: {
          type: 'info',
          title: 'Règle d’or',
          text: 'Dans un texte explicatif, effacez le « je » et les adjectifs subjectifs (« magnifique », « scandaleux ») : privilégiez la clarté et la précision.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-09-1',
        title: 'Exercice 1 : Repérer les procédés explicatifs',
        prompt: 'Identifiez les procédés dans : « La mangrove est un écosystème littoral tropical, c’est-à-dire un milieu dominé par les palétuviers ; elle freine l’érosion car ses racines retiennent la vase. »',
        solution: '« est un... » : définition ; « c’est-à-dire... » : reformulation ; « car ses racines... » : explication causale.'
      },
      {
        id: 'ex-2nde-fr-09-2',
        title: 'Exercice 2 : Explicatif ou Argumentatif ?',
        prompt: 'Classez : A) « La grippe se transmet par des gouttelettes respiratoires. » — B) « Il est scandaleux que certains négligent la vaccination ! »',
        solution: 'A) Explicatif (constat objectif). B) Argumentatif (jugement de valeur « scandaleux »).'
      },
      {
        id: 'ex-2nde-fr-09-3',
        title: 'Exercice 3 : Reformuler pour expliquer',
        prompt: 'Ajoutez une reformulation avec « autrement dit » pour expliquer le mot « photosynthèse ».',
        solution: '« La photosynthèse, autrement dit la fabrication de matière organique par les plantes grâce à l’énergie solaire... »'
      }
    ],
    quiz: [
      {
        question: 'À quelles questions répond principalement un texte explicatif ?',
        options: ['Faut-il être pour ou contre ?', 'Pourquoi et comment un phénomène se produit-il ?', 'Que faire demain ?', 'Qui a gagné le match ?'],
        correctIndex: 1,
        explanation: 'L’explication éclaire les causes et le fonctionnement d’un phénomène.'
      },
      {
        question: 'Quel temps verbal domine dans les textes explicatifs scientifiques ?',
        options: ['Le passé simple', 'Le présent de vérité générale', 'L’impératif', 'Le subjonctif imparfait'],
        correctIndex: 1,
        explanation: 'Le présent de vérité générale énonce des lois et mécanismes permanents.'
      },
      {
        question: 'Quel connecteur introduit une reformulation ?',
        options: ['Cependant', 'C’est-à-dire / autrement dit', 'Malgré', 'Soudain'],
        correctIndex: 1,
        explanation: 'C’est-à-dire et autrement dit redisent une notion plus simplement.'
      },
      {
        question: 'Quelle attitude caractérise l’énonciateur d’un texte explicatif ?',
        options: ['L’engagement passionné', 'La neutralité et l’objectivité', 'L’ironie mordante', 'La fantaisie'],
        correctIndex: 1,
        explanation: 'L’explication reste neutre et objective.'
      }
    ],
    lexicon: [
      { term: 'Objectivité', definition: 'Présentation des faits sans parti pris ni jugement personnel.' },
      { term: 'Reformulation', definition: 'Reprise d’une notion avec des mots plus accessibles (c’est-à-dire, soit).' },
      { term: 'Présent de vérité générale', definition: 'Emploi du présent pour énoncer un fait toujours vrai.' },
      { term: 'Didactique', definition: 'Qui vise à instruire et faire comprendre avec clarté.' }
    ]
  },
  {
    id: '2nde-fr-10-figures-de-style',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'Les figures de style, outil de l’étude des textes',
    subtitle: 'Figures d’analogie, d’opposition, d’amplification/atténuation et de substitution : repérer et interpréter.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier avec exactitude les principales figures de style dans un texte littéraire ou argumentatif',
      'Ne pas se contenter de nommer une figure, mais toujours en expliquer l’effet et le sens',
      'Distinguer métonymie et synecdoque, métaphore et comparaison, antithèse et oxymore'
    ],
    memo: [
      'Analogie : comparaison (avec outil comme, tel), métaphore (sans outil), personnification, allégorie.',
      'Opposition : antithèse (2 termes opposés éloignés), oxymore (2 termes opposés accolés : « obscure clarté »), antiphrase (ironie).',
      'Amplification / Atténuation : hyperbole (exagération), gradation, anaphore (répétition en début de vers/phrase) / euphémisme, litote.'
    ],
    sections: [
      {
        title: '1. Figures d’analogie et de substitution',
        body: [
          'Les figures d’analogie rapprochent deux réalités : la comparaison utilise un outil comparatif (« Dakar brille comme une perle ») ; la métaphore unit directement comparé et comparant (« cette perle de l’Atlantique ») ; la personnification prête des traits humains à une chose ou une idée (« la savane écoute »).',
          'Les figures de substitution remplacent un mot par un autre lié logiquement : la métonymie (contenant pour contenu : « boire un verre », « toute la ville applaudit »), la synecdoque (partie pour le tout : « une voile à l’horizon » pour un navire) et la périphrase (« la capitale du rail » pour Thiès).'
        ],
        table: {
          headers: ['Famille', 'Figures clés', 'Exemple'],
          rows: [
            ['Analogie', 'Comparaison, métaphore, personnification', '« Ma sœur, la pluie bienfaisante » (métaphore)'],
            ['Substitution', 'Métonymie, synecdoque, périphrase', '« Boire une tasse », « le pays de la Teranga »'],
            ['Opposition', 'Antithèse, oxymore, antiphrase', '« Cette obscure clarté » (Corneille, oxymore)'],
            ['Insistance', 'Anaphore, gradation, hyperbole', '« Va, cours, vole et nous venge ! » (gradation)'],
            ['Atténuation', 'Euphémisme, litote', '« Il nous a quittés » (euphémisme) ; « Ce n’est pas mal » (litote)']
          ]
        }
      },
      {
        title: '2. Figures d’opposition et d’insistance',
        body: [
          'L’antithèse oppose deux notions dans une phrase (« L’un pleure quand l’autre rit »), tandis que l’oxymore soude deux contraires dans un même groupe (« un silence assourdissant »). L’anaphore répète un même mot en début de vers ou de phrase pour marteler une émotion ou un combat.'
        ]
      },
      {
        title: '3. Méthode d’analyse : identifier puis interpréter',
        body: [
          'En commentaire composé ou en étude de texte, nommer une figure rapporte peu si vous n’expliquez pas son effet : demandez-vous toujours ce qu’elle met en valeur (beauté, violence, ironie, urgence).'
        ],
        callout: {
          type: 'tip',
          title: 'Litote vs Euphémisme',
          text: 'L’euphémisme adoucit une réalité dure (« il s’est éteint » pour il est mort). La litote dit moins pour suggérer beaucoup plus (« Va, je ne te hais point » = je t’aime passionnément).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-10-1',
        title: 'Exercice 1 : Identifier 4 figures',
        prompt: 'Nommez la figure dans chaque phrase : 1) « La forêt gémissait sous le vent. » 2) « Je meurs de soif ! » 3) « Un soleil noir. » 4) « La ville dort. »',
        solution: '1) Personnification. 2) Hyperbole. 3) Oxymore. 4) Métonymie (le lieu pour ses habitants) / personnification.'
      },
      {
        id: 'ex-2nde-fr-10-2',
        title: 'Exercice 2 : Interpréter une gradation',
        prompt: 'Quelle est la figure dans « Il marche, il court, il vole » et quel effet produit-elle ?',
        solution: 'Une gradation ascendante : elle traduit l’accélération croissante, l’empressement ou l’enthousiasme du personnage.'
      },
      {
        id: 'ex-2nde-fr-10-3',
        title: 'Exercice 3 : Périphrase',
        prompt: 'Remplacez « le Sénégal » et « le lion » par une périphrase.',
        solution: '« Le pays de la Teranga » ; « le roi de la savane ».'
      }
    ],
    quiz: [
      {
        question: 'Quelle figure réunit deux mots de sens contraire côte à côte (« un silence éloquent ») ?',
        options: ['L’anaphore', 'L’oxymore', 'La litote', 'La métonymie'],
        correctIndex: 1,
        explanation: 'L’oxymore associe deux termes contradictoires dans un même syntagme.'
      },
      {
        question: 'Dans « Il a versé des torrents de larmes », quelle figure est employée ?',
        options: ['Un euphémisme', 'Une hyperbole', 'Une antiphrase', 'Une synecdoque'],
        correctIndex: 1,
        explanation: 'L’hyperbole exagère fortement pour souligner l’intensité de la douleur.'
      },
      {
        question: 'Dans « Toute la classe a applaudi », quelle figure désigne les élèves par le lieu « la classe » ?',
        options: ['Une métaphore', 'Une métonymie', 'Un oxymore', 'Une gradation'],
        correctIndex: 1,
        explanation: 'La métonymie remplace le contenu (les élèves) par le contenant (la classe).'
      },
      {
        question: 'Quelle figure consiste à répéter un même mot ou groupe en tête de phrases ou de vers successifs ?',
        options: ['L’anaphore', 'La périphrase', 'L’antithèse', 'La litote'],
        correctIndex: 0,
        explanation: 'L’anaphore crée un rythme insistant et lyrique ou oratoire.'
      }
    ],
    lexicon: [
      { term: 'Métaphore', definition: 'Comparaison implicite sans mot comparatif.' },
      { term: 'Oxymore', definition: 'Alliance immédiate de deux termes contradictoires.' },
      { term: 'Anaphore', definition: 'Répétition d’un mot ou syntagme au début de propositions ou vers successifs.' },
      { term: 'Litote', definition: 'Atténuation apparente (« ce n’est pas mauvais ») pour suggérer beaucoup plus.' }
    ]
  },
  {
    id: '2nde-fr-11-prose-renaissance',
    classId: 'seconde',
    subjectId: 'francais',
    series: 'L & S',
    title: 'La prose à la Renaissance',
    subtitle: 'L’humanisme du XVIe siècle : retour aux textes antiques, soif de savoir et prose d’idées (Érasme, Rabelais, Montaigne).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir l’humanisme de la Renaissance (XVIe siècle) et le rôle de l’imprimerie',
      'Analyser la vision humaniste de l’éducation et de la société chez François Rabelais (Gargantua)',
      'Comprendre la démarche critique et personnelle des Essais de Michel de Montaigne'
    ],
    memo: [
      'Humanisme (XVIe s.) : redécouverte de l’Antiquité gréco-latine, confiance en la raison humaine, essor de l’imprimerie.',
      'Rabelais (Gargantua, Pantagruel) : satire des excès médiévaux, rire et appétit de savoir (« Science sans conscience n’est que ruine de l’âme »).',
      'Montaigne (Les Essais) : « Que sais-je ? », relativisme culturel (« Des Cannibales »), éducation du jugement (« tête bien faite »).'
    ],
    sections: [
      {
        title: '1. L’humanisme : une révolution intellectuelle',
        body: [
          'Au XVIe siècle (Renaissance), portée par l’invention de l’imprimerie (Gutenberg) et les Grandes Découvertes, l’Europe redécouvre les manuscrits grecs et latins. Les humanistes (Érasme, Thomas More, Rabelais, Montaigne) placent l’être humain, sa dignité et sa capacité à penser librement au centre de la réflexion.'
        ],
        table: {
          headers: ['Auteur', 'Œuvre majeure', 'Idées humanistes clés'],
          rows: [
            ['Érasme', 'Éloge de la folie (1511)', 'Critique pacifique des dogmes et de l’intolérance'],
            ['François Rabelais', 'Pantagruel (1532), Gargantua (1534)', 'Éducation complète (corps + esprit), tolérance, paix'],
            ['Michel de Montaigne', 'Les Essais (1580)', 'Introspection, doute critique (« Que sais-je ? »), respect de l’autre']
          ]
        }
      },
      {
        title: '2. Rabelais : le rire, l’éducation et la conscience',
        body: [
          'À travers les géants Gargantua et Pantagruel, Rabelais mêle comique populaire et immense érudition. Il critique la guerre absurde (guerre picrocholine), imagine l’abbaye idéale de Thélème (« Fais ce que voudras ») et défend une éducation harmonieuse mêlant sciences, langues anciennes, morale et sport, résumée par sa célèbre formule : « Science sans conscience n’est que ruine de l’âme. »'
        ]
      },
      {
        title: '3. Montaigne : le jugement et l’ouverture à l’autre',
        body: [
          'Dans Les Essais, Montaigne se peint lui-même pour comprendre la condition humaine. Contre le bourrage de crâne, il préfère « une tête bien faite » à « une tête bien pleine ». Dans son chapitre « Des Cannibales », il dénonce l’ethnocentrisme européen en montrant que chacun appelle « barbarie » ce qui n’est pas dans ses propres coutumes.'
        ],
        callout: {
          type: 'info',
          title: 'Actualité de Montaigne',
          text: 'La critique de l’ethnocentrisme chez Montaigne annonce le combat des Lumières contre les préjugés puis celui des écrivains de la Négritude.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-fr-11-1',
        title: 'Exercice 1 : Expliquer une citation de Rabelais',
        prompt: 'Expliquez « Science sans conscience n’est que ruine de l’âme ».',
        solution: 'Les connaissances scientifiques et techniques ne suffisent pas : sans sens moral et responsabilité envers l’humanité, le savoir peut devenir destructeur.'
      },
      {
        id: 'ex-2nde-fr-11-2',
        title: 'Exercice 2 : Tête bien faite vs bien pleine',
        prompt: 'Que recommande Montaigne en matière d’éducation ?',
        solution: 'Il privilégie la formation de l’esprit critique, du jugement personnel et de la compréhension (« tête bien faite ») plutôt que la mémorisation mécanique sans réflexion (« tête bien pleine »).'
      },
      {
        id: 'ex-2nde-fr-11-3',
        title: 'Exercice 3 : Rôle de l’imprimerie',
        prompt: 'Comment l’imprimerie a-t-elle accéléré l’humanisme ?',
        solution: 'En permettant de reproduire et de diffuser rapidement et à moindre coût les livres antiques et les idées nouvelles dans toute l’Europe.'
      }
    ],
    quiz: [
      {
        question: 'Quel auteur de la Renaissance a écrit « Gargantua » et « Pantagruel » ?',
        options: ['Michel de Montaigne', 'François Rabelais', 'Joachim du Bellay', 'Molière'],
        correctIndex: 1,
        explanation: 'Rabelais est le créateur des célèbres géants humanistes.'
      },
      {
        question: 'Quelle devise résume la philosophie sceptique et prudente de Montaigne ?',
        options: ['« Science sans conscience... »', '« Que sais-je ? »', '« Fais ce que voudras »', '« Plaire et instruire »'],
        correctIndex: 1,
        explanation: 'Montaigne adopte « Que sais-je ? » pour souligner les limites de la certitude humaine.'
      },
      {
        question: 'Que dénonce Montaigne dans le chapitre « Des Cannibales » ?',
        options: ['L’imprimerie', 'L’ethnocentrisme qui juge barbare toute culture différente', 'La poésie en vers', 'Les mathématiques'],
        correctIndex: 1,
        explanation: 'Il invite à relativiser les préjugés culturels européens.'
      },
      {
        question: 'Quelle invention technique du XVe siècle bouleverse la diffusion du savoir à la Renaissance ?',
        options: ['La machine à vapeur', 'L’imprimerie à caractères mobiles', 'Le télégraphe', 'La photographie'],
        correctIndex: 1,
        explanation: 'L’imprimerie de Gutenberg démultiplie la circulation des textes.'
      }
    ],
    lexicon: [
      { term: 'Humanisme', definition: 'Mouvement de la Renaissance plaçant l’homme, la raison et les lettres antiques au cœur du savoir.' },
      { term: 'Ethnocentrisme', definition: 'Tendance à juger les autres cultures selon les seuls critères de la sienne.' },
      { term: 'Essai', definition: 'Genre en prose où l’auteur expose librement ses réflexions personnelles.' },
      { term: 'Scepticisme', definition: 'Attitude critique refusant les affirmations dogmatiques non vérifiées.' }
    ]
  }
];
