export const LESSONS_4EME_FRANCAIS_PART2 = [
  {
    id: '4eme-fr-08-phrase-mise-en-relief',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Étude de la langue',
    chapter: 'Chapitre 8 : La phrase et ses fonctions',
    title: 'La phrase : types, formes, fonctions et mise en relief',
    description: 'Types et formes de phrases (emphatique, passive, négative), fonctions essentielles (sujet, COD, COI, attribut, apposition, épithète détachée) et procédés de mise en relief (c’est... qui/que, détachement).',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Phrase emphatique', 'Mise en relief', 'Apposition', 'Fonctions'],
    objectives: [
      'Combiner les types et les formes de phrases (dont la forme emphatique).',
      'Identifier les fonctions grammaticales essentielles et l’apposition.',
      'Mettre un groupe en relief avec les présentatifs (c’est... qui/que) ou le détachement avec reprise pronominale.'
    ],
    prerequisites: ['Connaître les types de phrases et les compléments d’objet (5ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les formes de phrases et la forme emphatique',
        paragraphs: [
          'Toute phrase possède un type (déclaratif, interrogatif, injonctif/impératif) auquel s’ajoutent des formes : négative, passive, impersonnelle, exclamative et emphatique.',
          'La forme emphatique sert à insister sur un élément précis de la phrase (le mettre en relief).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Les procédés de mise en relief',
        table: {
          headers: ['Procédé', 'Construction', 'Exemple'],
          rows: [
            ['Présentatif c’est... qui / que', 'Encadre le mot à souligner', '« C’est Aminata qui » a gagné le prix. / « C’est ce livre que » je préfère.'],
            ['Détachement + reprise', 'Place le groupe en tête (ou fin) et le reprend par un pronom', '« Ce roman », je « l’ »ai lu deux fois !'],
            ['Apposition', 'Nom ou adjectif détaché par une virgule qualifiant le nom', '« Fatigué par la marche », Moussa s’assit.']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Accord avec le présentatif c’est... qui et erreurs fréquentes',
        paragraphs: [
          'Après « C’est ... qui », le verbe de la proposition subordonnée relative s’accorde toujours en personne et en nombre avec l’antécédent mis en relief : « C’est moi qui viens », « C’est toi qui as raison », « Ce sont eux qui partent » (à l’écrit soutenu, on emploie « ce sont » devant un nom ou pronom pluriel).',
          'Dans une rédaction, la mise en relief permet d’insister sur une information importante sans alourdir le style.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Erreurs fréquentes à éviter',
            body: '1) Ne confonds pas « C’est … qui » (pour mettre en relief le SUJET) et « C’est … que » (pour mettre en relief un COMPLÉMENT : COD, COI ou CC).\n2) N’accorde pas le verbe à la 3e personne du singulier après « C’est moi qui… » : on écrit « C’est moi qui suis » (jamais *qui est).'
          }
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle phrase met en relief le COD « cette chanson » ?', options: ['J’aime cette chanson.', 'C’est cette chanson que j’aime.', 'J’aime beaucoup chanter.', 'Cette chanson est belle.'], correctIndex: 1, explanation: '« C’est ... que » encadre le COD « cette chanson ».' },
      { id: 'q2', question: 'Dans « Épuisé par la chaleur, le coureur ralentit », quelle est la fonction de « Épuisé par la chaleur » ?', options: ['COD', 'Adjectif mis en apposition (épithète détachée)', 'Sujet', 'Attribut du COD'], correctIndex: 1, explanation: 'Séparé du nom par une virgule, il est en apposition.' },
      { id: 'q3', question: 'Compléter correctement : « C’est toi qui ... raison. »', options: ['a', 'as', 'avons', 'ont'], correctIndex: 1, explanation: '« qui » reprend « toi » (2e pers. sing.) → « as ».' },
      { id: 'q4', question: 'Quel procédé est utilisé dans « Mon voisin, je lui parle tous les matins » ?', options: ['Détachement en tête avec reprise pronominale (« lui »)', 'Voix passive', 'Forme impersonnelle', 'Subordination relative'], correctIndex: 0, explanation: '« Mon voisin » est détaché puis repris par « lui ».' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Mettre en relief', statement: 'Mettre en relief le sujet puis le COD dans : « Le griot raconte une belle légende. »', solution: 'Sujet : « C’est le griot qui raconte une belle légende. »\nCOD : « C’est une belle légende que raconte le griot. »' },
      { id: 'ex2', title: 'Exercice 2 : Détachement et pronom', statement: 'Transformer par détachement en tête de phrase : « Nous attendons les résultats avec impatience. »', solution: '« Les résultats, nous les attendons avec impatience. »' },
      { id: 'ex3', title: 'Exercice 3 : Accord après qui', statement: 'Compléter : « C’est nous qui (finir) le projet aujourd’hui. »', solution: '« finissons » (accord avec « nous »).' }
    ],
    memo: ['Forme emphatique = mise en relief par c’est... qui (sujet) / c’est... que (complément) ou détachement + pronom.', 'Le verbe après « qui » s’accorde avec l’antécédent.'],
    lexicon: [
      { term: 'Emphase', def: 'Procédé grammatical qui met en valeur un mot ou un groupe dans la phrase.' }
    ]
  },
  {
    id: '4eme-fr-09-circonstances-paroles-rapportees',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Étude de la langue',
    chapter: 'Chapitre 9 : Circonstances et discours rapporté',
    title: 'Exprimer les circonstances et rapporter des paroles',
    description: 'Propositions subordonnées circonstancielles (temps, cause, conséquence, but, condition, concession) et passage du discours direct au discours indirect (concordance des temps).',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Circonstancielles', 'Cause / Conséquence', 'Discours indirect', 'Concordance'],
    objectives: [
      'Identifier et exprimer les principales nuances circonstancielles (temps, cause, conséquence, but, condition, opposition).',
      'Choisir le bon mode (indicatif ou subjonctif) après les conjonctions de subordination.',
      'Transposer des paroles du discours direct au discours indirect en adaptant pronoms, temps et repères.'
    ],
    prerequisites: ['Distinguer phrase simple et phrase complexe (5ème).'],
    diagram: 'complexSentence',
    sections: [
      {
        id: 'sec-1',
        title: '1. Les propositions subordonnées circonstancielles',
        table: {
          headers: ['Nuance', 'Conjonctions + mode', 'Exemple'],
          rows: [
            ['Temps', 'quand, lorsque, dès que (+ indicatif) ; avant que (+ subjonctif)', '« Dès qu’il arrive », nous commençons.'],
            ['Cause', 'parce que, puisque, comme (+ indicatif)', 'Il réussit « parce qu’il travaille ».'],
            ['Conséquence', 'si bien que, de sorte que, tellement... que (+ indicatif)', 'Il pleut fort, « si bien que la rue est inondée ».'],
            ['But', 'pour que, afin que (+ subjonctif)', 'Je t’aide « pour que tu comprennes ».'],
            ['Concession / Opposition', 'bien que, quoique (+ subjonctif) ; alors que (+ indicatif)', '« Bien qu’il soit fatigué », il continue.']
          ]
        }
      },
      {
        id: 'sec-2',
        title: '2. Discours direct et discours indirect',
        paragraphs: [
          'Au discours direct, on cite exactement les paroles avec deux-points et guillemets. Au discours indirect, on les intègre dans une subordonnée (« il dit que... », « elle demande si... ») sans guillemets.',
          'Lorsque le verbe introducteur est au passé (« il a dit », « elle déclara »), il faut appliquer la concordance des temps : présent → imparfait ; passé composé → plus-que-parfait ; futur → conditionnel présent ; « demain » → « le lendemain ».'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Rapporter une question ou un ordre',
        paragraphs: [
          'Question fermée : « Viens-tu ? » → Il demande « si » je viens. Question ouverte : « Où vas-tu ? » → Il demande « où » je vais (jamais « est-ce que » au discours indirect !). Ordre : « Sortez ! » → Il ordonne « de » sortir.'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quel mode emploie-t-on toujours après « pour que » et « bien que » ?', options: ['L’indicatif', 'Le subjonctif', 'L’impératif', 'Le conditionnel'], correctIndex: 1, explanation: 'But (pour que, afin que) et concession (bien que, quoique) exigent le subjonctif.' },
      { id: 'q2', question: 'Transposer au discours indirect : Awa a dit : « Je partirai demain. »', options: ['Awa a dit qu’elle partirait le lendemain.', 'Awa a dit qu’elle partira demain.', 'Awa a dit si elle part.', 'Awa a dit de partir.'], correctIndex: 0, explanation: 'Verbe introducteur au passé : je → elle ; futur → conditionnel ; demain → le lendemain.' },
      { id: 'q3', question: 'Transposer : Le professeur demande : « Est-ce que vous avez compris ? »', options: ['Le professeur demande est-ce que nous avons compris.', 'Le professeur demande si nous avons compris.', 'Le professeur demande que nous avons compris.', 'Le professeur demande pourquoi.'], correctIndex: 1, explanation: 'Une question fermée est introduite par « si » au discours indirect.' },
      { id: 'q4', question: 'Quelle nuance exprime « tellement... que » ?', options: ['La cause', 'La conséquence', 'Le but', 'La condition'], correctIndex: 1, explanation: '« si/tellement ... que » exprime l’intensité suivie de sa conséquence.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Cause ou conséquence ?', statement: 'Identifier la nuance : 1) « Comme il faisait chaud, nous sommes restés à l’ombre. » 2) « Il faisait si chaud que nous sommes restés à l’ombre. »', solution: '1) Cause (« Comme... ») ; 2) Conséquence (« si ... que »).' },
      { id: 'ex2', title: 'Exercice 2 : Passer au discours indirect', statement: 'Moussa déclara à son ami : « J’ai terminé mon devoir hier. »', solution: 'Moussa déclara à son ami qu’il avait terminé son devoir la veille.' },
      { id: 'ex3', title: 'Exercice 3 : Choisir le mode', statement: 'Conjuguer correctement : « Bien qu’il (pleuvoir), ils sortent. »', solution: 'Bien qu’il pleuve (subjonctif présent).' }
    ],
    memo: ['pour que / bien que / avant que + subjonctif.', 'Discours indirect au passé : présent → imparfait ; passé composé → plus-que-parfait ; futur → conditionnel.'],
    lexicon: [
      { term: 'Concordance des temps', def: 'Adaptation du temps d’un verbe subordonné en fonction du temps du verbe principal.' }
    ]
  },
  {
    id: '4eme-fr-10-systeme-verbal',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Étude de la langue',
    chapter: 'Chapitre 10 : Le système verbal',
    title: 'Le système verbal : modes, temps et aspects',
    description: 'Modes personnels (indicatif, subjonctif, impératif, conditionnel) et impersonnels (infinitif, participe, gérondif), aspect accompli/inaccompli, borné/non borné et maîtrise de la conjugaison.',
    duration: '8 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Modes verbaux', 'Aspects', 'Subjonctif', 'Gérondif'],
    objectives: [
      'Distinguer les modes personnels et les modes impersonnels du verbe.',
      'Comprendre la notion d’aspect verbal (accompli/inaccompli ; action bornée/en cours).',
      'Maîtriser les conjugaisons délicates de l’indicatif, du subjonctif présent et du conditionnel.'
    ],
    prerequisites: ['Connaître les temps simples et composés de l’indicatif (5ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Modes personnels et modes impersonnels',
        paragraphs: [
          'Les modes personnels varient selon la personne (je, tu, il...) : indicatif (réalité, certitude), subjonctif (souhait, doute, nécessité), impératif (ordre, conseil) et conditionnel (hypothèse, politesse, futur dans le passé).',
          'Les modes impersonnels ne se conjuguent pas aux personnes : infinitif (chanter), participe (présent chantant / passé chanté) et gérondif (en chantant).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. L’aspect verbal : comment l’action est envisagée',
        paragraphs: [
          'Au-delà de l’époque (passé/présent/futur), le temps montre l’aspect de l’action : les temps simples expriment l’aspect inaccompli (action en train de se dérouler : « il lit »), tandis que les temps composés expriment l’aspect accompli (action achevée : « il a lu »).',
          'Dans le passé, l’imparfait présente l’action sans limites nettes (non bornée), alors que le passé simple la montre délimitée dans le temps (aspect global/borné).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Participe présent, adjectif verbal et gérondif',
        paragraphs: [
          'Le participe présent est invariable (« Des enfants courant dans la cour ») ; l’adjectif verbal s’accorde (« Des eaux courantes ») ; le gérondif (en + participe présent) exprime la simultanéité ou le moyen (« Il révise en écoutant le cours »).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Lequel de ces modes est un mode impersonnel ?', options: ['Le subjonctif', 'L’infinitif (et le participe)', 'L’impératif', 'Le conditionnel'], correctIndex: 1, explanation: 'Infinitif et participe ne prennent pas de marques de personne.' },
      { id: 'q2', question: 'Quel aspect expriment les temps composés (passé composé, plus-que-parfait) ?', options: ['L’aspect inaccompli', 'L’aspect accompli (action achevée)', 'L’ordre', 'L’hypothèse'], correctIndex: 1, explanation: 'Un temps composé présente l’action comme accomplie.' },
      { id: 'q3', question: 'Dans « Elle chante en marchant », quelle est la forme de « en marchant » ?', options: ['Un gérondif', 'Un adjectif verbal', 'Un subjonctif', 'Un participe passé'], correctIndex: 0, explanation: '« en + participe présent » est le gérondif.' },
      { id: 'q4', question: 'Quelle forme est un participe présent invariable ?', options: ['Des filles souriantes', 'Des filles souriant à leurs amies', 'Des robes brillantes', 'Des histoires amusantes'], correctIndex: 1, explanation: 'Suivi d’un complément (« à leurs amies »), « souriant » est participe présent, donc invariable.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Identifier le mode', statement: 'Donner le mode de chaque verbe : 1) « Venez ici ! » 2) « Il faut qu’il parte. » 3) « En courant, il est tombé. »', solution: '1) Impératif ; 2) Subjonctif ; 3) Gérondif (mode participe précédé de en).' },
      { id: 'ex2', title: 'Exercice 2 : Participe présent ou adjectif verbal ?', statement: 'Accorder si nécessaire : 1) Des élèves (obéir → obéissant) à leurs maîtres. 2) Des élèves très (obéissant).', solution: '1) obéissant (participe présent invariable car suivi du COI) ; 2) obéissants (adjectif verbal variable).' },
      { id: 'ex3', title: 'Exercice 3 : Accompli / inaccompli', statement: 'Comparer « Je lis ce roman » et « J’ai lu ce roman » sur le plan de l’aspect.', solution: '« Je lis » : aspect inaccompli (action en cours). « J’ai lu » : aspect accompli (action achevée).' }
    ],
    memo: ['Modes personnels : indicatif, subjonctif, impératif, conditionnel ; Impersonnels : infinitif, participe.', 'Temps simples = inaccompli ; Temps composés = accompli.', 'Participe présent invariable vs adjectif verbal variable.'],
    lexicon: [
      { term: 'Gérondif', def: 'Forme verbale « en + participe présent » exprimant la simultanéité, le moyen ou la condition.' }
    ]
  },
  {
    id: '4eme-fr-11-ecrire-sans-fautes',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Étude de la langue',
    chapter: 'Chapitre 11 : Orthographe avancée',
    title: 'Écrire sans fautes : accords particuliers, homophones, noms à double genre',
    description: 'Accord des verbes pronominaux, accord de tout / même / quelque, homophones complexes (leur/leurs, quelque/quel que, quoique/quoi que, près/prêt) et noms à double genre ou pluriel particulier.',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Orthographe', 'Pronominaux', 'Homophones', 'Double genre'],
    objectives: [
      'Accorder correctement le participe passé des verbes pronominaux.',
      'Maîtriser les accords de « tout » et les homophones complexes (quel que / quelque, quoique / quoi que, prêt / près).',
      'Connaître les principaux noms qui changent de sens selon leur genre (un/une livre, un/une tour, gens, amour).'
    ],
    prerequisites: ['Maîtriser l’accord du participe passé avec être et avoir (5ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Accord des verbes pronominaux',
        paragraphs: [
          'Les verbes pronominaux (se laver, se téléphoner, s’enfuir) se conjuguent avec « être », mais leur participe passé suit la règle de « avoir » (accord avec le COD s’il est avant) sauf pour les verbes essentiellement pronominaux (s’enfuir, se souvenir) qui s’accordent avec le sujet.',
          'Exemple : « Elles se sont lavées » (se = COD avant → accord) ; mais « Elles se sont lavé les mains » (COD « les mains » après → invariable !) ; « Elles se sont parlé » (parler À quelqu’un → pas de COD → invariable).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Homophones et accords délicats',
        table: {
          headers: ['Formes', 'Règle simple', 'Exemple'],
          rows: [
            ['tout / toute / tous / toutes', 'Devant nom/pronom → variable ; devant adjectif masc. → tout (invariable)', '« Tous » les élèves ; « tout » contents ; « toute » petite (devant consonne fém.).'],
            ['quelque / quel que', 'quelque + nom/adj ; quel(le)(s) que + verbe être/pouvoir au subjonctif', '« Quelques » livres ; « Quelle que » soit ta décision.'],
            ['quoique / quoi que', 'quoique (= bien que) ; quoi que (= quelle que soit la chose que)', '« Quoiqu’ »il pleuve, il sort. « Quoi que » tu dises...'],
            ['près de / prêt à', 'près de = à côté de ; prêt à = disposé à (s’accorde)', 'Elle habite « près de » l’école et est « prête à » partir.']
          ]
        }
      },
      {
        id: 'sec-3',
        title: '3. Noms à double genre et « gens »',
        paragraphs: [
          'Certains noms changent de sens entre le masculin et le féminin : un livre (ouvrage) / une livre (poids/monnaie) ; un tour (promenade) / une tour (édifice) ; un poste (emploi) / la poste (courrier) ; un manche (outil) / une manche (vêtement).',
          'Le nom « gens » est masculin pluriel, sauf pour les adjectifs placés juste avant lui qui se mettent au féminin (« les vieilles gens heureux »).'
        ]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Compléter : « Elles se sont ... pendant une heure au téléphone. »', options: ['parlée', 'parlées', 'parlé', 'parlés'], correctIndex: 2, explanation: 'On parle À quelqu’un : « se » est COI, donc « parlé » reste invariable.' },
      { id: 'q2', question: 'Compléter : « ... soient tes difficultés, ne renonce pas ! »', options: ['Quelque', 'Quelles que', 'Quel que', 'Quelques'], correctIndex: 1, explanation: 'Devant le verbe « soient » (féminin pluriel « tes difficultés »), on écrit « Quelles que » en deux mots.' },
      { id: 'q3', question: 'Compléter : « Les athlètes sont ... à courir le marathon. »', options: ['près', 'prêts', 'prêt', 'prêtes'], correctIndex: 1, explanation: '« disposés à » → adjectif « prêts » (masculin pluriel).' },
      { id: 'q4', question: 'Que désigne « une manche » (au féminin) ?', options: ['La poignée d’un marteau', 'La partie d’un vêtement qui couvre le bras', 'Un ouvrage imprimé', 'Une promenade'], correctIndex: 1, explanation: 'Un manche (d’outil) est masculin ; une manche (de chemise) est féminin.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Accorder les pronominaux', statement: '1) Elles se sont (écrire) des lettres. 2) Elles se sont (rencontrer) au marché. 3) Les oiseaux se sont (envoler).', solution: '1) écrit (COD « des lettres » après) ; 2) rencontrées (« se » = COD avant) ; 3) envolés (essentiellement pronominal → accord avec le sujet).' },
      { id: 'ex2', title: 'Exercice 2 : Choisir l’homophone', statement: 'Compléter : 1) Il travaille ... de chez lui (près/prêt). 2) ... fatigué qu’il soit, il sourit (Quelque / Quel que).', solution: '1) près de ; 2) Quelque (devant adjectif : quelque ... que).' },
      { id: 'ex3', title: 'Exercice 3 : Double genre', statement: 'Donner la différence de sens entre « un voile » et « une voile ».', solution: 'Un voile = tissu léger couvrant le visage ou la tête ; une voile = toile d’un bateau poussée par le vent.' }
    ],
    memo: ['Pronominaux : se demander « quoi ? » ; si « se » est COI (se parler, se téléphoner) → invariable !', 'quel(le) que + verbe ; prêt à (disposé) ≠ près de (proche).'],
    lexicon: [
      { term: 'Verbe essentiellement pronominal', def: 'Verbe qui n’existe qu’à la forme pronominale (s’enfuir, s’envoler, s’évanouir).' }
    ]
  },
  {
    id: '4eme-fr-12-vocabulaire-style',
    isDemo: false,
    status: 'terminée',
    classId: '4eme',
    subjectId: 'francais',
    series: 'Tronc commun',
    categoryId: 'cours',
    part: 'Partie 3 : Étude de la langue',
    chapter: 'Chapitre 12 : Vocabulaire et style',
    title: 'Vocabulaire et style : figures, registres et origine des mots',
    description: 'Étymologie et formation des mots (dérivation, composition, emprunts), nuances de sens (dénotation/connotation) et figures de style de 4ème (antithèse, anaphore, gradation, euphémisme).',
    duration: '6 h',
    offlineReady: true,
    hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/4eme/francais',
    tags: ['Étymologie', 'Connotation', 'Antithèse', 'Anaphore'],
    objectives: [
      'Comprendre la formation des mots (préfixes, suffixes, racines grecques et latines, emprunts).',
      'Distinguer dénotation (sens objectif) et connotation (valeurs affectives ou culturelles).',
      'Identifier et utiliser de nouvelles figures de style : antithèse, anaphore, gradation, euphémisme.'
    ],
    prerequisites: ['Connaître les figures de style de 5ème (comparaison, métaphore, personnification, hyperbole).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Origine et formation des mots',
        paragraphs: [
          'La majorité des mots français viennent du latin et du grec ancien (ex. : chrono = temps → chronologie ; bio = vie → biologie ; aqua = eau → aquatique), enrichis par des emprunts à d’autres langues (arabe : algèbre, café ; anglais : sport, weekend ; langues africaines : baobab, griot).',
          'On forme de nouveaux mots par dérivation (préfixe + radical + suffixe : in-connu, courage-ux) ou par composition (porte-monnaie, chou-fleur).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Dénotation et connotation',
        paragraphs: [
          'La dénotation est le sens neutre et objectif donné par le dictionnaire (« nuit » = période entre le coucher et le lever du soleil). La connotation regroupe les sentiments ou images associés au mot selon le contexte (« nuit » peut évoquer le repos ou l’angoisse).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Figures de style de 4ème',
        table: {
          headers: ['Figure', 'Définition', 'Exemple'],
          rows: [
            ['Antithèse', 'Rapproche deux mots ou idées opposés', '« Je vis, je meurs ; je me brûle et me noie. »'],
            ['Anaphore', 'Répète un même mot ou groupe en début de phrase/vers', '« Paris ! Paris outragé ! Paris brisé ! Paris martyrisé ! »'],
            ['Gradation', 'Enchaîne des termes d’intensité croissante (ou décroissante)', '« Va, cours, vole et nous venge ! »'],
            ['Euphémisme', 'Atténue une réalité brutale ou triste', '« Il nous a quittés » (pour « il est mort »).']
          ]
        }
      }
    ],
    quiz: [
      { id: 'q1', question: 'Que signifie la racine grecque « chron(o)- » dans chronologie ou chronomètre ?', options: ['La terre', 'Le temps', 'La lumière', 'L’eau'], correctIndex: 1, explanation: 'Khronos signifie « le temps » en grec.' },
      { id: 'q2', question: 'Quelle figure de style se trouve dans « Va, cours, vole ! » ?', options: ['Un euphémisme', 'Une gradation', 'Une antithèse', 'Une personnification'], correctIndex: 1, explanation: 'L’intensité augmente à chaque verbe : aller → courir → voler.' },
      { id: 'q3', question: 'Quelle figure consiste à opposer deux idées contraires dans une même phrase ?', options: ['L’antithèse', 'L’anaphore', 'L’assonance', 'La dénotation'], correctIndex: 0, explanation: 'L’antithèse met face à face deux contraires (ex. : ombre / lumière).' },
      { id: 'q4', question: 'Dire d’une personne âgée qu’elle est « du troisième âge » plutôt que « vieille » est :', options: ['Une hyperbole', 'Un euphémisme', 'Une allitération', 'Une anaphore'], correctIndex: 1, explanation: 'L’euphémisme adoucit une expression jugée trop directe.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Racines grecques et latines', statement: 'Trouver le sens des racines dans : « télé-phone », « bio-graphie », « thermo-mètre ».', solution: 'télé (loin) + phone (voix/son) ; bio (vie) + graphie (écriture) ; thermo (chaleur) + mètre (mesure).' },
      { id: 'ex2', title: 'Exercice 2 : Identifier les figures', statement: 'Nommer la figure : 1) « Heureux ceux qui... Heureux ceux qui... » 2) « Il a choisi l’ombre pour mieux voir la lumière. »', solution: '1) Anaphore ; 2) Antithèse (ombre / lumière).' },
      { id: 'ex3', title: 'Exercice 3 : Dérivation', statement: 'Décomposer « dé-courag-ement » en préfixe, radical et suffixe.', solution: 'Préfixe : dé- ; radical : courag(e) ; suffixe : -ement.' }
    ],
    memo: ['Formation : dérivation (préfixe + radical + suffixe) et composition.', 'Dénotation (sens du dictionnaire) vs Connotation (sens subjectif/évocateur).', 'Figures : antithèse (opposition), anaphore (répétition en tête), gradation (intensité), euphémisme (atténuation).'],
    lexicon: [
      { term: 'Étymologie', def: 'Science qui étudie l’origine et l’évolution des mots.' },
      { term: 'Anaphore', def: 'Répétition d’un même mot ou groupe de mots au début de plusieurs phrases ou vers successifs.' }
    ]
  }
];
