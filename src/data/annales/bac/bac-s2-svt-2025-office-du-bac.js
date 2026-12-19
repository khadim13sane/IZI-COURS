/**
 * BAC 2025, Sciences de la Vie et de la Terre S2-S2A-S4-S5, 1er groupe (Office du Baccalauréat, code 2025GS28NA0134).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2025/epreuve__Epreuve-SVT-S2-1erGr__2025-07_Sujet-SVT-S2-2025.pdf
 *   scripts/pdfs/officedubac/2025/corrige__Corrige-SVT-S2-1erGr__2025-07_Corrige-SVT-S2-2025.pdf
 * Les schémas (sarcomère au repos et en contraction, schéma de synthèse, coupe du néphron) ne sont pas reproduits :
 * ils sont décrits en texte.
 */
const r = String.raw;

export const BAC_S2_SVT_2025_OFFICE = {
  id: 'bac-s2-svt-2025-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'svt',
  subjectSlug: 'svt',
  subjectLabel: 'SVT',
  typeEpreuve: 'svt',
  series: 'Terminale S2 · S2A · S4 · S5',
  seriesCodes: ['S2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2025 — SVT S2-S2A-S4-S5 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 6,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session 2025, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète : maîtrise des connaissances (contraction musculaire), exercice 1 (génétique de la drosophile, liaison partielle) et exercice 2 (régulation de la pression osmotique et artérielle chez un grand brûlé, rôle de l’ADH).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2025',
    groupe: 'Épreuve du 1er groupe',
    code: '2025GS28NA0134',
    duree: '4 heures',
    series: 'S2 – S2A – S4 – S5',
    coef: 'Coef. 6 (S2, S2A) · Coef. 5 (S4, S5)',
    discipline: 'S C I E N C E S   D E   L A   V I E   E T   D E   L A   T E R R E',
    notice: 'Le schéma d’interprétation du sarcomère et le schéma de synthèse sont notés dans le barème. La communication (plan, qualité de l’expression, présentation) est notée sur 2 points.'
  },
  exercises: [
    {
      id: 'bac-s2-svt25o-p1',
      title: 'I. MAÎTRISE DES CONNAISSANCES',
      pointsLabel: '05 points',
      introBlock: r`Dans une discussion entre camarades de classe de TS2, l’un d’eux affirme que le mécanisme de la contraction musculaire fait intervenir différentes molécules (ATP, tropomyosine, etc.) et que ces dernières sont impliquées dans la conversion de l’énergie chimique en énergie mécanique. Tu es sollicité pour apporter des éclairages dans le sens d’une meilleure compréhension de l’affirmation du camarade.

Explique les mécanismes moléculaires qui s’effectuent dans la fibre musculaire lors de son passage de l’état de repos à l’état de contraction.

L’exposé comporte une introduction, un développement et une conclusion ; il est illustré par un schéma d’interprétation, à la même échelle, d’un sarcomère au repos comparativement à celui d’un sarcomère en contraction.`,
      inkSolution: [
        {
          label: 'Introduction (0,75 pt)',
          items: [
            { body: 'La fibre musculaire est une cellule spécialisée renfermant diverses molécules qui lui permettent d’assurer la conversion de l’énergie chimique en énergie mécanique pour sa contraction.', bareme: '0,25 pt' },
            { body: 'Problème : quels sont les mécanismes moléculaires qui se déroulent au sein de la fibre musculaire au repos et durant la secousse musculaire ?', bareme: '0,25 pt' },
            { body: 'Annonce du plan : par un texte illustré, nous expliquerons le mécanisme moléculaire au repos puis durant la secousse musculaire.', bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Développement',
          items: [
            { ref: '1)', body: '**Mécanisme moléculaire dans la fibre musculaire au repos.** Une molécule d’ATP est fixée sur la tête de chaque molécule du myofilament épais de myosine. Mais les sites d’attachement de la myosine sur le myofilament d’actine sont masqués par la molécule de tropomyosine.', bareme: '0,75 pt' },
            { ref: '2)', body: '**Mécanisme moléculaire durant la secousse musculaire.**' },
            { body: '- **Attachement** : le potentiel d’action musculaire se propage à l’intérieur de la fibre le long des tubules transverses. Ce potentiel d’action provoque, par modification de la perméabilité du réticulum endoplasmique lisse, la libération des ions $\\text{Ca}^{2+}$ dans le sarcoplasme. Au contact du $\\text{Ca}^{2+}$, la troponine se déforme et repousse la tropomyosine : les sites sont ainsi démasqués, ce qui permet la fixation des complexes ATP-myosine sur les myofilaments voisins d’actine (formation de ponts actino-myosine).', bareme: '0,5 pt' },
            { body: '- **Glissement** : cette fixation active la myosine qui catalyse l’**hydrolyse de l’ATP** produisant de l’énergie. L’énergie libérée provoque, par **pivotement des têtes de myosine**, le déplacement relatif des myofilaments d’actine par rapport aux myofilaments de myosine : il y a un raccourcissement des sarcomères qui entraîne la contraction de la fibre musculaire.', bareme: '0,5 pt' },
            { body: '- **Détachement** : la fixation de nouvelles molécules d’ATP sur les têtes de myosine provoque le détachement des myofilaments d’actine. En l’absence d’un nouveau potentiel d’action musculaire, la réabsorption active du $\\text{Ca}^{2+}$ par les citernes du réticulum endoplasmique lisse entraîne le relâchement de la fibre musculaire.', bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Schéma comparatif (1,5 pt)',
          items: [
            { body: 'Le schéma (non reproduit) montre, à la même échelle, le sarcomère au repos puis le sarcomère en contraction, avec les légendes : strie Z, sarcomère, demi-disque clair, disque sombre, bande H, myofilaments d’actine et de myosine. En contraction, le sarcomère, les demi-disques clairs et la bande H sont réduits, alors que la longueur du disque sombre (myosine) ne change pas.', bareme: '1,5 pt' }
          ]
        },
        {
          label: 'Conclusion',
          items: [
            { body: 'Au repos, la tropomyosine masque les sites d’attachement de la myosine sur l’actine. En activité, le potentiel d’action musculaire déclenche la libération des ions $\\text{Ca}^{2+}$. Ces ions permettent la formation des ponts actino-myosine et donc l’hydrolyse de l’ATP à l’origine du glissement des myofilaments.', bareme: '0,5 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s2-svt25o-ex1',
      title: 'II. COMPÉTENCES MÉTHODOLOGIQUES — EXERCICE 1',
      pointsLabel: '06 points',
      introBlock: r`Les drosophiles sont des mouches qui sont souvent utilisées dans les expériences de croisements en génétique.

Un premier croisement de drosophiles femelles de race pure à ailes longues et à corps noir avec des drosophiles mâles de race pure à ailes courtes et à corps gris est réalisé.

Un deuxième croisement entre les individus de la première génération (F1) issus du premier croisement a engendré une deuxième génération (F2) qui comporte, quel que soit le sens du croisement :
- 499 mouches à ailes longues et à corps gris ;
- 251 mouches à ailes longues et à corps noir ;
- 250 mouches à ailes courtes et à corps gris.`,
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            {
              num: '1.',
              text: 'Exploite les résultats de ces deux croisements afin de préciser :',
              subs: [
                { num: '1.a-', text: 'la relation de dominance entre les allèles de chaque gène.', bareme: '0,75 point' },
                { num: '1.b-', text: 'la relation d’indépendance ou de liaison entre les gènes contrôlant les caractères étudiés.', bareme: '0,75 point' },
                { num: '1.c-', text: 'les génotypes des parents et de leurs descendants F1.', bareme: '0,75 point' }
              ]
            },
            {
              num: '2.',
              text: 'Un troisième croisement est effectué entre une femelle de la F1 et un mâle à ailes courtes et à corps noir. Parmi les drosophiles obtenues dans la descendance, il y a 15 % de drosophiles à ailes longues et corps gris.',
              subs: [
                { num: '2.a-', text: 'Que déduis-tu de ce résultat ?', bareme: '0,5 point' },
                { num: '2.b-', text: 'En tenant compte du résultat du troisième croisement et de l’absence de crossing-over chez le mâle de la drosophile, établis l’échiquier du 2ème croisement (F1 × F1).', bareme: '01 point' },
                { num: '2.c-', text: 'Prévois la composition phénotypique de la descendance, sur 400 individus issus du 3ème croisement (pour cela, précise les phénotypes et les génotypes en réalisant l’échiquier de croisement).', bareme: '01,25 point' }
              ]
            },
            {
              num: '3.',
              text: 'Une mouche M1 de la F2 parmi les 251 est isolée ; elle est croisée avec une mouche M2 de sexe opposé prise parmi les 250 obtenues également en F2. Les résultats de ce croisement sont : 21 mouches à ailes longues et à corps gris ; 20 mouches à ailes longues et à corps noir ; 19 mouches à ailes courtes et à corps gris ; 20 mouches à ailes courtes et à corps noir. Exploite les résultats de ce croisement afin de déterminer les génotypes des mouches M1, M2 et de leurs descendants.',
              bareme: '01 point'
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Question 1',
          items: [
            { ref: '1.a', body: 'Il y a une transmission de deux caractères héréditaires, la couleur du corps et la longueur des ailes : il s’agit d’un dihybridisme.' },
            { body: '- **Longueur des ailes** : en F2, on a au total $750$ drosophiles à ailes longues contre $250$ à ailes courtes, soit $75\\,\\%$ contre $25\\,\\%$ ; l’allèle « ailes longues » est donc dominant sur l’allèle « ailes courtes ».', bareme: '0,5 pt' },
            { body: '- **Couleur du corps** : en F2, on a au total $749$ drosophiles à corps gris contre $251$ à corps noir, soit environ $75\\,\\%$ contre $25\\,\\%$ ; l’allèle « corps gris » est donc dominant sur l’allèle « corps noir ».', bareme: '0,25 pt' },
            { body: 'Notations : couple d’allèles $(G, n)$ pour la couleur du corps ($G$ : gris, $n$ : noir) et $(L, c)$ pour la longueur des ailes ($L$ : longues, $c$ : courtes).' },
            { ref: '1.b', body: 'Le deuxième croisement donne une F2 hétérogène avec 3 phénotypes dans des proportions voisines de $50\\,\\%\\ [LG] + 25\\,\\%\\ [Ln] + 25\\,\\%\\ [cG]$. Cette répartition est très différente de celle d’un dihybridisme avec dominance et disjonction indépendante des caractères ($56{,}25\\,\\%$ ; $18{,}75\\,\\%$ ; $18{,}75\\,\\%$ ; $6{,}25\\,\\%$, soit $9 : 3 : 3 : 1$) : c’est une exception à la 3ème loi de Mendel. Les deux gènes ne sont donc pas indépendants : **ils sont liés**.', bareme: '0,75 pt' },
            { ref: '1.c', body: 'Génotypes : **P1** $\\dfrac{Ln}{Ln}$ ; **P2** $\\dfrac{cG}{cG}$ ; **F1** $\\dfrac{Ln}{cG}$.', bareme: '0,75 pt' }
          ]
        },
        {
          label: 'Question 2',
          items: [
            { ref: '2.a', body: 'Le 3ème croisement est un test-cross entre une femelle F1 dihétérozygote $\\dfrac{Ln}{cG}$ et un mâle dihomozygote récessif $\\dfrac{cn}{cn}$. Si les deux gènes étaient liés avec linkage absolu, la descendance serait formée de 2 phénotypes parentaux seulement, dans les proportions $50\\,\\% + 50\\,\\%$. Or la descendance contient $15\\,\\%$ de $[LG]$ : la liaison est donc **partielle** (il y a eu crossing-over chez la femelle).', bareme: '0,5 pt' },
            { ref: '2.b', body: 'F1 × F1 : $\\dfrac{Ln}{cG} \\times \\dfrac{Ln}{cG}$. La femelle produit 4 types de gamètes : $35\\,\\%\\ Ln$, $35\\,\\%\\ cG$, $15\\,\\%\\ LG$, $15\\,\\%\\ cn$. Le mâle, sans crossing-over, produit seulement 2 types de gamètes parentaux : $50\\,\\%\\ Ln$ et $50\\,\\%\\ cG$. Échiquier (cases : génotype et phénotype, proportion) :', bareme: '01 pt' },
            { ref: '2.c', body: 'Échiquier du 3ème croisement (femelle F1 × mâle $\\dfrac{cn}{cn}$) : $\\dfrac{Ln}{cn}\\ [Ln]$ ($35\\,\\%$), $\\dfrac{cG}{cn}\\ [cG]$ ($35\\,\\%$), $\\dfrac{LG}{cn}\\ [LG]$ ($15\\,\\%$), $\\dfrac{cn}{cn}\\ [cn]$ ($15\\,\\%$). Sur $400$ individus : $[Ln] = 140$ ; $[cG] = 140$ ; $[LG] = 60$ ; $[cn] = 60$.', bareme: '01,25 pt' }
          ],
          table: {
            headers: ['Gamètes ♂ \\ ♀', '35 % Ln', '35 % cG', '15 % LG', '15 % cn'],
            rows: [
              ['50 % Ln', 'Ln//Ln [Ln] 17,5 %', 'Ln//cG [LG] 17,5 %', 'Ln//LG [LG] 7,5 %', 'Ln//cn [Ln] 7,5 %'],
              ['50 % cG', 'Ln//cG [LG] 17,5 %', 'cG//cG [cG] 17,5 %', 'LG//cG [LG] 7,5 %', 'cG//cn [cG] 7,5 %']
            ]
          }
        },
        {
          label: 'Question 3',
          items: [
            { ref: '3', body: 'Les phénotypes $[Ln] \\times [cG]$ donnent 4 phénotypes dans la même proportion de $\\dfrac14$ chacun, et les deux gènes sont liés. L’apparition du phénotype $[cn]$ montre que chaque mouche a produit un gamète de type $cn$. Les deux mouches sont donc : **M1** $\\dfrac{Ln}{cn}$ et **M2** $\\dfrac{cG}{cn}$.', bareme: '01 pt' },
            { body: 'Descendance : $\\tfrac14\\ \\dfrac{Ln}{cG}\\ [LG]$ ; $\\tfrac14\\ \\dfrac{Ln}{cn}\\ [Ln]$ ; $\\tfrac14\\ \\dfrac{cG}{cn}\\ [cG]$ ; $\\tfrac14\\ \\dfrac{cn}{cn}\\ [cn]$.' }
          ]
        }
      ],
      erratum: r`le total de F2 est de $1000$ individus ($499 + 251 + 250$) ; les $749$ drosophiles à corps gris du corrigé sont bien $499 + 250$. Dans l’échiquier du corrigé, la case $\dfrac{Ln}{LG}$ doit être lue $[LG]$ (présence de l’allèle $G$ dominant et de $L$) : le décompte final $25\,\%\ [Ln]$, $50\,\%\ [LG]$, $25\,\%\ [cG]$ est correct. Dans l’énoncé, la sous-question 2.c fait référence au « 3ème croisement » et non au 2ème.`
    },
    {
      id: 'bac-s2-svt25o-ex2',
      title: 'EXERCICE 2',
      pointsLabel: '07 points',
      introBlock: r`Un homme est admis à l’hôpital à la suite de brûlures couvrant approximativement 15 % de sa surface corporelle. Il présente des œdèmes dus à l’accumulation de plasma sanguin dans les espaces intercellulaires. Les documents 1, 2 et 3 sont mis à ta disposition pour apporter des éclairages sur la régulation de certains paramètres chez cet individu.

**DOCUMENT 1 :** résultats d’examens cliniques effectués avant, puis au cours d’un traitement d’urgence (valeurs normales : tension artérielle $120/80$ mm Hg ; pouls $70$).`,
      dataTable: {
        headers: ['Paramètres mesurés', 'À l’admission', '1 heure plus tard', '2 heures plus tard'],
        rows: [
          ['Tension artérielle (mm Hg)', '100/60', '111/60', '112/64'],
          ['Pouls (battements/min)', '112', '110', '116'],
          ['Volume de solution isotonique de NaCl à 9 ‰ perfusé dans une veine (mL)', '—', '60', '120']
        ]
      },
      parts: [
        {
          title: 'DOCUMENT 2 : mode d’action de la vasopressine (ou ADH)',
          points: '',
          statement: r`**Document 2a : informations sur le rein, la perméabilité et l’osmolarité.**
- Le rein est constitué d’un ensemble d’unités appelées tubes urinifères ou néphrons (figure non reproduite : capsule de Bowman, glomérule, artérioles afférente et efférente, tube contourné proximal, anse de Henlé, tube contourné distal, canal collecteur, capillaire péritubulaire). Au niveau des capillaires du glomérule, il y a filtration du plasma sanguin puis, à différents niveaux, réabsorption des substances utiles à l’organisme telles que l’eau et le glucose.
- L’osmolarité d’une solution est l’expression du nombre de particules libres (ions ou molécules) présentes dans un volume donné de liquide. L’osmolarité de l’urine au niveau (U) est de 500 milliosmoles (mOsm) environ tandis que celle du milieu extracellulaire (M) entourant le tube collecteur est de 1200 mOsm.
- La perméabilité de la paroi du tube collecteur du néphron varie en fonction du taux de vasopressine plasmatique.

**Document 2b : résultats de mesures effectuées dans le sang en fonction du taux de vasopressine (ADH).** Le tableau suivant indique les résultats de mesures effectuées lorsque le taux de vasopressine dans le sang est faible ou élevé :
- Taux faible : débit de filtration du plasma au niveau du glomérule $125$ mL/min ; volume d’urine émis en 24 heures $23{,}3$ L ; concentration de l’urine émise en 24 heures $30$ millimoles/L.
- Taux élevé : débit de filtration $125$ mL/min ; volume d’urine $0{,}5$ L ; concentration de l’urine $1400$ millimoles/L.`,
          questions: []
        },
        {
          title: 'DOCUMENT 3 : série d’expériences sur l’origine et les conditions de sécrétion de l’ADH',
          points: '',
          statement: r`a) La stimulation électrique de certains neurones de l’hypothalamus entraîne une diminution de la diurèse.
b) L’ablation de l’hypophyse postérieure entraîne une augmentation de la diurèse.
c) Un rein isolé est perfusé à l’aide d’un liquide physiologique, une émission d’urine est constatée. Lorsque le liquide physiologique contient des extraits posthypophysaires ou de la vasopressine, le volume d’urine éliminé diminue.
d) Une diminution de la tension artérielle ou une augmentation de l’osmolarité plasmatique entraîne une augmentation du taux de vasopressine dans le sang.`,
          questions: []
        },
        {
          title: 'CONSIGNE',
          points: '',
          statement: '',
          questions: [
            { num: '1)', text: 'En te fondant sur le document 2b, calcule dans les deux cas considérés : la quantité de plasma filtrée en 24 heures ; le pourcentage de réabsorption de l’eau ; la quantité de substances éliminées en 24 heures.', bareme: '01,5 point' },
            { num: '2)', text: 'À partir de l’exploitation des documents et des résultats des calculs, explique les mécanismes de régulation de la pression osmotique et de la pression artérielle chez le grand brûlé.', bareme: '04,5 points' },
            { num: '3)', text: 'Récapitule par un schéma de synthèse la régulation des paramètres étudiés.', bareme: '01 point' }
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
          label: 'Question 1 (01,5 pt)',
          items: [
            { body: '$24\\ \\text{h} = 24 \\times 60 = 1440$ min.' },
            { body: '**Taux d’ADH faible** : plasma filtré en 24 h $= 125 \\times 1440 = 180\\,000$ mL $= 180$ L ; eau réabsorbée $= 180 - 23{,}3 = 156{,}7$ L, soit $\\dfrac{156{,}7}{180} \\times 100 = 87{,}05\\ \\%$ ; substances éliminées $= 30 \\times 23{,}3 = 699 \\approx 700$ millimoles.', bareme: '0,75 pt' },
            { body: '**Taux d’ADH élevé** : plasma filtré en 24 h $= 180$ L ; eau réabsorbée $= 180 - 0{,}5 = 179{,}5$ L, soit $\\dfrac{179{,}5}{180} \\times 100 = 99{,}72\\ \\%$ ; substances éliminées $= 0{,}5 \\times 1400 = 700$ millimoles.', bareme: '0,75 pt' }
          ],
          table: {
            headers: ['Taux d’ADH', 'Plasma filtré (24 h)', 'Eau réabsorbée', 'Réabsorption', 'Substances éliminées'],
            rows: [
              ['Faible', '180 L', '156,7 L', '87,05 %', '≈ 700 mmol'],
              ['Élevé', '180 L', '179,5 L', '99,72 %', '700 mmol']
            ]
          }
        },
        {
          label: 'Question 2 (04,5 pts) — exploitation des documents',
          items: [
            { ref: 'Doc. 1', body: 'À l’admission, la tension artérielle est de $100/60$ mm Hg et le pouls de $112$ battements/min ; une heure plus tard, après $60$ mL de NaCl à 9 ‰, la tension s’élève à $111/60$ et le pouls diminue légèrement ($110$) ; deux heures après l’admission, après $60$ mL supplémentaires (total $120$ mL), la tension augmente encore ($112/64$) et le pouls remonte ($116$). Lors de l’admission d’un brûlé à $15\\,\\%$ de la surface corporelle, on note donc une hypotension et une tachycardie. Après perfusion de $120$ mL d’une solution isotonique de NaCl, la tension artérielle et le rythme cardiaque tendent à revenir à la normale : il existe un mécanisme de régulation.', bareme: '1 pt' },
            { ref: 'Doc. 2', body: 'En 24 h, quelle que soit la quantité d’ADH : la quantité de plasma filtré est la même ($180$ L) ; la réabsorption d’eau par les néphrons augmente et passe de $87\\,\\%$ (ADH faible) à $99{,}7\\,\\%$ (ADH élevée) ; la quantité de substances éliminées est constante ($700$ millimoles). Déduction : une libération importante d’ADH entraîne une réabsorption importante d’eau par les néphrons ; elle n’affecte ni la quantité de plasma filtrée, ni celle des substances éliminées.', bareme: '1,25 pt' },
            { ref: 'Doc. 3', body: 'a) L’activité de certains neurones hypothalamiques diminue la diurèse. b) Le contrôle hypothalamique passe par la posthypophyse, qui a une action antidiurétique. c) L’action antidiurétique de la posthypophyse se fait par voie humorale (sanguine), grâce à la vasopressine ou ADH. d) La libération d’ADH est déclenchée par une hypotension ou une augmentation de l’osmolarité sanguine.', bareme: '1 pt' },
            { ref: 'Synthèse', body: 'Lors d’une brûlure (à $15\\,\\%$ de la surface corporelle), la pression artérielle chute brusquement et, parallèlement, une augmentation de la concentration sanguine (osmolarité sanguine) est notée. Lorsque la pression osmotique du plasma s’élève, l’ADH est sécrétée par certains neurones hypothalamiques au niveau de la posthypophyse. Cette vasopressine stimule les tubes collecteurs des néphrons, entraînant une réabsorption d’eau pour limiter les pertes urinaires (antidiurèse). Cela diminue la quantité d’urine en conservant la quantité de substances à éliminer, d’où une urine réduite et concentrée. La résultante de ce mécanisme est une correction de la pression osmotique sanguine et de la pression artérielle.', bareme: '1,25 pt' }
          ]
        },
        {
          label: 'Question 3 (01 pt) — schéma de synthèse',
          items: [
            { body: 'Brûlure $\\rightarrow$ diminution de la pression artérielle et augmentation de la pression osmotique $\\xrightarrow{+}$ osmorécepteurs de l’hypothalamus $\\rightarrow$ posthypophyse $\\xrightarrow{+}$ augmentation de la sécrétion d’ADH $\\xrightarrow{+}$ augmentation de la réabsorption de l’eau par les reins $\\rightarrow$ augmentation de la pression artérielle et diminution de la pression osmotique. (Un schéma ne montrant qu’un seul paramètre est noté $0{,}75$ pt.)', bareme: '1 pt' }
          ]
        }
      ],
      erratum: r`le corrigé arrondit $30 \times 23{,}3 = 699$ à $700$ millimoles pour pouvoir conclure que la quantité de substances éliminées est constante. Le document 2a (osmolarités $500$ et $1200$ mOsm) n’est pas exploité par le corrigé officiel.`
    }
  ]
};
