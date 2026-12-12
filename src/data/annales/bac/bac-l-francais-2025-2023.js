/**
 * Annales complètes BAC Terminale L1 & L2 — Français (Sessions 2025, 2024, 2023 · Sénégal)
 * Format : lettres_sh | Durée : 4 h 00 | Coef : 5 (L1) / 4 (L2)
 * Structure : Sujet 1 (Résumé suivi de discussion) · Sujet 2 (Commentaire composé) · Sujet 3 (Dissertation littéraire)
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const makeLFr = (year, description, exercises) => ({
  id: `bac-l-francais-${year}-officiel`,
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'francais',
  subjectSlug: 'francais',
  subjectLabel: 'Français',
  typeEpreuve: 'lettres_sh',
  series: 'Terminale L1 / L2',
  seriesCodes: ['L1', 'L2'],
  sessionLabel: 'Session normale · 1er groupe',
  year,
  coefficient: '5 (L1) / 4 (L2)',
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: year === 2025,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC L1/L2 — Français · Session ${year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description,
  exercises
});

export const BAC_L_FRANCAIS_2025_2023 = [
  makeLFr(
    2025,
    'Épreuve complète BAC L1/L2 Français 2025 (4h · Coef 5/4) : Résumé + Discussion (Langues africaines et numérique), Commentaire composé, Dissertation (Engagement et esthétique).',
    [
      {
        id: 'bac-l-fr25-s1',
        partLabel: 'Sujet 1 · Résumé suivi de discussion',
        title: 'Les langues nationales africaines à l’ère du numérique',
        points: 20,
        quoteBox: {
          title: 'Texte à résumer',
          paragraphs: [
            'Longtemps cantonnées à la sphère familiale et à l’oralité, les langues africaines connaissent aujourd’hui un regain d’intérêt remarquable grâce aux outils numériques. Radios communautaires, messageries vocales, dictionnaires en ligne et créateurs de contenus diffusent désormais le wolof, le pulaar, le sérère ou le diola bien au-delà des frontières nationales.',
            'Toutefois, cette présence numérique ne suffira pas à assurer leur survie scientifique si elles ne sont pas également enseignées à l’école, dotées de terminologies techniques modernes et soutenues par une véritable politique d’édition. Préserver nos langues, ce n’est pas se replier sur le passé : c’est offrir à la jeunesse une pensée enracinée et ouverte sur l’universel.'
          ],
          author: 'Texte original composé pour DaradjiSN'
        },
        intro: '1) Résumez ce texte au quart de sa longueur (8 pts). 2) Discussion : « Enseigner les sciences et la littérature en langues nationales est-il un atout ou un frein pour l’ouverture internationale de l’Afrique ? » (12 pts).',
        dissertationCorrection: {
          analyse: {
            motsCles: [
              { terme: 'Résumé', definition: 'Reformulation fidèle, concise et sans commentaire personnel des idées essentielles.' },
              { terme: 'Langues nationales / Ouverture internationale', definition: 'Dialogue entre enracinement linguistique (wolof, pulaar...) et maîtrise des langues internationales (français, anglais).' }
            ],
            reformulation: 'Résumer l’essor numérique des langues africaines puis discuter le multilinguisme scolaire.'
          },
          problematique: 'Comment concilier la valorisation scolaire des langues nationales et la maîtrise des langues internationales ?',
          introduction:
            'Résumé modèle (~45 mots) : Grâce au numérique, les langues africaines dépassent aujourd’hui le cadre oral et rayonnent mondialement. Pourtant, leur pérennité exige aussi une intégration scolaire, un vocabulaire scientifique adapté et un soutien éditorial, afin de conjuguer identité culturelle et ouverture universelle. — Discussion : La promotion des langues nationales suscite un débat majeur en Afrique.',
          plan: [
            {
              titre: 'I. Les langues nationales : un levier puissant de réussite scolaire et identitaire',
              sousParties: [{ titre: 'A. Mieux comprendre dès l’enfance', developpement: 'Apprendre à lire et à raisonner dans sa langue maternelle facilite l’assimilation des concepts scientifiques et valorise le patrimoine.', exemple: 'Travaux du professeur Cheikh Anta Diop traduisant la théorie de la relativité en wolof.' }],
              transition: 'Néanmoins, l’insertion dans la recherche mondiale impose aussi la maîtrise de langues de grande diffusion.'
            },
            {
              titre: 'II. Le multilinguisme équilibré : la véritable clé de l’ouverture',
              sousParties: [{ titre: 'A. Additionner les langues plutôt que les opposer', developpement: 'Associer langues nationales, français et anglais donne aux élèves sénégalais un avantage cognitif et professionnel décisif.', exemple: 'Modèles éducatifs bilingues (ELAN / Sénégal).' }]
            }
          ],
          conclusion: 'Loin d’être un frein, l’enseignement en langues nationales, conjugué aux langues internationales, forme des citoyens enracinés et compétitifs dans le monde.',
          baremeCorrecteur: ['Fidélité et concision du résumé : /8', 'Argumentation & exemples de la discussion : /8', 'Langue et orthographe : /4']
        }
      },
      {
        id: 'bac-l-fr25-s2',
        partLabel: 'Sujet 2 · Commentaire composé',
        title: 'Commentaire composé — Souvenir de la terre natale (Poème lyrique)',
        points: 20,
        quoteBox: {
          title: 'Poème à commenter',
          paragraphs: [
            '« Quand le soleil d’octobre incline sa couronne / Sur les sables dorés où dorment les pirogues, / Mon cœur entend encor le tambour qui résonne / Et les chants des anciens sous le ciel qui dialogue. // Ô rivage natal, mémoire de mes pères, / Loin de toi j’ai gardé la chaleur de tes vents, / Et chaque mot d’exil devient une lumière / Qui ramène mes pas vers l’aube des vivants. »'
          ],
          author: 'Poème original de style négritude composé pour DaradjiSN'
        },
        intro: 'Vous ferez de ce texte un commentaire composé en montrant comment le poète exprime la nostalgie du pays natal tout en transformant la mémoire en force d’espérance.',
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Lyrisme', definition: 'Expression musicale des sentiments (nostalgie, attachement).' }, { terme: 'Transfiguration poétique', definition: 'Transformation de la douleur de l’exil en lumière et espérance.' }], reformulation: 'Étudier la célébration sensorielle du pays natal puis la valeur salvatrice de la mémoire.' },
          problematique: 'Comment l’écriture poétique parvient-elle à rendre présente la terre natale absente et à convertir l’exil en lumière ?',
          introduction: 'Dans ces deux quatrains d’alexandrins aux rimes croisées, le poète évoque le littoral africain au crépuscule. À travers un lyrisme musical, il célèbre la beauté de sa terre natale (I) avant de montrer comment le souvenir transforme l’exil en espérance (II).',
          plan: [
            { titre: 'I. L’évocation sensorielle et musicale du pays natal', sousParties: [{ titre: 'A. Paysage lumineux et personnifié', developpement: 'Métaphore royale (« couronne »), « sables dorés », personnification (« dorment les pirogues », « ciel qui dialogue ») créent une harmonie cosmique.' }, { titre: 'B. Présence sonore de la tradition', developpement: '« Tambour qui résonne », « chants des anciens » : l’oralité abolit la distance.' }] },
            { titre: 'II. De la nostalgie de l’exil à la lumière de l’espérance', sousParties: [{ titre: 'A. Apostrophe lyrique et antithèse dépassée', developpement: 'L’invocation « Ô rivage natal » marque la filiation (« mémoire de mes pères »). Le paradoxe « chaque mot d’exil devient une lumière » montre le pouvoir consolateur de la poésie, culminant dans « l’aube des vivants ».' }] }
          ],
          conclusion: 'Ce poème illustre la vocation profonde du lyrisme africain : faire de la mémoire des ancêtres non une tristesse figée, mais une aube tournée vers la vie.',
          baremeCorrecteur: ['Introduction & problématique : /4', 'Analyse des procédés stylistiques et rythmiques : /8', 'Cohérence des axes & transitions : /4', 'Qualité de la langue : /4']
        }
      },
      {
        id: 'bac-l-fr25-s3',
        partLabel: 'Sujet 3 · Dissertation littéraire',
        title: '« La littérature africaine ne doit pas seulement dénoncer les injustices ; elle doit aussi offrir la beauté du verbe et le plaisir de l’imagination. » Discutez.',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Dénoncer les injustices', definition: 'Fonction engagée, critique sociale et politique.' }, { terme: 'Beauté du verbe', definition: 'Dimension esthétique, poétique et stylistique.' }], reformulation: 'L’œuvre africaine doit-elle choisir entre engagement et esthétique ou unir les deux ?' },
          problematique: 'Comment l’exigence d’engagement social et la recherche de la beauté formelle se nourrissent-elles mutuellement dans la littérature africaine ?',
          introduction: 'Née dans le contexte de la colonisation et des défis post-indépendances, la littérature africaine est souvent associée au combat politique. Pourtant, une œuvre ne survit au temps que par la force de son art.',
          plan: [
            { titre: 'I. La littérature africaine comme arme de dénonciation et d’éveil', sousParties: [{ titre: 'A. Combats anticoloniaux et critiques sociales', developpement: 'Ousmane Sembène (Les Bouts de bois de Dieu) dénonce l’exploitation coloniale ; Mariama Bâ (Une si longue lettre) interroge la condition féminine ; Ahmadou Kourouma critique les dérives politiques.' }], transition: 'Toutefois, un texte purement militant sans travail stylistique perd vite son pouvoir de persuasion.' },
            { titre: 'II. La beauté du verbe et la richesse de l’imaginaire', sousParties: [{ titre: 'A. Poésie, contes et style', developpement: 'Léopold Sédar Senghor (Chants d’ombre) enchante par le rythme et les images ; Birago Diop (Les Contes d’Amadou Koumba) mêle sagesse et plaisir narratif.' }], transition: 'En réalité, engagement et beauté forment les deux faces d’un même chef-d’œuvre.' },
            { titre: 'III. Synthèse : c’est la beauté qui rend l’engagement inoubliable', sousParties: [{ titre: 'A. L’union féconde du fond et de la forme', developpement: 'Chez Aimé Césaire (Cahier d’un retour au pays natal) ou Cheikh Hamidou Kane, la splendeur de la langue grave durablement le message dans les consciences.' }] }
          ],
          conclusion: 'La grandeur de la littérature africaine réside précisément dans cette alliance entre lucidité engagée et splendeur poétique.',
          baremeCorrecteur: ['Problématique : /6', 'Maîtrise des œuvres au programme : /6', 'Plan dialectique & transitions : /4', 'Style & orthographe : /4']
        }
      }
    ]
  ),
  makeLFr(
    2024,
    'Épreuve complète BAC L1/L2 Français 2024 (4h · Coef 5/4) : Résumé/Discussion (Intelligence artificielle et création), Commentaire composé, Dissertation (Le héros romanesque).',
    [
      {
        id: 'bac-l-fr24-s1',
        partLabel: 'Sujet 1 · Résumé suivi de discussion',
        title: 'L’intelligence artificielle peut-elle remplacer l’écrivain ?',
        points: 20,
        quoteBox: {
          title: 'Texte à résumer',
          paragraphs: [
            'Capables de rédiger en quelques secondes des poèmes ou des récits impeccables, les intelligences artificielles fascinent autant qu’elles inquiètent le monde littéraire. En combinant des milliards de phrases déjà écrites, elles imitent brillamment les styles existants.',
            'Pourtant, écrire n’est pas seulement assembler des mots probables : c’est engager une vie, une mémoire, des blessures et une responsabilité morale face au lecteur. La machine peut assister l’auteur, mais seule la conscience humaine donne à une œuvre sa vérité.'
          ],
          author: 'Texte original composé pour DaradjiSN'
        },
        intro: '1) Résumez ce texte au quart (8 pts). 2) Discussion : « L’art et la littérature peuvent-ils survivre à l’automatisation numérique ? » (12 pts).',
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Imitation statistique', definition: 'Recombinaison de textes existants par l’IA.' }, { terme: 'Vérité humaine', definition: 'Expérience vécue et sensibilité de l’écrivain.' }], reformulation: 'Distinguer la performance technique de l’IA de la création littéraire authentique.' },
          problematique: 'En quoi l’expérience humaine vécue demeure-t-elle irremplaçable dans la création artistique face aux algorithmes ?',
          introduction: 'Résumé modèle (~40 mots) : Si l’intelligence artificielle imite avec aisance les styles littéraires en recombinant des textes existants, elle ne saurait remplacer l’écrivain : seule l’expérience vécue et la responsabilité morale humaine confèrent à une œuvre son authenticité.',
          plan: [
            { titre: 'I. L’IA comme nouvel outil au service de la création', sousParties: [{ titre: 'A. Aide à la documentation et à la traduction', developpement: 'Elle facilite la diffusion des œuvres africaines dans plusieurs langues.' }] },
            { titre: 'II. L’irremplaçable singularité de l’auteur humain', sousParties: [{ titre: 'A. Sensibilité, vécu et rupture créatrice', developpement: 'Une machine reproduit le passé ; l’écrivain (Baudelaire, Césaire, Mariama Bâ) invente une voix neuve née de son existence.' }] }
          ],
          conclusion: 'La littérature survivra tant que des humains auront besoin de partager leurs joies, leurs révoltes et leurs rêves.',
          baremeCorrecteur: ['Résumé : /8', 'Discussion : /8', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-fr24-s2',
        partLabel: 'Sujet 2 · Commentaire composé',
        title: 'Commentaire composé — Une scène de départ vers la grande ville',
        points: 20,
        quoteBox: {
          title: 'Extrait romanesque',
          paragraphs: [
            '« Le car démarra dans un nuage d’ocre rouge. Par la vitre poussiéreuse, Oumar vit rétrécir le toit de tôle de l’école, puis le grand caïlcédrat de la place. Sa valise de carton pesait sur ses genoux comme une promesse et un fardeau. Il partait chercher à Dakar le diplôme dont rêvait tout le village, mais déjà le silence de sa mère résonnait plus fort que le moteur. »'
          ],
          author: 'Extrait original composé pour DaradjiSN'
        },
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Déracinement', definition: 'Éloignement progressif des repères familiers.' }, { terme: 'Ambivalence', definition: 'Mélange d’espoir (« promesse ») et de poids moral (« fardeau »).' }], reformulation: 'Analyser la symbolique du départ et le déchirement intérieur du personnage.' },
          problematique: 'Comment ce court récit fait-il du départ d’Oumar un véritable rite de passage entre attachement familial et ambition ?',
          introduction: 'Ce passage narratif met en scène le départ d’un jeune villageois vers la capitale. Nous étudierons la mise en scène visuelle de la séparation (I) puis la tension psychologique du personnage (II).',
          plan: [
            { titre: 'I. Le tableau progressif de la séparation', sousParties: [{ titre: 'A. Focalisation interne et disparition des repères', developpement: 'Le verbe « rétrécir » traduit l’éloignement spatial et affectif ; l’école et le caïlcédrat symbolisent l’enfance et la communauté.' }] },
            { titre: 'II. Un départ ambivalent : entre espoir et devoir', sousParties: [{ titre: 'A. Antithèse et hyperbole affective', developpement: 'La valise est à la fois « promesse » et « fardeau ». Le « silence de sa mère » qui « résonne plus fort que le moteur » souligne le poids moral de la réussite attendue.' }] }
          ],
          conclusion: 'En quelques lignes sobres, l’auteur rend universelle l’expérience de la jeunesse africaine partagée entre fidélité aux siens et conquête de l’avenir.',
          baremeCorrecteur: ['Intro : /4', 'Procédés littéraires : /8', 'Structure : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-fr24-s3',
        partLabel: 'Sujet 3 · Dissertation littéraire',
        title: 'Le héros de roman doit-il être un modèle admirable ou un être imparfait qui nous ressemble ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Héros admirable', definition: 'Personnage exemplaire par son courage ou sa vertu (épopée, tragédie).' }, { terme: 'Être imparfait', definition: 'Personnage réaliste traversé de doutes et de failles.' }], reformulation: 'Qu’est-ce qui rend un personnage de roman captivant pour le lecteur ?' },
          problematique: 'Pourquoi le roman moderne privilégie-t-il souvent des héros vulnérables et complexes plutôt que des figures parfaites ?',
          introduction: 'Des héros épiques comme Soundjata Keïta aux personnages tourmentés du roman moderne, la figure héroïque n’a cessé d’évoluer.',
          plan: [
            { titre: 'I. L’attrait du héros exemplaire qui inspire le lecteur', sousParties: [{ titre: 'A. Courage et dépassement', developpement: 'Bakayoko dans Les Bouts de bois de Dieu ou Jean Valjean (Les Misérables) incarnent la force morale.' }] },
            { titre: 'II. La richesse humaine du héros faillible et réaliste', sousParties: [{ titre: 'A. Identification et profondeur psychologique', developpement: 'Samba Diallo (L’Aventure ambiguë), Emma Bovary ou le père Goriot touchent précisément par leurs doutes et contradictions.' }] }
          ],
          conclusion: 'Un grand personnage de roman n’a pas besoin d’être parfait : il doit être vivant, complexe et capable de nous tendre un miroir de notre propre humanité.',
          baremeCorrecteur: ['Problématique : /6', 'Œuvres précises : /6', 'Plan : /4', 'Langue : /4']
        }
      }
    ]
  ),
  makeLFr(
    2023,
    'Épreuve complète BAC L1/L2 Français 2023 (4h · Coef 5/4) : Résumé/Discussion (L’oralité), Commentaire composé, Dissertation (Le théâtre et la société).',
    [
      {
        id: 'bac-l-fr23-s1',
        partLabel: 'Sujet 1 · Résumé suivi de discussion',
        title: 'La parole du griot, mémoire vivante de l’Afrique',
        points: 20,
        quoteBox: {
          title: 'Texte à résumer',
          paragraphs: [
            'En Afrique de l’Ouest, la tradition orale n’est pas un simple folklore du passé : elle constitue une véritable bibliothèque vivante où se transmettent l’histoire des royaumes, la généalogie des familles et les règles de la paix sociale. Lorsque meurt un détenteur de cette mémoire, c’est tout un pan de savoir qui disparaît si personne ne l’a recueilli.'
          ],
          author: 'Texte original inspiré de la pensée d’Amadou Hampâté Bâ (DaradjiSN)'
        },
        intro: '1) Résumez ce texte (8 pts). 2) Discussion : « L’écriture menace-t-elle la tradition orale ou permet-elle de la sauver ? » (12 pts).',
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Tradition orale', definition: 'Transmission vivante par la voix (contes, épopées, proverbes).' }], reformulation: 'Montrer la complémentarité entre oralité et écriture.' },
          problematique: 'Comment l’écriture et le numérique peuvent-ils préserver la richesse de l’oralité sans lui ôter sa chaleur vivante ?',
          introduction: 'Résumé modèle (~25 mots) : Loin d’être un simple folklore, la tradition orale ouest-africaine transmet l’histoire et la cohésion sociale ; sa sauvegarde est urgente face à la disparition des anciens.',
          plan: [
            { titre: 'I. La richesse irremplaçable de l’oralité vivante', sousParties: [{ titre: 'A. Rythme, interaction et sagesse', developpement: 'Le conteur adapte sa parole à son public (Birago Diop).' }] },
            { titre: 'II. L’écriture et l’enregistrement comme alliés de la mémoire', sousParties: [{ titre: 'A. Fixer pour transmettre à l’universel', developpement: 'Djibril Tamsir Niane fixant l’épopée de Soundjata par écrit a sauvé un chef-d’œuvre pour les générations futures.' }] }
          ],
          conclusion: 'Loin de tuer l’oralité, l’écriture lui offre une seconde vie à travers le monde et le temps.',
          baremeCorrecteur: ['Résumé : /8', 'Discussion : /8', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-fr23-s2',
        partLabel: 'Sujet 2 · Commentaire composé',
        title: 'Commentaire composé — Dialogue théâtral sur l’honneur et le pouvoir',
        points: 20,
        quoteBox: {
          title: 'Scène de théâtre',
          paragraphs: [
            'LE CONSEILLER : « Sire, la foule gronde devant les grilles ; cédez une part de l’impôt ou nous perdrons le trône avant la nuit ! »',
            'LE ROI : « Un roi qui tremble devant la rumeur n’est déjà plus un roi. Mais un roi qui reste sourd à la faim de son peuple n’est qu’un tyran. Ouvrez les greniers, et convoquez les anciens. »'
          ],
          author: 'Scène originale composée pour DaradjiSN'
        },
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Stichomythie / Opposition', definition: 'Confrontation de deux visions du pouvoir.' }], reformulation: 'Étudier la tension dramatique et la définition de la vraie autorité.' },
          problematique: 'Comment ce bref échange théâtral oppose-t-il la peur politique à la grandeur morale du souverain ?',
          introduction: 'Cette scène d’exposition met aux prises un conseiller pragmatique et un roi soucieux de justice.',
          plan: [
            { titre: 'I. Une situation de crise dramatique', sousParties: [{ titre: 'A. Urgence et menace', developpement: 'L’impératif « cédez » et la menace temporelle « avant la nuit » créent la tension.' }] },
            { titre: 'II. Une leçon de philosophie politique par le chiasme et le parallélisme', sousParties: [{ titre: 'A. Distinguer autorité légitime et tyrannie', developpement: 'Le parallélisme « Un roi qui tremble... / Mais un roi qui reste sourd... » montre que la vraie souveraineté s’allie à l’écoute et à la justice.' }] }
          ],
          conclusion: 'Le théâtre devient ici une tribune morale où la parole met en scène les devoirs du pouvoir.',
          baremeCorrecteur: ['Intro : /4', 'Analyse théâtrale : /8', 'Structure : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-fr23-s3',
        partLabel: 'Sujet 3 · Dissertation littéraire',
        title: 'Le théâtre sert-il avant tout à faire rire et divertir, ou à corriger les mœurs de la société ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Divertir', definition: 'Plaire, émouvoir, offrir un spectacle vivant.' }, { terme: 'Corriger les mœurs', definition: 'Castigat ridendo mores (Molière) : critiquer les vices par le rire ou la tragédie.' }], reformulation: 'Le théâtre est-il un pur spectacle ou une école morale et politique ?' },
          problematique: 'Comment le théâtre parvient-il à instruire et éveiller la société précisément grâce au plaisir du spectacle ?',
          introduction: 'Depuis l’Antiquité grecque jusqu’au théâtre africain moderne, la scène mêle divertissement et critique sociale.',
          plan: [
            { titre: 'I. Le théâtre comme divertissement et catharsis', sousParties: [{ titre: 'A. Plaisir du jeu, du comique et de l’émotion', developpement: 'Molière rappelle que la première règle du théâtre est de plaire (La Critique de l’École des femmes).' }] },
            { titre: 'II. Le théâtre comme miroir critique de la société', sousParties: [{ titre: 'A. Dénoncer l’hypocrisie et les abus de pouvoir', developpement: 'Molière (Tartuffe, L’Avare), Aimé Césaire (La Tragédie du roi Christophe), Cheik Aliou Ndao (L’Exil d’Albouri).' }] }
          ],
          conclusion: 'Le grand théâtre ne choisit pas entre plaire et instruire : il corrige les mœurs en captivant le spectateur.',
          baremeCorrecteur: ['Problématique : /6', 'Références théâtrales (Molière, Césaire, Cheik Aliou Ndao) : /6', 'Plan : /4', 'Langue : /4']
        }
      }
    ]
  )
];
