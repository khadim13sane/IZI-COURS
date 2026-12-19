/**
 * PILOTE — BAC 2025, Mathématiques S1-S1A-S3, 1er groupe (Office du Baccalauréat, code 2025GS21NA0124).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2025/epreuve__Epreuve-Maths-S1-1erGr__2025-07_EPREUVE-MATHS-S1S1AS3.pdf
 *   scripts/pdfs/officedubac/2025/corrige__Corrige-Maths-S1-1erGr__2025-07_Corrige_MATHS-S1G1.pdf
 *
 * Les formules ont été revérifiées une à une (voir `erratum` : plusieurs coquilles du corrigé officiel
 * sont corrigées). Les courbes et la figure 3D du corrigé ne sont pas reproduites dans ce pilote.
 */
const r = String.raw;

export const BAC_S1_MATHS_2025_OFFICE = {
  id: 'bac-s1-maths-2025-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S1 · S1A · S3',
  seriesCodes: ['S1'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel (pilote)',
  title: 'BAC 2025 — Mathématiques S1-S1A-S3 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 8,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session 2025, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète : Exercice 1 (probabilités), Exercice 2 (demi-tours de l’espace) et Problème (transformations du plan complexe, courbes paramétrées, aire et volume).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2025',
    groupe: 'Épreuve du 1er groupe',
    code: '2025GS21NA0124',
    duree: '4 heures',
    series: 'S1 – S1A – S3',
    coef: 'Coef. 8',
    discipline: 'M A T H É M A T I Q U E S',
    notice:
      'Les calculatrices électroniques non imprimantes avec entrée unique par clavier sont autorisées. Les calculatrices permettant d’afficher des formulaires ou des tracés de courbe sont interdites. Leur utilisation sera considérée comme une fraude (Cf. Circulaire n° 5990/OB/DIR. du 12 08 1998).'
  },
  exercises: [
    /* ------------------------------------------------------------------ EXERCICE 1 */
    {
      id: 'bac-s1-m25o-ex1',
      title: 'EXERCICE 1',
      pointsLabel: '04,75 points',
      introBlock: r`Pour préparer les tests de sélection aux Jeux Olympiques de la Jeunesse de Dakar 2026, les athlètes disposent de deux stades $A$ et $B$ pour les entraînements.`,
      parts: [
        {
          title: 'PARTIE I',
          points: '02,5 points',
          statement: r`Un athlète doit s’entraîner deux jours consécutifs.
- Le premier jour, la probabilité qu’il choisisse le stade $A$ est égale à $\alpha$.
- Le second jour, on admet que la probabilité qu’il choisisse un stade différent de celui fréquenté la veille est $0{,}8$.

Pour $j \in \{1, 2\}$, on note : $A_j$ : « l’athlète choisit le stade $A$ le $j^{\text{ième}}$ jour » ; $B_j$ : « l’athlète choisit le stade $B$ le $j^{\text{ième}}$ jour ».`,
          questions: [
            { num: '1.', text: r`Déterminer la valeur de $\alpha$ pour que les évènements $A_1$ et $A_2$ aient la même probabilité.`, bareme: '01 point', note: r`Dans toute la suite de l’exercice, on prendra $\alpha = 0{,}5$.` },
            { num: '2.', text: 'Calculer la probabilité qu’un athlète se rende au même stade pendant les deux jours.', bareme: '0,75 point' },
            { num: '3.', text: 'Au deuxième jour, on aperçoit un athlète sortant du stade $B$. Quelle est la probabilité qu’il se soit entraîné au même stade la veille ?', bareme: '0,75 point' }
          ]
        },
        {
          title: 'PARTIE II',
          points: '02,25 points',
          statement: r`Au premier jour, on a $n$ athlètes ($n \geq 3$) qui doivent s’entraîner. Chacun d’entre eux choisit, au hasard et indépendamment des choix des autres, l’un des deux stades où il doit s’entraîner. On suppose que les deux stades ne contiennent aucun athlète au départ. On dit qu’un athlète est heureux s’il se trouve seul dans un stade pour s’entraîner.`,
          questions: [
            { num: '1.', text: 'Quelle est la probabilité qu’il y ait deux athlètes heureux ?', bareme: '0,5 point' },
            {
              num: '2.',
              text: r`Soit $p_n$ la probabilité qu’il y ait un athlète heureux parmi ces $n$ athlètes.`,
              subs: [
                { num: 'a)', text: r`Montrer que pour tout entier naturel $n \geq 3$, on a : $p_n = \dfrac{n}{2^{n-1}}$.`, bareme: '0,75 point' },
                { num: 'b)', text: r`Étudier le sens de variation et la convergence de la suite $(p_n)_{n \geq 3}$.`, bareme: '0,5 point' },
                { num: 'c)', text: r`Calculer $p_{10}$ puis déterminer la plus grande valeur de $n$ pour laquelle la probabilité d’avoir un athlète heureux soit supérieure à $0{,}005$.`, bareme: '0,5 point' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Partie I',
          items: [
            { ref: '1.', body: r`On a : $P(A_1) = \alpha$ ; $P(B_1) = 1 - \alpha$ ; $P_{A_1}(B_2) = 0{,}8$, $P_{A_1}(A_2) = 0{,}2$ ; $P_{B_1}(A_2) = 0{,}8$ et $P_{B_1}(B_2) = 0{,}2$.`, bareme: '0,25 pt' },
            { body: r`D’après la formule des probabilités totales :
$$P(A_2) = P_{A_1}(A_2)\,P(A_1) + P_{B_1}(A_2)\,P(B_1) = 0{,}2\,\alpha + 0{,}8\,(1-\alpha) = -0{,}6\,\alpha + 0{,}8.$$`, bareme: '0,5 pt' },
            { body: r`Ainsi $P(A_1) = P(A_2) \iff \alpha = -0{,}6\,\alpha + 0{,}8 \iff \alpha = 0{,}5$.`, bareme: '0,25 pt' },
            { ref: '2.', body: r`Soit $p$ cette probabilité. $p = P(A_1 \cap A_2) + P(B_1 \cap B_2) = 0{,}5 \times 0{,}2 + 0{,}5 \times 0{,}2 = 0{,}1 + 0{,}1$, donc $p = 0{,}2$.`, bareme: '0,5 pt' },
            { ref: '3.', body: r`La probabilité demandée est $P_{B_2}(B_1)$ :
$$P_{B_2}(B_1) = \frac{P(B_1 \cap B_2)}{P(B_2)} = \frac{0{,}5 \times 0{,}2}{0{,}5 \times 0{,}8 + 0{,}5 \times 0{,}2} = \frac{0{,}1}{0{,}5} = 0{,}2.$$`, bareme: '0,75 pt' }
          ]
        },
        {
          label: 'Partie II',
          items: [
            { ref: '1.', body: r`Comme $n \geq 3$, l’un des deux stades accueille au moins deux athlètes : il ne peut pas y avoir deux athlètes heureux. La probabilité qu’il y ait deux athlètes heureux est **nulle**.`, bareme: '0,5 pt' },
            { ref: '2.a)', body: r`Pour un athlète donné, choisir un stade est une épreuve de Bernoulli de paramètre $0{,}5$ (succès : le stade $A$). Les $n$ choix étant indépendants, on a un schéma de Bernoulli. Un seul athlète est heureux dans deux cas : un athlète seul au stade $A$ ($1$ succès) ou un athlète seul au stade $B$ ($n-1$ succès). Donc
$$p_n = \binom{n}{1}(0{,}5)^{1}(0{,}5)^{n-1} + \binom{n}{n-1}(0{,}5)^{n-1}(0{,}5)^{1} = 2n\,(0{,}5)^n = \frac{n}{2^{n-1}}.$$`, bareme: '0,75 pt' },
            { ref: '2.b)', body: r`$$p_{n+1} - p_n = \frac{n+1}{2^n} - \frac{2n}{2^n} = \frac{1-n}{2^n}.$$
Pour tout $n \geq 3$, $p_{n+1} - p_n < 0$ : la suite $(p_n)$ est strictement décroissante. De plus
$$p_n = \frac{n}{2^{n-1}} = \frac{2n}{e^{n\ln 2}} = \frac{2}{\ln 2} \times \frac{n\ln 2}{e^{n\ln 2}} \xrightarrow[n \to +\infty]{} 0$$
car $\dfrac{t}{e^t} \to 0$ quand $t \to +\infty$. La suite $(p_n)_{n \geq 3}$ converge vers $0$.`, bareme: '0,5 pt' },
            { ref: '2.c)', body: r`$p_{10} = \dfrac{10}{2^{9}} = \dfrac{5}{256} \approx 0{,}019 > 0{,}005$. La suite étant strictement décroissante, on cherche le dernier rang pour lequel $p_n > 0{,}005$ :
$$p_{11} = \frac{11}{1024} \approx 0{,}0107 > 0{,}005 \; ; \quad p_{12} = \frac{3}{512} \approx 0{,}0059 > 0{,}005 \; ; \quad p_{13} = \frac{13}{4096} \approx 0{,}0032 < 0{,}005.$$
La plus grande valeur de $n$ cherchée est donc **12**.`, bareme: '0,5 pt' }
          ]
        }
      ],
      erratum: r`le barème du corrigé officiel donne $4{,}5$ points pour cet exercice (question 2 de la partie I notée $0{,}5$ pt) alors que l’énoncé indique $4{,}75$ points (question 2 notée $0{,}75$ point). Le barème de l’énoncé fait foi pour le sujet ; les points ci-dessus reprennent le corrigé.`
    },

    /* ------------------------------------------------------------------ EXERCICE 2 */
    {
      id: 'bac-s1-m25o-ex2',
      title: 'EXERCICE 2',
      pointsLabel: '04,25 points',
      introBlock: r`Soient $(\Delta_1)$ et $(\Delta_2)$ deux droites distinctes de l’espace. On note $R_1$ et $R_2$ les demi-tours d’axes respectifs $(\Delta_1)$ et $(\Delta_2)$.

Le but de cet exercice est de déterminer une condition nécessaire et suffisante portant sur $(\Delta_1)$ et $(\Delta_2)$ pour que $R_1 \circ R_2 = R_2 \circ R_1$.`,
      questions: [
        {
          num: '1.',
          text: r`On suppose que $(\Delta_1)$ et $(\Delta_2)$ sont perpendiculaires en un point noté $O$. On adoptera les notations suivantes : le plan contenant $(\Delta_1)$ et $(\Delta_2)$ est noté $(P)$ ; la droite perpendiculaire en $O$ au plan $(P)$ est notée $(\Delta)$ ; le plan contenant $(\Delta)$ et $(\Delta_1)$ est noté $(P_1)$ ; le plan contenant $(\Delta)$ et $(\Delta_2)$ est noté $(P_2)$ ; les réflexions par rapport aux plans $(P)$, $(P_1)$ et $(P_2)$ sont respectivement notées $S_P$, $S_{P_1}$ et $S_{P_2}$.`,
          subs: [
            { num: 'a)', text: r`Faire une figure en faisant apparaître clairement le point $O$, les plans $(P)$, $(P_1)$ et $(P_2)$ ainsi que les droites $(\Delta)$, $(\Delta_1)$ et $(\Delta_2)$.`, bareme: '0,75 point' },
            { num: 'b)', text: r`Déterminer $S_P \circ S_{P_1}$ et $S_{P_2} \circ S_P$.`, bareme: '0,5 + 0,5 = 1 point' },
            { num: 'c)', text: r`En déduire que $R_2 \circ R_1$ est un demi-tour dont on précisera l’axe.`, bareme: '0,5 point' },
            { num: 'd)', text: r`Prouver alors que $R_1 \circ R_2 = R_2 \circ R_1$.`, bareme: '0,5 point' }
          ]
        },
        {
          num: '2.',
          text: r`Réciproquement, on suppose que $R_1 \circ R_2 = R_2 \circ R_1$. Soit $A$ un point de $(\Delta_1)$ qui n’appartient pas à $(\Delta_2)$ et $B$ l’image de $A$ par $R_2$.`,
          subs: [
            { num: 'a)', text: r`Montrer que la droite $(AB)$ et la droite $(\Delta_2)$ sont perpendiculaires.`, bareme: '0,5 point' },
            { num: 'b)', text: r`En utilisant la relation $R_1 \circ R_2 = R_2 \circ R_1$, prouver que $B = R_1(B)$.`, bareme: '0,5 point' },
            { num: 'c)', text: r`En déduire que $(\Delta_1)$ et $(\Delta_2)$ sont perpendiculaires.`, bareme: '0,25 point' }
          ]
        },
        { num: '3.', text: r`En utilisant ce qui précède, énoncer une condition nécessaire et suffisante portant sur $(\Delta_1)$ et $(\Delta_2)$ pour que $R_1 \circ R_2 = R_2 \circ R_1$.`, bareme: '0,25 point' }
      ],
      inkSolution: [
        {
          label: 'Question 1',
          items: [
            { ref: '1.a)', body: 'Figure : un repère de l’espace d’origine $O$ où $(\\Delta_1)$, $(\\Delta_2)$ et $(\\Delta)$ sont deux à deux perpendiculaires ; $(P) = (\\Delta_1\\Delta_2)$, $(P_1) = (\\Delta\\Delta_1)$ et $(P_2) = (\\Delta\\Delta_2)$ sont les trois plans de coordonnées. (Figure du corrigé officiel non reproduite dans ce pilote.)', bareme: '0,75 pt' },
            { ref: '1.b)', body: r`$S_P \circ S_{P_1}$ est la rotation d’axe $(P) \cap (P_1) = (\Delta_1)$ et d’angle $2 \times \dfrac{\pi}{2} = \pi$ (deux fois l’angle formé par $(P)$ et $(P_1)$) : c’est le demi-tour d’axe $(\Delta_1)$, c’est-à-dire $R_1$.`, bareme: '0,5 pt' },
            { body: r`$S_{P_2} \circ S_P$ est la rotation d’axe $(P) \cap (P_2) = (\Delta_2)$ et d’angle $2 \times \dfrac{\pi}{2} = \pi$ : c’est le demi-tour d’axe $(\Delta_2)$, c’est-à-dire $R_2$.`, bareme: '0,5 pt' },
            { ref: '1.c)', body: r`$$R_2 \circ R_1 = (S_{P_2} \circ S_P) \circ (S_P \circ S_{P_1}) = S_{P_2} \circ S_{P_1}$$
car $S_P \circ S_P = \mathrm{id}$. Or $S_{P_2} \circ S_{P_1}$ est la rotation d’axe $(P_1) \cap (P_2) = (\Delta)$ et d’angle $2 \times \dfrac{\pi}{2} = \pi$ : c’est le demi-tour d’axe $(\Delta)$.`, bareme: '0,5 pt' },
            { ref: '1.d)', body: r`Un demi-tour est sa propre réciproque, donc $R_1 = S_{P_1} \circ S_P$ et $R_2 = S_P \circ S_{P_2}$. Alors
$$R_1 \circ R_2 = (S_{P_1} \circ S_P) \circ (S_P \circ S_{P_2}) = S_{P_1} \circ S_{P_2},$$
rotation d’axe $(P_1) \cap (P_2) = (\Delta)$ et d’angle $\pi$ : c’est aussi le demi-tour d’axe $(\Delta)$. Finalement $R_1 \circ R_2 = R_2 \circ R_1$.`, bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Question 2',
          items: [
            { ref: '2.a)', body: r`Soit $(Q)$ le plan passant par $A$ et orthogonal à $(\Delta_2)$, et $I$ le point d’intersection de $(Q)$ et $(\Delta_2)$. La restriction de $R_2$ au plan $(Q)$ est la symétrie centrale de centre $I$, donc $B \in (Q)$ et $I$ est le milieu de $[AB]$. On a $(AB) \subset (Q)$, donc $(\Delta_2)$ est orthogonale à $(AB)$, et $I \in (\Delta_2) \cap (AB)$. Ainsi $(AB)$ et $(\Delta_2)$ sont perpendiculaires en $I$.`, bareme: '0,5 pt' },
            { ref: '2.b)', body: r`$$R_1(B) = R_1\big(R_2(A)\big) = R_2\big(R_1(A)\big) = R_2(A) = B,$$
car $A \in (\Delta_1)$ donc $R_1(A) = A$.`, bareme: '0,5 pt' },
            { ref: '2.c)', body: r`$R_1(B) = B$ donc $B \in (\Delta_1)$. Par ailleurs $A \in (\Delta_1)$ et $A \neq B$ (sinon $R_2(A) = A$, c’est-à-dire $A \in (\Delta_2)$, ce qui est exclu). Donc $(AB) = (\Delta_1)$. D’après 2.a), $(AB)$ et $(\Delta_2)$ sont perpendiculaires : $(\Delta_1)$ et $(\Delta_2)$ sont perpendiculaires.`, bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Question 3',
          items: [
            { ref: '3.', body: r`Pour deux droites distinctes $(\Delta_1)$ et $(\Delta_2)$ de l’espace :
$$R_1 \circ R_2 = R_2 \circ R_1 \iff (\Delta_1) \perp (\Delta_2).$$`, bareme: '0,25 pt' }
          ]
        }
      ]
    },

    /* ------------------------------------------------------------------ PROBLÈME */
    {
      id: 'bac-s1-m25o-pb',
      title: 'PROBLÈME',
      pointsLabel: '11 points',
      introBlock: r`On considère le plan complexe $\mathbb{P}$ rapporté à un repère orthonormé direct $(O\,;\,\vec{u},\vec{v})$.`,
      parts: [
        {
          title: 'PARTIE A',
          points: '02 points',
          questions: [
            {
              num: '1.',
              text: r`Soit $(a, b) \in \mathbb{R}^* \times \mathbb{R}$ et $F_{a,b}$ l’application de $\mathbb{P}$ dans $\mathbb{P}$ qui au point $M$ d’affixe $z$ fait correspondre le point $M'$ d’affixe $z'$ telle que : $z' = a\,\overline{z} + ib$, où $\overline{z}$ est le conjugué de $z$.`,
              subs: [
                { num: 'a)', text: r`Exprimer les coordonnées $x'$ et $y'$ de $M'$ en fonction des coordonnées $x$ et $y$ de $M$.`, bareme: '0,25 point' },
                { num: 'b)', text: r`Déterminer, suivant les valeurs de $a$ et $b$, l’ensemble des points invariants par $F_{a,b}$.`, bareme: '0,5 point' }
              ]
            },
            { num: '2.', text: r`On suppose $|a| \neq 1$. Montrer que $F_{a,b} = S_\Delta \circ h$, où $S_\Delta$ est la symétrie orthogonale d’axe la droite $(\Delta)$ d’équation $y = \dfrac{b}{a+1}$ et $h$ l’homothétie de centre le point $\Omega$ d’affixe $\dfrac{ib}{1+a}$ et de rapport $a$.`, bareme: '0,75 point' },
            { num: '3.', text: r`Soit $(c, d) \in \mathbb{R}^* \times \mathbb{R}$ et $G_{c,d}$ l’application de $\mathbb{P}$ dans $\mathbb{P}$ qui, au point $N$ d’affixe $z$, fait correspondre le point $N'$ d’affixe $z'$ tel que : $z' = cz + id$. Déterminer, suivant les valeurs de $c$ et $d$, la nature et les éléments géométriques caractéristiques de $G_{c,d}$.`, bareme: '0,5 point' }
          ]
        },
        {
          title: 'PARTIE B',
          points: '03,25 points',
          questions: [
            {
              num: '1.',
              text: r`Dans cette question on suppose que $|a| \neq 1$. On définit la suite de points $(M_n)_{n \geq 1}$ par : $M_1$ est le point d’affixe $u_1 = a + ib$ et, pour tout $n \geq 1$, $M_{n+1} = F_{a,b}(M_n)$.`,
              subs: [
                { num: 'a)', text: r`Déterminer l’affixe $u_2$ du point $M_2$.`, bareme: '0,25 point' },
                { num: 'b)', text: r`Montrer que pour tout entier naturel $n$ non nul, $M_n$ a pour affixe : $u_n = a^n + ib\left(\dfrac{1-(-a)^n}{1+a}\right)$.`, bareme: '0,75 point' },
                {
                  num: 'c)',
                  text: r`Soit $(D_1)$ la droite passant par les points $\Omega\!\left(\dfrac{ib}{1+a}\right)$ et $M_1$, et soit $(D_2)$ son image par $F_{a,b}$.`,
                  subs: [
                    { num: 'i.', text: r`Déterminer une équation cartésienne de la droite $(D_2)$.`, bareme: '0,25 point' },
                    { num: 'ii.', text: r`Montrer que $(D_1)$ est aussi l’image de $(D_2)$ par $F_{a,b}$.`, bareme: '0,25 point' },
                    { num: 'iii.', text: r`Montrer que, pour tout entier naturel $n$ non nul, le point $M_{2n}$ appartient à $(D_2)$ et le point $M_{2n+1}$ appartient à $(D_1)$.`, bareme: '0,5 point' }
                  ]
                }
              ]
            },
            {
              num: '2.',
              text: r`Dans cette question on suppose que $|c| \neq 1$. On définit la suite de points $(N_n)_{n \geq 1}$ par : $N_1$ est le point d’affixe $v_1 = c + id$ et, pour tout $n \geq 1$, $N_{n+1} = G_{c,d}(N_n)$.`,
              subs: [
                { num: 'a)', text: r`Déterminer l’affixe $v_2$ du point $N_2$.`, bareme: '0,25 point' },
                { num: 'b)', text: r`Montrer que pour tout entier naturel $n$ non nul, le point $N_n$ a pour affixe : $v_n = c^n + id\left(\dfrac{c^n - 1}{c - 1}\right)$.`, bareme: '0,5 point' },
                { num: 'c)', text: r`Montrer que tous les points $N_n$ ($n \in \mathbb{N}^*$) appartiennent à la droite $(\Delta)$ passant par $B$ et $N_1$, où $B$ est le point d’affixe $\dfrac{id}{1-c}$.`, bareme: '0,5 point' }
              ]
            }
          ]
        },
        {
          title: 'PARTIE C',
          points: '03,25 points',
          statement: r`On considère la famille de courbes $\mathcal{F} = \{\mathcal{C}_n,\ n \geq 1\}$ définie de la manière suivante :
- La courbe $\mathcal{C}_1$ est la courbe représentative, dans le plan muni du repère orthonormé $(O\,;\,\vec{u},\vec{v})$, de la fonction $\Phi_1$ définie par : $\Phi_1(x) = x\,e^{\frac{1}{x}} - 2$.
- Pour tout entier naturel $n \geq 1$, $\mathcal{C}_{n+1} = G_{2,1}(\mathcal{C}_n)$, où $G_{2,1}$ est l’application de $\mathbb{P}$ dans $\mathbb{P}$ définie dans la question 3. de la partie A avec $c = 2$ et $d = 1$.`,
          questions: [
            {
              num: '1.',
              text: '',
              subs: [
                { num: 'a)', text: r`Étudier les variations de $\Phi_1$ puis établir le tableau de variations de $\Phi_1$.`, bareme: '0,75 point' },
                { num: 'b)', text: r`Montrer que la droite d’équation $y = x - 1$ est asymptote à $\mathcal{C}_1$ en $+\infty$ et en $-\infty$.`, bareme: '0,25 point' },
                { num: 'c)', text: r`Tracer soigneusement la courbe $\mathcal{C}_1$.`, bareme: '0,5 point' }
              ]
            },
            {
              num: '2.',
              text: r`Pour tout $n \in \mathbb{N}^*$, on désigne par $\Phi_n$ la fonction numérique à variable réelle dont la courbe représentative dans le plan muni du repère orthonormé $(O\,;\,\vec{u},\vec{v})$ est $\mathcal{C}_n$.`,
              subs: [
                { num: 'a)', text: r`Montrer que $\forall n \in \mathbb{N}^*$ et $\forall x \in \mathbb{R}^*$ : $\Phi_n(x) = x\,e^{\frac{2^{n-1}}{x}} - 2^{n-1} - 1$.`, bareme: '0,75 point' },
                { num: 'b)', text: r`Montrer que pour tout entier naturel $n$ non nul, la droite d’équation $y = x - 1$ est asymptote à la courbe $\mathcal{C}_n$.`, bareme: '0,5 point' },
                {
                  num: 'c)',
                  text: '',
                  subs: [
                    { num: 'i)', text: r`Montrer que pour tout entier naturel $n$ non nul, il existe un unique point $S_n$ où la tangente à la courbe $\mathcal{C}_n$ est parallèle à l’axe des abscisses.`, bareme: '0,25 point' },
                    { num: 'ii)', text: r`Montrer que pour tout entier naturel $n$ non nul, les points $S_n$, $S_{n+1}$ et $B(0, -1)$ sont alignés.`, bareme: '0,25 point' }
                  ]
                }
              ]
            }
          ]
        },
        {
          title: 'PARTIE D',
          points: '02,5 points',
          statement: r`Pour tout entier naturel non nul, on considère la fonction numérique à variable réelle $h_n$ définie par :
$$h_n(x) = x - 1 + 4^{\,n-1}\left(\frac{e - 2}{x}\right).$$
On note $\mathcal{H}_n$ la courbe représentative de $h_n$ dans le plan muni du repère orthonormé $(O\,;\,\vec{\imath},\vec{\jmath})$.`,
          questions: [
            {
              num: '1.',
              text: '',
              subs: [
                { num: 'a)', text: r`Étudier les variations de $h_1$ puis dresser son tableau de variations.`, bareme: '0,5 point' },
                { num: 'b)', text: r`Tracer $\mathcal{H}_1$.`, bareme: '0,5 point' },
                { num: 'c)', text: r`Calculer, en unité de volume, le volume du solide obtenu par révolution autour de l’axe des abscisses, de la partie de $\mathcal{H}_1$ comprise entre les droites d’équations respectives $x = 1$ et $x = 2$.`, bareme: '0,5 point' }
              ]
            },
            { num: '2.', text: r`Montrer que pour tout entier naturel $n$ non nul, $\mathcal{H}_{n+1}$ est l’image de $\mathcal{H}_n$ par $G_{2,1}$.`, bareme: '0,5 point' },
            { num: '3.', text: r`Pour tout entier naturel $n$ non nul, on note $\mathcal{A}_n$ l’aire du domaine plan délimité par les courbes d’équations respectives, dans le repère $(O\,;\,\vec{\imath},\vec{\jmath})$ : $y = h_n(x)$, $y = x - 1$, $x = 2^{n-1}$ et $x = 2^n$. Montrer que $(\mathcal{A}_n)_{n \geq 1}$ est une suite géométrique dont on donnera la raison et le premier terme.`, bareme: '0,5 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Partie A',
          items: [
            { ref: '1.a)', body: r`$z' = a\,\overline{z} + ib = a(x - iy) + ib$, donc
$$\begin{cases} x' = ax \\ y' = b - ay. \end{cases}$$`, bareme: '0,25 pt' },
            { ref: '1.b)', body: r`$$F_{a,b}(M) = M \iff \begin{cases} x = ax \\ y = b - ay \end{cases} \iff \begin{cases} x(a-1) = 0 \\ y(1+a) = b. \end{cases}$$
- Si $a = 1$ : $y = \dfrac{b}{2}$ et $x$ est quelconque. L’ensemble des points invariants est la droite d’équation $y = \dfrac{b}{2}$.
- Si $a \neq 1$ : $x = 0$.
  - Si $a = -1$ et $b \neq 0$ : la condition $0 = b$ est impossible, l’ensemble des points invariants est **vide**.
  - Si $a = -1$ et $b = 0$ : $y$ est quelconque, l’ensemble des points invariants est la droite d’équation $x = 0$.
  - Si $a \neq -1$ : $y = \dfrac{b}{1+a}$, l’ensemble des points invariants est le singleton $\left\{\Omega\!\left(\dfrac{ib}{1+a}\right)\right\}$.`, bareme: '0,5 pt' },
            { ref: '2.', body: r`Soit $M(x, y)$ et $M'(x', y')$.

Expression analytique de $S_\Delta$ : $M' = S_\Delta(M) \iff \overrightarrow{MM'}$ orthogonal à $\vec{u}$ et le milieu de $[MM']$ appartient à $(\Delta)$, soit
$$\begin{cases} x' - x = 0 \\ y' + y = \dfrac{2b}{1+a} \end{cases} \iff \begin{cases} x' = x \\ y' = -y + \dfrac{2b}{1+a}. \end{cases}$$`, bareme: '0,25 pt' },
            { body: r`Expression analytique de $h$ : $M' = h(M) \iff \overrightarrow{\Omega M'} = a\,\overrightarrow{\Omega M}$, soit
$$\begin{cases} x' = ax \\ y' = ay + \dfrac{b}{1+a}\,(1-a). \end{cases}$$`, bareme: '0,25 pt' },
            { body: r`Pour $S_\Delta \circ h$ :
$$\begin{cases} x' = ax \\ y' = -\left(ay + \dfrac{b(1-a)}{1+a}\right) + \dfrac{2b}{1+a} = -ay + b. \end{cases}$$
L’écriture complexe est donc $z' = ax + i(b - ay) = a(x - iy) + ib = a\,\overline{z} + ib$. Ainsi $S_\Delta \circ h = F_{a,b}$ : $F_{a,b}$ est la composée de la symétrie orthogonale d’axe $(\Delta)$ : $y = \dfrac{b}{a+1}$ et de l’homothétie $h$ de centre $\Omega\!\left(\dfrac{ib}{1+a}\right)$ et de rapport $a$.`, bareme: '0,25 pt' },
            { ref: '3.', body: r`- Si $c = 1$ : $z' = z + id$, $G_{c,d}$ est la translation de vecteur $\vec{w}$ d’affixe $id$ (l’identité si $d = 0$).`, bareme: '0,25 pt' },
            { body: r`- Si $c \neq 1$ : $G_{c,d}$ est l’homothétie de centre $\Pi$ d’affixe $\dfrac{id}{1-c}$ et de rapport $c$.`, bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Partie B',
          items: [
            { ref: '1.a)', body: r`$u_2 = a\,\overline{u_1} + ib = a(a - ib) + ib$, donc $u_2 = a^2 + ib(1 - a)$.`, bareme: '0,25 pt' },
            { ref: '1.b)', body: r`Récurrence. Pour $n = 1$ : $a^1 + ib\left(\dfrac{1-(-a)^1}{1+a}\right) = a + ib = u_1$. Supposons $u_n = a^n + ib\,\dfrac{1-(-a)^n}{1+a}$. Comme $a$ et $b$ sont réels :
$$u_{n+1} = a\,\overline{u_n} + ib = a^{n+1} - iab\,\frac{1-(-a)^n}{1+a} + ib = a^{n+1} + ib\,\frac{(1+a) - a + a(-a)^n}{1+a} = a^{n+1} + ib\,\frac{1 - (-a)^{n+1}}{1+a}.$$
La formule est donc vraie pour tout $n \geq 1$.`, bareme: '0,75 pt' },
            { ref: '1.c) i.', body: r`$(D_1)$ passe par $\Omega\!\left(0, \dfrac{b}{1+a}\right)$ et $M_1(a, b)$ : son coefficient directeur est $\dfrac{b - \frac{b}{1+a}}{a} = \dfrac{b}{1+a}$, donc $(D_1) : y = \dfrac{b}{1+a}(x + 1)$. Un point $M'(x', y')$ est sur $(D_2)$ si et seulement s’il existe $M(x, y) \in (D_1)$ avec $x' = ax$ et $y' = -ay + b$, c’est-à-dire $x = \dfrac{x'}{a}$ et $y = \dfrac{b - y'}{a}$ ($a \neq 0$) :
$$\frac{b - y'}{a} = \frac{b}{1+a}\left(\frac{x'}{a} + 1\right) \iff y' = \frac{b}{1+a}\,(1 - x').$$
Donc $(D_2) : y = \dfrac{b}{1+a}(1 - x)$.`, bareme: '0,25 pt' },
            { ref: 'ii.', body: r`Soit $(D_3)$ l’image de $(D_2)$ par $F_{a,b}$. Le même calcul avec $y = \dfrac{b}{1+a}(1 - x)$ donne
$$\frac{b - y'}{a} = \frac{b}{1+a}\left(1 - \frac{x'}{a}\right) \iff y' = \frac{b}{1+a}\,(1 + x').$$
Donc $(D_3) : y = \dfrac{b}{1+a}(x + 1)$, soit $(D_3) = (D_1)$.`, bareme: '0,25 pt' },
            { ref: 'iii.', body: r`Soit $n \in \mathbb{N}^*$. Les coordonnées de $M_{2n}$ sont $\left(a^{2n},\ b\,\dfrac{1 - a^{2n}}{1+a}\right)$ car $(-a)^{2n} = a^{2n}$, et
$$\frac{b}{1+a}\left(1 - a^{2n}\right) = b\,\frac{1 - a^{2n}}{1+a} :$$
$M_{2n}$ appartient à $(D_2)$.`, bareme: '0,25 pt' },
            { body: r`Les coordonnées de $M_{2n+1}$ sont $\left(a^{2n+1},\ b\,\dfrac{1 + a^{2n+1}}{1+a}\right)$ car $(-a)^{2n+1} = -a^{2n+1}$, et
$$\frac{b}{1+a}\left(a^{2n+1} + 1\right) = b\,\frac{1 + a^{2n+1}}{1+a} :$$
$M_{2n+1}$ appartient à $(D_1)$.`, bareme: '0,25 pt' },
            { ref: '2.a)', body: r`$G_{c,d} : \begin{cases} x' = cx \\ y' = d + cy \end{cases}$ et $v_2 = c\,v_1 + id = c(c + id) + id$, donc $v_2 = c^2 + id(1 + c)$.`, bareme: '0,25 pt' },
            { ref: '2.b)', body: r`Récurrence. Pour $n = 1$ : $c + id\cdot\dfrac{c-1}{c-1} = c + id = v_1$. Supposons $v_n = c^n + id\,\dfrac{c^n - 1}{c-1}$. Alors
$$v_{n+1} = c\,v_n + id = c^{n+1} + id\left(\frac{c^{n+1} - c}{c-1} + 1\right) = c^{n+1} + id\,\frac{c^{n+1} - 1}{c-1}.$$`, bareme: '0,5 pt' },
            { ref: '2.c)', body: r`$B\!\left(0, \dfrac{d}{1-c}\right)$ et $N_1(c, d)$ : la droite $(\Delta)$ a pour coefficient directeur $\dfrac{d - \frac{d}{1-c}}{c} = -\dfrac{d}{1-c}$, donc $(\Delta) : y = \dfrac{d}{1-c}(1 - x)$. Le point $N_n$ a pour coordonnées $\left(c^n,\ d\,\dfrac{c^n - 1}{c - 1}\right)$ et
$$\frac{d}{1-c}\left(1 - c^n\right) = d\,\frac{c^n - 1}{c - 1} :$$
les coordonnées de $N_n$ vérifient l’équation de $(\Delta)$.`, bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Partie C',
          items: [
            { ref: '1.a)', body: r`$\Phi_1$ est dérivable sur $\mathbb{R}^*$ et
$$\Phi_1'(x) = e^{\frac{1}{x}} + x\left(-\frac{1}{x^2}\right)e^{\frac{1}{x}} = \left(1 - \frac{1}{x}\right)e^{\frac{1}{x}} = \frac{x-1}{x}\,e^{\frac{1}{x}}.$$
$\Phi_1'(x) \geq 0$ sur $]-\infty\,;0[ \,\cup\, [1\,;+\infty[$ : $\Phi_1$ est croissante sur $]-\infty\,;0[$ et sur $[1\,;+\infty[$. $\Phi_1'(x) \leq 0$ sur $]0\,;1]$ : $\Phi_1$ est **décroissante** sur $]0\,;1]$.`, bareme: '0,25 pt + 0,25 pt' },
            { body: r`Limites : $\displaystyle\lim_{x \to -\infty}\Phi_1(x) = -\infty$ ; $\displaystyle\lim_{x \to 0^-}\Phi_1(x) = -2$ ; $\displaystyle\lim_{x \to 0^+}\Phi_1(x) = +\infty$ ; $\displaystyle\lim_{x \to +\infty}\Phi_1(x) = +\infty$ ; et $\Phi_1(1) = e - 2$.`, bareme: '0,25 pt' }
          ],
          table: {
            headers: ['$x$', '$-\\infty$', '', '$0$', '', '$1$', '', '$+\\infty$'],
            rows: [
              ['$\\Phi_1\'(x)$', '', '$+$', '', '$-$', '$0$', '$+$', ''],
              ['$\\Phi_1(x)$', '$-\\infty$', '$\\nearrow$', '$-2$ \\| $+\\infty$', '$\\searrow$', '$e-2$', '$\\nearrow$', '$+\\infty$']
            ]
          }
        },
        {
          items: [
            { ref: '1.b)', body: r`$\Phi_1(x) - (x - 1) = x\left(e^{\frac{1}{x}} - 1\right) - 1$. En posant $t = \dfrac{1}{x}$ : $\dfrac{e^t - 1}{t} - 1 \to 1 - 1 = 0$ quand $t \to 0$. Donc la droite d’équation $y = x - 1$ est asymptote à $\mathcal{C}_1$ en $-\infty$ et en $+\infty$.`, bareme: '0,25 pt' },
            { ref: '1.c)', body: r`$\displaystyle\lim_{x \to 0^+}\Phi_1(x) = +\infty$ : la droite d’équation $x = 0$ est asymptote verticale à $\mathcal{C}_1$ (à droite). $\displaystyle\lim_{x \to 0^-}\Phi_1'(x) = 0$ : $\mathcal{C}_1$ admet au point $(0, -2)$ une demi-tangente horizontale. (Le tracé du corrigé officiel n’est pas reproduit dans ce pilote.)`, bareme: '0,5 pt' },
            { ref: '2.a)', body: r`$G_{2,1} : z' = 2z + i$ est l’homothétie de rapport $2$ et de centre le point d’affixe $-i$ ; $G_{2,1} : \begin{cases} x' = 2x \\ y' = 1 + 2y. \end{cases}$ Récurrence : pour $n = 1$, $\Phi_1(x) = x\,e^{\frac{1}{x}} - 2^{0} - 1$. Si $\Phi_n(x) = x\,e^{\frac{2^{n-1}}{x}} - 2^{n-1} - 1$, alors $\mathcal{C}_{n+1} = G_{2,1}(\mathcal{C}_n)$ : un point $(x', y')$ est sur $\mathcal{C}_{n+1}$ si $x = \dfrac{x'}{2}$ et $y = \dfrac{y' - 1}{2} = \Phi_n\!\left(\dfrac{x'}{2}\right)$, d’où
$$y' = 1 + 2\left(\frac{x'}{2}\,e^{\frac{2^{n-1}\times 2}{x'}} - 2^{n-1} - 1\right) = x'\,e^{\frac{2^n}{x'}} - 2^n - 1 = \Phi_{n+1}(x').$$`, bareme: '0,75 pt' },
            { ref: '2.b)', body: r`$\Phi_n(x) - (x - 1) = x\left(e^{\frac{2^{n-1}}{x}} - 1\right) - 2^{n-1}$. En posant $t = \dfrac{2^{n-1}}{x}$ : $2^{n-1}\,\dfrac{e^t - 1}{t} - 2^{n-1} \to 2^{n-1} - 2^{n-1} = 0$ quand $t \to 0$. Toutes les courbes $\mathcal{C}_n$ ont donc pour asymptote la droite d’équation $y = x - 1$.`, bareme: '0,5 pt' },
            { ref: '2.c) i)', body: r`$\Phi_n$ est dérivable sur $\mathbb{R}^*$ et $\Phi_n'(x) = \left(1 - \dfrac{2^{n-1}}{x}\right)e^{\frac{2^{n-1}}{x}}$. Alors $\Phi_n'(x) = 0 \iff x = 2^{n-1}$ et $\Phi_n(2^{n-1}) = 2^{n-1}e - 2^{n-1} - 1 = 2^{n-1}(e-1) - 1$. Il y a un unique point $S_n\big(2^{n-1}\,;\ 2^{n-1}(e-1) - 1\big)$.`, bareme: '0,25 pt' },
            { ref: 'ii)', body: r`$\overrightarrow{BS_n}\big(2^{n-1},\ 2^{n-1}(e-1)\big)$ et $\overrightarrow{BS_{n+1}}\big(2^{n},\ 2^{n}(e-1)\big)$ :
$$\det\!\big(\overrightarrow{BS_n}, \overrightarrow{BS_{n+1}}\big) = \begin{vmatrix} 2^{n-1} & 2^{n} \\ 2^{n-1}(e-1) & 2^{n}(e-1) \end{vmatrix} = 0.$$
Les points $B$, $S_n$ et $S_{n+1}$ sont alignés.`, bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Partie D',
          items: [
            { ref: '1.a)', body: r`$h_1(x) = x - 1 + \dfrac{e-2}{x}$ est dérivable sur $\mathbb{R}^*$ et $h_1'(x) = 1 - \dfrac{e-2}{x^2} = \dfrac{x^2 - (e-2)}{x^2}$, avec $e - 2 > 0$. $h_1$ est croissante sur $\left]-\infty\,;-\sqrt{e-2}\,\right]$ et sur $\left[\sqrt{e-2}\,;+\infty\right[$, décroissante sur $\left[-\sqrt{e-2}\,;0\right[$ et sur $\left]0\,;\sqrt{e-2}\,\right]$. De plus $h_1\!\left(\pm\sqrt{e-2}\right) = -1 \pm 2\sqrt{e-2}$.`, bareme: '0,5 pt' }
          ],
          table: {
            headers: ['$x$', '$-\\infty$', '', '$-\\sqrt{e-2}$', '', '$0$', '', '$\\sqrt{e-2}$', '', '$+\\infty$'],
            rows: [
              ['$h_1\'(x)$', '', '$+$', '$0$', '$-$', '', '$-$', '$0$', '$+$', ''],
              ['$h_1(x)$', '$-\\infty$', '$\\nearrow$', '$-1-2\\sqrt{e-2}$', '$\\searrow$', '$-\\infty$ \\| $+\\infty$', '$\\searrow$', '$-1+2\\sqrt{e-2}$', '$\\nearrow$', '$+\\infty$']
            ]
          }
        },
        {
          items: [
            { ref: '1.b)', body: r`Courbe $\mathcal{H}_1$ : asymptotes $x = 0$ et $y = x - 1$. (Le tracé du corrigé officiel n’est pas reproduit dans ce pilote.)`, bareme: '0,5 pt' },
            { ref: '1.c)', body: r`$$\mathcal{V} = \int_1^2 \pi\,\big(h_1(x)\big)^2\,dx \times uv, \qquad \big(h_1(x)\big)^2 = (x-1)^2 + 2(e-2)\,\frac{x-1}{x} + \frac{(e-2)^2}{x^2}.$$
Une primitive de $(h_1)^2$ sur $[1\,;2]$ est $K(x) = \dfrac{(x-1)^3}{3} + 2(e-2)(x - \ln x) - \dfrac{(e-2)^2}{x}$. Donc $\mathcal{V} = \pi\big(K(2) - K(1)\big)\times uv$ avec
$$K(2) = \frac{1}{3} + 2(e-2)(2 - \ln 2) - \frac{(e-2)^2}{2}, \qquad K(1) = 2(e-2) - (e-2)^2,$$
$$K(2) - K(1) = \frac{1}{3} + 2(e-2)(1 - \ln 2) + \frac{(e-2)^2}{2} = \frac{e^2}{2} - \frac{5}{3} + (4 - 2e)\ln 2.$$
Finalement
$$\mathcal{V} = \pi\left(\frac{e^2}{2} - \frac{5}{3} + (4 - 2e)\ln 2\right) \times uv \approx 3{,}24\ uv.$$`, bareme: '0,5 pt' },
            { ref: '2.', body: r`$h_n(x) = x - 1 + 4^{n-1}\,\dfrac{e-2}{x}$. Un point $(x', y')$ est sur $G_{2,1}(\mathcal{H}_n)$ si $x = \dfrac{x'}{2}$ et $y' = 1 + 2h_n\!\left(\dfrac{x'}{2}\right)$ :
$$y' = 1 + 2\left(\frac{x'}{2} - 1 + 4^{n-1}\,\frac{2(e-2)}{x'}\right) = x' - 1 + 4^{n}\,\frac{e-2}{x'} = h_{n+1}(x').$$
Donc $\mathcal{H}_{n+1} = G_{2,1}(\mathcal{H}_n)$.`, bareme: '0,5 pt' },
            { ref: '3.', body: r`Sur $[2^{n-1}\,;2^n]$, $h_n(x) - (x-1) = 4^{n-1}\,\dfrac{e-2}{x} > 0$, donc
$$\mathcal{A}_n = \int_{2^{n-1}}^{2^n} \big(h_n(x) - (x-1)\big)\,dx = 4^{n-1}(e-2)\int_{2^{n-1}}^{2^n}\frac{dx}{x} = 4^{n-1}(e-2)\big(n\ln 2 - (n-1)\ln 2\big) = 4^{n-1}(e-2)\ln 2.$$
Alors $\mathcal{A}_{n+1} = 4^{n}(e-2)\ln 2 = 4\,\mathcal{A}_n$ : $(\mathcal{A}_n)_{n \geq 1}$ est une suite géométrique de raison $4$ et de premier terme $\mathcal{A}_1 = (e-2)\ln 2$ (en unités d’aire).`, bareme: '0,5 pt' }
          ]
        }
      ],
      erratum: r`le corrigé officiel comporte des coquilles corrigées ici : (1) en C.1.a), « croissante sur $]0\,;1]$ » doit se lire « décroissante » ; (2) en D.1.c), la primitive de $\frac{(e-2)^2}{x^2}$ est $-\frac{(e-2)^2}{x}$ (le carré manque) et le volume publié, négatif, est faux ; (3) en D.3, l’aire vaut $4^{n-1}(e-2)\ln 2$ et non $4^{n-1}(e-1)\ln 2$ car $h_n(x)-(x-1)=4^{n-1}\frac{e-2}{x}$ ; (4) en A.1.b), le cas $a=-1$, $b\neq 0$ donne l’ensemble vide (le résultat est omis dans le corrigé).`
    }
  ]
};
