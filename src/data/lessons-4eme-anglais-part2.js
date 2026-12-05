function buildEn4Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '4eme', subjectId: 'anglais', series: 'Tronc commun',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/anglais', tags, objectives, prerequisites, sections, quiz, exercises, memo, lexicon
  };
}

export const LESSONS_4EME_ANGLAIS_PART2 = [
  buildEn4Lesson({
    id: '4eme-ang-09-stories-imagination',
    part: 'Partie 3 : Voyager, communiquer et raconter',
    chapter: 'Lesson 9 : Stories of imagination',
    title: 'Stories of imagination : narrating the past',
    description: 'Raconter des récits, contes et histoires imaginaires au passé en articulant simple past, past continuous et past perfect (had + P.P.), avec des connecteurs temporels.',
    duration: '6 h',
    tags: ['Storytelling', 'Past perfect', 'Simple past', 'Link words'],
    objectives: ['Utiliser le past perfect (had + P.P.) pour marquer une action antérieure dans le passé.', 'Enchaîner un récit avec Once upon a time, suddenly, meanwhile, finally.'],
    prerequisites: ['Simple past et past continuous (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. The past perfect: had + past participle', paragraphs: ['Quand on raconte une histoire ou un conte au passé, le past perfect (had + participe passé) exprime ce qui s’est passé AVANT l’événement principal : « When the prince arrived, the dragon had already disappeared. » Autre exemple : « Fatou couldn’t enter because she had lost her key. »'] },
      { id: 'sec-2', title: '2. Sequencing words in stories', paragraphs: ['Pour rendre un récit vivant et bien structuré du début à la fin, on utilise des connecteurs chronologiques : Once upon a time… (Il était une fois), One day, First, Then, Suddenly (tout à coup), Meanwhile (pendant ce temps), Finally / In the end.'] },
      { id: 'sec-3', title: '3. Mini-tale example', paragraphs: ['« The villagers were sleeping peacefully when a bright star fell from the sky. Nobody had ever seen such a wonderful light before! »'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Ne confonds pas le simple past (événement qui fait avancer le récit) et le past perfect (événement antérieur : « had already + P.P. »).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Compléter : « When we reached the station, the train ... already left. »', options: ['has', 'had', 'was', 'did'], correctIndex: 1, explanation: 'Action antérieure à un moment passé (« reached ») → past perfect « had left ».' },
      { id: 'q2', question: 'Que signifie « Meanwhile » dans un récit ?', options: ['Enfin', 'Pendant ce temps', 'Tout à coup', 'Autrefois'], correctIndex: 1, explanation: 'Meanwhile = pendant ce temps.' },
      { id: 'q3', question: 'Compléter : « While she ... in the forest, she heard a strange voice. »', options: ['walked', 'was walking', 'had walk', 'walks'], correctIndex: 1, explanation: 'Action longue en cours → past continuous « was walking ».' },
      { id: 'q4', question: 'Comment commence traditionnellement un conte en anglais ?', options: ['In the end...', 'Once upon a time...', 'Tomorrow morning...', 'Right now...'], correctIndex: 1, explanation: 'Once upon a time = Il était une fois.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Past perfect', statement: 'Mettre au past perfect : « Fatou couldn’t enter because she (lose) her key. »', solution: 'had lost.' },
      { id: 'ex2', title: 'Exercice 2 : Connecteurs', statement: 'Compléter avec Suddenly et Finally : « ... we heard thunder. ..., the storm stopped and the sun appeared. »', solution: 'Suddenly / Finally.' },
      { id: 'ex3', title: 'Exercice 3 : Imaginer', statement: 'Écrire le début d’un conte en 3 phrases au passé.', solution: 'Exemple : « Once upon a time, a young fisherman lived near the sea. Every morning he sailed out in his pirogue. One day, he found a golden shell. »' }
    ],
    memo: ['Past perfect (had + P.P.) = action passée avant une autre action passée.', 'Connecteurs : Once upon a time, suddenly, meanwhile, finally.'],
    lexicon: [{ term: 'Meanwhile', def: 'Pendant ce temps.' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-10-careers-employment',
    part: 'Partie 4 : Métiers et emploi',
    chapter: 'Lesson 10 : Careers and employment',
    title: 'Careers and employment : jobs and job interviews',
    description: 'Vocabulaire des métiers modernes et traditionnels, qualités professionnelles (reliable, punctual, skilled) et préparer un entretien d’embauche (job interview).',
    duration: '6 h',
    tags: ['Jobs', 'Careers', 'Interview', 'Skills'],
    objectives: ['Parler de son métier rêvé et justifier son choix.', 'Comprendre et simuler des questions simples d’entretien d’embauche.'],
    prerequisites: ['Vocabulaire des métiers (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Modern and traditional careers', paragraphs: ['Pour parler des métiers modernes et traditionnels au Sénégal : engineer (ingénieur), computer programmer, nurse, doctor, lawyer (avocat), journalist, accountant (comptable), farmer, carpenter (menuisier), electrician, entrepreneur.'] },
      { id: 'sec-2', title: '2. Qualities and skills', paragraphs: ['Lors d’un recrutement, les employeurs recherchent des candidats qui sont punctual (ponctuels), reliable (fiables), polite, creative, hardworking et capables de travailler en équipe (good at teamwork).'] },
      { id: 'sec-3', title: '3. At a job interview', paragraphs: ['Exemple d’échange en entretien : Interviewer: « Why do you want this job and what are your main skills? » Candidate: « I am hardworking, I speak French and English, and I have good computer skills. »'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Après « would like », on met toujours « to » + base verbale : « I would like to become an engineer » (jamais *I would like become).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Que signifie « punctual » ?', options: ['Paresseux', 'Ponctuel (à l’heure)', 'Timide', 'Riche'], correctIndex: 1, explanation: 'Punctual = qui arrive à l’heure.' },
      { id: 'q2', question: 'Quel métier conçoit des ponts, routes ou logiciels ?', options: ['An engineer', 'A baker', 'A fisherman', 'A tailor'], correctIndex: 0, explanation: 'Engineer = ingénieur.' },
      { id: 'q3', question: 'Que signifie « teamwork » ?', options: ['Travail solitaire', 'Travail d’équipe', 'Chômage', 'Salaire'], correctIndex: 1, explanation: 'Team + work = travail en équipe.' },
      { id: 'q4', question: 'Compléter : « When I grow up, I would like ... a doctor. »', options: ['be', 'to be', 'being', 'been'], correctIndex: 1, explanation: '« would like + to + base verbale ».' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Projet professionnel', statement: 'Dire quel métier tu veux exercer plus tard et pourquoi (2 phrases).', solution: 'Exemple : « I would like to become an engineer because I love mathematics and building useful projects. »' },
      { id: 'ex2', title: 'Exercice 2 : Qualités', statement: 'Citer 3 qualités utiles pour un entretien d’embauche en anglais.', solution: 'Punctual, reliable, hardworking (or polite, creative).' },
      { id: 'ex3', title: 'Exercice 3 : Répondre à une question d’entretien', statement: 'Répondre en anglais à : « What are your main skills? »', solution: 'Exemple : « I can speak French and English, and I am good at using a computer. »' }
    ],
    memo: ['I would like to become + métier.', 'Qualités : punctual, reliable, hardworking, skilled, teamwork.'],
    lexicon: [{ term: 'Job interview', def: 'Entretien d’embauche.' }, { term: 'Reliable', def: 'Fiable, digne de confiance.' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-11-letters-ads-charts',
    part: 'Partie 4 : Métiers et emploi',
    chapter: 'Lesson 11 : Letters, ads and charts',
    title: 'Letters, ads and charts',
    description: 'Lire une petite annonce d’emploi (job advertisement), rédiger une lettre de motivation simple (application letter) et interpréter un graphique ou tableau de données en anglais.',
    duration: '6 h',
    tags: ['Application letter', 'Job ads', 'Charts', 'Formal writing'],
    objectives: ['Comprendre les abréviations et informations d’une offre d’emploi.', 'Structurer une lettre de candidature formelle (Dear Sir/Madam, Yours faithfully).', 'Décrire une hausse ou une baisse sur un graphique (increase, decrease).'],
    prerequisites: ['Règles de la lettre formelle.'],
    sections: [
      { id: 'sec-1', title: '1. Reading job advertisements (ads)', paragraphs: ['Une petite annonce d’emploi précise toujours : Job title (intitulé du poste), Requirements (exigences : experience, languages, diploma), Salary (salaire), Deadline (date limite de candidature) et Contact.'] },
      { id: 'sec-2', title: '2. Writing an application letter', paragraphs: ['Une lettre formelle de motivation obéit à des formules strictes : si le destinataire est inconnu, on commence par « Dear Sir or Madam, » et on termine par « Yours faithfully, ». Si on connaît son nom (« Dear Mr. Diop, »), on termine par « Yours sincerely, ».'] },
      { id: 'sec-3', title: '3. Describing charts and graphs', paragraphs: ['Pour commenter l’évolution de chiffres sur un graphique : to go up / increase / rise (augmenter) ; to go down / decrease / fall (diminuer) ; to remain stable (rester stable).'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Ne termine jamais une lettre commençant par « Dear Sir or Madam, » par *« Love, » ou *« Yours sincerely, » : utilise « Yours faithfully, ».\n2) Pour postuler à un emploi : « to apply for a job » (préposition FOR).' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Si une lettre formelle commence par « Dear Sir or Madam, », comment la termine-t-on ?', options: ['Love,', 'Yours faithfully,', 'Bye!', 'See you soon,'], correctIndex: 1, explanation: 'Sir/Madam (nom inconnu) → Yours faithfully.' },
      { id: 'q2', question: 'Que signifie « Deadline » dans une offre d’emploi ?', options: ['Le salaire', 'La date limite de candidature', 'L’adresse', 'Le diplôme'], correctIndex: 1, explanation: 'Deadline = date limite.' },
      { id: 'q3', question: 'Quel verbe signifie « augmenter » dans la description d’un graphique ?', options: ['Decrease', 'Increase / Rise', 'Fall', 'Drop'], correctIndex: 1, explanation: 'Increase / rise = augmenter.' },
      { id: 'q4', question: 'Que signifie « CV » (Curriculum Vitae) ?', options: ['Un document résumant études, diplômes et expériences', 'Une facture', 'Un billet de train', 'Un graphique'], correctIndex: 0, explanation: 'Le CV présente le parcours du candidat.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Début de lettre de candidature', statement: 'Compléter : « Dear Sir or Madam, I am writing to ... for the position of shop assistant advertised in the newspaper. »', solution: 'apply (« to apply for » = postuler à).' },
      { id: 'ex2', title: 'Exercice 2 : Décrire un graphique', statement: 'Traduire : « Le nombre d’élèves a augmenté entre 2020 et 2024. »', solution: 'The number of students increased between 2020 and 2024.' },
      { id: 'ex3', title: 'Exercice 3 : Signature formelle', statement: 'Quelle formule finale utiliser après « Dear Mrs. Faye, » ?', solution: 'Yours sincerely.' }
    ],
    memo: ['Dear Sir/Madam → Yours faithfully ; Dear Mr/Mrs X → Yours sincerely.', 'Graphiques : increase/rise (hausse) ≠ decrease/fall (baisse).'],
    lexicon: [{ term: 'Apply for', def: 'Postuler à (un emploi).' }, { term: 'Increase', def: 'Augmenter / hausse.' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-12-cultural-heritage',
    part: 'Partie 5 : Patrimoine, valeurs, école et santé',
    chapter: 'Lesson 12 : Cultural heritage',
    title: 'Cultural heritage : beliefs, customs and ceremonies',
    description: 'Parler des traditions, fêtes religieuses et culturelles (Tabaski, Korité, Magal, Gamou, Noël, cérémonies familiales) et exprimer l’habitude passée avec used to.',
    duration: '3 h',
    tags: ['Culture', 'Customs', 'Ceremonies', 'Used to'],
    objectives: ['Décrire des coutumes, fêtes et cérémonies sénégalaises en anglais.', 'Employer used to + base verbale pour parler d’habitudes du passé.'],
    prerequisites: ['Simple past.'],
    sections: [
      { id: 'sec-1', title: '1. Traditions, ceremonies and hospitality', paragraphs: ['In Senegal, cultural heritage is rich: naming ceremonies (nguenté), weddings, traditional wrestling (lamb), and major religious festivals (Korité, Tabaski, Magal, Gamou, Christmas) where families share meals and forgive each other.'] },
      { id: 'sec-2', title: '2. Talking about past customs with used to', paragraphs: ['Used to + base verbale exprime ce qu’on faisait régulièrement autrefois et qui a changé : « People used to tell stories around the fire in the evening. » Négatif : « They didn’t use to have smartphones. »'] },
      { id: 'sec-3', title: '3. Preserving heritage', paragraphs: ['Respecting elders, keeping oral traditions alive and visiting historical sites like Gorée Island help preserve cultural identity.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Compléter : « In the past, villagers ... listen to griots every evening. »', options: ['use to', 'used to', 'using to', 'are used'], correctIndex: 1, explanation: 'Habitude passée : « used to + base verbale ».' },
      { id: 'q2', question: 'Quelle est la forme négative correcte de « used to » ?', options: ['didn’t used to', 'didn’t use to', 'don’t used to', 'wasn’t use to'], correctIndex: 1, explanation: 'Après « didn’t », « use » perd son -d : « didn’t use to ».' },
      { id: 'q3', question: 'Que signifie « naming ceremony » ?', options: ['Un mariage', 'Un baptême / cérémonie de dation du nom', 'Une fête nationale', 'Des funérailles'], correctIndex: 1, explanation: 'Naming ceremony = baptême traditionnel.' },
      { id: 'q4', question: 'Que signifie « cultural heritage » ?', options: ['Le patrimoine culturel', 'Le commerce extérieur', 'La géologie', 'La météo'], correctIndex: 0, explanation: 'Heritage = patrimoine / héritage.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Used to', statement: 'Transformer avec used to : « In the past, people wrote letters by hand. »', solution: 'In the past, people used to write letters by hand.' },
      { id: 'ex2', title: 'Exercice 2 : Décrire une fête', statement: 'Écrire 2 phrases en anglais sur Tabaski ou Korité.', solution: 'Exemple : « During Korité, people wear new clothes and visit relatives. They share delicious meals and ask for forgiveness. »' },
      { id: 'ex3', title: 'Exercice 3 : Négation', statement: 'Mettre au négatif : « My grandfather used to watch television. »', solution: 'My grandfather didn’t use to watch television.' }
    ],
    memo: ['used to + V (habitude passée) ; didn’t use to + V (négation).', 'Customs, ceremonies, beliefs, hospitality (teranga).'],
    lexicon: [{ term: 'Custom', def: 'Coutume, tradition.' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-13-moral-values-heroes',
    part: 'Partie 5 : Patrimoine, valeurs, école et santé',
    chapter: 'Lesson 13 : Moral values and heroes',
    title: 'Moral values and heroes of history',
    description: 'Valeurs morales (honesty, courage, solidarity, respect, justice) et présentation de héros historiques africains et mondiaux (Lat Dior, Aline Sitoé Diatta, Nelson Mandela) avec le prétérit.',
    duration: '6 h',
    tags: ['Moral values', 'Heroes', 'History', 'Biography'],
    objectives: ['Nommer les grandes valeurs morales et civiques en anglais.', 'Rédiger une courte biographie d’un héros ou d’une héroïne au simple past.'],
    prerequisites: ['Simple past des verbes réguliers et irréguliers.'],
    sections: [
      { id: 'sec-1', title: '1. Essential moral values', paragraphs: ['Les valeurs morales et civiques comme honesty (honnêteté), courage (bravery), solidarity (solidarité), tolerance, justice, loyalty et hard work sont indispensables pour bâtir une société juste et pacifique.'] },
      { id: 'sec-2', title: '2. Heroes of African history', paragraphs: ['L’histoire africaine et sénégalaise offre de grands exemples : Lat Dior Ngoné Latyr Diop fought bravely to defend Cayor ; Aline Sitoé Diatta inspired resistance and unity in Casamance ; Nelson Mandela fought against apartheid in South Africa and promoted reconciliation.'] },
      { id: 'sec-3', title: '3. Writing a biography', paragraphs: ['Pour rédiger une courte biographie au passé, on emploie le simple past et des repères datés : « He/She was born in… He/She fought for… He/She became a symbol of freedom and dignity. »'], callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: 'Attention aux prétérits irréguliers fréquents dans les biographies : fight → fought, lead → led, become → became, win → won.' }] }
    ],
    quiz: [
      { id: 'q1', question: 'Que signifie « bravery » ?', options: ['La lâcheté', 'Le courage / la bravoure', 'La paresse', 'L’avarice'], correctIndex: 1, explanation: 'Bravery (de brave) = courage.' },
      { id: 'q2', question: 'Compléter la biographie : « Nelson Mandela ... against apartheid and became President in 1994. »', options: ['fought', 'fight', 'fighting', 'fights'], correctIndex: 0, explanation: 'Prétérit irrégulier de fight = fought.' },
      { id: 'q3', question: 'Quel adjectif décrit une personne qui dit toujours la vérité ?', options: ['Dishonest', 'Honest', 'Selfish', 'Cruel'], correctIndex: 1, explanation: 'Honest = honnête (h muet à l’oral).' },
      { id: 'q4', question: 'Que signifie « freedom » ?', options: ['La liberté', 'La richesse', 'La peur', 'La loi'], correctIndex: 0, explanation: 'Freedom = liberté.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Valeurs et contraires', statement: 'Donner le contraire en anglais de : honest, brave, generous.', solution: 'dishonest, cowardly, selfish.' },
      { id: 'ex2', title: 'Exercice 2 : Mini-biographie', statement: 'Écrire 3 phrases au passé sur un héros ou une héroïne sénégalaise (ex. : Aline Sitoé Diatta ou Lat Dior).', solution: 'Exemple : « Aline Sitoé Diatta was born in Kabrousse in Casamance. She was a courageous leader who defended her people’s dignity. Today she is remembered as a national heroine. »' },
      { id: 'ex3', title: 'Exercice 3 : Prétérit', statement: 'Donner le simple past de : fight, lead, die, become.', solution: 'fought, led, died, became.' }
    ],
    memo: ['Values : honesty, courage, solidarity, justice, tolerance.', 'Biography = simple past + dates.'],
    lexicon: [{ term: 'Selfish', def: 'Égoïste.' }, { term: 'Dignity', def: 'Dignité.' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-14-education-traditional-modern',
    part: 'Partie 5 : Patrimoine, valeurs, école et santé',
    chapter: 'Lesson 14 : Education',
    title: 'Education : traditional and modern',
    description: 'Comparer l’éducation traditionnelle (famille, communauté, sagesse orale, apprentissage des métiers) et l’école moderne (sciences, langues, informatique), et l’importance de l’éducation des filles.',
    duration: '9 h',
    tags: ['Education', 'Traditional vs Modern', 'Girls education', 'Comparisons'],
    objectives: ['Comparer éducation traditionnelle et éducation moderne à l’aide de connecteurs d’opposition (whereas, while, however).', 'Argumenter sur le rôle de l’école et de la scolarisation des filles.'],
    prerequisites: ['Comparatifs et expression de l’opinion.'],
    sections: [
      { id: 'sec-1', title: '1. Traditional education', paragraphs: ['Before modern schools, children learnt moral values, respect for elders, proverbs and practical skills (farming, weaving, cooking) from their parents, grandparents and community.'] },
      { id: 'sec-2', title: '2. Modern education and complementarity', paragraphs: ['Modern school teaches literacy (lire et écrire), mathematics, sciences, foreign languages and digital skills. Both systems are complementary: modern knowledge combined with traditional moral values forms responsible citizens.'] },
      { id: 'sec-3', title: '3. Contrasting with whereas / while / however', paragraphs: ['« Traditional education focuses on oral wisdom and community values, whereas modern education emphasizes scientific knowledge and diplomas. »'] }
    ],
    quiz: [
      { id: 'q1', question: 'Que signifie « literacy » ?', options: ['La littérature uniquement', 'L’alphabétisation (savoir lire et écrire)', 'Le sport', 'L’artisanat'], correctIndex: 1, explanation: 'Literacy = maîtrise de la lecture et de l’écriture.' },
      { id: 'q2', question: 'Quel mot de liaison marque le contraste entre deux idées (« tandis que ») ?', options: ['Because', 'Whereas', 'So', 'Therefore'], correctIndex: 1, explanation: 'Whereas = tandis que / alors que.' },
      { id: 'q3', question: 'Que signifie « boarding school » ?', options: ['École primaire', 'Internat', 'Université', 'Bibliothèque'], correctIndex: 1, explanation: 'Boarding school = internat.' },
      { id: 'q4', question: 'Pourquoi la scolarisation des filles est-elle essentielle ?', options: ['Pour leur autonomie, leur santé et le progrès de toute la société', 'Pour rien', 'Uniquement pour le sport', 'Pour arrêter la lecture'], correctIndex: 0, explanation: 'Girls’ education benefits families and national development.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Relier avec whereas', statement: 'Relier : « Traditional education is oral. Modern school uses books and computers. »', solution: 'Traditional education is oral, whereas modern school uses books and computers.' },
      { id: 'ex2', title: 'Exercice 2 : Vocabulaire scolaire', statement: 'Traduire : scholarship, degree, knowledge, elders.', solution: 'bourse d’études, diplôme, savoir/connaissance, les aînés/anciens.' },
      { id: 'ex3', title: 'Exercice 3 : Avis personnel', statement: 'Écrire 2 phrases sur pourquoi les deux éducations sont complémentaires.', solution: '« Modern school gives us scientific skills, while traditional education teaches us respect and solidarity. Both are necessary for life. »' }
    ],
    memo: ['Traditional (oral, values, elders) + Modern (literacy, sciences, IT) = complementary.', 'Contraste : whereas / while / however.'],
    lexicon: [{ term: 'Whereas', def: 'Tandis que, alors que.' }, { term: 'Scholarship', def: 'Bourse d’études.' }]
  }),
  buildEn4Lesson({
    id: '4eme-ang-15-health-diseases',
    part: 'Partie 5 : Patrimoine, valeurs, école et santé',
    chapter: 'Lesson 15 : Health and prevention',
    title: 'Health : malaria, AIDS, tuberculosis',
    description: 'Comprendre les modes de transmission, symptômes et moyens de prévention de trois grandes maladies (malaria/paludisme, AIDS/SIDA, tuberculosis/tuberculose) et donner des conseils préventifs.',
    duration: '9 h',
    tags: ['Health', 'Malaria', 'Prevention', 'Advice'],
    objectives: ['Identifier les causes et modes de transmission du paludisme, du VIH/SIDA et de la tuberculose.', 'Formuler des messages de prévention en anglais avec should / must / imperative.'],
    prerequisites: ['Should / shouldn’t et vocabulaire de la santé (5ème).'],
    sections: [
      { id: 'sec-1', title: '1. Malaria (le paludisme)', paragraphs: ['Malaria is transmitted by the bite of an infected female Anopheles mosquito. Symptoms include high fever, chills and headaches. Prevention: sleep under a treated mosquito net (moustiquaire imprégnée), drain stagnant water and see a doctor quickly if fever appears.'] },
      { id: 'sec-2', title: '2. Tuberculosis (TB) and HIV / AIDS', paragraphs: ['Tuberculosis is a bacterial lung disease spread through coughing in the air; it is curable with free, complete antibiotic treatment. HIV/AIDS weakens the immune system and spreads through unprotected blood or sexual contact, never by shaking hands or sharing meals!'] },
      { id: 'sec-3', title: '3. Prevention and solidarity', paragraphs: ['« Prevention is better than cure. We must fight stigma and support sick people with kindness and accurate medical information. »'] }
    ],
    quiz: [
      { id: 'q1', question: 'Comment se transmet le paludisme (malaria) ?', options: ['En serrant la main', 'Par la piqûre d’un moustique anophèle infecté', 'Par l’air froid', 'Par la nourriture'], correctIndex: 1, explanation: 'Le moustique Anophèle femelle transmet le parasite.' },
      { id: 'q2', question: 'Quel est le moyen le plus efficace de se protéger du paludisme la nuit ?', options: ['Dormir sous une moustiquaire imprégnée (treated mosquito net)', 'Ouvrir toutes les fenêtres sans protection', 'Boire du café', 'Ne pas dormir'], correctIndex: 0, explanation: 'La moustiquaire imprégnée protège efficacement pendant le sommeil.' },
      { id: 'q3', question: 'Peut-on attraper le VIH/SIDA en partageant un repas ou en serrant la main ?', options: ['Oui, toujours', 'Non, jamais !', 'Seulement en classe', 'Seulement en été'], correctIndex: 1, explanation: 'Le VIH ne se transmet ni par la poignée de main ni par le partage des repas.' },
      { id: 'q4', question: 'Que signifie le proverbe « Prevention is better than cure » ?', options: ['Mieux vaut prévenir que guérir', 'Il faut éviter les médecins', 'Les médicaments sont inutiles', 'Le sport est dangereux'], correctIndex: 0, explanation: 'Mieux vaut prévenir la maladie que devoir la soigner.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Slogans de prévention', statement: 'Écrire 2 phrases de prévention contre le paludisme avec should et must.', solution: '« You should sleep under a mosquito net every night. We must remove stagnant water around our houses. »' },
      { id: 'ex2', title: 'Exercice 2 : Vocabulaire médical', statement: 'Traduire : mosquito net, fever, cough, treatment.', solution: 'moustiquaire, fièvre, toux, traitement.' },
      { id: 'ex3', title: 'Exercice 3 : Lutter contre les idées reçues', statement: 'Écrire une phrase en anglais pour rappeler qu’il faut respecter les personnes malades.', solution: '« We should support sick people and never discriminate against them. »' }
    ],
    memo: ['Malaria → mosquito bite → treated mosquito net + no stagnant water.', 'TB → airborne bacteria (curable with full treatment).', 'HIV/AIDS → never transmitted by casual contact (handshakes, meals).'],
    lexicon: [{ term: 'Mosquito net', def: 'Moustiquaire.' }, { term: 'Prevention', def: 'Prévention.' }]
  })
];
