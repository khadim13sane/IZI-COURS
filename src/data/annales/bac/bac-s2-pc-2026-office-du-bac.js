/**
 * BAC 2026, Sciences physiques S2-S2A-S4-S5, 1er groupe, session normale (Office du Baccalauréat, code 2026GS27NA0133).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-SCPH-S2-1erGr__2026-06_SCIENCES-PHYSIQUES-S2-1ER-GR-26.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Corr-SCPH-S2-1erGr__2026-06_Corrige_epreuve_S2_1-ergroupe_2026_stabilise.pdf
 * Concordance vérifiée : même code 2026GS27NA0133 sur l'épreuve et le corrigé, mêmes séries (S2-S2A coef. 6 ; S4-S5 coef. 5),
 * même durée (4 h) et mêmes cinq exercices (chimie organique, dosage de l'aspirine, gravitation, circuit RLC, niveaux d'énergie et interférences).
 * Les figures (schéma du circuit, courbe de dosage, figure 2 de l'annexe I = g(f), schéma de la force gravitationnelle) ne sont pas reproduites :
 * les valeurs lues dessus dans le corrigé officiel sont rappelées dans le texte. L'annexe (figure 2) n'est pas jointe au PDF de l'épreuve.
 */
const r = String.raw;

export const BAC_S2_PC_2026_OFFICE = {
  id: 'bac-s2-pc-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'physique-chimie',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale S2 · S2A · S4 · S5',
  seriesCodes: ['S2'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2026 — Sciences physiques S2-S2A-S4-S5 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 6,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète en cinq exercices de 4 points : dérivés d’acides carboxyliques et synthèse de l’éthanoate d’éthyle, dosage pH-métrique de l’aspirine, satellite Sahel-Sat (gravitation), circuit RLC en résonance, niveaux d’énergie de l’hydrogène et interférences de Young.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GS27NA0133',
    duree: '4 heures',
    series: 'S2 – S2A – S4 – S5',
    coef: 'Coef. 6 (S2, S2A) · Coef. 5 (S4, S5)',
    discipline: 'S C I E N C E S   P H Y S I Q U E S',
    notice: ''
  },
  exercises: [
    {
      id: 'bac-s2-pc26o-ex1',
      title: 'EXERCICE 1 — Chimie organique',
      pointsLabel: '04 points',
      introBlock: r`Une entreprise agroalimentaire sénégalaise, située dans le Walo, spécialisée dans la fabrication de boissons et de confiseries, souhaite développer de nouveaux arômes artificiels destinés à améliorer l’odeur et le goût de ses produits. Pour cela, le laboratoire de recherche utilise différents composés organiques dérivés des acides carboxyliques afin de synthétiser des esters possédant des odeurs fruitées agréables et une bonne stabilité chimique.

Dans le laboratoire industriel, on trouve les composés organiques suivants : chlorure de méthylpropanoyle ($A$) ; anhydride propanoïque ($B$) ; butanamide ($C$) ; éthanoate d’éthyle ($D$) et acide 2-hydroxypentanoïque ($E$).`,
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            { num: '1.1.', text: r`Écrire les formules semi-développées des composés $A$, $B$, $C$ et $D$.`, bareme: '1 point' },
            { num: '1.2.', text: r`Les composés $A$ et $B$ peuvent être synthétisés à partir d’acides carboxyliques. Écrire les équations-bilans de formation des composés $A$ et $B$.`, bareme: '0,5 point' },
            { num: '1.3.', text: r`La réaction de décarboxylation du composé $E$ (acide 2-hydroxypentanoïque) donne un alcool $(F)$. L’oxydation ménagée de l’alcool $(F)$ en milieu acide par les ions permanganate donne un composé organique $(G)$ qui réagit avec la 2,4-dinitrophénylhydrazine (DNPH) et le réactif de Schiff. Déterminer les formules semi-développées et les noms des composés organiques $(F)$ et $(G)$.`, bareme: '1 point' },
            {
              num: '1.4.',
              text: r`Une technicienne du laboratoire s’intéresse à la synthèse de l’éthanoate d’éthyle $(D)$.`,
              subs: [
                { num: '1.4.1.', text: r`Écrire l’équation-bilan de la réaction de formation de l’éthanoate d’éthyle à partir de l’acide carboxylique et de l’alcool correspondants et donner les caractéristiques de la réaction.`, bareme: '0,75 point' },
                { num: '1.4.2.', text: r`Dans un ballon, elle introduit un volume $V_1 = 20$ mL de l’acide et un volume $V_2 = 10$ mL de l’alcool avec quelques gouttes d’acide sulfurique concentré. Le mélange est chauffé à reflux pendant quelques minutes, puis refroidi. Le produit organique récupéré, à la fin de la réaction, a une masse $m_e$. Le rendement de la réaction est $90\ \%$. Déterminer la valeur de la masse $m_e$.`, bareme: '0,75 point' }
              ],
              note: r`Les masses volumiques respectives de l’acide carboxylique et de l’alcool utilisés sont $\rho_1 = 1{,}049\ \text{g.mL}^{-1}$ et $\rho_2 = 0{,}789\ \text{g.mL}^{-1}$. On donne en $\text{g.mol}^{-1}$ : $M(C) = 12$ ; $M(H) = 1$ ; $M(O) = 16$.`
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '1.1.', body: r`$A$ : $CH_3\text{–}CH(CH_3)\text{–}COCl$ ; $B$ : $CH_3\text{–}CH_2\text{–}CO\text{–}O\text{–}CO\text{–}CH_2\text{–}CH_3$ ; $C$ : $CH_3\text{–}CH_2\text{–}CH_2\text{–}CONH_2$ ; $D$ : $CH_3\text{–}COO\text{–}CH_2\text{–}CH_3$.`, bareme: '4 × 0,25 pt' },
            { ref: '1.2.', body: r`$$CH_3\text{–}CH(CH_3)\text{–}COOH + SOCl_2 \longrightarrow CH_3\text{–}CH(CH_3)\text{–}COCl + HCl + SO_2$$
D’autres réactifs comme $PCl_5$ et $PCl_3$ peuvent être utilisés.`, bareme: '0,25 pt' },
            { body: r`$$2\,CH_3\text{–}CH_2\text{–}COOH \xrightarrow{\ P_4O_{10}/\Delta\ } CH_3\text{–}CH_2\text{–}CO\text{–}O\text{–}CO\text{–}CH_2\text{–}CH_3 + H_2O$$`, bareme: '0,25 pt' },
            { ref: '1.3.', body: r`$F$ : $CH_3\text{–}CH_2\text{–}CH_2\text{–}CH_2OH$, butan-1-ol ; $G$ : $CH_3\text{–}CH_2\text{–}CH_2\text{–}CHO$, butanal.`, bareme: '2 × 0,25 pt + 2 × 0,25 pt' },
            { ref: '1.4.1.', body: r`$$CH_3\text{–}COOH + CH_3\text{–}CH_2OH \rightleftharpoons CH_3\text{–}COO\text{–}CH_2\text{–}CH_3 + H_2O$$
Caractéristiques : la réaction est lente, réversible (limitée) et athermique.`, bareme: '0,5 pt + 0,25 pt' },
            { ref: '1.4.2.', body: r`$n_{alcool} = \dfrac{\rho_2 V_2}{M} = \dfrac{0{,}789 \times 10}{46} = 0{,}17$ mol et $n_{acide} = \dfrac{\rho_1 V_1}{M} = \dfrac{1{,}049 \times 20}{60} = 0{,}35$ mol. L’alcool est le réactif limitant. Le rendement s’écrit $R = \dfrac{n_{\text{ester obtenu}}}{n_{\text{ester théorique}}} \times 100 = \dfrac{m_e}{n_{alcool}\,M_e} \times 100$, d’où
$$m_e = \frac{R \times n_{alcool} \times M_e}{100} = \frac{90 \times 0{,}17 \times 88}{100} = 13{,}46\ \text{g} \approx 13{,}5\ \text{g}.$$`, bareme: '0,25 pt + 0,25 pt + 0,25 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s2-pc26o-ex2',
      title: 'EXERCICE 2 — Dosage de l’aspirine',
      pointsLabel: '04 points',
      introBlock: r`Dans le cadre du contrôle de qualité des médicaments, les laboratoires pharmaceutiques doivent vérifier que la quantité de principe actif indiquée sur les emballages correspond réellement à celle contenue dans les comprimés. L’aspirine, ou acide acétylsalicylique, est un médicament couramment utilisé pour ses propriétés antalgiques et antipyrétiques. On se propose de vérifier expérimentalement l’indication « 500 mg » figurant sur une boîte d’aspirine à l’aide d’un dosage pH-métrique, et de mettre en évidence l’intérêt d’une solution tamponnée.`,
      parts: [
        {
          title: '2.1. Détermination de la masse d’acide par dosage pH-métrique',
          points: '',
          statement: r`On dissout un comprimé d’« aspirine 500 » dans une fiole jaugée contenant $500$ mL d’eau distillée. On dose $200$ mL de la solution ainsi préparée avec une solution d’hydroxyde de sodium de concentration molaire volumique $C_b = 1{,}0 \times 10^{-1}\ \text{mol.L}^{-1}$. Les résultats du dosage sont consignés dans le tableau ci-après.`,
          dataTable: {
            headers: ['Vb (mL)', '0', '2,0', '4,0', '6,0', '8,0', '10,0', '10,3', '10,5', '10,7', '10,9', '11,0', '11,1', '11,2'],
            rows: [['pH', '3,1', '3,3', '3,5', '3,7', '4,1', '4,7', '5,0', '5,2', '5,7', '6,6', '7,1', '8,6', '9,3']]
          },
          questions: [
            { num: '2.1.1.', text: r`Écrire l’équation-bilan de la réaction de dosage en prenant $AH$ comme formule moléculaire de l’acide acétylsalicylique.`, bareme: '0,5 point' },
            { num: '2.1.2.', text: r`Tracer la courbe représentant la variation du pH en fonction du volume $V_b$ d’hydroxyde de sodium versé dans les $200$ mL de solution d’aspirine. Échelles : $1$ cm pour $1$ mL ; $1$ cm pour $1$ unité pH.`, bareme: '0,75 point' }
          ]
        },
        {
          title: '',
          points: '',
          statement: r`Suite du tableau de valeurs :`,
          dataTable: {
            headers: ['Vb (mL)', '11,5', '11,7', '12,0', '13,0', '14,0', '16,0'],
            rows: [['pH', '9,9', '10,1', '10,3', '10,6', '10,8', '11,0']]
          },
          questions: [
            { num: '2.1.3.', text: r`Déterminer graphiquement les coordonnées du point d’équivalence $E$ $(V_{bE} ; pH_E)$.`, bareme: '0,5 point' },
            { num: '2.1.4.', text: r`Déterminer la concentration $C_a$ de la solution dosée. En déduire la masse $m_a$ (en mg) d’aspirine contenue dans le comprimé. On donne $M(AH) = 180\ \text{g.mol}^{-1}$.`, bareme: '0,75 point' },
            { num: '2.1.5.', text: r`L’étiquette indique $500$ mg. Calculer l’écart relatif $E_r = \left|\dfrac{500 - m_a}{500}\right| \times 100$. Le résultat est-il conforme si on accepte une marge d’erreur relative de $3\ \%$ ?`, bareme: '0,5 point' }
          ]
        },
        {
          title: '2.2. Analyse de l’espèce prédominante',
          points: '',
          statement: r`L’aspirine est un acide faible noté $AH$ de $pK_a = 3{,}5$.`,
          questions: [
            { num: '2.2.1.', text: r`Représenter le diagramme de prédominance de l’aspirine. Identifier l’espèce majoritaire ($AH$ ou $A^-$) dans l’estomac où le $pH = 1{,}5$.`, bareme: '0,5 point' },
            { num: '2.2.2.', text: r`Dans l’estomac, l’aspirine tamponnée maintient le pH à $3{,}6$. Définir une solution tampon. Donner ses propriétés.`, bareme: '0,5 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: '2.1. Dosage pH-métrique',
          items: [
            { ref: '2.1.1.', body: r`$$AH + (Na^+ + OH^-) \longrightarrow (Na^+ + A^-) + H_2O$$`, bareme: '0,5 pt' },
            { ref: '2.1.2.', body: 'Tracé de la courbe $pH = f(V_b)$ : axes bien gradués, points correctement placés, allure correcte avec saut de pH.', bareme: '3 × 0,25 pt' },
            { ref: '2.1.3.', body: r`Méthode des tangentes parallèles : $V_{bE} \simeq 11{,}0$ mL et $pH_E \simeq 7{,}1$ (ou $7{,}2$).`, bareme: '2 × 0,25 pt' },
            { ref: '2.1.4.', body: r`À l’équivalence, $n(AH) = n(OH^-)$, soit $C_aV_a = C_bV_{bE}$ :
$$C_a = \frac{C_b V_{bE}}{V_a} = \frac{0{,}1 \times 11{,}0}{200} = 5{,}5 \times 10^{-3}\ \text{mol.L}^{-1}.$$
Quantité de matière dans le comprimé (volume $500$ mL) : $n_{total} = C_a \times V_{tot} = 2{,}75 \times 10^{-3}$ mol. Masse d’aspirine :
$$m = n_{total} \times M(AH) = 2{,}75 \times 10^{-3} \times 180 = 0{,}495\ \text{g} = 495\ \text{mg}.$$`, bareme: '3 × 0,25 pt' },
            { ref: '2.1.5.', body: r`$E_r = \left|\dfrac{500 - 495}{500}\right| \times 100 = 1\ \%$. L’écart ($1\ \%$) est inférieur à la marge d’erreur acceptée ($3\ \%$) : le résultat est conforme.`, bareme: '0,25 pt + 0,25 pt' }
          ]
        },
        {
          label: '2.2. Espèce prédominante',
          items: [
            { ref: '2.2.1.', body: r`Diagramme de prédominance : $AH$ prédomine pour $pH < pK_a = 3{,}5$ et $A^-$ pour $pH > 3{,}5$. Dans l’estomac, $pH = 1{,}5 < pK_a = 3{,}5$ : $AH$ est majoritaire.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '2.2.2.', body: 'Une solution tampon est un mélange d’un acide faible ($AH$) et de sa base conjuguée ($A^-$) (ou d’une base faible et de son acide conjugué) dont les concentrations molaires (ou quantités de matière) sont égales ou voisines. Propriété : le pH d’une solution tampon varie peu lors de l’ajout modéré d’un acide, d’une base ou d’eau.', bareme: '0,25 pt + 0,25 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s2-pc26o-ex3',
      title: 'EXERCICE 3 — Gravitation universelle',
      pointsLabel: '04 points',
      introBlock: r`Les pays du Sahel sont confrontés à des problèmes majeurs liés à la désertification, à la raréfaction des ressources en eau et aux changements climatiques. Afin d’améliorer la surveillance de l’environnement et la gestion des ressources naturelles, un groupe de jeunes ingénieurs africains met en place un programme spatial innovant. Ils conçoivent un satellite artificiel appelé Sahel-Sat, destiné à observer l’évolution du couvert végétal, à repérer les zones menacées par la sécheresse et à transmettre rapidement les informations aux centres météorologiques et agricoles de la région. Le satellite est d’abord placé en orbite basse pour effectuer des prises de vues détaillées de la Terre, puis transféré vers une orbite géostationnaire afin d’assurer une transmission continue des données.

La Terre est considérée comme une sphère homogène de centre $O$, de rayon $R_T = 6\,370$ km et de masse $M_T = 5{,}97 \times 10^{24}$ kg ; la période de rotation propre de la Terre est $T = 86\,164$ s ; la constante de gravitation universelle est $G = 6{,}67 \times 10^{-11}$ SI ; l’intensité de la pesanteur au sol est $g_0 = 9{,}8$ SI ; la masse du satellite est $m = 500$ kg. On suppose que le satellite n’est soumis qu’à la force gravitationnelle terrestre.`,
      parts: [
        {
          title: '3.1. Nature du mouvement du satellite et troisième loi de Kepler',
          points: '',
          statement: r`L’étude est réalisée dans le référentiel géocentrique, supposé galiléen.`,
          questions: [
            { num: '3.1.1.', text: r`En appliquant la deuxième loi de Newton, montrer que le mouvement du satellite est uniforme.`, bareme: '0,25 point' },
            { num: '3.1.2.', text: r`Établir l’expression de la vitesse linéaire $v$ du satellite en fonction de $g_0$, $R_T$ et $h$. Calculer sa valeur. On donne $h = 600$ km.`, bareme: '0,75 point' },
            { num: '3.1.3.', text: r`Définir la période de révolution $T$ du satellite $(S)$ puis montrer qu’elle peut s’exprimer par la relation $T = \dfrac{2\pi(R_T + h)}{R_T}\sqrt{\dfrac{R_T + h}{g_0}}$. Énoncer et établir la 3e loi de Kepler.`, bareme: '1 point' }
          ]
        },
        {
          title: '3.2. Orbite géostationnaire',
          points: '',
          statement: r`Pour la phase de transmission de données, le satellite doit rejoindre une orbite géostationnaire d’altitude $H$.`,
          questions: [
            { num: '3.2.1.', text: r`Rappeler les conditions pour qu’un satellite soit géostationnaire.`, bareme: '0,5 point' },
            { num: '3.2.2.', text: r`À partir de la troisième loi de Kepler établie au 3.1.3, déduire l’expression de l’altitude $H$ de l’orbite géostationnaire, puis la calculer.`, bareme: '0,5 point' }
          ]
        },
        {
          title: '3.3. Transfert d’orbite et énergétique',
          points: '',
          statement: r`On souhaite transférer le satellite de son orbite basse d’altitude $h = 600$ km vers l’orbite géostationnaire d’altitude $H$. On rappelle que l’énergie potentielle du satellite $(S)$ sur l’orbite de rayon $r$ est $E_p = -\dfrac{G M_T m}{r}$.`,
          questions: [
            { num: '3.3.1.', text: r`Établir l’expression de l’énergie mécanique totale $E_m$ en fonction de $G$, $M_T$, $m$ et $r$.`, bareme: '0,25 point' },
            { num: '3.3.2.', text: r`Calculer la variation d’énergie mécanique $\Delta E_m$, appelée travail des moteurs, qu’il faut fournir au satellite pour le faire passer de l’orbite basse à l’orbite géostationnaire.`, bareme: '0,75 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: '3.1. Nature du mouvement et période',
          items: [
            { ref: '3.1.1.', body: r`Système : le satellite $S$ de masse $m$ ; référentiel géocentrique, galiléen. Il n’est soumis qu’à la force gravitationnelle $\vec{F} = \dfrac{GM_Tm}{r^2}\vec{n}$. La deuxième loi de Newton donne $\vec{a} = \dfrac{GM_T}{r^2}\vec{n}$. Dans la base de Frenet, $\vec{a} = \dfrac{dv}{dt}\vec{u}_t + \dfrac{v^2}{r}\vec{n}$. Par identification, $a_t = \dfrac{dv}{dt} = 0$ : la vitesse est constante, le mouvement est uniforme.`, bareme: '0,25 pt' },
            { ref: '3.1.2.', body: r`En égalant les accélérations normales : $\dfrac{v^2}{R_T + h} = \dfrac{GM_T}{(R_T + h)^2}$, donc $v = \sqrt{\dfrac{GM_T}{R_T + h}}$. Avec $GM_T = g_0R_T^2$ :
$$v = R_T\sqrt{\frac{g_0}{R_T + h}} = 6{,}37 \times 10^6 \times \sqrt{\frac{9{,}8}{(6{,}37 + 0{,}6) \times 10^6}} \simeq 7554\ \text{m.s}^{-1}.$$`, bareme: '0,5 pt + 0,25 pt' },
            { ref: '3.1.3.', body: r`La période de révolution $T$ est l’intervalle de temps qui sépare deux passages successifs du satellite par le même point de sa trajectoire dans le référentiel géocentrique. Pour un mouvement circulaire uniforme, $T = \dfrac{2\pi r}{v}$ avec $r = R_T + h$ :
$$T = \frac{2\pi r}{R_T\sqrt{g_0/r}} = \frac{2\pi (R_T + h)}{R_T}\sqrt{\frac{R_T + h}{g_0}}.$$`, bareme: '0,25 pt' },
            { body: r`**3e loi de Kepler** : le carré de la période de révolution d’une planète est proportionnel au cube du rayon de son orbite. Établissement :
$$T^2 = \frac{4\pi^2(R_T + h)^3}{g_0R_T^2} \Rightarrow \frac{T^2}{(R_T + h)^3} = \frac{4\pi^2}{g_0R_T^2} = \text{constante}.$$`, bareme: '0,25 pt + 0,25 pt' }
          ]
        },
        {
          label: '3.2. Orbite géostationnaire',
          items: [
            { ref: '3.2.1.', body: 'Un satellite est géostationnaire si : son orbite est circulaire et située dans le plan équatorial ; il tourne dans le même sens que la Terre ; sa période de révolution est égale à la période de rotation propre de la Terre.', bareme: '0,5 pt' },
            { ref: '3.2.2.', body: r`$\dfrac{T^2}{(R_T + H)^3} = \dfrac{4\pi^2}{g_0R_T^2}$ donne $(R_T + H)^3 = \dfrac{T^2g_0R_T^2}{4\pi^2}$, soit
$$H = \left(\frac{T^2g_0R_T^2}{4\pi^2}\right)^{1/3} - R_T = \left(\frac{86164^2 \times 9{,}8 \times (6{,}37 \times 10^6)^2}{4\pi^2}\right)^{1/3} - 6{,}37 \times 10^6 \approx 35\,761\ \text{km}.$$`, bareme: '0,25 pt + 0,25 pt' }
          ]
        },
        {
          label: '3.3. Transfert d’orbite',
          items: [
            { ref: '3.3.1.', body: r`$E_m = E_c + E_p = \dfrac{1}{2}mv^2 - \dfrac{GM_Tm}{r}$ avec $v^2 = \dfrac{GM_T}{r}$ :
$$E_m = \frac{GM_Tm}{2r} - \frac{GM_Tm}{r} = -\frac{GM_Tm}{2r}.$$`, bareme: '0,25 pt' },
            { ref: '3.3.2.', body: r`$$\Delta E_m = E_m(H) - E_m(h) = \frac{GM_Tm}{2}\left(\frac{1}{R_T + h} - \frac{1}{R_T + H}\right) = \frac{g_0R_T^2m}{2}\left(\frac{1}{R_T + h} - \frac{1}{R_T + H}\right) \approx 1{,}2 \times 10^{10}\ \text{J}.$$`, bareme: '0,5 pt + 0,25 pt' }
          ]
        }
      ],
      erratum: r`dans le corrigé, la question 3.1.1 est numérotée « 3.2.1 » : la numérotation correcte est celle de l’énoncé. De plus, $H$ est donnée à $35\,761$ km alors que le calcul avec $R_T = 6{,}37 \times 10^6$ m et $g_0 = 9{,}8$ donne environ $35\,750$ km ; l’écart provient des arrondis et ne change pas $\Delta E_m \approx 1{,}2 \times 10^{10}$ J.`
    },
    {
      id: 'bac-s2-pc26o-ex4',
      title: 'EXERCICE 4 — Circuit (R, L, C)',
      pointsLabel: '04 points',
      introBlock: r`Dans un laboratoire du lycée Mboumba (Podor), avec l’aide de leur professeur, des élèves étudient le fonctionnement des circuits électriques utilisés dans les systèmes modernes de communication tels la radio, la télévision et la téléphonie. Les élèves réalisent un circuit $R, L, C$ monté en série et constitué : d’un résistor de résistance $R$ inconnue ; d’une bobine d’inductance $L = 0{,}12$ H et de résistance interne $r = 18\ \Omega$ ; d’un condensateur de capacité $C$ inconnue. Ce dipôle est branché aux bornes d’un générateur basse fréquence délivrant une tension sinusoïdale de valeur efficace constante $U = 1{,}0$ V (figure 1). La fréquence $f$ du générateur est réglable. Le circuit est parcouru par un courant sinusoïdal d’intensité efficace $I$.

Les élèves proposent de faire d’abord l’étude théorique du dipôle $R, L, C$ ensuite de déterminer expérimentalement la résistance $R$ du résistor et la capacité $C$ du condensateur.`,
      parts: [
        {
          title: '4.1. Étude théorique',
          points: '',
          statement: '',
          questions: [
            { num: '4.1.1.', text: r`Définir la résonance d’intensité.`, bareme: '0,25 point' },
            { num: '4.1.2.', text: r`Donner l’expression de l’impédance $Z(f)$ du circuit en fonction de $R$, $r$, $L$, $C$ et de la fréquence $f$. En déduire son expression à la résonance.`, bareme: '0,5 point' },
            { num: '4.1.3.', text: r`Exprimer l’intensité efficace $I$ du courant en fonction de $f$, $U$, $R$, $r$, $L$ et $C$. En déduire l’expression de l’intensité efficace $I_0$ à la résonance.`, bareme: '0,5 point' },
            { num: '4.1.4.', text: r`Exprimer la fréquence $f_0$ à la résonance en fonction de $L$ et $C$.`, bareme: '0,25 point' }
          ]
        },
        {
          title: '4.2. Étude expérimentale',
          points: '',
          statement: r`Des mesures expérimentales effectuées par les élèves ont permis de tracer la courbe de variation de l’intensité efficace $I$ du courant en fonction de la fréquence $f$ (figure 2, en annexe, non reproduite ici).`,
          questions: [
            { num: '4.2.1.', text: r`Déterminer graphiquement la fréquence de résonance $f_0$ et l’intensité efficace $I_0$ correspondante.`, bareme: '0,5 point' },
            { num: '4.2.2.', text: r`En déduire la valeur de la résistance $R$ du résistor et celle de la capacité $C$ du condensateur.`, bareme: '0,75 point' },
            { num: '4.2.3.', text: r`À partir de la courbe $I = g(f)$, déterminer la largeur de la bande passante $\Delta f$ du circuit.`, bareme: '0,5 point' },
            { num: '4.2.4.', text: r`Déterminer la valeur du facteur de qualité $(Q)$ du circuit. Y a-t-il une surtension aux bornes du condensateur ? Justifier.`, bareme: '0,75 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: '4.1. Étude théorique',
          items: [
            { ref: '4.1.1.', body: 'À la résonance d’intensité, l’intensité efficace du courant traversant le dipôle est maximale.', bareme: '0,25 pt' },
            { ref: '4.1.2.', body: r`$$Z(f) = \sqrt{(R + r)^2 + \left(2\pi fL - \frac{1}{2\pi fC}\right)^2}.$$
À la résonance, $L\omega_0 = \dfrac{1}{C\omega_0}$ : la partie réactive s’annule et $Z_{res} = R + r$.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '4.1.3.', body: r`$I = \dfrac{U}{Z}$, donc
$$I(f) = \frac{U}{\sqrt{(R + r)^2 + \left(2\pi fL - \frac{1}{2\pi fC}\right)^2}}\qquad\text{et}\qquad I_0 = \frac{U}{R + r}.$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '4.1.4.', body: r`À la résonance, $\omega_0 = \dfrac{1}{\sqrt{LC}}$ et $\omega_0 = 2\pi f_0$, donc $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$.`, bareme: '0,25 pt' }
          ]
        },
        {
          label: '4.2. Étude expérimentale',
          items: [
            { ref: '4.2.1.', body: r`Par lecture graphique : $f_0 \simeq 210$ Hz et $I_0 \simeq 8{,}3$ mA.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '4.2.2.', body: r`$I_0 = \dfrac{U}{R + r}$ donne $R = \dfrac{U}{I_0} - r = 120{,}5 - 18 = 102{,}5\ \Omega$. De $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$ :
$$C = \frac{1}{(2\pi f_0)^2L} = \frac{1}{(2\pi \times 210)^2 \times 0{,}12} \simeq 4{,}8\ \mu\text{F}.$$`, bareme: '0,5 pt + 0,25 pt' },
            { ref: '4.2.3.', body: r`Aux fréquences de coupure, $I = \dfrac{I_0}{\sqrt{2}} = \dfrac{8{,}3}{\sqrt{2}} \simeq 5{,}86$ mA. Graphiquement, $f_1 \simeq 195$ Hz et $f_2 \simeq 225$ Hz, d’où $\Delta f = f_2 - f_1 \simeq 30$ Hz.`, bareme: '0,5 pt' },
            { ref: '4.2.4.', body: r`$$Q = \frac{f_0}{\Delta f} = \frac{210}{30} \approx 7.$$
À la résonance, $U_C = Q \times U \simeq 7 \times 1 = 7$ V. Comme $U_C > U$, il y a un phénomène de surtension aux bornes du condensateur.`, bareme: '0,25 pt + 0,25 pt + 0,25 pt' }
          ]
        }
      ],
      erratum: r`l’annexe (figure 2) n’étant pas jointe au PDF de l’épreuve, les lectures graphiques ($f_0 = 210$ Hz, $I_0 = 8{,}3$ mA, $\Delta f = 30$ Hz) sont reprises telles quelles du corrigé. On note toutefois que, pour les valeurs données ($L = 0{,}12$ H, $R + r = 120{,}5\ \Omega$), le facteur de qualité théorique $Q = \dfrac{L\omega_0}{R + r} \approx 1{,}3$ correspond à une bande passante d’environ $160$ Hz, nettement plus large que $30$ Hz : le corrigé reste cohérent en interne (méthode et conclusion de surtension), mais ces valeurs numériques ne se recoupent pas avec la formule théorique.`
    },
    {
      id: 'bac-s2-pc26o-ex5',
      title: 'EXERCICE 5 — Niveaux d’énergie et interférences lumineuses',
      pointsLabel: '04 points',
      introBlock: r`**Données :** vitesse de la lumière $c = 3{,}00 \times 10^8\ \text{m.s}^{-1}$ ; constante de Planck $h = 6{,}62 \times 10^{-34}$ J.s ; charge élémentaire $e = 1{,}60 \times 10^{-19}$ C ; constante de Rydberg $R_H = 1{,}097 \times 10^7\ \text{m}^{-1}$ ; $1\ \text{eV} = 1{,}6 \times 10^{-19}$ J.

Une équipe de techniciens souhaite mettre au point une source lumineuse monochromatique destinée à réaliser une expérience d’interférences de Young permettant de mesurer de très petites distances. Pour cela, elle utilise une lampe à hydrogène produisant plusieurs radiations issues des transitions électroniques de l’atome d’hydrogène.`,
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            { num: '5.1.', text: r`L’énergie des niveaux de l’atome d’hydrogène est donnée par la relation $E_n\,(\text{J}) = -\dfrac{2{,}18 \times 10^{-18}}{n^2}$ où $n$ est un entier positif ; $E_n$ est mesurée en joules. Calculer les valeurs numériques $E_1$, $E_2$ et $E_3$, en joules, des trois niveaux correspondant respectivement à $n = 1$, $2$ et $3$.`, bareme: '0,75 point' },
            { num: '5.2.', text: r`Déterminer les longueurs d’onde $\lambda_{3,2}$, $\lambda_{3,1}$ et $\lambda_{2,1}$ des radiations émises respectivement lors des transitions électroniques du niveau $E_3$ au niveau $E_2$, du niveau $E_3$ au niveau $E_1$ et du niveau $E_2$ au niveau $E_1$.`, bareme: '0,75 point' },
            { num: '5.3.', text: r`Établir la relation $\dfrac{1}{\lambda_{3,1}} = \dfrac{1}{\lambda_{3,2}} + \dfrac{1}{\lambda_{2,1}}$ puis la vérifier par le calcul.`, bareme: '0,5 point' },
            {
              num: '5.4.',
              text: r`La radiation correspondant à la transition du niveau $E_3$ vers le niveau $E_2$ est utilisée pour étudier le phénomène d’interférences. On éclaire deux fentes fines séparées par une distance $a = 0{,}50$ mm à l’aide de la radiation monochromatique de longueur d’onde $\lambda_{3,2} = 656$ nm issue de l’atome d’hydrogène, placées à une distance $D = 2{,}0$ m d’un écran d’observation.`,
              subs: [
                { num: '5.4.1.', text: r`Expliquer le phénomène observé et donner les conditions d’obtention de ce phénomène.`, bareme: '0,5 point' },
                { num: '5.4.2.', text: r`La différence de marche $\delta$ au point $M$ de l’écran situé à une distance $x$ de la frange centrale est $\delta = \dfrac{ax}{D}$.` },
                { num: '5.4.2.1.', text: r`Rappeler la condition d’obtention d’une frange brillante.`, bareme: '0,25 point' },
                { num: '5.4.2.2.', text: r`Établir l’expression littérale de l’interfrange $i$.`, bareme: '0,5 point' },
                { num: '5.4.2.3.', text: r`Déterminer la distance entre la $2^{\text{e}}$ frange brillante et la $9^{\text{e}}$ frange sombre au-dessus de la frange centrale.`, bareme: '0,75 point' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: '5.1. Niveaux d’énergie',
          items: [
            { ref: '5.1.', body: r`$E_1 = -2{,}18 \times 10^{-18}$ J ; $E_2 = -\dfrac{2{,}18 \times 10^{-18}}{4} = -5{,}45 \times 10^{-19}$ J ; $E_3 = -\dfrac{2{,}18 \times 10^{-18}}{9} = -2{,}42 \times 10^{-19}$ J.`, bareme: '3 × 0,25 pt' }
          ]
        },
        {
          label: '5.2. Longueurs d’onde',
          items: [
            { ref: '5.2.', body: r`On utilise $\Delta E = h\nu = \dfrac{hc}{\lambda}$, d’où $\lambda = \dfrac{hc}{\Delta E}$.

Transition $3 \to 1$ : $\Delta E_{31} = E_3 - E_1 = 1{,}94 \times 10^{-18}$ J et $\lambda_{31} = \dfrac{6{,}62 \times 10^{-34} \times 3 \times 10^8}{1{,}94 \times 10^{-18}} \simeq 102{,}5$ nm.

Transition $2 \to 1$ : $\Delta E_{21} = E_2 - E_1 = 1{,}63 \times 10^{-18}$ J et $\lambda_{21} \simeq 121{,}5$ nm.

Transition $3 \to 2$ : $\Delta E_{32} = E_3 - E_2 = 3{,}027 \times 10^{-19}$ J et $\lambda_{32} \simeq 655$ nm.`, bareme: '3 × 0,25 pt' }
          ]
        },
        {
          label: '5.3. Relation entre les longueurs d’onde',
          items: [
            { ref: '5.3.', body: r`$E_3 - E_1 = (E_3 - E_2) + (E_2 - E_1)$ donne $\dfrac{hc}{\lambda_{31}} = \dfrac{hc}{\lambda_{32}} + \dfrac{hc}{\lambda_{21}}$, soit
$$\frac{1}{\lambda_{31}} = \frac{1}{\lambda_{32}} + \frac{1}{\lambda_{21}}.$$`, bareme: '0,5 pt' },
            { body: r`Vérification numérique : $\dfrac{1}{\lambda_{32}} + \dfrac{1}{\lambda_{21}} = \dfrac{1}{656 \times 10^{-9}} + \dfrac{1}{121{,}5 \times 10^{-9}} = 1{,}52 \times 10^6 + 8{,}23 \times 10^6 = 9{,}76 \times 10^6\ \text{m}^{-1}$, valeur égale à $\dfrac{1}{\lambda_{31}}$ (aux arrondis près).`, bareme: '0,25 pt' }
          ]
        },
        {
          label: '5.4. Interférences de Young',
          items: [
            { ref: '5.4.1.', body: 'Le phénomène observé est l’interférence lumineuse : alternance de franges brillantes et de franges sombres sur l’écran. Conditions d’obtention : les sources doivent être cohérentes et synchrones (même fréquence et déphasage constant).', bareme: '0,25 pt + 0,25 pt' },
            { ref: '5.4.2.1.', body: r`Une frange est brillante si la différence de marche $\delta$ est un multiple entier de la longueur d’onde : $\delta = k\lambda$ avec $k$ entier.`, bareme: '0,25 pt' },
            { ref: '5.4.2.2.', body: r`Pour une frange brillante, $\dfrac{ax}{D} = k\lambda$, donc $x_k = \dfrac{k\lambda D}{a}$ et
$$i = x_{k+1} - x_k = \frac{(k+1)\lambda D}{a} - \frac{k\lambda D}{a} = \frac{\lambda D}{a}.$$`, bareme: '0,5 pt' },
            { ref: '5.4.2.3.', body: r`La $n$-ième frange sombre est à $x'_n = \left(n - \dfrac{1}{2}\right)\dfrac{\lambda D}{a}$ et la $2^{\text{e}}$ frange brillante à $x_2 = 2\,\dfrac{\lambda D}{a}$. Alors
$$d = \left[\left(9 - \tfrac{1}{2}\right) - 2\right]\frac{\lambda D}{a} = 6{,}5\,i = 1{,}7\ \text{cm}\qquad\left(i = \frac{656 \times 10^{-9} \times 2{,}0}{0{,}50 \times 10^{-3}} = 2{,}62\ \text{mm}\right).$$`, bareme: '0,5 pt' }
          ]
        }
      ],
      erratum: r`au corrigé 5.2, $\lambda_{32}$ est calculée à « $655$ nm » alors que $\dfrac{hc}{\Delta E_{32}} = 656$ nm (valeur retenue par l’énoncé en 5.4) ; de même, $1/\lambda_{31}$ vaut $9{,}76 \times 10^6\ \text{m}^{-1}$ avec $\lambda_{31} = 102{,}5$ nm (le corrigé écrit $102 \times 10^{-9}$ m dans la vérification). Ces écarts sont des arrondis sans incidence sur la conclusion.`
    }
  ]
};
