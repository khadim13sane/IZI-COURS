/**
 * BAC 2025, Sciences physiques S1-S1A-S3, 1er groupe, session normale (Office du Baccalauréat, code 2025GS18NA0123).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2025/epreuve__Epreuves-SCPH-S1-1erGr__2025-07_sujet-S1_SCPH-2025.pdf
 *   scripts/pdfs/officedubac/2025/corrige__Corrige-SCPH-S1-1erGr__2025-07_corrigeS1_PC2025-1.pdf
 * Concordance vérifiée : même code 2025GS18NA0123, même série S1-S1A-S3 coef. 8, durée 4 h, mêmes 5 exercices (2,75 + 3,25 + 5 + 5 + 4 = 20 pts).
 * Les figures (courbes [AH](t), v([AH]), peptide P, orbites Gaindesat-1A, circuit RL, oscillogrammes, droites granite A/B) ne sont pas reproduites :
 * les valeurs lues dessus dans le corrigé officiel sont rappelées dans le texte.
 */
const r = String.raw;

export const BAC_S1_PC_2025_OFFICE = {
  id: 'bac-s1-pc-2025-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'physique-chimie',
  subjectSlug: 'physique-chimie',
  subjectLabel: 'Physique-Chimie',
  typeEpreuve: 'sciences',
  series: 'Terminale S1 · S1A · S3',
  seriesCodes: ['S1'],
  year: 2025,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2025 — Sciences physiques S1-S1A-S3 · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 8,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2025, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète en cinq exercices : cinétique de l’acide méthanoïque, acides α-aminés et peptide, mise en orbite du satellite sénégalais Gaindesat-1A, dipôle RL (Lycée Limamoulaye), et datation Rubidium-Strontium de deux roches granitiques.',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2025',
    groupe: 'Épreuve du 1er groupe',
    code: '2025GS18NA0123',
    duree: '4 heures',
    series: 'S1 – S1A – S3',
    coef: 'Coef. 8',
    discipline: 'S C I E N C E S   P H Y S I Q U E S',
    notice: ''
  },
  exercises: [
    {
      id: 'bac-s1-pc25o-ex1',
      title: 'EXERCICE 1 — Cinétique chimique (acide méthanoïque)',
      pointsLabel: '02,75 points',
      introBlock: r`L’acide méthanoïque ou acide formique de formule $\mathrm{HCOOH}$ est le plus simple des acides carboxyliques. Il est utilisé dans beaucoup de domaines : textile, insecticide, additif alimentaire… Il peut réagir avec le dibrome selon la réaction d’équation-bilan :
$$\mathrm{Br}_2(g) + \mathrm{HCOOH}(aq) \longrightarrow 2\,\mathrm{Br}^-(aq) + 2\,\mathrm{H}^+(aq) + \mathrm{CO}_2(g)$$
La réaction est lente et totale. Un professeur de chimie propose à ses élèves de passer par deux méthodes pour déterminer le temps de demi-réaction de cette transformation chimique. Ils se constituent en deux groupes.`,
      parts: [
        {
          title: '1.1. Méthode du premier groupe',
          statement: r`Le premier groupe réalise un mélange équimolaire constitué d’une solution aqueuse de dibrome ($\mathrm{Br}_2$) et d’acide méthanoïque, noté $\mathrm{AH}$. Le suivi cinétique permet de tracer la courbe $[\mathrm{AH}] = f(t)$ (figure 1 : à $t = 0$, $[\mathrm{AH}]_0 = 12{,}0 \times 10^{-3}\ \text{mol.L}^{-1}$ ; la concentration décroît exponentiellement jusqu’à environ $3 \times 10^{-3}\ \text{mol.L}^{-1}$ à $t = 400\ \text{s}$).`,
          questions: [
            { num: '1.1.1.', text: r`Définir la vitesse volumique instantanée de disparition de l’acide méthanoïque.`, bareme: '0,25 pt' },
            { num: '1.1.2.', text: r`Déterminer graphiquement la valeur de cette vitesse aux dates $t_1 = 50\ \text{s}$ et $t_2 = 250\ \text{s}$.`, bareme: '0,5 pt' },
            { num: '1.1.3.', text: r`Comment varie la vitesse instantanée de disparition de l’acide méthanoïque ? Justifier.`, bareme: '0,25 pt' },
            { num: '1.1.4.', text: r`Déterminer graphiquement le temps de demi-réaction $t_{1/2}$.`, bareme: '0,25 pt' }
          ]
        },
        {
          title: '1.2. Méthode du deuxième groupe',
          statement: r`À l’aide d’une interface informatique, le deuxième groupe dresse le tableau de mesures :
- $[\mathrm{AH}] \times 10^{-3}\ (\text{mol.L}^{-1})$ : $12{,}00$ ; $10{,}10$ ; $8{,}46$ ; $7{,}10$ ; $5{,}96$ ; $5{,}00$ ; $4{,}20$ ; $3{,}53$ ; $2{,}96$
- $v(\mathrm{AH}) \times 10^{-5}\ (\text{mol.L}^{-1}.\text{s}^{-1})$ : $4{,}20$ ; $3{,}52$ ; $2{,}96$ ; $2{,}49$ ; $2{,}09$ ; $1{,}75$ ; $1{,}48$ ; $1{,}23$ ; $1{,}04$`,
          questions: [
            { num: '1.2.1.1.', text: r`Tracer la courbe de variation de la vitesse de disparition en fonction de la concentration : $v(\mathrm{AH}) = f([\mathrm{AH}])$. Échelles : en abscisse $1\ \text{cm}$ pour $1{,}00 \times 10^{-3}\ \text{mol.L}^{-1}$ ; en ordonnée $1\ \text{cm}$ pour $0{,}25 \times 10^{-5}\ \text{mol.L}^{-1}.\text{s}^{-1}$.`, bareme: '0,25 pt' },
            { num: '1.2.1.2.', text: r`L’équation de la courbe est de la forme $v(\mathrm{AH}) = k\,[\mathrm{AH}]$. Déterminer le coefficient $k$.`, bareme: '0,25 pt' },
            { num: '1.2.2.', text: r`La vitesse volumique de disparition de l’acide méthanoïque est $v(\mathrm{AH}) = -\dfrac{d[\mathrm{AH}]}{dt}$. Établir l’équation différentielle régissant la variation de $[\mathrm{AH}]$. Montrer que la solution est $[\mathrm{AH}] = C_0 e^{-kt}$ avec $C_0 = 12{,}00 \times 10^{-3}\ \text{mol.L}^{-1}$.`, bareme: '0,5 pt' },
            { num: '1.2.3.', text: r`Déterminer le temps de demi-réaction $t_{1/2}$.`, bareme: '0,25 pt' },
            { num: '1.3.', text: r`Comparer les valeurs des temps de demi-réaction trouvées par les deux groupes puis commenter.`, bareme: '0,25 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: '1.1. Méthode du premier groupe',
          items: [
            { ref: '1.1.1.', body: r`La vitesse volumique de disparition $v_d(\mathrm{AH})$ est égale à l’opposé de la dérivée première par rapport au temps de la concentration molaire volumique de l’acide méthanoïque : $v = -\dfrac{d[\mathrm{AH}]}{dt}$.`, bareme: '0,25 pt' },
            { ref: '1.1.2.', body: r`Par lecture des tangentes sur la figure 1 : $v_d(\mathrm{AH})_{50\text{s}} = \dfrac{1{,}9 \times 10^{-3}}{50} \approx 3{,}8 \times 10^{-5}\ \text{mol.L}^{-1}.\text{s}^{-1}$ et $v_d(\mathrm{AH})_{250\text{s}} = \dfrac{4 \times 10^{-3}}{200} \approx 2{,}0 \times 10^{-5}\ \text{mol.L}^{-1}.\text{s}^{-1}$.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '1.1.3.', body: r`La vitesse de disparition **diminue** au cours du temps. Le facteur cinétique responsable est la diminution des **concentrations molaires des réactifs**.`, bareme: '0,25 pt' },
            { ref: '1.1.4.', body: r`Le temps de demi-réaction est la durée au bout de laquelle $[\mathrm{AH}] = C_0/2 = 6{,}0 \times 10^{-3}\ \text{mol.L}^{-1}$. Graphiquement, on trouve $\tau \approx 198\ \text{s}$.`, bareme: '0,25 pt' }
          ]
        },
        {
          label: '1.2 & 1.3. Méthode du deuxième groupe et comparaison',
          items: [
            { ref: '1.2.1.1.', body: r`Tracé de la droite linéaire passant par l’origine $v(\mathrm{AH}) = f([\mathrm{AH}])$.`, bareme: '0,25 pt' },
            { ref: '1.2.1.2.', body: r`$k = \dfrac{\Delta v(\mathrm{AH})}{\Delta [\mathrm{AH}]} = \dfrac{(1{,}04 - 4{,}20) \times 10^{-5}}{(2{,}96 - 12{,}00) \times 10^{-3}} = 0{,}35 \times 10^{-2}\ \text{s}^{-1}$, d’où $v(\mathrm{AH}) = 0{,}35 \times 10^{-2}\,[\mathrm{AH}]$.`, bareme: '0,25 pt' },
            { ref: '1.2.2.', body: r`$-\dfrac{d[\mathrm{AH}]}{dt} = k\,[\mathrm{AH}] \Rightarrow \dfrac{d[\mathrm{AH}]}{dt} + k\,[\mathrm{AH}] = 0$. En séparant les variables : $\int_{C_0}^{[\mathrm{AH}]} \dfrac{d[\mathrm{AH}]}{[\mathrm{AH}]} = \int_0^t (-k)\,dt \Rightarrow \ln\dfrac{[\mathrm{AH}]}{C_0} = -kt \Rightarrow [\mathrm{AH}] = C_0 e^{-kt}$.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '1.2.3.', body: r`Pour $[\mathrm{AH}] = \dfrac{C_0}{2}$ : $\dfrac{C_0}{2} = C_0 e^{-k\tau} \Rightarrow \tau = \dfrac{\ln 2}{k} = \dfrac{\ln 2}{0{,}35 \times 10^{-2}} \approx 198\ \text{s}$.`, bareme: '0,25 pt' },
            { ref: '1.3.', body: r`Les valeurs des temps de demi-réaction trouvées par les deux groupes sont identiques ($\approx 198\ \text{s}$) : les deux méthodes utilisées sont concordantes.`, bareme: '0,25 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s1-pc25o-ex2',
      title: 'EXERCICE 2 — Acides α-aminés et peptide',
      pointsLabel: '03,25 points',
      introBlock: r`Les protéines sont des assemblages tridimensionnels d’acides α-aminés. On donne la formule semi-développée d’un tétrapeptide $(P)$ :
$$\mathrm{H}_3\mathrm{C}\text{–}\mathrm{CH}(\mathrm{CH}_3)\text{–}\mathrm{CH}(\mathrm{NH}_2)\text{–}\mathrm{CO}\text{–}\mathrm{NH}\text{–}\mathrm{CH}(\mathrm{CH}(\mathrm{CH}_3)_2)\text{–}\mathrm{CO}\text{–}\mathrm{NH}\text{–}\mathrm{CH}(\mathrm{CH}_2\text{–}\mathrm{C}_6\mathrm{H}_5)\text{–}\mathrm{CO}\text{–}\mathrm{NH}\text{–}\mathrm{CH}_2\text{–}\mathrm{COOH}$$
L’hydrolyse du peptide $(P)$ produit quatre acides α-aminés $(A_1)$, $(A_2)$, $(A_3)$ et $(A_4)$. La décarboxylation de $(A_1)$ donne une amine primaire saturée non cyclique $(B)$ dont le rapport entre les masses d’hydrogène et de carbone vaut $r = \dfrac{11}{48}$. La molécule de $(A_3)$ ne renferme pas de carbone asymétrique et celle de $(A_2)$ possède un noyau aromatique.`,
      parts: [
        {
          title: 'Questions',
          questions: [
            { num: '2.1.', text: r`Retrouver, justification à l’appui, les formules semi-développées des acides α-aminés $(A_1)$, $(A_2)$, $(A_3)$ et $(A_4)$.`, bareme: '1 pt' },
            { num: '2.2.', text: r`Donner le nom du composé $(A_1)$ dans la nomenclature systématique.`, bareme: '0,25 pt' },
            { num: '2.3.', text: r`Donner la formule semi-développée et le nom de l’amine $(B)$.`, bareme: '0,5 pt' },
            { num: '2.4.1.', text: r`On considère un mélange équimolaire de $(A_3)$ et $(A_4)$. Quelle est la molécule libérée lors de leur condensation ?`, bareme: '0,25 pt' },
            { num: '2.4.2.', text: r`Écrire l’équation-bilan de la réaction de formation du dipeptide $(A_3\text{–}A_4)$, sachant que $A_4$ est l’acide α-aminé N-terminal. Encadrer la liaison peptidique.`, bareme: '0,5 pt' },
            { num: '2.5.1.', text: r`En solution aqueuse, $(A_2)$ donne un Zwittérion (Amphion). Écrire les équations des réactions de l’Amphion avec l’eau montrant ses propriétés acido-basiques.`, bareme: '0,5 pt' },
            { num: '2.5.2.', text: r`Les valeurs de $pK_a$ des couples du Zwittérion sont $pK_{a1} = 2{,}4$ et $pK_{a2} = 9{,}8$. Quelle est l’espèce prépondérante si le $pH$ de la solution de $A_2$ vaut $6{,}1$ ? Justifier.`, bareme: '0,25 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé officiel · Exercice 2',
          items: [
            { ref: '2.1.', body: r`$(A_3)$ sans carbone asymétrique : $\mathrm{H}_2\mathrm{N}\text{–}\mathrm{CH}_2\text{–}\mathrm{COOH}$ (glycine). $(A_2)$ à noyau phényle : $\mathrm{C}_6\mathrm{H}_5\text{–}\mathrm{CH}_2\text{–}\mathrm{CH}(\mathrm{NH}_2)\text{–}\mathrm{COOH}$ (phénylalanine). Pour l’amine $(B)$ de formule $\mathrm{C}_n\mathrm{H}_{2n+3}\mathrm{N}$ : $\dfrac{2n+3}{12n} = \dfrac{11}{48} \Rightarrow 96n + 144 = 132n \Rightarrow 36n = 144 \Rightarrow n = 4$. L’amine a 4 carbones, donc $(A_1)$ en a 5 : $\mathrm{CH}_3\text{–}\mathrm{CH}(\mathrm{CH}_3)\text{–}\mathrm{CH}(\mathrm{NH}_2)\text{–}\mathrm{COOH}$ (valine) ; $(A_4)$ possède la même formule semi-développée.`, bareme: '1 pt' },
            { ref: '2.2.', body: r`Nom officiel de $(A_1)$ : **acide 2-amino-3-méthylbutanoïque**.`, bareme: '0,25 pt' },
            { ref: '2.3.', body: r`Amine $(B)$ : $\mathrm{CH}_3\text{–}\mathrm{CH}(\mathrm{CH}_3)\text{–}\mathrm{CH}_2\text{–}\mathrm{NH}_2$, nom : **2-méthylpropan-1-amine**.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '2.4.1.', body: r`La molécule libérée lors de la condensation est l’eau ($\mathrm{H}_2\mathrm{O}$).`, bareme: '0,25 pt' },
            { ref: '2.4.2.', body: r`Avec $A_4$ N-terminal : $\mathrm{CH}_3\text{–}\mathrm{CH}(\mathrm{CH}_3)\text{–}\mathrm{CH}(\mathrm{NH}_2)\text{–}\mathrm{COOH} + \mathrm{H}_2\mathrm{N}\text{–}\mathrm{CH}_2\text{–}\mathrm{COOH} \longrightarrow \mathrm{CH}_3\text{–}\mathrm{CH}(\mathrm{CH}_3)\text{–}\mathrm{CH}(\mathrm{NH}_2)\text{–}[\mathrm{CO}\text{–}\mathrm{NH}]\text{–}\mathrm{CH}_2\text{–}\mathrm{COOH} + \mathrm{H}_2\mathrm{O}$ (liaison peptidique $-\mathrm{CO}\text{–}\mathrm{NH}-$ encadrée).`, bareme: '0,5 pt' },
            { ref: '2.5.1.', body: r`Amphion acide : $\mathrm{C}_6\mathrm{H}_5\text{–}\mathrm{CH}_2\text{–}\mathrm{CH}(\mathrm{NH}_3^+)\text{–}\mathrm{COO}^- + \mathrm{H}_2\mathrm{O} \rightleftharpoons \mathrm{C}_6\mathrm{H}_5\text{–}\mathrm{CH}_2\text{–}\mathrm{CH}(\mathrm{NH}_2)\text{–}\mathrm{COO}^- + \mathrm{H}_3\mathrm{O}^+$. Amphion base : $\mathrm{C}_6\mathrm{H}_5\text{–}\mathrm{CH}_2\text{–}\mathrm{CH}(\mathrm{NH}_3^+)\text{–}\mathrm{COO}^- + \mathrm{H}_2\mathrm{O} \rightleftharpoons \mathrm{C}_6\mathrm{H}_5\text{–}\mathrm{CH}_2\text{–}\mathrm{CH}(\mathrm{NH}_3^+)\text{–}\mathrm{COOH} + \mathrm{OH}^-$.`, bareme: '2 × 0,25 pt' },
            { ref: '2.5.2.', body: r`D’après le diagramme de prédominance ($pK_{a1} = 2{,}4 < pH = 6{,}1 < pK_{a2} = 9{,}8$), le **Zwittérion $Z$** est l’espèce majoritaire.`, bareme: '0,25 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s1-pc25o-ex3',
      title: 'EXERCICE 3 — Le satellite sénégalais Gaindesat-1A',
      pointsLabel: '05 points',
      introBlock: r`Le Sénégal a lancé son tout premier satellite, **Gaindesat-1A**, le 16 août 2024 depuis Vandenberg en Californie (fusée Falcon 9).
**Données :** rayon de la Terre $R = 6{,}4 \times 10^6\ \text{m}$ ; période de rotation de la Terre $T_0 = 86\,164\ \text{s}$ ; masse de la Terre $M = 6{,}0 \times 10^{24}\ \text{kg}$ ; $g = 9{,}8\ \text{m.s}^{-2}$ ; constante de gravitation $K = 6{,}67 \times 10^{-11}\ \text{(SI)}$.`,
      parts: [
        {
          title: '3.1. Mise en orbite polaire du satellite Gaindesat-1A ($h = 550\ \text{km}$)',
          questions: [
            { num: '3.1.1.', text: r`Sur un schéma clair, représenter la force gravitationnelle s’exerçant sur le satellite à l’altitude $h$ ainsi que le vecteur unitaire $\vec{u}$ centrifuge par rapport à la Terre.`, bareme: '0,5 pt' },
            { num: '3.1.2.', text: r`Montrer que le mouvement de Gaindesat en orbite à l’altitude $h$ est circulaire uniforme.`, bareme: '0,5 pt' },
            { num: '3.1.3.', text: r`Établir l’expression de sa vitesse $V$ en fonction de $K$, $M$, $R$ et $h$. Faire l’application numérique.`, bareme: '0,5 pt' },
            { num: '3.1.4.', text: r`Déterminer la période de révolution du satellite Gaindesat-1A.`, bareme: '0,5 pt' }
          ]
        },
        {
          title: '3.2. La position idéale pour lancer le satellite',
          questions: [
            { num: '3.2.1.', text: r`Montrer que l’énergie cinétique du satellite à la surface terrestre en un point $P$ de latitude $\lambda$ s’exprime par $E_c = \dfrac{1}{2}m\left(\dfrac{2\pi R}{T_0}\right)^2\cos^2\lambda$.`, bareme: '0,5 pt' },
            { num: '3.2.2.', text: r`En prenant l’état de référence de l’énergie potentielle de gravitation à l’infini, exprimer l’énergie mécanique $E_m$ du satellite sur la surface de la Terre en fonction de $\lambda$, $m$, $M$, $R$, $T_0$ et $K$.`, bareme: '0,5 pt' },
            { num: '3.2.3.1.', text: r`Donner l’expression de l’énergie mécanique du satellite sur une orbite de rayon $r$ en fonction de $r$, $K$, $M$ et $m$. En déduire l’énergie fournie par le lanceur pour le mettre sur orbite.`, bareme: '0,75 pt' },
            { num: '3.2.3.2.', text: r`Pour minimiser l’énergie de mise en orbite, lequel des sites suivants est le plus favorable : Kourou ($\lambda_K = 5°$), Vandenberg ($\lambda_V = 34°$) ou Baïkonour ($\lambda_B = 46°$) ?`, bareme: '0,25 pt' },
            { num: '3.2.4.1.', text: r`Le lanceur communique au satellite à partir de $P$ une vitesse $V_0$. En utilisant la conservation de l’énergie mécanique, établir $V_0^2 = a + b\cos^2\lambda$ où $a$ et $b$ sont des constantes à déterminer.`, bareme: '0,5 pt' },
            { num: '3.2.4.2.', text: r`Déterminer la vitesse $V_0$ depuis Vandenberg ($\lambda_V = 34°$) permettant d’atteindre l’altitude $h = 550\ \text{km}$.`, bareme: '0,5 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: '3.1. Orbite polaire',
          items: [
            { ref: '3.1.1.', body: r`Schéma : vecteur unitaire $\vec{u}$ radial dirigé vers l’extérieur (centrifuge), force $\vec{F}_g$ centripète (dirigée vers le centre de la Terre), vecteur vitesse $\vec{V}$ tangent à la trajectoire.`, bareme: '0,5 pt' },
            { ref: '3.1.2.', body: r`Dans le référentiel géocentrique supposé galiléen, le TCI donne $\vec{F}_g = m\vec{a}$, soit $\dfrac{KMm}{r^2}\vec{u}_n = m\dfrac{dV}{dt}\vec{u}_t + m\dfrac{V^2}{r}\vec{u}_n$. Par projection sur $\vec{u}_t$ : $\dfrac{dV}{dt} = 0 \Rightarrow V = \text{constante}$, le mouvement est circulaire uniforme.`, bareme: '0,5 pt' },
            { ref: '3.1.3.', body: r`$\dfrac{KMm}{r^2} = m\dfrac{V^2}{r} \Rightarrow V = \sqrt{\dfrac{KM}{R+h}} = \sqrt{\dfrac{6{,}67 \times 10^{-11} \times 6{,}0 \times 10^{24}}{6{,}4 \times 10^6 + 550 \times 10^3}} \approx 7\,588{,}3\ \text{m.s}^{-1}$.`, bareme: '0,5 pt' },
            { ref: '3.1.4.', body: r`$T = \dfrac{2\pi(R+h)}{V} = \dfrac{2 \times 3{,}14 \times 6{,}95 \times 10^6}{7\,588{,}3} \approx 5\,751{,}75\ \text{s} \approx 1{,}6\ \text{h}$.`, bareme: '0,5 pt' }
          ]
        },
        {
          label: '3.2. Position idéale de lancement',
          items: [
            { ref: '3.2.1.', body: r`La vitesse d’entraînement à la latitude $\lambda$ vaut $v = r\omega = R\cos\lambda \cdot \dfrac{2\pi}{T_0}$, d’où $E_c = \dfrac{1}{2}mv^2 = \dfrac{1}{2}m\left(\dfrac{2\pi R}{T_0}\right)^2\cos^2\lambda$.`, bareme: '0,5 pt' },
            { ref: '3.2.2.', body: r`$E_m = E_c + E_p = \dfrac{1}{2}mR^2\cos^2\lambda\cdot\dfrac{4\pi^2}{T_0^2} - \dfrac{KMm}{R}$.`, bareme: '0,5 pt' },
            { ref: '3.2.3.1.', body: r`Sur orbite : $E_m = \dfrac{1}{2}mv^2 - \dfrac{KMm}{r} = -\dfrac{KMm}{2r}$ (0,25 pt). Énergie fournie : $\Delta E = -\dfrac{KMm}{2r} + \dfrac{KMm}{R} - \dfrac{2\pi^2 m R^2}{T_0^2}\cos^2\lambda$ (0,5 pt).`, bareme: '0,75 pt' },
            { ref: '3.2.3.2.', body: r`$\Delta E$ est minimale pour $\cos^2\lambda$ maximal ($\lambda = 0°$) : le site le plus favorable est **Kourou en Guyane** ($\lambda_K = 5°$).`, bareme: '0,25 pt' },
            { ref: '3.2.4.1.', body: r`$\dfrac{1}{2}mV_0^2 = \Delta E \Rightarrow V_0^2 = KM\left(\dfrac{2}{R} - \dfrac{1}{R+h}\right) - \dfrac{4\pi^2 R^2}{T_0^2}\cos^2\lambda$, avec $a = KM\left(\dfrac{2}{R} - \dfrac{1}{R+h}\right)$ et $b = -\dfrac{4\pi^2 R^2}{T_0^2}$.`, bareme: '0,5 pt' },
            { ref: '3.2.4.2.', body: r`Corrigé PDF officiel : $V_0 = 6{,}73 \times 10^7\ \text{m.s}^{-1}$ (voir note de vérification ci-dessous : il s’agit de $V_0^2$, d’où $V_0 \approx 8{,}20 \times 10^3\ \text{m.s}^{-1}$).`, bareme: '0,5 pt' }
          ]
        }
      ],
      erratum: r`à la question 3.2.4.2, le corrigé officiel écrit « $V_0 = 6{,}73 \times 10^7\ \text{m.s}^{-1}$ » alors que l’expression numérique posée calcule $V_0^2 \approx 6{,}73 \times 10^7\ \text{m}^2.\text{s}^{-2}$ (oubli de la racine carrée). En prenant la racine carrée, on obtient $V_0 = \sqrt{6{,}73 \times 10^7} \approx 8\,204\ \text{m.s}^{-1} \approx 8{,}20\ \text{km.s}^{-1}$, valeur physiquement cohérente avec la vitesse orbitale $V = 7{,}59\ \text{km.s}^{-1}$.`
    },
    {
      id: 'bac-s1-pc25o-ex4',
      title: 'EXERCICE 4 — Dipôle RL (Lycée Limamoulaye)',
      pointsLabel: '05 points',
      introBlock: r`Un groupe d’élèves de Terminale S1 au Lycée Limamoulaye de Dakar réalise un circuit en série comprenant un générateur idéal de f.é.m. $E$, un conducteur ohmique de résistance $R$, une bobine d’inductance $L = 0{,}18\ \text{H}$ et de résistance interne $r$, et un interrupteur $K$ fermé à $t_0 = 0\ \text{s}$.`,
      parts: [
        {
          title: '4.1. Équation différentielle et expressions des tensions',
          questions: [
            { num: '4.1.1.', text: r`Montrer que $u_R$ vérifie $\dfrac{du_R}{dt} + \beta u_R = \gamma$ avec $\beta$ et $\gamma$ à expliciter.`, bareme: '0,5 pt' },
            { num: '4.1.2.', text: r`Montrer que la solution est $u_R(t) = A\left(1 - e^{-t/\tau}\right)$ avec $A$ et $\tau$ à exprimer.`, bareme: '0,5 pt' },
            { num: '4.1.3.', text: r`Montrer que $u_B(t) = \left(r + R e^{-t/\tau}\right)I_p$, où $I_p$ est l’intensité en régime permanent.`, bareme: '0,5 pt' }
          ]
        },
        {
          title: '4.2 à 4.4. Oscillogrammes et bilan énergétique',
          statement: r`Sur l’oscilloscope (figure 5 : voie X pour $u_R$, voie Y inversée pour $u_B$), la courbe 1 décroît de $9{,}0\ \text{V}$ à $1{,}8\ \text{V}$ ; la courbe 2 croît de $0\ \text{V}$ à $7{,}2\ \text{V}$. Les deux courbes se croisent à $t_1 = 4\ \text{ms}$ ; à $t = 2\tau = 8\ \text{ms}$, $u_R(2\tau) \approx 6{,}2\ \text{V}$.`,
          questions: [
            { num: '4.2.1.', text: r`Reprendre le schéma du montage en indiquant les branchements de l’oscilloscope.`, bareme: '0,5 pt' },
            { num: '4.2.2.', text: r`Identifier la courbe correspondant à $u_R$. Justifier.`, bareme: '0,25 pt' },
            { num: '4.2.3.', text: r`Quel phénomène physique se produit-il dans le circuit ?`, bareme: '0,25 pt' },
            { num: '4.2.4.1.', text: r`Déterminer graphiquement les valeurs de $E$ et de la constante de temps $\tau$.`, bareme: '0,5 pt' },
            { num: '4.2.4.2.', text: r`Déterminer la date $t_1$ où $u_R(t) = u_B(t)$ ; en déduire $r = 0{,}26\,R$.`, bareme: '0,5 pt' },
            { num: '4.2.5.', text: r`Déterminer les valeurs de $R$ et $r$.`, bareme: '0,5 pt' },
            { num: '4.3.', text: r`Déterminer l’énergie magnétique stockée dans la bobine à la date $t = 2\tau$.`, bareme: '0,5 pt' },
            { num: '4.4.', text: r`Déterminer la quantité d’énergie électrique dissipée par effet Joule entre $t_0 = 0$ et $t' = \tau$.`, bareme: '0,5 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: '4.1. Équation différentielle',
          items: [
            { ref: '4.1.1.', body: r`Loi d’additivité : $E = (R+r)i + L\dfrac{di}{dt}$. Avec $u_R = Ri$, on obtient $\dfrac{du_R}{dt} + \dfrac{R+r}{L}u_R = \dfrac{RE}{L}$, d’où $\beta = \dfrac{R+r}{L}$ et $\gamma = \dfrac{RE}{L}$.`, bareme: '2 × 0,25 pt' },
            { ref: '4.1.2.', body: r`Solution générale $u_R(t) = K e^{-\beta t} + \dfrac{\gamma}{\beta}$. Avec $u_R(0) = 0$ : $u_R(t) = A\left(1 - e^{-t/\tau}\right)$ avec $A = \dfrac{RE}{R+r}$ et $\tau = \dfrac{L}{R+r}$.`, bareme: '2 × 0,25 pt' },
            { ref: '4.1.3.', body: r`Avec $I_p = \dfrac{E}{R+r}$ et $i(t) = I_p(1 - e^{-t/\tau})$ : $u_B(t) = ri + L\dfrac{di}{dt} = rI_p(1 - e^{-t/\tau}) + E e^{-t/\tau} = \left(r + R e^{-t/\tau}\right)I_p$.`, bareme: '0,5 pt' }
          ]
        },
        {
          label: '4.2 à 4.4. Exploitation graphique et énergies',
          items: [
            { ref: '4.2.1.', body: r`Masse de l’oscilloscope entre le résistor $R$ et la bobine $(L, r)$, voie X à l’autre borne de $R$, voie Y (inversée) à l’autre borne de la bobine.`, bareme: '0,5 pt' },
            { ref: '4.2.2.', body: r`La **courbe 2** correspond à $u_R$ car à $t_0 = 0$, $i(0) = 0 \Rightarrow u_R(0) = 0$.`, bareme: '0,25 pt' },
            { ref: '4.2.3.', body: r`Il s’agit du phénomène d’**auto-induction**.`, bareme: '0,25 pt' },
            { ref: '4.2.4.1.', body: r`$E = u_{R\infty} + u_{B\infty} = 7{,}2 + 1{,}8 = 9{,}0\ \text{V}$ (ou $u_B(0) = 9\ \text{V}$). À $t = \tau$, $u_R(\tau) = 0{,}63\,u_{R\max} = 4{,}5\ \text{V}$, d’où $\tau = 4\ \text{ms}$.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '4.2.4.2.', body: r`$t_1 = \tau = 4\ \text{ms}$. $u_R(\tau) = u_B(\tau) \Rightarrow (r + Re^{-1})I_p = RI_p(1 - e^{-1}) \Rightarrow r = R\left(1 - \dfrac{2}{e}\right) \approx 0{,}26\,R$.`, bareme: '0,5 pt' },
            { ref: '4.2.5.', body: r`$\tau = \dfrac{L}{1{,}26\,R} \Rightarrow R = \dfrac{0{,}18}{1{,}26 \times 4 \times 10^{-3}} = 35{,}7\ \Omega \approx 36\ \Omega$ et $r = 0{,}26\,R \approx 9{,}3\ \Omega$.`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '4.3.', body: r`$E_{\text{mag}} = \dfrac{1}{2}Li^2 = \dfrac{1}{2}L\dfrac{u_R^2}{R^2} = 0{,}5 \times 0{,}18 \times \dfrac{(6{,}2)^2}{(35{,}7)^2} = 2{,}7 \times 10^{-3}\ \text{J} = 2{,}7\ \text{mJ}$.`, bareme: '0,5 pt' },
            { ref: '4.4.', body: r`$E_J = \int_0^{\tau} (R+r)i^2\,dt = \dfrac{E^2}{R+r}\int_0^{\tau} (1 - e^{-t/\tau})^2\,dt = \dfrac{E^2 \tau}{R+r}\left[1 + 2e^{-1} - \dfrac{1}{2}e^{-2} - 2 + \dfrac{1}{2}\right] = \dfrac{9^2 \times 4 \times 10^{-3}}{45} \times 0{,}168 \approx 1{,}17 \times 10^{-3}\ \text{J}$.`, bareme: '0,5 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-s1-pc25o-ex5',
      title: 'EXERCICE 5 — Datation par le couple Rubidium-Strontium',
      pointsLabel: '04 points',
      introBlock: r`Le laboratoire de Géochronologie de Belgique reçoit deux roches granitiques A et B et utilise la méthode Rubidium-Strontium. Le rubidium $^{87}_{37}\mathrm{Rb}$ (constante radioactive $\lambda = 1{,}42 \times 10^{-11}\ \text{an}^{-1}$) se désintègre en strontium stable $^{87}_{38}\mathrm{Sr}$. L’isotope $^{86}_{38}\mathrm{Sr}$ sert de référence stable.`,
      parts: [
        {
          title: 'Questions',
          statement: r`On définit $u = \dfrac{N(^{87}_{37}\mathrm{Rb})}{N(^{86}_{38}\mathrm{Sr})}$ et $v = \dfrac{N(^{87}_{38}\mathrm{Sr})}{N(^{86}_{38}\mathrm{Sr})}$. Les droites $v(u)$ (figure 6) ont toutes deux une ordonnée à l’origine $b = 0{,}72$ ; la droite du granite A atteint $v \approx 0{,}95$ et celle du granite B atteint $v \approx 0{,}85$ pour $u = 28$.`,
          questions: [
            { num: '5.1.', text: r`Écrire l’équation de désintégration du noyau $^{87}_{37}\mathrm{Rb}$. Donner, en le justifiant, le type de radioactivité.`, bareme: '0,5 pt' },
            { num: '5.2.', text: r`Montrer que le nombre de noyaux de strontium 87 formés de $t_0 = 0$ à $t$ vaut $N^*(^{87}_{38}\mathrm{Sr}) = N(^{87}_{37}\mathrm{Rb})(e^{\lambda t} - 1)$.`, bareme: '0,5 pt' },
            { num: '5.3.', text: r`Donner l’expression du nombre total $N(^{87}_{38}\mathrm{Sr})$ à l’instant $t$ en fonction de $N(^{87}_{37}\mathrm{Rb})$, $N_0(^{87}_{38}\mathrm{Sr})$, $\lambda$ et $t$.`, bareme: '0,75 pt' },
            { num: '5.4.1.', text: r`Montrer que l’on peut écrire $v = au + b$ avec $a = e^{\lambda t} - 1$ et $b = \dfrac{N_0(^{87}_{38}\mathrm{Sr})}{N(^{86}_{38}\mathrm{Sr})}$.`, bareme: '0,75 pt' },
            { num: '5.4.2.', text: r`Déterminer graphiquement la valeur du coefficient $a$ pour chacune des deux roches granitiques.`, bareme: '0,5 pt' },
            { num: '5.4.3.', text: r`En déduire l’âge approximatif de chacune des deux roches.`, bareme: '0,5 pt' },
            { num: '5.5.', text: r`Pourquoi n’a-t-on pas utilisé le carbone 14 de demi-vie $5\,730\ \text{ans}$ pour dater cette roche ?`, bareme: '0,5 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé officiel · Exercice 5',
          items: [
            { ref: '5.1.', body: r`$^{87}_{37}\mathrm{Rb} \longrightarrow {}^{87}_{38}\mathrm{Sr} + {}^{0}_{-1}e$. Il s’agit d’une désintégration **$\beta^-$** (émission d’un électron).`, bareme: '0,5 pt' },
            { ref: '5.2.', body: r`$N^*(^{87}_{38}\mathrm{Sr}) = N_0(^{87}_{37}\mathrm{Rb}) - N(^{87}_{37}\mathrm{Rb})$. Comme $N_0 = N e^{\lambda t}$, on obtient $N^*(^{87}_{38}\mathrm{Sr}) = N(^{87}_{37}\mathrm{Rb})(e^{\lambda t} - 1)$.`, bareme: '0,5 pt' },
            { ref: '5.3.', body: r`$N(^{87}_{38}\mathrm{Sr}) = N^*(^{87}_{38}\mathrm{Sr}) + N_0(^{87}_{38}\mathrm{Sr}) = N(^{87}_{37}\mathrm{Rb})(e^{\lambda t} - 1) + N_0(^{87}_{38}\mathrm{Sr})$.`, bareme: '0,75 pt' },
            { ref: '5.4.1.', body: r`En divisant par $N(^{86}_{38}\mathrm{Sr})$ (constant car stable) : $v = \dfrac{N(^{87}_{37}\mathrm{Rb})}{N(^{86}_{38}\mathrm{Sr})}(e^{\lambda t} - 1) + \dfrac{N_0(^{87}_{38}\mathrm{Sr})}{N(^{86}_{38}\mathrm{Sr})} = au + b$.`, bareme: '0,75 pt' },
            { ref: '5.4.2.', body: r`Corrigé PDF officiel : granite A : $a_A = \dfrac{0{,}95 - 0{,}72}{30 - 0} \Rightarrow a_A = 9{,}2 \times 10^{-3}$ ; granite B : $a_B = \dfrac{0{,}85 - 0{,}72}{28 - 0} \Rightarrow a_B = 4{,}6 \times 10^{-3}$.`, bareme: '2 × 0,25 pt' },
            { ref: '5.4.3.', body: r`$t = \dfrac{\ln(a + 1)}{\lambda}$ : $t_A = 6{,}45 \times 10^8\ \text{années}$ ; $t_B = 3{,}23 \times 10^8\ \text{années}$.`, bareme: '2 × 0,25 pt' },
            { ref: '5.5.', body: r`Le carbone 14 ne permet de dater que des échantillons de moins de $50\,000\ \text{ans}$, or ces roches ont plusieurs centaines de millions d’années ($t_B = 3{,}23 \times 10^8\ \text{ans}$).`, bareme: '0,5 pt' }
          ]
        }
      ],
      erratum: r`à la question 5.4.2, le corrigé officiel écrit $\dfrac{0{,}95 - 0{,}72}{30 - 0} = 9{,}2 \times 10^{-3}$ pour le granite A : numériquement $\dfrac{0{,}23}{30} \approx 7{,}67 \times 10^{-3}$ (la valeur $9{,}2 \times 10^{-3}$ correspond en fait à un point lu à $u = 25$, puisque $\dfrac{0{,}23}{25} = 9{,}2 \times 10^{-3}$, cohérent avec la figure 6 où la droite A atteint $v = 0{,}95$ vers $u = 25$).`
    }
  ]
};
