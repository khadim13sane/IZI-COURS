function buildHist4Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '4eme', subjectId: 'histoire', series: 'Tronc commun',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/histoire', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_4EME_HISTOIRE_PART2 = [
  buildHist4Lesson({
    id: '4eme-hist-14-sokoto-macina',
    part: 'Partie 4 : L’Afrique du XVIIe au XIXe siècle',
    chapter: 'Chapitre 14 : Sokoto et Macina',
    title: 'L’Afrique occidentale : les empires peuls du Sokoto et du Macina',
    description: 'Mouvements réformateurs musulmans du XIXe siècle en Afrique de l’Ouest : Ousmane Dan Fodio et l’empire du Sokoto (Nigeria), Sékou Amadou et la Dina du Macina (Mali).',
    duration: '2 h',
    tags: ['Sokoto', 'Macina', 'Ousmane Dan Fodio', 'Sékou Amadou'],
    objectives: ['Expliquer les origines religieuses et sociales des empires de Sokoto et du Macina.', 'Présenter l’œuvre d’Ousmane Dan Fodio et de Sékou Amadou.'],
    prerequisites: ['Connaître la révolution torodo du Fouta Toro (1776).'],
    sections: [
      { id: 'sec-1', title: '1. Ousmane Dan Fodio et le califat de Sokoto (1804)', paragraphs: ['Au Nord du Nigeria actuel, le savant peul Ousmane Dan Fodio critique les injustices, les impôts abusifs et les pratiques non conformes à l’islam des rois haoussas. En 1804, il lance un mouvement réformateur qui unifie les cités haoussas dans un vaste califat centré sur Sokoto, favorisant les lettres et le commerce.'] },
      { id: 'sec-2', title: '2. Sékou Amadou et l’empire du Macina (1818)', paragraphs: ['Dans le delta intérieur du Niger (Mali actuel), Sékou Amadou fonde en 1818 l’empire théocratique du Macina (la « Dina »), avec pour nouvelle capitale Hamdallaye. Il organise rigoureusement la justice, l’enseignement, la sédentarisation des pasteurs et la gestion des pâturages (bourgoutières).'] },
      { id: 'sec-3', title: '3. Points communs et portée', paragraphs: ['Tous deux sont des États musulmans réformateurs dirigés par des lettrés, qui ont transformé politiquement et culturellement le Soudan central et occidental au XIXe siècle.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Qui a fondé l’empire (califat) de Sokoto à partir de 1804 ?', options: ['Ousmane Dan Fodio', 'Sékou Amadou', 'Tchaka', 'Askia Mohamed'], correctIndex: 0, explanation: 'Ousmane Dan Fodio unifia le Nord du Nigeria autour de Sokoto.' },
      { id: 'q2', question: 'Quelle était la capitale de l’empire du Macina fondé par Sékou Amadou ?', options: ['Hamdallaye', 'Gao', 'Koumbi Saleh', 'Dakar'], correctIndex: 0, explanation: 'Sékou Amadou fit construire Hamdallaye comme capitale de la Dina.' },
      { id: 'q3', question: 'Dans quel pays actuel se situait l’empire du Macina ?', options: ['Le Mali', 'Le Nigeria', 'L’Afrique du Sud', 'Le Sénégal'], correctIndex: 0, explanation: 'Le Macina correspond au delta intérieur du Niger au Mali.' },
      { id: 'q4', question: 'Quel point commun unit Sokoto et le Macina ?', options: ['Ce sont deux États musulmans réformateurs du XIXe siècle', 'Ce sont des colonies espagnoles', 'Ils se trouvent en Europe', 'Ils datent de l’Antiquité'], correctIndex: 0, explanation: 'Tous deux sont issus de réformes politico-religieuses au début du XIXe siècle.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Tableau comparatif', statement: 'Donner pour Sokoto et Macina : fondateur, date clé, région actuelle.', solution: 'Sokoto : Ousmane Dan Fodio, 1804, Nord du Nigeria. Macina : Sékou Amadou, 1818, Mali.' },
      { id: 'ex2', title: 'Exercice 2 : Organisation du Macina', statement: 'Citer deux réalisations de Sékou Amadou au Macina.', solution: 'Construction de Hamdallaye et organisation des écoles/justice ainsi que du calendrier pastoral.' },
      { id: 'ex3', title: 'Exercice 3 : Origine des réformes', statement: 'Contre quels abus s’élevait Ousmane Dan Fodio ?', solution: 'Contre les impôts injustes, la corruption et les guerres entre cités haoussas.' }
    ],
    memo: ['Sokoto (1804) : Ousmane Dan Fodio (Nigeria).', 'Macina (1818) : Sékou Amadou, capitale Hamdallaye (Mali).'],
    lexicon: [{ term: 'Dina', def: 'Nom donné à l’État théocratique organisé par Sékou Amadou au Macina.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-15-el-hadji-omar-tall',
    part: 'Partie 4 : L’Afrique du XVIIe au XIXe siècle',
    chapter: 'Chapitre 15 : Empire d’El Hadji Omar Tall',
    title: 'L’empire toucouleur d’El Hadji Omar Tall',
    description: 'Parcours d’El Hadji Omar Tall (Halwar, pèlerinage à La Mecque, Tidjaniyya, Dinguiraye), conquêtes au Soudan (Karta, Ségou, Macina), affrontement avec Faidherbe (Médine 1857) et héritage.',
    duration: '2 h',
    tags: ['El Hadji Omar Tall', 'Tidjaniyya', 'Ségou', 'Médine 1857'],
    objectives: ['Retracer le parcours intellectuel, spirituel et politique d’El Hadji Omar Tall.', 'Localiser son empire (de Dinguiraye à Tombouctou) et expliquer sa confrontation avec les Français à Médine (1857).'],
    prerequisites: ['Connaître le Fouta Toro et le Macina.'],
    sections: [
      { id: 'sec-1', title: '1. Formation et rayonnement spirituel', paragraphs: ['Né vers 1797 à Halwar (Fouta Toro), Omar Seydou Tall accomplit un long voyage et pèlerinage à La Mecque (1828-1838), où il devient khalife de la confrérie Tidjaniyya pour l’Afrique de l’Ouest. Il séjourne aussi à Sokoto et fonde la zawiya fortifiée de Dinguiraye (Guinée).'] },
      { id: 'sec-2', title: '2. Édification d’un vaste empire et choc avec la France', paragraphs: ['À partir de 1852, El Hadji Omar conquiert le Bambouk, le Karta et le royaume bambara de Ségou (1861), puis le Macina (1862). À l’Ouest, il se heurte à l’expansion coloniale française dirigée par Faidherbe : après le siège de Médine (1857), il conclut une trêve à l’Ouest pour concentrer son empire vers le Niger.'] },
      { id: 'sec-3', title: '3. Disparition et succession', paragraphs: ['En 1864, El Hadji Omar disparaît mystérieusement dans les falaises de Bandiagara. Son fils Ahmadou Tall poursuit la direction de l’empire depuis Ségou jusqu’à la conquête coloniale.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Où est né El Hadji Omar Tall ?', options: ['À Halwar (Fouta Toro)', 'À Dakar', 'À Sokoto', 'À Kano'], correctIndex: 0, explanation: 'Il naquit à Halwar, près de Podor dans le Fouta Toro.' },
      { id: 'q2', question: 'Quelle confrérie religieuse El Hadji Omar Tall a-t-il largement diffusée en Afrique de l’Ouest ?', options: ['La Tidjaniyya', 'Le Mouridisme', 'La Qadiriyya', 'Le protestantisme'], correctIndex: 0, explanation: 'Il fut désigné khalife de la Tidjaniyya lors de son pèlerinage.' },
      { id: 'q3', question: 'Quel fort français El Hadji Omar assiégea-t-il en 1857 ?', options: ['Le fort de Médine', 'Le fort de Gorée', 'Le château de Versailles', 'La tour Eiffel'], correctIndex: 0, explanation: 'Le siège de Médine (1857) marqua la confrontation directe avec les troupes de Faidherbe.' },
      { id: 'q4', question: 'Où disparaît El Hadji Omar en 1864 ?', options: ['Dans les falaises de Bandiagara (Dégembéré)', 'À Saint-Louis', 'À La Mecque', 'À Tombouctou'], correctIndex: 0, explanation: 'Il disparut dans les grottes de Dégembéré (falaises de Bandiagara).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Parcours d’El Hadji Omar', statement: 'Citer 3 étapes clés de la vie d’El Hadji Omar Tall (formation, conquêtes, confrontation).', solution: '1) Pèlerinage à La Mecque et mission de la Tidjaniyya ; 2) Siège de Médine face à Faidherbe (1857) ; 3) Conquête de Ségou (1861) et du Macina (1862).' },
      { id: 'ex2', title: 'Exercice 2 : Double dimension', statement: 'Pourquoi El Hadji Omar est-il à la fois une figure religieuse et politique majeure ?', solution: 'Il diffusa la Tidjaniyya tout en bâtissant un grand empire de la Guinée jusqu’au cœur du Mali.' },
      { id: 'ex3', title: 'Exercice 3 : Succession', statement: 'Qui prit la tête de l’empire après 1864 ?', solution: 'Son fils Ahmadou Tall (basé à Ségou).' }
    ],
    memo: ['El Hadji Omar Tall (Halwar, Tidjaniyya) : Dinguiraye → Médine (1857) → Ségou (1861) → Macina (1862) → Bandiagara (1864).'],
    lexicon: [{ term: 'Zawiya', def: 'Centre religieux confrérique servant de lieu de prière, d’enseignement et d’accueil.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-16-tchaka-zoulou',
    part: 'Partie 4 : L’Afrique du XVIIe au XIXe siècle',
    chapter: 'Chapitre 16 : Tchaka et le mouvement zoulou',
    title: 'Tchaka et le mouvement zoulou',
    description: 'Ascension de Tchaka en Afrique australe au début du XIXe siècle, réformes militaires (sagaie courte, formation en « tête de buffle », régiments d’âge), naissance de la nation zouloue et Mfecane.',
    duration: '2 h',
    tags: ['Tchaka', 'Zoulous', 'Afrique australe', 'Mfecane'],
    objectives: ['Situer le royaume zoulou en Afrique australe (Afrique du Sud actuelle) au début du XIXe siècle.', 'Expliquer les innovations militaires et politiques de Tchaka.', 'Comprendre les conséquences régionales du Mfecane (« bouleversement »).'],
    prerequisites: ['Savoir situer l’Afrique australe sur une carte.'],
    sections: [
      { id: 'sec-1', title: '1. Tchaka, bâtisseur d’État (1816 – 1828)', paragraphs: ['Au début du XIXe siècle, dans le Sud-Est de l’Afrique du Sud actuelle (Natal), Tchaka (Shaka) transforme un petit clan nguni en un puissant royaume unifié : l’État zoulou.'] },
      { id: 'sec-2', title: '2. Des réformes militaires révolutionnaires', paragraphs: ['Tchaka réorganise l’armée en régiments par classes d’âge (impis) entraînés à une discipline stricte. Il remplace la longue lance de jet par une sagaie courte pour le combat rapproché, crée un grand bouclier en peau de bœuf et invente la tactique d’encerclement dite en « tête de buffle » (corps central + deux cornes encerclantes).'] },
      { id: 'sec-3', title: '3. Le Mfecane et la fin de Tchaka', paragraphs: ['Les conquêtes zouloues déclenchent de vastes migrations de peuples en Afrique australe et centrale (le Mfecane), donnant naissance à de nouveaux royaumes (Sotho, Ndebele, Ngoni). Tchaka est assassiné en 1828 par ses demi-frères.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Dans quelle région d’Afrique Tchaka a-t-il bâti l’État zoulou ?', options: ['En Afrique du Nord', 'En Afrique australe (Afrique du Sud actuelle)', 'En Sénégambie', 'Dans la Corne de l’Afrique'], correctIndex: 1, explanation: 'Le royaume zoulou s’est développé dans le Natal (Afrique du Sud actuelle).' },
      { id: 'q2', question: 'Comment s’appelle la célèbre tactique d’encerclement inventée par Tchaka ?', options: ['La phalange', 'La formation en « tête de buffle »', 'La tortue romaine', 'La guerre de tranchées'], correctIndex: 1, explanation: 'Le centre attaque de face pendant que deux « cornes » encerclent l’ennemi.' },
      { id: 'q3', question: 'Quelle arme Tchaka a-t-il privilégiée pour le combat au corps à corps ?', options: ['La sagaie courte (lame large)', 'L’arquebuse', 'L’arc long', 'Le canon'], correctIndex: 0, explanation: 'La sagaie courte permettait d’être plus efficace au corps à corps derrière le grand bouclier.' },
      { id: 'q4', question: 'Que désigne le « Mfecane » ?', options: ['La période de guerres et de grandes migrations provoquée par l’essor zoulou en Afrique australe', 'Une fête agricole', 'Un traité de paix', 'Une rivière'], correctIndex: 0, explanation: 'Le Mfecane bouleversa la carte des peuples et États d’Afrique australe.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Innovations de Tchaka', statement: 'Citer deux réformes militaires de Tchaka.', solution: '1) Armement : sagaie courte et grand bouclier. 2) Tactique et organisation : régiments d’âge disciplinés et manœuvre en « tête de buffle ».' },
      { id: 'ex2', title: 'Exercice 2 : Conséquences régionales', statement: 'Quel effet le Mfecane a-t-il eu sur les pays voisins ?', solution: 'Des peuples fuyant ou imitant le modèle zoulou ont migré jusqu’au Zimbabwe, en Zambie et en Tanzanie en créant de nouveaux royaumes.' },
      { id: 'ex3', title: 'Exercice 3 : Repères', statement: 'Donner les dates approximatives du règne de Tchaka.', solution: 'De 1816 à 1828.' }
    ],
    memo: ['Tchaka (1816-1828, Afrique australe) : nation zouloue.', 'Réformes : sagaie courte, impis disciplinés, tactique en « tête de buffle » ; Mfecane.'],
    lexicon: [{ term: 'Mfecane', def: 'Vague de guerres, migrations et recompositions politiques en Afrique australe au début du XIXe siècle.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-17-royaumes-afrique-xixe',
    part: 'Partie 4 : L’Afrique du XVIIe au XIXe siècle',
    chapter: 'Chapitre 17 : Les royaumes africains au XIXe siècle',
    title: 'De la formation des royaumes au milieu du XIXe siècle',
    description: 'Bilan de l’Afrique précoloniale vers 1850 : vitalité des États (Éthiopie, Égypte de Méhémet Ali, Asante, Dahomey, Kongo, Buganda), passage au « commerce légitime » et menaces européennes croissantes.',
    duration: '2 h',
    tags: ['Afrique XIXe', 'Commerce légitime', 'Asante', 'Dahomey'],
    objectives: ['Montrer que l’Afrique du milieu du XIXe siècle est organisée en États dynamiques et modernisateurs.', 'Expliquer le passage de la traite au commerce des produits agricoles (huile de palme, arachide, gomme).'],
    prerequisites: ['Connaître l’abolition de la traite et les États africains étudiés.'],
    sections: [
      { id: 'sec-1', title: '1. Des États africains actifs vers 1850', paragraphs: ['Au milieu du XIXe siècle, loin d’être figée, l’Afrique compte des États puissants qui cherchent à se moderniser : l’Égypte de Méhémet Ali, l’Éthiopie qui se réunit, les royaumes du golfe de Guinée (Asante, Dahomey d’Abomey) et des Grands Lacs (Buganda).'] },
      { id: 'sec-2', title: '2. Le passage au « commerce légitime »', paragraphs: ['Avec l’abolition progressive de la traite, les échanges s’orientent vers les matières premières recherchées par l’industrie européenne : huile de palme (Dahomey, Niger), arachide et gomme arabique (Sénégambie), ivoire et caoutchouc.'] },
      { id: 'sec-3', title: '3. Des rivalités européennes annonçant la conquête', paragraphs: ['L’exploration de l’intérieur (Mungo Park, René Caillié, Livingstone, Stanley) et les ambitions commerciales européennes préparent l’offensive coloniale de la fin du XIXe siècle.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel produit remplace progressivement les captifs dans les exportations de Sénégambie au XIXe siècle ?', options: ['L’arachide (et la gomme arabique)', 'Le blé', 'Les machines', 'Le charbon'], correctIndex: 0, explanation: 'L’arachide devient la grande culture d’exportation dès les années 1840.' },
      { id: 'q2', question: 'Qu’appelle-t-on le « commerce légitime » au XIXe siècle ?', options: ['Le commerce de produits agricoles et matières premières remplaçant la traite négrière', 'La traite clandestine', 'Le troc sans monnaie', 'La guerre'], correctIndex: 0, explanation: 'Il désigne le commerce licite (huile de palme, arachide, ivoire...) après l’interdiction de la traite.' },
      { id: 'q3', question: 'Quel royaume ouest-africain s’illustre par son organisation militaire et ses « Amazones » (Agodjié) au XIXe siècle ?', options: ['Le Dahomey', 'Le Tekrour', 'Le Walo', 'Le Macina'], correctIndex: 0, explanation: 'Le royaume du Dahomey (Bénin actuel) possédait un célèbre corps de femmes soldats.' },
      { id: 'q4', question: 'Quel explorateur français entra à Tombouctou en 1828 ?', options: ['René Caillié', 'Vasco de Gama', 'Christophe Colomb', 'Gutenberg'], correctIndex: 0, explanation: 'René Caillié atteignit Tombouctou en 1828.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Commerce légitime', statement: 'Donner deux exemples de produits du commerce légitime en Afrique de l’Ouest.', solution: 'L’arachide (Sénégambie) et l’huile de palme (golfe de Guinée).' },
      { id: 'ex2', title: 'Exercice 2 : États africains', statement: 'Citer 3 royaumes ou États africains importants vers 1850.', solution: 'Égypte, Éthiopie, Asante, Dahomey, Sokoto, Empire d’El Hadji Omar.' },
      { id: 'ex3', title: 'Exercice 3 : Rôle des explorateurs', statement: 'Quel lien existe-t-il entre les explorations européennes du XIXe siècle et la colonisation ?', solution: 'Les cartes et renseignements recueillis par les explorateurs ont facilité la pénétration militaire et commerciale européenne.' }
    ],
    memo: ['Milieu XIXe : États africains dynamiques + passage au « commerce légitime » (arachide, huile de palme).'],
    lexicon: [{ term: 'Commerce légitime', def: 'Commerce des produits agricoles et matières premières qui succède à la traite des esclaves au XIXe siècle.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-18-commentaire-documents',
    part: 'Partie 4 : L’Afrique du XVIIe au XIXe siècle',
    chapter: 'Chapitre 18 : Activité complémentaire',
    title: 'Initiation au commentaire de documents (activité complémentaire)',
    description: 'Méthode pour étudier un document iconographique, une carte historique ou un tableau chiffré (présentation, description méthodique, explication historique et critique).',
    duration: '2 h',
    tags: ['Commentaire de documents', 'Méthodologie', 'Carte', 'Tableau'],
    objectives: ['Présenter un document historique non textuel (carte, gravure, graphique, tableau).', 'Extraire des informations précises et les expliquer par ses connaissances de cours.'],
    prerequisites: ['Méthode d’analyse d’un dossier documentaire (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Présenter le document (Nature, Source, Date, Sujet)', paragraphs: ['Avant d’interpréter une carte ou une gravure (par exemple un plan de Gorée ou un graphique des déportations), on la présente clairement : nature, auteur/source, date de réalisation ou période représentée, et idée générale.'] },
      { id: 'sec-2', title: '2. Décrire puis expliquer', paragraphs: ['On lit d’abord la légende, l’échelle et les chiffres, on décrit ce qu’on voit avec précision, puis on explique les causes et conséquences grâce aux connaissances apprises en classe.'] },
      { id: 'sec-3', title: '3. Garder un esprit critique', paragraphs: ['Un document reflète souvent le point de vue de son auteur (par exemple un gouverneur colonial ou un militant abolitionniste) : il faut toujours en tenir compte dans son bilan.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Par quoi commence-t-on toujours un commentaire de document ?', options: ['Par la conclusion', 'Par la présentation du document (nature, auteur, date, thème)', 'Par une critique sévère sans lire', 'Par recopier la légende seule'], correctIndex: 1, explanation: 'On identifie toujours le document avant de l’analyser.' },
      { id: 'q2', question: 'Sur une carte historique, que faut-il lire en priorité pour comprendre les symboles ?', options: ['La légende et l’échelle', 'Le numéro de page', 'La couleur du cadre', 'Rien'], correctIndex: 0, explanation: 'La légende donne la clé de lecture des figurés et couleurs.' },
      { id: 'q3', question: 'À quoi servent les connaissances du cours dans un commentaire ?', options: ['À expliquer et éclairer ce que montre le document', 'À remplacer le document', 'À le contredire sans preuve', 'Elles sont inutiles'], correctIndex: 0, explanation: 'Le commentaire croise les indices du document et le cours.' },
      { id: 'q4', question: 'Que signifie « garder un esprit critique » face à une source ?', options: ['Identifier le point de vue et les limites éventuelles de l’auteur', 'Tout rejeter en bloc', 'Tout croire aveuglément', 'Ne pas citer le document'], correctIndex: 0, explanation: 'Tout document est produit dans un contexte précis qu’il faut évaluer.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Grille d’analyse', statement: 'Donner les 4 informations de présentation d’un tableau statistique sur la traite négrière.', solution: 'Nature (tableau statistique), auteur/source, période couverte, thème (volumes de captifs par siècle).' },
      { id: 'ex2', title: 'Exercice 2 : Décrire vs Expliquer', statement: 'Quelle différence y a-t-il entre « décrire un pic au XVIIIe siècle » et « l’expliquer » ?', solution: 'Décrire = constater le chiffre élevé sur le graphique ; expliquer = montrer que l’essor des plantations sucrières américaines a provoqué cette hausse.' },
      { id: 'ex3', title: 'Exercice 3 : Réflexe', statement: 'Pourquoi faut-il toujours citer les chiffres ou éléments précis du document ?', solution: 'Pour prouver ses affirmations sur des données concrètes.' }
    ],
    memo: ['1) Présenter (Nature, Auteur, Date, Thème) → 2) Décrire avec la légende/chiffres → 3) Expliquer par le cours → 4) Critiquer / conclure.'],
    lexicon: [{ term: 'Source historique', def: 'Tout document ou vestige (texte, carte, objet, témoignage) permettant de connaître le passé.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-19-revolution-industrielle',
    part: 'Partie 5 : L’Europe du XVIIe au XIXe siècle',
    chapter: 'Chapitre 19 : La révolution industrielle',
    title: 'La première révolution industrielle (transformations techniques, économiques, sociales)',
    description: 'Origine en Grande-Bretagne au XVIIIe siècle, machine à vapeur (James Watt), charbon, sidérurgie, textile, chemin de fer, capitalisme et naissance de la classe ouvrière (syndicats, socialisme).',
    duration: '2 h',
    tags: ['Révolution industrielle', 'Machine à vapeur', 'Bourgeoisie', 'Prolétariat'],
    objectives: ['Identifier les innovations techniques clés (machine à vapeur de Watt, charbon, acier, chemin de fer).', 'Expliquer les transformations économiques (usines, banques, capitalisme) et sociales (bourgeoisie, ouvriers).'],
    prerequisites: ['Connaître le financement issu du grand commerce maritime.'],
    sections: [
      { id: 'sec-1', title: '1. Les innovations techniques (Grande-Bretagne, fin XVIIIe – XIXe s.)', paragraphs: ['À partir de 1760-1780 en Grande-Bretagne, la machine à vapeur perfectionnée par James Watt (1769), alimentée par le charbon, remplace la force humaine et animale. Elle révolutionne le textile, la métallurgie (fer, acier) et les transports (locomotive à vapeur, bateau à vapeur).'] },
      { id: 'sec-2', title: '2. Transformations économiques : l’âge des usines', paragraphs: ['Le travail quitte les petits ateliers artisanaux pour de grandes usines regroupant des centaines d’ouvriers autour des machines. Banques et sociétés par actions financent les chemins de fer et la grande industrie (capitalisme industriel).'] },
      { id: 'sec-3', title: '3. Transformations sociales : bourgeoisie et monde ouvrier', paragraphs: ['Deux classes s’opposent : la bourgeoisie d’affaires (propriétaire des usines et banques) et le prolétariat ouvrier, soumis au début à des journées de 12 à 15 heures, bas salaires et travail des enfants. Progressivement naissent les syndicats, le droit de grève et les idées socialistes (Karl Marx).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Dans quel pays commence la première révolution industrielle ?', options: ['En Grande-Bretagne', 'En Espagne', 'En Russie', 'Au Portugal'], correctIndex: 0, explanation: 'La Grande-Bretagne réunissait charbon, capitaux, main-d’œuvre et inventeurs.' },
      { id: 'q2', question: 'Quelle invention perfectionnée par James Watt en 1769 est le moteur de cette révolution ?', options: ['La machine à vapeur', 'L’imprimerie', 'La boussole', 'Le panneau solaire'], correctIndex: 0, explanation: 'La machine à vapeur actionna usines, locomotives et bateaux.' },
      { id: 'q3', question: 'Quelle source d’énergie alimente principalement la première révolution industrielle ?', options: ['Le charbon (houille)', 'L’énergie nucléaire', 'L’éolien', 'Le pétrole seul'], correctIndex: 0, explanation: 'Le charbon et le fer étaient les piliers de cette première phase.' },
      { id: 'q4', question: 'Comment appelle-t-on la classe des travailleurs des usines au XIXe siècle ?', options: ['La noblesse', 'Le prolétariat (classe ouvrière)', 'Le clergé', 'Les seigneurs'], correctIndex: 1, explanation: 'Le prolétariat désigne les ouvriers ne possédant que leur force de travail.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Moteurs et transports', statement: 'Citer deux nouveaux moyens de transport apparus grâce à la machine à vapeur.', solution: 'Le train (chemin de fer / locomotive) et le bateau à vapeur.' },
      { id: 'ex2', title: 'Exercice 2 : Conditions ouvrières', statement: 'Décrire deux difficultés vécues par les ouvriers au début de l’industrialisation.', solution: 'Journées de travail très longues (12-15 h), salaires très bas, logements insalubres, travail des enfants et absence de protection sociale.' },
      { id: 'ex3', title: 'Exercice 3 : Lien avec l’Afrique', statement: 'Pourquoi les pays industrialisés d’Europe recherchent-ils de plus en plus de matières premières en Afrique au XIXe siècle ?', solution: 'Pour alimenter leurs usines (huile de palme, arachide, caoutchouc, minerais) et vendre leurs produits manufacturés.' }
    ],
    memo: ['Grande-Bretagne (fin XVIIIe) : charbon + machine à vapeur (James Watt) + chemin de fer.', 'Société : bourgeoisie capitaliste vs prolétariat ouvrier → syndicats et lois sociales.'],
    lexicon: [{ term: 'Prolétariat', def: 'Classe sociale des ouvriers salariés qui vendent leur force de travail dans les usines.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-20-lumieres-xviiie',
    part: 'Partie 5 : L’Europe du XVIIe au XIXe siècle',
    chapter: 'Chapitre 20 : Les Lumières au XVIIIe siècle',
    title: 'Le mouvement des idées au XVIIIe siècle',
    description: 'Philosophie des Lumières en Europe : critique de la monarchie absolue et de l’intolérance, raison et progrès, Montesquieu (séparation des pouvoirs), Voltaire, Rousseau, Diderot (l’Encyclopédie).',
    duration: '2 h',
    tags: ['Lumières', 'Montesquieu', 'Voltaire', 'Rousseau', 'Encyclopédie'],
    objectives: ['Définir le mouvement des Lumières au XVIIIe siècle.', 'Associer chaque grand philosophe à son idée phare (séparation des pouvoirs, tolérance, souveraineté du peuple, Encyclopédie).'],
    prerequisites: ['Connaître l’Humanisme de la Renaissance (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Éclairer le monde par la raison', paragraphs: ['Au XVIIIe siècle (« Siècle des Lumières »), des penseurs et écrivains européens rejettent l’obscurantisme, les privilèges injustes de la noblesse et du clergé, et la monarchie absolue de droit divin. Ils défendent la liberté de pensée, l’égalité devant la loi, la tolérance et le progrès scientifique.'] },
      { id: 'sec-2', title: '2. Les grands philosophes des Lumières', table: { headers: ['Philosophe', 'Œuvre / Action', 'Idée essentielle'], rows: [['Montesquieu', 'De l’esprit des lois (1748)', 'Séparation des 3 pouvoirs (législatif, exécutif, judiciaire) pour éviter la tyrannie'], ['Voltaire', 'Traité sur la tolérance', 'Liberté d’expression, tolérance religieuse, critique de l’esclavage et de l’injustice'], ['Jean-Jacques Rousseau', 'Du contrat social (1762)', 'Souveraineté du peuple : la loi doit exprimer la volonté générale'], ['Diderot et d’Alembert', 'L’Encyclopédie (1751-1772)', 'Rassembler et diffuser tous les savoirs humains malgré la censure']] } },
      { id: 'sec-3', title: '3. Diffusion des idées et influence politique', paragraphs: ['Malgré la censure royale, ces idées nouvelles circulent largement dans les salons parisiens, les cafés, les journaux, les académies et les correspondances à travers toute l’Europe, préparant les révolutions américaine (1776) et française (1789).'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Ne confonds pas Montesquieu (séparation des 3 pouvoirs) et Rousseau (souveraineté du peuple et contrat social).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel philosophe des Lumières propose la séparation des trois pouvoirs ?', options: ['Montesquieu', 'Voltaire', 'Diderot', 'Louis XIV'], correctIndex: 0, explanation: 'Montesquieu distingue législatif, exécutif et judiciaire dans De l’esprit des lois.' },
      { id: 'q2', question: 'Quelle grande œuvre collective dirigée par Diderot et d’Alembert rassemble les connaissances du XVIIIe siècle ?', options: ['Le Code noir', 'L’Encyclopédie', 'La Bible', 'Le Contrat social'], correctIndex: 1, explanation: 'L’Encyclopédie fut le monument éditorial des Lumières.' },
      { id: 'q3', question: 'Pour Jean-Jacques Rousseau, à qui appartient la souveraineté ?', options: ['Au roi seul', 'Au peuple (volonté générale)', 'À l’armée', 'Aux seigneurs'], correctIndex: 1, explanation: 'Rousseau fonde l’idée de souveraineté populaire et de démocratie.' },
      { id: 'q4', question: 'Quel combat célèbre a mené Voltaire ?', options: ['La tolérance et la liberté de pensée', 'La défense de la censure', 'La féodalité', 'La guerre'], correctIndex: 0, explanation: 'Voltaire défendit ardemment la tolérance et la justice.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Trois pouvoirs', statement: 'Citer les trois pouvoirs distingués par Montesquieu et dire qui les exerce aujourd’hui dans une république comme le Sénégal.', solution: 'Pouvoir législatif (Assemblée nationale : vote les lois), pouvoir exécutif (Président et Gouvernement : applique les lois), pouvoir judiciaire (tribunaux : rend la justice).' },
      { id: 'ex2', title: 'Exercice 2 : Associer philosophe et idée', statement: 'Associer Voltaire, Rousseau, Diderot à : Encyclopédie, tolérance, souveraineté du peuple.', solution: 'Voltaire → tolérance ; Rousseau → souveraineté du peuple ; Diderot → Encyclopédie.' },
      { id: 'ex3', title: 'Exercice 3 : Raison et liberté', statement: 'Pourquoi le XVIIIe siècle est-il appelé « Siècle des Lumières » ?', solution: 'Parce que les philosophes veulent « éclairer » les esprits par la raison et le savoir contre les préjugés et l’intolérance.' }
    ],
    memo: ['Lumières (XVIIIe s.) : raison, liberté, égalité, tolérance.', 'Montesquieu (3 pouvoirs), Voltaire (tolérance), Rousseau (peuple souverain), Diderot (Encyclopédie).'],
    lexicon: [{ term: 'Séparation des pouvoirs', def: 'Principe qui confie les pouvoirs législatif, exécutif et judiciaire à des organes distincts et indépendants.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-21-revolution-francaise-1789',
    part: 'Partie 5 : L’Europe du XVIIe au XIXe siècle',
    chapter: 'Chapitre 21 : La Révolution française de 1789',
    title: 'La Révolution française de 1789 et ses conséquences',
    description: 'Crise de l’Ancien Régime, 1789 (États généraux, prise de la Bastille le 14 juillet, abolition des privilèges, Déclaration des droits de l’homme et du citoyen), République (1792) et portée mondiale.',
    duration: '2 h',
    tags: ['Révolution française', '1789', 'Bastille', 'Droits de l’homme'],
    objectives: ['Expliquer les causes (crise financière, inégalités des trois ordres, Lumières) de la Révolution de 1789.', 'Retenir les grandes journées de 1789 (14 juillet, 4 août, 26 août).', 'Mesurer la portée universelle de la Déclaration des droits de l’homme et du citoyen.'],
    prerequisites: ['Connaître la société en trois ordres et les philosophes des Lumières.'],
    sections: [
      { id: 'sec-1', title: '1. Les causes de 1789', paragraphs: ['En 1789, la France connaît une grave crise financière et alimentaire (famine) sous Louis XVI. Le Tiers État (98 % de la population) paie presque tous les impôts tandis que la noblesse et le clergé gardent leurs privilèges.'] },
      { id: 'sec-2', title: '2. L’année décisive 1789 et la République', paragraphs: ['• 5 mai 1789 : ouverture des États généraux → le Tiers État se proclame Assemblée nationale.\n• 14 juillet 1789 : prise de la forteresse royale de la Bastille par le peuple de Paris.\n• 4 août 1789 : abolition des privilèges féodaux.\n• 26 août 1789 : adoption de la Déclaration des droits de l’homme et du citoyen (« Les hommes naissent et demeurent libres et égaux en droits »).\nEn 1792, la monarchie est abolie et la Ire République est proclamée.'] },
      { id: 'sec-3', title: '3. Conséquences en Europe et dans les colonies', paragraphs: ['La Révolution diffuse les principes de liberté, d’égalité et de souveraineté nationale en Europe (guerres révolutionnaires et napoléoniennes) et inspire les luttes d’émancipation dans les colonies (Saint-Domingue/Haïti, et le cahier de doléances des habitants de Saint-Louis du Sénégal en 1789 !).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel événement a lieu le 14 juillet 1789 à Paris ?', options: ['L’abolition des privilèges', 'La prise de la Bastille', 'La proclamation de la République', 'Le couronnement de Napoléon'], correctIndex: 1, explanation: 'La prise de la Bastille le 14 juillet 1789 symbolise la chute de l’absolutisme.' },
      { id: 'q2', question: 'Quel texte fondamental est adopté le 26 août 1789 ?', options: ['Le Code noir', 'La Déclaration des droits de l’homme et du citoyen', 'La Constitution des États-Unis', 'Le traité de Tordesillas'], correctIndex: 1, explanation: 'Elle proclame la liberté et l’égalité des droits.' },
      { id: 'q3', question: 'En quelle année la Ire République française est-elle proclamée ?', options: ['1789', '1792', '1804', '1848'], correctIndex: 1, explanation: 'La République est proclamée en septembre 1792.' },
      { id: 'q4', question: 'Quel ordre social supportait l’essentiel des impôts sous l’Ancien Régime ?', options: ['Le Clergé', 'La Noblesse', 'Le Tiers État', 'Les rois'], correctIndex: 2, explanation: 'Le Tiers État (paysans, artisans, bourgeois) payait les impôts.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Chronologie de 1789', statement: 'Associer 14 juillet, 4 août et 26 août 1789 aux événements.', solution: '14 juillet : prise de la Bastille ; 4 août : abolition des privilèges ; 26 août : Déclaration des droits de l’homme et du citoyen.' },
      { id: 'ex2', title: 'Exercice 2 : Lien avec le Sénégal', statement: 'Comment les habitants de Saint-Louis participèrent-ils à l’esprit de 1789 ?', solution: 'Ils rédigèrent en 1789 un cahier de doléances demandant la liberté du commerce et la fin du monopole de la Compagnie du Sénégal.' },
      { id: 'ex3', title: 'Exercice 3 : Article 1er', statement: 'Citer le principe affirmé par l’article 1er de la Déclaration de 1789.', solution: '« Les hommes naissent et demeurent libres et égaux en droits. »' }
    ],
    memo: ['1789 : 14 juillet (Bastille), 4 août (fin des privilèges), 26 août (DDHC).', '1792 : Ire République ; diffusion des idées de liberté et égalité.'],
    lexicon: [{ term: 'Ancien Régime', def: 'Organisation politique et sociale de la France avant 1789 (monarchie absolue et société d’ordres).' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-22-naissance-etats-unis',
    part: 'Partie 6 : L’Amérique et l’Asie du XVIIe au XIXe siècle',
    chapter: 'Chapitre 22 : Naissance des États-Unis',
    title: 'L’Amérique du Nord : naissance des États-Unis',
    description: 'Des 13 colonies britanniques à la guerre d’Indépendance (George Washington), Déclaration d’indépendance du 4 juillet 1776, Constitution fédérale de 1787 et expansion vers l’Ouest.',
    duration: '2 h',
    tags: ['États-Unis', 'Indépendance 1776', 'George Washington', 'Constitution 1787'],
    objectives: ['Expliquer les causes du conflit entre les 13 colonies et la Grande-Bretagne (« pas d’impôt sans représentation »).', 'Retenir les dates clés (4 juillet 1776, Constitution de 1787) et le rôle de George Washington.', 'Décrire l’organisation fédérale des États-Unis et ses limites initiales (esclavage, Amérindiens).'],
    prerequisites: ['Connaître les Lumières et la séparation des pouvoirs.'],
    sections: [
      { id: 'sec-1', title: '1. La révolte des 13 colonies et l’Indépendance (4 juillet 1776)', paragraphs: ['Installées sur la côte atlantique d’Amérique du Nord, 13 colonies britanniques refusent les taxes imposées par Londres sans représentation au Parlement (« No taxation without representation », Boston Tea Party en 1773).', 'Le 4 juillet 1776, rédigée principalement par Thomas Jefferson, la Déclaration d’indépendance proclame la naissance des États-Unis d’Amérique. Aidés par la France (La Fayette), les insurgés commandés par George Washington remportent la victoire (Yorktown, 1781 ; traité de Paris, 1783).'] },
      { id: 'sec-2', title: '2. La Constitution de 1787', paragraphs: ['En 1787, les États-Unis adoptent une Constitution fédérale appliquant la séparation des pouvoirs : Président (exécutif, George Washington élu en 1789), Congrès (législatif) et Cour suprême (judiciaire).'] },
      { id: 'sec-3', title: '3. Expansion et contradictions', paragraphs: ['Au XIXe siècle, les États-Unis s’étendent vers l’Ouest (conquête de l’Ouest au détriment des Amérindiens), tandis que la question de l’esclavage oppose le Nord industriel au Sud planteur jusqu’à la guerre de Sécession (1861-1865).'] }
    ],
    quiz: [
      { id: 'q1', question: 'En quelle année les 13 colonies proclament-elles l’indépendance des États-Unis ?', options: ['1776 (4 juillet)', '1789', '1848', '1492'], correctIndex: 0, explanation: 'La Déclaration d’indépendance fut adoptée le 4 juillet 1776.' },
      { id: 'q2', question: 'Qui fut le chef militaire des insurgés et le premier Président des États-Unis ?', options: ['George Washington', 'Thomas Jefferson', 'Abraham Lincoln', 'Montesquieu'], correctIndex: 0, explanation: 'George Washington devint le premier président en 1789.' },
      { id: 'q3', question: 'Quel principe des Lumières inspire la Constitution américaine de 1787 ?', options: ['La monarchie absolue', 'La séparation des pouvoirs et la souveraineté du peuple', 'La féodalité', 'Le Code noir'], correctIndex: 1, explanation: 'Exécutif (Président), législatif (Congrès) et judiciaire (Cour suprême) s’équilibrent.' },
      { id: 'q4', question: 'Quelle contradiction marquait encore la jeune république américaine en 1787 ?', options: ['Le maintien de l’esclavage dans le Sud et la spoliation des Amérindiens', 'L’absence de président', 'L’absence de lois', 'Le manque de terres'], correctIndex: 0, explanation: 'L’égalité proclamée ne s’appliquait pas encore aux esclaves noirs ni aux Amérindiens.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Causes de la révolte', statement: 'Que signifie le slogan des colons « No taxation without representation » ?', solution: 'Ils refusaient de payer des impôts décidés par le Parlement de Londres où ils n’avaient aucun député élu.' },
      { id: 'ex2', title: 'Exercice 2 : Les trois pouvoirs aux USA', statement: 'Qui exerce chacun des 3 pouvoirs selon la Constitution américaine de 1787 ?', solution: 'Exécutif : Président ; Législatif : Congrès (Sénat + Chambre des représentants) ; Judiciaire : Cour suprême.' },
      { id: 'ex3', title: 'Exercice 3 : Lien avec la France', statement: 'Pourquoi l’indépendance américaine de 1776 a-t-elle influencé la France de 1789 ?', solution: 'Elle montrait qu’un peuple pouvait renverser un roi et fonder une république sur les droits naturels.' }
    ],
    memo: ['13 colonies → 4 juillet 1776 (Indépendance) → 1787 (Constitution fédérale) → George Washington 1er président.'],
    lexicon: [{ term: 'État fédéral', def: 'État composé d’États membres qui gardent des compétences locales tout en partageant un gouvernement central.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-23-empire-ottoman',
    part: 'Partie 6 : L’Amérique et l’Asie du XVIIe au XIXe siècle',
    chapter: 'Chapitre 23 : L’Empire ottoman',
    title: 'L’Empire ottoman',
    description: 'Apogée de l’Empire ottoman (prise de Constantinople 1453, Soliman le Magnifique), organisation (sultan, grand vizir, janissaires), puis déclin progressif aux XVIIIe–XIXe siècles (« homme malade de l’Europe »).',
    duration: '2 h',
    tags: ['Empire ottoman', 'Istanbul', 'Soliman le Magnifique', 'Déclin'],
    objectives: ['Situer l’Empire ottoman sur trois continents (Europe balkanique, Asie occidentale, Afrique du Nord).', 'Expliquer son apogée au XVIe siècle puis les causes de son affaiblissement aux XVIIIe–XIXe siècles.'],
    prerequisites: ['Connaître la chute de Constantinople (1453) et l’Empire byzantin.'],
    sections: [
      { id: 'sec-1', title: '1. Un empire immense entre trois continents', paragraphs: ['Fondé par les Turcs ottomans en Anatolie, l’empire prend Constantinople en 1453 (rebaptisée Istanbul) et s’étend au XVIe siècle sous Soliman le Magnifique (1520-1566) des Balkans jusqu’à l’Irak, la Syrie, l’Égypte et l’Afrique du Nord (Alger, Tunis, Tripoli).'] },
      { id: 'sec-2', title: '2. Organisation politique et militaire', paragraphs: ['Le Sultan (également calife) gouverne depuis le palais de Topkapi avec son grand vizir et le Divan (conseil). Sa force militaire repose sur le corps d’élite des janissaires et une puissante flotte en Méditerranée. Les minorités chrétiennes et juives gardent une autonomie religieuse (système des millets).'] },
      { id: 'sec-3', title: '3. Affaiblissement aux XVIIIe et XIXe siècles', paragraphs: ['Freiné devant Vienne (1683), concurrencé par les routes maritimes européennes et secoué par les révoltes nationales dans les Balkans ainsi que par les ambitions russes, autrichiennes et britanniques, l’Empire ottoman recule malgré des réformes (Tanzimat) et est surnommé « l’homme malade de l’Europe ».'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle ville devient la capitale de l’Empire ottoman après sa prise en 1453 ?', options: ['Istanbul (Constantinople)', 'Bagdad', 'Le Caire', 'Vienne'], correctIndex: 0, explanation: 'Mehmed II conquit Constantinople en 1453.' },
      { id: 'q2', question: 'Quel sultan marque l’apogée de l’Empire ottoman au XVIe siècle ?', options: ['Soliman le Magnifique', 'Saladin', 'Askia Mohamed', 'Napoléon'], correctIndex: 0, explanation: 'Soliman le Magnifique (1520-1566) porta l’empire à son extension maximale.' },
      { id: 'q3', question: 'Comment appelait-on les soldats d’élite de l’infanterie ottomane ?', options: ['Les janissaires', 'Les ceddo', 'Les chevaliers', 'Les hoplites'], correctIndex: 0, explanation: 'Les janissaires formaient l’armée permanente d’élite du Sultan.' },
      { id: 'q4', question: 'Pourquoi surnommait-on l’Empire ottoman « l’homme malade de l’Europe » au XIXe siècle ?', options: ['En raison de son affaiblissement militaire, financier et des pertes territoriales', 'À cause d’une grippe', 'Parce qu’il dominait toute l’Amérique', 'Parce qu’il n’avait pas d’armée'], correctIndex: 0, explanation: 'L’empire perdait progressivement ses provinces balkaniques et nord-africaines.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Trois continents', statement: 'Citer une région dominée par les Ottomans en Europe, une en Asie et une en Afrique.', solution: 'Europe : les Balkans (Grèce, Serbie...) ; Asie : Anatolie / Syrie / Irak ; Afrique : Égypte, Tunisie, Algérie.' },
      { id: 'ex2', title: 'Exercice 2 : Causes du déclin', statement: 'Citer deux raisons de l’affaiblissement ottoman aux XVIIIe–XIXe siècles.', solution: '1) Le retard technologique et industriel face à l’Europe et à la Russie. 2) Les réveils nationaux dans les Balkans et la corruption interne.' },
      { id: 'ex3', title: 'Exercice 3 : Tolérance relative', statement: 'Comment étaient gérées les minorités non musulmanes dans l’Empire ottoman ?', solution: 'Par le système des millets, leur reconnaissant la liberté de culte et une autonomie juridique interne.' }
    ],
    memo: ['1453 : prise de Constantinople (Istanbul) ; XVIe s. : Soliman le Magnifique.', 'Armée : janissaires ; XIXe s. : déclin (« homme malade de l’Europe »).'],
    lexicon: [{ term: 'Sultan', def: 'Titre porté par le souverain de l’Empire ottoman.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-24-commentaire-texte-historique',
    part: 'Partie 6 : L’Amérique et l’Asie du XVIIe au XIXe siècle',
    chapter: 'Chapitre 24 : Activité complémentaire',
    title: 'Initiation au commentaire de texte historique (activité complémentaire)',
    description: 'Méthode rigoureuse du commentaire de texte historique : présentation du texte, dégagement des idées directrices, explication des passages clés sans paraphraser et conclusion critique.',
    duration: '2 h',
    tags: ['Commentaire de texte', 'Méthodologie', 'Paraphrase', 'Critique'],
    objectives: ['Présenter un texte historique (nature, auteur, destinataire, date, contexte).', 'Éviter la paraphrase en expliquant les idées du texte avec ses connaissances.', 'Évaluer l’intérêt et la portée historique d’un document écrit.'],
    prerequisites: ['Méthode de la dissertation et du commentaire de documents.'],
    sections: [
      { id: 'sec-1', title: '1. Lire attentivement et présenter le texte', paragraphs: ['On numérote les lignes, on lit le texte deux fois et on répond à : Qui parle ? À qui ? Quand ? Dans quel contexte ? Quel est le type de texte (discours, traité, lettre, loi, récit de voyage) ?'] },
      { id: 'sec-2', title: '2. Expliquer sans paraphraser', paragraphs: ['Paraphraser, c’est répéter ce que dit le texte avec d’autres mots sans rien apporter. Commenter, c’est citer un court passage entre guillemets, puis l’expliquer grâce aux faits historiques du cours (causes, personnages, conséquences).'] },
      { id: 'sec-3', title: '3. Plan et conclusion du commentaire', paragraphs: ['On regroupe les explications en 2 ou 3 thèmes (au lieu de suivre ligne à ligne mécaniquement), puis on conclut sur la portée historique et les limites éventuelles du texte.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Qu’est-ce que la « paraphrase », défaut à éviter en commentaire de texte ?', options: ['Citer et expliquer par le cours', 'Répéter simplement ce que dit le texte sans l’expliquer', 'Présenter l’auteur', 'Rédiger une conclusion'], correctIndex: 1, explanation: 'La paraphrase se contente de redire le texte sans analyse historique.' },
      { id: 'q2', question: 'Comment intègre-t-on les preuves tirées du texte dans son commentaire ?', options: ['En citant de courts passages entre guillemets avec le numéro de ligne', 'En recopiant tout le texte en entier', 'Sans jamais citer le texte', 'En inventant des citations'], correctIndex: 0, explanation: 'De courtes citations précises appuient l’analyse.' },
      { id: 'q3', question: 'Quel élément est indispensable pour éclairer un texte de 1789 ou de 1848 ?', options: ['Le contexte historique de l’époque', 'La météo du jour', 'La biographie de l’élève', 'Une liste sans ordre'], correctIndex: 0, explanation: 'Replacer le texte dans son contexte permet de comprendre les intentions de l’auteur.' },
      { id: 'q4', question: 'Que contient la conclusion d’un commentaire de texte ?', options: ['L’intérêt historique du texte, ses limites et son prolongement', 'Une nouvelle citation non expliquée', 'La date de naissance de l’élève', 'Rien'], correctIndex: 0, explanation: 'Elle dresse le bilan de la valeur historique du document.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Repérer la paraphrase', statement: 'Texte : « Les hommes naissent et demeurent libres et égaux en droits. » Quelle remarque est un vrai commentaire et non une paraphrase ?\nA) L’auteur dit que les hommes sont libres et égaux dès la naissance.\nB) Cette phrase (l. 1) rompt avec la société d’Ancien Régime fondée sur les privilèges de naissance des trois ordres.', solution: 'B est un vrai commentaire car il explique la portée historique de l’article par rapport à l’Ancien Régime.' },
      { id: 'ex2', title: 'Exercice 2 : Présenter un extrait', statement: 'Donner les 5 éléments à préciser dans l’introduction d’un commentaire.', solution: 'Nature du document, auteur, date, contexte historique et idée générale.' },
      { id: 'ex3', title: 'Exercice 3 : Esprit critique', statement: 'Pourquoi un discours officiel d’un roi ou d’un gouverneur doit-il être lu avec recul ?', solution: 'Parce qu’il défend la vision et les intérêts du pouvoir en place et peut passer sous silence les difficultés ou oppositions.' }
    ],
    memo: ['Présentation (Nature, Auteur, Date, Contexte, Thème) → Explication thématique (courtes citations + cours, jamais de paraphrase) → Conclusion critique.'],
    lexicon: [{ term: 'Paraphrase', def: 'Défaut consistant à répéter le contenu d’un texte avec d’autres mots au lieu de l’expliquer.' }]
  })
];
