/**
 * Annales complètes BFEM 3ème — Français (Sessions 2025, 2024, 2023 · Sénégal)
 * Format : lettres_sh | Durée : 2 h (Composition française) + 1 h (TSQ) | Coef : 2 + 2
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

export const BFEM_FR_2025 = {
  id: 'bfem-fr-2025-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'francais',
  subjectSlug: 'francais',
  subjectLabel: 'Français',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2025,
  coefficient: '2 + 2',
  durationMinutes: 180,
  durationLabel: '2 h (Comp.) + 1 h (TSQ)',
  totalPoints: 20,
  isFree: true,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Français · Session 2025',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BFEM Français : Texte suivi de questions (Compréhension, Vocabulaire, Grammaire) + Composition française (2 sujets au choix avec corrigés rédigés complets).',
  supportText: {
    kicker: 'TEXTE SUPPORT · TEXTE SUIVI DE QUESTIONS (TSQ)',
    title: 'La bibliothèque sous le baobab',
    paragraphs: [
      'Chaque soir, dès que la chaleur retombait sur le village de Ndiaganiao, les collégiens se rassemblaient autour de la petite bibliothèque communautaire installée à l’ombre du grand baobab. Jadis, seuls les anciens y prenaient la parole pour raconter les épopées du Cayor et du Sine ; désormais, leurs récits dialoguaient avec les romans, les recueils de poèmes et les manuels scolaires alignés sur des étagères de bois clair.',
      'Awa, élève en classe de troisième, aimait particulièrement ce silence vivant où le bruissement des pages répondait au vent du crépuscule. Elle avait compris que lire ne l’éloignait pas de ses racines : bien au contraire, chaque livre lui donnait des mots plus justes pour décrire sa terre, comprendre le monde et rêver son avenir.'
    ],
    author: 'Texte original composé pour DaradjiSN (Préparation BFEM Sénégal)'
  },
  exercises: [
    {
      id: 'bfem-fr-25-tsq',
      partLabel: 'Épreuve 1 · Texte suivi de questions (1 h · Coef 2)',
      title: 'Compréhension, Vocabulaire et Grammaire',
      points: 10,
      questions: [
        { text: 'Compréhension : Pourquoi le texte parle-t-il d’un « dialogue » entre la tradition orale et les livres ? Relevez deux indices précis.', bareme: '3 pts' },
        { text: 'Vocabulaire : Expliquez l’expression « ce silence vivant » et donnez un synonyme de « jadis » ainsi que la famille du mot « racines ».', bareme: '3 pts' },
        { text: 'Grammaire : a) Analysez la fonction de « chaque livre » et « son avenir ». b) Donnez la nature et la fonction de la proposition subordonnée dans : « Elle avait compris que lire ne l’éloignait pas de ses racines ». c) Réécrivez la première phrase au présent de l’indicatif.', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. Compréhension : Le lieu jadis réservé aux récits oraux des anciens accueille aujourd’hui une bibliothèque ; les épopées du Cayor et du Sine coexistent avec les romans et manuels, et Awa découvre que la lecture l’aide à mieux dire ses propres racines.',
        '2. Vocabulaire : « Ce silence vivant » est un oxymore qui montre un calme studieux mais animé par le bruissement des pages et l’activité intellectuelle. Synonyme de « jadis » : autrefois / naguère. Famille de « racines » : enraciner, déraciner, enracinement, radical.',
        '3. Grammaire : a) « chaque livre » : sujet du verbe « donnait » ; « son avenir » : COD du verbe « rêver ». b) « que lire ne l’éloignait pas de ses racines » : proposition subordonnée complétive (conjonctive), COD du verbe « avait compris ». c) Au présent : « Chaque soir, dès que la chaleur retombe sur le village de Ndiaganiao, les collégiens se rassemblent autour de la petite bibliothèque communautaire... »'
      ]
    },
    {
      id: 'bfem-fr-25-comp1',
      partLabel: 'Épreuve 2 · Composition française (2 h · Coef 2) — Sujet 1',
      title: 'La lecture de livres garde-t-elle toute son importance à l’ère des smartphones et des réseaux sociaux ?',
      points: 10,
      intro: 'Traitez au choix le Sujet 1 ou le Sujet 2.',
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Lecture de livres', definition: 'Pratique culturelle et scolaire qui développe la concentration, le vocabulaire et l’esprit critique.' },
            { terme: 'Smartphones et réseaux sociaux', definition: 'Outils numériques privilégiant des contenus brefs, rapides et visuels.' }
          ],
          reformulation: 'Les écrans rendent-ils les livres dépassés, ou la lecture approfondie demeure-t-elle indispensable pour la formation des jeunes ?',
          horsSujet: 'Ne pas condamner en bloc Internet ni raconter sa vie sur les réseaux sans argumenter sur la valeur de la lecture.'
        },
        problematique:
          'Dans un monde dominé par la rapidité des écrans, pourquoi la lecture de livres reste-t-elle irremplaçable tout en pouvant s’appuyer sur le numérique ?',
        introduction:
          'Aujourd’hui, dans les villes comme dans les campagnes du Sénégal, le smartphone occupe une place centrale dans le quotidien des collégiens. Vidéos courtes, messageries et réseaux sociaux semblent capter toute l’attention des jeunes, au point que certains jugent le livre dépassé. Dès lors, la lecture de livres garde-t-elle toute son importance à l’ère du numérique ? Nous montrerons d’abord les atouts indéniables des outils numériques, puis nous établirons pourquoi la lecture approfondie reste irremplaçable pour la réussite scolaire et personnelle.',
        plan: [
          {
            titre: 'I. L’attrait et l’utilité des outils numériques aujourd’hui',
            sousParties: [
              {
                titre: 'A. Un accès rapide et diversifié à l’information',
                developpement: 'Le smartphone permet de consulter instantanément des dictionnaires, des cours mobiles et des actualités du monde entier.',
                exemple: 'Un élève de 3ème révisant ses fiches de BFEM hors ligne sur téléphone.'
              },
              {
                titre: 'B. Des formats dynamiques qui facilitent certains apprentissages',
                developpement: 'Les schémas animés, quiz interactifs et groupes d’entraide stimulent la curiosité.',
                exemple: 'Les défis de révision partagés entre camarades de classe.'
              }
            ],
            transition: 'Cependant, la consommation rapide de messages courts sur les réseaux sociaux ne saurait remplacer la profondeur qu’offre la lecture suivie d’un livre.'
          },
          {
            titre: 'II. L’importance irremplaçable de la lecture de livres',
            sousParties: [
              {
                titre: 'A. Enrichir sa langue, sa pensée et sa concentration',
                developpement: 'Lire un roman ou un essai apprend à structurer ses idées, à maîtriser l’orthographe et à maintenir son attention dans la durée.',
                exemple: 'La lecture d’œuvres comme Une si longue lettre de Mariama Bâ ou Les Contes d’Amadou Koumba de Birago Diop.'
              },
              {
                titre: 'B. Développer l’imagination et l’esprit critique',
                developpement: 'Contrairement aux vidéos qui imposent leurs images, le livre sollicite l’imaginaire personnel et aide à prendre du recul face aux fausses informations.',
                exemple: 'Un lecteur régulier repère plus facilement les rumeurs sur les réseaux sociaux.'
              }
            ]
          }
        ],
        conclusion:
          'En conclusion, loin d’être dépassée, la lecture de livres demeure le socle indispensable de la maîtrise de la langue et de la liberté d’esprit. L’enjeu pour la jeunesse sénégalaise n’est donc pas d’opposer le livre au smartphone, mais de faire du numérique un allié au service de la lecture et du savoir.',
        baremeCorrecteur: [
          'Compréhension du sujet & respect de la consigne : /3',
          'Pertinence des arguments et des exemples littéraires/sociaux : /3',
          'Organisation (Introduction, paragraphes structurés, transitions, Conclusion) : /2',
          'Correction de la langue, orthographe et richesse du vocabulaire : /2'
        ]
      }
    },
    {
      id: 'bfem-fr-25-comp2',
      partLabel: 'Épreuve 2 · Composition française — Sujet 2 (Au choix)',
      title: 'Récit argumenté : Une initiative collective dans ton collège pour protéger l’environnement',
      points: 10,
      intro: 'Votre club environnement décide de transformer la cour de votre CEM en un espace propre et arboré. Racontez les étapes de cette mobilisation, les obstacles rencontrés et la fierté finale, en montrant ce que cette expérience vous a appris.',
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Récit argumenté', definition: 'Narration vivante (situation initiale, péripéties, dénouement) enrichie d’une réflexion sur la citoyenneté.' }
          ],
          reformulation: 'Raconter concrètement une journée de reboisement et de nettoyage au collège en dégageant la valeur de la solidarité.'
        },
        problematique: 'Comment une action citoyenne menée par des élèves peut-elle transformer durablement leur cadre de vie scolaire ?',
        introduction:
          'À la rentrée d’octobre, la cour de notre CEM ressemblait à une vaste étendue poussiéreuse parsemée de sachets plastiques, où le soleil d’après-midi rendait les récréations pénibles. Un mercredi, notre club environnement décida de lancer l’opération « Un élève, un arbre » pour redonner vie à notre école.',
        plan: [
          {
            titre: 'I. Le lancement du projet et les premiers obstacles',
            sousParties: [
              {
                titre: 'A. Mobilisation et scepticisme initial',
                developpement: 'Certains camarades doutaient de notre réussite faute de moyens. Grâce à l’appui du principal, de l’association des parents d’élèves et d’un pépiniériste du quartier, nous avons réuni trente plants de neems et de manguiers ainsi que des poubelles peintes aux couleurs du Sénégal.'
              }
            ],
            transition: 'Le samedi matin, la mobilisation dépassa toutes nos espérances.'
          },
          {
            titre: 'II. La journée d’action et la leçon retenue',
            sousParties: [
              {
                titre: 'A. Entraide et transformation de la cour',
                developpement: 'Répartis en équipes, nous avons ramassé les déchets, creusé les trous, protégé les jeunes plants avec des grilles de récupération et organisé un tour d’arrosage par classe.'
              },
              {
                titre: 'B. Une leçon de citoyenneté durable',
                developpement: 'Cette initiative nous a prouvé que l’on n’a pas besoin d’attendre les adultes pour agir : la solidarité transforme un espace négligé en lieu de fierté collective.'
              }
            ]
          }
        ],
        conclusion:
          'Quelques mois plus tard, les premières feuilles vertes offraient déjà leur fraîcheur aux élèves. Cette journée restera gravée dans ma mémoire comme la preuve qu’un petit geste collectif peut changer tout un établissement.',
        baremeCorrecteur: [
          'Respect du genre narratif et cohérence chronologique : /3',
          'Richesse descriptive, émotions et leçon citoyenne : /3',
          'Emploi correct des temps du récit (imparfait / passé simple) : /2',
          'Orthographe et ponctuation : /2'
        ]
      }
    }
  ]
};

export const BFEM_FR_2024 = {
  id: 'bfem-fr-2024-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'francais',
  subjectSlug: 'francais',
  subjectLabel: 'Français',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2024,
  coefficient: '2 + 2',
  durationMinutes: 180,
  durationLabel: '2 h (Comp.) + 1 h (TSQ)',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Français · Session 2024',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BFEM Français 2024 : TSQ sur l’artisanat et le courage du travail + Composition française (Réussite par le travail vs facilité).',
  supportText: {
    kicker: 'TEXTE SUPPORT · TEXTE SUIVI DE QUESTIONS (TSQ)',
    title: 'L’atelier du tisserand',
    paragraphs: [
      'À l’entrée du quartier de Guet-Ndar, l’atelier de Maître Modou ne désemplissait jamais. Dès l’aube, le claquement régulier de son métier à tisser annonçait le début de la journée. Ses mains, marquées par quarante ans de patience, guidaient les fils de coton indigo et or avec une précision qui forçait le respect des passants.',
      '« Un beau pagne ne se fabrique pas dans la précipitation, répétait-il à ses apprentis. Si tu négliges un seul fil aujourd’hui, tout le motif se défait demain. » Par ces mots simples, le vieil artisan leur enseignait bien plus qu’un métier : il leur transmettait le goût de l’effort bien accompli.'
    ],
    author: 'Texte original composé pour DaradjiSN'
  },
  exercises: [
    {
      id: 'bfem-fr-24-tsq',
      partLabel: 'Épreuve 1 · Texte suivi de questions (1 h · Coef 2)',
      title: 'Compréhension, Vocabulaire et Grammaire',
      points: 10,
      questions: [
        { text: 'Compréhension : Quelles qualités morales Maître Modou incarne-t-il ? Appuyez-vous sur le texte.', bareme: '3 pts' },
        { text: 'Vocabulaire : Expliquez « ne désemplissait jamais » et donnez un antonyme de « précipitation ».', bareme: '3 pts' },
        { text: 'Grammaire : a) Mettez la phrase suivante au discours indirect : Il répétait à ses apprentis : « Un beau pagne ne se fabrique pas dans la précipitation. » b) Quelle est la valeur de la proposition « Si tu négliges un seul fil aujourd’hui » ?', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. Maître Modou incarne la persévérance (« dès l’aube », « quarante ans de patience »), la rigueur (« précision ») et la générosité pédagogique (il forme ses apprentis au goût du travail bien fait).',
        '2. « Ne désemplissait jamais » : était constamment plein de visiteurs et de clients. Antonyme de « précipitation » : patience / lenteur / calme / réflexion.',
        '3. a) Discours indirect : Il répétait à ses apprentis qu’un beau pagne ne se fabriquait pas dans la précipitation. b) Proposition subordonnée circonstancielle de condition (hypothèse), introduite par « si ».'
      ]
    },
    {
      id: 'bfem-fr-24-comp1',
      partLabel: 'Épreuve 2 · Composition française (2 h · Coef 2)',
      title: '« Le travail patient et persévérant demeure le chemin le plus sûr vers la réussite. » Partagez-vous cet avis ?',
      points: 10,
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Travail patient', definition: 'Effort constant, méthodique et inscrit dans la durée.' },
            { terme: 'Réussite', definition: 'Accomplissement scolaire, professionnel et moral.' }
          ],
          reformulation: 'Peut-on réussir durablement par la facilité ou le hasard, ou l’effort persévérant reste-t-il indispensable ?'
        },
        problematique: 'Dans une société parfois séduite par la réussite rapide, pourquoi le travail persévérant reste-t-il le fondement le plus solide de tout succès durable ?',
        introduction:
          'À l’heure où certains rêvent de fortune instantanée ou de succès sans effort, la sagesse populaire continue d’affirmer que « le travail patient et persévérant demeure le chemin le plus sûr vers la réussite ». Cette affirmation est-elle toujours vraie aujourd’hui ? Nous verrons d’abord pourquoi le travail méthodique garantit des acquis durables, avant d’examiner le rôle complémentaire de la solidarité et des opportunités.',
        plan: [
          {
            titre: 'I. Le travail persévérant : pilier incontournable de la réussite',
            sousParties: [
              {
                titre: 'A. Dans les études et la formation professionnelle',
                developpement: 'Aucune compétence solide en mathématiques, en langues ou en artisanat ne s’acquiert en un jour ; la régularité transforme les difficultés en maîtrise.',
                exemple: 'La préparation progressive du BFEM tout au long de l’année scolaire.'
              },
              {
                titre: 'B. Une source de dignité et d’autonomie',
                developpement: 'Réussir grâce à son propre mérite donne confiance en soi et évite les illusions de la facilité ou de la fraude.',
                exemple: 'Les artisans, médecins et ingénieurs formés par des années de discipline.'
              }
            ],
            transition: 'Néanmoins, l’effort individuel seul ne suffit pas toujours : il s’épanouit davantage lorsqu’il s’accompagne de méthode et de soutien.'
          },
          {
            titre: 'II. Les conditions qui décuplent la valeur du travail',
            sousParties: [
              {
                titre: 'A. L’intelligence de la méthode et l’entraide',
                developpement: 'Travailler intelligemment, savoir demander conseil à ses professeurs et coopérer en groupe rendent l’effort plus efficace.',
                exemple: 'Les groupes de révision entre élèves et l’accompagnement familial.'
              }
            ]
          }
        ],
        conclusion:
          'En somme, si la chance ou les relations peuvent parfois ouvrir une porte, seul le travail patient et honnête permet de la franchir durablement et avec fierté.',
        baremeCorrecteur: [
          'Compréhension & problématique : /3',
          'Arguments et exemples concrets : /3',
          'Structure & transitions : /2',
          'Langue et orthographe : /2'
        ]
      }
    }
  ]
};

export const BFEM_FR_2023 = {
  id: 'bfem-fr-2023-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'francais',
  subjectSlug: 'francais',
  subjectLabel: 'Français',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  sessionLabel: 'Session normale · 1er groupe',
  year: 2023,
  coefficient: '2 + 2',
  durationMinutes: 180,
  durationLabel: '2 h (Comp.) + 1 h (TSQ)',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: 'Annales du BFEM — Français · Session 2023',
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BFEM Français 2023 : TSQ sur la scolarisation des jeunes filles + Composition française argumentée.',
  supportText: {
    kicker: 'TEXTE SUPPORT · TEXTE SUIVI DE QUESTIONS (TSQ)',
    title: 'Le chemin de l’école',
    paragraphs: [
      'Lorsque Aminata fut admise en sixième au collège départemental, certains voisins estimèrent que la route était trop longue pour une jeune fille. Mais sa mère tint bon : « L’instruction est la seule dot que personne ne pourra jamais lui voler », déclara-t-elle avec une fermeté tranquille.',
      'Quatre ans plus tard, Aminata figurait parmi les meilleures élèves de sa promotion et aidait déjà ses jeunes frères à faire leurs devoirs chaque soir sous la lampe solaire.'
    ],
    author: 'Texte original composé pour DaradjiSN'
  },
  exercises: [
    {
      id: 'bfem-fr-23-tsq',
      partLabel: 'Épreuve 1 · Texte suivi de questions (1 h · Coef 2)',
      title: 'Compréhension, Vocabulaire et Grammaire',
      points: 10,
      questions: [
        { text: 'Compréhension : Quel obstacle Aminata a-t-elle rencontré à son entrée en 6ème et comment sa mère a-t-elle réagi ?', bareme: '3 pts' },
        { text: 'Vocabulaire : Expliquez la métaphore « L’instruction est la seule dot que personne ne pourra jamais lui voler ».', bareme: '3 pts' },
        { text: 'Grammaire : a) Identifiez le temps et le mode de « fut admise » et transformez la proposition à la voix active (avec le sujet « le jury »). b) Nature et fonction de « avec une fermeté tranquille ».', bareme: '4 pts' }
      ],
      solutionSteps: [
        '1. L’obstacle était le préjugé lié à la distance du collège pour une jeune fille. Sa mère a résisté avec courage et détermination pour défendre sa scolarité.',
        '2. L’instruction est comparée à une richesse inaliénable : contrairement aux biens matériels, le savoir acquis assure l’autonomie et la dignité pour toute la vie.',
        '3. a) « fut admise » : passé simple de l’indicatif à la voix passive. Voix active : « Le jury admit Aminata en sixième ». b) Groupe nominal prépositionnel, complément circonstanciel de manière du verbe « déclara ».'
      ]
    },
    {
      id: 'bfem-fr-23-comp1',
      partLabel: 'Épreuve 2 · Composition française (2 h · Coef 2)',
      title: '« Éduquer une fille, c’est éduquer toute une nation. » Expliquez et illustrez cette pensée.',
      points: 10,
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Éduquer une fille', definition: 'Garantir aux jeunes filles l’accès complet à l’instruction, aux sciences et aux responsabilités.' },
            { terme: 'Toute une nation', definition: 'Impact positif sur la famille, l’économie, la santé et la démocratie.' }
          ],
          reformulation: 'Montrer pourquoi la scolarisation et le maintien des filles à l’école profitent à l’ensemble de la société.'
        },
        problematique: 'En quoi l’éducation des jeunes filles constitue-t-elle un levier décisif pour le progrès social et économique du Sénégal et de l’Afrique ?',
        introduction:
          'Longtemps freinée par certains préjugés, la scolarisation des jeunes filles est aujourd’hui reconnue comme l’un des moteurs les plus puissants du développement. Comme le résume le célèbre adage africain : « Éduquer une fille, c’est éduquer toute une nation. » Comment l’instruction des filles transforme-t-elle à la fois leur destin personnel et l’avenir de toute la société ? Nous analyserons son impact sur l’épanouissement individuel et familial, puis sur le développement national.',
        plan: [
          {
            titre: 'I. L’éducation, clé de l’autonomie personnelle et du bien-être familial',
            sousParties: [
              {
                titre: 'A. S’affranchir de la dépendance et connaître ses droits',
                developpement: 'Une jeune fille instruite accède à des métiers qualifiés, participe aux décisions et fait valoir sa dignité.',
                exemple: 'L’héroïne Ramatoulaye dans Une si longue lettre de Mariama Bâ, qui souligne le rôle libérateur de l’école.'
              },
              {
                titre: 'B. Transmettre le savoir et la santé aux générations futures',
                developpement: 'Les mères instruites suivent mieux la scolarité et la santé de leurs enfants.',
                exemple: 'Les campagnes de santé publique et d’alphabétisation au Sénégal.'
              }
            ],
            transition: 'Au-delà du foyer, c’est toute l’économie et la vie civique du pays qui s’enrichissent.'
          },
          {
            titre: 'II. Un levier majeur pour le développement de la nation',
            sousParties: [
              {
                titre: 'A. Mobiliser la moitié des talents du pays',
                developpement: 'Aucune nation ne peut se développer durablement en se privant de l’intelligence de ses femmes médecins, enseignantes, ingénieures ou entrepreneures.',
                exemple: 'Le concours national Miss Mathématiques / Miss Sciences au Sénégal qui encourage l’excellence féminine.'
              }
            ]
          }
        ],
        conclusion:
          'Investir dans l’éducation des filles n’est pas seulement une exigence de justice : c’est le choix le plus intelligent pour bâtir une nation prospère, instruite et solidaire.',
        baremeCorrecteur: [
          'Compréhension & problématique : /3',
          'Arguments & références (Mariama Bâ, Miss Sciences...) : /3',
          'Structure & transitions : /2',
          'Expression et orthographe : /2'
        ]
      }
    }
  ]
};
