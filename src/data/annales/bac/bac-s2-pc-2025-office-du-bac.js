/**
 * BAC 2025, Sciences physiques S2-S2A-S4-S5, 1er groupe (Office du Baccalauréat, code 2025GS27NA0133).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2025/epreuve__Epreuve-SCPH-S-1erGr__2025-07_Sciences-PHYSIQUES-S2_-SUJET-1er-groupe25.pdf
 *   scripts/pdfs/officedubac/2025/corrige__Corrige-SCPH-S2-1erGr__2025-07_corrige_S2_1ergroupe-SCPH.pdf
 * Les figures (courbe de dosage, Y = f(U_AB), i(t), schémas) ne sont pas reproduites : les valeurs lues dessus
 * dans le corrigé officiel sont rappelées dans le texte.
 */
const r = String.raw;

export const BAC_S2_PC_2025_OFFICE = {
  id: 'bac-s2-pc-2025-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'physique-chimie',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale S2 · S2A · S4 · S5',
  seriesCodes: ['S2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2025 — Sciences physiques S2-S2A-S4-S5 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 6,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session 2025, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète en cinq exercices de 4 points : estérification, dosage pH-métrique de l’ammoniac et solution tampon, déflexion électrique, circuits RL, RC et LC, radioactivité de l’iode 131 et interférences lumineuses.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2025',
    groupe: 'Épreuve du 1er groupe',
    code: '2025GS27NA0133',
    duree: '4 heures',
    series: 'S2 – S2A – S4 – S5',
    coef: 'Coef. 6 (S2, S2A) · Coef. 5 (S4, S5)',
    discipline: 'S C I E N C E S   P H Y S I Q U E S',
    notice:
      'Les calculatrices électroniques non imprimantes avec entrée unique par clavier sont autorisées. Les calculatrices permettant d’afficher des formulaires ou des tracés de courbe sont interdites. Leur utilisation sera considérée comme une fraude.'
  },
  exercises: [
    {
      id: 'bac-s2-pc25o-ex1',
      title: 'EXERCICE 1',
      pointsLabel: '04 points',
      introBlock: r`Les esters constituent la famille la plus importante des dérivés d’acides carboxyliques. Abondants dans le milieu naturel avec leurs nombreuses applications, ils peuvent être préparés au laboratoire par l’estérification directe.

Un groupe d’élèves du lycée Samba Dione de Gandiaye (Kaolack), sous la supervision de leur professeur de physique-chimie, décide d’étudier la synthèse d’un ester. Le groupe mélange un volume $V_1$ d’un acide carboxylique à chaîne carbonée saturée de masse molaire $M_1 = 60\ \text{g.mol}^{-1}$ avec un volume $V_2$ de butan-1-ol en présence d’acide sulfurique. Le mélange, de volume $V = 74{,}25$ mL, est réparti dans 10 tubes qu’il place dans un bain-marie. Pour déterminer la concentration $C$ de l’ester formé à différentes dates, il prend un tube et dose l’acide carboxylique restant par une solution aqueuse d’hydroxyde de sodium ($\text{Na}^+ + \text{OH}^-$) de concentration molaire $C_b = 4\ \text{mol.L}^{-1}$. Le point équivalent est atteint lorsqu’un volume $V_b$ d’hydroxyde de sodium est versé. Un suivi cinétique de la réaction a permis d’obtenir le tableau de valeurs suivant :`,
      dataTable: {
        headers: ['t (min)', '0', '2', '5', '8', '12', '16', '20', '30', '40', '50'],
        rows: [
          ['Vb (mL)', '12,5', '10', '7,8', '6,5', '5,6', '5,1', '4,8', '4,5', '4,3', '4,3'],
          ['C (mol.L⁻¹)', '', '', '', '', '', '', '', '', '', '']
        ]
      },
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            {
              num: '1.1.',
              text: r`Déterminer la formule brute de l’acide carboxylique.`,
              bareme: '0,25 point'
            },
            { num: '', text: r`Écrire l’équation bilan de la réaction de synthèse de l’ester en utilisant les formules semi-développées des composés organiques.`, bareme: '0,5 point' },
            {
              num: '1.2.',
              text: r`La concentration de l’ester formé en solution dans le mélange à chaque date $t$ est donnée par la relation $C = \dfrac{0{,}5 - 10\,C_b V_b}{V}$ ; $V$ est le volume du mélange et $V_b$ le volume d’hydroxyde de sodium. Ils sont exprimés en litre.`,
              subs: [
                { num: '1.2.1.', text: r`Compléter le tableau de valeurs puis tracer la courbe de variation de la concentration de l’ester en fonction du temps. Échelle : en abscisse, 1 cm pour 5 min ; en ordonnée, 1 cm pour $0{,}5\ \text{mol.L}^{-1}$.`, bareme: '0,75 point' },
                { num: '1.2.2.', text: r`Déterminer la vitesse instantanée de formation de l’ester aux dates $t_1 = 5$ min et $t_2 = 20$ min.`, bareme: '0,5 point' }
              ]
            },
            {
              num: '1.3.',
              text: r`Le tableau de valeurs indique un volume d’hydroxyde de sodium $V_{bi} = 12{,}5$ mL au début du dosage à la date $t = 0$. Les densités de l’acide carboxylique et du butan-1-ol sont respectivement $d_1 = 1{,}05$ et $d_2 = 0{,}81$.`,
              subs: [
                { num: '1.3.1.', text: r`Montrer que le volume d’acide carboxylique initial dans le mélange à cette date $t = 0$ est donné par la relation $V_1 = 10\,\dfrac{C_b V_{bi} M_1}{d_1 \rho_{eau}}$.`, bareme: '0,5 point' },
                { num: '1.3.2.', text: r`Calculer les valeurs numériques des volumes $V_1$ et $V_2$ respectivement d’acide carboxylique et d’alcool initialement présents dans le mélange. On donne $\rho_e = 1000\ \text{g.L}^{-1}$.`, bareme: '0,5 point' },
                { num: '1.3.3.', text: r`Déterminer les quantités de matière initiales $n_{01}$ et $n_{02}$ d’acide carboxylique et de butan-1-ol dans le mélange initial.`, bareme: '0,5 point' },
                { num: '1.3.4.', text: r`Indiquer les deux caractéristiques de cette réaction que la courbe met en évidence.`, bareme: '0,25 point' },
                { num: '1.3.5.', text: r`Déterminer le rendement de la réaction.`, bareme: '0,25 point' }
              ],
              note: r`On donne en g/mol les masses molaires atomiques : $M(C) = 12$ ; $M(H) = 1$ ; $M(O) = 16$.`
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '1.1.', body: r`L’acide est saturé à chaîne ouverte : $C_nH_{2n}O_2$, de masse molaire $14n + 32 = 60$, donc $n = 2$. Formule brute : $C_2H_4O_2$ (acide éthanoïque $CH_3COOH$).`, bareme: '0,25 pt' },
            { body: r`$$CH_3COOH + CH_3(CH_2)_3OH \rightleftharpoons CH_3COO(CH_2)_3CH_3 + H_2O$$`, bareme: '0,5 pt' },
            { ref: '1.2.1.', body: r`$C = \dfrac{0{,}5 - 10\,C_b V_b}{V}$ avec $V = 74{,}25 \times 10^{-3}$ L (voir le tableau ci-dessous). La courbe $C = f(t)$ est croissante et tend vers un palier à $4{,}42\ \text{mol.L}^{-1}$.`, bareme: '0,75 pt' },
            { ref: '1.2.2.', body: r`La vitesse instantanée est la pente de la tangente à la courbe : $v(5) \approx 0{,}31\ \text{mol.L}^{-1}\text{.min}^{-1}$ et $v(20) \approx 0{,}026\ \text{mol.L}^{-1}\text{.min}^{-1}$. La vitesse diminue au cours du temps.`, bareme: '0,5 pt' },
            { ref: '1.3.1.', body: r`À $t = 0$ l’ester n’est pas formé : l’acide dosé dans un tube est toute la quantité initiale d’acide. Dans un tube, $n_{acide} = C_b V_{bi}$. Le mélange étant réparti en $10$ tubes, $n_{01} = 10\,C_b V_{bi}$. D’où
$$V_1 = \frac{m_1}{\rho_1} = \frac{n_{01} M_1}{d_1\,\rho_{eau}} = 10\,\frac{C_b V_{bi} M_1}{d_1\,\rho_{eau}}.$$`, bareme: '0,5 pt' },
            { ref: '1.3.2.', body: r`$V_1 = 10 \times \dfrac{4 \times 12{,}5\times 10^{-3} \times 60}{1{,}05 \times 1000} = 28{,}57$ mL. Avec $n_{02} = n_{01}$ et $M_2 = 74\ \text{g.mol}^{-1}$ : $V_2 = \dfrac{n_{02} M_2}{d_2\,\rho_{eau}} = 45{,}68$ mL.`, bareme: '0,5 pt' },
            { ref: '1.3.3.', body: r`$n_{01} = 10 \times 4 \times 12{,}5 \times 10^{-3} = 0{,}5$ mol ; $n_{02} = \dfrac{0{,}81 \times 1000 \times 45{,}68 \times 10^{-3}}{74} = 0{,}5$ mol.`, bareme: '0,5 pt' },
            { ref: '1.3.4.', body: 'La réaction est lente (palier atteint après environ 40 min) et limitée (la concentration d’ester atteint un palier inférieur à la valeur maximale).', bareme: '0,25 pt' },
            { ref: '1.3.5.', body: r`À l’équilibre, $n_{ester} = C_{f}\,V = 4{,}42 \times 74{,}25 \times 10^{-3} = 0{,}328$ mol, pour un maximum de $0{,}5$ mol (mélange équimolaire) :
$$r = \frac{0{,}328}{0{,}5} \approx 65{,}6\ \%.$$`, bareme: '0,25 pt' }
          ],
          table: {
            headers: ['t (min)', '0', '2', '5', '8', '12', '16', '20', '30', '40', '50'],
            rows: [
              ['Vb (mL)', '12,5', '10', '7,8', '6,5', '5,6', '5,1', '4,8', '4,5', '4,3', '4,3'],
              ['C (mol.L⁻¹)', '0', '1,35', '2,53', '3,23', '3,72', '3,99', '4,15', '4,31', '4,42', '4,42']
            ]
          }
        }
      ]
    },
    {
      id: 'bac-s2-pc25o-ex2',
      title: 'EXERCICE 2',
      pointsLabel: '04 points',
      introBlock: r`Les solutions commerciales sont en général très concentrées. On ne les utilise dans les laboratoires qu’après dilution.

Afin de préparer sa séance de « TP » de chimie, en classe de terminale S2, un laborantin du lycée Taïba-ICS de Mboro se propose de : préparer une solution aqueuse $S_A$ d’acide chlorhydrique ; déterminer la concentration molaire $C_0$ d’une solution commerciale d’ammoniac ($NH_3$) par dosage pH-métrique.

**Données :** toutes les solutions aqueuses sont à $25\,°\text{C}$ ; $M(HCl) = 36{,}5\ \text{g.mol}^{-1}$ ; masse volumique de l’eau $\rho_e = 1000\ \text{g.L}^{-1}$.`,
      parts: [
        {
          title: '2.1. Préparation de la solution aqueuse SA d’acide chlorhydrique',
          points: '',
          statement: r`Il dispose d’une solution commerciale $S_1$ d’acide chlorhydrique de concentration $C_1$ dont la densité par rapport à l’eau est $d = 1{,}15$. Le pourcentage massique de l’acide de cette solution $S_1$ est $37\ \%$.`,
          questions: [
            { num: '2.1.1.', text: r`Montrer que la concentration $C_1$ de la solution $S_1$ s’écrit sous la forme $C_1 = \dfrac{370 \times d}{M(HCl)}$. Faire l’application numérique.`, bareme: '0,5 + 0,25 point' },
            { num: '2.1.2.', text: r`Déterminer le volume $V_0$ qu’il faut prélever de la solution $S_1$ pour préparer $1{,}165$ L de la solution aqueuse $S_A$ d’acide chlorhydrique de concentration $C_A = 0{,}08\ \text{mol.L}^{-1}$.`, bareme: '0,25 point' },
            { num: '2.1.3.', text: r`Calculer le pH de la solution aqueuse $S_A$.`, bareme: '0,25 point' }
          ]
        },
        {
          title: '2.2. Détermination de la concentration molaire volumique C0',
          points: '',
          statement: r`On dispose d’une solution commerciale $S_0$ d’ammoniac ($NH_3$) de concentration $C_0$. À partir de cette solution $S_0$, on prépare une solution aqueuse $S_B$ d’ammoniac en diluant $100$ fois un volume $V_P = 10$ mL de la solution $S_0$. On dose ensuite un volume $V_B = 20$ mL de la solution $S_B$ de concentration $C_B$ avec la solution aqueuse $S_A$ d’acide chlorhydrique déjà préparée. La figure 1 du sujet représente les variations du pH en fonction du volume $V_A$ d’acide chlorhydrique versé (courbe non reproduite ici).`,
          questions: [
            { num: '2.2.1.', text: r`En utilisant la courbe, déterminer les coordonnées $E$ du point équivalent.`, bareme: '0,5 point' },
            { num: '2.2.2.', text: r`Déterminer la concentration molaire volumique $C_B$ de la solution $S_B$ diluée. En déduire la concentration molaire $C_0$ de la solution commerciale $S_0$ d’ammoniac.`, bareme: '0,75 point' },
            { num: '2.2.3.', text: r`Déterminer, graphiquement et en justifiant, la valeur du $pK_a$ du couple $NH_4^+/NH_3$. En déduire la constante d’acidité $K_a$.`, bareme: '0,5 point' }
          ]
        },
        {
          title: '2.3. Solution tampon',
          points: '',
          statement: r`On désire préparer une solution tampon de $pH = 9{,}2$ à partir de la solution $S_A$ d’acide chlorhydrique et de la solution $S_B$ d’ammoniac.`,
          questions: [
            { num: '2.3.1.', text: r`Calculer le volume $V_A$ d’acide chlorhydrique à ajouter à $V_B = 25$ mL de la solution d’ammoniac $S_B$ pour obtenir une solution tampon.`, bareme: '0,5 point' },
            { num: '2.3.2.', text: 'Citer les propriétés de cette solution.', bareme: '0,5 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: '2.1.',
          items: [
            { ref: '2.1.1.', body: r`Pour $1$ L de solution : $m = d\,\rho_e \times 1 = 1150$ g, dont $37\ \%$ de $HCl$, soit $m_{HCl} = 0{,}37 \times 1150 \times d/1{,}15 = 370\,d$ g. Donc
$$C_1 = \frac{n}{V} = \frac{370\,d}{M(HCl)} = \frac{370 \times 1{,}15}{36{,}5} = 11{,}66\ \text{mol.L}^{-1}.$$`, bareme: '0,75 pt' },
            { ref: '2.1.2.', body: r`Conservation de la quantité de matière : $C_1 V_0 = C_A V_A'$ avec $V_A' = 1{,}165$ L :
$$V_0 = \frac{0{,}08 \times 1{,}165}{11{,}66} = 8\ \text{mL}.$$`, bareme: '0,25 pt' },
            { ref: '2.1.3.', body: r`$HCl$ est un acide fort : $pH = -\log C_A = -\log 0{,}08 = 1{,}1$.`, bareme: '0,25 pt' }
          ]
        },
        {
          label: '2.2. et 2.3.',
          items: [
            { ref: '2.2.1.', body: r`Par la méthode des tangentes parallèles ($T_1$ et $T_2$), on lit $E(V_{AE} = 18\ \text{mL} \;;\; pH_E = 5{,}4)$.`, bareme: '0,5 pt' },
            { ref: '2.2.2.', body: r`À l’équivalence, $C_B V_B = C_A V_{AE}$ :
$$C_B = \frac{0{,}08 \times 18}{20} = 7{,}2 \times 10^{-2}\ \text{mol.L}^{-1}.$$
La solution $S_B$ est $100$ fois plus diluée que $S_0$ : $C_0 = 100\,C_B = 7{,}2\ \text{mol.L}^{-1}$.`, bareme: '0,75 pt' },
            { ref: '2.2.3.', body: r`À la demi-équivalence ($V_A = \dfrac{V_{AE}}{2} = 9$ mL), $[NH_3] = [NH_4^+]$ donc $pH = pK_a = 9{,}2$. D’où $K_a = 10^{-9{,}2} = 6{,}3 \times 10^{-10}$.`, bareme: '0,5 pt' },
            { ref: '2.3.1.', body: r`On a une solution tampon quand $pH = pK_a$, c’est-à-dire $n(NH_4^+) = n(NH_3)_{restant}$ : l’acide versé doit consommer la moitié de l’ammoniac. $n(NH_3) = C_B V_B = 7{,}2 \times 10^{-2} \times 25 = 1{,}8$ mmol, donc
$$n(H_3O^+) = \frac{1{,}8}{2} = 0{,}9\ \text{mmol} \;\Rightarrow\; V_A = \frac{0{,}9}{0{,}08} = 11{,}25\ \text{mL}.$$`, bareme: '0,5 pt' },
            { ref: '2.3.2.', body: 'Une solution tampon : (1) a un pH qui varie très peu par ajout modéré d’un acide ou d’une base ; (2) a un pH qui ne varie pas, ou très peu, par dilution modérée ; (3) a un pH égal au $pK_a$ du couple lorsque les concentrations de l’acide et de la base conjugués sont égales.', bareme: '0,5 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s2-pc25o-ex3',
      title: 'EXERCICE 3',
      pointsLabel: '04 points',
      introBlock: r`La déflexion électrique se produit lorsqu’une particule chargée se déplace dans une direction différente de celle du champ électrique. Sous l’influence de ce champ, la trajectoire de la particule est modifiée. Cette déflexion était utilisée dans les tubes cathodiques des anciens téléviseurs où un faisceau d’électrons était dévié pour former l’image sur l’écran.

Des ingénieurs électroniciens se proposent d’identifier une particule chargée à partir de sa déflexion électrostatique en déterminant sa masse et sa charge. Une particule de charge $q > 0$, de poids négligeable, pénètre en $O$ entre les plaques d’un condensateur $AB$, avec une vitesse horizontale $\vec{v}_0$ telle que $v_0 = 2 \times 10^6\ \text{m.s}^{-1}$ (figure 2). Les armatures sont longues de $L$ et distantes de $d$. À la sortie du champ, la particule est reçue sur un écran, distant de $D$ du milieu $I$ du condensateur. L’ordonnée du point d’impact de la particule sur l’écran est $Y$. $U_{AB}$ est la tension appliquée aux bornes du condensateur. Les mesures de la tension $U_{AB}$ et de la position $Y$ ont permis de tracer le graphe $Y = f(U_{AB})$ (figure 3 : droite passant par l’origine, $Y = -1$ cm pour $U_{AB} = 2000$ V).

**Données :** $D = 40$ cm ; $L = d$.`,
      dataTable: {
        headers: ['Particule', 'H⁺ (1,1)', 'He²⁺ (4,2)', 'Li⁺ (6,3)'],
        rows: [['Charge massique (10⁶ C.kg⁻¹)', '96,1', '50,0', '16,1']]
      },
      questions: [
        { num: '3.1.', text: r`Quel doit être le signe de la tension $U_{AB}$ pour que la particule sorte par le point $S$ (figure 2) ?`, bareme: '0,25 point' },
        { num: '3.2.', text: r`Établir les équations horaires du mouvement de la particule dans le champ électrique. En déduire l’équation de la trajectoire de la particule dans l’espace délimité par ce champ électrique en fonction de $q$, $U_{AB}$, $m$, $d$ et $v_0$.`, bareme: '0,5 + 0,5 point' },
        { num: '3.3.', text: 'Quelle est la nature du mouvement de la particule après la sortie du champ électrique ? Justifier.', bareme: '0,5 point' },
        {
          num: '3.4.',
          text: r`On montre que la tangente au point de sortie $S$ passe par le milieu $I$ du condensateur.`,
          subs: [
            { num: '3.4.1.', text: r`Montrer que $Y$ s’exprime sous la forme $Y = -\dfrac{q\,D\,U_{AB}}{m\,v_0^2}$.`, bareme: '0,75 point' },
            { num: '3.4.2.', text: r`En utilisant le graphe de la figure 3, déterminer la valeur de la charge massique $\dfrac{q}{m}$ de la particule.`, bareme: '0,5 point' },
            { num: '3.4.3.', text: 'Identifier la particule étudiée parmi celles consignées dans le tableau ci-dessus.', bareme: '0,5 point' }
          ]
        },
        { num: '3.5.', text: r`On fixe $U_{AB} = 2000$ V. On fait entrer dans le condensateur la particule $^6_3\text{Li}^+$ avec la même vitesse $\vec{v}_0$. Déterminer la distance entre les points d’impact de la particule $^6_3\text{Li}^+$ et la précédente sur l’écran.`, bareme: '0,5 point' }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '3.1.', body: r`La particule ($q > 0$) est déviée vers la plaque $B$ : la force électrique $\vec{F} = q\vec{E}$ est dirigée vers $B$, donc $\vec{E}$ va de $A$ vers $B$ et $U_{AB} > 0$.`, bareme: '0,25 pt' },
            { ref: '3.2.', body: r`Système : la particule ; référentiel galiléen ; force : $\vec{F} = q\vec{E}$ (poids négligé). Le théorème du centre d’inertie donne $\vec{a} = \dfrac{q\vec{E}}{m}$ avec $E = \dfrac{U_{AB}}{d}$, soit $a_x = 0$ et $a_y = -\dfrac{q\,U_{AB}}{m\,d}$. Avec les conditions initiales :
$$x = v_0 t, \qquad y = -\frac{q\,U_{AB}}{2\,m\,d}\,t^2.$$
En éliminant $t$ :
$$y = -\frac{q\,U_{AB}}{2\,m\,d\,v_0^2}\,x^2.$$`, bareme: '1 pt' },
            { ref: '3.3.', body: 'À la sortie du champ, la particule n’est soumise à aucune force (poids négligé) : d’après le principe d’inertie, son mouvement est rectiligne uniforme.', bareme: '0,5 pt' },
            { ref: '3.4.1.', body: r`À la sortie du champ ($x = L$), la vitesse a pour composantes $v_x = v_0$ et $v_y = -\dfrac{q\,U_{AB}\,L}{m\,d\,v_0}$. La droite suivie après $S$ passe par $I$, situé à la distance $D$ de l’écran :
$$Y = D\tan\theta = D\,\frac{v_y}{v_x} = -\frac{q\,U_{AB}\,L\,D}{m\,d\,v_0^2}.$$
Comme $L = d$ :
$$Y = -\frac{q\,D\,U_{AB}}{m\,v_0^2}.$$`, bareme: '0,75 pt' },
            { ref: '3.4.2.', body: r`$Y$ est une fonction linéaire de $U_{AB}$ : sur le graphe, $Y = -1\ \text{cm}$ pour $U_{AB} = 2000$ V, donc la pente est $-5 \times 10^{-6}\ \text{m.V}^{-1} = -\dfrac{q\,D}{m\,v_0^2}$. D’où
$$\frac{q}{m} = \frac{5 \times 10^{-6} \times (2 \times 10^6)^2}{0{,}4} = 5 \times 10^{7}\ \text{C.kg}^{-1}.$$`, bareme: '0,5 pt' },
            { ref: '3.4.3.', body: r`$\dfrac{q}{m} = 50{,}0 \times 10^6\ \text{C.kg}^{-1}$ : la particule est un noyau d’hélium $^4_2\text{He}^{2+}$.`, bareme: '0,5 pt' },
            { ref: '3.5.', body: r`Pour $^6_3\text{Li}^+$ : $Y_{Li} = -\dfrac{16{,}1 \times 10^6 \times 0{,}4 \times 2000}{(2 \times 10^6)^2} = -3{,}22 \times 10^{-3}$ m ; pour l’hélium $Y_{He} = -1{,}0 \times 10^{-2}$ m. La distance entre les deux points d’impact est
$$\Delta Y = |Y_{Li} - Y_{He}| = 6{,}78 \times 10^{-3}\ \text{m}.$$`, bareme: '0,5 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s2-pc25o-ex4',
      title: 'EXERCICE 4',
      pointsLabel: '04 points',
      introBlock: r`Les circuits électriques comportent des bobines et des condensateurs dont les comportements diffèrent selon leur usage.

Pour déterminer l’inductance $L$ d’une bobine de résistance négligeable et la capacité $C$ d’un condensateur, un technicien réalise le montage de la figure 4 qui comprend : un générateur idéal de tension de force électromotrice $E = 6$ V ; la bobine d’inductance $L$ et de résistance interne négligeable ; le condensateur de capacité $C$ initialement déchargé ; deux conducteurs ohmiques de résistance identique $R = 200\ \Omega$ ; deux interrupteurs $K_1$ et $K_2$.`,
      parts: [
        {
          title: '4.1.',
          points: '',
          statement: r`À la date $t = 0$ s, le technicien ouvre l’interrupteur $K_2$ et ferme $K_1$. Il enregistre les variations de l’intensité $i(t)$ du courant et obtient la courbe de la figure 5 (non reproduite : $i$ tend vers $30$ mA ; la tangente à l’origine coupe l’asymptote à $t = 2$ ms).`,
          questions: [
            { num: '4.1.1.', text: 'Quel est le nom du phénomène physique qui se produit à la fermeture de $K_1$ ?', bareme: '0,25 point' },
            { num: '4.1.2.', text: r`Montrer que l’équation différentielle vérifiée par l’intensité $i(t)$ s’écrit sous la forme $\dfrac{L}{R}\dfrac{di}{dt} + i = \dfrac{E}{R}$.`, bareme: '0,25 point' },
            { num: '4.1.3.', text: r`La solution de cette équation différentielle est $i(t) = A(1 - e^{-\alpha t})$. Déterminer les expressions des constantes $A$ et $\alpha$ en fonction des paramètres du circuit.`, bareme: '0,5 point' },
            { num: '4.1.4.', text: r`En exploitant la figure 5, déterminer la valeur de l’intensité du courant en régime permanent $I_p$ et la constante de temps $\tau$. En déduire la valeur de l’inductance $L$ de la bobine.`, bareme: '0,75 point' }
          ]
        },
        {
          title: '4.2.',
          points: '',
          statement: r`Le technicien ouvre maintenant $K_1$ et ferme $K_2$ à une nouvelle date prise comme origine.`,
          questions: [
            { num: '4.2.1.', text: 'Quel est le nom du phénomène physique qui se produit à la fermeture de $K_2$ ?', bareme: '0,25 point' },
            { num: '4.2.2.', text: r`Établir l’équation différentielle régissant les variations de la tension $u_C(t)$ aux bornes du condensateur.`, bareme: '0,25 point' },
            { num: '4.2.3.', text: r`La solution de cette équation différentielle est de la forme $u_C(t) = E\left(1 - e^{-\frac{t}{RC}}\right)$. Calculer la capacité $C$ du condensateur sachant qu’à la date $t = 8{,}4$ ms, la tension aux bornes du condensateur a atteint $50\ \%$ de sa valeur maximale.`, bareme: '0,5 point' }
          ]
        },
        {
          title: '4.3.',
          points: '',
          statement: r`Le technicien charge le condensateur avec le même générateur. Ensuite il associe, à un instant considéré comme instant initial, dans un même circuit, la bobine d’inductance $L = 0{,}4$ H et le condensateur de capacité $C = 60\ \mu\text{F}$.`,
          questions: [
            { num: '4.3.1.', text: r`Établir l’équation différentielle vérifiée par la charge $q(t)$ aux bornes du condensateur à une date $t$.`, bareme: '0,25 point' },
            { num: '4.3.2.', text: r`La solution de l’équation différentielle précédente s’écrit $q(t) = q_{max}\cos(\omega_0 t + \varphi)$. Déterminer l’expression numérique de la charge instantanée $q(t)$ du condensateur en calculant les valeurs numériques de $q_{max}$, $\omega_0$ et $\varphi$.`, bareme: '0,5 point' },
            { num: '4.3.3.', text: 'Comment varie l’énergie totale du circuit ? Calculer sa valeur.', bareme: '0,5 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: '4.1. et 4.2.',
          items: [
            { ref: '4.1.1.', body: 'Il s’agit du phénomène d’auto-induction (la bobine s’oppose à l’établissement du courant).', bareme: '0,25 pt' },
            { ref: '4.1.2.', body: r`Loi des mailles : $u_R + u_L = E$, soit $R\,i + L\dfrac{di}{dt} = E$, d’où $\dfrac{L}{R}\dfrac{di}{dt} + i = \dfrac{E}{R}$.`, bareme: '0,25 pt' },
            { ref: '4.1.3.', body: r`En reportant $i = A(1 - e^{-\alpha t})$ dans l’équation : $\dfrac{L}{R}A\alpha e^{-\alpha t} + A - A e^{-\alpha t} = \dfrac{E}{R}$. Par identification : $A = \dfrac{E}{R}$ et $\alpha = \dfrac{R}{L}$.`, bareme: '0,5 pt' },
            { ref: '4.1.4.', body: r`Sur la figure 5, $I_p = 30$ mA (on vérifie $\dfrac{E}{R} = \dfrac{6}{200} = 0{,}03$ A) et $\tau = 2$ ms. Comme $\tau = \dfrac{L}{R}$ :
$$L = \tau R = 2 \times 10^{-3} \times 200 = 0{,}4\ \text{H}.$$`, bareme: '0,75 pt' },
            { ref: '4.2.1.', body: 'Il s’agit de la charge du condensateur à travers le conducteur ohmique.', bareme: '0,25 pt' },
            { ref: '4.2.2.', body: r`$u_R + u_C = E$ avec $u_R = R\,i = R\,C\dfrac{du_C}{dt}$ :
$$R\,C\,\frac{du_C}{dt} + u_C = E.$$`, bareme: '0,25 pt' },
            { ref: '4.2.3.', body: r`$u_C = \dfrac{E}{2}$ donne $e^{-t/RC} = \dfrac12$, soit $t = R\,C\ln 2$ :
$$C = \frac{t}{R\ln 2} = \frac{8{,}4 \times 10^{-3}}{200 \times 0{,}7} \approx 60\ \mu\text{F}.$$`, bareme: '0,5 pt' }
          ]
        },
        {
          label: '4.3.',
          items: [
            { ref: '4.3.1.', body: r`$u_L + u_C = 0$ avec $u_L = L\dfrac{di}{dt} = L\dfrac{d^2q}{dt^2}$ et $u_C = \dfrac{q}{C}$ :
$$\frac{d^2q}{dt^2} + \frac{1}{LC}\,q = 0.$$`, bareme: '0,25 pt' },
            { ref: '4.3.2.', body: r`$q_{max} = C E = 60 \times 10^{-6} \times 6 = 3{,}6 \times 10^{-4}$ C ; $\omega_0 = \dfrac{1}{\sqrt{LC}} = \dfrac{1}{\sqrt{0{,}4 \times 60 \times 10^{-6}}} = 204{,}12\ \text{rad.s}^{-1}$ ; à $t = 0$, $q = q_{max}$ donc $\cos\varphi = 1$ et $\varphi = 0$. D’où
$$q(t) = 3{,}6 \times 10^{-4}\cos(204{,}12\,t)\ \text{(C)}.$$`, bareme: '0,5 pt' },
            { ref: '4.3.3.', body: r`Le circuit est idéal (pas de résistance) : l’énergie totale se conserve.
$$E_T = \frac12 C E^2 = \frac12 \times 60 \times 10^{-6} \times 6^2 = 1{,}08 \times 10^{-3}\ \text{J}.$$`, bareme: '0,5 pt' }
          ]
        }
      ],
      erratum: r`l’énoncé numérote deux fois « 4.1 » (l’intitulé « 4.1.1 » placé avant la question 4.1.1 est une coquille) ; la numérotation officielle des questions est conservée. Le corrigé arrondit $\ln 2 \approx 0{,}7$ : avec la valeur exacte, $C = \dfrac{8{,}4\times10^{-3}}{200\times 0{,}693} \approx 60{,}6\ \mu\text{F}$, compatible avec la valeur $60\ \mu\text{F}$ de l’énoncé de la partie 4.3.`
    },
    {
      id: 'bac-s2-pc25o-ex5',
      title: 'EXERCICE 5',
      pointsLabel: '04 points',
      introBlock: r`Dans les hôpitaux, l’iode $^{131}_{53}\text{I}$ est utilisé pour diagnostiquer et traiter certaines maladies de la thyroïde. L’interférence lumineuse et la radioactivité de l’iode ne sont pas directement liées mais se croisent dans des applications médicales où les propriétés de la lumière et des radiations sont exploitées ensemble.`,
      parts: [
        {
          title: '5.1. Étude de la désintégration de l’iode 131',
          points: '',
          statement: r`L’iode 131 est un isotope radioactif. Il subit une désintégration et se transforme en xénon $^{131}_{54}\text{Xe}$.`,
          questions: [
            { num: '5.1.1.', text: r`Qu’appelle-t-on isotope ? Donner la composition d’un noyau d’iode $^{131}_{53}\text{I}$.`, bareme: '0,75 point' },
            { num: '5.1.2.', text: r`Écrire l’équation de la réaction de désintégration du noyau $^{131}_{53}\text{I}$. De quel type de désintégration s’agit-il ?`, bareme: '0,5 point' },
            {
              num: '5.1.3.',
              text: r`L’activité initiale d’un échantillon d’iode 131 est $A_0 = 5{,}0 \times 10^6$ Bq. Sa période radioactive est $T = 8{,}02$ jours. On donne $1\ \text{J} = 86\,400$ s. En médecine, un patient ayant reçu une dose appropriée d’iode 131 peut quitter le service médical et être en contact avec d’autres personnes une fois que l’activité résiduelle de l’iode dans son corps est inférieure à un seuil de $1000$ Bq fixé par les normes internationales.`,
              subs: [
                { num: '5.1.3.1.', text: r`À partir de la loi de décroissance radioactive $N = N_0 e^{-\lambda t}$, établir l’expression de l’activité radioactive $A(t)$ en fonction de l’activité initiale $A_0$, de la période radioactive $T$ et du temps $t$.`, bareme: '0,25 point' },
                { num: '5.1.3.2.', text: r`Déterminer le temps $t_s$ à partir duquel l’activité résiduelle est inférieure à $1000$ Bq.`, bareme: '0,5 point' },
                { num: '5.1.3.3.', text: r`Déterminer le nombre de noyaux désintégrés à la date $t_s$.`, bareme: '0,25 point' }
              ]
            }
          ]
        },
        {
          title: '5.2. Étude d’une figure d’interférence lumineuse',
          points: '',
          statement: r`Une figure d’interférence lumineuse, obtenue à partir de l’expérience des fentes de Young, comprend $10$ franges brillantes vertes successives sur une largeur de $L = 4{,}5$ mm, mesurée entre les milieux de la 1ère et de la dernière frange. La distance entre les sources lumineuses $S_1$ et $S_2$ est $a = 0{,}5$ mm. La distance entre ces sources et l’écran est $D$. La longueur d’onde de la radiation monochromatique verte utilisée est $\lambda_1 = 500$ nm.`,
          questions: [
            { num: '5.2.1.', text: r`Calculer la valeur de l’interfrange $i$.`, bareme: '0,25 point' },
            { num: '5.2.2.', text: r`Déterminer la distance $D$ entre les sources $S_1$ et $S_2$ et l’écran.`, bareme: '0,5 point' },
            { num: '5.2.3.', text: r`Quelle est la nature de la frange (brillante ou sombre), en un point $M$ situé à une distance $x = 3{,}5$ mm du milieu de la frange centrale d’ordre $K = 0$, pour la radiation monochromatique de longueur d’onde $\lambda_1$ ? Justifier.`, bareme: '0,5 point' },
            { num: '5.2.4.', text: r`Dans une deuxième expérience, on éclaire les fentes par une lumière dichromatique. On observe une coïncidence entre la septième frange brillante de la radiation monochromatique verte de longueur d’onde $\lambda_1$ avec la frange brillante d’ordre $K = 5$ d’une radiation monochromatique rouge de longueur d’onde $\lambda_2$. Déterminer la valeur de la longueur d’onde $\lambda_2$.`, bareme: '0,5 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: '5.1.',
          items: [
            { ref: '5.1.1.', body: r`Des isotopes sont des noyaux ayant le même nombre de protons $Z$ mais des nombres de neutrons différents. Le noyau $^{131}_{53}\text{I}$ contient $53$ protons et $131 - 53 = 78$ neutrons.`, bareme: '0,75 pt' },
            { ref: '5.1.2.', body: r`$$^{131}_{53}\text{I} \longrightarrow {}^{131}_{54}\text{Xe} + {}^{\ \ 0}_{-1}\text{e}$$
Il s’agit d’une désintégration $\beta^-$.`, bareme: '0,5 pt' },
            { ref: '5.1.3.1.', body: r`$A = -\dfrac{dN}{dt} = \lambda N_0 e^{-\lambda t} = A_0 e^{-\lambda t}$ avec $\lambda = \dfrac{\ln 2}{T}$ :
$$A(t) = A_0\,e^{-\frac{\ln 2}{T}\,t}.$$`, bareme: '0,25 pt' },
            { ref: '5.1.3.2.', body: r`$A(t_s) = 1000$ donne $t_s = \dfrac{T}{\ln 2}\ln\dfrac{A_0}{A(t_s)} = \dfrac{8{,}02}{\ln 2}\ln\dfrac{5 \times 10^6}{10^3} = 98{,}55\ \text{jours} \approx 99\ \text{jours}.$`, bareme: '0,5 pt' },
            { ref: '5.1.3.3.', body: r`$N_d = N_0 - N(t_s) = \dfrac{A_0 - A(t_s)}{\lambda}$ avec $\lambda = \dfrac{\ln 2}{8{,}02 \times 86\,400} = 1{,}0 \times 10^{-6}\ \text{s}^{-1}$ :
$$N_d = \frac{5 \times 10^6 - 10^3}{1{,}0 \times 10^{-6}} \approx 5 \times 10^{12}\ \text{noyaux}.$$`, bareme: '0,25 pt' }
          ]
        },
        {
          label: '5.2.',
          items: [
            { ref: '5.2.1.', body: r`$10$ franges brillantes successives délimitent $9$ interfranges : $i = \dfrac{4{,}5}{9} = 0{,}5$ mm.`, bareme: '0,25 pt' },
            { ref: '5.2.2.', body: r`$i = \dfrac{\lambda_1 D}{a}$ donc $D = \dfrac{i\,a}{\lambda_1} = \dfrac{0{,}5 \times 10^{-3} \times 0{,}5 \times 10^{-3}}{500 \times 10^{-9}} = 0{,}5$ m.`, bareme: '0,5 pt' },
            { ref: '5.2.3.', body: r`$\dfrac{x}{i} = \dfrac{3{,}5}{0{,}5} = 7$ est un entier : le point $M$ est situé sur une frange brillante (d’ordre $7$).`, bareme: '0,5 pt' },
            { ref: '5.2.4.', body: r`La coïncidence impose $7\,i_1 = 5\,i_2$, soit $7\lambda_1 = 5\lambda_2$ :
$$\lambda_2 = \frac{7 \times 500}{5} = 700\ \text{nm}.$$`, bareme: '0,5 pt' }
          ]
        }
      ]
    }
  ]
};
