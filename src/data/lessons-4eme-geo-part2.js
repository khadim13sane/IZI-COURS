function buildGeo4Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '4eme', subjectId: 'geographie', series: 'Tronc commun',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/geographie', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_4EME_GEO_PART2 = [
  buildGeo4Lesson({
    id: '4eme-geo-12-amerique-localisation',
    part: 'Partie 4 : L’Amérique',
    chapter: 'Chapitre 12 : L’Amérique',
    title: 'Étude de situation : localisation et carte',
    description: 'Continent immense étiré du pôle Nord au cap Horn (~42 millions de km², 35 États) entre océans Pacifique et Atlantique, divisé en Amérique du Nord, centrale/Caraïbes et du Sud.',
    duration: '1 h',
    tags: ['Amérique', 'Localisation', 'Canal de Panama', 'Trois Amériques'],
    objectives: ['Localiser le continent américain entre Pacifique et Atlantique.', 'Distinguer Amérique du Nord, Amérique centrale/Caraïbes et Amérique du Sud.'],
    prerequisites: ['Connaître les océans et les hémisphères.'],
    sections: [
      { id: 'sec-1', title: '1. Un continent très étiré en latitude', paragraphs: ['Couvrant environ 42 millions de km² (35 États), l’Amérique s’étend sur près de 15 000 km du Nord (océan Arctique) au Sud (cap Horn / Terre de Feu), ce qui en fait le continent le plus étiré du globe en latitude. Elle est bordée à l’Ouest par l’océan Pacifique et à l’Est par l’océan Atlantique, face à l’Afrique et à l’Europe.'] },
      { id: 'sec-2', title: '2. Trois grands ensembles et le canal de Panama', paragraphs: ['On distingue trois ensembles géographiques : l’Amérique du Nord (Canada, États-Unis, Mexique), l’Amérique centrale et les Caraïbes (isthme et îles), et l’Amérique du Sud (Brésil, Argentine, Pérou, Colombie…). Percé en 1914 à travers l’isthme de Panama, le canal de Panama relie directement l’Atlantique au Pacifique.'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Ne confonds pas le découpage géographique (Amérique du Nord, centrale, du Sud) avec le découpage culturel (Amérique anglo-saxonne au Nord vs Amérique latine du Mexique à l’Argentine).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Quels deux grands océans bordent le continent américain à l’Est et à l’Ouest ?', options: ['Atlantique à l’Est et Pacifique à l’Ouest', 'Indien et Arctique', 'Méditerranée et mer Rouge', 'Baltique et mer Noire'], correctIndex: 0, explanation: 'L’Atlantique baigne la côte Est et le Pacifique la côte Ouest.' },
      { id: 'q2', question: 'Quel ouvrage artificiel permet aux navires de passer directement de l’Atlantique au Pacifique ?', options: ['Le canal de Suez', 'Le canal de Panama', 'Le détroit de Gibraltar', 'Le barrage de Diama'], correctIndex: 1, explanation: 'Le canal de Panama traverse l’isthme d’Amérique centrale.' },
      { id: 'q3', question: 'Quelle est la superficie approximative du continent américain ?', options: ['10 millions de km²', '42 millions de km²', '8 millions de km²', '150 millions de km²'], correctIndex: 1, explanation: 'L’Amérique couvre environ 42 millions de km².' },
      { id: 'q4', question: 'Lequel de ces pays se situe en Amérique du Sud ?', options: ['Le Brésil', 'Le Canada', 'Le Mexique', 'Haïti'], correctIndex: 0, explanation: 'Le Brésil occupe presque la moitié de l’Amérique du Sud.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Trois ensembles', statement: 'Citer deux pays d’Amérique du Nord et deux pays d’Amérique du Sud.', solution: 'Nord : Canada, États-Unis (ou Mexique). Sud : Brésil, Argentine (ou Pérou, Colombie).' },
      { id: 'ex2', title: 'Exercice 2 : Intérêt du canal de Panama', statement: 'Pourquoi le canal de Panama est-il stratégique pour le commerce mondial ?', solution: 'Il évite aux navires de contourner toute l’Amérique du Sud par le cap Horn.' },
      { id: 'ex3', title: 'Exercice 3 : Amérique latine vs anglo-saxonne', statement: 'Quelle distinction culturelle ajoute-t-on souvent entre le Nord (USA/Canada) et le Sud du continent ?', solution: 'Amérique anglo-saxonne (anglais/français au Canada) au Nord, et Amérique latine (espagnol/portugais/français) du Mexique à l’Argentine.' }
    ],
    memo: ['42 millions km², 35 États, étirée du Nord au Sud entre Pacifique et Atlantique.', 'Canal de Panama (1914) relie Atlantique et Pacifique.'],
    lexicon: [{ term: 'Isthme', def: 'Bande de terre étroite entre deux mers reliant deux grandes masses continentales (isthme de Panama).' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-13-amerique-unites-naturelles',
    part: 'Partie 4 : L’Amérique',
    chapter: 'Chapitre 13 : Milieux naturels de l’Amérique',
    title: 'Les unités naturelles',
    description: 'Grands ensembles méridiens du relief (Cordillères des Rocheuses et des Andes à l’Ouest, plaines centrales, vieux boucliers à l’Est), fleuves géants (Amazone, Mississippi) et tous les climats de la Terre.',
    duration: '1 h',
    tags: ['Rocheuses', 'Andes', 'Amazone', 'Mississippi'],
    objectives: ['Décrire l’organisation Nord-Sud du relief américain (hautes montagnes à l’Ouest, plaines au centre, vieux plateaux à l’Est).', 'Localiser les deux fleuves géants (Amazone et Mississippi) et la variété des climats.'],
    prerequisites: ['Localisation de l’Amérique.'],
    sections: [
      { id: 'sec-1', title: '1. Un relief disposé en bandes Nord-Sud', paragraphs: ['À l’Ouest s’étend une immense barrière de hautes montagnes jeunes et volcaniques : les montagnes Rocheuses (Nord) et la cordillère des Andes (Sud, culminant à l’Aconcagua à 6 962 m). Au centre s’étendent d’immenses plaines (Grandes Plaines, Amazonie, Pampa) ; à l’Est se trouvent de vieux plateaux (Bouclier canadien, Appalaches, plateau brésilien).'] },
      { id: 'sec-2', title: '2. Tous les climats du globe et fleuves géants', paragraphs: ['Par son étirement en latitude, l’Amérique possède tous les climats : polaire au Grand Nord canadien, tempérés aux États-Unis et en Argentine, désertiques (Atacama, Arizona) et équatorial humide en Amazonie (plus grande forêt tropicale du monde, traversée par le fleuve Amazone au débit record). Au Nord coule le Mississippi-Missouri.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Où se situent les plus hautes chaînes de montagnes d’Amérique (Rocheuses et Andes) ?', options: ['À l’Ouest du continent', 'À l’Est', 'Au centre de l’Amazonie', 'Uniquement dans les îles'], correctIndex: 0, explanation: 'Rocheuses et Andes longent toute la façade pacifique à l’Ouest.' },
      { id: 'q2', question: 'Quel est le fleuve au plus puissant débit du monde, traversant la plus grande forêt équatoriale ?', options: ['Le Mississippi', 'L’Amazone', 'Le Saint-Laurent', 'Le Paraná'], correctIndex: 1, explanation: 'L’Amazone traverse le Brésil et possède le plus grand débit et bassin du monde.' },
      { id: 'q3', question: 'Quel grand fleuve draine les plaines centrales des États-Unis ?', options: ['Le Mississippi', 'L’Amazone', 'L’Orénoque', 'Le Nil'], correctIndex: 0, explanation: 'Le Mississippi se jette dans le golfe du Mexique.' },
      { id: 'q4', question: 'Pourquoi l’Amérique connaît-elle tous les types de climats ?', options: ['Parce qu’elle s’étire sur presque toutes les latitudes, de l’Arctique à l’Antarctique', 'Parce qu’elle est très petite', 'À cause du canal de Panama', 'Parce qu’elle n’a pas de montagnes'], correctIndex: 0, explanation: 'Son extension du cercle polaire au cap Horn couvre toutes les zones climatiques.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Coupe Ouest → Est', statement: 'Citer dans l’ordre les 3 grandes bandes de relief d’Amérique du Nord d’Ouest en Est.', solution: 'Montagnes Rocheuses (Ouest) → Grandes Plaines centrales (Mississippi) → Appalaches et Bouclier canadien (Est).' },
      { id: 'ex2', title: 'Exercice 2 : Forêt amazonienne', statement: 'Pourquoi l’Amazonie est-elle cruciale pour l’équilibre climatique mondial ?', solution: 'Parce qu’elle abrite une biodiversité exceptionnelle et stocke d’immenses quantités de carbone.' },
      { id: 'ex3', title: 'Exercice 3 : Point culminant', statement: 'Quelle est la plus haute montagne des Amériques ?', solution: 'L’Aconcagua (6 962 m) dans la cordillère des Andes.' }
    ],
    memo: ['Relief Ouest → Est : Rocheuses/Andes → Plaines centrales → Appalaches/Boucliers.', 'Fleuves géants : Amazone (Sud) et Mississippi (Nord) ; tous les climats.'],
    lexicon: [{ term: 'Cordillère', def: 'Chaîne de montagnes longue, étroite et très élevée (cordillère des Andes).' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-14-amerique-peuples',
    part: 'Partie 4 : L’Amérique',
    chapter: 'Chapitre 14 : Diversité des peuples en Amérique',
    title: 'La diversité des peuples',
    description: 'Une population d’environ 1 milliard d’habitants issue d’un grand brassage : Amérindiens autochtones, descendants d’Européens, Afro-Américains issus de la traite, métis et apports asiatiques récents.',
    duration: '1 h',
    tags: ['Peuplement Amérique', 'Métissage', 'Afro-Américains', 'Langues'],
    objectives: ['Identifier les quatre grandes composantes historiques du peuplement américain.', 'Expliquer l’origine du métissage culturel et linguistique en Amérique latine et aux Caraïbes.'],
    prerequisites: ['Connaître la conquête du XVIe siècle et la traite négrière.'],
    sections: [
      { id: 'sec-1', title: '1. Un peuplement issu de quatre grands apports', paragraphs: ['L’Amérique compte aujourd’hui plus d’un milliard d’habitants très métissés : 1) Les peuples autochtones amérindiens (encore nombreux au Pérou, Bolivie, Mexique, Guatemala) ; 2) Les descendants de colons et immigrants européens ; 3) Les Afro-Américains descendants des captifs africains (Brésil, Caraïbes, États-Unis) ; 4) Des populations asiatiques plus récentes.'] },
      { id: 'sec-2', title: '2. Langues et religions', paragraphs: ['On parle principalement anglais au Nord (et français au Québec), espagnol et portugais (Brésil) en Amérique latine, ainsi que de nombreuses langues amérindiennes (quechua, guarani) et créoles (Haïti).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle langue officielle parle-t-on au Brésil ?', options: ['L’espagnol', 'Le portugais', 'L’anglais', 'Le français'], correctIndex: 1, explanation: 'Ancienne colonie portugaise, le Brésil est le plus grand pays lusophone.' },
      { id: 'q2', question: 'Comment se nomment les premiers habitants de l’Amérique avant 1492 ?', options: ['Les Amérindiens (peuples autochtones)', 'Les Bantous', 'Les Celtes', 'Les Mongols'], correctIndex: 0, explanation: 'Les Amérindiens peuplaient le continent bien avant 1492.' },
      { id: 'q3', question: 'Dans quelle région d’Amérique le métissage entre Amérindiens, Européens et Africains est-il le plus marqué ?', options: ['En Amérique latine et aux Caraïbes', 'Au Pôle Nord', 'En Islande', 'Uniquement en Alaska'], correctIndex: 0, explanation: 'Brésil, Mexique et Caraïbes illustrent un profond métissage.' },
      { id: 'q4', question: 'Quelle langue est parlée avec l’anglais comme langue officielle au Canada ?', options: ['Le français', 'Le portugais', 'L’arabe', 'L’allemand'], correctIndex: 0, explanation: 'Le Canada est officiellement bilingue (anglais et français, majoritaire au Québec).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Origines', statement: 'Citer les 3 principales origines historiques du peuplement du Brésil.', solution: 'Amérindiens autochtones, colons/immigrants européens (Portugais...) et Africains déportés lors de la traite.' },
      { id: 'ex2', title: 'Exercice 2 : Langues', statement: 'Associer États-Unis, Mexique, Brésil à leur langue principale.', solution: 'États-Unis → anglais ; Mexique → espagnol ; Brésil → portugais.' },
      { id: 'ex3', title: 'Exercice 3 : Créoles', statement: 'Que sont les langues créoles dans les Caraïbes (ex. : Haïti) ?', solution: 'Des langues originales nées du contact entre langues européennes (français, anglais) et langues africaines/amérindiennes.' }
    ],
    memo: ['> 1 milliard d’habitants : Amérindiens + Européens + Afro-Américains + Asiatiques.', 'Anglo-saxonne au Nord (anglais/français) ; Latine au Sud (espagnol, portugais, créole).'],
    lexicon: [{ term: 'Métissage', def: 'Mélange biologique et culturel entre populations d’origines différentes.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-15-amerique-disparites',
    part: 'Partie 4 : L’Amérique',
    chapter: 'Chapitre 15 : Disparités économiques en Amérique',
    title: 'Les disparités économiques et sociales',
    description: 'Contraste majeur entre l’Amérique du Nord développée (États-Unis 1re puissance économique mondiale, Canada) et l’Amérique latine/Caraïbes (pays émergents comme Brésil/Mexique mais fortes inégalités sociales et bidonvilles/favelas).',
    duration: '1 h',
    tags: ['États-Unis', 'Brésil', 'Inégalités', 'Favelas'],
    objectives: ['Opposer le niveau de développement de l’Amérique du Nord à celui de l’Amérique latine.', 'Expliquer les fortes inégalités sociales internes (y compris dans les grands pays émergents comme le Brésil).'],
    prerequisites: ['Notion de développement et d’IDH.'],
    sections: [
      { id: 'sec-1', title: '1. Amérique du Nord : richesse et puissance technologique', paragraphs: ['Les États-Unis et le Canada figurent parmi les pays les plus riches du monde (IDH très élevé, agriculture ultra-productives, hautes technologies de la Silicon Valley, finance mondiale à New York). Toutefois, des poches de pauvreté existent aussi dans les grandes villes américaines.'] },
      { id: 'sec-2', title: '2. Amérique latine : entre émergence et fortes inégalités', paragraphs: ['Des géants comme le Brésil ou le Mexique sont des puissances industrielles et agricoles émergentes, mais l’Amérique latine reste marquée par de profondes inégalités de revenus (favelas face aux quartiers luxueux), le poids de la dette et une forte pauvreté dans certains pays d’Amérique centrale et des Andes (Haïti, Bolivie).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quels deux pays forment le pôle le plus riche et industrialisé du continent américain ?', options: ['États-Unis et Canada', 'Haïti et Bolivie', 'Mexique et Pérou', 'Cuba et Chili'], correctIndex: 0, explanation: 'L’Amérique du Nord (USA et Canada) concentre la plus grande richesse du continent.' },
      { id: 'q2', question: 'Comment appelle-t-on les grands quartiers d’habitat précaire au Brésil ?', options: ['Les favelas', 'Les loumas', 'Les ksour', 'Les banlieues pavillonnaires'], correctIndex: 0, explanation: 'Les favelas illustrent les contrastes sociaux urbains au Brésil.' },
      { id: 'q3', question: 'Comment qualifie-t-on aujourd’hui l’économie du Brésil ou du Mexique ?', options: ['Économies émergentes (industrialisation rapide mais inégalités fortes)', 'Économies sans industrie', 'Économies uniquement pastorales', 'Économies polaires'], correctIndex: 0, explanation: 'Ce sont de grands pays émergents.' },
      { id: 'q4', question: 'Quel pays des Caraïbes connaît l’un des niveaux de pauvreté les plus élevés du continent ?', options: ['Haïti', 'Le Canada', 'Les États-Unis', 'L’Uruguay'], correctIndex: 0, explanation: 'Haïti cumule difficultés économiques, instabilité et catastrophes naturelles.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Contraste Nord / Sud', statement: 'Citer deux différences économiques entre les États-Unis et un pays andin comme la Bolivie.', solution: 'PIB par habitant et IDH beaucoup plus élevés aux États-Unis ; maîtrise des hautes technologies et de la finance mondiale aux USA.' },
      { id: 'ex2', title: 'Exercice 2 : Inégalités internes', statement: 'Pourquoi le Brésil est-il à la fois un pays puissant et un pays très inégalitaire ?', solution: 'Il possède de grandes usines, l’aéronautique et une agriculture géante, mais une minorité concentre les terres et les revenus face à des millions d’habitants en favelas.' },
      { id: 'ex3', title: 'Exercice 3 : Ressources', statement: 'Citer une ressource agricole ou industrielle qui fait la force des États-Unis.', solution: 'Informatique/numérique (Silicon Valley), aéronautique, ou céréales (maïs, soja, blé).' }
    ],
    memo: ['Nord riche (USA 1re puissance, Canada) vs Sud en développement/émergent (Brésil, Mexique) avec de fortes inégalités (favelas).'],
    lexicon: [{ term: 'Pays émergent', def: 'Pays en développement connaissant une industrialisation et une croissance économique rapides.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-16-amerique-integration',
    part: 'Partie 4 : L’Amérique',
    chapter: 'Chapitre 16 : L’intégration en Amérique',
    title: 'Les problèmes d’intégration',
    description: 'Organisations régionales américaines (ACEUM/ALENA en Amérique du Nord, Mercosur en Amérique du Sud, Communauté andine, CARICOM) et difficultés liées au poids écrasant des États-Unis et aux divergences politiques.',
    duration: '1 h',
    tags: ['ALENA / ACEUM', 'Mercosur', 'CARICOM', 'Intégration'],
    objectives: ['Connaître les principales organisations régionales d’Amérique (ACEUM/ALENA, Mercosur, CARICOM).', 'Expliquer pourquoi l’intégration à l’échelle de tout le continent reste difficile.'],
    prerequisites: ['Disparités économiques en Amérique.'],
    sections: [
      { id: 'sec-1', title: '1. Des organisations sous-régionales distinctes', paragraphs: ['En Amérique du Nord, les États-Unis, le Canada et le Mexique sont liés par l’accord de libre-échange ACEUM (qui a succédé à l’ALENA de 1994). En Amérique du Sud, le Mercosur (1991 : Brésil, Argentine, Uruguay, Paraguay) vise un marché commun, aux côtés de la Communauté andine et de la CARICOM dans les Caraïbes.'] },
      { id: 'sec-2', title: '2. Les obstacles à l’intégration', paragraphs: ['L’intégration souffre de l’asymétrie énorme entre la superpuissance américaine et ses voisins (le projet panaméricain ZLEA a échoué), des rivalités économiques entre le Brésil et l’Argentine dans le Mercosur, des changements politiques brusques et de l’insuffisance des voies de transport à travers les Andes et l’Amazonie.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quels trois pays forment l’espace nord-américain ACEUM (ex-ALENA) ?', options: ['États-Unis, Canada, Mexique', 'Brésil, Argentine, Chili', 'France, Espagne, Portugal', 'Cuba, Haïti, Pérou'], correctIndex: 0, explanation: 'L’accord unit les trois grands États d’Amérique du Nord.' },
      { id: 'q2', question: 'Quel ensemble regroupe principalement le Brésil, l’Argentine, l’Uruguay et le Paraguay ?', options: ['Le Mercosur', 'L’UEMOA', 'L’UE', 'L’ASEAN'], correctIndex: 0, explanation: 'Le Mercosur (Marché commun du Sud) fut fondé en 1991.' },
      { id: 'q3', question: 'Quel obstacle physique gêne les échanges terrestres en Amérique du Sud ?', options: ['La cordillère des Andes et la forêt amazonienne', 'Le canal de Suez', 'Les Alpes', 'Le Sahara'], correctIndex: 0, explanation: 'Franchir les Andes et l’Amazonie coûte très cher en infrastructures.' },
      { id: 'q4', question: 'Pourquoi les pays d’Amérique latine craignent-ils parfois un libre-échange total avec les États-Unis ?', options: ['Par peur que l’industrie et l’agriculture américaines écrasent leurs entreprises locales', 'Parce que les États-Unis n’ont pas d’usines', 'Par manque d’océan', 'Pour aucune raison'], correctIndex: 0, explanation: 'L’écart de puissance économique déséquilibrerait la concurrence.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Sigles', statement: 'Associer ALENA/ACEUM, Mercosur, CARICOM à leur zone géographique.', solution: 'ALENA/ACEUM : Amérique du Nord ; Mercosur : Amérique du Sud ; CARICOM : Caraïbes.' },
      { id: 'ex2', title: 'Exercice 2 : Asymétrie', statement: 'Quel problème pose la présence d’un géant comme les États-Unis dans l’ALENA/ACEUM pour le Mexique ?', solution: 'La dépendance commerciale et industrielle du Mexique vis-à-vis des usines et capitaux américains.' },
      { id: 'ex3', title: 'Exercice 3 : Freins physiques', statement: 'Citer deux barrières naturelles en Amérique du Sud.', solution: 'La cordillère des Andes et la forêt dense amazonienne.' }
    ],
    memo: ['Nord : ACEUM (ex-ALENA) ; Sud : Mercosur (Brésil, Argentine...) ; Caraïbes : CARICOM.', 'Freins : asymétrie avec les USA, barrières naturelles (Andes/Amazonie), divergences politiques.'],
    lexicon: [{ term: 'Asymétrie', def: 'Déséquilibre important de taille ou de puissance entre des pays partenaires.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-17-asie-localisation',
    part: 'Partie 5 : L’Asie',
    chapter: 'Chapitre 17 : L’Asie',
    title: 'Étude de situation : localisation et carte',
    description: 'Le plus vaste et le plus peuplé des continents (~44 millions de km², près de 50 États), ouvert sur trois océans (Arctique, Pacifique, Indien) et divisé en grandes sous-régions (Moyen-Orient, Asie centrale, Sud, Est, Sud-Est).',
    duration: '1 h',
    tags: ['Asie', 'Localisation', 'Sous-régions', '44 millions km²'],
    objectives: ['Localiser l’Asie et ses limites (Oural à l’Ouest, trois océans).', 'Identifier les grandes sous-régions et principaux pays d’Asie (Chine, Inde, Japon, Indonésie, Arabie saoudite).'],
    prerequisites: ['Connaître les limites de l’Europe à l’Est.'],
    sections: [
      { id: 'sec-1', title: '1. Un continent géant', paragraphs: ['Avec 44 millions de km² (près de 30 % des terres émergées), l’Asie est le plus vaste continent de la planète. Elle s’étend de l’équateur (Indonésie) jusqu’au cercle polaire (Sibérie) et est baignée par les océans Arctique au Nord, Pacifique à l’Est et Indien au Sud.'] },
      { id: 'sec-2', title: '2. Cinq grandes sous-régions', paragraphs: ['On distingue : l’Asie occidentale ou Moyen-Orient (Turquie, Arabie saoudite, Iran), l’Asie centrale (Kazakhstan...), l’Asie du Sud (Inde, Pakistan, Bangladesh), l’Asie de l’Est (Chine, Japon, Corées) et l’Asie du Sud-Est (Indonésie, Vietnam, Thaïlande).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel rang occupe l’Asie par sa superficie parmi les continents ?', options: ['1er (le plus vaste, ~44 millions de km²)', '2e après l’Afrique', '3e', 'Le plus petit'], correctIndex: 0, explanation: 'L’Asie est le plus grand continent du monde.' },
      { id: 'q2', question: 'Quels trois océans bordent l’Asie ?', options: ['Arctique, Pacifique, Indien', 'Atlantique, Pacifique, Indien', 'Arctique, Atlantique, Austral', 'Méditerranée, Rouge, Baltique'], correctIndex: 0, explanation: 'Arctique (Nord), Pacifique (Est), Indien (Sud).' },
      { id: 'q3', question: 'Dans quelle sous-région d’Asie se trouvent la Chine et le Japon ?', options: ['Asie de l’Est', 'Asie du Sud', 'Moyen-Orient', 'Asie centrale'], correctIndex: 0, explanation: 'Chine, Japon et Corées forment l’Asie de l’Est.' },
      { id: 'q4', question: 'Dans quelle sous-région se trouve l’Inde ?', options: ['Asie du Sud', 'Asie du Nord', 'Asie de l’Est', 'Moyen-Orient'], correctIndex: 0, explanation: 'L’Inde domine le sous-continent sud-asiatique.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Limites', statement: 'Qu’est-ce qui sépare l’Asie de l’Afrique et de l’Europe ?', solution: 'De l’Afrique : canal de Suez et mer Rouge. De l’Europe : monts Oural, mer Caspienne et Caucase.' },
      { id: 'ex2', title: 'Exercice 2 : Pays phares', statement: 'Citer un pays d’Asie occidentale, un d’Asie du Sud, un d’Asie de l’Est et un d’Asie du Sud-Est.', solution: 'Ouest : Arabie saoudite ; Sud : Inde ; Est : Chine (ou Japon) ; Sud-Est : Indonésie (ou Vietnam).' },
      { id: 'ex3', title: 'Exercice 3 : Archipels', statement: 'Citer deux grands pays insulaires d’Asie.', solution: 'Le Japon et l’Indonésie (ou les Philippines).' }
    ],
    memo: ['Asie = 44 millions km² (1er continent), baignée par Arctique, Pacifique et Indien.', '5 sous-régions : Ouest (Moyen-Orient), Centre, Sud (Inde), Est (Chine/Japon), Sud-Est (Indonésie).'],
    lexicon: [{ term: 'Sous-continent', def: 'Vaste région géographique d’un continent nettement individualisée (ex. : le sous-continent indien).' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-18-asie-contrastes',
    part: 'Partie 5 : L’Asie',
    chapter: 'Chapitre 18 : Contrastes naturels de l’Asie',
    title: 'Les contrastes naturels',
    description: 'Records du relief (Himalaya et mont Everest 8 848 m, plateau du Tibet, plaines alluviales fertiles), grands fleuves (Yangtsé, Gange, Mékong) et climats contrastés dominés par les moussons d’Asie.',
    duration: '2 h',
    tags: ['Himalaya', 'Everest', 'Moussons', 'Contrastes naturels'],
    objectives: ['Localiser les records physiques de l’Asie (Himalaya, Everest, plateau du Tibet, grandes plaines).', 'Expliquer le mécanisme de la mousson asiatique et ses effets (riziculture mais aussi inondations).'],
    prerequisites: ['Localisation de l’Asie.'],
    sections: [
      { id: 'sec-1', title: '1. Des reliefs extrêmes et de grands fleuves', paragraphs: ['L’Asie possède le toit du monde : la chaîne de l’Himalaya (mont Everest, 8 848 m) et le haut plateau du Tibet (> 4 000 m), entourés au Nord de plaines immenses (Sibérie) et à l’Est et au Sud de deltas et plaines alluviales très fertiles drainées par des fleuves géants : Yangtsé (Fleuve Bleu), Huang He, Gange, Indus, Mékong. Les îles de l’Est (Japon, Indonésie) appartiennent à la « ceinture de feu » volcanique et sismique du Pacifique.'] },
      { id: 'sec-2', title: '2. Des climats de tous les extrêmes et la mousson', paragraphs: ['On passe des déserts chauds d’Arabie et froids de Gobi à la toundra glaciale de Sibérie. Mais l’Asie du Sud et de l’Est est surtout rythmée par la mousson : en été, les vents venus de l’océan Indien et du Pacifique apportent des pluies diluviennes essentielles à la riziculture, mais causant parfois des inondations meurtrières (Bangladesh, Inde).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel est le point culminant du monde situé dans l’Himalaya ?', options: ['Le mont Everest (8 848 m)', 'Le Kilimandjaro', 'Le mont Blanc', 'L’Aconcagua'], correctIndex: 0, explanation: 'L’Everest culmine à 8 848 m entre le Népal et la Chine.' },
      { id: 'q2', question: 'Quel phénomène climatique apporte d’abondantes pluies d’été en Inde et en Asie du Sud-Est ?', options: ['La mousson', 'L’harmattan', 'Le blizzard polaire', 'La brise sèche'], correctIndex: 0, explanation: 'La mousson d’été venue de l’océan nourrit les rizières.' },
      { id: 'q3', question: 'Pourquoi le Japon et l’Indonésie connaissent-ils de fréquents séismes et éruptions volcaniques ?', options: ['Ils se situent sur la « ceinture de feu » du Pacifique', 'À cause de la mousson', 'Parce qu’ils sont très froids', 'À cause du désert de Gobi'], correctIndex: 0, explanation: 'La rencontre de plaques tectoniques y provoque un fort volcanisme et des séismes.' },
      { id: 'q4', question: 'Quel grand fleuve sacré traverse les plaines peuplées de l’Inde ?', options: ['Le Gange', 'Le Nil', 'Le Danube', 'Le Mississippi'], correctIndex: 0, explanation: 'Le Gange forme un immense delta fertile avec le Brahmapoutre au Bangladesh.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Double visage de la mousson', statement: 'Donner un effet positif et un risque de la mousson d’été en Asie.', solution: 'Positif : elle arrose les plaines et permet d’abondantes récoltes de riz. Risque : inondations, glissements de terrain et cyclones.' },
      { id: 'ex2', title: 'Exercice 2 : Records', statement: 'Citer la plus haute montagne et le plus haut plateau d’Asie.', solution: 'Montagne : mont Everest (8 848 m) dans l’Himalaya ; Plateau : plateau du Tibet.' },
      { id: 'ex3', title: 'Exercice 3 : Fleuves', statement: 'Citer deux grands fleuves d’Asie orientale ou méridionale.', solution: 'Le Yangtsé (Chine), le Gange (Inde) ou le Mékong (Asie du Sud-Est).' }
    ],
    memo: ['Himalaya (Everest 8 848 m) + Tibet ; Ceinture de feu (Japon, Indonésie) ; Fleuves (Yangtsé, Gange, Mékong).', 'Mousson d’été = vitalité du riz + risque d’inondations.'],
    lexicon: [{ term: 'Mousson', def: 'Système de vents saisonniers qui inversent leur direction entre hiver sec et été très pluvieux en Asie.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-19-asie-populations',
    part: 'Partie 5 : L’Asie',
    chapter: 'Chapitre 19 : Populations de l’Asie',
    title: 'Les populations de l’Asie',
    description: 'Premier foyer humain mondial (~4,7 milliards d’habitants, 60 % de l’humanité), géants démographiques (Inde et Chine > 1,4 Md chacun), contrastes de densités, mégapoles et diversité culturelle/religieuse.',
    duration: '2 h',
    tags: ['Asie', 'Chine', 'Inde', 'Mégapoles', 'Densités'],
    objectives: ['Expliquer pourquoi l’Asie concentre environ 60 % de la population mondiale.', 'Opposer les fourmilières humaines des plaines et deltas aux déserts humains (Sibérie, Tibet, Arabie).', 'Présenter la diversité culturelle et religieuse de l’Asie.'],
    prerequisites: ['Contrastes naturels de l’Asie.'],
    sections: [
      { id: 'sec-1', title: '1. Près de 60 % de l’humanité', paragraphs: ['L’Asie rassemble environ 4,7 milliards d’habitants, avec les deux géants mondiaux : l’Inde et la Chine (plus de 1,4 milliard d’habitants chacune !), suivis de l’Indonésie, du Pakistan, du Bangladesh et du Japon.'] },
      { id: 'sec-2', title: '2. Des contrastes de répartition spectaculaires', paragraphs: ['Les habitants s’entassent dans les plaines rizicoles et deltas bien arrosés d’Asie du Sud et de l’Est (densités > 500 à 1 000 hab./km²) et dans d’immenses mégapoles (Tokyo, Shanghai, Pékin, Delhi, Mumbai, Jakarta). À l’inverse, la Sibérie glaciale, le Tibet élevé et les déserts d’Arabie ou de Gobi sont presque vides.'] },
      { id: 'sec-3', title: '3. Mosaïque culturelle et transitions démographiques', paragraphs: ['L’Asie est le berceau des grandes religions du monde (hindouisme, bouddhisme, judaïsme, christianisme, islam). Tandis que le Japon et la Chine vieillissent rapidement, l’Inde et l’Asie du Sud restent encore jeunes.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Environ quelle part de la population mondiale vit en Asie ?', options: ['15 %', '30 %', '60 %', '90 %'], correctIndex: 2, explanation: 'Environ 4,7 milliards sur ~8 milliards d’habitants vivent en Asie.' },
      { id: 'q2', question: 'Quels deux pays dépassent chacun 1,4 milliard d’habitants ?', options: ['Inde et Chine', 'Japon et Corée', 'Indonésie et Vietnam', 'Iran et Turquie'], correctIndex: 0, explanation: 'L’Inde et la Chine comptent chacune plus de 1,4 milliard d’habitants.' },
      { id: 'q3', question: 'Pourquoi les plaines de Chine orientale et du Gange sont-elles si densément peuplées ?', options: ['Grâce à des sols alluviaux fertiles et à une riziculture intensive nourrissant beaucoup de monde', 'À cause du froid', 'À cause du désert', 'Par manque d’eau'], correctIndex: 0, explanation: 'La riziculture irriguée permet plusieurs récoltes par an.' },
      { id: 'q4', question: 'Citer une région asiatique presque vide d’habitants :', options: ['La Sibérie (et le Tibet, les déserts d’Arabie/Gobi)', 'Le delta du Gange', 'L’île de Java', 'La région de Tokyo'], correctIndex: 0, explanation: 'Le froid extrême, l’altitude ou l’aridité limitent le peuplement.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Mégapoles asiatiques', statement: 'Citer 4 très grandes villes (mégapoles) d’Asie et leur pays.', solution: 'Tokyo (Japon), Shanghai (Chine), Mumbai ou Delhi (Inde), Jakarta (Indonésie).' },
      { id: 'ex2', title: 'Exercice 2 : Politique démographique', statement: 'Pourquoi la Chine vieillit-elle aujourd’hui plus vite que l’Inde ?', solution: 'À cause de sa longue politique de limitation des naissances (« enfant unique ») et de l’élévation du niveau de vie.' },
      { id: 'ex3', title: 'Exercice 3 : Religions', statement: 'Citer 3 grandes religions nées en Asie.', solution: 'Hindouisme, bouddhisme, islam, christianisme, judaïsme.' }
    ],
    memo: ['~4,7 milliards d’hab. (60 % du monde) ; Inde et Chine > 1,4 Md chacune.', 'Très dense dans les plaines rizicoles et mégapoles ; vide en Sibérie, Tibet et déserts.'],
    lexicon: [{ term: 'Mégapole', def: 'Très grande agglomération urbaine dépassant généralement 10 millions d’habitants.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-20-asie-disparites-integration',
    part: 'Partie 5 : L’Asie',
    chapter: 'Chapitre 20 : Économie et intégration en Asie',
    title: 'Les disparités économiques et sociales et les problèmes d’intégration',
    description: 'Contrastes économiques entre puissances technologiques (Japon, Corée du Sud, Singapour), géants émergents (Chine 2e économie mondiale, Inde), États pétroliers du Golfe et pays encore pauvres ; rôle et limites de l’ASEAN.',
    duration: '2 h',
    tags: ['Chine', 'Japon', 'Inde', 'ASEAN', 'Disparités'],
    objectives: ['Classer les différents niveaux de développement en Asie (pays industrialisés riches, géants émergents, pétromonarchies, PMA).', 'Présenter l’ASEAN et expliquer les rivalités politiques/territoriales freinant l’intégration asiatique.'],
    prerequisites: ['Populations de l’Asie.'],
    sections: [
      { id: 'sec-1', title: '1. De grands écarts de richesse', paragraphs: ['L’Asie réunit des pays très développés à haute technologie (Japon, Corée du Sud, Singapour), des géants émergents devenus ateliers et moteurs de l’économie mondiale (Chine, Inde), de riches États pétroliers du Golfe (Arabie saoudite, Émirats arabes unis), mais aussi des pays encore très pauvres (Afghanistan, Yémen, Népal) et de fortes inégalités entre littoral chinois riche et intérieur rural.'] },
      { id: 'sec-2', title: '2. Intégration régionale et tensions', paragraphs: ['En Asie du Sud-Est, l’ASEAN (10 pays : Indonésie, Vietnam, Thaïlande, Singapour...) favorise le commerce régional. Toutefois, à l’échelle du continent, l’intégration reste limitée par les régimes politiques très différents, les rivalités historiques (Chine/Japon, Inde/Pakistan, péninsule coréenne) et les litiges maritimes en mer de Chine.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle organisation regroupe 10 pays d’Asie du Sud-Est pour coopérer économiquement ?', options: ['L’ASEAN', 'La CEDEAO', 'Le Mercosur', 'L’UE'], correctIndex: 0, explanation: 'L’ASEAN (Association des nations de l’Asie du Sud-Est) fut créée en 1967.' },
      { id: 'q2', question: 'Lequel de ces pays d’Asie est une puissance industrielle très riche et technologique depuis longtemps ?', options: ['Le Japon', 'Le Népal', 'Le Yémen', 'L’Afghanistan'], correctIndex: 0, explanation: 'Le Japon (avec la Corée du Sud et Singapour) a un IDH très élevé.' },
      { id: 'q3', question: 'Quel pays d’Asie est devenu la deuxième puissance économique mondiale (« atelier du monde ») ?', options: ['La Chine', 'La Mongolie', 'Le Laos', 'Le Bhoutan'], correctIndex: 0, explanation: 'La Chine est la 2e économie mondiale derrière les États-Unis.' },
      { id: 'q4', question: 'Quel facteur freine une intégration politique de toute l’Asie ?', options: ['Les rivalités historiques et territoriales (Inde/Pakistan, mer de Chine...)', 'La petite taille du continent', 'L’absence de ports', 'Le manque de population'], correctIndex: 0, explanation: 'Les tensions géopolitiques et la diversité des régimes limitent l’union continentale.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Catégories économiques', statement: 'Classer Japon, Chine, Yémen, Arabie saoudite selon leur profil économique.', solution: 'Japon : pays développé technologique ; Chine : grande puissance émergente ; Arabie saoudite : État pétrolier riche ; Yémen : pays peu avancé en difficulté.' },
      { id: 'ex2', title: 'Exercice 2 : Partenariat Afrique-Asie', statement: 'Citer un exemple de coopération économique entre l’Asie (Chine, Japon, Inde) et le Sénégal.', solution: 'Construction d’infrastructures (autoroutes, arène, usines) ou échanges commerciaux (arachide, acide phosphorique vers l’Inde).' },
      { id: 'ex3', title: 'Exercice 3 : ASEAN', statement: 'Quel est le but principal de l’ASEAN ?', solution: 'Accélérer la croissance économique, les échanges commerciaux et la stabilité en Asie du Sud-Est.' }
    ],
    memo: ['Écarts : pays riches (Japon, Corée, Singapour), géants émergents (Chine, Inde), Golfe pétrolier, PMA.', 'Intégration : ASEAN (Sud-Est) ; tensions géopolitiques ailleurs.'],
    lexicon: [{ term: 'ASEAN', def: 'Association des nations de l’Asie du Sud-Est visant la coopération économique et la stabilité régionale.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-21-oceanie-localisation',
    part: 'Partie 6 : L’Océanie',
    chapter: 'Chapitre 21 : L’Océanie',
    title: 'Étude de situation : localisation et carte',
    description: 'Continent insulaire dispersé dans l’océan Pacifique (~8,5 millions de km², 14 États), dominé par l’Australie (7,7 millions de km²), la Nouvelle-Zélande et les archipels de Mélanésie, Micronésie et Polynésie.',
    duration: '1 h',
    tags: ['Océanie', 'Australie', 'Nouvelle-Zélande', 'Pacifique'],
    objectives: ['Localiser l’Océanie dans l’hémisphère Sud et dans le Pacifique.', 'Distinguer l’Australie, la Nouvelle-Zélande et les trois grands ensembles d’îles (Mélanésie, Micronésie, Polynésie).'],
    prerequisites: ['Connaître l’océan Pacifique et l’hémisphère Sud.'],
    sections: [
      { id: 'sec-1', title: '1. Un continent insulaire et océanique', paragraphs: ['Avec environ 8,5 millions de km², l’Océanie est le plus petit des continents. Elle est dispersée dans le vaste océan Pacifique, entre l’Asie du Sud-Est et les Amériques.', 'L’Australie (7,7 millions de km²) représente à elle seule près de 90 % des terres ; le reste se compose de la Nouvelle-Zélande, de la Papouasie-Nouvelle-Guinée et de milliers d’îles regroupées en trois aires : Mélanésie, Micronésie et Polynésie.'] },
      { id: 'sec-2', title: '2. Reliefs et climats variés', paragraphs: ['L’Australie associe un immense plateau désertique central (Outback) et la Cordillère australienne à l’Est ; la Nouvelle-Zélande et de nombreuses îles du Pacifique sont montagneuses et volcaniques (ou formées d’atolls coralliens bas).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel pays représente près de 90 % de la superficie totale de l’Océanie ?', options: ['La Nouvelle-Zélande', 'L’Australie', 'Les îles Fidji', 'La Papouasie-Nouvelle-Guinée'], correctIndex: 1, explanation: 'L’Australie couvre 7,7 millions de km² sur 8,5 millions.' },
      { id: 'q2', question: 'Dans quel océan s’étendent les milliers d’îles d’Océanie ?', options: ['L’océan Atlantique', 'L’océan Pacifique', 'L’océan Arctique', 'La mer Méditerranée'], correctIndex: 1, explanation: 'L’Océanie est dispersée dans l’océan Pacifique.' },
      { id: 'q3', question: 'Quels sont les trois grands ensembles d’îles du Pacifique ?', options: ['Mélanésie, Micronésie, Polynésie', 'Sahel, Savane, Forêt', 'Andes, Rocheuses, Alpes', 'Nord, Centre, Ouest'], correctIndex: 0, explanation: 'Mélanésie, Micronésie et Polynésie forment l’Océanie insulaire.' },
      { id: 'q4', question: 'Quelle est la capitale fédérale de l’Australie ?', options: ['Sydney', 'Canberra', 'Melbourne', 'Wellington'], correctIndex: 1, explanation: 'Canberra est la capitale (Sydney et Melbourne sont les plus grandes villes).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Superficie', statement: 'Quel rang occupe l’Océanie parmi les continents par sa superficie ?', solution: 'Le dernier rang (le plus petit continent, ~8,5 millions de km²).' },
      { id: 'ex2', title: 'Exercice 2 : Milieu australien', statement: 'Pourquoi le centre de l’Australie est-il presque vide d’habitants ?', solution: 'Parce qu’il est occupé par de vastes déserts arides (Outback), alors que les côtes Est et Sud-Est sont douces et fertiles.' },
      { id: 'ex3', title: 'Exercice 3 : Atoll', statement: 'Qu’est-ce qu’un atoll dans le Pacifique ?', solution: 'Une île corallienne basse en forme d’anneau entourant un lagon.' }
    ],
    memo: ['Océanie = plus petit continent (~8,5 M km²), dans le Pacifique.', 'Australie (90 % des terres) + Nouvelle-Zélande + Mélanésie, Micronésie, Polynésie.'],
    lexicon: [{ term: 'Atoll', def: 'Île corallienne basse en forme d’anneau entourant un lagon dans les mers tropicales.' }]
  }),
  buildGeo4Lesson({
    id: '4eme-geo-22-oceanie-disparites-integration',
    part: 'Partie 6 : L’Océanie',
    chapter: 'Chapitre 22 : Disparités et intégration en Océanie',
    title: 'Les disparités économiques et sociales et les problèmes d’intégration',
    description: 'Contraste entre Australie et Nouvelle-Zélande (pays développés riches en minerais, élevage et services) et les micro-États insulaires menacés par l’isolement et la montée des eaux ; Forum des îles du Pacifique.',
    duration: '2 h',
    tags: ['Australie', 'Micro-États', 'Montée des eaux', 'Forum du Pacifique'],
    objectives: ['Opposer le haut niveau de développement de l’Australie et de la Nouvelle-Zélande aux difficultés des micro-États insulaires.', 'Expliquer les défis de l’intégration et la menace climatique (élévation du niveau de la mer) sur les îles basses.'],
    prerequisites: ['Localisation de l’Océanie.'],
    sections: [
      { id: 'sec-1', title: '1. Deux pôles développés face aux micro-États insulaires', paragraphs: ['L’Australie et la Nouvelle-Zélande sont des pays très développés (IDH parmi les plus élevés au monde), exportateurs de minerais (fer, charbon, or), de viande, de laine et de produits laitiers, et tournés vers l’Asie-Pacifique.', 'À l’inverse, les petits États insulaires (Papouasie-Nouvelle-Guinée, Fidji, Tonga, Tuvalu, Kiribati) souffrent d’isolement, de marchés minuscules, de dépendance à l’aide et au tourisme, et d’un accès plus limité aux services.'] },
      { id: 'sec-2', title: '2. Menace climatique et intégration régionale', paragraphs: ['Le réchauffement climatique et la montée des eaux menacent directement de submersion plusieurs atolls bas du Pacifique (Tuvalu, Kiribati). Le Forum des îles du Pacifique (FIP) tente de coordonner la solidarité régionale, mais l’immensité des distances océaniques et l’influence extérieure (Chine, USA, Australie) compliquent l’intégration.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quels deux pays d’Océanie ont un niveau de développement très élevé (IDH très haut) ?', options: ['Australie et Nouvelle-Zélande', 'Tuvalu et Kiribati', 'Papouasie et Fidji', 'Tonga et Samoa'], correctIndex: 0, explanation: 'L’Australie et la Nouvelle-Zélande dominent économiquement l’Océanie.' },
      { id: 'q2', question: 'Quelle menace environnementale grave pèse sur les îles basses (atolls) comme Tuvalu ?', options: ['La montée du niveau des océans due au réchauffement climatique', 'La désertification saharienne', 'Les avalanches alpines', 'Le manque de mer'], correctIndex: 0, explanation: 'Certains atolls culminant à 2-3 m risquent la submersion.' },
      { id: 'q3', question: 'Quel obstacle géographique freine particulièrement l’intégration en Océanie ?', options: ['L’immensité des distances maritimes entre des îles minuscules', 'Trop de voies ferrées', 'Des frontières terrestres trop longues', 'Le froid'], correctIndex: 0, explanation: 'Relier des archipels séparés par des milliers de kilomètres d’océan coûte très cher.' },
      { id: 'q4', question: 'Quelle organisation régionale rassemble les États d’Océanie ?', options: ['Le Forum des îles du Pacifique', 'L’UEMOA', 'Le Mercosur', 'L’Union européenne'], correctIndex: 0, explanation: 'Le Forum des îles du Pacifique coordonne la coopération en Océanie.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Contraste économique', statement: 'Citer deux atouts économiques de l’Australie et deux fragilités des micro-États du Pacifique.', solution: 'Australie : richesses minières (fer, charbon, or) et agriculture/élevage modernes. Micro-États : isolement/distances et vulnérabilité climatique.' },
      { id: 'ex2', title: 'Exercice 2 : Solidarité climatique', statement: 'Quel point commun rapproche les atolls du Pacifique et les villes côtières sénégalaises comme Saint-Louis ?', solution: 'Tous deux sont directement menacés par l’élévation du niveau de la mer et l’érosion côtière liés au changement climatique.' },
      { id: 'ex3', title: 'Exercice 3 : Partenaires', statement: 'Vers quel continent voisin l’Australie exporte-t-elle la majorité de ses minerais ?', solution: 'Vers l’Asie (Chine, Japon, Corée du Sud).' }
    ],
    memo: ['Australie & Nouvelle-Zélande (très développées) vs micro-États insulaires isolés.', 'Menace majeure : montée des eaux ; Organisation : Forum des îles du Pacifique.'],
    lexicon: [{ term: 'Submersion marine', def: 'Inondation durable ou temporaire d’une terre côtière basse par les eaux de l’océan.' }]
  })
];
