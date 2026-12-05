function buildSvt4Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '4eme', subjectId: 'svt', series: 'Tronc commun',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/svt', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_4EME_SVT_PART1 = [
  buildSvt4Lesson({
    id: '4eme-svt-01-ressources-naturelles',
    part: 'Partie 1 : Thème I — Environnement',
    chapter: 'Chapitre 1 : Ressources naturelles',
    title: 'Les ressources naturelles et leur gestion durable',
    description: 'Ressources renouvelables (eau, forêts, sols, soleil, vent) et non renouvelables (pétrole, phosphates, or), surexploitation et gestion durable au Sénégal.',
    duration: '4 h',
    tags: ['Ressources naturelles', 'Renouvelables', 'Gestion durable'],
    objectives: ['Classer les ressources en renouvelables et non renouvelables.', 'Expliquer les risques de surexploitation et les principes de la gestion durable.'],
    prerequisites: ['Notion de roches sédimentaires et de sols (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Ressources renouvelables et non renouvelables', paragraphs: ['Une ressource naturelle est un bien fourni par la nature utile à l’être humain. Elle est renouvelable si elle se reconstitue rapidement (soleil, vent, eau, forêts si bien gérées), et non renouvelable si ses stocks s’épuisent (pétrole, gaz, phosphates, or, charbon).'] },
      { id: 'sec-2', title: '2. Menaces liées à la surexploitation', paragraphs: ['Une ressource renouvelable comme le poisson ou la forêt peut disparaître si on la prélève plus vite qu’elle ne se régénère (surpêche, déboisement, gaspillage de l’eau).'] },
      { id: 'sec-3', title: '3. Vers une gestion durable', paragraphs: ['Gérer durablement consiste à répondre aux besoins actuels sans compromettre ceux des générations futures : économie d’eau, reboisement, énergies solaire et éolienne, recyclage et repos biologique en mer.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Laquelle de ces ressources est non renouvelable à l’échelle humaine ?', options: ['L’énergie solaire', 'Les phosphates de Taïba', 'Le vent', 'La forêt gérée'], correctIndex: 1, explanation: 'Les phosphates se forment en millions d’années : leur stock est limité.' },
      { id: 'q2', question: 'Une ressource renouvelable peut-elle s’épuiser ?', options: ['Non, jamais', 'Oui, si on la surexploite plus vite qu’elle ne se renouvelle', 'Seulement en hiver', 'Uniquement le soleil'], correctIndex: 1, explanation: 'La surpêche ou la coupe excessive peuvent épuiser poissons et forêts.' },
      { id: 'q3', question: 'Que signifie le développement durable ?', options: ['Tout consommer tout de suite', 'Satisfaire nos besoins présents tout en préservant les ressources pour l’avenir', 'Interdire toute activité', 'Utiliser uniquement du pétrole'], correctIndex: 1, explanation: 'Le développement durable concilie économie, social et environnement.' },
      { id: 'q4', question: 'Quel geste favorise la gestion durable de l’eau ?', options: ['Laisser couler le robinet', 'Réparer les fuites et irriguer au goutte-à-goutte', 'Polluer les puits', 'Jeter les huiles dans les rivières'], correctIndex: 1, explanation: 'Le goutte-à-goutte économise jusqu’à 50 % d’eau agricole.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Classer', statement: 'Classer : gaz naturel, vent, or, eau de pluie, bois.', solution: 'Non renouvelables : gaz naturel, or. Renouvelables : vent, eau de pluie, bois (si reboisé).' },
      { id: 'ex2', title: 'Exercice 2 : Surexploitation', statement: 'Expliquer pourquoi le thiof devient plus rare sur nos côtes.', solution: 'À cause de la surpêche et de la capture de poissons trop jeunes avant leur reproduction.' },
      { id: 'ex3', title: 'Exercice 3 : Solutions', statement: 'Citer 2 énergies renouvelables exploitées au Sénégal.', solution: 'L’énergie solaire (centrales photovoltaïques) et l’énergie éolienne (Taïba Ndiaye).' }
    ],
    memo: ['Renouvelables (soleil, vent, eau, biomasse) ≠ Non renouvelables (minerais, pétrole, gaz).', 'Gestion durable = prélever sans épuiser.'],
    lexicon: [{ term: 'Gestion durable', def: 'Exploitation raisonnée d’une ressource permettant son renouvellement pour les générations futures.' }]
  }),
  buildSvt4Lesson({
    id: '4eme-svt-02-digestion-absorption',
    part: 'Partie 2 : Thème II — Fonctions de nutrition',
    chapter: 'Chapitre 2 : Digestion et absorption',
    title: 'Digestion et absorption intestinale chez l’espèce humaine',
    description: 'Anatomie de l’appareil digestif, actions mécaniques et chimiques (enzymes : amylase, pepsine, sucs), transformation des aliments en nutriments et absorption par les villosités intestinales.',
    duration: '10 h',
    tags: ['Digestion', 'Enzymes', 'Nutriments', 'Villosités intestinales'],
    objectives: [
      'Annoter le trajet des aliments dans le tube digestif et citer les glandes digestives.',
      'Expliquer l’action mécanique (mastication, brassage) et chimique (enzymes) de la digestion.',
      'Décrire l’absorption des nutriments dans le sang au niveau des villosités de l’intestin grêle.'
    ],
    prerequisites: ['Connaître les constituants des aliments : protides, glucides, lipides (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Appareil digestif : tube et glandes', paragraphs: ['Les aliments que nous consommons (pain, riz, poisson, mangue) doivent être transformés pour nourrir nos cellules. Le tube digestif comprend : bouche → pharynx → œsophage → estomac → intestin grêle → gros intestin → anus.', 'Tout le long de ce trajet, les glandes digestives (salivaires, gastriques, foie, pancréas, intestinales) sécrètent des sucs contenant des enzymes actives à la température du corps (37 °C).'] },
      { id: 'sec-2', title: '2. Transformations mécaniques et chimiques', paragraphs: ['La digestion associe des actions mécaniques (mastication par les dents, brassage par l’estomac) et des actions chimiques réalisées par les enzymes qui découpent les grosses molécules insolubles en petits nutriments solubles.'], table: { headers: ['Gros aliment', 'Enzyme / Suc', 'Nutriment final (soluble)'], rows: [['Amidon (glucide complexe)', 'Amylase (salive, pancréas)', 'Glucose (sucre simple)'], ['Protides (protéines)', 'Pepsine (estomac), trypsine', 'Acides aminés'], ['Lipides (graisses)', 'Lipase (+ bile du foie qui émulsionne)', 'Acides gras + glycérol']] } },
      { id: 'sec-3', title: '3. L’absorption intestinale', paragraphs: ['Eau, sels minéraux, vitamines et nutriments traversent la paroi très mince et richement vascularisée de l’intestin grêle, pliée en millions de villosités offrant une immense surface d’échange, pour passer dans le sang et la lymphe.'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Les aliments ne passent jamais directement de l’estomac dans le sang : l’absorption des nutriments a lieu dans l’intestin grêle grâce aux villosités.\n2) La bile produite par le foie facilite la digestion des graisses mais ne contient aucune enzyme.' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel est le produit final de la digestion des protides ?', options: ['Le glucose', 'Les acides aminés', 'Les acides gras', 'L’amidon'], correctIndex: 1, explanation: 'Les protéines sont découpées en acides aminés.' },
      { id: 'q2', question: 'Où se produit principalement l’absorption des nutriments vers le sang ?', options: ['Dans l’estomac', 'Dans l’intestin grêle (villosités)', 'Dans l’œsophage', 'Dans la bouche'], correctIndex: 1, explanation: 'Les villosités de l’intestin grêle assurent l’absorption.' },
      { id: 'q3', question: 'Quel suc digestif contient l’amylase qui commence la digestion de l’amidon dans la bouche ?', options: ['La bile', 'La salive', 'Le suc gastrique', 'Le sang'], correctIndex: 1, explanation: 'L’amylase salivaire découpe l’amidon dès la mastication.' },
      { id: 'q4', question: 'Pourquoi les villosités intestinales facilitent-elles l’absorption ?', options: ['Elles augmentent énormément la surface d’échange et ont une paroi très fine', 'Elles bloquent le sang', 'Elles produisent de la salive', 'Elles stockent les déchets'], correctIndex: 0, explanation: 'Grande surface + paroi fine + nombreux capillaires sanguins.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Expérience sur l’amidon', statement: 'On mélange de l’empois d’amidon avec de la salive à 37 °C pendant 15 min. L’eau iodée reste jaune et la liqueur de Fehling donne un précipité rouge brique à chaud. Interpréter.', solution: 'L’amidon a disparu (test à l’eau iodée négatif) et a été transformé en sucre réducteur (maltose/glucose, test de Fehling positif) par l’amylase salivaire.' },
      { id: 'ex2', title: 'Exercice 2 : Rôle du foie', statement: 'La bile produite par le foie contient-elle des enzymes ? Quel est son rôle ?', solution: 'Non, elle ne contient pas d’enzymes, mais elle émulsionne les graisses en fines gouttelettes pour aider l’action des lipases.' },
      { id: 'ex3', title: 'Exercice 3 : Trajet', statement: 'Citer dans l’ordre les organes traversés par une bouchée de pain.', solution: 'Bouche → pharynx/œsophage → estomac → intestin grêle → gros intestin → anus.' }
    ],
    memo: ['Digestion = mécanique + chimique (enzymes à 37 °C).', 'Amidon → glucose ; Protides → acides aminés ; Lipides → acides gras + glycérol.', 'Absorption = passage des nutriments dans le sang via les villosités de l’intestin grêle.'],
    lexicon: [{ term: 'Enzyme', def: 'Protéine produite par les sucs digestifs qui accélère la transformation des aliments en nutriments.' }]
  }),
  buildSvt4Lesson({
    id: '4eme-svt-03-sang-composition-maladies',
    part: 'Partie 2 : Thème II — Fonctions de nutrition',
    chapter: 'Chapitre 3 : Le sang',
    title: 'Le sang : composition et maladies',
    description: 'Constituants du sang (plasma, globules rouges/hématies, globules blancs/leucocytes, plaquettes), rôles de chacun et maladies du sang (anémie, drépanocytose, leucémie, hémophilie).',
    duration: '4 h',
    tags: ['Sang', 'Globules rouges', 'Drépanocytose', 'Anémie'],
    objectives: ['Identifier les constituants du sang sur un frottis ou après sédimentation.', 'Relier chaque élément du sang à son rôle précis.', 'Connaître les principales maladies du sang dont la drépanocytose.'],
    prerequisites: ['Notion de cellule (6ème) et d’échanges gazeux (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Composition du sang', table: { headers: ['Constituant', 'Aspect / Particularité', 'Rôle principal'], rows: [['Plasma (55 %)', 'Liquide jaune clair (90 % eau)', 'Transporte nutriments, déchets, hormones'], ['Globules rouges (hématies)', 'Disques biconcaves sans noyau, riches en hémoglobine', 'Transportent O₂ (et un peu de CO₂)'], ['Globules blancs (leucocytes)', 'Cellules avec noyau', 'Défendent l’organisme contre les microbes'], ['Plaquettes sanguines', 'Fragments cellulaires', 'Assurent la coagulation du sang (arrêt des saignements)']] } },
      { id: 'sec-2', title: '2. Maladies du sang', paragraphs: ['Anémie : manque d’hémoglobine ou de globules rouges (souvent par manque de fer) entraînant fatigue et pâleur. Drépanocytose : maladie génétique fréquente en Afrique où les globules rouges prennent une forme de faucille et bouchent les petits vaisseaux (crises douloureuses).', 'Hémophilie : défaut de coagulation ; Leucémie : prolifération anormale de globules blancs.'] },
      { id: 'sec-3', title: '3. Dépistage et don du sang', paragraphs: ['L’électrophorèse de l’hémoglobine permet de dépister la drépanocytose avant le mariage ou la naissance. Le don de sang volontaire sauve des vies chaque jour dans les hôpitaux.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel constituant du sang transporte le dioxygène grâce à l’hémoglobine ?', options: ['Les globules blancs', 'Les globules rouges (hématies)', 'Les plaquettes', 'Le plasma seul'], correctIndex: 1, explanation: 'L’hémoglobine des hématies fixe le dioxygène.' },
      { id: 'q2', question: 'Quel est le rôle des plaquettes sanguines ?', options: ['Transporter le glucose', 'Assurer la coagulation lors d’une blessure', 'Détruire les virus', 'Produire l’urine'], correctIndex: 1, explanation: 'Les plaquettes forment le clou plaquettaire et déclenchent la coagulation.' },
      { id: 'q3', question: 'Quelle maladie héréditaire déforme les globules rouges en faucille ?', options: ['L’hémophilie', 'La drépanocytose', 'Le diabète', 'La tuberculose'], correctIndex: 1, explanation: 'La drépanocytose modifie l’hémoglobine et donne aux hématies une forme de faucille.' },
      { id: 'q4', question: 'Quel élément du sang possède un noyau et assure la défense immunitaire ?', options: ['Le globule blanc (leucocyte)', 'Le globule rouge', 'La plaquette', 'L’eau'], correctIndex: 0, explanation: 'Les leucocytes ont un noyau et combattent les infections.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Frottis sanguin', statement: 'Sur un frottis au microscope, on voit beaucoup de cellules roses sans noyau et quelques cellules violettes à gros noyau. Les nommer.', solution: 'Cellules roses sans noyau : globules rouges (hématies). Cellules à gros noyau : globules blancs (leucocytes).' },
      { id: 'ex2', title: 'Exercice 2 : Prévenir l’anémie', statement: 'Quels aliments conseiller à une personne souffrant d’anémie par manque de fer ?', solution: 'Viande rouge, foie, poisson, haricots niébé, épinards et lentilles.' },
      { id: 'ex3', title: 'Exercice 3 : Drépanocytose', statement: 'Pourquoi conseille-t-on aux personnes drépanocytaires de bien s’hydrater et d’éviter le froid intense ?', solution: 'La déshydratation et le froid favorisent la déformation en faucille des hématies et les crises douloureuses.' }
    ],
    memo: ['Plasma (transport) ; Hématies (O₂) ; Leucocytes (défense) ; Plaquettes (coagulation).', 'Maladies : anémie, drépanocytose, hémophilie, leucémie.'],
    lexicon: [{ term: 'Hémoglobine', def: 'Protéine riche en fer contenue dans les globules rouges qui donne sa couleur rouge au sang et fixe l’O₂.' }]
  }),
  buildSvt4Lesson({
    id: '4eme-svt-04-circulation-sang',
    part: 'Partie 2 : Thème II — Fonctions de nutrition',
    chapter: 'Chapitre 4 : La circulation sanguine',
    title: 'La circulation et le rôle du sang',
    description: 'Anatomie du cœur (oreillettes, ventricules, valvules), vaisseaux sanguins (artères, veines, capillaires), double circulation (pulmonaire et générale) et cycle cardiaque.',
    duration: '4 h',
    tags: ['Cœur', 'Artères', 'Veines', 'Double circulation'],
    objectives: ['Décrire l’organisation du cœur et distinguer artères, veines et capillaires.', 'Tracer le trajet du sang dans la petite et la grande circulation.', 'Expliquer le rôle du cœur comme pompe (systole / diastole).'],
    prerequisites: ['Connaître la composition du sang et la respiration pulmonaire.'],
    diagram: 'bloodCirculation',
    sections: [
      { id: 'sec-1', title: '1. Le cœur et les vaisseaux sanguins', paragraphs: ['Le cœur est un muscle creux (myocarde) divisé en deux moitiés (droite : sang pauvre en O₂ ; gauche : sang riche en O₂) qui ne communiquent pas. Chaque côté a une oreillette en haut et un ventricule en bas, séparés par des valvules qui imposent un sens unique au sang.', 'Les artères partent du cœur (paroi épaisse et élastique) ; les veines ramènent le sang au cœur ; les capillaires microscopiques irriguent les organes.'] },
      { id: 'sec-2', title: '2. La double circulation', paragraphs: ['Petite circulation (pulmonaire) : Ventricule droit → artère pulmonaire → poumons (le sang rejette le CO₂ et se charge en O₂) → veines pulmonaires → oreillette gauche.', 'Grande circulation (générale) : Ventricule gauche → artère aorte → tous les organes (distribue O₂ et nutriments) → veines caves → oreillette droite.'] },
      { id: 'sec-3', title: '3. La révolution cardiaque', paragraphs: ['Un battement comprend la contraction des oreillettes, la contraction des ventricules (systole ventriculaire propulsant le sang dans les artères) et le repos général (diastole).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel type de vaisseau sanguin conduit toujours le sang du cœur vers les organes ?', options: ['Une veine', 'Une artère', 'Un capillaire lymphatique', 'Un nerf'], correctIndex: 1, explanation: 'Par définition, une artère part du cœur (ex. : aorte, artère pulmonaire).' },
      { id: 'q2', question: 'À quoi servent les valvules à l’intérieur du cœur ?', options: ['À produire les globules rouges', 'À empêcher le sang de refluer en arrière', 'À digérer les lipides', 'À filtrer l’air'], correctIndex: 1, explanation: 'Les valvules fonctionnent comme des clapets à sens unique.' },
      { id: 'q3', question: 'Quel côté du cœur contient du sang riche en dioxygène (O₂) ?', options: ['Le côté droit', 'Le côté gauche', 'Les deux côtés mélangés', 'Aucun'], correctIndex: 1, explanation: 'Le cœur gauche reçoit le sang oxygéné venant des poumons et l’envoie dans l’aorte.' },
      { id: 'q4', question: 'Comment appelle-t-on la phase de contraction du muscle cardiaque ?', options: ['La diastole', 'La systole', 'La ventilation', 'L’absorption'], correctIndex: 1, explanation: 'Systole = contraction ; diastole = relâchement.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Trajet pulmonaire', statement: 'Remettre dans l’ordre : poumons, ventricule droit, oreillette gauche, artère pulmonaire, veines pulmonaires.', solution: 'Ventricule droit → artère pulmonaire → poumons → veines pulmonaires → oreillette gauche.' },
      { id: 'ex2', title: 'Exercice 2 : Artère vs Veine', statement: 'Pourquoi la paroi des artères est-elle plus épaisse et plus élastique que celle des veines ?', solution: 'Parce qu’elles supportent la forte pression du sang propulsé directement par le cœur.' },
      { id: 'ex3', title: 'Exercice 3 : Rôle des capillaires', statement: 'Que se passe-t-il au niveau des capillaires d’un muscle qui travaille ?', solution: 'Le sang cède du dioxygène et du glucose au muscle et récupère le dioxyde de carbone et les déchets.' }
    ],
    memo: ['Artères : partent du cœur ; Veines : reviennent au cœur ; Capillaires : échanges.', 'Cœur droit (pauvre en O₂) → poumons ; Cœur gauche (riche en O₂) → organes.'],
    lexicon: [{ term: 'Systole', def: 'Phase de contraction du cœur qui chasse le sang vers les artères.' }]
  }),
  buildSvt4Lesson({
    id: '4eme-svt-05-pression-arterielle',
    part: 'Partie 2 : Thème II — Fonctions de nutrition',
    chapter: 'Chapitre 5 : Pression artérielle',
    title: 'La pression artérielle et les maladies cardiovasculaires',
    description: 'Définition et mesure de la tension artérielle (tensiomètre, valeurs systolique/diastolique), hypertension, artériosclérose, infarctus, AVC et hygiène de vie préventive.',
    duration: '4 h',
    tags: ['Pression artérielle', 'Hypertension', 'Cardiovasculaire', 'Prévention'],
    objectives: ['Définir la pression artérielle et lire une valeur au tensiomètre (ex. : 12/8).', 'Identifier les facteurs de risque des maladies cardiovasculaires (sel, tabac, sédentarité, stress).', 'Adopter des règles d’hygiène cardiovasculaire.'],
    prerequisites: ['Connaître le rôle du cœur et des artères.'],
    sections: [
      { id: 'sec-1', title: '1. Qu’est-ce que la pression artérielle ?', paragraphs: ['La pression (ou tension) artérielle est la force exercée par le sang sur la paroi des artères. Elle se mesure au bras avec un tensiomètre et s’exprime par deux nombres (ex. : 120/80 mmHg ou « 12/8 ») : la pression maximale lors de la systole et la minimale lors de la diastole.'] },
      { id: 'sec-2', title: '2. Hypertension et maladies cardiovasculaires', paragraphs: ['Lorsque la tension reste durablement trop élevée (≥ 14/9 au repos), on parle d’hypertension artérielle (HTA). L’excès de graisses peut aussi boucher les artères (athérosclérose), provoquant un infarctus du myocarde (cœur) ou un AVC (cerveau).'] },
      { id: 'sec-3', title: '3. Prévention : protéger son cœur et ses vaisseaux', paragraphs: ['Limiter le sel et les graisses saturées, pratiquer une activité physique régulière (marche, sport), ne pas fumer, éviter l’alcool et surveiller sa tension régulièrement.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Avec quel appareil mesure-t-on la tension artérielle ?', options: ['Un thermomètre', 'Un tensiomètre', 'Une balance', 'Un spiromètre'], correctIndex: 1, explanation: 'Le tensiomètre mesure les pressions systolique et diastolique.' },
      { id: 'q2', question: 'À partir de quelle valeur au repos parle-t-on généralement d’hypertension artérielle ?', options: ['10/6', '12/8', '14/9 ou plus', '8/5'], correctIndex: 2, explanation: 'Une tension ≥ 140/90 mmHg (14/9) répétée au repos signe l’hypertension.' },
      { id: 'q3', question: 'Quel facteur alimentaire aggrave directement l’hypertension artérielle ?', options: ['L’excès de sel (et de bouillons trop salés)', 'L’eau pure', 'Les légumes verts', 'Les fruits frais'], correctIndex: 0, explanation: 'L’excès de sodium augmente la pression dans les artères.' },
      { id: 'q4', question: 'Qu’est-ce qu’un infarctus du myocarde ?', options: ['L’obstruction d’une artère qui nourrit le muscle cardiaque', 'Une carie dentaire', 'Une fracture osseuse', 'Un rhume'], correctIndex: 0, explanation: 'Une artère coronaire bouchée prive une partie du cœur d’oxygène.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Lire une tension', statement: 'Le médecin mesure « 12/7 » chez un jeune sportif et « 16/10 » au repos chez un patient. Interpréter.', solution: '12/7 est une tension normale ; 16/10 indique une hypertension artérielle nécessitant un suivi médical.' },
      { id: 'ex2', title: 'Exercice 2 : Facteurs de risque', statement: 'Citer 3 facteurs de risque des maladies cardiovasculaires.', solution: 'Tabagisme, alimentation trop salée/grasse, sédentarité (manque de sport), obésité, stress chronique.' },
      { id: 'ex3', title: 'Exercice 3 : Conseil pratique', statement: 'Quel conseil simple donner pour la cuisine familiale afin de prévenir l’hypertension ?', solution: 'Réduire la quantité de sel et de cubes d’assaisonnement très salés, et privilégier les épices naturelles et légumes.' }
    ],
    memo: ['Tension normale ≈ 12/8 ; HTA si ≥ 14/9 au repos.', 'Prévention : moins de sel/graisses, sport régulier, zéro tabac.'],
    lexicon: [{ term: 'Athérosclérose', def: 'Dépôt de plaques graisseuses sur la paroi interne des artères réduisant le passage du sang.' }]
  }),
  buildSvt4Lesson({
    id: '4eme-svt-06-puberte-organes-genitaux',
    part: 'Partie 3 : Thème III — Reproduction chez l’espèce humaine',
    chapter: 'Chapitre 6 : Puberté et appareil reproducteur',
    title: 'La puberté et le rôle des organes génitaux',
    description: 'Transformations physiques et physiologiques à la puberté (caractères sexuels secondaires, premières règles, premières éjaculations), anatomie et rôle des appareils génitaux.',
    duration: '4 h',
    tags: ['Puberté', 'Organes génitaux', 'Cycle menstruel', 'Gamètes'],
    objectives: ['Décrire les manifestations de la puberté chez le garçon et chez la fille.', 'Identifier les organes reproducteurs et le rôle des gonades (testicules → spermatozoïdes ; ovaires → ovules).', 'Comprendre le fonctionnement cyclique de la femme (règles, ovulation vers le 14e jour).'],
    prerequisites: ['Notion de reproduction sexuée (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. La puberté : devenir apte à se reproduire', paragraphs: ['Entre 10 et 16 ans environ, sous l’action d’hormones, le corps change (caractères sexuels secondaires : poussée de croissance, pilosité, mue de la voix chez le garçon, développement des seins et élargissement du bassin chez la fille) et les organes génitaux deviennent fonctionnels.'] },
      { id: 'sec-2', title: '2. Appareils reproducteurs et gamètes', table: { headers: ['Sexe', 'Gonade (organe clé)', 'Cellule reproductrice et rythme'], rows: [['Masculin', 'Testicules', 'Spermatozoïdes (produits en continu dès la puberté)'], ['Féminin', 'Ovaires', 'Ovules (1 ovule libéré environ tous les 28 jours : ovulation)']] } },
      { id: 'sec-3', title: '3. Le cycle féminin et les règles', paragraphs: ['Chez la femme, un cycle dure en moyenne 28 jours. Le 1er jour des règles (menstrues) marque le début du cycle. L’ovulation a lieu vers le 14e jour. S’il n’y a pas de fécondation, la muqueuse de l’utérus (endomètre) est éliminée : ce sont les règles suivantes.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel organe produit les spermatozoïdes chez l’homme ?', options: ['La prostate', 'Les testicules', 'Les ovaires', 'La vessie'], correctIndex: 1, explanation: 'Les testicules produisent les spermatozoïdes et l’hormone testostérone.' },
      { id: 'q2', question: 'Dans un cycle régulier de 28 jours, vers quel jour se produit l’ovulation ?', options: ['Le 1er jour', 'Le 14e jour', 'Le 28e jour', 'Le 5e jour'], correctIndex: 1, explanation: 'L’ovulation survient environ 14 jours avant la fin du cycle (J14 sur 28).' },
      { id: 'q3', question: 'À quoi sont dues les règles (menstruations) ?', options: ['À une blessure', 'À l’élimination de la muqueuse utérine lorsqu’il n’y a pas eu fécondation', 'À la digestion', 'À l’ovulation elle-même'], correctIndex: 1, explanation: 'En l’absence d’embryon, la couche superficielle de la muqueuse utérine se détache.' },
      { id: 'q4', question: 'Qu’indique l’apparition des règles ou des premières éjaculations à l’adolescence ?', options: ['Le fonctionnement des organes reproducteurs (puberté)', 'Une maladie grave', 'La vieillesse', 'La fin de la croissance'], correctIndex: 0, explanation: 'Elles marquent l’entrée dans la capacité biologique à procréer.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Comparer mâle et femelle', statement: 'Comparer la production de spermatozoïdes et celle d’ovules en rythme.', solution: 'Les testicules produisent des millions de spermatozoïdes en continu ; les ovaires libèrent généralement un seul ovule par cycle d’environ 28 jours.' },
      { id: 'ex2', title: 'Exercice 2 : Calcul d’ovulation', statement: 'Si les règles d’une femme commencent le 3 mai (cycle régulier de 28 jours), vers quelle date aura lieu son ovulation ?', solution: '3 + 13 = 16 mai (14e jour du cycle).' },
      { id: 'ex3', title: 'Exercice 3 : Hygiène', statement: 'Pourquoi l’hygiène corporelle quotidienne est-elle particulièrement importante à la puberté ?', solution: 'L’activité des glandes sudoripares et sébacées augmente, et une bonne hygiène intime prévient les infections.' }
    ],
    memo: ['Puberté = caractères sexuels secondaires + gamètes fonctionnels.', 'Testicules → spermatozoïdes ; Ovaires → ovules (ovulation ≈ J14 sur cycle de 28 j).'],
    lexicon: [{ term: 'Ovulation', def: 'Libération d’un ovule mûr par un ovaire vers la trompe de Fallope.' }]
  }),
  buildSvt4Lesson({
    id: '4eme-svt-07-fecondation-accouchement',
    part: 'Partie 3 : Thème III — Reproduction chez l’espèce humaine',
    chapter: 'Chapitre 7 : De la fécondation à l’accouchement',
    title: 'De la fécondation à l’accouchement',
    description: 'Fécondation dans les trompes, nidation dans l’utérus, grossesse (rôle du placenta et du cordon ombilical), hygiène de la femme enceinte et étapes de l’accouchement.',
    duration: '6 h',
    tags: ['Fécondation', 'Grossesse', 'Placenta', 'Accouchement'],
    objectives: ['Localiser la fécondation (trompe) et la nidation (utérus).', 'Expliquer le rôle vital du placenta et du cordon ombilical entre la mère et le fœtus.', 'Décrire les trois étapes de l’accouchement et l’importance du suivi prénatal.'],
    prerequisites: ['Rôle des spermatozoïdes, de l’ovule et de l’utérus.'],
    sections: [
      { id: 'sec-1', title: '1. Fécondation et nidation', paragraphs: ['Lors d’un rapport sexuel en période féconde, un spermatozoïde féconde l’ovule dans le tiers supérieur de la trompe de Fallope, formant une cellule-œuf. Celle-ci se divise en embryon tout en migrant vers l’utérus où elle s’implante dans la muqueuse au bout d’environ 7 jours : c’est la nidation (début de la grossesse).'] },
      { id: 'sec-2', title: '2. Vie du fœtus et rôle du placenta', paragraphs: ['Durant 9 mois, le fœtus baigne dans le liquide amniotique (protection contre les chocs). Il est relié par le cordon ombilical au placenta, surface d’échange où le sang maternel apporte dioxygène et nutriments et reprend CO₂ et déchets (sans mélange direct des deux sangs !).', 'Attention : tabac, alcool, drogues et certains médicaments traversent le placenta et nuisent au bébé.'] },
      { id: 'sec-3', title: '3. L’accouchement et l’allaitement', paragraphs: ['L’accouchement comporte : 1) le travail (contractions et dilatation du col) ; 2) l’expulsion du bébé ; 3) la délivrance (expulsion du placenta). Le lait maternel est l’aliment idéal du nouveau-né.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Où se produit la fécondation chez l’espèce humaine ?', options: ['Dans l’estomac', 'Dans une trompe de Fallope', 'Dans le vagin', 'Dans les reins'], correctIndex: 1, explanation: 'La rencontre des gamètes a lieu dans la trompe.' },
      { id: 'q2', question: 'Quel organe assure les échanges nutritifs et gazeux entre la mère et le fœtus ?', options: ['Le foie', 'Le placenta', 'La rate', 'L’appendice'], correctIndex: 1, explanation: 'Le placenta relie l’organisme maternel au fœtus via le cordon ombilical.' },
      { id: 'q3', question: 'Comment s’appelle l’implantation de l’embryon dans la paroi de l’utérus ?', options: ['L’ovulation', 'La nidation', 'La délivrance', 'La menstruation'], correctIndex: 1, explanation: 'La nidation fixe l’embryon dans la muqueuse utérine.' },
      { id: 'q4', question: 'Quelle est la dernière étape de l’accouchement ?', options: ['La dilatation', 'La délivrance (expulsion du placenta)', 'La nidation', 'L’ovulation'], correctIndex: 1, explanation: 'La délivrance suit la naissance de l’enfant.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Ordre chronologique', statement: 'Ordonner : nidation, fécondation, délivrance, expulsion du bébé, cellule-œuf.', solution: 'Fécondation → cellule-œuf → nidation → expulsion du bébé → délivrance.' },
      { id: 'ex2', title: 'Exercice 2 : Précautions pendant la grossesse', statement: 'Pourquoi une femme enceinte doit-elle absolument éviter le tabac, l’alcool et l’automédication ?', solution: 'Parce que ces substances toxiques traversent le placenta et peuvent provoquer des malformations ou un retard de croissance chez le fœtus.' },
      { id: 'ex3', title: 'Exercice 3 : Liquide amniotique', statement: 'Quel est le rôle du liquide amniotique ?', solution: 'Protéger le fœtus contre les chocs, les variations de température et lui permettre de bouger.' }
    ],
    memo: ['Fécondation (trompe) → nidation (utérus) → grossesse (9 mois).', 'Placenta = échanges O₂/nutriments ↔ CO₂/déchets (sans mélange des sangs).', 'Accouchement : dilatation → expulsion → délivrance.'],
    lexicon: [{ term: 'Placenta', def: 'Organe temporaire assurant les échanges entre la mère et le fœtus pendant la grossesse.' }]
  })
];
