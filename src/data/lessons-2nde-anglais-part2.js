export const LESSONS_2NDE_ANGLAIS_PART2 = [
  {
    id: '2nde-ang-11-comparatives-superlatives',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Comparatifs et superlatifs',
    subtitle: 'Two-form adjectives (farther/further, older/elder), double comparatives and proportional structures.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer les adjectifs à deux formes (farther/further, older/elder, later/latter)',
      'Maîtriser les modificateurs de degré (much, far, slightly, by far, twice as ... as)',
      'Construire des phrases de progression (more and more) et de proportion (the more..., the more...)'
    ],
    memo: [
      'farther (distance physique) vs further (distance ou « supplémentaire/plus avancé » : further information).',
      'older (général) vs elder (aîné dans la famille, devant un nom : my elder sister, jamais avec than).',
      'Proportion : The + comparatif + S + V, the + comparatif + S + V.'
    ],
    sections: [
      {
        title: '1. Adjectifs à deux formes et nuances',
        body: [
          'Certains adjectifs possèdent deux comparatifs/superlatifs aux usages distincts : farther / farthest désigne uniquement une distance géographique ("Kédougou is farther from Dakar than Thiès"), tandis que further / furthest signifie aussi « supplémentaire » ("for further details").',
          'Older / oldest s’utilise dans tous les contextes ("He is older than me"), alors que elder / eldest s’emploie uniquement pour les membres d’une famille devant un nom ("my eldest brother"), jamais devant than.'
        ],
        table: {
          headers: ['Paire', 'Sens 1', 'Sens 2'],
          rows: [
            ['farther / further', 'farther = distance physique', 'further = distance ou « supplémentaire »'],
            ['older / elder', 'older = âge général (+ than)', 'elder = aîné familial (+ nom uniquement)'],
            ['later / latter', 'later = plus tard (temps)', 'the latter = le second (de deux cités)'],
            ['less / fewer', 'less + indénombrable (less water)', 'fewer + dénombrable pluriel (fewer errors)']
          ]
        }
      },
      {
        title: '2. Multiplier et nuancer la comparaison',
        body: [
          'Pour exprimer un multiple, on place twice, three times ou half devant as ... as : "This solar plant produces twice as much electricity as the old one." Pour renforcer un superlatif, on emploie by far ("by far the best").'
        ]
      },
      {
        title: '3. Doubles comparatifs et proportion',
        body: [
          '"The earlier we leave, the sooner we’ll arrive." Attention : lorsqu’un nom accompagne the more / the less, il reste collé au comparatif : "The more books you read, the richer your vocabulary becomes."'
        ],
        callout: {
          type: 'warning',
          title: 'Fewer vs Less',
          text: 'Avec un pluriel dénombrable (students, mistakes, trees), la norme soutenue exige FEWER ("fewer mistakes"), et LESS avec un indénombrable ("less noise").'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-11-1',
        title: 'Exercice 1 : Choisir la bonne forme',
        prompt: 'Complétez : 1) My ___ sister studies in Saint-Louis. 2) Contact the office for ___ information. 3) There are ___ cars on the road today (moins).',
        solution: '1) elder (ou older, mais elder est spécifique devant un nom familial). 2) further. 3) fewer (cars est dénombrable pluriel).'
      },
      {
        id: 'ex-2nde-ang-11-2',
        title: 'Exercice 2 : Proportion',
        prompt: 'Traduisez : « Plus la population augmente, plus la demande en eau est élevée. »',
        solution: '"The more the population grows, the higher the demand for water is."'
      },
      {
        id: 'ex-2nde-ang-11-3',
        title: 'Exercice 3 : Multiples',
        prompt: 'Traduisez : « Ce sac est deux fois plus lourd que le mien. »',
        solution: '"This bag is twice as heavy as mine."'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "Please read the appendix for ___ details."',
        options: ['farther', 'further', 'elder', 'fewer'],
        correctIndex: 1,
        explanation: 'Further signifie « supplémentaire / plus poussé ».'
      },
      {
        question: 'Complétez : "Try to make ___ spelling mistakes in your next essay."',
        options: ['less', 'fewer', 'littler', 'least'],
        correctIndex: 1,
        explanation: 'Mistakes est un nom dénombrable pluriel : fewer.'
      },
      {
        question: 'Quelle phrase est incorrecte ?',
        options: ['She is my elder sister.', 'She is elder than me.', 'She is older than me.', 'He is the eldest son.'],
        correctIndex: 1,
        explanation: 'Elder ne s’emploie jamais avec than (il faut older than).'
      },
      {
        question: 'Complétez : "The ___ you practice, the more fluent you become."',
        options: ['most', 'more', 'much', 'very'],
        correctIndex: 1,
        explanation: 'Structure proportionnelle : The + comparatif ..., the + comparatif ....'
      }
    ],
    lexicon: [
      { term: 'Further', definition: 'Comparatif signifiant « plus loin » ou « supplémentaire ».' },
      { term: 'Fewer', definition: 'Comparatif d’infériorité devant un nom dénombrable pluriel.' },
      { term: 'The latter', definition: 'Le second élément parmi deux éléments mentionnés.' },
      { term: 'By far', definition: 'Locution renforçant un superlatif (« de loin »).' }
    ]
  },
  {
    id: '2nde-ang-12-relative-clauses',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Les relatives (Relative Clauses)',
    subtitle: 'Defining vs non-defining clauses, what (« ce qui/ce que »), whose, whom with prepositions and sentential which.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer clearly relative déterminative (defining) et explicative (non-defining, entre virgules)',
      'Employer what (= the thing which : « ce qui / ce que ») sans antécédent et which après une virgule pour reprendre toute une proposition',
      'Placer correctement les prépositions avec whom / which en registre soutenu'
    ],
    memo: [
      'What = « ce qui / ce que » (sans antécédent : "I understand what you mean"). Jamais *everything what* ! (il faut "everything that").',
      'Virgule + which = reprend toute la proposition précédente (« ce qui » : "He passed, which delighted his parents").',
      'Dans une non-defining clause (entre virgules) : jamais that, jamais d’omission.'
    ],
    sections: [
      {
        title: '1. What vs That / Which',
        body: [
          'En français, « ce qui / ce que » se traduit par what lorsqu’il n’y a pas d’antécédent avant lui : "What matters is your effort."',
          'En revanche, s’il y a un antécédent (all, everything, nothing, the only thing), on utilise that (ou zéro) et JAMAIS what : "Everything (that) she said was true." Et si l’on commente toute une phrase précédente après une virgule, on emploie obligatoirement which (jamais what !) : "It rained all week, which ruined the harvest."'
        ],
        table: {
          headers: ['Cas', 'Pronom correct', 'Exemple'],
          rows: [
            ['Sans antécédent (« ce que »)', 'what', 'Tell me what you need.'],
            ['Après all / everything', 'that (ou omission)', 'All that glitters is not gold.'],
            ['Reprise de toute la phrase', ', which', 'He arrived on time, which surprised us.'],
            ['Registre soutenu + prép.', 'preposition + whom / which', 'The person to whom I spoke was helpful.']
          ]
        }
      },
      {
        title: '2. Relatives explicatives (Non-defining)',
        body: [
          'Encadrées par des virgules, elles ajoutent une information complémentaire non indispensable : "Saint-Louis, which was the first capital of Senegal, is famous for its jazz festival." Si on retire la relative, la phrase principale garde tout son sens.'
        ]
      },
      {
        title: '3. Prépositions dans les relatives',
        body: [
          'En anglais courant, la préposition se place en fin de relative ("The friend I’m waiting for..."). En registre soutenu ou écrit, elle précède whom ou which ("The friend for whom I’m waiting...").'
        ],
        callout: {
          type: 'warning',
          title: 'Trois pièges classiques',
          text: '1) *All what* -> faux, il faut "All that". 2) *..., what surprised me* -> faux, il faut ", which surprised me". 3) *The man which* -> faux, il faut "who" pour une personne.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-12-1',
        title: 'Exercice 1 : What, That ou Which ?',
        prompt: 'Complétez : 1) ___ I admire most is her patience. 2) Everything ___ you wrote is clear. 3) They planted 500 trees, ___ helped stop erosion.',
        solution: '1) What. 2) that (ou rien). 3) which (reprise de la proposition après virgule).'
      },
      {
        id: 'ex-2nde-ang-12-2',
        title: 'Exercice 2 : Registre soutenu vs courant',
        prompt: 'Réécrivez en registre courant (préposition à la fin) : "The topic about which we were arguing is urgent."',
        solution: '"The topic (which/that) we were arguing about is urgent."'
      },
      {
        id: 'ex-2nde-ang-12-3',
        title: 'Exercice 3 : Ponctuation des relatives',
        prompt: 'Ajoutez des virgules si la relative est purement explicative : "Léopold Sédar Senghor who was a great poet became Senegal’s first president."',
        solution: '"Léopold Sédar Senghor, who was a great poet, became Senegal’s first president."'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "She forgot her notes, ___ made the presentation harder."',
        options: ['what', 'which', 'that', 'whom'],
        correctIndex: 1,
        explanation: 'Après une virgule pour reprendre toute l’idée précédente, seul which est correct.'
      },
      {
        question: 'Complétez : "Thank you for everything ___ you have done for our school."',
        options: ['what', 'that', 'who', 'where'],
        correctIndex: 1,
        explanation: 'Après everything, on utilise that (ou zéro), jamais what.'
      },
      {
        question: 'Complétez : "The professor ___ I borrowed this book is retiring."',
        options: ['from who', 'from whom', 'from whose', 'which'],
        correctIndex: 1,
        explanation: 'Après une préposition (from), une personne est reprise par whom.'
      },
      {
        question: 'Complétez : "___ surprises me is how quickly they solved the puzzle."',
        options: ['That', 'Which', 'What', 'Who'],
        correctIndex: 2,
        explanation: 'Sans antécédent (« Ce qui me surprend »), on emploie What.'
      }
    ],
    lexicon: [
      { term: 'Non-defining clause', definition: 'Relative explicative entre virgules, supprimable sans changer le sens principal.' },
      { term: 'Nominal relative (what)', definition: 'Pronom sans antécédent signifiant « ce qui / ce que ».' },
      { term: 'Sentential relative', definition: 'Relative introduite par ", which" commentant toute la phrase précédente.' },
      { term: 'Whom', definition: 'Forme objet de who utilisée après une préposition.' }
    ]
  },
  {
    id: '2nde-ang-13-modals',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Les modaux (Modals)',
    subtitle: 'Modal perfects (should have, must have, can’t have, might have, needn’t have vs didn’t need to).',
    duration: '2 h',
    difficulty: 'Avancé',
    objectives: [
      'Maîtriser les modaux au passé (modal + have + participe passé) pour la déduction, le reproche et l’hypothèse',
      'Distinguer needn’t have + V-pp (action faite inutilement) et didn’t need to + BV (action non faite car inutile)',
      'Utiliser may/might well, could/would rather et be supposed to'
    ],
    memo: [
      'Déduction passée : must have + V-pp (quasi-certitude), can’t / couldn’t have + V-pp (impossibilité), may/might have + V-pp (éventualité).',
      'needn’t have + V-pp = tu l’as fait mais ce n’était pas nécessaire.',
      'didn’t need to + BV = ce n’était pas nécessaire (donc tu ne l’as probablement pas fait).'
    ],
    sections: [
      {
        title: '1. Les modaux au passé (Modal + have + V-pp)',
        body: [
          'En Seconde, l’expression des nuances sur le passé repose sur la structure modal + have + participe passé :',
          '1) Déduction logique : "The ground is wet; it must have rained last night." / "He can’t have forgotten; I reminded him twice!" / "She might have missed the bus."',
          '2) Reproche / regret : "You should have checked your answers." / "You shouldn’t have spoken so rudely."'
        ],
        table: {
          headers: ['Forme passée', 'Valeur', 'Exemple'],
          rows: [
            ['must have + V-pp', 'Quasi-certitude sur le passé', 'They must have arrived by now.'],
            ['can’t / couldn’t have + V-pp', 'Impossibilité logique passée', 'She can’t have said that!'],
            ['may / might / could have + V-pp', 'Possibilité ou occasion manquée', 'You could have been hurt!'],
            ['should / ought to have + V-pp', 'Regret ou reproche', 'We should have left earlier.'],
            ['needn’t have + V-pp', 'Fait inutilement', 'You needn’t have brought food; there’s plenty.']
          ]
        }
      },
      {
        title: '2. Needn’t have + V-pp vs Didn’t need to + BV',
        body: [
          '"I didn’t need to buy a ticket because entry was free" (je le savais, donc je n’ai pas acheté de billet). "I needn’t have bought a ticket: when I arrived, entry was free!" (j’ai acheté le billet pour rien).'
        ]
      },
      {
        title: '3. Be supposed to et Would (refus / habitude)',
        body: [
          'Be supposed to exprime une attente ou règle ("We are supposed to wear uniforms"). Pour exprimer un refus obstiné dans le passé, on emploie wouldn’t ("The car wouldn’t start this morning").'
        ],
        callout: {
          type: 'warning',
          title: 'Contraire de must have',
          text: 'Pour nier une certitude passée, le contraire de "He must have cheated" est "He CAN’T have cheated", jamais *He mustn’t have cheated* !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-13-1',
        title: 'Exercice 1 : Déduction passée',
        prompt: 'Complétez avec must have, can’t have ou might have : 1) Nobody is at the door; I ___ imagined the knock. 2) Ali was in Dakar yesterday, so you ___ seen him in Kaolack.',
        solution: '1) must have (ou might have). 2) can’t have (impossibilité).'
      },
      {
        id: 'ex-2nde-ang-13-2',
        title: 'Exercice 2 : Needn’t have vs Didn’t need to',
        prompt: 'Complétez : "Why did you carry such a heavy umbrella? Look at the bright sun! You ___ (bring) it."',
        solution: 'needn’t have brought (action faite inutilement).'
      },
      {
        id: 'ex-2nde-ang-13-3',
        title: 'Exercice 3 : Occasion manquée',
        prompt: 'Traduisez : « Tu aurais pu me prévenir ! »',
        solution: '"You could have warned me!" (ou "You should have warned me!").'
      }
    ],
    quiz: [
      {
        question: 'Quel est le contraire logique de "She must have forgotten the meeting" ?',
        options: ['She mustn’t have forgotten.', 'She can’t have forgotten.', 'She shouldn’t have forgotten.', 'She needn’t have forgotten.'],
        correctIndex: 1,
        explanation: 'Pour l’impossibilité passée, on utilise can’t have / couldn’t have.'
      },
      {
        question: 'Complétez : "You ___ cooked so much rice; everyone had already eaten!"',
        options: ['didn’t need to', 'needn’t have', 'mustn’t have', 'can’t have'],
        correctIndex: 1,
        explanation: 'Le riz a été cuisiné inutilement : needn’t have cooked.'
      },
      {
        question: 'Complétez : "The engine ___ start because of the cold."',
        options: ['wouldn’t', 'shouldn’t', 'mustn’t', 'may not'],
        correctIndex: 0,
        explanation: 'Wouldn’t exprime le refus d’un objet ou d’une personne dans le passé.'
      },
      {
        question: 'Complétez : "Students ___ switch off their phones during exams."',
        options: ['are supposed to', 'mustn’t to', 'needn’t to', 'would rather to'],
        correctIndex: 0,
        explanation: 'Be supposed to + BV exprime une règle attendue.'
      }
    ],
    lexicon: [
      { term: 'Modal perfect', definition: 'Structure modal + have + participe passé portant sur le passé.' },
      { term: 'Needn’t have + V-pp', definition: 'Action effectuée alors qu’elle n’était pas nécessaire.' },
      { term: 'Can’t have + V-pp', definition: 'Impossibilité logique concernant un événement passé.' },
      { term: 'Be supposed to', definition: 'Être censé faire quelque chose selon une règle ou une attente.' }
    ]
  },
  {
    id: '2nde-ang-14-linking-words',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Les mots de liaison (Linking Words)',
    subtitle: 'Mastering contrast (whereas, while, yet, nevertheless), cause, purpose and result (so/such ... that).',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Nuancer l’opposition (whereas, while = tandis que) et la concession (nevertheless, nonetheless, yet)',
      'Distinguer so + adj/adv + that et such + (a/an) + adj + nom + that pour exprimer la conséquence',
      'Organiser un essai argumenté de Seconde avec des transitions fluides'
    ],
    memo: [
      'so + adjectif/adverbe + that : "It was so hot that we stayed inside."',
      'such + (a/an) + adjectif + nom + that : "It was such a hot day that..." (pas de a/an devant un pluriel ou indénombrable : "such good news").',
      'whereas / while = tandis que (contraste entre deux faits) ; nevertheless / nonetheless = néanmoins.'
    ],
    sections: [
      {
        title: '1. Exprimer la conséquence avec So ... that et Such ... that',
        body: [
          'Pour dire « si ... que / tellement ... que », so modifie un adjectif ou un adverbe seul ("The exercise was so easy that everyone finished early"), ainsi que many/much/few/little ("There were so many people that we couldn’t enter").',
          'Such modifie un groupe nominal ("It was such an interesting lecture that nobody left" ; "They gave us such useful advice that we succeeded" — sans a/an car advice est indénombrable).'
        ],
        table: {
          headers: ['Fonction', 'Connecteurs avancés', 'Exemple'],
          rows: [
            ['Contraste', 'whereas, while, on the contrary', 'Solar energy is clean, whereas coal pollutes heavily.'],
            ['Concession', 'nevertheless, nonetheless, even so', 'The task was hard; nevertheless, they succeeded.'],
            ['Conséquence intense', 'so + adj + that / such + (a) + N + that', 'She spoke so clearly that all understood.'],
            ['Énumération / Conclusion', 'firstly, furthermore, to sum up, overall', 'Overall, the project improved rural incomes.']
          ]
        }
      },
      {
        title: '2. Contraste vs Concession',
        body: [
          'Whereas et while opposent deux réalités parallèles sans contradiction logique ("Dakar is on the coast, whereas Tambacounda is inland"). Although, even though, despite et nevertheless marquent une opposition inattendue (concession).'
        ]
      },
      {
        title: '3. Connecteurs de synthèse dans un essai',
        body: [
          'Pour conclure un paragraphe ou un devoir de Seconde : in conclusion, to sum up, on the whole, all in all.'
        ],
        callout: {
          type: 'warning',
          title: 'Piège de such vs so',
          text: 'Devant un nom seul ou adjectif + nom, c’est SUCH ("such a nice day", "such bad weather") ; devant un adjectif seul ou many/much, c’est SO ("so nice", "so much noise").'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-14-1',
        title: 'Exercice 1 : So ou Such ?',
        prompt: 'Complétez : 1) It was ___ a windy afternoon that the match was postponed. 2) The wind was ___ strong that trees fell. 3) We had ___ fun at the festival!',
        solution: '1) such (nom singulier comptable : a windy afternoon). 2) so (adjectif seul : strong). 3) such (nom indénombrable : fun).'
      },
      {
        id: 'ex-2nde-ang-14-2',
        title: 'Exercice 2 : Whereas ou Despite ?',
        prompt: 'Complétez : "___ the drought, farmers harvested enough millet; ___ northern villages suffered, southern ones had rain."',
        solution: 'Despite ; whereas.'
      },
      {
        id: 'ex-2nde-ang-14-3',
        title: 'Exercice 3 : Réécrire avec so ... that',
        prompt: 'Reliez : "The suitcase was very heavy. I couldn’t lift it."',
        solution: '"The suitcase was so heavy that I couldn’t lift it."'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "They are ___ polite students that every teacher likes them."',
        options: ['so', 'such', 'such a', 'too'],
        correctIndex: 1,
        explanation: 'Students est un nom pluriel précédé d’un adjectif : such (sans article a).'
      },
      {
        question: 'Complétez : "He had ___ much homework that he stayed up late."',
        options: ['such', 'so', 'such a', 'very'],
        correctIndex: 1,
        explanation: 'Devant much / many / little / few, on emploie toujours so.'
      },
      {
        question: 'Quel connecteur oppose deux faits parallèles (« tandis que ») ?',
        options: ['therefore', 'whereas', 'moreover', 'in order to'],
        correctIndex: 1,
        explanation: 'Whereas exprime un contraste direct entre deux éléments.'
      },
      {
        question: 'Quel mot équivaut à « cependant / néanmoins » en début de phrase ?',
        options: ['Nevertheless', 'Because of', 'Unless', 'So that'],
        correctIndex: 0,
        explanation: 'Nevertheless introduit une concession après un point ou un point-virgule.'
      }
    ],
    lexicon: [
      { term: 'So ... that', definition: 'Structure de conséquence devant un adjectif, un adverbe ou much/many.' },
      { term: 'Such ... that', definition: 'Structure de conséquence devant un groupe nominal.' },
      { term: 'Whereas', definition: 'Conjonction de contraste signifiant « tandis que / alors que ».' },
      { term: 'Nevertheless', definition: 'Adverbe de concession signifiant « néanmoins / pourtant ».' }
    ]
  },
  {
    id: '2nde-ang-15-fronting-inversion',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'L’inversion en tête de phrase (Fronting)',
    subtitle: 'Negative adverbials, Only after/when/by, Little did..., and So/Such inversions for emphasis.',
    duration: '2 h',
    difficulty: 'Avancé',
    objectives: [
      'Maîtriser les inversions négatives complexes (Little did I know, Not since, At no time)',
      'Appliquer l’inversion dans la proposition principale après Only after / Only when / Only by / Not until',
      'Employer l’inversion emphatique avec So + adjectif + be/auxiliaire + sujet'
    ],
    memo: [
      'Little did + S + know/realize = il était loin de se douter que...',
      'Only after / Only when / Not until + [subordonnée] + AUXILIAIRE + SUJET + VERBE (inversion dans la 2e proposition !).',
      'So + adj + was/were + S + that... ("So loud was the noise that...").'
    ],
    sections: [
      {
        title: '1. Little did... et expressions négatives en tête',
        body: [
          'En littérature et en journalisme, "Little did she know that..." signifie « Elle était bien loin de se douter que... ». On trouve aussi At no time, In no way, On no account, Nowhere : "Nowhere else will you find such hospitality."'
        ],
        table: {
          headers: ['Structure en tête', 'Place de l’inversion', 'Exemple'],
          rows: [
            ['Little + aux + S + V', 'Immédiate', 'Little did we realize how far it was.'],
            ['Not only ... but also', 'Dans la 1re partie', 'Not only did she win, but she broke the record.'],
            ['Only after / when / Not until', 'Dans la principale (2e partie)', 'Only when he spoke did I recognize him.'],
            ['So + adj + be + S + that', 'Immédiate', 'So tired was he that he fell asleep immediately.']
          ]
        }
      },
      {
        title: '2. Attention à la place de l’inversion après Only when / Not until',
        body: [
          'C’est le piège le plus fréquent en Seconde : après Only when, Only after, Only if ou Not until, il y a d’abord une subordonnée normale (sans inversion), puis l’inversion se produit dans la proposition principale : "Not until I reached home did I notice my lost key."'
        ]
      },
      {
        title: '3. Inversion avec So et Such en tête de phrase',
        body: [
          'Pour un style très expressif : "So fast did he run that nobody could catch him" ou "Such was their joy that they danced all night."'
        ],
        callout: {
          type: 'warning',
          title: 'Vérifier l’ordre après Not until',
          text: 'Faux : *Not until did he arrive we started.* Juste : "Not until he arrived DID WE START."'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-15-1',
        title: 'Exercice 1 : Not until / Only after',
        prompt: 'Réécrivez en commençant par Not until : "They didn’t discover the truth until the letter arrived."',
        solution: '"Not until the letter arrived did they discover the truth."'
      },
      {
        id: 'ex-2nde-ang-15-2',
        title: 'Exercice 2 : Little did...',
        prompt: 'Réécrivez en commençant par Little : "He didn’t know at all that the surprise was for him."',
        solution: '"Little did he know that the surprise was for him."'
      },
      {
        id: 'ex-2nde-ang-15-3',
        title: 'Exercice 3 : So + adjectif en tête',
        prompt: 'Réécrivez en commençant par So dark : "The night was so dark that we used a torch."',
        solution: '"So dark was the night that we used a torch."'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "Only after reading the text twice ___ the hidden irony."',
        options: ['I understood', 'did I understand', 'understood I', 'was I understand'],
        correctIndex: 1,
        explanation: 'Only after + V-ing entraîne l’inversion dans la principale : did I understand.'
      },
      {
        question: 'Complétez : "Little ___ that the small project would change the whole village."',
        options: ['they knew', 'did they know', 'knew they', 'had they knew'],
        correctIndex: 1,
        explanation: 'Little en tête de phrase demande l’inversion did they know.'
      },
      {
        question: 'Complétez : "At no time ___ to leave his post."',
        options: ['the guard agreed', 'did the guard agree', 'agreed the guard', 'was the guard agree'],
        correctIndex: 1,
        explanation: 'At no time est une locution négative imposant l’inversion.'
      },
      {
        question: 'Complétez : "So ___ that everyone stood up to cheer."',
        options: ['moving was her speech', 'her speech was moving', 'was moving her speech', 'moved her speech'],
        correctIndex: 0,
        explanation: 'So + adjectif + verbe be + sujet : So moving was her speech.'
      }
    ],
    lexicon: [
      { term: 'Little did ... know', definition: 'Tournure inversée signifiant « il était bien loin de savoir que ».' },
      { term: 'Delayed inversion', definition: 'Inversion reportée dans la proposition principale après Only when / Not until.' },
      { term: 'On no account', definition: 'Locution négative signifiant « sous aucun prétexte ».' },
      { term: 'Emphasis', definition: 'Mise en relief stylistique d’une idée par déplacement en tête de phrase.' }
    ]
  },
  {
    id: '2nde-ang-16-phrasal-verbs',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Prépositions et verbes à particule (Phrasal Verbs)',
    subtitle: 'Time/place prepositions, adjective/noun/verb collocations and three-part phrasal verbs.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser les nuances de prépositions de temps (in/on/at, by vs until, during vs for) et de lieu',
      'Connaître les verbes à deux particules (look up to, get on with, put up with, run out of)',
      'Éviter les erreurs de préposition après des noms et verbes clés (discuss, enter, marry, solution to, reason for)'
    ],
    memo: [
      'by + échéance = au plus tard à ("Finish by Friday") ; until + limite = action continue jusqu’à ("Stay until Friday").',
      'Verbes SANS préposition en anglais (pièges du français) : discuss a topic (pas *about*), enter a room, marry someone, phone/call someone.',
      '3-part phrasal verbs (inséparables) : put up with (supporter), look up to (admirer), get along with (bien s’entendre avec).'
    ],
    sections: [
      {
        title: '1. Prépositions de temps et pièges francophones',
        body: [
          'Distinction cruciale : "I will wait until 5 p.m." (action continue jusqu’à 17 h) vs "You must return the book by 5 p.m." (au plus tard à 17 h). During précède un nom d’événement ("during the holidays"), alors que for précède une durée chiffrée ("for two weeks").',
          'Attention aux faux amis syntaxiques du français : en anglais, on dit "discuss a problem" (sans about), "answer a question" (sans to), "obey a rule" (sans to), "attend a meeting" (sans at/to).'
        ],
        table: {
          headers: ['Phrasal verb à 3 mots', 'Sens', 'Exemple'],
          rows: [
            ['put up with', 'supporter, tolérer', 'I can’t put up with this noise any longer.'],
            ['look up to', 'admirer, respecter', 'Young players look up to Sadio Mané.'],
            ['look down on', 'mépriser', 'Never look down on manual workers.'],
            ['catch up with', 'rattraper (quelqu’un / un retard)', 'Work hard to catch up with the class.'],
            ['come up with', 'trouver / proposer (une idée)', 'She came up with a brilliant solution.']
          ]
        }
      },
      {
        title: '2. Collocations Nom + Préposition',
        body: [
          'Mémorisez les paires fréquentes dans les textes argumentatifs : a solution TO a problem, the reason FOR, an increase/decrease IN, damage TO, impact ON, attitude TOWARDS.'
        ]
      },
      {
        title: '3. Verbes à trois éléments',
        body: [
          'Les phrasal verbs à deux particules (verbe + adverbe + préposition, comme run out of, get away with) sont toujours inséparables : le pronom reste à la fin ("We must put up with it").'
        ],
        callout: {
          type: 'tip',
          title: 'Arrive IN vs Arrive AT',
          text: 'On écrit "arrive IN + pays / grande ville" ("arrive in Dakar") et "arrive AT + bâtiment / gare / aéroport" ("arrive at school"), jamais *arrive to*.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-16-1',
        title: 'Exercice 1 : By ou Until ?',
        prompt: 'Complétez : 1) Please submit your essay ___ Monday morning. 2) The museum stays open ___ 6 p.m.',
        solution: '1) by (date limite). 2) until (continuité jusqu’à 18 h).'
      },
      {
        id: 'ex-2nde-ang-16-2',
        title: 'Exercice 2 : Phrasal verbs à 3 mots',
        prompt: 'Complétez avec put up with, come up with ou look up to : 1) Who do you ___ as a role model? 2) We need to ___ a plan before noon.',
        solution: '1) look up to. 2) come up with.'
      },
      {
        id: 'ex-2nde-ang-16-3',
        title: 'Exercice 3 : Corriger les prépositions',
        prompt: 'Corrigez : "We discussed about the climate crisis and arrived to Dakar at 8 p.m."',
        solution: '"We discussed the climate crisis and arrived in Dakar at 8 p.m."'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "You must hand in your project ___ Friday at the latest."',
        options: ['until', 'by', 'during', 'since'],
        correctIndex: 1,
        explanation: 'By exprime une échéance limite (« au plus tard »).'
      },
      {
        question: 'Que signifie "put up with" ?',
        options: ['Abandonner', 'Tolérer / supporter', 'Reporter', 'Chercher'],
        correctIndex: 1,
        explanation: 'Put up with signifie supporter quelque chose de désagréable.'
      },
      {
        question: 'Quelle phrase est correcte ?',
        options: ['Let’s discuss about the text.', 'Let’s discuss the text.', 'We arrived to Thiès.', 'There is no solution of this issue.'],
        correctIndex: 1,
        explanation: 'Discuss est transitif direct (sans about).'
      },
      {
        question: 'Complétez : "Scientists are looking for a lasting solution ___ plastic pollution."',
        options: ['for', 'to', 'of', 'at'],
        correctIndex: 1,
        explanation: 'On dit toujours "a solution TO a problem".'
      }
    ],
    lexicon: [
      { term: 'Three-part phrasal verb', definition: 'Verbe suivi d’une particule et d’une préposition, toujours inséparable.' },
      { term: 'By (time)', definition: 'Préposition marquant une date limite (« au plus tard à »).' },
      { term: 'Until', definition: 'Préposition/conjonction marquant la fin d’une durée continue (« jusqu’à »).' },
      { term: 'Direct transitive', definition: 'Verbe prenant un complément directement sans préposition (discuss, enter, marry).' }
    ]
  },
  {
    id: '2nde-ang-17-compound-nouns-adjectives',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Noms et adjectifs composés',
    subtitle: 'Complex compound nouns, participle compound adjectives (sun-baked, time-consuming) and possessive ’s vs compound.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Distinguer le nom composé (catégorie générale : a milk bottle) de l’expression avec of (contenu : a bottle of milk)',
      'Former des adjectifs composés avec participe passé (sens passif : handmade) ou présent (sens actif : time-saving)',
      'Maîtriser les accords et traits d’union des composés'
    ],
    memo: [
      'Contenant vs Contenu : a teacup (tasse à thé) vs a cup of tea (tasse remplie de thé).',
      'Adjectif composé actif (fait l’action) : V-ing ("a heart-breaking story"). Passif (subit) : V-pp ("sun-dried tomatoes").',
      'Adjectif composé avec nombre devant nom : toujours au singulier ("a 300-page novel").'
    ],
    sections: [
      {
        title: '1. Nom composé vs "of" vs génitif ’s',
        body: [
          'Un nom composé désigne une catégorie d’objet ("a water bottle" = une bouteille conçue pour l’eau, même vide), tandis que "a bottle of water" désigne une bouteille pleine d’eau.',
          'De même, "a girls’ school" (génitif pluriel) indique l’appartenance/destination, tandis que "a schoolgirl" est un nom composé désignant une écolière.'
        ],
        table: {
          headers: ['Type d’adjectif composé', 'Sens', 'Exemples'],
          rows: [
            ['Nom/Adv + V-ing', 'Actif (qui produit l’action)', 'time-consuming, English-speaking, eye-catching'],
            ['Nom/Adv + V-pp', 'Passif (qui subit l’action)', 'hand-woven, sun-dried, well-educated, home-made'],
            ['Adjectif + Nom + -ed', 'Possession d’un trait', 'blue-eyed, open-minded, short-sleeved'],
            ['Nombre + Nom singulier', 'Mesure / Durée / Âge', 'a five-star hotel, a three-day trip']
          ]
        }
      },
      {
        title: '2. Adjectifs composés en -ing vs -ed / participe passé',
        body: [
          'Observez l’opposition : "a hard-working farmer" (actif : il travaille dur) vs "a well-paid job" (passif : le travail est bien payé). On forme aussi des adjectifs physiques/moraux avec Nom + -ed : "warm-hearted" (au cœur chaleureux), "narrow-minded" (étroit d’esprit).'
        ]
      },
      {
        title: '3. Trait d’union et invariabilité',
        body: [
          'Placés devant un nom (épithètes), les adjectifs composés prennent généralement un trait d’union et restent invariables : "an up-to-date report", "a well-known writer".'
        ],
        callout: {
          type: 'tip',
          title: 'Astuce du participe',
          text: 'Demandez-vous si le nom qualifié FAIT l’action (-ing : "a fast-growing city") ou SUBIT l’action (-ed/V-pp : "a solar-powered pump").'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-17-1',
        title: 'Exercice 1 : -ing ou participe passé ?',
        prompt: 'Formez l’adjectif composé : 1) A pump powered by the sun -> a ___ pump. 2) A job that consumes a lot of time -> a ___ job.',
        solution: '1) solar-powered (sens passif). 2) time-consuming (sens actif).'
      },
      {
        id: 'ex-2nde-ang-17-2',
        title: 'Exercice 2 : Nom + -ed',
        prompt: 'Transformez : "a person with an open mind" -> an ___ person.',
        solution: 'an open-minded person.'
      },
      {
        id: 'ex-2nde-ang-17-3',
        title: 'Exercice 3 : Contenant vs Contenu',
        prompt: 'Expliquez la différence entre "a coffee cup" et "a cup of coffee".',
        solution: '"a coffee cup" est une tasse à café (objet vide ou plein) ; "a cup of coffee" est une tasse remplie de café.'
      }
    ],
    quiz: [
      {
        question: 'Comment dit-on « des mangues séchées au soleil » ?',
        options: ['sun-drying mangoes', 'sun-dried mangoes', 'suns-dried mangoes', 'dried-suns mangoes'],
        correctIndex: 1,
        explanation: 'Les mangues subissent le séchage : sens passif -> sun-dried.'
      },
      {
        question: 'Complétez : "We attended a ___ conference on renewable energy."',
        options: ['three-days', 'three-day', 'three days’s', 'third-day'],
        correctIndex: 1,
        explanation: 'Devant un nom, l’adjectif composé reste au singulier : three-day.'
      },
      {
        question: 'Que signifie "an eye-catching poster" ?',
        options: ['Une affiche abîmée', 'Une affiche qui attire le regard', 'Une affiche illisible', 'Une affiche ancienne'],
        correctIndex: 1,
        explanation: 'Eye-catching = qui capte l’attention visuelle (sens actif).'
      },
      {
        question: 'Quel composé signifie « tolérant / ouvert d’esprit » ?',
        options: ['open-minding', 'open-minded', 'mind-opening', 'opened-mind'],
        correctIndex: 1,
        explanation: 'Adjectif + nom + -ed : open-minded.'
      }
    ],
    lexicon: [
      { term: 'Active compound adj.', definition: 'Adjectif composé en -ing où le nom qualifié accomplit l’action.' },
      { term: 'Passive compound adj.', definition: 'Adjectif composé au participe passé où le nom subit l’action.' },
      { term: 'Open-minded', definition: 'Adjectif composé (adj + nom + -ed) signifiant ouvert d’esprit.' },
      { term: 'Container vs Content', definition: 'Opposition entre nom composé (a teacup) et complément de contenu (a cup of tea).' }
    ]
  },
  {
    id: '2nde-ang-18-no-matter',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'La concession (No matter…)',
    subtitle: 'No matter + wh-, wh-ever words, adj + as/though + S + V and even if vs even though.',
    duration: '2 h',
    difficulty: 'Avancé',
    objectives: [
      'Maîtriser no matter + wh- et les mots en -ever (whatever, whoever, however, whichever)',
      'Découvrir la concession inversée soutenue : Adjectif/Adverbe + as/though + sujet + verbe',
      'Distinguer even though (fait réel) et even if (hypothèse)'
    ],
    memo: [
      'No matter how + adj + S + V = However + adj + S + V = Adj + as/though + S + V.',
      'Ex. : "Tired as he was, he kept walking" (= Although he was tired...).',
      'Even though = bien que (fait avéré) ; Even if = même si (hypothèse).'
    ],
    sections: [
      {
        title: '1. No matter et les mots en -ever',
        body: [
          'En Seconde, on distingue whatever (n’importe quoi / quoi que) et whichever (lequel/laquelle que ce soit parmi un choix limité) : "Choose whichever book you prefer."',
          'Comme toujours, however + adjectif place l’adjectif immédiatement après however : "However small a contribution may be, it counts."'
        ],
        table: {
          headers: ['Structure concessive', 'Registre', 'Exemple'],
          rows: [
            ['No matter + wh-', 'Courant / standard', 'No matter how late it is, call me.'],
            ['Wh-ever', 'Courant / soutenu', 'Whoever wins the election must serve the people.'],
            ['Adj + as/though + S + V', 'Soutenu / littéraire', 'Young though she is, she leads the team well.'],
            ['Even though vs Even if', 'Réel vs Hypothétique', 'Even though it rained (réel) / Even if it rains (hypothèse)']
          ]
        }
      },
      {
        title: '2. Concession inversée : Adjectif + as/though + S + V',
        body: [
          'Pour exprimer « Tout ... qu’il soit / Bien qu’il soit très ... », l’anglais place l’adjectif ou l’adverbe en tête de phrase devant as ou though : "Difficult as the exam was, many candidates passed" (= "No matter how difficult the exam was...").'
        ]
      },
      {
        title: '3. Even though vs Even if',
        body: [
          '"Even though he had no money, he helped his neighbour" (il n’avait vraiment pas d’argent : fait réel). "Even if I won the lottery, I wouldn’t quit teaching" (hypothèse irréelle : Type 2).'
        ],
        callout: {
          type: 'tip',
          title: 'Unité de structure',
          text: '"No matter how brave he is", "However brave he is" et "Brave as/though he is" ont exactement le même sens !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-18-1',
        title: 'Exercice 1 : Concession soutenue avec as/though',
        prompt: 'Réécrivez en commençant par l’adjectif : "Although the river was wide, the swimmers crossed it."',
        solution: '"Wide as/though the river was, the swimmers crossed it."'
      },
      {
        id: 'ex-2nde-ang-18-2',
        title: 'Exercice 2 : Even though ou Even if ?',
        prompt: 'Complétez : 1) ___ it rains tomorrow, we will still hold the ceremony. 2) ___ it is raining right now, they are playing outside.',
        solution: '1) Even if (hypothèse future). 2) Even though (fait réel en cours).'
      },
      {
        id: 'ex-2nde-ang-18-3',
        title: 'Exercice 3 : Whatever ou Whichever ?',
        prompt: 'Complétez : "Here are three dictionaries; take ___ one suits you best."',
        solution: 'whichever (choix limité parmi trois).'
      }
    ],
    quiz: [
      {
        question: 'Quelle phrase a le même sens que "However cold it is, he swims every morning" ?',
        options: ['Cold as it is, he swims every morning.', 'As it is cold, he swims.', 'Because it is cold, he swims.', 'Cold that it is, he swims.'],
        correctIndex: 0,
        explanation: 'Adjectif + as/though + sujet + verbe exprime la concession.'
      },
      {
        question: 'Complétez : "___ happens tomorrow, stay confident."',
        options: ['However', 'Whatever', 'Whichever', 'Whether'],
        correctIndex: 1,
        explanation: 'Whatever happens = Quoi qu’il arrive.'
      },
      {
        question: 'Complétez : "I wouldn’t sell this land ___ someone offered me millions."',
        options: ['even though', 'even if', 'despite', 'no matter'],
        correctIndex: 1,
        explanation: 'Hypothèse irréelle au Type 2 : even if.'
      },
      {
        question: 'Complétez : "No matter ___ hard the training is, the team never gives up."',
        options: ['what', 'how', 'which', 'who'],
        correctIndex: 1,
        explanation: 'Devant l’adjectif hard, on emploie no matter how.'
      }
    ],
    lexicon: [
      { term: 'Adj + as + S + V', definition: 'Tournure concessive soutenue équivalente à « bien que très... ».' },
      { term: 'Even if', definition: 'Conjonction introduisant une condition hypothétique (« même si »).' },
      { term: 'Even though', definition: 'Conjonction introduisant un fait réel (« bien que »).' },
      { term: 'Whichever', definition: 'Déterminant/pronom concessif pour un choix limité.' }
    ]
  },
  {
    id: '2nde-ang-19-question-tags',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Les question tags',
    subtitle: 'Tricky tags, intonation (falling vs rising), short answers and So / Neither / Either / Too.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser les question tags délicats (there is, this/that, used to, have got vs have, imperatives)',
      'Comprendre la différence d’intonation (montante = vraie question ; descendante = confirmation)',
      'Exprimer l’accord (« Moi aussi » / « Moi non plus ») avec So / Neither / Nor + auxiliaire + sujet'
    ],
    memo: [
      'Tags spéciaux : There is -> isn’t there?  |  This/That -> isn’t it?  |  used to -> didn’t + S?',
      'Accord affirmatif (« Moi aussi ») : So + auxiliaire + sujet ("I like tea" -> "So do I" / "I do too").',
      'Accord négatif (« Moi non plus ») : Neither / Nor + auxiliaire + sujet ("I can’t swim" -> "Neither can I" / "I can’t either").'
    ],
    sections: [
      {
        title: '1. Cas délicats des question tags et intonation',
        body: [
          'Avec there is/are, on garde there dans le tag : "There aren’t many clouds, are there?". Avec this ou that comme sujet, on reprend par it : "That was amazing, wasn’t it?". Avec used to, on utilise didn’t : "He used to live here, didn’t he?".',
          'À l’oral, une intonation MONTANTE sur le tag indique une vraie question dont on ignore la réponse ; une intonation DESCENDANTE cherche simplement l’approbation de l’interlocuteur.'
        ],
        table: {
          headers: ['Situation', 'Réponse d’accord (forme inversée)', 'Réponse en fin de phrase'],
          rows: [
            ['Phrase affirmative (be/modal)', 'So am I / So can she', 'I am too / She can too'],
            ['Phrase affirmative (verbe ordinaire)', 'So do I / So did we', 'I do too / We did too'],
            ['Phrase négative (be/modal)', 'Neither am I / Nor can she', 'I’m not either / She can’t either'],
            ['Phrase négative (verbe ordinaire)', 'Neither do I / Nor did we', 'I don’t either / We didn’t either']
          ]
        }
      },
      {
        title: '2. Exprimer l’accord : So, Neither, Nor, Either, Too',
        body: [
          'Pour dire « Moi aussi » après une phrase affirmative, on inverse sujet et auxiliaire après So : "Awa has finished." -> "So have I!" (ou "I have too").',
          'Pour dire « Moi non plus » après une phrase négative, on inverse après Neither ou Nor : "Moussa doesn’t like cold weather." -> "Neither do I!" (ou "I don’t either"). Attention : jamais *Neither don’t I* (double négation interdite) !'
        ]
      },
      {
        title: '3. Les tags de surprise / intérêt (« Vraiment ? / Ah bon ? »)',
        body: [
          'En conversation, un tag affirmatif après une phrase affirmative exprime la surprise ou l’ironie : "Oh, you’ve bought a new car, have you?"'
        ],
        callout: {
          type: 'warning',
          title: 'Attention à Neither + auxiliaire AFFIRMATIF',
          text: 'Neither et Nor portent déjà la négation : on écrit "Neither DID I" et "Neither CAN she", jamais *Neither didn’t I*.'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-19-1',
        title: 'Exercice 1 : Tags délicats',
        prompt: 'Complétez : 1) There’s a pharmacy nearby, ___? 2) That wasn’t fair, ___? 3) You used to live in Louga, ___?',
        solution: '1) isn’t there? 2) was it? 3) didn’t you?'
      },
      {
        id: 'ex-2nde-ang-19-2',
        title: 'Exercice 2 : So / Neither',
        prompt: 'Répondez « Moi aussi / Moi non plus » (avec I) : 1) "I’ve never been to Bamako." 2) "I love yassa." 3) "I’m going to revise tonight."',
        solution: '1) Neither have I. (ou I haven’t either.) 2) So do I. 3) So am I.'
      },
      {
        id: 'ex-2nde-ang-19-3',
        title: 'Exercice 3 : Have vs Have got',
        prompt: 'Ajoutez le tag : 1) She has got two brothers, ___? 2) She has lunch at 1 p.m., ___?',
        solution: '1) hasn’t she? (have got = auxiliaire have). 2) doesn’t she? (have = verbe ordinaire d’action).'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "I don’t like bitter tea." — "___."',
        options: ['So do I', 'Neither don’t I', 'Neither do I', 'I don’t too'],
        correctIndex: 2,
        explanation: 'Accord négatif : Neither + auxiliaire affirmatif + sujet (Neither do I).'
      },
      {
        question: 'Complétez : "There were plenty of seats in the hall, ___?"',
        options: ['weren’t they', 'weren’t there', 'didn’t there', 'wasn’t it'],
        correctIndex: 1,
        explanation: 'There reste there dans le question tag.'
      },
      {
        question: 'Complétez : "Fatou passed her driving test." — "___!"',
        options: ['So did her brother', 'So passed her brother', 'Neither did her brother', 'Her brother did either'],
        correctIndex: 0,
        explanation: 'Passed est au Past Simple : So + did + sujet.'
      },
      {
        question: 'Que marque une intonation descendante sur un question tag ?',
        options: ['Une vraie ignorance totale', 'Une demande de confirmation (on s’attend à ce que l’autre soit d’accord)', 'Une colère violente', 'Une question fermée sans attente'],
        correctIndex: 1,
        explanation: 'Intonation descendante = recherche d’approbation.'
      }
    ],
    lexicon: [
      { term: 'So + aux + S', definition: 'Forme d’accord positif (« moi aussi »).' },
      { term: 'Neither / Nor + aux + S', definition: 'Forme d’accord négatif (« moi non plus »).' },
      { term: 'Falling intonation', definition: 'Intonation descendante indiquant qu’on attend une confirmation.' },
      { term: 'Rising intonation', definition: 'Intonation montante posant une vraie question.' }
    ]
  },
  {
    id: '2nde-ang-20-gerunds',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'Le gérondif (The Gerunds)',
    subtitle: 'V-ing vs to-infinitive, prepositional to + V-ing, passive gerunds and possessive + gerund.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser les listes de verbes suivis du gérondif vs infinitif avec to',
      'Employer le gérondif après les locutions en to prépositionnel (object to, be committed to, in addition to)',
      'Découvrir le gérondif passif (being + V-pp) et l’emploi avec un pronom/possessif'
    ],
    memo: [
      'To prépositionnel + V-ing : look forward to, be/get used to, object to, be opposed to, in addition to.',
      'Verbes à sens différent : try + V-ing (essayer une solution) vs try + to + BV (faire un effort) ; regret + V-ing (regretter un fait passé) vs regret + to + BV (annoncer une mauvaise nouvelle).',
      'Gérondif passif : being + participe passé ("Nobody likes being lied to").'
    ],
    sections: [
      {
        title: '1. Locutions en to prépositionnel + V-ing',
        body: [
          'En Seconde, retenez qu’après toute expression où to est une préposition (pouvant être suivie d’un nom), on met V-ing : "She objected to paying the extra fee", "In addition to studying maths, he learns coding", "The village is committed to protecting the forest."'
        ],
        table: {
          headers: ['Verbe', '+ V-ing', '+ to + BV'],
          rows: [
            ['try', 'Tester un moyen (« essaie de voir si... »)', 'Faire un effort difficile (« tâcher de »)'],
            ['regret', 'Regretter ce qu’on a fait (passé)', 'Être désolé d’annoncer (« We regret to inform you... »)'],
            ['mean', 'Impliquer, signifier (« Passing means working »)', 'Avoir l’intention de (« I didn’t mean to hurt you »)'],
            ['remember / forget', 'Souvenir d’un fait passé', 'Ne pas oublier de faire (futur)']
          ]
        }
      },
      {
        title: '2. Le gérondif passif et parfait',
        body: [
          'Le gérondif peut prendre la forme passive (being + V-pp) : "He hates being interrupted." Il peut aussi prendre la forme parfaite (having + V-pp) pour insister sur l’antériorité : "She denied having seen the letter."'
        ]
      },
      {
        title: '3. Sujet propre du gérondif',
        body: [
          'Quand le gérondif a son propre sujet, on utilise un pronom objet (courant) ou un déterminant possessif (soutenu) : "Do you mind me / my opening the window?"'
        ],
        callout: {
          type: 'tip',
          title: 'Test rapide pour to',
          text: 'Remplacez le verbe par le nom "this" : si "object to this" ou "in addition to this" sonne juste, alors to est une préposition et exige V-ing !'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-20-1',
        title: 'Exercice 1 : To prépositionnel',
        prompt: 'Complétez : 1) In addition to ___ (teach) history, he coaches football. 2) The residents objected to ___ (build) a factory near the school.',
        solution: '1) teaching. 2) building.'
      },
      {
        id: 'ex-2nde-ang-20-2',
        title: 'Exercice 2 : Try / Regret / Mean',
        prompt: 'Complétez : 1) "If your phone freezes, try ___ (restart) it." 2) "We regret ___ (inform) you that the flight is delayed."',
        solution: '1) restarting (tester une solution). 2) to inform (annonce formelle).'
      },
      {
        id: 'ex-2nde-ang-20-3',
        title: 'Exercice 3 : Gérondif passif',
        prompt: 'Complétez : "Children enjoy ___ (tell) stories by their elders."',
        solution: 'being told (sens passif après enjoy).'
      }
    ],
    quiz: [
      {
        question: 'Complétez : "We regret ___ you that your application was not accepted."',
        options: ['informing', 'to inform', 'inform', 'having inform'],
        correctIndex: 1,
        explanation: 'Regret + to + BV sert à annoncer poliment une mauvaise nouvelle.'
      },
      {
        question: 'Complétez : "She objected to ___ treated unfairly."',
        options: ['be', 'being', 'been', 'to be'],
        correctIndex: 1,
        explanation: 'Object to est suivi du gérondif, ici passif : being treated.'
      },
      {
        question: 'Que signifie "Changing school means making new friends" ?',
        options: ['Avoir l’intention de se faire des amis', 'Impliquer / avoir pour conséquence de se faire des amis', 'Refuser de se faire des amis', 'Oublier ses amis'],
        correctIndex: 1,
        explanation: 'Mean + V-ing signifie « impliquer / signifier ».'
      },
      {
        question: 'Complétez : "Try ___ this heavy box; let’s see if you can lift it."',
        options: ['lifting', 'to lift', 'lifted', 'lift'],
        correctIndex: 1,
        explanation: 'Faire un effort physique pour réussir : try + to + BV (try to lift).'
      }
    ],
    lexicon: [
      { term: 'Passive gerund', definition: 'Forme being + participe passé employée après un verbe ou une préposition.' },
      { term: 'Object to', definition: 'Verbe prépositionnel signifiant « s’opposer à », suivi de V-ing.' },
      { term: 'Regret to + BV', definition: 'Formule polie pour annoncer une mauvaise nouvelle.' },
      { term: 'Mean + V-ing', definition: 'Signifier ou entraîner comme conséquence.' }
    ]
  },
  {
    id: '2nde-ang-21-word-building',
    classId: 'seconde',
    subjectId: 'anglais',
    series: 'Tronc commun',
    title: 'La formation des mots (Word Building)',
    subtitle: 'Prefixes, suffixes, conversion (noun <-> verb) and irregular word families in Seconde.',
    duration: '2 h',
    difficulty: 'Intermédiaire',
    objectives: [
      'Maîtriser les préfixes de degré, de temps et d’opposition (under-, over-, inter-, semi-, anti-, pre-, post-)',
      'Former des mots dérivés complexes et des familles irrégulières (long/length, broad/broaden, choose/choice)',
      'Comprendre la conversion grammaticale (sans changement de forme : record / to record)'
    ],
    memo: [
      'Adjectif -> Verbe avec -en ou en- : wide -> widen, strong -> strengthen, rich -> enrich, large -> enlarge.',
      'Familles irrégulières : high/height, deep/depth, wide/width, long/length, strong/strength, poor/poverty, proud/pride.',
      'Conversion : même orthographe mais accentuation différente (un NOM sur la 1re syllabe : PREsent, REcord ; un VERBE sur la 2e : preSENT, reCORD).'
    ],
    sections: [
      {
        title: '1. Préfixes sémantiques et dérivation verbale',
        body: [
          'En Seconde, enrichissez votre vocabulaire grâce aux préfixes : over- (excès : overfish, overcrowded), under- (insuffisance : underestimate, underdeveloped), mis- (mal : misunderstand, mislead), inter- (entre : international, interact), fore- (avant : foresee, forecast).',
          'Pour transformer un adjectif ou un nom en verbe, on utilise les suffixes -en (widen, shorten, strengthen), -ify (simplify, purify), -ize (modernize, organize) ou le préfixe en- (encourage, enable, enrich).'
        ],
        table: {
          headers: ['Adjectif / Verbe', 'Nom dérivé', 'Verbe dérivé'],
          rows: [
            ['long / wide / deep', 'length / width / depth', 'lengthen / widen / deepen'],
            ['strong / high', 'strength / height', 'strengthen / heighten'],
            ['proud / poor', 'pride / poverty', '— / impoverish'],
            ['choose / lose / prove', 'choice / loss / proof', 'choose / lose / prove']
          ]
        }
      },
      {
        title: '2. Familles de mots irrégulières',
        body: [
          'Les épreuves de lycée testent souvent les noms abstraits qui changent de voyelle ou de consonne par rapport à l’adjectif ou au verbe : grow -> growth, die -> death, live -> life, succeed -> success, weigh -> weight, warm -> warmth.'
        ]
      },
      {
        title: '3. La conversion (Zero Derivation)',
        body: [
          'L’anglais transforme facilement un nom en verbe sans suffixe : a water -> to water the plants ; a bottle -> to bottle ; a Google search -> to search. Pour les mots bisyllabiques comme record, export, import, increase, protest, le nom porte l’accent sur la 1re syllabe et le verbe sur la 2e.'
        ],
        callout: {
          type: 'tip',
          title: 'Vigilance orthographique',
          text: 'Attention à "pronounce -> pronunciation" (le o disparaît), "explain -> explanation" (le i disparaît), et "lose -> loss" (un seul o, double s).'
        }
      }
    ],
    exercises: [
      {
        id: 'ex-2nde-ang-21-1',
        title: 'Exercice 1 : Familles irrégulières',
        prompt: 'Donnez le nom correspondant : 1) deep — 2) strong — 3) choose — 4) proud.',
        solution: '1) depth. 2) strength. 3) choice. 4) pride.'
      },
      {
        id: 'ex-2nde-ang-21-2',
        title: 'Exercice 2 : Former des verbes',
        prompt: 'Transformez ces adjectifs en verbes signifiant « rendre + adj » : wide, short, simple, rich.',
        solution: 'widen, shorten, simplify, enrich.'
      },
      {
        id: 'ex-2nde-ang-21-3',
        title: 'Exercice 3 : Préfixes over- / under- / mis-',
        prompt: 'Complétez le mot : 1) Don’t ___estimate your opponent’s strength. 2) Many oceans suffer from ___fishing.',
        solution: '1) underestimate (sous-estimer). 2) overfishing (surpêche).'
      }
    ],
    quiz: [
      {
        question: 'Quel nom correspond à l’adjectif "high" ?',
        options: ['highness only', 'height', 'hight', 'highment'],
        correctIndex: 1,
        explanation: 'High -> height (hauteur).'
      },
      {
        question: 'Quel verbe signifie « élargir » à partir de "wide" ?',
        options: ['widefy', 'widen', 'enwide', 'widize'],
        correctIndex: 1,
        explanation: 'Wide + -en -> widen.'
      },
      {
        question: 'Quel mot complète : "The ___ (explain) of the theorem was very clear" ?',
        options: ['explaination', 'explanation', 'explainement', 'explanatory'],
        correctIndex: 1,
        explanation: 'Explain -> explanation (sans i).'
      },
      {
        question: 'Qu’est-ce que la « conversion » en formation des mots ?',
        options: ['L’ajout d’un préfixe négatif', 'Le changement de classe grammaticale sans changer l’orthographe (ex. water -> to water)', 'La suppression des voyelles', 'La traduction littérale'],
        correctIndex: 1,
        explanation: 'La conversion (ou dérivation zéro) permet d’utiliser un nom comme verbe ou inversement.'
      }
    ],
    lexicon: [
      { term: 'Conversion', definition: 'Passage d’un mot d’une classe grammaticale à une autre sans suffixe ni préfixe.' },
      { term: 'Underestimate', definition: 'Sous-estimer (préfixe under- marquant l’insuffisance).' },
      { term: 'Overfish', definition: 'Surexploiter les ressources halieutiques (préfixe over- marquant l’excès).' },
      { term: 'Abstract noun', definition: 'Nom désignant une qualité ou notion abstraite (length, strength, pride).' }
    ]
  }
];
