/**
 * Exercices transcrits (sujet + corrigé officiels, Office du Bac) de sujets au format `official-pdf`.
 * Produits par scripts/transcribe-annale-pdf.mjs puis scripts/import-transcription.mjs, puis relus et corrigés à la main
 * (données manquantes ajoutées, erreurs de calcul corrigées) : NE PAS régénérer avec import-transcription.mjs, cela écraserait la relecture.
 * `solution` / `finalResult` sont servis par izikit (Pass exigé), jamais dans l'app publique.
 * Les figures et courbes ne sont pas transcrites : le PDF officiel reste affiché au-dessus.
 */
export const BAC_OFFICIAL_TRANSCRIPTIONS = {
  "bac-s1-maths-2023-official-pdf": {
    "exercises": [
      {
        "id": "bac-s1-maths-2023-ex1",
        "title": "EXERCICE 1",
        "points": 4,
        "intro": "Dans le plan complexe rapporté à un repère orthonormé direct ($O ; \\vec{u}, \\vec{v}$) d’unité graphique $1\\text{ cm}$, on considère les points $A$, $B$, $C$ et $D$ d’affixes respectives : $Z_A = 1$, $Z_B = 1 - i\\sqrt{3}$, $Z_C = \\frac{1}{4} - i\\frac{\\sqrt{3}}{4}$ et $Z_D = 4$.\nSoit $f$ la similitude plane directe qui transforme $A$ en $C$ et $D$ en $B$.\nOn considère la courbe $(\\mathcal{E})$ d’équation $x^2 + \\frac{4}{3}y^2 = 16$ et la courbe $(\\Gamma)$ d’équation $15x^2 + 13y^2 - 2xy\\sqrt{3} - 768 = 0$.",
        "questions": [
          {
            "num": "1. a.",
            "text": "Déterminer les éléments géométriques caractéristiques de $f$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "1. b.",
            "text": "Déterminer l’image $(\\mathcal{C}')$ du cercle $(\\mathcal{C})$ de centre $A$ et de rayon $6$ par $f$.",
            "bareme": "0,25 pt"
          },
          {
            "num": "2. a.",
            "text": "Déterminer la nature et les éléments caractéristiques (excentricité, axes, directrices, foyers, et sommets) de $(\\mathcal{E})$.",
            "bareme": "0,75 pt"
          },
          {
            "num": "2. b.",
            "text": "Déterminer l’équation de la tangente $(\\mathbb{T})$ à $(\\mathcal{E})$ au point $E(2, 3)$.",
            "bareme": "0,25 pt"
          },
          {
            "num": "2. c.",
            "text": "Tracer soigneusement $(\\mathcal{E})$ et $(\\mathbb{T})$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "3. a.",
            "text": "Montrer que $(\\Gamma)$ est l’image réciproque de $(\\mathcal{E})$ par $f$.",
            "bareme": "0,75 pt"
          },
          {
            "num": "3. b.",
            "text": "En déduire que $(\\Gamma)$ est une conique dont on déterminera la nature et les éléments caractéristiques (excentricité, axes, directrices, foyers, et sommets).",
            "bareme": "0,75 pt"
          },
          {
            "num": "3. c.",
            "text": "Tracer soigneusement $(\\Gamma)$ sur la même figure que $(\\mathcal{E})$.",
            "bareme": "0,25 pt"
          }
        ],
        "solution": "1. a. : $f : z' = az + b$\n$f(A) = C \\implies z_C = az_A + b$\n$f(D) = B \\implies z_B = az_D + b$\nOn en déduit que : $a = \\frac{z_C - z_B}{z_A - z_D} = \\frac{\\frac{1}{4} - i\\frac{\\sqrt{3}}{4} - 1 + i\\sqrt{3}}{1 - 4} = \\frac{1}{4} - i\\frac{\\sqrt{3}}{4}$\nDe plus, $z_C = az_A + b$ donc $b = 0$.\nPar suite $f : z' = \\left(\\frac{1}{4} - i\\frac{\\sqrt{3}}{4}\\right)z$.\nLa similitude $f$ a pour :\n- centre $O$ ;\n- rapport $k = \\left|\\frac{1}{4} - i\\frac{\\sqrt{3}}{4}\\right| = \\frac{1}{2}$ ;\n- angle $\\theta = \\arg\\left(\\frac{1}{4} - i\\frac{\\sqrt{3}}{4}\\right) = -\\frac{\\pi}{3} [2\\pi]$.\n\n1. b. : L’image $(\\mathcal{C}')$ de $(\\mathcal{C})$ est le cercle de centre $f(A) = C$ et de rayon $R' = \\frac{1}{2} \\times 6 = 3$.\n\n2. a. : $(\\mathcal{E}) : x^2 + \\frac{4}{3}y^2 = 16$ c'est-à-dire $\\frac{x^2}{4^2} + \\frac{y^2}{(2\\sqrt{3})^2} = 1$.\nL’équation de $(\\mathcal{E})$ est de la forme $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ avec $a = 4$ et $b = 2\\sqrt{3}$.\nLa courbe $(\\mathcal{E})$ est donc une ellipse.\nPosons $c = \\sqrt{a^2 - b^2} = \\sqrt{16 - 12} = 2$\nLes éléments caractéristiques de $(\\mathcal{E})$ sont :\n- Excentricité : $e = \\frac{c}{a} = \\frac{1}{2}$\n- Axe focal : $y = 0$, axe non focal : $x = 0$ ;\n- Directrices : $(D_1) : x = \\frac{a^2}{c} = \\frac{16}{2} = 8$ et $(D_2) : x = -\\frac{a^2}{c} = -8$ ;\n- Foyers : $F_1(2, 0)$, $F_2(-2, 0)$ ;\n- Sommets $A_1(4, 0)$, $A_2(-4, 0)$, $B_1(0, 2\\sqrt{3})$ et $B_2(0, -2\\sqrt{3})$.\n\n2. b. : La tangente en $M_0(x_0, y_0)$ à $(\\mathcal{E})$ : $\\frac{x^2}{4^2} + \\frac{y^2}{(2\\sqrt{3})^2} = 1$ a pour équation $\\frac{xx_0}{4^2} + \\frac{yy_0}{(2\\sqrt{3})^2} = 1$.\nDonc, $(\\mathbb{T}) : \\frac{2x}{4^2} + \\frac{3y}{(2\\sqrt{3})^2} = 1$, c’est-à-dire : $(\\mathbb{T}) : x + 2y - 8 = 0$.\n\n2. c. : (voir figure du sujet officiel)\n\n3. a. : Soit $M(z = x + iy)$ et $M'(z' = x' + iy')$.\n$f(M) = M' \\iff \\begin{cases} x' = \\frac{1}{4}(x + \\sqrt{3}y) \\\\ y' = \\frac{1}{4}(-\\sqrt{3}x + y) \\end{cases} \\iff \\begin{cases} x = x' - \\sqrt{3}y' \\\\ y = \\sqrt{3}x' + y' \\end{cases}$\nDéterminons l’image réciproque $\\mathcal{E}_0$ de $(\\mathcal{E})$ :\n$M(x, y) \\in \\mathcal{E}_0 \\iff \\exists N(x', y') \\in (\\mathcal{E})$ tel que $f(M) = N$\n$\\iff \\begin{cases} x'^2 + \\frac{4}{3}y'^2 = 16 \\\\ x' = \\frac{1}{4}(x + \\sqrt{3}y) \\\\ y' = \\frac{1}{4}(-\\sqrt{3}x + y) \\end{cases} \\iff \\begin{cases} 15x^2 + 13y^2 - 2xy\\sqrt{3} - 768 = 0 \\\\ x' = \\frac{1}{4}(x + \\sqrt{3}y) \\\\ y' = \\frac{1}{4}(-\\sqrt{3}x + y) \\end{cases}$\nOn en déduit que $\\mathcal{E}_0 = (\\Gamma) : 15x^2 + 13y^2 - 2xy\\sqrt{3} - 768 = 0$.\n\n3. b. : La courbe $(\\Gamma)$ est l’image de l’ellipse $(\\mathcal{E})$ par la similitude $f^{-1}$. Elle est donc une ellipse.\nSes éléments caractéristiques sont :\n- Excentricité : $e' = e = \\frac{1}{2}$\n- Axe focal $-\\sqrt{3}x + y = 0$, Axe non focal $x + \\sqrt{3}y = 0$\n- Directrices : $(D'_1) : x + \\sqrt{3}y = 32$ et $(D'_2) : x + \\sqrt{3}y = -32$\n- Foyers : $F'_1(2, 2\\sqrt{3})$, $F'_2(-2, -2\\sqrt{3})$\n- Sommets $A'_1(4, 4\\sqrt{3})$, $A'_2(-4, -4\\sqrt{3})$, $B'_1(-6, 2\\sqrt{3})$ et $B'_2(6, -2\\sqrt{3})$.\n\n3. c. : (voir figure du sujet officiel)",
        "finalResult": "Ellipse $(\\mathcal{E})$, tangente $(\\mathbb{T}) : x + 2y - 8 = 0$, ellipse $(\\Gamma)$."
      },
      {
        "id": "bac-s1-maths-2023-ex2",
        "title": "EXERCICE 2",
        "points": 5,
        "intro": "Une urne contient quinze ($15$) jetons indiscernables au toucher sur lesquels on a inscrit des entiers naturels en base $2$, $5$, $16$ et $10$. L’urne contient :\n- deux ($02$) jetons portant le nombre $a = \\overline{1001}_2$,\n- quatre ($04$) jetons portant le nombre $b = \\overline{431}_5$,\n- six ($06$) jetons portant le nombre $c = \\overline{7E6}_{16}$,\n- trois ($03$) jetons portant le nombre $d = 2023$.",
        "questions": [
          {
            "num": "1. a.",
            "text": "Déterminer les écritures des nombres $a$, $b$ et $c$ dans la base décimale.",
            "bareme": "0,75 pt"
          },
          {
            "num": "1. b.",
            "text": "Déterminer le reste dans la division euclidienne par $7$ de chacun des nombres inscrits sur les jetons.",
            "bareme": "01 pt"
          },
          {
            "num": "2. a.",
            "text": "On pose $S_n = 2^n + 4^n + 6^n$ où $n$ est un entier naturel. Démontrer que $S_{6n} \\equiv 3 [7]$.",
            "bareme": "0,75 pt"
          },
          {
            "num": "2. b.",
            "text": "Déterminer le reste de la division euclidienne de $S_{2023}$ par $7$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "3. a.",
            "text": "Jeu : le joueur tire un jeton, note le numéro et le remet dans l’urne avant un second tirage. Pour chaque tirage, il gagne un nombre de points égal au reste, dans la division euclidienne par $7$, du nombre inscrit sur le jeton. $X$ est la variable aléatoire égale au nombre de points obtenus à l’issue des deux tirages. Déterminer la loi de probabilité de $X$.",
            "bareme": "01 pt"
          },
          {
            "num": "3. b.",
            "text": "Calculer son espérance mathématique $E(X)$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "3. c.",
            "text": "Calculer la probabilité d’avoir un gain qui dépasse l’espérance.",
            "bareme": "0,5 pt"
          }
        ],
        "solution": "1. a. : - $a = \\overline{1001}_2 = 1 \\times 2^3 + 0 \\times 2^2 + 0 \\times 2^1 + 1 = 9$\n- $b = \\overline{431}_5 = 4 \\times 5^2 + 3 \\times 5^1 + 1 = 116$\n- $c = \\overline{7E6}_{16} = 7 \\times 16^2 + 14 \\times 16^1 + 6 = 2022$\n\n1. b. : - $a \\equiv 2 [7]$\n- $b \\equiv 4 [7]$\n- $c \\equiv 6 [7]$\n- $d = 2023 \\equiv 0 [7]$\n\n2. a. : $S_{6n} = 2^{6n} + 4^{6n} + 6^{6n} = (2^6)^n + (4^6)^n + (6^6)^n$\nOr,\n- $2^6 \\equiv 1 [7]$,\n- $4^6 = 2^6 \\times 2^6 \\equiv 1 \\times 1 [7] \\equiv 1 [7]$,\n- $6^6 = 2^6 \\times 3^6 = 2^6 \\times 729 = 2^6 \\times (104 \\times 7 + 1) \\equiv 1 \\times 1 [7] \\equiv 1 [7]$\nDonc $S_{6n} \\equiv 1^n + 1^n + 1^n [7]$, $S_{6n} \\equiv 3 [7]$.\n\n2. b. : On a : $2023 = 6 \\times 337 + 1$ donc $S_{2023} = S_{6 \\times 337 + 1} = 2^{6 \\times 337 + 1} + 4^{6 \\times 337 + 1} + 6^{6 \\times 337 + 1} = [(2^6)^{337} \\times 2] + [(4^6)^{337} \\times 4] + [(6^6)^{337} \\times 6] \\equiv (1 \\times 2) + (1 \\times 4) + (1 \\times 6) [7] \\equiv 2 + 4 + 6 [7] \\equiv 12 [7] \\equiv 5 [7]$. Par suite le reste de la division euclidienne de $S_{2023}$ par $7$ est $5$.\n\n3. a. : Les valeurs possibles de $X$ sont $0$ ; $2$ ; $4$ ; $6$ ; $8$ ; $10$ et $12$.\n$p(X = 0) = \\frac{3^2}{15^2} = \\frac{9}{225}$, $p(X = 2) = \\frac{2 \\times 3 \\times 2}{15^2} = \\frac{12}{225}$, $p(X = 4) = \\frac{2^2 + 4 \\times 3 \\times 2}{15^2} = \\frac{28}{225}$, $p(X = 6) = \\frac{6 \\times 3 \\times 2 + 4 \\times 2 \\times 2}{15^2} = \\frac{52}{225}$, $p(X = 8) = \\frac{6 \\times 2 \\times 2 + 4^2}{15^2} = \\frac{40}{225}$, $p(X = 10) = \\frac{6 \\times 4 \\times 2}{15^2} = \\frac{48}{225}$, $p(X = 12) = \\frac{6^2}{15^2} = \\frac{36}{225}$.\nRécapitulation :\n- $p(X = 0) = \\frac{9}{225}$\n- $p(X = 2) = \\frac{12}{225}$\n- $p(X = 4) = \\frac{28}{225}$\n- $p(X = 6) = \\frac{52}{225}$\n- $p(X = 8) = \\frac{40}{225}$\n- $p(X = 10) = \\frac{48}{225}$\n- $p(X = 12) = \\frac{36}{225}$\n\n3. b. : $E(X) = \\left(0 \\times \\frac{9}{225}\\right) + \\left(2 \\times \\frac{12}{225}\\right) + \\left(4 \\times \\frac{28}{225}\\right) + \\left(6 \\times \\frac{52}{225}\\right) + \\left(8 \\times \\frac{40}{225}\\right) + \\left(10 \\times \\frac{48}{225}\\right) + \\left(12 \\times \\frac{36}{225}\\right) = \\frac{112}{15}$.\n\n3. c. : $p\\left(X > \\frac{112}{15}\\right) = p(X = 8) + p(X = 10) + p(X = 12) = \\frac{40}{225} + \\frac{48}{225} + \\frac{36}{225} = \\frac{124}{225}$.",
        "finalResult": "$E(X) = \\frac{112}{15}$, $p\\left(X > \\frac{112}{15}\\right) = \\frac{124}{225}$."
      },
      {
        "id": "bac-s1-maths-2023-ex3",
        "title": "PROBLEME",
        "points": 11,
        "intro": "Le plan est muni d’un repère orthonormé $(O ; \\vec{i}, \\vec{j})$ d’unité graphique $3\\text{ cm}$. \nPartie A : $f_m(x) = \\frac{1}{2}\\ln\\left(\\frac{m + x}{m - x}\\right)$ où $m$ est un paramètre réel non nul ; $(C_m)$ est la courbe représentative de $f_m$ dans le repère $(O ; \\vec{i}, \\vec{j})$.\nPartie C : $\\Phi$ est une primitive de $(f_1)^{-1}$ sur $\\mathbb{R}$.\nPartie D : pour tout entier naturel $n$ non nul, $F_n(x) = \\int_0^x \\left((f_1)^{-1}(t)\\right)^n dt$.",
        "questions": [
          {
            "num": "PARTIE A 1.",
            "text": "Déterminer le domaine de définition $D_m$ de $f_m$.",
            "bareme": "0,25 pt"
          },
          {
            "num": "PARTIE A 2. a.",
            "text": "Montrer que $f_m$ est impaire.",
            "bareme": "0,25 pt"
          },
          {
            "num": "PARTIE A 2. b.",
            "text": "Calculer les limites de $f_m$ aux bornes de $D_m$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE A 2. c.",
            "text": "Montrer que pour tout réel $m$ non nul, on a : $\\forall x \\in D_m, f_{(-m)}(x) = -f_m(x)$.",
            "bareme": "0,25 pt"
          },
          {
            "num": "PARTIE A 3. a.",
            "text": "On suppose dans cette question que $m$ est un réel strictement positif. Etudier les variations de $f_m$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE A 3. b.",
            "text": "Montrer que $f_m$ réalise une bijection de $D_m$ sur un intervalle $J$ à préciser.",
            "bareme": "0,25 pt"
          },
          {
            "num": "PARTIE A 3. c.",
            "text": "Soit $(f_m)^{-1}$ la bijection réciproque de $f_m$. Définir $(f_m)^{-1}$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE B 1.",
            "text": "Dresser le tableau de variations de $f_1$.",
            "bareme": "0,25 pt"
          },
          {
            "num": "PARTIE B 2.",
            "text": "Soit $(T)$ la tangente à $(C_1)$ au point d’abscisse $0$. Etudier la position de $(C_1)$ par rapport à $(T)$.",
            "bareme": "01 pt"
          },
          {
            "num": "PARTIE B 3.",
            "text": "Construire dans le même repère $(C_1)$ et $(T)$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE B 4.",
            "text": "On note $C_{(f_1)^{-1}}$ la courbe représentative de $(f_1)^{-1}$ dans le plan muni du repère $(O ; \\vec{i}, \\vec{j})$. Par quelles transformations du plan obtient-on les courbes $C_{(-1)}$ et $C_{(f_1)^{-1}}$ à partir de $(C_1)$ ? (On ne demande pas de les construire).",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE C 1. a.",
            "text": "Démontrer que $\\Phi \\circ f_1$ est une primitive de la fonction $x \\mapsto xf'_1(x)$ sur $]-1, 1[$.",
            "bareme": "0,25 pt"
          },
          {
            "num": "PARTIE C 1. b.",
            "text": "Démontrer alors que pour tous réels $a$ et $b$ appartenant à l’intervalle $]-1, 1[$, on a : $\\int_a^b (f_1)^{-1}(t)dt = \\int_{f_1(a)}^{f_1(b)} tf'_1(t)dt$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE C 1. c.",
            "text": "En déduire que pour tout réel $x$ appartenant à l’intervalle $]-1, 1[$, on a : $\\int_0^x (f_1)^{-1}(t)dt = \\int_0^{f_1(x)} tf'_1(t)dt$.",
            "bareme": "0,25 pt"
          },
          {
            "num": "PARTIE C 2. a.",
            "text": "Soit $x$ un élément de $]-1, 1[$. Démontrer que $\\int_0^x tf'_1(t)dt = -\\frac{1}{2}\\ln(1 - x^2)$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE C 2. b.",
            "text": "En déduire que pour tout élément $y$ de $\\mathbb{R}$, $\\int_0^y (f_1)^{-1}(t)dt = \\ln\\left(\\frac{e^y + e^{-y}}{2}\\right)$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE C 2. c.",
            "text": "Calculer alors l’aire $\\mathcal{A}$, en $\\text{cm}^2$, de la partie du plan délimitée par la courbe $C_{(f_1)^{-1}}$ de $(f_1)^{-1}$, les droites d’équations $x = 0$ et $x = 1$ et l’axe des abscisses.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE C 3. a.",
            "text": "Soit $x$ un réel et $A$ le point de $C_{(f_1)^{-1}}$ d’abscisse $\\ln\\sqrt{2}$. Montrer qu’on a : $((f_1)^{-1}(x))' = 1 - ((f_1)^{-1}(x))^2$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE C 3. b.",
            "text": "En déduire le volume du solide engendré par la rotation de l’arc $\\widehat{OA}$ de $C_{(f_1)^{-1}}$ autour de l’axe des abscisses.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE D 1. a.",
            "text": "Montrer que $\\forall x \\in \\mathbb{R}^+, \\forall n \\in \\mathbb{N}^*, 0 \\le F_n(x) \\le x((f_1)^{-1}(x))^n$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE D 1. b.",
            "text": "En déduire, pour tout réel positif $x$ fixé, la limite de $F_n(x)$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE D 2. a.",
            "text": "Montrer que : $\\forall n \\in \\mathbb{N}^*, F_{n+2}(x) = F_n(x) - \\frac{1}{n+1}((f_1)^{-1}(x))^{n+1}$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE D 2. b.",
            "text": "En déduire que : $\\forall n \\in \\mathbb{N}^*, F_{2n}(x) = x - \\sum_{p=1}^n \\left(\\frac{1}{2p - 1}\\right) ((f_1)^{-1}(x))^{2p - 1}$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE D 3. a.",
            "text": "Montrer que pour tout réel $x$ appartenant à $[0, 1[$ et pour tout entier naturel non nul, $x + \\frac{1}{3}x^3 + \\dots + \\frac{1}{2n - 1}x^{2n-1} = f_1(x) - F_{2n}(f_1(x))$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "PARTIE D 3. b.",
            "text": "En déduire $\\lim_{n \\to +\\infty} \\left(\\frac{1}{3} + \\frac{1}{3 \\times 3^3} + \\dots + \\frac{1}{(2n - 1) \\times 3^{2n-1}}\\right)$.",
            "bareme": "0,25 pt"
          }
        ],
        "solution": "PARTIE A 1. : $D_m = ]-|m|, |m|[$.\nSi $m < 0$, $D_m = ]m, -m[$. Si $m > 0$, $D_m = ]-m, m[$.\n\nPARTIE A 2. a. : Pour tout $x \\in D_m$, $-x \\in D_m$\n$f_m(-x) = \\frac{1}{2}\\ln\\left(\\frac{m - x}{m + x}\\right) = -\\frac{1}{2}\\ln\\left(\\frac{m + x}{m - x}\\right) = -f_m(x)$, d’où $f_m(x)$ est impaire.\n\nPARTIE A 2. b. : - Si $m < 0$, $\\lim_{x \\to m^+} f_m(x) = +\\infty$ et $\\lim_{x \\to -m^-} f_m(x) = -\\infty$\n- Si $m > 0$, $\\lim_{x \\to -m^+} f_m(x) = -\\infty$ et $\\lim_{x \\to m^-} f_m(x) = +\\infty$.\n\nPARTIE A 2. c. : $\\forall x \\in D_m$, $f_{(-m)}(x) = \\frac{1}{2}\\ln\\left(\\frac{-m + x}{-m - x}\\right) = \\frac{1}{2}\\ln\\left(\\frac{m - x}{m + x}\\right) = -\\frac{1}{2}\\ln\\left(\\frac{m + x}{m - x}\\right) = -f_m(x)$.\n\nPARTIE A 3. a. : La fonction $f_m$ est dérivable sur $]-m, m[$ et $\\forall x \\in ]-m, m[, f'_m(x) = \\frac{m}{(m - x)(m + x)}$.\n$\\forall x \\in ]-m, m[, f'_m(x) > 0$ donc $f_m$ est strictement croissante.\n\nPARTIE A 3. b. : Sur $]-m, m[$, $f_m$ est continue et strictement croissante, donc $f_m$ réalise une bijection de $]-m, m[$ sur $J = \\mathbb{R}$.\n\nPARTIE A 3. c. : Soit $x \\in ]-m, m[$ et $y \\in \\mathbb{R}$\n$f_m(x) = y \\iff \\frac{1}{2}\\ln\\left(\\frac{m + x}{m - x}\\right) = y \\iff \\frac{m + x}{m - x} = e^{2y} \\iff x(1 + e^{2y}) = me^{2y} - m \\iff x = \\frac{m(e^{2y} - 1)}{1 + e^{2y}}$\n$(f_m)^{-1} : \\mathbb{R} \\to ]-m; m[$, $x \\mapsto (f_m)^{-1}(x) = \\frac{m(e^{2x} - 1)}{1 + e^{2x}}$.\n\nPARTIE B 1. : $f_1(x) = \\frac{1}{2}\\ln\\left(\\frac{1 + x}{1 - x}\\right)$ est définie et strictement croissante sur $]-1, 1[$ car $f_1'(x) = \\frac{1}{1 - x^2} > 0$ ; $\\lim_{x \\to -1^+} f_1(x) = -\\infty$ et $\\lim_{x \\to 1^-} f_1(x) = +\\infty$.\n\nPARTIE B 2. : La droite $(T)$ a pour équation $y = x$.\nPosons $g(x) = f_1(x) - x$.\nLa fonction $g$ est dérivable sur l’intervalle $]-1; 1[$ et $g'(x) = \\frac{x^2}{(1 - x)(1 + x)}$.\nLa fonction $g$ est strictement croissante sur $]-1; 1[$.\nDe plus, $g(0) = 0$. Donc, sur $]-1; 0[$, $g(x) < 0$ et sur $]0; 1[$, $g(x) > 0$.\nAinsi :\n- Sur $]-1, 0[$, $f_1(x) - x < 0$, d’où $(C_1)$ est en dessous de $(T)$.\n- Sur $]0, 1[$, $f_1(x) - x > 0$, d’où $(C_1)$ est au-dessus de $(T)$.\n\nPARTIE B 3. : (voir figure du sujet officiel)\n\nPARTIE B 4. : $f_{-1}(x) = -f_1(x)$, donc $(C_{-1})$ est obtenue à partir de $(C_1)$ par la symétrie axiale d’axe la droite $(Ox)$.\n$(C_{(f_1)^{-1}})$ est obtenue à partir de $(C_1)$ par la symétrie axiale d’axe la droite $y = x$.\n\nPARTIE C 1. a. : La fonction $\\Phi \\circ f_1$ est dérivable sur $]-1, 1[$ car c’est la composée de deux fonctions dérivables.\n$\\forall x \\in ]-1; 1[$, $(\\Phi \\circ f_1)'(x) = \\Phi'(f_1(x)) \\times f'_1(x) = (f_1)^{-1}(f_1(x)) \\times f'_1(x) = xf'_1(x)$.\nPar suite $\\Phi \\circ f_1$ est une primitive de la fonction $x \\mapsto xf'_1(x)$ sur $]-1, 1[$.\n\nPARTIE C 1. b. : Soient $a$ et $b$ deux éléments de $]-1, 1[$.\n$\\int_{f_1(a)}^{f_1(b)} (f_1)^{-1}(t)dt = [\\Phi(t)]_{f_1(a)}^{f_1(b)} = \\Phi \\circ f_1(b) - \\Phi \\circ f_1(a) = \\int_a^b (\\Phi \\circ f_1)'(t)dt = \\int_a^b tf'_1(t)dt$.\n\nPARTIE C 1. c. : On a : $\\int_{f_1(a)}^{f_1(b)} (f_1)^{-1}(t)dt = \\int_a^b tf'_1(t)dt$.\nPour $a = 0$ et $b = x$ on a : $\\int_0^{f_1(x)} (f_1)^{-1}(t)dt = \\int_0^x tf'_1(t)dt$.\n\nPARTIE C 2. a. : On a : $f'_1(t) = \\frac{1}{(1 - t)(1 + t)} = \\frac{1}{1 - t^2}$\n$\\int_0^x tf'_1(t)dt = \\int_0^x \\frac{t}{1 - t^2}dt = \\left[-\\frac{1}{2}\\ln(1 - t^2)\\right]_0^x = -\\frac{1}{2}\\ln(1 - x^2)$\nDonc $\\int_0^x tf'_1(t)dt = -\\frac{1}{2}\\ln(1 - x^2)$.\n\nPARTIE C 2. b. : Soit $y \\in \\mathbb{R}$ et $x$ le réel de $]-1; 1[$ tel que $y = f_1(x)$.\nOn a alors $x = (f_1)^{-1}(y) = \\frac{e^{2y} - 1}{e^{2y} + 1}$.\n$\\int_0^y (f_1)^{-1}(t)dt = \\int_0^x tf'_1(t)dt = -\\frac{1}{2}\\ln(1 - x^2) = -\\frac{1}{2}\\ln\\left(1 - \\left(\\frac{e^{2y} - 1}{e^{2y} + 1}\\right)^2\\right) = -\\frac{1}{2}\\ln\\left(\\frac{4e^{2y}}{(e^{2y} + 1)^2}\\right) = \\frac{1}{2}\\ln\\left(\\frac{e^{2y} + 1}{2e^y}\\right)^2 = \\ln\\left(\\frac{e^{2y} + 1}{2e^y}\\right) = \\ln\\left(\\frac{e^y + e^{-y}}{2}\\right)$.\n\nPARTIE C 2. c. : $\\mathcal{A} = \\int_0^1 (f_1)^{-1}(t)dt \\times \\text{ua} = \\ln\\left(\\frac{e^1 + e^{-1}}{2}\\right) \\times 9\\text{ cm}^2$.\n\nPARTIE C 3. a. : On avait $(f_m)^{-1}(x) = \\frac{m(e^{2x} - 1)}{1 + e^{2x}}$ d’où $(f_1)^{-1}(x) = \\frac{e^{2x} - 1}{e^{2x} + 1} = \\frac{e^x(e^x - e^{-x})}{e^x(e^x + e^{-x})} = \\frac{e^x - e^{-x}}{e^x + e^{-x}}$.\nLa fonction $(f_1)^{-1}$ est dérivable sur $\\mathbb{R}$ et pour tout $x$ de $\\mathbb{R}$,\n$((f_1)^{-1})'(x) = \\left(\\frac{e^x - e^{-x}}{e^x + e^{-x}}\\right)' = \\frac{(e^x + e^{-x})^2 - (e^x - e^{-x})^2}{(e^x + e^{-x})^2} = \\frac{4}{(e^x + e^{-x})^2} = \\left(\\frac{2}{e^x + e^{-x}}\\right)^2$.\nD’autre part : $1 - [(f_1)^{-1}(x)]^2 = (1 - (f_1)^{-1}(x))(1 + (f_1)^{-1}(x)) = \\frac{2e^{-x}}{e^x + e^{-x}} \\times \\frac{2e^x}{e^x + e^{-x}} = \\left(\\frac{2}{e^x + e^{-x}}\\right)^2$.\nPar suite $((f_1)^{-1}(x))' = 1 - [(f_1)^{-1}(x)]^2$.\n\nPARTIE C 3. b. : $V = \\pi \\int_0^{\\ln(\\sqrt{2})} [(f_1)^{-1}(x)]^2 dx \\times uv$ (avec $uv = \\text{unité de volume} = 27\\text{ cm}^3$).\n$V = \\pi [x - (f_1)^{-1}(x)]_0^{\\ln(\\sqrt{2})} = \\pi[\\ln(\\sqrt{2}) - (f_1)^{-1}(\\ln(\\sqrt{2}))] \\times uv = \\pi\\left(\\ln(\\sqrt{2}) - \\frac{1}{3}\\right) \\times uv$.\n\nPARTIE D 1. a. : On a : $(f_1)^{-1}$ est croissante sur $[0; +\\infty[$\n$\\forall n \\in \\mathbb{N}^*$ et $\\forall x \\in \\mathbb{R}^+$\n$0 \\le t \\le x \\implies 0 \\le (f_1)^{-1}(t) \\le (f_1)^{-1}(x)$\n$\\implies 0 \\le [(f_1)^{-1}(t)]^n \\le [(f_1)^{-1}(x)]^n$\n$\\implies 0 \\le \\int_0^x ((f_1)^{-1}(t))^n dt \\le ((f_1)^{-1}(x))^n \\int_0^x dt$\nD’où : $0 \\le F_n(x) \\le x((f_1)^{-1}(x))^n$.\n\nPARTIE D 1. b. : On a : $0 \\le F_n(x) \\le x((f_1)^{-1}(x))^n$ et $\\lim_{n \\to +\\infty} ((f_1)^{-1}(x))^n = 0$, car $(f_1)^{-1}(x) \\in ]-1, 1[$.\nPar suite, d’après le théorème des gendarmes, $\\lim_{n \\to +\\infty} F_n(x) = 0$.\n\nPARTIE D 2. a. : $F_{n+2}(x) = \\int_0^x ((f_1)^{-1}(t))^{n+2} dt = \\int_0^x ((f_1)^{-1}(t))^n \\times ((f_1)^{-1}(t))^2 dt$\n$F_{n+2}(x) = \\int_0^x ((f_1)^{-1}(t))^n \\times (1 - ((f_1)^{-1}(t))') dt$\n$F_{n+2}(x) = \\int_0^x ((f_1)^{-1}(t))^n dt - \\int_0^x ((f_1)^{-1}(t))^n \\times ((f_1)^{-1}(t))' dt$\nD’où $F_{n+2}(x) = F_n(x) - \\frac{1}{n+1}((f_1)^{-1}(x))^{n+1}$.\n\nPARTIE D 2. b. : Par récurrence :\n- $P_1$ est vrai. En effet, $F_2(x) = \\int_0^x ((f_1)^{-1}(t))^2 dt = \\int_0^x (1 - ((f_1)^{-1}(t))') dt = [t - (f_1)^{-1}(t)]_0^x = x - (f_1)^{-1}(x) = x - \\sum_{p=1}^1 \\left(\\frac{1}{2p - 1}\\right)((f_1)^{-1}(x))^{2p - 1}$.\n- Supposons $P_k$ vrai et montrons que $P_{k+1}$ est vrai.\n$F_{2k+2}(x) = F_{2k}(x) - \\frac{1}{2k + 1}((f_1)^{-1}(x))^{2k + 1} = x - \\sum_{p=1}^k \\left(\\frac{1}{2p - 1}\\right)((f_1)^{-1}(x))^{2p - 1} - \\frac{1}{2k + 1}((f_1)^{-1}(x))^{2k + 1} = x - \\sum_{p=1}^{k+1} \\left(\\frac{1}{2p - 1}\\right)((f_1)^{-1}(x))^{2p - 1}$.\nConclusion : $\\forall n \\in \\mathbb{N}^*, F_{2n}(x) = x - \\sum_{p=1}^n \\left(\\frac{1}{2p - 1}\\right)((f_1)^{-1}(x))^{2p - 1}$.\n\nPARTIE D 3. a. : Pour tout $x \\in [0, 1[$ et pour tout $n \\in \\mathbb{N}^*$, en composant $F_{2n}$ avec $f_1$ on aura :\n$F_{2n}(f_1(x)) = f_1(x) - \\sum_{p=1}^n \\left(\\frac{1}{2p - 1}\\right)((f_1)^{-1}(f_1(x)))^{2p - 1}$\n$F_{2n}(f_1(x)) = f_1(x) - \\sum_{p=1}^n \\left(\\frac{1}{2p - 1}\\right)x^{2p-1}$\n$\\sum_{p=1}^n \\left(\\frac{1}{2p - 1}\\right)x^{2p-1} = f_1(x) - F_{2n}(f_1(x))$\nOr $\\sum_{p=1}^n \\left(\\frac{1}{2p - 1}\\right)x^{2p-1} = x + \\frac{1}{3}x^3 + \\dots + \\frac{1}{2n - 1}x^{2n-1}$\nDonc $x + \\frac{1}{3}x^3 + \\dots + \\frac{1}{2n - 1}x^{2n-1} = f_1(x) - F_{2n}(f_1(x))$.\n\nPARTIE D 3. b. : En prenant $x = \\frac{1}{3}$ dans l’égalité précédente, on obtient :\n$\\lim_{n \\to +\\infty} \\left(\\frac{1}{3} + \\frac{1}{3 \\times 3^3} + \\dots + \\frac{1}{(2n - 1) \\times 3^{2n-1}}\\right) = f_1\\left(\\frac{1}{3}\\right) - \\lim_{n \\to +\\infty} F_{2n}\\left(f_1\\left(\\frac{1}{3}\\right)\\right) = \\ln(\\sqrt{2}) - \\lim_{n \\to +\\infty} F_{2n}(\\ln(\\sqrt{2})) = \\ln(\\sqrt{2})$.\nD’où $\\lim_{n \\to +\\infty} \\left(\\frac{1}{3} + \\frac{1}{3 \\times 3^3} + \\dots + \\frac{1}{(2n - 1) \\times 3^{2n-1}}\\right) = \\ln(\\sqrt{2})$.",
        "finalResult": "Domaines de définition, variations, bijections, intégrales, aires, volumes et limites."
      }
    ],
    "notTranscribed": [
      "Figure de l'exercice 1 (courbes (E), (T), (G))",
      "Tableau de la loi de probabilité de l'exercice 2",
      "Tableau de variations de la fonction f1"
    ]
  },
  "bac-s1-physique-chimie-2024-official-pdf": {
    "exercises": [
      {
        "id": "bac-s1-physique-chimie-2024-ex1",
        "title": "EXERCICE 1 : Préparation d'un ester et de dérivés d'acide",
        "points": 3,
        "intro": "Les dérivés d'acide, notamment les dérivés d'acides carboxyliques, jouent un rôle crucial en chimie organique dans de nombreuses applications industrielles et biologiques. Très utilisés en chimie organique, avec des applications variées allant de la synthèse à la production industrielle et aux sciences biologiques, ils jouent un rôle important dans le domaine de la biochimie.\n1.1-Préparation d'un ester\nLe méthanoate d'éthyle est un ester utilisé comme solvant dans l'industrie des matières plastiques, mais également comme arôme pour la limonade et les essences aromatiques.\nUn groupe d'élèves prépare le méthanoate d'éthyle en faisant réagir un acide carboxylique A de masse volumique $\\rho_A = 1,2 \\text{ g}\\cdot\\text{mL}^{-1}$, de volume $V_A = 11,5 \\text{ mL}$ avec un alcool B de masse volumique $\\rho_B = 0,79 \\text{ g}\\cdot\\text{mL}^{-1}$.\n1.2- Préparation de dérivés d'acide\nOn donne en $\\text{g}\\cdot\\text{mol}^{-1} : \\text{M}(\\text{C}) = 12 ; \\text{M}(\\text{O}) = 16 ; \\text{M}(\\text{H}) = 1$",
        "questions": [
          {
            "num": "1.1.1",
            "text": "Donner les formules semi-développées de l'acide A et de l'alcool B puis écrire l'équation-bilan de la synthèse du méthanoate d'éthyle.",
            "bareme": "0,75pt"
          },
          {
            "num": "1.1.2",
            "text": "Déterminer le volume $V_B$ de l'alcool B qu'il faudrait mélanger avec l'acide A sachant que le mélange initial d'acide et d'alcool est équimolaire.",
            "bareme": "0,25pt"
          },
          {
            "num": "1.1.3",
            "text": "Après réaction, la masse de l'ester obtenu est $m_E = 14,8 \\text{ g}$. Déterminer le rendement r de la réaction.",
            "bareme": "0,25pt"
          },
          {
            "num": "1.2.1",
            "text": "La réaction entre l'acide A et le chlorure de thionyle ($\\text{SOC}\\ell_2$) donne un composé organique C. Écrire l'équation-bilan de cette réaction puis nommer le composé C en précisant sa fonction chimique.",
            "bareme": "0,5pt"
          },
          {
            "num": "1.2.2",
            "text": "On fait réagir le composé C avec l'alcool B. Écrire l'équation-bilan de la réaction puis donner ses caractéristiques.",
            "bareme": "0,5pt"
          },
          {
            "num": "1.2.3",
            "text": "le composé C réagit avec la N-méthyléthanamine ($\\text{C}_2\\text{H}_5-\\text{NH}-\\text{CH}_3$) pour donner un composé organique D. Donner la formule semi-développée et le nom du composé D.",
            "bareme": "0,25pt"
          },
          {
            "num": "1.2.4.1",
            "text": "La déshydratation de l’acide carboxylique A en présence de $\\text{P}_4\\text{O}_{10}$ conduit à la formation d’un composé organique E. Donner le nom et la fonction chimique du composé E.",
            "bareme": "0,25pt"
          },
          {
            "num": "1.2.4.2",
            "text": "Écrire l'équation-bilan de la réaction entre le composé E et l'alcool B.",
            "bareme": "0,25pt"
          }
        ],
        "solution": "1.1.1 : Nom de A et B : A : $\\text{HCOOH}$ et B : $\\text{C}_2\\text{H}_5-\\text{OH}$. Equation-bilan de la réaction de synthèse de l'ester : $\\text{HCOOH} + \\text{C}_2\\text{H}_5-\\text{OH} \\rightleftarrows \\text{HCOO}-\\text{C}_2\\text{H}_5 + \\text{H}_2\\text{O}$.\n\n1.1.2 : Le mélange est stœchiométrique si $\\frac{n_A}{1} = \\frac{n_B}{1} \\Rightarrow \\frac{\\rho_A V_A}{M_A} = \\frac{\\rho_B V_B}{M_B} \\Rightarrow V_B = \\frac{\\rho_A M_B V_A}{\\rho_B M_A}$. AN : $V_B = 17,5 \\text{ mL}$.\n\n1.1.3 : $r = \\frac{m_{\\text{obt}}(\\text{ester})}{m_{\\text{th}}(\\text{ester})} \\times 100$. AN : $r = 66,7 \\% $.\n\n1.2.1 : Equation-bilan : $\\text{HCOOH} + \\text{SOC}\\ell_2 \\rightarrow \\text{HCOCl} + \\text{SO}_2 + \\text{HCl}$. Fonction chimique de C : chlorure d'acyle ; nom : chlorure de méthanoyle.\n\n1.2.2 : Equation-bilan : $\\text{HCOCl} + \\text{C}_2\\text{H}_5-\\text{OH} \\rightarrow \\text{HCOO}-\\text{C}_2\\text{H}_5 + \\text{HCl}$. Caractéristiques : rapide, totale, exothermique.\n\n1.2.3 : Formule semi-développée : $\\text{H}-\\text{CO}-\\text{N}(\\text{CH}_3)(\\text{C}_2\\text{H}_5)$. Nom : N-éthyl-N-méthylméthanamide.\n\n1.2.4.1 : Nom : anhydride méthanoïque, fonction chimique : anhydride d'acide.\n\n1.2.4.2 : $\\left(\\text{HCO}\\right)_2\\text{O} + \\text{C}_2\\text{H}_5-\\text{OH} \\rightarrow \\text{HCOO}-\\text{C}_2\\text{H}_5 + \\text{HCOOH}$.",
        "finalResult": "A: HCOOH, B: C2H5-OH, VB = 17,5 mL, r = 66,7%, C: chlorure de méthanoyle, D: N-éthyl, N-méthyl méthanamide, E: anhydride méthanoïque."
      },
      {
        "id": "bac-s1-physique-chimie-2024-ex2",
        "title": "EXERCICE 2 : Étude d'une solution d'amine",
        "points": 3,
        "intro": "Les amines sont des composés polyvalents et essentiels dans de nombreux domaines de la chimie, de la biologie, et de l'industrie. Leur réactivité et leurs propriétés chimiques permettent une large gamme d'applications pratiques et scientifiques.\nUn groupe d'élèves de terminale trouve dans le laboratoire de leur lycée une bouteille contenant une solution d'une amine B dont l'étiquette porte les indications suivantes :\n• Formule moléculaire : $\\left(\\text{CH}_3\\right)_3\\text{N}$\n• Pourcentage en masse : $p = 45,3 \\%$,\n• Densité par rapport à l'eau : $d = 0,86$\n• Masse molaire moléculaire : $59 \\text{ g}\\cdot\\text{mol}^{-1}$\nLes élèves se proposent de déterminer expérimentalement la concentration molaire volumique ainsi que le $\\text{pK}_a$ du couple auquel appartient cette amine.\nOn donne les masses molaires atomiques en $\\text{g}\\cdot\\text{mol}^{-1} : \\text{H} : 1,0 ; \\text{C} : 12 ; \\text{O} : 16 ; \\text{N} : 14$.",
        "questions": [
          {
            "num": "2.1",
            "text": "Ecrire l'équation-bilan de la réaction de cette amine avec l'eau, puis donner les couples acide/base mis en jeu.",
            "bareme": "0,5pt"
          },
          {
            "num": "2.2",
            "text": "Etablir l'expression de la concentration molaire volumique $C_0$ de la solution commerciale $(S_0)$ de cette amine en fonction de $p$, $d$ et de sa masse molaire $M_B$ puis calculer sa valeur à partir des données.",
            "bareme": "0,5pt"
          },
          {
            "num": "2.3.1",
            "text": "On prépare une solution diluée $S_1$ de concentration $C_1 = \\frac{C_0}{100}$ à partir de $S_0$. Matériel disponible : pH-mètre, béchers (100 mL, 250 mL, 500 mL), pipettes jaugées (5,0 mL, 10 mL, 20 mL), fioles jaugées (100 mL, 250 mL, 500 mL), éprouvettes graduées (25 mL, 50 mL, 100 mL) et burette graduée de 25 mL. Décrire la préparation de $500 \\text{ mL}$ de la solution $S_1$ en précisant le matériel utilisé ainsi que le mode opératoire.",
            "bareme": "0,25pt"
          },
          {
            "num": "2.3.2.1",
            "text": "Les élèves dosent par pH-métrie un échantillon de volume $V_1 = 20$ mL de $S_1$ avec une solution d’acide chlorhydrique de concentration $C_A = 1{,}0 \\cdot 10^{-1}$ mol·L⁻¹. L’équivalence est obtenue pour un volume d’acide versé $V_{AE} = 13{,}0$ mL. Faire le schéma annoté du dispositif de dosage.",
            "bareme": "0,25pt"
          },
          {
            "num": "2.3.2.2",
            "text": "Ecrire l'équation-bilan de la réaction support de ce dosage.",
            "bareme": "0,25pt"
          },
          {
            "num": "2.3.2.3",
            "text": "Définir l'équivalence acido-basique, puis à partir de la relation à l'équivalence calculer la concentration molaire volumique $C_1$ de la solution $S_1$, puis en déduire $C_0$.",
            "bareme": "0,75pt"
          },
          {
            "num": "2.3.3",
            "text": "Soit $V_A$ le volume d'acide versé. Montrer que pour $0 < V_A < V_{AE}$, la constante d'acidité du couple $\\text{BH}^+/\\text{B}$ auquel appartient l'amine peut s'exprimer sous la forme : $K_a \\left(\\text{BH}^+/\\text{B}\\right) = [\\text{H}_3\\text{O}^+] \\left(\\frac{V_{AE}}{V_A} - 1\\right)$.",
            "bareme": "0,25pt"
          },
          {
            "num": "2.3.4",
            "text": "Une mesure du pH du milieu réactionnel lorsqu'on a versé un volume d'acide $V_A = \\frac{V_{AE}}{2}$, a donné $\\text{pH} = 9,9$. En déduire la valeur du $\\text{pK}_a$ du couple $(\\text{BH}^+/\\text{B})$.",
            "bareme": "0,25pt"
          }
        ],
        "solution": "2.1 : $\\left(\\text{CH}_3\\right)_3\\text{N} + \\text{H}_2\\text{O} \\rightleftarrows \\left(\\text{CH}_3\\right)_3\\text{NH}^+ + \\text{OH}^-$. Couples acide/base mis en jeu : $\\left(\\text{CH}_3\\right)_3\\text{NH}^+/\\left(\\text{CH}_3\\right)_3\\text{N}$ ; $\\text{H}_2\\text{O}/\\text{OH}^-$.\n\n2.2 : $C_0 = \\frac{n_0}{V_{\\text{sol}}}$ or $n_0 = \\frac{m_0}{M_B} = \\frac{p \\times m_{\\text{msol}}}{100 M_B} \\Rightarrow C_0 = \\frac{p \\times \\rho_{\\text{eau}} \\times d}{100 M_B} = \\frac{10 \\cdot p \\cdot d}{M_B}$. AN : $C_0 = \\frac{10 \\times 45,3 \\times 0,86}{59} = 6,6 \\text{ mol}\\cdot\\text{L}^{-1}$.\n\n2.3.1 : On prélève un volume $V_0 = 5,0 \\text{ mL}$ de la solution $(S_0)$ à l'aide de la pipette jaugée de $5,0 \\text{ mL}$ que l'on verse dans la fiole jaugée de $500 \\text{ mL}$, puis on y ajoute de l'eau distillée jusqu'au $\\frac{3}{4}$. On homogénéise puis on complète avec de l'eau distillée jusqu'au trait de jauge.\n\n2.3.2.1 : (voir figure du sujet officiel)\n\n2.3.2.2 : $\\left(\\text{CH}_3\\right)_3\\text{N} + (\\text{H}_3\\text{O}^+ + \\text{Cl}^-) \\rightarrow (\\left(\\text{CH}_3\\right)_3\\text{NH}^+ + \\text{Cl}^-) + \\text{H}_2\\text{O}$.\n\n2.3.2.3 : Définition : C'est l'état du système chimique tel que les réactifs soient mélangés dans les proportions stœchiométriques de la réaction. À l'équivalence : $n\\left(\\left(\\text{CH}_3\\right)_3\\text{N}\\right)_{\\text{dosée}} = n\\left(\\text{H}_3\\text{O}^+\\right)_{\\text{ver,éq}} \\Rightarrow C_1 V_1 = C_A V_{AE} \\Rightarrow C_1 = \\frac{C_A V_{AE}}{V_1}$. AN : $C_1 = \\frac{1,0\\cdot 10^{-1} \\times 13}{20} = 6,5 \\cdot 10^{-2} \\text{ mol}\\cdot\\text{L}^{-1}$ d'où $C_{0\\text{exp}} = 100 C_1 = 6,5 \\text{ mol}\\cdot\\text{L}^{-1}$.\n\n2.3.3 : Bilan de matière pour $0 < V_A < V_{AE}$ : l’acide est le réactif limitant. À l’état initial, $n(\\text{B}) = C_1 V_1$, $n(\\text{H}_3\\text{O}^+) = C_A V_A$ et $n(\\text{BH}^+) = 0$. À l’état final, l’avancement est $x = C_A V_A$, donc $n(\\text{B}) = C_1 V_1 - C_A V_A$, $n(\\text{H}_3\\text{O}^+) = 0$ (ajouté) et $n(\\text{BH}^+) = C_A V_A$.\n$K_a \\left(\\text{BH}^+/\\text{B}\\right) = [\\text{H}_3\\text{O}^+] \\frac{[\\text{B}]}{[\\text{BH}^+]} = [\\text{H}_3\\text{O}^+] \\frac{\\frac{C_1 V_1 - C_A V_A}{V_1 + V_A}}{\\frac{C_A V_A}{V_1 + V_A}} = [\\text{H}_3\\text{O}^+] \\frac{C_1 V_1 - C_A V_A}{C_A V_A} = [\\text{H}_3\\text{O}^+] \\left(\\frac{V_{AE}}{V_A} - 1\\right)$.\n\n2.3.4 : A la demi-équivalence on a : $V_A = \\frac{V_{AE}}{2} \\Rightarrow K_a \\left(\\text{BH}^+/\\text{B}\\right) = [\\text{H}_3\\text{O}^+]_{\\text{déqui}} = 10^{-\\text{pH}_{\\text{déqui}}} = 10^{-9,9} = 1,26 \\cdot 10^{-10} \\approx 1,3 \\cdot 10^{-10}$. D'où $\\text{pK}_a \\left(\\text{BH}^+/\\text{B}\\right) = 9,9$.",
        "finalResult": "C0 = 6,6 mol.L-1, C1 = 6,5.10-2 mol.L-1, pKa = 9,9"
      },
      {
        "id": "bac-s1-physique-chimie-2024-ex3",
        "title": "EXERCICE 3 : Spectrographe de masse et étude de particules chargées",
        "points": 4.75,
        "intro": "Les spectrographes de masse sont des instruments utilisés dans de nombreux domaines. Leur capacité à identifier, quantifier et analyser les composés chimiques avec une grande précision en fait un outil essentiel pour la recherche scientifique, le diagnostic médical, la sécurité alimentaire, le contrôle environnemental, et bien d'autres applications industrielles.\nDonnées : $1 \\text{ u.m.a} = 1 \\text{ u} = 1,67 \\cdot 10^{-27} \\text{ Kg} ; L = d = 10 \\text{ cm} ; D = 20 \\text{ cm} ; e = 1,6 \\cdot 10^{-19} \\text{ C} ; v_0 = 1,0 \\cdot 10^6 \\text{ m}\\cdot\\text{s}^{-1}$ ; $U_1 = 10 \\text{ kV} ; B = 1,0 \\text{ T}$.",
        "questions": [
          {
            "num": "3.1",
            "text": "Un noyau d'hélium $_2^A\\text{He}^{2+}$ lancé à la vitesse $\\vec{v}_1$ dans un plan horizontal heurte un neutron $_0^1\\text{n}$ au repos. Ce dernier est projeté avec une vitesse $v'_2 = 1,6 v_1$ suivant la direction de $\\vec{v}_1$. Le choc étant élastique montrer que A = 4 sachant que $m(_2^A\\text{He}^{2+}) = A\\text{u}$ et $m(_0^1\\text{n}) = 1\\text{ u}$ où $\\text{u}$ représente l'unité de masse atomique.",
            "bareme": "0,5pt"
          },
          {
            "num": "3.2.1",
            "text": "L’ion $^A_2\\text{He}^{2+}$, animé d’une vitesse $\\vec{v}_0$ horizontale, pénètre en O entre les armatures horizontales PP' et QQ' d’un condensateur plan où règne un champ électrique uniforme $\\vec{E}_0$. Ces armatures ont pour longueur $L$ et sont distantes de $d$. Un écran fluorescent (E) est placé perpendiculairement aux armatures, à la distance $D$ de celles-ci (figure 1). On applique la tension $U_0 = V_P - V_Q = 5{,}0$ kV. Recopier le schéma de la figure 1 et y représenter le vecteur champ $\\vec{E}_0$.",
            "bareme": "0,25pt"
          },
          {
            "num": "3.2.2",
            "text": "Etablir l'équation cartésienne de la trajectoire de cet ion pendant la traversée du condensateur.",
            "bareme": "0,25pt"
          },
          {
            "num": "3.2.3",
            "text": "Déterminer les valeurs des coordonnées du point de sortie S.",
            "bareme": "0,25pt"
          },
          {
            "num": "3.2.4",
            "text": "Quelle est la nature du mouvement de cet ion après sa sortie du condensateur ? Justifier.",
            "bareme": "0,5pt"
          },
          {
            "num": "3.2.5",
            "text": "Déterminer l'ordonnée $y_M$ du point d'impact de l'ion sur l'écran.",
            "bareme": "0,25pt"
          },
          {
            "num": "3.3.1",
            "text": "On désire séparer les ions $^3_2\\text{He}^{2+}$ et $^4_2\\text{He}^{2+}$ d’un mélange isotopique avec le dispositif de la figure 2. Ces particules, de vitesse initiale nulle en A et de masses $m_1$ et $m_2$, sont soumises dans la chambre (C) à la tension accélératrice $U_1 = 10$ kV ; elles traversent un petit trou T avec des vitesses $\\vec{v}_1$ et $\\vec{v}_2$ perpendiculaires à $(\\text{O}_1\\text{O}_2)$ et sont soumises à un champ $\\vec{B}$ uniforme ($B = 1{,}0$ T), orthogonal à $\\vec{v}_1$ et $\\vec{v}_2$ et normal au plan de la figure. $\\text{O}_1$ et $\\text{O}_2$ sont les points d’impact des ions $^3_2\\text{He}^{2+}$ et $^4_2\\text{He}^{2+}$ sur une plaque photographique. On suppose que la distance minimale de séparation est $a_{\\text{min}} = 1{,}0$ mm. Etablir les expressions de $v_1$ et de $v_2$ en fonction de $e$, $U_1$, $m_1$ et ou $m_2$. Que vaut le rapport $\\frac{v_1}{v_2}$ ?",
            "bareme": "0,5pt"
          },
          {
            "num": "3.3.2",
            "text": "Reprendre la figure 2, en y représentant la force magnétique $\\vec{F}_m$ au point T, le champ magnétique $\\vec{B}$ puis montrer que dans la zone où règne le champ $\\vec{B}$ chaque ion décrit un mouvement circulaire uniforme dont on déterminera les rayons respectifs $R_1$ et $R_2$. Faire l'application numérique",
            "bareme": "1pt"
          },
          {
            "num": "3.3.3",
            "text": "Montrer que la distance $a = O_1O_2$ séparant les points d'impact des ions peut s'exprimer comme suit : $a = \\frac{2}{B} \\sqrt{\\frac{m_1 U_1}{e}} \\left(\\frac{2}{\\sqrt{3}} - 1\\right)$",
            "bareme": "0,5pt"
          },
          {
            "num": "3.3.4",
            "text": "Calculer sa valeur. Les deux types d'ions sont-ils séparés ? Justifier.",
            "bareme": "0,75pt"
          }
        ],
        "solution": "3.1 : Conservation de $\\vec{p} \\Rightarrow (A\\text{u})\\vec{v}_1 + \\vec{0} = (A\\text{u})\\vec{v}'_1 + 1\\text{u}\\vec{v}'_2$. Conservation de $E_C$: $\\frac{1}{2}(A\\text{u})v_1^2 = \\frac{1}{2}(A\\text{u}){v'}_1^2 + \\frac{1}{2}(1\\text{u}){v'}_2^2$ (1). Projection suivant l'axe horizontal, on a : $A v_1 = A v'_1 + v'_2$ (2). (1) et (2) donnent $v_1 + v'_1 = v'_2$ ; avec $v'_2 = 1,6 v_1 \\Rightarrow v'_1 = 0,6 v_1$ (3). (3) dans (2) : $A(v_1 - 0,6 v_1) = 1,6 v_1 \\Rightarrow 0,4 A = 1,6 \\Rightarrow A = 4$.\n\n3.2.1 : Representation de $\\vec{E}_0$ de P vers Q.\n\n3.2.2 : Système : $\\{_2^4\\text{He}^{2+}\\}$, RTSG, Bilan des forces : $\\vec{F}_e$. TCI : $\\sum \\vec{F}_{\\text{ext}(S)} = m\\vec{a} \\Rightarrow \\vec{F}_e = q\\vec{E}_0 \\Rightarrow \\vec{a} = \\frac{q}{m}\\vec{E}_0 = \\frac{2e}{m}\\vec{E}_0$. En projetant : $x(t) = v_0 t$ ; $y(x) = \\frac{e U_0}{m d v_0^2} x^2$.\n\n3.2.3 : $X_S = l = 10 \\text{ cm}$ et $Y_S(l) = \\frac{e U_0 l^2}{m d v_0^2} \\Rightarrow Y_S = 1,2 \\text{ cm}$.\n\n3.2.4 : Le mouvement est rectiligne uniforme car la particule n'est soumise à aucune force.\n\n3.2.5 : On a : $\\tan \\alpha = \\frac{y_S}{\\frac{l}{2}} = \\frac{y_M}{D + \\frac{l}{2}} \\Rightarrow y_M = \\frac{(2D + l)}{l} y_S$. AN : $y_M = \\frac{(2 \\times 20 + 10)}{10} \\times 1,2 \\cdot 10^{-2} = 6,0 \\cdot 10^{-2} \\text{ m} = 6,0 \\text{ cm}$.\n\n3.3.1 : Appliquons le TEC entre A et T : $\\Delta E_{C(\\text{AT})} = \\sum \\vec{W} \\vec{F}_{\\text{ext}(S)} \\Rightarrow \\frac{1}{2} m_i v_i^2 = q U_1 = 2e U_1 \\Rightarrow v_1 = \\sqrt{\\frac{4 e U_1}{m_1}} ; v_2 = \\sqrt{\\frac{4 e U_1}{m_2}}$. Faisons le rapport : $\\frac{v_1}{v_2} = \\sqrt{\\frac{4 e U_1}{m_1}} \\times \\sqrt{\\frac{m_2}{4 e U_1}} = \\sqrt{\\frac{m_2}{m_1}} = \\sqrt{\\frac{4}{3}} = \\frac{2}{\\sqrt{3}}$.\n\n3.3.2 : TCI : $\\sum \\vec{F}_{\\text{ext}(S)} = m_i \\vec{a}_i \\Rightarrow q \\vec{v}_i \\wedge \\vec{B} = 2e \\vec{v}_i \\wedge \\vec{B}$. Or $\\vec{v}_i \\wedge \\vec{B} = v_i B \\vec{n}$ car $\\vec{v}_i \\perp \\vec{B}$. L'accélération est normale d'où $a_{it} = 0 \\Rightarrow v_i = \\text{cte}$. $\\frac{2e v_i B}{m_i} = \\frac{v_i^2}{R_i} \\Rightarrow R_i = \\frac{m_i v_i}{2 e B}$. Or $v_i = \\sqrt{\\frac{4 e U_1}{m_i}} \\Rightarrow R_i = \\frac{1}{B} \\sqrt{\\frac{m_i U_1}{e}}$. AN : $R_1 = \\frac{1}{1,0} \\sqrt{\\frac{3 \\times 1,67 \\cdot 10^{-27} \\times 10 \\cdot 10^3}{1,6 \\cdot 10^{-19}}} = 1,77 \\cdot 10^{-2} \\text{ m} ; R_2 = 2,04 \\cdot 10^{-2} \\text{ m}$.\n\n3.3.3 : $a = O_1O_2 = TO_2 - TO_1 = 2 R_2 - 2 R_1 = 2(R_2 - R_1)$ or $\\frac{R_2}{R_1} = \\frac{v_2}{v_1} \\sqrt{\\frac{m_2}{m_1}} = \\frac{\\sqrt{3}}{2} \\sqrt{\\frac{4}{3}} = \\frac{2}{\\sqrt{3}}$ (ou $\\frac{R_2}{R_1} = \\frac{2}{\\sqrt{3}} \\Rightarrow R_2 = \\frac{2}{\\sqrt{3}} R_1$). Donc $a = 2 R_1 \\left(\\frac{2}{\\sqrt{3}} - 1\\right) = \\frac{2}{B} \\sqrt{\\frac{m_1 U_1}{e}} \\left(\\frac{2}{\\sqrt{3}} - 1\\right)$.\n\n3.3.4 : $a = 2 \\times 1,77 \\cdot 10^{-2} \\left(\\frac{2}{\\sqrt{3}} - 1\\right) = 5,5 \\cdot 10^{-3} \\text{ m} = 5,5 \\text{ mm}$. Les deux isotopes vont être séparés car $a > a_{\\text{min}}$.",
        "finalResult": "A = 4, XS = 10 cm, YS = 1,2 cm, yM = 6,0 cm, v1/v2 = 2/sqrt(3), R1 = 1,77.10-2 m, R2 = 2,04.10-2 m, a = 5,5 mm."
      },
      {
        "id": "bac-s1-physique-chimie-2024-ex4",
        "title": "EXERCICE 4 : Étude de circuits électriques (RC, RL et RLC)",
        "points": 5.25,
        "intro": "Les parties A, B et C sont indépendantes.\nDans toutes les parties on notera par $t = 0$ la date où les interrupteurs basculent vers leurs positions respectives choisies.\nOn considère le circuit électrique représenté sur la figure 3, qui comporte :\n- Un générateur idéal de tension, de force électromotrice $E = 12 \\text{ V}$.\n- Une bobine d'inductance $L$ et de résistance interne $r$.\n- Un condensateur de capacité $C = 2,0 \\cdot 10^{-7} \\text{ F}$.\n- Deux conducteurs ohmiques de résistances $R_1 = 10 \\ \\Omega$ et $R_2 = 30 \\ \\Omega$.\n- Quatre interrupteurs $K_1, K_2, K_3$ et $K_4$.",
        "questions": [
          {
            "num": "4.1.1",
            "text": "Partie A : $K_1$ et $K_2$ sont fermés, $K_3$ et $K_4$ sont ouverts. Etablir l'équation différentielle relative à la tension $u_c$ aux bornes du condensateur.",
            "bareme": "0,5pt"
          },
          {
            "num": "4.1.2",
            "text": "Donner la valeur de la tension $u_c$ en régime permanent.",
            "bareme": "0,25pt"
          },
          {
            "num": "4.1.3",
            "text": "Déterminer l'expression temporelle $u_c(t)$ en supposant que le condensateur est initialement déchargé.",
            "bareme": "0,25pt"
          },
          {
            "num": "4.1.4",
            "text": "Déterminer la durée nécessaire pour que la tension $u_c$ passe de $5 \\%$ à $95 \\%$ de sa valeur maximale.",
            "bareme": "0,25pt"
          },
          {
            "num": "4.2.1",
            "text": "Partie B : $K_1$ et $K_3$ sont fermés, $K_2$ et $K_4$ sont ouverts. Etablir l'équation différentielle relative à la tension $u_b$ aux bornes de la bobine.",
            "bareme": "0,5pt"
          },
          {
            "num": "4.2.2",
            "text": "Montrer qu'à la date $t = 0 \\text{ s}$, $u_b(0) = E$.",
            "bareme": "0,25pt"
          },
          {
            "num": "4.2.3",
            "text": "L'expression de la tension $u_b(t)$ aux bornes de la bobine est : $u_b(t) = A_1 + B_1 e^{-\\frac{t}{\\tau_1}}$ avec $\\tau_1 = \\frac{L}{R_1+r}$. En exploitant les conditions initiales et le régime permanent, exprimer les constantes $A_1$ et $B_1$ en fonction de $E$, $r$ et $R_1$.",
            "bareme": "0,5pt"
          },
          {
            "num": "4.2.4",
            "text": "La figure 4, montre l'évolution de la tension $u_b(t)$ en fonction du temps. Soit (T) la droite tangente à la courbe $u_b(t)$ à la date $t = 0$. Montrer que l'équation de la tangente (T) est : $u_T(t) = -\\frac{R_1 E}{L} t + E$",
            "bareme": "0,25pt"
          },
          {
            "num": "4.2.5.1",
            "text": "Soit $t_1$ l’abscisse du point d’intersection de la tangente (T) avec l’axe des temps et $t_0$ l’abscisse du point M d’intersection de (T) avec l’asymptote horizontale à la courbe. Montrer que : $\\frac{t_0}{t_1} = \\frac{R_1}{R_1 + r}$. Calculer la valeur de $r$ si $t_0 = 1,0 \\text{ ms}$ et $t_1 = 1,2 \\text{ ms}$.",
            "bareme": "0,5pt"
          },
          {
            "num": "4.2.5.2",
            "text": "Déterminer l'inductance $L$ de la bobine.",
            "bareme": "0,25pt"
          },
          {
            "num": "4.3.1",
            "text": "Partie C : $K_1$, $K_3$ et $K_4$ sont fermés, $K_2$ est ouvert. Etablir l'expression de l'intensité $i_5$ en fonction de $i_1$ et $i_4$ puis celle de l'intensité $i_1$ en fonction de $E$, $R_1$, $R_2$, et $i_4$.",
            "bareme": "0,5pt"
          },
          {
            "num": "4.3.2",
            "text": "Montrer que l'équation différentielle régissant l'intensité $i_4$ s'écrit : $\\frac{d i_4}{d t} + \\left(\\frac{R_1 r + R_2 r + R_1 R_2}{L \\times (R_1 + R_2)}\\right) i_4 = \\frac{R_2 E}{L \\times (R_1 + R_2)}$",
            "bareme": "0,5pt"
          },
          {
            "num": "4.3.3",
            "text": "Vérifier que $i_4(t) = A_2 + B_2 e^{-\\frac{t}{\\tau_2}}$ est solution de l'équation différentielle où $A_2$, $B_2$ et $\\tau_2$ sont des constantes qu'on exprimera en fonction de $R_1$, $R_2$, $E$, $r$ et $L$.",
            "bareme": "0,75pt"
          }
        ],
        "solution": "4.1.1 : $u_{R_1} + u_c = E$, avec $u_{R_1} = R_1 i = R_1 C \\frac{d u_c}{d t} \\Rightarrow R_1 C \\frac{d u_c}{d t} + u_c = E \\Rightarrow \\frac{d u_c}{d t} + \\frac{1}{R_1 C} u_c = \\frac{E}{R_1 C}$.\n\n4.1.2 : En régime permanent : $\\frac{d u_c}{d t} = 0 \\Rightarrow u_c = E = 12 \\text{ V}$.\n\n4.1.3 : $u_c(t) = A e^{-\\frac{t}{R_1 C}} + E$ avec $u_c(0) = 0 \\Rightarrow A + E = 0 \\Rightarrow A = -E \\Rightarrow u_c(t) = E \\left(1 - e^{-\\frac{t}{R_1 C}}\\right)$.\n\n4.1.4 : $\\Delta t = t_2 - t_1$ avec $\\begin{cases} u_c(t_1) = E \\left(1 - e^{-\\frac{t_1}{R_1 C}}\\right) = 0,05 E \\Rightarrow t_1 = -R_1 C \\ln(0,95) \\\\ u_c(t_2) = E \\left(1 - e^{-\\frac{t_2}{R_1 C}}\\right) = 0,95 E \\Rightarrow t_2 = -R_1 C \\ln(0,05) \\end{cases} \\Rightarrow \\Delta t = -R_1 C \\ln \\left(\\frac{0,05}{0,95}\\right) = 5,88 \\cdot 10^{-6} \\text{ s} \\approx 5,9 \\cdot 10^{-6} \\text{ s} = 5,9 \\ \\mu\\text{s}$.\n\n4.2.1 : $u_b = r i + L \\frac{d i_4}{d t}$ (ou $u_b = r i + L \\frac{d i}{d t}$ avec $u_b + u_{R_1} = E \\Rightarrow u_{R_1} = E - u_b = R_1 i \\Rightarrow i = \\frac{E - u_b}{R_1}$ (2) et $\\frac{d i}{d t} = - \\frac{1}{R_1} \\frac{d u_b}{d t}$ (3). (2) et (3) dans (1) : $u_b = r \\left(\\frac{E - u_b}{R_1}\\right) - \\frac{L}{R_1} \\frac{d u_b}{d t} \\Rightarrow \\frac{d u_b}{d t} + \\left(\\frac{r + R_1}{L}\\right) u_b = \\frac{r E}{L}$).\n\n4.2.2 : $E = R_1 i_1 + u_b$, à $t = 0 ; i_1 = 0 \\Rightarrow u_b(0) = E$.\n\n4.2.3 : $u_b(t) = A_1 + B_1 e^{-\\frac{t}{\\tau_1}} \\Rightarrow u_b(0) = A_1 + B_1 = E$ (1). $\\frac{d u_b}{d t} + \\left(\\frac{r + R_1}{L}\\right) u_b = \\frac{r E}{L}$, en régime permanent $\\frac{d u_b}{d t} = 0 \\Rightarrow u_b = A_1 = \\frac{r E}{r + R_1}$ (2). (2) dans (1) $\\Rightarrow B_1 = \\frac{R_1 E}{r + R_1}$.\n\n4.2.4 : $u_T(t) = at + b$ avec $a = \\left(\\frac{d u_b}{d t}\\right)_{t=0} = -\\frac{B_1}{\\tau_1} = -\\frac{\\frac{R_1 E}{r+R_1}}{\\frac{L}{R_1+r}} = -\\frac{R_1 E}{L}$ et $b = E$. $\\Rightarrow u_T(t) = -\\frac{R_1 E}{L} t + E$.\n\n4.2.5.1 : $u(t_1) = -\\frac{R_1 E}{L} t_1 + E = 0 \\Rightarrow t_1 = \\frac{L}{R_1}$. Si $u = A_1 ; t = t_0 \\Rightarrow -\\frac{R_1 E}{L} t_0 + E = \\frac{r E}{r+R_1} \\Rightarrow \\frac{R_1}{L} t_0 = 1 - \\frac{r}{r+R_1} = \\frac{R_1}{r+R_1} \\Rightarrow t_0 = \\frac{L}{r+R_1}$. $\\Rightarrow \\frac{t_0}{t_1} = \\frac{\\frac{L}{r+R_1}}{\\frac{L}{R_1}} = \\frac{R_1}{R_1+r}$. Valeur de $r$ : $\\frac{t_0}{t_1} = \\frac{R_1}{R_1+r} \\Rightarrow r = R_1 \\left(\\frac{t_1}{t_0} - 1\\right) = 10 \\left(\\frac{1,2}{1,0} - 1\\right) = 2,0 \\ \\Omega$.\n\n4.2.5.2 : $t_1 = \\frac{L}{R_1} \\Rightarrow L = t_1 \\times R_1 = 1,2 \\cdot 10^{-2} \\text{ H}$.\n\n4.3.1 : $E = u_{R_1} + u_{R_2} \\Rightarrow E = R_1 i_1 + R_2 i_5$ avec $i_5 = i_1 - i_4 \\Rightarrow i_1 = \\frac{E + R_2 i_4}{R_1 + R_2}$ ; $i_5 = i_1 - i_4$.\n\n4.3.2 : $u_L = u_{R_2} \\Rightarrow r i_4 + L \\frac{d i_4}{d t} = R_2 i_5 = R_2(i_1 - i_4) \\Rightarrow r i_4 + L \\frac{d i_4}{d t} = R_2 \\left(\\frac{E + R_2 i_4}{R_1 + R_2}\\right) - R_2 i_4 = \\frac{R_2 E + R_2^2 i_4 - R_1 R_2 i_4 - R_2^2 i_4}{R_1 + R_2} \\Rightarrow \\frac{d i_4}{d t} + \\left(\\frac{R_1 r + R_2 r + R_1 R_2}{L(R_1+R_2)}\\right) i_4 = \\frac{R_2 E}{L(R_1+R_2)}$.\n\n4.3.3 : Posons $\\alpha = \\frac{R_1 r + R_2 r + R_1 R_2}{L(R_1+R_2)}$ et $\\beta = \\frac{R_2 E}{L(R_1+R_2)}$. $\\frac{d i_4}{d t} + \\alpha i_4 = \\beta$ (1) ; $i_4(t) = A_2 + B_2 e^{-\\frac{t}{\\tau_2}}$ (2) $\\Rightarrow \\frac{d i_4}{d t} = -\\frac{B_2}{\\tau_2} e^{-\\frac{t}{\\tau_2}}$ (3). (2) et (3) dans (1) donnent : $-\\frac{B_2}{\\tau_2} e^{-\\frac{t}{\\tau_2}} + \\alpha \\left(A_2 + B_2 e^{-\\frac{t}{\\tau_2}}\\right) = \\beta \\Rightarrow \\left(\\alpha - \\frac{1}{\\tau_2}\\right) B_2 e^{-\\frac{t}{\\tau_2}} + \\alpha A_2 = \\beta$ pour tout $t$ ; il faut donc $\\alpha - \\frac{1}{\\tau_2} = 0$ et $\\alpha A_2 = \\beta$, d’où $\\tau_2 = \\frac{1}{\\alpha} = \\frac{L(R_1+R_2)}{R_1 r + R_2 r + R_1 R_2}$ et $A_2 = \\frac{\\beta}{\\alpha} = \\frac{R_2 E}{R_1 r + R_2 r + R_1 R_2}$. Expression de $B_2$ : à $t = 0$, $i_4(0) = 0$ (la bobine s’oppose à l’établissement du courant), donc $A_2 + B_2 = 0$ et $B_2 = -A_2 = -\\frac{R_2 E}{R_1 r + R_2 r + R_1 R_2}$.",
        "finalResult": "uc(t) = E(1 - exp(-t / (R1C))), r = 2,0 Ohm, L = 1,2.10-2 H."
      },
      {
        "id": "bac-s1-physique-chimie-2024-ex5",
        "title": "EXERCICE 5 : Radioactivité et décroissance radioactive",
        "points": 4,
        "intro": "Dans beaucoup de pays développés ou en voie de développement, les centrales nucléaires fournissent l'essentiel des besoins en électricité. Elles utilisent l'énergie libérée lors de la fission contrôlée de noyaux d'uranium $_{92}^{235}\\text{U}$ en noyaux plus légers. Bien que ne rejetant pas de $\\text{CO}_2$ (g) dans l'atmosphère, ces fissions produisent des déchets radioactifs comme le cobalt 60 dont le traitement et le stockage sont complexes.\nLa découverte de la radioactivité a permis entre autres de faire de nombreuses avancées dans le domaine médical avec l'apparition des premières radiographies et des traitements par radiothérapie.\nOn donne les symboles des éléments chimiques avec leur numéro atomique : $_{25}\\text{Mn}$, $_{26}\\text{Fe}$, $_{27}\\text{Co}$, $_{28}\\text{Ni}$.\nDonnées : $M(\\text{Co}) = 60 \\text{ g}\\cdot\\text{mol}^{-1}$ ; $M(\\text{Ni}) = 59,7 \\text{ g}\\cdot\\text{mol}^{-1}$ ; Nombre d'Avogadro $N_A = 6,02 \\times 10^{23} \\text{ mol}^{-1}$ ; $1 \\text{ an} = 365 \\text{ jours}$.",
        "questions": [
          {
            "num": "5.1",
            "text": "Citez les trois (03) types de radioactivité.",
            "bareme": "0,25pt"
          },
          {
            "num": "5.2",
            "text": "Donner la signification des lettres X, A et Z pour un noyau noté $_Z^X\\text{A}$ ?",
            "bareme": "0,25pt"
          },
          {
            "num": "5.3-1",
            "text": "Le cobalt 60 est un émetteur $\\beta^-$ de constante radioactive $\\lambda = 0{,}132\\ \\text{an}^{-1}$. Ecrire la réaction de désintégration d'un noyau de cobalt 60, puis en appliquant les lois de conservation à préciser identifier le noyau-fils émis.",
            "bareme": "0,5pt"
          },
          {
            "num": "5.3-2",
            "text": "Déterminer le nombre initial de noyaux radioactifs $N_0$ de cobalt 60 contenus dans une masse $m_0 = 1,2 \\text{ kg}$ de déchets renfermant $70 \\%$ en masse de cobalt 60.",
            "bareme": "0,25pt"
          },
          {
            "num": "5.3-3",
            "text": "On définit l'activité massique notée $A_m$ par le rapport de l'activité A sur la masse m à la date t. Calculer l'activité massique $A_{m0}$ du cobalt 60 à la date $t_0 = 0 \\text{ s}$ en l'exprimant en $\\text{Bq}\\cdot\\text{g}^{-1}$.",
            "bareme": "0,5pt"
          },
          {
            "num": "5.3-4-1",
            "text": "La loi de décroissance radioactive s’écrit $N(t) = N_0 e^{-\\lambda t}$. Tableau à compléter : $t$ (ans) = 0 ; 1,31 ; 2,62 ; 3,94 ; 5,25 ; 6,56 ; 7,87 ; 9,18 ; 10,5, et $N(t)$ correspondant. Tracer le graphe N=f(t) en complétant d'abord le tableau suivant et en prenant comme Échelles : 1 cm pour 1,31 ans et 1 cm pour $1,05 \\cdot 10^{24}$ noyaux",
            "bareme": "0,5 pt"
          },
          {
            "num": "5.3-4-2",
            "text": "Déterminer graphiquement la demi-vie $t_{1/2}$ du cobalt 60.",
            "bareme": "0,25pt"
          },
          {
            "num": "5.3-4-3",
            "text": "Calculer la masse du noyau-fils formé à la date $t_1$ correspondant à la date pour laquelle les trois quarts (3/4) des noyaux initiaux de cobalt 60 se sont désintégrés.",
            "bareme": "0,5pt"
          },
          {
            "num": "5.3-4-4",
            "text": "Calculer l'activité radioactive $A_1$ à la date $t_1$.",
            "bareme": "0,25pt"
          },
          {
            "num": "5.3-4-5",
            "text": "On suppose que le cobalt 60 n'est plus radioactif lorsque le rapport $\\frac{N(t)}{N_0} = \\frac{1}{1000}$ avec $t = k t_{1/2}$, où k est un entier naturel. Déterminer k puis en déduire la durée nécessaire pour que le cobalt 60 ne soit plus radioactif.",
            "bareme": "0,5pt"
          },
          {
            "num": "5.3-4-6",
            "text": "Sachant que la désintégration du cobalt 60 aboutit à la formation d'un noyau stable, non radioactif. Conclure en justifiant la nécessité ou non d'enfouir le cobalt 60 pour des raisons de sécurité.",
            "bareme": "0,25pt"
          }
        ],
        "solution": "5.1 : Radioactivité $\\alpha$ : émission de noyaux d'hélium ; Radioactivité $\\beta^-$ : émission de négaton ; Radioactivité $\\beta^+$ : émission d'un positron.\n\n5.2 : X désigne le symbole de l'élément chimique ; Z désigne le numéro atomique et A le nombre de masse.\n\n5.3-1 : Lois de Conservation de Soddy : Conservation du nombre de charge : $27 = Z - 1 \\Rightarrow Z = 27 + 1 = 28$. Conservation du nombre de masse A : $60 = A + 0 \\Rightarrow A = 60$. $Z = 28$ donc le noyau-fils émis est le Nickel. Equation de la réaction : $_{27}^{60}\\text{Co} \\rightarrow _{28}^{60}\\text{Ni} + _{-1}^{\\ 0}\\text{e}$.\n\n5.3-2 : $m_0(\\text{Co}) = \\frac{70}{100} \\times m_0 = \\frac{N_0}{N_A} M(\\text{Co}) \\Rightarrow N_0 = \\frac{70}{100} \\times \\frac{m_0 N_A}{M(\\text{Co})}$. AN : $N_0 = \\frac{70}{100} \\times 1200 \\times \\frac{6,02 \\cdot 10^{23}}{60} = 8,4 \\cdot 10^{24} \\text{ noyaux}$.\n\n5.3-3 : $A_{m0} = \\frac{A_0}{m_0(\\text{Co})} = \\frac{\\lambda N_0}{m_0(\\text{Co})} = \\frac{\\lambda N_A}{M(\\text{Co})} = \\frac{0,132 \\times 6,02 \\cdot 10^{23}}{60 \\times 365 \\times 24 \\times 3600} = 4,2 \\cdot 10^{13} \\text{ Bq}\\cdot\\text{g}^{-1}$.\n\n5.3-4-1 : Tableau complété :\nt (ans) : 0 | 1,31 | 2,62 | 3,94 | 5,25 | 6,56 | 7,87 | 9,18 | 10,5\nN(t) (10^24 noyaux) : 8,4 | 7,1 | 5,9 (ou 6,0) | 5,0 | 4,2 | 3,5 | 3,0 | 2,5 | 2,1\n\n5.3-4-2 : Graphiquement on trouve : $t_{1/2} = 5,25 \\text{ ans}$.\n\n5.3-4-3 : $n(\\text{Ni})_{\\text{formée}} = n(\\text{Co})_{\\text{désintég}} \\Rightarrow \\frac{m(\\text{Ni})}{M(\\text{Ni})} = \\frac{3}{4} \\frac{N_0}{N_A} \\Rightarrow m(\\text{Ni}) = \\frac{3}{4} \\frac{N_0}{N_A} M(\\text{Ni})$. AN : $m(\\text{Ni}) = \\frac{3}{4} \\times \\frac{8,4 \\cdot 10^{24}}{6,02 \\cdot 10^{23}} \\times 59,7 = 6,2 \\cdot 10^2 \\text{ g}$.\n\n5.3-4-4 : A la date $t_1$ on a : $A_1 = \\lambda N_1 = \\frac{1}{4} \\lambda N_0 = 0,25 \\times 4,19 \\cdot 10^{-9} \\times 8,4 \\cdot 10^{24} = 8,8 \\cdot 10^{15} \\text{ Bq}$.\n\n5.3-4-5 : $si \\ t = k t_{1/2} \\Rightarrow N = N_0 e^{-k \\ln 2} \\Rightarrow \\frac{N}{N_0} = \\frac{1}{1000} \\Rightarrow -k \\ln 2 = \\ln \\left(\\frac{1}{1000}\\right) \\Rightarrow k = \\frac{\\ln(1000)}{\\ln 2} \\approx 10$. La durée $\\Delta t = k t_{1/2} = 10 \\times 5,25 = 52,5 \\text{ ans}$.\n\n5.3-4-6 : Il est préférable d'enfouir les déchets radioactifs contenant le cobalt car il présente des dangers pour une durée inférieure à 52,5 ans ce qui représente $\\frac{1}{2}$ siècle de vie terrestre.",
        "finalResult": "N0 = 8,4.10^24 noyaux, Am0 = 4,2.10^13 Bq.g-1, t1/2 = 5,25 ans, m(Ni) = 6,2.10^2 g, A1 = 8,8.10^15 Bq, Delta t = 52,5 ans."
      }
    ],
    "notTranscribed": [
      "Schéma du dispositif de dosage pH-métrique",
      "Figure 1 et Figure 2 du sujet (dispositifs de déviation des ions)",
      "Figure 3 (circuit électrique avec bobine et condensateur)",
      "Figure 4 (courbe ub(t) et tangente (T))",
      "Graphe N=f(t) de l'exercice 5"
    ]
  },
  "bac-s2-physique-chimie-2024-official-pdf": {
    "exercises": [
      {
        "id": "bac-s2-physique-chimie-2024-ex1",
        "title": "EXERCICE 1",
        "points": 4,
        "intro": "L’acétate de benzyle ou l’éthanoate de benzyle de formule chimique $\\text{C}_9\\text{H}_{10}\\text{O}_2$ est un composé important dans l'industrie des parfums et des arômes. Apprécié pour son parfum floral et ses propriétés polyvalentes, il est utilisé comme solvant dans certaines synthèses organiques et il permet de donner le gout de fruits à des composés.\nAu laboratoire, l’éthanoate de benzyle peut être synthétisé en faisant réagir le phénylméthanol de formule $\\text{C}_6\\text{H}_5 - \\text{CH}_2 - \\text{OH}$ avec un acide carboxylique ou un de ses dérivés.\nMasses molaires en $\\text{g} \\cdot \\text{mol}^{-1}$ : Anhydride éthanoïque : $102$ ; éthanoate de benzyle : $150$ ; Phénylméthanol : $108$ ;\nMasse volumique de l’anhydride éthanoïque en $\\text{g} \\cdot \\text{cm}^{-3}$ : $1,08$.",
        "questions": [
          {
            "num": "1.1.1",
            "text": "Synthèse à partir de l’acide éthanoïque : on mélange dans un ballon de l’acide éthanoïque et du phénylméthanol en présence d’acide sulfurique concentré, puis on chauffe le mélange quelques minutes. Donner les caractéristiques de cette réaction. Pourquoi ajoute-t-on de l’acide sulfurique ?",
            "bareme": "0,75pt"
          },
          {
            "num": "1.1.3",
            "text": "Ecrire l’équation bilan de cette réaction.",
            "bareme": "0,25pt"
          },
          {
            "num": "1.2.1",
            "text": "Synthèse à partir de l’anhydride éthanoïque : on introduit dans un ballon du phénylméthanol de masse $m_1 = 3{,}0$ g, de l’anhydride éthanoïque de volume $V = 2{,}50$ cm³ et quelques grains de pierre ponce, puis on chauffe à reflux quelques minutes. Après extraction et purification, on obtient de l’éthanoate de benzyle de masse $m_2 = 3{,}5$ g. Quel est l’avantage de cette synthèse comparée à celle de la partie 1.1. ?",
            "bareme": "0,25pt"
          },
          {
            "num": "1.2.2",
            "text": "Ecrire l’équation bilan de cette réaction.",
            "bareme": "0,5pt"
          },
          {
            "num": "1.2.3",
            "text": "Montrer qu’un réactif est utilisé en excès. Préciser lequel",
            "bareme": "0,5pt"
          },
          {
            "num": "1.2.4",
            "text": "Calculer le rendement de cette réaction.",
            "bareme": "0,75pt"
          },
          {
            "num": "1.3.1",
            "text": "Étude cinétique de la synthèse à partir de l’anhydride : le suivi par titrage a donné l’évolution de la concentration $C$ en anhydride éthanoïque en fonction du temps $t$ (courbe de la figure 1, dans le sujet PDF). Déterminer les vitesses volumiques de disparition de cette réaction aux dates t1 = 40 min et t2 = 120 min",
            "bareme": "0,5pt"
          },
          {
            "num": "1.3.2",
            "text": "Définir et déterminer le temps de demi-réaction.",
            "bareme": "0,5pt"
          }
        ],
        "solution": "1.1.1 : - Réaction lente, limitée, réversible (limitée) et athermique.\n- L’acide sulfurique ajouté a pour rôle d’accélérer la réaction : il joue le rôle de catalyseur.\n\n1.1.3 : $\\text{CH}_3 - \\text{COOH} + \\text{HO} - \\text{CH}_2 - \\text{C}_6\\text{H}_5 \\rightleftarrows \\text{CH}_3 - \\text{COO} - \\text{CH}_2 - \\text{C}_6\\text{H}_5 + \\text{H}_2\\text{O}$\n\n1.2.1 : L’anhydride éthanoïque est plus réactif, cette réaction est plus rapide et elle est totale.\n\n1.2.2 : $\\text{CH}_3 - \\text{CO} - \\text{O} - \\text{CO} - \\text{CH}_3 + \\text{HO} - \\text{CH}_2 - \\text{C}_6\\text{H}_5 \\rightarrow \\text{CH}_3 - \\text{COO} - \\text{CH}_2 - \\text{C}_6\\text{H}_5 + \\text{CH}_3 - \\text{COOH}$\n\n1.2.3 : $n_{\\text{anhydride}} = \\frac{m}{M} = \\frac{\\rho V}{M} = \\frac{1,08 \\times 2,5}{102} = 0,02647 \\text{ mol}$ ; $n_{\\text{anhydride}} = 0,026 \\text{ mol}$.\n$n_{\\text{phénylméthanol}} = \\frac{m}{M} = \\frac{3,0}{108} = 0,02777 \\text{ mol}$ ; $n_{\\text{phénylméthanol}} = 0,028 \\text{ mol}$.\n$\\frac{n_{\\text{phénylméthanol}}}{1} > \\frac{n_{\\text{anhydride éthanoïque}}}{1}$ : Le phénylméthanol est le réactif en excès.\n\n1.2.4 : Le rendement est le rapport de la quantité de produit obtenue à la quantité maximale attendue, $r = \\frac{n(\\text{produit})}{n_{\\text{max}}} \\times 100$ ; le réactif limitant est l’anhydride éthanoïque, donc $n_{\\text{max}} = n_{\\text{anhydride éthanoïque}}$ ;\nLe nombre de $\\text{mol}$ du produit formé est $n(\\text{produit}) = \\frac{m}{M} = \\frac{3,5}{150} = 0,023333 = 0,023 \\text{ mol}$\n$r = \\frac{0,023}{0,026} \\times 100 \\approx 88 \\%$\n\n1.3.1 : La vitesse à la date $t$ est déterminée à partir de la méthode des tangentes.\n• A la date $t = 40 \\text{ min}$ le calcul donne $v_{t = 40} = 1,07 \\cdot 10^{-1} \\text{ mmol} \\cdot \\text{L}^{-1} \\cdot \\text{min}^{-1}$\n• A la date $t = 120 \\text{ min}$ graphiquement on a : $v_{t = 120} = 4 \\cdot 10^{-2} \\text{ mmol} \\cdot \\text{L}^{-1} \\cdot \\text{min}^{-1}$\n\n1.3.2 : Le temps de demi-réaction $t_{1/2}$ est la durée au bout de laquelle la moitié du réactif limitant a disparu.\nSa valeur est $t_{1/2} \\simeq 103 \\text{ min}$.",
        "finalResult": "1.1.1 : Réaction lente, limitée et athermique. Catalyseur : acide sulfurique.\n1.1.3 : Équation bilan établie.\n1.2.1 : Réaction rapide et totale.\n1.2.2 : Équation bilan établie.\n1.2.3 : Phénylméthanol en excès.\n1.2.4 : $r = 88 \\%$.\n1.3.1 : $v_{40} = 1,07 \\cdot 10^{-1} \\text{ mmol} \\cdot \\text{L}^{-1} \\cdot \\text{min}^{-1}$ et $v_{120} = 4 \\cdot 10^{-2} \\text{ mmol} \\cdot \\text{L}^{-1} \\cdot \\text{min}^{-1}$.\n1.3.2 : $t_{1/2} \\simeq 103 \\text{ min}$."
      },
      {
        "id": "bac-s2-physique-chimie-2024-ex2",
        "title": "EXERCICE 2",
        "points": 4,
        "intro": "Les amines sont des composés organiques qui peuvent être considérés comme des dérivés de l'ammoniac ($\\text{NH}_3$) où un ou plusieurs des atomes d'hydrogène sont remplacés par des groupes alkyle ou aryle.\nUn groupe d’élèves se propose d’étudier une amine notée B. Pour cela, les élèves introduisent une solution aqueuse de l’amine B de concentration molaire $C_0$ inconnue et de volume $V_0 = 20 \\text{ mL}$ dans une fiole jaugée de $500 \\text{ mL}$. Ils complètent jusqu’au trait de jauge avec de l’eau distillée. Ils obtiennent ainsi une solution aqueuse S.\nLes élèves dosent un volume $V = 20 \\text{ mL}$ de la solution S à l’aide d’une solution d’acide chlorhydrique ($\\text{H}_3\\text{O}^+ + \\text{C}\\ell^-$) de concentration molaire $C_a = 0,05 \\text{ mol} \\cdot \\text{L}^{-1}$.\nLe dosage suivi au pH-mètre à 25 °C a donné le tableau de valeurs suivant.\n$V_a$ (mL) : 10 ; 15 ; 20 ; 25 ; 30 ; 35 ; 36 ; 38 ; 39 ; 40 ; 41,5 ; 43 ; 45 ; 50\npH : 11,1 ; 10,9 ; 10,7 ; 10,5 ; 10,2 ; 9,8 ; 9,7 ; 9,3 ; 8,5 ; 6,1 ; 3,3 ; 2,7 ; 2,4 ; 2,1",
        "questions": [
          {
            "num": "2.1",
            "text": "Définir une base selon Bronsted.",
            "bareme": "0,25pt"
          },
          {
            "num": "2.2",
            "text": "Faire un schéma annoté du dispositif de dosage.",
            "bareme": "0,5pt"
          },
          {
            "num": "2.3.1",
            "text": "Tracer la courbe de variation du pH du milieu en fonction du volume Va d’acide versé. Echelles : 1cm pour 5mL et 1 cm pour une unité de pH",
            "bareme": "0,5pt"
          },
          {
            "num": "2.3.2",
            "text": "Déterminer graphiquement les coordonnées du point d’équivalence et la valeur du pka du couple acide/base. En déduire la formule et le nom de la base dosée. On donne : (CH3)3NH+/(CH3)3N : pKa = 9,8 ; C2H5NH3+/C2H5NH2 : pKa = 10,7 et NH4+/NH3 : pKa= 9,2.",
            "bareme": "0,75pt"
          },
          {
            "num": "2.3.3",
            "text": "Déterminer la concentration C0 de la solution de base.",
            "bareme": "0,25pt"
          },
          {
            "num": "2.3.4",
            "text": "Calculer les concentrations des espèces chimiques B de la base et BH+ de son acide conjugué en solution au moment où le volume d’acide chlorhydrique versé vaut 40 mL. Retrouver la valeur du pKa du couple BH+/B.",
            "bareme": "0,5pt"
          },
          {
            "num": "2.4.1",
            "text": "Ecrire l’équation bilan de la réaction support du dosage.",
            "bareme": "0,25pt"
          },
          {
            "num": "2.4.2",
            "text": "Calculer la constante de réaction Kr. Conclure.",
            "bareme": "0,5pt"
          },
          {
            "num": "2.5",
            "text": "En fait, l’amine est le produit d’une réaction de décarboxylation d’un acide \\alpha-aminé noté R-CH(NH2)COOH. Ecrire l’équation de décarboxylation et identifier R",
            "bareme": "0,5 pt"
          }
        ],
        "solution": "2.1 : Toute espèce chimique capable de capter un proton $\\text{H}^+$.\n\n2.2 : (voir schéma du corrigé officiel)\n\n2.3.1 : (voir courbe du corrigé officiel)\n\n2.3.2 : Coordonnées du point d’équivalence $E(40 \\text{ mL} ; 6,1)$.\nLe $\\text{pH}$ à la demi-équivalence est égal au $\\text{pka} \\Rightarrow \\text{pKa} = 10,7$.\nLa nature de la base dosée : la base est $\\text{C}_2\\text{H}_5-\\text{NH}_2$.\n\n2.3.3 : Équivalence $\\Rightarrow C_a V_a = C_b V_b \\Rightarrow C_b = \\frac{C_a V_a}{V_b} = \\frac{0,05 \\times 40}{20} = 0,1 \\text{ mol} / \\text{L}$.\nDilution $\\Rightarrow C_0 V_0 = C_b V_b \\Rightarrow C_0 = \\frac{C_b V_b}{V_0} = \\frac{0,1 \\times 500}{20} = 2,5 \\text{ mol} / \\text{L}$.\n\n2.3.4 : • $[\\text{C}\\ell^-] = \\frac{C_a V_a}{V_a + V_b} = \\frac{0,05 \\times 40}{40 + 20} = 3,33 \\cdot 10^{-2} \\text{ mol} / \\text{L}$.\n• Électroneutralité $\\Rightarrow [\\text{BH}^+] + [\\text{OH}^-] - [\\text{H}_3\\text{O}^+] = [\\text{C}\\ell^-] - [\\text{H}_3\\text{O}^+] \\cong [\\text{C}\\ell^-] = 3,33 \\cdot 10^{-2} \\text{ mol} / \\text{L}$.\n• Conservation de la matière $\\Rightarrow [\\text{B}] = [\\text{B}]_{\\text{initial}} - [\\text{BH}^+] = \\frac{C_b V_b}{V_a + V_b} - [\\text{BH}^+] = \\frac{C_b V_b}{V_a + V_b} - ([\\text{C}\\ell^-] - [\\text{H}_3\\text{O}^+]) \\cong [\\text{H}_3\\text{O}^+] = 7,94 \\cdot 10^{-7} \\text{ mol} / \\text{L}$.\n$K_a = \\frac{[\\text{H}_3\\text{O}^+] \\times [\\text{B}]}{[\\text{BH}^+]} = \\frac{(7,94 \\cdot 10^{-7})^2}{3,33 \\cdot 10^{-2}} = 1,89 \\cdot 10^{-11} \\Rightarrow \\text{pKa} = -\\log K_a = -\\log(1,89 \\cdot 10^{-11}) = 10,7$.\n\n2.4.1 : $\\text{C}_2\\text{H}_5-\\text{NH}_2 + (\\text{H}_3\\text{O}^+ + \\text{C}\\ell^-) \\rightarrow (\\text{C}_2\\text{H}_5-\\text{NH}_3^+ + \\text{C}\\ell^-) + \\text{H}_2\\text{O}$\n\n2.4.2 : $K_r = \\frac{[\\text{BH}^+]}{[\\text{H}_3\\text{O}^+] \\times [\\text{B}]} = \\frac{1}{K_a} = \\frac{1}{10^{-10,7}} = 5,02 \\cdot 10^{10}$. $K_r > 10^4 \\Rightarrow$ la réaction est totale.\n\n2.5 : $\\text{R}-\\text{CH}(\\text{NH}_2)\\text{COOH} \\rightarrow \\text{R}-\\text{CH}_2-\\text{NH}_2 + \\text{CO}_2$. R est le methyl $\\text{CH}_3$.",
        "finalResult": "2.3.2 : $E(40 \\text{ mL} ; 6,1)$ ; $\\text{pKa} = 10,7$ ; Amine : $\\text{C}_2\\text{H}_5-\\text{NH}_2$.\n2.3.3 : $C_0 = 2,5 \\text{ mol} \\cdot \\text{L}^{-1}$.\n2.3.4 : $[\\text{B}] = 7,94 \\cdot 10^{-7} \\text{ mol} \\cdot \\text{L}^{-1}$, $[\\text{BH}^+] = 3,33 \\cdot 10^{-2} \\text{ mol} \\cdot \\text{L}^{-1}$, $\\text{pKa} = 10,7$.\n2.4.2 : $K_r = 5,02 \\cdot 10^{10}$ (réaction totale).\n2.5 : $\\text{R} = \\text{CH}_3$."
      },
      {
        "id": "bac-s2-physique-chimie-2024-ex3",
        "title": "EXERCICE 3",
        "points": 4,
        "intro": "On considère un dispositif d’analyse de particules, constitué de trois parties : une chambre d’accélération, un filtre de vitesse et une chambre de déviation.\nDes ions positifs isotopes du cuivre $^{63}\\text{Cu}^{2+}$ et $^x\\text{Cu}^{2+}$ de même charge $q = 2e$, de masse respective $m = 63u$ et $m' = x u$, émis à partir du point $\\text{O}_1$ avec une vitesse initiale négligeable, sont accélérés entre $\\text{O}_1$ et $\\text{O}_2$ par la tension $U_0$ existant entre les plaques $\\text{P}_1$ et $\\text{P}_2$ telle que $|U_0| = |U_{\\text{P}_1\\text{P}_2}| = 5 \\cdot 10^3 \\text{ V}$.\nOn donne : $e = 1,6 \\cdot 10^{-19} \\text{ C}$ et $u = 1,67 \\cdot 10^{-27} \\text{ kg}$.",
        "questions": [
          {
            "num": "3.1.1",
            "text": "Quel est le signe de la tension $U_{\\text{P}_1\\text{P}_2}$? Justifier.",
            "bareme": "0,25pt"
          },
          {
            "num": "3.1.2",
            "text": "Calculer la vitesse v de l'isotope $^{63}\\text{Cu}^{2+}$ en $\\text{O}_2$.",
            "bareme": "0,25pt"
          },
          {
            "num": "3.1.3",
            "text": "v et v' désignent respectivement les vitesses en $\\text{O}_2$ des deux isotopes $^{63}\\text{Cu}^{2+}$ et $^x\\text{Cu}^{2+}$. Etablir la relation entre v, v', m et m'.",
            "bareme": "0,5pt"
          },
          {
            "num": "3.1.4",
            "text": "Le rapport $\\frac{v}{v'} = 1,016$ ; en déduire la valeur entière x du nombre de masse de l'ion $^x\\text{Cu}^{2+}$.",
            "bareme": "0,25 pt"
          },
          {
            "num": "3.2.1.",
            "text": "Filtre de vitesse : les ions pénètrent en $\\text{O}_2$ entre deux plaques horizontales P et Q distantes de $d = 20$ cm, entre lesquelles on établit la différence de potentiel $U = V_P - V_Q = 1{,}50 \\cdot 10^3$ V, qui crée un champ électrique $\\vec{E}$. Un champ magnétique $\\vec{B}$, perpendiculaire aux vitesses $\\vec{v}$ et $\\vec{v}'$ et au champ $\\vec{E}$, règne entre les plaques. Déterminer le sens du champ magnétique $\\vec{B}$ pour que les ions $^{63}\\text{Cu}^{2+}$, arrivant en $\\text{O}_2$, traversent le dispositif par un mouvement rectiligne uniforme avec la vitesse v.",
            "bareme": "0,25pt"
          },
          {
            "num": "3.2.2.",
            "text": "Exprimer l’intensité B du champ magnétique en fonction de v, U, d. Calculer B. Dans quel sens sont alors déviés les ions $^x\\text{Cu}^{2+}$ ?",
            "bareme": "0,5pt"
          },
          {
            "num": "3.2.3",
            "text": "Déterminer la valeur B' du champ magnétique pour que les ions $^x\\text{Cu}^{2+}$ traversent le dispositif sans subir de déviation.",
            "bareme": "0,5pt"
          },
          {
            "num": "3.3.1",
            "text": "Spectrographe de masse : en faisant varier $B$ dans le filtre de vitesse, on fait passer par le point O l’un ou l’autre des isotopes. Les ions pénètrent alors dans la chambre de déviation, où règne un champ magnétique $\\vec{B}_0$ d’intensité $B_0 = 0{,}5$ T. C et C’ sont les points d’impact des ions $^{63}\\text{Cu}^{2+}$ et $^{x}\\text{Cu}^{2+}$ (figure 2). Etablir l'expression du rayon R de la trajectoire de l'ion $^{63}\\text{Cu}^{2+}$. Calculer R.",
            "bareme": "0,5pt"
          },
          {
            "num": "3.3.2",
            "text": "On place au niveau des collecteurs C et C’ un dispositif permettant de mesurer les intensités des courants I et I’ correspondant au nombre d’ions N et N’ y arrivant par seconde. On trouve que $I = \\frac{7}{3} I'$. En déduire les pourcentages en ions $^{63}\\text{Cu}^{2+}$ et $^x\\text{Cu}^{2+}$ dans le cuivre naturel.",
            "bareme": "1pt"
          }
        ],
        "solution": "3.1.1 : $\\vec{F}$ est dirigé de $\\text{P}_1$ vers $\\text{P}_2$. Or $\\vec{F} = q\\vec{E}$ et $q = 2e > 0 \\Rightarrow \\vec{F}$ et $\\vec{E}$ ont même sens et $\\vec{E}$ a le sens des potentiels décroissants $\\Rightarrow V_{\\text{P}_1} > V_{\\text{P}_2} \\Rightarrow V_{\\text{P}_1} - V_{\\text{P}_2} = U_0 > 0$.\n\n3.1.2 : T.E.C. $\\frac{1}{2} m v^2 = q U_0 = 2e U_0 \\Rightarrow v = \\sqrt{\\frac{4e U_0}{m}}$. A.N. $v = 1,74 \\cdot 10^5 \\text{ m} \\cdot \\text{s}^{-1}$.\n\n3.1.3 : $\\frac{1}{2} m v^2 = q U_0 = \\frac{1}{2} m' {v'}^2 \\Rightarrow m v^2 = m' {v'}^2 \\Rightarrow \\frac{v}{v'} = \\sqrt{\\frac{m'}{m}}$.\n\n3.1.4 : $1,016 = \\sqrt{\\frac{x u}{63 u}} \\Rightarrow x = 65$.\n\n3.2.1. : $\\vec{B}$ est sortant ($\\odot$) pour que $\\vec{F}_m$ soit dirigé vers le bas.\n\n3.2.2. : $\\vec{F}_e = -\\vec{F}_m \\Rightarrow F_e = F_m \\Rightarrow qE = qvB \\Rightarrow B = \\frac{U}{vd}$. A.N. $B = 4,3 \\cdot 10^{-2} \\text{ T}$.\nDéviation des ions $^x\\text{Cu}^{2+}$ : $v > v' \\Rightarrow F_m > F_m' \\Rightarrow F_e > F_m' \\Rightarrow$ Ils seront déviés vers le haut.\n\n3.2.3 : $B' = \\frac{U}{v'd} = \\frac{U}{\\frac{v}{1,016}d} = 1,016 \\frac{U}{vd}$ donc $B' = 4,38 \\cdot 10^{-2} \\text{ T}$.\n\n3.3.1 : $F_m = m a_n \\Rightarrow q v B_0 = m \\frac{v^2}{R} \\Rightarrow R = \\frac{m v}{q B_0}$. A.N. $R = 1,14 \\cdot 10^{-1} \\text{ m}$.\n\n3.3.2 : $I = \\frac{7}{3} I' \\Rightarrow N = \\frac{7}{3} N' \\Rightarrow \\frac{N}{7} = \\frac{N'}{3}$, soit $N = 7k$ et $N' = 3k$ pour un même nombre $k$ : sur $10k$ ions, $7k$ sont des ions $^{63}\\text{Cu}^{2+}$ et $3k$ des ions $^{x}\\text{Cu}^{2+}$.\nLe cuivre naturel est composé de $70 \\%$ de $^{63}\\text{Cu}$ et $30 \\%$ de $^{65}\\text{Cu}$.",
        "finalResult": "3.1.1 : $U_{\\text{P}_1\\text{P}_2} > 0$.\n3.1.2 : $v = 1,74 \\cdot 10^5 \\text{ m} \\cdot \\text{s}^{-1}$.\n3.1.3 : $\\frac{v}{v'} = \\sqrt{\\frac{m'}{m}}$.\n3.1.4 : $x = 65$.\n3.2.1 : $\\vec{B}$ sortant.\n3.2.2 : $B = 4,3 \\cdot 10^{-2} \\text{ T}$ ; déviation vers le haut pour $^x\\text{Cu}^{2+}$.\n3.2.3 : $B' = 4,38 \\cdot 10^{-2} \\text{ T}$.\n3.3.1 : $R = 1,14 \\cdot 10^{-1} \\text{ m}$.\n3.3.2 : $70 \\%$ de $^{63}\\text{Cu}$ et $30 \\%$ de $^{65}\\text{Cu}$."
      },
      {
        "id": "bac-s2-physique-chimie-2024-ex4",
        "title": "EXERCICE 4",
        "points": 4,
        "intro": "Un générateur délivrant une tension alternative sinusoïdale de fréquence N, de valeur maximale $U_m$ et d’expression $u(t) = U_m \\cos(2\\pi Nt)$, un résistor de résistance $R = 16 \\; \\Omega$, une bobine d’inductance L et de résistance négligeable, un condensateur de capacité C et un ampèremètre (figure 3). Un oscilloscope bicourbe permet de visualiser les tensions $u(t)$ aux bornes du générateur et $u_L(t)$ aux bornes de la bobine.\n(voir figures 2, 3 et 4 du sujet officiel)",
        "questions": [
          {
            "num": "4.1",
            "text": "Reproduire la figure 3 sur la copie et préciser les branchements de l’oscilloscope permettant de visualiser u et uL.",
            "bareme": "0,5pt"
          },
          {
            "num": "4.2.1",
            "text": "Base de temps : 2,5 ms/div ; sensibilité verticale : 2 V/div (oscillogrammes de la figure 4, dans le sujet PDF). identifier uL(t) sachant que la tension uL(t) est en avance de phase sur u(t) .",
            "bareme": "0,5 pt"
          },
          {
            "num": "4.2.2",
            "text": "Déterminer : - les tensions maximales Um aux bornes du générateur et ULm aux bornes de la bobine ; - la fréquence N de la tension u(t) délivrée par le générateur ; - la phase ($\\varphi_{u_L/u}$) de la tension uL(t) par rapport à la tension u(t).",
            "bareme": "01pt"
          },
          {
            "num": "4.3.1",
            "text": "Écrire les équations horaires numériques des tensions u(t) et uL(t).",
            "bareme": "0,5pt"
          },
          {
            "num": "4.3.2",
            "text": "Déterminer la phase ($\\varphi_{i/u}$) de l’intensité i(t) du courant par rapport à la tension u(t) aux bornes du générateur sachant que $\\varphi_{i/u} = \\varphi_{i/u_L} + \\varphi_{u_L/u}$.",
            "bareme": "0,25pt"
          },
          {
            "num": "4.3.3",
            "text": "Justifier que le circuit est à la résonance d’intensité.",
            "bareme": "0,25pt"
          },
          {
            "num": "4.4",
            "text": "Déterminer : la valeur de l’intensité du courant mesurée par l’ampèremètre ; la valeur de l’inductance L ; la capacité C ; la largeur de la bande passante en fréquence $\\Delta N$.",
            "bareme": "01pt"
          }
        ],
        "solution": "4.1 : (voir schéma du corrigé officiel)\n\n4.2.1 : $C_2$ Correspond à $u_L(t)$ car la courbe $C_2$ atteint son maximum la première. $C_1$ Correspond à $u(t)$.\n\n4.2.2 : - Tension maximale aux bornes du générateur : $U_m = 2 \\times 3 = 6 \\text{ V}$.\n- Tension maximale aux bornes de la bobine : $U_{Lm} = 5 \\times 2 = 10 \\text{ V}$.\n- Fréquence de la tension $u(t)$ : $N = \\frac{1}{T} = \\frac{1}{2,5 \\cdot 10^{-3} \\times 4} = 100 \\text{ Hz}$.\n- Phase de $u_L(t)$ par rapport à $u(t)$ : $\\varphi_{u_L/u} = 2\\pi \\frac{\\tau}{T}$ ; le décalage $\\tau$ vaut le quart de la période ($\\tau = \\frac{T}{4}$), donc $\\varphi_{u_L/u} = 2\\pi \\times \\frac{1}{4} = \\frac{\\pi}{2} \\text{ rad}$.\n\n4.3.1 : $u(t) = 6 \\cos(200\\pi t)$ ; $u_L(t) = 10 \\cos(200\\pi t + \\frac{\\pi}{2})$.\n\n4.3.2 : $\\varphi_{i/u} = \\varphi_{i/u_L} + \\varphi_{u_L/u} = -\\frac{\\pi}{2} + \\frac{\\pi}{2} = 0$.\n\n4.3.3 : Le circuit est à la résonance d’intensité car $\\varphi_{i/u} = 0$.\n\n4.4 : - Indication de l’ampèremètre : $I_0 = \\frac{I_{om}}{\\sqrt{2}} = \\frac{U_m}{R\\sqrt{2}} = \\frac{6}{16\\sqrt{2}} = 0,265 \\text{ A}$.\n- Valeur de l’inductance L : $U_{Lm} = L \\omega I_{om} \\Rightarrow L = \\frac{U_{Lm}}{2\\pi N I_{om}} = \\frac{10}{200\\pi \\times 0,375} = 0,042 \\text{ H}$.\n- Valeur du condensateur C : $LC\\omega^2 = 1 \\Rightarrow C = \\frac{1}{4\\pi^2 N^2 L} = \\frac{1}{4\\pi^2 \\times 100^2 \\times 0,042} = 6 \\cdot 10^{-5} \\text{ F}$.\n- Bande passante en fréquence $\\Delta N$ : $Q = \\frac{U_{Lm}}{U_m} = \\frac{N_0}{\\Delta N} \\Rightarrow \\Delta N = N_0 \\frac{U_m}{U_{Lm}} = 100 \\times \\frac{6}{10} = 60 \\text{ Hz}$.",
        "finalResult": "4.2.2 : $U_m = 6 \\text{ V}$ ; $U_{Lm} = 10 \\text{ V}$ ; $N = 100 \\text{ Hz}$ ; $\\varphi_{u_L/u} = \\frac{\\pi}{2} \\text{ rad}$.\n4.3.1 : $u(t) = 6 \\cos(200\\pi t)$ et $u_L(t) = 10 \\cos(200\\pi t + \\frac{\\pi}{2})$.\n4.3.2 : $\\varphi_{i/u} = 0$.\n4.3.3 : Circuit à la résonance d'intensité.\n4.4 : $I_0 = 0,265 \\text{ A}$ ; $L = 0,042 \\text{ H}$ ; $C = 6 \\cdot 10^{-5} \\text{ F}$ ; $\\Delta N = 60 \\text{ Hz}$."
      },
      {
        "id": "bac-s2-physique-chimie-2024-ex5",
        "title": "EXERCICE 5",
        "points": 4,
        "intro": "En $1887$ le physicien allemand Heinrich HERTZ réalise des expériences sur les ondes électromagnétiques de grandes longueurs d’onde. Il remarque alors qu’un rayonnement peut favoriser des décharges électriques.\nDonnées : Constante de Planck : $h = 6,63 \\cdot 10^{-34} \\text{ J} \\cdot \\text{s}$ ; Électron volt ($\\text{eV}$) : $1,6 \\cdot 10^{-19} \\text{ J}$ ; célérité de la lumière : $c = 3,0 \\cdot 10^8 \\text{ m} \\cdot \\text{s}^{-1}$ ; masse électron $m_e = 9,1 \\cdot 10^{-31} \\text{ kg}$ ; nanomètre : $1 \\text{ nm} = 10^{-9} \\text{ m}$.",
        "questions": [
          {
            "num": "5.1.1",
            "text": "Étude de l’effet photoélectrique : on utilise un laser qui émet une lumière monochromatique de longueur d’onde $\\lambda = 435{,}3$ nm. On éclaire une plaque de métal avec cette radiation ; un capteur détecte un électron d’énergie cinétique $E_c = 0{,}55$ eV. Définir l’effet photoélectrique. Quel modèle de la lumière permet de l’expliquer ?",
            "bareme": "0,5pt"
          },
          {
            "num": "5.1.2",
            "text": "Calculer la vitesse de l’électron émis.",
            "bareme": "0,5pt"
          },
          {
            "num": "5.1.3",
            "text": "Définir le travail d’extraction W0 puis calculer sa valeur pour le métal utilisé.",
            "bareme": "0,75pt"
          },
          {
            "num": "5.1.4",
            "text": "On éclaire le même métal par un autre laser de longueur d’onde $\\lambda_1 = 580 \\text{ nm}$. L’effet photo électrique est –il toujours observé ? Justifier la réponse.",
            "bareme": "0,75pt"
          },
          {
            "num": "5.2.1",
            "text": "Niveaux d’énergie de l’atome d’hydrogène : $E_n = -\\frac{E_0}{n^2}$ avec $E_0 = 13{,}6$ eV et $n$ entier naturel non nul. L’atome est au niveau d’énergie n = 2. Il absorbe un photon de longueur d’onde $\\lambda = 435,3 \\text{ nm}$. On note une transition du niveau d’énergie n = 2 au niveau d’énergie m. Déterminer la valeur de m puis schématiser la transition électronique correspondante.",
            "bareme": "01pt"
          },
          {
            "num": "5.2.2",
            "text": "On éclaire le tube rempli de gaz hydrogène se trouvant à l’état fondamental avec un photon d’énergie E= 14,0 eV. Quel est l’état final de l’atome d’hydrogène ?",
            "bareme": "0,5pt"
          }
        ],
        "solution": "5.1.1 : L’effet photoélectrique est l’émission d’électrons par un métal soumis à un rayonnement convenable d’ondes électromagnétiques. Ce phénomène est expliqué par le modèle corpusculaire de la lumière.\n\n5.1.2 : Vitesse d’un électron est telle que $E_c = \\frac{1}{2} m v^2 \\Rightarrow v = \\sqrt{\\frac{2E_c}{m}} = 4,4 \\cdot 10^5 \\text{ m} \\cdot \\text{s}^{-1}$.\n\n5.1.3 : Le travail d’extraction est l’énergie minimale à fournir à l’électron pour qu’il se détache du métal.\nLe bilan énergétique est $E = W_0 + E_c \\Rightarrow W_0 = E - E_c$. $W_0 = 2,86 - 0,55 = 2,31 \\text{ eV}$.\n\n5.1.4 : L’énergie de ce photon est $E = \\frac{hc}{\\lambda} = \\frac{6,63 \\cdot 10^{-34} \\times 3 \\cdot 10^8}{580 \\cdot 10^{-9}} = 3,429 \\cdot 10^{-19} \\text{ J} = 2,14 \\text{ eV}$.\n$2,14 \\text{ eV} < 2,31 \\text{ eV}$ : Ce photon a une énergie inférieure à l’énergie minimale requise pour arracher un électron.\nLe phénomène n’est pas observé.\n\n5.2.1 : Au cours de cette transition ; la loi de conservation de l’énergie s’écrit : $E = E_m - E_2$\n$\\frac{hc}{\\lambda} = -\\frac{E_0}{m^2} - \\left(-\\frac{E_0}{2^2}\\right) = -\\frac{E_0}{m^2} + \\frac{E_0}{2^2} \\Rightarrow \\frac{1}{m^2} = \\frac{1}{4} - \\frac{hc}{\\lambda E_0} \\Rightarrow m = 2 \\sqrt{1 - \\frac{\\lambda E_0}{4hc}} = 5,0$.\n\n5.2.2 : Le photon d’énergie $E = 14,0 \\text{ eV}$ possède une énergie supérieure à l’énergie d’ionisation à partir de l’état fondamental. L’atome passe de l’état fondamental à l’état ionisé.",
        "finalResult": "5.1.2 : $v = 4,4 \\cdot 10^5 \\text{ m} \\cdot \\text{s}^{-1}$.\n5.1.3 : $W_0 = 2,31 \\text{ eV}$.\n5.1.4 : Effet non observé.\n5.2.1 : $m = 5$.\n5.2.2 : Atome ionisé."
      }
    ],
    "notTranscribed": [
      "Figure 1",
      "Figure 2",
      "Figure 3",
      "Figure 4"
    ]
  },
  "bac-steg-maths-2023-official-pdf": {
    "exercises": [
      {
        "id": "bac-steg-maths-2023-ex1",
        "title": "EXERCICE 1",
        "points": 5,
        "intro": "Un entrepreneur doit effectuer des travaux de carrelage et de peinture sur un chantier.\nLes travaux de carrelage nécessitent par jour et par carreleur $150\\,000$ F de matériel et $50\\,000$ F de main d’œuvre.\nLes travaux de peinture nécessitent par jour et par peintre $100\\,000$ F de matériel et $100\\,000$ F de main d’œuvre.\nChaque ouvrier doit disposer d’une brouette et l’entreprise en possède $7$.\nL’entrepreneur dispose par jour d’un budget de $1\\,000\\,000$ F pour le matériel et de $600\\,000$ F pour la main d’œuvre.\nOn note $x$ le nombre de carreleurs embauchés par jour et $y$ le nombre de peintres embauchés par jour.",
        "questions": [
          {
            "num": "1)",
            "text": "Montrer que les contraintes de cet entrepreneur se traduisent par le système d’inéquations $(E)$ suivant : $(E) : \\left\\{\\begin{matrix} x \\ge 0 ; y \\ge 0 \\\\ x + y \\le 7 \\\\ x + 2y \\le 12 \\\\ 3x + 2y \\le 20 \\end{matrix}\\right.$",
            "bareme": "01 point"
          },
          {
            "num": "2) a)",
            "text": "L’entrepreneur réalise par jour un bénéfice de $30\\,000$ F sur le travail de chaque carreleur et $40\\,000$ F sur celui de chaque peintre. On note $B$ le bénéfice total qu’il réalise par jour. Exprimer $B$ en fonction $x$ et $y$.",
            "bareme": "01,5 point"
          },
          {
            "num": "b)",
            "text": "Déterminer graphiquement le nombre de carreleurs et le nombre de peintres que l’entrepreneur doit faire travailler chaque jour pour assurer un bénéfice maximal.",
            "bareme": "01,5 point"
          },
          {
            "num": "c)",
            "text": "Calculer ce bénéfice maximal.",
            "bareme": "01 point"
          }
        ],
        "solution": "1) : $(E):\\left\\{\\begin{matrix} x \\ge 0, y \\ge 0 \\\\ x + y \\le 7 \\\\ 50\\,000x + 100\\,000y \\le 600\\,000 \\\\ 150\\,000x + 100\\,000y \\le 1\\,000\\,000 \\end{matrix}\\right. \\Longleftrightarrow (E):\\left\\{\\begin{matrix} x \\ge 0, y \\ge 0 \\\\ x + y \\le 7 \\\\ x + 2y \\le 12 \\\\ 3x + 2y \\le 20 \\end{matrix}\\right.$\n\n2) a) : La fonction bénéfice (ou objectif) est $B = 30\\,000x + 40\\,000y$\n\nb) : Tracer les droites $(D_1) : x + y = 7$, $(D_2) : x + 2y = 12$ et $(D_3) : 3x + 2y = 20$. On trouve le nombre de carreleurs $x = 2$ et le nombre de peintres $y = 5$.\n\nc) : Le bénéfice maximal est : $30\\,000 \\times 2 + 40\\,000 \\times 5 = 260\\,000\\text{ F}$",
        "finalResult": "x = 2, y = 5, Benefice = 260 000 F"
      },
      {
        "id": "bac-steg-maths-2023-ex2",
        "title": "EXERCICE 2",
        "points": 5,
        "intro": "Le service d’un emprunt remboursable en annuités constantes, la première échéance un an après l’obtention du prêt, fait apparaître les renseignements suivants :\n- La différence des deux premiers amortissements est : $41\\,888{,}733$ F.\n- La différence du cinquième et du quatrième amortissement est : $48\\,491{,}43$ F.\n- Le dernier amortissement est : $1\\,178\\,832{,}856$ F.",
        "questions": [
          {
            "num": "1)",
            "text": "Le taux de l’emprunt et le premier amortissement.",
            "bareme": "01,5 point"
          },
          {
            "num": "2)",
            "text": "Le montant de l’annuité constante.",
            "bareme": "01 point"
          },
          {
            "num": "3)",
            "text": "Le nombre d’annuités.",
            "bareme": "01 point"
          },
          {
            "num": "4)",
            "text": "Le montant de la dette.",
            "bareme": "01 point"
          },
          {
            "num": "5)",
            "text": "Le capital remboursé après versement de la cinquième annuité.",
            "bareme": "0,5 point"
          }
        ],
        "solution": "1) : $\\left\\{\\begin{matrix} A_2 - A_1 = 41\\,888{,}733 \\\\ A_5 - A_4 = 48\\,491{,}43 \\end{matrix}\\right.$\nOn en déduit que : $1 + i = \\sqrt[3]{\\frac{48\\,491{,}43}{41\\,888{,}733}}$. Par suite, $i = 0{,}05$ et $t = 5\\%$.\nOn obtient alors : $A_1 = \\frac{41\\,888{,}733}{0{,}05} = 837\\,774{,}66$\n\n2) : $a = A_n(1 + i) = 1\\,178\\,832{,}856(1{,}05) \\implies a = 1\\,237\\,774{,}5\\text{ FCFA}$\n\n3) : $A_n = A_1(1 + i)^{n-1} \\implies (1,05)^{n-1} = \\frac{1\\,178\\,832{,}856}{837\\,774{,}66} = 1{,}4071 = (1{,}05)^7$ donc $n - 1 = 7$ et $n = 8$\n\n4) : $V_0 = A_1 \\frac{(1+i)^8 - 1}{i} = 837\\,774{,}66 \\frac{1{,}05^8 - 1}{0{,}05} = 8\\,000\\,000\\text{ F CFA}$\n\n5) : $R_5 = A_1 \\frac{(1+i)^5 - 1}{i} = 4\\,629\\,233{,}842\\text{ F CFA}$",
        "finalResult": "i = 0.05 (t = 5%), A1 = 837 774.66 F, a = 1 237 774.5 FCFA, n = 8, V0 = 8 000 000 F CFA, R5 = 4 629 233.842 F CFA"
      },
      {
        "id": "bac-steg-maths-2023-ex3",
        "title": "PROBLEME",
        "points": 10,
        "intro": "PARTIE A (03,5 points)\nSoit $g$ la fonction définie sur $]0, +\\infty[$ par : $g(x) = -\\ln x + \\frac{4}{x} + \\frac{3}{x^2}$.\n\nPARTIE B (06,5 points)\nSoit la fonction $f$ définie par : $f(x) = e^{-x}\\left(\\ln x - \\frac{3}{x}\\right) + 1$ et $(C_f)$ sa courbe représentative dans le plan muni d’un repère orthogonal $(O ; \\vec{i}, \\vec{j})$ avec $\\|\\vec{i}\\| = 1\\text{ cm}$ et $\\|\\vec{j}\\| = 5\\text{ cm}$.",
        "questions": [
          {
            "num": "PARTIE A 1)",
            "text": "Calculer la limite de $g$ en $0$ et en $+\\infty$.",
            "bareme": "0,25 + 0,25 point"
          },
          {
            "num": "PARTIE A 2)",
            "text": "Etudier les variations de $g$.",
            "bareme": "01 point"
          },
          {
            "num": "PARTIE A 3)",
            "text": "Dresser le tableau de variations de $g$.",
            "bareme": "0,75 point"
          },
          {
            "num": "PARTIE A 4) a)",
            "text": "Montrer que l’équation $g(x) = 0$ admet une solution unique. On la notera $\\alpha$.",
            "bareme": "0,5 point"
          },
          {
            "num": "PARTIE A 4) b)",
            "text": "Montrer que $\\alpha$ est compris entre $3{,}6$ et $3{,}7$.",
            "bareme": "0,25 point"
          },
          {
            "num": "PARTIE A 5)",
            "text": "En déduire le signe de $g$.",
            "bareme": "0,5 point"
          },
          {
            "num": "PARTIE B 1)",
            "text": "Déterminer le domaine de définition $D_f$ de $f$.",
            "bareme": "0,25 point"
          },
          {
            "num": "PARTIE B 2)",
            "text": "Calculer la limite de $f$ en $0$, puis interpréter graphiquement le résultat.",
            "bareme": "0,5 + 0,25 point"
          },
          {
            "num": "PARTIE B 3) a)",
            "text": "Montrer que pour $x > 0$, $f(x) = \\left(\\frac{\\ln x}{x}\\right)\\left(\\frac{x}{e^x}\\right) - \\frac{3}{xe^x} + 1$.",
            "bareme": "0,5 point"
          },
          {
            "num": "PARTIE B 3) b)",
            "text": "Calculer la limite de $f$ en $+\\infty$ puis, interpréter graphiquement le résultat.",
            "bareme": "0,5 + 0,25 point"
          },
          {
            "num": "PARTIE B 4) a)",
            "text": "Montrer que pour tout réel $x$ strictement positif, $f'(x) = e^{-x}g(x)$.",
            "bareme": "01,5 point"
          },
          {
            "num": "PARTIE B 4) b)",
            "text": "Déterminer alors le signe de $f'(x)$ suivant les valeurs de $x$.",
            "bareme": "0,5 point"
          },
          {
            "num": "PARTIE B 4) c)",
            "text": "Dresser le tableau de variation de $f$.",
            "bareme": "0,75 point"
          },
          {
            "num": "PARTIE B 5)",
            "text": "Montrer que : $f(\\alpha) = e^{-\\alpha}\\left(\\frac{\\alpha + 3}{\\alpha^2}\\right) + 1$.",
            "bareme": "0,5 point"
          },
          {
            "num": "PARTIE B 6)",
            "text": "Tracer soigneusement la courbe $(C_f)$ (On prendra $\\alpha \\approx 3{,}7$).",
            "bareme": "01 point"
          }
        ],
        "solution": "PARTIE A 1) : $\\lim_{0^+} g(x) = +\\infty$\n$\\lim_{+\\infty} g(x) = -\\infty$\n\nPARTIE A 2) : $g'(x) = -\\frac{1}{x^3}(x^2 + 4x + 6)$.\n$g'(x) < 0$ sur $]0; +\\infty[$ donc $g$ décroissante sur $]0; +\\infty[$.\n\nPARTIE A 3) : $g'(x) < 0$ sur $]0 ; +\\infty[$ (car $x^2 + 4x + 6 > 0$), donc $g$ est strictement décroissante de $+\\infty$ (en $0^+$) à $-\\infty$ (en $+\\infty$).\n\nPARTIE A 4) a) : $g$ continue strictement décroissante sur $]0; +\\infty[$.\nDonc $g(x) = 0$ admet une solution unique $\\alpha$ sur $]0; +\\infty[$.\n\nPARTIE A 4) b) : $g(3{,}6) = 0{,}0616$\n$g(3{,}7) = -0{,}0081$\n\nPARTIE A 5) : Sur $]0; \\alpha[ \\; g(x) > 0$\nSur $ ]\\alpha; +\\infty[ \\; g(x) < 0$\n\nPARTIE B 1) : $D_f = ]0; +\\infty[$.\n\nPARTIE B 2) : $\\lim_{0^+} f(x) = -\\infty$ ; la droite d’équation $x = 0$ est une asymptote parallèle à l’axe des ordonnées.\n\nPARTIE B 3) a) : Pour $x > 0$, $\\left(\\frac{\\ln x}{x}\\right)\\left(\\frac{x}{e^x}\\right) = \\frac{\\ln x}{e^x} = e^{-x}\\ln x$ et $\\frac{3}{xe^x} = e^{-x} \\times \\frac{3}{x}$, donc $\\left(\\frac{\\ln x}{x}\\right)\\left(\\frac{x}{e^x}\\right) - \\frac{3}{xe^x} + 1 = e^{-x}\\left(\\ln x - \\frac{3}{x}\\right) + 1 = f(x)$.\n\nPARTIE B 3) b) : $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x} = 0$, $\\lim_{x \\to +\\infty} \\frac{x}{e^x} = 0$ et $\\lim_{x \\to +\\infty} \\frac{3}{xe^x} = 0$, donc $\\lim_{+\\infty} f(x) = 1$ ; la droite d’équation $y = 1$ est une asymptote parallèle à l’axe des abscisses.\n\nPARTIE B 4) a) : $f'(x) = e^{-x}\\left(-\\ln x + \\frac{4}{x} + \\frac{3}{x^2}\\right)$.\n\nPARTIE B 4) b) : $f'(x) = e^{-x}g(x)$ avec $e^{-x} > 0$, donc $f'(x)$ a le signe de $g(x)$ : $f'(x) > 0$ sur $]0 ; \\alpha[$ et $f'(x) < 0$ sur $]\\alpha ; +\\infty[$.\n\nPARTIE B 4) c) : Sur $]0; \\alpha[ \\; f'(x) > 0$ donc $f$ croissante\nSur $ ]\\alpha; +\\infty[ \\; f'(x) < 0$ donc $f$ décroissante.\nTableau de variation\n\nPARTIE B 5) : $g(\\alpha) = 0$ donne $\\ln\\alpha = \\frac{4}{\\alpha} + \\frac{3}{\\alpha^2}$, donc $\\ln\\alpha - \\frac{3}{\\alpha} = \\frac{1}{\\alpha} + \\frac{3}{\\alpha^2} = \\frac{\\alpha + 3}{\\alpha^2}$ et $f(\\alpha) = e^{-\\alpha}\\left(\\frac{\\alpha + 3}{\\alpha^2}\\right) + 1$.\n\nPARTIE B 6) : Courbe",
        "finalResult": "Df = ]0; +infty[, lim0 f = -infty, lim+infty f = 1, f croissante sur ]0; alpha[, f décroissante sur ]alpha; +infty["
      }
    ],
    "notTranscribed": [
      "Courbe de la fonction f dans la partie B du problème (voir figure du sujet officiel)"
    ]
  },
  "bac-stidd-maths-2023-official-pdf": {
    "exercises": [
      {
        "id": "bac-stidd-maths-2023-ex1",
        "title": "Exercice 1 : QCM",
        "points": 5,
        "intro": "Pour chacune des questions de ce questionnaire à choix multiples, quatre réponses A, B, C et D sont proposées dont une seule est correcte. Sur ta copie, indique le numéro de la question, la réponse correcte et une justification de la réponse. Une réponse correcte est notée 0,5 point et la justification 0,5 point. Une réponse fausse ou une absence de réponse sont notées 0 point.",
        "questions": [
          {
            "num": "1.",
            "text": "Soit $f$ la fonction numérique à variable réelle définie par $f(x) = \\ln(x^2)$. Quel est l'ensemble de définition de $f$ ? Réponses : A. $\\mathbb{R}$ ; B. $]0, +\\infty[$ ; C. $]1, +\\infty[$ ; D. $\\mathbb{R} \\setminus \\{0\\}$.",
            "bareme": "1 pt"
          },
          {
            "num": "2.",
            "text": "Quelle est la limite quand $x$ tend vers $1$ de $\\frac{\\text{e}^{x-1}-1}{x^2-1}$ ? Réponses : A. $0$ ; B. $\\frac{1}{2}$ ; C. $+\\infty$ ; D. $1$.",
            "bareme": "1 pt"
          },
          {
            "num": "3.",
            "text": "Quelle est l'écriture sous forme exponentielle du nombre complexe $z = -\\sqrt{3} - i\\sqrt{3}$ ? Réponses : A. $\\sqrt{6}\\,e^{-i\\frac{\\pi}{4}}$ ; B. $\\sqrt{6}\\,e^{i\\frac{5\\pi}{4}}$ ; C. $\\sqrt{3}\\,e^{i\\frac{5\\pi}{4}}$ ; D. $\\sqrt{3}\\,e^{-i\\frac{\\pi}{4}}$.",
            "bareme": "1 pt"
          },
          {
            "num": "4.",
            "text": "Soit $f$ définie par $f(x) = x^3(\\ln x)^2$. Quelle est l'expression de sa dérivée ? Réponses : A. $x^2(3\\ln^2 x + 2)$ ; B. $3x^2 + \\frac{2}{x}$ ; C. $x^2(3\\ln^2 x + 1)$ ; D. $x^2\\ln x(3\\ln x + 2)$.",
            "bareme": "1 pt"
          },
          {
            "num": "5.",
            "text": "Quelle est l'expression de la solution de l'équation différentielle $y'' + 4y = 0$ vérifiant $y(0) = 1$ et $y'(0) = 0$ ? Réponses : A. $\\cos 4x$ ; B. $1 + \\sin 2x$ ; C. $\\cos 2x$ ; D. $2 - e^{-4x}$.",
            "bareme": "1 pt"
          }
        ],
        "solution": "1. : Réponse D, $\\mathbb{R} \\setminus \\{0\\}$ : $\\ln(x^2)$ existe si et seulement si $x^2 > 0$, c’est-à-dire $x \\neq 0$.\n\n2. : Réponse B, $\\frac{1}{2}$ : $\\frac{e^{x-1} - 1}{x^2 - 1} = \\frac{e^{x-1} - 1}{x - 1} \\times \\frac{1}{x + 1}$ ; le premier facteur tend vers $1$ (dérivée de $e^{x-1}$ en $1$) et le second vers $\\frac{1}{2}$.\n\n3. : Réponse B, $\\sqrt{6}\\,e^{i\\frac{5\\pi}{4}}$ : $|z| = \\sqrt{3 + 3} = \\sqrt{6}$ ; $\\cos\\theta = -\\frac{\\sqrt{3}}{\\sqrt{6}} = -\\frac{\\sqrt{2}}{2}$ et $\\sin\\theta = -\\frac{\\sqrt{2}}{2}$, donc $\\theta = \\frac{5\\pi}{4}$.\n\n4. : Réponse D, $x^2\\ln x(3\\ln x + 2)$ : $f'(x) = 3x^2(\\ln x)^2 + x^3 \\times 2\\ln x \\times \\frac{1}{x} = x^2\\ln x(3\\ln x + 2)$.\n\n5. : Réponse C, $\\cos 2x$ : les solutions de $y'' + 4y = 0$ sont $y = a\\cos 2x + b\\sin 2x$ ; $y(0) = a = 1$ et $y'(0) = 2b = 0$, donc $y = \\cos 2x$.",
        "finalResult": "1. D, 2. B, 3. B, 4. D, 5. C"
      },
      {
        "id": "bac-stidd-maths-2023-ex2",
        "title": "Exercice 2",
        "points": 4,
        "intro": "Dans l'espace muni du repère orthonormal direct $(O ; \\vec{i}, \\vec{j}, \\vec{k})$, on considère les points $A(1, 2, -3)$, $B(-5, -2, -4)$, $C(3, -6, 2)$, $D(3, -2, 0)$ et $E(-2, 4, 5)$.",
        "questions": [
          {
            "num": "1.",
            "text": "Démontrer que les points $A$, $B$, $C$ et $D$ sont coplanaires.",
            "bareme": "1 pt"
          },
          {
            "num": "2.",
            "text": "Déterminer une équation cartésienne du plan $(P)$ passant par les points $A$, $B$ et $C$.",
            "bareme": "1 pt"
          },
          {
            "num": "3.",
            "text": "Montrer que le point $E$ n'appartient pas au plan $(P)$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "4.",
            "text": "Dans sa politique de gestion de l'environnement, la mairesse d'une commune décide pour le stockage des déchets plastiques de construire un entrepôt ayant la forme du solide $EABC$, l'unité étant de $10\\text{ m}$. Dans cette commune la quantité de déchets plastiques produits par jour est estimée à $4500\\text{ kg}$ au début de la première année et reste constante tout au long de l'année. Cette quantité augmente au début de chaque année de $50\\text{ kg}$ de déchets et reste constante tout au long de l'année. Madame la mairesse souhaiterait que cet entrepôt reçoive les déchets plastiques produites dans sa commune pour une durée de $5$ années. On suppose que $100\\text{ kg}$ de déchets plastiques occupent un volume de $1\\text{ m}^3$. Dire avec justification à l'appui si cet entrepôt satisfait au souhait de madame la mairesse. Donnée : $1\\text{ an} = 365\\text{ jours}$.",
            "bareme": "1,5 pt"
          }
        ],
        "solution": "1. : $\\vec{AB}(-6, -4, -1)$, $\\vec{AC}(2, -8, 5)$ et $\\vec{AD}(2, -4, 3)$. On a $(\\vec{AB} \\wedge \\vec{AC}) \\cdot \\vec{AD} = 0$, les points $A$, $B$, $C$ et $D$ sont coplanaires.\n\n2. : $(P) : x - y - 2z - 5 = 0$\n\n3. : On a : $-2 - 4 - 10 - 5 \\neq 0$. Donc $E$ n'appartient pas au plan $(P)$.\n\n4. : Soit $V$ le volume en $\\text{m}^3$ de l'entrepôt. $V = \\left|\\frac{1}{6}(\\vec{AB} \\wedge \\vec{AC}) \\cdot \\vec{AE}\\right| \\times 1000\\text{ m}^3$. $V = 98000\\text{ m}^3$. Soit $q_n$ la quantité en kg de déchets produits lors de la $n$-ième année. La quantité journalière augmente de $50$ kg au début de chaque année : $q_n = [4500 + (n - 1) \\times 50] \\times 365$. La suite $(q_n)$ est une suite arithmétique de premier terme $q_1 = 4500 \\times 365 = 1\\,642\\,500$ et de raison $r = 50 \\times 365 = 18\\,250$. La quantité de déchets en kg produits sur une durée de $5$ années est : $Q = q_1 + q_2 + q_3 + q_4 + q_5 = \\frac{5}{2} \\times (2q_1 + (5 - 1) \\times r)$. $Q = \\frac{5}{2} \\times (2 \\times 1\\,642\\,500 + 4 \\times 18\\,250) = 8\\,395\\,000\\text{ kg}$. Le volume occupé est : $V' = \\frac{8\\,395\\,000}{100} = 83\\,950\\text{ m}^3$. On a : $V' < V$. Donc cet entrepôt satisfait au souhait de madame la mairesse. (Remarque : le corrigé officiel utilise une augmentation de $100$ kg par an ; l’énoncé donne $50$ kg, valeur retenue ici. La conclusion est la même.)",
        "finalResult": "1. Points coplanaires. 2. $x - y - 2z - 5 = 0$. 3. $E \\notin (P)$. 4. L'entrepôt satisfait au souhait."
      },
      {
        "id": "bac-stidd-maths-2023-ex3",
        "title": "Problème",
        "points": 11,
        "intro": "Partie A (3,5 pts) Soit $g$ la fonction définie sur $\\mathbb{R}$ par $g(x) = -\\text{e}^x - x + 2$.\nPartie B (5,5 pts) Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = \\frac{x-1}{\\text{e}^x} - x + 3$ et $(C)$ sa courbe représentative dans un plan muni d'un repère orthonormal $(O ; \\vec{i}, \\vec{j})$, (unité graphique $2\\text{ cm}$).\nPartie C (2 pts) Un menuisier métallique reçoit une commande d'abris de scooters ayant deux faces. Chaque face latérale est représentée par le domaine délimité par $(C)$, l'axe des abscisses et les droites d'équations $x = 0$ et $x = 2,5$. L'unité est le mètre. Il veut connaître l'aire d'une face latérale pour avoir une idée sur le nombre de plaques de forme rectangulaire nécessaires dont une dimension est $2,5\\text{ m}$. Il voudrait ainsi réduire les déchets sur la fabrication d'une face latérale.",
        "questions": [
          {
            "num": "Partie A - 1.",
            "text": "Calculer les limites aux bornes de l'ensemble de définition de $g$.",
            "bareme": "1 pt"
          },
          {
            "num": "Partie A - 2. a)",
            "text": "Calculer l'expression de la dérivée $g'$ de $g$ puis étudier son signe.",
            "bareme": "0,75 pt"
          },
          {
            "num": "Partie A - 2. b)",
            "text": "Etablir alors le tableau de variation de $g$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "Partie A - 3. a)",
            "text": "Montrer que l'équation $g(x) = 0$ admet une unique solution. On la notera $\\alpha$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "Partie A - 3. b)",
            "text": "Montrer que $\\alpha$ est compris entre $0,4$ et $0,5$.",
            "bareme": "0,25 pt"
          },
          {
            "num": "Partie A - 4.",
            "text": "Déterminer alors le signe de $g(x)$ suivant les valeurs de $x$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "Partie B - 1.",
            "text": "Calculer la limite de $f$ en $-\\infty$ et la limite de $f$ en $+\\infty$.",
            "bareme": "1 pt"
          },
          {
            "num": "Partie B - 2. a)",
            "text": "Montrer que pour tout réel $x$, $f'(x) = \\frac{g(x)}{\\text{e}^x}$.",
            "bareme": "1 pt"
          },
          {
            "num": "Partie B - 2. b)",
            "text": "Dresser le tableau de variations de $f$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "Partie B - 3. a)",
            "text": "Montrer que la droite $(D)$ d'équation $y = -x + 3$ est asymptote à $(C)$ en $+\\infty$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "Partie B - 3. b)",
            "text": "Etudier la position relative de $(C)$ et $(D)$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "Partie B - 3. c)",
            "text": "Etudier la branche infinie de $(C)$ en $-\\infty$.",
            "bareme": "0,5 pt"
          },
          {
            "num": "Partie B - 3. d)",
            "text": "Tracer $(C)$ et $(D)$. On prendra $\\alpha \\approx 0,44$.",
            "bareme": "1,5 pt"
          },
          {
            "num": "Partie C",
            "text": "Déterminer une valeur approchée à $0,01\\text{ m}^2$ près de l'aire d'une face latérale d'un abri et une valeur approchée minimale à $0,01\\text{ m}$ près de l'autre dimension d'une plaque pour réduire les déchets.",
            "bareme": "2 pts"
          }
        ],
        "solution": "Partie A - 1. : $D_g = \\mathbb{R} = ]-\\infty, +\\infty[$. $\\lim_{-\\infty} g = +\\infty$ et $\\lim_{+\\infty} g = -\\infty$\n\nPartie A - 2. a) : $g'(x) = -\\text{e}^x - 1$. $\\forall x \\in \\mathbb{R}, g'(x) < 0$\n\nPartie A - 2. b) : La fonction $g$ est strictement décroissante.\n\nPartie A - 3. a) : La fonction $g$ est continue et strictement décroissante sur $\\mathbb{R}$. Elle réalise donc une bijection de $\\mathbb{R}$ vers $\\mathbb{R}$. On en déduit que l'équation $g(x) = 0$ admet une unique solution. On la notera $\\alpha$.\n\nPartie A - 3. b) : $g(0,4) > 0$ et $g(0,5) < 0$ donc $0,4 < \\alpha < 0,5$\n\nPartie A - 4. : $g$ est strictement décroissante et s’annule en $\\alpha$ : sur $]-\\infty, \\alpha[$, $g(x) > 0$ ; sur $]\\alpha, +\\infty[$, $g(x) < 0$. (Le corrigé officiel inverse ces signes par erreur.)\n\nPartie B - 1. : $\\lim_{-\\infty} f = -\\infty$ et $\\lim_{+\\infty} f = -\\infty$\n\nPartie B - 2. a) : $f'(x) = e^{-x} - (x - 1)e^{-x} - 1 = (2 - x)e^{-x} - 1 = \\frac{2 - x - e^x}{e^x} = \\frac{g(x)}{e^x}$.\n\nPartie B - 2. b) : $f'(x)$ est du signe de $g(x)$. Sur $]-\\infty, \\alpha[$, $f'(x) > 0$ : $f$ est strictement croissante. Sur $]\\alpha, +\\infty[$, $f'(x) < 0$ : $f$ est strictement décroissante. $f$ admet donc un maximum en $\\alpha$, avec $f(\\alpha) \\approx 2,20$.\n\nPartie B - 3. a) : $\\lim_{+\\infty} [f(x) - (-x + 3)] = \\lim_{+\\infty} \\left[\\frac{x-1}{\\text{e}^x}\\right] = 0$. Donc la droite $(D)$ d'équation $y = -x + 3$ est asymptote à $(C)$ en $+\\infty$.\n\nPartie B - 3. b) : $f(x) - (-x + 3) = \\frac{x-1}{\\text{e}^x}$. Sur $]-\\infty, 1[$, $(C)$ est en dessous de $(D)$. Sur $]1, +\\infty[$, $(C)$ est au-dessus de $(D)$.\n\nPartie B - 3. c) : $\\lim_{-\\infty} \\left[\\frac{f(x)}{x}\\right] = +\\infty$. $(C)$ admet en $-\\infty$ une branche parabolique de direction l'axe des ordonnées.\n\nPartie B - 3. d) : (Tracé sur graphique du sujet officiel)\n\nPartie C : L'aire d'une face latérale en $\\text{m}^2$ est : $\\mathcal{A} = \\int_{0}^{2,5} f(x)\\,dx$ ($f$ est positive sur $[0 ; 2,5]$). Une primitive de $x \\mapsto (x - 1)e^{-x}$ est $x \\mapsto -xe^{-x}$, donc $\\mathcal{A} = \\left[-xe^{-x} - \\frac{x^2}{2} + 3x\\right]_0^{2,5} = -2,5e^{-2,5} - 3,125 + 7,5 \\approx 4,17\\text{ m}^2$. L’autre dimension de la plaque doit être au moins égale à la hauteur maximale de la face, c’est-à-dire au maximum de $f$ sur $[0 ; 2,5]$ atteint en $\\alpha$ : $f(\\alpha) \\approx f(0,44) \\approx 2,20\\text{ m}$.",
        "finalResult": "Partie A : limites, dérivée, signe, bijection. Partie B : limites, dérivée, asymptotes, position, courbe. Partie C : aire $\\approx 4,17\\text{ m}^2$ ; autre dimension de la plaque $\\approx 2,20\\text{ m}$."
      }
    ],
    "notTranscribed": [
      "Représentation graphique de la courbe (C) et de la droite (D) de la partie B du Problème"
    ]
  }
};
