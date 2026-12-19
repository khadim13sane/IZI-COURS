/**
 * BAC 2026, Mathématiques S1-S1A-S3, 1er groupe, session normale (Office du Baccalauréat, code épreuve 2026GS21NA0124).
 * Transcription de l'épreuve et de l'esquisse de corrigé officielles :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-Maths-S1-1erGr__2026-07_MATHS-S1-1ER-GR-26.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Corr-Maths-S1-1erGr__2026-07_Esquisse_Corrige_S1_2026.pdf
 * Concordance : l'esquisse de corrigé ne porte pas le code de l'épreuve (en-tête « 2026 A 26 N°1 »), mais les énoncés de l'exercice 1,
 * de l'exercice 2 et du problème, la série (S1-S1A-S3), la durée, le coefficient et la session sont identiques mot pour mot.
 * Le corrigé nomme les parties du problème A, B, C (2,5 / 4,5 / 3,25 points) là où l'épreuve les nomme I, II, III (2,75 / 3,75 / 3,5 points) :
 * la transcription suit les intitulés et les barèmes de l'épreuve ; les barèmes par question du corrigé sont repris lorsqu'ils sont lisibles.
 * Les tracés (hyperbole, courbe de f1) ne sont pas reproduits.
 */
const r = String.raw;

export const BAC_S1_MATHS_2026_OFFICE = {
  id: 'bac-s1-maths-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S1 · S1A · S3',
  seriesCodes: ['S1'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Esquisse de corrigé officielle',
  title: 'BAC 2026 — Mathématiques S1-S1A-S3 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 8,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et esquisse de corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète : Exercice 1 (arithmétique : nombres de Mersenne, petit théorème de Fermat, congruences et codage), Exercice 2 (probabilités et transformations du plan complexe, hyperbole) et Problème (famille de fonctions de la forme (2+x)^n e^(-x) divisée par n!, suites et intégrales).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GS21NA0124',
    duree: '4 heures',
    series: 'S1 – S1A – S3',
    coef: 'Coef. 8',
    discipline: 'M A T H É M A T I Q U E S',
    notice:
      'Les calculatrices électroniques non imprimantes avec entrée unique par clavier sont autorisées. Les calculatrices permettant d’afficher des formulaires ou des tracés de courbe sont interdites. Leur utilisation sera considérée comme une fraude (Cf. Circulaire n° 5990/OB/DIR. du 12 08 1998).'
  },
  exercises: [
    {
      id: 'bac-s1-m26o-ex1',
      title: 'EXERCICE 1',
      pointsLabel: '05 points',
      introBlock: r`Les agents du service chargé de sécuriser les épreuves d’un concours communiquent entre eux en utilisant un système de codage qui fonctionne de la manière suivante :
- À chaque lettre d’un message, on associe son rang $x$ dans l’alphabet français. Ainsi, $A \to 0$ ; $B \to 1$ ; $\cdots$ ; $Z \to 25$.
- La lettre codée correspondant à la lettre initiale est celle dont le rang dans l’alphabet français est le nombre $y$ tel que $y \equiv 7x + \beta\ [26]$, où $\beta$ est le reste de $5^{(2^{\delta}-1)}$ dans la division euclidienne par $2^{\delta} - 1$, le nombre $\delta$ étant donné en base $16$ par : $\delta = \overline{189E1} - \overline{187D8}$.`,
      parts: [
        {
          title: 'PARTIE I',
          points: '',
          statement: '',
          questions: [
            {
              num: '1.',
              text: r`Soient $l$ et $k$ deux entiers naturels non nuls.`,
              subs: [
                { num: 'a)', text: r`Montrer que $2^{lk} - 1$ est divisible par $2^{l} - 1$ et $2^{k} - 1$.`, bareme: '0,5 pt' },
                { num: 'b)', text: r`En déduire que pour tout entier naturel $p$, si $2^{p} - 1$ est premier, alors $p$ est premier.`, bareme: '0,5 pt' },
                { num: 'c)', text: r`Le nombre $\Gamma = 2^{11} - 1$ est-il premier ? Que pensez-vous alors de la réciproque de la proposition résultant de la question b) ?`, bareme: '0,5 pt' }
              ]
            },
            { num: '2.', text: r`Montrer que $\delta = 521$, puis justifier que $\delta$ est un nombre premier.`, bareme: '0,75 pt' },
            {
              num: '3.',
              text: r`En admettant que $2^{\delta} - 1$ est un nombre premier, montrer que $\beta = 5$. On pourra utiliser le petit théorème de Fermat dont l’énoncé est le suivant : pour tout nombre premier $p$ et pour tout entier naturel non nul $x$, on a $x^{p} \equiv x\ [p]$.`,
              bareme: '0,5 pt'
            },
            { num: '4.', text: r`Montrer que l’équation $y \equiv 7x + 5\ [26]$ est équivalente à l’équation $x \equiv 15y + 3\ [26]$.`, bareme: '0,5 pt' }
          ]
        },
        {
          title: 'PARTIE II',
          points: '',
          statement: '',
          questions: [
            {
              num: '1.',
              text: '',
              subs: [
                { num: 'a)', text: r`Montrer que la lettre codée correspondant à la lettre N est S.`, bareme: '0,25 pt' },
                { num: 'b)', text: r`Déterminer le message qui code le message N G O R.`, bareme: '0,75 pt' }
              ]
            },
            { num: '2.', text: 'Un des agents a reçu un message codé L F I C. Décoder ce message.', bareme: '0,75 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Partie I — Question 1',
          items: [
            { ref: '1.a)', body: r`On a
$$2^{lk} - 1 = (2^{l})^{k} - 1 = (2^{l} - 1)\sum_{j=0}^{k-1} 2^{lj}.$$
Or $\sum_{j=0}^{k-1} 2^{lj}$ est un entier, donc $(2^{l} - 1)$ divise $2^{lk} - 1$. On montre de même que $(2^{k} - 1)$ divise $2^{lk} - 1$.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '1.b)', body: r`Supposons que $p$ n’est pas premier. Il existe alors deux entiers non nuls $l$ et $k$ tels que $p = lk$ avec $1 < l < p$ et $1 < k < p$. D’après la question précédente, $2^{p} - 1$ est divisible par $2^{l} - 1$ et par $2^{k} - 1$.

Ces deux diviseurs ne sont pas triviaux : comme $1 < l < p$, on a $1 = 2^{1} - 1 < 2^{l} - 1 < 2^{p} - 1$. On en déduit que $2^{p} - 1$ admet un diviseur différent de $1$ et différent de lui-même ; il n’est donc pas premier.

Par conséquent, si $2^{p} - 1$ est un nombre premier, alors $p$ est un nombre premier.`, bareme: '0,5 pt' },
            { ref: '1.c)', body: r`On a $\Gamma = 2^{11} - 1 = 2047 = 23 \times 89$. Donc $\Gamma$ n’est pas premier. La réciproque n’est pas vraie : $p = 11$ est premier, mais $\Gamma = 2^{11} - 1$ n’est pas premier.`, bareme: '0,25 pt + 0,25 pt' }
          ]
        },
        {
          label: 'Partie I — Questions 2 à 4',
          items: [
            { ref: '2.', body: r`**Montrons que $\delta = 521$.**
$$\overline{189E1} = 1 \times 16^4 + 8 \times 16^3 + 9 \times 16^2 + 14 \times 16^1 + 1 \times 16^0 = 100833,$$
$$\overline{187D8} = 1 \times 16^4 + 8 \times 16^3 + 7 \times 16^2 + 13 \times 16^1 + 8 \times 16^0 = 100312.$$
Donc $\delta = 100833 - 100312 = 521$.`, bareme: '0,5 pt' },
            { body: r`**Montrons que $\delta$ est premier.** On a $\sqrt{521} \approx 22{,}82$ et
$$521 \equiv 1\ [2],\ 521 \equiv 2\ [3],\ 521 \equiv 1\ [5],\ 521 \equiv 3\ [7],\ 521 \equiv 4\ [11],\ 521 \equiv 1\ [13],\ 521 \equiv 11\ [17],\ 521 \equiv 8\ [19].$$
Aucun nombre premier inférieur ou égal à $22$ ne divise $521$ : $521$ est premier.`, bareme: '0,25 pt' },
            { ref: '3.', body: r`Le nombre $2^{\delta} - 1$ est premier ; d’après le petit théorème de Fermat, on a
$$5^{(2^{\delta} - 1)} \equiv 5\ [2^{\delta} - 1],$$
ce qui signifie que $\beta = 5$ (le reste de la division euclidienne est $5$ car $5 < 2^{\delta} - 1$).`, bareme: '0,5 pt' },
            { ref: '4.', body: r`$$y \equiv 7x + 5\ [26] \iff 15y \equiv 105x + 75\ [26].$$
Or $105 \equiv 1\ [26]$ et $75 \equiv -3\ [26]$, donc
$$y \equiv 7x + 5\ [26] \iff 15y \equiv x - 3\ [26] \iff x \equiv 15y + 3\ [26].$$`, bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Partie II',
          items: [
            { ref: '1.a)', body: r`Le rang de la lettre N est $x = 13$, donc $y \equiv 96\ [26]$. On en déduit que $y = 18$. Donc la lettre codée correspondant à N est S.`, bareme: '0,25 pt' },
            { ref: '1.b)', body: r`- G : $x = 6$, donc $y \equiv 47\ [26]$, soit $y = 21$ : la lettre codée est V.
- O : $x = 14$, donc $y \equiv 103\ [26]$, soit $y = 25$ : la lettre codée est Z.
- R : $x = 17$, donc $y \equiv 124\ [26]$, soit $y = 20$ : la lettre codée est U.

Le message codé correspondant au message N G O R est **S V Z U**.`, bareme: '0,25 pt × 3' },
            { ref: '2.', body: r`On utilise $x \equiv 15y + 3\ [26]$.
- L : $y = 11$, donc $x \equiv 168\ [26]$, soit $x = 12$ : la lettre initiale est M.
- F : $y = 5$, donc $x \equiv 78\ [26]$, soit $x = 0$ : la lettre initiale est A.
- I : $y = 8$, donc $x \equiv 123\ [26]$, soit $x = 19$ : la lettre initiale est T.
- C : $y = 2$, donc $x \equiv 33\ [26]$, soit $x = 7$ : la lettre initiale est H.

Le message décodé est **M A T H**.`, bareme: '0,75 pt' }
          ]
        }
      ],
      erratum: r`à la question 1.b), le corrigé écrit « avec $1 < l < p$ et $1 < l < k$ » : il faut lire « $1 < l < p$ et $1 < k < p$ » (l’argument est le même pour $k$). Au 1.b) de la partie II, le corrigé écrit « la lettre 0 » avec le chiffre zéro : il s’agit de la lettre O (rang $14$). Contrôles : $2047 = 23 \times 89$ ; $100833 - 100312 = 521$ ; $7 \times 15 = 105 = 4 \times 26 + 1$, donc $15$ est l’inverse de $7$ modulo $26$. L’en-tête du corrigé porte « 2026 A 26 N°1 » et non le code de l’épreuve $2026\text{GS}21\text{NA}0124$.`
    },
    {
      id: 'bac-s1-m26o-ex2',
      title: 'EXERCICE 2',
      pointsLabel: '05 points',
      introBlock: r`**Partie I.** On dispose de trois urnes $U_1$, $U_2$ et $U_3$ :
- l’urne $U_1$ contient $10$ jetons numérotés de $11$ à $20$ ;
- l’urne $U_2$ contient trois boules marquées $0$, deux boules marquées $4$, et une boule marquée $2$ ;
- l’urne $U_3$ contient deux boules marquées $0$, trois boules marquées $-4$, et une boule marquée $6$.

Dans chaque urne, les éléments sont indiscernables au toucher.

Une épreuve consiste d’abord à tirer simultanément deux jetons de l’urne $U_1$ :
- si on obtient deux nombres premiers, on tire successivement avec remise deux boules dans $U_2$ ;
- sinon, on tire successivement sans remise deux boules dans $U_3$.

Dans chacun des cas, le nombre marqué sur la première boule est noté $\alpha$ et celui marqué sur la deuxième boule est noté $\beta$. À chaque résultat $(\alpha, \beta)$ de l’épreuve, on associe l’application $\Psi_{\alpha,\beta}$ du plan complexe muni du repère orthonormé direct $(O\,;\overrightarrow{e_1}, \overrightarrow{e_2})$ dans lui-même qui, à tout point $M(z)$, associe le point $M'(z')$ tel que :
$$z' = \frac{\alpha}{4}\,e^{\frac{i\pi\beta}{24}}\,z + i.$$`,
      parts: [
        {
          title: 'PARTIE I — Questions',
          points: '',
          statement: '',
          questions: [
            { num: '1.', text: r`Montrer que la probabilité pour que $\Psi_{\alpha,\beta}$ soit une isométrie est $\dfrac{43}{90}$.`, bareme: '0,5 pt' },
            { num: '2.', text: r`Calculer la probabilité pour que $\Psi_{\alpha,\beta}$ soit une translation.`, bareme: '0,5 pt' },
            { num: '3.', text: r`Calculer la probabilité pour que $\Psi_{\alpha,\beta}$ soit une homothétie.`, bareme: '0,5 pt' },
            { num: '4.', text: r`Calculer la probabilité pour que $\Psi_{\alpha,\beta}$ soit une rotation.`, bareme: '0,5 pt' },
            { num: '5.', text: r`On effectue cette épreuve $n$ fois de suite $(n \geq 2)$ et de manière indépendante. Déterminer la plus petite valeur de $n$ pour être sûr à au moins $99\,\%$ d’obtenir au moins une fois une isométrie.`, bareme: '0,5 pt' }
          ]
        },
        {
          title: 'PARTIE II',
          points: '',
          statement: r`On note $S = t \circ \Psi_{2,6}$, où $t$ est la translation de vecteur $-\overrightarrow{e_2}$ et $\mathcal{H}$ la courbe d’équation : $x^2 - 2x - 4y^2 = 0$.`,
          questions: [
            {
              num: '1.',
              text: '',
              subs: [
                { num: 'a)', text: r`Montrer que $\mathcal{H}$ est une hyperbole dont on déterminera le centre $\Omega$ et l’excentricité $e$.`, bareme: '0,25 pt' },
                { num: 'b)', text: r`Construire la courbe $\mathcal{H}$ avec ses asymptotes.`, bareme: '0,5 pt' },
                { num: 'c)', text: r`Montrer que l’image $\mathcal{H}'$ de $\mathcal{H}$ par $S$ a pour équation cartésienne dans le repère $(O\,;\overrightarrow{e_1}, \overrightarrow{e_2})$ : $3x^2 + 3y^2 - 10xy + \sqrt{2}\,x + \sqrt{2}\,y = 0$.`, bareme: '0,5 pt' }
              ]
            },
            {
              num: '2.',
              text: r`On pose $\vec{u} = \dfrac{1}{\sqrt{2}}(\overrightarrow{e_1} + \overrightarrow{e_2})$ et $\vec{v} = \dfrac{1}{\sqrt{2}}(-\overrightarrow{e_1} + \overrightarrow{e_2})$.`,
              subs: [
                { num: 'a)', text: r`Justifier que le repère $(O\,;\vec{u}, \vec{v})$ est orthonormé direct.`, bareme: '0,25 pt' },
                { num: 'b)', text: r`Déterminer une équation cartésienne de la courbe $\mathcal{H}'$ dans le repère $(O\,;\vec{u}, \vec{v})$.`, bareme: '0,5 pt' },
                { num: 'c)', text: r`Montrer que $\mathcal{H}'$ est une hyperbole dont on précisera le centre et les foyers.`, bareme: '0,5 pt' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Partie I — Probabilités',
          items: [
            { body: r`Au premier tirage, la probabilité d’obtenir deux nombres premiers (parmi $11, 13, 17, 19$) est $\dfrac{C_4^2}{C_{10}^2} = \dfrac{6}{45} = \dfrac{2}{15}$. La probabilité de ne pas obtenir deux nombres premiers est alors $\dfrac{13}{15}$.` },
            { ref: '1.', body: r`$\Psi_{\alpha,\beta}$ est une isométrie $\iff \alpha = 4$ ou $\alpha = -4$ ($\beta$ peut prendre n’importe quelle valeur). La probabilité est
$$\frac{2}{15} \times \frac{2}{6} + \frac{13}{15} \times \frac{3}{6} = \frac{4 + 39}{15 \times 6} = \frac{43}{90}.$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '2.', body: r`$\Psi_{\alpha,\beta}$ est une translation $\iff \alpha = 4$ et $\beta = 0$. La probabilité est
$$\frac{2}{15} \times \frac{2}{6} \times \frac{3}{6} = \frac{1}{45}.$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '3.', body: r`$\Psi_{\alpha,\beta}$ est une homothétie $\iff$ ($\alpha \neq 4$ et $\alpha \neq 0$ et $\beta = 0$) dans l’urne $U_2$, ou ($\alpha \neq 0$ et $\beta = 0$) dans l’urne $U_3$. La probabilité est
$$\frac{2}{15} \times \frac{1}{6} \times \frac{3}{6} + \frac{13}{15} \times \frac{4}{6} \times \frac{2}{5} = \frac{109}{450}.$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '4.', body: r`$\Psi_{\alpha,\beta}$ est une rotation $\iff$ ($\alpha = 4$ et $\beta \neq 0$) ou ($\alpha = -4$ et $\beta$ quelconque). La probabilité est
$$\frac{2}{15} \times \frac{2}{6} \times \frac{3}{6} + \frac{13}{15} \times \frac{3}{6} \times \frac{5}{5} = \frac{41}{90}.$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '5.', body: r`Notons $p_n$ la probabilité d’obtenir au moins une fois une isométrie : $p_n = 1 - \left(\dfrac{47}{90}\right)^n$. « Être sûr à au moins $99\,\%$ » signifie $p_n \geq 0{,}99$, ce qui équivaut à $n \geq 7{,}09$. La plus petite valeur de $n$ est donc $n = 8$.`, bareme: '0,25 pt + 0,25 pt' }
          ]
        },
        {
          label: 'Partie II — Hyperbole',
          items: [
            { ref: '1.a)', body: r`$$x^2 - 2x - 4y^2 = 0 \iff (x-1)^2 - 4y^2 = 1 \iff \frac{(x-1)^2}{1^2} - \frac{y^2}{\left(\frac12\right)^2} = 1.$$
La courbe $\mathcal{H}$ est l’hyperbole de centre $\Omega(1, 0)$ et d’excentricité $e = \dfrac{\sqrt{1^2 + \left(\frac12\right)^2}}{1} = \dfrac{\sqrt{5}}{2}$.`, bareme: '0,25 pt' },
            { ref: '1.b)', body: r`Les asymptotes sont les droites d’équations $y = \dfrac12 x - \dfrac12$ et $y = -\dfrac12 x + \dfrac12$. Tracé de $\mathcal{H}$ avec ses asymptotes (figure non reproduite).`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '1.c)', body: r`L’écriture complexe de $S$ est $z' = \dfrac12 e^{i\frac{\pi}{4}} z = \dfrac{\sqrt{2}}{4}(1+i)z$, c’est-à-dire
$$\begin{cases} x' = \dfrac{\sqrt{2}}{4}(x - y) \\[2mm] y' = \dfrac{\sqrt{2}}{4}(x + y) \end{cases} \quad \text{d’où} \quad \begin{cases} x = \sqrt{2}\,(x' + y') \\ y = \sqrt{2}\,(-x' + y') \end{cases}$$
$M(x, y) \in \mathcal{H} \iff x^2 - 2x - 4y^2 = 0$, soit
$$\left(\sqrt{2}(x'+y')\right)^2 - 2\sqrt{2}(x'+y') - 4\left(\sqrt{2}(-x'+y')\right)^2 = 0 \iff 3x'^2 + 3y'^2 - 10x'y' + \sqrt{2}\,x' + \sqrt{2}\,y' = 0.$$
Donc $\mathcal{H}'$ a pour équation dans le repère $(O\,;\overrightarrow{e_1}, \overrightarrow{e_2})$ : $3x^2 + 3y^2 - 10xy + \sqrt{2}\,x + \sqrt{2}\,y = 0$.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '2.a)', body: r`On a $\vec{u} \perp \vec{v}$, $\|\vec{u}\| = \|\vec{v}\| = 1$ et $(\vec{u}, \vec{v}) = \dfrac{\pi}{2}\ [2\pi]$ : le repère $(O\,;\vec{u}, \vec{v})$ est orthonormé direct.`, bareme: '0,25 pt' },
            { ref: '2.b)', body: r`Soient $(x, y)$ les coordonnées d’un point $M$ dans $(O\,;\overrightarrow{e_1}, \overrightarrow{e_2})$ et $(X, Y)$ ses coordonnées dans $(O\,;\vec{u}, \vec{v})$ :
$$x = \frac{1}{\sqrt{2}}(X - Y), \qquad y = \frac{1}{\sqrt{2}}(X + Y).$$
$M \in \mathcal{H}' \iff 3x^2 + 3y^2 - 10xy + \sqrt{2}\,x + \sqrt{2}\,y = 0 \iff X^2 - 4Y^2 - X = 0$. Dans le repère $(O\,;\vec{u}, \vec{v})$, $\mathcal{H}'$ a pour équation $X^2 - 4Y^2 - X = 0$.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '2.c)', body: r`$\mathcal{H}' : \left(X - \dfrac12\right)^2 - 4Y^2 = \dfrac14$. En multipliant par $4$ :
$$\frac{\left(X - \frac12\right)^2}{\left(\frac12\right)^2} - \frac{Y^2}{\left(\frac14\right)^2} = 1.$$
La courbe $\mathcal{H}'$ est une hyperbole. Dans le repère $(O\,;\vec{u}, \vec{v})$, le centre est $\Omega'\left(\dfrac12, 0\right)$ et les foyers sont $F\left(\dfrac12 + \dfrac{\sqrt{5}}{4}, 0\right)$ et $F'\left(\dfrac12 - \dfrac{\sqrt{5}}{4}, 0\right)$.

Avec les formules de changement de repère, dans le repère $(O\,;\overrightarrow{e_1}, \overrightarrow{e_2})$ : le centre est $\Omega'\left(\dfrac{\sqrt{2}}{4}, \dfrac{\sqrt{2}}{4}\right)$ et les foyers sont $F\left(\dfrac{2\sqrt{2} + \sqrt{10}}{8}, \dfrac{2\sqrt{2} + \sqrt{10}}{8}\right)$ et $F'\left(\dfrac{2\sqrt{2} - \sqrt{10}}{8}, \dfrac{2\sqrt{2} - \sqrt{10}}{8}\right)$.`, bareme: '0,5 pt' }
          ]
        }
      ],
      erratum: r`la condition donnée par le corrigé pour l’homothétie (« $\alpha \neq 4$ et $\alpha \neq 0$ et $\beta = 0$ ou $\alpha \neq 0$ et $\beta = 0$ ») regroupe deux cas : le premier concerne l’urne $U_2$ (rapport $\frac{\alpha}{4} \notin \{0, 1\}$, donc $\alpha = 2$), le second l’urne $U_3$ ($\alpha = -4$ ou $\alpha = 6$). Contrôle : $\dfrac{1}{45} + \dfrac{41}{90} = \dfrac{43}{90}$, ce qui est cohérent (une translation est une isométrie, de même qu’une rotation). Calcul de contrôle : $\left(\dfrac{47}{90}\right)^8 \approx 0{,}0055 < 0{,}01 < \left(\dfrac{47}{90}\right)^7 \approx 0{,}0105$.`
    },
    {
      id: 'bac-s1-m26o-pb',
      title: 'PROBLÈME',
      pointsLabel: '10 points',
      introBlock: r`Pour tout entier naturel $n$ non nul, on définit la fonction $f_n$ sur $\mathbb{R}$ par : $f_n(x) = \dfrac{1}{n!}(2+x)^n e^{-x}$. On note $(\mathcal{C}_n)$ la courbe représentative de $f_n$ dans le plan muni d’un repère orthonormé $(O\,;\vec{i}, \vec{j})$.`,
      parts: [
        {
          title: 'PARTIE I',
          points: '02,75 points',
          statement: '',
          questions: [
            {
              num: '1.',
              text: '',
              subs: [
                { num: 'a)', text: r`Étudier les variations de $f_1$ et dresser son tableau de variations.`, bareme: '01 pt' },
                { num: 'b)', text: r`Tracer $(\mathcal{C}_1)$. On précisera sa tangente $T_1$ au point d’abscisse $-2$.`, bareme: '0,75 pt' }
              ]
            },
            {
              num: '2.',
              text: r`Soit $\beta$ un réel tel que $\beta > -2$.`,
              subs: [
                { num: 'a)', text: r`Déterminer, en unité d’aire, l’aire $A(\beta)$ du domaine délimité par $(\mathcal{C}_1)$, l’axe des abscisses et les droites d’équations $x = -2$ et $x = \beta$.`, bareme: '0,5 pt' },
                { num: 'b)', text: r`Déterminer la limite de $A(\beta)$ quand $\beta$ tend vers $+\infty$, puis interpréter géométriquement le résultat.`, bareme: '0,5 pt' }
              ]
            }
          ]
        },
        {
          title: 'PARTIE II',
          points: '03,75 points',
          statement: r`On suppose dans cette partie que $n$ est supérieur ou égal à $2$.`,
          questions: [
            { num: '1.', text: r`Étudier les limites de $f_n$ en $-\infty$ et en $+\infty$.`, bareme: '0,5 pt' },
            {
              num: '2.',
              text: '',
              subs: [
                { num: 'a)', text: r`Montrer que $f_n$ est dérivable sur $\mathbb{R}$, puis calculer $f_n'(x)$ pour tout réel $x$, où $f_n'$ est la dérivée de $f_n$.`, bareme: '0,5 pt' },
                { num: 'b)', text: r`Dresser le tableau de variations de $f_n$ suivant la parité de $n$.`, bareme: '01 pt' },
                { num: 'c)', text: r`Justifier que $f_n$ admet un maximum $y_n$ sur $[-2, +\infty[$ et que : $y_n = \dfrac{e^2}{n!}\left(\dfrac{n}{e}\right)^n$.`, bareme: '0,25 pt' }
              ]
            },
            {
              num: '3.',
              text: '',
              subs: [
                { num: 'a)', text: r`Pour tout $x$ appartenant à $]-2, +\infty[$, calculer $\dfrac{f_{n+1}(x)}{f_n(x)}$, puis en déduire que $y_{n+1} = f_n(n-1)$.`, bareme: '0,75 pt' },
                { num: 'b)', text: r`Étudier alors le sens de variations de la suite $(y_n)$.`, bareme: '0,5 pt' },
                { num: 'c)', text: r`Montrer que $(y_n)$ est convergente.`, bareme: '0,25 pt' }
              ]
            },
            { num: '', text: r`On admettra pour la suite que $(y_n)$ converge vers $0$.` }
          ]
        },
        {
          title: 'PARTIE III',
          points: '03,5 points',
          statement: r`Pour tout entier naturel $n$ non nul et tout réel $x$ appartenant à $[-2, +\infty[$, on définit l’intégrale $I_n(x)$ par : $I_n(x) = \displaystyle\int_{-2}^{x} f_n(t)\,dt$.`,
          questions: [
            {
              num: '1.',
              text: '',
              subs: [
                { num: 'a)', text: r`Démontrer que pour tout entier naturel $k$ non nul, on a : $I_{k+1}(x) = I_k(x) - \dfrac{(2+x)^{k+1}}{(k+1)!}\,e^{-x}$.`, bareme: '01 pt' },
                { num: 'b)', text: r`En déduire que pour tout entier naturel $n$ non nul, on a : $I_n(x) = e^2 - \dfrac{1}{e^x} - \dfrac{2+x}{1!\,e^x} - \dfrac{(2+x)^2}{2!\,e^x} - \cdots - \dfrac{(2+x)^n}{n!\,e^x}$.`, bareme: '0,5 pt' }
              ]
            },
            {
              num: '2.',
              text: r`Soit $\alpha \in [-2, +\infty[$.`,
              subs: [
                { num: 'a)', text: r`Montrer que pour tout entier $n$ supérieur ou égal à $2$, on a : $0 \leq I_n(\alpha) \leq (\alpha + 2)\,y_n$.`, bareme: '0,5 pt' },
                { num: 'b)', text: r`En déduire la limite de la suite $(I_n)$.`, bareme: '0,25 pt' }
              ]
            },
            {
              num: '3.',
              text: r`Pour tout réel $x \in [-2, +\infty[$ et pour tout entier naturel non nul $n$, on pose : $J_n(x) = 1 + \dfrac{2+x}{1!} + \dfrac{(2+x)^2}{2!} + \cdots + \dfrac{(2+x)^n}{n!}$.`,
              subs: [
                { num: 'a)', text: r`Montrer que : $J_n(x) = e^{2+x} - e^{x} I_n(x)$.`, bareme: '0,5 pt' },
                { num: 'b)', text: r`Déterminer la limite de $J_n(\alpha)$ quand $n$ tend vers $+\infty$.`, bareme: '0,5 pt' },
                { num: 'c)', text: r`Soit $(U_n)$ la suite définie pour $n \geq 1$ par : $U_n = 1 + \dfrac{1}{1!} + \dfrac{1}{2!} + \cdots + \dfrac{1}{n!}$. Déterminer la limite de $(U_n)$.`, bareme: '0,25 pt' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Partie I (02,75 pts)',
          items: [
            { ref: '1.a)', body: r`$f_1(x) = (2+x)e^{-x}$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$, $f_1'(x) = e^{-x} - (2+x)e^{-x} = (-x-1)e^{-x}$. Comme $e^{-x} > 0$, $f_1'(x)$ est du signe de $-x-1$ et $f_1'(x) = 0$ si, et seulement si, $x = -1$. Ainsi, si $x < -1$, $f_1'(x) > 0$ et $f_1$ est strictement croissante sur $]-\infty, -1]$ ; si $x > -1$, $f_1'(x) < 0$ et $f_1$ est strictement décroissante sur $[-1, +\infty[$.

$\lim_{x \to -\infty} f_1(x) = -\infty$ car $\lim_{x \to -\infty}(2+x) = -\infty$ et $\lim_{x \to -\infty} e^{-x} = +\infty$.

$\lim_{x \to +\infty} f_1(x) = \lim_{x \to +\infty}\left(2e^{-x} + xe^{-x}\right) = 0$, car $\lim_{x \to +\infty} 2e^{-x} = 0$ et $\lim_{x \to +\infty} xe^{-x} = \lim_{X \to -\infty} -Xe^{X} = 0$ avec $X = -x$.

Tableau de variations : $f_1$ croît de $-\infty$ à $f_1(-1) = e$ sur $]-\infty, -1]$, puis décroît de $e$ à $0$ sur $[-1, +\infty[$.`, bareme: '0,25 pt × 4' },
            { ref: '1.b)', body: r`L’équation de la tangente $T_1$ au point d’abscisse $-2$ est $y = f_1'(-2)(x+2) + f_1(-2)$, soit
$$T_1 : y = e^2(x + 2).$$
La droite d’équation $y = 0$ est asymptote à $(\mathcal{C}_1)$ en $+\infty$. Comme $\lim_{x \to -\infty} \dfrac{f_1(x)}{x} = \lim_{x \to -\infty}\left(\dfrac{2}{x} + 1\right)e^{-x} = +\infty$, $(\mathcal{C}_1)$ admet en $-\infty$ une branche parabolique de direction $(Oy)$. Tracé de $(\mathcal{C}_1)$ (figure non reproduite).`, bareme: '0,25 pt + 0,5 pt' },
            { ref: '2.a)', body: r`$$A(\beta) = \int_{-2}^{\beta} f_1(x)\,dx = \int_{-2}^{\beta} (2+x)e^{-x}\,dx.$$
En posant $u(x) = 2 + x$, $u'(x) = 1$ et $v'(x) = e^{-x}$, $v(x) = -e^{-x}$, une intégration par parties donne
$$\int_{-2}^{\beta}(2+x)e^{-x}\,dx = \left[-(2+x)e^{-x}\right]_{-2}^{\beta} - \int_{-2}^{\beta} -e^{-x}\,dx = -(2+\beta)e^{-\beta} - e^{-\beta} + e^{2}.$$
Donc $A(\beta) = -(2+\beta)e^{-\beta} - e^{-\beta} + e^{2}$.`, bareme: '0,5 pt' },
            { ref: '2.b)', body: r`$\lim_{\beta \to +\infty} A(\beta) = \lim_{\beta \to +\infty}\left(e^2 - 2e^{-\beta} - \beta e^{-\beta} - e^{-\beta}\right) = e^2$.
Cette limite représente l’aire du domaine non borné délimité par $(\mathcal{C}_1)$, l’axe des abscisses et la droite d’équation $x = -2$.`, bareme: '0,25 pt + 0,25 pt' }
          ]
        },
        {
          label: 'Partie II (03,75 pts)',
          items: [
            { ref: '1.', body: r`**En $-\infty$, $n$ impair** : $\lim_{x \to -\infty}(2+x)^n = \lim_{x \to -\infty} x^n = -\infty$ et $\lim_{x \to -\infty} e^{-x} = +\infty$, donc $\lim_{x \to -\infty} f_n(x) = -\infty$.
**En $-\infty$, $n$ pair** : $\lim_{x \to -\infty}(2+x)^n = +\infty$ et $\lim_{x \to -\infty} e^{-x} = +\infty$, donc $\lim_{x \to -\infty} f_n(x) = +\infty$.
**En $+\infty$** (indépendamment de la parité de $n$) : $f_n(x) = \dfrac{1}{n!}\left(\dfrac{2}{x} + 1\right)^n x^n e^{-x}$ avec $\lim_{x \to +\infty}\left(\dfrac{2}{x} + 1\right)^n = 1$ et $\lim_{x \to +\infty} x^n e^{-x} = \lim_{X \to -\infty}(-1)^n X^n e^{X} = 0$ avec $X = -x$. Donc $\lim_{x \to +\infty} f_n(x) = 0$.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '2.a)', body: r`Les fonctions $x \mapsto (2+x)^n$ et $x \mapsto e^{-x}$ sont dérivables sur $\mathbb{R}$, donc $f_n$ est dérivable sur $\mathbb{R}$ comme produit de fonctions dérivables. Pour tout réel $x$ :
$$f_n'(x) = \frac{1}{n!}\left[n(2+x)^{n-1}e^{-x} - (2+x)^n e^{-x}\right] = \frac{1}{n!}\,e^{-x}(2+x)^{n-1}(-x + n - 2).$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '2.b)', body: r`**Cas où $n$ est impair** ($n-1$ pair) : $e^{-x}(2+x)^{n-1} \geq 0$, nul pour $x = -2$. Donc $f_n'(x)$ est du signe de $-x+n-2$ : $f_n'(x) \geq 0$ sur $]-\infty, n-2]$ et $f_n'(x) < 0$ sur $]n-2, +\infty[$. Tableau : $f_n$ croît de $-\infty$ à $f_n(n-2)$ sur $]-\infty, n-2]$ (en passant par $0$ en $x = -2$, avec dérivée nulle), puis décroît de $f_n(n-2)$ à $0$ sur $[n-2, +\infty[$.

**Cas où $n$ est pair** ($n-1$ impair) : $e^{-x}(2+x)^{n-1}$ est du signe de $2+x$. Donc $f_n'(x) < 0$ sur $]-\infty, -2[$, $f_n'(x) > 0$ sur $]-2, n-2[$ et $f_n'(x) < 0$ sur $]n-2, +\infty[$. Tableau : $f_n$ décroît de $+\infty$ à $0$ sur $]-\infty, -2]$, croît de $0$ à $f_n(n-2)$ sur $[-2, n-2]$, puis décroît de $f_n(n-2)$ à $0$ sur $[n-2, +\infty[$.`, bareme: '0,25 pt × 4' },
            { ref: '2.c)', body: r`Sur $[-2, +\infty[$, pour tout $n$, d’après les tableaux de variations, $f_n$ admet un maximum en $n-2$ :
$$y_n = f_n(n-2) = \frac{1}{n!}(2 + n - 2)^n e^{-(n-2)} = \frac{n^n}{n!}\,e^{-n}e^{2} = \frac{e^2}{n!}\left(\frac{n}{e}\right)^n.$$`, bareme: '0,25 pt' },
            { ref: '3.a)', body: r`Pour $x > -2$ : $\dfrac{f_{n+1}(x)}{f_n(x)} = \dfrac{(2+x)^{n+1}}{(n+1)!} \times \dfrac{n!}{(2+x)^n} = \dfrac{2+x}{n+1}$.
Pour $x = n - 1$, ce rapport vaut $\dfrac{n+1}{n+1} = 1$, donc $f_{n+1}(n-1) = f_n(n-1)$. Or $y_{n+1} = f_{n+1}(n-1)$ ; donc $y_{n+1} = f_n(n-1)$.`, bareme: '0,25 pt + 0,5 pt' },
            { ref: '3.b)', body: r`$f_n$ est strictement décroissante sur $[n-2, +\infty[$ et $n - 1 > n - 2$, donc $y_{n+1} = f_n(n-1) < f_n(n-2) = y_n$. La suite $(y_n)$ est strictement décroissante.`, bareme: '0,5 pt' },
            { ref: '3.c)', body: r`La suite $(y_n)$ est décroissante et minorée par $0$ (car $y_n > 0$ pour tout $n \geq 2$) ; elle est donc convergente.`, bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Partie III (03,5 pts)',
          items: [
            { ref: '1.a)', body: r`$I_{k+1}(x) = \displaystyle\int_{-2}^{x} f_{k+1}(t)\,dt = \dfrac{1}{(k+1)!}\int_{-2}^{x}(2+t)^{k+1}e^{-t}\,dt$. On pose $u(t) = (2+t)^{k+1}$, $u'(t) = (k+1)(2+t)^{k}$ et $v'(t) = e^{-t}$, $v(t) = -e^{-t}$. D’après la formule d’intégration par parties :
$$I_{k+1}(x) = \frac{1}{(k+1)!}\left[-e^{-t}(2+t)^{k+1}\right]_{-2}^{x} + \frac{k+1}{(k+1)!}\int_{-2}^{x}(2+t)^k e^{-t}\,dt = -\frac{(2+x)^{k+1}}{(k+1)!}\,e^{-x} + \int_{-2}^{x} f_k(t)\,dt.$$
Donc $I_{k+1}(x) = I_k(x) - \dfrac{(2+x)^{k+1}}{(k+1)!}\,e^{-x}$.`, bareme: '01 pt' },
            { ref: '1.b)', body: r`Par récurrence, posons $P_n : I_n(x) = e^2 - \dfrac{1}{e^x} - \dfrac{2+x}{1!\,e^x} - \cdots - \dfrac{(2+x)^n}{n!\,e^x}$.
- $P_1$ est vraie : d’après la partie I, $I_1(x) = -(2+x)e^{-x} - e^{-x} + e^{2} = e^2 - \dfrac{1}{e^x} - \dfrac{2+x}{1!\,e^x}$.
- Supposons $P_n$ vraie. D’après la question précédente, $I_{n+1}(x) = I_n(x) - \dfrac{(2+x)^{n+1}}{(n+1)!\,e^x}$, ce qui est $P_{n+1}$.

Conclusion : pour tout $n \geq 1$, $I_n(x) = e^2 - \dfrac{1}{e^x} - \dfrac{2+x}{1!\,e^x} - \cdots - \dfrac{(2+x)^n}{n!\,e^x}$.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '2.a)', body: r`$I_n(\alpha) = \displaystyle\int_{-2}^{\alpha} f_n(t)\,dt$. Puisque $y_n$ est le maximum de $f_n$ sur $[-2, +\infty[$, on a $f_n(t) \leq y_n$ pour tout $t \in [-2, +\infty[$, donc $I_n(\alpha) \leq \displaystyle\int_{-2}^{\alpha} y_n\,dt = (\alpha + 2)\,y_n$. De plus $f_n(t) \geq 0$ sur $[-2, +\infty[$, donc $0 \leq I_n(\alpha) \leq (\alpha + 2)\,y_n$.`, bareme: '0,5 pt' },
            { ref: '2.b)', body: r`Comme $0 \leq I_n(\alpha) \leq (\alpha+2)\,y_n$ et $\lim_{n \to +\infty} y_n = 0$, le théorème des gendarmes donne $\lim_{n \to +\infty} I_n(\alpha) = 0$.`, bareme: '0,25 pt' },
            { ref: '3.a)', body: r`On a $I_n(x) = e^2 - e^{-x}\left(1 + \dfrac{2+x}{1!} + \cdots + \dfrac{(2+x)^n}{n!}\right) = e^2 - e^{-x}J_n(x)$. D’où $J_n(x) = e^{x}\left(e^2 - I_n(x)\right) = e^{2+x} - e^{x}I_n(x)$.`, bareme: '0,5 pt' },
            { ref: '3.b)', body: r`Pour $\alpha \geq -2$, $J_n(\alpha) = e^{2+\alpha} - e^{\alpha}I_n(\alpha)$. Puisque $\lim_{n \to +\infty} I_n(\alpha) = 0$, on a $\lim_{n \to +\infty} J_n(\alpha) = e^{2+\alpha}$.`, bareme: '0,5 pt' },
            { ref: '3.c)', body: r`On a $U_n = J_n(-1)$. D’après la question précédente, $\lim_{n \to +\infty} J_n(-1) = e^{2-1} = e$. Donc
$$\lim_{n \to +\infty}\left(1 + \frac{1}{1!} + \frac{1}{2!} + \cdots + \frac{1}{n!}\right) = e.$$`, bareme: '0,25 pt' }
          ]
        }
      ],
      erratum: r`le corrigé regroupe les questions du problème en « partie A (2,5 points) », « partie B (4,5 points) » et « partie C (3,25 points) », alors que l’énoncé les nomme « partie I (02,75 points) », « partie II (03,75 points) » et « partie III (03,5 points) » (total $10$ dans les deux cas) : les intitulés et totaux de l’énoncé sont conservés ici. Dans la question 2.c) de la partie II, le maximum $y_n$ est atteint en $n - 2 \geq 0 > -2$ ; vérification : $y_2 = \dfrac{e^2}{2}\left(\dfrac{2}{e}\right)^2 = 2$ et $f_2(0) = \dfrac{1}{2} \times 2^2 \times 1 = 2$. Pour $n = 1$, le maximum de $f_1$ est $e$, atteint en $x = -1$ (partie I).`
    }
  ]
};
