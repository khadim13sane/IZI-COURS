/**
 * Annales officielles du BFEM (3ème · Sénégal) — Catalogue modulaire 2020–2025.
 * Regroupe les sujets structurés pour les 4 formats officiels :
 *  - sciences (Mathématiques, Physique-Chimie)
 *  - svt (Sciences de la Vie et de la Terre)
 *  - lettres_sh (Français, Histoire-Géographie)
 *  - langues (Anglais)
 */
import { BFEM_MATHS_2025 } from '../bfem-maths-2025.js';
import { BFEM_MATHS_2024, BFEM_MATHS_2023, BFEM_MATHS_2022 } from './bfem-maths-2024-2022.js';
import { BFEM_MATHS_2021, BFEM_MATHS_2020 } from './bfem-maths-2021-2020.js';
import { BFEM_PC_2025, BFEM_PC_2024, BFEM_PC_2023 } from './bfem-pc-2025-2023.js';
import { BFEM_PC_2022, BFEM_PC_2021, BFEM_PC_2020 } from './bfem-pc-2022-2020.js';
import { BFEM_SVT_2024, BFEM_SVT_2023, BFEM_SVT_2022 } from './bfem-svt-2024-2022.js';
import { BFEM_SVT_2021, BFEM_SVT_2020 } from './bfem-svt-2021-2020.js';
import { BFEM_FR_2025, BFEM_FR_2024, BFEM_FR_2023 } from './bfem-fr-2025-2023.js';
import { BFEM_FR_2022, BFEM_FR_2021, BFEM_FR_2020 } from './bfem-fr-2022-2020.js';
import { BFEM_HG_2024, BFEM_HG_2023, BFEM_HG_2022 } from './bfem-hg-2024-2022.js';
import { BFEM_HG_2021, BFEM_HG_2020 } from './bfem-hg-2021-2020.js';
import { BFEM_ANGLAIS_2024, BFEM_ANGLAIS_2023, BFEM_ANGLAIS_2022 } from './bfem-anglais-2024-2022.js';
import { BFEM_ANGLAIS_2021, BFEM_ANGLAIS_2020 } from './bfem-anglais-2021-2020.js';
import { BFEM_PREPABFEM_OFFICIEL } from './bfem-prepabfem-officiel.js';
import { BFEM_OFFICIEL_MATHS_2023 } from './bfem-officiel-maths-2023.js';
import { BFEM_OFFICIEL_MATHS_2022 } from './bfem-officiel-maths-2022.js';
import { BFEM_OFFICIEL_MATHS_2021 } from './bfem-officiel-maths-2021.js';
import { BFEM_OFFICIEL_MATHS_2020 } from './bfem-officiel-maths-2020.js';
import { BFEM_OFFICIEL_PC_2023 } from './bfem-officiel-pc-2023.js';
import { BFEM_OFFICIEL_PC_2022 } from './bfem-officiel-pc-2022.js';
import { BFEM_OFFICIEL_PC_2021 } from './bfem-officiel-pc-2021.js';
import { BFEM_OFFICIEL_PC_2020 } from './bfem-officiel-pc-2020.js';
import { BFEM_OFFICIEL_SVT_2023 } from './bfem-officiel-svt-2023.js';
import { BFEM_OFFICIEL_SVT_2022 } from './bfem-officiel-svt-2022.js';
import { BFEM_OFFICIEL_SVT_2021 } from './bfem-officiel-svt-2021.js';
import { BFEM_OFFICIEL_SVT_2020 } from './bfem-officiel-svt-2020.js';

export const BFEM_SVT_2025 = {
  id: 'bfem-svt-2025-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  title: 'Annales du BFEM — SVT · Session 2025',
  durationMinutes: 90,
  durationLabel: '1 h 30',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceNotice: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  description:
    'Épreuve complète de SVT sur 20 points : Partie I (Maîtrise des connaissances — système nerveux et réflexes) et Partie II (Compétences méthodologiques — immunité, vaccination et sérothérapie).',
  exercises: [
    {
      id: 'bfem-svt-2025-p1',
      partLabel: 'Partie I — Maîtrise des connaissances',
      title: 'Système nerveux et fonctionnement d’un acte réflexe',
      points: 8,
      intro:
        'Au cours d’un repas, un élève touche par inadvertance une marmite très chaude et retire immédiatement sa main avant même d’avoir ressenti la douleur.',
      questions: [
        {
          text: 'Qualifier ce type de mouvement et préciser l’organe nerveux central qui le commande.',
          bareme: '2 pts'
        },
        {
          text: 'Citer dans l’ordre chronologique les cinq éléments anatomiques indispensables à la réalisation de cet arc réflexe.',
          bareme: '3 pts'
        },
        {
          text: 'Expliquer la différence entre un nerf sensitif, un nerf moteur et un nerf mixte (comme le nerf sciatique).',
          bareme: '3 pts'
        }
      ],
      solutionSteps: [
        '1. Il s’agit d’un mouvement involontaire, rapide et stéréotypé appelé acte réflexe (réflexe médullaire). Le centre nerveux responsable est la moelle épinière.',
        '2. Les 5 éléments de l’arc réflexe dans l’ordre : (1) Récepteur sensoriel (peau de la main) → (2) Fibre nerveuse sensitive (conducteur afférent) → (3) Centre nerveux (moelle épinière) → (4) Fibre nerveuse motrice (conducteur efférent) → (5) Organe effecteur (muscles fléchisseurs du bras).',
        '3. Un nerf sensitif ne conduit l’influx nerveux que des récepteurs vers le centre nerveux (influx centripète). Un nerf moteur ne conduit l’influx que du centre nerveux vers les effecteurs (influx centrifuge). Un nerf mixte renferme à la fois des fibres sensitives et des fibres motrices : il conduit les deux types d’influx.'
      ],
      synthesisBox:
        'Arc réflexe médullaire : Stimulus (chaleur) → Peau (récepteur) → Nerf sensitif → Moelle épinière (centre) → Nerf moteur → Muscle (effecteur) → Retrait de la main.'
    },
    {
      id: 'bfem-svt-2025-p2',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Défense de l’organisme : sérothérapie et vaccination antitétanique',
      points: 12,
      intro:
        'Un jardinier à Thiès se blesse profondément avec un clou rouillé. Au poste de santé, l’infirmier réalise des tests de protection sur trois lots de souris de laboratoire afin d’illustrer la différence entre sérum et vaccin.',
      documents: [
        {
          label: 'Document 1',
          title: 'Protocole et résultats expérimentaux sur 3 lots de souris',
          dataTable: {
            headers: ['Lot', 'Traitement initial (Jour 0)', 'Injection au Jour 15', 'Résultat'],
            rows: [
              ['Lot A', 'Aucun traitement', 'Toxine tétanique', 'Mort des souris'],
              ['Lot B', 'Injection d’anatoxine tétanique (vaccin)', 'Toxine tétanique', 'Survie des souris'],
              ['Lot C', 'Injection d’anatoxine tétanique (vaccin)', 'Toxine diphtérique', 'Mort des souris']
            ]
          },
          source: 'Adaptation pédagogique — Programme officiel SVT 3ème (Sénégal)'
        },
        {
          label: 'Document 2',
          title: 'Évolution du taux d’anticorps après sérothérapie vs vaccination',
          text: 'La sérothérapie apporte directement des anticorps prêts à agir : la protection est immédiate mais disparaît en 2 à 3 semaines. La vaccination stimule les lymphocytes B mémoire : la protection apparaît après 10 à 15 jours mais dure plusieurs années.'
        }
      ],
      questions: [
        {
          text: 'Analyser les résultats des lots A et B du Document 1. Quelle propriété de l’anatoxine est mise en évidence ?',
          bareme: '3 pts'
        },
        {
          text: 'Expliquer pourquoi les souris du lot C meurent malgré la vaccination. Quel caractère de la réponse immunitaire cela démontre-t-il ?',
          bareme: '3 pts'
        },
        {
          text: 'À l’aide du Document 2, indiquer le traitement d’urgence que l’infirmier doit administrer au jardinier blessé non vacciné, puis la mesure préventive à associer.',
          bareme: '4 pts'
        },
        {
          text: 'Dégager deux différences majeures entre la sérothérapie et la vaccination sous forme de tableau comparatif.',
          bareme: '2 pts'
        }
      ],
      docInterpretation:
        'Le lot A sert de témoin et prouve que la toxine tétanique est mortelle. La survie du lot B montre que l’anatoxine tétanique (toxine atténuée non pathogène) déclenche une protection efficace contre le tétanos. La mort du lot C montre que les anticorps antitétaniques ne neutralisent pas la toxine diphtérique : l’immunité acquise est strictement spécifique.',
      solutionSteps: [
        '1. Analyse lots A et B : les souris non vaccinées (lot A) meurent après injection de la toxine tétanique, alors que celles ayant reçu l’anatoxine 15 jours plus tôt (lot B) survivent. L’anatoxine confère une immunité protectrice sans provoquer la maladie.',
        '2. Lot C : les anticorps produits contre l’anatoxine tétanique ne reconnaissent pas la toxine diphtérique. Cela prouve la spécificité de la réponse immunitaire acquise.',
        '3. Conduite à tenir pour le jardinier : en urgence, pratiquer une sérothérapie antitétanique (apport immédiat d’anticorps pour neutraliser la toxine déjà présente), associée à une vaccination (séro-vaccination) afin d’assurer une protection durable grâce à la mémoire immunitaire.',
        '4. Tableau comparatif : voir ci-dessous.'
      ],
      solutionTable: {
        headers: ['Critère', 'Sérothérapie (Sérum)', 'Vaccination (Vaccin)'],
        rows: [
          ['Nature de l’immunité', 'Passive (anticorps transférés)', 'Active (produite par l’organisme)'],
          ['Délai d’action', 'Immédiat', 'Lent (1 à 2 semaines)'],
          ['Durée de protection', 'Courte (quelques semaines)', 'Longue (plusieurs années · mémoire)'],
          ['Rôle principal', 'Curatif / Urgence', 'Préventif']
        ]
      },
      synthesisBox:
        'La séro-vaccination combine la protection immédiate du sérum (urgence) et la protection durable et spécifique du vaccin (mémoire immunitaire).'
    }
  ]
};

export const BFEM_HG_2025 = {
  id: 'bfem-hg-2025-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'histoire-geo',
  subjectSlug: 'histoire',
  subjectLabel: 'Histoire-Géographie',
  typeEpreuve: 'lettres_sh',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  title: 'Annales du BFEM — Histoire-Géographie · Session 2025',
  durationMinutes: 120,
  durationLabel: '2 h 00',
  coefficient: 2,
  totalPoints: 20,
  isFree: false,
  sourceNotice: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  description:
    'Épreuve complète d’Histoire-Géographie (20 points) : Histoire (Dissertation sur la décolonisation en Afrique noire française) et Géographie (Étude de documents sur les enjeux de l’agriculture au Sénégal).',
  exercises: [
    {
      id: 'bfem-hg-2025-hist',
      partLabel: 'Sujet 1 · Histoire (Dissertation)',
      title: 'La décolonisation de l’Afrique noire française (1945–1960)',
      points: 10,
      intro:
        'Après la Seconde Guerre mondiale, les territoires d’Afrique noire française accèdent progressivement à l’indépendance en 1960. Après avoir présenté les facteurs favorables à cette décolonisation, analysez les principales étapes qui ont conduit le Sénégal à la souveraineté internationale.',
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Décolonisation', definition: 'Processus politique par lequel une colonie met fin à la domination étrangère pour accéder à la souveraineté nationale.' },
            { terme: 'Afrique noire française', definition: 'Ensemble des colonies de l’AOF (dont le Sénégal) et de l’AEF administrées par la France.' },
            { terme: 'Souveraineté internationale', definition: 'Indépendance politique complète reconnue par la communauté internationale (ONU).' }
          ],
          reformulation: 'Expliquer pourquoi la décolonisation s’est accélérée après 1945, puis retracer les grandes étapes institutionnelles ayant mené le Sénégal à l’indépendance en 1960.',
          horsSujet: 'Ne pas traiter la décolonisation de l’Inde ou de l’Algérie comme sujet principal ; rester centré sur l’AOF et le Sénégal.'
        },
        problematique:
          'Comment la conjugaison des facteurs internes et externes a-t-elle permis à l’Afrique noire française, et singulièrement au Sénégal, d’accéder pacifiquement à l’indépendance en 1960 ?',
        introduction:
          'Au lendemain de la Seconde Guerre mondiale, les empires coloniaux européens sortent profondément affaiblis, ouvrant la voie à l’émancipation des peuples dominés. En Afrique noire française, la marche vers la liberté s’est déroulée de manière globalement négociée et progressive entre 1945 et 1960. Dès lors, quels facteurs ont favorisé ce mouvement de décolonisation et quelles ont été les étapes décisives de l’accession du Sénégal à la souveraineté internationale ? Nous analyserons d’abord les causes internes et externes de l’émancipation, avant de retracer les grandes étapes politiques vers l’indépendance sénégalaise.',
        plan: [
          {
            titre: 'I. Les facteurs favorables à la décolonisation après 1945',
            sousParties: [
              {
                titre: 'A. Les facteurs internes : éveil politique et syndical',
                developpement: 'La participation des tirailleurs sénégalais au conflit mondial brise le mythe de l’invincibilité coloniale. Les élites africaines (Léopold Sédar Senghor, Lamine Guèye, Mamadou Dia) et les syndicats (grève des cheminots du Dakar-Niger en 1947–1948) revendiquent l’égalité puis l’autonomie.',
                exemple: 'Création du Rassemblement Démocratique Africain (RDA) en 1946 à Bamako et du Bloc Démocratique Sénégalais (BDS) en 1948.'
              },
              {
                titre: 'B. Les facteurs externes : un contexte international anticolonialiste',
                developpement: 'L’ONU proclame le droit des peuples à disposer d’eux-mêmes. Les deux superpuissances (États-Unis et URSS) ainsi que la conférence de Bandung (1955) condamnent le colonialisme.',
                exemple: 'La Charte de l’Atlantique (1941) et la conférence afro-asiatique de Bandung (avril 1955).'
              }
            ],
            transition: 'Portée par ces forces conjuguées, la France est contrainte d’engager une série de réformes institutionnelles qui conduisent par étapes à l’indépendance.'
          },
          {
            titre: 'II. Les grandes étapes vers l’indépendance du Sénégal (1946–1960)',
            sousParties: [
              {
                titre: 'A. De l’Union française (1946) à la Loi-cadre Defferre (1956)',
                developpement: 'La Conférence de Brazzaville (1944) et la Constitution de 1946 suppriment le travail forcé et le code de l’indigénat. En juin 1956, la Loi-cadre instaure le suffrage universel et crée des conseils de gouvernement locaux (semi-autonomie).',
                exemple: 'Mamadou Dia devient vice-président du Conseil de gouvernement du Sénégal en 1957.'
              },
              {
                titre: 'B. La Communauté franco-africaine (1958) et l’indépendance (1960)',
                developpement: 'Au référendum du 28 septembre 1958, le Sénégal vote « Oui » à la Communauté. Il s’unit au Soudan français pour former la Fédération du Mali qui accède à l’indépendance le 4 avril 1960 (proclamée le 20 juin). Après l’éclatement de la Fédération, le Sénégal proclame sa propre indépendance le 20 août 1960.',
                exemple: 'Léopold Sédar Senghor est élu premier président de la République du Sénégal le 5 septembre 1960.'
              }
            ]
          }
        ],
        conclusion:
          'En somme, la décolonisation de l’Afrique noire française résulte d’une prise de conscience politique africaine soutenue par un climat international favorable. Au Sénégal, ce parcours jalonné par l’Union française, la Loi-cadre et la Fédération du Mali aboutit en 1960 à la pleine souveraineté. Toutefois, l’indépendance politique acquise ouvre aussitôt un nouveau défi majeur : celui du développement économique et de l’unité africaine.',
        baremeCorrecteur: [
          'Introduction (amorce, problématique, plan) : 2 pts',
          'Partie I (facteurs internes + facteurs externes avec repères précis) : 3 pts',
          'Partie II (étapes 1946, 1956, 1958, 4 avril / 20 août 1960) : 3 pts',
          'Conclusion + qualité de l’expression et orthographe : 2 pts'
        ]
      }
    },
    {
      id: 'bfem-hg-2025-geo',
      partLabel: 'Sujet 2 · Géographie (Étude de documents)',
      title: 'L’agriculture sénégalaise : atouts, contraintes et perspectives',
      points: 10,
      documents: [
        {
          label: 'Document',
          title: 'Productions agricoles clés du Sénégal (ordre de grandeur, en milliers de tonnes)',
          dataTable: {
            headers: ['Culture', 'Type', 'Zone principale', 'Production indicative'],
            rows: [
              ['Arachide', 'Culture commerciale', 'Bassin arachidier (Kaolack, Fatick, Diourbel)', '1 500 000 t'],
              ['Mil / Sorgho', 'Culture vivrière', 'Centre et Nord', '1 100 000 t'],
              ['Riz paddy', 'Culture vivrière', 'Vallée du fleuve Sénégal & Casamance', '1 350 000 t'],
              ['Produits horticoles', 'Maraîchage', 'Zone des Niayes', '1 200 000 t']
            ]
          },
          source: 'Synthèse pédagogique d’après données agricoles du Sénégal'
        }
      ],
      questions: [
        { text: 'Classer les productions du tableau en cultures vivrières et cultures commerciales, puis localiser les grandes régions agricoles.', bareme: '3 pts' },
        { text: 'Expliquer trois contraintes majeures auxquelles fait face l’agriculture sénégalaise (climatiques, techniques et foncières).', bareme: '4 pts' },
        { text: 'Proposer trois solutions concrètes pour atteindre la souveraineté alimentaire au Sénégal.', bareme: '3 pts' }
      ],
      solutionSteps: [
        '1. Classification : cultures vivrières (mil, sorgho, riz paddy, maraîchage destiné au marché local) ; culture commerciale/industrielle (arachide, et une partie du maraîchage d’exportation des Niayes). Régions : Bassin arachidier (Centre), Vallée du fleuve Sénégal (Nord), Casamance (Sud) et Niayes (littoral Dakar–Saint-Louis).',
        '2. Contraintes : (a) aléas climatiques (irrégularité des pluies, avancée de la désertification et salinisation des terres) ; (b) faiblesse de la mécanisation et accès limité aux intrants/crédits agricoles ; (c) exode rural des jeunes et morcellement foncier.',
        '3. Solutions : développer la maîtrise de l’eau (irrigation dans la Vallée du fleuve et l’Anambé), moderniser l’équipement agricole et les semences certifiées, et valoriser la transformation locale (agro-industrie) pour mieux rémunérer les producteurs.'
      ]
    }
  ]
};

export const BFEM_ANGLAIS_2025 = {
  id: 'bfem-anglais-2025-officiel',
  exam: 'BFEM',
  classId: '3eme',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Collège · 3ème',
  seriesCodes: ['3eme'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  title: 'Annales du BFEM — Anglais (LV1) · Session 2025',
  durationMinutes: 120,
  durationLabel: '2 h 00',
  coefficient: 2,
  totalPoints: 20,
  isFree: false,
  sourceNotice: 'Sujet d’entraînement type BFEM · Corrigé DaradjiSN',
  description:
    'Épreuve complète d’Anglais BFEM (20 points) : Texte numéroté, I. Reading Comprehension, II. Linguistic Competence (Grammar & Vocabulary) et III. Essay Writing avec modèles complets.',
  readingText: {
    title: 'Solar Energy Transforming Rural Schools in Senegal',
    paragraphs: [
      'In many rural villages of Senegal, access to reliable electricity used to be a daily challenge for students preparing for their national exams. After sunset, pupils had to revise their lessons with candles or oil lamps, which often caused eye strain and limited study hours.',
      'Over the past few years, however, solar energy projects have begun to transform local middle schools. Solar panels installed on classroom roofs now power bright LED lights, computers, and even ceiling fans during the hottest months of the dry season.',
      'At the CEM of Ndioum, teachers report that evening revision clubs have become very popular. Students can now stay at school until 8 p.m. to solve mathematics exercises together and prepare for the BFEM in safer and healthier conditions.',
      'Beyond education, clean solar electricity also protects the environment by reducing the use of wood and kerosene. For young Senegalese learners, sunshine is no longer just part of the climate; it has become a powerful tool for academic success.'
    ],
    source: 'Original reading passage written for DaradjiSN BFEM Preparation'
  },
  exercises: [
    {
      id: 'bfem-ang-2025-p1',
      partLabel: 'I. Reading Comprehension',
      title: 'Compréhension du texte',
      points: 8,
      questions: [
        { text: 'True or False? Justify by quoting from the text: a) Rural pupils always had reliable electricity in the past. b) Solar panels only power lights at school.', bareme: '2 pts' },
        { text: 'Answer the following questions in complete sentences: a) What problems did candles and oil lamps cause? b) How has solar energy helped students at the CEM of Ndioum?', bareme: '4 pts' },
        { text: 'Find in the text synonyms of: 1) dependable (para. 1) · 2) diminishes (para. 4).', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1a. False. Justification (para. 1): "access to reliable electricity used to be a daily challenge".',
        '1b. False. Justification (para. 2): "Solar panels installed on classroom roofs now power bright LED lights, computers, and even ceiling fans".',
        '2a. Candles and oil lamps caused eye strain and limited the students’ study hours (para. 1).',
        '2b. At the CEM of Ndioum, students can now join evening revision clubs until 8 p.m. to solve mathematics exercises and prepare for the BFEM in safer and healthier conditions (para. 3).',
        '3. Synonyms: dependable = reliable (para. 1) ; diminishes = reducing (para. 4).'
      ]
    },
    {
      id: 'bfem-ang-2025-p2',
      partLabel: 'II. Linguistic Competence',
      title: 'Grammar & Vocabulary',
      points: 6,
      questions: [
        { text: 'Put the verbs in brackets into the correct tense: a) Before 2020, pupils (use) oil lamps. b) Since last year, our school (install) ten solar panels. c) If we protect the environment, our future (be) brighter.', bareme: '3 pts' },
        { text: 'Rewrite the following sentence in the passive voice: "Technicians installed solar panels on the roof."', bareme: '1,5 pt' },
        { text: 'Complete with the right comparative or superlative: "Solar energy is (clean) than kerosene and it is one of the (good) solutions for Senegal."', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. a) used (Simple Past avec repère révolu "Before 2020") ; b) has installed (Present Perfect avec "Since last year") ; c) will be (Conditionnel type 1 : If + Present Simple → will + BV).',
        '2. Passive voice: "Solar panels were installed on the roof by technicians."',
        '3. Comparative / Superlative: "cleaner" (adjectif court + -er) · "best" (superlatif irrégulier de good).'
      ],
      grammarNotes: [
        'Since + point de départ → Present Perfect (have/has + participe passé).',
        'First Conditional : If + Present Simple, subject + will + base verbale.',
        'Voix passive au prétérit : was / were + participe passé.'
      ]
    },
    {
      id: 'bfem-ang-2025-p3',
      partLabel: 'III. Essay Writing',
      title: 'Production écrite (Choose ONE topic)',
      wordCount: '120–150 words',
      points: 6,
      questions: [
        { text: 'Topic 1: Write a letter to your penfriend describing how you prepare for the BFEM exam and which subjects you enjoy most.', bareme: '6 pts' },
        { text: 'Topic 2: "Renewable energies are the future of Africa." Give your opinion with concrete examples from Senegal.', bareme: '6 pts' }
      ],
      modelEssays: [
        {
          title: 'Model Essay — Topic 1 (Letter to a penfriend)',
          paragraphs: [
            'Dear Amina, I hope you are doing well! As you know, the BFEM exam is coming very soon, so I am working hard every day to succeed with a good mention.',
            'I have created a clear revision timetable. In the afternoon, I review my lessons in Mathematics and Physics-Chemistry, and I practise past exam papers with my classmates. In the evening, I read French and History summaries. My favourite subject is Mathematics because solving equations feels like a game, and I also love English because it helps me communicate with friends around the world.',
            'How are your own revisions going? Write back soon and tell me your best study tips! Best wishes, Moussa.'
          ]
        },
        {
          title: 'Model Essay — Topic 2 (Renewable energies in Africa)',
          paragraphs: [
            'Renewable energies, especially solar and wind power, represent a tremendous opportunity for Africa’s sustainable development. Countries like Senegal enjoy abundant sunshine throughout the year.',
            'First, solar electricity improves education and healthcare in rural areas by powering schools, libraries, and health centres at a lower cost. Second, projects such as the Taiba Ndiaye wind farm reduce our dependence on expensive fossil fuels and help fight climate change.',
            'In conclusion, investing in clean energy creates local jobs for young technicians while protecting our planet for future generations.'
          ]
        }
      ]
    }
  ]
};

// Sujets d'entraînement BFEM non couverts par PrépaBFEM (HG 2020–2025 + sessions 2024–2025)
// + 32 épreuves officielles PrépaBFEM 2020–2023 (Maths, PC, SVT, Français, Anglais).
export const BFEM_STRUCTURED_PAPERS = [
  BFEM_MATHS_2025,
  BFEM_MATHS_2024,
  BFEM_PC_2025,
  BFEM_PC_2024,
  BFEM_SVT_2025,
  BFEM_SVT_2024,
  BFEM_FR_2025,
  BFEM_FR_2024,
  BFEM_HG_2025,
  BFEM_HG_2024,
  BFEM_HG_2023,
  BFEM_HG_2022,
  BFEM_HG_2021,
  BFEM_HG_2020,
  BFEM_ANGLAIS_2025,
  BFEM_ANGLAIS_2024,
  BFEM_OFFICIEL_MATHS_2023,
  BFEM_OFFICIEL_MATHS_2022,
  BFEM_OFFICIEL_MATHS_2021,
  BFEM_OFFICIEL_MATHS_2020,
  BFEM_OFFICIEL_PC_2023,
  BFEM_OFFICIEL_PC_2022,
  BFEM_OFFICIEL_PC_2021,
  BFEM_OFFICIEL_PC_2020,
  BFEM_OFFICIEL_SVT_2023,
  BFEM_OFFICIEL_SVT_2022,
  BFEM_OFFICIEL_SVT_2021,
  BFEM_OFFICIEL_SVT_2020,
  ...BFEM_PREPABFEM_OFFICIEL.filter(
    (p) =>
      ![
        'bfem-officiel-maths-2023',
        'bfem-officiel-maths-2022',
        'bfem-officiel-maths-2021',
        'bfem-officiel-maths-2020',
        'bfem-officiel-physique-chimie-2023',
        'bfem-officiel-physique-chimie-2022',
        'bfem-officiel-physique-chimie-2021',
        'bfem-officiel-physique-chimie-2020',
        'bfem-officiel-svt-2023',
        'bfem-officiel-svt-2022',
        'bfem-officiel-svt-2021',
        'bfem-officiel-svt-2020'
      ].includes(p.id)
  )
];
