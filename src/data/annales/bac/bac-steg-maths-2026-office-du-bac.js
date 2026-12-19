/**
 * BAC 2026, Mathématiques STEG, 1er groupe, session normale (Office du Baccalauréat, code 2026TSTEG37NA0112).
 * Transcription de l'épreuve et du corrigé officiels :
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-Mats-STEG-1erGr__2026-06_MATHS-STEG-1er-gr-2026.pdf   (version saisie, 2 pages)
 *   scripts/pdfs/officedubac/2026/epreuve__Epr-Maths-STEG-1erGr__2026-06_Epreuve-Maths-STEG.pdf      (scan, mêmes énoncés : Exercices 1 et 2 uniquement)
 *   scripts/pdfs/officedubac/2026/corrige__Corr-Maths-STEG-1erGr__2026-06_Corrige_STEG.pdf
 * Concordance vérifiée : même code 2026TSTEG37NA0112 sur les deux épreuves et le corrigé ; énoncés identiques (suite arithmétique des primes,
 * trois modes de règlement d'un véhicule, fonction f(x) = 3x + 3eˣ / (2(eˣ − 1))).
 * Les tracés de (Cf) et de (Ch⁻¹) ne sont pas reproduits : ils sont décrits en texte.
 */
const r = String.raw;

export const BAC_STEG_MATHS_2026_OFFICE = {
  id: 'bac-steg-maths-2026-office-du-bac',
  exam: 'Baccalauréat',
  classId: 'terminale',
  subjectId: 'maths',
  subjectSlug: 'mathematiques',
  subjectLabel: 'Mathématiques',
  typeEpreuve: 'sciences',
  series: 'Terminale STEG',
  seriesCodes: ['G'],
  year: 2026,
  sessionLabel: 'Session normale · 1er groupe',
  statusLabel: 'Sujet officiel Office du Bac · Corrigé officiel',
  title: 'BAC 2026 — Mathématiques STEG · 1er groupe (Office du Bac)',
  durationMinutes: 240,
  durationLabel: '4 heures',
  coefficient: 4,
  totalPoints: 20,
  isFree: true,
  sourceNotice:
    'Sujet et corrigé officiels — Office du Baccalauréat (UCAD), session normale 2026, 1er groupe. Document : officedubac.sn',
  description:
    'Épreuve officielle complète : Exercice 1 (suite arithmétique, primes de fin d’année), Exercice 2 (mathématiques financières : valeur actuelle, taux, semestrialités constantes) et Problème (fonction exponentielle rationnelle, asymptotes, variations, bijection réciproque, aire).',
  officialHeader: {
    institution: 'Université Cheikh Anta Diop de Dakar',
    office: 'Office du Baccalauréat',
    contact: 'office@ucad.edu.sn · officedubac.sn',
    session: 'BAC 2026',
    groupe: 'Épreuve du 1er groupe',
    code: '2026TSTEG37NA0112',
    duree: '4 heures',
    series: 'STEG',
    coef: 'Coef. 4',
    discipline: 'M A T H É M A T I Q U E S',
    notice: ''
  },
  exercises: [
    {
      id: 'bac-steg-m26o-ex1',
      title: 'EXERCICE 1',
      pointsLabel: '05 points',
      parts: [
        {
          title: '',
          points: '',
          statement: r`La directrice d’une entreprise décide d’allouer à ses employés une prime de fin d’année d’un montant de $40\,000$ F CFA, cette prime étant revalorisée chaque année de $6\,000$ F CFA.

On note $p_0$ la prime initiale, et $p_n$ la prime au bout de $n$ années ($n \geq 1$).`,
          questions: [
            { num: '1.', text: r`Calculer $p_1$ et $p_2$.`, bareme: '0,25 + 0,25 = 0,5 pt' },
            { num: '2.', text: r`Exprimer $p_{n+1}$ en fonction de $p_n$.`, bareme: '1 pt' },
            { num: '3.', text: r`Déterminer alors la nature de la suite $(p_n)$.`, bareme: '0,5 pt' },
            { num: '4.', text: r`En déduire l’expression de $p_n$ en fonction de $n$.`, bareme: '1 pt' },
            { num: '5.', text: r`Quel est le montant de la prime au bout de $10$ ans ?`, bareme: '1 pt' },
            { num: '6.', text: r`Quel est le montant total de toutes les primes versées à un employé jusqu’à la $10^{\text{e}}$ année incluse ?`, bareme: '1 pt' }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '1.', body: r`On a $p_0 = 40\,000$.
$$p_1 = p_0 + 6\,000 = 46\,000 \qquad \text{et} \qquad p_2 = p_1 + 6\,000 = 52\,000.$$`, bareme: '0,25 pt + 0,25 pt' },
            { ref: '2.', body: r`$$p_{n+1} = p_n + 6\,000.$$`, bareme: '1 pt' },
            { ref: '3.', body: r`La suite $(p_n)$ est une suite arithmétique de raison $r = 6\,000$.`, bareme: '0,5 pt' },
            { ref: '4.', body: r`$$p_n = p_0 + nr = 40\,000 + 6\,000\,n.$$`, bareme: '1 pt' },
            { ref: '5.', body: r`La prime au bout de $10$ ans est $p_{10} = 40\,000 + 6\,000 \times 10 = 100\,000$ F CFA.`, bareme: '1 pt' },
            { ref: '6.', body: r`Soit $S$ ce montant (somme de $11$ termes consécutifs d’une suite arithmétique) :
$$S = p_0 + p_1 + \cdots + p_{10} = \frac{11}{2}\,(p_0 + p_{10}) = \frac{11}{2}\,(40\,000 + 100\,000) = 770\,000 \text{ F CFA}.$$`, bareme: '1 pt' }
          ]
        }
      ]
    },
    {
      id: 'bac-steg-m26o-ex2',
      title: 'EXERCICE 2',
      pointsLabel: '05 points',
      parts: [
        {
          title: '',
          points: '',
          statement: r`Pour le remboursement d’un véhicule acheté à $8\,000\,000$ FCFA, un jeune entrepreneur a le choix entre trois règlements :

- Soit par un versement unique de $14\,098\,700$ FCFA à une certaine date au taux annuel de $12\,\%$.
- Soit par un versement de $5\,000\,000$ FCFA dans $3$ ans et $7\,517\,488$ FCFA dans $6$ ans au taux annuel de $t\,\%$.
- Soit par versement de $10$ semestrialités constantes : la première dans $2$ ans au taux annuel de $10{,}25\,\%$.`,
          questions: [
            { num: '1.', text: 'Au bout de combien de temps fera-t-il le versement unique ?', bareme: '1,25 pt' },
            { num: '2.', text: 'Calculer le taux annuel des deux versements.', bareme: '1,25 pt' },
            {
              num: '3.',
              text: '',
              subs: [
                { num: 'a)', text: r`Calculer le taux semestriel équivalent au taux annuel de $10{,}25\,\%$.`, bareme: '1,25 pt' },
                { num: 'b)', text: 'Calculer le montant de la semestrialité.', bareme: '1,25 pt' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Corrigé',
          items: [
            { ref: '1.', body: r`Soit $n$ la date (en années) du versement unique. La valeur actuelle du versement est égale au prix d’achat :
$$8\,000\,000 = 14\,098\,700\,(1{,}12)^{-n} \quad \text{d’où} \quad n = 5 \text{ ans}.$$`, bareme: '0,75 pt + 0,5 pt' },
            { ref: '2.', body: r`$$8\,000\,000 = 5\,000\,000\,(1+i)^{-3} + 7\,517\,488\,(1+i)^{-6}.$$
Le taux est de $10\,\%$.`, bareme: '0,75 pt + 0,5 pt' },
            { ref: '3.a)', body: r`Le taux semestriel $i_s$ équivalent au taux annuel $i_a$ vérifie $(1+i_s)^2 = 1 + i_a$, soit $(1+i_s)^2 = 1{,}1025$ :
$$i_s = 5\,\%.$$`, bareme: '0,75 pt + 0,5 pt' },
            { ref: '3.b)', body: r`La première semestrialité étant versée dans $2$ ans, c’est-à-dire à la fin du $4^{\text{e}}$ semestre, la valeur à l’origine d’une suite de $10$ semestrialités constantes $a$ est celle de l’annuité évaluée un semestre avant le premier versement, actualisée sur $3$ semestres :
$$8\,000\,000 = a \times \frac{1 - (1{,}05)^{-10}}{0{,}05}\,(1{,}05)^{-3}.$$`, bareme: '0,75 pt' },
            { body: r`Calcul achevé (le corrigé s’arrête à l’équation) : $\dfrac{1 - (1{,}05)^{-10}}{0{,}05} \approx 7{,}7217$ et $(1{,}05)^{-3} \approx 0{,}8638$, donc
$$a = \frac{8\,000\,000}{7{,}7217 \times 0{,}8638} \approx 1\,199\,342 \text{ FCFA}.$$`, bareme: '0,5 pt' }
          ]
        }
      ],
      erratum: r`le corrigé n’indique pas la valeur de la semestrialité (« Calcul achevé »). Elle est calculée ici : $a \approx 1\,199\,342$ FCFA. Contrôles : $14\,098\,700 \times 1{,}12^{-5} \approx 8\,000\,000$ ; $5\,000\,000 \times 1{,}1^{-3} + 7\,517\,488 \times 1{,}1^{-6} \approx 3\,756\,574 + 4\,243\,426 = 8\,000\,000$.`
    },
    {
      id: 'bac-steg-m26o-pb',
      title: 'PROBLÈME',
      pointsLabel: '10 points',
      parts: [
        {
          title: '',
          points: '',
          statement: r`Soit $f$ la fonction définie par $f(x) = 3x + \dfrac{3e^x}{2(e^x - 1)}$ et $(C_f)$ sa courbe représentative dans le plan muni d’un repère orthonormé $(O\,;\,\vec{\imath},\vec{\jmath})$ (unité : $1$ cm).`,
          questions: [
            { num: '1.', text: r`Déterminer l’ensemble de définition $D_f$ de la fonction $f$.`, bareme: '0,5 pt' },
            { num: '2.', text: r`Calculer les limites de $f$ aux bornes de l’ensemble de définition.`, bareme: '1 pt' },
            { num: '3.', text: r`Justifier que $(C_f)$ admet une asymptote parallèle à l’axe des ordonnées. On précisera son équation.`, bareme: '0,5 pt' },
            { num: '4.', text: r`Montrer que la droite $(D_1) : y = 3x$ est asymptote oblique à $(C_f)$ en $-\infty$.`, bareme: '0,5 pt' },
            {
              num: '5.',
              text: '',
              subs: [
                { num: 'a)', text: r`Vérifier que pour tout $x \neq 0$, $f(x) = 3x + \dfrac{3}{2} + \dfrac{3}{2(e^x - 1)}$.`, bareme: '0,5 pt' },
                { num: 'b)', text: r`Montrer que la droite $(D_2) : y = 3x + \dfrac{3}{2}$ est asymptote oblique à $(C_f)$ en $+\infty$.`, bareme: '0,5 pt' }
              ]
            },
            {
              num: '6.',
              text: '',
              subs: [
                { num: 'a)', text: r`Montrer que pour tout réel $x$ appartenant à $D_f$, $f'(x) = \dfrac{3\left(2e^{2x} - 5e^x + 2\right)}{2\left(e^x - 1\right)^2}$.`, bareme: '1 pt' },
                { num: 'b)', text: r`Étudier le signe de $f'(x)$ suivant les valeurs de $x$.`, bareme: '0,5 pt' },
                { num: 'c)', text: r`Dresser le tableau de variations de $f$.`, bareme: '0,75 pt' },
                { num: 'd)', text: r`Tracer $(C_f)$.`, bareme: '1 pt' }
              ]
            },
            {
              num: '7.',
              text: r`Soit $h$ la restriction de $f$ sur l’intervalle $]0\,,\,\ln 2[$.`,
              subs: [
                { num: 'a)', text: r`Montrer que $h$ est une bijection de $]0\,,\,\ln 2[$ vers un intervalle $J$ à préciser.`, bareme: '0,75 pt' },
                { num: 'b)', text: r`Tracer la courbe $(C_{h^{-1}})$ de $h^{-1}$, la bijection réciproque de $h$, dans le plan muni du repère $(O\,;\,\vec{\imath},\vec{\jmath})$.`, bareme: '0,5 pt' }
              ]
            },
            {
              num: '8.',
              text: '',
              subs: [
                { num: 'a)', text: r`Déterminer une primitive de la fonction $g$ définie par $g(x) = \dfrac{e^x}{e^x - 1}$.`, bareme: '1 pt' },
                { num: 'b)', text: r`Calculer en $\text{cm}^2$ l’aire $\mathcal{A}$ de l’ensemble des points $M$ du plan dont les coordonnées $(x, y)$ vérifient : $\ln 3 \leq x \leq \ln 5$ et $0 \leq y \leq f(x)$.`, bareme: '1 pt' }
              ]
            }
          ]
        }
      ],
      inkSolution: [
        {
          label: 'Questions 1 à 5',
          items: [
            { ref: '1.', body: r`$e^x - 1 = 0 \iff x = 0$, donc $D_f = \mathbb{R}^*$.`, bareme: '0,5 pt' },
            { ref: '2.', body: r`$$\lim_{x \to -\infty} f(x) = -\infty \; ; \qquad \lim_{x \to +\infty} f(x) = +\infty \; ; \qquad \lim_{x \to 0^-} f(x) = -\infty \; ; \qquad \lim_{x \to 0^+} f(x) = +\infty.$$`, bareme: '4 × 0,25 pt' },
            { ref: '3.', body: r`Comme $\lim\limits_{x \to 0^-} f(x) = -\infty$ et $\lim\limits_{x \to 0^+} f(x) = +\infty$, la droite d’équation $x = 0$ est une asymptote à $(C_f)$ parallèle à l’axe des ordonnées.`, bareme: '0,5 pt' },
            { ref: '4.', body: r`$\lim\limits_{x \to -\infty} \left(f(x) - 3x\right) = \lim\limits_{x \to -\infty} \dfrac{3e^x}{2(e^x - 1)} = 0$. Donc la droite $(D_1) : y = 3x$ est asymptote oblique à $(C_f)$ en $-\infty$.`, bareme: '0,5 pt' },
            { ref: '5.a)', body: r`$$3x + \frac{3}{2} + \frac{3}{2(e^x - 1)} = 3x + \frac{3(e^x - 1)}{2(e^x - 1)} + \frac{3}{2(e^x - 1)} = 3x + \frac{3e^x - 3 + 3}{2(e^x - 1)} = 3x + \frac{3e^x}{2(e^x - 1)} = f(x).$$`, bareme: '0,5 pt' },
            { ref: '5.b)', body: r`$\lim\limits_{x \to +\infty} \left(f(x) - \left(3x + \dfrac{3}{2}\right)\right) = \lim\limits_{x \to +\infty} \dfrac{3}{2(e^x - 1)} = 0$, donc $(D_2) : y = 3x + \dfrac{3}{2}$ est asymptote oblique à $(C_f)$ en $+\infty$.`, bareme: '0,5 pt' }
          ]
        },
        {
          label: 'Question 6',
          items: [
            { ref: '6.a)', body: r`$$f'(x) = 3 - \frac{3e^x}{2(e^x - 1)^2} = \frac{6(e^x - 1)^2 - 3e^x}{2(e^x - 1)^2} = \frac{3\left(2e^{2x} - 5e^x + 2\right)}{2(e^x - 1)^2}.$$`, bareme: '1 pt' },
            { ref: '6.b)', body: r`$f'(x)$ a le signe de $2e^{2x} - 5e^x + 2 = (2e^x - 1)(e^x - 2)$, qui s’annule pour $x = -\ln 2$ et $x = \ln 2$. Ainsi $f'(x) > 0$ sur $]-\infty\,,\,-\ln 2[$ et sur $]\ln 2\,,\,+\infty[$, et $f'(x) < 0$ sur $]-\ln 2\,,\,0[$ et sur $]0\,,\,\ln 2[$.`, bareme: '0,5 pt' },
            { ref: '6.c)', body: r`Tableau de variations (valeurs : $f(-\ln 2) = -\dfrac{3}{2} - 3\ln 2 \approx -3{,}58$ et $f(\ln 2) = 3 + 3\ln 2 \approx 5{,}08$) :
- $f$ est croissante de $-\infty$ à $f(-\ln 2)$ sur $]-\infty\,,\,-\ln 2]$ ;
- $f$ est décroissante de $f(-\ln 2)$ à $-\infty$ sur $[-\ln 2\,,\,0[$ ;
- $f$ est décroissante de $+\infty$ à $f(\ln 2)$ sur $]0\,,\,\ln 2]$ ;
- $f$ est croissante de $f(\ln 2)$ à $+\infty$ sur $[\ln 2\,,\,+\infty[$.`, bareme: '0,75 pt' },
            { ref: '6.d)', body: r`Construction de $(C_f)$ avec ses asymptotes : la droite $x = 0$, la droite $(D_1) : y = 3x$ en $-\infty$ et la droite $(D_2) : y = 3x + \dfrac{3}{2}$ en $+\infty$, et avec le maximum local $\left(-\ln 2\,;\,-\dfrac{3}{2} - 3\ln 2\right)$ et le minimum local $\left(\ln 2\,;\,3 + 3\ln 2\right)$ (figure non reproduite).`, bareme: '1 pt' }
          ]
        },
        {
          label: 'Questions 7 et 8',
          items: [
            { ref: '7.a)', body: r`Sur $]0\,,\,\ln 2[$, $h$ est continue et strictement décroissante, donc $h$ réalise une bijection de $]0\,,\,\ln 2[$ vers
$$J = \left]\,f(\ln 2)\,,\,\lim_{x \to 0^+} f(x)\right[ = \left]\,3 + 3\ln 2\,,\,+\infty\right[.$$`, bareme: '0,75 pt' },
            { ref: '7.b)', body: r`$(C_{h^{-1}})$ est la symétrique de la courbe de $h$ par rapport à la droite d’équation $y = x$ (figure non reproduite). La droite $x = 0$ devient l’asymptote $y = 0$ de $(C_{h^{-1}})$.`, bareme: '0,5 pt' },
            { ref: '8.a)', body: r`$g(x) = \dfrac{(e^x - 1)'}{e^x - 1}$. La fonction $G$ définie sur $]0\,,\,+\infty[$ par $G(x) = \ln(e^x - 1)$ est une primitive de $g$ sur $]0\,,\,+\infty[$.`, bareme: '1 pt' },
            { ref: '8.b)', body: r`Sur $[\ln 3\,,\,\ln 5]$, $f(x) > 0$, et l’unité d’aire est $1\ \text{cm} \times 1\ \text{cm} = 1\ \text{cm}^2$. Une primitive de $f$ est $F(x) = \dfrac{3}{2}x^2 + \dfrac{3}{2}\ln(e^x - 1)$, d’où
$$\mathcal{A} = \int_{\ln 3}^{\ln 5} f(x)\,dx \times 1\ \text{cm}^2 = \bigl(F(\ln 5) - F(\ln 3)\bigr) \times 1\ \text{cm}^2.$$
Comme $\ln(e^{\ln 5} - 1) = \ln 4$ et $\ln(e^{\ln 3} - 1) = \ln 2$ :
$$\mathcal{A} = \frac{3}{2}\left[(\ln 5)^2 - (\ln 3)^2\right] + \frac{3}{2}\left(\ln 4 - \ln 2\right) = \frac{3}{2}\left[(\ln 5)^2 - (\ln 3)^2 + \ln 2\right] \approx 3{,}11\ \text{cm}^2.$$`, bareme: '1 pt' }
          ]
        }
      ],
      erratum: r`le corrigé donne les résultats essentiels (dont le tableau de variations et la primitive $F$) sans détailler le calcul final de l’aire ni les facteurs de $f'$ ; ils ont été complétés ici et vérifiés : $2e^{2x} - 5e^x + 2 = (2e^x - 1)(e^x - 2)$, $f(\ln 2) = 3 + 3\ln 2$, et une intégration numérique de $f$ sur $[\ln 3\,,\,\ln 5]$ donne $\approx 3{,}1147$, en accord avec $\mathcal{A}$.`
    }
  ]
};
