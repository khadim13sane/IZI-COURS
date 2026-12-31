/**
 * 6ème Géographie — Parties 1 à 3 (Leçons 1 à 20 : Bassin arachidier, Dakar et littoral central, Ferlo).
 * Rédaction originale Daraji · Conforme au programme officiel du Sénégal
 *.
 */

function makeGeoLesson({ id, order, part, title, desc, intro, body, table, calloutTitle, calloutBody, quiz, exercises, memo, lexicon }) {
  return {
    id,
    isDemo: false,
    status: 'terminée',
    classId: '6eme',
    subjectId: 'geographie',
    series: 'Tronc commun',
    categoryId: 'cours',
    part,
    chapter: `${part.split(':')[0].trim()} · Leçon ${order}`,
    title,
    description: desc,
    duration: 'Non précisée',
    offlineReady: true,
    hasVideo: false,
    tags: ['6eme', 'geographie', 'senegal'],
    objectives: [
      `Comprendre les caractéristiques essentielles de « ${title} ».`,
      'Lire et interpréter une carte régionale, des données géographiques ou un document.',
      'Réinvestir le vocabulaire géographique dans des exercices.'
    ],
    prerequisites: ['Savoir lire une carte (orientation, légende, échelle).'],
    sections: [
      {
        id: `sec-${id}-1`,
        title: '1. Situation régionale et repérage sur la carte',
        diagram: 'senegalRegions',
        paragraphs: [intro],
        callouts: [
          {
            type: 'definition',
            title: 'Cadre géographique de la leçon',
            body: desc
          }
        ]
      },
      {
        id: `sec-${id}-2`,
        title: '2. Analyse géographique détaillée',
        paragraphs: [body],
        ...(table ? { table } : {}),
        callouts: [
          {
            type: 'retenir',
            title: calloutTitle || 'Repère géographique',
            body: calloutBody
          }
        ]
      },
      {
        id: `sec-${id}-3`,
        title: '3. Méthode de lecture et points d’attention',
        paragraphs: [
          'En géographie de 6ème, relie toujours les caractéristiques naturelles (climat, relief, eau, sols) aux activités des habitants et aux défis de développement de la région.'
        ],
        callouts: [
          {
            type: 'methode',
            title: 'Méthode — Observer et expliquer un paysage ou une carte',
            body: '1) Localise la région sur la carte du Sénégal (Nord, Sud, Est, Ouest).\n2) Relève les faits essentiels dans les documents ou tableaux.\n3) Explique le lien entre le milieu physique et l’organisation des hommes.'
          }
        ]
      }
    ],
    quiz,
    exercises,
    memo,
    lexicon
  };
}

export const LESSONS_6EME_GEO_PART1 = [
  /* Partie 1 : Le Bassin arachidier (1 à 8) */
  makeGeoLesson({
    id: '6eme-geo-01-bassin-situation',
    order: 1,
    part: 'Partie 1 : Le Bassin arachidier',
    title: 'Étude de situation : localisation et carte',
    desc: 'Lire une carte (échelle, légende, orientation, latitude/longitude) et situer le Bassin arachidier au centre-ouest du Sénégal.',
    intro: 'Le Bassin arachidier occupe le centre-ouest du Sénégal (régions administratives de Thiès, Diourbel, Fatick, Kaolack, Kaffrine et une partie de Louga). C’est le cœur historique de la culture de l’arachide et du mil.',
    body: 'Pour situer une région sur une carte, on utilise toujours quatre repères : l’orientation (Nord en haut), l’échelle (rapport entre distance sur la carte et distance réelle), la légende (signification des symboles et couleurs) et les coordonnées (latitude Nord, longitude Ouest).',
    table: {
      headers: ['Élément de la carte', 'Rôle pour le géographe'],
      rows: [
        ['Titre et orientation', 'Indique le sujet de la carte et la direction du Nord (rose des vents)'],
        ['Légende', 'Explique les figurés (points = villes, traits = routes/fleuves, aplats = zones)'],
        ['Échelle', 'Permet de calculer les distances réelles (ex. 1 cm = 20 km)']
      ]
    },
    calloutTitle: 'Limites du Bassin arachidier',
    calloutBody: 'À l’ouest : l’océan Atlantique et la région de Dakar ; au nord : le Ferlo et la vallée du Sénégal ; à l’est : le Sénégal oriental ; au sud : la Gambie.',
    quiz: [
      { id: 'q-6g1-1', question: 'Dans quelle partie du Sénégal se situe le Bassin arachidier ?', options: ['Au centre-ouest', 'À l’extrême sud-est', 'Sur le fleuve Sénégal uniquement'], correctIndex: 0, explanation: 'Le Bassin arachidier couvre le centre-ouest du Sénégal.' },
      { id: 'q-6g1-2', question: 'Quel élément de la carte explique les couleurs et symboles utilisés ?', options: ['La légende', 'La latitude', 'Le relief'], correctIndex: 0, explanation: 'La légende traduit tous les figurés de la carte.' },
      { id: 'q-6g1-3', question: 'Quelle région administrative fait partie du Bassin arachidier ?', options: ['Kaolack (et Thiès, Diourbel, Fatick, Kaffrine)', 'Kédougou', 'Ziguinchor'], correctIndex: 0, explanation: 'Kaolack, Diourbel, Thiès, Fatick et Kaffrine forment le cœur du Bassin arachidier.' }
    ],
    exercises: [
      { id: 'ex-6g1-1', title: 'Exercice 1 — Lire une échelle', statement: 'Sur une carte à l’échelle 1 cm = 25 km, deux villes sont distantes de 4 cm. Quelle est la distance réelle ?', solution: '4 × 25 = 100 km.' },
      { id: 'ex-6g1-2', title: 'Exercice 2 — Limites régionales', statement: 'Cite deux régions administratives situées dans le Bassin arachidier.', solution: 'Thiès, Diourbel, Fatick, Kaolack ou Kaffrine.' }
    ],
    memo: ['Carte = Titre + Orientation + Légende + Échelle.', 'Bassin arachidier = centre-ouest du Sénégal.'],
    lexicon: [{ term: 'Échelle', def: 'Rapport entre une longueur mesurée sur la carte et la distance réelle sur le terrain.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-02-bassin-plantes',
    order: 2,
    part: 'Partie 1 : Le Bassin arachidier',
    title: 'Connaissance des plantes : arachide, mil et autres',
    desc: 'Cycle cultural de l’arachide et du mil, cultures associées (niébé, sorgho, manioc) et rôle alimentaire et commercial.',
    intro: 'Dès les premières pluies de l’hivernage (juin-juillet), les champs du Bassin arachidier se couvrent de cultures pluviales : principalement l’arachide (culture de rente) et le mil (culture vivrière de base).',
    body: 'L’arachide est une légumineuse dont les gousses mûrissent sous terre ; elle enrichit le sol en azote et sert à produire de l’huile et des tourteaux. Le mil (souna ou sanio) est une céréale résistante à la sécheresse qui nourrit les familles (couscous, bouillie). On cultive aussi le niébé, le sorgho, la pastèque et le manioc.',
    calloutTitle: 'Culture vivrière vs culture de rente',
    calloutBody: '• Culture vivrière (mil, sorgho, niébé) : destinée d’abord à nourrir la famille.\n• Culture de rente (arachide) : destinée principalement à la vente et à l’industrie.',
    quiz: [
      { id: 'q-6g2-1', question: 'Quelle plante est la principale culture de rente du Bassin arachidier ?', options: ['L’arachide', 'Le cacaoyer', 'Le blé'], correctIndex: 0, explanation: 'L’arachide a donné son nom à la région.' },
      { id: 'q-6g2-2', question: 'Où se développent les gousses de l’arachide ?', options: ['Dans le sol (sous terre)', 'Au sommet des arbres', 'Dans l’eau'], correctIndex: 0, explanation: 'Après la fécondation, la fleur s’enfonce dans le sol meuble où se forme la gousse.' },
      { id: 'q-6g2-3', question: 'Quelle céréale constitue l’aliment vivrier de base de la région ?', options: ['Le mil', 'L’avoine', 'Le seigle'], correctIndex: 0, explanation: 'Le mil (souna) est cultivé partout dans le Bassin arachidier.' }
    ],
    exercises: [
      { id: 'ex-6g2-1', title: 'Exercice 1 — Classer les cultures', statement: 'Classe en culture vivrière ou culture de rente : mil, arachide, niébé.', solution: 'Vivrières : mil, niébé. De rente : arachide.' },
      { id: 'ex-6g2-2', title: 'Exercice 2 — Calendrier agricole', statement: 'À quelle saison sème-t-on l’arachide et le mil dans le Bassin arachidier ?', solution: 'Au début de l’hivernage (saison des pluies, juin-juillet) pour récolter en octobre-novembre.' },
      { id: 'ex-6g2-3', title: 'Exercice 3 — Les champs de Mame Diarra', statement: 'Mame Diarra cultive 3 hectares près de Kaolack (surfaces choisies pour l’exercice) : 2 hectares d’arachide et 1 hectare de mil. À la récolte, elle vend toute son arachide au marché de Kaolack et garde le mil pour nourrir sa famille. 1) Quelle fraction de ses champs est plantée en arachide ? 2) Classe chaque culture en culture vivrière ou culture de rente et justifie avec l’usage que Mame Diarra en fait. 3) Elle sème en juin-juillet : à quelle saison cela correspond-il et que reçoivent alors les champs ?', solution: '1) Elle plante 2 hectares d’arachide sur 3 hectares, soit les deux tiers ($\\frac{2}{3}$) de ses champs. 2) L’arachide est une culture de rente : elle est vendue. Le mil est une culture vivrière : il sert d’abord à nourrir la famille. 3) Juin-juillet correspond au début de l’hivernage, la saison des pluies : les champs reçoivent les premières pluies, ce qui permet de semer.' }
    ],
    memo: ['Mil = céréale vivrière de base ; Arachide = légumineuse de rente (huile).'],
    lexicon: [{ term: 'Culture vivrière', def: 'Culture destinée principalement à l’alimentation directe des populations locales.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-03-bassin-physique',
    order: 3,
    part: 'Partie 1 : Le Bassin arachidier',
    title: 'Les conditions physiques',
    desc: 'Relief plat, climat sahélo-soudanien (saison sèche et hivernage), sols ferrugineux sableux (dior), savane et steppe.',
    intro: 'Le Bassin arachidier présente un paysage très ouvert : de vastes plaines sableuses parsemées de baobabs, de rôniers et de kad (Faidherbia albida).',
    body: 'Le relief est plat (quelques bas plateaux à l’ouest comme le plateau de Thiès). Le climat est de type sahélo-soudanien avec une longue saison sèche (novembre à mai) et une courte saison des pluies (juin à octobre, entre 400 et 800 mm du nord au sud). Les sols sont surtout des sols sableux ferrugineux appelés sols « dior », faciles à travailler pour l’arachide mais fragiles.',
    calloutTitle: 'Les sols « dior » et l’arbre kad',
    calloutBody: 'Les sols dior sont meubles et perméables : l’arachide s’y développe bien, mais ils s’appauvrissent vite. L’arbre kad (Faidherbia albida) garde ses feuilles en saison sèche et fertilise naturellement les champs.',
    quiz: [
      { id: 'q-6g3-1', question: 'Comment s’appellent les sols sableux typiques du Bassin arachidier ?', options: ['Les sols dior', 'Les sols volcaniques', 'La toundra'], correctIndex: 0, explanation: 'Les sols dior sont des sols sableux ferrugineux adaptés à l’arachide.' },
      { id: 'q-6g3-2', question: 'Quel est le relief dominant du Bassin arachidier ?', options: ['Une vaste plaine basse et plate', 'De hautes montagnes enneigées', 'Des volcans actifs'], correctIndex: 0, explanation: 'Le relief est très plat, hormis de légers reliefs vers Thiès.' },
      { id: 'q-6g3-3', question: 'Les pluies augmentent-elles du nord vers le sud dans le Bassin arachidier ?', options: ['Oui, le sud (Kaolack) est plus arrosé que le nord (Louga)', 'Non, le nord est toujours plus humide', 'Il ne pleut jamais'], correctIndex: 0, explanation: 'On passe d’environ 400 mm au nord à 700–800 mm au sud.' }
    ],
    exercises: [
      { id: 'ex-6g3-1', title: 'Exercice 1 — Milieu physique', statement: 'Pourquoi le sol dior convient-il à l’arachide mais demande-t-il des précautions ?', solution: 'Meuble, il facilite l’enfouissement des gousses ; mais sans jachère ou engrais, il s’épuise et subit l’érosion éolienne.' },
      { id: 'ex-6g3-2', title: 'Exercice 2 — Saisons', statement: 'Nomme les deux saisons du climat sahélo-soudanien.', solution: 'La saison sèche (environ 7 à 8 mois) et la saison des pluies ou hivernage (4 à 5 mois).' },
      { id: 'ex-6g3-3', title: 'Exercice 3 — Deux stations de pluie', statement: 'Une station météorologique de Louga a mesuré 400 mm de pluie dans l’année et une station de Kaolack 750 mm (valeurs arrondies, choisies pour l’exercice). 1) Quelle station est la plus arrosée ? Calcule l’écart en millimètres. 2) L’hivernage dure de juin à octobre : combien de mois dure-t-il ? Combien de mois dure alors la saison sèche (de novembre à mai) ? 3) Un paysan de Louga et un paysan de Kaolack sèment tous deux de l’arachide sur sol dior. Lequel risque le plus une mauvaise récolte les années de faibles pluies ? Explique.', solution: '1) Kaolack est la plus arrosée : $750 - 400 = 350$ mm de plus que Louga. 2) De juin à octobre, l’hivernage dure 5 mois ; de novembre à mai, la saison sèche dure 7 mois. 3) C’est le paysan de Louga : il reçoit déjà peu de pluie (environ 400 mm), donc si l’hivernage est encore plus faible ou irrégulier, l’arachide manque d’eau. Le sol dior, sableux et perméable, retient mal l’eau, ce qui aggrave le risque.' }
    ],
    memo: ['Relief plat ; Climat sahélo-soudanien (pluies du nord au sud) ; Sols dior ; Savane arborée (baobab, kad).'],
    lexicon: [{ term: 'Hivernage', def: 'Saison des pluies au Sénégal (de juin à octobre environ).' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-04-bassin-population',
    order: 4,
    part: 'Partie 1 : Le Bassin arachidier',
    title: 'La population',
    desc: 'Forte densité rurale et urbaine, diversité des peuples (Wolofs, Sérères…) et migrations / exode rural.',
    intro: 'Après Dakar, le Bassin arachidier est la région la plus densément peuplée du Sénégal, avec une population jeune répartie entre de nombreux villages et de grandes villes.',
    body: 'La population est composée majoritairement de Wolofs et de Sérères, aux côtés de Peuls, Toucouleurs et d’autres communautés. En raison de la croissance rapide et des difficultés agricoles en saison sèche, beaucoup de jeunes quittent temporairement ou durablement les villages vers Dakar ou les grandes villes : c’est l’exode rural (et le « norane » en saison sèche).',
    calloutTitle: 'Exode rural et migration saisonnière',
    calloutBody: 'L’exode rural prive parfois les campagnes de main-d’œuvre jeune mais génère aussi des revenus envoyés aux familles restées au village.',
    quiz: [
      { id: 'q-6g4-1', question: 'Comment appelle-t-on le départ des habitants des campagnes vers les villes ?', options: ['L’exode rural', 'La transhumance marine', 'Le reboisement'], correctIndex: 0, explanation: 'L’exode rural est la migration des ruraux vers les centres urbains.' },
      { id: 'q-6g4-2', question: 'Quelle est la caractéristique démographique du Bassin arachidier ?', options: ['C’est la zone rurale la plus peuplée du Sénégal', 'Elle est totalement déserte', 'Il n’y a aucune ville'], correctIndex: 0, explanation: 'Les densités y sont très élevées autour de Touba, Thiès, Diourbel et Kaolack.' },
      { id: 'q-6g4-3', question: 'Quelle tranche d’âge est la plus représentée dans la population ?', options: ['Les jeunes', 'Les personnes de plus de 80 ans', 'Uniquement les retraités'], correctIndex: 0, explanation: 'La population sénégalaise et du Bassin arachidier est très jeune.' }
    ],
    exercises: [
      { id: 'ex-6g4-1', title: 'Exercice 1 — Causes de l’exode rural', statement: 'Cite deux raisons qui poussent les jeunes du Bassin arachidier à partir vers Dakar en saison sèche.', solution: '1) Le manque de travail agricole pendant la longue saison sèche ; 2) La recherche d’emplois, de revenus ou de formations en ville.' },
      { id: 'ex-6g4-2', title: 'Exercice 2 — Peuplement', statement: 'Cite deux grands groupes humains présents dans le Bassin arachidier.', solution: 'Les Wolofs et les Sérères (ainsi que les Peuls, etc.).' }
    ],
    memo: ['Population jeune, forte densité ; exode rural vers Dakar et les centres urbains.'],
    lexicon: [{ term: 'Exode rural', def: 'Déplacement durable de populations des campagnes vers les villes.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-05-bassin-espace',
    order: 5,
    part: 'Partie 1 : Le Bassin arachidier',
    title: 'L’organisation de l’espace',
    desc: 'Villages et terroirs, grandes villes (Touba, Thiès, Kaolack, Diourbel, Fatick), routes, rail et marchés hebdomadaires (loumas).',
    intro: 'Dans le Bassin arachidier, l’espace s’organise autour des terroirs villageois, d’un réseau dense de marchés hebdomadaires (loumas) et de grandes villes carrefours.',
    body: 'Chaque village s’entoure d’auréoles de cultures (champs de case près des habitations, champs de brousse plus loin). Les villes comme Thiès (carrefour ferroviaire et routier), Touba (métropole religieuse et commerciale), Diourbel, Kaolack (port fluvial sur le Saloum et carrefour vers la Gambie) et Fatick concentrent services, commerces et industries.',
    calloutTitle: 'Le rôle des loumas',
    calloutBody: 'Les marchés hebdomadaires (loumas) permettent aux paysans de vendre leurs récoltes et leur bétail et d’acheter des produits manufacturés.',
    quiz: [
      { id: 'q-6g5-1', question: 'Quelle ville du Bassin arachidier est un grand carrefour routier et ferroviaire ?', options: ['Thiès', 'Kédougou', 'Oussouye'], correctIndex: 0, explanation: 'Thiès relie Dakar au reste du pays par la route et le rail.' },
      { id: 'q-6g5-2', question: 'Comment appelle-t-on un marché hebdomadaire rural au Sénégal ?', options: ['Un louma', 'Un walo', 'Un plateau'], correctIndex: 0, explanation: 'Le louma se tient chaque semaine dans un gros bourg.' },
      { id: 'q-6g5-3', question: 'Sur quel bras de mer/fleuve se situe le port de Kaolack ?', options: ['Le Saloum', 'La Casamance', 'Le Nil'], correctIndex: 0, explanation: 'Kaolack est située sur le Saloum.' }
    ],
    exercises: [
      { id: 'ex-6g5-1', title: 'Exercice 1 — Villes du Bassin', statement: 'Cite 4 grandes villes du Bassin arachidier.', solution: 'Thiès, Touba, Diourbel, Kaolack (ou Fatick, Kaffrine, Mbour).' },
      { id: 'ex-6g5-2', title: 'Exercice 2 — Organisation du terroir', statement: 'Quelle différence y a-t-il entre les champs de case et les champs de brousse ?', solution: 'Les champs de case sont proches du village et fumés (mil hâtif, maïs, légumes) ; les champs de brousse sont plus éloignés (arachide, grand mil).' }
    ],
    memo: ['Terroirs (champs de case/brousse) + loumas + grandes villes (Thiès, Touba, Diourbel, Kaolack).'],
    lexicon: [{ term: 'Terroir', def: 'Territoire rural mis en valeur par une communauté villageoise.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-06-bassin-rurales',
    order: 6,
    part: 'Partie 1 : Le Bassin arachidier',
    title: 'Les activités rurales',
    desc: 'Étapes de la culture de l’arachide, élevage associé (bovins, ovins, volaille) et commercialisation.',
    intro: 'L’agriculture et l’élevage rythment la vie des campagnes du Bassin arachidier tout au long de l’année.',
    body: 'La culture de l’arachide suit des étapes précises : préparation des champs avant les pluies, semis en juin-juillet, sarclage/binage pour enlever les mauvaises herbes, récolte (déterrage) en octobre, séchage en meules et battage. L’élevage (bœufs, moutons, chèvres, chevaux, ânes pour la traction animale) fournit du fumier pour les champs et des revenus.',
    calloutTitle: 'Association agriculture-élevage',
    calloutBody: 'Les animaux de trait (chevaux, ânes, bœufs) tirent les semoirs et les charrettes, tandis que les fanes d’arachide nourrissent le bétail en saison sèche.',
    quiz: [
      { id: 'q-6g6-1', question: 'À quoi servent les fanes (tiges et feuilles) d’arachide après la récolte ?', options: ['À nourrir le bétail (fourrage)', 'À fabriquer du ciment', 'À faire du verre'], correctIndex: 0, explanation: 'Les fanes d’arachide sont un excellent fourrage pour les moutons et bovins.' },
      { id: 'q-6g6-2', question: 'Quelle opération consiste à enlever les mauvaises herbes autour des jeunes plants ?', options: ['Le sarclage (binage)', 'Le battage', 'L’irrigation marine'], correctIndex: 0, explanation: 'Le sarclage protège les cultures contre la concurrence des herbes.' },
      { id: 'q-6g6-3', question: 'Quel rôle jouent les chevaux, ânes et bœufs dans les champs ?', options: ['La traction animale (semoir, houe, charrette)', 'La pêche en haute mer', 'Aucun rôle'], correctIndex: 0, explanation: 'La culture attelée facilite le travail agricole.' }
    ],
    exercises: [
      { id: 'ex-6g6-1', title: 'Exercice 1 — Remettre les étapes en ordre', statement: 'Ordonne : battage, semis, préparation du champ, récolte, sarclage.', solution: '1) Préparation du champ → 2) Semis → 3) Sarclage → 4) Récolte → 5) Battage.' },
      { id: 'ex-6g6-2', title: 'Exercice 2 — Complémentarité', statement: 'Montre en deux phrases comment l’élevage aide l’agriculture dans le Bassin arachidier.', solution: 'Le bétail fournit du fumier organique qui fertilise les sols dior et assure la traction animale pour les travaux des champs.' },
      { id: 'ex-6g6-3', title: 'Exercice 3 — Le calendrier d’Ibrahima', statement: 'Ibrahima cultive de l’arachide près de Diourbel. Il prépare son champ avant les pluies, sème le 15 juin, fait le sarclage trois semaines plus tard, déterre les gousses à la mi-octobre, puis les fait sécher en meules avant le battage (dates choisies pour l’exercice). 1) À quelle date fait-il le sarclage ? 2) Combien de mois séparent le semis de la récolte ? 3) Après le battage, il garde les fanes d’arachide pour ses animaux : pourquoi est-ce utile en saison sèche ? Quel service rendent ces animaux au champ ?', solution: '1) Trois semaines, soit 21 jours, après le 15 juin : le sarclage a lieu vers le 6 juillet. 2) Du 15 juin à la mi-octobre, il s’écoule 4 mois. 3) En saison sèche, l’herbe manque : les fanes nourrissent le bétail (bœufs, moutons, chèvres, chevaux, ânes). En retour, les animaux fournissent du fumier qui fertilise le sol dior et assurent la traction (semoir, charrette).' }
    ],
    memo: ['Arachide : préparation → semis → sarclage → récolte → séchage → battage.', 'Agriculture et élevage sont complémentaires (fumier, traction, fanes).'],
    lexicon: [{ term: 'Culture attelée', def: 'Travail du sol à l’aide d’outils tirés par des animaux (cheval, âne, bœuf).' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-07-bassin-transformation',
    order: 7,
    part: 'Partie 1 : Le Bassin arachidier',
    title: 'Les structures de transformation artisanales et modernes',
    desc: 'Transformation artisanale (pâte d’arachide, couscous de mil, sel) et industries (huileries SONACOS, phosphates, cimenteries).',
    intro: 'Les produits du Bassin arachidier ne sont pas seulement vendus bruts : ils sont aussi transformés sur place de façon artisanale ou industrielle.',
    body: 'Dans les villages et quartiers, les femmes transforment le mil en farine/couscous (araw, thiakry) et l’arachide en pâte (tigadégué), huile artisanale ou arachides grillées. Sur le plan moderne, on trouve les huileries (ex. usines à Kaolack, Diourbel, Louga/Dakar produisant huile et tourteaux), les salines de Kaolack et les industries extractives autour de Thiès (phosphates de Taïba/Lam-Lam, cimenteries).',
    calloutTitle: 'Artisanat et industrie',
    calloutBody: 'La transformation locale crée des emplois et donne plus de valeur aux récoltes que la vente de matières premières brutes.',
    quiz: [
      { id: 'q-6g7-1', question: 'Que fabriquent les huileries modernes à partir de l’arachide ?', options: ['De l’huile alimentaire et des tourteaux pour le bétail', 'Du fer', 'Du papier'], correctIndex: 0, explanation: 'Le pressage des graines donne de l’huile et des tourteaux riches en protéines.' },
      { id: 'q-6g7-2', question: 'Quelle ressource minérale importante est exploitée dans la région de Thiès ?', options: ['Les phosphates (et le calcaire)', 'Le diamant', 'L’uranium'], correctIndex: 0, explanation: 'Les phosphates de Taïba / Lam-Lam servent à fabriquer des engrais.' },
      { id: 'q-6g7-3', question: 'Quel produit artisanal est très préparé à partir du mil ?', options: ['Le couscous, l’araw et le thiakry', 'Le fromage de chèvre uniquement', 'Le chocolat'], correctIndex: 0, explanation: 'Les groupements de femmes transforment localement les céréales en produits prêts à cuire.' }
    ],
    exercises: [
      { id: 'ex-6g7-1', title: 'Exercice 1 — Artisanal ou industriel ?', statement: 'Classe : huilerie de Kaolack, préparation de pâte d’arachide au pilon/moulin de quartier, extraction des phosphates de Taïba.', solution: 'Artisanal : pâte d’arachide. Industriel : huilerie de Kaolack, phosphates de Taïba.' },
      { id: 'ex-6g7-2', title: 'Exercice 2 — Intérêt de la transformation', statement: 'Pourquoi est-il avantageux de transformer le mil et l’arachide sur place ?', solution: 'Cela crée des emplois locaux (notamment pour les femmes et les jeunes) et permet de mieux conserver et vendre les produits.' }
    ],
    memo: ['Transformation artisanale : mil, pâte d’arachide, sel.', 'Industries : huileries (Kaolack, Diourbel), phosphates et cimenteries (Thiès).'],
    lexicon: [{ term: 'Tourteau', def: 'Résidu solide obtenu après extraction de l’huile d’arachide, utilisé pour nourrir le bétail.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-08-bassin-problemes',
    order: 8,
    part: 'Partie 1 : Le Bassin arachidier',
    title: 'Problèmes et perspectives de développement',
    desc: 'Appauvrissement et salinisation des sols, irrégularité des pluies, baisse des revenus, diversification des cultures et reboisement.',
    intro: 'Longtemps poumon agricole du Sénégal, le Bassin arachidier fait face à de sérieux défis environnementaux et économiques.',
    body: 'La surexploitation des sols dior (disparition de la jachère), la sécheresse ou l’irrégularité des pluies, l’érosion, la salinisation des terres près du Sine-Saloum et les difficultés de commercialisation pèsent sur les paysans. Pour relancer la région, on développe : le reboisement (régénération naturelle assistée, plantation de kad et d’anacardiers), le compostage, les semences adaptées au cycle court et la diversification (maraîchage, sésame, pastèque, niébé, aviculture).',
    calloutTitle: 'Solutions durables',
    calloutBody: 'Protéger les sols par les arbres, diversifier les cultures et sécuriser l’eau sont les clés de l’avenir du Bassin arachidier.',
    quiz: [
      { id: 'q-6g8-1', question: 'Quel problème touche particulièrement les terres basses près du Sine-Saloum ?', options: ['La salinisation des sols', 'Les avalanches de neige', 'Les tremblements de terre quotidiens'], correctIndex: 0, explanation: 'La remontée du sel rend certaines terres impropres aux cultures sans aménagements.' },
      { id: 'q-6g8-2', question: 'Que signifie « diversifier les cultures » ?', options: ['Ne plus dépendre uniquement de l’arachide en cultivant aussi niébé, sésame, légumes…', 'Arrêter toute agriculture', 'Planter uniquement des fleurs'], correctIndex: 0, explanation: 'La diversification sécurise les revenus des paysans.' },
      { id: 'q-6g8-3', question: 'Comment lutter contre la dégradation des sols dior ?', options: ['Par le reboisement, le compost et la rotation des cultures', 'En coupant tous les arbres', 'En brûlant les champs'], correctIndex: 0, explanation: 'Les arbres et la matière organique protègent et régénèrent le sol.' }
    ],
    exercises: [
      { id: 'ex-6g8-1', title: 'Exercice 1 — Problèmes et solutions', statement: 'Associe à chaque problème une solution adaptée : 1) Sols épuisés ; 2) Dépendance à la seule arachide.', solution: '1) Sols épuisés → compostage, jachère, plantation de kad. 2) Dépendance → diversification (sésame, niébé, maraîchage).' },
      { id: 'ex-6g8-2', title: 'Exercice 2 — Rôle des jeunes', statement: 'Cite une activité moderne qui permet aux jeunes de travailler toute l’année en zone rurale.', solution: 'Le maraîchage irrigué, l’aviculture ou la transformation agroalimentaire.' },
      { id: 'ex-6g8-3', title: 'Exercice 3 — Une jachère pour le village', statement: 'Dans un village du Bassin arachidier près de Kaffrine, les sols sont épuisés. Le chef de village propose de laisser 10 hectares de jachère sur les 40 hectares de champs du village (surfaces choisies pour l’exercice). 1) Quelle fraction des champs serait laissée en jachère ? Exprime-la en pourcentage. 2) Combien d’hectares resteraient cultivés ? 3) Pourquoi la jachère aide-t-elle le sol à retrouver sa fertilité ? 4) Cite deux autres moyens de protéger les sols ou de ne plus dépendre de la seule arachide.', solution: '1) $\\frac{10}{40} = \\frac{1}{4}$, soit 25 % des champs. 2) $40 - 10 = 30$ hectares restent cultivés. 3) Pendant la jachère, la terre n’est pas cultivée : elle se repose, l’herbe et les arbres repoussent et le sol se reconstitue au lieu de s’épuiser. 4) Par exemple : le compostage, la plantation de kad (Faidherbia albida) ou le reboisement ; la diversification des cultures (sésame, niébé, maraîchage).' }
    ],
    memo: ['Défis : dégradation/salinisation des sols, pluies irrégulières.', 'Perspectives : reboisement, compost, diversification agricole.'],
    lexicon: [{ term: 'Salinisation', def: 'Accumulation de sel dans un sol, qui nuit à la croissance des plantes.' }]
  }),

  /* Partie 2 : Dakar et le littoral central (9 à 14) */
  makeGeoLesson({
    id: '6eme-geo-09-dakar-situation',
    order: 9,
    part: 'Partie 2 : Dakar et le littoral central',
    title: 'Étude de situation : localisation et carte',
    desc: 'La presqu’île du Cap-Vert, point le plus occidental de l’Afrique continentale, et la zone des Niayes jusqu’à Saint-Louis.',
    intro: 'La région de Dakar occupe la presqu’île du Cap-Vert, avancée rocheuse dans l’océan Atlantique à l’extrême ouest du Sénégal et de tout le continent africain.',
    body: 'Bien qu’elle soit la plus petite région du Sénégal par sa superficie (environ 550 km², soit moins de 0,3 % du territoire national), elle est la capitale politique, administrative et économique du pays. Elle s’ouvre sur le littoral central (Petite Côte au sud, Grande Côte et Niayes vers le nord).',
    calloutTitle: 'Position stratégique',
    calloutBody: 'Sa position avancée dans l’Atlantique fait de Dakar une porte maritime et aérienne entre l’Afrique, l’Europe et les Amériques.',
    quiz: [
      { id: 'q-6g9-1', question: 'Sur quelle presqu’île est construite la ville de Dakar ?', options: ['La presqu’île du Cap-Vert', 'La presqu’île de Casamance', 'Le delta du Nil'], correctIndex: 0, explanation: 'Dakar se situe sur la presqu’île du Cap-Vert.' },
      { id: 'q-6g9-2', question: 'Par sa superficie, Dakar est :', options: ['La plus petite région du Sénégal', 'La plus vaste région du Sénégal', 'Aussi grande que Tambacounda'], correctIndex: 0, explanation: 'Dakar ne couvre que ~550 km², mais concentre une très forte population.' },
      { id: 'q-6g9-3', question: 'Quel océan borde Dakar ?', options: ['L’océan Atlantique', 'L’océan Indien', 'La mer Rouge'], correctIndex: 0, explanation: 'Dakar s’ouvre sur l’océan Atlantique.' }
    ],
    exercises: [
      { id: 'ex-6g9-1', title: 'Exercice 1 — Contraste superficie / poids', statement: 'Explique pourquoi Dakar est à la fois la plus petite région par la taille et la plus importante sur le plan économique.', solution: 'Bien qu’elle couvre moins de 0,3 % du pays, elle abrite la capitale, le grand port, la majorité des industries et plus d’un cinquième de la population.' },
      { id: 'ex-6g9-2', title: 'Exercice 2 — Carte', statement: 'Cite deux îles situées tout près de Dakar.', solution: 'L’île de Gorée, les îles de la Madeleine et l’île de Ngor.' }
    ],
    memo: ['Dakar = presqu’île du Cap-Vert, pointe ouest de l’Afrique, plus petite région mais capitale majeure.'],
    lexicon: [{ term: 'Presqu’île', def: 'Terre entourée d’eau de presque tous les côtés et reliée au continent par un isthme.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-10-dakar-physique',
    order: 10,
    part: 'Partie 2 : Dakar et le littoral central',
    title: 'Les conditions physiques',
    desc: 'Côtes rocheuses (Mamelles, cap Manuel) et sableuses, dunes et dépressions des Niayes, fraîcheur de l’alizé maritime.',
    intro: 'Le milieu physique de Dakar et du littoral central est marqué par la présence permanente de l’océan Atlantique.',
    body: 'Le relief associe des collines volcaniques anciennes (les Mamelles à Ouakam, le cap Manuel) à des zones basses sableuses. Vers le nord-est s’étend la zone des Niayes : des dunes littorales séparées par des cuvettes humides fertiles. Le climat est adouci par l’alizé maritime (vent frais venu de l’océan), qui rend les températures plus douces qu’à l’intérieur du pays.',
    calloutTitle: 'Les Niayes et l’alizé maritime',
    calloutBody: 'Grâce à l’alizé maritime (fraîcheur) et à la nappe d’eau peu profonde des Niayes, la région fournit une grande part des légumes du Sénégal.',
    quiz: [
      { id: 'q-6g10-1', question: 'Quel vent apporte de la fraîcheur sur le littoral de Dakar ?', options: ['L’alizé maritime', 'L’harmattan brûlant uniquement', 'Le blizzard'], correctIndex: 0, explanation: 'L’alizé maritime souffle depuis l’océan Atlantique et rafraîchit la côte.' },
      { id: 'q-6g10-2', question: 'Que sont les Niayes ?', options: ['Des dépressions humides entre les dunes favorables au maraîchage', 'Des sommets de 3 000 m', 'Des glaciers'], correctIndex: 0, explanation: 'Les Niayes longent la Grande Côte entre Dakar et Saint-Louis.' },
      { id: 'q-6g10-3', question: 'Quel est le relief volcanique célèbre de Dakar ?', options: ['Les Mamelles', 'Le mont Blanc', 'Le plateau du Fouta'], correctIndex: 0, explanation: 'Les deux collines des Mamelles sont d’origine volcanique.' }
    ],
    exercises: [
      { id: 'ex-6g10-1', title: 'Exercice 1 — Climat', statement: 'Pourquoi fait-il souvent moins chaud à Dakar qu’à Tambacounda en avril ?', solution: 'Parce que Dakar bénéficie de l’influence modératrice de l’océan et de l’alizé maritime.' },
      { id: 'ex-6g10-2', title: 'Exercice 2 — Littoral', statement: 'Cite une côte rocheuse et une côte sableuse de Dakar.', solution: 'Rocheuse : cap Manuel / Almadies / corniche Ouest. Sableuse : Yoff, Cambérène, Rufisque.' }
    ],
    memo: ['Mamelles (volcaniques) + dunes et Niayes + fraîcheur de l’alizé maritime.'],
    lexicon: [{ term: 'Alizé maritime', def: 'Vent frais et humide soufflant de l’océan vers la côte.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-11-dakar-population',
    order: 11,
    part: 'Partie 2 : Dakar et le littoral central',
    title: 'La population',
    desc: 'Forte concentration (plus de 4 millions d’habitants), croissance rapide, diversité et immigration venue des régions et de l’étranger.',
    intro: 'Bien que toute petite, la région de Dakar rassemble près du quart de la population totale du Sénégal, avec des densités parmi les plus élevées d’Afrique de l’Ouest.',
    body: 'À l’origine peuplée par les Lébous (pêcheurs et cultivateurs de la presqu’île), Dakar attire depuis des décennies des habitants venus de toutes les régions du Sénégal (exode rural) ainsi que des communautés étrangères (Afrique de l’Ouest, Europe, Asie). Cette forte croissance naturelle et migratoire explique l’étalement rapide de l’agglomération.',
    calloutTitle: 'Une métropole cosmopolite et jeune',
    calloutBody: 'Dakar concentre de nombreuses écoles, universités (UCAD), hôpitaux et emplois, ce qui explique son fort pouvoir d’attraction.',
    quiz: [
      { id: 'q-6g11-1', question: 'Quel peuple est historiquement implanté sur la presqu’île du Cap-Vert ?', options: ['Les Lébous', 'Les Vikings', 'Les Incas'], correctIndex: 0, explanation: 'Les Lébous sont les premiers habitants historiques de la presqu’île.' },
      { id: 'q-6g11-2', question: 'Pourquoi la population de Dakar augmente-t-elle si vite ?', options: ['Accroissement naturel + arrivée de populations des autres régions et de l’étranger', 'Parce que personne n’y naît', 'À cause d’un climat glacial'], correctIndex: 0, explanation: 'Forte natalité + migrations expliquent cette croissance.' },
      { id: 'q-6g11-3', question: 'La densité de population à Dakar est :', options: ['Très élevée', 'La plus faible du pays', 'Nulle'], correctIndex: 0, explanation: 'Des milliers d’habitants au km² vivent dans l’agglomération dakaroise.' }
    ],
    exercises: [
      { id: 'ex-6g11-1', title: 'Exercice 1 — Facteurs d’attraction', statement: 'Cite 3 raisons pour lesquelles de nombreuses familles s’installent à Dakar.', solution: '1) Emplois et commerces ; 2) Écoles et universités ; 3) Hôpitaux et services administratifs.' },
      { id: 'ex-6g11-2', title: 'Exercice 2 — Diversité', statement: 'Que signifie le mot « cosmopolite » appliqué à Dakar ?', solution: 'On y rencontre des habitants venus de toutes les régions du Sénégal et de nombreux pays du monde.' }
    ],
    memo: ['Dakar : très forte densité, population jeune et cosmopolite, forte attraction migratoire.'],
    lexicon: [{ term: 'Densité de population', def: 'Nombre moyen d’habitants par kilomètre carré (hab./km²).' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-12-dakar-espace',
    order: 12,
    part: 'Partie 2 : Dakar et le littoral central',
    title: 'L’organisation de l’espace',
    desc: 'Les départements (Dakar, Pikine, Guédiawaye, Rufisque, Keur Massar), quartiers, transports (TER, BRT) et étalement urbain.',
    intro: 'L’agglomération de Dakar s’est progressivement étendue de la pointe du Plateau vers les banlieues et le continent.',
    body: 'On distingue le centre historique et administratif (Dakar-Plateau, Médina), les quartiers résidentiels et populaires (Parcelles Assainies, Grand Yoff…), les grandes communes de banlieue (Pikine, Guédiawaye, Keur Massar) et le pôle de Rufisque jusqu’à Diamniadio. Des axes routiers (autoroute à péage), le TER (Train Express Régional) et le BRT (Bus Rapid Transit) cherchent à relier ces espaces.',
    calloutTitle: 'De la presqu’île vers Diamniadio',
    calloutBody: 'La presqu’île étant saturée, de nouveaux pôles urbains et administratifs se développent vers Diamniadio et le lac Rose.',
    quiz: [
      { id: 'q-6g12-1', question: 'Quel quartier abrite les ministères, le port et le centre des affaires à Dakar ?', options: ['Le Plateau', 'Le Ferlo', 'Le Niokolo-Koba'], correctIndex: 0, explanation: 'Dakar-Plateau est le cœur administratif et financier.' },
      { id: 'q-6g12-2', question: 'Quel transport moderne relie Dakar à Diamniadio et l’aéroport AIBD ?', options: ['Le TER (Train Express Régional)', 'Le téléphérique', 'Le métro souterrain'], correctIndex: 0, explanation: 'Le TER dessert la banlieue jusqu’à Diamniadio.' },
      { id: 'q-6g12-3', question: 'Cite une commune de la banlieue dakaroise :', options: ['Pikine (ou Guédiawaye, Keur Massar, Rufisque)', 'Kolda', 'Podor'], correctIndex: 0, explanation: 'Pikine, Guédiawaye, Keur Massar et Rufisque forment la grande banlieue.' }
    ],
    exercises: [
      { id: 'ex-6g12-1', title: 'Exercice 1 — Les quartiers', statement: 'Cite un quartier central et deux villes de banlieue de l’agglomération dakaroise.', solution: 'Centre : Plateau (ou Médina). Banlieue : Pikine, Guédiawaye, Keur Massar, Rufisque.' },
      { id: 'ex-6g12-2', title: 'Exercice 2 — Transports', statement: 'Pourquoi a-t-on construit le TER et le BRT à Dakar ?', solution: 'Pour réduire les embouteillages et faciliter les déplacements quotidiens entre la banlieue et le centre-ville.' }
    ],
    memo: ['Dakar : Plateau (centre) + banlieues (Pikine, Guédiawaye, Keur Massar, Rufisque) + pôle de Diamniadio.'],
    lexicon: [{ term: 'Banlieue', def: 'Ensemble des villes et quartiers qui entourent une grande ville centre.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-13-dakar-economie',
    order: 13,
    part: 'Partie 2 : Dakar et le littoral central',
    title: 'Les activités économiques',
    desc: 'Port autonome de Dakar, industries, commerce et services, pêche artisanale et industrielle, maraîchage des Niayes et tourisme.',
    intro: 'Dakar concentre l’essentiel des activités industrielles, portuaires, commerciales et tertiaires du Sénégal.',
    body: 'Le secteur primaire reste actif grâce à la pêche artisanale (Soumbédioune, Hann, Yoff, Rufisque) et au maraîchage intensif dans les Niayes. Le secteur secondaire regroupe la majorité des usines du pays (agroalimentaire, chimie, textile, BTP, zone industrielle et Diamniadio). Le secteur tertiaire domine : Port autonome de Dakar (desservant aussi le Mali), grands marchés (Sandaga, Petersen), banques, administrations, numérique et tourisme (Gorée).',
    calloutTitle: 'Trois secteurs complémentaires',
    calloutBody: 'Primaire (pêche, maraîchage) + Secondaire (industries) + Tertiaire (port, commerce, services, tourisme).',
    quiz: [
      { id: 'q-6g13-1', question: 'Quel secteur économique emploie le plus de personnes à Dakar ?', options: ['Le secteur tertiaire (commerce, services, transport, administration)', 'L’élevage nomade', 'La chasse'], correctIndex: 0, explanation: 'Dakar est avant tout une ville de commerce, d’administration et de services.' },
      { id: 'q-6g13-2', question: 'Quel port assure la majorité des échanges maritimes du Sénégal et du Mali voisin ?', options: ['Le Port autonome de Dakar', 'Le port de Matam', 'Le port de Tambacounda'], correctIndex: 0, explanation: 'Le Port autonome de Dakar est le poumon commercial du pays.' },
      { id: 'q-6g13-3', question: 'Quelle activité agricole reste très dynamique dans les Niayes autour de Dakar ?', options: ['Le maraîchage (légumes et fruits)', 'La culture du cacao', 'La vigne'], correctIndex: 0, explanation: 'Les Niayes approvisionnent Dakar en légumes frais.' }
    ],
    exercises: [
      { id: 'ex-6g13-1', title: 'Exercice 1 — Classer par secteur', statement: 'Classe : pêche à Soumbédioune, usine alimentaire, banque au Plateau.', solution: 'Primaire : pêche. Secondaire : usine alimentaire. Tertiaire : banque.' },
      { id: 'ex-6g13-2', title: 'Exercice 2 — Tourisme', statement: 'Cite deux sites touristiques célèbres de la région de Dakar.', solution: 'L’île de Gorée, le Monument de la Renaissance africaine, le lac Rose, les îles de la Madeleine.' }
    ],
    memo: ['Dakar = 1er pôle industriel, portuaire (Port autonome) et tertiaire ; pêche + maraîchage des Niayes.'],
    lexicon: [{ term: 'Secteur tertiaire', def: 'Activités de services (commerce, transports, banques, enseignement, tourisme).' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-14-dakar-problemes',
    order: 14,
    part: 'Partie 2 : Dakar et le littoral central',
    title: 'Problèmes et perspectives de développement',
    desc: 'Croissance urbaine, embouteillages, inondations en banlieue, chômage, pollution, érosion côtière et décongestion.',
    intro: 'La concentration rapide de millions d’habitants sur une petite presqu’île entraîne d’importants défis urbains et environnementaux.',
    body: 'Dakar souffre d’embouteillages quotidiens, de difficultés de logement, de chômage des jeunes, d’inondations hivernales dans certaines zones basses de banlieue, de pollution de l’air et de la mer (baie de Hann) ainsi que d’érosion côtière. Les solutions passent par la décongestion vers Diamniadio et les régions intérieures, les transports collectifs propres (TER, BRT), l’assainissement (canaux d’évacuation) et la dépollution.',
    calloutTitle: 'Désengorger Dakar',
    calloutBody: 'Développer des pôles économiques dans les autres régions (Thiès, Kaolack, Saint-Louis, Ziguinchor) aide aussi à freiner l’exode vers Dakar.',
    quiz: [
      { id: 'q-6g14-1', question: 'Quel problème revient souvent en saison des pluies dans certains quartiers bas de la banlieue ?', options: ['Les inondations', 'La neige', 'Les volcans'], correctIndex: 0, explanation: 'Le manque d’évacuation des eaux de pluie provoque des inondations.' },
      { id: 'q-6g14-2', question: 'Que signifie « décongestionner » Dakar ?', options: ['Désengorger la ville en déplaçant certaines activités et habitants vers de nouveaux pôles', 'Fermer le port', 'Interdire les bus'], correctIndex: 0, explanation: 'Des pôles comme Diamniadio soulagent le centre de Dakar.' },
      { id: 'q-6g14-3', question: 'Quelle action améliore la circulation et réduit la pollution ?', options: ['Développer les transports en commun (TER, BRT)', 'Supprimer les trottoirs', 'Brûler des déchets'], correctIndex: 0, explanation: 'Les transports collectifs remplacent de nombreuses voitures individuelles.' }
    ],
    exercises: [
      { id: 'ex-6g14-1', title: 'Exercice 1 — Problèmes urbains', statement: 'Cite 3 problèmes majeurs de l’agglomération dakaroise.', solution: '1) Embouteillages ; 2) Inondations / assainissement ; 3) Chômage, logement ou pollution.' },
      { id: 'ex-6g14-2', title: 'Exercice 2 — Solutions', statement: 'Propose deux solutions pour améliorer le cadre de vie à Dakar.', solution: '1) Moderniser l’assainissement et la gestion des déchets ; 2) Développer les transports collectifs (TER, BRT) et les espaces verts.' }
    ],
    memo: ['Défis : saturation, embouteillages, inondations, chômage, pollution.', 'Solutions : décongestion (Diamniadio), TER/BRT, assainissement.'],
    lexicon: [{ term: 'Érosion côtière', def: 'Recul progressif du rivage sous l’effet des vagues et des courants marins.' }]
  }),

  /* Partie 3 : Le Ferlo (15 à 20) */
  makeGeoLesson({
    id: '6eme-geo-15-ferlo-situation',
    order: 15,
    part: 'Partie 3 : Le Ferlo',
    title: 'Étude de situation : localisation et carte',
    desc: 'Situer le Ferlo au centre-nord du Sénégal (zone sylvo-pastorale : Louga, Matam, Linguère, Ranérou).',
    intro: 'Le Ferlo est une vaste région semi-aride située au centre-nord du Sénégal, entre la vallée du fleuve Sénégal au nord et le Bassin arachidier au sud-ouest.',
    body: 'Il couvre une grande partie des départements de Linguère (Louga) et de Ranérou (Matam). On l’appelle la « zone sylvo-pastorale » parce que ses savanes et steppes servent principalement à l’élevage et à la cueillette de la gomme arabique.',
    calloutTitle: 'Repères sur la carte',
    calloutBody: 'Grandes localités du Ferlo : Linguère, Dahra Djoloff, Ranérou, Yang-Yang, Barkédji.',
    quiz: [
      { id: 'q-6g15-1', question: 'Où se situe le Ferlo au Sénégal ?', options: ['Au centre-nord du pays', 'À l’extrême sud-ouest', 'Sur la presqu’île du Cap-Vert'], correctIndex: 0, explanation: 'Le Ferlo s’étend entre le fleuve Sénégal et le Bassin arachidier.' },
      { id: 'q-6g15-2', question: 'Pourquoi appelle-t-on le Ferlo la « zone sylvo-pastorale » ?', options: ['Parce qu’on y trouve des arbres épineux (forêt claire) et beaucoup d’élevage', 'Parce qu’il y a de grandes usines automobiles', 'Parce qu’on y cultive le cacao'], correctIndex: 0, explanation: 'Sylvo = forêt/arbres ; pastoral = élevage.' },
      { id: 'q-6g15-3', question: 'Quelle ville est un grand carrefour du Ferlo ?', options: ['Linguère (et Dahra Djoloff)', 'Ziguinchor', 'Mbour'], correctIndex: 0, explanation: 'Linguère et Dahra sont des centres majeurs du Ferlo.' }
    ],
    exercises: [
      { id: 'ex-6g15-1', title: 'Exercice 1 — Limites', statement: 'Quelle grande région borde le Ferlo au nord ?', solution: 'La vallée du fleuve Sénégal.' },
      { id: 'ex-6g15-2', title: 'Exercice 2 — Carte', statement: 'Cite deux localités du Ferlo.', solution: 'Linguère, Dahra Djoloff, Ranérou ou Barkédji.' }
    ],
    memo: ['Ferlo = centre-nord du Sénégal, zone sylvo-pastorale (Linguère, Dahra, Ranérou).'],
    lexicon: [{ term: 'Zone sylvo-pastorale', def: 'Espace où dominent les pâturages arborés dédiés à l’élevage.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-16-ferlo-physique',
    order: 16,
    part: 'Partie 3 : Le Ferlo',
    title: 'Les conditions physiques',
    desc: 'Climat sahélien chaud et sec, faibles pluies, rareté de l’eau de surface (vallées fossiles) et steppe arbustive à épineux.',
    intro: 'Le Ferlo connaît l’un des climats les plus secs et les plus chauds du Sénégal.',
    body: 'Le relief est une plaine sableuse très monotone entaillée par d’anciennes vallées asséchées (les vallées fossiles du Ferlo, du Sine et du Bounoum, qui ne coulent que brièvement en hivernage). Le climat sahélien apporte de faibles pluies (200 à 400 mm sur 2 à 3 mois) et de fortes températures. La végétation est une steppe arbustive d’épineux (acacias, gommier, jujubier) adaptée à la sécheresse.',
    calloutTitle: 'Le défi de l’eau',
    calloutBody: 'Comme l’eau manque en surface pendant la longue saison sèche, les habitants et les troupeaux dépendent des forages profonds (puits mécanisés) et des mares temporaires.',
    quiz: [
      { id: 'q-6g16-1', question: 'Quel type de climat règne dans le Ferlo ?', options: ['Climat sahélien (chaud et peu pluvieux)', 'Climat équatorial très pluvieux', 'Climat polaire'], correctIndex: 0, explanation: 'Le Ferlo a un climat sahélien sec.' },
      { id: 'q-6g16-2', question: 'Quel type de végétation domine dans le Ferlo ?', options: ['La steppe arbustive à épineux (acacias, gommiers)', 'La forêt dense équatoriale', 'La mangrove'], correctIndex: 0, explanation: 'Les épineux résistent bien au manque d’eau.' },
      { id: 'q-6g16-3', question: 'Comment obtient-on de l’eau toute l’année dans le Ferlo ?', options: ['Grâce aux forages profonds qui puisent dans la nappe souterraine', 'Par la fonte des glaciers', 'Par les marées océaniques'], correctIndex: 0, explanation: 'Les forages assurent l’abreuvement des hommes et du bétail.' }
    ],
    exercises: [
      { id: 'ex-6g16-1', title: 'Exercice 1 — Adaptation', statement: 'Pourquoi les arbres du Ferlo (acacias) ont-ils souvent des épines et de petites feuilles ?', solution: 'Pour réduire l’évaporation de l’eau et se protéger contre la sécheresse.' },
      { id: 'ex-6g16-2', title: 'Exercice 2 — Hydrographie', statement: 'Qu’est-ce qu’une « vallée fossile » ?', solution: 'Un ancien lit de rivière qui est aujourd’hui à sec la plus grande partie de l’année.' }
    ],
    memo: ['Ferlo : climat sahélien sec, steppe à épineux, vallées fossiles, rôle vital des forages.'],
    lexicon: [{ term: 'Steppe', def: 'Formation végétale ouverte composée d’herbes courtes et d’arbustes épineux espacés.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-17-ferlo-population',
    order: 17,
    part: 'Partie 3 : Le Ferlo',
    title: 'La population',
    desc: 'Peuplement majoritairement peul, faibles densités, habitat dispersé et mobilité liée à la transhumance.',
    intro: 'Contrairement au Bassin arachidier ou à Dakar, le Ferlo est très peu peuplé : on y compte souvent moins de 15 habitants par km².',
    body: 'La population est majoritairement peule (éleveurs), avec aussi des Wolofs au sud-ouest et des Maures au nord. L’habitat est très dispersé en petits campements familiaux (« wouro ») proches des points d’eau. Lors des grandes sécheresses, une partie de la population se déplace temporairement avec les troupeaux vers le sud : c’est la transhumance.',
    calloutTitle: 'Faible densité et mobilité',
    calloutBody: 'Le mode de vie des éleveurs du Ferlo s’adapte intelligemment à la recherche d’eau et de pâturages.',
    quiz: [
      { id: 'q-6g17-1', question: 'Comment est la densité de population dans le Ferlo ?', options: ['Faible (population peu nombreuse sur un grand espace)', 'La plus élevée du Sénégal', 'Supérieure à Dakar'], correctIndex: 0, explanation: 'La rareté de l’eau explique les faibles densités.' },
      { id: 'q-6g17-2', question: 'Quelle communauté est majoritaire parmi les éleveurs du Ferlo ?', options: ['Les Peuls', 'Les Esquimaux', 'Les Celtes'], correctIndex: 0, explanation: 'Les Peuls forment l’essentiel des pasteurs du Ferlo.' },
      { id: 'q-6g17-3', question: 'Comment appelle-t-on le déplacement saisonnier des éleveurs et troupeaux à la recherche d’eau et d’herbe ?', options: ['La transhumance', 'L’urbanisation', 'La sédentarisation'], correctIndex: 0, explanation: 'La transhumance suit les saisons et les pâturages.' }
    ],
    exercises: [
      { id: 'ex-6g17-1', title: 'Exercice 1 — Expliquer', statement: 'Pourquoi l’habitat du Ferlo est-il souvent dispersé en petits campements ?', solution: 'Parce que chaque troupeau a besoin d’un grand espace de pâturage autour des points d’eau.' },
      { id: 'ex-6g17-2', title: 'Exercice 2 — Comparer', statement: 'Compare la densité de population du Ferlo à celle de Dakar.', solution: 'Très faible dans le Ferlo (< 15 hab./km² en général) contre plusieurs milliers d’habitants/km² à Dakar.' }
    ],
    memo: ['Ferlo : faibles densités, peuplement peul majoritaire, habitat dispersé et transhumance.'],
    lexicon: [{ term: 'Transhumance', def: 'Déplacement saisonnier des troupeaux et de leurs bergers vers de nouveaux pâturages et points d’eau.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-18-ferlo-espace',
    order: 18,
    part: 'Partie 3 : Le Ferlo',
    title: 'L’organisation de l’espace',
    desc: 'Campements, villages autour des forages pastoraux, bourgs-centres (Dahra, Linguère) et grands marchés à bétail.',
    intro: 'Dans le Ferlo, l’eau commande la répartition des hommes : les villages et campements s’organisent autour des forages.',
    body: 'Depuis l’installation des forages pastoraux dans les années 1950–1980, de nombreux éleveurs se sont regroupés dans des villages permanents proches de ces points d’eau. Les routes relient les marchés hebdomadaires spécialisés dans le commerce du bétail (comme Dahra Djoloff, Linguère, Barkédji), qui approvisionnent les grandes villes du pays.',
    calloutTitle: 'Le forage, cœur du territoire',
    calloutBody: 'Autour de chaque forage se trouvent les abreuvoirs, les boutiques, parfois une école, un poste de santé et un marché.',
    quiz: [
      { id: 'q-6g18-1', question: 'Autour de quel équipement se regroupent aujourd’hui de nombreux villages du Ferlo ?', options: ['Les forages pastoraux', 'Les ports maritimes', 'Les gares maritimes'], correctIndex: 0, explanation: 'Les forages fixent la population et permettent d’abreuver les troupeaux.' },
      { id: 'q-6g18-2', question: 'Quel marché du Ferlo est célèbre dans tout le Sénégal pour la vente de bétail ?', options: ['Dahra Djoloff', 'Gorée', 'Cap Skirring'], correctIndex: 0, explanation: 'Dahra Djoloff est l’un des plus grands marchés à bétail du pays.' },
      { id: 'q-6g18-3', question: 'Quel équipement trouve-t-on autour d’un forage ?', options: ['Des abreuvoirs pour le bétail et des points de service', 'Des phares marins', 'Des pistes de ski'], correctIndex: 0, explanation: 'Les abreuvoirs permettent à des milliers de têtes de bétail de boire.' }
    ],
    exercises: [
      { id: 'ex-6g18-1', title: 'Exercice 1 — Rôle des forages', statement: 'Explique comment la création des forages a modifié la vie des éleveurs du Ferlo.', solution: 'Elle a permis de disposer d’eau toute l’année et a favorisé la sédentarisation partielle autour de villages équipés.' },
      { id: 'ex-6g18-2', title: 'Exercice 2 — Commerce', statement: 'Quel est le rôle du marché de Dahra Djoloff ?', solution: 'C’est un grand marché de bétail où l’on vend moutons, bœufs et chèvres vers Dakar et les autres villes.' }
    ],
    memo: ['Espace organisé autour des forages pastoraux et des grands marchés à bétail (Dahra, Linguère).'],
    lexicon: [{ term: 'Forage', def: 'Puits profond creusé mécaniquement pour pomper l’eau des nappes souterraines.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-19-ferlo-pastorale',
    order: 19,
    part: 'Partie 3 : Le Ferlo',
    title: 'L’activité pastorale',
    desc: 'Élevage extensif (zébus, moutons, chèvres), transhumance, produits de l’élevage (lait, viande, cuirs) et cueillette de gomme arabique.',
    intro: 'L’élevage extensif est l’activité économique majeure du Ferlo, qui constitue l’un des principaux réservoirs de bétail du Sénégal.',
    body: 'Les troupeaux (zébus Gobra, moutons, chèvres) paissent librement en brousse. Pendant l’hivernage, l’herbe pousse autour des mares ; en saison sèche, les éleveurs se rapprochent des forages ou partent en transhumance vers le Bassin arachidier, le Sine-Saloum ou la vallée. Outre la viande et les cuirs, le Ferlo produit du lait (collecté par des laiteries locales comme à Dahra ou Richard-Toll) et de la gomme arabique issue des acacias.',
    calloutTitle: 'Richesses du Ferlo',
    calloutBody: 'Viande, lait caillé, beurre, peaux et gomme arabique font vivre les familles et alimentent tout le Sénégal.',
    quiz: [
      { id: 'q-6g19-1', question: 'Quel type d’élevage domine dans le Ferlo ?', options: ['L’élevage extensif (en plein air sur de grands espaces)', 'L’élevage sous-marin', 'L’élevage en gratte-ciel'], correctIndex: 0, explanation: 'Les troupeaux se déplacent sur de vastes pâturages naturels.' },
      { id: 'q-6g19-2', question: 'Quelle race de bovin sénégalais est emblématique du Ferlo ?', options: ['Le zébu Gobra', 'Le renne', 'Le lama'], correctIndex: 0, explanation: 'Le zébu Gobra est bien adapté à la chaleur et à la marche.' },
      { id: 'q-6g19-3', question: 'Quelle ressource naturelle récolte-t-on sur certains acacias du Ferlo ?', options: ['La gomme arabique', 'Le caoutchouc synthétique', 'La houille'], correctIndex: 0, explanation: 'Les acacias gommiers produisent la gomme arabique.' }
    ],
    exercises: [
      { id: 'ex-6g19-1', title: 'Exercice 1 — Produits de l’élevage', statement: 'Cite 3 produits fournis par l’élevage dans le Ferlo.', solution: 'La viande, le lait (et beurre), et les peaux/cuirs.' },
      { id: 'ex-6g19-2', title: 'Exercice 2 — Saisonnalité', statement: 'Pourquoi les éleveurs descendent-ils parfois vers le sud en fin de saison sèche ?', solution: 'Pour trouver de l’herbe, de l’eau et des résidus de récoltes (fanes) pour nourrir les troupeaux.' }
    ],
    memo: ['Élevage extensif (zébu Gobra, moutons, chèvres) + lait + gomme arabique.'],
    lexicon: [{ term: 'Élevage extensif', def: 'Élevage pratiqué sur de grands espaces avec peu d’équipements intensifs.' }]
  }),

  makeGeoLesson({
    id: '6eme-geo-20-ferlo-problemes',
    order: 20,
    part: 'Partie 3 : Le Ferlo',
    title: 'Problèmes et perspectives de développement',
    desc: 'Rareté de l’eau, pannes de forages, surpâturage, feux de brousse, Grande Muraille Verte et modernisation de l’élevage.',
    intro: 'Le Ferlo est un milieu fragile où la pression des troupeaux et la sécheresse créent des déséquilibres.',
    body: 'La concentration de milliers d’animaux autour des forages provoque le surpâturage et la dégradation des sols. Les feux de brousse détruisent le fourrage sec, et les pannes de forages créent des crises d’eau. Pour l’avenir, on mise sur : la Grande Muraille Verte (reboisement d’acacias et de jujubiers), la création de pare-feu, l’énergie solaire pour les forages, les fermes laitières et les usines de transformation du lait.',
    calloutTitle: 'La Grande Muraille Verte',
    calloutBody: 'Le projet de la Grande Muraille Verte traverse le Ferlo pour stopper la désertification, restaurer les sols et créer des jardins polyvalents.',
    quiz: [
      { id: 'q-6g20-1', question: 'Qu’est-ce que le surpâturage autour d’un forage ?', options: ['Trop d’animaux piétinent et mangent toute la végétation, abîmant le sol', 'Il y a trop de poissons', 'Il pleut trop'], correctIndex: 0, explanation: 'Le surpâturage empêche l’herbe de repousser et favorise l’érosion.' },
      { id: 'q-6g20-2', question: 'Quel grand projet écologique vise à reboiser le Ferlo contre la désertification ?', options: ['La Grande Muraille Verte', 'Le Canal de Suez', 'Le Tunnel sous la Manche'], correctIndex: 0, explanation: 'La Grande Muraille Verte plante des arbres et crée des bassins de rétention.' },
      { id: 'q-6g20-3', question: 'Comment éviter que les feux de brousse ne ravagent les pâturages ?', options: ['En traçant des pare-feu et en sensibilisant les populations', 'En jetant des braises', 'En coupant tous les arbres'], correctIndex: 0, explanation: 'Les bandes pare-feu stoppent la propagation des incendies.' }
    ],
    exercises: [
      { id: 'ex-6g20-1', title: 'Exercice 1 — Défis', statement: 'Cite 3 problèmes que rencontrent les éleveurs du Ferlo.', solution: '1) Le manque d’eau / pannes de forages ; 2) Le surpâturage ; 3) Les feux de brousse et vols de bétail.' },
      { id: 'ex-6g20-2', title: 'Exercice 2 — Modernisation', statement: 'Comment l’énergie solaire aide-t-elle les forages du Ferlo ?', solution: 'Les panneaux solaires permettent de pomper l’eau sans dépendre uniquement du gasoil, souvent cher.' }
    ],
    memo: ['Défis : eau, surpâturage, feux de brousse.', 'Solutions : Grande Muraille Verte, pare-feu, forages solaires, valorisation du lait.'],
    lexicon: [{ term: 'Surpâturage', def: 'Dégradation d’un pâturage due à un nombre trop élevé d’animaux sur une même surface.' }]
  })
];
