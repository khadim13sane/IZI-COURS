/**
 * BAC 2025, Sciences physiques L2, 1er groupe, session normale (Office du Baccalauréat, code 2025GL24NA0130).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2025/epreuve__Epreuve-SCPH-L2-1erGr__2025-07_SPCH-L2-1er-gr-2025.pdf
 *   scripts/pdfs/officedubac/2025/corrige__Corrige-SCPH-L2-1erGr__2025-07_Corrige-SCPH-Bac-L2-1er-gr-2025-1.pdf
 * Concordance vérifiée : même code 2025GL24NA0130 sur l'épreuve et le corrigé, même série L2 (coef. 2), mêmes quatre exercices
 * (texte sur les esters, phrases à compléter / QCM / vrai-faux, estérification de l'acide propanoïque, pertes par effet Joule).
 * Le corrigé officiel imprime l'énergie perdue « 80024 × 3600 » (signe × omis) : la valeur 6,912.10^7 J qu'il donne correspond à 800 × 24 × 3600.
 * À la question 2.6, le corrigé accepte les deux réponses a (λ1 = 450 nm) et c (λ3 = 660 nm), la seconde correspondant à λ = λ0 (seuil).
 */
const r = String.raw;

export const BAC_L2_PC_2025_OFFICE = {
  id: 'bac-l2-pc-2025-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'physique-chimie',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale L2',
  seriesCodes: ['L2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2025 — Sciences physiques L2 · 1er groupe (Office du Bac)',
  durationMinutes: 180,
  durationLabel: '3 heures',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session 2025, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète en quatre exercices : texte sur les esters et les dérivés d’acides (5 pts), phrases à compléter, QCM et vrai-faux (6 pts), estérification de l’acide propanoïque par l’éthanol (4,5 pts), pertes par effet Joule dans une ligne de transport (4,5 pts).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2025',
    groupe: 'Épreuve du 1er groupe',
    code: '2025GL24NA0130',
    duree: '3 heures',
    series: 'L2',
    coef: 'Coef. 2',
    discipline: 'S C I E N C E S   P H Y S I Q U E S',
    notice: ''
  },
  exercises: [
    {
      id: 'bac-l2-pc25o-ex1',
      title: 'EXERCICE 1',
      pointsLabel: '05 points',
      introBlock: r`Lire attentivement le texte puis répondre aux questions posées.

Les substances odorantes, comme les parfums, les huiles essentielles, ou tout simplement les plantes et les fruits, contiennent des molécules organiques de la famille des esters.

La formation des esters par **réaction chimique** entre un acide carboxylique et un alcool, ou la réaction d’hydrolyse d’un ester, ont le défaut d’être lentes et limitées. Certes, on peut les rendre plus rapides en élevant la température ou en utilisant un **catalyseur** ; on peut également en améliorer le rendement en utilisant un excès d’un réactif ou en éliminant un des produits mais ces réactions ont le défaut de consommer un surplus de matière ou d’énergie.

Les chimistes ont cherché alors à obtenir les esters par d’autres procédés basés sur l’utilisation de réactifs différents des acides carboxyliques. Ces nouveaux réactifs, les dérivés d’acides, rendent impossible, dans les conditions opératoires utilisées, la réaction inverse qui limitait le rendement de la transformation ; ainsi la transformation devient totale.

*Les mots soulignés dans le sujet (ici en gras) sont : « réaction chimique » et « catalyseur ».*`,
      parts: [
        {
          title: 'QUESTIONS',
          points: '',
          statement: '',
          questions: [
            { num: '1.1.', text: 'Proposer un titre pour ce texte.', bareme: '1 point' },
            { num: '1.2.', text: 'Définir les mots ou groupe de mots soulignés.', bareme: '1 point' },
            { num: '1.3.', text: 'Quels sont les inconvénients de la préparation d’un ester à partir d’un acide carboxylique et d’un alcool ?', bareme: '1 point' },
            { num: '1.4.', text: 'Quels sont les composés qui réagissent avec les dérivés d’acides pour former un ester ?', bareme: '1 point' },
            { num: '1.5.', text: 'Quels sont les avantages de l’utilisation des dérivés d’acides à la place des acides carboxyliques ?', bareme: '1 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '1.1.', body: 'Titre : **Estérification** ou **Les esters**.', bareme: '1 pt' },
            { ref: '1.2.', body: '**Réaction chimique** : transformation au cours de laquelle un (ou des) corps pur(s) appelé(s) réactif(s) se transforme(nt) en un (ou des) corps pur(s) appelé(s) produit(s). **Catalyseur** : substance (espèce chimique) qui accélère la réaction sans participer à l’équation-bilan.', bareme: '0,5 pt + 0,5 pt' },
            { ref: '1.3.', body: 'Les inconvénients de l’estérification directe : la réaction est **lente** et **limitée**.', bareme: '2 × 0,5 pt' },
            { ref: '1.4.', body: 'Les composés qui réagissent avec les dérivés d’acides pour former un ester sont les **alcools**.', bareme: '1 pt' },
            { ref: '1.5.', body: 'Avantages de l’utilisation des dérivés d’acides : les **réactions sont rapides** et **totales**.', bareme: '2 × 0,5 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-l2-pc25o-ex2',
      title: 'EXERCICE 2',
      pointsLabel: '06 points',
      introBlock: '',
      parts: [
        {
          title: 'A. Compléter les phrases suivantes',
          points: '6 × 0,5 point',
          statement: '',
          questions: [
            { num: '2.1.', text: 'Dans le phénomène de la ……… le rayon incident et le rayon réfléchi sont contenus dans le plan d’………' },
            { num: '2.2.', text: 'Une ……… est une réaction chimique entre un ester et une ………' },
            { num: '2.3.', text: 'La période spatiale dite ……… est proportionnelle à la période temporelle. Cette constante de proportionnalité est la ……… de l’onde.' }
          ]
        },
        {
          title: 'B. Choisir la bonne réponse',
          points: '3 × 0,5 point',
          statement: '',
          questions: [
            { num: '2.4.', text: 'L’un des produits de la combustion complète du propane pourrait créer un problème écologique appelé « effet de serre ». Ce produit est : a. le monoxyde de carbone ; b. le dioxyde de carbone ; c. l’ozone.' },
            { num: '2.5.', text: r`Le noyau de l’atome de phosphore $\,{}^{30}_{15}\mathrm{P}$ renferme : a. 15 protons et 15 neutrons ; b. 15 protons et 30 neutrons ; c. 30 protons et 15 neutrons.` },
            { num: '2.6.', text: r`On éclaire une cellule photoélectrique au césium de longueur d’onde seuil $\lambda_0 = 660$ nm successivement par les radiations de longueurs d’onde respectives $\lambda_1 = 450$ nm, $\lambda_2 = 750$ nm et $\lambda_3 = 660$ nm. L’effet photoélectrique s’observe avec la radiation de longueur d’onde : a. $\lambda_1 = 450$ nm ; b. $\lambda_2 = 750$ nm ; c. $\lambda_3 = 660$ nm.` }
          ]
        },
        {
          title: 'C. Répondre par vrai ou faux',
          points: '3 × 0,5 point',
          statement: '',
          questions: [
            { num: '2.7.', text: 'La saponification est une réaction chimique rapide et totale.' },
            { num: '2.8.', text: 'Le rapport de transformation d’un transformateur abaisseur est inférieur à 1.' },
            { num: '2.9.', text: 'Le monomère du polyéthylène ne renferme pas d’insaturation.' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'A. Phrases à compléter',
          items: [
            { ref: '2.1.', body: 'Dans le phénomène de la **réflexion**, le rayon incident et le rayon réfléchi sont contenus dans le plan d’**incidence**.', bareme: '2 × 0,5 pt' },
            { ref: '2.2.', body: 'Une **saponification** est une réaction chimique entre un ester et une **base forte**.', bareme: '2 × 0,5 pt' },
            { ref: '2.3.', body: 'La période spatiale dite **longueur d’onde** est proportionnelle à la période temporelle ; la constante de proportionnalité est la **célérité** de l’onde.', bareme: '2 × 0,5 pt' }
          ]
        },
        {
          label: 'B. Choix de la bonne réponse',
          items: [
            { ref: '2.4.', body: 'Réponse **b)** le dioxyde de carbone.', bareme: '0,5 pt' },
            { ref: '2.5.', body: 'Réponse **a)** 15 protons et 15 neutrons.', bareme: '0,5 pt' },
            { ref: '2.6.', body: 'Réponses **a)** $\\lambda_1 = 450$ nm et **c)** $\\lambda_3 = 660$ nm. *N.B. : si le candidat donne une seule de ces réponses, lui affecter intégralement la note dédiée.*', bareme: '0,5 pt' }
          ]
        },
        {
          label: 'C. Vrai ou faux',
          items: [
            { ref: '2.7.', body: 'FAUX.', bareme: '0,5 pt' },
            { ref: '2.8.', body: 'VRAI.', bareme: '0,5 pt' },
            { ref: '2.9.', body: 'FAUX.', bareme: '0,5 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-l2-pc25o-ex3',
      title: 'EXERCICE 3',
      pointsLabel: '04,5 points',
      introBlock: r`On met ensemble $n_1 = 0{,}2$ mol d’un acide carboxylique de formule $CH_3 - CH_2 - COOH$ avec $n_2 = 0{,}2$ mol d’éthanol de formule $C_2H_5 - OH$. Au bout de quelques jours, un titrage acido-basique montre qu’il reste $n = 0{,}067$ mol d’acide.

**Données :** masses molaires atomiques en g/mol : C : 12 ; H : 1 ; O : 16.`,
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            { num: '3.1.', text: 'Nommer l’acide carboxylique.', bareme: '0,75 point' },
            { num: '3.2.', text: 'Écrire l’équation-bilan de la réaction chimique entre l’acide et l’alcool.', bareme: '1 point' },
            { num: '3.3.', text: 'Nommer cette réaction puis donner ses caractéristiques.', bareme: '1 point' },
            { num: '3.4.', text: 'Déterminer la masse d’acide qui a réagi.', bareme: '1 point' },
            { num: '3.5.', text: 'Calculer le rendement de la réaction chimique.', bareme: '0,75 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '3.1.', body: 'Nom de l’acide carboxylique : **acide propanoïque**.', bareme: '0,75 pt' },
            { ref: '3.2.', body: r`$CH_3 - CH_2 - COOH + C_2H_5 - OH \rightleftharpoons CH_3 - CH_2 - COO - C_2H_5 + H_2O$`, bareme: '1 pt' },
            { ref: '3.3.', body: 'Nom : **estérification (directe)**. Caractéristiques : **lente**, **réversible (limitée)** et **athermique**.', bareme: '0,5 pt + 0,5 pt' },
            { ref: '3.4.', body: r`$m = n \times M = (0{,}2 - 0{,}067) \times 74 = 9{,}84$ g.`, bareme: '1 pt' },
            { ref: '3.5.', body: r`$R = \dfrac{n_{\text{réagi}}}{n_{\text{initial}}} \times 100 = \dfrac{0{,}133}{0{,}2} \times 100 = 66{,}5$ ; soit $R = 66{,}5\ \%$.`, bareme: '0,75 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-l2-pc25o-ex4',
      title: 'EXERCICE 4',
      pointsLabel: '04,5 points',
      introBlock: r`Une villa isolée est alimentée par un courant électrique alternatif. Les lignes qui transportent le courant électrique depuis la centrale ont une résistance totale $R = 2\ \Omega$. La tension alternative disponible aux bornes des prises de la villa a une valeur efficace $U = 220$ V. La ménagère branche un appareil électrique de facteur de puissance $k = 0{,}5$ et qui consomme une puissance électrique de $2\,200$ W aux bornes d’une prise.`,
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            { num: '4.1.', text: 'Comment appelle-t-on l’énergie électrique perdue au cours du transport ?', bareme: '1 point' },
            { num: '4.2.', text: 'Déterminer l’intensité efficace $I$ du courant électrique qui traverse l’appareil.', bareme: '1 point' },
            { num: '4.3.', text: 'L’intensité efficace du courant électrique qui traverse les lignes de transport est de 20 A.' },
            { num: '4.3.1.', text: 'Calculer la puissance électrique perdue par effet Joule dans ces fils.', bareme: '1 point' },
            { num: '4.3.2.', text: 'Calculer l’énergie électrique perdue au cours du transport pendant 24 heures.', bareme: '1,5 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '4.1.', body: 'L’énergie électrique perdue au cours du transport est l’**énergie dissipée par effet Joule** (énergie Joule).', bareme: '1 pt' },
            { ref: '4.2.', body: r`$I = \dfrac{P}{kU} = \dfrac{2\,200}{0{,}5 \times 220} = 20\ \text{A}$.`, bareme: '1 pt' },
            { ref: '4.3.1.', body: r`$P_J = R\,I^2 = 2 \times 20^2 = 800\ \text{W}$.`, bareme: '1 pt' },
            { ref: '4.3.2.', body: r`$E_J = P_J\,t = R\,I^2\,t = 800 \times 24 \times 3\,600 = 6{,}912 \cdot 10^{7}\ \text{J}$.`, bareme: '1,5 pt' }
          ]
        }
      ]
    }
  ]
};
