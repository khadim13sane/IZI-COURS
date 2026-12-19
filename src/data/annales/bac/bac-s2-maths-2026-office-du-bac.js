/**
 * BAC 2026, Mathématiques S2-S2A-S4-S5, 1er groupe, session normale (Office du Baccalauréat, code 2026GS26NA0132).
 * Transcription de l'épreuve et de l'esquisse de corrigé officielles :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-Maths-S2-1erGr__2026-07_Maths-S2.pdf
 *   scripts/pdfs/officedubac/2026/corrige__Corr-Maths-S2-1erGr__2026-07_BAC-S2-2026-Esquisse-de-corrige.pdf
 * Concordance vérifiée : même code 2026GS26NA0132 sur l'épreuve et le corrigé, énoncés identiques (nombres complexes, sondage, fonction à valeur absolue).
 * Les tracés de la courbe (Cf) et de (Ch⁻¹) ainsi que l'arbre pondéré de l'exercice 2 sont décrits en texte (figures non reproduites).
 */
const r = String.raw;

export const BAC_S2_MATHS_2026_OFFICE = {
  id: 'bac-s2-maths-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale S2 · S2A · S4 · S5',
  seriesCodes: ['S2'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Esquisse de corrigé officielle',
  title: 'BAC 2026 — Mathématiques S2-S2A-S4-S5 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 5,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et esquisse de corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète : Exercice 1 (nombres complexes, polynôme, barycentre, cercle circonscrit, valeurs exactes de cos et sin), Exercice 2 (probabilités : sondage et intentions de vote) et Problème (fonction définie par morceaux avec valeur absolue, logarithme et exponentielle, bijection réciproque).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026GS26NA0132',
    duree: '4 heures',
    series: 'S2 – S2A – S4 – S5',
    coef: 'Coef. 5',
    discipline: 'M A T H É M A T I Q U E S',
    notice:
      'Les calculatrices électroniques non imprimantes avec entrée unique par clavier sont autorisées. Les calculatrices permettant d’afficher des formulaires ou des tracés de courbe sont interdites. Leur utilisation sera considérée comme une fraude (Cf. Circulaire n° 5990/OB/DIR. du 12 08 1998).'
  },
  exercises: [
    {
      id: 'bac-s2-m26o-ex1',
      title: 'EXERCICE 1',
      pointsLabel: '06 points',
      parts: [
        {
          title: '',
          points: '',
          statement: r`Pour tout nombre complexe $z$, on pose : $P(z) = z^3 - (4+11i)z^2 + (-33+32i)z + 60 + 27i$.`,
          questions: [
            {
              num: '1)',
              text: '',
              subs: [
                { num: 'a)', text: r`Calculer $P(3i)$.`, bareme: '0,25 pt' },
                { num: 'b)', text: r`Déterminer $g(z)$ tel que $P(z) = (z - 3i)\,g(z)$.`, bareme: '0,5 pt' },
                { num: 'c)', text: r`Trouver les racines de $g$.`, bareme: '0,5 pt' }
              ]
            },
            {
              num: '2)',
              text: r`Le plan est muni d’un repère orthonormé direct. Les points $A$, $B$ et $C$ ont pour affixes respectives $z_A = 3+2i$, $z_B = 3i$ et $z_C = 1+6i$. Soit $D$ le barycentre du système $\{(A,1),(B,-1),(C,1)\}$ et $z_D$ son affixe.`,
              subs: [
                { num: 'a)', text: r`Calculer les distances $AB$, $AC$ et $BC$, puis en déduire la nature du triangle $ABC$.`, bareme: '01 pt' },
                { num: 'b)', text: r`Vérifier que $z_D = 4+5i$.`, bareme: '0,25 pt' },
                { num: 'c)', text: r`Déterminer le module et un argument de $\dfrac{z_A - z_D}{z_C - z_D}$, puis en déduire la nature du triangle $DAC$.`, bareme: '0,75 pt' }
              ]
            },
            { num: '3)', text: r`Montrer que les points $A$, $B$, $C$ et $D$ appartiennent à un même cercle dont on précisera le centre et le rayon.`, bareme: '0,5 pt' },
            {
              num: '4)',
              text: r`On pose $Z = \dfrac{-z_B(1+i)}{1+i\sqrt{3}}$.`,
              subs: [
                { num: 'a)', text: r`Écrire $Z$ sous forme algébrique.`, bareme: '0,25 pt' },
                { num: 'b)', text: r`Déterminer le module et un argument de chacun des nombres complexes $-z_B(1+i)$ et $1+i\sqrt{3}$.`, bareme: '01 pt' },
                { num: 'c)', text: r`En déduire le module et un argument de $Z$, puis les valeurs exactes de $\cos\left(\dfrac{-7\pi}{12}\right)$ et $\sin\left(\dfrac{-7\pi}{12}\right)$.`, bareme: '01 pt' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Question 1',
          items: [
            { ref: '1.a)', body: r`$$P(3i) = (3i)^3 - (4+11i)(3i)^2 + (-33+32i)(3i) + 60 + 27i$$
$$= -27i + 36 + 99i - 99i - 96 + 60 + 27i = 0.$$`, bareme: '0,25 pt' },
            { ref: '1.b)', body: r`Par la méthode de Horner (division par $z - 3i$) :
$$\begin{array}{c|cccc} & 1 & -4-11i & -33+32i & 60+27i \\ 3i & & 3i & 24-12i & -60-27i \\ \hline & 1 & -4-8i & -9+20i & 0 \end{array}$$
Donc $g(z) = z^2 + (-4-8i)z - 9 + 20i$.`, bareme: '0,5 pt' },
            { ref: '1.c)', body: r`Le discriminant réduit est $\Delta' = (-2-4i)^2 - (-9+20i) = 4 + 16i - 16 + 9 - 20i = -3 - 4i = (1-2i)^2$. Ainsi $\delta = 1 - 2i$ est une racine carrée de $\Delta'$, et les racines de $g$ sont
$$z = 2 + 4i + (1-2i) = 3 + 2i \quad \text{et} \quad z = 2 + 4i - (1-2i) = 1 + 6i.$$
Les racines de $g$ sont $3+2i$ et $1+6i$.`, bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Question 2',
          items: [
            { ref: '2.a)', body: r`$AB = |z_B - z_A| = |3i - 3 - 2i| = |-3 + i| = \sqrt{9+1} = \sqrt{10}$ ;
$AC = |z_C - z_A| = |1 + 6i - 3 - 2i| = |-2 + 4i| = \sqrt{4+16} = \sqrt{20} = 2\sqrt{5}$ ;
$BC = |z_C - z_B| = |1 + 6i - 3i| = |1 + 3i| = \sqrt{1+9} = \sqrt{10}$.

On a $AB = BC$, donc $ABC$ est isocèle de sommet principal $B$. De plus $AB^2 + BC^2 = 10 + 10 = 20$ et $AC^2 = 20$ : $AB^2 + BC^2 = AC^2$, donc $ABC$ est rectangle en $B$.

**Conclusion** : le triangle $ABC$ est rectangle et isocèle en $B$.`, bareme: '0,5 pt + 0,5 pt' },
            { ref: '2.b)', body: r`$D$ est le barycentre de $\{(A,1),(B,-1),(C,1)\}$ et $1 - 1 + 1 = 1 \neq 0$, donc
$$z_D = \frac{1\cdot z_A - 1\cdot z_B + 1\cdot z_C}{1 - 1 + 1} = (3+2i) - 3i + (1+6i) = 4 + 5i.$$`, bareme: '0,25 pt' },
            { ref: '2.c)', body: r`$z_A - z_D = 3 + 2i - 4 - 5i = -1 - 3i$ et $z_C - z_D = 1 + 6i - 4 - 5i = -3 + i$. Alors
$$\frac{z_A - z_D}{z_C - z_D} = \frac{-1-3i}{-3+i} = \frac{i(i-3)}{i-3} = i.$$
Ainsi $\left|\dfrac{z_A - z_D}{z_C - z_D}\right| = 1$ et $\arg\left(\dfrac{z_A - z_D}{z_C - z_D}\right) = \dfrac{\pi}{2}\;[2\pi]$.

Le module égal à $1$ signifie que $DA = DC$ ; l’argument $\dfrac{\pi}{2}$ signifie que $(\overrightarrow{DC}, \overrightarrow{DA}) = \dfrac{\pi}{2}\;[2\pi]$. Le triangle $DAC$ est donc rectangle et isocèle en $D$.`, bareme: '0,75 pt' }
          ]
        },
        {
          label: 'Question 3',
          items: [
            { body: r`Soit $(\mathcal{C})$ le cercle circonscrit au triangle $ABC$, de centre $K$ et de rayon $r$. Le triangle $ABC$ étant rectangle en $B$, $K$ est le milieu de $[AC]$ :
$$z_K = \frac{z_A + z_C}{2} = 2 + 4i, \qquad r = \frac{AC}{2} = \frac{2\sqrt{5}}{2} = \sqrt{5}.$$
Par ailleurs $KD = |z_D - z_K| = |4 + 5i - 2 - 4i| = |2 + i| = \sqrt{5} = r$, donc $D \in (\mathcal{C})$.

Les points $A$, $B$, $C$ et $D$ appartiennent au cercle de centre $K(2+4i)$ et de rayon $\sqrt{5}$.`, bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Question 4',
          items: [
            { ref: '4.a)', body: r`$z_B = 3i$, donc $-z_B(1+i) = -3i(1+i) = 3 - 3i$ et
$$Z = \frac{3 - 3i}{1 + i\sqrt{3}} = \frac{(3-3i)(1 - i\sqrt{3})}{(1+i\sqrt{3})(1-i\sqrt{3})} = \frac{3 - 3\sqrt{3}}{4} + \frac{-3 - 3\sqrt{3}}{4}\,i.$$`, bareme: '0,25 pt' },
            { ref: '4.b)', body: r`$-z_B(1+i) = 3 - 3i = 3\sqrt{2}\left(\dfrac{\sqrt{2}}{2} - \dfrac{\sqrt{2}}{2}\,i\right) = 3\sqrt{2}\left(\cos\left(-\dfrac{\pi}{4}\right) + i\sin\left(-\dfrac{\pi}{4}\right)\right)$.
Ainsi $|-z_B(1+i)| = 3\sqrt{2}$ et $\arg(-z_B(1+i)) = -\dfrac{\pi}{4}\;[2\pi]$.

$1 + i\sqrt{3} = 2\left(\dfrac12 + i\,\dfrac{\sqrt{3}}{2}\right) = 2\left(\cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3}\right)$.
Ainsi $|1 + i\sqrt{3}| = 2$ et $\arg(1 + i\sqrt{3}) = \dfrac{\pi}{3}\;[2\pi]$.`, bareme: '01 pt' },
            { ref: '4.c)', body: r`$|Z| = \dfrac{|-z_B(1+i)|}{|1+i\sqrt{3}|} = \dfrac{3\sqrt{2}}{2}$ et
$$\arg(Z) = -\frac{\pi}{4} - \frac{\pi}{3} = -\frac{7\pi}{12}\;[2\pi].$$
On en déduit $Z = \dfrac{3\sqrt{2}}{2}\left(\cos\left(-\dfrac{7\pi}{12}\right) + i\sin\left(-\dfrac{7\pi}{12}\right)\right)$. En identifiant avec la forme algébrique de la question 4.a) :
$$\cos\left(-\frac{7\pi}{12}\right) = \frac{\sqrt{2} - \sqrt{6}}{4}, \qquad \sin\left(-\frac{7\pi}{12}\right) = \frac{-\sqrt{2} - \sqrt{6}}{4}.$$`, bareme: '01 pt' }
          ]
        }
      ],
      erratum: r`le corrigé écrit « $g(z) = z^2 + (-4-8i)z - 9 + 20i = 0$ » : le « $= 0$ » est de trop, car $g(z)$ est un polynôme et non l’équation $g(z) = 0$ ; il faut lire $g(z) = z^2 + (-4-8i)z - 9 + 20i$. Contrôle : les racines de $g$ trouvées sont $z_A$ et $z_C$ ; on vérifie leur somme $4 + 8i = 4 + 8i$ et leur produit $(3+2i)(1+6i) = -9 + 20i$. Contrôle numérique de la question 4.c) : $\dfrac{\sqrt{2} - \sqrt{6}}{4} \approx -0{,}259$ et $\dfrac{-\sqrt{2} - \sqrt{6}}{4} \approx -0{,}966$, ce qui correspond bien à $\cos(-105^\circ)$ et $\sin(-105^\circ)$.`
    },
    {
      id: 'bac-s2-m26o-ex2',
      title: 'EXERCICE 2',
      pointsLabel: '04 points',
      introBlock: r`En prévision de l’élection du maire d’une ville, prévue en 2027, entre deux candidats $A$ et $B$, un institut de sondage recueille les intentions de vote de futurs électeurs.

Parmi les personnes interrogées, $1200$ ont déclaré leur intention de vote. Les $47\,\%$ affirment vouloir voter pour le candidat $A$ et les autres pour le candidat $B$.

Compte tenu du profil des candidats, l’institut de sondage estime que $10\,\%$ des personnes déclarant vouloir voter pour le candidat $A$ ne disent pas la vérité et votent en réalité pour le candidat $B$, tandis que $20\,\%$ des personnes déclarant vouloir voter pour le candidat $B$ ne disent pas la vérité et votent en réalité pour le candidat $A$.

Un agent de l’institut estime qu’il y a $529$ chances sur $1000$ pour qu’une personne choisie vote effectivement pour le candidat $A$.

**Consigne** : à l’aide des informations fournies et des outils mathématiques au programme, confirme ou infirme les propos de l’agent.`,
      inkSolution: [
        {
          label: 'Outil : probabilités (programme de Terminale S2)',
          items: [
            { body: r`**Traduction des données.** Soit $A_1$ l’évènement « la personne interrogée déclare vouloir voter pour $A$ », $B_1$ « … pour $B$ », $A_2$ « la personne a effectivement voté pour $A$ » et $B_2$ « la personne a effectivement voté pour $B$ ». D’après l’énoncé :
$$p(A_1) = 0{,}47, \quad p(B_1) = 0{,}53,$$
$$p(B_2 \mid A_1) = 0{,}1, \quad p(A_2 \mid A_1) = 0{,}9, \qquad p(A_2 \mid B_1) = 0{,}2, \quad p(B_2 \mid B_1) = 0{,}8.$$`, bareme: '1,5 pt' },
            { body: r`**Arbre pondéré** (figure non reproduite) : première branche $A_1$ (poids $0{,}47$) puis $A_2$ ($0{,}9$) ou $B_2$ ($0{,}1$) ; première branche $B_1$ (poids $0{,}53$) puis $A_2$ ($0{,}2$) ou $B_2$ ($0{,}8$). $\{A_1, B_1\}$ est une partition de l’univers : d’après la formule des probabilités totales,
$$p(A_2) = p(A_1)\,p(A_2 \mid A_1) + p(B_1)\,p(A_2 \mid B_1) = 0{,}47 \times 0{,}9 + 0{,}53 \times 0{,}2 = 0{,}529.$$`, bareme: '1,5 pt' },
            { body: r`**Interprétation.** Il y a bien $529$ chances sur $1000$ pour qu’une personne choisie vote effectivement pour le candidat $A$ : les propos de l’agent sont **confirmés**.`, bareme: '01 pt' }
          ]
        }
      ],
      erratum: r`barème de l’exercice : traduction correcte des données $1{,}5$ point ; utilisation correcte de la formule des probabilités totales ou de l’arbre pondéré $1{,}5$ point ; interprétation correcte du résultat $1$ point, soit $4$ points. Contrôle sur l’effectif : $47\,\%$ de $1200$ font $564$ personnes déclarant $A$ et $636$ déclarant $B$ ; $564 \times 0{,}9 + 636 \times 0{,}2 = 507{,}6 + 127{,}2 = 634{,}8$ et $\dfrac{634{,}8}{1200} = 0{,}529$.`
    },
    {
      id: 'bac-s2-m26o-pb',
      title: 'PROBLÈME',
      pointsLabel: '10 points',
      parts: [
        {
          title: 'PARTIE A',
          points: '01,5 point',
          statement: r`Soit $g$ la fonction définie sur $\mathbb{R}$ par : $g(x) = \dfrac{e^{x}}{1 + 2e^{x}} - \ln(1 + 2e^{x})$.`,
          questions: [
            { num: '1)', text: r`Dresser le tableau de variations de $g$.`, bareme: '01,25 pt' },
            { num: '2)', text: r`En déduire que : $\forall x \in \mathbb{R},\ g(x) < 0$.`, bareme: '0,25 pt' }
          ]
        },
        {
          title: 'PARTIE B',
          points: '07,5 points',
          statement: r`Soit la fonction $f$ définie par :
$$f(x) = \begin{cases} e^{-2x}\ln(1 + 2e^{x}) & \text{si } x \geq 0 \\[1mm] x + \ln\left|\dfrac{3x - 3}{x + 1}\right| & \text{si } x < 0 \end{cases}$$
et $(C_f)$ sa courbe représentative dans le plan muni d’un repère orthonormé $(O\,;\vec{i}, \vec{j})$ d’unité $1$ cm.`,
          questions: [
            { num: '1)', text: r`Montrer que l’ensemble de définition $D_f$ de $f$ est égal à $\mathbb{R} \setminus \{-1\}$.`, bareme: '0,5 pt' },
            { num: '2)', text: r`Démontrer que $f$ est continue en $0$.`, bareme: '0,5 pt' },
            { num: '3)', text: r`Exprimer $f(x)$ sans la notation « valeur absolue ».`, bareme: '0,5 pt' },
            {
              num: '4)',
              text: '',
              subs: [
                { num: 'a)', text: r`Étudier la dérivabilité de $f$ à gauche en $0$ et interpréter géométriquement le résultat obtenu.`, bareme: '0,75 pt' },
                { num: 'b)', text: r`On suppose que $f$ est dérivable à droite en $0$ et que $f'_d(0) = -2\ln 3 + \dfrac{2}{3}$. $f$ est-elle dérivable en $0$ ? Justifier.`, bareme: '0,25 pt' }
              ]
            },
            {
              num: '5)',
              text: r`Pour $x \geq 0$, on pose $t = 1 + 2e^{x}$.`,
              subs: [
                { num: 'a)', text: r`Montrer que $f(x) = \dfrac{4t}{(t-1)^2} \times \dfrac{\ln t}{t}$.`, bareme: '0,5 pt' },
                { num: 'b)', text: r`En déduire la limite de $f$ en $+\infty$ et interpréter graphiquement le résultat obtenu.`, bareme: '0,75 pt' }
              ]
            },
            { num: '6)', text: r`Étudier les limites de $f$ en $-\infty$ et en $-1$. Interpréter graphiquement, si possible, les résultats obtenus.`, bareme: '0,75 pt' },
            { num: '7)', text: r`Montrer que la droite $(D)$ d’équation $y = x + \ln 3$ est asymptote à $(C_f)$ en $-\infty$.`, bareme: '0,5 pt' },
            {
              num: '8)',
              text: 'Montrer que :',
              subs: [
                { num: 'a)', text: r`$\forall x \in\, ]0, +\infty[,\ f'(x) = 2e^{-2x}\,g(x)$.`, bareme: '0,5 pt' },
                { num: 'b)', text: r`$\forall x \in\, ]-\infty, -1[\,\cup\,]-1, 0[,\ f'(x) = \dfrac{x^2 + 1}{x^2 - 1}$.`, bareme: '0,5 pt' }
              ]
            },
            { num: '9)', text: r`Étudier le signe de $f'$ et dresser le tableau de variations de $f$.`, bareme: '0,75 pt' },
            { num: '10)', text: r`Construire $(C_f)$ et ses asymptotes.`, bareme: '0,75 pt' }
          ]
        },
        {
          title: 'PARTIE C',
          points: '01 point',
          statement: r`Soit $h$ la restriction de $f$ à l’intervalle $]-\infty, -1[$.`,
          questions: [
            { num: '1)', text: r`Montrer que $h$ est une bijection de $]-\infty, -1[$ sur un intervalle à préciser.`, bareme: '0,25 pt' },
            { num: '2)', text: r`Construire la courbe $(C_{h^{-1}})$ de $h^{-1}$, bijection réciproque de $h$, ainsi que ses asymptotes, dans le plan muni du même repère.`, bareme: '0,75 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Partie A — Question 1 (01,25 pt)',
          items: [
            { body: r`$D_g = \mathbb{R}$. En $-\infty$ : $\lim_{x \to -\infty} g(x) = 0 - \ln 1 = 0$.

En $+\infty$ : $g(x) = \dfrac{1}{\dfrac{1}{e^{x}} + 2} - \ln(1 + 2e^{x})$ et $\lim_{x \to +\infty} g(x) = -\infty$.

$g$ est dérivable sur $\mathbb{R}$ et, pour tout réel $x$,
$$g'(x) = \frac{e^{x}(1 + 2e^{x}) - 2e^{x} \times e^{x}}{(1 + 2e^{x})^2} - \frac{2e^{x}}{1 + 2e^{x}} = -\frac{e^{x} + 4e^{2x}}{(1 + 2e^{x})^2},$$
donc $\forall x \in \mathbb{R},\ g'(x) < 0$.`, bareme: '01,25 pt' },
            { body: r`Tableau de variations de $g$ : sur $\mathbb{R}$, $g'(x) < 0$ ; $g$ est strictement décroissante de $0$ (limite en $-\infty$) à $-\infty$ (limite en $+\infty$).` }
          ]
        },
        {
          label: 'Partie A — Question 2 (0,25 pt)',
          items: [
            { body: r`D’après le tableau de variations, $g(]-\infty, +\infty[) = ]-\infty, 0[$, donc $\forall x \in \mathbb{R},\ g(x) < 0$.`, bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Partie B — Questions 1 à 3',
          items: [
            { ref: '1)', body: r`$f(x)$ existe si, et seulement si $\begin{cases} x \geq 0 \\ 1 + 2e^{x} > 0 \end{cases}$ ou $\begin{cases} x < 0 \\ x + 1 \neq 0 \\ \dfrac{3x-3}{x+1} \neq 0 \end{cases}$, c’est-à-dire si, et seulement si $x \geq 0$ ou $\begin{cases} x < 0 \\ x \neq -1 \end{cases}$, soit $x \in \mathbb{R} \setminus \{-1\}$. Donc $D_f = \mathbb{R} \setminus \{-1\}$.`, bareme: '0,5 pt' },
            { ref: '2)', body: r`$f(0) = \ln 3$.
$$\lim_{x \to 0^+} f(x) = \lim_{x \to 0^+} e^{-2x}\ln(1 + 2e^{x}) = \ln 3,$$
$$\lim_{x \to 0^-} f(x) = \lim_{x \to 0^-} \left(x + \ln\left|\frac{3x-3}{x+1}\right|\right) = \ln 3.$$
Donc $\lim_{x \to 0} f(x) = \ln 3 = f(0)$ : $f$ est continue en $0$.`, bareme: '0,5 pt' },
            { ref: '3)', body: r`$$f(x) = \begin{cases} e^{-2x}\ln(1 + 2e^{x}) & \text{si } x \geq 0 \\[1mm] x + \ln\left(\dfrac{3x-3}{x+1}\right) & \text{si } x < -1 \\[2mm] x + \ln\left(\dfrac{-3x+3}{x+1}\right) & \text{si } -1 < x < 0 \end{cases}$$`, bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Partie B — Question 4',
          items: [
            { ref: '4.a)', body: r`Supposons $-1 < x < 0$ ; alors $f(x) = x + \ln\left(\dfrac{-3x+3}{x+1}\right)$ et
$$\frac{f(x) - f(0)}{x - 0} = \frac{x + \ln\left(\dfrac{-3x+3}{x+1}\right) - \ln 3}{x} = 1 - \frac{\ln(1-x)}{-x} - \frac{\ln(1+x)}{x}.$$
Or $\lim_{x \to 0^-} \dfrac{\ln(1+x)}{x} = 1$ et $\lim_{x \to 0^-} \dfrac{\ln(1-x)}{-x} = \lim_{t \to 0^+} \dfrac{\ln(1+t)}{t} = 1$ en posant $t = -x$. Ainsi
$$\lim_{x \to 0^-} \frac{f(x) - f(0)}{x - 0} = 1 - 1 - 1 = -1.$$
$f$ est dérivable à gauche en $0$ et $f'_g(0) = -1$. Interprétation : $(C_f)$ admet au point d’abscisse $0$ une demi-tangente à gauche de coefficient directeur $-1$.`, bareme: '0,75 pt' },
            { ref: '4.b)', body: r`$f'_g(0) = -1 \neq f'_d(0) = -2\ln 3 + \dfrac{2}{3}$, donc $f$ n’est pas dérivable en $0$.`, bareme: '0,25 pt' }
          ]
        },
        {
          label: 'Partie B — Question 5',
          items: [
            { ref: '5.a)', body: r`$t = 1 + 2e^{x} \Longrightarrow e^{x} = \dfrac{t-1}{2} \Longrightarrow x = \ln\dfrac{t-1}{2}$, donc
$$e^{-2x} = \frac{1}{(e^{x})^2} = \frac{1}{\left(\dfrac{t-1}{2}\right)^2} = \frac{4}{(t-1)^2}$$
et
$$f(x) = \frac{4}{(t-1)^2}\ln t = \frac{4t}{(t-1)^2} \times \frac{\ln t}{t}.$$`, bareme: '0,5 pt' },
            { ref: '5.b)', body: r`$x \to +\infty \iff t \to +\infty$ ; $\lim_{t \to +\infty} \dfrac{4t}{(t-1)^2} = 0$ et $\lim_{t \to +\infty} \dfrac{\ln t}{t} = 0$, donc $\lim_{x \to +\infty} f(x) = 0$.
La droite d’équation $y = 0$ est asymptote horizontale à $(C_f)$ en $+\infty$.`, bareme: '0,75 pt' }
          ]
        },
        {
          label: 'Partie B — Questions 6 et 7',
          items: [
            { ref: '6)', body: r`Pour $x < -1$, $f(x) = x + \ln\left(\dfrac{3x-3}{x+1}\right)$ et $\lim_{x \to -\infty} f(x) = -\infty$.
Pour $x < 0$, $f(x) = x + \ln\left|\dfrac{3x-3}{x+1}\right|$ et $\lim_{x \to -1} f(x) = +\infty$.
La droite d’équation $x = -1$ est asymptote verticale à $(C_f)$.`, bareme: '0,75 pt' },
            { ref: '7)', body: r`Pour $x < -1$,
$$f(x) = x + \ln\left(\frac{3x-3}{x+1}\right) = x + \ln\left[3\left(\frac{x-1}{x+1}\right)\right] = x + \ln 3 + \ln\left(\frac{x-1}{x+1}\right),$$
or $\lim_{x \to -\infty} \ln\left(\dfrac{x-1}{x+1}\right) = 0$. Donc la droite $(D)$ d’équation $y = x + \ln 3$ est asymptote à $(C_f)$ en $-\infty$.`, bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Partie B — Questions 8 à 10',
          items: [
            { ref: '8.a)', body: r`Pour tout $x \in\, ]0, +\infty[$, $f(x) = e^{-2x}\ln(1 + 2e^{x})$, donc
$$f'(x) = -2e^{-2x}\ln(1 + 2e^{x}) + \frac{2e^{x}}{1 + 2e^{x}}\,e^{-2x} = 2e^{-2x}\left[\frac{e^{x}}{1 + 2e^{x}} - \ln(1 + 2e^{x})\right] = 2e^{-2x}\,g(x).$$`, bareme: '0,5 pt' },
            { ref: '8.b)', body: r`Pour tout $x \in\, ]-\infty, -1[\,\cup\,]-1, 0[$, $f(x) = x + \ln\left|\dfrac{3x-3}{x+1}\right|$, donc $f'(x) = \dfrac{x^2 + 1}{x^2 - 1}$.`, bareme: '0,5 pt' },
            { ref: '9)', body: r`Pour tout $x \in\, ]0, +\infty[$, $g(x) < 0 \Longrightarrow f'(x) < 0$. Pour tout $x \in\, ]-\infty, -1[\,\cup\,]-1, 0[$, $f'(x)$ est du signe de $x^2 - 1$. En résumé :
- $f'(x) > 0 \iff x \in\, ]-\infty, -1[$ ;
- $f'(x) < 0 \iff x \in\, ]-1, 0[\,\cup\,]0, +\infty[$.

Tableau de variations de $f$ : $f$ est strictement croissante sur $]-\infty, -1[$, de $-\infty$ à $+\infty$ ; strictement décroissante sur $]-1, 0]$, de $+\infty$ à $\ln 3$, puis sur $[0, +\infty[$, de $\ln 3$ à $0$. La dérivée n’existe pas en $0$ (demi-tangentes distinctes).`, bareme: '0,75 pt' },
            { ref: '10)', body: r`Construction de $(C_f)$ avec ses asymptotes : la droite $y = 0$ en $+\infty$, la droite $x = -1$ et la droite $(D) : y = x + \ln 3$ en $-\infty$ (figure non reproduite).`, bareme: '0,75 pt' }
          ]
        },
        {
          label: 'Partie C',
          items: [
            { ref: '1)', body: r`La fonction $h$ est continue et strictement croissante sur $]-\infty, -1[$, donc $h$ est une bijection de $]-\infty, -1[$ sur $h(]-\infty, -1[) = ]-\infty, +\infty[ = \mathbb{R}$.`, bareme: '0,25 pt' },
            { ref: '2)', body: r`$(C_{h^{-1}})$ est la symétrique de $(C_h)$ par rapport à la droite d’équation $y = x$ ; ses asymptotes sont les symétriques de celles de $(C_h)$ : la droite $y = -1$ (symétrique de $x = -1$) et la droite $y = x - \ln 3$ (symétrique de $y = x + \ln 3$). Tracé dans le même repère, comme sur la figure précédente (figure non reproduite).`, bareme: '0,75 pt' }
          ]
        }
      ],
      erratum: r`dans la question 2 de la partie B, le corrigé écrit « $\lim_{x \to 0^-} f(x) = \lim_{x \to 0^+} \left(x + \ln\left|\dfrac{3x-3}{x+1}\right|\right)$ » : la limite à gauche est bien $\lim_{x \to 0^-}$, comme corrigé ici. La question 8.b) du corrigé ne détaille pas le calcul ; pour $x \neq -1$, $x < 0$ : $f(x) = x + \ln|3x-3| - \ln|x+1|$ donne $f'(x) = 1 + \dfrac{3}{3x-3} - \dfrac{1}{x+1} = 1 + \dfrac{1}{x-1} - \dfrac{1}{x+1} = 1 + \dfrac{2}{x^2-1} = \dfrac{x^2+1}{x^2-1}$. Valeur de contrôle : $f'_d(0) = -2\ln 3 + \dfrac{2}{3} \approx -1{,}53 \neq f'_g(0) = -1$.`
    }
  ]
};
