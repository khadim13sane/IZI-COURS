/**
 * Annales complètes BAC Terminale L1 & L2 — Philosophie (Sessions 2021, 2020 · Sénégal)
 * Format : lettres_sh | Durée : 4 h 00 | Coef : 6 | 2 Dissertations + 1 Commentaire de texte philosophique
 * Corrigés 100 % originaux rédigés en 6 blocs pour DaradjiSN.
 */

const makeLPhilo = (year, description, exercises) => ({
  id: `bac-l-philo-${year}-officiel`,
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'philosophie',
  subjectSlug: 'philosophie',
  subjectLabel: 'Philosophie',
  typeEpreuve: 'lettres_sh',
  series: 'Terminale L1 / L2',
  seriesCodes: ['L1', 'L2'],
  sessionLabel: 'Session normale · 1er groupe',
  year,
  coefficient: 6,
  durationMinutes: 240,
  durationLabel: '4 h 00',
  totalPoints: 20,
  isFree: false,
  statusLabel: 'Sujet + Corrigé détaillé',
  title: `Annales du BAC L1/L2 — Philosophie · Session ${year}`,
  sourceNotice: 'Sujet officiel — Direction des Examens et Concours (DEXCO / Office du Baccalauréat du Sénégal)',
  description,
  exercises
});

export const BAC_L_PHILO_2021_2020 = [
  makeLPhilo(
    2021,
    'Épreuve complète BAC L1/L2 Philosophie 2021 (4h · Coef 6) : Passions & Liberté, Travail & Contrainte, Commentaire de Spinoza.',
    [
      {
        id: 'bac-l-ph21-s1',
        partLabel: 'Sujet 1 · Dissertation philosophique',
        title: 'Faut-il renoncer à ses passions pour être libre ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Passion', definition: 'Affect intense et durable qui tend à dominer la raison (du latin pati, subir).' }, { terme: 'Liberté', definition: 'Maîtrise de soi et capacité d’agir selon des raisons choisies.' }], reformulation: 'Les passions sont-elles toujours un esclavage ou peuvent-elles nourrir de grandes actions ?' },
          problematique: 'Doit-on étouffer toute passion au nom de la raison ou apprendre à l’orienter vers des fins élevées ?',
          introduction: 'Étymologiquement, la passion désigne ce que l’âme subit. Colère, jalousie ou avidité semblent aveugler le jugement et asservir l’homme. Faut-il pour autant éteindre toute passion pour devenir libre ?',
          plan: [
            { titre: 'I. La passion comme menace pour la liberté', sousParties: [{ titre: 'A. L’idéal stoïcien de maîtrise de soi', developpement: 'Épictète et Marc Aurèle invitent à se détacher des passions tristes qui nous rendent dépendants de ce qui ne dépend pas de nous.', exemple: 'Kant compare la passion à une maladie de l’âme.' }], transition: 'Mais une vie totalement dépourvue d’élan affectif risquerait l’indifférence et l’immobilisme.' },
            { titre: 'II. La passion éclairée, moteur des grandes œuvres', sousParties: [{ titre: 'A. « Rien de grand ne s’est accompli dans le monde sans passion » (Hegel)', developpement: 'La passion de la justice, du savoir ou de l’art donne l’énergie nécessaire pour surmonter les obstacles ; Descartes invite à la générosité plutôt qu’à la suppression des passions.', exemple: 'Hegel, La Raison dans l’Histoire ; Descartes, Les Passions de l’âme.' }] }
          ],
          conclusion: 'Être libre ne consiste pas à supprimer toute passion, mais à éduquer ses désirs afin qu’ils servent la raison et la dignité.',
          baremeCorrecteur: ['Problématique : /6', 'Auteurs (Épictète, Kant, Hegel, Descartes) : /6', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-ph21-s2',
        partLabel: 'Sujet 2 · Dissertation philosophique',
        title: 'Le travail n’est-il qu’une contrainte ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Travail', definition: 'Activité consciente transformant la nature pour produire des biens ou des services.' }, { terme: 'Contrainte', definition: 'Obligation pénible imposée par la nécessité vitale.' }], reformulation: 'Le travail est-il uniquement une peine subie ou aussi un facteur d’épanouissement et de libération ?' },
          problematique: 'Comment une activité née de la nécessité matérielle peut-elle devenir source de dignité, de lien social et d’accomplissement ?',
          introduction: 'Souvent associé à la fatigue et à l’étymologie du tripalium (instrument de torture), le travail apparaît d’abord comme une nécessité contraignante. Peut-on toutefois le réduire à cette seule dimension ?',
          plan: [
            { titre: 'I. Le travail comme nécessité pénible et risque d’aliénation', sousParties: [{ titre: 'A. Effort physique et travail aliéné', developpement: 'L’homme travaille d’abord pour survivre ; Marx montre comment le travail mécanisé et exploité peut déshumaniser l’ouvrier.', exemple: 'Marx, Manuscrits de 1844.' }], transition: 'Pourtant, le chômage prolongé montre combien le travail est vital pour l’estime de soi.' },
            { titre: 'II. Le travail comme libération et réalisation de soi', sousParties: [{ titre: 'A. Former l’esprit et tisser le lien social', developpement: 'Hegel montre que l’homme se reconnaît dans l’œuvre qu’il crée ; le travail assure l’autonomie financière et l’utilité sociale.', exemple: 'Voltaire : « Le travail éloigne de nous trois grands maux : l’ennui, le vice et le besoin. »' }] }
          ],
          conclusion: 'Le travail comporte une part inévitable de contrainte, mais dans des conditions justes et dignes, il demeure l’un des principaux chemins de la liberté humaine.',
          baremeCorrecteur: ['Problématique : /6', 'Auteurs (Marx, Hegel, Voltaire) : /6', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-ph21-s3',
        partLabel: 'Sujet 3 · Commentaire de texte philosophique',
        title: 'Commentaire — Baruch Spinoza, Traité théologico-politique',
        points: 20,
        quoteBox: {
          title: 'Texte à commenter',
          paragraphs: [
            '« La fin de l’État n’est pas de faire passer les hommes de la condition d’êtres raisonnables à celle de bêtes brutes ou d’automates, mais au contraire il est institué pour que leur âme et leur corps s’acquittent en sûreté de toutes leurs fonctions, pour qu’eux-mêmes usent d’une raison libre. [...] La fin de l’État est donc en réalité la liberté. »'
          ],
          author: 'Baruch Spinoza, Traité théologico-politique, chap. XX (1670)'
        },
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Fin de l’État', definition: 'Finalité légitime de l’institution politique.' }, { terme: 'Automates', definition: 'Sujets réduits à une obéissance aveugle et mécanique.' }], reformulation: 'La vraie mission de l’État est de garantir la sécurité afin que chacun pense librement.' },
          problematique: 'En quoi un État juste doit-il protéger la liberté de pensée au lieu de chercher à contrôler les esprits ?',
          introduction: 'Dans ce texte fondateur de la philosophie politique moderne, Spinoza définit la finalité ultime de l’État : non la domination des consciences, mais la liberté.',
          plan: [
            { titre: 'I. Rejet de l’État tyrannique qui transforme les citoyens en automates', sousParties: [{ titre: 'A. Contre la censure et la peur', developpement: 'Un régime qui réprime la pensée détruit la dignité humaine et prépare sa propre instabilité.' }] },
            { titre: 'II. Sécurité et liberté de raisonner, vrais buts de la République', sousParties: [{ titre: 'A. Agir selon la loi, penser librement', developpement: 'Le citoyen obéit aux lois communes tout en gardant le droit de juger et de proposer des réformes par la raison.' }] }
          ],
          conclusion: 'Spinoza offre une définition exigeante de la démocratie : la sécurité n’a de valeur que lorsqu’elle permet la liberté intellectuelle.',
          baremeCorrecteur: ['Thèse & structure : /6', 'Explication précise : /6', 'Discussion critique : /4', 'Langue : /4']
        }
      }
    ]
  ),
  makeLPhilo(
    2020,
    'Épreuve complète BAC L1/L2 Philosophie 2020 (4h · Coef 6) : Tradition & Liberté, Vérité, Commentaire de Platon (Apologie de Socrate).',
    [
      {
        id: 'bac-l-ph20-s1',
        partLabel: 'Sujet 1 · Dissertation philosophique',
        title: 'Peut-on se libérer de la tradition ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Tradition', definition: 'Ensemble des valeurs, coutumes, langues et savoirs transmis de génération en génération.' }, { terme: 'Se libérer', definition: 'Prendre une distance critique pour choisir librement son mode de vie.' }], reformulation: 'Faut-il rompre totalement avec le passé pour être libre ou s’appuyer lucidement sur son héritage ?' },
          problematique: 'La liberté suppose-t-elle le rejet de toute tradition ou l’examen critique et créateur de l’héritage reçu ?',
          introduction: 'En Afrique comme ailleurs, la tradition est tantôt célébrée comme un repère identitaire précieux, tantôt critiquée lorsqu’elle fige les comportements. Peut-on et doit-on s’en libérer ?',
          plan: [
            { titre: 'I. La tradition comme carcan lorsqu’elle devient dogme figé', sousParties: [{ titre: 'A. Le devoir d’examen critique', developpement: 'Descartes invite à examiner les coutumes à la lumière de la raison ; certaines pratiques contraires aux droits humains doivent être dépassées.', exemple: 'Critique de certaines coutumes inégalitaires dans Une si longue lettre de Mariama Bâ.' }], transition: 'Cependant, nul ne naît de rien : prétendre faire table rase totale du passé est illusoire.' },
            { titre: 'II. Réinventer la tradition par l’enracinement critique', sousParties: [{ titre: 'A. Un héritage vivant, non un musée', developpement: 'Paul Ricœur et Léopold Sédar Senghor montrent qu’une tradition vivante se renouvelle par le dialogue avec le présent.', exemple: 'Amadou Hampâté Bâ sur la richesse de la transmission orale.' }] }
          ],
          conclusion: 'Se libérer de la tradition ne signifie pas renier ses racines, mais refuser de la subir aveuglément pour la prolonger avec intelligence.',
          baremeCorrecteur: ['Problématique : /6', 'Auteurs (Descartes, Senghor, Hampâté Bâ, Ricœur) : /6', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-ph20-s2',
        partLabel: 'Sujet 2 · Dissertation philosophique',
        title: 'La vérité dépend-elle de nous ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Vérité', definition: 'Conformité de la pensée avec le réel (vérité de fait) ou cohérence rationnelle (vérité formelle).' }, { terme: 'Dépendre de nous', definition: 'Relever de notre volonté, de nos opinions ou de notre effort de recherche.' }], reformulation: 'Chacun a-t-il « sa » vérité ou la vérité s’impose-t-elle universellement à tous ?' },
          problematique: 'Si la vérité ne dépend pas de nos caprices subjectifs, en quoi sa découverte dépend-elle néanmoins de notre effort rationnel ?',
          introduction: 'On entend souvent dire « à chacun sa vérité ». Mais si la vérité dépendait du désir de chacun, aucun dialogue ni aucune science ne seraient possibles.',
          plan: [
            { titre: 'I. La vérité ne dépend pas de nos préférences (contre le relativisme)', sousParties: [{ titre: 'A. Objectivité et universalité du vrai', developpement: 'Platon réfute le relativisme de Protagoras (« L’homme est la mesure de toutes choses ») : $2 + 2 = 4$ ne dépend pas de mon humeur.', exemple: 'Platon, Théétète ; vérités mathématiques et scientifiques.' }], transition: 'Toutefois, sans l’effort humain de recherche et de méthode, aucune vérité ne serait connue.' },
            { titre: 'II. La quête et la reconnaissance de la vérité dépendent de notre liberté', sousParties: [{ titre: 'A. Courage intellectuel et méthode', developpement: 'Vouloir la vérité plutôt que l’illusion confortable relève d’une décision morale et d’une rigueur scientifique.', exemple: 'Descartes (le doute méthodique) et Bachelard (rectification des erreurs).' }] }
          ],
          conclusion: 'La vérité ne dépend pas de nos caprices, mais il dépend entièrement de nous de la chercher avec honnêteté et de la défendre.',
          baremeCorrecteur: ['Problématique : /6', 'Auteurs (Platon, Protagoras, Descartes, Bachelard) : /6', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-ph20-s3',
        partLabel: 'Sujet 3 · Commentaire de texte philosophique',
        title: 'Commentaire — Platon, Apologie de Socrate (La docte ignorance)',
        points: 20,
        quoteBox: {
          title: 'Texte à commenter',
          paragraphs: [
            '« Cet homme croit savoir quelque chose, alors qu’il ne sait rien ; tandis que moi, si je ne sais pas, je ne crois pas non plus savoir. Il me semble donc que je suis un peu plus sage que lui, précisément en ceci que ce que je ne sais pas, je ne crois pas non plus le savoir. »'
          ],
          author: 'Platon, Apologie de Socrate, 21d'
        },
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Croire savoir', definition: 'Illusion dogmatique qui bloque tout apprentissage.' }, { terme: 'Sagesse socratique', definition: 'Lucidité sur les limites de son propre savoir.' }], reformulation: 'La vraie sagesse commence par reconnaître son ignorance.' },
          problematique: 'En quoi la conscience de son ignorance est-elle la condition même du désir de connaître et de la philosophie ?',
          introduction: 'Lors de son procès à Athènes, Socrate explique le sens de l’oracle de Delphes qui l’a déclaré le plus sage des hommes.',
          plan: [
            { titre: 'I. Critique de la double ignorance (l’illusion de savoir)', sousParties: [{ titre: 'A. Le danger du dogmatisme', developpement: 'Celui qui croit tout savoir ne cherche plus rien et reste prisonnier de ses préjugés.' }] },
            { titre: 'II. La fécondité du doute et du dialogue (maïeutique)', sousParties: [{ titre: 'A. Philosophe = ami de la sagesse, non possesseur absolu', developpement: 'Reconnaître son ignorance ouvre la porte à l’étonnement, au questionnement et à la recherche collective du vrai.' }] }
          ],
          conclusion: 'Socrate définit ainsi l’esprit philosophique pour tous les siècles : l’humilité intellectuelle est le commencement de la sagesse.',
          baremeCorrecteur: ['Thèse & structure : /6', 'Explication précise : /6', 'Discussion critique : /4', 'Langue : /4']
        }
      }
    ]
  )
];
