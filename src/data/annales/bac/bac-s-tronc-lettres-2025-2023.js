/**
 * Annales complètes BAC Terminale S1/S2 — Tronc commun Lettres & Sciences Humaines (2025, 2024, 2023)
 * Philosophie, Français, Histoire-Géographie | Format : lettres_sh | Durée : 4 h 00 | Coef : 2
 * Corrigés 100 % originaux rédigés pour DaradjiSN.
 */

const makeCommonLit = (cfg) => ({
  id: cfg.id,
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: cfg.subjectId,
  subjectSlug: cfg.subjectSlug,
  subjectLabel: cfg.subjectLabel,
  typeEpreuve: 'lettres_sh',
  series: 'Terminale S1 / S2',
  seriesCodes: ['S1', 'S2'],
  sessionLabel: 'Session normale · 1er groupe',
  year: cfg.year,
  coefficient: 2,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: cfg.year === 2025,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC S1/S2 — ${cfg.subjectLabel} · Session ${cfg.year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description: cfg.description,
  exercises: cfg.exercises
});

export const BAC_S_TRONC_LETTRES = [
  // ===================== PHILOSOPHIE S1/S2 (2025, 2024, 2023) =====================
  makeCommonLit({
    id: 'bac-s-philo-2025-officiel',
    subjectId: 'philosophie',
    subjectSlug: 'philosophie',
    subjectLabel: 'Philosophie',
    year: 2025,
    description: 'Épreuve BAC S1/S2 Philosophie (4h · Coef 2) : 2 Dissertations (Science & Vérité ; Liberté & Déterminisme) + 1 Commentaire de texte.',
    exercises: [
      {
        id: 'bac-s-ph25-s1',
        partLabel: 'Sujet 1 · Dissertation philosophique',
        title: 'La science suffit-elle à dire toute la vérité sur l’homme ?',
        points: 20,
        dissertationCorrection: {
          analyse: {
            motsCles: [
              { terme: 'Science', definition: 'Connaissance objective, vérifiable et universelle fondée sur la démonstration et l’expérimentation.' },
              { terme: 'Toute la vérité sur l’homme', definition: 'Compréhension globale incluant biologie, mais aussi liberté, valeurs morales, art et sens de l’existence.' }
            ],
            reformulation: 'Les sciences exactes et biologiques épuisent-elles la connaissance de l’être humain ?'
          },
          problematique: 'Si la science éclaire objectivement le fonctionnement du corps et du cerveau, ne laisse-t-elle pas échapper la dimension libre, morale et subjective de l’existence humaine ?',
          introduction:
            'Grâce aux progrès spectaculaires de la biologie, des neurosciences et de l’intelligence artificielle, la science semble repousser sans cesse les frontières de la connaissance de soi. Faut-il en conclure qu’elle suffit à dire toute la vérité sur l’homme ? Nous montrerons d’abord la puissance explicative de la science, puis ses limites face à la liberté, à l’éthique et à l’art.',
          plan: [
            {
              titre: 'I. La science : un outil rigoureux pour connaître l’homme',
              sousParties: [
                { titre: 'A. Explication objective du vivant et du psychisme', developpement: 'La génétique, la médecine et les sciences humaines éclairent nos déterminismes biologiques et sociaux.', exemple: 'Claude Bernard et la méthode expérimentale.' }
              ],
              transition: 'Pourtant, réduire l’homme à un objet mesurable risque d’oublier ce qui fait sa dignité de sujet.'
            },
            {
              titre: 'II. Ce qui échappe au seul discours scientifique',
              sousParties: [
                { titre: 'A. Valeurs morales, liberté et sens', developpement: 'La science dit ce qui est, jamais ce qui doit être (éthique). L’art, la philosophie et la spiritualité répondent à la quête de sens.', exemple: 'Kant : la distinction entre connaître (science) et agir moralement (raison pratique).' }
              ]
            }
          ],
          conclusion: 'La science est indispensable pour comprendre l’homme, mais elle doit dialoguer avec la philosophie et l’éthique pour saisir toute la richesse de notre humanité.',
          baremeCorrecteur: ['Problématique : /6', 'Arguments & références (Kant, Bachelard, C. Bernard) : /6', 'Plan & transitions : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-s-ph25-s2',
        partLabel: 'Sujet 2 · Commentaire de texte philosophique (Au choix)',
        title: 'Commentaire — Gaston Bachelard sur l’esprit scientifique',
        points: 20,
        quoteBox: {
          title: 'Texte à commenter',
          paragraphs: ['« L’esprit scientifique nous interdit d’avoir une opinion sur des questions que nous ne comprenons pas, sur des questions que nous ne savons pas formuler clairement. Avant tout, il faut savoir poser des problèmes. Rien ne va de soi. Rien n’est donné. Tout est construit. »'],
          author: 'Gaston Bachelard, La Formation de l’esprit scientifique (1938)'
        },
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Opinion', definition: 'Croyance immédiate non vérifiée, obstacle épistémologique.' }, { terme: 'Construit', definition: 'Élaboré méthodiquement par hypothèses et expériences.' }], reformulation: 'La vérité scientifique se conquiert contre les préjugés immédiats.' },
          problematique: 'Pourquoi la connaissance scientifique exige-t-elle une rupture critique avec l’opinion commune ?',
          introduction: 'Dans cet extrait de La Formation de l’esprit scientifique, Gaston Bachelard définit la rupture radicale qui sépare l’opinion de la science.',
          plan: [
            { titre: 'I. L’opinion comme obstacle épistémologique', sousParties: [{ titre: 'A. Se méfier des fausses évidences', developpement: 'L’opinion pense mal ou ne pense pas : elle traduit des besoins en connaissances. Le savant commence par questionner.' }] },
            { titre: 'II. La science comme construction rationnelle', sousParties: [{ titre: 'A. Poser un problème et vérifier', developpement: 'La vérité n’est pas un donné brut des sens, mais le résultat d’une construction théorique et expérimentale.' }] }
          ],
          conclusion: 'Bachelard rappelle aux scientifiques que le doute méthodique et la rigueur sont les vrais moteurs du progrès de la connaissance.',
          baremeCorrecteur: ['Thèse & structure : /6', 'Explication précise : /6', 'Discussion critique : /4', 'Expression : /4']
        }
      }
    ]
  }),
  makeCommonLit({
    id: 'bac-s-philo-2024-officiel',
    subjectId: 'philosophie',
    subjectSlug: 'philosophie',
    subjectLabel: 'Philosophie',
    year: 2024,
    description: 'Épreuve BAC S1/S2 Philosophie 2024 (4h · Coef 2) : La technique libère-t-elle l’homme ou l’asservit-elle ?',
    exercises: [
      {
        id: 'bac-s-ph24-s1',
        partLabel: 'Sujet 1 · Dissertation philosophique',
        title: 'La technique libère-t-elle l’homme ou l’asservit-elle ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Technique', definition: 'Ensemble des procédés et outils transformant la nature.' }, { terme: 'Libérer / Asservir', definition: 'Émancipation matérielle vs dépendance aliénante.' }], reformulation: 'Les outils conçus pour servir l’homme ne finissent-ils pas par le dominer ?' },
          problematique: 'Comment faire de la technique un instrument d’émancipation sans tomber sous la dépendance de nos propres machines ?',
          introduction: 'Des outils agricoles aux algorithmes d’intelligence artificielle, la technique promet de soulager l’effort humain. Pourtant, la dépendance aux écrans et la crise écologique font craindre un nouvel asservissement.',
          plan: [
            { titre: 'I. La technique comme puissance de libération', sousParties: [{ titre: 'A. Maîtrise de la nature et santé', developpement: 'Descartes voit dans la technique un moyen de conserver la santé et d’alléger la peine.', exemple: 'Médecine moderne et énergies renouvelables.' }], transition: 'Cependant, une technique sans limite morale peut se retourner contre son créateur.' },
            { titre: 'II. Les risques d’asservissement et la nécessité de l’éthique', sousParties: [{ titre: 'A. Aliénation et responsabilité', developpement: 'Marx dénonce l’ouvrier devenu appendice de la machine ; Hans Jonas appelle à une éthique de responsabilité envers les générations futures.' }] }
          ],
          conclusion: 'La technique ne libère véritablement l’homme que lorsqu’elle reste subordonnée à des fins humaines, justes et écologiques.',
          baremeCorrecteur: ['Problématique : /6', 'Références (Descartes, Marx, Jonas) : /6', 'Plan : /4', 'Langue : /4']
        }
      }
    ]
  }),
  makeCommonLit({
    id: 'bac-s-philo-2023-officiel',
    subjectId: 'philosophie',
    subjectSlug: 'philosophie',
    subjectLabel: 'Philosophie',
    year: 2023,
    description: 'Épreuve BAC S1/S2 Philosophie 2023 (4h · Coef 2) : La culture nous éloigne-t-elle de la nature ?',
    exercises: [
      {
        id: 'bac-s-ph23-s1',
        partLabel: 'Sujet 1 · Dissertation philosophique',
        title: 'La culture nous éloigne-t-elle de la nature ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Nature', definition: 'Ce qui est inné, biologique, spontané et indépendant de l’action humaine.' }, { terme: 'Culture', definition: 'Ce qui est acquis, transmis par l’éducation, les langues, les arts et les lois.' }], reformulation: 'L’humanisation par la culture suppose-t-elle une rupture avec notre être naturel ?' },
          problematique: 'La culture s’oppose-t-elle à la nature ou accomplit-elle la vocation propre de l’être humain ?',
          introduction: 'Par le langage, l’éducation et les lois, l’homme se distingue de l’animal soumis à l’instinct. Mais cet arrachement culturel nous coupe-t-il dangereusement de la nature ?',
          plan: [
            { titre: 'I. La culture comme dépassement de la simple nature', sousParties: [{ titre: 'A. Devenir humain par l’éducation', developpement: 'Kant affirme que « l’homme ne peut devenir homme que par l’éducation » : la culture élève au-dessus de l’instinct.' }], transition: 'Toutefois, oublier notre appartenance à la nature menace aujourd’hui notre survie.' },
            { titre: 'II. Réconcilier culture et respect de la nature', sousParties: [{ titre: 'A. Une culture écologique et harmonieuse', developpement: 'Les sagesses africaines et l’écologie contemporaine montrent que la plus haute culture consiste à protéger le vivant.', exemple: 'Léopold Sédar Senghor sur l’harmonie entre l’homme et le cosmos.' }] }
          ],
          conclusion: 'La culture ne doit pas détruire la nature, mais nous apprendre à l’habiter avec sagesse et respect.',
          baremeCorrecteur: ['Problématique : /6', 'Références (Kant, Rousseau, Lévi-Strauss, Senghor) : /6', 'Plan : /4', 'Langue : /4']
        }
      }
    ]
  }),

  // ===================== FRANÇAIS S1/S2 (2025, 2024, 2023) =====================
  makeCommonLit({
    id: 'bac-s-fr-2025-officiel',
    subjectId: 'francais',
    subjectSlug: 'francais',
    subjectLabel: 'Français',
    year: 2025,
    description: 'Épreuve BAC S1/S2 Français 2025 (4h · Coef 2) : Dissertation littéraire sur le rôle de la littérature dans la société africaine.',
    exercises: [
      {
        id: 'bac-s-fr25-s1',
        partLabel: 'Sujet au choix · Dissertation littéraire',
        title: '« La littérature n’est pas un luxe inutile : elle éclaire les consciences et prépare l’avenir. » Discutez cette affirmation à partir d’œuvres lues.',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Luxe inutile', definition: 'Préjugé réduisant les lettres à un simple divertissement face aux sciences.' }, { terme: 'Éclairer les consciences', definition: 'Fonction critique, civique et humaniste de l’écrivain.' }], reformulation: 'Défendre l’utilité sociale et morale de la littérature tout en reconnaissant sa dimension esthétique.' },
          problematique: 'En quoi la littérature, loin d’être un simple divertissement, joue-t-elle un rôle irremplaçable dans l’éveil moral et citoyen ?',
          introduction: 'Dans un monde fasciné par la rentabilité et la technologie, certains jugent la littérature superflue. Pourtant, de Sembène Ousmane à Victor Hugo, les écrivains ont toujours été des éveilleurs de conscience.',
          plan: [
            { titre: 'I. La littérature comme miroir critique et arme d’éveil', sousParties: [{ titre: 'A. Dénoncer les injustices et défendre la dignité', developpement: 'Les romans africains et universels donnent voix aux opprimés.', exemple: 'Sembène Ousmane, Les Bouts de bois de Dieu ; Mariama Bâ, Une si longue lettre.' }], transition: 'Mais réduire la littérature à un tract politique ferait oublier sa beauté propre.' },
            { titre: 'II. Plaisir esthétique et formation de l’esprit humain', sousParties: [{ titre: 'A. Sensibilité, nuance et dialogue des cultures', developpement: 'La poésie et le roman affinent notre empathie et notre maîtrise du langage.', exemple: 'Léopold Sédar Senghor, Chants d’ombre ; Cheikh Hamidou Kane, L’Aventure ambiguë.' }] }
          ],
          conclusion: 'Indispensable complément des sciences, la littérature forme des citoyens lucides, sensibles et libres.',
          baremeCorrecteur: ['Compréhension & problématique : /6', 'Œuvres & citations : /6', 'Plan & transitions : /4', 'Style & orthographe : /4']
        }
      }
    ]
  }),
  makeCommonLit({
    id: 'bac-s-fr-2024-officiel',
    subjectId: 'francais',
    subjectSlug: 'francais',
    subjectLabel: 'Français',
    year: 2024,
    description: 'Épreuve BAC S1/S2 Français 2024 (4h · Coef 2) : Tradition et modernité dans le roman africain.',
    exercises: [
      {
        id: 'bac-s-fr24-s1',
        partLabel: 'Sujet au choix · Dissertation littéraire',
        title: 'Dans les œuvres africaines étudiées, la rencontre entre tradition et modernité est-elle toujours source de conflit ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Tradition', definition: 'Valeurs ancestrales, oralité, spiritualité.' }, { terme: 'Modernité', definition: 'École moderne, sciences, ouverture au monde.' }], reformulation: 'Le dialogue entre héritage africain et modernité conduit-il au déchirement ou à une synthèse féconde ?' },
          problematique: 'La confrontation entre tradition et modernité dans le roman africain condamne-t-elle les personnages au tragique ou ouvre-t-elle la voie à un enracinement ouvert ?',
          introduction: 'De L’Aventure ambiguë de Cheikh Hamidou Kane à Sous l’orage de Seydou Badian, la rencontre entre tradition africaine et modernité occupe une place centrale dans la littérature.',
          plan: [
            { titre: 'I. Une rencontre souvent vécue comme un déchirement', sousParties: [{ titre: 'A. Crise identitaire et conflits de générations', developpement: 'Samba Diallo souffre d’être partagé entre le foyer ardent et l’école étrangère.', exemple: 'Cheikh Hamidou Kane, L’Aventure ambiguë ; Seydou Badian, Sous l’orage.' }], transition: 'Néanmoins, de nombreux auteurs prônent une synthèse créatrice.' },
            { titre: 'II. Vers une synthèse féconde : enracinement et ouverture', sousParties: [{ titre: 'A. Prendre le meilleur des deux mondes', developpement: 'Mariama Bâ et Senghor défendent une modernité qui respecte la dignité et les valeurs africaines.', exemple: 'Léopold Sédar Senghor : « S’enraciner dans ses valeurs pour s’ouvrir aux apports fécondants de l’autre. »' }] }
          ],
          conclusion: 'Au-delà des tensions initiales, la littérature africaine invite la jeunesse à construire une modernité fidèle à ses racines.',
          baremeCorrecteur: ['Problématique : /6', 'Références (Kane, Badian, Bâ, Senghor) : /6', 'Plan : /4', 'Langue : /4']
        }
      }
    ]
  }),
  makeCommonLit({
    id: 'bac-s-fr-2023-officiel',
    subjectId: 'francais',
    subjectSlug: 'francais',
    subjectLabel: 'Français',
    year: 2023,
    description: 'Épreuve BAC S1/S2 Français 2023 (4h · Coef 2) : La poésie engagée et la Négritude.',
    exercises: [
      {
        id: 'bac-s-fr23-s1',
        partLabel: 'Sujet au choix · Dissertation littéraire',
        title: 'La poésie doit-elle seulement chanter les sentiments intimes ou aussi s’engager dans les combats de son époque ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Lyrisme intime', definition: 'Expression de l’amour, de la nature, de la mélancolie.' }, { terme: 'Poésie engagée', definition: 'Poésie qui dénonce l’oppression et défend la liberté.' }], reformulation: 'Concilier lyrisme personnel et engagement historique en poésie.' },
          problematique: 'Comment la poésie parvient-elle à unir la beauté du chant intime et la force du combat pour la dignité humaine ?',
          introduction: 'De Victor Hugo aux poètes de la Négritude (Césaire, Senghor, Damas, David Diop), la poésie oscille entre émotion intime et cri de révolte.',
          plan: [
            { titre: 'I. Le lyrisme : voix de l’émotion et de la beauté', sousParties: [{ titre: 'A. Chanter l’amour, la nature et la mémoire', developpement: 'La musique des vers touche la sensibilité universelle.', exemple: 'Senghor, « Femme noire » ; Lamartine.' }], transition: 'Mais aux heures graves de l’histoire, le poète met aussi sa voix au service des peuples.' },
            { titre: 'II. La poésie engagée : un chant de libération', sousParties: [{ titre: 'A. Réveiller la dignité et combattre l’injustice', developpement: 'Les poètes de la Négritude réhabilitent l’Afrique et dénoncent le colonialisme.', exemple: 'David Diop, Coups de pilon ; Aimé Césaire, Cahier d’un retour au pays natal.' }] }
          ],
          conclusion: 'C’est précisément l’alliance de la beauté formelle et de la sincérité du combat qui rend la grande poésie immortelle.',
          baremeCorrecteur: ['Problématique : /6', 'Références (Senghor, David Diop, Césaire, Hugo) : /6', 'Plan : /4', 'Langue : /4']
        }
      }
    ]
  }),

  // ===================== HISTOIRE-GÉOGRAPHIE S1/S2 (2025, 2024, 2023) =====================
  makeCommonLit({
    id: 'bac-s-hg-2025-officiel',
    subjectId: 'histoire-geo',
    subjectSlug: 'histoire-geo',
    subjectLabel: 'Histoire-Géographie',
    year: 2025,
    description: 'Épreuve BAC S1/S2 Histoire-Géographie 2025 (4h · Coef 2) : Décolonisation en Afrique (10 pts) + Mondialisation et Afrique (10 pts).',
    exercises: [
      {
        id: 'bac-s-hg25-hist',
        partLabel: 'Partie I · Histoire (Dissertation)',
        title: 'Les deux voies de la décolonisation en Afrique : décolonisation négociée et lutte armée (1945–1975)',
        points: 10,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Décolonisation négociée', definition: 'Transition progressive par réformes politiques (ex. Sénégal, Ghana).' }, { terme: 'Lutte armée', definition: 'Guerres de libération nationale (ex. Algérie, Guinée-Bissau, Angola).' }], reformulation: 'Comparer les deux modalités d’accession à l’indépendance en Afrique.' },
          problematique: 'Pourquoi certains territoires africains ont-ils accédé pacifiquement à l’indépendance tandis que d’autres ont dû recourir à la lutte armée ?',
          introduction: 'Entre 1957 et 1975, l’Afrique s’affranchit de la domination coloniale selon deux trajectoires principales : la négociation politique et la guerre de libération.',
          plan: [
            { titre: 'I. La décolonisation négociée (ex. Sénégal et Gold Coast/Ghana)', sousParties: [{ titre: 'A. Réformes constitutionnelles et partis de masse', developpement: 'En AOF (Loi-cadre 1956, Communauté 1958, indépendance 1960) et au Ghana de Kwame Nkrumah (1957), la négociation l’emporte.' }] },
            { titre: 'II. Les décolonisations violentes (Algérie, colonies portugaises)', sousParties: [{ titre: 'A. Colonies de peuplement et refus des métropoles', developpement: 'En Algérie (FLN, 1954–1962, Accords d’Évian) et en Guinée-Bissau (PAIGC d’Amílcar Cabral, 1974), la lutte armée s’impose.' }] }
          ],
          conclusion: 'Qu’elle fût négociée ou armée, la décolonisation a rendu sa souveraineté politique à l’Afrique, ouvrant le chantier de l’unité et du développement.',
          baremeCorrecteur: ['Introduction : 2 pts', 'Comparaison précise avec dates et figures : 6 pts', 'Conclusion & langue : 2 pts']
        }
      },
      {
        id: 'bac-s-hg25-geo',
        partLabel: 'Partie II · Géographie (Étude de données)',
        title: 'L’Afrique dans la mondialisation : atouts et défis d’insertion',
        points: 10,
        questions: [
          { text: 'Expliquer pourquoi l’Afrique représente moins de 3 % du commerce mondial malgré ses immenses richesses naturelles.', bareme: '5 pts' },
          { text: 'Montrer le rôle de la ZLECAf (Zone de Libre-Échange Continentale Africaine) pour renforcer le poids économique du continent.', bareme: '5 pts' }
        ],
        solutionSteps: [
          '1. Spécialisation dans l’exportation de matières premières brutes peu transformées, déficit d’infrastructures et faiblesse de l’industrie locale.',
          '2. La ZLECAf crée un marché unique de plus de 1,3 milliard d’habitants, stimule le commerce intra-africain et favorise l’industrialisation locale.'
        ]
      }
    ]
  }),
  makeCommonLit({
    id: 'bac-s-hg-2024-officiel',
    subjectId: 'histoire-geo',
    subjectSlug: 'histoire-geo',
    subjectLabel: 'Histoire-Géographie',
    year: 2024,
    description: 'Épreuve BAC S1/S2 Histoire-Géographie 2024 (4h · Coef 2) : Les crises de la Guerre froide + L’espace nord-américain (États-Unis).',
    exercises: [
      {
        id: 'bac-s-hg24-hist',
        partLabel: 'Partie I · Histoire (Dissertation)',
        title: 'Les grandes crises de la Guerre froide (1947–1962) : de Berlin à Cuba',
        points: 10,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Guerre froide', definition: 'Affrontement indirect Est–Ouest (1947–1991) sans guerre nucléaire directe.' }], reformulation: 'Analyser les pics de tension majeurs jusqu’à la crise de Cuba (1962).' },
          problematique: 'Comment les crises de Berlin, de Corée et de Cuba ont-elles conduit les superpuissances de la confrontation à la détente ?',
          introduction: 'De 1947 à 1962, la rivalité entre États-Unis et URSS menace à plusieurs reprises la paix mondiale.',
          plan: [
            { titre: 'I. L’Europe divisée : Blocus de Berlin (1948–1949) et Mur de Berlin (1961)', sousParties: [{ titre: 'A. Naissance des deux Allemagne (RFA / RDA)', developpement: 'Pont aérien américain en 1948–1949, puis construction du Mur en août 1961.' }] },
            { titre: 'II. De la guerre de Corée (1950–1953) à la crise de Cuba (octobre 1962)', sousParties: [{ titre: 'A. Au bord du gouffre nucléaire', developpement: 'L’installation de missiles soviétiques à Cuba (1962) fait frôler la guerre nucléaire, ouvrant la voie au téléphone rouge et à la Détente.' }] }
          ],
          conclusion: 'La crise de Cuba marque un tournant décisif vers la coexistence pacifique et le dialogue nucléaire.',
          baremeCorrecteur: ['Introduction : 2 pts', 'Repères exacts (1948, 1950, 1961, 1962) : 6 pts', 'Conclusion : 2 pts']
        }
      },
      {
        id: 'bac-s-hg24-geo',
        partLabel: 'Partie II · Géographie',
        title: 'Les fondements et limites de la puissance économique des États-Unis',
        points: 10,
        questions: [
          { text: 'Présenter trois facteurs clés de la puissance économique américaine (innovation, dollar, multinationales) et deux défis actuels.', bareme: '10 pts' }
        ],
        solutionSteps: [
          '1. Facteurs : puissance financière (dollar, Wall Street), innovation technologique (Silicon Valley, universités, R&D), vaste marché intérieur et agriculture ultra-productive. Défis : concurrence chinoise, dette publique et inégalités sociales.'
        ]
      }
    ]
  }),
  makeCommonLit({
    id: 'bac-s-hg-2023-officiel',
    subjectId: 'histoire-geo',
    subjectSlug: 'histoire-geo',
    subjectLabel: 'Histoire-Géographie',
    year: 2023,
    description: 'Épreuve BAC S1/S2 Histoire-Géographie 2023 (4h · Coef 2) : La fin de la Guerre froide (1985–1991) + La Chine puissance émergente.',
    exercises: [
      {
        id: 'bac-s-hg23-hist',
        partLabel: 'Partie I · Histoire (Dissertation)',
        title: 'L’effondrement du bloc soviétique et la fin de la Guerre froide (1985–1991)',
        points: 10,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Perestroïka & Glasnost', definition: 'Réformes économiques et ouverture politique lancées par Gorbatchev dès 1985.' }], reformulation: 'Expliquer les causes et étapes de la chute de l’URSS.' },
          problematique: 'Comment les réformes de Gorbatchev et l’aspiration démocratique des peuples d’Europe de l’Est ont-elles précipité la fin du monde bipolaire ?',
          introduction: 'En six ans seulement (1985–1991), l’ordre bipolaire né en 1945 s’effondre pacifiquement.',
          plan: [
            { titre: 'I. L’essoufflement de l’URSS et les réformes de Gorbatchev', sousParties: [{ titre: 'A. Crise économique et Perestroïka', developpement: 'Poids des dépenses militaires (guerre d’Afghanistan), accords de désarmement avec Reagan.' }] },
            { titre: 'II. De la chute du Mur de Berlin (1989) à la dissolution de l’URSS (1991)', sousParties: [{ titre: 'A. Effondrement des démocraties populaires', developpement: '9 novembre 1989 : chute du Mur ; 25 décembre 1991 : démission de Gorbatchev et naissance de la CEI.' }] }
          ],
          conclusion: 'La fin de la Guerre froide laisse place à un monde multipolaire aux nouveaux défis géopolitiques.',
          baremeCorrecteur: ['Introduction : 2 pts', 'Repères (1985, 1989, 1991) : 6 pts', 'Conclusion : 2 pts']
        }
      },
      {
        id: 'bac-s-hg23-geo',
        partLabel: 'Partie II · Géographie',
        title: 'La Chine : une grande puissance économique mondiale et ses défis',
        points: 10,
        questions: [
          { text: 'Analyser les facteurs de l’essor économique chinois (réformes de Deng Xiaoping, ZES, main-d’œuvre) et les défis démographiques/environnementaux.', bareme: '10 pts' }
        ],
        solutionSteps: [
          '1. Facteurs : ouverture économique (1978), Zones Économiques Spéciales littorales, investissements massifs dans les infrastructures et la haute technologie (« Routes de la soie »). Défis : vieillissement démographique, pollution industrielle et déséquilibres littoral/intérieur.'
        ]
      }
    ]
  })
];
