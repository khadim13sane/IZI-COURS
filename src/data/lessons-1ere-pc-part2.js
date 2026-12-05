export const LESSONS_1ERE_PC_PART2 = [
  {
    id: '1ere-pc-13-chimie-organique-base',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 13,
    title: 'Introduction à la chimie organique et formule brute',
    subtitle: 'Chimie du carbone, analyse élémentaire et recherche de formule brute',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Identifier l’élément carbone comme squelette des composés organiques (tétravalence)',
      'Exploiter l’analyse élémentaire quantitative (%C, %H, %O, %N) et la masse molaire M',
      'Déterminer la formule brute d’un composé organique par combustion ou pourcentages'
    ],
    memo: ['Pour un composé C_x H_y O_z de masse molaire M : 12x / (%C) = y / (%H) = 16z / (%O) = M / 100. Masses atomiques usuelles : M(C) = 12, M(H) = 1, M(O) = 16, M(N) = 14 g/mol.'],
    sections: [
      {
        title: '1. L’atome de carbone et la composition organique',
        paragraphs: ['La chimie organique étudie les composés du carbone (naturels ou synthétiques), à l’exception de quelques oxydes et carbonates simples (CO₂, CaCO₃). Le carbone est tétravalent (4 liaisons covalentes).'],
        table: {
          headers: ['Méthode analytique', 'Principe / Formule clé'],
          rows: [
            ['Composition centésimale', 'x = (%C × M) / 1 200 ; y = (%H × M) / 100 ; z = (%O × M) / 1 600'],
            ['Densité gazeuse par rapport à l’air', 'M ≈ 29 × d (en g/mol)'],
            ['Combustion complète dans O₂', 'C_x H_y O_z → x CO₂ + (y/2) H₂O ; n(C) = n(CO₂) et n(H) = 2 n(H₂O)']
          ]
        }
      },
      {
        title: '2. Détermination de la formule brute',
        paragraphs: ['Si l’énoncé donne la densité de vapeur d d’un gaz par rapport à l’air, on calcule d’abord M = 29 × d, puis x, y, z. Par combustion d’une masse m d’échantillon, la masse de CO₂ absorbée par la potasse donne m(C) = (12/44) m(CO₂) et la masse d’eau donne m(H) = (2/18) m(H₂O).'],
        callouts: [{
          type: 'tip',
          title: 'Vérifier la présence d’oxygène',
          body: 'Dans une analyse, si %C + %H < 100 % (ou m(C) + m(H) < m_échantillon), le complément à 100 % correspond à la masse d’oxygène (ou d’azote).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un hydrocarbure gazeux C_x H_y a une densité par rapport à l’air d = 2 et contient 82,76 % de carbone. Trouvez sa formule brute.',
        solution: 'M = 29 × 2 = 58 g/mol. x = (82,76 × 58)/1 200 ≈ 4 ; y = 58 - 4×12 = 10. Formule : C₄H₁₀ (butane).'
      },
      {
        title: 'Exercice',
        statement: 'La combustion complète de 0,46 g d’un composé C_x H_y O_z donne 0,88 g de CO₂ et 0,54 g d’eau. Calculez les masses de C, H et O dans l’échantillon.',
        solution: 'm(C) = (12/44)×0,88 = 0,24 g ; m(H) = (2/18)×0,54 = 0,06 g ; m(O) = 0,46 - (0,24 + 0,06) = 0,16 g.'
      },
      {
        title: 'Exercice',
        statement: 'Déduisez la formule brute sachant que M = 46 g/mol pour le composé de l’exercice 2.',
        solution: 'n(C) = 0,24/12 = 0,02 mol, n(H) = 0,06 mol, n(O) = 0,16/16 = 0,01 mol (pour 0,01 mol de composé) ⇒ C₂H₆O.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle relation permet d’estimer la masse molaire M d’un gaz de densité d par rapport à l’air ?',
        options: ['M = d / 29', 'M = 29 × d', 'M = 22,4 × d', 'M = 12 × d'],
        correctIndex: 1,
        explanation: 'La masse molaire moyenne de l’air est voisine de 29 g/mol.'
      },
      {
        title: 'Exercice',
        statement: 'Lors de l’analyse par combustion, quel réactif absorbe spécifiquement le dioxyde de carbone CO₂ ?',
        options: ['La potasse (KOH) ou l’eau de chaux', 'L’acide sulfurique concentré', 'Le chlorure de sodium', 'L’eau iodée'],
        correctIndex: 0,
        explanation: 'H₂SO₄ ou le ponce sulfurique absorbe H₂O, tandis que la potasse (KOH) absorbe CO₂.'
      },
      {
        title: 'Exercice',
        statement: 'Combien de liaisons covalentes forme normalement un atome de carbone neutre ?',
        options: ['2', '3', '4', '6'],
        correctIndex: 2,
        explanation: 'Le carbone est tétravalent.'
      },
      {
        title: 'Exercice',
        statement: 'Dans C₃H₈O, la masse molaire moléculaire vaut (C=12, H=1, O=16) :',
        options: ['46 g/mol', '58 g/mol', '60 g/mol', '74 g/mol'],
        correctIndex: 2,
        explanation: '3×12 + 8×1 + 16 = 36 + 8 + 16 = 60 g/mol.'
      }
    ],
    lexicon: [
      { term: 'Formule brute', definition: 'Formule indiquant la nature et le nombre exact d’atomes de chaque élément dans la molécule.' },
      { term: 'Hydrocarbure', definition: 'Composé organique constitué exclusivement d’atomes de carbone et d’hydrogène.' }
    ]
  },
  {
    id: '1ere-pc-14-alcanes',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 14,
    title: 'Les alcanes : structure, nomenclature et réactions',
    subtitle: 'Hydrocarbures saturés CₙH₂ₙ₊₂, combustion et halogénation',
    duration: '45 min',
    difficulty: 'Facile',
    objectives: [
      'Nommer un alcane linéaire, ramifié ou cyclique (cycloalcane) selon les règles IUPAC',
      'Écrire les isomères de constitution d’un alcane donné',
      'Équilibrer la combustion complète et écrire les substitutions radicalaires (Cl₂, lumière)'
    ],
    memo: ['Les alcanes acycliques sont des hydrocarbures saturés de formule générale CₙH₂ₙ₊₂ (toutes liaisons C-C simples, géométrie tétraédrique 109,5°). Ils réagissent principalement par combustion et par substitution.'],
    sections: [
      {
        title: '1. Formule, géométrie et nomenclature IUPAC',
        paragraphs: ['Les quatre premiers alcanes linéaires sont méthane (CH₄), éthane (C₂H₆), propane (C₃H₈), butane (C₄H₁₀), suivis de pentane, hexane, heptane, octane... Pour nommer un alcane ramifié : 1) trouver la chaîne carbonée la plus longue ; 2) la numéroter de façon à donner les plus petits indices possibles aux ramifications (groupes alkyles : méthyl-, éthyl-...) ; 3) classer les substituants par ordre alphabétique.'],
        table: {
          headers: ['Réaction des alcanes', 'Conditions', 'Équation type (ex. méthane)'],
          rows: [
            ['Combustion complète', 'Excès de O₂, étincelle', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O'],
            ['Combustion générale', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → n CO₂ + (n+1) H₂O'],
            ['Chloration (substitution)', 'Lumière (UV) ou chaleur', 'CH₄ + Cl₂ → CH₃Cl + HCl (puis CH₂Cl₂, CHCl₃, CCl₄)']
          ]
        }
      },
      {
        title: '2. Isomérie et cycloalcanes',
        paragraphs: ['À partir de C₄H₁₀, apparaissent les isomères de chaîne (butane et 2-méthylpropane). Les cycloalcanes (cyclopropane, cyclohexane) ont pour formule générale CₙH₂ₙ.'],
        callouts: [{
          type: 'tip',
          title: 'Substitution vs Addition',
          body: 'Étant saturés (aucune liaison multiple), les alcanes ne subissent PAS de réaction d’addition, mais des réactions de SUBSTITUTION.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Nommez l’alcane CH₃-CH(CH₃)-CH₂-CH(C₂H₅)-CH₃.',
        solution: 'Chaîne la plus longue : 6 carbones (hexane), en comptant l’éthyle à droite. Numérotation depuis la gauche : 2,4-diméthylhexane.'
      },
      {
        title: 'Exercice',
        statement: 'Équilibrez la combustion complète du butane C₄H₁₀.',
        solution: 'C₄H₁₀ + 13/2 O₂ → 4 CO₂ + 5 H₂O (ou 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O).'
      },
      {
        title: 'Exercice',
        statement: 'Écrivez les 3 isomères de constitution de formule brute C₅H₁₂ et nommez-les.',
        solution: 'Pentane ; 2-méthylbutane ; 2,2-diméthylpropane.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quelle est la formule générale d’un alcane acyclique à n atomes de carbone ?',
        options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙHₙ'],
        correctIndex: 1,
        explanation: 'Chaque carbone est saturé au maximum en hydrogène.'
      },
      {
        title: 'Exercice',
        statement: 'La réaction entre le méthane et le dichlore sous lumière UV est une :',
        options: ['Addition', 'Substitution', 'Polymérisation', 'Estérification'],
        correctIndex: 1,
        explanation: 'Un atome d’hydrogène est remplacé par un atome de chlore avec dégagement de HCl.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle est la géométrie autour d’un atome de carbone tétragonal dans le méthane ?',
        options: ['Plane (120°)', 'Linéaire (180°)', 'Tétraédrique (~109,5°)', 'Carrée (90°)'],
        correctIndex: 2,
        explanation: 'Les 4 liaisons C-H pointent vers les sommets d’un tétraèdre régulier.'
      },
      {
        title: 'Exercice',
        statement: 'Quel gaz toxique se forme lors d’une combustion incomplète d’un alcane (manque de O₂) ?',
        options: ['Le diazote N₂', 'Le monoxyde de carbone CO (et du carbone C)', 'Le dioxygène O₂', 'Le dihydrogène H₂'],
        correctIndex: 1,
        explanation: 'Le manque de O₂ produit du CO mortel et des suies de carbone.'
      }
    ],
    lexicon: [
      { term: 'Isomères', definition: 'Molécules ayant la même formule brute mais des formules développées différentes.' },
      { term: 'Substitution', definition: 'Réaction au cours de laquelle un atome ou groupe d’atomes en remplace un autre sur la molécule.' }
    ]
  },
  {
    id: '1ere-pc-15-alcenes-alcynes',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 15,
    title: 'Les alcènes et les alcynes',
    subtitle: 'Insaturation, stéréoisomérie Z/E, additions et règle de Markovnikov',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Nommer alcènes (CₙH₂ₙ, double liaison C=C) et alcynes (CₙH₂ₙ₋₂, triple liaison C≡C)',
      'Distinguer les stéréoisomères Z et E autour d’une double liaison',
      'Écrire les réactions d’addition (H₂, X₂, HX, H₂O) et la polymérisation'
    ],
    memo: ['Alcènes (C=C, 120° plan) : addition très facile (décolorent l’eau de brome). Règle de Markovnikov (addition de HX ou H₂O sur alcène dissymétrique) : l’hydrogène se fixe sur le carbone le plus hydrogéné.'],
    sections: [
      {
        title: '1. Stéréoisomérie Z/E et réactions d’addition',
        paragraphs: ['La double liaison C=C empêche la libre rotation : si chacun des deux carbones doublement liés porte deux groupes différents, il existe deux diastéréoisomères : Z (groupes prioritaires du même côté) et E (de part et d’autre). La liaison π fragile permet des additions rapides.'],
        table: {
          headers: ['Réactif ajouté sur R-CH=CH₂', 'Catalyseur / Condition', 'Produit majoritaire'],
          rows: [
            ['+ H₂ (hydrogénation)', 'Ni, Pt ou Pd', 'Alcane R-CH₂-CH₃'],
            ['+ Br₂ (halogénation)', 'Test d’insaturation', 'Dérivé dibromé R-CHBr-CH₂Br (décoloration)'],
            ['+ HCl ou H₂O (hydratation)', 'H₂SO₄ à chaud pour H₂O', 'R-CHCl-CH₃ ou alcool R-CH(OH)-CH₃ (Markovnikov)'],
            ['Polymérisation (n CH₂=CH₂)', 'Pression, T, catalyseur', 'Polyéthylène -(CH₂-CH₂)ₙ-']
          ]
        }
      },
      {
        title: '2. Les alcynes (ex. acétylène C₂H₂)',
        paragraphs: ['Les alcynes (C≡C, géométrie linéaire 180°) subissent deux additions successives : par exemple C₂H₂ + H₂ --(Pd désactivé)--> CH₂=CH₂, puis + H₂ → C₂H₆. L’hydratation de l’acétylène en présence d’ions Hg²⁺ et H₂SO₄ conduit à l’éthanal (CH₃-CHO).'],
        callouts: [{
          type: 'tip',
          title: 'Préparation de l’acétylène au labo',
          body: 'CaC₂ + 2 H₂O → C₂H₂↑ + Ca(OH)₂ (action de l’eau sur le carbure de calcium, utilisé en soudure oxyacétylénique).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Quel alcool obtient-on majoritairement par hydratation du propène CH₃-CH=CH₂ ?',
        solution: 'Selon Markovnikov, H va sur CH₂ et OH sur CH : on obtient le propan-2-ol (CH₃-CH(OH)-CH₃).'
      },
      {
        title: 'Exercice',
        statement: 'Le but-1-ène présente-t-il une isomérie Z/E ? Et le but-2-ène ?',
        solution: 'Le but-1-ène (CH₂=CH-CH₂-CH₃) porte deux H identiques sur C₁ : pas d’isomérie Z/E. Le but-2-ène (CH₃-CH=CH-CH₃) possède deux isomères (Z)-but-2-ène et (E)-but-2-ène.'
      },
      {
        title: 'Exercice',
        statement: 'Quel test chimique simple permet de distinguer le pentane du pent-1-ène ?',
        solution: 'Le pent-1-ène décolore rapidement une solution orange de dibrome (eau de brome), contrairement au pentane saturé.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La formule brute générale d’un alcène acyclique (une double liaison) est :',
        options: ['CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₋₂', 'CₙHₙ'],
        correctIndex: 1,
        explanation: 'Une insaturation retire 2 atomes d’hydrogène par rapport à l’alcane.'
      },
      {
        title: 'Exercice',
        statement: 'Lors de l’addition de HCl sur un alcène dissymétrique, l’atome d’hydrogène se fixe préférentiellement sur :',
        options: [
          'Le carbone de la double liaison le moins hydrogéné',
          'Le carbone de la double liaison le plus hydrogéné (Markovnikov)',
          'N’importe quel carbone éloigné',
          'L’atome de chlore'
        ],
        correctIndex: 1,
        explanation: 'Règle de Markovnikov via le carbocation le plus stable.'
      },
      {
        title: 'Exercice',
        statement: 'La géométrie de la molécule d’acétylène H-C≡C-H est :',
        options: ['Tétraédrique', 'Plane coudée', 'Linéaire (180°)', 'Pyramidale'],
        correctIndex: 2,
        explanation: 'La triple liaison impose une géométrie linéaire.'
      },
      {
        title: 'Exercice',
        statement: 'La polyaddition de n molécules de chlorure de vinyle (CH₂=CHCl) forme :',
        options: ['Le polyéthylène (PE)', 'Le polychlorure de vinyle (PVC)', 'Le polystyrène (PS)', 'Le téflon'],
        correctIndex: 1,
        explanation: 'Le PVC est très utilisé pour les tuyaux et menuiseries.'
      }
    ],
    lexicon: [
      { term: 'Isomérie Z/E', definition: 'Stéréoisomérie due au blocage de rotation autour d’une double liaison C=C.' },
      { term: 'Polymérisation', definition: 'Réaction reliant un grand nombre de petites molécules insaturées (monomères) en une macromolécule (polymère).' }
    ]
  },
  {
    id: '1ere-pc-16-benzene-aromatiques',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 16,
    title: 'Le benzène et les hydrocarbures aromatiques',
    subtitle: 'Aromaticité, résonance et substitutions électrophiles',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Décrire la structure plane hexagonale symétrique du benzène C₆H₆ (électrons délocalisés)',
      'Expliquer pourquoi le benzène préfère les réactions de substitution aux additions',
      'Écrire les principales substitutions sur le noyau benzénique (nitration, halogénation, alkylation)'
    ],
    memo: ['Le benzène C₆H₆ est une molécule plane en hexagone régulier (angles 120°, toutes longueurs C-C égales à 140 pm) stabilisée par délocalisation des 6 électrons π. Il réagit surtout par SUBSTITUTION électrophile pour conserver son noyau aromatique.'],
    sections: [
      {
        title: '1. Structure et stabilité aromatique',
        paragraphs: ['Contrairement à un alcène classique, le benzène ne décolore pas l’eau de brome à l’obscurité sans catalyseur ! Ses 6 électrons π sont délocalisés sur tout le cycle (représenté par un cercle au centre de l’hexagone), ce qui lui confère une stabilité exceptionnelle (énergie de résonance).'],
        table: {
          headers: ['Réaction sur C₆H₆', 'Réactifs & Catalyseur', 'Produit principal'],
          rows: [
            ['Bromation (substitution)', '+ Br₂ (avec FeBr₃)', 'Bromobenzène C₆H₅-Br + HBr'],
            ['Nitration (substitution)', '+ HNO₃ (avec H₂SO₄ conc.)', 'Nitrobenzène C₆H₅-NO₂ + H₂O'],
            ['Alkylation de Friedel-Crafts', '+ R-Cl (avec AlCl₃)', 'Alkylbenzène (ex. toluène C₆H₅-CH₃) + HCl'],
            ['Hydrogénation (addition dure)', '+ 3 H₂ (Ni, T et P élevées)', 'Cyclohexane C₆H₁₂']
          ]
        }
      },
      {
        title: '2. Précautions et dérivés',
        paragraphs: ['Le benzène est toxique et cancérogène : on le manipule toujours sous hotte aspirante. Le méthylbenzène (toluène) et le styrène (utilisé pour le polystyrène) sont des dérivés aromatiques courants.'],
        callouts: [{
          type: 'warning',
          title: 'Substitution majoritaire',
          body: 'Retenez le contraste : Alcènes = Addition facile ; Benzène = Substitution électrophile (avec catalyseur acide de Lewis ou H₂SO₄).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Écrivez l’équation de la mononitration du benzène en présence d’acide sulfurique concentré.',
        solution: 'C₆H₆ + HNO₃ --(H₂SO₄)--> C₆H₅-NO₂ + H₂O.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi les 6 liaisons carbone-carbone du benzène ont-elles toutes la même longueur (140 pm), intermédiaire entre C-C (154 pm) et C=C (134 pm) ?',
        solution: 'Parce que les 6 électrons π sont uniformément délocalisés sur l’ensemble du cycle hexagonal (hybride de résonance).'
      },
      {
        title: 'Exercice',
        statement: 'Quel produit obtient-on par hydrogénation totale d’une mole de benzène avec 3 moles de H₂ sur nickel à chaud ?',
        solution: 'Du cyclohexane C₆H₁₂.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'La géométrie de la molécule de benzène C₆H₆ est :',
        options: [
          'Un tétraèdre',
          'Un hexagone régulier parfaitement plan (angles 120°)',
          'Une chaîne linéaire',
          'Un cube'
        ],
        correctIndex: 1,
        explanation: 'Les 6 atomes de carbone et les 6 atomes d’hydrogène sont coplanaires.'
      },
      {
        title: 'Exercice',
        statement: 'Pour bromer le benzène par substitution en bromobenzène, on ajoute du dibrome en présence de :',
        options: ['Lumière UV seule', 'Un catalyseur comme FeBr₃ (ou Fe)', 'De l’eau pure', 'De la soude'],
        correctIndex: 1,
        explanation: 'Le catalyseur polarise Br₂ pour permettre la substitution électrophile.'
      },
      {
        title: 'Exercice',
        statement: 'La réaction caractéristique conservant l’aromaticité du benzène est :',
        options: ['L’addition ionique', 'La substitution électrophile', 'L’osmose', 'L’hydrolyse basique'],
        correctIndex: 1,
        explanation: 'La substitution remplace un H sans détruire le cycle conjugué à 6 électrons π.'
      },
      {
        title: 'Exercice',
        statement: 'L’hydrogénation complète du benzène nécessite :',
        options: ['1 mol de H₂', '2 mol de H₂', '3 mol de H₂ par mole de benzène', 'Aucune molécule de H₂'],
        correctIndex: 2,
        explanation: 'C₆H₆ + 3 H₂ → C₆H₁₂ (cyclohexane).'
      }
    ],
    lexicon: [
      { term: 'Aromaticité', definition: 'Stabilité particulière d’un cycle plan possédant des électrons π délocalisés (comme le benzène).' },
      { term: 'Nitration', definition: 'Substitution d’un atome d’hydrogène par un groupe nitro -NO₂.' }
    ]
  },
  {
    id: '1ere-pc-17-composes-oxygenes',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 17,
    title: 'Les composés oxygénés : alcools, carbonyles, acides et esters',
    subtitle: 'Groupes caractéristiques, tests d’identification et oxydation ménagée',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Identifier et nommer alcools (I, II, III), aldéhydes, cétones, acides carboxyliques et esters',
      'Distinguuer aldéhydes et cétones par les tests (DNPH, Fehling, Tollens)',
      'Prévoir les produits d’oxydation ménagée des alcools'
    ],
    memo: ['DNPH + aldéhyde ou cétone → précipité jaune-orange. Liqueur de Fehling ou réactif de Tollens → positifs uniquement avec les ALDÉHYDES. Oxydation ménagée : Alcool I → Aldéhyde → Acide ; Alcool II → Cétone ; Alcool III → rien.'],
    sections: [
      {
        title: '1. Panorama des fonctions oxygénées',
        paragraphs: ['Les propriétés chimiques d’une molécule organique dépendent de son groupe fonctionnel.'],
        table: {
          headers: ['Famille', 'Groupe caractéristique', 'Suffixe / Nom', 'Test clé'],
          rows: [
            ['Alcool', '-OH (sur C tétragonal)', '-ol (ex. éthanol)', 'Réagit avec Na ; oxydation ménagée'],
            ['Aldéhyde', '-CHO (en bout de chaîne)', '-al (ex. éthanal)', 'DNPH (+) ET Fehling / Tollens (+)'],
            ['Cétone', '-CO- (entre 2 carbones)', '-one (ex. propanone)', 'DNPH (+) mais Fehling / Tollens (-)'],
            ['Acide carboxylique', '-COOH', 'Acide ...-oïque', 'pH acide (< 7), vire BBT au jaune'],
            ['Ester', '-COO-R’', '...-oate de ...-yle', 'Odeur fruitée (synthétisé par acide + alcool)']
          ]
        }
      },
      {
        title: '2. Oxydation ménagée des alcools',
        paragraphs: ['En présence d’un oxydant doux (KMnO₄ ou K₂Cr₂O₇ en milieu acide, ou O₂ sur cuivre chaud), un alcool primaire R-CH₂OH s’oxyde en aldéhyde (si oxydant en défaut) puis en acide carboxylique (si oxydant en excès). Un alcool secondaire R₁-CHOH-R₂ donne une cétone. Un alcool tertiaire ne s’oxyde pas de manière ménagée.'],
        callouts: [{
          type: 'tip',
          title: 'Test à la DNPH vs Fehling',
          body: 'La 2,4-DNPH détecte le groupe carbonyle C=O (aldéhyde OU cétone). Ensuite, la liqueur de Fehling (rouge brique) ou le miroir d’argent de Tollens isole l’aldéhyde.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un composé A donne un précipité jaune avec la 2,4-DNPH mais ne réagit pas avec la liqueur de Fehling. À quelle famille appartient A ?',
        solution: 'C’est une cétone (test carbonyle positif, test aldéhyde négatif).'
      },
      {
        title: 'Exercice',
        statement: 'Quel produit obtient-on par oxydation ménagée du propan-2-ol ?',
        solution: 'Le propan-2-ol est un alcool secondaire : il donne la propanone (acétone).'
      },
      {
        title: 'Exercice',
        statement: 'Nommez l’ester CH₃-COO-CH₂-CH₃.',
        solution: 'Éthanoate d’éthyle.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Quel réactif donne un miroir d’argent uniquement avec les aldéhydes ?',
        options: ['La 2,4-DNPH', 'Le réactif de Tollens (nitrate d’argent ammoniacal)', 'L’eau iodée', 'Le bleu de bromothymol'],
        correctIndex: 1,
        explanation: 'Les cétones ne sont pas réductrices vis-à-vis de Tollens ou Fehling.'
      },
      {
        title: 'Exercice',
        statement: 'L’oxydation ménagée d’un alcool primaire avec un oxydant en excès conduit à :',
        options: ['Une cétone', 'Un acide carboxylique', 'Un alcane', 'Un ester directement'],
        correctIndex: 1,
        explanation: 'Alcool I → Aldéhyde → Acide carboxylique.'
      },
      {
        title: 'Exercice',
        statement: 'Un alcool tertiaire soumis à un oxydant ménagé :',
        options: ['Donne un aldéhyde', 'Donne une cétone', 'Ne réagit pas (aucune oxydation ménagée)', 'Donne un acide'],
        correctIndex: 2,
        explanation: 'Le carbone porteur du -OH ne possède aucun atome d’hydrogène.'
      },
      {
        title: 'Exercice',
        statement: 'La réaction entre un acide carboxylique et un alcool donne :',
        options: ['Un alcane + H₂', 'Un ester + eau (estérification)', 'Une cétone + CO₂', 'Un polymère'],
        correctIndex: 1,
        explanation: 'Acide + Alcool ⇌ Ester + Eau.'
      }
    ],
    lexicon: [
      { term: 'Oxydation ménagée', definition: 'Oxydation modérée d’un composé organique qui conserve sa chaîne carbonée intacte.' },
      { term: 'Carbonyle', definition: 'Groupe fonctionnel C=O présent dans les aldéhydes et les cétones.' }
    ]
  },
  {
    id: '1ere-pc-18-couples-redox',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 18,
    title: 'Couples oxydant/réducteur et réactions redox',
    subtitle: 'Transfert d’électrons, demi-équations et nombre d’oxydation',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir oxydant, réducteur, oxydation et réduction',
      'Équilibrer toute demi-équation électronique en milieu acide (H₂O et H⁺)',
      'Écrire l’équation bilan d’une réaction d’oxydoréduction par combinaison de deux demi-équations'
    ],
    memo: ['Oxydant = espèce qui CAPTE des électrons (réduction : Ox + n e⁻ → Red). Réducteur = espèce qui CÈDE des électrons (oxydation : Red → Ox + n e⁻). Une réaction redox est un transfert d’électrons du réducteur d’un couple vers l’oxydant d’un autre couple.'],
    sections: [
      {
        title: '1. Méthode d’équilibrage des demi-équations',
        paragraphs: ['En solution aqueuse acide, pour équilibrer Ox + ... ⇌ Red + ... : 1) Équilibrer les atomes autres que O et H ; 2) Équilibrer O en ajoutant H₂O ; 3) Équilibrer H en ajoutant H⁺ (ou H₃O⁺) ; 4) Équilibrer les charges électriques en ajoutant des électrons e⁻ du côté de l’oxydant.'],
        table: {
          headers: ['Couple Ox / Red', 'Demi-équation électronique équilibrée'],
          rows: [
            ['Cu²⁺ / Cu', 'Cu²⁺ + 2 e⁻ ⇌ Cu'],
            ['Fe³⁺ / Fe²⁺', 'Fe³⁺ + e⁻ ⇌ Fe²⁺'],
            ['MnO₄⁻ / Mn²⁺', 'MnO₄⁻ + 8 H⁺ + 5 e⁻ ⇌ Mn²⁺ + 4 H₂O'],
            ['Cr₂O₇²⁻ / Cr³⁺', 'Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ ⇌ 2 Cr³⁺ + 7 H₂O'],
            ['I₂ / I⁻', 'I₂ + 2 e⁻ ⇌ 2 I⁻']
          ]
        }
      },
      {
        title: '2. Équation bilan et nombre d’oxydation',
        paragraphs: ['Pour obtenir l’équation bilan, multipliez chaque demi-équation par un entier afin d’échanger le même nombre d’électrons (aucun e⁻ ne doit apparaître dans le bilan final). Le nombre d’oxydation (n.o.) augmente lors d’une oxydation et diminue lors d’une réduction.'],
        callouts: [{
          type: 'tip',
          title: 'Mémo Oxydation / Réduction',
          body: 'Oxydant Capte (la réduction diminue le n.o.) ; Réducteur Donne (l’oxydation augmente le n.o.).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Équilibrez la demi-équation du couple NO₃⁻ / NO en milieu acide.',
        solution: 'NO₃⁻ + 4 H⁺ + 3 e⁻ ⇌ NO + 2 H₂O.'
      },
      {
        title: 'Exercice',
        statement: 'Écrivez l’équation bilan de l’oxydation des ions Fe²⁺ (Fe³⁺/Fe²⁺) par les ions permanganate MnO₄⁻ en milieu acide.',
        solution: 'MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H₂O + 5 Fe³⁺.'
      },
      {
        title: 'Exercice',
        statement: 'Quel est le nombre d’oxydation du manganèse dans MnO₄⁻ et dans Mn²⁺ ?',
        solution: 'Dans MnO₄⁻ : n.o.(Mn) + 4(-2) = -1 ⇒ +VII (+7). Dans Mn²⁺ : +II (+2).'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Une réduction correspond toujours à :',
        options: ['Une perte d’électrons', 'Un gain d’électrons par un oxydant', 'Une perte de protons', 'Une combustion'],
        correctIndex: 1,
        explanation: 'Ox + n e⁻ → Red est la demi-équation de réduction.'
      },
      {
        title: 'Exercice',
        statement: 'Combien d’électrons interviennent dans la demi-équation de MnO₄⁻ / Mn²⁺ ?',
        options: ['1', '2', '5', '6'],
        correctIndex: 2,
        explanation: 'Mn passe du degré +VII à +II, soit 5 électrons échangés.'
      },
      {
        title: 'Exercice',
        statement: 'Dans la réaction Zn + Cu²⁺ → Zn²⁺ + Cu, quelle espèce est le réducteur ?',
        options: ['Cu²⁺', 'Zn', 'Zn²⁺', 'Cu'],
        correctIndex: 1,
        explanation: 'Zn cède 2 électrons pour devenir Zn²⁺ : il s’oxyde, c’est donc le réducteur.'
      },
      {
        title: 'Exercice',
        statement: 'Le nombre d’oxydation d’un corps simple pur (ex. Fe, O₂, Cl₂) est toujours égal à :',
        options: ['+1', '-1', '0', '+2'],
        correctIndex: 2,
        explanation: 'Par convention, tout élément à l’état de corps simple a un n.o. nul.'
      }
    ],
    lexicon: [
      { term: 'Oxydant', definition: 'Espèce chimique capable de capter un ou plusieurs électrons.' },
      { term: 'Nombre d’oxydation', definition: 'Charge fictive attribuée à un atome selon l’électronégativité de ses voisins.' }
    ]
  },
  {
    id: '1ere-pc-19-classification-qualitative',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 19,
    title: 'Classification qualitative des couples redox',
    subtitle: 'Réaction des métaux avec les acides et règles du gamma qualitative',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Prévoir expérimentalement si un métal M₁ déplace l’ion M₂ⁿ⁺ de sa solution',
      'Classer les métaux et le dihydrogène (H⁺/H₂) par pouvoir réducteur croissant',
      'Expliquer l’attaque des métaux non nobles par les acides (H⁺)'
    ],
    memo: ['Pouvoir réducteur décroissant (métaux usuels) : Zn > Fe > Pb > (H₂) > Cu > Ag > Au. Un métal réagit spontanément avec l’ion d’un métal situé PLUS BAS (ou moins réducteur), et avec H⁺ s’il est plus réducteur que H₂.'],
    sections: [
      {
        title: '1. Expériences de déplacement métallique',
        paragraphs: ['Si l’on plonge une lame de zinc (Zn) dans une solution bleue de sulfate de cuivre (Cu²⁺), la lame se recouvre de cuivre rouge et la solution se décolore : Zn + Cu²⁺ → Zn²⁺ + Cu. À l’inverse, une lame de cuivre dans une solution de Zn²⁺ ne réagit pas ! On en déduit que Zn est meilleur réducteur que Cu (et Cu²⁺ meilleur oxydant que Zn²⁺).'],
        table: {
          headers: ['Couple Ox / Red', 'Action avec HCl dilué (H⁺)', 'Remarque'],
          rows: [
            ['Zn²⁺ / Zn ; Fe²⁺ / Fe ; Al³⁺ / Al', 'Réagissent avec H⁺ (dégagement de H₂↑)', 'Métaux plus réducteurs que H₂'],
            ['Cu²⁺ / Cu ; Ag⁺ / Ag ; Au³⁺ / Au', 'Aucune réaction avec HCl dilué', 'Métaux « nobles » moins réducteurs que H₂']
          ]
        }
      },
      {
        title: '2. Échelle qualitative et règle du gamma',
        paragraphs: ['En rangeant les couples de bas en haut par pouvoir oxydant croissant (et réducteur décroissant à droite), la réaction spontanée relie l’oxydant le plus fort (en haut à gauche) au réducteur le plus fort (en bas à droite), formant la lettre grecque γ (gamma).'],
        callouts: [{
          type: 'tip',
          title: 'Test du dihydrogène H₂',
          body: 'Le gaz H₂ dégagé lors de l’attaque de Zn ou Fe par HCl produit une légère détonation à l’approche d’une flamme.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'On plonge un fil de cuivre dans une solution de nitrate d’argent AgNO₃. Sachant que Ag⁺ est meilleur oxydant que Cu²⁺, écrivez l’équation de la réaction observée.',
        solution: 'Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag (dépôt d’argent brillant et solution bleuissant).'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi l’acide chlorhydrique (H⁺ + Cl⁻) attaque-t-il le fer mais pas l’or ni le cuivre ?',
        solution: 'Parce que Fe est plus réducteur que H₂ (il réduit H⁺ en H₂), alors que Cu et Au sont moins réducteurs que H₂.'
      },
      {
        title: 'Exercice',
        statement: 'Classez par pouvoir oxydant croissant : Fe²⁺, Cu²⁺, Zn²⁺, Ag⁺.',
        solution: 'Zn²⁺ < Fe²⁺ < Cu²⁺ < Ag⁺.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Lorsqu’on plonge une lame de fer dans une solution de Cu²⁺, on observe :',
        options: [
          'Aucune réaction',
          'Un dépôt rouge de cuivre sur le fer et une teinte vert pâle (Fe²⁺)',
          'Un dégagement de dichlore',
          'La dissolution du cuivre'
        ],
        correctIndex: 1,
        explanation: 'Fe + Cu²⁺ → Fe²⁺ + Cu.'
      },
      {
        title: 'Exercice',
        statement: 'Quel métal parmi les suivants est attaqué par l’acide chlorhydrique dilué ?',
        options: ['L’or (Au)', 'Le cuivre (Cu)', 'Le zinc (Zn)', 'L’argent (Ag)'],
        correctIndex: 2,
        explanation: 'Zn + 2 H⁺ → Zn²⁺ + H₂↑.'
      },
      {
        title: 'Exercice',
        statement: 'Si le métal A réduit l’ion B²⁺ en métal B, alors :',
        options: [
          'A est plus oxydant que B',
          'A est plus réducteur que B',
          'B est plus réducteur que A',
          'A²⁺ est plus oxydant que B²⁺'
        ],
        correctIndex: 1,
        explanation: 'Le réducteur le plus fort cède ses électrons à l’oxydant le plus fort.'
      },
      {
        title: 'Exercice',
        statement: 'La « règle du gamma » prévoit une réaction spontanée entre :',
        options: [
          'Deux oxydants',
          'L’oxydant le plus fort et le réducteur le plus fort',
          'Deux réducteurs',
          'L’oxydant le plus faible et le réducteur le plus faible'
        ],
        correctIndex: 1,
        explanation: 'C’est le sens thermodynamiquement favorisé.'
      }
    ],
    lexicon: [
      { term: 'Métal noble', definition: 'Métal peu réducteur résistant à l’attaque des acides non oxydants et à l’oxydation (Au, Pt, Ag, Cu).' },
      { term: 'Règle du gamma', definition: 'Règle graphique prévoyant la réaction spontanée entre l’oxydant supérieur et le réducteur inférieur sur l’échelle des potentiels.' }
    ]
  },
  {
    id: '1ere-pc-20-piles-potentiels-e0',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 20,
    title: 'Classification quantitative : pile Daniell et potentiels E°',
    subtitle: 'Électrode standard à hydrogène, f.é.m. d’une pile et prévision par E°',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Décrire la constitution et le fonctionnement de la pile Daniell (anode, cathode, pont salin)',
      'Utiliser l’échelle des potentiels standard E° (référence E°(H⁺/H₂) = 0,00 V)',
      'Calculer la f.é.m. standard E = E°(+) - E°(-) et prévoir le sens spontané d’une réaction'
    ],
    memo: ['Dans une pile, la borne (+) est la CATHODE (réduction, E° le plus élevé) et la borne (-) est l’ANODE (oxydation, E° le plus bas). F.é.m. standard : E_pile = E°_cathode - E°_anode > 0. Une réaction est spontanée si E°_Ox - E°_Red > 0.'],
    sections: [
      {
        title: '1. La pile Daniell et les bornes d’une pile',
        paragraphs: ['La pile Daniell associe une demi-pile Zn / Zn²⁺ et une demi-pile Cu / Cu²⁺ reliées par un pont salin (qui assure la neutralité électrique par migration d’ions). Dans le circuit extérieur, les électrons circulent de l’anode (-) en zinc (qui s’oxyde : Zn → Zn²⁺ + 2e⁻) vers la cathode (+) en cuivre (où Cu²⁺ + 2e⁻ → Cu).'],
        table: {
          headers: ['Électrode', 'Polarité en pile', 'Réaction', 'E° usuel (V)'],
          rows: [
            ['Anode (ex. Zn)', 'Pôle NÉGATIF (-)', 'Oxydation (perd des e⁻)', 'E°(Zn²⁺/Zn) = -0,76 V'],
            ['Référence ESH', '—', '2 H⁺ + 2 e⁻ ⇌ H₂', 'E°(H⁺/H₂) = 0,00 V'],
            ['Cathode (ex. Cu)', 'Pôle POSITIF (+)', 'Réduction (gagne des e⁻)', 'E°(Cu²⁺/Cu) = +0,34 V']
          ]
        }
      },
      {
        title: '2. Potentiels standard E° et prévision',
        paragraphs: ['Mesurés à 25 °C, 1 mol/L et 1 bar face à l’électrode standard à hydrogène (ESH, E° = 0 V), les potentiels E° classent quantitativement tous les couples : plus E° est élevé, plus l’oxydant est fort (ex. MnO₄⁻ : +1,51 V ; Ag⁺ : +0,80 V). Pour la pile Daniell : E°_pile = 0,34 - (-0,76) = 1,10 V.'],
        callouts: [{
          type: 'tip',
          title: 'Mémo Anode / Cathode',
          body: 'Voyelle avec voyelle : Anode = Oxydation. Consonne avec consonne : Cathode = Réduction (valable en pile ET en électrolyse !).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'On réalise une pile avec les couples Cu²⁺/Cu (E° = +0,34 V) et Ag⁺/Ag (E° = +0,80 V). Identifiez les pôles (+), (-), les réactions et la f.é.m. standard.',
        solution: 'E°(Ag⁺/Ag) > E°(Cu²⁺/Cu) ⇒ Ag est le pôle (+) (cathode : Ag⁺ + e⁻ → Ag) et Cu est le pôle (-) (anode : Cu → Cu²⁺ + 2e⁻). F.é.m. = 0,80 - 0,34 = 0,46 V.'
      },
      {
        title: 'Exercice',
        statement: 'Quel double rôle joue le pont salin dans une pile électrochimique ?',
        solution: 'Il ferme le circuit électrique par conduction ionique et maintient l’électroneutralité des deux solutions sans qu’elles se mélangent directement.'
      },
      {
        title: 'Exercice',
        statement: 'Les ions Fe³⁺ (E° = +0,77 V) peuvent-ils oxyder le cuivre Cu (E° = +0,34 V) ?',
        solution: 'Oui, car E°(Fe³⁺/Fe²⁺) > E°(Cu²⁺/Cu) : 2 Fe³⁺ + Cu → 2 Fe²⁺ + Cu²⁺.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Dans la pile Daniell (Zn / Zn²⁺ // Cu²⁺ / Cu), les électrons dans le fil extérieur circulent :',
        options: [
          'Du cuivre (+) vers le zinc (-)',
          'Du zinc (-) vers le cuivre (+)',
          'À travers le pont salin',
          'Dans aucun sens'
        ],
        correctIndex: 1,
        explanation: 'Les électrons sortent de l’anode (-) où ils sont libérés et vont vers la cathode (+).'
      },
      {
        title: 'Exercice',
        statement: 'Quel est le potentiel standard attribué par convention au couple H⁺ / H₂ ?',
        options: ['+1,00 V', '0,00 V', '-0,76 V', '+0,34 V'],
        correctIndex: 1,
        explanation: 'L’électrode standard à hydrogène (ESH) sert d’origine 0,00 V.'
      },
      {
        title: 'Exercice',
        statement: 'À la cathode d’une pile se produit toujours :',
        options: ['Une oxydation', 'Une réduction', 'Une neutralisation', 'Une évaporation'],
        correctIndex: 1,
        explanation: 'Cathode = Réduction (gain d’électrons).'
      },
      {
        title: 'Exercice',
        statement: 'Avec E°(Fe²⁺/Fe) = -0,44 V et E°(Pb²⁺/Pb) = -0,13 V, la f.é.m. standard de la pile Fe-Pb vaut :',
        options: ['0,57 V', '0,31 V', '-0,31 V', '0,13 V'],
        correctIndex: 1,
        explanation: 'E = E°(+) - E°(-) = -0,13 - (-0,44) = +0,31 V.'
      }
    ],
    lexicon: [
      { term: 'Pont salin', definition: 'Tube contenant un gel conducteur d’ions (KCl, KNO₃) reliant les deux demi-piles.' },
      { term: 'Potentiel standard E°', definition: 'Tension d’une demi-pile dans les conditions standard (1 mol/L, 1 bar, 25 °C) par rapport à l’ESH.' }
    ]
  },
  {
    id: '1ere-pc-21-dosages-redox',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 21,
    title: 'Dosages d’oxydoréduction',
    subtitle: 'Équivalence redox, manganimétrie et iodométrie',
    duration: '40 min',
    difficulty: 'Moyen',
    objectives: [
      'Définir l’équivalence d’un titrage redox (mélange stœchiométrique des réactifs)',
      'Écrire et utiliser la relation à l’équivalence n(Ox)/a = n(Red)/b',
      'Maîtriser les dosages par le permanganate (auto-indicateur) et par le thiosulfate (iodométrie)'
    ],
    memo: ['Pour une réaction de titrage a Ox + b Red → produits, à l’équivalence : n(Ox)_versé / a = n(Red)_initial / b. En manganimétrie (MnO₄⁻ violet), l’équivalence est repérée par la persistance d’une teinte rose pâle.'],
    sections: [
      {
        title: '1. Principe et relation à l’équivalence',
        paragraphs: ['Lors d’un dosage (titrage), on verse progressivement une solution titrante de concentration connue C_t dans un volume V_r de solution titrée de concentration inconnue C_r jusqu’à l’équivalence (changement de réactif limitant). La réaction doit être rapide, totale et unique.'],
        table: {
          headers: ['Dosage classique', 'Équation de titrage', 'Relation à l’équivalence & repérage'],
          rows: [
            ['Manganimétrie (Fe²⁺ par MnO₄⁻)', 'MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O', 'n(Fe²⁺) = 5 n(MnO₄⁻) ; teinte rose persistante (pas d’indicateur)'],
            ['Iodométrie (I₂ par S₂O₃²⁻)', 'I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻', 'n(I₂) = (1/2) n(S₂O₃²⁻) ; décoloration (précisée par empois d’amidon)']
          ]
        }
      },
      {
        title: '2. Rôle de l’acide sulfurique et de l’empois d’amidon',
        paragraphs: ['En manganimétrie, on acidifie toujours avec de l’acide sulfurique (H₂SO₄), jamais HCl (car Cl⁻ serait oxydé en Cl₂ par MnO₄⁻ !). En iodométrie, quelques gouttes d’empois d’amidon donnent une couleur bleu nuit en présence de traces de I₂, qui disparaît nettement à la goutte équivalente.'],
        callouts: [{
          type: 'warning',
          title: 'Attention aux coefficients stœchiométriques !',
          body: 'N’écrivez jamais C₁V₁ = C₂V₂ sans vérifier les coefficients a et b ! Par exemple pour Fe²⁺ et MnO₄⁻, C_Fe V_Fe = 5 C_Mn V_eq.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'On dose V_r = 20,0 mL d’une solution de Fe²⁺ par du KMnO₄ à C_t = 0,020 mol/L en milieu acide. L’équivalence est atteinte à V_eq = 15,0 mL. Calculez C(Fe²⁺).',
        solution: 'n(Fe²⁺) = 5 × n(MnO₄⁻) ⇒ C_r × 20 = 5 × 0,020 × 15 ⇒ C_r = 1,5 / 20 = 0,075 mol/L.'
      },
      {
        title: 'Exercice',
        statement: 'Pour doser V = 10,0 mL de diiode I₂, il faut V_eq = 16,0 mL de thiosulfate de sodium Na₂S₂O₃ à 0,050 mol/L. Calculez C(I₂).',
        solution: 'n(I₂) = (1/2) n(S₂O₃²⁻) ⇒ C(I₂) = (0,5 × 0,050 × 16,0) / 10,0 = 0,040 mol/L.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi n’utilise-t-on pas d’acide chlorhydrique pour acidifier un dosage par le permanganate de potassium ?',
        solution: 'Parce que les ions chlorure Cl⁻ réagiraient avec MnO₄⁻ (oxydation en Cl₂), faussant le dosage.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Comment repère-t-on l’équivalence lors du titrage d’un réducteur incolore par le permanganate de potassium ?',
        options: [
          'Par ajout de phénolphtaléine',
          'Par l’apparition d’une coloration rose pâle persistante due à MnO₄⁻ en excès',
          'Par un thermomètre',
          'Par un précipité blanc'
        ],
        correctIndex: 1,
        explanation: 'MnO₄⁻ joue le rôle d’indicateur coloré naturel (auto-indication).'
      },
      {
        title: 'Exercice',
        statement: 'Dans le dosage I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻, la relation à l’équivalence est :',
        options: [
          'n(I₂) = n(S₂O₃²⁻)',
          'n(I₂) = 2 n(S₂O₃²⁻)',
          '2 n(I₂) = n(S₂O₃²⁻)',
          'n(I₂) = 5 n(S₂O₃²⁻)'
        ],
        correctIndex: 2,
        explanation: 'Il faut 2 moles de thiosulfate pour réduire 1 mole de I₂.'
      },
      {
        title: 'Exercice',
        statement: 'L’ajout d’empois d’amidon en fin de dosage iodométrique sert à :',
        options: [
          'Acidifier le milieu',
          'Rendre la disparition finale de I₂ très nette (passage du bleu nuit à l’incolore)',
          'Oxider les ions I⁻',
          'Précipiter le sodium'
        ],
        correctIndex: 1,
        explanation: 'Le complexe amidon-diiode est bleu foncé intense.'
      },
      {
        title: 'Exercice',
        statement: 'À l’équivalence d’un titrage, les réactifs titrant et titré ont été introduits :',
        options: [
          'En quantités égales en grammes',
          'Dans les proportions stœchiométriques de l’équation bilan',
          'Avec un large excès de réducteur',
          'Sans réaction chimique'
        ],
        correctIndex: 1,
        explanation: 'Les deux réactifs sont entièrement consommés à l’équivalence.'
      }
    ],
    lexicon: [
      { term: 'Équivalence', definition: 'État d’un titrage où les réactifs titrant et titré ont été mélangés dans les proportions stœchiométriques.' },
      { term: 'Manganimétrie', definition: 'Dosage d’oxydoréduction utilisant les ions permanganate MnO₄⁻ comme oxydant titrant.' }
    ]
  },
  {
    id: '1ere-pc-22-electrolyse-faraday',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 22,
    title: 'L’électrolyse : aspect qualitatif et loi de Faraday',
    subtitle: 'Réactions forcées, anode soluble et bilan quantitatif de matière',
    duration: '45 min',
    difficulty: 'Moyen',
    objectives: [
      'Distinguer transformation forcée (électrolyse) et transformation spontanée (pile)',
      'Identifier les réactions à l’anode (+) et à la cathode (-) d’un électrolyseur',
      'Calculer la masse déposée ou le volume de gaz dégagé grâce à Q = I·Δt = n(e⁻)·F'
    ],
    memo: ['L’électrolyse est une réaction redox FORCÉE par un générateur extérieur : Anode (reliée au +) = oxydation ; Cathode (reliée au -) = réduction. Bilan quantitatif : n(e⁻) = Q / F = (I · Δt) / 96 500.'],
    sections: [
      {
        title: '1. Prévision des réactions aux électrodes',
        paragraphs: ['En électrolyse, le générateur impose le sens du courant : il pompe les électrons à l’anode (+) où se produit l’oxydation du meilleur réducteur disponible (y compris le métal de l’électrode s’il est attaquable : anode soluble en raffinage du cuivre !), et les envoie à la cathode (-) où se produit la réduction du meilleur oxydant.'],
        table: {
          headers: ['Grandeur', 'Formule', 'Signification / Valeur'],
          rows: [
            ['Quantité d’électricité Q', 'Q = I · Δt', 'I en ampères (A), Δt en secondes (s), Q en C'],
            ['Constante de Faraday F', 'F = N_A · e ≈ 96 500 C/mol', 'Charge d’une mole d’électrons'],
            ['Quantité d’électrons échangés', 'n(e⁻) = Q / F = (I · Δt) / F', 'Reliée à n(espèce) par la demi-équation']
          ]
        }
      },
      {
        title: '2. Applications industrielles',
        paragraphs: ['L’électrolyse sert à produire des métaux purs (aluminium, zinc, raffinage électrolytique du cuivre), à réaliser des dépôts métalliques protecteurs ou décoratifs (galvanoplastie : argenture, chromage) et à fabriquer dichlore, soude et dihydrogène (électrolyse de la saumure NaCl).'],
        callouts: [{
          type: 'warning',
          title: 'Polarité inversée par rapport à la pile !',
          body: 'En pile : Anode = (-), Cathode = (+). En électrolyse : Anode = (+), Cathode = (-). Mais dans LES DEUX cas : Anode = Oxydation et Cathode = Réduction !'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'On électrolyse une solution de CuSO₄ avec un courant I = 2,0 A pendant Δt = 965 s. Calculez la masse de cuivre déposée à la cathode (M(Cu) = 63,5 g/mol, F = 96 500 C/mol).',
        solution: 'Q = 2,0 × 965 = 1 930 C. n(e⁻) = 1 930 / 96 500 = 0,020 mol. Comme Cu²⁺ + 2e⁻ → Cu, n(Cu) = n(e⁻)/2 = 0,010 mol ⇒ m = 0,010 × 63,5 = 0,635 g.'
      },
      {
        title: 'Exercice',
        statement: 'Lors de l’électrolyse de l’eau acidifiée, on recueille 0,02 mol de O₂ à l’anode. Quel volume de H₂ recueille-t-on à la cathode (V_m = 24 L/mol) ?',
        solution: 'Équation : 2 H₂O → 2 H₂ + O₂. n(H₂) = 2 n(O₂) = 0,04 mol ⇒ V(H₂) = 0,04 × 24 = 0,96 L.'
      },
      {
        title: 'Exercice',
        statement: 'Dans le raffinage du cuivre impur à l’anode soluble, que devient la masse de l’anode au cours du temps ?',
        solution: 'Elle diminue car le cuivre de l’anode est oxydé en Cu²⁺ qui passent en solution avant de se redéposer purs sur la cathode.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Dans un électrolyseur, l’électrode reliée à la borne positive (+) du générateur est :',
        options: [
          'La cathode, siège d’une réduction',
          'L’anode, siège d’une oxydation',
          'La cathode, siège d’une oxydation',
          'Le pont salin'
        ],
        correctIndex: 1,
        explanation: 'Le pôle (+) attire les électrons : c’est donc l’anode (oxydation).'
      },
      {
        title: 'Exercice',
        statement: 'La valeur approchée de la constante de Faraday F est :',
        options: ['1,6×10⁻¹⁹ C/mol', '96 500 C/mol', '6,02×10²³ C/mol', '22,4 C/mol'],
        correctIndex: 1,
        explanation: 'F = 6,022×10²³ × 1,602×10⁻¹⁹ ≈ 96 500 C/mol.'
      },
      {
        title: 'Exercice',
        statement: 'Pour déposer 1 mole d’argent Ag à partir de Ag⁺ (Ag⁺ + e⁻ → Ag), quelle charge Q faut-il faire passer ?',
        options: ['1 C', '96 500 C', '193 000 C', '48 250 C'],
        correctIndex: 1,
        explanation: 'Il faut 1 mole d’électrons, soit 1 F = 96 500 C.'
      },
      {
        title: 'Exercice',
        statement: 'Lors de l’électrolyse de l’eau, le volume de H₂ dégagé à la cathode est :',
        options: [
          'Égal au volume de O₂',
          'Le double du volume de O₂ dégagé à l’anode',
          'La moitié du volume de O₂',
          'Nul'
        ],
        correctIndex: 1,
        explanation: '2 H₂O → 2 H₂ + O₂.'
      }
    ],
    lexicon: [
      { term: 'Électrolyse', definition: 'Réaction chimique d’oxydoréduction forcée provoquée par le passage d’un courant électrique continu.' },
      { term: 'Anode soluble', definition: 'Anode métallique qui s’oxyde et passe progressivement en solution lors de l’électrolyse.' }
    ]
  },
  {
    id: '1ere-pc-23-voie-seche-corrosion',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 23,
    title: 'Oxydoréduction par voie sèche et corrosion des métaux',
    subtitle: 'Aluminothermie, haut-fourneau, rouille et protection cathodique',
    duration: '35 min',
    difficulty: 'Facile',
    objectives: [
      'Identifier des réactions d’oxydoréduction par voie sèche (sans solvant aqueux)',
      'Expliquer le principe de la métallurgie (réduction des minerais) et de l’aluminothermie',
      'Comprendre le mécanisme de la corrosion du fer et les moyens de protection (galvanisation, anode sacrificielle)'
    ],
    memo: ['Les réactions redox par voie sèche se produisent à haute température entre solides et/ou gaz (aluminothermie : Fe₂O₃ + 2 Al → 2 Fe + Al₂O₃ ; haut-fourneau). On protège le fer de la rouille par revêtement, alliage (inox) ou anode sacrificielle (Zn, Mg).'],
    sections: [
      {
        title: '1. Oxydoréduction par voie sèche',
        paragraphs: ['Sans eau ni ions libres en solution, le transfert d’électrons s’interprète grâce aux variations du nombre d’oxydation (n.o.) : l’aluminothermie sert à souder les rails de chemin de fer grâce à la très forte exothermicité de la réduction de l’oxyde ferrique par l’aluminium. En sidérurgie (haut-fourneau), le monoxyde de carbone CO réduit l’oxyde de fer Fe₂O₃ en fonte/fer.'],
        table: {
          headers: ['Procédé', 'Équation bilan', 'Oxydant / Réducteur'],
          rows: [
            ['Aluminothermie', 'Fe₂O₃ + 2 Al → 2 Fe + Al₂O₃', 'Ox : Fe₂O₃ (+III → 0) ; Red : Al (0 → +III)'],
            ['Haut-fourneau', 'Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂', 'Ox : Fe₂O₃ ; Red : CO (+II → +IV)'],
            ['Combustion du magnésium dans CO₂', '2 Mg + CO₂ → 2 MgO + C', 'Ox : CO₂ ; Red : Mg']
          ]
        }
      },
      {
        title: '2. Corrosion et protection des métaux',
        paragraphs: ['La rouille est une oxydation lente et poreuse du fer en présence de dioxygène O₂ et d’eau (accélérée par le sel marin à Dakar/Saint-Louis !). Contrairement à l’alumine (Al₂O₃) qui forme une couche passivante étanche sur l’aluminium, la rouille est poreuse et ronge le fer en profondeur. Protection : peinture/vernis, étamage, galvanisation (couche de zinc) et anode sacrificielle (bloc de Zn ou Mg fixé sur les coques de navires ou canalisations).'],
        callouts: [{
          type: 'tip',
          title: 'Principe de l’anode sacrificielle',
          body: 'Le zinc ou le magnésium étant plus réducteur que le fer, il s’oxyde à la place du fer (protection cathodique).'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Dans la réaction Fe₂O₃ + 2 Al → 2 Fe + Al₂O₃, identifiez l’espèce oxydée et l’espèce réduite via les nombres d’oxydation.',
        solution: 'Al passe de 0 à +III (oxydé) ; Fe passe de +III dans Fe₂O₃ à 0 dans Fe (réduit).'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi l’aluminium résiste-t-il bien à la corrosion atmosphérique contrairement au fer ?',
        solution: 'L’aluminium forme à sa surface une fine couche d’alumine Al₂O₃ compacte et imperméable qui bloque l’oxydation ultérieure (passivation), alors que la rouille est poreuse.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi fixe-t-on des blocs de zinc sur la coque en acier des bateaux de pêche ?',
        solution: 'Le zinc joue le rôle d’anode sacrificielle : plus réducteur que le fer, il s’oxyde préférentiellement et protège l’acier.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'L’aluminothermie consiste à réduire l’oxyde de fer Fe₂O₃ par :',
        options: ['Le cuivre', 'L’aluminium en poudre', 'L’or', 'Le diazote'],
        correctIndex: 1,
        explanation: 'Fe₂O₃ + 2 Al → 2 Fe + Al₂O₃ dégage assez de chaleur pour obtenir du fer liquide.'
      },
      {
        title: 'Exercice',
        statement: 'Deux facteurs indispensables à la formation de la rouille sur le fer sont :',
        options: ['L’azote et le sable', 'Le dioxygène et l’eau (humidité)', 'L’hélium et le vide', 'Le verre et le plastique'],
        correctIndex: 1,
        explanation: 'Dans l’air parfaitement sec ou dans l’eau totalement dégazée, le fer ne rouille pas.'
      },
      {
        title: 'Exercice',
        statement: 'La galvanisation consiste à recouvrir l’acier d’une couche de :',
        options: ['Plomb', 'Zinc', 'Sodium', 'Mercure'],
        correctIndex: 1,
        explanation: 'Le zinc assure une double barrière physique et cathodique.'
      },
      {
        title: 'Exercice',
        statement: 'Quel métal forme une couche d’oxyde protectrice (passivation) empêchant sa corrosion profonde ?',
        options: ['L’aluminium (Al₂O₃)', 'Le fer pur', 'Le potassium', 'Le sodium'],
        correctIndex: 0,
        explanation: 'L’alumine adhère parfaitement au métal sous-jacent.'
      }
    ],
    lexicon: [
      { term: 'Passivation', definition: 'Formation d’une mince pellicule d’oxyde imperméable protégeant un métal contre la corrosion.' },
      { term: 'Anode sacrificielle', definition: 'Pièce d’un métal plus réducteur (Zn, Mg) reliée à une structure en acier pour s’oxyder à sa place.' }
    ]
  },
  {
    id: '1ere-pc-24-phosphates-engrais-plastiques',
    classId: 'premiere',
    subjectId: 'physique-chimie',
    chapterNumber: 24,
    title: 'Phosphates, engrais chimiques et matières plastiques',
    subtitle: 'Valorisation des phosphates du Sénégal, formule NPK et polymères',
    duration: '40 min',
    difficulty: 'Facile',
    objectives: [
      'Connaître la transformation industrielle des phosphates naturels de Taïba en acide phosphorique et engrais',
      'Lire la formule d’un engrais composé NPK et calculer ses teneurs en éléments fertilisants',
      'Distinguer thermoplastiques et thermodurcissables et comprendre le recyclage des polymères'
    ],
    memo: ['Les phosphates du Sénégal (Taïba) donnent par attaque à l’acide sulfurique l’acide phosphorique H₃PO₄ et des superphosphates. Sur un sac d’engrais NPK 15-15-15 : 15 % N, 15 % P₂O₅, 15 % K₂O en masse.'],
    sections: [
      {
        title: '1. Phosphates du Sénégal et engrais NPK',
        paragraphs: ['Le minerai de phosphate naturel de Taïba contient du phosphate tricalcique Ca₃(PO₄)₂ insoluble dans l’eau, inutilisable directement par les plantes. Attaqué par l’acide sulfurique (H₂SO₄) aux Industries Chimiques du Sénégal (ICS), il produit l’acide phosphorique (H₃PO₄) et le gypse, puis des engrais solubles (superphosphates, DAP). Les engrais ternaires NPK apportent azote (N, croissance foliaire), phosphore (P, racines/floraison) et potassium (K, fruits/résistance).'],
        table: {
          headers: ['Notation sur le sac', 'Signification massique', 'Rôle agronomique'],
          rows: [
            ['N (Azote)', '% en masse d’élément N', 'Développement des tiges et feuilles (protéines, chlorophylle)'],
            ['P (Phosphore)', '% en masse équivalent P₂O₅', 'Enracinement, floraison, fructification'],
            ['K (Potassium)', '% en masse équivalent K₂O', 'Qualité des réserves (tubercules, fruits), résistance à la sécheresse']
          ]
        }
      },
      {
        title: '2. Matières plastiques (polymères synthétiques)',
        paragraphs: ['Issues de la pétrochimie (polyaddition d’alcènes ou polycondensation), les matières plastiques se divisent en thermoplastiques (ramollissent à la chaleur, recyclables par fusion : PE, PP, PVC, PET, PS) et thermodurcissables (réseau 3D rigide infusible : bakélite, polyuréthane). La gestion des déchets plastiques (tri, recyclage, biodégradabilité) est un enjeu écologique majeur.'],
        callouts: [{
          type: 'tip',
          title: 'Calcul de masse fertilisante',
          body: 'Dans un sac de 50 kg d’engrais NPK 10-20-10 : masse de N = 50 × 10 % = 5 kg ; équivalent P₂O₅ = 50 × 20 % = 10 kg ; équivalent K₂O = 5 kg.'
        }]
      }
    ],
    exercises: [
      {
        title: 'Exercice',
        statement: 'Un sac de 50 kg d’engrais porte l’indication NPK 14-23-14. Calculez la masse d’azote N, de P₂O₅ et de K₂O contenue dans ce sac.',
        solution: 'N : 50 × 0,14 = 7 kg ; P₂O₅ : 50 × 0,23 = 11,5 kg ; K₂O : 50 × 0,14 = 7 kg.'
      },
      {
        title: 'Exercice',
        statement: 'Pourquoi doit-on traiter chimiquement le phosphate naturel Ca₃(PO₄)₂ avant son usage comme engrais ?',
        solution: 'Parce qu’il est quasiment insoluble dans l’eau : l’attaque acide le transforme en dihydrogénophosphate soluble assimilable par les racines.'
      },
      {
        title: 'Exercice',
        statement: 'Quelle différence de comportement thermique distingue le PET (bouteilles) d’une résine thermodurcissable ?',
        solution: 'Le PET est un thermoplastique qui fond et peut être remoulé (recyclé mécaniquement), tandis que le thermodurcissable carbonise sans fondre.'
      }
    ],
    quiz: [
      {
        title: 'Exercice',
        statement: 'Sur un sac d’engrais NPK 15-20-10, le nombre 20 représente le pourcentage massique :',
        options: ['D’azote pur N', 'En équivalent oxyde de phosphore P₂O₅', 'De potassium K₂O', 'D’eau'],
        correctIndex: 1,
        explanation: 'L’ordre est toujours N (azote), P (exprimé en P₂O₅), K (exprimé en K₂O).'
      },
      {
        title: 'Exercice',
        statement: 'Aux ICS (Sénégal), on attaque les phosphates naturels par l’acide sulfurique pour fabriquer :',
        options: ['De l’acide phosphorique H₃PO₄ et des engrais', 'Du PVC', 'De l’éthanol', 'Du fer pur'],
        correctIndex: 0,
        explanation: 'L’acide phosphorique sert ensuite à produire des engrais phosphatés solubles.'
      },
      {
        title: 'Exercice',
        statement: 'Un polymère qui ramollit à la chaleur et peut être fondu puis remoulé est un :',
        options: ['Thermodurcissable', 'Thermoplastique', 'Métal noble', 'Engrais binaire'],
        correctIndex: 1,
        explanation: 'Les chaînes linéaires ou peu ramifiées glissent les unes sur les autres à chaud.'
      },
      {
        title: 'Exercice',
        statement: 'Un excès d’engrais azotés et phosphatés lessivés vers les rivières et lacs provoque :',
        options: ['La passivation', 'L’eutrophisation (prolifération d’algues et asphyxie de l’eau)', 'La vitrification', 'L’aluminothermie'],
        correctIndex: 1,
        explanation: 'Les algues consomment l’oxygène dissous lors de leur décomposition.'
      }
    ],
    lexicon: [
      { term: 'Engrais NPK', definition: 'Engrais complet apportant les trois macro-éléments majeurs : azote (N), phosphore (P) et potassium (K).' },
      { term: 'Thermoplastique', definition: 'Matière plastique pouvant être fondue et remise en forme de manière réversible par chauffage.' }
    ]
  }
];
