function buildSvt4Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '4eme', subjectId: 'svt', series: 'Tronc commun',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/svt', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_4EME_SVT_PART2 = [
  buildSvt4Lesson({
    id: '4eme-svt-08-contraception',
    part: 'Partie 3 : Thème III — Reproduction chez l’espèce humaine',
    chapter: 'Chapitre 8 : Maîtrise de la fécondité',
    title: 'Comment éviter une grossesse ?',
    description: 'Grossesses précoces et rapprochées, méthodes contraceptives mécaniques (préservatif), chimiques/hormonales (pilule, implant) et naturelles (abstinence périodique), et double protection contre les IST.',
    duration: '2 h',
    tags: ['Contraception', 'Préservatif', 'IST', 'Santé reproductive'],
    objectives: ['Expliquer les risques des grossesses précoces chez les adolescentes.', 'Classer les méthodes contraceptives selon leur mode d’action (empêcher la rencontre des gamètes, l’ovulation ou la nidation).', 'Souligner le double rôle du préservatif (contraception + protection contre les IST/VIH).'],
    prerequisites: ['Fécondation et cycle menstruel.'],
    sections: [
      { id: 'sec-1', title: '1. Pourquoi espacer ou éviter une grossesse précoce ?', paragraphs: ['Chez une adolescente dont la croissance n’est pas encore achevée, une grossesse précoce expose à des risques graves de santé (anémie, hypertension, accouchement difficile) et entraîne souvent l’abandon scolaire. L’espacement des naissances protège durablement la santé de la mère et celle de l’enfant.'] },
      { id: 'sec-2', title: '2. Les principales méthodes contraceptives', paragraphs: ['On distingue les méthodes naturelles (fondées sur l’observation du cycle et le dialogue) et les méthodes modernes (barrières mécaniques, contraceptifs hormonaux ou dispositif intra-utérin) adaptées avec un professionnel de santé.'], table: { headers: ['Méthode', 'Mode d’action', 'Remarque'], rows: [['Préservatif (masculin / féminin)', 'Barrière mécanique : empêche la rencontre spermatozoïdes-ovule', 'Seule méthode protégeant aussi contre les IST et le VIH'], ['Pilule / Implant / Injectable', 'Hormones : bloquent l’ovulation et épaississent la glaire', 'Efficacité élevée sur avis médical (ne protège pas des IST)'], ['Stérilet (DIU)', 'Empêche la nidation et gêne les spermatozoïdes', 'Dispositif médical durable'], ['Abstinence / Méthodes naturelles', 'Éviter les rapports en période féconde', 'Moins fiable si le cycle est irrégulier']] } },
      { id: 'sec-3', title: '3. Prévention responsable et erreurs à éviter', paragraphs: ['L’abstinence avant la maturité ou l’utilisation systématique du préservatif et d’une contraception médicalement conseillée permettent de faire des choix éclairés et responsables pour son avenir.'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'La pilule et l’implant empêchent une grossesse mais NE PROTÈGENT PAS contre les IST et le VIH : seul le préservatif offre cette double protection.' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle méthode protège à la fois contre une grossesse non désirée et contre les IST / VIH ?', options: ['La pilule', 'Le préservatif', 'Le stérilet', 'Le calendrier'], correctIndex: 1, explanation: 'Le préservatif est la seule méthode offrant cette double protection.' },
      { id: 'q2', question: 'Comment agit principalement la pilule contraceptive ?', options: ['En bloquant l’ovulation par des hormones', 'En détruisant le placenta', 'En empêchant la respiration', 'En protégeant du paludisme'], correctIndex: 0, explanation: 'Les hormones de la pilule mettent les ovaires au repos (pas d’ovulation).' },
      { id: 'q3', question: 'Pourquoi les méthodes naturelles basées sur le calendrier sont-elles moins fiables chez l’adolescente ?', options: ['Parce que le cycle est souvent irrégulier', 'Parce qu’elles coûtent cher', 'Parce qu’elles sont chirurgicales', 'Parce qu’elles protègent des IST'], correctIndex: 0, explanation: 'Un cycle irrégulier rend la date d’ovulation imprévisible.' },
      { id: 'q4', question: 'Quelle est une conséquence fréquente des grossesses précoces ?', options: ['L’abandon scolaire et des risques médicaux accrus', 'Une meilleure réussite scolaire', 'L’immunité contre le VIH', 'Aucune conséquence'], correctIndex: 0, explanation: 'Les grossesses précoces fragilisent la santé et la scolarité.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Classer les contraceptifs', statement: 'Classer en « barrière mécanique » ou « hormonal » : pilule, préservatif, implant.', solution: 'Barrière mécanique : préservatif. Hormonal : pilule, implant.' },
      { id: 'ex2', title: 'Exercice 2 : Double protection', statement: 'Pourquoi la pilule seule ne suffit-elle pas à protéger contre les IST ?', solution: 'Elle empêche l’ovulation mais ne constitue pas une barrière physique contre les virus et bactéries.' },
      { id: 'ex3', title: 'Exercice 3 : Conseil', statement: 'Citer deux risques d’une grossesse très précoce.', solution: 'Complications à l’accouchement (bassin immature) et arrêt des études.' }
    ],
    memo: ['Contraception = empêcher la fécondation ou la nidation.', 'Préservatif = seule méthode protégeant aussi des IST / VIH.'],
    lexicon: [{ term: 'Contraception', def: 'Ensemble des méthodes réversibles utilisées pour éviter une grossesse.' }]
  }),
  buildSvt4Lesson({
    id: '4eme-svt-09-transmission-caracteres',
    part: 'Partie 4 : Thème IV — Génétique',
    chapter: 'Chapitre 9 : Génétique',
    title: 'La transmission des caractères héréditaires',
    description: 'Caractères spécifiques, individuels et héréditaires, localisation de l’information génétique dans le noyau (chromosomes, ADN, gènes) et caryotype humain (46 chromosomes, XX / XY).',
    duration: '6 h',
    tags: ['Génétique', 'Chromosomes', 'ADN', 'Hérédité'],
    objectives: ['Distinguer caractère héréditaire et caractère acquis (non transmissible).', 'Localiser le support de l’information héréditaire dans le noyau cellulaire (chromosomes et ADN).', 'Lire un caryotype humain (23 paires = 46 chromosomes ; XX femme, XY homme).'],
    prerequisites: ['Structure d’une cellule (membrane, cytoplasme, noyau).'],
    sections: [
      { id: 'sec-1', title: '1. Caractères héréditaires et caractères acquis', paragraphs: ['Les caractères héréditaires se transmettent des parents aux enfants (couleur des yeux, groupe sanguin, forme du nez, drépanocytose). Les caractères acquis liés au mode de vie ou à un accident (cicatrice, bronzage, musculature) ne se transmettent pas.'] },
      { id: 'sec-2', title: '2. Le noyau, les chromosomes et l’ADN', paragraphs: ['L’information génétique est portée par les chromosomes situés dans le noyau de chaque cellule. Chaque chromosome est constitué d’ADN, divisé en unités d’information appelées gènes.'] },
      { id: 'sec-3', title: '3. Le caryotype humain : 46 chromosomes', paragraphs: ['Une cellule humaine ordinaire possède 23 paires de chromosomes (soit 46). La 23e paire détermine le sexe : XX chez la femme, XY chez l’homme. Lors de la formation des gamètes, chaque gamète ne reçoit que 23 chromosomes (un de chaque paire) ; à la fécondation, 23 + 23 = 46 !'] }
    ],
    quiz: [
      { id: 'q1', question: 'Où se situe l’information héréditaire dans une cellule ?', options: ['Dans la membrane', 'Dans le noyau (sur les chromosomes)', 'Dans le plasma', 'Dans la paroi'], correctIndex: 1, explanation: 'Les chromosomes porteurs de l’ADN sont dans le noyau.' },
      { id: 'q2', question: 'Combien de chromosomes contient une cellule humaine normale (hors gamètes) ?', options: ['23', '46 (23 paires)', '92', '12'], correctIndex: 1, explanation: 'L’espèce humaine possède 46 chromosomes (23 paires).' },
      { id: 'q3', question: 'Quelle paire de chromosomes sexuels possède un garçon ?', options: ['XX', 'XY', 'YY', 'X0'], correctIndex: 1, explanation: 'XY chez l’homme ; XX chez la femme.' },
      { id: 'q4', question: 'Lequel de ces caractères est acquis et non héréditaire ?', options: ['Le groupe sanguin', 'Une cicatrice au bras', 'La couleur des yeux', 'La forme des cheveux'], correctIndex: 1, explanation: 'Une blessure ou cicatrice ne modifie pas les gènes des gamètes.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Gamètes et fécondation', statement: 'Combien de chromosomes contient un ovule humain ? Un spermatozoïde humain ? Et la cellule-œuf issue de leur union ?', solution: 'Ovule : 23 ; Spermatozoïde : 23 ; Cellule-œuf : 23 + 23 = 46 chromosomes.' },
      { id: 'ex2', title: 'Exercice 2 : Détermination du sexe', statement: 'Quel parent (le père ou la mère) détermine le sexe biologique du futur bébé ? Pourquoi ?', solution: 'Le père : la mère ne donne que des ovules X, tandis que le père produit des spermatozoïdes X (donnant une fille XX) ou Y (donnant un garçon XY).' },
      { id: 'ex3', title: 'Exercice 3 : Trisomie 21', statement: 'Un caryotype humain présente 3 chromosomes sur la paire 21 (47 au total). Comment appelle-t-on cette anomalie ?', solution: 'La trisomie 21.' }
    ],
    memo: ['Noyau → Chromosomes (ADN / gènes).', 'Homme : 46 chromosomes (23 paires), XX (femme) / XY (homme).', 'Gamètes : 23 chromosomes ; Fécondation rétablit 46.'],
    lexicon: [{ term: 'Caryotype', def: 'Photographie ordonnée par paires et par taille des chromosomes d’une cellule.' }]
  }),
  buildSvt4Lesson({
    id: '4eme-svt-10-contamination-microorganismes',
    part: 'Partie 5 : Thème V — Les agressions contre l’Homme',
    chapter: 'Chapitre 10 : Microorganismes et contamination',
    title: 'La contamination par les microorganismes',
    description: 'Diversité des microbes (bactéries, virus, champignons, protozoaires), microbes utiles et pathogènes, voies de contamination, asepsie, antisepsie et antibiotiques.',
    duration: '6 h',
    tags: ['Microorganismes', 'Bactéries', 'Virus', 'Asepsie', 'Antisepsie'],
    objectives: ['Classer les grands groupes de microorganismes et distinguer les utiles des pathogènes.', 'Identifier les barrières naturelles et les voies de contamination (air, eau, plaie, sang, voie sexuelle).', 'Distinguer asepsie, antisepsie et action ciblée des antibiotiques (inefficaces sur les virus).'],
    prerequisites: ['Notion de cellule et d’hygiène.'],
    sections: [
      { id: 'sec-1', title: '1. Un monde invisible : utiles ou pathogènes', paragraphs: ['Les microorganismes (bactéries, virus, champignons microscopiques, protozoaires comme le Plasmodium du paludisme) sont partout. Beaucoup sont utiles (fermentation du lait caillé « sow », levure du pain, bactéries intestinales) ; d’autres sont pathogènes (provoquent des maladies).'] },
      { id: 'sec-2', title: '2. Barrières naturelles et contamination', paragraphs: ['La peau et les muqueuses protègent notre corps. Une contamination est l’entrée de microbes par une plaie, les voies respiratoires, digestives, sanguines ou sexuelles. L’infection est leur multiplication dans l’organisme.'] },
      { id: 'sec-3', title: '3. Prévenir et traiter : asepsie, antisepsie, antibiotiques', paragraphs: ['Asepsie = méthode préventive empêchant tout microbe d’approcher (stérilisation, lavage des mains, gants). Antisepsie = détruire les microbes déjà présents sur une plaie (Bétadine, alcool).', 'Les antibiotiques tuent uniquement les BACTÉRIES : ils sont totalement inefficaces contre les VIRUS (grippe, SIDA, rougeole).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Contre quel type de microbe les antibiotiques sont-ils efficaces ?', options: ['Les virus', 'Les bactéries', 'Tous les parasites', 'Les moustiques'], correctIndex: 1, explanation: 'Les antibiotiques agissent uniquement sur les bactéries, jamais sur les virus.' },
      { id: 'q2', question: 'Désinfecter une plaie au mercurochrome ou à la Bétadine est un geste :', options: ['D’asepsie', 'D’antisepsie', 'De vaccination', 'D’infection'], correctIndex: 1, explanation: 'L’antisepsie détruit les microbes déjà présents sur la peau ou une plaie.' },
      { id: 'q3', question: 'Se laver les mains au savon et stériliser les instruments chirurgicaux relèvent de :', options: ['L’asepsie', 'La contamination', 'L’antibiothérapie', 'La fermentation'], correctIndex: 0, explanation: 'L’asepsie prévient l’arrivée des microbes.' },
      { id: 'q4', question: 'Lequel de ces microbes est utile à l’alimentation ?', options: ['Les ferments lactiques du lait caillé', 'Le bacille du tétanos', 'Le virus du VIH', 'Le Plasmodium'], correctIndex: 0, explanation: 'Les bactéries lactiques transforment le lait en yaourt ou lait caillé.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Asepsie vs Antisepsie', statement: 'Classer : 1) Porter des gants stériles avant une opération ; 2) Nettoyer une égratignure avec un désinfectant ; 3) Utiliser une seringue neuve jetable.', solution: '1) Asepsie ; 2) Antisepsie ; 3) Asepsie.' },
      { id: 'ex2', title: 'Exercice 2 : Bon usage des antibiotiques', statement: 'Pourquoi un médecin refuse-t-il de prescrire des antibiotiques pour une simple grippe virale ?', solution: 'Parce que la grippe est due à un virus et les antibiotiques n’agissent que sur les bactéries ; en prendre inutilement favorise la résistance bactérienne.' },
      { id: 'ex3', title: 'Exercice 3 : Tétanos', statement: 'Comment une plaie souillée par de la terre peut-elle provoquer le tétanos ?', solution: 'La terre contient souvent la bactérie du tétanos qui pénètre par la coupure si la plaie n’est pas vite désinfectée et la personne non vaccinée.' }
    ],
    memo: ['Microbes : bactéries, virus, champignons, protozoaires (utiles ou pathogènes).', 'Asepsie (prévenir) ≠ Antisepsie (détruire sur place).', 'Antibiotiques → bactéries uniquement (jamais les virus).'],
    lexicon: [{ term: 'Pathogène', def: 'Capable de provoquer une maladie.' }]
  }),
  buildSvt4Lesson({
    id: '4eme-svt-11-volcanisme',
    part: 'Partie 6 : Thème VI — Volcanisme et roches magmatiques',
    chapter: 'Chapitre 11 : Le volcanisme',
    title: 'Le volcanisme',
    description: 'Structure d’un volcan (chambre magmatique, cheminée, cône, cratère), deux grands types d’éruptions (effusives à lave fluide vs explosives à nuées ardentes), risques et bienfaits (sols fertiles, géothermie).',
    duration: '10 h',
    tags: ['Volcanisme', 'Magma', 'Effusif', 'Explosif'],
    objectives: ['Annoter un schéma d’appareil volcanique et distinguer magma et lave.', 'Comparer une éruption effusive et une éruption explosive selon la fluidité du magma.', 'Identifier les risques volcaniques, la prévention et les bienfaits des volcans (ex. : sols des Mamelles).'],
    prerequisites: ['Notions de géologie (5ème).'],
    diagram: 'volcanoEarthStructure',
    sections: [
      { id: 'sec-1', title: '1. Qu’est-ce qu’un volcan ?', paragraphs: ['Un volcan est un relief formé par l’arrivée en surface de magma (roche fondue riche en gaz venue d’une chambre magmatique en profondeur). Des signes précurseurs (petits séismes, bruits sourds, fissures, déformation du sol) annoncent souvent la montée du magma. En perdant ses gaz à l’air libre, le magma devient de la lave.'] },
      { id: 'sec-2', title: '2. Éruptions effusives et éruptions explosives', paragraphs: ['La violence d’une éruption dépend surtout de la viscosité du magma et de sa richesse en gaz : plus le magma est visqueux, plus il piège les gaz et provoque des explosions destructrices.'], table: { headers: ['Type d’éruption', 'Magma', 'Manifestations'], rows: [['Effusive (rouge)', 'Magma fluide, pauvre en gaz', 'Fontaines et longues coulées de lave tranquilles (ex. : Piton de la Fournaise)'], ['Explosive (grise)', 'Magma visqueux, riche en gaz', 'Explosions violentes, cendres, dôme et nuées ardentes brûlantes (très meurtrières)']] } },
      { id: 'sec-3', title: '3. Prévention et utilité des volcans', paragraphs: ['La surveillance des volcans (sismographes, mesure des déformations du sol, analyse des gaz) permet d’évacuer les populations à temps. Malgré les dangers, les régions volcaniques offrent des sols très fertiles et fournissent roches (basalte) et énergie géothermique (ex. : témoins volcaniques des Mamelles à Dakar).'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Ne confonds pas magma (en profondeur, contenant encore ses gaz) et lave (en surface, dégazée).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est la différence entre le magma et la lave ?', options: ['Aucune', 'Le magma est en profondeur avec ses gaz ; la lave est le magma dégazé arrivé en surface', 'La lave est toujours froide', 'Le magma est solide'], correctIndex: 1, explanation: 'En sortant du cratère, le magma perd ses gaz et s’appelle lave.' },
      { id: 'q2', question: 'Quel type d’éruption est lié à un magma visqueux qui bloque les gaz ?', options: ['Effusive', 'Explosive', 'Sous-marine calme', 'Éolienne'], correctIndex: 1, explanation: 'Un magma visqueux piège les gaz jusqu’à l’explosion violente.' },
      { id: 'q3', question: 'Quel ancien témoin volcanique observe-t-on à Dakar ?', options: ['Les Mamelles et l’île de Gorée', 'Le mont Everest', 'Le delta du Saloum', 'Les dunes du Ferlo'], correctIndex: 0, explanation: 'Les Mamelles sont d’anciens édifices volcaniques du Quaternaire.' },
      { id: 'q4', question: 'Comment surveille-t-on un volcan actif pour prévenir une éruption ?', options: ['Par les séismes locaux, le gonflement du sol et l’analyse des gaz', 'En bouchant le cratère', 'Avec un thermomètre médical', 'On ne peut pas'], correctIndex: 0, explanation: 'La montée du magma provoque petits séismes et gonflement mesurable.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Effusif ou explosif ?', statement: 'Un volcan projette un panache de cendres de 15 km et des nuées ardentes sans coulées de lave longues. Quel type d’éruption est-ce ?', solution: 'Une éruption explosive (magma visqueux riche en gaz).' },
      { id: 'ex2', title: 'Exercice 2 : Parties d’un volcan', statement: 'Citer les 4 parties principales d’un volcan de la profondeur vers la surface.', solution: 'Chambre magmatique → cheminée volcanique → cratère → cône volcanique.' },
      { id: 'ex3', title: 'Exercice 3 : Utilité', statement: 'Pourquoi de nombreux agriculteurs vivent-ils sur les pentes d’anciens volcans ?', solution: 'Parce que les cendres et roches volcaniques altérées donnent des sols très fertiles.' }
    ],
    memo: ['Magma (profondeur + gaz) → Lave (surface sans gaz).', 'Fluide → effusive (coulées) ; Visqueux → explosive (nuées ardentes).'],
    lexicon: [{ term: 'Nuée ardente', def: 'Nuage brûlant de gaz, cendres et blocs rocheux dévalant les pentes d’un volcan explosif à grande vitesse.' }]
  }),
  buildSvt4Lesson({
    id: '4eme-svt-12-roches-magmatiques',
    part: 'Partie 6 : Thème VI — Volcanisme et roches magmatiques',
    chapter: 'Chapitre 12 : Roches magmatiques',
    title: 'La formation des roches magmatiques',
    description: 'Refroidissement du magma en surface (roches volcaniques comme le basalte à petits cristaux/verre) ou en profondeur (roches plutoniques comme le granite entièrement cristallisé).',
    duration: '4 h',
    tags: ['Roches magmatiques', 'Basalte', 'Granite', 'Cristallisation'],
    objectives: ['Relier la taille des cristaux d’une roche magmatique à sa vitesse de refroidissement.', 'Comparer basalte (roche volcanique microlithique) et granite (roche plutonique grenue).', 'Citer leurs usages au Sénégal (pavage, construction, graviers).'],
    prerequisites: ['Connaître le volcanisme et la structure du magma.'],
    sections: [
      { id: 'sec-1', title: '1. Vitesse de refroidissement et taille des cristaux', paragraphs: ['La formation des roches magmatiques suit trois étapes : fusion partielle des roches en profondeur (manteau), montée du magma moins dense, puis refroidissement et solidification.', 'Plus un magma refroidit lentement en profondeur, plus les minéraux ont le temps de s’organiser en gros cristaux visibles à l’œil nu. À l’inverse, un refroidissement brutal en surface ne forme que de minuscules cristaux ou du verre sans cristaux.'] },
      { id: 'sec-2', title: '2. Comparaison Basalte / Granite', table: { headers: ['Roche', 'Lieu et vitesse de refroidissement', 'Structure / Aspect'], rows: [['Granite (plutonique)', 'En profondeur (très lent)', 'Structure grenue : entièrement cristallisée (quartz, feldspath, mica)'], ['Basalte (volcanique)', 'En surface (rapide)', 'Structure microlithique : pâte sombre (verre + microlites) avec quelques cristaux (olivine)']] } },
      { id: 'sec-3', title: '3. Usages au Sénégal', paragraphs: ['Le basalte extrait près de Thiès (carrière de Diack) et au Cap-Vert (Cap Manuel, Gorée) sert de granulats pour les routes, le ballast et le béton ; le granite du Sénégal oriental sert en construction et ornementation.'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Ne confonds pas roche plutonique (refroidie lentement en profondeur → gros cristaux, ex. granite) et roche volcanique (refroidie vite en surface → petits cristaux + verre, ex. basalte).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Comment se forme une roche entièrement cristallisée à gros cristaux comme le granite ?', options: ['Par refroidissement très lent du magma en profondeur', 'Par refroidissement brutal dans l’océan', 'Par dépôt de sable', 'Par évaporation'], correctIndex: 0, explanation: 'Un refroidissement lent en profondeur laisse aux cristaux le temps de grandir.' },
      { id: 'q2', question: 'Quelle roche magmatique sombre observe-t-on sur les falaises de Dakar (Cap Manuel) ?', options: ['Le basalte', 'Le granite rose', 'La craie', 'Le sel'], correctIndex: 0, explanation: 'Le Cap Manuel et Gorée présentent de belles coulées de basalte.' },
      { id: 'q3', question: 'Si une lave refroidit instantanément au contact de l’eau froide, on obtient :', options: ['De gros cristaux de quartz', 'Du verre volcanique sans cristaux (obsidienne)', 'Du calcaire', 'De l’argile'], correctIndex: 1, explanation: 'Pas le temps de cristalliser → structure vitreuse.' },
      { id: 'q4', question: 'Quels sont les trois minéraux principaux du granite ?', options: ['Quartz, feldspath, mica', 'Sel, sable, argile', 'Calcaire, eau, air', 'Fer, or, cuivre'], correctIndex: 0, explanation: 'Le granite associe quartz (gris vitreux), feldspath (blanc/rose) et mica (paillettes noires).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Expérience du soufre ou de la vanilline', statement: 'On fait fondre de la vanilline sur deux lames : lame A refroidie lentement à 25 °C ; lame B posée sur un glaçon. Où obtient-on les plus gros cristaux ?', solution: 'Sur la lame A, car le refroidissement lent permet aux cristaux de croître.' },
      { id: 'ex2', title: 'Exercice 2 : Basalte vs Granite', statement: 'Donner deux différences entre le basalte et le granite.', solution: '1) Basalte refroidi vite en surface (microlithique, sombre) ; granite refroidi lentement en profondeur (grenu, gros cristaux). 2) Composition minérale différente.' },
      { id: 'ex3', title: 'Exercice 3 : Carrière de Diack', statement: 'À quoi sert principalement le basalte extrait en carrière ?', solution: 'À fabriquer du gravier (concassé) pour les routes, le ballast ferroviaire et le béton.' }
    ],
    memo: ['Refroidissement lent en profondeur → granite (grenu, gros cristaux).', 'Refroidissement rapide en surface → basalte (microlithique, pâte sombre).'],
    lexicon: [{ term: 'Structure grenue', def: 'Texture d’une roche entièrement formée de cristaux visibles à l’œil nu (ex. : granite).' }]
  }),
  buildSvt4Lesson({
    id: '4eme-svt-13-seismes-structure-globe',
    part: 'Partie 7 : Thème VII — Séismes et structure du globe',
    chapter: 'Chapitre 13 : Séismes et globe terrestre',
    title: 'Les séismes et la structure du globe',
    description: 'Origine d’un séisme (faille, foyer, épicentre, ondes sismiques), sismographe, échelles de magnitude (Richter) et d’intensité, prévention parasismique et structure interne de la Terre.',
    duration: '8 h',
    tags: ['Séismes', 'Foyer', 'Épicentre', 'Structure du globe'],
    objectives: ['Expliquer l’origine d’un séisme (rupture de roches en profondeur le long d’une faille).', 'Distinguer foyer et épicentre, ainsi que magnitude (Richter) et intensité des dégâts.', 'Décrire les enveloppes internes de la Terre grâce aux ondes sismiques (croûte, manteau, noyau).'],
    prerequisites: ['Connaître le volcanisme.'],
    diagram: 'volcanoEarthStructure',
    sections: [
      { id: 'sec-1', title: '1. Origine et propagation d’un séisme', paragraphs: ['Sous l’effet de contraintes profondes, les roches se déforment puis cassent brutalement le long d’une faille : c’est le foyer du séisme. L’énergie libérée se propage dans toutes les directions sous forme d’ondes sismiques enregistrées par des sismographes.', 'L’épicentre est le point de la surface terrestre situé juste à la verticale du foyer : c’est là que les secousses sont les plus fortes.'] },
      { id: 'sec-2', title: '2. Mesurer un séisme et se protéger', paragraphs: ['La magnitude (échelle de Richter) mesure l’énergie libérée au foyer. L’intensité (échelle MSK/EMS) mesure les dégâts observés en surface. Prévention : constructions parasismiques, exercices d’alerte (se mettre sous une table solide, s’éloigner des vitres).'] },
      { id: 'sec-3', title: '3. Structure interne du globe terrestre', paragraphs: ['L’étude de la vitesse des ondes sismiques révèle trois grandes enveloppes concentriques : la croûte rigide (océanique ou continentale, formant avec le haut du manteau la lithosphère découpée en plaques), le manteau (jusqu’à 2 900 km) et le noyau (externe liquide et interne solide).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Comment appelle-t-on le point en profondeur où les roches cassent lors d’un séisme ?', options: ['L’épicentre', 'Le foyer (hypocentre)', 'Le cratère', 'La faille superficielle'], correctIndex: 1, explanation: 'Le foyer est en profondeur ; l’épicentre est à la verticale en surface.' },
      { id: 'q2', question: 'Que mesure l’échelle de Richter ?', options: ['Le nombre de maisons détruites', 'La magnitude (énergie libérée au foyer)', 'La hauteur du volcan', 'La température du noyau'], correctIndex: 1, explanation: 'La magnitude de Richter mesure l’énergie libérée.' },
      { id: 'q3', question: 'Quelles sont les trois grandes couches de l’intérieur de la Terre de la surface vers le centre ?', options: ['Croûte → Manteau → Noyau', 'Noyau → Croûte → Manteau', 'Manteau → Croûte → Noyau', 'Air → Eau → Sable'], correctIndex: 0, explanation: 'De l’extérieur vers le centre : croûte, manteau, puis noyau.' },
      { id: 'q4', question: 'Comment connaît-on la structure profonde de la Terre ?', options: ['En creusant jusqu’au centre', 'Grâce à l’étude de la propagation des ondes sismiques', 'Par télescope', 'Par satellite météo'], correctIndex: 1, explanation: 'Les ondes sismiques changent de vitesse et se réfractent selon les couches traversées.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Foyer vs Épicentre', statement: 'Un séisme se déclenche à 15 km sous le sol d’une ville côtière. Préciser où se trouvent le foyer et l’épicentre.', solution: 'Foyer : à 15 km de profondeur. Épicentre : en surface, à la verticale du foyer.' },
      { id: 'ex2', title: 'Exercice 2 : Magnitude vs Intensité', statement: 'Un séisme de magnitude 7 se produit dans un désert inhabité. Son intensité (dégâts) est-elle forte ou faible ?', solution: 'Sa magnitude est forte (7), mais les dégâts matériels et humains (intensité) sont faibles car la zone est inhabitée.' },
      { id: 'ex3', title: 'Exercice 3 : Consignes de sécurité', statement: 'Citer 2 réflexes à adopter si un tremblement de terre survient quand on est en classe.', solution: 'S’abriter sous une table solide loin des fenêtres/étagères, puis évacuer calmement vers un espace dégagé une fois les secousses terminées.' }
    ],
    memo: ['Faille → foyer (profondeur) → ondes sismiques → épicentre (surface).', 'Magnitude (Richter = énergie) ≠ Intensité (dégâts).', 'Globe : Croûte → Manteau → Noyau (externe liquide, interne solide).'],
    lexicon: [{ term: 'Épicentre', def: 'Point de la surface terrestre situé à la verticale du foyer d’un séisme.' }]
  })
];
