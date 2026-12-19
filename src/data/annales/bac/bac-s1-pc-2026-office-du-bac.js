/**
 * BAC 2026, Sciences physiques S1-S1A-S3, 1er groupe, session normale (Office du Baccalauréat, code 2026GS18NA0123).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-SCPH-S1-1ergr__2026-06_SCIENCES-PHYSIQUES-S1_26-1ER-GR-.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Corr-SCPH-S1-1erGr__2026-06_corrige-bac-s1-1er-groupe-2026.pdf
 * Concordance vérifiée : série S1-S1A-S3 coef. 8 et durée 4 h identiques ; le corrigé porte le code tronqué « 2026GS18NA012 »
 * (le « 3 » final manque) et traite les mêmes cinq exercices (acides aminés, dosage de l'acide méthanoïque, oscillations
 * mécaniques et choc mou, circuits RL et RLC, niveaux d'énergie de l'hydrogène).
 * Les figures (courbe de dosage, schémas des figures 2 et 3, courbes uR(t), oscillogrammes) ne sont pas reproduites :
 * les valeurs lues dessus dans le corrigé officiel sont rappelées dans le texte.
 */
const r = String.raw;

export const BAC_S1_PC_2026_OFFICE = {
  id: 'bac-s1-pc-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'physique-chimie',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale S1 · S1A · S3',
  seriesCodes: ['S1'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2026 — Sciences physiques S1-S1A-S3 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 8,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète en cinq exercices : acides α-aminés, dosage de l’acide méthanoïque d’un rejet de conserverie, oscillations mécaniques et choc mou (vitesse d’une balle), régimes transitoires et circuit RLC, niveaux d’énergie de l’atome d’hydrogène (raie à 1,42 GHz).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GS18NA0123',
    duree: '4 heures',
    series: 'S1 – S1A – S3',
    coef: 'Coef. 8',
    discipline: 'S C I E N C E S   P H Y S I Q U E S',
    notice: ''
  },
  exercises: [
    {
      id: 'bac-s1-pc26o-ex1',
      title: 'EXERCICE 1 — Les acides α-aminés',
      pointsLabel: '03 points',
      introBlock: r`**Données :** masses molaires en $\text{g.mol}^{-1}$ : $M(H) = 1{,}0$ ; $M(C) = 12$ ; $M(N) = 14$ ; $M(O) = 16$ ; $pK_{a1} = 2{,}3$ ; $pK_{a2} = 9{,}7$.

**1.1. Détermination de la structure d’un acide α-aminé**

Dans le cadre d’une campagne de sensibilisation sur la nutrition et la santé au Sénégal, des élèves de Terminale du lycée scientifique de Diourbel participent à une étude sur l’importance des protéines dans l’alimentation humaine. Les médecins du centre de santé local constatent que certaines personnes souffrent de fatigue chronique, de retard de croissance et de faibles défenses immunitaires à cause d’une alimentation pauvre en protéines. Afin de comprendre ce phénomène, les élèves s’intéressent au rôle des acides aminés, constituants de base des protéines, dans le fonctionnement de l’organisme humain.

Un acide α-aminé naturel $A$ est constitué d’une chaîne carbonée saturée et ramifiée. Par décarboxylation de $A$, on obtient un composé organique $B$ de formule $R\text{–}CH_2\text{–}NH_2$. Il faut exactement une masse $m = 1{,}46$ g de $B$ pour doser un volume $V_a = 20{,}0$ mL d’une solution d’acide chlorhydrique de concentration molaire volumique $C_a = 1{,}00\ \text{mol.L}^{-1}$.`,
      parts: [
        {
          title: '',
          points: '',
          statement: '',
          questions: [
            { num: '1.1.1.', text: r`Écrire l’équation-bilan de la réaction de décarboxylation de $A$.`, bareme: '0,25 point' },
            { num: '1.1.2.', text: r`Montrer que la formule brute de l’acide α-aminé $A$ est $C_5H_{11}O_2N$ et donner sa formule semi-développée.`, bareme: '0,5 point' },
            { num: '1.1.3.', text: r`Donner le nom du composé $A$ dans la nomenclature officielle.`, bareme: '0,25 point' },
            { num: '1.1.4.', text: r`Écrire les deux représentations de Fischer ($L$ et $D$) de $A$.`, bareme: '0,25 point' },
            { num: '1.1.5.', text: r`Donner alors la formule semi-développée de $B$ ainsi que son nom dans la nomenclature officielle.`, bareme: '0,5 point' },
            {
              num: '1.2.',
              text: r`**Étude du comportement acido-basique des acides α-aminés.** On trouve dans les tables, pour un grand nombre d’acides α-aminés, deux valeurs de $pK_a$.`,
              subs: [
                { num: '1.2.1.', text: r`Donner les deux couples acide/base associés à l’acide α-aminé $A$, puis attribuer la valeur du $pK_a$ relatif à chaque couple.`, bareme: '0,5 point' },
                { num: '1.2.2.', text: r`Donner le diagramme de prédominance relatif aux formes de $A$ en solution aqueuse.`, bareme: '0,25 point' },
                { num: '1.2.3.', text: r`Le pH isoélectrique noté $pH_i$ correspond à une valeur particulière du pH d’une solution aqueuse d’acide α-aminé. Établir l’expression de $pH_i$ en fonction de $pK_{a1}$ et de $pK_{a2}$, puis déterminer sa valeur pour un acide α-aminé de concentration $C_0 = 1{,}00 \times 10^{-1}\ \text{mol.L}^{-1}$.`, bareme: '0,5 point' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: '1.1. Détermination de la structure',
          items: [
            { ref: '1.1.1.', body: r`$$R\text{–}CH(NH_2)\text{–}COOH \xrightarrow{\ \Delta\ } R\text{–}CH_2NH_2 + CO_2$$`, bareme: '0,25 pt' },
            { ref: '1.1.2.', body: r`À l’équivalence acido-basique : $n_B = n_a$, soit $\dfrac{m_B}{M_B} = C_a V_a$, donc
$$M_B = M_{C_nH_{2n+3}N} = \frac{m_B}{C_a V_a} \Rightarrow 14n + 17 = \frac{1{,}46}{1{,}00 \times 20{,}0 \times 10^{-3}} = 73 \Rightarrow n = 4.$$`, bareme: '0,25 pt' },
            { body: r`La formule brute de $A$ est $C_5H_{11}O_2N$. Formule semi-développée : $CH_3\text{–}CH(CH_3)\text{–}CH(NH_2)\text{–}COOH$.`, bareme: '0,25 pt' },
            { ref: '1.1.3.', body: 'Nom de $A$ : acide 2-amino-3-méthylbutanoïque.', bareme: '0,25 pt' },
            { ref: '1.1.4.', body: r`Représentations de Fischer, le groupe $COOH$ en haut et la chaîne $CH(CH_3)_2$ en bas : configuration $D$ avec $NH_2$ à droite et $H$ à gauche ; configuration $L$ avec $NH_2$ à gauche et $H$ à droite.`, bareme: '0,25 pt' },
            { ref: '1.1.5.', body: r`Nom de $B$ : 2-méthylpropan-1-amine ; formule semi-développée : $CH_3\text{–}CH(CH_3)\text{–}CH_2\text{–}NH_2$.`, bareme: '0,25 pt + 0,25 pt' }
          ]
        },
        {
          label: '1.2. Comportement acido-basique',
          items: [
            { ref: '1.2.1.', body: r`Couple (1) : $R\text{–}CH(NH_3^+)\text{–}COOH \,/\, R\text{–}CH(NH_3^+)\text{–}COO^-$ ; couple (2) : $R\text{–}CH(NH_3^+)\text{–}COO^- \,/\, R\text{–}CH(NH_2)\text{–}COO^-$. Attribution : $pK_{a1} \to$ couple (1) ; $pK_{a2} \to$ couple (2).`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '1.2.2.', body: r`En notant $z^+ = R\text{–}CH(NH_3^+)\text{–}COOH$, $z^{\pm} = R\text{–}CH(NH_3^+)\text{–}COO^-$ et $z^- = R\text{–}CH(NH_2)\text{–}COO^-$ : $z^+$ prédomine pour $pH < pK_{a1}$, $z^{\pm}$ pour $pK_{a1} < pH < pK_{a2}$ et $z^-$ pour $pH > pK_{a2}$.`, bareme: '0,25 pt' },
            { ref: '1.2.3.', body: r`$pH = pK_{a1} + \log\dfrac{[z^{\pm}]}{[z^+]}$ (1) et $pH = pK_{a2} + \log\dfrac{[z^-]}{[z^{\pm}]}$ (2). En additionnant (1) et (2) :
$$2\,pH = pK_{a1} + pK_{a2} + \log\frac{[z^-]}{[z^+]}.$$
Au pH isoélectrique, $[z^-] = [z^+]$, donc
$$pH_i = \frac{pK_{a1} + pK_{a2}}{2} = \frac{2{,}3 + 9{,}7}{2} = 6.$$`, bareme: '0,5 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s1-pc26o-ex2',
      title: 'EXERCICE 2 — Dosage de l’acide méthanoïque',
      pointsLabel: '03 points',
      introBlock: r`**Données :** masses molaires en $\text{g.mol}^{-1}$ : $M(H) = 1{,}0$ ; $M(C) = 12$ ; $M(O) = 16$. Couple acide-base $HCOOH/HCOO^-$ : $pK_a = 3{,}75$ à $25\,°\text{C}$ ; produit ionique de l’eau $K_E = 1{,}0 \times 10^{-14}$ à $25\,°\text{C}$.

Dans la zone de la Petite Côte au Sénégal, une conserverie de poissons rejette ses eaux de traitement dans un estuaire côtier (bras de mer). Ces eaux résiduelles contiennent essentiellement de l’acide méthanoïque ($HCOOH$), utilisé comme agent conservateur. L’acide méthanoïque présente une toxicité chronique pour les poissons dans l’intervalle de concentration massique allant de $46\ \text{mg.L}^{-1}$ à $100\ \text{mg.L}^{-1}$. Le laboratoire régional de contrôle environnemental souhaite caractériser précisément l’acidité résiduelle de cette eau à l’aide de deux méthodes indépendantes : une mesure directe du pH et un dosage acido-basique.`,
      parts: [
        {
          title: '2.1. Détermination de la concentration massique $C_{m1}$ à partir du pH initial',
          points: '',
          statement: r`Le pH de l’échantillon d’eau prélevé, mesuré à l’aide d’un pH-mètre étalonné, est de $3{,}5$.`,
          questions: [
            { num: '2.1.1.', text: r`Montrer que, pour un acide faible $AH$, la concentration molaire volumique des ions hydronium vérifie la relation $[H_3O^+]^2 + K_a[H_3O^+] - K_aC_a = 0$, $C_a$ étant la concentration molaire volumique de l’acide faible et $K_a$ la constante d’acidité du couple $AH/A^-$.`, bareme: '0,25 point' },
            { num: '2.1.2.', text: r`En déduire l’expression de la concentration molaire des ions hydronium $H_3O^+$ en fonction de $C_a$ et de la constante $K_a$.`, bareme: '0,5 point' },
            { num: '2.1.3.', text: r`Calculer la concentration molaire volumique $C_a$, puis la concentration massique $C_{m1}$ en acide méthanoïque.`, bareme: '0,5 point' }
          ]
        },
        {
          title: '2.2. Dosage de l’échantillon d’eau',
          points: '',
          statement: r`Le laborantin utilise une solution d’hydroxyde de calcium $Ca(OH)_2$ (une dibase forte) de concentration molaire volumique $C_b = 2{,}25 \times 10^{-3}\ \text{mol.L}^{-1}$ pour le dosage d’un échantillon de cette eau de volume $V = 50$ mL.`,
          questions: [
            { num: '2.2.1.', text: r`Écrire l’équation-bilan de la réaction support du dosage.`, bareme: '0,25 point' },
            { num: '2.2.2.', text: r`Calculer sa constante de réaction $K_r$. Conclure sur le caractère total ou partiel de la réaction.`, bareme: '0,5 point' },
            { num: '2.2.3.', text: r`Établir la relation entre la concentration massique $C_{m2}$ de l’échantillon d’eau, $C_b$, $V$, le volume équivalent $V_{eq}$ et la masse molaire $M$ de l’acide.`, bareme: '0,5 point' }
          ]
        },
        {
          title: '2.3. Exploitation de la courbe de dosage',
          points: '',
          statement: r`Les résultats du dosage ont permis de tracer la courbe $pH = f(V_b)$ (figure 1 en annexe, non reproduite ici).`,
          questions: [
            { num: '2.3.1.', text: r`Déterminer la valeur du volume $V_{eq}$ puis calculer $C_{m2}$.` },
            { num: '2.3.2.', text: r`L’échantillon dosé présente-t-il une toxicité chronique ? Justifier.`, bareme: '0,25 point' },
            { num: '2.3.3.', text: r`Déterminer l’écart relatif $E_R = \left|\dfrac{C_{m2} - C_{m1}}{C_{m1}}\right|$ puis conclure.`, bareme: '0,25 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: '2.1. Détermination de $C_{m1}$',
          items: [
            { ref: '2.1.1.', body: r`Réaction avec l’eau : $AH + H_2O \rightleftharpoons A^- + H_3O^+$, avec $K_a = \dfrac{[H_3O^+][A^-]}{[AH]}$. Conservation de la matière : $C_a = [AH] + [A^-]$. Électroneutralité (approximation) : $[H_3O^+] = [A^-]$. On obtient
$$[H_3O^+]^2 + K_a[H_3O^+] - K_aC_a = 0.$$`, bareme: '0,25 pt' },
            { ref: '2.1.2.', body: r`La résolution de l’équation donne
$$[H_3O^+] = \frac{-K_a + \sqrt{K_a^2 + 4K_aC_a}}{2}.$$`, bareme: '0,25 pt' },
            { ref: '2.1.3.', body: r`$[H_3O^+] = 10^{-3{,}5} \approx 3{,}16 \times 10^{-4}\ \text{mol.L}^{-1}$ et $K_a \approx 1{,}8 \times 10^{-4}$. Alors
$$(3{,}16 \times 10^{-4})^2 + 1{,}8 \times 10^{-4} \times 3{,}16 \times 10^{-4} - 1{,}8 \times 10^{-4}\,C_a = 0 \Rightarrow C_a \approx 8{,}71 \times 10^{-4}\ \text{mol.L}^{-1}.$$`, bareme: '0,25 pt' },
            { body: r`$C_{m1} = C_a \times M = 8{,}71 \times 10^{-4} \times 46 \approx 0{,}0401\ \text{g.L}^{-1} = 40{,}1\ \text{mg.L}^{-1}$.`, bareme: '0,25 pt' }
          ]
        },
        {
          label: '2.2. Dosage de l’échantillon',
          items: [
            { ref: '2.2.1.', body: r`$$2\,HCOOH + (Ca^{2+} + 2\,OH^-) \longrightarrow (Ca^{2+} + 2\,HCOO^-) + 2\,H_2O$$
soit, de façon simplifiée : $HCOOH + OH^- \longrightarrow HCOO^- + H_2O$.`, bareme: '0,25 pt' },
            { ref: '2.2.2.', body: r`$$K_r = \frac{[HCOO^-]}{[HCOOH][OH^-]} = \frac{[HCOO^-][H_3O^+]}{[HCOOH][OH^-][H_3O^+]} = \frac{K_a}{K_E} = \frac{1{,}8 \times 10^{-4}}{1{,}0 \times 10^{-14}} = 1{,}8 \times 10^{10} > 10^4.$$
La réaction est totale.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '2.2.3.', body: r`À l’équivalence acido-basique : $n_{\text{acide dosé}} = 2\,n_{\text{base versée}}$, soit $C_aV = 2\,C_bV_{eq}$. On trouve
$$C_a = \frac{2\,C_bV_{eq}}{V} \Rightarrow C_{m2} = \frac{2\,C_b V_{eq}\,M}{V}.$$`, bareme: '0,5 pt' }
          ]
        },
        {
          label: '2.3. Exploitation',
          items: [
            { ref: '2.3.1.', body: r`Par lecture graphique : $V_{eq} = 10$ mL. Alors
$$C_{m2} = \frac{2 \times 10 \times 10^{-3} \times 2{,}25 \times 10^{-3} \times 46}{50 \times 10^{-3}} = 41{,}4\ \text{mg.L}^{-1}.$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '2.3.2.', body: r`$C_{m2} = 41{,}4\ \text{mg.L}^{-1}$ n’est pas dans l’intervalle $[46 ; 100]\ \text{mg.L}^{-1}$ : l’échantillon dosé n’est pas toxique.`, bareme: '0,25 pt' },
            { ref: '2.3.3.', body: r`Par mesure de pH : $C_{m1} = 40{,}1\ \text{mg.L}^{-1}$ ; par dosage : $C_{m2} = 41{,}4\ \text{mg.L}^{-1}$. Donc $E_R = \left|\dfrac{41{,}4 - 40{,}1}{40{,}1}\right| = 3{,}2\ \%$. $E_R$ est inférieur à $10\ \%$ : la cohérence entre les deux méthodes est acceptable.`, bareme: '0,25 pt' }
          ]
        }
      ],
      erratum: r`dans l’énoncé, la dernière question de la partie 2.3 est numérotée « 2.2.3 » : il faut lire « 2.3.3 », comme dans le corrigé.`
    },
    {
      id: 'bac-s1-pc26o-ex3',
      title: 'EXERCICE 3 — Les oscillations mécaniques',
      pointsLabel: '04,75 points',
      introBlock: r`Dans le cadre d’un projet de recherche en balistique appliquée, des élèves de Terminale du lycée Thierno Seydou Nourou Tall (Dakar) visitent un laboratoire de la police technique et scientifique à Dakar. Les techniciens leur expliquent que, pour garantir la sécurité et améliorer la précision des armes de chasse ou de sport, il est nécessaire de déterminer certaines caractéristiques des projectiles, notamment leur masse et leur vitesse d’éjection. Pour réaliser ces mesures sans utiliser directement des appareils électroniques sophistiqués, les ingénieurs utilisent des systèmes mécaniques faisant intervenir des ressorts, des oscillations et les lois de conservation de la mécanique.

Dans cet exercice, on s’intéresse à la détermination de la masse $m$ d’une balle de fusil et de sa vitesse d’éjection $V_e$. La balle de fusil sera assimilée à un solide $(B)$ de masse $m$. On prendra $g = 10\ \text{m.s}^{-2}$.`,
      parts: [
        {
          title: 'Partie A : Détermination de la masse de la balle de fusil',
          points: '',
          statement: r`On considère le dispositif de la figure 2 (non reproduite) : le solide $(A)$ de masse $m_1 = 30$ g glisse sans frottement sur un plan incliné d’un angle $\alpha = 30°$ par rapport à l’horizontale. Il est relié au solide $(B)$ de masse $m$ par l’intermédiaire d’un fil inextensible, de masse négligeable, passant sur la gorge d’une poulie $(P)$ de masse négligeable, mobile sans frottement autour d’un axe horizontal. Un ressort $(R)$ à spires non jointives, de masse négligeable et de constante de raideur $k = 60\ \text{N.m}^{-1}$, fixé en $E$, est lié au solide $(A)$.`,
          questions: [
            {
              num: '3.1.',
              text: r`On considère que le dispositif est en équilibre et que le ressort est allongé de $x_0$.`,
              subs: [
                { num: '3.1.1.', text: r`Faire le bilan des forces extérieures qui s’exercent sur le solide $(A)$ puis les représenter.`, bareme: '0,5 point' },
                { num: '3.1.2.', text: r`En utilisant la condition d’équilibre pour les solides $(A)$ et $(B)$, donner l’expression de la masse du solide $(B)$ en fonction de la masse $m_1$, de la constante de raideur $k$ du ressort, de l’allongement $x_0$, de l’intensité de la pesanteur $g$ et de l’angle $\alpha$.`, bareme: '0,5 point' }
              ]
            },
            {
              num: '3.2.',
              text: r`Le système étant en équilibre, on déplace $(B)$ vers le bas d’une longueur $d < x_0$ puis on l’abandonne sans vitesse à la date $t_0 = 0$ s.`,
              subs: [
                { num: '3.2.1.', text: r`Par une étude dynamique, montrer que l’équation différentielle régissant le mouvement du centre d’inertie du solide $(A)$ est de la forme $\ddot{x} + \dfrac{k}{m_1 + m}\,x = 0$.`, bareme: '0,5 point' },
                { num: '3.2.2.', text: r`La solution de cette équation différentielle est de la forme $x(t) = x_m\cos(\omega_0 t + \varphi)$.` },
                { num: '3.2.2.1.', text: r`Exprimer la pulsation propre $\omega_0$ du mouvement en fonction de $k$, $m_1$ et $m$. En déduire l’expression de la période propre $T_0$ des oscillations.`, bareme: '0,5 point' },
                { num: '3.2.2.2.', text: r`Expérimentalement, la mesure de la durée de quinze oscillations est $\Delta t = 2{,}72$ s. Trouver la valeur de la masse $m$ de la balle de fusil.`, bareme: '0,5 point' }
              ]
            }
          ]
        },
        {
          title: 'Partie B : Mesure de la vitesse $V_e$ d’éjection d’une balle de fusil',
          points: '',
          statement: r`Pour mesurer la vitesse $V_e$ d’éjection de la balle de fusil, on l’envoie heurter un piston $(P)$ de masse $M = 1{,}00$ kg, pouvant coulisser sans frottement dans un cylindre ouvert à ses extrémités (figure 3, non reproduite). La balle, quasi ponctuelle, de masse $m = 20$ g, animée d’un mouvement rectiligne uniforme suivant l’horizontale avec la vitesse $V_e$, vient s’incruster dans le piston $(P)$ au repos. Le piston est relié à un ressort de masse négligeable et de raideur $k' = 2\,000\ \text{N.m}^{-1}$. Après le choc, considéré comme mou, l’ensemble {piston-balle} effectue des oscillations libres non amorties. La vitesse de l’ensemble {piston-balle} tout juste après le choc est notée $V_s$. On prend l’axe $(Ox)$ confondu avec l’axe du ressort et pour origine du repère la position du piston à l’équilibre.`,
          questions: [
            {
              num: '3.3.',
              text: r`On considère l’ensemble {piston-balle} comme un système pseudo-isolé.`,
              subs: [
                { num: '3.3.1.', text: r`Établir la relation vectorielle entre $\vec{V}_e$, $\vec{V}_s$, $m$ et $M$ puis exprimer $V_e$ en fonction de $m$, $M$ et $V_s$.`, bareme: '0,5 point' },
                { num: '3.3.2.', text: r`Établir l’équation différentielle relative à l’abscisse $x$ du centre d’inertie $G$ de l’ensemble {piston-balle}. En déduire l’expression de la période $T'$ des oscillations en fonction de $k'$, $m$ et $M$.`, bareme: '0,5 point + 0,25 point' },
                { num: '3.3.3.', text: r`Trouver la relation entre $V_s$, la période $T'$ des oscillations et l’amplitude $X_m$ des oscillations.`, bareme: '0,5 point' },
                { num: '3.3.4.', text: r`Lors de ces oscillations, la longueur du segment décrit par le centre d’inertie $G$ de l’ensemble {piston-balle} est $L = 52$ cm. Déterminer la valeur de la vitesse $V_s$. En déduire la vitesse $V_e$ de la balle.`, bareme: '0,5 point' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Partie A',
          items: [
            { ref: '3.1.1.', body: r`Système {solide $A$}, bilan des forces extérieures : le poids $\vec{P}_1$, la réaction normale $\vec{R}_n$ du plan, la tension $\vec{T}_1$ du ressort et la tension $\vec{T}_2$ du fil (représentées sur la figure du corrigé).`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '3.1.2.', body: r`À l’équilibre de $(A)$, suivant l’axe du plan incliné : $-P_1\sin\alpha - T_1 + T_2 = 0$, soit $T_2 = P_1\sin\alpha + T_1$. À l’équilibre de $(B)$ : $\vec{P}_2 + \vec{T}_3 = \vec{0}$, donc $T_3 = P_2$ ; or $T_3 = T_2$. Ainsi $P_2 = P_1\sin\alpha + T_1$, c’est-à-dire $mg = m_1 g\sin\alpha + kx_0$ :
$$m = m_1\sin\alpha + \frac{k\,x_0}{g}.$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '3.2.1.', body: r`Solide $(A)$, référentiel terrestre supposé galiléen : $\vec{P}_1 + \vec{R}_n + \vec{T}_1 + \vec{T}_2 = m_1\vec{a}_1$. Suivant $(Ox)$ : $-m_1 g\sin\alpha - k(x_0 + x) + T_2 = m_1 a$. Solide $(B)$ : $mg - T_2 = ma$ (fil inextensible, $a_A = a_B = a$ et $T_3 = T_2$). En additionnant :
$$a = \frac{mg - m_1 g\sin\alpha - kx_0 - kx}{m_1 + m}.$$
À l’équilibre $mg - m_1 g\sin\alpha - kx_0 = 0$, donc $a = \ddot{x} = -\dfrac{k\,x}{m_1 + m}$, soit
$$\ddot{x} + \frac{k}{m_1 + m}\,x = 0.$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '3.2.2.1.', body: r`Par identification avec $\ddot{x} + \omega_0^2 x = 0$ :
$$\omega_0 = \sqrt{\frac{k}{m_1 + m}} \qquad\text{et}\qquad T_0 = \frac{2\pi}{\omega_0} = 2\pi\sqrt{\frac{m_1 + m}{k}}.$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '3.2.2.2.', body: r`$T_0 = 2\pi\sqrt{\dfrac{m_1 + m}{k}} \Rightarrow m = \dfrac{k\,T_0^2}{4\pi^2} - m_1$ avec $T_0 = \dfrac{2{,}72}{15}$ s :
$$m = \frac{60 \times \left(\frac{2{,}72}{15}\right)^2}{4\pi^2} - 0{,}03 = 0{,}02\ \text{kg} = 20\ \text{g}\quad(\pm 0{,}2\ \text{g}).$$`, bareme: '0,25 pt + 0,25 pt' }
          ]
        },
        {
          label: 'Partie B',
          items: [
            { ref: '3.3.1.', body: r`Système {piston-balle} pseudo-isolé : $\vec{p}_i = m\vec{V}_e$ et $\vec{p}_f = (m + M)\vec{V}_s$. Par conservation de la quantité de mouvement, $m\vec{V}_e = (m + M)\vec{V}_s$, donc
$$V_e = \frac{(m + M)\,V_s}{m}.$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '3.3.2.', body: r`Système {piston-balle}, bilan : le poids $\vec{P}$, la réaction $\vec{R}_n$ et la tension $\vec{T}$ du ressort. Le théorème du centre d’inertie donne $-k'x = (M + m)\ddot{x}$, soit
$$\ddot{x} + \frac{k'}{M + m}\,x = 0.$$
On en déduit $\omega_0'^2 = \dfrac{k'}{M + m}$ et
$$T' = 2\pi\sqrt{\frac{M + m}{k'}}.$$`, bareme: '0,5 pt + 0,25 pt' },
            { ref: '3.3.3.', body: r`Juste après le choc, l’abscisse est nulle et la vitesse est maximale : $V_s = \omega_0' X_m = \dfrac{2\pi}{T'}\,X_m$.`, bareme: '0,5 pt' },
            { ref: '3.3.4.', body: r`Le segment décrit a pour longueur $L = 2X_m$, donc $X_m = \dfrac{L}{2}$ et
$$V_s = \frac{L}{2}\sqrt{\frac{k'}{m + M}} = 0{,}26\sqrt{\frac{2000}{1{,}02}} = 11{,}5\ \text{m.s}^{-1}.$$
Puis
$$V_e = \frac{(m + M)V_s}{m} = \frac{1{,}02 \times 11{,}5}{0{,}02} = 587\ \text{m.s}^{-1}.$$`, bareme: '0,25 pt + 0,25 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s1-pc26o-ex4',
      title: 'EXERCICE 4 — Régimes transitoires et circuit (R, L, C)',
      pointsLabel: '04,75 points',
      introBlock: r`Dans le cadre d’un projet de modernisation des équipements d’un laboratoire de physique appliquée situé à Dakar, des ingénieurs travaillent sur l’optimisation des circuits électriques utilisés dans les dispositifs de mesure et de commande automatique. Ces circuits, composés de résistances, bobines et condensateurs, sont utilisés dans des systèmes tels que les filtres électroniques, les oscillateurs et les capteurs industriels. Afin de former de futurs techniciens, le laboratoire organise une séance de travaux pratiques pour des élèves de Terminale scientifique du lycée Malick Sy de Thiès, sur l’étude des régimes transitoires et des régimes sinusoïdaux dans les circuits RLC.

Les élèves réalisent le circuit de la figure 4 comprenant, montés en série : un générateur de tension supposé idéal de f.é.m. $E$, un conducteur ohmique de résistance $R$ réglable, une bobine $(B)$ d’inductance $L$ réglable et de résistance $r$, un ampèremètre $(A)$ et un interrupteur $K$.`,
      parts: [
        {
          title: '4.1. Régime transitoire',
          points: '',
          statement: r`À l’instant $t = 0$, on règle la résistance $R$ à la valeur $R_0 = 4{,}0\ \Omega$ et on ferme l’interrupteur $K$. À l’aide d’un oscilloscope à mémoire numérique, on visualise la tension $u_R$ aux bornes du conducteur ohmique et $u$ celle aux bornes du générateur. On obtient les courbes de la figure 5 (non reproduite ici). La droite $(\Delta)$ représente la tangente à la courbe $u_R(t)$ à l’instant $t = 0$.`,
          questions: [
            { num: '4.1.1.', text: r`Montrer que l’équation différentielle régissant l’évolution au cours du temps de la tension $u_R(t)$ peut s’écrire sous la forme $\dfrac{du_R}{dt} + \dfrac{1}{\tau}\,u_R = \dfrac{R_0}{L}\,E$ avec $\tau = \dfrac{L}{r + R_0}$ la constante de temps du circuit.`, bareme: '0,5 point' },
            { num: '4.1.2.', text: r`La solution de l’équation différentielle précédente s’écrit $u_R(t) = U_0\left(1 - e^{-t/\tau}\right)$. Exprimer $U_0$ en fonction de $E$, $r$ et $R_0$.`, bareme: '0,5 point' },
            { num: '4.1.3.', text: r`Déterminer graphiquement la valeur de $\tau$. Donner sa signification physique.`, bareme: '0,5 point' },
            {
              num: '4.1.4.',
              text: r`L’abscisse du point $P$ de concours entre la tangente à l’origine et la droite d’équation $u = E$ est $t_p = 1{,}25\,\tau$.`,
              subs: [
                { num: '4.1.4.1.', text: r`Montrer que $r = \left(\dfrac{t_p}{\tau} - 1\right)R_0$.`, bareme: '0,5 point' },
                { num: '4.1.4.2.', text: r`Calculer la valeur de $r$. En déduire celle de l’inductance $L$ de la bobine.`, bareme: '0,5 point' }
              ]
            },
            { num: '4.1.5.', text: r`Lorsque le régime permanent est établi, l’ampèremètre $(A)$ indique la valeur $I_0 = 1$ A. En déduire la valeur de la f.é.m. $E$.`, bareme: '0,25 point' }
          ]
        },
        {
          title: '4.2. Régime sinusoïdal forcé',
          points: '',
          statement: r`Maintenant, on insère en série dans le circuit de la figure 4 un condensateur de capacité $C$. On fixe la valeur de l’inductance de la bobine à $L = 0{,}01$ H et on remplace le générateur de f.é.m. $E$ par un générateur basse fréquence (GBF) délivrant une tension sinusoïdale $u(t) = U_m\sin(2\pi N t)$ et de fréquence $N$ réglable. L’intensité du courant est de la forme $i(t) = I_m\sin(2\pi N t + \varphi_i)$. On règle la résistance $R$ du conducteur ohmique à une valeur $R_1$ et on ferme l’interrupteur $K$.`,
          questions: [
            { num: '4.2.1.', text: r`Écrire l’équation différentielle relative à l’intensité $i(t)$ du courant électrique circulant dans le circuit.`, bareme: '0,5 point' },
            { num: '4.2.2.', text: r`À l’aide du même oscilloscope, on visualise simultanément la tension $u(t)$ sur la voie X et la tension $u_{R_1}(t)$ aux bornes du conducteur ohmique sur la voie Y. Pour une valeur $N_1$ de la fréquence $N$ du GBF, on obtient les oscillogrammes de la figure 6 (non reproduite ici) avec les réglages suivants : sensibilité horizontale $1$ ms/div ; sensibilité verticale sur les voies X et Y : $2$ V/div et $1$ V/div respectivement. En exploitant les oscillogrammes, déterminer les valeurs de $U_m$, $N_1$ et $\varphi_1$.`, bareme: '0,75 point' },
            { num: '4.2.3.', text: r`On montre que $N_1 = \dfrac{N_0}{\sqrt{2}}$, $N_0$ étant la fréquence propre de l’oscillateur électrique. Déterminer alors les valeurs de la capacité $C$ du condensateur et de la résistance $R_1$ du conducteur ohmique.`, bareme: '0,75 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: '4.1. Régime transitoire',
          items: [
            { ref: '4.1.1.', body: r`Loi des mailles : $E = u_R + u_B = u_R + ri + L\dfrac{di}{dt}$ avec $i = \dfrac{u_R}{R_0}$, soit
$$E = u_R + \frac{r}{R_0}u_R + \frac{L}{R_0}\frac{du_R}{dt} \Rightarrow \frac{du_R}{dt} + \frac{R_0 + r}{L}\,u_R = \frac{R_0}{L}\,E,$$
c’est-à-dire $\dfrac{du_R}{dt} + \dfrac{1}{\tau}u_R = \dfrac{R_0}{L}E$ avec $\tau = \dfrac{L}{R_0 + r}$.`, bareme: '0,5 pt' },
            { ref: '4.1.2.', body: r`Avec $u_R = U_0(1 - e^{-t/\tau})$, on a $\dfrac{du_R}{dt} = \dfrac{U_0}{\tau}e^{-t/\tau}$. En reportant dans l’équation différentielle :
$$\frac{U_0}{\tau}e^{-t/\tau} + \frac{U_0}{\tau}\left(1 - e^{-t/\tau}\right) = \frac{R_0}{L}E \Rightarrow U_0 = \frac{R_0\,E\,\tau}{L} = \frac{R_0\,E}{R_0 + r}.$$`, bareme: '0,5 pt' },
            { ref: '4.1.3.', body: r`Graphiquement, $\tau$ est l’abscisse du point d’intersection de la tangente à l’origine et de l’asymptote $u_R = U_0$ : $\tau \approx 1{,}6$ ms. La constante de temps $\tau$ caractérise la durée d’établissement du courant dans le circuit.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '4.1.4.1.', body: r`La tangente à l’origine a pour équation $u_R = \dfrac{U_0}{\tau}\,t$. En $t = t_p$, $u_R = E$ : $\dfrac{U_0}{\tau}t_p = E$, soit $\dfrac{t_p}{\tau} = \dfrac{E}{U_0} = \dfrac{R_0 + r}{R_0} = 1 + \dfrac{r}{R_0}$, d’où
$$r = \left(\frac{t_p}{\tau} - 1\right)R_0.$$`, bareme: '0,5 pt' },
            { ref: '4.1.4.2.', body: r`$r = (1{,}25 - 1) \times 4 = 1\ \Omega$ et $L = \tau(r + R_0) = 1{,}6 \times 10^{-3} \times (1 + 4) = 8 \times 10^{-3}\ \text{H} = 8\ \text{mH}$.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '4.1.5.', body: r`En régime permanent, $I_0 = \dfrac{E}{r + R_0}$, donc $E = I_0(r + R_0) = 1 \times (1 + 4) = 5$ V.`, bareme: '0,25 pt' }
          ]
        },
        {
          label: '4.2. Régime sinusoïdal forcé',
          items: [
            { ref: '4.2.1.', body: r`Loi des mailles : $u_R + u_C + u_L = u$, soit $R_1 i + \dfrac{q}{C} + ri + L\dfrac{di}{dt} = u$, d’où
$$L\frac{di}{dt} + (R_1 + r)\,i + \frac{1}{C}\int i\,dt = U_m\sin(2\pi N t).$$`, bareme: '0,5 pt' },
            { ref: '4.2.2.', body: r`$U_m = S_v \times Y_m = 2 \times 2{,}4 = 4{,}8$ V. La période occupe $12$ divisions : $T_1 = 1 \times 12 = 12$ ms, donc $N_1 = \dfrac{1}{T_1} = \dfrac{1}{12 \times 10^{-3}} = 83{,}33$ Hz. Le décalage est d’une division : $|\varphi_i| = 2\pi \times \dfrac{1}{12} = \dfrac{\pi}{6}$ rad, et $i$ est en avance sur $u$.`, bareme: '0,25 pt + 0,25 pt + 0,25 pt' },
            { ref: '4.2.3.', body: r`$N_1 = \dfrac{N_0}{\sqrt{2}} = \dfrac{1}{2\pi\sqrt{LC}\,\sqrt{2}}$, soit $N_1^2 = \dfrac{1}{8\pi^2 LC}$ et
$$C = \frac{1}{8\pi^2 L N_1^2} = \frac{1}{8\pi^2 \times 0{,}01 \times (83{,}33)^2} \approx 1{,}8 \times 10^{-4}\ \text{F}.$$`, bareme: '0,5 pt' },
            { body: r`Avec $\tan(-\varphi_i) = \dfrac{L\omega_1 - \frac{1}{C\omega_1}}{R_1 + r}$ et $\omega_1 = 2\pi N_1$ :
$$R_1 + r = \frac{L\omega_1 - \frac{1}{C\omega_1}}{\tan(-\varphi_i)} = \frac{5{,}24 - 10{,}6}{\tan\left(-\frac{\pi}{6}\right)} \approx 9{,}3\ \Omega \Rightarrow R_1 \approx 8{,}3\ \Omega.$$`, bareme: '0,25 pt' }
          ]
        }
      ],
      erratum: r`à la question 4.2.3, le corrigé conclut « $R_1 = 9{,}3\ \Omega$ » alors que le calcul qu’il détaille donne $\dfrac{L\omega_1 - 1/(C\omega_1)}{\tan(-\varphi_i)} - r$ avec $r = 1\ \Omega$ : $\dfrac{5{,}24 - 10{,}6}{-0{,}577} = 9{,}3\ \Omega$ est la valeur de $R_1 + r$, d’où $R_1 \approx 8{,}3\ \Omega$. Par ailleurs, au corrigé 4.1.4.2, le barème de $L$ est écrit « (02,5 pt) » : lire « (0,25 pt) ».`
    },
    {
      id: 'bac-s1-pc26o-ex5',
      title: 'EXERCICE 5 — Les niveaux d’énergie',
      pointsLabel: '04,5 points',
      introBlock: r`Le radiotélescope SKA a détecté un sursaut radio rapide accompagné d’une raie d’émission à $1{,}42$ GHz provenant d’un nuage d’hydrogène. Cette raie pourrait être une raie de recombinaison de Rydberg, émise lors de la recombinaison d’un proton et d’un électron dans un état hautement excité de l’atome d’hydrogène. Pour vérifier cette hypothèse, des ingénieurs étudient les transitions de l’atome d’hydrogène depuis des niveaux $n$ très élevés.

Dans la théorie de Niels Bohr, l’électron de l’atome d’hydrogène se déplace sur des orbites circulaires de rayon $r_n = a_0 n^2$. Chaque orbite est dans un état d’énergie $E_n = -\dfrac{K e^2}{2 r_n}$.

**Données :** constante de Planck $h = 6{,}62 \times 10^{-34}$ J.s ; célérité de la lumière $c = 3{,}0 \times 10^8\ \text{m.s}^{-1}$ ; constante de Coulomb $K = 9{,}0 \times 10^{-9}$ S.I. ; constante de Rydberg $R_H = 1{,}097 \times 10^7\ \text{m}^{-1}$ ; charge élémentaire $e = 1{,}6 \times 10^{-19}$ C ; rayon de Bohr $a_0 = 5{,}29 \times 10^{-11}$ m ; $1\ \text{eV} = 1{,}6 \times 10^{-19}$ J.`,
      parts: [
        {
          title: '5.1. La relation de Rydberg-Ritz',
          points: '',
          statement: '',
          questions: [
            { num: '5.1.1.', text: r`Montrer que l’énergie d’un état de rang $n$ peut s’écrire sous la forme $E_n = -\dfrac{E_0}{n^2}$. Exprimer $E_0$ en fonction de $K$, $e$, $a_0$, puis calculer sa valeur en électronvolt.`, bareme: '0,75 point' },
            { num: '5.1.2.', text: r`Lorsque l’électron passe d’un état $n$ à un état $p$, $n > p$, l’atome émet une radiation de nombre d’onde $\sigma_{np} = \dfrac{1}{\lambda_{np}}$. Établir l’expression de $\sigma_{np}$ en fonction de $n$, $p$ et des constantes appropriées.`, bareme: '0,5 point' },
            {
              num: '5.1.3.',
              text: r`On considère les transitions aboutissant à l’état $p = 2$.`,
              subs: [
                { num: '5.1.3.1.', text: r`Vérifier que $\sigma_{np}$ peut s’écrire sous la forme $\sigma_{np} = a\cdot\left(\dfrac{1}{n^2}\right) + b$.`, bareme: '0,5 point' },
                { num: '5.1.3.2.', text: r`Donner les valeurs de $a$ et $b$ en fonction des constantes.`, bareme: '0,5 point' },
                { num: '5.1.3.3.', text: r`Pour une transition entre deux niveaux consécutifs très élevés ($n \gg 1$), montrer que la longueur d’onde $\lambda_{n \to n-1}$ de la radiation émise est approximativement $\lambda_{n\to n-1} \approx \dfrac{n^3}{2R_H}$ avec $R_H = \dfrac{E_0}{hc}$. On fera l’approximation $\dfrac{1}{(x-1)^2} \approx \dfrac{1}{x^2}\left(1 + \dfrac{2}{x}\right)$ pour $x \gg 1$.`, bareme: '0,5 point' }
              ]
            }
          ]
        },
        {
          title: '5.2. La raie à 1,42 GHz',
          points: '',
          statement: r`La raie de fréquence $\nu = 1{,}42$ GHz correspond à une transition entre deux niveaux consécutifs très élevés.`,
          questions: [
            { num: '5.2.1.', text: r`Trouver le nombre $n_i$ associé à cette raie.`, bareme: '0,75 point' },
            {
              num: '5.2.2.',
              text: r`Supposons que l’électron se recombine initialement sur le niveau $n_i$, puis se désexcite vers l’état fondamental $n = 1$ par émission d’un photon.`,
              subs: [
                { num: '5.2.2.1.', text: r`Calculer la longueur d’onde $\lambda_i$ émise.`, bareme: '0,5 point' },
                { num: '5.2.2.2.', text: r`À quel domaine spectral appartient-elle ? Justifier la réponse.`, bareme: '0,5 point' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: '5.1. Relation de Rydberg-Ritz',
          items: [
            { ref: '5.1.1.', body: r`$E_n = -\dfrac{Ke^2}{2r_n}$ avec $r_n = a_0n^2$, donc $E_n = -\dfrac{Ke^2}{2a_0n^2} = -\dfrac{E_0}{n^2}$ avec $E_0 = \dfrac{Ke^2}{2a_0}$. Valeur :
$$E_0 = \frac{9 \times 10^9 \times (1{,}6 \times 10^{-19})^2}{2 \times 5{,}29 \times 10^{-11}} = 2{,}177 \times 10^{-18}\ \text{J} = 13{,}6\ \text{eV}.$$`, bareme: '0,25 pt + 0,5 pt' },
            { ref: '5.1.2.', body: r`Lors de la transition $n \to p$ ($n > p$), l’énergie du photon est
$$E_{photon} = -\frac{E_0}{n^2} + \frac{E_0}{p^2} = E_0\left(\frac{1}{p^2} - \frac{1}{n^2}\right) = \frac{hc}{\lambda_{np}} = hc\,\sigma_{np},$$
d’où
$$\sigma_{np} = \frac{E_0}{hc}\left(\frac{1}{p^2} - \frac{1}{n^2}\right).$$`, bareme: '0,5 pt' },
            { ref: '5.1.3.1.', body: r`En posant $R_H = \dfrac{E_0}{hc}$ (constante de Rydberg), $\sigma_{n,p} = R_H\left(\dfrac{1}{p^2} - \dfrac{1}{n^2}\right)$. Pour $p = 2$ :
$$\sigma_{n,2} = R_H\left(\frac{1}{4} - \frac{1}{n^2}\right) = -\frac{E_0}{hc}\cdot\frac{1}{n^2} + \frac{E_0}{4hc}.$$`, bareme: '0,5 pt' },
            { ref: '5.1.3.2.', body: r`Par identification : $a = -R_H = -\dfrac{E_0}{hc}$ et $b = \dfrac{R_H}{4} = \dfrac{E_0}{4hc}$.`, bareme: '0,5 pt' },
            { ref: '5.1.3.3.', body: r`Pour $n \gg 1$ et la transition $n \to n-1$ : $\sigma = R_H\left[\dfrac{1}{(n-1)^2} - \dfrac{1}{n^2}\right]$ avec $\dfrac{1}{(n-1)^2} \approx \dfrac{1}{n^2}\left(1 + \dfrac{2}{n}\right)$. Alors
$$\sigma \approx R_H\left[\frac{1}{n^2}\left(1 + \frac{2}{n}\right) - \frac{1}{n^2}\right] = R_H\,\frac{2}{n^3} \Rightarrow \lambda_{n\to n-1} = \frac{1}{\sigma} \approx \frac{n^3}{2R_H}.$$`, bareme: '0,5 pt' }
          ]
        },
        {
          label: '5.2. Raie à 1,42 GHz',
          items: [
            { ref: '5.2.1.', body: r`$\lambda = \dfrac{c}{\nu} = \dfrac{3{,}0 \times 10^8}{1{,}42 \times 10^9} = 0{,}211$ m. Avec $\lambda \approx \dfrac{n^3}{2R_H}$ :
$$n^3 \approx 2R_H\lambda = 2 \times 1{,}097 \times 10^7 \times 0{,}211 = 4{,}63 \times 10^6 \Rightarrow n_i \approx 166{,}7 \approx 167.$$`, bareme: '0,75 pt' },
            { ref: '5.2.2.1.', body: r`Transition directe $n_i \to 1$ : $\sigma = R_H\left(1 - \dfrac{1}{167^2}\right) \approx R_H$, donc
$$\lambda_i \approx \frac{1}{R_H} = \frac{1}{1{,}097 \times 10^7} \approx 91{,}1\ \text{nm}.$$`, bareme: '0,5 pt' },
            { ref: '5.2.2.2.', body: r`$\lambda_i = 91{,}1\ \text{nm} < 400\ \text{nm}$ : la radiation appartient au domaine de l’ultraviolet.`, bareme: '0,5 pt' }
          ]
        }
      ],
      erratum: r`dans les données de l’énoncé, la constante de Coulomb est écrite « $K = 9{,}0 \times 10^{-9}$ S.I. » : il faut lire $K = 9{,}0 \times 10^{9}\ \text{N.m}^2.\text{C}^{-2}$, valeur utilisée par le corrigé pour obtenir $E_0 = 13{,}6$ eV.`
    }
  ]
};
