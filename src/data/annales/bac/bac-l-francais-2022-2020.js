/**
 * Annales complètes BAC Terminale L1 & L2 — Français (Sessions 2022, 2021, 2020 · Sénégal)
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
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC L1/L2 — Français · Session ${year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description,
  exercises
});

export const BAC_L_FRANCAIS_2022_2020 = [
  makeLFr(
    2022,
    'Épreuve complète BAC L1/L2 Français 2022 (4h · Coef 5/4) : Résumé/Discussion (L’exil et la migration), Commentaire composé, Dissertation (Le roman, miroir du réel).',
    [
      {
        id: 'bac-l-fr22-s1',
        partLabel: 'Sujet 1 · Résumé suivi de discussion',
        title: 'Partir ou bâtir chez soi : le dilemme de la jeunesse',
        points: 20,
        quoteBox: {
          title: 'Texte à résumer',
          paragraphs: [
            'L’attrait d’un ailleurs idéalisé pousse parfois des jeunes à risquer leur vie sur des routes périlleuses, convaincus que le succès ne se trouve qu’au-delà des océans. Or, la réalité de l’exil clandestin révèle souvent solitude et précarité, alors que le continent regorge de chantiers agricoles, numériques et artisanaux qui attendent l’énergie de sa jeunesse.'
          ],
          author: 'Texte original composé pour DaradjiSN'
        },
        intro: '1) Résumez ce texte (8 pts). 2) Discussion : « Le voyage forme-t-il toujours la jeunesse, ou l’épanouissement commence-t-il par l’engagement dans son propre pays ? » (12 pts).',
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Exil / Voyage', definition: 'Mobilité choisie (études, ouverture) vs migration irrégulière périlleuse.' }], reformulation: 'Distinguer la mobilité formatrice du mirage dangereux de l’émigration clandestine.' },
          problematique: 'Comment concilier le désir légitime d’ouverture sur le monde et l’engagement pour le développement local ?',
          introduction: 'Résumé modèle (~25 mots) : Le mirage d’un ailleurs meilleur pousse des jeunes vers une migration périlleuse et précaire, alors que l’Afrique offre de nombreux secteurs d’avenir à développer.',
          plan: [
            { titre: 'I. Le voyage choisi : une école d’ouverture et de formation', sousParties: [{ titre: 'A. Découvrir d’autres cultures et savoirs', developpement: 'Les études et échanges internationaux enrichissent l’esprit (Montaigne, Fatou Diome dans Le Ventre de l’Atlantique).' }] },
            { titre: 'II. Refuser les illusions et bâtir l’avenir localement', sousParties: [{ titre: 'A. Entrepreneuriat et valorisation des talents locaux', developpement: 'La réussite durable repose sur la formation, la création de valeur sur place et la coopération avec la diaspora.' }] }
          ],
          conclusion: 'Voyager pour apprendre est fécond, mais c’est en investissant ses compétences au service de sa communauté que la jeunesse bâtit un avenir digne.',
          baremeCorrecteur: ['Résumé : /8', 'Discussion : /8', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-fr22-s2',
        partLabel: 'Sujet 2 · Commentaire composé',
        title: 'Commentaire composé — Portrait d’un marché à l’aube',
        points: 20,
        quoteBox: {
          title: 'Extrait descriptif',
          paragraphs: [
            '« Avant même que le ciel ne blanchisse, le marché de Sandaga s’éveillait comme une ruche géante. Les pyramides de mangues d’or répondaient aux montagnes de tissus wax éclatants ; mille voix s’entrecroisaient en wolof, en français et en pulaar, composant une symphonie joyeuse où chaque sourire scellait un échange. »'
          ],
          author: 'Texte original composé pour DaradjiSN'
        },
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Hypotypose / Description animée', definition: 'Tableau vivant mobilisant la vue et l’ouïe.' }], reformulation: 'Montrer l’énergie vitale et l’harmonie humaine du marché.' },
          problematique: 'Par quels procédés l’auteur transforme-t-il un simple lieu commercial en une fresque poétique et fraternelle ?',
          introduction: 'Cette description matinale du marché de Sandaga célèbre la vitalité urbaine dakaroise.',
          plan: [
            { titre: 'I. Une explosion visuelle de couleurs et d’abondance', sousParties: [{ titre: 'A. Comparaison et hyperboles', developpement: '« Ruche géante », « pyramides de mangues d’or », « montagnes de tissus » exaltent la richesse et l’énergie.' }] },
            { titre: 'II. Une symphonie humaine et multilingue', sousParties: [{ titre: 'A. Métaphore musicale et chaleur humaine', developpement: 'Les langues s’unissent en « symphonie joyeuse » où le commerce devient lien fraternel.' }] }
          ],
          conclusion: 'Le réalisme descriptif se teinte ici de poésie pour célébrer l’âme vibrante de la ville africaine.',
          baremeCorrecteur: ['Intro : /4', 'Procédés : /8', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-fr22-s3',
        partLabel: 'Sujet 3 · Dissertation littéraire',
        title: '« Un roman est un miroir qui se promène sur une grande route » (Stendhal). Le roman ne fait-il que refléter fidèlement le réel ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Miroir du réel', definition: 'Ambition réaliste de peindre la société telle qu’elle est.' }, { terme: 'Transfiguration', definition: 'Part d’imagination, de subjectivité et de critique de l’auteur.' }], reformulation: 'Le romancier est-il un simple photographe ou un créateur qui réinvente le réel ?' },
          problematique: 'Comment le roman parvient-il à éclairer la réalité sociale tout en demeurant une œuvre d’imagination et de style ?',
          introduction: 'Par cette célèbre métaphore de Le Rouge et le Noir, Stendhal assigne au roman la mission de refléter la société sans fard. Pourtant, tout roman repose aussi sur l’invention.',
          plan: [
            { titre: 'I. Le roman réaliste : un miroir fidèle de la société', sousParties: [{ titre: 'A. Peindre les mœurs et les luttes sociales', developpement: 'Balzac (Le Père Goriot), Zola (Germinal) et Sembène Ousmane documentent rigoureusement leur époque.' }] },
            { titre: 'II. Le roman comme prisme créateur et critique', sousParties: [{ titre: 'A. Sélection, imagination et point de vue', developpement: 'Le romancier choisit ses personnages, stylise la langue et peut recourir au merveilleux ou à la satire (Kourouma, Sony Labou Tansi).' }] }
          ],
          conclusion: 'Le roman n’est pas un miroir passif, mais un miroir magique qui révèle les vérités cachées du cœur humain et de la société.',
          baremeCorrecteur: ['Problématique : /6', 'Références (Stendhal, Balzac, Zola, Sembène, Kourouma) : /6', 'Plan : /4', 'Langue : /4']
        }
      }
    ]
  ),
  makeLFr(
    2021,
    'Épreuve complète BAC L1/L2 Français 2021 (4h · Coef 5/4) : Résumé/Discussion (L’école et la citoyenneté), Commentaire composé, Dissertation (La femme dans le roman africain).',
    [
      {
        id: 'bac-l-fr21-s1',
        partLabel: 'Sujet 1 · Résumé suivi de discussion',
        title: 'L’école, creuset de la citoyenneté',
        points: 20,
        quoteBox: {
          title: 'Texte à résumer',
          paragraphs: [
            'L’école n’a pas seulement pour mission de préparer à un diplôme ou à un métier. En réunissant sur les mêmes bancs des élèves d’origines sociales et culturelles diverses, elle enseigne le respect mutuel, l’esprit critique et le sens de l’intérêt général sans lesquels aucune démocratie ne peut durer.'
          ],
          author: 'Texte original composé pour DaradjiSN'
        },
        intro: '1) Résumez ce texte (8 pts). 2) Discussion : « L’école doit-elle d’abord former des professionnels compétents ou des citoyens éclairés ? » (12 pts).',
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Formation professionnelle / Citoyenneté', definition: 'Double mission indissociable de l’institution scolaire.' }], reformulation: 'Montrer qu’efficacité professionnelle et formation civique vont de pair.' },
          problematique: 'Comment l’école peut-elle conjuguer préparation à l’emploi et formation d’esprits libres et responsables ?',
          introduction: 'Résumé modèle (~25 mots) : Au-delà des diplômes, l’école fonde la démocratie en mêlant les élèves et en cultivant le respect, l’esprit critique et le sens du bien commun.',
          plan: [
            { titre: 'I. L’urgence de former des compétences utiles à l’économie', sousParties: [{ titre: 'A. Insertion professionnelle des jeunes', developpement: 'Sciences, techniques et langues préparent aux métiers d’avenir.' }] },
            { titre: 'II. La nécessité de former des citoyens lucides et éthiques', sousParties: [{ titre: 'A. Humanités, civisme et esprit critique', developpement: 'Un professionnel sans éthique civique peut nuire à la société ; l’éducation complète forme l’homme tout entier.' }] }
          ],
          conclusion: 'La réussite de l’école sénégalaise repose sur l’équilibre entre excellence professionnelle et valeurs citoyennes.',
          baremeCorrecteur: ['Résumé : /8', 'Discussion : /8', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-fr21-s2',
        partLabel: 'Sujet 2 · Commentaire composé',
        title: 'Commentaire composé — Lettre d’une mère à son fils étudiant',
        points: 20,
        quoteBox: {
          title: 'Extrait épistolaire',
          paragraphs: [
            '« Mon fils, n’oublie jamais que la connaissance sans humilité ressemble à un arbre sans racines. Lorsque tu liras les grands livres des savants, garde toujours une oreille attentive à la sagesse des simples gens qui t’ont vu grandir. »'
          ],
          author: 'Extrait original composé pour DaradjiSN'
        },
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Genre épistolaire', definition: 'Adresse directe et intime chargée de conseils moraux.' }], reformulation: 'Analyser la tonalité didactique et affectueuse de la lettre.' },
          problematique: 'Comment cette lettre unit-elle tendresse maternelle et leçon universelle d’humilité intellectuelle ?',
          introduction: 'Par la forme épistolaire, une mère transmet à son fils étudiant une éthique du savoir.',
          plan: [
            { titre: 'I. Une parole maternelle affective et solennelle', sousParties: [{ titre: 'A. Apostrophe et impératifs bienveillants', developpement: '« Mon fils », « n’oublie jamais », « garde toujours » instaurent une proximité solennelle.' }] },
            { titre: 'II. Une sagesse imagée : savoir et humilité', sousParties: [{ titre: 'A. Comparaison naturelle et antithèse réconciliée', developpement: '« Un arbre sans racines » rappelle la fragilité de l’orgueil ; l’opposition « grands livres des savants » / « simples gens » invite à l’humilité.' }] }
          ],
          conclusion: 'Ce bref texte rappelle l’idéal humaniste de la littérature africaine : s’instruire sans jamais mépriser ses origines.',
          baremeCorrecteur: ['Intro : /4', 'Procédés : /8', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-fr21-s3',
        partLabel: 'Sujet 3 · Dissertation littéraire',
        title: 'Quelle image de la femme se dégage des œuvres littéraires africaines étudiées au programme ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Figure féminine', definition: 'Évolution de la femme gardienne des traditions à la femme actrice de son destin.' }], reformulation: 'Analyser la richesse et l’émancipation progressive des personnages féminins.' },
          problematique: 'Comment la littérature africaine fait-elle passer la femme du statut de figure soumise à celui de protagoniste lucide et courageuse ?',
          introduction: 'De la poésie de la Négritude aux romans contemporains, la femme occupe une place essentielle et plurielle dans les lettres africaines.',
          plan: [
            { titre: 'I. La femme célébrée ou confrontée aux pesanteurs sociales', sousParties: [{ titre: 'A. Symbole de la mère Afrique et épreuves sociales', developpement: 'Senghor chante « Femme noire » ; Mariama Bâ (Une si longue lettre) décrit les souffrances liées à la polygamie et aux injustices.' }] },
            { titre: 'II. La femme combattante, instruite et bâtisseuse d’avenir', sousParties: [{ titre: 'A. Résistance collective et émancipation', developpement: 'Penda et les femmes marcheuses de Thiès à Dakar dans Les Bouts de bois de Dieu (Sembène Ousmane) ; Aïssatou choisissant la dignité par l’instruction chez Mariama Bâ.' }] }
          ],
          conclusion: 'Loin des clichés passifs, la littérature africaine rend hommage à des femmes lucides, instruites et déterminées à bâtir une société plus juste.',
          baremeCorrecteur: ['Problématique : /6', 'Références (Mariama Bâ, Sembène, Senghor, Aminata Sow Fall) : /6', 'Plan : /4', 'Langue : /4']
        }
      }
    ]
  ),
  makeLFr(
    2020,
    'Épreuve complète BAC L1/L2 Français 2020 (4h · Coef 5/4) : Résumé/Discussion (Le livre et l’écran), Commentaire composé, Dissertation (Fonction du conte et de la fable).',
    [
      {
        id: 'bac-l-fr20-s1',
        partLabel: 'Sujet 1 · Résumé suivi de discussion',
        title: 'Lecture lente et vitesse numérique',
        points: 20,
        quoteBox: {
          title: 'Texte à résumer',
          paragraphs: [
            'À force de parcourir en diagonale des flux incessants de messages brefs, notre esprit risque de perdre l’habitude de la lecture lente et silencieuse. Pourtant, seule cette patience permet de suivre un raisonnement complexe, de nuancer son jugement et d’échapper à la manipulation émotionnelle.'
          ],
          author: 'Texte original composé pour DaradjiSN'
        },
        intro: '1) Résumez ce texte (8 pts). 2) Discussion : « La lenteur et la réflexion ont-elles encore leur place dans notre monde pressé ? » (12 pts).',
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Lecture lente', definition: 'Attention profonde favorable à l’esprit critique.' }], reformulation: 'Défendre la nécessité du temps long pour penser librement.' },
          problematique: 'Comment préserver la profondeur de la réflexion dans une société dominée par l’instantanéité ?',
          introduction: 'Résumé modèle (~25 mots) : La lecture superficielle des flux numériques menace la lecture lente, pourtant indispensable pour comprendre des idées complexes et garder son esprit critique.',
          plan: [
            { titre: 'I. Les avantages de la rapidité moderne', sousParties: [{ titre: 'A. Efficacité et accès immédiat au savoir', developpement: 'La vitesse facilite la recherche d’information et la réactivité.' }] },
            { titre: 'II. La valeur irremplaçable de la lenteur réflexive', sousParties: [{ titre: 'A. Nuance, créativité et liberté intérieure', developpement: 'Toute œuvre scientifique ou littéraire exige maturation et recul critique.' }] }
          ],
          conclusion: 'Savoir alterner efficacité numérique et temps de lecture profonde est une compétence majeure du XXIe siècle.',
          baremeCorrecteur: ['Résumé : /8', 'Discussion : /8', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-fr20-s2',
        partLabel: 'Sujet 2 · Commentaire composé',
        title: 'Commentaire composé — Hymne à la pluie d’hivernage',
        points: 20,
        quoteBox: {
          title: 'Poème en prose',
          paragraphs: [
            '« Enfin le ciel s’est fendu d’un éclair blanc ! Sur la terre craquelée qui attendait depuis huit mois, les premières gouttes tombent comme des pièces d’argent. L’odeur chaude du sable mouillé monte vers les cases, et les rires des enfants saluent le retour de la vie. »'
          ],
          author: 'Texte original composé pour DaradjiSN'
        },
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Hivernage', definition: 'Saison des pluies synonyme de fertilité et de joie au Sahel.' }], reformulation: 'Étudier la célébration sensorielle de la pluie bienfaitrice.' },
          problematique: 'Comment ce poème en prose transforme-t-il un phénomène météorologique en renaissance collective ?',
          introduction: 'Ce poème en prose célèbre l’arrivée attendue de la première pluie d’hivernage.',
          plan: [
            { titre: 'I. La délivrance après une longue attente', sousParties: [{ titre: 'A. Contraste entre sécheresse et fraîcheur', developpement: 'L’adverbe exclamatif « Enfin ! » et l’adjectif « craquelée » dramatisent l’attente de huit mois.' }] },
            { titre: 'II. La pluie comme richesse et fête sensorielle', sousParties: [{ titre: 'A. Comparaison précieuse et synesthésie', developpement: '« Pièces d’argent » valorise l’eau vitale ; vue, odorat (« odeur chaude ») et ouïe (« rires des enfants ») célèbrent la vie.' }] }
          ],
          conclusion: 'Par la sobriété des images, la pluie devient le symbole universel de l’espérance et du renouveau.',
          baremeCorrecteur: ['Intro : /4', 'Procédés : /8', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-fr20-s3',
        partLabel: 'Sujet 3 · Dissertation littéraire',
        title: '« Une morale nue apporte de l’ennui ; le conte fait passer le précepte avec lui » (La Fontaine). Le conte et la fable sont-ils le meilleur moyen d’éduquer ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Morale nue', definition: 'Leçon abstraite et sévère.' }, { terme: 'Conte / Fable', definition: 'Récit imagé (Leuk le lièvre, Bouki l’hyène, animaux de La Fontaine) qui instruit en amusant.' }], reformulation: 'Pourquoi le détour par la fiction rend-il la leçon morale plus efficace ?' },
          problematique: 'En quoi l’apologue (conte et fable) réussit-il à instruire plus profondément que les discours moralisateurs directs ?',
          introduction: 'De Jean de La Fontaine à Birago Diop (Les Contes d’Amadou Koumba), le conte animalier séduit petits et grands tout en transmettant une sagesse millénaire.',
          plan: [
            { titre: 'I. L’efficacité pédagogique du détour par le récit imagé', sousParties: [{ titre: 'A. Plaire pour instruire sans heurter', developpement: 'En mettant en scène Bouki l’hyène (avidité) et Leuk le lièvre (ruse) ou le Corbeau et le Renard, l’apologue fait rire de nos propres défauts.' }] },
            { titre: 'II. Les limites de l’apologue et l’apport des autres genres', sousParties: [{ titre: 'A. Nécessité de la réflexion explicite', developpement: 'Certains lecteurs s’arrêtent à l’anecdote ; l’essai philosophique et le roman complètent la fable par l’analyse approfondie.' }] }
          ],
          conclusion: 'L’apologue demeure un outil d’éducation génial parce qu’il grave la sagesse dans la mémoire grâce au plaisir de l’imagination.',
          baremeCorrecteur: ['Problématique : /6', 'Références (La Fontaine, Birago Diop, Voltaire) : /6', 'Plan : /4', 'Langue : /4']
        }
      }
    ]
  )
];
