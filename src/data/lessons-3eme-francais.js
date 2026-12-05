function buildFr3Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '3eme', subjectId: 'francais', series: 'Tronc commun (BFEM)',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/3eme/francais', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_3EME_FRANCAIS = [
  buildFr3Lesson({
    id: '3eme-fr-01-phrase-subordination',
    part: 'Partie 1 : Étude de la langue',
    chapter: 'Chapitre 1 : Phrase complexe et subordination',
    title: 'La phrase simple, la phrase complexe et la subordination',
    description: 'Maîtrise complète de la phrase complexe au BFEM : juxtaposition, coordination et analyse logique des propositions subordonnées (relatives, complétives, interrogatives indirectes, circonstancielles).',
    duration: '8 h',
    tags: ['Analyse logique', 'Subordonnées', 'BFEM'],
    objectives: ['Identifier nature et fonction de chaque proposition dans une phrase complexe.', 'Maîtriser les nuances et modes des subordonnées circonstancielles (cause, conséquence, but, concession, condition).'],
    prerequisites: ['Phrase complexe et circonstancielles (4ème).'],
    diagram: 'complexSentence',
    sections: [
      { id: 'sec-1', title: '1. Analyse logique : nature et fonction des propositions', paragraphs: ['Chaque verbe conjugué correspond à une proposition. On repère la proposition principale et les subordonnées : relative (complète un antécédent), complétive conjonctive ou interrogative indirecte (souvent COD du verbe), ou circonstancielle (complément circonstanciel).'] },
      { id: 'sec-2', title: '2. Subordonnées circonstancielles et modes', paragraphs: ['Cause (parce que, puisque + indicatif) ; Conséquence (si bien que, de sorte que + indicatif) ; But (pour que, afin que + subjonctif) ; Concession (bien que, quoique + subjonctif ; malgré + GN) ; Condition (si + présent/imparfait/PQP ; à condition que + subjonctif).'] },
      { id: 'sec-3', title: '3. L’interrogative indirecte', paragraphs: ['Elle dépend d’un verbe comme demander, ignorer, savoir et ne prend ni « est-ce que », ni inversion, ni point d’interrogation final : « Je me demande quand il arrivera. »'] }
    ],
    quiz: [
      { id: 'q1', question: 'Dans « J’ignore s’il viendra ce soir », quelle est la nature de « s’il viendra ce soir » ?', options: ['Subordonnée relative', 'Subordonnée interrogative indirecte', 'Subordonnée de condition', 'Proposition coordonnée'], correctIndex: 1, explanation: 'Après le verbe « ignorer », « si » introduit une interrogative indirecte (COD).' },
      { id: 'q2', question: 'Dans « Bien qu’il soit tard, nous continuons », quelle nuance exprime la subordonnée ?', options: ['La cause', 'La concession / opposition', 'Le but', 'La conséquence'], correctIndex: 1, explanation: '« Bien que + subjonctif » exprime la concession.' },
      { id: 'q3', question: 'Quelle phrase contient une subordonnée relative ?', options: ['Je crois qu’il réussira.', 'L’élève qui travaille progresse.', 'Il dort parce qu’il est fatigué.', 'Dépêche-toi !'], correctIndex: 1, explanation: '« qui travaille » complète le nom antécédent « L’élève ».' },
      { id: 'q4', question: 'Quel mode exige « à condition que » ?', options: ['L’indicatif', 'Le subjonctif', 'L’impératif', 'Le futur'], correctIndex: 1, explanation: '« à condition que » et « pourvu que » sont suivis du subjonctif.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Analyse logique', statement: 'Délimiter et nommer les propositions : « Lorsque le directeur entra, les élèves qui discutaient se turent aussitôt. »', solution: '1) « Lorsque le directeur entra » : subordonnée circonstancielle de temps.\n2) « les élèves ... se turent aussitôt » : proposition principale.\n3) « qui discutaient » : subordonnée relative (complète « élèves »).' },
      { id: 'ex2', title: 'Exercice 2 : Remplacer la préposition par une subordonnée', statement: 'Transformer « Malgré son courage, il échoua » en phrase complexe avec « Bien que ».', solution: '« Bien qu’il fût courageux (ou soit courageux), il échoua. »' },
      { id: 'ex3', title: 'Exercice 3 : Interrogative indirecte', statement: 'Corriger : « Je ne sais pas qu’est-ce qu’il veut. »', solution: '« Je ne sais pas ce qu’il veut. »' }
    ],
    memo: ['Principale + Relative (nom) / Complétive & Interrogative indirecte (verbe) / Circonstancielle.', 'pour que, afin que, bien que, quoique, avant que → subjonctif.'],
    lexicon: [{ term: 'Proposition principale', def: 'Proposition qui commande une ou plusieurs propositions subordonnées.' }]
  }),
  buildFr3Lesson({
    id: '3eme-fr-02-verbe-modes-voix',
    part: 'Partie 1 : Étude de la langue',
    chapter: 'Chapitre 2 : Le verbe : modes, temps et voix',
    title: 'Le verbe : modes, temps et voix',
    description: 'Valeurs modales et temporelles (indicatif, subjonctif, conditionnel, impératif), concordance des temps dans le récit et l’argumentation, voix active, passive et pronominale.',
    duration: '6 h',
    tags: ['Modes', 'Concordance des temps', 'Voix passive', 'BFEM'],
    objectives: ['Maîtriser toutes les valeurs des temps et modes au programme du BFEM.', 'Réussir les transformations actif ↔ passif à tous les temps et identifier les valeurs des verbes pronominaux.'],
    prerequisites: ['Système verbal (4ème).'],
    sections: [
      { id: 'sec-1', title: '1. Valeurs des modes et des temps', paragraphs: ['Indicatif (réalité, certitude ; présent d’énonciation, de vérité générale, de narration), Conditionnel (irréel du présent avec si + imparfait ; irréel du passé avec si + plus-que-parfait ; atténuation), Subjonctif (souhait, ordre, sentiment, doute), Impératif (injonction).'] },
      { id: 'sec-2', title: '2. Voix active, voix passive et voix pronominale', paragraphs: ['Au passif, le temps de l’auxiliaire « être » doit être identique au temps du verbe actif (« On construira » → « Sera construit » ; « On avait lu » → « Avait été lu »).', 'Les verbes pronominaux ont un sens réfléchi (se laver), réciproque (se téléphoner), passif (ce livre se vend bien) ou essentiellement pronominal (s’enfuir).'] },
      { id: 'sec-3', title: '3. Concordance des temps dans l’hypothèse', paragraphs: ['Réel : Si + présent → futur. Irréel du présent : Si + imparfait → conditionnel présent. Irréel du passé : Si + plus-que-parfait → conditionnel passé.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Compléter l’irréel du passé : « Si tu m’avais prévenu, je ... venu. »', options: ['serais', 'suis', 'serai', 'étais'], correctIndex: 0, explanation: 'Si + plus-que-parfait → conditionnel passé (« je serais venu »).' },
      { id: 'q2', question: 'Mettre au passif : « Les élèves avaient préparé l’exposé. »', options: ['L’exposé était préparé par les élèves.', 'L’exposé avait été préparé par les élèves.', 'L’exposé a été préparé.', 'L’exposé fut préparé.'], correctIndex: 1, explanation: 'Plus-que-parfait actif → « avait été préparé ».' },
      { id: 'q3', question: 'Dans « Ces fruits se vendent facilement », quelle est la valeur du verbe pronominal ?', options: ['Réfléchie', 'Réciproque', 'Passive (= sont vendus)', 'Essentiellement pronominale'], correctIndex: 2, explanation: 'Les fruits ne se vendent pas eux-mêmes : sens passif.' },
      { id: 'q4', question: 'Quel temps exprime l’antériorité par rapport au futur simple ?', options: ['Le futur antérieur', 'L’imparfait', 'Le passé simple', 'Le présent'], correctIndex: 0, explanation: '« Quand j’aurai fini, je sortirai. »' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Voix passive', statement: 'Mettre au passif : « Le jury félicitera les lauréats. »', solution: 'Les lauréats seront félicités par le jury.' },
      { id: 'ex2', title: 'Exercice 2 : Hypothèses', statement: 'Compléter : « S’il (faire) beau demain, nous irons à Gorée. » / « S’il (faire) beau hier, nous serions allés à Gorée. »', solution: '1) fait (présent) ; 2) avait fait (plus-que-parfait).' },
      { id: 'ex3', title: 'Exercice 3 : Sens pronominal', statement: 'Indiquer si le sens est réfléchi ou réciproque : « Ils se sont souri puis elle s’est coiffée. »', solution: '« se sont souri » : réciproque ; « s’est coiffée » : réfléchi.' }
    ],
    memo: ['Si + présent → futur ; Si + imparfait → cond. présent ; Si + PQP → cond. passé.', 'Passif : garder exactement le temps de l’actif sur l’auxiliaire être.'],
    lexicon: [{ term: 'Irréel du passé', def: 'Hypothèse qui ne s’est pas réalisée dans le passé (Si + plus-que-parfait + conditionnel passé).' }]
  }),
  buildFr3Lesson({
    id: '3eme-fr-03-accords-orthographe',
    part: 'Partie 1 : Étude de la langue',
    chapter: 'Chapitre 3 : Les accords et l’orthographe',
    title: 'Les accords et l’orthographe',
    description: 'Révision complète de l’orthographe pour la dictée du BFEM : participe passé (être, avoir, pronominaux, suivi d’un infinitif), adjectifs composés/couleurs, demi/nu/ci-joint et homophones.',
    duration: '6 h',
    tags: ['Dictée BFEM', 'Participe passé', 'Accords', 'Orthographe'],
    objectives: ['Maîtriser les cas particuliers d’accord du participe passé et des adjectifs.', 'Éviter les pièges classiques de la dictée au BFEM (leur, tout, quelque, même, demi, soi-disant).'],
    prerequisites: ['Accords de 5ème et 4ème.'],
    sections: [
      { id: 'sec-1', title: '1. Pièges du participe passé', paragraphs: ['Avec avoir + infinitif : le participe s’accorde avec le COD placé avant si celui-ci fait l’action de l’infinitif (« Les oiseaux que j’ai entendus chanter » : les oiseaux chantent → accord) ; sinon invariable (« La chanson que j’ai entendu chanter » : la chanson ne chante pas → invariable). « Fait + infinitif » est toujours invariable (« Je les ai fait venir »).'] },
      { id: 'sec-2', title: '2. Demi, nu, ci-joint, même, tout', paragraphs: ['Demi et nu placés devant un nom avec trait d’union sont invariables (« une demi-heure », « nu-pieds »), placés après ils s’accordent (« une heure et demie », « pieds nus »).', 'Même : variable après un nom ou pronom (« les mêmes idées », « eux-mêmes »), invariable quand il signifie « aussi » (« même les enfants »).'] },
      { id: 'sec-3', title: '3. Méthode de relecture d’une dictée au BFEM', paragraphs: ['Relire 3 fois : 1) accords sujet-verbe ; 2) accords dans les GN et participes passés ; 3) homophones (a/à, et/est, ses/ces, leur/leurs, quel/quelle/qu’elle).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Compléter : « Nous avons marché une ... et ... . »', options: ['demie-heure / demie', 'demi-heure / demie', 'demi-heure / demi', 'demie-heure / demi'], correctIndex: 1, explanation: 'Devant le nom : « demi-heure » (invariable) ; après : « et demie » (accord avec heure).' },
      { id: 'q2', question: 'Compléter : « Les acteurs que j’ai ... jouer étaient brillants. »', options: ['vu', 'vus', 'vue', 'vues'], correctIndex: 1, explanation: 'Les acteurs font l’action de jouer → accord avec « que » (= les acteurs, masc. plur.) → « vus ».' },
      { id: 'q3', question: 'Compléter : « Les robes qu’elle a ... faire sont magnifiques. »', options: ['fait', 'faite', 'faites', 'faits'], correctIndex: 0, explanation: 'Le participe « fait » suivi d’un infinitif est toujours invariable.' },
      { id: 'q4', question: 'Compléter : « ... les plus jeunes ont applaudi. »', options: ['Mêmes', 'Même', 'Même-s', 'Mêment'], correctIndex: 1, explanation: '« Même » signifiant « y compris / aussi » est adverbe invariable.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Accords difficiles', statement: 'Accorder si nécessaire : 1) Elles se sont (laver) les mains. 2) La pièce que j’ai (voir) jouer. 3) Deux heures et (demi).', solution: '1) lavé (COD « les mains » après) ; 2) vu (la pièce ne joue pas elle-même) ; 3) demie (accord féminin singulier avec « heure »).' },
      { id: 'ex2', title: 'Exercice 2 : Homophones', statement: 'Compléter : « ... soient ses notes, il garde confiance ; ... amis ... encouragent. » (Quelles que / Quelques ; ses/ces ; le/l’).', solution: 'Quelles que soient ses notes... ; ses amis l’encouragent.' },
      { id: 'ex3', title: 'Exercice 3 : Relecture ciblée', statement: 'Corriger les 3 fautes : « Ces élèves sont tout contentes, elles se sont écrites pendant les vacances. »', solution: '« Ces élèves sont toutes contentes (adverbe devant adj. fém. commençant par consonne), elles se sont écrit (COI) pendant les vacances. »' }
    ],
    memo: ['fait + infinitif = toujours invariable.', 'demi-nom (invariable) vs nom et demi(e) (variable).', 'Relecture BFEM en 3 passes : verbes → GN/participes → homophones.'],
    lexicon: [{ term: 'Invariable', def: 'Mot dont l’orthographe ne change jamais selon le genre ou le nombre.' }]
  }),
  buildFr3Lesson({
    id: '3eme-fr-04-lexique',
    part: 'Partie 1 : Étude de la langue',
    chapter: 'Chapitre 4 : Le lexique',
    title: 'Le lexique',
    description: 'Polysémie, famille de mots, néologismes, champs lexicaux et sémantiques, figures de style pour le commentaire et l’argumentation (ironie, oxymore, périphrase, métonymie).',
    duration: '6 h',
    tags: ['Lexique', 'Polysémie', 'Oxymore', 'Ironie', 'Métonymie'],
    objectives: ['Analyser un mot en contexte (polysémie, famille, formation).', 'Identifier des figures de style avancées utiles au BFEM (oxymore, métonymie, périphrase, ironie).'],
    prerequisites: ['Vocabulaire et style (4ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Polysémie et champs sémantiques',
        paragraphs: [
          'Un mot polysémique possède plusieurs sens selon le contexte dans lequel il est employé. Par exemple, le nom « pièce » désigne aussi bien une pièce de théâtre qu’une pièce de monnaie, une pièce d’une maison ou une pièce détachée.',
          'L’ensemble des sens que peut prendre un même mot constitue son champ sémantique. Il ne faut pas le confondre avec le champ lexical, qui regroupe plusieurs mots différents se rapportant à un même thème (par exemple le champ lexical de la mer : pirogue, vague, pêcheur, houle, filet).'
        ],
        callouts: [{ type: 'astuce', title: 'Exemple contextualisé', body: 'Dans la phrase « Le fleuve Sénégal sort de son lit à Podor », le mot « lit » n’est pas employé au sens propre de meuble, mais au sens figuré de chenal naturel d’un cours d’eau.' }]
      },
      {
        id: 'sec-2',
        title: '2. Figures de style de 3ème',
        paragraphs: [
          'En classe de 3ème, l’analyse littéraire demande de repérer et d’interpréter avec précision les figures d’opposition, de substitution et d’amplification pour expliquer l’effet produit sur le lecteur.',
          'Au BFEM, il ne suffit jamais de nommer une figure de style : il faut citer l’expression exacte entre guillemets et expliquer son sens ou l’intention de l’auteur (ironie, insistance, image poétique).'
        ],
        table: { headers: ['Figure', 'Définition', 'Exemple'], rows: [['Oxymore', 'Allie deux mots contraires dans un même groupe', '« Cette obscure clarté » (Corneille)'], ['Métonymie', 'Désigne un tout par une partie ou le contenu par le contenant', '« Boire un verre » ; « Dakar a salué la victoire »'], ['Périphrase', 'Remplace un mot par une expression descriptive', '« La ville tricentenaire » (Saint-Louis) ; « Le roi des animaux »'], ['Ironie (antiphrase)', 'Dit le contraire de ce que l’on pense pour se moquer ou critiquer', '« Quel beau travail ! » (devant une copie vide)']] }
      },
      {
        id: 'sec-3',
        title: '3. Enrichir son expression écrite',
        paragraphs: [
          'Pour réussir la dissertation et le commentaire, on remplace les mots passe-partout (faire, chose, dire, bon, mettre) par des termes précis, soutenus et nuancés adaptés au contexte.',
          'On veille également à varier les niveaux de langue (familier, courant, soutenu) et à utiliser des connecteurs logiques justes (toutefois, par conséquent, en outre) pour structurer sa pensée avec clarté.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Confondre champ lexical (plusieurs mots d’un thème) et champ sémantique (plusieurs sens d’un même mot). 2) Confondre métaphore (ressemblance implicite) et métonymie (lien logique de contiguïté, ex. : le contenant pour le contenu). 3) Employer des mots familiers dans un devoir de BFEM.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle figure de style unit deux termes contradictoires comme « un silence assourdissant » ?', options: ['Une périphrase', 'Un oxymore', 'Une métonymie', 'Une anaphore'], correctIndex: 1, explanation: 'Silence + assourdissant côte à côte = oxymore.' },
      { id: 'q2', question: 'Dire « le pays de la Teranga » pour désigner le Sénégal est :', options: ['Une périphrase', 'Un oxymore', 'Une allitération', 'Une litote'], correctIndex: 0, explanation: 'La périphrase remplace un nom par une définition ou caractéristique imagée.' },
      { id: 'q3', question: 'Dire « J’ai lu tout Mariama Bâ » pour « tous ses romans » est :', options: ['Une métonymie', 'Une gradation', 'Une comparaison', 'Un euphémisme'], correctIndex: 0, explanation: 'On désigne l’œuvre par le nom de son auteure (métonymie).' },
      { id: 'q4', question: 'Un mot qui possède plusieurs sens différents selon le contexte est dit :', options: ['Monosémique', 'Polysémique', 'Synonyme', 'Antonyme'], correctIndex: 1, explanation: 'Poly = plusieurs, sème = sens.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Identifier les figures', statement: 'Nommer la figure : 1) « La salle a applaudi avec chaleur. » 2) « C’est une douce violence. » 3) « L’astre du jour se couche. »', solution: '1) Métonymie (contenant pour contenu : le public) ; 2) Oxymore ; 3) Périphrase (le Soleil).' },
      { id: 'ex2', title: 'Exercice 2 : Polysémie', statement: 'Employer le mot « racine » dans deux phrases aux sens différents.', solution: '1) Les racines du baobab s’enfoncent dans le sol. 2) La racine carrée de 16 vaut 4 (ou la racine d’un mot).' },
      { id: 'ex3', title: 'Exercice 3 : Préciser le vocabulaire', statement: 'Remplacer « chose » dans « La pollution est une chose grave ». ', solution: '« La pollution est un fléau grave » (ou un problème / phénomène).' }
    ],
    memo: ['Polysémie = plusieurs sens ; Champ sémantique ≠ champ lexical.', 'Figures 3ème : oxymore, métonymie, périphrase, ironie/antiphrase.'],
    lexicon: [{ term: 'Oxymore', def: 'Figure de style qui juxtapose deux mots de sens opposé pour créer une image frappante.' }]
  }),
  buildFr3Lesson({
    id: '3eme-fr-05-oeuvre-integrale',
    part: 'Partie 2 : Lecture',
    chapter: 'Chapitre 5 : Lire une œuvre intégrale',
    title: 'Lire une œuvre intégrale',
    description: 'Étude approfondie d’une œuvre intégrale au programme de 3ème (ex. : « Une si longue lettre » de Mariama Bâ, « Vol de nuit », « Le Lion et la Perle » de Wole Soyinka ou théâtre classique) : contexte, personnages, thèmes et portée.',
    duration: '12 h',
    tags: ['Œuvre intégrale', 'Littérature africaine', 'Mariama Bâ', 'BFEM'],
    objectives: ['Analyser la structure, le genre et le contexte historique et social d’une œuvre intégrale.', 'Étudier l’évolution des personnages et les grands thèmes (condition féminine, tradition/modernité, engagement).', 'Mobiliser des exemples précis de l’œuvre dans une dissertation au BFEM.'],
    prerequisites: ['Lecture d’un roman (4ème) et genres littéraires.'],
    sections: [
      { id: 'sec-1', title: '1. Situer l’œuvre dans son genre et son contexte', paragraphs: ['En 3ème, l’étude d’une œuvre intégrale (roman épistolaire comme « Une si longue lettre » de Mariama Bâ, pièce de théâtre comme « Le Lion et la Perle » de Wole Soyinka, ou recueil engagé) demande de comprendre son auteur, son époque (ex. : le Sénégal post-indépendance) et son genre.'] },
      { id: 'sec-2', title: '2. Analyser personnages et conflits de valeurs', paragraphs: ['On étudie les valeurs portées par les personnages : par exemple, chez Mariama Bâ, Ramatoulaye incarne l’éducation, la dignité et la lucidité face aux épreuves (polygamie, veuvage), tandis qu’Aïssatou choisit la rupture et l’émancipation.'] },
      { id: 'sec-3', title: '3. Utiliser l’œuvre le jour du BFEM', paragraphs: ['Une œuvre intégrale bien maîtrisée fournit des exemples littéraires précis et convaincants pour illustrer les sujets de dissertation sur l’éducation, le rôle des femmes, la tradition ou l’engagement.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Quel est le genre littéraire de « Une si longue lettre » de Mariama Bâ ?', options: ['Une pièce de théâtre', 'Un roman épistolaire (sous forme de lettre)', 'Un poème épique', 'Un fait divers'], correctIndex: 1, explanation: 'Ramatoulaye écrit une longue lettre à son amie Aïssatou pendant sa retraite de veuvage.' },
      { id: 'q2', question: 'Quel auteur nigérian prix Nobel a écrit la comédie « Le Lion et la Perle » ?', options: ['Wole Soyinka', 'Aimé Césaire', 'Molière', 'Birago Diop'], correctIndex: 0, explanation: 'Wole Soyinka reçut le prix Nobel de littérature en 1986.' },
      { id: 'q3', question: 'Quel thème majeur traverse de nombreuses œuvres africaines étudiées en 3ème ?', options: ['La tension entre tradition et modernité, l’éducation et la condition féminine', 'La conquête spatiale', 'La préhistoire glaciaire', 'Les recettes de cuisine'], correctIndex: 0, explanation: 'Ces thèmes sociaux et culturels sont centraux au BFEM.' },
      { id: 'q4', question: 'À quoi sert la maîtrise d’une œuvre intégrale à l’épreuve écrite du BFEM ?', options: ['À nourrir les exemples de la dissertation', 'À remplacer la dictée', 'À éviter de lire le sujet', 'À rien'], correctIndex: 0, explanation: 'Citer précisément personnages et scènes valorise une copie de dissertation.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Fiche de synthèse', statement: 'Rédiger en 4 lignes la fiche d’identité de « Une si longue lettre » (auteure, genre, narratrice, thèmes).', solution: 'Auteure : Mariama Bâ (Sénégal, 1979). Genre : roman épistolaire. Narratrice : Ramatoulaye écrivant à Aïssatou. Thèmes : condition de la femme, amitié, éducation, polygamie, tradition et modernité.' },
      { id: 'ex2', title: 'Exercice 2 : Comparer deux personnages', statement: 'Comparer l’attitude de Ramatoulaye et celle d’Aïssatou face au second mariage de leur époux.', solution: 'Aïssatou refuse et divorce pour reprendre son indépendance ; Ramatoulaye choisit de rester tout en affirmant sa dignité morale et sa voix critique.' },
      { id: 'ex3', title: 'Exercice 3 : Exemple en dissertation', statement: 'Sur le thème « L’école est un facteur d’émancipation », quel exemple tirer d’une œuvre étudiée ?', solution: 'Dans « Une si longue lettre », l’instruction permet à Ramatoulaye (institutrice) et à Aïssatou (interprète) d’être autonomes et de défendre leurs choix.' }
    ],
    memo: ['Œuvre intégrale = contexte + genre + personnages + thèmes + citations/exemples pour le BFEM.'],
    lexicon: [{ term: 'Roman épistolaire', def: 'Roman composé d’une ou de plusieurs lettres échangées entre des personnages.' }]
  }),
  buildFr3Lesson({
    id: '3eme-fr-06-resumer-discuter',
    part: 'Partie 3 : Expression écrite',
    chapter: 'Chapitre 6 : Résumer et discuter',
    title: 'Résumer et discuter un texte argumentatif',
    description: 'Technique du résumé de texte (fidélité, reformulation sans jugement, respect du quart/tiers de mots) et de la discussion critique (thèse, antithèse, synthèse).',
    duration: '8 h',
    tags: ['Résumé', 'Discussion', 'Reformulation', 'BFEM'],
    objectives: ['Repérer la thèse et les étapes logiques d’un texte argumentatif.', 'Résumer fidèlement sans recopier ni commenter, en respectant la limite de mots.', 'Discuter la thèse de l’auteur de façon nuancée.'],
    prerequisites: ['Connecteurs logiques et paragraphe argumentatif (4ème).'],
    sections: [
      { id: 'sec-1', title: '1. Les règles d’or du résumé', paragraphs: ['1) Garder le même système d’énonciation que l’auteur (si l’auteur dit « nous », on garde « nous », jamais « l’auteur dit que... »).\n2) Reformuler avec ses propres mots sans recopier de phrases entières.\n3) Rester fidèle et neutre (ne rien ajouter, ne pas critiquer).\n4) Respecter la longueur imposée (souvent 1/4 ou 1/3 du texte, avec une marge de ±10 %).'] },
      { id: 'sec-2', title: '2. Méthode pas à pas', paragraphs: ['Lire le texte, encadrer les connecteurs logiques, souligner l’idée directrice de chaque paragraphe, rédiger en enchaînant les idées avec des liens logiques clairs, puis compter les mots !'] },
      { id: 'sec-3', title: '3. Discuter une thèse', paragraphs: ['Après avoir résumé ou analysé le texte, discuter consiste à montrer d’abord en quoi l’auteur a raison (1re partie), puis à montrer les limites ou nuances de sa position (2e partie).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Dans un résumé de texte, doit-on écrire « L’auteur pense que... » ?', options: ['Oui, à chaque phrase', 'Non, on garde l’énonciation directe du texte sans parler de « l’auteur »', 'Seulement à la fin', 'Oui, pour faire plus long'], correctIndex: 1, explanation: 'Un résumé contracte le texte en gardant sa voix directe, sans le commenter de l’extérieur.' },
      { id: 'q2', question: 'Un texte fait 240 mots et la consigne demande un résumé au quart (± 10 %). Combien de mots faut-il viser ?', options: ['60 mots (entre 54 et 66)', '120 mots', '200 mots', '20 mots'], correctIndex: 0, explanation: '240 / 4 = 60 mots.' },
      { id: 'q3', question: 'Que faut-il absolument éviter dans un résumé ?', options: ['Le copier-coller de phrases entières et les opinions personnelles', 'Les connecteurs logiques', 'La fidélité aux idées', 'Le comptage des mots'], correctIndex: 0, explanation: 'Il faut reformuler avec ses propres mots et rester strictement fidèle.' },
      { id: 'q4', question: 'Que signifie « discuter » la thèse d’un texte ?', options: ['Répéter le texte', 'Examiner ses arguments favorables puis ses limites ou nuances', 'Insulter l’auteur', 'Ne donner qu’un seul avis sans nuance'], correctIndex: 1, explanation: 'La discussion pèse le pour et le contre.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Reformuler sans copier', statement: 'Résumer en 12 mots maximum : « Les écrans, lorsqu’ils sont utilisés tard le soir par les collégiens, perturbent gravement la qualité de leur sommeil et réduisent leur attention en classe le lendemain. »', solution: 'L’usage tardif des écrans nuit au sommeil et à l’attention scolaire. (12 mots)' },
      { id: 'ex2', title: 'Exercice 2 : Calculer la marge', statement: 'Pour un texte de 320 mots résumé au quart (± 10 %), quelle est la fourchette autorisée ?', solution: 'Quart = 80 mots ; 10 % de 80 = 8 mots → entre 72 et 88 mots.' },
      { id: 'ex3', title: 'Exercice 3 : Plan de discussion', statement: 'Sujet : « L’usage du téléphone portable doit-il être totalement interdit aux jeunes ? » Donner les 2 parties de la discussion.', solution: 'I. Les dangers qui justifient une limitation stricte (distraction, sommeil, cyberharcèlement). II. Les limites d’une interdiction totale (outil de sécurité et de recherche pédagogique s’il est encadré).' }
    ],
    memo: ['Résumé : même énonciation, reformulation personnelle, zéro jugement, respect strict du nombre de mots.', 'Discussion : I. Ce qui justifie la thèse / II. Nuances et limites.'],
    lexicon: [{ term: 'Reformuler', def: 'Exprimer exactement la même idée avec d’autres mots et une syntaxe plus concise.' }]
  }),
  buildFr3Lesson({
    id: '3eme-fr-07-dissertation',
    part: 'Partie 3 : Expression écrite',
    chapter: 'Chapitre 7 : La dissertation au BFEM',
    title: 'La dissertation',
    description: 'Maîtriser l’épreuve reine de rédaction au BFEM : comprendre le sujet (dialectique ou thématique), problématiser, bâtir un plan équilibré, rédiger introduction, transitions et conclusion.',
    duration: '10 h',
    tags: ['Dissertation', 'Plan dialectique', 'Problématique', 'BFEM'],
    objectives: ['Distinguer un sujet appelant un plan dialectique (thèse/antithèse) d’un sujet thématique/analytique.', 'Rédiger une introduction et une conclusion modèles de niveau BFEM.', 'Argumenter avec rigueur en s’appuyant sur la littérature et l’expérience sociale.'],
    prerequisites: ['Initiation à l’argumentation (4ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Choisir le bon plan selon la consigne',
        paragraphs: [
          'La première étape au brouillon consiste à analyser attentivement les mots-clés du sujet et la consigne pour dégager le problème posé sans faire de hors-sujet.',
          'Selon la formulation de la question, on choisit un plan dialectique, comparatif ou analytique afin d’organiser ses arguments de manière progressive et équilibrée.'
        ],
        table: { headers: ['Consigne du sujet', 'Type de plan adapté'], rows: [['« Partagez-vous cet avis ? », « Discutez cette affirmation », « Dans quelle mesure... ? »', 'Plan dialectique : I. Thèse (ce qui est vrai) / II. Antithèse (limites, point de vue opposé) / (III. Synthèse)'], ['« Quels sont les avantages et les dangers de... ? »', 'Plan comparatif en 2 parties : I. Avantages / II. Dangers ou limites'], ['« Montrez que... », « Quelles sont les causes et solutions de... ? »', 'Plan analytique / thématique : I. Causes / II. Conséquences / III. Solutions']] }
      },
      {
        id: 'sec-2',
        title: '2. L’introduction et la conclusion',
        paragraphs: [
          'Introduction : 1) Amorce générale (constat, fait culturel ou citation pertinente) ; 2) Rappel ou reformulation fidèle du sujet ; 3) Problématique formulée sous forme de question claire ; 4) Annonce nette du plan sans lourdeur.',
          'Conclusion : 1) Bilan synthétique des parties répondant directement à la problématique ; 2) Ouverture pertinente vers un enjeu plus large, sans jamais introduire de nouvel argument oublié dans le développement.'
        ],
        callouts: [{ type: 'astuce', title: 'Exemple d’ouverture réussie', body: 'Sur un sujet portant sur l’éducation numérique au Sénégal : « À l’heure où les plateformes éducatives comme Daraji facilitent l’accès au savoir dans toutes les régions, il reste essentiel de former les élèves à l’esprit critique. »' }]
      },
      {
        id: 'sec-3',
        title: '3. Soigner le développement',
        paragraphs: [
          'Chaque paragraphe argumentatif suit une structure rigoureuse : une idée directrice annoncée clairement, une explication logique et un exemple précis tiré des œuvres au programme (ex. : Une si longue lettre de Mariama Bâ, Sous l’orage de Seydou Badian) ou de la société sénégalaise.',
          'Sur la copie, il faut sauter des lignes entre l’introduction, les grandes parties et la conclusion, marquer les alinéas au début de chaque paragraphe et rédiger une phrase de transition entre les parties.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Donner son avis personnel (« je pense que ») dès l’introduction avant d’avoir débattu. 2) Rédiger une simple liste d’exemples sans idée directrice ni explication. 3) Oublier les transitions entre la thèse et l’antithèse. 4) Raconter le résumé d’un roman au lieu de l’utiliser comme preuve d’un argument.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel plan appelle la question « Partagez-vous cette opinion ? » ?', options: ['Un plan dialectique (Thèse / Antithèse / Synthèse)', 'Un récit chronologique', 'Une lettre administrative', 'Un portrait'], correctIndex: 0, explanation: 'On examine le bien-fondé de l’opinion puis ses limites/nuances.' },
      { id: 'q2', question: 'Où place-t-on l’annonce du plan ?', options: ['À la fin de la conclusion', 'À la fin de l’introduction', 'Au milieu de la 2e partie', 'Dans le titre'], correctIndex: 1, explanation: 'L’introduction s’achève par l’annonce claire des parties.' },
      { id: 'q3', question: 'À quoi sert une phrase de transition entre la Partie I et la Partie II ?', options: ['À relier logiquement les deux parties (bilan + annonce de la suite)', 'À allonger inutilement la copie', 'À répéter l’introduction', 'À poser une devinette'], correctIndex: 0, explanation: 'Elle assure la fluidité et la cohérence du raisonnement.' },
      { id: 'q4', question: 'Dans un devoir de dissertation, les exemples servent à :', options: ['Remplacer les arguments', 'Illustrer et prouver concrètement chaque argument', 'Faire joli sans lien avec le sujet', 'Commencer l’introduction uniquement'], correctIndex: 1, explanation: 'Argument (idée abstraite) + Exemple (preuve concrète) forment un couple indissociable.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Trouver le plan', statement: 'Sujet : « La télévision et internet éloignent-ils les jeunes de la lecture ? Discutez. » Proposer un plan en 2 parties.', solution: 'I. En quoi les écrans peuvent détourner les jeunes des livres (facilité, distraction, manque de temps). II. Comment ces outils peuvent aussi encourager la lecture (livres numériques, documentaires, goût de la recherche) si l’usage est équilibré.' },
      { id: 'ex2', title: 'Exercice 2 : Rédiger une problématique', statement: 'Formuler la problématique du sujet précédent.', solution: '« Dans quelle mesure les médias numériques constituent-ils un frein à la lecture chez les jeunes, ou peuvent-ils au contraire la compléter ? »' },
      { id: 'ex3', title: 'Exercice 3 : Transition', statement: 'Rédiger la transition entre I et II du sujet précédent.', solution: '« S’il est vrai qu’un usage excessif des écrans nuit parfois à la lecture, on peut toutefois se demander s’ils ne peuvent pas aussi devenir des alliés du savoir. »' }
    ],
    memo: ['Introduction : Amorce → Sujet → Problématique → Annonce du plan.', 'Développement : 2 ou 3 parties équilibrées avec transitions et exemples précis.', 'Conclusion : Bilan + réponse nette + ouverture.'],
    lexicon: [{ term: 'Plan dialectique', def: 'Plan argumentatif examinant d’abord une thèse, puis ses limites ou la thèse opposée, avant de conclure.' }]
  }),
  buildFr3Lesson({
    id: '3eme-fr-08-commentaire-compose',
    part: 'Partie 3 : Expression écrite',
    chapter: 'Chapitre 8 : Le commentaire composé',
    title: 'Le commentaire composé',
    description: 'Découvrir l’épreuve du commentaire composé : analyser un texte littéraire (roman, poème, théâtre) en liant le fond (thèmes, idées) et la forme (procédés grammaticaux et stylistiques) autour de 2 axes.',
    duration: '10 h',
    tags: ['Commentaire composé', 'Axes de lecture', 'Procédés', 'BFEM'],
    objectives: ['Dégager deux ou trois grands axes d’analyse (centres d’intérêt) à partir d’un texte littéraire.', 'Associer toujours citations précises, procédés d’écriture et interprétation (fond + forme).', 'Rédiger l’introduction, un paragraphe de commentaire et la conclusion.'],
    prerequisites: ['Figures de style, versification et points de vue narratifs.'],
    sections: [
      { id: 'sec-1', title: '1. Qu’est-ce que le commentaire composé ?', paragraphs: ['À la différence de l’explication linéaire, le commentaire composé regroupe les remarques sur un texte littéraire autour de 2 ou 3 grands axes de lecture (thèmes principaux). Il ne sépare jamais le fond (ce que dit le texte) et la forme (comment il le dit : champs lexicaux, figures de style, temps verbaux, ponctuation).'] },
      { id: 'sec-2', title: '2. La règle d’or : Citer → Nommer le procédé → Interpréter', paragraphs: ['Chaque paragraphe suit cette démarche : 1) Idée directrice ; 2) Citation courte entre guillemets ; 3) Identification précise du procédé (métaphore, champ lexical de..., imparfait, phrase exclamative) ; 4) Effet produit / interprétation (« Cela montre que... »).'] },
      { id: 'sec-3', title: '3. Plan d’ensemble', paragraphs: ['Introduction (auteur, œuvre, nature/genre, thème, problématique, annonce des axes) → Développement en 2 axes (2 à 3 sous-parties chacun) → Conclusion (bilan + ouverture vers un autre texte).'] }
    ],
    quiz: [
      { id: 'q1', question: 'Comment organise-t-on le développement d’un commentaire composé ?', options: ['Ligne par ligne du début à la fin', 'Par grands axes de lecture (centres d’intérêt) mêlant fond et forme', 'En séparant totalement les idées et le style', 'En résumant simplement le texte'], correctIndex: 1, explanation: 'Le commentaire composé est thématique et unit toujours sens et procédés.' },
      { id: 'q2', question: 'Quel trio structure chaque remarque dans un commentaire ?', options: ['Citation → Procédé → Interprétation', 'Résumé → Paraphrase → Titre', 'Introduction → Date → Signature', 'Définition → Calcul → Unité'], correctIndex: 0, explanation: 'On prouve par une citation, on nomme l’outil stylistique/grammatical et on explique son effet.' },
      { id: 'q3', question: 'Quel défaut consiste à redire le texte sans analyser les procédés ?', options: ['La paraphrase', 'L’anaphore', 'La focalisation', 'L’oxymore'], correctIndex: 0, explanation: 'Le commentaire analyse, il ne paraphrase pas.' },
      { id: 'q4', question: 'Que contient l’introduction d’un commentaire composé ?', options: ['Présentation du texte, idée générale/problématique et annonce des axes', 'Seulement la biographie longue de l’auteur', 'Le texte recopié', 'La conclusion'], correctIndex: 0, explanation: 'Présentation + problématique + annonce des axes.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Analyser un vers', statement: 'Commenter cette phrase : « La mer en furie rugissait contre les rochers. » (Citer, nommer 2 procédés, interpréter).', solution: 'L’auteur utilise une personnification (« en furie », « rugissait ») et un champ lexical de la violence pour montrer la puissance menaçante et presque animale de l’océan.' },
      { id: 'ex2', title: 'Exercice 2 : Trouver deux axes', statement: 'Un poème évoque d’abord la beauté paisible d’un village au lever du jour, puis la nostalgie du poète exilé loin de sa terre. Proposer deux axes.', solution: 'I. La célébration d’un paysage matinal harmonieux. II. L’expression nostalgique de l’éloignement et de l’attachement à la terre natale.' },
      { id: 'ex3', title: 'Exercice 3 : Éviter la paraphrase', statement: 'Transformer cette paraphrase en commentaire : « Le poète dit qu’il est très triste. »', solution: '« L’usage du champ lexical de la douleur et des phrases exclamatives traduit la profonde mélancolie du poète. »' }
    ],
    memo: ['Fond + Forme unis dans 2 ou 3 axes thématiques.', 'Réflexe : Idée + Citation + Procédé nommé + Interprétation.'],
    lexicon: [{ term: 'Axe de lecture', def: 'Grande idée directrice autour de laquelle s’organise une partie d’un commentaire composé.' }]
  })
];
