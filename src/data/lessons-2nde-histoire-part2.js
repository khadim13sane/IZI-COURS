export const LESSONS_2NDE_HISTOIRE_PART2 = [
  {
    id: '2nde-hist-14-empire-jolof',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'L’empire du Jolof',
    subtitle: 'Fondation mythique et historique (Ndiadiane Ndiaye), organisation politique, essor et dislocation (Danki, 1549).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Retracer les origines et l’extension de la confédération du Jolof (XIIIe–XVIe siècles)',
      'Décrire son organisation politique et sociale (Bourba Jolof, États vassaux, castes et ordres)',
      'Expliquer les causes de son éclatement à la bataille de Danki (1549)'
    ],
    memo: [
      'Fondateur : Ndiadiane Ndiaye (XIIIe–XIVe s.), premier Bourba Jolof ; capitale : Yang-Yang / Ouarkhokh.',
      'Confédération regroupant : Jolof (suzerain), Walo, Cayor, Baol, Sine et Saloum.',
      '1549 : Bataille de Danki -> Amary Ngoné Sobel Fall (Cayor) bat le Bourba Leele Fouli Fak et rend le Cayor indépendant, suivi des autres provinces.'
    ],
    sections: [
      {
        title: '1. Origines et apogée de la confédération du Jolof',
        body: [
          'Né entre le XIIIe et le XIVe siècle dans le contexte de l’effritement du Ghana et de la poussée du Mali, l’empire du Jolof est fondé selon la tradition par Ndiadiane Ndiaye, figure légendaire qui réconcilie les pêcheurs et villageois du Walo avant d’être proclamé premier Bourba Jolof.',
          'À son apogée (XVe s.), le Jolof forme une vaste confédération fédérant le Jolof central et les royaumes côtiers et intérieurs du Walo, du Cayor, du Baol, du Sine et du Saloum.'
        ],
        table: {
          headers: ['Aspect', 'Organisation du Jolof'],
          rows: [
            ['Pouvoir central', 'Bourba Jolof (élu dans le lignage Ndiaye par un conseil de grands électeurs)'],
            ['Provinces vassales', 'Walo (Brak), Cayor (Damel), Baol (Teigne), Sine et Saloum (Bour)'],
            ['Société stratifiée', 'Geer (nobles/hommes libres), Ñeeño (artisans castés : forgerons, griots, tisserands), Jaam (captifs)'],
            ['Économie', 'Agriculture (mil), élevage, sel, fer et commerce vers le fleuve et l’Atlantique']
          ]
        }
      },
      {
        title: '2. Organisation politique et sociale',
        body: [
          'Le Bourba gouverne avec l’aide de dignitaires et d’un conseil d’électeurs (notamment les Kangam). Chaque État vassal conserve son souverain local mais verse un tribut annuel en mil, bétail ou tissus au Bourba.'
        ]
      },
      {
        title: '3. Le déclin et la bataille de Danki (1549)',
        body: [
          'À partir du milieu du XVe siècle, l’arrivée des navigateurs portugais sur la côte atlantique enrichit directement les provinces maritimes (Cayor, Baol, Walo, Sine, Saloum) grâce au commerce des peaux, de la cire, de l’or et bientôt des esclaves, contournant le Jolof enclavé.',
          'En 1549, refusant les humiliations du tribut, le prince du Cayor Amary Ngoné Sobel Fall écrase l’armée du Bourba Leele Fouli Fak à la bataille de Danki. Le Cayor et le Baol deviennent indépendants, suivis des autres royaumes : le Jolof se replie sur son territoire central jusqu’au XIXe siècle (Alboury Ndiaye).'
        ],
        callout: {
          type: 'info',
          title: 'Unité culturelle durable',
          text: 'Malgré l’éclatement politique de 1549, les anciens royaumes du Jolof ont gardé une langue et des institutions communes qui marquent encore l’identité sénégalaise.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-14-1',
        title: 'Exercice 1 : Les royaumes vassaux',
        prompt: 'Citez les cinq principaux royaumes qui reconnaissaient la suzeraineté du Bourba Jolof.',
        solution: 'Le Walo, le Cayor, le Baol, le Sine et le Saloum.'
      },
      {
        id: 'ex-2nde-hist-14-2',
        title: 'Exercice 2 : Causes de l’éclatement (1549)',
        prompt: 'Quel facteur économique extérieur a affaibli l’autorité du Jolof sur ses provinces côtières avant 1549 ?',
        solution: 'L’ouverture du commerce atlantique avec les Portugais au XVe siècle a enrichi directement les provinces littorales (Cayor, Baol, Walo, Sine) tandis que le Jolof restait enclavé à l’intérieur.'
      },
      {
        id: 'ex-2nde-hist-14-3',
        title: 'Exercice 3 : Danki (1549)',
        prompt: 'Qui dirigea le Cayor lors de la bataille de Danki en 1549 et quel titre porta-t-il ensuite ?',
        solution: 'Amary Ngoné Sobel Fall, qui devint le premier Damel indépendant du Cayor (et Teigne du Baol).'
      }
    ],
    quiz: [
      {
        question: 'Quel personnage est considéré par la tradition comme le fondateur de l’empire du Jolof ?',
        options: ['Lat Dior', 'Ndiadiane Ndiaye', 'El Hadji Omar Tall', 'Soundiata Keïta'],
        correctIndex: 1,
        explanation: 'Ndiadiane Ndiaye est le premier Bourba Jolof.'
      },
      {
        question: 'Quel événement marque l’indépendance du Cayor face au Jolof en 1549 ?',
        options: ['La bataille de Danki', 'La bataille de Dekhlé', 'La conférence de Berlin', 'La bataille de Kirina'],
        correctIndex: 0,
        explanation: 'À Danki (1549), Amary Ngoné Sobel Fall bat le Bourba Leele Fouli Fak.'
      },
      {
        question: 'Quel titre portait le souverain du Jolof ?',
        options: ['Damel', 'Bourba', 'Brak', 'Almamy'],
        correctIndex: 1,
        explanation: 'Bourba (ou Buurba) désigne le souverain du Jolof.'
      },
      {
        question: 'Dans la société wolof ancienne, que désigne la catégorie des « Ñeeño » ?',
        options: ['Les nobles et hommes libres', 'Les artisans et artistes castés (forgerons, griots, tisserands)', 'Les rois vassaux', 'Les marchands européens'],
        correctIndex: 1,
        explanation: 'Les Ñeeño regroupent les spécialistes héréditaires des métiers manuels et de la parole.'
      }
    ],
    lexicon: [
      { term: 'Bourba Jolof', definition: 'Titre du souverain suprême de l’empire puis du royaume du Jolof.' },
      { term: 'Damel', definition: 'Titre du souverain du Cayor.' },
      { term: 'Bataille de Danki', definition: 'Victoire du Cayor en 1549 entraînant la dislocation de la confédération du Jolof.' },
      { term: 'Confédération', definition: 'Union de royaumes autonomes reconnaissant la suzeraineté d’un souverain commun.' }
    ]
  },
  {
    id: '2nde-hist-15-empire-gaabu',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'L’empire du Gaabu',
    subtitle: 'Un grand État mandingue de Sénégambie méridionale (XIIIe–XIXe s.) : Kansala, Nyanthio et résistance.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Situer l’empire du Gaabu (Haute-Casamance, Guinée-Bissau, Gambie, nord Guinée) et ses origines mandingues (Tiramakhan Traoré)',
      'Décrire son organisation politique fédérale autour des lignages Nyanthio et de la capitale Kansala',
      'Expliquer son apogée commercial et sa chute héroïque à Kansala en 1867'
    ],
    memo: [
      'Fondation : XIIIe s., issu de l’expansion occidentale du Mali sous le général Tiramakhan Traoré ; indépendant après le recul du Mali (XVIe s.).',
      'Organisation : Mansa de Kansala choisi parmi les lignages princiers Nyanthio (Same, Mane, Sane) ; provinces (tinkuru) autonomes.',
      'Chute : siège et destruction de Kansala en 1867 par l’alliance peule du Fouta-Djalon (Alfa Molo, Abdoul Qoudous).'
    ],
    sections: [
      {
        title: '1. Origines mandingues et espace géographique',
        body: [
          'Né à la suite de l’expédition vers l’ouest du général de Soundiata Keïta, Tiramakhan Traoré, au XIIIe siècle, le Gaabu (ou Kaabu) s’étend de la Gambie et de la Casamance jusqu’au nord de l’actuelle Guinée et à la Guinée-Bissau.',
          'Lorsque l’empire du Mali s’affaiblit au XVIe siècle, le Gaabu devient un puissant empire autonome qui rayonne jusqu’au XIXe siècle.'
        ]
      },
      {
        title: '2. Organisation politique et société : le pouvoir Nyanthio',
        body: [
          'Le Gaabu est une confédération de provinces (tinkuru) dirigée depuis la capitale fortifiée de Kansala (aujourd’hui en Guinée-Bissau). Le souverain suprême, le Mansa, est choisi à tour de rôle dans l’aristocratie guerrière des Nyanthio (familles Sané, Mané, etc.), selon une filiation matrilinéaire stricte (la mère doit être Nyanthio).',
          'Sa richesse repose sur l’agriculture (riz, mil), l’élevage, la cire, le fer et le commerce actif avec les côtes atlantiques (rivières du Sud, Gambie, Casamance).'
        ],
        table: {
          headers: ['Élément clé', 'Description'],
          rows: [
            ['Fondateur historique', 'Tiramakhan Traoré (lieutenant de Soundiata Keïta, XIIIe s.)'],
            ['Capitale & Pouvoir', 'Kansala ; Mansa issu des lignages matrilinéaires Nyanthio'],
            ['Provinces', 'Tinkuru (Mana, Kantora, Pakis, Sankolla, Niumi, etc.)'],
            ['Fin de l’empire', 'Bataille de Kansala (1867) face aux forces du Fouta-Djalon']
          ]
        }
      },
      {
        title: '3. La chute héroïque de Kansala (1867)',
        body: [
          'Au XIXe siècle, affaibli par des guerres civiles entre provinces et par les révolutions musulmanes peules voisines, le Gaabu est attaqué par l’armée du Fouta-Djalon alliée à Alfa Molo Balde du Fouladou. Après un siège terrible à Kansala (1867), le dernier Mansa, Janke Wali Sané, préfère faire sauter les réserves de poudre plutôt que de se rendre : cet épisode reste gravé dans l’épopée mandingue (Kelefa Sané, kora).'
        ],
        callout: {
          type: 'info',
          title: 'Héritage culturel du Gaabu',
          text: 'Le Gaabu a laissé un patrimoine musical exceptionnel : les chants épiques à la kora (comme l’air de Kelefa ou de Janke Wali) sont toujours joués en Casamance, en Gambie et en Guinée-Bissau.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-15-1',
        title: 'Exercice 1 : Liens Mali-Gaabu',
        prompt: 'Comment l’empire du Gaabu est-il historiquement lié à l’empire du Mali de Soundiata Keïta ?',
        solution: 'Il fut fondé au XIIIe siècle comme province occidentale du Mali après l’expédition du général Tiramakhan Traoré, avant de devenir pleinement indépendant au XVIe siècle.'
      },
      {
        id: 'ex-2nde-hist-15-2',
        title: 'Exercice 2 : Les Nyanthio',
        prompt: 'Qui étaient les Nyanthio et comment se transmettait leur statut ?',
        solution: 'L’aristocratie guerrière dirigeante du Gaabu, dont le statut se transmettait obligatoirement par la lignée maternelle (matrilinéarité).'
      },
      {
        id: 'ex-2nde-hist-15-3',
        title: 'Exercice 3 : Kansala (1867)',
        prompt: 'Que fit le dernier empereur Janke Wali Sané à Kansala en 1867 ?',
        solution: 'Refusant la capitulation face aux assiégeants du Fouta-Djalon, il déclencha l’explosion des poudrières de la forteresse.'
      }
    ],
    quiz: [
      {
        question: 'Quelle était la capitale fortifiée de l’empire du Gaabu ?',
        options: ['Koumbi Saleh', 'Kansala', 'Ouarkhokh', 'Tombouctou'],
        correctIndex: 1,
        explanation: 'Kansala (en Guinée-Bissau actuelle) était le cœur politique du Gaabu.'
      },
      {
        question: 'Quel général de Soundiata Keïta est à l’origine de l’implantation mandingue au Gaabu ?',
        options: ['Tiramakhan Traoré', 'Ndiadiane Ndiaye', 'Askia Mohamed', 'El Hadji Omar Tall'],
        correctIndex: 0,
        explanation: 'Tiramakhan Traoré conquit l’ouest sénégambien pour le Mali au XIIIe siècle.'
      },
      {
        question: 'Comment appelle-t-on l’aristocratie dirigeante matrilinéaire du Gaabu ?',
        options: ['Les Nyanthio', 'Les Torodo', 'Les Ceddo', 'Les Bourba'],
        correctIndex: 0,
        explanation: 'Les Nyanthio (Sané, Mané...) formaient l’élite souveraine du Gaabu.'
      },
      {
        question: 'En quelle année la forteresse de Kansala tombe-t-elle ?',
        options: ['1549', '1789', '1867', '1914'],
        correctIndex: 2,
        explanation: 'La bataille de Kansala (1867) marque la fin de l’empire du Gaabu.'
      }
    ],
    lexicon: [
      { term: 'Gaabu (Kaabu)', definition: 'Puissant empire mandingue de Sénégambie méridionale (XIIIe–XIXe s.).' },
      { term: 'Nyanthio', definition: 'Aristocratie guerrière matrilinéaire détentrice du pouvoir suprême au Gaabu.' },
      { term: 'Kansala', definition: 'Capitale du Gaabu détruite lors du siège de 1867.' },
      { term: 'Tinkuru', definition: 'Province constitutive de la confédération du Gaabu.' }
    ]
  },
  {
    id: '2nde-hist-16-technique-commentaire',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'Exercices à la technique du commentaire historique (activité de consolidation)',
    subtitle: 'Méthode complète du commentaire de document en histoire : présentation, explication critique et portée.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Présenter rigoureusement un document historique (nature, auteur, date, contexte, idée générale)',
      'Expliquer le texte passage par passage sans tomber dans la paraphrase',
      'Porter un regard critique sur l’intérêt, les limites et la portée historique du document'
    ],
    memo: [
      'Introduction du commentaire : N.A.D.C.I. (Nature, Auteur, Date, Contexte, Idée générale + annonce du plan).',
      'Développement : reprendre les passages/citations clés du texte, définir les termes historiques et éclairer par les connaissances du cours.',
      'Conclusion : intérêt et limites du document (regard critique sur l’auteur) + portée historique.'
    ],
    sections: [
      {
        title: '1. Présenter le document (Introduction)',
        body: [
          'Un commentaire historique commence par la fiche d’identité complète du document (mémo N.A.D.C.I.) : sa Nature (extrait de chronique arabe, traité, discours, lettre, carte), son Auteur (situation, fonction, point de vue), sa Date et son Contexte historique, puis son Idée générale et l’annonce des axes de commentaire.'
        ],
        table: {
          headers: ['Étape', 'Objectif', 'Erreur à éviter'],
          rows: [
            ['Introduction (N.A.D.C.I.)', 'Situer précisément le document et annoncer le plan', 'Oublier la date ou la qualité de l’auteur'],
            ['Explication analytique', 'Citer brièvement + expliquer avec le cours', 'Paraphraser (redire le texte sans rien apporter)'],
            ['Critique & Conclusion', 'Évaluer la fiabilité, les biais et la portée du texte', 'Croire naïvement tout ce qu’écrit un témoin partial']
          ]
        }
      },
      {
        title: '2. Commenter sans paraphraser',
        body: [
          'La paraphrase consiste à répéter ce que dit déjà le texte avec d’autres mots. Commenter, c’est citer une courte expression entre guillemets, puis l’expliquer à l’aide de vos connaissances : définir un titre ou un mot ancien (ex. Bourba, Mansa, cadi), rétablir les causes non dites, ou relever ce que l’auteur tait.'
        ]
      },
      {
        title: '3. L’esprit critique en conclusion',
        body: [
          'Demandez-vous toujours : quel est le parti pris de l’auteur ? Par exemple, un chroniqueur arabe médiéval comme Al-Bakri ou Ibn Battuta admire la richesse et l’ordre du Ghana ou du Mali, mais juge parfois sévèrement les coutumes non musulmanes qu’il observe de l’extérieur.'
        ],
        callout: {
          type: 'tip',
          title: 'Règle des 3 étapes dans chaque paragraphe',
          text: '1) Citer un court extrait du document ; 2) Expliquer ce qu’il signifie grâce au cours ; 3) Commenter sa valeur ou son parti pris.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-16-1',
        title: 'Exercice 1 : Rédiger une présentation (N.A.D.C.I.)',
        prompt: 'Présentez ce document : Extrait du récit de voyage d’Ibn Battuta (voyageur et juriste marocain, 1352-1353) décrivant la justice et la sécurité à la cour du Mansa Souleymane au Mali.',
        solution: 'Nature : récit de voyage. Auteur : Ibn Battuta, juriste et grand voyageur marocain. Date : 1352-1353 (XIVe s.). Contexte : apogée de l’Empire du Mali après le règne de Kankou Moussa. Idée générale : l’ordre, la piété et la sécurité exemplaires régnant dans l’Empire du Mali.'
      },
      {
        id: 'ex-2nde-hist-16-2',
        title: 'Exercice 2 : Éviter la paraphrase',
        prompt: 'Le texte dit : « Les habitants payaient un tribut annuel en mil et en chevaux au Bourba. » Proposez un commentaire historique au lieu d’une paraphrase.',
        solution: '« Ce passage illustre les liens de vassalité au sein de la confédération du Jolof : les royaumes côtiers (Cayor, Walo, Baol) reconnaissaient la suzeraineté du Bourba par un tribut agricole et militaire, avant que l’essor du commerce atlantique ne rompe cet équilibre en 1549. »'
      },
      {
        id: 'ex-2nde-hist-16-3',
        title: 'Exercice 3 : Critique d’un témoin',
        prompt: 'Quelle limite faut-il signaler lorsqu’on commente un texte d’Al-Bakri (XIe s.) sur le Ghana ?',
        solution: 'Al-Bakri n’a jamais voyagé lui-même au Ghana : il écrit depuis l’Espagne musulmane (Cordoue) en compilant des récits de marchands et voyageurs.'
      }
    ],
    quiz: [
      {
        question: 'Que signifie l’acronyme mémo N.A.D.C.I. pour l’introduction d’un commentaire ?',
        options: ['Nom, Âge, Domicile, Classe, Intérêt', 'Nature, Auteur, Date, Contexte, Idée générale', 'Nations, Alliances, Dates, Cartes, Images', 'Niveau, Axe, Détail, Citation, Index'],
        correctIndex: 1,
        explanation: 'N.A.D.C.I. récapitule les cinq éléments de présentation d’un document.'
      },
      {
        question: 'Quel est le principal défaut à éviter dans un commentaire de texte historique ?',
        options: ['Citer le texte brièvement', 'La paraphrase (répéter le texte sans l’expliquer par le cours)', 'Définir les termes techniques', 'Donner des repères chronologiques'],
        correctIndex: 1,
        explanation: 'Le commentaire doit éclairer le document par des connaissances historiques et un regard critique.'
      },
      {
        question: 'Que doit-on évaluer dans la conclusion d’un commentaire historique ?',
        options: ['L’intérêt, les limites (biais de l’auteur) et la portée historique du document', 'Uniquement le nombre de lignes du texte', 'La biographie complète de tous les rois du monde', 'L’orthographe du scribe'],
        correctIndex: 0,
        explanation: 'La conclusion dresse le bilan de ce que le texte apprend et de ses limites.'
      },
      {
        question: 'Pourquoi faut-il toujours s’intéresser à l’identité de l’auteur du document ?',
        options: ['Pour connaître son point de vue, son camp et ses éventuels préjugés', 'Pour recopier son adresse', 'Uniquement pour décorer l’introduction', 'Ce n’est pas nécessaire'],
        correctIndex: 0,
        explanation: 'Un roi, un esclave, un voyageur étranger ou un colonisateur ne racontent pas un même fait de la même manière.'
      }
    ],
    lexicon: [
      { term: 'Paraphrase', definition: 'Simple reformulation du document sans apport explicatif ni critique.' },
      { term: 'Portée historique', definition: 'Importance d’un document ou d’un événement sur le plan historique ultérieur.' },
      { term: 'Biais / Parti pris', definition: 'Orientation subjective de l’auteur influençant son témoignage.' },
      { term: 'Source primaire', definition: 'Document contemporain des faits étudiés (lettre, traité, chronique d’époque).' }
    ]
  },
  {
    id: '2nde-hist-17-traite-arabe',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'La traite arabe : origines, extensions, conséquences en Afrique et en Asie',
    subtitle: 'Routes transsahariennes, vallée du Nil et océan Indien (VIIe–XIXe s.) : mécanismes et impacts.',
    duration: '1 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Situer les origines et la durée de la traite arabo-musulmane (VIIe–XIXe siècles)',
      'Identifier ses deux grands axes (transsaharien/nilotique et océan Indien/Zanzibar)',
      'Analyser ses conséquences démographiques, sociales et culturelles en Afrique et en Asie'
    ],
    memo: [
      'Traite orientale / arabo-musulmane : du VIIe au XIXe siècle (très longue durée).',
      'Deux grands axes : 1) Transsaharien et vallée du Nil (vers Maghreb, Égypte, Moyen-Orient) ; 2) Maritime par l’océan Indien (Zanzibar, Kilwa vers Arabie, Perse, Inde).',
      'Conséquences : ponction démographique (majorité de femmes et d’enfants pour domesticité, armée, harem, mais aussi plantations comme en Irak/Zanj) et révoltes (révolte des Zanj IXe s.).'
    ],
    sections: [
      {
        title: '1. Origines et routes de la traite orientale',
        body: [
          'À partir du VIIe siècle, l’expansion du monde arabo-musulman intensifie des réseaux commerciaux préexistants reliant l’Afrique subsaharienne au Maghreb, à l’Égypte, au Moyen-Orient et à l’Asie (Péninsule arabique, Perse, Inde).',
          'Outre l’or et l’ivoire, les caravanes transsahariennes (via Tombouctou, Gao, le Bornou, le Darfour) et les boutres de l’océan Indien (depuis les cités swahilies de Kilwa, Sofala, puis Zanzibar au XIXe siècle) transportent des millions de captifs africains sur plus de douze siècles.'
        ],
        table: {
          headers: ['Axe géographique', 'Points de départ / transit', 'Destinations et emplois'],
          rows: [
            ['Transsaharien & Nil', 'Sahel, lac Tchad, Soudan (Darfour)', 'Maghreb, Égypte, Empire ottoman (domesticité, armée)'],
            ['Océan Indien & Mer Rouge', 'Côte swahilie (Kilwa, Zanzibar), Corne', 'Arabie, Irak (marais du Sud), Perse, Inde']
          ]
        }
      },
      {
        title: '2. Usages des captifs et révoltes',
        body: [
          'À la différence de la traite atlantique centrée sur les plantations américaines, la traite orientale concerne majoritairement des femmes (services domestiques, concubinage) et des enfants ou hommes employés comme soldats (mamelouks), eunuques ou travailleurs agricoles (comme dans les marais salants du sud de l’Irak, où éclate la grande révolte des Zanj de 869 à 883).'
        ]
      },
      {
        title: '3. Conséquences en Afrique et en Asie',
        body: [
          'En Afrique, cette traite provoque une ponction démographique sur la très longue durée, alimente des razzias et guerres intestines (notamment au Soudan central et oriental au XIXe siècle avec Tippo Tip). En Asie et au Moyen-Orient, elle laisse des minorités afro-descendantes (les Siddis en Inde, Afro-Irakiens, Afro-Arabes) ayant contribué aux arts, à la musique et à la défense militaire (comme Malik Ambar en Inde).'
        ],
        callout: {
          type: 'info',
          title: 'La révolte des Zanj (869-883)',
          text: 'Pendant 14 ans, des milliers d’esclaves originaires d’Afrique de l’Est (les Zanj) se soulèvent dans le sud de l’Irak contre le califat abbasside, formant un État autonome.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-17-1',
        title: 'Exercice 1 : Deux axes de la traite orientale',
        prompt: 'Nommez les deux grandes voies géographiques de la traite arabo-musulmane.',
        solution: '1) Les routes terrestres transsahariennes et la vallée du Nil. 2) La voie maritime de la mer Rouge et de l’océan Indien (côte swahilie / Zanzibar).'
      },
      {
        id: 'ex-2nde-hist-17-2',
        title: 'Exercice 2 : Comparer les emplois',
        prompt: 'Quelle différence majeure distingue les captifs de la traite orientale de ceux de la traite atlantique ?',
        solution: 'La traite orientale prélève une forte proportion de femmes et d’enfants pour les tâches domestiques et les cours, ainsi que des soldats, alors que la traite atlantique cible surtout de jeunes hommes robustes pour les plantations américaines.'
      },
      {
        id: 'ex-2nde-hist-17-3',
        title: 'Exercice 3 : Présence africaine en Asie',
        prompt: 'Citez une conséquence démographique et culturelle de cette traite en Asie.',
        solution: 'La formation de communautés afro-asiatiques (comme les Siddis en Inde et au Pakistan) qui ont enrichi les cultures locales.'
      }
    ],
    quiz: [
      {
        question: 'Quel comptoir insulaire d’Afrique de l’Est devient un grand centre de traite dans l’océan Indien au XIXe siècle ?',
        options: ['Gorée', 'Zanzibar', 'Saint-Louis', 'Madère'],
        correctIndex: 1,
        explanation: 'Zanzibar (sous domination omanaise) centralise le commerce de l’ivoire et des esclaves en Afrique orientale.'
      },
      {
        question: 'Comment appelle-t-on la grande révolte d’esclaves africains en Irak au IXe siècle ?',
        options: ['La révolte des Zanj', 'La révolution d’Haïti', 'La bataille de Danki', 'La révolte des Boxers'],
        correctIndex: 0,
        explanation: 'La révolte des Zanj (869-883) ébranle le califat abbasside.'
      },
      {
        question: 'Sur quelle durée approximative s’est étendue la traite orientale ?',
        options: ['50 ans', 'Plus de douze siècles (VIIe–XIXe s.)', 'Uniquement pendant la 1re Guerre mondiale', 'De 1914 à 1945'],
        correctIndex: 1,
        explanation: 'La traite orientale s’étend sur plus d’un millénaire.'
      },
      {
        question: 'Comment nomme-t-on les descendants d’Africains établis historiquement en Inde ?',
        options: ['Les Siddis', 'Les Garamantes', 'Les Boers', 'Les Cipayes'],
        correctIndex: 0,
        explanation: 'Les Siddis (ou Habshis) forment des communautés afro-indiennes historiques.'
      }
    ],
    lexicon: [
      { term: 'Traite orientale (arabe)', definition: 'Commerce de captifs africains vers le monde arabo-musulman et l’Asie (VIIe–XIXe s.).' },
      { term: 'Zanj', definition: 'Terme arabe médiéval désignant les habitants de la côte d’Afrique orientale.' },
      { term: 'Zanzibar', definition: 'Île d’Afrique orientale devenue plaque tournante commerciale au XIXe siècle.' },
      { term: 'Siddis', definition: 'Communautés afro-descendantes d’Inde et du Pakistan.' }
    ]
  },
  {
    id: '2nde-hist-18-traite-atlantique',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'La traite atlantique',
    subtitle: 'Commerce triangulaire (XVIe–XIXe s.), Passage du Milieu, résistances, abolitions et conséquences majeures.',
    duration: '3 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer les causes (mise en valeur des Amériques après la chute démographique amérindienne) et le mécanisme du commerce triangulaire',
      'Décrire la violence du Passage du Milieu, le système des plantations (Code noir) et les résistances (marronnage, Haïti)',
      'Analyser les conséquences démographiques, politiques et économiques en Afrique, en Europe et en Amérique, et les abolitions'
    ],
    memo: [
      'Commerce triangulaire : 1. Europe -> Afrique (pacotille, armes, tissus) ; 2. Afrique -> Amériques (captifs : Passage du Milieu) ; 3. Amériques -> Europe (sucre, coton, café, tabac).',
      '12 à 15 millions de déportés (XVIe–XIXe s.) -> saignée démographique, guerres entre royaumes, retard économique africain.',
      'Abolitions : Grande-Bretagne (1807/1833), France (1794 puis 1848 avec Victor Schœlcher), États-Unis (1865), Brésil (1888).'
    ],
    sections: [
      {
        title: '1. Origines et mécanisme du commerce triangulaire',
        body: [
          'Après la conquête des Amériques au XVIe siècle, les Européens déciment les populations amérindiennes (maladies, travail forcé dans les mines et plantations) et se tournent vers l’Afrique pour obtenir une main-d’œuvre abondante et résistante.',
          'Le commerce triangulaire relie trois continents : les navires européens (Nantes, Bordeaux, Liverpool, Lisbonne) partent chargés d’armes à feu, d’alcool, de tissus et de barres de fer pour acheter des captifs sur les côtes africaines (Gorée, Saint-Louis, Elmina, Ouidah, Loango) ; ils traversent ensuite l’Atlantique (le terrible « Passage du Milieu ») vers les Antilles, le Brésil et l’Amérique du Nord, puis rentrent en Europe chargés de sucre, café, tabac et coton.'
        ],
        table: {
          headers: ['Espace concerné', 'Conséquences de la traite atlantique'],
          rows: [
            ['Afrique', 'Déficit démographique (jeunes adultes enlevés), insécurité et guerres (ceddo/fusils), désorganisation économique'],
            ['Europe', 'Accumulation massive de capitaux (ports atlantiques), financement de la révolution industrielle'],
            ['Amériques', 'Croissance des plantations, métissage culturel, mais séquelles durables du racisme et de la ségrégation']
          ]
        }
      },
      {
        title: '2. Code noir, résistances et abolitions',
        body: [
          'Dans les colonies françaises, le Code noir (1685) réduit juridiquement l’esclave à un « bien meuble ». Partout, les captifs résistent : révoltes sur les navires négriers, fuite dans les forêts (marronnage), et révolution victorieuse de Saint-Domingue (Haïti, 1804).',
          'Sous l’effet des révoltes d’esclaves, des campagnes abolitionnistes (Lumières, sociétés des Amis des Noirs, Wilberforce, Schœlcher) et des mutations industrielles, la traite puis l’esclavage sont abolis progressivement au XIXe siècle (France : 1794, rétabli en 1802 par Napoléon, aboli définitivement le 27 avril 1848).'
        ]
      },
      {
        title: '3. Bilan historique pour l’Afrique',
        body: [
          'En privant le continent de millions de forces vives jeunes et en remplaçant l’économie productive par la chasse aux captifs alimentée par les armes européennes, la traite atlantique a durablement fragilisé l’Afrique à la veille de la conquête coloniale.'
        ],
        callout: {
          type: 'warning',
          title: 'Le Passage du Milieu',
          text: 'Entassés dans des cales sans air ni hygiène pendant plusieurs semaines, environ 15 à 20 % des captifs périssaient durant la traversée atlantique.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-18-1',
        title: 'Exercice 1 : Les trois côtés du triangle',
        prompt: 'Décrivez les cargaisons transportées sur chacun des trois trajets du commerce triangulaire.',
        solution: '1) Europe -> Afrique : fusils, poudre, tissus, alcool, verroterie. 2) Afrique -> Amériques : captifs africains. 3) Amériques -> Europe : produits tropicaux (sucre, coton, café, tabac, rhum).'
      },
      {
        id: 'ex-2nde-hist-18-2',
        title: 'Exercice 2 : Conséquences opposées',
        prompt: 'Comparez les effets économiques de la traite sur l’Europe et sur l’Afrique.',
        solution: 'Elle enrichit les ports et banques européens (accumulation de capital), tout en saignant démographiquement l’Afrique et en entretenant les guerres locales.'
      },
      {
        id: 'ex-2nde-hist-18-3',
        title: 'Exercice 3 : Abolition française',
        prompt: 'Quelles sont les deux dates d’abolition de l’esclavage par la France et quel homme politique s’illustre en 1848 ?',
        solution: '4 février 1794 (Convention, rétabli en 1802 par Bonaparte) puis abolition définitive le 27 avril 1848 sous l’impulsion de Victor Schœlcher.'
      }
    ],
    quiz: [
      {
        question: 'Que désigne l’expression « Passage du Milieu » (Middle Passage) ?',
        options: ['Le canal de Suez', 'La traversée de l’océan Atlantique par les navires négriers entre l’Afrique et les Amériques', 'La traversée du Sahara', 'Le débarquement en Europe'],
        correctIndex: 1,
        explanation: 'Le Passage du Milieu est la deuxième étape, la plus meurtrière, du commerce triangulaire.'
      },
      {
        question: 'En quelle année la France abolit-elle définitivement l’esclavage ?',
        options: ['1789', '1807', '1848', '1885'],
        correctIndex: 2,
        explanation: 'Le décret du 27 avril 1848 (porté par Victor Schœlcher) abolit définitivement l’esclavage dans les colonies françaises.'
      },
      {
        question: 'Quel texte de 1685 réglemente la condition juridique des esclaves dans les colonies françaises ?',
        options: ['Le Code noir', 'Le Traité de Versailles', 'La Déclaration de 1789', 'La Charte du Mandé'],
        correctIndex: 0,
        explanation: 'Promulgué sous Louis XIV, le Code noir fait de l’esclave un bien meuble.'
      },
      {
        question: 'Que signifie le terme « marronnage » ?',
        options: ['Un impôt portuaire', 'La fuite d’esclaves hors des plantations pour vivre libres', 'Un traité commercial', 'Une technique de culture'],
        correctIndex: 1,
        explanation: 'Les « nègres marrons » fuyaient les plantations pour fonder des communautés libres.'
      }
    ],
    lexicon: [
      { term: 'Commerce triangulaire', definition: 'Circuit atlantique reliant Europe, Afrique et Amériques entre le XVIe et le XIXe siècle.' },
      { term: 'Passage du Milieu', definition: 'Traversée transatlantique des captifs africains enchaînés dans les cales.' },
      { term: 'Marronnage', definition: 'Fuite et résistance d’esclaves s’échappant des plantations.' },
      { term: 'Code noir', definition: 'Édit royal français de 1685 fixant le statut servile dans les colonies.' }
    ]
  },
  {
    id: '2nde-hist-19-dossier-traite-senegal',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'Dossier sur la traite au Sénégal (activité de consolidation)',
    subtitle: 'Comptoirs de Saint-Louis, Gorée, Rufisque et Joal ; conséquences sociales (Signares, guerres ceddo) et mémoire.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Localiser les principaux comptoirs et escales de traite au Sénégal (Gorée, Saint-Louis, Portudal, Joal, Albreda)',
      'Analyser l’impact de la traite sur les royaumes sénégambiens (guerres ceddo, instabilité, rôle des Signares)',
      'Construire un dossier historique critique sur Gorée et la mémoire de la traite'
    ],
    memo: [
      'Comptoirs principaux : île de Gorée (prise par les Portugais, Hollandais, Français, Anglais), Saint-Louis (1659), Rufisque, Portudal, Joal, escales du fleuve (Podor, Bakel).',
      'Impact politique : multiplication des guerres intestines et pillages ceddo alimentés par la demande en fusils.',
      'Gorée : Maison des Esclaves (classée UNESCO en 1978), lieu majeur de mémoire mondiale.'
    ],
    sections: [
      {
        title: '1. Les comptoirs sénégambiens dans la traite',
        body: [
          'Dès le XVe siècle avec les Portugais puis aux XVIIe–XVIIIe siècles avec les compagnies françaises, anglaises et hollandaises, la côte sénégambienne devient une zone de comptoirs stratégiques : Saint-Louis (fondée en 1659 à l’embouchure du fleuve Sénégal, exportant gomme arabique et captifs de l’intérieur), Gorée (disputée entre Hollandais, Français et Britanniques), Rufisque, Portudal, Joal et l’escale anglaise de Fort James en Gambie.'
        ],
        table: {
          headers: ['Comptoir / Acteur', 'Rôle dans la traite sénégambienne'],
          rows: [
            ['Saint-Louis (1659)', 'Plaque tournante du fleuve Sénégal (captifs du Haut-Fleuve et gomme)'],
            ['Île de Gorée', 'Escale fortifiée de transit et d’entrepôt entre Europe, côte et Amériques'],
            ['Signares', 'Femmes métisses ou africaines influentes du commerce côtier à Saint-Louis et Gorée'],
            ['Guerriers Ceddo', 'Troupes royales effectuant parfois des razzias pour obtenir armes et chevaux']
          ]
        }
      },
      {
        title: '2. Bouleversements internes des royaumes sénégalais',
        body: [
          'L’introduction massive des fusils de traite déséquilibre les royaumes (Cayor, Baol, Walo, Sine, Djolof) : pour se défendre ou imposer leur autorité, des souverains s’appuient sur les guerriers ceddo, ce qui multiplie les razzias contre les villages paysans et provoque des révoltes populaires musulmanes (comme la guerre des marabouts de Nasir al-Din dès 1673, puis la révolution Torodo de 1776).'
        ]
      },
      {
        title: '3. Mémoire et travail d’historien à Gorée',
        body: [
          'Inscrite au patrimoine mondial de l’UNESCO en 1978, l’île de Gorée (et la Maison des Esclaves animée longtemps par le conservateur Boubacar Joseph Ndiaye) symbolise la mémoire universelle de la traite atlantique. Un bon dossier d’élève associe les données quantitatives établies par les historiens sur l’ensemble de la Sénégambie (Saint-Louis, Gambie, Gorée, Casamance) à la dimension mémorielle et humaine.'
        ],
        callout: {
          type: 'info',
          title: 'Précision historique pour votre dossier',
          text: 'Les historiens montrent que les flux de captifs de Sénégambie partaient autant par le fleuve Sénégal (Saint-Louis) et la Gambie que par Gorée, qui servait surtout de dépôt fortifié et de relais maritime.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-19-1',
        title: 'Exercice 1 : Localiser les comptoirs',
        prompt: 'Citez quatre comptoirs ou escales impliqués dans la traite sur les côtes et fleuves du Sénégal.',
        solution: 'Saint-Louis, Gorée, Rufisque, Portudal, Joal (et sur le fleuve : Podor, Bakel).'
      },
      {
        id: 'ex-2nde-hist-19-2',
        title: 'Exercice 2 : Lien traite et révolutions musulmanes',
        prompt: 'Pourquoi la traite atlantique a-t-elle provoqué des réactions populaires et religieuses comme celle du Fouta-Toro ?',
        solution: 'Les populations paysannes victimes des razzias des guerriers ceddo se sont ralliées aux chefs religieux musulmans qui condamnaient la vente des musulmans et l’insécurité.'
      },
      {
        id: 'ex-2nde-hist-19-3',
        title: 'Exercice 3 : Les Signares',
        prompt: 'Qui étaient les Signares à Saint-Louis et Gorée ?',
        solution: 'Des femmes d’affaires influentes (souvent métisses) qui contrôlaient une part importante du commerce local, des maisons et des embarcations dans les deux îles.'
      }
    ],
    quiz: [
      {
        question: 'En quelle année l’île de Gorée est-elle inscrite au patrimoine mondial de l’UNESCO ?',
        options: ['1960', '1978', '1994', '2006'],
        correctIndex: 1,
        explanation: 'Gorée figure parmi les tout premiers sites classés au patrimoine mondial en 1978.'
      },
      {
        question: 'En quelle année le comptoir français de Saint-Louis est-il fondé à l’embouchure du fleuve ?',
        options: ['1492', '1659', '1789', '1848'],
        correctIndex: 1,
        explanation: 'Saint-Louis est fondée en 1659 par Louis Caullier.'
      },
      {
        question: 'Quel produit végétal non humain était également très recherché par les Européens à Saint-Louis ?',
        options: ['La gomme arabique', 'Le soja', 'La betterave', 'Le caoutchouc synthétique'],
        correctIndex: 0,
        explanation: 'La gomme arabique (récoltée sur les acacias du Ferlo et de Mauritanie) était vitale pour l’industrie textile européenne.'
      },
      {
        question: 'Quel groupe de guerriers royaux est associé aux troubles et razzias dans les royaumes wolofs durant la traite ?',
        options: ['Les Ceddo', 'Les Spahis', 'Les Amazones', 'Les Samurai'],
        correctIndex: 0,
        explanation: 'Les Ceddo formaient l’armée servile et aristocratique des souverains wolofs.'
      }
    ],
    lexicon: [
      { term: 'Signare', definition: 'Femme d’influence économique et sociale des comptoirs de Saint-Louis et Gorée (du portugais senhora).' },
      { term: 'Ceddo', definition: 'Guerrier attaché au pouvoir royal dans les royaumes wolofs et sérères.' },
      { term: 'Gomme arabique', definition: 'Résine d’acacia très prisée en Europe pour les textiles et la pharmacie.' },
      { term: 'Lieu de mémoire', definition: 'Site symbolique (comme la Maison des Esclaves de Gorée) entretenant le souvenir collectif.' }
    ]
  },
  {
    id: '2nde-hist-20-revolution-torodo',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'La révolution Torodo',
    subtitle: 'Au Fouta-Toro (1776) : Thierno Souleymane Baal, Abdoul Kader Kane et la création de l’Almamyat.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer les causes politiques, sociales et religieuses de la révolution Torodo au Fouta-Toro (1776)',
      'Identifier le rôle de Thierno Souleymane Baal puis du premier Almamy Abdoul Kader Kane',
      'Analyser les réformes de l’Almamyat et sa lutte contre les traites esclavagistes'
    ],
    memo: [
      '1776 : Révolution Torodo au Fouta-Toro (vallée du fleuve Sénégal), renversant la dynastie Denyanké.',
      'Chef spirituel et militaire : Thierno Souleymane Baal ; premier Almamy élu : Abdoul Kader Kane.',
      'Principes : État théocratique musulman électif (pas de pouvoir héréditaire absolu), interdiction de vendre les citoyens du Fouta aux négriers européens.'
    ],
    sections: [
      {
        title: '1. La crise du régime Denyanké et les causes de la révolution',
        body: [
          'Au XVIIIe siècle, le Fouta-Toro est gouverné par la dynastie peule non musulmane (ou tiédement islamisée) des Satigui Denyanké. Le pays souffre d’instabilité dynastique, d’impôts lourds, de pillages des Maures Brakna/Trarza et de l’insécurité liée à la traite atlantique.',
          'Un parti de lettrés musulmans, les Torobbe (Torodo), mené par Thierno Souleymane Baal, mobilise les paysans et élèves coraniques pour instaurer un État juste fondé sur l’islam et mettre fin aux razzias.'
        ]
      },
      {
        title: '2. La victoire de 1776 et l’institution de l’Almamyat',
        body: [
          'En 1776, les Torobbe renversent les Denyanké. Refusant la royauté héréditaire pour lui-même, Thierno Souleymane Baal fait élire le premier Almamy (de l’arabe al-imam, chef religieux et politique) : Abdoul Kader Kane, instaurant un régime électif encadré par un conseil de grands électeurs (les Jaggorde).'
        ],
        table: {
          headers: ['Acteur / Institution', 'Rôle dans la révolution Torodo'],
          rows: [
            ['Thierno Souleymane Baal', 'Initiateur et stratège de la révolution ; pose les règles morales et électives du pouvoir'],
            ['Abdoul Kader Kane', 'Premier Almamy (1776-1806) ; organise l’État, les écoles et combat la traite'],
            ['Jaggorde (Grands électeurs)', 'Conseil contrôlant et élisant l’Almamy parmi les lettrés méritants']
          ]
        }
      },
      {
        title: '3. Réformes et opposition à la traite négrière',
        body: [
          'L’Almamy Abdoul Kader Kane réforme l’administration des provinces, multiplie les écoles coraniques, redistribue certaines terres et signe en 1785 un traité avec le gouverneur français de Saint-Louis interdisant le passage et la vente des musulmans du Fouta comme esclaves. Il tente même d’étendre la réforme au Cayor (bataille de Bounkhouye, 1796, où il est vaincu et fait prisonnier par le Damel Amary Ngoné Ndella).'
        ],
        callout: {
          type: 'info',
          title: 'Un modèle politique original',
          text: 'L’Almamyat du Fouta-Toro remplace la monarchie héréditaire par un pouvoir électif et révocable fondé sur le savoir et la piété.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-20-1',
        title: 'Exercice 1 : Causes de 1776',
        prompt: 'Citez deux causes internes et une cause externe de la révolution Torodo de 1776.',
        solution: 'Internes : déclin et querelles de la dynastie Denyanké, essor d’une élite lettrée musulmane (Torobbe). Externe : razzias des Maures et insécurité provoquée par la traite des esclaves.'
      },
      {
        id: 'ex-2nde-hist-20-2',
        title: 'Exercice 2 : Le choix de Souleymane Baal',
        prompt: 'Quelle règle politique fondamentale Thierno Souleymane Baal impose-t-il pour le choix du chef de l’État ?',
        solution: 'Il refuse la transmission héréditaire et exige que l’Almamy soit élu pour sa science et sa droiture, sous le contrôle d’un conseil (les Jaggorde).'
      },
      {
        id: 'ex-2nde-hist-20-3',
        title: 'Exercice 3 : Lutte contre la traite',
        prompt: 'Quelle mesure célèbre prend Abdoul Kader Kane face aux négriers de Saint-Louis ?',
        solution: 'Il interdit aux navires négriers de Saint-Louis d’acheter ou de transporter des sujets musulmans du Fouta-Toro.'
      }
    ],
    quiz: [
      {
        question: 'En quelle année la révolution Torodo triomphe-t-elle au Fouta-Toro ?',
        options: ['1549', '1659', '1776', '1867'],
        correctIndex: 2,
        explanation: 'La révolution Torodo de 1776 renverse la dynastie Denyanké.'
      },
      {
        question: 'Qui est le chef spirituel initiateur de la révolution Torodo ?',
        options: ['Thierno Souleymane Baal', 'Lat Dior', 'Ndiadiane Ndiaye', 'Maba Diakhou Bâ'],
        correctIndex: 0,
        explanation: 'Thierno Souleymane Baal dirige la révolution puis désigne Abdoul Kader Kane comme premier Almamy.'
      },
      {
        question: 'Que signifie le titre d’« Almamy » ?',
        options: ['Gouverneur colonial', 'Chef de la communauté (de al-imam)', 'Guerrier ceddo', 'Marchand portugais'],
        correctIndex: 1,
        explanation: 'Almamy dérive de l’arabe al-imam (guide religieux et politique).'
      },
      {
        question: 'Quelle dynastie dirigeait le Fouta-Toro avant 1776 ?',
        options: ['Les Denyanké (Satigui)', 'Les Nyanthio', 'Les Almoravides', 'Les Fall'],
        correctIndex: 0,
        explanation: 'Les Satigui Denyanké gouvernaient le Fouta depuis le XVIe siècle.'
      }
    ],
    lexicon: [
      { term: 'Torobbe (Torodo)', definition: 'Classe des lettrés musulmans du Fouta-Toro ayant conduit la révolution de 1776.' },
      { term: 'Almamyat', definition: 'Régime politique électif dirigé par un Almamy.' },
      { term: 'Denyanké', definition: 'Dynastie peule ayant régné sur le Fouta-Toro avant 1776.' },
      { term: 'Jaggorde', definition: 'Conseil des grands électeurs chargés de désigner et contrôler l’Almamy.' }
    ]
  },
  {
    id: '2nde-hist-21-empire-el-hadji-omar',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'L’empire d’El Hadji Omar Tall',
    subtitle: 'Un grand empire toucouleur (1852-1864) : réforme tidjane, conquêtes du Soudan et choc face à Faidherbe.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Retracer le parcours d’El Hadji Omar Tall (naissance à Halwar, pèlerinage, confrérie Tidjaniya)',
      'Localiser les grandes étapes de la construction de l’empire (Dinguiraye, Kaarta, Ségou, Macina)',
      'Expliquer l’affrontement avec l’avancée coloniale française (Médine 1857) et le destin de l’empire après 1864'
    ],
    memo: [
      'El Hadji Omar Tall (~1797-1864), né à Halwar (Fouta-Toro), khalife de la Tidjaniya en Afrique de l’Ouest.',
      '1852 : début du jihad depuis Dinguiraye -> conquête du Bambouk, du Kaarta, de Ségou (1861) et du Macina (1862).',
      '1857 : siège du fort français de Médine stoppé par Faidherbe -> traité de paix (1860) -> disparition à Déguembéré (falaises de Bandiagara) en 1864.'
    ],
    sections: [
      {
        title: '1. Formation et projet religieux',
        body: [
          'Né vers 1797 à Halwar (près de Podor, dans le Fouta-Toro), Omar Seydou Tall accomplit un long pèlerinage à La Mecque (1828-1830) où il reçoit le titre de khalife de la confrérie Tidjaniya pour le Soudan occidental. À son retour, il séjourne au Bornou, au Sokoto et au Fouta-Djalon, avant de s’installer à Dinguiraye (Guinée) où il forme ses disciples (talibés) et constitue un arsenal.'
        ]
      },
      {
        title: '2. Conquêtes et choc avec la France (1852-1864)',
        body: [
          'À partir de 1852, El Hadji Omar lance le jihad pour unifier et réformer les États du Soudan occidental : il conquiert le Tamba, le Bambouk, le royaume bambara du Kaarta (1855), puis le royaume de Ségou (1861) et le Macina (1862), bâtissant un immense empire de la Guinée jusqu’à Tombouctou.',
          'Sur le Haut-Fleuve Sénégal, il se heurte à l’expansion française dirigée par Faidherbe : après le célèbre siège du fort de Médine (avril-juillet 1857) où les renforts français le repoussent, les deux puissances signent un accord de délimitation en 1860.'
        ],
        table: {
          headers: ['Date', 'Événement clé'],
          rows: [
            ['1852', 'Début des conquêtes depuis Dinguiraye'],
            ['1857', 'Siège du fort de Médine face aux troupes de Faidherbe'],
            ['1861-1862', 'Prise de Ségou puis du Macina (Hamdallahi)'],
            ['1864', 'Disparition d’El Hadji Omar à Déguembéré (falaises de Bandiagara) ; Ahmadou Tall lui succède']
          ]
        }
      },
      {
        title: '3. Héritage de l’empire toucouleur',
        body: [
          'En février 1864, assiégé dans les falaises de Bandiagara (Déguembéré), El Hadji Omar disparaît dans une grotte. Son fils Ahmadou Tall maintient l’empire depuis Ségou jusqu’à la conquête coloniale française d’Archinard dans les années 1890. L’action d’El Hadji Omar a profondément ancré la confrérie Tidjaniya au Sénégal et au Mali.'
        ],
        callout: {
          type: 'info',
          title: 'Dimension intellectuelle',
          text: 'El Hadji Omar Tall était aussi un grand savant et écrivain : son ouvrage majeur, les Rimah, reste une référence spirituelle de la Tidjaniya.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-21-1',
        title: 'Exercice 1 : Parcours et confrérie',
        prompt: 'Quelle confrérie soufie El Hadji Omar Tall a-t-il diffusée en Afrique de l’Ouest et où est-il né ?',
        solution: 'La confrérie Tidjaniya ; il est né à Halwar, dans le Fouta-Toro (nord du Sénégal).'
      },
      {
        id: 'ex-2nde-hist-21-2',
        title: 'Exercice 2 : Le tournant de Médine (1857)',
        prompt: 'Pourquoi l’échec du siège de Médine en 1857 a-t-il réorienté l’empire d’El Hadji Omar ?',
        solution: 'Constatant la puissance de feu des forts français sur le fleuve Sénégal, El Hadji Omar signe la paix avec Faidherbe (1860) et dirige ses conquêtes vers l’est (Ségou, Macina).'
      },
      {
        id: 'ex-2nde-hist-21-3',
        title: 'Exercice 3 : Succession',
        prompt: 'Qui succède à El Hadji Omar Tall après sa disparition à Déguembéré en 1864 ?',
        solution: 'Son fils Ahmadou Tall (Sékou Ahmadou), établi à Ségou.'
      }
    ],
    quiz: [
      {
        question: 'Quelle confrérie musulmane El Hadji Omar Tall représente-t-il en Afrique de l’Ouest ?',
        options: ['La Tidjaniya', 'La Qadiriyya', 'Le Mouridisme', 'Le Wahhabisme'],
        correctIndex: 0,
        explanation: 'Il reçoit le titre de khalife de la Tidjaniya lors de son pèlerinage.'
      },
      {
        question: 'Quel fort français sur le Haut-Fleuve résiste au siège d’El Hadji Omar en 1857 ?',
        options: ['Gorée', 'Médine', 'Brazzaville', 'Kansala'],
        correctIndex: 1,
        explanation: 'Le fort de Médine (défendu par Paul Holle) est secouru par Faidherbe en juillet 1857.'
      },
      {
        question: 'Quels deux grands royaumes du Mali actuel El Hadji Omar conquiert-il en 1861-1862 ?',
        options: ['Ségou et le Macina', 'Le Cayor et le Baol', 'Axoum et Méroé', 'Le Dahomey et l’Ashanti'],
        correctIndex: 0,
        explanation: 'Il prend Ségou (1861) puis Hamdallahi, capitale du Macina (1862).'
      },
      {
        question: 'Où disparaît El Hadji Omar Tall en 1864 ?',
        options: ['À Saint-Louis', 'À Déguembéré (falaises de Bandiagara)', 'À Dinguiraye', 'À Tombouctou'],
        correctIndex: 1,
        explanation: 'Il disparaît en février 1864 dans les grottes de Déguembéré.'
      }
    ],
    lexicon: [
      { term: 'Tidjaniya', definition: 'Confrérie soufie fondée par Ahmed al-Tijani et diffusée par El Hadji Omar Tall.' },
      { term: 'Médine', definition: 'Poste fortifié français sur le fleuve Sénégal assiégé en 1857.' },
      { term: 'Talibé', definition: 'Disciple et élève spirituel.' },
      { term: 'Dinguiraye', definition: 'Place forte en Guinée d’où El Hadji Omar lance son mouvement en 1852.' }
    ]
  },
  {
    id: '2nde-hist-22-empire-zoulou-tchaka',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'L’empire zoulou de Tchaka',
    subtitle: 'Essor d’un État militaire centralisé en Afrique australe (1816-1828), réformes et Mfecane.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Situer l’empire zoulou en Afrique australe (Natal) au début du XIXe siècle',
      'Expliquer les réformes militaires et politiques de Tchaka (iklwa, formation en cornes de buffle, impi)',
      'Analyser les conséquences du Mfecane (« le broyage ») en Afrique australe et centrale'
    ],
    memo: [
      'Tchaka Zulu (règne 1816-1828) transforme un petit clan nguni en un puissant empire militaire.',
      'Réformes militaires : lance courte (iklwa), grand bouclier, marche pieds nus, tactique d’encerclement en « cornes de buffle ».',
      'Conséquence : le Mfecane (grandes migrations et création d’États dérivés comme les Ndébélé ou le Lesotho de Moshoeshoe).'
    ],
    sections: [
      {
        title: '1. L’ascension de Tchaka et la révolution militaire',
        body: [
          'Au début du XIXe siècle, la pression démographique, la sécheresse et la compétition pour les terres et l’ivoire provoquent des conflits entre clans nguni du Natal (Afrique du Sud actuelle). Devenu chef en 1816 avec l’appui de Dingiswayo, Tchaka unifie des dizaines de clans en une nation disciplinée : les Zoulous (« peuple du Ciel »).',
          'Il révolutionne l’art de la guerre : remplaçant les javelots de jet par une lance courte à lame large (l’iklwa) pour le combat rapproché, organisant les jeunes en régiments permanents par classes d’âge (les impi) et inventant la célèbre tactique d’encerclement en « cornes de buffle » (poitrine fixe au centre, deux ailes rapides qui encerclent l’ennemi).'
        ],
        table: {
          headers: ['Innovation de Tchaka', 'Principe', 'Effet'],
          rows: [
            ['Iklwa & grand bouclier', 'Arme de mêlée courte et bouclier en cuir', 'Supériorité décisive au corps à corps'],
            ['Impi (classes d’âge)', 'Régiments permanents casernés', 'Unification de clans divers et loyauté à l’État'],
            ['Tactique des cornes de buffle', 'Centre solide + ailes d’encerclement', 'Victoires rapides sur les armées voisines']
          ]
        }
      },
      {
        title: '2. Le Mfecane et la recomposition de l’Afrique australe',
        body: [
          'L’expansion fulgurante de l’empire zoulou déclenche le Mfecane (« l’écrasement / le temps des troubles ») : des peuples vaincus ou fuyant les guerres migrent sur des milliers de kilomètres, fondant à leur tour de nouveaux royaumes puissants — les Ndébélé de Mzilikazi au Zimbabwe, les Ngoni jusqu’en Tanzanie, ou encore le royaume défensif du Lesotho unifié par Moshoeshoe Ier.'
        ]
      },
      {
        title: '3. Assassinat de Tchaka et résistance ultérieure',
        body: [
          'Devenu autoritaire à la fin de son règne, Tchaka est assassiné en 1828 par ses demi-frères (dont Dingane). Mais l’État zoulou survit et infligera plus tard aux Britanniques la retentissante défaite d’Isandlwana en 1879 sous Cetshwayo.'
        ],
        callout: {
          type: 'info',
          title: 'Bâtisseur de nation',
          text: 'Au-delà de sa réputation guerrière, Tchaka a forgé une langue, une armée et une conscience nationale zouloues durables.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-22-1',
        title: 'Exercice 1 : La tactique des cornes de buffle',
        prompt: 'Décrivez les trois parties du dispositif de combat inventé par Tchaka.',
        solution: '1) La « poitrine » (vétérans) qui fixe l’ennemi de front. 2) Les deux « cornes » (jeunes régiments rapides) qui contournent et encerclent les flancs. 3) Les « reins » en réserve prêts à intervenir.'
      },
      {
        id: 'ex-2nde-hist-22-2',
        title: 'Exercice 2 : Le Mfecane',
        prompt: 'Qu’est-ce que le Mfecane et citez un État né de cette vague de migrations.',
        solution: 'C’est la période de bouleversements et de migrations massives provoquée par les guerres de Tchaka en Afrique australe (vers 1818-1840) ; elle a donné naissance au royaume ndébélé (Zimbabwe) et au Lesotho (Moshoeshoe).'
      },
      {
        id: 'ex-2nde-hist-22-3',
        title: 'Exercice 3 : Les impi',
        prompt: 'Quel rôle social jouaient les régiments (impi) dans l’unification zouloue ?',
        solution: 'En regroupant les jeunes gens de tous les clans conquis dans des casernes royales par classes d’âge, les impi effaçaient les rivalités claniques au profit de la nation zouloue.'
      }
    ],
    quiz: [
      {
        question: 'Dans quelle région d’Afrique Tchaka fonde-t-il l’empire zoulou (1816-1828) ?',
        options: ['En Afrique de l’Ouest', 'En Afrique australe (Natal / Afrique du Sud)', 'Dans la Corne de l’Afrique', 'Au Maghreb'],
        correctIndex: 1,
        explanation: 'L’empire zoulou se développe au Natal (Afrique du Sud actuelle).'
      },
      {
        question: 'Comment s’appelle la lance courte de mêlée introduite par Tchaka ?',
        options: ['L’iklwa', 'Le mousquet', 'L’arbalète', 'Le sabre'],
        correctIndex: 0,
        explanation: 'L’iklwa obligeait le guerrier à combattre au corps à corps.'
      },
      {
        question: 'Que désigne le mot « Mfecane » ?',
        options: ['Un traité de paix', 'La vague de guerres et de migrations en Afrique australe au XIXe s.', 'Un chant de kora', 'Une mine d’or'],
        correctIndex: 1,
        explanation: 'Le Mfecane bouleverse toute la carte politique de l’Afrique australe et centrale.'
      },
      {
        question: 'Quel roi fonde le royaume du Lesotho en rassemblant les réfugiés du Mfecane ?',
        options: ['Moshoeshoe Ier', 'Dingane', 'Samory Touré', 'Narmer'],
        correctIndex: 0,
        explanation: 'Moshoeshoe Ier utilise la diplomatie et les forteresses montagneuses pour protéger le peuple sotho.'
      }
    ],
    lexicon: [
      { term: 'Impi', definition: 'Régiment militaire zoulou organisé par classe d’âge.' },
      { term: 'Iklwa', definition: 'Lance courte à large fer conçue par Tchaka pour le combat rapproché.' },
      { term: 'Mfecane', definition: 'Période de guerres, migrations et recompositions étatiques en Afrique australe (début XIXe s.).' },
      { term: 'Nguni', definition: 'Ensemble linguistique et culturel d’Afrique australe auquel appartiennent les Zoulous.' }
    ]
  },
  {
    id: '2nde-hist-23-revolution-americaine',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'La révolution américaine',
    subtitle: 'Des Treize Colonies à l’indépendance (4 juillet 1776) et à la Constitution fédérale des États-Unis (1787).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer les causes de la rupture entre les Treize Colonies et la Grande-Bretagne (« No taxation without representation »)',
      'Retracer la guerre d’Indépendance (1775-1783) et la Déclaration d’indépendance du 4 juillet 1776',
      'Analyser les principes de la Constitution américaine de 1787 (fédéralisme, séparation des pouvoirs) et ses limites (esclavage)'
    ],
    memo: [
      'Causes : taxes britanniques (Stamp Act, Tea Act -> Boston Tea Party, 1773) sans représentants américains au Parlement de Londres.',
      '4 juillet 1776 : Déclaration d’indépendance (Thomas Jefferson) inspirée des Lumières.',
      '1783 : Traité de Paris (victoire grâce à George Washington et l’aide française). 1787 : Constitution fédérale.'
    ],
    sections: [
      {
        title: '1. Le conflit fiscal et politique avec Londres',
        body: [
          'Au XVIIIe siècle, les Treize Colonies britanniques d’Amérique du Nord prospèrent mais supportent mal le monopole commercial de Londres et les nouveaux impôts (Stamp Act, taxe sur le thé) destinés à payer la guerre de Sept Ans. Leur slogan : « Pas d’impôt sans représentation ! » En décembre 1773, lors de la Boston Tea Party, des colons jettent à la mer des caisses de thé britannique.'
        ],
        table: {
          headers: ['Date', 'Événement clé'],
          rows: [
            ['1773', 'Boston Tea Party contre le monopole du thé'],
            ['4 juillet 1776', 'Déclaration d’indépendance rédigée par Thomas Jefferson'],
            ['1781 / 1783', 'Victoire décisive de Yorktown (avec la France) ; traité de Paris (1783)'],
            ['1787', 'Constitution des États-Unis (république fédérale, séparation des pouvoirs)']
          ]
        }
      },
      {
        title: '2. Guerre d’Indépendance et Déclaration de 1776',
        body: [
          'Les combats éclatent en 1775. Le 4 juillet 1776, le Congrès adopte la Déclaration d’indépendance rédigée par Thomas Jefferson, proclamant au nom des Lumières que « tous les hommes sont créés égaux » et dotés de droits inaliénables (vie, liberté, recherche du bonheur). Soutenue par la France (La Fayette), l’armée de George Washington obtient la reddition britannique à Yorktown (1781), confirmée par le traité de Paris (1783).'
        ]
      },
      {
        title: '3. La Constitution de 1787 et ses contradictions',
        body: [
          'La Constitution de 1787 (toujours en vigueur) fonde une république fédérale appliquant la séparation des pouvoirs de Montesquieu : Congrès (législatif), Président (exécutif, premier titulaire George Washington) et Cour suprême (judiciaire). Mais cette démocratie laisse de côté les femmes, les Amérindiens et maintient l’esclavage des Noirs dans le Sud.'
        ],
        callout: {
          type: 'info',
          title: 'Portée mondiale',
          text: 'Première colonie à se libérer d’une métropole européenne au nom des droits naturels, la révolution américaine inspire directement la Révolution française de 1789 et les luttes d’indépendance ultérieures.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-23-1',
        title: 'Exercice 1 : Le slogan fiscal',
        prompt: 'Expliquez le slogan des colons américains : « No taxation without representation ».',
        solution: 'Les colons refusaient de payer des impôts votés par le Parlement de Londres où ils n’avaient aucun député pour les représenter.'
      },
      {
        id: 'ex-2nde-hist-23-2',
        title: 'Exercice 2 : Influence des Lumières',
        prompt: 'Quel philosophe des Lumières inspire l’organisation des trois pouvoirs dans la Constitution américaine de 1787 ?',
        solution: 'Montesquieu (séparation entre Congrès législatif, Président exécutif et Cour suprême judiciaire).'
      },
      {
        id: 'ex-2nde-hist-23-3',
        title: 'Exercice 3 : Limites de l’égalité',
        prompt: 'Quelle contradiction majeure marque la jeune république américaine de 1787 ?',
        solution: 'Alors que la Déclaration de 1776 proclame que tous les hommes naissent égaux, la Constitution tolère le maintien de l’esclavage des Africains dans les États du Sud.'
      }
    ],
    quiz: [
      {
        question: 'À quelle date est adoptée la Déclaration d’indépendance des États-Unis ?',
        options: ['14 juillet 1789', '4 juillet 1776', '1er janvier 1804', '11 novembre 1918'],
        correctIndex: 1,
        explanation: 'Le 4 juillet 1776 est devenu la fête nationale américaine.'
      },
      {
        question: 'Qui devient le premier président des États-Unis en 1789 ?',
        options: ['Thomas Jefferson', 'George Washington', 'Abraham Lincoln', 'Benjamin Franklin'],
        correctIndex: 1,
        explanation: 'George Washington, général vainqueur de la guerre d’Indépendance, est élu premier président.'
      },
      {
        question: 'Quelle puissance européenne aide militairement et financièrement les insurgés américains contre Londres ?',
        options: ['La France', 'La Russie', 'La Prusse', 'Le Portugal'],
        correctIndex: 0,
        explanation: 'La France de Louis XVI (avec La Fayette et Rochambeau) contribue à la victoire de Yorktown (1781).'
      },
      {
        question: 'Quel type d’État crée la Constitution de 1787 ?',
        options: ['Une monarchie absolue', 'Une république fédérale à séparation des pouvoirs', 'Un empire colonial', 'Une théocratie'],
        correctIndex: 1,
        explanation: 'L’État fédéral partage les compétences avec les États fédérés.'
      }
    ],
    lexicon: [
      { term: 'Treize Colonies', definition: 'Colonies britanniques de la côte atlantique nord-américaine à l’origine des États-Unis.' },
      { term: 'Boston Tea Party', definition: 'Action de boycott (1773) où des colons détruisent des cargaisons de thé britannique.' },
      { term: 'État fédéral', definition: 'État composé d’États fédérés conservant une large autonomie sous une Constitution commune.' },
      { term: 'Congrès', definition: 'Parlement américain composé de la Chambre des représentants et du Sénat.' }
    ]
  },
  {
    id: '2nde-hist-24-revolution-francaise',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'La révolution française de 1789',
    subtitle: 'Crise de l’Ancien Régime, 1789 (Bastille, Droits de l’homme), République, Terreur et héritage universel.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Identifier les causes profondes de la Révolution (société d’ordres inégalitaire, crise financière et frumentaire, Lumières)',
      'Retracer les grandes étapes de 1789 à 1799 (États généraux, 14 juillet, 4 août, DDHC, République 1792, Terreur)',
      'Mesurer l’héritage politique universel de 1789 (souveraineté nationale, égalité civile, abolition de 1794)'
    ],
    memo: [
      'Ancien Régime : monarchie absolue + 3 ordres (Clergé, Noblesse privilégiés ; Tiers État = 98 % qui paie les impôts).',
      '1789 : Serment du Jeu de paume (20 juin), Prise de la Bastille (14 juillet), Abolition des privilèges (4 août), DDHC (26 août).',
      '1792 : Proclamation de la République -> 1793-94 : Terreur (Robespierre), 1re abolition de l’esclavage (4 fév. 1794) -> 1799 : coup d’État de Bonaparte.'
    ],
    sections: [
      {
        title: '1. La crise de l’Ancien Régime et la rupture de 1789',
        body: [
          'En 1789, la France connaît une crise financière aiguë (aggravée par l’aide à l’Amérique), une crise agricole (mauvaises récoltes, cherté du pain) et le rejet d’une société d’ordres injuste : le Tiers État (paysans, artisans, bourgeois) supporte l’essentiel des impôts tandis que le Clergé et la Noblesse détiennent les privilèges.',
          'Convoqués par Louis XVI en mai 1789, les députés du Tiers État se proclament Assemblée nationale. Le 14 juillet 1789, le peuple parisien prend la Bastille (symbole de l’absolutisme). Le 4 août, l’Assemblée abolit les droits féodaux et privilèges, et le 26 août adopte la Déclaration des droits de l’homme et du citoyen (DDHC) : « Les hommes naissent et demeurent libres et égaux en droits. »'
        ],
        table: {
          headers: ['Phase', 'Dates', 'Faits marquants'],
          rows: [
            ['Monarchie constitutionnelle', '1789-1792', '14 juillet, 4 août, DDHC (26 août), Constitution de 1791'],
            ['Ire République & Terreur', '1792-1794', 'Valmy, proclamation de la République (sept. 1792), exécution de Louis XVI, Terreur (Robespierre), abolition esclavage (1794)'],
            ['Directoire -> Consulat', '1795-1799', 'Instabilité politique ; coup d’État du 18 Brumaire (nov. 1799) par Napoléon Bonaparte']
          ]
        }
      },
      {
        title: '2. De la République à la Terreur et à Bonaparte',
        body: [
          'Face aux guerres contre les monarchies européennes et aux menaces intérieures, la République est proclamée en septembre 1792. En 1793-1794, le Comité de salut public (Robespierre) instaure la Terreur pour sauver la République (tribunaux révolutionnaires, guillotine), mais abolit aussi l’esclavage dans les colonies (4 février 1794). Après la chute de Robespierre, le Directoire s’enlise jusqu’au coup d’État de Napoléon Bonaparte (1799).'
        ]
      },
      {
        title: '3. Portée universelle de 1789',
        body: [
          'La Révolution française met fin à la société féodale, affirme la souveraineté de la Nation, l’égalité devant la loi et la liberté de pensée, inspirant les mouvements libéraux et anticoloniaux dans le monde entier — à commencer par Saint-Domingue (Haïti).'
        ],
        callout: {
          type: 'info',
          title: 'Article 1er de la DDHC',
          text: '« Les hommes naissent et demeurent libres et égaux en droits. Les distinctions sociales ne peuvent être fondées que sur l’utilité commune. »'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-24-1',
        title: 'Exercice 1 : Les trois ordres',
        prompt: 'Pourquoi la société française d’avant 1789 était-elle jugée profondément injuste par le Tiers État ?',
        solution: 'Parce que le Clergé et la Noblesse (environ 2 % de la population) possédaient de vastes terres et des privilèges fiscaux, tandis que le Tiers État (98 %) payait presque tous les impôts sans pouvoir politique.'
      },
      {
        id: 'ex-2nde-hist-24-2',
        title: 'Exercice 2 : Trois dates de l’été 1789',
        prompt: 'Donnez la signification des 14 juillet, 4 août et 26 août 1789.',
        solution: '14 juillet : prise de la Bastille (chute de l’absolutisme). 4 août : abolition des privilèges et droits féodaux. 26 août : adoption de la Déclaration des droits de l’homme et du citoyen.'
      },
      {
        id: 'ex-2nde-hist-24-3',
        title: 'Exercice 3 : Lien avec les colonies',
        prompt: 'Quelle décision majeure pour les peuples colonisés et asservis la Convention prend-elle le 4 février 1794 ?',
        solution: 'L’abolition immédiate de l’esclavage dans toutes les colonies françaises.'
      }
    ],
    quiz: [
      {
        question: 'Quel texte fondamental est adopté le 26 août 1789 ?',
        options: ['La Constitution de 1795', 'La Déclaration des droits de l’homme et du citoyen (DDHC)', 'Le Code noir', 'Le Traité de Paris'],
        correctIndex: 1,
        explanation: 'La DDHC proclame la liberté, l’égalité en droits et la souveraineté nationale.'
      },
      {
        question: 'Que décide l’Assemblée nationale dans la nuit du 4 août 1789 ?',
        options: ['La création des privilèges', 'L’abolition des privilèges et des droits féodaux', 'Le couronnement de Napoléon', 'L’invasion de l’Angleterre'],
        correctIndex: 1,
        explanation: 'La nuit du 4 août met fin à la société d’ordres et à la féodalité.'
      },
      {
        question: 'En quelle année la Ire République française est-elle proclamée ?',
        options: ['1789', '1792', '1799', '1848'],
        correctIndex: 1,
        explanation: 'La République est proclamée le 21-22 septembre 1792 après la victoire de Valmy.'
      },
      {
        question: 'Qui met fin au Directoire par le coup d’État du 18 Brumaire (1799) ?',
        options: ['Louis XVI', 'Robespierre', 'Napoléon Bonaparte', 'Voltaire'],
        correctIndex: 2,
        explanation: 'Napoléon Bonaparte prend le pouvoir en novembre 1799 et instaure le Consulat.'
      }
    ],
    lexicon: [
      { term: 'Ancien Régime', definition: 'Système politique et social français antérieur à 1789 (monarchie absolue et société d’ordres).' },
      { term: 'Tiers État', definition: 'Ordre regroupant l’immense majorité des Français (paysans, artisans, bourgeois) privés de privilèges.' },
      { term: 'DDHC', definition: 'Déclaration des droits de l’homme et du citoyen (26 août 1789).' },
      { term: 'Souveraineté nationale', definition: 'Principe selon lequel le pouvoir appartient à la Nation (au peuple) et non plus au roi.' }
    ]
  },
  {
    id: '2nde-hist-25-independance-haiti',
    classId: 'seconde',
    subjectId: 'histoire',
    series: 'Tronc commun',
    title: 'L’indépendance d’Haïti',
    subtitle: 'La seule révolution d’esclaves victorieuse de l’histoire : Toussaint Louverture, Dessalines et le 1er janvier 1804.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Expliquer les tensions sociales de la colonie sucrière de Saint-Domingue à la veille de 1791',
      'Retracer le soulèvement de 1791, l’action politique et militaire de Toussaint Louverture et la résistance contre l’expédition Leclerc',
      'Comprendre la portée historique mondiale de la proclamation d’Haïti (1er janvier 1804) par Jean-Jacques Dessalines'
    ],
    memo: [
      'Saint-Domingue : colonie française la plus riche des Antilles (sucre, café), ~500 000 esclaves noirs exploités.',
      'Août 1791 : grand soulèvement (Bois-Caïman) -> abolition locale (1793) puis générale (1794) -> ascension de Toussaint Louverture.',
      '1802 : Napoléon envoie Leclerc pour rétablir l’esclavage et capture Toussaint -> victoire de Vertières (nov. 1803) -> 1er janvier 1804 : Jean-Jacques Dessalines proclame l’indépendance d’Haïti.'
    ],
    sections: [
      {
        title: '1. Saint-Domingue en 1789 et le soulèvement de 1791',
        body: [
          'Perle des Antilles françaises, Saint-Domingue produit l’essentiel du sucre et du café européens grâce au travail forcé d’environ 500 000 esclaves africains (les « bossales » et créoles) face à 30 000 Blancs et 28 000 affranchis/libres de couleur privés de droits civiques.',
          'L’annonce des principes de 1789 (« tous les hommes naissent libres et égaux ») enflamme la colonie : en août 1791 (cérémonie du Bois-Caïman menée par Boukman), les esclaves du Nord se soulèvent. Sous leur pression et face aux attaques espagnoles et anglaises, le commissaire Sonthonax abolit l’esclavage à Saint-Domingue dès 1793, avant le décret de la Convention (1794).'
        ],
        table: {
          headers: ['Date', 'Étape décisive', 'Figure principale'],
          rows: [
            ['Août 1791', 'Insurrection générale des esclaves (Bois-Caïman)', 'Dutty Boukman'],
            ['1794-1801', 'Abolition, structuration d’un État autonome', 'Toussaint Louverture'],
            ['1802-1803', 'Expédition Leclerc, résistance nationale et victoire de Vertières', 'Jean-Jacques Dessalines'],
            ['1er janv. 1804', 'Proclamation de la République d’Haïti', 'Jean-Jacques Dessalines']
          ]
        }
      },
      {
        title: '2. Toussaint Louverture et la résistance à Napoléon',
        body: [
          'Ancien esclave devenu stratège et homme d’État remarquable, Toussaint Louverture réorganise l’armée, repousse Anglais et Espagnols, relance l’économie et promulgue une Constitution autonome en 1801 affirmant la liberté générale.',
          'Refusant cette autonomie et voulant rétablir l’esclavage (loi de mai 1802), Napoléon Bonaparte envoie une puissante expédition dirigée par le général Leclerc. Toussaint est arrêté par ruse et déporté en France au fort de Joux (où il meurt en avril 1803).'
        ]
      },
      {
        title: '3. Vertières et la naissance d’Haïti (1er janvier 1804)',
        body: [
          'Sous le commandement de Jean-Jacques Dessalines et d’Alexandre Pétion, l’armée indigène inflige aux troupes françaises une défaite décisive à la bataille de Vertières (18 novembre 1803). Le 1er janvier 1804, Dessalines proclame l’indépendance du pays sous son nom amérindien originel : Haïti (« terre des hautes montagnes »).',
          'Haïti devient ainsi la première république noire indépendante du monde et le deuxième État indépendant des Amériques, prouvant que la liberté des peuples asservis est possible.'
        ],
        callout: {
          type: 'info',
          title: 'Un symbole universel',
          text: 'L’indépendance d’Haïti en 1804 a terrifié les puissances esclavagistes (qui imposèrent longtemps un isolement diplomatique et une lourde indemnité en 1825) et inspiré les luttes d’émancipation d’Amérique latine (Bolívar) et d’Afrique.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-hist-25-1',
        title: 'Exercice 1 : Rôle de Toussaint Louverture',
        prompt: 'Pourquoi Toussaint Louverture est-il considéré comme le père fondateur de la liberté haïtienne ?',
        solution: 'Il a transformé l’insurrection des esclaves en une armée disciplinée, vaincu les armées européennes rivales, consolidé l’abolition de l’esclavage et doté Saint-Domingue d’une administration autonome.'
      },
      {
        id: 'ex-2nde-hist-25-2',
        title: 'Exercice 2 : Vertières (1803)',
        prompt: 'Quelle bataille décisive ouvre la voie à l’indépendance d’Haïti le 18 novembre 1803 ?',
        solution: 'La bataille de Vertières, remportée par l’armée indigène de Jean-Jacques Dessalines contre le corps expéditionnaire français.'
      },
      {
        id: 'ex-2nde-hist-25-3',
        title: 'Exercice 3 : Portée historique de 1804',
        prompt: 'En quoi la révolution haïtienne de 1804 est-elle unique dans l’histoire mondiale ?',
        solution: 'C’est la seule révolte d’esclaves de l’histoire qui ait abouti à la défaite d’une grande puissance coloniale européenne et à la fondation d’un État indépendant libre (première république noire).'
      }
    ],
    quiz: [
      {
        question: 'À quelle date l’indépendance d’Haïti est-elle officiellement proclamée ?',
        options: ['14 juillet 1789', '1er janvier 1804', '27 avril 1848', '4 avril 1960'],
        correctIndex: 1,
        explanation: 'Jean-Jacques Dessalines proclame l’indépendance aux Gonaïves le 1er janvier 1804.'
      },
      {
        question: 'Quel dirigeant haïtien est capturé par ruse en 1802 et déporté au fort de Joux en France ?',
        options: ['Toussaint Louverture', 'Jean-Jacques Dessalines', 'Dutty Boukman', 'Alexandre Pétion'],
        correctIndex: 0,
        explanation: 'Toussaint Louverture meurt en captivité au fort de Joux en avril 1803.'
      },
      {
        question: 'Quelle bataille du 18 novembre 1803 scelle la défaite militaire de l’armée napoléonienne ?',
        options: ['Yorktown', 'Vertières', 'Valmy', 'Adoua'],
        correctIndex: 1,
        explanation: 'La victoire de Vertières contraint les troupes françaises à capituler.'
      },
      {
        question: 'Pourquoi les révolutionnaires choisissent-ils le nom « Haïti » ?',
        options: ['En hommage à un général français', 'Pour reprendre le nom taïno/amérindien originel de l’île et rompre avec le nom colonial Saint-Domingue', 'Pour imiter le nom d’une ville d’Europe', 'Par hasard'],
        correctIndex: 1,
        explanation: 'Ayiti signifie « terre des hautes montagnes » dans la langue des premiers habitants taïnos.'
      }
    ],
    lexicon: [
      { term: 'Saint-Domingue', definition: 'Nom colonial de la partie occidentale de l’île d’Hispaniola avant 1804.' },
      { term: 'Toussaint Louverture', definition: 'Stratège et homme d’État, artisan de l’émancipation de Saint-Domingue.' },
      { term: 'Vertières', definition: 'Bataille décisive du 18 novembre 1803 remportée par les troupes de Dessalines.' },
      { term: 'Première république noire', definition: 'Statut historique unique d’Haïti dès le 1er janvier 1804.' }
    ]
  }
];
