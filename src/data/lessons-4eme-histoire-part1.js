function buildHist4Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '4eme', subjectId: 'histoire', series: 'Tronc commun',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/histoire', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_4EME_HISTOIRE_PART1 = [
  buildHist4Lesson({
    id: '4eme-hist-01-afrique-xvie',
    part: 'Partie 1 : Le monde au XVIe siècle',
    chapter: 'Chapitre 1 : L’Afrique au XVIe siècle',
    title: 'L’Afrique au XVIe siècle : arrivée des Européens, déclin du commerce transsaharien',
    description: 'Basculement des axes commerciaux de l’Afrique vers l’Atlantique au XVIe siècle : comptoirs portugais (Elmina, Arguin, Gorée), déclin du commerce transsaharien et chute du Sonrhaï (1591).',
    duration: '2 h',
    tags: ['XVIe siècle', 'Comptoirs portugais', 'Commerce transsaharien'],
    objectives: ['Expliquer pourquoi les échanges africains se déplacent du Sahara vers la côte atlantique.', 'Montrer les effets de l’installation des comptoirs européens sur les royaumes africains.'],
    prerequisites: ['Grands voyages portugais et chute du Sonrhaï (5ème).'],
    diagram: 'historyTimeline',
    sections: [
      { id: 'sec-1', title: '1. L’installation des comptoirs européens sur les côtes', paragraphs: ['Dès la fin du XVe et au XVIe siècle, les Portugais puis les Hollandais, Anglais et Français établissent des comptoirs commerciaux fortifiés sur le littoral africain (Arguin, Gorée, Elmina au Ghana, Luanda). Ils achètent or, ivoire, gomme arabique, poivre et bientôt captifs.'] },
      { id: 'sec-2', title: '2. Le déclin du commerce transsaharien', paragraphs: ['La concurrence des navires atlantiques, plus rapides et plus rentables que les caravanes de dromadaires, détourne l’or et les marchandises vers l’océan. La défaite du Sonrhaï à Tondibi (1591) aggrave l’insécurité des pistes sahariennes.'] },
      { id: 'sec-3', title: '3. Réorganisation politique en Afrique', paragraphs: ['Les royaumes côtiers (Cayor, Bénin, Kongo) s’enrichissent par le contact atlantique et s’émancipent des anciens empires de l’intérieur (comme l’éclatement du Jolof en 1549).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Vers quel océan se déplacent les grands axes commerciaux africains au XVIe siècle ?', options: ['L’océan Arctique', 'L’océan Atlantique', 'La mer Noire', 'La mer Caspienne'], correctIndex: 1, explanation: 'Les navires européens détournent le commerce vers les côtes atlantiques.' },
      { id: 'q2', question: 'Quel événement de 1591 accélère le déclin du commerce transsaharien ?', options: ['La bataille de Tondibi (chute du Sonrhaï)', 'La bataille de Kirina', 'L’Hégire', 'La prise de Rome'], correctIndex: 0, explanation: 'L’effondrement de l’empire sonrhaï désorganise les cités caravanières comme Tombouctou.' },
      { id: 'q3', question: 'Qu’est-ce qu’un comptoir commercial sur la côte africaine ?', options: ['Une usine sidérurgique', 'Un poste fortifié d’échanges entre marchands européens et africains', 'Une capitale impériale', 'Une mine d’or'], correctIndex: 1, explanation: 'Les comptoirs servaient d’entrepôts et de points d’échange côtiers.' },
      { id: 'q4', question: 'Quel royaume sénégambien profite du commerce côtier pour s’émanciper du Jolof en 1549 ?', options: ['Le Cayor', 'Le Tekrour', 'Le Macina', 'Le Sokoto'], correctIndex: 0, explanation: 'Le Cayor s’enrichit grâce aux échanges côtiers et bat le Jolof à Danki (1549).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Causes du déclin saharien', statement: 'Citer deux causes du déclin du commerce transsaharien au XVIe siècle.', solution: '1) La concurrence du commerce maritime atlantique européen. 2) L’insécurité provoquée par l’expédition marocaine et la chute du Sonrhaï (1591).' },
      { id: 'ex2', title: 'Exercice 2 : Conséquences en Sénégambie', statement: 'Pourquoi les provinces côtières deviennent-elles plus puissantes que l’intérieur au XVIe siècle ?', solution: 'Elles contrôlent les échanges directs avec les navires européens et acquièrent richesses et armes.' },
      { id: 'ex3', title: 'Exercice 3 : Comptoirs', statement: 'Citer deux comptoirs européens célèbres en Afrique de l’Ouest.', solution: 'Arguin, Gorée, Elmina, Rufisque, Portudal.' }
    ],
    memo: ['XVIe s. : bascule Sahara → Atlantique.', 'Comptoirs côtiers + chute du Sonrhaï (1591) = déclin des caravanes sahariennes.'],
    lexicon: [{ term: 'Comptoir', def: 'Établissement commercial installé par des marchands étrangers sur une côte.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-02-asie-nouveau-monde-xvie',
    part: 'Partie 1 : Le monde au XVIe siècle',
    chapter: 'Chapitre 2 : L’Asie et le Nouveau Monde',
    title: 'L’Asie et le Nouveau Monde au XVIe siècle : arrivée des Européens, implantation, organisation',
    description: 'Empire colonial espagnol en Amérique (vice-royautés, encomienda, choc microbien et évangélisation), et comptoirs portugais en Asie (Goa, Malacca, Macao) face aux grands empires asiatiques.',
    duration: '2 h',
    tags: ['Nouveau Monde', 'Asie', 'Conquistadors', 'Encomienda'],
    objectives: ['Expliquer l’organisation politique et économique de l’Amérique espagnole et portugaise.', 'Comparer l’implantation européenne en Amérique (conquête territoriale) et en Asie (comptoirs maritimes).'],
    prerequisites: ['Grandes découvertes et civilisations précolombiennes (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. L’Amérique : conquête et organisation coloniale', paragraphs: ['Après les conquêtes de Cortés et Pizarro, l’Espagne divise ses immenses territoires en vice-royautés (Nouvelle-Espagne au Mexique, Pérou) et exploite l’or, l’argent (Potosí) et les plantations grâce au travail forcé des Amérindiens (système de l’encomienda). Le Portugal colonise le Brésil (traité de Tordesillas, 1494).'] },
      { id: 'sec-2', title: '2. Le choc démographique amérindien', paragraphs: ['Décimées par les maladies européennes (variole, rougeole), les guerres et le travail forcé dans les mines, les populations amérindiennes s’effondrent, ce qui pousse les colons à recourir à la traite des Africains.'] },
      { id: 'sec-3', title: '3. L’Asie : des comptoirs face à de puissants empires', paragraphs: ['En Asie, les Portugais (Goa en Inde, Malacca, Macao en Chine) puis les Hollandais contrôlent des routes d’épices par des comptoirs maritimes, mais ne peuvent conquérir les vastes empires organisés de Chine (Ming), d’Inde (Moghols) ou du Japon.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel traité de 1494 partage le « Nouveau Monde » entre l’Espagne et le Portugal ?', options: ['Le traité de Tordesillas', 'La charte de Kouroukan Fouga', 'Le traité de Versailles', 'L’édit de Nantes'], correctIndex: 0, explanation: 'Le traité de Tordesillas (1494) attribua le Brésil au Portugal et le reste des Amériques à l’Espagne.' },
      { id: 'q2', question: 'En Asie au XVIe siècle, comment les Européens s’implantent-ils principalement ?', options: ['En conquérant toute la Chine', 'Par des comptoirs maritimes côtiers (Goa, Malacca, Macao)', 'Sans aucun navire', 'Par des caravanes'], correctIndex: 1, explanation: 'Face aux puissants empires asiatiques, ils se limitent à des comptoirs commerciaux.' },
      { id: 'q3', question: 'Qu’est-ce que l’encomienda en Amérique espagnole ?', options: ['Un navire à voiles', 'Un système confiant des terres et des Amérindiens astreints au travail forcé à un colon', 'Une université', 'Un impôt musulman'], correctIndex: 1, explanation: 'L’encomienda soumettait les populations indigènes au travail forcé pour les colons.' },
      { id: 'q4', question: 'Quelle est la cause principale de l’effondrement démographique amérindien au XVIe siècle ?', options: ['Le choc microbien (maladies importées) et le travail forcé', 'Le climat froid', 'La surpêche', 'Les séismes'], correctIndex: 0, explanation: 'Les maladies européennes décimèrent des populations sans immunité.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Amérique vs Asie', statement: 'Pourquoi les Européens conquièrent-ils de vastes territoires en Amérique mais seulement des comptoirs en Asie ?', solution: 'En Amérique, le choc microbien et l’écart d’armement affaiblissent les empires ; en Asie, les empires Ming, Moghol et ottoman sont trop puissants et peuplés pour être conquis.' },
      { id: 'ex2', title: 'Exercice 2 : Conséquence du déclin amérindien', statement: 'Comment les colons européens remplacent-ils la main-d’œuvre amérindienne manquante dans les plantations ?', solution: 'En organisant la traite négrière transatlantique depuis l’Afrique.' },
      { id: 'ex3', title: 'Exercice 3 : Produits', statement: 'Citer un métal précieux extrait en Amérique et un produit recherché en Asie.', solution: 'Amérique : argent de Potosí (ou or). Asie : épices (poivre, clou de girofle), soie, porcelaine.' }
    ],
    memo: ['Amérique : conquête espagnole/portugaise (Tordesillas 1494), encomienda, choc microbien.', 'Asie : comptoirs côtiers (Goa, Malacca) face aux grands empires.'],
    lexicon: [{ term: 'Choc microbien', def: 'Effondrement démographique provoqué par des maladies nouvelles contre lesquelles une population n’est pas immunisée.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-03-initiation-dissertation',
    part: 'Partie 1 : Le monde au XVIe siècle',
    chapter: 'Chapitre 3 : Activité complémentaire',
    title: 'Initiation à la dissertation (activité complémentaire)',
    description: 'Méthodologie complète de la dissertation historique au collège : analyser le sujet, bâtir un plan en parties, rédiger une introduction, des paragraphes argumentés et une conclusion.',
    duration: '2 h',
    tags: ['Dissertation', 'Méthodologie', 'Plan', 'Introduction'],
    objectives: ['Analyser les mots-clés et les bornes chronologiques d’un sujet d’histoire.', 'Construire un plan détaillé en deux ou trois parties équilibrées.', 'Rédiger une introduction (accroche, problématique, annonce du plan) et une conclusion.'],
    prerequisites: ['Savoir rédiger un paragraphe argumenté (Français).'],
    sections: [
      { id: 'sec-1', title: '1. Analyser le sujet et mobiliser ses connaissances', paragraphs: ['Devant un sujet (ex. : « Les conséquences de l’arrivée des Européens en Afrique au XVIe siècle »), on repère le thème, les bornes chronologiques, l’espace et la consigne, puis on note au brouillon toutes les idées et dates clés avant de les regrouper en 2 ou 3 axes.'] },
      { id: 'sec-2', title: '2. Rédiger l’introduction et le développement', paragraphs: ['L’introduction comprend : 1) situer le sujet dans le temps et l’espace ; 2) poser la question centrale (problématique) ; 3) annoncer les parties du plan.', 'Dans le développement, chaque grande partie regroupe des paragraphes précis (1 idée = 1 paragraphe avec faits, dates et exemples) reliés par des transitions.'] },
      { id: 'sec-3', title: '3. Rédiger la conclusion', paragraphs: ['La conclusion répond clairement à la question posée en introduction, résume les acquis et peut ouvrir sur la suite historique (ex. : le développement de la traite aux XVIIe–XVIIIe siècles).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quels sont les trois éléments d’une introduction de dissertation ?', options: ['Titre, image, signature', 'Mise en contexte, problématique, annonce du plan', 'Liste de dates seule', 'Résumé du livre'], correctIndex: 1, explanation: 'On situe le sujet, on pose le problème et on annonce le plan.' },
      { id: 'q2', question: 'Combien d’idées principales développe-t-on par paragraphe ?', options: ['Une seule idée précise appuyée sur des faits', 'Dix idées mélangées', 'Aucune', 'Uniquement des questions'], correctIndex: 0, explanation: 'Un paragraphe = une idée claire illustrée par des faits historiques.' },
      { id: 'q3', question: 'À quoi sert la conclusion ?', options: ['À répéter l’introduction mot à mot', 'À dresser le bilan et répondre à la problématique', 'À donner des arguments nouveaux oubliés', 'À recopier le sujet'], correctIndex: 1, explanation: 'La conclusion ferme le devoir en répondant à la question posée.' },
      { id: 'q4', question: 'Que faut-il vérifier en premier sur l’énoncé d’un sujet ?', options: ['Les bornes chronologiques et spatiales', 'La couleur de l’encre', 'Le nombre de pages du cahier', 'La taille de la police'], correctIndex: 0, explanation: 'Respecter l’époque et le lieu évite le hors-sujet.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Analyser un sujet', statement: 'Sur le sujet « Le déclin du commerce transsaharien au XVIe siècle », proposer un plan en 2 parties.', solution: 'I. Les causes du déclin (concurrence atlantique, chute du Sonrhaï en 1591). II. Les conséquences en Afrique occidentale (essor des royaumes côtiers, crise des cités sahariennes).' },
      { id: 'ex2', title: 'Exercice 2 : Rédiger une annonce de plan', statement: 'Rédiger l’annonce du plan précédent en 2 lignes.', solution: '« Nous verrons d’abord les facteurs qui expliquent ce déclin, puis nous analyserons ses conséquences politiques et économiques sur l’Afrique de l’Ouest. »' },
      { id: 'ex3', title: 'Exercice 3 : Éviter le hors-sujet', statement: 'Sur le même sujet, doit-on raconter longuement la Révolution française de 1789 ?', solution: 'Non, ce serait hors-sujet (hors période et hors espace).' }
    ],
    memo: ['Introduction : contexte + problématique + annonce du plan.', 'Développement : 2 ou 3 parties, 1 idée par paragraphe + faits datés.', 'Conclusion : bilan + réponse claire + ouverture.'],
    lexicon: [{ term: 'Problématique', def: 'Question centrale à laquelle la dissertation s’efforce de répondre.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-04-traite-mecanismes',
    part: 'Partie 2 : La traite négrière et ses conséquences',
    chapter: 'Chapitre 4 : La traite négrière',
    title: 'Naissance, mécanismes et évolution de la traite négrière',
    description: 'Traite transatlantique (commerce triangulaire : Europe → Afrique → Amérique → Europe), acteurs, Code noir et comparaison avec la traite orientale.',
    duration: '2 h',
    tags: ['Traite négrière', 'Commerce triangulaire', 'Esclavage', 'Code noir'],
    objectives: ['Expliquer les causes économiques du recours à la main-d’œuvre africaine en Amérique.', 'Décrire les trois étapes du commerce triangulaire et la traversée de l’Atlantique.', 'Connaître l’ampleur et la durée de la traite (XVIe – XIXe siècle).'],
    prerequisites: ['Connaître l’exploitation coloniale des Amériques au XVIe siècle.'],
    sections: [
      { id: 'sec-1', title: '1. Origine : les besoins des plantations américaines', paragraphs: ['Pour exploiter les mines et les plantations tropicales (sucre, tabac, coton, café) en Amérique après la chute démographique amérindienne, les puissances européennes (Portugal, Espagne, Angleterre, France, Hollande) organisent à grande échelle la déportation d’Africains réduits en esclavage.'] },
      { id: 'sec-2', title: '2. Le commerce triangulaire', table: { headers: ['Étape', 'Trajet', 'Marchandises / Cargaison'], rows: [['1er côté', 'Europe → Côtes d’Afrique', 'Pacotille, tissus, fusils, poudre, alcool, barres de fer'], ['2e côté (Passage du Milieu)', 'Afrique → Amériques / Antilles', 'Captifs africains enchaînés dans les cales (mortalité terrible)'], ['3e côté', 'Amériques → Europe', 'Sucre, coton, café, tabac, rhum vendus très cher en Europe']] } },
      { id: 'sec-3', title: '3. Évolution et Code noir', paragraphs: ['La traite transatlantique atteint son sommet au XVIIIe siècle (plus de 11 à 12 millions d’Africains déportés au total). En 1685, le Code noir de Louis XIV réduit légalement l’esclave au statut de « bien meuble » dans les colonies françaises.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quels sont les trois continents reliés par le commerce triangulaire ?', options: ['Asie, Océanie, Europe', 'Europe, Afrique, Amérique', 'Afrique, Asie, Antarctique', 'Amérique, Asie, Europe'], correctIndex: 1, explanation: 'Les navires partaient d’Europe, achetaient des captifs en Afrique et les vendaient en Amérique.' },
      { id: 'q2', question: 'Quelles denrées rapportaient les navires d’Amérique vers l’Europe ?', options: ['Des fusils', 'Du sucre, du coton, du café et du tabac', 'Des dromadaires', 'Des livres imprimés'], correctIndex: 1, explanation: 'Les produits tropicaux des plantations alimentaient les ports européens.' },
      { id: 'q3', question: 'Comment s’appelle le texte juridique français de 1685 réglementant l’esclavage aux colonies ?', options: ['La charte de Kouroukan Fouga', 'Le Code noir', 'La Déclaration de 1789', 'Le traité de Tordesillas'], correctIndex: 1, explanation: 'Le Code noir (1685) fixait le statut inhumain des esclaves dans les colonies françaises.' },
      { id: 'q4', question: 'À quel siècle la traite transatlantique atteint-elle son apogée ?', options: ['Au XVIe siècle', 'Au XVIIIe siècle', 'Au XXe siècle', 'Au Xe siècle'], correctIndex: 1, explanation: 'Le XVIIIe siècle connut le plus grand volume annuel de déportations.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Schéma du triangle', statement: 'Indiquer ce que transportent les navires négriers sur chacune des 3 branches du commerce triangulaire.', solution: '1) Europe → Afrique : armes, tissus, métaux. 2) Afrique → Amérique : captifs africains. 3) Amérique → Europe : sucre, coton, tabac, café.' },
      { id: 'ex2', title: 'Exercice 2 : Conditions de traversée', statement: 'Pourquoi la traversée de l’Atlantique (« Passage du Milieu ») était-elle extrêmement meurtrière ?', solution: 'Entassement dans les cales sans air ni hygiène, faim, soif, maladies, mauvais traitements et révoltes réprimées.' },
      { id: 'ex3', title: 'Exercice 3 : Durée', statement: 'Combien de siècles a duré la traite transatlantique ?', solution: 'Plus de trois siècles, du XVIe au XIXe siècle.' }
    ],
    memo: ['Commerce triangulaire : Europe (objets/armes) → Afrique (captifs) → Amérique (sucre/coton) → Europe.', 'Apogée au XVIIIe siècle ; Code noir (1685).'],
    lexicon: [{ term: 'Commerce triangulaire', def: 'Circuit commercial entre l’Europe, l’Afrique et l’Amérique fondé sur la traite des esclaves.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-05-traite-consequences-afrique',
    part: 'Partie 2 : La traite négrière et ses conséquences',
    chapter: 'Chapitre 5 : Conséquences en Afrique',
    title: 'Conséquences de la traite en Afrique',
    description: 'Saignée démographique, guerres intestines alimentées par les armes à feu, insécurité économique, désorganisation sociale et résistances africaines.',
    duration: '2 h',
    tags: ['Conséquences traite', 'Démographie', 'Guerres', 'Résistances'],
    objectives: ['Mesurer l’impact démographique catastrophique de la traite pour l’Afrique.', 'Expliquer le cercle vicieux entre fusils européens, guerres entre royaumes et captures.', 'Montrer les conséquences économiques et les formes de résistance.'],
    prerequisites: ['Connaître les mécanismes du commerce triangulaire.'],
    sections: [
      { id: 'sec-1', title: '1. Une saignée démographique sans précédent', paragraphs: ['La traite prive l’Afrique de millions de jeunes femmes et hommes en pleine force de l’âge (15 à 35 ans), auxquels s’ajoutent les morts des razzias et des marches vers les côtes. La population africaine stagne pendant plus de deux siècles tandis que celle d’Europe et d’Asie croît fortement.'] },
      { id: 'sec-2', title: '2. Insécurité politique et guerres permanentes', paragraphs: ['L’introduction des fusils européens crée une course aux armements : certains chefs militaires (ceddo) attaquent les villages voisins pour capturer des prisonniers à échanger contre de nouvelles armes, fragilisant les royaumes et la paix sociale.'] },
      { id: 'sec-3', title: '3. Ruine économique et résistances', paragraphs: ['L’agriculture et l’artisanat manquent de bras valides et de sécurité. Toutefois, des résistances existent : révoltes sur les navires, refus de certains souverains (comme l’Almamy Abdoul Kader Kane au Fouta Toro qui interdit le passage des convois d’esclaves).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle tranche d’âge était la plus visée par les négriers, aggravant la perte démographique ?', options: ['Les personnes très âgées', 'Les jeunes adultes valides (15-35 ans)', 'Les nourrissons uniquement', 'Personne'], correctIndex: 1, explanation: 'On déportait les travailleurs jeunes, privant l’Afrique de ses bras et de sa natalité.' },
      { id: 'q2', question: 'Quel produit européen alimentait les guerres entre royaumes africains ?', options: ['Les livres', 'Les fusils et la poudre à canon', 'Les engrais', 'Les boussoles'], correctIndex: 1, explanation: 'Les armes à feu favorisaient de nouvelles razzias pour obtenir d’autres armes.' },
      { id: 'q3', question: 'Quel dirigeant du Fouta Toro s’opposa au passage des convois d’esclaves sur ses terres ?', options: ['Abdoul Kader Kane', 'Louis XIV', 'Pizarro', 'Cecil Rhodes'], correctIndex: 0, explanation: 'L’Almamy Abdoul Kader Kane interdit la traite dans le Fouta Toro à la fin du XVIIIe siècle.' },
      { id: 'q4', question: 'Quel effet la traite a-t-elle eu sur l’agriculture et l’artisanat africains ?', options: ['Un grand essor', 'Un recul dû à l’insécurité et au manque de main-d’œuvre', 'Aucun effet', 'La mécanisation'], correctIndex: 1, explanation: 'Les villages fuyaient les zones exposées et perdaient leurs producteurs.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Trois conséquences majeures', statement: 'Résumer les conséquences de la traite en Afrique en 3 domaines : démographique, politique, économique.', solution: 'Démographique : dépeuplement et vieillissement relatif. Politique : guerres, razzias, instabilité. Économique : recul de l’agriculture et de l’artisanat.' },
      { id: 'ex2', title: 'Exercice 2 : Le cercle vicieux des armes', statement: 'Expliquer en deux phrases le lien entre fusils et captures.', solution: 'Pour se défendre ou attaquer, un royaume achète des fusils européens ; pour les payer, il doit livrer de nouveaux captifs, ce qui entretient les guerres.' },
      { id: 'ex3', title: 'Exercice 3 : Résistance', statement: 'Citer un exemple de résistance à la traite en Sénégambie.', solution: 'L’interdiction de la traite des musulmans et du passage des convois négriers par l’Almamy Abdoul Kader Kane au Fouta Toro.' }
    ],
    memo: ['Afrique : saignée démographique (jeunes valides), guerres alimentées par les fusils, recul agricole.', 'Résistances : révoltes et interdiction au Fouta Toro (Abdoul Kader Kane).'],
    lexicon: [{ term: 'Razzia', def: 'Incursion armée rapide visant à piller et capturer des personnes.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-06-traite-consequences-monde',
    part: 'Partie 2 : La traite négrière et ses conséquences',
    chapter: 'Chapitre 6 : Conséquences dans le monde',
    title: 'Conséquences en Europe, en Amérique et en Asie',
    description: 'Enrichissement des ports européens et financement de la révolution industrielle ; peuplement noir, métissage et cultures afro-américaines en Amérique ; impact sur les échanges en Asie.',
    duration: '2 h',
    tags: ['Ports négriers', 'Capitalisme', 'Afro-Américains', 'Métissage'],
    objectives: ['Expliquer comment la traite a enrichi l’Europe occidentale et préparé son essor industriel.', 'Montrer les transformations démographiques et culturelles des Amériques (Brésil, Antilles, États-Unis).'],
    prerequisites: ['Connaître le commerce triangulaire.'],
    sections: [
      { id: 'sec-1', title: '1. En Europe : accumulation de richesses', paragraphs: ['Les ports atlantiques (Liverpool, Bristol, Nantes, Bordeaux, Amsterdam, Lisbonne) s’enrichissent prodigieusement. Les bénéfices du sucre, du coton et du commerce triangulaire financent les banques, les chantiers navals et bientôt les usines de la révolution industrielle européenne.'] },
      { id: 'sec-2', title: '2. En Amérique : peuplement, plantations et culture afro-américaine', paragraphs: ['Des millions d’Africains peuplent le Brésil, les Antilles (Haïti, Cuba, Jamaïque) et le Sud des États-Unis. Malgré l’oppression, ils préservent et recréent des cultures métissées très riches (musiques comme le jazz, le blues, la samba, le reggae ; contes ; cuisine ; religions).'] },
      { id: 'sec-3', title: '3. En Asie et dans l’océan Indien', paragraphs: ['Les profits tirés d’Amérique et d’Afrique renforcent la puissance maritime européenne en Asie (Inde, Indonésie) et développent la traite et les plantations sucrières dans les îles de l’océan Indien (Mascareignes).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Comment la traite a-t-elle favorisé le développement économique de l’Europe ?', options: ['En ruinant les ports', 'En accumulant des capitaux qui ont financé banques et industries', 'En arrêtant le commerce', 'En vidant l’Europe'], correctIndex: 1, explanation: 'Les profits énormes du commerce triangulaire ont nourri le capitalisme européen.' },
      { id: 'q2', question: 'Lequel de ces ports français fut un grand port négrier au XVIIIe siècle ?', options: ['Nantes (et Bordeaux)', 'Lyon', 'Strasbourg', 'Grenoble'], correctIndex: 0, explanation: 'Nantes, Bordeaux, La Rochelle et Le Havre armèrent de nombreux navires négriers.' },
      { id: 'q3', question: 'Quel apport culturel majeur vient des descendants d’Africains en Amérique ?', options: ['Le jazz, le blues, la samba et le reggae', 'La musique baroque allemande', 'Le théâtre grec', 'Le ski alpin'], correctIndex: 0, explanation: 'Les musiques afro-américaines et caribéennes ont influencé toute la culture mondiale.' },
      { id: 'q4', question: 'Dans quel pays d’Amérique du Sud la population d’origine africaine est-elle particulièrement nombreuse ?', options: ['Le Brésil', 'Le Canada', 'Le Chili', 'L’Islande'], correctIndex: 0, explanation: 'Le Brésil reçut le plus grand nombre de captifs africains.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Contraste Europe / Afrique', statement: 'Comparer en deux lignes les conséquences économiques de la traite pour l’Europe et pour l’Afrique.', solution: 'L’Europe accumule richesses, capitaux et essor industriel, tandis que l’Afrique perd sa main-d’œuvre et subit guerres et retard économique.' },
      { id: 'ex2', title: 'Exercice 2 : Héritage culturel en Amérique', statement: 'Citer deux pays ou régions d’Amérique marqués par la culture afro-américaine.', solution: 'Le Brésil, les Antilles (Haïti, Cuba, Jamaïque), les États-Unis.' },
      { id: 'ex3', title: 'Exercice 3 : Lien avec le coton', statement: 'Quelle industrie européenne bénéficia directement du coton cultivé par les esclaves en Amérique ?', solution: 'L’industrie textile (notamment en Angleterre).' }
    ],
    memo: ['Europe : enrichissement des ports, banques et financement de l’industrie.', 'Amérique : plantations, peuplement noir et cultures afro-américaines (jazz, samba...).'],
    lexicon: [{ term: 'Capital', def: 'Ensemble de richesses et d’argent investis pour produire de nouvelles richesses.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-07-traite-senegal',
    part: 'Partie 2 : La traite négrière et ses conséquences',
    chapter: 'Chapitre 7 : La traite au Sénégal',
    title: 'La traite au Sénégal',
    description: 'Comptoirs négriers du Sénégal (Saint-Louis, Gorée, Rufisque, Portudal, Joal, Albreda), rôle des signares, commerce de la gomme arabique et résistance d’Abdoul Kader Kane.',
    duration: '2 h',
    tags: ['Sénégal', 'Gorée', 'Saint-Louis', 'Signares'],
    objectives: ['Localiser les principaux comptoirs négriers du Sénégal (Saint-Louis, Gorée, Petite Côte, Gambie).', 'Expliquer le rôle des compagnies européennes, des signares et des royaumes sénégambiens.', 'Connaître les spécificités de la traite au Sénégal (captifs + gomme arabique).'],
    prerequisites: ['Connaître les comptoirs du XVIe siècle et le commerce triangulaire.'],
    sections: [
      { id: 'sec-1', title: '1. Les comptoirs du Sénégal : Saint-Louis et Gorée', paragraphs: ['Aux XVIIe et XVIIIe siècles, le Sénégal devient une plaque tournante disputée entre Hollandais, Français et Anglais. Les deux bases majeures sont l’île de Saint-Louis (fondée en 1659 à l’embouchure du fleuve Sénégal) et l’île de Gorée (en face de Dakar), complétées par Rufisque, Portudal, Joal et Fort James / Albreda en Gambie.'] },
      { id: 'sec-2', title: '2. Signares, traitants et produits échangés', paragraphs: ['Dans les comptoirs de Gorée et Saint-Louis vivent des femmes métisses influentes et commerçantes appelées les « signares », intermédiaires importantes du négoce. Les comptoirs exportent des captifs (souvent amenés de l’intérieur par la vallée du Sénégal ou de Gambie) mais aussi beaucoup de gomme arabique (récoltée au Nord pour l’industrie textile européenne), d’or du Galam et d’ivoire.'] },
      { id: 'sec-3', title: '3. Impacts sur les royaumes sénégambiens', paragraphs: ['Les guerres entre royaumes (Cayor, Baol, Walo, Jolof) et les tensions avec les troupes guerrières (ceddo) s’aggravent, mais certains chefs comme l’Almamy Abdoul Kader Kane au Fouta Toro résistent fermement à la traite.'] }
    ],
    quiz: [
      { id: 'q1', question: 'En quelle année fut fondé le comptoir français de Saint-Louis ?', options: ['1492', '1659', '1789', '1848'], correctIndex: 1, explanation: 'Saint-Louis fut fondée en 1659 sur l’île de Ndar.' },
      { id: 'q2', question: 'Qui étaient les « signares » à Gorée et Saint-Louis ?', options: ['Des gouverneurs anglais', 'Des femmes métisses influentes jouant un rôle majeur dans le commerce et la société des comptoirs', 'Des navires négriers', 'Des soldats ceddo'], correctIndex: 1, explanation: 'Les signares occupaient une place centrale dans l’économie et la culture de Gorée et Saint-Louis.' },
      { id: 'q3', question: 'Quel autre produit très recherché était exporté depuis Saint-Louis vers l’Europe ?', options: ['La gomme arabique', 'Le cacao', 'Le charbon', 'La laine'], correctIndex: 0, explanation: 'La gomme arabique servait à fixer les teintures dans l’industrie textile européenne.' },
      { id: 'q4', question: 'Quelle île en face de Dakar est restée le symbole de la mémoire de la traite au Sénégal ?', options: ['Gorée', 'Fadiouth', 'Carabane', 'Ngor'], correctIndex: 0, explanation: 'L’île de Gorée et sa Maison des esclaves sont classées au patrimoine mondial.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Localiser les comptoirs', statement: 'Citer 4 comptoirs côtiers ou fluviaux actifs au Sénégal durant la traite.', solution: 'Saint-Louis, Gorée, Rufisque, Portudal, Joal (et Albreda/Fort James en Gambie, Podor/Bakel sur le fleuve).' },
      { id: 'ex2', title: 'Exercice 2 : Rôle des signares', statement: 'Expliquer qui étaient les signares.', solution: 'Des femmes métisses de Saint-Louis et Gorée, souvent propriétaires et commerçantes, intermédiaires entre Européens et populations africaines.' },
      { id: 'ex3', title: 'Exercice 3 : Origine des captifs', statement: 'D’où venaient de nombreux captifs embarqués à Saint-Louis ?', solution: 'De l’intérieur du continent (haut fleuve Sénégal, Galam, Mali actuel) mais aussi des guerres entre royaumes sénégambiens.' }
    ],
    memo: ['Bases principales : Saint-Louis (1659) et Gorée (+ Rufisque, Portudal, Joal).', 'Rôle des signares ; exportations : captifs, gomme arabique, or, ivoire.'],
    lexicon: [{ term: 'Signare', def: 'Femme métisse des comptoirs de Gorée et Saint-Louis (du portugais « senhora ») active dans le négoce.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-08-mouvement-abolitionniste',
    part: 'Partie 2 : La traite négrière et ses conséquences',
    chapter: 'Chapitre 8 : L’abolition de la traite et de l’esclavage',
    title: 'Le mouvement abolitionniste',
    description: 'Causes morales (Lumières), révoltes d’esclaves (Toussaint Louverture à Saint-Domingue/Haïti en 1804) et facteurs économiques ; étapes des abolitions (Angleterre 1807/1833, France 1794 puis 1848 avec Victor Schœlcher).',
    duration: '1 h',
    tags: ['Abolition', 'Toussaint Louverture', 'Victor Schœlcher', '1848'],
    objectives: ['Identifier les acteurs des luttes abolitionnistes (esclaves révoltés, philosophes, militants).', 'Retenir les grandes dates : Haïti (1804), Angleterre (1807/1833), France et Sénégal (1848).', 'Comprendre les limites de l’abolition (traite clandestine, travail forcé ultérieur).'],
    prerequisites: ['Connaître la traite négrière.'],
    sections: [
      { id: 'sec-1', title: '1. Révoltes d’esclaves et combat des idées', paragraphs: ['Les esclaves ont toujours résisté (marronnage, révoltes). La plus grande victoire est la révolution de Saint-Domingue menée par Toussaint Louverture, qui aboutit en 1804 à l’indépendance d’Haïti, première république noire libre !', 'En parallèle, des philosophes (Montesquieu, Condorcet) et des sociétés abolitionnistes anglaises (Wilberforce) et françaises dénoncent l’inhumanité de la traite, tandis que la révolution industrielle rend le travail salarié plus rentable.'] },
      { id: 'sec-2', title: '2. Les grandes étapes de l’abolition', paragraphs: ['L’Angleterre interdit la traite en 1807 puis abolit l’esclavage dans ses colonies en 1833. En France, après une première abolition en 1794 (rétablie par Napoléon en 1802), le décret définitif est signé le 27 avril 1848 sous l’impulsion de Victor Schœlcher — s’appliquant notamment à Saint-Louis et Gorée.'] },
      { id: 'sec-3', title: '3. Portée et limites', paragraphs: ['Malgré les décrets, une traite clandestine se poursuit jusque dans la seconde moitié du XIXe siècle, et l’esclavage interne ou le travail forcé colonial mettent encore du temps à disparaître.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel pays devient en 1804 la première république issue d’une révolte d’esclaves victorieuse ?', options: ['Haïti (Saint-Domingue)', 'Le Brésil', 'Cuba', 'La Jamaïque'], correctIndex: 0, explanation: 'La révolution de Saint-Domingue (Toussaint Louverture) fonda Haïti en 1804.' },
      { id: 'q2', question: 'En quelle année la France abolit-elle définitivement l’esclavage (décret Schœlcher) ?', options: ['1789', '1807', '1848', '1960'], correctIndex: 2, explanation: 'Le décret d’abolition définitive date du 27 avril 1848.' },
      { id: 'q3', question: 'Qui fut l’un des principaux artisans français du décret d’abolition de 1848 ?', options: ['Victor Schœlcher', 'Louis XIV', 'Napoléon Bonaparte', 'Faidherbe'], correctIndex: 0, explanation: 'Victor Schœlcher porta le décret d’abolition de 1848.' },
      { id: 'q4', question: 'Qu’est-ce que le « marronnage » ?', options: ['Une fête portuaire', 'La fuite d’esclaves hors des plantations pour vivre libres', 'Un type de navire', 'Un impôt colonial'], correctIndex: 1, explanation: 'Les « marrons » formaient parfois des communautés libres cachées dans les montagnes ou forêts.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Trois dates clés', statement: 'Associer 1804, 1833, 1848 aux événements correspondants.', solution: '1804 : indépendance d’Haïti ; 1833 : abolition dans les colonies britanniques ; 1848 : abolition définitive dans les colonies françaises (dont Saint-Louis et Gorée).' },
      { id: 'ex2', title: 'Exercice 2 : Facteurs de l’abolition', statement: 'Citer deux facteurs (un humain/politique et un économique) expliquant la fin de la traite.', solution: 'Humain/politique : révoltes d’esclaves (Haïti) et campagnes abolitionnistes. Économique : essor de l’industrie européenne préférant des consommateurs et travailleurs salariés.' },
      { id: 'ex3', title: 'Exercice 3 : Application au Sénégal', statement: 'En 1848, quelles villes du Sénégal deviennent officiellement terres de liberté ?', solution: 'Les comptoirs de Saint-Louis et Gorée (même si les esclaves venus de l’intérieur doivent parfois être affranchis en y entrant).' }
    ],
    memo: ['Résistance : marronnage + Haïti (1804, Toussaint Louverture).', 'Abolitions : Royaume-Uni (1807/1833) ; France (1848, Victor Schœlcher).'],
    lexicon: [{ term: 'Abolitionnisme', def: 'Mouvement politique, moral et religieux réclamant la suppression de la traite et de l’esclavage.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-09-goree-maison-esclaves',
    part: 'Partie 2 : La traite négrière et ses conséquences',
    chapter: 'Chapitre 9 : Activité complémentaire',
    title: 'Visite de la Maison des esclaves et/ou dossier sur Gorée (activité complémentaire)',
    description: 'Découvrir le patrimoine historique de l’île de Gorée (UNESCO, 1978), la Maison des esclaves (rôle de Boubacar Joseph Ndiaye), la « Porte du voyage sans retour » et le travail de mémoire.',
    duration: '2 h',
    tags: ['Gorée', 'UNESCO', 'Maison des esclaves', 'Mémoire'],
    objectives: ['Situer Gorée dans l’histoire de la traite et expliquer son inscription au patrimoine mondial (UNESCO).', 'Décrire l’architecture et la fonction mémorielle de la Maison des esclaves.', 'Réfléchir au devoir de mémoire et aux droits humains aujourd’hui.'],
    prerequisites: ['Leçon sur la traite au Sénégal.'],
    sections: [
      { id: 'sec-1', title: '1. Gorée, île-mémoire face à Dakar', paragraphs: ['Située à environ 3 km de Dakar, Gorée (appelée autrefois Beer par les Lébous, puis Goede Reede par les Hollandais) fut occupée tour à tour par les Portugais, Hollandais, Anglais et Français. Classée au patrimoine mondial de l’UNESCO en 1978, elle conserve fortins, maisons à véranda de signares et lieux de mémoire.'] },
      { id: 'sec-2', title: '2. La Maison des esclaves', paragraphs: ['Construite vers 1776-1780 pour la signare Anne Pépin, cette bâtisse rose à deux étages abritait au rez-de-chaussée des cellules exiguës (hommes, femmes, enfants, cachot des récalcitrants) et à l’étage les appartements des maîtres et négociants.', 'Face à l’océan s’ouvre la célèbre « Porte du voyage sans retour », symbole poignant de la séparation définitive. Son conservateur historique, Boubacar Joseph Ndiaye, a fait de ce lieu un sanctuaire mondial du souvenir.'] },
      { id: 'sec-3', title: '3. Mémoire et droits humains', paragraphs: ['Visiter Gorée invite à honorer la dignité humaine, à refuser toute forme de racisme ou d’esclavage moderne et à transmettre cette histoire aux jeunes générations.'] }
    ],
    quiz: [
      { id: 'q1', question: 'En quelle année l’île de Gorée a-t-elle été classée au patrimoine mondial de l’UNESCO ?', options: ['1960', '1978', '1848', '2000'], correctIndex: 1, explanation: 'Gorée fut l’un des tout premiers sites africains inscrits à l’UNESCO en 1978.' },
      { id: 'q2', question: 'Que symbolise la « Porte du voyage sans retour » à la Maison des esclaves ?', options: ['L’arrivée des touristes', 'La séparation définitive des captifs quittant la terre africaine vers l’océan', 'L’entrée du port de Dakar', 'Le départ vers Saint-Louis'], correctIndex: 1, explanation: 'Elle ouvre directement sur l’Atlantique et symbolise l’arrachement à l’Afrique.' },
      { id: 'q3', question: 'Qui fut le célèbre conservateur qui fit connaître la Maison des esclaves dans le monde entier ?', options: ['Boubacar Joseph Ndiaye', 'Victor Schœlcher', 'Soundjata Keïta', 'Askia Mohamed'], correctIndex: 0, explanation: 'Boubacar Joseph Ndiaye consacra sa vie à la mémoire de Gorée.' },
      { id: 'q4', question: 'Quelle valeur universelle transmet un dossier sur Gorée ?', options: ['Le respect de la dignité humaine et le refus de l’esclavage', 'La supériorité d’un peuple', 'L’oubli du passé', 'La fermeture des musées'], correctIndex: 0, explanation: 'La mémoire sert à défendre la liberté et les droits humains.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Préparer une fiche de visite', statement: 'Citer 3 monuments ou lieux historiques à observer lors d’une visite de Gorée.', solution: 'La Maison des esclaves, le Fort d’Estrées (Musée historique), le Castel (plateau basaltique), les maisons de signares.' },
      { id: 'ex2', title: 'Exercice 2 : Architecture de la Maison', statement: 'Pourquoi l’étage supérieur contraste-t-il autant avec le rez-de-chaussée de la Maison des esclaves ?', solution: 'L’étage lumineux et aéré servait de résidence confortable aux propriétaires/négociants, tandis que le rez-de-chaussée sombre et étroit enfermait les captifs.' },
      { id: 'ex3', title: 'Exercice 3 : Devoir de mémoire', statement: 'En 2 lignes, expliquer pourquoi Gorée est importante pour toute l’humanité.', solution: 'Elle rappelle la tragédie de la traite négrière pour que jamais de tels crimes contre l’humanité ne se reproduisent.' }
    ],
    memo: ['Gorée : UNESCO (1978), Maison des esclaves, Porte du voyage sans retour, Boubacar Joseph Ndiaye.'],
    lexicon: [{ term: 'Devoir de mémoire', def: 'Engagement moral de préserver et transmettre le souvenir des tragédies passées pour éclairer le présent.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-10-dislocation-jolof',
    part: 'Partie 3 : L’espace sénégambien du XVIIe au XIXe siècle',
    chapter: 'Chapitre 10 : La Sénégambie après le Jolof',
    title: 'La Sénégambie : dislocation du Jolof, émergence de nouveaux royaumes',
    description: 'Conséquences de la bataille de Danki (1549) : indépendance du Cayor, Baol, Walo, Sine et Saloum, rivalités politiques, montée des ceddo et premiers mouvements maraboutiques (Ndiaye Sall, Toubenan).',
    duration: '2 h',
    tags: ['Dislocation du Jolof', 'Cayor', 'Ceddo', 'Sénégambie'],
    objectives: ['Expliquer les causes et conséquences de la dislocation de l’empire du Jolof.', 'Présenter les nouveaux royaumes indépendants (Cayor, Baol, Walo, Sine, Saloum) et le pouvoir ceddo.', 'Comprendre les tensions entre aristocratie guerrière (ceddo) et communautés musulmanes.'],
    prerequisites: ['Bataille de Danki (1549) vue en 5ème.'],
    sections: [
      { id: 'sec-1', title: '1. De l’empire unifié aux royaumes indépendants', paragraphs: ['Après la défaite du Bourba à Danki (1549), le Grand Jolof laisse place à plusieurs États souverains : le Cayor (Damel), le Baol (Teigne, souvent uni au Cayor sous un même Damel-Teigne comme Lat Soukabé Fall), le Walo (Brak), le Sine (Bour Sine) et le Saloum (Bour Saloum), tandis que le Jolof réduit subsiste à l’intérieur.'] },
      { id: 'sec-2', title: '2. Pouvoir des ceddo et instabilité', paragraphs: ['Les rois s’appuient sur une caste de guerriers esclaves de la couronne, les ceddo, qui prélèvent les impôts et participent aux querelles de succession. Leurs exactions sur les paysans aggravent le mécontentement populaire.'] },
      { id: 'sec-3', title: '3. La réaction maraboutique', paragraphs: ['Face aux pillages et à la traite, des chefs religieux musulmans (marabouts) appellent à la justice et à l’islamisation : dès le XVIIe siècle, Nasir al-Din lance le mouvement « Toubenan » dans la vallée et au Cayor/Walo (éphémère mais annonciateur des révolutions torodo du XVIIIe siècle).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel roi réunit brillamment le Cayor et le Baol à la fin du XVIIe siècle ?', options: ['Lat Soukabé Fall', 'War Diaby', 'Tiramakhan', 'Askia Mohamed'], correctIndex: 0, explanation: 'Lat Soukabé Fall fut Damel du Cayor et Teigne du Baol (1697-1720).' },
      { id: 'q2', question: 'Qui étaient les « ceddo » dans les royaumes wolofs et sérères ?', options: ['Des guerriers attachés à la couronne royale', 'Des pêcheurs de Gorée', 'Des marabouts pacifiques', 'Des marchands portugais'], correctIndex: 0, explanation: 'Les ceddo formaient la garde et l’armée royale.' },
      { id: 'q3', question: 'Quel mouvement religieux du XVIIe siècle critiquait les abus des rois et la traite ?', options: ['Le mouvement Toubenan (Nasir al-Din)', 'La Renaissance italienne', 'Les croisades', 'Le mouvement zoulou'], correctIndex: 0, explanation: 'Nasir al-Din prôna le repentir (Toubenan) et la protection des populations.' },
      { id: 'q4', question: 'Quel titre portait le roi du Walo ?', options: ['Brak', 'Bourba', 'Damel', 'Teigne'], correctIndex: 0, explanation: 'Walo = Brak ; Cayor = Damel ; Baol = Teigne.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Royaumes et titres', statement: 'Associer Walo, Cayor, Baol, Sine avec Damel, Brak, Bour Sine, Teigne.', solution: 'Walo → Brak ; Cayor → Damel ; Baol → Teigne ; Sine → Bour Sine.' },
      { id: 'ex2', title: 'Exercice 2 : Tensions sociales', statement: 'Pourquoi les paysans soutenaient-ils parfois les marabouts contre les ceddo ?', solution: 'Parce que les ceddo pillaient parfois les récoltes et capturaient des villageois pour la traite, alors que les marabouts promettaient paix et justice.' },
      { id: 'ex3', title: 'Exercice 3 : Conséquence de la division', statement: 'Quel avantage les comptoirs européens tiraient-ils de la division des royaumes ?', solution: 'Ils jouaient sur leurs rivalités pour obtenir de meilleures conditions commerciales.' }
    ],
    memo: ['Dislocation du Jolof → Walo (Brak), Cayor (Damel), Baol (Teigne), Sine, Saloum.', 'Tensions entre guerriers ceddo et mouvements maraboutiques (Toubenan).'],
    lexicon: [{ term: 'Ceddo', def: 'Guerrier esclave de la couronne formant la force militaire des royaumes sénégambiens.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-11-evolution-fouta',
    part: 'Partie 3 : L’espace sénégambien du XVIIe au XIXe siècle',
    chapter: 'Chapitre 11 : Le Fouta Toro',
    title: 'L’évolution du Fouta du XVIIe au XIXe siècle',
    description: 'Déclin des Denianké, révolution torodo de 1776 menée par Souleymane Baal puis l’Almamy Abdoul Kader Kane : création de l’Almamyat du Fouta Toro et opposition à la traite.',
    duration: '2 h',
    tags: ['Fouta Toro', 'Révolution torodo', 'Souleymane Baal', 'Abdoul Kader Kane'],
    objectives: ['Expliquer les causes de la révolution torodo de 1776 contre la dynastie denianké.', 'Présenter l’œuvre de Souleymane Baal et de l’Almamy Abdoul Kader Kane.', 'Décrire l’organisation politique de l’Almamyat du Fouta Toro.'],
    prerequisites: ['Le Fouta denianké de Koli Tenguella (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Crise des Denianké et révolution torodo (1776)', paragraphs: ['Au XVIIIe siècle, la dynastie denianké s’affaiblit par des querelles internes et ne protège plus le Fouta Toro contre les raids venus du Nord (Trarza, Brakna) et les effets de la traite.', 'En 1776, les lettrés musulmans (les Torodbe) dirigés par Thierno Souleymane Baal renversent le dernier Satigui denianké.'] },
      { id: 'sec-2', title: '2. L’Almamyat d’Abdoul Kader Kane', paragraphs: ['Après la mort de Souleymane Baal, l’assemblée choisit Abdoul Kader Kane comme premier Almamy (« guide des croyants »). Il instaure une monarchie élective (l’Almamy est choisi parmi les grandes familles lettrées et contrôlé par un conseil de notables, les Jaggorde), développe les écoles coraniques et interdit la traite des musulmans et le passage des convois négriers.'] },
      { id: 'sec-3', title: '3. Évolution au XIXe siècle', paragraphs: ['Au XIXe siècle, le Fouta Toro reste un foyer religieux et intellectuel majeur (d’où partira El Hadji Omar Tall), bien que fragilisé par les rivalités entre grands électeurs.'] }
    ],
    quiz: [
      { id: 'q1', question: 'En quelle année éclate la révolution torodo au Fouta Toro ?', options: ['1549', '1776', '1848', '1960'], correctIndex: 1, explanation: 'La révolution torodo renversa les Denianké en 1776.' },
      { id: 'q2', question: 'Qui a dirigé la révolution torodo avant de laisser le pouvoir à Abdoul Kader Kane ?', options: ['Souleymane Baal', 'Koli Tenguella', 'Ndiadiane Ndiaye', 'Lat Dior'], correctIndex: 0, explanation: 'Thierno Souleymane Baal organisa le renversement des Denianké en 1776.' },
      { id: 'q3', question: 'Comment était désigné l’Almamy du Fouta Toro ?', options: ['Par tirage au sort', 'Par élection au sein d’un conseil de grands notables lettrés', 'Par le roi de France', 'Par conquête européenne'], correctIndex: 1, explanation: 'L’Almamyat était une sorte de république théocratique élective.' },
      { id: 'q4', question: 'Quelle mesure célèbre prit l’Almamy Abdoul Kader Kane face aux Français de Saint-Louis ?', options: ['Il interdit le passage des esclaves sur le fleuve', 'Il vendit tout le Fouta', 'Il ferma les écoles', 'Il devint gouverneur de Gorée'], correctIndex: 0, explanation: 'Il s’opposa fermement à la traite négrière sur ses terres.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Causes de 1776', statement: 'Citer deux causes de la révolution torodo de 1776.', solution: '1) L’incapacité des Denianké à défendre le pays contre les pillages maures. 2) Le rejet des impôts injustes et de la traite par les lettrés musulmans (Torodbe).' },
      { id: 'ex2', title: 'Exercice 2 : Souleymane Baal et Abdoul Kader', statement: 'Quel fut le rôle respectif de Souleymane Baal et d’Abdoul Kader Kane ?', solution: 'Souleymane Baal mena la révolution militaire et morale de 1776 ; Abdoul Kader Kane fut le premier Almamy organisateur du nouvel État.' },
      { id: 'ex3', title: 'Exercice 3 : Originalité politique', statement: 'Pourquoi dit-on que le pouvoir de l’Almamy n’était pas une monarchie héréditaire absolue ?', solution: 'Parce que l’Almamy était élu et pouvait être destitué par le conseil des grands électeurs.' }
    ],
    memo: ['1776 : Révolution torodo (Souleymane Baal) → fin des Denianké.', '1er Almamy : Abdoul Kader Kane (État électif, écoles, interdiction de la traite).'],
    lexicon: [{ term: 'Almamy', def: 'Titre donné au chef politique et religieux élu dans plusieurs États musulmans d’Afrique de l’Ouest (de l’arabe Al-Imam).' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-12-declin-gaabu',
    part: 'Partie 3 : L’espace sénégambien du XVIIe au XIXe siècle',
    chapter: 'Chapitre 12 : Déclin du Gaabu',
    title: 'Les entités politiques nées du déclin du Gaabu',
    description: 'Affaiblissement du Gaabu face aux guerres internes et à l’essor du Fouta-Djalon ; chute de Kansala (1867), émergence du Fouladou (Alfa Molo Balde, Moussa Molo) et des États du Sud (Casamance, Gambie).',
    duration: '2 h',
    tags: ['Gaabu', 'Kansala', 'Fouladou', 'Alfa Molo', 'Moussa Molo'],
    objectives: ['Expliquer les causes du déclin et de la chute de l’empire du Gaabu (bataille de Kansala, 1867).', 'Présenter les nouveaux États issus de ce déclin, notamment le royaume du Fouladou (Alfa Molo et Moussa Molo).'],
    prerequisites: ['Connaître l’empire du Gaabu et sa capitale Kansala (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Crise et chute de Kansala (1867)', paragraphs: ['Aux XVIIIe et XIXe siècles, le Gaabu est fragilisé par les rivalités entre princes nianthio, le mécontentement des populations peules soumises à de lourds tributs et la pression des États musulmans voisins du Fouta-Djalon.', 'En 1867, une armée coalisée du Fouta-Djalon assiège la capitale Kansala : le dernier empereur Dianké Wali fait sauter la poudrière plutôt que de se rendre. C’est la fin du Gaabu.'] },
      { id: 'sec-2', title: '2. L’essor du Fouladou : Alfa Molo et Moussa Molo', paragraphs: ['En Haute-Casamance, le chef peul Alfa Molo Balde soulève les populations contre la tutelle mandingue et fonde le royaume du Fouladou (capitale Ndorna, puis Hamdallaye). Son fils Moussa Molo Balde consolide ensuite le Fouladou face aux pressions coloniales à la fin du XIXe siècle.'] },
      { id: 'sec-3', title: '3. Morcellement politique en Casamance et Gambie', paragraphs: ['En Basse et Moyenne Casamance, les sociétés diolas (souvent organisées en villages autonomes) et les petits royaumes du Pakao, du Fogny ou de la Gambie (Fodé Kaba Doumbouya) recomposent la carte politique du Sud.'] }
    ],
    quiz: [
      { id: 'q1', question: 'En quelle année tombe Kansala, capitale du Gaabu ?', options: ['1549', '1776', '1867', '1914'], correctIndex: 2, explanation: 'Le siège et la chute de Kansala eurent lieu en 1867.' },
      { id: 'q2', question: 'Quel royaume peul de Haute-Casamance fut fondé par Alfa Molo Balde ?', options: ['Le Fouladou', 'Le Walo', 'Le Tekrour', 'Le Macina'], correctIndex: 0, explanation: 'Alfa Molo Balde fonda le Fouladou en Haute-Casamance.' },
      { id: 'q3', question: 'Quel État voisin a mené l’offensive décisive contre le Gaabu en 1867 ?', options: ['Le Fouta-Djalon', 'Le Maroc', 'L’Empire ottoman', 'Le Portugal'], correctIndex: 0, explanation: 'L’Almamyat du Fouta-Djalon dirigea la coalition contre Kansala.' },
      { id: 'q4', question: 'Comment mourut le dernier roi du Gaabu, Dianké Wali, à Kansala ?', options: ['En faisant exploser la poudrière de la forteresse', 'En fuyant au Maroc', 'De vieillesse à Dakar', 'En mer'], correctIndex: 0, explanation: 'Il choisit de périr avec ses guerriers en faisant sauter les réserves de poudre.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Causes de la chute du Gaabu', statement: 'Citer deux causes du déclin du Gaabu au XIXe siècle.', solution: '1) Les révoltes internes des Peuls (Fouladou) et rivalités entre Nianthio. 2) La pression militaire du Fouta-Djalon.' },
      { id: 'ex2', title: 'Exercice 2 : Le Fouladou', statement: 'Situer le Fouladou et nommer ses deux grands dirigeants.', solution: 'En Haute-Casamance (région de Kolda actuelle) ; fondé par Alfa Molo Balde puis dirigé par son fils Moussa Molo Balde.' },
      { id: 'ex3', title: 'Exercice 3 : Basse-Casamance', statement: 'Comment était organisée politiquement la Basse-Casamance diola ?', solution: 'En communautés villageoises autonomes sans pouvoir royal centralisé, attachées à leur indépendance.' }
    ],
    memo: ['1867 : chute de Kansala (fin du Gaabu, Dianké Wali).', 'Émergence du Fouladou (Alfa Molo et Moussa Molo Balde) en Haute-Casamance.'],
    lexicon: [{ term: 'Fouladou', def: 'Royaume peul fondé au XIXe siècle en Haute-Casamance par Alfa Molo Balde.' }]
  }),
  buildHist4Lesson({
    id: '4eme-hist-13-expose-institutions-senegambie',
    part: 'Partie 3 : L’espace sénégambien du XVIIe au XIXe siècle',
    chapter: 'Chapitre 13 : Activité complémentaire',
    title: 'Exposé sur l’unité et la diversité des institutions sociales, politiques et économiques (activité complémentaire)',
    description: 'Préparer et présenter un exposé comparatif sur les institutions des royaumes sénégambiens du XVIIe au XIXe siècle (monarchies du Cayor/Sine, Almamyat électif du Fouta, sociétés sans État centralisé de Basse-Casamance).',
    duration: '2 h',
    tags: ['Exposé', 'Institutions', 'Sénégambie', 'Méthodologie'],
    objectives: ['Comparer les institutions politiques, sociales et économiques de la Sénégambie précoloniale.', 'Structurer un exposé oral clair avec plan, carte et tableau comparatif.'],
    prerequisites: ['Avoir étudié les chapitres 10 à 12.'],
    sections: [
      { id: 'sec-1', title: '1. Diversité des systèmes politiques', table: { headers: ['Type d’organisation', 'Exemples', 'Fonctionnement'], rows: [['Monarchies aristocratiques', 'Cayor, Baol, Walo, Sine, Saloum', 'Roi (Damel, Brak, Bour) choisi dans les lignages royaux avec assemblée de notables et armée ceddo'], ['État théocratique électif', 'Fouta Toro (après 1776), Bundu', 'Almamy lettré élu par un conseil d’électeurs (Jaggorde)'], ['Sociétés lignagères / villageoises', 'Basse-Casamance (Diolas), Bassaris', 'Conseils d’anciens et chefs de terre/religieux sans roi central']] } },
      { id: 'sec-2', title: '2. Traits communs sociaux et économiques', paragraphs: ['Malgré cette diversité politique, on retrouve des bases communes : société hiérarchisée en ordres (nobles/libres, gens de caste nyeenyo, captifs) dans les royaumes du Nord et du Centre, économie fondée sur l’agriculture (mil, riz), l’élevage, la pêche et les échanges régionaux.'] },
      { id: 'sec-3', title: '3. Conseils pour réussir l’exposé', paragraphs: ['Présenter une introduction annonçant les 2 parties (I. Diversité politique ; II. Unité sociale et économique), s’appuyer sur une carte de la Sénégambie au tableau et conclure sur la richesse de ce patrimoine institutionnel.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel État sénégambien avait un chef élu parmi les lettrés musulmans (Almamy) ?', options: ['Le Fouta Toro (après 1776)', 'Le Cayor', 'Le Sine', 'La Basse-Casamance'], correctIndex: 0, explanation: 'L’Almamyat du Fouta Toro reposait sur l’élection par les Jaggorde.' },
      { id: 'q2', question: 'Comment fonctionnaient politiquement de nombreux villages diolas de Basse-Casamance ?', options: ['Sous un empereur absolu', 'En communautés autonomes sans État centralisé', 'Sous un consul romain', 'Sous un Satigui'], correctIndex: 1, explanation: 'Ils privilégiaient l’autonomie villageoise et les conseils d’anciens.' },
      { id: 'q3', question: 'Dans un exposé comparatif, quel outil visuel aide le plus la classe ?', options: ['Un tableau comparatif et une carte', 'Une page entièrement blanche', 'Un texte lu les yeux baissés', 'Des chiffres sans légende'], correctIndex: 0, explanation: 'Tableau comparatif et carte rendent les différences immédiatement visibles.' },
      { id: 'q4', question: 'Quelle base économique était commune à toute la Sénégambie ?', options: ['L’agriculture vivrière, l’élevage, la pêche et le commerce', 'L’industrie automobile', 'La sidérurgie lourde', 'Le pétrole'], correctIndex: 0, explanation: 'Mil, riz, élevage et échanges structuraient l’économie.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Plan d’exposé', statement: 'Proposer un plan détaillé en 2 parties pour cet exposé.', solution: 'I. La diversité des institutions politiques (monarchies, Almamyat, sociétés villageoises). II. L’unité sociale et économique (ordres sociaux, agriculture, échanges).' },
      { id: 'ex2', title: 'Exercice 2 : Rôle des assemblées', statement: 'Les rois du Cayor ou du Sine avaient-ils un pouvoir totalement sans limites ?', solution: 'Non : ils devaient compter avec les conseils de notables, les lignages maternels/paternels et les coutumes du royaume.' },
      { id: 'ex3', title: 'Exercice 3 : Synthèse orale', statement: 'Rédiger la phrase de conclusion de l’exposé.', solution: '« Ainsi, entre le XVIIe et le XIXe siècle, la Sénégambie a inventé des formes variées de gouvernement unies par des valeurs de solidarité et d’échange. »' }
    ],
    memo: ['Diversité politique : monarchies (Cayor/Sine), Almamyat électif (Fouta), sociétés villageoises (Basse-Casamance).', 'Unité : économie agropastorale, échanges, organisation sociale.'],
    lexicon: [{ term: 'Institution', def: 'Ensemble des règles et organes qui organisent le pouvoir et la vie d’une société.' }]
  })
];
