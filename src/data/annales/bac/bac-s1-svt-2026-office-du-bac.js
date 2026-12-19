/**
 * BAC 2026, Sciences de la Vie et de la Terre S1-S1A, 1er groupe, session normale (Office du Baccalauréat, code 2026GS25NA0125).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-SVT-S1-1erGr__2026-07_svt-s1-1er-gr-26.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Corr-SVT-S1-1erGr__2026-07_CORRIGE-svt-s1_2026_TS1.pdf
 * Concordance vérifiée : le corrigé ne porte pas de code d'épreuve (il est intitulé « SUJET 1 », séries S1-S1A, 1er groupe) ;
 * la concordance est établie par les énoncés : même série S1-S1A, même discipline, mêmes parties (RIMH et phase effectrice ;
 * apeline et force musculaire avec des valeurs de fluorescence, de mitochondries et d'ARNm Trim63 identiques ; croisements de lapins angoras
 * avec les mêmes effectifs 87 / 13 / 12 / 86).
 * Les figures (histogrammes des documents 2 et 3) ne sont pas reproduites : leurs valeurs sont données en texte.
 */
const r = String.raw;

export const BAC_S1_SVT_2026_OFFICE = {
  id: 'bac-s1-svt-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'sciences',
  series: 'Terminale S1 · S1A',
  seriesCodes: ['S1'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2026 — SVT S1-S1A · 1er groupe (Office du Bac)',
  durationMinutes: 120,
  durationLabel: '2 heures',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète : maîtrise des connaissances (réponse immunitaire à médiation humorale : expérience de mise en évidence et phase effectrice), exercice 1 (apeline, mitochondries, force musculaire et ARNm Trim63) et exercice 2 (hérédité de deux gènes liés chez le lapin angora, test-cross).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GS25NA0125',
    duree: '2 heures',
    series: 'S1 – S1A',
    coef: 'Coef. 2',
    discipline: 'S C I E N C E S   D E   L A   V I E   E T   D E   L A   T E R R E',
    notice: 'Illustrer l’exposé par des schémas de la phase effectrice. La communication (plan de la maîtrise des connaissances, qualité de l’expression, présentation de la copie) est notée sur 2 points.'
  },
  exercises: [
    {
      id: 'bac-s1-svt26o-p1',
      title: 'I. MAÎTRISE DES CONNAISSANCES',
      pointsLabel: '04 points',
      introBlock: r`Après avoir rappelé une expérience de mise en évidence de la réponse immunitaire à médiation humorale (RIMH), décris la phase effectrice de cette réaction.

Illustre ton exposé par des schémas de la phase effectrice.

Ton exposé comprendra une introduction, un développement et une conclusion.`,
      inkSolution: [
        {
          label: 'Introduction (0,75 pt)',
          items: [
            { body: 'L’organisme, à la suite de l’entrée d’un agent pathogène, peut réagir de manière spécifique lorsque la réponse est dirigée spécifiquement contre ce non-soi. Cette réponse peut se faire par l’intermédiaire d’anticorps circulants : c’est la RIMH, qui comprend plusieurs phases dont la dernière est la phase effectrice.', bareme: '0,25 pt' },
            { body: 'Problème : comment mettre en évidence cette RIMH et comment se déroule sa phase effectrice ?', bareme: '0,25 pt' },
            { body: 'Annonce du plan : dans un texte illustré, nous rappellerons une expérience de mise en évidence de la RIMH puis nous décrirons la phase effectrice de cette réponse immunitaire.', bareme: '0,25 pt' }
          ]
        },
        {
          label: 'I) Expérience de mise en évidence de la RIMH (1,25 pt)',
          items: [
            { body: 'Une souris A témoin reçoit une injection de toxine tétanique. Elle meurt du tétanos quelques jours après.', bareme: '0,25 pt' },
            { body: 'Une souris B est immunisée contre la toxine tétanique. Du sérum prélevé de cette souris B est injecté à une souris C (n’ayant jamais été en contact avec l’antigène tétanique). Le même jour, cette souris C reçoit une injection d’une dose mortelle de toxine tétanique. Elle survit.', bareme: '0,5 pt' },
            { body: 'La survie de la souris C montre que le sérum de la souris B contient des anticorps qui réagissent contre la toxine tétanique. Cette réponse immunitaire, dont les effecteurs sont contenus dans le sérum de la souris B transféré à la souris C, est appelée **RIMH**.', bareme: '0,25 pt' }
          ]
        },
        {
          label: 'II) La phase effectrice de la RIMH (0,75 pt + schémas 1 pt)',
          items: [
            { body: 'Lors de la phase effectrice, les anticorps circulants sécrétés par les plasmocytes ont plusieurs effets :' },
            { body: '- neutralisation des antigènes par la formation de **complexes immuns** ;', bareme: '0,25 pt' },
            { body: '- activation du **complément** pour la cytolyse ;', bareme: '0,25 pt' },
            { body: '- **opsonisation** pour faciliter la phagocytose.', bareme: '0,25 pt' },
            { body: 'Deux schémas de la phase effectrice sont attendus (non reproduits ici) : par exemple, la formation d’un complexe immun (anticorps fixés sur les antigènes) et l’opsonisation suivie de la phagocytose par un macrophage.', bareme: '2 × 0,5 pt' }
          ]
        },
        {
          label: 'Conclusion (0,5 pt)',
          items: [
            { body: 'Cette expérience de transfert d’immunité par le sérum met en évidence la RIMH. Cette dernière confère l’immunité grâce aux anticorps qui agglutinent les antigènes lors de la phase effectrice pour former des complexes immuns qui seront détruits.', bareme: '0,5 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s1-svt26o-ex1',
      title: 'II. COMPÉTENCES MÉTHODOLOGIQUES — EXERCICE 1',
      pointsLabel: '08 points',
      introBlock: r`La tension musculaire diminue avec l’âge. Une hormone protéique, l’apeline, est envisagée pour le traitement de cette déficience musculaire. Les documents 1, 2 et 3, mis à ta disposition, fournissent plus d’informations sur cette protéine.

**DOCUMENT 1. Estimation de la quantité d’apeline sur des fibres musculaires par une technique de fluorescence (émission lumineuse).**

L’apeline est une hormone d’une vingtaine d’acides aminés. La technique de fluorescence permet de localiser une protéine dans une cellule par émission de lumière. Cette technique, appliquée à des fibres musculaires de souris d’âges différents, a donné les résultats consignés dans le tableau ci-dessous ($\text{u.a}$ : unité arbitraire).`,
      dataTable: {
        headers: ['Âge des souris (mois)', '3', '12', '24'],
        rows: [['Fluorescence moyenne (u.a)', '3 × 10⁷', '2,3 × 10⁷', '1 × 10⁷']]
      },
      parts: [
        {
          title: 'DOCUMENT 2. Évaluation du nombre de mitochondries et de la force musculaire chez des souris',
          points: '',
          statement: r`Le nombre de mitochondries (document 2a) et la force musculaire (document 2b) sont mesurés chez des souris de 12 mois, déficientes ou non en apeline. Résultats (histogrammes non reproduits) : *document 2a* — nombre de mitochondries par fibre musculaire : environ $100$ u.a chez les souris non déficientes en apeline, environ $75$ u.a chez les souris déficientes ; *document 2b* — force musculaire : $1$ u.a chez les souris non déficientes, $0{,}8$ u.a chez les souris déficientes.

NB. L’injection d’apeline active certaines enzymes intervenant dans la production d’ATP chez les souris déficientes en apeline et chez les souris non déficientes.`
        },
        {
          title: 'DOCUMENT 3. Production d’ARNm Trim63 chez des souris d’âges différents, sans ou avec injection d’apeline',
          points: '',
          statement: r`L’ARNm Trim63 est une protéine impliquée dans la dégénérescence musculaire. Le graphique (non reproduit) montre la variation de la quantité d’ARNm Trim63 produite chez des souris d’âges différents sans et avec injection d’apeline. Quantités lues (u.a) : a, souris de $3$ mois : $1$ ; b, souris de $12$ mois : $1{,}4$ ; c, souris de $12$ mois + injection d’apeline : environ $0{,}5$ ; d, souris de $24$ mois : $1{,}6$ ; e, souris de $24$ mois + injection d’apeline : $0{,}8$.`,
          questions: [
            {
              num: 'CONSIGNE.',
              text: r`À partir de l’exploitation des documents 1, 2 et 3, complétée par tes connaissances, montre l’origine de la diminution de la force musculaire avec l’âge puis explique le mode d’action de l’apeline.`,
              note: 'BARÈME. Document 1 : 01 pt ; Document 2 : 02 pts ; Document 3 : 02 pts ; Synthèse : 03 pts.'
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Document 1 (1 pt)',
          items: [
            { body: r`Le degré de fluorescence des fibres diminue avec l’âge, passant de $3 \times 10^7$ u.a au 3e mois à $1 \times 10^7$ u.a au 24e mois. (Une analyse sans précision des valeurs vaut 0,25 pt.)`, bareme: '0,5 pt' },
            { body: 'On en déduit que l’apeline est localisée dans les fibres musculaires et que sa quantité diminue avec l’âge.', bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Document 2 (2 pts)',
          items: [
            { body: 'Le document 2a montre que le nombre de mitochondries est plus élevé chez les souris non déficientes en apeline d’environ 20 u.a.', bareme: '0,5 pt' },
            { body: 'Le document 2b montre que la force musculaire est plus importante chez les souris non déficientes en apeline d’environ 0,2 u.a. (Chaque analyse sans précision des valeurs vaut 0,25 pt.)', bareme: '0,5 pt' },
            { body: 'On en déduit que l’apeline augmente le nombre de mitochondries et la force musculaire ; parallèlement, elle augmente la synthèse d’ATP.', bareme: '1 pt' }
          ]
        },
        {
          label: 'Document 3 (2 pts)',
          items: [
            { body: r`On constate que, sans traitement, la quantité d’ARNm Trim63 augmente avec l’âge. Elle passe de $1$ u.a chez une souris de $3$ mois à $1{,}6$ u.a chez la souris de $24$ mois.`, bareme: '0,75 pt' },
            { body: r`Par contre, elle diminue suite à une injection d’apeline, en passant de $1{,}4$ u.a à $0{,}6$ u.a chez la souris de $12$ mois et de $1{,}6$ u.a à $0{,}8$ u.a chez la souris de $24$ mois. (Chaque analyse sans précision des valeurs vaut 0,5 pt.)`, bareme: '0,75 pt' },
            { body: 'On en déduit que l’apeline diminue la synthèse de l’ARNm Trim63.', bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Synthèse (3 pts)',
          items: [
            { body: 'L’apeline, localisée dans les fibres musculaires, diminue avec l’âge. Elle maintient un nombre important de mitochondries et stimule les réactions de synthèse d’ATP des cellules musculaires.', bareme: '1 pt' },
            { body: 'Cette apeline diminue la synthèse de l’ARNm Trim63 impliqué dans la dégénérescence musculaire, donc dans la diminution de la force musculaire.', bareme: '1 pt' },
            { body: 'L’apeline réduit donc la synthèse de l’ARNm Trim63 et, par conséquent, la dégénérescence musculaire.', bareme: '1 pt' }
          ]
        }
      ],
      erratum: r`les valeurs du corrigé sont des lectures approchées des histogrammes : sur le document 2a, l’écart entre les deux barres semble plutôt de l’ordre de $25$ u.a (environ $100$ contre $75$) que de $20$ u.a, et sur le document 3 la barre c (souris de $12$ mois + apeline) se situe vers $0{,}5$ u.a plutôt que $0{,}6$. Ces écarts de lecture ne changent ni le raisonnement ni la conclusion.`
    },
    {
      id: 'bac-s1-svt26o-ex2',
      title: 'II. COMPÉTENCES MÉTHODOLOGIQUES — EXERCICE 2',
      pointsLabel: '06 points',
      introBlock: r`Les lapins angoras ont des poils très longs. Ce caractère, lié à la maturation génétique, leur vaut d’être particulièrement recherchés pour la production de poils utilisés dans la confection de produits haut de gamme. Pour étudier la transmission de certains caractères héréditaires chez cette race de lapin, deux croisements sont effectués :

**Premier croisement :** $P_1$ : [angora, couleur uniforme] × $P_2$ : [poils courts, pelage tacheté] donne en $F_1$ : $100\ \%$ [poils courts, pelage tacheté], quel que soit le sens du croisement.

**Deuxième croisement :** $F_1 \times P_1$ donne en $F_2$ : $87$ [angora, couleur uniforme] ; $13$ [poils courts, couleur uniforme] ; $12$ [angora, pelage tacheté] ; $86$ [poils courts, pelage tacheté].

NB. Utilise les symboles suivants : taille des poils : $(A, a)$ ; couleur : $(T, t)$.`,
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            {
              num: '1.',
              text: r`Analyse les résultats de la $F_1$ afin de déterminer :`,
              subs: [
                { num: '1a.', text: 'la relation de dominance entre les allèles des deux gènes étudiés.', bareme: '01 point' },
                { num: '1b.', text: 'les génotypes possibles des parents.', bareme: '01 point' }
              ]
            },
            { num: '2.', text: 'Donne le nom du deuxième croisement et son importance.', bareme: '0,5 point' },
            { num: '3.', text: 'Détermine si les deux gènes étudiés sont indépendants ou liés. Justifie ta réponse.', bareme: '02 points' },
            { num: '4.', text: r`Écris les génotypes de $F_1$ et de $P_1$ puis interprète, à l’aide d’un échiquier de croisement, les résultats de $F_1 \times P_1$.`, bareme: '01,5 point' }
          ],
          note: 'COMMUNICATION. Plan de la maîtrise des connaissances : 01 point ; qualité de l’expression : 0,5 point ; présentation de la copie : 0,5 point.'
        }
      ],
      inkSolution: [
        {
          label: '1. Analyse de la F1',
          items: [
            { ref: '1a.', body: 'Il y a uniformité de la $F_1$ avec $100\\ \\%$ de lapins au poil court, tacheté. Donc l’allèle responsable de la taille courte domine l’allèle angora et l’allèle responsable de la couleur tachetée domine l’allèle uniforme.', bareme: '0,5 pt + 0,5 pt' },
            { ref: '1b.', body: r`Symboles : court $A$, angora $a$, tacheté $T$, uniforme $t$. Deux génotypes sont possibles :
- si les deux gènes sont indépendants : $P_1 : \dfrac{a}{a}\ \dfrac{t}{t}$ et $P_2 : \dfrac{A}{A}\ \dfrac{T}{T}$ ;
- si les deux gènes sont liés : $P_1 : \dfrac{at}{at}$ et $P_2 : \dfrac{AT}{AT}$.`, bareme: '2 × 0,25 pt + 2 × 0,25 pt' }
          ]
        },
        {
          label: '2. Nom et importance du deuxième croisement',
          items: [
            { body: 'Le deuxième croisement est un **back-cross** (ou test-cross). Importance : il permet de connaître le génotype de l’individu testé ($F_1$).', bareme: '0,25 pt + 0,25 pt' }
          ]
        },
        {
          label: '3. Gènes indépendants ou liés',
          items: [
            { body: r`Calcul des proportions de la $F_2$ (effectif total $198$) : $87$ [at] $= 43{,}93\ \%$ ; $13$ [At] $= 6{,}56\ \%$ ; $12$ [aT] $= 6{,}06\ \%$ ; $86$ [AT] $= 43{,}43\ \%$.`, bareme: '0,5 pt' },
            { body: r`Ces résultats montrent $4$ phénotypes non équiprobables. Le back-cross a donné $4$ phénotypes avec des phénotypes parentaux ($87{,}36\ \%$), strictement supérieurs à $50\ \%$, et des phénotypes recombinés ($12{,}64\ \%$) inférieurs à $50\ \%$. L’hybride testé ($F_1$) a produit $4$ types de gamètes avec des proportions différentes de celles d’un test-cross de dihybridisme avec gènes indépendants ($4 \times 25\ \%$) et d’une liaison absolue ($2 \times 50\ \%$).`, bareme: '1 pt' },
            { body: 'Donc les deux gènes étudiés sont **liés de façon partielle**.', bareme: '0,5 pt' }
          ]
        },
        {
          label: '4. Génotypes et échiquier de croisement',
          items: [
            { body: r`Génotype de $F_1$ : $\dfrac{AT}{at}$ ; génotype de $P_1$ : $\dfrac{at}{at}$.`, bareme: '0,25 pt + 0,25 pt' },
            { body: r`Gamètes de $F_1$ : $AT$ et $at$ (gamètes parentaux, les plus nombreux) ; $At$ et $aT$ (gamètes recombinés, minoritaires). Gamètes de $P_1$ : $at$ ($100\ \%$). Échiquier de croisement (tableau ci-dessous) : les phénotypes parentaux [AT] et [at] représentent environ $87\ \%$ des descendants et les phénotypes recombinés [At] et [aT] environ $13\ \%$.`, bareme: '1 pt' }
          ]
        }
      ],
      solutionTable: {
        headers: ['Gamètes de P1 \\ gamètes de F1', 'AT (parental)', 'at (parental)', 'At (recombiné)', 'aT (recombiné)'],
        rows: [
          ['at (100 %)', 'AT//at [poils courts, tacheté] : 86', 'at//at [angora, uniforme] : 87', 'At//at [poils courts, uniforme] : 13', 'aT//at [angora, tacheté] : 12']
        ]
      }
    }
  ]
};
