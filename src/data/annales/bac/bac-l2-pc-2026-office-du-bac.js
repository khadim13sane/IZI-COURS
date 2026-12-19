/**
 * BAC 2026, Sciences physiques L2, 1er groupe, session normale (Office du Baccalauréat, code 2026GL24NA0130).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-SCPH-L2-1erGr__2026-07_Sciences-Physiques-L2.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Corr-SCPH-L2-1erGr__2026-07_Corrige_epreuve_L2_1ergroupe_2026.pdf
 * Concordance vérifiée : même code 2026GL24NA0130 sur l'épreuve et le corrigé, même série L2 (coef. 2), mêmes quatre exercices
 * (texte sur l'énergie éolienne, QCM / vrai-faux / phrases à compléter, énergie de liaison et désintégration de l'uranium 235, estérification et saponification).
 */
const r = String.raw;

export const BAC_L2_PC_2026_OFFICE = {
  id: 'bac-l2-pc-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'physique-chimie',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale L2',
  seriesCodes: ['L2'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2026 — Sciences physiques L2 · 1er groupe (Office du Bac)',
  durationMinutes: 180,
  durationLabel: '3 heures',
  coefficient: 2,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète en quatre exercices de 5 points : texte sur l’énergie éolienne (parc de Taïba Ndiaye), questionnaire à choix multiples, vrai-faux et phrases à compléter, énergie de liaison et désintégration de l’uranium 235, estérification et saponification de l’éthanoate de méthyle.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GL24NA0130',
    duree: '3 heures',
    series: 'L2',
    coef: 'Coef. 2',
    discipline: 'S C I E N C E S   P H Y S I Q U E S',
    notice: ''
  },
  exercises: [
    {
      id: 'bac-l2-pc26o-ex1',
      title: 'EXERCICE 1',
      pointsLabel: '05 points',
      introBlock: r`Lire attentivement le texte et répondre aux questions posées.

L’énergie éolienne est une forme d’**énergie renouvelable** qui utilise le vent pour produire de l’électricité. Le Sénégal, pour avoir une meilleure couverture du pays en énergie électrique, s’est doté depuis 2020 d’un parc éolien dans la commune de Taïba Ndiaye, dans la région de Thiès. Ce parc dispose d’une capacité de production annuelle d’environ $400$ GWh. Cette électricité est produite avec l’utilisation de $46$ éoliennes (de $3{,}45$ MW chacune) pour capter la force du vent avec leurs pales. Le vent fait tourner les pales de l’éolienne, entraînant le rotor de l’**alternateur**. Ce dernier transforme ainsi l’énergie mécanique du vent en énergie électrique. Un transformateur élève la tension produite par les éoliennes, ce qui permet d’optimiser le transport de l’énergie en réduisant les pertes thermiques. L’énergie ainsi transformée est ensuite injectée dans la ligne haute tension du réseau de la SENELEC.

*Les mots soulignés dans le sujet (ici en gras) sont : « énergie renouvelable » et « alternateur ».*`,
      parts: [
        {
          title: 'QUESTIONS',
          points: '',
          statement: '',
          questions: [
            { num: '1.1.', text: 'Donner un titre au texte.', bareme: '1 point' },
            { num: '1.2.', text: 'Définir les mots soulignés dans le texte.', bareme: '1 point' },
            { num: '1.3.', text: 'Expliquer brièvement le fonctionnement d’une éolienne.', bareme: '1 point' },
            { num: '1.4.', text: 'On élève la tension de sortie des éoliennes. Expliquer pourquoi.', bareme: '1 point' },
            { num: '1.5.', text: 'Citer deux formes d’énergies renouvelables en dehors de l’énergie éolienne.', bareme: '1 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '1.1.', body: 'Titre : « L’énergie éolienne ».', bareme: '1 pt' },
            { ref: '1.2.', body: '**Énergie renouvelable** : source d’énergie qui se régénère naturellement, de façon inépuisable à l’échelle humaine. **Alternateur** : appareil qui transforme l’énergie mécanique en énergie électrique.', bareme: '0,5 pt + 0,5 pt' },
            { ref: '1.3.', body: 'Le vent fait tourner les pales de l’éolienne ; ce mouvement entraîne le rotor de l’alternateur. Ce dernier transforme l’énergie mécanique en énergie électrique.', bareme: '1 pt' },
            { ref: '1.4.', body: 'Pour optimiser le transport sur de longues distances, en réduisant les pertes thermiques (effet Joule).', bareme: '1 pt' },
            { ref: '1.5.', body: 'Énergie solaire, énergie hydraulique, énergie géothermique, énergie de la biomasse, énergie marémotrice (deux au choix).', bareme: '1 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-l2-pc26o-ex2',
      title: 'EXERCICE 2',
      pointsLabel: '05 points',
      introBlock: '',
      parts: [
        {
          title: 'A. Choisir la bonne réponse',
          points: '3 × 0,5 point',
          statement: '',
          questions: [
            { num: '2.1.', text: r`Un métal de longueur d’onde seuil $\lambda_0 = 370$ nm est éclairé successivement par trois faisceaux de lumières monochromatiques de longueurs d’onde respectives $\lambda_1 = 280$ nm, $\lambda_2 = 440$ nm et $\lambda_3 = 600$ nm. La longueur d’onde qui produit l’effet photoélectrique est : a) $\lambda_1$ ; b) $\lambda_2$ ; c) $\lambda_3$.` },
            { num: '2.2.', text: r`Le polychlorure de vinyle, de formule $\left(CH_2 - CHCl\right)_n$, a pour masse molaire moléculaire moyenne $M_p = 118{,}750\ \text{kg.mol}^{-1}$. La masse molaire du monomère est $M_m = 62{,}5\ \text{g.mol}^{-1}$. Son indice de polymérisation est : a) $3200$ ; b) $2000$ ; c) $1900$.` },
            { num: '2.3.', text: r`La formule brute générale d’un monoester saturé aliphatique comportant $n$ atomes de carbone est : a) $C_nH_{2n}O_2$ ; b) $C_nH_{2n}O$ ; c) $C_nH_{2n+2}O$.` }
          ]
        },
        {
          title: 'B. Répondre par vrai ou faux',
          points: '3 × 0,5 point',
          statement: '',
          questions: [
            { num: '2.4.', text: 'La propagation d’une onde mécanique s’accompagne d’un transport d’énergie sans déplacement de matière.' },
            { num: '2.5.', text: 'Lors de la réfraction de la lumière, le rayon réfracté et le rayon réfléchi se trouvent dans le plan d’incidence.' },
            { num: '2.6.', text: 'Le savon fixe les taches de graisse grâce à son extrémité hydrophile.' }
          ]
        },
        {
          title: 'C. Compléter les phrases suivantes',
          points: '4 × 0,5 point',
          statement: '',
          questions: [
            { num: '2.8.', text: 'Les aspects ……… et ……… de la lumière sont deux phénomènes complémentaires illustrant la dualité onde-corpuscule.' },
            { num: '2.9.', text: 'La fabrication des ……… synthétiques repose sur deux grands procédés chimiques : la polycondensation et la ………' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'A. Choix de la bonne réponse',
          items: [
            { ref: '2.1.', body: r`Réponse **a)** $\lambda_1$ : l’effet photoélectrique se produit si $\lambda < \lambda_0 = 370$ nm, ce qui n’est vérifié que par $\lambda_1 = 280$ nm.`, bareme: '0,5 pt' },
            { ref: '2.2.', body: r`Réponse **c)** $1900$ : $n = \dfrac{M_p}{M_m} = \dfrac{118\,750}{62{,}5} = 1900$.`, bareme: '0,5 pt' },
            { ref: '2.3.', body: r`Réponse **a)** $C_nH_{2n}O_2$.`, bareme: '0,5 pt' }
          ]
        },
        {
          label: 'B. Vrai ou faux',
          items: [
            { ref: '2.4.', body: 'VRAI.', bareme: '0,5 pt' },
            { ref: '2.5.', body: 'VRAI.', bareme: '0,5 pt' },
            { ref: '2.6.', body: 'FAUX (le savon fixe la graisse par son extrémité lipophile, la tête hydrophile restant dans l’eau).', bareme: '0,5 pt' }
          ]
        },
        {
          label: 'C. Phrases à compléter',
          items: [
            { ref: '2.8.', body: 'Les aspects **ondulatoire** et **corpusculaire** (ou l’inverse) de la lumière…', bareme: '2 × 0,5 pt' },
            { ref: '2.9.', body: 'La fabrication des **polymères** synthétiques repose sur deux grands procédés : la polycondensation et la **polyaddition**.', bareme: '2 × 0,5 pt' }
          ]
        }
      ],
      erratum: r`dans l’énoncé, la partie C est numérotée 2.8 et 2.9 (le numéro 2.7 n’existe pas) et chaque phrase comporte deux blancs, soit les quatre réponses de $4 \times 0{,}5$ point ; l’énoncé écrit la masse molaire du polymère « $118{,}750\ \text{kg.mol}^{-1}$ », soit $118\,750\ \text{g.mol}^{-1}$, valeur utilisée pour obtenir l’indice $1900$. Au corrigé 2.6, la justification (« extrémité lipophile ») est ajoutée par DaradjiSN : le corrigé officiel indique seulement « FAUX ».`
    },
    {
      id: 'bac-l2-pc26o-ex3',
      title: 'EXERCICE 3',
      pointsLabel: '05 points',
      introBlock: r`**Données :** $m({}^{4}_{2}He) = 4{,}0026$ u ; $m({}^{235}_{92}U) = 235{,}0439$ u ; $m({}^{207}Pb) = 206{,}9759$ u ; $m({}^{0}_{-1}e) = 0{,}000548$ u ; $1\ \text{u} = 931{,}5\ \text{MeV.c}^{-2}$.`,
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            {
              num: '3.1.',
              text: r`L’énergie de liaison par nucléon du noyau de plomb $^{207}_{82}Pb$ est $E_A = 7{,}87$ MeV/nucléon.`,
              subs: [
                { num: '3.1.1.', text: 'Définir l’énergie de liaison d’un noyau.', bareme: '0,5 point' },
                { num: '3.1.2.', text: r`Calculer l’énergie de liaison du noyau de plomb $^{207}_{82}Pb$.`, bareme: '1 point' }
              ]
            },
            {
              num: '3.2.',
              text: r`Le nucléide $^{235}_{92}U$ subit une série de désintégrations radioactives qui conduisent à la formation d’un noyau de plomb $^{207}_{82}Pb$ stable. L’équation qui résume ces transformations est la suivante : $$^{235}_{92}U \longrightarrow {}^{207}_{82}Pb + 4\,{}^{\ 0}_{-1}e + y\,{}^{4}_{2}He$$`,
              subs: [
                { num: '3.2.1.', text: 'Nommer les deux types de radioactivité présents dans cette série de réactions nucléaires.', bareme: '1 point' },
                { num: '3.2.2.', text: r`Donner la valeur de $y$ en précisant la loi utilisée.`, bareme: '1 point' },
                { num: '3.2.3.', text: r`Calculer, en MeV, l’énergie libérée lors de la désintégration d’un noyau d’uranium 235.`, bareme: '1,5 point' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '3.1.1.', body: 'L’énergie de liaison d’un noyau est l’énergie qu’il faut fournir à un noyau au repos pour le dissocier en ses nucléons également au repos.', bareme: '0,5 pt' },
            { ref: '3.1.2.', body: r`$E_L = E_A \times A = 7{,}87 \times 207 = 1629{,}09\ \text{MeV}$.`, bareme: '1 pt' },
            { ref: '3.2.1.', body: r`Radioactivité $\beta^-$ et radioactivité $\alpha$.`, bareme: '2 × 0,5 pt' },
            { ref: '3.2.2.', body: r`Conservation du nombre de masse : $235 = 207 + 4y$, donc $y = 7$. (La conservation du nombre de charge, $92 = 82 - 4 + 2y$, conduit à la même valeur.)`, bareme: '0,5 pt + 0,5 pt' },
            { ref: '3.2.3.', body: r`$$E = \left[m({}^{235}_{92}U) - m({}^{207}Pb) - 4\,m({}^{0}_{-1}e) - 7\,m({}^{4}_{2}He)\right]c^2$$
$$E = (235{,}0439 - 206{,}9759 - 4 \times 0{,}000548 - 7 \times 4{,}0026) \times 931{,}5 = 44{,}35\ \text{MeV}.$$`, bareme: '0,5 pt + 0,5 pt + 0,5 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-l2-pc26o-ex4',
      title: 'EXERCICE 4',
      pointsLabel: '05 points',
      introBlock: r`L’éthanoate de méthyle, de formule brute $C_3H_6O_2$, est un liquide incolore dégageant un parfum fruité. Il s’agit d’un ester, résultant de la réaction entre l’acide éthanoïque ($C_2H_4O_2$) et le méthanol ($CH_4O$).`,
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            { num: '4.1.', text: 'Écrire la formule semi-développée de l’acide éthanoïque et celle du méthanol.', bareme: '1,5 point' },
            { num: '4.2.', text: 'Écrire l’équation-bilan de la réaction d’estérification.', bareme: '1 point' },
            { num: '4.3.', text: 'Citer les caractéristiques de cette réaction.', bareme: '0,75 point' },
            {
              num: '4.4.',
              text: r`On fait réagir $1$ mole d’éthanoate de méthyle avec une solution d’hydroxyde de sodium ($NaOH$) concentrée en excès.`,
              subs: [
                { num: '4.4.1.', text: 'Écrire l’équation-bilan de cette réaction.', bareme: '0,5 point' },
                { num: '4.4.2.', text: 'Nommer cette réaction et donner ses caractéristiques.', bareme: '0,75 point' },
                { num: '4.4.3.', text: 'Calculer la masse d’éthanoate de sodium obtenue.', bareme: '0,5 point' }
              ],
              note: r`On donne en $\text{g.mol}^{-1}$ : $M(C) = 12$ ; $M(O) = 16$ ; $M(H) = 1$ ; $M(Na) = 23$.`
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '4.1.', body: r`Acide éthanoïque : $CH_3\text{–}COOH$ ; méthanol : $CH_3\text{–}OH$.`, bareme: '1,5 pt' },
            { ref: '4.2.', body: r`$$C_2H_4O_2 + CH_4O \rightleftharpoons C_3H_6O_2 + H_2O$$
soit $CH_3COOH + CH_3OH \rightleftharpoons CH_3COOCH_3 + H_2O$.`, bareme: '1 pt' },
            { ref: '4.3.', body: 'La réaction d’estérification est lente, limitée (réversible) et athermique.', bareme: '0,75 pt' },
            { ref: '4.4.1.', body: r`$$C_3H_6O_2 + (Na^+ + OH^-) \longrightarrow (C_2H_3O_2^- + Na^+) + CH_4O$$
soit $CH_3COOCH_3 + (Na^+ + OH^-) \longrightarrow (CH_3COO^- + Na^+) + CH_3OH$.`, bareme: '0,5 pt' },
            { ref: '4.4.2.', body: 'Cette réaction est une saponification (hydrolyse basique de l’ester). Elle est lente et totale.', bareme: '0,75 pt' },
            { ref: '4.4.3.', body: r`La soude étant en excès, $n(CH_3COONa) = n(\text{ester}) = 1$ mol. Avec $M(CH_3COONa) = 2 \times 12 + 3 \times 1 + 2 \times 16 + 23 = 82\ \text{g.mol}^{-1}$ :
$$m(CH_3COONa) = n \times M = 1 \times 82 = 82\ \text{g}.$$`, bareme: '0,5 pt' }
          ]
        }
      ],
      erratum: r`au corrigé 4.4.3, la formule écrite pour la quantité de matière est « $n(C_2H_4O)$ » : il faut lire $n(C_2H_3O_2Na)$, ou $n(\text{ester})$, qui vaut $1$ mol ; le résultat $82$ g est exact.`
    }
  ]
};
