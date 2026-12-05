export const LESSONS_TLE_PHILO_PART2 = [
  {
    id: 'tle-philo-10-emergence-pensee-scientifique',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'L’émergence de la pensée scientifique',
    subtitle: 'Rupture épistémologique, révolution galiléenne et méthode expérimentale',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Comprendre la notion d’obstacle et de rupture épistémologique (Gaston Bachelard)',
      'Expliquer la révolution scientifique moderne (mathématisation et expérimentation)',
      'Distinguer loi des trois états (Comte) et démarche hypothético-déductive'
    ],
    memo: [
      'La science moderne naît au XVIIe siècle (Galilée, Descartes, Newton) par la mathématisation de la nature et l’expérimentation. Selon Bachelard, la connaissance scientifique se construit « contre » l’opinion première et les obstacles épistémologiques.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-10-1',
        title: '1. Rupture avec le sens commun et révolution galiléenne',
        paragraphs: [
          'L’expérience immédiate trompe (le Soleil semble tourner autour de la Terre). Gaston Bachelard montre que « l’opinion pense mal ; elle ne pense pas » : la science exige une rupture épistémologique pour surmonter les préjugés sensibles (obstacles épistémologiques).',
          'Avec Galilée (« le grand livre de la nature est écrit en langage mathématique »), la physique passe d’une description qualitative (Aristote) à des lois mathématiques quantitatives vérifiées par l’expérience construite.'
        ],
        table: {
          headers: ['Étape de la méthode expérimentale (Claude Bernard)', 'Contenu'],
          rows: [
            ['1. Observation (O)', 'Fait précis qui pose un problème ou contredit une attente'],
            ['2. Hypothèse (H)', 'Explication provisoire et rationnelle formulée par le chercheur'],
            ['3. Expérimentation (E)', 'Protocole actif et contrôlé pour tester les conséquences de H'],
            ['4. Interprétation / Loi', 'Validation provisoire ou réfutation (rectification) de l’hypothèse']
          ]
        }
      },
      {
        id: 'sec-tle-philo-10-2',
        title: '2. Falsifiabilité et progrès scientifique',
        paragraphs: [
          'Karl Popper montre qu’une théorie est scientifique non parce qu’elle est « absolument prouvée », mais parce qu’elle est réfutable (falsifiable) par un test empirique possible. Le progrès scientifique procède par rectifications successives.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Bachelard : la vérité rectifiée',
          body: '« La science se forme en réformant ses propres erreurs » : une théorie scientifique reste ouverte à la révision.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-10-1',
        title: 'Exercice 1 : Obstacle épistémologique',
        statement: 'Donnez un exemple d’illusion du sens commun que la science a dû surmonter.',
        solution: 'Le géocentrisme (impression que le Soleil tourne autour d’une Terre immobile) ou l’idée que les corps lourds tombent toujours plus vite que les légers dans le vide.'
      },
      {
        id: 'ex-tle-philo-10-2',
        title: 'Exercice 2 : Critère de Popper',
        statement: 'Pourquoi l’astrologie n’est-elle pas une science selon le critère de réfutabilité de Karl Popper ?',
        solution: 'Ses prédictions sont formulées de manière si vague qu’aucune observation précise ne peut jamais les réfuter.'
      },
      {
        id: 'ex-tle-philo-10-3',
        title: 'Exercice 3 : Loi des trois états (Comte)',
        statement: 'Citez les trois états de l’esprit humain selon Auguste Comte.',
        solution: 'État théologique (dieux), état métaphysique (entités abstraites) et état positif (lois scientifiques fondées sur les faits).'
      }
    ],
    quiz: [
      {
        question: 'Quel épistémologue affirme que la science se construit par « rupture épistémologique » avec l’opinion ?',
        options: ['Gaston Bachelard', 'Platon', 'Hobbes', 'Rousseau'],
        correctIndex: 0,
        explanation: 'Bachelard développe cette thèse dans La Formation de l’esprit scientifique.'
      },
      {
        question: 'Selon Karl Popper, le critère de scientificité d’une théorie est sa :',
        options: ['Popularité', 'Réfutabilité (falsifiabilité)', 'Ancienneté religieuse', 'Simplicité littéraire'],
        correctIndex: 1,
        explanation: 'Une théorie scientifique doit pouvoir être mise à l’épreuve et éventuellement réfutée par l’expérience.'
      },
      {
        question: 'Pour Galilée, le grand livre de la nature est écrit en langage :',
        options: ['Mythologique', 'Mathématique', 'Poétique uniquement', 'Juridique'],
        correctIndex: 1,
        explanation: 'La mathématisation du réel fonde la physique moderne.'
      },
      {
        question: 'Dans le sigle OHERIC (méthode expérimentale), la lettre H désigne :',
        options: ['L’hérédité', 'L’hypothèse formulée par le chercheur', 'L’histoire', 'L’habitude'],
        correctIndex: 1,
        explanation: 'Observation → Hypothèse → Expérience → Résultats → Interprétation → Conclusion.'
      }
    ],
    lexicon: [
      { term: 'Obstacle épistémologique', definition: 'Préjugé, habitude mentale ou évidence sensible qui freine la connaissance scientifique (Bachelard).' },
      { term: 'Réfutabilité', definition: 'Possibilité de concevoir une expérience capable de contredire un énoncé scientifique (Popper).' }
    ]
  },
  {
    id: 'tle-philo-11-differents-types-sciences',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Les différents types de sciences',
    subtitle: 'Sciences formelles, sciences de la nature et sciences humaines',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Classer les sciences selon leur objet et leur méthode (formelles, expérimentales, humaines)',
      'Distinguer démonstration logico-mathématique et vérification empirique',
      'Comprendre la spécificité des sciences humaines : expliquer vs comprendre (Dilthey)'
    ],
    memo: [
      'Sciences formelles (maths, logique) = cohérence déductive à partir d’axiomes. Sciences de la nature (physique, biologie) = lois vérifiées par l’expérience. Sciences humaines (histoire, sociologie, psychologie) = compréhension d’un sujet humain porteur de sens et de liberté.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-11-1',
        title: '1. Classification des sciences',
        paragraphs: [
          'Toutes les sciences ne procèdent pas de la même façon : les mathématiques démontrent des théorèmes sur des objets idéaux sans recourir au laboratoire, tandis que la physique ou la biologie confrontent leurs hypothèses au réel matériel.'
        ],
        table: {
          headers: ['Famille de sciences', 'Disciplines', 'Critère de vérité / Méthode'],
          rows: [
            ['Sciences logico-formelles', 'Mathématiques, logique', 'Cohérence interne et démonstration déductive à partir d’axiomes'],
            ['Sciences de la nature (empirico-formelles)', 'Physique, chimie, biologie, géologie', 'Lois causales + expérimentation et observation'],
            ['Sciences humaines et sociales', 'Histoire, sociologie, psychologie, économie', 'Explication statistique ET compréhension du sens (Dilthey, Weber)']
          ]
        }
      },
      {
        id: 'sec-tle-philo-11-2',
        title: '2. Le statut délicat des sciences humaines',
        paragraphs: [
          'En sciences humaines, le chercheur est lui-même un être humain qui étudie d’autres hommes : l’expérimentation est souvent impossible moralement ou matériellement, et l’objet étudié possède liberté, conscience et histoire. Wilhelm Dilthey résume : « Nous expliquons la nature, nous comprenons la vie psychique. »'
        ],
        callouts: [{
          type: 'definition',
          title: 'Expliquer vs Comprendre',
          body: 'Expliquer relie un phénomène physique à ses causes objectives ; comprendre saisit les intentions, valeurs et significations d’une conduite humaine.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-11-1',
        title: 'Exercice 1 : Vérité mathématique vs vérité physique',
        statement: 'Pourquoi ne peut-on pas « vérifier » le théorème de Pythagore uniquement en mesurant des triangles au rapporteur et à la règle ?',
        solution: 'Les mesures matérielles sont toujours approximatives ; seule une démonstration déductive universelle prouve un théorème mathématique.'
      },
      {
        id: 'ex-tle-philo-11-2',
        title: 'Exercice 2 : Difficulté de l’objectivité en histoire',
        statement: 'Quel défi particulier rencontre l’historien ou le sociologue par rapport au chimiste ?',
        solution: 'L’implication personnelle et culturelle du chercheur dans la société qu’il étudie, et l’impossibilité de reproduire à l’identique un événement historique en laboratoire.'
      },
      {
        id: 'ex-tle-philo-11-3',
        title: 'Exercice 3 : Complémentarité',
        statement: 'Montrez que mathématiques et physique collaborent étroitement sans se confondre.',
        solution: 'Les mathématiques fournissent le langage et les modèles rigoureux à la physique, qui les confronte ensuite à l’expérience.'
      }
    ],
    quiz: [
      {
        question: 'Les mathématiques relèvent de la catégorie des :',
        options: ['Sciences de la nature', 'Sciences logico-formelles', 'Sciences humaines', 'Techniques artisanales'],
        correctIndex: 1,
        explanation: 'Elles étudient des objets abstraits par déduction à partir d’axiomes.'
      },
      {
        question: 'Selon Wilhelm Dilthey, les sciences humaines visent avant tout à :',
        options: ['Comprendre le sens des conduites humaines', 'Éliminer toute conscience', 'Ignorer l’histoire', 'Mesurer la masse des atomes'],
        correctIndex: 0,
        explanation: '« Nous expliquons la nature, nous comprenons la vie psychique. »'
      },
      {
        question: 'Un axiome en mathématiques est :',
        options: [
          'Un résultat d’expérience chimique',
          'Une proposition première admise sans démonstration pour fonder un système déductif',
          'Une erreur de calcul',
          'Une opinion populaire'
        ],
        correctIndex: 1,
        explanation: 'Exemples : les postulats d’Euclide.'
      },
      {
        question: 'Pourquoi l’expérimentation directe est-elle limitée en histoire ou en sociologie ?',
        options: [
          'Les faits humains sont singuliers, irréversibles et impliquent des sujets libres',
          'Les historiens refusent les livres',
          'Il n’y a aucune archive',
          'Les humains n’ont pas de langage'
        ],
        correctIndex: 0,
        explanation: 'On ne peut pas rejouer la Première Guerre mondiale en éprouvette.'
      }
    ],
    lexicon: [
      { term: 'Axiome', definition: 'Proposition première posée comme point de départ d’une théorie déductive, non démontrée dans ce système.' },
      { term: 'Empirique', definition: 'Qui repose sur l’observation et l’expérience sensible.' }
    ]
  },
  {
    id: 'tle-philo-12-science-technique',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Science et technique',
    subtitle: 'Savoir désintéressé, technoscience et principe responsabilité',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer la science (recherche du vrai) de la technique (recherche de l’utile et de l’efficace)',
      'Analyser l’alliance moderne des deux : la technoscience et le projet cartésien',
      'Évaluer les risques écologiques et éthiques (Hans Jonas, principe responsabilité)'
    ],
    memo: [
      'La technique précède la science et vise l’efficacité pratique ; la science vise la connaissance vraie. Leur fusion contemporaine (technoscience) réalise le rêve de Descartes (« maîtres et possesseurs de la nature »), mais exige l’éthique de responsabilité (Hans Jonas).'
    ],
    sections: [
      {
        id: 'sec-tle-philo-12-1',
        title: '1. De la distinction à la technoscience',
        paragraphs: [
          'Historiquement, l’outil et la technique (taille de la pierre, agriculture, forge) précèdent de loin la science théorique. Aujourd’hui, science et technique forment une boucle indissociable : la recherche scientifique dépend d’instruments ultra-techniques (télescopes, accélérateurs), et les techniques modernes découlent directement de théories scientifiques (électricité, nucléaire, informatique).',
          'Descartes assignait déjà à la science moderne un but pratique : nous rendre « comme maîtres et possesseurs de la nature » (médecine, allègement du travail).'
        ]
      },
      {
        id: 'sec-tle-philo-12-2',
        title: '2. Ambivalence et éthique de responsabilité',
        paragraphs: [
          'La technique libère l’homme de nombreuses servitudes, mais crée aussi de nouveaux dangers (armes nucléaires, pollution, réchauffement climatique, aliénation numérique). Contre la fuite en avant technocratique, Hans Jonas formule le Principe Responsabilité : « Agis de façon que les effets de ton action soient compatibles avec la permanence d’une vie authentiquement humaine sur Terre. »'
        ],
        callouts: [{
          type: 'attention',
          title: 'Principe Responsabilité (Jonas)',
          body: 'Notre pouvoir technique excède désormais notre capacité de prévision : nous sommes responsables envers les générations futures et la biosphère.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-12-1',
        title: 'Exercice 1 : Science vs Technique',
        statement: 'Montrez par un exemple historique qu’une technique a parfois fonctionné efficacement avant d’être expliquée scientifiquement.',
        solution: 'La machine à vapeur ou la fermentation du pain/vin ont été maîtrisées empiriquement avant la thermodynamique ou la microbiologie de Pasteur.'
      },
      {
        id: 'ex-tle-philo-12-2',
        title: 'Exercice 2 : Projet cartésien',
        statement: 'Pourquoi Descartes écrit-il « comme maîtres et possesseurs de la nature » (et non maîtres absolus) ?',
        solution: 'L’homme ne crée pas les lois naturelles ; il ne peut commander à la nature qu’en connaissant et respectant ses lois (Bacon).'
      },
      {
        id: 'ex-tle-philo-12-3',
        title: 'Exercice 3 : Éthique et technoscience',
        statement: 'Expliquez pourquoi le progrès technique ne garantit pas automatiquement le progrès moral.',
        solution: 'Un même savoir-faire technique (nucléaire, chimie, IA) peut servir à soigner/libérer ou à détruire/surveiller selon les fins choisies.'
      }
    ],
    quiz: [
      {
        question: 'Quel philosophe formule le « Principe Responsabilité » face aux périls écologiques et technologiques ?',
        options: ['René Descartes', 'Hans Jonas', 'Aristote', 'Karl Marx'],
        correctIndex: 1,
        explanation: 'Hans Jonas publie Le Principe Responsabilité en 1979.'
      },
      {
        question: 'La visée première de la science fondamentale est ______, tandis que celle de la technique est ______ :',
        options: [
          'Le profit financier / la poésie',
          'La connaissance vraie / l’utilité et l’efficacité pratique',
          'La magie / la religion',
          'L’art / la morale'
        ],
        correctIndex: 1,
        explanation: 'Savoir théorique (vrai) vs savoir-faire opératoire (utile).'
      },
      {
        question: 'La formule « On ne commande à la nature qu’en lui obéissant » est de :',
        options: ['Francis Bacon', 'Platon', 'Freud', 'Sartre'],
        correctIndex: 0,
        explanation: 'Bacon montre que la puissance technique suppose la connaissance des lois naturelles.'
      },
      {
        question: 'On appelle « technoscience » :',
        options: [
          'Le rejet de toute technologie',
          'L’imbrication étroite contemporaine entre recherche scientifique et innovation technique',
          'L’artisanat préhistorique',
          'L’étude des mythes anciens'
        ],
        correctIndex: 1,
        explanation: 'Science et technique se nourrissent mutuellement en permanence.'
      }
    ],
    lexicon: [
      { term: 'Technoscience', definition: 'Complexe contemporain où recherche scientifique fondamentale et applications techniques sont indissociables.' },
      { term: 'Principe responsabilité', definition: 'Impératif éthique (Hans Jonas) exigeant de préserver les conditions d’une vie humaine durable pour les générations futures.' }
    ]
  },
  {
    id: 'tle-philo-13-representation-artistique',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'La représentation artistique',
    subtitle: 'Imitation (mimésis), création originale, génie et jugement de goût',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Discuter la conception de l’art comme imitation de la nature (Platon, Aristote)',
      'Expliquer l’originalité créatrice de l’artiste et le génie selon Kant',
      'Distinguer le beau (désintéressé et universel chez Kant) de l’agréable et de l’utile'
    ],
    memo: [
      'L’art n’est pas une copie mécanique du réel : même figuratif, il transfigure la réalité par un style. Pour Kant, le beau est « ce qui plaît universellement sans concept », à la différence de l’agréable purement subjectif.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-13-1',
        title: '1. L’art est-il imitation ou création ?',
        paragraphs: [
          'Platon critique l’art comme « imitation d’une imitation » (copie du monde sensible, lui-même copie des Idées), donc éloigné de la vérité. Aristote réhabilite la mimésis comme représentation créatrice source de connaissance et de purification des passions (catharsis).',
          'Avec l’art moderne (impressionnisme, cubisme, art abstrait, masques africains stylisés), l’artiste ne copie pas le visible : « L’art ne reproduit pas le visible, il rend visible » (Paul Klee).'
        ]
      },
      {
        id: 'sec-tle-philo-13-2',
        title: '2. Le génie et le jugement de goût (Kant)',
        paragraphs: [
          'Kant distingue le simple artisan (qui applique des règles connues pour un objet utile) de l’artiste de génie, qui donne ses règles à l’art par une originalité exemplaire. Le jugement esthétique (« c’est beau ») est désintéressé (sans désir de possession) et prétend à l’universalité, sans pouvoir être prouvé par un concept mathématique.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Beau vs Agréable',
          body: 'Dire « j’aime ce plat » exprime l’agréable (goût personnel). Dire « ce poème ou ce masque est beau » invite chacun à partager ce jugement.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-13-1',
        title: 'Exercice 1 : Photographie et peinture',
        statement: 'Pourquoi l’invention de la photographie n’a-t-elle pas rendu la peinture inutile ?',
        solution: 'Parce que la peinture ne vise pas seulement la copie exacte des apparences, mais l’interprétation, l’émotion, la lumière et la création de formes nouvelles.'
      },
      {
        id: 'ex-tle-philo-13-2',
        title: 'Exercice 2 : L’art africain et le cubisme',
        statement: 'Que montre l’influence des masques et sculptures négro-africains sur Picasso et l’art moderne ?',
        solution: 'Elle montre que la stylisation géométrique et symbolique exprime une force spirituelle et esthétique bien plus riche que le réalisme académique.'
      },
      {
        id: 'ex-tle-philo-13-3',
        title: 'Exercice 3 : Beauté désintéressée',
        statement: 'Expliquez pourquoi la contemplation esthétique selon Kant est dite « désintéressée ».',
        solution: 'On admire l’œuvre pour sa forme et l’harmonie qu’elle suscite, sans chercher à la consommer, la posséder ou l’utiliser matériellement.'
      }
    ],
    quiz: [
      {
        question: 'Quel philosophe dévalorise l’art pictural comme « imitation d’une imitation » ?',
        options: ['Platon', 'Kant', 'Hegel', 'Nietzsche'],
        correctIndex: 0,
        explanation: 'Dans La République (Livre X), Platon place l’artiste à trois degrés de la vérité.'
      },
      {
        question: 'Pour Emmanuel Kant, le beau est :',
        options: [
          'Ce qui coûte très cher',
          'Ce qui plaît universellement sans concept (satisfaction désintéressée)',
          'Ce qui sert à couper du bois',
          'Une équation algébrique'
        ],
        correctIndex: 1,
        explanation: 'Définition célèbre de la Critique de la faculté de juger.'
      },
      {
        question: 'Chez Aristote, la purification des passions provoquée par la tragédie s’appelle :',
        options: ['La mimésis', 'La catharsis', 'La doxa', 'L’aporie'],
        correctIndex: 1,
        explanation: 'Terreur et pitié sont épurées chez le spectateur.'
      },
      {
        question: '« L’art ne reproduit pas le visible ; il rend visible » est une formule du peintre :',
        options: ['Paul Klee', 'Descartes', 'Karl Marx', 'Spinoza'],
        correctIndex: 0,
        explanation: 'L’art révèle des dimensions intérieures et formelles inédites du réel.'
      }
    ],
    lexicon: [
      { term: 'Mimésis', definition: 'Terme grec désignant l’imitation ou la représentation artistique du réel.' },
      { term: 'Catharsis', definition: 'Purification des passions (pitié, terreur) opérée par le spectacle tragique selon Aristote.' }
    ]
  },
  {
    id: 'tle-philo-14-formes-fonctions-art',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Formes et fonctions de l’art',
    subtitle: 'Beaux-arts, arts africains, art engagé vs l’art pour l’art',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Connaître la classification des arts (Hegel : architecture, sculpture, peinture, musique, poésie)',
      'Distinguer la thèse de « l’art pour l’art » et celle de l’art engagé (Sartre, Senghor)',
      'Comprendre la fonction sociale, sacrée et libératrice de l’œuvre d’art'
    ],
    memo: [
      'Doit-on juger l’art par sa seule beauté formelle (« l’art pour l’art ») ou par son rôle social, spirituel et politique (art engagé) ? En Afrique noire, comme le souligne Senghor, l’art est traditionnellement fonctionnel, communautaire et chargé de rythme.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-14-1',
        title: '1. Classification et diversité des arts',
        paragraphs: [
          'Hegel classe les arts selon la spiritualisation progressive de la matière : architecture (pierre lourde), sculpture (forme corporelle), peinture (surface/couleur), musique (son immatériel dans le temps), poésie (parole et esprit). On y ajoute aujourd’hui le cinéma, la photographie et les arts numériques.'
        ],
        table: {
          headers: ['Thèse sur la fonction de l’art', 'Représentants', 'Argument principal'],
          rows: [
            ['L’art pour l’art (autonomie esthétique)', 'Théophile Gautier, Kant, Oscar Wilde', 'L’œuvre d’art a sa fin en elle-même ; elle ne doit servir ni propagande ni morale utilitaire'],
            ['L’art engagé / fonctionnel', 'Jean-Paul Sartre, Bertolt Brecht, L. S. Senghor', 'L’art éveille les consciences, soude la communauté, combat l’oppression et célèbre la vie']
          ]
        }
      },
      {
        id: 'sec-tle-philo-14-2',
        title: '2. L’esthétique négro-africaine et la fonction sociale',
        paragraphs: [
          'Dans l’esthétique négro-africaine analysée par Léopold Sédar Senghor, masque, chant des griots, danse et sculpture ne sont pas coupés de la vie : ils accompagnent les rites, la transmission de la mémoire et le travail, unissant beauté formelle (rythme, symétrie) et efficacité symbolique.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Sartre et la littérature engagée',
          body: 'Pour Sartre (Qu’est-ce que la littérature ?), écrire c’est agir : l’écrivain révèle le monde et invite la liberté du lecteur à le transformer.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-14-1',
        title: 'Exercice 1 : L’art pour l’art vs engagement',
        statement: 'Quel risque court un art purement engagé s’il oublie la recherche esthétique ?',
        solution: 'Il risque de se réduire à de la propagande ou à un simple slogan politique sans valeur artistique durable.'
      },
      {
        id: 'ex-tle-philo-14-2',
        title: 'Exercice 2 : Art et vérité chez Hegel',
        statement: 'Que signifie l’affirmation de Hegel : « L’art est la manifestation sensible de l’Idée » ?',
        solution: 'L’œuvre d’art exprime des vérités spirituelles et humaines profondes à travers une forme sensible (pierre, couleur, son).'
      },
      {
        id: 'ex-tle-philo-14-3',
        title: 'Exercice 3 : Masque et griot',
        statement: 'Montrez que dans la tradition ouest-africaine, l’art du griot (kora, chant généalogique) unit esthétique et utilité sociale.',
        solution: 'Il charme par le rythme et la poésie tout en conservant la mémoire historique, en apaisant les conflits et en éduquant les générations.'
      }
    ],
    quiz: [
      {
        question: 'Selon la doctrine de « l’art pour l’art » :',
        options: [
          'L’art doit obéir aux partis politiques',
          'L’art n’a d’autre but que la beauté esthétique elle-même',
          'L’art doit être vendu au poids',
          'Seule la musique existe'
        ],
        correctIndex: 1,
        explanation: 'Théophile Gautier refuse de soumettre l’art à une utilité morale ou politique.'
      },
      {
        question: 'Dans la hiérarchie des arts de Hegel, quel art est le plus spirituel et le moins lié à la matière lourde ?',
        options: ['L’architecture', 'La poésie', 'La sculpture', 'La poterie'],
        correctIndex: 1,
        explanation: 'La poésie utilise le langage et l’imagination libre de la pesanteur matérielle.'
      },
      {
        question: 'Pour Senghor, l’élément structurant majeur de l’art négro-africain est :',
        options: ['L’absence de son', 'Le rythme et la participation communautaire', 'L’isolement en musée uniquement', 'La copie photographique'],
        correctIndex: 1,
        explanation: 'Le rythme donne vie, unité et force expressive à la sculpture, à la musique et au poème.'
      },
      {
        question: 'Quel philosophe français a défendu la littérature engagée après 1945 ?',
        options: ['Jean-Paul Sartre', 'René Descartes', 'Théophile Gautier', 'Platon'],
        correctIndex: 0,
        explanation: '« L’écrivain est en situation dans son époque : chaque parole a des retentissements. »'
      }
    ],
    lexicon: [
      { term: 'Art engagé', definition: 'Création artistique qui prend parti sur les enjeux politiques, sociaux ou moraux de son temps.' },
      { term: 'Esthétique', definition: 'Branche de la philosophie étudiant le beau, l’art et le jugement de goût.' }
    ]
  },
  {
    id: 'tle-philo-15-descartes-discours',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Œuvre : Descartes, Discours de la méthode',
    subtitle: 'Les quatre règles de la méthode, doute hyperbolique, cogito et morale provisoire',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Connaître la structure en six parties du Discours de la méthode (1637)',
      'Maîtriser les quatre préceptes de la méthode (évidence, analyse, synthèse, dénombrement)',
      'Expliquer le doute méthodique, le Cogito et la morale par provision'
    ],
    memo: [
      'Publié en 1637 en français, le Discours de la méthode expose la méthode rationnelle (4 règles), la morale provisoire (3e partie), le doute et le « Je pense, donc je suis » (4e partie), et le projet de maîtrise de la nature (6e partie).'
    ],
    sections: [
      {
        id: 'sec-tle-philo-15-1',
        title: '1. Les quatre règles de la méthode (2e partie)',
        paragraphs: [
          'Descartes constate que « le bon sens (la raison) est la chose du monde la mieux partagée », mais qu’il faut une méthode sûre pour bien conduire sa raison.'
        ],
        table: {
          headers: ['Règle', 'Principe exact'],
          rows: [
            ['1. Évidence', 'Ne recevoir aucune chose pour vraie sans la connaître évidemment (claire et distincte, sans précipitation ni prévention)'],
            ['2. Analyse', 'Diviser chaque difficulté en autant de parcelles qu’il se peut pour mieux la résoudre'],
            ['3. Synthèse (ordre)', 'Conduire par ordre ses pensées, des objets les plus simples aux plus complexes'],
            ['4. Dénombrement', 'Faire des revues si générales et des dénombrements si entiers qu’on soit assuré de ne rien omettre']
          ]
        }
      },
      {
        id: 'sec-tle-philo-15-2',
        title: '2. Doute, Cogito et morale par provision',
        paragraphs: [
          'En attendant de refonder le savoir par le doute méthodique, la 3e partie fixe une morale provisoire (obéir aux lois et coutumes de son pays, être ferme dans ses résolutions, se vaincre plutôt que la fortune). Dans la 4e partie, doutant des sens, du raisonnement et même de la réalité du corps, Descartes découvre une certitude inébranlable : « Je pense, donc je suis » (Cogito), d’où il déduit la distinction âme/corps et l’existence de Dieu vérace.'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Doute méthodique ≠ Scepticisme',
          body: 'Les sceptiques doutent pour douter ; Descartes doute provisoirement et volontairement pour atteindre une vérité indubitable.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-15-1',
        title: 'Exercice 1 : Précipitation et prévention',
        statement: 'Dans la première règle (évidence), que signifient « précipitation » et « prévention » ?',
        solution: 'Précipitation = juger trop vite sans examen suffisant ; prévention = s’en tenir aux préjugés reçus d’autrui ou de l’enfance.'
      },
      {
        id: 'ex-tle-philo-15-2',
        title: 'Exercice 2 : Le Cogito',
        statement: 'Pourquoi même un malin génie qui me tromperait toujours ne peut-il m’empêcher d’être certain que « je suis » ?',
        solution: 'Pour être trompé, il faut nécessairement que je pense, et si je pense, j’existe au moins en tant que chose pensante.'
      },
      {
        id: 'ex-tle-philo-15-3',
        title: 'Exercice 3 : Morale provisoire',
        statement: 'Pourquoi Descartes adopte-t-il une morale « par provision » avant d’avoir achevé sa science ?',
        solution: 'Parce que la vie pratique exige d’agir sans attendre la certitude théorique absolue (« les actions de la vie ne souffrent aucun délai »).'
      }
    ],
    quiz: [
      {
        question: 'En quelle année et dans quelle langue Descartes publie-t-il le Discours de la méthode ?',
        options: ['En 1637 en français', 'En 1789 en latin', 'En 1515 en grec', 'En 1848 en allemand'],
        correctIndex: 0,
        explanation: 'Descartes choisit le français afin d’être lu par tous ceux qui usent de leur raison naturelle.'
      },
      {
        question: 'Quelle est la deuxième règle de la méthode cartésienne ?',
        options: ['L’évidence', 'L’analyse (diviser la difficulté)', 'Le doute religieux', 'L’intuition sensible'],
        correctIndex: 1,
        explanation: 'Évidence → Analyse → Synthèse → Dénombrement.'
      },
      {
        question: 'Dans le « Je pense, donc je suis », Descartes se découvre essentiellement comme :',
        options: ['Un corps matériel immortel', 'Une substance pensante (res cogitans)', 'Une machine mécanique', 'Une illusion'],
        correctIndex: 1,
        explanation: 'La pensée est le seul attribut inséparable de mon existence lors du doute.'
      },
      {
        question: 'Le doute cartésien se distingue du scepticisme car il est :',
        options: ['Méthodique, volontaire et provisoire', 'Définitif et désespéré', 'Involontaire', 'Limité aux mathématiques'],
        correctIndex: 0,
        explanation: 'Il sert d’outil de tri pour trouver le roc de la certitude.'
      }
    ],
    lexicon: [
      { term: 'Cogito', definition: '« Je pense, donc je suis » : première certitude métaphysique découverte par Descartes.' },
      { term: 'Idée claire et distincte', definition: 'Idée présente manifestement à l’esprit attentif (claire) et séparée de toute autre sans confusion (distincte).' }
    ]
  },
  {
    id: 'tle-philo-16-platon-menon',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Œuvre : Platon, Ménon',
    subtitle: 'La vertu peut-elle s’enseigner ? Maïeutique, aporie et réminiscence (Série L)',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Résumer la problématique centrale du dialogue Ménon (définir la vertu)',
      'Expliquer l’aporie socratique (comparaison avec le poisson-torpille)',
      'Comprendre la théorie de la réminiscence illustrée par l’esclave et le carré double'
    ],
    memo: [
      'Dans le Ménon, Socrate montre qu’on ne peut savoir si la vertu s’enseigne sans savoir d’abord ce qu’elle est en soi (essence). Bloqué dans l’aporie, le dialogue introduit la réminiscence (apprendre, c’est se ressouvenir) via l’expérience géométrique avec le jeune esclave.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-16-1',
        title: '1. Quête de l’essence et aporie socratique',
        paragraphs: [
          'Ménon demande d’emblée à Socrate si la vertu s’enseigne ou s’acquiert par la nature. Socrate refuse de répondre avant d’avoir défini l’essence universelle (l’eidos) de la vertu, critiquant les énumérations d’exemples (vertu de l’homme, de la femme, de l’enfant).',
          'Ses réfutations plongent Ménon dans la perplexité (l’aporie) : Ménon le compare à un poisson-torpille qui engourdit ses interlocuteurs.'
        ]
      },
      {
        id: 'sec-tle-philo-16-2',
        title: '2. Paradoxe de Ménon, réminiscence et opinion droite',
        paragraphs: [
          'Ménon objecte : comment chercher ce qu’on ne connaît pas du tout ? Socrate répond par la théorie de la réminiscence : l’âme immortelle porte en elle la vérité. En interrogeant un jeune esclave sans instruction (maïeutique), Socrate lui fait découvrir par lui-même que la diagonale du carré initial donne le côté du carré d’aire double.',
          'Enfin, Platon distingue la science (stabilisée par la raison des causes) de l’opinion droite (vraie par hasard, fugace comme les statues de Dédale).'
        ],
        callouts: [{
          type: 'retenir',
          title: 'Maïeutique',
          body: 'Art socratique d’accoucher les esprits par le questionnement, sans imposer de dogme tout fait.'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-16-1',
        title: 'Exercice 1 : L’essence contre l’exemple',
        statement: 'Pourquoi Socrate rejette-t-il la première réponse de Ménon qui énumère plusieurs vertus particulières (« un essaim de vertus ») ?',
        solution: 'Donner des exemples particuliers ne dit pas quel est le caractère commun (l’essence) qui fait que toutes ces conduites sont vertueuses.'
      },
      {
        id: 'ex-tle-philo-16-2',
        title: 'Exercice 2 : Le problème du carré double',
        statement: 'Quelle erreur spontanée commet d’abord le jeune esclave pour doubler l’aire d’un carré de côté 2, et comment trouve-t-il la vraie solution ?',
        solution: 'Il croit d’abord qu’il faut doubler le côté (4 × 4 = 16, quadruple !), puis par le questionnement de Socrate il découvre que le côté cherché est la diagonale du carré initial (aire 8).'
      },
      {
        id: 'ex-tle-philo-16-3',
        title: 'Exercice 3 : Science vs Opinion droite',
        statement: 'En quoi la science est-elle supérieure à l’opinion droite selon la fin du Ménon ?',
        solution: 'L’opinion droite guide parfois bien dans l’instant mais s’enfuit car elle ignore ses raisons ; la science est solidement attachée par un raisonnement causal.'
      }
    ],
    quiz: [
      {
        question: 'Quelle question ouvre le dialogue Ménon de Platon ?',
        options: [
          'La Terre est-elle ronde ?',
          'La vertu peut-elle s’enseigner ?',
          'Qu’est-ce que l’État idéal ?',
          'Le beau est-il utile ?'
        ],
        correctIndex: 1,
        explanation: 'Ménon demande si la vertu s’enseigne, s’acquiert par l’exercice ou est innée.'
      },
      {
        question: 'À quel animal marin Ménon compare-t-il Socrate parce qu’il engourdit l’esprit de ses interlocuteurs ?',
        options: ['Le dauphin', 'Le poisson-torpille', 'La baleine', 'Le requin'],
        correctIndex: 1,
        explanation: 'L’elenchos (réfutation) plonge l’interlocuteur dans la perplexité (aporie).'
      },
      {
        question: 'Dans le Ménon, l’épisode du jeune esclave qui résout le problème du doublement du carré illustre :',
        options: ['La théorie de la réminiscence et la maïeutique', 'La relativité restreinte', 'La démocratie athénienne', 'Le contrat social'],
        correctIndex: 0,
        explanation: 'Apprendre, c’est retrouver en soi une vérité rationnelle par le questionnement.'
      },
      {
        question: 'L’état d’embarras logique où aucune issue ne semble d’abord apparaître s’appelle :',
        options: ['L’aporie', 'La catharsis', 'L’eidos', 'L’utopie'],
        correctIndex: 0,
        explanation: 'A-poros signifie littéralement « sans passage / impasse ».'
      }
    ],
    lexicon: [
      { term: 'Réminiscence', definition: 'Thèse platonicienne selon laquelle apprendre consiste pour l’âme à se ressouvenir des vérités intelligibles.' },
      { term: 'Aporie', definition: 'Impasse rationnelle féconde qui oblige à dépasser les fausses certitudes.' }
    ]
  },
  {
    id: 'tle-philo-17-methodologie-bac',
    classId: 'terminale',
    subjectId: 'philosophie',
    series: 'L, S',
    title: 'Méthodologie du Bac : dissertation et commentaire de texte',
    subtitle: 'Problématiser, structurer un plan dialectique et expliquer un texte',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Construire une introduction de dissertation (accroche, définition, paradoxe/problématique, plan)',
      'Élaborer un plan progressif en 2 ou 3 parties (thèse, antithèse/limites, synthèse/dépassement)',
      'Rédiger un commentaire de texte philosophique rigoureux (thèse, structure logique, explication, critique)'
    ],
    memo: [
      'Au Bac, une dissertation réussie ne juxtapose pas de citations apprises : elle problématise la question posée et construit un raisonnement progressif. Le commentaire dégage la thèse, le plan logique du texte, explique les concepts et évalue l’intérêt et les limites du propos.'
    ],
    sections: [
      {
        id: 'sec-tle-philo-17-1',
        title: '1. La dissertation philosophique',
        paragraphs: [
          'L’erreur la plus fréquente est de répondre « oui » ou « non » tout de suite ou de réciter un cours sans lien avec la question précise. L’introduction doit faire surgir un problème réel : pourquoi la question mérite-t-elle d’être posée ? En quoi deux idées apparemment vraies s’opposent-elles ?'
        ],
        table: {
          headers: ['Épreuve', 'Introduction', 'Développement', 'Conclusion'],
          rows: [
            ['Dissertation', 'Amener le sujet + analyser les termes + formuler la problématique + annoncer le plan', '3 parties progressives (Thèse évidente → Limites/Objections → Dépassement nuancé) avec transitions', 'Bilan synthétique + réponse nette à la problématique'],
            ['Commentaire de texte', 'Thème, thèse de l’auteur, question implicite, structure en mouvements', 'Étude ordonnée (mouvement par mouvement) + discussion critique de la portée et des limites', 'Récapitulation de l’apport philosophique du texte']
          ]
        }
      },
      {
        id: 'sec-tle-philo-17-2',
        title: '2. Le commentaire de texte philosophique',
        paragraphs: [
          'Expliquer un texte consiste à rendre explicite ce que l’auteur dit de façon condensée : définir chaque concept clé, éclairer les connecteurs logiques (« car », « or », « toutefois »), puis engager un dialogue critique en convoquant d’autres philosophes pertinents.'
        ],
        callouts: [{
          type: 'attention',
          title: 'Éviter la paraphrase et le hors-texte',
          body: 'Ne répétez pas le texte avec des synonymes (paraphrase), et ne faites pas non plus une dissertation générale qui oublierait d’analyser les phrases du texte !'
        }]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-philo-17-1',
        title: 'Exercice 1 : Problématiser un sujet',
        statement: 'Proposez une problématique et un plan en 3 parties pour le sujet : « L’État est-il l’ennemi de la liberté individuelle ? »',
        solution: 'Problématique : Comment une institution dotée du monopole de la contrainte légale peut-elle être à la fois perçue comme une entrave et comme la condition même de nos libertés ? I. L’État comme contrainte apparente et risque d’oppression (anarchisme, Marx). II. L’État comme condition de sécurité et de liberté civile (Hobbes, Spinoza, loi de Rousseau). III. L’exigence de l’État de droit démocratique et de la vigilance citoyenne.'
      },
      {
        id: 'ex-tle-philo-17-2',
        title: 'Exercice 2 : Repérer la structure d’un texte',
        statement: 'Comment repérer les différents mouvements logiques d’un extrait philosophique ?',
        solution: 'En soulignant les connecteurs d’articulation (d’abord, mais, par conséquent, en effet) et en identifiant la progression : constat → objection → thèse → exemple.'
      },
      {
        id: 'ex-tle-philo-17-3',
        title: 'Exercice 3 : Rôle de la transition',
        statement: 'À quoi sert une phrase de transition entre la première et la deuxième partie d’une dissertation ?',
        solution: 'À dresser le bilan de la première partie et à montrer l’insuffisance ou la contradiction qui oblige à passer à la partie suivante.'
      }
    ],
    quiz: [
      {
        question: 'Quel est l’objectif principal de l’introduction d’une dissertation philosophique ?',
        options: [
          'Donner immédiatement la réponse définitive',
          'Faire apparaître un problème philosophique (problématique) et annoncer le plan',
          'Citer dix auteurs au hasard',
          'Résumer la biographie de Socrate'
        ],
        correctIndex: 1,
        explanation: 'Toute dissertation est une enquête autour d’une tension conceptuelle.'
      },
      {
        question: 'Dans un commentaire de texte philosophique, l’étude ordonnée doit :',
        options: [
          'Suivre la structure logique des mouvements du texte en expliquant concepts et arguments',
          'Ignorer le texte et réciter le cours',
          'Recopier le texte sans guillemets',
          'Se limiter à 5 lignes'
        ],
        correctIndex: 0,
        explanation: 'Il faut rester fidèle à la démarche de l’auteur avant d’en discuter la portée.'
      },
      {
        question: 'Un plan dialectique bien construit ne se contente pas d’opposer « Oui » puis « Non » ; sa troisième partie vise :',
        options: [
          'À répéter la première partie',
          'À dépasser l’opposition apparente en proposant une synthèse nuancée',
          'À changer de sujet',
          'À poser une question sans lien'
        ],
        correctIndex: 1,
        explanation: 'Le dépassement intègre les vérités partielles des deux premières parties.'
      },
      {
        question: 'Que doit contenir la conclusion d’une dissertation ?',
        options: [
          'De nouveaux exemples longs jamais évoqués',
          'Le bilan du parcours argumentatif et une réponse claire à la problématique initiale',
          'L’annonce du plan',
          'Une liste de définitions isolées'
        ],
        correctIndex: 1,
        explanation: 'La conclusion clôt rigoureusement le débat ouvert en introduction.'
      }
    ],
    lexicon: [
      { term: 'Problématique', definition: 'Question centrale articulant la contradiction ou la difficulté conceptuelle d’un sujet.' },
      { term: 'Transition', definition: 'Paragraphe charnière justifiant le passage d’une étape du raisonnement à la suivante.' }
    ]
  }
];
