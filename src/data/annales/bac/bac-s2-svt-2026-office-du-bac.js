/**
 * BAC 2026, Sciences de la Vie et de la Terre S2-S2A-S4-S5, 1er groupe, session normale (Office du Baccalauréat, code 2026GS28NA0134).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-SVT-S2-1erGr__2026-07_SVT-S2-1ER-GR-26.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Corr-SVT-S2_-1erGR__2026-07_CORRIGE-SVT-S2.pdf
 * Concordance vérifiée : même code 2026GS28NA0134 sur l'épreuve et le corrigé, mêmes sujets (pollinisation et double fécondation ; hérédité liée à l'X avec diagnostic prénatal ; anticorps, immunité innée et antibiotiques).
 * Les figures (arbre généalogique, électrophorèse, schémas A et B du macrophage, schéma du sac embryonnaire) ne sont pas reproduites : elles sont décrites en texte.
 */
const r = String.raw;

export const BAC_S2_SVT_2026_OFFICE = {
  id: 'bac-s2-svt-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: 'Terminale S2 · S2A · S4 · S5',
  seriesCodes: ['S2'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2026 — SVT S2-S2A-S4-S5 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 6,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète : maîtrise des connaissances (pollinisation et double fécondation chez les angiospermes), exercice 1 (maladie héréditaire liée à l’X, électrophorèse et diagnostic prénatal) et exercice 2 (anticorps, immunité innée et association antibiotique-anticorps contre le staphylocoque doré).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GS28NA0134',
    duree: '4 heures',
    series: 'S2 – S2A – S4 – S5',
    coef: 'Coef. 6 (S2, S2A) · Coef. 5 (S4, S5)',
    discipline: 'S C I E N C E S   D E   L A   V I E   E T   D E   L A   T E R R E',
    notice: 'Le schéma du sac embryonnaire lors de la fécondation est attendu. La communication (plan, qualité de l’expression, présentation de la copie) est notée sur 2 points.'
  },
  exercises: [
    {
      id: 'bac-s2-svt26o-p1',
      title: 'I. MAÎTRISE DES CONNAISSANCES',
      pointsLabel: '05 points',
      introBlock: r`Dans la cour de l’école, ton camarade constate que les arbres en fleurs sont visités par de nombreux insectes pollinisateurs. Quelques jours plus tard, les fleurs laissent progressivement la place à des fruits. Il s’interroge sur le rôle exact de ces insectes dans la transformation des fleurs et sur les étapes qui conduisent à la formation des fruits. Pour mieux comprendre, il sollicite ton éclairage.

**CONSIGNE**

Rappelle la définition et les modalités de la pollinisation puis expose les transformations allant de la pollinisation à la fécondation chez les angiospermes.

Le schéma du sac embryonnaire lors de la fécondation est attendu.`,
      inkSolution: [
        {
          label: 'Introduction (0,75 pt)',
          items: [
            { body: 'Chez les angiospermes, le passage de la fleur au fruit nécessite, entre autres, la pollinisation et la formation des anthérozoïdes à l’origine de la double fécondation du sac embryonnaire.', bareme: '0,25 pt' },
            { body: 'Problème : qu’est-ce que la pollinisation ? Comment se déroule la double fécondation ?', bareme: '0,25 pt' },
            { body: 'Annonce du plan : nous allons d’abord rappeler la définition et les modalités de la pollinisation puis exposer le mécanisme de la double fécondation chez les angiospermes.', bareme: '0,25 pt' }
          ]
        },
        {
          label: 'I) Définition et modalités de la pollinisation',
          items: [
            { body: 'La pollinisation est le transport des grains de pollen des anthères déhiscentes jusqu’au stigmate du pistil.', bareme: '0,5 pt' },
            { body: 'Lorsque le grain de pollen est déposé sur le stigmate de la même fleur, on a une **pollinisation directe** (ou autopollinisation).', bareme: '0,5 pt' },
            { body: 'Lorsque le grain de pollen est déposé sur le stigmate d’une autre fleur, on parle de **pollinisation croisée** (ou allopollinisation).', bareme: '0,5 pt' },
            { body: 'Le transport peut être dû au vent (pollinisation anémophile), aux insectes (entomophile), à l’eau (hydrophile), aux oiseaux (ornithophile) ou à la chauve-souris (chiroptérophile).', bareme: '0,5 pt [0,25 pt × 2 agents]' }
          ]
        },
        {
          label: 'II) Transformations allant de la pollinisation jusqu’à la double fécondation du sac embryonnaire',
          items: [
            { body: 'Après son dépôt sur le stigmate du pistil, le grain de pollen germe et émet un **tube pollinique** qui progresse à travers le style.', bareme: '0,25 pt' },
            { body: 'À la fin de la croissance du tube pollinique, le noyau végétatif dégénère et la cellule génératrice se divise en deux **anthérozoïdes**.', bareme: '0,25 pt' },
            { body: 'Le tube pollinique passe par le micropyle puis dépose les anthérozoïdes dans une synergide. L’un des anthérozoïdes fusionne avec l’oosphère pour donner un **zygote principal** (à $2n$ chromosomes) ; l’autre fusionne avec la cellule centrale pour former un **œuf accessoire** (à $3n$ chromosomes). C’est la **double fécondation**, qui caractérise principalement les angiospermes.', bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Schéma du sac embryonnaire (01 pt)',
          items: [
            { body: 'Le schéma complet (non reproduit) montre le sac embryonnaire annoté lors de la double fécondation : tube pollinique passant par le micropyle, synergides, oosphère, cellule centrale à deux noyaux, antipodes, et les deux anthérozoïdes fusionnant l’un avec l’oosphère, l’autre avec la cellule centrale. Un schéma du sac embryonnaire annoté mais sans double fécondation est noté $0{,}5$ pt.', bareme: '01 pt' }
          ]
        },
        {
          label: 'Conclusion (0,5 pt)',
          items: [
            { body: 'La pollinisation est le transport des grains de pollen jusqu’au stigmate ; elle est généralement assurée par le vent ou par certains insectes. Elle précède la double fécondation, caractéristique principale des angiospermes.', bareme: '0,5 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s2-svt26o-ex1',
      title: 'II. COMPÉTENCES MÉTHODOLOGIQUES — EXERCICE 1',
      pointsLabel: '06 points',
      introBlock: r`**1.** L’arbre généalogique du document 1 est celui d’une famille 1 dont certains individus sont atteints par une maladie héréditaire déterminée par un allèle anormal.

**Document 1** (figure non reproduite ; cercle = femme, carré = homme, symbole plein = malade, losange = fœtus) :
- Génération I : I1 (homme malade) – I2 (femme saine).
- Génération II : enfants de I1 et I2 : II1 (femme saine) et II3 (homme malade). II2 (femme saine) est l’épouse de II3.
- Génération III : III2 (homme malade), fils de II2 et II3, marié à III1 (femme saine).
- Génération IV : enfants de III1 et III2 : IV1 (garçon sain), IV2 (fille saine) et un fœtus de sexe et d’état inconnus.`,
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            {
              num: '1.',
              text: 'Discute chacune des hypothèses suivantes :',
              subs: [
                { num: '•', text: 'hypothèse 1 : l’allèle responsable de la maladie est récessif porté par le chromosome sexuel X ;' },
                { num: '•', text: 'hypothèse 2 : l’allèle responsable de la maladie est dominant porté par le chromosome sexuel X ;' },
                { num: '•', text: 'hypothèse 3 : l’allèle responsable de la maladie est dominant porté par un autosome ;' },
                { num: '•', text: 'hypothèse 4 : l’allèle responsable de la maladie est récessif porté par un autosome.' }
              ],
              bareme: '02 points'
            }
          ]
        },
        {
          title: 'DOCUMENT 2 : analyse d’ADN par électrophorèse (famille 2)',
          points: '',
          statement: r`Le document 2 représente les résultats d’une analyse d’ADN, par électrophorèse, d’une famille 2 dont certains membres sont atteints de la même maladie héréditaire. Dans cette famille, la mère est saine.

Résultats (figure non reproduite) : le père présente une seule bande, celle de l’allèle $a_1$ ; la fille présente deux bandes, $a_1$ et $a_2$ ; le fils présente une seule bande, $a_1$.`,
          dataTable: {
            headers: ['Famille 2', 'Père', 'Fille', 'Fils'],
            rows: [
              ['Allèle $a_1$', 'présent', 'présent', 'présent'],
              ['Allèle $a_2$', 'absent', 'présent', 'absent']
            ]
          },
          questions: [
            { num: '2a-', text: 'Précise, à partir de l’exploitation du document 2 et de l’information donnée, si l’allèle responsable de la maladie est dominant ou récessif.', bareme: '01 point' },
            { num: '2b-', text: 'Déduis-en la ou les hypothèse(s) qui reste(nt) valide(s).', bareme: '0,5 point' }
          ]
        },
        {
          title: 'DOCUMENT 3 : diagnostic prénatal (famille 1)',
          points: '',
          statement: r`Le couple $\text{III}_1$ et $\text{III}_2$ de la famille 1 s’inquiète quant à l’état de santé de son fœtus. Il consulte un médecin qui réalise un diagnostic prénatal pour déterminer la quantité d’ADN (en UA) correspondant aux formes alléliques du gène en question chez certains membres de cette famille. Le document 3 montre les résultats obtenus.

Le père $\text{III}_2$ a le même génotype que le père de la famille 2.`,
          dataTable: {
            headers: ['Individus de la famille 1', 'Mère III1', 'Père III2', 'Fils IV1', 'Fille IV2', 'Fœtus'],
            rows: [['Quantité d’ADN (UA)', '5,2', '2', '2,6', '4,6', '2,6']]
          },
          questions: [
            {
              num: '3.',
              text: 'Exploite les données afin de préciser :',
              subs: [
                { num: '3a-', text: r`la quantité d’ADN correspondant à l’allèle $a_1$ et celle correspondant à l’allèle $a_2$ ;`, bareme: '0,5 point' },
                { num: '3b-', text: r`l’allèle responsable de la maladie parmi les allèles $a_1$ et $a_2$ ;`, bareme: '0,5 point' },
                { num: '3c-', text: 'l’hypothèse valide.', bareme: '0,5 point' }
              ]
            },
            { num: '4.', text: r`Détermine les génotypes des individus $\text{III}_1$, $\text{III}_2$, celui du fœtus et son phénotype.`, bareme: '01 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Question 1 (02 pts) — discussion des hypothèses',
          items: [
            { ref: 'Hyp. 1', body: 'Soit $m$ l’allèle de la maladie et $N$ l’allèle normal. Les garçons malades (de génotype $X^m/Y$) ont hérité l’allèle de la maladie ($X^m$) de leur mère saine, qui est donc hétérozygote ($X^N/X^m$). Cela est possible d’après le pédigree : **l’hypothèse 1 peut être retenue**.', bareme: '0,5 pt' },
            { ref: 'Hyp. 2', body: 'Soit $M$ l’allèle de la maladie et $n$ l’allèle normal. Le garçon malade $\\text{II}_3$ (de génotype $X^M/Y$) aurait hérité $X^M$ de sa mère $\\text{I}_2$, qui serait alors malade ; or $\\text{I}_2$ est saine. **L’hypothèse 2 est rejetée.**', bareme: '0,5 pt' },
            { ref: 'Hyp. 3', body: 'Les individus sains sont homozygotes $n/n$ et les individus malades sont hétérozygotes $M/n$. Cela est possible d’après le pédigree : **l’hypothèse 3 peut être retenue**.', bareme: '0,5 pt' },
            { ref: 'Hyp. 4', body: 'Soit $m$ l’allèle de la maladie et $N$ l’allèle normal. Les individus atteints sont homozygotes $m/m$ et leurs parents sains sont hétérozygotes $N/m$. Cela est possible d’après le pédigree : **l’hypothèse 4 peut être retenue**.', bareme: '0,5 pt' },
            { body: 'NB : la discussion avec échiquier de croisement est acceptée.' }
          ]
        },
        {
          label: 'Question 2 (01,5 pt)',
          items: [
            { body: 'La fille a hérité l’allèle $a_1$ de son père et $a_2$ de sa mère ; le fils a hérité l’allèle $a_1$ de sa mère. Donc la mère saine est **hétérozygote**.', bareme: '0,5 pt' },
            { ref: '2a', body: 'La mère étant saine et hétérozygote, on en déduit que l’allèle de la maladie est **récessif**.', bareme: '0,5 pt' },
            { ref: '2b', body: 'L’hypothèse 3 (dominant autosomique) est rejetée ; les hypothèses 1 et 4 restent valides.', bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Question 3 (01,5 pt)',
          items: [
            { ref: '3a', body: 'Le père $\\text{III}_2$, malade et ne possédant que l’allèle $a_1$, a une quantité d’ADN de $2$ UA : $a_1 = 2$ UA. La fille $\\text{IV}_2$ a hérité un $a_1$ de son père et est hétérozygote : $a_2 = 4{,}6 - 2 = 2{,}6$ UA.', bareme: '0,25 pt + 0,25 pt' },
            { ref: '3b', body: 'Le père $\\text{III}_2$ ne possède que l’allèle $a_1$ (comme le père de la famille 2) : $a_1$ est l’allèle responsable de la maladie et $a_2$ est l’allèle sain.', bareme: '0,25 × 2 = 0,5 pt' },
            { ref: '3c', body: 'Le garçon $\\text{IV}_1$ ne possède qu’un seul allèle, $a_2$ ($2{,}6$ UA), alors que son père $\\text{III}_2$ ne possède que l’allèle $a_1$. Si le gène était autosomique, $\\text{IV}_1$ aurait reçu l’allèle $a_1$ de son père. Donc le gène est porté par le chromosome X : **l’hypothèse 1 est retenue**. (D’autres raisonnements cohérents et corrects sont acceptés.)', bareme: '0,25 pt + 0,25 pt' }
          ]
        },
        {
          label: 'Question 4 (01 pt)',
          items: [
            { body: r`$\text{III}_1$ : $X^{a_2}/X^{a_2}$ ; $\text{III}_2$ : $X^{a_1}/Y$ ; fœtus : $X^{a_2}/Y$. Le fœtus a uniquement l’allèle $a_2$ (allèle sain) : il serait **sain** à sa naissance.`, bareme: '0,25 pt × 4' }
          ]
        }
      ],
      erratum: r`le corrigé écrit « restent restent valides » à la question 2b : il faut lire « restent valides ». Les quantités d’ADN du document 3 sont cohérentes avec la réponse : $\text{III}_1 = 5{,}2 = 2 \times 2{,}6$ (homozygote $a_2$), $\text{IV}_2 = 4{,}6 = 2 + 2{,}6$ (hétérozygote), $\text{IV}_1 = \text{fœtus} = 2{,}6$ (un seul allèle $a_2$). La mention « pédigrée » du corrigé s’écrit « pédigree ».`
    },
    {
      id: 'bac-s2-svt26o-ex2',
      title: 'EXERCICE 2',
      pointsLabel: '07 points',
      introBlock: r`Au cours d’une discussion, un camarade de classe de TS2 affirme que les anticorps (ou immunoglobulines) interviennent dans l’immunité innée et que l’association d’anticorps et d’antibiotiques permet même d’améliorer l’efficacité du traitement des infections bactériennes, notamment lorsque les bactéries échappent aux défenses classiques de l’organisme. Un autre camarade doute de l’existence de relations entre les anticorps et l’immunité innée.

Les documents 1, 2, 3 et 4 sont mis à ta disposition en vue de comprendre l’action des anticorps dans les réponses immunitaires innées et leur intervention dans un traitement infectieux par des antibiotiques.`,
      parts: [
        {
          title: 'DOCUMENT 1 : cultures de lymphocytes',
          points: '',
          statement: 'Une expérimentation est réalisée dans des milieux de culture contenant des lymphocytes (LB et/ou LT) d’une souris normale, auxquels sont ajoutés des globules rouges de mouton (GRM) et une solution contenant le système du complément (SC). Les contenus des milieux de culture et les résultats sont indiqués dans le tableau suivant :',
          dataTable: {
            headers: ['Milieux de culture', 'Contenus des milieux de culture', 'Résultats'],
            rows: [
              ['1', 'LT + GRM', 'Pas d’agglutination des GRM'],
              ['2', 'LB + GRM', 'Pas d’agglutination des GRM'],
              ['3', 'LB + LT + GRM', 'Agglutination des GRM'],
              ['4', 'LB + LT + GRM + SC', 'Lyse des GRM']
            ]
          },
          questions: []
        },
        {
          title: 'DOCUMENT 2 : action des antibiotiques sur le staphylocoque doré',
          points: '',
          statement: r`Pour lutter contre cette bactérie, on dispose d’antibiotiques, substances chimiques permettant de détruire des bactéries ou d’empêcher leur développement. Des chercheurs ont tenté d’améliorer le traitement par antibiotiques en les combinant à des anticorps.

Le tableau ci-dessous montre l’action d’un antibiotique, injecté à $t = 0$, sur le nombre de staphylocoques dorés présents à l’extérieur des cellules (forme extracellulaire) ou à l’intérieur des cellules (forme intracellulaire) dans des cultures cellulaires de macrophages.
- **Milieu 1** : macrophages + staphylocoques extracellulaires.
- **Milieu 2** : macrophages + staphylocoques intracellulaires + antibiotiques.
- **Milieu 3** : macrophages + staphylocoques extracellulaires + antibiotiques.`,
          dataTable: {
            headers: ['Temps (heures)', '0', '5', '7', '25'],
            rows: [
              ['Nombre de staphylocoques dorés survivants dans le milieu 1', '$10^{8}$', '$10^{10}$', '$10^{10}$', '$10^{10}$'],
              ['Nombre de staphylocoques dorés survivants dans le milieu 2', '$10^{6}$', '$10^{6}$', '$10^{5}$', '$10^{6}$'],
              ['Nombre de staphylocoques dorés survivants dans le milieu 3', '$10^{6}$', '$10^{5}$', '$10^{4}$', '$10^{1}$']
            ]
          },
          questions: []
        },
        {
          title: 'DOCUMENT 3 : rôle des anticorps dans le traitement antibiotique contre le staphylocoque doré',
          points: '',
          statement: r`Pour améliorer le traitement antibiotique contre les formes intracellulaires du staphylocoque doré, un antibiotique est associé à un anticorps spécifique de la bactérie. Les schémas A et B montrent les résultats de l’action du macrophage sur le staphylocoque doré en présence d’antibiotiques et/ou d’anticorps (figures non reproduites).

**Schéma A** (antibiotiques seuls) : le macrophage englobe le staphylocoque doré, qui se retrouve dans un phagosome ; les molécules d’antibiotiques restent à l’extérieur du macrophage. Au final, le staphylocoque est toujours présent, intact, dans le phagosome.

**Schéma B** (antibiotique associé à un anticorps) : l’anticorps se fixe sur le staphylocoque et l’antibiotique lui est associé ; le complexe est englobé par le macrophage en même temps que la bactérie, dans un phagosome. Au final, il ne reste dans le macrophage que des débris du staphylocoque.`,
          questions: []
        },
        {
          title: 'DOCUMENT 4 : efficacité des antibiotiques contre le staphylocoque doré intracellulaire',
          points: '',
          statement: 'La persistance de staphylocoques dorés intracellulaires est mesurée dans les reins de souris, 4 jours après le début de l’infection, lors de différents traitements.',
          dataTable: {
            headers: ['Traitements par injection', 'Nombre de staphylocoques intracellulaires survivants'],
            rows: [
              ['de sérum physiologique', '$10^{8}$'],
              ['d’antibiotiques', '$10^{6}$'],
              ['d’anticorps', '$10^{8}$'],
              ['d’anticorps liés aux antibiotiques', '$10^{3}$']
            ]
          },
          questions: []
        },
        {
          title: 'CONSIGNE',
          points: '',
          statement: 'À partir de l’exploitation des documents 1, 2, 3 et 4, mis en rapport avec tes connaissances :',
          questions: [
            { num: '1.', text: 'explique l’intervention des anticorps dans une immunité innée ;' },
            { num: '2.', text: 'montre comment la combinaison antibiotique-anticorps pourrait rendre plus efficaces les traitements contre le staphylocoque doré.' },
            { num: '', text: 'Barème : doc. 1 : (1,75 point) ; doc. 2 : (1 point) ; doc. 3 : (0,75 point) ; doc. 4 : (1,25 point) ; synthèse consigne 1 : (1,25 point) ; synthèse consigne 2 : (1 point).' }
          ]
        },
        {
          title: 'COMMUNICATION',
          points: '02 points',
          statement: 'Plan de la maîtrise des connaissances (01 point) ; qualité de l’expression (0,5 point) ; présentation de la copie (0,5 point).',
          questions: []
        }
      ],
      inkSolution: [
        {
          label: 'Document 1 (1,75 pt)',
          items: [
            { body: 'Dans le milieu 1 (LT + GRM) et le milieu 2 (LB + GRM), on note une absence d’agglutination des GRM. Donc les LT ou les LB seuls ne sont pas capables de provoquer l’agglutination des globules rouges de mouton.', bareme: '0,25 pt + 0,25 pt' },
            { body: 'Dans le milieu 3 (LB + LT + GRM), on voit une agglutination des GRM : la coopération entre les lymphocytes B et les LT a permis l’agglutination des GRM.', bareme: '0,25 pt + 0,25 pt' },
            { body: 'Dans le milieu 4 (LB + LT + GRM + complément actif), on observe une lyse (destruction) des GRM : l’agglutination est suivie de la lyse des GRM, grâce à l’activation du complément.', bareme: '0,25 pt + 0,25 pt' },
            { body: 'Donc la production d’anticorps induit l’agglutination suivie de la lyse des cellules étrangères (GRM) par le complément activé.', bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Document 2 (01 pt)',
          items: [
            { body: 'En l’absence d’injection de l’antibiotique (milieu 1), le nombre de bactéries extracellulaires augmente et passe de $10^{8}$ à $10^{10}$ dès la cinquième heure, puis reste constant.', bareme: '0,25 pt' },
            { body: 'Après l’injection de l’antibiotique à $t = 0$ (milieu 3), le nombre de bactéries extracellulaires diminue fortement et passe de $10^{6}$ à $10^{1}$.', bareme: '0,25 pt' },
            { body: 'Par contre, après l’injection de l’antibiotique (milieu 2), le nombre de bactéries intracellulaires reste presque constant autour de $10^{6}$.', bareme: '0,25 pt' },
            { body: 'Donc l’antibiotique est efficace sur les staphylocoques extracellulaires mais peu efficace sur les staphylocoques intracellulaires.', bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Document 3 (0,75 pt)',
          items: [
            { body: 'Schéma A : on note une phagocytose de la bactérie par le macrophage, mais il n’y a pas de destruction de la bactérie malgré la présence des molécules d’antibiotiques.', bareme: '0,25 pt' },
            { body: 'Schéma B : l’anticorps se fixe sur la bactérie ; l’antibiotique est associé à cet anticorps spécifique de la bactérie. Le complexe entre dans le macrophage en même temps que la bactérie ; puis, à l’intérieur, la bactérie phagocytée est détruite.', bareme: '0,25 pt' },
            { body: 'Les anticorps permettent donc d’amener l’antibiotique à l’intérieur des macrophages et permettent l’activation de l’antibiotique, qui peut alors agir sur les formes intracellulaires.', bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Document 4 (1,25 pt)',
          items: [
            { body: 'Les souris traitées uniquement avec l’anticorps présentent encore beaucoup de staphylocoques dans les reins, comme les souris traitées avec le liquide physiologique ($10^{8}$). Les anticorps seuls ne diminuent donc pas le nombre de bactéries.', bareme: '0,25 pt + 0,25 pt' },
            { body: 'Les souris traitées uniquement avec l’antibiotique présentent encore des staphylocoques dans les reins ($10^{6}$). Mais le traitement combiné antibiotique + anticorps montre une forte diminution des bactéries intracellulaires ($10^{3}$).', bareme: '0,25 pt + 0,25 pt' },
            { body: 'Donc la présence des anticorps facilite l’effet antibactérien de l’antibiotique.', bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Synthèse 1 — action des anticorps dans les réactions immunitaires innées (1,25 pt)',
          items: [
            { body: 'Les anticorps sont sécrétés par les plasmocytes issus de la différenciation des LB sous l’action des LT auxiliaires (LT4). Lorsqu’un anticorps (anticorps anti-GRM) se lie à un antigène (GRM), il déclenche l’activation du complément ; la formation de pores dans la membrane des GRM conduit à leur lyse.', bareme: '0,75 pt' },
            { body: 'Les anticorps peuvent aussi faciliter la phagocytose de l’antigène (bactérie) par le macrophage (**opsonisation**), qui détruit alors l’antigène.', bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Synthèse 2 — efficacité de la combinaison antibiotique-anticorps (01 pt)',
          items: [
            { body: 'L’anticorps se fixe sur la bactérie (staphylocoque doré), puis l’antibiotique est associé à cet anticorps spécifique de la bactérie. Le complexe anticorps-antibiotique est phagocyté par le macrophage en même temps que la bactérie.', bareme: '0,5 pt' },
            { body: 'À l’intérieur du phagocyte, les protéases activent l’antibiotique, qui peut alors agir sur les formes intracellulaires bactériennes en vue de leur destruction. Les anticorps peuvent ainsi améliorer l’efficacité des antibiotiques en formant des complexes anticorps-antibiotiques.', bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Communication (02 pts)',
          items: [
            { body: 'Plan de la maîtrise des connaissances : $01$ pt ; qualité de l’expression : $0{,}5$ pt ; présentation de la copie : $0{,}5$ pt.' }
          ]
        }
      ],
      erratum: r`le total des barèmes détaillés de l’exercice 2 fait bien $7$ points hors communication ($1{,}75 + 1 + 0{,}75 + 1{,}25 + 1{,}25 + 1$ = 7), en plus des $2$ points de communication de l’épreuve. Le corrigé qualifie de « immunité innée » l’action des anticorps sur les GRM (agglutination puis lyse par le complément) : l’énoncé reprend cette formulation, bien que les anticorps relèvent classiquement de l’immunité adaptative à médiation humorale.`
    }
  ]
};
