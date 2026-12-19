/**
 * BAC 2026, Philosophie, séries S1 · S2 · S3 · S1A · S2A · S4 · S5, 1er groupe, session normale (Office du Baccalauréat, code 2026GS03NA0108).
 * Transcription de l'épreuve et du canevas officiel d'évaluation :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-Philo-S-1erGr__2026-06_PHILO-S-1ER-GR-26.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Canv-Philo-L-1erGr__2026-06_Canevas-Bac-philo-2026.doc-1.pdf  (pages 6 à 9, « Sujets du premier groupe : séries S1 - S1A - S2 - S2A - S4 - S5 »)
 * Concordance vérifiée : mêmes trois sujets (science et subjectivité ; philosophie et culture ; texte de Max Weber).
 * Le canevas (Dakar, 30 juin 2026) est le document remis aux correcteurs : il tient lieu de corrigé officiel. Le fichier porte l'intitulé
 * « Baccalauréat 2016 » (coquille de l'original, non reproduite) et ne mentionne pas la série S3, pourtant citée par l'épreuve.
 * Le canevas ne publie pas de problématique pour le commentaire de texte de Weber : seules la structure du texte, l'explication et la discussion sont reproduites.
 * La grille d'évaluation (A 07 · B 08 · C 05 points) est celle du canevas, valable pour les séries L et S.
 */
const r = String.raw;

export const BAC_S_PHILO_2026_OFFICE = {
  id: 'bac-s-philo-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'philosophie',
  subjectSlug: 'philosophie',
  subjectLabel: 'Philosophie',
  typeEpreuve: 'lettres_sh',
  series: 'Terminale S1 · S2 · S3 · S1A · S2A · S4 · S5',
  seriesCodes: ['S1', 'S2'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Canevas officiel de correction',
  title: 'BAC 2026 — Philosophie S1-S2-S3-S1A-S2A-S4-S5 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et canevas officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète de Philosophie (4 h) : deux dissertations (la science doit-elle exclure toute subjectivité ? ; la philosophie doit-elle s’affranchir de la culture ?) et un commentaire de texte de Max Weber sur l’art et la science, avec le canevas officiel d’évaluation remis aux correcteurs.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GS03NA0108',
    duree: '4 heures',
    series: 'S1 – S2 – S3 – S1A – S2A – S4 – S5',
    coef: 'Coef. 2',
    discipline: 'P H I L O S O P H I E',
    notice: 'I. Dissertations (un sujet au choix) · II. Commentaire (expliquer et discuter le texte). Barème du canevas : A 07 points · B 08 points · C 05 points.'
  },
  exercises: [
    {
      id: 'bac-s-philo26o-s1',
      partLabel: 'I. Dissertations',
      title: 'SUJET 1',
      pointsLabel: '20 points',
      introBlock: 'La science doit-elle exclure toute subjectivité ?',
      inkSolution: [
        {
          label: 'Canevas · Problématique',
          points: '20 points',
          items: [
            { body: 'Le sujet invite à s’interroger sur la nature de la connaissance scientifique et sur les conditions de son objectivité. Ce critère se présente comme une exigence nécessaire à toute démarche scientifique qui devrait exclure tout ce qui relève du sujet et qui renverrait à ses sentiments, ses valeurs, ses intuitions, ses préjugés, ses manières personnelles de penser… c’est-à-dire la subjectivité.' },
            { body: 'Cette dernière apparaît en fait comme source d’erreurs, de biais qui semble devoir être totalement éliminée pour garantir la validité de toute science.' },
            { body: 'Cependant, une telle vision ne devrait-elle pas être remise en cause ? La subjectivité, d’emblée perçue comme un obstacle épistémologique, ne peut-elle pas se révéler comme plutôt un moteur, ce qui motive la recherche, la découverte ? De quelle subjectivité s’agirait-il dès lors ?' },
            { body: 'La subjectivité du chercheur, traduite dans ses passions, son imagination créatrice, voire son inspiration, n’est-elle pas en réalité ce qui féconde et fait progresser la connaissance scientifique ?' }
          ]
        },
        {
          label: 'Canevas · Compétences attendues',
          items: [
            { body: 'Il est attendu du candidat ou de la candidate un effort d’analyse conceptuelle portant sur les expressions et termes-clés du sujet : (« La science », « doit-elle », « exclure », « toute subjectivité »).' },
            { ref: 'La science', body: 'Connaissance rationnelle, méthodique, objective, universelle, visant la vérité par des procédés rigoureux.' },
            { ref: 'Doit-elle', body: 'Établit une obligation, une norme épistémologique, une exigence de méthode.' },
            { ref: 'Exclure', body: 'Bannir, rejeter totalement, éliminer.' },
            { ref: 'Toute subjectivité', body: 'Ce qui relève du sujet singulier — sentiments, opinions, valeurs, intuitions, préjugés, contexte culturel, biais cognitifs. Le terme « toute » est crucial : il exprime la radicalisation de la question.' },
            { body: 'Le candidat ou la candidate pourrait partir de la thèse implicite qui donne à penser que la science, caractérisée par l’objectivité, devrait exclure toute subjectivité. Cette thèse se fonde sur l’idée que la subjectivité, traduisant le coefficient personnel du sujet, ne peut se révéler que comme un obstacle, un frein à la science, à son universalité.' },
            { body: 'Cependant, le candidat ou la candidate pourrait se poser la question suivante : la science, produit d’un sujet socialement et historiquement situé, peut-elle exclure toute subjectivité comme si elle était désincarnée ? Exclure toute forme de subjectivité, n’est-ce pas, au fond, nier toute possibilité de découverte scientifique ?' },
            { body: 'Il ou elle pourrait montrer en effet que la subjectivité, loin d’être forcément un obstacle à la science, pourrait bien en constituer une condition. La science, son évolution, ses découvertes sont-elles possibles sans l’intuition, l’imagination, la passion de la recherche du scientifique ?' }
          ]
        },
        {
          label: 'Canevas · Ce qui sera particulièrement apprécié',
          items: [
            { body: 'On appréciera particulièrement le candidat ou la candidate qui opérerait un véritable dépassement de l’opposition initiale et qui irait jusqu’à montrer qu’au fond, sans la subjectivité, il ne peut y avoir d’objectivité, cette dernière étant le résultat d’un travail du scientifique sur lui-même, un effort de distanciation par rapport à sa personnalité.' },
            { body: 'Il ne sera pas toléré une restitution mécanique du cours sur la science.' }
          ]
        },
        {
          label: 'Canevas · Critères d’évaluation de la dissertation',
          points: 'A 07 · B 08 · C 05',
          items: [
            { ref: 'Conceptualisation et problématisation', body: '- Analyser correctement les termes du sujet\n- Dégager une problématique pertinente\n- Traiter le sujet tel qu’il est posé\n- Donner au sujet une extension suffisante' },
            { ref: 'Argumentation', body: '- Formuler un certain nombre d’idées précises et pertinentes (et non des lieux communs ou des généralités)\n- Bien délimiter les idées importantes et en pousser la logique jusqu’à son terme\n- Intégrer des références bien commentées\n- Élaborer progressivement une réponse à la question posée (cohérence)\n- Prendre en charge les thèses opposées à celles que l’on défend ; comprendre qu’elles peuvent être pensées et argumentées\n- Faire le bilan de l’analyse et répondre à la question soulevée par le sujet' },
            { ref: 'Communication', body: '- Poser clairement le problème dans l’introduction\n- Équilibrer les parties et soigner la présentation\n- Traiter une idée par alinéa ; la développer de manière cohérente\n- Utiliser à bon escient les mots de liaison, les citations et les exemples\n- Rédiger la dissertation dans une langue correcte et un style précis' }
          ]
        }
      ]
    },
    {
      id: 'bac-s-philo26o-s2',
      partLabel: 'I. Dissertations',
      title: 'SUJET 2',
      pointsLabel: '20 points',
      introBlock: 'La philosophie doit-elle s’affranchir de la culture ?',
      inkSolution: [
        {
          label: 'Canevas · Problématique',
          points: '20 points',
          items: [
            { body: 'Le sujet invite à réfléchir sur les rapports entre la philosophie et la culture. La philosophie apparaît comme une démarche critique qui interroge les croyances, les valeurs et les représentations afin de rechercher une vérité fondée sur la raison. Cette exigence semble lui imposer une prise de distance à l’égard des traditions culturelles dont elle hérite.' },
            { body: 'Cependant, toute philosophie ne naît-elle pas dans une langue, une époque, une société et une culture déterminées ? Les questions qu’elle pose, les concepts qu’elle élabore et les problèmes qu’elle examine ne s’inscrivent-ils pas toujours dans un contexte historique et culturel déterminé ?' },
            { body: 'Dès lors, la philosophie peut-elle réellement s’affranchir de la culture sans se vider de son essence ? Son ambition d’universalité exige-t-elle une rupture avec toute appartenance culturelle ou suppose-t-elle plutôt une mise à distance critique permettant de dépasser, sans les nier, les déterminations culturelles ? Autrement dit, la philosophie doit-elle rompre avec la culture ou transformer celle-ci en objet de réflexion critique afin d’accéder à une pensée plus universelle ?' }
          ]
        },
        {
          label: 'Canevas · Compétences attendues',
          items: [
            { body: 'Il est attendu du candidat ou de la candidate un effort d’analyse conceptuelle portant sur les expressions et termes-clés du sujet : « La philosophie », « doit-elle », « s’affranchir », « de la culture ».' },
            { ref: 'La philosophie', body: 'Recherche rationnelle et critique de la vérité, pensée réflexive visant l’universel ; démarche rationnelle, critique et réflexive qui consiste à interroger les fondements des connaissances, des valeurs, des croyances et de l’existence humaine.' },
            { ref: 'Doit-elle', body: 'Établit une obligation, une exigence normative ou une nécessité.' },
            { ref: 'S’affranchir', body: 'Se libérer, se dégager, s’émanciper, prendre de la distance, rompre avec, conquérir une autonomie.' },
            { ref: 'La culture', body: 'Ensemble des valeurs, des croyances, des langues, des savoirs, des traditions, des institutions, des productions, des pratiques et des modes de vie qui façonnent l’homme et caractérisent une société.' },
            { body: 'Dans la phase de validation, le candidat ou la candidate pourrait montrer que la philosophie exige une prise de distance critique à l’égard des opinions, des préjugés, des traditions et des croyances héritées. En soumettant la culture à l’examen de la raison, elle refuse d’accepter comme vraies ou légitimes des idées au seul motif qu’elles sont culturellement admises. Il ou elle pourrait également montrer que cette exigence critique permet à la philosophie de rechercher des principes susceptibles de dépasser les particularismes culturels pour s’inscrire dans l’universel.' },
            { body: 'Dans la phase critique, le candidat ou la candidate pourrait s’interroger sur la possibilité même d’une philosophie totalement indépendante de toute culture. Toute pensée ne s’élabore-t-elle pas dans une langue, une histoire et un univers symbolique particuliers ? Les questions philosophiques elles-mêmes ne sont-elles pas souvent suscitées par des préoccupations culturelles, sociales ou historiques ? Il ou elle pourrait également montrer que les différentes traditions philosophiques témoignent de la diversité des contextes dans lesquels la raison s’exerce, sans que cette diversité empêche le dialogue entre les cultures.' }
          ]
        },
        {
          label: 'Canevas · Ce qui sera particulièrement apprécié',
          items: [
            { body: 'On appréciera particulièrement le candidat ou la candidate qui irait jusqu’à montrer qu’une philosophie qui s’attache à problématiser des notions scientifiques (les nombres, les figures géométriques, les connecteurs logiques…) comme la rigueur de la démarche mathématique, l’expérimentation en laboratoire, s’il s’en tient uniquement à son objet, n’exprimerait en rien ses appartenances culturelles de la même manière que la science dont elle parle n’est liée à aucune culture. Une épistémologie des mathématiques, par exemple, peut être parfaitement indépendante de toute culture singulière.' },
            { body: 'Il ne sera pas toléré une restitution mécanique des cours sur philosophie, nature et culture.' }
          ]
        },
        {
          label: 'Canevas · Critères d’évaluation de la dissertation',
          points: 'A 07 · B 08 · C 05',
          items: [
            { ref: 'Conceptualisation et problématisation', body: '- Analyser correctement les termes du sujet\n- Dégager une problématique pertinente\n- Traiter le sujet tel qu’il est posé\n- Donner au sujet une extension suffisante' },
            { ref: 'Argumentation', body: '- Formuler un certain nombre d’idées précises et pertinentes (et non des lieux communs ou des généralités)\n- Bien délimiter les idées importantes et en pousser la logique jusqu’à son terme\n- Intégrer des références bien commentées\n- Élaborer progressivement une réponse à la question posée (cohérence)\n- Prendre en charge les thèses opposées à celles que l’on défend ; comprendre qu’elles peuvent être pensées et argumentées\n- Faire le bilan de l’analyse et répondre à la question soulevée par le sujet' },
            { ref: 'Communication', body: '- Poser clairement le problème dans l’introduction\n- Équilibrer les parties et soigner la présentation\n- Traiter une idée par alinéa ; la développer de manière cohérente\n- Utiliser à bon escient les mots de liaison, les citations et les exemples\n- Rédiger la dissertation dans une langue correcte et un style précis' }
          ]
        }
      ]
    },
    {
      id: 'bac-s-philo26o-s3',
      partLabel: 'II. Commentaire',
      title: 'EXPLIQUEZ ET DISCUTEZ LE TEXTE SUIVANT',
      pointsLabel: '20 points',
      introBlock: r`Une œuvre d’art vraiment « achevée » ne sera jamais surpassée et ne vieillira jamais. Chaque spectateur pourra personnellement apprécier différemment sa signification, mais jamais personne ne pourra dire d’une œuvre vraiment « achevée » du point de vue artistique qu’elle a été « surpassée » par une autre œuvre également « achevée ». Dans le domaine de la science au contraire chacun sait que son œuvre aura vieilli d’ici dix, vingt ou cinquante ans. […]. C’est que toute œuvre scientifique « achevée » n’a d’autre sens que celui de faire naître de nouvelles « questions » : elle demande donc à être « dépassée » et à vieillir. Celui qui veut servir la science doit se résigner à ce sort.

Max WEBER`,
      inkSolution: [
        {
          label: 'Canevas · Structure du texte',
          points: '20 points',
          items: [
            { body: 'Ce texte invite à réfléchir à une comparaison entre l’art et la science sous le signe de leur rapport au temps. L’auteur montre que si une œuvre d’art ne peut être dépassée par une autre, parce que sa signification est fonction de l’appréciation toujours particulière dont elle peut faire l’objet, ce qui en fait une source inépuisable de sens, les théories scientifiques, elles, sont destinées à être contredites par d’autres, plus complètes.' },
            { body: 'En art, certaines œuvres du passé, comme la Joconde, par exemple, continuent d’exercer leur puissance de fascination, tandis que la théorie galiléenne du mouvement a été réfutée par la relativité d’Einstein. Ce qui veut dire que si le temps n’affecte en rien l’œuvre d’art, il condamne les théories scientifiques à entrer dans une logique de réfutation qui fait que la plus récente abolit ou intègre toujours les plus anciennes. L’homme de science qui comprend cette dialectique des théories scientifiques n’entre pas en compétition avec les artistes, parce qu’il sait que cette forclusion des théories n’est pas un mal, mais ce qui assure le progrès de la science.' },
            { ref: 'Premier mouvement', body: 'Il définit l’œuvre d’art comme défiant le temps. Une œuvre d’art authentiquement « achevée » ne saurait être artistiquement dépassée, puisque son appréciation demeure toujours ouverte à la diversité des interprétations, ce qui veut dire qu’en art il n’y a pas de progrès.' },
            { ref: 'Second mouvement', body: 'L’auteur montre que la science fonctionne selon une logique différente. Toute œuvre scientifique est appelée à vieillir parce que le progrès scientifique consiste précisément à produire des connaissances nouvelles qui dépassent les précédentes. Le scientifique doit accepter que son travail ouvre la voie à d’autres recherches.' }
          ]
        },
        {
          label: 'Canevas · Explication',
          items: [
            { body: 'Dans la phase d’explication, le candidat ou la candidate devra montrer que, pour Weber, la différence fondamentale entre l’art et la science réside dans leur rapport au temps et au progrès. Une œuvre d’art conserve sa valeur esthétique indépendamment des œuvres qui lui succèdent, tandis qu’une œuvre scientifique est destinée à être dépassée parce que la recherche scientifique est un processus cumulatif qui ouvre sans cesse de nouveaux questionnements.' },
            { body: 'Il ou elle devra également expliquer que le dépassement des connaissances scientifiques ne traduit pas leur échec mais constitue la condition même du progrès scientifique.' }
          ]
        },
        {
          label: 'Canevas · Discussion et ce qui sera particulièrement apprécié',
          items: [
            { body: 'Dans la discussion, le candidat ou la candidate pourrait s’interroger sur la portée de cette opposition. Peut-on affirmer qu’une œuvre d’art n’est jamais dépassée alors que les courants artistiques renouvellent profondément les formes d’expression ? À l’inverse, certaines découvertes scientifiques fondamentales ne conservent-elles pas une valeur durable malgré les progrès ultérieurs ?' },
            { body: 'Le candidat ou la candidate pourrait également examiner si les frontières entre art et science sont aussi tranchées que le suggère le texte. La création scientifique ne suppose-t-elle pas également parfois une part d’imagination et de créativité ? L’art lui-même ne connaît-il pas des formes d’évolution et de renouvellement ?' },
            { body: 'Il ou elle devra enfin montrer que le texte met surtout en évidence deux conceptions différentes de l’accomplissement d’une œuvre : dans l’art, l’œuvre atteint une plénitude esthétique qui demeure, tandis qu’en science, la théorie trouve son accomplissement en ouvrant la voie à de nouvelles recherches.' },
            { body: 'On appréciera particulièrement le candidat ou la candidate qui percevrait que la problématique posée par Weber ne porte pas principalement sur l’art et la science, mais sur la nature du progrès scientifique. L’opposition avec l’art n’est qu’un procédé argumentatif destiné à faire ressortir l’idée centrale selon laquelle une œuvre scientifique trouve son accomplissement précisément dans le fait d’être dépassée parce qu’elle suscite de nouvelles questions.' },
            { body: 'Il ne sera pas admis que le texte soit un prétexte pour se livrer à une restitution mécanique du cours sur la science et l’art.' }
          ]
        },
        {
          label: 'Canevas · Critères d’évaluation de l’explication de texte',
          points: 'A 07 · B 08 · C 05',
          items: [
            { ref: 'Conceptualisation et problématisation', body: '- Lire, comprendre et analyser correctement le texte\n- Dégager clairement l’idée générale\n- Expliciter clairement les idées du texte\n- Circonscrire son analyse dans les limites du texte' },
            { ref: 'Argumentation', body: '- Mettre en évidence l’idée générale et sa corrélation avec les idées secondaires (autres idées du texte)\n- Délimiter les idées du texte\n- Intégrer des références bien choisies et les expliquer\n- Avoir une attitude critique à l’égard du texte' },
            { ref: 'Communication', body: '- Dégager clairement l’idée générale\n- Équilibrer les différentes parties en fonction des différents aspects du problème abordé dans le texte\n- Rédiger une conclusion qui fasse le bilan de la réflexion\n- Rédiger le commentaire dans une langue correcte, dans un style concis et précis' }
          ]
        }
      ]
    }
  ]
};
