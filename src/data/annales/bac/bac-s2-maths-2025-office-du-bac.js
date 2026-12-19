/**
 * BAC 2025, Mathématiques S2-S2A-S4-S5, 1er groupe (Office du Baccalauréat, code 2025GS26NA0132).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2025/epreuve__Epreuve-Maths-S2-1erGr__2025-07_EPREUVE-MATHS-S2S2AS4S5-2025.pdf
 *   scripts/pdfs/officedubac/2025/corrige__Corrige-Maths-S2-1erGr__2025-07_CORRIGES2_12025.pdf
 * Les tracés (courbes, cercles, similitude) du corrigé ne sont pas reproduits.
 */
const r = String.raw;

export const BAC_S2_MATHS_2025_OFFICE = {
  id: 'bac-s2-maths-2025-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S2 · S2A · S4 · S5',
  seriesCodes: ['S2'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2025 — Mathématiques S2-S2A-S4-S5 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 5,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session 2025, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète : Exercice 1 (nombres complexes et similitude), Exercice 2 (probabilités, téléphones défectueux) et Problème (fonction avec logarithme et exponentielle, bijection, aire).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2025',
    groupe: 'Épreuve du 1er groupe',
    code: '2025GS26NA0132',
    duree: '4 heures',
    series: 'S2 – S2A – S4 – S5',
    coef: 'Coef. 5',
    discipline: 'M A T H É M A T I Q U E S',
    notice:
      'Les calculatrices électroniques non imprimantes avec entrée unique par clavier sont autorisées. Les calculatrices permettant d’afficher des formulaires ou des tracés de courbe sont interdites. Leur utilisation sera considérée comme une fraude.'
  },
  exercises: [
    {
      id: 'bac-s2-m25o-ex1',
      title: 'EXERCICE 1',
      pointsLabel: '05,5 points',
      parts: [
        {
          title: 'PARTIE A',
          points: '01 point',
          statement: r`Soient $z_1$ et $z_2$ deux nombres complexes non nuls.`,
          questions: [
            { num: '', text: r`Rappeler les propriétés de $\left|\dfrac{z_1}{z_2}\right|$, $\arg\left(\dfrac{z_1}{z_2}\right)$, $|z_1 z_2|$ et $\arg(z_1 z_2)$.`, bareme: '01 point' }
          ]
        },
        {
          title: 'PARTIE B',
          points: '04,5 points',
          statement: r`On considère le polynôme complexe $P(z) = z^3 + (4-5i)z^2 - (5+12i)z - 8 + i$.`,
          questions: [
            { num: '1.', text: r`Montrer que $P$ admet une racine imaginaire pure $\beta$ que l’on déterminera.`, bareme: '0,5 point' },
            {
              num: '2.',
              text: r`On pose $P(z) = (z - i)\,g(z)$.`,
              subs: [
                { num: 'a)', text: r`Déterminer le polynôme $g$.`, bareme: '0,5 point' },
                { num: 'b)', text: r`En déduire la factorisation de $P(z)$ en produit de facteurs du premier degré.`, bareme: '0,5 point' }
              ]
            },
            {
              num: '3.',
              text: r`Dans le plan complexe rapporté à un repère orthonormé direct, on considère les points $A(-1+2i)$, $B(-3+2i)$ et $C(i)$. On pose $z = \dfrac{z_C - z_A}{z_B - z_A}$.`,
              subs: [
                { num: 'a)', text: r`Placer les points $A$, $B$ et $C$.`, bareme: '0,25 point' },
                { num: 'b)', text: r`Déterminer le module et un argument de $z$, puis une mesure de l’angle $(\overrightarrow{AB}, \overrightarrow{AC})$.`, bareme: '0,75 point' }
              ]
            },
            {
              num: '4.',
              text: r`Soit $S$ la similitude plane directe de centre $A$ qui transforme $B$ en $C$.`,
              subs: [
                { num: 'a)', text: r`Donner l’écriture complexe puis l’expression analytique de $S$.`, bareme: '0,5 point' },
                { num: 'b)', text: r`Déterminer les éléments caractéristiques de $S$.`, bareme: '0,5 point' },
                { num: 'c)', text: r`Déterminer l’image par $S$ du cercle $(C)$ d’équation $(x+3)^2 + (y-2)^2 = 4$.`, bareme: '0,5 point' },
                { num: 'd)', text: r`Tracer $(C)$ et son image $(C')$.`, bareme: '0,5 point' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Partie A',
          items: [
            { body: r`$$\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}, \qquad \arg\left(\frac{z_1}{z_2}\right) = \arg z_1 - \arg z_2 \;[2\pi],$$
$$|z_1 z_2| = |z_1|\,|z_2|, \qquad \arg(z_1 z_2) = \arg z_1 + \arg z_2 \;[2\pi].$$`, bareme: '01 pt' }
          ]
        },
        {
          label: 'Partie B',
          items: [
            { ref: '1.', body: r`Soit $\beta = bi$ avec $b \in \mathbb{R}$. $P(bi) = 0$ équivaut à
$$(-4b^2 + 12b - 8) + i\,(-b^3 + 5b^2 - 5b + 1) = 0.$$
La partie réelle s’annule pour $b^2 - 3b + 2 = 0$, soit $b = 1$ ou $b = 2$. Pour $b = 1$ la partie imaginaire vaut $-1 + 5 - 5 + 1 = 0$ ; pour $b = 2$ elle vaut $3 \neq 0$. Donc $\beta = i$.`, bareme: '0,5 pt' },
            { ref: '2.a)', body: r`Par la méthode de Horner (division par $z - i$) on obtient
$$g(z) = z^2 + (4-4i)z - 1 - 8i.$$`, bareme: '0,5 pt' },
            { ref: '2.b)', body: r`Le discriminant réduit de $g$ est $\Delta' = (2-2i)^2 + 1 + 8i = -8i + 1 + 8i = 1$. Les racines sont $-2+2i \pm 1$, soit $-1+2i$ et $-3+2i$. D’où
$$P(z) = (z - i)(z + 3 - 2i)(z + 1 - 2i).$$`, bareme: '0,5 pt' },
            { ref: '3.a)', body: r`On place $A(-1 ; 2)$, $B(-3 ; 2)$ et $C(0 ; 1)$ (figure non reproduite).`, bareme: '0,25 pt' },
            { ref: '3.b)', body: r`$$z = \frac{i - (-1+2i)}{-3+2i - (-1+2i)} = \frac{1 - i}{-2} = -\frac{1}{2} + \frac{1}{2}i.$$
Donc $|z| = \dfrac{\sqrt{2}}{2}$ et $\arg z = \dfrac{3\pi}{4}\;[2\pi]$. Comme $z = \dfrac{z_C - z_A}{z_B - z_A}$, on a $(\overrightarrow{AB}, \overrightarrow{AC}) = \dfrac{3\pi}{4}\;[2\pi]$.`, bareme: '0,75 pt' },
            { ref: '4.a)', body: r`$S$ a pour écriture complexe $z' = a z + b$ avec $a = \dfrac{z_C - z_A}{z_B - z_A} = -\dfrac12 + \dfrac12 i$ et, $A$ étant invariant, $b = z_A(1-a)$ :
$$z' = \left(-\frac12 + \frac12 i\right)z + \left(-\frac12 + \frac72 i\right).$$
En posant $z = x + iy$ et $z' = x' + iy'$ :
$$\begin{cases} x' = -\dfrac{x}{2} - \dfrac{y}{2} - \dfrac12 \\[2mm] y' = \dfrac{x}{2} - \dfrac{y}{2} + \dfrac72 \end{cases}$$`, bareme: '0,5 pt' },
            { ref: '4.b)', body: r`$S$ est la similitude directe de centre $A$, de rapport $k = |a| = \dfrac{\sqrt{2}}{2}$ et d’angle $\theta = \arg a = \dfrac{3\pi}{4}$.`, bareme: '0,5 pt' },
            { ref: '4.c)', body: r`$(C)$ est le cercle de centre $\Omega(-3 ; 2)$ (c’est-à-dire $B$) et de rayon $2$. Son image est le cercle de centre $S(B) = C(0 ; 1)$ et de rayon $k \times 2 = \sqrt{2}$ :
$$(C') : \; x^2 + (y-1)^2 = 2.$$`, bareme: '0,5 pt' },
            { ref: '4.d)', body: r`Tracé de $(C)$ et de $(C')$ (figure non reproduite).`, bareme: '0,5 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s2-m25o-ex2',
      title: 'EXERCICE 2',
      pointsLabel: '06 points',
      introBlock: r`Une usine fabrique des téléphones portables. Chaque téléphone a une probabilité $\dfrac{2}{100}$ d’être défectueux, indépendamment des autres. Chaque téléphone est vendu $45\,000$ FCFA. Dans cet exercice, les résultats sont arrondis à $10^{-1}$ par excès.`,
      questions: [
        { num: '1.', text: r`On prélève $n$ téléphones. Déterminer le plus petit entier $n$ pour que la probabilité d’obtenir au moins un téléphone défectueux soit supérieure ou égale à $0{,}999$.`, bareme: '03 points' },
        { num: '2.', text: r`Le coût de fabrication de l’ensemble des téléphones prélevés est de $11\,970\,000$ FCFA. Les téléphones défectueux ne sont pas vendus. Quel est le bénéfice de l’usine ?`, bareme: '03 points' }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '1.', body: r`La probabilité qu’aucun des $n$ téléphones ne soit défectueux est $\left(\dfrac{49}{50}\right)^n$. On veut $1 - \left(\dfrac{49}{50}\right)^n \geq 0{,}999$, c’est-à-dire $\left(\dfrac{49}{50}\right)^n \leq 0{,}001$ :
$$n \ln\frac{49}{50} \leq \ln 0{,}001 \iff n \geq \frac{\ln 0{,}001}{\ln\frac{49}{50}} \approx 341{,}9.$$
Le plus petit entier convenable est $n = 342$.`, bareme: '03 pts' },
            { ref: '2.', body: r`Sur $342$ téléphones, le nombre moyen de téléphones défectueux est $342 \times 0{,}02 = 6{,}84$, soit $7$ téléphones. Il reste $342 - 7 = 335$ téléphones vendables. Les recettes sont
$$335 \times 45\,000 = 15\,075\,000 \text{ FCFA}.$$
Le bénéfice est $15\,075\,000 - 11\,970\,000 = 3\,105\,000$ FCFA.`, bareme: '03 pts' }
          ]
        }
      ],
      erratum: r`le corrigé officiel écrit « $3.105.00$ FCFA » : il faut lire $3\,105\,000$ FCFA. Ses en-têtes attribuent $05$ points à cet exercice alors que l’énoncé le note $06$ points ($3 + 3$) ; le total de l’épreuve ($5{,}5 + 6 + 8{,}5$) fait bien $20$ points.`
    },
    {
      id: 'bac-s2-m25o-pb',
      title: 'PROBLÈME',
      pointsLabel: '08,5 points',
      introBlock: r`On considère la fonction $g$ définie sur $[1 ; +\infty[$ par $g(x) = 1 - x\ln x$.`,
      parts: [
        {
          title: 'PARTIE A',
          points: '02 points',
          statement: '',
          questions: [
            { num: '1.', text: r`Montrer que, pour tout $x \geq 1$, $g'(x) < 0$.`, bareme: '0,25 point' },
            { num: '2.', text: r`Dresser le tableau de variation de $g$.`, bareme: '0,5 point' },
            { num: '3.', text: r`Montrer que $g$ réalise une bijection de $[1 ; +\infty[$ vers un intervalle à préciser.`, bareme: '0,5 point' },
            { num: '4.', text: r`En déduire que l’équation $g(x) = 0$ admet une solution unique $\alpha$ dans $[1 ; +\infty[$.`, bareme: '0,25 point' },
            { num: '5.', text: r`Montrer que $1{,}7 < \alpha < 1{,}8$.`, bareme: '0,25 point' },
            { num: '6.', text: r`Étudier le signe de $g$ sur $[1 ; +\infty[$.`, bareme: '0,25 point' }
          ]
        },
        {
          title: 'PARTIE B',
          points: '05,75 points',
          statement: r`On considère la fonction $f$ définie par $f(x) = (-x+1)\ln(-x+1)$ si $x < 1$ et $f(x) = e^{-x+1}\ln x$ si $x \geq 1$. On note $(C_f)$ sa courbe représentative dans un repère orthonormé (unité : $2$ cm).`,
          questions: [
            {
              num: '1.',
              text: '',
              subs: [
                { num: 'a)', text: r`Montrer que l’ensemble de définition de $f$ est $D_f = \mathbb{R}$.`, bareme: '0,5 point' },
                { num: 'b)', text: r`Rappeler les limites usuelles nécessaires à l’étude des limites de $f$.`, bareme: '01 point' },
                { num: 'c)', text: r`Calculer les limites de $f$ en $-\infty$ et en $+\infty$.`, bareme: '0,75 point' },
                { num: 'd)', text: r`Étudier la branche infinie de $(C_f)$ en $-\infty$.`, bareme: '0,25 point' }
              ]
            },
            {
              num: '2.',
              text: '',
              subs: [
                { num: 'a)', text: r`Étudier la continuité de $f$ en $1$.`, bareme: '0,5 point' },
                { num: 'b)', text: r`Étudier la dérivabilité de $f$ en $1$ et interpréter graphiquement.`, bareme: '0,5 point' }
              ]
            },
            {
              num: '3.',
              text: '',
              subs: [
                { num: 'a)', text: r`Calculer $f'(x)$ pour $x < 1$ et étudier son signe.`, bareme: '0,5 point' },
                { num: 'b)', text: r`Montrer que, pour $x > 1$, $f'(x) = \dfrac{g(x)\,e^{-x+1}}{x}$ puis étudier son signe.`, bareme: '0,5 point' }
              ]
            },
            { num: '4.', text: r`Dresser le tableau de variation de $f$.`, bareme: '0,5 point' },
            { num: '5.', text: r`Tracer $(C_f)$.`, bareme: '0,75 point' }
          ]
        },
        {
          title: 'PARTIE C',
          points: '00,75 point',
          statement: r`Soit $h$ la restriction de $f$ à l’intervalle $[\alpha ; +\infty[$.`,
          questions: [
            {
              num: '1.',
              text: '',
              subs: [
                { num: 'a)', text: r`Montrer que $h$ admet une bijection réciproque $h^{-1}$.`, bareme: '0,25 point' },
                { num: 'b)', text: r`Préciser l’ensemble de définition de $h^{-1}$ et tracer sa courbe.`, bareme: '0,25 point' }
              ]
            },
            { num: '2.', text: r`Calculer, en $\text{cm}^2$, l’aire $A$ du domaine plan limité par $(C_f)$, l’axe des abscisses, la droite d’équation $x = -1$ et l’axe des ordonnées.`, bareme: '0,25 point' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Partie A',
          items: [
            { ref: '1.', body: r`$g'(x) = -\ln x - 1$. Pour $x \geq 1$, $\ln x \geq 0$ donc $g'(x) \leq -1 < 0$.`, bareme: '0,25 pt' },
            { ref: '2.', body: r`$g(1) = 1$ et $\displaystyle\lim_{x \to +\infty} g(x) = -\infty$. $g$ est strictement décroissante.`, bareme: '0,5 pt' },
            { ref: '3.', body: r`$g$ est continue et strictement décroissante sur $[1 ; +\infty[$ : elle réalise une bijection de $[1 ; +\infty[$ sur $]-\infty ; 1]$.`, bareme: '0,5 pt' },
            { ref: '4.', body: r`$0 \in\, ]-\infty ; 1]$ : l’équation $g(x) = 0$ admet donc une unique solution $\alpha$.`, bareme: '0,25 pt' },
            { ref: '5.', body: r`$g(1{,}7) \approx 0{,}1 > 0$ et $g(1{,}8) \approx -0{,}06 < 0$ ; $g$ est strictement décroissante, donc $1{,}7 < \alpha < 1{,}8$.`, bareme: '0,25 pt' },
            { ref: '6.', body: r`$g(x) > 0$ sur $[1 ; \alpha[$, $g(\alpha) = 0$ et $g(x) < 0$ sur $]\alpha ; +\infty[$.`, bareme: '0,25 pt' }
          ],
          table: {
            headers: ['x', '1', '+∞'],
            rows: [
              ['g(x)', '1 (décroissante)', '−∞']
            ]
          }
        },
        {
          label: 'Partie B',
          items: [
            { ref: '1.a)', body: r`Pour $x < 1$, $-x + 1 > 0$ donc $\ln(-x+1)$ existe ; pour $x \geq 1$, $\ln x$ existe. Donc $D_f = \mathbb{R}$.`, bareme: '0,5 pt' },
            { ref: '1.b)', body: r`$\displaystyle\lim_{t \to 0^+} t\ln t = 0$ ; $\displaystyle\lim_{t \to +\infty} \frac{\ln t}{t} = 0$ ; $\displaystyle\lim_{t \to +\infty} \frac{e^t}{t} = +\infty$ ; $\displaystyle\lim_{t \to +\infty} t\,e^{-t} = 0$.`, bareme: '01 pt' },
            { ref: '1.c)', body: r`En $-\infty$ : $-x + 1 \to +\infty$ donc $f(x) = (-x+1)\ln(-x+1) \to +\infty$. En $+\infty$ : $f(x) = e^{-x+1}\ln x = \dfrac{e}{e^{x}}\ln x = e \times \dfrac{\ln x}{x} \times \dfrac{x}{e^x} \to 0$. La droite $y = 0$ est asymptote à $(C_f)$ en $+\infty$.`, bareme: '0,75 pt' },
            { ref: '1.d)', body: r`$\dfrac{f(x)}{x} = \dfrac{(-x+1)\ln(-x+1)}{x} \to +\infty$ quand $x \to -\infty$ : $(C_f)$ admet en $-\infty$ une branche parabolique de direction l’axe $(Oy)$.`, bareme: '0,25 pt' },
            { ref: '2.a)', body: r`$f(1) = e^0\ln 1 = 0$. À droite : $\displaystyle\lim_{x \to 1^+} e^{-x+1}\ln x = 0$. À gauche : $\displaystyle\lim_{x \to 1^-} (-x+1)\ln(-x+1) = 0$. Donc $f$ est continue en $1$.`, bareme: '0,5 pt' },
            { ref: '2.b)', body: r`À gauche : $\dfrac{f(x) - f(1)}{x - 1} = -\ln(-x+1) \to +\infty$. À droite : $\dfrac{e^{-x+1}\ln x}{x-1} \to 1$ car $\dfrac{\ln x}{x-1} \to 1$. $f$ n’est pas dérivable en $1$ : $(C_f)$ admet au point d’abscisse $1$ une demi-tangente verticale à gauche et une demi-tangente de pente $1$ à droite.`, bareme: '0,5 pt' },
            { ref: '3.a)', body: r`Pour $x < 1$ : $f'(x) = -\ln(-x+1) - 1$. $f'(x) = 0 \iff -x + 1 = e^{-1} \iff x = 1 - e^{-1}$. $f'(x) > 0$ pour $x \in\, ]1 - e^{-1} ; 1[$ et $f'(x) < 0$ pour $x < 1 - e^{-1}$.`, bareme: '0,5 pt' },
            { ref: '3.b)', body: r`Pour $x > 1$ : $f'(x) = -e^{-x+1}\ln x + \dfrac{e^{-x+1}}{x} = \dfrac{e^{-x+1}\,(1 - x\ln x)}{x} = \dfrac{g(x)\,e^{-x+1}}{x}$. Le signe de $f'$ est celui de $g$ : $f'>0$ sur $]1 ; \alpha[$ et $f'<0$ sur $]\alpha ; +\infty[$.`, bareme: '0,5 pt' },
            { ref: '4.', body: r`Le minimum sur $]-\infty ; 1[$ est $f(1 - e^{-1}) = -e^{-1}$. Le maximum est $f(\alpha) = e^{1-\alpha}\ln\alpha = \dfrac{e^{1-\alpha}}{\alpha}\approx 0{,}26$ (car $\alpha\ln\alpha = 1$).`, bareme: '0,5 pt' },
            { ref: '5.', body: r`Quelques valeurs : $f(-1) = 2\ln 2 \approx 1{,}39$ ; $f(-2) = 3\ln 3 \approx 3{,}30$ ; $f(1{,}75) \approx 0{,}26$. Tracé de $(C_f)$ non reproduit.`, bareme: '0,75 pt' }
          ],
          table: {
            headers: ['x', '−∞', '1 − e⁻¹', '1', 'α', '+∞'],
            rows: [
              ['signe de f′(x)', '−', '0 +', '||  +', '0 −', '−'],
              ['f(x)', '+∞ (décroît)', '−e⁻¹', '0 (croît)', 'f(α) ≈ 0,26', '0 (décroît)']
            ]
          }
        },
        {
          label: 'Partie C',
          items: [
            { ref: '1.a)', body: r`$h$ est continue et strictement décroissante sur $[\alpha ; +\infty[$ : elle réalise une bijection de $[\alpha ; +\infty[$ sur $]0 ; f(\alpha)]$, donc $h^{-1}$ existe.`, bareme: '0,25 pt' },
            { ref: '1.b)', body: r`$h^{-1}$ est définie sur $]0 ; f(\alpha)]$. Sa courbe est symétrique de celle de $h$ par rapport à la première bissectrice (tracé non reproduit).`, bareme: '0,25 pt' },
            { ref: '2.', body: r`Sur $[-1 ; 0]$, $f(x) = (-x+1)\ln(-x+1) \geq 0$. Une intégration par parties (avec $u = \ln(1-x)$ et $v' = 1-x$) donne
$$\int_{-1}^{0}(1-x)\ln(1-x)\,dx = 2\ln 2 - \frac34.$$
Une unité valant $2$ cm, une unité d’aire vaut $4\ \text{cm}^2$ :
$$A = 4\left(2\ln 2 - \frac34\right) = (8\ln 2 - 3)\ \text{cm}^2 \approx 2{,}5\ \text{cm}^2.$$`, bareme: '0,25 pt' }
          ]
        }
      ],
      erratum: r`le corrigé officiel formule la question A.5 « Montrons que l’équation $1{,}7 < \alpha < 1{,}8$ » : il faut comprendre « montrons que $1{,}7 < \alpha < 1{,}8$ ». L’aire est bien $(8\ln 2 - 3)\ \text{cm}^2$ ; l’écriture « $-3 + 8\ln 2$ » du corrigé comporte une parenthèse mal placée.`
    }
  ]
};
