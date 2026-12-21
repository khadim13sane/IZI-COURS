/**
 * BAC 2025, Philosophie, séries S1 · S2 · S3 · S1A · S2A · S4 · S5, 1er groupe, session normale (Office du Baccalauréat, code 2025GS03NA0108).
 * Transcription de l'épreuve et du canevas officiel d'évaluation :
 *   scripts/pdfs/officedubac/2025/epreuve__Epreuve-Philo-S-1erGr__2025-07_PHILO-S.pdf
 *   scripts/pdfs/officedubac/2025/corrige__Canevas-Philo-S-1erGr__2025-07_CANEVAS-SERIE-S-BAC-2025.pdf
 * Concordance vérifiée : mêmes trois sujets (le philosophe et l'artiste ; liberté individuelle et cohésion sociale ; texte de François Jacob sur science et technique).
 * Le canevas officiel (Dakar, 1er juillet 2025) ne cite pas S3 dans son en-tête (« S1 - S1A - S2 - S2A - S4 - S5 ») alors que l'épreuve mentionne S1-S2-S3-S1A-S2A-S4-S5.
 */
const r = String.raw;

export const BAC_S_PHILO_2025_OFFICE = {
  id: 'bac-s-philo-2025-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'philosophie',
  subjectSlug: 'philosophie',
  subjectLabel: 'Philosophie',
  typeEpreuve: 'lettres_sh',
  series: 'Terminale S1 · S2 · S3 · S1A · S2A · S4 · S5',
  seriesCodes: ['S1', 'S2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Canevas officiel de correction',
  title: 'BAC 2025 — Philosophie S1-S2-S3-S1A-S2A-S4-S5 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et canevas officiels — Office du Baccalauréat (UCAD), session normale 2025, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète de Philosophie (4 h) : deux dissertations (le philosophe et l’artiste ; liberté individuelle et cohésion sociale) et un commentaire de texte de François Jacob sur la science et la technique, avec le canevas officiel remis aux correcteurs.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2025',
    groupe: 'Épreuve du 1er groupe',
    code: '2025GS03NA0108',
    duree: '4 heures',
    series: 'S1 – S2 – S3 – S1A – S2A – S4 – S5',
    coef: 'Coef. 2',
    discipline: 'P H I L O S O P H I E',
    notice: 'Un sujet au choix parmi les trois proposés (Sujet 1 et Sujet 2 : dissertations ; Sujet 3 : explication et discussion de texte).'
  },
  exercises: [
    {
      id: 'bac-s-philo25o-s1',
      partLabel: 'Dissertation',
      title: 'SUJET 1',
      pointsLabel: '20 points',
      introBlock: 'Le philosophe et l’artiste ne décrivent pas le monde ; ils l’interrogent toujours.\n**Qu’en pensez-vous ?**',
      inkSolution: [
        {
          label: 'Canevas · Problématique',
          points: '20 points',
          items: [
            { body: 'Le sujet met en exergue la dimension subversive qui caractérise l’activité philosophique tout comme l’activité artistique. Le philosophe et l’artiste ne se satisfont jamais du monde tel qu’il est, ils le questionnent dans le but de révéler ce qu’il pourrait être.' },
            { body: 'Cependant, peut-on dire que le philosophe et l’artiste interrogent toujours le monde ? Une telle affirmation n’est-elle pas exagérée ? Est-ce que l’art devrait sacrifier sa dimension esthétique au profit de sa dimension critique ?' }
          ]
        },
        {
          label: 'Canevas · Compétences attendues',
          items: [
            { body: 'Il est attendu du candidat ou de la candidate un effort d’analyse conceptuelle portant sur les expressions et termes-clés du sujet (« philosophe », « artiste », « décrire le monde », « interroger le monde », « toujours »).' },
            { ref: 'Philosophe', body: 'Celui qui remet en question, qui s’interroge sur le monde.' },
            { ref: 'Artiste', body: 'Celui qui crée une œuvre d’art, qui recrée par ses œuvres le monde.' },
            { ref: 'Décrire le monde', body: 'Reproduire fidèlement le réel, transmettre le réel tel qu’il est…' },
            { ref: 'Interroger le monde', body: 'Soumettre le monde à un examen critique, le subvertir…' },
            { ref: 'Toujours', body: 'En permanence, tout le temps, continuellement.' },
            { ref: 'Phase de validation', body: 'Le candidat ou la candidate devra montrer que le philosophe tout comme l’artiste sont dans une posture d’interrogation permanente du monde qui les distingue d’une attitude simplement descriptive ou contemplative. Une telle posture ébranle nos manières de voir pour nous ouvrir à des possibilités nouvelles.' },
            { ref: 'Phase critique', body: 'Le candidat ou la candidate devra se demander s’il en est toujours ainsi. L’artiste ne peut-il pas également vouloir célébrer, magnifier la beauté du monde ? Le philosophe interroge-t-il toujours ? Ne peut-il pas également expliquer, transmettre ou construire ? Par ailleurs, s’installer dans une posture de critique constante ne peut-il pas déboucher sur une entreprise stérile et même périlleuse ?' }
          ]
        },
        {
          label: 'Canevas · Ce qui sera particulièrement apprécié',
          items: [
            { body: 'On appréciera particulièrement l’effort du candidat ou de la candidate qui irait jusqu’à se demander si décrire le monde est forcément incompatible avec l’intention critique. Autrement dit, la description du monde n’est-elle pas fondamentalement une forme de critique silencieuse ? Dire ce qui est peut être déjà subversif.' },
            { body: 'Il ne sera pas toléré une restitution mécanique des cours relatifs à la philosophie et à l’art.' }
          ]
        }
      ]
    },
    {
      id: 'bac-s-philo25o-s2',
      partLabel: 'Dissertation',
      title: 'SUJET 2',
      pointsLabel: '20 points',
      introBlock: 'Si la liberté individuelle est la plus belle conquête de l’humanité, est-elle compatible avec la cohésion sociale ?',
      inkSolution: [
        {
          label: 'Canevas · Problématique',
          points: '20 points',
          items: [
            { body: 'Le sujet invite à réfléchir sur l’opposition supposée entre la liberté des individus et l’exigence de cohésion sociale qui implique des valeurs partagées sans lesquelles aucune société n’est viable.' },
            { body: 'La thèse sous-entendue ici voudrait que l’individu libre, du fait de son autonomie, ferait peser sur la société un danger de désintégration, parce qu’il pourrait ne pas se conformer aux exigences et normes sociales de sa communauté.' },
            { body: 'Si le sujet parle de la liberté comme une conquête, c’est pour montrer que pendant longtemps l’existence de la communauté a été privilégiée par rapport à celle de l’individu. Or, les sociétés démocratiques contemporaines qui ont rompu d’avec ce mode d’organisation sociale sont individualistes. Sont-elles pour autant en danger de sombrer dans le désordre ?' }
          ]
        },
        {
          label: 'Canevas · Compétences attendues',
          items: [
            { body: 'Le ou la candidat(e) devra procéder à l’analyse des notions et expressions-clés suivantes : « liberté individuelle », « conquête », « compatible » et « cohésion sociale ».' },
            { ref: 'Phase de validation', body: 'Le ou la candidate devra montrer que la liberté individuelle peut être perçue comme la possibilité pour le citoyen de se comporter selon ses propres désirs, sans tenir compte des exigences de la société globale. La liberté ainsi entendue serait alors le pouvoir de faire ce que l’on veut, sans contraintes.' },
            { ref: 'Phase critique', body: 'Le candidat ou la candidate devra montrer que la liberté individuelle n’exclut pas l’entente avec les autres. Il pourrait appuyer sa démonstration en montrant que toute société repose sur des règles acceptées par tous ses membres, lesquelles ne seront pas perçues comme des limites à leur liberté mais en sont au contraire la condition de possibilité.' }
          ]
        },
        {
          label: 'Canevas · Ce qui sera particulièrement apprécié',
          items: [
            { body: 'On appréciera particulièrement l’effort de la candidate ou du candidat qui irait jusqu’à montrer que le respect des lois est non seulement ce qui protège l’individu en tant qu’individu mais aussi ce qui constitue un des ferments de la cohésion sociale, la revendication de la liberté étant l’aspiration la plus répandue.' }
          ]
        }
      ]
    },
    {
      id: 'bac-s-philo25o-s3',
      partLabel: 'Commentaire de texte',
      title: 'SUJET 3 : Expliquez et discutez le texte ci-après',
      pointsLabel: '20 points',
      introBlock:
        'Au cours de ce siècle, la science, la science expérimentale en tout cas, a changé de nature. Elle n’est pas restée un simple mode de connaissance, un corps de savoir. Elle est devenue une manifestation socioculturelle d’importance qui oriente le sort de nos sociétés. Si la science exerce aujourd’hui une influence si profonde sur la vie sociale, dont elle a modifié jusqu’aux systèmes de valeurs, ce n’est pas seulement à cause des représentations nouvelles qu’elle propose de la réalité. C’est aussi, et surtout, parce qu’elle a produit un ensemble de pratiques, de techniques, de machines qui transforment les modes de vie. En fait, la démarcation classique entre science et technique s’est peu à peu brouillée. […]. Il ne s’agit plus seulement de déchiffrer le monde mais aussi de le transformer. […]. Toutefois, science et technique ne se confondent pas, leurs intérêts, leurs règles de fonctionnement sont différentes. L’une cherche à produire de la connaissance, l’autre à agir sur le monde. La première s’efforce de représenter, de comprendre. La seconde de dominer, de maîtriser.\n\n**François Jacob**',
      inkSolution: [
        {
          label: 'Canevas · Problématique',
          points: '20 points',
          items: [
            { body: 'Le texte pose la question des métamorphoses qui ont affecté la structure de la science moderne. Il montre que la science n’est plus simplement une théorie produisant des savoirs sur la nature, mais elle est devenue pratique au sens où elle transforme désormais la structure des sociétés.' },
            { body: 'Ce qui a eu pour conséquence de rendre problématique la distinction classique entre la théorie et la pratique. Or, il y a une différence considérable entre la science et la technique qui réside dans leurs orientations respectives. Là où la science cherche à produire librement des connaissances, désintéressées, la technique se définit plutôt comme une pratique qui cherche à transformer et à dominer le monde.' }
          ]
        },
        {
          label: 'Canevas · Structure du texte et discussion',
          items: [
            { ref: 'Premier mouvement', body: 'Le texte établit les transformations qui ont fait de la science une technoscience, c’est-à-dire une pratique spécialement orientée par des buts pratiques, tournant ainsi le dos à sa vocation première d’expliquer la nature des choses.' },
            { ref: 'Second mouvement', body: 'L’auteur montre que malgré ce devenir technique de la science, il faudrait mettre l’accent sur ce qui les sépare. Là où la première (la technique) cherche la maîtrise, la seconde (la science) se veut plus résolument théorique.' },
            { ref: 'Phase de discussion', body: 'Le candidat ou la candidate pourrait montrer que cette distinction classique entre la science et la technique ne correspond plus à l’évolution des savoirs technoscientifiques. Elle n’est en fait que de principe. En effet, non seulement la science elle-même s’est technicisée en se dotant d’objets techniques de plus en plus sophistiqués, mais en plus elle est désormais au service des industriels et des États qui ont des objectifs aux antipodes de la connaissance pure et désintéressée, caractéristique qui lui était jusque-là attribuée.' }
          ]
        },
        {
          label: 'Canevas · Ce qui sera particulièrement apprécié',
          items: [
            { body: 'On appréciera particulièrement l’effort de la candidate ou du candidat qui irait jusqu’à montrer que si la science est devenue technoscience parce qu’orientée par des logiques commerciales, ceci n’est pas en soi une fatalité et qu’il n’est pas contradictoire d’envisager une technoscience qui ne soit pas au service d’intérêts particuliers mais qui viserait l’épanouissement de l’homme.' },
            { body: 'Il ne sera pas toléré une restitution mécanique du cours sur science et technique.' }
          ]
        }
      ]
    }
  ]
};
