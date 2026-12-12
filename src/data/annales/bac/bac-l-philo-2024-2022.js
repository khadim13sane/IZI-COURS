/**
 * Annales complètes BAC Terminale L1 & L2 — Philosophie (Sessions 2024, 2023, 2022 · Sénégal)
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

export const BAC_L_PHILO_2024_2022 = [
  makeLPhilo(
    2024,
    'Épreuve complète BAC L1/L2 Philosophie 2024 (4h · Coef 6) : Conscience/Connaissance de soi, Justice/Égalité, Commentaire de Rousseau (Du contrat social).',
    [
      {
        id: 'bac-l-ph24-s1',
        partLabel: 'Sujet 1 · Dissertation philosophique',
        title: 'La conscience de soi est-elle une connaissance de soi ?',
        points: 20,
        dissertationCorrection: {
          analyse: {
            motsCles: [
              { terme: 'Conscience de soi', definition: 'Sentiment immédiat et intime que le sujet a de sa propre existence et de ses actes.' },
              { terme: 'Connaissance de soi', definition: 'Savoir objectif, lucide et approfondi de ses désirs, limites et déterminations.' }
            ],
            reformulation: 'Suffit-il d’être conscient de soi pour se connaître véritablement ?'
          },
          problematique: 'Si la conscience nous révèle immédiatement que nous existons, pourquoi la véritable connaissance de soi reste-t-elle une conquête difficile et toujours inachevée ?',
          introduction:
            '« Connais-toi toi-même » : cette maxime socratique place la connaissance de soi au cœur de la sagesse. Or, l’homme semble spontanément le mieux placé pour se connaître puisqu’il vit en permanence avec sa propre conscience. Pourtant, nos illusions et nos actes manqués trahissent souvent l’opacité de notre psychisme. La conscience de soi suffit-elle donc à fonder une véritable connaissance de soi ? Nous verrons d’abord la certitude du cogito cartésien, puis les limites liées à l’inconscient et aux illusions du moi, avant de montrer que se connaître exige la médiation d’autrui et de l’action.',
          plan: [
            {
              titre: 'I. La conscience comme transparence immédiate à soi-même',
              sousParties: [
                { titre: 'A. Le cogito cartésien : certitude d’exister', developpement: 'Pour Descartes, en doutant de tout, je découvre que je pense et que je suis une « chose qui pense ».', exemple: 'Descartes, Méditations métaphysiques : « Je pense, donc je suis. »' }
              ],
              transition: 'Mais savoir que je suis ne signifie pas savoir qui je suis en profondeur.'
            },
            {
              titre: 'II. Les illusions de la conscience : inconscient et mauvaise foi',
              sousParties: [
                { titre: 'A. L’hypothèse de l’inconscient psychique', developpement: 'Freud montre que le moi n’est pas maître dans sa propre maison : désirs refoulés et pulsions échappent à la conscience claire.', exemple: 'Freud, Introduction à la psychanalyse ; Spinoza sur l’illusion du libre arbitre.' }
              ],
              transition: 'Faute d’une transparence immédiate, c’est par un détour extérieur que le sujet apprend à se connaître.'
            },
            {
              titre: 'III. La connaissance de soi comme conquête médiatisée',
              sousParties: [
                { titre: 'A. Le miroir d’autrui, de l’action et du temps', developpement: 'Selon Hegel et Sartre, l’homme se découvre dans ses œuvres et dans le regard d’autrui.', exemple: 'Sartre : « Autrui est le médiateur indispensable entre moi et moi-même. »' }
              ]
            }
          ],
          conclusion: 'La conscience de soi est le point de départ, jamais le terme, de la connaissance de soi : se connaître exige lucidité critique, dialogue avec autrui et épreuve de l’action.',
          baremeCorrecteur: ['Problématique : /6', 'Auteurs (Descartes, Freud, Spinoza, Sartre) : /6', 'Progression dialectique : /4', 'Style : /4']
        }
      },
      {
        id: 'bac-l-ph24-s2',
        partLabel: 'Sujet 2 · Dissertation philosophique',
        title: 'La justice exige-t-elle l’égalité parfaite entre tous les hommes ?',
        points: 20,
        dissertationCorrection: {
          analyse: {
            motsCles: [
              { terme: 'Justice', definition: 'Vertu morale et principe politique consistant à rendre à chacun ce qui lui est dû.' },
              { terme: 'Égalité parfaite', definition: 'Identité stricte de traitement et de partage (égalitarisme absolu).' }
            ],
            reformulation: 'Traiter tout le monde de manière strictement identique est-il toujours juste ?'
          },
          problematique: 'Comment concilier l’égalité fondamentale en droit de tous les humains avec la prise en compte équitable de leurs différences de mérite et de besoins ?',
          introduction:
            'Dans la conscience commune, la justice est spontanément associée à l’égalité : des privilèges arbitraires révoltent notre sens moral. Pourtant, traiter de manière identique un enfant et un adulte, ou un malade et un bien-portant, paraîtrait profondément injuste. La justice exige-t-elle donc l’égalité parfaite ? Nous examinerons l’égalité devant la loi, puis les limites de l’égalitarisme strict, avant de définir la justice comme équité proportionnelle.',
          plan: [
            {
              titre: 'I. L’égalité en dignité et devant la loi, socle de toute justice',
              sousParties: [
                { titre: 'A. Refus des privilèges et isonomie', developpement: 'La loi juste s’applique impartialement à tous sans distinction de naissance ou de fortune.', exemple: 'Déclaration universelle des droits de l’homme (art. 1) ; Rousseau.' }
              ],
              transition: 'Mais appliquer une égalité arithmétique aveugle peut engendrer de nouvelles injustices.'
            },
            {
              titre: 'II. De l’égalité arithmétique à l’équité (justice proportionnelle)',
              sousParties: [
                { titre: 'A. Distinguer justice commutative et distributive (Aristote)', developpement: 'Aristote montre que la justice distributive consiste à attribuer selon le mérite ou le besoin. John Rawls justifie les inégalités qui profitent aux plus défavorisés.', exemple: 'Aristote, Éthique à Nicomaque ; John Rawls, Théorie de la justice (bourses scolaires sociales).' }
              ]
            }
          ],
          conclusion: 'La véritable justice ne se confond pas avec un nivellement uniforme : elle repose sur l’égalité des droits complétée par l’équité qui corrige les inégalités de départ.',
          baremeCorrecteur: ['Problématique : /6', 'Références (Aristote, Rousseau, Rawls) : /6', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-ph24-s3',
        partLabel: 'Sujet 3 · Commentaire de texte philosophique',
        title: 'Commentaire — Jean-Jacques Rousseau sur la liberté civile',
        points: 20,
        quoteBox: {
          title: 'Texte à commenter',
          paragraphs: [
            '« Ce que l’homme perd par le contrat social, c’est sa liberté naturelle et un droit illimité à tout ce qui le tente et qu’il peut atteindre ; ce qu’il gagne, c’est la liberté civile et la propriété de tout ce qu’il possède. [...] On pourrait, sur ce qui précède, ajouter à l’acquis de l’état civil la liberté morale, qui seule rend l’homme vraiment maître de lui ; car l’impulsion du seul appétit est esclavage, et l’obéissance à la loi qu’on s’est prescrite est liberté. »'
          ],
          author: 'Jean-Jacques Rousseau, Du contrat social, Livre I, chap. VIII (1762)'
        },
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Liberté naturelle', definition: 'Force physique et désir sans limite mais précaire.' }, { terme: 'Liberté morale', definition: 'Autonomie : obéir à la raison et à la loi que l’on se donne.' }], reformulation: 'Le passage à l’état civil transforme la licence précaire en liberté véritable.' },
          problematique: 'Comment l’obéissance à la loi commune peut-elle constituer le sommet de la liberté humaine ?',
          introduction: 'Dans cet extrait célèbre du Contrat social, Rousseau dresse le bilan du passage de l’état de nature à l’état civil et redéfinit la liberté comme autonomie.',
          plan: [
            { titre: 'I. Étude ordonnée : de la perte de la liberté naturelle au gain de la liberté civile et morale', sousParties: [{ titre: 'A. Un échange avantageux', developpement: 'La liberté naturelle n’est bornée que par la force ; la liberté civile garantit des droits stables par la loi.' }, { titre: 'B. L’autonomie contre l’esclavage des appétits', developpement: 'Céder à ses pulsions, c’est être esclave ; se prescrire une loi rationnelle, c’est être maître de soi.' }] },
            { titre: 'II. Intérêt philosophique et discussion', sousParties: [{ titre: 'A. Influence sur Kant et la démocratie moderne', developpement: 'Kant reprendra cette idée d’autonomie morale ; toutefois, encore faut-il que la loi démocratique respecte les minorités (Tocqueville).' }] }
          ],
          conclusion: 'Rousseau renverse le préjugé confondant liberté et absence de règles : être libre, c’est se gouverner par la raison et la loi juste.',
          baremeCorrecteur: ['Thèse & structure : /6', 'Explication précise : /6', 'Discussion critique : /4', 'Langue : /4']
        }
      }
    ]
  ),
  makeLPhilo(
    2023,
    'Épreuve complète BAC L1/L2 Philosophie 2023 (4h · Coef 6) : Autrui, Art & Réel, Commentaire de Kant (Qu’est-ce que les Lumières ?).',
    [
      {
        id: 'bac-l-ph23-s1',
        partLabel: 'Sujet 1 · Dissertation philosophique',
        title: 'Peut-on se passer d’autrui pour devenir soi-même ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Autrui', definition: 'L’autre sujet humain, à la fois semblable et différent de moi.' }, { terme: 'Devenir soi-même', definition: 'Construire son identité, sa pensée autonome et sa liberté.' }], reformulation: 'Autrui est-il un obstacle à notre singularité ou la condition de notre construction personnelle ?' },
          problematique: 'Si le conformisme social menace notre originalité, pourquoi la rencontre d’autrui demeure-t-elle indispensable à l’avènement du sujet ?',
          introduction: 'Dans la vie quotidienne, le regard des autres peut sembler pesant, au point que Sartre fait dire à un personnage « L’enfer, c’est les autres ». Peut-on pour autant devenir soi-même dans une solitude absolue ?',
          plan: [
            { titre: 'I. La tentation de la solitude : échapper au conformisme', sousParties: [{ titre: 'A. Préserver son authenticité', developpement: 'La pression sociale peut étouffer la pensée personnelle (Nietzsche, conformisme du troupeau).', exemple: 'Rousseau, Les Rêveries du promeneur solitaire.' }], transition: 'Pourtant, sans langage ni éducation reçus d’autrui, le « moi » lui-même n’existerait pas.' },
            { titre: 'II. Autrui comme condition constitutive du sujet', sousParties: [{ titre: 'A. Langage, reconnaissance et dialogue', developpement: 'Hegel (dialectique maître-esclave) et la philosophie africaine de l’Ubuntu (« Je suis parce que nous sommes ») montrent que l’homme s’humanise par l’autre.', exemple: 'Sartre : autrui médiateur ; Aristote : « L’homme est un animal politique. »' }] }
          ],
          conclusion: 'On ne devient pas soi-même contre autrui ni par soumission aveugle à autrui, mais dans un dialogue libre et exigeant avec les autres.',
          baremeCorrecteur: ['Problématique : /6', 'Auteurs (Aristote, Hegel, Sartre, Ubuntu) : /6', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-ph23-s2',
        partLabel: 'Sujet 2 · Dissertation philosophique',
        title: 'L’art a-t-il pour seule vocation d’imiter la nature ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Art', definition: 'Création humaine d’œuvres esthétiques (peinture, musique, sculpture, poésie).' }, { terme: 'Imiter la nature', definition: 'Mimèsis : reproduire fidèlement les apparences du réel.' }], reformulation: 'L’artiste est-il un simple copiste ou un créateur qui révèle un sens nouveau ?' },
          problematique: 'Comment l’art dépasse-t-il la simple imitation du réel pour nous apprendre à voir le monde autrement ?',
          introduction: 'Longtemps défini par la ressemblance (mimèsis), l’art a pourtant donné naissance à la musique, aux masques africains stylisés et à la peinture abstraite qui ne copient rien de visible.',
          plan: [
            { titre: 'I. L’imitation de la nature, source historique d’inspiration', sousParties: [{ titre: 'A. La mimèsis chez Aristote', developpement: 'Aristote souligne le plaisir humain à reconnaître le réel transfiguré par l’œuvre.', exemple: 'Portraits réalistes et paysages classiques.' }], transition: 'Mais si l’art n’était qu’une copie, la photographie aurait rendu la peinture inutile.' },
            { titre: 'II. L’art comme création, symbolisation et révélation', sousParties: [{ titre: 'A. « L’art ne reproduit pas le visible, il rend visible » (Paul Klee)', developpement: 'Hegel définit le beau artistique comme manifestation sensible de l’esprit. L’art africain traditionnel stylise les formes pour exprimer des forces spirituelles.', exemple: 'Senghor sur l’art nègre (rythme et image symbolique) ; Hegel, Esthétique.' }] }
          ],
          conclusion: 'Loin d’être un simple miroir servile de la nature, l’art recrée le réel pour éveiller notre sensibilité et enrichir notre vision du monde.',
          baremeCorrecteur: ['Problématique : /6', 'Références (Aristote, Hegel, Klee, Senghor) : /6', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-ph23-s3',
        partLabel: 'Sujet 3 · Commentaire de texte philosophique',
        title: 'Commentaire — Emmanuel Kant, Qu’est-ce que les Lumières ?',
        points: 20,
        quoteBox: {
          title: 'Texte à commenter',
          paragraphs: [
            '« Les Lumières, c’est la sortie de l’homme hors de l’état de minorité, dont il est lui-même responsable. La minorité est l’incapacité de se servir de son entendement sans la direction d’autrui. [...] Sapere aude ! Aie le courage de te servir de ton propre entendement ! Voilà la devise des Lumières. »'
          ],
          author: 'Emmanuel Kant, Réponse à la question : Qu’est-ce que les Lumières ? (1784)'
        },
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Minorité', definition: 'État de dépendance intellectuelle où l’on laisse autrui penser à sa place.' }, { terme: 'Sapere aude', definition: 'Ose penser par toi-même : exigence de courage intellectuel.' }], reformulation: 'L’émancipation intellectuelle est une responsabilité personnelle exigeant du courage.' },
          problematique: 'Pourquoi penser par soi-même exige-t-il avant tout du courage moral plutôt que de la seule intelligence ?',
          introduction: 'En 1784, Kant définit les Lumières non comme une somme de savoirs, mais comme une attitude d’autonomie intellectuelle.',
          plan: [
            { titre: 'I. La minorité volontaire : paresse et lâcheté', sousParties: [{ titre: 'A. Le confort de la tutelle', developpement: 'Il est commode de laisser des « tuteurs » décider pour soi ; l’homme est donc responsable de sa propre servitude intellectuelle.' }] },
            { titre: 'II. L’exigence critique : penser par soi-même sans tomber dans le solipsisme', sousParties: [{ titre: 'A. Usage public de la raison', developpement: 'Penser par soi-même ne signifie pas rejeter tout dialogue, mais examiner rationnellement toute autorité.' }] }
          ],
          conclusion: 'La devise « Sapere aude » demeure plus actuelle que jamais à l’ère de la désinformation et des algorithmes.',
          baremeCorrecteur: ['Thèse & structure : /6', 'Explication précise : /6', 'Discussion critique : /4', 'Langue : /4']
        }
      }
    ]
  ),
  makeLPhilo(
    2022,
    'Épreuve complète BAC L1/L2 Philosophie 2022 (4h · Coef 6) : Utilité de la philosophie, Violence & Légitimité, Commentaire de Descartes.',
    [
      {
        id: 'bac-l-ph22-s1',
        partLabel: 'Sujet 1 · Dissertation philosophique',
        title: 'La philosophie a-t-elle encore un sens à l’époque du triomphe des sciences ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Philosophie', definition: 'Réflexion critique et rationnelle sur le sens, les valeurs et les fondements.' }, { terme: 'Triomphe des sciences', definition: 'Efficacité technique et explicative des sciences modernes.' }], reformulation: 'La science rend-elle la philosophie caduque ou plus nécessaire que jamais ?' },
          problematique: 'Pourquoi l’essor même des sciences et des techniques rend-il l’interrogation philosophique irremplaçable ?',
          introduction: 'Face aux succès tangibles de la médecine, de la physique et du numérique, la philosophie est souvent accusée de ne rien produire d’utile. Est-elle pour autant dépassée ?',
          plan: [
            { titre: 'I. L’apparente inutilité de la philosophie face à l’efficacité scientifique', sousParties: [{ titre: 'A. Des réponses plurielles contre des lois exactes', developpement: 'Auguste Comte (loi des trois états) pense que l’âge positif scientifique dépasse la métaphysique.' }], transition: 'Pourtant, la science ne peut répondre aux questions de sens et de valeurs qu’elle soulève elle-même.' },
            { titre: 'II. La philosophie comme conscience critique et éthique des sciences', sousParties: [{ titre: 'A. Penser les fins et la bioéthique', developpement: 'Épistémologie (Bachelard, Popper) et éthique (Jonas, Kant) : la philosophie interroge les limites morales de ce qui est techniquement possible.', exemple: 'Descartes : la philosophie comme arbre dont les racines sont la métaphysique.' }] }
          ],
          conclusion: 'Loin d’être évincée par la science, la philosophie en est le partenaire indispensable pour orienter le progrès vers le bien commun.',
          baremeCorrecteur: ['Problématique : /6', 'Auteurs (Comte, Descartes, Bachelard, Jonas) : /6', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-ph22-s2',
        partLabel: 'Sujet 2 · Dissertation philosophique',
        title: 'La violence peut-elle parfois être légitime ?',
        points: 20,
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Violence', definition: 'Usage de la force portant atteinte à l’intégrité physique ou morale d’autrui.' }, { terme: 'Légitime', definition: 'Justifié moralement ou juridiquement au nom de la justice et du droit.' }], reformulation: 'Existe-t-il des situations (légitime défense, lutte contre l’oppression, force publique) où la force est moralement acceptable ?' },
          problematique: 'Comment distinguer la violence arbitraire destructrice de la contrainte légitime encadrée par le droit et la justice ?',
          introduction: 'Par principe, la morale et le droit condamnent la violence qui nie l’humanité d’autrui. Pourtant, l’histoire des luttes de libération et le droit à la légitime défense interrogent l’absoluité de cette condamnation.',
          plan: [
            { titre: 'I. La condamnation de principe de la violence', sousParties: [{ titre: 'A. La violence comme négation de la raison et du dialogue', developpement: 'Gandhi et Martin Luther King défendent la non-violence active ; la violence engendre un cycle sans fin.', exemple: 'Kant : traiter autrui toujours comme une fin, jamais seulement comme un moyen.' }], transition: 'Néanmoins, face à un agresseur ou à une tyrannie sanglante, l’absence totale de force laisse triompher l’injustice.' },
            { titre: 'II. La contrainte légitime : État de droit et résistance à l’oppression', sousParties: [{ titre: 'A. Le monopole de la violence légitime (Max Weber)', developpement: 'L’État de droit recourt à une force proportionnée et encadrée par la loi ; les peuples colonisés ont parfois dû recourir à la lutte de libération (Frantz Fanon).', exemple: 'Pascal : « La justice sans la force est impuissante ; la force sans la justice est tyrannique. »' }] }
          ],
          conclusion: 'La violence n’est jamais un idéal : elle ne peut être tolérée qu’en ultime recours, strictement encadrée par le droit et proportionnée à la défense de la justice.',
          baremeCorrecteur: ['Problématique : /6', 'Auteurs (Weber, Pascal, Gandhi, Fanon) : /6', 'Plan : /4', 'Langue : /4']
        }
      },
      {
        id: 'bac-l-ph22-s3',
        partLabel: 'Sujet 3 · Commentaire de texte philosophique',
        title: 'Commentaire — René Descartes, Discours de la méthode',
        points: 20,
        quoteBox: {
          title: 'Texte à commenter',
          paragraphs: [
            '« Le bon sens est la chose du monde la mieux partagée [...] La puissance de bien juger, et distinguer le vrai d’avec le faux, qui est proprement ce qu’on nomme le bon sens ou la raison, est naturellement égale en tous les hommes ; et ainsi que la diversité de nos opinions ne vient pas de ce que les uns sont plus raisonnables que les autres, mais seulement de ce que nous conduisons nos pensées par diverses voies, et ne considérons pas les mêmes choses. »'
          ],
          author: 'René Descartes, Discours de la méthode, Première partie (1637)'
        },
        dissertationCorrection: {
          analyse: { motsCles: [{ terme: 'Bon sens / Raison', definition: 'Faculté universelle de discerner le vrai du faux.' }, { terme: 'Méthode', definition: 'Ensemble de règles sûres permettant de bien conduire sa raison.' }], reformulation: 'Tous les hommes possèdent la raison, mais c’est la méthode qui fait la différence.' },
          problematique: 'Si la raison est également répartie entre tous les humains, comment expliquer la diversité de nos erreurs et de nos opinions ?',
          introduction: 'Dans ces lignes célèbres qui ouvrent le Discours de la méthode, Descartes affirme l’égalité rationnelle de tous les humains et justifie la nécessité d’une méthode.',
          plan: [
            { titre: 'I. L’universalité de la raison humaine', sousParties: [{ titre: 'A. Égalité fondamentale de tous les esprits', developpement: 'Descartes rejette toute hiérarchie naturelle entre les intelligences humaines : chacun peut accéder à la vérité.' }] },
            { titre: 'II. Le rôle décisif de la méthode', sousParties: [{ titre: 'A. Bien conduire sa pensée', developpement: 'L’erreur provient non d’un défaut de raison, mais de la précipitation et des préjugés ; d’où les 4 règles de la méthode (évidence, analyse, synthèse, dénombrement).' }] }
          ],
          conclusion: 'Ce texte fonde l’humanisme rationaliste moderne : l’éducation et la méthode ouvrent la vérité à tous.',
          baremeCorrecteur: ['Thèse & structure : /6', 'Explication précise : /6', 'Discussion critique : /4', 'Langue : /4']
        }
      }
    ]
  )
];
