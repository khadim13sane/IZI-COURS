export const LESSONS_1ERE_PC_PART1 = [
  {
    id: '1ere-pc-01-travail-puissance',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 1,
    title: 'Travail et puissance d’une force',
    subtitle: 'Travail d’une force constante, du poids et d’un couple',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Calculer le travail W(F) = F · AB · cos α d’une force constante en translation',
      'Calculer le travail du poids W(P) = ±mg(z_A - z_B) indépendamment du chemin suivi',
      'Relier puissance instantanée P = F·v cos α et puissance en rotation P = M · ω'
    ],
    memo: ['W_AB(F) = F · AB · cos α (en joules, J). Force motrice si W > 0 (α < 90°), résistante si W < 0 (α > 90°), nulle si F ⊥ AB. Travail du poids : W_AB(P) = mg(z_A - z_B) (axe Oz vers le haut).'],
    sections: [
      {
        title: '1. Travail d’une force constante et du poids',
        paragraphs: ['Le travail mesure l’énergie transférée à un système par une force lors d’un déplacement. Pour une force constante F sur un trajet rectiligne AB : W = F · AB · cos α. Pour le poids P = mg, le travail ne dépend que de la dénivellation h = |z_A - z_B| : W = +mgh à la descente (moteur), W = -mgh à la montée (résistant).'],
        table: {
          headers: ['Grandeur / Cas', 'Formule', 'Unité SI'],
          rows: [
            ['Travail force constante', 'W = F · AB · cos α', 'Joule (J)'],
            ['Travail du poids (Oz haut)', 'W_AB(P) = mg(z_A - z_B)', 'Joule (J)'],
            ['Travail d’un couple constant', 'W = M · Δθ', 'Joule (J) (M en N·m, θ en rad)'],
            ['Puissance moyenne / instantanée', 'P_m = W / Δt  ;  P = F · v · cos α  (ou M · ω)', 'Watt (W = J/s)']
          ]
        }
      },
      {
        title: '2. Puissance mécanique',
        paragraphs: ['La puissance caractérise la rapidité avec laquelle le travail est effectué : 1 W = 1 J/s. En translation à vitesse v, P = F·v·cos α. En rotation autour d’un axe fixe à vitesse angulaire ω (en rad/s), P = M · ω.'],
        callouts: [{
          type: 'tip',
          title: 'Travail de la réaction normale R',
          body: 'Sur une piste sans frottement, la réaction normale R est toujours perpendiculaire au déplacement : son travail W(R) est donc toujours NUL.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un ouvrier tire une caisse sur 12 m avec une force F = 150 N faisant un angle α = 60° avec l’horizontale. Calculez W(F).',
        solution: 'W = 150 × 12 × cos(60°) = 1 800 × 0,5 = 900 J.'
      },
      {
        title: 'Exercice',
        statement: 'Un élève de masse m = 60 kg monte un escalier de hauteur h = 8 m en 10 s (g = 10 N/kg). Calculez le travail de son poids et sa puissance musculaire minimale.',
        solution: 'W(P) = -mgh = -60 × 10 × 8 = -4 800 J. Puissance musculaire P = 4 800 / 10 = 480 W.'
      },
      {
        title: 'Exercice',
        statement: 'Un moteur exerce un couple constant M = 25 N·m en tournant à 1 200 tr/min. Calculez sa puissance.',
        solution: 'ω = 2π × (1 200 / 60) = 40π rad/s ≈ 125,7 rad/s. P = M·ω = 25 × 40π = 1 000π ≈ 3 142 W.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Le travail d’une force perpendiculaire au vecteur déplacement est :',
        options: ['Positif maximal', 'Négatif', 'Nul', 'Égal à F × d'],
        correctIndex: 2,
        explanation: 'cos(90°) = 0, donc W = 0 J.'
      },
      {
        title: 'Exercice',
        statement: 'Un colis de 4 kg descend d’un étage de 5 m (g = 10 N/kg). Le travail de son poids vaut :',
        options: ['-200 J', '+200 J', '+20 J', '0 J'],
        correctIndex: 1,
        explanation: 'À la descente, le poids est moteur : W(P) = +mgh = 4 × 10 × 5 = +200 J.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle formule exprime la puissance instantanée en rotation ?',
        options: ['P = F / v', 'P = M · ω', 'P = m · g · h', 'P = M / t'],
        correctIndex: 1,
        explanation: 'Moment du couple (N·m) multiplié par la vitesse angulaire (rad/s).'
      },
      {
        title: 'Exercice',
        statement: 'L’unité SI du travail et de l’énergie est :',
        options: ['Le watt', 'Le newton', 'Le joule', 'Le pascal'],
        correctIndex: 2,
        explanation: '1 J = 1 N·m.'
      }
    ],
    lexicon: [
      { term: 'Travail moteur', definition: 'Travail positif (W > 0) d’une force qui favorise le mouvement.' },
      { term: 'Puissance', definition: 'Énergie transférée (travail fourni) par unité de temps (en watts).' }
    ]
  },
  {
    id: '1ere-pc-02-energie-cinetique',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 2,
    title: 'Énergie cinétique et théorème de l’énergie cinétique',
    subtitle: 'Translation, rotation (moment d’inertie) et bilan des travaux',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer l’énergie cinétique de translation Ec = 1/2 mv² et de rotation Ec = 1/2 JΔ ω²',
      'Énoncer et appliquer le théorème de l’énergie cinétique (TEC) dans un référentiel galiléen',
      'Déterminer une vitesse, une distance d’arrêt ou une force de frottement grâce au TEC'
    ],
    memo: ['TEC : Dans un référentiel galiléen, la variation d’énergie cinétique d’un solide entre A et B égale la somme des travaux de toutes les forces extérieures appliquées : Ec(B) - Ec(A) = ∑ W_AB(F_ext).'],
    sections: [
      {
        title: '1. Expression de l’énergie cinétique',
        paragraphs: ['L’énergie cinétique est l’énergie liée au mouvement d’un corps. Elle est toujours positive ou nulle. En translation, Ec = 1/2 m v² ; en rotation autour d’un axe fixe Δ, Ec = 1/2 JΔ ω², où JΔ (en kg·m²) est le moment d’inertie (ex. disque homogène : 1/2 mR² ; cerceau : mR² ; sphère pleine : 2/5 mR²).'],
        table: {
          headers: ['Mouvement', 'Formule Ec', 'Unités SI'],
          rows: [
            ['Translation', 'Ec = 1/2 m v²', 'm (kg), v (m/s), Ec (J)'],
            ['Rotation axe fixe', 'Ec = 1/2 JΔ ω²', 'JΔ (kg·m²), ω (rad/s), Ec (J)'],
            ['TEC (entre A et B)', 'Ec(B) - Ec(A) = ∑ W_AB(F_ext)', 'Joule (J)']
          ]
        }
      },
      {
        title: '2. Méthode d’application du TEC',
        paragraphs: ['1) Préciser le système et le référentiel galiléen (terrestre). 2) Faire le bilan des forces extérieures sur un schéma. 3) Calculer le travail de chaque force entre A et B (W(R_N) = 0 ; W(f) = -f·AB). 4) Écrire Ec(B) - Ec(A) = ∑ W et isoler l’inconnue.'],
        callouts: [{
          type: 'warning',
          title: 'Vitesse en m/s !',
          body: 'Convertissez toujours km/h en m/s en divisant par 3,6 avant de calculer Ec = 1/2 mv² (ex. 72 km/h = 20 m/s).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Une voiture de masse m = 1 000 kg roule à 72 km/h. Calculez son énergie cinétique.',
        solution: 'v = 72 / 3,6 = 20 m/s. Ec = 0,5 × 1 000 × 20² = 200 000 J = 200 kJ.'
      },
      {
        title: 'Exercice',
        statement: 'Cette voiture freine et s’arrête sur d = 40 m sur route horizontale. Calculez l’intensité supposée constante de la force de freinage f.',
        solution: 'TEC : 0 - 200 000 = W(P) + W(R_N) + W(f) = 0 + 0 - f × 40 => f = 200 000 / 40 = 5 000 N.'
      },
      {
        title: 'Exercice',
        statement: 'Une bille de masse m glisse sans frottement depuis le repos au sommet A d’un plan incliné de hauteur h = 5 m (g = 10 N/kg). Calculez sa vitesse en bas B.',
        solution: '1/2 mv_B² - 0 = mgh => v_B = √(2gh) = √(2×10×5) = 10 m/s.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Si la vitesse d’un véhicule est multipliée par 3, son énergie cinétique est multipliée par :',
        options: ['3', '6', '9', '1,5'],
        correctIndex: 2,
        explanation: 'Ec est proportionnelle au carré de la vitesse (3² = 9).'
      },
      {
        title: 'Exercice',
        statement: 'Selon le théorème de l’énergie cinétique, ΔEc entre deux instants égale :',
        options: [
          'La somme des forces',
          'La somme des travaux des forces extérieures (et intérieures si solide déformable)',
          'Le travail du poids uniquement',
          'La puissance moyenne'
        ],
        correctIndex: 1,
        explanation: 'Pour un solide indéformable, seules les forces extérieures travaillent.'
      },
      {
        title: 'Exercice',
        statement: 'Convertissez 108 km/h en m/s :',
        options: ['20 m/s', '30 m/s', '36 m/s', '10,8 m/s'],
        correctIndex: 1,
        explanation: '108 / 3,6 = 30 m/s.'
      },
      {
        title: 'Exercice',
        statement: 'L’énergie cinétique d’un volant d’inertie (J = 2 kg·m²) tournant à ω = 10 rad/s vaut :',
        options: ['10 J', '20 J', '100 J', '200 J'],
        correctIndex: 2,
        explanation: 'Ec = 0,5 × 2 × 10² = 100 J.'
      }
    ],
    lexicon: [
      { term: 'Moment d’inertie JΔ', definition: 'Grandeur mesurant la répartition des masses autour d’un axe de rotation (en kg·m²).' },
      { term: 'Référentiel galiléen', definition: 'Référentiel dans lequel le principe d’inertie est vérifié (ex. terrestre sur courtes durées).' }
    ]
  },
  {
    id: '1ere-pc-03-energie-mecanique',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 3,
    title: 'Énergie potentielle et énergie mécanique',
    subtitle: 'Énergie potentielle de pesanteur, élastique et conservation',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Exprimer l’énergie potentielle de pesanteur Epp = mgz + Cte et élastique Epe = 1/2 kx²',
      'Définir l’énergie mécanique Em = Ec + Ep',
      'Appliquer la conservation de Em (sans frottement) ou sa variation égale au travail des forces non conservatives'
    ],
    memo: ['Em = Ec + Ep. En l’absence de forces non conservatives (frottements) travaillant, Em se conserve : Em(A) = Em(B). Sinon, ΔEm = Em(B) - Em(A) = ∑ W_AB(F_nc).'],
    sections: [
      {
        title: '1. Énergies potentielles et forces conservatives',
        paragraphs: ['Une force est conservative si son travail ne dépend pas du chemin suivi (poids, force de rappel d’un ressort, force électrostatique) : on lui associe une énergie potentielle Ep telle que W_AB(F) = Ep(A) - Ep(B) = -ΔEp.'],
        table: {
          headers: ['Forme d’énergie potentielle', 'Formule', 'Référence usuelle'],
          rows: [
            ['Pesanteur (axe Oz vers le haut)', 'Epp = m g z', 'Epp = 0 à z = 0 (sol ou point le plus bas)'],
            ['Élastique (ressort de raideur k)', 'Epe = 1/2 k x²', 'x = allongement ou compression par rapport à l’équilibre'],
            ['Énergie mécanique totale', 'Em = Ec + Epp + Epe', 'Conservée si W(F_nc) = 0']
          ]
        }
      },
      {
        title: '2. Conservation et non-conservation de Em',
        paragraphs: ['Lorsqu’il y a des frottements f, l’énergie mécanique diminue : ΔEm = W(f) = -f·d < 0 ; l’énergie mécanique perdue est dissipée en énergie thermique (chaleur).'],
        callouts: [{
          type: 'tip',
          title: 'Choisir l’origine z = 0',
          body: 'Précisez toujours l’état de référence choisi pour Epp = 0 (par exemple le sol ou le point le plus bas de la trajectoire).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un ressort de raideur k = 200 N/m est comprimé de x = 5 cm. Quelle énergie potentielle élastique stocke-t-il ?',
        solution: 'x = 0,05 m. Epe = 0,5 × 200 × (0,05)² = 100 × 0,0025 = 0,25 J.'
      },
      {
        title: 'Exercice',
        statement: 'Un projectile de 0,5 kg est lancé vers le haut depuis le sol (z = 0) à v₀ = 12 m/s sans frottement (g = 10 N/kg). Quelle altitude maximale z_max atteint-il ?',
        solution: 'Conservation de Em : 1/2 m v₀² + 0 = 0 + m g z_max => z_max = v₀² / (2g) = 144 / 20 = 7,2 m.'
      },
      {
        title: 'Exercice',
        statement: 'Une luge de 20 kg part sans vitesse de h = 10 m et arrive en bas à v = 12 m/s (g = 10 N/kg). Calculez le travail des forces de frottement.',
        solution: 'Em(haut) = mgh = 2 000 J ; Em(bas) = 0,5×20×144 = 1 440 J. W(f) = ΔEm = 1 440 - 2 000 = -560 J.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’énergie mécanique d’un système soumis uniquement au poids et à une réaction normale sans frottement :',
        options: ['Diminue toujours', 'Augmente toujours', 'Se conserve (reste constante)', 'Est toujours nulle'],
        correctIndex: 2,
        explanation: 'Le poids est conservatif et la réaction normale ne travaille pas.'
      },
      {
        title: 'Exercice',
        statement: 'L’énergie potentielle élastique d’un ressort de raideur k allongé de x vaut :',
        options: ['k x', '1/2 k x²', 'm g x', 'k x²'],
        correctIndex: 1,
        explanation: 'Epe = 1/2 k x² (avec x en mètres).'
      },
      {
        title: 'Exercice',
        statement: 'En présence de frottements sur un trajet AB, la variation d’énergie mécanique ΔEm vaut :',
        options: ['0', 'W_AB(f) < 0', 'W_AB(P)', '+mgh'],
        correctIndex: 1,
        explanation: 'Les frottements dissipent de l’énergie mécanique sous forme de chaleur.'
      },
      {
        title: 'Exercice',
        statement: 'Une balle lâchée sans vitesse initiale tombe en chute libre sans frottement. Au cours de la chute :',
        options: [
          'Ec diminue et Epp augmente',
          'Epp se transforme en Ec tandis que Em reste constante',
          'Em diminue',
          'Ec reste nulle'
        ],
        correctIndex: 1,
        explanation: 'Il y a conversion intégrale d’énergie potentielle en énergie cinétique.'
      }
    ],
    lexicon: [
      { term: 'Force conservative', definition: 'Force dont le travail entre deux points ne dépend pas du chemin suivi (ex. poids).' },
      { term: 'Énergie mécanique', definition: 'Somme de l’énergie cinétique et de l’énergie potentielle totale d’un système.' }
    ]
  },
  {
    id: '1ere-pc-04-chute-libre',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 4,
    title: 'Chute libre verticale sans frottement',
    subtitle: 'Mouvement rectiligne uniformément accéléré et lois horaires (Séries L2 et S)',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Définir la chute libre (corps soumis uniquement à son poids)',
      'Écrire les équations horaires v(t) et z(t) selon l’orientation de l’axe',
      'Montrer l’indépendance de la chute par rapport à la masse dans le vide'
    ],
    memo: ['En chute libre verticale sans vitesse initiale (axe Oz vers le bas, origine au point de lâcher) : a = g, v(t) = g·t, z(t) = 1/2 g·t² et v² = 2gz. Tous les corps tombent avec la même accélération g dans le vide.'],
    sections: [
      {
        title: '1. Définition et équations horaires',
        paragraphs: ['Un corps est en chute libre lorsqu’il n’est soumis qu’à son seul poids P = m·g (résistance de l’air négligée). Par la deuxième loi de Newton (∑ F = ma), ma = mg ⇒ a = g ≈ 9,8 m/s² (ou 10 m/s²), indépendamment de la masse m !'],
        table: {
          headers: ['Grandeur', 'Lâcher sans v₀ (Oz vers le bas, z₀ = 0)', 'Lancer vertical vers le haut à v₀ (Oz vers le haut, z₀ = 0)'],
          rows: [
            ['Accélération a', '+g', '-g'],
            ['Vitesse v(t)', 'g · t', '-g · t + v₀'],
            ['Position z(t)', '1/2 g · t²', '-1/2 g · t² + v₀ · t'],
            ['Relation indépendante du temps', 'v² = 2 g z', 'v² - v₀² = -2 g z']
          ]
        }
      },
      {
        title: '2. Expérience du tube de Newton',
        paragraphs: ['Dans l’air, une plume tombe moins vite qu’une bille de plomb à cause des frottements de l’air. Dans un tube où l’on fait le vide (tube de Newton), plume et bille lâchées ensemble touchent le fond au même instant.'],
        callouts: [{
          type: 'tip',
          title: 'Temps de chute libre',
          body: 'Pour une chute libre sans vitesse initiale d’une hauteur h : t = √(2h / g) et vitesse d’arrivée v = √(2gh).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Une pierre est lâchée sans vitesse initiale du haut d’un pont de hauteur h = 20 m (g = 10 m/s²). Calculez sa durée de chute et sa vitesse d’arrivée.',
        solution: 'h = 1/2 g t² => 20 = 5 t² => t² = 4 => t = 2 s. v = g·t = 10 × 2 = 20 m/s.'
      },
      {
        title: 'Exercice',
        statement: 'Une balle est lancée verticalement vers le haut à v₀ = 15 m/s (g = 10 m/s²). Au bout de combien de temps atteint-elle son sommet ?',
        solution: 'Au sommet, v(t) = 0 => -g·t + v₀ = 0 => t = v₀ / g = 15 / 10 = 1,5 s.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi une feuille de papier froissée en boule tombe-t-elle plus vite qu’une feuille plate dans l’air ?',
        solution: 'Parce que la résistance de l’air (frottements) dépend de la surface offerte : elle est beaucoup plus faible pour la boule compacte.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Un corps est dit en chute libre lorsqu’il est soumis :',
        options: [
          'Uniquement aux frottements de l’air',
          'Uniquement à son poids',
          'À une force motrice constante',
          'À une vitesse constante'
        ],
        correctIndex: 1,
        explanation: 'Par définition, aucune autre force que la pesanteur n’agit en chute libre.'
      },
      {
        title: 'Exercice',
        statement: 'Dans le vide, si l’on lâche ensemble une bille de fer de 1 kg et une bille de plastique de 10 g :',
        options: [
          'La bille de fer arrive beaucoup plus tôt',
          'Elles arrivent exactement en même temps au sol',
          'La bille de plastique flotte',
          'La bille de fer s’arrête à mi-chemin'
        ],
        correctIndex: 1,
        explanation: 'L’accélération de la pesanteur g est indépendante de la masse.'
      },
      {
        title: 'Exercice',
        statement: 'Pour un objet lâché sans vitesse initiale, la distance parcourue au bout de t = 3 s (g = 10 m/s²) vaut :',
        options: ['15 m', '30 m', '45 m', '90 m'],
        correctIndex: 2,
        explanation: 'z = 0,5 × 10 × 3² = 5 × 9 = 45 m.'
      },
      {
        title: 'Exercice',
        statement: 'La nature du mouvement d’un corps en chute libre verticale est :',
        options: [
          'Rectiligne uniforme',
          'Rectiligne uniformément varié (accélération constante g)',
          'Circulaire uniforme',
          'Aléatoire'
        ],
        correctIndex: 1,
        explanation: 'Le vecteur accélération est constant et égal à g.'
      }
    ],
    lexicon: [
      { term: 'Chute libre', definition: 'Mouvement d’un solide soumis uniquement à l’action de la pesanteur (sans frottements ni poussée d’Archimède).' },
      { term: 'Tube de Newton', definition: 'Tube en verre dans lequel on fait le vide pour montrer que tous les corps tombent à la même vitesse.' }
    ]
  },
  {
    id: '1ere-pc-05-calorimetrie',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 5,
    title: 'Calorimétrie et échanges thermiques',
    subtitle: 'Chaleur sensible, chaleur latente de changement d’état et équilibre thermique',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer une quantité de chaleur sensible Q = m c ΔT et une chaleur latente Q = m L',
      'Appliquer le principe de conservation de l’énergie dans un calorimètre adiabatique (∑ Q = 0)',
      'Tenir compte de la capacité thermique du calorimètre (valeur en eau μ)'
    ],
    memo: ['Dans une enceinte adiabatique (calorimètre), la somme des chaleurs échangées est nulle : ∑ Qᵢ = 0. Chaleur sensible : Q = m c (T_f - T_i). Changement d’état à température constante : Q = ± m L.'],
    sections: [
      {
        title: '1. Chaleur sensible et chaleur latente',
        paragraphs: ['Un transfert thermique Q > 0 est reçu (échauffement, fusion, vaporisation) ; Q < 0 est cédé (refroidissement, solidification, liquéfaction). La capacité thermique massique de l’eau liquide vaut c_eau = 4 185 J/(kg·K) (ou 4,18 kJ/kg·K).'],
        table: {
          headers: ['Phénomène', 'Formule de Q', 'Remarque'],
          rows: [
            ['Variation de température sans changement d’état', 'Q = m · c · (T_f - T_i)', 'ΔT en °C ou en K (même écart)'],
            ['Calorimètre (masse en eau μ ou capacité C)', 'Q_cal = C · (T_f - T_i) = μ · c_eau · (T_f - T_i)', 'Ne pas oublier le calorimètre dans le bilan !'],
            ['Changement d’état (fusion / vaporisation)', 'Q = +m · L_f  ou  +m · L_v', 'Température constante durant le palier'],
            ['Bilan calorimétrique adiabatique', '∑ Q_reçues + ∑ Q_cédées = 0', 'T_f finale identique pour tout le mélange']
          ]
        }
      },
      {
        title: '2. Méthode de résolution avec changement d’état',
        paragraphs: ['Si l’on introduit un glaçon à 0 °C (ou < 0 °C) dans de l’eau tiède, vérifiez d’abord si la chaleur que peut céder l’eau jusqu’à 0 °C suffit à fondre tout le glaçon : si oui, la température finale est T_f > 0 °C et il faut ajouter la chaleur d’échauffement de l’eau issue de la glace.'],
        callouts: [{
          type: 'warning',
          title: 'Signe algébrique de Q',
          body: 'Utilisez toujours (T_finale - T_initiale) : Q est ainsi automatiquement positif pour le corps qui chauffe et négatif pour le corps qui refroidit.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'On mélange 200 g d’eau à 20 °C avec 100 g d’eau à 80 °C dans un calorimètre de capacité thermique négligeable. Calculez T_f.',
        solution: '0,2·c·(T_f - 20) + 0,1·c·(T_f - 80) = 0 => 0,3 T_f = 4 + 8 = 12 => T_f = 40 °C.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle énergie faut-il fournir pour faire fondre complètement 50 g de glace à 0 °C (L_f = 334 kJ/kg) ?',
        solution: 'Q = m · L_f = 0,050 × 334 = 16,7 kJ.'
      },
      {
        title: 'Exercice',
        statement: 'Un calorimètre a une valeur en eau μ = 25 g. Que vaut sa capacité thermique C (c_eau = 4 180 J/kg·K) ?',
        solution: 'C = μ · c_eau = 0,025 × 4 180 = 104,5 J/K.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Pendant la fusion de la glace pure à pression normale (0 °C), la température du mélange eau + glace :',
        options: ['Augmente régulièrement', 'Reste constante à 0 °C tant qu’il reste de la glace', 'Diminue jusqu’à -10 °C', 'Passe immédiatement à 100 °C'],
        correctIndex: 1,
        explanation: 'Toute l’énergie sert à rompre les liaisons cristallines (chaleur latente).'
      },
      {
        title: 'Exercice',
        statement: 'Dans un calorimètre parfaitement isolé (adiabatique), la somme algébrique des chaleurs échangées vaut :',
        options: ['+100 J', '0 J', 'm·L', '1 J'],
        correctIndex: 1,
        explanation: 'Principe de conservation de l’énergie : aucune chaleur ne s’échappe vers l’extérieur.'
      },
      {
        title: 'Exercice',
        statement: 'La chaleur latente massique de fusion L_f s’exprime en :',
        options: ['J/K', 'J/kg', 'W/m²', 'J/(kg·K)'],
        correctIndex: 1,
        explanation: 'Q = m·L_f, sans facteur ΔT.'
      },
      {
        title: 'Exercice',
        statement: 'Pour élever de 10 °C la température de 2 kg d’eau (c = 4 185 J/kg·K), il faut :',
        options: ['4 185 J', '8 370 J', '83 700 J', '41 850 J'],
        correctIndex: 2,
        explanation: 'Q = 2 × 4 185 × 10 = 83 700 J.'
      }
    ],
    lexicon: [
      { term: 'Chaleur latente', definition: 'Énergie échangée par unité de masse lors d’un changement d’état à température constante.' },
      { term: 'Enceinte adiabatique', definition: 'Système thermiquement isolé n’échangeant aucune chaleur avec l’extérieur.' }
    ]
  },
  {
    id: '1ere-pc-06-champ-electrostatique',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 6,
    title: 'Champ électrostatique : loi de Coulomb et champ uniforme',
    subtitle: 'Interaction électrique, vecteur champ E et superposition',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Appliquer la loi de Coulomb F = k |q₁ q₂| / r²',
      'Définir le vecteur champ électrostatique E = F / q et tracer ses lignes de champ',
      'Calculer le champ résultant créé par plusieurs charges ponctuelles et le champ uniforme d’un condensateur'
    ],
    memo: ['Force électrostatique : F = q·E (même sens que E si q > 0, sens opposé si q < 0). Pour une charge ponctuelle Q à distance r : E = k|Q|/r² avec k ≈ 9×10⁹ N·m²/C². Entre deux plaques parallèles distantes de d sous tension U : E = U / d.'],
    sections: [
      {
        title: '1. Loi de Coulomb et vecteur champ E',
        paragraphs: ['Deux charges ponctuelles q₁ et q₂ dans le vide s’attirent (signes contraires) ou se repoussent (même signe) avec une force F = k |q₁ q₂| / r². Une charge source Q crée en tout point M à distance r un champ E = k |Q| / r² (en N/C ou V/m), dirigé radialement vers l’extérieur si Q > 0 (centrifuge) et vers Q si Q < 0 (centripète).'],
        table: {
          headers: ['Grandeur', 'Formule', 'Unité SI'],
          rows: [
            ['Constante de Coulomb k', '1 / (4πε₀) ≈ 9,0 × 10⁹', 'N·m²·C⁻²'],
            ['Force sur une charge q dans E', 'F = q · E', 'Newton (N)'],
            ['Champ d’une charge ponctuelle Q', 'E = k · |Q| / r²', 'N/C ou V/m'],
            ['Champ uniforme entre plaques', 'E = U / d  (dirigé de + vers -)', 'V/m']
          ]
        }
      },
      {
        title: '2. Principe de superposition et champ uniforme',
        paragraphs: ['Si plusieurs charges créent des champs E₁, E₂ en M, le champ total est leur somme vectorielle E = E₁ + E₂. Entre deux armatures planes parallèles chargées de signes contraires, les lignes de champ sont parallèles, équidistantes et dirigées de la plaque positive vers la plaque négative : E est uniforme.'],
        callouts: [{
          type: 'warning',
          title: 'Attention au signe de q dans F = qE',
          body: 'Un électron (q = -e < 0) subit une force F dirigée dans le sens OPPOSÉ au vecteur champ E (donc vers la plaque positive).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Calculez la norme du champ E créé dans le vide à r = 30 cm d’une charge Q = +4 µC (k = 9×10⁹ SI).',
        solution: 'r = 0,3 m, Q = 4×10⁻⁶ C. E = (9×10⁹ × 4×10⁻⁶) / 0,09 = 3,6×10⁴ / 0,09 = 4×10⁵ N/C.'
      },
      {
        title: 'Exercice',
        statement: 'Deux plaques parallèles distantes de d = 4 cm sont soumises à U = 1 200 V. Calculez le champ uniforme E et la force sur un proton (e = 1,6×10⁻¹⁹ C).',
        solution: 'E = 1 200 / 0,04 = 3×10⁴ V/m. F = e·E = 1,6×10⁻¹⁹ × 3×10⁴ = 4,8×10⁻¹⁵ N (vers la plaque négative).'
      },
      {
        title: 'Exercice',
        statement: 'Si l’on double la distance r entre deux charges ponctuelles, par combien est divisée la force de Coulomb ?',
        solution: 'Par 2² = 4 (loi en 1/r²).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Une charge q < 0 placée dans un champ électrostatique E subit une force F :',
        options: [
          'De même sens que E',
          'De sens opposé à E',
          'Perpendiculaire à E',
          'Toujours nulle'
        ],
        correctIndex: 1,
        explanation: 'F = q·E avec q négatif inverse le sens du vecteur.'
      },
      {
        title: 'Exercice',
        statement: 'Entre deux armatures planes distantes de 2 cm sous une tension de 400 V, le champ uniforme vaut :',
        options: ['200 V/m', '800 V/m', '20 000 V/m', '8 V/m'],
        correctIndex: 2,
        explanation: 'E = U / d = 400 / 0,02 = 20 000 V/m.'
      },
      {
        title: 'Exercice',
        statement: 'Les lignes de champ électrostatique d’une charge ponctuelle positive Q > 0 sont :',
        options: [
          'Des cercles fermés',
          'Radiales et dirigées vers l’extérieur (divergentes)',
          'Radiales et dirigées vers Q',
          'Parallèles'
        ],
        correctIndex: 1,
        explanation: 'Une charge test positive serait repoussée vers l’extérieur.'
      },
      {
        title: 'Exercice',
        statement: 'L’unité SI du champ électrostatique E est :',
        options: ['C/m', 'V/m (ou N/C)', 'J/C', 'A/m'],
        correctIndex: 1,
        explanation: 'E = F/q (N/C) = U/d (V/m).'
      }
    ],
    lexicon: [
      { term: 'Champ uniforme', definition: 'Champ dont le vecteur garde même direction, même sens et même norme en tout point d’une région.' },
      { term: 'Charge élémentaire e', definition: 'Plus petite charge libre : e ≈ 1,60 × 10⁻¹⁹ C (proton +e, électron -e).' }
    ]
  },
  {
    id: '1ere-pc-07-potentiel-ev',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 7,
    title: 'Travail électrique, potentiel et électronvolt',
    subtitle: 'W_AB(F) = q(V_A - V_B), énergie potentielle électrique et unité eV',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Calculer le travail de la force électrostatique dans un champ uniforme : W_AB(F) = q · U_AB',
      'Relier différence de potentiel (tension U_AB = V_A - V_B) et champ E',
      'Convertir les énergies entre joules (J) et électronvolts (eV, keV, MeV)'
    ],
    memo: ['Dans un champ électrostatique, W_AB(F) = q(V_A - V_B) = q · U_AB. Le champ E est toujours dirigé vers les potentiels décroissants. 1 eV = 1,6 × 10⁻¹⁹ J.'],
    sections: [
      {
        title: '1. Travail électrique et potentiel V',
        paragraphs: ['La force électrostatique F = qE est conservative : son travail entre A et B ne dépend pas du chemin suivi mais uniquement de la différence de potentiel (tension) U_AB = V_A - V_B : W_AB(F) = q (V_A - V_B). Dans un champ uniforme E, U_AB = E · AB = E · d (d étant la projection de AB sur une ligne de champ).'],
        table: {
          headers: ['Relation', 'Signification'],
          rows: [
            ['W_AB(F) = q (V_A - V_B) = q U_AB', 'Travail moteur si q > 0 et V_A > V_B (ou q < 0 et V_A < V_B)'],
            ['Epe = q · V + Cte', 'Énergie potentielle électrostatique d’une charge q au potentiel V'],
            ['1 eV = 1,60 × 10⁻¹⁹ J', 'Énergie gagnée par un électron accéléré sous 1 V'],
            ['1 keV = 10³ eV ; 1 MeV = 10⁶ eV', 'Multiples usuels en physique atomique et nucléaire']
          ]
        }
      },
      {
        title: '2. Accélération d’une particule chargée',
        paragraphs: ['Par le TEC appliqué à un électron (masse m_e, charge -e) quittant sans vitesse la cathode (potentiel V_C) vers l’anode (V_A > V_C) sous U = V_A - V_C > 0 : 1/2 m_e v² = (-e)(V_C - V_A) = e·U ⇒ v = √(2eU / m_e).'],
        callouts: [{
          type: 'tip',
          title: 'Sens des potentiels',
          body: 'Le vecteur E pointe toujours des hauts potentiels vers les bas potentiels (comme un cours d’eau descend des hautes altitudes vers les basses).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un proton (q = +1,6×10⁻¹⁹ C) se déplace d’un point A (V_A = 500 V) à un point B (V_B = 100 V). Calculez W_AB(F) en joules et en eV.',
        solution: 'W = q(V_A - V_B) = 1,6×10⁻¹⁹ × (500 - 100) = 6,4×10⁻¹⁷ J = 400 eV.'
      },
      {
        title: 'Exercice',
        statement: 'Convertissez 3,2×10⁻¹⁵ J en keV.',
        solution: '3,2×10⁻¹⁵ / 1,6×10⁻¹⁹ = 20 000 eV = 20 keV.'
      },
      {
        title: 'Exercice',
        statement: 'Un électron part du repos et est accéléré par une tension U = 2 000 V. Quelle est son énergie cinétique finale en eV et en joules ?',
        solution: 'Ec = e·U = 2 000 eV = 2 keV = 2 000 × 1,6×10⁻¹⁹ = 3,2×10⁻¹⁶ J.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Que vaut 1 électronvolt (1 eV) en joules ?',
        options: ['9×10⁹ J', '1,6×10⁻¹⁹ J', '6,02×10²³ J', '1 J'],
        correctIndex: 1,
        explanation: '1 eV = e × 1 V = 1,6×10⁻¹⁹ C × 1 V = 1,6×10⁻¹⁹ J.'
      },
      {
        title: 'Exercice',
        statement: 'Une surface où le potentiel électrostatique V est identique en tout point s’appelle :',
        options: ['Une surface équipotentielle (toujours perpendiculaire à E)', 'Un dipôle', 'Un conducteur ohmique', 'Une asymptote'],
        correctIndex: 0,
        explanation: 'Le déplacement sur une équipotentielle donne W = q(V - V) = 0, donc E est orthogonal à la surface.'
      },
      {
        title: 'Exercice',
        statement: 'Un ion Ca²⁺ (q = +2e) accéléré sous une tension U = 500 V acquiert une énergie cinétique de :',
        options: ['500 eV', '1 000 eV', '250 eV', '2 eV'],
        correctIndex: 1,
        explanation: 'Ec = |q|·U = 2e × 500 V = 1 000 eV.'
      },
      {
        title: 'Exercice',
        statement: 'Dans un champ E uniforme, si l’on se déplace dans le sens de E, le potentiel V :',
        options: ['Augmente', 'Diminue', 'Reste constant', 'Devient infini'],
        correctIndex: 1,
        explanation: 'E est dirigé vers les potentiels décroissants.'
      }
    ],
    lexicon: [
      { term: 'Électronvolt (eV)', definition: 'Unité d’énergie valant 1,6×10⁻¹⁹ J, égale au travail d’un électron sous 1 volt.' },
      { term: 'Surface équipotentielle', definition: 'Ensemble des points de l’espace ayant le même potentiel électrostatique V.' }
    ]
  },
  {
    id: '1ere-pc-08-energie-electrique-pouillet',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 8,
    title: 'Énergie électrique et loi de Pouillet',
    subtitle: 'Loi de Joule, générateur (E, r), récepteur (E’, r’) et rendement',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Appliquer la loi d’Ohm pour un générateur U = E - rI et un récepteur actif U’ = E’ + r’I',
      'Établir le bilan énergétique d’un circuit (puissance utile, effet Joule, rendement)',
      'Utiliser la loi de Pouillet I = (∑ E - ∑ E’) / (∑ R + ∑ r + ∑ r’)'
    ],
    memo: ['Générateur : U_PN = E - rI ; P_utile = U·I = E·I - rI². Récepteur (moteur, électrolyseur) : U_AB = E’ + r’I ; P_utile = E’·I. Loi de Pouillet (boucle simple) : I = (E - E’) / (R_tot).'],
    sections: [
      {
        title: '1. Générateurs, récepteurs et bilan de puissance',
        paragraphs: ['Tout dipôle parcouru par un courant I pendant Δt dissipe par effet Joule l’énergie W_J = r I² Δt. Un générateur réel (f.é.m. E, résistance interne r) fournit une puissance électrique U·I = E·I - rI², avec un rendement η_g = U / E. Un récepteur actif (f.c.é.m. E’, résistance interne r’) reçoit U’·I = E’·I + r’I² et convertit E’·I en puissance utile (mécanique ou chimique), avec un rendement η_r = E’ / U’.'],
        table: {
          headers: ['Dipôle', 'Loi d’Ohm', 'Puissance utile', 'Rendement'],
          rows: [
            ['Conducteur ohmique R', 'U = R·I', 'Effet Joule R·I²', '100 % si chauffage'],
            ['Générateur (E, r)', 'U = E - r·I', 'P_e = U·I', 'η_g = U / E = (E - rI)/E'],
            ['Récepteur actif (E’, r’)', 'U’ = E’ + r’·I', 'P_u = E’·I', 'η_r = E’ / U’']
          ]
        }
      },
      {
        title: '2. Loi de Pouillet en circuit série',
        paragraphs: ['Dans une maille unique contenant des générateurs (somme des f.é.m. E), des récepteurs (somme des f.c.é.m. E’) et des résistances totales R_tot = ∑ R + ∑ r + ∑ r’, si ∑ E > ∑ E’, l’intensité vaut I = (∑ E - ∑ E’) / R_tot.'],
        callouts: [{
          type: 'tip',
          title: 'Puissance maximale transférée',
          body: 'Pour un générateur (E, r) débitant dans une résistance variable R, la puissance reçue par R est maximale lorsque R = r.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un circuit série comprend un générateur (E = 12 V, r = 1 Ω), un moteur (E’ = 6 V, r’ = 2 Ω) et un résistor R = 3 Ω. Calculez l’intensité I par la loi de Pouillet.',
        solution: 'I = (12 - 6) / (1 + 2 + 3) = 6 / 6 = 1 A.'
      },
      {
        title: 'Exercice',
        statement: 'Pour le circuit précédent (I = 1 A), calculez la puissance utile du moteur et son rendement.',
        solution: 'P_u = E’·I = 6 × 1 = 6 W. Tension aux bornes U’ = 6 + 2×1 = 8 V. η_r = E’ / U’ = 6 / 8 = 75 %.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle énergie thermique est dissipée par effet Joule dans R = 3 Ω pendant 10 minutes avec I = 1 A ?',
        solution: 'W_J = R·I²·Δt = 3 × 1² × 600 = 1 800 J.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La tension aux bornes d’un générateur (E = 9 V, r = 0,5 Ω) débitant I = 2 A vaut :',
        options: ['10 V', '8 V', '9 V', '7 V'],
        correctIndex: 1,
        explanation: 'U = E - rI = 9 - 0,5×2 = 8 V.'
      },
      {
        title: 'Exercice',
        statement: 'Dans un moteur électrique (E’, r’), la puissance convertie en travail mécanique utile est :',
        options: ['r’·I²', 'E’·I', 'U’·I', 'E’ / I'],
        correctIndex: 1,
        explanation: 'U’I = E’I (utile) + r’I² (pertes Joule).'
      },
      {
        title: 'Exercice',
        statement: 'Selon la loi de Pouillet, dans un circuit série simple (E > E’), l’intensité I vaut :',
        options: [
          '(E + E’) / R_tot',
          '(E - E’) / R_tot',
          'R_tot / (E - E’)',
          'E · R_tot'
        ],
        correctIndex: 1,
        explanation: 'La force contre-électromotrice E’ s’oppose à E.'
      },
      {
        title: 'Exercice',
        statement: 'La puissance dissipée par effet Joule dans une résistance R parcourue par I est :',
        options: ['R · I', 'R · I²', 'R / I', 'I² / R'],
        correctIndex: 1,
        explanation: 'P_J = U·I = R·I².'
      }
    ],
    lexicon: [
      { term: 'Force électromotrice (E)', definition: 'Tension à vide d’un générateur (lorsque I = 0), en volts.' },
      { term: 'Force contre-électromotrice (E’)', definition: 'Grandeur caractéristique d’un récepteur actif traduisant la conversion d’énergie électrique en énergie non thermique.' }
    ]
  },
  {
    id: '1ere-pc-09-condensateurs',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 9,
    title: 'Condensateurs : capacité, association et énergie',
    subtitle: 'Charge q = C·U, condensateur plan, associations et énergie stockée',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Utiliser la relation q = C·U et les sous-multiples du farad (µF, nF, pF)',
      'Calculer la capacité d’un condensateur plan C = ε₀ ε_r S / d',
      'Déterminer la capacité équivalente en série/parallèle et l’énergie électrostatique Ee = 1/2 C U²'
    ],
    memo: ['q = C·U (q en C, C en farads F, U en V). En parallèle : C_eq = C₁ + C₂. En série : 1/C_eq = 1/C₁ + 1/C₂. Énergie stockée : Ee = 1/2 C U² = 1/2 q² / C.'],
    sections: [
      {
        title: '1. Définition et condensateur plan',
        paragraphs: ['Un condensateur est formé de deux armatures conductrices séparées par un isolant (diélectrique). Sous une tension U_AB = V_A - V_B, l’armature A porte la charge q = C · U_AB et l’armature B porte -q. Pour un condensateur plan (surface en regard S, épaisseur d), C = ε₀ ε_r S / d.'],
        table: {
          headers: ['Association', 'Propriété électrique', 'Capacité équivalente'],
          rows: [
            ['En parallèle (dérivation)', 'Même tension U ; charges s’ajoutent (q = q₁ + q₂)', 'C_eq = C₁ + C₂ (augmente C)'],
            ['En série', 'Même charge q ; tensions s’ajoutent (U = U₁ + U₂)', '1/C_eq = 1/C₁ + 1/C₂ (diminue C, augmente tension de claquage)']
          ]
        }
      },
      {
        title: '2. Énergie emmagasinée',
        paragraphs: ['Un condensateur chargé stocke de l’énergie électrique : Ee = 1/2 C U² = 1/2 q U = 1/2 q² / C. On l’utilise dans les flashs d’appareils photo, l’électronique de puissance et le filtrage des tensions.'],
        callouts: [{
          type: 'warning',
          title: 'Attention : inverse des résistances !',
          body: 'Pour les condensateurs, c’est l’inverse des résistances : en parallèle on additionne les capacités (C₁ + C₂), en série on additionne les inverses (1/C₁ + 1/C₂) !'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un condensateur de C = 10 µF est chargé sous U = 200 V. Calculez sa charge q et son énergie Ee.',
        solution: 'q = 10×10⁻⁶ × 200 = 2×10⁻³ C = 2 mC. Ee = 0,5 × 10×10⁻⁶ × 200² = 0,2 J.'
      },
      {
        title: 'Exercice',
        statement: 'Calculez la capacité équivalente de C₁ = 6 µF et C₂ = 3 µF montés : a) en parallèle ; b) en série.',
        solution: 'a) Parallèle : C_eq = 6 + 3 = 9 µF. b) Série : 1/C_eq = 1/6 + 1/3 = 3/6 = 1/2 ⇒ C_eq = 2 µF.'
      },
      {
        title: 'Exercice',
        statement: 'Un condensateur chargé par un générateur de courant constant I = 2 mA pendant Δt = 5 s atteint U = 10 V. Que vaut sa capacité C ?',
        solution: 'q = I · Δt = 2×10⁻³ × 5 = 0,01 C. C = q / U = 0,01 / 10 = 10⁻³ F = 1 000 µF.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’unité SI de capacité électrique est :',
        options: ['Le coulomb (C)', 'Le farad (F)', 'L’ohm (Ω)', 'Le tesla (T)'],
        correctIndex: 1,
        explanation: '1 F = 1 C/V (en pratique µF, nF, pF).'
      },
      {
        title: 'Exercice',
        statement: 'Deux condensateurs identiques de capacité C montés en série ont une capacité équivalente égale à :',
        options: ['2 C', 'C / 2', 'C²', 'C'],
        correctIndex: 1,
        explanation: '1/C_eq = 1/C + 1/C = 2/C ⇒ C_eq = C/2.'
      },
      {
        title: 'Exercice',
        statement: 'L’énergie emmagasinée dans un condensateur de capacité C sous tension U vaut :',
        options: ['C · U', '1/2 C U²', 'C U²', '1/2 C² U'],
        correctIndex: 1,
        explanation: 'Ee = 1/2 C U².'
      },
      {
        title: 'Exercice',
        statement: 'Si l’on divise par 2 l’épaisseur d entre les armatures d’un condensateur plan, sa capacité C :',
        options: ['Est divisée par 2', 'Est multipliée par 2', 'Reste identique', 'Est multipliée par 4'],
        correctIndex: 1,
        explanation: 'C = εS/d est inversement proportionnelle à d.'
      }
    ],
    lexicon: [
      { term: 'Diélectrique', definition: 'Matériau isolant placé entre les armatures d’un condensateur pour augmenter sa capacité et sa tenue en tension.' },
      { term: 'Tension de claquage', definition: 'Tension maximale au-delà de laquelle l’isolant devient conducteur (étincelle destructrice).' }
    ]
  },
  {
    id: '1ere-pc-10-ao-integrateur-derivateur',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 10,
    title: 'Amplificateur opérationnel : dérivateur et intégrateur',
    subtitle: 'Régime linéaire, rétroaction négative et montages RC avec AO',
    duration: '40 min',
    difficulty: 'Difficile',
    objectives: [
      'Connaître les hypothèses de l’AO idéal en régime linéaire (i⁺ = i⁻ = 0 et ε = V⁺ - V⁻ = 0)',
      'Établir la relation entrée-sortie du montage intégrateur : u_s(t) = -(1/RC) ∫ u_e(t) dt',
      'Établir la relation entrée-sortie du montage dérivateur : u_s(t) = -RC (du_e/dt)'
    ],
    memo: ['En régime linéaire (boucle de rétroaction sur l’entrée inverseuse E⁻), l’AO idéal vérifie i⁺ = i⁻ = 0 et V⁺ = V⁻. Condensateur sur la contre-réaction → Intégrateur ; condensateur à l’entrée → Dérivateur.'],
    sections: [
      {
        title: '1. L’AO idéal en régime linéaire',
        paragraphs: ['L’amplificateur opérationnel (AO) possède deux entrées (non-inverseuse E⁺ et inverseuse E⁻) et une sortie S. En régime linéaire (avec contre-réaction sur E⁻), son impédance d’entrée infinie impose i⁺ = i⁻ = 0 et son gain infini impose ε = V⁺ - V⁻ = 0 (masse virtuelle si E⁺ est à la masse, donc V⁻ = 0).'],
        table: {
          headers: ['Montage (E⁺ à la masse)', 'Composants', 'Relation entrée-sortie', 'Signal carré en entrée → sortie'],
          rows: [
            ['Intégrateur inverseur', 'R en entrée (E⁻), C en contre-réaction (E⁻ vers S)', 'u_s(t) = -(1/RC) ∫ u_e(t) dt + Cte', 'Signal triangulaire'],
            ['Dérivateur inverseur', 'C en entrée (E⁻), R en contre-réaction (E⁻ vers S)', 'u_s(t) = -RC (du_e / dt)', 'Pics brefs aux fronts (ou carré si entrée triangulaire)']
          ]
        }
      },
      {
        title: '2. Démonstration rapide',
        paragraphs: ['Dans l’intégrateur : le courant entrant dans R vaut i = (u_e - V⁻)/R = u_e/R. Comme i⁻ = 0, tout ce courant charge C : i = C d(V⁻ - u_s)/dt = -C (du_s/dt). D’où du_s/dt = -u_e/(RC). Dans le dérivateur, les rôles de R et C sont inversés : i = C(du_e/dt) = -u_s/R ⇒ u_s = -RC(du_e/dt).'],
        callouts: [{
          type: 'tip',
          title: 'Saturation de l’AO',
          body: 'Dans un intégrateur pur, une petite tension continue d’entrée fait dériver u_s jusqu’à la saturation ±V_sat : on place souvent une grande résistance en parallèle sur C en pratique.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un montage intégrateur a R = 10 kΩ et C = 100 nF. Calculez la constante de temps τ = RC.',
        solution: 'τ = 10⁴ × 100×10⁻⁹ = 10⁻³ s = 1 ms.'
      },
      {
        title: 'Exercice',
        statement: 'On applique à l’entrée du dérivateur (RC = 1 ms) un signal triangulaire de pente +200 V/s pendant une demi-période puis -200 V/s. Quelle tension u_s obtient-on ?',
        solution: 'u_s = -RC(du_e/dt) = -10⁻³ × (±200) = ∓ 0,2 V (signal créneau/carré).'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi peut-on écrire V⁻ = 0 V dans ces deux montages lorsque E⁺ est reliée à la masse ?',
        solution: 'Parce que la contre-réaction sur E⁻ maintient l’AO en régime linéaire, donc ε = V⁺ - V⁻ = 0 ⇒ V⁻ = V⁺ = 0 V.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Pour un AO idéal fonctionnant en régime linéaire avec contre-réaction négative :',
        options: [
          'i⁺ = i⁻ = 0 et V⁺ = V⁻',
          'u_s = ±V_sat toujours',
          'V⁺ - V⁻ = 15 V',
          'i⁻ est infini'
        ],
        correctIndex: 0,
        explanation: 'Impédance d’entrée infinie (courants nuls) et gain différentiel infini (ε = 0).'
      },
      {
        title: 'Exercice',
        statement: 'Dans le montage intégrateur, où est placé le condensateur C ?',
        options: [
          'Entre l’entrée et E⁻',
          'Dans la boucle de contre-réaction entre E⁻ et la sortie S',
          'Sur E⁺ uniquement',
          'En série avec l’alimentation'
        ],
        correctIndex: 1,
        explanation: 'R en entrée, C en boucle de rétroaction.'
      },
      {
        title: 'Exercice',
        statement: 'Si l’on applique une tension triangulaire à l’entrée d’un montage dérivateur idéal, on observe en sortie :',
        options: ['Une tension nulle', 'Une tension carrée (créneaux)', 'Une parabole', 'Une exponentielle'],
        correctIndex: 1,
        explanation: 'La dérivée d’une fonction affine croissante puis décroissante est une constante positive puis négative.'
      },
      {
        title: 'Exercice',
        statement: 'Si u_e(t) est une tension continue constante (+2 V) appliquée à un dérivateur idéal, u_s(t) vaut :',
        options: ['0 V', '-2 V', '+2 V', '±V_sat'],
        correctIndex: 0,
        explanation: 'La dérivée d’une constante est nulle.'
      }
    ],
    lexicon: [
      { term: 'Masse virtuelle', definition: 'Nœud E⁻ maintenu à 0 V par rétroaction sans être relié physiquement à la masse.' },
      { term: 'Contre-réaction', definition: 'Liaison reliant la sortie S à l’entrée inverseuse E⁻ pour stabiliser le fonctionnement linéaire.' }
    ]
  },
  {
    id: '1ere-pc-11-ondes-interferences',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 11,
    title: 'Ondes mécaniques progressives et interférences',
    subtitle: 'Célérité, longueur d’onde λ = c·T et franges d’interférences',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir une onde mécanique progressive et distinguer transversale/longitudinale',
      'Relier célérité c, période T, fréquence N et longueur d’onde λ = c·T = c/N',
      'Établir les conditions d’interférences constructives et destructives à la surface de l’eau'
    ],
    memo: ['Une onde transporte de l’énergie sans transport de matière. Double périodicité : temporelle T (et N = 1/T) et spatiale λ = c·T. Deux sources synchrones et cohérentes donnent des franges constructives si Δd = kλ et destructives si Δd = (k + 1/2)λ.'],
    sections: [
      {
        title: '1. Grandeurs caractéristiques d’une onde périodique',
        paragraphs: ['Une perturbation se propage avec une célérité c = d / Δt. Dans une onde transversale (corde, surface de l’eau), la déformation est perpendiculaire à la direction de propagation ; dans une onde longitudinale (son, ressort), elle lui est parallèle. La longueur d’onde λ est la plus petite distance séparant deux points vibrant en phase : λ = c·T = c / N.'],
        table: {
          headers: ['Différence de marche δ = |d₂ - d₁|', 'État vibratoire en M', 'Amplitude résultante'],
          rows: [
            ['δ = k · λ  (k ∈ ℕ)', 'Sources en phase → interférences constructives', 'Maximale (2a) : crête + crête'],
            ['δ = (k + 1/2) · λ', 'Sources en opposition de phase → interférences destructives', 'Nulle (0) : repos permanent (ligne nodale)']
          ]
        }
      },
      {
        title: '2. Interférences mécaniques à la surface de l’eau',
        paragraphs: ['Dans une cuve à ondes, deux pointes vibrant en phase à la même fréquence N (sources cohérentes) émettent des ondes circulaires qui se superposent : on observe un réseau fixe d’hyperboles de vibration maximale et d’hyperboles de repos (lignes nodales).'],
        callouts: [{
          type: 'tip',
          title: 'Stroboscopie',
          body: 'Pour observer au ralenti ou immobiliser une onde de fréquence N avec un stroboscope de fréquence N_e : immobilité apparente si N = k · N_e.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Une onde sur une cuve à ondes a une fréquence N = 25 Hz et une longueur d’onde λ = 1,2 cm. Calculez sa célérité c.',
        solution: 'c = λ · N = 0,012 × 25 = 0,30 m/s.'
      },
      {
        title: 'Exercice',
        statement: 'Deux sources cohérentes en phase (λ = 2 cm) se superposent en un point M situé à d₁ = 9 cm et d₂ = 14 cm. L’interférence est-elle constructive ou destructive ?',
        solution: 'δ = |14 - 9| = 5 cm = 2,5 × λ = (2 + 1/2)λ : interférence destructive (point M immobile).'
      },
      {
        title: 'Exercice',
        statement: 'Citez une onde mécanique longitudinale et une onde mécanique transversale.',
        solution: 'Longitudinale : onde sonore dans l’air ; transversale : onde le long d’une corde tendue.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle relation lie célérité c, longueur d’onde λ et fréquence N ?',
        options: ['λ = c · N', 'c = λ · N', 'N = c · λ', 'c = λ / N'],
        correctIndex: 1,
        explanation: 'λ = c·T = c/N ⇒ c = λ·N.'
      },
      {
        title: 'Exercice',
        statement: 'Une onde mécanique transporte :',
        options: ['De la matière uniquement', 'De l’énergie sans transport net de matière', 'Des électrons uniquement', 'Aucun signal'],
        correctIndex: 1,
        explanation: 'Chaque point du milieu oscille autour de sa position d’équilibre.'
      },
      {
        title: 'Exercice',
        statement: 'Avec deux sources synchrones en phase, un point M où |d₂ - d₁| = 3λ est le siège :',
        options: [
          'D’une interférence constructive (amplitude maximale)',
          'D’une interférence destructive (repos)',
          'D’une absorption totale',
          'D’un changement de fréquence'
        ],
        correctIndex: 0,
        explanation: 'Différence de marche égale à un nombre entier k = 3 de longueurs d’onde.'
      },
      {
        title: 'Exercice',
        statement: 'Les ondes sonores dans l’air sont des ondes :',
        options: ['Transversales', 'Longitudinales', 'Électromagnétiques', 'Stationnaires dans le vide'],
        correctIndex: 1,
        explanation: 'Les tranches d’air se compriment et se dilatent parallèlement à la propagation (et le son ne se propage pas dans le vide).'
      }
    ],
    lexicon: [
      { term: 'Longueur d’onde λ', definition: 'Distance parcourue par l’onde pendant une période T (distance entre deux crêtes consécutives).' },
      { term: 'Sources cohérentes', definition: 'Sources de même fréquence présentant un déphasage constant dans le temps.' }
    ]
  },
  {
    id: '1ere-pc-12-lentilles-minces',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 12,
    title: 'Les lentilles minces : images et conjugaison',
    subtitle: 'Lentilles convergentes/divergentes, construction géométrique et Descartes',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer lentille convergente (f’ > 0) et divergente (f’ < 0) et calculer la vergence C = 1/f’',
      'Construire graphiquement l’image A’B’ d’un objet AB grâce aux 3 rayons particuliers',
      'Appliquer la formule de conjugaison de Descartes et la formule du grandissement'
    ],
    memo: ['Formule de Descartes (en mesures algébriques) : 1/OA’ - 1/OA = 1/OF’ = C (vergence en dioptries δ, f’ en m). Grandissement : γ = A’B’/AB = OA’/OA.'],
    sections: [
      {
        title: '1. Rayons particuliers et construction d’images',
        paragraphs: ['Trois rayons suffisent pour localiser l’image B’ d’un point objet B : 1) le rayon passant par le centre optique O n’est pas dévié ; 2) le rayon incident parallèle à l’axe optique émerge en passant par le foyer image F’ (ou semble venir de F’ si divergente) ; 3) le rayon passant par (ou dirigé vers) le foyer objet F émerge parallèlement à l’axe.'],
        table: {
          headers: ['Position de l’objet (lentille convergente, f’ > 0)', 'Nature et sens de l’image A’B’', 'Application'],
          rows: [
            ['À l’infini (OA → -∞)', 'Image réelle ponctuelle dans le plan focal image (OA’ = f’)', 'Télescope, appareil photo à l’infini'],
            ['Avant F (OA < -f’)', 'Image réelle, renversée (sur écran)', 'Projecteur (si -2f’ < OA < -f’, agrandie) ; œil/photo (OA < -2f’, rétrécie)'],
            ['Entre F et O (-f’ < OA < 0)', 'Image virtuelle, droite et agrandie', 'Loupe']
          ]
        }
      },
      {
        title: '2. Relations algébriques de Descartes',
        paragraphs: ['En orientant l’axe dans le sens de la lumière (de gauche à droite), un objet réel devant la lentille a OA < 0. Une image réelle après la lentille a OA’ > 0 ; une image virtuelle (avant la lentille) a OA’ < 0. Si γ < 0, l’image est renversée ; si γ > 0, elle est droite.'],
        callouts: [{
          type: 'warning',
          title: 'Unités de la vergence',
          body: 'Pour calculer C = 1 / f’ en dioptries (δ), convertissez IMPÉRATIVEMENT la distance focale f’ en mètres !'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Une lentille convergente a une vergence C = +5 δ. Calculez sa distance focale f’ en cm.',
        solution: 'f’ = 1 / C = 1 / 5 = 0,20 m = 20 cm.'
      },
      {
        title: 'Exercice',
        statement: 'On place un objet AB = 2 cm à 30 cm devant cette lentille (OA = -30 cm, f’ = +20 cm). Calculez la position OA’ et la taille A’B’ de l’image.',
        solution: '1/OA’ = 1/f’ + 1/OA = 1/20 - 1/30 = 1/60 ⇒ OA’ = +60 cm (image réelle). γ = OA’/OA = 60/(-30) = -2 ⇒ A’B’ = -4 cm (renversée, 2× plus grande).'
      },
      {
        title: 'Exercice',
        statement: 'Que donne l’association accolée d’une lentille convergente C₁ = +4 δ et d’une divergente C₂ = -1,5 δ ?',
        solution: 'Théorème des vergences : C = C₁ + C₂ = +4 - 1,5 = +2,5 δ (ensemble convergent, f’ = 40 cm).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Un rayon lumineux passant par le centre optique O d’une lentille mince :',
        options: [
          'Est réfléchi en arrière',
          'Émerge sans être dévié',
          'Passe toujours par F’',
          'Devient parallèle à l’axe'
        ],
        correctIndex: 1,
        explanation: 'Le centre optique O est un point de déviation nulle.'
      },
      {
        title: 'Exercice',
        statement: 'Une lentille de vergence C = -4 δ est :',
        options: [
          'Convergente de focale 25 cm',
          'Divergente de distance focale f’ = -25 cm',
          'Convergente de focale 4 m',
          'Divergente de focale -4 m'
        ],
        correctIndex: 1,
        explanation: 'C < 0 ⇒ divergente ; f’ = 1/(-4) = -0,25 m = -25 cm.'
      },
      {
        title: 'Exercice',
        statement: 'Pour utiliser une lentille convergente comme loupe, l’objet doit être placé :',
        options: [
          'Au-delà de 2F',
          'Entre le foyer objet F et le centre optique O',
          'Au foyer image F’',
          'À l’infini'
        ],
        correctIndex: 1,
        explanation: 'L’image obtenue est alors virtuelle, droite et agrandie.'
      },
      {
        title: 'Exercice',
        statement: 'Dans la formule de Descartes, un grandissement γ = -0,5 signifie que l’image est :',
        options: [
          'Droite et 2 fois plus grande',
          'Renversée et 2 fois plus petite que l’objet',
          'Virtuelle',
          'À l’infini'
        ],
        correctIndex: 1,
        explanation: 'γ < 0 ⇒ renversée ; |γ| = 0,5 < 1 ⇒ rétrécie de moitié.'
      }
    ],
    lexicon: [
      { term: 'Vergence (C)', definition: 'Inverse de la distance focale image (C = 1/f’), exprimée en dioptries (δ).' },
      { term: 'Image virtuelle', definition: 'Image qui ne peut pas être recueillie sur un écran mais est visible à travers la lentille (OA’ < 0).' }
    ]
  }
];
