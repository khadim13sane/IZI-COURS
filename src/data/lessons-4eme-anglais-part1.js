function buildEn4Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '4eme', subjectId: 'anglais', series: 'Tronc commun',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/anglais', tags, objectives, prerequisites, sections, quiz, exercises, memo, lexicon
  };
}

export const LESSONS_4EME_ANGLAIS_PART1 = [
  buildEn4Lesson({
    id: '4eme-ang-01-personal-identification',
    part: 'Partie 1 : Moi, ma famille et mon foyer',
    chapter: 'Lesson 1 : Personal identification',
    title: 'Personal identification : who are you ?',
    description: 'Se présenter de façon détaillée (identité, origine, goûts, caractère, projets), poser des questions sur quelqu’un et rédiger une fiche d’identité.',
    duration: '3 h',
    tags: ['Introductions', 'Identity', 'Wh- questions', 'Personality'],
    objectives: ['Présenter son identité complète et sa personnalité en anglais.', 'Poser des questions variées pour faire connaissance.'],
    prerequisites: ['Verbes be, have got et présent simple (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Introducing yourself in detail', paragraphs: ['En 4ème, on enrichit sa présentation avec le lieu de naissance, la famille, les loisirs et les traits de caractère : « My name is Mariama Diallo. I am 14 years old and I was born in Kaolack. I am hardworking, friendly and curious. »'] },
      { id: 'sec-2', title: '2. Asking personal questions', paragraphs: ['Pour faire connaissance avec un nouvel élève ou un correspondant : « Where were you born? », « What are you like? » (caractère : cheerful, patient, shy), « What do you look like? » (physique : tall, slim, dark hair), « What are your hobbies? ».'] },
      { id: 'sec-3', title: '3. Filling in an ID form', paragraphs: ['Sur une fiche d’identité officielle en anglais, on renseigne : First name (prénom), Surname (nom de famille), Date of birth (date de naissance), Nationality (Senegalese), Address et Occupation (Student).'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Ne confonds pas « What is he like? » (son caractère) et « What does he look like? » (son apparence physique).\n2) Pour la date de naissance, on emploie toujours le prétérit : « I was born in 2012 » (jamais *I am born).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Que demande la question « What is your brother like? » ?', options: ['À quoi ressemble-t-il physiquement ?', 'Quel est son caractère ?', 'Qu’aime-t-il manger ?', 'Où habite-t-il ?'], correctIndex: 1, explanation: '« be like » interroge sur la personnalité ; « look like » sur le physique.' },
      { id: 'q2', question: 'Compléter : « I ... born in Dakar in 2012. »', options: ['am', 'was', 'have', 'did'], correctIndex: 1, explanation: '« I was born » s’emploie toujours au prétérit.' },
      { id: 'q3', question: 'Que signifie « Surname » sur un formulaire ?', options: ['Surnom', 'Nom de famille', 'Prénom', 'Adresse'], correctIndex: 1, explanation: 'Surname / Last name = nom de famille.' },
      { id: 'q4', question: 'Compléter : « ... does she live? — In Ziguinchor. »', options: ['Who', 'Where', 'When', 'Why'], correctIndex: 1, explanation: 'Where pour le lieu.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : ID Card', statement: 'Compléter : First name: ... / Surname: ... / Age: ... / Nationality: Senegalese.', solution: 'Exemple : First name: Moussa / Surname: Ndiaye / Age: 14 / Nationality: Senegalese.' },
      { id: 'ex2', title: 'Exercice 2 : Questions', statement: 'Poser la question pour obtenir : « I am patient and generous. »', solution: 'What are you like?' },
      { id: 'ex3', title: 'Exercice 3 : Paragraphe', statement: 'Écrire 4 phrases pour te présenter avec un trait de caractère et un loisir.', solution: 'Exemple : « I am Fatou, I am 14 and I live in Thiès. I am cheerful and I love reading novels. »' }
    ],
    memo: ['I was born in...', 'What are you like? (caractère) ≠ What do you look like? (physique).'],
    lexicon: [{ term: 'Hardworking', def: 'Travailleur, sérieux.' }, { term: 'Surname', def: 'Nom de famille.' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-02-tenses-revision',
    part: 'Partie 1 : Moi, ma famille et mon foyer',
    chapter: 'Lesson 2 : Revision of tenses',
    title: 'Révision des temps : présent, passé et present perfect',
    description: 'Consolider les valeurs et emplois du présent simple, présent continu, prétérit simple (simple past) et present perfect (have/has + participe passé).',
    duration: '3 h',
    tags: ['Tenses', 'Present', 'Simple past', 'Present perfect'],
    objectives: ['Choisir le temps exact selon les marqueurs de temps (always, now, yesterday, ever/for/since).'],
    prerequisites: ['Temps étudiés en 6ème et 5ème.'],
    sections: [
      { id: 'sec-1', title: '1. Present simple vs Present continuous', paragraphs: ['Le present simple exprime les habitudes, vérités générales et emplois du temps (usually, always, every day : « Awa takes the bus every morning »). Le present continuous (am/is/are + V-ing) exprime une action en train de se dérouler maintenant (now, Look!, at the moment : « Look! The bus is coming! »).'] },
      { id: 'sec-2', title: '2. Simple past vs Present perfect', paragraphs: ['Le simple past exprime une action passée datée et terminée (yesterday, in 2022, two years ago : « We went to Saint-Louis two years ago »). Le present perfect (have/has + participe passé) exprime une expérience de vie sans date précise (ever, never) ou une action commencée dans le passé qui continue dans le présent (for + durée, since + point de départ).'] },
      { id: 'sec-3', title: '3. Tableau récapitulatif des marqueurs', table: { headers: ['Temps', 'Marqueurs clés', 'Exemple'], rows: [['Present simple', 'always, never, every day', 'She walks to school.'], ['Present continuous', 'now, Look!, right now', 'She is walking now.'], ['Simple past', 'yesterday, last year, ago', 'She walked yesterday.'], ['Present perfect', 'ever, never, for, since, yet', 'She has lived here for 5 years.']] }, callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Ne confonds pas « for » (durée : for 3 years) et « since » (point de départ : since 2021).\n2) Avec « ago » ou « yesterday », n’emploie JAMAIS le present perfect : utilise toujours le simple past !' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Compléter : « We ... to Saint-Louis two years ago. »', options: ['have gone', 'went', 'go', 'are going'], correctIndex: 1, explanation: '« two years ago » date l’action dans le passé → simple past « went ».' },
      { id: 'q2', question: 'Compléter : « I have known Ali ... 2020. »', options: ['for', 'since', 'ago', 'during'], correctIndex: 1, explanation: '« since » s’emploie avec un point de départ (2020) ; « for » avec une durée.' },
      { id: 'q3', question: 'Compléter : « Look! The bus ... ! »', options: ['comes', 'is coming', 'came', 'has come'], correctIndex: 1, explanation: 'Action visible en ce moment → present continuous.' },
      { id: 'q4', question: 'Compléter : « Have you ... eaten mangoes from Casamance? »', options: ['ago', 'yesterday', 'ever', 'last'], correctIndex: 2, explanation: 'Question d’expérience de vie → « ever ».' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Choisir le bon temps', statement: '1) Yesterday, I (see) my cousin. 2) She (live) in Dakar since 2019. 3) He (play) football every Saturday.', solution: '1) saw ; 2) has lived ; 3) plays.' },
      { id: 'ex2', title: 'Exercice 2 : For ou Since ?', statement: '1) ... three months ; 2) ... last Monday ; 3) ... 2018.', solution: '1) for ; 2) since ; 3) since.' },
      { id: 'ex3', title: 'Exercice 3 : Négation', statement: 'Mettre au négatif : « They visited Gorée last week. »', solution: 'They didn’t visit Gorée last week.' }
    ],
    memo: ['Date passée (yesterday, ago) → Simple past.', 'Lien avec le présent (for, since, ever, yet) → Present perfect.'],
    lexicon: [{ term: 'Since', def: 'Depuis (suivi d’une date ou d’un repère de départ).' }, { term: 'For', def: 'Pendant / depuis (suivi d’une durée).' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-03-family-and-home',
    part: 'Partie 1 : Moi, ma famille et mon foyer',
    chapter: 'Lesson 3 : Family and home',
    title: 'Family and home : polite conversation',
    description: 'Parler de la famille élargie, des tâches ménagères et mener une conversation polie à la maison (accueillir un invité, offrir, remercier, demander avec tact).',
    duration: '6 h',
    tags: ['Family', 'Home', 'Politeness', 'Hospitality'],
    objectives: ['Décrire les liens familiaux et la maison.', 'Utiliser les formules de politesse pour accueillir, offrir et répondre (Would you like...?, Help yourself, Thank you so much).'],
    prerequisites: ['Vocabulaire de base de la famille (6ème).'],
    sections: [
      { id: 'sec-1', title: '1. Extended family and household chores', paragraphs: ['Au Sénégal, la famille élargie (extended family) inclut grandparents, uncles, aunts, cousins, nephews (neveux) et nieces (nièces). À la maison, chacun participe aux tâches ménagères : sweeping the courtyard (balayer la cour), washing the dishes, fetching water, cooking dinner.'] },
      { id: 'sec-2', title: '2. Welcoming guests politely (Teranga)', paragraphs: ['Pour accueillir un invité avec chaleur (Teranga) : « Welcome! Please come in and have a seat! », « Would you like some cold water or bissap? — Yes, please, that’s very kind of you. / No, thank you, I’m fine. »'] },
      { id: 'sec-3', title: '3. Asking politely and apologizing', paragraphs: ['Pour demander un service ou s’excuser avec tact : « Excuse me, could you pass the salt, please? », « I’m sorry I’m late. — That’s all right / Never mind. »'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Ne dis jamais *« Do you want…? » à un invité ou un adulte : utilise la formule polie « Would you like…? ».' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Comment proposer poliment à boire à un invité ?', options: ['Drink this!', 'Would you like something to drink?', 'You must drink.', 'What do you want?'], correctIndex: 1, explanation: '« Would you like...? » est la formule polie par excellence.' },
      { id: 'q2', question: 'Que signifie « Please have a seat » ?', options: ['Sortez s’il vous plaît', 'Asseyez-vous je vous en prie', 'Fermez la porte', 'À bientôt'], correctIndex: 1, explanation: '« Have a seat » = asseyez-vous.' },
      { id: 'q3', question: 'Comment répondre poliment à « Thank you very much! » ?', options: ['No problem / You’re welcome!', 'Goodbye!', 'I don’t know.', 'Yes, please.'], correctIndex: 0, explanation: '« You’re welcome » = Je vous en prie.' },
      { id: 'q4', question: 'Que signifie « sweeping the courtyard » ?', options: ['Balayer la cour', 'Faire la cuisine', 'Dormir', 'Lire un livre'], correctIndex: 0, explanation: 'Sweep = balayer ; courtyard = cour.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Dialogue d’accueil', statement: 'Compléter : Host: « Welcome! ... in! » Guest: « ... very much. » Host: « ... you like some tea? »', solution: 'Come / Thank you / Would.' },
      { id: 'ex2', title: 'Exercice 2 : Vocabulaire familial', statement: 'Traduire : tante, cousin, neveu, nièce.', solution: 'aunt, cousin, nephew, niece.' },
      { id: 'ex3', title: 'Exercice 3 : Tâches ménagères', statement: 'Écrire 2 phrases sur comment tu aides tes parents à la maison.', solution: 'Exemple : « I always sweep my room and help my mother wash the dishes. »' }
    ],
    memo: ['Would you like...? → Yes, please / No, thank you.', 'You’re welcome ; Excuse me ; I’m sorry.'],
    lexicon: [{ term: 'Household chores', def: 'Tâches ménagères.' }, { term: 'Guest', def: 'Invité(e).' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-04-city-problems',
    part: 'Partie 2 : La ville et le village',
    chapter: 'Lesson 4 : City problems',
    title: 'City life : problems of the city',
    description: 'Décrire les problèmes des grandes villes (traffic jams, pollution, overcrowding, noise, waste, unemployment) et exprimer la quantité excessive avec too much / too many / not enough.',
    duration: '3 h',
    tags: ['City life', 'Too much / Too many', 'Pollution', 'Urban problems'],
    objectives: ['Nommer les problèmes urbains courants.', 'Employer too much, too many et (not) enough pour critiquer ou proposer des améliorations.'],
    prerequisites: ['Noms dénombrables et indénombrables (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Major urban problems', paragraphs: ['In big cities like Dakar, people often face traffic jams (embouteillages), air and noise pollution, overcrowding (surpeuplement), rubbish in some streets, unemployment and high rents.'] },
      { id: 'sec-2', title: '2. Too much, too many, not enough', paragraphs: ['Pour exprimer un excès ou un manque : on emploie « too many » devant un nom dénombrable pluriel (« There are too many cars »), « too much » devant un nom indénombrable (« There is too much noise / rubbish »), et « not enough » pour un manque (« There aren’t enough parks / buses »).'] },
      { id: 'sec-3', title: '3. Suggesting solutions', paragraphs: ['Pour proposer des solutions concrètes : « We should use public transport like the TER and BRT, recycle plastic waste, plant more trees and build wider roads. »'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Attention : « traffic », « pollution », « noise » et « rubbish » sont indénombrables en anglais : on dit « too much traffic », jamais *too many traffics !' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Compléter : « There are ... cars in the city centre. »', options: ['too much', 'too many', 'enough many', 'much'], correctIndex: 1, explanation: '« cars » est dénombrable pluriel → « too many ».' },
      { id: 'q2', question: 'Compléter : « There is ... noise near the highway. »', options: ['too many', 'too much', 'many', 'a few'], correctIndex: 1, explanation: '« noise » est indénombrable → « too much ».' },
      { id: 'q3', question: 'Que signifie « traffic jams » ?', options: ['Des confitures', 'Des embouteillages', 'Des feux verts', 'Des trottoirs'], correctIndex: 1, explanation: 'Traffic jam = embouteillage.' },
      { id: 'q4', question: 'Compléter : « There are ... green spaces for children. » (pas assez)', options: ['not enough', 'too much', 'too many', 'a lot'], correctIndex: 0, explanation: '« not enough » = pas assez de.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Too much ou Too many ?', statement: '1) ... pollution ; 2) ... people ; 3) ... plastic bags ; 4) ... traffic.', solution: '1) too much ; 2) too many ; 3) too many ; 4) too much.' },
      { id: 'ex2', title: 'Exercice 2 : Solutions', statement: 'Proposer 2 solutions en anglais contre la pollution urbaine.', solution: '« We should recycle waste and use solar buses. »' },
      { id: 'ex3', title: 'Exercice 3 : Traduire', statement: '« Il n’y a pas assez de poubelles dans cette rue. »', solution: 'There are not enough rubbish bins in this street.' }
    ],
    memo: ['too many + pluriel ; too much + indénombrable ; not enough + nom.'],
    lexicon: [{ term: 'Overcrowding', def: 'Surpeuplement.' }, { term: 'Rubbish', def: 'Déchets, ordures.' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-05-city-places-plans',
    part: 'Partie 2 : La ville et le village',
    chapter: 'Lesson 5 : City places and plans',
    title: 'City life : places, services and plans',
    description: 'Services publics et commerces en ville (town hall, hospital, bank, stadium, library), prendre rendez-vous et parler de ses projets de sortie.',
    duration: '3 h',
    tags: ['City places', 'Services', 'Plans', 'Future'],
    objectives: ['Identifier les principaux services d’une ville et leur utilité.', 'Parler de ses projets du week-end avec be going to et le présent continu.'],
    prerequisites: ['Prépositions de lieu et futur proche (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Places and services in town', paragraphs: ['Dans une grande ville sénégalaise, on retrouve des lieux et services indispensables : town hall (mairie), post office (poste), police station, clinic / hospital, pharmacy, library (bibliothèque), bookshop (librairie), supermarket, stadium et train station.'] },
      { id: 'sec-2', title: '2. Making plans and invitations', paragraphs: ['Pour organiser une sortie ou accepter une invitation : « What are you doing this Saturday? — I am visiting the museum with my classmates. Would you like to join us? — Yes, I’d love to! Let’s meet at 3 p.m. »'] },
      { id: 'sec-3', title: '3. Linking places to actions', paragraphs: ['Pour expliquer à quoi sert chaque lieu, on utilise « to + base verbale » (but) : « You go to a library to borrow books, to a pharmacy to buy medicine, and to a town hall to get an ID paper. »'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Faux ami classique : « library » = bibliothèque (où l’on emprunte des livres) ; « bookshop » = librairie (où l’on achète des livres).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Où va-t-on pour emprunter des livres gratuitement ?', options: ['A bookshop', 'A library', 'A bakery', 'A town hall'], correctIndex: 1, explanation: 'Library = bibliothèque (faux ami : bookshop = librairie).' },
      { id: 'q2', question: 'Que signifie « town hall » ?', options: ['Un centre commercial', 'La mairie / hôtel de ville', 'Une gare', 'Un stade'], correctIndex: 1, explanation: 'Town hall = mairie.' },
      { id: 'q3', question: 'Comment accepter poliment une invitation ?', options: ['I’d love to, thanks!', 'Never!', 'No, go away.', 'What?'], correctIndex: 0, explanation: '« I’d love to » = J’aimerais beaucoup.' },
      { id: 'q4', question: 'Compléter : « Tomorrow afternoon, we ... meeting at 3 p.m. »', options: ['are', 'is', 'will to', 'do'], correctIndex: 0, explanation: 'Présent continu pour un rendez-vous fixé : « we are meeting ».' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Associer lieu et service', statement: 'Associer post office, pharmacy, stadium avec : buy medicine, watch a football match, send a parcel.', solution: 'post office → send a parcel ; pharmacy → buy medicine ; stadium → watch a football match.' },
      { id: 'ex2', title: 'Exercice 2 : Faux ami', statement: 'Quelle est la différence entre « library » et « bookshop » ?', solution: 'Library = bibliothèque (emprunt) ; bookshop = librairie (achat).' },
      { id: 'ex3', title: 'Exercice 3 : Invitation', statement: 'Inviter un ami à aller au musée samedi.', solution: '« Would you like to come to the museum with me this Saturday? »' }
    ],
    memo: ['Library (bibliothèque) ≠ Bookshop (librairie).', 'Invitations : Would you like to...? / Let’s...'],
    lexicon: [{ term: 'Town hall', def: 'Mairie.' }, { term: 'Bookshop', def: 'Librairie.' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-06-village-life',
    part: 'Partie 2 : La ville et le village',
    chapter: 'Lesson 6 : Village life',
    title: 'Village life : farming, fishing and the environment',
    description: 'Activités rurales au Sénégal (farming, millet, peanuts, cattle breeding, fishing, handicrafts) et protection de l’environnement (planting trees, saving water).',
    duration: '6 h',
    tags: ['Village', 'Farming', 'Fishing', 'Environment'],
    objectives: ['Décrire les activités agricoles, pastorales et halieutiques d’un village.', 'Parler de la protection de la nature et des saisons au village.'],
    prerequisites: ['Vocabulaire comparatif ville/village (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Farming and rural activities', paragraphs: ['In Senegalese villages, farmers grow millet, rice, maize, peanuts and vegetables during the rainy season (hivernage). Shepherds look after cattle and goats, while coastal villagers go fishing in colourful pirogues or sell goods at the weekly market (louma).'] },
      { id: 'sec-2', title: '2. Protecting the village environment', paragraphs: ['To protect nature and ensure good harvests, villagers plant trees (reforestation) to stop desertification, keep wells clean, save water and avoid dangerous bush fires.'] },
      { id: 'sec-3', title: '3. Passive and active descriptions', paragraphs: ['On peut décrire les productions rurales à la voix active (« Farmers grow millet ») ou passive (« Millet is grown in the fields and fresh fish is sold at the louma »).'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Accord sujet-verbe au passif : « Millet is grown » (singulier), mais « Peanuts are grown » (pluriel).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Que signifie « rainy season » au Sénégal ?', options: ['La saison sèche', 'L’hivernage (saison des pluies)', 'L’hiver neigeux', 'La sécheresse'], correctIndex: 1, explanation: 'Rainy season = saison des pluies / hivernage.' },
      { id: 'q2', question: 'Que signifie « cattle breeding » ?', options: ['La pêche en mer', 'L’élevage de bovins', 'La poterie', 'Le commerce'], correctIndex: 1, explanation: 'Cattle = bovins / bétail ; breeding = élevage.' },
      { id: 'q3', question: 'Que désigne « reforestation » ?', options: ['Couper les forêts', 'Le reboisement (planter des arbres)', 'Les feux de brousse', 'La sécheresse'], correctIndex: 1, explanation: 'Reforestation = reboisement.' },
      { id: 'q4', question: 'Compléter : « Peanuts ... grown by farmers. »', options: ['is', 'are', 'was', 'does'], correctIndex: 1, explanation: 'Sujet pluriel « Peanuts » → « are grown ».' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Vocabulaire rural', statement: 'Traduire : millet, well, harvest, bush fire.', solution: 'mil, puits, récolte, feu de brousse.' },
      { id: 'ex2', title: 'Exercice 2 : Décrire son village', statement: 'Écrire 3 phrases sur les activités d’un village sénégalais.', solution: 'Exemple : « In my grandparents’ village, people grow millet and peanuts. They also raise sheep and plant mango trees. »' },
      { id: 'ex3', title: 'Exercice 3 : Environnement', statement: 'Traduire : « Nous devons planter des arbres pour protéger les sols. »', solution: 'We must plant trees to protect the soils.' }
    ],
    memo: ['Farming (millet, peanuts, rice), cattle breeding, fishing.', 'Reforestation, wells, rainy season / dry season.'],
    lexicon: [{ term: 'Harvest', def: 'Récolte / moisson.' }, { term: 'Well', def: 'Puits.' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-07-migration-exodus',
    part: 'Partie 2 : La ville et le village',
    chapter: 'Lesson 7 : Migration and rural exodus',
    title: 'Migration and rural exodus : giving opinions',
    description: 'Causes et conséquences de l’exode rural, et savoir exprimer son opinion, son accord ou son désaccord (In my opinion, I think, I agree / I disagree).',
    duration: '3 h',
    tags: ['Rural exodus', 'Opinions', 'Agree / Disagree', 'Debate'],
    objectives: ['Expliquer les raisons de l’exode rural en anglais.', 'Exprimer une opinion personnelle et nuancer son accord ou désaccord.'],
    prerequisites: ['Thème de la ville et du village.'],
    sections: [
      { id: 'sec-1', title: '1. Why do young people leave villages?', paragraphs: ['During the dry season, because of the lack of jobs or higher schools, many young people move to cities like Dakar to look for work, earn money or continue their studies. However, cities can be expensive, noisy and overcrowded.'] },
      { id: 'sec-2', title: '2. Giving your opinion', paragraphs: ['Pour exprimer clairement ton point de vue dans un débat ou une rédaction : « In my opinion, … », « I think that … », « As far as I am concerned, … », « It seems to me that … ».'] },
      { id: 'sec-3', title: '3. Agreeing and disagreeing politely', paragraphs: ['Pour approuver : « I totally agree with you. / That’s true. / I couldn’t agree more. » Pour nuancer ou refuser poliment : « I’m sorry, I don’t agree. / I see your point, but… »'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'En anglais, « agree » est un verbe : on dit « I agree » (et JAMAIS *I am agree) et « I don’t agree » (jamais *I am not agree).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle expression sert à donner son avis ?', options: ['In my opinion...', 'Good morning!', 'Excuse me, where is...', 'How much is...'], correctIndex: 0, explanation: '« In my opinion » = À mon avis.' },
      { id: 'q2', question: 'Comment exprimer poliment son désaccord ?', options: ['You are wrong!', 'I see your point, but I don’t agree.', 'Shut up!', 'Yes, of course.'], correctIndex: 1, explanation: '« I see your point, but... » reste courtois.' },
      { id: 'q3', question: 'Que signifie « look for a job » ?', options: ['Quitter son travail', 'Chercher un emploi', 'Aimer le sport', 'Construire une maison'], correctIndex: 1, explanation: 'Look for = chercher.' },
      { id: 'q4', question: 'Que signifie « I couldn’t agree more » ?', options: ['Je ne suis pas du tout d’accord', 'Je suis tout à fait d’accord', 'Je ne sais pas', 'Peut-être'], correctIndex: 1, explanation: 'Littéralement : je ne pourrais pas être plus d’accord (= 100 % d’accord).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Exprimer son avis', statement: 'Donner son opinion en anglais sur comment retenir les jeunes au village.', solution: '« In my opinion, governments and communities should create farms and training centres in villages so young people can work locally. »' },
      { id: 'ex2', title: 'Exercice 2 : Accord / désaccord', statement: 'Répondre poliment contre l’idée : « Life in the city is always easy. »', solution: '« I don’t agree: life in the city is expensive and there are traffic jams. »' },
      { id: 'ex3', title: 'Exercice 3 : Causes', statement: 'Citer 2 causes de l’exode rural en anglais.', solution: 'Lack of jobs in the dry season and lack of higher schools/universities.' }
    ],
    memo: ['Opinion : In my opinion / I think that...', 'Accord : I agree / That’s right ; Désaccord poli : I see your point, but...'],
    lexicon: [{ term: 'Rural exodus', def: 'Exode rural.' }, { term: 'Lack of', def: 'Manque de.' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-08-travel-communications',
    part: 'Partie 3 : Voyager, communiquer et raconter',
    chapter: 'Lesson 8 : Travel and communications',
    title: 'Travel and communications : permission and ability',
    description: 'Transports et moyens de communication (phone, email, internet), exprimer la capacité (can, could, be able to) et demander la permission (Can I, May I, Could I).',
    duration: '9 h',
    tags: ['Travel', 'Communications', 'Permission', 'Ability'],
    objectives: ['Utiliser can / could / will be able to pour la capacité au présent, passé et futur.', 'Demander, accorder ou refuser une permission poliment (May I / Could I).'],
    prerequisites: ['Modal can / can’t (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Ability: can, could, be able to', paragraphs: ['Pour exprimer la capacité : au présent, on emploie can (« I can send an email ») ; au passé, could ou was/were able to (« When I was six, I couldn’t swim ») ; au futur, on utilise obligatoirement will be able to (« Next year, we will be able to speak better English »).'] },
      { id: 'sec-2', title: '2. Asking for permission', paragraphs: ['Selon la personne à qui l’on s’adresse : familier entre amis (« Can I borrow your phone? »), poli (« Could I open the window? »), très poli/formel avec un adulte ou un professeur (« May I leave the room, please? »).'] },
      { id: 'sec-3', title: '3. Travel and modern communication', paragraphs: ['Vocabulaire essentiel : train, coach, ferry, plane, boarding pass (carte d’embarquement), luggage (bagages) ; smartphone, text message, video call, internet connection.'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) N’écris JAMAIS *« will can » : au futur, remplace toujours par « will be able to ».\n2) « Luggage » (bagages) et « information » sont toujours singuliers en anglais (jamais *luggages).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Compléter au futur : « Next year, Awa ... drive a car. »', options: ['will can', 'will be able to', 'can will', 'could'], correctIndex: 1, explanation: 'On n’enchaîne jamais will + can : on utilise « will be able to ».' },
      { id: 'q2', question: 'Quelle question est la plus polie pour demander au professeur de sortir ?', options: ['I go out!', 'May I go out, please?', 'Can I going out?', 'Will I go out?'], correctIndex: 1, explanation: '« May I..., please? » est la formule la plus formelle et polie.' },
      { id: 'q3', question: 'Compléter au passé : « Last year, I ... speak English very well, now I can! »', options: ['can’t', 'couldn’t', 'won’t', 'may not'], correctIndex: 1, explanation: 'Passé de can’t = couldn’t.' },
      { id: 'q4', question: 'Que signifie « luggage » à l’aéroport ?', options: ['Passeport', 'Bagages', 'Billet d’avion', 'Horaires'], correctIndex: 1, explanation: 'Luggage = bagages (indénombrable en anglais !).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Capacité dans les 3 temps', statement: 'Compléter avec can, could ou will be able to : 1) Yesterday I ... open the door. 2) Now I ... 3) Tomorrow we ... finish the project.', solution: '1) could (ou was able to) ; 2) can ; 3) will be able to.' },
      { id: 'ex2', title: 'Exercice 2 : Permission', statement: 'Demander poliment à emprunter le dictionnaire de ton voisin.', solution: '« Could I borrow your dictionary, please? »' },
      { id: 'ex3', title: 'Exercice 3 : Moyens de communication', statement: 'Citer 3 moyens de communication modernes en anglais.', solution: 'Mobile phone, email, video call (ou social media, radio).' }
    ],
    memo: ['Capacité : can (présent), could (passé), will be able to (futur).', 'Permission : Can I / Could I / May I...?'],
    lexicon: [{ term: 'Boarding pass', def: 'Carte d’embarquement.' }, { term: 'Luggage', def: 'Bagages (toujours singulier).' }]
  })
];
