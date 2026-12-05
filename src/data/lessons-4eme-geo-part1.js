function buildGeo4Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '4eme', subjectId: 'geographie', series: 'Tronc commun',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/geographie', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_4EME_GEO_PART1 = [
  buildGeo4Lesson({
    id: '4eme-geo-01-ao-localisation',
    part: 'Partie 1 : L’Afrique de l’Ouest',
    chapter: 'Chapitre 1 : L’Afrique de l’Ouest',
    title: 'Étude de situation : localisation et carte',
    description: 'Situation géographique de l’Afrique de l’Ouest (environ 6 millions de km², 16 États dont 15 membres historiques de la CEDEAO + Mauritanie), grands ensembles naturels (Sahara, Sahel, savane, forêt) et fleuves.',
    duration: '1 h',
    tags: ['Afrique de l’Ouest', 'Localisation', 'États', 'Milieux'],
    objectives: ['Localiser l’Afrique de l’Ouest et citer ses États côtiers, sahéliens et insulaire (Cap-Vert).', 'Identifier ses grands fleuves (Niger, Sénégal, Volta, Gambie) et zones climatiques.'],
    prerequisites: ['Connaître la carte du Sénégal (5ème).'],
    diagram: 'globeCoords',
    sections: [
      { id: 'sec-1', title: '1. Un sous-continent vaste et ouvert sur l’Atlantique', paragraphs: ['L’Afrique de l’Ouest couvre environ 6 millions de km² entre le Sahara au Nord, l’océan Atlantique à l’Ouest et au Sud, et le bassin du lac Tchad / Cameroun à l’Est. Elle regroupe 16 États : des pays sahéliens enclavés (Mali, Burkina Faso, Niger), des pays côtiers (Mauritanie, Sénégal, Gambie, Guinée-Bissau, Guinée, Sierra Leone, Liberia, Côte d’Ivoire, Ghana, Togo, Bénin, Nigeria) et un État insulaire (Cap-Vert).'] },
      { id: 'sec-2', title: '2. Relief plat et zonation climatique', paragraphs: ['Le relief est dominé par de vastes plaines et plateaux, ponctués par le massif du Fouta-Djalon (« château d’eau » d’où naissent le Niger, le Sénégal et la Gambie) et l’Aïr. Du Nord au Sud se succèdent désert (Sahara), steppe (Sahel), savane (Soudan) et forêt dense (littoral guinéen).'] },
      { id: 'sec-3', title: '3. Une région très peuplée', paragraphs: ['Avec plus de 400 millions d’habitants (dont plus de 220 millions au seul Nigeria), l’Afrique de l’Ouest est la région la plus peuplée du continent africain.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Lequel de ces pays ouest-africains est enclavé (sans accès direct à la mer) ?', options: ['Le Sénégal', 'Le Burkina Faso (et Mali, Niger)', 'Le Ghana', 'La Côte d’Ivoire'], correctIndex: 1, explanation: 'Mali, Burkina Faso et Niger n’ont pas de littoral.' },
      { id: 'q2', question: 'Quel État d’Afrique de l’Ouest est un archipel (îles) ?', options: ['Le Cap-Vert (Cabo Verde)', 'Le Togo', 'Le Bénin', 'La Gambie'], correctIndex: 0, explanation: 'Le Cap-Vert est situé dans l’océan Atlantique au large de Dakar.' },
      { id: 'q3', question: 'Quel est le plus long fleuve d’Afrique de l’Ouest ?', options: ['Le fleuve Niger', 'Le fleuve Sénégal', 'Le fleuve Gambie', 'La Volta'], correctIndex: 0, explanation: 'Le Niger (environ 4 200 km) traverse Guinée, Mali, Niger et Nigeria.' },
      { id: 'q4', question: 'Quel est le pays le plus peuplé d’Afrique de l’Ouest ?', options: ['Le Nigeria', 'Le Sénégal', 'La Guinée', 'Le Niger'], correctIndex: 0, explanation: 'Le Nigeria dépasse 220 millions d’habitants.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Classer les États', statement: 'Citer 2 pays enclavés, 3 pays côtiers et 1 pays insulaire d’Afrique de l’Ouest.', solution: 'Enclavés : Mali, Burkina Faso. Côtiers : Sénégal, Côte d’Ivoire, Ghana. Insulaire : Cap-Vert.' },
      { id: 'ex2', title: 'Exercice 2 : Le château d’eau', statement: 'Pourquoi appelle-t-on le Fouta-Djalon le « château d’eau » de l’Afrique de l’Ouest ?', solution: 'Parce que de nombreux grands fleuves y prennent leur source (Niger, Sénégal, Gambie).' },
      { id: 'ex3', title: 'Exercice 3 : Gradient climatique', statement: 'Comment évoluent les pluies et la végétation du Niger vers le golfe de Guinée ?', solution: 'Les pluies augmentent fortement du Nord saharien/sahélien vers le Sud forestier guinéen.' }
    ],
    memo: ['16 États (enclavés, côtiers, Cap-Vert insulaire).', 'Fleuves : Niger, Sénégal, Gambie, Volta ; Zonation N → S : Sahara → Sahel → Savane → Forêt.'],
    lexicon: [{ term: 'Pays enclavé', def: 'État ne disposant d’aucun accès direct à la mer ou à l’océan.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-02-ao-developpement',
    part: 'Partie 1 : L’Afrique de l’Ouest',
    chapter: 'Chapitre 2 : Défis du développement',
    title: 'Les problèmes de développement',
    description: 'Contraintes physiques (sécheresse au Sahel), défis démographiques (croissance rapide, jeunesse), faiblesse industrielle, dépendance aux matières premières (cacao, arachide, or, pétrole) et endettement.',
    duration: '3 h',
    tags: ['Développement', 'Matières premières', 'Démographie', 'Afrique de l’Ouest'],
    objectives: ['Identifier les atouts naturels et humains de l’Afrique de l’Ouest.', 'Expliquer les obstacles économiques, sociaux et environnementaux au développement.'],
    prerequisites: ['Connaître les problèmes de développement du Sénégal (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. D’immenses potentialités peu transformées', paragraphs: ['L’Afrique de l’Ouest possède d’importantes ressources agricoles (cacao en Côte d’Ivoire et Ghana, coton au Mali/Burkina, arachide, huile de palme), minières (or, bauxite, fer, phosphates, uranium) et énergétiques (pétrole du Nigeria, gaz du Sénégal/Mauritanie).'] },
      { id: 'sec-2', title: '2. Des freins structurels au développement', paragraphs: ['L’économie reste trop dépendante de l’exportation de matières premières brutes dont les prix fluctuent sur les marchés mondiaux (détérioration des termes de l’échange). S’y ajoutent le déficit énergétique et en infrastructures, l’endettement, la forte croissance démographique et les crises sécuritaires et climatiques au Sahel.'] },
      { id: 'sec-3', title: '3. Les défis sociaux', paragraphs: ['Le chômage des jeunes, l’analphabétisme dans certaines zones rurales et l’insuffisance des systèmes de santé restent des chantiers prioritaires.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Que signifie la « détérioration des termes de l’échange » ?', options: ['Les matières premières exportées rapportent moins par rapport au prix des produits manufacturés importés', 'Les routes sont abîmées', 'Les ports sont fermés', 'Le climat change'], correctIndex: 0, explanation: 'On vend bon marché des produits bruts et on achète cher des produits transformés.' },
      { id: 'q2', question: 'Quel problème touche particulièrement les pays sahéliens comme le Mali et le Niger ?', options: ['L’enclavement et la sécheresse / désertification', 'La fonte des glaciers', 'L’excès d’industries lourdes', 'La baisse de la natalité'], correctIndex: 0, explanation: 'L’absence d’accès à la mer et l’aridité pèsent sur leur économie.' },
      { id: 'q3', question: 'Comment créer plus de valeur et d’emplois en Afrique de l’Ouest ?', options: ['En transformant localement les matières premières (cacao, coton, minerais)', 'En exportant tout brut', 'En fermant les écoles', 'En arrêtant l’agriculture'], correctIndex: 0, explanation: 'L’industrialisation locale multiplie la valeur ajoutée.' },
      { id: 'q4', question: 'Quel pays d’Afrique de l’Ouest est un géant pétrolier ?', options: ['Le Nigeria', 'Le Cap-Vert', 'La Gambie', 'Le Burkina Faso'], correctIndex: 0, explanation: 'Le Nigeria est l’un des premiers producteurs de pétrole d’Afrique.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Matières premières', statement: 'Citer 2 productions agricoles et 2 ressources minières majeures d’Afrique de l’Ouest.', solution: 'Agricoles : cacao, coton (ou arachide, café). Minières : or, bauxite (ou pétrole, phosphates, fer).' },
      { id: 'ex2', title: 'Exercice 2 : Expliquer un frein', statement: 'Pourquoi l’enclavement renchérit-il les produits importés au Mali ou au Niger ?', solution: 'Parce que les marchandises doivent transiter par les ports voisins (Dakar, Abidjan, Lomé) puis parcourir de longues distances par route.' },
      { id: 'ex3', title: 'Exercice 3 : Priorités', statement: 'Citer deux leviers essentiels pour accélérer le développement ouest-africain.', solution: 'L’investissement dans l’éducation/formation des jeunes et la transformation industrielle locale.' }
    ],
    memo: ['Atouts : jeunesse, terres, mines/énergie ; Freins : exportation brute, énergie chère, enclavement, sécheresse.'],
    lexicon: [{ term: 'Matière première', def: 'Ressource naturelle brute (minerai, produit agricole) destinée à être transformée.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-03-ao-integration',
    part: 'Partie 1 : L’Afrique de l’Ouest',
    chapter: 'Chapitre 3 : Intégration régionale',
    title: 'Les problèmes d’intégration',
    description: 'Organisations d’intégration en Afrique de l’Ouest (CEDEAO, UEMOA, OMVS, OMVG, CILSS) : réalisations (libre circulation, franc CFA) et obstacles (monnaies multiples, barrières douanières, instabilité politique).',
    duration: '2 h',
    tags: ['CEDEAO', 'UEMOA', 'Intégration', 'Obstacles'],
    objectives: ['Présenter les objectifs et réalisations de la CEDEAO et de l’UEMOA.', 'Expliquer les obstacles qui freinent encore l’intégration économique et politique ouest-africaine.'],
    prerequisites: ['Notion d’intégration régionale (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Les principaux organismes d’intégration', paragraphs: ['Pour dépasser l’étroitesse des marchés nationaux hérités des frontières coloniales, les États ont créé la CEDEAO (1975, libre circulation et marché commun), l’UEMOA (1994, 8 pays partageant le franc CFA), ainsi que des organismes techniques (OMVS, OMVG, CILSS contre la sécheresse).'] },
      { id: 'sec-2', title: '2. Les obstacles à l’intégration', paragraphs: ['Malgré le passeport CEDEAO et la suppression théorique des droits de douane, les échanges entre pays voisins restent modestes (~10 à 15 % du commerce total) : tracasseries routières aux frontières, faiblesse des routes et rails transfrontaliers, coexistence de plusieurs monnaies (franc CFA, naira, cedi...), concurrences entre économies produisant les mêmes biens, et crises politiques ou sécuritaires récentes.'] }
    ],
    quiz: [
      { id: 'q1', question: 'En quelle année a été créée la CEDEAO ?', options: ['1960', '1975', '1994', '2002'], correctIndex: 1, explanation: 'La CEDEAO fut fondée par le traité de Lagos en 1975.' },
      { id: 'q2', question: 'Combien de pays composent l’UEMOA (partageant le franc CFA) ?', options: ['8 pays', '16 pays', '3 pays', '54 pays'], correctIndex: 0, explanation: 'Bénin, Burkina Faso, Côte d’Ivoire, Guinée-Bissau, Mali, Niger, Sénégal et Togo.' },
      { id: 'q3', question: 'Quel obstacle matériel freine le commerce entre pays ouest-africains ?', options: ['L’insuffisance des axes routiers et ferroviaires reliant les pays voisins', 'L’excès d’autoroutes', 'Une monnaie unique mondiale', 'L’absence de marchés'], correctIndex: 0, explanation: 'Les réseaux de transport hérités étaient tournés vers les ports plutôt qu’entre pays voisins.' },
      { id: 'q4', question: 'Quel organisme lutte contre la sécheresse au Sahel ?', options: ['Le CILSS', 'L’OTAN', 'Le Mercosur', 'L’UE'], correctIndex: 0, explanation: 'Comité permanent inter-États de lutte contre la sécheresse dans le Sahel (CILSS).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : CEDEAO vs UEMOA', statement: 'Quelle est la différence monétaire entre les pays de l’UEMOA et le Ghana ou le Nigeria ?', solution: 'Les 8 pays de l’UEMOA partagent le franc CFA, tandis que le Ghana (cedi) et le Nigeria (naira) ont leurs propres monnaies.' },
      { id: 'ex2', title: 'Exercice 2 : Obstacles', statement: 'Citer 3 obstacles à la libre circulation réelle en Afrique de l’Ouest.', solution: 'Tracasseries et contrôles excessifs aux frontières, mauvais état de certaines routes transfrontalières, multiplicité des monnaies (et instabilités politiques).' },
      { id: 'ex3', title: 'Exercice 3 : Intérêt de l’union', statement: 'Pourquoi un marché commun profite-t-il aux usines locales ?', solution: 'Il leur offre des centaines de millions de consommateurs au lieu d’un petit marché national.' }
    ],
    memo: ['Organismes : CEDEAO (1975), UEMOA (8 pays, CFA), OMVS, CILSS.', 'Obstacles : transports insuffisants, tracasseries douanières, monnaies multiples, crises politiques.'],
    lexicon: [{ term: 'Marché commun', def: 'Espace économique où marchandises, capitaux et personnes circulent librement entre États membres.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-04-afrique-localisation',
    part: 'Partie 2 : L’Afrique',
    chapter: 'Chapitre 4 : L’Afrique',
    title: 'Étude de situation : localisation et carte',
    description: 'Position du continent africain (30,3 millions de km², 54 États, traversé par l’équateur et les deux tropiques), mers et océans bordiers (Méditerranée, mer Rouge, Atlantique, Indien) et grands détroits.',
    duration: '1 h',
    tags: ['Afrique', 'Continent', 'Équateur', '54 États'],
    objectives: ['Situer l’Afrique sur le planisphère (seul continent traversé par les deux tropiques et l’équateur).', 'Identifier les mers, océans et détroits qui l’entourent (Gibraltar, canal de Suez, Bab el-Mandeb).'],
    prerequisites: ['Connaître l’équateur, les tropiques et les océans (6ème).'],
    diagram: 'globeCoords',
    sections: [
      { id: 'sec-1', title: '1. Dimensions et position astronomique unique', paragraphs: ['Avec 30,3 millions de km² (environ 20 % des terres émergées), l’Afrique est le deuxième plus grand continent après l’Asie et compte 54 États souverains.', 'C’est le seul continent traversé à la fois par l’équateur (en son milieu), le tropique du Cancer (au Nord) et le tropique du Capricorne (au Sud), ce qui explique la prédominance des climats chauds.'] },
      { id: 'sec-2', title: '2. Limites maritimes et points stratégiques', paragraphs: ['L’Afrique est bordée au Nord par la mer Méditerranée (détroit de Gibraltar face à l’Espagne), au Nord-Est par le canal de Suez et la mer Rouge, à l’Est par l’océan Indien et à l’Ouest par l’océan Atlantique.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est la superficie approximative du continent africain ?', options: ['10 millions de km²', '30,3 millions de km²', '44 millions de km²', '5 millions de km²'], correctIndex: 1, explanation: 'L’Afrique couvre environ 30,3 millions de km².' },
      { id: 'q2', question: 'Combien d’États souverains compte l’Afrique ?', options: ['16', '54', '28', '102'], correctIndex: 1, explanation: 'L’Afrique compte 54 États indépendants.' },
      { id: 'q3', question: 'Quel passage relie la mer Méditerranée à la mer Rouge au Nord-Est de l’Afrique ?', options: ['Le détroit de Gibraltar', 'Le canal de Suez', 'Le cap de Bonne-Espérance', 'Le canal de Panama'], correctIndex: 1, explanation: 'Le canal de Suez (en Égypte) relie Méditerranée et mer Rouge.' },
      { id: 'q4', question: 'Pourquoi l’Afrique est-elle globalement un continent chaud ?', options: ['Elle est située majoritairement entre les deux tropiques (zone intertropicale)', 'Elle est proche du pôle Sud', 'Elle n’a pas d’océan', 'Elle est sous la mer'], correctIndex: 0, explanation: 'Équateur et deux tropiques la traversent.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Limites maritimes', statement: 'Nommer les 4 mers ou océans qui entourent l’Afrique.', solution: 'Nord : mer Méditerranée ; Nord-Est : mer Rouge ; Est : océan Indien ; Ouest : océan Atlantique.' },
      { id: 'ex2', title: 'Exercice 2 : Lignes imaginaires', statement: 'Quelles trois grandes lignes parallèles traversent l’Afrique ?', solution: 'L’équateur, le tropique du Cancer et le tropique du Capricorne.' },
      { id: 'ex3', title: 'Exercice 3 : Grandes régions', statement: 'Citer les 5 grandes sous-régions du continent africain.', solution: 'Afrique du Nord, Afrique de l’Ouest, Afrique centrale, Afrique de l’Est, Afrique australe.' }
    ],
    memo: ['30,3 millions km² ; 54 États ; traversée par l’équateur et les deux tropiques.', 'Entourée par Méditerranée, mer Rouge (canal de Suez), océan Indien et océan Atlantique.'],
    lexicon: [{ term: 'Détroit', def: 'Bras de mer étroit séparant deux terres et reliant deux mers ou océans.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-05-afrique-diversite',
    part: 'Partie 2 : L’Afrique',
    chapter: 'Chapitre 5 : Diversité de l’Afrique',
    title: 'La diversité physique et humaine',
    description: 'Reliefs africains (plateaux, cuvettes, Rift est-africain et Kilimandjaro 5 895 m), grands fleuves (Nil, Congo, Niger, Zambèze), climats symétriques par rapport à l’équateur et mosaïque humaine et linguistique.',
    duration: '3 h',
    tags: ['Diversité physique', 'Rift', 'Kilimandjaro', 'Population africaine'],
    objectives: ['Décrire les grands traits du relief, du climat symétrique et des fleuves de l’Afrique.', 'Présenter la jeunesse et la diversité culturelle, linguistique et religieuse des populations africaines.'],
    prerequisites: ['Localisation de l’Afrique.'],
    sections: [
      { id: 'sec-1', title: '1. Reliefs, Rift et grands fleuves', paragraphs: ['L’Afrique est un continent de vieux plateaux et de grandes cuvettes (Congo, Tchad, Kalahari), bordé au Nord par l’Atlas et fracturé à l’Est par le Grand Rift est-africain (lacs Victoria, Tanganyika et hauts volcans comme le Kilimandjaro, 5 895 m, point culminant).', 'Ses fleuves majeurs sont le Nil (le plus long, ~6 650 km), le Congo (le plus puissant), le Niger et le Zambèze.'] },
      { id: 'sec-2', title: '2. Symétrie des climats et milieux naturels', paragraphs: ['De part et d’autre de l’équateur, les climats se répètent en miroir : climat équatorial humide (forêt dense du Congo) → tropical (savanes) → désertique (Sahara au Nord, Namib/Kalahari au Sud) → méditerranéen aux deux extrémités (Maghreb et région du Cap).'] },
      { id: 'sec-3', title: '3. Une population jeune et diverse', paragraphs: ['L’Afrique dépasse 1,4 milliard d’habitants avec la croissance démographique la plus rapide et la population la plus jeune au monde. On y parle plus de 2 000 langues (langues africaines, arabe, langues officielles européennes) et on y pratique islam, christianisme et religions traditionnelles.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel est le sommet le plus élevé d’Afrique (5 895 m) ?', options: ['Le Kilimandjaro (Tanzanie)', 'Le mont Cameroun', 'Le Toubkal (Atlas)', 'Les Mamelles'], correctIndex: 0, explanation: 'Le Kilimandjaro culmine à 5 895 m en Afrique de l’Est.' },
      { id: 'q2', question: 'Quel est le fleuve le plus long d’Afrique ?', options: ['Le Nil', 'Le Congo', 'Le Sénégal', 'Le Zambèze'], correctIndex: 0, explanation: 'Le Nil mesure environ 6 650 km.' },
      { id: 'q3', question: 'Quelle particularité présente la répartition des climats africains ?', options: ['Une symétrie de part et d’autre de l’équateur', 'Un climat polaire au centre', 'Un seul climat partout', 'Aucun désert'], correctIndex: 0, explanation: 'Équatorial → tropical → désertique → méditerranéen au Nord comme au Sud.' },
      { id: 'q4', question: 'Quel grand fossé d’effondrement traverse l’Afrique de l’Est ?', options: ['Le Grand Rift est-africain', 'La cuvette du Sénégal', 'La chaîne des Alpes', 'Le détroit de Gibraltar'], correctIndex: 0, explanation: 'Le Rift abrite les grands lacs et volcans est-africains.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Fleuves d’Afrique', statement: 'Citer les 4 plus grands fleuves d’Afrique.', solution: 'Le Nil, le Congo, le Niger et le Zambèze.' },
      { id: 'ex2', title: 'Exercice 2 : Climats en miroir', statement: 'Citer deux déserts situés dans l’hémisphère Sud de l’Afrique et un dans l’hémisphère Nord.', solution: 'Nord : Sahara. Sud : Kalahari et Namib.' },
      { id: 'ex3', title: 'Exercice 3 : Dynamisme humain', statement: 'Quel atout démographique majeur possède l’Afrique au XXIe siècle ?', solution: 'Une population très jeune et nombreuse (plus de 1,4 milliard d’habitants).' }
    ],
    memo: ['Point culminant : Kilimandjaro (5 895 m) ; Rift est-africain ; Fleuves : Nil, Congo, Niger, Zambèze.', 'Climats symétriques autour de l’équateur ; population > 1,4 Md, très jeune et diverse.'],
    lexicon: [{ term: 'Rift', def: 'Grand fossé d’effondrement de l’écorce terrestre accompagné de lacs et de volcans (Afrique de l’Est).' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-06-afrique-pauvrete-dependance',
    part: 'Partie 2 : L’Afrique',
    chapter: 'Chapitre 6 : Pauvreté et dépendance',
    title: 'La pauvreté et la dépendance : facteurs, manifestations et conséquences',
    description: 'Facteurs historiques, économiques et politiques de la pauvreté en Afrique (extraversion économique, dette, conflits), manifestations (IDH faible, chômage, insécurité alimentaire) et voies d’émancipation.',
    duration: '4 h',
    tags: ['Pauvreté', 'Dépendance', 'IDH', 'Dette'],
    objectives: ['Expliquer les facteurs historiques et structurels de la dépendance économique de l’Afrique.', 'Identifier les indicateurs de pauvreté (PIB/hab., IDH) et leurs conséquences sociales.'],
    prerequisites: ['Problèmes de développement en Afrique de l’Ouest.'],
    sections: [
      { id: 'sec-1', title: '1. Les facteurs de la dépendance', paragraphs: ['La traite négrière puis l’économie coloniale ont orienté l’Afrique vers l’exportation de matières premières brutes (cultures de rente, minerais) et l’importation de produits finis, créant une dépendance commerciale, technologique et financière (endettement).', 'S’y ajoutent parfois des problèmes de gouvernance, des conflits internes et les chocs climatiques.'] },
      { id: 'sec-2', title: '2. Manifestations et conséquences', paragraphs: ['Malgré une forte croissance économique dans plusieurs pays, une part importante de la population vit sous le seuil de pauvreté : accès inégal à l’eau potable, à l’électricité, aux soins et à l’éducation, chômage des jeunes, exode rural et migration risquée.'] },
      { id: 'sec-3', title: '3. Pistes pour sortir de la dépendance', paragraphs: ['Transformer localement les ressources (industrialisation), renforcer le commerce intra-africain (ZLECAf), investir dans la formation, l’agriculture moderne et la bonne gouvernance.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel indicateur mesure le niveau de développement humain (santé, éducation, revenu) ?', options: ['L’IDH (Indice de Développement Humain)', 'La densité', 'La magnitude', 'La longitude'], correctIndex: 0, explanation: 'L’IDH combine espérance de vie, scolarisation et revenu.' },
      { id: 'q2', question: 'Que signifie une « économie extravertie » ?', options: ['Une économie tournée surtout vers l’exportation de matières premières brutes vers l’étranger', 'Une économie fermée', 'Une économie sans agriculture', 'Une économie sans ports'], correctIndex: 0, explanation: 'Extravertie = dépendante de la demande et des prix extérieurs.' },
      { id: 'q3', question: 'Quelle zone continentale vise à augmenter les échanges entre pays africains ?', options: ['La ZLECAf (Zone de libre-échange continentale africaine)', 'L’ALENA', 'Le Mercosur', 'L’OTAN'], correctIndex: 0, explanation: 'La ZLECAf crée un grand marché commun à l’échelle de l’Afrique.' },
      { id: 'q4', question: 'Quelle conséquence sociale entraîne le manque d’emplois pour les jeunes ?', options: ['Chômage, secteur informel précaire et migrations', 'Baisse de la population totale', 'Excès d’usines', 'Fin de l’urbanisation'], correctIndex: 0, explanation: 'Le sous-emploi pousse vers le secteur informel ou la migration.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Paradoxe africain', statement: 'Pourquoi dit-on souvent que l’Afrique est « un continent riche habité par des populations encore pauvres » ?', solution: 'Parce que son sous-sol et ses terres regorgent de richesses, mais celles-ci sont peu transformées sur place et les revenus sont inégalement répartis ou captés à l’extérieur.' },
      { id: 'ex2', title: 'Exercice 2 : IDH', statement: 'Citer les 3 dimensions prises en compte par l’IDH.', solution: 'La santé (espérance de vie), l’éducation (durée de scolarisation) et le niveau de vie (revenu par habitant).' },
      { id: 'ex3', title: 'Exercice 3 : Solution', statement: 'Citer deux leviers pour réduire la dépendance alimentaire de l’Afrique.', solution: 'Moderniser l’agriculture irriguée et consommer les céréales et produits locaux.' }
    ],
    memo: ['Facteurs : héritage extraverti, exportations brutes, dette, conflits, climat.', 'Solutions : transformation locale, ZLECAf, bonne gouvernance, éducation.'],
    lexicon: [{ term: 'IDH', def: 'Indice de Développement Humain (compris entre 0 et 1) mesurant santé, éducation et niveau de vie.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-07-afrique-cooperation',
    part: 'Partie 2 : L’Afrique',
    chapter: 'Chapitre 7 : Coopération et aide',
    title: 'La coopération internationale et l’aide au développement',
    description: 'Formes de coopération (bilatérale, multilatérale via ONU/PNUD/Banque mondiale/BAD, ONG, coopération Sud-Sud), limites de l’aide et passage au partenariat gagnant-gagnant.',
    duration: '3 h',
    tags: ['Coopération', 'Aide au développement', 'Multilatérale', 'Sud-Sud'],
    objectives: ['Distinguer coopération bilatérale, multilatérale et décentralisée/ONG.', 'Analyser les avantages et les limites (conditionnalités, dépendance) de l’aide internationale.'],
    prerequisites: ['Connaître les besoins de développement de l’Afrique.'],
    sections: [
      { id: 'sec-1', title: '1. Les formes de la coopération internationale', paragraphs: ['Pour financer leurs infrastructures (routes, barrages, écoles, hôpitaux) et lutter contre la pauvreté, les États africains nouent différents partenariats : coopération bilatérale (entre deux pays), multilatérale (avec de grandes institutions internationales) et décentralisée (entre collectivités locales ou via des ONG).'], table: { headers: ['Type', 'Acteurs', 'Exemples'], rows: [['Bilatérale', 'D’État à État (2 pays)', 'Coopération Sénégal–France, Sénégal–Chine, Sénégal–Japon (JICA), Sénégal–USA'], ['Multilatérale', 'Organisations internationales', 'ONU (PNUD, UNICEF, UNESCO), Banque mondiale, BAD (Banque Africaine de Développement), UE'], ['Décentralisée / ONG', 'Collectivités locales et ONG', 'Jumelages de villes, Croix-Rouge, ONG de santé et d’éducation']] } },
      { id: 'sec-2', title: '2. Coopération Sud-Sud et Union Africaine', paragraphs: ['De plus en plus, les pays africains développent la coopération Sud-Sud (entre pays en développement ou émergents : Maroc, Chine, Inde, Brésil, Turquie) et les grands projets d’intégration continentale portés par l’Union Africaine (Agenda 2063, ZLECAf).'] },
      { id: 'sec-3', title: '3. Limites de l’aide et besoin de partenariat équitable', paragraphs: ['L’aide financière (dons ou prêts) permet de bâtir des équipements essentiels, mais elle peut aussi créer une dépendance, alourdir la dette ou imposer des conditionnalités. L’enjeu est de passer à un partenariat gagnant-gagnant fondé sur le transfert de compétences et l’investissement productif.'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Ne confonds pas coopération bilatérale (2 États, ex. Sénégal–Japon) et coopération multilatérale (via une organisation regroupant plusieurs États, ex. UNICEF ou BAD).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Une aide accordée directement par le Japon au Sénégal relève de la coopération :', options: ['Bilatérale', 'Multilatérale', 'Privée familiale', 'Locale uniquement'], correctIndex: 0, explanation: 'Bilatérale = entre deux États.' },
      { id: 'q2', question: 'Quelle institution financière africaine finance de grands projets d’infrastructures sur le continent ?', options: ['La BAD (Banque Africaine de Développement)', 'La BCE européenne', 'La NASA', 'L’OTAN'], correctIndex: 0, explanation: 'La BAD soutient le développement économique et social en Afrique.' },
      { id: 'q3', question: 'Quelle est une limite souvent critiquée de l’aide internationale classique ?', options: ['Le risque de maintenir une dépendance et d’alourdir la dette si ce sont des prêts', 'Elle construit trop d’écoles', 'Elle supprime les routes', 'Elle est toujours gratuite et sans condition'], correctIndex: 0, explanation: 'Les prêts augmentent la dette et les dons peuvent freiner les initiatives locales s’ils sont mal ciblés.' },
      { id: 'q4', question: 'Que signifie « coopération Sud-Sud » ?', options: ['Coopération entre pays en développement / émergents', 'Coopération entre les deux pôles', 'Uniquement entre pays d’Europe', 'Guerre commerciale'], correctIndex: 0, explanation: 'Elle rapproche pays d’Afrique, d’Asie et d’Amérique latine.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Bilatérale ou multilatérale ?', statement: 'Classer : 1) Un projet de l’UNICEF pour la vaccination ; 2) Un pont financé par un accord entre le Sénégal et la Chine.', solution: '1) Multilatérale (agence de l’ONU) ; 2) Bilatérale (entre deux États).' },
      { id: 'ex2', title: 'Exercice 2 : Jumelage', statement: 'Donner un exemple d’action possible dans un jumelage entre une commune sénégalaise et une ville étrangère.', solution: 'Équipement d’une bibliothèque scolaire, échanges d’élèves, appui à l’assainissement ou à l’adduction d’eau.' },
      { id: 'ex3', title: 'Exercice 3 : Partenariat gagnant-gagnant', statement: 'Pourquoi préférer un partenariat d’investissement et de transfert de technologie à une simple aide d’urgence ?', solution: 'Parce qu’il permet au pays de produire lui-même, de former ses cadres et de devenir autonome.' }
    ],
    memo: ['Coopération : bilatérale (2 États), multilatérale (ONU, BAD, UE), ONG/jumelages, Sud-Sud.', 'Enjeu : passer de l’assistanat au partenariat équitable.'],
    lexicon: [{ term: 'Coopération multilatérale', def: 'Aide ou partenariat mis en œuvre par l’intermédiaire d’organisations internationales regroupant plusieurs pays.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-08-europe-localisation',
    part: 'Partie 3 : L’Europe',
    chapter: 'Chapitre 8 : L’Europe',
    title: 'Étude de situation : localisation et carte',
    description: 'Localisation de l’Europe (péninsule de l’Eurasie, ~10 millions de km², environ 45 États), mers et océans bordiers et grands ensembles régionaux (Ouest, Nord, Sud, Est).',
    duration: '1 h',
    tags: ['Europe', 'Localisation', 'Péninsule', 'Eurasie'],
    objectives: ['Situer l’Europe dans l’hémisphère Nord et tracer ses limites avec l’Asie (Oural, Caucase).', 'Identifier ses mers bordières (Méditerranée, mer du Nord, Baltique, mer Noire) et ses grandes régions.'],
    prerequisites: ['Connaître les continents et océans (6ème).'],
    sections: [
      { id: 'sec-1', title: '1. Une péninsule de l’Eurasie', paragraphs: ['Située entièrement dans l’hémisphère Nord (des latitudes tempérées jusqu’au cercle polaire arctique), l’Europe couvre environ 10,2 millions de km² et compte près de 45 États. Elle forme la partie occidentale du continent eurasiatique, séparée de l’Asie par les monts Oural, le fleuve Oural, la mer Caspienne et le Caucase.'] },
      { id: 'sec-2', title: '2. Des côtes très découpées et de grandes régions', paragraphs: ['Bordée par l’océan Arctique au Nord, l’océan Atlantique à l’Ouest et la mer Méditerranée au Sud (qui la sépare de l’Afrique au détroit de Gibraltar), l’Europe compte de nombreuses péninsules (Scandinavie, Ibérie, Italie, Balkans) et îles (Grande-Bretagne, Irlande, Islande). On la divise souvent en Europe de l’Ouest, du Nord, du Sud et de l’Est.'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Malgré sa faible superficie (environ un tiers de celle de l’Afrique), l’Europe est considérée comme un continent à part entière pour des raisons historiques et géographiques.' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle chaîne de montagnes marque traditionnellement la limite Est de l’Europe avec l’Asie ?', options: ['Les Alpes', 'Les monts Oural', 'Les Pyrénées', 'L’Atlas'], correctIndex: 1, explanation: 'L’Oural sépare l’Europe de l’Asie en Russie.' },
      { id: 'q2', question: 'Quelle mer sépare l’Europe de l’Afrique au Sud ?', options: ['La mer Baltique', 'La mer Méditerranée', 'La mer du Nord', 'La mer Rouge'], correctIndex: 1, explanation: 'La Méditerranée sépare l’Europe méridionale de l’Afrique du Nord.' },
      { id: 'q3', question: 'Quelle est la superficie approximative de l’Europe ?', options: ['30 millions de km²', '10 millions de km²', '44 millions de km²', '2 millions de km²'], correctIndex: 1, explanation: 'L’Europe mesure environ 10,2 millions de km².' },
      { id: 'q4', question: 'Dans quel hémisphère se situe entièrement l’Europe ?', options: ['Hémisphère Sud', 'Hémisphère Nord', 'Zone équatoriale', 'Antarctique'], correctIndex: 1, explanation: 'Toute l’Europe est dans l’hémisphère Nord.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Limites', statement: 'Citer les limites maritimes de l’Europe au Nord, à l’Ouest et au Sud.', solution: 'Nord : océan Arctique ; Ouest : océan Atlantique ; Sud : mer Méditerranée et mer Noire.' },
      { id: 'ex2', title: 'Exercice 2 : Pays et capitales', statement: 'Citer 4 pays européens et leurs capitales.', solution: 'France (Paris), Allemagne (Berlin), Espagne (Madrid), Italie (Rome), Royaume-Uni (Londres).' },
      { id: 'ex3', title: 'Exercice 3 : Eurasie', statement: 'Pourquoi parle-t-on parfois d’« Eurasie » ?', solution: 'Parce que l’Europe et l’Asie forment une seule masse continentale continue.' }
    ],
    memo: ['Europe ≈ 10 millions km², hémisphère Nord, séparée de l’Asie par l’Oural et le Caucase.', 'Côtes découpées : Atlantique, Méditerranée, mer du Nord, Baltique.'],
    lexicon: [{ term: 'Péninsule', def: 'Terre entourée d’eau de trois côtés et reliée au continent par un isthme.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-09-europe-relief-climat',
    part: 'Partie 3 : L’Europe',
    chapter: 'Chapitre 9 : Relief et climat de l’Europe',
    title: 'Le relief et le climat',
    description: 'Grands ensembles de relief (Grande Plaine du Nord, vieux massifs, chaînes alpines récentes avec le mont Blanc 4 808 m), fleuves (Rhin, Danube, Volga) et climats tempérés (océanique, continental, méditerranéen, polaire).',
    duration: '1 h',
    tags: ['Relief européen', 'Alpes', 'Climat tempéré', 'Danube'],
    objectives: ['Localiser les grandes plaines, les vieux massifs et les jeunes montagnes (Alpes, Pyrénées, Carpates).', 'Distinguer les quatre grands climats européens (océanique, continental, méditerranéen, subpolaire).'],
    prerequisites: ['Localisation de l’Europe.'],
    sections: [
      { id: 'sec-1', title: '1. Trois grands types de relief', paragraphs: ['1) La Grande Plaine européenne (de la France jusqu’en Russie) est très fertile et propice aux villes et transports. 2) Des massifs anciens usés au centre et au Nord (Massif central, Vosges, monts Scandinaves). 3) Des chaînes jeunes et élevées au Sud : Pyrénées, Alpes (mont Blanc, 4 808 m), Apennins, Carpates et Caucase (Elbrouz, 5 642 m).'] },
      { id: 'sec-2', title: '2. Des climats majoritairement tempérés', paragraphs: ['Grâce aux vents d’Ouest venus de l’Atlantique (et au courant chaud du Gulf Stream), l’Europe bénéficie de climats tempérés favorables : climat océanique doux et pluvieux à l’Ouest ; climat continental aux hivers froids et étés chauds à l’Est ; climat méditerranéen chaud et sec en été au Sud ; climat polaire/montagnard au grand Nord et en altitude.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel type de relief couvre une immense bande du Nord de la France à la Russie ?', options: ['Un désert de dunes', 'La Grande Plaine européenne', 'La cordillère des Andes', 'Le Rift'], correctIndex: 1, explanation: 'La Grande Plaine européenne facilite l’agriculture et les transports.' },
      { id: 'q2', question: 'Quel climat règne sur la façade atlantique de l’Europe (France Ouest, Royaume-Uni) ?', options: ['Océanique (doux et humide)', 'Désertique', 'Équatorial', 'Polaires'], correctIndex: 0, explanation: 'L’océan Atlantique modère les températures et apporte des pluies régulières.' },
      { id: 'q3', question: 'Quel est le fleuve le plus long d’Europe (traversant la Russie) ?', options: ['La Volga', 'La Seine', 'Le Rhin', 'Le Tibre'], correctIndex: 0, explanation: 'La Volga (~3 530 km) est le plus long fleuve d’Europe (suivie du Danube).' },
      { id: 'q4', question: 'Quelle grande chaîne de montagnes se trouve au Sud de l’Europe centrale ?', options: ['Les Alpes', 'L’Oural', 'L’Himalaya', 'Les Rocheuses'], correctIndex: 0, explanation: 'Les Alpes culminent au mont Blanc (4 808 m).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Climats européens', statement: 'Comparer climat océanique et climat méditerranéen en été.', solution: 'Océanique : été doux et parfois pluvieux. Méditerranéen : été chaud et sec.' },
      { id: 'ex2', title: 'Exercice 2 : Fleuves', statement: 'Citer deux grands fleuves navigables d’Europe occidentale ou centrale.', solution: 'Le Rhin et le Danube (très utilisés pour le transport fluvial).' },
      { id: 'ex3', title: 'Exercice 3 : Avantage agricole', statement: 'Pourquoi l’Europe possède-t-elle une agriculture très productive ?', solution: 'Grâce à ses vastes plaines fertiles, à l’absence de désert et à des climats tempérés bien arrosés.' }
    ],
    memo: ['Relief : Grande Plaine du Nord + massifs anciens + chaînes jeunes au Sud (Alpes, Pyrénées).', 'Climats : océanique (Ouest), continental (Est), méditerranéen (Sud), froid (Nord).'],
    lexicon: [{ term: 'Climat océanique', def: 'Climat tempéré aux hivers doux, étés frais et pluies régulières sous l’influence de l’océan.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-10-europe-population',
    part: 'Partie 3 : L’Europe',
    chapter: 'Chapitre 10 : Population de l’Europe',
    title: 'La population',
    description: 'Foyer dense de peuplement (~745 millions d’habitants), très forte urbanisation (> 75 %), vieillissement démographique (faible natalité, longue espérance de vie) et migrations.',
    duration: '1 h',
    tags: ['Population européenne', 'Vieillissement', 'Urbanisation', 'Mégalopole'],
    objectives: ['Décrire la répartition et la forte urbanisation de la population européenne.', 'Expliquer le vieillissement démographique européen (contraste avec la jeunesse africaine) et ses conséquences.'],
    prerequisites: ['Notion de pyramide des âges (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Une population nombreuse, dense et très urbaine', paragraphs: ['L’Europe compte environ 745 millions d’habitants, concentrés surtout dans les plaines industrielles et urbaines (notamment la dorsale européenne de Londres à Milan). Plus de 75 % des Européens vivent en ville (Paris, Londres, Madrid, Berlin, Rome).'] },
      { id: 'sec-2', title: '2. Le vieillissement démographique', paragraphs: ['À l’inverse de l’Afrique, la natalité européenne est très faible (environ 1,4 à 1,5 enfant par femme) et l’espérance de vie dépasse 80 ans. La pyramide des âges a une base étroite et un sommet large : la population vieillit et risque de diminuer sans l’apport de l’immigration.'] },
      { id: 'sec-3', title: '3. Conséquences économiques et sociales', paragraphs: ['Le vieillissement pose des défis pour le financement des retraites, des soins de santé et le renouvellement de la main-d’œuvre.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel phénomène démographique majeur caractérise aujourd’hui l’Europe ?', options: ['Une explosion des naissances', 'Le vieillissement de la population dû à une faible natalité', 'Une espérance de vie de 45 ans', 'L’absence de villes'], correctIndex: 1, explanation: 'Peu de naissances + longue espérance de vie = population vieillissante.' },
      { id: 'q2', question: 'Quelle proportion d’Européens vit environ en ville ?', options: ['20 %', '45 %', 'Plus de 75 %', '5 %'], correctIndex: 2, explanation: 'L’Europe est un continent très urbanisé.' },
      { id: 'q3', question: 'Quel axe urbain et industriel concentre les plus fortes densités d’Europe ?', options: ['De Londres à Milan (via le Benelux et le Rhin)', 'Le Nord de la Scandinavie', 'L’Oural', 'L’Islande'], correctIndex: 0, explanation: 'La dorsale européenne concentre métropoles, ports et industries.' },
      { id: 'q4', question: 'Quelle conséquence entraîne le vieillissement en Europe ?', options: ['Un besoin accru de main-d’œuvre et de financement des retraites', 'La fermeture des hôpitaux', 'Un excès de jeunes travailleurs', 'Aucune'], correctIndex: 0, explanation: 'Moins d’actifs doivent financer plus de retraités.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Afrique vs Europe', statement: 'Comparer en deux lignes la pyramide des âges du Sénégal et celle d’un pays européen.', solution: 'Sénégal : base très large et sommet effilé (population très jeune). Europe : base étroite et sommet large (population vieillissante).' },
      { id: 'ex2', title: 'Exercice 2 : Métropoles', statement: 'Citer 3 grandes métropoles européennes.', solution: 'Londres, Paris, Berlin, Madrid, Rome.' },
      { id: 'ex3', title: 'Exercice 3 : Rôle de l’immigration', statement: 'Pourquoi certains secteurs économiques européens font-ils appel à une main-d’œuvre immigrée ?', solution: 'Pour compenser le vieillissement et le manque de travailleurs dans certains métiers.' }
    ],
    memo: ['~745 millions d’hab., > 75 % urbains.', 'Faible natalité + espérance de vie > 80 ans = vieillissement démographique.'],
    lexicon: [{ term: 'Vieillissement démographique', def: 'Augmentation de la proportion de personnes âgées dans la population totale d’un pays.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-11-europe-integration',
    part: 'Partie 3 : L’Europe',
    chapter: 'Chapitre 11 : L’intégration européenne',
    title: 'Les problèmes d’intégration',
    description: 'Construction de l’Union européenne (de 6 pays en 1957 à 27 États aujourd’hui, euro, espace Schengen) et défis actuels (Brexit, écarts économiques Ouest/Est, crise migratoire, souveraineté).',
    duration: '1 h',
    tags: ['Union européenne', 'Euro', 'Schengen', 'Brexit'],
    objectives: ['Retracer les grandes étapes de la construction européenne (1957, Maastricht 1992, 27 États).', 'Identifier les difficultés politiques, économiques et sociales de l’intégration européenne.'],
    prerequisites: ['Connaître la notion d’intégration régionale.'],
    sections: [
      { id: 'sec-1', title: '1. De la CEE (1957) à l’Union européenne (27 États)', paragraphs: ['Pour garantir la paix après 1945, six pays (France, Allemagne, Italie, Belgique, Pays-Bas, Luxembourg) fondent la CEE en 1957 (traité de Rome). Devenue Union européenne (traité de Maastricht, 1992), elle regroupe aujourd’hui 27 États membres (après le retrait du Royaume-Uni — Brexit — en 2020), avec un marché unique, une monnaie commune pour 20 pays (l’euro) et un espace de libre circulation (Schengen).'] },
      { id: 'sec-2', title: '2. Les difficultés et limites de l’intégration', paragraphs: ['L’UE rencontre plusieurs obstacles : l’hétérogénéité économique entre pays riches de l’Ouest et pays d’Europe centrale/orientale ; la montée des courants nationalistes/eurosceptiques (illustrée par le Brexit) ; les désaccords sur l’accueil des migrants et sur la politique étrangère ou de défense commune.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Combien d’États membres compte aujourd’hui l’Union européenne ?', options: ['6', '15', '27', '54'], correctIndex: 2, explanation: 'L’UE compte 27 États depuis le départ du Royaume-Uni en 2020.' },
      { id: 'q2', question: 'Comment appelle-t-on la sortie du Royaume-Uni de l’Union européenne ?', options: ['Schengen', 'Le Brexit', 'Maastricht', 'L’Oural'], correctIndex: 1, explanation: 'Brexit = British Exit.' },
      { id: 'q3', question: 'Quelle monnaie commune utilisent 20 pays de l’Union européenne ?', options: ['Le dollar', 'L’euro (€)', 'La livre sterling', 'Le franc CFA'], correctIndex: 1, explanation: 'La zone euro partage la monnaie unique euro.' },
      { id: 'q4', question: 'Quel est un obstacle majeur au fonctionnement de l’UE à 27 ?', options: ['Les désaccords politiques entre États et les écarts de richesse', 'L’absence de routes', 'L’absence d’écoles', 'Une seule langue imposée'], correctIndex: 0, explanation: 'Prendre des décisions unanimes à 27 États aux intérêts parfois divergents est complexe.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Objectif initial', statement: 'Quel était l’objectif politique premier de la construction européenne après 1945 ?', solution: 'Assurer une paix durable en Europe (notamment entre la France et l’Allemagne) par la solidarité économique.' },
      { id: 'ex2', title: 'Exercice 2 : Schengen et Euro', statement: 'Distinguer l’espace Schengen et la zone euro.', solution: 'Schengen = libre circulation des personnes sans contrôle aux frontières intérieures ; zone euro = pays utilisant la monnaie euro.' },
      { id: 'ex3', title: 'Exercice 3 : Comparer avec l’Afrique de l’Ouest', statement: 'Quel point commun existe entre l’UEMOA/CEDEAO et l’Union européenne ?', solution: 'La volonté de créer un grand marché commun, une libre circulation et une coopération pacifique entre États voisins.' }
    ],
    memo: ['1957 (6 pays, CEE) → 1992 (Maastricht, UE) → 27 États (Brexit 2020), Euro, Schengen.', 'Défis : écarts économiques, euroscepticisme, gestion migratoire, décisions à 27.'],
    lexicon: [{ term: 'Brexit', def: 'Retrait du Royaume-Uni de l’Union européenne effectif en 2020.' }]
  })
];
