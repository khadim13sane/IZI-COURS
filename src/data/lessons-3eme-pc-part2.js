function buildPc3Lesson({ id, part, chapter, title, description, duration, tags, objectives, prerequisites, diagram, sections, quiz, exercises, memo, lexicon }) {
  return {
    id, isDemo: false, status: 'terminée', classId: '3eme', subjectId: 'physique-chimie', series: 'Tronc commun (BFEM)',
    categoryId: 'cours', part, chapter, title, description, duration, offlineReady: true, hasVideo: false,
    sourceRef: 'https://samacours.com/programmes/3eme/sciences', tags, objectives, prerequisites,
    sections: sections.map((s, idx) => (idx === 0 && diagram ? { ...s, diagram } : s)), quiz, exercises, memo, lexicon
  };
}

export const LESSONS_3EME_PC_PART2 = [
  buildPc3Lesson({
    id: '3eme-pc-08-solutions-aqueuses',
    part: 'Partie 5 : Chimie',
    chapter: 'C1 : Solutions aqueuses',
    title: 'C1. Solutions aqueuses',
    description: 'Solvant, soluté, solution aqueuse ; concentration massique C_m = m / V (g/L) et concentration molaire C = n / V (mol/L) ; préparation par dissolution et par dilution (C1·V1 = C2·V2).',
    duration: '6 h',
    tags: ['Solutions aqueuses', 'Concentration molaire', 'Dilution', 'BFEM'],
    objectives: ['Calculer concentration massique C_m = m / V et concentration molaire C = n / V (et relier C_m = C × M).', 'Préparer une solution par dissolution ou par dilution (conservation de la quantité de matière).'],
    prerequisites: ['Mole et masse molaire M (4ème).'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Concentrations massique et molaire',
        formula: 'C_m = m / V (g/L)  |  C = n / V (mol/L)  |  C_m = C × M',
        paragraphs: [
          'Une solution aqueuse est un mélange homogène obtenu en dissolvant un soluté (sel, sucre, soude) dans de l’eau, appelée solvant. La concentration massique C_m indique la masse m de soluté dissoute par litre de solution.',
          'La concentration molaire C indique la quantité de matière n (en moles) par litre de solution. Exemple : si l’on dissout 11,7 g de sel NaCl (M = 58,5 g/mol) dans de l’eau pour obtenir V = 0,5 L de solution, alors n = 11,7 / 58,5 = 0,2 mol, C = 0,2 / 0,5 = 0,4 mol/L et C_m = 11,7 / 0,5 = 23,4 g/L.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Préparer une solution par dilution',
        formula: 'n_initiale = n_finale   ↔   C1 × V1 = C2 × V2',
        paragraphs: [
          'Diluer une solution mère consiste à lui ajouter de l’eau distillée : le volume augmente et la concentration diminue, mais la quantité de matière n de soluté dissous ne change pas.',
          'Exemple : pour préparer V2 = 250 mL de solution fille à C2 = 0,2 mol/L à partir d’une solution mère à C1 = 1 mol/L, il faut prélever un volume V1 = (C2 × V2) / C1 = (0,2 × 250) / 1 = 50 mL puis compléter avec de l’eau jusqu’à 250 mL.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Solubilité et saturation',
        paragraphs: [
          'À une température donnée, on ne peut pas dissoudre une quantité infinie de soluté dans un même volume d’eau : au-delà de la limite de solubilité, l’excès reste solide au fond du récipient et la solution est dite saturée.',
          'Une élévation de température augmente généralement la solubilité des solides (exemple : le sucre se dissout beaucoup mieux dans l’attaya chaud que dans l’eau glacée).'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Oublier de convertir le volume V en litres (L) pour calculer C_m ou C (rappel : 200 mL = 0,2 L). 2) Confondre dilution (ajout de solvant, n constant) et dissolution (ajout de soluté solide dans un solvant).' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'On dissout 10 g de sel dans de l’eau pour obtenir 500 mL (0,5 L) de solution. Quelle est la concentration massique C_m ?', options: ['5 g/L', '20 g/L', '50 g/L', '0,02 g/L'], correctIndex: 1, explanation: 'C_m = 10 / 0,5 = 20 g/L.' },
      { id: 'q2', question: 'Lorsqu’on dilue une solution en ajoutant de l’eau, sa concentration molaire :', options: ['Augmente', 'Diminue', 'Reste identique', 'Devient nulle'], correctIndex: 1, explanation: 'Le volume V augmente pour un même n, donc C = n/V diminue.' },
      { id: 'q3', question: 'Quelle relation lie C_m (g/L), C (mol/L) et la masse molaire M (g/mol) ?', options: ['C_m = C / M', 'C_m = C × M', 'C = C_m × M', 'C_m = C + M'], correctIndex: 1, explanation: 'm = n·M → C_m = C × M.' },
      { id: 'q4', question: 'Combien de moles de NaOH contient 200 mL d’une solution à C = 0,5 mol/L ?', options: ['0,1 mol', '100 mol', '2,5 mol', '1 mol'], correctIndex: 0, explanation: 'n = C × V = 0,5 × 0,2 = 0,1 mol.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Dissolution', statement: 'On dissout 4 g de soude NaOH (M = 40 g/mol) dans 250 mL d’eau. Calculer C_m et C.', solution: 'C_m = 4 / 0,25 = 16 g/L. n = 4 / 40 = 0,1 mol → C = 0,1 / 0,25 = 0,4 mol/L.' },
      { id: 'ex2', title: 'Exercice 2 : Dilution', statement: 'On veut préparer 500 mL de solution à C2 = 0,1 mol/L à partir d’une solution mère à C1 = 1 mol/L. Quel volume V1 prélever ?', solution: 'V1 = (C2 × V2) / C1 = (0,1 × 500) / 1 = 50 mL.' },
      { id: 'ex3', title: 'Exercice 3 : Masse à peser', statement: 'Quelle masse de glucose (M = 180 g/mol) faut-il pour 1 L à C = 0,2 mol/L ?', solution: 'n = 0,2 mol → m = 0,2 × 180 = 36 g.' }
    ],
    memo: ['V toujours en Litres ! C = n / V ; C_m = m / V = C × M.', 'Dilution : C1·V1 = C2·V2.'],
    lexicon: [{ term: 'Dilution', def: 'Ajout de solvant (eau) à une solution pour diminuer sa concentration.' }]
  }),
  buildPc3Lesson({
    id: '3eme-pc-09-acides-bases',
    part: 'Partie 5 : Chimie',
    chapter: 'C2 : Acides et bases',
    title: 'C2. Acides et bases',
    description: 'Échelle de pH (0 à 14 : acide < 7, neutre = 7, basique > 7), ions H⁺ et OH⁻, indicateurs colorés (BBT, hélianthine, phénolphtaléine) et réaction acido-basique / dosage (C_a·V_a = C_b·V_b).',
    duration: '4 h',
    tags: ['Acides', 'Bases', 'pH', 'Dosage', 'BFEM'],
    objectives: ['Classer une solution selon son pH et connaître les couleurs des indicateurs colorés.', 'Écrire l’équation de neutralisation acide-base (H⁺ + OH⁻ → H₂O) et calculer une concentration inconnue par dosage.'],
    prerequisites: ['Solutions aqueuses et concentration molaire.'],
    sections: [
      { id: 'sec-1', title: '1. Échelle de pH et indicateurs colorés', paragraphs: ['À 25 °C, le pH varie de 0 à 14 : pH < 7 → acide (citron, vinaigre, HCl : majorité d’ions H⁺) ; pH = 7 → neutre (eau pure) ; pH > 7 → basique (eau de Javel, soude NaOH : majorité d’ions OH⁻).', 'Le Bleu de Bromothymol (BBT) est jaune en milieu acide, vert à pH 7 et bleu en milieu basique.'] },
      { id: 'sec-2', title: '2. Réaction acido-basique et équivalence', formula: 'H⁺ + OH⁻ → H₂O   |   À l’équivalence (monoacide / monobase) : C_a × V_a = C_b × V_b', paragraphs: ['En mélangeant un acide (HCl) et une base (NaOH), il se forme de l’eau et un sel (NaCl) avec dégagement de chaleur.'] },
      { id: 'sec-3', title: '3. Sécurité et dilution d’un acide', paragraphs: ['On verse toujours l’acide dans l’eau, jamais l’eau dans l’acide concentré (risque de projections). En diluant un acide, son pH augmente vers 7 ; en diluant une base, son pH diminue vers 7.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Une solution a un pH = 3,2. Elle est :', options: ['Basique', 'Neutre', 'Acide', 'Saturée'], correctIndex: 2, explanation: 'pH < 7 → solution acide.' },
      { id: 'q2', question: 'Quelle couleur prend le BBT dans une solution basique de soude (pH = 12) ?', options: ['Jaune', 'Vert', 'Bleu', 'Rouge'], correctIndex: 2, explanation: 'BBT : jaune (acide), vert (neutre), bleu (basique).' },
      { id: 'q3', question: 'On neutralise 20 mL de HCl par 10 mL de soude à 0,2 mol/L. Quelle est C_a ?', options: ['0,1 mol/L', '0,4 mol/L', '0,2 mol/L', '2 mol/L'], correctIndex: 0, explanation: 'C_a = (0,2 × 10) / 20 = 0,1 mol/L.' },
      { id: 'q4', question: 'Lorsque l’on dilue une solution acide de pH = 2 avec beaucoup d’eau pure, son pH :', options: ['Diminue vers 0', 'Augmente en se rapprochant de 7', 'Dépasse 10', 'Devient nul'], correctIndex: 1, explanation: 'La dilution diminue l’acidité et rapproche le pH de 7 (neutre).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Classer des pH', statement: 'Classer du plus acide au plus basique : jus de citron (pH 2,3), eau pure (7), eau de Javel (11,5), lait (6,5).', solution: 'Citron (2,3) < lait (6,5) < eau pure (7) < eau de Javel (11,5).' },
      { id: 'ex2', title: 'Exercice 2 : Dosage', statement: 'Quel volume de soude à 0,5 mol/L faut-il pour neutraliser 25 mL d’acide chlorhydrique à 0,2 mol/L ?', solution: 'V_b = (0,2 × 25) / 0,5 = 10 mL.' },
      { id: 'ex3', title: 'Exercice 3 : Sécurité', statement: 'Pourquoi ne faut-il jamais verser d’eau dans un acide concentré ?', solution: 'La réaction de dissolution est très exothermique : l’eau bout instantanément et projette de l’acide.' }
    ],
    memo: ['pH < 7 acide ; pH = 7 neutre ; pH > 7 basique.', 'BBT : Jaune (A) – Vert (N) – Bleu (B).', 'Équivalence : C_a·V_a = C_b·V_b.'],
    lexicon: [{ term: 'Équivalence acido-basique', def: 'Moment exact où les ions H⁺ et OH⁻ ont été mélangés dans les proportions exactes de la neutralisation.' }]
  }),
  buildPc3Lesson({
    id: '3eme-pc-10-metaux-usuels',
    part: 'Partie 5 : Chimie',
    chapter: 'C3 : Métaux usuels (Al, Zn, Fe, Pb, Cu)',
    title: 'C3. Propriétés chimiques des métaux usuels (Al, Zn, Fe, Pb, Cu)',
    description: 'Reconnaissance physique des métaux (Cu rouge, Al léger...), action de l’air/dioxygène (oxydation, rouille), action des acides dilués (dégagement de H₂, sauf le cuivre) et tests des ions métalliques.',
    duration: '4 h',
    tags: ['Métaux', 'Oxydation', 'Acide chlorhydrique', 'Cuivre / Fer'],
    objectives: ['Reconnaître les 5 métaux usuels (Al, Zn, Fe, Pb, Cu) par leurs propriétés physiques et chimiques.', 'Écrire les réactions des métaux avec l’acide chlorhydrique dilué (Fe + 2 H⁺ → Fe²⁺ + H₂) et noter que le cuivre ne réagit pas.'],
    prerequisites: ['Équations-bilans et acides.'],
    sections: [
      { id: 'sec-1', title: '1. Reconnaissance physique et action de l’air', paragraphs: ['Cuivre (Cu) : rouge-orangé ; Fer (Fe) : attiré par l’aimant, rouille à l’air humide ; Aluminium (Al) : très léger (d = 2,7), protégé par une fine couche d’alumine Al₂O₃ ; Zinc (Zn) : gris-bleuté ; Plomb (Pb) : très lourd (d = 11,3) et mou.'] },
      { id: 'sec-2', title: '2. Action de l’acide chlorhydrique dilué', paragraphs: ['Al, Zn et Fe réagissent vivement avec l’acide chlorhydrique dilué en dégageant du dihydrogène H₂ (qui détone à l’approche d’une flamme) : Fe + 2 H⁺ → Fe²⁺ + H₂ ; Zn + 2 H⁺ → Zn²⁺ + H₂ ; 2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂.', 'Le cuivre (Cu) n’est PAS attaqué par l’acide chlorhydrique dilué !'] },
      { id: 'sec-3', title: '3. Tests des ions métalliques à la soude (NaOH)', paragraphs: ['Fe²⁺ → précipité vert ; Fe³⁺ → précipité rouille ; Cu²⁺ → précipité bleu ; Zn²⁺ et Al³⁺ → précipité blanc.'] }
    ],
    quiz: [
      { id: 'q1', question: 'Lequel de ces cinq métaux n’est PAS attaqué par l’acide chlorhydrique dilué ?', options: ['Le fer (Fe)', 'Le zinc (Zn)', 'Le cuivre (Cu)', 'L’aluminium (Al)'], correctIndex: 2, explanation: 'Le cuivre résiste à l’acide chlorhydrique dilué.' },
      { id: 'q2', question: 'Quel gaz se dégage lorsqu’on verse de l’acide chlorhydrique sur du zinc ou du fer ?', options: ['Le dioxygène (O₂)', 'Le dihydrogène (H₂)', 'Le dioxyde de carbone (CO₂)', 'Le diazote'], correctIndex: 1, explanation: 'Il se forme du dihydrogène H₂ qui produit une petite détonation à la flamme.' },
      { id: 'q3', question: 'Quelle est la couleur du précipité obtenu en ajoutant de la soude à une solution contenant des ions Cu²⁺ ?', options: ['Vert', 'Rouille', 'Bleu', 'Blanc'], correctIndex: 2, explanation: 'Cu²⁺ + 2 OH⁻ → Cu(OH)₂ (précipité bleu).' },
      { id: 'q4', question: 'Comment reconnaître rapidement le fer parmi Al, Zn, Cu et Fe ?', options: ['Il est rouge', 'Il est attiré par un aimant', 'Il flotte sur l’eau', 'Il ne rouille jamais'], correctIndex: 1, explanation: 'Le fer est ferromagnétique (attiré par l’aimant).' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Écrire l’équation-bilan', statement: 'Écrire l’équation de réaction du zinc avec les ions H⁺ de l’acide chlorhydrique.', solution: 'Zn + 2 H⁺ → Zn²⁺ + H₂.' },
      { id: 'ex2', title: 'Exercice 2 : Identifier une solution', statement: 'On verse de la soude dans un tube contenant le filtrat d’une attaque de fer par l’acide. Un précipité vert apparaît. Quel ion est présent ?', solution: 'L’ion fer II (Fe²⁺).' },
      { id: 'ex3', title: 'Exercice 3 : Métal léger', statement: 'Pourquoi utilise-t-on l’aluminium pour les avions et les câbles aériens ?', solution: 'Parce qu’il est très léger (ρ = 2,7 g/cm³), bon conducteur et résiste à la corrosion grâce à l’alumine.' }
    ],
    memo: ['Al, Zn, Fe + HCl → dihydrogène H₂ + sel ; Cu ne réagit pas.', 'Soude : Cu²⁺ (bleu), Fe²⁺ (vert), Fe³⁺ (rouille), Zn²⁺/Al³⁺ (blanc).'],
    lexicon: [{ term: 'Corrosion', def: 'Altération lente d’un métal (comme la rouille sur le fer) sous l’action de l’air humide et de l’eau.' }]
  }),
  buildPc3Lesson({
    id: '3eme-pc-11-hydrocarbures',
    part: 'Partie 5 : Chimie',
    chapter: 'C4 : Les hydrocarbures',
    title: 'C4. Les hydrocarbures',
    description: 'Alcanes (C_nH_(2n+2) : méthane, éthane, propane, butane), alcènes (éthylène C₂H₄) et alcynes (acétylène C₂H₂), combustion complète (CO₂ + H₂O) vs incomplète (C, CO toxique).',
    duration: '4 h',
    tags: ['Hydrocarbures', 'Alcanes', 'Combustion', 'Butane', 'BFEM'],
    objectives: ['Identifier la formule générale et le nom des premiers alcanes, alcènes et alcynes.', 'Écrire et équilibrer l’équation de combustion complète d’un alcane.', 'Expliquer les dangers d’une combustion incomplète (monoxyde de carbone CO).'],
    prerequisites: ['Équations-bilans et atomes C, H, O.'],
    sections: [
      {
        id: 'sec-1',
        title: '1. Les familles d’hydrocarbures (C et H uniquement)',
        paragraphs: [
          'Un hydrocarbure est un composé organique dont les molécules ne contiennent que des atomes de carbone (C) et d’hydrogène (H). On les classe en trois grandes familles selon les liaisons entre atomes de carbone.',
          'Les alcanes (liaisons simples) sont dits saturés, tandis que les alcènes (une double liaison C=C) et les alcynes (une triple liaison C≡C) sont insaturés.'
        ],
        table: { headers: ['Famille', 'Formule générale', 'Exemples'], rows: [['Alcanes (saturés)', 'C_n H_(2n+2)', 'Méthane (CH₄), Éthane (C₂H₆), Propane (C₃H₈), Butane (C₄H₁₀)'], ['Alcènes (1 double liaison)', 'C_n H_(2n)', 'Éthylène / éthène (C₂H₄)'], ['Alcynes (1 triple liaison)', 'C_n H_(2n-2)', 'Acétylène / éthyne (C₂H₂)']] }
      },
      {
        id: 'sec-2',
        title: '2. Combustion complète des hydrocarbures',
        paragraphs: [
          'En présence d’un excès de dioxygène (O₂), la flamme d’un brûleur à gaz butane est bleue et très chaude : la combustion est complète et produit uniquement du dioxyde de carbone (CO₂, qui trouble l’eau de chaux) et de la vapeur d’eau (H₂O).',
          'Équations-bilans équilibrées à connaître : CH₄ + 2 O₂ → CO₂ + 2 H₂O  |  2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O. On équilibre toujours les atomes dans l’ordre C, puis H, puis O.'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Danger de la combustion incomplète',
        paragraphs: [
          'Lorsque l’arrivée d’air est insuffisante (virole fermée ou pièce mal aérée), la flamme devient jaune et éclairante : la combustion est incomplète et dégage du carbone noir (suie qui noircit les marmites) ainsi que du monoxyde de carbone (CO).',
          'Le monoxyde de carbone est un gaz incolore, inodore et mortel qui bloque le transport du dioxygène dans le sang : il est impératif de toujours bien ventiler les cuisines utilisant le gaz butane ou un fourneau à charbon.'
        ],
        callouts: [{ type: 'attention', title: 'Erreurs fréquentes à éviter', body: '1) Oublier de multiplier par 2 l’équation du butane (C₄H₁₀) pour éviter un coefficient fractionnaire devant O₂. 2) Confondre CO₂ (gaz à effet de serre non toxique à faible dose, trouble l’eau de chaux) et CO (gaz mortel issu de la combustion incomplète).' }]
      }
    ],
    quiz: [
      { id: 'q1', question: 'Quelle est la formule brute du butane (alcane à 4 carbones) ?', options: ['C₄H₈', 'C₄H₁₀', 'C₄H₆', 'C₃H₈'], correctIndex: 1, explanation: 'Pour n = 4 : C₄ H_(2×4+2) = C₄H₁₀.' },
      { id: 'q2', question: 'Quels sont les deux produits d’une combustion complète d’un hydrocarbure ?', options: ['Carbone et monoxyde de carbone', 'Dioxyde de carbone (CO₂) et eau (H₂O)', 'Dihydrogène et eau', 'Azote et oxygène'], correctIndex: 1, explanation: 'Flamme bleue → CO₂ + H₂O.' },
      { id: 'q3', question: 'Quel gaz mortel inodore se forme lors d’une combustion incomplète faute d’oxygène ?', options: ['Le monoxyde de carbone (CO)', 'Le dioxygène (O₂)', 'Le méthane', 'L’hélium'], correctIndex: 0, explanation: 'Le CO bloque le transport d’oxygène par l’hémoglobine.' },
      { id: 'q4', question: 'À quelle famille appartient C₂H₄ (éthylène) ?', options: ['Alcanes', 'Alcènes', 'Alcynes', 'Métaux'], correctIndex: 1, explanation: 'n = 2 et 2n = 4 → C_nH_2n : alcène.' }
    ],
    exercises: [
      { id: 'ex1', title: 'Exercice 1 : Équilibrer une combustion', statement: 'Équilibrer la combustion complète du propane : C₃H₈ + ... O₂ → ... CO₂ + ... H₂O.', solution: 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O.' },
      { id: 'ex2', title: 'Exercice 2 : Trouver la formule', statement: 'Un alcane possède 12 atomes d’hydrogène. Trouver n et sa formule brute.', solution: '2n + 2 = 12 → 2n = 10 → n = 5 : C₅H₁₂ (pentane).' },
      { id: 'ex3', title: 'Exercice 3 : Prévention domestique', statement: 'Pourquoi la flamme d’une gazinière doit-elle être bleue et jamais jaune-orangé ?', solution: 'Une flamme bleue indique une combustion complète sans production de monoxyde de carbone toxique ni de suie.' }
    ],
    memo: ['Alcanes : C_nH_(2n+2) ; Alcènes : C_nH_(2n) ; Alcynes : C_nH_(2n-2).', 'Combustion complète → CO₂ + H₂O ; Incomplète → C + CO (mortel).'],
    lexicon: [{ term: 'Hydrocarbure', def: 'Composé organique constitué uniquement d’atomes de carbone (C) et d’hydrogène (H).' }]
  })
];
