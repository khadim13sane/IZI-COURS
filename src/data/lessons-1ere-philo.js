export const LESSONS_1ERE_PHILO = [
  {
    id: '1ere-philo-01-quest-ce-que-philosopher',
    classId: 'premiere',
    subjectId: 'philosophie',
    series: 'L & S',
    title: 'Qu’est-ce que philosopher ?',
    subtitle: 'Étonnement et rupture avec le sens commun, questions fondamentales (Kant) et débat sur la philosophie africaine.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer l’attitude philosophique (étonnement, doute, argumentation rationnelle) de l’opinion commune',
      'Connaître les grandes interrogations philosophiques (vérité, morale, espérance, condition humaine)',
      'Comprendre les enjeux du débat sur l’existence et les formes de la philosophie africaine'
    ],
    memo: [
      'Étymologie : philein (aimer) + sophia (sagesse/savoir) -> amour et quête de la sagesse, non possession dogmatique.',
      'Philosopher = passer de la doxa (opinion reçue, préjugés) au logos (raisonnement critique et argumenté).',
      'Questions de Kant : Que puis-je savoir ? Que dois-je faire ? Que m’est-il permis d’espérer ? Qu’est-ce que l’homme ?'
    ],
    sections: [
      {
        title: '1. Une démarche distincte du sens commun',
        body: [
          'Dans la vie quotidienne, nous acceptons sans examen des habitudes, des proverbes et des croyances reçues : c’est le sens commun ou l’opinion (la doxa). Philosopher commence par l’étonnement (Platon, Aristote) et le doute méthodique (Descartes) : refuser ce qui paraît évident pour en chercher le fondement rationnel.',
          'Contrairement au sophiste qui veut gagner un débat à tout prix, le philosophe cherche la vérité par le dialogue, la définition rigoureuse des concepts et la cohérence des arguments.'
        ],
        table: {
          headers: ['Attitude', 'Sens commun (Opinion)', 'Démarche philosophique'],
          rows: [
            ['Rapport au savoir', 'Certitudes immédiates, préjugés', 'Étonnement, remise en question, examen critique'],
            ['Méthode', 'Affirmations sans preuve, imitation', 'Problématisation, conceptualisation, argumentation'],
            ['Visée', 'Utilité pratique immédiate', 'Recherche de la vérité, du sens et de la sagesse']
          ]
        }
      },
      {
        title: '2. Les grandes interrogations philosophiques',
        body: [
          'Emmanuel Kant résume le champ de la philosophie en quatre questions : Que puis-je savoir ? (connaissance et vérité), Que dois-je faire ? (morale et politique), Que m’est-il permis d’espérer ? (sens de l’existence et religion), qui se ramènent toutes à : Qu’est-ce que l’homme ?'
        ]
      },
      {
        title: '3. L’idée d’une philosophie africaine',
        body: [
          'Au XXe siècle, la publication de La Philosophie bantoue (1945) par Placide Tempels a déclenché un débat fécond. Des penseurs africains comme Paulin Hountondji et Marcien Towa ont critiqué « l’ethnophilosophie » (qui réduit la philosophie à des mythes collectifs figés), rappelant que la philosophie africaine moderne est une réflexion critique, écrite et personnelle (Cheikh Anta Diop, Kwame Nkrumah, Kwasi Wiredu, Souleymane Bachir Diagne) dialoguant avec le patrimoine africain et l’universel.'
        ],
        callout: {
          type: 'info',
          title: 'Pythagore et le mot « philosophe »',
          text: 'Selon la tradition, Pythagore refusa le titre de « sage » (sophos), réservé aux dieux, pour se dire simplement « ami de la sagesse » (philosophos).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-philo-01-1',
        title: 'Exercice 1 : Opinion vs Philosophie',
        prompt: 'Montrez par un exemple concret (ex. la justice ou la liberté) la différence entre une opinion courante et une question philosophique.',
        solution: 'Opinion : « Être libre, c’est faire tout ce qui me plaît. » Question philosophique : « Faire tout ce qui me plaît ne risque-t-il pas de m’asservir à mes caprices ou de nuire à autrui ? La vraie liberté ne suppose-t-elle pas la loi et la maîtrise de soi ? »'
      },
      {
        id: 'ex-1ere-philo-01-2',
        title: 'Exercice 2 : L’ethnophilosophie',
        prompt: 'Pourquoi Paulin Hountondji critique-t-il l’ethnophilosophie ?',
        solution: 'Il reproche à l’ethnophilosophie de confondre une vision du monde collective implicite (proverbes, croyances) avec une véritable démarche philosophique critique, individuelle et argumentée.'
      },
      {
        id: 'ex-1ere-philo-01-3',
        title: 'Exercice 3 : Les quatre questions de Kant',
        prompt: 'À quelle question de Kant se rattache la morale ? Et la science ?',
        solution: 'Morale : « Que dois-je faire ? ». Science / connaissance : « Que puis-je savoir ? ».'
      }
    ],
    quiz: [
      {
        question: 'Que signifie littéralement le mot grec « philosophia » ?',
        options: ['Science exacte', 'Amour de la sagesse', 'Pouvoir politique', 'Croyance religieuse'],
        correctIndex: 1,
        explanation: 'Philein (aimer) + sophia (sagesse).'
      },
      {
        question: 'Selon Platon et Aristote, quel sentiment est à l’origine de la philosophie ?',
        options: ['La peur', 'L’étonnement', 'La paresse', 'La richesse'],
        correctIndex: 1,
        explanation: 'S’étonner devant ce qui paraît habituel pousse à chercher le pourquoi.'
      },
      {
        question: 'Quel philosophe résume la philosophie en 4 questions (« Que puis-je savoir ? Que dois-je faire ?... ») ?',
        options: ['Platon', 'Emmanuel Kant', 'Épicure', 'Héraclite'],
        correctIndex: 1,
        explanation: 'Kant formule ces quatre questions célèbres dans sa Logique.'
      },
      {
        question: 'Quel penseur béninois a critiqué l’« ethnophilosophie » pour défendre une philosophie africaine critique ?',
        options: ['Paulin Hountondji', 'Placide Tempels', 'Socrate', 'Descartes'],
        correctIndex: 0,
        explanation: 'Dans Sur la « philosophie africaine » (1976), Paulin Hountondji défend la rigueur critique.'
      }
    ],
    lexicon: [
      { term: 'Doxa', definition: 'Opinion commune, ensemble des croyances non critiquées.' },
      { term: 'Logos', definition: 'Raison, discours rationnel et argumenté.' },
      { term: 'Étonnement', definition: 'Questionnement inaugural devant ce qui cessait d’aller de soi.' },
      { term: 'Ethnophilosophie', definition: 'Approche assimilant la philosophie à une vision collective figée d’un peuple.' }
    ]
  },
  {
    id: '1ere-philo-02-apercu-quatre-domaines',
    classId: 'premiere',
    subjectId: 'philosophie',
    series: 'L & S',
    title: 'Aperçu des quatre domaines du programme',
    subtitle: 'Vie sociale et politique, épistémologie (sciences), esthétique (art) et anthropologie/existence.',
    duration: '2 h',
    difficulty: 'Facile',
    objectives: [
      'Identifier les quatre grands domaines de la réflexion philosophique au lycée sénégalais',
      'Associer à chaque domaine ses concepts centraux (État/justice, vérité/science, beau/art, liberté/culture)',
      'Comprendre les liens entre ces quatre domaines'
    ],
    memo: [
      '1. Vie sociale & pratique : liberté, devoir, justice, État, droit, travail, technique.',
      '2. Épistémologie : connaissance, vérité, raison, expérience, démonstration scientifique.',
      '3. Esthétique : art, beauté, création, imagination, perception.',
      '4. Anthropologie & existence : conscience, inconscient, culture, histoire, existence.'
    ],
    sections: [
      {
        title: '1. La réflexion philosophique et la vie sociale',
        body: [
          'L’homme vit en société (Aristote : « animal politique »). Ce domaine interroge les règles de la vie commune : qu’est-ce que la justice ? L’État garantit-il la liberté ou la restreint-il ? Le travail est-il une aliénation ou une libération ? Ces questions forment la philosophie morale et politique.'
        ],
        table: {
          headers: ['Domaine', 'Questions centrales', 'Notions clés'],
          rows: [
            ['Vie sociale & morale', 'Comment vivre ensemble justement ?', 'Liberté, devoir, justice, État, travail'],
            ['Épistémologie', 'Comment distinguer science et croyance ?', 'Vérité, raison, expérience, théorie, falsifiabilité'],
            ['Esthétique', 'Qu’est-ce qu’une œuvre d’art et le beau ?', 'Beau, art, technique, imagination, goût'],
            ['Anthropologie / Existence', 'Qu’est-ce qui définit l’être humain ?', 'Conscience, inconscient, langage, culture, temps']
          ]
        }
      },
      {
        title: '2. L’épistémologie et l’esthétique',
        body: [
          'L’épistémologie (philosophie des sciences) étudie la validité, les méthodes et les limites de la connaissance scientifique : comment prouve-t-on une loi physique ? Le progrès technique est-il toujours un progrès moral ?',
          'L’esthétique s’interroge sur l’art et le sentiment du beau : pourquoi une sculpture africaine ou une symphonie nous touchent-elles ? L’art imite-t-il la nature ou crée-t-il un monde nouveau ?'
        ]
      },
      {
        title: '3. L’unité de la réflexion',
        body: [
          'Ces quatre domaines communiquent sans cesse : la science pose des questions éthiques (bioéthique, intelligence artificielle), l’art exprime une culture et une politique, et la justice suppose de comprendre la nature humaine.'
        ],
        callout: {
          type: 'info',
          title: 'Préparation à la Terminale',
          text: 'En Première, vous posez les fondations historiques et méthodologiques de ces domaines que vous approfondirez en Terminale.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-philo-02-1',
        title: 'Exercice 1 : Classer les questions',
        prompt: 'Rattachez chaque question à son domaine : 1) Peut-on prouver toutes les vérités scientifiques ? 2) Faut-il désobéir à une loi injuste ? 3) Une œuvre d’art doit-elle être belle ?',
        solution: '1) Épistémologie. 2) Philosophie politique / morale (vie sociale). 3) Esthétique.'
      },
      {
        id: 'ex-1ere-philo-02-2',
        title: 'Exercice 2 : Définir l’épistémologie',
        prompt: 'Expliquez en deux phrases ce qu’étudie l’épistémologie.',
        solution: 'L’épistémologie est la réflexion critique sur la connaissance scientifique : elle examine comment les sciences construisent leurs théories, valident leurs preuves et fixent leurs limites.'
      },
      {
        id: 'ex-1ere-philo-02-3',
        title: 'Exercice 3 : Art et Technique',
        prompt: 'Quelle différence y a-t-il entre l’objet utile produit par un artisan (technique) et une œuvre d’art ?',
        solution: 'L’objet technique répond à un besoin utilitaire précis, alors que l’œuvre d’art vise d’abord une émotion esthétique désintéressée et une expression symbolique.'
      }
    ],
    quiz: [
      {
        question: 'Quel domaine de la philosophie étudie les méthodes et la valeur des sciences ?',
        options: ['L’esthétique', 'L’épistémologie', 'La morale', 'La rhétorique'],
        correctIndex: 1,
        explanation: 'Épistémè (science/savoir) + logos (discours) = étude critique des sciences.'
      },
      {
        question: 'Quel domaine s’intéresse au beau, au goût et à la création artistique ?',
        options: ['L’épistémologie', 'L’esthétique', 'La logique formelle', 'L’économie politique'],
        correctIndex: 1,
        explanation: 'L’esthétique est la philosophie de l’art et du sensible.'
      },
      {
        question: 'À quel domaine appartiennent les notions d’État, de justice et de devoir ?',
        options: ['La vie sociale (morale et politique)', 'L’esthétique', 'L’astronomie', 'La physique'],
        correctIndex: 0,
        explanation: 'Elles relèvent de la philosophie pratique (morale et politique).'
      },
      {
        question: 'Qui définit l’homme comme un « animal politique » fait pour vivre en cité ?',
        options: ['Aristote', 'Descartes', 'Freud', 'Épicure'],
        correctIndex: 0,
        explanation: 'Aristote ouvre La Politique par cette célèbre définition.'
      }
    ],
    lexicon: [
      { term: 'Épistémologie', definition: 'Étude critique des principes, méthodes et résultats des sciences.' },
      { term: 'Esthétique', definition: 'Branche de la philosophie portant sur le beau et les œuvres d’art.' },
      { term: 'Éthique / Morale', definition: 'Réflexion sur le bien, le mal, les valeurs et le devoir.' },
      { term: 'Bioéthique', definition: 'Réflexion morale sur les applications médicales et biologiques contemporaines.' }
    ]
  },
  {
    id: '1ere-philo-03-methode-dissertation-explication',
    classId: 'premiere',
    subjectId: 'philosophie',
    series: 'L & S',
    title: 'Méthode : la dissertation et l’explication de texte',
    subtitle: 'Problématiser un sujet, construire un plan dialectique, et analyser un texte philosophique (thème, thèse, structure).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Transformer un sujet de dissertation philosophique en un vrai problème (tension entre deux idées)',
      'Construire un plan progressif en 3 parties (thèse, antithèse/limite, dépassement) sans se contredire',
      'Dégager le thème, la thèse, les mouvements logiques et la portée critique d’un texte philosophique'
    ],
    memo: [
      'Dissertation : Intro (Amorce -> Définition -> Problème/Paradoxe -> Plan) + 3 parties (I. Réponse immédiate/thèse ; II. Limites/objection ; III. Synthèse/dépassement) + Conclusion.',
      'Problématiser = montrer pourquoi la question pose problème (« D’un côté..., mais d’un autre côté... »).',
      'Explication de texte : T.T.P. (Thème, Thèse, Problème) + étude ordonnée des mouvements du texte + discussion critique.'
    ],
    sections: [
      {
        title: '1. La dissertation philosophique : problématiser et progresser',
        body: [
          'En philosophie, répondre simplement « oui » ou « non » à une question est insuffisant : il faut montrer pourquoi la question est difficile et met en tension deux exigences légitimes (problématique).',
          'Exemple : « La technique libère-t-elle l’homme ? » -> D’un côté, la technique allège le labeur et soigne les maladies (I) ; mais d’un autre côté, elle peut aliéner le travailleur ou menacer l’environnement (II) ; il faut donc penser une maîtrise éthique et politique de la technique (III).'
        ],
        table: {
          headers: ['Épreuve', 'Structure attendue', 'Piège à éviter'],
          rows: [
            ['Dissertation', 'Intro problématisée + 3 parties progressives + Conclusion', 'Catalogue de citations sans lien, contradiction brute'],
            ['Explication de texte', 'Intro (Thème, Thèse, Problème, Plan) + Étude linéaire par mouvements + Intérêt/Critique', 'Paraphraser le texte ou réciter le cours sans expliquer le texte']
          ]
        }
      },
      {
        title: '2. L’explication de texte philosophique',
        body: [
          'L’explication de texte consiste à élucider fidèlement la pensée d’un auteur. Dans l’introduction, identifiez : le Thème (de quoi parle le texte), la Thèse (ce que soutient l’auteur), la Question/Problème auquel il répond, et les Mouvements (étapes logiques de son argumentation).',
          'Dans le développement, suivez l’ordre du texte mouvement par mouvement en définissant chaque concept, en expliquant les exemples de l’auteur et les connecteurs logiques, puis terminez par une discussion critique (intérêt et limites de la thèse).'
        ],
        callout: {
          type: 'tip',
          title: 'Ne pas faire une « dissertation à côté du texte »',
          text: 'En explication de texte, partez toujours des mots précis du texte (courtes citations entre guillemets) pour les expliquer en profondeur.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-philo-03-1',
        title: 'Exercice 1 : Poser une problématique',
        prompt: 'Formulez le problème caché derrière la question : « Faut-il se méfier de l’opinion ? »',
        solution: 'L’opinion nous permet d’agir vite au quotidien et exprime parfois une sagesse pratique, mais reposant sur des préjugés non vérifiés, elle fait obstacle à la vérité scientifique et philosophique : dès lors, comment dépasser l’opinion sans tomber dans le mépris d’autrui ?'
      },
      {
        id: 'ex-1ere-philo-03-2',
        title: 'Exercice 2 : Plan en 3 parties',
        prompt: 'Proposez un plan en 3 parties pour : « L’homme est-il libre ? »',
        solution: 'I. L’homme se sent libre par sa conscience et sa capacité de choix. II. Pourtant, il subit de nombreux déterminismes (biologiques, sociaux, inconscients). III. La liberté n’est pas l’absence de contraintes, mais la compréhension et la maîtrise de ces déterminismes.'
      },
      {
        id: 'ex-1ere-philo-03-3',
        title: 'Exercice 3 : Thème vs Thèse',
        prompt: 'Distinguez le thème et la thèse pour un texte où Socrate affirme que « nul n’est méchant volontairement ».',
        solution: 'Thème : le mal moral / la responsabilité. Thèse : la méchanceté vient de l’ignorance du bien véritable, et non d’une volonté délibérée de nuire.'
      }
    ],
    quiz: [
      {
        question: 'Que signifie « problématiser » un sujet de dissertation philosophique ?',
        options: ['Donner une seule réponse dès l’introduction', 'Mettre en évidence la tension ou le paradoxe qui rend la question difficile', 'Écrire une biographie d’auteur', 'Recopier le sujet sans l’analyser'],
        correctIndex: 1,
        explanation: 'Problématiser, c’est montrer les raisons opposées qui créent un véritable problème.'
      },
      {
        question: 'Dans l’introduction d’une explication de texte, que faut-il dégager ?',
        options: ['Le thème, la thèse, le problème et le découpage en mouvements', 'Uniquement le titre du livre', 'Trois exemples d’actualité', 'La date de mort de l’auteur'],
        correctIndex: 0,
        explanation: 'Thème, thèse, problème et plan du texte structurent l’introduction.'
      },
      {
        question: 'Quel défaut faut-il éviter dans la 2e partie d’une dissertation ?',
        options: ['Nuancer la 1re partie', 'Contredire brutalement la 1re partie sans cohérence ni transition', 'Donner des arguments', 'Définir les notions'],
        correctIndex: 1,
        explanation: 'Le plan dialectique progresse par approfondissement et non par simple contradiction.'
      },
      {
        question: 'Que doit-on faire dans une explication de texte face aux concepts utilisés par l’auteur ?',
        options: ['Les ignorer', 'Les définir précisément et expliquer leur rôle dans l’argumentation', 'Les remplacer par des synonymes vagues', 'Réciter un autre auteur à la place'],
        correctIndex: 1,
        explanation: 'L’analyse conceptuelle est au cœur de l’explication de texte.'
      }
    ],
    lexicon: [
      { term: 'Problématique', definition: 'Formulation d’une contradiction ou tension conceptuelle appelant une réflexion.' },
      { term: 'Thèse (d’un texte)', definition: 'Position centrale défendue par l’auteur.' },
      { term: 'Mouvement du texte', definition: 'Étape logique de l’argumentation d’un extrait philosophique.' },
      { term: 'Conceptualisation', definition: 'Travail de définition rigoureuse des notions clés d’un sujet.' }
    ]
  },
  {
    id: '1ere-philo-04-avant-la-philosophie',
    classId: 'premiere',
    subjectId: 'philosophie',
    series: 'L & S',
    title: 'Aux sources : avant la philosophie',
    subtitle: 'Croyances, mythes, cosmogonies et sagesses anciennes (Égypte, Mésopotamie, Afrique) et le débat sur le « miracle grec ».',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Définir le mythe (récit sacré symbolique) et expliquer sa fonction sociale et explicative',
      'Montrer l’ancienneté des sagesses égyptiennes (Maât, Ptahhotep), orientales et africaines avant la Grèce classique',
      'Analyser de façon critique l’expression de « miracle grec »'
    ],
    memo: [
      'Mythe : récit traditionnel symbolique expliquant l’origine du monde (cosmogonie) et des valeurs sans démonstration rationnelle.',
      'Sagesses anciennes : Égypte pharaonique (Enseignements de Ptahhotep, Maât), Inde, Chine (Confucius, Lao Tseu), Afrique orale.',
      'Débat sur le « miracle grec » (Ernest Renan) : contesté aujourd’hui, car la Grèce a hérité des sciences et sagesses de l’Égypte et de l’Orient.'
    ],
    sections: [
      {
        title: '1. Mythes, cosmogonies et sagesses anciennes',
        body: [
          'Bien avant l’apparition de la philosophie grecque au VIe siècle av. J.-C., les sociétés humaines ont cherché à comprendre l’origine du monde et le sens de la vie à travers les mythes (récits fondateurs mettant en scène dieux et ancêtres) et les textes de sagesse.',
          'En Égypte ancienne, les maximes de Ptahhotep (~2400 av. J.-C.) enseignent l’écoute, la justice et la Maât ; en Mésopotamie, en Inde (Upanishads, Bouddha) et en Chine (Confucius), de riches traditions morales et cosmologiques se développent.'
        ],
        table: {
          headers: ['Forme de pensée', 'Fondement', 'Rapport à la critique'],
          rows: [
            ['Mythe / Religion', 'Récit sacré traditionnel, autorité des ancêtres/dieux', 'Adhésion par la foi, transmission fidèle sans remise en cause'],
            ['Sagesse antique (Maât, Confucius)', 'Conseils moraux et harmonie cosmique', 'Pratique de vie, respect de l’ordre établi'],
            ['Philosophie (logos)', 'Raison humaine autonome et argumentation', 'Examen critique ouvert à la discussion et à la réfutation']
          ]
        }
      },
      {
        title: '2. Le débat sur le « miracle grec »',
        body: [
          'Au XIXe siècle, des penseurs européens (comme Ernest Renan) ont parlé d’un « miracle grec » pour dire que la raison et la philosophie seraient nées subitement de rien en Grèce.',
          'Les historiens modernes (Jean-Pierre Vernant) et les chercheurs africains (Cheikh Anta Diop, Théophile Obenga) nuancent fortement cette thèse : la Grèce antique a bénéficié d’échanges intenses avec l’Égypte et la Mésopotamie (géométrie, astronomie, médecine), même si la cité grecque (polis) a favorisé le débat public argumenté sur la place publique (agora).'
        ],
        callout: {
          type: 'info',
          title: 'Ptahhotep, un des plus anciens sages connus',
          text: 'Le vizir égyptien Ptahhotep (XXVe siècle av. J.-C.) conseillait déjà : « Ne sois pas fier de ton savoir ; prends conseil auprès de l’ignorant comme du savant, car les limites de l’art ne sont jamais atteintes. »'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-philo-04-1',
        title: 'Exercice 1 : Mythe vs Philosophie',
        prompt: 'Qu’est-ce qui distingue une cosmogonie mythique d’une explication philosophique de l’Univers ?',
        solution: 'La cosmogonie mythique explique l’origine du monde par l’action surnaturelle de dieux et s’impose par la tradition, alors que la philosophie cherche des principes naturels et rationnels discutables.'
      },
      {
        id: 'ex-1ere-philo-04-2',
        title: 'Exercice 2 : Critiquer le « miracle grec »',
        prompt: 'Pourquoi la notion de « miracle grec » est-elle aujourd’hui contestée ?',
        solution: 'Parce que rien ne naît de rien (ex nihilo) : les Grecs ont emprunté des savoirs mathématiques, astronomiques et des thèmes philosophiques à l’Égypte pharaonique et à l’Orient avant de les systématiser.'
      },
      {
        id: 'ex-1ere-philo-04-3',
        title: 'Exercice 3 : Sagesse de la Maât',
        prompt: 'Que représentait la Maât dans la sagesse égyptienne ancienne ?',
        solution: 'L’idéal d’ordre, de vérité, de justice et d’équilibre harmonieux entre l’homme, la société et le cosmos.'
      }
    ],
    quiz: [
      {
        question: 'Qu’est-ce qu’une cosmogonie ?',
        options: ['Une loi économique', 'Un récit mythique expliquant la naissance et l’ordre du monde', 'Une figure de style', 'Un instrument d’astronomie'],
        correctIndex: 1,
        explanation: 'Kosmos (monde) + gonos (engendrement) = récit de la création du monde.'
      },
      {
        question: 'Quel texte égyptien du IIIe millénaire av. J.-C. constitue l’un des plus anciens traités de sagesse ?',
        options: ['Les Enseignements de Ptahhotep', 'La République de Platon', 'Les Essais de Montaigne', 'Le Contrat social'],
        correctIndex: 0,
        explanation: 'Les maximes du vizir Ptahhotep datent de l’Ancien Empire égyptien.'
      },
      {
        question: 'Que remet en cause la critique moderne du « miracle grec » ?',
        options: ['L’existence de Socrate', 'L’idée que la raison grecque serait apparue sans aucun héritage égyptien ou oriental', 'La langue grecque', 'L’existence des cités'],
        correctIndex: 1,
        explanation: 'L’histoire montre des échanges profonds entre Grèce, Égypte et Proche-Orient.'
      },
      {
        question: 'Quel lieu de la cité grecque favorisait la discussion publique et la naissance du débat rationnel ?',
        options: ['La pyramide', 'L’agora (place publique)', 'Le château fort', 'Le monastère'],
        correctIndex: 1,
        explanation: 'Sur l’agora, les citoyens débattaient publiquement des lois et des idées.'
      }
    ],
    lexicon: [
      { term: 'Mythe', definition: 'Récit symbolique sacré expliquant les origines et fondant les valeurs d’une société.' },
      { term: 'Cosmogonie', definition: 'Récit mythique de la formation de l’Univers.' },
      { term: 'Miracle grec', definition: 'Expression contestée attribuant aux seuls Grecs l’invention soudaine de la raison.' },
      { term: 'Agora', definition: 'Place publique de la cité grecque où se tenaient assemblées et débats.' }
    ]
  },
  {
    id: '1ere-philo-05-naissance-philosophie',
    classId: 'premiere',
    subjectId: 'philosophie',
    series: 'L & S',
    title: 'La naissance de la philosophie',
    subtitle: 'Du mythe au logos : l’école de Milet (Thalès, Anaximandre, Anaximène), Pythagore, Héraclite, Parménide et les atomistes.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer le passage du mythe au logos chez les penseurs présocratiques (VIe–Ve s. av. J.-C.)',
      'Connaître la recherche du principe premier (archè) à l’école de Milet et chez Pythagore',
      'Opposer Héraclite (le devenir perpétuel) et Parménide (l’Être immuable) et situer l’atomisme de Démocrite'
    ],
    memo: [
      'École de Milet (Ionie) : Thalès (eau), Anaximandre (l’apeiron / l’illimité), Anaximène (l’air).',
      'Pythagore : « Tout est nombre » (harmonie mathématique).',
      'Héraclite (« Tout s’écoule », Panta rhei : devenir) vs Parménide (« L’être est, le non-être n’est pas » : immobilité). Démocrite : atomes et vide.'
    ],
    sections: [
      {
        title: '1. L’école de Milet : chercher l’archè dans la nature',
        body: [
          'Au VIe siècle av. J.-C., en Ionie (côte d’Asie Mineure), les philosophes de Milet cessent d’expliquer les orages ou la Terre par les caprices des dieux et cherchent un principe naturel fondamental (archè) : l’eau pour Thalès, l’indéterminé (apeiron) pour Anaximandre, l’air pour Anaximène.'
        ],
        table: {
          headers: ['Penseur présocratique', 'Principe / Thèse centrale'],
          rows: [
            ['Thalès / Anaximandre / Anaximène (Milet)', 'Archè naturel : eau / apeiron (illimité) / air'],
            ['Pythagore', 'Le Nombre comme principe d’harmonie du cosmos'],
            ['Héraclite d’Éphèse', 'Devenir perpétuel (« On ne se baigne jamais deux fois dans le même fleuve »), unité des contraires'],
            ['Parménide d’Élée', 'L’Être est un, éternel et immobile ; le changement est une illusion des sens'],
            ['Démocrite (atomisme)', 'Tout est composé d’atomes indivisibles se mouvant dans le vide']
          ]
        }
      },
      {
        title: '2. Héraclite vs Parménide : devenir ou permanence ?',
        body: [
          'Deux visions s’opposent durablement : pour Héraclite, tout change sans cesse sous la tension des contraires (le feu, le fleuve). Pour Parménide au contraire, la raison montre que seul l’Être immobile et éternel existe véritablement, et que nos sens nous trompent.'
        ]
      },
      {
        title: '3. Pluralistes et atomistes',
        body: [
          'Pour concilier ces vues, Empédocle propose les quatre éléments (terre, eau, air, feu), et Démocrite imagine que la matière est faite de grains minuscules éternels et indivisibles — les atomes — qui s’assemblent et se séparent dans le vide.'
        ],
        callout: {
          type: 'info',
          title: 'Précurseurs de la science',
          text: 'Même si leurs hypothèses étaient spéculatives, les présocratiques ont posé l’idée fondatrice que la nature obéit à des lois intelligibles par la raison.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-philo-05-1',
        title: 'Exercice 1 : L’archè milésien',
        prompt: 'Que cherchaient Thalès, Anaximandre et Anaximène en observant la nature (physis) ?',
        solution: 'L’archè, c’est-à-dire le principe premier matériel et rationnel dont toutes les choses proviennent et par lequel elles s’expliquent sans recourir aux mythes.'
      },
      {
        id: 'ex-1ere-philo-05-2',
        title: 'Exercice 2 : Héraclite et le fleuve',
        prompt: 'Expliquez : « On ne se baigne jamais deux fois dans le même fleuve » (Héraclite).',
        solution: 'L’eau coule et se renouvelle sans cesse, et nous-mêmes changeons à chaque instant : tout est en perpétuel devenir.'
      },
      {
        id: 'ex-1ere-philo-05-3',
        title: 'Exercice 3 : Atomisme de Démocrite',
        prompt: 'Comment Démocrite explique-t-il le changement sans nier la permanence de la matière ?',
        solution: 'Les atomes eux-mêmes sont éternels et immuables (comme l’Être de Parménide), mais leurs combinaisons dans le vide changent sans cesse (expliquant le devenir).'
      }
    ],
    quiz: [
      {
        question: 'Quel principe premier Thalès de Milet place-t-il à l’origine de toutes choses ?',
        options: ['Le feu', 'L’eau', 'L’atome', 'Le nombre'],
        correctIndex: 1,
        explanation: 'Thalès voit dans l’eau le principe vital fondamental.'
      },
      {
        question: 'Quel philosophe affirme « Tout s’écoule » et compare le monde à un fleuve changeant ?',
        options: ['Parménide', 'Héraclite', 'Pythagore', 'Thalès'],
        correctIndex: 1,
        explanation: 'Héraclite est le philosophe du devenir et du conflit des contraires.'
      },
      {
        question: 'Selon Démocrite, de quoi toute matière est-elle constituée ?',
        options: ['De nombres purs', 'D’atomes indivisibles se déplaçant dans le vide', 'Uniquement de feu', 'D’idées immobiles'],
        correctIndex: 1,
        explanation: 'A-tomos signifie « qui ne peut être coupé ».'
      },
      {
        question: 'Quelle thèse défend Parménide ?',
        options: ['Tout change tout le temps', 'L’Être est un et immuable ; le devenir est une apparence trompeuse', 'Tout est nombre', 'Rien n’existe'],
        correctIndex: 1,
        explanation: 'Parménide oppose la voie de la vérité rationnelle (l’Être immobile) à l’opinion sensible.'
      }
    ],
    lexicon: [
      { term: 'Présocratiques', definition: 'Premiers philosophes grecs (VIe–Ve s. av. J.-C.) s’interrogeant sur la nature (physis).' },
      { term: 'Archè', definition: 'Principe premier, origine et fondement de toutes choses.' },
      { term: 'Apeiron', definition: 'L’illimité / l’indéterminé selon Anaximandre.' },
      { term: 'Atome (Démocrite)', definition: 'Particule éternelle et indivisible constituant la matière.' }
    ]
  },
  {
    id: '1ere-philo-06-tournant-socratique',
    classId: 'premiere',
    subjectId: 'philosophie',
    series: 'L & S',
    title: 'Le tournant socratique',
    subtitle: 'Les sophistes, Socrate (maïeutique, « Connais-toi toi-même »), Platon (monde des Idées) et Aristote (réalisme et logique).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre le déplacement de la nature (cosmos) vers l’homme, la morale et la cité au Ve s. av. J.-C.',
      'Distinguer les sophistes (relativisme, rhétorique) de Socrate (ironie, maïeutique, quête du vrai)',
      'Comparer l’idéalisme de Platon (allégorie de la Caverne) et le réalisme d’Aristote (expérience, juste milieu)'
    ],
    memo: [
      'Sophistes (Protagoras : « L’homme est la mesure de toutes choses ») : vendent l’art de persuader sans souci de vérité absolue.',
      'Socrate : « Tout ce que je sais, c’est que je ne sais rien » -> ironie (détruire les fausses certitudes) + maïeutique (accoucher les esprits).',
      'Platon (Idées éternelles > monde sensible ; Caverne) vs Aristote (observation du réel sensible, logique du syllogisme, vertu comme juste milieu).'
    ],
    sections: [
      {
        title: '1. Les sophistes et la méthode de Socrate',
        body: [
          'À Athènes au Ve siècle av. J.-C., la démocratie donne un pouvoir immense à la parole. Les sophistes (Protagoras, Gorgias) enseignent la rhétorique pour persuader les assemblées : pour eux, il n’y a pas de vérité absolue, chaque opinion peut être défendue.',
          'Socrate (470–399 av. J.-C.) s’oppose à eux sans rien écrire. Sa méthode comporte deux temps : l’ironie (interroger l’interlocuteur pour lui faire découvrir ses contradictions et son ignorance) et la maïeutique (« art d’accoucher les esprits » vers une définition vraie du courage, de la justice ou du bien). Condamné à boire la ciguë en 399 av. J.-C., il demeure le modèle de l’exigence morale.'
        ],
        table: {
          headers: ['Penseur', 'Doctrine / Méthode', 'Œuvre / Symbole'],
          rows: [
            ['Sophistes', 'Rhétorique, relativisme (« L’homme est mesure de tout »)', 'Protagoras, Gorgias'],
            ['Socrate', 'Ironie, maïeutique, « Connais-toi toi-même »', 'Dialogues de Platon'],
            ['Platon', 'Dualisme : monde sensible (illusions) vs monde intelligible (Idées)', 'La République (Allégorie de la Caverne)'],
            ['Aristote', 'Observation du réel, syllogisme, éthique du juste milieu', 'Éthique à Nicomaque, La Politique']
          ]
        }
      },
      {
        title: '2. Platon et l’allégorie de la Caverne',
        body: [
          'Disciple de Socrate, Platon distingue le monde sensible (changeant, imparfait, perçu par les sens) du monde intelligible des Idées éternelles (le Bien, le Juste, le Beau). Dans l’allégorie de la Caverne, les hommes enchaînés prennent des ombres pour la réalité ; le philosophe doit se détacher des illusions sensibles pour contempler la lumière de la vérité.'
        ]
      },
      {
        title: '3. Aristote : logique, science et vertu',
        body: [
          'Élève de Platon, Aristote réhabilite le monde sensible et l’observation empirique. Il fonde la logique formelle (le syllogisme : « Tous les hommes sont mortels, or Socrate est un homme, donc Socrate est mortel ») et définit la vertu morale comme un juste milieu entre deux excès (le courage entre la lâcheté et la témérité).'
        ],
        callout: {
          type: 'info',
          title: 'Maïeutique',
          text: 'Fils d’une sage-femme, Socrate disait pratiquer la maïeutique sur les âmes : aider chacun à faire naître en lui-même la vérité par le dialogue.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-philo-06-1',
        title: 'Exercice 1 : Socrate vs Sophistes',
        prompt: 'Quelle différence sépare le but d’un sophiste de celui de Socrate dans une discussion ?',
        solution: 'Le sophiste cherche à convaincre à tout prix et à triompher par l’éloquence (même en défendant le faux), tandis que Socrate cherche la vérité et la remise en question de soi.'
      },
      {
        id: 'ex-1ere-philo-06-2',
        title: 'Exercice 2 : Sens de la Caverne',
        prompt: 'Dans l’allégorie de la Caverne de Platon, que représentent les ombres sur le mur et le Soleil à l’extérieur ?',
        solution: 'Les ombres représentent les opinions et apparences trompeuses du monde sensible ; le Soleil représente l’Idée suprême du Bien et la vérité intelligible.'
      },
      {
        id: 'ex-1ere-philo-06-3',
        title: 'Exercice 3 : Juste milieu d’Aristote',
        prompt: 'Selon Aristote, de quels deux excès la générosité est-elle le juste milieu ?',
        solution: 'Entre l’avarice (défaut) et la prodigalité/gaspillage (excès).'
      }
    ],
    quiz: [
      {
        question: 'Comment s’appelle la méthode socratique consistant à faire accoucher les esprits de la vérité par des questions ?',
        options: ['La sophistique', 'La maïeutique', 'Le syllogisme', 'L’atomisme'],
        correctIndex: 1,
        explanation: 'La maïeutique est l’art de faire découvrir la vérité par le questionnement.'
      },
      {
        question: 'Quelle célèbre allégorie illustre chez Platon le passage de l’illusion sensible à la connaissance des Idées ?',
        options: ['Le mythe de la Caverne', 'Le fleuve d’Héraclite', 'Le pari de Pascal', 'Le contrat social'],
        correctIndex: 0,
        explanation: 'L’allégorie de la Caverne ouvre le livre VII de La République.'
      },
      {
        question: 'Quel philosophe a formalisé le raisonnement déductif appelé « syllogisme » ?',
        options: ['Socrate', 'Aristote', 'Protagoras', 'Thalès'],
        correctIndex: 1,
        explanation: 'Aristote est le fondateur de la logique formelle (Organon).'
      },
      {
        question: 'Quelle formule résume la conscience socratique des limites du savoir ?',
        options: ['« Tout est nombre »', '« Tout ce que je sais, c’est que je ne sais rien »', '« L’homme est la mesure de toute chose »', '« Je pense, donc je suis »'],
        correctIndex: 1,
        explanation: 'Reconnaître son ignorance est la condition première pour apprendre.'
      }
    ],
    lexicon: [
      { term: 'Sophiste', definition: 'Professeur d’éloquence relativiste en Grèce antique.' },
      { term: 'Maïeutique', definition: 'Méthode socratique d’accouchement des esprits par le dialogue.' },
      { term: 'Idée (Platon)', definition: 'Réalité intelligible, parfaite et éternelle servant de modèle aux choses sensibles.' },
      { term: 'Syllogisme', definition: 'Raisonnement déductif rigoureux à deux prémisses et une conclusion (Aristote).' }
    ]
  },
  {
    id: '1ere-philo-07-antiquite-tardive-moyen-age',
    classId: 'premiere',
    subjectId: 'philosophie',
    series: 'L & S',
    title: 'De l’Antiquité tardive au Moyen Âge',
    subtitle: 'Épicurisme, stoïcisme, scepticisme (arts de vivre) et philosophie médiévale (foi et raison : Avicenne, Averroès, Saint Thomas).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comparer les trois grandes écoles hellénistiques du bonheur (épicurisme, stoïcisme, scepticisme)',
      'Expliquer le problème central du Moyen Âge : concilier la foi religieuse et la raison philosophique',
      'Situer le rôle majeur des philosophes arabes/musulmans (Al-Farabi, Avicenne, Averroès) et chrétiens (Saint Augustin, Saint Thomas d’Aquin)'
    ],
    memo: [
      'Épicurisme (Épicure) : bonheur par l’ataraxie (absence de trouble), tri des désirs (naturels et nécessaires), amitié, rejet de la peur des dieux/mort.',
      'Stoïcisme (Zénon, Épictète, Sénèque, Marc Aurèle) : distinguer ce qui dépend de nous (nos jugements) de ce qui n’en dépend pas (destin).',
      'Moyen Âge : dialogue entre foi et raison ; Averroès (Ibn Rochd) défend l’accord de la philosophie et de la révélation et transmet Aristote à l’Europe.'
    ],
    sections: [
      {
        title: '1. Les philosophies hellénistiques : la quête du bonheur',
        body: [
          'Après la mort d’Alexandre le Grand, la philosophie devient un art de vivre pour atteindre la sérénité (ataraxie) dans un monde troublé. Épicure prône une vie simple et sobre, centrée sur l’amitié et les désirs naturels et nécessaires.',
          'Les stoïciens (l’esclave affranchi Épictète, l’empereur Marc Aurèle) apprennent à accepter sereinement le cours du monde (ce qui ne dépend pas de nous) et à rester libres intérieurement par la maîtrise de nos jugements (ce qui dépend de nous). Les sceptiques (Pyrrhon) suspendent leur jugement pour éviter le dogmatisme.'
        ],
        table: {
          headers: ['École / Période', 'Figures clés', 'Idée directrice'],
          rows: [
            ['Épicurisme', 'Épicure, Lucrèce', 'Plaisir modéré, absence de trouble (ataraxie), amitié'],
            ['Stoïcisme', 'Épictète, Sénèque, Marc Aurèle', 'Distinction entre ce qui dépend de nous et le destin'],
            ['Scepticisme', 'Pyrrhon, Sextus Empiricus', 'Suspension du jugement (épochè) face aux dogmes'],
            ['Moyen Âge (Islam & Chrétienté)', 'Avicenne, Averroès, St Augustin, St Thomas', 'Conciliation entre Révélation (foi) et raison (Aristote/Platon)']
          ]
        }
      },
      {
        title: '2. La philosophie médiévale : foi et raison',
        body: [
          'Au Moyen Âge, les traditions juive (Maïmonide), musulmane (Al-Kindi, Al-Farabi, Avicenne / Ibn Sina, Averroès / Ibn Rochd à Cordoue) et chrétienne (Saint Augustin, Saint Thomas d’Aquin) cherchent à accorder la foi religieuse et la raison philosophique.',
          'Averroès montre que « la vérité ne peut contredire la vérité » et que les textes sacrés s’interprètent à la lumière de la raison. Ses commentaires d’Aristote traduits en latin nourrissent la scolastique européenne et Thomas d’Aquin.'
        ],
        callout: {
          type: 'info',
          title: 'Le Manuel d’Épictète',
          text: '« Parmi les choses, les unes dépendent de nous (nos opinions, désirs, actions), les autres n’en dépendent pas (le corps, les richesses, la réputation). »'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-philo-07-1',
        title: 'Exercice 1 : Épicure et les désirs',
        prompt: 'Pourquoi l’épicurisme authentique est-il le contraire de la débauche et des excès ?',
        solution: 'Épicure recherche la paix de l’âme (ataraxie) et l’absence de douleur (aponie) : les désirs vains (luxe, gloire) apportent plus de soucis que de joie ; le vrai bonheur vient des désirs naturels et nécessaires (pain, eau, abri, amitié).'
      },
      {
        id: 'ex-1ere-philo-07-2',
        title: 'Exercice 2 : Le stoïcisme d’Épictète',
        prompt: 'Classez selon Épictète : réussir à un examen en révisant / tomber malade malgré soi / garder son calme face à une critique.',
        solution: 'Dépend de nous : réviser, garder son calme (nos actes et jugements). Ne dépend pas de nous : tomber malade, le résultat final extérieur.'
      },
      {
        id: 'ex-1ere-philo-07-3',
        title: 'Exercice 3 : Rôle d’Averroès',
        prompt: 'Quel rôle majeur Averroès (Ibn Rochd) a-t-il joué entre la pensée grecque, l’islam et l’Europe médiévale ?',
        solution: 'Il a défendu la légitimité de la philosophie face aux intégrismes (« Traité décisif ») et commenté Aristote, permettant à l’Occident chrétien de redécouvrir la philosophie rationnelle.'
      }
    ],
    quiz: [
      {
        question: 'Que signifie le terme « ataraxie » chez Épicure et les stoïciens ?',
        options: ['La recherche de la gloire militaire', 'La tranquillité et l’absence de trouble de l’âme', 'La peur de la mort', 'La richesse matérielle'],
        correctIndex: 1,
        explanation: 'L’ataraxie est la sérénité intérieure.'
      },
      {
        question: 'Quelle règle fonde la sagesse stoïcienne d’Épictète ?',
        options: ['Distinguer ce qui dépend de nous de ce qui n’en dépend pas', 'Fuir toute société', 'Douter de tout sans agir', 'Accumuler des biens'],
        correctIndex: 0,
        explanation: 'Ne pas s’affecter de ce qui échappe à notre contrôle et agir vertueusement sur nos propres choix.'
      },
      {
        question: 'Quel grand philosophe arabo-andalou du XIIe siècle a commenté Aristote et défendu l’accord entre foi et raison ?',
        options: ['Averroès (Ibn Rochd)', 'Descartes', 'Kant', 'Hegel'],
        correctIndex: 0,
        explanation: 'Averroès (Ibn Rochd) est une figure majeure de la philosophie médiévale.'
      },
      {
        question: 'Quelle attitude caractérise les sceptiques ?',
        options: ['L’affirmation dogmatique', 'La suspension du jugement face aux thèses contraires', 'Le rejet de la morale', 'L’adoration du hasard'],
        correctIndex: 1,
        explanation: 'Les sceptiques suspendent leur jugement (épochè) car toute thèse semble pouvoir être contredite.'
      }
    ],
    lexicon: [
      { term: 'Ataraxie', definition: 'Absence de trouble, sérénité de l’âme.' },
      { term: 'Stoïcisme', definition: 'Philosophie prônant l’acceptation rationnelle du destin et la maîtrise de soi.' },
      { term: 'Scepticisme', definition: 'Courant doutant de la possibilité d’atteindre une certitude absolue.' },
      { term: 'Scolastique', definition: 'Méthode d’enseignement médiévale cherchant à concilier théologie et raison.' }
    ]
  },
  {
    id: '1ere-philo-08-temps-modernes',
    classId: 'premiere',
    subjectId: 'philosophie',
    series: 'L & S',
    title: 'Les Temps modernes',
    subtitle: 'Révolution scientifique, rationalisme (Descartes, Spinoza), empirisme (Locke, Hume), Lumières et criticisme de Kant.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer l’impact de la révolution scientifique (Copernic, Galilée, Newton) sur la philosophie moderne',
      'Opposer rationalisme (idées innées, raison : Descartes) et empirisme (expérience sensible : Locke, Hume)',
      'Comprendre la synthèse critique de Kant (« Sapere aude ! ») et l’idéal des Lumières'
    ],
    memo: [
      'Rationalisme (Descartes) : doute méthodique -> « Je pense, donc je suis » (Cogito), confiance dans la raison mathématique.',
      'Empirisme (Locke, Hume) : « rien n’est dans l’esprit qui n’ait d’abord été dans les sens » (table rase / tabula rasa).',
      'Emmanuel Kant (criticisme) : les connaissances commencent avec l’expérience mais nécessitent les formes a priori de l’esprit ; Lumières = « Ose savoir ! ».'
    ],
    sections: [
      {
        title: '1. Révolution scientifique et rationalisme de Descartes',
        body: [
          'Avec Copernic (héliocentrisme), Galilée (« le livre de la nature est écrit en langage mathématique ») et Newton, l’homme n’est plus au centre physique du cosmos mais conquiert la nature par la science.',
          'René Descartes (Discours de la méthode, 1637) fonde le rationalisme moderne : en doutant méthodiquement de tout ce qui est incertain, il découvre une première vérité indubitable : « Je pense, donc je suis » (Cogito ergo sum), et fait de l’homme « comme maître et possesseur de la nature ».'
        ],
        table: {
          headers: ['Courant moderne', 'Auteurs clés', 'Origine de la connaissance'],
          rows: [
            ['Rationalisme', 'Descartes, Spinoza, Leibniz', 'La raison et les idées innées / déduction rigoureuse'],
            ['Empirisme', 'Bacon, Locke, Hume', 'L’expérience sensible (l’esprit est à la naissance une table rase)'],
            ['Criticisme (synthèse)', 'Emmanuel Kant', 'Union de l’expérience sensible (matière) et de la raison (forme)']
          ]
        }
      },
      {
        title: '2. L’empirisme britannique : Locke et Hume',
        body: [
          'À l’opposé des rationalistes, John Locke et David Hume soutiennent que toutes nos idées viennent de l’expérience sensible (nos sens). Hume montre même que le lien de causalité est une habitude de l’esprit issue de l’observation répétée, réveillant Kant de son « sommeil dogmatique ».'
        ]
      },
      {
        title: '3. Les Lumières et la synthèse de Kant',
        body: [
          'Au XVIIIe siècle, les Lumières (Voltaire, Montesquieu, Rousseau, Diderot) défendent la liberté politique et la tolérance. Emmanuel Kant synthétise rationalisme et empirisme (« des concepts sans intuitions sont vides, des intuitions sans concepts sont aveugles ») et définit les Lumières par la sortie de l’homme hors de sa minorité intellectuelle : « Sapere aude ! Aie le courage de te servir de ton propre entendement ! »'
        ],
        callout: {
          type: 'info',
          title: 'Doute méthodique ≠ Doute sceptique',
          text: 'Le sceptique doute pour rester dans le doute ; Descartes doute provisoirement pour éliminer les erreurs et trouver une certitude solide (le Cogito).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-philo-08-1',
        title: 'Exercice 1 : Rationalisme vs Empirisme',
        prompt: 'Expliquez l’opposition entre Descartes et Locke sur l’origine de nos idées.',
        solution: 'Pour Descartes (rationaliste), l’esprit possède des idées innées et la raison peut découvrir des vérités indépendamment des sens trompeurs. Pour Locke (empiriste), l’esprit est une « table rase » (tabula rasa) qui reçoit toutes ses idées de l’expérience sensible.'
      },
      {
        id: 'ex-1ere-philo-08-2',
        title: 'Exercice 2 : Le Cogito',
        prompt: 'Pourquoi « Je pense, donc je suis » résiste-t-il au doute radical chez Descartes ?',
        solution: 'Parce que même si je doute de tout ou si un malin génie me trompe, il faut bien que je sois en train de penser pour pouvoir douter.'
      },
      {
        id: 'ex-1ere-philo-08-3',
        title: 'Exercice 3 : Kant et les Lumières',
        prompt: 'Que signifie la devise kantienne « Sapere aude ! » ?',
        solution: '« Ose savoir ! » : le courage de penser par soi-même sans se soumettre aveuglément à des tuteurs ou dogmes.'
      }
    ],
    quiz: [
      {
        question: 'Quel philosophe formule « Je pense, donc je suis » (Cogito ergo sum) ?',
        options: ['John Locke', 'René Descartes', 'David Hume', 'Emmanuel Kant'],
        correctIndex: 1,
        explanation: 'Descartes fonde sa philosophie sur le Cogito dans le Discours de la méthode (1637).'
      },
      {
        question: 'Quelle thèse définit l’empirisme (Locke, Hume) ?',
        options: ['Tout savoir vient de la seule raison innée', 'Toute connaissance dérive de l’expérience sensible', 'La science est impossible', 'Les mathématiques sont fausses'],
        correctIndex: 1,
        explanation: 'Pour l’empirisme, l’expérience sensible est la source première des idées.'
      },
      {
        question: 'Quel savant affirme que « le livre de la nature est écrit en langage mathématique » ?',
        options: ['Galilée', 'Socrate', 'Épicure', 'Averroès'],
        correctIndex: 0,
        explanation: 'Galilée fonde la physique moderne mathématisée.'
      },
      {
        question: 'Comment Kant définit-il les Lumières ?',
        options: ['La soumission à la tradition', 'La sortie de l’homme hors de la minorité grâce à l’usage autonome de sa raison', 'Le rejet de la science', 'L’isolement solitaire'],
        correctIndex: 1,
        explanation: 'Penser par soi-même (« Sapere aude ! ») définit l’esprit des Lumières selon Kant.'
      }
    ],
    lexicon: [
      { term: 'Rationalisme', definition: 'Doctrine accordant à la raison le rôle premier dans l’acquisition de la vérité.' },
      { term: 'Empirisme', definition: 'Doctrine affirmant que toute connaissance provient de l’expérience sensible.' },
      { term: 'Cogito', definition: 'Certitude première de l’existence du sujet pensant chez Descartes.' },
      { term: 'Tabula rasa', definition: 'Image empiriste comparant l’esprit neuf à une page blanche avant l’expérience.' }
    ]
  },
  {
    id: '1ere-philo-09-epoque-contemporaine',
    classId: 'premiere',
    subjectId: 'philosophie',
    series: 'L & S',
    title: 'L’époque contemporaine',
    subtitle: 'De Hegel à Marx, Nietzsche et Freud ; XXe siècle (existentialisme, épistémologie) et philosophies africaines contemporaines.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Comprendre les grands bouleversements du XIXe siècle (dialectique de Hegel, matérialisme de Marx, critique de Nietzsche, inconscient de Freud)',
      'Situer les grands courants du XXe siècle (phénoménologie, existentialisme de Sartre, épistémologie de Bachelard et Popper)',
      'Présenter les enjeux de la philosophie africaine contemporaine (Nkrumah, Senghor, Hountondji, Marcien Towa, Souleymane Bachir Diagne)'
    ],
    memo: [
      'XIXe s. : Hegel (histoire rationnelle et dialectique) -> « Maîtres du soupçon » : Marx (lutte des classes), Nietzsche (volonté de puissance), Freud (inconscient).',
      'XXe s. : Sartre (existentialisme : « l’existence précède l’essence »), Popper (réfutabilité scientifique), Bachelard (obstacle épistémologique).',
      'Philosophie africaine : décolonisation des esprits, critique des traditions/modernités, dialogue universel.'
    ],
    sections: [
      {
        title: '1. Le XIXe siècle : dialectique et « maîtres du soupçon »',
        body: [
          'Georg W. F. Hegel conçoit l’histoire comme le déploiement rationnel de l’Esprit par la dialectique (thèse, antithèse, dépassement). Après lui, trois penseurs — appelés par Paul Ricœur les « maîtres du soupçon » — montrent que la conscience humaine est traversée par des forces qu’elle ignore :',
          'Karl Marx met en lumière les conditions économiques et la lutte des classes ; Friedrich Nietzsche critique la morale traditionnelle et appelle à créer de nouvelles valeurs ; Sigmund Freud découvre l’inconscient psychique et montre que « le Moi n’est pas maître dans sa propre maison ».'
        ],
        table: {
          headers: ['Courant / Penseur', 'Idée majeure (XIXe–XXe s.)'],
          rows: [
            ['Hegel / Marx', 'Dialectique de l’histoire / Matérialisme historique et émancipation sociale'],
            ['Nietzsche / Freud', 'Critique des valeurs / Découverte de l’inconscient (psychanalyse)'],
            ['Existentialisme (Sartre)', '« L’existence précède l’essence » : l’homme se définit par ses choix libres'],
            ['Épistémologie (Bachelard, Popper)', 'La science progresse contre les obstacles et par des théories réfutables'],
            ['Philosophie africaine', 'Libération, identité, démocratie, modernité et dialogue interculturel']
          ]
        }
      },
      {
        title: '2. Le XXe siècle et la philosophie africaine actuelle',
        body: [
          'Au XXe siècle, l’existentialisme (Jean-Paul Sartre, Simone de Beauvoir) affirme la liberté radicale et la responsabilité de l’individu, tandis que Karl Popper et Gaston Bachelard renouvellent la philosophie des sciences.',
          'En Afrique, de la pensée anticoloniale (Kwame Nkrumah, Frantz Fanon, Senghor) aux philosophes contemporains (Paulin Hountondji, Marcien Towa, Kwasi Wiredu, Souleymane Bachir Diagne), la philosophie pense la démocratie, les langues africaines, les sciences et la place de l’Afrique dans le monde.'
        ],
        callout: {
          type: 'info',
          title: 'Citation clé de Sartre',
          text: '« L’homme est condamné à être libre » : même refuser de choisir est encore un choix dont nous sommes responsables.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-1ere-philo-09-1',
        title: 'Exercice 1 : Les « maîtres du soupçon »',
        prompt: 'Quels trois penseurs du XIXe siècle montrent que la conscience n’est pas totalement transparente à elle-même, et selon quel angle chacun ?',
        solution: 'Marx (déterminismes économiques et idéologies de classe), Nietzsche (pulsions vitales et ressentiment sous la morale) et Freud (désirs refoulés de l’inconscient).'
      },
      {
        id: 'ex-1ere-philo-09-2',
        title: 'Exercice 2 : Existentialisme',
        prompt: 'Expliquez la formule de Sartre : « L’existence précède l’essence. »',
        solution: 'Contrairement à un objet fabriqué selon un plan préalable, l’être humain existe d’abord et se définit ensuite par ses actes et ses choix libres.'
      },
      {
        id: 'ex-1ere-philo-09-3',
        title: 'Exercice 3 : Réfutabilité (Popper)',
        prompt: 'Selon Karl Popper, à quoi reconnaît-on une théorie véritablement scientifique ?',
        solution: 'Au fait qu’elle est réfutable (falsifiable), c’est-à-dire qu’on peut concevoir des expériences susceptibles de la mettre en défaut.'
      }
    ],
    quiz: [
      {
        question: 'Quel penseur du XIXe siècle a fondé la psychanalyse et théorisé l’inconscient ?',
        options: ['Hegel', 'Sigmund Freud', 'Jean-Paul Sartre', 'Karl Popper'],
        correctIndex: 1,
        explanation: 'Freud montre que nos actes et rêves expriment des désirs inconscients.'
      },
      {
        question: 'À quel courant appartient la formule de Sartre « L’existence précède l’essence » ?',
        options: ['Le stoïcisme', 'L’existentialisme', 'L’empirisme', 'La scolastique'],
        correctIndex: 1,
        explanation: 'L’existentialisme met la liberté et l’engagement au cœur de la condition humaine.'
      },
      {
        question: 'Quel critère distingue selon Karl Popper la science des pseudo-sciences ?',
        options: ['L’infaillibilité absolue', 'La réfutabilité (falsifiabilité)', 'L’ancienneté du texte', 'L’unanimité politique'],
        correctIndex: 1,
        explanation: 'Une hypothèse scientifique doit pouvoir être testée et éventuellement réfutée par l’expérience.'
      },
      {
        question: 'Lequel de ces auteurs est un philosophe africain contemporain ?',
        options: ['Souleymane Bachir Diagne', 'Parménide', 'John Locke', 'Friedrich Nietzsche'],
        correctIndex: 0,
        explanation: 'Le philosophe sénégalais Souleymane Bachir Diagne travaille notamment sur l’épistémologie, Senghor, l’islam et l’universel.'
      }
    ],
    lexicon: [
      { term: 'Dialectique', definition: 'Mouvement de pensée ou d’histoire progressant par dépassement des contradictions.' },
      { term: 'Inconscient (Freud)', definition: 'Instance psychique contenant les pulsions et souvenirs refoulés échappant à la conscience.' },
      { term: 'Existentialisme', definition: 'Philosophie affirmant que l’homme se crée librement par ses choix et actes.' },
      { term: 'Réfutabilité', definition: 'Critère de Popper selon lequel une théorie scientifique doit être testable et potentiellement falsifiable.' }
    ]
  }
];
