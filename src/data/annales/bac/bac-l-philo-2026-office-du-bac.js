/**
 * BAC 2026, Philosophie, séries L1a · L1b · L2 · LA · L’1, 1er groupe, session normale (Office du Baccalauréat, code 2026GL02NA0107).
 * Transcription de l'épreuve et du canevas officiel d'évaluation :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-Philo-L-1erGr__2026-06_PHILO-L-1ER-GR.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Canv-Philo-L-1erGr__2026-06_Canevas-Bac-philo-2026.doc-1.pdf
 * Concordance vérifiée : mêmes trois sujets (gouvernants vertueux ou lois justes ; langage et pouvoir ; Gusdorf, science et philosophie).
 * Le canevas (Dakar, 30 juin 2026) est le document remis aux correcteurs : il tient lieu de corrigé officiel. Son intitulé porte
 * « Baccalauréat 2016 » (coquille de l'original, non reproduite). Les sujets des séries S qui figurent dans le même fichier
 * (science et subjectivité, philosophie et culture, texte de Weber) ne sont pas repris ici.
 */
const r = String.raw;

export const BAC_L_PHILO_2026_OFFICE = {
  id: 'bac-l-philo-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'philosophie',
  subjectSlug: 'philosophie',
  subjectLabel: 'Philosophie',
  typeEpreuve: 'lettres_sh',
  series: 'Terminale L1a · L1b · L2 · LA · L’1',
  seriesCodes: ['L1', 'L2'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Canevas officiel de correction',
  title: 'BAC 2026 — Philosophie L · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: '6 (L1a, L1b, L2, LA) / 4 (L’1)',
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et canevas officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète de Philosophie (4 h) : deux dissertations (gouvernants vertueux ou lois justes ; le langage, instrument de pouvoir ?) et un commentaire de texte de Georges Gusdorf sur la science et la philosophie, avec le canevas officiel d’évaluation remis aux correcteurs.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GL02NA0107',
    duree: '4 heures',
    series: 'L1a – L1b – L2 – LA',
    coef: 'Coef. 6 · Série L’1 : coef. 4',
    discipline: 'P H I L O S O P H I E',
    notice: 'I. Dissertations (un sujet au choix) · II. Commentaire (expliquer et discuter le texte). Barème du canevas : A 07 points · B 08 points · C 05 points.'
  },
  exercises: [
    {
      id: 'bac-l-philo26o-s1',
      partLabel: 'I. Dissertations',
      title: 'SUJET 1',
      pointsLabel: '20 points',
      introBlock: 'Vaut-il mieux être gouverné par un homme vertueux ou par des lois justes ?',
      inkSolution: [
        {
          label: 'Canevas · Problématique',
          points: '20 points',
          items: [
            { body: 'Le sujet invite à réfléchir sur le fondement du politique. Il s’agit de voir si une bonne gouvernance politique, sociale et économique devrait être assurée par des hommes vertueux ou par des lois justes. En d’autres termes, dans le domaine de la gouvernance, faut-il préférer la vertu à la règle de droit ?' },
            { body: 'Un gouvernement dirigé par un homme vertueux n’est-il pas le gage d’une vie collective fondée sur la sagesse et garantissant l’épanouissement de chacun-e ?' },
            { body: 'Mais un homme vertueux est-il infaillible ? Et si cet homme disparaît ? Qu’est-ce qu’un fondement politique qui pourrait ne durer que le temps d’une vie ?' },
            { body: 'Ne faudrait-il pas dans ce cas envisager un fondement du pouvoir politique qui s’exprimerait par des lois justes, impersonnelles, qui s’appliqueraient à tous en assurant la continuité de la vie publique ?' },
            { body: 'Toutefois, les lois même justes ne valent-elles que par les hommes et les femmes qui les appliquent ? En d’autres termes, une loi juste ne peut-elle pas être manipulée ou mal interprétée à dessein ?' },
            { body: 'Mais cette opposition établie par le sujet est-elle indépassable ? Des lois justes ne nécessitent-elles pas des hommes vertueux pour les mettre en application ?' }
          ]
        },
        {
          label: 'Canevas · Compétences attendues',
          items: [
            { body: 'Le ou la candidat(e) devra procéder à l’analyse des notions et expressions-clés (« vaut-il mieux », « être gouverné », « homme vertueux », « lois justes »).' },
            { ref: 'Vaut-il mieux', body: 'Est-il préférable ? Est-il plus judicieux ? Est-il plus avantageux ? Est-il plus efficient ?' },
            { ref: 'Être gouverné', body: 'Être soumis, dirigé par un pouvoir politique qui administre, légifère pour la vie collective…' },
            { ref: 'Homme vertueux', body: 'Personne qui se distingue par son intégrité, sa droiture et une disposition certaine à faire le bien…' },
            { ref: 'Lois justes', body: 'Règles juridiques qui expriment, protègent et garantissent les droits fondamentaux des individus, l’intérêt général ; qui impliquent, dans leur formulation, la participation active des administré-e-s…' },
            { body: 'Le ou la candidate pourrait soutenir la thèse selon laquelle une gouvernance des hommes, pour être bonne et efficiente, nécessiterait la direction d’un homme vertueux, intègre, n’ayant comme souci que l’intérêt général et toujours disposé à faire le bien au profit des administrés.' },
            { body: 'Il ou elle devra cependant interroger la pertinence d’une telle idée en mettant par exemple en exergue le fait que cet homme vertueux soit naturellement faillible et qu’en outre, rien ne puisse garantir la continuité d’une telle gouvernance s’il venait à disparaître.' },
            { body: 'Il s’agirait alors d’envisager la possibilité qu’en réalité, une bonne gouvernance soit fondée sur des lois justes qui offrent l’intérêt d’être impersonnelles, impartiales et garantissant la stabilité et la continuité.' },
            { body: 'Il ou elle devra toutefois examiner les limites éventuelles d’une telle position. Dans le cadre des lois justes, ne peut-il pas arriver que souvent celles et ceux qui sont appelés à les appliquer commettent des injustices liées soit, par exemple, à des pouvoirs d’argent ou qu’ils obéissent à des pouvoirs politiques ou autres ?' },
            { body: 'Le candidat ou la candidate devra alors dépasser cette opposition, pour montrer que la garantie d’une bonne gouvernance doit reposer sur des lois justes mises en œuvre par des hommes et des femmes vertueux.' }
          ]
        },
        {
          label: 'Canevas · Ce qui sera particulièrement apprécié',
          items: [
            { body: 'On appréciera particulièrement que le candidat ou la candidate aille jusqu’à montrer qu’en réalité toute bonne gouvernance devrait également reposer sur une réelle participation citoyenne, fondement d’une opinion publique éclairée et responsable, qui, en définitive, en constituerait le meilleur garant. En d’autres termes, des citoyens éclairés sont le meilleur contrepouvoir à l’arbitraire des institutions politiques et juridiques.' },
            { body: 'Il ne sera pas toléré du candidat ou de la candidate qu’il ou qu’elle se livre à une restitution mécanique du cours sur l’État.' }
          ]
        },
        {
          label: 'Canevas · Critères d’évaluation de la dissertation',
          points: 'A 07 · B 08 · C 05',
          items: [
            { ref: 'Conceptualisation et problématisation', body: '- Analyser correctement les termes du sujet\n- Dégager une problématique pertinente\n- Traiter le sujet tel qu’il est posé\n- Donner au sujet une extension suffisante', bareme: 'A · 07 points' },
            { ref: 'Argumentation', body: '- Formuler un certain nombre d’idées précises et pertinentes (et non des lieux communs ou des généralités)\n- Bien délimiter les idées importantes et en pousser la logique jusqu’à son terme\n- Intégrer des références bien commentées\n- Élaborer progressivement une réponse à la question posée (cohérence)\n- Prendre en charge les thèses opposées à celles que l’on défend ; comprendre qu’elles peuvent être pensées et argumentées\n- Faire le bilan de l’analyse et répondre à la question soulevée par le sujet', bareme: 'B · 08 points' },
            { ref: 'Communication', body: '- Poser clairement le problème dans l’introduction\n- Équilibrer les parties et soigner la présentation\n- Traiter une idée par alinéa ; la développer de manière cohérente\n- Utiliser à bon escient les mots de liaison, les citations et les exemples\n- Rédiger la dissertation dans une langue correcte et un style précis', bareme: 'C · 05 points' }
          ]
        }
      ]
    },
    {
      id: 'bac-l-philo26o-s2',
      partLabel: 'I. Dissertations',
      title: 'SUJET 2',
      pointsLabel: '20 points',
      introBlock: 'Le langage est-il un instrument de pouvoir ?',
      inkSolution: [
        {
          label: 'Canevas · Problématique',
          points: '20 points',
          items: [
            { body: 'La question invite à réfléchir sur le pouvoir que le langage pourrait conférer aux humains : ce pouvoir qui pourrait être entendu au sens d’une capacité à faire agir ou à se faire obéir. Dans certaines conditions, le langage ne peut-il pas apparaître comme une redoutable arme de manipulation et de domination ?' },
            { body: 'Inversement, ne peut-il pas neutraliser le pouvoir de la violence en instaurant les conditions de possibilité d’une entente entre des parties en conflit ? Mais ce pouvoir est-il absolu ? Ne peut-il pas aussi se révéler inefficace dans la résolution des conflits ?' }
          ]
        },
        {
          label: 'Canevas · Compétences attendues',
          items: [
            { body: 'Le candidat ou la candidate devra analyser les notions suivantes : « langage », « instrument de pouvoir ».' },
            { ref: 'Langage', body: 'Le langage est défini philosophiquement comme un système de signes (vocaux, graphiques ou gestuels) utilisé intentionnellement pour exprimer des pensées et communiquer avec autrui ; capacité universelle et innée propre à l’être humain d’exprimer une pensée et de communiquer au moyen d’un système de signes qui peuvent être vocaux, gestuels, graphiques…' },
            { ref: 'Instrument de pouvoir', body: 'Un moyen, un dispositif matériel ou symbolique utilisé pour exercer, légitimer ou représenter l’autorité ; désigne tout moyen, qu’il soit concret, institutionnel ou symbolique, utilisé par un individu, un groupe ou un État pour exercer son influence, imposer sa volonté, maintenir son autorité ou contrôler une population.' },
            { ref: 'Phase de validation', body: 'Le candidat ou la candidate devra montrer en quoi le langage pourrait être considéré comme un instrument de pouvoir, pouvoir compris comme une emprise sur les conduites : capacité de contraindre, d’influencer, de faire agir ou d’imposer l’obéissance. Il pourrait également, par exemple, avoir un rôle social consistant à aplanir les divergences, à instaurer la confiance entre les individus et à mettre en place les conditions permettant d’envisager les conflits, inévitables dans toute société, autrement que par la destruction de l’adversaire.' },
            { ref: 'Discussion', body: 'Le candidat ou la candidate pourrait se demander si ce pouvoir que l’on confère au langage ne lui serait pas extérieur et n’appartiendrait pas, de fait, au locuteur. Il se pourrait bien qu’un individu, investi d’un certain statut social, produise par son langage des effets qui proviendraient de sa position dans la hiérarchie sociale. Par exemple, le griot dans la société traditionnelle qui avait un pouvoir qui pouvait se manifester dans ses discours, ou encore un homme politique influent ?' }
          ]
        },
        {
          label: 'Canevas · Ce qui sera particulièrement apprécié',
          items: [
            { body: 'On appréciera particulièrement que le candidat ou la candidate perçoive, entre autres, l’idée selon laquelle le véritable pouvoir du langage à instaurer une vie sociale harmonieuse est tributaire de l’attitude des interlocuteurs qui peuvent rester figés dans des positions partisanes ou dictées par des intérêts antagoniques.' },
            { body: 'Il ne sera pas toléré du candidat ou de la candidate qu’il ou qu’elle se livre à une restitution mécanique du cours sur langage et culture.' },
            { body: 'Critères d’évaluation : ceux de la dissertation (voir le sujet 1) ; grille A 07 points · B 08 points · C 05 points.' }
          ]
        }
      ]
    },
    {
      id: 'bac-l-philo26o-s3',
      partLabel: 'II. Commentaire',
      title: 'EXPLIQUEZ ET DISCUTEZ LE TEXTE SUIVANT',
      pointsLabel: '20 points',
      introBlock: r`Chaque fois que la science apporte des résultats qui peuvent avoir une influence sur les conditions de l’existence humaine, — qu’il s’agisse de la fécondation artificielle ou de la bombe à hydrogène, — il faut faire appel à une autre sagesse pour mettre en place, non sans peine, la nouvelle acquisition et l’appliquer en quelque sorte à l’existence concrète. Le monde humain n’est pas seulement un monde d’objectivité matérielle. Il est aussi un monde de valeurs, et les valeurs doivent toujours intervenir pour interpréter, autoriser les éléments de fait.

La mission de la philosophie est justement d’assurer cette reprise de la matérialité des faits par l’existence humaine. Autrement dit, la science est impuissante à se donner par ses propres moyens son origine et sa fin. Cette fonction d’intégration et de totalité est la fonction même de la philosophie. Elle se propose de donner un sens global à l’existence de l’homme dans le monde, admettant à cette fin tous les chiffres, mais pour les mettre en place en vertu de son pouvoir discrétionnaire.

Georges GUSDORF`,
      inkSolution: [
        {
          label: 'Canevas · Problématique',
          points: '20 points',
          items: [
            { body: 'Ce texte invite à réfléchir sur la nature des rapports entre la science et la philosophie. Quand les théories scientifiques se traduisent en applications techniques (« fécondation artificielle, bombe à hydrogène »), elles affectent nécessairement la vie des humains en soulevant des interrogations auxquelles la science, en tant que science, ne peut apporter des réponses satisfaisantes (« la science est impuissante à se donner par ses propres moyens son origine et sa fin »).' },
            { body: 'En effet, au-delà de ce qui, en l’humain, relève de l’ordre de la nature et est susceptible d’être objectivé par les sciences expérimentales (« le monde humain n’est pas seulement un monde d’objectivité matérielle »), il existe un domaine de valeurs et de croyances qui dessinent un horizon de sens que seule la philosophie est en mesure d’instituer et d’interroger (« une autre sagesse »). D’après le texte, la mission de la philosophie est de définir ces finalités qui font défaut à la pratique scientifique, ce qui revient à fournir aux humains une vision unifiée du réel (« un sens global à l’existence de l’homme dans le monde ») qui intègre les résultats de la science et les sagesses et valeurs produites par les sociétés.' }
          ]
        },
        {
          label: 'Canevas · Structure du texte',
          items: [
            { ref: 'Premier mouvement', body: 'Il est question de l’irréductibilité des résultats techniques de la science et de l’univers des valeurs, ce qui rend indispensable l’intervention de ce que l’auteur appelle « une autre sagesse ».' },
            { ref: 'Second mouvement', body: 'Le texte montre que c’est à la philosophie que revient cette fonction de suppléer aux insuffisances de la science en produisant les concepts qui permettent de donner une vision unifiée de la réalité.' }
          ]
        },
        {
          label: 'Canevas · Discussion et ce qui sera particulièrement apprécié',
          items: [
            { body: 'Dans la discussion, le candidat ou la candidate pourrait se demander si le rapport unilatéral défini ici par Gusdorf ne devrait pas être interrogé. Les résultats scientifiques, les grandes découvertes scientifiques ne définissent-ils pas de nouvelles conditions d’exercice de la philosophie ? En effet, il arrive très souvent que certaines grandes découvertes scientifiques ou technologiques obligent à poser les questions philosophiques de façon tout à fait nouvelle (exemples : la découverte de l’inconscient en psychanalyse qui amène à repenser les notions de liberté, de responsabilité ; la biologie moléculaire et la question de la définition de l’homme ; la révolution du numérique et de l’intelligence artificielle à propos de la question : qu’est-ce que penser ?).' },
            { body: 'Sous cet angle, les relations entre philosophie et science ne devraient-elles pas être pensées sous le mode de la complémentarité ?' },
            { body: 'On appréciera particulièrement que le candidat ou la candidate aille jusqu’à montrer que les scientifiques eux-mêmes puissent produire une réflexion sur leur propre pratique.' },
            { body: 'Il ne sera pas admis que la candidate ou le candidat se livre à une restitution mécanique du cours sur la science.' }
          ]
        },
        {
          label: 'Canevas · Critères d’évaluation de l’explication de texte',
          points: 'A 07 · B 08 · C 05',
          items: [
            { ref: 'Conceptualisation et problématisation', body: '- Lire, comprendre et analyser correctement le texte\n- Dégager clairement l’idée générale\n- Expliciter clairement les idées du texte\n- Circonscrire son analyse dans les limites du texte', bareme: 'A · 07 points' },
            { ref: 'Argumentation', body: '- Mettre en évidence l’idée générale et sa corrélation avec les idées secondaires (autres idées du texte)\n- Délimiter les idées du texte\n- Intégrer des références bien choisies et les expliquer\n- Avoir une attitude critique à l’égard du texte', bareme: 'B · 08 points' },
            { ref: 'Communication', body: '- Dégager clairement l’idée générale\n- Équilibrer les différentes parties en fonction des différents aspects du problème abordé dans le texte\n- Rédiger une conclusion qui fasse le bilan de la réflexion\n- Rédiger le commentaire dans une langue correcte, dans un style concis et précis', bareme: 'C · 05 points' }
          ]
        }
      ]
    }
  ]
};
