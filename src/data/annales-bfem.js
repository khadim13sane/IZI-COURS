/**
 * Sujets types complets BFEM (2020 à 2024) — Calculs et corrigés vérifiés.
 */

export const ANNALES_BFEM_ARCHIVE = [
  {
    id: 'bfem-maths-2024-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Collège · 3ème',
    year: 2024,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Mathématiques (2024)',
    durationMinutes: 120,
    durationLabel: '2 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : fractions et radicaux, factorisation, géométrie (Pythagore, trigonométrie, Thalès) et problème de mise en équation.',
    exercises: [
      {
        id: 'bfem-2024-ex1',
        title: 'Exercice 1 : Calcul numérique, fractions et radicaux',
        points: 5,
        statement:
          'On donne les expressions suivantes :\n\\[A = \\frac{5}{3} - \\frac{2}{3} \\times \\frac{9}{4} \\qquad B = 3\\sqrt{28} - 2\\sqrt{63} + \\sqrt{112} \\qquad C = \\frac{4}{\\sqrt{7} - \\sqrt{3}}\\]\n1) Calculer A sous forme de fraction irréductible. (1,5 pt)\n2) Écrire B sous la forme \\(a\\sqrt{7}\\). (2 pts)\n3) Rendre rationnel le dénominateur de C. (1,5 pt)',
        solution:
          '1) Priorité à la multiplication :\n\\[A = \\frac{5}{3} - \\frac{18}{12} = \\frac{5}{3} - \\frac{3}{2} = \\frac{10}{6} - \\frac{9}{6} = \\frac{1}{6}\\]\n2) Simplification des radicaux :\n\\[\\sqrt{28} = 2\\sqrt{7} \\qquad \\sqrt{63} = 3\\sqrt{7} \\qquad \\sqrt{112} = 4\\sqrt{7}\\]\n\\[B = 3(2\\sqrt{7}) - 2(3\\sqrt{7}) + 4\\sqrt{7} = (6 - 6 + 4)\\sqrt{7} = 4\\sqrt{7}\\]\n3) Multiplication par l’expression conjuguée \\(\\sqrt{7} + \\sqrt{3}\\) :\n\\[C = \\frac{4(\\sqrt{7} + \\sqrt{3})}{7 - 3} = \\frac{4(\\sqrt{7} + \\sqrt{3})}{4} = \\sqrt{7} + \\sqrt{3}\\]'
      },
      {
        id: 'bfem-2024-ex2',
        title: 'Exercice 2 : Développement, factorisation et équation',
        points: 5,
        statement:
          'Soit \\(g(x) = (3x + 1)^2 - (x - 2)^2\\).\n1) Développer et réduire \\(g(x)\\). (1,5 pt)\n2) Factoriser \\(g(x)\\). (1,5 pt)\n3) Résoudre \\(g(x) = 0\\). (1 pt)\n4) Calculer \\(g(\\sqrt{3})\\). (1 pt)',
        solution:
          '1) Développement :\n\\[g(x) = (9x^2 + 6x + 1) - (x^2 - 4x + 4) = 8x^2 + 10x - 3\\]\n2) Factorisation :\n\\[g(x) = [(3x + 1) - (x - 2)][(3x + 1) + (x - 2)] = (2x + 3)(4x - 1)\\]\n3) Produit nul : \\(2x + 3 = 0\\) ou \\(4x - 1 = 0\\), soit :\n\\[x = -\\frac{3}{2} \\qquad \\text{ou} \\qquad x = \\frac{1}{4}\\]\n4) Pour \\(x = \\sqrt{3}\\) :\n\\[g(\\sqrt{3}) = 8(3) + 10\\sqrt{3} - 3 = 21 + 10\\sqrt{3}\\]'
      },
      {
        id: 'bfem-2024-ex3',
        title: 'Exercice 3 : Géométrie plane',
        points: 5,
        statement:
          'EFG est un triangle rectangle en E tel que EF = 9 cm et EG = 12 cm.\n1) Calculer FG. (1 pt)\n2) Calculer \\(\\cos(\\widehat{EFG})\\). (1,5 pt)\n3) Sur [EF], on place M tel que EM = 6 cm. La parallèle à (FG) passant par M coupe [EG] en N. Calculer EN et MN. (2,5 pts)',
        solution:
          '1) Par Pythagore :\n\\[FG^2 = 9^2 + 12^2 = 81 + 144 = 225 \\Rightarrow FG = \\sqrt{225} = 15\\text{ cm}\\]\n2) Cosinus :\n\\[\\cos(\\widehat{EFG}) = \\frac{EF}{FG} = \\frac{9}{15} = \\frac{3}{5} = 0,6\\]\n3) Par Thalès avec \\(\\frac{EM}{EF} = \\frac{6}{9} = \\frac{2}{3}\\) :\n\\[EN = 12 \\times \\frac{2}{3} = 8\\text{ cm} \\qquad MN = 15 \\times \\frac{2}{3} = 10\\text{ cm}\\]'
      },
      {
        id: 'bfem-2024-ex4',
        title: 'Exercice 4 : Problème au marché de Thiès',
        points: 5,
        statement:
          'À Thiès, Fatou paie 2 900 FCFA pour 4 kg de mangues et 3 papayes. Ibrahima paie 3 200 FCFA pour 2 kg de mangues et 5 papayes.\nCalculer le prix d’un kilogramme de mangues et le prix d’une papaye.',
        solution:
          'Soient \\(x\\) le prix d’un kg de mangues et \\(y\\) celui d’une papaye :\n\\[4x + 3y = 2\\,900 \\qquad \\text{et} \\qquad 2x + 5y = 3\\,200\\]\nEn multipliant la seconde équation par 2 : \\(4x + 10y = 6\\,400\\).\nPar soustraction : \\(7y = 3\\,500 \\Rightarrow y = 500\\text{ FCFA}\\).\nPuis \\(4x + 1\\,500 = 2\\,900 \\Rightarrow 4x = 1\\,400 \\Rightarrow x = 350\\text{ FCFA}\\).\nUn kg de mangues coûte 350 FCFA et une papaye coûte 500 FCFA.'
      }
    ]
  },
  {
    id: 'bfem-maths-2023-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Collège · 3ème',
    year: 2023,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Mathématiques (2023)',
    durationMinutes: 120,
    durationLabel: '2 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : quotients de fractions, radicaux, inéquation-produit, repérage dans le plan et comparaison de tarifs.',
    exercises: [
      {
        id: 'bfem-2023-ex1',
        title: 'Exercice 1 : Fractions et radicaux',
        points: 5,
        statement:
          'Calculer et simplifier :\n\\[A = \\left(\\frac{1}{2} + \\frac{1}{3}\\right) \\div \\frac{5}{4} \\qquad B = \\sqrt{75} + 2\\sqrt{12} - 3\\sqrt{27} \\qquad C = \\frac{6}{\\sqrt{5} + \\sqrt{2}}\\]',
        solution:
          '1) \\[A = \\frac{5}{6} \\times \\frac{4}{5} = \\frac{4}{6} = \\frac{2}{3}\\]\n2) \\[B = 5\\sqrt{3} + 2(2\\sqrt{3}) - 3(3\\sqrt{3}) = (5 + 4 - 9)\\sqrt{3} = 0\\]\n3) \\[C = \\frac{6(\\sqrt{5} - \\sqrt{2})}{5 - 2} = \\frac{6(\\sqrt{5} - \\sqrt{2})}{3} = 2(\\sqrt{5} - \\sqrt{2})\\]'
      },
      {
        id: 'bfem-2023-ex2',
        title: 'Exercice 2 : Factorisation et inéquation',
        points: 5,
        statement:
          'Soit \\(h(x) = (2x - 5)^2 - 9\\).\n1) Développer \\(h(x)\\). (1,5 pt)\n2) Factoriser \\(h(x)\\). (1,5 pt)\n3) Résoudre \\(h(x) \\le 0\\) à l’aide d’un tableau de signes. (2 pts)',
        solution:
          '1) \\[h(x) = 4x^2 - 20x + 25 - 9 = 4x^2 - 20x + 16\\]\n2) \\[h(x) = (2x - 5 - 3)(2x - 5 + 3) = (2x - 8)(2x - 2) = 4(x - 4)(x - 1)\\]\n3) Les racines sont 1 et 4. Le produit \\(4(x - 4)(x - 1)\\) est négatif ou nul entre les racines :\n\\[S = [1 ; 4]\\]'
      },
      {
        id: 'bfem-2023-ex3',
        title: 'Exercice 3 : Repérage dans le plan',
        points: 5,
        statement:
          'Dans un repère orthonormé (O, I, J), on donne A(1 ; 2), B(5 ; 5) et C(4 ; -2).\n1) Calculer les longueurs AB, AC et BC. (3 pts)\n2) En déduire la nature exacte du triangle ABC. (2 pts)',
        solution:
          '1) \\[AB^2 = (5 - 1)^2 + (5 - 2)^2 = 16 + 9 = 25 \\Rightarrow AB = 5\\]\n\\[AC^2 = (4 - 1)^2 + (-2 - 2)^2 = 9 + 16 = 25 \\Rightarrow AC = 5\\]\n\\[BC^2 = (4 - 5)^2 + (-2 - 5)^2 = 1 + 49 = 50 \\Rightarrow BC = 5\\sqrt{2}\\]\n2) On a \\(AB = AC = 5\\) et \\(AB^2 + AC^2 = 25 + 25 = 50 = BC^2\\) : ABC est donc un triangle rectangle isocèle en A.'
      },
      {
        id: 'bfem-2023-ex4',
        title: 'Exercice 4 : Applications affines et comparaison de forfaits',
        points: 5,
        statement:
          'Un opérateur propose deux formules mensuelles pour \\(x\\) minutes d’appel :\n- Formule A : 1 000 FCFA d’abonnement + 50 FCFA par minute.\n- Formule B : 75 FCFA par minute sans abonnement.\n1) Exprimer \\(f(x)\\) et \\(g(x)\\). (2 pts)\n2) À partir de combien de minutes la Formule A devient-elle plus avantageuse ? (3 pts)',
        solution:
          '1) \\[f(x) = 50x + 1\\,000 \\qquad \\text{et} \\qquad g(x) = 75x\\]\n2) On résout \\(f(x) < g(x)\\) :\n\\[50x + 1\\,000 < 75x \\Rightarrow 1\\,000 < 25x \\Rightarrow x > \\frac{1\\,000}{25} = 40\\]\nÀ partir de 41 minutes (strictement plus de 40 minutes), la Formule A est plus économique.'
      }
    ]
  },
  {
    id: 'bfem-maths-2022-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Collège · 3ème',
    year: 2022,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Mathématiques (2022)',
    durationMinutes: 120,
    durationLabel: '2 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : fractions, radicaux et comparaison, identités remarquables, cercle et angle inscrit, et statistiques.',
    exercises: [
      {
        id: 'bfem-2022-ex1',
        title: 'Exercice 1 : Calculs et comparaison',
        points: 5,
        statement:
          '1) Calculer \\(A = \\frac{7}{5} - \\frac{3}{5} \\times \\frac{10}{9}\\). (1,5 pt)\n2) Réduire \\(B = 5\\sqrt{18} - 2\\sqrt{50} + \\sqrt{8}\\). (2 pts)\n3) Comparer \\(4\\sqrt{3}\\) et \\(3\\sqrt{5}\\). (1,5 pt)',
        solution:
          '1) \\[A = \\frac{7}{5} - \\frac{30}{45} = \\frac{7}{5} - \\frac{2}{3} = \\frac{21 - 10}{15} = \\frac{11}{15}\\]\n2) \\[B = 5(3\\sqrt{2}) - 2(5\\sqrt{2}) + 2\\sqrt{2} = (15 - 10 + 2)\\sqrt{2} = 7\\sqrt{2}\\]\n3) \\((4\\sqrt{3})^2 = 48\\) et \\((3\\sqrt{5})^2 = 45\\). Comme \\(48 > 45\\), on a \\(4\\sqrt{3} > 3\\sqrt{5}\\).'
      },
      {
        id: 'bfem-2022-ex2',
        title: 'Exercice 2 : Calcul algébrique',
        points: 5,
        statement:
          'On pose \\(p(x) = (4x - 1)^2 - (2x + 3)^2\\).\n1) Développer \\(p(x)\\). (1,5 pt)\n2) Factoriser \\(p(x)\\). (1,5 pt)\n3) Résoudre \\(p(x) = 0\\). (2 pts)',
        solution:
          '1) \\[p(x) = (16x^2 - 8x + 1) - (4x^2 + 12x + 9) = 12x^2 - 20x - 8\\]\n2) \\[p(x) = [(4x - 1) - (2x + 3)][(4x - 1) + (2x + 3)] = (2x - 4)(6x + 2) = 4(x - 2)(3x + 1)\\]\n3) Solutions : \\(x = 2\\) ou \\(x = -\\frac{1}{3}\\).'
      },
      {
        id: 'bfem-2022-ex3',
        title: 'Exercice 3 : Triangle inscrit dans un cercle',
        points: 5,
        statement:
          'Soit un cercle de centre O et de diamètre [AB] tel que AB = 10 cm. M est un point du cercle tel que AM = 6 cm.\n1) Quelle est la nature du triangle ABM ? Justifier. (2 pts)\n2) Calculer BM. (1,5 pt)\n3) Calculer \\(\\sin(\\widehat{ABM})\\). (1,5 pt)',
        solution:
          '1) M appartient au cercle de diamètre [AB], donc l’angle inscrit \\(\\widehat{AMB}\\) interceptant un demi-cercle mesure 90° : ABM est rectangle en M.\n2) Par Pythagore : \\(BM^2 = 10^2 - 6^2 = 100 - 36 = 64 \\Rightarrow BM = 8\\text{ cm}\\).\n3) \\[\\sin(\\widehat{ABM}) = \\frac{AM}{AB} = \\frac{6}{10} = \\frac{3}{5} = 0,6\\]'
      },
      {
        id: 'bfem-2022-ex4',
        title: 'Exercice 4 : Statistiques',
        points: 5,
        statement:
          'Voici les notes sur 20 obtenues par 10 élèves d’une classe de 3ème à Dakar : 8 ; 10 ; 10 ; 12 ; 12 ; 12 ; 14 ; 15 ; 17 ; 18.\n1) Calculer la moyenne de la série. (2 pts)\n2) Déterminer la médiane. (1,5 pt)\n3) Quel pourcentage d’élèves a obtenu au moins 10/20 ? (1,5 pt)',
        solution:
          '1) Somme des notes : \\(8+10+10+12+12+12+14+15+17+18 = 128\\).\n\\[\\text{Moyenne} = \\frac{128}{10} = 12,8\\]\n2) Effectif pair (10) : moyenne des 5e et 6e valeurs (12 et 12), donc médiane = 12.\n3) 9 élèves sur 10 ont au moins 10, soit \\(\\frac{9}{10} \\times 100 = 90\\ \\%\\).'
      }
    ]
  },
  {
    id: 'bfem-maths-2021-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Collège · 3ème',
    year: 2021,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Mathématiques (2021)',
    durationMinutes: 120,
    durationLabel: '2 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : fractions et radicaux, factorisation, géométrie dans l’espace (cône et réduction) et problème d’âges.',
    exercises: [
      {
        id: 'bfem-2021-ex1',
        title: 'Exercice 1 : Fractions et radicaux',
        points: 5,
        statement:
          'Calculer et simplifier :\n\\[A = \\frac{2}{3} + \\frac{4}{9} \\div \\frac{8}{3} \\qquad B = \\sqrt{98} - 3\\sqrt{32} + 2\\sqrt{50} \\qquad C = \\frac{5}{\\sqrt{6} - 1}\\]',
        solution:
          '1) \\[A = \\frac{2}{3} + \\frac{4}{9} \\times \\frac{3}{8} = \\frac{2}{3} + \\frac{1}{6} = \\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}\\]\n2) \\[B = 7\\sqrt{2} - 3(4\\sqrt{2}) + 2(5\\sqrt{2}) = (7 - 12 + 10)\\sqrt{2} = 5\\sqrt{2}\\]\n3) \\[C = \\frac{5(\\sqrt{6} + 1)}{6 - 1} = \\frac{5(\\sqrt{6} + 1)}{5} = \\sqrt{6} + 1\\]'
      },
      {
        id: 'bfem-2021-ex2',
        title: 'Exercice 2 : Factorisation et équation',
        points: 5,
        statement:
          'Soit \\(q(x) = (x + 3)^2 - (2x - 1)^2\\).\n1) Développer \\(q(x)\\). (1,5 pt)\n2) Factoriser \\(q(x)\\). (1,5 pt)\n3) Résoudre \\(q(x) = 0\\). (2 pts)',
        solution:
          '1) \\[q(x) = (x^2 + 6x + 9) - (4x^2 - 4x + 1) = -3x^2 + 10x + 8\\]\n2) \\[q(x) = [(x + 3) - (2x - 1)][(x + 3) + (2x - 1)] = (-x + 4)(3x + 2)\\]\n3) Solutions : \\(x = 4\\) ou \\(x = -\\frac{2}{3}\\).'
      },
      {
        id: 'bfem-2021-ex3',
        title: 'Exercice 3 : Géométrie dans l’espace (cône et réduction)',
        points: 5,
        statement:
          'Un cône de révolution a pour rayon R = 6 cm et pour hauteur h = 12 cm.\n1) Calculer son volume exact V en fonction de \\(\\pi\\). (2 pts)\n2) On le coupe par un plan parallèle à sa base à 4 cm du sommet. Calculer le rayon r’ de la section et le volume V’ du petit cône. (3 pts)',
        solution:
          '1) \\[V = \\frac{1}{3}\\pi R^2 h = \\frac{1}{3}\\pi \\times 36 \\times 12 = 144\\pi\\text{ cm}^3\\]\n2) Le rapport de réduction vaut \\(k = \\frac{4}{12} = \\frac{1}{3}\\).\n\\[r\' = 6 \\times \\frac{1}{3} = 2\\text{ cm} \\qquad V\' = 144\\pi \\times \\left(\\frac{1}{3}\\right)^3 = \\frac{144\\pi}{27} = \\frac{16}{3}\\pi\\text{ cm}^3\\]'
      },
      {
        id: 'bfem-2021-ex4',
        title: 'Exercice 4 : Problème',
        points: 5,
        statement:
          'La somme des âges d’un père et de son fils est de 48 ans. L’âge du père est le triple de celui du fils. Quel est l’âge de chacun ?',
        solution:
          'Soit \\(x\\) l’âge du fils et \\(3x\\) l’âge du père :\n\\[x + 3x = 48 \\Rightarrow 4x = 48 \\Rightarrow x = \\frac{48}{4} = 12\\text{ ans}\\]\nLe fils a 12 ans et le père a \\(3 \\times 12 = 36\\text{ ans}\\).'
      }
    ]
  },
  {
    id: 'bfem-maths-2020-entrainement',
    exam: 'BFEM',
    classId: '3eme',
    subjectId: 'maths',
    subjectLabel: 'Mathématiques',
    series: 'Collège · 3ème',
    year: 2020,
    statusLabel: 'Sujet type · Vérifié',
    title: 'Sujet type BFEM — Mathématiques (2020)',
    durationMinutes: 120,
    durationLabel: '2 h 00',
    totalPoints: 20,
    description:
      'Épreuve complète sur 20 points : fractions et radicaux, développements avec fractions et valeur absolue, vecteurs/colinéarité et problème géométrique.',
    exercises: [
      {
        id: 'bfem-2020-ex1',
        title: 'Exercice 1 : Calcul numérique',
        points: 5,
        statement:
          'Calculer et simplifier :\n\\[A = \\frac{5}{6} - \\frac{1}{2} \\times \\frac{4}{3} \\qquad B = 2\\sqrt{27} + \\sqrt{48} - 3\\sqrt{12} \\qquad C = \\frac{3}{\\sqrt{7} + 2}\\]',
        solution:
          '1) \\[A = \\frac{5}{6} - \\frac{4}{6} = \\frac{1}{6}\\]\n2) \\[B = 2(3\\sqrt{3}) + 4\\sqrt{3} - 3(2\\sqrt{3}) = (6 + 4 - 6)\\sqrt{3} = 4\\sqrt{3}\\]\n3) \\[C = \\frac{3(\\sqrt{7} - 2)}{7 - 4} = \\frac{3(\\sqrt{7} - 2)}{3} = \\sqrt{7} - 2\\]'
      },
      {
        id: 'bfem-2020-ex2',
        title: 'Exercice 2 : Identités remarquables avec fractions et valeur absolue',
        points: 5,
        statement:
          '1) Développer et réduire :\n\\[r(x) = \\left(\\frac{2}{3}x - \\frac{3}{2}\\right)^2 \\qquad \\text{et} \\qquad s(x) = \\left(-\\frac{4}{3}x - \\frac{3}{2}\\right)\\left(-\\frac{4}{3}x + \\frac{3}{2}\\right)\\]\n2) Résoudre dans les réels : \\(|2x - 5| = 3\\). (2 pts)',
        solution:
          '1) \\[r(x) = \\frac{4}{9}x^2 - 2 \\times \\frac{2}{3}x \\times \\frac{3}{2} + \\frac{9}{4} = \\frac{4}{9}x^2 - 2x + \\frac{9}{4}\\]\n\\[s(x) = \\left(-\\frac{4}{3}x\\right)^2 - \\left(\\frac{3}{2}\\right)^2 = \\frac{16}{9}x^2 - \\frac{9}{4}\\]\n2) \\(2x - 5 = 3 \\Rightarrow x = 4\\) ou \\(2x - 5 = -3 \\Rightarrow x = 1\\). Donc \\(S = \\{1 ; 4\\}\\).'
      },
      {
        id: 'bfem-2020-ex3',
        title: 'Exercice 3 : Vecteurs et colinéarité',
        points: 5,
        statement:
          'Dans un repère orthonormé, on donne A(-1 ; 1), B(3 ; 4) et C(7 ; 7).\n1) Calculer les coordonnées des vecteurs \\(\\overrightarrow{AB}\\) et \\(\\overrightarrow{AC}\\). (2 pts)\n2) Montrer que les points A, B et C sont alignés. (1,5 pt)\n3) Calculer la distance AB. (1,5 pt)',
        solution:
          '1) \\(\\overrightarrow{AB}(3 - (-1) ; 4 - 1) = (4 ; 3)\\) et \\(\\overrightarrow{AC}(7 - (-1) ; 7 - 1) = (8 ; 6)\\).\n2) On remarque que \\(\\overrightarrow{AC} = 2\\overrightarrow{AB}\\) (ou \\(4 \\times 6 - 8 \\times 3 = 0\\)) : les vecteurs sont colinéaires avec un point commun A, donc A, B et C sont alignés.\n3) \\[AB = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5\\]'
      },
      {
        id: 'bfem-2020-ex4',
        title: 'Exercice 4 : Problème à Kaolack',
        points: 5,
        statement:
          'Un jardin rectangulaire à Kaolack a un périmètre de 70 m. Sa longueur dépasse sa largeur de 9 m.\nCalculer sa longueur L, sa largeur l, puis son aire.',
        solution:
          'Le demi-périmètre vaut \\(L + l = \\frac{70}{2} = 35\\text{ m}\\), et \\(L = l + 9\\).\nEn remplaçant : \\((l + 9) + l = 35 \\Rightarrow 2l = 26 \\Rightarrow l = 13\\text{ m}\\).\nPuis \\(L = 13 + 9 = 22\\text{ m}\\).\nL’aire du jardin vaut \\(22 \\times 13 = 286\\text{ m}^2\\).'
      }
    ]
  }
];
