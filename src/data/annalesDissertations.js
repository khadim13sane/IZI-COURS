/**
 * Banque structurée "Annales de dissertation (2020 – 2025)" — Daraji Sénégal.
 * Strictement cloisonnée entre 3ème (BFEM) et Terminale (BAC).
 * Format JSON propre (annee, session, enonce, bareme, corrige) prêt pour mise à jour
 * directe avec les sujets officiels DEXCO / Office du Bac.
 */

export const ANNALES_DISSERTATIONS = [
  /* =========================================================================
     3ème — BFEM (2025 à 2020) — Collège uniquement
     ========================================================================= */
  {
    id: 'bfem-diss-2025',
    classe: '3eme',
    examBadge: 'BFEM',
    matiere: 'Français',
    annee: 2025,
    session: 'Session 2025',
    duree: '2 h 00',
    bareme: '20 points',
    theme: 'Numérique',
    titre: 'Téléphone portable, réseaux sociaux et réussite scolaire',
    enonce:
      'De plus en plus de collégiens passent plusieurs heures par jour sur leur téléphone portable et les réseaux sociaux. Certains parents estiment que cela nuit gravement aux études, tandis que d’autres jeunes affirment que le numérique aide à mieux apprendre. Dans un devoir structuré, exposez les deux points de vue puis donnez votre avis personnel appuyé sur des exemples précis.',
    consignes:
      'Rédigez une introduction, un développement organisé en paragraphes reliés par des transitions claires et une conclusion (environ 2 pages).',
    corrige: {
      analyse:
        'Le sujet porte sur l’usage du téléphone portable et des réseaux sociaux chez les collégiens. Il demande un plan équilibré (avantages et risques) suivi d’une prise de position nuancée.',
      problematique:
        'Le téléphone portable est-il un obstacle à la réussite scolaire du collégien ou peut-il devenir un allié précieux lorsqu’il est utilisé avec discipline ?',
      plan: [
        {
          part: 'I. Les dangers d’un usage excessif du téléphone et des réseaux sociaux',
          subparts: [
            'A. Perte de temps de révision, manque de sommeil et baisse de concentration en classe.',
            'B. Exposition aux rumeurs, aux distractions permanentes et appauvrissement de l’orthographe.'
          ]
        },
        {
          part: 'II. Les atouts réels du numérique au service des apprentissages',
          subparts: [
            'A. Accès rapide aux cours, aux exercices corrigés, aux dictionnaires et aux révisions hors ligne.',
            'B. Entraide scolaire entre camarades (groupes d’étude, partage de fiches).'
          ]
        },
        {
          part: 'III. Une utilisation responsable et encadrée (avis personnel)',
          subparts: [
            'A. Fixer des horaires précis pour réviser sans notifications.',
            'B. Associer cahiers sur papier et outils numériques utiles.'
          ]
        }
      ],
      introductionModele:
        'Aujourd’hui, le téléphone portable occupe une place centrale dans le quotidien des jeunes Sénégalais. Si certains parents s’inquiètent de son impact sur les résultats scolaires, beaucoup d’élèves y voient un outil moderne d’apprentissage. Le numérique est-il donc un frein aux études ou un levier de réussite lorsqu’il est bien maîtrisé ?',
      conclusionModele:
        'En conclusion, le téléphone portable n’est ni totalement mauvais ni automatiquement bénéfique : tout dépend de l’usage qu’en fait l’élève. Utilisé avec mesure et discipline, il complète efficacement les cahiers et les livres pour réussir au collège.',
      citationsUtiles: [
        '« Les livres sont une arme pacifique mais sûre. » — Mariama Bâ, Une si longue lettre',
        '« Science sans conscience n’est que ruine de l’âme. » — François Rabelais'
      ]
    }
  },
  {
    id: 'bfem-diss-2024',
    classe: '3eme',
    examBadge: 'BFEM',
    matiere: 'Français',
    annee: 2024,
    session: 'Session 2024',
    duree: '2 h 00',
    bareme: '20 points',
    theme: 'Solidarité',
    titre: 'L’esprit de solidarité et d’entraide dans nos quartiers',
    enonce:
      'On dit souvent que dans les grandes villes modernes, chacun vit désormais pour soi et que la solidarité d’autrefois tend à disparaître. Partagez-vous ce constat ? Vous appuierez votre réflexion sur des exemples tirés de la vie quotidienne au Sénégal.',
    consignes:
      'Construisez un développement clair en deux ou trois parties avec des exemples concrets et soignez la langue.',
    corrige: {
      analyse:
        'Le sujet interroge la vitalité des valeurs de solidarité (teranga, entraide de quartier, soutien familial) face à l’urbanisation et au rythme de la vie moderne.',
      problematique:
        'L’individualisme des grandes villes a-t-il réellement fait disparaître la solidarité, ou l’entraide continue-t-elle de vivre sous des formes renouvelées ?',
      plan: [
        {
          part: 'I. Les signes d’un recul apparent de la solidarité en ville',
          subparts: [
            'A. Le rythme de travail chargé et l’éloignement géographique limitent les visites entre voisins.',
            'B. Le coût de la vie pousse parfois les familles à se replier sur elles-mêmes.'
          ]
        },
        {
          part: 'II. La permanence et le renouveau de l’entraide au Sénégal',
          subparts: [
            'A. Les cérémonies familiales, les tontines et l’accueil chaleureux (teranga) restent très vivants.',
            'B. Les associations de jeunes, journées de nettoyage citoyen et cagnottes solidaires mobilisent tout un quartier.'
          ]
        }
      ],
      introductionModele:
        'La solidarité et l’hospitalité occupent depuis toujours une place essentielle dans la société sénégalaise. Pourtant, face à la croissance rapide des villes, certains regrettent un recul de l’entraide entre voisins. La solidarité est-elle vraiment en voie de disparition ou se transforme-t-elle aujourd’hui ?',
      conclusionModele:
        'En définitive, malgré les défis de la vie moderne, l’esprit d’entraide demeure vivant dans nos quartiers. Il appartient à chaque jeune de le cultiver chaque jour à l’école comme dans sa famille.',
      citationsUtiles: [
        '« Un seul doigt ne peut pas ramasser un caillou. » — Proverbe africain',
        '« La culture est au début et à la fin du développement. » — Léopold Sédar Senghor'
      ]
    }
  },
  {
    id: 'bfem-diss-2023',
    classe: '3eme',
    examBadge: 'BFEM',
    matiere: 'Français',
    annee: 2023,
    session: 'Session 2023',
    duree: '2 h 00',
    bareme: '20 points',
    theme: 'Traditions et modernité',
    titre: 'Peut-on être moderne tout en restant fidèle à ses traditions ?',
    enonce:
      'Certains jeunes pensent que pour réussir dans le monde moderne, il faut abandonner les coutumes et les langues traditionnelles. D’autres estiment au contraire que nos traditions sont une force. Qu’en pensez-vous ?',
    consignes:
      'Présentez une réflexion organisée avec des arguments précis, des transitions et des exemples tirés de votre culture ou de vos lectures.',
    corrige: {
      analyse:
        'Le sujet oppose tradition et modernité et invite l’élève à montrer que l’ouverture au progrès n’oblige pas à renier son identité culturelle.',
      problematique:
        'La modernité impose-t-elle de tourner le dos à nos traditions, ou faut-il au contraire s’enraciner dans sa culture pour mieux s’ouvrir au monde ?',
      plan: [
        {
          part: 'I. Pourquoi certains jeunes opposent tradition et modernité',
          subparts: [
            'A. L’attrait des technologies, des modes internationales et des métiers nouveaux.',
            'B. La volonté de dépasser certaines pratiques dépassées ou contraignantes.'
          ]
        },
        {
          part: 'II. Les traditions comme socle de valeurs et d’identité',
          subparts: [
            'A. Le respect des anciens, le sens de l’honneur, la parole donnée et la richesse des langues nationales.',
            'B. L’héritage des contes et proverbes (Birago Diop, Amadou Hampâté Bâ).'
          ]
        },
        {
          part: 'III. Réussir l’alliance entre enracinement et ouverture',
          subparts: [
            'A. Garder ce qui unit et élève dans la tradition tout en adoptant les progrès scientifiques.',
            'B. Être fier de sa culture pour dialoguer d’égal à égal avec le monde.'
          ]
        }
      ],
      introductionModele:
        'À l’heure de la mondialisation, les jeunes grandissent entre l’héritage familial et les innovations technologiques. Certains jugent les coutumes incompatibles avec le progrès, tandis que d’autres y voient un repère précieux. Peut-on donc être pleinement moderne sans renier ses traditions ?',
      conclusionModele:
        'En somme, tradition et modernité ne sont pas ennemies. Comme un arbre qui a besoin de racines profondes pour grandir, le jeune d’aujourd’hui s’appuie sur ses valeurs culturelles pour construire l’avenir.',
      citationsUtiles: [
        '« En Afrique, un vieillard qui meurt est une bibliothèque qui brûle. » — Amadou Hampâté Bâ',
        '« Écoute plus souvent les choses que les êtres. » — Birago Diop'
      ]
    }
  },
  {
    id: 'bfem-diss-2022',
    classe: '3eme',
    examBadge: 'BFEM',
    matiere: 'Français',
    annee: 2022,
    session: 'Session 2022',
    duree: '2 h 00',
    bareme: '20 points',
    theme: 'Environnement',
    titre: 'Protéger l’environnement et lutter contre les déchets plastiques',
    enonce:
      'Dans de nombreuses localités, les sachets plastiques, les dépôts d’ordures et la coupe abusive des arbres menacent le cadre de vie. Quel rôle les jeunes et l’école peuvent-ils jouer pour protéger l’environnement ?',
    consignes:
      'Après avoir rappelé les conséquences de la pollution sur notre quotidien, proposez des actions concrètes menées par les élèves et les citoyens.',
    corrige: {
      analyse:
        'Sujet civique et écologique très fréquent au collège : constats concrets (déchets, déforestation, inondations) suivis de solutions accessibles aux jeunes.',
      problematique:
        'Face à la dégradation de notre cadre de vie, comment les jeunes et l’école peuvent-ils agir efficacement pour préserver l’environnement ?',
      plan: [
        {
          part: 'I. Les conséquences graves de la pollution et de la déforestation',
          subparts: [
            'A. Insalubrité, maladies liées aux eaux stagnantes et obstruction des caniveaux lors de l’hivernage.',
            'B. Avancée du désert, chaleur accrue et disparition des espaces verts.'
          ]
        },
        {
          part: 'II. Le rôle décisif de l’école et de la jeunesse',
          subparts: [
            'A. Sensibiliser par des clubs environnement, affiches et gestes simples (poubelles, sacs réutilisables).',
            'B. Organiser des campagnes de reboisement (journée de l’arbre) et de nettoyage dans les établissements et quartiers.'
          ]
        }
      ],
      introductionModele:
        'La propreté de nos rues et la préservation des arbres concernent directement la santé et l’avenir de tous. Pourtant, les déchets plastiques et la déforestation fragilisent notre environnement. Quel rôle concret les élèves et l’école peuvent-ils jouer pour inverser cette tendance ?',
      conclusionModele:
        'En conclusion, protéger l’environnement n’est pas seulement l’affaire des autorités : chaque geste quotidien d’un collégien contribue à bâtir un Sénégal plus propre et plus vert.',
      citationsUtiles: [
        '« Nous n’héritons pas de la terre de nos ancêtres, nous l’empruntons à nos enfants. » — Proverbe'
      ]
    }
  },
  {
    id: 'bfem-diss-2021',
    classe: '3eme',
    examBadge: 'BFEM',
    matiere: 'Français',
    annee: 2021,
    session: 'Session 2021',
    duree: '2 h 00',
    bareme: '20 points',
    theme: 'Jeunesse',
    titre: 'Le sport : simple loisir ou véritable école de vie pour les jeunes ?',
    enonce:
      'Au Sénégal, le sport (football, lutte, athlétisme, basket-ball) passionne la jeunesse. Selon vous, la pratique sportive est-elle seulement un divertissement ou constitue-t-elle aussi une véritable école de vie ?',
    consignes:
      'Développez votre réponse en vous appuyant sur des exemples précis issus du sport scolaire ou national.',
    corrige: {
      analyse:
        'Le sujet invite à montrer les deux dimensions du sport : le plaisir du jeu et ses vertus éducatives (santé, discipline, esprit d’équipe, fair-play).',
      problematique:
        'Au-delà du plaisir et du spectacle, en quoi la pratique sportive forme-t-elle le caractère et la citoyenneté des jeunes ?',
      plan: [
        {
          part: 'I. Le sport comme source de détente, de santé et de joie collective',
          subparts: [
            'A. Se dépenser après les cours, renforcer sa santé physique et évacuer le stress.',
            'B. Rassembler les supporters dans la joie lors des tournois de quartier ou matchs nationaux.'
          ]
        },
        {
          part: 'II. Le sport comme véritable école de vie et de valeurs',
          subparts: [
            'A. Apprentissage de l’effort régulier, de la persévérance et du respect des règles.',
            'B. Esprit d’équipe, solidarité et respect de l’adversaire dans la victoire comme dans la défaite.'
          ]
        }
      ],
      introductionModele:
        'Des terrains de quartier aux compétitions scolaires, le sport occupe une place immense dans la vie des jeunes Sénégalais. S’il procure d’abord du plaisir et de l’émotion, ne transmet-il pas aussi des valeurs essentielles pour la vie en société ?',
      conclusionModele:
        'En définitive, le sport dépasse largement le simple loisir : pratiqué avec fair-play, il forge des jeunes en bonne santé, disciplinés et solidaires.',
      citationsUtiles: [
        '« Un esprit sain dans un corps sain. » — Juvénal'
      ]
    }
  },
  {
    id: 'bfem-diss-2020',
    classe: '3eme',
    examBadge: 'BFEM',
    matiere: 'Français',
    annee: 2020,
    session: 'Session 2020',
    duree: '2 h 00',
    bareme: '20 points',
    theme: 'Éducation',
    titre: 'L’importance de l’éducation des filles pour le développement',
    enonce:
      '« Instruire une fille, c’est instruire toute une nation. » Expliquez cette affirmation et montrez, à l’aide d’exemples concrets, pourquoi le maintien des filles à l’école est essentiel pour l’avenir d’un pays.',
    consignes:
      'Expliquez d’abord la citation, puis développez vos arguments de façon structurée.',
    corrige: {
      analyse:
        'Sujet classique d’éducation civique et de français au collège : montrer l’impact de la scolarisation des filles sur leur autonomie, leur famille et toute la société.',
      problematique:
        'En quoi l’instruction et le maintien des filles à l’école constituent-ils un pilier indispensable du progrès social et économique ?',
      plan: [
        {
          part: 'I. L’école comme clé de l’autonomie et de l’épanouissement de la jeune fille',
          subparts: [
            'A. Accéder à des métiers qualifiés (médecin, ingénieure, enseignante, entrepreneure).',
            'B. Connaître ses droits et participer activement aux décisions qui la concernent.'
          ]
        },
        {
          part: 'II. Les bénéfices durables pour la famille et toute la nation',
          subparts: [
            'A. Une mère instruite accompagne mieux la santé et la scolarité de ses enfants.',
            'B. Un pays qui valorise tous ses talents accélère son développement (Mariama Bâ).'
          ]
        }
      ],
      introductionModele:
        'L’éducation est le moteur du progrès de toute société. Pourtant, les filles rencontrent parfois encore des obstacles pour poursuivre leurs études. Pourquoi dit-on avec justesse qu’« instruire une fille, c’est instruire toute une nation » ?',
      conclusionModele:
        'En somme, garantir à chaque fille le droit d’étudier jusqu’au bout de ses ambitions est à la fois une exigence de justice et le meilleur investissement pour l’avenir du pays.',
      citationsUtiles: [
        '« Les livres sont une arme pacifique mais sûre. » — Mariama Bâ, Une si longue lettre'
      ]
    }
  },

  /* =========================================================================
     Terminale — BAC (2025 à 2020) — Français & Philosophie
     ========================================================================= */
  {
    id: 'bac-diss-fr-2025',
    classe: 'terminale',
    examBadge: 'BAC',
    matiere: 'Français',
    annee: 2025,
    session: 'Session 2025',
    duree: '4 h 00',
    bareme: '20 points',
    theme: 'Littérature & Société',
    titre: 'Le roman africain : témoignage social ou création esthétique ?',
    enonce:
      'Un critique contemporain affirme : « Le roman africain n’a de valeur que lorsqu’il dénonce les maux de la société. » Dans un développement structuré appuyé sur des œuvres précises, vous discuterez cette affirmation.',
    consignes:
      'Rédigez une dissertation littéraire complète (introduction, plan dialectique en 2 ou 3 parties, transitions, conclusion).',
    corrige: {
      analyse:
        'Le sujet porte sur la fonction du roman africain : faut-il le réduire à une fonction militante et sociale, ou reconnaître aussi sa dimension esthétique et universelle ?',
      problematique:
        'Le roman africain tire-t-il uniquement sa grandeur de la dénonciation sociale, ou doit-il son rayonnement à l’alliance entre lucidité critique et création artistique ?',
      plan: [
        {
          part: 'I. Le roman africain comme miroir critique et arme contre les injustices',
          subparts: [
            'A. Dénonciation coloniale et sociale (Ousmane Sembène, Les Bouts de bois de Dieu ; Ferdinand Oyono).',
            'B. Remise en cause des inégalités de genre et de pouvoir (Mariama Bâ, Une si longue lettre ; Ahmadou Kourouma).'
          ]
        },
        {
          part: 'II. Les limites d’une lecture uniquement militante : la richesse esthétique et humaine',
          subparts: [
            'A. L’exploration de l’intime, de la mémoire et de la quête identitaire (Cheikh Hamidou Kane, L’Aventure ambiguë).',
            'B. L’invention linguistique et poétique (oralité, humour, construction narrative).'
          ]
        },
        {
          part: 'III. L’unité du fond et de la forme dans les chefs-d’œuvre',
          subparts: [
            'A. C’est la beauté du style qui donne une portée durable au témoignage.',
            'B. Le romancier éclaire la condition humaine universelle à partir de son ancrage africain.'
          ]
        }
      ],
      introductionModele:
        'Depuis ses débuts, le roman africain a accompagné les grandes mutations historiques et sociales du continent. Faut-il pour autant réduire sa valeur à la seule dénonciation des travers sociaux, au risque d’oublier son ambition proprement littéraire ?',
      conclusionModele:
        'En définitive, si la critique sociale nourrit puissamment le roman africain, c’est par la singularité de son écriture et la profondeur de ses personnages qu’il s’impose durablement dans la littérature universelle.',
      citationsUtiles: [
        '« La culture est au début et à la fin du développement. » — Léopold Sédar Senghor',
        '« Les livres sont une arme pacifique mais sûre. » — Mariama Bâ'
      ]
    }
  },
  {
    id: 'bac-diss-philo-2024',
    classe: 'terminale',
    examBadge: 'BAC',
    matiere: 'Philosophie',
    annee: 2024,
    session: 'Session 2024',
    duree: '4 h 00',
    bareme: '20 points',
    theme: 'Science & Technique',
    titre: 'Le progrès technique garantit-il le progrès moral de l’humanité ?',
    enonce:
      'Sujet : « Le progrès technique s’accompagne-t-il nécessairement d’un progrès moral ? »',
    consignes:
      'Problématisez la question, définissez les concepts clés (technique, progrès, morale) et appuyez-vous sur des références philosophiques précises.',
    corrige: {
      analyse:
        'Le sujet interroge le lien entre puissance matérielle (technique) et élévation éthique (morale). Le mot « nécessairement » appelle une nuance critique.',
      problematique:
        'Si la technique améliore les conditions matérielles de vie, suffit-elle à rendre l’homme plus juste, ou exige-t-elle au contraire un surcroît de responsabilité morale ?',
      plan: [
        {
          part: 'I. La technique comme instrument de libération et d’amélioration humaine',
          subparts: [
            'A. Descartes : se rendre « comme maîtres et possesseurs de la nature » pour soulager la peine et la maladie.',
            'B. L’accès élargi au savoir et à la communication favorise l’émancipation.'
          ]
        },
        {
          part: 'II. Les dérives possibles : quand la puissance technique dépasse la sagesse',
          subparts: [
            'A. Rousseau : les sciences et les arts peuvent accroître les inégalités sans purifier les mœurs.',
            'B. Armes modernes, crise écologique et usages abusifs des données numériques.'
          ]
        },
        {
          part: 'III. Subordonner la technique à une éthique de la responsabilité',
          subparts: [
            'A. Bergson : le corps agrandi par la technique attend un « supplément d’âme ».',
            'B. Hans Jonas : principe responsabilité envers les générations futures.'
          ]
        }
      ],
      introductionModele:
        'Des avancées médicales à l’intelligence artificielle, le progrès technique transforme notre quotidien à un rythme inédit. Pour autant, disposer d’outils plus puissants rend-il automatiquement l’humanité plus juste et plus sage ? Il convient d’examiner si le progrès technique entraîne nécessairement un progrès moral.',
      conclusionModele:
        'Ainsi, le progrès technique est ambivalent : il offre des moyens nouveaux mais ne fixe pas les fins. Seule une conscience morale vigilante permet de mettre la technique au service de la dignité humaine.',
      citationsUtiles: [
        '« Le corps agrandi attend un supplément d’âme. » — Henri Bergson',
        '« Agis de telle sorte que tu traites l’humanité toujours en même temps comme une fin. » — Emmanuel Kant'
      ]
    }
  },
  {
    id: 'bac-diss-fr-2023',
    classe: 'terminale',
    examBadge: 'BAC',
    matiere: 'Français',
    annee: 2023,
    session: 'Session 2023',
    duree: '4 h 00',
    bareme: '20 points',
    theme: 'Poésie & Engagement',
    titre: 'La poésie face aux drames de l’histoire',
    enonce:
      'Aimé Césaire écrivait que sa bouche serait « la bouche des malheurs qui n’ont point de bouche ». Selon vous, la poésie a-t-elle pour vocation première de témoigner des souffrances humaines ou d’offrir un refuge dans la beauté ?',
    consignes:
      'Vous répondrez de manière organisée en illustrant vos arguments par des poètes francophones et africains.',
    corrige: {
      analyse:
        'Sujet centré sur la double vocation de la poésie : engagement historique (Négritude, Résistance, Romantisme social) vs quête esthétique et lyrique.',
      problematique:
        'La poésie doit-elle choisir entre le cri engagé face à l’histoire et la recherche de l’harmonie esthétique, ou puise-t-elle sa force dans leur union ?',
      plan: [
        {
          part: 'I. La poésie comme cri de révolte et mémoire des opprimés',
          subparts: [
            'A. Aimé Césaire (Cahier d’un retour au pays natal) et David Diop (Coups de pilon).',
            'B. Victor Hugo (Les Châtiments) : le poète comme conscience morale de son siècle.'
          ]
        },
        {
          part: 'II. La poésie comme refuge, contemplation et célébration du beau',
          subparts: [
            'A. Évasion lyrique, amour et nature (Lamartine, Baudelaire).',
            'B. Musicalité du vers et célébration sereine de la culture (Senghor, Chants d’ombre).'
          ]
        },
        {
          part: 'III. Transfigurer la douleur par la beauté du verbe',
          subparts: [
            'A. La force d’un poème engagé tient à la puissance de ses images et de son rythme.',
            'B. Nommer la souffrance avec beauté, c’est déjà restaurer la dignité humaine.'
          ]
        }
      ],
      introductionModele:
        'Face aux tragédies de l’histoire, nombreux sont les poètes qui ont refusé le silence pour prêter leur voix aux opprimés. Pourtant, la poésie ne cherche-t-elle pas aussi à créer un espace d’harmonie et de consolation ? Il faut donc interroger la véritable vocation de la parole poétique.',
      conclusionModele:
        'En conclusion, la poésie ne choisit pas entre témoignage et beauté : elle rend l’indignation inoubliable grâce à la magie du langage.',
      citationsUtiles: [
        '« Ma bouche sera la bouche des malheurs qui n’ont point de bouche. » — Aimé Césaire',
        '« Fonction du poète : il marche devant les peuples comme une lumière. » — Victor Hugo'
      ]
    }
  },
  {
    id: 'bac-diss-philo-2022',
    classe: 'terminale',
    examBadge: 'BAC',
    matiere: 'Philosophie',
    annee: 2022,
    session: 'Session 2022',
    duree: '4 h 00',
    bareme: '20 points',
    theme: 'Culture & Diversité',
    titre: 'La diversité des cultures est-elle un obstacle à l’unité du genre humain ?',
    enonce:
      'Sujet : « La diversité des cultures est-elle un obstacle à l’unité de l’humanité ? »',
    consignes:
      'Analysez les notions de culture, d’universel et d’ethnocentrisme dans une dissertation rigoureusement structurée.',
    corrige: {
      analyse:
        'Sujet majeur au Baccalauréat : distinguer la diversité enrichissante du repli identitaire (ethnocentrisme) et définir un universel ouvert.',
      problematique:
        'Les différences culturelles condamnent-elles les peuples à l’incompréhension, ou constituent-elles au contraire la richesse même d’une humanité unie par le dialogue ?',
      plan: [
        {
          part: 'I. Comment la différence culturelle peut engendrer incompréhension et conflits',
          subparts: [
            'A. L’ethnocentrisme : juger les autres cultures à partir de ses propres normes (Lévi-Strauss, Race et Histoire).',
            'B. Le repli identitaire qui transforme la différence en exclusion.'
          ]
        },
        {
          part: 'II. La diversité culturelle comme richesse commune de l’humanité',
          subparts: [
            'A. Chaque culture apporte des réponses originales aux questions humaines (langues, arts, sagesses).',
            'B. L’uniformisation appauvrirait la créativité humaine.'
          ]
        },
        {
          part: 'III. Bâtir l’unité humaine par le dialogue des cultures',
          subparts: [
            'A. Léopold Sédar Senghor : « la Civilisation de l’Universel » comme « rendez-vous du donner et du recevoir ».',
            'B. Reconnaître des droits humains universels tout en respectant la pluralité des expressions culturelles.'
          ]
        }
      ],
      introductionModele:
        'Langues, croyances, arts et coutumes dessinent une extraordinaire mosaïque humaine. Pourtant, cette pluralité nourrit parfois les préjugés et les conflits. Dès lors, la diversité des cultures empêche-t-elle l’unité de l’humanité, ou en est-elle la condition féconde ?',
      conclusionModele:
        'En définitive, ce n’est pas la diversité des cultures qui divise les hommes, mais l’intolérance. L’unité du genre humain se construit dans le respect mutuel et le dialogue.',
      citationsUtiles: [
        '« Le barbare, c’est d’abord l’homme qui croit à la barbarie. » — Claude Lévi-Strauss',
        '« La culture est au début et à la fin du développement. » — Léopold Sédar Senghor'
      ]
    }
  },
  {
    id: 'bac-diss-fr-2021',
    classe: 'terminale',
    examBadge: 'BAC',
    matiere: 'Français',
    annee: 2021,
    session: 'Session 2021',
    duree: '4 h 00',
    bareme: '20 points',
    theme: 'Théâtre & Morale',
    titre: 'Le théâtre corrige-t-il les mœurs en faisant rire ?',
    enonce:
      'Reprenant la formule latine « Castigat ridendo mores », Molière affirme que la comédie corrige les mœurs par le rire. Pensez-vous que le théâtre puisse réellement transformer les comportements humains ?',
    consignes:
      'Appuyez votre réflexion sur des pièces classiques ou africaines étudiées au lycée.',
    corrige: {
      analyse:
        'Question classique sur la fonction morale du théâtre (comédie et tragédie) : pouvoir critique du rire vs limites de l’art sur la nature humaine.',
      problematique:
        'Le rire théâtral suffit-il à corriger les défauts des hommes, ou son rôle est-il plutôt d’éveiller la lucidité du spectateur sans prétendre le réformer par force ?',
      plan: [
        {
          part: 'I. La force critique du rire au théâtre',
          subparts: [
            'A. Ridiculiser l’hypocrisie, l’avarice ou la vanité (Molière, Tartuffe, L’Avare).',
            'B. Dénoncer les abus de pouvoir et de coutume avec humour (Guillaume Oyônô Mbia, Trois prétendants… un mari).'
          ]
        },
        {
          part: 'II. Les limites de la portée morale du rire',
          subparts: [
            'A. Le spectateur rit souvent des défauts d’autrui sans se reconnaître lui-même (critique de Rousseau).',
            'B. Certains drames exigent le sérieux tragique plutôt que la comédie.'
          ]
        },
        {
          part: 'III. Le théâtre comme miroir de conscience collective',
          subparts: [
            'A. Le théâtre ouvre un espace public de débat et d’empathie.',
            'B. Plaire et instruire restent inséparables sur scène.'
          ]
        }
      ],
      introductionModele:
        'Depuis l’Antiquité, le théâtre rassemble les spectateurs pour les divertir mais aussi pour les interroger sur leurs propres travers. Toutefois, faire rire des défauts humains suffit-il véritablement à corriger les mœurs ?',
      conclusionModele:
        'Si le théâtre ne métamorphose pas instantanément les spectateurs, le rire qu’il suscite éveille le sens critique et rend les travers sociaux plus difficiles à accepter.',
      citationsUtiles: [
        '« Le devoir de la comédie est de corriger les hommes en les divertissant. » — Molière'
      ]
    }
  },
  {
    id: 'bac-diss-philo-2020',
    classe: 'terminale',
    examBadge: 'BAC',
    matiere: 'Philosophie',
    annee: 2020,
    session: 'Session 2020',
    duree: '4 h 00',
    bareme: '20 points',
    theme: 'Justice & Droit',
    titre: 'Suffit-il d’obéir aux lois pour être juste ?',
    enonce:
      'Sujet : « Suffit-il d’obéir aux lois pour être juste ? »',
    consignes:
      'Distinguez soigneusement légalité et légitimité (droit positif et justice morale) dans un développement argumenté.',
    corrige: {
      analyse:
        'Distinction fondamentale de la philosophie politique : ce qui est légal (conforme à la loi écrite) n’est pas toujours légitime (conforme à la justice morale).',
      problematique:
        'Si le respect des lois garantit l’ordre et l’égalité devant le droit, l’existence de lois historiquement injustes ne montre-t-elle pas que la justice exige davantage que la simple obéissance légale ?',
      plan: [
        {
          part: 'I. Obéir aux lois comme fondement premier de la justice civile',
          subparts: [
            'A. La loi commune protège contre l’arbitraire individuel (Montesquieu, Rousseau).',
            'B. Socrate dans le Criton : respecter les lois de la cité pour ne pas détruire l’ordre public.'
          ]
        },
        {
          part: 'II. Les limites de la légalité : quand la loi contredit la justice',
          subparts: [
            'A. L’histoire connaît des lois légales mais profondément injustes (esclavage, apartheid, ségrégation).',
            'B. Antigone face à Créon : opposition entre décret humain et loi morale universelle.'
          ]
        },
        {
          part: 'III. Être juste : respecter les lois justes et améliorer les lois imparfaites',
          subparts: [
            'A. La justice exige à la fois l’équité (Aristote) et l’esprit critique citoyen.',
            'B. La démocratie permet de réformer pacifiquement les lois au nom des droits humains.'
          ]
        }
      ],
      introductionModele:
        'Dans un État de droit, le citoyen juste semble d’abord être celui qui respecte scrupuleusement les lois de son pays. Pourtant, l’histoire rappelle que certaines lois ont jadis légalisé l’oppression. Obéir aux lois suffit-il donc à être juste ?',
      conclusionModele:
        'En somme, obéir aux lois est nécessaire à la paix sociale, mais être véritablement juste demande de confronter sans cesse la loi écrite aux exigences de la conscience morale et de l’équité.',
      citationsUtiles: [
        '« La liberté est le droit de faire tout ce que les lois permettent. » — Montesquieu',
        '« La justice sans la force est impuissante ; la force sans la justice est tyrannique. » — Blaise Pascal'
      ]
    }
  }
];
