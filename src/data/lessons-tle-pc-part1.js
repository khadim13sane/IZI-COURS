export const LESSONS_TLE_PC_PART1 = [
  {
    id: 'tle-pc-01-cinematique-point',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Cinématique du point',
    subtitle: 'Vecteurs position, vitesse, accélération et mouvements particuliers',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Exprimer les vecteurs position, vitesse et accélération dans un repère cartésien et dans le repère de Frenet',
      'Établir les équations horaires des mouvements rectiligne uniforme, rectiligne uniformément varié et circulaire uniforme',
      'Déterminer l’équation de la trajectoire à partir des équations horaires'
    ],
    memo: [
      'Vecteur vitesse : v = d(OM)/dt ; vecteur accélération : a = dv/dt = d2(OM)/dt2.',
      'Dans le repère de Frenet : a = at*u_t + an*u_n avec at = dv/dt et an = v2/R.',
      'Mouvement rectiligne uniformément varié (MRUV) : a = cte, v(t) = a*t + v0, x(t) = (1/2)*a*t2 + v0*t + x0.',
      'Relation indépendante du temps (MRUV) : v2 - v0^2 = 2*a*(x - x0).',
      'Mouvement circulaire uniforme : v = R*omega, an = v2/R = R*omega2, période T = 2*pi/omega.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-01-vecteurs',
        title: '1. Repérage, vecteur vitesse et vecteur accélération',
        paragraphs: [
          'L’étude cinématique d’un mobile (par exemple le TER Dakar-Diamniadio ou une pirogue quittant Soumbédioune) consiste à décrire son mouvement sans s’intéresser aux causes qui le produisent. On choisit un référentiel muni d’un repère d’espace (O, i, j, k) et d’une horloge mesurant le temps t.',
          'Le vecteur position est OM = x(t)i + y(t)j + z(t)k. Le vecteur vitesse instantanée est la dérivée temporelle du vecteur position : v = d(OM)/dt. Il est toujours tangent à la trajectoire et orienté dans le sens du mouvement.',
          'Le vecteur accélération instantanée est la dérivée temporelle du vecteur vitesse : a = dv/dt = d2(OM)/dt2. Dans la base de Frenet (u_t, u_n), où u_t est tangent à la trajectoire et u_n dirigé vers le centre de courbure, on écrit a = (dv/dt)u_t + (v2/R)u_n.'
        ],
        table: {
          headers: ['Grandeur', 'Repère cartésien', 'Repère de Frenet (plan)'],
          rows: [
            ['Position', 'OM = x i + y j + z k', 'Abscisse curviligne s(t)'],
            ['Vitesse', 'v = vx i + vy j + vz k', 'v = v u_t avec v = ds/dt'],
            ['Accélération', 'a = ax i + ay j + az k', 'a = (dv/dt) u_t + (v2/R) u_n']
          ]
        }
      },
      {
        id: 'sec-tle-pc-01-mouvements',
        title: '2. Mouvements rectilignes et circulaires particuliers',
        paragraphs: [
          'Un mouvement rectiligne est uniforme (MRU) si son vecteur vitesse est constant (a = 0). L’équation horaire s’écrit x(t) = v*t + x0.',
          'Un mouvement rectiligne est uniformément varié (MRUV) si son accélération a est constante et non nulle. Par intégrations successives, on obtient v(t) = a*t + v0 et x(t) = (1/2)*a*t2 + v0*t + x0. En éliminant le temps t, on obtient v2 - v0^2 = 2*a*(x - x0). Le mouvement est accéléré si a*v > 0 et retardé (décéléré) si a*v < 0.',
          'Dans un mouvement circulaire uniforme de rayon R, la norme de la vitesse v est constante : at = 0. L’accélération est purement centripète : a = an = (v2/R) u_n = R*omega2 u_n, où omega = d(theta)/dt est la vitesse angulaire en rad/s.'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'Lien entre équations horaires et trajectoire',
            body: 'Pour obtenir l’équation cartésienne y = f(x) de la trajectoire, on exprime le temps t en fonction de x à partir de x(t) et on le remplace dans y(t).'
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-01-1',
        title: 'Exercice 1 : Freinage d’un bus sur l’autoroute à péage',
        statement: 'Un bus roule à 90 km/h sur l’autoroute Dakar-Diamniadio. Le conducteur freine uniformément et s’arrête après avoir parcouru 125 m. Calculer la décélération du bus et la durée du freinage.',
        solution: 'v0 = 90 km/h = 25 m/s ; vf = 0 m/s ; d = 125 m.\nAvec vf^2 - v0^2 = 2*a*d : 0 - 25^2 = 2*a*125 => a = -625 / 250 = -2,5 m/s2.\nDurée : vf = a*t + v0 => 0 = -2,5*t + 25 => t = 10 s.'
      },
      {
        id: 'ex-tle-pc-01-2',
        title: 'Exercice 2 : Vecteur accélération dans un repère',
        statement: 'Les équations horaires d’un mobile sont x(t) = 2*t et y(t) = -5*t2 + 4*t (unités SI). Déterminer l’équation de la trajectoire et la norme de l’accélération.',
        solution: 't = x/2 => y = -5*(x/2)^2 + 4*(x/2) = -1,25*x2 + 2*x (trajectoire parabolique).\nvx = 2 ; vy = -10*t + 4.\nax = 0 ; ay = -10 m/s2. Donc ||a|| = 10 m/s2.'
      }
    ],
    quiz: [
      {
        question: 'Dans un mouvement circulaire uniforme de rayon R et de vitesse v, l’accélération vaut :',
        options: ['v2 / R', 'v / R', '0', 'R / v2'],
        correctIndex: 0,
        explanation: 'La vitesse étant constante en norme, at = dv/dt = 0 et a = an = v2/R.'
      },
      {
        question: 'Un mouvement rectiligne est retardé lorsque :',
        options: ['a > 0', 'a*v < 0', 'v < 0', 'a = 0'],
        correctIndex: 1,
        explanation: 'Le produit scalaire a.v < 0 indique que l’accélération s’oppose à la vitesse.'
      },
      {
        question: 'Si x(t) = 3*t2 + 2*t + 1 (SI), l’accélération ax vaut :',
        options: ['3 m/s2', '6 m/s2', '2 m/s2', '1 m/s2'],
        correctIndex: 1,
        explanation: 'vx(t) = 6*t + 2, puis ax = dvx/dt = 6 m/s2.'
      }
    ],
    lexicon: [
      { term: 'Référentiel', definition: 'Solide de référence par rapport auquel on décrit le mouvement d’un point matériel.' },
      { term: 'Repère de Frenet', definition: 'Repère local mobile lié au point matériel, composé d’un vecteur unitaire tangent u_t et d’un vecteur normal u_n.' }
    ]
  },
  {
    id: 'tle-pc-02-bases-dynamique',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Bases de la dynamique : lois de Newton',
    subtitle: 'Référentiel galiléen, principe d’inertie, théorème du centre d’inertie et théorème de l’énergie cinétique',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Énoncer les trois lois de Newton et identifier le domaine de validité d’un référentiel galiléen',
      'Appliquer le théorème du centre d’inertie (TCI) pour trouver l’accélération ou une force inconnue',
      'Utiliser le théorème de l’énergie cinétique (TEC) dans un problème mécanique'
    ],
    memo: [
      '1re loi (inertie) : dans un référentiel galiléen, si somme(F_ext) = 0, alors v_G = vecteur constant.',
      '2e loi (TCI) : dans un référentiel galiléen, somme(F_ext) = m * a_G = dp/dt.',
      '3e loi (actions réciproques) : F(A/B) = - F(B/A).',
      'Théorème de l’énergie cinétique (TEC) : Delta Ec = Ec_f - Ec_i = somme des travaux W(F_ext).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-02-newton',
        title: '1. Les trois lois de Newton',
        paragraphs: [
          'Un référentiel est dit galiléen lorsque le principe d’inertie y est vérifié. Le référentiel de Copernic (héliocentrique) est considéré comme galiléen ; le référentiel géocentrique l’est sur des durées courtes devant l’année, et le référentiel terrestre (lié au sol de Dakar ou de Saint-Louis) l’est pour les expériences courantes de courte durée.',
          'Première loi (principe d’inertie) : tout corps persévère dans son état de repos ou de mouvement rectiligne uniforme si les forces qui s’exercent sur lui se compensent : somme(F_ext) = 0 <=> v_G = cte.',
          'Deuxième loi (Théorème du Centre d’Inertie, TCI) : dans un référentiel galiléen, la somme vectorielle des forces extérieures appliquées à un solide est égale au produit de sa masse par le vecteur accélération de son centre d’inertie G : somme(F_ext) = m * a_G.',
          'Troisième loi (principe des actions réciproques) : lorsque deux corps A et B interagissent, la force exercée par A sur B est opposée à celle exercée par B sur A : F(A/B) = -F(B/A).'
        ]
      },
      {
        id: 'sec-tle-pc-02-methode',
        title: '2. Méthode de résolution et théorème de l’énergie cinétique',
        paragraphs: [
          'Pour résoudre un problème de dynamique avec le TCI, on suit systématiquement quatre étapes : 1) préciser le système étudié ; 2) choisir le référentiel supposé galiléen et un repère ; 3) faire le bilan des forces extérieures et les représenter ; 4) écrire somme(F_ext) = m*a_G puis projeter sur les axes du repère.',
          'Lorsque la question porte sur une vitesse en fonction d’une distance ou d’un travail de force, le théorème de l’énergie cinétique (TEC) est souvent plus rapide : Delta Ec = (1/2)m*vf^2 - (1/2)m*vi^2 = somme W(F_ext).'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Travail des forces usuelles',
            body: 'Le travail du poids vaut W(P) = m*g*(zA - zB). Le travail de la réaction normale R_N d’un support est toujours nul car R_N est perpendiculaire au déplacement. Le travail d’une force de frottement constante f opposé au déplacement vaut W(f) = -f*AB.'
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-02-1',
        title: 'Exercice 1 : Démarrage d’un véhicule',
        statement: 'Une voiture de masse m = 1 200 kg démarre sur une route horizontale. La force motrice constante vaut F = 3 600 N et les frottements sont équivalents à une force f = 600 N opposée au mouvement. Calculer l’accélération et la vitesse atteinte après 50 m.',
        solution: 'Bilan : Poids P, Réaction R_N, Force motrice F, Frottements f.\nProjection sur l’axe horizontal Ox dans le sens du mouvement : F - f = m*a => a = (3600 - 600)/1200 = 2,5 m/s2.\nPar le TEC (ou MRUV) : (1/2)m*v2 = (F - f)*d => v = racine(2*a*d) = racine(2*2,5*50) = racine(250) = 15,8 m/s.'
      }
    ],
    quiz: [
      {
        question: 'Dans le référentiel terrestre supposé galiléen, un solide soumis à des forces dont la somme est nulle peut avoir :',
        options: ['Un mouvement circulaire uniforme', 'Un mouvement rectiligne uniforme', 'Une accélération constante non nulle', 'Un mouvement parabolique'],
        correctIndex: 1,
        explanation: 'D’après le principe d’inertie, v_G est constant en direction, sens et norme : le solide est au repos ou en MRU.'
      },
      {
        question: 'L’unité SI de la quantité de mouvement p = m*v est :',
        options: ['N.s (ou kg.m.s-1)', 'J.s', 'N/m', 'kg.m2.s-2'],
        correctIndex: 0,
        explanation: 'm en kg et v en m/s donnent kg.m/s, équivalent à N.s.'
      }
    ],
    lexicon: [
      { term: 'Centre d’inertie (G)', definition: 'Point du solide dont le mouvement traduit le mouvement d’ensemble (identique au centre de gravité dans un champ de pesanteur uniforme).' },
      { term: 'Référentiel galiléen', definition: 'Référentiel dans lequel le principe d’inertie est vérifié.' }
    ]
  },
  {
    id: 'tle-pc-03-applications-dynamique',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Applications des bases de la dynamique',
    subtitle: 'Plan incliné, chute parabolique d’un projectile, pendule simple et virage relevé',
    duration: '55 min',
    difficulty: 'Difficile',
    objectives: [
      'Déterminer l’accélération et la réaction du support sur un plan incliné avec ou sans frottements',
      'Établir les équations horaires, l’équation de la trajectoire, la flèche et la portée d’un projectile',
      'Étudier la tension du fil d’un pendule simple ou conique'
    ],
    memo: [
      'Plan incliné d’angle alpha sans frottement : a = g*sin(alpha) et R = m*g*cos(alpha).',
      'Projectile lancé avec v0 faisant un angle alpha avec l’horizontale : ax = 0, ay = -g.',
      'Trajectoire du projectile : y = -[g / (2*v0^2*cos2(alpha))]*x2 + x*tan(alpha) + y0.',
      'Flèche (sommet, vy = 0) : y_max = (v0^2*sin2(alpha))/(2g) + y0 ; Portée horizontale (y0 = 0) : x_P = (v0^2*sin(2*alpha))/g.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-03-plan',
        title: '1. Mouvement sur un plan incliné',
        paragraphs: [
          'Un solide de masse m glisse sans frottement le long d’un plan incliné d’un angle alpha par rapport à l’horizontale. En choisissant l’axe Ox parallèle à la pente et dirigé vers le bas, et Oy perpendiculaire au plan vers le haut, le TCI donne P + R = m*a.',
          'La projection sur Ox donne m*g*sin(alpha) = m*a => a = g*sin(alpha). La projection sur Oy donne -m*g*cos(alpha) + R = 0 => R = m*g*cos(alpha).',
          'En présence d’une force de frottement constante f parallèle au plan et opposée au mouvement, on a m*g*sin(alpha) - f = m*a, soit a = g*sin(alpha) - f/m. La réaction totale R fait un angle phi avec la normale tel que tan(phi) = f/R_N (coefficient de frottement).'
        ]
      },
      {
        id: 'sec-tle-pc-03-projectile',
        title: '2. Mouvement d’un projectile dans le champ de pesanteur uniforme',
        paragraphs: [
          'Lorsqu’un projectile (un ballon de football tiré au stade Abdoulaye Wade) est lancé depuis l’origine O avec une vitesse v0 faisant un angle alpha avec l’horizontale, et qu’on néglige l’action de l’air, la seule force agissante est le poids P = m*g.',
          'Le TCI donne a = g. Dans le repère (O, i, j) avec j vertical ascendant : ax = 0 et ay = -g. Par intégration avec x(0) = 0, y(0) = 0, vx(0) = v0*cos(alpha), vy(0) = v0*sin(alpha), on obtient : x(t) = (v0*cos(alpha))*t et y(t) = -(1/2)*g*t2 + (v0*sin(alpha))*t.',
          'En remplaçant t = x/(v0*cos(alpha)) dans y(t), on trouve une parabole : y(x) = -[g / (2*v0^2*cos2(alpha))]*x2 + x*tan(alpha). La portée horizontale (retour à y = 0) est maximale pour alpha = 45 degrés.'
        ],
        table: {
          headers: ['Point caractéristique', 'Condition mathématique', 'Expression (y0 = 0)'],
          rows: [
            ['Sommet S (flèche)', 'vy(ts) = 0', 'ts = v0*sin(alpha)/g ; ys = v0^2*sin2(alpha)/(2g)'],
            ['Impact P (portée)', 'y(tp) = 0 (tp > 0)', 'tp = 2*v0*sin(alpha)/g ; xp = v0^2*sin(2*alpha)/g']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-03-1',
        title: 'Exercice 1 : Tir d’un projectile',
        statement: 'Une balle est lancée depuis le sol avec v0 = 20 m/s sous un angle alpha = 30 degrés. On prend g = 10 m/s2. Calculer la hauteur maximale atteinte et la portée horizontale.',
        solution: 'Flèche : ys = (20^2 * sin2(30)) / (2*10) = (400 * 0,25) / 20 = 5 m.\nPortée : xp = (20^2 * sin(60)) / 10 = 40 * 0,866 = 34,64 m.'
      },
      {
        id: 'ex-tle-pc-03-2',
        title: 'Exercice 2 : Glissement sur un plan incliné',
        statement: 'Un colis de 10 kg glisse sur une rampe inclinée de 30 degrés avec une force de frottement f = 15 N. Calculer son accélération (g = 10 m/s2).',
        solution: 'a = g*sin(30) - f/m = 10*0,5 - 15/10 = 5 - 1,5 = 3,5 m/s2.'
      }
    ],
    quiz: [
      {
        question: 'Pour une vitesse initiale v0 donnée (y0 = 0), la portée horizontale d’un projectile est maximale pour un angle de tir égal à :',
        options: ['30 degrés', '45 degrés', '60 degrés', '90 degrés'],
        correctIndex: 1,
        explanation: 'xp = v0^2*sin(2*alpha)/g est maximal quand sin(2*alpha) = 1, soit 2*alpha = 90 degrés => alpha = 45 degrés.'
      },
      {
        question: 'Au sommet de la trajectoire d’un projectile, le vecteur vitesse :',
        options: ['Est nul', 'Est purement horizontal', 'Est purement vertical', 'Change de sens'],
        correctIndex: 1,
        explanation: 'Au sommet, vy = 0 mais vx = v0*cos(alpha) reste constant.'
      }
    ],
    lexicon: [
      { term: 'Portée', definition: 'Distance horizontale parcourue par un projectile entre son point de lancement et son point de chute à la même altitude.' },
      { term: 'Flèche', definition: 'Altitude maximale atteinte par le projectile au sommet de sa trajectoire parabolique.' }
    ]
  },
  {
    id: 'tle-pc-04-gravitation',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Gravitation universelle et satellites',
    subtitle: 'Loi de Newton, champ de gravitation, mouvement circulaire des satellites et lois de Kepler',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Exprimer la force d’interaction gravitationnelle et le vecteur champ de gravitation',
      'Montrer que le mouvement circulaire d’un satellite est uniforme et calculer sa vitesse et sa période',
      'Appliquer les trois lois de Kepler et définir un satellite géostationnaire'
    ],
    memo: [
      'Force gravitationnelle : F = G * (mA*mB) / r2 avec G = 6,67*10^-11 N.m2.kg^-2.',
      'Champ gravitationnel créé par un astre M à la distance r = R + h : g(h) = G*M / (R + h)^2.',
      'Satellite en orbite circulaire de rayon r = R + h : v = racine(G*M / r) et T = 2*pi*racine(r3 / (G*M)).',
      '3e loi de Kepler : T2 / r3 = 4*pi2 / (G*M) = constante indépendante de la masse du satellite.',
      'Satellite géostationnaire : orbite circulaire dans le plan équatorial, sens direct, période T = 24 h (86 164 s).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-04-loi',
        title: '1. Interaction gravitationnelle et champ de gravitation',
        paragraphs: [
          'Deux corps ponctuels ou à symétrie sphérique de masses mA et mB, distants de r, s’attirent mutuellement avec une force F = G * (mA*mB) / r2, où G = 6,67*10^-11 SI est la constante de gravitation universelle.',
          'Un astre de masse M et de rayon R crée en tout point extérieur situé à l’altitude h (distance r = R + h du centre) un champ de gravitation g(h) dirigé vers le centre de l’astre : g(h) = G*M / (R + h)^2. À la surface (h = 0), g0 = G*M / R2, d’où la relation très utile : g(h) = g0 * [R / (R + h)]^2.'
        ]
      },
      {
        id: 'sec-tle-pc-04-satellites',
        title: '2. Mouvement des satellites et lois de Kepler',
        paragraphs: [
          'Un satellite de masse m en orbite circulaire à la distance r du centre de la Terre (masse M_T) n’est soumis qu’à la force gravitationnelle F = m*g(h) dirigée vers le centre de la Terre.',
          'Dans le repère de Frenet, F = m*a donne at = dv/dt = 0 (le mouvement est donc uniforme) et an = v2/r = G*M_T/r2. On en déduit la vitesse orbitale v = racine(G*M_T/r) et la période de révolution T = 2*pi*r/v = 2*pi*racine(r3/(G*M_T)).',
          'Les trois lois de Kepler généralisent ce résultat : 1) les orbites des planètes sont des ellipses dont le Soleil occupe un foyer ; 2) la loi des aires ; 3) le rapport T2/a3 = 4*pi2/(G*M_astre) est constant pour tous les satellites d’un même astre.'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'Satellite géostationnaire',
            body: 'Un satellite géostationnaire paraît fixe pour un observateur terrestre (utilisé pour les télécommunications et la météo, comme les images couvrant l’Afrique de l’Ouest). Il évolue dans le plan de l’équateur, dans le sens de rotation de la Terre, à une altitude h voisine de 35 800 km.'
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-04-1',
        title: 'Exercice 1 : Satellite en orbite basse',
        statement: 'Un satellite d’observation tourne autour de la Terre à l’altitude h = 600 km. Données : R_T = 6 400 km, g0 = 9,8 m/s2. Calculer sa vitesse orbitale et sa période.',
        solution: 'r = R_T + h = 7 000 km = 7*10^6 m.\nG*M_T = g0 * R_T^2 = 9,8 * (6,4*10^6)^2 = 4,014*10^14 SI.\nv = racine(G*M_T / r) = racine(4,014*10^14 / 7*10^6) = 7 572 m/s (environ 7,57 km/s).\nT = 2*pi*r / v = 2*pi*7*10^6 / 7572 = 5 808 s (environ 1 h 37 min).'
      }
    ],
    quiz: [
      {
        question: 'La vitesse d’un satellite sur une orbite circulaire dépend :',
        options: ['De la masse du satellite uniquement', 'Du rayon de l’orbite et de la masse de l’astre attracteur', 'De la forme du satellite', 'De sa masse et de son rayon'],
        correctIndex: 1,
        explanation: 'v = racine(G*M_astre/r) est totalement indépendante de la masse m du satellite.'
      },
      {
        question: 'L’altitude d’un satellite géostationnaire est d’environ :',
        options: ['400 km', '3 600 km', '35 800 km', '384 000 km'],
        correctIndex: 2,
        explanation: 'Pour T = 86 164 s, r = 42 200 km donc h = r - R_T = 35 800 km.'
      }
    ],
    lexicon: [
      { term: 'Satellite géostationnaire', definition: 'Satellite artificiel immobile par rapport à la Terre, situé à la verticale d’un point de l’équateur.' },
      { term: 'Période de révolution', definition: 'Durée mise par un satellite ou une planète pour effectuer un tour complet sur son orbite.' }
    ]
  },
  {
    id: 'tle-pc-05-champs-magnetiques',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Généralités sur les champs magnétiques',
    subtitle: 'Sources de champ magnétique, spectre, superposition et champ d’un solénoïde',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Identifier les caractéristiques du vecteur champ magnétique B (direction, sens, valeur en tesla)',
      'Déterminer le sens de B par la règle de la main droite ou du bonhomme d’Ampère',
      'Calculer le champ magnétique à l’intérieur d’un solénoïde long'
    ],
    memo: [
      'L’unité SI du champ magnétique B est le tesla (T).',
      'Une aiguille aimantée placée en un point s’oriente du pôle Sud vers le pôle Nord dans le sens de B.',
      'Champ résultant : principe de superposition B = B1 + B2 (somme vectorielle).',
      'Solénoïde long (N spires, longueur L, n = N/L spires/m) : B = mu0 * (N/L) * I avec mu0 = 4*pi*10^-7 SI.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-05-caracteristiques',
        title: '1. Vecteur champ magnétique et spectre',
        paragraphs: [
          'Un espace est le siège d’un champ magnétique lorsqu’une aiguille aimantée y subit une action qui l’oriente dans une direction privilégiée. Cette propriété est due soit à un aimant permanent, soit à un courant électrique, soit à la Terre elle-même (champ magnétique terrestre de l’ordre de 4*10^-5 T).',
          'En tout point M, le champ magnétique est modélisé par un vecteur B dont la direction et le sens sont donnés par le vecteur SN d’une petite aiguille aimantée placée en M. Sa norme se mesure avec un teslamètre en teslas (T).',
          'Les lignes de champ magnétique sont des courbes tangentes au vecteur B en chacun de leurs points et orientées dans le sens de B. Lorsque les lignes de champ sont parallèles et équidistantes, le champ est uniforme.'
        ]
      },
      {
        id: 'sec-tle-pc-05-solenoide',
        title: '2. Champ magnétique créé par les courants',
        paragraphs: [
          'Un courant électrique crée un champ magnétique dont le sens est donné par la règle de la main droite : les doigts s’enroulant dans le sens du courant, le pouce tendu indique le sens de B (ou face Nord d’une bobine).',
          'À l’intérieur d’un solénoïde long (longueur L >> rayon R) comportant N spires parcourues par un courant d’intensité I, le champ magnétique est uniforme et parallèle à l’axe du solénoïde. Sa norme vaut : B = mu0 * (N/L) * I = mu0 * n * I, où mu0 = 4*pi*10^-7 T.m.A^-1 est la perméabilité magnétique du vide.'
        ],
        table: {
          headers: ['Dispositif', 'Formule de la norme de B', 'Uniformité'],
          rows: [
            ['Fil rectiligne infini (distance d)', 'B = (mu0 * I) / (2 * pi * d)', 'Non uniforme (décroît en 1/d)'],
            ['Bobine plate (N spires, rayon R, centre)', 'B = (mu0 * N * I) / (2 * R)', 'Au centre seulement'],
            ['Solénoïde long (N spires, longueur L)', 'B = mu0 * (N / L) * I', 'Uniforme au centre']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-05-1',
        title: 'Exercice 1 : Calcul dans un solénoïde',
        statement: 'Un solénoïde de longueur L = 50 cm comporte N = 1 000 spires. Il est parcouru par un courant I = 2 A. Calculer la valeur du champ magnétique en son centre.',
        solution: 'n = N / L = 1000 / 0,5 = 2 000 spires/m.\nB = mu0 * n * I = 4*pi*10^-7 * 2000 * 2 = 5,03*10^-3 T = 5,03 mT.'
      }
    ],
    quiz: [
      {
        question: 'L’unité du champ magnétique dans le Système International est :',
        options: ['Le weber', 'Le tesla', 'L’ampère', 'Le henry'],
        correctIndex: 1,
        explanation: 'Le champ magnétique B s’exprime en teslas (T).'
      },
      {
        question: 'Si on double à la fois le nombre de spires N et la longueur L d’un solénoïde à courant I constant, le champ B :',
        options: ['Est doublé', 'Est divisé par deux', 'Reste inchangé', 'Est quadruplé'],
        correctIndex: 2,
        explanation: 'n = N/L reste constant, donc B = mu0*n*I reste inchangé.'
      }
    ],
    lexicon: [
      { term: 'Solénoïde', definition: 'Enroulement cylindrique de fil conducteur dont la longueur est grande devant le rayon des spires.' },
      { term: 'Teslamètre', definition: 'Appareil utilisant une sonde à effet Hall pour mesurer l’intensité d’un champ magnétique.' }
    ]
  },
  {
    id: 'tle-pc-06-force-lorentz',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Mouvement d’une particule chargée dans B uniforme',
    subtitle: 'Force de Lorentz, mouvement circulaire uniforme, déflexion magnétique et spectrographe de masse',
    duration: '55 min',
    difficulty: 'Difficile',
    objectives: [
      'Exprimer la force magnétique de Lorentz F = q * (v ^ B) et déterminer son sens',
      'Démontrer que le mouvement d’une particule pénétrant orthogonalement à B est circulaire uniforme',
      'Expliquer le principe du spectrographe de masse et du cyclotron'
    ],
    memo: [
      'Force de Lorentz magnétique : F = q * (v vectoriel B). Sa norme est F = |q|*v*B*sin(v, B).',
      'La puissance de la force magnétique est nulle (F perp v) : la vitesse v reste constante en norme.',
      'Si v0 perp B : mouvement plan circulaire uniforme de rayon R = (m * v0) / (|q| * B).',
      'Période cyclotron : T = (2*pi*m) / (|q|*B), indépendante de la vitesse v0.',
      'Déflexion magnétique sur un écran : D = (|q| * B * l * L) / (m * v0) (petits angles).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-06-lorentz',
        title: '1. Caractéristiques de la force de Lorentz',
        paragraphs: [
          'Une particule de charge q animée d’une vitesse v dans un champ magnétique B subit la force de Lorentz magnétique : F = q * (v ^ B). Cette force est perpendiculaire au plan formé par v et B.',
          'Le sens de F s’obtient avec la règle des trois doigts de la main droite (ou de la main gauche) : pouce = q*v, index = B, majeur = F. Attention : si la charge q est négative (comme un électron), q*v est de sens opposé à v.',
          'Comme F est constamment orthogonale à v, son travail élémentaire dW = F.v dt est nul. D’après le théorème de l’énergie cinétique, l’énergie cinétique et la norme de la vitesse v restent constantes.'
        ]
      },
      {
        id: 'sec-tle-pc-06-trajectoire',
        title: '2. Trajectoire circulaire uniforme et applications',
        paragraphs: [
          'Lorsque la vitesse initiale v0 est perpendiculaire à un champ magnétique uniforme B, le mouvement reste contenu dans le plan perpendiculaire à B. Dans le repère de Frenet, F = m*a donne at = dv/dt = 0 (v = v0 = cte) et an = v0^2 / R = (|q|*v0*B)/m.',
          'Le rayon de la trajectoire circulaire vaut donc R = (m*v0)/(|q|*B), et la période de révolution (période cyclotron) vaut T = (2*pi*m)/(|q|*B).',
          'Application : dans un spectrographe de masse (chambre de déviation), des ions isotopes de même charge q et de même vitesse v0 décrivent des demi-cercles de rayons R proportionnels à leur masse m, ce qui permet de les séparer et de mesurer leur masse.'
        ],
        callouts: [
          {
            type: 'attention',
            title: 'Poids négligeable',
            body: 'Pour des particules microscopiques (électrons, protons, ions), le poids m*g est négligeable devant la force magnétique (souvent 10^10 fois plus petit).'
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-06-1',
        title: 'Exercice 1 : Déviation d’un proton',
        statement: 'Un proton (m = 1,67*10^-27 kg, q = 1,6*10^-19 C) pénètre avec une vitesse v0 = 2*10^6 m/s perpendiculairement à un champ magnétique uniforme B = 0,5 T. Calculer le rayon de sa trajectoire.',
        solution: 'R = (m*v0)/(q*B) = (1,67*10^-27 * 2*10^6) / (1,6*10^-19 * 0,5) = 3,34*10^-21 / 8*10^-20 = 0,04175 m = 4,18 cm.'
      }
    ],
    quiz: [
      {
        question: 'La force magnétique de Lorentz travaillant sur une particule chargée :',
        options: ['Augmente toujours son énergie cinétique', 'Diminue son énergie cinétique', 'A un travail toujours nul', 'Dépend de la pesanteur'],
        correctIndex: 2,
        explanation: 'F est toujours perpendiculaire à v, donc P = F.v = 0 et W(F) = 0.'
      },
      {
        question: 'Dans un spectrographe de masse, deux ions de même vitesse et de même charge mais de masses m1 < m2 décrivent des cercles tels que :',
        options: ['R1 = R2', 'R1 < R2', 'R1 > R2', 'Ils vont en ligne droite'],
        correctIndex: 1,
        explanation: 'R = (m*v)/(|q|*B) est directement proportionnel à m.'
      }
    ],
    lexicon: [
      { term: 'Spectrographe de masse', definition: 'Appareil servant à séparer et identifier des ions de masses différentes à l’aide de champs électrique et magnétique.' },
      { term: 'Cyclotron', definition: 'Accélérateur circulaire de particules utilisant un champ magnétique uniforme pour courber les trajectoires et un champ électrique alternatif pour les accélérer.' }
    ]
  },
  {
    id: 'tle-pc-07-laplace',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Loi de Laplace et applications',
    subtitle: 'Force de Laplace, balance de Cotton, rail de Laplace et moteur à courant continu',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Énoncer la loi de Laplace pour un conducteur rectiligne plongé dans un champ magnétique uniforme',
      'Déterminer le sens et l’intensité de la force de Laplace',
      'Expliquer le fonctionnement du rail de Laplace, de la balance de Cotton et du haut-parleur électrodynamique'
    ],
    memo: [
      'Force de Laplace sur un conducteur rectiligne de longueur l : F = I * (l ^ B).',
      'Norme : F = I * l * B * sin(alpha), où alpha est l’angle entre le courant orienté et B.',
      'Si l est perpendiculaire à B (alpha = 90 degrés) : F = I * l * B.',
      'Le travail de la force de Laplace s’exprime par la loi de Maxwell : W = I * Delta(Phi) (flux coupé).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-07-loi',
        title: '1. Expression et caractéristiques de la force de Laplace',
        paragraphs: [
          'Un conducteur rectiligne de longueur l, parcouru par un courant d’intensité I et plongé dans un champ magnétique uniforme B, est soumis à la force électromagnétique de Laplace : F = I * (l ^ B), où le vecteur l est orienté dans le sens conventionnel du courant.',
          'Ses caractéristiques sont : point d’application au milieu de la portion de conducteur immergée dans B ; direction perpendiculaire au plan (l, B) ; sens donné par la règle de la main droite (pouce = sens de I, index = B, majeur = F) ; norme F = I * l * B * sin(alpha).',
          'La force de Laplace est la résultante macroscopique des forces de Lorentz subies par les électrons libres en mouvement dans le fil conducteur.'
        ]
      },
      {
        id: 'sec-tle-pc-07-applications',
        title: '2. Applications électromagnétiques',
        paragraphs: [
          'Rail de Laplace : une tige conductrice mobile posée sur deux rails parallèles dans un champ B vertical se déplace sous l’effet de la force F = I*l*B. Ce principe convertit l’énergie électrique en énergie mécanique.',
          'Balance de Cotton : utilisée pour mesurer précisément l’intensité B d’un champ magnétique en équilibrant le moment de la force de Laplace par celui du poids de masses marquées.',
          'Moteur à courant continu et haut-parleur : dans un moteur, les forces de Laplace créent un couple moteur qui fait tourner le rotor. Dans un haut-parleur, un courant variable parcourt une bobine placée dans l’entrefer d’un aimant, faisant vibrer la membrane.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-07-1',
        title: 'Exercice 1 : Tige sur rails de Laplace',
        statement: 'Une tige conductrice de masse m = 20 g et de longueur l = 10 cm glisse sans frottement sur deux rails horizontaux. Un champ magnétique vertical B = 0,4 T règne sur toute la longueur. On ferme le circuit et un courant I = 5 A circule. Calculer l’intensité de la force de Laplace et l’accélération initiale de la tige.',
        solution: 'F = I * l * B = 5 * 0,10 * 0,4 = 0,20 N.\nD’après le TCI : a = F / m = 0,20 / 0,020 = 10 m/s2.'
      }
    ],
    quiz: [
      {
        question: 'La force de Laplace s’exerçant sur un fil rectiligne parallèle aux lignes de champ magnétique est :',
        options: ['Maximale', 'Nulle', 'Égale à I*l*B', 'Dirigée selon le fil'],
        correctIndex: 1,
        explanation: 'Si le fil est parallèle à B, alpha = 0 ou 180 degrés, donc sin(alpha) = 0 et F = 0.'
      },
      {
        question: 'La force de Laplace permet de transformer :',
        options: ['De l’énergie mécanique en chaleur uniquement', 'De l’énergie électrique en énergie mécanique', 'De l’énergie chimique en énergie nucléaire', 'De la lumière en courant'],
        correctIndex: 1,
        explanation: 'C’est le principe de base des moteurs électriques et des actionneurs.'
      }
    ],
    lexicon: [
      { term: 'Entrefer', definition: 'Espace d’air étroit entre les pôles d’un aimant ou d’un électroaimant où règne un champ magnétique intense.' },
      { term: 'Flux coupé', definition: 'Flux magnétique balayé par un conducteur mobile lors de son déplacement dans un champ magnétique.' }
    ]
  },
  {
    id: 'tle-pc-08-induction-rl',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Induction magnétique et dipôle (R, L)',
    subtitle: 'Flux magnétique, loi de Lenz-Faraday, auto-induction et réponse d’un circuit RL à un échelon',
    duration: '55 min',
    difficulty: 'Difficile',
    objectives: [
      'Calculer le flux magnétique à travers une bobine et appliquer la loi de Faraday',
      'Déterminer le sens du courant induit grâce à la loi de Lenz',
      'Établir et résoudre l’équation différentielle d’un dipôle (R, L) lors de l’établissement et de la rupture du courant'
    ],
    memo: [
      'Flux magnétique : Phi = N * B * S * cos(theta) (en weber, Wb).',
      'Loi de Faraday : f.é.m. induite e = - d(Phi)/dt. Loi de Lenz : le courant induit s’oppose à la cause qui lui donne naissance.',
      'Auto-induction : Phi_propre = L * i ; e_L = - L * (di/dt) ; u_L = L*(di/dt) + r*i (convention récepteur).',
      'Constante de temps du dipôle RL : tau = L / R_totale.',
      'Établissement du courant : i(t) = (E/R_tot)*(1 - exp(-t/tau)) ; Rupture : i(t) = I0 * exp(-t/tau).',
      'Énergie magnétique emmagasinée dans une bobine : E_L = (1/2) * L * i2.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-08-induction',
        title: '1. Flux magnétique et phénomène d’induction',
        paragraphs: [
          'Le flux magnétique à travers un circuit plan de surface S et comportant N spires dans un champ magnétique uniforme B vaut Phi = N * B * S * cos(theta), où theta est l’angle entre B et le vecteur normal n à la surface. Il s’exprime en webers (Wb).',
          'Toute variation du flux magnétique Phi à travers un circuit fermé y fait apparaître une force électromotrice (f.é.m.) induite e = -d(Phi)/dt (loi de Faraday).',
          'D’après la loi de Lenz, le courant induit a un sens tel que ses effets (champ magnétique induit ou force de Laplace) s’opposent à la cause qui lui donne naissance (variation de flux).'
        ]
      },
      {
        id: 'sec-tle-pc-08-rl',
        title: '2. Auto-induction et étude du dipôle (R, L)',
        paragraphs: [
          'Une bobine parcourue par un courant variable i(t) crée son propre flux variable Phi = L*i, où L est l’inductance propre (en henry, H). La tension aux bornes d’une bobine idéale (r = 0) est u_L = L*(di/dt).',
          'Lorsqu’on alimente un circuit série (R, L) par un générateur de tension constante E (établissement du courant), la loi des mailles donne L*(di/dt) + R_tot*i = E. La solution est i(t) = I_p * (1 - exp(-t/tau)), avec I_p = E/R_tot et tau = L/R_tot.',
          'Lors de la coupure (ouverture de l’interrupteur), une bobine s’oppose à la baisse brutale de i(t) en créant une surtension qui peut produire une étincelle : on place une diode de roue libre en parallèle avec le dipôle (R, L) pour protéger le circuit.'
        ],
        table: {
          headers: ['Phase', 'Équation différentielle', 'Solution i(t)'],
          rows: [
            ['Établissement (source E)', 'L*(di/dt) + R_tot*i = E', 'i(t) = (E/R_tot)*(1 - exp(-t/tau))'],
            ['Rupture (en court-circuit)', 'L*(di/dt) + R_tot*i = 0', 'i(t) = I0 * exp(-t/tau)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-08-1',
        title: 'Exercice 1 : Constante de temps et énergie d’une bobine',
        statement: 'Un circuit série comporte un générateur E = 12 V, un résistor R = 100 ohms et une bobine d’inductance L = 0,5 H et de résistance interne r = 20 ohms. Calculer tau, l’intensité en régime permanent I_p et l’énergie emmagasinée.',
        solution: 'R_tot = R + r = 120 ohms.\ntau = L / R_tot = 0,5 / 120 = 4,17 ms.\nI_p = E / R_tot = 12 / 120 = 0,10 A.\nE_L = (1/2) * L * I_p^2 = 0,5 * 0,5 * (0,10)^2 = 2,5*10^-3 J = 2,5 mJ.'
      }
    ],
    quiz: [
      {
        question: 'L’inductance L d’une bobine s’exprime en :',
        options: ['Weber (Wb)', 'Henry (H)', 'Farad (F)', 'Tesla (T)'],
        correctIndex: 1,
        explanation: 'L’inductance propre L a pour unité le henry (H).'
      },
      {
        question: 'En régime permanent continu, une bobine idéale (r = 0) se comporte comme :',
        options: ['Un interrupteur ouvert', 'Un fil conducteur (u_L = 0)', 'Un condensateur', 'Une résistance infinie'],
        correctIndex: 1,
        explanation: 'En continu permanent, di/dt = 0, donc u_L = L*(di/dt) = 0.'
      }
    ],
    lexicon: [
      { term: 'Inductance (L)', definition: 'Grandeur caractérisant la capacité d’une bobine à s’opposer aux variations de l’intensité du courant.' },
      { term: 'Diode de roue libre', definition: 'Diode branchée en inverse aux bornes d’une charge inductive pour permettre au courant de décroître sans créer d’arc électrique à l’ouverture.' }
    ]
  },
  {
    id: 'tle-pc-09-dipole-rc',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Étude du dipôle (R, C)',
    subtitle: 'Condensateur, relation courant-tension, charge, décharge et énergie électrostatique',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Utiliser les relations q = C * u_C et i = dq/dt = C * (du_C/dt)',
      'Établir et résoudre l’équation différentielle de charge et de décharge d’un condensateur à travers une résistance',
      'Déterminer graphiquement ou par le calcul la constante de temps tau = R*C et l’énergie stockée'
    ],
    memo: [
      'Relation charge-tension : q = C * u_C (C en farad, F). Intensité : i = C * (du_C/dt).',
      'Constante de temps : tau = R * C (en secondes).',
      'Charge sous tension E : u_C(t) = E * (1 - exp(-t/tau)) et i(t) = (E/R) * exp(-t/tau).',
      'Décharge : u_C(t) = E * exp(-t/tau) et i(t) = -(E/R) * exp(-t/tau).',
      'À t = tau, u_C vaut 63% de E en charge et 37% de E en décharge. Le régime permanent est atteint à environ 5*tau.',
      'Énergie électrique emmagasinée : E_C = (1/2) * C * u_C^2 = (1/2) * (q2 / C).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-09-condensateur',
        title: '1. Le condensateur et ses lois',
        paragraphs: [
          'Un condensateur est formé de deux armatures conductrices séparées par un isolant (diélectrique). Lorsqu’on applique une tension u_C entre ses bornes, les armatures portent des charges opposées +q et -q telles que q = C * u_C, où C est la capacité en farads (F).',
          'En convention récepteur, l’intensité qui arrive sur l’armature positive vaut i = dq/dt = C * (du_C/dt). La tension u_C aux bornes d’un condensateur ne peut pas subir de discontinuité (elle varie de façon continue).'
        ]
      },
      {
        id: 'sec-tle-pc-09-charge-decharge',
        title: '2. Charge et décharge d’un dipôle (R, C)',
        paragraphs: [
          'Lors de la charge d’un condensateur initialement déchargé (u_C(0) = 0) à travers une résistance R sous une tension constante E, la loi des mailles s’écrit u_R + u_C = E, soit R*C*(du_C/dt) + u_C = E. La solution est u_C(t) = E*(1 - exp(-t/tau)) avec tau = R*C.',
          'Lors de la décharge dans R à partir de u_C(0) = E, l’équation est R*C*(du_C/dt) + u_C = 0, donnant u_C(t) = E*exp(-t/tau).',
          'Graphiquement, la tangente à l’origine à la courbe u_C(t) coupe l’asymptote horizontale (u_C = E en charge, u_C = 0 en décharge) à l’instant t = tau.'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'Bilan énergétique de la charge',
            body: 'Lors de la charge sous tension constante E, le générateur fournit une énergie E_g = C*E^2, mais le condensateur n’en stocke que la moitié : E_C = (1/2)*C*E^2. L’autre moitié est dissipée par effet Joule dans la résistance R.'
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-09-1',
        title: 'Exercice 1 : Détermination de tau et de C',
        statement: 'Un condensateur initialement déchargé est chargé sous E = 10 V à travers une résistance R = 2,2 kOhms. On mesure u_C(t) = 6,3 V à t = 22 ms. En déduire la constante de temps tau, la capacité C et l’énergie maximale stockée.',
        solution: 'À t = tau, u_C = 0,63 * E = 6,3 V. Donc tau = 22 ms = 0,022 s.\nC = tau / R = 0,022 / 2200 = 1,0*10^-5 F = 10 microF.\nE_max = (1/2) * C * E^2 = 0,5 * 10*10^-6 * 100 = 5,0*10^-4 J = 0,50 mJ.'
      }
    ],
    quiz: [
      {
        question: 'La constante de temps d’un dipôle RC vaut :',
        options: ['R / C', 'C / R', 'R * C', '1 / (R*C)'],
        correctIndex: 2,
        explanation: 'tau = R * C a bien la dimension d’un temps (en secondes).'
      },
      {
        question: 'En régime permanent continu, un condensateur complètement chargé se comporte comme :',
        options: ['Un fil conducteur', 'Un interrupteur ouvert (i = 0)', 'Une pile', 'Une bobine'],
        correctIndex: 1,
        explanation: 'Lorsque u_C = E est constante, du_C/dt = 0 donc i = C*(du_C/dt) = 0.'
      }
    ],
    lexicon: [
      { term: 'Capacité (C)', definition: 'Aptitude d’un condensateur à accumuler des charges électriques sous une tension donnée, mesurée en farads (F).' },
      { term: 'Constante de temps', definition: 'Durée caractéristique tau = RC donnant l’échelle de temps de la charge ou de la décharge.' }
    ]
  },
  {
    id: 'tle-pc-10-oscillations-electriques',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Oscillations électriques libres et forcées',
    subtitle: 'Circuit LC non amorti, circuit RLC amorti et résonance en régime sinusoïdal forcé',
    duration: '60 min',
    difficulty: 'Difficile',
    objectives: [
      'Établir l’équation différentielle d’un oscillateur LC et calculer sa période propre T0',
      'Expliquer les régimes d’amortissement d’un circuit RLC libre et le rôle d’un dispositif d’entretien',
      'Calculer l’impédance Z, le déphasage phi et la fréquence de résonance d’un circuit RLC série en régime forcé'
    ],
    memo: [
      'Circuit LC idéal : d2(u_C)/dt2 + (1/(L*C))*u_C = 0.',
      'Pulsation propre : omega0 = 1 / racine(L*C) ; période propre (formule de Thomson) : T0 = 2*pi*racine(L*C).',
      'Énergie totale du circuit LC : E_tot = (1/2)*C*u_C^2 + (1/2)*L*i2 = constante.',
      'Circuit RLC forcé : Z = racine(R_tot^2 + (L*omega - 1/(C*omega))^2) ; U = Z*I ; cos(phi) = R_tot / Z.',
      'Résonance d’intensité : L*omega0 = 1/(C*omega0) => Z = R_tot, I_max = U / R_tot, phi = 0.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-10-lc',
        title: '1. Oscillations libres non amorties (circuit LC)',
        paragraphs: [
          'Un condensateur préalablement chargé sous u_C(0) = U0 est branché aux bornes d’une bobine idéale (r = 0). La loi des mailles donne u_L + u_C = 0, soit L*C*(d2u_C/dt2) + u_C = 0.',
          'La solution est sinusoïdale : u_C(t) = U0 * cos(omega0 * t), avec la pulsation propre omega0 = 1/racine(L*C) et la période propre T0 = 2*pi*racine(L*C). L’énergie oscille sans perte entre le condensateur (électrostatique) et la bobine (magnétique).'
        ]
      },
      {
        id: 'sec-tle-pc-10-rlc',
        title: '2. Amortissement RLC libre et résonance en régime forcé',
        paragraphs: [
          'En présence d’une résistance totale R_tot non nulle, de l’énergie est dissipée par effet Joule. Selon la valeur de R_tot, on observe un régime pseudo-périodique (faible amortissement), critique ou apériodique (fort amortissement).',
          'En régime sinusoïdal forcé, un générateur basse fréquence (GBF) impose une tension u(t) = U*racine(2)*cos(omega*t) à un circuit RLC série. L’intensité a la même pulsation omega : i(t) = I*racine(2)*cos(omega*t - phi).',
          'L’impédance totale vaut Z = U/I = racine(R_tot^2 + (L*omega - 1/(C*omega))^2). Il y a résonance d’intensité lorsque omega = omega0 = 1/racine(L*C) : l’impédance est minimale (Z = R_tot), le courant I est maximal et u et i sont en phase (phi = 0).'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'Facteur de qualité Q et bande passante',
            body: 'La bande passante à -3 dB vaut Delta_omega = R_tot / L. Le facteur de qualité vaut Q = omega0 / Delta_omega = (L*omega0)/R_tot = 1/(R_tot*C*omega0). Plus Q est grand, plus la résonance est aiguë (sélective, utilisée dans les récepteurs radio).'
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-10-1',
        title: 'Exercice 1 : Accord d’un circuit RLC',
        statement: 'Un circuit RLC série comprend R = 20 ohms, L = 0,10 H et C = 10 microF, alimenté sous U = 10 V. Calculer la fréquence de résonance N0, l’intensité efficace à la résonance I0 et le facteur de qualité Q.',
        solution: 'omega0 = 1 / racine(0,10 * 10*10^-6) = 1 / 10^-3 = 1 000 rad/s.\nN0 = omega0 / (2*pi) = 1000 / 6,283 = 159,2 Hz.\nÀ la résonance : Z = R = 20 ohms, donc I0 = U / R = 10 / 20 = 0,50 A.\nQ = (L * omega0) / R = (0,10 * 1000) / 20 = 5.'
      }
    ],
    quiz: [
      {
        question: 'La période propre T0 d’un oscillateur LC vaut :',
        options: ['2*pi*L*C', '2*pi*racine(L*C)', '1 / (2*pi*racine(L*C))', 'racine(L/C)'],
        correctIndex: 1,
        explanation: 'C’est la formule de Thomson : T0 = 2*pi*racine(L*C).'
      },
      {
        question: 'À la résonance d’intensité d’un circuit RLC série, le déphasage phi entre la tension u et le courant i est égal à :',
        options: ['pi/2', '-pi/2', '0', 'pi'],
        correctIndex: 2,
        explanation: 'À la résonance, L*omega0 = 1/(C*omega0), donc tan(phi) = 0 et phi = 0.'
      }
    ],
    lexicon: [
      { term: 'Impédance (Z)', definition: 'Rapport entre la tension efficace et l’intensité efficace en régime sinusoïdal (en ohms).' },
      { term: 'Résonance', definition: 'Phénomène où l’amplitude de la réponse (ici l’intensité I) passe par un maximum lorsque la fréquence excitatrice égale la fréquence propre.' }
    ]
  },
  {
    id: 'tle-pc-11-oscillations-mecaniques',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Oscillations mécaniques libres',
    subtitle: 'Pendule élastique horizontal et vertical, équation différentielle et conservation de l’énergie mécanique',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Établir l’équation différentielle d’un pendule élastique horizontal ou vertical sans frottement',
      'Calculer la pulsation propre omega0, la période propre T0 et la fréquence propre N0',
      'Utiliser la conservation de l’énergie mécanique pour déterminer la vitesse maximale'
    ],
    memo: [
      'Force de rappel d’un ressort de raideur k : T = -k * x * i (allongement algébrique x).',
      'Équation différentielle du pendule élastique sans frottement : d2x/dt2 + (k/m)*x = 0.',
      'Pulsation propre : omega0 = racine(k/m) ; période propre : T0 = 2*pi*racine(m/k).',
      'Solution horaire : x(t) = X_m * cos(omega0 * t + phi).',
      'Énergie mécanique : Em = Ec + Epe = (1/2)*m*v2 + (1/2)*k*x2 = (1/2)*k*X_m^2 = (1/2)*m*v_max^2.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-11-pendule-elastique',
        title: '1. Étude dynamique du pendule élastique',
        paragraphs: [
          'Un solide de masse m accroché à un ressort de raideur k glisse sans frottement sur un banc horizontal. Écarté de sa position d’équilibre x = 0, il est soumis à son poids P, à la réaction normale R et à la force de rappel du ressort F = -k*x*i.',
          'En appliquant le TCI projeté sur l’axe horizontal Ox, on obtient -k*x = m*(d2x/dt2), soit d2x/dt2 + (k/m)*x = 0. C’est l’équation caractéristique d’un oscillateur harmonique.',
          'La période propre T0 = 2*pi*racine(m/k) est indépendante de l’amplitude X_m (isochronisme des oscillations). Pour un pendule élastique vertical, l’allongement statique Delta_l0 à l’équilibre compense le poids (m*g = k*Delta_l0), et on retrouve la même équation différentielle en prenant l’origine à la position d’équilibre.'
        ]
      },
      {
        id: 'sec-tle-pc-11-energie',
        title: '2. Étude énergétique et analogie électromécanique',
        paragraphs: [
          'En l’absence de frottement, l’énergie mécanique Em = (1/2)*m*v2 + (1/2)*k*x2 est constante. Lorsque le solide passe par la position d’équilibre (x = 0), son énergie potentielle élastique est nulle et sa vitesse est maximale : v_max = omega0 * X_m.',
          'On observe une analogie formelle directe avec le circuit électrique LC : la masse m joue le rôle de l’inductance L, la raideur k joue le rôle de l’inverse de la capacité 1/C, l’abscisse x celui de la charge q et la vitesse v celui de l’intensité i.'
        ],
        table: {
          headers: ['Grandeur mécanique (pendule élastique)', 'Grandeur électrique (circuit LC)'],
          rows: [
            ['Abscisse x', 'Charge q'],
            ['Vitesse v = dx/dt', 'Intensité i = dq/dt'],
            ['Masse m', 'Inductance L'],
            ['Constante de raideur k', 'Inverse de capacité 1/C']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-11-1',
        title: 'Exercice 1 : Oscillateur masse-ressort',
        statement: 'Un solide de masse m = 200 g est fixé à un ressort de raideur k = 20 N/m. On l’écarte de X_m = 5 cm et on le lâche sans vitesse initiale. Calculer T0, Em et la vitesse maximale v_max.',
        solution: 'T0 = 2*pi*racine(0,20 / 20) = 2*pi*0,1 = 0,628 s.\nEm = (1/2) * k * X_m^2 = 0,5 * 20 * (0,05)^2 = 0,025 J = 25 mJ.\nv_max = racine(2*Em / m) = racine(0,050 / 0,20) = 0,50 m/s.'
      }
    ],
    quiz: [
      {
        question: 'Si on multiplie par 4 la masse m d’un pendule élastique, sa période propre T0 :',
        options: ['Est divisée par 2', 'Est multipliée par 2', 'Est multipliée par 4', 'Reste inchangée'],
        correctIndex: 1,
        explanation: 'T0 = 2*pi*racine(m/k), donc si m est multiplié par 4, T0 est multiplié par racine(4) = 2.'
      },
      {
        question: 'Aux extrémités de sa trajectoire (x = +/- X_m), l’énergie cinétique du solide est :',
        options: ['Maximale', 'Nulle', 'Égale à Em/2', 'Négative'],
        correctIndex: 1,
        explanation: 'Aux bornes du mouvement, la vitesse s’annule (v = 0), donc Ec = 0 et toute l’énergie est potentielle élastique.'
      }
    ],
    lexicon: [
      { term: 'Oscillateur harmonique', definition: 'Système physique dont l’évolution obéit à une équation différentielle de la forme d2x/dt2 + omega0^2*x = 0.' },
      { term: 'Isochronisme', definition: 'Propriété d’un oscillateur dont la période propre ne dépend pas de l’amplitude des oscillations.' }
    ]
  },
  {
    id: 'tle-pc-12-interferences-lumineuses',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Interférences lumineuses : fentes d’Young',
    subtitle: 'Aspect ondulatoire de la lumière, cohérence, différence de marche et interfrange',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir les conditions de cohérence nécessaires pour observer des interférences lumineuses',
      'Calculer la différence de marche delta entre deux rayons issus des fentes d’Young',
      'Déterminer l’interfrange i et la position des franges brillantes et sombres'
    ],
    memo: [
      'Différence de marche pour les fentes d’Young (écartement a, distance écran D >> a) : delta = (a * x) / D.',
      'Interférence constructive (frange brillante) : delta = k * lambda (k entier relatif), soit x_k = k * i.',
      'Interférence destructive (frange sombre) : delta = (k + 1/2) * lambda, soit x_k = (k + 1/2) * i.',
      'Interfrange : i = (lambda * D) / a (distance entre deux franges consécutives de même nature).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-12-phenomene',
        title: '1. Cohérence et principe des fentes d’Young',
        paragraphs: [
          'L’expérience des fentes d’Young met en évidence la nature ondulatoire de la lumière. Une source primaire monochromatique S éclaire deux fentes très fines S1 et S2 séparées par une distance a. En traversant S1 et S2, la lumière diffracte et les deux faisceaux se superposent sur un écran placé à la distance D (D >> a).',
          'On observe une alternance de franges rectilignes brillantes et sombres appelées franges d’interférences. Pour observer des interférences stables, les deux sources S1 et S2 doivent être cohérentes (même fréquence et déphasage constant dans le temps), ce qui est assuré par division du front d’onde à partir d’une même source S.'
        ]
      },
      {
        id: 'sec-tle-pc-12-calcul',
        title: '2. Différence de marche et interfrange',
        paragraphs: [
          'En un point M d’abscisse x sur l’écran (x = 0 au centre O), la différence de marche delta = d2 - d1 = S2M - S1M vaut approximativement delta = (a * x) / D.',
          'Les franges brillantes correspondent à des ondes arrivant en phase : delta = k * lambda (avec k dans Z), donc x = k * (lambda * D) / a. Les franges sombres correspondent à des ondes en opposition de phase : delta = (k + 1/2) * lambda.',
          'La distance séparant les milieux de deux franges brillantes consécutives (ou deux franges sombres consécutives) est l’interfrange : i = (lambda * D) / a. En lumière blanche, la frange centrale (k = 0) est blanche et les franges latérales sont irisées car l’interfrange dépend de la longueur d’onde lambda.'
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-12-1',
        title: 'Exercice 1 : Mesure de la longueur d’onde d’un laser',
        statement: 'Deux fentes d’Young distantes de a = 0,50 mm sont éclairées par un laser. Sur un écran placé à D = 2,0 m, on mesure que 10 interfranges occupent une largeur totale L = 25,3 mm. Calculer l’interfrange i et la longueur d’onde lambda.',
        solution: 'i = L / 10 = 25,3 / 10 = 2,53 mm = 2,53*10^-3 m.\nlambda = (i * a) / D = (2,53*10^-3 * 0,50*10^-3) / 2,0 = 6,325*10^-7 m = 632,5 nm (lumière rouge).'
      }
    ],
    quiz: [
      {
        question: 'Si on double la distance D entre les fentes et l’écran, l’interfrange i :',
        options: ['Est divisé par 2', 'Est doublé', 'Reste identique', 'Est quadruplé'],
        correctIndex: 1,
        explanation: 'i = lambda * D / a est directement proportionnel à D.'
      },
      {
        question: 'Au centre de l’écran (x = 0), la frange observée en lumière monochromatique est toujours :',
        options: ['Sombre', 'Brillante', 'Verte', 'Absente'],
        correctIndex: 1,
        explanation: 'En x = 0, delta = 0 = 0*lambda, donc les ondes arrivent en phase : la frange centrale est brillante.'
      }
    ],
    lexicon: [
      { term: 'Différence de marche', definition: 'Différence entre les longueurs des chemins optiques parcourus par deux ondes lumineuses arrivant au même point.' },
      { term: 'Interfrange', definition: 'Distance constante séparant deux franges brillantes (ou deux franges sombres) consécutives.' }
    ]
  },
  {
    id: 'tle-pc-13-effet-photoelectrique',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Effet photoélectrique et dualité onde-corpuscule',
    subtitle: 'Photon, énergie quantifiée, seuil photoélectrique, équation d’Einstein et potentiel d’arrêt',
    duration: '50 min',
    difficulty: 'Moyen',
    objectives: [
      'Décrire l’effet photoélectrique et expliquer ses lois expérimentales par la théorie des quanta (photons)',
      'Calculer l’énergie d’un photon E = h*nu = h*c/lambda en joules et en électronvolts (eV)',
      'Appliquer la relation d’Einstein h*nu = W0 + Ec_max et déterminer le potentiel d’arrêt U0'
    ],
    memo: [
      'Énergie d’un photon : E = h * nu = (h * c) / lambda, avec h = 6,626*10^-34 J.s et c = 3,00*10^8 m/s.',
      'Conversion : 1 eV = 1,60*10^-19 J.',
      'Condition d’extraction : nu >= nu0 (ou lambda <= lambda0), avec W0 = h*nu0 = (h*c)/lambda0 (travail d’extraction).',
      'Relation d’Einstein : h * nu = W0 + Ec_max.',
      'Potentiel d’arrêt U0 : Ec_max = e * |U0|.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-13-photon',
        title: '1. Mise en évidence et interprétation par le photon',
        paragraphs: [
          'L’effet photoélectrique est l’émission d’électrons par un métal (cathode d’une cellule photoélectrique) lorsqu’il est éclairé par une lumière convenable. La théorie ondulatoire classique ne parvenait pas à expliquer pourquoi il existe une fréquence seuil nu0 en dessous de laquelle aucun électron n’est émis, quelle que soit l’intensité lumineuse.',
          'En 1905, Albert Einstein propose que la lumière est constituée de grains d’énergie appelés photons, transportant chacun un quantum d’énergie E = h * nu = h * c / lambda. Un électron du métal absorbe l’énergie d’un seul photon : l’extraction n’est possible que si E >= W0, où W0 = h*nu0 est le travail d’extraction caractéristique du métal.'
        ]
      },
      {
        id: 'sec-tle-pc-13-einstein',
        title: '2. Bilan énergétique et dualité onde-corpuscule',
        paragraphs: [
          'Lorsqu’un photon d’énergie h*nu > W0 est absorbé, l’excédent d’énergie est communiqué à l’électron sous forme d’énergie cinétique maximale : Ec_max = h*nu - W0 = (1/2)*m_e*v_max^2.',
          'Dans une cellule photoélectrique, si on applique entre la cathode et l’anode une tension négative suffisante U = -U0 (potentiel d’arrêt), les électrons les plus rapides sont stoppés juste avant d’atteindre l’anode : Ec_max = e * U0.',
          'La lumière présente ainsi une dualité onde-corpuscule : elle se comporte comme une onde lors de la propagation (diffraction, interférences) et comme un flux de corpuscules (photons) lors des échanges d’énergie avec la matière.'
        ],
        callouts: [
          {
            type: 'retenir',
            title: 'Formule rapide en eV et nm',
            body: 'Pour convertir rapidement : E (en eV) = 1 240 / lambda (en nm). Par exemple, pour lambda = 400 nm (violet), E = 1240/400 = 3,10 eV.'
          }
        ]
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-13-1',
        title: 'Exercice 1 : Seuil photoélectrique du césium',
        statement: 'Le travail d’extraction du césium est W0 = 1,9 eV. On l’éclaire avec une radiation de longueur d’onde lambda = 450 nm. Y a-t-il effet photoélectrique ? Si oui, calculer Ec_max (en eV) et le potentiel d’arrêt U0.',
        solution: 'E = (6,626*10^-34 * 3*10^8) / (450*10^-9) = 4,417*10^-19 J = 4,417*10^-19 / 1,6*10^-19 = 2,76 eV.\nComme E = 2,76 eV > W0 = 1,9 eV, il y a effet photoélectrique.\nEc_max = E - W0 = 2,76 - 1,9 = 0,86 eV.\nU0 = Ec_max / e = 0,86 V.'
      }
    ],
    quiz: [
      {
        question: 'Pour qu’un métal de longueur d’onde seuil lambda0 émette des électrons, il faut l’éclairer avec une lumière de longueur d’onde lambda telle que :',
        options: ['lambda > lambda0', 'lambda <= lambda0', 'lambda = 2*lambda0', 'Peu importe lambda si l’intensité est forte'],
        correctIndex: 1,
        explanation: 'E = hc/lambda >= W0 = hc/lambda0 implique lambda <= lambda0.'
      },
      {
        question: 'L’énergie d’un photon est proportionnelle à :',
        options: ['Sa longueur d’onde', 'Sa fréquence', 'L’intensité du faisceau', 'La surface du métal'],
        correctIndex: 1,
        explanation: 'E = h * nu : l’énergie d’un photon individuel dépend uniquement de sa fréquence nu (ou de sa longueur d’onde).'
      }
    ],
    lexicon: [
      { term: 'Photon', definition: 'Quantum d’énergie électromagnétique de masse nulle et de charge nulle se déplaçant à la vitesse c dans le vide.' },
      { term: 'Travail d’extraction (W0)', definition: 'Énergie minimale nécessaire pour arracher un électron à la surface d’un métal.' }
    ]
  },
  {
    id: 'tle-pc-14-niveaux-energie',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Niveaux d’énergie de l’atome et spectres',
    subtitle: 'Quantification de l’énergie de l’atome d’hydrogène, transitions, spectres d’émission et d’absorption',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Interpréter un diagramme de niveaux d’énergie (état fondamental, états excités, état ionisé)',
      'Calculer la longueur d’onde d’un photon émis ou absorbé lors d’une transition électronique',
      'Expliquer l’origine des spectres de raies d’émission et d’absorption'
    ],
    memo: [
      'Niveaux d’énergie de l’atome d’hydrogène : E_n = -13,6 / n2 (en eV), avec n entier >= 1.',
      'État fondamental (n = 1) : E1 = -13,6 eV. État ionisé (n -> infini) : E_inf = 0 eV.',
      'Relation de Bohr-Einstein : |Delta E| = |E_sup - E_inf| = h * nu = (h * c) / lambda.',
      'Émission : passage d’un niveau supérieur vers un niveau inférieur. Absorption : passage d’un niveau inférieur vers un niveau supérieur.'
    ],
    sections: [
      {
        id: 'sec-tle-pc-14-quantification',
        title: '1. Quantification de l’énergie atomique',
        paragraphs: [
          'En 1913, Niels Bohr postule que l’énergie d’un atome ne peut pas prendre n’importe quelle valeur : elle est quantifiée, c’est-à-dire restreinte à des valeurs discrètes appelées niveaux d’énergie.',
          'Pour l’atome d’hydrogène, les niveaux d’énergie sont donnés par la formule E_n = -E0 / n2 avec E0 = 13,6 eV et n appartenant à N*. Les énergies sont négatives car l’électron est lié au noyau. Le niveau le plus bas (n = 1, E1 = -13,6 eV) est l’état fondamental. Les niveaux n >= 2 sont des états excités. Pour n -> infini, E = 0 : l’électron est arraché (ionisation).'
        ]
      },
      {
        id: 'sec-tle-pc-14-transitions',
        title: '2. Transitions et spectres de raies',
        paragraphs: [
          'Un atome passe d’un niveau E_p à un niveau E_n en échangeant un photon dont l’énergie correspond exactement à la différence entre les deux niveaux : |E_p - E_n| = h*nu = h*c/lambda.',
          'Si l’atome descend vers un niveau plus bas, il émet un photon : on obtient un spectre de raies d’émission colorées sur fond noir (ex : série de Balmer dans le visible pour n = 2). Si un atome absorbe un photon d’énergie exacte (E_p - E_n), il passe au niveau supérieur : on observe des raies noires dans un spectre continu (spectre d’absorption).'
        ],
        table: {
          headers: ['Transition (Hydrogène)', 'Énergie échangée', 'Domaine spectral'],
          rows: [
            ['Vers n = 1 (série de Lyman)', '10,2 eV à 13,6 eV', 'Ultraviolet (UV)'],
            ['Vers n = 2 (série de Balmer)', '1,89 eV à 3,40 eV', 'Visible (et proche UV)'],
            ['Vers n = 3 (série de Paschen)', '0,66 eV à 1,51 eV', 'Infrarouge (IR)']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-14-1',
        title: 'Exercice 1 : Raie H-alpha de l’hydrogène',
        statement: 'Calculer l’énergie (en eV) et la longueur d’onde (en nm) du photon émis lorsque l’atome d’hydrogène passe du niveau n = 3 au niveau n = 2.',
        solution: 'E3 = -13,6 / 9 = -1,51 eV ; E2 = -13,6 / 4 = -3,40 eV.\nDelta E = E3 - E2 = -1,51 - (-3,40) = 1,89 eV = 3,024*10^-19 J.\nlambda = (h*c) / Delta E = (6,626*10^-34 * 3*10^8) / (3,024*10^-19) = 6,57*10^-7 m = 657 nm (raie rouge).'
      }
    ],
    quiz: [
      {
        question: 'L’énergie d’ionisation de l’atome d’hydrogène pris dans son état fondamental vaut :',
        options: ['1,51 eV', '3,40 eV', '10,2 eV', '13,6 eV'],
        correctIndex: 3,
        explanation: 'Ioniser l’atome consiste à le faire passer de E1 = -13,6 eV à E_inf = 0 eV, soit un apport de 13,6 eV.'
      },
      {
        question: 'Un atome peut absorber un photon d’énergie E si :',
        options: ['E est supérieure à 13,6 eV', 'E correspond exactement à la différence entre deux niveaux permis', 'E est quelconque', 'L’atome est déjà ionisé'],
        correctIndex: 1,
        explanation: 'La condition de résonance atomique exige Delta E = h*nu (sauf au-delà du seuil d’ionisation).'
      }
    ],
    lexicon: [
      { term: 'État fondamental', definition: 'État de plus basse énergie et le plus stable d’un atome.' },
      { term: 'Ionisation', definition: 'Arrachement d’un ou plusieurs électrons à un atome, le transformant en ion.' }
    ]
  },
  {
    id: 'tle-pc-15-reactions-nucleaires',
    classId: 'terminale',
    subjectId: 'physique-chimie',
    series: 'S1-S2',
    title: 'Réactions nucléaires : radioactivité, fission et fusion',
    subtitle: 'Lois de Soddy, types de radioactivité, loi de décroissance, énergie de liaison, fission et fusion',
    duration: '60 min',
    difficulty: 'Difficile',
    objectives: [
      'Écrire l’équation d’une désintégration alpha, beta- ou beta+ en appliquant les lois de conservation de Soddy',
      'Utiliser la loi de décroissance radioactive N(t) = N0*exp(-lambda*t) et définir la demi-vie t1/2',
      'Calculer le défaut de masse, l’énergie de liaison et l’énergie libérée par une réaction nucléaire (fission ou fusion)'
    ],
    memo: [
      'Lois de Soddy : conservation du nombre de nucléons A et du nombre de charge Z.',
      'Radioactivité alpha : émission d’un noyau d’hélium 4/2 He ; beta- : électron 0/-1 e ; beta+ : positon 0/+1 e.',
      'Loi de décroissance : N(t) = N0 * exp(-lambda*t) ; Activité : A(t) = lambda * N(t) (en becquerels, Bq).',
      'Demi-vie : t1/2 = ln(2) / lambda.',
      'Énergie de liaison : E_l = Delta_m * c2 avec Delta_m = [Z*m_p + (A - Z)*m_n - m_noyau].',
      'Énergie libérée : |Delta E| = |m_reactifs - m_produits| * c2 (1 u.c2 = 931,5 MeV).'
    ],
    sections: [
      {
        id: 'sec-tle-pc-15-radioactivite',
        title: '1. Radioactivité naturelle et loi de décroissance',
        paragraphs: [
          'Un noyau instable (radionucléide) se transforme spontanément en un noyau fils plus stable avec émission de particules (alpha, beta-, beta+) et souvent d’un rayonnement électromagnétique gamma. Au cours de toute réaction nucléaire, le nombre total de nucléons A et la charge totale Z se conservent (lois de Soddy).',
          'La désintégration est aléatoire et spontanée. Le nombre moyen N(t) de noyaux restants à l’instant t suit une décroissance exponentielle : N(t) = N0 * exp(-lambda*t), où lambda (en s-1) est la constante radioactive. La demi-vie t1/2 = ln(2)/lambda est la durée au bout de laquelle la moitié des noyaux initialement présents se sont désintégrés.',
          'L’activité A(t) = -dN/dt = lambda * N(t) représente le nombre de désintégrations par seconde (en becquerels, Bq). La datation au carbone 14 repose sur cette loi.'
        ]
      },
      {
        id: 'sec-tle-pc-15-energie',
        title: '2. Équivalence masse-énergie, fission et fusion',
        paragraphs: [
          'La masse d’un noyau est toujours inférieure à la somme des masses de ses nucléons isolés : cette différence est le défaut de masse Delta_m. D’après la relation d’Einstein E = m*c2, l’énergie de liaison vaut E_l = Delta_m * c2. Plus l’énergie de liaison par nucléon E_l / A est grande, plus le noyau est stable.',
          'La fission est l’éclatement d’un noyau lourd (comme l’uranium 235) sous l’impact d’un neutron en deux noyaux plus légers. La fusion est l’union de deux noyaux très légers (deutérium et tritium au cœur du Soleil) pour former un noyau plus lourd (hélium). Dans les deux cas, la masse des produits est inférieure à celle des réactifs, ce qui libère une énergie considérable.'
        ],
        table: {
          headers: ['Type de radioactivité', 'Particule émise', 'Variation de A et Z'],
          rows: [
            ['Alpha', '4/2 He', 'A diminue de 4, Z diminue de 2'],
            ['Beta moins (beta-)', '0/-1 e (et antineutrino)', 'A constant, Z augmente de 1'],
            ['Beta plus (beta+)', '0/+1 e (et neutrino)', 'A constant, Z diminue de 1']
          ]
        }
      }
    ],
    exercises: [
      {
        id: 'ex-tle-pc-15-1',
        title: 'Exercice 1 : Désintégration et demi-vie du phosphore 32',
        statement: 'Le phosphore 32 (A = 32, Z = 15) est radioactif beta- et donne du soufre (Z = 16). Sa demi-vie vaut t1/2 = 14,3 jours. Écrire l’équation et calculer la fraction restante après 42,9 jours.',
        solution: 'Équation : 32/15 P -> 32/16 S + 0/-1 e + antineutrino.\nDurée t = 42,9 jours = 3 * 14,3 jours = 3 * t1/2.\nFraction restante : N(t)/N0 = (1/2)^3 = 1/8 = 12,5 %.'
      }
    ],
    quiz: [
      {
        question: 'Au cours d’une désintégration beta-, le nombre de masse A et le numéro atomique Z du noyau fils deviennent :',
        options: ['A-4 et Z-2', 'A et Z+1', 'A et Z-1', 'A-1 et Z'],
        correctIndex: 1,
        explanation: 'Un neutron se transforme en proton en émettant un électron 0/-1 e : A reste constant et Z augmente de 1.'
      },
      {
        question: 'L’unité SI de l’activité radioactive est :',
        options: ['Le curie', 'Le sievert', 'Le becquerel', 'Le gray'],
        correctIndex: 2,
        explanation: '1 Bq correspond à 1 désintégration par seconde.'
      }
    ],
    lexicon: [
      { term: 'Demi-vie (t1/2)', definition: 'Durée nécessaire pour que la moitié des noyaux radioactifs d’un échantillon se désintègre.' },
      { term: 'Fission nucléaire', definition: 'Réaction nucléaire provoquée au cours de laquelle un noyau lourd se scinde en deux noyaux plus légers avec libération d’énergie.' }
    ]
  }
];
