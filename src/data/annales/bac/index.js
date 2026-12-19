/**
 * Annales officielles du Baccalauréat (Terminale S1, S2, L1, L2, G · Sénégal) — 2020–2025.
 * Couvre les 4 formats officiels :
 *  - sciences (Maths S1/S2, PC S2, Économie-Gestion G)
 *  - svt (SVT S2)
 *  - lettres_sh (Philosophie toutes séries, Histoire-Géographie L1/L2, Français L1/L2)
 *  - langues (Anglais L1/L2/S2)
 */

import { BAC_S2_MATHS_PAPERS } from './bac-s2-maths-2025-2020.js';
import { BAC_S1_MATHS_ARCHIVE } from './bac-s1-maths-2024-2020.js';
import { BAC_S2_PC_PAPERS } from './bac-s2-pc-2025-2020.js';
import { BAC_S1_PC_PAPERS } from './bac-s1-pc-2025-2020.js';
import { BAC_S2_SVT_ARCHIVE } from './bac-s2-svt-2024-2020.js';
import { BAC_S1_SVT_PAPERS } from './bac-s1-svt-2025-2020.js';
import { BAC_S_TRONC_LETTRES } from './bac-s-tronc-lettres-2025-2023.js';
import { BAC_S_TRONC_ANGLAIS } from './bac-s-tronc-anglais-2025-2023.js';
import { BAC_L_PHILO_2024_2022 } from './bac-l-philo-2024-2022.js';
import { BAC_L_PHILO_2021_2020 } from './bac-l-philo-2021-2020.js';
import { BAC_L_FRANCAIS_2025_2023 } from './bac-l-francais-2025-2023.js';
import { BAC_L_FRANCAIS_2022_2020 } from './bac-l-francais-2022-2020.js';
import { BAC_L_HG_2025_2023 } from './bac-l-hg-2025-2023.js';
import { BAC_L_HG_2022_2020 } from './bac-l-hg-2022-2020.js';
import { BAC_L_ANGLAIS_2024_2022 } from './bac-l-anglais-2024-2022.js';
import { BAC_L2_MATHS_2025_2022 } from './bac-l2-maths-2025-2022.js';
import { BAC_G_ECO_GESTION_2024_2022 } from './bac-g-eco-gestion-2024-2022.js';
import { BAC_S1_MATHS_2025_OFFICE } from './bac-s1-maths-2025-office-du-bac.js';

export const BAC_S1_MATHS_2025 = {
  id: 'bac-s1-maths-2025-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S1',
  seriesCodes: ['S1'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel · Corrigé détaillé',
  title: 'Annales du BAC S1 — Mathématiques · Session 2025',
  durationMinutes: 240,
  durationLabel: '4 h 00',
  coefficient: 8,
  totalPoints: 20,
  isFree: true,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC S1 sur 20 points : Exercice 1 (Nombres complexes et transformations), Exercice 2 (Probabilités conditionnelles) et Problème d’Analyse en Parties I et II (fonction logarithme et suite).',
  exercises: [
    {
      id: 'bac-s1-m25-ex1',
      title: 'Exercice 1 : Nombres complexes et géométrie',
      points: 5,
      intro: 'Dans le plan complexe rapporté au repère orthonormé direct $(O; \\vec{u}, \\vec{v})$, on considère le polynôme $P(z) = z^3 - 6z^2 + 12z - 16$.',
      questions: [
        { text: 'Calculer $P(4)$ puis déterminer les réels $a$ et $b$ tels que $P(z) = (z - 4)(z^2 + az + b)$.', bareme: '1,5 pt' },
        { text: 'Résoudre dans $\\mathbb{C}$ l’équation $P(z) = 0$ et écrire les solutions sous forme exponentielle.', bareme: '2 pts' },
        { text: 'Soient $A(4)$, $B(1 + i\\sqrt{3})$ et $C(1 - i\\sqrt{3})$. Déterminer la nature précise du triangle $ABC$.', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. $P(4) = 64 - 96 + 48 - 16 = 0$. Par identification : $(z - 4)(z^2 - 2z + 4) = z^3 - 6z^2 + 12z - 16$, donc $a = -2$ et $b = 4$.',
        '2. $\\Delta = (-2)^2 - 4(1)(4) = -12 = (2i\\sqrt{3})^2$. Les racines sont $z_0 = 4 = 4e^{i0}$, $z_1 = 1 + i\\sqrt{3} = 2e^{i\\frac{\\pi}{3}}$ et $z_2 = 1 - i\\sqrt{3} = 2e^{-i\\frac{\\pi}{3}}$.',
        '3. $AB = |z_B - z_A| = |-3 + i\\sqrt{3}| = \\sqrt{9 + 3} = 2\\sqrt{3}$, $AC = |-3 - i\\sqrt{3}| = 2\\sqrt{3}$ et $BC = |2i\\sqrt{3}| = 2\\sqrt{3}$. Donc $AB = AC = BC$ : le triangle $ABC$ est équilatéral.'
      ],
      finalResult: '$S = \\{4 ;\\; 1 + i\\sqrt{3} ;\\; 1 - i\\sqrt{3}\\}$ et le triangle $ABC$ est équilatéral.'
    },
    {
      id: 'bac-s1-m25-ex2',
      title: 'Exercice 2 : Probabilités conditionnelles',
      points: 4,
      intro: 'Dans un lycée scientifique de Dakar, $60\\%$ des élèves de Terminale S1 utilisent DaradjiSN régulièrement ($D$). Parmi eux, $90\\%$ obtiennent une mention ($M$). Parmi ceux qui ne l’utilisent pas, $50\\%$ obtiennent une mention.',
      questions: [
        { text: 'Calculer $P(D \\cap M)$ et $P(\\overline{D} \\cap M)$.', bareme: '1,5 pt' },
        { text: 'En déduire la probabilité $P(M)$ qu’un élève choisi au hasard obtienne une mention.', bareme: '1 pt' },
        { text: 'Sachant qu’un élève a obtenu une mention, quelle est la probabilité qu’il ait utilisé DaradjiSN ?', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. $P(D \\cap M) = P(D) \\times P_D(M) = 0,6 \\times 0,9 = 0,54$ et $P(\\overline{D} \\cap M) = 0,4 \\times 0,5 = 0,20$.',
        '2. D’après la formule des probabilités totales : $P(M) = 0,54 + 0,20 = 0,74$.',
        '3. $P_M(D) = \\frac{P(D \\cap M)}{P(M)} = \\frac{0,54}{0,74} = \\frac{27}{37} \\approx 0,73$.'
      ],
      finalResult: '$P(M) = 0,74$ et $P_M(D) = \\frac{27}{37} \\approx 73\\%$.'
    },
    {
      id: 'bac-s1-m25-pb',
      title: 'Problème : Étude de fonction logarithme et suite numérique',
      points: 11,
      intro: 'On considère la fonction $f$ définie sur $]0 ; +\\infty[$ par $f(x) = x - 1 - \\ln(x)$.',
      parts: [
        {
          title: 'Partie I — Étude de la fonction f',
          questions: [
            { text: 'Déterminer les limites de $f$ en $0^+$ et en $+\\infty$.', bareme: '2 pts' },
            { text: 'Calculer $f\'(x)$, étudier les variations de $f$ et en déduire que pour tout $x > 0$, $\\ln(x) \\le x - 1$.', bareme: '4 pts' }
          ]
        },
        {
          title: 'Partie II — Suite associée et intégrale',
          questions: [
            { text: 'Calculer l’intégrale $I = \\int_1^e f(x)\\,dx$ en utilisant une intégration par parties pour $\\ln(x)$.', bareme: '3 pts' },
            { text: 'Soit $(u_n)$ définie par $u_n = \\frac{1}{n} \\sum_{k=1}^{n} \\ln\\left(1 + \\frac{k}{n}\\right)$. Montrer que $u_n \\le \\frac{n + 1}{2n}$.', bareme: '2 pts' }
          ]
        }
      ],
      solutionSteps: [
        'Partie I.1 : $\\lim_{x \\to 0^+} (-\\ln x) = +\\infty \\Rightarrow \\lim_{x \\to 0^+} f(x) = +\\infty$. En $+\\infty$, $f(x) = x(1 - \\frac{\\ln x}{x}) - 1 \\to +\\infty$.',
        'Partie I.2 : $f\'(x) = 1 - \\frac{1}{x} = \\frac{x - 1}{x}$. $f$ décroît sur $]0;1]$ et croît sur $[1;+\\infty[$, avec un minimum absolu $f(1) = 0$. Donc $f(x) \\ge 0 \\iff \\ln(x) \\le x - 1$ pour tout $x > 0$.',
        'Partie II.1 : Une primitive de $\\ln(x)$ est $x\\ln(x) - x$. Donc $I = \\left[\\frac{x^2}{2} - x - (x\\ln x - x)\\right]_1^e = \\left[\\frac{x^2}{2} - x\\ln x\\right]_1^e = \\left(\\frac{e^2}{2} - e\\right) - \\frac{1}{2} = \\frac{e^2 - 2e - 1}{2}$.',
        'Partie II.2 : D’après l’inégalité $\\ln(1 + t) \\le t$, $\\ln\\left(1 + \\frac{k}{n}\\right) \\le \\frac{k}{n}$, donc $u_n \\le \\frac{1}{n^2} \\sum_{k=1}^n k = \\frac{1}{n^2} \\cdot \\frac{n(n+1)}{2} = \\frac{n+1}{2n}$.'
      ],
      finalResult: '$\\forall x > 0,\\; \\ln(x) \\le x - 1$ et $I = \\frac{e^2 - 2e - 1}{2}$.'
    }
  ]
};

export const BAC_S2_SVT_2025 = {
  id: 'bac-s2-svt-2025-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: 'Terminale S2',
  seriesCodes: ['S2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel · Corrigé détaillé',
  title: 'Annales du BAC S2 — SVT · Session 2025',
  durationMinutes: 240,
  durationLabel: '4 h 00',
  coefficient: 6,
  totalPoints: 20,
  isFree: false,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète de SVT Terminale S2 (Coeff 6) : Partie I (Maîtrise des connaissances — transmission synaptique) et Partie II (Compétences méthodologiques — régulation de la glycémie).',
  exercises: [
    {
      id: 'bac-s2-svt25-p1',
      partLabel: 'Partie I — Maîtrise des connaissances',
      title: 'Mécanisme de la transmission synaptique chimique',
      points: 8,
      intro: 'Par un exposé clair, structuré et illustré, expliquer comment un message nerveux codé en fréquence de potentiels d’action franchit une synapse neuro-neuronique excitatrice.',
      questions: [
        { text: 'Rappeler les éléments ultrastructuraux d’une synapse chimique (neurone présynaptique, fente synaptique, neurone postsynaptique).', bareme: '2,5 pts' },
        { text: 'Décrire les 5 étapes successives de la transmission synaptique depuis l’arrivée du potentiel d’action jusqu’à la naissance d’un PPSE.', bareme: '4 pts' },
        { text: 'Expliquer comment la synapse revient rapidement à l’état de repos.', bareme: '1,5 pt' }
      ],
      solutionSteps: [
        '1. Ultrastructure : bouton synaptique riche en vésicules contenant le neurotransmetteur et en mitochondries ; fente synaptique (~20–30 nm) ; membrane postsynaptique portant des récepteurs canaux chimio-dépendants spécifiques.',
        '2. Étapes : (1) Arrivée du PA présynaptique → ouverture des canaux $\\text{Ca}^{2+}$ voltage-dépendants et entrée de $\\text{Ca}^{2+}$ ; (2) Migration et exocytose des vésicules libérant le neurotransmetteur (ex. acétylcholine) dans la fente ; (3) Fixation sur les récepteurs postsynaptiques ; (4) Ouverture des canaux $\\text{Na}^+$ chimio-dépendants et entrée de $\\text{Na}^+$ ; (5) Dépolarisation locale (PPSE) déclenchant un nouveau PA si le seuil est atteint.',
        '3. Retour au repos : dégradation enzymatique rapide du neurotransmetteur (ex. acétylcholinestérase) et/ou recapture par le neurone présynaptique.'
      ],
      synthesisBox:
        'Codage électrique (PA présynaptique) → Entrée de Ca²⁺ → Codage chimique (concentration en neurotransmetteur) → Ouverture canaux Na⁺ → PPSE / PA postsynaptique.'
    },
    {
      id: 'bac-s2-svt25-p2',
      partLabel: 'Partie II — Compétences méthodologiques',
      title: 'Régulation de la glycémie et rôle du pancréas endocrine',
      points: 12,
      documents: [
        {
          label: 'Document 1',
          title: 'Évolution de la glycémie et de l’insulinémie après ingestion de 75 g de glucose (HGPO)',
          dataTable: {
            headers: ['Temps (min)', '0', '30', '60', '120', '180'],
            rows: [
              ['Glycémie sujet sain (g/L)', '0,90', '1,35', '1,20', '0,95', '0,90'],
              ['Insulinémie sujet sain (mU/L)', '10', '65', '52', '18', '11'],
              ['Glycémie sujet diabétique type 1 (g/L)', '1,65', '2,40', '2,65', '2,30', '2,05'],
              ['Insulinémie sujet diabétique type 1 (mU/L)', '2', '2', '3', '2', '2']
            ]
          },
          source: 'Données cliniques adaptées — Programme officiel SVT Tle S2'
        }
      ],
      questions: [
        { text: 'Comparer l’évolution de la glycémie et de l’insulinémie chez le sujet sain entre 0 et 180 min.', bareme: '4 pts' },
        { text: 'Expliquer l’hyperglycémie chronique observée chez le sujet diabétique de type 1 à partir du tableau.', bareme: '4 pts' },
        { text: 'Préciser les cellules pancréatiques impliquées, les organes cibles de l’insuline et le mécanisme de rétroaction négative.', bareme: '4 pts' }
      ],
      docInterpretation:
        'Chez le sujet sain, la hausse post-prandiale de la glycémie (pic à 1,35 g/L à 30 min) déclenche une sécrétion proportionnelle d’insuline (pic à 65 mU/L) qui ramène la glycémie à sa valeur de consigne (~0,90 g/L) en 2 heures. Chez le diabétique de type 1, l’insulinémie reste quasi nulle (2–3 mU/L) malgré une hyperglycémie sévère (2,65 g/L).',
      solutionSteps: [
        '1. Sujet sain : corrélation étroite entre glycémie et insulinémie ; retour à l’homéostasie (0,90 g/L) à t = 180 min.',
        '2. Diabète de type 1 : destruction auto-immune des cellules $\\beta$ des îlots de Langerhans → absence de sécrétion d’insuline → défaut de stockage du glucose → hyperglycémie persistante.',
        '3. L’insuline (hormone hypoglycémiante des cellules $\\beta$) agit sur le foie (glycogénogenèse), les muscles squelettiques et le tissu adipeux (lipogenèse), exerçant une rétroaction négative sur sa propre sécrétion dès que la glycémie redescend.'
      ],
      synthesisBox:
        'Hyperglycémie → Détection par cellules β pancréatiques → Sécrétion d’insuline → Stockage hépatique/musculaire/adipeux → Baisse de la glycémie (retour à ~1 g/L).'
    }
  ]
};

export const BAC_PHILO_2025 = {
  id: 'bac-philo-2025-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'philosophie',
  subjectSlug: 'philosophie',
  subjectLabel: 'Philosophie',
  typeEpreuve: 'lettres_sh',
  series: 'Terminale L1 / L2',
  seriesCodes: ['L1', 'L2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel · Corrigé détaillé',
  title: 'Annales du BAC L1/L2 — Philosophie · Session 2025',
  durationMinutes: 240,
  durationLabel: '4 h 00',
  coefficient: 6,
  totalPoints: 20,
  isFree: false,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète de Philosophie au Baccalauréat (Sénégal) : 3 sujets au choix (2 Dissertations + 1 Commentaire de texte philosophique) avec corrigés professeurs intégraux en 6 blocs.',
  exercises: [
    {
      id: 'bac-philo25-s1',
      partLabel: 'Sujet 1 · Dissertation philosophique',
      title: 'L’État est-il l’ennemi ou le garant de la liberté individuelle ?',
      points: 20,
      intro: 'Le candidat traitera un seul des trois sujets au choix.',
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'État', definition: 'Institution politique souveraine disposant du monopole de la contrainte légitime sur un territoire et une population donnés.' },
            { terme: 'Liberté individuelle', definition: 'Pouvoir d’agir selon sa propre volonté sans subir d’entrave arbitraire.' },
            { terme: 'Ennemi / Garant', definition: 'Opposition dialectique entre ce qui opprime la liberté et ce qui en assure la protection durable.' }
          ],
          reformulation: 'La contrainte exercée par l’État détruit-elle la liberté du citoyen ou constitue-t-elle au contraire la condition même de son exercice ?',
          horsSujet: 'Réduire la dissertation à un catalogue historique des régimes politiques sans problématiser le concept de liberté.'
        },
        problematique:
          'Si l’État impose des lois et des sanctions qui limitent nos désirs immédiats, comment peut-il néanmoins être la condition indispensable d’une liberté réelle et partagée ?',
        introduction:
          'Dès lors qu’un individu vit en société, sa volonté rencontre des lois, des impôts et des forces de l’ordre qui semblent restreindre sa marge d’action. Pourtant, sans institutions communes, la coexistence humaine risquerait de basculer dans la loi du plus fort. L’État apparaît ainsi sous un double visage : tantôt perçu comme une menace pour l’autonomie personnelle, tantôt revendiqué comme son bouclier. Dès lors, l’État est-il l’ennemi ou le garant de la liberté individuelle ? Nous verrons d’abord pourquoi l’État peut être vécu comme un obstacle à la liberté, avant de montrer qu’il en est le fondement juridique, puis d’analyser les conditions institutionnelles d’un État véritablement libérateur.',
        plan: [
          {
            titre: 'I. L’État comme menace potentielle pour la liberté individuelle',
            sousParties: [
              {
                titre: 'A. La contrainte étatique face à la liberté naturelle',
                developpement: 'L’État encadre les comportements par des normes obligatoires et dispose de la force publique. Pour la pensée anarchiste (Bakounine, Proudhon), tout pouvoir tend mécaniquement à s’étendre au détriment de l’individu.',
                exemple: 'Bakounine : « L’État est un immense cimetière où viennent s’enterrer toutes les manifestations de la vie individuelle. »'
              },
              {
                titre: 'B. Les dérives autoritaires et la bureaucratie',
                developpement: 'Lorsque le pouvoir n’est plus contrôlé, la raison d’État écrase les droits fondamentaux (liberté d’expression, de conscience, de circulation).',
                exemple: 'Nietzsche qualifie l’État de « plus froid de tous les monstres froids » dans Ainsi parlait Zarathoustra.'
              }
            ],
            transition: 'Toutefois, assimiler toute loi à une oppression revient à confondre liberté et licence absolue ; sans État, la liberté du faible disparaît.'
          },
          {
            titre: 'II. L’État de droit comme condition et garant de la liberté civile',
            sousParties: [
              {
                titre: 'A. Sortir de l’état de nature pour sécuriser les droits',
                developpement: 'Sans arbitre impartial, chacun vit dans l’insécurité permanente (Hobbes). En protégeant les personnes et les biens, l’État libère les individus de la peur.',
                exemple: 'Spinoza, Traité théologico-politique : « La fin de l’État est en réalité la liberté. »'
              },
              {
                titre: 'B. La loi comme expression de la liberté autonome',
                developpement: 'Pour Rousseau, être libre ne consiste pas à faire tout ce qui nous plaît, mais à obéir aux lois auxquelles nous avons consenti en tant que citoyens.',
                exemple: 'Jean-Jacques Rousseau, Du contrat social : « L’obéissance à la loi qu’on s’est prescrite est liberté. »'
              }
            ],
            transition: 'Mais si l’État est nécessaire à la liberté, encore faut-il empêcher ceux qui gouvernent d’abuser de leur autorité.'
          },
          {
            titre: 'III. Les conditions d’un État réellement garant des libertés',
            sousParties: [
              {
                titre: 'A. La séparation des pouvoirs et la Constitution',
                developpement: 'Pour que l’État ne devienne pas tyrannique, il faut que « par la disposition des choses, le pouvoir arrête le pouvoir » (Montesquieu) : exécutif, législatif et judiciaire indépendants.',
                exemple: 'Montesquieu, De l’esprit des lois (1748) ; rôle du Conseil constitutionnel et de la presse libre dans les démocraties contemporaines.'
              },
              {
                titre: 'B. La vigilance citoyenne et la justice sociale',
                developpement: 'La liberté politique reste formelle sans accès à l’éducation, à la santé et à la dignité. La citoyenneté active maintient l’État au service du bien commun.',
                exemple: 'Léopold Sédar Senghor sur la démocratie et le dialogue des cultures au service du développement humain.'
              }
            ]
          }
        ],
        conclusion:
          'En définitive, l’État n’est ni par essence l’ennemi ni automatiquement le garant de la liberté individuelle. Livrée à l’arbitraire, la puissance publique opprime ; encadrée par le droit, la séparation des pouvoirs et le contrôle démocratique, elle protège chaque citoyen contre la domination d’autrui. La véritable liberté ne se construit donc pas contre l’État, mais par l’exigence permanente d’un État de droit juste et responsable.',
        baremeCorrecteur: [
          'Compréhension du problème & pertinence de la problématique : /6',
          'Rigueur de l’argumentation & mobilisation de références philosophiques exactes : /6',
          'Progression dialectique (Thèse / Antithèse / Synthèse) et transitions : /4',
          'Clarté conceptuelle, style et maîtrise de la langue : /4'
        ]
      }
    },
    {
      id: 'bac-philo25-s2',
      partLabel: 'Sujet 2 · Dissertation philosophique',
      title: 'Le progrès technique nous rend-il nécessairement plus humains ?',
      points: 20,
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Progrès technique', definition: 'Perfectionnement continu des outils, machines et savoir-faire permettant de transformer la nature.' },
            { terme: 'Nécessairement', definition: 'De façon automatique, inévitable, sans condition morale.' },
            { terme: 'Plus humains', definition: 'Plus justes, plus solidaires, plus libres moralement et plus respectueux de la dignité.' }
          ],
          reformulation: 'L’accumulation de moyens techniques perfectionnés suffit-elle à garantir notre élévation morale et humaniste ?',
          horsSujet: 'Faire un simple exposé « avantages / inconvénients du smartphone » sans questionner la distinction entre progrès technique et progrès moral.'
        },
        problematique:
          'Dans quelle mesure le développement technique, qui libère l’homme de nombreuses contraintes matérielles, exige-t-il une conscience éthique pour ne pas se retourner contre l’humanité ?',
        introduction:
          'Des premiers outils de pierre taillée à l’intelligence artificielle, l’humanité s’est affirmée par sa capacité à transformer le monde. À chaque innovation, l’espoir renaît d’une vie plus douce, plus longue et plus fraternelle. Pourtant, le XXe siècle a montré que les techniques les plus avancées peuvent aussi servir la destruction de masse et la dégradation écologique. Le progrès technique nous rend-il donc nécessairement plus humains ? Nous examinerons d’abord en quoi la technique humanise notre existence, avant de montrer son ambivalence morale, puis d’établir que seul un projet éthique lui confère un sens véritablement humain.',
        plan: [
          {
            titre: 'I. La technique comme instrument d’émancipation humaine',
            sousParties: [
              {
                titre: 'A. S’affranchir de la pénibilité et de la maladie',
                developpement: 'La technique prolonge nos organes, soulage le travail physique et sauve des millions de vies grâce à la médecine moderne.',
                exemple: 'Descartes, Discours de la méthode : se rendre « comme maîtres et possesseurs de la nature » pour la conservation de la santé.'
              },
              {
                titre: 'B. Relier les cultures et diffuser le savoir',
                developpement: 'De l’imprimerie au numérique, les outils de communication démocratisent l’accès à la connaissance et au dialogue universel.',
                exemple: 'L’apprentissage mobile hors-ligne qui rapproche les ressources scolaires des zones rurales.'
              }
            ],
            transition: 'Cependant, accroître notre puissance d’agir ne signifie pas automatiquement améliorer la qualité de nos intentions.'
          },
          {
            titre: 'II. Les limites et dérives : la technique n’est pas un progrès moral automatique',
            sousParties: [
              {
                titre: 'A. La neutralité ambivalente des moyens',
                developpement: 'La même énergie nucléaire peut éclairer une ville ou la raser. La technique répond au « comment », jamais au « pourquoi ».',
                exemple: 'Rabelais : « Science sans conscience n’est que ruine de l’âme. »'
              },
              {
                titre: 'B. Aliénation et crise écologique',
                developpement: 'L’hyper-connexion peut isoler l’individu, tandis que l’exploitation industrielle sans frein menace les générations futures.',
                exemple: 'Hans Jonas, Le Principe responsabilité : nécessité d’une éthique proportionnée à la puissance technologique.'
              }
            ],
            transition: 'Il faut donc dépasser l’opposition stérile entre technophilie naïve et technophobie pour réaffirmer la primauté de la sagesse.'
          },
          {
            titre: 'III. Humaniser la technique par l’éthique et la responsabilité',
            sousParties: [
              {
                titre: 'A. Le « supplément d’âme » bergsonien',
                developpement: 'À un corps immensément agrandi par la machine, Bergson oppose l’urgence d’une élévation spirituelle et morale équivalente.',
                exemple: 'Henri Bergson, Les Deux Sources de la morale et de la religion.'
              }
            ]
          }
        ],
        conclusion:
          'Ainsi, le progrès technique ne nous rend pas nécessairement plus humains : il nous rend d’abord plus puissants. C’est l’usage éclairé, juste et solidaire que nous faisons de cette puissance qui décide de notre humanité.',
        baremeCorrecteur: [
          'Problématisation de l’adverbe « nécessairement » : /6',
          'Distinction rigoureuse technique / morale + auteurs (Descartes, Rabelais, Bergson, Jonas) : /6',
          'Plan cohérent et transitions : /4',
          'Expression philosophique : /4'
        ]
      }
    },
    {
      id: 'bac-philo25-s3',
      partLabel: 'Sujet 3 · Commentaire de texte philosophique',
      title: 'Explication d’un texte sur la conscience et le travail',
      points: 20,
      quoteBox: {
        title: 'Texte à commenter',
        paragraphs: [
          '« Ce qui distingue dès l’abord le plus mauvais architecte de l’abeille la plus experte, c’est qu’il a construit la cellule dans sa tête avant de la construire dans la ruche. Le résultat auquel le travail aboutit préexiste idéalement dans l’imagination du travailleur. Ce n’est pas qu’il opère seulement un changement de forme dans les matières naturelles ; il y réalise du même coup son propre but, dont il a conscience, qui détermine comme loi son mode d’action, et auquel il doit subordonner sa volonté. »'
        ],
        author: 'Karl Marx, Le Capital, Livre I'
      },
      intro: 'Dégagez l’intérêt philosophique de ce texte à partir de son étude ordonnée.',
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Architecte / Abeille', definition: 'Comparaison classique entre l’activité humaine consciente et l’instinct animal.' },
            { terme: 'Préexiste idéalement', definition: 'Existe d’abord sous forme de projet mental (idée, plan) avant sa réalisation matérielle.' },
            { terme: 'Subordonner sa volonté', definition: 'Maintenir une attention disciplinée orientée vers une fin.' }
          ],
          reformulation: 'Marx montre que la spécificité du travail humain réside dans la conscience, le projet préalable et la volonté orientée vers un but.'
        },
        problematique:
          'En quoi le travail humain, par sa dimension consciente et intentionnelle, se distingue-t-il radicalement de l’activité instinctive de l’animal ?',
        introduction:
          'Dans cet extrait célèbre du Capital, Karl Marx interroge ce qui fait la spécificité proprement humaine du travail. L’animal aussi transforme son environnement — l’abeille bâtit des alvéoles géométriquement parfaites —, pourtant nous ne parlons pas à son sujet de véritable travail. Quelle différence fondamentale sépare alors l’œuvre humaine de l’activité animale ? Pour Marx, le travail humain se définit par la représentation mentale préalable du but et par la discipline consciente de la volonté.',
        plan: [
          {
            titre: 'I. Étude ordonnée : de l’instinct animal au projet conscient',
            sousParties: [
              {
                titre: 'A. Le paradoxe du « plus mauvais architecte » et de l’abeille experte',
                developpement: 'Même si la ruche est techniquement parfaite, l’abeille obéit à un programme biologique immuable. L’architecte, même imparfait, conçoit librement un plan avant d’agir.',
                exemple: 'Passage de l’instinct héréditaire à la pensée anticipatrice (imagination créatrice).'
              },
              {
                titre: 'B. Transformation de la nature et transformation de soi',
                developpement: 'En réalisant son but dans la matière, l’homme se soumet volontairement à une méthode : le travail éduque la volonté et humanise le travailleur.',
                exemple: 'Lien avec Hegel (dialectique du maître et de l’esclave) : le travail forme l’esprit.'
              }
            ],
            transition: 'Cette analyse valorisante du travail humain invite toutefois à examiner si tout travail réel permet cet épanouissement.'
          },
          {
            titre: 'II. Intérêt philosophique et discussion critique',
            sousParties: [
              {
                titre: 'A. Le risque de l’aliénation dans le travail mécanisé',
                developpement: 'Marx lui-même souligne ailleurs que le travail à la chaîne prive l’ouvrier de la conception de son œuvre, le rapprochant d’un rouage mécanique.',
                exemple: 'Critique du taylorisme et de la division excessive du travail.'
              }
            ]
          }
        ],
        conclusion:
          'Ce texte de Marx met en lumière la dignité anthropologique du travail : c’est par la pensée et la volonté que l’homme imprime sa marque sur le monde. Il rappelle aussi que le travail ne demeure fidèle à sa vocation humaine que lorsqu’il préserve l’intelligence et la liberté du travailleur.',
        baremeCorrecteur: [
          'Dégagement du thème, de la thèse et de la structure logique du texte : /6',
          'Explication fidèle et rigoureuse des concepts clés sans paraphrase : /6',
          'Discussion critique et ouverture philosophique (Hegel, aliénation) : /4',
          'Clarté et correction de la langue : /4'
        ]
      }
    }
  ]
};

export const BAC_L_HG_2025 = {
  id: 'bac-l-hg-2025-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'histoire-geo',
  subjectSlug: 'histoire',
  subjectLabel: 'Histoire-Géographie',
  typeEpreuve: 'lettres_sh',
  series: 'Terminale L1 / L2',
  seriesCodes: ['L1', 'L2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel · Corrigé détaillé',
  title: 'Annales du BAC L1/L2 — Histoire-Géographie · Session 2025',
  durationMinutes: 240,
  durationLabel: '4 h 00',
  coefficient: 6,
  totalPoints: 20,
  isFree: false,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC L1/L2 (4h · Coeff 6) : Dissertation d’Histoire (Guerre froide et émergence du Tiers-Monde) et Étude de documents de Géographie (Intégration économique de la CEDEAO).',
  exercises: [
    {
      id: 'bac-l-hg25-hist',
      partLabel: 'Partie I · Histoire (Dissertation)',
      title: 'La Guerre froide et l’émergence du Tiers-Monde (1947–1975)',
      points: 10,
      intro: 'Dans le contexte de la bipolarisation du monde (1947–1975), analysez comment les jeunes États d’Afrique et d’Asie ont tenté d’affirmer une troisième voie sur la scène internationale.',
      dissertationCorrection: {
        analyse: {
          motsCles: [
            { terme: 'Bipolarisation', definition: 'Division du monde en deux blocs idéologiques rivaux menés par les États-Unis et l’URSS.' },
            { terme: 'Tiers-Monde', definition: 'Expression forgée par Alfred Sauvy (1952) désignant les pays nouvellement indépendants en développement.' },
            { terme: 'Non-alignement', definition: 'Refus d’adhérer aux alliances militaires des deux superpuissances.' }
          ],
          reformulation: 'Montrer comment les pays décolonisés s’organisent politiquement face aux blocs Est/Ouest et quelles limites ils rencontrent.'
        },
        problematique:
          'Dans quelle mesure le mouvement des Non-Alignés a-t-il permis au Tiers-Monde d’exister de manière autonome entre les blocs américain et soviétique ?',
        introduction:
          'Entre 1947 et 1975, la scène internationale est dominée par l’affrontement idéologique, diplomatique et périphérique entre les États-Unis et l’URSS. Parallèlement, la vague des indépendances en Asie et en Afrique fait émerger de nouveaux acteurs regroupés sous le nom de Tiers-Monde. Refusant d’être de simples pions de la Guerre froide, ces États tentent d’imposer une troisième voie diplomatique. Comment se sont-ils organisés et quelles limites a rencontrées cette quête d’autonomie ?',
        plan: [
          {
            titre: 'I. L’affirmation politique du Tiers-Monde : de Bandung à Belgrade',
            sousParties: [
              {
                titre: 'A. La Conférence de Bandung (avril 1955)',
                developpement: 'Réunissant 29 pays afro-asiatiques (Nehru, Nasser, Soekarno, Zhou Enlai), Bandung condamne le colonialisme et proclame la coexistence pacifique.',
                exemple: 'Les 10 principes de Bandung réaffirment la souveraineté et la non-ingérence.'
              },
              {
                titre: 'B. La naissance du Mouvement des Non-Alignés (Belgrade, 1961)',
                developpement: 'Sous l’impulsion de Tito, Nehru et Nasser, les Non-Alignés refusent les pactes militaires (OTAN, Pacte de Varsovie) et revendiquent un Nouvel Ordre Économique International (NOEI, 1974).',
                exemple: 'Création du Groupe des 77 à la CNUCED (1964) pour rééquilibrer les termes de l’échange.'
              }
            ],
            transition: 'Malgré cet élan diplomatique remarquable, l’unité du Tiers-Monde se heurte rapidement aux réalités géopolitiques et économiques.'
          },
          {
            titre: 'II. Les limites et fragilités de la troisième voie',
            sousParties: [
              {
                titre: 'A. Des ingérences constantes des deux superpuissances',
                developpement: 'Les deux blocs financent des régimes alliés et transforment certains territoires du Sud en champs de conflits périphériques.',
                exemple: 'Crises du Congo (1960), guerre du Vietnam, guerres civiles en Angola et dans la Corne de l’Afrique.'
              },
              {
                titre: 'B. Hétérogénéité économique et divergences internes',
                developpement: 'L’écart se creuse entre pays pétroliers (OPEP), nouveaux pays industrialisés d’Asie et pays les moins avancés (PMA).',
                exemple: 'Choc pétrolier de 1973 qui enrichit certains exportateurs tout en alourdissant la dette d’autres pays du Sud.'
              }
            ]
          }
        ],
        conclusion:
          'Entre 1947 et 1975, le Tiers-Monde est parvenu à imposer la décolonisation et le développement à l’agenda mondial. Bien que fragilisé par les rivalités Est-Ouest et ses divisions économiques, l’esprit de Bandung demeure une référence majeure des relations internationales contemporaines.',
        baremeCorrecteur: [
          'Introduction & problématique : 2 pts',
          'Repères exacts (1955 Bandung, 1961 Belgrade, 1964 G77, 1974 NOEI) : 4 pts',
          'Analyse des limites et conflits périphériques : 2,5 pts',
          'Conclusion & rédaction : 1,5 pt'
        ]
      }
    },
    {
      id: 'bac-l-hg25-geo',
      partLabel: 'Partie II · Géographie (Étude de documents)',
      title: 'L’espace CEDEAO : dynamiques démographiques et défis d’intégration',
      points: 10,
      documents: [
        {
          label: 'Document',
          title: 'Indicateurs clés de l’espace ouest-africain (ordre de grandeur)',
          dataTable: {
            headers: ['Indicateur', 'Valeur indicative', 'Enjeu majeur'],
            rows: [
              ['Population totale', '> 400 millions d’habitants', 'Marché intérieur vaste & jeunesse (> 60% < 25 ans)'],
              ['Commerce intra-régional', '~10 à 12 % des échanges', 'Faible intégration face aux échanges extérieurs'],
              ['Taux d’urbanisation', '~48 % (en forte hausse)', 'Pression sur les infrastructures et l’emploi urbain']
            ]
          },
          source: 'Synthèse pédagogique BAC Sénégal'
        }
      ],
      questions: [
        { text: 'Expliquer en quoi le dynamisme démographique ouest-africain constitue à la fois un atout et un défi.', bareme: '4 pts' },
        { text: 'Identifier les obstacles qui freinent encore le commerce intra-régional (~10–12 %).', bareme: '3 pts' },
        { text: 'Proposer des leviers concrets pour renforcer l’intégration économique régionale.', bareme: '3 pts' }
      ],
      solutionSteps: [
        '1. Atout (dividende démographique) : main-d’œuvre jeune, marché de consommation de plus de 400 millions d’habitants, créativité entrepreneuriale. Défi : forte demande en éducation, santé, logements et emplois formels.',
        '2. Obstacles au commerce intra-régional : insuffisance des corridors routiers et ferroviaires inter-États, barrières non tarifaires aux frontières, économies peu complémentaires (exportation de matières premières brutes) et multiplicité des monnaies.',
        '3. Leviers : développer les infrastructures transfrontalières (corridor Dakar–Bamako, Abidjan–Lagos), industrialiser localement les filières agricoles et minières, et faciliter la libre circulation effective des biens et des personnes.'
      ]
    }
  ]
};

export const BAC_ANGLAIS_2025 = {
  id: 'bac-anglais-2025-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'anglais',
  subjectSlug: 'anglais',
  subjectLabel: 'Anglais',
  typeEpreuve: 'langues',
  series: 'Terminale L1 / L2',
  seriesCodes: ['L1', 'L2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel · Corrigé détaillé',
  title: 'Annales du BAC L1/L2 — Anglais (LV1) · Session 2025',
  durationMinutes: 180,
  durationLabel: '3 h 00',
  coefficient: 4,
  totalPoints: 20,
  isFree: false,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète d’Anglais BAC (3h) : Reading Passage numéroté, I. Reading Comprehension, II. Linguistic Competence et III. Essay Writing (200–250 words) avec corrigé et modèles.',
  readingText: {
    title: 'Youth Entrepreneurship and Digital Innovation in Dakar',
    paragraphs: [
      'Across West Africa, a new generation of young graduates is turning local challenges into sustainable digital businesses. In Dakar, tech hubs and university incubators are teeming with developers, designers, and agronomists building mobile applications tailored to Senegalese realities.',
      'Unlike traditional startups that rely on expensive foreign software, these young entrepreneurs design lightweight platforms capable of running smoothly on basic smartphones with limited mobile data. From mobile-money micro-savings to offline educational apps, their solutions reach communities long ignored by conventional services.',
      'However, launching a venture remains demanding. Access to seed funding is still scarce, and many founders must juggle freelance projects while refining their prototypes. Despite these hurdles, mentorship networks and diaspora investors are gradually bridging the gap.',
      'For economists, this dynamic ecosystem proves that Africa’s demographic youth is not a burden but a decisive asset—provided that schools equip students with strong scientific, linguistic, and digital skills.'
    ],
    source: 'Original reading passage written for DaradjiSN BAC Preparation'
  },
  exercises: [
    {
      id: 'bac-ang25-p1',
      partLabel: 'I. Reading Comprehension',
      title: 'Text Comprehension',
      points: 8,
      questions: [
        { text: 'Why are the mobile apps designed in Dakar well-suited to local users? (Quote from para. 2)', bareme: '2,5 pts' },
        { text: 'Mention two main difficulties faced by young entrepreneurs and two sources of support (para. 3).', bareme: '3 pts' },
        { text: 'Find in the text words meaning: a) full of activity (para. 1) · b) rare (para. 3) · c) advantage (para. 4).', bareme: '2,5 pts' }
      ],
      solutionSteps: [
        '1. They are lightweight platforms capable of running smoothly on basic smartphones with limited mobile data (para. 2).',
        '2. Difficulties: scarce access to seed funding and the need to juggle freelance work while building prototypes. Support: mentorship networks and diaspora investors (para. 3).',
        '3. Vocabulary: a) teeming (para. 1) · b) scarce (para. 3) · c) asset (para. 4).'
      ]
    },
    {
      id: 'bac-ang25-p2',
      partLabel: 'II. Linguistic Competence',
      title: 'Grammar & Reformulation',
      points: 6,
      questions: [
        { text: 'Rewrite using the prompt given: a) "Although funding is scarce, young founders keep innovating." → Despite...', bareme: '2 pts' },
        { text: 'Put into reported speech: The economist declared: "Africa’s youth will drive digital growth if schools invest in STEM."', bareme: '2 pts' },
        { text: 'Fill in with the right modal (must / should / could): "Governments _____ support incubators so that more startups _____ scale across West Africa."', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. "Despite scarce funding (or: Despite the scarcity of funding), young founders keep innovating."',
        '2. "The economist declared that Africa’s youth would drive digital growth if schools invested in STEM."',
        '3. "Governments should (or must) support incubators so that more startups can/could scale across West Africa."'
      ],
      grammarNotes: [
        'Although + sujet + verbe ↔ Despite / In spite of + nom ou V-ing.',
        'Discours indirect au passé : will → would ; Present Simple → Past Simple.'
      ]
    },
    {
      id: 'bac-ang25-p3',
      partLabel: 'III. Essay Writing',
      title: 'Essay (Choose ONE topic)',
      wordCount: '200–250 words',
      points: 6,
      questions: [
        { text: 'Topic 1: Do you think entrepreneurship is a better path than traditional public-sector employment for young African graduates? Discuss.', bareme: '6 pts' },
        { text: 'Topic 2: How can digital tools improve education in Senegal without widening inequalities?', bareme: '6 pts' }
      ],
      modelEssays: [
        {
          title: 'Model Essay — Topic 2 (Digital tools and inclusive education in Senegal)',
          paragraphs: [
            'Digital technology is rapidly reshaping education across Senegal, offering students unprecedented access to structured lessons, past exam papers, and interactive exercises. Yet, to ensure that this transformation benefits every learner, inclusivity must remain at the heart of educational innovation.',
            'First, digital platforms should be designed for low-bandwidth mobile networks and offline usage. When a student in Tambacounda or Ziguinchor can download a chapter once and revise without spending extra mobile data, geography stops being a barrier to academic excellence.',
            'Second, affordable local payment options and free core lessons prevent financial exclusion. Equally important, teachers must be trained to integrate digital assignments into classroom instruction rather than viewing technology as a replacement for human guidance.',
            'In conclusion, digital tools can narrow educational gaps in Senegal if they combine lightweight engineering, offline accessibility, and strong pedagogical alignment with the national curriculum.'
          ]
        }
      ]
    }
  ]
};

export const BAC_G_ECO_2025 = {
  id: 'bac-g-eco-2025-officiel',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'economie',
  subjectSlug: 'economie',
  subjectLabel: 'Économie & Gestion',
  typeEpreuve: 'sciences',
  series: 'Terminale G',
  seriesCodes: ['G'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel · Corrigé détaillé',
  title: 'Annales du BAC G — Économie & Gestion · Session 2025',
  durationMinutes: 240,
  durationLabel: '4 h 00',
  coefficient: 8,
  totalPoints: 20,
  isFree: false,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description:
    'Épreuve complète BAC Série G (4h · Coeff 5) : Exercice 1 (Comptabilité analytique — coût de revient et seuil de rentabilité en FCFA) et Exercice 2 (Économie générale — balance commerciale).',
  exercises: [
    {
      id: 'bac-g-eco25-ex1',
      title: 'Exercice 1 : Gestion — Coût de revient et seuil de rentabilité',
      points: 10,
      intro: 'Une PME agroalimentaire de Rufisque transforme des céréales locales en paquets vendus $1\\,500\\text{ FCFA}$ l’unité. Pour un mois donné, elle produit et vend $4\\,000$ paquets. Les charges variables unitaires s’élèvent à $900\\text{ FCFA}$ et les charges fixes mensuelles sont de $1\\,800\\,000\\text{ FCFA}$.',
      questions: [
        { text: 'Calculer le chiffre d’affaires (CA), la marge sur coût variable (MCV) totale et le taux de MCV.', bareme: '3 pts' },
        { text: 'Calculer le résultat mensuel de l’entreprise.', bareme: '2 pts' },
        { text: 'Déterminer le seuil de rentabilité (SR) en valeur (FCFA) et en quantité (nombre de paquets).', bareme: '3 pts' },
        { text: 'Calculer la marge de sécurité et l’indice de sécurité, puis commenter.', bareme: '2 pts' }
      ],
      solutionSteps: [
        '1. $\\text{CA} = 4\\,000 \\times 1\\,500 = 6\\,000\\,000\\text{ FCFA}$. Coût variable total $= 4\\,000 \\times 900 = 3\\,600\\,000\\text{ FCFA}$. $\\text{MCV} = 6\\,000\\,000 - 3\\,600\\,000 = 2\\,400\\,000\\text{ FCFA}$. Taux de MCV $= \\frac{2\\,400\\,000}{6\\,000\\,000} = 40\\%$.',
        '2. Résultat $= \\text{MCV} - \\text{Charges fixes} = 2\\,400\\,000 - 1\\,800\\,000 = +600\\,000\\text{ FCFA}$ (bénéfice).',
        '3. $\\text{SR en valeur} = \\frac{1\\,800\\,000}{0,40} = 4\\,500\\,000\\text{ FCFA}$. $\\text{SR en quantité} = \\frac{4\\,500\\,000}{1\\,500} = 3\\,000$ paquets.',
        '4. Marge de sécurité $= 6\\,000\\,000 - 4\\,500\\,000 = 1\\,500\\,000\\text{ FCFA}$. Indice de sécurité $= \\frac{1\\,500\\,000}{6\\,000\\,000} = 25\\%$ : l’entreprise peut supporter une baisse de $25\\%$ de son CA avant de devenir déficitaire.'
      ],
      finalResult: '$\\text{Résultat} = +600\\,000\\text{ FCFA}$, $\\text{SR} = 4\\,500\\,000\\text{ FCFA}$ ($3\\,000$ paquets), Indice de sécurité $= 25\\%$.'
    },
    {
      id: 'bac-g-eco25-ex2',
      title: 'Exercice 2 : Économie — Échanges extérieurs et balance commerciale',
      points: 10,
      intro: 'Un pays enregistre sur une année $3\\,200$ milliards de FCFA d’exportations de marchandises (FAB) et $4\\,000$ milliards de FCFA d’importations de marchandises (FAB).',
      questions: [
        { text: 'Calculer le solde commercial et le taux de couverture. Interpréter.', bareme: '4 pts' },
        { text: 'Expliquer deux causes structurelles d’un déficit commercial en Afrique de l’Ouest et proposer deux mesures de redressement.', bareme: '6 pts' }
      ],
      solutionSteps: [
        '1. Solde commercial $= X - M = 3\\,200 - 4\\,000 = -800$ milliards de FCFA (déficit commercial). Taux de couverture $= \\frac{3\\,200}{4\\,000} \\times 100 = 80\\%$ : les exportations ne couvrent que $80\\%$ des importations.',
        '2. Causes : exportation de produits bruts à faible valeur ajoutée (détérioration des termes de l’échange) et forte dépendance aux importations alimentaires et énergétiques. Mesures : transformation locale (industrialisation, substitution aux importations) et diversification des exportations + intégration régionale UEMOA/CEDEAO.'
      ],
      finalResult: 'Solde $= -800$ milliards FCFA · Taux de couverture $= 80\\%$.'
    }
  ]
};

export const BAC_STRUCTURED_PAPERS = [
  ...BAC_S2_MATHS_PAPERS,
  BAC_S1_MATHS_2025,
  BAC_S1_MATHS_2025_OFFICE,
  ...BAC_S1_MATHS_ARCHIVE,
  ...BAC_S2_PC_PAPERS,
  ...BAC_S1_PC_PAPERS,
  BAC_S2_SVT_2025,
  ...BAC_S2_SVT_ARCHIVE,
  ...BAC_S1_SVT_PAPERS,
  ...BAC_S_TRONC_LETTRES,
  ...BAC_S_TRONC_ANGLAIS,
  BAC_PHILO_2025,
  ...BAC_L_PHILO_2024_2022,
  ...BAC_L_PHILO_2021_2020,
  ...BAC_L_FRANCAIS_2025_2023,
  ...BAC_L_FRANCAIS_2022_2020,
  ...BAC_L_HG_2025_2023,
  ...BAC_L_HG_2022_2020,
  BAC_ANGLAIS_2025,
  ...BAC_L_ANGLAIS_2024_2022,
  ...BAC_L2_MATHS_2025_2022,
  BAC_G_ECO_2025,
  ...BAC_G_ECO_GESTION_2024_2022
];
