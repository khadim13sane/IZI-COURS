function buildPc3Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '3eme', subjectId: 'physique-chimie', series: 'Tronc commun (BFEM)',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/3eme/sciences', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_3EME_PC_PART1 = [
  buildPc3Lesson({
    id: '3eme-pc-01-lentilles-minces',
    part: 'Partie 1 : Physique — Optique',
    chapter: 'P1 : Lentilles minces',
    title: 'P1. Lentilles minces',
    description: 'Lentilles convergentes et divergentes, foyers et distance focale f, vergence C = 1/f (en dioptries δ), construction géométrique de l’image d’un objet et correction de la myopie / hypermétropie.',
    duration: '4 h',
    tags: ['Lentilles', 'Distance focale', 'Vergence', 'BFEM'],
    objectives: ['Distinguer lentille convergente (bords minces) et divergente (bords épais).', 'Calculer la vergence C = 1/f (f en mètres) et tracer l’image A’B’ d’un objet AB.', 'Relier lentilles convergentes/divergentes à l’hypermétropie et à la myopie.'],
    prerequisites: ['Propagation rectiligne de la lumière (4ème).'],
    diagram: 'lightPropagation',
    sections: [
      { id: 'sec-1', title: '1. Lentilles convergentes, divergentes et vergence', formula: 'C = 1 / f   (C en dioptries δ, f en mètres m)', paragraphs: ['Une lentille convergente a les bords plus minces que le centre (f > 0, C > 0) et concentre les rayons parallèles au foyer image F’. Une lentille divergente a les bords plus épais que le centre (f < 0, C < 0).'] },
      { id: 'sec-2', title: '2. Construction de l’image A’B’ d’un objet AB', paragraphs: ['On utilise deux rayons particuliers : 1) le rayon passant par le centre optique O n’est pas dévié ; 2) le rayon parallèle à l’axe optique émerge en passant par le foyer image F’.', 'Si OA > f, l’image réelle est renversée sur un écran. Si OA < f (loupe), l’image est droite et virtuelle.'] },
      { id: 'sec-3', title: '3. L’œil et les défauts de vision', paragraphs: ['Un œil myope est trop convergent (l’image se forme avant la rétine) : on le corrige par une lentille divergente. Un œil hypermétrope n’est pas assez convergent : on le corrige par une lentille convergente.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Une lentille convergente a une distance focale f = 20 cm. Quelle est sa vergence ?', options: ['0,05 δ', '5 δ', '20 δ', '-5 δ'], correctIndex: 1, explanation: 'Convertir f = 0,20 m → C = 1 / 0,20 = 5 δ.' },
      { id: 'q2', question: 'Un rayon lumineux passant par le centre optique O d’une lentille mince :', options: ['Passe par F’', 'N’est pas dévié', 'Est réfléchi', 'Est absorbé'], correctIndex: 1, explanation: 'Tout rayon passant par O continue en ligne droite.' },
      { id: 'q3', question: 'Quel type de lentille corrige la myopie ?', options: ['Une lentille convergente', 'Une lentille divergente', 'Un prisme', 'Un miroir plan'], correctIndex: 1, explanation: 'L’œil myope est trop convergent → il faut une lentille divergente.' },
      { id: 'q4', question: 'Quelle est l’unité de la vergence ?', options: ['Le mètre', 'La dioptrie (δ)', 'Le newton', 'L’ohm'], correctIndex: 1, explanation: 'La vergence s’exprime en dioptries (δ ou m⁻¹).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Vergence et focale', statement: 'Une lentille a pour vergence C = +10 δ. Quelle est sa nature et sa distance focale en cm ?', solution: 'C > 0 → lentille convergente. f = 1/10 = 0,1 m = 10 cm.' },
      { id: 'ex2', title: 'Exercice 2 : Loupe', statement: 'À quelle condition une lentille convergente de focale 8 cm sert-elle de loupe ?', solution: 'Lorsque l’objet est placé entre le centre O et le foyer objet F (distance OA < 8 cm).' },
      { id: 'ex3', title: 'Exercice 3 : Hypermétropie', statement: 'Un œil hypermétrope voit flou de près. Quelle lentille portent ses lunettes ?', solution: 'Des lentilles convergentes (C > 0).' }
    ],
    memo: ['C = 1 / f (f en m !).', 'Bords minces = convergente (C > 0) ; Bords épais = divergente (C < 0).', 'Myopie → divergente ; Hypermétropie → convergente.'],
    lexicon: [{ term: 'Vergence', def: 'Inverse de la distance focale (C = 1/f), mesurant la capacité d’une lentille à dévier la lumière.' }]
  }),
  buildPc3Lesson({
    id: '3eme-pc-02-dispersion-lumiere',
    part: 'Partie 1 : Physique — Optique',
    chapter: 'P2 : Dispersion de la lumière blanche',
    title: 'P2. Dispersion de la lumière blanche',
    description: 'Décomposition de la lumière blanche par un prisme (spectre continu des 7 couleurs de l’arc-en-ciel), lumières monochromatiques vs polychromatiques et couleur des objets.',
    duration: '2 h',
    tags: ['Dispersion', 'Prisme', 'Spectre', 'Couleurs'],
    objectives: ['Expliquer le phénomène de dispersion de la lumière blanche par un prisme.', 'Distinguer lumière monochromatique et polychromatique et expliquer l’arc-en-ciel.'],
    prerequisites: ['Réfraction de la lumière (4ème).'],
    sections: [
      { id: 'sec-1', title: '1. Décomposition par un prisme', paragraphs: ['En traversant un prisme en verre, un faisceau de lumière blanche s’étale en une bande colorée continue allant du rouge (le moins dévié) au violet (le plus dévié) : rouge, orange, jaune, vert, bleu, indigo, violet.', 'La lumière blanche est donc polychromatique (mélange de plusieurs radiations colorées).'] },
      { id: 'sec-2', title: '2. L’arc-en-ciel et la synthèse', paragraphs: ['Les gouttes d’eau en suspension après la pluie jouent le rôle de minuscules prismes qui dispersent la lumière du Soleil : c’est l’arc-en-ciel. À l’inverse, un disque de Newton tournant vite reconstitue du blanc par synthèse additive.'] },
      { id: 'sec-3', title: '3. Lumière monochromatique et couleur des objets', paragraphs: ['Une lumière laser rouge ne peut pas être dispersée : elle est monochromatique. Un objet rouge éclairé en lumière blanche diffuse le rouge et absorbe les autres couleurs.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Dans le spectre de la lumière blanche obtenu par un prisme, quelle couleur est la moins déviée ?', options: ['Le violet', 'Le rouge', 'Le bleu', 'Le vert'], correctIndex: 1, explanation: 'Le rouge est le moins dévié ; le violet est le plus dévié.' },
      { id: 'q2', question: 'La lumière blanche du Soleil est :', options: ['Monochromatique', 'Polychromatique', 'Noire', 'Incolore sans radiations'], correctIndex: 1, explanation: 'Elle est composée d’une infinité de radiations colorées.' },
      { id: 'q3', question: 'Quel phénomène naturel résulte de la dispersion de la lumière solaire par les gouttes de pluie ?', options: ['L’éclipse', 'L’arc-en-ciel', 'La foudre', 'Le mirage'], correctIndex: 1, explanation: 'Réfraction et réflexion dans les gouttes d’eau créent l’arc-en-ciel.' },
      { id: 'q4', question: 'Que voit-on si l’on éclaire un tissu bleu pur avec une lumière monochromatique rouge ?', options: ['Il paraît noir', 'Il paraît blanc', 'Il paraît vert', 'Il paraît jaune'], correctIndex: 0, explanation: 'Le tissu bleu absorbe le rouge et ne diffuse rien → il paraît noir.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Ordre du spectre', statement: 'Citer les 7 couleurs traditionnelles du spectre de la moins déviée à la plus déviée.', solution: 'Rouge, orange, jaune, vert, bleu, indigo, violet.' },
      { id: 'ex2', title: 'Exercice 2 : Prisme et laser', statement: 'Que se passe-t-il si un faisceau laser vert traverse un prisme ?', solution: 'Il est dévié par réfraction mais ne se décompose pas en plusieurs couleurs car il est monochromatique.' },
      { id: 'ex3', title: 'Exercice 3 : Filtre coloré', statement: 'Un filtre vert est traversé par de la lumière blanche. Quelle couleur en ressort ?', solution: 'La lumière verte (les autres couleurs sont absorbées).' }
    ],
    memo: ['Prisme : lumière blanche (polychromatique) → spectre du rouge (moins dévié) au violet (plus dévié).'],
    lexicon: [{ term: 'Spectre continu', def: 'Ensemble ordonné des radiations colorées obtenues par dispersion de la lumière blanche.' }]
  }),
  buildPc3Lesson({
    id: '3eme-pc-03-forces',
    part: 'Partie 2 : Physique — Mécanique',
    chapter: 'P3 : Forces',
    title: 'P3. Forces',
    description: 'Actions mécaniques et modélisation par une force (4 caractéristiques), exemples de forces (poids, tension, réaction, poussée d’Archimède) et principe d’équilibre d’un solide soumis à deux forces.',
    duration: '3 h',
    tags: ['Forces', 'Équilibre', 'Vecteur force', 'Archimède'],
    objectives: ['Représenter une force par un vecteur à une échelle donnée.', 'Énoncer la condition d’équilibre d’un solide soumis à deux forces (vect(F1) + vect(F2) = vect(0)).'],
    prerequisites: ['Poids et masse P = m·g (4ème).'],
    sections: [
      { id: 'sec-1', title: '1. Modéliser une action mécanique par une force', paragraphs: ['Une force (en newtons N) caractérise toute action capable de déformer un corps ou de modifier son mouvement. Elle possède 4 caractéristiques : point d’application, droite d’action (direction), sens et intensité (mesurée au dynamomètre).'] },
      { id: 'sec-2', title: '2. Équilibre d’un solide soumis à deux forces', formula: 'Équilibre : vect(F1) + vect(F2) = vect(0)  (même droite d’action, sens contraires, F1 = F2)', paragraphs: ['Un livre posé sur une table est en équilibre sous l’action de son poids vect(P) (vers le bas) et de la réaction normale vect(R) de la table (vers le haut) : R = P.'] },
      { id: 'sec-3', title: '3. Poussée d’Archimède', paragraphs: ['Tout corps plongé dans un liquide subit une poussée verticale dirigée vers le haut égale au poids du liquide déplacé : F_A = ρ_liquide × V_immergé × g.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Une lampe de poids P = 12 N est suspendue immobile au plafond. Quelle est l’intensité de la tension T du fil ?', options: ['6 N', '12 N', '24 N', '0 N'], correctIndex: 1, explanation: 'À l’équilibre sous 2 forces, T = P = 12 N.' },
      { id: 'q2', question: 'Pour représenter une force de 30 N à l’échelle 1 cm pour 10 N, quelle longueur a la flèche ?', options: ['3 cm', '30 cm', '0,3 cm', '10 cm'], correctIndex: 0, explanation: '30 / 10 = 3 cm.' },
      { id: 'q3', question: 'Quel est le sens de la poussée d’Archimède dans l’eau ?', options: ['Vertical vers le bas', 'Vertical vers le haut', 'Horizontal', 'Oblique'], correctIndex: 1, explanation: 'La poussée d’Archimède s’oppose au poids (vers le haut).' },
      { id: 'q4', question: 'Deux forces qui se compensent ont :', options: ['Même direction, même sens, même valeur', 'Même droite d’action, sens opposés, même intensité', 'Des droites perpendiculaires', 'Des intensités différentes'], correctIndex: 1, explanation: 'vect(F1) = -vect(F2).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Équilibre sur une table', statement: 'Un vase de masse 2 kg est posé immobile sur une table (g = 10 N/kg). Calculer P et la réaction R de la table.', solution: 'P = 2 × 10 = 20 N. À l’équilibre, R = P = 20 N (dirigée vers le haut).' },
      { id: 'ex2', title: 'Exercice 2 : Poussée d’Archimède', statement: 'Un solide pèse 8 N dans l’air et le dynamomètre indique 5 N quand il est immergé dans l’eau. Calculer la poussée d’Archimède.', solution: 'F_A = P - P_apparent = 8 - 5 = 3 N.' },
      { id: 'ex3', title: 'Exercice 3 : Représentation', statement: 'À l’échelle 1 cm = 5 N, quelle longueur représente 25 N ?', solution: '25 / 5 = 5 cm.' }
    ],
    memo: ['Équilibre à 2 forces : même droite d’action, sens opposés, F1 = F2.', 'Archimède : poussée vers le haut = P_air - P_immergé.'],
    lexicon: [{ term: 'Poussée d’Archimède', def: 'Force verticale ascendante exercée par un fluide sur tout corps qui y est immergé.' }]
  }),
  buildPc3Lesson({
    id: '3eme-pc-04-travail-puissance',
    part: 'Partie 2 : Physique — Mécanique',
    chapter: 'P4 : Travail et puissance mécaniques',
    title: 'P4. Travail et puissance mécaniques',
    description: 'Travail d’une force constante colinéaire au déplacement W = F × d (en joules J), travail du poids W = m·g·h (moteur ou résistant) et puissance mécanique P = W / t = F × v (en watts W).',
    duration: '3 h',
    tags: ['Travail mécanique', 'Joule', 'Puissance', 'Watt', 'BFEM'],
    objectives: ['Calculer le travail d’une force W = F × d et le travail du poids W = ± m·g·h.', 'Distinguer travail moteur, travail résistant et travail nul.', 'Calculer une puissance mécanique P = W / t ou P = F × v.'],
    prerequisites: ['Forces et poids P = m·g.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Travail d’une force constante (en Joules J)',
        formula: 'W = F × d   (W en J, F en N, d en m)',
        paragraphs: [
          'Une force constante F qui déplace son point d’application d’une distance d dans sa direction fournit un travail mécanique exprimé en joules (J).',
          'Ce travail est moteur lorsque F agit dans le sens du mouvement (W > 0), résistant lorsqu’elle s’oppose au mouvement comme les forces de frottement (W < 0), et nul lorsque F est perpendiculaire au déplacement (par exemple le poids d’une charrette sur une route horizontale).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Travail du poids',
        formula: 'W(P) = m × g × h   (descente : moteur +mgh ; montée : résistant -mgh)',
        paragraphs: [
          'Le travail du poids d’un corps de masse m (en kg) ne dépend que de la dénivellation verticale h (en m) entre le point de départ et le point d’arrivée, et absolument pas du chemin suivi (pente douce ou escalier raide).',
          'Exemple résolu : un élève de masse m = 50 kg monte au 2e étage d’un lycée à Thiès situé à h = 6 m de hauteur (g = 10 N/kg). Le travail de son poids est résistant : W(P) = −m × g × h = −50 × 10 × 6 = −3 000 J.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Puissance mécanique (en Watts W)',
        formula: 'P = W / t = F × v   (P en W, t en s, v en m/s)  |  1 kW = 1 000 W',
        paragraphs: [
          'La puissance mécanique mesure la rapidité avec laquelle un travail est effectué : plus la durée t est courte pour accomplir un même travail W, plus la puissance P est élevée.',
          'Exemple : si une poulie soulève un seau d’eau de poids 150 N d’un puits de 8 m en 10 s, le travail moteur fourni par l’opérateur vaut W = 150 × 8 = 1 200 J et sa puissance est P = 1 200 / 10 = 120 W.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Oublier de convertir les distances en mètres (m) ou le temps en secondes (s) avant de calculer W ou P. 2) Confondre masse (en kg) et poids (P = m × g en N). 3) Croire que le poids travaille lors d’un déplacement parfaitement horizontal.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Un ouvrier pousse une caisse avec une force horizontale F = 150 N sur 4 m. Quel est le travail fourni ?', options: ['37,5 J', '600 J', '154 J', '0 J'], correctIndex: 1, explanation: 'W = 150 × 4 = 600 J.' },
      { id: 'q2', question: 'Une grue monte une charge de 200 kg de 5 m en 10 s (g = 10 N/kg). Quelle est sa puissance ?', options: ['10 000 W', '1 000 W', '100 W', '500 W'], correctIndex: 1, explanation: 'W = 200 × 10 × 5 = 10 000 J. P = 10 000 / 10 = 1 000 W.' },
      { id: 'q3', question: 'Quel est le travail du poids d’une voiture roulant sur une route parfaitement horizontale ?', options: ['Positif', 'Négatif', 'Nul (h = 0, poids ⊥ au déplacement)', 'Infini'], correctIndex: 2, explanation: 'Sur route horizontale, h = 0 et le poids est perpendiculaire au mouvement → W(P) = 0 J.' },
      { id: 'q4', question: 'Quelle est l’unité légale de la puissance ?', options: ['Le joule (J)', 'Le watt (W)', 'Le newton (N)', 'Le volt (V)'], correctIndex: 1, explanation: 'Puissance en watts (W) ; Travail en joules (J).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Travail du poids', statement: 'Un élève de masse 50 kg monte un escalier de 6 m de hauteur (g = 10 N/kg). Calculer l’intensité du travail résistant de son poids.', solution: '|W(P)| = 50 × 10 × 6 = 3 000 J (travail résistant : -3 000 J).' },
      { id: 'ex2', title: 'Exercice 2 : Puissance et vitesse', statement: 'Un véhicule exerce une force motrice de 800 N à vitesse constante v = 15 m/s. Calculer sa puissance.', solution: 'P = F × v = 800 × 15 = 12 000 W = 12 kW.' },
      { id: 'ex3', title: 'Exercice 3 : Durée', statement: 'Combien de temps faut-il à un moteur de 2 000 W pour effectuer un travail de 60 000 J ?', solution: 't = W / P = 60 000 / 2 000 = 30 s.' }
    ],
    memo: ['W = F × d (J) ; W(P) = ± m·g·h ; W = 0 si F ⊥ déplacement.', 'P = W / t = F × v (W) ; t en secondes !'],
    lexicon: [{ term: 'Joule (J)', def: 'Unité SI de travail et d’énergie (1 J = 1 N × 1 m).' }]
  }),
  buildPc3Lesson({
    id: '3eme-pc-05-electrisation-courant',
    part: 'Partie 3 : Physique — Électricité',
    chapter: 'P5 : Électrisation et courant électrique',
    title: 'P5. Électrisation par frottement, le courant électrique',
    description: 'Deux espèces d’électricité (charges + et −), structure électrique de l’atome (électrons), nature du courant électrique dans les métaux (déplacement d’électrons) et lois des nœuds et des mailles.',
    duration: '4 h',
    tags: ['Électrisation', 'Électrons', 'Lois de Kirchhoff', 'Intensité'],
    objectives: ['Expliquer l’électrisation par frottement par un transfert d’électrons.', 'Distinguer sens conventionnel du courant (+ → −) et sens réel des électrons (− → +) dans les métaux.', 'Appliquer Q = I·t, la loi d’unicité/additivité des intensités et des tensions.'],
    prerequisites: ['Circuit électrique simple, intensité et tension (4ème).'],
    diagram: 'electricCircuit',
    sections: [
      { id: 'sec-1', title: '1. Électrisation par frottement et électrons', paragraphs: ['En frottant une règle en plastique avec un chiffon sec, elle attire de petits bouts de papier : elle s’est chargée électriquement par transfert d’électrons (charges négatives). Deux charges de même signe se repoussent ; deux charges de signes contraires s’attirent.'] },
      { id: 'sec-2', title: '2. Nature du courant et quantité d’électricité Q', formula: 'Q = I × t   (Q en coulombs C, I en A, t en s)   |   Q = n × e  (e = 1,6 × 10⁻¹⁹ C)', paragraphs: ['Dans un métal, le courant est un déplacement ordonné d’électrons libres de la borne négative (−) vers la borne positive (+), soit en sens inverse du sens conventionnel !'] },
      { id: 'sec-3', title: '3. Lois de l’intensité et de la tension', paragraphs: ['En série : l’intensité I est la même partout ; les tensions s’ajoutent (U = U1 + U2). En dérivation : la tension U est la même aux bornes des branches ; loi des nœuds : I_principale = I1 + I2.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Dans un fil de cuivre, dans quel sens circulent réellement les électrons ?', options: ['De + vers −', 'De − vers + (sens inverse du courant conventionnel)', 'Ils restent immobiles', 'Dans les deux sens'], correctIndex: 1, explanation: 'Les électrons négatifs sont attirés par la borne +.' },
      { id: 'q2', question: 'Un courant de 2 A circule pendant 1 minute (60 s). Quelle quantité d’électricité Q traverse le fil ?', options: ['2 C', '120 C', '30 C', '62 C'], correctIndex: 1, explanation: 'Q = I × t = 2 × 60 = 120 C.' },
      { id: 'q3', question: 'Dans un circuit en dérivation, I_principale = 0,8 A et une branche reçoit I1 = 0,3 A. Que vaut I2 ?', options: ['1,1 A', '0,5 A', '0,24 A', '0,8 A'], correctIndex: 1, explanation: 'Loi des nœuds : I2 = 0,8 - 0,3 = 0,5 A.' },
      { id: 'q4', question: 'Deux bâtons chargés tous deux négativement :', options: ['S’attirent', 'Se repoussent', 'S’annulent à distance', 'Deviennent magnétiques'], correctIndex: 1, explanation: 'Même signe → répulsion.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Loi des mailles (série)', statement: 'Un générateur de 12 V alimente en série une lampe L1 (U1 = 4,5 V) et une lampe L2. Calculer U2.', solution: 'U2 = 12 - 4,5 = 7,5 V.' },
      { id: 'ex2', title: 'Exercice 2 : Quantité d’électricité et électrons', statement: 'Une lampe est traversée par I = 0,32 A pendant 10 s. Calculer Q et le nombre n d’électrons (e = 1,6 × 10⁻¹⁹ C).', solution: 'Q = 0,32 × 10 = 3,2 C. n = Q / e = 3,2 / (1,6 × 10⁻¹⁹) = 2 × 10¹⁹ électrons.' },
      { id: 'ex3', title: 'Exercice 3 : Électrisation', statement: 'Un bâton de verre frotté perd des électrons. Quel est le signe de sa charge ?', solution: 'Positif (défaut d’électrons).' }
    ],
    memo: ['Q = I × t (C) ; e = 1,6 × 10⁻¹⁹ C.', 'Série : I unique, U s’ajoutent ; Dérivation : U unique, I s’ajoutent (nœuds).'],
    lexicon: [{ term: 'Électron', def: 'Particule élémentaire chargée négativement (charge -e).' }]
  }),
  buildPc3Lesson({
    id: '3eme-pc-06-resistance-electrique',
    part: 'Partie 3 : Physique — Électricité',
    chapter: 'P6 : Résistance électrique',
    title: 'P6. Résistance électrique',
    description: 'Dipôle résistor, loi d’Ohm U = R × I (R en ohms Ω), caractéristique d’un conducteur ohmique, association de résistances en série (R_eq = R1 + R2) et en dérivation (1/R_eq = 1/R1 + 1/R2), diviseur de tension.',
    duration: '6 h',
    tags: ['Loi d’Ohm', 'Résistance', 'Association', 'BFEM'],
    objectives: ['Appliquer la loi d’Ohm U = R × I et tracer/exploiter la caractéristique U(I).', 'Calculer la résistance équivalente en série et en dérivation.'],
    prerequisites: ['Mesures de U (V) et I (A).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Loi d’Ohm : U = R × I',
        formula: 'U = R × I   (U en V, R en Ω, I en A)',
        paragraphs: [
          'Aux bornes d’un conducteur ohmique (résistor) de résistance R, la tension U est proportionnelle à l’intensité I du courant qui le traverse.',
          'Sa courbe caractéristique U = f(I) est une droite passant par l’origine O(0 ; 0) du repère : le coefficient directeur (pente) de cette droite est égal à la résistance R exprimée en ohms (Ω).'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Association en série et en dérivation',
        formula: 'Série : R_eq = R1 + R2   |   Dérivation : 1/R_eq = 1/R1 + 1/R2  (soit R_eq = R1·R2 / (R1 + R2))',
        paragraphs: [
          'Lorsque deux résistors sont branchés en série, leurs résistances s’additionnent : la résistance équivalente R_eq est toujours plus grande que chacune des résistances prises séparément.',
          'En dérivation (parallèle), le courant dispose de plusieurs chemins : la résistance équivalente R_eq est toujours inférieure à la plus petite des résistances. Exemple : R1 = 30 Ω et R2 = 60 Ω en dérivation donnent R_eq = (30 × 60) / (30 + 60) = 20 Ω.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Influence de R dans un circuit et pont diviseur',
        paragraphs: [
          'Plus la résistance R d’un circuit est grande à tension constante, plus l’intensité I = U / R diminue : les résistors servent donc à limiter l’intensité pour protéger les composants fragiles comme les DEL (LED).',
          'Exemple de calcul : sous une tension U = 12 V, un résistor de R = 240 Ω est traversé par un courant I = U / R = 12 / 240 = 0,05 A = 50 mA.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Laisser I en milliampères (mA) dans U = R × I : il faut toujours convertir I en ampères (A), par exemple 50 mA = 0,05 A. 2) En dérivation, écrire R_eq = R1 + R2 ou oublier d’inverser 1/R_eq à la fin du calcul.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Un résistor R = 50 Ω est parcouru par I = 0,2 A. Quelle est la tension U à ses bornes ?', options: ['250 V', '10 V', '0,004 V', '50,2 V'], correctIndex: 1, explanation: 'U = R × I = 50 × 0,2 = 10 V.' },
      { id: 'q2', question: 'Deux résistances R1 = 20 Ω et R2 = 30 Ω sont branchées en série. Quelle est R_eq ?', options: ['12 Ω', '50 Ω', '600 Ω', '25 Ω'], correctIndex: 1, explanation: 'En série : R_eq = 20 + 30 = 50 Ω.' },
      { id: 'q3', question: 'Les mêmes R1 = 20 Ω et R2 = 30 Ω sont branchées en dérivation. Quelle est R_eq ?', options: ['50 Ω', '12 Ω', '10 Ω', '25 Ω'], correctIndex: 1, explanation: 'R_eq = (20 × 30) / (20 + 30) = 600 / 50 = 12 Ω.' },
      { id: 'q4', question: 'Quelle est la caractéristique d’un conducteur ohmique ?', options: ['Une droite passant par l’origine O', 'Un cercle', 'Une courbe décroissante', 'Une droite ne passant pas par O'], correctIndex: 0, explanation: 'U = R·I traduit la proportionnalité → droite passant par l’origine.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Calculer I', statement: 'On applique U = 12 V aux bornes de R = 240 Ω. Calculer I en A puis en mA.', solution: 'I = 12 / 240 = 0,05 A = 50 mA.' },
      { id: 'ex2', title: 'Exercice 2 : Résistances identiques en parallèle', statement: 'Deux résistances de 100 Ω sont montées en dérivation. Calculer R_eq.', solution: 'R_eq = 100 / 2 = 50 Ω.' },
      { id: 'ex3', title: 'Exercice 3 : Circuit mixte', statement: 'R1 = 10 Ω en série avec l’association en dérivation de R2 = 20 Ω et R3 = 20 Ω. Calculer R_totale.', solution: 'R23 = 20 / 2 = 10 Ω ; R_totale = 10 + 10 = 20 Ω.' }
    ],
    memo: ['Loi d’Ohm : U = R × I.', 'Série : R1 + R2 ; Dérivation : R1·R2 / (R1 + R2).'],
    lexicon: [{ term: 'Ohm (Ω)', def: 'Unité SI de résistance électrique.' }]
  }),
  buildPc3Lesson({
    id: '3eme-pc-07-energie-rendement',
    part: 'Partie 4 : Physique — Énergie',
    chapter: 'P7 : Énergie et rendement',
    title: 'P7. Énergie et rendement',
    description: 'Formes et conversions d’énergie, énergie cinétique et potentielle, puissance et énergie électrique E = P × t = U·I·t (J et kWh), effet Joule et rendement η = E_utile / E_reçue.',
    duration: '2 h',
    tags: ['Énergie', 'kWh', 'Effet Joule', 'Rendement'],
    objectives: ['Calculer une énergie électrique E = P × t en joules et en wattheures/kWh (facture Senelec).', 'Calculer le rendement énergétique η d’un appareil ou d’un système.'],
    prerequisites: ['Travail, puissance et loi d’Ohm.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Puissance et énergie électrique',
        formula: 'E = P × t   (J = W × s ; Wh = W × h ; 1 kWh = 3 600 000 J)',
        paragraphs: [
          'Un appareil électrique fonctionnant sous une tension efficace U et traversé par un courant I reçoit une puissance P = U × I (en régime continu ou pour un appareil purement thermique). Pendant une durée t, il consomme une énergie E = P × t = U × I × t.',
          'Sur les compteurs domestiques (comme ceux de la Senelec au Sénégal), l’énergie est facturée en kilowattheures (kWh). Exemple : un climatiseur de 1,5 kW fonctionnant pendant 4 heures consomme E = 1,5 × 4 = 6 kWh.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Effet Joule et énergie thermique',
        paragraphs: [
          'Dans un conducteur ohmique de résistance R, toute l’énergie électrique reçue se transforme en chaleur (effet Joule) selon la relation E = R × I² × t.',
          'Cet effet est utile dans un fer à repasser, un réchaud électrique ou une bouilloire, mais constitue une perte d’énergie indésirable dans les câbles de transport électrique ou les moteurs.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Rendement d’une conversion énergétique',
        formula: 'η = E_utile / E_reçue = P_utile / P_reçue   (toujours < 1 ou < 100 %)',
        paragraphs: [
          'Lorsqu’un moteur, une lampe ou une pompe solaire convertit l’énergie reçue, une fraction est toujours perdue sous forme de chaleur ou de frottements : le rendement η est donc toujours inférieur à 1 (ou à 100 %).',
          'Exemple : si une motopompe reçoit 1 000 W et fournit une puissance mécanique utile de 800 W pour irriguer un champ aux Niayes, son rendement vaut η = 800 / 1 000 = 0,80 = 80 %.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Mélanger les unités : pour obtenir E en joules (J), P doit être en watts (W) et t en secondes (s) ; pour obtenir E en kWh, P doit être en kW et t en heures (h). 2) Trouver un rendement supérieur à 100 % en inversant E_reçue et E_utile.' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Un fer à repasser de puissance 1 500 W (1,5 kW) fonctionne pendant 2 heures. Quelle énergie consomme-t-il en kWh ?', options: ['3 000 kWh', '3 kWh', '0,75 kWh', '1,5 kWh'], correctIndex: 1, explanation: 'E = 1,5 kW × 2 h = 3 kWh.' },
      { id: 'q2', question: 'Un moteur reçoit 500 J d’énergie électrique et fournit 400 J d’énergie mécanique utile. Quel est son rendement ?', options: ['125 %', '80 %', '20 %', '90 %'], correctIndex: 1, explanation: 'η = 400 / 500 = 0,80 = 80 %.' },
      { id: 'q3', question: 'Combien de joules vaut 1 Wh ?', options: ['60 J', '3 600 J', '1 000 J', '100 J'], correctIndex: 1, explanation: '1 W × 3 600 s = 3 600 J.' },
      { id: 'q4', question: 'Comment s’appelle l’échauffement d’un conducteur parcouru par un courant électrique ?', options: ['L’effet de serre', 'L’effet Joule', 'La réfraction', 'L’upwelling'], correctIndex: 1, explanation: 'L’effet Joule dissipe l’énergie sous forme thermique.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Facture Senelec', statement: 'Une ampoule LED de 10 W reste allumée 5 h par jour pendant 30 jours. Calculer l’énergie mensuelle en kWh et le coût à 120 FCFA/kWh.', solution: 'E = 10 W × 150 h = 1 500 Wh = 1,5 kWh. Coût = 1,5 × 120 = 180 FCFA.' },
      { id: 'ex2', title: 'Exercice 2 : Rendement d’une pompe', statement: 'Une pompe solaire reçoit 1 000 W et fournit une puissance hydraulique utile de 650 W. Calculer son rendement.', solution: 'η = 650 / 1 000 = 0,65 = 65 %.' },
      { id: 'ex3', title: 'Exercice 3 : Effet Joule', statement: 'Calculer la chaleur dégagée en 100 s par R = 10 Ω traversée par I = 2 A.', solution: 'E = R·I²·t = 10 × 4 × 100 = 4 000 J.' }
    ],
    memo: ['E = P × t (1 kWh = 3,6 × 10⁶ J).', 'Effet Joule : E = R·I²·t.', 'Rendement η = E_utile / E_reçue < 100 %.'],
    lexicon: [{ term: 'Rendement', def: 'Rapport sans unité (souvent en %) entre l’énergie utile restituée et l’énergie totale reçue.' }]
  })
];
