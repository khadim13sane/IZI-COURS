/**
 * Données pédagogiques du module "Méthodo & Dissertations" (BFEM & Baccalauréat Sénégal).
 */

export const METHODO_GUIDES = [
  {
    id: 'dissertation-litteraire',
    title: 'Dissertation littéraire',
    subject: 'Français',
    level: '1ère · Terminale',
    duration: '4 h au Bac',
    summary:
      'Apprends à analyser une citation ou une question sur la littérature, formuler une problématique nuancée et construire un plan dialectique ou thématique appuyé sur des œuvres précises.',
    steps: {
      introduction: [
        'Amorce (contexte littéraire, courant ou question générale sans lieu commun).',
        'Présentation du sujet et citation exacte ou reformulation fidèle de l’énoncé.',
        'Problématique : question centrale qui met en tension les enjeux du sujet.',
        'Annonce du plan : présentation claire et fluide des deux ou trois grandes parties.'
      ],
      developpement: [
        'Structurer en 2 ou 3 grandes parties équilibrées, chacune divisée en 2 ou 3 sous-parties.',
        'Chaque paragraphe suit le schéma : Idée directrice → Explication → Exemple précis tiré d’une œuvre (auteur, titre, passage) → Bilan partiel.',
        'Rédiger une phrase de transition explicite entre chaque grande partie pour montrer la progression de la réflexion.'
      ],
      conclusion: [
        'Bilan synthétique : réponse claire et nuancée à la problématique posée en introduction.',
        'Ouverture pertinente : mise en perspective avec une autre œuvre, un autre genre ou une question contemporaine.'
      ]
    },
    tips: [
      'Ne récite jamais un résumé d’œuvre : utilise chaque exemple uniquement pour prouver ton argument.',
      'Cite toujours le nom de l’auteur et le titre de l’œuvre souligné (ou entre guillemets en numérique).'
    ]
  },
  {
    id: 'commentaire-compose',
    title: 'Commentaire composé',
    subject: 'Français',
    level: '1ère · Terminale',
    duration: '4 h au Bac',
    summary:
      'Découvre comment analyser conjointement le fond et la forme d’un texte littéraire (poème, extrait de roman ou scène de théâtre) sans jamais séparer les procédés du sens.',
    steps: {
      introduction: [
        'Présentation de l’auteur, de l’œuvre, du courant littéraire et situation précise de l’extrait.',
        'Projet de lecture (problématique) : ce qui fait l’originalité et l’intérêt du passage.',
        'Annonce des 2 ou 3 axes de lecture qui structurent ton commentaire.'
      ],
      developpement: [
        'Organiser par axes thématiques et stylistiques (jamais une simple paraphrase ligne par ligne).',
        'Toujours associer : Procédé littéraire repéré (métaphore, champ lexical, rythme, temps verbaux) + Citation courte entre guillemets + Effet produit sur le lecteur.',
        'Soigner les transitions entre les axes pour montrer comment le texte évolue.'
      ],
      conclusion: [
        'Synthèse des apports de chaque axe en réponse au projet de lecture.',
        'Élargissement vers un autre texte du même auteur ou du même mouvement littéraire.'
      ]
    },
    tips: [
      'Évite le catalogue de figures de style : une figure n’a d’intérêt que si tu expliques ce qu’elle exprime.',
      'Intègre les citations grammaticalement dans tes propres phrases.'
    ]
  },
  {
    id: 'dissertation-philosophique',
    title: 'Dissertation philosophique',
    subject: 'Philosophie',
    level: 'Terminale (S, L, G)',
    duration: '4 h au Bac',
    summary:
      'Maîtrise l’art de problématiser une question philosophique, de définir rigoureusement les concepts et de conduire une discussion critique appuyée sur les grands penseurs.',
    steps: {
      introduction: [
        'Amorce : partir d’un paradoxe, d’un constat concret ou d’une tension entre deux idées reçues.',
        'Analyse des termes du sujet et mise en évidence du problème philosophique (pourquoi la question mérite-t-elle d’être posée ?).',
        'Formulation nette de la problématique et annonce du cheminement (sans « nous verrons dans un premier temps » mécanique).'
      ],
      developpement: [
        'Partie I : Examen de la thèse la plus immédiate ou apparente, avec ses arguments et ses limites.',
        'Transition critique : montrer l’insuffisance de cette première réponse pour justifier le passage à la Partie II.',
        'Partie II : Approfondissement ou antithèse argumentée, appuyée sur des distinctions conceptuelles.',
        'Partie III : Dépassement et synthèse cohérente qui résout la tension posée au départ.'
      ],
      conclusion: [
        'Réponse ferme, claire et justifiée à la question du sujet (sans se contredire ni rester dans le flou).',
        'Rappel de l’enjeu humain, moral ou politique de la réflexion.'
      ]
    },
    tips: [
      'Une citation philosophique ne remplace jamais un argument : elle l’éclaire et doit être expliquée.',
      'Définis chaque notion clé du sujet dès l’introduction ou la première partie.'
    ]
  },
  {
    id: 'resume-de-texte',
    title: 'Résumé de texte & Discussion',
    subject: 'Français',
    level: '3ème (BFEM) · 1ère',
    duration: '2 h à 3 h',
    summary:
      'Apprends à contracter un texte argumentatif au quart de sa longueur (avec marge de tolérance) tout en restant fidèle à la pensée et à l’énonciation de l’auteur.',
    steps: {
      introduction: [
        'Lire le texte deux fois en repérant la thèse de l’auteur, les connecteurs logiques et la structure argumentative.',
        'Compter précisément le nombre de mots imposé (ex. 1/4 du texte, tolérance ± 10 %).'
      ],
      developpement: [
        'Reformuler chaque idée essentielle avec tes propres mots (aucun recopiage de phrases entières).',
        'Conserver le système d’énonciation du texte : si l’auteur dit « je » ou « nous », garde « je » ou « nous » (ne jamais écrire « L’auteur dit que… »).',
        'Respecter strictement l’ordre des idées du texte et l’enchaînement logique (cause, opposition, conséquence).'
      ],
      conclusion: [
        'Vérifier le décompte exact des mots et l’indiquer proprement à la fin du résumé.',
        'Pour la question de discussion associée : rédiger une mini-dissertation structurée (introduction, 2 parties, conclusion).'
      ]
    },
    tips: [
      'Ne donne jamais ton avis personnel dans le résumé : reste neutre et fidèle au texte.',
      'Supprime les exemples anecdotiques et les répétitions pour ne garder que l’idée directrice.'
    ]
  }
];

export const CORRECTED_DISSERTATIONS = [
  {
    id: 'diss-philo-liberte',
    subject: 'Philosophie',
    theme: 'Liberté',
    level: 'Terminale',
    title: 'La liberté consiste-t-elle à faire tout ce que l’on veut ?',
    prompt: 'Sujet : « La liberté consiste-t-elle à faire tout ce que l’on veut ? »',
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
        'En effet, comme le montre Jean-Jacques Rousseau dans Du contrat social, « l’impulsion du seul appétit est esclavage, et l’obéissance à la loi qu’on s’est prescrite est liberté ». Celui qui suit aveuglément ses envies ne se gouverne pas lui-même : il est gouverné par ses passions. Par ailleurs, la vie en société suppose que la liberté de chacun s’accorde avec celle des autres grâce à des règles justes.',
      transition2:
        'Il convient donc de dépasser l’opposition simpliste entre désir et règle pour comprendre que la véritable liberté s’accomplit dans l’autonomie.',
      conclusion:
        'En définitive, la liberté ne se réduit pas à l’arbitraire du « tout vouloir ». Elle suppose la capacité de réfléchir, de hiérarchiser ses choix par la raison et de reconnaître autrui comme un égal devant la loi.'
    }
  },
  {
    id: 'diss-philo-etat',
    subject: 'Philosophie',
    theme: 'État',
    level: 'Terminale',
    title: 'L’État est-il l’ennemi de la liberté individuelle ?',
    prompt: 'Sujet : « L’État est-il l’ennemi de la liberté individuelle ? »',
    problematique:
      'Comment une institution dotée du monopole de la contrainte légale peut-elle prétendre protéger la liberté des citoyens sans risquer de l’étouffer ?',
    plan: [
      {
        part: 'I. L’État perçu comme une menace pour les libertés individuelles',
        subparts: [
          'A. L’État impose des lois, des impôts et des sanctions qui limitent la sphère privée.',
          'B. La critique anarchiste ou anti-autoritaire : le pouvoir tend toujours à abuser de sa force.'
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
    subject: 'Philosophie',
    theme: 'Travail',
    level: 'Terminale',
    title: 'Le travail n’est-il qu’une contrainte pour l’homme ?',
    prompt: 'Sujet : « Le travail n’est-il qu’une contrainte pour l’homme ? »',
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
  },
  {
    id: 'diss-fr-engagee',
    subject: 'Français',
    theme: 'Littérature engagée',
    level: '1ère · Terminale',
    title: 'L’écrivain doit-il s’engager dans les luttes de son temps ?',
    prompt: 'Sujet : « Selon vous, la littérature doit-elle nécessairement s’engager pour défendre des causes sociales et politiques ? »',
    problematique:
      'La mission de l’écrivain est-elle d’éveiller les consciences face aux injustices de son époque, ou risque-t-il de sacrifier la beauté littéraire s’il transforme son œuvre en simple discours militant ?',
    plan: [
      {
        part: 'I. La littérature engagée : une arme de conscience et de liberté',
        subparts: [
          'A. Dénoncer l’oppression et l’injustice (Aimé Césaire, Cahier d’un retour au pays natal ; Ousmane Sembène, Les Bouts de bois de Dieu).',
          'B. Donner une voix aux sans-voix et éveiller l’esprit critique du lecteur (Jean-Paul Sartre, Qu’est-ce que la littérature ?).'
        ]
      },
      {
        part: 'II. Les risques d’une littérature purement militante et les droits de l’art',
        subparts: [
          'A. Le danger de la propagande : une œuvre réduite à un slogan vieillit vite.',
          'B. La littérature comme quête esthétique, évasion et exploration intime des sentiments (Romantisme, « l’art pour l’art »).'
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
    id: 'diss-fr-culture',
    subject: 'Français',
    theme: 'Culture africaine',
    level: '3ème · 1ère · Terminale',
    title: 'Tradition orale et modernité dans la littérature africaine',
    prompt: 'Sujet : « La littérature africaine écrite rompt-elle avec la tradition orale ou en est-elle le prolongement ? »',
    problematique:
      'En adoptant le livre et parfois la langue française, les écrivains africains s’éloignent-ils de l’oralité ancestrale, ou réinventent-ils au contraire la parole du griot dans une forme moderne ?',
    plan: [
      {
        part: 'I. Une rupture apparente liée au passage à l’écrit et au monde moderne',
        subparts: [
          'A. Le passage de la performance collective du conteur à la lecture solitaire.',
          'B. L’usage d’une langue étrangère et des genres européens (roman, théâtre écrit).'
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
        'Chez Birago Diop, dans Les Contes d’Amadou Koumba, la prose française retrouve les tournures, les silences et l’humour du conteur traditionnel. De même, Léopold Sédar Senghor célèbre le rythme des tam-tams et des instruments traditionnels comme la kora pour affirmer la vitalité de la Négritude tout en s’ouvrant à l’universel.',
      transition2:
        'C’est pourquoi le livre devient moins un substitut qu’un allié précieux de la mémoire collective.',
      conclusion:
        'En somme, loin de trahir la tradition orale, la littérature africaine écrite en assure la continuité et le rayonnement auprès des nouvelles générations.'
    }
  }
];

export const QUOTES_BANK = [
  {
    id: 'quote-senghor-culture',
    author: 'Léopold Sédar Senghor',
    work: 'Liberté I',
    movement: 'Négritude',
    theme: 'Culture africaine',
    quote: 'La culture est au début et à la fin du développement.',
    usageContext: 'Idéal en introduction ou Partie III d’une dissertation sur le rôle de la culture, de l’éducation ou de la tradition dans le progrès d’une société.'
  },
  {
    id: 'quote-cesaire-negritude',
    author: 'Aimé Césaire',
    work: 'Cahier d’un retour au pays natal',
    movement: 'Négritude',
    theme: 'Littérature engagée',
    quote: 'Ma bouche sera la bouche des malheurs qui n’ont point de bouche, ma voix, la liberté de celles qui s’affaissent au cachot du désespoir.',
    usageContext: 'Parfait pour illustrer le rôle du poète engagé qui prête sa voix aux opprimés.'
  },
  {
    id: 'quote-hampate-ba',
    author: 'Amadou Hampâté Bâ',
    work: 'Discours à l’UNESCO (1960)',
    movement: 'Négritude',
    theme: 'Culture africaine',
    quote: 'En Afrique, un vieillard qui meurt est une bibliothèque qui brûle.',
    usageContext: 'Incontournable pour montrer la valeur de la transmission orale et de la mémoire des anciens.'
  },
  {
    id: 'quote-mariama-ba',
    author: 'Mariama Bâ',
    work: 'Une si longue lettre',
    movement: 'Réalisme',
    theme: 'Littérature engagée',
    quote: 'Les livres sont une arme pacifique mais sûre.',
    usageContext: 'Utile pour défendre l’éducation, la lecture et l’émancipation par le savoir.'
  },
  {
    id: 'quote-rousseau-liberte',
    author: 'Jean-Jacques Rousseau',
    work: 'Du contrat social',
    movement: 'Lumières',
    theme: 'Liberté',
    quote: 'L’impulsion du seul appétit est esclavage, et l’obéissance à la loi qu’on s’est prescrite est liberté.',
    usageContext: 'Référence centrale en Philosophie pour distinguer le caprice de la véritable liberté morale et civique.'
  },
  {
    id: 'quote-montesquieu-etat',
    author: 'Montesquieu',
    work: 'De l’esprit des lois',
    movement: 'Lumières',
    theme: 'État',
    quote: 'La liberté est le droit de faire tout ce que les lois permettent.',
    usageContext: 'Permet de montrer que la loi juste ne détruit pas la liberté mais en fixe le cadre protecteur.'
  },
  {
    id: 'quote-kant-morale',
    author: 'Emmanuel Kant',
    work: 'Fondements de la métaphysique des mœurs',
    movement: 'Philosophie morale & politique',
    theme: 'Liberté',
    quote: 'Agis de telle sorte que tu traites l’humanité aussi bien dans ta personne que dans la personne de tout autre toujours en même temps comme une fin, et jamais simplement comme un moyen.',
    usageContext: 'Citation clé sur la dignité humaine, le respect d’autrui et l’éthique du travail.'
  },
  {
    id: 'quote-hugo-romantisme',
    author: 'Victor Hugo',
    work: 'Les Contemplations',
    movement: 'Romantisme',
    theme: 'Littérature engagée',
    quote: 'Fonction du poète : il marche devant les peuples comme une lumière et leur montre le chemin.',
    usageContext: 'Pertinent pour illustrer la mission morale et sociale du poète romantique.'
  },
  {
    id: 'quote-balzac-realisme',
    author: 'Honoré de Balzac',
    work: 'Avant-propos de La Comédie humaine',
    movement: 'Réalisme',
    theme: 'Culture africaine',
    quote: 'La Société française allait être l’historien, je ne devais être que le secrétaire.',
    usageContext: 'Utile pour définir le projet réaliste : observer fidèlement la société et les mœurs de son époque.'
  },
  {
    id: 'quote-voltaire-travail',
    author: 'Voltaire',
    work: 'Candide',
    movement: 'Lumières',
    theme: 'Travail',
    quote: 'Le travail éloigne de nous trois grands maux : l’ennui, le vice et le besoin.',
    usageContext: 'Idéal pour conclure ou nuancer un devoir sur la valeur morale et pratique du travail.'
  }
];
